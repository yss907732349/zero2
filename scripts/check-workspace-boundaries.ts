import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.cwd();
const approvedWorkspaces = new Set([
  "apps/api",
  "apps/miniapp",
  "packages/domain",
  "packages/case-schema",
  "packages/test-fixtures"
]);

const forbiddenTerms = [
  "h5",
  "douyin",
  "web-admin",
  "webadmin",
  "voice",
  "speech",
  "tts",
  "runtime-generation",
  "runtime generation",
  "script-generator",
  "advertising",
  "ads",
  "economy",
  "ranking"
];

type PackageJson = {
  name?: string;
  scripts?: Record<string, string>;
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
};

function readJson<T>(path: string): T {
  return JSON.parse(readFileSync(path, "utf8")) as T;
}

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

const workspace = readFileSync(join(root, "pnpm-workspace.yaml"), "utf8");
const packageBlock = workspace.match(/^packages:\s*\r?\n((?:\s+-\s+.+\r?\n?)+)/m)?.[1];
if (!packageBlock) {
  fail("pnpm-workspace.yaml has no readable packages block.");
}
const configuredWorkspaces = new Set(
  [...packageBlock.matchAll(/^\s+-\s+["']([^"']+)["']\s*$/gm)].map((match) => match[1])
);
for (const workspacePath of approvedWorkspaces) {
  if (!configuredWorkspaces.has(workspacePath)) {
    fail(`Workspace is missing approved package path: ${workspacePath}`);
  }
}
for (const workspacePath of configuredWorkspaces) {
  if (!approvedWorkspaces.has(workspacePath)) {
    fail(`Workspace contains an unapproved package path: ${workspacePath}`);
  }
}

const approvedApplications = new Set(["api", "miniapp"]);
for (const entry of readdirSync(join(root, "apps"))) {
  if (statSync(join(root, "apps", entry)).isDirectory() && !approvedApplications.has(entry)) {
    fail(`apps contains an unapproved application directory: ${entry}`);
  }
}

const packageJsonPaths = [
  "package.json",
  ...Array.from(approvedWorkspaces, (path) => `${path}/package.json`)
];

for (const packagePath of packageJsonPaths) {
  const fullPath = join(root, packagePath);
  const pkg = readJson<PackageJson>(fullPath);
  const inspected = JSON.stringify({
    name: pkg.name,
    scripts: pkg.scripts ?? {},
    dependencies: pkg.dependencies ?? {},
    devDependencies: pkg.devDependencies ?? {},
    peerDependencies: pkg.peerDependencies ?? {}
  }).toLowerCase();
  for (const term of forbiddenTerms) {
    if (inspected.includes(term)) {
      fail(`${packagePath} contains forbidden target or dependency term: ${term}`);
    }
  }
}

const miniappManifestPath = join(root, "apps/miniapp/src/manifest.json");
const miniappManifest = readJson<Record<string, unknown>>(miniappManifestPath);
for (const key of Object.keys(miniappManifest)) {
  const normalized = key.toLowerCase();
  if (normalized.startsWith("mp-") && normalized !== "mp-weixin") {
    fail(`Miniapp manifest contains an unapproved platform target: ${key}`);
  }
  if (normalized === "h5") {
    fail(`Miniapp manifest contains an unapproved platform target: ${key}`);
  }
}

const sharedRoots = ["packages/domain/src", "packages/case-schema/src"];
const importPattern = /from\s+["']([^"']+)["']|import\(["']([^"']+)["']\)/g;
for (const sharedRoot of sharedRoots) {
  const absolute = join(root, sharedRoot);
  const stack = [absolute];
  while (stack.length > 0) {
    const current = stack.pop();
    if (!current) {
      continue;
    }
    for (const entry of readdirSync(current)) {
      const path = join(current, entry);
      const stat = statSync(path);
      if (stat.isDirectory()) {
        stack.push(path);
        continue;
      }
      if (!path.endsWith(".ts")) {
        continue;
      }
      const text = readFileSync(path, "utf8");
      for (const match of text.matchAll(importPattern)) {
        const specifier = match[1] ?? match[2] ?? "";
        if (
          specifier.includes("apps/") ||
          specifier.includes("@ai-detective/api") ||
          specifier.includes("@ai-detective/miniapp")
        ) {
          fail(`${relative(root, path)} imports application-layer module: ${specifier}`);
        }
      }
    }
  }
}

console.log("Workspace boundaries verified.");
