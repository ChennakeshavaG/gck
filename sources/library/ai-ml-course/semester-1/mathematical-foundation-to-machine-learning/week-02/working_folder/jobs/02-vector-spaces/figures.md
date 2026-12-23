## Figures

```html figure=ops
<svg viewBox="0 0 300 220" role="img" aria-label="Two panels. Addition: two members x and y of the set V give x plus y, also in V. Scalar multiplication: the number 2, from outside V, and the member x of V give 2x, also in V.">
  <style>.ops-set { fill: none; stroke: var(--muted); } .ops-new { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="ops-h" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="16">addition</text>
  <ellipse class="ops-set" cx="170" cy="62" rx="118" ry="30"/>
  <text class="fig-note" x="8" y="66">set V</text>
  <text class="fig-note" x="100" y="54" text-anchor="middle">x</text>
  <text class="fig-note" x="100" y="80" text-anchor="middle">y</text>
  <path class="fig-line" d="M108 51 L212 63" marker-end="url(#ops-h)"/>
  <path class="fig-line" d="M108 77 L212 69" marker-end="url(#ops-h)"/>
  <rect class="ops-new" x="214" y="55" width="52" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="240" y="70" text-anchor="middle">x + y</text>
  <path class="fig-line" d="M8 102 H292"/>
  <text class="fig-text" x="8" y="122">scaling</text>
  <rect class="fig-box" x="8" y="142" width="56" height="34" rx="4"/>
  <text class="fig-text" x="36" y="163" text-anchor="middle">2</text>
  <text class="fig-note" x="36" y="194" text-anchor="middle">a number</text>
  <ellipse class="ops-set" cx="190" cy="166" rx="98" ry="30"/>
  <text class="fig-note" x="130" y="170" text-anchor="middle">x</text>
  <path class="fig-line" d="M138 166 L226 166" marker-end="url(#ops-h)"/>
  <path class="fig-line" d="M64 150 Q140 124 230 154" marker-end="url(#ops-h)"/>
  <rect class="ops-new" x="228" y="155" width="36" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="246" y="170" text-anchor="middle">2x</text>
  <text class="fig-note" x="190" y="212" text-anchor="middle">set V</text>
</svg>
```

