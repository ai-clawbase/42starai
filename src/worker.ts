import { platformFromEnv, type Platform } from '@clawlego/platform';

type SiteEnv = Record<string, unknown> & {
  ASSETS: { fetch(request: Request): Promise<Response> };
};
const COOKIE = '__Host-42star_session';
const EMAIL = /^[^\s@<>;,]+@[^\s@<>;,]+\.[^\s@<>;,]+$/;
const JSON_LIMIT = 4096;

class RequestError extends Error {
  constructor(readonly status: number, readonly code: string) { super(code); }
}
function json(body: object, status = 200, headers: HeadersInit = {}) {
  return Response.json(body, { status, headers: {
    'cache-control': 'no-store', 'x-content-type-options': 'nosniff',
    'referrer-policy': 'no-referrer', ...headers,
  } });
}
function failure(status: number, error: string) {
  return json({ ok: false, error, message: error }, status);
}
async function readBody(request: Request): Promise<Record<string, unknown>> {
  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) {
    throw new RequestError(415, 'json_required');
  }
  if (Number(request.headers.get('content-length')) > JSON_LIMIT) throw new RequestError(413, 'too_large');
  const reader = request.body?.getReader();
  if (!reader) throw new RequestError(400, 'invalid_request');
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > JSON_LIMIT) {
        await reader.cancel();
        throw new RequestError(413, 'too_large');
      }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
  let body: unknown;
  try { body = JSON.parse(new TextDecoder().decode(bytes)); }
  catch { throw new RequestError(400, 'invalid_request'); }
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new RequestError(400, 'invalid_request');
  return body as Record<string, unknown>;
}
function session(request: Request) {
  return request.headers.get('cookie')?.split(';').map(s => s.trim())
    .find(s => s.startsWith(`${COOKIE}=`))?.slice(COOKIE.length + 1);
}
function cookie(token: string, age: number) {
  return `${COOKIE}=${token}; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=${age}`;
}
const statusFor = (error: string) => error === 'rate_limited' ? 429
  : error === 'unavailable' ? 503
  : ['registration_closed', 'invite_required', 'invite_invalid'].includes(error) ? 403 : 400;

// Factory permits fetch-level tests with the real SDK and a fake upstream.
export function createSite(platform: (env: SiteEnv) => Platform = env => platformFromEnv(env)) {
  return {
    async fetch(request: Request, env: SiteEnv): Promise<Response> {
      const path = new URL(request.url).pathname;
      if (!path.startsWith('/api/')) return env.ASSETS.fetch(request);
      try {
        const known = ['/api/auth/code', '/api/auth/verify', '/api/auth/logout', '/api/auth/me'];
        if (!known.includes(path)) return failure(404, 'not_found');
        const method = path === '/api/auth/me' ? 'GET' : 'POST';
        if (request.method !== method) return failure(405, 'method_not_allowed');
        if (method === 'POST' && request.headers.get('origin') !== new URL(request.url).origin) {
          return failure(403, 'invalid_origin');
        }
        if (path === '/api/auth/logout') return json({ ok: true }, 200, { 'set-cookie': cookie('', 0) });
        if (env.AUTH_ENABLED !== 'true') return failure(403, 'auth_disabled');
        // The public website shares the existing product user pool. Never accept a tenant from the browser.
        if (env.CLAWLEGO_TENANT !== 'clawlego') return failure(503, 'identity_misconfigured');
        const p = platform(env);
        if (path === '/api/auth/me') {
          const user = await p.auth.user(session(request));
          return user ? json({ ok: true, user }) : failure(401, 'unauthorized');
        }
        const body = await readBody(request);
        const email = typeof body.email === 'string' ? body.email.trim() : '';
        if (email.length > 254 || !EMAIL.test(email)) return failure(400, 'invalid_email');
        if (path === '/api/auth/code') {
          const result = await p.auth.sendCode(email);
          return result.ok ? json({ ok: true }) : failure(statusFor(result.error), result.error);
        }
        const code = typeof body.code === 'string' ? body.code.trim() : '';
        if (!/^\d{6}$/.test(code)) return failure(400, 'otp_invalid');
        const inviteCode = typeof body.inviteCode === 'string' ? body.inviteCode.trim().slice(0, 128) : undefined;
        const result = await p.auth.verifyCode(email, code, { inviteCode });
        if (!result.ok) return failure(statusFor(result.error), result.error);
        // Keep the platform JWT in a host-only HttpOnly cookie; no bearer token in HTML, JSON or localStorage.
        const age = Math.min(7 * 86400, Math.floor(result.expiresAt - Date.now() / 1000));
        if (age <= 0 || !/^[A-Za-z0-9_.-]{1,4096}$/.test(result.token)) return failure(503, 'invalid_response');
        return json({ ok: true, user: result.user, created: result.created }, 200, {
          'set-cookie': cookie(result.token, age),
        });
      } catch (error) {
        if (error instanceof RequestError) return failure(error.status, error.code);
        // Upstream errors can contain credentials / PII. Return only a stable public error.
        return failure(503, 'unavailable');
      }
    },
  };
}
export default createSite();
