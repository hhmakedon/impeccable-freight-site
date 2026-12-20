// @ts-check
import { defineConfig } from 'astro/config';
import { site } from './src/config.ts';

const deployment = new URL(process.env.PUBLIC_SITE_URL || site.url);

export default defineConfig({
  site: deployment.origin,
  base: deployment.pathname,
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
