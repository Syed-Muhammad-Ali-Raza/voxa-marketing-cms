import { app } from './app';
import { env, validateEnv } from './config/env';
import { prisma } from './lib/prisma';
import { indexIfEmpty } from './services/rag.service';

async function main() {
  validateEnv();
  await prisma.$connect();

  if (env.ragEnabled) {
    try {
      await indexIfEmpty();
    } catch (err) {
      console.error('Failed to build the RAG index:', err);
    }
  }

  app.listen(env.port, () => {
    console.log(`🚀 Voxa API running on http://localhost:${env.port} (${env.nodeEnv})`);
  });
}

main().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});