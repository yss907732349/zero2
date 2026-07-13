# 02 Demo 案件创作

## 目的与范围

本链路负责固定 Demo 案件的创作意图、人物与关系、客观真相、知识口供、证据调查、深层人物节点、首次进入内容引导、原创性和人工事实锁。

当前行为：

- `docs/case-design/demo-case-v1/` 已形成并锁定 Demo 案件 V1 蓝图。
- 用户已于 `2026-07-13` 明确确认客观真相、强化版人物结构、法律闭环、深层节点和原创性结论。
- 当前只有内容蓝图，没有 `cases/` 正式案件包、`contentHash` 或可游玩运行时。
- 下一跳必须是独立 OpenSpec change `author-demo-case-package-v1`；工程录入不得静默改写蓝图事实。

## 权威 ID

- 理论：`§PD01`、`§RT01`、`§DM01`、`§CH01`–`§CH04`、`§CS01`–`§CS03`、`§CP01`–`§CP04`、`§WF01`–`§WF05`。
- 规格：`§SP01`–`§SP06`、`§DM01`–`§DM10`、`§TS01`–`§TS10`、`§MT01`–`§MT06`。
- OpenSpec 能力：`demo-case-reference-selection`、`demo-case-blueprint`、`case-package-validation`。
- 已锁定蓝图：`docs/case-design/demo-case-v1/02-creative-intent.md` 至 `08-review-and-handoff.md`。
- 字段交接权威：`docs/case-design/demo-case-v1/08-review-and-handoff.md` 的“V3 对象映射”。

## 关键路径

1. 已锁定创作意图：`02-creative-intent.md`。
2. 已锁定人物与关系：`03-character-bibles.md`、`04-relationship-network.md`。
3. 已锁定事实权：`05-objective-truth-and-timeline.md`。
4. 已锁定知识、口供与证据：`06-knowledge-claims-evidence.md`。
5. 已锁定调查、闭环、首次进入引导和隐藏节点：`07-investigation-closure-hidden-truth.md`。
6. 已完成反方审查与案件包映射：`08-review-and-handoff.md`。
7. 后续可游玩内容：`cases/<caseId>/<caseVersion>`，只能由 `author-demo-case-package-v1` 创建。
8. 案件 schema 与加载器：`packages/domain`、`packages/case-schema`。
9. 结构 fixture：`packages/test-fixtures/cases`。

## 当前事实锁

- 案件：`case:demo-v1`，工作标题《只为你好》。
- 死者：周衡。
- 法律主责：陆修远；他有意完成柜体危险准备、诱导链控制和掩盖并入狱。
- 隐藏执行：姜予安亲自修改并发送诱导消息。
- 法律结案：正确指认陆修远后进入 `legally_closed`，事件还原为 `95%`，允许继续调查。
- 深层节点：结案后从感情、离别、未来、自由、温和怀疑或责任话题推动姜予安进入人物窗口，再出示旧证物补足 `100%`。
- 法律隔离：隐藏节点不撤销陆修远责任，也不自动形成足以追诉姜予安的新证据。
- 原创隔离：`S5` 只贡献单一致死机制、多类证据交叉和遗漏恢复三个抽象问题，不贡献人物、场景、手法、证据组合、反转顺序或表达。

## 质量门

| 质量门 | 必须证明 | 权威文件 |
|---|---|---|
| 来源与原创性 | 旧库全量审计、参考选择、具体表达隔离 | `00`、`01`、`08` |
| 人物与关系 | 四人均有独立目标、关系债务和代价，不形成放射状工具人网络 | `03`、`04` |
| 客观真相 | 单一致死机制、唯一时间线、人物行动符合当时目标与知识 | `05` |
| 知识与口供 | 角色不越权知情，谎言动机、反证和松动条件预先创作 | `06` |
| 推理公平 | 法律事实主线可达、至少一组有效证据、错序和遗漏可恢复 | `07` |
| 首次进入引导 | 仅凭 `entryFactIds` 得到 2–3 条真实可用 Lead；至少一条人物和一条场景/证物；一条首步突破，其余两步内突破 | `07`、`08` |
| 隐藏节点 | 多种合理接近方式、失败反馈不泄密、结案后可重试且不垄断法律结案 | `07` |
| 安全与最终事实锁 | 内容尺度、原创性、字段可映射性和用户明确确认 | `08` |

任何 blocker 未关闭时不得写正式案件包。运行时试玩发现需要改变责任人、关键时间线、必要证据或人物核心动机时，必须退回本蓝图或提出 Decision Request。

## 首次进入内容合同

初始链固定为：

```text
entryFactIds = [fact:demo-v1-033]
  -> availableLeadIds = [
       lead:demo-v1-001,
       lead:demo-v1-027,
       lead:demo-v1-028
     ]
  -> GuidanceSnapshot(first_entry)
```

