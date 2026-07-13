# 04 调查规则引擎

## 目的与范围

本链路负责未来确定性调查行为：披露资格、证据发现、矛盾处理、人物状态转移、结案检查和玩家主张归一化。

当前基础行为：只定义合同和校验前提。未来规则服务由后续 change 实现。

## 权威 ID

- 理论：`§GL01`-`§GL06`、`§HT01`、`§CL01`、`§CN01-L07`-`§CN01-L16`。
- 规格：`§FL02`-`§FL05`、`§ST01`-`§ST04`、`§CL01`-`§CL05`、`§VA01`-`§VA06`。
- OpenSpec 能力：`v3-domain-contracts`、`case-package-validation`。

## 关键路径

- 当前合同：`packages/domain/src`
- 当前校验：`packages/case-schema/src`
- 未来规则服务：必须由单独 change 引入。

## 数据流

1. 读取不可变案件聚合。
2. 读取玩家会话和已知事实。
3. 计算结构化 `ConditionGroup`。
4. 产出授权披露、证据发现、矛盾、状态转移或结案结果。
5. 持久化类型化领域事件。

## 权威边界

- 规则引擎拥有披露和状态更新权。
- AI/NPC Actor 只在披露后拥有措辞权。
- UI 只展示侦探视角产物。

## 合同与不变量

- 调查由知识状态驱动，不使用全局硬阶段。
- 法律闭环结构上独立于隐藏人物真相。
- 玩家主张在改变状态前必须归一化并通过规则校验。

## 禁止事项

- 不得执行临时自由文本条件。
- 不得为了方便把隐藏事实暴露给 UI 或模型。
- 不得自动替玩家完成最终推理。

## 命令

- `corepack pnpm --filter @ai-detective/domain test`
- `corepack pnpm --filter @ai-detective/case-schema test`
- `corepack pnpm validate:cases`

## 测试与检查

- 条件组 schema 测试。
- 法律公平性和可达性 fixture。
- 未来规则变更必须新增确定性状态转移测试。

## 完成标准

- 规则行为确定、可回放、由事件支撑。
- 结构校验和运行时规则行为保持分离。

## 同步要求

任何新增条件标签、发现规则或结案规则，都需要 schema 版本审查、fixture、测试和文档更新。
