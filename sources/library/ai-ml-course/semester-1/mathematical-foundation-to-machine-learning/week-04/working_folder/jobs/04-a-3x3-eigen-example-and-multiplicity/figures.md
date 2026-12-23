## Figures

```html figure=simp
<svg viewBox="0 0 300 300" role="img" aria-label="Three panels. Panel 1: the determinant of A minus lambda I, rows 5 minus lambda, 4, 2; 4, 5 minus lambda, 2; 2, 2, 2 minus lambda. Panel 2: row 1 minus row 2 gives the new row 1 minus lambda, lambda minus 1, 0. Panel 3: column 1 added to column 2 gives column 2 as 0, 9 minus lambda, 4, so the first row is 1 minus lambda, 0, 0.">
  <defs><path id="simp-lam" d="M1 -8.5 Q2.6 -8.6 3.4 -6 L5.8 0 M3.7 -4.9 L0.8 0"/></defs>
  <style> .simp-lamt { fill: none; stroke: var(--fg); stroke-width: 1.1; } .simp-lamn { fill: none; stroke: var(--muted); stroke-width: 1.1; } .simp-box { fill: var(--surface); stroke: var(--accent); } .simp-bar { fill: none; stroke: var(--fg); }</style>
  <text class="fig-note" x="8" y="20">|A −  I|</text>
  <use href="#simp-lam" class="simp-lamn" x="41.0" y="20"/>
  <path class="simp-bar" d="M74 32 V90 M258 32 V90"/>
  <text class="fig-note" x="110" y="46" text-anchor="middle">5 −  </text>
  <use href="#simp-lam" class="simp-lamn" x="119.9" y="46"/>
  <text class="fig-note" x="166" y="46" text-anchor="middle">4</text>
  <text class="fig-note" x="222" y="46" text-anchor="middle">2</text>
  <text class="fig-note" x="110" y="64" text-anchor="middle">4</text>
  <text class="fig-note" x="166" y="64" text-anchor="middle">5 −  </text>
  <use href="#simp-lam" class="simp-lamn" x="175.9" y="64"/>
  <text class="fig-note" x="222" y="64" text-anchor="middle">2</text>
  <text class="fig-note" x="110" y="82" text-anchor="middle">2</text>
  <text class="fig-note" x="166" y="82" text-anchor="middle">2</text>
  <text class="fig-note" x="222" y="82" text-anchor="middle">2 −  </text>
  <use href="#simp-lam" class="simp-lamn" x="231.9" y="82"/>
  <text class="fig-note" x="266" y="65">= 0</text>
  <path class="fig-line" d="M8 102 H292"/>
  <text class="fig-text" x="8" y="120">1  R<tspan dy="3">1</tspan><tspan dy="-3"> − R</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <rect class="simp-box" x="80" y="132" width="172" height="20" rx="4" pointer-events="none"/>
  <path class="simp-bar" d="M74 132 V190 M258 132 V190"/>
  <text class="fig-text" x="110" y="146" text-anchor="middle">1 −  </text>
  <use href="#simp-lam" class="simp-lamt" x="119.9" y="146"/>
  <text class="fig-text" x="166" y="146" text-anchor="middle">  − 1</text>
  <use href="#simp-lam" class="simp-lamt" x="149.5" y="146"/>
  <text class="fig-text" x="222" y="146" text-anchor="middle">0</text>
  <text class="fig-note" x="110" y="164" text-anchor="middle">4</text>
  <text class="fig-note" x="166" y="164" text-anchor="middle">5 −  </text>
  <use href="#simp-lam" class="simp-lamn" x="175.9" y="164"/>
  <text class="fig-note" x="222" y="164" text-anchor="middle">2</text>
  <text class="fig-note" x="110" y="182" text-anchor="middle">2</text>
  <text class="fig-note" x="166" y="182" text-anchor="middle">2</text>
  <text class="fig-note" x="222" y="182" text-anchor="middle">2 −  </text>
  <use href="#simp-lam" class="simp-lamn" x="231.9" y="182"/>
  <text class="fig-note" x="266" y="165">= 0</text>
  <path class="fig-line" d="M8 202 H292"/>
  <text class="fig-text" x="8" y="220">2  C<tspan dy="3">2</tspan><tspan dy="-3"> + C</tspan><tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <rect class="simp-box" x="140" y="232" width="52" height="58" rx="4" pointer-events="none"/>
  <path class="simp-bar" d="M74 232 V290 M258 232 V290"/>
  <text class="fig-note" x="110" y="246" text-anchor="middle">1 −  </text>
  <use href="#simp-lam" class="simp-lamn" x="119.9" y="246"/>
  <text class="fig-text" x="166" y="246" text-anchor="middle">0</text>
  <text class="fig-note" x="222" y="246" text-anchor="middle">0</text>
  <text class="fig-note" x="110" y="264" text-anchor="middle">4</text>
  <text class="fig-text" x="166" y="264" text-anchor="middle">9 −  </text>
  <use href="#simp-lam" class="simp-lamt" x="175.9" y="264"/>
  <text class="fig-note" x="222" y="264" text-anchor="middle">2</text>
  <text class="fig-note" x="110" y="282" text-anchor="middle">2</text>
  <text class="fig-text" x="166" y="282" text-anchor="middle">4</text>
  <text class="fig-note" x="222" y="282" text-anchor="middle">2 −  </text>
  <use href="#simp-lam" class="simp-lamn" x="231.9" y="282"/>
  <text class="fig-note" x="266" y="265">= 0</text>
</svg>
```

