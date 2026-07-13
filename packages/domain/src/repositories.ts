import type { CaseAggregate, CaseManifest } from "./case-objects.js";
import type { DomainEvent } from "./events.js";
import type { CaseId, CaseVersion, SessionId } from "./primitives.js";
import type { PlayerSession } from "./session.js";

export interface ReadonlyCaseRepository {
  getManifest(caseId: CaseId, version: CaseVersion): Promise<CaseManifest | undefined>;
  getTrustedAggregate(caseId: CaseId, version: CaseVersion): Promise<CaseAggregate | undefined>;
}

export interface PlayerSessionRepository {
  getSession(sessionId: SessionId): Promise<PlayerSession | undefined>;
  saveSession(session: PlayerSession): Promise<void>;
}

export interface DomainEventRepository {
  append(event: DomainEvent): Promise<void>;
  listBySession(sessionId: SessionId): Promise<readonly DomainEvent[]>;
}
