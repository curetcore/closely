import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { db } from "@/lib/db";

export type CurrentUser = {
  id: string;
  email: string;
  name: string | null;
  image: string | null;
};

/** The signed-in user, or a redirect to the sign-in page. */
export const requireUser = cache(async (): Promise<CurrentUser> => {
  const session = await auth();
  const user = session?.user;
  if (!user?.id || !user.email) {
    redirect("/sign-in");
  }
  return { id: user.id, email: user.email, name: user.name ?? null, image: user.image ?? null };
});

/**
 * The signed-in user plus the workspace they're working in. People without a
 * workspace yet are sent to onboarding to create one.
 */
export const requireWorkspace = cache(async () => {
  const user = await requireUser();
  const membership = await db.membership.findFirst({
    where: { userId: user.id },
    include: { workspace: true },
    orderBy: { createdAt: "asc" },
  });
  if (!membership) {
    redirect("/onboarding");
  }
  return { user, workspace: membership.workspace, role: membership.role };
});
