import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { requireOwnerId, getSiteOwnerId } from "./lib";

export const list = query({
  args: {},
  handler: async (ctx) => {
    const ownerId = await requireOwnerId(ctx);
    return await ctx.db
      .query("services")
      .withIndex("by_owner_order", (q) => q.eq("ownerId", ownerId))
      .collect();
  },
});

export const listPublic = query({
  args: {},
  handler: async (ctx) => {
    const ownerId = await getSiteOwnerId(ctx);
    if (!ownerId) return [];
    return await ctx.db
      .query("services")
      .withIndex("by_owner_order", (q) => q.eq("ownerId", ownerId))
      .collect();
  },
});

export const create = mutation({
  args: {
    name: v.string(),
    duration: v.string(),
    price: v.string(),
  },
  handler: async (ctx, args) => {
    const ownerId = await requireOwnerId(ctx);
    const existing = await ctx.db
      .query("services")
      .withIndex("by_owner_order", (q) => q.eq("ownerId", ownerId))
      .collect();
    const order = existing.length === 0 ? 0 : Math.max(...existing.map((s) => s.order)) + 1;
    return await ctx.db.insert("services", { ownerId, order, ...args });
  },
});

export const update = mutation({
  args: {
    id: v.id("services"),
    name: v.optional(v.string()),
    duration: v.optional(v.string()),
    price: v.optional(v.string()),
    order: v.optional(v.number()),
  },
  handler: async (ctx, { id, ...fields }) => {
    await requireOwnerId(ctx);
    await ctx.db.patch(id, fields);
  },
});

export const remove = mutation({
  args: { id: v.id("services") },
  handler: async (ctx, { id }) => {
    await requireOwnerId(ctx);
    await ctx.db.delete(id);
  },
});

export const reorder = mutation({
  args: { ids: v.array(v.id("services")) },
  handler: async (ctx, { ids }) => {
    await requireOwnerId(ctx);
    await Promise.all(ids.map((id, order) => ctx.db.patch(id, { order })));
  },
});
