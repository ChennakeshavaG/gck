## Figures

```html figure=xty
<svg viewBox="0 0 300 150" role="img" aria-label="The row x transpose, 1 and 1, times the column y, 1 and minus 2. First entries: 1 times 1 is 1. Second entries: 1 times minus 2 is minus 2. Added: minus 1.">
<style>.xty-hi { fill: var(--surface); stroke: var(--accent); } .xty-sum { fill: var(--surface); stroke: var(--accent); }</style>
<text class="fig-note" x="8" y="16">x<tspan dy="-4">T</tspan><tspan dy="4">, a row</tspan></text>
<text class="fig-text" x="36.0" y="44" text-anchor="middle">1</text>
<text class="fig-text" x="60.0" y="44" text-anchor="middle">1</text>
<path class="fig-line" d="M25 32 H20 V49 H25 M71 32 H76 V49 H71"/>
<text class="fig-note" x="150" y="16">y, a column</text>
<rect class="xty-hi" x="27" y="31" width="18" height="18" rx="4" pointer-events="none"/>
<rect class="xty-hi" x="164" y="31" width="22" height="18" rx="4" pointer-events="none"/>
<text class="fig-text" x="175.0" y="44" text-anchor="middle">1</text>
<text class="fig-text" x="175.0" y="60" text-anchor="middle">−2</text>
<path class="fig-line" d="M164 32 H159 V65 H164 M186 32 H191 V65 H186"/>
<text class="fig-note" x="110" y="52" text-anchor="middle">times</text>
<path class="fig-line" d="M8 82 H292"/>
<text class="fig-note" x="8" y="100">first with first</text>
<text class="fig-text" x="150" y="100">1 × 1 = 1</text>
<text class="fig-note" x="8" y="118">second with second</text>
<text class="fig-text" x="150" y="118">1 × (−2) = −2</text>
<rect class="xty-sum" x="144" y="126" width="104" height="20" rx="4" pointer-events="none"/>
<text class="fig-note" x="8" y="140">add</text>
<text class="fig-text" x="150" y="140">x<tspan dy="-4">T</tspan><tspan dy="4">y = 1 − 2 = −1</tspan></text>
</svg>
```

```html figure=shadow
<svg viewBox="0 0 300 214" role="img" aria-label="Two panels on the same scale. Left: x is (2, 1), y is (1, 2); dropping y straight onto the line of x gives a shadow of length 1.79 along x, and x transpose y is 4, the length of x, 2.24, times 1.79. Right: x is (1, 1), y is (1, minus 2); the shadow falls behind the start of x, length minus 0.71, and x transpose y is minus 1, which is 1.41 times minus 0.71.">
<style>.shadow-ext { fill: none; stroke: var(--line); stroke-dasharray: 3 3; } .shadow-drop { fill: none; stroke: var(--muted); stroke-dasharray: 2 3; } .shadow-v { fill: none; stroke: var(--fg); stroke-width: 1.5; } .shadow-len { fill: none; stroke: var(--accent); stroke-width: 4; } .shadow-head { fill: var(--fg); }</style>
<defs><marker id="shadow-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="shadow-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<path class="shadow-ext" d="M11.5 130.3 L108.8 81.6"/>
<path class="shadow-len" d="M24 124 L88.0 92.0"/>
<path class="shadow-drop" d="M64 44 L88.0 92.0"/>
<path class="fig-line" d="M82.6 94.7 L80.0 89.3 L85.3 86.6"/>
<path class="shadow-v" d="M24 124 L104 84" marker-end="url(#shadow-arrow)"/>
<path class="shadow-v" d="M24 124 L64 44" marker-end="url(#shadow-arrow)"/>
<path class="shadow-ext" d="M171.6 118.4 L256.4 33.6"/>
<path class="shadow-len" d="M214 76 L194.0 96.0"/>
<path class="shadow-drop" d="M254 156 L194.0 96.0"/>
<path class="fig-line" d="M189.8 100.2 L194.0 104.5 L198.2 100.2"/>
<path class="shadow-v" d="M214 76 L254 36" marker-end="url(#shadow-arrow)"/>
<path class="shadow-v" d="M214 76 L254 156" marker-end="url(#shadow-arrow)"/>
<text class="fig-text" x="106" y="98">x</text>
<text class="fig-text" x="58" y="46" text-anchor="end">y</text>
<text class="fig-note" x="54" y="140">shadow</text>
<text class="fig-text" x="244" y="30" text-anchor="end">x</text>
<text class="fig-text" x="260" y="158">y</text>
<text class="fig-note" x="193" y="84" text-anchor="end">shadow</text>
<path class="fig-line" d="M150 10 V160"/>
<text class="fig-text" x="75" y="186" text-anchor="middle">x<tspan dy="-4">T</tspan><tspan dy="4">y = 4</tspan></text>
<text class="fig-note" x="75" y="204" text-anchor="middle">2.24 × 1.79 = 4</text>
<text class="fig-text" x="225" y="186" text-anchor="middle">x<tspan dy="-4">T</tspan><tspan dy="4">y = −1</tspan></text>
<text class="fig-note" x="225" y="204" text-anchor="middle">1.41 × (−0.71) = −1</text>
</svg>
```

