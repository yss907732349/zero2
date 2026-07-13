# Demo 案件 V1 调查闭环与隐藏真相

| 字段 | 值 |
|---|---|
| 文档版本 | `1.0.0-locked` |
| 状态 | `推理公平门、首次进入引导与隐藏节点已通过最终事实锁` |
| 来源 | `05-objective-truth-and-timeline.md`、`06-knowledge-claims-evidence.md`；已确认的强化版陆修远与第三版人物结构；OpenSpec change `design-demo-case-v1`；用户确认补入的首次进入引导合同 |
| 审核人 | `Codex 内容审查；用户最终确认` |
| 审核状态 | `通过；6.2–7.7 与首次进入内容合同已锁定，运行时校验待后续 change` |
| 创建日期 | `2026-07-10` |
| 最近更新 | `2026-07-13` |

## 设计判定

本案把“法律责任”和“最后执行”明确拆开：

- `truth-graph:demo-v1` 的 `culpritId` 锁定 `character:demo-v1-02` 陆修远，表示玩家在主线中能够依法指认的主要责任人。
- 主线证明陆修远有意解除柜体安全、组织上层负载、控制诱导设备会话、制造受害人触发条件并掩盖现场。法律通过不要求证明发送瞬间由谁持机。
- 陆修远的“我独自发送”属于几乎全部真实的替罪口供。其错误部分不进入法律必要事实，也不影响其对死亡承担主要责任。
- `character:demo-v1-01` 姜予安亲自改写并发送诱导消息，是最后故意执行者；该事实只由结案后的 `hidden-truth:demo-v1-final-veto` 揭示。
- 正确指认陆修远后，`PlayerSession.status` 进入 `legally_closed`，陆修远入狱，事件还原固定显示 `95%`，但调查继续开放。
- 隐藏节点补足最后 `5%`，不撤销陆修远的判决，也不自动形成足以追诉姜予安的新证据。结局保持法律成立、事实未尽和情感意难平同时存在。

## 条件与状态记法

| 简写 | 对应 `condition.v1` |
|---|---|
| `K(factId)` | `kind=knowledge` |
| `E(evidenceId)` | `kind=evidence` |
| `S(characterId,key=value)` | `kind=characterState` |
| `T(topicId)` | `kind=topic` |
| `I(intentId)` | `kind=normalizedIntent` |
| `ALL[...]` / `ANY[...]` | 递归 `ConditionGroup` 的 `op=all` / `op=any` |

角色状态是规则引擎的派生带宽，不是玩家可见数值。界面只能显示定性观察，例如“她把回答缩短了”“她第一次纠正了陆修远口供中的措辞”，不得显示情绪点、缺少条件数或秘密数量。

`phase=post-closure` 与 `defense=contained|shaken|collapsed` 是内容层的派生语义谓词，不是 `CharacterState` 或 `PlayerSession` 的新增字面字段。后续调查规则 change 必须把 `PlayerSession.status`、有序领域事件和既有角色状态确定性映射到这些谓词；若现有合同无法表达，必须提出 Decision Request，不得在案件 JSON 中临时增加权威字段。

## 首次进入引导合同

### 入口状态与首屏投影

正式案件包的 `CaseManifest.entryFactIds` 必须映射为：

```text
["fact:demo-v1-033"]
```

新会话以 `knownFactIds=[fact:demo-v1-033]`、空口供、空证物和 `actionSequence=0` 开始。规则引擎只用入口知识求值 Lead；首屏不得依赖人物状态、当前话题、规范化意图或模型补充。`InvestigationLead.status` 只保存作者声明的初始状态，运行时 `availableLeadIds` 必须由条件与会话重新计算，不回写不可变案件包。

玩家可见案件简报直接投影公开入口事实，不新增另一份可能漂移的真相文本：

> 预展夜，林蔓听到撞击后进入设备间，发现周衡被倾倒柜体压住。姜予安、陆修远、唐栀和林蔓共同呼叫急救，周衡经抢救无效死亡。

首屏只展示以下三条可执行方向，不显示 Lead ID、条件或“推荐优先级”：

| 首屏方向 | 对应 Lead | 类型 | 玩家立刻知道什么 |
|---|---|---|---|
| 检查设备间：柜体为什么会倾倒？ | `lead:demo-v1-001` | 场景/证物 | 可以先判断自然事故解释是否成立 |
| 询问林蔓：你如何发现周衡和现场？ | `lead:demo-v1-027` | 人物问题 | 林蔓是最先进入设备间的人 |
| 询问姜予安：周衡为什么在预展夜来这里？ | `lead:demo-v1-028` | 人物问题 | 周衡为何出现在工作室仍待确认 |

三条 Lead 的 `label` 就是后续 UI 可点击的建议行动，不新增 `suggestedPrompt`、`guidancePriority` 或教程状态字段。玩家也可以不用卡片，直接自由输入语义等价的问题；Input Interpreter 仍按正常话题与意图归一化，建议文案不拥有额外事实权。

### 首次反馈与两步突破保障

| 起始选择 | 规范化落点 | 首次最小反馈 | 后续方向 | 突破上限 |
|---|---|---|---|---|
| 检查柜体倾倒现场 | `evidence:demo-v1-001` | 固定孔位、防倾倒机构、负载和柜脚留下人为异常，写入证物与其授权事实 | 核验死因、时间锚、验收、旧件、走廊与手机方向 | 首个行动形成“自然事故解释不足”的有效突破 |
| 询问林蔓发现过程 | `topic:demo-v1-discovery` → `claim:demo-v1-025` | 她声称大家一起进入，否认自己先发现或接触现场；口供入卷但不自动判假 | 解锁 `lead:demo-v1-004`，调取走廊序列后形成 `contradiction:demo-v1-019` | 第二个建议行动前形成矛盾突破 |
| 询问姜予安周衡来意 | `topic:demo-v1-return-package` → `claim:demo-v1-002` | 她把冲突描述为普通合同争执，否认材料威胁；口供入卷但不自动判假 | 解锁 `lead:demo-v1-010`，取得材料包后形成 `contradiction:demo-v1-002` | 第二个建议行动前形成矛盾突破 |

玩家采用“撞击前后你在哪里”“谁最先进入设备间”等同义问法时，与林蔓方向等价；采用“周衡为什么来”“他带了什么材料”“你们谈了什么合同”等同义问法时，与姜予安方向等价。规则比较规范化话题、授权口供和事件结果，不比较玩家是否逐字点击模板。

