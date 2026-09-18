import path from 'node:path';
import type { FeatureExtractionPipeline, Tensor } from '@huggingface/transformers';

const MODEL = 'Xenova/all-MiniLM-L6-v2';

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

/** Embed a text as a normalized 384-dimension vector. */
export async function embed(text: string): Promise<number[]> {
  const extractor = await getExtractor();
  const output = (await extractor(text.slice(0, 1000), {
    pooling: 'mean',
    normalize: true,
  })) as unknown as Tensor;
  return Array.from(output.data as Float32Array);
}

export { MODEL };