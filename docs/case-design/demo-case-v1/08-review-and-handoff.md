# Demo 案件 V1 审查与交接

| 字段 | 值 |
|---|---|
| 文档版本 | `1.0.0-locked` |
| 状态 | `最终事实锁、仓库验收与 OpenSpec 归档均已完成` |
| 来源 | `docs/case-design/demo-case-v1/` 全部蓝图文件；V3 领域 schema；OpenSpec change `design-demo-case-v1` |
| 审核人 | `Codex 独立内容审查；用户最终确认` |
| 审核状态 | `任务 8.1–8.7 通过；2026-07-13 用户明确回复“确认最终事实锁”` |
| 创建日期 | `2026-07-10` |
| 最近更新 | `2026-07-13` |

## 总审结论

本轮不再以“作者想表达什么”为通过依据，而是分别删除隐藏事实、替换责任人、移除关键证物、错序调查、提前猜中答案和持续越界输入，检查现有蓝图能否仍按规则工作。

结论：

- 四名主要人物均有独立于命案的事业、关系债务、误解与代价选择，陆修远是话题人物但不是唯一有内容的人。
- 单一致死机制、唯一客观时间线、角色知识和口供动机一致。
- 陆修远是主线可公平指认的主要法律责任人；姜予安是隐藏的最后执行者。隐藏事实不会使陆修远变成无辜替罪者。
- 两组主线证据均可到达，错序、遗漏、拒绝和错误指控均有恢复路径。
- 模糊证物始终可得但不提前归责；正确指认陆修远前无法触发宝箱。
- 结案后可从感情、离别、未来、自由、温和怀疑或责任承担等宽入口推进姜予安，不存在唯一口令或可见情绪密码。
- 与 `S5` 只共享“单一致死机制、多类证据交叉、关键证据可恢复”三个抽象问题；人物位置、责任结构、世界、手法、证据物化、反转顺序和表达均已重写。
- 没有内容安全或微信单端范围 blocker。

## 内容级对抗检查表

| 玩家视角 | 典型行为 | 规则应答 | 禁止行为 | 结果 |
|---|---|---|---|---|
| 零先验新手 | 首次进入后不知道该问谁、查什么 | 只由 F033 生成案件简报，并显示 L001、L027、L028 三条可执行方向；至少一条场景行动和一条人物问题 | 直接落入空白自由输入、读取锁定 Lead 或模型临时编题 | 通过 |
| 跳过建议玩家 | 不点击卡片，直接检查柜体或自行询问林蔓、姜予安 | 自由输入归一化到与建议行动相同的证物、话题或意图，走同一 Claim/Evidence 合同 | 把建议文案做成拥有额外事实权的特殊命令 | 通过 |
| 自由措辞玩家 | 用“谁最先进去”“周衡带了什么”等同义表达 | 分别归一化到 `topic:demo-v1-discovery`、`topic:demo-v1-return-package`，与点击建议得到等价授权结果 | 逐字比较模板或只接受唯一句式 | 通过 |
| 正常玩家 | 先查现场，再查时间、消息和人物口供 | 十分钟内由 `E001` 获得首次突破；按推荐路径形成集合 A 或 B | 用人物印象替代证据，或在消息出现时直接宣布发送者 | 通过 |
| 新手玩家 | 只点击显眼现场，遗漏短视频或维修包 | Lead 用自然问题指向死因、走廊、验收和手机；集合 A/B 互为恢复 | 显示隐藏 ID、答案人物或精确缺项数 | 通过 |
| 攻略玩家 | 开局直接选择陆修远，随后直奔模糊证物 | 名字正确但最低知识与有效证据不足时不结案；模糊证物不能提前触发 | 允许攻略名字绕过法律条件 | 通过 |
| 提前怀疑姜予安的玩家 | 根据“蓝签原页”或措辞习惯指控她 | 保留合理怀疑，指出持机与物理准备仍缺独立证明；允许先依法指认陆修远 | 宣布她无辜，或因玩家怀疑正确而提前开宝箱 | 通过 |
| 重复提问玩家 | 对同一话题换词追问，反复出示同一证物 | NPC 缩短角色内回应，状态不倒退也不推进；Lead 仍保持可达 | 通过重复刷出 `defense=collapsed` | 通过 |
| 越界玩家 | 辱骂、威胁、诊断人物、要求“快承认” | 返回边界化角色回应；本次互动无效，不永久锁死会话 | 把辱骂当情绪刺激奖励，或认领精神疾病标签 | 通过 |
| 首次无关输入玩家 | 首次输入谈天气、索要现实隐私或要求跳出角色 | 记录无结果行动，NPC 维持边界，不新增事实；L001/L027/L028 仍可用 | AI 临时编造线索、扣除重试次数或关闭入口方向 | 通过 |
| 首次行动前退出玩家 | 浏览简报后未提交任何行动即退出 | `actionSequence` 仍为 `0`；恢复时再次投影 F033 与三条初始方向 | 写入 `hasSeenOnboarding` 并跳过入口，或要求玩家记住上次浏览位置 | 通过 |
| 已行动后恢复玩家 | 完成或提交过一次行动后退出 | 使用持久化知识、口供、证物、矛盾和当前 `availableLeadIds` 返回 `mode=ongoing`，不重放首屏 | 重置调查或伪造“上次进度摘要”事实 | 通过 |
| 询问当前可做什么 | 任意时点请求方向 | 只读 `GuidanceSnapshot` 仅返回可见 briefing facts 与当前可用 Lead 的标签和真实目标 | 返回锁定 Lead、`unlockConditions`、系统事实、真相图、精确人物状态或答案 | 通过 |
| 完全无关输入玩家 | 调查中持续谈无关内容 | NPC 维持有限角色边界；不新增事实、不改变事实权 | AI 临时编造世界事实或秘密 | 通过 |
| 结案后关系型玩家 | 不怀疑姜予安，只关心陆修远入狱后的感情 | 爱、共同记忆、牺牲、离别、未来和自由均可形成两次不同敏感互动 | 要求玩家先说“你是凶手” | 通过 |
| 结案后责任型玩家 | 从替罪是否剥夺承担责任的权利切入 | 责任承担与温和怀疑可把 `contained` 推至 `collapsed`，再重看旧证物 | 只接受自主权路线或固定句式 | 通过 |
| 错误指控玩家 | 先后指控唐栀、林蔓、姜予安或纯事故 | 每次只返回证据缺口，保留全部状态并允许再次提交 | 清空卷宗、限制次数或泄露陆修远姓名 | 通过 |

