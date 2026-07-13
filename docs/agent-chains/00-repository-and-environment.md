# 00 仓库与环境

## 目的与范围

本链路负责仓库结构、包管理器、TypeScript 基线、根脚本、工作区边界、编码规则、密钥卫生和文档命令准确性。

当前基础行为：初始化并验证 monorepo。未来新增基础设施时，必须由所属链路和已接受 OpenSpec change 承接。

## 权威 ID

- 理论：`§CN01`、`§DV01`、`§DV04`、`§ED00`。
- 规格：`§DOC01`-`§DOC04`、`§SP01`-`§SP06`、`§AR01`-`§AR04`、`§DV01`-`§DV04`、`§GV01`-`§GV04`。
- OpenSpec 能力：`agent-guidance-routing`、`wechat-only-workspace`。

## 关键路径

- `AGENTS.md`
- `package.json`、`pnpm-workspace.yaml`、`pnpm-lock.yaml`
- `tsconfig.base.json`
- `.gitignore`、`.editorconfig`、`.gitattributes`、`.npmrc`、`.node-version`、`.env.example`
- `apps/api`、`apps/miniapp`、`packages/domain`、`packages/case-schema`、`packages/test-fixtures`、`cases`、`docs`、`scripts`

## 工作流

1. 先读 `AGENTS.md`。
2. 通过根路由一跳进入所属链路文档。
3. 只运行或更新真实存在的根脚本。
4. 完成变更前，对齐文档与已实现路径。

## 权威边界

- 本链路拥有工作区级规则和当前命令名称。
- 功能链路拥有各自领域行为。
- 不得为了未来服务创建空占位包。
- 命令统一通过仓库固定的 `corepack pnpm` 入口执行；不要求开发者拥有向系统 Node 目录写入 shim 的管理员权限。

## 禁止事项

- 不得加入 H5、抖音、Web 管理端或其他客户端目标、根脚本和直接应用依赖。uni-app 上游传递依赖不得被用于暴露、构建或发布非微信目标。
- 不得提交凭据、机器本地可执行路径、生成的依赖目录或构建输出。
- 根命令只有在真实存在并已验证后，才能写入文档。

## 命令

- `corepack pnpm install`
- `corepack pnpm typecheck`
- `corepack pnpm test`
- `corepack pnpm validate:cases`
- `corepack pnpm check:boundaries`
- `corepack pnpm check:hygiene`
- `corepack pnpm health:api`
- `corepack pnpm build:wechat`
- `corepack pnpm verify:wechat-output`
- `corepack pnpm check:release-content`
- `corepack pnpm check`

## 测试与检查

- `scripts/check-workspace-boundaries.ts`
- `scripts/check-hygiene.ts`
- `scripts/verify-wechat-output.ts`
- 根命令 `corepack pnpm check`

## 完成标准

- 仓库脚本可以从根目录运行。
- 共享包不能依赖应用层。
- 不支持的平台或产品目标会被拒绝。
- 文档只记录已经实现的当前命令。

## 同步要求

根脚本、工作区路径、Node/pnpm 版本或卫生规则变化时，同步更新 `AGENTS.md`、本链路和所属 package scripts。
