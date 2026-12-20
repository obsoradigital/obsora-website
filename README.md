# Obsora Digital

Static website for obsoradigital.com, deployed on Vercel. Plain HTML, CSS and vanilla JS. No server code, database or admin panel.

## Structure
- `public/` the deployable site (pages, `assets/`, `robots.txt`, `sitemap.xml`).
- `src/site.js`, `src/site.css` readable sources. Edit these, not the minified files in `public/assets/`.
- `scripts/build.mjs` minifies the sources into `public/assets/`.
- `scripts/stamp-assets.mjs` adds `?v=<hash>` cache-busting to asset links in every page.

## Workflow
```
npm install
npm run build   # minify src -> public/assets and refresh cache-busting hashes
npm run dev     # preview at http://localhost:8000
```
## Deploy (GitHub + Vercel)
Push to GitHub; Vercel builds on every push using `vercel.json` (build `npm run build`, output `public`). Headers, redirects and the social subdomain redirects live in `vercel.json`. The domain is registered at Hostinger and its DNS points to Vercel.
