## Figures

```html figure=semi-slices
<svg viewBox="0 0 300 280" role="img" aria-label="Three drawings of a head with slice lines. Sagittal: seen from the front, vertical lines, 100 slices from left to right. Coronal: seen from the side, vertical lines, 100 slices from front to back. Axial: seen from the front, horizontal lines, 100 slices from top to bottom. Below, a table: one patient is 300 images and about 20 dollars to label; 3,000 patients are 900,000 images and 60,000 dollars.">
  <style>.semi-slices-eye { fill: var(--muted); }</style>
  <ellipse class="fig-line" cx="23" cy="40" rx="4" ry="7"/>
  <ellipse class="fig-line" cx="77" cy="40" rx="4" ry="7"/>
  <ellipse class="fig-line" cx="50" cy="38" rx="24" ry="29"/>
  <circle class="semi-slices-eye" cx="42" cy="32" r="1.8"/><circle class="semi-slices-eye" cx="58" cy="32" r="1.8"/>
  <path class="fig-line fig-focus" d="M32 18.8 V57.2 M38 12.9 V63.1 M44 9.9 V66.1 M50 9 V67 M56 9.9 V66.1 M62 12.9 V63.1 M68 18.8 V57.2"/>
  <text class="fig-text" x="96" y="34">sagittal</text>
  <text class="fig-note" x="96" y="50">100 slices, left to right</text>
  <ellipse class="fig-line" cx="50" cy="108" rx="24" ry="29"/>
  <path class="fig-line" d="M73.1 100 L80 110 L73.6 113"/>
  <ellipse class="fig-line" cx="48" cy="110" rx="3.5" ry="6"/>
  <circle class="semi-slices-eye" cx="64" cy="101" r="1.8"/>
  <path class="fig-line fig-focus" d="M32 88.8 V127.2 M38 82.9 V133.1 M44 79.9 V136.1 M50 79 V137 M56 79.9 V136.1 M62 82.9 V133.1 M68 88.8 V127.2"/>
  <text class="fig-text" x="96" y="104">coronal</text>
  <text class="fig-note" x="96" y="120">100 slices, front to back</text>
  <ellipse class="fig-line" cx="23" cy="180" rx="4" ry="7"/>
  <ellipse class="fig-line" cx="77" cy="180" rx="4" ry="7"/>
  <ellipse class="fig-line" cx="50" cy="178" rx="24" ry="29"/>
  <circle class="semi-slices-eye" cx="42" cy="172" r="1.8"/><circle class="semi-slices-eye" cx="58" cy="172" r="1.8"/>
  <path class="fig-line fig-focus" d="M33.4 157 H66.6 M29 164 H71 M26.7 171 H73.3 M26 178 H74 M26.7 185 H73.3 M29 192 H71 M33.4 199 H66.6"/>
  <text class="fig-text" x="96" y="174">axial</text>
  <text class="fig-note" x="96" y="190">100 slices, top to bottom</text>
  <path class="fig-line" d="M8 218 H292"/>
  <text class="fig-note" x="200" y="236" text-anchor="end">images</text>
  <text class="fig-note" x="292" y="236" text-anchor="end">to label</text>
  <text class="fig-note" x="8" y="254">one patient</text>
  <text class="fig-text" x="200" y="254" text-anchor="end">300</text>
  <text class="fig-note" x="292" y="254" text-anchor="end">$20</text>
  <text class="fig-note" x="8" y="272">3,000 patients</text>
  <text class="fig-text" x="200" y="272" text-anchor="end">900,000</text>
  <text class="fig-text" x="292" y="272" text-anchor="end">$60,000</text>
</svg>
```

