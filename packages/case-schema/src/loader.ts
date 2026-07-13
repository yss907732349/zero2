import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import type {
  CaseAggregate,
  CaseManifest,
  Character,
  Claim,
  ClosurePolicy,
  ConditionGroup,
  Contradiction,
  Diagnostic,
  Evidence,
  Fact,
  HiddenTruthNode,
  InvestigationLead,
  TruthGraph
} from "@ai-detective/domain";
import {
  caseAggregateSchema,
  caseManifestSchema,
  characterSchema,
  claimSchema,
  closurePolicySchema,
  evidenceSchema,
  factSchema,
  investigationFileSchema,
  SUPPORTED_CASE_SCHEMA_VERSION,
  truthGraphSchema
} from "@ai-detective/domain";
import type { z } from "zod";
import { computeContentHash } from "./canonical-json.js";
import { blocker, sortDiagnostics } from "./diagnostics.js";

type RawFiles = Record<string, unknown>;

type ParsedPackage = {
  manifest: CaseManifest;
  rawFiles: RawFiles;
  facts: Fact[];
  characters: Character[];
  claims: Claim[];
  evidence: Evidence[];
  investigationLeads: InvestigationLead[];
  contradictions: Contradiction[];
  hiddenTruthNodes: HiddenTruthNode[];
  truthGraph: TruthGraph;
  closurePolicy: ClosurePolicy;
};

type IdSets = ReturnType<typeof buildIdSets>;

export type LoadCasePackageResult =
  | {
      ok: true;
      aggregate: CaseAggregate;
      diagnostics: readonly Diagnostic[];
      contentHash: string;
    }
  | {
      ok: false;
      diagnostics: readonly Diagnostic[];
      contentHash?: string;
    };

export function loadCasePackage(packageDir: string): LoadCasePackageResult {
  const diagnostics: Diagnostic[] = [];
  const parsed = parsePackage(packageDir, diagnostics);
  if (!parsed) {
    return { ok: false, diagnostics: sortDiagnostics(diagnostics) };
  }

  const contentHash = computeContentHash(parsed.manifest, parsed.rawFiles);
  if (contentHash !== parsed.manifest.contentHash) {
    diagnostics.push(
      blocker(
        "STALE_CONTENT_HASH",
        "manifest.contentHash",
        `Manifest hash ${parsed.manifest.contentHash} does not match computed ${contentHash}.`,
        parsed.manifest.caseId
      )
    );
  }

  validatePackage(parsed, diagnostics);
  const orderedDiagnostics = sortDiagnostics(diagnostics);
  if (orderedDiagnostics.some((diagnostic) => diagnostic.severity === "blocker")) {
    return { ok: false, diagnostics: orderedDiagnostics, contentHash };
  }

  const aggregate = deepFreeze(
    caseAggregateSchema.parse({
      manifest: parsed.manifest,
      facts: parsed.facts,
      characters: parsed.characters,
      claims: parsed.claims,
      evidence: parsed.evidence,
      investigationLeads: parsed.investigationLeads,
      contradictions: parsed.contradictions,
      hiddenTruthNodes: parsed.hiddenTruthNodes,
      truthGraph: parsed.truthGraph,
      closurePolicy: parsed.closurePolicy
    })
  ) as CaseAggregate;

  return { ok: true, aggregate, diagnostics: orderedDiagnostics, contentHash };
}

