import path from 'node:path';
import { env } from '../config/env';
import type { FeatureExtractionPipeline, Tensor } from '@huggingface/transformers';

const MODEL = 'Xenova/all-MiniLM-L6-v2';
const HASH_DIMENSIONS = 384;

// Keep the downloaded model inside the project so it's cached and git-ignored.
const CACHE_DIR = path.join(process.cwd(), 'cache', 'hf');

let extractorPromise: Promise<FeatureExtractionPipeline> | null = null;

async function getExtractor(): Promise<FeatureExtractionPipeline> {
  if (!extractorPromise) {
    extractorPromise = (async () => {
      // Dynamic import keeps a single module singleton. Set the cache vars on
      // THIS instance: a separate static `import { env }` can be a *different*
      // module instance under ESM (tsx), so mutating it would be ignored.
      const transformers = await import('@huggingface/transformers');
      transformers.env.cacheDir = CACHE_DIR;
      transformers.env.allowRemoteModels = true;
      const { pipeline } = transformers;
      return (await pipeline('feature-extraction', MODEL)) as FeatureExtractionPipeline;
    })();
  }
  return extractorPromise;
}

function hash(value: string): number {
  let result = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    result ^= value.charCodeAt(index);
    result = Math.imul(result, 16777619);
  }
  return result >>> 0;
}

function normalize(vector: number[]): number[] {
  const magnitude = Math.sqrt(vector.reduce((sum, value) => sum + value * value, 0));
  return magnitude === 0 ? vector : vector.map((value) => value / magnitude);
}

/** Deterministic 384-dimension lexical vectors for the compact Function bundle. */
function hashEmbedding(text: string): number[] {
  const vector = new Array<number>(HASH_DIMENSIONS).fill(0);
  const tokens = (text.toLowerCase().match(/[a-z0-9]+/g) ?? []).filter((token) => token.length > 1);

  for (const token of tokens) {
    const value = hash(token);
    vector[value % HASH_DIMENSIONS] += (value & 1 ? 1 : -1) * Math.min(2, token.length / 3);
  }

  for (let index = 0; index < tokens.length - 1; index += 1) {
    const value = hash(`${tokens[index]}_${tokens[index + 1]}`);
    vector[value % HASH_DIMENSIONS] += value & 1 ? 0.75 : -0.75;
  }

  return normalize(vector);
}

/** Embed a text as a normalized 384-dimension vector. */
export async function embed(text: string): Promise<number[]> {
  const input = text.slice(0, 1000);
  if (env.embeddingProvider === 'hash') return hashEmbedding(input);

  const extractor = await getExtractor();
  const output = (await extractor(input, {
    pooling: 'mean',
    normalize: true,
  })) as unknown as Tensor;
  return Array.from(output.data as Float32Array);
}

export { MODEL };
