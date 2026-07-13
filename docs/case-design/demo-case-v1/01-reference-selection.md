# Demo 案件 V1 参考选型

| 字段 | 值 |
|---|---|
| 文档版本 | `0.5.0-selected` |
| 状态 | `参考案件已由用户确认` |
| 来源 | `00-legacy-inventory.md`、`00-legacy-file-index.csv`、`https://api.biyubawifi.top` 只读快照；OpenSpec change `design-demo-case-v1` |
| 审核人 | `用户` |
| 审核状态 | `S5 已锁定为唯一结构参考` |
| 创建日期 | `2026-07-10` |
| 最近更新 | `2026-07-10` |

## 选型边界

参考案件只贡献去具体化的设计问题、模式、失败经验与适用边界，不贡献可识别的人物组合、场景、事件链、证据组合、反转顺序或对白。

## 用户反馈与第二轮门槛

### 已记录反馈

1. `2026-07-10`：用户明确否决第一轮 `S1`、`S2`、`S3` 全部候选。
2. 第一案需要以广泛受众接受潜力为目标，优先现代案件，并让爱情关系进入核心冲突，以吸引女性目标用户。
3. 爱情方向可以更极端和另类，例如偏执依恋、强占有欲、控制与伪装亲密关系，以提高戏剧性。
4. 用户指出本地库可能主要是淘汰稿，正式参考必须补充核验服务器现存剧本。

“吸引女性用户”在本 change 中作为用户提出的目标受众假设，不解释为“女性只喜欢爱情”。蓝图必须让女性角色具备独立目标、行动、调查影响和选择代价；不得只用被出轨、被迫怀孕、嫉妒或被害经历代替人物完整度。偏执依恋应通过越界控制、选择与现实后果表达，不把精神疾病诊断直接等同于暴力，也不把强迫关系包装成理想爱情。

### 新增适配门

原 `F/C/R/L/N/P/V/O/S/I` 十维评分继续用于结构参考；第二轮额外使用以下用户适配门，不回写或篡改第一轮机械分数：

| 代码 | 用户适配门 | 通过口径 |
|---|---|---|
| `M` | 现代熟悉度 | 当代成人生活、工作、居住或社交环境；不依赖历史、末世、远未来或大段世界观说明 |
| `B` | 广泛接受潜力代理 | 认知负担低、人物冲突可快速理解、目标中等或低难；只是设计代理，不能宣称已经获得市场认可 |
| `A` | 另类依恋中心性 | 关系改变至少两名主要人物的行动，并进入客观因果或可验证证据；不能只作情杀烟雾弹或一句秘密 |
| `W` | 女性角色主体性 | 女性角色拥有与恋爱之外并存的目标、判断和行动，且不是只靠受害、怀孕、出轨或嫉妒制造刺激 |
| `H` | 黑暗关系处理 | 清楚呈现占有、控制、跟踪、替代或自我牺牲的边界与代价，不用“病娇/变态”标签代替人物逻辑 |

服务器现存案若只用于结构参考，可以不直接贡献 `A/H` 的剧情表达；但它至少必须说明哪些爱情写法应被舍弃。最终原创蓝图必须同时通过 `M/B/A/W/H`，否则不得因为参考案内部质量较高而进入事实锁。

## 线上候选补充审计

线上库于 `2026-07-10T14:41:17+08:00` 通过公开 `GET` 接口只读核验。列表共有 `123` 案，详情读取成功 `123`、失败 `0`；其中 `117` 个 ID 不在本地快照。响应范围与哈希见 `00-legacy-inventory.md`。

在 `123` 案中，`55` 案同时满足现代背景和 3–5 名人物；其中 `45` 案的人物文本至少出现一次爱情/婚恋词，但只有 `2` 案把婚恋词写入旧 `truth`，`9` 案把关系信息写入旧线索或证据，且没有一案同时满足“现代、关系为核心因果、偏执依恋有多人物代价、女性角色不被模板化、低门槛法律闭环”。这说明服务器补充审计扩大了有效样本，却仍没有可直接承担第一案内容命题的旧稿。

当前精选接口的点赞与游玩展示值混入 `fakeLikesByScript`、`fakePlaysByScript`，精选排序主要依据内部质量档和质量分，因此不能作为“主流认可”证据。按理论 `§RT01`、`§DM01`、`§DV04`，广泛接受潜力只能先作为设计假设，后续以真实目标玩家测试验证。

## 候选全集

候选身份遵循以下规则：

- 运行时/入库案件使用原 `sk_*` ID；同 ID 且核心哈希相同的两份文件只算一个候选，但同时记录两个来源路径。
- 手工案件没有稳定旧 ID，使用 `legacy-case:manual-<source>`，并以源文件 SHA-256 前 12 位作为版本指纹。
- 相同标题但不同 ID 或不同核心哈希不自动合并；它们仍是独立候选，后续按相似性风险降权。
- 六人案件仍进入全集以证明没有漏审，但因超出 3–5 名主要 NPC 范围，不得进入最终短名单。
- 历史质量与难度来自当前库元数据或 `docs/script_quality_evaluation.md`；空值表示旧库没有可靠记录，不代表通过或失败。

审计识别出 132 个实际案件候选：118 个运行时 ID、2 个库内独有 ID、12 个手工来源。完整登记如下。