function parsePackage(packageDir: string, diagnostics: Diagnostic[]): ParsedPackage | undefined {
  const rawManifest = readJson(join(packageDir, "manifest.json"), diagnostics, "manifest.json");
  if (!rawManifest || typeof rawManifest !== "object") {
    return undefined;
  }

  if (
    "schemaVersion" in rawManifest &&
    rawManifest.schemaVersion !== SUPPORTED_CASE_SCHEMA_VERSION
  ) {
    diagnostics.push(
      blocker(
        "UNSUPPORTED_SCHEMA_VERSION",
        "manifest.schemaVersion",
        `Unsupported schema version ${String(rawManifest.schemaVersion)}.`
      )
    );
    return undefined;
  }

  const manifest = parseSchema(caseManifestSchema, rawManifest, "manifest", diagnostics);
  if (!manifest) {
    return undefined;
  }

  validateDeclaredFiles(packageDir, manifest, diagnostics);
  const rawFiles: RawFiles = {};
  for (const [key, fileName] of Object.entries(manifest.files)) {
    const raw = readJson(join(packageDir, fileName), diagnostics, fileName);
    if (raw !== undefined) {
      rawFiles[key] = raw;
    }
  }

  const facts = parseArray(factSchema, rawFiles["facts"], "facts", diagnostics);
  const characters = parseArray(characterSchema, rawFiles["characters"], "characters", diagnostics);
  const claims = parseArray(claimSchema, rawFiles["claims"], "claims", diagnostics);
  const evidence = parseArray(evidenceSchema, rawFiles["evidence"], "evidence", diagnostics);

  let rawInvestigation = rawFiles["investigation"];
  if (isRecord(rawInvestigation) && "characterStates" in rawInvestigation) {
    diagnostics.push(
      blocker(
        "RUNTIME_STATE_IN_CASE_CONTENT",
        "investigation.characterStates",
        "Case packages cannot contain mutable CharacterState records."
      )
    );
    const { characterStates: _runtimeState, ...caseOwnedInvestigation } = rawInvestigation;
    rawInvestigation = caseOwnedInvestigation;
  }

  const investigation = parseSchema(
    investigationFileSchema,
    rawInvestigation,
    "investigation",
    diagnostics
  );
  const truthGraph = parseSchema(truthGraphSchema, rawFiles["truthGraph"], "truthGraph", diagnostics);
  const closurePolicy = parseSchema(closurePolicySchema, rawFiles["closure"], "closure", diagnostics);

  if (!facts || !characters || !claims || !evidence || !investigation || !truthGraph || !closurePolicy) {
    return undefined;
  }

  return {
    manifest,
    rawFiles,
    facts,
    characters,
    claims,
    evidence,
    investigationLeads: investigation.leads,
    contradictions: investigation.contradictions,
    hiddenTruthNodes: investigation.hiddenTruthNodes,
    truthGraph,
    closurePolicy
  };
}

function validateDeclaredFiles(
  packageDir: string,
  manifest: CaseManifest,
  diagnostics: Diagnostic[]
): void {
  const declared = new Set(["manifest.json", ...Object.values(manifest.files)]);
  for (const fileName of declared) {
    if (!existsSync(join(packageDir, fileName))) {
      diagnostics.push(
        blocker("DECLARED_FILE_MISSING", fileName, `Declared file ${fileName} is missing.`)
      );
    }
  }
  for (const entry of readdirSync(packageDir)) {
    const path = join(packageDir, entry);
    if (statSync(path).isFile() && entry.endsWith(".json") && !declared.has(entry)) {
      diagnostics.push(blocker("UNDECLARED_FILE", entry, `JSON file ${entry} is not declared.`));
    }
  }
}

function validatePackage(parsed: ParsedPackage, diagnostics: Diagnostic[]): void {
  const ids = buildIdSets(parsed, diagnostics);
  validateReferences(parsed, ids, diagnostics);
  validateVisibilityAndAuthority(parsed, diagnostics);
  validateLegalFairness(parsed, diagnostics);
  validateReachability(parsed, diagnostics);
}

