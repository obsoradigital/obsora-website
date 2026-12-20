// Cache-busting: run `npm run stamp` after editing public/assets/site.css or site.js.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
const pub = new URL('../public/', import.meta.url).pathname;
const hash = f => createHash('sha256').update(readFileSync(join(pub, f))).digest('hex').slice(0, 8);
const v = Object.fromEntries(['site.css', 'site.js'].map(n => ['assets/' + n, hash('assets/' + n)]));
const ic = hash('assets/icons.svg'), tl = hash('assets/tools.svg');
const walk = d => readdirSync(d).flatMap(n => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : []; });
let n = 0;
for (const f of walk(pub)) {
  let h = readFileSync(f, 'utf8'); const o = h;
  for (const [a, x] of Object.entries(v)) h = h.replace(new RegExp(`/${a.replace('.', '\\.')}(\\?v=[0-9a-f]+)?(?=")`, 'g'), `/${a}?v=${x}`);
  h = h.replace(/\/assets\/icons\.svg(\?v=[0-9a-f]+)?(?=#)/g, `/assets/icons.svg?v=${ic}`);
  h = h.replace(/\/assets\/tools\.svg(\?v=[0-9a-f]+)?(?=#)/g, `/assets/tools.svg?v=${tl}`);
  if (h !== o) { writeFileSync(f, h); n++; }
}
console.log('stamped', n, 'pages', v);
