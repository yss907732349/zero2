## Why

The new AI character-investigation Demo replaces the legacy runtime-generated, phase-driven game with a fixed-case, rule-owned, auditable investigation model. Before case authoring or feature implementation begins, the empty workspace needs a documented operating contract, a WeChat-only TypeScript foundation, stable V3 domain schemas, and automated case-package validation so later changes cannot reintroduce legacy authority leaks or multi-platform scope.

## What Changes

- Establish a concise root `AGENTS.md` that acts as the project constitution and task router, backed by categorized end-to-end agent-chain documents for environment, domain, case authoring, persistence, investigation, AI, API, WeChat UI, testing, telemetry, and release rules.
- Import repository-local, AI-readable theory and Demo specification sources with explicit authority and conflict precedence; external Desktop files must not remain runtime development dependencies.
- Initialize a TypeScript monorepo with only a WeChat mini-program application, an API application, shared domain/schema packages, and test fixtures. H5, Douyin, Web administration, runtime case generation, speech input, and NPC speech are explicitly excluded.
- Define stable V3 domain contracts and runtime validation for case manifests, facts, characters, claims, evidence, leads, contradictions, character state, hidden truth nodes, truth graphs, closure policies, player sessions, disclosure packages, and domain events.
- Implement an immutable case-package loader that verifies schema version, content hash, IDs, cross-references, visibility boundaries, legal-closure independence from hidden character truths, and minimum reachability constraints.
- Provide one deliberately synthetic valid fixture plus invalid fixtures and automated quality gates. The synthetic fixture is not the final Demo case and may not be shipped as content.
- Define repository and service interfaces needed by later changes without implementing login, production persistence, investigation behavior, model calls, final UI, or the full Demo case.

## Capabilities

### New Capabilities

- `agent-guidance-routing`: Defines the root AGENTS constitution, task routing, chain-document ownership, source-of-truth precedence, and documentation verification rules.
- `wechat-only-workspace`: Defines the compilable TypeScript monorepo foundation and enforces the WeChat-only client boundary.
- `v3-domain-contracts`: Defines stable shared domain objects, visibility metadata, IDs, versions, and runtime schema validation.
- `case-package-validation`: Defines immutable case loading, hash and reference validation, legal fairness checks, reachability checks, and fixture-based regression tests.

### Modified Capabilities

None. This workspace has no accepted baseline capabilities yet.

## Impact

- New repository areas: `apps/miniapp`, `apps/api`, `packages/domain`, `packages/case-schema`, `packages/test-fixtures`, `docs/theory`, `docs/specs`, and `docs/agent-chains`.
- New root engineering contracts: workspace scripts, TypeScript configuration, runtime schema validation, unit tests, formatting/encoding rules, and WeChat-only build verification.
- No legacy runtime code is copied from `E:\剧本杀`; selected utilities or content references require separate review in later changes.
- Follow-on changes will separately cover final-case authoring, login and persistence, deterministic investigation rules, safe NPC AI, the complete WeChat client, hidden-truth replay, telemetry, and release gates.