```html figure=semi-options
<svg viewBox="0 0 300 178" role="img" aria-label="Three ways to train, each with two bars: the old labelled scans, and the new scans of 3,000 patients, drawn the same length because the bars show which scans are used, not how many. Train on the old labels only: old used, new left out (a dashed bar). Label every new scan first: both used, the new ones labelled for 60,000 dollars. Semi-supervised: both used, the new ones without labels; this row is highlighted.">
  <text class="fig-text" x="8" y="12">old: labelled</text>
  <text class="fig-text" x="154" y="12">new: 3,000 scans</text>
  <text class="fig-note" x="8" y="40">train on the old labels only</text>
  <rect class="fig-box" x="8" y="46" width="138" height="22" rx="3"/>
  <text class="fig-note" x="77" y="61" text-anchor="middle">used</text>
  <rect class="fig-line" stroke-dasharray="4 3" x="154" y="46" width="138" height="22" rx="3"/>
  <text class="fig-note" x="223" y="61" text-anchor="middle">left out</text>
  <text class="fig-note" x="8" y="90">label every new scan first</text>
  <rect class="fig-box" x="8" y="96" width="138" height="22" rx="3"/>
  <text class="fig-note" x="77" y="111" text-anchor="middle">used</text>
  <rect class="fig-box" x="154" y="96" width="138" height="22" rx="3"/>
  <text class="fig-note" x="223" y="111" text-anchor="middle">labelled: $60,000</text>
  <text class="fig-note" x="8" y="140">semi-supervised: use both</text>
  <rect class="fig-box" x="8" y="146" width="138" height="22" rx="3"/>
  <text class="fig-note" x="77" y="161" text-anchor="middle">used</text>
  <rect class="fig-box fig-focus" x="154" y="146" width="138" height="22" rx="3"/>
  <text class="fig-text" x="223" y="161" text-anchor="middle">used, no labels</text>
</svg>
```

```html figure=semi-fresh
<svg viewBox="0 0 300 148" role="img" aria-label="Two panels of the same old labelled points: four triangles at the left and four squares at the right, with new unlabelled dots around each. Left panel: two new dots between the two classes are highlighted as least sure. Right panel: a new group of six dots lies below and between the classes, away from both, outlined as a new group with no label.">
  <style>.semi-fresh-lab { fill: var(--fg); } .semi-fresh-dot { fill: var(--muted); } .semi-fresh-hot { fill: var(--accent); } .semi-fresh-group { fill: none; stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="12">label these first</text>
  <rect class="fig-line" x="8" y="20" width="136" height="122" rx="3"/>
  <text class="fig-note" x="156" y="12">a new kind of case</text>
  <rect class="fig-line" x="156" y="20" width="136" height="122" rx="3"/>
  <circle class="semi-fresh-dot" cx="18" cy="66" r="2.6"/>
  <circle class="semi-fresh-dot" cx="52" cy="64" r="2.6"/>
  <circle class="semi-fresh-dot" cx="32" cy="90" r="2.6"/>
  <circle class="semi-fresh-dot" cx="52" cy="82" r="2.6"/>
  <circle class="semi-fresh-dot" cx="100" cy="66" r="2.6"/>
  <circle class="semi-fresh-dot" cx="134" cy="76" r="2.6"/>
  <circle class="semi-fresh-dot" cx="120" cy="42" r="2.6"/>
  <circle class="semi-fresh-dot" cx="136" cy="56" r="2.6"/>
  <circle class="semi-fresh-hot" cx="72" cy="64" r="3.6"/>
  <circle class="semi-fresh-hot" cx="80" cy="76" r="3.6"/>
  <path class="semi-fresh-lab" d="M28 54.5 L34 64.5 H22 z"/>
  <path class="semi-fresh-lab" d="M42 66.5 L48 76.5 H36 z"/>
  <path class="semi-fresh-lab" d="M24 74.5 L30 84.5 H18 z"/>
  <path class="semi-fresh-lab" d="M40 44.5 L46 54.5 H34 z"/>
  <rect class="semi-fresh-lab" x="107.5" y="49.5" width="9" height="9"/>
  <rect class="semi-fresh-lab" x="121.5" y="63.5" width="9" height="9"/>
  <rect class="semi-fresh-lab" x="105.5" y="73.5" width="9" height="9"/>
  <rect class="semi-fresh-lab" x="119.5" y="79.5" width="9" height="9"/>
  <circle class="semi-fresh-dot" cx="166" cy="66" r="2.6"/>
  <circle class="semi-fresh-dot" cx="200" cy="64" r="2.6"/>
  <circle class="semi-fresh-dot" cx="180" cy="90" r="2.6"/>
  <circle class="semi-fresh-dot" cx="200" cy="82" r="2.6"/>
  <circle class="semi-fresh-dot" cx="248" cy="66" r="2.6"/>
  <circle class="semi-fresh-dot" cx="282" cy="76" r="2.6"/>
  <circle class="semi-fresh-dot" cx="268" cy="42" r="2.6"/>
  <circle class="semi-fresh-dot" cx="284" cy="56" r="2.6"/>
  <circle class="semi-fresh-dot" cx="220" cy="64" r="2.6"/>
  <circle class="semi-fresh-dot" cx="228" cy="76" r="2.6"/>
  <path class="semi-fresh-lab" d="M176 54.5 L182 64.5 H170 z"/>
  <path class="semi-fresh-lab" d="M190 66.5 L196 76.5 H184 z"/>
  <path class="semi-fresh-lab" d="M172 74.5 L178 84.5 H166 z"/>
  <path class="semi-fresh-lab" d="M188 44.5 L194 54.5 H182 z"/>
  <rect class="semi-fresh-lab" x="255.5" y="49.5" width="9" height="9"/>
  <rect class="semi-fresh-lab" x="269.5" y="63.5" width="9" height="9"/>
  <rect class="semi-fresh-lab" x="253.5" y="73.5" width="9" height="9"/>
  <rect class="semi-fresh-lab" x="267.5" y="79.5" width="9" height="9"/>
  <path class="fig-line" d="M76 93 L78 81"/>
  <text class="fig-text" x="76" y="104" text-anchor="middle">least sure</text>
  <circle class="semi-fresh-hot" cx="208" cy="118" r="3"/>
  <circle class="semi-fresh-hot" cx="220" cy="112" r="3"/>
  <circle class="semi-fresh-hot" cx="232" cy="120" r="3"/>
  <circle class="semi-fresh-hot" cx="216" cy="128" r="3"/>
  <circle class="semi-fresh-hot" cx="228" cy="132" r="3"/>
  <circle class="semi-fresh-hot" cx="240" cy="114" r="3"/>
  <ellipse class="semi-fresh-group" cx="224" cy="122" rx="26" ry="16"/>
  <text class="fig-text" x="224" y="100" text-anchor="middle">new group</text>
</svg>
```

