// Minifies src/site.js and src/site.css into public/assets/ (sources stay readable in src/).
import { build } from 'esbuild';
import { statSync } from 'node:fs';
const o = { minify: true, legalComments: 'none', logLevel: 'warning' };
await build({ ...o, entryPoints: ['src/site.js'], outfile: 'public/assets/site.js', target: 'es2020' });
await build({ ...o, entryPoints: ['src/site.css'], outfile: 'public/assets/site.css', target: ['chrome100', 'safari15', 'firefox100'] });
for (const f of ['site.js', 'site.css']) console.log(f, (statSync('public/assets/' + f).size / 1024).toFixed(1), 'KiB');
