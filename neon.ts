import { defineConfig } from '@neon/config/v1';

export default defineConfig({
  functions: {
    voxa: {
      name: 'Voxa API',
      source: './backend/dist/function',
      bundler: 'none',
      env: {
        NODE_ENV: 'production',
        JWT_SECRET: { value: process.env.JWT_SECRET, required: true },
        JWT_EXPIRES_IN: '7d',
        CLIENT_URL: 'https://syed-muhammad-ali-raza.github.io',
        SEED_ADMIN_EMAIL: 'admin@voxa.ai',
        SEED_ADMIN_PASSWORD: { value: process.env.SEED_ADMIN_PASSWORD, required: true },
        RAG_ENABLED: 'true',
        RAG_TOP_K: '4',
        RAG_MIN_SCORE: '0.18',
        EMBEDDING_PROVIDER: 'hash',
        LLM_PROVIDER: { value: process.env.LLM_PROVIDER, required: false, onUndefined: 'skip' },
        LLM_API_KEY: { value: process.env.LLM_API_KEY, required: false, onUndefined: 'skip' },
        LLM_MODEL: { value: process.env.LLM_MODEL, required: false, onUndefined: 'skip' },
        LLM_BASE_URL: { value: process.env.LLM_BASE_URL, required: false, onUndefined: 'skip' },
      },
    },
  },
  branch: () => ({
    functions: {
      voxa: { runtime: 'nodejs24' },
    },
  }),
});
