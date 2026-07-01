import { Button, SizableText, XStack, YStack } from "tamagui";

/**
 * The whole control surface lives here. Each control opens a sheet rather than
 * navigating — model picker, history, and the system-prompt ("curate") lever
 * are all one tap away and one tap back.
 */
export function TopBar({
  title,
  modelLabel,
  onOpenModels,
  onOpenConversations,
  onOpenSystem,
  onNewChat,
}: {
  title: string;
  modelLabel: string;
  onOpenModels: () => void;
  onOpenConversations: () => void;
  onOpenSystem: () => void;
  onNewChat: () => void;
}) {
  return (
    <XStack
      alignItems="center"
      justifyContent="space-between"
      paddingHorizontal="$3"
      paddingVertical="$2"
      gap="$2"
      borderBottomWidth={1}
      borderBottomColor="$borderColor"
    >
      <Button
        chromeless
        size="$3"
        paddingHorizontal="$2"
        onPress={onOpenConversations}
        pressStyle={{ opacity: 0.6 }}
        icon={<Glyph kind="list" />}
      />

      <YStack flex={1} alignItems="center" gap="$0.5">
        <SizableText size="$3" fontWeight="700" color="$color" numberOfLines={1}>
          {title}
        </SizableText>
        <XStack
          alignItems="center"
          gap="$1.5"
          paddingHorizontal="$2"
          paddingVertical="$1"
          borderRadius="$10"
          backgroundColor="$backgroundHover"
          borderWidth={1}
          borderColor="$borderColor"
          onPress={onOpenModels}
          pressStyle={{ opacity: 0.7 }}
        >
          <YStack width={6} height={6} borderRadius={3} backgroundColor="$accent" />
          <SizableText size="$1" color="$color" opacity={0.8}>
            {modelLabel}
          </SizableText>
        </XStack>
      </YStack>

      <XStack gap="$1">
        <Button
          chromeless
          size="$3"
          paddingHorizontal="$2"
          onPress={onOpenSystem}
          pressStyle={{ opacity: 0.6 }}
          icon={<Glyph kind="tune" />}
        />
        <Button
          chromeless
          size="$3"
          paddingHorizontal="$2"
          onPress={onNewChat}
          pressStyle={{ opacity: 0.6 }}
          icon={<Glyph kind="plus" />}
        />
      </XStack>
    </XStack>
  );
}

/** Tiny glyphs drawn from primitives so we ship zero icon-font weight. */
function Glyph({ kind }: { kind: "list" | "tune" | "plus" }) {
  if (kind === "plus") {
    return (
      <YStack width={18} height={18} alignItems="center" justifyContent="center">
        <YStack position="absolute" width={16} height={2} borderRadius={1} backgroundColor="$color" />
        <YStack position="absolute" width={2} height={16} borderRadius={1} backgroundColor="$color" />
      </YStack>
    );
  }
  if (kind === "list") {
    return (
      <YStack width={18} height={18} justifyContent="space-between" paddingVertical={3}>
        {[0, 1, 2].map((i) => (
          <YStack key={i} width={18} height={2} borderRadius={1} backgroundColor="$color" />
        ))}
      </YStack>
    );
  }
  // tune: two sliders
  return (
    <YStack width={18} height={18} justifyContent="space-around" paddingVertical={2}>
      <XStack alignItems="center">
        <YStack width={11} height={2} borderRadius={1} backgroundColor="$color" />
        <YStack width={6} height={6} borderRadius={3} backgroundColor="$color" marginLeft={-2} />
      </XStack>
      <XStack alignItems="center">
        <YStack width={4} height={6} borderRadius={3} backgroundColor="$color" />
        <YStack width={13} height={2} borderRadius={1} backgroundColor="$color" marginLeft={-1} />
      </XStack>
    </YStack>
  );
}
