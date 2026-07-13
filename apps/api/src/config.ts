export type ApiConfig = {
  host: string;
  port: number;
  logLevel: "debug" | "info" | "warn" | "error";
};

export function loadConfig(env: NodeJS.ProcessEnv = process.env): ApiConfig {
  const port = Number.parseInt(env["API_PORT"] ?? "3000", 10);
  if (!Number.isInteger(port) || port < 0 || port > 65535) {
    throw new Error(`Invalid API_PORT: ${env["API_PORT"]}`);
  }

  const logLevel = env["LOG_LEVEL"] ?? "info";
  if (!["debug", "info", "warn", "error"].includes(logLevel)) {
    throw new Error(`Invalid LOG_LEVEL: ${logLevel}`);
  }

  return {
    host: env["API_HOST"] ?? "127.0.0.1",
    port,
    logLevel: logLevel as ApiConfig["logLevel"]
  };
}
