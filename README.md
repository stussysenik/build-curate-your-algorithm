# Curate

A native chat app that hands model choice and system-prompt control to the reader.

**Reviewed 2026-11-27** · 2026-07-01 → 2026-07-01 · 1 commit

- **What it is** — Expo app with React Compiler and Tamagui over Convex and NVIDIA NIM
- **Focus** — swapping free open models without touching client code
- **Learning outcome** — steer replies mid-conversation and watch tokens stream in live
- **Innovation** — every secondary surface is a bottom sheet, keeping actions under the thumb instead of pushing screens
- **Build** — one-day build, 1 commit

## Screenshots / evidence

No captured visual surface — committed images are Expo icon assets, not chat captures

## Run

```bash
pnpm install
cd packages/backend && npx convex dev
npx convex env set NVIDIA_NIM_API_KEY <your-key>
pnpm mobile
```

## Details

- `convex dev` generates `convex/_generated/*`; unresolved imports before that are expected
