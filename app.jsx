// === App shell + manifesto + plans + download + footer + lang provider ===

function Manifesto() {
  const { t } = React.useContext(window.LangContext);
  const items = t("man");
  return (
    <section className="manifesto" id="manifesto">
      <window.SectionHead idx="07" label={t("s6_label")} caption={t("s6_caption")} />
      <div className="man-grid">
        <div className="man-art">
          <svg viewBox="0 0 200 200">
            <defs>
              <radialGradient id="mg" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="var(--cyan)" stopOpacity="0.9"/>
                <stop offset="60%" stopColor="var(--cyan)" stopOpacity="0.05"/>
                <stop offset="100%" stopColor="var(--cyan)" stopOpacity="0"/>
              </radialGradient>
            </defs>
            <circle cx="100" cy="100" r="80" fill="url(#mg)"/>
            <circle cx="100" cy="100" r="60" fill="none" stroke="var(--cyan)" strokeWidth="0.5" opacity="0.4"/>
            <circle cx="100" cy="100" r="40" fill="none" stroke="var(--cyan)" strokeWidth="0.5" opacity="0.6"/>
            <circle cx="100" cy="100" r="22" fill="var(--bg-0)" stroke="var(--cyan)" strokeWidth="1"/>
            <text x="100" y="111" textAnchor="middle" fontFamily="Instrument Serif" fontStyle="italic" fontSize="36" fill="var(--cyan)">42</text>
            {Array.from({length: 24}).map((_, i) => {
              const a = (i / 24) * Math.PI * 2;
              const x1 = 100 + Math.cos(a) * 88, y1 = 100 + Math.sin(a) * 88;
              const x2 = 100 + Math.cos(a) * (i % 6 === 0 ? 80 : 84);
              const y2 = 100 + Math.sin(a) * (i % 6 === 0 ? 80 : 84);
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--fg-dim)" strokeWidth={i % 6 === 0 ? 1 : 0.4}/>;
            })}
          </svg>
        </div>
        <ol className="man-list">
          {items.map(([title, body], i) => (
            <li key={i}><span className="mono cyan">{String(i + 1).padStart(3, "0")} ·</span> <strong>{title}</strong>
              <p className="dim">{body}</p></li>
          ))}
        </ol>
      </div>

      <div className="man-pullquote serif">
        {t("pull")}
        <div className="mono dim" style={{fontSize: 11, marginTop: 16, letterSpacing: "0.18em"}}>{t("pull_sig")}</div>
      </div>
    </section>
  );
}

function Plans() {
  const { t } = React.useContext(window.LangContext);
  const plans = t("plans");
  const company = window.COMPANY;
  return (
    <section className="plans" id="plans">
      <window.SectionHead idx="08" label={t("s7_label")} caption={t("s7_caption")} />
      <p className="plans-intro">{t("plans_intro")}</p>
      <div className="plan-grid">
        {plans.map((p) => {
          const feature = p.id === "cyberself";
          return (
            <div key={p.id} className={"plan-card" + (feature ? " is-feature" : "")}>
              {p.badge && <div className="plan-badge">{p.badge}</div>}
              <div className="plan-code">{p.code}</div>
              <div className="plan-name">{p.name}</div>
              <div className="plan-price">
                <span className="plan-amount">{p.price}</span>
                <span className="plan-period">{p.period}</span>
              </div>
              <div className="plan-tagline">{p.tagline}</div>
              <ul className="plan-feats">
                {p.features.map((f, i) => <li key={i}><span>✦</span>{f}</li>)}
              </ul>
              {p.mailto ? (
                <a className={"plan-cta" + (feature ? " is-primary" : "")} href={`mailto:${company.email}?subject=42Star%20Team%20Plan%20Inquiry`}>{p.cta}</a>
              ) : (
                <a className={"plan-cta" + (feature ? " is-primary" : "")} href="#account" onClick={(e) => { e.preventDefault(); window.openAuth(); }}>{p.cta}</a>
              )}
              {p.note && <div className="plan-note">{p.note}</div>}
            </div>
          );
        })}
      </div>
      <div className="plan-ent">
        <div>
          <div className="plan-ent-t">{t("plans_ent_t")}</div>
          <p className="plan-ent-p">{t("plans_ent_p")}</p>
        </div>
        <a className="plan-cta" href={`mailto:${company.email}?subject=42Star%20Enterprise%20Inquiry`}>{t("plans_ent_b")}</a>
      </div>
      <div className="plan-billnote">
        {t("plans_note_pre")}<a href="/refund/">{t("foot_refund")}</a>{t("plans_note_mid")}<a href="/terms/">{t("foot_terms")}</a>{t("plans_note_post")}
      </div>
    </section>
  );
}

function Download() {
  const { t } = React.useContext(window.LangContext);
  const items = t("dl");
  return (
    <section className="download" id="download">
      <window.SectionHead idx="09" label={t("s8_label")} caption={t("s8_caption")} />
      <p className="dl-intro">{t("dl_intro")}</p>
      <div className="dl-grid">
        {items.map((d, i) => (
          <div key={i} className="dl-card">
            <div className="dl-os">
              <span className="dl-kind">{d.kind}</span>
              <span className="dl-os-name">{d.os}</span>
            </div>
            <div className="dl-meta">{d.meta}</div>
            <div className="dl-foot">
              <span className="dl-ver">{d.ver}</span>
              <a
                className={"dl-btn" + (i === 0 ? " is-primary" : "")}
                href={d.href || "#account"}
                target={d.external ? "_blank" : undefined}
                rel={d.external ? "noopener noreferrer" : undefined}
                onClick={d.auth ? (e) => { e.preventDefault(); window.openAuth(); } : undefined}
              >{d.cta} →</a>
            </div>
          </div>
        ))}
      </div>
      <div className="dl-note">
        {t("dl_note_pre")}<a href="/terms/">{t("foot_terms")}</a>{t("dl_note_and")}<a href="/privacy/">{t("foot_privacy")}</a>{t("dl_note_mid")}<a href="/support/">{t("foot_support")}</a>{t("dl_note_post")}
      </div>
    </section>
  );
}

