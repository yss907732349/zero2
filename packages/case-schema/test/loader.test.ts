import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { canonicalizeJson, computeContentHash, loadCasePackage } from "../src/index.js";

const fixtureRoot = join(process.cwd(), "../../packages/test-fixtures/cases");

describe("case package loader", () => {
  it("loads the synthetic test-only fixture as an immutable aggregate", () => {
    const result = loadCasePackage(join(fixtureRoot, "valid/synthetic-foundation/v0.1.0"));
    expect(result.ok).toBe(true);
    if (!result.ok) {
      throw new Error(result.diagnostics.map((diagnostic) => diagnostic.code).join(", "));
    }

    expect(result.aggregate.manifest.testOnly).toBe(true);
    expect(Object.isFrozen(result.aggregate.facts)).toBe(true);
    expect(computeContentHash(result.aggregate.manifest, {
      facts: result.aggregate.facts,
      characters: result.aggregate.characters,
      claims: result.aggregate.claims,
      evidence: result.aggregate.evidence,
      investigation: {
        leads: result.aggregate.investigationLeads,
        contradictions: result.aggregate.contradictions,
        hiddenTruthNodes: result.aggregate.hiddenTruthNodes
      },
      truthGraph: result.aggregate.truthGraph,
      closure: result.aggregate.closurePolicy
    })).toBe(result.aggregate.manifest.contentHash);
  });

  it("canonicalizes equivalent JSON independently of key order and formatting", () => {
    const pretty = JSON.parse('{\r\n  "b": 2,\r\n  "a": { "y": 2, "x": 1 }\r\n}');
    const compact = JSON.parse('{"a":{"x":1,"y":2},"b":2}');

    expect(canonicalizeJson(pretty)).toBe(canonicalizeJson(compact));
  });

  const invalidFixtures: Array<[string, string]> = [
    ["unsupported-version", "UNSUPPORTED_SCHEMA_VERSION"],
    ["malformed-schema", "SCHEMA_INVALID"],
    ["duplicate-ids", "DUPLICATE_ID"],
    ["broken-references", "MISSING_REFERENCE"],
    ["wrong-namespace", "WRONG_NAMESPACE"],
    ["undeclared-file", "UNDECLARED_FILE"],
    ["stale-hash", "STALE_CONTENT_HASH"],
    ["malformed-conditions", "MALFORMED_CONDITION"],
    ["truth-leak", "PUBLIC_TRUTH_LEAK"],
    ["hidden-legal-dependency", "HIDDEN_LEGAL_DEPENDENCY"],
    ["unreachable-legal-fact", "UNREACHABLE_LEGAL_FACT"],
    ["no-reachable-evidence-set", "NO_REACHABLE_EVIDENCE_SET"],
    ["runtime-state-in-case", "RUNTIME_STATE_IN_CASE_CONTENT"]
  ];

  it.each(invalidFixtures)("%s fails with %s", (fixture, expectedCode) => {
    const result = loadCasePackage(join(fixtureRoot, "invalid", fixture));
    expect(result.ok).toBe(false);
    if (result.ok) {
      throw new Error(`${fixture} unexpectedly loaded`);
    }
    expect(result.diagnostics.map((diagnostic) => diagnostic.code)).toContain(expectedCode);
    for (const diagnostic of result.diagnostics) {
      expect(diagnostic.path.length).toBeGreaterThan(0);
    }
  });

  it("returns the same ordered diagnostics for unchanged invalid content", () => {
    const fixture = join(fixtureRoot, "invalid", "broken-references");
    const first = loadCasePackage(fixture);
    const second = loadCasePackage(fixture);

    expect(first.ok).toBe(false);
    expect(second.ok).toBe(false);
    if (!first.ok && !second.ok) {
      expect(second.diagnostics).toEqual(first.diagnostics);
    }
  });
});
