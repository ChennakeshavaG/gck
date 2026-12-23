## Figures

```html figure=walk
<svg viewBox="0 0 300 176" role="img" aria-label="The point (1, 2) reached from the origin by one step of (1, 0) to the right and two steps of (0, 1) up. The origin (0, 0) takes zero steps of each.">
<defs><marker id="walk-acc" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="walk-head" d="M0 0 L8 4 L0 8 z"/></marker><style>.walk-head { fill: var(--accent); } .walk-grid { stroke: var(--line); fill: none; } .walk-v { stroke: var(--accent); stroke-width: 2; fill: none; } .walk-pt { fill: var(--fg); } .walk-o { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; }</style></defs>
<path class="walk-grid" d="M20 14 V134 M50 14 V134 M80 14 V134 M110 14 V134 M140 14 V134 M170 14 V134 M20 134 H170 M20 104 H170 M20 74 H170 M20 44 H170 M20 14 H170"/>
<path class="fig-line" d="M20 104 H170 M50 14 V134"/>
<path class="walk-v" d="M50 104 L78 104" marker-end="url(#walk-acc)"/>
<path class="walk-v" d="M80 104 L80 76" marker-end="url(#walk-acc)"/>
<path class="walk-v" d="M80 74 L80 49" marker-end="url(#walk-acc)"/>
<circle class="walk-pt" cx="80" cy="44" r="4"/>
<circle class="walk-o" cx="50" cy="104" r="3.5"/>
<text class="fig-text" x="88" y="38">(1, 2)</text>
<text class="fig-note" x="65" y="120" text-anchor="middle">1 × (1, 0)</text>
<text class="fig-note" x="88" y="78">2 × (0, 1)</text>
<text class="fig-note" x="44" y="98" text-anchor="end">(0, 0)</text>
<text class="fig-note" x="186" y="40">steps of (1, 0):</text>
<text class="fig-note" x="186" y="56">the first entry</text>
<text class="fig-note" x="186" y="84">steps of (0, 1):</text>
<text class="fig-note" x="186" y="100">the second entry</text>
<text class="fig-text" x="8" y="166">(1, 2) = 1·(1, 0) + 2·(0, 1)</text>
</svg>
```

```html figure=combos
<svg viewBox="0 0 300 172" role="img" aria-label="Two arrows, x1 equal to (1, 1) and x2 equal to (2, 1), from the origin. Three of their combinations are marked: x1 plus x2 at (3, 2), x1 plus 2 x2 at (5, 3), and minus 3 x2 at (minus 6, minus 3).">
<defs><marker id="combos-acc" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="combos-head" d="M0 0 L8 4 L0 8 z"/></marker><style>.combos-head { fill: var(--accent); } .combos-grid { stroke: var(--line); fill: none; } .combos-v { stroke: var(--accent); stroke-width: 2; fill: none; } .combos-c { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; }</style></defs>
<path class="combos-grid" d="M14 5 V159 M36 5 V159 M58 5 V159 M80 5 V159 M102 5 V159 M124 5 V159 M146 5 V159 M168 5 V159 M190 5 V159 M212 5 V159 M234 5 V159 M256 5 V159 M278 5 V159 M14 148 H278 M14 126 H278 M14 104 H278 M14 82 H278 M14 60 H278 M14 38 H278 M14 16 H278"/>
<path class="fig-line" d="M14 82 H278 M146 5 V159"/>
<path class="combos-v" d="M146 82 L166.6 61.4" marker-end="url(#combos-acc)"/>
<path class="combos-v" d="M146 82 L188.2 60.9" marker-end="url(#combos-acc)"/>
<text class="fig-text" x="164" y="56" text-anchor="end">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
<text class="fig-text" x="194" y="72">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
<circle class="combos-c" cx="212" cy="38" r="3.5"/>
<text class="fig-note" x="204" y="34" text-anchor="end">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan> + x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
<circle class="combos-c" cx="256" cy="16" r="3.5"/>
<text class="fig-note" x="248" y="20" text-anchor="end">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan> + 2x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
<circle class="combos-c" cx="14" cy="148" r="3.5"/>
<text class="fig-note" x="22" y="144" text-anchor="start">−3x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
</svg>
```