```html figure=coordsa
<svg viewBox="0 0 300 170" role="img" aria-label="Left: a plot with the basis vectors b1 = (1, 1) and b2 = (1, minus 1) dashed, and a path from the origin: 3/2 of b1 to (1.5, 1.5), then 1/2 of b2 to the point (2, 1). Right: three steps. Match entries: c1 plus c2 equals 2, c1 minus c2 equals 1. Add: 2 c1 equals 3, c1 equals 3/2. Put back: c2 equals 2 minus 3/2, which is 1/2. Bottom: (2, 1) equals 3/2 b1 plus 1/2 b2.">
<style>.coordsa-b { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; } .coordsa-path { fill: none; stroke: var(--accent); stroke-width: 2; } .coordsa-head { fill: var(--accent); } .coordsa-bhead { fill: var(--muted); } .coordsa-pt { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; } .coordsa-sum { fill: var(--surface); stroke: var(--accent); }</style>
<defs><marker id="coordsa-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="coordsa-head" d="M0 0 L8 4 L0 8 z"/></marker><marker id="coordsa-barrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="coordsa-bhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<path class="fig-line" d="M16 80 H137.8 M30 8 V137.2"/>
<path class="fig-line" d="M74 80 v3"/>
<text class="fig-note" x="74" y="94" text-anchor="middle">1</text>
<path class="fig-line" d="M118 80 v3"/>
<text class="fig-note" x="118" y="94" text-anchor="middle">2</text>
<path class="fig-line" d="M30 36 h-3"/>
<text class="fig-note" x="24" y="40" text-anchor="end">1</text>
<path class="coordsa-b" d="M30 80 L74 124" marker-end="url(#coordsa-barrow)"/>
<path class="coordsa-path" d="M30 80 L96.0 14.0" marker-end="url(#coordsa-arrow)"/>
<path class="coordsa-b" d="M30 80 L74 36"/>
<path class="coordsa-path" d="M96.0 14.0 L118 36"/>
<circle class="coordsa-pt" cx="118" cy="36" r="3.5"/>
<text class="fig-note" x="60" y="64">b<tspan dy="3">1</tspan></text>
<text class="fig-note" x="80" y="128">b<tspan dy="3">2</tspan></text>
<text class="fig-note" x="52" y="28" text-anchor="end">3/2 b<tspan dy="3">1</tspan></text>
<text class="fig-note" x="104.0" y="18.0">1/2 b<tspan dy="3">2</tspan></text>
<text class="fig-text" x="114" y="54" text-anchor="end">(2, 1)</text>
<path class="fig-line" d="M160 8 V136"/>
<text class="fig-note" x="168" y="18">1  match entries</text>
<text class="fig-note" x="168" y="34">c<tspan dy="3">1</tspan><tspan dy="-3"> + c</tspan><tspan dy="3">2</tspan><tspan dy="-3"> = 2</tspan></text>
<text class="fig-note" x="168" y="50">c<tspan dy="3">1</tspan><tspan dy="-3"> − c</tspan><tspan dy="3">2</tspan><tspan dy="-3"> = 1</tspan></text>
<text class="fig-note" x="168" y="70">2  add, c<tspan dy="3">2</tspan><tspan dy="-3"> cancels</tspan></text>
<text class="fig-text" x="168" y="86">2c<tspan dy="3">1</tspan><tspan dy="-3"> = 3, c</tspan><tspan dy="3">1</tspan><tspan dy="-3"> = 3/2</tspan></text>
<text class="fig-note" x="168" y="106">3  put back</text>
<text class="fig-text" x="168" y="122">c<tspan dy="3">2</tspan><tspan dy="-3"> = 2 − 3/2 = 1/2</tspan></text>
<rect class="coordsa-sum" x="60" y="144" width="180" height="22" rx="4" pointer-events="none"/>
<text class="fig-text" x="150" y="159" text-anchor="middle">(2, 1) = 3/2 b<tspan dy="3">1</tspan><tspan dy="-3"> + 1/2 b</tspan><tspan dy="3">2</tspan></text>
</svg>
```

