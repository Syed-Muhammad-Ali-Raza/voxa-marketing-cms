import 'dotenv/config';

const DEFAULT_JWT_SECRET = 'change-me-to-a-long-random-string';
const SECRET_LENGTH = 32;

const readInt = (value: string | undefined, fallback: number) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) && value !== undefined ? parsed : fallback;
};

export type LlmProvider = 'none' | 'openai' | 'openrouter' | 'custom';

const llmProvider = (process.env.LLM_PROVIDER ?? 'none').toLowerCase() as LlmProvider;

const DEFAULT_BASE_URLS: Record<Exclude<LlmProvider, 'none'>, string> = {
  openai: 'https://api.openai.com/v1',
  openrouter: 'https://openrouter.ai/api/v1',
  custom: '',
};

const DEFAULT_MODELS: Record<Exclude<LlmProvider, 'none'>, string> = {
  openai: 'gpt-4o-mini',
  openrouter: 'openrouter/free',
  custom: 'gpt-4o-mini',
};

export const env = {
  port: readInt(process.env.PORT, 5000),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  databaseUrl: process.env.DATABASE_URL ?? '',
  jwtSecret: process.env.JWT_SECRET ?? DEFAULT_JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '7d',
  clientUrl: process.env.CLIENT_URL ?? 'http://localhost:5173',
  seedAdminEmail: process.env.SEED_ADMIN_EMAIL ?? 'admin@voxa.ai',
  seedAdminPassword: process.env.SEED_ADMIN_PASSWORD ?? 'Admin@123',
  ragEnabled: (process.env.RAG_ENABLED ?? 'true').toLowerCase() === 'true',
  ragTopK: readInt(process.env.RAG_TOP_K, 4),
  llmProvider,
  // Graceful backward-compat: also accept OPENROUTER_API_KEY / OPENAI_API_KEY.
  llmApiKey: process.env.LLM_API_KEY ?? process.env.OPENROUTER_API_KEY ?? process.env.OPENAI_API_KEY ?? '',
  llmModelDefault:
    process.env.LLM_MODEL ??
    (llmProvider === 'openrouter' || llmProvider === 'openai' || llmProvider === 'custom'
      ? DEFAULT_MODELS[llmProvider]
      : ''),
  llmBaseUrl:
    process.env.LLM_BASE_URL ??
    (llmProvider === 'openrouter' || llmProvider === 'openai'
      ? DEFAULT_BASE_URLS[llmProvider]
      : ''),
} as const;

/** True when an LLM provider is configured AND an API key is present. */
export const llmEnabled = (llmProvider !== 'none' || process.env.LLM_BASE_URL) && Boolean(env.llmApiKey);

/** Fail fast in production when configuration is missing or insecure. */
export function validateEnv(): void {
  const warnings: string[] = [];

  if (!env.databaseUrl) warnings.push('DATABASE_URL is missing. Set it in backend/.env');

  if (llmProvider === 'custom' && !process.env.LLM_BASE_URL) {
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