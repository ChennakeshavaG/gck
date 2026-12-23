## Figures

```html figure=cs-four
<svg viewBox="0 0 300 270" role="img" aria-label="Four pairs of vectors, each with lengths 5 and 5, so the lengths multiplied give 25 every time. u is (3, 4) in every row. With v = (3, 4) the inner product is 25; with v = (4, 3) it is 24; with v = (-4, 3) it is 0; with v = (-3, -4) it is -25, size 25. No bar passes 25.">
<style>.cs-four-u { stroke: var(--fg); stroke-width: 1.5; } .cs-four-v { stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 2; } .cs-four-bar { fill: var(--accent); } .cs-four-track { fill: none; stroke: var(--muted); }</style>
<text class="fig-note" x="8" y="14">‖u‖ ‖v‖ = 25 in every row</text>
<path class="fig-line" d="M8 50 H60 M34 24 V76"/>
<path class="cs-four-u" d="M34 50 L47.2 32.4"/>
<path class="cs-four-v" d="M34 50 L47.2 32.4"/>
<text class="fig-note" x="96" y="36">v = (3, 4), same way</text>
<rect class="cs-four-track" x="96" y="44" width="150" height="14"/>
<rect class="cs-four-bar" x="96" y="44" width="150" height="14" data-value="25" data-dim="w"/>
<text class="fig-text" x="252" y="55">25</text>
<path class="fig-line" d="M8 78 H292"/>
<path class="fig-line" d="M8 112 H60 M34 86 V138"/>
<path class="cs-four-u" d="M34 112 L47.2 94.4"/>
<path class="cs-four-v" d="M34 112 L51.6 98.8"/>
<text class="fig-note" x="96" y="98">v = (4, 3), 16 degrees apart</text>
<rect class="cs-four-track" x="96" y="106" width="150" height="14"/>
<rect class="cs-four-bar" x="96" y="106" width="144" height="14" data-value="24" data-dim="w"/>
<text class="fig-text" x="252" y="117">24</text>
<path class="fig-line" d="M8 140 H292"/>
<path class="fig-line" d="M8 174 H60 M34 148 V200"/>
<path class="cs-four-u" d="M34 174 L47.2 156.4"/>
<path class="cs-four-v" d="M34 174 L16.4 160.8"/>
<text class="fig-note" x="52" y="158">u</text><text class="fig-note" x="14" y="158" text-anchor="end">v</text>
<text class="fig-note" x="96" y="160">v = (−4, 3), at right angles</text>
<rect class="cs-four-track" x="96" y="168" width="150" height="14"/>
<text class="fig-text" x="252" y="179">0</text>
<path class="fig-line" d="M8 202 H292"/>
<path class="fig-line" d="M8 236 H60 M34 210 V262"/>
<path class="cs-four-u" d="M34 236 L47.2 218.4"/>
<path class="cs-four-v" d="M34 236 L20.8 253.6"/>
<text class="fig-note" x="96" y="222">v = (−3, −4), opposite ways</text>
<rect class="cs-four-track" x="96" y="230" width="150" height="14"/>
<rect class="cs-four-bar" x="96" y="230" width="150" height="14" data-value="25" data-dim="w"/>
<text class="fig-text" x="252" y="241">−25</text>
</svg>
```

