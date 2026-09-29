// @ts-check
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sourceInfoIntegration from './src/plugins/source-info-integration.mjs';
import sitemap from '@astrojs/sitemap';

// Enable source info in build when BUILD_DEV environment variable is set
const enableSourceInfo = process.env.BUILD_DEV === 'true';

// Official Esskay website URL.
// Set PUBLIC_SITE_URL when the site has a real domain.
const website_url = process.env.PUBLIC_SITE_URL || null;

const config = {
  integrations: [
    react(),

    sourceInfoIntegration({
      enabled: enableSourceInfo,
      hideToolbar: true,
    }),

    ...(website_url
      ? [
          sitemap({
            lastmod: new Date(),
          }),
        ]
      : []),
  ],

  vite: {
    plugins: [tailwindcss()],
  },

  devToolbar: {
    enabled: !enableSourceInfo,
  },

  ...(website_url ? { site: website_url } : {}),
};

export default defineConfig(config);