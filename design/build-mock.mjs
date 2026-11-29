// Assembles the blog mock into one file, design/mock.html, ready to publish.
//
//   node design/build-mock.mjs          writes design/mock.html
//   node design/build-mock.mjs --check  also writes a full-page copy to
//                                       public/mock-check.html for the dev server
//
// The mock is built from:
//   src/styles/global.css   the real, approved stylesheet (so the mock never drifts)
//   design/mock.css         draft component styles, not yet approved
//   design/mock.body.html   the sample pages
//   design/mock.js          page switching and the light/dark switch
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { codeToHtml, createCssVariablesTheme } from 'shiki';

const here = new URL('.', import.meta.url);
const read = (path) => readFileSync(new URL(path, here), 'utf8');

// The real site serves its own font files under its own names. The mock loads
// the same fonts from Google Fonts, under Google's names.
const approved = read('../src/styles/global.css')
  .replaceAll("'Atkinson Hyperlegible Next Variable'", "'Atkinson Hyperlegible Next'")
  .replaceAll("'Recursive Head'", "'Recursive'")
  .replaceAll("'Recursive Mono'", "'Recursive'");

const fonts =
  'https://fonts.googleapis.com/css2' +
  '?family=Atkinson+Hyperlegible+Next:ital,wght@0,200..800;1,200..800' +
  '&family=Recursive:slnt,wght,CASL,CRSV,MONO@-15..0,300..1000,0..1,0..1,0..1' +
  '&display=swap';

// Code blocks written as <pre data-lang="js"><code>source</code></pre> are coloured
// by Shiki, the same highlighter the real site uses, with the same variable names.
const theme = createCssVariablesTheme({ name: 'css-variables', variablePrefix: '--astro-code-', variableDefaults: {}, fontStyle: true });
const unescape = (text) => text.replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&');

async function highlight(html) {
  const pattern = /<pre data-lang="([a-z]+)"><code>([\s\S]*?)<\/code><\/pre>/g;
  const parts = [];
  let last = 0;
  for (const match of html.matchAll(pattern)) {
    parts.push(html.slice(last, match.index));
    parts.push(await codeToHtml(unescape(match[2]), { lang: match[1], theme }));
    last = match.index + match[0].length;
  }
  parts.push(html.slice(last));
  return parts.join('');
}

const body = await highlight(read('mock.body.html'));

const page = `<title>gck.sh Blog Mock</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${fonts}">
<style>
${approved}
${read('mock.css')}
</style>
${body}
<script>
${read('mock.js')}
</script>
`;

writeFileSync(new URL('mock.html', here), page);
console.log('wrote design/mock.html', (page.length / 1024).toFixed(1) + ' KB');

// The publishing service wraps the page in a document like this one.
const wrap = (extraHead) =>
  '<!doctype html><html lang="en"><head><meta charset="utf-8">' +
  '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">' +
  extraHead +
  '</head><body>' + page + '</body></html>';

if (process.argv.includes('--check')) {
  mkdirSync(new URL('../public/', here), { recursive: true });
  writeFileSync(new URL('../public/mock-check.html', here), wrap(''));
  console.log('wrote public/mock-check.html');
}

if (process.argv.includes('--site')) {
  // Ships the mock with the site at /mock/, so it can be opened on a phone
  // from the deployed address. Search engines are told not to list it.
  mkdirSync(new URL('../public/mock/', here), { recursive: true });
  writeFileSync(new URL('../public/mock/index.html', here), wrap('<meta name="robots" content="noindex">'));
  console.log('wrote public/mock/index.html');
}
