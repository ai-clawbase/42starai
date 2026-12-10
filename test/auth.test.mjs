import { test } from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { createPlatform } from '@clawlego/platform';
const bundle = await build({ entryPoints: ['src/worker.ts'], bundle: true, write: false, format: 'esm', platform: 'browser' });
const { createSite } = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString('base64')}`);
const env = { AUTH_ENABLED:'true', CLAWLEGO_TENANT:'clawlego', ASSETS: { fetch: async () => new Response('static') } };
const calls = [];
let reply;
const site = createSite(config => createPlatform({ tenant:config.CLAWLEGO_TENANT, fetch:async (url, init) => {
  calls.push({url,init}); return Response.json(reply.body, { status:reply.status || 200 });
} }));
function request(path, body, options = {}) {
  return new Request(`https://42star.ai${path}`, { method:body === undefined?'GET':'POST',
    headers: { origin:'https://42star.ai', 'content-type':'application/json', ...options.headers },
    ...(body === undefined?{}:{body:JSON.stringify(body)}), ...options });
}
test('disabled site rejects account operations without calling the platform', async () => {
  const n=calls.length;
  assert.equal((await site.fetch(request('/api/auth/code',{email:'a@example.com'}),{...env,AUTH_ENABLED:'false'})).status,403);
  assert.equal(calls.length,n);
});
test('a cross-origin request cannot send email', async () => {
  const n=calls.length;
  const r=await site.fetch(request('/api/auth/code',{email:'a@example.com'},{headers:{origin:'https://evil.example','content-type':'application/json'}}),env);
  assert.equal(r.status,403); assert.equal(calls.length,n);
});
test('the backend fixes identity to the product tenant, ignoring browser tenant input',async()=>{
  reply={body:{ok:true}};
  assert.equal((await site.fetch(request('/api/auth/code',{email:'a@example.com',tenant:'evil'}),env)).status,200);
  const body=JSON.parse(calls.at(-1).init.body);
  assert.equal(body.app_slug,'clawlego'); assert.equal(body.purpose,'passwordless');
});
test('a token response for another tenant never creates a website session',async()=>{
  reply={body:{ok:true,app_slug:'another-app',access_token:'other.jwt.token',expires_at:Date.now()/1000+3600,user:{id:'other',email:'a@example.com'}}};
  const r=await site.fetch(request('/api/auth/verify',{email:'a@example.com',code:'123456'}),env);
  assert.equal(r.status,503); assert.equal(r.headers.has('set-cookie'),false);
});
test('a valid login keeps the JWT only in a Secure HttpOnly host cookie',async()=>{
  reply={body:{ok:true,app_slug:'clawlego',access_token:'private.jwt.token',expires_at:Math.floor(Date.now()/1000)+3600,created:true,user:{id:'one',email:'a@example.com'}}};
  const r=await site.fetch(request('/api/auth/verify',{email:'a@example.com',code:'123456'}),env);
  assert.equal(r.status,200); assert.match(r.headers.get('set-cookie'),/__Host-42star_session=.*; Path=\/; Secure; HttpOnly; SameSite=Lax/);
  const body=await r.text(); assert.ok(!body.includes('private.jwt.token')); assert.equal(r.headers.get('cache-control'),'no-store');
});
test('a foreign-tenant session cannot read account details',async()=>{
  reply={body:{id:'other',app_slug:'other-app',email:'a@example.com'}};
  assert.equal((await site.fetch(request('/api/auth/me',undefined,{headers:{cookie:'__Host-42star_session=foreign.jwt.token'}}),env)).status,401);
});
test('registration policy errors survive the website boundary',async()=>{
  reply={status:403,body:{ok:false,error:'invite_required'}};
  const r=await site.fetch(request('/api/auth/verify',{email:'a@example.com',code:'123456'}),env);
  assert.equal(r.status,403); assert.equal((await r.json()).error,'invite_required');
});
test('oversized, invalid and wrong-method requests are rejected before platform calls',async()=>{
  const n=calls.length;
  assert.equal((await site.fetch(request('/api/auth/code',{email:'invalid'}),env)).status,400);
  assert.equal((await site.fetch(request('/api/auth/code',{email:'a@example.com',padding:'x'.repeat(5000)}),env)).status,413);
  assert.equal((await site.fetch(request('/api/auth/code'),env)).status,405);
  assert.equal(calls.length,n);
});
test('logout expires the cookie even when account login is disabled',async()=>{
  const r=await site.fetch(request('/api/auth/logout',{}),{...env,AUTH_ENABLED:'false'});
  assert.equal(r.status,200); assert.match(r.headers.get('set-cookie'),/Max-Age=0/);
});
test('static pages bypass identity services',async()=>{
  assert.equal(await (await site.fetch(request('/'),env)).text(),'static');
});
