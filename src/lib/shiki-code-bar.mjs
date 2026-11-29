// Wraps each highlighted code block in a frame with a bar that shows the
// language and a Copy word. Text diagrams and verse are left bare: they are
// not code, so they get no bar.
const BARE = new Set(['text', 'txt', 'plaintext', 'plain', 'verse', '']);

const el = (tagName, properties, children) => ({ type: 'element', tagName, properties, children });
const text = (value) => ({ type: 'text', value });

export function codeBar() {
  return {
    name: 'code-bar',
    root(root) {
      const lang = this.options.lang ?? '';
      if (BARE.has(lang)) return;
      root.children = [
        el('div', { class: 'code' }, [
          el('div', { class: 'code-bar' }, [
            el('span', { class: 'label' }, [text(lang)]),
            el('button', { type: 'button', class: 'label word', 'data-copy': '' }, [text('Copy')]),
          ]),
          ...root.children,
        ]),
      ];
    },
  };
}