```html figure=semi-bands
<svg viewBox="0 0 300 410" role="img" aria-label="Two copies of one scatter plot. Top, the labelled rows alone: three triangles at the upper left, four squares spread along the bottom and the right, and a new point near the middle. Dashed lines join it to its three nearest labelled points, a square below it, a triangle up to the left and a square down to the left, so the vote says square. The new point is a hollow dot labelled new. Bottom, the same with 42 unlabelled dots added: they form two bands with a gap between them. The upper band runs from the top left to the middle and holds all three triangles and the new point; the lower band runs along the bottom and up the right side and holds the four squares.">
  <style>.semi-bands-dot { fill: var(--muted); } .semi-bands-lab { fill: var(--fg); } .semi-bands-new { fill: var(--bg); stroke: var(--accent); stroke-width: 2; }</style>
  <text class="fig-note" x="8" y="12">the labelled rows alone</text>
  <text class="fig-text" x="292" y="12" text-anchor="end">vote: square</text>
  <path class="fig-line" d="M12 22 V196 H292"/>
  <path class="fig-line" stroke-dasharray="3 3" d="M155.7 107 L154 171.6 M155.7 107 L97.9 56 M155.7 107 L96.2 169.9"/>
  <path class="semi-bands-lab" d="M52 57.3 L58 67.3 H46 z"/>
  <path class="semi-bands-lab" d="M97.9 50.5 L103.9 60.5 H91.9 z"/>
  <path class="semi-bands-lab" d="M43.5 94.7 L49.5 104.7 H37.5 z"/>
  <rect class="semi-bands-lab" x="149.5" y="167.1" width="9" height="9"/>
  <rect class="semi-bands-lab" x="91.7" y="165.4" width="9" height="9"/>
  <rect class="semi-bands-lab" x="256.6" y="65.1" width="9" height="9"/>
  <rect class="semi-bands-lab" x="247.2" y="178.2" width="9" height="9"/>
  <circle class="semi-bands-new" cx="155.7" cy="107" r="4.5"/>
  <text class="fig-text" x="164" y="132">new</text>
  <text class="fig-note" x="8" y="222">with the unlabelled rows</text>
  <text class="fig-text" x="292" y="222" text-anchor="end">band: triangle</text>
  <path class="fig-line" d="M12 232 V406 H292"/>
  <path class="fig-line" stroke-dasharray="3 3" d="M155.7 317 L154 381.6 M155.7 317 L97.9 266 M155.7 317 L96.2 379.9"/>
  <g data-count="42">
  <circle class="semi-bands-dot" cx="35" cy="252.4" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="40.1" cy="288.1" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="63.9" cy="255.8" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="74.1" cy="274.5" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="63.9" cy="294.9" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="87.7" cy="252.4" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="99.6" cy="284.7" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="84.3" cy="300" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="113.2" cy="267.7" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="120" cy="289.8" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="104.7" cy="308.5" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="133.6" cy="277.9" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="142.1" cy="298.3" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="125.1" cy="317" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="155.7" cy="288.1" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="167.6" cy="303.4" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="142.1" cy="327.2" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="177.8" cy="296.6" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="169.3" cy="323.8" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="186.3" cy="313.6" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="36.7" cy="381.6" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="52" cy="391.8" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="67.3" cy="376.5" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="80.9" cy="386.7" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="111.5" cy="391.8" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="126.8" cy="379.9" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="142.1" cy="391.8" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="174.4" cy="388.4" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="189.7" cy="376.5" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="205" cy="390.1" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="220.3" cy="374.8" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="235.6" cy="386.7" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="250.9" cy="373.1" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="267.9" cy="385" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="247.5" cy="356.1" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="264.5" cy="344.2" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="245.8" cy="334" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="269.6" cy="325.5" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="273" cy="300" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="254.3" cy="288.1" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="274.7" cy="276.2" r="2.6" data-item=""/>
  <circle class="semi-bands-dot" cx="259.4" cy="264.3" r="2.6" data-item=""/>
  </g>
  <text class="fig-note" x="82" y="352" text-anchor="middle">gap</text>
  <path class="semi-bands-lab" d="M52 267.3 L58 277.3 H46 z"/>
  <path class="semi-bands-lab" d="M97.9 260.5 L103.9 270.5 H91.9 z"/>
  <path class="semi-bands-lab" d="M43.5 304.7 L49.5 314.7 H37.5 z"/>
  <rect class="semi-bands-lab" x="149.5" y="377.1" width="9" height="9"/>
  <rect class="semi-bands-lab" x="91.7" y="375.4" width="9" height="9"/>
  <rect class="semi-bands-lab" x="256.6" y="275.1" width="9" height="9"/>
  <rect class="semi-bands-lab" x="247.2" y="388.1" width="9" height="9"/>
  <circle class="semi-bands-new" cx="155.7" cy="317" r="4.5"/>
  <text class="fig-text" x="164" y="342">new</text>
</svg>
```

