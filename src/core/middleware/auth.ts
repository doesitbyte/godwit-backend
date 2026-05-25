import type { MiddlewareHandler } from "hono";
import { createErrorEnvelope } from "@/core/types/response";
import type { AppEnv } from "@/core/types/env";
import { getAuth } from "@/auth";

const unauthorized = (c: Parameters<MiddlewareHandler<AppEnv>>[0]) =>
  c.json(
    createErrorEnvelope({ code: "UNAUTHORIZED" as const, message: "Unauthorized" }),
    401
  );

export const authMiddleware: MiddlewareHandler<AppEnv> = async (c, next) => {
  const auth = getAuth(c.env);
  const session = await auth.api.getSession({ headers: c.req.raw.headers });

  if (!session?.user) return unauthorized(c);

  c.set("userId", session.user.id);
  await next();
};