### 无结果、退出恢复与“当前可做什么”

| 情形 | 规则结果 | 玩家可见方向 |
|---|---|---|
| 首次输入完全无关 | 使用 `off_topic_redirect` 或与人物一致的回转，不增加事实、口供、证物或人物状态 | 三条入口方向保持可用；提示可从现场、发现过程或周衡来意开始 |
| 重复已经完整回答的问题 | 返回信息重复的世界内原因，不把换词重复计为突破 | 保留尚未解决的当前 Lead，不伪造新线索 |
| 尚未满足深层条件 | 只显示回避、迟疑或暂不可验证，不显示缺少的证物、状态值或正确句式 | 给出当前 `availableLeadIds`，不泄露锁定 Lead |
| 未提交任何玩家行动就退出 | 会话仍为 `actionSequence=0` | 恢复时重新显示入口事实和三条起始方向 |
| 已提交过玩家行动后退出 | 保存当前知识、证物、口供、矛盾、方向和 sequence | 恢复时显示调查摘要与当前方向，不要求重做入口行动 |

后续 API 的只读引导投影只能返回玩家已知入口事实和当前 `availableLeadIds` 的 `leadId/label/targetType/targetId`，不得下发 `unlockConditions`、锁定 Lead、系统事实、隐藏节点、真相图或人物精确数值。“我现在能做什么”始终复用这份投影；它只帮助定位合法行动，不替玩家得出结论。

当前 `case-schema` 的可达性校验尚未遍历 `InvestigationLead`。后续 `author-demo-case-package-v1` 或规则引擎 change 必须增加初始 Lead 可达性、玩家可见来源、真实目标和隐藏信息隔离的自动校验及反例 fixture；在这些校验落地前，本节只代表已经锁定的内容合同，不声称运行时功能已实现。

## 矛盾图

所有条目的初始 `playerAcknowledged=false`。`detectedBySystem=true` 只表示系统可以在双方材料都已获得后标记“存在字面冲突”，不代表系统替玩家完成因果解释。`detectedBySystem=false` 的条目必须由玩家主动确认解释。

| Contradiction ID | `leftRefId` | `rightRefId` | `explanationFactIds` | 系统检测 | 可见性 | 玩家需要完成的解释 |
|---|---|---|---|---|---|---|
| `contradiction:demo-v1-001` | `claim:demo-v1-001` | `evidence:demo-v1-011` | `fact:demo-v1-020` | 是 | `discoverable` | 姜予安已经签署撤权，而非仍未决定 |
| `contradiction:demo-v1-002` | `claim:demo-v1-002` | `evidence:demo-v1-010` | `fact:demo-v1-006`、`fact:demo-v1-011` | 是 | `discoverable` | 周衡的材料和公开威胁不只是合同争执 |
| `contradiction:demo-v1-003` | `claim:demo-v1-005` | `evidence:demo-v1-018` | `fact:demo-v1-008` | 是 | `discoverable` | 姜、唐双方的断联认知都被陆修远改写过 |
| `contradiction:demo-v1-004` | `claim:demo-v1-009` | `evidence:demo-v1-001` | `fact:demo-v1-009`、`fact:demo-v1-017` | 否 | `discoverable` | 现场异常属于人为解除安全，不是旧墙自然失效 |
| `contradiction:demo-v1-005` | `claim:demo-v1-009` | `evidence:demo-v1-005` | `fact:demo-v1-010` | 是 | `discoverable` | 三日前验收正常，安装错误不能解释案发日变化 |
| `contradiction:demo-v1-006` | `claim:demo-v1-009` | `evidence:demo-v1-006` | `fact:demo-v1-034` | 否 | `discoverable` | 柜后旧件是事后放置的错误解释 |
| `contradiction:demo-v1-007` | `claim:demo-v1-010` | `evidence:demo-v1-004` | `fact:demo-v1-017`、`fact:demo-v1-019` | 是 | `discoverable` | 陆修远存在安全确认后的唯一独处窗口 |
| `contradiction:demo-v1-008` | `claim:demo-v1-010` | `evidence:demo-v1-007` | `fact:demo-v1-035` | 是 | `discoverable` | 维护照片由陆修远设备在案后删除 |
| `contradiction:demo-v1-009` | `claim:demo-v1-012` | `evidence:demo-v1-001` | `fact:demo-v1-017`、`fact:demo-v1-031` | 否 | `discoverable` | “只想拖延签约”不能解释致死条件的精确准备 |
| `contradiction:demo-v1-010` | `claim:demo-v1-012` | `evidence:demo-v1-007` | `fact:demo-v1-035` | 是 | `discoverable` | 与事故无关的人没有理由在急救后删除验收记录 |
| `contradiction:demo-v1-011` | `claim:demo-v1-013` | `evidence:demo-v1-011` | `fact:demo-v1-002`、`fact:demo-v1-020` | 是 | `discoverable` | 旧授权可撤回，不能覆盖本人新签署的决定 |
| `contradiction:demo-v1-012` | `claim:demo-v1-014` | `evidence:demo-v1-021` | `fact:demo-v1-047` | 否 | `discoverable` | 截留机会、预写回复和可控救场属于同一控制模式 |
| `contradiction:demo-v1-013` | `claim:demo-v1-019` | `evidence:demo-v1-015` | `fact:demo-v1-015`、`fact:demo-v1-037` | 是 | `discoverable` | 唐栀提前进入并复制文件，但位置不在设备间 |
| `contradiction:demo-v1-014` | `claim:demo-v1-020` | `evidence:demo-v1-018` | `fact:demo-v1-008`、`fact:demo-v1-055` | 否 | `discoverable` | 她的“尊重”建立在被伪造的断联认知上 |
| `contradiction:demo-v1-015` | `claim:demo-v1-021` | `evidence:demo-v1-018` | `fact:demo-v1-008` | 是 | `discoverable` | 唐栀只同意三个月隔离，未授权十八个月控制 |
| `contradiction:demo-v1-016` | `claim:demo-v1-023` | `evidence:demo-v1-009` | `fact:demo-v1-018` | 是 | `discoverable` | 林蔓确实按陆修远指令搬过上层重物 |
| `contradiction:demo-v1-017` | `claim:demo-v1-023` | `evidence:demo-v1-019` | `fact:demo-v1-005`、`fact:demo-v1-056` | 否 | `discoverable` | 她承担过创作劳动，也因被取代恐惧而隐瞒 |
| `contradiction:demo-v1-018` | `claim:demo-v1-024` | `evidence:demo-v1-016` | `fact:demo-v1-023`、`fact:demo-v1-038` | 是 | `discoverable` | 林蔓向周衡泄露材料，但内容不含致死安排 |
| `contradiction:demo-v1-019` | `claim:demo-v1-025` | `evidence:demo-v1-004` | `fact:demo-v1-033`、`fact:demo-v1-038` | 是 | `discoverable` | 林蔓先发现现场，仍不等于她制造了事故 |
| `contradiction:demo-v1-020` | `claim:demo-v1-015` | `claim:demo-v1-008` | `fact:demo-v1-025`、`fact:demo-v1-042`、`fact:demo-v1-044` | 否 | `system` | 隐藏节点后才确认“没有第二人参与”是替罪部分 |
| `contradiction:demo-v1-021` | `claim:demo-v1-003` | `claim:demo-v1-008` | `fact:demo-v1-025`、`fact:demo-v1-042`、`fact:demo-v1-044` | 否 | `system` | 隐藏节点后才确认姜予安的否认不完整 |