```html figure=expand
<svg viewBox="0 0 300 196" role="img" aria-label="The simplified determinant with first row 1 minus lambda, 0, 0. The entry 1 minus lambda is boxed, and the 2 by 2 block 9 minus lambda, 2; 4, 2 minus lambda left after striking out its row and column is boxed as its minor. The expansion is 1 minus lambda times the minor, plus 0 times a minor, plus 0 times a minor; the last two terms are 0.">
  <defs><path id="expand-lam" d="M1 -8.5 Q2.6 -8.6 3.4 -6 L5.8 0 M3.7 -4.9 L0.8 0"/></defs>
  <style> .expand-lamt { fill: none; stroke: var(--fg); stroke-width: 1.1; } .expand-lamn { fill: none; stroke: var(--muted); stroke-width: 1.1; } .expand-box { fill: var(--surface); stroke: var(--accent); } .expand-minor { fill: none; stroke: var(--accent); stroke-dasharray: 4 3; } .expand-bar { fill: none; stroke: var(--fg); }</style>
  <text class="fig-note" x="8" y="16">expand along row 1</text>
  <rect class="expand-box" x="44" y="26" width="52" height="20" rx="4" pointer-events="none"/>
  <rect class="expand-minor" x="100" y="48" width="108" height="40" rx="4" pointer-events="none"/>
  <path class="expand-bar" d="M36 26 V88 M216 26 V88"/>
  <text class="fig-text" x="70" y="40" text-anchor="middle">1 −  </text>
  <use href="#expand-lam" class="expand-lamt" x="79.9" y="40"/>
  <text class="fig-note" x="126" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="182" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="70" y="60" text-anchor="middle">4</text>
  <text class="fig-text" x="126" y="60" text-anchor="middle">9 −  </text>
  <use href="#expand-lam" class="expand-lamt" x="135.9" y="60"/>
  <text class="fig-text" x="182" y="60" text-anchor="middle">2</text>
  <text class="fig-note" x="70" y="80" text-anchor="middle">2</text>
  <text class="fig-text" x="126" y="80" text-anchor="middle">4</text>
  <text class="fig-text" x="182" y="80" text-anchor="middle">2 −  </text>
  <use href="#expand-lam" class="expand-lamt" x="191.9" y="80"/>
  <text class="fig-note" x="222" y="72">its minor</text>
  <text class="fig-note" x="222" y="40">entry</text>
  <path class="fig-line" d="M8 102 H292"/>
  <text class="fig-note" x="8" y="122">term 1, kept</text>
  <text class="fig-text" x="8" y="142">(1 −  ) × [(9 −  )(2 −  ) − 8]</text>
  <use href="#expand-lam" class="expand-lamt" x="41.0" y="142"/>
  <use href="#expand-lam" class="expand-lamt" x="113.6" y="142"/>
  <use href="#expand-lam" class="expand-lamt" x="159.8" y="142"/>
  <text class="fig-note" x="8" y="166">term 2:  0 × (its minor) = 0</text>
  <text class="fig-note" x="8" y="186">term 3:  0 × (its minor) = 0</text>
</svg>
```

