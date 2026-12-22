## Figures

```html figure=arrow
<svg viewBox="0 0 300 130" role="img" aria-label="An arrow from a starting point up and to the right. A line with end ticks beside it is labelled length. An arc between the arrow and a dashed horizontal line is labelled direction.">
  <style>.arrow-v { fill: none; stroke: var(--accent); stroke-width: 2; } .arrow-dash { fill: none; stroke: var(--muted); stroke-width: 1; stroke-dasharray: 4 3; }</style>
  <defs><marker id="arrow-head" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="arrow-dash" d="M40 104 H140"/>
  <path class="arrow-v" d="M40 104 L184 32" marker-end="url(#arrow-head)"/>
  <circle class="arrow-v" cx="40" cy="104" r="2.5"/>
  <path class="fig-line" d="M35.5 95.1 L179.5 23.1 M32.8 89.7 L38.2 100.5 M176.8 17.7 L182.2 28.5"/>
  <text class="fig-text" x="104" y="50" text-anchor="end">length</text>
  <path class="fig-line" d="M76 104 A36 36 0 0 0 72.2 87.9"/>
  <text class="fig-text" x="84" y="122">direction</text>
  <text class="fig-note" x="200" y="84">a force,</text>
  <text class="fig-note" x="200" y="98">a velocity</text>
</svg>
```

```html figure=house
<svg viewBox="0 0 300 150" role="img" aria-label="A table of four houses with columns bedrooms, toilets, distance in kilometres, and cost in lakh rupees. Rows: 2, 1, 4.5, 48; 3, 2, 2.0, 85; 4, 3, 6.5, 92; 1, 1, 1.0, 30. The cost column is outlined and labelled one column, one vector.">
  <style>.house-pick { fill: var(--surface); stroke: var(--accent); }</style>
  <rect class="house-pick" x="232" y="6" width="60" height="114" rx="4" pointer-events="none"/>
  <text class="fig-note" x="44" y="20" text-anchor="middle">bedrooms</text>
  <text class="fig-note" x="114" y="20" text-anchor="middle">toilets</text>
  <text class="fig-note" x="186" y="20" text-anchor="middle">km away</text>
  <text class="fig-text" x="262" y="20" text-anchor="middle">cost</text>
  <path class="fig-line" d="M8 28 H226"/>
  <g data-item><text class="fig-note" x="44" y="46" text-anchor="middle">2</text><text class="fig-note" x="114" y="46" text-anchor="middle">1</text><text class="fig-note" x="186" y="46" text-anchor="middle">4.5</text><text class="fig-text" x="262" y="46" text-anchor="middle">48</text></g>
  <g data-item><text class="fig-note" x="44" y="66" text-anchor="middle">3</text><text class="fig-note" x="114" y="66" text-anchor="middle">2</text><text class="fig-note" x="186" y="66" text-anchor="middle">2.0</text><text class="fig-text" x="262" y="66" text-anchor="middle">85</text></g>
  <g data-item><text class="fig-note" x="44" y="86" text-anchor="middle">4</text><text class="fig-note" x="114" y="86" text-anchor="middle">3</text><text class="fig-note" x="186" y="86" text-anchor="middle">6.5</text><text class="fig-text" x="262" y="86" text-anchor="middle">92</text></g>
  <g data-item><text class="fig-note" x="44" y="106" text-anchor="middle">1</text><text class="fig-note" x="114" y="106" text-anchor="middle">1</text><text class="fig-note" x="186" y="106" text-anchor="middle">1.0</text><text class="fig-text" x="262" y="106" text-anchor="middle">30</text></g>
  <text class="fig-note" x="292" y="138" text-anchor="end">cost in lakh: one vector</text>
</svg>
```

