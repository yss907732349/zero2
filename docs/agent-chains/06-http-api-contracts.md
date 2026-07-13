# 06 HTTP API 合同

## 目的与范围

本链路负责 HTTP API 壳、未来路由 DTO、错误合同、健康检查行为和应用/领域边界映射。

当前基础行为：Koa TypeScript API 提供健康检查端点，不需要数据库、Redis、案件包、模型 key 或外部网络服务。未来游戏路由必须通过已接受 OpenSpec change 添加。

## 权威 ID

- 理论：`§CN01-L07`-`§CN01-L12`、`§UX04`。
- 规格：`§AP01`-`§AP12`、`§PS01`-`§PS06`、`§NF01`-`§NF07`。
- OpenSpec 能力：`wechat-only-workspace`。

## 关键路径

- `apps/api/src`
- `apps/api/test`
- 未来 API DTO 映射靠近 API 应用代码。

## 调用流

1. API 接收 HTTP 请求。
2. 请求数据在边界处解析。
3. 应用服务调用领域/规则接口。
4. 响应只暴露已授权 DTO。

## 权威边界

- API 不定义领域真相。
- 领域包不导入 Koa 或应用代码。
- 基础设施适配器留在共享领域合同之外。

## 合同与不变量

- `/health` 不依赖外部服务。
- 新增路由时，错误使用稳定机器可读代码。
- 未来玩家可见 DTO 必须过滤 `visibility: "system"` 的真相。

## 禁止事项

- 当前基础工程不包含登录、数据库、Redis、模型调用、最终案件加载或调查路由。
- API 路由不得绕过校验或披露规则。

## 命令

- `corepack pnpm dev:api`
- `corepack pnpm --filter @ai-detective/api build`
- `corepack pnpm --filter @ai-detective/api test`
- `corepack pnpm health:api`

## 测试与检查

- 健康检查端点测试。
- 使用默认/示例非密钥配置的启动测试。
- 未来路由测试必须覆盖授权和 DTO 过滤。

## 完成标准

- API 只用示例/默认配置即可启动。
- 健康检查端点在无外部服务时仍可用。

## 同步要求

新增或变更 HTTP 合同时，必须同步 DTO/schema 测试、API 文档、本链路和相关领域/规则链路。
