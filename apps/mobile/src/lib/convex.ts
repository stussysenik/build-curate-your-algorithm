import { ConvexReactClient } from "convex/react";

const url = process.env.EXPO_PUBLIC_CONVEX_URL;

if (!url) {
  // Surfaced early and loudly — the app cannot talk to the backend without it.
  // `npx convex dev` writes this into apps/mobile/.env.local for you.
  console.warn(
    "[curate] EXPO_PUBLIC_CONVEX_URL is missing. Run `pnpm --filter @repo/backend dev` " +
      "(or `npx convex dev` in packages/backend) to provision a deployment.",
  );
}

export const convex = new ConvexReactClient(url ?? "https://placeholder.convex.cloud", {
  // Keep the socket warm so streamed tokens arrive with minimal latency.
  unsavedChangesWarning: false,
});

export const isConvexConfigured = Boolean(url);
