import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";
import { mutation, query } from "./_generated/server";
import type { QueryCtx, MutationCtx } from "./_generated/server";
import type { Id } from "./_generated/dataModel";
import { requireOwnerId, getSiteOwnerId } from "./lib";

// Identity of the currently signed-in viewer, used by the public site to show
// the owner's in-context editor. Returns null for anonymous visitors.
export const viewer = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;
    const user = await ctx.db.get(userId);
    const ownerId = await getSiteOwnerId(ctx);
    return {
      name: user?.name ?? null,
      email: user?.email ?? null,
      isOwner: userId === ownerId,
    };
  },
});

async function contentMap(ctx: QueryCtx | MutationCtx, ownerId: Id<"users">) {
  const rows = await ctx.db
    .query("siteContent")
    .withIndex("by_owner_key", (q) => q.eq("ownerId", ownerId))
    .collect();
  const map: Record<string, string> = {};
  for (const row of rows) map[row.key] = row.value;
  return map;
}

export const listContent = query({
  args: {},
  handler: async (ctx) => {
    const ownerId = await requireOwnerId(ctx);
    return await contentMap(ctx, ownerId);
  },
});

export const listContentPublic = query({
  args: {},
  handler: async (ctx) => {
    const ownerId = await getSiteOwnerId(ctx);
    if (!ownerId) return {};
    return await contentMap(ctx, ownerId);
  },
});

export const setContent = mutation({
  args: { key: v.string(), value: v.string() },
  handler: async (ctx, { key, value }) => {
    const ownerId = await requireOwnerId(ctx);
    const existing = await ctx.db
      .query("siteContent")
      .withIndex("by_owner_key", (q) => q.eq("ownerId", ownerId).eq("key", key))
      .unique();
    if (existing) {
      await ctx.db.patch(existing._id, { value });
    } else {
      await ctx.db.insert("siteContent", { ownerId, key, value });
    }
  },
});

export const setContentBatch = mutation({
  args: { entries: v.array(v.object({ key: v.string(), value: v.string() })) },
  handler: async (ctx, { entries }) => {
    const ownerId = await requireOwnerId(ctx);
    for (const { key, value } of entries) {
      const existing = await ctx.db
        .query("siteContent")
        .withIndex("by_owner_key", (q) => q.eq("ownerId", ownerId).eq("key", key))
        .unique();
      if (existing) {
        await ctx.db.patch(existing._id, { value });
      } else {
        await ctx.db.insert("siteContent", { ownerId, key, value });
      }
    }
  },
});

export const getTheme = query({
  args: {},
  handler: async (ctx) => {
    const ownerId = await requireOwnerId(ctx);
    return await ctx.db
      .query("siteTheme")
      .withIndex("by_owner", (q) => q.eq("ownerId", ownerId))
      .unique();
  },
});

export const getThemePublic = query({
  args: {},
  handler: async (ctx) => {
    const ownerId = await getSiteOwnerId(ctx);
    if (!ownerId) return null;
    return await ctx.db
      .query("siteTheme")
      .withIndex("by_owner", (q) => q.eq("ownerId", ownerId))
      .unique();
  },
});

export const setTheme = mutation({
  args: {
    headingFont: v.string(),
    bodyFont: v.string(),
    brandColor: v.string(),
  },
  handler: async (ctx, args) => {
    const ownerId = await requireOwnerId(ctx);
    const existing = await ctx.db
      .query("siteTheme")
      .withIndex("by_owner", (q) => q.eq("ownerId", ownerId))
      .unique();
    if (existing) {
      await ctx.db.patch(existing._id, args);
    } else {
      await ctx.db.insert("siteTheme", { ownerId, ...args });
    }
  },
});
