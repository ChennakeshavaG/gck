## Figures

```html figure=swap
<svg viewBox="0 0 300 266" role="img" aria-label="Two panels. Before: rows R1 = (1, 2) and R2 = (3, 4) drawn as arrows make a parallelogram of area 2; turning from R1 to R2 is clockwise, and the determinant is 4 minus 6, minus 2. After swapping the rows: the same parallelogram, but turning from the new R1 to the new R2 is anticlockwise, and the determinant is 6 minus 4, plus 2.">
  <style>.swap-area { fill: var(--surface); stroke: var(--fg); stroke-width: 1.5; } .swap-new { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .swap-box { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="swap-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="swap-area" d="M24.0 112.0 L40.0 80.0 L88.0 16.0 L72.0 48.0 Z"/>
  <path class="fig-line" d="M24.0 112.0 L40.0 80.0" marker-end="url(#swap-arrow)"/>
  <path class="fig-line" d="M24.0 112.0 L72.0 48.0" marker-end="url(#swap-arrow)"/>
  <text class="fig-note" x="32.0" y="84.0" text-anchor="end">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="80.0" y="52.0" text-anchor="start">R<tspan dy="3">2</tspan></text>
  <path class="fig-line" d="M155 12 H150 V50 H155 M203 12 H208 V50 H203"/>
  <text class="fig-text" x="173" y="27" text-anchor="end">1</text>
  <text class="fig-text" x="197" y="27" text-anchor="end">2</text>
  <text class="fig-text" x="173" y="43" text-anchor="end">3</text>
  <text class="fig-text" x="197" y="43" text-anchor="end">4</text>
  <text class="fig-note" x="214" y="27">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="214" y="43">R<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="152" y="73">det = 4 − 6 = −2</text>
  <text class="fig-note" x="152" y="98">from R<tspan dy="3">1</tspan><tspan dy="-3"> to R</tspan><tspan dy="3">2</tspan><tspan dy="-3">:</tspan></text>
  <text class="fig-note" x="152" y="114">clockwise</text>
  <path class="fig-line" d="M8 124 H292"/>
  <text class="fig-text" x="8" y="142">swap R<tspan dy="3">1</tspan><tspan dy="-3"> and R</tspan><tspan dy="3">2</tspan></text>
  <path class="swap-new" d="M24.0 250.0 L72.0 186.0 L88.0 154.0 L40.0 218.0 Z"/>
  <path class="fig-line" d="M24.0 250.0 L72.0 186.0" marker-end="url(#swap-arrow)"/>
  <path class="fig-line" d="M24.0 250.0 L40.0 218.0" marker-end="url(#swap-arrow)"/>
  <text class="fig-note" x="80.0" y="190.0" text-anchor="start">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="32.0" y="222.0" text-anchor="end">R<tspan dy="3">2</tspan></text>
  <path class="fig-line" d="M155 150 H150 V188 H155 M203 150 H208 V188 H203"/>
  <text class="fig-text" x="173" y="165" text-anchor="end">3</text>
  <text class="fig-text" x="197" y="165" text-anchor="end">4</text>
  <text class="fig-text" x="173" y="181" text-anchor="end">1</text>
  <text class="fig-text" x="197" y="181" text-anchor="end">2</text>
  <text class="fig-note" x="214" y="165">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="214" y="181">R<tspan dy="3">2</tspan></text>
  <rect class="swap-box" x="146" y="196" width="146" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="152" y="211">det = 6 − 4 = 2</text>
  <text class="fig-note" x="152" y="236">from R<tspan dy="3">1</tspan><tspan dy="-3"> to R</tspan><tspan dy="3">2</tspan><tspan dy="-3">:</tspan></text>
  <text class="fig-note" x="152" y="252">anticlockwise</text>
</svg>
```

