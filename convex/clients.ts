import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { requireOwnerId } from "./lib";

const clientFields = {
  name: v.string(),
  email: v.optional(v.string()),
  phone: v.optional(v.string()),
  dateOfBirth: v.optional(v.string()),
  referralSource: v.optional(v.string()),
  skinType: v.optional(v.string()),
  skinConcerns: v.optional(v.string()),
  allergies: v.optional(v.string()),
  currentProducts: v.optional(v.string()),
  medicalConditions: v.optional(v.string()),
  intakeNotes: v.optional(v.string()),
};

export const list = query({
  args: {},
  handler: async (ctx) => {
    const ownerId = await requireOwnerId(ctx);
    const clients = await ctx.db
      .query("clients")
      .withIndex("by_owner", (q) => q.eq("ownerId", ownerId))
      .order("desc")
      .collect();
    return clients;
  },
});

export const get = query({
  args: { id: v.id("clients") },
  handler: async (ctx, { id }) => {
    await requireOwnerId(ctx);
    return await ctx.db.get(id);
  },
});

export const create = mutation({
  args: clientFields,
  handler: async (ctx, args) => {
    const ownerId = await requireOwnerId(ctx);
    return await ctx.db.insert("clients", { ownerId, ...args });
  },
});

export const update = mutation({
  args: { id: v.id("clients"), ...clientFields },
  handler: async (ctx, { id, ...fields }) => {
    await requireOwnerId(ctx);
    await ctx.db.patch(id, fields);
  },
});

export const remove = mutation({
  args: { id: v.id("clients") },
  handler: async (ctx, { id }) => {
    await requireOwnerId(ctx);
    await ctx.db.delete(id);
  },
});

export const updateNotes = mutation({
  args: { id: v.id("clients"), notesContent: v.string() },
  handler: async (ctx, { id, notesContent }) => {
    await requireOwnerId(ctx);
    await ctx.db.patch(id, { notesContent, notesUpdatedAt: Date.now() });
  },
});
