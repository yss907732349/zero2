import { z } from "zod";
import {
  characterIdSchema,
  evidenceIdSchema,
  factIdSchema,
  SUPPORTED_CONDITION_SCHEMA_VERSION,
  topicIdSchema
} from "./primitives.js";

export const knowledgeConditionSchema = z
  .object({
    kind: z.literal("knowledge"),
    factId: factIdSchema,
    required: z.boolean().default(true)
  })
  .strict();

export const evidenceConditionSchema = z
  .object({
    kind: z.literal("evidence"),
    evidenceId: evidenceIdSchema,
    required: z.boolean().default(true)
  })
  .strict();

export const characterStateConditionSchema = z
  .object({
    kind: z.literal("characterState"),
    characterId: characterIdSchema,
    stateKey: z.string().min(1),
    equals: z.string().min(1)
  })
  .strict();

export const topicConditionSchema = z
  .object({
    kind: z.literal("topic"),
    topicId: topicIdSchema
  })
  .strict();

export const normalizedIntentConditionSchema = z
  .object({
    kind: z.literal("normalizedIntent"),
    intent: z.string().regex(/^intent:[a-z0-9][a-z0-9-]*$/)
  })
  .strict();

export const conditionSchema = z.discriminatedUnion("kind", [
  knowledgeConditionSchema,
  evidenceConditionSchema,
  characterStateConditionSchema,
  topicConditionSchema,
  normalizedIntentConditionSchema
]);
export type Condition = z.infer<typeof conditionSchema>;

export type ConditionGroup = {
  schemaVersion: typeof SUPPORTED_CONDITION_SCHEMA_VERSION;
  op: "all" | "any";
  conditions: Condition[];
  groups: ConditionGroup[];
};

export const conditionGroupSchema: z.ZodType<ConditionGroup> = z
  .object({
    schemaVersion: z.literal(SUPPORTED_CONDITION_SCHEMA_VERSION),
    op: z.enum(["all", "any"]),
    conditions: z.array(conditionSchema).default([]),
    groups: z.array(z.lazy((): z.ZodType<ConditionGroup> => conditionGroupSchema)).default([])
  })
  .strict()
  .refine((value) => value.conditions.length + value.groups.length > 0, {
    message: "ConditionGroup must contain at least one condition or group."
  });
