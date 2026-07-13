import { existsSync, readdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { loadCasePackage, relativePackagePath } from "./loader.js";

const args = process.argv.slice(2);
const fixturesMode = args.includes("--fixtures");
const packageArgs = args.filter((arg) => arg !== "--fixtures");

const packageDirs = fixturesMode ? discoverFixturePackages() : packageArgs.map((arg) => resolve(arg));
if (packageDirs.length === 0) {
  console.error("Usage: tsx src/cli.ts --fixtures | <case-package-dir>...");
  process.exit(1);
}

let failed = false;
for (const packageDir of packageDirs) {
  const result = loadCasePackage(packageDir);
  const relativePath = relativePackagePath(packageDir);
  const normalizedPackageDir = packageDir.replaceAll("\\", "/");
  const shouldFail = normalizedPackageDir.includes("/packages/test-fixtures/cases/invalid/");
  if (shouldFail ? result.ok : !result.ok) {
    failed = true;
    console.error(
      `${relativePath}: expected ${shouldFail ? "failure" : "success"}, got ${result.ok ? "success" : "failure"}`
    );
  }
  if (!result.ok) {
    for (const diagnostic of result.diagnostics) {
      console.error(`${relativePath}: ${diagnostic.code} ${diagnostic.path}`);
    }
  } else {
    console.log(`${relativePath}: ok ${result.contentHash}`);
  }
}

process.exit(failed ? 1 : 0);

function discoverFixturePackages(): string[] {
  const root = fixtureRoot();
  const packages: string[] = [];
  walk(root);
  return packages.sort();

  function walk(dir: string): void {
    const entries = readdirSync(dir);
    if (entries.includes("manifest.json")) {
      packages.push(dir);
      return;
    }
    for (const entry of entries) {
      const child = join(dir, entry);
      if (statSync(child).isDirectory()) {
        walk(child);
      }
    }
  }
}

function fixtureRoot(): string {
  const fromInitialCwd = process.env["INIT_CWD"]
    ? resolve(process.env["INIT_CWD"], "packages/test-fixtures/cases")
    : undefined;
  if (fromInitialCwd && existsSync(fromInitialCwd)) {
    return fromInitialCwd;
  }
  return resolve(process.cwd(), "../../packages/test-fixtures/cases");
}
