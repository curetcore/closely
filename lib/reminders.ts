/**
 * Follow-up scheduling. Reminders are emailed by the cron job at a fixed hour,
 * so every due date is snapped to that hour and moved off weekends.
 */

/** 13:00 UTC is morning across the Americas and afternoon in Europe. */
export const SEND_HOUR_UTC = 13;

const DAY_MS = 24 * 60 * 60 * 1000;

export const FOLLOW_UP_PRESETS = [
  { value: "tomorrow", label: "Tomorrow" },
  { value: "in-3-days", label: "In 3 days" },
  { value: "next-week", label: "Next week" },
] as const;

export type FollowUpPreset = (typeof FOLLOW_UP_PRESETS)[number]["value"];

function startOfUtcDay(date: Date): Date {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
}

function addDays(date: Date, days: number): Date {
  return new Date(date.getTime() + days * DAY_MS);
}

/** Moves Saturday and Sunday to the following Monday. Weekdays are left alone. */
export function skipWeekend(date: Date): Date {
  const day = date.getUTCDay();
  if (day === 6) return addDays(date, 2);
  if (day === 0) return addDays(date, 1);
  return date;
}

/** The send time on a given calendar day (UTC). */
export function atSendHour(day: Date): Date {
  const start = startOfUtcDay(day);
  return new Date(start.getTime() + SEND_HOUR_UTC * 60 * 60 * 1000);
}

/** When a follow-up picked from a preset should go out. */
export function scheduleFollowUp(preset: FollowUpPreset, from: Date): Date {
  const today = startOfUtcDay(from);
  let target: Date;
  switch (preset) {
    case "tomorrow":
      target = addDays(today, 1);
      break;
    case "in-3-days":
      target = addDays(today, 3);
      break;
    case "next-week": {
      // The Monday after this one, even if today is Monday.
      const daysUntilMonday = ((8 - today.getUTCDay()) % 7) || 7;
      target = addDays(today, daysUntilMonday);
      break;
    }
  }
  return atSendHour(skipWeekend(target));
}

export type ReminderStatus = "done" | "overdue" | "due-today" | "upcoming";

export function reminderStatus(
  reminder: { dueAt: Date; completedAt: Date | null },
  now: Date,
): ReminderStatus {
  if (reminder.completedAt) return "done";
  const today = startOfUtcDay(now);
  if (reminder.dueAt < today) return "overdue";
  if (reminder.dueAt < addDays(today, 1)) return "due-today";
  return "upcoming";
}

/** Whether the cron job should email this reminder now. Each one is sent at most once. */
export function shouldSend(
  reminder: { dueAt: Date; sentAt: Date | null; completedAt: Date | null },
  now: Date,
): boolean {
  return reminder.sentAt === null && reminder.completedAt === null && reminder.dueAt <= now;
}

/** Groups reminders by the person they're assigned to, so each person gets one email. */
export function groupByAssignee<T extends { assigneeId: string }>(reminders: readonly T[]): Map<string, T[]> {
  const groups = new Map<string, T[]>();
  for (const reminder of reminders) {
    const group = groups.get(reminder.assigneeId);
    if (group) group.push(reminder);
    else groups.set(reminder.assigneeId, [reminder]);
  }
  return groups;
}
