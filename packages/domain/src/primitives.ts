import { z } from "zod";

export const SUPPORTED_CASE_SCHEMA_VERSION = "v3.0.0" as const;
export const SUPPORTED_CONDITION_SCHEMA_VERSION = "condition.v1" as const;

export const isoTimestampSchema = z.string().datetime({ offset: true });
export type IsoTimestamp = z.infer<typeof isoTimestampSchema>;

export const caseVisibilitySchema = z.enum(["public", "discoverable", "system"]);
export type CaseVisibility = z.infer<typeof caseVisibilitySchema>;

export const visibilitySchema = z.enum(["public", "discoverable", "player-known", "system"]);
export type Visibility = z.infer<typeof visibilitySchema>;

export const ownershipSchema = z.enum(["case", "runtime", "player", "model"]);
export type Ownership = z.infer<typeof ownershipSchema>;

export const severitySchema = z.enum(["blocker", "warning", "info"]);
export type Severity = z.infer<typeof severitySchema>;

export const provenanceSchema = z
  .object({
    source: z.string().min(1),
    sourceId: z.string().min(1).optional(),
    createdAt: isoTimestampSchema,
    updatedAt: isoTimestampSchema.optional()
  })
  .strict();
export type Provenance = z.infer<typeof provenanceSchema>;

export const diagnosticSchema = z
  .object({
    code: z.string().regex(/^[A-Z0-9_]+$/),
    severity: severitySchema,
    path: z.string().min(1),
    objectId: z.string().min(1).optional(),
    message: z.string().min(1)
  })
  .strict();
export type Diagnostic = z.infer<typeof diagnosticSchema>;

const idPattern = (prefix: string) => new RegExp(`^${prefix}:[a-z0-9][a-z0-9-]*$`);
export const referenceIdSchema = z.string().regex(/^[a-z][a-z-]*:[a-z0-9][a-z0-9-]*$/);

export const caseIdSchema = z.string().regex(idPattern("case")).brand<"CaseId">();
export const caseVersionSchema = z.string().regex(/^v\d+\.\d+\.\d+$/).brand<"CaseVersion">();
export const factIdSchema = z.string().regex(idPattern("fact")).brand<"FactId">();
export const characterIdSchema = z.string().regex(idPattern("character")).brand<"CharacterId">();
export const claimIdSchema = z.string().regex(idPattern("claim")).brand<"ClaimId">();
export const evidenceIdSchema = z.string().regex(idPattern("evidence")).brand<"EvidenceId">();
export const leadIdSchema = z.string().regex(idPattern("lead")).brand<"InvestigationLeadId">();
export const contradictionIdSchema = z.string().regex(idPattern("contradiction")).brand<"ContradictionId">();
export const hiddenTruthNodeIdSchema = z.string().regex(idPattern("hidden-truth")).brand<"HiddenTruthNodeId">();
export const truthGraphIdSchema = z.string().regex(idPattern("truth-graph")).brand<"TruthGraphId">();
export const closurePolicyIdSchema = z.string().regex(idPattern("closure")).brand<"ClosurePolicyId">();
export const sessionIdSchema = z.string().regex(idPattern("session")).brand<"SessionId">();
export const eventIdSchema = z.string().regex(idPattern("event")).brand<"EventId">();
export const turnIdSchema = z.string().regex(idPattern("turn")).brand<"TurnId">();
export const sceneIdSchema = z.string().regex(idPattern("scene")).brand<"SceneId">();
export const topicIdSchema = z.string().regex(idPattern("topic")).brand<"TopicId">();
export const stateModelIdSchema = z.string().regex(idPattern("state-model")).brand<"StateModelId">();
export const arcNodeIdSchema = z.string().regex(idPattern("arc")).brand<"ArcNodeId">();
export const userIdSchema = z.string().regex(idPattern("user")).brand<"UserId">();

export type CaseId = z.infer<typeof caseIdSchema>;
export type CaseVersion = z.infer<typeof caseVersionSchema>;
export type FactId = z.infer<typeof factIdSchema>;
export type CharacterId = z.infer<typeof characterIdSchema>;
export type ClaimId = z.infer<typeof claimIdSchema>;
export type EvidenceId = z.infer<typeof evidenceIdSchema>;
export type InvestigationLeadId = z.infer<typeof leadIdSchema>;
export type ContradictionId = z.infer<typeof contradictionIdSchema>;
export type HiddenTruthNodeId = z.infer<typeof hiddenTruthNodeIdSchema>;
export type TruthGraphId = z.infer<typeof truthGraphIdSchema>;
export type ClosurePolicyId = z.infer<typeof closurePolicyIdSchema>;
export type SessionId = z.infer<typeof sessionIdSchema>;
export type EventId = z.infer<typeof eventIdSchema>;
export type TurnId = z.infer<typeof turnIdSchema>;
export type SceneId = z.infer<typeof sceneIdSchema>;
export type TopicId = z.infer<typeof topicIdSchema>;
export type UserId = z.infer<typeof userIdSchema>;

export type DeepReadonly<T> = T extends (...args: never[]) => unknown
  ? T
  : T extends readonly (infer U)[]
    ? readonly DeepReadonly<U>[]
    : T extends object
      ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
      : T;
