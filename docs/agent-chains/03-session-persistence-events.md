# 03 会话、持久化与事件

## 目的与范围

本链路负责玩家会话合同、事件序列、仓储接口、持久化权威和未来适配器边界。

当前基础行为：只定义接口和事件形状。未来登录、数据库存储、会话变更、迁移和事件回放由后续 change 实现。

## 权威 ID

- 理论：`§RT02`、`§GL02`、`§GL06`、`§CN01-L11`。
- 规格：`§DM11`-`§DM13`、`§ST01`-`§ST04`、`§PS01`-`§PS06`。
- OpenSpec 能力：`v3-domain-contracts`。

## 关键路径

- `packages/domain/src/session.ts`
- `packages/domain/src/events.ts`
- `packages/domain/src/repositories.ts`
- 未来适配器：属于应用基础设施，不属于共享领域包。

## 数据流

1. 未来规则服务接收已验证案件聚合和当前会话。
2. 服务发出带单调序列号的类型化领域事件。
3. 持久化适配器通过领域接口存储会话快照和事件。
4. 模型回复未经规则校验不得成为权威事件。

## 权威边界

- 领域层拥有仓储合同。
- API/应用基础设施拥有适配器。
- 数据库客户端不得泄漏进 `packages/domain` 或 `packages/case-schema`。

## 合同与不变量

- `PlayerSession` 记录玩家已知状态，不记录隐藏真相。
- `DomainEvent` 包含稳定事件 ID、会话 ID、序列、类型化 payload、原因和时间戳。
- 同一会话内事件序列必须单调递增。

## 禁止事项

- 当前基础工程不实现数据库适配器。
- 不把模型会话 transcript 当作持久化游戏状态。
- 没有类型化事件合同，不得实现状态变更。

## 命令

- `corepack pnpm --filter @ai-detective/domain test`
- `corepack pnpm typecheck`

## 测试与检查

- 领域事件 schema 测试。
- 编译期仓储合同 fixture。

## 完成标准

- 未来持久化变更通过接口实现，不改变领域权威。
- 每个状态变更行为都有事件和回归测试。

## 同步要求

变更会话或事件合同时，必须同步更新 schema、类型、fixture、测试、API 文档和本链路。
