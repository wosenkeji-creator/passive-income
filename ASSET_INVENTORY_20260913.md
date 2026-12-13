# 被动收入资产盘点

更新日期：2026-09-13  
事实来源：`STATUS.md`、项目 `LOG.md`、Harness `asset-registry.json`、`.runtime/audit_cache/CODEX_HANDOFF_20260913.md`

## 使用边界

当前唯一有效的战略入口是桌面根目录的 [`DECISION_LOG.md`](../DECISION_LOG.md)。

- **主执行试点**：p01 Apify WTTJ Actor。
- **额外准备轨道**：Fab Unity Project Asset Auditor。
- **冻结**：p21 Workflow Regression SaaS。
- **观察**：B2B Lead Generation OS 及其余候选。
- **收入事实**：截至本次盘点，订单、公开 listing、平台 run 收入和 payout 均为 `$0`。

“存在代码/包/目录”只代表资产存在，不代表已经发布、有人购买或可以收款。

## 可直接推进的现金流资产

| 资产 | 位置 | 当前阶段 | 已验证事实 | 现在的卡点 | 用户节点解除后由我继续 |
|---|---|---|---|---|---|
| p01 Apify WTTJ Job Scraper | `被动收入/products/p01-apify-actors` | 主试点，平台发布等待 | Actor `sociable_scissors/wttj-job-scraper`；build `1.0.7` 成功；KYC/PPE 已完成；`job-result` `$0.003/result`；本地 `35/35` 测试通过 | Store 发布返回 `The Actor cannot be published at this time`；现有 Intercom 已转人工；Actor 仍 Private、Runs=0 | 只读跟进原支持线程；收到明确解锁后做一次发布验证，再核对公开页、run、订单、收入和 payout；不重复点击发布、不新建重复工单 |
| Fab Unity Project Asset Auditor | `_venture_staging/fab-unity-asset-auditor-20260913` | 额外准备轨道，资格审核中 | `ProjectAssetAuditor.unitypackage`；SHA-256 `7CD067CDBAF39B54517452B9CBBE0223A8FBF5B478884E44BAC8FA6442A4CC33`；19 payload、26 meta；Unity 2022.3 与 Unity 6 回导 smoke 通过；扫描得到 6 条 finding | Trader Verification、税务、payout 资格按用户报告仍在审核；未上传、未提交 listing；最终上传和 listing 提交是人工/不可逆节点 | 审核通过后准备 listing、价格和披露材料；你完成必要 GUI 确认并最终提交一个 `$29.99` listing 后，我核对公开 listing、订单、payout、客服和收入台账 |
| 邮箱控制面 | `被动收入/tools/email`、Thunderbird 本地 profile | 部分可用 | 已复用 Thunderbird 155、Himalaya 2.1、Ortie 2.2；已发现 3 个邮箱；`wosenkeji@gmail.com` 已指定为共享回退 | CLI OAuth 尚未授权；QQ 传输层可达但本次 SMTP 认证失败，等待 Thunderbird 中输入 QQ 网页授权码；Gmail 自动发信尚未独立验证；未读取或保存凭证 | 保持 Gmail 为默认路由；你完成某个邮箱的网页登录/授权码节点后，我绑定别名、发送、核对结果并记录事实；不在项目文件写入密码、授权码或 token |

## 可复用但暂不推进的产品资产

| 资产 | 位置 | 状态 | 可复用内容 | 暂不推进原因 |
|---|---|---|---|---|
| p21 Workflow Regression SaaS | `被动收入/products/p21-workflow-regression` | 冻结 | n8n parser、快照比较、成本检测、告警、Next.js MVP、生产构建 | 数据库、调度、部署、收款和持续获客均未完成；按当前决策不占 WIP |
| B2B Lead Generation OS | `_venture_staging/b2b-lead-generation-os-20260912` | 观察 | SOP、提示词、lead schema、n8n workflow、样例数据和交付包 | Gumroad 只有公开价格信号，未见销量、订单、payout 或收入；尚未注册、发信或发布 |
| 机会研究和看板 | `Projects/Research-and-Experiments/passive-income-planning-2026`、`被动收入/dashboard` | 运营资产 | 机会管线、历史证据、事实台账、状态筛选和人工节点视图 | 只记录事实和实验，不把研究流量当收入 |

## Harness 已登记的其他本机资产

以下条目来自 Harness `asset-registry.json` 的元数据盘点，不代表已验证收入。Harness 默认禁止 secret 读取、生产写入、部署、交易和 push；除明确授权的项目外均为只读观察。

