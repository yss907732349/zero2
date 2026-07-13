import Router from "@koa/router";
import Koa from "koa";
import type { ApiConfig } from "./config.js";

export function createApp(config: ApiConfig): Koa {
  const app = new Koa();
  const router = new Router();

  app.on("error", (error) => {
    console.error(JSON.stringify({ level: "error", message: "api_error", error: String(error) }));
  });

  app.use(async (ctx, next) => {
    try {
      await next();
    } catch (error) {
      ctx.status = 500;
      ctx.body = {
        code: "INTERNAL_ERROR",
        message: "Unexpected API error."
      };
      ctx.app.emit("error", error, ctx);
    }
  });

  router.get("/health", (ctx) => {
    ctx.body = {
      status: "ok",
      service: "ai-character-investigation-api",
      version: "0.1.0",
      environment: {
        host: config.host,
        logLevel: config.logLevel
      },
      dependencies: {
        database: "not-required",
        redis: "not-required",
        casePackage: "not-required",
        modelKey: "not-required",
        network: "not-required"
      }
    };
  });

  app.use(router.routes());
  app.use(router.allowedMethods());
  return app;
}
