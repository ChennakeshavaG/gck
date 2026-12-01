// Figures. A post's diagrams live in the post's own file, at the bottom, so
// the prose reads cleanly from top to bottom and everything stays in one place.
//
// Where the figure should appear, the post has a small block: the figure's
// name on the first line, its caption on the rest.
//
//   ```figure
//   queue
//   The life of a process under round-robin.
//   ```
//
// At the bottom of the file, under a "## Figures" heading, sits the code for
// each one: an html block whose first line carries the same name.
//
//   ```html figure=queue
//   <svg viewBox="0 0 360 170"> ... </svg>
//   ```
//
// This plugin runs once per file before anything else. It puts each figure's
// code where its block is, inside a frame with the caption, and removes the
// code blocks, and the "Figures" heading that sits directly above them, from
// the end of the page.
//
// Mistakes stop the build with the file's name: a figure that is used but not
// written, used twice, written twice, placed inside a list or a quote, or with
// a blank line in its code.
//
// Why a blank line matters: the figure's code is handed back to the Markdown
// engine as HTML, and Markdown ends a block of HTML at the first blank line.
// Everything after it is read as Markdown again, so an indented SVG line turns
// into a code block and a script shows as text. Nothing else would notice.
import { fileURLToPath } from 'node:url';

const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// The name after "figure=": letters, digits, dots, hyphens and underscores.
const nameOf = (meta) => /(?:^|\s)figure=([\w.-]+)/.exec(meta ?? '')?.[1];
const fileOf = (ctx) => (ctx.fileURL ? fileURLToPath(ctx.fileURL) : 'a post');

export function figures() {
  return {
    name: 'figures',
    before(root, ctx) {
      const file = fileOf(ctx);
      const nodes = root.children;
      const places = nodes.filter((node) => node.type === 'code' && node.lang === 'figure');
      const sources = nodes.filter((node) => node.type === 'code' && node.lang === 'html' && nameOf(node.meta));
      if (!places.length && !sources.length) return;

      const code = new Map();
      for (const source of sources) {
        const name = nameOf(source.meta);
        if (code.has(name)) throw new Error(`${file}: the figure "${name}" is written twice. Give each \`\`\`html figure=... block its own name.`);
        const blank = source.value.split('\n').findIndex((line) => line.trim() === '');
        if (blank !== -1) {
          throw new Error(
            `${file}: the figure "${name}" has a blank line in its code (line ${blank + 1} of the block). ` +
              'Remove it, or put a comment on that line: a blank line ends the figure early, and the rest shows as text.',
          );
        }
        code.set(name, source.value);
      }

      const used = new Set();
      for (const place of places) {
        const [first, ...rest] = place.value.split('\n');
        const name = first.trim();
        const caption = rest.join(' ').trim();
        if (!name) throw new Error(`${file}: a \`\`\`figure block is empty. Its first line must be the figure's name.`);
        if (!code.has(name)) {
          throw new Error(`${file}: the figure "${name}" is used, but there is no \`\`\`html figure=${name} block in the file.`);
        }
        if (used.has(name)) {
          throw new Error(`${file}: the figure "${name}" is used twice. A figure can appear once; write a second one under another name.`);
        }
        used.add(name);
        ctx.replaceNode(place, {
          // "raw" places the HTML as written, in .md and .mdx files alike.
          raw:
            `<figure class="figure" id="fig-${name}">\n${code.get(name)}\n` +
            (caption ? `<figcaption>${escapeHtml(caption)}</figcaption>\n` : '') +
            `</figure>`,
          mdxExpressions: false,
        });
      }

      for (const name of code.keys()) {
        if (!used.has(name)) console.warn(`[figures] ${file}: the figure "${name}" is written but never used.`);
      }

      // Take the code blocks off the page, and a "Figures" heading only when
      // it sits directly above one of them. A heading called Figures anywhere
      // else in the post is the author's own and is left alone.
      for (const source of sources) {
        const above = nodes[nodes.indexOf(source) - 1];
        if (above?.type === 'heading' && ctx.textContent(above).trim().toLowerCase() === 'figures') ctx.removeNode(above);
        ctx.removeNode(source);
      }
    },

    // The hook above only looks at the top level of the post and has already
    // replaced every figure block it found there. One that is still here is
    // inside a list or a quote, where it would silently show as plain text.
    code(node, ctx) {
      if (node.lang === 'figure') {
        throw new Error(`${fileOf(ctx)}: a \`\`\`figure block is inside a list or a quote. Move it out to stand on its own.`);
      }
    },
  };
}
