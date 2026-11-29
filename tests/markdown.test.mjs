// Fast checks of the three Markdown add-ons, with no site build.
//   node --test tests/markdown.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { markdownToHtml, mdxToJs } from 'satteri';
import { mark } from '../src/lib/mark.mjs';
import { figures } from '../src/lib/figures.mjs';
import { readDemo } from '../src/lib/shiki-code-bar.mjs';

const html = (markdown) => markdownToHtml(markdown, { mdastPlugins: [figures(), mark()] }).html.trim();

test('marker: marks words between ==', () => {
  assert.equal(html('a ==b c== d'), '<p>a <mark>b c</mark> d</p>');
  assert.equal(html('(==x==), ==y==.'), '<p>(<mark>x</mark>), <mark>y</mark>.</p>');
});

test('marker: leaves comparisons, addresses and code alone', () => {
  assert.equal(html('if x==1 and y==2 then'), '<p>if x==1 and y==2 then</p>');
  assert.equal(html('a == b and c == d'), '<p>a == b and c == d</p>');
  assert.match(html('see https://x.com/?a==b==c ok'), />https:\/\/x\.com\/\?a==b==c</);
  assert.equal(html('`x ==y== z`'), '<p><code>x ==y== z</code></p>');
  assert.match(html('```js\na ==b== c\n```'), /a ==b== c/);
});

test('marker: escapes what it wraps, and works in .mdx', () => {
  assert.equal(html('==a < b & c=='), '<p><mark>a &lt; b &amp; c</mark></p>');
  assert.match(mdxToJs('a ==b== c', { mdastPlugins: [mark()] }).code, /mark/);
});

const FIGURE = '```figure\nq\nA <caption> & more\n```\n\n## Figures\n\n```html figure=q\n<svg id="s"/>\n```';

test('figure: placed where it is named, code and heading removed', () => {
  const out = html('Before.\n\n' + FIGURE);
  assert.match(out, /<figure class="figure" id="fig-q">\s*<svg id="s"\/>/);
  assert.match(out, /<figcaption>A &lt;caption&gt; &amp; more<\/figcaption>/);
  assert.doesNotMatch(out, /Figures/);
  assert.doesNotMatch(out, /<pre/);
});

test("figure: the author's own Figures heading is kept", () => {
  const out = html('## Figures\n\nThe quarterly figures.\n\n' + FIGURE);
  assert.equal((out.match(/<h2[^>]*>Figures<\/h2>/g) ?? []).length, 1);
});

test('figure: works in .mdx', () => {
  assert.match(mdxToJs(FIGURE, { mdastPlugins: [figures()] }).code, /fig-q/);
});

test('figure: mistakes are errors', () => {
  const source = '\n\n## Figures\n\n```html figure=q\n<svg/>\n```';
  assert.throws(() => html('```figure\nq\n```'), /is used, but there is no/);
  assert.throws(() => html('```figure\nq\n```\n\n```figure\nq\n```' + source), /used twice/);
  assert.throws(() => html('```figure\nq\n```' + source + '\n\n```html figure=q\n<svg/>\n```'), /written twice/);
  assert.throws(() => html('- item\n\n  ```figure\n  q\n  ```' + source), /inside a list or a quote/);
  assert.throws(() => html('```figure\n\n```' + source), /is empty/);
});

test('demo block: only js, with title, size and flags read strictly', () => {
  assert.deepEqual(readDemo('js', 'canvas title="Two triangles" size=500x240 readonly'), {
    title: 'Two triangles',
    size: '500x240',
    flags: 'readonly',
  });
  assert.deepEqual(readDemo('js', "canvas title='Single' size=300X150"), { title: 'Single', size: '300x150', flags: '' });
  assert.deepEqual(readDemo('js', 'canvas'), { title: 'Demo', size: '500x300', flags: '' });
  assert.equal(readDemo('js', 'canvas resize=10x10').size, '500x300');
  assert.equal(readDemo('js', 'title="a canvas"'), null);
  assert.equal(readDemo('python', 'canvas'), null);
  assert.equal(readDemo('js', ''), null);
});
