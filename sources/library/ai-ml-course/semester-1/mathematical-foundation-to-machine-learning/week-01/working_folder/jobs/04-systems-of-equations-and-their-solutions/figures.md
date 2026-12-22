## Figures

```html figure=kits
<svg viewBox="0 0 300 120" role="img" aria-label="A table of what each furniture kit uses and what is in stock. Wood: chair 1, table 2, cabinet 1, stock 9. Labour: 2, 1, 1, stock 8. Machine time: 1, 1, 2, stock 7. Shipping: 3, 1, 2, stock 11. The stock column is highlighted.">
  <style>.kits-have { fill: var(--surface); stroke: var(--accent); }</style>
  <rect class="kits-have" x="250" y="6" width="46" height="108" rx="4" pointer-events="none"/>
  <text class="fig-note" x="8" y="20">per kit:</text>
  <text class="fig-note" x="128" y="20" text-anchor="middle">chair</text>
  <text class="fig-note" x="176" y="20" text-anchor="middle">table</text>
  <text class="fig-note" x="226" y="20" text-anchor="middle">cabinet</text>
  <text class="fig-text" x="274" y="20" text-anchor="middle">stock</text>
  <path class="fig-line" d="M8 28 H244"/>
  <g data-item><text class="fig-note" x="8" y="46">wood</text><text class="fig-note" x="128" y="46" text-anchor="middle">1</text><text class="fig-note" x="176" y="46" text-anchor="middle">2</text><text class="fig-note" x="226" y="46" text-anchor="middle">1</text><text class="fig-text" x="274" y="46" text-anchor="middle">9</text></g>
  <g data-item><text class="fig-note" x="8" y="66">labour</text><text class="fig-note" x="128" y="66" text-anchor="middle">2</text><text class="fig-note" x="176" y="66" text-anchor="middle">1</text><text class="fig-note" x="226" y="66" text-anchor="middle">1</text><text class="fig-text" x="274" y="66" text-anchor="middle">8</text></g>
  <g data-item><text class="fig-note" x="8" y="86">machine time</text><text class="fig-note" x="128" y="86" text-anchor="middle">1</text><text class="fig-note" x="176" y="86" text-anchor="middle">1</text><text class="fig-note" x="226" y="86" text-anchor="middle">2</text><text class="fig-text" x="274" y="86" text-anchor="middle">7</text></g>
  <g data-item><text class="fig-note" x="8" y="106">shipping</text><text class="fig-note" x="128" y="106" text-anchor="middle">3</text><text class="fig-note" x="176" y="106" text-anchor="middle">1</text><text class="fig-note" x="226" y="106" text-anchor="middle">2</text><text class="fig-text" x="274" y="106" text-anchor="middle">11</text></g>
</svg>
```

```html figure=model
<svg viewBox="0 0 300 196" role="img" aria-label="Two steps. Step 1: the numbers of chair, table and cabinet kits made are named x1, x2 and x3. Step 2: the wood row 1, 2, 1 with stock 9 becomes the equation 1 times x1 plus 2 times x2 plus 1 times x3 equals 9.">
  <style>.model-new { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="model-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="16">1  name unknowns</text>
  <text class="fig-note" x="128" y="36" text-anchor="middle">chair</text>
  <path class="fig-line" d="M128 41 V51" marker-end="url(#model-arrow)"/>
  <rect class="model-new" x="112" y="54" width="32" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="123" y="68" text-anchor="middle">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="176" y="36" text-anchor="middle">table</text>
  <path class="fig-line" d="M176 41 V51" marker-end="url(#model-arrow)"/>
  <rect class="model-new" x="160" y="54" width="32" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="171" y="68" text-anchor="middle">x<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="226" y="36" text-anchor="middle">cabinet</text>
  <path class="fig-line" d="M226 41 V51" marker-end="url(#model-arrow)"/>
  <rect class="model-new" x="210" y="54" width="32" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="221" y="68" text-anchor="middle">x<tspan dy="3">3</tspan></text>
  <text class="fig-note" x="8" y="36">kits made:</text>
  <path class="fig-line" d="M8 88 H292"/>
  <text class="fig-text" x="8" y="106">2  make equation</text>
  <text class="fig-note" x="8" y="128">wood</text>
  <text class="fig-note" x="128" y="128" text-anchor="middle">1</text>
  <text class="fig-note" x="176" y="128" text-anchor="middle">2</text>
  <text class="fig-note" x="226" y="128" text-anchor="middle">1</text>
  <text class="fig-note" x="274" y="128" text-anchor="middle">9</text>
  <path class="fig-line" d="M128 133 V143" marker-end="url(#model-arrow)"/>
  <path class="fig-line" d="M176 133 V143" marker-end="url(#model-arrow)"/>
  <path class="fig-line" d="M226 133 V143" marker-end="url(#model-arrow)"/>
  <path class="fig-line" d="M274 133 V143" marker-end="url(#model-arrow)"/>
  <rect class="model-new" x="100" y="146" width="192" height="24" rx="4" pointer-events="none"/>
  <text class="fig-text"><tspan x="128" y="162" text-anchor="middle">1·x<tspan dy="3">1</tspan></tspan><tspan x="152.0" y="162" text-anchor="middle">+</tspan><tspan x="176" y="162" text-anchor="middle">2·x<tspan dy="3">2</tspan></tspan><tspan x="201.0" y="162" text-anchor="middle">+</tspan><tspan x="226" y="162" text-anchor="middle">1·x<tspan dy="3">3</tspan></tspan><tspan x="252.0" y="162" text-anchor="middle">=</tspan><tspan x="274" y="162" text-anchor="middle">9</tspan></text>
  <text class="fig-note" x="8" y="188">wood used = wood in stock</text>
</svg>
```