function buildIdSets(parsed: ParsedPackage, diagnostics: Diagnostic[]) {
  const sets = {
    facts: new Set<string>(),
    characters: new Set<string>(),
    claims: new Set<string>(),
    evidence: new Set<string>(),
    leads: new Set<string>(),
    contradictions: new Set<string>(),
    hiddenTruthNodes: new Set<string>(),
    truthGraphs: new Set<string>(),
    closurePolicies: new Set<string>()
  };

  addIds(parsed.facts, (value) => value.factId, sets.facts, "facts", diagnostics);
  addIds(parsed.characters, (value) => value.characterId, sets.characters, "characters", diagnostics);
  addIds(parsed.claims, (value) => value.claimId, sets.claims, "claims", diagnostics);
  addIds(parsed.evidence, (value) => value.evidenceId, sets.evidence, "evidence", diagnostics);
  addIds(parsed.investigationLeads, (value) => value.leadId, sets.leads, "investigation.leads", diagnostics);
  addIds(parsed.contradictions, (value) => value.contradictionId, sets.contradictions, "investigation.contradictions", diagnostics);
  addIds(parsed.hiddenTruthNodes, (value) => value.nodeId, sets.hiddenTruthNodes, "investigation.hiddenTruthNodes", diagnostics);
  addIds([parsed.truthGraph], (value) => value.truthGraphId, sets.truthGraphs, "truthGraph", diagnostics);
  addIds([parsed.closurePolicy], (value) => value.closurePolicyId, sets.closurePolicies, "closure", diagnostics);
  return sets;
}

function addIds<T>(
  values: readonly T[],
  getId: (value: T) => string,
  target: Set<string>,
  path: string,
  diagnostics: Diagnostic[]
): void {
  for (const value of values) {
    const id = getId(value);
    if (target.has(id)) {
      diagnostics.push(blocker("DUPLICATE_ID", `${path}.${id}`, `Duplicate ID ${id}.`, id));
    }
    target.add(id);
  }
}

