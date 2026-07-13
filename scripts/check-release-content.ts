import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const productionCasesRoot = join(process.cwd(), "cases");
if (!existsSync(productionCasesRoot)) {
  console.log("No production case directory found.");
  process.exit(0);
}

const manifests: string[] = [];
const stack = [productionCasesRoot];
while (stack.length > 0) {
  const current = stack.pop();
  if (!current) {
    continue;
  }
  for (const entry of readdirSync(current)) {
    const path = join(current, entry);
    if (statSync(path).isDirectory()) {
      stack.push(path);
      continue;
    }
    if (entry === "manifest.json") {
      manifests.push(path);
    }
  }
}

for (const manifestPath of manifests) {
  const manifest = JSON.parse(readFileSync(manifestPath, "utf8")) as { testOnly?: boolean; caseId?: string };
  if (manifest.testOnly) {
    throw new Error(
      `Production case catalog cannot include testOnly package ${manifest.caseId ?? ""} at ${relative(process.cwd(), manifestPath)}`
    );
  }
}

console.log("Release-content guard verified.");
