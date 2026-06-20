import { createAccount } from "@convex-dev/auth/server";
import { v } from "convex/values";
import { action } from "./_generated/server";

export const createOwnerAccount = action({
  args: { email: v.string(), password: v.string(), name: v.string() },
  handler: async (ctx, { email, password, name }) => {
    await createAccount(ctx, {
      provider: "password",
      account: { id: email, secret: password },
      profile: { email, name },
    });
    return { ok: true };
  },
});
