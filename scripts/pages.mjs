// Static HTML templates for 42star.ai (42Star AI, Inc.)
// Pure HTML + CSS, zero client-side JS required for legal/support pages or crawler reads.

export const SITE = {
  brand: '42Star AI',
  domain: 'https://42star.ai',
  legalName: '42Star AI, Inc.',
  jurisdiction: 'Delaware Corporation · United States',
  address: '131 Continental Dr, Suite 305, Newark, DE 19713, United States',
  streetAddress: '131 Continental Dr, Suite 305',
  city: 'Newark',
  region: 'DE',
  postalCode: '19713',
  country: 'US',
  email: 'support@42star.ai',
  effectiveDate: 'June 25, 2026',
  effectiveDateIso: '2026-06-25',
  publishedDateIso: '2026-12-11',
  copyrightYear: '2026',
};

const FAVICON = `data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22><circle cx=%2212%22 cy=%2212%22 r=%2210%22 fill=%22none%22 stroke=%22white%22 stroke-width=%221%22 opacity=%220.4%22 /><circle cx=%2212%22 cy=%2212%22 r=%222%22 fill=%22white%22 /><path d=%22M12 2 L12 6 M12 18 L12 22 M2 12 L6 12 M18 12 L22 12%22 stroke=%22white%22 stroke-width=%221%22 opacity=%220.6%22 /></svg>`;

const FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&amp;family=Space+Grotesk:wght@300;400;500;600;700&amp;family=JetBrains+Mono:wght@300;400;500;600&amp;display=swap" rel="stylesheet" />`;

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

const HOME_JSONLD = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE.domain}/#website`,
      name: SITE.brand,
      alternateName: '42Star.ai',
      url: `${SITE.domain}/`,
      publisher: { '@id': `${SITE.domain}/#organization` },
    },
    {
      '@type': 'Organization',
      '@id': `${SITE.domain}/#organization`,
      name: SITE.legalName,
      alternateName: '42Star.ai',
      url: `${SITE.domain}/`,
      email: SITE.email,
      foundingDate: SITE.effectiveDateIso,
      description: '42Star AI, Inc. builds local-first Personal AI Agents — ClawLego for macOS and Lumi for iOS — unified under one account.',
      address: {
        '@type': 'PostalAddress',
        streetAddress: SITE.streetAddress,
        addressLocality: SITE.city,
        addressRegion: SITE.region,
        postalCode: SITE.postalCode,
        addressCountry: SITE.country,
      },
      contactPoint: [
        {
          '@type': 'ContactPoint',
          contactType: 'customer support',
          email: SITE.email,
          url: `${SITE.domain}/support/`,
          availableLanguage: ['English', 'Chinese'],
        },
      ],
    },
  ],
}, null, 2);

const SUPPORT_JSONLD = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: `Support & Contact — ${SITE.legalName}`,
  url: `${SITE.domain}/support/`,
  mainEntity: {
    '@type': 'Organization',
    name: SITE.legalName,
    url: `${SITE.domain}/`,
    email: SITE.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.streetAddress,
      addressLocality: SITE.city,
      addressRegion: SITE.region,
      postalCode: SITE.postalCode,
      addressCountry: SITE.country,
    },
  },
}, null, 2);