```html figure=grow
<svg viewBox="0 0 300 150" role="img" aria-label="Three panels. One vector, (1, 0): its combinations fill only a line. Add (0, 1): the two are independent and their combinations fill the plane. Add (2, 1): the plane is still all that is reached, and (2, 1) is 2 times (1, 0) plus (0, 1), so the three are dependent.">
<defs><marker id="grow-acc" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="grow-head" d="M0 0 L8 4 L0 8 z"/></marker><marker id="grow-mut" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><style>.grow-head { fill: var(--accent); } .grow-v { stroke: var(--accent); stroke-width: 2; fill: none; } .grow-x { stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 4 3; fill: none; } .grow-plane { fill: var(--surface); stroke: var(--accent); } .grow-span { stroke: var(--accent); stroke-width: 5; opacity: 0.35; fill: none; }</style></defs>
<text class="fig-text" x="4" y="14">1 vector</text>
<path class="grow-span" d="M4 76.4 H96"/>
<rect x="4" y="26" width="92" height="72.8" fill="none" class="fig-line" stroke-dasharray="2 3"/>
<path class="fig-line" d="M4 76.4 H96 M22.8 26 V98.8"/>
<path class="grow-v" d="M22.8 76.4 L48.8 76.4" marker-end="url(#grow-acc)"/>
<text class="fig-note" x="4" y="116.8">a line</text>
<text class="fig-note" x="4" y="132.8">independent</text>
<text class="fig-text" x="106" y="14">2 vectors</text>
<rect class="grow-plane" x="106" y="26" width="92" height="72.8" rx="3"/>
<path class="fig-line" d="M106 76.4 H198 M124.8 26 V98.8"/>
<path class="grow-v" d="M124.8 76.4 L150.8 76.4" marker-end="url(#grow-acc)"/>
<path class="grow-v" d="M124.8 76.4 L124.8 50.4" marker-end="url(#grow-acc)"/>
<text class="fig-note" x="106" y="116.8">the plane</text>
<text class="fig-note" x="106" y="132.8">independent</text>
<text class="fig-text" x="208" y="14">3 vectors</text>
<rect class="grow-plane" x="208" y="26" width="92" height="72.8" rx="3"/>
<path class="fig-line" d="M208 76.4 H300 M226.8 26 V98.8"/>
<path class="grow-v" d="M226.8 76.4 L252.8 76.4" marker-end="url(#grow-acc)"/>
<path class="grow-v" d="M226.8 76.4 L226.8 50.4" marker-end="url(#grow-acc)"/>
<path class="grow-x" d="M226.8 76.4 L278.8 50.4" marker-end="url(#grow-mut)"/>
<text class="fig-note" x="208" y="116.8">the plane</text>
<text class="fig-note" x="208" y="132.8">dependent</text>
</svg>
```

