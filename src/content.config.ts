// Every Markdown file under src/content/ is one entry in one collection.
// Where a file sits decides where it appears; see src/lib/tree.ts.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// A date as written in a file: 2026-11-29, bare or in quotes. An empty
// "date:", a bare number or true/false is refused, so a slip cannot quietly
// become 1 January 1970.
const day = z
  .union([z.date(), z.string().trim().min(1)], { error: 'must be a date such as 2026-11-29' })
  .pipe(z.coerce.date({ error: 'must be a date such as 2026-11-29' }));

const content = defineCollection({
  loader: glob({
    // The tests point this at small sample folders; the site always uses src/content.
    base: process.env.GCK_CONTENT ?? './src/content',
    // Every Markdown file, except drafts (a file or folder whose name starts
    // with "_") and the CLAUDE.md notes that guide whoever writes here.
    pattern: ['**/*.{md,mdx}', '!**/_*', '!**/_*/**', '!**/CLAUDE.md'],
    // The id is the file's path without its extension, made safe to use as an
    // address: lower-cased, and anything that is not a letter, a digit, "_" or
    // "-" becomes a hyphen ("C# notes?.md" gives "c-notes").
    // An index file keeps "/index" on the end, so tree.ts can tell it from a post and
    // can spot foo.md and foo/index.md wanting the same address.
    generateId: ({ entry }) =>
      entry
        .replace(/\.mdx?$/, '')
        .toLowerCase()
        .split('/')
        .map((part) => part.replace(/[^\p{L}\p{N}_-]+/gu, '-').replace(/^-+|-+$/g, '') || '-')
        .join('/'),
  }),
  schema: z.object({
    title: z.string(),
    // Required on posts, not used on index files. tree.ts checks this, because
    // the schema cannot tell the two apart.
    date: day.optional(),
    description: z.string().optional(),
    edited: day.optional(),
  }),
});

export const collections = { content };
