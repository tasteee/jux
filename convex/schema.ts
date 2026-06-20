import { authTables } from "@convex-dev/auth/server";
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  ...authTables,

  clients: defineTable({
    ownerId: v.id("users"),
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
    notesContent: v.optional(v.string()),
    notesUpdatedAt: v.optional(v.number()),
  }).index("by_owner", ["ownerId"]),

  appointments: defineTable({
    ownerId: v.id("users"),
    clientId: v.id("clients"),
    title: v.string(),
    startTime: v.number(),
    endTime: v.number(),
    status: v.union(v.literal("confirmed"), v.literal("cancelled"), v.literal("completed")),
    notes: v.optional(v.string()),
  })
    .index("by_owner", ["ownerId"])
    .index("by_client", ["clientId"]),

  services: defineTable({
    ownerId: v.id("users"),
    name: v.string(),
    duration: v.string(),
    price: v.string(),
    order: v.number(),
  }).index("by_owner_order", ["ownerId", "order"]),

  siteContent: defineTable({
    ownerId: v.id("users"),
    key: v.string(),
    value: v.string(),
  }).index("by_owner_key", ["ownerId", "key"]),

  siteTheme: defineTable({
    ownerId: v.id("users"),
    headingFont: v.string(),
    bodyFont: v.string(),
    brandColor: v.string(),
  }).index("by_owner", ["ownerId"]),

  // Booking enquiries submitted from the public marketing site. Persisted so
  // nothing is lost even if the email notification fails to send.
  bookingRequests: defineTable({
    name: v.string(),
    email: v.optional(v.string()),
    phone: v.string(),
    message: v.optional(v.string()),
    emailStatus: v.union(
      v.literal("pending"),
      v.literal("sent"),
      v.literal("failed"),
    ),
  }),
});