function CTABanner() {
  const { t } = React.useContext(window.LangContext);
  const ct = t("cta_t");
  return (
    <section className="ctab">
      <div className="ctab-inner">
        <div>
          <div className="mono upper cyan" style={{fontSize: 11}}>{t("cta_kicker")}</div>
          <h3 className="serif" style={{fontSize: "clamp(36px, 5vw, 56px)", margin: "12px 0"}}>
            {ct[0]}<span className="dim">{ct[1]}</span>{ct[2]}
          </h3>
          <p className="dim" style={{maxWidth: 540}}>{t("cta_p")}</p>
        </div>
        <div className="ctab-right">
          <button className="cta" onClick={() => window.openAuth()}>{t("cta_b1")}</button>
          <a className="cta ghost" href="#download" style={{textDecoration:"none"}}>{t("cta_b2")}</a>
          <div className="mono mute" style={{fontSize: 11, marginTop: 12}}>{t("cta_note")}</div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const { t } = React.useContext(window.LangContext);
  const products = window.PRODUCTS;
  const company = window.COMPANY;
  return (
    <footer className="footer">
      <div className="foot-grid">
        <div className="foot-brand">
          <div className="brand">
            <span className="brand-mark">
              <svg viewBox="0 0 24 24" width="22" height="22">
                <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.4"/>
                <circle cx="12" cy="12" r="2" fill="currentColor"/>
                <path d="M12 2 L12 6 M12 18 L12 22 M2 12 L6 12 M18 12 L22 12" stroke="currentColor" strokeWidth="1" opacity="0.6"/>
              </svg>
            </span>
            <span className="brand-text"><span className="brand-num">42</span>Star</span>
          </div>
          <p className="dim" style={{maxWidth: 320, marginTop: 18}}>{t("foot_p")}</p>
          <div className="foot-entity mono">
            <div><strong>{company.legalName}</strong></div>
            <div>{company.address}</div>
            <div><a href={`mailto:${company.email}`}>{company.email}</a></div>
          </div>
        </div>

        <div className="foot-col">
          <div className="mono upper cyan" style={{fontSize: 10}}>{t("foot_products")}</div>
          <ul>
            {products.map(p => (
              <li key={p.id}><a href={`#${p.id}`}>{p.name} <span className="mute mono" style={{fontSize: 11}}>{p.code}</span></a></li>
            ))}
            <li><a href="#plans">{t("nav_plans")}</a></li>
            <li><a href="#download">{t("nav_download")}</a></li>
          </ul>
        </div>

        <div className="foot-col">
          <div className="mono upper amber" style={{fontSize: 10}}>{t("foot_company")}</div>
          <ul>
            <li><a href="#vision">{t("nav_vision")}</a></li>
            <li><a href="#embodied">{t("nav_embodied")}</a></li>
            <li><a href="#manifesto">{t("nav_manifesto")}</a></li>
            <li><a href="/support/">{t("foot_support")}</a></li>
          </ul>
        </div>

        <div className="foot-col">
          <div className="mono upper" style={{fontSize: 10, color: "var(--violet)"}}>{t("foot_legal")}</div>
          <ul>
            <li><a href="/privacy/">{t("foot_privacy")}</a></li>
            <li><a href="/terms/">{t("foot_terms")}</a></li>
            <li><a href="/refund/">{t("foot_refund")}</a></li>
          </ul>
        </div>
      </div>

      <hr className="hairline" style={{margin: "48px 0 24px"}}/>
      <div className="foot-bot mono dim">
        <span>© {company.copyrightYear} {company.legalName} All rights reserved.</span>
        <span>{company.jurisdiction}</span>
        <span className="foot-legal-links">
          <a href="/privacy/">{t("foot_privacy")}</a>
          <span className="mute">·</span>
          <a href="/terms/">{t("foot_terms")}</a>
          <span className="mute">·</span>
          <a href="/refund/">{t("foot_refund")}</a>
          <span className="mute">·</span>
          <a href="/support/">{t("foot_support")}</a>
        </span>
      </div>
    </footer>
  );
}

function App() {
  const [lang, setLangState] = React.useState(() => {
    try {
      const saved = localStorage.getItem("42star.lang");
      if (saved && window.T[saved]) return saved;
    } catch (e) {}
    return "en";
  });
  React.useEffect(() => {
    window.__LANG__ = lang;
    document.documentElement.lang = lang;
    try { localStorage.setItem("42star.lang", lang); } catch (e) {}
  }, [lang]);
  React.useEffect(() => {
    const hash = window.location.hash;
    if (hash && hash.length > 1) {
      const target = document.getElementById(hash.slice(1));
      if (target) target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);
  window.__LANG__ = lang;
  const setLang = (v) => setLangState(v);
  const t = (k) => { const d = window.T[lang] || window.T["en"]; return d[k] !== undefined ? d[k] : k; };
  const ctx = { lang, setLang, t };
  return (
    <window.LangContext.Provider value={ctx}>
      <div className="ambient"></div>
      <window.Starfield />
      <main>
        <window.TopNav />
        <window.Hero />
        <window.VisionSection />
        <window.Embodied />
        <window.Constellation />
        <window.Matrix />
        <window.Why42 />
        <Manifesto />
        <Plans />
        <Download />
        <CTABanner />
        <Footer />
      </main>
      <window.AuthDialog />
    </window.LangContext.Provider>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
