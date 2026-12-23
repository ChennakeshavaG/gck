// Builds small sample sites and checks what comes out. This is the safety net
// for the folder rules: run it after any change to src/lib/, src/pages/,
// src/components/ or src/content.config.ts.
//
//   npm test
//
// Each sample is a folder under tests/fixtures/. "ok" holds one of every
// structure case; each "fail-..." folder holds one mistake that must stop the
// build. The last test builds the real site and follows every link in it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const fixture = (name) => join(root, 'tests/fixtures', name);

// Builds the site from one content folder into a throwaway folder.
function build(content) {
  const out = mkdtempSync(join(tmpdir(), 'gck-test-'));
  const env = { ...process.env };
  // The samples are built as if on a fixed day, so "future-dated" means the
  // same thing whenever the tests run. The real site is built as of today.
  if (content) Object.assign(env, { GCK_CONTENT: content, GCK_TODAY: '2026-06-15' });
  const run = spawnSync('npx', ['astro', 'build', '--outDir', out], { cwd: root, env, encoding: 'utf8' });
  return { ok: run.status === 0, log: run.stdout + run.stderr, out, read: (path) => readFileSync(join(out, path), 'utf8') };
}

// Every .html file under a folder.
function pages(dir, found = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) pages(join(dir, entry.name), found);
    else if (entry.name.endsWith('.html')) found.push(join(dir, entry.name));
  }
  return found;
}

// Every link or file a page points at inside the site must exist.
function brokenLinks(out) {
  const broken = [];
  for (const page of pages(out)) {
    const html = readFileSync(page, 'utf8');
    for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
      const target = join(out, decodeURI(url));
      if (!existsSync(url.endsWith('/') ? join(target, 'index.html') : target)) broken.push(`${page.slice(out.length)} -> ${url}`);
    }
  }
  return broken;
}

// Where each of several pieces of text first appears, to check their order.
const order = (html, ...texts) => texts.map((text) => html.indexOf(text));
const ascending = (list) => list.every((n, i) => n >= 0 && (i === 0 || n > list[i - 1]));

