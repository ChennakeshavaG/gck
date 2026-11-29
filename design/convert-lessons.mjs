// One-off: converts the old site's Canvas Lab lessons (MDX with components)
// into plain Markdown for the new site. Kept as a record of how it was done;
// it is not part of the site and is not run by the build.
//
//   node design/convert-lessons.mjs
//
// Reads  ~/me/src/content/wiki/canvas-lab/*.mdx   (never changed)
// Writes src/content/library/canvas-lab/*.md
//
// What it changes:
//   frontmatter                      title, description, createdAt -> date; the rest dropped
//   import lines, <LessonHeader>,    removed (the site generates these now)
//   <LessonNav>
//   export const xCode = `...`       the code moves into a  ```js canvas  block
//   + <CanvasRender code={xCode}>
//   <pre>{`...`}</pre>               a  ```text  block
//   <Concept> with a diagram         its paragraphs, then the  ```text  block
//   <Concept> with only words        a quote (an aside)
//   <p>, <strong>, <em>, <code>,     Markdown
//   <a>, <ul>, <ol>, <li>, <br>
//   links to /wiki/canvas-lab/...    /library/canvas-lab/.../
//
// Anything it does not recognise is left as it was and counted in the report.
//
// NOTE: after this ran, its output was checked against the old files line by
// line and corrected by hand (merged paragraphs, one collapsed blank line in
// code). The two causes are fixed below, but do not run it again: it would
// overwrite the checked files. The Markdown files are the truth.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const FROM = join(homedir(), 'me/src/content/wiki/canvas-lab');
const TO = new URL('../src/content/library/canvas-lab/', import.meta.url).pathname;

// Old file name -> new file name. The appendix gets a number so it sorts last.
const rename = (name) => (name === 'appendix-bezier-math' ? '10-appendix-bezier-math' : name);

// The text inside a JavaScript template literal, exactly as JavaScript reads it.
const fromTemplate = (body) => new Function('return `' + body + '`')();

const decode = (s) =>
  s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');

// Removes the indentation that every line shares.
function dedent(text) {
  const lines = text.replace(/^\n+/, '').replace(/\s+$/, '').split('\n');
  const indent = Math.min(...lines.filter((l) => l.trim()).map((l) => /^ */.exec(l)[0].length));
  return lines.map((l) => l.slice(indent).replace(/\s+$/, '')).join('\n');
}

// Inline HTML to Markdown, for one run of text.
function inline(text) {
  return (
    text
      // {'{ ... }'}: a string written as a JSX expression
      .replace(/\{'((?:\\.|[^'\\])*)'\}/g, (_, s) => s.replace(/\\(.)/g, '$1'))
      .replace(/<code>([\s\S]*?)<\/code>/g, (_, code) => {
        const plain = decode(code);
        return plain.includes('`') ? '`` ' + plain + ' ``' : '`' + plain + '`';
      })
      // Markdown needs the stars to touch the words, so spaces move outside.
      .replace(/<strong>(\s*)([\s\S]*?)(\s*)<\/strong>/g, '$1**$2**$3')
      .replace(/<em>(\s*)([\s\S]*?)(\s*)<\/em>/g, '$1*$2*$3')
      .replace(/<a\s+href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, '[$2]($1)')
  );
}

// A <p>...</p> or loose text: one paragraph on one line. A <br> becomes a hard break.
const paragraph = (text) =>
  inline(text)
    .split(/<br\s*\/?>/)
    .map((part) => part.replace(/\s*\n\s*/g, ' ').trim())
    .join('\\\n');

// Block HTML to Markdown: <p>, <ul>, <ol>. Other lines are left as they are.
function blocks(text) {
  return text
    .replace(/[ \t]*<(ul|ol)>\s*([\s\S]*?)\s*<\/\1>/g, (_, kind, items) =>
      [...items.matchAll(/<li>([\s\S]*?)<\/li>/g)].map(([, item], i) => (kind === 'ol' ? `${i + 1}. ` : '- ') + paragraph(item)).join('\n'),
    )
    // Each <p> ends with a blank line, so two in a row stay two paragraphs.
    .replace(/[ \t]*<p>([\s\S]*?)<\/p>\n?/g, (_, p) => paragraph(p) + '\n\n');
}

