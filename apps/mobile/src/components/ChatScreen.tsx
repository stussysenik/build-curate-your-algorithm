import { DEFAULT_MODEL_ID, getModel } from "@repo/backend/models";
import { useState } from "react";
import { KeyboardAvoidingView, Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { YStack } from "tamagui";
import { useChat } from "../hooks/useChat";
import { Composer } from "./Composer";
import { ConversationSheet } from "./ConversationSheet";
import { EmptyState } from "./EmptyState";
import { MessageList } from "./MessageList";
import { ModelSheet } from "./ModelSheet";
import { SystemPromptSheet } from "./SystemPromptSheet";
import { TopBar } from "./TopBar";

type OpenSheet = "none" | "models" | "conversations" | "system";

export function ChatScreen() {
  const insets = useSafeAreaInsets();
  const chat = useChat();
  const [sheet, setSheet] = useState<OpenSheet>("none");

  const modelId = chat.conversation?.modelId ?? DEFAULT_MODEL_ID;
  const modelLabel = getModel(modelId)?.label ?? "Model";

  const pending = chat.messages.find((m) => m.pending);
  const isStreaming = Boolean(pending);

  return (
    <YStack flex={1} backgroundColor="$background" paddingTop={insets.top}>
      <TopBar
        title={chat.conversation?.title ?? "Curate"}
        modelLabel={modelLabel}
        onOpenModels={() => setSheet("models")}
        onOpenConversations={() => setSheet("conversations")}
        onOpenSystem={() => setSheet("system")}
        onNewChat={chat.newChat}
      />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={insets.top + 8}
      >
        {chat.messages.length === 0 ? (
          <EmptyState onPick={(t) => chat.send(t, modelId)} />
        ) : (
          <MessageList messages={chat.messages} />
        )}

        <YStack paddingBottom={Math.max(insets.bottom, 8)}>
          <Composer
            isStreaming={isStreaming}
            onSend={(t) => chat.send(t, modelId)}
            onStop={() => pending && chat.cancelMessage({ messageId: pending._id })}
          />
        </YStack>
      </KeyboardAvoidingView>

      <ModelSheet
        open={sheet === "models"}
        onOpenChange={(o) => setSheet(o ? "models" : "none")}
        activeModelId={modelId}
        onSelect={chat.setModel}
      />
      <ConversationSheet
        open={sheet === "conversations"}
        onOpenChange={(o) => setSheet(o ? "conversations" : "none")}
        conversations={chat.conversations}
        activeId={chat.activeId}
        onSelect={chat.selectConversation}
        onNew={chat.newChat}
        onDelete={chat.deleteConversation}
      />
      <SystemPromptSheet
        open={sheet === "system"}
        onOpenChange={(o) => setSheet(o ? "system" : "none")}
        value={chat.conversation?.systemPrompt}
        onSave={chat.setSystemPrompt}
      />
    </YStack>
  );
}
