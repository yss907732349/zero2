import { z } from "zod";
import { characterStateSchema } from "./case-objects.js";
import {
  caseIdSchema,
  caseVersionSchema,
  characterIdSchema,
  claimIdSchema,
  contradictionIdSchema,
  evidenceIdSchema,
  factIdSchema,
  isoTimestampSchema,
  leadIdSchema,
  sessionIdSchema,
  topicIdSchema,
  turnIdSchema,
  userIdSchema
} from "./primitives.js";

export const conversationSummarySchema = z
  .object({
    characterId: characterIdSchema,
    confirmedFactIds: z.array(factIdSchema).default([]),
    disputedClaimIds: z.array(claimIdSchema).default([]),
    playerApproachProfile: z.array(z.string().min(1)).default([]),
    unresolvedTopics: z.array(topicIdSchema).default([]),
    lastEmotionalOutcome: z.string().min(1),
    conciseNarrativeSummary: z.string().min(1),
    updatedAt: isoTimestampSchema
  })
  .strict();
export type ConversationSummary = z.infer<typeof conversationSummarySchema>;

export const closureResultSchema = z
  .object({
    passed: z.boolean(),
    submittedAt: isoTimestampSchema,
    accusedCharacterId: characterIdSchema,
    citedEvidenceIds: z.array(evidenceIdSchema),
    legalReasonCodes: z.array(z.string().min(1)).default([])
  })
  .strict();
export type ClosureResult = z.infer<typeof closureResultSchema>;

export const playerSessionSchema = z
  .object({
    sessionId: sessionIdSchema,
    userId: userIdSchema.optional(),
    caseId: caseIdSchema,
    caseVersion: caseVersionSchema,
    status: z.enum(["active", "closure_available", "legally_closed", "archived"]),
    knownFactIds: z.array(factIdSchema).default([]),
    heardClaimIds: z.array(claimIdSchema).default([]),
    discoveredEvidenceIds: z.array(evidenceIdSchema).default([]),
    availableLeadIds: z.array(leadIdSchema).default([]),
    resolvedContradictionIds: z.array(contradictionIdSchema).default([]),
    characterStates: z.record(characterIdSchema, characterStateSchema),
    conversationSummaries: z.record(characterIdSchema, conversationSummarySchema),
    actionSequence: z.number().int().nonnegative(),
    legalClosure: closureResultSchema.optional(),
    createdAt: isoTimestampSchema,
    updatedAt: isoTimestampSchema
  })
  .strict();
export type PlayerSession = z.infer<typeof playerSessionSchema>;

export const normalizedIntentSchema = z
  .object({
    intent: z.string().regex(/^intent:[a-z0-9][a-z0-9-]*$/),
    topicIds: z.array(topicIdSchema).default([]),
    referencedFactIds: z.array(factIdSchema).default([]),
    approachType: z.string().min(1).optional()
  })
  .strict();
export type NormalizedIntent = z.infer<typeof normalizedIntentSchema>;

export const disclosurePackageSchema = z
  .object({
    turnId: turnIdSchema,
    characterId: characterIdSchema,
    playerUtterance: z.string().min(1),
    normalizedIntent: normalizedIntentSchema,
    responseMode: z.enum([
      "deny",
      "evade",
      "partial_admission",
      "admit",
      "emotional_reaction",
      "off_topic_redirect"
    ]),
    allowedFactIds: z.array(factIdSchema).default([]),
    allowedClaimIds: z.array(claimIdSchema).default([]),
    forbiddenFactIds: z.array(factIdSchema).default([]),
    evidencePresentedIds: z.array(evidenceIdSchema).default([]),
    emotionalDirection: z.string().min(1),
    maxNewFacts: z.number().int().nonnegative()
  })
  .strict();
export type DisclosurePackage = z.infer<typeof disclosurePackageSchema>;
