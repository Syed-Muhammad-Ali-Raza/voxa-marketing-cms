import { env } from '../config/env';
import { prisma } from '../lib/prisma';

export interface LlmModelInfo {
  id: string;
  name: string;
  context: number;
  free: boolean;
}

const ROUTER_MODEL: LlmModelInfo = {
  id: 'openrouter/free',
  name: 'OpenRouter free router (auto-pick best free model)',
  context: 200_000,
  free: true,
};

/** Built-in fallback list in case the OpenRouter catalog can't be fetched. */
const FALLBACK_FREE_MODELS: LlmModelInfo[] = [
  { id: 'nvidia/nemotron-3-ultra-550b-a55b:free', name: 'NVIDIA Nemotron 3 Ultra 550B', context: 1_000_000, free: true },
  { id: 'google/gemma-4-31b:free', name: 'Google Gemma 4 31B', context: 262_144, free: true },
  { id: 'minimax/minimax-m3:free', name: 'MiniMax M3', context: 1_000_000, free: true },
  { id: 'qwen/qwen3-coder:free', name: 'Qwen3 Coder 480B', context: 262_144, free: true },
  { id: 'thinking-machines/inkling:free', name: 'Thinking Machines Inkling', context: 1_000_000, free: true },
];

const MODEL_RECONCILE = 'llm.model';
const CACHE_TTL_MS = 60 * 60 * 1000;
const catalogCache = { at: 0, models: FALLBACK_FREE_MODELS };

/** Resolve the model to use for generation: DB override first, then env default. */
export async function getLlmModel(): Promise<string> {
  const setting = await prisma.setting.findUnique({ where: { key: MODEL_RECONCILE } });
  return setting?.value || env.llmModelDefault;
}

/** Persist the administrator's chosen model. */
export async function setLlmModel(model: string): Promise<void> {
  await prisma.setting.upsert({
    where: { key: MODEL_RECONCILE },
    update: { value: model },
    create: { key: MODEL_RECONCILE, value: model },
  });
}

/**
 * List candidate free models for the admin dropdown, resolved live from the
 * OpenRouter catalog when reachable and otherwise from a built-in fallback.
 */
export async function listLlmModels(): Promise<LlmModelInfo[]> {
  if (Date.now() - catalogCache.at < CACHE_TTL_MS) return catalogCache.models;

  try {
    const response = await fetch('https://openrouter.ai/api/v1/models', {
      headers: { 'HTTP-Referer': env.clientUrl, 'X-Title': 'Voxa website assistant' },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`status ${response.status}`);

    const data = (await response.json()) as {
      data: Array<{
        id: string;
        name: string;
        context_length?: number;
        pricing?: { prompt?: string; completion?: string };
      }>;
    };

    const free = data.data.filter((m) => Number(m.pricing?.prompt) === 0 && Number(m.pricing?.completion) === 0);
    const models: LlmModelInfo[] = [
      ROUTER_MODEL,
      ...free
        .map((m) => ({
          id: m.id,
          name: m.name,
          context: m.context_length ?? 0,
          free: true,
        }))
        .sort((a, b) => b.context - a.context)
        .slice(0, 50),
    ];
    catalogCache.at = Date.now();
    catalogCache.models = models;
    return models;
  } catch {
    catalogCache.at = Date.now();
    catalogCache.models = FALLBACK_FREE_MODELS;
    return FALLBACK_FREE_MODELS;
  }
}