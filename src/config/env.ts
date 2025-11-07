import 'dotenv/config';
import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(4000),
  DATABASE_URL: z.string().url().optional(),
  DB_HOST: z.string().optional(),
  DB_PORT: z.coerce.number().int().default(5432),
  DB_USER: z.string().optional(),
  DB_PASSWORD: z.string().optional(),
  DB_NAME: z.string().optional(),
  JWT_SECRET: z
    .string()
    .min(16, 'JWT_SECRET doit contenir au moins 16 caractères')
    .default('stocklink-key'),
  CORS_ORIGIN: z.string().default('http://localhost:3000'),
  RATE_LIMIT_WINDOW_MINUTES: z.coerce.number().int().positive().default(15),
  RATE_LIMIT_MAX_REQUESTS: z.coerce.number().int().positive().default(100),
});

const rawEnv = envSchema.parse(process.env);

export const isTestEnv = rawEnv.NODE_ENV === 'test';

export const config = {
  nodeEnv: rawEnv.NODE_ENV,
  port: rawEnv.PORT,
  jwtSecret: rawEnv.JWT_SECRET,
  corsOrigin: rawEnv.CORS_ORIGIN,
  rateLimit: {
    windowMinutes: rawEnv.RATE_LIMIT_WINDOW_MINUTES,
    maxRequests: rawEnv.RATE_LIMIT_MAX_REQUESTS,
  },
  database: {
    connectionString: rawEnv.DATABASE_URL,
    host: rawEnv.DB_HOST,
    port: rawEnv.DB_PORT,
    user: rawEnv.DB_USER,
    password: rawEnv.DB_PASSWORD,
    database: rawEnv.DB_NAME,
  },
};

export default config;