<!-- GENERATED:CANDIDATE_REGISTRY:START -->
| 候选 ID | 标题 | 来源类型 | 版本指纹 | 来源路径 | NPC | 历史质量 | 历史难度 | 状态 |
|---|---|---|---|---|---:|---|---|---|
| legacy-case:sk_1778233968288_h22zu4 | 法租界夜宴之谜 | 运行时+入库 | core:d5e8962b2be4;runtime:966399e48157;library:37018fe45836 | backend\data\scripts\sk_1778233968288_h22zu4.json<br>backend\data\library\scripts\sk_1778233968288_h22zu4.json | 4 | average | 低 | 可评分 |
| legacy-case:sk_1778234321429_ivmagm | 夜宴枪声 | 运行时+入库 | core:0f1ae57efe39;runtime:d8efe4d782b2;library:e5b6e2eb5099 | backend\data\scripts\sk_1778234321429_ivmagm.json<br>backend\data\library\scripts\sk_1778234321429_ivmagm.json | 4 | good | 中 | 可评分 |
| legacy-case:sk_1778290071030_fjq83z | 永昌商号命案 | 运行时+入库 | core:12974cdb3cf1;runtime:cb1980ef108a;library:66070d7c378c | backend\data\scripts\sk_1778290071030_fjq83z.json<br>backend\data\library\scripts\sk_1778290071030_fjq83z.json | 4 | average | 低 | 可评分 |
| legacy-case:sk_1778290233440_ik5wv9 | 古墓夜影 | 运行时+入库 | core:9d73a94274be;runtime:250b0d32cae2;library:e12c5d6e6cc4 | backend\data\scripts\sk_1778290233440_ik5wv9.json<br>backend\data\library\scripts\sk_1778290233440_ik5wv9.json | 4 | average | 低 | 可评分 |
| legacy-case:sk_1778291531046_lnhsyx | 古墓凶影 | 运行时+入库 | core:db85a8b085d8;runtime:c31d28b625c2;library:597ce6e0ccb5 | backend\data\scripts\sk_1778291531046_lnhsyx.json<br>backend\data\library\scripts\sk_1778291531046_lnhsyx.json | 4 | average | 低 | 可评分 |
| legacy-case:sk_1778292366220_bmnd5w | 青铜棺谜案 | 运行时+入库 | core:c08637b9df7c;runtime:4ce36a530380;library:70c137755b97 | backend\data\scripts\sk_1778292366220_bmnd5w.json<br>backend\data\library\scripts\sk_1778292366220_bmnd5w.json | 4 | very_good | 中 | 可评分 |
| legacy-case:sk_1778292562110_yo5kle | 夜宴毒影 | 运行时+入库 | core:2564a7cdfe5e;runtime:0413867af6c4;library:894bd7295083 | backend\data\scripts\sk_1778292562110_yo5kle.json<br>backend\data\library\scripts\sk_1778292562110_yo5kle.json | 4 | very_good | 中 | 可评分 |
| legacy-case:sk_1778292854095_6uyqwu | 墓室血影 | 运行时+入库 | core:6bb6400a0c1b;runtime:9e64637ed9ee;library:ecc07b352eb6 | backend\data\scripts\sk_1778292854095_6uyqwu.json<br>backend\data\library\scripts\sk_1778292854095_6uyqwu.json | 4 | very_good | 中 | 可评分 |
| legacy-case:sk_1778294268643_3gj00p | 暗流之夜 | 运行时+入库 | core:337853014f72;runtime:dae5a8293a73;library:b7f21f2f123a | backend\data\scripts\sk_1778294268643_3gj00p.json<br>backend\data\library\scripts\sk_1778294268643_3gj00p.json | 4 | very_good | 中 | 可评分 |
| legacy-case:sk_1778297411304_lrhtmk | 末日庇护所毒杀案 | 运行时+入库 | core:742cbef51aee;runtime:55007b8cf983;library:db6f4f719e99 | backend\data\scripts\sk_1778297411304_lrhtmk.json<br>backend\data\library\scripts\sk_1778297411304_lrhtmk.json | 4 | good | 中 | 可评分 |
| legacy-case:sk_1778297781852_5v1062 | 核墟·通风口毒杀案 | 运行时+入库 | core:fe70c8def608;runtime:3fe5c1edb9cc;library:da084bd7d711 | backend\data\scripts\sk_1778297781852_5v1062.json<br>backend\data\library\scripts\sk_1778297781852_5v1062.json | 4 | very_good | 高 | 可评分 |
| legacy-case:sk_1778303919999_dnzmry | 废土·避难所暗影 | 运行时独有 | core:7cb27b70a7c6;runtime:9e8e92cc76a7 | backend\data\scripts\sk_1778303919999_dnzmry.json | 4 | — | — | 可评分 |
| legacy-case:sk_1778305974671_g8vcfi | 废土·净化站疑云 | 运行时+入库 | core:c4003ec6fc10;runtime:6dba21f48a5e;library:3d965a6309af | backend\data\scripts\sk_1778305974671_g8vcfi.json<br>backend\data\library\scripts\sk_1778305974671_g8vcfi.json | 4 | very_good | 中 | 可评分 |
| legacy-case:sk_1778306234319_uy5m9x | 锈蚀之约 | 运行时+入库 | core:57ff2e67ffa1;runtime:a3279c6c71ff;library:be16e78105f7 | backend\data\scripts\sk_1778306234319_uy5m9x.json<br>backend\data\library\scripts\sk_1778306234319_uy5m9x.json | 4 | good | 中 | 可评分 |
| legacy-case:sk_1778306703195_tq1xy7 | 废土·锈蚀的时钟 | 运行时+入库 | core:f952fdd3860a;runtime:c8ea62386048;library:17dd926c947f | backend\data\scripts\sk_1778306703195_tq1xy7.json<br>backend\data\library\scripts\sk_1778306703195_tq1xy7.json | 4 | average | 低 | 可评分 |
| legacy-case:sk_1778308934746_bvbc5d | 河神庙祭典疑云 | 运行时+入库 | core:36aaa7bed452;runtime:b0f822c0354c;library:a54fdd1a65ed | backend\data\scripts\sk_1778308934746_bvbc5d.json<br>backend\data\library\scripts\sk_1778308934746_bvbc5d.json | 3 | good | 中 | 可评分 |
| legacy-case:sk_1778309040398_q7mbcn | 傩面血祭 | 运行时+入库 | core:c010a4ca9706;runtime:8185e2815d9d;library:755ad285786a | backend\data\scripts\sk_1778309040398_q7mbcn.json<br>backend\data\library\scripts\sk_1778309040398_q7mbcn.json | 3 | average | 低 | 可评分 |
| legacy-case:sk_1778309574176_kf2c1y | 孤岛残灯 | 运行时+入库 | core:a9d2c8fb827c;runtime:42c7c48255b3;library:a9f6c5ce660a | backend\data\scripts\sk_1778309574176_kf2c1y.json<br>backend\data\library\scripts\sk_1778309574176_kf2c1y.json | 3 | good | 中 | 可评分 |
| legacy-case:sk_1778309666756_ztzkt1 | 校庆日的逆光 | 运行时+入库 | core:c2d826e76750;runtime:b635c6b3a63d;library:c2c2235e4bac | backend\data\scripts\sk_1778309666756_ztzkt1.json<br>backend\data\library\scripts\sk_1778309666756_ztzkt1.json | 3 | very_good | 中 | 可评分 |
| legacy-case:sk_1778309972925_u01pyd | 钱府毒案 | 运行时+入库 | core:09fd576d5031;runtime:cca1f5db500e;library:7c193e40d2a9 | backend\data\scripts\sk_1778309972925_u01pyd.json<br>backend\data\library\scripts\sk_1778309972925_u01pyd.json | 3 | average | 低 | 可评分 |
| legacy-case:sk_1778311059331_76ph8z | 青铜椁室失窃案 | 运行时+入库 | core:8ecc7c00b222;runtime:0fe1569e9a49;library:ce537d6fa6bb | backend\data\scripts\sk_1778311059331_76ph8z.json<br>backend\data\library\scripts\sk_1778311059331_76ph8z.json | 5 | good | 中 | 可评分 |
| legacy-case:sk_1778316390956_v4g0ca | 傩戏面具失窃案 | 运行时+入库 | core:714f26904215;runtime:fc58a93e79b7;library:14ac975a1843 | backend\data\scripts\sk_1778316390956_v4g0ca.json<br>backend\data\library\scripts\sk_1778316390956_v4g0ca.json | 3 | very_good | 中 | 可评分 |
| legacy-case:sk_1778317355584_ljb2f7 | 法租界巡捕房悬案：永昌当铺东家之死 | 运行时+入库 | core:b3abffd2f4bb;runtime:a7a5c783c6d8;library:7d21553355b0 | backend\data\scripts\sk_1778317355584_ljb2f7.json<br>backend\data\library\scripts\sk_1778317355584_ljb2f7.json | 4 | good | 中 | 可评分 |
| legacy-case:sk_1778338439969_qe1r4v | 铜棺蛊影 | 运行时+入库 | core:5be8098acb39;runtime:75ceb5424fff;library:df662ac74339 | backend\data\scripts\sk_1778338439969_qe1r4v.json<br>backend\data\library\scripts\sk_1778338439969_qe1r4v.json | 5 | good | 中 | 可评分 |
| legacy-case:sk_1778345420081_yyrpr0 | 深海之渊 | 运行时+入库 | core:845b6a679241;runtime:9dfa91040445;library:b929ac0e5798 | backend\data\scripts\sk_1778345420081_yyrpr0.json<br>backend\data\library\scripts\sk_1778345420081_yyrpr0.json | 4 | average | 低 | 可评分 |
| legacy-case:sk_1778346307245_hf22wz | 废弃实验室的毒杀案 | 运行时+入库 | core:d21da70adcb1;runtime:a35e93eaabba;library:fd0ce684193a | backend\data\scripts\sk_1778346307245_hf22wz.json<br>backend\data\library\scripts\sk_1778346307245_hf22wz.json | 4 | good | 中 | 可评分 |
| legacy-case:sk_1778346415331_f0g1d0 | 法租界永昌钱庄案 | 运行时独有 | core:6399ca1e161b;runtime:d0fe4fa92559 | backend\data\scripts\sk_1778346415331_f0g1d0.json | 4 | — | — | 可评分 |
| legacy-case:sk_1778346679055_yfv24e | 锈蚀的协议 | 运行时+入库 | core:82bd70903471;runtime:33d3134d4821;library:e9726e4192b9 | backend\data\scripts\sk_1778346679055_yfv24e.json<br>backend\data\library\scripts\sk_1778346679055_yfv24e.json | 4 | good | 中 | 可评分 |
| legacy-case:sk_1778346790581_s95svp | 冰封记忆 | 运行时+入库 | core:794595989e2e;runtime:82271d2fa752;library:354b7159c3fa | backend\data\scripts\sk_1778346790581_s95svp.json<br>backend\data\library\scripts\sk_1778346790581_s95svp.json | 4 | very_good | 高 | 可评分 |
| legacy-case:sk_1778346801107_bspsi9 | 深渊回响 | 运行时独有 | core:8986c92f4381;runtime:ce8681ae6393 | backend\data\scripts\sk_1778346801107_bspsi9.json | 4 | — | — | 可评分 |
| legacy-case:sk_1778347273903_3kgjft | 冷光协议 | 运行时+入库 | core:82de6fc09bf5;runtime:63bf60d798c5;library:02bbe591f2b7 | backend\data\scripts\sk_1778347273903_3kgjft.json<br>backend\data\library\scripts\sk_1778347273903_3kgjft.json | 4 | good | 中 | 可评分 |
| legacy-case:sk_1778349742504_o2c2av | 傩面祭 | 运行时+入库 | core:8cb32c752395;runtime:108a1cc2260e;library:ae90c2456ff1 | backend\data\scripts\sk_1778349742504_o2c2av.json<br>backend\data\library\scripts\sk_1778349742504_o2c2av.json | 3 | good | 中 | 可评分 |
| legacy-case:sk_1778350248688_ov802v | 霓虹之下的暗影 | 运行时+入库 | core:50725ee8fe39;runtime:08c37616359c;library:928cf140a800 | backend\data\scripts\sk_1778350248688_ov802v.json<br>backend\data\library\scripts\sk_1778350248688_ov802v.json | 3 | very_good | 中 | 可评分 |
| legacy-case:sk_1778350502707_0r6us1 | 夜半钟声 | 运行时独有 | core:d6638c58297c;runtime:d8e1b2fb4a9b | backend\data\scripts\sk_1778350502707_0r6us1.json | 4 | — | — | 可评分 |
| legacy-case:sk_1778350533480_n22zdf | 白鹿镇蛊师之死 | 运行时独有 | core:eb07417c6be7;runtime:1929aab63563 | backend\data\scripts\sk_1778350533480_n22zdf.json | 5 | — | — | 可评分 |
| legacy-case:sk_1778350614368_3gl1uv | 深渊之缚 | 运行时独有 | core:8bddee9c348d;runtime:3030d3fbea4c | backend\data\scripts\sk_1778350614368_3gl1uv.json | 4 | — | — | 可评分 |
| legacy-case:sk_1778350785298_vp8n1x | 义体回收站的午夜 | 运行时独有 | core:ccaedcb84ec5;runtime:549bea7bd18f | backend\data\scripts\sk_1778350785298_vp8n1x.json | 3 | — | — | 可评分 |
| legacy-case:sk_1778352345261_kywvdw | 密室之锁 | 运行时独有 | core:399f2c6d41fd;runtime:5b8ea3e9ba94 | backend\data\scripts\sk_1778352345261_kywvdw.json | 4 | — | — | 可评分 |
| legacy-case:sk_1778352605856_61y413 | 沪上烟云录 | 运行时独有 | core:4a05b40d1d38;runtime:32f4b66d09a8 | backend\data\scripts\sk_1778352605856_61y413.json | 4 | — | — | 可评分 |
| legacy-case:sk_1778352711482_mrwo9o | 药局密室 | 运行时独有 | core:a72a57627c25;runtime:709e53582d7b | backend\data\scripts\sk_1778352711482_mrwo9o.json | 4 | — | — | 可评分 |
| legacy-case:sk_1778353102531_yntc08 | 沪上药房命案 | 运行时独有 | core:4f11b5fbec82;runtime:f97974167637 | backend\data\scripts\sk_1778353102531_yntc08.json | 4 | — | — | 可评分 |
| legacy-case:sk_1778354168758_byzasb | 沪江船坞夜影 | 运行时独有 | core:9e14c4879ebc;runtime:08e9afdca9be | backend\data\scripts\sk_1778354168758_byzasb.json | 4 | — | — | 可评分 |
| legacy-case:sk_1778354447254_1b14gt | 永夜钟楼 | 运行时独有 | core:6777f542b4c8;runtime:ec31f8b66d3c | backend\data\scripts\sk_1778354447254_1b14gt.json | 4 | — | — | 可评分 |
| legacy-case:sk_1778354549372_gwgshj | 废土·锈蚀协议 | 运行时独有 | core:a4298f3cb3ab;runtime:c9d3a242c975 | backend\data\scripts\sk_1778354549372_gwgshj.json | 4 | — | — | 可评分 |
| legacy-case:sk_1778460798080_g90brc | 暗流股份 | 运行时独有 | core:a95cb91f2ddd;runtime:d90d59ee8c2e | backend\data\scripts\sk_1778460798080_g90brc.json | 4 | — | — | 可评分 |
| legacy-case:sk_1778461385852_weyqvl | 永夜钟楼 | 运行时独有 | core:2f0e38e413b5;runtime:631882ee1af3 | backend\data\scripts\sk_1778461385852_weyqvl.json | 4 | — | — | 可评分 |
| legacy-case:sk_1778461919834_02cztq | 深渊回响 | 运行时独有 | core:0fad6d671547;runtime:e2e91f5e4c43 | backend\data\scripts\sk_1778461919834_02cztq.json | 4 | — | — | 可评分 |
| legacy-case:sk_1778463679161_n6yrg3 | 孤岛孤儿院·第七夜 | 运行时独有 | core:858ed35b7bcb;runtime:6bb586528352 | backend\data\scripts\sk_1778463679161_n6yrg3.json | 3 | — | — | 可评分 |
| legacy-case:sk_1778463934616_zk6ggy | 校庆日·反转的奖杯 | 运行时独有 | core:f06dca694635;runtime:e154512125df | backend\data\scripts\sk_1778463934616_zk6ggy.json | 4 | — | — | 可评分 |
| legacy-case:sk_1778464023824_rk6uu1 | 江宁织造府铜尺案 | 运行时独有 | core:2088c5a2961b;runtime:6177b8c0c553 | backend\data\scripts\sk_1778464023824_rk6uu1.json | 3 | — | — | 可评分 |
| legacy-case:sk_1778464411101_y08x2u | 冰封标本室 | 运行时独有 | core:1d7cbc293310;runtime:4549073d25e1 | backend\data\scripts\sk_1778464411101_y08x2u.json | 4 | — | — | 可评分 |
| legacy-case:sk_1778464468049_7pfrqq | 青铜椁室疑云 | 运行时独有 | core:968a2b85d46b;runtime:71c49df47669 | backend\data\scripts\sk_1778464468049_7pfrqq.json | 5 | — | — | 可评分 |
| legacy-case:sk_1778464496234_t6t7t2 | 星夜号晚宴谋杀案 | 运行时独有 | core:5e1671ac559b;runtime:4814d5fb37ec | backend\data\scripts\sk_1778464496234_t6t7t2.json | 3 | — | — | 可评分 |
| legacy-case:sk_1778464605153_qvv1t2 | 遗产重构协议 | 运行时独有 | core:9dec6484f1c0;runtime:70e1c715f37b | backend\data\scripts\sk_1778464605153_qvv1t2.json | 5 | — | — | 可评分 |
| legacy-case:sk_1778464688203_tzdtw8 | 永夜冰渊 | 运行时独有 | core:df90b0ba7690;runtime:61a9d95b95bd | backend\data\scripts\sk_1778464688203_tzdtw8.json | 3 | — | — | 可评分 |
| legacy-case:sk_1778464843961_1uct2o | 血夜禁酒令 | 运行时独有 | core:5fe7c55aba12;runtime:91d0df6e8275 | backend\data\scripts\sk_1778464843961_1uct2o.json | 3 | — | — | 可评分 |
| legacy-case:sk_1778464930192_b7gv2v | 锈锚码头毒针案 | 运行时独有 | core:76a421e79d06;runtime:edee4b85dffd | backend\data\scripts\sk_1778464930192_b7gv2v.json | 3 | — | — | 可评分 |
| legacy-case:sk_1778465171654_9fh8ts | 北极星坠落 | 运行时+入库 | core:a454a12f0a92;runtime:324fcd9d0821;library:ebb8081a1b0b | backend\data\scripts\sk_1778465171654_9fh8ts.json<br>backend\data\library\scripts\sk_1778465171654_9fh8ts.json | 5 | good | medium | 可评分 |
| legacy-case:sk_1778465281754_0s0ejv | 火焰幻影 | 运行时独有 | core:a67ad6908660;runtime:b374204b7c6b | backend\data\scripts\sk_1778465281754_0s0ejv.json | 5 | — | — | 可评分 |
| legacy-case:sk_1778465478256_vtba9k | 量化暗线 | 运行时独有 | core:a9a9ef99cfa6;runtime:2779563e4859 | backend\data\scripts\sk_1778465478256_vtba9k.json | 4 | — | — | 可评分 |
| legacy-case:sk_1778465866868_nviung | 雨林基因站命案 | 运行时独有 | core:6cb8c29b9d34;runtime:1bb79ae5e5d2 | backend\data\scripts\sk_1778465866868_nviung.json | 3 | — | — | 可评分 |
| legacy-case:sk_1778466230828_w0asip | 河神祭典谋杀案 | 运行时独有 | core:d1421e2e4320;runtime:3a1e94a44ce4 | backend\data\scripts\sk_1778466230828_w0asip.json | 4 | — | — | 可评分 |
| legacy-case:sk_1778466349711_y8oto4 | 傩戏面具下的祭坛 | 运行时独有 | core:abefd7722ff1;runtime:4c42bfb274b5 | backend\data\scripts\sk_1778466349711_y8oto4.json | 4 | — | — | 可评分 |
| legacy-case:sk_1778466446561_a03ev4 | 图书馆闭馆之谜 | 运行时独有 | core:62860cb729fd;runtime:b920f6e623ad | backend\data\scripts\sk_1778466446561_a03ev4.json | 3 | — | — | 可评分 |
| legacy-case:sk_1778466689502_1gpdc4 | 图书馆闭馆之谜 | 运行时独有 | core:1577172ad5ff;runtime:2abbf5c50889 | backend\data\scripts\sk_1778466689502_1gpdc4.json | 4 | — | — | 可评分 |
| legacy-case:sk_1778466805441_npcuk0 | 图书馆闭馆之谜 | 运行时独有 | core:7d89b195cdec;runtime:9dde979955af | backend\data\scripts\sk_1778466805441_npcuk0.json | 4 | — | — | 可评分 |
| legacy-case:sk_1778467889172_jv87r9 | 青铜椁咒 | 运行时独有 | core:bf1a810783f5;runtime:023b8d7b9483 | backend\data\scripts\sk_1778467889172_jv87r9.json | 5 | — | — | 可评分 |
| legacy-case:sk_1778468075778_n4j45f | 废土风车镇·水源权杖 | 运行时独有 | core:960f64aeb971;runtime:8d4490dc1ad2 | backend\data\scripts\sk_1778468075778_n4j45f.json | 5 | — | — | 可评分 |
| legacy-case:sk_1778468380720_7qt4w8 | 青铜井谜案 | 运行时独有 | core:ee7430d15140;runtime:95856e088622 | backend\data\scripts\sk_1778468380720_7qt4w8.json | 5 | — | — | 可评分 |
| legacy-case:sk_1778472313664_q212yd | 药瓶暗格 | 运行时独有 | core:cc49b1da5a59;runtime:ddb0ad772bde | backend\data\scripts\sk_1778472313664_q212yd.json | 4 | — | — | 可评分 |
| legacy-case:sk_1778473794696_mhbxmu | 法租界夜总会谋杀案 | 运行时独有 | core:07258ce25354;runtime:32d56aabf738 | backend\data\scripts\sk_1778473794696_mhbxmu.json | 4 | — | — | 可评分 |
| legacy-case:sk_1778475094263_jmsqem | 数字遗产迷局 | 运行时+入库 | core:0234241b4832;runtime:9ba9185d4673;library:b0471d8a3be4 | backend\data\scripts\sk_1778475094263_jmsqem.json<br>backend\data\library\scripts\sk_1778475094263_jmsqem.json | 5 | good | medium | 可评分 |
| legacy-case:sk_1778475160148_z03qow | 沉默频率 | 运行时+入库 | core:2a8b31fab27e;runtime:37bdacb82eb1;library:fa89047cf06f | backend\data\scripts\sk_1778475160148_z03qow.json<br>backend\data\library\scripts\sk_1778475160148_z03qow.json | 5 | good | medium | 可评分 |
| legacy-case:sk_1778475890802_jz6d8t | 夜莺公馆血案 | 运行时+入库 | core:dbf21c3f54d4;runtime:e7c62d89377d;library:0f8699db992f | backend\data\scripts\sk_1778475890802_jz6d8t.json<br>backend\data\library\scripts\sk_1778475890802_jz6d8t.json | 4 | good | medium | 可评分 |
| legacy-case:sk_1778477106612_7w0lgd | 双面账本 | 运行时独有 | core:e3c110684648;runtime:0ab274c724f5 | backend\data\scripts\sk_1778477106612_7w0lgd.json | 4 | — | — | 可评分 |
| legacy-case:sk_1778477119294_hl83ys | 校园钟楼谜案 | 运行时独有 | core:f638dce1d634;runtime:f819c50f9dc1 | backend\data\scripts\sk_1778477119294_hl83ys.json | 4 | — | — | 可评分 |
| legacy-case:sk_1778477132437_425npn | 勒杀·双生花 | 运行时独有 | core:f095099cc33c;runtime:8799752bba37 | backend\data\scripts\sk_1778477132437_425npn.json | 3 | — | — | 可评分 |
| legacy-case:sk_1778477661055_pbcq4v | 校园钟楼谜案 | 运行时独有 | core:17f4f95223ce;runtime:0c6923fc4204 | backend\data\scripts\sk_1778477661055_pbcq4v.json | 4 | — | — | 可评分 |
| legacy-case:sk_1778479348043_hzrnw6 | 深蓝之下，钟声停止 | 运行时+入库 | core:69a45ec82413;runtime:02b0cb025774;library:0974c4f6083f | backend\data\scripts\sk_1778479348043_hzrnw6.json<br>backend\data\library\scripts\sk_1778479348043_hzrnw6.json | 4 | good | medium | 可评分 |
| legacy-case:sk_1778485738106_mhqdif | 极夜种子库 | 运行时+入库 | core:154502eff037;runtime:ac625c7d655b;library:713563295ec6 | backend\data\scripts\sk_1778485738106_mhqdif.json<br>backend\data\library\scripts\sk_1778485738106_mhqdif.json | 4 | very_good | high | 可评分 |
| legacy-case:sk_1778740838987_qih70w | 紫禁城血玉案 | 运行时+入库 | core:7e4e34086151;runtime:fc12f1877d0b;library:84c4702dce64 | backend\data\scripts\sk_1778740838987_qih70w.json<br>backend\data\library\scripts\sk_1778740838987_qih70w.json | 3 | good | medium | 可评分 |
| legacy-case:sk_1778740839484_wkjexn | 寒链之种 | 运行时+入库 | core:2f9b87e7d3ac;runtime:6a54f5597959;library:cc7bd7ce4876 | backend\data\scripts\sk_1778740839484_wkjexn.json<br>backend\data\library\scripts\sk_1778740839484_wkjexn.json | 4 | good | medium | 可评分 |
| legacy-case:sk_1778745182983_5rpym4 | 镜中密室 | 运行时独有 | core:0ecbae196ab1;runtime:e15c63b834cb | backend\data\scripts\sk_1778745182983_5rpym4.json | 6 | — | — | 范围外-6人 |
| legacy-case:sk_1778745187742_hyoxed | 镜中迷踪 | 运行时+入库 | core:34b465c7b254;runtime:9830f9d8155b;library:4087095f5d74 | backend\data\scripts\sk_1778745187742_hyoxed.json<br>backend\data\library\scripts\sk_1778745187742_hyoxed.json | 6 | average | medium | 范围外-6人 |
| legacy-case:sk_1778745483909_vu8rg3 | 镜中密室 | 运行时独有 | core:ed6ed18cc6fe;runtime:2d148e0c694d | backend\data\scripts\sk_1778745483909_vu8rg3.json | 6 | — | — | 范围外-6人 |
| legacy-case:sk_1778745587272_itobh3 | 镜中密室 | 运行时独有 | core:dd4f58757cc0;runtime:9c14bca8d78b | backend\data\scripts\sk_1778745587272_itobh3.json | 6 | — | — | 范围外-6人 |
| legacy-case:sk_1778746012800_12vlj7 | 镜中密室 | 运行时独有 | core:c4daa410b49a;runtime:460875ea65e8 | backend\data\scripts\sk_1778746012800_12vlj7.json | 6 | — | — | 范围外-6人 |
| legacy-case:sk_1778746206386_0pxq73 | 镜中密室 | 运行时+入库 | core:0470b9ae7ce1;runtime:1fcefde67e31;library:c0a4a1c44cec | backend\data\scripts\sk_1778746206386_0pxq73.json<br>backend\data\library\scripts\sk_1778746206386_0pxq73.json | 6 | average | medium | 范围外-6人 |
| legacy-case:sk_1778746387966_h85vta | 血色晚宴 | 运行时+入库 | core:eb51596297ce;runtime:a59dadadf70f;library:65a9e324a205 | backend\data\scripts\sk_1778746387966_h85vta.json<br>backend\data\library\scripts\sk_1778746387966_h85vta.json | 6 | average | low | 范围外-6人 |
| legacy-case:sk_1778746389198_k42ugj | 豪门夜宴谋杀案 | 运行时独有 | core:fda3b789fdc4;runtime:caf1abf05209 | backend\data\scripts\sk_1778746389198_k42ugj.json | 6 | — | — | 范围外-6人 |
| legacy-case:sk_1778746456419_puuldo | 东方快车·迷雾 | 运行时+入库 | core:bf78a07ac56b;runtime:34e1b5baf9d3;library:b57fc49724e1 | backend\data\scripts\sk_1778746456419_puuldo.json<br>backend\data\library\scripts\sk_1778746456419_puuldo.json | 6 | good | medium | 范围外-6人 |
| legacy-case:sk_1778746457710_ye42rt | 东方快车上的阴影 | 运行时独有 | core:3158b9096301;runtime:324afc9fa4e0 | backend\data\scripts\sk_1778746457710_ye42rt.json | 6 | — | — | 范围外-6人 |
| legacy-case:sk_1778751084051_1f1r3y | 东方快车·暗影 | 运行时+入库 | core:e18a6955b20c;runtime:e861d475b3f1;library:87d91e360722 | backend\data\scripts\sk_1778751084051_1f1r3y.json<br>backend\data\library\scripts\sk_1778751084051_1f1r3y.json | 6 | average | medium | 范围外-6人 |
| legacy-case:sk_1778788836367_n5fqyn | 钟楼诡影 | 运行时+入库 | core:a63d27e359a6;runtime:68f47e917e0f;library:a693d9b24100 | backend\data\scripts\sk_1778788836367_n5fqyn.json<br>backend\data\library\scripts\sk_1778788836367_n5fqyn.json | 4 | good | medium | 可评分 |
| legacy-case:sk_1778788879523_n16uc9 | 校园钟楼谜案 | 运行时+入库 | core:a7f5de8b09c9;runtime:5a84c89bb3e9;library:cd41ddecdb82 | backend\data\scripts\sk_1778788879523_n16uc9.json<br>backend\data\library\scripts\sk_1778788879523_n16uc9.json | 4 | good | medium | 可评分 |
| legacy-case:sk_1778788914099_0wvq8b | 钟楼魅影 | 运行时+入库 | core:47a9f7ecd866;runtime:f894e1652e82;library:604ca90d412d | backend\data\scripts\sk_1778788914099_0wvq8b.json<br>backend\data\library\scripts\sk_1778788914099_0wvq8b.json | 3 | good | medium | 可评分 |
| legacy-case:sk_1778788946420_3aacbx | 午夜钟楼 | 运行时+入库 | core:0a0fa0b12e9a;runtime:9401bf19bac0;library:039eaac4eedd | backend\data\scripts\sk_1778788946420_3aacbx.json<br>backend\data\library\scripts\sk_1778788946420_3aacbx.json | 3 | good | medium | 可评分 |
| legacy-case:sk_1778788987187_iomntw | 紫禁城血案 | 运行时+入库 | core:7f8b1afddebf;runtime:1472adb5c052;library:36f4133af498 | backend\data\scripts\sk_1778788987187_iomntw.json<br>backend\data\library\scripts\sk_1778788987187_iomntw.json | 3 | good | medium | 可评分 |
| legacy-case:sk_1778789039596_agqris | 夜莺之死 | 运行时+入库 | core:3055bae75e27;runtime:748d709260c8;library:9425410f94bf | backend\data\scripts\sk_1778789039596_agqris.json<br>backend\data\library\scripts\sk_1778789039596_agqris.json | 5 | good | medium | 可评分 |
| legacy-case:sk_1778789081394_eus8bh | 赛博遗产：时间循环谋杀 | 运行时+入库 | core:8af2b0a64ac5;runtime:47bc24335885;library:13878a9d4e8f | backend\data\scripts\sk_1778789081394_eus8bh.json<br>backend\data\library\scripts\sk_1778789081394_eus8bh.json | 5 | good | medium | 可评分 |
| legacy-case:sk_1778789131524_d1budt | 寂静频率 | 运行时+入库 | core:72c6258488fa;runtime:3ecb66abf0d8;library:713c617a9217 | backend\data\scripts\sk_1778789131524_d1budt.json<br>backend\data\library\scripts\sk_1778789131524_d1budt.json | 5 | good | medium | 可评分 |
| legacy-case:sk_1778789172499_gk9xbs | 钟楼谜影 | 运行时+入库 | core:6d4ce5377960;runtime:0b971b8a8baf;library:4b295d57dc25 | backend\data\scripts\sk_1778789172499_gk9xbs.json<br>backend\data\library\scripts\sk_1778789172499_gk9xbs.json | 4 | good | medium | 可评分 |
| legacy-case:sk_1778789209904_fgugmn | 冷链暗流 | 运行时+入库 | core:a4e9961a5082;runtime:13377766b506;library:17e63ee896e2 | backend\data\scripts\sk_1778789209904_fgugmn.json<br>backend\data\library\scripts\sk_1778789209904_fgugmn.json | 4 | good | medium | 可评分 |
| legacy-case:sk_1778789247067_iphdv1 | 钟楼魅影 | 运行时+入库 | core:a9765c2dfe03;runtime:6d15f5e5fcbf;library:a79921ed7f84 | backend\data\scripts\sk_1778789247067_iphdv1.json<br>backend\data\library\scripts\sk_1778789247067_iphdv1.json | 4 | good | medium | 可评分 |
| legacy-case:sk_1778789285672_jd0t7a | 无声的钟楼 | 运行时+入库 | core:b71940ccf2de;runtime:f436cb689630;library:a674b6b75994 | backend\data\scripts\sk_1778789285672_jd0t7a.json<br>backend\data\library\scripts\sk_1778789285672_jd0t7a.json | 4 | average | medium | 可评分 |
| legacy-case:sk_1778789317091_mwxx4x | 钟楼魅影 | 运行时+入库 | core:352dca15a075;runtime:4f7434945f3f;library:f4971dbf4e4a | backend\data\scripts\sk_1778789317091_mwxx4x.json<br>backend\data\library\scripts\sk_1778789317091_mwxx4x.json | 3 | good | medium | 可评分 |
| legacy-case:sk_1778789348036_ewt5qy | 深夜实验室的倒计时 | 运行时+入库 | core:14d5fd661c1f;runtime:ed74406c37e6;library:169fe25c2fec | backend\data\scripts\sk_1778789348036_ewt5qy.json<br>backend\data\library\scripts\sk_1778789348036_ewt5qy.json | 3 | good | medium | 可评分 |
| legacy-case:sk_1778789386137_a8ivn6 | 紫禁城血案 | 运行时+入库 | core:de541ad6974e;runtime:5b06774659c2;library:1db0c306c394 | backend\data\scripts\sk_1778789386137_a8ivn6.json<br>backend\data\library\scripts\sk_1778789386137_a8ivn6.json | 3 | average | medium | 可评分 |
| legacy-case:sk_1778789430903_miws5n | 钟楼诡影 | 运行时+入库 | core:26c5b1e6c42f;runtime:750ea593431e;library:0cedd825df3c | backend\data\scripts\sk_1778789430903_miws5n.json<br>backend\data\library\scripts\sk_1778789430903_miws5n.json | 5 | good | medium | 可评分 |
| legacy-case:sk_1778789473333_7d96a6 | 赛博遗产：智械之殇 | 运行时+入库 | core:863caa8dbd89;runtime:d076d68d4490;library:1a951295a404 | backend\data\scripts\sk_1778789473333_7d96a6.json<br>backend\data\library\scripts\sk_1778789473333_7d96a6.json | 5 | good | medium | 可评分 |
| legacy-case:sk_1778789519815_vrx844 | 寒夜电波 | 运行时+入库 | core:ea9fae3b4e63;runtime:84486d69b361;library:34990f5cd549 | backend\data\scripts\sk_1778789519815_vrx844.json<br>backend\data\library\scripts\sk_1778789519815_vrx844.json | 5 | good | medium | 可评分 |
| legacy-case:sk_1778789559381_t897zf | 钟楼谜影 | 运行时+入库 | core:b555932761cc;runtime:9e167a703053;library:f6ff3b2991d0 | backend\data\scripts\sk_1778789559381_t897zf.json<br>backend\data\library\scripts\sk_1778789559381_t897zf.json | 4 | good | medium | 可评分 |
| legacy-case:sk_1778789604664_b07ty7 | 冷库之种 | 运行时+入库 | core:7e329aa6d0a2;runtime:cd20f06c1c77;library:9d46bf908911 | backend\data\scripts\sk_1778789604664_b07ty7.json<br>backend\data\library\scripts\sk_1778789604664_b07ty7.json | 4 | good | medium | 可评分 |
| legacy-case:sk_1778824262653_2g8st1 | 废弃实验室之谜 | 运行时+入库 | core:bd6800c16f20;runtime:d6c690f922a0;library:169a6dfa9752 | backend\data\scripts\sk_1778824262653_2g8st1.json<br>backend\data\library\scripts\sk_1778824262653_2g8st1.json | 4 | average | low | 可评分 |
| legacy-case:sk_1778824726991_7h44gg | 夜莺公馆谋杀案 | 运行时+入库 | core:27cd19ce4038;runtime:f1ef85a048d7;library:76a7b0c67274 | backend\data\scripts\sk_1778824726991_7h44gg.json<br>backend\data\library\scripts\sk_1778824726991_7h44gg.json | 4 | average | medium | 可评分 |
| legacy-case:sk_1778832182971_84qd81 | 夜班急诊 | 运行时+入库 | core:d052afe13c84;runtime:35185989acd6;library:74a1734c7ce0 | backend\data\scripts\sk_1778832182971_84qd81.json<br>backend\data\library\scripts\sk_1778832182971_84qd81.json | 4 | average | low | 可评分 |
| legacy-case:sk_1778832185702_xy3xts | 血色病房 | 运行时+入库 | core:0dc164d3253c;runtime:e2d6c7043c68;library:0a94ef6bbc0a | backend\data\scripts\sk_1778832185702_xy3xts.json<br>backend\data\library\scripts\sk_1778832185702_xy3xts.json | 4 | average | low | 可评分 |
| legacy-case:sk_1779089888293_3e9c4s | 夜雨阑珊 | 运行时独有 | core:d1d20b49ed47;runtime:2c65f2955ca4 | backend\data\scripts\sk_1779089888293_3e9c4s.json | 4 | — | — | 可评分 |
| legacy-case:sk_1778308688308_bhx2zs | 冥宴纸嫁衣 | 入库独有 | core:9bfe96ec630b;library:e1d72d040397 | backend\data\library\scripts\sk_1778308688308_bhx2zs.json | 3 | average | 中 | 可评分 |
| legacy-case:sk_1778351599169_9doudj | AI遗嘱执行日 | 入库独有 | core:31bffe1451e2;library:30e658001ddf | backend\data\library\scripts\sk_1778351599169_9doudj.json | 5 | good | medium | 可评分 |
| legacy-case:manual-1 | 恶魔岛的最后晚餐 | 手工来源 | source:f48267c856d2 | backend\data\manual\1.json | 3 | 好 | 中 | 可评分 |
| legacy-case:manual-2 | 废土红奁：机械降神 | 手工来源 | source:f60c2db77c2d | backend\data\manual\2.json | 3 | 好 | 高 | 可评分 |
| legacy-case:manual-3 | 深宅锁命 | 手工来源 | source:210a9a11f30a | backend\data\manual\3.json | 3 | 好 | 高 | 可评分 |
| legacy-case:manual-4 | 晚钟响起：天台余震 | 手工来源 | source:cf48477b3ddd | backend\data\manual\4.json | 3 | 一般 | 中 | 可评分 |
| legacy-case:manual-5 | 深海余烬 | 手工来源 | source:31bcd73a0407 | backend\data\manual\5.json | 3 | 一般 | 低 | 可评分 |
| legacy-case:manual-6 | 雍正朝肃王府暗影：书房喋痕 | 手工来源 | source:bdd654e825a6 | backend\data\manual\6.json | 3 | 好 | 高 | 可评分 |
| legacy-case:manual-7 | 肃王府暗影：书房喋血 | 手工来源 | source:333519479dd3 | backend\data\manual\7.json | 3 | 差 | 中 | 可评分 |
| legacy-case:manual-8 | 寒山孤影 | 手工来源 | source:39a4e10aa73f | backend\data\manual\8.json | 4 | 好 | 高 | 可评分 |
| legacy-case:manual-9 | 邙山诡茔：断龙石下的亡魂 | 手工来源 | source:87d62c3d93fb | backend\data\manual\9.json | 5 | 好 | 高 | 可评分 |
| legacy-case:manual-10 | 傩面诡录 | 手工来源 | source:3355dec9a210 | backend\data\manual\10.json | 5 | 好 | 高 | 可评分 |
| legacy-case:manual-11 | 夜寒孤城 | 手工来源 | source:27345b0361ec | backend\data\manual\11.json | 5 | 好 | 高 | 可评分 |
| legacy-case:manual-untitled-draft | 冥宴纸嫁衣 | 手工来源 | source:adcd908361fb | backend\data\manual\新建 文本文档.json | 3 | 一般 | 中 | 可评分 |
<!-- GENERATED:CANDIDATE_REGISTRY:END -->

