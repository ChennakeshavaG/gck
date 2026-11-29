// The marker. Writing ==some words== in a post draws the yellow marker over
// them, the same as writing <mark>some words</mark> by hand.
//
// The equals signs must touch the words on the inside and stand clear of
// letters, digits and other equals signs on the outside. So comparisons in
// prose ("x==1 and y==2", "a == b") and addresses ("?a==b==c") are left alone.
const PATTERN = /(?<![\w=])==(?=\S)([^=]+?)(?<=\S)==(?![\w=])/g;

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
          // A marked part is an ordinary inline node that is told to come out
          // as <mark>. Its words stay real text, so a heading's link name still
          // includes them, and it works in .mdx files too.
          .map((part, i) =>
            i % 2 ? { type: 'emphasis', data: { hName: 'mark' }, children: [{ type: 'text', value: part }] } : { type: 'text', value: part },
          )
          .filter((part) => part.type !== 'text' || part.value !== ''),
      );
    },
  };
}
