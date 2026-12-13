# 事实台账

> 只记客观事实。不排优先级、不写判断、不写计划。
> 开发类决策（做哪个、WIP、技术选型、杀掉哪个）去本仓库的 `DECISION_LOG.md`。

最后更新：2026-09-14

## 看板

- 2026-09-13 已创建离线项目状态看板：`dashboard/index.html`。看板展示当前 WIP、阻塞、累计收入、人工节点、冻结项目和最近事件；数据为从本文件、`DECISION_LOG.md` 及产品日志整理的静态快照，需手动刷新。
- 2026-09-13 已完成现有资产盘点：`ASSET_INVENTORY_20260913.md`。盘点包含 p01、Fab Unity、邮箱控制面、p21、B2B staging 资产及 Harness asset-registry 中的观察项目；未把未发布代码或目录计为收入。
- 2026-09-13 桌面项目与 Claude Code 资料整理完成：项目真实目录保持原路径，主要根目录设为隐藏属性；`桌面入口\04_项目与研究` 集中提供 `PROJECTS.md`、`RESEARCH_CATALOG_20260913.md`、看板、状态台账和主要项目入口。未删除、改名或移动源代码、研究证据、Git/worktree、缓存或受保护资料；37 个快捷方式目标已验证存在。
- 2026-09-13 已建立 Claude Code 调研资料目录：`E:\\360MoveData\\Users\\Administrator\\Desktop\\Projects\\Research-and-Experiments\\RESEARCH_CATALOG_20260913.md`。研究正文按项目原位保留，目录只记录路径、规模和用途；`CLAUDE.md`、`.claude`、worktree、缓存和受保护配置不作重复文件清理。
- 2026-09-13 已记录账号交接协议：用户只处理登录/验证码、人脸实名、KYC/KYB、税务、付款、签署和不可逆发布确认；完成后由控制面继续做状态核对、资料准备、发布后复核、客服交付和台账更新。协议不要求用户在聊天中提供密码、授权码、token 或税务内容。
- 2026-09-13 已创建低频“被动收入管线状态心跳”，只在 Apify/Fab 平台状态、人工节点、公开/上架状态、订单或 payout 发生变化时更新事实台账并提醒；状态无变化时不通知。
- 2026-09-13 多邮箱发送工具完成复用调研并安装本地开源组件：Thunderbird 155.0.1（人工多账号登录/收件）与 Himalaya 2.1.0 + Ortie 2.2.0（按账号别名的 CLI 发信与 OAuth token 管理）；未配置账号、未读取凭证、未发送邮件。说明与发件账号路由见 `tools/email/README.md`。
- 2026-09-13 只读检查 Thunderbird 配置：默认 profile 已创建，但未发现任何邮箱账户配置；自动发信别名尚未绑定，等待用户在 Thunderbird 中完成邮箱登录和 provider 授权。
- 2026-09-13 续轮只读检查：Thunderbird 已重新打开至 Privacy Notice 页面；两个 profile 的账户/identity 配置仍为 0，尚未完成邮箱登录。p01 公开 Actor URL 复核仍为 HTTP 404。
- 2026-09-13 续轮复核发现 Thunderbird `uv2ch69v.default-release` 已有 3 个账户条目、13 个 identity 条目；其中可识别的已配置发件地址为 `wosenkeji@gmail.com`（Gmail）。Ortie/Himalaya 仍无配置文件，尚未完成 CLI OAuth 授权；未读取凭证、未发送邮件。
- 2026-09-13 勘误：上述 Thunderbird 计数包含本地文件夹和管理器配置；按 `mail.account.*.identities` 与发件地址核对，当前实际邮箱账户为 1 个 Gmail（`wosenkeji@gmail.com`），其余为本地文件夹/配置项。Ortie/Himalaya 仍未授权。
- 2026-09-13 看板邮箱控制面已更新：按 Apify、Fab/Unity、客户开发信、客服交付和个人事务显示默认发件别名及授权状态；未明确场景或高风险邮件先保存为草稿，不猜测发件人。
- 2026-09-14 Fab 商家身份：用户明确确认后已在 Publishing Portal 选择“商家”；页面现停在“开始进行交易者验证”。姓名、地址、电话、商业登记、证件和法律确认尚未填写或提交；不能把商家身份选择写成 Trader Verification 已通过。
- 2026-09-14 Fab 商家验证：已打开“商家验证”弹窗；页面要求账号持有人核对预填的姓名、邮箱、地址、电话和注册号，并亲自勾选欧盟法规合规承诺。未读取、记录或提交字段；“继续”保持禁用，等待本人确认。