export function renderHomeHtml({ assetVersion }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>42Star AI — Personal AI Agents (ClawLego &amp; Lumi)</title>
<meta name="description" content="42Star AI, Inc. builds local-first Personal AI Agents — ClawLego for macOS and Lumi for iOS — unified under one account." />
<link rel="canonical" href="${SITE.domain}/" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="${SITE.legalName}" />
<meta property="og:title" content="42Star AI — Personal AI Agents (ClawLego &amp; Lumi)" />
<meta property="og:description" content="Local-first Personal AI Agents for desktop (ClawLego) and mobile (Lumi), built by 42Star AI, Inc." />
<meta property="og:url" content="${SITE.domain}/" />
<meta name="twitter:card" content="summary" />
<meta name="twitter:title" content="42Star AI — Personal AI Agents" />
<meta name="twitter:description" content="ClawLego for macOS and Lumi for iOS — unified under one 42Star account." />
<link rel="icon" href="${FAVICON}" />
${FONTS}
<link rel="stylesheet" href="/assets/styles.css?v=${assetVersion}" />
<script type="application/ld+json">${HOME_JSONLD}</script>
</head>
<body>
  <div id="root">
    <div class="ssr-fallback">
      <header>
        <p class="mono upper cyan" style="font-size:11px;">${SITE.legalName} · PERSONAL AI AGENTS</p>
        <h1>42Star AI — Personal AI Agents for Desktop &amp; Mobile</h1>
        <p>${SITE.legalName} builds local-first Personal AI Agents: <strong>ClawLego</strong> for macOS (desktop &amp; portable USB) and <strong>Lumi</strong> for iPhone (iOS, coming soon to the App Store), unified under a single 42Star account.</p>
      </header>
      <main>
        <section style="padding:24px 0;">
          <h2>Products</h2>
          <ul>
            <li><strong>ClawLego (macOS &amp; Portable USB)</strong> — Local-first personal agent workbench for Mac. Your workspaces, memory, and files remain on your own device. <a href="https://clawlego.com/#download">Download ClawLego</a>.</li>
            <li><strong>Lumi (iOS)</strong> — Your personal AI companion on iPhone. Capture notes, converse, and hand off tasks using the same 42Star account. Coming soon to the Apple App Store.</li>
          </ul>
        </section>
        <section style="padding:24px 0;">
          <h2>Pricing (USD)</h2>
          <ul>
            <li><strong>Explorer (Free)</strong> — $0 / month. 1 ClawLego local workspace, local file storage, BYO model keys, starter cloud allowance.</li>
            <li><strong>Cyber-Self (Pro)</strong> — $19.90 / month. Unlimited local workspaces, ClawLego desktop + Lumi iOS app (upon App Store launch), unified account sync, expanded cloud allowance, priority support.</li>
            <li><strong>Constellation (Team)</strong> — $500 / month (includes up to 20 team seats). Everything in Pro plus shared workspaces, admin controls, and dedicated support.</li>
            <li><strong>Enterprise</strong> — Custom deployment, security review, and SLA. Contact <a href="mailto:${SITE.email}">${SITE.email}</a>.</li>
          </ul>
        </section>
        <section style="padding:24px 0;">
          <h2>Legal &amp; Support</h2>
          <ul>
            <li><a href="/privacy/">Privacy Policy</a></li>
            <li><a href="/terms/">Terms of Service</a></li>
            <li><a href="/refund/">Refund &amp; Cancellation Policy</a></li>
            <li><a href="/support/">Support &amp; Contact</a></li>
          </ul>
        </section>
      </main>
      <footer>
        <div><strong>${SITE.legalName}</strong> (${SITE.jurisdiction})</div>
        <div>${SITE.address}</div>
        <div>Email: <a href="mailto:${SITE.email}">${SITE.email}</a></div>
        <div style="margin-top:8px;">© ${SITE.copyrightYear} ${SITE.legalName} All rights reserved.</div>
      </footer>
    </div>
  </div>
  <script defer src="https://unpkg.com/react@18.3.1/umd/react.production.min.js" integrity="sha384-DGyLxAyjq0f9SPpVevD6IgztCFlnMF6oW/XQGmfe+IsZ8TqEiDrcHkMLKI6fiB/Z" crossorigin="anonymous"></script>
  <script defer src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js" integrity="sha384-gTGxhz21lVGYNMcdJOyq01Edg0jhn/c22nsx0kyqP0TxaV5WVdsSH1fSDUf5YJj1" crossorigin="anonymous"></script>
  <script defer src="/assets/app.js?v=${assetVersion}"></script>
</body>
</html>
`;
}

const LEGAL_CSS = `
.legal-shell { position: relative; z-index: 2; max-width: 920px; margin: 0 auto; padding: 56px 24px 80px; }
.legal-kicker { font-family: var(--f-mono); font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--cyan); margin-bottom: 12px; }
.legal-title { font-family: var(--f-display); font-style: italic; font-weight: 400; font-size: clamp(38px, 5vw, 58px); line-height: 1.05; margin: 0 0 14px; color: var(--fg); }
.legal-meta { font-family: var(--f-mono); font-size: 12px; color: var(--fg-mute); margin: 0 0 36px; padding-bottom: 24px; border-bottom: 1px solid var(--line-strong); display: flex; flex-wrap: wrap; gap: 12px 24px; }
.legal-body h2 { font-family: var(--f-display); font-style: italic; font-weight: 400; font-size: 28px; color: var(--fg); margin: 36px 0 12px; }
.legal-body h3 { font-family: var(--f-mono); font-size: 13px; text-transform: uppercase; letter-spacing: 0.14em; color: var(--cyan); margin: 24px 0 8px; }
.legal-body p, .legal-body li { font-size: 15px; line-height: 1.75; color: var(--fg-dim); }
.legal-body ul { padding-left: 20px; margin: 10px 0 16px; display: flex; flex-direction: column; gap: 8px; }
.legal-body a { color: var(--cyan); text-decoration: underline; text-underline-offset: 3px; }
.legal-body strong { color: var(--fg); font-weight: 500; }
.legal-card { background: var(--bg-1); border: 1px solid var(--line-strong); padding: 24px 28px; margin: 24px 0; }
.legal-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px; margin: 24px 0; }
.legal-kv { background: var(--bg-1); border: 1px solid var(--line-strong); padding: 20px 22px; }
.legal-kv-k { font-family: var(--f-mono); font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--fg-mute); margin-bottom: 8px; }
.legal-kv-v { font-size: 14px; line-height: 1.6; color: var(--fg); }
.legal-nav-active { color: var(--cyan) !important; border-bottom-color: var(--cyan) !important; }
`;

function renderLegalPage({ pageKey, slug, title, kicker, description, activePath, metaItems, extraHead = '', bodyHtml, assetVersion }) {
  const canonical = `${SITE.domain}${slug}`;
  const safeTitle = esc(title);
  const safeDesc = esc(description);
  const nav = [
    { href: '/', label: 'Home' },
    { href: '/#matrix', label: 'Products' },
    { href: '/#plans', label: 'Pricing' },
    { href: '/privacy/', label: 'Privacy' },
    { href: '/terms/', label: 'Terms' },
    { href: '/refund/', label: 'Refunds' },
    { href: '/support/', label: 'Support' },
  ];
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${safeTitle} — ${SITE.legalName}</title>
<meta name="description" content="${safeDesc}" />
<link rel="canonical" href="${canonical}" />
<link rel="icon" href="${FAVICON}" />
${FONTS}
<link rel="stylesheet" href="/assets/styles.css?v=${assetVersion}" />
<style>${LEGAL_CSS}</style>
${extraHead}
</head>
<body data-legal-page="${pageKey}">
  <div class="ambient"></div>
  <header class="topnav">
    <a href="/" class="brand" style="text-decoration:none; color:inherit;">
      <span class="brand-mark">
        <svg viewBox="0 0 24 24" width="22" height="22">
          <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="1" opacity="0.4" />
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <path d="M12 2 L12 6 M12 18 L12 22 M2 12 L6 12 M18 12 L22 12" stroke="currentColor" stroke-width="1" opacity="0.6" />
        </svg>
      </span>
      <span class="brand-text"><span class="brand-num">42</span>Star</span>
    </a>
    <nav id="legal-nav" class="nav-links">
      ${nav.map(n => `<a href="${n.href}"${n.href === activePath ? ' class="legal-nav-active"' : ''}>${n.label}</a>`).join('\n      ')}
    </nav>
    <div class="nav-right">
      <span id="legal-lang-mount"></span>
      <a id="legal-back" class="nav-account" href="/" style="text-decoration:none;">← 42Star.ai</a>
    </div>
  </header>

  <main class="legal-shell">
    <div id="legal-kicker" class="legal-kicker">${kicker}</div>
    <h1 id="legal-title" class="legal-title">${safeTitle}</h1>
    <div id="legal-meta" class="legal-meta">
      ${metaItems.map(item => `<span>${item}</span>`).join('\n      ')}
    </div>
    <article id="legal-body" class="legal-body">
      ${bodyHtml}
    </article>
  </main>

  <footer class="footer" style="padding-top:32px;">
    <hr class="hairline" style="margin:0 0 24px;" />
    <div class="foot-bot mono dim">
      <span id="legal-foot-copy">© ${SITE.copyrightYear} ${SITE.legalName} All rights reserved.</span>
      <span>${SITE.address}</span>
      <span id="legal-foot-links" class="foot-legal-links">
        <a href="/privacy/">Privacy Policy</a>
        <span class="mute">·</span>
        <a href="/terms/">Terms of Service</a>
        <span class="mute">·</span>
        <a href="/refund/">Refund Policy</a>
        <span class="mute">·</span>
        <a href="/support/">Support</a>
      </span>
    </div>
  </footer>
  <script defer src="/assets/legal-i18n.js?v=${assetVersion}"></script>
</body>
</html>
`;
}