```html figure=elim
<svg viewBox="0 0 300 335.2" role="img" aria-label="Three panels, each with a plot on the left and algebra on the right. Panel 1: the lines x minus 2y equals 4 and x plus 2y equals 2 cross at one point. Panel 2: adding the equations gives 2x equals 6, so x equals 3, drawn as a vertical line through the crossing point. Panel 3: putting x equals 3 into the second equation gives y equals minus one half, drawn as a horizontal line through the same point.">
  <style>.elim-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .elim-b { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; } .elim-new { fill: none; stroke: var(--accent); stroke-width: 1.5; } .elim-pt { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .elim-box { fill: var(--surface); stroke: var(--accent); }</style>
  <path class="fig-line" d="M36 10 V88.4 H141"/>
  <path class="fig-line" d="M36 88.4 v3 M50 88.4 v3 M64 88.4 v3 M78 88.4 v3 M92 88.4 v3 M106 88.4 v3 M120 88.4 v3 M134 88.4 v3 M36 84.2 h-3 M36 70.2 h-3 M36 56.2 h-3 M36 42.2 h-3 M36 28.2 h-3 M36 14.2 h-3"/>
  <text class="fig-note" x="50" y="102.4" text-anchor="middle">0</text>
  <text class="fig-note" x="134" y="102.4" text-anchor="middle">6</text>
  <text class="fig-note" x="30" y="46.2" text-anchor="end">0</text>
  <text class="fig-note" x="30" y="18.2" text-anchor="end">2</text>
  <path class="elim-a" d="M36 77.2 L141 24.7"/>
  <path class="elim-b" d="M36 21.2 L141 73.7"/>
  <text class="fig-note" x="139" y="20" text-anchor="end">x − 2y = 4</text>
  <text class="fig-note" x="139" y="85.4" text-anchor="end">x + 2y = 2</text>
  <text class="fig-text" x="152" y="24">1  two equations</text>
  <text class="fig-text"><tspan x="170" y="46" text-anchor="end">x</tspan><tspan x="181.5" y="46" text-anchor="middle">−</tspan><tspan x="206" y="46" text-anchor="end">2y</tspan><tspan x="218" y="46" text-anchor="middle">=</tspan><tspan x="228" y="46">4</tspan><tspan x="170" y="62" text-anchor="end">x</tspan><tspan x="181.5" y="62" text-anchor="middle">+</tspan><tspan x="206" y="62" text-anchor="end">2y</tspan><tspan x="218" y="62" text-anchor="middle">=</tspan><tspan x="228" y="62">2</tspan></text>
  <text class="fig-note" x="152" y="84">one point on both?</text>
  <circle class="elim-pt" cx="92" cy="49.2" r="3.5"/>
  <path class="fig-line" d="M8 112.4 H292"/>
  <path class="fig-line" d="M36 122.4 V200.8 H141"/>
  <path class="fig-line" d="M36 200.8 v3 M50 200.8 v3 M64 200.8 v3 M78 200.8 v3 M92 200.8 v3 M106 200.8 v3 M120 200.8 v3 M134 200.8 v3 M36 196.6 h-3 M36 182.6 h-3 M36 168.6 h-3 M36 154.6 h-3 M36 140.6 h-3 M36 126.6 h-3"/>
  <text class="fig-note" x="50" y="214.8" text-anchor="middle">0</text>
  <text class="fig-note" x="134" y="214.8" text-anchor="middle">6</text>
  <text class="fig-note" x="30" y="158.6" text-anchor="end">0</text>
  <text class="fig-note" x="30" y="130.6" text-anchor="end">2</text>
  <path class="elim-a" d="M36 189.6 L141 137.1"/>
  <path class="elim-b" d="M36 133.6 L141 186.1"/>
  <path class="elim-new" d="M92 122.4 V200.8"/>
  <text class="fig-text" x="92" y="214.8" text-anchor="middle">3</text>
  <text class="fig-text" x="152" y="136.4">2  add them</text>
  <text class="fig-note" x="152" y="154.4">−2y and +2y cancel</text>
  <text class="fig-note" x="160" y="174.4">2x = 6</text>
  <rect class="elim-box" x="152" y="182.4" width="64" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="160" y="197.4">x = 3</text>
  <circle class="elim-pt" cx="92" cy="161.6" r="3.5"/>
  <path class="fig-line" d="M8 224.8 H292"/>
  <path class="fig-line" d="M36 234.8 V313.2 H141"/>
  <path class="fig-line" d="M36 313.2 v3 M50 313.2 v3 M64 313.2 v3 M78 313.2 v3 M92 313.2 v3 M106 313.2 v3 M120 313.2 v3 M134 313.2 v3 M36 309 h-3 M36 295 h-3 M36 281 h-3 M36 267 h-3 M36 253 h-3 M36 239 h-3"/>
  <text class="fig-note" x="50" y="327.2" text-anchor="middle">0</text>
  <text class="fig-note" x="134" y="327.2" text-anchor="middle">6</text>
  <text class="fig-note" x="30" y="271" text-anchor="end">0</text>
  <text class="fig-note" x="30" y="243" text-anchor="end">2</text>
  <path class="elim-a" d="M36 302 L141 249.5"/>
  <path class="elim-b" d="M36 246 L141 298.5"/>
  <path class="elim-new" d="M36 274 H141"/>
  <text class="fig-text" x="152" y="248.8">3  put x = 3 back</text>
  <text class="fig-note" x="152" y="266.8">into x + 2y = 2</text>
  <text class="fig-note" x="160" y="286.8">3 + 2y = 2</text>
  <rect class="elim-box" x="152" y="294.8" width="84" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="160" y="309.8">y = −1/2</text>
  <circle class="elim-pt" cx="92" cy="274" r="3.5"/>
</svg>
```

