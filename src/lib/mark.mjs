// The marker. Writing ==some words== in a post draws the yellow marker over
// them, the same as writing <mark>some words</mark> by hand.
//
// The two equals signs must touch the words on both sides, so ordinary text
// such as "a == b" is left alone.
const PATTERN = /==(?=\S)([^=]+?)(?<=\S)==/g;
const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function mark() {
  return {
    name: 'mark',
    text(node, ctx) {
      if (!node.value.includes('==')) return;
      const parts = node.value.split(PATTERN); // plain, marked, plain, marked, ...
      if (parts.length === 1) return;
      ctx.replaceNode(
        node,
        parts
          .map((part, i) => (i % 2 ? { type: 'html', value: `<mark>${escapeHtml(part)}</mark>` } : { type: 'text', value: part }))
          .filter((part) => part.value !== ''),
      );
    },
  };
}
