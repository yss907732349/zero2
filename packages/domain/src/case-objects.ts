import { z } from "zod";
import { conditionGroupSchema } from "./conditions.js";
import {
  arcNodeIdSchema,
  caseIdSchema,
  caseVersionSchema,
  caseVisibilitySchema,
  characterIdSchema,
  claimIdSchema,
  closurePolicyIdSchema,
  contradictionIdSchema,
  evidenceIdSchema,
  factIdSchema,
  hiddenTruthNodeIdSchema,
  leadIdSchema,
  provenanceSchema,
  referenceIdSchema,
  sceneIdSchema,
  stateModelIdSchema,
  SUPPORTED_CASE_SCHEMA_VERSION,
  topicIdSchema,
  truthGraphIdSchema,
  type DeepReadonly
} from "./primitives.js";

export const caseFileInventorySchema = z
  .object({
    facts: z.literal("facts.json"),
    characters: z.literal("characters.json"),
    claims: z.literal("claims.json"),
    evidence: z.literal("evidence.json"),
    investigation: z.literal("investigation.json"),
    truthGraph: z.literal("truth-graph.json"),
    closure: z.literal("closure.json")
  })
  .strict();
export type CaseFileInventory = z.infer<typeof caseFileInventorySchema>;

export const caseManifestSchema = z
  .object({
    caseId: caseIdSchema,
    version: caseVersionSchema,
    title: z.string().min(1),
    locale: z.literal("zh-CN"),
    schemaVersion: z.literal(SUPPORTED_CASE_SCHEMA_VERSION),
    mainCharacterIds: z.array(characterIdSchema).min(1),
    entryFactIds: z.array(factIdSchema).min(1),
    closurePolicyId: closurePolicyIdSchema,
    contentHash: z.string().regex(/^sha256:[a-f0-9]{64}$/),
    files: caseFileInventorySchema,
    testOnly: z.boolean().default(false),
    provenance: provenanceSchema
  })
  .strict();
export type CaseManifest = z.infer<typeof caseManifestSchema>;

const caseOwnedMetadata = {
  authority: z.literal("case"),
  provenance: provenanceSchema
};

export const publicProfileSchema = z
  .object({
    displayName: z.string().min(1),
    occupation: z.string().min(1),
    relationshipToCase: z.string().min(1),
    summary: z.string().min(1)
  })
  .strict();
export type PublicProfile = z.infer<typeof publicProfileSchema>;

export const actingProfileSchema = z
  .object({
    personality: z.string().min(1),
    speechStyle: z.string().min(1),
    values: z.array(z.string().min(1)).min(1),
    stressResponses: z.array(z.string().min(1)).min(1),
    forbiddenExpressions: z.array(z.string().min(1)).default([])
  })
  .strict();
export type ActingProfile = z.infer<typeof actingProfileSchema>;

export const factSchema = z
  .object({
    factId: factIdSchema,
    category: z.enum(["event", "relationship", "object", "time", "location", "character"]),
    statement: z.string().min(1),
    timeRef: z.string().min(1).optional(),
    locationId: sceneIdSchema.optional(),
    entityIds: z.array(referenceIdSchema).default([]),
    source: z.enum(["objective", "witnessed", "heard", "inferred"]),
    truthLevel: z.enum(["objective", "subjective-belief"]),
    visibility: caseVisibilitySchema,
    supports: z.array(referenceIdSchema).default([]),
    contradicts: z.array(referenceIdSchema).default([]),
    ...caseOwnedMetadata
  })
  .strict();
export type Fact = z.infer<typeof factSchema>;

export const characterSchema = z
  .object({
    characterId: characterIdSchema,
    publicProfile: publicProfileSchema,
    actingProfile: actingProfileSchema,
    knowledgeFactIds: z.array(factIdSchema).default([]),
    beliefFactIds: z.array(factIdSchema).default([]),
    protectedTopicIds: z.array(topicIdSchema).default([]),
    claimIds: z.array(claimIdSchema).default([]),
    stateModelId: stateModelIdSchema,
    arcNodeIds: z.array(arcNodeIdSchema).default([]),
    ...caseOwnedMetadata
  })
  .strict();
export type Character = z.infer<typeof characterSchema>;

export const claimSchema = z
  .object({
    claimId: claimIdSchema,
    speakerId: characterIdSchema,
    topicId: topicIdSchema,
    statement: z.string().min(1),
    truthStatus: z.enum(["true", "false", "partial", "mistaken"]),
    relatedFactIds: z.array(factIdSchema).default([]),
    purpose: z.enum(["inform", "self_protect", "protect_other", "misdirect", "avoid_shame"]),
    disclosureLevel: z.number().int().nonnegative(),
    retractConditions: z.array(conditionGroupSchema).default([]),
    replacementClaimIds: z.array(claimIdSchema).default([]),
    visibility: caseVisibilitySchema,
    ...caseOwnedMetadata
  })
  .strict();
export type Claim = z.infer<typeof claimSchema>;

export const evidenceSchema = z
  .object({
    evidenceId: evidenceIdSchema,
    name: z.string().min(1),
    observableDescription: z.string().min(1),
    sceneId: sceneIdSchema,
    discoveryConditions: z.array(conditionGroupSchema).default([]),
    supportsFactIds: z.array(factIdSchema).min(1),
    contradictsClaimIds: z.array(claimIdSchema).default([]),
    emotionalMeaningByCharacter: z.record(characterIdSchema, z.array(z.string().min(1))),
    playerVisibleAfterDiscovery: z.boolean(),
    visibility: caseVisibilitySchema,
    ...caseOwnedMetadata
  })
  .strict();