```html figure=shear
<svg viewBox="0 0 300 300" role="img" aria-label="Two panels. Before: rows R1 = (1, 3) and R2 = (2, 4) make a parallelogram, determinant 4 minus 6, minus 2. After R2 minus 2 R1: R2 becomes (0, minus 2). Its tip slides along a dotted line parallel to R1, so the parallelogram keeps its base and its height, and the determinant is still minus 2.">
  <style>.shear-area { fill: var(--surface); stroke: var(--fg); stroke-width: 1.5; } .shear-new { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .shear-old { fill: none; stroke: var(--muted); stroke-width: 1; stroke-dasharray: 3 3; } .shear-slide { fill: none; stroke: var(--muted); stroke-width: 1; stroke-dasharray: 1 3; } .shear-box { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="shear-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="shear-area" d="M24.0 107.0 L37.0 68.0 L63.0 16.0 L50.0 55.0 Z"/>
  <path class="fig-line" d="M24.0 107.0 L37.0 68.0" marker-end="url(#shear-arrow)"/>
  <path class="fig-line" d="M24.0 107.0 L50.0 55.0" marker-end="url(#shear-arrow)"/>
  <text class="fig-note" x="29.0" y="72.0" text-anchor="end">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="58.0" y="59.0" text-anchor="start">R<tspan dy="3">2</tspan></text>
  <path class="fig-line" d="M155 12 H150 V50 H155 M203 12 H208 V50 H203"/>
  <text class="fig-text" x="173" y="27" text-anchor="end">1</text>
  <text class="fig-text" x="197" y="27" text-anchor="end">3</text>
  <text class="fig-text" x="173" y="43" text-anchor="end">2</text>
  <text class="fig-text" x="197" y="43" text-anchor="end">4</text>
  <text class="fig-note" x="214" y="27">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="214" y="43">R<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="152" y="73">det = 4 − 6 = −2</text>
  <text class="fig-note" x="152" y="98">from R<tspan dy="3">1</tspan><tspan dy="-3"> to R</tspan><tspan dy="3">2</tspan><tspan dy="-3">:</tspan></text>
  <text class="fig-note" x="152" y="114">clockwise</text>
  <path class="fig-line" d="M8 141 H292"/>
  <text class="fig-text" x="8" y="159">R<tspan dy="3">2</tspan><tspan dy="-3"> − 2R</tspan><tspan dy="3">1</tspan></text>
  <path class="shear-new" d="M24.0 262.0 L37.0 223.0 L37.0 249.0 L24.0 288.0 Z"/>
  <path class="shear-old" d="M24.0 262.0 L37.0 223.0 L63.0 171.0 L50.0 210.0 Z"/>
  <path class="shear-slide" d="M50.0 210.0 L24.0 288.0"/>
  <path class="shear-slide" d="M63.0 171.0 L37.0 249.0"/>
  <path class="fig-line" d="M24.0 262.0 L37.0 223.0" marker-end="url(#shear-arrow)"/>
  <path class="fig-line" d="M24.0 262.0 L24.0 288.0" marker-end="url(#shear-arrow)"/>
  <text class="fig-note" x="29.0" y="227.0" text-anchor="end">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="32.0" y="292.0" text-anchor="start">R<tspan dy="3">2</tspan></text>
  <path class="fig-line" d="M155 167 H150 V205 H155 M203 167 H208 V205 H203"/>
  <text class="fig-text" x="173" y="182" text-anchor="end">1</text>
  <text class="fig-text" x="197" y="182" text-anchor="end">3</text>
  <text class="fig-text" x="173" y="198" text-anchor="end">0</text>
  <text class="fig-text" x="197" y="198" text-anchor="end">−2</text>
  <text class="fig-note" x="214" y="182">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="214" y="198">R<tspan dy="3">2</tspan></text>
  <rect class="shear-box" x="146" y="213" width="146" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="152" y="228">det = −2 − 0 = −2</text>
  <text class="fig-note" x="152" y="253">same base R<tspan dy="3">1</tspan><tspan dy="-3">,</tspan></text>
  <text class="fig-note" x="152" y="269">same height</text>
</svg>
```