```html figure=semi-self
<svg viewBox="0 0 300 200" role="img" aria-label="Eight rows, rounds 0 to 7, of the same nine points on a line: a labelled triangle at the left end, a labelled square at the left end of the right-hand group, and seven unlabelled dots, with a gap between the two groups. Each round one dot, the one nearest to a labelled point, becomes a hollow shape of that point's class. Rounds 1 to 3 label the three dots right of the square as squares; rounds 4 to 7 label the four dots right of the triangle as triangles. No label crosses the gap.">
  <style>.semi-self-lab { fill: var(--fg); } .semi-self-dot { fill: var(--muted); } .semi-self-given { fill: var(--bg); stroke: var(--muted); } .semi-self-now { fill: var(--accent); fill-opacity: 0.25; stroke: var(--accent); } .semi-self-new { fill: var(--bg); stroke: var(--accent); stroke-width: 2; } .semi-self-ghost { fill: var(--muted); }</style>
  <text class="fig-note" x="8" y="14">round</text>
  <text class="fig-note" x="178" y="14" text-anchor="middle">gap</text>
  <text class="fig-note" x="20" y="38" text-anchor="middle">0</text>
  <path class="fig-line" d="M44 34 H288"/>
  <circle class="semi-self-dot" cx="78.4" cy="34" r="3"/>
  <circle class="semi-self-dot" cx="100" cy="34" r="3"/>
  <circle class="semi-self-dot" cx="121.6" cy="34" r="3"/>
  <circle class="semi-self-dot" cx="152.8" cy="34" r="3"/>
  <circle class="semi-self-dot" cx="232" cy="34" r="3"/>
  <circle class="semi-self-dot" cx="257.2" cy="34" r="3"/>
  <circle class="semi-self-dot" cx="280" cy="34" r="3"/>
  <path class="semi-self-lab" d="M52 28.5 L58 38.5 H46 z"/>
  <rect class="semi-self-lab" x="203.5" y="29.5" width="9" height="9"/>
  <text class="fig-note" x="20" y="60" text-anchor="middle">1</text>
  <path class="fig-line" d="M44 56 H288"/>
  <circle class="semi-self-dot" cx="78.4" cy="56" r="3"/>
  <circle class="semi-self-dot" cx="100" cy="56" r="3"/>
  <circle class="semi-self-dot" cx="121.6" cy="56" r="3"/>
  <circle class="semi-self-dot" cx="152.8" cy="56" r="3"/>
  <rect class="semi-self-now" x="227.5" y="51.5" width="9" height="9"/>
  <circle class="semi-self-dot" cx="257.2" cy="56" r="3"/>
  <circle class="semi-self-dot" cx="280" cy="56" r="3"/>
  <path class="semi-self-lab" d="M52 50.5 L58 60.5 H46 z"/>
  <rect class="semi-self-lab" x="203.5" y="51.5" width="9" height="9"/>
  <text class="fig-note" x="20" y="82" text-anchor="middle">2</text>
  <path class="fig-line" d="M44 78 H288"/>
  <circle class="semi-self-dot" cx="78.4" cy="78" r="3"/>
  <circle class="semi-self-dot" cx="100" cy="78" r="3"/>
  <circle class="semi-self-dot" cx="121.6" cy="78" r="3"/>
  <circle class="semi-self-dot" cx="152.8" cy="78" r="3"/>
  <rect class="semi-self-given" x="227.5" y="73.5" width="9" height="9"/>
  <rect class="semi-self-now" x="252.7" y="73.5" width="9" height="9"/>
  <circle class="semi-self-dot" cx="280" cy="78" r="3"/>
  <path class="semi-self-lab" d="M52 72.5 L58 82.5 H46 z"/>
  <rect class="semi-self-lab" x="203.5" y="73.5" width="9" height="9"/>
  <text class="fig-note" x="20" y="104" text-anchor="middle">3</text>
  <path class="fig-line" d="M44 100 H288"/>
  <circle class="semi-self-dot" cx="78.4" cy="100" r="3"/>
  <circle class="semi-self-dot" cx="100" cy="100" r="3"/>
  <circle class="semi-self-dot" cx="121.6" cy="100" r="3"/>
  <circle class="semi-self-dot" cx="152.8" cy="100" r="3"/>
  <rect class="semi-self-given" x="227.5" y="95.5" width="9" height="9"/>
  <rect class="semi-self-given" x="252.7" y="95.5" width="9" height="9"/>
  <rect class="semi-self-now" x="275.5" y="95.5" width="9" height="9"/>
  <path class="semi-self-lab" d="M52 94.5 L58 104.5 H46 z"/>
  <rect class="semi-self-lab" x="203.5" y="95.5" width="9" height="9"/>
  <text class="fig-note" x="20" y="126" text-anchor="middle">4</text>
  <path class="fig-line" d="M44 122 H288"/>
  <path class="semi-self-now" d="M78.4 116.5 L84.4 126.5 H72.4 z"/>
  <circle class="semi-self-dot" cx="100" cy="122" r="3"/>
  <circle class="semi-self-dot" cx="121.6" cy="122" r="3"/>
  <circle class="semi-self-dot" cx="152.8" cy="122" r="3"/>
  <rect class="semi-self-given" x="227.5" y="117.5" width="9" height="9"/>
  <rect class="semi-self-given" x="252.7" y="117.5" width="9" height="9"/>
  <rect class="semi-self-given" x="275.5" y="117.5" width="9" height="9"/>
  <path class="semi-self-lab" d="M52 116.5 L58 126.5 H46 z"/>
  <rect class="semi-self-lab" x="203.5" y="117.5" width="9" height="9"/>
  <text class="fig-note" x="20" y="148" text-anchor="middle">5</text>
  <path class="fig-line" d="M44 144 H288"/>
  <path class="semi-self-given" d="M78.4 138.5 L84.4 148.5 H72.4 z"/>
  <path class="semi-self-now" d="M100 138.5 L106 148.5 H94 z"/>
  <circle class="semi-self-dot" cx="121.6" cy="144" r="3"/>
  <circle class="semi-self-dot" cx="152.8" cy="144" r="3"/>
  <rect class="semi-self-given" x="227.5" y="139.5" width="9" height="9"/>
  <rect class="semi-self-given" x="252.7" y="139.5" width="9" height="9"/>
  <rect class="semi-self-given" x="275.5" y="139.5" width="9" height="9"/>
  <path class="semi-self-lab" d="M52 138.5 L58 148.5 H46 z"/>
  <rect class="semi-self-lab" x="203.5" y="139.5" width="9" height="9"/>
  <text class="fig-note" x="20" y="170" text-anchor="middle">6</text>
  <path class="fig-line" d="M44 166 H288"/>
  <path class="semi-self-given" d="M78.4 160.5 L84.4 170.5 H72.4 z"/>
  <path class="semi-self-given" d="M100 160.5 L106 170.5 H94 z"/>
  <path class="semi-self-now" d="M121.6 160.5 L127.6 170.5 H115.6 z"/>
  <circle class="semi-self-dot" cx="152.8" cy="166" r="3"/>
  <rect class="semi-self-given" x="227.5" y="161.5" width="9" height="9"/>
  <rect class="semi-self-given" x="252.7" y="161.5" width="9" height="9"/>
  <rect class="semi-self-given" x="275.5" y="161.5" width="9" height="9"/>
  <path class="semi-self-lab" d="M52 160.5 L58 170.5 H46 z"/>
  <rect class="semi-self-lab" x="203.5" y="161.5" width="9" height="9"/>
  <text class="fig-note" x="20" y="192" text-anchor="middle">7</text>
  <path class="fig-line" d="M44 188 H288"/>
  <path class="semi-self-given" d="M78.4 182.5 L84.4 192.5 H72.4 z"/>
  <path class="semi-self-given" d="M100 182.5 L106 192.5 H94 z"/>
  <path class="semi-self-given" d="M121.6 182.5 L127.6 192.5 H115.6 z"/>
  <path class="semi-self-now" d="M152.8 182.5 L158.8 192.5 H146.8 z"/>
  <rect class="semi-self-given" x="227.5" y="183.5" width="9" height="9"/>
  <rect class="semi-self-given" x="252.7" y="183.5" width="9" height="9"/>
  <rect class="semi-self-given" x="275.5" y="183.5" width="9" height="9"/>
  <path class="semi-self-lab" d="M52 182.5 L58 192.5 H46 z"/>
  <rect class="semi-self-lab" x="203.5" y="183.5" width="9" height="9"/>
</svg>
```

