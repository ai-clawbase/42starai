(() => {
  'use strict';
  const dialog = document.querySelector('#auth-dialog');
  const form = document.querySelector('#auth-form');
  const email = document.querySelector('#email');
  const code = document.querySelector('#code');
  const status = document.querySelector('#auth-status');
  const account = document.querySelector('#account');
  const texts = JSON.parse(document.querySelector('#auth-texts').textContent);
  const send = document.querySelector('#send-code');
  let busy = false, remaining = 0;
  const say = (text) => { status.textContent = text; };
  async function api(path, body) {
    const response = await fetch(`/api/auth/${path}`, {
      method: body === undefined ? 'GET' : 'POST', credentials: 'same-origin',
      headers: body === undefined ? {} : { 'content-type':'application/json' },
      ...(body === undefined ? {} : { body:JSON.stringify(body) }),
    });
    const result = await response.json();
    if (!response.ok || !result.ok) throw new Error(result.error || 'unavailable');
    return result;
  }
  function showUser(user) {
    form.hidden = Boolean(user); account.hidden = !user;
    if (user) document.querySelector('#account-email').textContent = user.email;
    for (const button of document.querySelectorAll('[data-auth]')) {
      if (!button.dataset.original) button.dataset.original = button.textContent;
      button.textContent = user ? user.email : button.dataset.original;
    }
  }
  function syncBusy() {
    for (const element of form.querySelectorAll('button,input')) element.disabled = busy;
    document.querySelector('#logout').disabled = busy;
    send.disabled = busy || remaining > 0;
    send.textContent = remaining ? `${texts.send} (${remaining}s)` : texts.send;
  }
  async function run(action) {
    if (busy) return;
    busy = true; syncBusy(); say(texts.loading);
    try { await action(); }
    catch (error) { say(texts.errors[error.message] || texts.errors.unavailable); }
    finally { busy = false; syncBusy(); }
  }
  for (const button of document.querySelectorAll('[data-auth]')) button.addEventListener('click', () => {
    if (!dialog.open) dialog.showModal();
    (form.hidden ? document.querySelector('#logout') : email).focus();
  });
  document.querySelector('#auth-close').addEventListener('click', () => dialog.close());
  document.querySelector('#language').addEventListener('change', e => { location.href = e.target.value; });
  send.addEventListener('click', () => {
    if (!email.reportValidity() || remaining) return;
    void run(async () => {
      await api('code', { email:email.value }); say(texts.sent); code.focus(); remaining = 60;
      const timer = setInterval(() => { remaining--; syncBusy(); if (!remaining) clearInterval(timer); }, 1000);
    });
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    void run(async () => {
      const result = await api('verify', { email:email.value, code:code.value, inviteCode:document.querySelector('#invite').value });
      code.value = ''; showUser(result.user); say(texts.signed);
    });
  });
  document.querySelector('#logout').addEventListener('click', () => void run(async () => {
    await api('logout', {}); showUser(null); say(''); email.focus();
  }));
  void api('me').then(result => showUser(result.user)).catch(() => {});
})();
