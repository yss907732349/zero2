import { z } from "zod";
import { eventIdSchema, isoTimestampSchema, sessionIdSchema } from "./primitives.js";

export const domainEventSchema = z
  .object({
    eventId: eventIdSchema,
    sessionId: sessionIdSchema,
    sequence: z.number().int().nonnegative(),
    type: z.string().regex(/^[a-z][a-z0-9_.-]*$/),
    payload: z.record(z.string(), z.unknown()),
    causedBy: z.enum(["player", "rule_engine", "model", "system"]),
    createdAt: isoTimestampSchema
  })
  .strict();
export type DomainEvent = z.infer<typeof domainEventSchema>;