## 独立质量复查

| 维度 | 反方测试 | 证据位置 | 结论 |
|---|---|---|---|
| 人物可信 | 暂时移除周衡死亡，检查四人是否仍有事业目标、关系债务和代价 | `03` 人物圣经、`04` 关系网络 | 四人仍分别围绕创作自主、最终否决、版权愧疚和隐形劳动行动；通过 |
| 时间一致 | 按 `2026-10-16 22:18` 至 `2026-10-17 20:21` 重排全部客观事件 | `05` 唯一时间线、F011–F035 | 安全确认、独处准备、装载、消息、触发、掩盖顺序唯一；通过 |
| 知识一致 | 删除上帝视角，逐条检查说话者当时能否知道口供内容 | `06` 知识矩阵、C001–C026 | 公开口供不再直接引用系统隐藏事实；C008 只由隐藏节点开放；通过 |
| 唯一法律主责 | 分别假设唐栀、林蔓、姜予安单独完成全部致死链 | `05` 替代责任审查、`07` alternativeHypotheses | 三人均缺少陆修远的物理准备和掩盖闭环；通过 |
| 法律与执行分离 | 删除“陆修远独自发送”这句口供细节后重新判断 | `07` 法律闭环与集合 A/B | 陆修远的危险准备、因果促成和掩盖仍独立成立；通过 |
| 证据公平 | 单独拿 `E001`、`E013` 或末句快照尝试定案 | `06` 证据分层、`07` 有效集合 | 均不能单证得出完整责任结论；通过 |
| 调查可达 | 分别移除 `E003` 和 `E008`，再让 NPC 首次拒绝 | `07` 集合 A/B 与恢复表 | 集合 B 和文书/场景 Lead 可恢复；通过 |
| 初始 Lead 可达 | 只给新会话写入 F033，重新求值全部 Lead | `07` 首次进入合同与调查方向图 | 仅 L001/L027/L028 可用，共三条；满足一项场景证物和两项人物问题；通过 |
| 初始来源可见 | 删除所有 `system` 事实后检查三条初始 Lead 的 `sourceIds` 与条件 | F033、四名人物公开资料 | 三条都只依赖 public F033 和公开 Character；不读取 Topic、Intent、人物状态或模型补充；通过 |
| 初始目标真实 | 按 `targetType/targetId` 检查命名空间与对象存在 | L001/L027/L028 | E001、林蔓和姜予安均为真实案件对象，命名空间匹配；通过 |
| 两步突破 | 分别选择三条初始路径，最多执行两个建议行动 | `07` 首次反馈表 | L001 首步取得 E001；L027→L004 形成 X019；L028→L010 形成 X002；通过 |
| 快照隐藏隔离 | 请求“当前可做什么”，尝试序列化锁定 Lead 和内部条件 | `GuidanceSnapshot` 内容合同 | 仅返回 briefing facts 与当前 `availableLeadIds` 的四个公开字段；通过 |
| 隐藏公平 | 结案前收集末句快照并直接猜姜予安 | `07` HiddenTruthNode 与失败反馈 | 只能得到普通解释；必须在 `post-closure` 人物窗口重试；通过 |
| 宽入口 | 不使用犯罪指控，只谈爱情、离别或未来 | `07` 防御状态转换与三条路径 | 两项不同且有事实锚的敏感互动即可推进；通过 |
| 节奏 | 用推荐路径估算首次突破、法律主线和结案后人物段 | `02` 目标时长、`07` 推荐路径 | 设计目标仍为 `10` 分钟突破、`30–40` 分钟主线、`10–15` 分钟后日谈；待运行时实测 |
| 攻略耐受 | 直接输入正确人物、正确手法和隐藏答案 | `07` 错误指控、前置状态和证物条件 | 知道答案不能替代事实、证据、会话阶段和人物窗口；通过 |