```html figure=scale
<svg viewBox="0 0 300 266" role="img" aria-label="Two panels. Before: rows R1 = (1, 2) and R2 = (3, 4), determinant minus 2. After multiplying R1 by 2: R1 = (2, 4), the parallelogram is twice as long along R1 with the same height, and the determinant is 8 minus 12, minus 4, twice the old value.">
  <style>.scale-area { fill: var(--surface); stroke: var(--fg); stroke-width: 1.5; } .scale-new { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .scale-old { fill: none; stroke: var(--muted); stroke-width: 1; stroke-dasharray: 3 3; } .scale-box { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="scale-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="scale-area" d="M24.0 112.0 L36.0 88.0 L72.0 40.0 L60.0 64.0 Z"/>
  <path class="fig-line" d="M24.0 112.0 L36.0 88.0" marker-end="url(#scale-arrow)"/>
  <path class="fig-line" d="M24.0 112.0 L60.0 64.0" marker-end="url(#scale-arrow)"/>
  <text class="fig-note" x="28.0" y="92.0" text-anchor="end">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="68.0" y="68.0" text-anchor="start">R<tspan dy="3">2</tspan></text>
  <path class="fig-line" d="M155 12 H150 V50 H155 M203 12 H208 V50 H203"/>
  <text class="fig-text" x="173" y="27" text-anchor="end">1</text>
  <text class="fig-text" x="197" y="27" text-anchor="end">2</text>
  <text class="fig-text" x="173" y="43" text-anchor="end">3</text>
  <text class="fig-text" x="197" y="43" text-anchor="end">4</text>
  <text class="fig-note" x="214" y="27">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="214" y="43">R<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="152" y="73">det = 4 − 6 = −2</text>
  <text class="fig-note" x="152" y="98">from R<tspan dy="3">1</tspan><tspan dy="-3"> to R</tspan><tspan dy="3">2</tspan><tspan dy="-3">:</tspan></text>
  <text class="fig-note" x="152" y="114">clockwise</text>
  <path class="fig-line" d="M8 124 H292"/>
  <text class="fig-text" x="8" y="142">R<tspan dy="3">1</tspan><tspan dy="-3"> times 2</tspan></text>
  <path class="scale-new" d="M24.0 250.0 L48.0 202.0 L84.0 154.0 L60.0 202.0 Z"/>
  <path class="scale-old" d="M24.0 250.0 L36.0 226.0 L72.0 178.0 L60.0 202.0 Z"/>
  <path class="fig-line" d="M24.0 250.0 L48.0 202.0" marker-end="url(#scale-arrow)"/>
  <path class="fig-line" d="M24.0 250.0 L60.0 202.0" marker-end="url(#scale-arrow)"/>
  <text class="fig-note" x="40.0" y="206.0" text-anchor="end">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="68.0" y="206.0" text-anchor="start">R<tspan dy="3">2</tspan></text>
  <path class="fig-line" d="M155 150 H150 V188 H155 M203 150 H208 V188 H203"/>
  <text class="fig-text" x="173" y="165" text-anchor="end">2</text>
  <text class="fig-text" x="197" y="165" text-anchor="end">4</text>
  <text class="fig-text" x="173" y="181" text-anchor="end">3</text>
  <text class="fig-text" x="197" y="181" text-anchor="end">4</text>
  <text class="fig-note" x="214" y="165">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="214" y="181">R<tspan dy="3">2</tspan></text>
  <rect class="scale-box" x="146" y="196" width="146" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="152" y="211">det = 8 − 12 = −4</text>
  <text class="fig-note" x="152" y="236">R<tspan dy="3">1</tspan><tspan dy="-3"> twice as long,</tspan></text>
  <text class="fig-note" x="152" y="252">same height</text>
</svg>
```

```html figure=tri
<svg viewBox="0 0 300 96" role="img" aria-label="The lower triangular matrix L with rows a11, 0, 0; a21, a22, 0; a31, a32, a33. Expanding along row 1, only a11 is not 0. Its minor is what is left after row 1 and column 1 are removed: the boxed 2 by 2 block a22, 0; a32, a33.">
  <style>.tri-box { fill: var(--surface); stroke: var(--accent); }</style>
  <rect class="tri-box" x="101" y="41" width="62" height="34" rx="4" pointer-events="none"/>
  <text class="fig-text" x="52" y="53" text-anchor="end">L =</text>
  <path class="fig-line" d="M65 22 H60 V76 H65 M167 22 H172 V76 H167"/>
  <text class="fig-text" x="93" y="37" text-anchor="end">a<tspan dy="3">11</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="127" y="37" text-anchor="end">0</text>
  <text class="fig-note" x="161" y="37" text-anchor="end">0</text>
  <text class="fig-note" x="93" y="53" text-anchor="end">a<tspan dy="3">21</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="127" y="53" text-anchor="end">a<tspan dy="3">22</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="161" y="53" text-anchor="end">0</text>
  <text class="fig-note" x="93" y="69" text-anchor="end">a<tspan dy="3">31</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="127" y="69" text-anchor="end">a<tspan dy="3">32</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="161" y="69" text-anchor="end">a<tspan dy="3">33</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="8" y="12">grey: left out of the minor</text>
  <text class="fig-note" x="184" y="37">a<tspan dy="3">11</tspan><tspan dy="-3">: multiplier</tspan></text>
  <text class="fig-note" x="184" y="53">the minor of</text>
  <text class="fig-note" x="184" y="69">a<tspan dy="3">11</tspan><tspan dy="-3"></tspan>, boxed</text>
</svg>
```