`evidence:demo-v1-ambiguous-last-edit` 不与 `claim:demo-v1-003` 建立主线矛盾。它只支持 `fact:demo-v1-027`：措辞被改过，但措辞既符合姜予安习惯，也在陆修远的模仿范围内。任何主线系统提示都不得把它解释成“姜予安发送”。

## 调查方向图

`sourceIds` 说明玩家为什么会自然想到下一步，`target` 对应 `targetType/targetId`。表内状态是案件包初始值，运行时由有序领域事件更新，不回写案件包。

| Lead ID | 标签 | `sourceIds` | 目标 | `unlockConditions` | 初始状态 | 自然理由 |
|---|---|---|---|---|---|---|
| `lead:demo-v1-001` | 检查设备间：柜体为什么会倾倒？ | `fact:demo-v1-033` | `evidence / evidence:demo-v1-001` | `K(fact:demo-v1-033)` | `available` | 先判断事故还是人为危险 |
| `lead:demo-v1-002` | 核验唯一死因 | `evidence:demo-v1-001` | `evidence / evidence:demo-v1-002` | `E(evidence:demo-v1-001)` | `locked` | 柜体异常必须与实际死亡因果对齐 |
| `lead:demo-v1-003` | 回看安全确认 | `evidence:demo-v1-001` | `evidence / evidence:demo-v1-003` | `ANY[E(evidence:demo-v1-001),T(topic:demo-v1-timeline)]` | `locked` | 需要找到安全状态最后正常的时间锚 |
| `lead:demo-v1-004` | 调取内走廊序列 | `fact:demo-v1-033` | `evidence / evidence:demo-v1-004` | `ANY[E(evidence:demo-v1-001),T(topic:demo-v1-discovery)]` | `locked` | 现场异常或发现人口供使出入顺序成为可核验方向 |
| `lead:demo-v1-005` | 核对安装验收 | `evidence:demo-v1-001`、`evidence:demo-v1-003` | `evidence / evidence:demo-v1-005` | `ANY[E(evidence:demo-v1-001),E(evidence:demo-v1-003)]` | `locked` | 排除从安装起就存在的自然缺陷 |
| `lead:demo-v1-006` | 辨认柜后旧件 | `evidence:demo-v1-001` | `evidence / evidence:demo-v1-006` | `E(evidence:demo-v1-001)` | `locked` | 现场“旧墙拉脱”解释留下了不匹配物 |
| `lead:demo-v1-007` | 恢复维护相册 | `evidence:demo-v1-005`、`evidence:demo-v1-006` | `evidence / evidence:demo-v1-007` | `ANY[E(evidence:demo-v1-005),E(evidence:demo-v1-006)]` | `locked` | 验收原图为何消失需要查明 |
| `lead:demo-v1-008` | 检查维修包 | `evidence:demo-v1-001`、`evidence:demo-v1-004` | `evidence / evidence:demo-v1-008` | `ALL[E(evidence:demo-v1-001),E(evidence:demo-v1-004)]` | `locked` | 将人为异常与独处窗口连接 |
| `lead:demo-v1-009` | 追查上层装载 | `evidence:demo-v1-004`、`claim:demo-v1-023` | `evidence / evidence:demo-v1-009` | `ANY[E(evidence:demo-v1-004),T(topic:demo-v1-backstage-work)]` | `locked` | 解除安全之后谁改变了负载 |
| `lead:demo-v1-010` | 查明材料压力 | `fact:demo-v1-033` | `evidence / evidence:demo-v1-010` | `ANY[T(topic:demo-v1-return-package),T(topic:demo-v1-direct-contract)]` | `locked` | 对来意或合同的口供使材料包成为可核验方向 |
| `lead:demo-v1-011` | 核对撤权与合作 | `evidence:demo-v1-010`、`claim:demo-v1-001` | `evidence / evidence:demo-v1-011` | `ANY[E(evidence:demo-v1-010),T(topic:demo-v1-direct-contract)]` | `locked` | 材料包涉及的代理权变化可由原件验证 |
| `lead:demo-v1-012` | 检查周衡手机 | `fact:demo-v1-033` | `evidence / evidence:demo-v1-012` | `ANY[E(evidence:demo-v1-001),T(topic:demo-v1-lure-message),I(intent:inspect-victim-belongings)]` | `locked` | 现场异常或对最后行动的追问使收件信息成为可核验方向 |
| `lead:demo-v1-013` | 追踪发送设备会话 | `evidence:demo-v1-012` | `evidence / evidence:demo-v1-013` | `E(evidence:demo-v1-012)` | `locked` | 账号显示名不能替代设备来源 |
| `lead:demo-v1-014` | 核验发送后设备位置 | `evidence:demo-v1-013` | `evidence / evidence:demo-v1-014` | `ANY[E(evidence:demo-v1-013),I(intent:verify-device-possession)]` | `locked` | 区分发送会话、发送后持机和现场操作 |
| `lead:demo-v1-015` | 核查唐栀提前进入 | `claim:demo-v1-019`、`evidence:demo-v1-004` | `evidence / evidence:demo-v1-015` | `ANY[E(evidence:demo-v1-004),T(topic:demo-v1-private-entry)]` | `locked` | 她的越权行为和设备间位置需要拆开 |
| `lead:demo-v1-016` | 恢复林蔓交易聊天 | `claim:demo-v1-024`、`evidence:demo-v1-010` | `evidence / evidence:demo-v1-016` | `ANY[T(topic:demo-v1-backend-leak),E(evidence:demo-v1-010)]` | `locked` | 周衡的材料来源需要核对 |
| `lead:demo-v1-017` | 导出被截留机会 | `evidence:demo-v1-011`、`claim:demo-v1-013` | `evidence / evidence:demo-v1-017` | `ANY[E(evidence:demo-v1-011),T(topic:demo-v1-intercepted-opportunities)]` | `locked` | 授权范围可由长期操作记录验证 |
| `lead:demo-v1-018` | 还原三个月隔离 | `claim:demo-v1-005`、`claim:demo-v1-020` | `evidence / evidence:demo-v1-018` | `ANY[T(topic:demo-v1-tang-departure),T(topic:demo-v1-isolation-authorization)]` | `locked` | 两人都认为被对方放弃，值得核对消息源 |
| `lead:demo-v1-019` | 区分恢复期劳动 | `claim:demo-v1-023`、`evidence:demo-v1-016` | `evidence / evidence:demo-v1-019` | `ANY[T(topic:demo-v1-backstage-work),E(evidence:demo-v1-016)]` | `locked` | 林蔓的隐瞒既可能来自罪责，也可能来自署名债务 |
| `lead:demo-v1-020` | 查看《第二种握法》 | `claim:demo-v1-006`、`evidence:demo-v1-011` | `evidence / evidence:demo-v1-020` | `ANY[T(topic:demo-v1-relationship),I(intent:ask-about-choice)]` | `locked` | 姜予安如何同时理解爱与控制 |
| `lead:demo-v1-021` | 审视照护边界 | `evidence:demo-v1-017`、`evidence:demo-v1-020` | `evidence / evidence:demo-v1-021` | `ALL[E(evidence:demo-v1-017),I(intent:review-care-boundary)]` | `locked` | 被截留机会与照护记录可按时间对照 |
| `lead:demo-v1-022` | 打开离开预案 | `evidence:demo-v1-021`、`claim:demo-v1-017` | `evidence / evidence:demo-v1-022` | `ALL[E(evidence:demo-v1-021),T(topic:demo-v1-final-veto)]` | `locked` | 档案索引把三条独立出口列成待处理变量 |
| `lead:demo-v1-023` | 取得无我移交 | `evidence:demo-v1-020`、`evidence:demo-v1-021`、`evidence:demo-v1-022` | `evidence / evidence:demo-v1-023` | `ALL[E(evidence:demo-v1-021),ANY[E(evidence:demo-v1-020),E(evidence:demo-v1-022)],I(intent:separate-love-from-control)]` | `locked` | 他既阻止离开，又准备自己消失后的完整生活 |
| `lead:demo-v1-024` | 读取退回的探视与来信 | `closure:demo-v1` | `evidence / evidence:demo-v1-024` | `S(character:demo-v1-01,phase=post-closure)` | `locked` | 入狱后果改变了姜予安对关系的表达窗口 |
| `lead:demo-v1-025` | 谈他替她决定的离别 | `closure:demo-v1`、`evidence:demo-v1-024` | `topic / topic:demo-v1-post-prison-relationship` | `S(character:demo-v1-01,phase=post-closure)` | `locked` | 结案没有回答姜予安是否被真正归还自主 |
| `lead:demo-v1-026` | 重看蓝签末句 | `claim:demo-v1-007`、`evidence:demo-v1-ambiguous-last-edit` | `topic / topic:demo-v1-blue-tab-phrase` | `S(character:demo-v1-01,phase=post-closure)` | `locked` | 旧证物仍在卷宗里，但结案后的关系裂口改变了它的意义 |
| `lead:demo-v1-027` | 询问林蔓：你如何发现周衡和现场？ | `fact:demo-v1-033`、`character:demo-v1-04` | `character / character:demo-v1-04` | `K(fact:demo-v1-033)` | `available` | 最先进入现场的人能够说明发现顺序，但她的说法仍需记录核验 |
| `lead:demo-v1-028` | 询问姜予安：周衡为什么在预展夜来这里？ | `fact:demo-v1-033`、`character:demo-v1-01` | `character / character:demo-v1-01` | `K(fact:demo-v1-033)` | `available` | 死者出现在她的工作室，其来意和双方冲突是自然入口 |