```html figure=ten
<svg viewBox="0 0 300 338" role="img" aria-label="Row reduction of A minus 10 I in five panels. Start: rows minus 5, 4, 2; 4, minus 5, 2; 2, 2, minus 8. Step 1, R1 plus 3 R3, gives row 1 as 1, 10, minus 22. Step 2, R2 minus 4 R1 and R3 minus 2 R1, give 0, minus 45, 90 and 0, minus 18, 36. Step 3 divides them by minus 45 and minus 18, giving 0, 1, minus 2 twice. Step 4, R3 minus R2, gives a zero row, so x3 is free.">
  <style>.ten-box { fill: var(--surface); stroke: var(--accent); } .ten-bar { fill: none; stroke: var(--fg); }</style>
  <path class="ten-bar" d="M30 10 h-4 v56 h4 M142 10 h4 v56 h-4"/>
  <text class="fig-note" x="52" y="25" text-anchor="middle">−5</text>
  <text class="fig-note" x="86" y="25" text-anchor="middle">4</text>
  <text class="fig-note" x="120" y="25" text-anchor="middle">2</text>
  <text class="fig-note" x="52" y="43" text-anchor="middle">4</text>
  <text class="fig-note" x="86" y="43" text-anchor="middle">−5</text>
  <text class="fig-note" x="120" y="43" text-anchor="middle">2</text>
  <text class="fig-note" x="52" y="61" text-anchor="middle">2</text>
  <text class="fig-note" x="86" y="61" text-anchor="middle">2</text>
  <text class="fig-note" x="120" y="61" text-anchor="middle">−8</text>
  <text class="fig-note" x="160" y="25">A − 10I</text>
  <path class="fig-line" d="M8 70 H292"/>
  <rect class="ten-box" x="32" y="78" width="108" height="18" rx="4" pointer-events="none"/>
  <path class="ten-bar" d="M30 76 h-4 v56 h4 M142 76 h4 v56 h-4"/>
  <text class="fig-text" x="52" y="91" text-anchor="middle">1</text>
  <text class="fig-text" x="86" y="91" text-anchor="middle">10</text>
  <text class="fig-text" x="120" y="91" text-anchor="middle">−22</text>
  <text class="fig-note" x="52" y="109" text-anchor="middle">4</text>
  <text class="fig-note" x="86" y="109" text-anchor="middle">−5</text>
  <text class="fig-note" x="120" y="109" text-anchor="middle">2</text>
  <text class="fig-note" x="52" y="127" text-anchor="middle">2</text>
  <text class="fig-note" x="86" y="127" text-anchor="middle">2</text>
  <text class="fig-note" x="120" y="127" text-anchor="middle">−8</text>
  <text class="fig-text" x="160" y="91">1  R<tspan dy="3">1</tspan><tspan dy="-3"> + 3R</tspan><tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="160" y="109">−5 + 6 = 1</text>
  <path class="fig-line" d="M8 136 H292"/>
  <rect class="ten-box" x="32" y="162" width="108" height="18" rx="4" pointer-events="none"/>
  <rect class="ten-box" x="32" y="180" width="108" height="18" rx="4" pointer-events="none"/>
  <path class="ten-bar" d="M30 142 h-4 v56 h4 M142 142 h4 v56 h-4"/>
  <text class="fig-note" x="52" y="157" text-anchor="middle">1</text>
  <text class="fig-note" x="86" y="157" text-anchor="middle">10</text>
  <text class="fig-note" x="120" y="157" text-anchor="middle">−22</text>
  <text class="fig-text" x="52" y="175" text-anchor="middle">0</text>
  <text class="fig-text" x="86" y="175" text-anchor="middle">−45</text>
  <text class="fig-text" x="120" y="175" text-anchor="middle">90</text>
  <text class="fig-text" x="52" y="193" text-anchor="middle">0</text>
  <text class="fig-text" x="86" y="193" text-anchor="middle">−18</text>
  <text class="fig-text" x="120" y="193" text-anchor="middle">36</text>
  <text class="fig-text" x="160" y="157">2  R<tspan dy="3">2</tspan><tspan dy="-3"> − 4R</tspan><tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="177" y="175">R<tspan dy="3">3</tspan><tspan dy="-3"> − 2R</tspan><tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <path class="fig-line" d="M8 202 H292"/>
  <rect class="ten-box" x="32" y="228" width="108" height="18" rx="4" pointer-events="none"/>
  <rect class="ten-box" x="32" y="246" width="108" height="18" rx="4" pointer-events="none"/>
  <path class="ten-bar" d="M30 208 h-4 v56 h4 M142 208 h4 v56 h-4"/>
  <text class="fig-note" x="52" y="223" text-anchor="middle">1</text>
  <text class="fig-note" x="86" y="223" text-anchor="middle">10</text>
  <text class="fig-note" x="120" y="223" text-anchor="middle">−22</text>
  <text class="fig-text" x="52" y="241" text-anchor="middle">0</text>
  <text class="fig-text" x="86" y="241" text-anchor="middle">1</text>
  <text class="fig-text" x="120" y="241" text-anchor="middle">−2</text>
  <text class="fig-text" x="52" y="259" text-anchor="middle">0</text>
  <text class="fig-text" x="86" y="259" text-anchor="middle">1</text>
  <text class="fig-text" x="120" y="259" text-anchor="middle">−2</text>
  <text class="fig-text" x="160" y="223">3  divide R<tspan dy="3">2</tspan><tspan dy="-3"> by −45</tspan></text>
  <text class="fig-text" x="177" y="241">and R<tspan dy="3">3</tspan><tspan dy="-3"> by −18</tspan></text>
  <path class="fig-line" d="M8 268 H292"/>
  <rect class="ten-box" x="32" y="312" width="108" height="18" rx="4" pointer-events="none"/>
  <path class="ten-bar" d="M30 274 h-4 v56 h4 M142 274 h4 v56 h-4"/>
  <text class="fig-note" x="52" y="289" text-anchor="middle">1</text>
  <text class="fig-note" x="86" y="289" text-anchor="middle">10</text>
  <text class="fig-note" x="120" y="289" text-anchor="middle">−22</text>
  <text class="fig-note" x="52" y="307" text-anchor="middle">0</text>
  <text class="fig-note" x="86" y="307" text-anchor="middle">1</text>
  <text class="fig-note" x="120" y="307" text-anchor="middle">−2</text>
  <text class="fig-text" x="52" y="325" text-anchor="middle">0</text>
  <text class="fig-text" x="86" y="325" text-anchor="middle">0</text>
  <text class="fig-text" x="120" y="325" text-anchor="middle">0</text>
  <text class="fig-text" x="160" y="289">4  R<tspan dy="3">3</tspan><tspan dy="-3"> − R</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="160" y="307">zero row: x<tspan dy="3">3</tspan><tspan dy="-3"> free</tspan></text>
</svg>
```

