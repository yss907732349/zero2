import type { Server } from "node:http";
import { createApp } from "./app.js";
import type { ApiConfig } from "./config.js";
import { loadConfig } from "./config.js";

export type StartedApi = {
  server: Server;
  config: ApiConfig;
};

export async function startServer(config: ApiConfig = loadConfig()): Promise<StartedApi> {
  const app = createApp(config);
  const server = await new Promise<Server>((resolve, reject) => {
    const started = app.listen(config.port, config.host);
    started.once("listening", () => resolve(started));
    started.once("error", reject);
  });
  console.log(JSON.stringify({ level: config.logLevel, message: "api_started", host: config.host, port: addressPort(server) }));
  return { server, config };
}

function addressPort(server: Server): number | string | undefined {
  const address = server.address();
  if (address === null) {
    return undefined;
  }
  return typeof address === "object" && address ? address.port : address;
}

if (import.meta.url === `file://${process.argv[1]?.replaceAll("\\", "/")}`) {
  startServer().catch((error) => {
    console.error(JSON.stringify({ level: "error", message: "api_start_failed", error: String(error) }));
    process.exit(1);
  });
}
