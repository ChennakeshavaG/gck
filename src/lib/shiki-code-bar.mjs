// Runs on every highlighted code block and wraps it in one of two frames:
//
//   a canvas demo   a block written as  ```js canvas title="..." size=500x240
//                   becomes <figure class="demo">; src/scripts/playground.js
//                   adds the canvas and the word controls in the browser
//   ordinary code   gets a bar with the language name and a Copy word
//
// Text diagrams and verse are left bare: they are not code, so they get no bar.
const BARE = new Set(['text', 'txt', 'plaintext', 'plain', 'verse', '']);

const el = (tagName, properties, children) => ({ type: 'element', tagName, properties, children });
const text = (value) => ({ type: 'text', value });

// Only JavaScript can be a demo: the playground runs the code in the browser.
const DEMO_LANGS = new Set(['js', 'javascript']);
// title="..." or title='...'
const TITLE = /(?:^|\s)title=(?:"([^"]*)"|'([^']*)')/;

// Reads the words after the language: canvas, title="...", size=WxH, and flags.
// ("stack" is accepted because the old site's demos carry it; every demo is
// stacked now, so it changes nothing.)
export function readDemo(lang, meta) {
  if (!DEMO_LANGS.has(lang)) return null;
  const title = TITLE.exec(meta);
  const words = meta.replace(TITLE, ' ').split(/\s+/).filter(Boolean);
  if (!words.includes('canvas')) return null;
  const size = /^size=(\d+)x(\d+)$/i.exec(words.find((word) => /^size=/i.test(word)) ?? '');
  return {
    title: title?.[1] ?? title?.[2] ?? 'Demo',
    size: size ? `${size[1]}x${size[2]}` : '500x300',
    flags: words.filter((word) => ['fluid', 'readonly', 'hide-code'].includes(word)).join(' '),
  };
}

export function codeBar() {
  return {
    name: 'code-bar',
    root(root) {
      const lang = this.options.lang ?? '';
      const demo = readDemo(lang, this.options.meta?.__raw ?? '');
      if (demo) {
        root.children = [
          el('figure', { class: 'demo', 'data-title': demo.title, 'data-size': demo.size, 'data-flags': demo.flags }, root.children),
        ];
        return;
      }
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