```html figure=one
<svg viewBox="0 0 300 324" role="img" aria-label="Row reduction of A minus I. Start: rows 4, 4, 2; 4, 4, 2; 2, 2, 1. Step 1, R2 minus R1 and 2 R3 minus R1, leaves 4, 4, 2 and two zero rows. Step 2 divides by 2: 2 x1 plus 2 x2 plus x3 equals 0. Step 3 sets x2 to c1 and x3 to c2, giving x1 equals minus c1 minus half c2. Step 4 is left to the reader: split the solution into a c1 part and a c2 part.">
  <style>.one-box { fill: var(--surface); stroke: var(--accent); } .one-bar { fill: none; stroke: var(--fg); } .one-todo { fill: none; stroke: var(--accent); stroke-dasharray: 4 3; }</style>
  <path class="one-bar" d="M30 10 h-4 v56 h4 M142 10 h4 v56 h-4"/>
  <text class="fig-note" x="52" y="25" text-anchor="middle">4</text>
  <text class="fig-note" x="86" y="25" text-anchor="middle">4</text>
  <text class="fig-note" x="120" y="25" text-anchor="middle">2</text>
  <text class="fig-note" x="52" y="43" text-anchor="middle">4</text>
  <text class="fig-note" x="86" y="43" text-anchor="middle">4</text>
  <text class="fig-note" x="120" y="43" text-anchor="middle">2</text>
  <text class="fig-note" x="52" y="61" text-anchor="middle">2</text>
  <text class="fig-note" x="86" y="61" text-anchor="middle">2</text>
  <text class="fig-note" x="120" y="61" text-anchor="middle">1</text>
  <text class="fig-note" x="160" y="25">A − I</text>
  <path class="fig-line" d="M8 70 H292"/>
  <rect class="one-box" x="32" y="96" width="108" height="18" rx="4" pointer-events="none"/>
  <rect class="one-box" x="32" y="114" width="108" height="18" rx="4" pointer-events="none"/>
  <path class="one-bar" d="M30 76 h-4 v56 h4 M142 76 h4 v56 h-4"/>
  <text class="fig-note" x="52" y="91" text-anchor="middle">4</text>
  <text class="fig-note" x="86" y="91" text-anchor="middle">4</text>
  <text class="fig-note" x="120" y="91" text-anchor="middle">2</text>
  <text class="fig-text" x="52" y="109" text-anchor="middle">0</text>
  <text class="fig-text" x="86" y="109" text-anchor="middle">0</text>
  <text class="fig-text" x="120" y="109" text-anchor="middle">0</text>
  <text class="fig-text" x="52" y="127" text-anchor="middle">0</text>
  <text class="fig-text" x="86" y="127" text-anchor="middle">0</text>
  <text class="fig-text" x="120" y="127" text-anchor="middle">0</text>
  <text class="fig-text" x="160" y="91">1  R<tspan dy="3">2</tspan><tspan dy="-3"> − R</tspan><tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="177" y="109">2R<tspan dy="3">3</tspan><tspan dy="-3"> − R</tspan><tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="160" y="127">one row left</text>
  <path class="fig-line" d="M8 136 H292"/>
  <text class="fig-text" x="8" y="154">2  R<tspan dy="3">1</tspan><tspan dy="-3"> / 2</tspan></text>
  <text class="fig-text" x="28" y="172">2x<tspan dy="3">1</tspan><tspan dy="-3"> + 2x</tspan><tspan dy="3">2</tspan><tspan dy="-3"> + x</tspan><tspan dy="3">3</tspan><tspan dy="-3"> = 0</tspan></text>
  <path class="fig-line" d="M8 192 H292"/>
  <text class="fig-text" x="8" y="210">3  free x<tspan dy="3">2</tspan><tspan dy="-3">, x</tspan><tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="28" y="228">x<tspan dy="3">2</tspan><tspan dy="-3"> = c</tspan><tspan dy="3">1</tspan><tspan dy="-3">,  x</tspan><tspan dy="3">3</tspan><tspan dy="-3"> = c</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="28" y="243">x<tspan dy="3">1</tspan><tspan dy="-3"> = −c</tspan><tspan dy="3">1</tspan><tspan dy="-3"> − c</tspan><tspan dy="3">2</tspan><tspan dy="-3">/2</tspan></text>
  <path class="fig-line" d="M8 248 H292"/>
  <text class="fig-text" x="8" y="266">4  your turn</text>
  <rect class="one-todo" x="20" y="272" width="200" height="44" rx="4" pointer-events="none"/>
  <text class="fig-note" x="28" y="286">split into a c<tspan dy="3">1</tspan><tspan dy="-3"> part</tspan></text>
  <text class="fig-note" x="28" y="307">and a c<tspan dy="3">2</tspan><tspan dy="-3"> part</tspan></text>
</svg>
```