### 模板与生成案例来源

| 模板 ID | 版本指纹 | 来源路径 | 规模/作用 | 候选处理 |
|---|---|---|---|---|
| `legacy-template:curated-seed-v1` | `sha256:53b88c47f581` | `backend/scripts/seed-curated-quality-scripts.js` | 22 个固定题材种子，通过统一人物/场景/证据构造器展开 | 作为一个模板家族审查；具体已落盘结果仍按 `sk_*` 候选登记 |
| `legacy-template:quality-seed-v1` | `sha256:b6a8e3253aae` | `backend/scripts/seed-quality-scripts.js` | 10 个固定质量种子 | 作为一个模板家族审查，不把十个标题直接视为十份已验证成品 |
| `legacy-template:bulk-archetype-v1` | `sha256:7ae593df50ef` | `backend/scripts/seed-bulk-quality-scripts.js` | 20 类原型 × 10 个标题后缀，默认生成 100 份 | 作为同质化与原创风险证据；不进入参考短名单 |
| `legacy-template:model-skeleton-v2` | `sha256:1dddf1d3a104` + `sha256:3dd51171052e` | `backend/config/prompts.js`、`backend/services/scriptGenerator.js` | 模型生成事实骨架、修复、渲染并转旧会话结构 | 作为旧机制依赖与失败经验，不作为案件候选 |
| `legacy-template:pure-text-import-v1` | `sha256:bb0217befaf1` | `高质量纯文字剧本生成提示词.txt`、`scriptGenerator.manualTextToSkeleton()` | 十二章节纯文字输入转 skeleton | 只保留“事实稳定、口供边界、证据链”抽象要求 |

