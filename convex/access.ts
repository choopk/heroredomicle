import { query } from "./_generated/server";
import { v } from "convex/values";

/**
 * Checks if the currently authenticated user is on the email allowlist.
 * ALLOWED_EMAILS env var is a comma-separated list of approved emails.
 * If ALLOWED_EMAILS is not set, access is denied for everyone (fail-safe).
 */
export const checkAccess = query({
  args: {},
  handler: async (ctx): Promise<{ allowed: boolean; reason: string }> => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      return { allowed: false, reason: "not_authenticated" };
    }

    const allowedEmailsEnv = process.env.ALLOWED_EMAILS;
    if (!allowedEmailsEnv) {
      return { allowed: false, reason: "no_allowlist_configured" };
    }

    const allowedEmails = allowedEmailsEnv
      .split(",")
      .map((e) => e.trim().toLowerCase())
      .filter(Boolean);

    const userEmail = (identity.email ?? "").toLowerCase().trim();

    if (!userEmail) {
      return { allowed: false, reason: "no_email" };
    }

    if (allowedEmails.includes(userEmail)) {
      return { allowed: true, reason: "approved" };
    }

    return { allowed: false, reason: "not_on_allowlist" };
  },
});
