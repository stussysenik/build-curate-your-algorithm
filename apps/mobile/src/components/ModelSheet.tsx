import { NIM_MODELS, type NimModel } from "@repo/backend/models";
import { Paragraph, ScrollView, SizableText, XStack, YStack } from "tamagui";
import { AppSheet } from "./AppSheet";

const CAP_COLOR: Record<string, string> = {
  reasoning: "#7C5CFF",
  code: "#3DD68C",
  general: "#5BA8FF",
  "long-context": "#FFB454",
};

export function ModelSheet({
  open,
  onOpenChange,
  activeModelId,
  onSelect,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  activeModelId: string | undefined;
  onSelect: (modelId: string) => void;
}) {
  return (
    <AppSheet open={open} onOpenChange={onOpenChange} snapPoints={[80]}>
      <SizableText size="$5" fontWeight="800" color="$color">
        Models
      </SizableText>
      <Paragraph size="$2" color="$color" opacity={0.5}>
        Free open models served by NVIDIA NIM. Switch any time — it applies to
        the next turn.
      </Paragraph>
      <ScrollView showsVerticalScrollIndicator={false}>
        <YStack gap="$2.5" paddingTop="$2" paddingBottom="$4">
          {NIM_MODELS.map((model) => (
            <ModelRow
              key={model.id}
              model={model}
              active={model.id === activeModelId}
              onPress={() => {
                onSelect(model.id);
                onOpenChange(false);
              }}
            />
          ))}
        </YStack>
      </ScrollView>
    </AppSheet>
  );
}

function ModelRow({
  model,
  active,
  onPress,
}: {
  model: NimModel;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <YStack
      onPress={onPress}
      pressStyle={{ scale: 0.985, opacity: 0.85 }}
      backgroundColor={active ? "$backgroundPress" : "$backgroundHover"}
      borderColor={active ? "$accent" : "$borderColor"}
      borderWidth={1}
      borderRadius="$5"
      padding="$3"
      gap="$1.5"
    >
      <XStack alignItems="center" justifyContent="space-between">
        <XStack alignItems="center" gap="$2" flexShrink={1}>
          <SizableText size="$4" fontWeight="700" color="$color">
            {model.label}
          </SizableText>
          <SizableText size="$1" color="$color" opacity={0.4}>
            {model.maker}
          </SizableText>
        </XStack>
        {active ? (
          <SizableText size="$1" color="$accent" fontWeight="700">
            ACTIVE
          </SizableText>
        ) : (
          <SizableText size="$1" color="$color" opacity={0.4}>
            {model.contextK}K ctx
          </SizableText>
        )}
      </XStack>
      <Paragraph size="$2" color="$color" opacity={0.55} lineHeight="$2">
        {model.blurb}
      </Paragraph>
      <XStack gap="$1.5" paddingTop="$1">
        {model.capabilities.map((cap) => (
          <XStack
            key={cap}
            alignItems="center"
            gap="$1"
            paddingHorizontal="$2"
            paddingVertical="$0.5"
            borderRadius="$10"
            backgroundColor="$background"
          >
            <YStack
              width={5}
              height={5}
              borderRadius={3}
              backgroundColor={CAP_COLOR[cap] ?? "#888"}
            />
            <SizableText size="$1" color="$color" opacity={0.6}>
              {cap}
            </SizableText>
          </XStack>
        ))}
      </XStack>
    </YStack>
  );
}
