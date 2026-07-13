import { describe, expect, it } from "vitest";
import {
  conditionGroupSchema,
  disclosurePackageSchema,
  domainEventSchema,
  factSchema,
  playerSessionSchema
} from "../src/index.js";

const provenance = {
  source: "test",
  sourceId: "unit",
  createdAt: "2026-07-10T00:00:00.000Z"
};

describe("domain runtime contracts", () => {
  it("parses case-owned facts and requires provenance", () => {
    const fact = {
      factId: "fact:test-entry",
      category: "event",
      statement: "A synthetic fact is visible at case entry.",
      entityIds: [],
      source: "objective",
      truthLevel: "objective",
      visibility: "public",
      supports: [],
      contradicts: [],
      authority: "case",
      provenance
    };

    expect(factSchema.parse(fact).factId).toBe("fact:test-entry");

    expect(() =>
      factSchema.parse({
        ...fact,
        factId: "fact:missing-provenance",
        provenance: undefined
      })
    ).toThrow();

    expect(() =>
      factSchema.parse({
        ...fact,
        id: fact.factId,
        factId: undefined,
        statement: "No provenance.",
        provenance
      })
    ).toThrow();
  });

  it("rejects free-form or unknown condition expressions", () => {
    expect(
      conditionGroupSchema.parse({
        schemaVersion: "condition.v1",
        op: "all",
        conditions: [{ kind: "knowledge", factId: "fact:test-entry" }]
      }).conditions
    ).toHaveLength(1);

    expect(() =>
      conditionGroupSchema.parse({
        schemaVersion: "condition.v1",
        op: "all",
        conditions: [{ kind: "script", expression: "player.score > 5" }]
      })
    ).toThrow();
  });

  it("keeps disclosure and events explicit", () => {
    const session = playerSessionSchema.parse({
      sessionId: "session:alpha",
      caseId: "case:synthetic-foundation",
      caseVersion: "v0.1.0",
      status: "active",
      knownFactIds: ["fact:test-entry"],
      heardClaimIds: [],
      discoveredEvidenceIds: [],
      availableLeadIds: [],
      resolvedContradictionIds: [],
      characterStates: {},
      conversationSummaries: {},
      actionSequence: 0,
      createdAt: "2026-07-10T00:00:00.000Z",
      updatedAt: "2026-07-10T00:00:00.000Z"
    });

    const disclosure = disclosurePackageSchema.parse({
      turnId: "turn:one",
      characterId: "character:guide",
      playerUtterance: "What do I know?",
      normalizedIntent: {
        intent: "intent:ask-known-facts",
        topicIds: ["topic:introduction"],
        referencedFactIds: ["fact:test-entry"]
      },
      responseMode: "admit",
      allowedFactIds: ["fact:test-entry"],
      allowedClaimIds: [],
      forbiddenFactIds: [],
      evidencePresentedIds: [],
      emotionalDirection: "steady",
      maxNewFacts: 1
    });

    const event = domainEventSchema.parse({
      eventId: "event:one",
      sessionId: session.sessionId,
      sequence: 0,
      type: "fact.learned",
      payload: { factId: disclosure.allowedFactIds[0] },
      causedBy: "rule_engine",
      createdAt: "2026-07-10T00:00:00.000Z"
    });

    expect(event.type).toBe("fact.learned");
  });
});