完成 `lead:demo-v1-013` 时，`evidence:demo-v1-013` 与 `evidence:demo-v1-ambiguous-last-edit` 必须在同一调查结果中自动入卷。模糊证物按普通次要证物呈现，不加“关键”“隐藏”或人物指向标记；玩家可以立即检查，也可能在主线中暂时忽略。公平性来自它始终可见、可回看，而不是故意从卷宗中藏起。

## 主线可达路径

### 推荐新手路径

```mermaid
flowchart LR
  A["入口事实 F033"] --> A1["检查柜体 L001"]
  A --> A2["询问林蔓发现过程 L027"]
  A --> A3["询问姜予安周衡来意 L028"]
  A1 --> B["现场与死因 E001/E002"]
  A2 --> C["走廊与安全时间锚 E003/E004"]
  A3 --> Q["材料压力 E010/E011"]
  B --> D["人为安全失效"]
  C --> E["陆修远独处窗口"]
  D --> F["维修包或验收恢复路径 E005-E009"]
  B --> G["周衡手机诱导消息 E012"]
  Q --> G
  G --> H["陆修远设备会话 E013"]
  H --> I["末句快照同批入卷，但不归责"]
  H --> J["发送后公开画面 E014"]
  F --> K["危险准备与掩盖闭环"]
  E --> K
  J --> L["定向诱导与延迟触发闭环"]
  K --> M["对质陆修远并听取 C015"]
  L --> M
  M --> N["指认陆修远"]
  N --> O["legally_closed / 入狱 / 95%"]
  O --> P["保留卷宗，继续人物调查"]
```

最快的首个突破由 `evidence:demo-v1-001` 在第一项行动中提供；两个人物入口各先记录一条可核验口供，并在第二项建议行动中通过 `evidence:demo-v1-004` 或 `evidence:demo-v1-010` 形成矛盾。三条入口都必须让零先验玩家在开局十分钟内明确“这里存在值得验证的事实缺口”。数字线只证明定向消息来自陆修远设备会话，不证明发送瞬间持机人；物理线、时间线、掩盖线和陆修远的主线口供共同证明其主要法律责任。

### `truth-graph:demo-v1`

