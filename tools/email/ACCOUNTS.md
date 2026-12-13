# 邮箱账号注册表

只记录账号别名、用途和授权状态，不记录邮箱密码、OAuth token、应用密码或邮件正文。

| 别名 | 用途 | 邮箱地址 | CLI 授权状态 | 发送规则 |
|---|---|---|---|---|
| `apify` | Apify 支持与平台通知 | `wosenkeji@gmail.com`（共享回退） | Thunderbird 已配置；Himalaya/Ortie 未授权 | 仅 Apify 相关往来；有专用邮箱后再切换 |
| `fab` | Fab / Epic 支持与平台通知 | `wosenkeji@gmail.com`（共享回退） | Thunderbird 已配置；Himalaya/Ortie 未授权 | 仅 Fab / Epic 相关往来；有专用邮箱后再切换 |
| `outreach` | 精准客户开发信 | `wosenkeji@gmail.com`（共享回退） | Thunderbird 已配置；Himalaya/Ortie 未授权 | 低频、个性化、明确收件人；发送前复核 |
| `support` | 客服、交付和售后 | `wosenkeji@gmail.com`（共享回退） | Thunderbird 已配置；Himalaya/Ortie 未授权 | 客户已发起或已购买的事务；发送前复核 |
| `personal` | 个人事务兜底 | `wosenkeji@gmail.com`（Thunderbird 已识别） | Thunderbird 已配置；Himalaya/Ortie 未授权 | 只有明确指定时使用 |

## Thunderbird 已发现的邮箱

以下地址已在 Thunderbird 本地 profile 中发现。三个地址目前分布在两个 Thunderbird profile：当前运行的 `uv2ch69v.default-release` 只有 Gmail 主账号；`nqi0tjv9.default-release` 包含 QQ 和第二个 Gmail。自动发送只需要一个已验证账号；另外两个地址不会阻塞主路由。QQ 邮箱不走当前 Ortie OAuth2 流程，需要 QQ 网页端生成的授权码作为普通密码。

| 地址 | Thunderbird profile | 当前用途判断 | 自动发送状态 |
|---|---|---|---|
| `wosenkeji@gmail.com` | `uv2ch69v.default-release` | 当前共享回退、个人事务 | 默认可选；CLI 未授权 |
| `wosenkeji2026@gmail.com` | `nqi0tjv9.default-release` | 工作/平台往来候选 | 暂不自动使用；CLI 未授权 |
| `985064198@qq.com` | `nqi0tjv9.default-release` | 个人/备用候选 | IMAP/SMTP TLS 连接测试均成功；本次 SMTP 发信尝试触发登录失败，等待用户在 Thunderbird 中输入 QQ 网页生成的授权码；CLI 发信仍未验证；不走 CLI OAuth |

QQ 服务器连通性已只读核验：`imap.qq.com:993`、`smtp.qq.com:465` 均可达。2026-09-13 20:00 在包含 QQ 的 profile 中执行一次“收取邮件”，并在账户设置中分别测试 IMAP/SMTP 安全连接；两者均显示 TLS 连接成功，未出现可见密码/授权失败弹窗。该结果只证明传输层可达，不证明凭证认证或真实发信已经完成。若 Thunderbird 后续提示认证，应在 QQ 邮箱网页端确认 IMAP/SMTP 已开启，并在密码提示处输入新生成的授权码；不要输入 QQ 登录密码，也不要把授权码发送到聊天中。

当前自动路由仍统一回退到 `wosenkeji@gmail.com`，直到对应邮箱完成 CLI OAuth 并明确绑定用途。凭证仍只留在本机的邮箱/OAuth 凭证存储中。SMTP 发信失败未产生外部邮件；下一步是用户在登录失败对话框中输入授权码后重试。