```html figure=semi-cluster
<svg viewBox="0 0 300 180" role="img" aria-label="The same nine points on a line, in three steps. 1: the points are grouped into two clusters, the left group and the right group, as if no point had a label. 2: every point of the left cluster gets the class of its labelled triangle, and every point of the right cluster the class of its labelled square. 3: a classifier is trained on all of them, and a new point, a hollow dot inside the left cluster, is classed as a triangle. In each step the accent marks what that step adds.">
  <style>.semi-cluster-lab { fill: var(--fg); } .semi-cluster-dot { fill: var(--muted); } .semi-cluster-given { fill: var(--bg); stroke: var(--muted); } .semi-cluster-now { fill: var(--accent); fill-opacity: 0.25; stroke: var(--accent); } .semi-cluster-new { fill: var(--bg); stroke: var(--accent); stroke-width: 2; } .semi-cluster-ghost { fill: var(--muted); }</style>
  <text class="fig-note" x="8" y="14">1. cluster, labels ignored</text>
  <path class="fig-line" d="M44 36 H288"/>
  <rect class="fig-line fig-focus" x="42" y="24" width="120.8" height="24" rx="8"/>
  <rect class="fig-line fig-focus" x="198" y="24" width="92" height="24" rx="8"/>
  <circle class="semi-cluster-dot" cx="78.4" cy="36" r="3"/>
  <circle class="semi-cluster-dot" cx="100" cy="36" r="3"/>
  <circle class="semi-cluster-dot" cx="121.6" cy="36" r="3"/>
  <circle class="semi-cluster-dot" cx="152.8" cy="36" r="3"/>
  <circle class="semi-cluster-dot" cx="232" cy="36" r="3"/>
  <circle class="semi-cluster-dot" cx="257.2" cy="36" r="3"/>
  <circle class="semi-cluster-dot" cx="280" cy="36" r="3"/>
  <path class="semi-cluster-ghost" d="M52 30.5 L58 40.5 H46 z"/>
  <rect class="semi-cluster-ghost" x="203.5" y="31.5" width="9" height="9"/>
  <text class="fig-note" x="8" y="66">2. each cluster takes its label</text>
  <path class="fig-line" d="M44 88 H288"/>
  <rect class="fig-line" x="42" y="76" width="120.8" height="24" rx="8"/>
  <rect class="fig-line" x="198" y="76" width="92" height="24" rx="8"/>
  <path class="semi-cluster-now" d="M78.4 82.5 L84.4 92.5 H72.4 z"/>
  <path class="semi-cluster-now" d="M100 82.5 L106 92.5 H94 z"/>
  <path class="semi-cluster-now" d="M121.6 82.5 L127.6 92.5 H115.6 z"/>
  <path class="semi-cluster-now" d="M152.8 82.5 L158.8 92.5 H146.8 z"/>
  <rect class="semi-cluster-now" x="227.5" y="83.5" width="9" height="9"/>
  <rect class="semi-cluster-now" x="252.7" y="83.5" width="9" height="9"/>
  <rect class="semi-cluster-now" x="275.5" y="83.5" width="9" height="9"/>
  <path class="semi-cluster-lab" d="M52 82.5 L58 92.5 H46 z"/>
  <rect class="semi-cluster-lab" x="203.5" y="83.5" width="9" height="9"/>
  <text class="fig-note" x="8" y="118">3. train on every row</text>
  <path class="fig-line" d="M44 140 H288"/>
  <rect class="fig-line" x="42" y="128" width="120.8" height="24" rx="8"/>
  <rect class="fig-line" x="198" y="128" width="92" height="24" rx="8"/>
  <path class="semi-cluster-given" d="M78.4 134.5 L84.4 144.5 H72.4 z"/>
  <path class="semi-cluster-given" d="M100 134.5 L106 144.5 H94 z"/>
  <path class="semi-cluster-given" d="M121.6 134.5 L127.6 144.5 H115.6 z"/>
  <path class="semi-cluster-given" d="M152.8 134.5 L158.8 144.5 H146.8 z"/>
  <rect class="semi-cluster-given" x="227.5" y="135.5" width="9" height="9"/>
  <rect class="semi-cluster-given" x="252.7" y="135.5" width="9" height="9"/>
  <rect class="semi-cluster-given" x="275.5" y="135.5" width="9" height="9"/>
  <path class="semi-cluster-lab" d="M52 134.5 L58 144.5 H46 z"/>
  <rect class="semi-cluster-lab" x="203.5" y="135.5" width="9" height="9"/>
  <path class="fig-line" d="M137.2 145 V160"/>
  <circle class="semi-cluster-new" cx="137.2" cy="140" r="4.5"/>
  <text class="fig-note" x="137.2" y="172" text-anchor="middle">new: triangle</text>
</svg>
```