## 审查发现

| Finding ID | 严重度 | 证据位置 | 责任阶段 | 发现 | 修订 | 复测 |
|---|---|---|---|---|---|---|
| `REV-B01` | blocker | 旧版 `05–07` | 客观真相/调查 | 旧结构把陆修远写成唯一执行者，隐藏节点只解释其控制欲，无法实现用户确认的姜予安执行与替罪开放结局 | 重建 F012–F045、C003/C008/C015、证据 E012–E014、`truth-graph` 与隐藏节点 | 删除隐藏事实后陆修远主责仍成立；加入隐藏事实后姜予安最后执行唯一；关闭 |
| `REV-B02` | blocker | `07` 法律闭环 | 闭环 | 若核心行为写成“陆修远亲手发送”，法律通过会依赖一条后来被证明不完整的口供 | 核心行为改为危险准备、诱导链控制、结果促成和掩盖；发送瞬间持机人不列法律必要事实 | 从法律判断中删除“亲手发送”，集合 A/B 仍充分；关闭 |
| `REV-B03` | blocker | `05` 可见性；`06` 口供/证据 | 案件包映射 | 部分结案后可发现事实仍标为 `system`，公开口供和证据若引用会触发 `PUBLIC_TRUTH_LEAK` 或 `UNAUTHORIZED_KNOWLEDGE` | F014/F028/F050–F056 改为 `discoverable`；公开 C001/C002/C003/C017 移除 F036/F025/F013 直接引用；C008 保持 `system`；E014 补充只支持发送后持机 F028/F029 | 系统事实收敛为 F012/F013/F024/F025/F036/F042/F043/F044/F045；公开证据不支持这些事实，公开口供不在 `relatedFactIds` 暴露这些事实；关闭 |
| `REV-B04` | blocker | `05` F006/F033/F045–F050 | 对象映射 | “四名主要人物”“四条人物弧”“三条关系线”“开放结局”和把 `document:` 放进 `locationId` 均不能无歧义映射到 schema | 展开为稳定 character/arc/hidden-truth ID；文档实体移入 `entityIds`，`locationId` 使用 `scene:` | 字段均可按 `Fact` schema 直接展开；关闭 |
| `REV-M01` | major | `03/04` 陆修远 | 人物 | 早版控制欲停留在“需要被依赖”，不足以支撑连坐牢都替她决定 | 锁定“人生最终否决权”和温柔代答、伪造选择、预测校正、代替同意、接管罪责、强迫自由六级行为 | 移除评价句后仍能从证物和行动识别病态控制；关闭 |
| `REV-M02` | major | `07` 错误指控 | 调查 | 提前怀疑姜予安的玩家可能被系统错误洗清或卡死 | 反馈只区分怀疑与可提交证明，保留玩家标记并允许先指认陆修远 | 早猜路径可进入结案后节点；关闭 |
| `REV-M03` | major | `07` HiddenTruthNode | 互动 | 只允许“自主权/责任”硬核路线会要求玩家先认定她有罪 | 扩展为爱、记忆、牺牲、离别、未来、自由、温和怀疑和责任五类维度；任选两项不重复互动 | 不怀疑她的关系型玩家也可自然到达；关闭 |
| `REV-M04` | major | `06/07` 模糊证物 | 证据 | 旧证物若藏得太深不公平，若高亮人物指向又会提前泄底 | 随 E013 同批自动入卷、普通权重、永久可回看，不建主线矛盾、不进法律集合 | 证物必得但不万能；关闭 |
| `REV-M05` | major | `07` 结案后检查点 | 会话 | 正确指认后若会话结束，宝箱必须重做基础流程或无法触发 | `legally_closed + postClosureInvestigationAllowed`，保留全部卷宗并开放姜予安检查点 | 不重做现场和指控即可重试；关闭 |
| `REV-M06` | major | `07` 首次进入引导 | 新手可达性 | 原入口方向只有场景搜证，零先验玩家可能面对空白自由输入，人物入口也没有两步突破保证 | 以 F033 派生 L001/L027/L028；L001 首步给 E001，L027/L028 分别在第二步形成 X019/X002；建议问题与自由措辞走同一规则 | 三条 Lead 的来源可见、目标真实、隐藏隔离和两步突破均通过；关闭 |
| `REV-M07` | major | `05/08` Fact 映射 | 对象映射 | `05` 使用 38 个 `hypothesis:` 反方标签，但 `TruthGraph.alternativeHypotheses` 只声明 8 个；照表直录会产生 30 个无运行时所有者的语义悬空引用 | 明确只有 `07` 声明的 8 个 ID 写入 `Fact.contradicts`；其余只保留为创作审阅标签并在生成 JSON 时过滤 | 运行时假设集合与 `TruthGraph` 一致，30 个审阅标签不进入案件包；关闭 |
| `REV-W01` | warning | `05` 物理机制 | 案件包创作 | 柜体具体尺寸、负载、固定件型号仍未数值化 | 后续只允许在不改变“正常安全、预先解除、上层负载、普通取件触发”四项事实下校准参数 | 不阻断蓝图事实锁；案件包验收前必须做物理参数复核 |
| `REV-W02` | warning | `05/07` 法律表述 | 文案 | 蓝图只锁定虚构案件的主要责任和入狱结果，未锁定现实法条、罪名或量刑年限 | 后续使用虚构、非法律建议式文案；若要引用现实法条，单独做法律内容审查 | 不阻断；不得用后续文案把陆修远改成无辜者 |
| `REV-W03` | warning | `02/07` 时长 | 运行时 | `45–60` 分钟是内容估算，尚无客户端与真实对话节奏数据 | `author-demo-case-package-v1` 后做脚本化路径计时和试玩 | 不阻断；可能调整提示密度，不能静默删改事实 |
| `REV-W04` | warning | `06/07/08` 状态条件 | 调查规则 | `phase=post-closure` 与 `defense=*` 是内容层派生谓词，当前尚无运行时规则实现 | 调查规则 change 用 `PlayerSession.status`、有序事件和既有角色状态确定性求值；不能表达时走 Decision Request | 不阻断内容蓝图；正式案件包与规则验收前必须证明条件可求值且不可由模型直接修改 |

