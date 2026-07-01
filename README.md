# Curate

A native-first AI chat app where you **curate your own algorithm** — switch
between free open models, tune the steering system prompt, and watch answers
stream in. Every secondary surface is a bottom sheet, so actions come to your
thumb instead of pushing a new screen (zero UI travel distance).

## Stack

| Layer | Choice | Why |
|---|---|---|
| Monorepo | Turborepo + pnpm | One install, shared types across app ↔ backend |
| App | Expo SDK 56 · React 19.2 · **React Compiler** | Native iOS/Android (+ web), auto-memoized |
| UI | **Tamagui 2** | One component tree for native + web; replaces UnoCSS/Tachyons/StyleX |
| Backend | **Convex** | End-to-end TS, reactive queries — streamed tokens land live with no socket wiring |
| AI | Vercel **AI SDK** (`openai-compatible`) | Provider-agnostic; one-line swap to AI Gateway / GLM later |
| Provider | **NVIDIA NIM** | Free hosted open models (Kimi K2, DeepSeek R1, Llama, Qwen, Nemotron) |

> Decisions intentionally dropped: Gleam / "language-agnostic" backend (Convex is
> the backend), Effect.ts (Convex already gives typed functions + retries),
> UnoCSS/Tachyons/StyleX (web CSS engines, don't apply to React Native).

## Layout

```
apps/mobile/            Expo app — sheet-driven chat surface
  src/components/        ChatScreen, MessageList, Composer, *Sheet, TopBar …
  src/hooks/useChat.ts   reactive data + actions
  tamagui.config.ts      design system (dark, warm-violet accent)
packages/backend/       Convex
  convex/schema.ts       conversations + messages
  convex/nim.ts          streaming generation against NVIDIA NIM
  convex/models.ts       model catalog (shared with the app)
```

## Run it (3 credentialed steps)

```bash
pnpm install                       # already done if you're reading this

# 1. Provision Convex (logs you in, generates types, writes EXPO_PUBLIC_CONVEX_URL)
cd packages/backend && npx convex dev      # leave running

# 2. Give the backend a free NIM key (grab one at https://build.nvidia.com)
npx convex env set NVIDIA_NIM_API_KEY <your-key>

# 3. Start the app (new terminal, from repo root)
pnpm mobile                        # press i / a, or scan with Expo Go
```

`convex dev` (step 1) is what generates `packages/backend/convex/_generated/*`.
Until it runs once, TypeScript can't resolve `@repo/backend/api` — that's
expected, not a bug.

## Features

- Streaming chat with a blinking caret; **Stop** mid-generation
- **Model sheet** — switch NIM models per conversation, capability tags
- **Curate sheet** — edit the system prompt, with starter recipes
- **History sheet** — conversations list, new/delete, live previews
- Reasoning models (DeepSeek R1) stream a collapsible "thinking" channel
- Inline errors with the failure reason surfaced on the message
