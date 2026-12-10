// Pages Function：/api/auth/* —— 官网注册登录，共用 ClawLego / Lumi 账号（中台 clawlego 租户）。
import { createSite } from '../../../src/auth';

const site = createSite();
export const onRequest: PagesFunction = (ctx) => site.fetch(ctx.request, ctx.env as never);