function validateReferences(parsed: ParsedPackage, ids: IdSets, diagnostics: Diagnostic[]): void {
  for (const factId of parsed.manifest.entryFactIds) {
    requireReference(ids.facts, factId, "manifest.entryFactIds", diagnostics, parsed.manifest.caseId);
  }
  for (const characterId of parsed.manifest.mainCharacterIds) {
    requireReference(ids.characters, characterId, "manifest.mainCharacterIds", diagnostics, parsed.manifest.caseId);
  }
  requireReference(
    ids.closurePolicies,
    parsed.manifest.closurePolicyId,
    "manifest.closurePolicyId",
    diagnostics,
    parsed.manifest.caseId
  );

  for (const fact of parsed.facts) {
    fact.entityIds.forEach((id, index) =>
      requireGenericReference(id, ids, `facts.${fact.factId}.entityIds.${index}`, diagnostics, fact.factId)
    );
    fact.supports.forEach((id, index) =>
      requireGenericReference(id, ids, `facts.${fact.factId}.supports.${index}`, diagnostics, fact.factId)
    );
    fact.contradicts.forEach((id, index) =>
      requireGenericReference(id, ids, `facts.${fact.factId}.contradicts.${index}`, diagnostics, fact.factId)
    );
  }

  for (const character of parsed.characters) {
    character.knowledgeFactIds.forEach((id) =>
      requireReference(ids.facts, id, "characters.knowledgeFactIds", diagnostics, character.characterId)
    );
    character.beliefFactIds.forEach((id) =>
      requireReference(ids.facts, id, "characters.beliefFactIds", diagnostics, character.characterId)
    );
    character.claimIds.forEach((id) =>
      requireReference(ids.claims, id, "characters.claimIds", diagnostics, character.characterId)
    );
  }

  for (const claim of parsed.claims) {
    requireReference(ids.characters, claim.speakerId, "claims.speakerId", diagnostics, claim.claimId);
    claim.relatedFactIds.forEach((id) =>
      requireReference(ids.facts, id, "claims.relatedFactIds", diagnostics, claim.claimId)
    );
    claim.replacementClaimIds.forEach((id) =>
      requireReference(ids.claims, id, "claims.replacementClaimIds", diagnostics, claim.claimId)
    );
    validateConditionGroups(
      claim.retractConditions,
      ids,
      `claims.${claim.claimId}.retractConditions`,
      diagnostics,
      claim.claimId
    );
  }

  for (const item of parsed.evidence) {
    item.supportsFactIds.forEach((id) =>
      requireReference(ids.facts, id, "evidence.supportsFactIds", diagnostics, item.evidenceId)
    );
    item.contradictsClaimIds.forEach((id) =>
      requireReference(ids.claims, id, "evidence.contradictsClaimIds", diagnostics, item.evidenceId)
    );
    for (const characterId of Object.keys(item.emotionalMeaningByCharacter)) {
      requireReference(
        ids.characters,
        characterId,
        "evidence.emotionalMeaningByCharacter",
        diagnostics,
        item.evidenceId
      );
    }
    validateConditionGroups(
      item.discoveryConditions,
      ids,
      `evidence.${item.evidenceId}.discoveryConditions`,
      diagnostics,
      item.evidenceId
    );
  }

  for (const lead of parsed.investigationLeads) {
    lead.sourceIds.forEach((id, index) =>
      requireGenericReference(id, ids, `leads.${lead.leadId}.sourceIds.${index}`, diagnostics, lead.leadId)
    );
    requireLeadTarget(lead, ids, diagnostics);
    validateConditionGroups(
      lead.unlockConditions,
      ids,
      `leads.${lead.leadId}.unlockConditions`,
      diagnostics,
      lead.leadId
    );
  }

  for (const contradiction of parsed.contradictions) {
    requireGenericReference(
      contradiction.leftRefId,
      ids,
      `contradictions.${contradiction.contradictionId}.leftRefId`,
      diagnostics,
      contradiction.contradictionId
    );
    requireGenericReference(
      contradiction.rightRefId,
      ids,
      `contradictions.${contradiction.contradictionId}.rightRefId`,
      diagnostics,
      contradiction.contradictionId
    );
    contradiction.explanationFactIds.forEach((id) =>
      requireReference(
        ids.facts,
        id,
        "contradictions.explanationFactIds",
        diagnostics,
        contradiction.contradictionId
      )
    );
  }

  for (const hidden of parsed.hiddenTruthNodes) {
    requireReference(ids.characters, hidden.characterId, "hiddenTruthNodes.characterId", diagnostics, hidden.nodeId);
    hidden.revealedFactIds.forEach((id) =>
      requireReference(ids.facts, id, "hiddenTruthNodes.revealedFactIds", diagnostics, hidden.nodeId)
    );
    validateConditionGroups(hidden.prerequisiteKnowledge, ids, `hiddenTruthNodes.${hidden.nodeId}.prerequisiteKnowledge`, diagnostics, hidden.nodeId);
    validateConditionGroups(hidden.requiredEvidence, ids, `hiddenTruthNodes.${hidden.nodeId}.requiredEvidence`, diagnostics, hidden.nodeId);
    validateConditionGroups(hidden.requiredCharacterState, ids, `hiddenTruthNodes.${hidden.nodeId}.requiredCharacterState`, diagnostics, hidden.nodeId);
    validateConditionGroups(hidden.requiredTopicOrIntent, ids, `hiddenTruthNodes.${hidden.nodeId}.requiredTopicOrIntent`, diagnostics, hidden.nodeId);
    hidden.rewardIds.forEach((id, index) =>
      requireGenericReference(id, ids, `hiddenTruthNodes.${hidden.nodeId}.rewardIds.${index}`, diagnostics, hidden.nodeId)
    );
  }

  requireReference(ids.characters, parsed.truthGraph.culpritId, "truthGraph.culpritId", diagnostics, parsed.truthGraph.truthGraphId);
  parsed.truthGraph.legalRequiredFactIds.forEach((id) =>
    requireReference(ids.facts, id, "truthGraph.legalRequiredFactIds", diagnostics, parsed.truthGraph.truthGraphId)
  );
  parsed.truthGraph.eventSequenceFactIds.forEach((id) =>
    requireReference(ids.facts, id, "truthGraph.eventSequenceFactIds", diagnostics, parsed.truthGraph.truthGraphId)
  );
  for (const [setIndex, evidenceSet] of parsed.truthGraph.validEvidenceSets.entries()) {
    evidenceSet.forEach((id) =>
      requireReference(ids.evidence, id, `truthGraph.validEvidenceSets.${setIndex}`, diagnostics, parsed.truthGraph.truthGraphId)
    );
  }
  for (const hypothesis of parsed.truthGraph.alternativeHypotheses) {
    hypothesis.requiredFactIds.forEach((id) =>
      requireReference(ids.facts, id, "truthGraph.alternativeHypotheses.requiredFactIds", diagnostics, parsed.truthGraph.truthGraphId)
    );
  }

  validateConditionGroups(
    parsed.closurePolicy.minimumLegalConditions,
    ids,
    "closure.minimumLegalConditions",
    diagnostics,
    parsed.closurePolicy.closurePolicyId
  );
  for (const rule of parsed.closurePolicy.eventScoreRules) {
    rule.factIds.forEach((id) =>
      requireReference(ids.facts, id, "closure.eventScoreRules.factIds", diagnostics, parsed.closurePolicy.closurePolicyId)
    );
  }
}