```html figure=spaces
<svg viewBox="0 0 300 198" role="img" aria-label="Two views of the eigenspaces of A. Left: the plane E1 seen edge on, as a horizontal line, and the line E10 through (2, 2, 1) crossing it at a right angle. Right: a tilted view of E1 as a flat patch holding the eigenvectors (1, minus 1, 0) and (1, 0, minus 2), with E10 passing through it; the part of E10 behind the plane is dashed.">
  <style>.spaces-plane { fill: none; stroke: var(--muted); stroke-width: 3; } .spaces-patch { fill: var(--muted); fill-opacity: 0.12; stroke: var(--muted); } .spaces-line { fill: none; stroke: var(--accent); stroke-width: 1.5; } .spaces-hid { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .spaces-vec { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <defs><marker id="spaces-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="spaces-plane" d="M16 96 H134"/>
  <path class="spaces-line" d="M75 24 V168"/>
  <path class="spaces-vec" d="M75 96 V37" marker-end="url(#spaces-arrow)"/>
  <path class="fig-line" d="M83 96 V88 H75"/>
  <text class="fig-text" x="81" y="30">E<tspan dy="3">10</tspan></text>
  <text class="fig-note" x="69" y="46" text-anchor="end">(2, 2, 1)</text>
  <text class="fig-text" x="16" y="114">E<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="75" y="190" text-anchor="middle">E1 seen edge on</text>
  <path class="spaces-patch" d="M290.1 115.6 L246.8 68 L153.9 88.4 L197.2 136 z"/>
  <path class="spaces-line" d="M222 100 V24"/>
  <path class="spaces-hid" d="M222 100 V172.8"/>
  <path class="spaces-vec" d="M222 100 V37" marker-end="url(#spaces-arrow)"/>
  <path class="spaces-vec" d="M222 100 L254 93" marker-end="url(#spaces-arrow)"/>
  <path class="spaces-vec" d="M222 100 L260.4 119.1" marker-end="url(#spaces-arrow)"/>
  <text class="fig-text" x="228" y="22">E<tspan dy="3">10</tspan></text>
  <text class="fig-note" x="216" y="44" text-anchor="end">(2, 2, 1)</text>
  <text class="fig-text" x="168" y="100">E<tspan dy="3">1</tspan></text>
  <path class="fig-line" d="M257 89 L263 64"/>
  <text class="fig-note" x="296" y="58" text-anchor="end">(1, −1, 0)</text>
  <path class="fig-line" d="M262 123 L266 140"/>
  <text class="fig-note" x="296" y="152" text-anchor="end">(1, 0, −2)</text>
  <text class="fig-note" x="222" y="190" text-anchor="middle">tilted view</text>
</svg>
```

