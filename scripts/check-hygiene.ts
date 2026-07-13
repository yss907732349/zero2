import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.cwd();
const ignoredDirectories = new Set([
  ".git",
  ".codex",
  "node_modules",
  "dist",
  "coverage",
  ".vite",
  ".uni",
  "unpackage"
]);
const textExtensions = new Set([
  ".cjs",
  ".css",
  ".env",
  ".example",
  ".gitignore",
  ".gitattributes",
  ".html",
  ".json",
  ".md",
  ".mjs",
  ".scss",
  ".ts",
  ".tsx",
  ".vue",
  ".yaml",
  ".yml"
]);
const secretPatterns = [
  /sk-[A-Za-z0-9_-]{20,}/,
  /AKIA[0-9A-Z]{16}/,
  /(?<!example_)(?:api|secret|token|password|passwd|pwd)[A-Z0-9_ -]*[:=]\s*["']?(?!$|change-me|example|placeholder|none|null|undefined)[A-Za-z0-9_./+=-]{12,}/i
];
const machineExecutablePathPatterns = [
  /[A-Z]:\\(?:Program Files|Users\\[^\\]+\\AppData)\\[^\n]*(?:node|pnpm|npm|python|git)\.(?:exe|cmd)/i
];

function extension(path: string): string {
  const index = path.lastIndexOf(".");
  return index >= 0 ? path.slice(index) : path;
}

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

const stack = [root];
while (stack.length > 0) {
  const current = stack.pop();
  if (!current) {
    continue;
  }
  for (const entry of readdirSync(current)) {
    if (ignoredDirectories.has(entry)) {
      continue;
    }
    const path = join(current, entry);
    const stat = statSync(path);
    if (stat.isDirectory()) {
      stack.push(path);
      continue;
    }
    if (!textExtensions.has(extension(entry))) {
      continue;
    }

    const relativePath = relative(root, path);
    const buffer = readFileSync(path);
    const text = buffer.toString("utf8");
    if (Buffer.from(text, "utf8").compare(buffer) !== 0) {
      fail(`${relativePath} is not valid UTF-8.`);
    }
    if (text.includes("\r\n") || text.includes("\r")) {
      fail(`${relativePath} contains non-LF line endings.`);
    }
    if (relativePath !== "pnpm-lock.yaml") {
      for (const pattern of secretPatterns) {
        if (pattern.test(text)) {
          fail(`${relativePath} appears to contain a committed secret.`);
        }
      }
    }
    for (const pattern of machineExecutablePathPatterns) {
      if (pattern.test(text)) {
        fail(`${relativePath} contains a machine-specific executable path.`);
      }
    }
  }
}

console.log("Encoding and secret hygiene verified.");
