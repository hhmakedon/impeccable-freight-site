import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const astro = join(root, 'node_modules', 'astro', 'bin', 'astro.mjs');
const dist = join(root, 'dist');
const staging = mkdtempSync(join(root, '.comparison-build-'));
const deployment = new URL(process.env.PUBLIC_SITE_URL || 'http://localhost:4321/');
deployment.pathname = deployment.pathname.replace(/\/*$/, '/');

function filesUnder(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? filesUnder(path) : [path];
  });
}

function redirectPage(url) {
  return `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Impeccable Freight · Site 1</title>
<link rel="canonical" href="${url.href}">
<noscript><meta http-equiv="refresh" content="0; url=${url.pathname}"></noscript>
<script>location.replace(${JSON.stringify(url.pathname)} + location.search + location.hash);</script>
<p><a href="${url.pathname}">Open Impeccable Freight Site 1</a></p>
</html>
`;
}

try {
  for (const number of [1, 2, 3]) {
    const source = number === 1 ? root : join(root, 'variants', 'site2');
    const name = `site${number}`;
    const url = new URL(`${name}/`, deployment);
    execFileSync(process.execPath, [astro, 'build', '--root', source, '--outDir', join(staging, name)], {
      cwd: root,
      env: { ...process.env, PUBLIC_SITE_URL: url.href, PUBLIC_FREIGHT_THEME: number === 3 ? 'light' : 'dark' },
      stdio: 'inherit',
    });
  }

  const original = join(staging, 'site1');
  for (const file of filesUnder(original)) {
    const path = relative(original, file);
    const output = join(staging, path);
    mkdirSync(dirname(output), { recursive: true });
    if (path.endsWith('.html') && path !== '404.html') {
      const page = path.split(sep).join('/').replace(/index\.html$/, '');
      writeFileSync(output, redirectPage(new URL(`site1/${page}`, deployment)));
    } else {
      copyFileSync(file, output);
    }
  }

  rmSync(dist, { recursive: true, force: true });
  renameSync(staging, dist);
} finally {
  rmSync(staging, { recursive: true, force: true });
}