```html figure=semi-wrong
<svg viewBox="0 0 300 122" role="img" aria-label="Two rows of the same ten points in two clusters. Top, the true classes in grey: the left cluster holds a labelled triangle, four more triangles and two squares mixed among them; the right cluster holds a labelled square and two more squares. Bottom, what cluster-then-label gives: every point of the left cluster becomes a triangle, so the two squares in it are marked wrong.">
  <style>.semi-wrong-lab { fill: var(--fg); } .semi-wrong-dot { fill: var(--muted); } .semi-wrong-given { fill: var(--bg); stroke: var(--muted); } .semi-wrong-now { fill: var(--accent); fill-opacity: 0.25; stroke: var(--accent); } .semi-wrong-new { fill: var(--bg); stroke: var(--accent); stroke-width: 2; } .semi-wrong-ghost { fill: var(--muted); }</style>
  <text class="fig-note" x="8" y="14">the true classes, hidden</text>
  <path class="fig-line" d="M38 36 H290"/>
  <rect class="fig-line" x="40" y="24" width="152" height="24" rx="8"/>
  <rect class="fig-line" x="221.5" y="24" width="64" height="24" rx="8"/>
  <path class="semi-wrong-lab" d="M50 30.5 L56 40.5 H44 z"/>
  <path class="semi-wrong-ghost" d="M72 30.5 L78 40.5 H66 z"/>
  <rect class="semi-wrong-ghost" x="89.5" y="31.5" width="9" height="9"/>
  <path class="semi-wrong-ghost" d="M116 30.5 L122 40.5 H110 z"/>
  <rect class="semi-wrong-ghost" x="133.5" y="31.5" width="9" height="9"/>
  <path class="semi-wrong-ghost" d="M160 30.5 L166 40.5 H154 z"/>
  <path class="semi-wrong-ghost" d="M182 30.5 L188 40.5 H176 z"/>
  <rect class="semi-wrong-lab" x="227" y="31.5" width="9" height="9"/>
  <rect class="semi-wrong-ghost" x="249" y="31.5" width="9" height="9"/>
  <rect class="semi-wrong-ghost" x="271" y="31.5" width="9" height="9"/>
  <text class="fig-note" x="8" y="70">cluster-then-label gives</text>
  <path class="fig-line" d="M38 92 H290"/>
  <rect class="fig-line" x="40" y="80" width="152" height="24" rx="8"/>
  <rect class="fig-line" x="221.5" y="80" width="64" height="24" rx="8"/>
  <path class="semi-wrong-lab" d="M50 86.5 L56 96.5 H44 z"/>
  <path class="semi-wrong-given" d="M72 86.5 L78 96.5 H66 z"/>
  <path class="semi-wrong-now" d="M94 86.5 L100 96.5 H88 z"/>
  <text class="fig-text" x="94" y="114" text-anchor="middle">wrong</text>
  <path class="semi-wrong-given" d="M116 86.5 L122 96.5 H110 z"/>
  <path class="semi-wrong-now" d="M138 86.5 L144 96.5 H132 z"/>
  <text class="fig-text" x="138" y="114" text-anchor="middle">wrong</text>
  <path class="semi-wrong-given" d="M160 86.5 L166 96.5 H154 z"/>
  <path class="semi-wrong-given" d="M182 86.5 L188 96.5 H176 z"/>
  <rect class="semi-wrong-lab" x="227" y="87.5" width="9" height="9"/>
  <rect class="semi-wrong-given" x="249" y="87.5" width="9" height="9"/>
  <rect class="semi-wrong-given" x="271" y="87.5" width="9" height="9"/>
</svg>
```

