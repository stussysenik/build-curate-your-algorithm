import { api } from "@repo/backend/api";
import type { Id } from "@repo/backend/dataModel";
import { useMutation, useQuery } from "convex/react";
import { useCallback, useState } from "react";

/**
 * Owns the active conversation and exposes the small set of actions the UI
 * needs. Everything that reads data goes through reactive Convex queries, so
 * streamed assistant tokens flow into `messages` automatically.
 */
export function useChat() {
  const [activeId, setActiveId] = useState<Id<"conversations"> | null>(null);

  const conversations = useQuery(api.conversations.list) ?? [];
  const conversation = useQuery(
    api.conversations.get,
    activeId ? { id: activeId } : "skip",
  );
  const messages =
    useQuery(
      api.messages.list,
      activeId ? { conversationId: activeId } : "skip",
    ) ?? [];

  const createConversation = useMutation(api.conversations.create);
  const sendMessage = useMutation(api.messages.send);
  const cancelMessage = useMutation(api.messages.cancel);
  const setModelMutation = useMutation(api.conversations.setModel);
  const setSystemPromptMutation = useMutation(api.conversations.setSystemPrompt);
  const removeConversation = useMutation(api.conversations.remove);

  const send = useCallback(
    async (text: string, fallbackModelId?: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      let id = activeId;
      if (!id) {
        id = await createConversation({ modelId: fallbackModelId });
        setActiveId(id);
      }
      await sendMessage({ conversationId: id, content: trimmed });
    },
    [activeId, createConversation, sendMessage],
  );

  const newChat = useCallback(() => setActiveId(null), []);

  const selectConversation = useCallback(
    (id: Id<"conversations">) => setActiveId(id),
    [],
  );

  const setModel = useCallback(
    async (modelId: string) => {
      if (!activeId) {
        // No conversation yet — spin one up pinned to the chosen model.
        const id = await createConversation({ modelId });
        setActiveId(id);
        return;
      }
      await setModelMutation({ id: activeId, modelId });
    },
    [activeId, createConversation, setModelMutation],
  );

  const setSystemPrompt = useCallback(
    async (systemPrompt: string) => {
      let id = activeId;
      if (!id) {
        id = await createConversation({ systemPrompt });
        setActiveId(id);
        return;
      }
      await setSystemPromptMutation({ id, systemPrompt });
    },
    [activeId, createConversation, setSystemPromptMutation],
  );

  const deleteConversation = useCallback(
    async (id: Id<"conversations">) => {
      if (id === activeId) setActiveId(null);
      await removeConversation({ id });
    },
    [activeId, removeConversation],
  );

  return {
    activeId,
    conversation,
    conversations,
    messages,
    send,
    cancelMessage,
    newChat,
    selectConversation,
    setModel,
    setSystemPrompt,
    deleteConversation,
  };
}

export type UseChat = ReturnType<typeof useChat>;
