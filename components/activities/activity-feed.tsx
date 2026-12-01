import {
  ChatBubbleLeftEllipsisIcon,
  EnvelopeIcon,
  PhoneIcon,
  UserGroupIcon,
} from "@heroicons/react/20/solid";
import type { ActivityType } from "@/lib/generated/prisma/enums";
import { deleteActivity } from "@/lib/actions/activities";
import { formatDate } from "@/lib/format";

const icons: Record<ActivityType, typeof PhoneIcon> = {
  NOTE: ChatBubbleLeftEllipsisIcon,
  CALL: PhoneIcon,
  EMAIL: EnvelopeIcon,
  MEETING: UserGroupIcon,
};

type FeedItem = {
  id: string;
  type: ActivityType;
  body: string;
  createdAt: Date;
  authorId: string;
  author: { name: string | null; email: string };
};

export function ActivityFeed({ activities, currentUserId }: { activities: FeedItem[]; currentUserId: string }) {
  if (activities.length === 0) {
    return <p className="px-4 pb-4 text-sm text-zinc-500">Nothing logged yet.</p>;
  }

  return (
    <ul className="flex flex-col divide-y divide-zinc-100">
      {activities.map((activity) => {
        const Icon = icons[activity.type];
        return (
          <li key={activity.id} className="flex gap-3 px-4 py-3">
            <Icon className="mt-0.5 size-4 shrink-0 text-zinc-400" aria-hidden="true" />
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <p className="text-sm whitespace-pre-line text-zinc-800">{activity.body}</p>
              <p className="flex gap-2 text-xs text-zinc-500">
                <span>
                  {activity.author.name ?? activity.author.email} · {formatDate(activity.createdAt)}
                </span>
                {activity.authorId === currentUserId ? (
                  <form action={deleteActivity.bind(null, activity.id)}>
                    <button type="submit" className="hover:text-red-600">
                      Delete
                    </button>
                  </form>
                ) : null}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