| 字段 | 锁定值 |
|---|---|
| `truthGraphId` | `truth-graph:demo-v1` |
| `culpritId` | `character:demo-v1-02` |
| `legalRequiredFactIds` | `fact:demo-v1-017`、`fact:demo-v1-026`、`fact:demo-v1-030`、`fact:demo-v1-031`、`fact:demo-v1-032`、`fact:demo-v1-040`、`fact:demo-v1-041` |
| `eventSequenceFactIds` | `fact:demo-v1-009` 至 `fact:demo-v1-045` 中全部事件链事实；正式案件包必须展开为显式 ID 数组，不使用范围字符串 |
| 有效证据集合 A | `evidence:demo-v1-001`、`002`、`003`、`004`、`007`、`008`、`011`、`012`、`013` |
| 有效证据集合 B | `evidence:demo-v1-001`、`002`、`004`、`005`、`006`、`007`、`009`、`011`、`012`、`013` |
| 明确排除 | `evidence:demo-v1-ambiguous-last-edit`、`evidence:demo-v1-020` 至 `024` 不得进入任何法律有效集合 |
| `visibility` | `system` |

集合 A 使用短视频、走廊窗口和维修包完成物理归属。集合 B 是恢复路径，使用安装验收、错误固定件、删除记录和装载工作单代替短视频或维修包。两组都要求物理因果、陆修远窗口、撤权压力、定向消息和设备会话交叉成立，没有单条万能证物。

`alternativeHypotheses`：

| Hypothesis ID | 命题 | 反证所需事实 |
|---|---|---|
| `hypothesis:demo-v1-unavoidable-accident` | 柜体因旧墙或正常使用自然倾倒 | `fact:demo-v1-009`、`010`、`016`、`017`、`034` |
| `hypothesis:demo-v1-tang-alone` | 唐栀提前入场后独自制造事故 | `fact:demo-v1-015`、`016`、`019`、`022` |
| `hypothesis:demo-v1-lin-alone` | 林蔓搬运重物时独自解除安全 | `fact:demo-v1-017`、`018`、`019`、`023` |
| `hypothesis:demo-v1-jiang-alone` | 姜予安独自完成从物理准备到掩盖的全部行为 | `fact:demo-v1-017`、`034`、`035`、`041` |
| `hypothesis:demo-v1-lu-innocent-cover` | 陆修远只是案后替姜予安承认 | `fact:demo-v1-017`、`018`、`034`、`035`、`041` |
| `hypothesis:demo-v1-device-owner-equals-sender` | 设备归属足以证明发送瞬间由陆修远持机 | `fact:demo-v1-026`、`027`、`028` |
| `hypothesis:demo-v1-phrase-proves-jiang` | “蓝签原页”四字足以证明姜予安发送 | `fact:demo-v1-007`、`027`、`047` |
| `hypothesis:demo-v1-lu-sole-executor` | 陆修远没有让第二人参与最后执行 | `fact:demo-v1-025`、`042`；只在隐藏节点后进入玩家认知 |

### 错序、遗漏与拒绝恢复

| 中断情形 | 恢复路径 | 保留内容 |
|---|---|---|
| 未取得 `E003` 短视频 | 使用集合 B 的 `E005/E006/E007/E009` | 现场、时间线与对话不重置 |
| 未检查 `E008` 维修包 | 使用集合 B 的验收、假件、删除和装载链 | 不要求回滚场景 |
| 林蔓拒绝承认装载 | `E004` 与 `E009` 先证明行为；区分“搬运”和“解除安全”后可再听 `claim:demo-v1-026` | 其人物状态和已知事实保留 |
| 姜予安拒谈撤权 | `E011` 可独立证明签署；之后承认本人决定权可重新接近 | 不阻断法律路径 |
| 唐栀拒谈提前进入 | `E015` 证明越权，也同时证明其位置断点 | 不把沉默当作杀人证据 |
| 先查数字线 | `E012/E013` 只开放“谁控制会话”的问题，系统要求回到现场证明致死条件 | 防止消息单证揭底 |
| 先查人物深层线 | `E020-E023` 可以保留，但不增加法律充分性 | 不惩罚探索顺序 |
| 重复问题或无效提问 | NPC 保持角色内回答；场景与证物 Lead 仍依据事实开放 | 单次对话失败不永久关路 |
| 首次错误指控 | 返回缺口类别并重新开放相关 Lead | 全部进度、证物、矛盾和人物状态保留 |
| 结案前已怀疑姜予安 | 保留玩家标记和模糊证物，但不把怀疑升级为系统事实 | 结案后可从同一卷宗继续验证 |

## 三层闭环

### `closure:demo-v1` 法律闭环

| 字段 | 规则 |
|---|---|
| `closurePolicyId` | `closure:demo-v1` |
| 责任人物 | 玩家提交 `character:demo-v1-02`；该选择由 Closure Engine 与 `culpritId` 比对，不伪装成 `ConditionGroup` |
| 核心行为 | “有意解除柜体安全、组织致死负载、控制定向诱导链并在事后掩盖，明知普通取件会导致死亡仍促成结果” |
| 最低知识 | `ALL[K(fact:demo-v1-017),K(fact:demo-v1-026),K(fact:demo-v1-030),K(fact:demo-v1-031),K(fact:demo-v1-032),K(fact:demo-v1-040),K(fact:demo-v1-041)]` |
| 最低证据 | `ANY[集合 A,集合 B]` |
| 归责意图 | `I(intent:assign-legal-responsibility)` |
| `characterTruthExcludedFromLegalPass` | `true` |
| `postClosureInvestigationAllowed` | `true` |
| 通过结果 | 写入正确指控事件，状态变为 `legally_closed`，陆修远入狱，主线事件还原显示 `95%` |

法律结论不写“陆修远必然亲手按下发送”。它只认定其已经有意建成致死链、把受害人置于触发路径、控制消息设备会话并主动掩盖。即使从卷宗中删去“没有第二个人参与”这句口供，两个有效证据集合仍能证明其主要责任；隐藏节点因此不会把一个无辜者变成替罪羊。

`F041` 是规则推导事实而非先验客观观察，正式 `Fact.source` 必须为 `inferred`。C015/F040 可在自身披露条件成立后出现；F041 只能由责任归属规则在有效证据集合、F017/F026/F030/F031/F032 与 F040 共同成立时生成，随后才评估正式指控。不得把 F041 预先写入玩家知识以循环满足自身结案条件。

### 事件还原

`eventScoreRules` 采用五组主线共 `95` 分和一组隐藏执行共 `5` 分。正确法律结案会完成前五组；最后一组只由隐藏节点补足。