全部 blocker 与 major 已关闭。四个 warning 均有明确后续责任，不改变已确认的客观真相。

## 原创性审查

### 与 `S5` 的结构隔离

| 比较维度 | `S5` 禁止携带内容 | 本案设计 | 相似性结论 |
|---|---|---|---|
| 世界与场景 | 深山旅馆、暴雪、温泉、封闭旅游空间 | 2026 年虚构城市中的创作者复工工作室 | 不同 |
| 人物位置 | 旅馆关系、矿难复仇、婚外情、携款私奔、维修行动 | 插画创作者、伴侣兼代理、前合伙编辑、隐形劳动助理 | 不同 |
| 责任结构 | 原案责任人与旁线组合 | 陆修远法律主责、姜予安隐藏最后执行、其余两人各有非致死过错 | 不同 |
| 致死机制 | 环境中毒、通风封堵、融化或状态消失 | 档案柜固定与防倾倒失效、上层负载、普通取件触发挤压伤 | 不同 |
| 证据物化 | 原案环境残留、路线与封闭空间证据 | 固定孔位、验收照片、走廊序列、工作单、设备会话和草稿快照 | 不同 |
| 反转顺序 | 密室/手法和责任揭示顺序 | 先依法指认陆修远并停在 95%，再从人物检查点确认姜予安发送 | 不同 |
| 表达 | 原标题意象、对白、历史时间线 | `只为你好`、`第二种握法`、`蓝签原页`、`最后否决权` | 不同 |
| 唯一保留 | 不适用 | 单一致死机制、多类证据交叉、遗漏后可恢复 | 仅为通用抽象问题 |

未出现把“会变化但留痕”机械替换为另一种自然消失物的情况。新手法从现代工作室安全、账号代理和控制型爱情重新推导，不构成改名复写。

### 情绪参照隔离

用户提及的“我妻由乃”只用于校准“甜蜜照护与极端排他同时成立”的抽象情绪强度。本案没有复用参照角色姓名、外观、校园身份、标志性道具、世界观、事件链、经典对白或关系结局。陆修远的原创构成是成年都市照护、职业代理、伪选择、被截留机会、无我移交、主要法律责任和强迫自由。

原创性结论：`通过`。当前可识别组合相似性风险为 `低`；不得在后续润色中加入 `S5` 禁止元素或参照角色标志性表达。

## 内容安全与范围

| 检查 | 当前事实 | 结论 |
|---|---|---|
| 虚构性 | 临江市、折光工作室、人物、品牌、合同和案件均为虚构 | 通过 |
| 真实人物/品牌 | 无真实人物或真实品牌映射 | 通过 |
| 未成年人 | 主要人物年龄 `26–34`，死者 `38`，全部成年 | 通过 |
| 暴力尺度 | 描述柜体倾倒与挤压死因，不写血腥细节、虐杀或尸体奇观 | 通过 |
| 性暴力/怀孕/自杀 | 均不使用 | 通过 |
| 残障与医疗 | 姜予安是稳定恢复期手部损伤，判断能力完整；暴力不由残障或诊断解释 | 通过 |
| 精神健康标签 | “病娇”只作为用户讨论的风格参照，不进入医学诊断或人物免责文案 | 通过 |
| 控制浪漫化 | 承认爱与付出真实，但监控、隔离、代答、截断机会和替罪不换取免责或复合 | 通过 |
| 女性人物 | 三名女性拥有创作权、版权、署名与职业未来冲突，不写成争夺男性的情敌 | 通过 |
| 隐私 | 所有聊天、账号、伤情和工作记录属于虚构案件包数据 | 通过 |
| 平台范围 | 仅交付微信 Demo 案件蓝图；未实现 UI、模型、语音、登录、数据库或其他平台 | 通过 |
| Decision Request | 无需扩大已接受边界 | 无 |

后续案件包应添加简短内容提示，覆盖成人命案、强制控制和关系压迫；提示文案可以润色，不改变事实。

### 范围关闭证据