```html figure=semi-kinds
<svg viewBox="0 0 300 192" role="img" aria-label="Four problems, each with two answers: the data and the task. Diagnosing new brain scans, naming the people in photos and sorting documents by topic are all semi-supervised data and a classification task. Finding the lanes of a road from cars' GPS positions, with hints about which positions go together, is semi-supervised data and a clustering task; that task is highlighted.">
  <text class="fig-text" x="78" y="14" text-anchor="middle">the data</text>
  <text class="fig-text" x="224" y="14" text-anchor="middle">the task</text>
  <text class="fig-note" x="8" y="36">diagnosing new brain scans</text>
  <rect class="fig-box" x="8" y="42" width="140" height="20" rx="3"/>
  <text class="fig-note" x="78" y="56" text-anchor="middle">semi-supervised</text>
  <rect class="fig-box" x="156" y="42" width="136" height="20" rx="3"/>
  <text class="fig-note" x="224" y="56" text-anchor="middle">classification</text>
  <text class="fig-note" x="8" y="78">naming the people in photos</text>
  <rect class="fig-box" x="8" y="84" width="140" height="20" rx="3"/>
  <text class="fig-note" x="78" y="98" text-anchor="middle">semi-supervised</text>
  <rect class="fig-box" x="156" y="84" width="136" height="20" rx="3"/>
  <text class="fig-note" x="224" y="98" text-anchor="middle">classification</text>
  <text class="fig-note" x="8" y="120">sorting documents by topic</text>
  <rect class="fig-box" x="8" y="126" width="140" height="20" rx="3"/>
  <text class="fig-note" x="78" y="140" text-anchor="middle">semi-supervised</text>
  <rect class="fig-box" x="156" y="126" width="136" height="20" rx="3"/>
  <text class="fig-note" x="224" y="140" text-anchor="middle">classification</text>
  <text class="fig-note" x="8" y="162">lanes from cars' GPS, with hints</text>
  <rect class="fig-box" x="8" y="168" width="140" height="20" rx="3"/>
  <text class="fig-note" x="78" y="182" text-anchor="middle">semi-supervised</text>
  <rect class="fig-box fig-focus" x="156" y="168" width="136" height="20" rx="3"/>
  <text class="fig-text" x="224" y="182" text-anchor="middle">clustering</text>
</svg>
```