```html figure=count
<svg viewBox="0 0 300 150" role="img" aria-label="Two echelon forms side by side. A minus 10 I: rows 1, 10, minus 22; 0, 1, minus 2; 0, 0, 0, with pivots in columns 1 and 2 and column 3 free: 3 minus 2 equals 1. A minus I: rows 4, 4, 2; 0, 0, 0; 0, 0, 0, with a pivot in column 1 and columns 2 and 3 free: 3 minus 1 equals 2.">
  <style>.count-piv { fill: var(--surface); stroke: var(--accent); } .count-free { fill: none; stroke: var(--muted); stroke-dasharray: 3 3; } .count-bar { fill: none; stroke: var(--fg); }</style>
  <text class="fig-note" x="74" y="18" text-anchor="middle">A − 10I</text>
  <rect class="count-piv" x="26" y="30" width="28" height="18" rx="4" pointer-events="none"/>
  <rect class="count-piv" x="60" y="50" width="28" height="18" rx="4" pointer-events="none"/>
  <rect class="count-free" x="93" y="28" width="30" height="62" rx="4" pointer-events="none"/>
  <path class="count-bar" d="M20 28 h-4 v62 h4 M128 28 h4 v62 h-4"/>
  <text class="fig-text" x="40" y="43" text-anchor="middle">1</text>
  <text class="fig-note" x="74" y="43" text-anchor="middle">10</text>
  <text class="fig-note" x="108" y="43" text-anchor="middle">−22</text>
  <text class="fig-note" x="40" y="63" text-anchor="middle">0</text>
  <text class="fig-text" x="74" y="63" text-anchor="middle">1</text>
  <text class="fig-note" x="108" y="63" text-anchor="middle">−2</text>
  <text class="fig-note" x="40" y="83" text-anchor="middle">0</text>
  <text class="fig-note" x="74" y="83" text-anchor="middle">0</text>
  <text class="fig-note" x="108" y="83" text-anchor="middle">0</text>
  <text class="fig-note" x="74" y="110" text-anchor="middle">boxed: pivot</text>
  <text class="fig-note" x="74" y="124" text-anchor="middle">dashed: free</text>
  <text class="fig-text" x="74" y="142" text-anchor="middle">3 − 2 = 1 free</text>
  <text class="fig-note" x="226" y="18" text-anchor="middle">A − I</text>
  <rect class="count-piv" x="178" y="30" width="28" height="18" rx="4" pointer-events="none"/>
  <rect class="count-free" x="211" y="28" width="30" height="62" rx="4" pointer-events="none"/>
  <rect class="count-free" x="245" y="28" width="30" height="62" rx="4" pointer-events="none"/>
  <path class="count-bar" d="M172 28 h-4 v62 h4 M280 28 h4 v62 h-4"/>
  <text class="fig-text" x="192" y="43" text-anchor="middle">4</text>
  <text class="fig-note" x="226" y="43" text-anchor="middle">4</text>
  <text class="fig-note" x="260" y="43" text-anchor="middle">2</text>
  <text class="fig-note" x="192" y="63" text-anchor="middle">0</text>
  <text class="fig-note" x="226" y="63" text-anchor="middle">0</text>
  <text class="fig-note" x="260" y="63" text-anchor="middle">0</text>
  <text class="fig-note" x="192" y="83" text-anchor="middle">0</text>
  <text class="fig-note" x="226" y="83" text-anchor="middle">0</text>
  <text class="fig-note" x="260" y="83" text-anchor="middle">0</text>
  <text class="fig-note" x="226" y="110" text-anchor="middle">boxed: pivot</text>
  <text class="fig-note" x="226" y="124" text-anchor="middle">dashed: free</text>
  <text class="fig-text" x="226" y="142" text-anchor="middle">3 − 1 = 2 free</text>
</svg>
```

