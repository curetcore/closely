import { createHash, randomBytes } from "node:crypto";

/** A random, URL-safe token for links sent by email. */
export function createToken(): string {
  return randomBytes(32).toString("base64url");
}

/** What we store instead of the token, so a database leak doesn't leak working links. */
export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}
