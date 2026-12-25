// Adds <title>, description and canonical to each exported route, from head.json.
// shortcut: string insertion before </head>, not an HTML parser; fine for generated Expo output,
// upgrade if the export ever emits a second </head> or pre-existing title tags per route.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const dist = path.join(root, 'dist');
const routes = JSON.parse(fs.readFileSync(path.join(root, 'head.json'), 'utf8'));

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

for (const [route, meta] of Object.entries(routes)) {
  const file = path.join(dist, route === '/' ? 'index.html' : `${route.replace(/^\//, '')}.html`);
  let html = fs.readFileSync(file, 'utf8');
  if (/<title[\s>]/.test(html)) throw new Error(`${file} already has a <title>`);
  if (html.split('</head>').length !== 2) throw new Error(`${file} must contain exactly one </head>`);
  const tags =
    `<title>${esc(meta.title)}</title>` +
    `<meta name="description" content="${esc(meta.description)}"/>` +
    `<link rel="canonical" href="${esc(meta.canonical)}"/>`;
  html = html.replace('</head>', `${tags}</head>`);
  fs.writeFileSync(file, html);
  console.log(`head tags added: ${route}`);
}
