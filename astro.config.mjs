// @ts-check

import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sourceInfoIntegration from './src/plugins/source-info-integration.mjs';
import sitemap from '@astrojs/sitemap';
import b12Context from './src/b12Context.json';

// Enable source info in build when BUILD_DEV environment variable is set
const enableSourceInfo = process.env.BUILD_DEV === 'true';

// https://astro.build/config
const { website_url = null } = b12Context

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