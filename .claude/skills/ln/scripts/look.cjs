// Look at one page in headless Firefox at phone widths, in light and dark.
//   node look.cjs /library/.../05-softmax/ OUTDIR
// Prints: anything that scrolls sideways, script errors, formula errors, faults the figure
// script finds. Saves each figure and demo, and the top of the page, as pictures in OUTDIR.
// Uses the Playwright and Firefox already on this machine; installs nothing.
const fs = require('fs'), path = require('path'), os = require('os');
const { firefox } = require(path.join(os.homedir(), 'ZIDE/onezoho-e2e/node_modules/playwright'));
const [, , address, out] = process.argv;
const cache = path.join(os.homedir(), 'Library/Caches/ms-playwright');
const build = fs.readdirSync(cache).filter((d) => /^firefox-\d+$/.test(d)).sort().pop();
const apps = path.join(cache, build, 'firefox');
const app = fs.readdirSync(apps).find((d) => d.endsWith('.app'));
const geometry = fs.readFileSync(path.join(__dirname, '../../visuals/scripts/figure-geometry.js'), 'utf8').trim().replace(/;$/, '');
// At most four checks run at once: each takes one of four turns, a file that holds its process id.
const turns = path.join(os.homedir(), 'Library/Caches/gck-test-slots/look');
fs.mkdirSync(turns, { recursive: true });
const alive = (pid) => { try { process.kill(pid, 0); return true; } catch { return false; } };
async function takeTurn() {
  for (;;) {
    for (let n = 1; n <= 4; n++) {
      const file = path.join(turns, `${n}.pid`);
      try {
        fs.writeFileSync(file, String(process.pid), { flag: 'wx' });
        process.on('exit', () => fs.unlinkSync(file));
        return;
      } catch {
        // Taken. If its check was stopped without tidying up, free the turn.
        try { const pid = +fs.readFileSync(file, 'utf8'); if (pid && !alive(pid)) fs.unlinkSync(file); } catch {}
      }
    }
    await new Promise((r) => setTimeout(r, 1500 + Math.random() * 1500));
  }
}
(async () => {
  await takeTurn();
  setTimeout(() => { console.log('! stopped after 200 seconds'); process.exit(1); }, 200000);
  fs.mkdirSync(out, { recursive: true });
  const browser = await firefox.launch({ executablePath: path.join(apps, app, 'Contents/MacOS/firefox') });
  await Promise.all([[375, 'light'], [320, 'light'], [375, 'dark'], [320, 'dark']].map(async ([width, theme]) => {
    const page = await browser.newPage({ viewport: { width, height: 812 }, colorScheme: theme, deviceScaleFactor: 2 });
    const errors = [];
    page.on('pageerror', (e) => { if (!/node_modules|\.vite/.test(e.message)) errors.push(e.message); });
    // The local site refuses connections, or answers 503, while it is busy: try for two minutes.
    let reply;
    for (let left = 24; ; left--) {
      reply = await page.goto('http://localhost:4322' + address, { waitUntil: 'load' }).catch((e) => {
        if (!left || !/REFUSED|RESET|TIMED?_?OUT|Timeout/i.test(e.message)) throw e;
      });
      if (reply && (reply.status() !== 503 || !left)) break;
      await new Promise((r) => setTimeout(r, 5000));
    }
    await page.evaluate((t) => document.documentElement.setAttribute('data-theme', t), theme);
    await page.evaluate(() => document.querySelectorAll('details').forEach((d) => { d.open = true; }));
    await page.waitForTimeout(700);
    const found = await page.evaluate(() => ({
      page: document.documentElement.scrollWidth > innerWidth,
      wide: [...document.querySelectorAll('main *')].filter((e) => e.clientWidth > 0 && e.scrollWidth > e.clientWidth + 1
        && /auto|scroll/.test(getComputedStyle(e).overflowX) && !e.matches('pre')).map((e) => `${e.className || e.tagName} ${e.scrollWidth}>${e.clientWidth}: ${e.textContent.trim().slice(0, 50)}`),
      maths: document.querySelectorAll('.katex-error').length,
    }));
    let faults = [];
    try {
      const said = await page.evaluate(`(async()=>await ${geometry})()`);
      faults = [...new Set(String(typeof said === 'string' ? said : JSON.stringify(said)).split('\n').filter((l) => l.startsWith('!')))];
    } catch (e) { faults = ['figure script: ' + e.message.slice(0, 150)]; }
    console.log(`== ${width} ${theme}: status ${reply.status()}${found.page ? ' ! PAGE SCROLLS SIDEWAYS' : ''}${found.maths ? ' ! formula errors' : ''}`);
    for (const l of [...found.wide.map((w) => '! wide ' + w), ...errors.map((e) => '! error ' + e), ...faults.slice(0, 15)]) console.log('  ' + l);
    if (width === 375) {
      await page.screenshot({ path: path.join(out, `top-${theme}.png`) });
      const things = await page.locator('main figure, main canvas').all();
      for (let i = 0; i < things.length; i++) await things[i].screenshot({ path: path.join(out, `figure-${i + 1}-${theme}.png`), timeout: 4000 }).catch(() => {});
    }
  }));
  await browser.close();
  process.exit(0);
})();
