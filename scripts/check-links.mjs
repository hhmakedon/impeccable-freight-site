// Crawls built HTML in dist/ and verifies every internal href/src resolves to a file.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
const dist = new URL('../dist/', import.meta.url).pathname;
const base = new URL(process.env.PUBLIC_SITE_URL || 'http://localhost/').pathname.replace(/\/$/, '');
const files = [];
const walk = (d) => readdirSync(d).forEach((f) => { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && files.push(p); });
walk(dist);
const resolve = (u) => {
  const path = decodeURIComponent(u.split('#')[0].split('?')[0]);
  if (!path) return true;
  if (base && path !== base && !path.startsWith(`${base}/`)) return false;
  const p = join(dist, path.slice(base.length));
  return existsSync(p) && statSync(p).isFile() || existsSync(join(p, 'index.html')) || existsSync(p + '.html');
};
let bad = 0, checked = 0;
for (const f of files) {
  const html = readFileSync(f, 'utf8');
  for (const m of html.matchAll(/\s(?:href|src|action)="([^"]+)"/g)) {
    const u = m[1];
    if (!u.startsWith('/') || u.startsWith('//')) continue;
    checked++;
    if (!resolve(u)) { bad++; console.log(`BROKEN  ${f.replace(dist, '/')}  ->  ${u}`); }
  }
  for (const m of html.matchAll(/href="#([^"]+)"/g)) {
    if (!html.includes(`id="${m[1]}"`)) { bad++; console.log(`BROKEN ANCHOR  ${f.replace(dist, '/')}  ->  #${m[1]}`); }
  }
}
console.log(`${files.length} pages, ${checked} internal links checked, ${bad} broken`);
process.exit(bad ? 1 : 0);
