import { z } from "zod";

export const workspaceSchema = z.object({
  name: z.string({ error: "Give your workspace a name" }).min(2, "At least 2 characters").max(60),
});

export type WorkspaceInput = z.infer<typeof workspaceSchema>;
