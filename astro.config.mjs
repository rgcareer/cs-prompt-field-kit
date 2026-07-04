// @ts-check
import { defineConfig } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';

// CS/Onboarding Prompt Field Kit — static site, no adapter, no backend.
// `site` is a placeholder; set to the real domain before publish.
export default defineConfig({
  site: 'https://getsmartai.ai',
  base: '/',
  trailingSlash: 'ignore',

  build: {
    format: 'directory',
  },

  adapter: cloudflare(),
});