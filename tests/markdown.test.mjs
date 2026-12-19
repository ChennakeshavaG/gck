// Fast checks of the five Markdown add-ons, with no site build.
//   node --test tests/markdown.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { markdownToHtml, mdxToJs } from 'satteri';
import { mark } from '../src/lib/mark.mjs';
import { figures } from '../src/lib/figures.mjs';
import { readDemo } from '../src/lib/shiki-code-bar.mjs';
import { math } from '../src/lib/math.mjs';
import { answers } from '../src/lib/answers.mjs';
import { readFileSync } from 'node:fs';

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

test('figure: a blank line in its code is an error, naming the line', () => {
  const source = '```figure\nq\n```\n\n## Figures\n\n```html figure=q\n<svg>\n  <rect/>\n\n  <circle/>\n</svg>\n```';
  assert.throws(() => html(source), /the figure "q" has a blank line in its code \(line 3 of the block\)/);
  // A line of spaces counts as blank too.
  assert.throws(() => html(source.replace('\n\n  <circle', '\n   \n  <circle')), /blank line/);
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

// Maths: the engine's "math" feature finds the dollar signs, math() draws the formula.
const maths = { features: { math: true }, mdastPlugins: [mark(), math()] };
const mathHtml = (markdown) => markdownToHtml(markdown, maths).html.trim();
// What a reader sees: the drawn formula's characters, without tags or the MathML copy.
const shown = (out) => out.replace(/<span class="katex-mathml">.*?<\/math><\/span>/g, '').replace(/<[^>]+>/g, '');

test('maths: a formula in a sentence, and one on its own', () => {
  const inline = mathHtml('so $w^T x$ is');
  assert.match(inline, /^<p>so <span class="math"><span class="katex">.*<\/span> is<\/p>$/);
  const block = mathHtml('$$\n\\frac{a}{b}\n$$');
  assert.match(block, /^<div class="math-block"><span class="katex-display">.*<\/div>$/);
  // Read aloud from MathML; the TeX source is not left in the page.
  assert.match(block, /<math /);
  assert.doesNotMatch(block, /annotation|\\frac/);
});

test("maths: a formula's own characters are not read as Markdown", () => {
  const out = mathHtml('a $x_i * y_i$ and $a_j * [b](c)$ z');
  assert.doesNotMatch(out, /<em>|<a /);
  assert.match(shown(out), /\[b\]\(c\)/);
  // A formula of several lines stays one block, also inside an aside.
  const aside = mathHtml('> q\n>\n> $$\n> \\begin{aligned} a &= b * c \\\\ d &= e_1 \\end{aligned}\n> $$');
  assert.match(aside, /<blockquote>\s*<p>q<\/p>\s*<div class="math-block">.*<\/div>\s*<\/blockquote>/);
});

// Table headings are set in capitals. A formula there must keep its own
// letters, or z shows as Z and y-hat loses its hat.
test('maths: a formula in a table heading keeps its own letters', () => {
  const out = mathHtml('| $z$ | $\\hat{y}$ |\n| --- | --- |\n| 1 | 0 |');
  assert.match(out, /<th><span class="math">/);
  const css = readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8');
  assert.match(css, /th \.math \{[^}]*text-transform: none;/);
});

test('maths: prices and code are left alone', () => {
  assert.equal(mathHtml('it costs \\$5 or \\$10'), '<p>it costs $5 or $10</p>');
  assert.equal(mathHtml('run `echo $HOME $PATH`'), '<p>run <code>echo $HOME $PATH</code></p>');
  assert.match(mathHtml('```js\nconst a = `${b} and ${c}`;\n```'), /\$\{b\} and \$\{c\}/);
});

test('maths: works in .mdx', () => {
  const code = mdxToJs('a $x_{i}$ b\n\n$$\n\\frac{a}{b}\n$$', maths).code;
  assert.match(code, /katex/);
  assert.match(code, /math-block/);
});

test('maths: mistakes are errors', () => {
  assert.throws(() => mathHtml('it costs $5 and $10 today'), /were read as a formula/);
  assert.throws(() => mathHtml('a $\\frac{1$ b'), /could not be read/);
  assert.throws(() => mathHtml('$$\n\\nosuchcommand\n$$'), /could not be read/);
});

const answersHtml = (markdown) => markdownToHtml(markdown, { mdastPlugins: [answers()] }).html.trim();

test('answers: an aside labelled "Answers." comes out closed, behind "Show answers"', () => {
  const out = answersHtml('> **Answers.**\n>\n> 1. One.\n> 2. Two.');
  assert.match(out, /^<details class="answers">\s*<summary><span class="answers-show">Show answers<\/span><span class="answers-hide">Hide answers<\/span><\/summary>\s*<ol>/);
  assert.doesNotMatch(out, /<details[^>]* open/);
  assert.doesNotMatch(out, /<blockquote|<strong>Answers/);
});

test('answers: words after the label stay, other asides are left alone, and it works in .mdx', () => {
  assert.match(answersHtml('> **Answers.** Try each first.\n>\n> 1. One.'), /<\/summary>\s*<p>Try each first\.<\/p>/);
  assert.equal(answersHtml('> **Key idea:** a note.'), '<blockquote>\n<p><strong>Key idea:</strong> a note.</p>\n</blockquote>');
  assert.equal(answersHtml('> Answers come later.'), '<blockquote>\n<p>Answers come later.</p>\n</blockquote>');
  assert.match(mdxToJs('> **Answers.**\n>\n> 1. One.', { mdastPlugins: [answers()] }).code, /answers-show/);
});