function requireLeadTarget(lead: InvestigationLead, ids: IdSets, diagnostics: Diagnostic[]): void {
  const expectedPrefix = `${lead.targetType}:`;
  if (!lead.targetId.startsWith(expectedPrefix)) {
    diagnostics.push(
      blocker(
        "WRONG_NAMESPACE",
        `leads.${lead.leadId}.targetId`,
        `Target ${lead.targetId} is incompatible with targetType ${lead.targetType}.`,
        lead.leadId
      )
    );
    return;
  }
  if (lead.targetType === "character") {
    requireReference(ids.characters, lead.targetId, `leads.${lead.leadId}.targetId`, diagnostics, lead.leadId);
  }
  if (lead.targetType === "evidence") {
    requireReference(ids.evidence, lead.targetId, `leads.${lead.leadId}.targetId`, diagnostics, lead.leadId);
  }
}

function requireGenericReference(
  id: string,
  ids: IdSets,
  path: string,
  diagnostics: Diagnostic[],
  objectId?: string
): void {
  const namespace = id.slice(0, id.indexOf(":"));
  const knownByNamespace: Record<string, ReadonlySet<string>> = {
    fact: ids.facts,
    character: ids.characters,
    claim: ids.claims,
    evidence: ids.evidence,
    lead: ids.leads,
    contradiction: ids.contradictions,
    "hidden-truth": ids.hiddenTruthNodes,
    "truth-graph": ids.truthGraphs,
    closure: ids.closurePolicies
  };
  const knownIds = knownByNamespace[namespace];
  if (knownIds) {
    requireReference(knownIds, id, path, diagnostics, objectId);
  }
}

function requireReference(
  knownIds: ReadonlySet<string>,
  id: string,
  path: string,
  diagnostics: Diagnostic[],
  objectId?: string
): void {
  if (!knownIds.has(id)) {
    diagnostics.push(blocker("MISSING_REFERENCE", path, `Missing reference ${id}.`, objectId));
  }
}

function validateConditionGroups(
  groups: readonly ConditionGroup[],
  ids: IdSets,
  path: string,
  diagnostics: Diagnostic[],
  objectId: string
): void {
  groups.forEach((group, index) =>
    validateConditionReferences(group, ids, `${path}.${index}`, diagnostics, objectId)
  );
}

function validateConditionReferences(
  group: ConditionGroup,
  ids: IdSets,
  path: string,
  diagnostics: Diagnostic[],
  objectId: string
): void {
  for (const [index, condition] of group.conditions.entries()) {
    if (condition.kind === "knowledge") {
      requireReference(ids.facts, condition.factId, `${path}.conditions.${index}.factId`, diagnostics, objectId);
    }
    if (condition.kind === "evidence") {
      requireReference(ids.evidence, condition.evidenceId, `${path}.conditions.${index}.evidenceId`, diagnostics, objectId);
    }
    if (condition.kind === "characterState") {
      requireReference(ids.characters, condition.characterId, `${path}.conditions.${index}.characterId`, diagnostics, objectId);
    }
  }
  group.groups.forEach((child, index) =>
    validateConditionReferences(child, ids, `${path}.groups.${index}`, diagnostics, objectId)
  );
}