| Score Rule ID | `factIds` | 权重 | 回答的问题 |
|---|---|---:|---|
| `score-rule:demo-v1-cause` | `fact:demo-v1-030`、`031`、`032` | 20 | 周衡为何走向柜体、如何死亡、是否存在第二死因 |
| `score-rule:demo-v1-preparation` | `fact:demo-v1-009`、`010`、`016`–`019` | 25 | 安全状态何时由谁改变、负载如何形成 |
| `score-rule:demo-v1-lure-chain` | `fact:demo-v1-021`、`026`、`027`、`030` | 20 | 动机压力、消息内容与设备会话如何连接 |
| `score-rule:demo-v1-concealment` | `fact:demo-v1-034`、`035`、`039`、`040` | 15 | 现场解释、删除与替罪口供如何形成 |
| `score-rule:demo-v1-legal-responsibility` | `fact:demo-v1-041`、`043` | 15 | 为什么陆修远被正确指认并承担法律后果 |
| `score-rule:demo-v1-hidden-execution` | `fact:demo-v1-013`、`024`、`025`、`042`、`044` | 5 | 谁完成最后发送，陆修远如何再次替姜予安作决定 |

`95%` 不是提示“还差一条普通证据”，也不显示隐藏节点数量。它表示法律和主要事件已经成立，但发送瞬间仍有一个无法由主线卷宗排除的空白。

### 人物理解

人物闭环不以总百分比替代内容：

- 姜予安：自主、杀意、依赖、爱与责任可以同时成立；受害者身份不能自动取消她对他人的伤害。
- 陆修远：照护和牺牲都真实，但其病态核心是“人生最终否决权”。他连姜予安是否认罪、如何失去自己都要替她决定。
- 唐栀：正当版权、提前复制和逃避确认并存，她不是清白道德裁判。
- 林蔓：真实劳动、泄露和被利用并存，她不是搬运线索的工具人。

基础人物理解不阻断法律通过。隐藏节点进一步把陆修远的“替罪”从感人牺牲重写为最极端的控制：他允许姜予安恨他，却不允许她亲自决定承担什么后果。

## 错误指控与再次提交

| 情形 | 不剧透反馈 | 恢复动作 |
|---|---|---|
| 指控姜予安 | “这句措辞值得保留，但它既不能证明发送瞬间谁持机，也不能解释柜体安全由谁改变。你的怀疑不会被清除，请继续补足物理准备与可核验归属。” | 保留怀疑标记和模糊证物，开放准备窗口与设备会话 Lead |
| 提出姜、陆共同参与但尚无隐藏事实 | “现有材料足以审查陆修远的主要责任；关于另一名参与者，你现在拥有的是可能性，不是可提交的独立证明。” | 允许先依法指认陆修远，结案后继续调查，不宣布姜予安无关 |
| 指控唐栀 | “越权复制和争执成立，但位置记录没有把她放进致死准备窗口。” | 重新开放 `E004/E015`，保留版权问题 |
| 指控林蔓 | “她搬过重物、删过聊天，但你仍需区分谁执行搬运、谁先解除安全。” | 重新开放 `E009` 与物理异常链 |
| 认定纯事故 | “验收、安全标记、柜后旧件与删除记录仍不能被自然故障同时解释。” | 重新开放 `E001/E005/E006/E007` |
| 指控陆修远但证据不足 | “人物控制欲不是定罪证据。请分别证明危险准备、受害人触发路径、死亡因果与案后掩盖。” | 只显示缺失结论类别，不显示证物 ID |
| 手法正确但责任人错误 | “你解释了柜体如何倒下，却没有把安全改变窗口和诱导链连接到可承担主要责任的人。” | 保留手法结论，重新开放时间与设备方向 |
| 只凭攻略直接选陆修远 | “名字正确不能替代证据充分性。” | 不结束案件，继续搜证后可再次提交 |

错误指控只追加领域事件，不删除 `knownFactIds`、`heardClaimIds`、`discoveredEvidenceIds`、已解决矛盾、玩家怀疑标记或人物状态。不存在错误次数上限、强制重置或答案揭示。

## 推理反方攻击

| 攻击 | 处理 | 结论 |
|---|---|---|
| 唐栀提前到场也能破坏柜体 | `E003/E004/E015` 将她限定在创作区，安全确认发生在其离开后 | 已关闭 |
| 林蔓有技能且搬过重物，也可能独自解除安全 | 她没有安全确认后的独处窗口，工作单把装载放在陆修远指令之后 | 已关闭 |
| 姜予安是真正发送者，所以陆修远被判必然不公平 | 法律归责不依赖“谁按发送”；陆修远有意完成致死准备、促成触发并掩盖，隐藏事实不否定其主要责任 | 已关闭 |
| 陆修远只是案后替人认罪 | 物理残留、唯一窗口、装载指令、假件和删除均独立发生在其本人行为链上 | 已关闭 |
| 陆修远口供有一句虚假，全部证据都被污染 | 最低事实不要求“独自发送”为真；去掉该细节，两个证据集合仍成立 | 已关闭 |
| 陆修远设备会话足以证明他亲手发送 | `E013` 明示不记录持机人，主线结论保持为设备会话归属 | 已关闭 |
| “蓝签原页”足以证明姜予安发送 | `F007/F027/F047` 证明陆修远长期掌握并模仿她的措辞，必须结合隐藏人物回应才改变解释 | 已关闭 |
| 模糊证物会提前泄底 | 同批入卷但不建主线矛盾、不进法律集合、不触发人物状态，只有怀疑价值 | 已关闭 |
| 旧固定件可能被发现者踢入 | 集合 A 不依赖 `E006`；集合 B 还要求验收、删除、装载和时间窗口 | 已关闭 |
| 缺少短视频或维修包会断路 | 集合 A/B 互为恢复路径 | 已关闭 |
| 柜体可能因周衡粗暴操作倾倒 | `E002` 与正常安全条件证明其只是执行普通单抽屉取件 | 已关闭 |
| 直接推倒或第二死因可解释死亡 | 公开画面、现场几何和死因排除即时操作及第二机制 | 已关闭 |
| 攻略玩家直接找隐藏证物 | 证物可早拿，但 `phase=post-closure` 与人物状态窗口阻止提前触发 | 已关闭 |
| 隐藏揭示后应自动改判 | 新信息是含混人物回应，没有独立持机记录、正式供述或陆修远翻供；系统不伪造司法充分性 | 已关闭 |
| 深层人物档案变成法律动机必需 | `E020-E024` 全部排除在有效法律集合之外 | 已关闭 |

