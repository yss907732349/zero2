# establish-v3-wechat-foundation 验收记录

## 结论

- 验收日期：2026-07-10
- 结论：通过，具备归档条件；本次验收不代替显式归档操作。
- OpenSpec：四类工件均为 `done`，严格校验通过，任务清单 40/40 完成。

## 验收证据

- `corepack pnpm install --frozen-lockfile`：通过，使用仓库固定的 pnpm 11.7.0。
- `corepack pnpm check`：通过。
- `openspec validate establish-v3-wechat-foundation --strict`：通过。
- 领域测试：3/3 通过。
- API 健康测试：2/2 通过。
- 案件加载器测试：16/16 通过；1 个有效夹具通过，13 个无效夹具命中预期诊断。
- 案件内容哈希：`sha256:9f8ffc6e8e306429714de8b59ff2bb6d738c922ff3da03590ff240a45957b2cc`。
- 工作区边界、UTF-8/LF 与密钥卫生、API 健康、微信构建与输出、`testOnly` 发布守卫均通过。
- 微信开发者工具导入目录：`apps/miniapp/dist/build/mp-weixin`。

## 验收修复

- 将 `CaseManifest`、`Fact`、`Character`、`Claim`、`Evidence`、`InvestigationLead`、`Contradiction`、`CharacterState`、`HiddenTruthNode`、`TruthGraph`、`ClosurePolicy`、`PlayerSession`、`DisclosurePackage`、`DomainEvent` 的规范字段对齐技术规格 `§DM02`-`§DM13`。
- 重写案件加载器的跨引用、可见性、隐藏真相隔离、法律公平性和静态可达性校验，并保持确定性诊断。
- 重建合成案件夹具；明确拒绝旧字段别名和案件包中的运行时 `CharacterState`。
- 将仓库命令入口统一为无需管理员权限的 `corepack pnpm`，并同步根 AGENTS 与链路文档。
- 将微信单端边界明确为禁止非微信目标、脚本、直接应用依赖和发布输出。

## 剩余风险

- uni-app 的上游 `@dcloudio/uni-components` 会传递安装 `@dcloudio/uni-h5`；仓库没有 H5 脚本、直接依赖、源目标或构建输出，边界脚本会继续阻止这些能力进入项目。
- 小程序当前只有编译壳，没有产品行为，因此没有 UI 行为测试；本次以 TypeScript 校验、微信生产构建和输出检查作为壳层门禁。
- 最终案件、登录持久化、调查规则、模型调用和生产 UI 仍由后续独立 OpenSpec change 承接。

## AGENTS 同步

本次已更新根 `AGENTS.md` 的工具链入口、验收流程、目录职责、完成清单和最近验收；链路 `00`、`01`、`06`、`08` 及其他命令引用也已同步。
