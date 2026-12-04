// Geometry and quality check for the figures and demos on one rendered page.
//
// Run it in the browser on a post (for example with the in-app browser's JavaScript tool:
// paste this whole file), at 375 px wide and again at 320 px, and once in each theme.
// It waits for the fonts, measures what the browser actually drew, and returns one line
// per problem: "!" breaks a rule of the skill, "?" is worth a look. "No problems found"
// means none of these checks failed; it does not mean the figure is clear or correct.
//
// Why measure: an agent writing SVG cannot see the result, and a model looking at a
// screenshot is a poor judge of overlap and counting (see research/ai-figure-mistakes.md).
// Measured faults, named by element, are what a repair round needs.
//
// Checks, per figure (the SVG inside each .figure):
//   1  labels render between 10.5 and 14 px on this screen (9 px is the floor below 360 wide)
//   2  no label or shape runs outside the drawing
//   3  no two labels collide
//   4  a label that starts inside a box stays inside it
//   5  no shape painted later covers a label
//   6  no line or curve runs through a label
//   7  lines render at least 0.75 px wide
//   8  at most two text sizes, two stroke widths and one corner radius
//   9  marks with data-value are drawn in proportion (data-dim="w" or "h")
//   10 a group with data-count holds that many [data-item] children
//   11 an arrow with data-to ends at the edge of its target
//   12 each label has 4.5:1 contrast with what is behind it (run once in each theme)
// Per page: no sideways scroll; each canvas demo is drawn at the screen's pixel density.
//
// Optional attributes that make checks 9 to 11 possible (the agent adds them while drawing):
//   <rect data-value="30" data-dim="h" ...>      a bar whose height stands for 30
//   <g data-count="20"> <rect data-item .../> x20 </g>
//   <path data-to="NAME-box2" marker-end="..."/>  an arrow that must reach #NAME-box2