function validateVisibilityAndAuthority(parsed: ParsedPackage, diagnostics: Diagnostic[]): void {
  const factVisibility = new Map(parsed.facts.map((fact) => [fact.factId, fact.visibility]));
  const systemFacts = new Set<string>(
    parsed.facts.filter((fact) => fact.visibility === "system").map((fact) => fact.factId)
  );

  for (const entryFactId of parsed.manifest.entryFactIds) {
    if (factVisibility.get(entryFactId) === "system") {
      diagnostics.push(
        blocker(
          "PUBLIC_TRUTH_LEAK",
          "manifest.entryFactIds",
          "Entry facts cannot include system truth.",
          parsed.manifest.caseId
        )
      );
    }
  }

  for (const claim of parsed.claims) {
    const leaked = claim.relatedFactIds.find((id) => systemFacts.has(id));
    if (leaked && claim.visibility !== "system") {
      diagnostics.push(
        blocker(
          "UNAUTHORIZED_KNOWLEDGE",
          `claims.${claim.claimId}.relatedFactIds`,
          `Claim exposes system fact ${leaked}.`,
          claim.claimId
        )
      );
    }
  }
  for (const item of parsed.evidence) {
    const leaked = item.supportsFactIds.find((id) => systemFacts.has(id));
    if (leaked && item.visibility !== "system") {
      diagnostics.push(
        blocker(
          "PUBLIC_TRUTH_LEAK",
          `evidence.${item.evidenceId}.supportsFactIds`,
          `Evidence exposes system fact ${leaked}.`,
          item.evidenceId
        )
      );
    }
  }
  for (const contradiction of parsed.contradictions) {
    const leaked = contradiction.explanationFactIds.find((id) => systemFacts.has(id));
    if (leaked && contradiction.visibility !== "system") {
      diagnostics.push(
        blocker(
          "PUBLIC_TRUTH_LEAK",
          `contradictions.${contradiction.contradictionId}.explanationFactIds`,
          `Contradiction exposes system fact ${leaked}.`,
          contradiction.contradictionId
        )
      );
    }
  }
  for (const hidden of parsed.hiddenTruthNodes) {
    const triggerFacts = collectConditionFactRefs([
      ...hidden.prerequisiteKnowledge,
      ...hidden.requiredEvidence,
      ...hidden.requiredCharacterState,
      ...hidden.requiredTopicOrIntent
    ]);
    const leaked = triggerFacts.find((id) => systemFacts.has(id));
    if (leaked) {
      diagnostics.push(
        blocker(
          "HIDDEN_TRIGGER_LEAK",
          `hiddenTruthNodes.${hidden.nodeId}`,
          `Hidden trigger depends on undisclosable system fact ${leaked}.`,
          hidden.nodeId
        )
      );
    }
  }
}

function validateLegalFairness(parsed: ParsedPackage, diagnostics: Diagnostic[]): void {
  const hiddenFactIds = new Set<string>(
    parsed.hiddenTruthNodes.flatMap((node) => node.revealedFactIds)
  );
  for (const factId of parsed.truthGraph.legalRequiredFactIds) {
    if (hiddenFactIds.has(factId)) {
      diagnostics.push(
        blocker(
          "HIDDEN_LEGAL_DEPENDENCY",
          "truthGraph.legalRequiredFactIds",
          `Legal closure depends on hidden truth fact ${factId}.`,
          parsed.truthGraph.truthGraphId
        )
      );
    }
  }

  const legalConditionFacts = collectConditionFactRefs(parsed.closurePolicy.minimumLegalConditions);
  for (const factId of legalConditionFacts) {
    if (hiddenFactIds.has(factId)) {
      diagnostics.push(
        blocker(
          "HIDDEN_LEGAL_DEPENDENCY",
          "closure.minimumLegalConditions",
          `Minimum legal condition depends on hidden truth fact ${factId}.`,
          parsed.closurePolicy.closurePolicyId
        )
      );
    }
  }

  for (const [setIndex, evidenceSet] of parsed.truthGraph.validEvidenceSets.entries()) {
    for (const evidenceId of evidenceSet) {
      const item = parsed.evidence.find((candidate) => candidate.evidenceId === evidenceId);
      const supportsHidden = item?.supportsFactIds.some((id) => hiddenFactIds.has(id));
      const conditionHidden = item
        ? collectConditionFactRefs(item.discoveryConditions).some((id) => hiddenFactIds.has(id))
        : false;
      if (supportsHidden || conditionHidden) {
        diagnostics.push(
          blocker(
            "HIDDEN_LEGAL_DEPENDENCY",
            `truthGraph.validEvidenceSets.${setIndex}`,
            `Valid evidence path depends on hidden truth through ${evidenceId}.`,
            parsed.truthGraph.truthGraphId
          )
        );
      }
    }
  }
}

