// Maths. A formula is written in TeX, the notation maths is usually typed in,
// and is turned into plain HTML here, while the site is built. Nothing runs in
// the reader's browser. The typesetting is done by KaTeX.
//
// Inside a sentence, between single dollar signs:
//
//   The prediction is $\hat{y} = w^T x + b$ for each row.
//
// On its own, between lines that hold only two dollar signs:
//
//   $$
//   J(w) = \frac{1}{n} \sum_{i=1}^{n} (\hat{y}_i - y_i)^2
//   $$
//
// The Markdown engine finds the dollar signs (the "math" feature, switched on
// in astro.config.mjs) and hands each formula to this plugin as a node. The
// plugin swaps the node for the formula's HTML.
//
// Mistakes stop the build with the file's name: a formula KaTeX cannot read,
// and a pair of dollar signs that is really two prices ("$5 and $10").
import { fileURLToPath } from 'node:url';
import katex from 'katex';

const fileOf = (ctx) => (ctx.fileURL ? fileURLToPath(ctx.fileURL) : 'a post');

// The engine reads HTML handed back to it as Markdown once more. Inside a
// sentence that would turn a formula's own "*", "_" or "[" into emphasis and
// links. So every punctuation mark in the formula's visible text is written as
// a character code ("*" becomes "&#42;"), which Markdown shows as the plain
// character and never as markup. Tags, and codes already there, are left alone.
const shield = (html) =>
  html.replace(/>([^<]+)</g, (_, text) => '>' + text.replace(/&[a-zA-Z0-9#]+;|[!-\/:-@\[-`{-~]/g, (m) => (m.length > 1 ? m : `&#${m.charCodeAt(0)};`)) + '<');

/** One formula as HTML. `display` is true for a formula that stands on its own. */
export function typeset(tex, display, file = 'a post') {
  let html;
  try {
    html = katex.renderToString(tex, {
      displayMode: display,
      // A formula that cannot be read is an error, not red text on the page.
      throwOnError: true,
      // Both the drawn formula and MathML, which is what a screen reader reads.
      output: 'htmlAndMathml',
    });
  } catch (error) {
    const reason = String(error.message).replace(/^KaTeX parse error: /, '');
    throw new Error(`${file}: the formula "${tex.trim().slice(0, 60)}" could not be read: ${reason}`);
  }
  // KaTeX also tucks a copy of the TeX source into the MathML. Nothing shows
  // it, and it would put raw TeX into the page's text, so it is removed. The
  // result must be one line: a line break would end the HTML early.
  return shield(html.replace(/<annotation [^>]*>[\s\S]*?<\/annotation>/g, '').replace(/\n/g, ' '));
}

export function math() {
  return {
    name: 'math',
    // A formula on its own. It becomes a block, set apart like an aside.
    math(node, ctx) {
      ctx.replaceNode(node, {
        // "raw" places the HTML as written, in .md and .mdx files alike.
        raw: `<div class="math-block">${typeset(node.value, true, fileOf(ctx))}</div>`,
        mdxExpressions: false,
      });
    },
    // A formula inside a sentence.
    inlineMath(node, ctx) {
      // A formula never starts or ends with a space. Two prices in a sentence
      // do: "$5 and $10" would otherwise quietly become the formula "5 and ".
      if (/^\s|\s$/.test(node.value)) {
        throw new Error(
          `${fileOf(ctx)}: the dollar signs around "${node.value.trim().slice(0, 40)}" were read as a formula. ` +
            'If they are prices, write each one as \\$. If it is a formula, remove the space just inside the dollar signs.',
        );
      }
      ctx.replaceNode(node, {
        raw: `<span class="math">${typeset(node.value, false, fileOf(ctx))}</span>`,
        mdxExpressions: false,
      });
    },
  };
}
