# v3-domain-contracts Specification

## Purpose
TBD - created by archiving change establish-v3-wechat-foundation. Update Purpose after archive.
## Requirements
### Requirement: V3 core objects have runtime and static contracts
The foundation MUST define runtime schemas and derived TypeScript types for `CaseManifest`, `Fact`, `Character`, `Claim`, `Evidence`, `InvestigationLead`, `Contradiction`, `CharacterState`, `HiddenTruthNode`, `TruthGraph`, `ClosurePolicy`, `PlayerSession`, `DisclosurePackage`, and `DomainEvent`.

Core field names MUST follow the accepted Demo specification `§DM02`-`§DM13`. Authority, provenance, visibility, and stable object identifiers MAY be added where required by this change, but MUST NOT rename or replace those accepted fields.

#### Scenario: JSON enters a trusted boundary
- **WHEN** case, session, API-adjacent, or fixture JSON is loaded
- **THEN** it is parsed through the owning runtime schema before being represented as a trusted TypeScript object

### Requirement: Domain identity and provenance are explicit
Every core object MUST expose the stable ID, version/provenance, and visibility or ownership metadata required by its role. IDs MUST be unique within their object namespace and MUST NOT be inferred from display names.

#### Scenario: Two facts share a display statement
- **WHEN** two facts use similar or identical prose
- **THEN** their identity and references remain distinct through stable fact IDs

#### Scenario: Object lacks required provenance
- **WHEN** a case-owned object omits its creation/source metadata required by the schema
- **THEN** runtime validation rejects the object

### Requirement: Fact authority is represented in the contracts
Case-owned facts and truth structures MUST be immutable after successful package loading. Player claims, model suggestions, and presentation text MUST NOT share a type that permits them to be written as objective case facts.

#### Scenario: Player statement is interpreted
- **WHEN** a later interaction creates a normalized player claim
- **THEN** its contract cannot be assigned directly to an objective `Fact` without a future rule-owned validation operation

#### Scenario: Loaded case is mutated
- **WHEN** application code attempts to alter a loaded fact or truth graph
- **THEN** static or runtime immutability boundaries prevent the loaded aggregate from being treated as mutable session state

### Requirement: Visibility levels are machine-checkable
Case and runtime contracts MUST distinguish `system`, `discoverable`, `public`, and `player-known` information as applicable. Hidden truth content MUST NOT be structurally indistinguishable from player-visible DTO content.

#### Scenario: Public view is constructed
- **WHEN** a later presentation layer maps a trusted aggregate to a player view
- **THEN** truth marked with `visibility: "system"` and hidden-node conditions can be excluded through explicit metadata rather than field-name guessing

### Requirement: Condition expressions are structured and versioned
`ConditionGroup` MUST be a runtime-validated, versioned expression composed of supported tagged conditions and logical grouping. Initial tags SHALL cover references needed for player knowledge, discovered evidence, character state, topic, and normalized intent; free-form executable expressions MUST be rejected.

#### Scenario: Case uses an unknown condition tag
- **WHEN** a package contains an unsupported condition kind or unversioned expression string
- **THEN** validation rejects it with a stable diagnostic

### Requirement: Disclosure and event boundaries are explicit
`DisclosurePackage` MUST contain only turn-authorized facts, claims, evidence, response mode, emotional direction, and normalized player input. `DomainEvent` MUST contain a stable event ID, session ID, monotonic sequence, typed payload, cause, and timestamp.

#### Scenario: Hidden fact is absent from disclosure
- **WHEN** a fact is neither authorized nor required for the current turn
- **THEN** the disclosure contract does not require or imply its inclusion

#### Scenario: State-changing event is represented
- **WHEN** a later rule operation changes player or character state
- **THEN** the event contract can record the sequence, cause, and typed change without storing a model reply as authoritative state

### Requirement: Persistence dependencies are expressed as interfaces
The domain foundation SHALL define read-only case access and player-session/event persistence interfaces without selecting or implementing a production database adapter. Application-specific infrastructure MUST implement these interfaces rather than leak database APIs into domain contracts.

#### Scenario: Future SQLite and PostgreSQL adapters are introduced
- **WHEN** later changes add development and deployment persistence
- **THEN** both adapters implement the same domain-facing repository contracts

### Requirement: Contract changes are versioned and synchronized
A new or renamed domain field MUST update its runtime schema, derived type, fixture, relevant chain documentation, and specification or active OpenSpec change. Incompatible case-contract changes MUST increment `schemaVersion`.

#### Scenario: Required Evidence field is added
- **WHEN** a change introduces a new required Evidence property
- **THEN** schema, types, fixtures, documentation, and versioning are updated together and canonical checks pass