function validateReachability(parsed: ParsedPackage, diagnostics: Diagnostic[]): void {
  const hiddenFactIds = new Set<string>(
    parsed.hiddenTruthNodes.flatMap((node) => node.revealedFactIds)
  );
  const reachableFacts = new Set(
    parsed.manifest.entryFactIds.filter(
      (id) => !hiddenFactIds.has(id) && factById(parsed, id)?.visibility !== "system"
    )
  );
  const reachableEvidence = new Set<string>();

  let changed = true;
  while (changed) {
    changed = false;

    for (const item of parsed.evidence) {
      if (
        !reachableEvidence.has(item.evidenceId) &&
        item.visibility !== "system" &&
        conditionGroupsReachable(item.discoveryConditions, reachableFacts, reachableEvidence)
      ) {
        reachableEvidence.add(item.evidenceId);
        changed = true;
        for (const factId of item.supportsFactIds) {
          if (!hiddenFactIds.has(factId) && factById(parsed, factId)?.visibility !== "system") {
            changed = addIfMissing(reachableFacts, factId) || changed;
          }
        }
      }
    }

    for (const claim of parsed.claims) {
      if (claim.visibility !== "system") {
        for (const factId of claim.relatedFactIds) {
          if (!hiddenFactIds.has(factId) && factById(parsed, factId)?.visibility !== "system") {
            changed = addIfMissing(reachableFacts, factId) || changed;
          }
        }
      }
    }

    for (const contradiction of parsed.contradictions) {
      if (
        contradiction.visibility !== "system" &&
        referenceReachable(contradiction.leftRefId, reachableFacts, reachableEvidence) &&
        referenceReachable(contradiction.rightRefId, reachableFacts, reachableEvidence)
      ) {
        for (const factId of contradiction.explanationFactIds) {
          if (!hiddenFactIds.has(factId) && factById(parsed, factId)?.visibility !== "system") {
            changed = addIfMissing(reachableFacts, factId) || changed;
          }
        }
      }
    }
  }

  for (const factId of parsed.truthGraph.legalRequiredFactIds) {
    if (!reachableFacts.has(factId)) {
      diagnostics.push(
        blocker(
          "UNREACHABLE_LEGAL_FACT",
          "truthGraph.legalRequiredFactIds",
          `Legal required fact ${factId} is not reachable through non-hidden paths.`,
          parsed.truthGraph.truthGraphId
        )
      );
    }
  }

  const hasReachableEvidenceSet = parsed.truthGraph.validEvidenceSets.some((set) =>
    set.every((id) => reachableEvidence.has(id))
  );
  if (!hasReachableEvidenceSet) {
    diagnostics.push(
      blocker(
        "NO_REACHABLE_EVIDENCE_SET",
        "truthGraph.validEvidenceSets",
        "No valid evidence set is reachable through non-hidden paths.",
        parsed.truthGraph.truthGraphId
      )
    );
  }
}

function conditionGroupsReachable(
  groups: readonly ConditionGroup[],
  reachableFacts: ReadonlySet<string>,
  reachableEvidence: ReadonlySet<string>
): boolean {
  return groups.every((group) => conditionReachable(group, reachableFacts, reachableEvidence));
}