```html figure=three
<svg viewBox="0 0 300 350.4" role="img" aria-label="Three pairs of lines that share x plus 2y equals 4, with the same kind of elimination step on each. First pair, x plus 2y equals 4 and x minus 2y equals 0: the lines cross at one point, (2, 1), and subtracting leaves minus 4y equals minus 4. Second pair, x plus 2y equals 4 and x plus 2y equals 6: parallel lines, and subtracting leaves 0 equals 2. Third pair, x plus 2y equals 4 and 2x plus 4y equals 8: one line drawn twice, and subtracting twice the first leaves 0 equals 0.">
  <style>.three-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .three-b { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 6 4; } .three-pt { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .three-box { fill: var(--surface); stroke: var(--accent); }</style>
  <path class="fig-line" d="M36 10 V96.8 H141"/>
  <path class="fig-line" d="M36 96.8 v3 M50 96.8 v3 M64 96.8 v3 M78 96.8 v3 M92 96.8 v3 M106 96.8 v3 M120 96.8 v3 M134 96.8 v3 M36 88.4 h-3 M36 74.4 h-3 M36 60.4 h-3 M36 46.4 h-3 M36 32.4 h-3 M36 18.4 h-3"/>
  <text class="fig-note" x="50" y="110.8" text-anchor="middle">0</text>
  <text class="fig-note" x="134" y="110.8" text-anchor="middle">6</text>
  <text class="fig-note" x="30" y="64.4" text-anchor="end">0</text>
  <text class="fig-note" x="30" y="36.4" text-anchor="end">2</text>
  <path class="three-a" d="M36 25.4 L141 77.9"/>
  <path class="three-b" d="M36 67.4 L141 14.9"/>
  <circle class="three-pt" cx="78" cy="46.4" r="3.5"/>
  <text class="fig-text" x="152" y="22">one point</text>
  <text class="fig-note"><tspan x="170" y="42" text-anchor="end">x</tspan><tspan x="181.5" y="42" text-anchor="middle">+</tspan><tspan x="206" y="42" text-anchor="end">2y</tspan><tspan x="218" y="42" text-anchor="middle">=</tspan><tspan x="228" y="42">4</tspan><tspan x="170" y="58" text-anchor="end">x</tspan><tspan x="181.5" y="58" text-anchor="middle">−</tspan><tspan x="206" y="58" text-anchor="end">2y</tspan><tspan x="218" y="58" text-anchor="middle">=</tspan><tspan x="228" y="58">0</tspan></text>
  <text class="fig-note" x="152" y="78">eq 2 − eq 1:</text>
  <rect class="three-box" x="152" y="84" width="68" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="160" y="99">−4y = −4</text>
  <path class="fig-line" d="M8 118.8 H292"/>
  <path class="fig-line" d="M36 126.8 V213.6 H141"/>
  <path class="fig-line" d="M36 213.6 v3 M50 213.6 v3 M64 213.6 v3 M78 213.6 v3 M92 213.6 v3 M106 213.6 v3 M120 213.6 v3 M134 213.6 v3 M36 205.2 h-3 M36 191.2 h-3 M36 177.2 h-3 M36 163.2 h-3 M36 149.2 h-3 M36 135.2 h-3"/>
  <text class="fig-note" x="50" y="227.6" text-anchor="middle">0</text>
  <text class="fig-note" x="134" y="227.6" text-anchor="middle">6</text>
  <text class="fig-note" x="30" y="181.2" text-anchor="end">0</text>
  <text class="fig-note" x="30" y="153.2" text-anchor="end">2</text>
  <path class="three-a" d="M36 142.2 L141 194.7"/>
  <path class="three-b" d="M36 128.2 L141 180.7"/>
  <text class="fig-text" x="152" y="138.8">no point</text>
  <text class="fig-note"><tspan x="170" y="158.8" text-anchor="end">x</tspan><tspan x="181.5" y="158.8" text-anchor="middle">+</tspan><tspan x="206" y="158.8" text-anchor="end">2y</tspan><tspan x="218" y="158.8" text-anchor="middle">=</tspan><tspan x="228" y="158.8">4</tspan><tspan x="170" y="174.8" text-anchor="end">x</tspan><tspan x="181.5" y="174.8" text-anchor="middle">+</tspan><tspan x="206" y="174.8" text-anchor="end">2y</tspan><tspan x="218" y="174.8" text-anchor="middle">=</tspan><tspan x="228" y="174.8">6</tspan></text>
  <text class="fig-note" x="152" y="194.8">eq 2 − eq 1:</text>
  <rect class="three-box" x="152" y="200.8" width="56" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="160" y="215.8">0 = 2</text>
  <text class="fig-note" x="214" y="215.8">impossible</text>
  <path class="fig-line" d="M8 235.6 H292"/>
  <path class="fig-line" d="M36 243.6 V330.4 H141"/>
  <path class="fig-line" d="M36 330.4 v3 M50 330.4 v3 M64 330.4 v3 M78 330.4 v3 M92 330.4 v3 M106 330.4 v3 M120 330.4 v3 M134 330.4 v3 M36 322 h-3 M36 308 h-3 M36 294 h-3 M36 280 h-3 M36 266 h-3 M36 252 h-3"/>
  <text class="fig-note" x="50" y="344.4" text-anchor="middle">0</text>
  <text class="fig-note" x="134" y="344.4" text-anchor="middle">6</text>
  <text class="fig-note" x="30" y="298" text-anchor="end">0</text>
  <text class="fig-note" x="30" y="270" text-anchor="end">2</text>
  <path class="three-a" d="M36 259 L141 311.5"/>
  <path class="three-b" d="M36 259 L141 311.5"/>
  <text class="fig-text" x="152" y="255.6">the whole line</text>
  <text class="fig-note"><tspan x="170" y="275.6" text-anchor="end">x</tspan><tspan x="181.5" y="275.6" text-anchor="middle">+</tspan><tspan x="206" y="275.6" text-anchor="end">2y</tspan><tspan x="218" y="275.6" text-anchor="middle">=</tspan><tspan x="228" y="275.6">4</tspan><tspan x="170" y="291.6" text-anchor="end">2x</tspan><tspan x="181.5" y="291.6" text-anchor="middle">+</tspan><tspan x="206" y="291.6" text-anchor="end">4y</tspan><tspan x="218" y="291.6" text-anchor="middle">=</tspan><tspan x="228" y="291.6">8</tspan></text>
  <text class="fig-note" x="152" y="311.6">eq 2 − 2 × eq 1:</text>
  <rect class="three-box" x="152" y="317.6" width="56" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="160" y="332.6">0 = 0</text>
  <text class="fig-note" x="214" y="332.6">always true</text>
</svg>
```

```html figure=oneline
<svg viewBox="0 0 300 167" role="img" aria-label="The line x plus 2y equals 4 with four of its points marked by rings: (4, 0), (2, 1), (0, 2) and (minus 2, 3). A cross marks the point (2, 3), which is off the line: there x plus 2y is 8, not 4.">
  <style>.oneline-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .oneline-pt { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .oneline-off { fill: none; stroke: var(--muted); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M30 10 V145 H280"/>
  <path class="fig-line" d="M30 145 v3 M55 145 v3 M80 145 v3 M105 145 v3 M130 145 v3 M155 145 v3 M180 145 v3 M205 145 v3 M230 145 v3 M255 145 v3 M280 145 v3 M30 140 h-3 M30 115 h-3 M30 90 h-3 M30 65 h-3 M30 40 h-3 M30 15 h-3"/>
  <text class="fig-note" x="55" y="159" text-anchor="middle">−2</text>
  <text class="fig-note" x="105" y="159" text-anchor="middle">0</text>
  <text class="fig-note" x="155" y="159" text-anchor="middle">2</text>
  <text class="fig-note" x="205" y="159" text-anchor="middle">4</text>
  <text class="fig-note" x="255" y="159" text-anchor="middle">6</text>
  <text class="fig-note" x="24" y="119" text-anchor="end">0</text>
  <text class="fig-note" x="24" y="69" text-anchor="end">2</text>
  <text class="fig-note" x="24" y="19" text-anchor="end">4</text>
  <path class="oneline-a" d="M30 27.5 L265 145"/>
  <circle class="oneline-pt" cx="205" cy="115" r="3.5"/>
  <text class="fig-note" x="212" y="109">(4, 0)</text>
  <circle class="oneline-pt" cx="155" cy="90" r="3.5"/>
  <text class="fig-note" x="162" y="84">(2, 1)</text>
  <circle class="oneline-pt" cx="105" cy="65" r="3.5"/>
  <text class="fig-note" x="112" y="59">(0, 2)</text>
  <circle class="oneline-pt" cx="55" cy="40" r="3.5"/>
  <text class="fig-note" x="62" y="34">(−2, 3)</text>
  <path class="oneline-off" d="M151 36 L159 44 M151 44 L159 36"/>
  <text class="fig-note" x="163" y="44">(2, 3): 8, not 4</text>
  <text class="fig-text" x="280" y="25" text-anchor="end">x + 2y = 4</text>
</svg>
```

