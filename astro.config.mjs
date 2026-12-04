// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import { codeBar } from './src/lib/shiki-code-bar.mjs';
import { figures } from './src/lib/figures.mjs';
import { mark } from './src/lib/mark.mjs';
import { math } from './src/lib/math.mjs';
import { answers } from './src/lib/answers.mjs';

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
  // The Atelier page is reachable by its address but is not advertised.
  integrations: [mdx(), sitemap({ filter: (page) => !page.includes('/atelier/') })],
  markdown: {
    // Astro's own Markdown engine, with four additions: figures
    // (src/lib/figures.mjs), the ==marker== (src/lib/mark.mjs), maths
    // (src/lib/math.mjs) and answers that open on a tap (src/lib/answers.mjs).
    // The "math" feature makes the engine pick out formulas written between
    // dollar signs; math() turns them into HTML.
    processor: satteri({ features: { math: true }, mdastPlugins: [figures(), mark(), math(), answers()] }),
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