```html figure=bycof
<svg viewBox="0 0 300 184" role="img" aria-label="The matrix A with rows 1, 1, 2; 2, 3, 1; 3, 4, minus 5, expanded by cofactors along row 1. C11 is plus (minus 15 minus 4), so 1 times C11 is minus 19. C12 is minus (minus 10 minus 3), so 1 times C12 is plus 13; this term is boxed. C13 is plus (8 minus 9), so 2 times C13 is minus 2. The sum, minus 19 plus 13 minus 2, is det A equals minus 8.">
  <style>.bycof-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="32" y="39" text-anchor="end">A =</text>
  <path class="fig-line" d="M45 8 H40 V62 H45 M117 8 H122 V62 H117"/>
  <text class="fig-text" x="63" y="23" text-anchor="end">1</text>
  <text class="fig-text" x="87" y="23" text-anchor="end">1</text>
  <text class="fig-text" x="111" y="23" text-anchor="end">2</text>
  <text class="fig-text" x="63" y="39" text-anchor="end">2</text>
  <text class="fig-text" x="87" y="39" text-anchor="end">3</text>
  <text class="fig-text" x="111" y="39" text-anchor="end">1</text>
  <text class="fig-text" x="63" y="55" text-anchor="end">3</text>
  <text class="fig-text" x="87" y="55" text-anchor="end">4</text>
  <text class="fig-text" x="111" y="55" text-anchor="end">−5</text>
  <path class="fig-line" d="M8 72 H292"/>
  <rect class="bycof-box" x="4" y="102" width="292" height="20" rx="4" pointer-events="none"/>
  <text class="fig-note" x="8" y="92">C<tspan dy="3">11</tspan><tspan dy="-3"> = +(−15 − 4)</tspan></text>
  <text class="fig-text" x="170" y="92">1 · C<tspan dy="3">11</tspan><tspan dy="-3"> = −19</tspan></text>
  <text class="fig-note" x="8" y="116">C<tspan dy="3">12</tspan><tspan dy="-3"> = −(−10 − 3)</tspan></text>
  <text class="fig-text" x="170" y="116">1 · C<tspan dy="3">12</tspan><tspan dy="-3"> = +13</tspan></text>
  <text class="fig-note" x="8" y="140">C<tspan dy="3">13</tspan><tspan dy="-3"> = +(8 − 9)</tspan></text>
  <text class="fig-text" x="170" y="140">2 · C<tspan dy="3">13</tspan><tspan dy="-3"> = −2</tspan></text>
  <rect class="bycof-box" x="4" y="152" width="292" height="24" rx="4" pointer-events="none"/>
  <text class="fig-note" x="8" y="168">−19 + 13 − 2</text>
  <text class="fig-text" x="170" y="168">det A = −8</text>
</svg>
```