固定种子标题仅用于来源追踪。精选种子共 22 个，覆盖剧院、橡胶园、码头、修道院、空中花园、唐代坊市、冷战电台、皮影戏班、深海、雪山、江南商会、疗养别墅、马戏团、冰湖、航班、交易所、照相馆、废土城镇、温泉、无人机、沙漠考古和雨林基因库；质量种子共 10 个，覆盖邮轮、雪国列车、AI 遗嘱、民俗潮祭、月面基地、极光疗养院、古蜀祭坑、VR 馆、禁酒令酒吧和蜡像馆。它们的具体组合不得进入新蓝图。

### 登记结论

- 132 个实际案件均有源路径和内容版本指纹。
- 67 组工作稿/入库稿只登记一次，库元数据作为附加来源保留。
- 32 个固定种子与批量/模型/导入模板均有版本与处理方式。
- 未把客户端、构建产物、依赖、日志或旧管理功能误计为案件候选。

## 去具体化结构摘要

摘要使用下列代码，目的是比较设计问题，不携带足以复原旧案的人名、具体物件、场景组合、作案步骤或对白。

| 维度 | 代码 | 去具体化含义 |
|---|---|---|
| 核心命题 | `M1` | 利益、继承或资源控制导致责任行为 |
|  | `M2` | 长期胁迫、控制或自保压力爆发 |
|  | `M3` | 旧怨、伤害或失去引发报复 |
|  | `M4` | 保护他人、阻止更大伤害或伦理冲突 |
|  | `M5` | 生存共同体中的配给、权力与秩序冲突 |
|  | `M6` | 为避免揭发、追责或秘密暴露而灭口 |
|  | `M7` | 旧稿动机混合或证据不足，需人工重构 |
| 初始印象 | `I1` | 家族、豪门或私人宴会中的封闭嫌疑圈 |
|  | `I2` | 公司、商号、医院等组织内部冲突 |
|  | `I3` | 灾后或资源稀缺共同体 |
|  | `I4` | 历史、民俗或仪式表象 |
|  | `I5` | 校园或未成年人相关环境 |
|  | `I6` | 旅途、孤岛、极地或其他隔绝空间 |
|  | `I7` | 科研、数字技术或近未来机构 |
|  | `I8` | 墓葬、考古或地下封闭空间 |
|  | `I9` | 其他通用封闭场景 |
| 认知变化 | `A1` | 表面事故/自杀被重解释为预谋责任 |
|  | `A2` | 超自然或仪式表象被还原为现实行为 |
|  | `A3` | 显眼动机让位于能力、机会与隐藏行动 |
|  | `A4` | 日常流程或普通物件被重解释为预设机制 |
|  | `A5` | 外部威胁表象被还原为内部人行为 |
| 关系冲突 | `R0` | 主要仍是角色各自与中心人物的放射关系 |
|  | `R1` | 有 1–2 组角色间交叉事实，可重构但尚不成网络 |
|  | `R2` | 有至少 3 组交叉事实，具备网络化潜力 |
|  | `R3` | 共同制度/资源把多人选择绑在一起，仍需补人物直连 |
| 谎言 | `L1` | 责任人伪造行踪或时序 |
|  | `L2` | 篡改、转移或销毁物证/记录 |
|  | `L3` | 非责任人因隐私、相邻过失或保护关系隐瞒 |
|  | `L4` | 错误认知或听说造成不实口供 |
|  | `L5` | 旧稿只有自由文本秘密，没有可审计 `Claim` 状态 |
| 证据 | `D` / `P` / `W` | 文书/数字记录、物理痕迹、口供/关系证据三类是否出现 |
| 节奏 | `T3` / `T4` / `T5` / `T6` | 3/4/5/6 人旧配额节奏；`T6` 超出 Demo 范围 |
| 旧机制 | `O1` / `O2` / `O3` | 两轮硬搜证、模型辅助裁决、每 NPC 专属场景/固定证物配额 |

