# case-package-validation Specification

## Purpose
TBD - created by archiving change establish-v3-wechat-foundation. Update Purpose after archive.
## Requirements
### Requirement: Cases load from immutable versioned packages
Each case SHALL be stored under a case ID and case version with a manifest declaring `caseId`, `version`, `schemaVersion`, `entryFactIds`, `mainCharacterIds`, `closurePolicyId`, package `files`, and `contentHash`. The loader MUST return an immutable aggregate only after every validation layer succeeds.

#### Scenario: Valid package loads
- **WHEN** all declared files conform to the supported schema and validation rules
- **THEN** the loader returns a trusted immutable case aggregate identified by case ID, case version, and content hash

#### Scenario: Validation fails
- **WHEN** any validation layer reports a blocker
- **THEN** the loader returns no partially trusted case aggregate

### Requirement: Content hash is deterministic
`contentHash` MUST be a SHA-256 digest over a canonical representation of all declared package content in deterministic file and key order, excluding the manifest hash field itself. Formatting and platform line-ending differences MUST NOT alter the computed hash.

#### Scenario: JSON formatting changes only
- **WHEN** semantically identical package JSON is reformatted or written with another supported line ending
- **THEN** the canonical hash remains unchanged

#### Scenario: Case fact changes
- **WHEN** a fact, claim, evidence item, condition, or closure rule changes
- **THEN** the computed hash differs and the stale manifest hash is rejected

### Requirement: IDs and references are validated globally
The validator MUST reject duplicate IDs, missing references, wrong-namespace references, undeclared files, and references to objects incompatible with the referencing field.

#### Scenario: Evidence references a missing fact
- **WHEN** `supportsFactIds` contains an unknown fact ID
- **THEN** validation fails with a diagnostic identifying the Evidence object, field path, and missing ID

#### Scenario: Duplicate IDs exist
- **WHEN** two objects in one namespace use the same stable ID
- **THEN** validation fails before reachability analysis

### Requirement: Visibility and authority violations block loading
The validator MUST reject public or discoverable structures that directly include truth marked with `visibility: "system"`, hidden-node trigger details, unauthorized private knowledge, or fields reserved for server-owned state.

#### Scenario: Public case entry leaks culprit identity
- **WHEN** an entry/public object directly references culprit truth marked with `visibility: "system"`
- **THEN** package loading is blocked with a visibility diagnostic

#### Scenario: Case file contains mutable player session state
- **WHEN** a case-owned content file attempts to seed runtime-only session mutation fields outside the allowed initial-state contract
- **THEN** validation rejects the ownership violation

### Requirement: Legal closure is independent of hidden character truth
The closure policy MUST state that character truth is excluded from legal pass conditions. Legal required facts and every accepted minimum evidence path MUST NOT depend on a `HiddenTruthNode` or a fact available only through such a node.

#### Scenario: Hidden node is required to accuse correctly
- **WHEN** the only path to a legal required fact passes through a hidden character-truth node
- **THEN** validation fails with a legal-fairness blocker

#### Scenario: Hidden node adds emotional context only
- **WHEN** a hidden node reveals character interpretation that is not required by legal closure
- **THEN** the package can pass this fairness rule

### Requirement: Minimum legal paths are statically reachable
The validator MUST conservatively prove that each legal required fact and at least one declared valid evidence set are reachable from entry/public knowledge through supported non-hidden claims, evidence discoveries, leads, contradictions, and condition references.

#### Scenario: Legal fact has no discovery path
- **WHEN** a legal required fact is structurally valid but unreachable from any entry or discoverable non-hidden path
- **THEN** validation fails with an unreachable-legal-fact diagnostic

#### Scenario: At least one fair evidence path exists
- **WHEN** one complete valid evidence set is reachable without hidden truths even though optional alternatives are locked
- **THEN** the minimum legal-path requirement passes

### Requirement: Diagnostics are stable and actionable
Every validation issue MUST include a stable diagnostic code, severity, object ID or file/path, and human-readable explanation. Validation MUST be deterministic and MUST NOT repair content or invoke a model.

#### Scenario: Same invalid fixture is checked repeatedly
- **WHEN** the validator runs multiple times against unchanged content
- **THEN** it reports the same ordered blocker diagnostics

### Requirement: Fixtures cover valid and invalid boundaries
The foundation MUST include one small `testOnly` valid package and invalid packages for unsupported versions, malformed schemas, duplicate IDs, broken references, stale hashes, visibility leaks, hidden-truth legal dependencies, unreachable legal facts, and malformed conditions.

#### Scenario: Canonical fixture suite runs
- **WHEN** the repository test or case-validation command executes
- **THEN** the valid fixture passes and each invalid fixture fails for its intended stable diagnostic

### Requirement: Synthetic fixture cannot become release content
The valid foundation fixture MUST be marked as test-only and MUST be rejected by any future production case catalog or release-content check unless it is replaced through a separate accepted case-authoring change.

#### Scenario: Test fixture is added to production cases
- **WHEN** a test-only package is referenced as playable release content
- **THEN** release-content validation rejects it
