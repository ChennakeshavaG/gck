// Every Markdown file under src/content/ is one entry in one collection.
// Where a file sits decides where it appears; see src/lib/tree.ts.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const content = defineCollection({
  loader: glob({
    base: './src/content',
    // Every Markdown file, except drafts: a file or folder whose name starts with "_".
    pattern: ['**/*.{md,mdx}', '!**/_*', '!**/_*/**'],
    // The id is the file's path without its extension, lower-cased, spaces as hyphens.
    // An index file keeps "/index" on the end, so tree.ts can tell it from a post and
    // can spot foo.md and foo/index.md wanting the same address.
    generateId: ({ entry }) =>
      entry
        .replace(/\.mdx?$/, '')
        .toLowerCase()
        .replace(/\s+/g, '-'),
  }),
  schema: z.object({
    title: z.string(),
    // Required on posts, not used on index files. tree.ts checks this, because
    // the schema cannot tell the two apart.
    date: z.coerce.date().optional(),
    description: z.string().optional(),
    edited: z.coerce.date().optional(),
  }),
});

export const collections = { content };