export type Evidence = z.infer<typeof evidenceSchema>;

export const investigationLeadSchema = z
  .object({
    leadId: leadIdSchema,
    label: z.string().min(1),
    sourceIds: z.array(referenceIdSchema).min(1),
    targetType: z.enum(["character", "scene", "topic", "evidence"]),
    targetId: referenceIdSchema,
    unlockConditions: z.array(conditionGroupSchema).default([]),
    status: z.enum(["locked", "available", "resolved"]),
    visibility: caseVisibilitySchema,
    ...caseOwnedMetadata
  })
  .strict();
export type InvestigationLead = z.infer<typeof investigationLeadSchema>;

export const contradictionSchema = z
  .object({
    contradictionId: contradictionIdSchema,
    leftRefId: referenceIdSchema,
    rightRefId: referenceIdSchema,
    explanationFactIds: z.array(factIdSchema).min(1),
    detectedBySystem: z.boolean(),
    playerAcknowledged: z.boolean(),
    visibility: caseVisibilitySchema,
    ...caseOwnedMetadata
  })
  .strict();
export type Contradiction = z.infer<typeof contradictionSchema>;

export const characterStateSchema = z
  .object({
    characterId: characterIdSchema,
    trust: z.number().finite(),
    defensiveness: z.number().finite(),
    distress: z.number().finite(),
    anger: z.number().finite(),
    shame: z.number().finite(),
    fatigue: z.number().finite(),
    willingness: z.number().finite(),
    activeTopicId: topicIdSchema.optional(),
    unlockedClaimIds: z.array(claimIdSchema).default([]),
    refusedTopicIds: z.array(topicIdSchema).default([]),
    lastMeaningfulInteractionAt: z.string().datetime({ offset: true }).optional()
  })
  .strict();
export type CharacterState = z.infer<typeof characterStateSchema>;

export const hiddenTruthNodeSchema = z
  .object({
    nodeId: hiddenTruthNodeIdSchema,
    characterId: characterIdSchema,
    titleInternal: z.string().min(1),
    revealedFactIds: z.array(factIdSchema).min(1),
    prerequisiteKnowledge: z.array(conditionGroupSchema).default([]),
    requiredEvidence: z.array(conditionGroupSchema).default([]),
    requiredCharacterState: z.array(conditionGroupSchema).default([]),
    requiredTopicOrIntent: z.array(conditionGroupSchema).default([]),
    validApproachTypes: z.array(z.string().min(1)).min(1),
    failFeedbackPolicy: z.string().min(1),
    replayPolicy: z.literal("character_checkpoint"),
    rewardIds: z.array(referenceIdSchema).default([]),
    visibility: z.literal("system"),
    ...caseOwnedMetadata
  })
  .strict();
export type HiddenTruthNode = z.infer<typeof hiddenTruthNodeSchema>;

export const hypothesisRuleSchema = z
  .object({
    hypothesisId: z.string().regex(/^hypothesis:[a-z0-9][a-z0-9-]*$/),
    statement: z.string().min(1),
    requiredFactIds: z.array(factIdSchema).default([])
  })
  .strict();

export const truthGraphSchema = z
  .object({
    truthGraphId: truthGraphIdSchema,
    culpritId: characterIdSchema,
    legalRequiredFactIds: z.array(factIdSchema).min(1),
    eventSequenceFactIds: z.array(factIdSchema).min(1),
    validEvidenceSets: z.array(z.array(evidenceIdSchema).min(1)).min(1),
    alternativeHypotheses: z.array(hypothesisRuleSchema).default([]),
    visibility: z.literal("system"),
    ...caseOwnedMetadata
  })
  .strict();
export type TruthGraph = z.infer<typeof truthGraphSchema>;

export const scoreRuleSchema = z
  .object({
    ruleId: z.string().regex(/^score-rule:[a-z0-9][a-z0-9-]*$/),
    factIds: z.array(factIdSchema).default([]),
    weight: z.number().finite()
  })
  .strict();

export const closurePolicySchema = z
  .object({
    closurePolicyId: closurePolicyIdSchema,
    minimumLegalConditions: z.array(conditionGroupSchema).min(1),
    eventScoreRules: z.array(scoreRuleSchema).default([]),
    characterTruthExcludedFromLegalPass: z.literal(true),
    postClosureInvestigationAllowed: z.boolean(),
    visibility: z.literal("system"),
    ...caseOwnedMetadata
  })
  .strict();
export type ClosurePolicy = z.infer<typeof closurePolicySchema>;

export const investigationFileSchema = z
  .object({
    leads: z.array(investigationLeadSchema),
    contradictions: z.array(contradictionSchema),
    hiddenTruthNodes: z.array(hiddenTruthNodeSchema)
  })
  .strict();
export type InvestigationFile = z.infer<typeof investigationFileSchema>;

export const caseAggregateSchema = z
  .object({
    manifest: caseManifestSchema,
    facts: z.array(factSchema),
    characters: z.array(characterSchema),
    claims: z.array(claimSchema),
    evidence: z.array(evidenceSchema),
    investigationLeads: z.array(investigationLeadSchema),
    contradictions: z.array(contradictionSchema),
    hiddenTruthNodes: z.array(hiddenTruthNodeSchema),
    truthGraph: truthGraphSchema,
    closurePolicy: closurePolicySchema
  })
  .strict();
export type CaseAggregate = DeepReadonly<z.infer<typeof caseAggregateSchema>>;
