# 事实台账

> 只记客观事实。不排优先级、不写判断、不写计划。
> 开发类决策（做哪个、WIP、技术选型、杀掉哪个）去本仓库的 `DECISION_LOG.md`。

最后更新：2026-09-12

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
