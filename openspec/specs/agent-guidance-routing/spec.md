# agent-guidance-routing Specification

## Purpose
TBD - created by archiving change establish-v3-wechat-foundation. Update Purpose after archive.
## Requirements
### Requirement: Root AGENTS is the project router and constitution
The repository SHALL provide a root `AGENTS.md` containing the project summary, source-of-truth precedence, WeChat-only scope, directory responsibilities, concise environment and startup commands, coding rules, architecture boundaries, product and business invariants, prohibitions, task routing, change workflow, and completion checklist.

#### Scenario: Agent begins a project task
- **WHEN** an agent opens the repository without prior project context
- **THEN** the root `AGENTS.md` identifies the applicable source of truth, prohibited shortcuts, and chain document to read before changing files

#### Scenario: Root guidance remains concise
- **WHEN** detailed database, API, UI, testing, or case-authoring guidance is needed
- **THEN** the root `AGENTS.md` routes to the owning chain document instead of duplicating the complete rule set

### Requirement: Task guidance is organized by end-to-end chain
The repository SHALL provide categorized chain documents for repository/environment, domain/case package, Demo-case authoring, session/persistence/events, investigation rules, NPC AI boundaries, HTTP APIs, WeChat UI, and testing/telemetry/release.

#### Scenario: Developer works on NPC dialogue
- **WHEN** a task changes NPC interaction behavior
- **THEN** the routing table points to the NPC AI chain and every prerequisite chain required for fact authority and state mutation

#### Scenario: Developer works on database persistence
- **WHEN** a task changes session storage or event persistence
- **THEN** the session/persistence/events chain contains the relevant ownership rules, contracts, commands, tests, and completion criteria

### Requirement: Chain documents use a common construction template
Every chain document MUST state its purpose and scope, authoritative specification IDs, key directories/files, call or data flow, module authority, contracts, invariants, prohibitions, development/check commands, automated tests, completion criteria, and documentation synchronization obligations.

#### Scenario: New chain document is introduced
- **WHEN** a capability is too distinct for the existing task routes
- **THEN** its document follows the common template and is added to the root routing table in the same change

### Requirement: Guidance has one-hop navigation and single ownership
The root routing table MUST reach the detailed owning chain document in one hop, and each normative engineering rule MUST have one authoritative owner. Other documents SHALL reference that owner by stable section or specification ID rather than maintain conflicting copies.

#### Scenario: Same rule affects API and UI
- **WHEN** player-visible DTO filtering is discussed in both API and UI work
- **THEN** one chain owns the normative rule and the other references it without redefining different behavior

### Requirement: Repository-local specifications are authoritative for implementation
The full accepted theory and Demo technical specification MUST be available as UTF-8 repository-local, AI-readable documents with their stable module and paragraph identifiers preserved. Root guidance MUST define conflict precedence and MUST NOT depend on Desktop paths for routine implementation.

#### Scenario: External source file is unavailable
- **WHEN** the original Desktop document is moved or unavailable
- **THEN** an agent can still resolve every implementation rule from repository-local accepted sources

### Requirement: Documented commands are executable contracts
Every command presented as a current install, start, build, check, or test command MUST correspond to a real repository script and MUST be executed successfully before this foundation is considered complete.

#### Scenario: Command changes during implementation
- **WHEN** a workspace script or application path is renamed
- **THEN** the owning chain document and root quick-start reference are updated and verified in the same change
