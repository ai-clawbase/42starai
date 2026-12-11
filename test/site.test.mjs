import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  SITE,
  renderHomeHtml,
  renderStaticPages,
  renderRobotsTxt,
  renderSitemapXml,
  renderRedirects,
} from '../scripts/pages.mjs';
import { readFile } from 'node:fs/promises';

const FORBIDDEN = [
  /Chengdu/i,
  /Hangzhou/i,
  /2042–∞/,
  /EST\.\s*2042/i,
  /116°E/,
  /\bVAT\b/,
  /Chinese Yuan/i,
  /Alipay/i,
  /WeChat Pay/i,
  /UnionPay/i,
  /¥42/,
  /¥168/,
  /sales@42star\.ai/i,
  /react\.development\.js/i,
  /babel\.min\.js/i,
  /\bcancelled\b/i,
  /\brecognises\b/i,
];

test('homepage HTML is English-first, no-JS readable, and includes Delaware entity metadata', () => {
  const html = renderHomeHtml({ assetVersion: 'test' });
  assert.match(html, /<html lang="en">/);
  assert.ok(html.includes(SITE.legalName));
  assert.ok(html.includes(SITE.address));
  assert.ok(html.includes(SITE.email));
  assert.ok(html.includes('$19.90'));
  assert.ok(html.includes('$500'));
  assert.ok(html.includes('"@type": "WebSite"'));
  assert.ok(html.includes('"@type": "Organization"'));
  assert.ok(html.includes('href="/privacy/"'));
  assert.ok(html.includes('href="/terms/"'));
  assert.ok(html.includes('href="/refund/"'));
  assert.ok(html.includes('href="/support/"'));
  assert.ok(html.includes('react.production.min.js'));
  for (const re of FORBIDDEN) {
    assert.doesNotMatch(html, re);
  }
});

test('all static legal, support, and 404 pages meet Apple and D&B compliance checks', async () => {
  const pages = renderStaticPages({ assetVersion: 'test' });
  assert.deepEqual(Object.keys(pages).sort(), [
    '404.html',
    'privacy/index.html',
    'refund/index.html',
    'support/index.html',
    'terms/index.html',
  ]);
  for (const [name, html] of Object.entries(pages)) {
    assert.ok(html.includes(SITE.legalName), `${name} missing legal entity`);
    assert.ok(html.includes(SITE.address), `${name} missing registered address`);
    assert.ok(html.includes(SITE.email), `${name} missing support email`);
    assert.ok(html.includes('/assets/legal-i18n.js?v=test'), `${name} missing legal-i18n.js`);
    assert.doesNotMatch(html, /[\u4e00-\u9fff]/, `${name} raw HTML must remain pure English for crawlers`);
    assert.doesNotMatch(html.replace(/<script[\s\S]*?<\/script>/g, ''), /&(?!amp;|lt;|gt;|quot;|#)/, `${name} contains unescaped ampersand`);
    for (const re of FORBIDDEN) {
      assert.doesNotMatch(html, re, `${name} matched forbidden pattern ${re}`);
    }
  }
  const legalI18n = await readFile('legal-i18n.js', 'utf8');
  for (const key of ['privacy:', 'terms:', 'refund:', 'support:', "'404':"]) {
    assert.ok(legalI18n.includes(key), `legal-i18n.js missing ${key}`);
  }
  assert.ok(legalI18n.includes(SITE.legalName));
  assert.ok(legalI18n.includes(SITE.address));
  assert.ok(legalI18n.includes(SITE.email));
  assert.ok(legalI18n.includes('$19.90'));
  assert.ok(legalI18n.includes('$500'));
  for (const re of FORBIDDEN) {
    assert.doesNotMatch(legalI18n, re, `legal-i18n.js matched forbidden pattern ${re}`);
  }
  for (const policy of ['privacy/index.html', 'terms/index.html', 'refund/index.html']) {
    assert.ok(pages[policy].includes('Effective Date: June 25, 2026'), `${policy} missing effective date`);
  }
  assert.ok(pages['privacy/index.html'].includes('Account Deletion Request'));
  assert.ok(pages['privacy/index.html'].includes('same or equal level of protection'));
  assert.ok(pages['privacy/index.html'].includes('does not automatically cancel an active Apple App Store subscription'));
  assert.ok(pages['terms/index.html'].includes('State of Delaware'));
  assert.ok(pages['terms/index.html'].includes('Apple Media Services Terms and Conditions'));
  assert.ok(pages['terms/index.html'].includes('24 hours prior to the end of the current period'));
  assert.ok(pages['refund/index.html'].includes('reportaproblem.apple.com'));
  assert.ok(pages['support/index.html'].includes('ContactPage'));
  assert.ok(pages['404.html'].includes('noindex'));
});

test('client sources contain no legacy China/CNY/fake-metric strings and use USD pricing', async () => {
  const files = ['data.js', 'i18n.js', 'hero.jsx', 'sections.jsx', 'embodied.jsx', 'constellation.jsx', 'matrix.jsx', 'why42.jsx', 'account.jsx', 'app.jsx'];
  let combined = '';
  for (const f of files) combined += await readFile(f, 'utf8') + '\n';
  for (const re of FORBIDDEN) {
    assert.doesNotMatch(combined, re, `Client source matched forbidden pattern ${re}`);
  }
  assert.ok(combined.includes('$19.90'));
  assert.ok(combined.includes('$500'));
  assert.ok(combined.includes(SITE.address));
  assert.ok(combined.includes(SITE.email));
});

test('SEO and redirect manifests cover all static compliance pages', () => {
  const robots = renderRobotsTxt();
  const sitemap = renderSitemapXml();
  const redirects = renderRedirects();
  assert.ok(robots.includes('https://42star.ai/sitemap.xml'));
  for (const p of ['/', '/privacy/', '/terms/', '/refund/', '/support/']) {
    assert.ok(sitemap.includes(`https://42star.ai${p}`));
  }
  assert.ok(redirects.includes('/privacy-policy /privacy/ 301'));
  assert.ok(redirects.includes('/eula /terms/ 301'));
  assert.ok(redirects.includes('/contact /support/ 301'));
});
