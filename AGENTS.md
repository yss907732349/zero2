# AI人物调查游戏

本仓库是 AI 人物调查游戏 Demo 的 V3 基础工程。当前产品方向是微信小程序单端、固定案件、规则掌权、服务端持久化状态、AI 只做受限人物演绎。案件事实必须提前创作和验证，规则引擎负责披露与状态更新，模型不得拥有事实权。

## 语言规则

- 面向代理阅读的项目文档默认使用中文编辑，包括根 `AGENTS.md`、链路文档、OpenSpec 说明、项目规范和任务记录。
- 对用户可见的计划、进展更新、依据说明、取舍说明、风险说明和最终总结默认使用中文。
- 不直接展开隐藏推理链；需要说明判断时，用中文给出简要依据、结论和可验证证据。
- 代码标识符、命令、路径、包名、协议字段、错误码和引用 ID 保持原文，不强行翻译。
- 引用英文上游文档或第三方错误信息时，可以保留原文，但项目自己的解释必须使用中文。

## 权威顺序

1. 产品宪法与设计理论：[docs/theory/AI人物调查游戏设计理论_第一卷_V1.4.md](docs/theory/AI人物调查游戏设计理论_第一卷_V1.4.md)，尤其是 `§CN01`。
2. Demo 实施合同：[docs/specs/AI人物调查游戏_Demo技术规格_V0.1.md](docs/specs/AI人物调查游戏_Demo技术规格_V0.1.md)。
3. 当前生效 OpenSpec change 在其声明范围内的要求。
4. [docs/agent-chains](docs/agent-chains) 下的链路文档。
5. 当前代码行为。

如果代码与已接受规则冲突，视为缺陷；不得把当前代码行为当作静默改写规则的理由。

平台范围采用已确认的微信单端决定：当前 OpenSpec 中的微信单端约束，明确取代早期技术规格里兼容 H5 的平台描述；不改变技术规格的其他领域合同。

## 当前范围

当前基础行为：

- 仅微信小程序客户端壳。
- 仅 Koa API 健康检查壳。
- V3 领域合同、不可变案件包加载、确定性 fixture 校验和工作区检查。
- 已锁定 `case:demo-v1`《只为你好》的原创内容蓝图、人物真相、法律闭环、首次进入软引导和案件包字段映射。
- 蓝图只存在于 `docs/case-design/demo-case-v1/`，尚未生成正式案件包或运行时行为。

明确不在当前范围：

- H5、抖音、Web 管理端、运行时案件生成、正式 Demo 案件包、登录、数据库适配器、调查行为、模型调用、NPC 语音、语音输入、广告、经济系统、排行榜、生产级 UI 和发布基础设施。

## 目录职责

- `apps/api`：Koa TypeScript API 壳和健康检查测试。
- `apps/miniapp`：只面向 `mp-weixin` 的 uni-app Vue 3 TypeScript Pinia 小程序壳。
- `packages/domain`：V3 运行时合同、派生类型、仓储接口和领域测试。
- `packages/case-schema`：案件包哈希、校验、不可变加载器和 CLI。
- `packages/test-fixtures`：合成有效/无效案件包 fixture。
- `cases`：未来可游玩的案件包；当前基础工程不得加入最终案件内容。
- `docs/case-design`：已审计、已人工确认的案件蓝图与字段交接；不等于可加载案件包。
- `docs/theory`：仓库内已接受理论源。
- `docs/specs`：仓库内已接受 Demo 技术规格。
- `docs/agent-chains`：一跳任务路由与链路所有权文档。
- `docs/acceptance`：OpenSpec change 验收结论、命令证据和剩余风险。
- `scripts`：工作区、卫生、发布内容和微信输出检查。
- `openspec`：change 提案、规格和任务清单。

## 快速开始

- 安装依赖：`corepack pnpm install`
- API 开发：`corepack pnpm dev:api`
- 微信开发：`corepack pnpm dev:wechat`
- 类型检查：`corepack pnpm typecheck`
- 测试：`corepack pnpm test`
- 案件校验：`corepack pnpm validate:cases`
- 工作区边界检查：`corepack pnpm check:boundaries`
- 编码与密钥卫生检查：`corepack pnpm check:hygiene`
- API 健康检查：`corepack pnpm health:api`
- 微信生产构建：`corepack pnpm build:wechat`
- 微信输出校验：`corepack pnpm verify:wechat-output`
- 发布内容守卫：`corepack pnpm check:release-content`
- 完整基础检查：`corepack pnpm check`

