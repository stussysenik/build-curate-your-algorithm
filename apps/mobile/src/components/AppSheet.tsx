import type { ReactNode } from "react";
import { Sheet } from "tamagui";

/**
 * Shared bottom-sheet shell. Every secondary surface in the app (models,
 * conversations, system prompt) is one of these — actions come to the thumb
 * instead of pushing a new screen. That's the whole "no UI travel distance" idea.
 */
export function AppSheet({
  open,
  onOpenChange,
  children,
  snapPoints,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: ReactNode;
  snapPoints?: number[];
}) {
  return (
    <Sheet
      modal
      open={open}
      onOpenChange={onOpenChange}
      snapPoints={snapPoints}
      snapPointsMode={snapPoints ? "percent" : "fit"}
      dismissOnSnapToBottom
      zIndex={100_000}
      animation="medium"
    >
      <Sheet.Overlay
        animation="lazy"
        enterStyle={{ opacity: 0 }}
        exitStyle={{ opacity: 0 }}
        backgroundColor="rgba(0,0,0,0.6)"
      />
      <Sheet.Handle backgroundColor="$borderColor" />
      <Sheet.Frame
        backgroundColor="$background"
        borderTopLeftRadius="$8"
        borderTopRightRadius="$8"
        borderColor="$borderColor"
        borderWidth={1}
        paddingHorizontal="$4"
        paddingTop="$3"
        paddingBottom="$6"
        gap="$3"
      >
        {children}
      </Sheet.Frame>
    </Sheet>
  );
}
