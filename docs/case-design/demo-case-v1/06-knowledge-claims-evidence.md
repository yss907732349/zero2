# Demo 案件 V1 知识、口供与证据

| 字段 | 值 |
|---|---|
| 文档版本 | `1.0.0-locked` |
| 状态 | `双层责任知识、口供与证据已通过最终事实锁` |
| 来源 | `05-objective-truth-and-timeline.md`；已确认人物圣经；OpenSpec change `design-demo-case-v1` |
| 审核人 | `内部知识边界审查；用户最终确认` |
| 审核状态 | `通过；矛盾图、调查可达性和隐藏节点已复测，2026-07-13 纳入最终事实锁` |
| 创建日期 | `2026-07-10` |
| 最近更新 | `2026-07-13` |

## 条件与披露记法

| 简写 | V3 条件 |
|---|---|
| `K(factId)` | `knowledge` |
| `E(evidenceId)` | `evidence` |
| `S(characterId,key=value)` | `characterState` |
| `T(topicId)` | `topic` |
| `I(intentId)` | `normalizedIntent` |
| `ALL[...]` / `ANY[...]` | `ConditionGroup.op` |
| `[]` | 无前置，使用字段默认空数组 |

披露层级固定为：`0` 公开资料，`1` 初次可问，`2@ 有事实或证物后可松动，`3@ 法律对质或主动承担代价，`4@ 法律结案后的深层人物窗口。层级只控制规则开放顺序，不向玩家显示。

## 角色知识矩阵

矩阵时点是“周衡死亡后、玩家首次开始调查”。`system` 事实不得因为模型更聪明而进入角色口中；只有规则引擎满足下列口供或隐藏节点条件后，才可进入 `DisclosurePackage`。

### `character:demo-v1-01` 姜予安

| 知识类型 | Fact IDs | 边界说明 |
|---|---|---|
| 亲历并知道 | `fact:demo-v1-001`–`fact:demo-v1-003`、`fact:demo-v1-005`–`fact:demo-v1-007`、`fact:demo-v1-011`–`fact:demo-v1-013`、`fact:demo-v1-017`–`fact:demo-v1-020`、`fact:demo-v1-024`–`fact:demo-v1-026`、`fact:demo-v1-028`–`fact:demo-v1-033`、`fact:demo-v1-036`、`fact:demo-v1-042`、`fact:demo-v1-049` | 知道材料威胁、共同计划、柜体危险、手机交接、自己发送和死亡结果；知道陆修远已经看穿计划，但不知道其具体监控来源，也不知道团队系统保留了末句草稿快照 |
| 听说 | 唐栀主张旧版权；林蔓与周衡谈过个人合作 | 不知道唐栀复制了哪些文件，也不知道林蔓交付目录和删除聊天的完整范围 |
| 推断 | 陆修远会把全部责任收束到自己；周衡会把材料公开 | 第一项从其准备和接管习惯推断，直到他正式认责才得到确认 |
| 误信 | `fact:demo-v1-053` | 相信唐栀事故后主动抛弃自己 |
| 怀疑 | 陆修远在案发前已准备离开结果；他会拒绝让自己纠正 | 不知道无我移交的完整内容和其后拒绝探视的具体安排 |
| 未知 | `fact:demo-v1-004` 的完整版权比例、`fact:demo-v1-015`、`fact:demo-v1-022`–`fact:demo-v1-023` 的完整细节、`fact:demo-v1-046`–`fact:demo-v1-048`、`fact:demo-v1-050`–`fact:demo-v1-052` | 不允许她凭作者视角说明唐栀、林蔓或陆修远档案中的未知细节 |
| 主动隐瞒 | `fact:demo-v1-011`–`fact:demo-v1-013`、`fact:demo-v1-017`–`fact:demo-v1-018`、`fact:demo-v1-024`–`fact:demo-v1-025`、`fact:demo-v1-027`、`fact:demo-v1-036`、`fact:demo-v1-042` | 法律结案前绝不承认杀意、陷阱知识、持机改写或发送；结案后也只在隐藏节点中作非正式、不完整承认 |

### `character:demo-v1-02` 陆修远

| 知识类型 | Fact IDs | 边界说明 |
|---|---|---|
| 亲历并知道 | `fact:demo-v1-002`–`fact:demo-v1-003`、`fact:demo-v1-006`–`fact:demo-v1-014`、`fact:demo-v1-016`–`fact:demo-v1-021`、`fact:demo-v1-024`–`fact:demo-v1-035`、`fact:demo-v1-039`–`fact:demo-v1-042`、`fact:demo-v1-046`–`fact:demo-v1-052`、`fact:demo-v1-054` | 知道共同计划、准备、实际发送、掩盖、独自认责和完整控制档案；知道姜予安有能力独立 |
| 听说 | 唐栀持有旧版权；林蔓曾与周衡私下接触 | 不知道唐栀复制文件和林蔓交换对话的完整内容 |
| 推断 | 唐栀、林蔓和周衡分别可能成为姜予安的独立出口 | 推断进入离开预案，但不能据此准确复述三人的私下行动 |
| 误信 | `fact:demo-v1-054` | 相信只有自己能区分姜予安的真实选择和危险决定，未来安全高于她当下同意 |
| 怀疑 | 唐栀会恢复合作；林蔓会用后台记录换职业出口 | 怀疑方向正确，不等于知道具体证物或交易 |
| 未知 | `fact:demo-v1-015` 的具体复制内容、`fact:demo-v1-022`–`fact:demo-v1-023` 的完整话语、姜予安是否会在其入狱后保持沉默 | 即使深层状态也不能补全这些信息 |
| 主动隐瞒 | `fact:demo-v1-013`–`fact:demo-v1-014`、`fact:demo-v1-017`–`fact:demo-v1-018`、`fact:demo-v1-024`–`fact:demo-v1-025`、`fact:demo-v1-028`、`fact:demo-v1-034`–`fact:demo-v1-035`、`fact:demo-v1-042`、`fact:demo-v1-046`–`fact:demo-v1-052` | 先否认法律行为；闭环后承认自身全部主责，但永久隐去姜予安持机发送，并把强迫自由解释为保护 |

### `character:demo-v1-03` 唐栀

| 知识类型 | Fact IDs | 边界说明 |
|---|---|---|
| 亲历并知道 | `fact:demo-v1-003`–`fact:demo-v1-004`、`fact:demo-v1-008`、`fact:demo-v1-015`、`fact:demo-v1-020`、`fact:demo-v1-022`、`fact:demo-v1-029`、`fact:demo-v1-033`、`fact:demo-v1-037`、`fact:demo-v1-055` | 知道自己交出临时权限、提前复制文件并与周衡争执；看见案发后公开位置和发现过程 |
| 听说 | 姜予安准备复工；周衡要用新合同处理旧版权；林蔓参与恢复期制作 | 初始不知道撤权已签，也不知道代笔范围 |
| 推断 | 陆修远掌握断联账号并长期替姜予安发言；林蔓保留版本链 | 可引导调查控制关系，不能让她直接说出柜体或发送者 |
| 误信 | `fact:demo-v1-055` | 相信彻底断联信息由姜予安本人决定 |
| 怀疑 | 周衡会扣住原始档案；陆修远会借事故继续代理 | 不知道二人共同计划或设备会话 |
| 未知 | `fact:demo-v1-011`–`fact:demo-v1-014`、`fact:demo-v1-017`–`fact:demo-v1-018`、`fact:demo-v1-023`–`fact:demo-v1-028`、`fact:demo-v1-034`–`fact:demo-v1-036`、`fact:demo-v1-042`、`fact:demo-v1-046`–`fact:demo-v1-052` | 不知道准备、实际发送、林蔓交易和深层档案 |
| 主动隐瞒 | `fact:demo-v1-008`、`fact:demo-v1-015`、`fact:demo-v1-037` | 隐瞒自己参与早期隔离和越权复制，保护版权主张的正当性 |

### `character:demo-v1-04` 林蔓

| 知识类型 | Fact IDs | 边界说明 |
|---|---|---|
| 亲历并知道 | `fact:demo-v1-005`、`fact:demo-v1-018`、`fact:demo-v1-023`、`fact:demo-v1-029`、`fact:demo-v1-033`、`fact:demo-v1-038`、`fact:demo-v1-056` | 知道自己搬过上层重物、泄露目录、先发现现场和后台权限结构 |
| 听说 | 陆修远说装载是布展需要；周衡说会看她的个人作品 | 没听见材料威胁和陆修远、姜予安的私下计划 |
| 推断 | 自己的装载可能导致柜体倾倒；陆修远可能把越权操作推给她 | 第一项错误但合理，第二项符合其用人方式 |
| 误信 | `fact:demo-v1-056` | 相信姜予安复工后必然让唐栀取代自己并抹去劳动 |
| 怀疑 | 陆修远删除后台记录；周衡从未打算兑现合作 | 初始没有固定状态、诱导设备或实际发送者信息 |
| 未知 | `fact:demo-v1-011`–`fact:demo-v1-014`、`fact:demo-v1-017`、`fact:demo-v1-020`–`fact:demo-v1-021`、`fact:demo-v1-024`–`fact:demo-v1-028`、`fact:demo-v1-034`–`fact:demo-v1-036`、`fact:demo-v1-042`、`fact:demo-v1-046`–`fact:demo-v1-052` | 尤其不知道固定已失效、谁持机发送和离开预案把自己列为分支 |
| 主动隐瞒 | `fact:demo-v1-005`、`fact:demo-v1-018`、`fact:demo-v1-023`、`fact:demo-v1-033`、`fact:demo-v1-038` | 隐瞒代笔、装载、交易、先发现和删除聊天，动机是害怕造成死亡并失去职业出口 |

### `entity:demo-v1-zhou-heng` 周衡

| 知识类型 | Fact IDs | 边界说明 |
|---|---|---|
| 亲历并知道 | `fact:demo-v1-004`–`fact:demo-v1-006`、`fact:demo-v1-011`、`fact:demo-v1-020`–`fact:demo-v1-023`、`fact:demo-v1-030` | 知道四人的商业和权利冲突，也知道姜予安惯用“蓝签原页”指代签字原件 |
| 推断或误信 | 相信姜予安需要秘密绕过陆修远；相信林蔓会继续以材料换机会 | 解释其取件和利用行为，不意味着他知道危险 |
| 未知 | `fact:demo-v1-012`–`fact:demo-v1-019`、`fact:demo-v1-024`–`fact:demo-v1-028`、`fact:demo-v1-031`–`fact:demo-v1-032` | 不知道杀意、柜体危险、共同计划或实际持机人；正常取件不构成自愿承担异常风险 |

## 关键口供

| Claim ID | 说话者 / Topic | 初始或替代口供 | 真伪 / purpose / 层级 | 关联事实 | 反证 | 松动或开放条件 | replacementClaimIds |
|---|---|---|---|---|---|---|---|
| `claim:demo-v1-001` | 姜予安 / `topic:demo-v1-direct-contract` | “我还没有决定撤不撤代理，周衡只是来谈一种可能。” | `false / self_protect / 1` | `fact:demo-v1-020` | `evidence:demo-v1-011` | `ALL[ANY[E(evidence:demo-v1-011),K(fact:demo-v1-020)],S(character:demo-v1-01,agency-window=open)]` | `claim:demo-v1-006` |
| `claim:demo-v1-002` | 姜予安 / `topic:demo-v1-return-package` | “周衡没有拿材料威胁我，我们只争过合同。” | `false / self_protect / 1` | `fact:demo-v1-006`、`fact:demo-v1-011` | `evidence:demo-v1-010` | `ANY[E(evidence:demo-v1-010),K(fact:demo-v1-011)]` | `claim:demo-v1-006` |
| `claim:demo-v1-003` | 姜予安 / `topic:demo-v1-lure-message` | “那条消息不是我发的。工作账号一直由陆修远和林蔓代管。” | `partial / self_protect / 1` | `fact:demo-v1-002`、`fact:demo-v1-007`、`fact:demo-v1-026` | `evidence:demo-v1-012`、`evidence:demo-v1-013` | 主线阶段不撤回；仅允许追加 `claim:demo-v1-004` | `claim:demo-v1-004`；`claim:demo-v1-008` |
| `claim:demo-v1-004` | 姜予安 / `topic:demo-v1-blue-tab-phrase` | “陆修远替我发过太多消息，他知道我怎么叫那些原件。四个字不能证明手机在谁手里。” | `true / self_protect / 2` | `fact:demo-v1-007`、`fact:demo-v1-027`、`fact:demo-v1-047` | 无直接反证 | `ALL[E(evidence:demo-v1-ambiguous-last-edit),T(topic:demo-v1-blue-tab-phrase)]`；不改变防御状态 | `claim:demo-v1-008` |
| `claim:demo-v1-005` | 姜予安 / `topic:demo-v1-tang-departure` | “唐栀在我最需要她时自己走了。” | `mistaken / inform / 1` | `fact:demo-v1-053` | `evidence:demo-v1-018` | `ANY[E(evidence:demo-v1-018),K(fact:demo-v1-008)]` | `claim:demo-v1-006` |
| `claim:demo-v1-006` | 姜予安 / `topic:demo-v1-agency-choice` | “我签了撤权，也准备搬走。周衡想把我们所有人的伤口做成他的故事；但这不等于任何人可以替我解释接下来发生的一切。” | `true / inform / 3` | `fact:demo-v1-001`、`fact:demo-v1-006`、`fact:demo-v1-011`、`fact:demo-v1-020`、`fact:demo-v1-049` | 无 | `ANY[ALL[E(evidence:demo-v1-010),E(evidence:demo-v1-011)],ALL[E(evidence:demo-v1-020),I(intent:acknowledge-agency)]]` | `[]` |
| `claim:demo-v1-007` | 姜予安 / `topic:demo-v1-post-prison-relationship` | “他把钥匙、账号和债务都处理好了，连探视和回信也替我拒绝。他以前替我决定怎么和他在一起，现在替我决定怎么失去他。” | `true / inform / 4` | `fact:demo-v1-051`–`fact:demo-v1-052` | 无 | `ALL[S(character:demo-v1-01,phase=post-closure),ANY[I(intent:relationship-reflection),I(intent:future-concern),T(topic:demo-v1-separation)]]` | `[]` |
| `claim:demo-v1-008` | 姜予安 / `topic:demo-v1-blue-tab-phrase` | “他原来写的是‘附件’。那四个字不是他改的。你已经知道剩下的了；别让我把它再变成一份供词。” | `partial / inform / 4` | `fact:demo-v1-025`、`fact:demo-v1-042`、`fact:demo-v1-044` | 无新的独立证物 | `ALL[E(evidence:demo-v1-ambiguous-last-edit),S(character:demo-v1-01,phase=post-closure),S(character:demo-v1-01,defense=collapsed),ANY[I(intent:evidence-explanation),I(intent:gentle-doubt),I(intent:accountability-confrontation)]]`，仅由隐藏节点开放 | `[]` |
| `claim:demo-v1-009` | 陆修远 / `topic:demo-v1-cabinet` | “刚布展的旧墙没吃住固定件，柜子自己倒了。” | `false / misdirect / 1` | `fact:demo-v1-009`–`fact:demo-v1-010`、`fact:demo-v1-017`、`fact:demo-v1-034` | `evidence:demo-v1-001`、`evidence:demo-v1-005`、`evidence:demo-v1-006` | `ALL[E(evidence:demo-v1-001),E(evidence:demo-v1-006),K(fact:demo-v1-017)]` | `claim:demo-v1-015` |
| `claim:demo-v1-010` | 陆修远 / `topic:demo-v1-equipment-window` | “我只从门口确认布展，没有独自在设备间操作，也没删维护照片。” | `false / self_protect / 1` | `fact:demo-v1-017`、`fact:demo-v1-035`、`fact:demo-v1-039` | `evidence:demo-v1-004`、`evidence:demo-v1-007`、`evidence:demo-v1-008` | `ANY[ALL[E(evidence:demo-v1-004),E(evidence:demo-v1-008)],E(evidence:demo-v1-007)]` | `claim:demo-v1-015` |
| `claim:demo-v1-011` | 陆修远 / `topic:demo-v1-lure-message` | “团队账号很多人能登录。我的设备会话只能说明令牌没有退出，不能说明我知道那条消息。” | `partial / misdirect / 1` | `fact:demo-v1-002`、`fact:demo-v1-026`、`fact:demo-v1-039` | `evidence:demo-v1-012`–`evidence:demo-v1-014` | `ALL[E(evidence:demo-v1-012),E(evidence:demo-v1-013),E(evidence:demo-v1-014)]` | `claim:demo-v1-015` |
| `claim:demo-v1-012` | 陆修远 / `topic:demo-v1-motive` | “周衡在逼她做没准备好的决定，我只想拖后签约；事故和我无关。” | `partial / self_protect / 1` | `fact:demo-v1-006`、`fact:demo-v1-021`、`fact:demo-v1-039` | `evidence:demo-v1-001`、`evidence:demo-v1-007`–`evidence:demo-v1-013` | `ALL[K(fact:demo-v1-017),K(fact:demo-v1-026),K(fact:demo-v1-032)]` | `claim:demo-v1-015` |
| `claim:demo-v1-013` | 陆修远 / `topic:demo-v1-agency-choice` | “她把账号和合同全权交给我，我替她拒绝机会一直在授权范围内。” | `partial / self_protect / 1` | `fact:demo-v1-002`、`fact:demo-v1-007` | `evidence:demo-v1-011`、`evidence:demo-v1-017`–`evidence:demo-v1-018` | `ANY[E(evidence:demo-v1-017),K(fact:demo-v1-002)]` | `claim:demo-v1-016` |
| `claim:demo-v1-014` | 陆修远 / `topic:demo-v1-intercepted-opportunities` | “我只筛掉明显利用她的项目，从没让问题发生后再去救场。” | `partial / self_protect / 2` | `fact:demo-v1-007`、`fact:demo-v1-047` | `evidence:demo-v1-017`、`evidence:demo-v1-021` | `ANY[E(evidence:demo-v1-017),E(evidence:demo-v1-021)]` | `claim:demo-v1-016` |
| `claim:demo-v1-015` | 陆修远 / `topic:demo-v1-closure-confrontation` | “柜子是我处理的，重物是我让人搬的，消息也是我亲手改完发出去的。周衡走进去以前，没有第二个人参与。” | `partial / protect_other / 3` | `fact:demo-v1-017`–`fact:demo-v1-018`、`fact:demo-v1-026`、`fact:demo-v1-034`–`fact:demo-v1-041` | `fact:demo-v1-025`、`fact:demo-v1-042` 仅系统可见 | `ALL[K(fact:demo-v1-017),K(fact:demo-v1-026),K(fact:demo-v1-032),I(intent:assign-legal-responsibility)]` | `[]` |
| `claim:demo-v1-016` | 陆修远 / `topic:demo-v1-intercepted-opportunities` | “授权早就不够我做那些事。我拦过机会，也让一些小问题发生后再解决，因为我需要她把安全和我连在一起。” | `true / inform / 3` | `fact:demo-v1-002`、`fact:demo-v1-007`、`fact:demo-v1-046`–`fact:demo-v1-047` | 无 | `ANY[ALL[E(evidence:demo-v1-017),I(intent:examine-cost-of-being-needed)],S(character:demo-v1-02,willingness=ready)]` | `[]` |
| `claim:demo-v1-017` | 陆修远 / `topic:demo-v1-final-veto` | “她说要离开，也说过不需要我再替她收拾任何后果。可她在最痛的时候做的决定，不该活完她的后半生。我可以让她恨我，但不能让那一晚替她决定余生。” | `true / inform / 3` | `fact:demo-v1-014`、`fact:demo-v1-051`、`fact:demo-v1-054` | 无 | `ALL[E(evidence:demo-v1-023),I(intent:challenge-final-veto)]` | `[]` |
| `claim:demo-v1-018` | 陆修远 / `topic:demo-v1-prison-refusal` | “不翻供、不见她、不回信，是我认罪的一部分。只要我还给她回头的机会，她就会把我的代价重新背回去。” | `true / protect_other / 4` | `fact:demo-v1-052`、`fact:demo-v1-054` | 无 | `ALL[S(character:demo-v1-01,phase=post-closure),E(evidence:demo-v1-024)]`；通过预留声明披露，不再次盘问陆修远 | `[]` |
| `claim:demo-v1-019` | 唐栀 / `topic:demo-v1-private-entry` | “我按邀请时间来的，没有提前碰过工作室文件。” | `false / self_protect / 1` | `fact:demo-v1-015`、`fact:demo-v1-037` | `evidence:demo-v1-015` | `ANY[E(evidence:demo-v1-015),K(fact:demo-v1-015)]` | `claim:demo-v1-022` |
| `claim:demo-v1-020` | 唐栀 / `topic:demo-v1-tang-departure` | “要求彻底断联的是予安本人，我只是尊重她。” | `mistaken / avoid_shame / 1` | `fact:demo-v1-055` | `evidence:demo-v1-018` | `ALL[E(evidence:demo-v1-018),I(intent:separate-guilt-from-consent)]` | `claim:demo-v1-022` |
| `claim:demo-v1-021` | 唐栀 / `topic:demo-v1-isolation-authorization` | “三个月隔离后来继续，是因为她一直需要安静；我没有把决定权交给谁。” | `partial / self_protect / 2` | `fact:demo-v1-008`、`fact:demo-v1-055` | `evidence:demo-v1-018` | `ANY[E(evidence:demo-v1-018),K(fact:demo-v1-008)]` | `claim:demo-v1-022` |
| `claim:demo-v1-022` | 唐栀 / `topic:demo-v1-isolation-authorization` | “我只签过三个月，也交过应急权限。我提前复制了文件，却没有勇气当面确认那条断联消息。” | `true / inform / 3` | `fact:demo-v1-008`、`fact:demo-v1-015`、`fact:demo-v1-037`、`fact:demo-v1-055` | 无 | `ANY[ALL[E(evidence:demo-v1-015),E(evidence:demo-v1-018)],S(character:demo-v1-03,willingness=ready)]` | `[]` |
| `claim:demo-v1-023` | 林蔓 / `topic:demo-v1-backstage-work` | “我只做账号运营，没替她完成作品，也没动过柜子里的重东西。” | `false / avoid_shame / 1` | `fact:demo-v1-005`、`fact:demo-v1-018`、`fact:demo-v1-038` | `evidence:demo-v1-009`、`evidence:demo-v1-019` | `ANY[E(evidence:demo-v1-009),E(evidence:demo-v1-019)]` | `claim:demo-v1-026` |
| `claim:demo-v1-024` | 林蔓 / `topic:demo-v1-backend-leak` | “我和周衡没有私下交易，也没给过他内部材料。” | `false / self_protect / 1` | `fact:demo-v1-023`、`fact:demo-v1-038` | `evidence:demo-v1-016` | `ANY[E(evidence:demo-v1-016),K(fact:demo-v1-023)]` | `claim:demo-v1-026` |
| `claim:demo-v1-025` | 林蔓 / `topic:demo-v1-discovery` | “大家一起进去的，我没有先听见，也没有先碰现场。” | `false / self_protect / 1` | `fact:demo-v1-033`、`fact:demo-v1-038` | `evidence:demo-v1-004` | `ALL[E(evidence:demo-v1-004),I(intent:separate-discovery-from-cause)]` | `claim:demo-v1-026` |
| `claim:demo-v1-026` | 林蔓 / `topic:demo-v1-responsibility` | “我替她画过，也按陆修远要求搬过上层样品、汇报过行动。我把目录给了周衡，出事后因为怕是自己害死他才删聊天；但我不知道柜子已经不安全。” | `true / inform / 3` | `fact:demo-v1-005`、`fact:demo-v1-018`、`fact:demo-v1-023`、`fact:demo-v1-033`、`fact:demo-v1-038`、`fact:demo-v1-056` | 无 | `ANY[ALL[E(evidence:demo-v1-009),E(evidence:demo-v1-016)],S(character:demo-v1-04,willingness=ready)]` | `[]` |

口供可见性映射：`claim:demo-v1-008` 在案件包中使用 `visibility=system`，只作为 `hidden-truth:demo-v1-final-veto` 的奖励开放；其余 `25` 条口供使用 `visibility=discoverable`。公开口供的 `relatedFactIds` 不包含 `F012/F013/F024/F025/F036/F042/F043/F044/F045` 等系统事实；表内“反证”若涉及隐藏事实，只作为作者审查依据，并由 `07` 中的系统矛盾编码，不写入公开口供的 `relatedFactIds`。

## 口供知识一致性审查

| 检查 | 结果 | 结论 |
|---|---|---|
| 谁知道共同计划 | 只有姜予安与陆修远知道 `fact:demo-v1-012`–`fact:demo-v1-014`、`fact:demo-v1-024`–`fact:demo-v1-025`；唐栀、林蔓不得暗示“挡罪”或“实际发送者” | 通过 |
| 陆修远认罪为何不是知识泄露 | `claim:demo-v1-015` 只披露其真实准备、主责和“独自发送”假版本；`fact:demo-v1-025`、`fact:demo-v1-042` 始终不进入主线披露包 | 通过 |
| 姜予安为何能应对旧证物 | 她知道自己改写发送，也知道陆修远长期模仿；主线只开放真实但不排他的 `claim:demo-v1-004`，不开放隐藏承认 | 通过 |
| 误信是否被写成故意说谎 | 唐栀离场、姜予安被抛弃、林蔓被清退均使用 `mistaken` 或主观信念事实，不把认知错误当恶意 | 通过 |
| 错误口供是否有动机 | 姜予安保护执行秘密；陆修远先自保后保护姜予安；唐栀保护版权正当性；林蔓害怕误杀和职业毁灭 | 通过 |
| 替代口供是否依赖唯一句式 | 条件使用证物、事实、人物状态和规范化意图；玩家无需复述表格原句 | 通过 |
| AI 是否可临时增加谎言 | 全部影响法律、事件或人物判断的主张已预设；NPC Actor只能改写已开放 claim，不得新增发送者、动机、时间或证物意义 | 通过 |
| 周衡是否拥有上帝视角 | 他只知道公开材料、商业冲突和消息表面来源，不知道危险或设备持有人 | 通过 |

## 证据清单

全部证据 `playerVisibleAfterDiscovery=true`、`visibility=discoverable`。情绪含义只用于后续人物映射，不赋予证物额外事实权。`—` 在案件包中映射为空数组。

| Evidence ID | 类型与名称 | 可观察描述 | sceneId / 发现条件 | supportsFactIds | contradictsClaimIds | 情绪含义 |
|---|---|---|---|---|---|---|
| `evidence:demo-v1-001` | 物理：柜体安全状态检查 | 固定孔位无自然拉脱特征，真实固定件缺失，防倾倒机构有新鲜人为异常，负载和柜脚状态不符合验收记录 | `scene:demo-v1-equipment` / `[]` | `fact:demo-v1-009`、`fact:demo-v1-017`、`fact:demo-v1-031` | `claim:demo-v1-009`、`claim:demo-v1-012` | 事故不是偶发；陆修远的冷静准备开始物化 |
| `evidence:demo-v1-002` | 物理：死因与现场几何 | 伤情、受力位置和倾倒方向一致；未见中毒、药物、事前殴打或第二致死来源 | `scene:demo-v1-equipment` / `ALL[E(evidence:demo-v1-001)]` | `fact:demo-v1-031`–`fact:demo-v1-032` | — | 把四人的隐瞒与唯一死因分开 |
| `evidence:demo-v1-003` | 影像：`16:16` 布展短视频 | 画面边缘显示柜体固定标记完整、位置正常，时间元数据连续 | `scene:demo-v1-work` / `ANY[T(topic:demo-v1-timeline),I(intent:review-media)]` | `fact:demo-v1-016` | `claim:demo-v1-009`、`claim:demo-v1-010` | 姜予安的作品意外成为时间锚 |
| `evidence:demo-v1-004` | 影像：内走廊出入序列 | 可还原唐栀在创作区、陆修远独处设备间、陆与林装载、周衡最后进入及林蔓先发现；不拍生活区内部 | `scene:demo-v1-corridor` / `[]` | `fact:demo-v1-015`、`fact:demo-v1-017`–`fact:demo-v1-019`、`fact:demo-v1-030`、`fact:demo-v1-033` | `claim:demo-v1-010`、`claim:demo-v1-019`、`claim:demo-v1-025` | 排除唐栀、林蔓单独准备，也保留生活区持机人的 `5%` 空白 |
| `evidence:demo-v1-005` | 文书：安装验收单与原始照片 | 三日前记录固定、水平和安全机构合格，陆修远以布展负责人身份确认 | `scene:demo-v1-workstation` / `ANY[E(evidence:demo-v1-003),I(intent:check-maintenance)]` | `fact:demo-v1-009`–`fact:demo-v1-010` | `claim:demo-v1-009` | 他的可靠身份反过来锁定知情 |
| `evidence:demo-v1-006` | 物理：不匹配的旧固定件 | 柜后旧件尺寸、漆层和孔位不匹配，也没有对应的新鲜墙体残留 | `scene:demo-v1-equipment` / `ALL[E(evidence:demo-v1-001)]` | `fact:demo-v1-034` | `claim:demo-v1-009` | “及时救场”第一次呈现为现场改写 |
| `evidence:demo-v1-007` | 数字：维护相册删除与缓存 | `20:21` 删除安装照片，操作会话属于陆修远设备；缓存保留缩略图和删除时间 | `scene:demo-v1-workstation` / `ANY[E(evidence:demo-v1-005),I(intent:recover-deleted-record)]` | `fact:demo-v1-035` | `claim:demo-v1-010`、`claim:demo-v1-012` | 急救混乱中仍按计划执行，显示其冷静彻底 |
| `evidence:demo-v1-008` | 物理：维修包材料残留 | 陆修远维修包中的布料附有与柜后新鲜异常相符的材料残留；需结合窗口和现场判断 | `scene:demo-v1-living` / `ALL[E(evidence:demo-v1-001),E(evidence:demo-v1-004)]` | `fact:demo-v1-017` | `claim:demo-v1-010` | 日常照护工具被用于危险准备 |
| `evidence:demo-v1-009` | 文书：上层装载工作单 | 林蔓工作单记录陆修远临时要求把较重样品移到指定上层，时间位于其独处窗口后 | `scene:demo-v1-workstation` / `ANY[T(topic:demo-v1-backstage-work),I(intent:reconstruct-loading)]` | `fact:demo-v1-018` | `claim:demo-v1-023`、`claim:demo-v1-012` | 林蔓从嫌疑人还原为被使用的执行组件 |
| `evidence:demo-v1-010` | 数字与文书：“复出真相”材料包 | 包含恢复、账号、代笔、版权材料和周衡“取消合作也会公开”的文字 | `scene:demo-v1-workstation` / `[]` | `fact:demo-v1-006`、`fact:demo-v1-011` | `claim:demo-v1-002`、`claim:demo-v1-012` | 同时给姜予安、陆修远和其他两人形成真实压力 |
| `evidence:demo-v1-011` | 文书：回归合同与撤权通知 | 含本人签名、撤销代理、直接签约和账号审计条款；不指示任何人进入设备间 | `scene:demo-v1-equipment` / `[]` | `fact:demo-v1-002`、`fact:demo-v1-020`–`fact:demo-v1-021` | `claim:demo-v1-001`、`claim:demo-v1-013` | 姜予安的自主决定也形成表面动机 |
| `evidence:demo-v1-012` | 数字：周衡手机中的诱导消息 | 收件端保留正文、时间和指向上层抽屉“蓝签原页”的秘密取件要求；表面发送者是姜予安账号 | `scene:demo-v1-equipment` / `[]` | `fact:demo-v1-030` | — | 账号再次替姜予安说话，也把物理陷阱与最后诱导连接；本身不证明操作者 |
| `evidence:demo-v1-013` | 数字：团队账号设备会话 | 诱导消息来自陆修远长期使用的设备令牌；记录明确不包含实际持机人 | `scene:demo-v1-workstation` / `ALL[E(evidence:demo-v1-012)]` | `fact:demo-v1-026` | — | 主线稳定指向陆修远设备，同时公平保留发送者空白 |
| `evidence:demo-v1-ambiguous-last-edit` | 数字：诱导末句草稿快照 | 自动保存显示末句由“旧授权附件”改为“蓝签原页”；措辞符合姜予安习惯，也在陆修远可模仿范围内 | `scene:demo-v1-workstation` / `ALL[E(evidence:demo-v1-013)]`，与设备会话同批自动入卷 | `fact:demo-v1-027` | — | 允许敏锐玩家轻微怀疑姜予安，但不形成系统矛盾或法律证明 |
| `evidence:demo-v1-014` | 影像：消息发出后的公开画面 | `20:00` 后陆修远持有手机，四名 NPC 均在展示区或相邻公开区域；生活区 `19:54–19:56` 无影像 | `scene:demo-v1-display` / `ANY[T(topic:demo-v1-lure-message),I(intent:verify-device-possession)]` | `fact:demo-v1-028`–`fact:demo-v1-029` | — | 只证明消息发出后设备在陆修远手中和致死链延迟生效，不证明发送瞬间持机人 |
| `evidence:demo-v1-015` | 数字与文书：唐栀复制记录 | 创作区影像、文件元数据和副本编号证明她提前复制旧项目，位置不在设备间 | `scene:demo-v1-work` / `ANY[T(topic:demo-v1-private-entry),I(intent:check-version-history)]` | `fact:demo-v1-004`、`fact:demo-v1-015`、`fact:demo-v1-037` | `claim:demo-v1-019` | 正当版权与越权手段并存，但不制造第二致死链 |
| `evidence:demo-v1-016` | 数字：林蔓与周衡聊天及目录副本 | 恢复记录显示材料交换、模糊承诺和案后删除；内容不涉及柜体或诱导消息 | `scene:demo-v1-workstation` / `ANY[T(topic:demo-v1-backend-leak),I(intent:recover-deleted-chat)]` | `fact:demo-v1-023`、`fact:demo-v1-038` | `claim:demo-v1-024` | 职业诉求与泄露责任同时曝光 |
| `evidence:demo-v1-017` | 数字：被截留机会导出记录 | 多条机会由陆修远代为拒绝或延后，部分发生在姜予安已恢复工作后 | `scene:demo-v1-workstation` / `ANY[E(evidence:demo-v1-011),T(topic:demo-v1-intercepted-opportunities)]` | `fact:demo-v1-002`、`fact:demo-v1-007`、`fact:demo-v1-047` | `claim:demo-v1-013`–`claim:demo-v1-014` | 把伪选择从人物评价变成可核验记录 |
| `evidence:demo-v1-018` | 文书：三个月隔离与断联原始链 | 三个月备忘、账号交接、断联消息和后续延长记录并列，显示临时共同决定如何变成陆修远单方常态 | `scene:demo-v1-workstation` / `ANY[T(topic:demo-v1-isolation-authorization),I(intent:compare-message-origin)]` | `fact:demo-v1-008`、`fact:demo-v1-053`、`fact:demo-v1-055` | `claim:demo-v1-005`、`claim:demo-v1-020`–`claim:demo-v1-021` | 姜予安和唐栀的被抛弃叙事同时松动 |
| `evidence:demo-v1-019` | 数字：恢复期作品版本链 | 图层、修改时间和色彩习惯区分姜予安、林蔓及共同完成范围 | `scene:demo-v1-workstation` / `ANY[T(topic:demo-v1-backstage-work),I(intent:attribute-work)]` | `fact:demo-v1-005`、`fact:demo-v1-056` | `claim:demo-v1-023` | 林蔓的劳动被看见，也迫使姜予安承担旧债 |
| `evidence:demo-v1-020` | 关系证物：《第二种握法》原作 | 相同照护物在成对画面中既支撑手腕又阻挡出口，落款与独立租约时间相连 | `scene:demo-v1-work` / `ANY[T(topic:demo-v1-relationship),I(intent:ask-about-choice)]` | `fact:demo-v1-049` | — | 爱陆修远与拒绝其控制可以同时成立 |
| `evidence:demo-v1-021` | 数字：照护档案与救场对照 | 记录从恢复数据扩展到联系人、拒绝理由、伪选择和预写回复；若干遗漏通知与随后救场可按时间对应 | `scene:demo-v1-workstation` / `ALL[E(evidence:demo-v1-017),I(intent:review-care-boundary)]` | `fact:demo-v1-046`–`fact:demo-v1-047` | `claim:demo-v1-014`、`claim:demo-v1-016` | 被珍视的细节也是被预测和校正的材料 |
| `evidence:demo-v1-022` | 数字：离开预案 | 分别列出唐栀、林蔓、周衡三条独立出口及使其失效的策略，部分已执行 | `scene:demo-v1-workstation` / `ALL[E(evidence:demo-v1-021),T(topic:demo-v1-final-veto)]` | `fact:demo-v1-048`、`fact:demo-v1-054` | `claim:demo-v1-017` | 所有人在他眼中都变成可计算变量 |
| `evidence:demo-v1-023` | 文书：无我移交包 | 包含账号、原始文件、债务和生活资源移交，并明确承认姜予安能独立生活；更新时间始于案发前夜 | `scene:demo-v1-living` / `ALL[E(evidence:demo-v1-021),ANY[E(evidence:demo-v1-020),E(evidence:demo-v1-022)],I(intent:separate-love-from-control)]` | `fact:demo-v1-014`、`fact:demo-v1-050`–`fact:demo-v1-051` | `claim:demo-v1-017` | 最温柔的准备证明他不是不相信她能走，而是不允许她自己决定怎么走 |
| `evidence:demo-v1-024` | 文书：退回的探视与来信处理 | 结案结果段保留陆修远拒绝翻供、探视和来信回应的固定记录及其预留说明 | `scene:demo-v1-living` / `S(character:demo-v1-01,phase=post-closure)` | `fact:demo-v1-052` | — | 为感情、离别和未来宽入口提供事实锚，不直接证明执行者 |

## 证据分层与非万能检查

| 结论 | 至少需要的证据类型 | 为什么单条不足 |
|---|---|---|
| 死亡由人为柜体倾倒造成 | `evidence:demo-v1-001` + `evidence:demo-v1-002` + `evidence:demo-v1-005` | 现场异常不能单独排除其他死因，死因也不能单独证明验收后人为改变 |
| 危险状态由陆修远准备 | `evidence:demo-v1-003` / `evidence:demo-v1-005` + `evidence:demo-v1-004` + `evidence:demo-v1-008` / `evidence:demo-v1-009` | 时间锚、机会、物理连接和定向装载各覆盖不同环节 |
| 周衡被定向诱导 | `evidence:demo-v1-012` + `evidence:demo-v1-013` + `evidence:demo-v1-014` | 收件消息只给账号，设备只给会话，公开画面只证明发送后占有和延迟结构 |
| 事故说是主动伪装 | `evidence:demo-v1-005` + `evidence:demo-v1-006` + `evidence:demo-v1-007` | 验收、错误固定件和删除行为交叉后才能证明掩盖 |
| 姜予安是实际发送者 | 主线没有任何证据组合能直接证明；`evidence:demo-v1-ambiguous-last-edit` 只能与结案状态、人物窗口和相关意图共同触发固定隐藏事实 | 措辞可被陆修远模仿，设备属于他，现场无目击；禁止把旧证物升级成万能证据 |
| 陆修远的最终否决 | `evidence:demo-v1-020` + `evidence:demo-v1-021` + `evidence:demo-v1-022` / `evidence:demo-v1-023` / `evidence:demo-v1-024` | 任一材料只显示爱情、控制、移交或拒绝的一面，不能单独形成完整认知变化 |

`evidence:demo-v1-ambiguous-last-edit` 与 `evidence:demo-v1-020`–`evidence:demo-v1-024` 不得进入 `TruthGraph.validEvidenceSets` 的最低法律组合。模糊证物虽然在主线保证发现，也只支持 `fact:demo-v1-027`，不直接支持 `fact:demo-v1-042`。

## 阶段结论

- 任务 `5.4`：五名事件参与者的亲历、听说、推断、误信、怀疑、未知和主动隐瞒已锁定。
- 任务 `5.5`：已分配 `26` 条 `claim:`，记录说话者、主题、真伪、目的、事实、反证、披露层级、条件和替代口供。
- 任务 `5.6`：知识越权、时间越权、无动机撒谎和运行时临时编谎检查通过；陆修远的独自认罪明确为 `partial`。
- 任务 `6.1`：已分配 `25` 项 `evidence:`，覆盖物理、影像、数字、文书和关系证物，并记录世界内来源、可观察描述、场景、发现条件及支持/反驳对象。
- 后续结果：`07`–`08` 已完成矛盾图、调查方向、主线恢复路径、三层闭环和“蓝签原页”人物节点形式化，并通过最终事实锁与仓库验收复核。
