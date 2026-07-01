import { ConvexProvider } from "convex/react";
import { StatusBar } from "expo-status-bar";
import type { ReactNode } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { TamaguiProvider } from "tamagui";
import config from "../tamagui.config";
import { convex } from "./lib/convex";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: "#0B0B0F" }}>
      <ConvexProvider client={convex}>
        <TamaguiProvider config={config} defaultTheme="dark">
          <SafeAreaProvider>
            <StatusBar style="light" />
            {children}
          </SafeAreaProvider>
        </TamaguiProvider>
      </ConvexProvider>
    </GestureHandlerRootView>
  );
}