```html figure=plane
<svg viewBox="0 0 300 206" role="img" aria-label="Three axes x1, x2 and x3, and the plane x1 plus x2 plus x3 equals 3 drawn as a triangle through the points (3, 0, 0), (0, 3, 0) and (0, 0, 3). The point (1, 1, 1) lies on it.">
  <style>.plane-face { fill: var(--muted); fill-opacity: 0.18; stroke: var(--accent); stroke-width: 1.5; } .plane-pt { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .plane-ax { fill: none; stroke: var(--muted); } .plane-lead { fill: none; stroke: var(--muted); }</style>
  <path class="plane-ax" d="M138 150 L78.9 191.6"/>
  <path class="plane-ax" d="M138 150 L258.1 173.9"/>
  <path class="plane-ax" d="M138 150 L138 27.1"/>
  <path class="plane-face" d="M90.1 183.7 L228.1 167.9 L138 55.4 z"/>
  <text class="fig-note" x="72" y="200" text-anchor="end">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="258.1" y="166.9" text-anchor="middle">x<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="135" y="21.1" text-anchor="middle">x<tspan dy="3">3</tspan></text>
  <circle class="plane-pt" cx="90.1" cy="183.7" r="3.5"/>
  <text class="fig-note" x="82.1" y="185.7" text-anchor="end">(3, 0, 0)</text>
  <circle class="plane-pt" cx="228.1" cy="167.9" r="3.5"/>
  <text class="fig-note" x="224.1" y="185.9" text-anchor="middle">(0, 3, 0)</text>
  <circle class="plane-pt" cx="138" cy="55.4" r="3.5"/>
  <text class="fig-note" x="146" y="57.4">(0, 0, 3)</text>
  <circle class="plane-pt" cx="152.1" cy="135.7" r="3.5"/>
  <path class="plane-lead" d="M156 132 L196 118"/>
  <text class="fig-text" x="200" y="122">(1, 1, 1)</text>
  <text class="fig-text" x="292" y="20" text-anchor="end">x<tspan dy="3">1</tspan><tspan dy="-3"> + </tspan>x<tspan dy="3">2</tspan><tspan dy="-3"> + </tspan>x<tspan dy="3">3</tspan><tspan dy="-3"> = 3</tspan></text>
</svg>
```

```html figure=book
<svg viewBox="0 0 300 196" role="img" aria-label="Two planes drawn as the two pages of an open book standing upright. They meet along one straight line, the spine, which is highlighted.">
  <style>.book-face { fill: var(--muted); fill-opacity: 0.1; stroke: var(--muted); } .book-line { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="book-face" d="M150 118 L150 41.8 L198.7 53.7 L198.7 129.9 z"/>
  <path class="book-face" d="M150 118 L150 41.8 L101.3 106.1 L101.3 182.3 z"/>
  <path class="book-line" d="M150 118 L150 41.8"/>
  <text class="fig-note" x="204.7" y="71.8">plane 1</text>
  <text class="fig-note" x="95.3" y="71.8" text-anchor="end">plane 2</text>
  <text class="fig-text" x="150" y="33.8" text-anchor="middle">the shared line</text>
</svg>
```

```html figure=corner
<svg viewBox="0 0 300 204" role="img" aria-label="Three planes drawn like two walls and a floor. Each pair meets along a line, and the three lines run into one corner point, (1, 1, 1), the only point on all three planes.">
  <style>.corner-face { fill: var(--muted); fill-opacity: 0.1; stroke: var(--muted); } .corner-line { fill: none; stroke: var(--accent); stroke-width: 1.5; } .corner-pt { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .corner-lead { fill: none; stroke: var(--muted); }</style>
  <path class="corner-face" d="M150 118 L150 41.8 L198.7 53.7 L198.7 129.9 z"/>
  <path class="corner-face" d="M150 118 L150 41.8 L101.3 106.1 L101.3 182.3 z"/>
  <path class="corner-face" d="M150 118 L198.7 129.9 L150 194.2 L101.3 182.3 z"/>
  <path class="corner-line" d="M150 118 L150 41.8"/>
  <path class="corner-line" d="M150 118 L198.7 129.9"/>
  <path class="corner-line" d="M150 118 L101.3 182.3"/>
  <text class="fig-note" x="204.7" y="71.8">plane 1</text>
  <text class="fig-note" x="95.3" y="71.8" text-anchor="end">plane 2</text>
  <text class="fig-note" x="194.7" y="196.2">plane 3</text>
  <circle class="corner-pt" cx="150" cy="118" r="3.5"/>
  <text class="fig-text" x="150" y="33.8" text-anchor="middle">one shared point</text>
  <text class="fig-text" x="90" y="122" text-anchor="end">(1, 1, 1)</text>
  <path class="corner-lead" d="M93 118 H145"/>
</svg>
```

```html figure=uniq
<svg viewBox="0 0 300 314" role="img" aria-label="Elimination on the system x1 plus x2 plus x3 equals 3, x1 minus x2 plus 2 x3 equals 2, x2 plus x3 equals 2. Step 1: equation 1 minus equation 2 gives 2 x2 minus x3 equals 1. Step 2: adding equation 3 gives 3 x2 equals 3, so x2 is 1. Step 3: equation 3 then gives x3 equals 1. Step 4: equation 1 then gives x1 equals 1.">
  <style>.uniq-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="18">the system</text>
  <text class="fig-note" x="8" y="38">eq 1</text>
  <text class="fig-note" x="8" y="54">eq 2</text>
  <text class="fig-note" x="8" y="70">eq 3</text>
  <text class="fig-text"><tspan x="90" y="38" text-anchor="end">x<tspan dy="3">1</tspan></tspan><tspan x="101" y="38" text-anchor="middle">+</tspan><tspan x="132" y="38" text-anchor="end">x<tspan dy="3">2</tspan></tspan><tspan x="143" y="38" text-anchor="middle">+</tspan><tspan x="174" y="38" text-anchor="end">x<tspan dy="3">3</tspan></tspan><tspan x="186" y="38" text-anchor="middle">=</tspan><tspan x="196" y="38">3</tspan><tspan x="90" y="54" text-anchor="end">x<tspan dy="3">1</tspan></tspan><tspan x="101" y="54" text-anchor="middle">−</tspan><tspan x="132" y="54" text-anchor="end">x<tspan dy="3">2</tspan></tspan><tspan x="143" y="54" text-anchor="middle">+</tspan><tspan x="174" y="54" text-anchor="end">2x<tspan dy="3">3</tspan></tspan><tspan x="186" y="54" text-anchor="middle">=</tspan><tspan x="196" y="54">2</tspan><tspan x="132" y="70" text-anchor="end">x<tspan dy="3">2</tspan></tspan><tspan x="143" y="70" text-anchor="middle">+</tspan><tspan x="174" y="70" text-anchor="end">x<tspan dy="3">3</tspan></tspan><tspan x="186" y="70" text-anchor="middle">=</tspan><tspan x="196" y="70">2</tspan></text>
  <path class="fig-line" d="M8 88 H292"/>
  <text class="fig-note" x="8" y="106">1  eq 1 − eq 2: x<tspan dy="3">1</tspan><tspan dy="-3"> cancels</tspan></text>
  <rect class="uniq-box" x="56" y="114" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text"><tspan x="132" y="129" text-anchor="end">2x<tspan dy="3">2</tspan></tspan><tspan x="143" y="129" text-anchor="middle">−</tspan><tspan x="174" y="129" text-anchor="end">x<tspan dy="3">3</tspan></tspan><tspan x="186" y="129" text-anchor="middle">=</tspan><tspan x="196" y="129">1</tspan></text>
  <path class="fig-line" d="M8 144 H292"/>
  <text class="fig-note" x="8" y="162">2  add eq 3: x<tspan dy="3">3</tspan><tspan dy="-3"> cancels</tspan></text>
  <rect class="uniq-box" x="56" y="170" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text"><tspan x="132" y="185" text-anchor="end">3x<tspan dy="3">2</tspan></tspan><tspan x="186" y="185" text-anchor="middle">=</tspan><tspan x="196" y="185">3,  so x<tspan dy="3">2</tspan><tspan dy="-3"> = 1</tspan></tspan></text>
  <path class="fig-line" d="M8 200 H292"/>
  <text class="fig-note" x="8" y="218">3  put x<tspan dy="3">2</tspan><tspan dy="-3"> = 1 into eq 3</tspan></text>
  <rect class="uniq-box" x="56" y="226" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="64" y="241">1 + x<tspan dy="3">3</tspan><tspan dy="-3"> = 2,  so </tspan>x<tspan dy="3">3</tspan><tspan dy="-3"> = 1</tspan></text>
  <path class="fig-line" d="M8 256 H292"/>
  <text class="fig-note" x="8" y="274">4  put both into eq 1</text>
  <rect class="uniq-box" x="56" y="282" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="64" y="297">x<tspan dy="3">1</tspan><tspan dy="-3"> + 1 + 1 = 3,  so </tspan>x<tspan dy="3">1</tspan><tspan dy="-3"> = 1</tspan></text>
</svg>
```

