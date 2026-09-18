import { app } from './app';
import { env, validateEnv } from './config/env';
import { prisma } from './lib/prisma';

async function main() {
  validateEnv();
  await prisma.$connect();
  app.listen(env.port, () => {
    console.log(`🚀 Voxa API running on http://localhost:${env.port} (${env.nodeEnv})`);
  });
}

main().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});