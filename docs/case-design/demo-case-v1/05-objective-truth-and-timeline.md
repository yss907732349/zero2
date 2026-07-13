# Demo 案件 V1 客观真相与时间线

| 字段 | 值 |
|---|---|
| 文档版本 | `1.0.0-locked` |
| 状态 | `双层责任客观真相已通过最终事实锁` |
| 来源 | 已通过人物质量门的 `02-creative-intent.md`、`03-character-bibles.md`、`04-relationship-network.md`；OpenSpec change `design-demo-case-v1` |
| 审核人 | `内部逻辑审查；用户最终确认` |
| 审核状态 | `通过；物理机制、法律证据充分性与隐藏节点已复测，2026-07-13 纳入最终事实锁` |
| 创建日期 | `2026-07-10` |
| 最近更新 | `2026-07-13` |

## 真相锁摘要

| 项目 | 唯一客观结论 |
|---|---|
| 案发日 | `2026-10-17`，虚构城市临江市 |
| 死者 | `entity:demo-v1-zhou-heng` 周衡，38 岁，内容出版人与项目制片人 |
| 法律主责人 | `character:demo-v1-02` 陆修远；`TruthGraph.culpritId` 映射此人 |
| 隐藏实际执行者 | `character:demo-v1-01` 姜予安；她明知物理陷阱已成立，亲自改写并发送诱导消息，完成最后的故意执行动作 |
| 唯一致死机制 | 陆修远解除设备间五屉重型档案柜的固定与防倾倒安全状态，安排上层装载并放入取件目标；周衡按诱导消息拉开上层抽屉后，柜体倾倒并造成致命挤压 |
| 陆修远的事前参与 | 他在死亡前已识别姜予安的杀意，有能力阻止，却主动完成危险准备、提供发送设备、目睹并允许诱导消息发出，随后伪装现场和删除记录 |
| 姜予安的最后动作 | 她在陆修远手机上把诱导草稿的末句改成自己惯用的“蓝签原页”，再从本人工作账号发送给周衡，引导其秘密进入设备间取件 |
| 主线法律结论 | 玩家不需要知道谁实际按下发送键，也能凭危险准备、唯一窗口、陆修远设备会话、定向取件、掩盖和其后认责，正确证明陆修远应承担主要法律责任 |
| 法律结案时事件还原 | `95%`；物理机制、陆修远的准备与掩盖均已还原，只把“他提供手机并目睹姜予安发送”近似为“他独自发送” |
| 模糊旧证物 | `evidence:demo-v1-ambiguous-last-edit`：团队账号草稿快照显示末句由“旧授权附件”改成“蓝签原页”；措辞符合姜予安习惯，但陆修远也长期掌握并模仿其表达，不能证明操作者身份 |
| 宝箱后事件还原 | `100%`；姜予安完成最后诱导、陆修远主动接管全部罪责的事实被揭示，但不撤销其已经成立的主责 |
| 开放法律结果 | 旧证物来源不排他、设备属于陆修远、没有独立目击或操作者记录，姜予安只作非明确的角色内承认，陆修远拒绝翻供；现有材料不足以立即追诉姜予安，是否重启调查保持开放 |

本文件中的客观世界已通过任务 `8.7` 和用户最终事实锁。后续口供、证据、调查设计与正式案件包必须服从同一世界，不得在派生文档或案件包中静默改变责任、执行分工、物理机制或结局。

## 场景与关键实体

| ID | 名称 | 客观用途与后续映射 |
|---|---|---|
| `scene:demo-v1-display` | 展示区 | 私人复工预展；中心事件发生时四名 NPC 的公开位置来源 |
| `scene:demo-v1-work` | 创作区 | 姜予安新作、唐栀复制旧项目文件、周衡材料包的调查入口 |
| `scene:demo-v1-living` | 生活区 | 陆修远把手机交给姜予安、结案后爱情与离别话题的关系场所 |
| `scene:demo-v1-corridor` | 内走廊 | 连接展示区与设备间；固定视角只记录出入，不记录生活区内部 |
| `scene:demo-v1-equipment` | 设备间 | 重型档案柜、合同原页与中心事件现场 |
| `scene:demo-v1-workstation` | 共享工作终端 | 团队账号、维护相册、消息草稿快照和文件版本调查入口 |
| `entity:demo-v1-zhou-heng` | 周衡 | 死者；后续以事实和证物引用，不作为可对话主要角色 |
| `object:demo-v1-cabinet` | 五屉重型档案柜 | 唯一致死物理载体；案件包阶段映射为多项物理证据 |
| `account:demo-v1-jiang-public` | 姜予安工作账号 | 团队收件箱支持多设备会话和草稿自动保存；姜予安、陆修远、林蔓历史上拥有不同权限 |
| `device:demo-v1-lu-phone` | 陆修远手机 | 诱导消息发送会话来源；设备记录不等于当时持机人身份 |
| `message:demo-v1-lure` | 诱导消息 | 指向设备间上层抽屉的“蓝签原页”，连接物理陷阱与最后执行动作 |
| `document:demo-v1-return-package` | “复出真相”材料包 | 周衡准备公开的恢复、代笔、版权和控制材料；姜予安杀意来源 |
| `document:demo-v1-direct-contract` | 回归合同与撤权通知 | 姜予安恢复本人签约、撤销陆修远代理的文书 |
| `document:demo-v1-care-archive` | 照护与行为档案 | 从真实照护记录扩展为风险分级、伪选择、预写回复与离开预案 |

这些 `object:`、`account:`、`device:`、`message:` 和 `document:` ID 是蓝图实体标识。任务 `8.6` 必须将其无歧义映射到 `Evidence`、`Fact.entityIds` 或描述字段；不得假设领域 schema 已存在独立实体表。

## 唯一致死机制

### 正常安全状态

设备间使用五屉重型钢制档案柜存放样书、金属背板样品和签约原件。案发前三日，柜体已完成墙体固定、水平检查和防倾倒互锁验收；固定与安全机构有效时，成年人正常打开单个抽屉不会造成倾倒。

### 姜予安形成杀意