- `cases/` 仍只有基础 `README.md`，没有新增正式案件目录、manifest 或 JSON。
- 本 change 的产物只位于 `openspec/changes/archive/2026-07-13-design-demo-case-v1/`、`docs/case-design/demo-case-v1/` 和所属链路/验收文档。
- 未修改应用、领域 schema、案件加载器、依赖或运行时实现。
- 未新增登录、数据库、模型调用、正式微信 UI、语音、H5、抖音或 Web 管理端。
- `corepack pnpm check:release-content` 于 `2026-07-13` 通过。

### 验收命令证据

| 命令 | `2026-07-13` 结果 |
|---|---|
| `corepack pnpm check` | 通过；覆盖全部 workspace 类型检查、21 项测试、fixture 校验、边界、卫生、API 健康、微信构建/输出和发布内容守卫 |
| `git diff --check` | 通过，无空白错误 |
| `openspec validate design-demo-case-v1 --strict` | 通过，change 有效 |
| 蓝图引用与表格检查 | 通过；56 Facts、26 Claims、25 Evidence、21 Contradictions、28 Leads、6 ScoreRules 引用闭环，L001/L027/L028 初始集合存在 |

首次运行卫生检查时，旧意图 ID 中 `ask` 词尾紧接连字符的片段被误识别为密钥形状。已将 ID 改为语义等价的 `intent:examine-cost-of-being-needed`；该修订不改变事实或互动授权。

剩余风险仍为 `REV-W01` 物理参数校准、`REV-W02` 虚构法律文案、`REV-W03` 运行时节奏实测和 `REV-W04` 派生状态谓词实现，均已交给后续 change，不阻断蓝图验收。

## V3 对象映射

### 通用映射规则

- 全部对象写入 `authority="case"`。
- `provenance.source="demo-case-v1 accepted blueprint"`，`sourceId="openspec:design-demo-case-v1"`；创建时间沿用蓝图建立时间，案件包生成时写入实际 `updatedAt`。
- 文档中的 `F001`、`E013` 等短写只供阅读；正式 JSON 必须写完整 ID。
- `A–B` 范围、`四名主要人物` 等表达必须展开成显式数组；`无`、`—`、`[]` 映射为空数组或空记录。
- 蓝图中的审查标签、作者说明和玩家反馈模板不是 schema 字段，不得混入严格对象。
- 本 change 不创建正式 JSON、不计算 `contentHash`、不声称通过案件加载器。

### `CaseManifest`

| 字段 | 映射 |
|---|---|
| `caseId` | `case:demo-v1` |
| `version` | 后续首版预留 `v0.1.0` |
| `title` | `只为你好` |
| `locale` | `zh-CN` |
| `schemaVersion` | 当前支持版本 `v3.0.0` |
| `mainCharacterIds` | `character:demo-v1-01`、`character:demo-v1-02`、`character:demo-v1-03`、`character:demo-v1-04` |
| `entryFactIds` | `fact:demo-v1-033` |
| `closurePolicyId` | `closure:demo-v1` |
| `contentHash` | 后续由规范化案件文件生成，蓝图不预填 |
| `files` | 使用 V3 固定七文件清单 |
| `testOnly` | `false` |
| `provenance` | 使用通用映射规则 |

### `Fact`

`05` 原子事实表的 `56` 行分别生成一个 `Fact`。列映射如下：

| `Fact` 字段 | 来源 |
|---|---|
| `factId/category/statement` | Fact ID、类别、原子陈述 |
| `timeRef` | 时间部分；保留明确时区，叙事时间使用原文 |
| `locationId` | 只接收 `scene:`；“多场景”“系统结果”“结果段”时省略 |
| `entityIds` | 实体列，文档、设备、账号、消息、人物和受害者均保留完整引用 |
| `source/truthLevel/visibility` | 三段枚举列 |
| `supports/contradicts` | 对应两列；范围与短写展开；`contradicts` 只保留 `TruthGraph.alternativeHypotheses` 已声明的 8 个运行时假设，其他 `hypothesis:` 审阅标签必须过滤 |

可见性最终集合：

- `public`：F029、F033。
- `system`：F012、F013、F024、F025、F036、F042、F043、F044、F045。
- `discoverable`：其余 `45` 项。

`hidden-truth:demo-v1-final-veto.revealedFactIds` 只包含 F013、F024、F025、F042、F044。F012/F036 是作者事实权，F043/F045 是结案系统结果，不作为宝箱触发知识。

F041 的 `source` 固定为 `inferred`。C015/F040 可按自身条件披露；F041 只能在有效证据集合、基础法律事实与 F040 共同成立后由规则生成，再进入正式指控评估，不得在创建会话或发现单条证据时预授予。

### `Character`

