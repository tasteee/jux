import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { requireOwnerId } from "./lib";

const statusValidator = v.union(
  v.literal("confirmed"),
  v.literal("cancelled"),
  v.literal("completed"),
);

export const listInRange = query({
  args: { start: v.number(), end: v.number() },
  handler: async (ctx, { start, end }) => {
    const ownerId = await requireOwnerId(ctx);
    const appointments = await ctx.db
      .query("appointments")
      .withIndex("by_owner", (q) => q.eq("ownerId", ownerId))
      .collect();
    return appointments.filter((a) => a.startTime < end && a.endTime > start);
  },
});

export const listByClient = query({
  args: { clientId: v.id("clients") },
  handler: async (ctx, { clientId }) => {
    await requireOwnerId(ctx);
    const appointments = await ctx.db
      .query("appointments")
      .withIndex("by_client", (q) => q.eq("clientId", clientId))
      .order("desc")
      .collect();
    return appointments;
  },
});

export const get = query({
  args: { id: v.id("appointments") },
  handler: async (ctx, { id }) => {
    await requireOwnerId(ctx);
    const appointment = await ctx.db.get(id);
    if (!appointment) return null;
    const client = await ctx.db.get(appointment.clientId);
    return { ...appointment, client };
  },
});

export const create = mutation({
  args: {
    clientId: v.id("clients"),
    title: v.string(),
    startTime: v.number(),
    endTime: v.number(),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const ownerId = await requireOwnerId(ctx);
    return await ctx.db.insert("appointments", { ownerId, status: "confirmed", ...args });
  },
});

export const update = mutation({
  args: {
    id: v.id("appointments"),
    title: v.optional(v.string()),
    startTime: v.optional(v.number()),
    endTime: v.optional(v.number()),
    status: v.optional(statusValidator),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, { id, ...fields }) => {
    await requireOwnerId(ctx);
    await ctx.db.patch(id, fields);
  },
});

export const remove = mutation({
  args: { id: v.id("appointments") },
  handler: async (ctx, { id }) => {
    await requireOwnerId(ctx);
    await ctx.db.delete(id);
  },
});
