import type { Doc, Id } from "@repo/backend/dataModel";
import { getModel } from "@repo/backend/models";
import { Button, Paragraph, ScrollView, SizableText, XStack, YStack } from "tamagui";
import { AppSheet } from "./AppSheet";

export function ConversationSheet({
  open,
  onOpenChange,
  conversations,
  activeId,
  onSelect,
  onNew,
  onDelete,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  conversations: Doc<"conversations">[];
  activeId: Id<"conversations"> | null;
  onSelect: (id: Id<"conversations">) => void;
  onNew: () => void;
  onDelete: (id: Id<"conversations">) => void;
}) {
  return (
    <AppSheet open={open} onOpenChange={onOpenChange} snapPoints={[85]}>
      <XStack alignItems="center" justifyContent="space-between">
        <SizableText size="$5" fontWeight="800" color="$color">
          History
        </SizableText>
        <Button
          size="$2.5"
          backgroundColor="$accent"
          borderRadius="$10"
          paddingHorizontal="$3"
          onPress={() => {
            onNew();
            onOpenChange(false);
          }}
          pressStyle={{ scale: 0.95 }}
        >
          <SizableText size="$2" color="white" fontWeight="700">
            New chat
          </SizableText>
        </Button>
      </XStack>

      <ScrollView showsVerticalScrollIndicator={false}>
        <YStack gap="$2" paddingTop="$2" paddingBottom="$4">
          {conversations.length === 0 ? (
            <Paragraph size="$2" color="$color" opacity={0.4} paddingVertical="$4">
              No conversations yet. Start typing to create one.
            </Paragraph>
          ) : (
            conversations.map((c) => (
              <ConversationRow
                key={c._id}
                conversation={c}
                active={c._id === activeId}
                onSelect={() => {
                  onSelect(c._id);
                  onOpenChange(false);
                }}
                onDelete={() => onDelete(c._id)}
              />
            ))
          )}
        </YStack>
      </ScrollView>
    </AppSheet>
  );
}

function ConversationRow({
  conversation,
  active,
  onSelect,
  onDelete,
}: {
  conversation: Doc<"conversations">;
  active: boolean;
  onSelect: () => void;
  onDelete: () => void;
}) {
  const model = getModel(conversation.modelId);
  return (
    <XStack
      alignItems="center"
      gap="$2"
      backgroundColor={active ? "$backgroundPress" : "$backgroundHover"}
      borderColor={active ? "$accent" : "$borderColor"}
      borderWidth={1}
      borderRadius="$5"
      padding="$3"
    >
      <YStack flex={1} gap="$1" onPress={onSelect} pressStyle={{ opacity: 0.7 }}>
        <SizableText size="$3" fontWeight="700" color="$color" numberOfLines={1}>
          {conversation.title}
        </SizableText>
        <XStack alignItems="center" gap="$1.5">
          <SizableText size="$1" color="$accent" opacity={0.8}>
            {model?.label ?? conversation.modelId}
          </SizableText>
          {conversation.lastMessagePreview ? (
            <SizableText size="$1" color="$color" opacity={0.4} numberOfLines={1} flexShrink={1}>
              · {conversation.lastMessagePreview}
            </SizableText>
          ) : null}
        </XStack>
      </YStack>
      <Button
        chromeless
        size="$2"
        circular
        onPress={onDelete}
        pressStyle={{ opacity: 0.5 }}
        icon={
          <YStack width={14} height={14} alignItems="center" justifyContent="center">
            <YStack position="absolute" width={14} height={2} borderRadius={1} backgroundColor="#FF6B6B" rotate="45deg" />
            <YStack position="absolute" width={14} height={2} borderRadius={1} backgroundColor="#FF6B6B" rotate="-45deg" />
          </YStack>
        }
      />
    </XStack>
  );
}