```html figure=pdtest
<svg viewBox="0 0 300 214" role="img" aria-label="Two columns, one per matrix, three steps lined up. Left matrix 1, 1; 1, minus 1. Right matrix 2, 1; 1, 3. Step 1, multiply out a transpose A a: left a1 squared plus 2a1a2 minus a2 squared; right 2a1 squared plus 2a1a2 plus 3a2 squared. Step 2, use a1 squared plus 2a1a2 plus a2 squared equals (a1 plus a2) squared: left (a1 plus a2) squared minus 2a2 squared; right (a1 plus a2) squared plus a1 squared plus 2a2 squared. Step 3, a = (0, 1): left 1 minus 2 is minus 1, fails; right 1 plus 0 plus 2 is 3, and only squares are added, so it passes.">
<style>.pdtest-diff { fill: none; stroke: var(--accent); stroke-dasharray: 3 2; } .pdtest-pass { fill: var(--surface); stroke: var(--accent); } .pdtest-fail { fill: none; stroke: var(--muted); }</style>
<text class="fig-text" x="66.0" y="26" text-anchor="middle">1</text>
<text class="fig-text" x="90.0" y="26" text-anchor="middle">1</text>
<text class="fig-text" x="66.0" y="42" text-anchor="middle">1</text>
<text class="fig-text" x="90.0" y="42" text-anchor="middle">−1</text>
<path class="fig-line" d="M57 14 H52 V47 H57 M99 14 H104 V47 H99"/>
<text class="fig-text" x="210.0" y="26" text-anchor="middle">2</text>
<text class="fig-text" x="234.0" y="26" text-anchor="middle">1</text>
<text class="fig-text" x="210.0" y="42" text-anchor="middle">1</text>
<text class="fig-text" x="234.0" y="42" text-anchor="middle">3</text>
<path class="fig-line" d="M201 14 H196 V47 H201 M243 14 H248 V47 H243"/>
<text class="fig-text" x="8" y="34">A</text>
<text class="fig-note" x="8" y="66">1  multiply out a<tspan dy="-4">T</tspan><tspan dy="4">Aa</tspan></text>
<text class="fig-note" x="78" y="84" text-anchor="middle">a<tspan dy="3">1</tspan><tspan dy="-3">² + 2a</tspan><tspan dy="3">1</tspan><tspan dy="-3">a</tspan><tspan dy="3">2</tspan><tspan dy="-3"> − a</tspan><tspan dy="3">2</tspan><tspan dy="-3">²</tspan></text>
<text class="fig-note" x="222" y="84" text-anchor="middle">2a<tspan dy="3">1</tspan><tspan dy="-3">² + 2a</tspan><tspan dy="3">1</tspan><tspan dy="-3">a</tspan><tspan dy="3">2</tspan><tspan dy="-3"> + 3a</tspan><tspan dy="3">2</tspan><tspan dy="-3">²</tspan></text>
<text class="fig-note" x="8" y="106">2  a<tspan dy="3">1</tspan><tspan dy="-3">²+2a</tspan><tspan dy="3">1</tspan><tspan dy="-3">a</tspan><tspan dy="3">2</tspan><tspan dy="-3">+a</tspan><tspan dy="3">2</tspan><tspan dy="-3">² = (a</tspan><tspan dy="3">1</tspan><tspan dy="-3"> + a</tspan><tspan dy="3">2</tspan><tspan dy="-3">)²</tspan></text>
<text class="fig-text" x="78" y="124" text-anchor="middle">(a<tspan dy="3">1</tspan><tspan dy="-3"> + a</tspan><tspan dy="3">2</tspan><tspan dy="-3">)²</tspan></text>
<text class="fig-text" x="222" y="124" text-anchor="middle">(a<tspan dy="3">1</tspan><tspan dy="-3"> + a</tspan><tspan dy="3">2</tspan><tspan dy="-3">)²</tspan></text>
<rect class="pdtest-diff" x="48" y="129" width="60" height="18" rx="4" pointer-events="none"/>
<text class="fig-text" x="78" y="142" text-anchor="middle">− 2a<tspan dy="3">2</tspan><tspan dy="-3">²</tspan></text>
<text class="fig-text" x="222" y="142" text-anchor="middle">+ a<tspan dy="3">1</tspan><tspan dy="-3">² + 2a</tspan><tspan dy="3">2</tspan><tspan dy="-3">²</tspan></text>
<text class="fig-note" x="8" y="164">3  try a = (0, 1)</text>
<text class="fig-text" x="78" y="182" text-anchor="middle">1 − 2 = −1</text>
<text class="fig-text" x="222" y="182" text-anchor="middle">1 + 0 + 2 = 3</text>
<rect class="pdtest-fail" x="28" y="190" width="100" height="20" rx="4" pointer-events="none"/>
<text class="fig-note" x="78" y="204" text-anchor="middle">below 0: fails</text>
<rect class="pdtest-pass" x="166" y="190" width="112" height="20" rx="4" pointer-events="none"/>
<text class="fig-text" x="222" y="204" text-anchor="middle">squares: passes</text>
</svg>
```

