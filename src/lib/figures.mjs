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
// "Figures" heading and the code blocks from the end of the page.
import { fileURLToPath } from 'node:url';

const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const nameOf = (meta) => /(?:^|\s)figure=([\w-]+)/.exec(meta ?? '')?.[1];

export function figures() {
  return {
    name: 'figures',
    before(root, ctx) {
      const file = ctx.fileURL ? fileURLToPath(ctx.fileURL) : 'a post';
      const blocks = root.children.filter((node) => node.type === 'code');
      const places = blocks.filter((node) => node.lang === 'figure');
      const sources = blocks.filter((node) => node.lang === 'html' && nameOf(node.meta));
      if (!places.length && !sources.length) return;

      const code = new Map(sources.map((node) => [nameOf(node.meta), node.value]));
      const used = new Set();

      for (const place of places) {
        const [first, ...rest] = place.value.split('\n');
        const name = first.trim();
        const caption = rest.join(' ').trim();
        if (!code.has(name)) {
          throw new Error(`${file}: the figure "${name}" is used, but there is no \`\`\`html figure=${name} block in the file.`);
        }
        used.add(name);
        ctx.replaceNode(place, {
          type: 'html',
          value:
            `<figure class="figure" id="figure-${name}">\n${code.get(name)}\n` +
            (caption ? `<figcaption>${escapeHtml(caption)}</figcaption>\n` : '') +
            `</figure>`,
        });
      }

      for (const name of code.keys()) {
        if (!used.has(name)) console.warn(`[figures] ${file}: the figure "${name}" is written but never used.`);
      }

      // Take the code blocks, and the "Figures" heading above them, off the page.
      for (const source of sources) ctx.removeNode(source);
      for (const node of root.children) {
        if (node.type === 'heading' && ctx.textContent(node).trim().toLowerCase() === 'figures') ctx.removeNode(node);
      }
    },
  };
}
