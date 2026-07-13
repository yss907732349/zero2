## Context

`E:\AI人物调查游戏` is an empty workspace containing only OpenSpec configuration and local OpenSpec skills. The legacy repository at `E:\剧本杀` is a JavaScript Koa/uni-app system centered on runtime case generation, a six-phase state machine, client-held truth data, large prompt-based secrecy controls, in-memory sessions, multiple frontends, and no automated domain tests. It is a research source, not a migration base.

The accepted product direction is a WeChat-only Demo with one newly authored fixed case, silent WeChat login, durable server-owned progress, continued investigation after an incorrect accusation, and no speech input or NPC speech in the first release. The theory and technical-specification documents supplied on 2026-07-10 define the product constitution and V0.1 contracts. This change prepares the repository to implement those contracts without attempting the game itself.

## Goals / Non-Goals

**Goals:**

- Make project rules discoverable from a short root `AGENTS.md` through one-hop, end-to-end chain documents.
- Establish a strict, compilable TypeScript workspace containing only the WeChat client, API, shared contracts, case-schema tooling, and fixtures.
- Make V3 case and runtime contracts the only new-domain vocabulary available to later changes.
- Reject malformed, internally inconsistent, authority-violating, or legally unfair case packages before runtime.
- Provide reproducible commands and fixtures that make future changes test-first and independently verifiable.

**Non-Goals:**

- Select, adapt, or author the final Demo case.
- Implement WeChat login, a database adapter, session mutation, investigation rules, HTTP game endpoints, model calls, production UI, telemetry collection, or release infrastructure.
- Port the legacy script library, six-stage game, script generator, Web admin, Douyin clients, advertisements, economy, ranking, TTS, or voice recognition.
- Finalize later rule semantics such as character-state tuning, closure weights, or every condition-expression leaf type.

## Decisions

### 1. Treat AGENTS as a router and constitution

The root `AGENTS.md` will contain the project summary, authority order, scope, directory map, concise environment/start commands, coding rules, architecture boundaries, product invariants, prohibitions, task routing, OpenSpec/Decision Request workflow, and completion checklist. It will route tasks to the following chain documents:

- `00-repository-and-environment.md`
- `01-domain-and-case-package.md`
- `02-demo-case-authoring.md`
- `03-session-persistence-events.md`
- `04-investigation-rule-engine.md`
- `05-npc-ai-boundary.md`
- `06-http-api-contracts.md`
- `07-wechat-client-ui.md`
- `08-testing-telemetry-release.md`

Each chain document will own purpose, applicable spec IDs, key paths, call/data flow, authority boundaries, contracts, prohibitions, commands, tests, completion criteria, and synchronization obligations. Root-to-detail navigation must remain one hop.

Alternative considered: keep all guidance in one large AGENTS file. This was rejected because the legacy AGENTS file became a broad implementation manual that is expensive to load and easy to stale.

### 2. Keep accepted sources inside the repository

The full theory and Demo specification will be transcribed into UTF-8 Markdown under `docs/theory` and `docs/specs`, preserving stable module and paragraph IDs. The supplied DOCX files may be retained as provenance snapshots, but repository-local Markdown is the implementation-readable accepted baseline after import. Chain documents derive implementation guidance from these sources and cite stable IDs instead of redefining product theory.

Authority order will be: product constitution and accepted theory, accepted Demo specification, an active OpenSpec change within its declared scope, chain documentation, then current code behavior. A code/spec conflict is treated as a defect, not permission to rewrite the rule silently.

Alternative considered: continue linking to Desktop files. This was rejected because those paths are machine-local and cannot support reproducible agent work or review.

### 3. Use a small pnpm TypeScript monorepo

The workspace will use pnpm workspaces, strict TypeScript, shared compiler configuration, and a single lockfile. Initial areas are:

```text
apps/miniapp
apps/api
packages/domain
packages/case-schema
packages/test-fixtures
cases
docs
```

`apps/miniapp` uses uni-app, Vue 3, TypeScript, and Pinia, but installs and exposes only the WeChat mini-program target. `apps/api` uses TypeScript and Koa with a health endpoint only. Shared packages cannot import either application.

The root exposes canonical install, development, type-check, test, validation, and WeChat-build commands. The repository pins its Node/package-manager environment without hard-coding machine-local executable paths.

Alternative considered: native WeChat development. It would reduce framework surface, but uni-app preserves useful legacy platform experience and matches the accepted technical baseline without requiring additional targets. Alternative considered: copy the legacy frontend/backend and delete features. This was rejected because their authority model and module boundaries are incompatible.