```html figure=grid
<svg viewBox="0 0 300 196" role="img" aria-label="The same point (3, 4) on two grids. Left, the standard grid: 3 steps of (1, 0) and 4 of (0, 1), coordinates 3 and 4. Right, the slanted grid of (1, 1) and (1, minus 1): 3.5 steps of (1, 1) and minus 0.5 of (1, minus 1), coordinates 7/2 and minus 1/2.">
<defs><marker id="grid-acc" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="grid-head" d="M0 0 L8 4 L0 8 z"/></marker><marker id="grid-mut" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><style>.grid-head { fill: var(--accent); } .grid-v { stroke: var(--accent); stroke-width: 2; fill: none; } .grid-w { stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 4 3; fill: none; } .grid-g { stroke: var(--line); fill: none; } .grid-pt { fill: var(--fg); }</style></defs>
<path class="grid-g" d="M8 24 V150 M8 150 H134 M29 24 V150 M8 129 H134 M50 24 V150 M8 108 H134 M71 24 V150 M8 87 H134 M92 24 V150 M8 66 H134 M113 24 V150 M8 45 H134 M134 24 V150 M8 24 H134"/>
<path class="fig-line" d="M8 129 H134 M29 24 V150"/>
<text class="fig-note" x="8" y="14">basis (1,0), (0,1)</text>
<path class="grid-w" d="M29 129 L90 129" marker-end="url(#grid-mut)"/>
<path class="grid-w" d="M92 129 L92 50" marker-end="url(#grid-mut)"/>
<path class="grid-v" d="M29 129 L48 129" marker-end="url(#grid-acc)"/>
<path class="grid-v" d="M29 129 L29 110" marker-end="url(#grid-acc)"/>
<circle class="grid-pt" cx="92" cy="45" r="4"/>
<text class="fig-note" x="85" y="41" text-anchor="end">(3, 4)</text>
<text class="fig-text" x="8" y="170">3 and 4</text>
<text class="fig-note" x="8" y="186">coordinates</text>
<path class="grid-g" d="M163 66 L205 24 M163 108 L247 24 M163 108 L205 150 M163 150 L289 24 M163 66 L247 150 M289 66 L205 150 M163 24 L289 150 M289 108 L247 150 M289 108 L205 24 M289 66 L247 24"/>
<path class="fig-line" d="M163 129 H289 M184 24 V150"/>
<text class="fig-note" x="163" y="14">basis (1,1), (1,−1)</text>
<path class="grid-w" d="M184 129 L256.1 56.9" marker-end="url(#grid-mut)"/>
<path class="grid-w" d="M257.5 55.5 L250.5 48.5" marker-end="url(#grid-mut)"/>
<path class="grid-v" d="M184 129 L203.6 109.4" marker-end="url(#grid-acc)"/>
<path class="grid-v" d="M184 129 L203.6 148.6" marker-end="url(#grid-acc)"/>
<circle class="grid-pt" cx="247" cy="45" r="4"/>
<text class="fig-note" x="240" y="41" text-anchor="end">(3, 4)</text>
<text class="fig-text" x="163" y="170">7/2 and −1/2</text>
<text class="fig-note" x="163" y="186">coordinates</text>
</svg>
```

```html figure=yaxis
<svg viewBox="0 0 300 140" role="img" aria-label="The y-axis drawn in the plane. One arrow, (0, 1), lies on it. The points (0, 2.5) and (0, minus 1.5) are 2.5 times and minus 1.5 times that arrow. Each point has two components, but one vector is enough, so the dimension is 1.">
<defs><marker id="yaxis-acc" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="yaxis-head" d="M0 0 L8 4 L0 8 z"/></marker><style>.yaxis-head { fill: var(--accent); } .yaxis-v { stroke: var(--accent); stroke-width: 2; fill: none; } .yaxis-line { stroke: var(--accent); stroke-width: 5; opacity: 0.35; fill: none; } .yaxis-pt { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; }</style></defs>
<path class="fig-line" d="M20 84 H116"/>
<path class="yaxis-line" d="M68 12 V132"/>
<path class="yaxis-v" d="M68 84 L68 62" marker-end="url(#yaxis-acc)"/>
<text class="fig-text" x="76" y="76">(0, 1)</text>
<circle class="yaxis-pt" cx="68" cy="24" r="3.5"/>
<text class="fig-note" x="76" y="28">2.5·(0, 1)</text>
<circle class="yaxis-pt" cx="68" cy="120" r="3.5"/>
<text class="fig-note" x="76" y="124">−1.5·(0, 1)</text>
<text class="fig-note" x="150" y="40">each point: 2 entries</text>
<text class="fig-note" x="150" y="60">basis: 1 vector</text>
<text class="fig-text" x="150" y="84">dimension 1</text>
</svg>
```

