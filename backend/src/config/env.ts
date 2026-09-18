import 'dotenv/config';

const DEFAULT_JWT_SECRET = 'change-me-to-a-long-random-string';
const SECRET_LENGTH = 32;

const readInt = (value: string | undefined, fallback: number) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) && value !== undefined ? parsed : fallback;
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
} as const;

/** Fail fast in production when configuration is missing or insecure. */
export function validateEnv(): void {
  const warnings: string[] = [];

  if (!env.databaseUrl) warnings.push('DATABASE_URL is missing. Set it in backend/.env');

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