<!-- GENERATED:ABSTRACT_MATRIX:START -->
| 候选 ID | 标题 | 命题 | 初始 | 变化 | 关系 | 谎言 | 证据结构 | 节奏 | 旧依赖 |
|---|---|---|---|---|---|---|---|---|---|
| legacy-case:sk_1778233968288_h22zu4 | 法租界夜宴之谜 | M1 | I4 | A3 | R1 | L1+L2+L3+L5 | D+P;E4;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778234321429_ivmagm | 夜宴枪声 | M2 | I4 | A3 | R1 | L1+L2+L3+L5 | P+W;E5;C12 | T4 | O1+O2+O3 |
| legacy-case:sk_1778290071030_fjq83z | 永昌商号命案 | M1 | I4 | A3 | R2 | L1+L2+L3+L5 | D+P+W;E3;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778290233440_ik5wv9 | 古墓夜影 | M4 | I8 | A3 | R2 | L1+L2+L3+L5 | D+P+W;E5;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778291531046_lnhsyx | 古墓凶影 | M1 | I8 | A3 | R2 | L1+L2+L3+L5 | D+P+W;E4;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778292366220_bmnd5w | 青铜棺谜案 | M7 | I8 | A3 | R2 | L1+L2+L3+L5 | P+W;E5;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778292562110_yo5kle | 夜宴毒影 | M2 | I4 | A4 | R2 | L1+L2+L3+L5 | D+P+W;E3;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778292854095_6uyqwu | 墓室血影 | M3 | I8 | A3 | R2 | L1+L2+L3+L5 | D+P;E4;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778294268643_3gj00p | 暗流之夜 | M1 | I1 | A4 | R1 | L1+L2+L3+L5 | D+P+W;E6;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778297411304_lrhtmk | 末日庇护所毒杀案 | M5 | I3 | A3 | R3 | L1+L3+L5 | D+P+W;E3;C13 | T4 | O1+O2+O3 |
| legacy-case:sk_1778297781852_5v1062 | 核墟·通风口毒杀案 | M5 | I3 | A4 | R3 | L1+L2+L3+L5 | D+P+W;E3;C12 | T4 | O1+O2+O3 |
| legacy-case:sk_1778303919999_dnzmry | 废土·避难所暗影 | M5 | I3 | A4 | R3 | L1+L3+L5 | D+P;E4;C12 | T4 | O1+O2+O3 |
| legacy-case:sk_1778305974671_g8vcfi | 废土·净化站疑云 | M5 | I3 | A4 | R3 | L1+L2+L3+L5 | D+P+W;E4;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778306234319_uy5m9x | 锈蚀之约 | M5 | I3 | A3 | R3 | L1+L2+L3+L5 | D+P+W;E3;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778306703195_tq1xy7 | 废土·锈蚀的时钟 | M2 | I3 | A3 | R3 | L1+L3+L5 | D+P+W;E3;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778308934746_bvbc5d | 河神庙祭典疑云 | M1 | I4 | A2 | R1 | L1+L2+L3+L5 | D+P;E4;C12 | T3 | O1+O2+O3 |
| legacy-case:sk_1778309040398_q7mbcn | 傩面血祭 | M7 | I4 | A2 | R2 | L1+L2+L3+L5 | P+W;E3;C12 | T3 | O1+O2+O3 |
| legacy-case:sk_1778309574176_kf2c1y | 孤岛残灯 | M3 | I6 | A4 | R1 | L1+L2+L3+L5 | D+P+W;E3;C12 | T3 | O1+O2+O3 |
| legacy-case:sk_1778309666756_ztzkt1 | 校庆日的逆光 | M2 | I5 | A3 | R2 | L1+L2+L3+L5 | D+P+W;E5;C12 | T3 | O1+O2+O3 |
| legacy-case:sk_1778309972925_u01pyd | 钱府毒案 | M6 | I4 | A3 | R1 | L1+L2+L3+L5 | D+P+W;E3;C12 | T3 | O1+O2+O3 |
| legacy-case:sk_1778311059331_76ph8z | 青铜椁室失窃案 | M3 | I8 | A4 | R2 | L1+L2+L3+L5 | D+P+W;E3;C20 | T5 | O1+O2+O3 |
| legacy-case:sk_1778316390956_v4g0ca | 傩戏面具失窃案 | M7 | I4 | A2 | R1 | L1+L2+L3+L5 | D+P;E3;C12 | T3 | O1+O2+O3 |
| legacy-case:sk_1778317355584_ljb2f7 | 法租界巡捕房悬案：永昌当铺东家之死 | M2 | I4 | A4 | R2 | L1+L2+L3+L5 | D+P+W;E3;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778338439969_qe1r4v | 铜棺蛊影 | M3 | I8 | A3 | R2 | L1+L2+L3+L5 | D+P+W;E3;C20 | T5 | O1+O2+O3 |
| legacy-case:sk_1778345420081_yyrpr0 | 深海之渊 | M1 | I6 | A1 | R2 | L1+L2+L3+L5 | D+P+W;E3;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778346307245_hf22wz | 废弃实验室的毒杀案 | M7 | I7 | A4 | R2 | L1+L2+L3+L5 | D+P+W;E3;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778346415331_f0g1d0 | 法租界永昌钱庄案 | M1 | I4 | A3 | R2 | L1+L2+L3+L5 | D+P;E3;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778346679055_yfv24e | 锈蚀的协议 | M6 | I3 | A4 | R3 | L1+L2+L3+L5 | D+P+W;E3;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778346790581_s95svp | 冰封记忆 | M2 | I7 | A3 | R2 | L1+L3+L5 | D+P+W;E3;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778346801107_bspsi9 | 深渊回响 | M6 | I6 | A4 | R2 | L1+L2+L3+L5 | D+P+W;E4;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778347273903_3kgjft | 冷光协议 | M4 | I7 | A4 | R2 | L1+L2+L3+L5 | D+P;E3;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778349742504_o2c2av | 傩面祭 | M2 | I4 | A2 | R2 | L1+L2+L3+L5 | D+P+W;E3;C12 | T3 | O1+O2+O3 |
| legacy-case:sk_1778350248688_ov802v | 霓虹之下的暗影 | M2 | I7 | A3 | R1 | L1+L2+L3+L5 | D+P;E3;C12 | T3 | O1+O2+O3 |
| legacy-case:sk_1778350502707_0r6us1 | 夜半钟声 | M6 | I4 | A3 | R2 | L1+L3+L5 | D+P;E3;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778350533480_n22zdf | 白鹿镇蛊师之死 | M3 | I4 | A2 | R2 | L1+L3+L5 | D+P+W;E5;C20 | T5 | O1+O2+O3 |
| legacy-case:sk_1778350614368_3gl1uv | 深渊之缚 | M2 | I7 | A4 | R2 | L1+L2+L3+L5 | D+P+W;E3;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778350785298_vp8n1x | 义体回收站的午夜 | M3 | I7 | A3 | R1 | L1+L2+L3+L5 | D+P;E3;C12 | T3 | O1+O2+O3 |
| legacy-case:sk_1778352345261_kywvdw | 密室之锁 | M1 | I4 | A4 | R2 | L1+L2+L3+L5 | D+P;E3;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778352605856_61y413 | 沪上烟云录 | M1 | I5 | A3 | R2 | L1+L2+L3+L5 | D+P+W;E3;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778352711482_mrwo9o | 药局密室 | M2 | I4 | A4 | R1 | L1+L2+L3+L5 | D+P;E5;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778353102531_yntc08 | 沪上药房命案 | M3 | I4 | A4 | R1 | L1+L2+L3+L5 | D+P+W;E3;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778354168758_byzasb | 沪江船坞夜影 | M3 | I4 | A3 | R2 | L1+L2+L3+L5 | D+P+W;E3;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778354447254_1b14gt | 永夜钟楼 | M2 | I4 | A4 | R0 | L1+L2+L3+L5 | D+P+W;E3;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778354549372_gwgshj | 废土·锈蚀协议 | M5 | I3 | A3 | R3 | L1+L2+L3+L5 | D+P+W;E3;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778460798080_g90brc | 暗流股份 | M2 | I7 | A3 | R1 | L1+L3+L5 | D+P+W;E3;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778461385852_weyqvl | 永夜钟楼 | M6 | I4 | A3 | R2 | L1+L2+L3+L5 | D+P+W;E3;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778461919834_02cztq | 深渊回响 | M2 | I7 | A4 | R1 | L1+L2+L3+L5 | D+P+W;E3;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778463679161_n6yrg3 | 孤岛孤儿院·第七夜 | M6 | I6 | A4 | R2 | L1+L2+L3+L5 | D+P;E3;C12 | T3 | O1+O2+O3 |
| legacy-case:sk_1778463934616_zk6ggy | 校庆日·反转的奖杯 | M6 | I5 | A3 | R1 | L1+L2+L3+L4+L5 | D+P;E3;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778464023824_rk6uu1 | 江宁织造府铜尺案 | M3 | I1 | A4 | R2 | L1+L2+L3+L4+L5 | D+P;E3;C12 | T3 | O1+O2+O3 |
| legacy-case:sk_1778464411101_y08x2u | 冰封标本室 | M6 | I7 | A3 | R2 | L1+L3+L5 | D+P+W;E3;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778464468049_7pfrqq | 青铜椁室疑云 | M1 | I8 | A4 | R2 | L1+L2+L3+L5 | D+P+W;E3;C20 | T5 | O1+O2+O3 |
| legacy-case:sk_1778464496234_t6t7t2 | 星夜号晚宴谋杀案 | M3 | I6 | A4 | R0 | L1+L2+L3+L5 | D+P+W;E3;C12 | T3 | O1+O2+O3 |
| legacy-case:sk_1778464605153_qvv1t2 | 遗产重构协议 | M4 | I7 | A4 | R2 | L1+L2+L3+L5 | D+P+W;E4;C20 | T5 | O1+O2+O3 |
| legacy-case:sk_1778464688203_tzdtw8 | 永夜冰渊 | M2 | I7 | A4 | R0 | L1+L2+L3+L5 | D+P+W;E3;C12 | T3 | O1+O2+O3 |
| legacy-case:sk_1778464843961_1uct2o | 血夜禁酒令 | M7 | I9 | A4 | R0 | L1+L2+L3+L5 | D+P+W;E3;C12 | T3 | O1+O2+O3 |
| legacy-case:sk_1778464930192_b7gv2v | 锈锚码头毒针案 | M1 | I2 | A4 | R0 | L1+L2+L3+L5 | D+P+W;E3;C12 | T3 | O1+O2+O3 |
| legacy-case:sk_1778465171654_9fh8ts | 北极星坠落 | M2 | I6 | A4 | R0 | L1+L2+L3+L5 | D+P+W;E3;C20 | T5 | O1+O2+O3 |
| legacy-case:sk_1778465281754_0s0ejv | 火焰幻影 | M7 | I9 | A4 | R1 | L1+L2+L3+L5 | D+P;E3;C20 | T5 | O1+O2+O3 |
| legacy-case:sk_1778465478256_vtba9k | 量化暗线 | M2 | I2 | A3 | R2 | L1+L2+L3+L5 | D+P+W;E5;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778465866868_nviung | 雨林基因站命案 | M2 | I7 | A3 | R1 | L1+L2+L3+L5 | D+P+W;E3;C12 | T3 | O1+O2+O3 |
| legacy-case:sk_1778466230828_w0asip | 河神祭典谋杀案 | M2 | I4 | A2 | R1 | L1+L2+L3+L5 | D+P+W;E4;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778466349711_y8oto4 | 傩戏面具下的祭坛 | M2 | I4 | A2 | R2 | L1+L2+L3+L5 | P+W;E3;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778466446561_a03ev4 | 图书馆闭馆之谜 | M2 | I5 | A4 | R2 | L1+L2+L3+L5 | D+P+W;E3;C12 | T3 | O1+O2+O3 |
| legacy-case:sk_1778466689502_1gpdc4 | 图书馆闭馆之谜 | M6 | I5 | A4 | R1 | L1+L3+L5 | D+P;E3;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778466805441_npcuk0 | 图书馆闭馆之谜 | M2 | I5 | A4 | R1 | L1+L2+L3+L5 | D+P;E3;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778467889172_jv87r9 | 青铜椁咒 | M1 | I8 | A4 | R2 | L1+L2+L3+L5 | D+P;E4;C20 | T5 | O1+O2+O3 |
| legacy-case:sk_1778468075778_n4j45f | 废土风车镇·水源权杖 | M5 | I3 | A3 | R3 | L1+L2+L3+L5 | D+P;E3;C20 | T5 | O1+O2+O3 |
| legacy-case:sk_1778468380720_7qt4w8 | 青铜井谜案 | M1 | I8 | A4 | R2 | L1+L2+L3+L5 | D+P+W;E4;C20 | T5 | O1+O2+O3 |
| legacy-case:sk_1778472313664_q212yd | 药瓶暗格 | M2 | I4 | A4 | R1 | L1+L2+L3+L5 | D+P;E3;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778473794696_mhbxmu | 法租界夜总会谋杀案 | M2 | I4 | A3 | R2 | L1+L2+L3+L5 | D+P+W;E5;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778475094263_jmsqem | 数字遗产迷局 | M2 | I7 | A4 | R1 | L1+L3+L5 | D+P+W;E5;C20 | T5 | O1+O2+O3 |
| legacy-case:sk_1778475160148_z03qow | 沉默频率 | M4 | I9 | A3 | R0 | L1+L2+L3+L5 | D+P+W;E9;C20 | T5 | O1+O2+O3 |
| legacy-case:sk_1778475890802_jz6d8t | 夜莺公馆血案 | M2 | I4 | A3 | R1 | L1+L3+L5 | D+P+W;E6;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778477106612_7w0lgd | 双面账本 | M2 | I4 | A3 | R2 | L1+L2+L3+L5 | D+P+W;E3;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778477119294_hl83ys | 校园钟楼谜案 | M6 | I5 | A3 | R2 | L1+L2+L3+L5 | D+P;E3;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778477132437_425npn | 勒杀·双生花 | M1 | I4 | A4 | R2 | L1+L2+L3+L5 | D+P;E4;C12 | T3 | O1+O2+O3 |
| legacy-case:sk_1778477661055_pbcq4v | 校园钟楼谜案 | M6 | I5 | A4 | R2 | L1+L2+L3+L5 | D+P+W;E3;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778479348043_hzrnw6 | 深蓝之下，钟声停止 | M1 | I7 | A4 | R0 | L1+L2+L3+L5 | D+P+W;E16;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778485738106_mhqdif | 极夜种子库 | M4 | I6 | A1 | R0 | L1+L3+L5 | D+P+W;E12;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778740838987_qih70w | 紫禁城血玉案 | M6 | I4 | A4 | R1 | L1+L2+L3+L5 | D+P+W;E4;C12 | T3 | O1+O2+O3 |
| legacy-case:sk_1778740839484_wkjexn | 寒链之种 | M4 | I7 | A3 | R0 | L1+L2+L3+L5 | D+P+W;E5;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778745182983_5rpym4 | 镜中密室 | M7 | I1 | A3 | R1 | L1+L3+L5 | D+P+W;E5;C24 | T6 | O1+O2+O3 |
| legacy-case:sk_1778745187742_hyoxed | 镜中迷踪 | M3 | I1 | A3 | R0 | L1+L3+L5 | D+P+W;E8;C24 | T6 | O1+O2+O3 |
| legacy-case:sk_1778745483909_vu8rg3 | 镜中密室 | M2 | I1 | A3 | R1 | L1+L2+L3+L5 | D+P+W;E5;C24 | T6 | O1+O2+O3 |
| legacy-case:sk_1778745587272_itobh3 | 镜中密室 | M1 | I1 | A3 | R0 | L1+L2+L3+L5 | D+P+W;E4;C24 | T6 | O1+O2+O3 |
| legacy-case:sk_1778746012800_12vlj7 | 镜中密室 | M1 | I1 | A3 | R1 | L1+L3+L5 | D+P+W;E5;C24 | T6 | O1+O2+O3 |
| legacy-case:sk_1778746206386_0pxq73 | 镜中密室 | M4 | I1 | A4 | R1 | L1+L2+L3+L5 | D+P+W;E5;C24 | T6 | O1+O2+O3 |
| legacy-case:sk_1778746387966_h85vta | 血色晚宴 | M1 | I1 | A3 | R0 | L1+L3+L5 | D+P+W;E5;C24 | T6 | O1+O2+O3 |
| legacy-case:sk_1778746389198_k42ugj | 豪门夜宴谋杀案 | M2 | I1 | A4 | R2 | L1+L2+L3+L5 | D+P+W;E6;C24 | T6 | O1+O2+O3 |
| legacy-case:sk_1778746456419_puuldo | 东方快车·迷雾 | M6 | I6 | A4 | R0 | L1+L2+L3+L5 | D+P+W;E5;C24 | T6 | O1+O2+O3 |
| legacy-case:sk_1778746457710_ye42rt | 东方快车上的阴影 | M1 | I6 | A3 | R0 | L1+L2+L3+L5 | D+P+W;E5;C24 | T6 | O1+O2+O3 |
| legacy-case:sk_1778751084051_1f1r3y | 东方快车·暗影 | M1 | I6 | A4 | R0 | L1+L3+L5 | D+P+W;E6;C24 | T6 | O1+O2+O3 |
| legacy-case:sk_1778788836367_n5fqyn | 钟楼诡影 | M6 | I5 | A3 | R2 | L1+L2+L3+L4+L5 | D+P;E9;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778788879523_n16uc9 | 校园钟楼谜案 | M3 | I5 | A3 | R1 | L1+L3+L4+L5 | D+P+W;E4;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778788914099_0wvq8b | 钟楼魅影 | M3 | I4 | A3 | R0 | L1+L2+L3+L5 | D+P+W;E5;C12 | T3 | O1+O2+O3 |
| legacy-case:sk_1778788946420_3aacbx | 午夜钟楼 | M3 | I5 | A3 | R1 | L1+L2+L3+L5 | D+P+W;E5;C12 | T3 | O1+O2+O3 |
| legacy-case:sk_1778788987187_iomntw | 紫禁城血案 | M4 | I4 | A4 | R1 | L1+L2+L3+L4+L5 | P+W;E12;C12 | T3 | O1+O2+O3 |
| legacy-case:sk_1778789039596_agqris | 夜莺之死 | M3 | I5 | A4 | R2 | L1+L2+L3+L5 | D+P+W;E20;C20 | T5 | O1+O2+O3 |
| legacy-case:sk_1778789081394_eus8bh | 赛博遗产：时间循环谋杀 | M2 | I5 | A5 | R1 | L1+L2+L3+L5 | D+P+W;E7;C20 | T5 | O1+O2+O3 |
| legacy-case:sk_1778789131524_d1budt | 寂静频率 | M4 | I9 | A3 | R2 | L1+L2+L3+L5 | D+P+W;E5;C20 | T5 | O1+O2+O3 |
| legacy-case:sk_1778789172499_gk9xbs | 钟楼谜影 | M6 | I5 | A3 | R1 | L1+L2+L3+L5 | D+P+W;E16;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778789209904_fgugmn | 冷链暗流 | M4 | I7 | A4 | R2 | L1+L2+L3+L5 | D+P+W;E5;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778789247067_iphdv1 | 钟楼魅影 | M4 | I5 | A4 | R1 | L1+L2+L3+L5 | D+P+W;E8;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778789285672_jd0t7a | 无声的钟楼 | M1 | I5 | A3 | R2 | L1+L3+L5 | D+P+W;E10;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778789317091_mwxx4x | 钟楼魅影 | M4 | I5 | A3 | R2 | L1+L2+L3+L5 | D+P+W;E5;C12 | T3 | O1+O2+O3 |
| legacy-case:sk_1778789348036_ewt5qy | 深夜实验室的倒计时 | M4 | I5 | A3 | R1 | L1+L2+L3+L5 | D+P+W;E4;C12 | T3 | O1+O2+O3 |
| legacy-case:sk_1778789386137_a8ivn6 | 紫禁城血案 | M2 | I4 | A3 | R1 | L1+L2+L3+L4+L5 | D+P;E12;C12 | T3 | O1+O2+O3 |
| legacy-case:sk_1778789430903_miws5n | 钟楼诡影 | M2 | I4 | A2 | R1 | L1+L2+L3+L5 | D+P+W;E5;C20 | T5 | O1+O2+O3 |
| legacy-case:sk_1778789473333_7d96a6 | 赛博遗产：智械之殇 | M4 | I7 | A3 | R1 | L1+L2+L3+L5 | D+P+W;E10;C20 | T5 | O1+O2+O3 |
| legacy-case:sk_1778789519815_vrx844 | 寒夜电波 | M6 | I7 | A4 | R2 | L1+L3+L5 | D+P+W;E10;C20 | T5 | O1+O2+O3 |
| legacy-case:sk_1778789559381_t897zf | 钟楼谜影 | M4 | I5 | A4 | R1 | L1+L3+L5 | D+P+W;E8;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778789604664_b07ty7 | 冷库之种 | M4 | I9 | A4 | R1 | L1+L3+L5 | D+P+W;E7;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778824262653_2g8st1 | 废弃实验室之谜 | M4 | I7 | A3 | R0 | L1+L2+L3+L5 | D+P+W;E6;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778824726991_7h44gg | 夜莺公馆谋杀案 | M2 | I4 | A2 | R0 | L1+L3+L5 | D+P+W;E5;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778832182971_84qd81 | 夜班急诊 | M3 | I2 | A4 | R0 | L1+L3+L5 | D+P+W;E3;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778832185702_xy3xts | 血色病房 | M7 | I2 | A4 | R0 | L1+L2+L3+L5 | D+P+W;E5;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1779089888293_3e9c4s | 夜雨阑珊 | M7 | I4 | A2 | R1 | L1+L2+L3+L5 | D+P+W;E8;C16 | T4 | O1+O2+O3 |
| legacy-case:sk_1778308688308_bhx2zs | 冥宴纸嫁衣 | M6 | I4 | A2 | R1 | L1+L2+L3+L5 | D+P+W;E3;C12 | T3 | O1+O2+O3 |
| legacy-case:sk_1778351599169_9doudj | AI遗嘱执行日 | M3 | I7 | A1 | R0 | L1+L3+L5 | D+P+W;E3;C20 | T5 | O1+O2+O3 |
| legacy-case:manual-1 | 恶魔岛的最后晚餐 | M4 | I6 | A3 | R2 | L1+L2+L3+L5 | D+P+W;E3;C12 | T3 | O1+O2+O3 |
| legacy-case:manual-2 | 废土红奁：机械降神 | M3 | I3 | A4 | R3 | L1+L2+L3+L5 | D+P+W;E3;C12 | T3 | O1+O2+O3 |
| legacy-case:manual-3 | 深宅锁命 | M4 | I4 | A4 | R1 | L1+L2+L3+L5 | D+P+W;E3;C12 | T3 | O1+O2+O3 |
| legacy-case:manual-4 | 晚钟响起：天台余震 | M2 | I5 | A4 | R2 | L1+L2+L3+L4+L5 | D+P+W;E3;C12 | T3 | O1+O2+O3 |
| legacy-case:manual-5 | 深海余烬 | M4 | I6 | A4 | R1 | L1+L3+L5 | D+P+W;E3;C12 | T3 | O1+O2+O3 |
| legacy-case:manual-6 | 雍正朝肃王府暗影：书房喋痕 | M6 | I4 | A4 | R2 | L1+L3+L5 | D+P+W;E3;C12 | T3 | O1+O2+O3 |
| legacy-case:manual-7 | 肃王府暗影：书房喋血 | M4 | I4 | A4 | R1 | L1+L2+L3+L5 | D+P+W;E3;C12 | T3 | O1+O2+O3 |
| legacy-case:manual-8 | 寒山孤影 | M4 | I1 | A3 | R1 | L1+L3+L5 | D+P+W;E3;C16 | T4 | O1+O2+O3 |
| legacy-case:manual-9 | 邙山诡茔：断龙石下的亡魂 | M4 | I8 | A4 | R1 | L1+L2+L3+L5 | P+W;E3;C20 | T5 | O1+O2+O3 |
| legacy-case:manual-10 | 傩面诡录 | M4 | I4 | A2 | R1 | L1+L3+L5 | D+P+W;E3;C20 | T5 | O1+O2+O3 |
| legacy-case:manual-11 | 夜寒孤城 | M7 | I4 | A2 | R0 | L1+L3+L4+L5 | D+P;E3;C20 | T5 | O1+O2+O3 |
| legacy-case:manual-untitled-draft | 冥宴纸嫁衣 | M6 | I4 | A2 | R1 | L1+L2+L3+L5 | D+P+W;E3;C12 | T3 | O1+O2+O3 |
<!-- GENERATED:ABSTRACT_MATRIX:END -->

## 统一评分表

评分算法版本为 `selection-score-v1`。每项 `0–5` 分，分数越高越适合作为结构参考，总分满分 50。历史质量档只作输入证据，不直接等于本评分。

| 代码 | 维度 | 计算与人工解释规则 |
|---|---|---|
| `F` | 固定案件适配性 | 手工或已入库固定来源高于仅运行时工作稿；`very_good` 可加分、`bad` 扣分；六人本封顶 2 |
| `C` | 3–5 人物潜力 | 四人 5，三/五人 4，六人 1；缺少人物前史继续扣分 |
| `R` | 关系网络 | 依据人物文本中的跨角色事实和前史完整度评估可重构潜力；它不是现成关系门通过证明 |
| `L` | 法律公平 | 依据证据链、两轮证据平衡、责任人权威一致性和引用完整性；缺少唯一旧 `isMurderer` 标记减 1；因没有 V3 `ClosurePolicy`，封顶 4 |
| `N` | 新手引导 | 优先使用历史难度；无记录时按人数推断；低难不因故事简单自动加质量分 |
| `P` | 结案后驱动力 | 依据人物前史、秘密和交叉关系；旧流程会在结案揭晓秘密，因此封顶 3 |
| `V` | Demo 体量 | 三/四人 5，五人 4，六人 1；超过 20 条旧配额线索继续扣分 |
| `O` | 旧系统解耦 | 已固定、可脱离生成器读取的来源为 3；仅运行时生成工作稿为 2；所有候选仍需移除硬阶段、配额与模型裁决 |
| `S` | 内容安全 | 普通成人虚构命案为 4；民俗刻板风险为 3；校园/未成年人为 2；严重敏感组合为 1 |
| `I` | 原创隔离 | 重复标题/模板变体为 1，未审运行时稿为 2，唯一且有旧评审记录为 3，唯一手工来源为 4；旧作参考不授予 5 |

自动阻断不看总分：`NPC > 5`、历史明确 `bad`、`S <= 1`、证据引用失效，或受害者同时被列为主要嫌疑人物。全部候选的 `truth.killerId` 都能解析到人物；28 案没有唯一旧 `isMurderer` 标记，视为双重权威迁移风险而非事实缺失。此外，`R`、`L`、`P` 均为“参考潜力”而非蓝图通过结论，后续必须重新设计。

