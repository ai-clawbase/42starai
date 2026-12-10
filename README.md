# 42Star 官网：ClawLego + Lumi

本轮把原 12 产品展示站收敛为同一个 Personal Agent 产品的桌面端和手机 App。保留深色与青色品牌，页面由构建脚本生成静态 HTML；不再在浏览器运行 Babel / React CDN。提供简体中文、繁体中文、英文和日文页面。

## 本地验证

```sh
npm install
npm run typecheck
npm test
npm run build
npm run dev
```

`dist/` 只包含公开静态资源和 Pages 高级模式 `_worker.js`；`_routes.json` 仅让 `/api/*` 进入 Worker。部署目标仍是原 `42starai` Pages 项目。工作流先检查和构建，再上传 `dist/`，避免把源码、配置或本地文件作为站点公开。

## 共用账号

- 后端通过当前 `@clawlego/platform` 0.20.0 调用中台。
- `CLAWLEGO_TENANT=clawlego` 固定使用现有 ClawLego / Lumi 用户池，不接受浏览器指定 tenant。
- `POST /api/auth/code` 发验证码；`POST /api/auth/verify` 完成登录或按产品当前策略注册。
- 上游 JWT 只进入 host-only、Secure、HttpOnly Cookie；不会放进 localStorage 或返回前端 JSON。
- `GET /api/auth/me` 每次向中台确认用户有效且属于该产品；`POST /api/auth/logout` 清本站 Cookie。
- `AUTH_ENABLED=false` 时拒绝账号请求；仍可退出。
- 该流程无需租户密钥。验证码由 auth -> mail 发出；不在官网复制发信实现。

当前 SDK 的 `sendCode` 不接收语言参数，验证码邮件使用现有产品租户默认语言。若需要跟随站点语言，应在 SDK 加可选 `lang`，沿用中台现有的四种验证码模板。

## 上线前的具体步骤

1. 核实生产 `clawlego` 租户的注册策略。若仍是邀请制/关闭，本页面会如实提示，不能仅靠前端宣布开放注册。公开注册会影响同一个产品的所有入口。
2. 用真实账号验证验证码收件、新注册、已有账号登录、退出、跨产品令牌拒绝。
3. 核实官方下载和 Lumi App Store/TestFlight/Android 链接。当前桌面按钮沿用原站的 `https://clawlego.com`；手机入口提供共用账号注册，不虚构商店地址或版本。
4. 完成移动端/桌面端浏览器验收、审阅账号与隐私说明，然后部署到现有 Pages 项目。

员工邮箱入口复用 `https://mail.42star.ai/login`，使用现有员工密码账号，与公开注册权限分离。

## 当前交付位置

这是原 `ai-clawbase/42starai` 的本地独立工作副本（分支 `refactor/personal-agent`）。原目录不在会话可写范围，尚未应用回原仓库，也没有推送或部署。`node_modules` 的本机链接只用于离线验证，不属于交付源码；正式环境按 package.json 安装依赖。