```html figure=third
<svg viewBox="0 0 300 256" role="img" aria-label="The equations x1 plus x2 plus x3 equals 3 and x1 minus x2 plus 2 x3 equals 2 add up to 2 x1 plus 3 x3 equals 5. Three different third equations follow, in aligned columns. With x2 plus x3 equals 2 the system has one point, (1, 1, 1). With 2 x1 plus 3 x3 equals 1, the sum minus the third equation leaves 0 equals 4, and there is no point. With 2 x1 plus 3 x3 equals 5 it leaves 0 equals 0, and a whole line of points is left.">
  <style>.third-box { fill: var(--surface); stroke: var(--accent); } .third-num { fill: none; stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="16">the same first two equations</text>
  <text class="fig-note" x="8" y="74">sum</text>
  <text class="fig-note"><tspan x="90" y="36" text-anchor="end">x<tspan dy="3">1</tspan></tspan><tspan x="101" y="36" text-anchor="middle">+</tspan><tspan x="132" y="36" text-anchor="end">x<tspan dy="3">2</tspan></tspan><tspan x="143" y="36" text-anchor="middle">+</tspan><tspan x="174" y="36" text-anchor="end">x<tspan dy="3">3</tspan></tspan><tspan x="186" y="36" text-anchor="middle">=</tspan><tspan x="196" y="36">3</tspan><tspan x="90" y="52" text-anchor="end">x<tspan dy="3">1</tspan></tspan><tspan x="101" y="52" text-anchor="middle">−</tspan><tspan x="132" y="52" text-anchor="end">x<tspan dy="3">2</tspan></tspan><tspan x="143" y="52" text-anchor="middle">+</tspan><tspan x="174" y="52" text-anchor="end">2x<tspan dy="3">3</tspan></tspan><tspan x="186" y="52" text-anchor="middle">=</tspan><tspan x="196" y="52">2</tspan></text>
  <text class="fig-text"><tspan x="90" y="74" text-anchor="end">2x<tspan dy="3">1</tspan></tspan><tspan x="143" y="74" text-anchor="middle">+</tspan><tspan x="174" y="74" text-anchor="end">3x<tspan dy="3">3</tspan></tspan><tspan x="186" y="74" text-anchor="middle">=</tspan><tspan x="196" y="74">5</tspan></text>
  <path class="fig-line" d="M8 86 H292"/>
  <text class="fig-note" x="8" y="104">three different third equations</text>
  <text class="fig-text"><tspan x="132" y="128" text-anchor="end">x<tspan dy="3">2</tspan></tspan><tspan x="143" y="128" text-anchor="middle">+</tspan><tspan x="174" y="128" text-anchor="end">x<tspan dy="3">3</tspan></tspan><tspan x="186" y="128" text-anchor="middle">=</tspan><tspan x="196" y="128">2</tspan></text>
  <text class="fig-note" x="24" y="146">worked below: (1, 1, 1)</text>
  <rect class="third-box" x="216" y="123" width="76" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="254" y="138" text-anchor="middle">one point</text>
  <text class="fig-text"><tspan x="90" y="176" text-anchor="end">2x<tspan dy="3">1</tspan></tspan><tspan x="143" y="176" text-anchor="middle">+</tspan><tspan x="174" y="176" text-anchor="end">3x<tspan dy="3">3</tspan></tspan><tspan x="186" y="176" text-anchor="middle">=</tspan><tspan x="196" y="176">1</tspan></text>
  <rect class="third-num" x="192" y="163" width="13" height="18" rx="4" pointer-events="none"/>
  <text class="fig-note" x="24" y="194">sum − third:  <tspan class="fig-text">0 = 4</tspan></text>
  <rect class="third-box" x="216" y="171" width="76" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="254" y="186" text-anchor="middle">no point</text>
  <text class="fig-text"><tspan x="90" y="224" text-anchor="end">2x<tspan dy="3">1</tspan></tspan><tspan x="143" y="224" text-anchor="middle">+</tspan><tspan x="174" y="224" text-anchor="end">3x<tspan dy="3">3</tspan></tspan><tspan x="186" y="224" text-anchor="middle">=</tspan><tspan x="196" y="224">5</tspan></text>
  <rect class="third-num" x="192" y="211" width="13" height="18" rx="4" pointer-events="none"/>
  <text class="fig-note" x="24" y="242">sum − third:  <tspan class="fig-text">0 = 0</tspan></text>
  <rect class="third-box" x="216" y="219" width="76" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="254" y="234" text-anchor="middle">a line</text>
  <path class="fig-line" d="M8 158 H292 M8 206 H292"/>
</svg>
```