test('structure: one of every case', (t) => {
  const site = build(fixture('ok'));
  t.after(() => rmSync(site.out, { recursive: true, force: true }));
  assert.ok(site.ok, site.log);
  const has = (path) => existsSync(join(site.out, path));

  // Pages that must exist: files, folders with an index, the three sections.
  for (const path of [
    'library/index.html',
    'library/subject/index.html',
    'library/subject/loose/index.html',
    'library/subject/lectures/01-first/index.html',
    'library/subject/webinars/2026-02-01-talk/index.html',
    'library/subject/deep/index.html',
    'library/subject/deep/inside/index.html',
    'projects/index.html', // a section with nothing in it still has a page
    'blog/mixed-case-name/index.html', // capitals and spaces become a safe address
    'about/index.html',
    'hidden/index.html',
    'hidden/page/index.html',
  ]) {
    assert.ok(has(path), `missing ${path}`);
  }

  // Pages that must not exist.
  assert.ok(!has('library/subject/lectures/index.html'), 'a folder without index.md is not a page');
  assert.ok(!has('library/subject/lectures/_draft/index.html'), 'a draft is not built');
  assert.ok(!has('library/subject/lectures/03-future/index.html'), 'a future-dated post is held back');

  // A folder's page: loose files, then folders with their own page, then headings.
  const subject = site.read('library/subject/index.html');
  assert.ok(ascending(order(subject, 'Loose file', 'Deep folder', '>Lectures<', 'First lecture', 'Second lecture', '>Webinars<', 'A talk')), 'listing order');
  assert.doesNotMatch(subject, /Inside deep/, "a folder with its own page keeps its files to itself");
  assert.doesNotMatch(subject, /Draft lecture|Future lecture/);

  // Counts use folder names as written; loose files are "more".
  assert.match(site.read('library/index.html'), /2 lectures · 1 webinars · 2 more/);

  // Previous and next: numbered files only, inside their own folder.
  const first = site.read('library/subject/lectures/01-first/index.html');
  const second = site.read('library/subject/lectures/02-second/index.html');
  assert.match(first, /Next · 02/);
  assert.doesNotMatch(first, /Previous ·/);
  assert.match(second, /Previous · 01/);
  assert.doesNotMatch(second, /Next ·/);
  assert.doesNotMatch(site.read('library/subject/webinars/2026-02-01-talk/index.html'), /class="pager"/);
  assert.doesNotMatch(site.read('blog/post-a/index.html'), /class="pager"/);

  // The path above a title: folders with a page are links, headings are plain words.
  assert.match(first, /href="\/library\/">Library<\/a>/);
  assert.match(first, /href="\/library\/subject\/">Subject<\/a>/);
  assert.match(first, /Lectures 01/);
  assert.doesNotMatch(first, /href="\/library\/subject\/lectures\/"/);

  // The AI use line: a page's own, or the one from the nearest folder above.
  const aiUse = (path) => /<strong>AI use:<\/strong> ([^<]*)</.exec(site.read(path))?.[1];
  const above = 'Generated with AI. Knowledge sourced from a sample.';
  assert.equal(aiUse('library/subject/index.html'), above, 'a folder shows its own');
  assert.equal(aiUse('library/subject/loose/index.html'), above, 'a post takes it from its folder');
  assert.equal(aiUse('library/subject/webinars/2026-02-01-talk/index.html'), above, 'through a folder with no index');
  assert.equal(aiUse('library/subject/deep/inside/index.html'), above, 'through a folder whose index has none');
  assert.equal(aiUse('library/subject/lectures/01-first/index.html'), 'Written by a human, for humans.', "a post's own wins");
  assert.equal(aiUse('library/subject/lectures/02-second/index.html'), undefined, '"none" shows nothing');
  for (const path of ['index.html', 'library/index.html', 'blog/post-a/index.html', 'about/index.html']) {
    assert.equal(aiUse(path), undefined, `${path} has no AI use line`);
  }

  // Home, Search and the feed list posts in the three sections only.
  for (const path of ['index.html', 'search/index.html', 'rss.xml']) {
    const text = site.read(path);
    assert.match(text, /Post A/, `${path} lists a blog post`);
    assert.doesNotMatch(text, /Hidden page/, `${path} must not list a page outside the sections`);
    assert.doesNotMatch(text, /Future lecture|Draft lecture/, `${path} must not list held-back posts`);
  }
  // A "[Draft]" post is built and listed in its folder and in Search, but not on Home or in the feed.
  assert.ok(has('blog/post-c/index.html'), 'a [Draft] post is built');
  assert.match(site.read('blog/index.html'), /\[Draft\] Post C/);
  assert.match(site.read('search/index.html'), /\[Draft\] Post C/);
  assert.doesNotMatch(site.read('index.html'), /Post C/, 'Home leaves out drafts');
  assert.doesNotMatch(site.read('rss.xml'), /Post C/, 'the feed leaves out drafts');
  // Home: newest first, and at most 3 from one subject.
  const home = site.read('index.html');
  assert.ok(ascending(order(home, '>Mixed<', '>Post B<', '>Post A<')), 'newest first');

  // In a post: marker, figure, code bar, demo, text diagram, answers.
  const post = site.read('blog/post-b/index.html');
  assert.match(post, /<h2 id="a-marked-heading">A <mark>marked<\/mark> heading<\/h2>/);
  assert.match(post, /x==1 and y==2/);
  assert.match(post, /<figure class="figure" id="fig-shape">/);
  assert.match(post, /<figcaption>A caption\.<\/figcaption>/);
  assert.match(post, /<div class="code"><div class="code-bar"><span class="label">js<\/span>/);
  assert.match(post, /<figure class="demo" data-title="Demo one" data-size="300x150"/);
  assert.match(post, /data-language="text"/);
  assert.match(post, /<details class="answers">\s*<summary><span class="answers-show">Show answers<\/span>/);
  assert.doesNotMatch(post, />Figures</);

  assert.deepEqual(brokenLinks(site.out), [], 'broken links');
});

// Each of these holds one mistake. The build must stop and say what is wrong.
const MISTAKES = {
  'fail-no-date': /a post needs a date/,
  'fail-empty-date': /must be a date such as/,
  'fail-ai-empty': /must be a sentence in quotes, or none/,
  'fail-ai-too-long': /must be 100 characters or fewer/,
  'fail-file-and-folder': /same name as the folder beside it/,
  'fail-file-and-index': /both want the address/,
  'fail-section-name': /same name as the library section/,
  'fail-figure-in-list': /inside a list or a quote/,
  'fail-figure-missing': /is used, but there is no/,
  'fail-math': /could not be read/,
  'fail-figure-blank-line': /has a blank line in its code/,
};

for (const [name, message] of Object.entries(MISTAKES)) {
  test(`mistake stops the build: ${name}`, (t) => {
    const site = build(fixture(name));
    t.after(() => rmSync(site.out, { recursive: true, force: true }));
    assert.ok(!site.ok, 'the build should have failed');
    assert.match(site.log, message);
  });
}

test('the real site builds, and every link in it leads somewhere', (t) => {
  const site = build(null);
  t.after(() => rmSync(site.out, { recursive: true, force: true }));
  assert.ok(site.ok, site.log);
  assert.deepEqual(brokenLinks(site.out), [], 'broken links');
  // The Atelier is reachable but not advertised.
  assert.ok(existsSync(join(site.out, 'atelier/index.html')));
  for (const path of ['index.html', 'search/index.html', 'rss.xml', 'sitemap-0.xml']) {
    assert.doesNotMatch(site.read(path), /atelier/i, `${path} must not mention the Atelier`);
  }
});