export function renderStaticPages({ assetVersion }) {
  const policyMeta = [
    `Entity: ${SITE.legalName}`,
    `Effective Date: ${SITE.effectiveDate}`,
    `Contact: <a href="mailto:${SITE.email}" style="color:var(--fg-dim);">${SITE.email}</a>`,
  ];

  const supportMeta = [
    `Entity: ${SITE.legalName}`,
    `Jurisdiction: ${SITE.jurisdiction}`,
    `Contact: <a href="mailto:${SITE.email}" style="color:var(--fg-dim);">${SITE.email}</a>`,
  ];

  const privacy = renderLegalPage({
    pageKey: 'privacy',
    slug: '/privacy/',
    activePath: '/privacy/',
    kicker: 'LEGAL · PRIVACY',
    title: 'Privacy Policy',
    description: 'Privacy Policy of 42Star AI, Inc. covering 42star.ai, ClawLego for macOS, and Lumi for iOS.',
    metaItems: policyMeta,
    assetVersion,
    bodyHtml: `
      <p>This Privacy Policy explains how <strong>${SITE.legalName}</strong> ("42Star AI," "we," "us," or "our"), a Delaware corporation with its registered office at ${SITE.address}, collects, uses, retains, shares, and protects personal information when you visit <a href="${SITE.domain}/">https://42star.ai</a> or use our software products, including <strong>ClawLego</strong> (macOS and portable USB desktop software) and <strong>Lumi</strong> (iOS mobile application) (collectively, the "Services").</p>

      <h2>1. Our Local-First Principle</h2>
      <p>We design our personal agent software around a <strong>local-first architecture</strong>. In ClawLego, your agent configurations, workspaces, notes, and outputs are stored primarily as files on your own device rather than on our servers. We collect only the minimum personal information necessary to authenticate your unified 42Star account, deliver cloud features you initiate, manage subscriptions, and support users.</p>

      <h2>2. Information We Collect</h2>
      <ul>
        <li><strong>Account &amp; Authentication Information:</strong> When you create or sign in to a 42Star account, we collect your email address and process one-time verification codes (OTP) and, during early access, invitation codes. On the web, we store a host-only, secure, <code>HttpOnly</code> session cookie (<code>__Host-42star_session</code>) solely for session authentication, and a local browser preference (<code>localStorage</code> key <code>42star.lang</code>) to remember your chosen display language.</li>
        <li><strong>Local Workspace &amp; API Credentials (ClawLego):</strong> Files in your local ClawLego workspace and any third-party AI provider API keys you configure remain stored locally on your device. We do not upload your local workspace files to our servers unless you explicitly invoke a cloud sync or cloud inference feature.</li>
        <li><strong>Mobile, Voice &amp; Cloud Sync Data (Lumi &amp; Cloud Features):</strong> When you use Lumi on iOS or opt into cloud-backed AI features with your 42Star account, we process the text prompts, optional voice inputs, preferences, and task sync records you submit. On iOS, microphone or speech permissions are requested only when you actively initiate voice capture; raw voice audio is processed solely to transcribe your request and is not retained on our servers after transcription unless you explicitly save it.</li>
        <li><strong>Billing &amp; Subscription Metadata:</strong> Subscription tier, renewal status, and transaction receipts. Payment card details are processed directly by our payment processor or by Apple (for Apple App Store in-app purchases); <strong>we do not collect or store payment card numbers on our servers</strong>.</li>
        <li><strong>Support &amp; Security Logs:</strong> If you email <a href="mailto:${SITE.email}">${SITE.email}</a>, we keep the correspondence to resolve your request. Our infrastructure logs minimal technical metadata (IP address, request timestamps, and error codes) strictly for rate limiting, abuse prevention, and service reliability.</li>
      </ul>
      <p><strong>No Advertising Trackers:</strong> We do not embed third-party advertising SDKs, behavioral ad trackers, or cross-app tracking (Apple App Tracking Transparency tracking).</p>

      <h2>3. How We Use Information &amp; Legal Bases</h2>
      <p>We use personal information strictly to: (a) authenticate and maintain your unified 42Star account across ClawLego and Lumi; (b) deliver AI inference, cross-device sync, and subscription entitlements; (c) provide customer support and process legal requests; and (d) protect the security and integrity of the Services.</p>
      <p>Where GDPR or UK GDPR applies, our lawful bases for processing are: <strong>performance of a contract</strong> (providing the Services you request), <strong>your consent</strong> (such as optional microphone access or cloud AI requests), <strong>legitimate interests</strong> (security, abuse prevention, and service reliability), and <strong>compliance with legal obligations</strong>.</p>
      <p><strong>No Sale, No Ad Sharing &amp; No Third-Party Model Training:</strong> ${SITE.legalName} does not sell or share (for cross-context behavioral advertising) your personal information, and does not permit third-party AI providers to train foundation models on your private workspace data sent through our managed APIs.</p>

      <h2>4. Third-Party AI &amp; Infrastructure Sub-Processors</h2>
      <p>When you initiate an AI request or use cloud-backed features, we transmit only the prompt context needed to fulfill your request to our vetted sub-processors. <strong>All third-party AI and infrastructure service providers we engage are contractually required to provide the same or equal level of protection for user data as described in this Privacy Policy</strong> and are prohibited from using API prompt data to train their models:</p>
      <ul>
        <li><strong>AI Inference Providers:</strong> OpenAI, Anthropic, and Google (Gemini API), solely to generate responses when you submit an AI prompt (or the provider you explicitly select when using your own API key).</li>
        <li><strong>Cloud Hosting, Edge Security &amp; Transactional Email:</strong> Cloudflare (hosting, edge workers, and inbound mail routing) and Resend / Amazon SES (transactional verification and support emails).</li>
        <li><strong>App Distribution &amp; Billing:</strong> Apple Inc. for iOS distribution and Apple App Store In-App Purchases, processed under Apple's privacy policy.</li>
      </ul>

      <h2>5. Data Retention &amp; Account Deletion</h2>
      <ul>
        <li><strong>Account &amp; Sync Data:</strong> Retained for as long as your 42Star account remains active, or until you delete your account.</li>
        <li><strong>Ephemeral Voice Inputs:</strong> Discarded immediately after transcription; not stored as server audio recordings.</li>
        <li><strong>Security &amp; Rate-Limit Logs:</strong> Retained for up to 90 days for abuse prevention and troubleshooting, then purged.</li>
        <li><strong>Billing &amp; Support Records:</strong> Retained only as needed to resolve support inquiries or satisfy applicable US tax and accounting obligations.</li>
      </ul>
      <div class="legal-card">
        <p style="margin-top:0;"><strong>How to Delete Your Data and 42Star Account:</strong></p>
        <ul style="margin-bottom:0;">
          <li><strong>Local Data (ClawLego):</strong> Delete your local workspace folders and local credentials directly from your Mac or USB drive at any time.</li>
          <li><strong>42Star Account &amp; Server Data:</strong> Permanently delete your 42Star account directly inside the Lumi iOS app settings (once installed), or email <a href="mailto:${SITE.email}?subject=Account%20Deletion%20Request">${SITE.email}</a> from your registered email address with the subject line <strong>"Account Deletion Request"</strong>. Verified deletion requests are completed within 30 days.</li>
          <li><strong>Active Apple Subscriptions Notice:</strong> Deleting your 42Star account removes your account data on our servers, but <strong>does not automatically cancel an active Apple App Store subscription</strong>. If you have an active iOS subscription, please cancel it separately in <strong>iOS Settings → [Your Name] → Subscriptions</strong>.</li>
        </ul>
      </div>

      <h2>6. Your Privacy Rights (US / CCPA-CPRA &amp; EU/UK GDPR)</h2>
      <p>Depending on your jurisdiction, you have the right to access, correct, export, or delete your personal information, restrict or object to processing, withdraw consent at any time, and opt out of any sale or sharing of personal information (we do not sell or share personal information for advertising). We will never discriminate against you for exercising these rights. To exercise any right, email <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>

      <h2>7. Children's Privacy</h2>
      <p>Our Services are not directed to children under the age of 13 (or 16 where required by applicable local law), and we do not knowingly collect personal information from children. If you believe a child has provided personal information to us, contact <a href="mailto:${SITE.email}">${SITE.email}</a> and we will promptly delete it.</p>

      <h2>8. Security &amp; International Transfers</h2>
      <p>We protect data using HTTPS/TLS encryption in transit, <code>Secure</code> and <code>HttpOnly</code> host-only cookies, strict tenant isolation, and local-first minimization. Because ${SITE.legalName} is a US corporation operating globally, limited account and inference data may be processed in the United States or other jurisdictions where our sub-processors operate, subject to appropriate legal safeguards.</p>

      <h2>9. Changes to This Policy &amp; Contact</h2>
      <p>We may update this Privacy Policy as our products evolve. Material updates will be posted on this page with an updated effective date. For any privacy questions or requests, contact:</p>
      <p><strong>${SITE.legalName}</strong><br />Registered Office: ${SITE.address}<br />Email: <a href="mailto:${SITE.email}">${SITE.email}</a></p>
    `,
  });

  const terms = renderLegalPage({
    pageKey: 'terms',
    slug: '/terms/',
    activePath: '/terms/',
    kicker: 'LEGAL · TERMS',
    title: 'Terms of Service',
    description: 'Terms of Service and End User License Agreement for 42Star AI, Inc., ClawLego, and Lumi.',
    metaItems: policyMeta,
    assetVersion,
    bodyHtml: `
      <p>These Terms of Service ("Terms") form a binding agreement between you and <strong>${SITE.legalName}</strong>, a Delaware corporation with its registered office at ${SITE.address} ("42Star AI," "we," "us," or "our"), governing your access to and use of <a href="${SITE.domain}/">https://42star.ai</a>, <strong>ClawLego</strong>, <strong>Lumi</strong>, and related services (the "Services"). By creating an account, downloading our software, or using the Services, you agree to these Terms and our <a href="/privacy/">Privacy Policy</a>.</p>

      <h2>1. Eligibility &amp; Accounts</h2>
      <ul>
        <li>You must be at least 13 years old (or the minimum legal age in your jurisdiction) to use the Services. If you use the Services on behalf of an organization, you represent that you have authority to bind that organization.</li>
        <li>A single 42Star account may be used across ClawLego and Lumi. You are responsible for safeguarding access to your email inbox, local device credentials, and any third-party API keys you connect.</li>
        <li>During early access, new account registration may require an invitation code.</li>
      </ul>

      <h2>2. Software License &amp; Intellectual Property</h2>
      <p>Subject to your compliance with these Terms, ${SITE.legalName} grants you a limited, non-exclusive, non-transferable, revocable license to download, install, and use ClawLego and Lumi solely for your personal or authorized internal business use. All rights, title, and interest in and to the Services, including all software, designs, trademarks, logos, and documentation, remain the exclusive property of <strong>${SITE.legalName}</strong> and its licensors.</p>

      <h2>3. Subscriptions, Billing &amp; Auto-Renewal</h2>
      <ul>
        <li><strong>Plans &amp; Currency:</strong> Paid plans are listed in US Dollars (USD): <strong>Explorer (Free)</strong> ($0/month), <strong>Cyber-Self (Pro)</strong> ($19.90/month), <strong>Constellation (Team)</strong> ($500/month for up to 20 seats), and custom Enterprise agreements.</li>
        <li><strong>Web Subscriptions:</strong> Paid web subscriptions renew automatically each monthly billing cycle until canceled. You may cancel anytime via your account billing settings or by emailing <a href="mailto:${SITE.email}">${SITE.email}</a> prior to your renewal date. Refund eligibility is governed by our <a href="/refund/">Refund &amp; Cancellation Policy</a>.</li>
        <li><strong>Apple App Store Subscriptions (Lumi iOS):</strong> Payment for iOS subscriptions is charged to your Apple Account at confirmation of purchase. Subscriptions automatically renew unless auto-renew is turned off at least <strong>24 hours before the end of the current billing period</strong>. Your Apple Account will be charged for renewal within 24 hours prior to the end of the current period at the applicable plan rate. You can manage or cancel your subscription anytime in <strong>iOS Settings → [Your Name] → Subscriptions</strong>. Any unused portion of a free trial period, if offered, is forfeited when you purchase a subscription. We will provide advance notice of any subscription price changes in accordance with App Store policies.</li>
      </ul>

      <h2>4. Apple App Store Terms (iOS EULA Disclosures)</h2>
      <p>When you download or use Lumi or any other 42Star AI application distributed via the Apple App Store ("iOS App"), the following additional terms apply:</p>
      <ul>
        <li><strong>Acknowledgment:</strong> These Terms are concluded solely between you and ${SITE.legalName}, not Apple Inc. ("Apple"). ${SITE.legalName}, not Apple, is solely responsible for the iOS App and its content.</li>
        <li><strong>Scope of License:</strong> Your license to the iOS App is a non-transferable license to use the iOS App on any Apple-branded products that you own or control and as permitted by the Usage Rules set forth in the Apple Media Services Terms and Conditions.</li>
        <li><strong>Maintenance &amp; Support:</strong> ${SITE.legalName} is solely responsible for providing any maintenance and support services for the iOS App. Apple has no obligation whatsoever to furnish any maintenance or support services with respect to the iOS App.</li>
        <li><strong>Warranty:</strong> In the event of any failure of the iOS App to conform to any applicable warranty, you may notify Apple, and Apple will refund the purchase price (if any) for the iOS App to you; to the maximum extent permitted by applicable law, Apple will have no other warranty obligation whatsoever with respect to the iOS App.</li>
        <li><strong>Product Claims &amp; IP Infringement:</strong> ${SITE.legalName}, not Apple, is responsible for addressing any claims by you or any third party relating to the iOS App (including product liability, legal or regulatory compliance, consumer protection, or privacy claims) and for the investigation, defense, settlement, and discharge of any third-party intellectual property infringement claim.</li>
        <li><strong>Legal Compliance:</strong> You represent and warrant that (i) you are not located in a country that is subject to a US Government embargo, or that has been designated by the US Government as a "terrorist supporting" country; and (ii) you are not listed on any US Government list of prohibited or restricted parties.</li>
        <li><strong>Third-Party Terms &amp; Beneficiary:</strong> You must comply with applicable third-party terms of agreement when using the iOS App (such as your wireless data service agreement). Apple and Apple's subsidiaries are third-party beneficiaries of these Terms with respect to the iOS App, and upon your acceptance of these Terms, Apple will have the right (and will be deemed to have accepted the right) to enforce these Terms against you as a third-party beneficiary.</li>
      </ul>

      <h2>5. Your Content &amp; Ownership</h2>
      <p>You retain all ownership rights in the workspace files, prompts, notes, code, and outputs you create or store using ClawLego and Lumi ("User Content"). You grant ${SITE.legalName} only the limited, non-exclusive license needed to transmit and process User Content at your direction to provide the Services.</p>

      <h2>6. Acceptable Use</h2>
      <p>You agree not to use the Services to: (a) violate applicable laws or third-party rights; (b) distribute malware, attempt unauthorized access, or disrupt our infrastructure; (c) bypass authentication, rate limits, or tenant boundaries; or (d) reverse-engineer, decompile, or resell the Services except as permitted by law or written agreement.</p>

      <h2>7. AI Outputs &amp; Disclaimers</h2>
      <p>AI-generated outputs may be incomplete, inaccurate, or outdated. You are responsible for reviewing and verifying outputs before relying on them for legal, financial, medical, safety-critical, or production decisions. THE SERVICES ARE PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, TO THE FULLEST EXTENT PERMITTED BY LAW.</p>

      <h2>8. Limitation of Liability</h2>
      <p>To the maximum extent permitted by applicable law, ${SITE.legalName} and its officers, directors, and affiliates will not be liable for indirect, incidental, special, consequential, or punitive damages, or loss of profits or data. Our total aggregate liability for any claim arising out of or relating to the Services will not exceed the greater of (a) the amounts you paid to ${SITE.legalName} in the 12 months preceding the claim, or (b) USD $100.</p>

      <h2>9. Termination &amp; Changes to Terms</h2>
      <p>You may stop using the Services and delete your account at any time. We may suspend or terminate access if you materially breach these Terms or create a security or legal risk. We may update these Terms from time to time by posting the revised version on this page with a new effective date; continued use after material updates take effect constitutes acceptance.</p>

      <h2>10. Governing Law &amp; Venue</h2>
      <p>These Terms are governed by and construed in accordance with the laws of the <strong>State of Delaware, United States</strong>, without regard to conflict-of-law principles. Any dispute not resolved informally shall be brought exclusively in the state or federal courts located in the State of Delaware, and you consent to the personal jurisdiction of those courts.</p>

      <h2>11. Contact</h2>
      <p>Questions or legal notices regarding these Terms may be sent to <strong>${SITE.legalName}</strong> at <a href="mailto:${SITE.email}">${SITE.email}</a> or by mail to our registered office at ${SITE.address}.</p>
    `,
  });

  const refund = renderLegalPage({
    pageKey: 'refund',
    slug: '/refund/',
    activePath: '/refund/',
    kicker: 'LEGAL · BILLING',
    title: 'Refund & Cancellation Policy',
    description: 'Cancellation and refund policy for 42Star AI, Inc. web subscriptions and Apple App Store purchases.',
    metaItems: policyMeta,
    assetVersion,
    bodyHtml: `
      <p>This policy explains how cancellations and refunds work for paid subscriptions offered by <strong>${SITE.legalName}</strong>, including <strong>Cyber-Self (Pro)</strong> ($19.90/month) and <strong>Constellation (Team)</strong> ($500/month, 20 seats).</p>

      <h2>1. Web Subscriptions (Direct Purchases)</h2>
      <ul>
        <li><strong>How to Cancel:</strong> You may cancel a monthly web subscription at any time before your next billing date via your account billing settings or by emailing <a href="mailto:${SITE.email}?subject=Cancel%20Subscription">${SITE.email}</a> from your registered account email address. Your access continues through the end of the already-paid billing cycle, and you will not be charged again.</li>
        <li><strong>7-Day Refund Window:</strong> New paid web subscriptions are eligible for a full refund within <strong>7 calendar days</strong> of the initial purchase date.</li>
        <li><strong>How to Request a Refund:</strong> Email <a href="mailto:${SITE.email}?subject=Refund%20Request">${SITE.email}</a> from your account email address with your purchase date and receipt or order reference. Approved refunds are returned to the original payment method within 5–10 business days.</li>
      </ul>

      <h2>2. Apple App Store Purchases (Lumi iOS)</h2>
      <p>Subscriptions and in-app purchases made through the <strong>Apple App Store</strong> are billed exclusively by Apple. ${SITE.legalName} does not have direct access to process or reverse App Store charges.</p>
      <ul>
        <li><strong>To Cancel:</strong> Open <strong>Settings → [Your Name] → Subscriptions</strong> on your iPhone or iPad and select Lumi at least 24 hours before the end of the current period.</li>
        <li><strong>To Request a Refund:</strong> Visit Apple's official portal at <a href="https://reportaproblem.apple.com/" target="_blank" rel="noopener noreferrer">reportaproblem.apple.com</a> and sign in with the Apple Account used for the purchase.</li>
      </ul>

      <h2>3. Constellation (Team) &amp; Enterprise Contracts</h2>
      <p>For <strong>Constellation (Team)</strong> ($500/month, up to 20 seats) and custom Enterprise agreements, billing terms, seat adjustments, and refunds are governed by the applicable order form or invoice. Contact <a href="mailto:${SITE.email}">${SITE.email}</a> for assistance.</p>

      <h2>4. Contact</h2>
      <p><strong>${SITE.legalName}</strong><br />Registered Office: ${SITE.address}<br />Email: <a href="mailto:${SITE.email}">${SITE.email}</a></p>
    `,
  });

  const support = renderLegalPage({
    pageKey: 'support',
    slug: '/support/',
    activePath: '/support/',
    kicker: 'COMPANY · SUPPORT',
    title: 'Support & Contact',
    description: 'Official company details, customer support, and contact information for 42Star AI, Inc. (ClawLego & Lumi).',
    metaItems: supportMeta,
    extraHead: `<script type="application/ld+json">${SUPPORT_JSONLD}</script>`,
    assetVersion,
    bodyHtml: `
      <p><strong>${SITE.legalName}</strong> is a US software company incorporated in Delaware on ${SITE.effectiveDate}, building local-first Personal AI Agents — <strong>ClawLego</strong> for macOS desktop and <strong>Lumi</strong> for iPhone (iOS).</p>

      <div class="legal-grid">
        <div class="legal-kv">
          <div class="legal-kv-k">Legal Entity</div>
          <div class="legal-kv-v"><strong>${SITE.legalName}</strong><br />${SITE.jurisdiction}</div>
        </div>
        <div class="legal-kv">
          <div class="legal-kv-k">Registered Office</div>
          <div class="legal-kv-v">${SITE.address}</div>
        </div>
        <div class="legal-kv">
          <div class="legal-kv-k">Support, Privacy &amp; Sales</div>
          <div class="legal-kv-v"><a href="mailto:${SITE.email}">${SITE.email}</a><br /><span style="color:var(--fg-mute); font-size:12px;">Typical response within 2 business days</span></div>
        </div>
      </div>

      <h2>Frequently Asked Questions</h2>

      <h3>1. How do ClawLego and Lumi share one account?</h3>
      <p>Both ClawLego (macOS desktop) and Lumi (iOS mobile) authenticate through your unified 42Star account using passwordless 6-digit email verification codes. Sign in with the same email address on desktop and mobile to keep your account entitlements synchronized.</p>

      <h3>2. What are the system requirements?</h3>
      <ul>
        <li><strong>ClawLego (Desktop):</strong> macOS on Apple Silicon (M-series) or Intel Mac; Portable USB edition runs directly from an external drive between Macs. Available at <a href="https://clawlego.com/#download" target="_blank" rel="noopener noreferrer">clawlego.com/#download</a>.</li>
        <li><strong>Lumi (Mobile):</strong> iPhone running iOS (coming soon to the Apple App Store).</li>
      </ul>

      <h3>3. How do I request an invitation code, Pro access, or Team / Enterprise seats?</h3>
      <p>Email <a href="mailto:${SITE.email}?subject=42Star%20Early%20Access%20Inquiry">${SITE.email}</a> with your use case or team size (our Cyber-Self Pro plan is $19.90/month and Constellation Team plan is $500/month for up to 20 seats) and our team will follow up directly.</p>

      <h3>4. How do I manage billing, cancellations, or refunds?</h3>
      <p>See our <a href="/refund/">Refund &amp; Cancellation Policy</a> or email <a href="mailto:${SITE.email}">${SITE.email}</a>. Subscriptions purchased via the Apple App Store are managed in iOS Settings → [Your Name] → Subscriptions.</p>

      <h3>5. How do I delete my 42Star account and data?</h3>
      <p>You can delete local ClawLego workspace files directly on your device. To permanently delete your 42Star account and server-side records, use in-app account deletion in Lumi (once installed) or email <a href="mailto:${SITE.email}?subject=Account%20Deletion%20Request">${SITE.email}</a> from your registered email address with the subject <strong>"Account Deletion Request"</strong>. Note that deleting your account does not cancel an active Apple App Store subscription. Full details are in our <a href="/privacy/">Privacy Policy</a>.</p>
    `,
  });

  const notFound = renderLegalPage({
    pageKey: '404',
    slug: '/404.html',
    activePath: '',
    kicker: 'HTTP · 404',
    title: 'Page Not Found',
    description: 'The requested page could not be found on 42star.ai.',
    metaItems: supportMeta,
    extraHead: `<meta name="robots" content="noindex" />`,
    assetVersion,
    bodyHtml: `
      <p>The page you requested could not be found on <strong>42star.ai</strong>.</p>
      <ul>
        <li><a href="/">Return to 42Star AI Homepage</a></li>
        <li><a href="/privacy/">Privacy Policy</a></li>
        <li><a href="/terms/">Terms of Service</a></li>
        <li><a href="/refund/">Refund &amp; Cancellation Policy</a></li>
        <li><a href="/support/">Support &amp; Contact</a></li>
      </ul>
    `,
  });

  return {
    'privacy/index.html': privacy,
    'terms/index.html': terms,
    'refund/index.html': refund,
    'support/index.html': support,
    '404.html': notFound,
  };
}

export function renderRobotsTxt() {
  return `User-agent: *
Allow: /

Sitemap: ${SITE.domain}/sitemap.xml
`;
}

export function renderSitemapXml() {
  const paths = ['/', '/privacy/', '/terms/', '/refund/', '/support/'];
  const urls = paths.map(p => `  <url>
    <loc>${SITE.domain}${p}</loc>
    <lastmod>${SITE.publishedDateIso}</lastmod>
  </url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

export function renderRedirects() {
  return `https://www.42star.ai/* https://42star.ai/:splat 301
/privacy-policy /privacy/ 301
/privacy.html /privacy/ 301
/delete-account /privacy/ 301
/terms-of-service /terms/ 301
/terms.html /terms/ 301
/tos /terms/ 301
/eula /terms/ 301
/legal /terms/ 301
/refund-policy /refund/ 301
/contact /support/ 301
/about /support/ 301
/help /support/ 301
`;
}