```html figure=cols
<svg viewBox="0 0 300 246" role="img" aria-label="Two steps. Step 1: the cost column 48, 85, 92, 30 plus the fees column 2, 3, 3, 1 equals 50, 88, 95, 31. Step 2: 1.1 times the cost column equals 52.8, 93.5, 101.2, 33. Both results are again columns of four numbers.">
  <style>.cols-new { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-text" x="8" y="16">1  add two</text>
  <rect class="cols-new" x="128" y="27" width="36" height="68" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M28 29 H22 V93 H28 M44 29 H50 V93 H44"/>
  <text class="fig-note" x="36" y="40" text-anchor="middle">48</text>
  <text class="fig-note" x="36" y="56" text-anchor="middle">85</text>
  <text class="fig-note" x="36" y="72" text-anchor="middle">92</text>
  <text class="fig-note" x="36" y="88" text-anchor="middle">30</text>
  <text class="fig-text" x="62" y="64" text-anchor="middle">+</text>
  <path class="fig-line" d="M80 29 H74 V93 H80 M96 29 H102 V93 H96"/>
  <text class="fig-note" x="88" y="40" text-anchor="middle">2</text>
  <text class="fig-note" x="88" y="56" text-anchor="middle">3</text>
  <text class="fig-note" x="88" y="72" text-anchor="middle">3</text>
  <text class="fig-note" x="88" y="88" text-anchor="middle">1</text>
  <text class="fig-text" x="116" y="64" text-anchor="middle">=</text>
  <text class="fig-text" x="146" y="40" text-anchor="middle">50</text>
  <text class="fig-text" x="146" y="56" text-anchor="middle">88</text>
  <text class="fig-text" x="146" y="72" text-anchor="middle">95</text>
  <text class="fig-text" x="146" y="88" text-anchor="middle">31</text>
  <text class="fig-note" x="36" y="110" text-anchor="middle">cost</text>
  <text class="fig-note" x="88" y="110" text-anchor="middle">fees</text>
  <text class="fig-note" x="176" y="52">4 numbers again:</text>
  <text class="fig-note" x="176" y="66">same kind</text>
  <path class="fig-line" d="M8 124 H292"/>
  <text class="fig-text" x="8" y="142">2  scale one</text>
  <rect class="cols-new" x="114" y="153" width="52" height="68" rx="4" pointer-events="none"/>
  <text class="fig-text" x="8" y="190">1.1 ×</text>
  <path class="fig-line" d="M62 155 H56 V219 H62 M78 155 H84 V219 H78"/>
  <text class="fig-note" x="70" y="166" text-anchor="middle">48</text>
  <text class="fig-note" x="70" y="182" text-anchor="middle">85</text>
  <text class="fig-note" x="70" y="198" text-anchor="middle">92</text>
  <text class="fig-note" x="70" y="214" text-anchor="middle">30</text>
  <text class="fig-text" x="100" y="190" text-anchor="middle">=</text>
  <text class="fig-text" x="140" y="166" text-anchor="middle">52.8</text>
  <text class="fig-text" x="140" y="182" text-anchor="middle">93.5</text>
  <text class="fig-text" x="140" y="198" text-anchor="middle">101.2</text>
  <text class="fig-text" x="140" y="214" text-anchor="middle">33</text>
  <text class="fig-note" x="70" y="236" text-anchor="middle">cost</text>
  <text class="fig-note" x="176" y="178">4 numbers again:</text>
  <text class="fig-note" x="176" y="192">same kind</text>
</svg>
```

```html figure=nonex
<svg viewBox="0 0 300 160" role="img" aria-label="Two panels. Left, the set is the two axes: points (1, 0) and (0, 1) are on it, and their sum (1, 1), a ring, is on neither axis. Right, the set is the shaded quarter with no negative coordinate: the point (2, 1) is in it, and minus 1 times it, (−2, −1), a ring, is outside.">
  <style>.nonex-set { fill: none; stroke: var(--fg); stroke-width: 2.5; } .nonex-area { fill: var(--surface); stroke: var(--fg); stroke-width: 1.5; } .nonex-dot { fill: var(--fg); } .nonex-out { fill: var(--bg); stroke: var(--accent); stroke-width: 2; } .nonex-dash { fill: none; stroke: var(--muted); stroke-width: 1; stroke-dasharray: 4 3; }</style>
  <text class="fig-text" x="75" y="16" text-anchor="middle">the two axes</text>
  <path class="nonex-set" d="M15 80 H135 M75 30 V130"/>
  <path class="nonex-dash" d="M95 80 V60 M75 60 H95"/>
  <circle class="nonex-dot" cx="95" cy="80" r="3.5"/>
  <circle class="nonex-dot" cx="75" cy="60" r="3.5"/>
  <circle class="nonex-out" cx="95" cy="60" r="4.5"/>
  <text class="fig-note" x="101" y="56">(1, 1)</text>
  <text class="fig-note" x="75" y="148" text-anchor="middle">adding fails</text>
  <text class="fig-text" x="225" y="16" text-anchor="middle">first quadrant</text>
  <path class="fig-line" d="M165 80 H285 M225 30 V130"/>
  <rect class="nonex-area" x="225" y="30" width="60" height="50"/>
  <path class="nonex-dash" d="M265 60 L185 100"/>
  <circle class="nonex-dot" cx="265" cy="60" r="3.5"/>
  <circle class="nonex-out" cx="185" cy="100" r="4.5"/>
  <text class="fig-note" x="181" y="118">(−2, −1)</text>
  <text class="fig-note" x="225" y="148" text-anchor="middle">scaling fails</text>
</svg>
```

