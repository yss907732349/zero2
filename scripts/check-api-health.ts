import { request } from "node:http";
import { startServer } from "../apps/api/src/server.js";
import { loadConfig } from "../apps/api/src/config.js";

const started = await startServer(loadConfig({ API_HOST: "127.0.0.1", API_PORT: "0", LOG_LEVEL: "info" }));
const address = started.server.address();
const port = typeof address === "object" && address ? address.port : undefined;

if (!port) {
  throw new Error("API server did not expose a local port.");
}

const body = await new Promise<string>((resolve, reject) => {
  const req = request(
    {
      host: "127.0.0.1",
      port,
      path: "/health",
      method: "GET"
    },
    (res) => {
      let data = "";
      res.setEncoding("utf8");
      res.on("data", (chunk) => {
        data += chunk;
      });
      res.on("end", () => {
        if (res.statusCode !== 200) {
          reject(new Error(`Health endpoint returned ${res.statusCode}: ${data}`));
          return;
        }
        resolve(data);
      });
    }
  );
  req.on("error", reject);
  req.end();
});

await new Promise<void>((resolve, reject) => {
  started.server.close((error) => (error ? reject(error) : resolve()));
});

const parsed = JSON.parse(body) as { status?: string; dependencies?: Record<string, string> };
if (
  parsed.status !== "ok" ||
  parsed.dependencies?.database !== "not-required" ||
  parsed.dependencies?.modelKey !== "not-required"
) {
  throw new Error(`Unexpected health response: ${body}`);
}

console.log("API health verified.");
