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
  copyrightYear: '2026',
};

const FAVICON = `data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22><circle cx=%2212%22 cy=%2212%22 r=%2210%22 fill=%22none%22 stroke=%22white%22 stroke-width=%221%22 opacity=%220.4%22 /><circle cx=%2212%22 cy=%2212%22 r=%222%22 fill=%22white%22 /><path d=%22M12 2 L12 6 M12 18 L12 22 M2 12 L6 12 M18 12 L22 12%22 stroke=%22white%22 stroke-width=%221%22 opacity=%220.6%22 /></svg>`;

const FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Space+Grotesk:wght@300;400;500;600;700&family=JetBrains+Mono:wght@300;400;500;600&display=swap" rel="stylesheet" />`;

const ORG_JSONLD = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE.legalName,
  alternateName: '42Star.ai',
  url: SITE.domain,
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
<script type="application/ld+json">${ORG_JSONLD}</script>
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
            <li><strong>Cyber-Self (Pro)</strong> — $19.90 / month. Unlimited local workspaces, ClawLego desktop + Lumi iOS app, unified account sync, expanded cloud allowance, priority support.</li>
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

function renderLegalPage({ slug, title, kicker, description, activePath, bodyHtml, assetVersion }) {
  const canonical = `${SITE.domain}${slug}`;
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
<title>${title} — ${SITE.legalName}</title>
<meta name="description" content="${description}" />
<link rel="canonical" href="${canonical}" />
<link rel="icon" href="${FAVICON}" />
${FONTS}
<link rel="stylesheet" href="/assets/styles.css?v=${assetVersion}" />
<style>${LEGAL_CSS}</style>
</head>
<body>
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
    <nav class="nav-links">
      ${nav.map(n => `<a href="${n.href}"${n.href === activePath ? ' class="legal-nav-active"' : ''}>${n.label}</a>`).join('\n      ')}
    </nav>
    <div class="nav-right">
      <a class="nav-account" href="/" style="text-decoration:none;">← 42Star.ai</a>
    </div>
  </header>

  <main class="legal-shell">
    <div class="legal-kicker">${kicker}</div>
    <h1 class="legal-title">${title}</h1>
    <div class="legal-meta">
      <span>Entity: ${SITE.legalName}</span>
      <span>Effective Date: ${SITE.effectiveDate}</span>
      <span>Contact: <a href="mailto:${SITE.email}" style="color:var(--fg-dim);">${SITE.email}</a></span>
    </div>
    <article class="legal-body">
      ${bodyHtml}
    </article>
  </main>

  <footer class="footer" style="padding-top:32px;">
    <hr class="hairline" style="margin:0 0 24px;" />
    <div class="foot-bot mono dim">
      <span>© ${SITE.copyrightYear} ${SITE.legalName} All rights reserved.</span>
      <span>${SITE.address}</span>
      <span class="foot-legal-links">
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
</body>
</html>
`;
}

export function renderStaticPages({ assetVersion }) {
  const privacy = renderLegalPage({
    slug: '/privacy/',
    activePath: '/privacy/',
    kicker: 'LEGAL · PRIVACY',
    title: 'Privacy Policy',
    description: 'Privacy Policy of 42Star AI, Inc. covering 42star.ai, ClawLego for macOS, and Lumi for iOS.',
    assetVersion,
    bodyHtml: `
      <p>This Privacy Policy explains how <strong>${SITE.legalName}</strong> ("42Star AI," "we," "us," or "our"), a Delaware corporation with its registered office at ${SITE.address}, collects, uses, stores, and protects information when you visit <a href="${SITE.domain}/">https://42star.ai</a> or use our software products, including <strong>ClawLego</strong> (macOS and portable USB desktop software) and <strong>Lumi</strong> (iOS mobile application) (collectively, the "Services").</p>

      <h2>1. Our Local-First Principle</h2>
      <p>We design our personal agent software around a <strong>local-first architecture</strong>. In ClawLego, your agent configurations, workspaces, notes, and outputs are stored primarily as files on your own device rather than on our servers. We collect only the minimum personal information necessary to authenticate your unified 42Star account, deliver requested cloud features, manage subscriptions, and support our users.</p>

      <h2>2. Information We Collect</h2>
      <ul>
        <li><strong>Account &amp; Authentication Information:</strong> When you create or sign in to a 42Star account, we collect your email address and process one-time verification codes (OTP) and, during invite-only periods, invitation codes. On the web, we store a host-only, secure, <code>HttpOnly</code> session cookie (<code>__Host-42star_session</code>) solely to keep you signed in.</li>
        <li><strong>Local Workspace &amp; Credentials (ClawLego):</strong> Files in your local ClawLego workspace and any third-party AI provider API keys you configure remain stored locally on your device. We do not upload your local workspace files to our servers unless you explicitly invoke a cloud sync or cloud inference feature.</li>
        <li><strong>Cloud Sync &amp; Mobile Usage (Lumi &amp; Cloud Features):</strong> When you use Lumi on iOS or opt into cloud-backed AI features with your 42Star account, we process the prompts, voice/text inputs, preferences, and task sync records necessary to provide those features across your devices.</li>
        <li><strong>Billing &amp; Subscription Metadata:</strong> Subscription tier, status, and billing records. Payment card details are processed directly by our payment processor or by Apple (for Apple App Store in-app purchases); we do not store full payment card numbers on our servers.</li>
        <li><strong>Support &amp; Security Logs:</strong> If you email <a href="mailto:${SITE.email}">${SITE.email}</a>, we keep the correspondence to help resolve your request. Our infrastructure logs minimal technical data (such as IP address, timestamps, and error codes) strictly for rate limiting, fraud prevention, and service reliability.</li>
      </ul>

      <h2>3. How We Use Information</h2>
      <ul>
        <li>Authenticate and maintain your unified 42Star account across ClawLego and Lumi;</li>
        <li>Deliver AI inference, cross-device sync, and subscription entitlements;</li>
        <li>Provide customer support and respond to inquiries or legal requests;</li>
        <li>Protect the security and integrity of our Services and prevent abuse.</li>
      </ul>
      <p><strong>No Sale of Personal Data &amp; No Third-Party Model Training:</strong> ${SITE.legalName} does not sell your personal information and does not share your private workspace content with third parties for advertising or to train third-party foundation models.</p>

      <h2>4. Third-Party AI &amp; Infrastructure Service Providers</h2>
      <p>To deliver AI responses and operate the Services, we transmit only the data needed for the requested action to trusted service providers acting on your behalf or under confidentiality obligations:</p>
      <ul>
        <li><strong>AI Model Providers:</strong> When you submit a prompt to an AI model (either via our managed allowance or your own API key), your prompt context is sent to the selected model provider (for example, OpenAI, Anthropic, or Google) to generate a response, subject to their respective privacy policies.</li>
        <li><strong>Infrastructure &amp; Email Delivery:</strong> We use cloud hosting, edge security, and transactional email providers (such as Cloudflare and Resend/Amazon SES) solely to host our Services and deliver authentication or support emails.</li>
        <li><strong>App Distribution &amp; Billing:</strong> For iOS subscriptions purchased via the Apple App Store, Apple processes billing in accordance with Apple's privacy policy.</li>
      </ul>

      <h2>5. Data Retention &amp; Account Deletion</h2>
      <div class="legal-card">
        <p style="margin-top:0;"><strong>How to Delete Your Data and Account:</strong></p>
        <ul style="margin-bottom:0;">
          <li><strong>Local Data (ClawLego):</strong> You may delete your local workspace folders and local credentials directly from your Mac or USB drive at any time.</li>
          <li><strong>42Star Account &amp; Server Data:</strong> You may permanently delete your 42Star account directly within the Lumi iOS app settings (once installed) or by sending an email from your registered email address to <a href="mailto:${SITE.email}?subject=Account%20Deletion%20Request">${SITE.email}</a> with the subject line <strong>"Account Deletion Request"</strong>.</li>
          <li><strong>Processing Time:</strong> Verified deletion requests are completed within 30 days, except where limited records must be retained by law (for example, tax or billing compliance records).</li>
        </ul>
      </div>

      <h2>6. Your Privacy Rights</h2>
      <p>Depending on where you live (including under the California Consumer Privacy Act / CPRA, other US state privacy laws, and the EU/UK GDPR), you may have the right to access, correct, export, or delete your personal data, object to or restrict certain processing, and withdraw consent where processing relies on consent. We will never discriminate against you for exercising your privacy rights. To submit a request, contact <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>

      <h2>7. Children's Privacy</h2>
      <p>Our Services are not directed to children under the age of 13 (or 16 where required by applicable local law), and we do not knowingly collect personal information from children. If you believe a child has provided us personal information, please contact <a href="mailto:${SITE.email}">${SITE.email}</a> and we will promptly delete it.</p>

      <h2>8. Security &amp; International Transfers</h2>
      <p>We use industry-standard technical safeguards including HTTPS/TLS encryption in transit, <code>Secure</code> and <code>HttpOnly</code> cookies, strict tenant isolation, and local-first data minimization. Because ${SITE.legalName} is a US corporation operating globally, limited account and inference data may be processed in the United States or other jurisdictions where our infrastructure providers operate, with appropriate safeguards.</p>

      <h2>9. Changes to This Policy &amp; Contact</h2>
      <p>We may update this Privacy Policy as our products evolve. Material updates will be posted on this page with an updated effective date. For any privacy questions or requests, contact:</p>
      <p><strong>${SITE.legalName}</strong><br />${SITE.address}<br />Email: <a href="mailto:${SITE.email}">${SITE.email}</a></p>
    `,
  });

  const terms = renderLegalPage({
    slug: '/terms/',
    activePath: '/terms/',
    kicker: 'LEGAL · TERMS',
    title: 'Terms of Service',
    description: 'Terms of Service for 42Star AI, Inc., ClawLego, and Lumi.',
    assetVersion,
    bodyHtml: `
      <p>These Terms of Service ("Terms") form a binding agreement between you and <strong>${SITE.legalName}</strong>, a Delaware corporation located at ${SITE.address} ("42Star AI," "we," "us," or "our"), governing your access to and use of <a href="${SITE.domain}/">https://42star.ai</a>, <strong>ClawLego</strong>, <strong>Lumi</strong>, and related services (the "Services"). By creating an account, downloading our software, or using the Services, you agree to these Terms and our <a href="/privacy/">Privacy Policy</a>.</p>

      <h2>1. Eligibility &amp; Accounts</h2>
      <ul>
        <li>You must be at least 13 years old (or the minimum legal age in your jurisdiction) to use the Services. If you use the Services on behalf of a company or team, you represent that you have authority to bind that organization.</li>
        <li>A single 42Star account may be used across ClawLego and Lumi. You are responsible for safeguarding access to your email inbox, local device credentials, and any third-party API keys you connect.</li>
        <li>During early access, new account registration may require an invitation code.</li>
      </ul>

      <h2>2. Subscriptions, Billing &amp; Apple App Store Terms</h2>
      <ul>
        <li><strong>Plans &amp; Currency:</strong> Paid plans are listed in US Dollars (USD), including Pro ($19.90/month) and Team ($500/month for up to 20 seats), as well as custom Enterprise agreements.</li>
        <li><strong>Web Subscriptions:</strong> Paid web subscriptions renew automatically each billing cycle until cancelled. You may cancel anytime prior to renewal. Refund eligibility is described in our <a href="/refund/">Refund &amp; Cancellation Policy</a>.</li>
        <li><strong>Apple App Store Subscriptions:</strong> If you subscribe to Lumi or any other 42Star AI offering through the Apple App Store, payment is charged to your Apple Account at confirmation of purchase and automatically renews unless cancelled at least 24 hours before the end of the current period in your Apple Account Settings. Billing, cancellation, and refund requests for App Store purchases are managed by Apple.</li>
        <li><strong>Apple-Specific Terms (iOS):</strong> These Terms are between you and ${SITE.legalName} only, not Apple Inc. ("Apple"). ${SITE.legalName}, not Apple, is solely responsible for the Lumi iOS app and its content, maintenance, support, and warranty obligations. Apple and its subsidiaries are third-party beneficiaries of these Terms with respect to iOS apps and may enforce them against you upon your acceptance.</li>
      </ul>

      <h2>3. Your Content &amp; Ownership</h2>
      <p>You retain all ownership rights in the workspace files, prompts, notes, code, and outputs you create or store using ClawLego and Lumi ("User Content"). You grant ${SITE.legalName} only the limited, non-exclusive license needed to host, transmit, and process User Content at your direction to provide the Services.</p>

      <h2>4. Acceptable Use</h2>
      <p>You agree not to use the Services to: (a) violate applicable laws or third-party rights; (b) distribute malware, conduct unauthorized access, or disrupt our infrastructure; (c) attempt to bypass authentication, rate limits, or tenant boundaries; or (d) reverse-engineer or resell the Services except as permitted by law or written agreement.</p>

      <h2>5. AI Outputs &amp; Disclaimers</h2>
      <p>AI-generated outputs may be incomplete, inaccurate, or outdated. You are responsible for reviewing and verifying outputs before relying on them for legal, financial, medical, safety-critical, or production decisions. THE SERVICES ARE PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, TO THE FULLEST EXTENT PERMITTED BY LAW.</p>

      <h2>6. Limitation of Liability</h2>
      <p>To the maximum extent permitted by applicable law, ${SITE.legalName} and its officers, directors, and affiliates will not be liable for indirect, incidental, special, consequential, or punitive damages, or loss of profits or data. Our total aggregate liability for any claim arising out of or relating to the Services will not exceed the greater of (a) the amounts you paid to ${SITE.legalName} in the 12 months preceding the claim, or (b) USD $100.</p>

      <h2>7. Termination</h2>
      <p>You may stop using the Services and delete your account at any time. We may suspend or terminate access if you materially breach these Terms or create a security or legal risk for other users or our infrastructure.</p>

      <h2>8. Governing Law</h2>
      <p>These Terms are governed by and construed in accordance with the laws of the <strong>State of Delaware, United States</strong>, without regard to conflict-of-law principles.</p>

      <h2>9. Contact</h2>
      <p>Questions about these Terms? Contact <strong>${SITE.legalName}</strong> at <a href="mailto:${SITE.email}">${SITE.email}</a> or by mail at ${SITE.address}.</p>
    `,
  });

  const refund = renderLegalPage({
    slug: '/refund/',
    activePath: '/refund/',
    kicker: 'LEGAL · BILLING',
    title: 'Refund & Cancellation Policy',
    description: 'Cancellation and refund policy for 42Star AI, Inc. web subscriptions and Apple App Store purchases.',
    assetVersion,
    bodyHtml: `
      <p>This policy describes how cancellations and refunds work for paid subscriptions offered by <strong>${SITE.legalName}</strong>.</p>

      <h2>1. Web Subscriptions (Direct Purchases)</h2>
      <ul>
        <li><strong>Cancel Anytime:</strong> You can cancel a monthly web subscription at any time before your next billing date. Your access continues through the end of the already-paid billing cycle, and you will not be charged again.</li>
        <li><strong>7-Day Refund Window:</strong> New paid web subscriptions are eligible for a full refund within <strong>7 calendar days</strong> of the initial purchase date.</li>
        <li><strong>How to Request a Refund:</strong> Email <a href="mailto:${SITE.email}?subject=Refund%20Request">${SITE.email}</a> from your account email address with your purchase date and receipt/order reference. Approved refunds are returned to the original payment method within 5–10 business days.</li>
      </ul>

      <h2>2. Apple App Store Purchases (Lumi iOS)</h2>
      <p>Subscriptions and in-app purchases made through the <strong>Apple App Store</strong> are billed directly by Apple. ${SITE.legalName} does not have direct access to process or reverse App Store charges.</p>
      <ul>
        <li><strong>To Cancel:</strong> Open <strong>Settings → [Your Name] → Subscriptions</strong> on your iPhone/iPad and select Lumi at least 24 hours before renewal.</li>
        <li><strong>To Request a Refund:</strong> Visit Apple's official portal at <a href="https://reportaproblem.apple.com/" target="_blank" rel="noopener noreferrer">reportaproblem.apple.com</a> and sign in with the Apple Account used for the purchase.</li>
      </ul>

      <h2>3. Team &amp; Enterprise Plans</h2>
      <p>For Constellation Team ($500/month, 20 seats) and custom Enterprise agreements, billing terms, seat adjustments, and refunds are governed by your order form or invoice. Please contact <a href="mailto:${SITE.email}">${SITE.email}</a> for assistance.</p>

      <h2>4. Contact</h2>
      <p><strong>${SITE.legalName}</strong><br />${SITE.address}<br />Email: <a href="mailto:${SITE.email}">${SITE.email}</a></p>
    `,
  });

  const support = renderLegalPage({
    slug: '/support/',
    activePath: '/support/',
    kicker: 'COMPANY · SUPPORT',
    title: 'Support & Contact',
    description: 'Official company details, customer support, and contact information for 42Star AI, Inc. (ClawLego & Lumi).',
    assetVersion,
    bodyHtml: `
      <p><strong>${SITE.legalName}</strong> is a US software company incorporated in Delaware building local-first Personal AI Agents — <strong>ClawLego</strong> for macOS desktop and <strong>Lumi</strong> for iPhone (iOS).</p>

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

      <h3>3. How do I request an invitation code or Team / Enterprise seats?</h3>
      <p>Email <a href="mailto:${SITE.email}?subject=42Star%20Access%20Inquiry">${SITE.email}</a> with your use case or team size (our Team plan is $500/month for up to 20 seats) and our team will follow up directly.</p>

      <h3>4. How do I manage billing, cancellations, or refunds?</h3>
      <p>See our <a href="/refund/">Refund &amp; Cancellation Policy</a> or email <a href="mailto:${SITE.email}">${SITE.email}</a>. Subscriptions purchased via the Apple App Store are managed in iOS Settings → Apple Account → Subscriptions.</p>

      <h3>5. How do I delete my 42Star account and data?</h3>
      <p>You can delete local ClawLego workspace files directly on your device. To permanently delete your 42Star account and server-side records, use in-app account deletion in Lumi (once installed) or email <a href="mailto:${SITE.email}?subject=Account%20Deletion%20Request">${SITE.email}</a> from your registered email address with the subject <strong>"Account Deletion Request"</strong>. Full details are in our <a href="/privacy/">Privacy Policy</a>.</p>
    `,
  });

  return {
    'privacy/index.html': privacy,
    'terms/index.html': terms,
    'refund/index.html': refund,
    'support/index.html': support,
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
    <lastmod>${SITE.effectiveDateIso}</lastmod>
  </url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

export function renderRedirects() {
  return `/privacy-policy /privacy/ 301
/privacy.html /privacy/ 301
/terms-of-service /terms/ 301
/terms.html /terms/ 301
/tos /terms/ 301
/refund-policy /refund/ 301
/contact /support/ 301
/about /support/ 301
`;
}
