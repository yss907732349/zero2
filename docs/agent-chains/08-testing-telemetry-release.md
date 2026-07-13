# 08 测试、埋点与发布

## 目的与范围

本链路负责基础工程验证、回归预期、埋点合同规划、发布内容守卫和完成证据。

当前基础行为：自动化类型检查、单元/集成测试、案件校验、工作区边界检查、卫生检查、API 健康检查、微信构建校验，以及针对 `testOnly` fixture 的发布内容守卫。未来真实埋点和发布基础设施由后续 change 添加。

## 权威 ID

- 理论：`§DV01`-`§DV04`、`§CN01-L18`、`§WF04`。
- 规格：`§TM01`-`§TM08`、`§TS01`-`§TS10`、`§MT01`-`§MT06`、`§GV01`-`§GV04`。
- OpenSpec 能力：四个基础能力全部相关。

## 关键路径

- `scripts`
- `packages/*/test`
- `apps/*/test`
- `packages/test-fixtures/cases`
- `openspec/changes/*/tasks.md`

## 验证流

1. 安装依赖。
2. 运行类型检查。
3. 运行测试。
4. 校验案件。
5. 运行边界与卫生检查。
6. 校验 API 健康。
7. 构建并校验微信输出。
8. 确认文档与当前脚本、路径一致。
9. 写入 `docs/acceptance/<change>.md`，同步更新根 `AGENTS.md` 的当前规则和最近验收。

## 权威边界

- 本链路拥有发布门禁和证据。
- 功能链路拥有行为相关测试。
- 埋点规划不授权当前基础工程采集生产数据。

## 合同与不变量

- 未来 AI 工作中每个被阻断的幻觉或注入样本都必须成为回归测试。
- 校验诊断必须保持稳定。
- `testOnly` 内容不得进入可游玩发布目录。

## 禁止事项

- 当前基础工程不采集真实埋点，也不部署发布。
- 不得绕过失败检查来归档 change。
- 验收记录不得只写“通过”；必须包含执行命令、关键结果、验收中修复的问题和剩余风险。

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

- 领域和 case-schema 测试。
- API 健康检查测试。
- 工作区和卫生脚本。
- 发布内容守卫。

## 完成标准

- 所有已文档化的基础命令通过。
- 对应验收记录和根 `AGENTS.md` 已在同一批次更新。
- 归档前记录剩余风险和后续 Decision Request。

## 同步要求

新增当前命令、门禁或发布规则时，同步更新本链路、根 `AGENTS.md` 和所属脚本/测试。
