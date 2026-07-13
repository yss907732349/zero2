# wechat-only-workspace Specification

## Purpose
TBD - created by archiving change establish-v3-wechat-foundation. Update Purpose after archive.
## Requirements
### Requirement: Workspace contains only the approved application targets
The foundation SHALL provide a TypeScript monorepo with a WeChat mini-program application, an API application, shared domain/schema packages, test fixtures, cases, and documentation. It MUST NOT include H5, Douyin, Web administration, or other client targets.

#### Scenario: Workspace is initialized
- **WHEN** the root workspace configuration is inspected
- **THEN** it includes `apps/miniapp`, `apps/api`, shared packages, cases, and docs without H5, Douyin, or Web-admin applications

#### Scenario: Unsupported target is requested
- **WHEN** a developer attempts to use a root H5 or Douyin development/build script
- **THEN** no such script, direct application dependency, or build target exists in the accepted foundation

### Requirement: WeChat application shell compiles independently
The mini-program application SHALL use Vue 3, TypeScript, Pinia, and the uni-app WeChat target, and SHALL compile to a WeChat developer-tools import directory without requiring H5 or another platform adapter.

Transitive packages bundled by upstream uni-app tooling do not authorize another application target; no repository script, direct application dependency, source manifest, or release output may expose H5 or another client.

#### Scenario: WeChat production build runs
- **WHEN** the canonical root WeChat build command is executed from a clean installation
- **THEN** it completes successfully and produces the documented WeChat mini-program output

### Requirement: API shell starts without external infrastructure
The API application SHALL compile and expose a health endpoint without requiring a database, Redis, model API key, final case, or external network service.

#### Scenario: Foundation API is started locally
- **WHEN** the canonical API development command runs with only the example environment configuration
- **THEN** the health endpoint reports success and no model or database connection is attempted

### Requirement: Workspace uses strict shared TypeScript contracts
All applications and packages MUST extend a shared strict TypeScript configuration. Shared domain and schema packages MUST NOT import application-layer modules.

#### Scenario: Application type violates a shared contract
- **WHEN** an application supplies an invalid domain shape
- **THEN** the canonical type-check command fails before runtime

#### Scenario: Shared package imports an application
- **WHEN** a shared package introduces a dependency on `apps/api` or `apps/miniapp`
- **THEN** workspace dependency checks or build boundaries reject the dependency

### Requirement: Root commands provide reproducible development entry points
The repository SHALL expose canonical root commands for install, API development, WeChat development, type checking, tests, case validation, full checks, and WeChat production build. Toolchain versions MUST be pinned through repository configuration and the committed lockfile.

#### Scenario: New contributor follows quick start
- **WHEN** a contributor uses only the root AGENTS quick-start and repository-pinned toolchain
- **THEN** they can install, run checks, start the API shell, and build the WeChat shell without machine-specific paths

### Requirement: Foundation excludes unapproved product behavior
The application shells MUST NOT implement runtime case generation, script-library matching, advertisements, economy, ranking, multiplayer, speech input, NPC speech, production investigation UI, or model calls.

#### Scenario: Foundation build is inspected
- **WHEN** the applications are built at the end of this change
- **THEN** only shell/health behavior and shared-contract wiring are present

### Requirement: Repository text and secrets follow baseline hygiene
Source, configuration, fixtures, and documentation SHALL use UTF-8 and LF. Secrets MUST be referenced through environment variables, and only non-secret example configuration may be committed.

#### Scenario: Repository validation runs
- **WHEN** the canonical full-check command executes
- **THEN** it rejects committed secret values, unsupported encodings, or generated dependency/build directories tracked as source