```html figure=byrows
<svg viewBox="0 0 300 230" role="img" aria-label="Elimination on A, one step under another. A has rows 1, 1, 2; 2, 3, 1; 3, 4, minus 5. After R2 minus 2 R1 and R3 minus 3 R1, rows 2 and 3, boxed, are 0, 1, minus 3 and 0, 1, minus 11. After R3 minus R2, row 3, boxed, is 0, 0, minus 8. The diagonal 1 times 1 times minus 8 gives det A equals minus 8.">
  <style>.byrows-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="32" y="39" text-anchor="end">A =</text>
  <path class="fig-line" d="M45 8 H40 V62 H45 M117 8 H122 V62 H117"/>
  <text class="fig-text" x="63" y="23" text-anchor="end">1</text>
  <text class="fig-text" x="87" y="23" text-anchor="end">1</text>
  <text class="fig-text" x="111" y="23" text-anchor="end">2</text>
  <text class="fig-text" x="63" y="39" text-anchor="end">2</text>
  <text class="fig-text" x="87" y="39" text-anchor="end">3</text>
  <text class="fig-text" x="111" y="39" text-anchor="end">1</text>
  <text class="fig-text" x="63" y="55" text-anchor="end">3</text>
  <text class="fig-text" x="87" y="55" text-anchor="end">4</text>
  <text class="fig-text" x="111" y="55" text-anchor="end">−5</text>
  <rect class="byrows-box" x="43" y="91" width="76" height="32" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M45 72 H40 V126 H45 M117 72 H122 V126 H117"/>
  <text class="fig-note" x="63" y="87" text-anchor="end">1</text>
  <text class="fig-note" x="87" y="87" text-anchor="end">1</text>
  <text class="fig-note" x="111" y="87" text-anchor="end">2</text>
  <text class="fig-text" x="63" y="103" text-anchor="end">0</text>
  <text class="fig-text" x="87" y="103" text-anchor="end">1</text>
  <text class="fig-text" x="111" y="103" text-anchor="end">−3</text>
  <text class="fig-text" x="63" y="119" text-anchor="end">0</text>
  <text class="fig-text" x="87" y="119" text-anchor="end">1</text>
  <text class="fig-text" x="111" y="119" text-anchor="end">−11</text>
  <text class="fig-note" x="134" y="103">R<tspan dy="3">2</tspan><tspan dy="-3"> − 2</tspan>R<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="134" y="119">R<tspan dy="3">3</tspan><tspan dy="-3"> − 3</tspan>R<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <rect class="byrows-box" x="43" y="171" width="76" height="16" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M45 136 H40 V190 H45 M117 136 H122 V190 H117"/>
  <text class="fig-note" x="63" y="151" text-anchor="end">1</text>
  <text class="fig-note" x="87" y="151" text-anchor="end">1</text>
  <text class="fig-note" x="111" y="151" text-anchor="end">2</text>
  <text class="fig-note" x="63" y="167" text-anchor="end">0</text>
  <text class="fig-note" x="87" y="167" text-anchor="end">1</text>
  <text class="fig-note" x="111" y="167" text-anchor="end">−3</text>
  <text class="fig-text" x="63" y="183" text-anchor="end">0</text>
  <text class="fig-text" x="87" y="183" text-anchor="end">0</text>
  <text class="fig-text" x="111" y="183" text-anchor="end">−8</text>
  <text class="fig-note" x="134" y="183">R<tspan dy="3">3</tspan><tspan dy="-3"> − </tspan>R<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <rect class="byrows-box" x="4" y="198" width="292" height="24" rx="4" pointer-events="none"/>
  <text class="fig-note" x="8" y="214">diagonal: 1 × 1 × (−8)</text>
  <text class="fig-text" x="180" y="214">det A = −8</text>
</svg>
```