```html figure=rn
<svg viewBox="0 0 300 150" role="img" aria-label="Two matrices, each column marked pivot or free. The 2 by 3 matrix has 2 pivot columns and 1 free column: rank 2 plus nullity 1 equals 3 columns. The 5 by 4 matrix has pivot columns 1, 2 and 4 and free column 3: rank 3 plus nullity 1 equals 4 columns.">
<style>.rn-p { fill: var(--surface); stroke: var(--accent); } .rn-f { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; }</style>
<text class="fig-note" x="8" y="14">statement 3's 2 by 3 matrix</text>
<rect class="rn-p" x="8" y="22" width="48" height="24" rx="3"/>
<text class="fig-note" x="32" y="38" text-anchor="middle">pivot</text>
<rect class="rn-p" x="60" y="22" width="48" height="24" rx="3"/>
<text class="fig-note" x="84" y="38" text-anchor="middle">pivot</text>
<rect class="rn-f" x="112" y="22" width="48" height="24" rx="3"/>
<text class="fig-note" x="136" y="38" text-anchor="middle">free</text>
<text class="fig-text" x="8" y="64">rank 2 + nullity 1 = 3</text>
<text class="fig-note" x="8" y="84">the 5 by 4 matrix below</text>
<rect class="rn-p" x="8" y="92" width="48" height="24" rx="3"/>
<text class="fig-note" x="32" y="108" text-anchor="middle">pivot</text>
<rect class="rn-p" x="60" y="92" width="48" height="24" rx="3"/>
<text class="fig-note" x="84" y="108" text-anchor="middle">pivot</text>
<rect class="rn-f" x="112" y="92" width="48" height="24" rx="3"/>
<text class="fig-note" x="136" y="108" text-anchor="middle">free</text>
<rect class="rn-p" x="164" y="92" width="48" height="24" rx="3"/>
<text class="fig-note" x="188" y="108" text-anchor="middle">pivot</text>
<text class="fig-text" x="8" y="134">rank 3 + nullity 1 = 4</text>
</svg>
```

```html figure=find1
<svg viewBox="0 0 300 212" role="img" aria-label="Step 1 of finding a basis. The four vectors x1 to x4 are the columns of a 5 by 4 matrix A. Subtracting twice row 1 from row 2, and adding row 1 to rows 3, 4 and 5, clears the first column below its leading 1. The new rows are 0, minus 5, minus 10, 10; 0, 3, 6, minus 6; 0, 4, 8, minus 7; and a row of zeros.">
<style>.find1-box { fill: var(--surface); stroke: var(--accent); }</style>
<text class="fig-note" x="8" y="32">the vectors</text>
<text class="fig-note" x="8" y="48">as columns of A</text>
<text class="fig-note"><tspan x="178" y="14" text-anchor="middle">x<tspan dy="3">1</tspan></tspan><tspan x="206" y="14" text-anchor="middle">x<tspan dy="3">2</tspan></tspan><tspan x="234" y="14" text-anchor="middle">x<tspan dy="3">3</tspan></tspan><tspan x="262" y="14" text-anchor="middle">x<tspan dy="3">4</tspan></tspan></text>
<path class="fig-line" d="M164 22 h-4 V101 h4 M276 22 h4 V101 h-4"/>
<text class="fig-note"><tspan x="178" y="35" text-anchor="middle">1</tspan><tspan x="206" y="35" text-anchor="middle">2</tspan><tspan x="234" y="35" text-anchor="middle">3</tspan><tspan x="262" y="35" text-anchor="middle">−1</tspan><tspan x="178" y="50" text-anchor="middle">2</tspan><tspan x="206" y="50" text-anchor="middle">−1</tspan><tspan x="234" y="50" text-anchor="middle">−4</tspan><tspan x="262" y="50" text-anchor="middle">8</tspan><tspan x="178" y="65" text-anchor="middle">−1</tspan><tspan x="206" y="65" text-anchor="middle">1</tspan><tspan x="234" y="65" text-anchor="middle">3</tspan><tspan x="262" y="65" text-anchor="middle">−5</tspan><tspan x="178" y="80" text-anchor="middle">−1</tspan><tspan x="206" y="80" text-anchor="middle">2</tspan><tspan x="234" y="80" text-anchor="middle">5</tspan><tspan x="262" y="80" text-anchor="middle">−6</tspan><tspan x="178" y="95" text-anchor="middle">−1</tspan><tspan x="206" y="95" text-anchor="middle">−2</tspan><tspan x="234" y="95" text-anchor="middle">−3</tspan><tspan x="262" y="95" text-anchor="middle">1</tspan></text>
<path class="fig-line" d="M8 111 H292"/>
<rect class="find1-box" x="158" y="141" width="124" height="62" rx="4" pointer-events="none"/>
<text class="fig-text" x="8" y="138">1  clear column 1</text>
<text class="fig-note" x="8" y="161">R<tspan dy="3">2</tspan><tspan dy="-3"> − 2R</tspan><tspan dy="3">1</tspan></text>
<text class="fig-note" x="8" y="179">R<tspan dy="3">3</tspan><tspan dy="-3">, R</tspan><tspan dy="3">4</tspan><tspan dy="-3">, R</tspan><tspan dy="3">5</tspan><tspan dy="-3"> + R</tspan><tspan dy="3">1</tspan></text>
<path class="fig-line" d="M164 125 h-4 V204 h4 M276 125 h4 V204 h-4"/>
<text class="fig-text"><tspan x="178" y="153" text-anchor="middle">0</tspan><tspan x="206" y="153" text-anchor="middle">−5</tspan><tspan x="234" y="153" text-anchor="middle">−10</tspan><tspan x="262" y="153" text-anchor="middle">10</tspan><tspan x="178" y="168" text-anchor="middle">0</tspan><tspan x="206" y="168" text-anchor="middle">3</tspan><tspan x="234" y="168" text-anchor="middle">6</tspan><tspan x="262" y="168" text-anchor="middle">−6</tspan><tspan x="178" y="183" text-anchor="middle">0</tspan><tspan x="206" y="183" text-anchor="middle">4</tspan><tspan x="234" y="183" text-anchor="middle">8</tspan><tspan x="262" y="183" text-anchor="middle">−7</tspan><tspan x="178" y="198" text-anchor="middle">0</tspan><tspan x="206" y="198" text-anchor="middle">0</tspan><tspan x="234" y="198" text-anchor="middle">0</tspan><tspan x="262" y="198" text-anchor="middle">0</tspan></text>
<text class="fig-note"><tspan x="178" y="138" text-anchor="middle">1</tspan><tspan x="206" y="138" text-anchor="middle">2</tspan><tspan x="234" y="138" text-anchor="middle">3</tspan><tspan x="262" y="138" text-anchor="middle">−1</tspan></text>
</svg>
```