- L001 检查柜体，首个行动取得 E001 并确认自然事故解释不足。
- L027 询问林蔓发现过程，随后 L004 走廊记录在第二个建议行动前形成 X019。
- L028 询问姜予安周衡来意，随后 L010 材料包在第二个建议行动前形成 X002。
- 点击建议和语义等价自由输入必须走同一规则，不新增特殊命令。
- `actionSequence=0` 且未提交行动时恢复首屏；提交过行动后使用持久化调查状态和重新求值的 `availableLeadIds`。
- `GuidanceSnapshot` 只投影玩家已知可见事实和当前可用 Lead 的 `leadId/label/targetType/targetId`。

## `author-demo-case-package-v1` 交接规则

后续案件包 change 必须：

1. 逐项使用 `08-review-and-handoff.md` 的稳定 ID 和字段映射生成 V3 七文件案件包。
2. 使用 `CaseManifest.entryFactIds=[fact:demo-v1-033]`，并写入 L001/L027/L028 三条初始 Lead。
3. 展开所有范围和短写；不得把作者说明、审查标签或上帝视角文本写入玩家可见字段。
4. 保持 F012/F013/F024/F025/F036/F042/F043/F044/F045 为 `system`，保持隐藏事实不进入法律集合。
5. 保持 `characterTruthExcludedFromLegalPass=true` 与 `postClosureInvestigationAllowed=true`。
6. 为初始 Lead 增加可达性、类型覆盖、来源可见性、目标真实性和隐藏隔离校验。
7. 增加 `no-initial-lead`、`initial-leads-no-character`、`initial-lead-hidden-source`、`initial-lead-missing-target`、`guidance-hidden-leak` 等反例 fixture。
8. `Fact.contradicts` 只写入 `07` 的 `TruthGraph.alternativeHypotheses` 声明的 8 个运行时假设；`05` 的其余 30 个 `hypothesis:` 仅为创作审阅标签，必须过滤且不得形成悬空引用。
9. F041 使用 `source=inferred`；C015/F040 可按自身条件披露，但 F041 只能在有效证据集合、基础法律事实与 F040 共同成立后由规则生成，不得预授予以循环满足结案条件。
10. 把 `phase=post-closure` 与 `defense=*` 作为派生谓词交给调查规则确定性求值，不得在案件包中增加同名字面权威字段；现有合同不能表达时必须提出 Decision Request。
11. 校准柜体尺寸、负载和固定参数，但不得改变正常安全、预先解除、上层负载和普通取件触发四项事实。
12. 只允许润色口供、证物名、提示和结局文案；任何真相变化必须退回蓝图。
13. 计算真实 `contentHash`，通过案件加载器、全部检查和独立内容复测后才可声明可加载。

## 所有权边界

| 事项 | 所有者 | 本链路提供 |
|---|---|---|
| 案件包对象、引用和静态校验 | `01-domain-and-case-package` 与 `author-demo-case-package-v1` | 锁定 ID、字段映射、正反例要求 |
| `availableLeadIds` 求值、`actionSequence`、无结果和恢复 | `04-investigation-rule-engine` 后续 change | 首次/恢复内容语义和预期结果 |
| NPC 口供授权与自由措辞归一化 | `05-npc-ai-boundary` 后续 change | 固定 Claim、Topic、Intent 和等价性边界 |
| `GuidanceSnapshot` HTTP 投影 | `06-http-api-contracts` 后续 change | 最小字段与禁止泄漏项 |
| 微信简报、建议行动和自由输入展示 | `07-wechat-client-ui` 后续 change | 三条首屏标签和交互语义 |
| 运行时对抗、计时与发布验收 | `08-testing-telemetry-release` | 内容级对抗矩阵和剩余 warning |

模型永远不能拥有事实权。建议问题、引导快照和 UI 只降低操作门槛，不能创造 Fact、Claim、Evidence、Lead 或正确答案。

## 禁止事项

- 不得复制或改写旧案件正文。
- 不得在案件包录入时更换死者、责任人、执行者、致死机制、最低证据或隐藏节点。
- 不得把模糊末句快照升级为单证定案，也不得从主线隐藏玩家必得证物。
- 不得添加 `hasSeenOnboarding` 等新权威字段或硬阶段。
- 不得让 `GuidanceSnapshot` 返回锁定 Lead、内部条件、系统事实、人物精确状态、隐藏节点或真相图。
- 未经新的 OpenSpec 不得加入登录、数据库、模型、语音、H5、抖音、Web 管理端或正式 UI。

## 命令

- `corepack pnpm validate:cases`
- `corepack pnpm test`
- `corepack pnpm check:release-content`
- `corepack pnpm check`

## 完成标准

- 蓝图事实锁和字段映射保持不变。
- 正式案件包通过 schema、引用、权威、法律公平、可达性和首次进入 Lead 校验。
- 正反 fixture 覆盖初始引导、隐藏隔离和法律闭环。
- 内容复测确认人物、推理、隐藏节点、原创性和安全边界没有因工程录入漂移。
- 测试 fixture 持续禁止进入生产目录，正式内容未通过验收不得发布。

## 同步要求

`author-demo-case-package-v1` 验收时必须同步本链路、`08-testing-telemetry-release`、根 `AGENTS.md` 和对应验收记录。后续规则、API 或微信 UI change 若改变首次进入行为，也必须回链引用本文件，不得复制一份不同口径。
