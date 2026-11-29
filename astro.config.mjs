// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import { codeBar } from './src/lib/shiki-code-bar.mjs';
import { figures } from './src/lib/figures.mjs';
import { mark } from './src/lib/mark.mjs';

export default defineConfig({
  // Final domain. Used for canonical URLs, the sitemap and the RSS feed.
  site: 'https://gck.sh',
  // Every page is plain HTML generated at build time. No server.
  output: 'static',
  // Every address ends with a slash.
  trailingSlash: 'always',
  // Fetches a linked page just before it is needed (on touch or hover), so it
  // opens without a wait. This is not the client router: pages still load whole.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  // src/pages/design/ holds working specimens; keep them out of the sitemap.
  integrations: [mdx(), sitemap({ filter: (page) => !page.includes('/design/') })],
  markdown: {
    // Astro's own Markdown engine, with two additions: figures (src/lib/figures.mjs)
    // and the ==marker== (src/lib/mark.mjs).
    processor: satteri({ mdastPlugins: [figures(), mark()] }),
    shikiConfig: {
      // Code colours come from CSS variables in global.css instead of a fixed
      // theme, so highlighted code follows the light and dark palettes.
      theme: 'css-variables',
      // A "verse" block is plain text to the highlighter; the stylesheet sets it as a poem.
      langAlias: { verse: 'text' },
      // Adds the language label and Copy to each code block.
      transformers: [codeBar()],
    },
  },
});
