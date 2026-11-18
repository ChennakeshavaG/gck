// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Final domain. Used for canonical URLs, the sitemap and the RSS feed.
  site: 'https://gck.sh',
  // Every page is plain HTML generated at build time. No server.
  output: 'static',
  // src/pages/design/ holds working specimens; keep them out of the sitemap.
  integrations: [mdx(), sitemap({ filter: (page) => !page.includes('/design/') })],
  markdown: {
    // Code colours come from CSS variables in global.css instead of a fixed
    // theme, so highlighted code follows the light and dark palettes.
    shikiConfig: { theme: 'css-variables' },
  },
});
