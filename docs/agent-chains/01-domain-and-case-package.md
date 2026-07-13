# 01 领域与案件包

## 目的与范围

本链路负责 V3 领域词汇、运行时 schema、派生 TypeScript 类型、不可变案件聚合、条件表达式、案件包布局、哈希、校验、加载器和 fixture。

当前基础行为：定义合同并提供确定性校验。未来的调查状态变更、最终案件内容、评分和持久化适配器由后续 change 负责。

## 权威 ID

- 理论：`§CN01-L06`-`§CN01-L15`、`§DO01`、`§CP01`-`§CP04`、`§GL01`-`§GL06`、`§HT01`、`§CL01`。
- 规格：`§DM01`-`§DM13`、`§VA01`-`§VA06`、`§CL01`-`§CL05`、Appendix A。
- OpenSpec 能力：`v3-domain-contracts`、`case-package-validation`。

## 关键路径

- `packages/domain/src`
- `packages/case-schema/src`
- `packages/test-fixtures/cases`
- `cases`
- `docs/theory/AI人物调查游戏设计理论_第一卷_V1.4.md`
- `docs/specs/AI人物调查游戏_Demo技术规格_V0.1.md`

## 数据流

1. 原始案件 JSON 先通过运行时 schema 解析。
2. 检查支持的 schema 版本和 manifest 文件清单。
3. 排除 `contentHash` 后计算规范化哈希。
4. 校验 ID、命名空间、文件声明、引用、可见性、权威、法律公平性和可达性。
5. 只有没有 blocker 的案件包才能成为不可变聚合。

## 权威边界

- `packages/domain` 拥有对象合同和仓储接口。
- `packages/case-schema` 拥有案件包加载和校验。
- `packages/test-fixtures` 拥有合成校验样例。
- 应用只消费已验证合同，不定义事实权威。

## 合同与不变量

- 运行时 schema 是权威；TypeScript 类型从 schema 派生。
- 核心对象字段名遵循技术规格 `§DM02`-`§DM13`；新增权限、来源和稳定 ID 元数据不得替换规范字段。
- 稳定 ID 不得从展示名称推断。
- 案件拥有的真相加载后不可变。
- `ConditionGroup` 必须版本化、标签化；拒绝可执行字符串和未知标签。
- 诊断必须稳定、有序、可行动，且不得自动修复内容。

## 禁止事项

- 校验过程中不得调用模型或修复内容。
- 案件包内不得包含玩家会话状态变更。
- 法律闭环不得依赖隐藏人物真相。
- 当前基础工程不得包含最终 Demo 案件内容。

## 命令

- `corepack pnpm --filter @ai-detective/domain test`
- `corepack pnpm --filter @ai-detective/case-schema test`
- `corepack pnpm validate:cases`

## 测试与检查

- 领域 schema/单元测试。
- 案件哈希和加载器测试。
- 合成有效 fixture 必须通过。
- 无效 fixture 必须以预期诊断码和对象路径失败。
- 发布内容守卫拒绝 `testOnly` 案件包。

## 完成标准

- Schema、派生类型、fixture 和文档保持同步。
- 任何 blocker 存在时，加载器不返回聚合。
- 可达性保持为保守结构检查，不等同于内容质量判断。

## 同步要求

变更案件字段、条件标签、诊断码或 schema 版本时，必须同步更新 schema、类型、fixture、测试、规格/OpenSpec 和文档。