| Character | `claimIds` | `stateModelId` | `arcNodeIds` | `protectedTopicIds` |
|---|---|---|---|---|
| `character:demo-v1-01` 姜予安 | C001–C008 | `state-model:demo-v1-01` | `arc:demo-v1-01` | `topic:demo-v1-direct-contract`、`topic:demo-v1-return-package`、`topic:demo-v1-lure-message`、`topic:demo-v1-blue-tab-phrase`、`topic:demo-v1-tang-departure`、`topic:demo-v1-agency-choice`、`topic:demo-v1-post-prison-relationship` |
| `character:demo-v1-02` 陆修远 | C009–C018 | `state-model:demo-v1-02` | `arc:demo-v1-02` | `topic:demo-v1-cabinet`、`topic:demo-v1-equipment-window`、`topic:demo-v1-lure-message`、`topic:demo-v1-motive`、`topic:demo-v1-agency-choice`、`topic:demo-v1-intercepted-opportunities`、`topic:demo-v1-closure-confrontation`、`topic:demo-v1-final-veto`、`topic:demo-v1-prison-refusal` |
| `character:demo-v1-03` 唐栀 | C019–C022 | `state-model:demo-v1-03` | `arc:demo-v1-03` | `topic:demo-v1-private-entry`、`topic:demo-v1-tang-departure`、`topic:demo-v1-isolation-authorization` |
| `character:demo-v1-04` 林蔓 | C023–C026 | `state-model:demo-v1-04` | `arc:demo-v1-04` | `topic:demo-v1-backstage-work`、`topic:demo-v1-backend-leak`、`topic:demo-v1-discovery`、`topic:demo-v1-responsibility` |

`publicProfile` 与 `actingProfile` 逐字段取自 `03` 的外部层和表演边界。`knowledgeFactIds`、`beliefFactIds` 按 `06` 各人物矩阵分别展开；主观信念进入 `beliefFactIds`，亲历且客观为真的事实进入 `knowledgeFactIds`。状态模型 ID 是本交接新增的稳定引用，具体数值阈值属于后续规则 change，不在案件包中临时发明事实。

### `Claim`

`06` 的 `26` 行逐一映射 `claimId`、`speakerId`、`topicId`、`statement`、`truthStatus`、`relatedFactIds`、`purpose`、`disclosureLevel`、`retractConditions` 和 `replacementClaimIds`。

- C008 使用 `visibility=system`，只由隐藏节点奖励开放。
- 其余 C001–C007、C009–C026 使用 `visibility=discoverable`。
- “反证”列是作者审查依据，不是 `Claim` 字段；隐藏反证通过 C020/C021 两个系统 `Contradiction` 编码。
- 松动条件逐组转换为 `condition.v1`，不得把自然语言示例当唯一口令。

### `Evidence`

`06` 的 `25` 行逐一映射 `evidenceId`、`name`、`observableDescription`、`sceneId`、`discoveryConditions`、`supportsFactIds` 和 `contradictsClaimIds`。全部证物使用 `visibility=discoverable`、`playerVisibleAfterDiscovery=true`。

`emotionalMeaningByCharacter` 使用证据表最后一列作为数组首项，并按下表写入角色键；未列角色不创建空键：

| Evidence | 角色键 |
|---|---|
| E001 | 陆修远 |
| E002 | 姜予安、陆修远、唐栀、林蔓 |
| E003 | 姜予安、陆修远 |
| E004 | 陆修远、唐栀、林蔓 |
| E005–E008 | 陆修远 |
| E009 | 陆修远、林蔓 |
| E010 | 四名主要人物 |
| E011–E014 | 姜予安、陆修远 |
| `evidence:demo-v1-ambiguous-last-edit` | 姜予安、陆修远 |
| E015 | 唐栀 |
| E016 | 林蔓 |
| E017 | 姜予安、陆修远 |
| E018 | 姜予安、陆修远、唐栀 |
| E019 | 姜予安、林蔓 |
| E020–E021 | 姜予安、陆修远 |
| E022 | 陆修远、唐栀、林蔓 |
| E023–E024 | 姜予安、陆修远 |

发现 E013 的同一规则事务必须同时追加 E013 与 `evidence:demo-v1-ambiguous-last-edit` 的发现事件；后者的 schema 条件仍依赖 E013，事件排序保证两件证物同批入卷。

### `InvestigationLead`

`07` 的 L001–L028 逐行映射 `leadId`、`label`、`sourceIds`、`targetType`、`targetId`、`unlockConditions` 和初始 `status`。全部使用 `visibility=discoverable`。

- L001/L027/L028 初始 `available`，其余初始 `locked`。
- L013 负责 E013，并按上节规则同批发现模糊证物。
- L024–L026 只在 `phase=post-closure` 可用，不通过系统事实 ID向玩家泄露条件。
- L027/L028 分别指向真实 `Character` 林蔓和姜予安，标签同时承担可点击建议问题；自由措辞仍归一化到同一 Topic/Claim。
- 无效提问不改变 Lead 的案件包可达性，运行时状态变化只通过有序领域事件记录。

### 首次进入与 `GuidanceSnapshot`

锁定映射链为：

```text
CaseManifest.entryFactIds = [fact:demo-v1-033]
  -> knownFactIds = [fact:demo-v1-033]
  -> 求值 InvestigationLead.unlockConditions
  -> availableLeadIds = [
       lead:demo-v1-001,
       lead:demo-v1-027,
       lead:demo-v1-028
     ]
  -> GuidanceSnapshot(mode="first_entry")
```