<!-- GENERATED:SCORE_MATRIX:START -->
| 候选 ID | 标题 | F | C | R | L | N | P | V | O | S | I | 总分 | 处理 |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| legacy-case:sk_1778305974671_g8vcfi | 废土·净化站疑云 | 5 | 5 | 5 | 4 | 4 | 3 | 5 | 3 | 4 | 3 | 41 | 可排序 |
| legacy-case:sk_1778317355584_ljb2f7 | 法租界巡捕房悬案：永昌当铺东家之死 | 4 | 5 | 5 | 4 | 4 | 3 | 5 | 3 | 4 | 3 | 40 | 可排序 |
| legacy-case:sk_1778346307245_hf22wz | 废弃实验室的毒杀案 | 4 | 5 | 5 | 4 | 4 | 3 | 5 | 3 | 4 | 3 | 40 | 可排序 |
| legacy-case:sk_1778347273903_3kgjft | 冷光协议 | 4 | 5 | 5 | 4 | 4 | 3 | 5 | 3 | 4 | 3 | 40 | 可排序 |
| legacy-case:sk_1778346679055_yfv24e | 锈蚀的协议 | 4 | 5 | 5 | 4 | 4 | 3 | 5 | 3 | 4 | 3 | 40 | 可排序 |
| legacy-case:sk_1778306234319_uy5m9x | 锈蚀之约 | 4 | 5 | 5 | 4 | 4 | 3 | 5 | 3 | 4 | 3 | 40 | 可排序 |
| legacy-case:sk_1778294268643_3gj00p | 暗流之夜 | 5 | 5 | 4 | 3 | 4 | 3 | 5 | 3 | 4 | 3 | 39 | 可排序 |
| legacy-case:sk_1778308934746_bvbc5d | 河神庙祭典疑云 | 4 | 4 | 4 | 4 | 4 | 3 | 5 | 3 | 4 | 3 | 38 | 可排序 |
| legacy-case:sk_1778789209904_fgugmn | 冷链暗流 | 4 | 5 | 4 | 4 | 4 | 2 | 5 | 3 | 4 | 3 | 38 | 可排序 |
| legacy-case:sk_1778292854095_6uyqwu | 墓室血影 | 5 | 5 | 4 | 3 | 4 | 2 | 5 | 3 | 4 | 3 | 38 | 可排序 |
| legacy-case:sk_1778316390956_v4g0ca | 傩戏面具失窃案 | 5 | 4 | 4 | 4 | 4 | 3 | 5 | 3 | 3 | 3 | 38 | 可排序 |
| legacy-case:sk_1778338439969_qe1r4v | 铜棺蛊影 | 4 | 4 | 5 | 4 | 4 | 3 | 4 | 3 | 4 | 3 | 38 | 可排序 |
| legacy-case:sk_1778309666756_ztzkt1 | 校庆日的逆光 | 5 | 4 | 5 | 4 | 4 | 3 | 5 | 3 | 2 | 3 | 38 | 可排序 |
| legacy-case:sk_1778292562110_yo5kle | 夜宴毒影 | 5 | 5 | 4 | 3 | 4 | 2 | 5 | 3 | 4 | 3 | 38 | 可排序 |
| legacy-case:manual-6 | 雍正朝肃王府暗影：书房喋痕 | 4 | 4 | 5 | 4 | 2 | 3 | 5 | 3 | 4 | 4 | 38 | 可排序 |
| legacy-case:sk_1778346790581_s95svp | 冰封记忆 | 5 | 5 | 5 | 4 | 2 | 3 | 5 | 3 | 2 | 3 | 37 | 可排序 |
| legacy-case:sk_1778346415331_f0g1d0 | 法租界永昌钱庄案 | 3 | 5 | 5 | 4 | 4 | 3 | 5 | 2 | 4 | 2 | 37 | 可排序 |
| legacy-case:sk_1778354549372_gwgshj | 废土·锈蚀协议 | 3 | 5 | 5 | 4 | 4 | 3 | 5 | 2 | 4 | 2 | 37 | 可排序 |
| legacy-case:sk_1778354168758_byzasb | 沪江船坞夜影 | 3 | 5 | 5 | 4 | 4 | 3 | 5 | 2 | 4 | 2 | 37 | 可排序 |
| legacy-case:sk_1778465478256_vtba9k | 量化暗线 | 3 | 5 | 5 | 4 | 4 | 3 | 5 | 2 | 4 | 2 | 37 | 可排序 |
| legacy-case:sk_1778352345261_kywvdw | 密室之锁 | 3 | 5 | 5 | 4 | 4 | 3 | 5 | 2 | 4 | 2 | 37 | 可排序 |
| legacy-case:sk_1778297411304_lrhtmk | 末日庇护所毒杀案 | 4 | 5 | 5 | 3 | 4 | 3 | 5 | 3 | 2 | 3 | 37 | 可排序 |
| legacy-case:sk_1778350248688_ov802v | 霓虹之下的暗影 | 5 | 4 | 4 | 4 | 4 | 3 | 5 | 3 | 2 | 3 | 37 | 可排序 |
| legacy-case:sk_1778292366220_bmnd5w | 青铜棺谜案 | 5 | 5 | 5 | 0 | 4 | 3 | 5 | 3 | 4 | 3 | 37 | 阻断:人物权威 |
| legacy-case:sk_1778311059331_76ph8z | 青铜椁室失窃案 | 4 | 4 | 5 | 4 | 4 | 3 | 4 | 3 | 3 | 3 | 37 | 可排序 |
| legacy-case:manual-5 | 深海余烬 | 4 | 4 | 3 | 3 | 5 | 2 | 5 | 3 | 4 | 4 | 37 | 可排序 |
| legacy-case:sk_1778350614368_3gl1uv | 深渊之缚 | 3 | 5 | 5 | 4 | 4 | 3 | 5 | 2 | 4 | 2 | 37 | 可排序 |
| legacy-case:sk_1778306703195_tq1xy7 | 废土·锈蚀的时钟 | 4 | 5 | 3 | 3 | 5 | 2 | 5 | 3 | 4 | 2 | 36 | 可排序 |
| legacy-case:manual-8 | 寒山孤影 | 4 | 5 | 3 | 4 | 2 | 2 | 5 | 3 | 4 | 4 | 36 | 可排序 |
| legacy-case:sk_1778466230828_w0asip | 河神祭典谋杀案 | 3 | 5 | 4 | 4 | 4 | 3 | 5 | 2 | 4 | 2 | 36 | 可排序 |
| legacy-case:sk_1778353102531_yntc08 | 沪上药房命案 | 3 | 5 | 4 | 4 | 4 | 3 | 5 | 2 | 4 | 2 | 36 | 可排序 |
| legacy-case:sk_1778349742504_o2c2av | 傩面祭 | 4 | 4 | 4 | 4 | 4 | 2 | 5 | 3 | 3 | 3 | 36 | 可排序 |
| legacy-case:sk_1778466349711_y8oto4 | 傩戏面具下的祭坛 | 3 | 5 | 5 | 4 | 4 | 3 | 5 | 2 | 3 | 2 | 36 | 可排序 |
| legacy-case:sk_1778477106612_7w0lgd | 双面账本 | 3 | 5 | 5 | 3 | 4 | 3 | 5 | 2 | 4 | 2 | 36 | 可排序 |
| legacy-case:sk_1778472313664_q212yd | 药瓶暗格 | 3 | 5 | 4 | 4 | 4 | 3 | 5 | 2 | 4 | 2 | 36 | 可排序 |
| legacy-case:sk_1778350502707_0r6us1 | 夜半钟声 | 3 | 5 | 5 | 3 | 4 | 3 | 5 | 2 | 4 | 2 | 36 | 可排序 |
| legacy-case:sk_1778461385852_weyqvl | 永夜钟楼 | 3 | 5 | 5 | 4 | 4 | 3 | 5 | 2 | 4 | 1 | 36 | 可排序 |
| legacy-case:sk_1778465866868_nviung | 雨林基因站命案 | 3 | 4 | 4 | 4 | 5 | 3 | 5 | 2 | 4 | 2 | 36 | 可排序 |
| legacy-case:sk_1778464411101_y08x2u | 冰封标本室 | 3 | 5 | 5 | 4 | 4 | 3 | 5 | 2 | 2 | 2 | 35 | 可排序 |
| legacy-case:manual-1 | 恶魔岛的最后晚餐 | 4 | 4 | 4 | 4 | 4 | 1 | 5 | 3 | 2 | 4 | 35 | 可排序 |
| legacy-case:sk_1778291531046_lnhsyx | 古墓凶影 | 4 | 4 | 4 | 3 | 5 | 1 | 5 | 3 | 4 | 2 | 35 | 可排序 |
| legacy-case:sk_1778789131524_d1budt | 寂静频率 | 4 | 4 | 4 | 4 | 4 | 1 | 4 | 3 | 4 | 3 | 35 | 可排序 |
| legacy-case:sk_1778464023824_rk6uu1 | 江宁织造府铜尺案 | 3 | 4 | 4 | 4 | 5 | 2 | 5 | 2 | 4 | 2 | 35 | 可排序 |
| legacy-case:sk_1778477132437_425npn | 勒杀·双生花 | 3 | 4 | 5 | 4 | 5 | 3 | 5 | 2 | 2 | 2 | 35 | 可排序 |
| legacy-case:sk_1778789604664_b07ty7 | 冷库之种 | 4 | 5 | 3 | 4 | 4 | 2 | 5 | 3 | 2 | 3 | 35 | 可排序 |
| legacy-case:sk_1778309040398_q7mbcn | 傩面血祭 | 4 | 4 | 4 | 3 | 5 | 2 | 5 | 3 | 3 | 2 | 35 | 可排序 |
| legacy-case:sk_1778461919834_02cztq | 深渊回响 | 3 | 5 | 4 | 4 | 4 | 3 | 5 | 2 | 4 | 1 | 35 | 可排序 |
| legacy-case:manual-4 | 晚钟响起：天台余震 | 4 | 4 | 4 | 3 | 4 | 2 | 5 | 3 | 2 | 4 | 35 | 可排序 |
| legacy-case:sk_1778290071030_fjq83z | 永昌商号命案 | 4 | 4 | 4 | 3 | 5 | 1 | 5 | 3 | 4 | 2 | 35 | 可排序 |
| legacy-case:sk_1778350533480_n22zdf | 白鹿镇蛊师之死 | 3 | 4 | 5 | 4 | 3 | 3 | 4 | 2 | 4 | 2 | 34 | 可排序 |
| legacy-case:sk_1778468075778_n4j45f | 废土风车镇·水源权杖 | 3 | 4 | 5 | 4 | 3 | 3 | 4 | 2 | 4 | 2 | 34 | 可排序 |
| legacy-case:manual-2 | 废土红奁：机械降神 | 4 | 4 | 4 | 3 | 2 | 1 | 5 | 3 | 4 | 4 | 34 | 可排序 |
| legacy-case:sk_1778789519815_vrx844 | 寒夜电波 | 4 | 4 | 4 | 4 | 4 | 2 | 4 | 3 | 2 | 3 | 34 | 可排序 |
| legacy-case:sk_1778485738106_mhqdif | 极夜种子库 | 5 | 5 | 2 | 3 | 2 | 2 | 5 | 3 | 4 | 3 | 34 | 可排序 |
| legacy-case:manual-9 | 邙山诡茔：断龙石下的亡魂 | 4 | 4 | 3 | 4 | 2 | 2 | 4 | 3 | 4 | 4 | 34 | 可排序 |
| legacy-case:sk_1778308688308_bhx2zs | 冥宴纸嫁衣 | 4 | 4 | 4 | 3 | 4 | 3 | 5 | 3 | 3 | 1 | 34 | 可排序 |
| legacy-case:sk_1778467889172_jv87r9 | 青铜椁咒 | 3 | 4 | 5 | 4 | 3 | 3 | 4 | 2 | 4 | 2 | 34 | 可排序 |
| legacy-case:sk_1778468380720_7qt4w8 | 青铜井谜案 | 3 | 4 | 5 | 4 | 3 | 3 | 4 | 2 | 4 | 2 | 34 | 可排序 |
| legacy-case:sk_1778345420081_yyrpr0 | 深海之渊 | 4 | 5 | 4 | 3 | 5 | 1 | 5 | 3 | 2 | 2 | 34 | 可排序 |
| legacy-case:sk_1778346801107_bspsi9 | 深渊回响 | 3 | 5 | 4 | 4 | 4 | 2 | 5 | 2 | 4 | 1 | 34 | 可排序 |
| legacy-case:sk_1778788946420_3aacbx | 午夜钟楼 | 4 | 4 | 3 | 4 | 4 | 2 | 5 | 3 | 2 | 3 | 34 | 可排序 |
| legacy-case:sk_1778463934616_zk6ggy | 校庆日·反转的奖杯 | 3 | 5 | 4 | 4 | 4 | 3 | 5 | 2 | 2 | 2 | 34 | 可排序 |
| legacy-case:sk_1778477661055_pbcq4v | 校园钟楼谜案 | 3 | 5 | 5 | 4 | 4 | 3 | 5 | 2 | 2 | 1 | 34 | 可排序 |
| legacy-case:sk_1778352711482_mrwo9o | 药局密室 | 3 | 5 | 3 | 4 | 4 | 2 | 5 | 2 | 4 | 2 | 34 | 可排序 |
| legacy-case:sk_1778475890802_jz6d8t | 夜莺公馆血案 | 4 | 5 | 2 | 3 | 4 | 1 | 5 | 3 | 4 | 3 | 34 | 可排序 |
| legacy-case:sk_1778789039596_agqris | 夜莺之死 | 4 | 4 | 4 | 4 | 4 | 2 | 4 | 3 | 2 | 3 | 34 | 可排序 |
| legacy-case:sk_1778464605153_qvv1t2 | 遗产重构协议 | 3 | 4 | 5 | 4 | 3 | 3 | 4 | 2 | 4 | 2 | 34 | 可排序 |
| legacy-case:sk_1778788836367_n5fqyn | 钟楼诡影 | 4 | 5 | 4 | 4 | 4 | 2 | 5 | 3 | 2 | 1 | 34 | 可排序 |
| legacy-case:sk_1778788987187_iomntw | 紫禁城血案 | 4 | 4 | 3 | 4 | 4 | 2 | 5 | 3 | 4 | 1 | 34 | 可排序 |
| legacy-case:sk_1778740838987_qih70w | 紫禁城血玉案 | 4 | 4 | 3 | 3 | 4 | 1 | 5 | 3 | 4 | 3 | 34 | 可排序 |
| legacy-case:sk_1778460798080_g90brc | 暗流股份 | 3 | 5 | 3 | 4 | 4 | 2 | 5 | 2 | 4 | 1 | 33 | 可排序 |
| legacy-case:sk_1778465171654_9fh8ts | 北极星坠落 | 4 | 4 | 1 | 4 | 4 | 2 | 4 | 3 | 4 | 3 | 33 | 可排序 |
| legacy-case:sk_1778473794696_mhbxmu | 法租界夜总会谋杀案 | 3 | 5 | 4 | 3 | 4 | 1 | 5 | 2 | 4 | 2 | 33 | 可排序 |
| legacy-case:sk_1778309574176_kf2c1y | 孤岛残灯 | 4 | 4 | 2 | 4 | 4 | 2 | 5 | 3 | 2 | 3 | 33 | 可排序 |
| legacy-case:sk_1778290233440_ik5wv9 | 古墓夜影 | 4 | 4 | 4 | 3 | 5 | 1 | 5 | 3 | 2 | 2 | 33 | 可排序 |
| legacy-case:sk_1778740839484_wkjexn | 寒链之种 | 4 | 5 | 1 | 3 | 4 | 1 | 5 | 3 | 4 | 3 | 33 | 可排序 |
| legacy-case:sk_1778297781852_5v1062 | 核墟·通风口毒杀案 | 5 | 5 | 3 | 3 | 2 | 2 | 5 | 3 | 2 | 3 | 33 | 可排序 |
| legacy-case:sk_1778352605856_61y413 | 沪上烟云录 | 3 | 5 | 4 | 4 | 4 | 2 | 5 | 2 | 2 | 2 | 33 | 可排序 |
| legacy-case:manual-10 | 傩面诡录 | 4 | 4 | 3 | 4 | 2 | 2 | 4 | 3 | 3 | 4 | 33 | 可排序 |
| legacy-case:sk_1778479348043_hzrnw6 | 深蓝之下，钟声停止 | 4 | 5 | 2 | 3 | 4 | 2 | 5 | 3 | 2 | 3 | 33 | 可排序 |
| legacy-case:sk_1778789348036_ewt5qy | 深夜实验室的倒计时 | 4 | 4 | 3 | 4 | 4 | 1 | 5 | 3 | 2 | 3 | 33 | 可排序 |
| legacy-case:manual-3 | 深宅锁命 | 4 | 4 | 2 | 4 | 2 | 1 | 5 | 3 | 4 | 4 | 33 | 可排序 |
| legacy-case:sk_1778466805441_npcuk0 | 图书馆闭馆之谜 | 3 | 5 | 4 | 4 | 4 | 3 | 5 | 2 | 2 | 1 | 33 | 可排序 |
| legacy-case:sk_1778789285672_jd0t7a | 无声的钟楼 | 4 | 5 | 4 | 3 | 4 | 1 | 5 | 3 | 2 | 2 | 33 | 可排序 |
| legacy-case:sk_1778464496234_t6t7t2 | 星夜号晚宴谋杀案 | 3 | 4 | 2 | 4 | 5 | 2 | 5 | 2 | 4 | 2 | 33 | 可排序 |
| legacy-case:sk_1778464930192_b7gv2v | 锈锚码头毒针案 | 3 | 4 | 2 | 4 | 5 | 2 | 5 | 2 | 4 | 2 | 33 | 可排序 |
| legacy-case:sk_1778464843961_1uct2o | 血夜禁酒令 | 3 | 4 | 2 | 4 | 5 | 2 | 5 | 2 | 4 | 2 | 33 | 可排序 |
| legacy-case:manual-11 | 夜寒孤城 | 4 | 4 | 2 | 4 | 2 | 2 | 4 | 3 | 4 | 4 | 33 | 可排序 |
| legacy-case:sk_1778350785298_vp8n1x | 义体回收站的午夜 | 3 | 4 | 2 | 4 | 5 | 2 | 5 | 2 | 4 | 2 | 33 | 可排序 |
| legacy-case:sk_1778464688203_tzdtw8 | 永夜冰渊 | 3 | 4 | 2 | 4 | 5 | 2 | 5 | 2 | 4 | 2 | 33 | 可排序 |
| legacy-case:sk_1778789247067_iphdv1 | 钟楼魅影 | 4 | 5 | 3 | 4 | 4 | 2 | 5 | 3 | 2 | 1 | 33 | 可排序 |
| legacy-case:sk_1778233968288_h22zu4 | 法租界夜宴之谜 | 4 | 4 | 3 | 3 | 5 | 1 | 5 | 3 | 2 | 2 | 32 | 可排序 |
| legacy-case:sk_1778824262653_2g8st1 | 废弃实验室之谜 | 4 | 5 | 1 | 2 | 5 | 1 | 5 | 3 | 4 | 2 | 32 | 可排序 |
| legacy-case:sk_1778303919999_dnzmry | 废土·避难所暗影 | 3 | 5 | 2 | 3 | 4 | 2 | 5 | 2 | 4 | 2 | 32 | 可排序 |
| legacy-case:sk_1778463679161_n6yrg3 | 孤岛孤儿院·第七夜 | 3 | 4 | 4 | 3 | 5 | 2 | 5 | 2 | 2 | 2 | 32 | 可排序 |
| legacy-case:sk_1778309972925_u01pyd | 钱府毒案 | 4 | 4 | 3 | 0 | 5 | 2 | 5 | 3 | 4 | 2 | 32 | 阻断:证据引用 |
| legacy-case:sk_1778789081394_eus8bh | 赛博遗产：时间循环谋杀 | 4 | 4 | 2 | 4 | 4 | 2 | 4 | 3 | 2 | 3 | 32 | 可排序 |
| legacy-case:sk_1778789473333_7d96a6 | 赛博遗产：智械之殇 | 4 | 4 | 3 | 4 | 4 | 1 | 4 | 3 | 2 | 3 | 32 | 可排序 |
| legacy-case:sk_1778466446561_a03ev4 | 图书馆闭馆之谜 | 3 | 4 | 4 | 4 | 5 | 2 | 5 | 2 | 2 | 1 | 32 | 可排序 |
| legacy-case:sk_1778788879523_n16uc9 | 校园钟楼谜案 | 4 | 5 | 2 | 4 | 4 | 2 | 5 | 3 | 2 | 1 | 32 | 可排序 |
| legacy-case:sk_1778832185702_xy3xts | 血色病房 | 4 | 5 | 1 | 2 | 5 | 1 | 5 | 3 | 4 | 2 | 32 | 可排序 |
| legacy-case:sk_1778832182971_84qd81 | 夜班急诊 | 4 | 5 | 1 | 2 | 5 | 1 | 5 | 3 | 4 | 2 | 32 | 可排序 |
| legacy-case:sk_1778234321429_ivmagm | 夜宴枪声 | 4 | 4 | 3 | 3 | 4 | 1 | 5 | 3 | 2 | 3 | 32 | 可排序 |
| legacy-case:sk_1778789317091_mwxx4x | 钟楼魅影 | 4 | 4 | 4 | 3 | 4 | 2 | 5 | 3 | 2 | 1 | 32 | 可排序 |
| legacy-case:sk_1778789172499_gk9xbs | 钟楼谜影 | 4 | 5 | 2 | 4 | 4 | 2 | 5 | 3 | 2 | 1 | 32 | 可排序 |
| legacy-case:sk_1778789386137_a8ivn6 | 紫禁城血案 | 4 | 4 | 2 | 3 | 4 | 2 | 5 | 3 | 4 | 1 | 32 | 可排序 |
| legacy-case:sk_1778351599169_9doudj | AI遗嘱执行日 | 4 | 4 | 2 | 4 | 4 | 2 | 4 | 3 | 4 | 1 | 32 | 可排序 |
| legacy-case:sk_1778475160148_z03qow | 沉默频率 | 4 | 4 | 1 | 3 | 4 | 1 | 4 | 3 | 4 | 3 | 31 | 可排序 |
| legacy-case:sk_1778465281754_0s0ejv | 火焰幻影 | 3 | 4 | 3 | 4 | 3 | 2 | 4 | 2 | 4 | 2 | 31 | 可排序 |
| legacy-case:manual-untitled-draft | 冥宴纸嫁衣 | 4 | 4 | 3 | 3 | 4 | 1 | 5 | 3 | 3 | 1 | 31 | 可排序 |
| legacy-case:sk_1778475094263_jmsqem | 数字遗产迷局 | 4 | 4 | 3 | 3 | 4 | 1 | 4 | 3 | 2 | 3 | 31 | 可排序 |
| legacy-case:manual-7 | 肃王府暗影：书房喋血 | 2 | 4 | 3 | 1 | 3 | 2 | 5 | 3 | 4 | 4 | 31 | 阻断:历史bad |
| legacy-case:sk_1778466689502_1gpdc4 | 图书馆闭馆之谜 | 3 | 5 | 3 | 4 | 4 | 2 | 5 | 2 | 2 | 1 | 31 | 可排序 |
| legacy-case:sk_1778477119294_hl83ys | 校园钟楼谜案 | 3 | 5 | 4 | 3 | 4 | 2 | 5 | 2 | 2 | 1 | 31 | 可排序 |
| legacy-case:sk_1778824726991_7h44gg | 夜莺公馆谋杀案 | 4 | 5 | 1 | 2 | 4 | 1 | 5 | 3 | 4 | 2 | 31 | 可排序 |
| legacy-case:sk_1779089888293_3e9c4s | 夜雨阑珊 | 3 | 5 | 2 | 3 | 4 | 1 | 5 | 2 | 4 | 2 | 31 | 可排序 |
| legacy-case:sk_1778789430903_miws5n | 钟楼诡影 | 4 | 4 | 3 | 4 | 4 | 2 | 4 | 3 | 2 | 1 | 31 | 可排序 |
| legacy-case:sk_1778789559381_t897zf | 钟楼谜影 | 4 | 5 | 2 | 4 | 4 | 1 | 5 | 3 | 2 | 1 | 31 | 可排序 |
| legacy-case:sk_1778464468049_7pfrqq | 青铜椁室疑云 | 3 | 4 | 4 | 4 | 3 | 2 | 4 | 2 | 2 | 2 | 30 | 可排序 |
| legacy-case:sk_1778354447254_1b14gt | 永夜钟楼 | 3 | 5 | 2 | 4 | 4 | 2 | 5 | 2 | 2 | 1 | 30 | 可排序 |
| legacy-case:sk_1778788914099_0wvq8b | 钟楼魅影 | 4 | 4 | 1 | 4 | 4 | 2 | 5 | 3 | 2 | 1 | 30 | 可排序 |
| legacy-case:sk_1778746456419_puuldo | 东方快车·迷雾 | 2 | 1 | 1 | 3 | 4 | 1 | 0 | 3 | 4 | 3 | 22 | 阻断:范围 |
| legacy-case:sk_1778746387966_h85vta | 血色晚宴 | 2 | 1 | 1 | 2 | 5 | 1 | 0 | 3 | 4 | 2 | 21 | 阻断:范围 |
| legacy-case:sk_1778751084051_1f1r3y | 东方快车·暗影 | 2 | 1 | 1 | 2 | 4 | 1 | 0 | 3 | 4 | 2 | 20 | 阻断:范围 |
| legacy-case:sk_1778745187742_hyoxed | 镜中迷踪 | 2 | 1 | 1 | 2 | 4 | 1 | 0 | 3 | 4 | 2 | 20 | 阻断:范围 |
| legacy-case:sk_1778746206386_0pxq73 | 镜中密室 | 2 | 1 | 2 | 2 | 4 | 1 | 0 | 3 | 4 | 1 | 20 | 阻断:范围 |
| legacy-case:sk_1778746389198_k42ugj | 豪门夜宴谋杀案 | 2 | 1 | 4 | 3 | 1 | 1 | 0 | 2 | 2 | 2 | 18 | 阻断:范围 |
| legacy-case:sk_1778745182983_5rpym4 | 镜中密室 | 2 | 1 | 3 | 3 | 1 | 1 | 0 | 2 | 4 | 1 | 18 | 阻断:范围 |
| legacy-case:sk_1778746012800_12vlj7 | 镜中密室 | 2 | 1 | 3 | 3 | 1 | 1 | 0 | 2 | 4 | 1 | 18 | 阻断:范围 |
| legacy-case:sk_1778746457710_ye42rt | 东方快车上的阴影 | 2 | 1 | 1 | 3 | 1 | 1 | 0 | 2 | 4 | 2 | 17 | 阻断:范围 |
| legacy-case:sk_1778745483909_vu8rg3 | 镜中密室 | 2 | 1 | 2 | 3 | 1 | 1 | 0 | 2 | 4 | 1 | 17 | 阻断:范围 |
| legacy-case:sk_1778745587272_itobh3 | 镜中密室 | 2 | 1 | 1 | 3 | 1 | 1 | 0 | 2 | 4 | 1 | 16 | 阻断:范围 |
<!-- GENERATED:SCORE_MATRIX:END -->