```html figure=shear
<svg viewBox="0 0 300 160" role="img" aria-label="Two panels. Left: N sends the unit square onto the segment from 0 to 1 on the x1 axis. Right: S sends the unit square to the parallelogram with corners (0, 0), (1, 0), (2, 1) and (1, 1). N sends the x1 axis itself to the origin, so the segment is where every other vector lands. In both, the x1 axis is the only line through the origin that the matrix maps into itself, and it holds the eigenvectors.">
  <style>.shear-sq { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; } .shear-flat { fill: none; stroke: var(--accent); stroke-width: 3; } .shear-par { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="24" y="20">N flattens it</text>
  <path class="fig-line" d="M16 112 H140 M24 120 V40"/>
  <path class="shear-sq" d="M24 112 H74 V62 H24 z"/>
  <path class="shear-flat" d="M24 112 H74"/>
  <text class="fig-note" x="80" y="58">square</text>
  <text class="fig-note" x="49" y="130" text-anchor="middle">image</text>
  <text class="fig-note" x="138" y="104" text-anchor="end">x<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="170" y="20">S slants it</text>
  <path class="fig-line" d="M162 112 H292 M170 120 V40"/>
  <path class="shear-par" d="M170 112 L220 112 L270 62 L220 62 z"/>
  <path class="shear-sq" d="M170 112 H220 V62 H170 z"/>
  <text class="fig-note" x="245" y="54" text-anchor="middle">image</text>
  <text class="fig-note" x="290" y="104" text-anchor="end">x<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="150" y="152" text-anchor="middle">eigenvectors: x1 axis</text>
</svg>
```