```html figure=ranks
<svg viewBox="0 0 300 250" role="img" aria-label="The same row operations on two matrices side by side, one with corner entry minus 5 and one with corner entry 3. After R2 minus 2 R1 and R3 minus 3 R1, both have rows 1, 1, 2 and 0, 1, minus 3; row 3, boxed, is 0, 1, minus 11 on the left and 0, 1, minus 3 on the right. After R3 minus R2 the left ends with rows 1, 1, 2; 0, 1, minus 3; 0, 0, minus 8: three pivots, rank 3, determinant minus 8. The right ends with rows 1, 1, 2; 0, 1, minus 3; 0, 0, 0: two pivots, rank 2, a 0 on the diagonal, determinant 0.">
  <style>.ranks-row { fill: var(--surface); stroke: var(--accent); } .ranks-piv { fill: none; stroke: var(--accent); } .ranks-zero { fill: var(--surface); stroke: var(--accent); stroke-dasharray: 3 2; }</style>
  <path class="fig-line" d="M150 8 V26 M150 48 V110 M150 128 V246"/>
  <text class="fig-note" x="8" y="18">corner entry −5</text>
  <text class="fig-note" x="158" y="18">corner entry 3</text>
  <text class="fig-note" x="150" y="40" text-anchor="middle">R<tspan dy="3">2</tspan><tspan dy="-3"> − 2</tspan>R<tspan dy="3">1</tspan><tspan dy="-3">, </tspan>R<tspan dy="3">3</tspan><tspan dy="-3"> − 3</tspan>R<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <rect class="ranks-row" x="35" y="83" width="76" height="16" rx="3" pointer-events="none"/>
  <rect class="ranks-row" x="185" y="83" width="76" height="16" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M37 48 H32 V102 H37 M109 48 H114 V102 H109"/>
  <text class="fig-note" x="55" y="63" text-anchor="end">1</text>
  <text class="fig-note" x="79" y="63" text-anchor="end">1</text>
  <text class="fig-note" x="103" y="63" text-anchor="end">2</text>
  <text class="fig-note" x="55" y="79" text-anchor="end">0</text>
  <text class="fig-note" x="79" y="79" text-anchor="end">1</text>
  <text class="fig-note" x="103" y="79" text-anchor="end">−3</text>
  <text class="fig-text" x="55" y="95" text-anchor="end">0</text>
  <text class="fig-text" x="79" y="95" text-anchor="end">1</text>
  <text class="fig-text" x="103" y="95" text-anchor="end">−11</text>
  <path class="fig-line" d="M187 48 H182 V102 H187 M259 48 H264 V102 H259"/>
  <text class="fig-note" x="205" y="63" text-anchor="end">1</text>
  <text class="fig-note" x="229" y="63" text-anchor="end">1</text>
  <text class="fig-note" x="253" y="63" text-anchor="end">2</text>
  <text class="fig-note" x="205" y="79" text-anchor="end">0</text>
  <text class="fig-note" x="229" y="79" text-anchor="end">1</text>
  <text class="fig-note" x="253" y="79" text-anchor="end">−3</text>
  <text class="fig-text" x="205" y="95" text-anchor="end">0</text>
  <text class="fig-text" x="229" y="95" text-anchor="end">1</text>
  <text class="fig-text" x="253" y="95" text-anchor="end">−3</text>
  <text class="fig-note" x="150" y="122" text-anchor="middle">R<tspan dy="3">3</tspan><tspan dy="-3"> − </tspan>R<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <rect class="ranks-piv" x="37" y="133" width="22" height="16" rx="3" pointer-events="none"/>
  <rect class="ranks-piv" x="61" y="149" width="22" height="16" rx="3" pointer-events="none"/>
  <rect class="ranks-piv" x="85" y="165" width="22" height="16" rx="3" pointer-events="none"/>
  <rect class="ranks-piv" x="187" y="133" width="22" height="16" rx="3" pointer-events="none"/>
  <rect class="ranks-piv" x="211" y="149" width="22" height="16" rx="3" pointer-events="none"/>
  <rect class="ranks-zero" x="235" y="165" width="22" height="16" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M37 130 H32 V184 H37 M109 130 H114 V184 H109"/>
  <text class="fig-text" x="55" y="145" text-anchor="end">1</text>
  <text class="fig-text" x="79" y="145" text-anchor="end">1</text>
  <text class="fig-text" x="103" y="145" text-anchor="end">2</text>
  <text class="fig-text" x="55" y="161" text-anchor="end">0</text>
  <text class="fig-text" x="79" y="161" text-anchor="end">1</text>
  <text class="fig-text" x="103" y="161" text-anchor="end">−3</text>
  <text class="fig-text" x="55" y="177" text-anchor="end">0</text>
  <text class="fig-text" x="79" y="177" text-anchor="end">0</text>
  <text class="fig-text" x="103" y="177" text-anchor="end">−8</text>
  <path class="fig-line" d="M187 130 H182 V184 H187 M259 130 H264 V184 H259"/>
  <text class="fig-text" x="205" y="145" text-anchor="end">1</text>
  <text class="fig-text" x="229" y="145" text-anchor="end">1</text>
  <text class="fig-text" x="253" y="145" text-anchor="end">2</text>
  <text class="fig-text" x="205" y="161" text-anchor="end">0</text>
  <text class="fig-text" x="229" y="161" text-anchor="end">1</text>
  <text class="fig-text" x="253" y="161" text-anchor="end">−3</text>
  <text class="fig-text" x="205" y="177" text-anchor="end">0</text>
  <text class="fig-text" x="229" y="177" text-anchor="end">0</text>
  <text class="fig-text" x="253" y="177" text-anchor="end">0</text>
  <text class="fig-text" x="8" y="206">3 pivots: rank 3</text>
  <text class="fig-note" x="8" y="224">det = 1 · 1 · (−8)</text>
  <text class="fig-text" x="8" y="242">= −8</text>
  <text class="fig-text" x="158" y="206">2 pivots: rank 2</text>
  <text class="fig-note" x="158" y="224">det = 1 · 1 · 0</text>
  <text class="fig-text" x="158" y="242">= 0</text>
</svg>
```