## WIP 占用

G0–G3 名额：**1 / 2**

| 名额 | 产品 |
|---|---|
| 1 | p01 Apify Actors（一次性被动验证实验） |
| 2 | 空（p21 冻结为候选，p22 尚未立项） |

## 全部产品

| ID | 产品 | 渠道 | 阶段 | 上架日 | 累计收入 | 上次维护 |
|---|---|---|---|---|---|---|
| p01 | Apify Actors（WTTJ 职位） | Apify Store | G1 代码完成；KYC 已通过、PPE 已启用；Store 发布被平台阻止，等待 Apify 支持处理（D007） | — | $0 | 2026-09-12 |
| p21 | 工作流回归测试 SaaS | Product Hunt, r/n8n, GitHub | 候选冻结（本地核心存在，未授权持续获客/运维） | — | $0 | 2026-09-06 |

## 额外候选准备轨道（不占 G0–G3 WIP）

| 候选 | 渠道 | 客观状态 | 累计收入 |
|---|---|---|---:|
| Fab Unity Project Asset Auditor | Fab Unity `.unitypackage` | 正式包已用 Unity 2022.3.62f3c1 导出；干净项目导入、批量扫描、CSV smoke 和 Unity 6.0.6f1 回导通过；仍待一次人工 GUI 选中 finding 的无副作用确认；商家身份已由用户确认并选择，Publishing Portal 当前停在“开始进行交易者验证”；税务和 payout 为用户此前报告的审核中状态；未上传、未提交 listing 审核 | $0 |

## 未立项的候选（来自 Top20，不占 WIP）

p02 Atlassian Forge · p03 HTML5 小游戏授权 · p04 浏览器扩展 · p05 Fab 3D 素材 ·
p06 Newsletter · p07 AGPL 双许可 · p08 Framer 模板 · p09 量化系统产品化 ·
p10 高客单价 SaaS 联盟 · p11 Shopify/WP 插件 · p12 Workers+x402 · p13 付费 MCP Server ·
p14 白标转售 · p15 Civitai 模型 · p16 pSEO(需独家数据) · p17 YouTube 长视频 · p18 稳定币/国债

p19（AI 内容矩阵）、p20（餐饮建站）已在调研中否掉，编号保留占位，不开发。

## 里程碑

- 2026-08-09 仓库建立，p01 进入 G0
- 2026-08-09 p01 过 G0（目标定 WTTJ 职位，SPEC 的一句话与单位经济已填实）
- 2026-08-10 p01 本地构建与 7 个测试通过；真实 WTTJ 详情页复测未通过，仍处于 G1
- 2026-09-01 p01 的 G1 卡点定性更正：不是 WTTJ 改版导致解析失败，是 AWS WAF 会话级拦截
  （详情页 `202` / 2452 字节 / `Server: CloudFront` / body 含 `window.awsWafCookie`）。
  修法是浏览器只铸 `aws-waf-token`、抓取仍走无浏览器 HTTP（`ebde393`、`e7fbc16`）。
- 2026-09-01 p01 真实 WTTJ 复测通过：204/204 详情页、3.31 pages/s、1 次浏览器启动。G1 已过。
- 2026-09-01 p01 接上按次计费（`85c9503`）：一条结果一个 `job-result` 事件、先扣费再交付，
  `.actor/pricing.json` 声明 $0.003 单价，35 个测试通过，`npm run check:ppe` 走真实
  `Actor.charge` 双 mode 通过。**Console 定价与 Store 上架属人工确认，未代做，故 G2 未过。**
- 2026-09-01 p01 代码全部完成并部署到 Apify 平台（`8a9654e`）：input/dataset schema 补全
  editor 与 description 字段，Actor 构建成功（rg7Qez15cuAtZdZ2b / build 1.0.5）。
  剩余两步：Console 应用 $0.003 定价 + Store 发布，之后平台自动结算。详见 CONSOLE_SETUP.md。
- 2026-09-01 p01 提交 KYC 文件：Billing details（彭阿特、万安街道、泉州市）与 PayPal 收款方式
  （985064198@qq.com）已完成；身份验证审核中（Identity verification pending），预计 1-2 个工作日
  通过后可设置 Monetization 定价。定价已确定：$0.003/result，匹配市场领先者，靠功能区分而非低价竞争。
