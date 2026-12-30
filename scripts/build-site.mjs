import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const astro = join(root, 'node_modules', 'astro', 'bin', 'astro.mjs');
const dist = join(root, 'dist');
const staging = mkdtempSync(join(root, '.site-build-'));
const deployment = new URL(process.env.PUBLIC_SITE_URL || 'http://localhost:4321/');
deployment.pathname = deployment.pathname.replace(/\/*$/, '/');
const siteUrl = new URL('site1/', deployment);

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
<title>Impeccable Freight</title>
<link rel="canonical" href="${url.href}">
<noscript><meta http-equiv="refresh" content="0; url=${url.pathname}"></noscript>
<script>location.replace(${JSON.stringify(url.pathname)} + location.search + location.hash);</script>
<p><a href="${url.pathname}">Open Impeccable Freight</a></p>
</html>
`;
}

try {
  const original = join(staging, 'site1');
  execFileSync(process.execPath, [astro, 'build', '--outDir', original], {
    cwd: root,
    env: { ...process.env, PUBLIC_SITE_URL: siteUrl.href },
    stdio: 'inherit',
  });
  for (const file of filesUnder(original)) {
    const path = relative(original, file);
    const output = join(staging, path);
    mkdirSync(dirname(output), { recursive: true });
    if (path.endsWith('.html') && path !== '404.html') {
      const page = path.split(sep).join('/').replace(/index\.html$/, '');
      writeFileSync(output, redirectPage(new URL(page, siteUrl)));
    } else {
      copyFileSync(file, output);
    }
  }

  rmSync(dist, { recursive: true, force: true });
  renameSync(staging, dist);
} finally {
  rmSync(staging, { recursive: true, force: true });
}
