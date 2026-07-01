import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

/**
 * Data model for the sheet-driven AI chat.
 *
 * Two tables, one index each — deliberately minimal. Convex queries are reactive,
 * so the UI subscribes to `messages` and streamed tokens land live with no
 * websocket wiring on the client.
 */
export default defineSchema({
  conversations: defineTable({
    title: v.string(),
    // The model the conversation is currently pinned to.
    modelId: v.string(),
    // Optional system prompt — the "curate your algorithm" lever.
    systemPrompt: v.optional(v.string()),
    // Denormalized for cheap list rendering without reading every message.
    lastMessagePreview: v.optional(v.string()),
    updatedAt: v.number(),
  }).index("by_updated", ["updatedAt"]),

  messages: defineTable({
    conversationId: v.id("conversations"),
    role: v.union(
      v.literal("user"),
      v.literal("assistant"),
      v.literal("system"),
    ),
    content: v.string(),
    // Reasoning models (e.g. DeepSeek R1) stream thinking on a side channel.
    reasoning: v.optional(v.string()),
    // The model that produced an assistant message (may differ per turn).
    modelId: v.optional(v.string()),
    // Streaming lifecycle: true while tokens are still arriving.
    pending: v.optional(v.boolean()),
    // Set when a generation fails so the UI can show an inline retry.
    error: v.optional(v.string()),
  }).index("by_conversation", ["conversationId"]),
});