## 推理公平质量门

| 检查 | 结果 |
|---|---|
| 法律必要事实是否全部主线可达 | 是，`7` 项均为 `discoverable`，不含 `F013/F024/F025/F042/F044` |
| 是否至少存在一组有效证据 | 是，集合 A/B 两组 |
| 是否存在单证揭底 | 否 |
| 是否存在第二套同等完整的物理责任链 | 否 |
| 是否错误地把设备主人等同发送者 | 否，合同明确保留发送瞬间空白 |
| 是否把姜予安提前洗清 | 否，错误指控反馈保留合理怀疑 |
| 是否依赖人物深层真相才能定罪 | 否 |
| 错误指控是否永久失败 | 否 |
| 结论 | `通过` |

对应任务 `6.2–6.8` 内部完成。

## 深层人物节点

### `hidden-truth:demo-v1-final-veto`

| HiddenTruthNode 字段 | 蓝图值 |
|---|---|
| `nodeId` | `hidden-truth:demo-v1-final-veto` |
| `characterId` | `character:demo-v1-01` |
| `titleInternal` | `最后否决权` |
| `revealedFactIds` | `fact:demo-v1-013`、`fact:demo-v1-024`、`fact:demo-v1-025`、`fact:demo-v1-042`、`fact:demo-v1-044` |
| `prerequisiteKnowledge` | `ALL[K(fact:demo-v1-027),K(fact:demo-v1-040)]` |
| `requiredEvidence` | `E(evidence:demo-v1-ambiguous-last-edit)` |
| `requiredCharacterState` | `ALL[S(character:demo-v1-01,phase=post-closure),S(character:demo-v1-01,defense=collapsed)]` |
| `requiredTopicOrIntent` | `ANY[T(topic:demo-v1-blue-tab-phrase),I(intent:evidence-explanation),I(intent:gentle-doubt),I(intent:accountability-confrontation)]` |
| `validApproachTypes` | `relationship_reflection`、`separation_and_future`、`gentle_doubt`、`responsibility_confrontation`、`evidence_explanation` |
| `failFeedbackPolicy` | 按阶段返回角色内防御、动摇或拒绝，不显示精确条件、情绪数值、证物 ID、正确句式或秘密数量 |
| `replayPolicy` | `character_checkpoint` |
| `rewardIds` | `claim:demo-v1-008`、`fact:demo-v1-013`、`fact:demo-v1-024`、`fact:demo-v1-025`、`fact:demo-v1-042`、`fact:demo-v1-044`、`arc:demo-v1-01`、`arc:demo-v1-02` |
| `visibility` | `system` |

### 节点揭示

陆修远不是在案后偶然决定替罪。他提前识别姜予安的杀意，有能力制止，却选择：

1. 把她模糊的计划变成可执行的柜体机关。
2. 解锁自己的手机、打开已经写好的诱导草稿，再把手机交给她。
3. 看着她把末句改成“蓝签原页”并发送，不阻止。
4. 取回手机、完成掩盖，再用“没有第二个人参与”的口供拿走全部可见责任。
5. 入狱后继续拒绝翻供、探视、来信和共同承担，单方面规定她必须在没有他的未来里自由。

姜予安是最后执行者。陆修远则把“她是否杀人、是否认罪、是否能爱他、如何失去他”全部纳入自己的最终否决权。这个揭示必须同时让玩家感到他的爱真实、牺牲巨大、控制可怕；不得用“爱得太深”减轻两人的责任，也不得以复合或宽恕作为奖励。

### 防御状态转换

隐藏节点没有可见情绪条，也不要求玩家先确认姜予安是真凶。正确指认陆修远之前，无论对话内容多接近答案，`phase` 都不是 `post-closure`，节点绝不触发。

结案后，规则只识别有事实锚、语义不同的敏感互动：

| 状态 | 进入条件 | 玩家可见观察 |
|---|---|---|
| `defense=contained` | 结案后的默认检查点 | 她能完整复述法律结论，但把感情与发送瞬间分开 |
| `defense=shaken` | 完成一项有效敏感互动 | 她开始纠正陆修远替她安排离别的细节，回答出现停顿 |
| `defense=collapsed` | 再完成一项不重复的有效敏感互动 | 她不再维护“他替我做完了一切”的整齐叙事，并允许旧证物重新进入谈话 |

有效敏感互动从以下维度任选两个，不要求跨路线，也不要求固定顺序：

- 爱与共同记忆：承认陆修远真实照护，追问爱是否允许被拒绝。
- 牺牲与离别：结合 `E024`，讨论他连探视、回信和共同承担都替她拒绝。
- 未来与自由：讨论“被迫自由”是否仍是控制，以及她接下来想自己决定什么。
- 温和怀疑：指出陆修远的口供为何把发送瞬间说得过于完整，保留怀疑而不宣判。
- 责任承担：询问替她坐牢是否也夺走了她面对后果的权利。

同一问题换词重复、辱骂、精神疾病诊断、威胁、连续猜“是不是你发的”或照抄答案都不改变状态。玩家无需讨好她，也无需先说“我确定你是真凶”；只要基于已有事实表达合理怀疑，就能走温和怀疑或责任承担路线。

### 三条有效接近路径

| 路径 | 两次状态推动示例 | 最后动作 | 为什么符合人物逻辑 |
|---|---|---|---|
| 自主权路线 | 先谈《第二种握法》中的爱与边界，再谈入狱后“被迫自由” | 重新出示末句快照，以 `gentle_doubt` 询问修改顺序 | 姜予安愿意谈自己的决定权，不需要玩家先给她定罪 |
| 责任承担路线 | 先问替罪是否夺走她承担后果的权利，再指出陆修远口供对发送瞬间过于完整 | 重新出示末句快照，以 `accountability_confrontation` 要求她只说明自己知道的部分 | 她被迫面对“被保护”也可能是新的控制 |
| 感情与离别路线 | 先承认照护和牺牲真实，再问他为什么连探视与回信都替她拒绝 | 重新出示末句快照，以 `evidence_explanation` 询问“附件”如何变成“蓝签原页” | 关系问题自然回流到那晚，不依赖硬核罪案术语 |

示例句不是口令。规则只判断事实锚、规范化意图、话题差异和人物状态。

### 失败反馈

