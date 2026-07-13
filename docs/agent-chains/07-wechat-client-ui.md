# 07 微信客户端 UI

## 目的与范围

本链路负责微信小程序壳、未来玩家可见 UI、侦探视角、构建输出和受支持客户端目标。

当前基础行为：最小非产品化 uni-app Vue 3 TypeScript Pinia 壳，只支持 `mp-weixin`。未来真实 UI 和流程必须通过已接受 OpenSpec change 添加。

## 权威 ID

- 理论：`§UX01`-`§UX04`、`§GL04`、`§CN01-L12`。
- 规格：`§UX01`-`§UX09`、`§AP01`-`§AP12`、`§NF01`-`§NF07`。
- OpenSpec 能力：`wechat-only-workspace`。

## 关键路径

- `apps/miniapp/src`
- `apps/miniapp/dist/build/mp-weixin`
- `scripts/verify-wechat-output.ts`

## UI 流

1. 当前壳渲染中性占位页面。
2. 未来 UI 消费 API DTO，而不是原始案件真相。
3. 玩家可见信息保持在侦探视角内。

## 权威边界

- UI 只展示已授权信息。
- API/规则拥有披露和状态更新权。
- 小程序不得为了方便携带隐藏真相数据。

## 合同与不变量

- 只支持 `mp-weixin`。
- 微信开发者工具导入构建输出：`apps/miniapp/dist/build/mp-weixin`。
- UI 不应暴露隐藏计数、精确信任值或内部触发阈值。

## 禁止事项

- 不得加入 H5、抖音、Web 管理端、生产调查 UI、语音输入、NPC 语音、广告、经济系统或排行榜。
- 客户端不得持有最终真相图。

## 命令

- `corepack pnpm dev:wechat`
- `corepack pnpm build:wechat`
- `corepack pnpm verify:wechat-output`

## 测试与检查

- 类型检查。
- 微信输出校验。
- 工作区边界检查拒绝不支持目标。

## 完成标准

- 微信壳可独立构建。
- 输出目录不包含不支持的平台 manifest 或目标。

## 同步要求

路由、DTO 或 UI 流变化时，同步更新本链路和所属 API/领域链路。