微信开发者工具导入目录是 `apps/miniapp/dist/build/mp-weixin`。

## 编码规则

- 运行时 schema 是静态类型的源头；TypeScript 类型必须从 schema 派生。
- 案件拥有的事实与真相图在加载后不可变。
- 玩家输入是待验证主张，不是真相。
- 模型输出不得直接修改状态。
- 共享包不得导入应用层模块。
- 已提交文本、源码、fixture 和配置使用 UTF-8 与 LF。
- 密钥只能通过环境变量引用；仓库只提交非密钥示例配置。

## 架构不变量

- 数据库和规则引擎拥有事实权；AI 永远不拥有事实权。
- 规则生成 `DisclosurePackage`；NPC Actor 只能看到该包。
- 法律闭环不得依赖隐藏人物真相节点。
- 未来每一次状态变化都必须成为有序领域事件。
- 玩家可见信息必须经过侦探视角映射，而不是暴露设计者上帝视角。
- `case:demo-v1` 的责任人、关键时间线、必要证据、深层节点和人物核心动机已由人工事实锁冻结；后续案件包不得静默改写。
- 首次进入引导只能由 `entryFactIds` 和当前 `availableLeadIds` 派生；建议问题、模型和 UI 不得获得额外事实权。

## 任务路由

| 任务 | 先读 | 前置 |
|---|---|---|
| 仓库、工具链、脚本、卫生规则 | `docs/agent-chains/00-repository-and-environment.md` | 无 |
| 领域 schema、案件加载器、fixture | `docs/agent-chains/01-domain-and-case-package.md` | `00` |
| Demo 案件蓝图与字段交接 | `docs/agent-chains/02-demo-case-authoring.md`、`docs/case-design/demo-case-v1/08-review-and-handoff.md` | `00`, `01` |
| 正式 Demo 案件包录入 | `docs/agent-chains/01-domain-and-case-package.md`、`docs/agent-chains/02-demo-case-authoring.md` | `00`, `01`, 已锁定蓝图；必须新建 `author-demo-case-package-v1` |
| 会话、持久化、事件 | `docs/agent-chains/03-session-persistence-events.md` | `00`, `01` |
| 调查规则 | `docs/agent-chains/04-investigation-rule-engine.md` | `01`, `03` |
| NPC 对话与模型边界 | `docs/agent-chains/05-npc-ai-boundary.md` | `01`, `03`, `04` |
| HTTP API | `docs/agent-chains/06-http-api-contracts.md` | 按需读取 `01`, `03`, `04`, `05` |
| 微信 UI | `docs/agent-chains/07-wechat-client-ui.md` | `01`, `06` |
| 测试、埋点、发布 | `docs/agent-chains/08-testing-telemetry-release.md` | 对应功能链路 |

## 变更流程

- 改变产品行为、合同、数据形状或权威边界时，使用 OpenSpec。
- 已接受资料没有明确规则，或某个决定会扩大当前范围时，使用 Decision Request。
- 每条规范性工程规则只能有一个链路文档作为权威所有者；其他文档引用该所有者，不重复定义不同口径。
- 新增领域字段时，同步更新 schema、类型、fixture、测试、文档和版本审查。
- 每次 OpenSpec change 验收完成时，必须在同一批次更新 `docs/acceptance/<change>.md`，并同步本文件的当前范围、命令、路由、完成清单和“最近验收”；没有内容变化也要在验收记录中明确说明。

## 完成清单

- 已读取并更新相关链路文档。
- 文档中声明为当前行为的命令已经成功运行。
- 测试或校验 fixture 覆盖了变更行为。
- 内容 change 已记录人工质量门和最终事实锁；工程 change 已提供对应测试或校验 fixture。
- 没有在 `cases/` 静默加入未验收正式案件包，也没有加入不支持的平台、模型、语音、登录、数据库、经济、排行榜或 Web 管理端行为。
- 剩余风险和延期能力记录在 OpenSpec 或所属链路文档中。
- 已按 `docs/agent-chains/08-testing-telemetry-release.md` 记录验收证据并更新根 `AGENTS.md`。

## 最近验收

| Change | 日期 | 结论 | 证据 |
|---|---|---|---|
| `design-demo-case-v1` | 2026-07-13 | 通过，已归档 | `docs/acceptance/design-demo-case-v1.md` |
| `establish-v3-wechat-foundation` | 2026-07-10 | 通过，已归档 | `docs/acceptance/establish-v3-wechat-foundation.md` |