```html figure=tent
<svg viewBox="0 0 300 236" role="img" aria-label="A sketch of three planes arranged like a tent: plane 3 is the floor, planes 1 and 2 are the two sloping sides. Planes 1 and 2 meet along the ridge, and each side meets the floor along a bottom edge. The three lines are highlighted and are parallel, so no point lies on all three planes. With the third equation 2 x1 plus 3 x3 equals 1, elimination ends in 0 equals 4.">
  <style>.tent-face { fill: var(--muted); fill-opacity: 0.12; stroke: var(--muted); } .tent-line { fill: none; stroke: var(--accent); stroke-width: 2.5; } .tent-lead { fill: none; stroke: var(--muted); } .tent-box { fill: var(--surface); stroke: var(--accent); }</style>
  <path class="tent-face" d="M40 170 L180 170 L270 115 L130 115 z"/>
  <path class="tent-face" d="M180 170 L110 80 L200 25 L270 115 z"/>
  <path class="tent-face" d="M40 170 L110 80 L200 25 L130 115 z"/>
  <path class="tent-line" d="M110 80 L200 25"/>
  <path class="tent-line" d="M40 170 L130 115"/>
  <path class="tent-line" d="M180 170 L270 115"/>
  <text class="fig-note" x="8" y="18">2x<tspan dy="3">1</tspan><tspan dy="-3"> + 3</tspan>x<tspan dy="3">3</tspan><tspan dy="-3"> = 1</tspan></text>
  <text class="fig-note" x="8" y="118">plane 1</text>
  <path class="tent-lead" d="M56 116 L80 132"/>
  <text class="fig-note" x="292" y="70" text-anchor="end">plane 2</text>
  <path class="tent-lead" d="M250 74 L232 98"/>
  <text class="fig-note" x="110" y="196" text-anchor="middle">plane 3</text>
  <path class="tent-lead" d="M110 186 L110 164"/>
  <rect class="tent-box" x="8" y="206" width="52" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="34" y="221" text-anchor="middle">0 = 4</text>
  <text class="fig-text" x="68" y="221">no common point</text>
</svg>
```

```html figure=edge
<svg viewBox="0 0 300 136" role="img" aria-label="Three small panels, each showing three planes seen edge on, so that each plane is a straight line. First: three lines through one point, which is the shared line seen end on. Second: three lines forming a triangle, the tent, with no point on all three. Third: two parallel lines crossed by a third line, also with no point on all three.">
  <style>.edge-l { fill: none; stroke: var(--fg); stroke-width: 1.5; } .edge-pt { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .edge-tri { fill: var(--accent); fill-opacity: 0.2; stroke: none; }</style>
  <rect class="fig-box" x="8" y="10" width="86" height="86" rx="4"/>
  <path class="edge-l" d="M8 85.2 L94 20.8"/>
  <path class="edge-l" d="M8 32.9 L94 73.1"/>
  <path class="edge-l" d="M8 53 L94 53"/>
  <circle class="edge-pt" cx="51" cy="53" r="3.5"/>
  <text class="fig-text" x="51" y="112" text-anchor="middle">shared line</text>
  <text class="fig-note" x="51" y="128" text-anchor="middle">many answers</text>
  <rect class="fig-box" x="107" y="10" width="86" height="86" rx="4"/>
  <path class="edge-tri" d="M146.9 45.3 L131.5 56.8 L171.5 56.8 z"/>
  <path class="edge-l" d="M107 75.2 L193 10.8"/>
  <path class="edge-l" d="M107 26.7 L193 66.9"/>
  <path class="edge-l" d="M107 56.8 L193 56.8"/>
  <text class="fig-text" x="150" y="112" text-anchor="middle">tent</text>
  <text class="fig-note" x="150" y="128" text-anchor="middle">no answer</text>
  <rect class="fig-box" x="206" y="10" width="86" height="86" rx="4"/>
  <path class="edge-l" d="M206 92.7 L292 28.3"/>
  <path class="edge-l" d="M206 77.7 L292 13.3"/>
  <path class="edge-l" d="M206 32.9 L292 73.1"/>
  <text class="fig-text" x="249" y="112" text-anchor="middle">two parallel</text>
  <text class="fig-note" x="249" y="128" text-anchor="middle">no answer</text>
</svg>
```

```html figure=solve
<svg viewBox="0 0 300 258" role="img" aria-label="Elimination on the furniture system, wood, labour and machine time. Step 1: equation 2 minus twice equation 1 gives minus 3 x2 minus x3 equals minus 10. Step 2: equation 3 minus equation 1 gives minus x2 plus x3 equals minus 2. Step 3 is left to the reader: add the two new equations and find x2, then x3, then x1.">
  <style>.solve-box { fill: var(--surface); stroke: var(--accent); } .solve-ask { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; }</style>
  <text class="fig-note" x="8" y="18">three of the four rows</text>
  <text class="fig-note" x="8" y="38">wood</text>
  <text class="fig-note" x="8" y="54">labour</text>
  <text class="fig-note" x="8" y="70">machine</text>
  <text class="fig-text"><tspan x="90" y="38" text-anchor="end">x<tspan dy="3">1</tspan></tspan><tspan x="101" y="38" text-anchor="middle">+</tspan><tspan x="132" y="38" text-anchor="end">2x<tspan dy="3">2</tspan></tspan><tspan x="143" y="38" text-anchor="middle">+</tspan><tspan x="174" y="38" text-anchor="end">x<tspan dy="3">3</tspan></tspan><tspan x="186" y="38" text-anchor="middle">=</tspan><tspan x="196" y="38">9</tspan><tspan x="90" y="54" text-anchor="end">2x<tspan dy="3">1</tspan></tspan><tspan x="101" y="54" text-anchor="middle">+</tspan><tspan x="132" y="54" text-anchor="end">x<tspan dy="3">2</tspan></tspan><tspan x="143" y="54" text-anchor="middle">+</tspan><tspan x="174" y="54" text-anchor="end">x<tspan dy="3">3</tspan></tspan><tspan x="186" y="54" text-anchor="middle">=</tspan><tspan x="196" y="54">8</tspan><tspan x="90" y="70" text-anchor="end">x<tspan dy="3">1</tspan></tspan><tspan x="101" y="70" text-anchor="middle">+</tspan><tspan x="132" y="70" text-anchor="end">x<tspan dy="3">2</tspan></tspan><tspan x="143" y="70" text-anchor="middle">+</tspan><tspan x="174" y="70" text-anchor="end">2x<tspan dy="3">3</tspan></tspan><tspan x="186" y="70" text-anchor="middle">=</tspan><tspan x="196" y="70">7</tspan></text>
  <path class="fig-line" d="M8 88 H292"/>
  <text class="fig-note" x="8" y="106">1  labour − 2 × wood: x<tspan dy="3">1</tspan><tspan dy="-3"> cancels</tspan></text>
  <rect class="solve-box" x="56" y="114" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text"><tspan x="132" y="129" text-anchor="end">−3x<tspan dy="3">2</tspan></tspan><tspan x="143" y="129" text-anchor="middle">−</tspan><tspan x="174" y="129" text-anchor="end">x<tspan dy="3">3</tspan></tspan><tspan x="186" y="129" text-anchor="middle">=</tspan><tspan x="196" y="129">−10</tspan></text>
  <path class="fig-line" d="M8 144 H292"/>
  <text class="fig-note" x="8" y="162">2  machine − wood: x<tspan dy="3">1</tspan><tspan dy="-3"> cancels</tspan></text>
  <rect class="solve-box" x="56" y="170" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text"><tspan x="132" y="185" text-anchor="end">−x<tspan dy="3">2</tspan></tspan><tspan x="143" y="185" text-anchor="middle">+</tspan><tspan x="174" y="185" text-anchor="end">x<tspan dy="3">3</tspan></tspan><tspan x="186" y="185" text-anchor="middle">=</tspan><tspan x="196" y="185">−2</tspan></text>
  <path class="fig-line" d="M8 200 H292"/>
  <text class="fig-note" x="8" y="218">3  your turn: add the two</text>
  <rect class="solve-ask" x="56" y="226" width="68" height="22" rx="4" pointer-events="none"/>
  <text class="fig-note" x="64" y="241">x<tspan dy="3">2</tspan><tspan dy="-3"> = ?</tspan></text>
  <rect class="solve-ask" x="132" y="226" width="68" height="22" rx="4" pointer-events="none"/>
  <text class="fig-note" x="140" y="241">x<tspan dy="3">3</tspan><tspan dy="-3"> = ?</tspan></text>
  <rect class="solve-ask" x="208" y="226" width="68" height="22" rx="4" pointer-events="none"/>
  <text class="fig-note" x="216" y="241">x<tspan dy="3">1</tspan><tspan dy="-3"> = ?</tspan></text>
</svg>
```

