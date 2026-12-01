import { describe, expect, it } from "vitest";
import { atSendHour, groupByAssignee, reminderStatus, scheduleFollowUp, shouldSend, skipWeekend } from "./reminders";

// 2026-11-18 is a Wednesday.
const wednesday = new Date("2026-11-18T20:45:00Z");
const friday = new Date("2026-11-20T09:00:00Z");

describe("scheduleFollowUp", () => {
  it("schedules tomorrow at the send hour", () => {
    expect(scheduleFollowUp("tomorrow", wednesday).toISOString()).toBe("2026-11-19T13:00:00.000Z");
  });

  it("moves 'tomorrow' on a Friday to Monday", () => {
    expect(scheduleFollowUp("tomorrow", friday).toISOString()).toBe("2026-11-23T13:00:00.000Z");
  });

  it("moves 'in 3 days' off the weekend", () => {
    // Wednesday + 3 = Saturday → Monday.
    expect(scheduleFollowUp("in-3-days", wednesday).toISOString()).toBe("2026-11-23T13:00:00.000Z");
  });

  it("schedules next week on the following Monday", () => {
    expect(scheduleFollowUp("next-week", wednesday).toISOString()).toBe("2026-11-23T13:00:00.000Z");
  });

  it("skips a full week when today is already Monday", () => {
    const monday = new Date("2026-11-23T08:00:00Z");
    expect(scheduleFollowUp("next-week", monday).toISOString()).toBe("2026-11-30T13:00:00.000Z");
  });

  it("works across a month boundary", () => {
    const lastDay = new Date("2026-12-31T10:00:00Z"); // Thursday
    expect(scheduleFollowUp("tomorrow", lastDay).toISOString()).toBe("2027-01-01T13:00:00.000Z");
  });
});

describe("skipWeekend and atSendHour", () => {
  it("leaves weekdays alone", () => {
    expect(skipWeekend(wednesday)).toEqual(wednesday);
  });

  it("snaps any time of day to the send hour", () => {
    expect(atSendHour(new Date("2026-11-19T23:59:59Z")).toISOString()).toBe("2026-11-19T13:00:00.000Z");
  });
});

describe("reminderStatus", () => {
  const now = new Date("2026-11-18T15:00:00Z");

  it("is done once completed, even if it was overdue", () => {
    expect(reminderStatus({ dueAt: new Date("2026-11-01T13:00:00Z"), completedAt: now }, now)).toBe("done");
  });

  it("is overdue before today", () => {
    expect(reminderStatus({ dueAt: new Date("2026-11-17T13:00:00Z"), completedAt: null }, now)).toBe("overdue");
  });

  it("is due today for any time today, past or future", () => {
    expect(reminderStatus({ dueAt: new Date("2026-11-18T13:00:00Z"), completedAt: null }, now)).toBe("due-today");
    expect(reminderStatus({ dueAt: new Date("2026-11-18T22:00:00Z"), completedAt: null }, now)).toBe("due-today");
  });

  it("is upcoming from tomorrow on", () => {
    expect(reminderStatus({ dueAt: new Date("2026-11-19T00:00:00Z"), completedAt: null }, now)).toBe("upcoming");
  });
});

describe("shouldSend", () => {
  const now = new Date("2026-11-18T13:05:00Z");
  const due = new Date("2026-11-18T13:00:00Z");

  it("sends a due reminder that hasn't gone out", () => {
    expect(shouldSend({ dueAt: due, sentAt: null, completedAt: null }, now)).toBe(true);
  });

  it("never sends twice", () => {
    expect(shouldSend({ dueAt: due, sentAt: now, completedAt: null }, now)).toBe(false);
  });

  it("doesn't send completed reminders", () => {
    expect(shouldSend({ dueAt: due, sentAt: null, completedAt: now }, now)).toBe(false);
  });

  it("waits until the due time", () => {
    expect(shouldSend({ dueAt: new Date("2026-11-18T14:00:00Z"), sentAt: null, completedAt: null }, now)).toBe(false);
  });
});

describe("groupByAssignee", () => {
  it("gives each person their own list, keeping order", () => {
    const groups = groupByAssignee([
      { id: "1", assigneeId: "ana" },
      { id: "2", assigneeId: "ben" },
      { id: "3", assigneeId: "ana" },
    ]);
    expect([...groups.keys()]).toEqual(["ana", "ben"]);
    expect(groups.get("ana")?.map((r) => r.id)).toEqual(["1", "3"]);
  });
});
