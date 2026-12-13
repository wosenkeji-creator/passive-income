# p01 Console 手工检查点

> 更新：2026-09-13
> 当前事实：KYC 已完成，PPE `job-result` `$0.003` 已启用；Store 发布仍被平台阻塞。
> 目标：等待 Apify support 处理后，由所有者完成一次人工发布确认。

---

## 第一步：确认 KYC 状态（2 分钟）

**URL**: https://console.apify.com/account?tab=billing

**检查项**：
- [x] Identity verification 已由项目状态记录为 Verified
- [x] Payment method 与 billing details 已由项目状态记录为完成

KYC/PPE 状态已完成；不要重复修改定价或重复点击发布。若 support 返回新的可发布状态，再由所有者在 Console 完成最终确认。

---

## 第二步：定价状态（已完成）

**URL**: https://console.apify.com/actors/rg7Qez15cuAtZdZ2b/monetization

PPE `job-result` `$0.003` 已在项目状态中记录为 Active。不要重复保存或改变价格，除非平台支持明确要求。

**验证（可选，花费 $0.015）**：
```bash
cd "E:/360MoveData/Users/Administrator/Desktop/被动收入/products/p01-apify-actors"
apify run --input '{"startUrls":[{"url":"https://www.welcometothejungle.com/en/companies/alan"}],"maxResults":5}' --wait-for-finish
```
检查 Console 里的 run billing 是否显示 `5 × $0.003 = $0.015`

---

## 第三步：发布到 Store（等待平台解除阻塞）

**URL**: https://console.apify.com/actors/rg7Qez15cuAtZdZ2b/publication

**操作**：
1. 仅在 support 解除阻塞后，确认 Categories：
   - ✅ Data extraction
   - ✅ Jobs
2. SEO title → 填写：
   ```
   Welcome to the Jungle Job Scraper - Unofficial
   ```
3. Short description → 填写：
   ```
   Unofficial Actor for public Welcome to the Jungle job pages. No login or cookies required. Pay per result delivered.
   ```
4. README → **已自动同步，无需编辑**（来自项目 README.md）
5. 滚动到底部，勾选 "I agree to the Store Publishing Terms"
6. 点击 **"Publish to Store"** 一次；若仍返回错误，停止重试并保留 support 证据

**发布后立即检查**：
- Store listing URL: https://apify.com/sociable_scissors/wttj-job-scraper
- 确认页面可访问且内容正确

---

## 第四步：更新状态文档

完成上述步骤后，回到这里更新项目状态：

```bash
cd "E:/360MoveData/Users/Administrator/Desktop/被动收入"
# 我会在你确认完成后帮你更新 STATUS.md
```

需要记录：
- [x] KYC/PPE 状态：已完成（项目状态记录）
- [ ] G2：等待 Store 公开发布；当前 URL 仍返回 HTTP 404
- [ ] Store URL 公开可访问：未完成
- [ ] G3 等待开始：只有公开发布后才开始计算

---

## 风险提示

KYC 已完成；当前阻塞来自 Store 发布平台错误，不是本地计费代码或 KYC。

**平台自动测试**：
- Store 发布后，Apify 会每周自动运行你的 Actor
- 如果连续失败 → 30 天后自动下架
- 监控 URL: https://console.apify.com/actors/rg7Qez15cuAtZdZ2b/runs

**收入预期（复制自 CONSOLE_SETUP.md）**：
- 首周 0 run 是正常的（不是失败信号）
- 1-2 月周 run 个位数
- 整个 WTTJ 赛道月活用户 ~182，即使做到第一也大概率 <$500/月
- 这个 Actor 的真实作用是验证「平台带买家」这一前提

---

## 完成后通知我

在 Console 完成操作后，告诉我：
1. KYC 实际通过日期（或仍在审核中）
2. 定价是否成功应用
3. Store 是否成功发布

我会：
- 更新 STATUS.md 里的里程碑
- 记录 G3 等待期起始日期
- 设置 90 天后的复盘提醒