```html figure=rulepics
<svg viewBox="0 0 300 268" role="img" aria-label="Four small plots with a equal to (1, 1) and b equal to (2, minus 1). First: a then b and b then a both end at a plus b, (3, 0). Second: a and minus a point in opposite directions from the origin, which is the zero vector. Third: 2a then 2b ends at (6, 0), the same point as 2 times (a plus b). Fourth: 1a then 2a ends at 3a, (3, 3).">
  <style>.rulepics-ax { fill: none; stroke: var(--line); } .rulepics-v { fill: none; stroke: var(--fg); stroke-width: 1.5; } .rulepics-w { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 4 3; } .rulepics-r { fill: none; stroke: var(--accent); stroke-width: 1.5; } .rulepics-zero { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .rulepics-lead { fill: none; stroke: var(--muted); } .rulepics-hf { fill: var(--fg); } .rulepics-haf { fill: var(--accent); }</style>
  <defs><marker id="rulepics-h" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="rulepics-hf" d="M0 0 L8 4 L0 8 z"/></marker><marker id="rulepics-ha" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="rulepics-haf" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="16">a + b = b + a</text>
  <path class="rulepics-ax" d="M15.4 82.1 H136.1 M32.4 117.8 V31.1"/>
  <path class="rulepics-v" d="M32.4 82.1 L49.4 65.1" marker-end="url(#rulepics-h)"/>
  <path class="rulepics-w" d="M49.4 65.1 L83.4 82.1" marker-end="url(#rulepics-h)"/>
  <path class="rulepics-w" d="M32.4 82.1 L66.4 99.1" marker-end="url(#rulepics-h)"/>
  <path class="rulepics-v" d="M66.4 99.1 L83.4 82.1" marker-end="url(#rulepics-h)"/>
  <path class="rulepics-r" d="M32.4 82.1 L83.4 82.1" marker-end="url(#rulepics-ha)"/>
  <text class="fig-note" x="31.9" y="71.6">a</text>
  <text class="fig-note" x="41.4" y="104">b</text>
  <text class="fig-text" x="87.4" y="86.1">a + b</text>
  <path class="fig-line" d="M148 8 V264 M8 136 H292"/>
  <text class="fig-text" x="154" y="16">a + (−a) = 0</text>
  <path class="rulepics-ax" d="M161.4 82.1 H282.1 M178.4 117.8 V31.1"/>
  <path class="rulepics-v" d="M178.4 82.1 L195.4 65.1" marker-end="url(#rulepics-h)"/>
  <path class="rulepics-v" d="M178.4 82.1 L161.4 99.1" marker-end="url(#rulepics-h)"/>
  <circle class="rulepics-zero" cx="178.4" cy="82.1" r="3.5"/>
  <text class="fig-note" x="199.4" y="65.1">a</text>
  <text class="fig-note" x="164" y="112">−a</text>
  <path class="rulepics-lead" d="M182 86 L196 98"/>
  <text class="fig-text" x="198" y="106">zero vector</text>
  <text class="fig-text" x="8" y="152">2(a + b) = 2a + 2b</text>
  <path class="rulepics-ax" d="M15.4 218.1 H136.1 M32.4 253.8 V167.1"/>
  <path class="rulepics-v" d="M32.4 218.1 L66.4 184.1" marker-end="url(#rulepics-h)"/>
  <path class="rulepics-w" d="M66.4 184.1 L134.4 218.1" marker-end="url(#rulepics-h)"/>
  <path class="rulepics-r" d="M32.4 218.1 L134.4 218.1" marker-end="url(#rulepics-ha)"/>
  <text class="fig-note" x="36" y="192">2a</text>
  <text class="fig-note" x="106" y="196">2b</text>
  <text class="fig-text" x="36" y="233">2(a + b)</text>
  <text class="fig-text" x="154" y="152">(1 + 2)a = 1a + 2a</text>
  <path class="rulepics-ax" d="M161.4 218.1 H282.1 M178.4 253.8 V167.1"/>
  <path class="rulepics-v" d="M174.9 214.6 L191.9 197.6" marker-end="url(#rulepics-h)"/>
  <path class="rulepics-v" d="M191.9 197.6 L225.9 163.6" marker-end="url(#rulepics-h)"/>
  <path class="rulepics-r" d="M181.9 221.6 L232.9 170.6" marker-end="url(#rulepics-ha)"/>
  <text class="fig-note" x="173" y="204" text-anchor="end">1a</text>
  <text class="fig-note" x="190" y="174">2a</text>
  <text class="fig-text" x="237.4" y="175.1">3a</text>
</svg>
```

