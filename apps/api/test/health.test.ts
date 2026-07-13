import request from "supertest";
import { afterEach, describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";
import { loadConfig } from "../src/config.js";
import { startServer, type StartedApi } from "../src/server.js";

let started: StartedApi | undefined;

afterEach(async () => {
  if (started) {
    await new Promise<void>((resolve, reject) => {
      started?.server.close((error) => (error ? reject(error) : resolve()));
    });
    started = undefined;
  }
});

describe("API health shell", () => {
  it("responds without external infrastructure", async () => {
    const config = loadConfig({ API_HOST: "127.0.0.1", API_PORT: "3000", LOG_LEVEL: "info" });
    const response = await request(createApp(config).callback()).get("/health").expect(200);

    expect(response.body).toMatchObject({
      status: "ok",
      dependencies: {
        database: "not-required",
        redis: "not-required",
        casePackage: "not-required",
        modelKey: "not-required",
        network: "not-required"
      }
    });
  });

  it("starts with only default/example non-secret configuration", async () => {
    started = await startServer(loadConfig({ API_HOST: "127.0.0.1", API_PORT: "0", LOG_LEVEL: "info" }));
    expect(started.server.listening).toBe(true);
  });
});
