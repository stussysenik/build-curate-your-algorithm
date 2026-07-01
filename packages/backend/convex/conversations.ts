import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { DEFAULT_MODEL_ID, isKnownModel } from "./models";

/** Newest-first list for the conversation sheet. */
export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("conversations")
      .withIndex("by_updated")
      .order("desc")
      .take(100);
  },
});

export const get = query({
  args: { id: v.id("conversations") },
  handler: async (ctx, { id }) => ctx.db.get(id),
});

export const create = mutation({
  args: {
    modelId: v.optional(v.string()),
    systemPrompt: v.optional(v.string()),
    title: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const modelId =
      args.modelId && isKnownModel(args.modelId)
        ? args.modelId
        : DEFAULT_MODEL_ID;
    return await ctx.db.insert("conversations", {
      title: args.title ?? "New chat",
      modelId,
      systemPrompt: args.systemPrompt,
      updatedAt: Date.now(),
    });
  },
});

export const rename = mutation({
  args: { id: v.id("conversations"), title: v.string() },
  handler: async (ctx, { id, title }) => {
    await ctx.db.patch(id, { title: title.slice(0, 120), updatedAt: Date.now() });
  },
});

/** Pin the conversation to a different NIM model. */
export const setModel = mutation({
  args: { id: v.id("conversations"), modelId: v.string() },
  handler: async (ctx, { id, modelId }) => {
    if (!isKnownModel(modelId)) throw new Error(`Unknown model: ${modelId}`);
    await ctx.db.patch(id, { modelId, updatedAt: Date.now() });
  },
});

/** The "curate your algorithm" lever: edit the steering system prompt. */
export const setSystemPrompt = mutation({
  args: { id: v.id("conversations"), systemPrompt: v.string() },
  handler: async (ctx, { id, systemPrompt }) => {
    await ctx.db.patch(id, { systemPrompt, updatedAt: Date.now() });
  },
});

export const remove = mutation({
  args: { id: v.id("conversations") },
  handler: async (ctx, { id }) => {
    const msgs = await ctx.db
      .query("messages")
      .withIndex("by_conversation", (q) => q.eq("conversationId", id))
      .collect();
    await Promise.all(msgs.map((m) => ctx.db.delete(m._id)));
    await ctx.db.delete(id);
  },
});