### 4. Make runtime schemas the source of static types

The case-schema package will use runtime schemas as the canonical object definitions and derive TypeScript types from them. Domain IDs are branded or otherwise strongly distinguished where practical. All core objects carry the stable identifiers, versions, origins, and visibility metadata required by their role.

Case-owned objects are immutable after loading. Player-session and event contracts are mutable only through future domain services; this foundation defines their shapes and repository interfaces but no mutation implementation. `ConditionGroup` is a versioned, structured expression with a small initial tagged set for knowledge, evidence, character state, topic, and intent references. Later additions require a schema-version change rather than ad hoc strings.

Alternative considered: TypeScript interfaces only. This was rejected because JSON case packages and model/API boundaries require runtime rejection of invalid data.

### 5. Store cases as versioned multi-file packages

Case packages use `cases/<caseId>/<caseVersion>/` and separate manifest, facts, characters, claims, evidence, investigation, hidden-node, and closure files. The loader returns an immutable aggregate only after all validation layers pass.

`contentHash` is a SHA-256 digest of a canonical JSON representation of all declared package content in deterministic file/key order, excluding the `contentHash` field itself. Formatting and operating-system line endings therefore do not change identity.

Alternative considered: one large JSON file. This was rejected because authoring, review ownership, diffs, and targeted validation become harder as the fixed case grows.

### 6. Validate in five deterministic layers

Validation executes in this order:

1. Runtime schema and supported schema-version validation.
2. ID uniqueness and cross-reference integrity.
3. visibility, ownership, and authority checks.
4. legal fairness checks, including prohibition on hidden character-truth dependencies for legal closure.
5. conservative static reachability from entry/public knowledge through non-hidden claims, evidence, leads, and supported condition references.

Diagnostics include a stable machine-readable code, object path/ID, severity, and human-readable explanation. The loader never repairs content or calls a model.

Static reachability is intentionally conservative. It proves that required legal facts and at least one valid evidence set have a non-hidden path; it does not claim the final case is fun, unique, or fully solvable by humans.

### 7. Use synthetic fixtures, not premature game content

The valid fixture will be small, obviously synthetic, and marked `testOnly`. Invalid fixtures cover missing references, duplicate IDs, invalid visibility, wrong hashes, unsupported versions, unreachable legal facts, hidden-node legal dependencies, and malformed conditions. Foundation tests must never depend on legacy library files or the future final case.

### 8. Keep later changes independently bounded

This design records the target seams but does not scaffold placeholder implementations for every future service. Follow-on changes will own final-case authoring, authentication/persistence, deterministic investigation, safe NPC AI, complete WeChat UI, hidden-truth replay, and telemetry/release gates. Empty abstractions are added only where this foundation needs them to compile or express a cross-module contract.

## Risks / Trade-offs

- [Documentation becomes stale before code exists] → Author guidance first, create the described paths and scripts in the same change, then execute every documented foundation command before completion.
- [The foundation over-specifies later gameplay] → Limit normative behavior to authority, identity, visibility, schema, fairness, and static reachability; defer scoring and state-tuning semantics.
- [The foundation is still too broad] → Keep API and miniapp as compile/health shells and prohibit feature UI, model integration, and database adapters.
- [Markdown and source DOCX diverge] → Record provenance during import and declare one repository-local accepted baseline for implementation; later edits follow the OpenSpec workflow.
- [Cross-platform framework capabilities creep back in] → Assert the absence of H5/Douyin scripts, direct application dependencies, source targets, and release outputs. Transitive packages bundled internally by uni-app do not authorize those targets.
- [Static reachability creates false confidence] → Label it as structural validation and require later machine plus adversarial play tests for the final case.

## Migration Plan

1. Create the root guidance and chain-document structure from the accepted theory/specification.
2. Initialize the workspace, pinned tooling, strict compiler configuration, and canonical root commands.
3. Add domain/runtime schemas and repository interfaces.
4. Add versioned case-package layout, canonical hashing, loader, and layered validation.
5. Add valid/invalid fixtures and automated checks.
6. Compile the API and WeChat shells, run every documented command, and reconcile documentation with the resulting paths.
7. Archive this change before starting content authoring or runtime behavior changes.

Rollback is a normal source revert because this is a new, undeployed workspace with no production data migration.

## Open Questions

No blocking product questions remain for this foundation. Exact pinned dependency versions are resolved during implementation and committed in the lockfile. Later changes must use Decision Requests for unresolved condition semantics, persistence technology details, character-state tuning, or closure scoring rather than expanding this change.