```html figure=find2
<svg viewBox="0 0 300 226" role="img" aria-label="Steps 2 and 3. Dividing row 2 by minus 5, clearing column 2 below it and moving the zero row down gives an echelon form with pivots in columns 1, 2 and 4; column 3 has none. The columns in the same places of the original matrix A, x1, x2 and x4, are kept as the basis.">
<style>.find2-piv { fill: none; stroke: var(--accent); stroke-width: 1.5; } .find2-keep { fill: var(--surface); stroke: var(--accent); } .find2-drop { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; }</style>
<text class="fig-text" x="8" y="23">2  clear column 2</text>
<text class="fig-note" x="8" y="46">R<tspan dy="3">2</tspan><tspan dy="-3"> ÷ (−5)</tspan></text>
<text class="fig-note" x="8" y="64">R<tspan dy="3">3</tspan><tspan dy="-3"> − 3R</tspan><tspan dy="3">2</tspan><tspan dy="-3">, R</tspan><tspan dy="3">4</tspan><tspan dy="-3"> − 4R</tspan><tspan dy="3">2</tspan></text>
<text class="fig-note" x="8" y="82">swap R<tspan dy="3">3</tspan><tspan dy="-3">, R</tspan><tspan dy="3">4</tspan></text>
<rect class="find2-piv" x="168" y="12" width="20" height="15" rx="3"/>
<rect class="find2-piv" x="196" y="27" width="20" height="15" rx="3"/>
<rect class="find2-piv" x="252" y="42" width="20" height="15" rx="3"/>
<rect class="find2-drop" x="222" y="10" width="24" height="79" rx="3"/>
<path class="fig-line" d="M164 10 h-4 V89 h4 M276 10 h4 V89 h-4"/>
<text class="fig-text"><tspan x="178" y="23" text-anchor="middle">1</tspan><tspan x="206" y="23" text-anchor="middle">2</tspan><tspan x="234" y="23" text-anchor="middle">3</tspan><tspan x="262" y="23" text-anchor="middle">−1</tspan><tspan x="178" y="38" text-anchor="middle">0</tspan><tspan x="206" y="38" text-anchor="middle">1</tspan><tspan x="234" y="38" text-anchor="middle">2</tspan><tspan x="262" y="38" text-anchor="middle">−2</tspan><tspan x="178" y="53" text-anchor="middle">0</tspan><tspan x="206" y="53" text-anchor="middle">0</tspan><tspan x="234" y="53" text-anchor="middle">0</tspan><tspan x="262" y="53" text-anchor="middle">1</tspan></text>
<text class="fig-note"><tspan x="178" y="68" text-anchor="middle">0</tspan><tspan x="206" y="68" text-anchor="middle">0</tspan><tspan x="234" y="68" text-anchor="middle">0</tspan><tspan x="262" y="68" text-anchor="middle">0</tspan><tspan x="178" y="83" text-anchor="middle">0</tspan><tspan x="206" y="83" text-anchor="middle">0</tspan><tspan x="234" y="83" text-anchor="middle">0</tspan><tspan x="262" y="83" text-anchor="middle">0</tspan></text>
<text class="fig-note" x="234" y="103" text-anchor="middle">no pivot</text>
<path class="fig-line" d="M8 113 H292"/>
<rect class="find2-keep" x="166" y="117" width="24" height="95" rx="3" pointer-events="none"/>
<rect class="find2-keep" x="194" y="117" width="24" height="95" rx="3" pointer-events="none"/>
<rect class="find2-drop" x="222" y="117" width="24" height="95" rx="3"/>
<rect class="find2-keep" x="250" y="117" width="24" height="95" rx="3" pointer-events="none"/>
<text class="fig-text" x="8" y="141">3  keep those</text>
<text class="fig-note" x="8" y="159">columns of A</text>
<text class="fig-note" x="8" y="183">basis: x<tspan dy="3">1</tspan><tspan dy="-3">, x</tspan><tspan dy="3">2</tspan><tspan dy="-3">, x</tspan><tspan dy="3">4</tspan></text>
<text class="fig-note"><tspan x="178" y="129" text-anchor="middle">x<tspan dy="3">1</tspan></tspan><tspan x="206" y="129" text-anchor="middle">x<tspan dy="3">2</tspan></tspan><tspan x="234" y="129" text-anchor="middle">x<tspan dy="3">3</tspan></tspan><tspan x="262" y="129" text-anchor="middle">x<tspan dy="3">4</tspan></tspan></text>
<path class="fig-line" d="M164 137 h-4 V216 h4 M276 137 h4 V216 h-4"/>
<text class="fig-text"><tspan x="178" y="150" text-anchor="middle">1</tspan><tspan x="206" y="150" text-anchor="middle">2</tspan><tspan x="234" y="150" text-anchor="middle">3</tspan><tspan x="262" y="150" text-anchor="middle">−1</tspan><tspan x="178" y="165" text-anchor="middle">2</tspan><tspan x="206" y="165" text-anchor="middle">−1</tspan><tspan x="234" y="165" text-anchor="middle">−4</tspan><tspan x="262" y="165" text-anchor="middle">8</tspan><tspan x="178" y="180" text-anchor="middle">−1</tspan><tspan x="206" y="180" text-anchor="middle">1</tspan><tspan x="234" y="180" text-anchor="middle">3</tspan><tspan x="262" y="180" text-anchor="middle">−5</tspan><tspan x="178" y="195" text-anchor="middle">−1</tspan><tspan x="206" y="195" text-anchor="middle">2</tspan><tspan x="234" y="195" text-anchor="middle">5</tspan><tspan x="262" y="195" text-anchor="middle">−6</tspan><tspan x="178" y="210" text-anchor="middle">−1</tspan><tspan x="206" y="210" text-anchor="middle">−2</tspan><tspan x="234" y="210" text-anchor="middle">−3</tspan><tspan x="262" y="210" text-anchor="middle">1</tspan></text>
</svg>
```
