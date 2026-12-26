// Post-export step: adds per-route head tags from head.json, then the Content-Security-Policy,
// the referrer meta and the theme-before-paint script to every built page. Hashes are computed from each page's own inline blocks.
//
// shortcut: string insertion before </head>, not an HTML parser; fine for generated Expo output,
// upgrade if the export ever emits a second </head> or pre-existing title tags per route.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const root = path.join(__dirname, '..');
const dist = path.join(root, 'dist');
const routes = JSON.parse(fs.readFileSync(path.join(root, 'head.json'), 'utf8'));
const themeInit = fs.readFileSync(path.join(__dirname, 'theme-init.js'), 'utf8').trim();

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const fileFor = (route) => path.join(dist, route === '/' ? 'index.html' : `${route.replace(/^\//, '')}.html`);
const sha = (body) => `'sha256-${crypto.createHash('sha256').update(body, 'utf8').digest('base64')}'`;

// Same directives as the security plan (docs/security/01-security-hardening-plan.md, item 4).
// Only the inline script and style blocks listed by hash are allowed; inline style attributes are allowed
// because they cannot be hashed and they only set CSS.
function policyFor(html) {
  const scriptHashes = [];
  const styleHashes = [];
  for (const m of html.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g)) {
    const type = (m[1].match(/\btype="([^"]+)"/) || [])[1];
    if (type && type !== 'text/javascript' && type !== 'module') continue; // data blocks such as JSON-LD do not run
    scriptHashes.push(sha(m[2]));
  }
  for (const m of html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)) styleHashes.push(sha(m[1]));
  return [
    "default-src 'self'",
    ["script-src 'self'", ...scriptHashes].join(' '),
    ["style-src 'self'", ...styleHashes].join(' '),
    "style-src-attr 'unsafe-inline'",
    "font-src 'self'",
    "connect-src 'self' https://api.github.com https://dev.to",
    "img-src 'self' data:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'none'",
  ].join('; ');
}

for (const [route, meta] of Object.entries(routes)) {
  const file = fileFor(route);
  let html = fs.readFileSync(file, 'utf8');
  if (/<title[\s>]/.test(html)) throw new Error(`${file} already has a <title>`);
  if (html.split('</head>').length !== 2) throw new Error(`${file} must contain exactly one </head>`);
  if (html.split('<head>').length !== 2) throw new Error(`${file} must contain exactly one <head>`);

  // Site icons from public/ (same files as the original site). Expo's generic favicon.ico link is removed below.
  const ICONS =
    '<link rel="icon" href="/favicon.svg" type="image/svg+xml"/>' +
    '<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png"/>' +
    '<link rel="apple-touch-icon" href="/apple-touch-icon.png"/>';
  const tags =
    `<title>${esc(meta.title)}</title>` +
    `<meta name="description" content="${esc(meta.description)}"/>` +
    `<link rel="canonical" href="${esc(meta.canonical)}"/>` + ICONS + (meta.extra || '');
  html = html.replace(/<link rel="icon" href="\/favicon\.ico"\/>/g, '');
  html = html.replace('</head>', `${tags}</head>`);

  // Theme script goes first so policyFor() sees and hashes it; the policy meta then goes before it.
  html = html.replace('<head>', `<head><script>${themeInit}</script>`);
  const csp = `<meta http-equiv="Content-Security-Policy" content="${esc(policyFor(html))}"/>` +
    '<meta name="referrer" content="strict-origin-when-cross-origin"/>';
  html = html.replace('<head>', `<head>${csp}`);

  fs.writeFileSync(file, html);
  console.log(`head tags and CSP added: ${route}`);
}

// Files the export creates that must not ship (the sitemap page and the not-found fallback).
for (const extra of ['_sitemap.html', '+not-found.html']) fs.rmSync(path.join(dist, extra), { force: true });
