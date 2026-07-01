import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { streamText } from "ai";
import { v } from "convex/values";
import { internal } from "./_generated/api";
import { internalAction, internalQuery } from "./_generated/server";
import { DEFAULT_MODEL_ID, getModel } from "./models";

/**
 * NVIDIA NIM exposes an OpenAI-compatible endpoint, so we reach every free
 * model through the AI SDK `openai-compatible` provider. Swapping to the Vercel
 * AI Gateway, GLM/Modal, or a direct provider later is a one-line baseURL/key
 * change — nothing downstream of this file knows which backend served the tokens.
 */
const NIM_BASE_URL = "https://integrate.api.nvidia.com/v1";

function nim() {
  const apiKey = process.env.NVIDIA_NIM_API_KEY;
  if (!apiKey) {
    throw new Error(
      "NVIDIA_NIM_API_KEY is not set. Run `npx convex env set NVIDIA_NIM_API_KEY <key>` " +
        "(grab a free key at https://build.nvidia.com).",
    );
  }
  return createOpenAICompatible({
    name: "nvidia-nim",
    baseURL: NIM_BASE_URL,
    apiKey,
  });
}

// Flush accumulated tokens to the DB in small batches so the UI animates
// smoothly without a write per token.
const FLUSH_CHARS = 18;

export const generate = internalAction({
  args: {
    conversationId: v.id("conversations"),
    assistantMessageId: v.id("messages"),
  },
  handler: async (ctx, { conversationId, assistantMessageId }) => {
    const conversation = await ctx.runQuery(
      internal.nim.conversationContext,
      { conversationId },
    );
    if (!conversation) return;

    const modelId = getModel(conversation.modelId)
      ? conversation.modelId
      : DEFAULT_MODEL_ID;

    try {
      const result = streamText({
        model: nim().chatModel(modelId),
        system:
          conversation.systemPrompt ||
          "You are a concise, helpful assistant running inside a native mobile app.",
        messages: conversation.history,
        temperature: 0.7,
      });

      let contentBuf = "";
      let reasoningBuf = "";

      const flush = async (force = false) => {
        if (!force && contentBuf.length < FLUSH_CHARS && reasoningBuf.length < FLUSH_CHARS) {
          return true;
        }
        if (!contentBuf && !reasoningBuf) return true;
        const stillStreaming = await ctx.runMutation(
          internal.messages.appendChunk,
          {
            messageId: assistantMessageId,
            contentDelta: contentBuf || undefined,
            reasoningDelta: reasoningBuf || undefined,
          },
        );
        contentBuf = "";
        reasoningBuf = "";
        return stillStreaming; // false => cancelled, caller should stop
      };

      for await (const part of result.fullStream) {
        if (part.type === "text-delta") {
          contentBuf += part.delta;
        } else if (part.type === "reasoning-delta") {
          reasoningBuf += part.delta;
        } else {
          continue;
        }
        const keepGoing = await flush();
        if (!keepGoing) return; // user cancelled mid-stream
      }

      const keepGoing = await flush(true);
      if (keepGoing) {
        await ctx.runMutation(internal.messages.finalize, {
          messageId: assistantMessageId,
        });
      }
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Generation failed unexpectedly.";
      await ctx.runMutation(internal.messages.fail, {
        messageId: assistantMessageId,
        error: message,
      });
    }
  },
});

// Read query the action uses to assemble model context. Internal so it never
// gets exposed to clients.
export const conversationContext = internalQuery({
  args: { conversationId: v.id("conversations") },
  handler: async (ctx, { conversationId }) => {
    const conversation = await ctx.db.get(conversationId);
    if (!conversation) return null;

    const rows = await ctx.db
      .query("messages")
      .withIndex("by_conversation", (q) =>
        q.eq("conversationId", conversationId),
      )
      .collect();

    // Only completed user/assistant turns become model context.
    const history = rows
      .filter((m) => m.role !== "system" && !m.pending && m.content.length > 0)
      .map((m) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      }));

    return {
      modelId: conversation.modelId,
      systemPrompt: conversation.systemPrompt,
      history,
    };
  },
});
