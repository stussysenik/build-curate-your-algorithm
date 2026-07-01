/**
 * Catalog of free / open models served by NVIDIA NIM.
 * NIM exposes an OpenAI-compatible API at https://integrate.api.nvidia.com/v1,
 * so every model here is reachable through the AI SDK `openai-compatible` provider.
 *
 * This file is intentionally framework-free so it can be imported by both the
 * Convex backend (to validate requests) and the Expo app (to render the picker)
 * without pulling in server or native dependencies.
 */

export type ModelCapability = "reasoning" | "code" | "general" | "long-context";

export interface NimModel {
  /** The exact model id passed to the NIM API. */
  id: string;
  /** Human label shown in the model sheet. */
  label: string;
  /** Provider/lab behind the weights. */
  maker: string;
  /** One-line pitch shown under the label. */
  blurb: string;
  /** Tags used for filtering and the capability dots. */
  capabilities: ModelCapability[];
  /** Approximate context window in tokens, for display. */
  contextK: number;
  /** Whether this model streams its chain-of-thought as a separate channel. */
  reasoner?: boolean;
}

export const NIM_MODELS: NimModel[] = [
  {
    id: "moonshotai/kimi-k2-instruct",
    label: "Kimi K2",
    maker: "Moonshot AI",
    blurb: "Agentic MoE flagship — strong tool use and long-form reasoning.",
    capabilities: ["general", "reasoning", "long-context"],
    contextK: 128,
  },
  {
    id: "deepseek-ai/deepseek-r1",
    label: "DeepSeek R1",
    maker: "DeepSeek",
    blurb: "Open reasoning model with visible step-by-step thinking.",
    capabilities: ["reasoning", "code"],
    contextK: 64,
    reasoner: true,
  },
  {
    id: "meta/llama-3.3-70b-instruct",
    label: "Llama 3.3 70B",
    maker: "Meta",
    blurb: "Reliable all-rounder. Great default for everyday chat.",
    capabilities: ["general"],
    contextK: 128,
  },
  {
    id: "qwen/qwen2.5-coder-32b-instruct",
    label: "Qwen2.5 Coder",
    maker: "Alibaba",
    blurb: "Tuned for code generation, refactors, and review.",
    capabilities: ["code", "general"],
    contextK: 32,
  },
  {
    id: "nvidia/llama-3.1-nemotron-70b-instruct",
    label: "Nemotron 70B",
    maker: "NVIDIA",
    blurb: "NVIDIA-aligned Llama tuned for helpfulness and instruction following.",
    capabilities: ["general", "reasoning"],
    contextK: 128,
  },
];

export const DEFAULT_MODEL_ID = NIM_MODELS[0]!.id;

export function isKnownModel(id: string): boolean {
  return NIM_MODELS.some((m) => m.id === id);
}

export function getModel(id: string): NimModel | undefined {
  return NIM_MODELS.find((m) => m.id === id);
}
