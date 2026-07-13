import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const outputDir = join(process.cwd(), "apps/miniapp/dist/build/mp-weixin");
if (!existsSync(outputDir) || !statSync(outputDir).isDirectory()) {
  throw new Error(`WeChat output directory is missing: ${relative(process.cwd(), outputDir)}`);
}

const forbiddenNames = new Set(["h5", "douyin", "web-admin", "webadmin"]);
const stack = [outputDir];
while (stack.length > 0) {
  const current = stack.pop();
  if (!current) {
    continue;
  }
  for (const entry of readdirSync(current)) {
    const path = join(current, entry);
    const stat = statSync(path);
    const lower = entry.toLowerCase();
    for (const forbidden of forbiddenNames) {
      if (lower.includes(forbidden)) {
        throw new Error(`Unsupported platform artifact found: ${relative(process.cwd(), path)}`);
      }
    }
    if (stat.isDirectory()) {
      stack.push(path);
      continue;
    }
    if (entry === "manifest.json") {
      const text = readFileSync(path, "utf8").toLowerCase();
      for (const forbidden of forbiddenNames) {
        if (text.includes(forbidden)) {
          throw new Error(`Unsupported platform manifest content found: ${relative(process.cwd(), path)}`);
        }
      }
    }
  }
}

const appJson = join(outputDir, "app.json");
if (!existsSync(appJson)) {
  throw new Error("WeChat output is missing app.json.");
}

console.log(`WeChat output verified: ${relative(process.cwd(), outputDir)}`);