```html figure=kinds
<svg viewBox="0 0 300 248" role="img" aria-label="Three boxes. Columns of two numbers: (2, 3) plus (1, 1) is (3, 4), and 3 times (2, 3) is (6, 9). Polynomials: a is 2x squared plus 3x plus 2, b is x minus 3, a plus b is 2x squared plus 4x minus 1, and 3a is 6x squared plus 9x plus 6. Two by two matrices: rows 1 2 and 0 1, plus rows 0 1 and 3 1, give rows 1 3 and 3 2; 3 times the first matrix gives rows 3 6 and 0 3. Every result is in the same box.">
  <style>.kinds-set { fill: none; stroke: var(--muted); } .kinds-br { fill: none; stroke: var(--fg); } .kinds-new { fill: var(--surface); stroke: var(--accent); }</style>
  <rect class="kinds-set" x="4" y="4" width="292" height="72" rx="8"/>
  <text class="fig-note" x="14" y="22" text-anchor="start">columns of 2 numbers</text>
  <path class="kinds-br" d="M28 36 H25 V70 H28 M40 36 H43 V70 H40"/>
  <text class="fig-note" x="34" y="48" text-anchor="middle">2</text>
  <text class="fig-note" x="34" y="64" text-anchor="middle">3</text>
  <text class="fig-note" x="62" y="60" text-anchor="middle">+</text>
  <path class="kinds-br" d="M84 36 H81 V70 H84 M96 36 H99 V70 H96"/>
  <text class="fig-note" x="90" y="48" text-anchor="middle">1</text>
  <text class="fig-note" x="90" y="64" text-anchor="middle">1</text>
  <text class="fig-note" x="118" y="60" text-anchor="middle">=</text>
  <rect class="kinds-new" x="131" y="32" width="30" height="42" rx="4" pointer-events="none"/>
  <path class="kinds-br" d="M140 36 H137 V70 H140 M152 36 H155 V70 H152"/>
  <text class="fig-text" x="146" y="48" text-anchor="middle">3</text>
  <text class="fig-text" x="146" y="64" text-anchor="middle">4</text>
  <text class="fig-note" x="180" y="60" text-anchor="middle">3</text>
  <path class="kinds-br" d="M202 36 H199 V70 H202 M214 36 H217 V70 H214"/>
  <text class="fig-note" x="208" y="48" text-anchor="middle">2</text>
  <text class="fig-note" x="208" y="64" text-anchor="middle">3</text>
  <text class="fig-note" x="236" y="60" text-anchor="middle">=</text>
  <rect class="kinds-new" x="249" y="32" width="30" height="42" rx="4" pointer-events="none"/>
  <path class="kinds-br" d="M258 36 H255 V70 H258 M270 36 H273 V70 H270"/>
  <text class="fig-text" x="264" y="48" text-anchor="middle">6</text>
  <text class="fig-text" x="264" y="64" text-anchor="middle">9</text>
  <rect class="kinds-set" x="4" y="84" width="292" height="70" rx="8"/>
  <text class="fig-note" x="14" y="102" text-anchor="start">polynomials</text>
  <text class="fig-note" x="14" y="124" text-anchor="start">a = 2x² + 3x + 2,  b = x − 3</text>
  <text class="fig-text" x="14" y="144" text-anchor="start">a + b = 2x² + 4x − 1</text>
  <text class="fig-text" x="170" y="144" text-anchor="start">3a = 6x² + 9x + 6</text>
  <rect class="kinds-set" x="4" y="162" width="292" height="80" rx="8"/>
  <text class="fig-note" x="14" y="180" text-anchor="start">2 by 2 matrices</text>
  <path class="kinds-br" d="M21 194 H18 V230 H21 M47 194 H50 V230 H47"/>
  <text class="fig-note" x="27" y="208" text-anchor="middle">1</text>
  <text class="fig-note" x="41" y="208" text-anchor="middle">2</text>
  <text class="fig-note" x="27" y="224" text-anchor="middle">0</text>
  <text class="fig-note" x="41" y="224" text-anchor="middle">1</text>
  <text class="fig-note" x="62" y="220" text-anchor="middle">+</text>
  <path class="kinds-br" d="M77 194 H74 V230 H77 M103 194 H106 V230 H103"/>
  <text class="fig-note" x="83" y="208" text-anchor="middle">0</text>
  <text class="fig-note" x="97" y="208" text-anchor="middle">1</text>
  <text class="fig-note" x="83" y="224" text-anchor="middle">3</text>
  <text class="fig-note" x="97" y="224" text-anchor="middle">1</text>
  <text class="fig-note" x="118" y="220" text-anchor="middle">=</text>
  <rect class="kinds-new" x="124" y="190" width="44" height="44" rx="4" pointer-events="none"/>
  <path class="kinds-br" d="M133 194 H130 V230 H133 M159 194 H162 V230 H159"/>
  <text class="fig-text" x="139" y="208" text-anchor="middle">1</text>
  <text class="fig-text" x="153" y="208" text-anchor="middle">3</text>
  <text class="fig-text" x="139" y="224" text-anchor="middle">3</text>
  <text class="fig-text" x="153" y="224" text-anchor="middle">2</text>
  <text class="fig-note" x="180" y="220" text-anchor="middle">3</text>
  <path class="kinds-br" d="M195 194 H192 V230 H195 M221 194 H224 V230 H221"/>
  <text class="fig-note" x="201" y="208" text-anchor="middle">1</text>
  <text class="fig-note" x="215" y="208" text-anchor="middle">2</text>
  <text class="fig-note" x="201" y="224" text-anchor="middle">0</text>
  <text class="fig-note" x="215" y="224" text-anchor="middle">1</text>
  <text class="fig-note" x="236" y="220" text-anchor="middle">=</text>
  <rect class="kinds-new" x="242" y="190" width="44" height="44" rx="4" pointer-events="none"/>
  <path class="kinds-br" d="M251 194 H248 V230 H251 M277 194 H280 V230 H277"/>
  <text class="fig-text" x="257" y="208" text-anchor="middle">3</text>
  <text class="fig-text" x="271" y="208" text-anchor="middle">6</text>
  <text class="fig-text" x="257" y="224" text-anchor="middle">0</text>
  <text class="fig-text" x="271" y="224" text-anchor="middle">3</text>
</svg>
```