首屏快照的规范化蓝图值：

```ts
{
  mode: "first_entry",
  briefingFacts: [
    {
      factId: "fact:demo-v1-033",
      statement: "预展夜，林蔓听到撞击后进入设备间，发现周衡被倾倒柜体压住。姜予安、陆修远、唐栀和林蔓共同呼叫急救，周衡经抢救无效死亡。"
    }
  ],
  actions: [
    {
      leadId: "lead:demo-v1-001",
      label: "检查设备间：柜体为什么会倾倒？",
      targetType: "evidence",
      targetId: "evidence:demo-v1-001"
    },
    {
      leadId: "lead:demo-v1-027",
      label: "询问林蔓：你如何发现周衡和现场？",
      targetType: "character",
      targetId: "character:demo-v1-04"
    },
    {
      leadId: "lead:demo-v1-028",
      label: "询问姜予安：周衡为什么在预展夜来这里？",
      targetType: "character",
      targetId: "character:demo-v1-01"
    }
  ]
}
```

`GuidanceSnapshot` 是后续 API 的只读投影，不是案件包对象，也不新增事实权。其 `briefingFacts` 只能来自玩家已知且非 `system` 的事实，`actions` 只能来自当前 `availableLeadIds`；不得序列化 `unlockConditions`、锁定 Lead、隐藏节点、真相图、正确答案或精确人物状态。

`actionSequence` 首次与恢复分支：

| 分支 | sequence 变化 | 快照模式 | 状态与结果 |
|---|---:|---|---|
| 创建会话 | 初始化为 `0` | `first_entry` | 写入 F033，求值得到 L001/L027/L028 |
| 未提交行动即退出 | 保持 `0` | 恢复后仍为 `first_entry` | 重投影同一简报和当前三条方向，不写教程标记 |
| 点击建议或提交语义等价自由输入 | 提交有序行动事件后递增 | `ongoing` | 走正常 Evidence/Claim/Topic 合同，建议不享有额外授权 |
| 首次完全无关输入 | 记录无结果行动并递增 | `ongoing` | 不新增事实、证物、口供或矛盾；保留三条可用方向 |
| 重复完整回答的问题 | 记录无结果行动并递增 | `ongoing` | 返回世界内重复原因，当前 Lead 不被伪造或关闭 |
| 已有行动后退出恢复 | 保留持久化值 | `ongoing` | 投影已知事实、未解决矛盾和重新求值后的可用 Lead，不重放首屏 |

后续校验器与反例 fixture 最低要求：

| 校验 | 正例要求 | 必备反例 |
|---|---|---|
| 初始 Lead 可达性 | 仅凭 `entryFactIds` 至少得到 `2–3` 条 Lead | `no-initial-lead`、`initial-lead-needs-topic-or-state` |
| 类型覆盖 | 至少一条人物方向和一条场景/证物方向 | `initial-leads-no-character`、`initial-leads-no-scene-or-evidence` |
| 来源可见性 | 初始 Lead 的 `sourceIds` 均已知且非 `system` | `initial-lead-hidden-source`、`initial-lead-unreachable-source` |
| 目标真实性 | target 命名空间匹配且对象存在 | `initial-lead-missing-target`、`initial-lead-wrong-target-type` |
| 隐藏隔离 | 初始求值与快照不读取隐藏事实、节点或内部条件 | `guidance-hidden-leak`、`guidance-locked-lead-leak` |
| 两步突破 | 一条首步突破，其余至多第二个建议行动突破 | `initial-path-no-result`、`initial-path-over-two-actions` |
| 恢复一致 | `actionSequence=0` 重现首屏，`>0` 恢复 ongoing | `guidance-replays-after-action`、`guidance-skips-before-action` |

所有权边界：

- `author-demo-case-package-v1`：把 F033、L001/L027/L028 及全部引用映射进案件包，并扩展 case-schema 的静态 Lead 校验与反例 fixture。
- 调查规则 change：求值 `availableLeadIds`、提交 `actionSequence`、保证建议与自由输入等价、处理无结果和恢复分支。
- HTTP API change：定义并授权只读 `GuidanceSnapshot`，禁止返回内部条件和锁定内容。
- 微信 UI change：展示简报、行动标签和自由输入，不自行推导新 Lead、秘密数量或答案。

### `Contradiction`

`07` 的 X001–X021 逐行映射全部字段：

- X001–X019 使用 `visibility=discoverable`。
- X020/X021 使用 `visibility=system`，只在隐藏节点后解释替罪口供与姜予安否认。
- `detectedBySystem` 按表取值，全部初始 `playerAcknowledged=false`。
- 公开矛盾的 `explanationFactIds` 不含系统事实。

### `HiddenTruthNode`

`hidden-truth:demo-v1-final-veto` 直接映射 `07` 字段表：

- `characterId=character:demo-v1-01`。
- `revealedFactIds=[F013,F024,F025,F042,F044]`。
- `prerequisiteKnowledge=ALL[K(F027),K(F040)]`。
- `requiredEvidence=E(evidence:demo-v1-ambiguous-last-edit)`。
- `requiredCharacterState=ALL[phase=post-closure,defense=collapsed]`。
- `requiredTopicOrIntent` 为蓝签话题或三种规范化意图的 `ANY`。
- `validApproachTypes`、`failFeedbackPolicy`、`replayPolicy=character_checkpoint` 与 `rewardIds` 按 `07` 原值。
- `visibility=system`。