- 2026-09-06 p21 立项（DECISION_LOG D005）：n8n/Make 工作流回归测试 SaaS，目标 $39/月 × 26 订阅。
  SPEC.md 完成（分发渠道、单位经济、放弃条件齐全），P-0 复用调研完成（见 `/tmp/reuse_survey_workflow_testing.md`），
  判定为 L4 组合现有组件。
- 2026-09-06 p21 G1 核心功能完成（80%）：
  - ✅ n8n-parser.ts（workflow 解析、凭据过滤、成本估算）
  - ✅ snapshot-comparison.ts（结构变更、语义漂移、成本异常检测）
  - ✅ alerts.ts（Resend 邮件、Slack webhook）
  - ✅ 7/7 单元测试通过
  - ✅ Next.js 前端 MVP（工作流上传、解析、可视化）
  - ✅ Production build 成功
  - 🚧 数据库层（Supabase schema 已设计，未部署）
  - 🚧 定时调度（Vercel Cron + Inngest 未集成）
  - 🚧 收款接入（Lemon Squeezy 未注册）
  下一步：Supabase 部署、Vercel 部署、收款接入（预计 10 小时完成 G2）。
- 2026-09-12 D007：按“只注册、收钱”的被动约束，p01 临时复活为唯一一次性验证实验；p21 冻结为候选，p22 未立项，不创建目录或伪造进度。
- 2026-09-12 p01 当前事实：Console 显示 KYC 已完成、PPE `job-result` $0.003/条为 Active；最终 Store 发布按钮返回通用 `cannot be published` 错误，Actor 仍为 Private。已向 Apify Intercom 提交人工支持请求；支持助手确认 Limited permissions 不是原因，并提示需等待人工检查。G2/G3 未通过，累计收入仍为 $0。
- 2026-09-13 p01 只读刷新：Apify Store 搜索仍返回 142 个 WTTJ 相关条目；竞品 `clearpath` 为 608 总用户、138 个近 30 天用户、6,414/6,418 成功公开 run，`logiover` 为 272 总用户、29 个近 30 天用户、319/319 成功公开 run。p01 公开 URL 仍返回 HTTP 404；Actor 页面显示最新构建 1.0.7 Succeeded、Actor 为 Private/Limited permissions；Intercom 最新线程仍是 Support AI Assistant，尚无人工回复。p01 本地 npm test 重跑 35/35 通过，npm run check:ppe 的 declared/budget 双模式通过。G2/G3 未通过，累计收入仍为 $0。
- 2026-09-13 B2B Lead Generation OS 事实刷新：Gumroad 公开页只读 GET 返回 HTTP 200（约 53 KB，含价格信号），未观察到销量、订单、payout 或收入；staging 包 DELIVERY-MANIFEST 20/20 文件校验一致，高风险凭证形态扫描 0 命中，仍未注册、付款、发信或公开发布。
- 2026-09-13 Fab Unity Project Asset Auditor staging 事实：`ProjectAssetAuditor.unitypackage` 已生成；归档包含 26 个 GUID 目录、104 个内容条目（另有 tar 根条目），解包 26/26 完整；归档 payload 与 package source 的 19 个文件逐一 SHA-256 一致，包 SHA-256 为 `4B9D785573E5348E9E978B3B1C149D2FF5960430285AFAE06765A0AF11BC6237`；package 树 19 个 payload 文件、26 个 `.meta`，GUID 合法且唯一；package.json 目标 Unity 2022.3、release `0f1`、author `Project Asset Auditor`；补齐 `Third-Party Notices.txt`；静态扫描无网络、删除资产、进程、凭证或旧 range 语法命中；依赖视图目录标签已修复 Unity `/` 路径显示。因本机无 Unity Editor/C# 编译器，导入、编译和 editor smoke 未完成；Fab listing 审核、订单和 payout 发放均未发生，资格审核状态以后续用户报告为准。
- 2026-09-13 用户报告：Epic/Fab 已登录，Trader Verification、税务和 payout 资格正在审核。该报告不包含审核通过结论；未读取、填写或记录税务内容、账号内容或 payout 字段。Fab listing、订单和收入仍未发生。
- 2026-09-13 公开复核 Fab publisher guide：HTTP 200；正文仍说明 Trader Verification 后按地区设置税务和 payout、创作者分成 88%、月末约 30 天且达到 `$100` 才付款。该平台规则不代表本项目有销售或 payout。
- 2026-09-13 本地 Unity QA：通过官方 Unity China release 页面下载并安装 `2022.3.62f3c1` 到 `E:\Unity\2022.3.62f3`；首次 headless 创建 QA 项目因 `No valid Unity Editor license found. Please activate your license.` 退出，未导入包、未写入 Fab、未产生外部副作用。
- 2026-09-13 p01 本地验证刷新：`npm test` 35/35 通过；`npm run check:ppe` 的 declared 与 budget 模式均通过；未进行 Console 写操作。
- 2026-09-13 续轮只读刷新：p01 公开 URL `https://apify.com/sociable_scissors/wttj-job-scraper` 仍返回 HTTP 404；Apify Store 首页未出现 WTTJ 标记；未进行 Console 写操作。Fab/Unity 公开技术要求页面可访问；Fab 账户状态未由浏览器自动化确认。
- 2026-09-13 Unity 许可只读复核：Unity Hub 3.21.2 与 Licensing Client 正在运行，但日志显示 `Processed 0 license files`、`Token not found in cache (401)`、`No ULF license found` 和 0 个免费 entitlement；没有 Unity Editor 进程。Fab 包导入、编译和 smoke 仍未完成。
- 2026-09-13 全球公开机会扫描新增观察：Atlassian Forge Marketplace 文档显示 Paid via Atlassian、Forge-only 应用的 lifetime `$1M` gross share 窗口和 `$500` profit remittance 门槛；Marketplace REST API 可读到 ScriptRunner 35,011 installs/826 reviews 与 Xray 25,420 installs/552 reviews 及公开价格。中国大陆 vendor payout 未在公开资料确认，未注册或发布。
- 2026-09-13 全球公开机会扫描新增观察：ElevenLabs Music Marketplace 页面显示 Create/Publish/下载-remix-use 闭环；Music Marketplace Addendum 定义 Financial Reward 并要求 Stripe Connect、卖家负责税费。奖励金额和中国大陆 Stripe Connect 资格未确认，未生成、上传或发布音乐。
- 2026-09-13 Fab Unity 本地 QA 完成：采用 Unity 2022.3.62f3c1 官方 `-exportPackage` 生成正式归档，干净项目导入退出码 0；19 个 payload 与 26 个 `.meta` 文件落地；`ProjectCurator.RebuildDatabase()` 和批量扫描执行成功，扫描得到 6 条 finding，CSV 表头为 `kind,path,details,bytes`；Unity 6.0.6f1 兼容性回导也退出码 0。正式包 SHA-256：`7CD067CDBAF39B54517452B9CBBE0223A8FBF5B478884E44BAC8FA6442A4CC33`。Fab 账户 Trader Verification、税务和 payout 资格仍按用户报告处于审核中，未上传、提交 listing 或产生收入。
- 2026-09-13 用户明确授权联系 Apify 支持；已通过 Help Center Intercom 发送 Store publication block 工单，包含 Actor、构建、Private/Limited、PPE 和 KYC 状态，请求转人工检查账户/合规/发布配额并解锁。当前等待支持回复，未重复点击发布。
- 2026-09-13 Apify Support AI Assistant confirmed no public documented reason for this publication block; requested human Support Engineer review in same Intercom conversation. Awaiting human response; no repeated publish attempts.
- 2026-09-13 本轮只读复核 Apify：Help Center Intercom 仍显示 Support AI Assistant 已转接人工同事，但消息约 26–28 分钟前均为 Not seen yet，暂无人工 Support Engineer 回复；助手提示已有 2 个相同主题会话，不要创建新会话。Console 仍为 Private/Limited permissions、Monetization Active、Builds 7、Runs 0；公开 Actor URL 仍 HTTP 404；未点击发布。
- 2026-09-13 Fab 报告窗口代码级非变更审计：finding 行仅使用 `SelectableLabel`/标签渲染；未发现行点击回调或资产删除、移动、导入、保存调用。唯一写文件路径是用户主动选择的 CSV 导出；人工 GUI 视觉确认仍未完成。
- 2026-09-13 Fab 发布后续人工步骤已整理为 `_venture_staging/fab-unity-asset-auditor-20260913/HUMAN-CHECKPOINT.md`，包含审核通过后的资格确认、真实 Unity Editor 截图、上传、AI disclosure、价格和单 listing 提交步骤；未执行这些外部操作。
- 2026-09-13 p01 只读发布预检完成：官方 schema 对 actor.json、input、output、dataset 均通过；本地 Actor.charge('job-result') 与 pricing.json/output schema 一致。没有证据表明当前通用发布错误由本地配置或 schema 引起，下一步仍是等待 Apify 账户级 Store eligibility/compliance/support 处理。title 未含 Unofficial 与 README/Console SEO title 展示元数据不一致仅记录为边际风险，不视为平台硬性失败原因。
- 2026-09-13 p01 README 本地质量修订完成：扩充至约 378 词，加入非官方关联声明、输入示例、输出说明、价格与预算行为、限制和支持边界；`npm test` 35/35 与 `npm run check:ppe` declared/budget 均通过。未构建、部署或发布。