```html figure=degree
<svg viewBox="0 0 300 150" role="img" aria-label="Two candidate collections. Degree exactly 2: x squared plus x, added to minus x squared plus 1, gives x plus 1, of degree 1, outside; 0 times x squared plus x gives 0, outside. Degree at most 2: the same two results are inside.">
  <style>.degree-out { fill: var(--surface); stroke: var(--accent); } .degree-in { fill: none; stroke: var(--muted); }</style>
  <text class="fig-text" x="8" y="18">degree exactly 2</text>
  <text class="fig-note" x="8" y="42">(x² + x) + (−x² + 1) = x + 1</text>
  <rect class="degree-out" x="218" y="29" width="74" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="255" y="42" text-anchor="middle">outside</text>
  <text class="fig-note" x="8" y="64">0 · (x² + x) = 0</text>
  <rect class="degree-out" x="218" y="51" width="74" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="255" y="64" text-anchor="middle">outside</text>
  <path class="fig-line" d="M8 80 H292"/>
  <text class="fig-text" x="8" y="100">degree at most 2</text>
  <text class="fig-note" x="8" y="124">(x² + x) + (−x² + 1) = x + 1</text>
  <rect class="degree-in" x="218" y="111" width="74" height="18" rx="4" pointer-events="none"/>
  <text class="fig-note" x="255" y="124" text-anchor="middle">inside</text>
  <text class="fig-note" x="8" y="146">0 · (x² + x) = 0</text>
  <rect class="degree-in" x="218" y="133" width="74" height="16" rx="4" pointer-events="none"/>
  <text class="fig-note" x="255" y="146" text-anchor="middle">inside</text>
</svg>
```

```html figure=table
<svg viewBox="0 0 300 176" role="img" aria-label="A data set with three rows and the columns bedrooms, toilets and cost. The bedrooms column, 2, 3, 4, is highlighted and drawn below as a column vector, then by the transpose as the row 2 3 4, and as the 3-tuple (2, 3, 4).">
  <style>.table-col { fill: var(--surface); stroke: var(--accent); } .table-br { fill: none; stroke: var(--fg); }</style>
  <defs><marker id="table-h" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="table-col" x="10" y="6" width="60" height="80" rx="4" pointer-events="none"/>
  <text class="fig-text" x="40" y="20" text-anchor="middle">bedrooms</text>
  <text class="fig-note" x="110" y="20" text-anchor="middle">toilets</text>
  <text class="fig-note" x="170" y="20" text-anchor="middle">cost</text>
  <path class="fig-line" d="M8 28 H196"/>
  <text class="fig-text" x="40" y="44" text-anchor="middle">2</text>
  <text class="fig-note" x="110" y="44" text-anchor="middle">1</text>
  <text class="fig-note" x="170" y="44" text-anchor="middle">48</text>
  <text class="fig-text" x="40" y="62" text-anchor="middle">3</text>
  <text class="fig-note" x="110" y="62" text-anchor="middle">2</text>
  <text class="fig-note" x="170" y="62" text-anchor="middle">85</text>
  <text class="fig-text" x="40" y="80" text-anchor="middle">4</text>
  <text class="fig-note" x="110" y="80" text-anchor="middle">3</text>
  <text class="fig-note" x="170" y="80" text-anchor="middle">92</text>
  <path class="fig-line" d="M40 88 V98" marker-end="url(#table-h)"/>
  <path class="table-br" d="M34 102 H30 V150 H34 M46 102 H50 V150 H46"/>
  <text class="fig-text" x="40" y="116" text-anchor="middle">2</text>
  <text class="fig-text" x="40" y="132" text-anchor="middle">3</text>
  <text class="fig-text" x="40" y="148" text-anchor="middle">4</text>
  <path class="fig-line" d="M56 128 H104" marker-end="url(#table-h)"/>
  <text class="fig-note" x="80" y="121" text-anchor="middle">T</text>
  <path class="table-br" d="M118 116 H114 V134 H118 M162 116 H166 V134 H162"/>
  <text class="fig-text" x="126" y="130" text-anchor="middle">2</text>
  <text class="fig-text" x="140" y="130" text-anchor="middle">3</text>
  <text class="fig-text" x="154" y="130" text-anchor="middle">4</text>
  <text class="fig-note" x="192" y="130" text-anchor="middle">=</text>
  <text class="fig-text" x="250" y="130" text-anchor="middle">(2, 3, 4)</text>
  <text class="fig-note" x="40" y="168" text-anchor="middle">column</text>
  <text class="fig-note" x="140" y="168" text-anchor="middle">row</text>
  <text class="fig-note" x="250" y="168" text-anchor="middle">3-tuple</text>
</svg>
```