```html figure=coordsb
<svg viewBox="0 0 300 160" role="img" aria-label="Left: a plot with the basis b1 = (1, 1), b2 = (0, 1). The path to x goes 2 b1 to (2, 2), then minus 1 b2 down to (2, 1). The path to y goes 1 b1 to (1, 1), then 1 b2 up to (1, 2). Right: x = 2b1 minus b2, coordinates (2, minus 1); y = b1 plus b2, coordinates (1, 1).">
<style>.coordsb-x { fill: none; stroke: var(--accent); stroke-width: 2; } .coordsb-y { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; } .coordsb-head { fill: var(--accent); } .coordsb-yhead { fill: var(--fg); } .coordsb-pt { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; } .coordsb-hi { fill: var(--surface); stroke: var(--accent); }</style>
<defs><marker id="coordsb-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="coordsb-head" d="M0 0 L8 4 L0 8 z"/></marker><marker id="coordsb-yarrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="coordsb-yhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<path class="fig-line" d="M22 132 H140.0 M30 8 V140"/>
<path class="fig-line" d="M74 132 v3"/>
<text class="fig-note" x="74" y="148" text-anchor="middle">1</text>
<path class="fig-line" d="M30 88 h-3"/>
<text class="fig-note" x="24" y="92" text-anchor="end">1</text>
<path class="fig-line" d="M118 132 v3"/>
<text class="fig-note" x="118" y="148" text-anchor="middle">2</text>
<path class="fig-line" d="M30 44 h-3"/>
<text class="fig-note" x="24" y="48" text-anchor="end">2</text>
<path class="coordsb-x" d="M30 132 L118 44" marker-end="url(#coordsb-arrow)"/>
<path class="coordsb-x" d="M118 44 L118 83" marker-end="url(#coordsb-arrow)"/>
<path class="coordsb-y" d="M30 135.5 L74 91.5 L74 49" marker-end="url(#coordsb-yarrow)"/>
<circle class="coordsb-pt" cx="118" cy="88" r="3.5"/>
<circle class="coordsb-pt" cx="74" cy="44" r="3.5"/>
<circle class="coordsb-pt" cx="74" cy="88" r="2"/>
<text class="fig-text" x="64" y="122">2 b<tspan dy="3">1</tspan></text>
<text class="fig-text" x="124" y="70.0">−b<tspan dy="3">2</tspan></text>
<text class="fig-note" x="68" y="70.0" text-anchor="end">b<tspan dy="3">2</tspan></text>
<text class="fig-text" x="126" y="104">x</text>
<text class="fig-text" x="66" y="48" text-anchor="end">y</text>
<path class="fig-line" d="M168 8 V150"/>
<text class="fig-text" x="176" y="24">x = 2b<tspan dy="3">1</tspan><tspan dy="-3"> − b</tspan><tspan dy="3">2</tspan></text>
<rect class="coordsb-hi" x="172" y="34" width="112" height="20" rx="4" pointer-events="none"/>
<text class="fig-text" x="176" y="48">coords (2, −1)</text>
<text class="fig-note" x="176" y="92">y = b<tspan dy="3">1</tspan><tspan dy="-3"> + b</tspan><tspan dy="3">2</tspan></text>
<text class="fig-note" x="176" y="112">coords (1, 1)</text>
</svg>
```