案发前夜，周衡把“复出真相”材料包发给姜予安，并明确表示即使合作取消，也会把伤情恢复、账号控制、恢复期代笔和旧版权争议包装成公开内容，以维护项目投入和舆论优势。姜予安判断放弃合同无法阻止公开，决定利用刚完成验收的档案柜制造取件事故，并原本准备由自己承担后果。

她查看维护相册和上层原件位置，写过一条未发送的取件草稿。陆修远通过持续保留的账号与行为监控发现这些异常，结合她的措辞和行动顺序准确识别其杀意。他没有报警、制止或让现场恢复安全，而是把计划接管为“她完成选择、我承担未来”的共同安排。

### 陆修远的物理准备

陆修远在安全状态最后确认后的独处窗口中，有意解除柜体固定和防倾倒安全状态，并把真实授权原页放入标记的上层抽屉。他随后让林蔓在不知情的情况下把较重样品移到上层。设计只锁定可验证的安全状态变化，不记录可复制的工具步骤、角度、载荷参数或破坏教程。

完成准备后，柜体在抽屉闭合时仍保持直立，不会自行伤人。只有目标人物按消息走到柜前并拉开指定上层抽屉，倾覆条件才会转化为致命结果。

### 姜予安的最后执行

`19:54`，陆修远在生活区解锁自己的手机并打开姜予安工作账号的团队收件箱，把已经写好的取件草稿交给她。他知道她准备做什么，有现实能力拿回手机或通知周衡，却选择旁观。

姜予安把末句“旧授权附件”改为自己和周衡都熟悉的“蓝签原页”，再亲自发送。该称呼使周衡相信消息来自本人，并愿意在不惊动陆修远的情况下立即取件。发送是计划中最后一个由行为人主动完成的故意动作；周衡随后正常打开抽屉只是被预设和诱导的受害者行为。

### 物理结果与掩盖

周衡打开上层抽屉后，失去固定和防倾倒安全状态的柜体向前倾倒，将其压在柜体与固定货架之间。墙体孔位、真实固定件缺失、防倾倒机构新鲜异常、负载变化、柜脚和地面痕迹能够共同区分“自然拉脱”与“验收后被人为解除”。

陆修远在发现现场后放下一个不匹配孔位的旧固定件，率先把事故解释为旧墙拉脱；随后删除维护相册中的验收照片，但云端删除记录和缓存缩略图仍在。他掌握并保留发送设备，之后又用一份包含大量真实细节的认罪，把“我准备、提供设备并允许她发送”改写成“我独自准备并发送”。

## 双层责任为何成立

| 问题 | 锁定回答 |
|---|---|
| 陆修远是否只是事后顶罪 | 否。他在死亡前识别计划、解除安全状态、安排负载、放置取件目标、提供发送设备、目睹并允许诱导发出，且有多次现实制止机会 |
| 谁完成最后故意执行动作 | 姜予安。她明知陷阱成立，亲自修改并发送足以令周衡进入危险位置的消息 |
| 谁是 `culpritId` | 陆修远。本案把该字段定义为法律闭环中应被正确指认、并由主线证据独立证明主要责任的人，不等同“唯一按下发送键的人” |
| 隐藏事实会否洗清陆修远 | 不会。姜予安发送消息只补全共同执行分工；陆修远的危险准备、共同故意、现实控制力、因果贡献和掩盖均保持不变 |
| 为什么主线可停在 95% | 主线对物理机制和陆修远主责的判断正确，只把设备控制者近似为实际发送者；这一差异不改变法律指认，却改变人物与完整事件理解 |
| 为什么姜予安暂时不被追诉 | 模糊措辞不是唯一身份特征；陆修远长期模仿她且设备属于他；没有独立操作者记录或目击；结案后互动不形成清晰、可核验、可独立佐证的正式自白 |

法律措辞属于本案虚构法域的内容合同，不构成现实法律意见。后续推理公平门必须继续验证：即使完全移除 `fact:demo-v1-024`、`fact:demo-v1-025`、`fact:demo-v1-027` 和全部隐藏节点奖励，陆修远的主责仍能由主线事实与至少一组证据独立闭合。

## 现实合理性边界