```html figure=cs-proof
<svg viewBox="0 0 300 168" role="img" aria-label="Left: u = (3, 4) and the line through v = (4, 3). Three gaps from the tip of u to points alpha v on the line, for alpha 0.5, 0.96 and 1.3, have lengths 2.69, 1.4 and 2.2. The shortest, at alpha 0.96, meets the line at a right angle. Right: the squared gap, 25 - 48 alpha + 25 alpha squared, as a parabola. Its lowest point is 1.96 at alpha 0.96, above zero.">
<style>.cs-proof-u { stroke: var(--fg); stroke-width: 1.5; } .cs-proof-v { stroke: var(--muted); stroke-width: 1.5; } .cs-proof-gap { stroke: var(--muted); stroke-dasharray: 3 2; } .cs-proof-best { stroke: var(--accent); stroke-width: 2; } .cs-proof-curve { fill: none; stroke: var(--fg); stroke-width: 1.5; } .cs-proof-pt { fill: var(--accent); } .cs-proof-pto { fill: var(--bg); stroke: var(--muted); }</style>
<path class="fig-line" d="M12 113.4 H141.8 M18.6 120 V12.2"/>
<path class="cs-proof-v" d="M18.6 113.4 L141.8 21"/>
<path class="cs-proof-u" d="M18.6 113.4 L84.6 25.4"/>
<text class="fig-text" x="80.6" y="21.4" text-anchor="end">u</text>
<path class="cs-proof-gap" d="M84.6 25.4 L62.6 80.4"/>
<circle class="cs-proof-pto" cx="62.6" cy="80.4" r="2.5"/>
<path class="cs-proof-best" d="M84.6 25.4 L103.1 50"/>
<circle class="cs-proof-pt" cx="103.1" cy="50" r="2.5"/>
<path class="cs-proof-gap" d="M84.6 25.4 L133 27.6"/>
<circle class="cs-proof-pto" cx="133" cy="27.6" r="2.5"/>
<text class="fig-text" x="88" y="54" text-anchor="middle">1.4</text>
<text class="fig-note" x="152" y="68" text-anchor="end">line of v</text>
<text class="fig-note" x="12" y="150">gaps from u to the line of v</text>
<path class="fig-line" d="M176 14 V120 H292"/>
<path class="cs-proof-curve" d="M176 18.1 L178.9 25.7 L181.8 33.1 L184.7 40.1 L187.6 46.8 L190.5 53.1 L193.4 59.2 L196.3 64.9 L199.2 70.3 L202.1 75.3 L205 80 L207.9 84.4 L210.8 88.5 L213.7 92.3 L216.6 95.7 L219.5 98.8 L222.4 101.6 L225.3 104 L228.2 106.1 L231.1 107.9 L234 109.4 L236.9 110.5 L239.8 111.4 L242.7 111.8 L245.6 112 L248.5 111.8 L251.4 111.4 L254.3 110.5 L257.2 109.4 L260.1 107.9 L263 106.1 L265.9 104 L268.8 101.6 L271.7 98.8 L274.6 95.7 L277.5 92.3 L280.4 88.5 L283.3 84.4 L286.2 80 L289.1 75.3 L292 70.3"/>
<circle class="cs-proof-pto" cx="212.2" cy="90.4" r="3"/>
<circle class="cs-proof-pt" cx="245.6" cy="112" r="3"/>
<circle class="cs-proof-pto" cx="270.2" cy="100.2" r="3"/>
<text class="fig-text" x="245.6" y="98" text-anchor="middle">1.96</text>
<text class="fig-note" x="172" y="22.1" text-anchor="end">25</text>
<text class="fig-note" x="172" y="124" text-anchor="end">0</text>
<text class="fig-note" x="245.6" y="134" text-anchor="middle">0.96</text>
<text class="fig-note" x="292" y="148" text-anchor="end">alpha</text>
<text class="fig-note" x="292" y="22" text-anchor="end">squared gap</text>
</svg>
```

```html figure=cs-dist
<svg viewBox="0 0 300 152" role="img" aria-label="x = (1, 3) and y = (4, -1) drawn from the origin. The segment joining their tips is x minus y, of length 5: the distance. Beside it, the lengths 3.16 and 4.12, whose difference, -0.96, is not a distance.">
<style>.cs-dist-arrow { stroke: var(--fg); stroke-width: 1.5; } .cs-dist-d { stroke: var(--accent); stroke-width: 2; }</style>
<path class="fig-line" d="M20 105.6 H152.6 M33 12 V147.2"/>
<path class="cs-dist-arrow" d="M33 105.6 L59 27.6 M33 105.6 L137 131.6"/>
<path class="cs-dist-d" d="M59 27.6 L137 131.6"/>
<path class="cs-dist-d" d="M55 30.6 L63 24.6"/>
<path class="cs-dist-d" d="M133 134.6 L141 128.6"/>
<text class="fig-text" x="53" y="31.6" text-anchor="end">x</text>
<text class="fig-text" x="143" y="143.6">y</text>
<text class="fig-text" x="106" y="75.6">5</text>
<text class="fig-text" x="190" y="30">‖x − y‖ = 5</text>
<text class="fig-note" x="190" y="58">‖x‖ = 3.16</text>
<text class="fig-note" x="190" y="76">‖y‖ = 4.12</text>
<text class="fig-note" x="190" y="104">‖x‖ − ‖y‖</text>
<text class="fig-note" x="190" y="122">= −0.96</text>
<text class="fig-note" x="190" y="140">not a distance</text>
</svg>
```

