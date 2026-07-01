import { Paragraph, SizableText, XStack, YStack } from "tamagui";

const SUGGESTIONS = [
  "Explain a hard idea simply",
  "Draft a message I'm dreading",
  "Help me name this project",
  "Compare two approaches",
];

export function EmptyState({ onPick }: { onPick: (text: string) => void }) {
  return (
    <YStack flex={1} alignItems="center" justifyContent="center" padding="$5" gap="$5">
      <YStack alignItems="center" gap="$2">
        <YStack
          width={64}
          height={64}
          borderRadius="$8"
          backgroundColor="$accent"
          alignItems="center"
          justifyContent="center"
        >
          <SizableText size="$8" fontWeight="900" color="white">
            C
          </SizableText>
        </YStack>
        <SizableText size="$7" fontWeight="900" color="$color" paddingTop="$2">
          Curate
        </SizableText>
        <Paragraph size="$3" color="$color" opacity={0.5} textAlign="center" maxWidth={280}>
          Chat with free open models. Switch models, tune the system prompt, and
          curate how your algorithm thinks — all without leaving this screen.
        </Paragraph>
      </YStack>

      <XStack gap="$2" flexWrap="wrap" justifyContent="center" maxWidth={340}>
        {SUGGESTIONS.map((s) => (
          <YStack
            key={s}
            onPress={() => onPick(s)}
            pressStyle={{ scale: 0.96, opacity: 0.8 }}
            paddingHorizontal="$3.5"
            paddingVertical="$2.5"
            borderRadius="$6"
            backgroundColor="$backgroundHover"
            borderWidth={1}
            borderColor="$borderColor"
          >
            <SizableText size="$2" color="$color" opacity={0.8}>
              {s}
            </SizableText>
          </YStack>
        ))}
      </XStack>
    </YStack>
  );
}