## 第一轮对比短名单（已否决）

短名单综合机械评分与人工结构复核，不按总分直接截取前三。三案都只允许贡献抽象问题和失败经验。

| 短名单 | 候选 ID | 旧评分 | 入选证据 | 主要待验证问题 |
|---|---|---:|---|---|
| `S1` | `legacy-case:sk_1778305974671_g8vcfi`（废土·净化站疑云） | 41 | 四人、中难；共同制度与稀缺资源把多人过失绑在一起；文书/运行记录、物理痕迹和口供可交叉 | 现有关系仍偏向共同对抗中心人物；具体废土设施、医疗角色与证据组合必须全部舍弃 |
| `S2` | `legacy-case:sk_1778294268643_3gj00p`（暗流之夜） | 39 | 当代封闭场景、四人、中难；六步旧证据链便于观察新手如何从时序和场景痕迹形成指控 | 动机与手法常规、人物多为各自对中心人物怀怨，结案后驱动力弱，适合作为低门槛基线而非内容模板 |
| `S3` | `legacy-case:sk_1778292562110_yo5kle`（夜宴毒影） | 38 | 四人、中难；非责任人也有失败行动、共同隐瞒和关系秘密，较能承载“法律责任与人物理解分离” | 历史场景、家庭/医生位置、违禁品、药物替换和关系组合辨识度高，原创隔离成本最大 |

### 高分近邻未入选

| 候选 | 分数 | 未入选原因 |
|---|---:|---|
| 法租界巡捕房悬案：永昌当铺东家之死 | 40 | 与 `S3` 同属民国权势人物中心结构；私通、走私、当铺与伪装自杀的组合更易形成可识别仿写，且人物关系服务于嫌疑多于结案后理解 |
| 废弃实验室的毒杀案 | 40 | 角色均以研究成果或压迫与中心人物连接，缺少角色间独立关系；关键注射器、门禁和脚印过于直给 |
| 冷光协议 | 40 | 当代公司题材易理解，但四名角色仍是并列受害/利益方，证据链主要把单个行政角色直接锁定，人物弧光不足 |
| 锈蚀的协议、锈蚀之约 | 各 40 | 与 `S1` 同属废土制度/资源题材且生成模板痕迹更明显，不增加新的对比维度 |
| 青铜棺谜案 | 修订后阻断 | 受害者同时出现在主要人物数组，旧质量档与当前数据冲突，不能进入短名单 |

此外，11 个六人本因范围阻断，1 个历史 `bad` 案、1 个证据引用失效案和 1 个受害者/人物权威冲突案被自动阻断。短名单数量满足正常情况下至少三个候选的要求。

## 第一轮推荐顺序（已否决）

| 顺序 | 短名单 | 建议依据 | 采用时的首要约束 |
|---:|---|---|---|
| 1 | `S1` 废土·净化站疑云 | 统一评分最高（41）；四人、中难、共同制度与多来源证据最均衡，能同时暴露关系网络和公平调查问题 | 只保留“共同制度 + 相邻过失 + 多来源交叉”，不得保留废土、资源设施、医疗角色或操作记录 |
| 2 | `S3` 夜宴毒影 | 最能提出“法律责任与相邻道德责任分离”的问题，最接近结案后继续理解人物的核心假设 | 相似性风险很高，只能保留责任分层问题；任何历史家庭/医疗/药物组合都必须舍弃 |
| 3 | `S2` 暗流之夜 | 当代熟悉空间和短因果链最适合新手法律基线，可作为复杂度上限与首次突破节奏参考 | 不能把它的常规动机、直给物证和放射状人物关系带入新案 |

**首选建议：`S1`。** 该建议只代表它最适合提供结构问题，不表示认可其剧情、人物、世界观或责任链。若用户更重视“结案后人物再解释”，可选择 `S3`；若更重视新手首案的低认知负担，可选择 `S2`。也可以否决全部短名单并要求重新提取候选。

正式参考必须只选择一个。不得把 `S1` 的制度场景、`S2` 的时序机关和 `S3` 的人物责任组合拼装成新案；多案混合会扩大可识别组合和原创风险。