```html figure=proof
<svg viewBox="0 0 300 150" role="img" aria-label="Two upper triangular matrices U, drawn for n equals 3, a star standing for any number. Left: every diagonal entry u11, u22, u33 is a boxed pivot and not 0, so there are 3 pivots, rank 3, and the determinant is not 0. Right: u11 and u22 are pivots but the corner u33 is 0, so the last row is all zeros, the rank is below 3, and the determinant is 0.">
  <style>.proof-piv { fill: none; stroke: var(--accent); } .proof-zero { fill: var(--surface); stroke: var(--accent); stroke-dasharray: 3 2; }</style>
  <path class="fig-line" d="M150 8 V142"/>
  <text class="fig-note" x="8" y="18">every u<tspan dy="3">ii</tspan><tspan dy="-3"> not 0</tspan></text>
  <text class="fig-note" x="158" y="18">u<tspan dy="3">33</tspan><tspan dy="-3"> = 0</tspan></text>
  <rect class="proof-piv" x="35" y="31" width="26" height="16" rx="3" pointer-events="none"/>
  <rect class="proof-piv" x="63" y="47" width="26" height="16" rx="3" pointer-events="none"/>
  <rect class="proof-piv" x="91" y="63" width="26" height="16" rx="3" pointer-events="none"/>
  <rect class="proof-piv" x="185" y="31" width="26" height="16" rx="3" pointer-events="none"/>
  <rect class="proof-piv" x="213" y="47" width="26" height="16" rx="3" pointer-events="none"/>
  <rect class="proof-zero" x="241" y="63" width="26" height="16" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M35 28 H30 V82 H35 M117 28 H122 V82 H117"/>
  <text class="fig-text" x="58" y="43" text-anchor="end">u<tspan dy="3">11</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="86" y="43" text-anchor="end">*</text>
  <text class="fig-note" x="114" y="43" text-anchor="end">*</text>
  <text class="fig-text" x="58" y="59" text-anchor="end">0</text>
  <text class="fig-text" x="86" y="59" text-anchor="end">u<tspan dy="3">22</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="114" y="59" text-anchor="end">*</text>
  <text class="fig-text" x="58" y="75" text-anchor="end">0</text>
  <text class="fig-text" x="86" y="75" text-anchor="end">0</text>
  <text class="fig-text" x="114" y="75" text-anchor="end">u<tspan dy="3">33</tspan><tspan dy="-3"></tspan></text>
  <path class="fig-line" d="M185 28 H180 V82 H185 M267 28 H272 V82 H267"/>
  <text class="fig-text" x="208" y="43" text-anchor="end">u<tspan dy="3">11</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="236" y="43" text-anchor="end">*</text>
  <text class="fig-note" x="264" y="43" text-anchor="end">*</text>
  <text class="fig-text" x="208" y="59" text-anchor="end">0</text>
  <text class="fig-text" x="236" y="59" text-anchor="end">u<tspan dy="3">22</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="264" y="59" text-anchor="end">*</text>
  <text class="fig-text" x="208" y="75" text-anchor="end">0</text>
  <text class="fig-text" x="236" y="75" text-anchor="end">0</text>
  <text class="fig-text" x="264" y="75" text-anchor="end">0</text>
  <text class="fig-text" x="8" y="106">3 pivots: rank 3</text>
  <text class="fig-text" x="8" y="124">det not 0</text>
  <text class="fig-note" x="158" y="106">last row all 0</text>
  <text class="fig-text" x="158" y="124">rank below 3</text>
  <text class="fig-text" x="158" y="142">det = 0</text>
</svg>
```
