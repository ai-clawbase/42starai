// === Why 42? — verified facts behind the name ===

function Why42() {
  const { lang } = React.useContext(window.LangContext);
  const FACTS = {
    "en": [
      { code: "COMPUTING · ASCII 42", title: "The wildcard asterisk (*)", body: "In ASCII, decimal 42 is the asterisk '*' — the universal wildcard meaning 'match anything' across shells, filesystems, and code." },
      { code: "OPTICS · 42°",         title: "The angle of a rainbow",    body: "Sunlight refracts and reflects inside a water droplet to emerge at roughly 42° relative to the incoming rays — creating the primary rainbow arc." },
      { code: "CHEMISTRY · Mo",       title: "Element no. 42 — Molybdenum", body: "Atomic number 42 is molybdenum: strong, heat-resistant, and essential in both high-strength alloys and biological enzymes." },
      { code: "MATH · 42",            title: "Sum of three cubes",         body: "42 = (-80538738812075974)³ + 80435758145817515³ + 12602123297335631³ — the last number under 100 solved in 2019." },
      { code: "BIOLOGY · 42°C",       title: "Thermal ceiling",            body: "Around 42°C (107.6°F), critical human proteins begin to denature — a sharp physical boundary for life." },
      { code: "CULTURE · 1979",       title: "The ultimate answer",        body: "Douglas Adams made 42 the playful answer to life, the universe, and everything — a reminder that asking better questions matters most." },
    ],
    "zh-CN": [
      { code: "COMPUTING · ASCII 42", title: "通配符星号（*）",         body: "在 ASCII 编码中，十进制 42 正是星号 '*' —— 在命令行、文件系统与代码世界里代表“匹配一切”的通用通配符。" },
      { code: "OPTICS · 42°",         title: "彩虹的折射角",            body: "阳光在水滴内部发生折射与反射后，以约 42° 的出射角形成主虹弧光。" },
      { code: "CHEMISTRY · Mo",       title: "第 42 号元素 · 钼",       body: "元素周期表第 42 号位是钼（Mo），兼具高强度与耐高温特性，广泛用于合金制造与生物酶催化。" },
      { code: "MATH · 42",            title: "三立方数之和",            body: "42 = (-80538738812075974)³ + 80435758145817515³ + 12602123297335631³，是 100 以内最后一个在 2019 年被解出的数论难题。" },
      { code: "BIOLOGY · 42°C",       title: "生命的热力学边界",        body: "约 42°C 是人体关键蛋白质开始变性的临界温度，是生命系统的物理上限之一。" },
      { code: "CULTURE · 1979",       title: "终极答案的隐喻",          body: "道格拉斯·亚当斯在《银河系漫游指南》中把 42 写成了终极答案——提醒我们真正重要的是提出更好的问题。" },
    ],
    "zh-TW": [
      { code: "COMPUTING · ASCII 42", title: "萬用字元星號（*）",       body: "在 ASCII 編碼中，十進位 42 正是星號 '*' —— 在命令列、檔案系統與程式世界裡代表「匹配一切」的通用萬用字元。" },
      { code: "OPTICS · 42°",         title: "彩虹的折射角",            body: "陽光在水滴內部發生折射與反射後，以約 42° 的出射角形成主虹弧光。" },
      { code: "CHEMISTRY · Mo",       title: "第 42 號元素 · 鉬",       body: "元素週期表第 42 號位是鉬（Mo），兼具高強度與耐高溫特性，廣泛用於合金製造與生物酶催化。" },
      { code: "MATH · 42",            title: "三立方數之和",            body: "42 = (-80538738812075974)³ + 80435758145817515³ + 12602123297335631³，是 100 以內最後一個在 2019 年被解出的數論難題。" },
      { code: "BIOLOGY · 42°C",       title: "生命的熱力學邊界",        body: "約 42°C 是人體關鍵蛋白質開始變性的臨界溫度，是生命系統的物理上限之一。" },
      { code: "CULTURE · 1979",       title: "終極答案的隱喻",          body: "道格拉斯·亞當斯在《銀河便車指南》中把 42 寫成了終極答案——提醒我們真正重要的是提出更好的問題。" },
    ],
  };
  const facts = FACTS[lang] || FACTS["en"];
  const HEAD = {
    "en":    { label: "WHY 42", caption: "Why we named the company 42Star.", lead: "In computing, 42 is ASCII '*' — the wildcard that stands for whatever you need next. That is the spirit behind our personal agent software." },
    "zh-CN": { label: "为什么是 42", caption: "42Star 名字背后的由来。", lead: "在计算机世界里，ASCII 42 是星号 '*' —— 代表按需适配一切的通配符，这也是我们打造个人 Agent 软件的出发点。" },
    "zh-TW": { label: "為什麼是 42", caption: "42Star 名字背後的由來。", lead: "在電腦世界裡，ASCII 42 是星號 '*' —— 代表依需適配一切的萬用字元，這也是我們打造個人 Agent 軟體的出發點。" },
  }[lang] || { label: "WHY 42", caption: "Why we named the company 42Star.", lead: "" };

  return (
    <section className="why42" id="why42">
      <window.SectionHead idx="06" label={HEAD.label} caption={HEAD.caption} />
      <p className="why-lead">{HEAD.lead}</p>
      <div className="why-grid">
        {facts.map((f, i) => (
          <article key={i} className="why-card">
            <div className="why-num serif">{String(i + 1).padStart(2, "0")}</div>
            <div className="why-code mono">{f.code}</div>
            <h4 className="why-title serif">{f.title}</h4>
            <p className="why-body">{f.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

window.Why42 = Why42;