评分与推荐只形成建议，不能自动成为正式选择。用户明确确认前，`02-creative-intent.md` 不得写入任何原创案件事实。

## 第一轮去具体化模式卡（历史记录）

### S1：共同制度下的相邻过失

**推荐理由**

- 四名人物共享一套影响生存与资格的制度，每个人隐瞒的相邻过失会改变其他人的处境，较容易重构出非放射状关系。
- 旧证据同时包含运行记录、物理痕迹和人物口供，可提取“同一事实由不同来源交叉确认”的公平推理问题。
- 中等规模与四人容量适合 Demo；旧评分和本次结构评分一致认为它比同批废土模板更完整。

**反对理由**

- 现稿仍以一个滥权中心人物为所有冲突的共同终点，人物之间的保护、债务与误解并未真正形成闭环。
- 责任证据过于集中且法证感强，多项记录和痕迹直接指向同一职业角色，容易从职业能力猜人。
- 稀缺资源设定、黑市和专业医疗操作提高世界规则解释成本，与低门槛微信 Demo 有张力。

**必须舍弃的具体表达**

- 舍弃废土纪元、净化站、水配给、站长、站医、维修与物资管理员等场景和角色位置。
- 舍弃医疗事故要挟、药品贩卖、麻醉剂、医用材料、门禁卡、药品出库记录和茶具痕迹的组合。
- 舍弃“共同受压迫者中某位专业人员反杀管理者”的责任结构、证据顺序、人物姓名与全部对白。

**允许保留的抽象模式**

- 机制：一个共同制度让不同人物分别承担利益、资格、羞耻与保护压力；命案使这些相邻问题互相暴露。
- 成立条件：每项隐瞒先服务人物自身目标，同时至少影响另一名人物；法律证据与关系证据不能完全重合。
- 失败风险：只把四个人写成同一中心人物的并列受害者，或用职业能力直接等同作案能力。
- 禁止用法：不得保留资源设施、医疗角色、操作记录和具体物证的可识别组合。

**重构成本与相似性**

- 预计重构成本：`高`。题材、时代、中心事件、角色职业、责任结构、证据物化和反转顺序全部重写，只保留“共同制度 + 相邻过失 + 多来源交叉”的设计问题。
- 相似性风险：`高`。若新案仍是封闭基础设施、资源控制者、受胁迫专业人员和操作日志闭环，即使改名也视为未通过。

### S2：低认知负担的法律基线

**推荐理由**

- 当代熟悉空间、四名人物和中等难度降低世界规则成本，适合观察新玩家能否在十分钟内获得首次有效突破。
- 旧证据链提供多个时间锚、场景痕迹和行为矛盾，可提取“简单但需要交叉验证”的教程型法律路径。
- 它的弱点很清楚，适合作为基线比较：若新蓝图只做到这种程度，就不足以验证人物重访假设。

**反对理由**

- 责任动机、偷窃和临时掩盖都较常规，人物主要是各自与中心人物发生利益冲突。
- 多项物证直接把责任人送到现场，玩家可能在理解人物前就完成指认。
- 旧结案会一次揭晓真相和人物秘密，几乎没有结案后继续调查的结构基础。

**必须舍弃的具体表达**

- 舍弃科技公司负责人私人聚会、合伙人/秘书/前配偶/弟弟的角色编排。
- 舍弃债务逼迫、潜入偷窃、安眠药、镇纸、保险柜现金、厨房制造假象和车库物证的组合。
- 舍弃所有人物姓名、公司关系、凶器、路线、时间点、证据编号和原始口供。

**允许保留的抽象模式**

- 机制：用熟悉环境降低入口成本，以两个独立时间锚和一项场景事实戳破完整但错误的行踪。
- 成立条件：任一单条证据都不足以定责；玩家走错方向后仍能从公共时间锚恢复。
- 失败风险：把“低难度”写成责任人愚蠢、证据直给或人物单薄。
- 禁止用法：不得保留家庭企业聚会、债务偷窃、日常钝器和厨房假象的组合。

**重构成本与相似性**

- 预计重构成本：`高`。只能保留低认知负担、短因果链和双时间锚原则，其他内容全部重写。
- 相似性风险：`中`。单项元素常见，但若继续组合私人聚会、亲属债务、偷窃被撞破和临时凶器，风险升为高。

### S3：法律责任与相邻道德责任分离

**推荐理由**

- 多名非责任人物也做过有害、违法或可疑的行动，能迫使蓝图区分“有秘密/有过失”与“承担中心事件法律责任”。
- 一组人物间关系隐瞒和多种失败行动提供结案后再解释人物的潜力，最接近产品的核心人物假设。
- 专业身份、长期控制与自我叙事之间存在因果，可提取“能力不等于责任、动机不等于证据”的设计问题。

**反对理由**

- 关键物证、专业身份和毒物来源高度集中，法律路径实际上偏直，容易把职业当答案。
- 角色关系仍主要通过中心人物串联，只有局部人物直连；并未达到 V3 关系网络要求。
- 历史场景、违禁品、婚姻/私通、医疗要挟与多次失败伤害构成辨识度很高的组合，内容尺度也更难控制。

**必须舍弃的具体表达**

- 舍弃民国法租界、公馆晚宴、主妇/管家/商人/家庭医生的角色位置。
- 舍弃婚姻背叛、私通、转移古董、走私违禁品、医疗事故要挟和多人曾尝试下毒的组合。
- 舍弃具体心脏药、毒物、药盒、药房空瓶、处方/记录、服药监督、时间点、人物姓名和全部口供。

**允许保留的抽象模式**

- 机制：多人实施过不同程度的有害行为，但只有一条行为链满足中心事件的法律责任；人物调查继续追问其他行为的原因和代价。
- 成立条件：非责任人的行为有独立人物逻辑和可验证后果；这些事实不能成为隐藏的法律必要证据。
- 失败风险：用“人人都曾试图杀人”制造廉价反转，或把职业知识当作唯一指认依据。
- 禁止用法：不得保留历史家庭结构、医疗角色、药物替换、违禁品与关系秘密的组合或反转顺序。

**重构成本与相似性**

- 预计重构成本：`很高`。除“法律责任与相邻道德责任分离”这一问题外，角色、事件、证据和情绪命题均需从零创作。
- 相似性风险：`很高`。任何“受控专业人员利用专业材料、其他亲近者也曾失败伤害中心人物”的新案都应退回重构。

### 短名单成本对比

| 短名单 | 可保留抽象知识 | 重构成本 | 初始相似性风险 | 主要价值 |
|---|---|---|---|---|
| `S1` | 共同制度、相邻过失、多来源交叉 | 高 | 高 | 最均衡的关系与调查结构问题 |
| `S2` | 熟悉环境、短因果链、双时间锚 | 高 | 中 | 最清楚的新手法律基线 |
| `S3` | 法律责任与相邻道德责任分离 | 很高 | 很高 | 最接近结案后人物调查假设 |

## 第二轮线上短名单

第二轮只使用服务器现存详情，不把本地淘汰样本重新包装成新候选。三案仍按同一十维结构评分；`M/B/A/W/H` 只显示用户适配风险，不与原总分混算。

| 短名单 | 线上候选 | F | C | R | L | N | P | V | O | S | I | 总分 | 用户适配门 |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| `S4` | `server-case:sk_1779353136530_8jmitg`（深网幽灵：零号协议） | 5 | 5 | 4 | 3 | 2 | 3 | 5 | 3 | 4 | 3 | 37 | `M✓ B△ A× W△ H×` |
| `S5` | `server-case:sk_1778564110321_4kbv95`（隐泉怨：窒息的沸水） | 5 | 5 | 4 | 4 | 4 | 3 | 5 | 3 | 4 | 3 | 40 | `M✓ B✓ A× W× H×` |
| `S6` | `server-case:sk_1778733785902_6zes16`（云端之上的坠落谎言） | 4 | 5 | 4 | 3 | 4 | 3 | 5 | 3 | 3 | 3 | 37 | `M✓ B✓ A△ W△ H△` |

没有一案通过全部用户适配门，因此三者都不能作为原创内容模板。`S4` 的推荐只表示它最适合贡献调查结构；最终案件的现代偏执爱情命题必须完全新创。

### S4：深网幽灵：零号协议（首选结构参考）

**来源与版本**

- 服务器来源：`manual-text`；四人；`very_good / 92`；旧难度 `high`；当前 `2026-W28` 精选第 2 位。
- 详情响应 SHA-256：`7d762629aedfbda67955fb28eb518cd6c16f7785714b4e76003567d4bba00e54`。
- 精选身份只证明内部质量排序；公开点赞与游玩展示值不可作为真实市场证据。

**推荐理由**

- 当代成人职场与数字生活比历史、废土或校园未成年人题材更贴近本轮目标。
- 四名人物在同一时间窗内分别实施远程触发、数据破坏、证据销毁和关系反击，可提取“多个相邻违法行为共同改变现场，但法律责任仍需独立闭环”的结构问题。
- 数字记录、物理痕迹与人物口供可以交叉验证，适合研究微信 Demo 中短链路线索如何互相校正。
- 非责任人物中的未婚妻并非只提供口供，她会因背叛与债务陷阱采取实质行动；这一点可作为“关系人物必须拥有行动力”的最低正例。

**反对理由**

- 爱情只是未婚妻线的次级冲突，核心责任仍是技术成果争夺；不满足最终蓝图的 `A/H`。
- 高科技名词、消防系统机关和高难度密室会增加新手认知负担；人物关系仍主要放射到中心受害者。
- 未婚妻线仍依赖出轨与财产背叛，不能直接承担吸引女性目标用户的内容假设。

**必须舍弃与重构**

- 必须舍弃科技独角兽、核心协议、CEO/CTO/CFO/未婚妻位置组合、气体灭火、远程发烟、电磁锁、加密货币和服务器证据组合。
- 只允许保留“多名人物独立改变同一现场”“数字与物理证据交叉”“非责任关系人物也实施有代价行动”三项抽象问题。
- 预计重构成本：`很高`；初始相似性风险：`高`。

### S5：隐泉怨：窒息的沸水（推理公平备选）

**来源与版本**

- 服务器来源：`manual-text`；四人；`very_good / 90`；旧难度 `medium`；库内复用计数 `3`。
- 详情响应 SHA-256：`981b567d49dceebaa0262c5eef721a97957224cb900c9d8a9ad042e8715ad306`。

**推荐与反对**

- 环境痕迹、暂时性物理状态与人物行动能形成较清楚的中难度证据链，是三案中原十维总分最高者。
- 爱情只存在于妻子的婚外关系与携款私奔秘密中，既不影响责任真相，又落入“妻子出轨 + 谋财”的旧模板，直接违反 `A/W/H`。
- 必须舍弃深山旅馆、暴雪、温泉、矿难复仇、冰块封堵、妻子外遇和多人趁机侵入的具体组合；只允许保留“暂时性物理状态留下可恢复痕迹”的验证问题。
- 预计重构成本：`很高`；初始相似性风险：`高`。

### S6：云端之上的坠落谎言（现代关系伤害备选）

**来源与版本**

- 服务器来源：`manual-text`；四人；`good / 78`；旧难度 `medium`；库内复用计数 `0`。
- 详情响应 SHA-256：`dcbc4e59423a37981ed0596d8e0de74a5ba5fb86db77381816c9ecb3d1da99a3`。

**推荐与反对**

- `2026` 年、直播、智能设备与公众形象构成低世界观门槛的现代社会场景；恋爱关系中的控制和伤害会实际影响中心事件，而不只是口头秘密。
- 现稿把强迫终止妊娠与女友报复压缩成刺激性旁线，责任人物仍是职业竞争者；这既没有完成偏执爱情人物弧，也存在把女性痛苦工具化的风险。
- 多人分别破坏护栏、制造眩晕、强光和滑倒条件，旧法律责任边界脆弱，不适合直接作为新手案闭环。
- 必须舍弃网红、高空直播、智能公寓、无人机、次声波、护栏、鞋底喷剂和妊娠报复组合；只允许保留“公众形象与私人关系冲突”“多种数字痕迹解释同一时间窗”的抽象问题。
- 预计重构成本：`很高`；初始相似性风险：`很高`。

### 标签看似匹配但未入选

| 线上候选 | 表面匹配 | 阻断原因 |
|---|---|---|
| `server-case:sk_1781066394851_yyk4fx`（明珠塔冥婚疑云） | 现代、冥婚、纸人新郎、新娘 | `good / 74`、复用 `0`；冥婚只是场景皮肤，责任动机是纸匠因作品被嘲讽而冲动杀人，爱情没有人物主体或因果价值 |
| `server-case:sk_1781841738141_3rl4xa`（血色契约） | 现代、情杀、妻子、前女友、纪念日 | `good / 76`、复用 `0`；实际责任是弟弟掩盖挪用公款，爱情只用于嫁祸，妻子与前女友主要承担烟雾弹 |

### 第二轮推荐顺序

| 顺序 | 短名单 | 建议依据 | 首要约束 |
|---|---|---|---|
| 1 | `S4` 深网幽灵：零号协议 | 服务器内部质量证据最强的现代成人四人案；能贡献多主体行动与数字/物理交叉结构，且关系人物至少具有实际行动 | 只作结构参考；爱情命题、人物位置、场景、机关和证据必须全部重写 |
| 2 | `S6` 云端之上的坠落谎言 | 最接近现代亲密关系伤害进入事件因果，但现稿处理与法律边界均有明显风险 | 不得复制妊娠报复、高空直播或多重致死组合，只可保留需要解决的问题 |
| 3 | `S5` 隐泉怨：窒息的沸水 | 中难度物理证据链较清楚，适合作为推理公平备选 | 婚外情、谋财私奔和暴雪密室表达全部禁用 |

**第二轮初始建议为 `S4`，且仅作为结构参考。** 用户随后明确把参考标准收窄为“逻辑清晰、手法合理”，人物与具体表达全部重写；按该标准，实施方改荐 `S5`，用户已确认。

## 用户确认

- 状态：`已确认`
- 选择：`S5 / server-case:sk_1778564110321_4kbv95 / 隐泉怨：窒息的沸水`
- 第一轮记录：`用户明确回复“全部否决”`
- 用户新增边界：`现代；爱情进入核心冲突；面向女性目标用户；允许偏执、占有、控制等另类依恋；本地淘汰库不作为唯一依据，必须核验服务器`
- 最终参考标准：`只要求逻辑清晰、手法合理；人物与具体剧情全部重写`
- 确认记录：`2026-07-10，用户明确回复“确认S5”`
- OpenSpec 门：`任务 2.7 已通过；允许进入原创方向候选，但尚未锁定原创案件事实`

## S5 去具体化模式卡

### 允许携带的抽象问题

- 法律闭环围绕一个主要致死机制，不让多个独立动作同时承担不可区分的致死责任。
- 致死条件可以在案发后发生状态变化，但变化不能抹去全部痕迹；玩家仍能从间接残留重建过程。
- 准备、实施与事后掩盖分别由不同类型证据支持，必须交叉后才能形成完整指控。
- 非责任人物可以有违法、隐瞒或失败行动，但这些行动不得制造第二套同样成立的致死解释。
- 关键证据需要有遗漏后的恢复来源，不能依赖单条万能证据或一次性互动。

### 必须舍弃的具体表达

- 不使用深山旅馆、暴雪封山、温泉汤屋、炭盆、一氧化碳、冰块封堵排气口或融化消失的凶器。
- 不使用矿难复仇、妻子婚外情与携款私奔、助理销毁审计、维修工投蛇等人物位置和行动组合。
- 不沿用原案时间线、场景分布、证据物化、口供顺序、密室表象、对白或标题意象。
- 不把“状态变化后仍留痕”机械替换成另一种会自然消失的堵塞物；新案必须从现代爱情命题重新推导世界、人物与手法。
