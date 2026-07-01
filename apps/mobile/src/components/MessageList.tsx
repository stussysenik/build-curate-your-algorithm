import type { Doc } from "@repo/backend/dataModel";
import { useEffect, useRef } from "react";
import { FlatList } from "react-native";
import { MessageBubble } from "./MessageBubble";

export function MessageList({ messages }: { messages: Doc<"messages">[] }) {
  const ref = useRef<FlatList<Doc<"messages">>>(null);

  // Keep the latest turn pinned to the bottom as tokens stream in.
  const lastLen = messages[messages.length - 1]?.content.length ?? 0;
  useEffect(() => {
    if (messages.length === 0) return;
    const t = setTimeout(() => ref.current?.scrollToEnd({ animated: true }), 30);
    return () => clearTimeout(t);
  }, [messages.length, lastLen]);

  return (
    <FlatList
      ref={ref}
      data={messages}
      keyExtractor={(m) => m._id}
      renderItem={({ item }) => <MessageBubble message={item} />}
      contentContainerStyle={{
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 16,
        gap: 14,
      }}
      keyboardDismissMode="interactive"
      showsVerticalScrollIndicator={false}
      onContentSizeChange={() =>
        ref.current?.scrollToEnd({ animated: false })
      }
    />
  );
}
