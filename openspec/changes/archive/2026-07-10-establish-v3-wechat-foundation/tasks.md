## 1. Repository-Local Guidance Baseline

- [x] 1.1 Import the full V1.4 theory into repository-local UTF-8 Markdown, preserve every stable module/paragraph ID, record source provenance, and make the repository copy independent of Desktop paths.
- [x] 1.2 Import the full Demo technical specification V0.1 into repository-local UTF-8 Markdown, preserve every specification ID and table/code contract, and record source provenance.
- [x] 1.3 Create the root `AGENTS.md` with the agreed project summary, authority order, WeChat-only scope, directory map, concise quick start, coding rules, architecture/product invariants, prohibitions, task router, OpenSpec/Decision Request workflow, and completion checklist.
- [x] 1.4 Create chain documents `00-repository-and-environment`, `01-domain-and-case-package`, and `02-demo-case-authoring` using the common ownership/commands/tests/completion template.
- [x] 1.5 Create chain documents `03-session-persistence-events`, `04-investigation-rule-engine`, and `05-npc-ai-boundary` using the common ownership/commands/tests/completion template.
- [x] 1.6 Create chain documents `06-http-api-contracts`, `07-wechat-client-ui`, and `08-testing-telemetry-release` using the common ownership/commands/tests/completion template.
- [x] 1.7 Audit the guidance for one-hop routing, single ownership of normative rules, stable theory/spec citations, and explicit separation between current foundation behavior and future planned behavior.

## 2. Workspace and Toolchain Foundation

- [x] 2.1 Initialize the Git repository and add root ignore, editor, UTF-8/LF, package-manager, Node-version, workspace, and strict shared TypeScript configuration files.
- [x] 2.2 Create the approved directory boundaries for `apps/miniapp`, `apps/api`, `packages/domain`, `packages/case-schema`, `packages/test-fixtures`, `cases`, and `docs` without adding empty future-service packages.
- [x] 2.3 Add root scripts for API development, WeChat development, type checking, tests, case validation, full checks, and the WeChat production build, and document the exact commands in the owning chain files.
- [x] 2.4 Add automated workspace-boundary checks that reject application imports from shared packages and reject H5, Douyin, Web-admin, voice, runtime-generation, advertising, economy, or ranking targets/direct application dependencies.
- [x] 2.5 Add example environment configuration and secret-scanning/hygiene checks without committing credentials or machine-specific executable paths.

## 3. Compilable Application Shells

- [x] 3.1 Create the TypeScript Koa API shell with centralized configuration, structured startup/error handling, and a health endpoint that requires no database, Redis, case, model key, or network access.
- [x] 3.2 Add API-shell tests covering successful health response and startup with only example/default non-secret configuration.
- [x] 3.3 Create the uni-app Vue 3 TypeScript Pinia mini-program shell with only the `mp-weixin` target and a minimal non-product placeholder screen.
- [x] 3.4 Add WeChat output verification that confirms the documented developer-tools import directory exists and contains no unsupported platform manifest or build target.

## 4. V3 Domain and Runtime Contracts

- [x] 4.1 Define shared runtime primitives for branded IDs, versions, provenance, timestamps, visibility, ownership, diagnostics, and immutable case aggregates, with derived TypeScript types and unit tests.
- [x] 4.2 Define and test runtime schemas for `CaseManifest`, `Fact`, `Character`, `Claim`, and `Evidence`, including required authority and visibility metadata.
- [x] 4.3 Define and test runtime schemas for `InvestigationLead`, `Contradiction`, `CharacterState`, `HiddenTruthNode`, `TruthGraph`, and `ClosurePolicy`.
- [x] 4.4 Define and test versioned structured `ConditionGroup` schemas for knowledge, evidence, character-state, topic, and normalized-intent references, rejecting free-form executable conditions and unknown tags.
- [x] 4.5 Define and test runtime schemas for `PlayerSession`, `DisclosurePackage`, and sequenced typed `DomainEvent` contracts without implementing session mutation.
- [x] 4.6 Define read-only case access plus session/event repository interfaces, enforce that infrastructure adapters remain outside domain packages, and add compile-time contract fixtures.
- [x] 4.7 Add canonical package exports and contract-change tests so runtime schemas and derived static types cannot drift independently.

## 5. Immutable Case-Package Loader

- [x] 5.1 Define the versioned multi-file package layout and manifest-declared file inventory under `cases/<caseId>/<caseVersion>/`, including test-only metadata.
- [x] 5.2 Implement canonical JSON normalization and SHA-256 package hashing that excludes the manifest hash field and is stable across formatting, key order, and line endings.
- [x] 5.3 Implement schema and supported-version validation that returns no aggregate when a blocker exists.
- [x] 5.4 Implement global ID uniqueness, namespace, declared-file, and cross-reference integrity validation with stable ordered diagnostics.
- [x] 5.5 Implement visibility and authority validation that blocks public truth leaks, hidden trigger leaks, unauthorized knowledge, and runtime-owned state in case content.
- [x] 5.6 Implement legal-fairness validation that forbids hidden character-truth dependencies in legal closure and minimum evidence paths.
- [x] 5.7 Implement conservative static reachability for legal required facts and at least one valid non-hidden evidence set, clearly separating structural validation from content-quality judgment.
- [x] 5.8 Compose the validation layers into a deterministic immutable loader and expose a CLI/library entry point through the canonical root case-validation command.

## 6. Foundation Fixtures and Regression Tests

- [x] 6.1 Create one small, clearly synthetic `testOnly` valid case package that exercises all core object types without resembling or becoming the final Demo case.
- [x] 6.2 Create invalid fixtures for unsupported versions, malformed schemas, duplicate IDs, broken references, wrong namespaces, undeclared files, stale hashes, and malformed conditions.
- [x] 6.3 Create invalid fixtures for player-visible truth leaks, hidden-node legal dependencies, unreachable legal facts, and absence of a reachable valid evidence set.
- [x] 6.4 Add deterministic regression tests asserting that the valid fixture loads and every invalid fixture fails with its intended stable diagnostic code and object path.
- [x] 6.5 Add a release-content guard proving that `testOnly` fixtures cannot be admitted to a future playable case catalog.

## 7. Verification and Documentation Reconciliation

- [x] 7.1 Run clean install, type check, unit/integration tests, case validation, workspace-boundary checks, encoding/secret hygiene, API health verification, and WeChat production build from the repository root.
- [x] 7.2 Compare every root and chain-document command/path against the implemented workspace, remove aspirational commands presented as current behavior, and record deferred capabilities as follow-on changes.
- [x] 7.3 Confirm the foundation contains no copied legacy runtime code, final-case content, login/database implementation, investigation behavior, model calls, production game UI, voice features, H5, Douyin, or Web-admin target.
- [x] 7.4 Review all four capability specs against implementation evidence, document remaining risks and follow-on Decision Requests, and verify the change is ready to archive before `author-v3-demo-case` or runtime changes begin.
