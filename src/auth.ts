import { betterAuth } from "better-auth";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { bearer } from "better-auth/plugins";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import type { AppEnv } from "@/core/types/env";
import { baUser, baSession, baAccount, baVerification } from "@/db/schema/auth";

let instance: ReturnType<typeof betterAuth> | null = null;

export const getAuth = (env: AppEnv["Bindings"]) => {
  if (!instance) {
    const db = drizzle(neon(env.PG_DATABASE_URL));
    instance = betterAuth({
      baseURL: env.BETTER_AUTH_URL,
      secret: env.BETTER_AUTH_SECRET,
      database: drizzleAdapter(db, {
        provider: "pg",
        schema: {
          user: baUser,
          session: baSession,
          account: baAccount,
          verification: baVerification,
        },
      }),
      plugins: [bearer()],
      socialProviders: {
        google: {
          clientId: env.GOOGLE_CLIENT_ID,
          clientSecret: env.GOOGLE_CLIENT_SECRET,
        },
      },
      trustedOrigins: env.ALLOWED_ORIGINS
        ? env.ALLOWED_ORIGINS.split(",").map((o) => o.trim())
        : ["http://localhost:3000"],
    });
  }
  return instance;
};