- [OSHA 成人档案柜倾倒死亡事故记录](https://www.osha.gov/ords/imis/accidentsearch.accident_detail?id=200631463)记录了未固定、上部装载的五屉档案柜倾倒并将成年人挤压致死的事故。
- [CPSC 家具倾倒与锚固研究](https://www.cpsc.gov/s3fs-public/pdfs/Tipover-Prevention-Project-Anchors-without-Tools.pdf)说明家具稳定性、抽屉伸出和锚固措施之间存在可验证的力学关系。
- [档案柜厂商装配与使用说明](https://static.globalindustrial.com/products/pdf/65856-hirsh-industries-inc/695761.pdf)要求稳定装载并警告不得破坏防止多抽屉开启的安全机构。
- 上述来源只证明风险类别，不证明本案虚构柜体的具体参数。案件包录入前仍需独立物理复核；面向玩家只提供可观察痕迹和因果结论，不提供复现参数。

## 唯一客观时间线

| 阶段 | 时间 | 事实 ID | 客观事件 |
|---|---|---|---|
| 长期前因 | 事故后十八个月 | `fact:demo-v1-001`–`fact:demo-v1-008` | 姜予安恢复决定能力；陆修远从真实照护扩展到伪选择、账号与人际控制；唐栀、林蔓分别卷入授权和无名劳动 |
| 柜体验收 | `2026-10-14 15:20` | `fact:demo-v1-009`、`fact:demo-v1-010` | 档案柜完成固定、水平与互锁验收，正常取件不会倾倒 |
| 材料威胁 | `2026-10-16 22:18` | `fact:demo-v1-011` | 姜予安收到周衡的“复出真相”材料包和公开威胁 |
| 杀意形成 | `22:24–22:37` | `fact:demo-v1-012`、`fact:demo-v1-013` | 姜予安决定制造取件事故；陆修远通过监控痕迹识别其计划并选择接管后果 |
| 无我移交 | `23:10 后` | `fact:demo-v1-014` | 陆修远开始完成账号、文件、债务和生活资源移交，预先接受自己将从她未来消失 |
| 唐栀越权 | `2026-10-17 16:02–16:11` | `fact:demo-v1-015` | 唐栀提前进入创作区复制旧项目文件，没有进入设备间 |
| 安全确认 | `16:16` | `fact:demo-v1-016` | 姜予安布展短视频仍显示柜体固定标记完整、位置正常 |
| 危险准备 | `16:22–16:41` | `fact:demo-v1-017` | 陆修远独自解除固定和防倾倒状态，放入取件原页 |
| 借手装载 | `16:44–16:55` | `fact:demo-v1-018` | 林蔓按陆修远要求把较重样品移至上层，不知道安全状态已失效 |
| 现场封闭 | `16:56–20:06` | `fact:demo-v1-019` | 此后无人进入设备间，直到周衡按消息到达 |
| 撤权与再威胁 | `18:12–19:24` | `fact:demo-v1-020`、`fact:demo-v1-021` | 姜予安签署撤权；周衡分别向她和陆修远确认会公开审计材料 |
| 两条侧线 | `19:31–19:48` | `fact:demo-v1-022`、`fact:demo-v1-023` | 唐栀就版权争执；林蔓与周衡的材料交易破裂，二人均未接触设备间 |
| 最后执行 | `19:54–19:56` | `fact:demo-v1-024`–`fact:demo-v1-027` | 陆修远提供手机并旁观；姜予安改写“蓝签原页”并发送。系统只留下陆修远设备会话和模糊末句快照 |
| 表面不在场 | `20:00–20:10` | `fact:demo-v1-028`、`fact:demo-v1-029` | 陆修远取回手机；预展画面显示四名 NPC 均在展示区或相邻公开区域 |
| 中心事件 | `20:06–20:08` | `fact:demo-v1-030`–`fact:demo-v1-032` | 周衡按消息进入设备间、打开上层抽屉，柜体倾倒并造成致命挤压 |
| 发现与掩盖 | `20:10–20:21` | `fact:demo-v1-033`–`fact:demo-v1-035` | 林蔓发现现场；陆修远放置错误固定件并删除验收照片 |
| 四人口供 | `20:30 后` | `fact:demo-v1-036`–`fact:demo-v1-040` | 四人分别隐瞒执行、越权、泄露或准备；陆修远最终给出几乎完全真实的独自认罪 |
| 法律结案 | 调查完成与结果段 | `fact:demo-v1-041`、`fact:demo-v1-043` | 玩家正确指认陆修远；其主责成立并在结局段确认入狱，事件还原度为 `95%` |
| 隐藏真相 | 法律结案后 | `fact:demo-v1-042`、`fact:demo-v1-044`、`fact:demo-v1-045` | 姜予安在人物窗口中重新面对旧证物，玩家确认实际发送者，但没有形成可立即追诉的新证据 |
| 人物深层 | 可在结案前后逐步发现 | `fact:demo-v1-046`–`fact:demo-v1-056` | 行为档案、风险分级、离开预案、无我移交和四人的误信解释关系代价 |

## 原子事实表

`source / truthLevel / visibility` 使用当前 V3 枚举。真相层级是蓝图审查标签：`法律必要`、`事件还原`、`人物理解` 或 `主观信念`。

`contradicts` 列中的 `hypothesis:` 同时承担创作反方审阅标签。只有 `07` 的 `TruthGraph.alternativeHypotheses` 明确声明的八个 ID 是运行时引用；其余 `hypothesis:` 标签不得写入正式 `Fact.contradicts`。完整过滤规则见 `08` 的 `Fact` 映射。

| Fact ID | 类别 | 原子陈述 | 时间 / 地点 | 实体 | source / truthLevel / visibility | 真相层级 | supports | contradicts |
|---|---|---|---|---|---|---|---|---|
| `fact:demo-v1-001` | character | 姜予安的手部损伤处于稳定恢复期，认知、理解与决定能力完整，已能独立生活和创作 | 案发前 / `scene:demo-v1-work` | `character:demo-v1-01` | `objective / objective / discoverable` | 人物理解 | `arc:demo-v1-01` | `hypothesis:demo-v1-incapable` |
| `fact:demo-v1-002` | relationship | 姜予安曾授权陆修远管理账号、合同和日程，授权可撤回且不包含替本人作永久决定 | 十八个月内 / 多场景 | `character:demo-v1-01`；`character:demo-v1-02` | `objective / objective / discoverable` | 事件还原 | `fact:demo-v1-020`；`arc:demo-v1-02` | `hypothesis:demo-v1-permanent-consent` |
| `fact:demo-v1-003` | relationship | 陆修远的照护、卖房、辞职、债务承担和工具改造均真实发生 | 十八个月内 / `scene:demo-v1-living` | `character:demo-v1-01`；`character:demo-v1-02` | `objective / objective / discoverable` | 人物理解 | `arc:demo-v1-02` | `hypothesis:demo-v1-fake-care` |
| `fact:demo-v1-004` | relationship | 唐栀对早期作品拥有可验证的共同编辑与版权权益 | 多年前至案发日 / `scene:demo-v1-work` | `character:demo-v1-01`；`character:demo-v1-03` | `objective / objective / discoverable` | 人物理解 | `arc:demo-v1-03` | `hypothesis:demo-v1-tang-pure-extortion` |
| `fact:demo-v1-005` | relationship | 林蔓完成部分恢复期补线、上色、发布和制作工作，却未获得与劳动相称的署名 | 案发前一年 / `scene:demo-v1-workstation` | `character:demo-v1-01`；`character:demo-v1-04` | `objective / objective / discoverable` | 人物理解 | `arc:demo-v1-04` | `hypothesis:demo-v1-lin-only-assistant` |
| `fact:demo-v1-006` | object | 周衡的材料包包含伤情恢复、账号截留、恢复期代笔和旧版权争议，并计划包装为可公开交易的“复出真相” | 案发前夜 / `scene:demo-v1-workstation` | `document:demo-v1-return-package`；`entity:demo-v1-zhou-heng`；`character:demo-v1-01`；`character:demo-v1-02`；`character:demo-v1-03`；`character:demo-v1-04` | `objective / objective / discoverable` | 事件还原 | `fact:demo-v1-011`；`fact:demo-v1-012`；`arc:demo-v1-01`；`arc:demo-v1-02`；`arc:demo-v1-03`；`arc:demo-v1-04` | `hypothesis:demo-v1-random-victim` |
| `fact:demo-v1-007` | relationship | 陆修远把短期照护权限扩展为长期账号控制、联系人筛选、伪选择和行为预测，没有重新取得姜予安同意 | 十八个月内 / 多场景 | `character:demo-v1-01`；`character:demo-v1-02` | `objective / objective / discoverable` | 人物理解 | `arc:demo-v1-02`；`fact:demo-v1-047` | `hypothesis:demo-v1-neutral-care` |
| `fact:demo-v1-008` | relationship | 唐栀只同意三个月临时隔离，陆修远将其延长至十八个月并让双方误以为对方主动断联 | 事故后十八个月 / 多场景 | `character:demo-v1-01`；`character:demo-v1-02`；`character:demo-v1-03` | `objective / objective / discoverable` | 人物理解 | `arc:demo-v1-02`；`arc:demo-v1-03` | `hypothesis:demo-v1-mutual-abandonment` |
| `fact:demo-v1-009` | object | 档案柜在固定、水平和防倾倒机构有效时，正常打开单个抽屉不会倾倒 | `2026-10-14` / `scene:demo-v1-equipment` | `object:demo-v1-cabinet` | `objective / objective / discoverable` | 法律必要 | `fact:demo-v1-031`；`fact:demo-v1-041` | `hypothesis:demo-v1-unavoidable-accident` |
| `fact:demo-v1-010` | event | 柜体于案发前三日完成安装验收，固定标记、水平状态和安全机构当时均正常 | `2026-10-14T15:20:00+08:00` / `scene:demo-v1-equipment` | `object:demo-v1-cabinet`；`character:demo-v1-02` | `objective / objective / discoverable` | 法律必要 | `fact:demo-v1-016`；`fact:demo-v1-017` | `hypothesis:demo-v1-installation-error` |
| `fact:demo-v1-011` | event | 周衡把材料包发给姜予安，并明确表示取消合作也不能阻止其公开 | `2026-10-16T22:18:00+08:00` / `scene:demo-v1-workstation` | `character:demo-v1-01`；`entity:demo-v1-zhou-heng` | `objective / objective / discoverable` | 事件还原 | `fact:demo-v1-012`；`arc:demo-v1-01` | `hypothesis:demo-v1-jiang-killed-to-escape-lu` |
| `fact:demo-v1-012` | event | 姜予安在看完材料包后决定利用档案柜制造事故，并原本准备亲自承担结果 | `2026-10-16T22:24:00+08:00` / `scene:demo-v1-work` | `character:demo-v1-01`；`entity:demo-v1-zhou-heng`；`object:demo-v1-cabinet` | `objective / objective / system` | 事件还原 | `fact:demo-v1-025`；`fact:demo-v1-042` | `hypothesis:demo-v1-jiang-unaware` |
| `fact:demo-v1-013` | event | 陆修远通过账号监控、维护相册访问和姜予安删除的取件草稿识别其杀意，有现实能力制止却决定接管后果 | `2026-10-16T22:37:00+08:00` / `scene:demo-v1-workstation` | `character:demo-v1-01`；`character:demo-v1-02` | `objective / objective / system` | 事件还原 | `fact:demo-v1-014`；`fact:demo-v1-017`；`fact:demo-v1-024` | `hypothesis:demo-v1-lu-innocent-cover` |
| `fact:demo-v1-014` | event | 陆修远在案发前夜开始完成账号、文件、债务和生活资源的无我移交，预先规划自己承担法律后果 | `2026-10-16T23:10:00+08:00` / `scene:demo-v1-workstation` | `character:demo-v1-01`；`character:demo-v1-02` | `objective / objective / discoverable` | 人物理解 | `fact:demo-v1-051`；`arc:demo-v1-02` | `hypothesis:demo-v1-spontaneous-confession` |
| `fact:demo-v1-015` | event | 唐栀提前进入创作区复制旧项目文件，但没有进入设备间或接触柜体 | `2026-10-17T16:02:00+08:00` / `scene:demo-v1-work` | `character:demo-v1-03` | `objective / objective / discoverable` | 事件还原 | `arc:demo-v1-03` | `hypothesis:demo-v1-tang-alone` |
| `fact:demo-v1-016` | time | 姜予安 `16:16` 的布展短视频显示柜体固定标记完整、位置正常 | `2026-10-17T16:16:00+08:00` / `scene:demo-v1-corridor` | `character:demo-v1-01`；`object:demo-v1-cabinet` | `objective / objective / discoverable` | 法律必要 | `fact:demo-v1-017`；`fact:demo-v1-041` | `hypothesis:demo-v1-tang-alone`；`hypothesis:demo-v1-installation-error` |
| `fact:demo-v1-017` | event | 陆修远在安全确认后的独处窗口中有意解除柜体固定和防倾倒状态，并把蓝签原页放入上层抽屉 | `2026-10-17T16:22:00+08:00` / `scene:demo-v1-equipment` | `character:demo-v1-02`；`object:demo-v1-cabinet` | `objective / objective / discoverable` | 法律必要 | `fact:demo-v1-031`；`fact:demo-v1-041` | `hypothesis:demo-v1-lu-innocent-cover`；`hypothesis:demo-v1-unavoidable-accident` |
| `fact:demo-v1-018` | event | 陆修远让林蔓把较重样品移到指定上层抽屉，林蔓不知道安全机构已失效 | `2026-10-17T16:44:00+08:00` / `scene:demo-v1-equipment` | `character:demo-v1-02`；`character:demo-v1-04`；`object:demo-v1-cabinet` | `objective / objective / discoverable` | 事件还原 | `fact:demo-v1-031`；`arc:demo-v1-04` | `hypothesis:demo-v1-lin-alone` |
| `fact:demo-v1-019` | time | `16:56` 后无人进入设备间，直到周衡 `20:06` 按消息到达 | `2026-10-17T16:56:00+08:00` / `scene:demo-v1-corridor` | `object:demo-v1-cabinet`；`entity:demo-v1-zhou-heng` | `objective / objective / discoverable` | 法律必要 | `fact:demo-v1-030`；`fact:demo-v1-041` | `hypothesis:demo-v1-late-tamper` |
| `fact:demo-v1-020` | event | 姜予安与周衡确认撤权通知，并约定预展后由本人签署新合作 | `2026-10-17T18:12:00+08:00` / `scene:demo-v1-work` | `character:demo-v1-01`；`entity:demo-v1-zhou-heng` | `objective / objective / discoverable` | 事件还原 | `arc:demo-v1-01`；`fact:demo-v1-021` | `hypothesis:demo-v1-permanent-consent` |
| `fact:demo-v1-021` | event | 周衡向陆修远确认会公开账号审计和截留机会，并终止其代理位置 | `2026-10-17T19:18:00+08:00` / `scene:demo-v1-living` | `entity:demo-v1-zhou-heng`；`character:demo-v1-02` | `objective / objective / discoverable` | 法律必要 | `fact:demo-v1-041` | `hypothesis:demo-v1-random-victim` |
| `fact:demo-v1-022` | event | 唐栀因旧版权与周衡争执并威胁诉讼，但中心事件前后未进入设备间 | `2026-10-17T19:31:00+08:00` / `scene:demo-v1-display` | `character:demo-v1-03`；`entity:demo-v1-zhou-heng` | `objective / objective / discoverable` | 事件还原 | `arc:demo-v1-03` | `hypothesis:demo-v1-tang-alone` |
| `fact:demo-v1-023` | event | 林蔓把项目目录副本交给周衡，周衡拒绝立即兑现个人合作；林蔓未接触已封闭的设备间 | `2026-10-17T19:42:00+08:00` / `scene:demo-v1-work` | `character:demo-v1-04`；`entity:demo-v1-zhou-heng` | `objective / objective / discoverable` | 事件还原 | `arc:demo-v1-04` | `hypothesis:demo-v1-lin-alone` |
| `fact:demo-v1-024` | event | 陆修远在生活区解锁自己的手机、打开诱导草稿并交给姜予安，目睹她准备发送且没有制止 | `2026-10-17T19:54:00+08:00` / `scene:demo-v1-living` | `character:demo-v1-01`；`character:demo-v1-02`；`device:demo-v1-lu-phone` | `objective / objective / system` | 事件还原 | `fact:demo-v1-025`；`fact:demo-v1-041` | `hypothesis:demo-v1-lu-innocent-cover` |
| `fact:demo-v1-025` | event | 姜予安明知陷阱成立，把诱导草稿末句改为“蓝签原页”并亲自发送给周衡 | `2026-10-17T19:56:00+08:00` / `scene:demo-v1-living` | `character:demo-v1-01`；`entity:demo-v1-zhou-heng`；`message:demo-v1-lure` | `objective / objective / system` | 事件还原 | `fact:demo-v1-030`；`fact:demo-v1-042` | `hypothesis:demo-v1-lu-sole-executor`；`hypothesis:demo-v1-jiang-unaware` |
| `fact:demo-v1-026` | event | 团队账号记录诱导消息来自陆修远手机的有效会话，但不记录当时实际持机人 | `2026-10-17T19:56:00+08:00` / `scene:demo-v1-workstation` | `device:demo-v1-lu-phone`；`account:demo-v1-jiang-public`；`message:demo-v1-lure` | `objective / objective / discoverable` | 法律必要 | `fact:demo-v1-030`；`fact:demo-v1-041` | `hypothesis:demo-v1-message-from-unrelated-device` |
| `fact:demo-v1-027` | object | 草稿自动保存显示末句在发送前由“旧授权附件”改为“蓝签原页”；该措辞符合姜予安习惯，但陆修远也长期掌握并模仿 | `2026-10-17T19:55:24+08:00` / `scene:demo-v1-workstation` | `message:demo-v1-lure`；`character:demo-v1-01`；`character:demo-v1-02` | `objective / objective / discoverable` | 事件还原 | `hidden-truth:demo-v1-final-veto` | `hypothesis:demo-v1-phrase-proves-jiang`；`hypothesis:demo-v1-phrase-proves-lu` |
| `fact:demo-v1-028` | event | 陆修远在消息发出后取回手机，并让设备始终留在自己身上 | `2026-10-17T19:57:00+08:00` / `scene:demo-v1-living` | `character:demo-v1-02`；`device:demo-v1-lu-phone` | `objective / objective / discoverable` | 事件还原 | `fact:demo-v1-040` | `hypothesis:demo-v1-device-owner-equals-sender` |
| `fact:demo-v1-029` | time | `20:00` 后陆修远和姜予安均出现在展示区画面中，致死链不需要现场即时操作 | `2026-10-17T20:00:00+08:00` / `scene:demo-v1-display` | `character:demo-v1-01`；`character:demo-v1-02` | `objective / objective / public` | 事件还原 | `fact:demo-v1-030`；`fact:demo-v1-031` | `hypothesis:demo-v1-direct-push` |
| `fact:demo-v1-030` | event | 周衡相信消息来自姜予安本人，独自进入设备间并走向标记的上层抽屉 | `2026-10-17T20:06:00+08:00` / `scene:demo-v1-equipment` | `entity:demo-v1-zhou-heng`；`message:demo-v1-lure`；`object:demo-v1-cabinet` | `objective / objective / discoverable` | 法律必要 | `fact:demo-v1-031`；`fact:demo-v1-041` | `hypothesis:demo-v1-random-victim-action` |
| `fact:demo-v1-031` | event | 周衡正常拉开指定上层抽屉时，失去安全状态的柜体向前倾倒并将其压在固定货架之间 | `2026-10-17T20:08:00+08:00` / `scene:demo-v1-equipment` | `entity:demo-v1-zhou-heng`；`object:demo-v1-cabinet` | `objective / objective / discoverable` | 法律必要 | `fact:demo-v1-032`；`fact:demo-v1-041` | `hypothesis:demo-v1-second-mechanism` |
| `fact:demo-v1-032` | event | 周衡死于柜体倾倒造成的挤压伤害，不存在中毒、药物、突发疾病、事前殴打或第二致死原因 | `2026-10-17T20:08:00+08:00` / `scene:demo-v1-equipment` | `entity:demo-v1-zhou-heng`；`object:demo-v1-cabinet` | `objective / objective / discoverable` | 法律必要 | `closure:demo-v1`；`truth-graph:demo-v1` | `hypothesis:demo-v1-poison`；`hypothesis:demo-v1-second-mechanism` |
| `fact:demo-v1-033` | event | 林蔓听到撞击后进入设备间，发现周衡被倾倒柜体压住；随后四人共同呼叫急救，周衡经抢救无效死亡 | `2026-10-17T20:10:00+08:00` / `scene:demo-v1-equipment` | `character:demo-v1-01`；`character:demo-v1-02`；`character:demo-v1-03`；`character:demo-v1-04`；`entity:demo-v1-zhou-heng`；`object:demo-v1-cabinet` | `objective / objective / public` | 事件还原 | `fact:demo-v1-034` | `hypothesis:demo-v1-delayed-discovery-plot` |
| `fact:demo-v1-034` | event | 陆修远在混乱中放下不匹配孔位的旧固定件，并率先把倾倒解释为旧墙拉脱 | `2026-10-17T20:12:00+08:00` / `scene:demo-v1-equipment` | `character:demo-v1-02`；`object:demo-v1-cabinet` | `objective / objective / discoverable` | 法律必要 | `fact:demo-v1-041` | `hypothesis:demo-v1-unavoidable-accident` |
| `fact:demo-v1-035` | event | 陆修远删除维护相册中的验收照片，但云端删除记录和本地缓存缩略图可恢复 | `2026-10-17T20:21:00+08:00` / `scene:demo-v1-workstation` | `character:demo-v1-02`；`object:demo-v1-cabinet` | `objective / objective / discoverable` | 法律必要 | `fact:demo-v1-041` | `hypothesis:demo-v1-installation-error` |
| `fact:demo-v1-036` | event | 姜予安隐瞒材料威胁、原始杀意、持机发送和自己知道“蓝签原页”为何出现 | 案发后 / 多场景 | `character:demo-v1-01` | `objective / objective / system` | 事件还原 | `fact:demo-v1-042`；`arc:demo-v1-01` | `hypothesis:demo-v1-jiang-unaware` |
| `fact:demo-v1-037` | event | 唐栀隐瞒提前进入创作区复制旧文件，避免失去版权主张正当性 | 案发后 / `scene:demo-v1-display` | `character:demo-v1-03` | `objective / objective / discoverable` | 事件还原 | `arc:demo-v1-03` | `hypothesis:demo-v1-tang-fully-candid` |
| `fact:demo-v1-038` | event | 林蔓隐瞒材料泄露、上层装载和案后删除聊天，因为误以为自己的装载造成事故 | 案发后 / `scene:demo-v1-workstation` | `character:demo-v1-04`；`entity:demo-v1-zhou-heng` | `objective / objective / discoverable` | 事件还原 | `arc:demo-v1-04` | `hypothesis:demo-v1-lin-fully-candid` |
| `fact:demo-v1-039` | event | 陆修远最初否认准备、设备会话、现场伪装和删除行为，并用真实照护细节维持可信度 | 案发后 / 多场景 | `character:demo-v1-02` | `objective / objective / discoverable` | 事件还原 | `arc:demo-v1-02`；`fact:demo-v1-040` | `hypothesis:demo-v1-lu-fully-candid` |
| `fact:demo-v1-040` | event | 证据闭环后陆修远承认危险准备、诱导和掩盖，并明确声称诱导消息由自己独自发送 | 法律结案前 / 多场景 | `character:demo-v1-02`；`message:demo-v1-lure` | `objective / objective / discoverable` | 法律必要 | `fact:demo-v1-041`；`closure:demo-v1` | `hypothesis:demo-v1-lu-innocent-cover`；`fact:demo-v1-025` |
| `fact:demo-v1-041` | event | 陆修远有意制造柜体危险、控制诱导设备会话并掩盖现场，明知取件会导致死亡仍促成结果，应承担主要法律责任 | 案发日 / 多场景 | `character:demo-v1-02`；`entity:demo-v1-zhou-heng`；`object:demo-v1-cabinet` | `inferred / objective / discoverable` | 法律必要 | `closure:demo-v1`；`truth-graph:demo-v1` | `hypothesis:demo-v1-lu-innocent-cover`；`hypothesis:demo-v1-jiang-alone` |
| `fact:demo-v1-042` | event | 姜予安是实际发送诱导消息、完成最后故意执行动作的人；陆修远不是唯一执行者 | `2026-10-17T19:56:00+08:00` / `scene:demo-v1-living` | `character:demo-v1-01`；`character:demo-v1-02`；`message:demo-v1-lure` | `objective / objective / system` | 事件还原 | `hidden-truth:demo-v1-final-veto`；`truth-graph:demo-v1` | `hypothesis:demo-v1-lu-sole-executor`；`hypothesis:demo-v1-jiang-unaware` |
| `fact:demo-v1-043` | event | 正确指认陆修远后会话进入 `legally_closed`，结局段确认其入狱；法律闭环完成而事件还原度为 `95%` | 法律结案时 / 系统结果 | `character:demo-v1-02` | `objective / objective / system` | 事件还原 | `closure:demo-v1`；`score-rule:demo-v1-legal-responsibility` | `hypothesis:demo-v1-closure-ends-all` |
| `fact:demo-v1-044` | event | 法律结案后，姜予安在防御崩溃窗口面对末句快照时，主动说出陆修远初稿与自己改写之间的先后细节，却不明确说出“我发送了消息”或留下可核验声明 | 结案后 / 人物检查点 | `character:demo-v1-01`；`evidence:demo-v1-ambiguous-last-edit` | `witnessed / objective / system` | 人物理解 | `fact:demo-v1-042`；`hidden-truth:demo-v1-final-veto` | `hypothesis:demo-v1-random-emotional-reaction` |
| `fact:demo-v1-045` | event | 模糊措辞、陆修远设备、无独立目击、非正式含混回应和其拒绝翻供的组合不足以立即追诉姜予安 | 结案后 / 法律结果 | `character:demo-v1-01`；`character:demo-v1-02` | `objective / objective / system` | 事件还原 | `closure:demo-v1`；`hidden-truth:demo-v1-final-veto` | `hypothesis:demo-v1-hidden-node-auto-convicts` |
| `fact:demo-v1-046` | object | 照护档案最初由姜予安在急性恢复期同意共同建立，撤回后陆修远仍继续记录 | 十八个月内 / `scene:demo-v1-workstation` | `document:demo-v1-care-archive`；`character:demo-v1-01`；`character:demo-v1-02` | `objective / objective / discoverable` | 人物理解 | `arc:demo-v1-02` | `hypothesis:demo-v1-permanent-consent` |
| `fact:demo-v1-047` | object | 行为档案把疼痛、睡眠、联系人、拒绝理由和独立尝试分级，并包含伪选择、预写回复和可控救场记录 | 十八个月内 / `scene:demo-v1-workstation` | `document:demo-v1-care-archive`；`character:demo-v1-01`；`character:demo-v1-02` | `objective / objective / discoverable` | 人物理解 | `arc:demo-v1-02`；`fact:demo-v1-027` | `hypothesis:demo-v1-neutral-care` |
| `fact:demo-v1-048` | object | “离开预案”推演如何让唐栀、林蔓和周衡提供的独立出口逐一失效，部分步骤已实施 | 案发前 / `scene:demo-v1-workstation` | `document:demo-v1-care-archive`；`character:demo-v1-02`；`character:demo-v1-03`；`character:demo-v1-04`；`entity:demo-v1-zhou-heng` | `objective / objective / discoverable` | 人物理解 | `arc:demo-v1-02`；`arc:demo-v1-03`；`arc:demo-v1-04` | `hypothesis:demo-v1-isolated-incidents` |
| `fact:demo-v1-049` | object | 《第二种握法》把照护物同时画成支撑和边界，表达姜予安仍爱陆修远但要求取回决定权 | 案发前两月 / `scene:demo-v1-work` | `character:demo-v1-01`；`character:demo-v1-02` | `objective / objective / discoverable` | 人物理解 | `arc:demo-v1-01`；`arc:demo-v1-02` | 无 |
| `fact:demo-v1-050` | object | 陆修远在案发前看见《第二种握法》并承认姜予安已能独立，却没有因此停止控制 | 案发前一个月 / `scene:demo-v1-workstation` | `document:demo-v1-care-archive`；`character:demo-v1-01`；`character:demo-v1-02` | `objective / objective / discoverable` | 人物理解 | `arc:demo-v1-02`；`fact:demo-v1-051` | `hypothesis:demo-v1-lu-believed-incapable` |
| `fact:demo-v1-051` | object | “无我移交”整理账号、原始文件、债务和生活资源，证明陆修远知道姜予安能没有他生活，却仍要规定离开的方式 | 案发前夜至入狱前 / 多场景 | `character:demo-v1-01`；`character:demo-v1-02` | `objective / objective / discoverable` | 人物理解 | `arc:demo-v1-02`；`hidden-truth:demo-v1-final-veto` | `hypothesis:demo-v1-lu-believed-incapable` |
| `fact:demo-v1-052` | relationship | 陆修远入狱后拒绝翻供、探视、来信回应和共同承担，单方面规定姜予安必须在没有自己的未来里自由 | 入狱后 / 结果段 | `character:demo-v1-01`；`character:demo-v1-02` | `objective / objective / discoverable` | 人物理解 | `arc:demo-v1-02`；`hidden-truth:demo-v1-final-veto` | `hypothesis:demo-v1-prison-means-respect` |
| `fact:demo-v1-053` | relationship | 姜予安误以为唐栀在事故后主动抛弃自己，没有意识到断联信息并非本人发送 | 案发前 / 多场景 | `character:demo-v1-01`；`character:demo-v1-03` | `inferred / subjective-belief / discoverable` | 主观信念 | `arc:demo-v1-01`；`arc:demo-v1-03` | `fact:demo-v1-008` |
| `fact:demo-v1-054` | relationship | 陆修远相信只有自己能区分姜予安的真实选择与危险决定，未来安全比她当下同意更重要 | 案发前至入狱后 / 多场景 | `character:demo-v1-01`；`character:demo-v1-02` | `inferred / subjective-belief / discoverable` | 主观信念 | `arc:demo-v1-02`；`fact:demo-v1-052` | `fact:demo-v1-001`；`fact:demo-v1-049` |
| `fact:demo-v1-055` | relationship | 唐栀误以为彻底断联信息来自姜予安，因此把没有当面确认解释为尊重选择 | 案发前 / 多场景 | `character:demo-v1-01`；`character:demo-v1-03` | `inferred / subjective-belief / discoverable` | 主观信念 | `arc:demo-v1-03` | `fact:demo-v1-008` |
| `fact:demo-v1-056` | relationship | 林蔓误以为姜予安复工后一定会让唐栀取代自己，并抹去全部恢复期劳动 | 案发前 / 多场景 | `character:demo-v1-01`；`character:demo-v1-03`；`character:demo-v1-04` | `inferred / subjective-belief / discoverable` | 主观信念 | `arc:demo-v1-04` | `fact:demo-v1-005`；`fact:demo-v1-049` |

## 人物行动一致性

| 人物 | 当时目标与已知 | 关键行动 | 为什么符合已确认人物圣经 | 致死责任边界 |
|---|---|---|---|---|
| 姜予安 | 知道周衡准备公开材料，知道陆修远已把柜体做成陷阱，也知道发送消息会令周衡进入危险位置 | 形成杀意、修改并发送诱导消息、案后沉默 | 她把“由我决定并承担不可逆后果”误当成夺回自主；目标不是摆脱陆修远，而是阻止周衡替四人定义公开版本 | 她完成最后故意执行动作；不是单独作案，因为物理准备、设备提供和掩盖均依赖陆修远 |
| 陆修远 | 在死亡前准确识别姜予安计划，拥有安全设施、账号、设备和制止能力 | 解除安全、安排装载、提供手机、旁观发送、伪装现场、接管认罪并拒绝翻供 | 他不承认姜予安有权用一次错误决定毁掉未来；让她完成行动却撤销其后果，是“最终否决型”控制的极端完成 | 主线可独立证明其共同故意、主要因果贡献和掩盖；不是无辜挡罪者，也是 `culpritId` |
| 唐栀 | 知道版权被弱化，不知道柜体危险、诱导消息或共同计划 | 提前复制旧项目、与周衡争执、案后否认越权 | 她重视可追溯文件，也会为保住版权正当性淡化自己的越权 | 无设备间机会，不参与致死链 |
| 林蔓 | 知道自己搬过重样品并泄露目录，不知道安全状态已失效 | 按要求装载、与周衡交易、案后删除聊天并误以为自己可能造成事故 | 她害怕无名劳动和泄露曝光，也习惯执行陆修远分配的技术任务 | 装载在陆修远欺瞒下完成，无危险知识或诱导行为，不承担故意致死责任 |
| 周衡 | 知道姜予安常用“蓝签原页”指代签字原件，相信秘密消息来自本人 | 按消息进入设备间并正常取件 | 其强势谈判和私下取件习惯使行动可预测，但不构成对异常危险的知情自担 | 受害者正常动作不是第二致死机制，也不切断预置者和诱导者的因果 |

## 单一因果与替代责任审查

| 假设 ID | 表面依据 | 阻断或修正事实 | 结论 |
|---|---|---|---|
| `hypothesis:demo-v1-unavoidable-accident` | 工作室刚布展，旧墙或安装误差可能导致倾倒 | `fact:demo-v1-009`、`fact:demo-v1-010`、`fact:demo-v1-016`、`fact:demo-v1-017`、`fact:demo-v1-034`、`fact:demo-v1-035` 证明验收后被人为解除并伪装 | 排除 |
| `hypothesis:demo-v1-tang-alone` | 唐栀提前到场、复制文件并公开威胁周衡 | `fact:demo-v1-015`、`fact:demo-v1-016`、`fact:demo-v1-022` 证明其行动在创作区且之后安全状态仍正常 | 排除 |
| `hypothesis:demo-v1-lin-alone` | 林蔓搬动上层重物、与死者交易并删除聊天 | `fact:demo-v1-017`–`fact:demo-v1-019`、`fact:demo-v1-023` 证明她不知道安全失效、没有独处破坏窗口或最后诱导行为 | 排除 |
| `hypothesis:demo-v1-jiang-alone` | 姜予安有杀意、惯用措辞并实际发送消息 | `fact:demo-v1-013`、`fact:demo-v1-017`、`fact:demo-v1-018`、`fact:demo-v1-024` 证明陆修远事前知情并完成不可替代准备 | 排除“单独作案”；不排除其隐藏执行责任 |
| `hypothesis:demo-v1-lu-innocent-cover` | 陆修远主动认罪，可能只在事后保护姜予安 | `fact:demo-v1-013`、`fact:demo-v1-017`、`fact:demo-v1-018`、`fact:demo-v1-024`、`fact:demo-v1-041` 锁定死亡前知识、准备、设备提供和制止机会 | 排除 |
| `hypothesis:demo-v1-lu-sole-executor` | 物理、数字、掩盖和认罪均稳定指向陆修远，足以完成主线法律闭环 | `fact:demo-v1-025`、`fact:demo-v1-027`、`fact:demo-v1-042` 只在结案后证明实际发送者为姜予安 | 法律主责结论有效；事件层为 `95%` 近似，宝箱后修正 |
| `hypothesis:demo-v1-lu-principal-jiang-executor` | 陆修远完成危险准备和共同控制，姜予安完成最后诱导，二人共同促成同一死亡 | `fact:demo-v1-012`–`fact:demo-v1-014`、`fact:demo-v1-017`–`fact:demo-v1-018`、`fact:demo-v1-024`–`fact:demo-v1-025`、`fact:demo-v1-041`–`fact:demo-v1-042` 完整闭合 | 唯一完整客观真相 |
| `hypothesis:demo-v1-second-mechanism` | 四人都有隐瞒，可能存在投毒、殴打或另一机关 | `fact:demo-v1-031`、`fact:demo-v1-032` 锁定唯一物理结果和死因 | 排除 |

## 法律闭环与隐藏事实隔离审查

| 检查 | 主线结论 | 隐藏事实移除测试 | 结果 |
|---|---|---|---|
| 谁应被指认 | 陆修远拥有唯一危险准备窗口、设备会话、掩盖行为和真实认责 | 删除姜予安发送、模糊末句和人物节点后，陆修远仍是唯一被主线完整证明的主要责任人 | 通过 |
| 如何发生 | 固定与防倾倒状态被解除，目标按定向消息打开上层抽屉，柜体倾倒致死 | 隐藏事实只改变实际按下发送键的人，不改变物理机制、目标、时间或死因 | 通过 |
| 证据是否充分 | 至少需要物理痕迹、时间窗口、设备会话与掩盖中的多项交叉，不依赖单一认罪 | `evidence:demo-v1-ambiguous-last-edit` 不进入最低法律证据组合 | 通过；已由任务 6.4–7.7 形式化和复测 |
| 法律结案后是否仍可玩 | `legally_closed` 只锁定陆修远主责并显示 `95%` | 姜予安实际发送、挡罪动机和强迫自由只在人物检查点补足 | 通过 |
| 宝箱是否自动追诉姜予安 | 否；宝箱奖励属于事件与人物真相 | 证物不排他、回应不明确、无独立佐证、陆修远不翻供 | 通过，开放结局保留 |

## 阶段结论

- 任务 `5.1`：双层责任下的唯一客观时间线已重构；中心物理机制、准备、最后执行、掩盖和结案后结果均有唯一位置。
- 任务 `5.2`：已分配 `56` 个 `fact:` 草案 ID，记录时间、地点、实体、来源、真相层级和支持/反驳关系。
- 任务 `5.3`：五名事件参与者的关键行动均由已确认目标、价值观和当时知识解释；陆修远不是无辜顶罪，姜予安不是为反转突然黑化。
- 后续结果：`06`–`08` 已完成角色知识矩阵、关键口供、证据、法律闭环和隐藏节点复测；“几乎全真认罪”、姜予安的隐藏边界及“蓝签原页”均已纳入最终事实锁。
