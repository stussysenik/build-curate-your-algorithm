import { useState } from "react";
import { TextInput } from "react-native";
import { Button, XStack, YStack } from "tamagui";

export function Composer({
  onSend,
  onStop,
  isStreaming,
}: {
  onSend: (text: string) => void;
  onStop: () => void;
  isStreaming: boolean;
}) {
  const [text, setText] = useState("");
  const canSend = text.trim().length > 0;

  const submit = () => {
    if (!canSend) return;
    onSend(text);
    setText("");
  };

  return (
    <XStack
      alignItems="flex-end"
      gap="$2.5"
      paddingHorizontal="$3"
      paddingTop="$2.5"
      paddingBottom="$2.5"
      borderTopWidth={1}
      borderTopColor="$borderColor"
      backgroundColor="$background"
    >
      <YStack
        flex={1}
        backgroundColor="$backgroundHover"
        borderRadius="$6"
        borderWidth={1}
        borderColor="$borderColor"
        paddingHorizontal="$3.5"
        paddingVertical="$2"
        minHeight={46}
        justifyContent="center"
      >
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Message your model…"
          placeholderTextColor="#6B6B7B"
          multiline
          style={{
            color: "#ECECF1",
            fontSize: 16,
            maxHeight: 140,
            paddingTop: 0,
            paddingBottom: 0,
          }}
          onSubmitEditing={submit}
          blurOnSubmit={false}
        />
      </YStack>

      {isStreaming ? (
        <Button
          circular
          size="$4"
          backgroundColor="$backgroundPress"
          borderColor="$borderColor"
          borderWidth={1}
          onPress={onStop}
          pressStyle={{ scale: 0.92 }}
          icon={<StopGlyph />}
        />
      ) : (
        <Button
          circular
          size="$4"
          backgroundColor={canSend ? "$accent" : "$backgroundPress"}
          onPress={submit}
          disabled={!canSend}
          pressStyle={{ scale: 0.92 }}
          icon={<SendGlyph dim={!canSend} />}
        />
      )}
    </XStack>
  );
}

function SendGlyph({ dim }: { dim: boolean }) {
  return (
    <YStack
      width={0}
      height={0}
      borderTopWidth={7}
      borderBottomWidth={7}
      borderLeftWidth={12}
      borderTopColor="transparent"
      borderBottomColor="transparent"
      borderLeftColor={dim ? "#6B6B7B" : "white"}
      marginLeft={3}
    />
  );
}

function StopGlyph() {
  return <YStack width={13} height={13} borderRadius={3} backgroundColor="$color" />;
}
