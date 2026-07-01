import { useEffect, useState } from "react";
import { TextInput } from "react-native";
import { Button, Paragraph, SizableText, XStack, YStack } from "tamagui";
import { AppSheet } from "./AppSheet";

/**
 * The "curate your algorithm" lever. The system prompt is the single biggest
 * steering control over how every model in the conversation behaves, so it gets
 * its own first-class sheet with a few starting recipes.
 */
const RECIPES: { label: string; prompt: string }[] = [
  {
    label: "Concise",
    prompt: "Answer in as few words as possible. No preamble, no filler. Bullet points over paragraphs.",
  },
  {
    label: "Socratic",
    prompt: "Never give the answer directly. Guide me to it by asking one sharp question at a time.",
  },
  {
    label: "Senior engineer",
    prompt: "You are a staff engineer. Push back on bad ideas, quantify tradeoffs, prefer the boring solution, and show code.",
  },
  {
    label: "Brainstorm",
    prompt: "Be expansive and generative. Offer many divergent ideas before converging. Favor surprising angles.",
  },
];

export function SystemPromptSheet({
  open,
  onOpenChange,
  value,
  onSave,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  value: string | undefined;
  onSave: (prompt: string) => void;
}) {
  const [draft, setDraft] = useState(value ?? "");

  // Re-seed when the active conversation changes underneath the sheet.
  useEffect(() => {
    if (open) setDraft(value ?? "");
  }, [open, value]);

  return (
    <AppSheet open={open} onOpenChange={onOpenChange} snapPoints={[80]}>
      <SizableText size="$5" fontWeight="800" color="$color">
        Curate your algorithm
      </SizableText>
      <Paragraph size="$2" color="$color" opacity={0.5}>
        The system prompt steers every model in this chat. Tune it, or start from
        a recipe.
      </Paragraph>

      <XStack gap="$2" flexWrap="wrap" paddingTop="$1">
        {RECIPES.map((r) => (
          <YStack
            key={r.label}
            onPress={() => setDraft(r.prompt)}
            pressStyle={{ scale: 0.95 }}
            paddingHorizontal="$3"
            paddingVertical="$1.5"
            borderRadius="$10"
            backgroundColor="$backgroundHover"
            borderWidth={1}
            borderColor="$borderColor"
          >
            <SizableText size="$2" color="$color" opacity={0.85}>
              {r.label}
            </SizableText>
          </YStack>
        ))}
      </XStack>

      <YStack
        backgroundColor="$backgroundHover"
        borderRadius="$5"
        borderWidth={1}
        borderColor="$borderColor"
        padding="$3"
        minHeight={160}
        marginTop="$2"
      >
        <TextInput
          value={draft}
          onChangeText={setDraft}
          placeholder="e.g. You are a witty, ruthless editor who cuts every unnecessary word…"
          placeholderTextColor="#6B6B7B"
          multiline
          textAlignVertical="top"
          style={{ color: "#ECECF1", fontSize: 15, lineHeight: 22, minHeight: 140 }}
        />
      </YStack>

      <XStack gap="$2" paddingTop="$2">
        <Button
          flex={1}
          chromeless
          borderColor="$borderColor"
          borderWidth={1}
          onPress={() => setDraft("")}
          pressStyle={{ opacity: 0.6 }}
        >
          <SizableText color="$color" opacity={0.7}>
            Clear
          </SizableText>
        </Button>
        <Button
          flex={2}
          backgroundColor="$accent"
          onPress={() => {
            onSave(draft.trim());
            onOpenChange(false);
          }}
          pressStyle={{ scale: 0.98 }}
        >
          <SizableText color="white" fontWeight="700">
            Save
          </SizableText>
        </Button>
      </XStack>
    </AppSheet>
  );
}