```html figure=check
<svg viewBox="0 0 300 124" role="img" aria-label="The answer 2 chair kits, 3 table kits and 1 cabinet kit put into all four equations. Wood: 1 times 2 plus 2 times 3 plus 1 times 1 equals 9. Labour: 2 times 2 plus 1 times 3 plus 1 times 1 equals 8. Machine time: 1 times 2 plus 1 times 3 plus 2 times 1 equals 7. Shipping: 3 times 2 plus 1 times 3 plus 2 times 1 equals 11. All four hold.">
  <style>.check-ok { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="8" y="20">put in:</text>
  <text class="fig-text" x="110" y="20" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"> = 2</tspan></text>
  <text class="fig-text" x="160" y="20" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"> = 3</tspan></text>
  <text class="fig-text" x="210" y="20" text-anchor="middle">x<tspan dy="3">3</tspan><tspan dy="-3"> = 1</tspan></text>
  <path class="fig-line" d="M8 28 H292"/>
  <g data-item><text class="fig-note" x="8" y="48">wood</text><text class="fig-note"><tspan x="110" y="48" text-anchor="middle">1·2</tspan><tspan x="135.0" y="48" text-anchor="middle">+</tspan><tspan x="160" y="48" text-anchor="middle">2·3</tspan><tspan x="185.0" y="48" text-anchor="middle">+</tspan><tspan x="210" y="48" text-anchor="middle">1·1</tspan><tspan x="240" y="48" text-anchor="middle">=</tspan><tspan x="262" y="48" text-anchor="end">9</tspan></text><path class="check-ok" d="M274 43 l4 4 l7 -9"/></g>
  <g data-item><text class="fig-note" x="8" y="70">labour</text><text class="fig-note"><tspan x="110" y="70" text-anchor="middle">2·2</tspan><tspan x="135.0" y="70" text-anchor="middle">+</tspan><tspan x="160" y="70" text-anchor="middle">1·3</tspan><tspan x="185.0" y="70" text-anchor="middle">+</tspan><tspan x="210" y="70" text-anchor="middle">1·1</tspan><tspan x="240" y="70" text-anchor="middle">=</tspan><tspan x="262" y="70" text-anchor="end">8</tspan></text><path class="check-ok" d="M274 65 l4 4 l7 -9"/></g>
  <g data-item><text class="fig-note" x="8" y="92">machine</text><text class="fig-note"><tspan x="110" y="92" text-anchor="middle">1·2</tspan><tspan x="135.0" y="92" text-anchor="middle">+</tspan><tspan x="160" y="92" text-anchor="middle">1·3</tspan><tspan x="185.0" y="92" text-anchor="middle">+</tspan><tspan x="210" y="92" text-anchor="middle">2·1</tspan><tspan x="240" y="92" text-anchor="middle">=</tspan><tspan x="262" y="92" text-anchor="end">7</tspan></text><path class="check-ok" d="M274 87 l4 4 l7 -9"/></g>
  <g data-item><text class="fig-note" x="8" y="114">shipping</text><text class="fig-note"><tspan x="110" y="114" text-anchor="middle">3·2</tspan><tspan x="135.0" y="114" text-anchor="middle">+</tspan><tspan x="160" y="114" text-anchor="middle">1·3</tspan><tspan x="185.0" y="114" text-anchor="middle">+</tspan><tspan x="210" y="114" text-anchor="middle">2·1</tspan><tspan x="240" y="114" text-anchor="middle">=</tspan><tspan x="262" y="114" text-anchor="end">11</tspan></text><path class="check-ok" d="M274 109 l4 4 l7 -9"/></g>
</svg>
```

```html figure=again
<svg viewBox="0 0 300 148" role="img" aria-label="Three small plots labelled A, B and C, each with two lines on axes x1 and x2. In A the lines 2 x1 minus 4 x2 equals 1 and 4 x1 plus 4 x2 equals 5 cross at one point, (1, 1/4), marked with a ring. In B both equations are 4 x1 plus 4 x2 equals 5, one line. In C, drawn at a smaller scale, the lines 4 x1 plus 4 x2 equals 5 and x1 plus x2 equals 10 are parallel.">
  <style>.again-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .again-b { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .again-pt { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .again-lead { fill: none; stroke: var(--muted); }</style>
  <path class="fig-line" d="M24 24 V94 H94"/>
  <path class="fig-line" d="M35.7 94 v3 M59 94 v3 M82.3 94 v3 M24 82.3 h-3 M24 59 h-3 M24 35.7 h-3"/>
  <text class="fig-note" x="35.7" y="108" text-anchor="middle">0</text>
  <text class="fig-note" x="82.3" y="108" text-anchor="middle">2</text>
  <text class="fig-note" x="18" y="86.3" text-anchor="end">0</text>
  <text class="fig-note" x="18" y="39.7" text-anchor="end">2</text>
  <path class="again-a" d="M24 94 L94 59"/>
  <path class="again-b" d="M24 41.5 L76.5 94"/>
  <circle class="again-pt" cx="59" cy="76.5" r="3.5"/>
  <path class="again-lead" d="M61 73 L68 55"/>
  <text class="fig-note" x="96" y="50" text-anchor="end">(1, 1/4)</text>
  <text class="fig-text" x="59" y="14" text-anchor="middle">A</text>
  <text class="fig-note" x="59" y="126" text-anchor="middle">one point</text>
  <path class="fig-line" d="M122 24 V94 H192"/>
  <path class="fig-line" d="M133.7 94 v3 M157 94 v3 M180.3 94 v3 M122 82.3 h-3 M122 59 h-3 M122 35.7 h-3"/>
  <text class="fig-note" x="133.7" y="108" text-anchor="middle">0</text>
  <text class="fig-note" x="180.3" y="108" text-anchor="middle">2</text>
  <text class="fig-note" x="116" y="86.3" text-anchor="end">0</text>
  <text class="fig-note" x="116" y="39.7" text-anchor="end">2</text>
  <path class="again-a" d="M122 41.5 L174.5 94"/>
  <path class="again-b" d="M122 41.5 L174.5 94"/>
  <text class="fig-text" x="157" y="14" text-anchor="middle">B</text>
  <text class="fig-note" x="157" y="126" text-anchor="middle">one line</text>
  <path class="fig-line" d="M220 24 V94 H290"/>
  <path class="fig-line" d="M220 94 v3 M230 94 v3 M240 94 v3 M250 94 v3 M260 94 v3 M270 94 v3 M280 94 v3 M290 94 v3 M220 94 h-3 M220 84 h-3 M220 74 h-3 M220 64 h-3 M220 54 h-3 M220 44 h-3 M220 34 h-3 M220 24 h-3"/>
  <text class="fig-note" x="230" y="108" text-anchor="middle">0</text>
  <text class="fig-note" x="280" y="108" text-anchor="middle">10</text>
  <text class="fig-note" x="214" y="88" text-anchor="end">0</text>
  <text class="fig-note" x="214" y="38" text-anchor="end">10</text>
  <path class="again-b" d="M220 67.8 L246.2 94"/>
  <path class="again-a" d="M220 24 L290 94"/>
  <text class="fig-text" x="255" y="14" text-anchor="middle">C</text>
  <text class="fig-note" x="255" y="126" text-anchor="middle">parallel</text>
  <text class="fig-note" x="255" y="142" text-anchor="middle">other scale</text>
</svg>
```

