# 多邮箱发送控制面

当前采用：

- `himalaya v2.1.0`：多账号 IMAP/SMTP/JMAP/Gmail/Graph CLI，可按账号别名发送并输出 JSON。
- `ortie v2.2.0`：OAuth 2.0 登录、PKCE、token 刷新；凭证不写入项目日志。
- Thunderbird 155.0.1：Windows 图形客户端，用于人工登录、收件和异常复核。

## 发件账号路由

控制面最少只需要一个已验证、可发信的邮箱即可运行。多个邮箱用于身份隔离、备用和降低单账号风控影响，不是系统运行前提；当前默认路由指定为 `wosenkeji@gmail.com`，但 CLI 自动发信仍需单独完成授权和验证。

账号别名及授权状态维护在 [`ACCOUNTS.md`](ACCOUNTS.md)。

| 场景 | 默认发件账号 |
|---|---|
| Apify / Fab / Unity 等平台支持 | 对应平台账户邮箱 |
| 客户开发信 | 独立 `outreach@` 邮箱或专用域名邮箱 |
| 客服、交付和售后 | `support@` 邮箱 |
| 个人事务 | 个人邮箱，仅在明确指定时使用 |
| 无法判断、批量或高风险发送 | 暂停，要求人工确认 |

不会默认使用个人主邮箱，也不会在未指定时猜测发件人。每次发送前记录账号别名、收件人、主题、时间和结果；不记录正文、密码或 token。

## 账号交接协议

邮箱登录、验证码、OAuth 同意和 QQ 授权码属于人工身份节点。用户只需在本机完成节点，随后回复“已完成”；不要把密码、授权码或 token 发送到聊天中。

完成后由控制面自动接管：

1. 只读核对账号已登录、收件/发件能力和 provider 状态。
2. 为已授权账号绑定场景别名，按 `apify`、`fab`、`outreach`、`support` 或 `personal` 路由。
3. 发送已授权的普通支持、客服和交付邮件，并记录收件人、主题、时间和结果；不记录正文或凭证。
4. 发现退信、认证失败、风控或平台人工审核时，保留原线程并把流程推进到下一个人工节点，不重复轰炸或猜测凭证。

当前控制面使用 `wosenkeji@gmail.com` 作为共享回退。`wosenkeji2026@gmail.com` 和 `985064198@qq.com` 不会因为已经出现在 Thunderbird 中就自动启用；必须先完成各自 CLI/授权码节点并明确绑定用途。Thunderbird GUI 登录状态不会直接复制给 Himalaya/Ortie。

## 首次接入

1. 在 Thunderbird 中完成需要管理的邮箱登录，确认收件和发件权限。
2. 再为每个邮箱在 Himalaya/Ortie 中完成一次 OAuth 或应用密码配置；Thunderbird 的本地登录状态不会直接复制给 CLI。
3. 为账号设置不含邮箱地址的别名，例如 `apify`, `fab`, `outreach`, `support`。
4. 发送时显式指定 `himalaya -a <alias> message send`。

QQ 邮箱例外：QQ 的 IMAP/SMTP 通常使用网页端生成的授权码作为普通密码，不使用本项目的 Ortie OAuth2 自动发现。授权码只在 Thunderbird 的密码提示或本机凭据存储中输入，不写入项目文件或聊天记录。

## 复用调研

- Himalaya：直接复用成熟的多账号邮件协议实现，Apache-2.0，支持 Windows release；选中。
- Ortie：直接复用成熟 OAuth token broker，Apache-2.0；选中。
- Thunderbird：多账号和 OAuth 成熟，但没有稳定 headless/API 发信面；保留为人工 GUI。
- listmonk / Mautic：适合订阅或营销活动，需要数据库、部署和退订运营；当前不引入。
- n8n：可编排 SMTP，但凭证、部署和运行维护复杂；作为后续编排层，不替代邮箱层。