```html figure=cs-tri
<svg viewBox="0 0 300 236" role="img" aria-label="Two panels. Top: home x at (0, 0), office y at (8, 0), friend z at (3, 4). The straight way is 8; the detour through z is 5 plus 6.40, which is 11.40. Bottom: z at (3, 0), on the straight way. The detour is 3 plus 5, which is 8, equal to the straight way.">
<style>.cs-tri-straight { stroke: var(--fg); stroke-width: 1.5; } .cs-tri-detour { stroke: var(--accent); stroke-width: 2; stroke-dasharray: 5 3; } .cs-tri-pt { fill: var(--fg); }</style>
<path class="cs-tri-straight" d="M46 132 H254"/>
<path class="cs-tri-detour" d="M46 132 L124 28 L254 132"/>
<text class="fig-note" x="79" y="80" text-anchor="end">5</text>
<text class="fig-note" x="195" y="80">6.40</text>
<text class="fig-note" x="150" y="146" text-anchor="middle">8</text>
<text class="fig-text" x="124" y="20" text-anchor="middle">friend z</text>
<circle class="cs-tri-pt" cx="46" cy="132" r="3"/>
<circle class="cs-tri-pt" cx="254" cy="132" r="3"/>
<circle class="cs-tri-pt" cx="124" cy="28" r="3"/>
<text class="fig-note" x="38" y="136" text-anchor="end">x</text>
<text class="fig-note" x="262" y="136">y</text>
<text class="fig-note" x="8" y="164">5 + 6.40 = 11.40, more than 8</text>
<path class="cs-tri-straight" d="M46 196 H254"/>
<path class="cs-tri-detour" d="M46 191 H254"/>
<text class="fig-text" x="124" y="184" text-anchor="middle">z</text>
<text class="fig-note" x="85" y="210" text-anchor="middle">3</text>
<text class="fig-note" x="189" y="210" text-anchor="middle">5</text>
<circle class="cs-tri-pt" cx="46" cy="196" r="3"/>
<circle class="cs-tri-pt" cx="254" cy="196" r="3"/>
<circle class="cs-tri-pt" cx="124" cy="196" r="3"/>
<text class="fig-note" x="38" y="200" text-anchor="end">x</text>
<text class="fig-note" x="262" y="200">y</text>
<text class="fig-note" x="8" y="228">3 + 5 = 8, the same as 8</text>
<path class="fig-line" d="M8 172 H292"/>
</svg>
```

```html figure=cs-grid
<svg viewBox="0 0 300 160" role="img" aria-label="A 3 by 3 grid of distances between the features x, y and z. The diagonal is 0. x to y is 1 both ways and is marked closest. x to z is 53.98 and y to z is 53.38.">
<style>.cs-grid-cell { fill: none; stroke: var(--line); } .cs-grid-near { fill: var(--surface); stroke: var(--accent); stroke-width: 2; }</style>
<text class="fig-text" x="92" y="20" text-anchor="middle">x</text>
<text class="fig-text" x="156" y="20" text-anchor="middle">y</text>
<text class="fig-text" x="220" y="20" text-anchor="middle">z</text>
<text class="fig-text" x="50" y="47" text-anchor="end">x</text>
<rect class="cs-grid-cell" x="60" y="28" width="64" height="30"/>
<text class="fig-note" x="92" y="47" text-anchor="middle">0</text>
<rect class="cs-grid-near" x="124" y="28" width="64" height="30"/>
<text class="fig-text" x="156" y="47" text-anchor="middle">1</text>
<rect class="cs-grid-cell" x="188" y="28" width="64" height="30"/>
<text class="fig-note" x="220" y="47" text-anchor="middle">53.98</text>
<text class="fig-text" x="50" y="77" text-anchor="end">y</text>
<rect class="cs-grid-near" x="60" y="58" width="64" height="30"/>
<text class="fig-text" x="92" y="77" text-anchor="middle">1</text>
<rect class="cs-grid-cell" x="124" y="58" width="64" height="30"/>
<text class="fig-note" x="156" y="77" text-anchor="middle">0</text>
<rect class="cs-grid-cell" x="188" y="58" width="64" height="30"/>
<text class="fig-note" x="220" y="77" text-anchor="middle">53.38</text>
<text class="fig-text" x="50" y="107" text-anchor="end">z</text>
<rect class="cs-grid-cell" x="60" y="88" width="64" height="30"/>
<text class="fig-note" x="92" y="107" text-anchor="middle">53.98</text>
<rect class="cs-grid-cell" x="124" y="88" width="64" height="30"/>
<text class="fig-note" x="156" y="107" text-anchor="middle">53.38</text>
<rect class="cs-grid-cell" x="188" y="88" width="64" height="30"/>
<text class="fig-note" x="220" y="107" text-anchor="middle">0</text>
<text class="fig-note" x="60" y="140">x and y: closest, 1 apart</text>
<text class="fig-note" x="60" y="158">diagonal: each with itself, 0</text>
</svg>
```