function conditionReachable(
  group: ConditionGroup,
  reachableFacts: ReadonlySet<string>,
  reachableEvidence: ReadonlySet<string>
): boolean {
  const results = [
    ...group.conditions.map((condition) => {
      if (condition.kind === "knowledge") {
        return condition.required ? reachableFacts.has(condition.factId) : true;
      }
      if (condition.kind === "evidence") {
        return condition.required ? reachableEvidence.has(condition.evidenceId) : true;
      }
      return true;
    }),
    ...group.groups.map((child) => conditionReachable(child, reachableFacts, reachableEvidence))
  ];
  return group.op === "all" ? results.every(Boolean) : results.some(Boolean);
}

function collectConditionFactRefs(groups: readonly ConditionGroup[]): string[] {
  const refs: string[] = [];
  for (const group of groups) {
    for (const condition of group.conditions) {
      if (condition.kind === "knowledge") {
        refs.push(condition.factId);
      }
    }
    refs.push(...collectConditionFactRefs(group.groups));
  }
  return refs;
}

function referenceReachable(
  id: string,
  reachableFacts: ReadonlySet<string>,
  reachableEvidence: ReadonlySet<string>
): boolean {
  if (id.startsWith("fact:")) {
    return reachableFacts.has(id);
  }
  if (id.startsWith("evidence:")) {
    return reachableEvidence.has(id);
  }
  return true;
}

function factById(parsed: ParsedPackage, id: string): Fact | undefined {
  return parsed.facts.find((fact) => fact.factId === id);
}

function addIfMissing(target: Set<string>, value: string): boolean {
  if (target.has(value)) {
    return false;
  }
  target.add(value);
  return true;
}

function parseArray<T>(
  schema: z.ZodType<T>,
  value: unknown,
  path: string,
  diagnostics: Diagnostic[]
): T[] | undefined {
  if (!Array.isArray(value)) {
    diagnostics.push(blocker("SCHEMA_INVALID", path, `${path} must be an array.`));
    return undefined;
  }
  const output: T[] = [];
  for (const [index, item] of value.entries()) {
    const parsed = parseSchema(schema, item, `${path}.${index}`, diagnostics);
    if (parsed) {
      output.push(parsed);
    }
  }
  return output.length === value.length ? output : undefined;
}

function parseSchema<T>(
  schema: z.ZodType<T>,
  value: unknown,
  path: string,
  diagnostics: Diagnostic[]
): T | undefined {
  const parsed = schema.safeParse(value);
  if (parsed.success) {
    return parsed.data;
  }
  for (const issue of parsed.error.issues) {
    const issuePath = [path, ...issue.path.map(String)].join(".");
    diagnostics.push(blocker(classifySchemaIssue(issuePath, issue.message), issuePath, issue.message));
  }
  return undefined;
}

function classifySchemaIssue(path: string, message: string) {
  const normalizedPath = path.toLowerCase();
  if (normalizedPath.includes("condition")) {
    return "MALFORMED_CONDITION" as const;
  }
  if (path.match(/(^|\.)(id|.*Id|.*Ids)(\.|$)/) && message.includes("pattern")) {
    return "WRONG_NAMESPACE" as const;
  }
  return "SCHEMA_INVALID" as const;
}

function readJson(path: string, diagnostics: Diagnostic[], label: string): unknown | undefined {
  if (!existsSync(path)) {
    diagnostics.push(blocker("DECLARED_FILE_MISSING", label, `Missing JSON file ${label}.`));
    return undefined;
  }
  try {
    return JSON.parse(readFileSync(path, "utf8")) as unknown;
  } catch (error) {
    diagnostics.push(blocker("MALFORMED_JSON", label, `Could not parse ${label}: ${String(error)}`));
    return undefined;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function deepFreeze<T>(value: T): T {
  if (value && typeof value === "object") {
    Object.freeze(value);
    for (const child of Object.values(value as Record<string, unknown>)) {
      deepFreeze(child);
    }
  }
  return value;
}

export function relativePackagePath(packageDir: string): string {
  return relative(process.cwd(), packageDir).replaceAll("\\", "/");
}