function convert(name, source) {
  const count = { demos: 0, diagrams: 0, asides: 0, opened: 0, links: 0, paragraphs: 0 };
  const warn = [];

  // ── Frontmatter ──
  const front = /^---\n([\s\S]*?)\n---\n/.exec(source);
  const field = (key) => new RegExp(`^${key}:\\s*(.*)$`, 'm').exec(front[1])?.[1].trim();
  const head = ['---', `title: ${field('title')}`, `date: ${field('createdAt')}`];
  if (field('description')) head.push(`description: ${field('description')}`);
  head.push('---', '');
  let body = source.slice(front[0].length);

  // ── Set aside what must not be touched: fenced code blocks ──
  const kept = [];
  const keep = (text) => `\u0000${kept.push(text) - 1}\u0000`;
  body = body.replace(/^```[\s\S]*?^```[ \t]*$/gm, (fence) => keep(fence));

  // ── Demos: the code, then the component that shows it ──
  const code = {};
  body = body.replace(/^export const (\w+) = `((?:\\[\s\S]|[^\\`])*)`;[ \t]*\n/gm, (_, id, template) => {
    code[id] = fromTemplate(template).replace(/\s+$/, '');
    return '';
  });
  body = body.replace(/<CanvasRender([\s\S]*?)\/>/g, (_, attrs) => {
    const id = /code=\{(\w+)\}/.exec(attrs)?.[1];
    if (!code[id]) {
      warn.push(`demo with no code: ${id}`);
      return _;
    }
    const title = /title="([^"]*)"/.exec(attrs)?.[1] ?? 'Demo';
    const size = `${/width=\{(\d+)\}/.exec(attrs)?.[1] ?? 500}x${/height=\{(\d+)\}/.exec(attrs)?.[1] ?? 300}`;
    const flags = [/\bfluid\b/.test(attrs) && 'fluid', /\breadonly\b/.test(attrs) && 'readonly', /\bhideCode\b/.test(attrs) && 'hide-code'].filter(Boolean);
    if (code[id].includes('```')) warn.push(`demo code contains a fence: ${id}`);
    count.demos++;
    const quote = title.includes('"') ? "'" : '"';
    return keep(['```js canvas title=' + quote + title + quote + ' size=' + size + (flags.length ? ' ' + flags.join(' ') : ''), code[id], '```'].join('\n'));
  });

  // ── Text diagrams ──
  body = body.replace(/[ \t]*<pre>\{`((?:\\[\s\S]|[^\\`])*)`\}<\/pre>/g, (_, template) => {
    count.diagrams++;
    return '\n\n' + keep('```text\n' + dedent(fromTemplate(template)) + '\n```') + '\n\n';
  });

  // ── Things the site now generates ──
  body = body.replace(/^import .*\n/gm, '').replace(/<LessonHeader[^>]*\/>\n?/g, '').replace(/<LessonNav[\s\S]*?\/>\n?/g, '');

  // ── Concept boxes ──
  body = body.replace(/<Concept(\s+variant="note")?>\n?([\s\S]*?)<\/Concept>/g, (_, note, inner) => {
    const text = inline(blocks(inner))
      .split('\n')
      .map((line) => line.replace(/^[ \t]+/, ''))
      .join('\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
    // With a diagram inside, the box is opened up: its words, then the diagram.
    if (/\u0000\d+\u0000/.test(text)) {
      count.opened++;
      return text;
    }
    count.asides++;
    return text
      .split('\n')
      .map((line) => (line ? '> ' + line : '>'))
      .join('\n');
  });

  // ── The rest of the page ──
  count.paragraphs = (body.match(/<p>/g) ?? []).length;
  body = inline(blocks(body));

  // ── Links to other lessons ──
  body = body.replace(/\/wiki\/canvas-lab(?:\/([\w-]+))?\/?(#[\w-]+)?(?=[)"\s])/g, (_, lesson, hash = '') => {
    count.links++;
    return `/library/canvas-lab/${lesson ? rename(lesson) + '/' : ''}${hash}`;
  });

  // ── Put the kept blocks back, tidy blank lines ──
  // Blank lines are tidied first, so that blank lines inside code are left alone.
  body = body.replace(/\n{3,}/g, '\n\n').replace(/\u0000(\d+)\u0000/g, (_, i) => kept[i]).trim();

  // ── Report what is left over ──
  const outside = body.replace(/^```[\s\S]*?^```[ \t]*$/gm, '').replace(/`[^`\n]*`/g, '');
  const tags = [...outside.matchAll(/<\/?([A-Za-z][\w-]*)/g)].map((m) => m[1]);
  const left = [...new Set(tags)].filter((tag) => !['mark'].includes(tag));
  if (left.length) warn.push(`HTML left in place: ${left.join(', ')}`);
  const mermaid = (body.match(/^```mermaid/gm) ?? []).length;
  if (mermaid) warn.push(`${mermaid} Mermaid diagram(s) to redraw by hand`);

  return { text: head.join('\n') + '\n' + body + '\n', count, warn };
}

mkdirSync(TO, { recursive: true });
const total = {};
for (const file of readdirSync(FROM).filter((f) => f.endsWith('.mdx') && f !== 'index.mdx').sort()) {
  const name = file.replace(/\.mdx$/, '');
  const { text, count, warn } = convert(name, readFileSync(join(FROM, file), 'utf8'));
  writeFileSync(join(TO, rename(name) + '.md'), text);
  for (const [key, n] of Object.entries(count)) total[key] = (total[key] ?? 0) + n;
  console.log(`${rename(name)}.md`, JSON.stringify(count), warn.length ? '\n   ! ' + warn.join('\n   ! ') : '');
}
console.log('total', JSON.stringify(total));
