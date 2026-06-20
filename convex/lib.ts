import { getAuthUserId } from "@convex-dev/auth/server";
import type { QueryCtx, MutationCtx } from "./_generated/server";

export async function requireOwnerId(ctx: QueryCtx | MutationCtx) {
  const userId = await getAuthUserId(ctx);
  if (!userId) throw new Error("Not authenticated");
  return userId;
}

// Single-tenant site: the public marketing site has no signed-in user, so it
// reads content for whichever user owns the data (there is only ever one).
export async function getSiteOwnerId(ctx: QueryCtx | MutationCtx) {
  const owner = await ctx.db.query("users").first();
  return owner?._id ?? null;
}
