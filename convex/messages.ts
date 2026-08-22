import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Called when someone hits "Send" on the spill. form.
export const send = mutation({
  args: {
    text: v.string(),
    lang: v.string(),
  },
  handler: async (ctx, { text, lang }) => {
    const trimmed = text.trim().slice(0, 300);
    if (trimmed.length === 0) return;
    await ctx.db.insert("messages", { text: trimmed, lang });
  },
});

// For you to read what people actually wrote, newest first.
export const list = query({
  args: {},
  handler: async (ctx) => {
    const rows = await ctx.db.query("messages").order("desc").collect();
    return rows.map((r) => ({
      text: r.text,
      lang: r.lang,
      sentAt: r._creationTime,
    }));
  },
});
