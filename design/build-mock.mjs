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

const here = new URL('.', import.meta.url);
const read = (path) => readFileSync(new URL(path, here), 'utf8');

// The real site serves its own font files under "... Variable" names. The mock
// loads the same fonts from Google Fonts, which names them without "Variable".
const approved = read('../src/styles/global.css')
  .replaceAll("'Atkinson Hyperlegible Next Variable'", "'Atkinson Hyperlegible Next'")
  .replaceAll("'Recursive Variable'", "'Recursive'");

const fonts =
  'https://fonts.googleapis.com/css2' +
  '?family=Atkinson+Hyperlegible+Next:ital,wght@0,200..800;1,200..800' +
  '&family=Recursive:slnt,wght,CASL,CRSV,MONO@-15..0,300..1000,0..1,0..1,0..1' +
  '&display=swap';

const page = `<title>gck.sh Blog Mock</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${fonts}">
<style>
${approved}
${read('mock.css')}
</style>
${read('mock.body.html')}
<script>
${read('mock.js')}
</script>
`;

writeFileSync(new URL('mock.html', here), page);
console.log('wrote design/mock.html', (page.length / 1024).toFixed(1) + ' KB');

if (process.argv.includes('--check')) {
  // The publishing service wraps the page in a document like this one.
  const wrapped =
    '<!doctype html><html><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">' +
    '</head><body>' + page + '</body></html>';
  mkdirSync(new URL('../public/', here), { recursive: true });
  writeFileSync(new URL('../public/mock-check.html', here), wrapped);
  console.log('wrote public/mock-check.html');
}
