import { v } from "convex/values";
import { internal } from "./_generated/api";
import {
  internalMutation,
  mutation,
  query,
} from "./_generated/server";

/** Reactive message stream for a conversation. The UI subscribes to this and
 *  streamed assistant tokens appear live as the action patches the row. */
export const list = query({
  args: { conversationId: v.id("conversations") },
  handler: async (ctx, { conversationId }) => {
    return await ctx.db
      .query("messages")
      .withIndex("by_conversation", (q) =>
        q.eq("conversationId", conversationId),
      )
      .collect();
  },
});

/**
 * Send a user turn. Inserts the user message plus an empty `pending` assistant
 * message, then schedules the NIM generation action to fill it in by streaming.
 */
export const send = mutation({
  args: {
    conversationId: v.id("conversations"),
    content: v.string(),
  },
  handler: async (ctx, { conversationId, content }) => {
    const conversation = await ctx.db.get(conversationId);
    if (!conversation) throw new Error("Conversation not found");

    const trimmed = content.trim();
    if (!trimmed) throw new Error("Empty message");

    await ctx.db.insert("messages", {
      conversationId,
      role: "user",
      content: trimmed,
    });

    const assistantId = await ctx.db.insert("messages", {
      conversationId,
      role: "assistant",
      content: "",
      modelId: conversation.modelId,
      pending: true,
    });

    await ctx.db.patch(conversationId, {
      lastMessagePreview: trimmed.slice(0, 140),
      updatedAt: Date.now(),
      // First real message becomes the title if still the default.
      title:
        conversation.title === "New chat"
          ? trimmed.slice(0, 60)
          : conversation.title,
    });

    await ctx.scheduler.runAfter(0, internal.nim.generate, {
      conversationId,
      assistantMessageId: assistantId,
    });

    return assistantId;
  },
});

/** Stop a stuck/long generation; the action checks this flag between chunks. */
export const cancel = mutation({
  args: { messageId: v.id("messages") },
  handler: async (ctx, { messageId }) => {
    const msg = await ctx.db.get(messageId);
    if (msg?.pending) {
      await ctx.db.patch(messageId, {
        pending: false,
        error: msg.content ? undefined : "Cancelled",
      });
    }
  },
});

// ---- internal mutations driven by the streaming action ----

export const appendChunk = internalMutation({
  args: {
    messageId: v.id("messages"),
    contentDelta: v.optional(v.string()),
    reasoningDelta: v.optional(v.string()),
  },
  handler: async (ctx, { messageId, contentDelta, reasoningDelta }) => {
    const msg = await ctx.db.get(messageId);
    if (!msg || !msg.pending) return false; // cancelled or gone — stop streaming
    await ctx.db.patch(messageId, {
      content: msg.content + (contentDelta ?? ""),
      reasoning: reasoningDelta
        ? (msg.reasoning ?? "") + reasoningDelta
        : msg.reasoning,
    });
    return true;
  },
});

export const finalize = internalMutation({
  args: { messageId: v.id("messages") },
  handler: async (ctx, { messageId }) => {
    const msg = await ctx.db.get(messageId);
    if (!msg) return;
    await ctx.db.patch(messageId, { pending: false });
    await ctx.db.patch(msg.conversationId, {
      lastMessagePreview: msg.content.slice(0, 140),
      updatedAt: Date.now(),
    });
  },
});

export const fail = internalMutation({
  args: { messageId: v.id("messages"), error: v.string() },
  handler: async (ctx, { messageId, error }) => {
    await ctx.db.patch(messageId, { pending: false, error });
  },
});