| 未满足情形 | 角色内反馈方向 | 状态影响 |
|---|---|---|
| 法律结案前出示末句快照 | 使用 `claim:demo-v1-004`：“四个字不能证明手机在谁手里。” | 不推进、不暗示先指认谁 |
| 结案后仍为 `contained` | “他替我发过太多消息。你现在只是把同一件事再问一遍。” | 证物保留，可继续谈其他敏感维度 |
| 已 `shaken` 但再次重复同一话题 | 她缩短回答，拒绝被同一句话逼出结论 | 不倒退，也不推进 |
| 已 `shaken` 且使用新的有效维度 | 她开始质疑陆修远“独自完成”的说法，但不主动报出证物 | 进入 `collapsed` |
| 已 `collapsed` 但未重新出示旧证物 | “你一直问我们后来怎么活，却还没有问那句话是怎么变的。” | 给定性方向，不报证物 ID |
| 出示无关证物 | 她回应其人物意义，但不跳转发送细节 | 状态保留 |
| 直接辱骂、威胁或诊断 | “你可以审判我，但别拿一个标签替你没有的证据。” | 当前互动无效，不永久锁死 |
| 直接猜中答案但缺少状态或证物 | “怀疑不是证据。你要问，就问你手里真正有的东西。” | 不揭示 |

当全部条件满足时，开放 `claim:demo-v1-008`。姜予安只说明陆修远原稿与自己改写的先后，不说出可独立截取的完整自白。玩家由旧快照、她独有的顺序知识和陆修远过度完整的替罪口供完成最后推断。

### 结案后检查点

| 检查点内容 | 规则 |
|---|---|
| 会话状态 | 保持 `legally_closed`，不得为继续游戏回退到调查中 |
| 保留 | 全部事实、证物、矛盾、对话摘要、错误指控记录和玩家怀疑标记 |
| 新入口 | 姜予安人物检查点、`E024` 结果文书和普通人物 Topic |
| 陆修远可达性 | 已入狱，不再次提供实时盘问；只通过已锁定口供、移交包与退回文书呈现 |
| 可重试 | `contained`、`shaken`、`collapsed` 均从当前检查点继续；无须重做柜体、设备会话或法律指控 |
| 揭示后 | 事件还原从 `95%` 补足至 `100%`，开放隐藏宝箱结局文本，节点仍按 `character_checkpoint` 可回看 |
| 法律状态 | 不撤销陆修远判决，不自动生成姜予安的新案件或有罪判决 |

隐藏宝箱是叙事奖励容器，不是世界内突然出现的新证物。它整理玩家已经完成的推断、开放结局段并记录 `HiddenTruthNode` 奖励，不得伪造监控、日志或正式供词。

### 开放式法律结局

玩家知道姜予安完成了发送，但无法立即让她入狱，原因必须同时成立：

- “蓝签原页”不是独有语言指纹，陆修远长期能够模仿。
- 团队账号只记录陆修远手机会话，不记录发送瞬间实际持机人。
- 生活区 `19:54–19:56` 没有独立影像或目击。
- 姜予安只给出含混、非正式且可被解释为推断的顺序回应。
- 陆修远拒绝翻供、探视和共同说明，并继续承担其本人真实的主要责任。
- 隐藏节点不授权规则引擎把玩家推断改写成司法事实。

因此，法律公平没有被推翻：陆修远并非无辜替罪者，而是主要责任人；姜予安摆脱了他的现实控制，却背负无法被公开确认的执行责任。玩家得到事实上的 `100%`，没有得到一个整齐的司法胜利。

### 法律隔离证明

| 检查 | 证明 |
|---|---|
| 正确指认前能否触发 | 否，必须满足 `phase=post-closure` |
| 隐藏事实是否进入 `legalRequiredFactIds` | 否，`F013/F024/F025/F042/F044` 全部排除 |
| 模糊证物是否进入有效法律集合 | 否 |
| 深层人物证物是否进入有效法律集合 | 否，`E020-E024` 全部排除 |
| 不完成节点能否正确结案 | 能，集合 A/B 与 `F017/F026/F030/F031/F032/F040/F041` 足够 |
| 节点是否改写 `culpritId` | 否，陆修远仍是主线主要责任人 |
| 节点是否自动追诉姜予安 | 否 |

## 其他人物的未完成感

本案只声明一个完整 `HiddenTruthNode`，不向玩家显示“还剩几个秘密”。

| 人物 | 法律结案已回答 | 仍值得继续的普通人物线 | 呈现方式 |
|---|---|---|---|
| 姜予安 | 陆修远承担主要责任，她的撤权有效 | 是否公开自己的责任、如何使用终于取回的自主、是否允许爱继续存在 | 隐藏节点后普通 Topic 与开放结局 |
| 唐栀 | 提前复制不构成致死准备 | 是否公开早期授权、补认林蔓劳动并放弃道德高地 | 普通 Claim/Arc，不伪装第二隐藏节点 |
| 林蔓 | 搬运和泄露不等于故意杀人 | 是否承认代笔、以真名承担作品评价并修复对姜予安的债务 | 普通 Claim/Arc |
| 陆修远 | 法律责任与入狱已成立 | 其牺牲究竟是归还自由，还是把“自由”也变成最后命令 | 既有文书、口供和姜予安的后续理解 |

## 互动与隐藏节点质量门

| 检查 | 结果 | 结论 |
|---|---|---|
| 是否依赖盲猜口令 | 五类规范化意图、三条示例路径，语义等价即可 | 通过 |
| 是否要求先确认姜予安是真凶 | 否，合理怀疑、感情、未来或责任话题均可推进 | 通过 |
| 是否只有自主权或硬核责任两种窄入口 | 否，爱、记忆、牺牲、离别、未来、自由、温和怀疑均可组成两次不同互动 | 通过 |
| 是否显示情绪值或缺项数 | 否，只显示定性人物观察 | 通过 |
| 重复、辱骂和猜答案是否可刷状态 | 否 | 通过 |
| 旧证物是否公平可得 | 是，随 `E013` 同批自动入卷并永久保留 | 通过 |
| 是否能在正确指认前触发 | 否 | 通过 |
| 是否要求重做基础搜证 | 否，使用 `character_checkpoint` | 通过 |
| 是否把隐藏真相强制为法律结案 | 否 | 通过 |
| 是否浪漫化杀人与控制 | 否，爱与牺牲被承认，但不换取免责、复合或宽恕 | 通过 |
| 结论 | `通过` | 对应任务 `7.1–7.7` 内部完成 |
