import 'dotenv/config';

const DEFAULT_JWT_SECRET = 'change-me-to-a-long-random-string';
const SECRET_LENGTH = 32;

const readNumber = (value: string | undefined, fallback: number) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) && value !== undefined ? parsed : fallback;
};

const readInt = (value: string | undefined, fallback: number, min: number) => {
  const parsed = readNumber(value, fallback);
  return Math.max(min, Math.floor(parsed));
};

export type LlmProvider = 'none' | 'openai' | 'openrouter' | 'custom';
export type EmbeddingProvider = 'minilm' | 'hash';

const VALID_LLM_PROVIDERS: LlmProvider[] = ['none', 'openai', 'openrouter', 'custom'];
const VALID_EMBEDDING_PROVIDERS: EmbeddingProvider[] = ['minilm', 'hash'];
const configuredEmbeddingProvider = (process.env.EMBEDDING_PROVIDER ?? '').trim().toLowerCase();
const embeddingProvider: EmbeddingProvider = VALID_EMBEDDING_PROVIDERS.includes(
  configuredEmbeddingProvider as EmbeddingProvider,
)
  ? (configuredEmbeddingProvider as EmbeddingProvider)
  : 'minilm';

const configuredProvider = (process.env.LLM_PROVIDER ?? '').trim().toLowerCase();
const legacyKey = process.env.OPENROUTER_API_KEY ?? process.env.OPENAI_API_KEY ?? '';
const llmProvider: LlmProvider = VALID_LLM_PROVIDERS.includes(configuredProvider as LlmProvider)
  ? (configuredProvider as LlmProvider)
  : !configuredProvider && process.env.OPENROUTER_API_KEY
    ? 'openrouter'
    : !configuredProvider && process.env.OPENAI_API_KEY
      ? 'openai'
      : 'none';

const defaultBaseUrl = (provider: LlmProvider): string => {
  if (provider === 'openai') return 'https://api.openai.com/v1';
  if (provider === 'openrouter') return 'https://openrouter.ai/api/v1';
  return '';
};

const defaultModel = (provider: LlmProvider): string => {
  if (provider === 'openai' || provider === 'custom') return 'gpt-4o-mini';
  if (provider === 'openrouter') return 'openrouter/free';
  return '';
};

export const env = {
  port: readNumber(process.env.PORT, 5000),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  databaseUrl: process.env.DATABASE_URL ?? '',
  jwtSecret: process.env.JWT_SECRET ?? DEFAULT_JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '7d',
  clientUrl: process.env.CLIENT_URL ?? 'http://localhost:5173',
  seedAdminEmail: process.env.SEED_ADMIN_EMAIL ?? 'admin@voxa.ai',
  seedAdminPassword: process.env.SEED_ADMIN_PASSWORD ?? 'Admin@123',
  ragEnabled: (process.env.RAG_ENABLED ?? 'true').toLowerCase() === 'true',
  ragTopK: readInt(process.env.RAG_TOP_K, 4, 1),
  ragMinScore: Math.max(0, readNumber(process.env.RAG_MIN_SCORE, 0.22)),
  embeddingProvider,
  llmProvider,
  // Graceful backward-compat: also accept OPENROUTER_API_KEY / OPENAI_API_KEY.
  llmApiKey: process.env.LLM_API_KEY ?? legacyKey,
  llmModelDefault: process.env.LLM_MODEL || defaultModel(llmProvider),
  llmBaseUrl: process.env.LLM_BASE_URL || defaultBaseUrl(llmProvider),
} as const;

/** True when a valid provider has a base URL and an API key. */
export const llmEnabled =
  llmProvider !== 'none' && Boolean(env.llmBaseUrl) && Boolean(env.llmApiKey);

/** Fail fast in production when configuration is missing or insecure. */
export function validateEnv(): void {
  const warnings: string[] = [];

  if (!env.databaseUrl) warnings.push('DATABASE_URL is missing. Set it in backend/.env');

  if (
    configuredEmbeddingProvider &&
    !VALID_EMBEDDING_PROVIDERS.includes(configuredEmbeddingProvider as EmbeddingProvider)
  ) {
    warnings.push(
      `EMBEDDING_PROVIDER=${configuredEmbeddingProvider} is invalid. Using local MiniLM embeddings.`,
    );
  }
  if (configuredProvider && !VALID_LLM_PROVIDERS.includes(configuredProvider as LlmProvider)) {
    warnings.push(`LLM_PROVIDER=${configuredProvider} is invalid. Using offline retrieval.`);
  }
  if (llmProvider === 'custom' && !env.llmBaseUrl) {
    warnings.push('LLM_PROVIDER=custom requires LLM_BASE_URL. Set it in backend/.env');
  }
  if (llmProvider !== 'none' && !env.llmApiKey) {
    warnings.push(
      `LLM_PROVIDER=${llmProvider} is set but no API key was found (set LLM_API_KEY). The chatbot will fall back to offline retrieval answers.`,
    );
  }

  if (env.nodeEnv === 'production') {
    if (env.jwtSecret === DEFAULT_JWT_SECRET || env.jwtSecret.length < SECRET_LENGTH) {
      warnings.push(`JWT_SECRET is insecure in production. Use a secret of at least ${SECRET_LENGTH} characters.`);
    }
    if (env.seedAdminPassword === 'Admin@123') {
      warnings.push('SEED_ADMIN_PASSWORD is still the default. Change it before seeding production.');
    }
  }

  for (const warning of warnings) {
    console.warn(`[config] ${warning}`);
  }

  if (env.nodeEnv === 'production' && warnings.some((w) => w.startsWith('DATABASE_URL'))) {
    throw new Error('Refusing to start: invalid configuration.');
  }
}