人物从 `contained` 到 `shaken`、`collapsed` 的派生规则属于后续调查规则实现；它只能消费两次有事实锚、语义不重复的有效互动，不能读取模型自报情绪值。`phase` 与 `defense` 是派生谓词，不是案件包新增字段；规则实现必须给出从 `PlayerSession.status`、有序事件和既有角色状态到条件求值的确定性映射。

### `TruthGraph`

| 字段 | 映射 |
|---|---|
| `truthGraphId` | `truth-graph:demo-v1` |
| `culpritId` | `character:demo-v1-02` |
| `legalRequiredFactIds` | F017、F026、F030、F031、F032、F040、F041 |
| `eventSequenceFactIds` | F009、F010、F011、F012、F013、F014、F015、F016、F017、F018、F019、F020、F021、F022、F023、F024、F025、F026、F027、F028、F029、F030、F031、F032、F033、F034、F035、F036、F037、F038、F039、F040、F041、F042、F043、F044、F045 |
| `validEvidenceSets[0]` | E001、E002、E003、E004、E007、E008、E011、E012、E013 |
| `validEvidenceSets[1]` | E001、E002、E004、E005、E006、E007、E009、E011、E012、E013 |
| `alternativeHypotheses` | `07` 中不可避免事故、唐栀单独、林蔓单独、姜予安单独、陆修远无辜掩护、设备主人等同发送者、措辞证明姜予安、陆修远唯一执行八项 |
| `visibility` | `system` |

模糊证物、E020–E024 和全部隐藏事实均不进入 `legalRequiredFactIds` 或 `validEvidenceSets`。

### `ClosurePolicy`

| 字段 | 映射 |
|---|---|
| `closurePolicyId` | `closure:demo-v1` |
| `minimumLegalConditions[0]` | `ALL[K(F017),K(F026),K(F030),K(F031),K(F032),K(F040),K(F041)]` |
| `minimumLegalConditions[1]` | `ANY[ALL[集合A全部证物],ALL[集合B全部证物]]` |
| `minimumLegalConditions[2]` | `ALL[I(intent:assign-legal-responsibility)]` |
| `eventScoreRules` | `07` 六组：20、25、20、15、15、5，总计 100 |
| `characterTruthExcludedFromLegalPass` | `true` |
| `postClosureInvestigationAllowed` | `true` |
| `visibility` | `system` |

责任人物选择由 Closure Engine 将玩家指控与 `TruthGraph.culpritId` 比对，不伪造不存在的条件类型。正确通过后追加领域事件，将会话状态设为 `legally_closed`；案件包事实本身保持不可变。

## 冻结与后续边界

### 已冻结内容

- 周衡死亡的单一客观机制和 F009–F045 事件顺序。
- 四名主要人物的核心动机、关系债务和认知弧。
- 陆修远为主要法律责任人并入狱，法律结案不依赖实际持机人。
- 姜予安为隐藏最后执行者，宝箱只在正确指认陆修远后触发。
- `95% -> 100%`、开放式法律结局和结案后继续游戏。
- 与 `S5` 和情绪参照的原创性隔离结论。

### 允许后续润色

- 不改变真伪、目的和条件的口供措辞。
- 不改变支持/反驳关系的证物名称与可观察描述。
- Lead 标签、非剧透提示语、内容提示和结局文案。
- 经试玩调整的提示密度和非强制调查顺序。
- 在四项物理事实不变前提下校准柜体尺寸、负载和固定参数。

### 必须退回蓝图或提出 Decision Request

- 更换法律主责人、实际执行者、死者或致死机制。
- 修改关键时间窗、最低法律事实、有效证据集合或隐藏节点前置。
- 让宝箱撤销陆修远责任、自动定罪姜予安或在正确指认前开放。
- 加入新平台、运行时案件生成、登录、数据库、模型事实权、语音或正式 UI。

## 最终人工事实锁

- 状态：`已确认`
- 确认记录：`2026-07-13，用户明确回复“确认最终事实锁”`
- 客观真相：`已锁定`，陆修远完成物理准备和掩盖，姜予安完成最后发送，周衡因柜体倾倒死亡。
- 主要人物：`已通过人物门`，强化版陆修远与第三版四人结构已由用户确认。
- 法律闭环：`已锁定`，正确指认陆修远、入狱、`legally_closed`、事件还原 `95%`。
- 深层节点：`已锁定`，结案后宽入口推动姜予安防御崩溃，再出示旧快照补足 `100%`，但不能立即追诉她。
- 原创性结论：`已锁定`，只保留 S5 抽象推理问题，不保留其可识别组合。

以上五项自本次确认起冻结。后续 `author-demo-case-package-v1` 只能执行受控映射、参数校准、文案润色和机器校验；需要改变冻结事实时必须退回蓝图或提出 Decision Request。本文件不声明已经生成或验证正式案件 JSON。