- 2026-09-13 邮箱路由确认：用户选择先只使用 wosenkeji@gmail.com。该账号绑定为 personal，并作为 apify/fab/outreach/support 的共享回退；专用邮箱未配置。Ortie/Himalaya CLI 自动发现因 OAuth grant 搜索卡住而未授权，未写入 token 或密码；发送前仍需按场景复核。
- 2026-09-13 Thunderbird 本地配置复核：已发现 `wosenkeji@gmail.com`、`wosenkeji2026@gmail.com`、`985064198@qq.com` 三个邮箱地址。当前自动路由仍只使用 `wosenkeji@gmail.com`；另外两个地址仅确认 GUI 配置，尚未绑定用途或完成 CLI OAuth，不自动发送。
- 2026-09-13 CLI 邮箱接入预检：Himalaya 2.1.0 能发现 Gmail API 与 IMAP/SMTP 配置；Gmail API 向导因 Ortie 不在 PATH 退出。使用本机 Ortie 2.2.0 路径重试时，自动发现持续停在 `Searching for OAuth 2.0 grants`，已中止；未创建配置文件，未写入 token、密码或测试邮件。
- 2026-09-13 QQ 邮箱授权诊断：Thunderbird profile 中 `985064198@qq.com` 的 IMAP 原为 OAuth2（`authMethod=10`），与 QQ 邮箱授权码模式不匹配；SMTP 已是普通密码模式。Thunderbird 未运行时已将 QQ IMAP 切换为普通密码（`authMethod=3`）；重启后仍需用户输入 QQ 网页端生成的授权码，未读取或保存授权码。
- 2026-09-13 邮箱控制面裁定：三个邮箱不是运行前提；一个已验证且可发信的账号即可运行。当前继续以 `wosenkeji@gmail.com` 作为最小配置和共享回退，`wosenkeji2026@gmail.com` 与 `985064198@qq.com` 仅作为待绑定的可选账号。
- 2026-09-13 续轮本地回归复核：p01 `npm test` 35/35 通过；`npm run check:ppe` declared/budget 双模式通过。Fab 包 SHA-256 复核仍为 `7CD067CDBAF39B54517452B9CBBE0223A8FBF5B478884E44BAC8FA6442A4CC33`；未发生外部发布、上传、订单或收入变化。
- 2026-09-13 持续运营复核：p01 本地回归再次通过（35/35；PPE declared/budget 均 OK）；公开 Actor URL 仍 HTTP 404，Store 首页未出现 WTTJ 标记。Fab 包人工卡点清单仍仅剩平台资格/人工 GUI/上传提交节点；累计收入仍为 `$0`。
- 2026-09-13 p01 本地合规修订：`.actor/actor.json` title 已补充 `(Unofficial)` 以匹配 README 与发布清单；未进行 Console 写操作。修订后测试 35/35、PPE declared/budget 均通过。
- 2026-09-13 QQ 人工节点：Thunderbird 已启动但当前窗口停在 Privacy Notice；本机 UI 控制桥返回认证方式错误，无法代点。需要用户先完成隐私提示，再在 QQ 账号密码提示处输入网页端生成的授权码；未读取或保存授权码。
- 2026-09-13 看板修订：Thunderbird Privacy Notice / QQ 授权码标记为 1 个可选人工节点；Gmail 主路由不受影响。看板不再显示“需要你操作 0”。
- 2026-09-13 18:05 复核：Thunderbird 主窗口仍为 Privacy Notice，QQ 授权码尚未输入；Fab 包 hash 未变，未出现订单、payout 或 Apify Store 解锁。
- 2026-09-13 邮箱复核：三个地址已发现但分布在两个 Thunderbird profile；当前运行的 `uv2ch69v.default-release` 只有 `wosenkeji@gmail.com`，`nqi0tjv9.default-release` 包含 `985064198@qq.com` 与 `wosenkeji2026@gmail.com`。QQ 的 IMAP/SMTP 端口（993/465）均可达，认证已切为普通密码模式；剩余人工节点是 QQ 网页端开启 IMAP/SMTP 后生成授权码并在 Thunderbird 密码提示中输入。主路由不受影响，继续使用 Gmail。
- 2026-09-13 续轮公开复核：`https://apify.com/sociable_scissors/wttj-job-scraper` 仍返回 HTTP 404；Apify Store 首页 HTTP 200 但未出现 WTTJ、welcome-to-the-jungle 或 sociable_scissors 标记。未进行 Console 写操作，p01 仍未公开、未产生订单或收入。
- 2026-09-13 全球公开扫描新增观察：JetBrains Marketplace AI/MCP 微插件已写入机会管线；AICommit 与 Agent Code Notes 两个独立中国大陆 verified/trader vendor 的付费插件提供下载、评分和 30 天试用信号。该候选保持观察，不注册、付款、发布或占用准备轨道。
- 2026-09-13 看板同步：`dashboard/index.html` 观察池与最近事件已加入 JetBrains 候选；WIP、人工节点、收入和当前主线决策未改变。
- 2026-09-13 邮箱 CLI 复核：Himalaya 向导可发现 Gmail 的 IMAP/SMTP 与 Gmail API 配置；选择 Ortie 后因 Ortie 配置不存在而测试失败。独立运行 Ortie 官方向导仍卡在 `Searching for OAuth 2.0 grants`，中止后未生成 `ortie`/`himalaya` 配置、未写入 token 或密码；不再重复同一自动发现尝试，Thunderbird 继续作为人工收发回退。
- 2026-09-13 p01 当前代码回归：`npm test` 35/35 通过；`npm run check:ppe` 的 declared 与 budget 模式均通过。未进行 Console 写操作、发布、运行或收费。
- 2026-09-13 20:00 邮箱复核：启动包含 `985064198@qq.com` 与 `wosenkeji2026@gmail.com` 的 Thunderbird profile，并对 QQ 执行一次“收取邮件”；连接状态结束后未出现可见密码/授权失败弹窗。仅记录为 IMAP 部分验证，SMTP 发信与 CLI 自动化仍未验证；Gmail 主路由继续可用。
- 2026-09-13 20:10 邮箱复核：QQ 账户设置页分别测试 IMAP/SMTP 安全连接，`imap.qq.com:993` 与 `smtp.qq.com:465` 均显示 TLS 连接成功；Thunderbird 未弹出认证提示。未读取或写入凭证，未发送测试邮件，因此 QQ 仍标记为“传输层已验证、发信认证未独立验证”，Gmail 主路由继续可用。
- 2026-09-13 Apify 支持邮件尝试：按用户确认从 QQ 账号向 `support@apify.com` 发信；草稿、收件人和正文已核对，点击发送后 QQ SMTP 返回登录失败，邮件未发出。Thunderbird 已停在“输入新的密码”认证对话框，等待用户在本机输入 QQ 网页生成的授权码；未读取、记录或发送任何凭证。
- 2026-09-25 只读商业资产复核：Rankseen 公网主页、`/free-score`、`/founder-pilot`、`/pricing.md`、`/contact` 和 `/refund` 均可达；公开报价为 `$297` Founder Pilot，但未发现 checkout/PayPal/Invoice 入口，未提交表单、未部署或启用收款。Rankseen 的当前断点是免费评分到留资再到人工 Pilot 的转化闭环，尚无已核验订单或收入；按现行 D008 仍保持观察，不静默占用额外准备轨道。
- 2026-09-25 只读运营复核：n8n `/healthz` 与 `/healthz/readiness` 均返回 200，Personal 项目可见 37 个 workflow、其中 36 个 Published；约 1,777 次生产执行中 58 次失败（约 3.3%），平均约 1.26 秒。LinkedIn Auto-Post V2 最近 8 次全部失败于 LinkedIn Profile 节点，疑似 OAuth grant/refresh 失效；未执行、启停或修改 workflow，LinkedIn 暂不作为当前收入主线。
- 2026-09-25 已恢复被动收入管线状态心跳为每日运行；只读核验 p01/Fab 状态，状态无变化时不通知，不读取 secrets，不重复工单、不点击发布、不上传、不付款、不填写税务。