```html figure=through
<svg viewBox="0 0 300 196" role="img" aria-label="The coordinates (2, minus 1) and (1, 1) through two matrices. Left, A = 2, 1; 1, 3: A times (1, 1) is (3, 4), and (2, minus 1) times (3, 4) is 6 minus 4, which is 2. Right, the dot product matrix 2, 1; 1, 1: times (1, 1) is (3, 2), and (2, minus 1) times (3, 2) is 6 minus 2, which is 4, the same as (2, 1) dot (1, 2).">
<style>.through-hi { fill: var(--surface); stroke: var(--accent); } .through-box { fill: none; stroke: var(--muted); }</style>
<text class="fig-note" x="78" y="16" text-anchor="middle">A: a new one</text>
<text class="fig-note" x="222" y="16" text-anchor="middle">dot product matrix</text>
<text class="fig-text" x="66.0" y="40" text-anchor="middle">2</text>
<text class="fig-text" x="90.0" y="40" text-anchor="middle">1</text>
<text class="fig-text" x="66.0" y="56" text-anchor="middle">1</text>
<text class="fig-text" x="90.0" y="56" text-anchor="middle">3</text>
<path class="fig-line" d="M57 28 H52 V61 H57 M99 28 H104 V61 H99"/>
<text class="fig-text" x="210.0" y="40" text-anchor="middle">2</text>
<text class="fig-text" x="234.0" y="40" text-anchor="middle">1</text>
<text class="fig-text" x="210.0" y="56" text-anchor="middle">1</text>
<text class="fig-text" x="234.0" y="56" text-anchor="middle">1</text>
<path class="fig-line" d="M201 28 H196 V61 H201 M243 28 H248 V61 H243"/>
<text class="fig-note" x="8" y="82">1  times the column (1, 1)</text>
<text class="fig-text" x="78" y="100" text-anchor="middle">(3, 4)</text>
<text class="fig-text" x="222" y="100" text-anchor="middle">(3, 2)</text>
<text class="fig-note" x="8" y="122">2  the row (2, −1) times that</text>
<rect class="through-hi" x="32" y="128" width="92" height="20" rx="4" pointer-events="none"/>
<text class="fig-text" x="78" y="142" text-anchor="middle">6 − 4 = 2</text>
<rect class="through-box" x="176" y="128" width="92" height="20" rx="4" pointer-events="none"/>
<text class="fig-text" x="222" y="142" text-anchor="middle">6 − 2 = 4</text>
<text class="fig-note" x="222" y="168" text-anchor="middle">(2, 1)·(1, 2) = 4</text>
<text class="fig-note" x="78" y="168" text-anchor="middle">a new value</text>
</svg>
```

```html figure=ellipse
<svg viewBox="0 0 300 196" role="img" aria-label="Two panels on the same axes, with A used in the standard basis. Left: under the dot product, the vectors of length 1 form the unit circle, crossing the axes at 1. Right: under A = 2, 1; 1, 3, they form a tilted ellipse inside the circle, crossing the first axis at 0.71 and the second at 0.58.">
<style>.ellipse-c { fill: none; stroke: var(--fg); stroke-width: 1.5; } .ellipse-e { fill: var(--surface); stroke: var(--accent); stroke-width: 2; } .ellipse-ghost { fill: none; stroke: var(--line); stroke-dasharray: 3 3; } .ellipse-pt { fill: var(--accent); }</style>
<path class="fig-line" d="M5 86 H145 M75 16 V156"/>
<circle class="ellipse-c" cx="75" cy="86" r="56"/>
<text class="fig-note" x="134" y="100">1</text>
<text class="fig-note" x="71" y="26" text-anchor="end">1</text>
<text class="fig-text" x="75" y="180" text-anchor="middle">dot product</text>
<path class="fig-line" d="M155 86 H295 M225 16 V156"/>
<circle class="ellipse-ghost" cx="225" cy="86" r="56"/>
<ellipse class="ellipse-e" cx="225" cy="86" rx="47.6" ry="29.4" transform="rotate(31.72 225 86)"/>
<circle class="ellipse-pt" cx="264.6" cy="86" r="3"/>
<circle class="ellipse-pt" cx="225" cy="53.7" r="3"/>
<text class="fig-text" x="268.6" y="100">0.71</text>
<text class="fig-text" x="231" y="47.7">0.58</text>
<text class="fig-text" x="225" y="180" text-anchor="middle">A: ellipse</text>
</svg>
```
