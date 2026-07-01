import type { Doc } from "@repo/backend/dataModel";
import { getModel } from "@repo/backend/models";
import { useState } from "react";
import { Paragraph, SizableText, XStack, YStack } from "tamagui";

export function MessageBubble({ message }: { message: Doc<"messages"> }) {
  const isUser = message.role === "user";
  const [showReasoning, setShowReasoning] = useState(false);
  const model = message.modelId ? getModel(message.modelId) : undefined;

  if (isUser) {
    return (
      <XStack justifyContent="flex-end" paddingLeft="$6">
        <YStack
          backgroundColor="$accent"
          paddingHorizontal="$3.5"
          paddingVertical="$2.5"
          borderRadius="$6"
          borderBottomRightRadius="$2"
          maxWidth="86%"
        >
          <Paragraph color="white" size="$4" lineHeight="$5">
            {message.content}
          </Paragraph>
        </YStack>
      </XStack>
    );
  }

  return (
    <YStack paddingRight="$6" gap="$1.5">
      {model ? (
        <SizableText size="$1" color="$color" opacity={0.4} paddingLeft="$1">
          {model.label}
        </SizableText>
      ) : null}

      {message.reasoning ? (
        <YStack
          backgroundColor="$backgroundHover"
          borderRadius="$4"
          borderColor="$borderColor"
          borderWidth={1}
          overflow="hidden"
        >
          <SizableText
            size="$2"
            color="$color"
            opacity={0.6}
            paddingHorizontal="$3"
            paddingVertical="$2"
            onPress={() => setShowReasoning((s) => !s)}
            pressStyle={{ opacity: 0.9 }}
          >
            {showReasoning ? "▾ Hide thinking" : "▸ Show thinking"}
          </SizableText>
          {showReasoning ? (
            <Paragraph
              size="$2"
              color="$color"
              opacity={0.55}
              paddingHorizontal="$3"
              paddingBottom="$3"
              lineHeight="$3"
            >
              {message.reasoning}
            </Paragraph>
          ) : null}
        </YStack>
      ) : null}

      <XStack alignItems="flex-end" gap="$1">
        <Paragraph color="$color" size="$4" lineHeight="$5" flexShrink={1}>
          {message.content || (message.pending ? "" : " ")}
        </Paragraph>
        {message.pending ? <StreamingCaret /> : null}
      </XStack>

      {message.error ? (
        <SizableText size="$2" color="#FF6B6B">
          {message.error}
        </SizableText>
      ) : null}
    </YStack>
  );
}

/** Blinking caret shown while tokens are still streaming in. */
function StreamingCaret() {
  return (
    <YStack
      width={9}
      height={18}
      borderRadius={2}
      backgroundColor="$accent"
      marginBottom={3}
      animation="quick"
      opacity={1}
      enterStyle={{ opacity: 0.2 }}
    />
  );
}
