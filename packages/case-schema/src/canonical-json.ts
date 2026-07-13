import { createHash } from "node:crypto";
import type { CaseManifest } from "@ai-detective/domain";

export function canonicalizeJson(value: unknown): string {
  return JSON.stringify(sortValue(value));
}

export function sha256Content(value: unknown): string {
  return `sha256:${createHash("sha256").update(canonicalizeJson(value), "utf8").digest("hex")}`;
}

export function packageHashInput(manifest: CaseManifest, files: Record<string, unknown>): unknown {
  const sanitizedManifest = {
    ...manifest,
    contentHash: undefined
  };
  const orderedFiles: Record<string, unknown> = {};
  for (const key of Object.keys(files).sort()) {
    orderedFiles[key] = files[key];
  }
  return {
    manifest: sanitizedManifest,
    files: orderedFiles
  };
}

export function computeContentHash(manifest: CaseManifest, files: Record<string, unknown>): string {
  return sha256Content(packageHashInput(manifest, files));
}

function sortValue(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(sortValue);
  }
  if (value && typeof value === "object") {
    const output: Record<string, unknown> = {};
    for (const key of Object.keys(value).sort()) {
      const current = (value as Record<string, unknown>)[key];
      if (current !== undefined) {
        output[key] = sortValue(current);
      }
    }
    return output;
  }
  return value;
}
