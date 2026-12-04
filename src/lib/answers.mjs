// Answers to try first. An aside whose bold label is "Answers." (the way every
// "Test yourself" section writes its answers) comes out closed: the reader sees
// only "Show answers" and taps it to open the answers, so they try the questions
// before reading them. It is the browser's own <details> element, so it opens
// and closes without any script.
//
//   > **Answers.**
//   >
//   > 1. ...
//
// becomes
//
//   <details class="answers">
//     <summary><span class="answers-show">Show answers</span><span class="answers-hide">Hide answers</span></summary>
//     <ol>...</ol>
//   </details>
//
// The two words swap in the stylesheet when the block is open. Any other aside
// is left as it is.
const LABEL = /^answers\.?$/i;

// One word of the summary: an ordinary inline node told to come out as a <span>
// with a class, as mark.mjs does for <mark>, so it works in .mdx files too.
const word = (text, className) => ({
  type: 'emphasis',
  data: { hName: 'span', hProperties: { className: [className] } },
  children: [{ type: 'text', value: text }],
});

export function answers() {
  return {
    name: 'answers',
    blockquote(node, ctx) {
      const first = node.children[0];
      if (first?.type !== 'paragraph') return;
      const label = first.children[0];
      if (label?.type !== 'strong' || !LABEL.test(ctx.textContent(label).trim())) return;

      // Whatever follows the label in its own paragraph stays, as the first
      // paragraph of the answers ("**Answers.** Try each one first." keeps
      // "Try each one first.").
      const rest = first.children.slice(1);
      const restText = rest.map((child) => ctx.textContent(child)).join('').trim();
      const summary = {
        type: 'paragraph',
        data: { hName: 'summary' },
        children: [word('Show answers', 'answers-show'), word('Hide answers', 'answers-hide')],
      };
      const lead = restText ? [{ type: 'paragraph', children: trimStart(rest) }] : [];

      ctx.replaceNode(node, {
        type: 'blockquote',
        data: { hName: 'details', hProperties: { className: ['answers'] } },
        children: [summary, ...lead, ...node.children.slice(1)],
      });
    },
  };
}

// Drop the space between the label and the words after it.
function trimStart(children) {
  const [head, ...tail] = children;
  if (head?.type === 'text') return [{ ...head, value: head.value.replace(/^\s+/, '') }, ...tail];
  return children;
}