| ID | 类型/用途线索 | Lifecycle | 验证/写入状态 |
|---|---|---|---|
| `ai_portfolio_agent` | 美股分析 | VERIFYING | 未验证；source write 可用，commit 不可用 |
| `ai_growth_os` | 社媒分发 / n8n | VERIFYING | 未验证；source write + commit 可用 |
| `agentflowkits` | AssetForge AI automation hub | CONTROLLED_WRITE | validated；source write + commit 可用 |
| `adult_ai_tools` | AI 工具情报 | OBSERVE | 未验证；inventory-only |
| `rankseen_0_1000` | SEO / 排名数据 | OBSERVE | 未验证；inventory-only |
| `assetforge` | AssetForge 总项目 | OBSERVE | 未验证；inventory-only |
| `catalog_platform` | 目录平台研究 | OBSERVE | 未验证；inventory-only、非 Git |
| `prospectbrief` | 商业路径规划 | OBSERVE | 未验证；inventory-only |
| `industrial_seo` | 外贸 / industrial SEO | OBSERVE | 未验证；inventory-only |
| `htskit_app` | 外贸 PSEO 应用 | OBSERVE | 未验证；inventory-only |
| `douyin_learning_tool` | 研究实验工具 | OBSERVE | verification missing；inventory-only |
| `daily_money` | 研究实验工具 | OBSERVE | verification missing；inventory-only |
| `p01_apify_actors` | Apify 产品源码 | OBSERVE | 未验证；inventory-only，实际推进受 D007 控制 |

## 登录、KYC 后的接管协议

你只需要完成以下不可替代节点：登录或验证码、人脸/实名、KYC/KYB、税务访谈、收款账户确认、必须本人签署、必须本人付款，以及平台要求的最终不可逆发布确认。不要把密码、授权码、token 或税务内容发到聊天中；只回复“已完成”即可。

收到“已完成”后，我按下面顺序接管：

1. **状态核对**：只读确认平台状态、审核结果和账户可用范围。
2. **资料与产品**：填写非敏感资料，整理 listing、商品、FAQ、定价、披露和支持材料。
3. **发布后验证**：核对公开 URL、商店状态、运行记录、订单、退款、payout 和收入；把证据写入 `STATUS.md` 与项目日志。
4. **运营**：在已授权邮箱中发送精准支持/销售/交付邮件，处理回复和异常；保持低频、个性化和退订边界。
5. **复盘与复制**：记录失败原因、可复用资产、维护时间和下一实验；只有出现真实付款和可接受的边际人工成本才扩大渠道。

### 状态机

| 状态 | 含义 | 默认动作 |
|---|---|---|
| `AI_ACTIVE` | 本地研究、代码、QA、草稿、只读核对可做 | 自动推进并写证据 |
| `WAIT_USER_AUTH` | 需要登录、验证码、KYC、人脸、税务、付款或本人签署 | 推进到最后一步，明确入口，等待你只完成该节点 |
| `WAIT_PLATFORM` | 平台审核、支持、合规或 payout 处理 | 保留原线程，按变化检查，不重复提交 |
| `WAIT_FINAL_CONFIRM` | 上传、公开发布、最终报价等不可逆动作 | 材料和预览准备完后等待你的最终确认 |
| `RELEASED_VERIFYING` | 已公开或已上架，尚无收入证据 | 自动核对订单、run、退款、payout 和收入 |
| `STOPPED` | 终止条件已满足 | 记录失败资产和重新进入条件，不偷偷重启 |

## 邮箱控制规则

- 最小运行配置是一个已验证邮箱，不需要三个邮箱同时在线。
- 当前默认发件人是 `wosenkeji@gmail.com`，用于 Apify、Fab、客服、交付和精准开发信的共享回退。
- `wosenkeji2026@gmail.com` 与 `985064198@qq.com` 只有在完成各自授权并明确绑定用途后才自动使用。
- 不明确场景、批量发送、高风险内容或无法判断收件人时，先保存草稿；普通已授权事务不重复向你确认。
- 邮件工具只保存别名、用途、收件人、主题、时间和结果，不保存正文、密码、授权码或 token。

## 当前自动队列

1. 等待 Apify 现有人工支持线程回复；解锁后执行一次发布验证。
2. 等待 Fab Trader Verification、税务和 payout 资格结果；通过后推进 listing 材料和人工卡点。
3. Gmail 作为共享回退继续可用；QQ 仅等待本机授权码输入，不阻塞主线。
4. 其余资产保持观察或冻结，不创建大量半成品。
