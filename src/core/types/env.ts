import type { Db } from "@/db/connections/pg";
import type { LLMService } from "@/services/llm/openai";

export type AppEnv = {
  Bindings: {
    PG_DATABASE_URL: string;
    BETTER_AUTH_SECRET: string;
    BETTER_AUTH_URL: string;
    GOOGLE_CLIENT_ID: string;
    GOOGLE_CLIENT_SECRET: string;
    OPENAI_API_KEY: string;
    ALLOWED_ORIGINS?: string;
  };
  Variables: {
    db: Db;
    userId: string;
    llm: LLMService;
  };
};