```html figure=againsteps
<svg viewBox="0 0 300 224" role="img" aria-label="Four steps. A, step 1: adding 2 x1 minus 4 x2 equals 1 and 4 x1 plus 4 x2 equals 5 cancels x2 and gives 6 x1 equals 6, so x1 is 1. Step 2: putting x1 equals 1 into the first equation gives 2 minus 4 x2 equals 1, so x2 is one quarter. C, step 3: dividing 4 x1 plus 4 x2 equals 5 by 4 gives x1 plus x2 equals five quarters. Step 4: the second equation of C says x1 plus x2 equals 10, so no point is on both lines.">
  <style>.againsteps-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="18">1  A: add them, x<tspan dy="3">2</tspan><tspan dy="-3"> cancels</tspan></text>
  <rect class="againsteps-box" x="56" y="26" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="64" y="41">6x<tspan dy="3">1</tspan><tspan dy="-3"> = 6,  so </tspan>x<tspan dy="3">1</tspan><tspan dy="-3"> = 1</tspan></text>
  <path class="fig-line" d="M8 56 H292"/>
  <text class="fig-note" x="8" y="74">2  A: put x<tspan dy="3">1</tspan><tspan dy="-3"> = 1 into the first</tspan></text>
  <rect class="againsteps-box" x="56" y="82" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="64" y="97">2 − 4x<tspan dy="3">2</tspan><tspan dy="-3"> = 1,  so </tspan>x<tspan dy="3">2</tspan><tspan dy="-3"> = 1/4</tspan></text>
  <path class="fig-line" d="M8 112 H292"/>
  <text class="fig-note" x="8" y="130">3  C: divide the first by 4</text>
  <rect class="againsteps-box" x="56" y="138" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="64" y="153">x<tspan dy="3">1</tspan><tspan dy="-3"> + </tspan>x<tspan dy="3">2</tspan><tspan dy="-3"> = 5/4</tspan></text>
  <path class="fig-line" d="M8 168 H292"/>
  <text class="fig-note" x="8" y="186">4  C: compare the second</text>
  <rect class="againsteps-box" x="56" y="194" width="100" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="64" y="209">x<tspan dy="3">1</tspan><tspan dy="-3"> + </tspan>x<tspan dy="3">2</tspan><tspan dy="-3"> = 10</tspan></text>
  <text class="fig-note" x="164" y="209">so no point</text>
</svg>
```

```html figure=four
<svg viewBox="0 0 300 188" role="img" aria-label="A system in four unknowns: x1 plus x2 plus x3 plus x4 equals 4, x1 minus x2 plus x3 minus x4 equals 0, and 2 x1 plus 2 x3 equals 9. Adding the first two gives 2 x1 plus 2 x3 equals 4. Subtracting that from the third leaves 0 equals 5, so there is no solution.">
  <style>.four-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="18">four unknowns: nothing to draw</text>
  <text class="fig-note" x="8" y="38">eq 1</text>
  <text class="fig-note" x="8" y="54">eq 2</text>
  <text class="fig-note" x="8" y="70">eq 3</text>
  <text class="fig-text"><tspan x="82" y="38" text-anchor="end">x<tspan dy="3">1</tspan></tspan><tspan x="93" y="38" text-anchor="middle">+</tspan><tspan x="124" y="38" text-anchor="end">x<tspan dy="3">2</tspan></tspan><tspan x="135" y="38" text-anchor="middle">+</tspan><tspan x="166" y="38" text-anchor="end">x<tspan dy="3">3</tspan></tspan><tspan x="177" y="38" text-anchor="middle">+</tspan><tspan x="208" y="38" text-anchor="end">x<tspan dy="3">4</tspan></tspan><tspan x="220" y="38" text-anchor="middle">=</tspan><tspan x="230" y="38">4</tspan><tspan x="82" y="54" text-anchor="end">x<tspan dy="3">1</tspan></tspan><tspan x="93" y="54" text-anchor="middle">−</tspan><tspan x="124" y="54" text-anchor="end">x<tspan dy="3">2</tspan></tspan><tspan x="135" y="54" text-anchor="middle">+</tspan><tspan x="166" y="54" text-anchor="end">x<tspan dy="3">3</tspan></tspan><tspan x="177" y="54" text-anchor="middle">−</tspan><tspan x="208" y="54" text-anchor="end">x<tspan dy="3">4</tspan></tspan><tspan x="220" y="54" text-anchor="middle">=</tspan><tspan x="230" y="54">0</tspan><tspan x="82" y="70" text-anchor="end">2x<tspan dy="3">1</tspan></tspan><tspan x="135" y="70" text-anchor="middle">+</tspan><tspan x="166" y="70" text-anchor="end">2x<tspan dy="3">3</tspan></tspan><tspan x="220" y="70" text-anchor="middle">=</tspan><tspan x="230" y="70">9</tspan></text>
  <path class="fig-line" d="M8 82 H292"/>
  <text class="fig-note" x="8" y="100">1  eq 1 + eq 2: x<tspan dy="3">2</tspan><tspan dy="-3"> and </tspan>x<tspan dy="3">4</tspan><tspan dy="-3"> cancel</tspan></text>
  <text class="fig-note"><tspan x="82" y="120" text-anchor="end">2x<tspan dy="3">1</tspan></tspan><tspan x="135" y="120" text-anchor="middle">+</tspan><tspan x="166" y="120" text-anchor="end">2x<tspan dy="3">3</tspan></tspan><tspan x="220" y="120" text-anchor="middle">=</tspan><tspan x="230" y="120">4</tspan></text>
  <path class="fig-line" d="M8 132 H292"/>
  <text class="fig-note" x="8" y="150">2  eq 3 − that: all cancel</text>
  <rect class="four-box" x="48" y="158" width="64" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="56" y="173">0 = 5</text>
  <text class="fig-note" x="120" y="173">never true: no solution</text>
</svg>
```
