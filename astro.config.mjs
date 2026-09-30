// @ts-check
import { defineConfig } from 'astro/config';

// CS/Onboarding Prompt Field Kit — static site, no adapter, no backend.
// `site` is the deployed origin (canonical URLs / sitemap base).
export default defineConfig({
  site: 'https://cs-prompt-field-kit.smartbusinessaillc.workers.dev',
  base: '/',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
});
