import { z } from "zod";

// Every secret and setting the app needs, validated once at startup.
// Nothing else in the codebase reads process.env directly.
const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  APP_URL: z.url().default("http://localhost:3000"),

  DATABASE_URL: z.string().min(1),

  AUTH_SECRET: z.string().min(32),
  AUTH_GOOGLE_ID: z.string().min(1),
  AUTH_GOOGLE_SECRET: z.string().min(1),

  STRIPE_SECRET_KEY: z.string().startsWith("sk_"),
  STRIPE_WEBHOOK_SECRET: z.string().startsWith("whsec_"),
  STRIPE_PRICE_STARTER: z.string().startsWith("price_"),
  STRIPE_PRICE_TEAM: z.string().startsWith("price_"),

  RESEND_API_KEY: z.string().startsWith("re_"),
  EMAIL_FROM: z.string().min(1).default("Closely <hello@closely.app>"),

  CRON_SECRET: z.string().min(16),
});

export type Env = z.infer<typeof envSchema>;

export const env: Env = envSchema.parse(process.env);
