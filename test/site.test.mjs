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
];

test('homepage HTML is English-first, no-JS readable, and includes Delaware entity metadata', () => {
  const html = renderHomeHtml({ assetVersion: 'test' });
  assert.match(html, /<html lang="en">/);
  assert.ok(html.includes(SITE.legalName));
  assert.ok(html.includes(SITE.address));
  assert.ok(html.includes(SITE.email));
  assert.ok(html.includes('$19.90'));
  assert.ok(html.includes('$500'));
  assert.ok(html.includes('href="/privacy/"'));
  assert.ok(html.includes('href="/terms/"'));
  assert.ok(html.includes('href="/refund/"'));
  assert.ok(html.includes('href="/support/"'));
  assert.ok(html.includes('react.production.min.js'));
  for (const re of FORBIDDEN) {
    assert.doesNotMatch(html, re);
  }
});

test('all static legal and support pages include entity, address, contact email, and effective date', () => {
  const pages = renderStaticPages({ assetVersion: 'test' });
  assert.deepEqual(Object.keys(pages).sort(), [
    'privacy/index.html',
    'refund/index.html',
    'support/index.html',
    'terms/index.html',
  ]);
  for (const [name, html] of Object.entries(pages)) {
    assert.ok(html.includes(SITE.legalName), `${name} missing legal entity`);
    assert.ok(html.includes(SITE.address), `${name} missing registered address`);
    assert.ok(html.includes(SITE.email), `${name} missing support email`);
    assert.ok(html.includes('June 25, 2026'), `${name} missing effective date`);
    for (const re of FORBIDDEN) {
      assert.doesNotMatch(html, re, `${name} matched forbidden pattern ${re}`);
    }
  }
  assert.ok(pages['privacy/index.html'].includes('Account Deletion Request'));
  assert.ok(pages['terms/index.html'].includes('State of Delaware'));
  assert.ok(pages['refund/index.html'].includes('reportaproblem.apple.com'));
});

test('client sources contain no legacy China/CNY/fake-metric strings and use USD pricing', async () => {
  const files = ['data.js', 'i18n.js', 'hero.jsx', 'embodied.jsx', 'constellation.jsx', 'matrix.jsx', 'account.jsx', 'app.jsx'];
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
  assert.ok(redirects.includes('/contact /support/ 301'));
});
