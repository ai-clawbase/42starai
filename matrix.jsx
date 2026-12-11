// === Product matrix — categorized grid ===

function Matrix() {
  const { t, lang } = React.useContext(window.LangContext);
  const products = window.PRODUCTS;
  const planes = window.PLANES;
  const groups = Object.keys(window.PLANES);
  const planeLabels = window.PLANE_LABELS[lang] || window.PLANE_LABELS["en"];
  return (
    <section className="matrix" id="matrix">
      <window.SectionHead idx="05" label={t("s5_label")} caption={t("s5_caption")} />
      <div className="mx-list">
        {groups.map(g => {
          const list = products.filter(p => p.plane === g);
          return (
            <div className="mx-group" key={g}>
              <div className="mx-group-head">
                <div className="mono upper" style={{fontSize: 11, color: planes[g].hue}}>{t("mx_plane")} · {planes[g].code}</div>
                <div className="serif mx-group-title">{planeLabels[g]}</div>
                <div className="mono mute" style={{fontSize: 12}}>{list.length} {t("mx_products")}</div>
              </div>
              <div className="mx-cards">
                {list.map(p => <ProductCard key={p.id} p={p} plane={planes[p.plane]} lang={lang} />)}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function ProductCard({ p, plane, lang }) {
  const tp = (k) => (window.TP[p.id] && window.TP[p.id][lang] && window.TP[p.id][lang][k]) || "";
  return (
    <a
      id={p.id}
      className="pcard"
      href={p.href}
      target={p.external ? "_blank" : undefined}
      rel={p.external ? "noopener noreferrer" : undefined}
    >
      <div className="pcard-top">
        <span className="mono dim" style={{fontSize: 11}}>{p.code}</span>
        <span className="mono upper" style={{fontSize: 10, color: plane.hue}}>{plane.code}</span>
      </div>
      <div className="pcard-icon" aria-hidden><FormGlyph form={p.form} /></div>
      <div className="pcard-name serif">{p.name}</div>
      <div className="pcard-tag mono dim">{tp("tag")}</div>
      <p className="pcard-pitch">{tp("pitch")}</p>
      <div className="pcard-foot">
        <span className="mono mute" style={{fontSize: 11}}>{tp("stat")}</span>
        <span className="pcard-arrow mono">→</span>
      </div>
    </a>
  );
}

function FormGlyph({ form }) {
  const c = { fill: "none", stroke: "currentColor", strokeWidth: 1.2, strokeLinecap: "round", strokeLinejoin: "round" };
  if (form === "mobile") return (<svg viewBox="0 0 48 48" width="40" height="40"><rect x="14" y="6" width="20" height="36" rx="3" {...c}/><line x1="20" y1="38" x2="28" y2="38" {...c}/><line x1="14" y1="12" x2="34" y2="12" {...c} opacity="0.4"/></svg>);
  if (form === "desktop") return (<svg viewBox="0 0 48 48" width="40" height="40"><rect x="4" y="10" width="40" height="26" rx="2" {...c}/><line x1="18" y1="42" x2="30" y2="42" {...c}/><line x1="24" y1="36" x2="24" y2="42" {...c}/><circle cx="24" cy="23" r="3" {...c}/></svg>);
  return null;
}

window.Matrix = Matrix;
