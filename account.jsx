// === Account — shared ClawLego / Lumi account (Pages Functions /api/auth/*) ===

const authBus = { open: () => {}, user: null, listeners: new Set() };
window.openAuth = () => authBus.open();
function setAuthUser(u) { authBus.user = u; authBus.listeners.forEach(f => f(u)); }
function useAuthUser() {
  const [u, setU] = React.useState(authBus.user);
  React.useEffect(() => { authBus.listeners.add(setU); return () => authBus.listeners.delete(setU); }, []);
  return u;
}
async function authCall(path, body) {
  const r = await fetch(path, body === undefined ? { credentials: "same-origin" } : {
    method: "POST", credentials: "same-origin",
    headers: { "content-type": "application/json" }, body: JSON.stringify(body),
  });
  let data = {}; try { data = await r.json(); } catch (e) {}
  return data;
}
authCall("/api/auth/me").then(d => { if (d.ok) setAuthUser(d.user); }).catch(() => {});

function AccountButton() {
  const { t } = React.useContext(window.LangContext);
  const user = useAuthUser();
  return (
    <button className={"nav-account" + (user ? " is-in" : "")} onClick={() => window.openAuth()}>
      {user ? user.email : t("nav_signin")}
    </button>
  );
}

function AuthDialog() {
  const { t } = React.useContext(window.LangContext);
  const user = useAuthUser();
  const [open, setOpen] = React.useState(false);
  const [step, setStep] = React.useState("email");
  const [email, setEmail] = React.useState("");
  const [code, setCode] = React.useState("");
  const [invite, setInvite] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [msg, setMsg] = React.useState({ text: "", err: false });
  const firstField = React.useRef(null);
  authBus.open = () => { setMsg({ text: "", err: false }); setOpen(true); };

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    setTimeout(() => firstField.current && firstField.current.focus(), 0);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);
  if (!open) return null;

  const errText = (code) => (t("au_err")[code]) || t("au_err").unavailable;
  const run = async (fn) => { setBusy(true); try { await fn(); } catch (e) { setMsg({ text: errText("unavailable"), err: true }); } setBusy(false); };
  const send = (e) => { e && e.preventDefault(); run(async () => {
    const d = await authCall("/api/auth/code", { email: email.trim() });
    if (d.ok) { setStep("code"); setMsg({ text: t("au_sent"), err: false }); }
    else setMsg({ text: errText(d.error), err: true });
  }); };
  const verify = (e) => { e.preventDefault(); run(async () => {
    const d = await authCall("/api/auth/verify", { email: email.trim(), code: code.trim(), inviteCode: invite.trim() || undefined });
    if (d.ok) { setAuthUser(d.user); setCode(""); setInvite(""); setStep("email"); setMsg({ text: t("au_signed"), err: false }); }
    else setMsg({ text: errText(d.error), err: true });
  }); };
  const logout = () => run(async () => {
    await authCall("/api/auth/logout", {}); setAuthUser(null); setMsg({ text: "", err: false });
  });

  return (
    <div className="auth-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
      <div className="auth-box" role="dialog" aria-modal="true" aria-labelledby="auth-title">
        <button className="auth-x" aria-label={t("au_close")} onClick={() => setOpen(false)}>×</button>
        <h3 id="auth-title">{t("au_title")}</h3>
        {user ? (
          <div>
            <p className="auth-lede">{user.email}</p>
            <div className="auth-actions">
              <button className="cta ghost" disabled={busy} onClick={logout}>{t("au_logout")}</button>
            </div>
          </div>
        ) : step === "email" ? (
          <form onSubmit={send}>
            <p className="auth-lede">{t("au_lede")}</p>
            <label htmlFor="auth-email">{t("au_email")}</label>
            <input id="auth-email" ref={firstField} type="email" autoComplete="email" required maxLength={254}
                   value={email} onChange={(e) => setEmail(e.target.value)} />
            <div className="auth-actions">
              <button className="cta" type="submit" disabled={busy}>{busy ? t("au_busy") : t("au_send")}</button>
            </div>
          </form>
        ) : (
          <form onSubmit={verify}>
            <p className="auth-lede">{email}</p>
            <label htmlFor="auth-code">{t("au_code")}</label>
            <input id="auth-code" ref={firstField} inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required
                   value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} />
            <label htmlFor="auth-invite">{t("au_invite")}</label>
            <input id="auth-invite" maxLength={128} value={invite} onChange={(e) => setInvite(e.target.value)} />
            <div className="auth-actions">
              <button className="cta" type="submit" disabled={busy}>{busy ? t("au_busy") : t("au_verify")}</button>
              <button className="auth-link" type="button" disabled={busy} onClick={send}>{t("au_resend")}</button>
              <button className="auth-link" type="button" onClick={() => { setStep("email"); setMsg({ text: "", err: false }); }}>{t("au_change")}</button>
            </div>
          </form>
        )}
        <p className={"auth-msg" + (msg.err ? " is-err" : "")} role="status" aria-live="polite">{msg.text}</p>
        {!user && (
          <div className="auth-legal">
            <p style={{margin: "0 0 8px"}}>
              {t("au_need_invite")}{" "}
              <a href={`mailto:${window.COMPANY.email}?subject=42Star%20Early%20Access%20Request`}>{window.COMPANY.email}</a>
            </p>
            <p style={{margin: 0}}>
              {t("au_legal_pre")}<a href="/terms/">{t("foot_terms")}</a>{t("au_legal_and")}<a href="/privacy/">{t("foot_privacy")}</a>{t("au_legal_post")}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

window.AccountButton = AccountButton;
window.AuthDialog = AuthDialog;