```html figure=poly
<svg viewBox="0 0 300 204" role="img" aria-label="Two steps. Step 1: minus x squared plus 3x plus 1, with coefficients minus 1, 3, 1, and 2x squared plus x minus 3, with coefficients 2, 1, minus 3, add column by column to 1, 4, minus 2: x squared plus 4x minus 2. Step 2: 2 times minus 1, 3, 1 gives minus 2, 6, 2: minus 2x squared plus 6x plus 2.">
  <style>.poly-new { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-text" x="8" y="16">1  add columns</text>
  <text class="fig-note" x="176" y="36" text-anchor="middle">x²</text>
  <text class="fig-note" x="220" y="36" text-anchor="middle">x</text>
  <text class="fig-note" x="264" y="36" text-anchor="middle">1</text>
  <text class="fig-note" x="8" y="56">−x² + 3x + 1</text>
  <text class="fig-note" x="176" y="56" text-anchor="middle">−1</text>
  <text class="fig-note" x="220" y="56" text-anchor="middle">3</text>
  <text class="fig-note" x="264" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="8" y="74">2x² + x − 3</text>
  <text class="fig-note" x="176" y="74" text-anchor="middle">2</text>
  <text class="fig-note" x="220" y="74" text-anchor="middle">1</text>
  <text class="fig-note" x="264" y="74" text-anchor="middle">−3</text>
  <rect class="poly-new" x="150" y="86" width="138" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="8" y="101">x² + 4x − 2</text>
  <text class="fig-text" x="176" y="101" text-anchor="middle">1</text>
  <text class="fig-text" x="220" y="101" text-anchor="middle">4</text>
  <text class="fig-text" x="264" y="101" text-anchor="middle">−2</text>
  <path class="fig-line" d="M8 120 H292"/>
  <text class="fig-text" x="8" y="138">2  scale by 2</text>
  <text class="fig-note" x="8" y="158">−x² + 3x + 1</text>
  <text class="fig-note" x="176" y="158" text-anchor="middle">−1</text>
  <text class="fig-note" x="220" y="158" text-anchor="middle">3</text>
  <text class="fig-note" x="264" y="158" text-anchor="middle">1</text>
  <rect class="poly-new" x="150" y="170" width="138" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="8" y="185">−2x² + 6x + 2</text>
  <text class="fig-text" x="176" y="185" text-anchor="middle">−2</text>
  <text class="fig-text" x="220" y="185" text-anchor="middle">6</text>
  <text class="fig-text" x="264" y="185" text-anchor="middle">2</text>
</svg>
```

```html figure=point
<svg viewBox="0 0 300 172" role="img" aria-label="Axes with origin O and the point P at (3, 2). An arrow 3 i hat runs along the x axis to 3, an arrow 2 j hat runs up from there to P, and the arrow O P runs straight from O to P. Beside the plot, the same thing three ways: the point P(3, 2), the position vector 3 i hat plus 2 j hat, and the column vector 3 over 2.">
  <style>.point-part { fill: none; stroke: var(--accent); stroke-width: 2; } .point-op { fill: none; stroke: var(--fg); stroke-width: 2; } .point-dot { fill: var(--fg); } .point-dash { fill: none; stroke: var(--muted); stroke-width: 1; stroke-dasharray: 4 3; }</style>
  <defs><marker id="point-head" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M40 128 H166 M40 128 V26"/>
  <path class="fig-line" d="M70 128 v3 M100 128 v3 M130 128 v3 M40 98 h-3 M40 68 h-3"/>
  <path class="point-dash" d="M40 68 H130"/>
  <path class="point-part" d="M40 128 H128" marker-end="url(#point-head)"/>
  <path class="point-part" d="M130 128 V70" marker-end="url(#point-head)"/>
  <path class="point-op" d="M40 128 L128.3 69.1" marker-end="url(#point-head)"/>
  <circle class="point-dot" cx="130" cy="68" r="3"/>
  <text class="fig-note" x="30" y="142">O</text>
  <text class="fig-text" x="136" y="64">P</text>
  <text class="fig-text" x="85" y="144" text-anchor="middle">3î</text>
  <text class="fig-text" x="136" y="102">2ĵ</text>
  <text class="fig-text" x="80" y="92" text-anchor="end">OP</text>
  <path class="fig-line" d="M67 81 H80"/>
  <text class="fig-note" x="188" y="40">point</text>
  <text class="fig-text" x="188" y="56">P(3, 2)</text>
  <text class="fig-note" x="188" y="80">position vector</text>
  <text class="fig-text" x="188" y="96">3î + 2ĵ</text>
  <text class="fig-note" x="188" y="120">column vector</text>
  <path class="fig-line" d="M200 129 H194 V161 H200 M216 129 H222 V161 H216"/>
  <text class="fig-text" x="208" y="141" text-anchor="middle">3</text>
  <text class="fig-text" x="208" y="157" text-anchor="middle">2</text>
</svg>
```