(async () => {
  await document.fonts.ready;
  // Labels scale with the drawing, so the floor depends on the screen: about 11 px on an
  // ordinary phone (a 300-unit figure gives 11.2 px at 375 wide), and 9 px on a 320 px
  // phone, where the same figure gives 9.2 px. The ceiling applies on phones only: on a
  // laptop figures grow with the column, as the owner chose (no cap).
  const TOL = 0.5, MIN_PX = innerWidth < 360 ? 9 : 10.5, MAX_PX = innerWidth < 600 ? 14 : Infinity, MIN_STROKE = 0.75;
  const out = [];
  const area = (r) => Math.max(0, r.width) * Math.max(0, r.height);
  const inside = (r, box, pad = TOL) =>
    r.left >= box.left - pad && r.right <= box.right + pad && r.top >= box.top - pad && r.bottom <= box.bottom + pad;
  // Two text boxes collide when they overlap by more than a quarter of a line's height;
  // text boxes include room above and below the letters, so tight stacked lines overlap
  // by a pixel or two without touching.
  const collide = (a, b) => {
    const w = Math.min(a.right, b.right) - Math.max(a.left, b.left);
    const h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
    return w > TOL && h > Math.max(TOL, Math.min(a.height, b.height) * 0.25) ? { w, h } : null;
  };
  const shrink = (r, k) => ({ left: r.left + k, right: r.right - k, top: r.top + k, bottom: r.bottom - k });
  const hit = (p, r) => p.x > r.left && p.x < r.right && p.y > r.top && p.y < r.bottom;
  // Colours: computed styles come back as "rgb(r, g, b)" or "rgba(r, g, b, a)".
  const rgb = (s) => (s.match(/[\d.]+/g) || []).map(Number);
  const lum = ([r, g, b]) => {
    const f = (c) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const contrast = (a, b) => { const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x); return (hi + 0.05) / (lo + 0.05); };
  const pageBg = (el) => {   // the first ancestor with a background that is not see-through
    for (let e = el; e; e = e.parentElement) {
      const v = rgb(getComputedStyle(e).backgroundColor);
      if (v.length >= 3 && (v.length === 3 || v[3] > 0)) return v.slice(0, 3);
    }
    return [255, 255, 255];
  };

  if (document.documentElement.scrollWidth > document.documentElement.clientWidth)
    out.push(`! page: scrolls sideways (${document.documentElement.scrollWidth} > ${document.documentElement.clientWidth})`);

  document.querySelectorAll('.figure svg').forEach((svg, i) => {
    const name = svg.closest('figure')?.id || `figure ${i}`;
    // Bring the figure on screen: the browser can only say what is painted on top
    // (checks 5 and 6) for points inside the window.
    svg.scrollIntoView({ block: 'center' });
    const frame = svg.getBoundingClientRect();
    const scale = frame.width / svg.viewBox.baseVal.width;
    const texts = [...svg.querySelectorAll('text')].filter((t) => t.textContent.trim());
    const labels = texts.map((t) => ({ t, r: t.getBoundingClientRect(), s: t.textContent.trim().slice(0, 40) }));
    const shapes = [...svg.querySelectorAll('rect, circle, ellipse, line, path, polyline, polygon')];

    // 1 text size, and 8 the number of styles
    const sizes = new Set(texts.map((t) => +(parseFloat(getComputedStyle(t).fontSize) * scale).toFixed(1)));
    sizes.forEach((px) => { if (px < MIN_PX || px > MAX_PX) out.push(`! ${name}: labels render at ${px}px (aim for ${MIN_PX} to ${MAX_PX})`); });
    if (sizes.size > 2) out.push(`? ${name}: ${sizes.size} text sizes (${[...sizes].join(', ')}px); two at most`);
    const strokes = new Set(), radii = new Set();
    let thin = 0, thinnest = Infinity;
    shapes.forEach((el) => {
      const cs = getComputedStyle(el);
      if (cs.stroke !== 'none' && parseFloat(cs.strokeWidth) > 0) {
        const px = parseFloat(cs.strokeWidth) * (cs.vectorEffect === 'non-scaling-stroke' ? 1 : scale);
        strokes.add(+px.toFixed(2));
        if (px < MIN_STROKE) { thin++; thinnest = Math.min(thinnest, px); }
      }
      if (el.tagName === 'rect' && el.getAttribute('rx')) radii.add(el.getAttribute('rx'));
    });
    // 7 one line per figure, not one per shape
    if (thin) out.push(`? ${name}: ${thin} lines render as thin as ${thinnest.toFixed(2)}px (faint below ${MIN_STROKE}px on a screen of ordinary density)`);
    if (strokes.size > 2) out.push(`? ${name}: ${strokes.size} stroke widths; two at most`);
    if (radii.size > 1) out.push(`? ${name}: ${radii.size} corner radii (${[...radii].join(', ')}); one at most`);

    // 2 outside the drawing
    labels.forEach(({ s, r }) => { if (!inside(r, frame)) out.push(`! ${name}: "${s}" runs outside the drawing`); });
    shapes.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (area(r) === 0 && r.width === 0 && r.height === 0) return;
      if (!inside(r, frame, 1)) out.push(`! ${name}: a ${el.tagName}${el.getAttribute('class') ? ' (' + el.getAttribute('class') + ')' : ''} lies partly outside the drawing`);
    });

    // 3 labels colliding
    for (let a = 0; a < labels.length; a++)
      for (let b = a + 1; b < labels.length; b++) {
        const o = collide(labels[a].r, labels[b].r);
        if (o) out.push(`! ${name}: "${labels[a].s}" collides with "${labels[b].s}" (${o.w.toFixed(1)} x ${o.h.toFixed(1)} px)`);
      }

    // 4 a label running past the edge of the box it starts in
    const rects = shapes.filter((el) => el.tagName === 'rect').map((el) => el.getBoundingClientRect()).filter((r) => area(r) > 40);
    labels.forEach(({ s, r }) => {
      const start = { x: r.left + 2, y: r.top + r.height / 2 };
      rects.forEach((rr) => { if (hit(start, rr) && !inside(r, rr) && area(rr) < area(frame) * 0.9) out.push(`! ${name}: "${s}" runs past the edge of its box`); });
    });

    // 5 a shape painted over a label (sample the middle of each label)
    labels.forEach(({ t, s, r }) => {
      const x = r.left + r.width / 2, y = r.top + r.height / 2;
      if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) return;   // only what is on screen
      const top = document.elementFromPoint(x, y);
      if (top && top !== t && !t.contains(top) && svg.contains(top) && top.tagName !== 'svg' && top.tagName !== 'tspan')
        out.push(`! ${name}: "${s}" is covered by a ${top.tagName} painted after it`);
    });

    // 6 a line or curve running through a label (paths sampled along their length).
    // A line that passes under a filled shape (an edge drawn to the centre of a
    // circle, hidden by the circle) is not seen there, so it only counts where the
    // line is the topmost shape at that point.
    const visibleAt = (el, p) => {
      const stack = document.elementsFromPoint(p.x, p.y)
        .filter((e) => svg.contains(e) && e !== svg && e.tagName !== 'text' && e.tagName !== 'tspan');
      return stack[0] === el;
    };
    svg.querySelectorAll('line, path, polyline').forEach((el) => {
      if (getComputedStyle(el).stroke === 'none' || !el.getTotalLength) return;
      const len = el.getTotalLength(), m = el.getScreenCTM();
      if (!len || !m) return;
      const crossed = new Set();
      for (let d = 0; d <= len; d += Math.max(1, len / 200)) {
        const p = el.getPointAtLength(d).matrixTransform(m);
        labels.forEach(({ s, r }) => { if (hit(p, shrink(r, 1.5)) && visibleAt(el, p)) crossed.add(s); });
      }
      crossed.forEach((s) => out.push(`? ${name}: a ${el.tagName}${el.getAttribute('class') ? ' (' + el.getAttribute('class') + ')' : ''} runs through "${s}"`));
    });

    // 12 text contrast against what is behind it: the topmost filled shape under the
    // middle of the label, or the page. Text this small needs 4.5:1 (WCAG 1.4.3).
    labels.forEach(({ t, s, r }) => {
      const p = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      if (p.x < 0 || p.y < 0 || p.x > innerWidth || p.y > innerHeight) return;
      const fg = rgb(getComputedStyle(t).fill);
      if (fg.length < 3) return;   // a gradient or pattern: look at it instead
      // The filled shapes under the label, topmost first. A tint (a fill with opacity
      // below 1) is mixed with whatever lies under it, down to the page.
      const fills = document.elementsFromPoint(p.x, p.y).filter((e) => {
        if (!svg.contains(e) || e === svg || e.tagName === 'text' || e.tagName === 'tspan') return false;
        const cs = getComputedStyle(e);
        return cs.fill !== 'none' && +cs.fillOpacity * +cs.opacity > 0 && rgb(cs.fill).length >= 3;
      });
      let bg = pageBg(svg);
      for (const e of [...fills].reverse()) {
        const cs = getComputedStyle(e), a = +cs.fillOpacity * +cs.opacity, c = rgb(cs.fill);
        bg = bg.map((v, k) => a * c[k] + (1 - a) * v);
      }
      const c = contrast(fg.slice(0, 3), bg);
      const under = fills[0];
      if (c < 4.5) out.push(`! ${name}: "${s}" has contrast ${c.toFixed(1)}:1 against ${under ? 'the ' + under.tagName + ' behind it' : 'the page'} (text needs 4.5:1)`);
    });

    // 9 marks in proportion to their values
    const marks = [...svg.querySelectorAll('[data-value]')];
    if (marks.length > 1) {
      const ratios = marks.map((el) => {
        const r = el.getBoundingClientRect();
        return (el.dataset.dim === 'w' ? r.width : r.height) / parseFloat(el.dataset.value);
      });
      const lo = Math.min(...ratios), hi = Math.max(...ratios);
      if (hi / lo > 1.02) out.push(`! ${name}: marks with data-value are not in proportion (size per unit from ${lo.toFixed(2)} to ${hi.toFixed(2)})`);
    }
    // 10 counts
    svg.querySelectorAll('[data-count]').forEach((g) => {
      const n = g.querySelectorAll('[data-item]').length, want = +g.dataset.count;
      if (n !== want) out.push(`! ${name}: a group says ${want} items but holds ${n}`);
    });
    // 11 arrows reach their targets
    svg.querySelectorAll('[data-to]').forEach((el) => {
      const target = svg.querySelector('#' + CSS.escape(el.dataset.to));
      if (!target || !el.getTotalLength) { out.push(`! ${name}: an arrow's target #${el.dataset.to} is missing`); return; }
      const end = el.getPointAtLength(el.getTotalLength()).matrixTransform(el.getScreenCTM());
      const r = target.getBoundingClientRect();
      const dx = Math.max(r.left - end.x, 0, end.x - r.right), dy = Math.max(r.top - end.y, 0, end.y - r.bottom);
      const gap = Math.hypot(dx, dy);
      const deep = hit(end, shrink(r, 4));
      if (gap > 3) out.push(`! ${name}: arrow to #${el.dataset.to} stops ${gap.toFixed(1)}px short`);
      if (deep) out.push(`! ${name}: arrow to #${el.dataset.to} runs into its target`);
    });
  });

  // canvas demos drawn at the screen's pixel density. A demo starts when it scrolls
  // near, and a page in a background tab may never start it; a canvas still at the
  // browser's default 300 by 150 has not started, so it is reported as such.
  document.querySelectorAll('canvas').forEach((c, i) => {
    if (c.width === 300 && c.height === 150) { out.push(`? demo ${i}: has not started (is the page in a background tab?); scroll to it and run again`); return; }
    const want = Math.round(c.clientWidth * devicePixelRatio);
    if (c.clientWidth && c.width < want * 0.9) out.push(`? demo ${i}: drawn ${c.width}px wide for ${want} screen pixels (looks blurred)`);
  });

  return out.length ? `${out.length} problems\n` + out.join('\n') : 'No problems found by these checks.';
})();
