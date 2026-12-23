## Figures

```html figure=sys
<svg viewBox="0 0 300 114" role="img" aria-label="The system x1 plus x2 plus x3 equals 3, x1 minus x2 plus 2 x3 equals 2, x2 plus x3 equals 2, beside its augmented matrix with rows 1 1 1 bar 3, 1 minus 1 2 bar 2, 0 1 1 bar 2. The columns are x1, x2, x3 and b. The first three columns are A, the last is b. The 0 at the start of row 3 is outlined: the third equation has no x1.">
  <style>.sys-zero { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="sys-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="8" y="20">equations</text>
  <text class="fig-text" x="32" y="44" text-anchor="end">x<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="42" y="44" text-anchor="middle">+</text>
  <text class="fig-text" x="70" y="44" text-anchor="end">x<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="80" y="44" text-anchor="middle">+</text>
  <text class="fig-text" x="110" y="44" text-anchor="end">x<tspan dy="3">3</tspan></text>
  <text class="fig-text" x="120" y="44" text-anchor="middle">=</text>
  <text class="fig-text" x="128" y="44">3</text>
  <text class="fig-text" x="32" y="60" text-anchor="end">x<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="42" y="60" text-anchor="middle">−</text>
  <text class="fig-text" x="70" y="60" text-anchor="end">x<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="80" y="60" text-anchor="middle">+</text>
  <text class="fig-text" x="110" y="60" text-anchor="end">2x<tspan dy="3">3</tspan></text>
  <text class="fig-text" x="120" y="60" text-anchor="middle">=</text>
  <text class="fig-text" x="128" y="60">2</text>
  <text class="fig-text" x="70" y="76" text-anchor="end">x<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="80" y="76" text-anchor="middle">+</text>
  <text class="fig-text" x="110" y="76" text-anchor="end">x<tspan dy="3">3</tspan></text>
  <text class="fig-text" x="120" y="76" text-anchor="middle">=</text>
  <text class="fig-text" x="128" y="76">2</text>
  <path class="fig-line" d="M144 56 H166" marker-end="url(#sys-arrow)"/>
  <text class="fig-note" x="192" y="20" text-anchor="middle">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="218" y="20" text-anchor="middle">x<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="244" y="20" text-anchor="middle">x<tspan dy="3">3</tspan></text>
  <text class="fig-note" x="270" y="20" text-anchor="middle">b</text>
  <rect class="sys-zero" x="183" y="61" width="18" height="18" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M184 29 H180 V81 H184 M278 29 H282 V81 H278"/>
  <path class="fig-line" d="M257 31 V79"/>
  <text class="fig-text" x="192" y="44" text-anchor="middle">1</text>
  <text class="fig-text" x="218" y="44" text-anchor="middle">1</text>
  <text class="fig-text" x="244" y="44" text-anchor="middle">1</text>
  <text class="fig-text" x="270" y="44" text-anchor="middle">3</text>
  <text class="fig-text" x="192" y="60" text-anchor="middle">1</text>
  <text class="fig-text" x="218" y="60" text-anchor="middle">−1</text>
  <text class="fig-text" x="244" y="60" text-anchor="middle">2</text>
  <text class="fig-text" x="270" y="60" text-anchor="middle">2</text>
  <text class="fig-text" x="192" y="76" text-anchor="middle">0</text>
  <text class="fig-text" x="218" y="76" text-anchor="middle">1</text>
  <text class="fig-text" x="244" y="76" text-anchor="middle">1</text>
  <text class="fig-text" x="270" y="76" text-anchor="middle">2</text>
  <path class="fig-line" d="M180 92 H256 M262 92 H278"/>
  <text class="fig-text" x="218" y="106" text-anchor="middle">A</text>
  <text class="fig-text" x="270" y="106" text-anchor="middle">b</text>
</svg>
```

```html figure=reduce
<svg viewBox="0 0 300 282" role="img" aria-label="Three panels. Start: A with rows 1 1 1, 1 minus 1 2, 0 1 1. Step 1, new R2 equals R2 minus R1: row 2 becomes 0 minus 2 1. Step 2, new R3 equals 2 R3 plus R2: row 3 becomes 0 0 3. The result is in echelon form with leading entries 1, minus 2 and 3.">
  <style>.reduce-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="16">the coefficient matrix A</text>
  <path class="fig-line" d="M36 26 H32 V78 H36 M104 26 H108 V78 H104"/>
  <text class="fig-text" x="44" y="41" text-anchor="middle">1</text>
  <text class="fig-text" x="70" y="41" text-anchor="middle">1</text>
  <text class="fig-text" x="96" y="41" text-anchor="middle">1</text>
  <text class="fig-text" x="44" y="57" text-anchor="middle">1</text>
  <text class="fig-text" x="70" y="57" text-anchor="middle">−1</text>
  <text class="fig-text" x="96" y="57" text-anchor="middle">2</text>
  <text class="fig-text" x="44" y="73" text-anchor="middle">0</text>
  <text class="fig-text" x="70" y="73" text-anchor="middle">1</text>
  <text class="fig-text" x="96" y="73" text-anchor="middle">1</text>
  <path class="fig-line" d="M8 86 H292"/>
  <text class="fig-note" x="8" y="104">1  new R<tspan dy="3">2</tspan><tspan dy="-3"> = </tspan>R<tspan dy="3">2</tspan><tspan dy="-3"> − </tspan>R<tspan dy="3">1</tspan><tspan dy="-3">: clears column 1</tspan></text>
  <rect class="reduce-box" x="26" y="133" width="88" height="16" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M36 114 H32 V166 H36 M104 114 H108 V166 H104"/>
  <text class="fig-note" x="44" y="129" text-anchor="middle">1</text>
  <text class="fig-note" x="70" y="129" text-anchor="middle">1</text>
  <text class="fig-note" x="96" y="129" text-anchor="middle">1</text>
  <text class="fig-text" x="44" y="145" text-anchor="middle">0</text>
  <text class="fig-text" x="70" y="145" text-anchor="middle">−2</text>
  <text class="fig-text" x="96" y="145" text-anchor="middle">1</text>
  <text class="fig-note" x="44" y="161" text-anchor="middle">0</text>
  <text class="fig-note" x="70" y="161" text-anchor="middle">1</text>
  <text class="fig-note" x="96" y="161" text-anchor="middle">1</text>
  <text class="fig-note" x="122" y="145">1−1, −1−1, 2−1</text>
  <path class="fig-line" d="M8 174 H292"/>
  <text class="fig-note" x="8" y="192">2  new R<tspan dy="3">3</tspan><tspan dy="-3"> = 2</tspan>R<tspan dy="3">3</tspan><tspan dy="-3"> + </tspan>R<tspan dy="3">2</tspan><tspan dy="-3">: clears column 2</tspan></text>
  <rect class="reduce-box" x="26" y="237" width="88" height="16" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M36 202 H32 V254 H36 M104 202 H108 V254 H104"/>
  <text class="fig-note" x="44" y="217" text-anchor="middle">1</text>
  <text class="fig-note" x="70" y="217" text-anchor="middle">1</text>
  <text class="fig-note" x="96" y="217" text-anchor="middle">1</text>
  <text class="fig-note" x="44" y="233" text-anchor="middle">0</text>
  <text class="fig-note" x="70" y="233" text-anchor="middle">−2</text>
  <text class="fig-note" x="96" y="233" text-anchor="middle">1</text>
  <text class="fig-text" x="44" y="249" text-anchor="middle">0</text>
  <text class="fig-text" x="70" y="249" text-anchor="middle">0</text>
  <text class="fig-text" x="96" y="249" text-anchor="middle">3</text>
  <text class="fig-note" x="122" y="249">0+0, 2−2, 2+1</text>
  <text class="fig-text" x="8" y="276">echelon form: leading 1, −2, 3</text>
</svg>
```

```html figure=aug
<svg viewBox="0 0 300 282" role="img" aria-label="Three panels. Start: the augmented matrix with rows 1 1 1 bar 3, 1 minus 1 2 bar 2, 0 1 1 bar 2. Step 1, new R2 equals R2 minus R1: row 2 becomes 0 minus 2 1 bar minus 1, since 2 minus 3 is minus 1. Step 2, new R3 equals 2 R3 plus R2: row 3 becomes 0 0 3 bar 3, since 2 times 2 plus minus 1 is 3. Both ranks are 3.">
  <style>.aug-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="16">the augmented matrix [A | b]</text>
  <path class="fig-line" d="M28 26 H24 V78 H28 M122 26 H126 V78 H122"/>
  <path class="fig-line" d="M101 28 V76"/>
  <text class="fig-text" x="36" y="41" text-anchor="middle">1</text>
  <text class="fig-text" x="62" y="41" text-anchor="middle">1</text>
  <text class="fig-text" x="88" y="41" text-anchor="middle">1</text>
  <text class="fig-text" x="114" y="41" text-anchor="middle">3</text>
  <text class="fig-text" x="36" y="57" text-anchor="middle">1</text>
  <text class="fig-text" x="62" y="57" text-anchor="middle">−1</text>
  <text class="fig-text" x="88" y="57" text-anchor="middle">2</text>
  <text class="fig-text" x="114" y="57" text-anchor="middle">2</text>
  <text class="fig-text" x="36" y="73" text-anchor="middle">0</text>
  <text class="fig-text" x="62" y="73" text-anchor="middle">1</text>
  <text class="fig-text" x="88" y="73" text-anchor="middle">1</text>
  <text class="fig-text" x="114" y="73" text-anchor="middle">2</text>
  <path class="fig-line" d="M8 86 H292"/>
  <text class="fig-note" x="8" y="104">1  new R<tspan dy="3">2</tspan><tspan dy="-3"> = </tspan>R<tspan dy="3">2</tspan><tspan dy="-3"> − </tspan>R<tspan dy="3">1</tspan></text>
  <rect class="aug-box" x="18" y="133" width="114" height="16" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M28 114 H24 V166 H28 M122 114 H126 V166 H122"/>
  <path class="fig-line" d="M101 116 V164"/>
  <text class="fig-note" x="36" y="129" text-anchor="middle">1</text>
  <text class="fig-note" x="62" y="129" text-anchor="middle">1</text>
  <text class="fig-note" x="88" y="129" text-anchor="middle">1</text>
  <text class="fig-note" x="114" y="129" text-anchor="middle">3</text>
  <text class="fig-text" x="36" y="145" text-anchor="middle">0</text>
  <text class="fig-text" x="62" y="145" text-anchor="middle">−2</text>
  <text class="fig-text" x="88" y="145" text-anchor="middle">1</text>
  <text class="fig-text" x="114" y="145" text-anchor="middle">−1</text>
  <text class="fig-note" x="36" y="161" text-anchor="middle">0</text>
  <text class="fig-note" x="62" y="161" text-anchor="middle">1</text>
  <text class="fig-note" x="88" y="161" text-anchor="middle">1</text>
  <text class="fig-note" x="114" y="161" text-anchor="middle">2</text>
  <text class="fig-note" x="140" y="145">b: 2 − 3 = −1</text>
  <path class="fig-line" d="M8 174 H292"/>
  <text class="fig-note" x="8" y="192">2  new R<tspan dy="3">3</tspan><tspan dy="-3"> = 2</tspan>R<tspan dy="3">3</tspan><tspan dy="-3"> + </tspan>R<tspan dy="3">2</tspan></text>
  <rect class="aug-box" x="18" y="237" width="114" height="16" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M28 202 H24 V254 H28 M122 202 H126 V254 H122"/>
  <path class="fig-line" d="M101 204 V252"/>
  <text class="fig-note" x="36" y="217" text-anchor="middle">1</text>
  <text class="fig-note" x="62" y="217" text-anchor="middle">1</text>
  <text class="fig-note" x="88" y="217" text-anchor="middle">1</text>
  <text class="fig-note" x="114" y="217" text-anchor="middle">3</text>
  <text class="fig-note" x="36" y="233" text-anchor="middle">0</text>
  <text class="fig-note" x="62" y="233" text-anchor="middle">−2</text>
  <text class="fig-note" x="88" y="233" text-anchor="middle">1</text>
  <text class="fig-note" x="114" y="233" text-anchor="middle">−1</text>
  <text class="fig-text" x="36" y="249" text-anchor="middle">0</text>
  <text class="fig-text" x="62" y="249" text-anchor="middle">0</text>
  <text class="fig-text" x="88" y="249" text-anchor="middle">3</text>
  <text class="fig-text" x="114" y="249" text-anchor="middle">3</text>
  <text class="fig-note" x="140" y="249">b: 2·2 + (−1) = 3</text>
  <text class="fig-text" x="8" y="276">rank A = 3,  rank A|b = 3</text>
</svg>
```

```html figure=rank
<svg viewBox="0 0 300 140" role="img" aria-label="Two matrices in echelon form. Left: rows 1 1 1, 0 minus 2 1, 0 0 3, with the pivots 1, minus 2 and 3 ringed: 3 non-zero rows, 3 pivots, rank 3. Right: rows 1 1 1, 0 minus 2 1, 0 0 0, with the zero row outlined by a dashed box and the pivots 1 and minus 2 ringed: 2 non-zero rows, 2 pivots, rank 2.">
  <style>.rank-piv { fill: none; stroke: var(--accent); stroke-width: 1.5; } .rank-zero { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; }</style>
  <text class="fig-note" x="66" y="16" text-anchor="middle">example</text>
  <text class="fig-note" x="222" y="16" text-anchor="middle">with a zero row</text>
  <rect class="rank-zero" x="186" y="61" width="72" height="16" rx="4" pointer-events="none"/>
  <circle class="rank-piv" cx="40" cy="37" r="8"/>
  <circle class="rank-piv" cx="66" cy="53" r="8"/>
  <circle class="rank-piv" cx="92" cy="69" r="8"/>
  <circle class="rank-piv" cx="196" cy="37" r="8"/>
  <circle class="rank-piv" cx="222" cy="53" r="8"/>
  <path class="fig-line" d="M32 26 H28 V78 H32 M100 26 H104 V78 H100"/>
  <text class="fig-text" x="40" y="41" text-anchor="middle">1</text>
  <text class="fig-text" x="66" y="41" text-anchor="middle">1</text>
  <text class="fig-text" x="92" y="41" text-anchor="middle">1</text>
  <text class="fig-text" x="40" y="57" text-anchor="middle">0</text>
  <text class="fig-text" x="66" y="57" text-anchor="middle">−2</text>
  <text class="fig-text" x="92" y="57" text-anchor="middle">1</text>
  <text class="fig-text" x="40" y="73" text-anchor="middle">0</text>
  <text class="fig-text" x="66" y="73" text-anchor="middle">0</text>
  <text class="fig-text" x="92" y="73" text-anchor="middle">3</text>
  <path class="fig-line" d="M188 26 H184 V78 H188 M256 26 H260 V78 H256"/>
  <text class="fig-text" x="196" y="41" text-anchor="middle">1</text>
  <text class="fig-text" x="222" y="41" text-anchor="middle">1</text>
  <text class="fig-text" x="248" y="41" text-anchor="middle">1</text>
  <text class="fig-text" x="196" y="57" text-anchor="middle">0</text>
  <text class="fig-text" x="222" y="57" text-anchor="middle">−2</text>
  <text class="fig-text" x="248" y="57" text-anchor="middle">1</text>
  <text class="fig-note" x="196" y="73" text-anchor="middle">0</text>
  <text class="fig-note" x="222" y="73" text-anchor="middle">0</text>
  <text class="fig-note" x="248" y="73" text-anchor="middle">0</text>
  <text class="fig-note" x="66" y="98" text-anchor="middle">3 non-zero rows</text>
  <text class="fig-note" x="66" y="114" text-anchor="middle">3 pivots</text>
  <text class="fig-text" x="66" y="132" text-anchor="middle">rank 3</text>
  <text class="fig-note" x="222" y="98" text-anchor="middle">2 non-zero rows</text>
  <text class="fig-note" x="222" y="114" text-anchor="middle">2 pivots</text>
  <text class="fig-text" x="222" y="132" text-anchor="middle">rank 2</text>
</svg>
```

```html figure=proc
<svg viewBox="0 0 300 226" role="img" aria-label="A decision diagram. First question: is rank A equal to rank of A augmented with b? If they differ, no solution, drawn as two parallel lines. If equal, second question: is rank A equal to n, the number of unknowns? If equal to n, one solution, drawn as two lines crossing at a ringed point. If less than n, infinitely many, drawn as two lines on top of each other.">
  <style>.proc-out { fill: var(--surface); stroke: var(--accent); } .proc-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .proc-b { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; } .proc-pt { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="proc-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" x="70" y="8" width="160" height="26" rx="4"/>
  <text class="fig-text" x="150" y="25" text-anchor="middle">rank A = rank A|b ?</text>
  <rect class="fig-box" x="160" y="66" width="132" height="26" rx="4"/>
  <text class="fig-text" x="226" y="83" text-anchor="middle">rank A = n ?</text>
  <path class="fig-line" d="M100 34 L56 122" marker-end="url(#proc-arrow)"/>
  <text class="fig-note" x="68" y="72" text-anchor="end">differ</text>
  <path class="fig-line" d="M190 34 L214 64" marker-end="url(#proc-arrow)"/>
  <text class="fig-note" x="210" y="48">equal</text>
  <path class="fig-line" d="M196 92 L156 122" marker-end="url(#proc-arrow)"/>
  <text class="fig-note" x="166" y="106" text-anchor="end">= n</text>
  <path class="fig-line" d="M246 92 L246 122" marker-end="url(#proc-arrow)"/>
  <text class="fig-note" x="252" y="110">&lt; n</text>
  <rect class="proc-out" x="8" y="124" width="92" height="94" rx="4" pointer-events="none"/>
  <text class="fig-text" x="54" y="141" text-anchor="middle">no solution</text>
  <path class="proc-a" d="M24 182 L84 210"/>
  <path class="proc-b" d="M24 166 L84 194"/>
  <rect class="proc-out" x="106" y="124" width="92" height="94" rx="4" pointer-events="none"/>
  <text class="fig-text" x="152" y="141" text-anchor="middle">one solution</text>
  <path class="proc-a" d="M122 174 L182 204"/>
  <path class="proc-b" d="M122 204 L182 174"/>
  <circle class="proc-pt" cx="152" cy="189" r="3.5"/>
  <rect class="proc-out" x="204" y="124" width="88" height="94" rx="4" pointer-events="none"/>
  <text class="fig-text" x="248" y="141" text-anchor="middle">infinitely</text>
  <text class="fig-text" x="248" y="155" text-anchor="middle">many</text>
  <path class="proc-a" d="M218 174 L278 204"/>
  <path class="proc-b" d="M218 174 L278 204"/>
</svg>
```

```html figure=why2d
<svg viewBox="0 0 300 156" role="img" aria-label="Three small plots on the same scale, each with two lines and below it the reduced augmented matrix. One point: x minus 2y equals 4 and x plus 2y equals 2 cross at (3, minus one half); the reduced second row is 0 4 bar minus 2; rank A 2, rank A augmented 2. No point: x plus 2y equals 4 and x plus 2y equals 6 are parallel; the second row is 0 0 bar 2; ranks 1 and 2. One line: x plus 2y equals 4 and 2x plus 4y equals 8 are the same line; the second row is 0 0 bar 0; ranks 1 and 1.">
  <style>.why2d-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .why2d-b { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; } .why2d-pt { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .why2d-box { fill: var(--surface); stroke: var(--accent); }</style>
  <rect class="fig-box" x="14" y="22" width="80" height="50" rx="4"/>
  <path class="why2d-a" d="M34.0 72.0 L94.0 42.0"/>
  <path class="why2d-b" d="M14.0 42.0 L74.0 72.0"/>
  <circle class="why2d-pt" cx="54.0" cy="62.0" r="3.5"/>
  <text class="fig-text" x="54" y="14" text-anchor="middle">one point</text>
  <rect class="why2d-box" x="14" y="99" width="80" height="16" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M24 80 H20 V116 H24 M84 80 H88 V116 H84"/>
  <path class="fig-line" d="M64 82 V114"/>
  <text class="fig-note" x="32" y="95" text-anchor="middle">1</text>
  <text class="fig-note" x="52" y="95" text-anchor="middle">−2</text>
  <text class="fig-note" x="76" y="95" text-anchor="middle">4</text>
  <text class="fig-text" x="32" y="111" text-anchor="middle">0</text>
  <text class="fig-text" x="52" y="111" text-anchor="middle">4</text>
  <text class="fig-text" x="76" y="111" text-anchor="middle">−2</text>
  <text class="fig-note" x="54" y="132" text-anchor="middle">rank A: 2</text>
  <text class="fig-note" x="54" y="148" text-anchor="middle">rank A|b: 2</text>
  <rect class="fig-box" x="110" y="22" width="80" height="50" rx="4"/>
  <path class="why2d-a" d="M110.0 32.0 L190.0 72.0"/>
  <path class="why2d-b" d="M110.0 22.0 L190.0 62.0"/>
  <text class="fig-text" x="150" y="14" text-anchor="middle">no point</text>
  <rect class="why2d-box" x="110" y="99" width="80" height="16" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M120 80 H116 V116 H120 M180 80 H184 V116 H180"/>
  <path class="fig-line" d="M160 82 V114"/>
  <text class="fig-note" x="128" y="95" text-anchor="middle">1</text>
  <text class="fig-note" x="148" y="95" text-anchor="middle">2</text>
  <text class="fig-note" x="172" y="95" text-anchor="middle">4</text>
  <text class="fig-text" x="128" y="111" text-anchor="middle">0</text>
  <text class="fig-text" x="148" y="111" text-anchor="middle">0</text>
  <text class="fig-text" x="172" y="111" text-anchor="middle">2</text>
  <text class="fig-note" x="150" y="132" text-anchor="middle">rank A: 1</text>
  <text class="fig-note" x="150" y="148" text-anchor="middle">rank A|b: 2</text>
  <rect class="fig-box" x="206" y="22" width="80" height="50" rx="4"/>
  <path class="why2d-a" d="M206.0 32.0 L286.0 72.0"/>
  <path class="why2d-b" d="M206.0 32.0 L286.0 72.0"/>
  <text class="fig-text" x="246" y="14" text-anchor="middle">one line</text>
  <rect class="why2d-box" x="206" y="99" width="80" height="16" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M216 80 H212 V116 H216 M276 80 H280 V116 H276"/>
  <path class="fig-line" d="M256 82 V114"/>
  <text class="fig-note" x="224" y="95" text-anchor="middle">1</text>
  <text class="fig-note" x="244" y="95" text-anchor="middle">2</text>
  <text class="fig-note" x="268" y="95" text-anchor="middle">4</text>
  <text class="fig-text" x="224" y="111" text-anchor="middle">0</text>
  <text class="fig-text" x="244" y="111" text-anchor="middle">0</text>
  <text class="fig-text" x="268" y="111" text-anchor="middle">0</text>
  <text class="fig-note" x="246" y="132" text-anchor="middle">rank A: 1</text>
  <text class="fig-note" x="246" y="148" text-anchor="middle">rank A|b: 1</text>
</svg>
```

```html figure=back
<svg viewBox="0 0 300 222" role="img" aria-label="Four steps. Step 1: row 3 gives 3 x3 equals 3, so x3 is 1. Step 2: row 2 with x3 equal to 1 gives minus 2 x2 plus 1 equals minus 1, so x2 is 1. Step 3: row 1 gives x1 plus 1 plus 1 equals 3, so x1 is 1. Step 4: in the original equations, 1 plus 1 plus 1 is 3, 1 minus 1 plus 2 is 2, and 1 plus 1 is 2.">
  <style>.back-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="18">1  row 3 alone</text>
  <rect class="back-box" x="40" y="26" width="252" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="48" y="41">3x<tspan dy="3">3</tspan><tspan dy="-3"> = 3,  so </tspan>x<tspan dy="3">3</tspan><tspan dy="-3"> = 1</tspan></text>
  <path class="fig-line" d="M8 56 H292"/>
  <text class="fig-note" x="8" y="74">2  row 2, with x<tspan dy="3">3</tspan><tspan dy="-3"> = 1</tspan></text>
  <rect class="back-box" x="40" y="82" width="252" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="48" y="97">−2x<tspan dy="3">2</tspan><tspan dy="-3"> + 1 = −1,  so </tspan>x<tspan dy="3">2</tspan><tspan dy="-3"> = 1</tspan></text>
  <path class="fig-line" d="M8 112 H292"/>
  <text class="fig-note" x="8" y="130">3  row 1, with x<tspan dy="3">2</tspan><tspan dy="-3"> = </tspan>x<tspan dy="3">3</tspan><tspan dy="-3"> = 1</tspan></text>
  <rect class="back-box" x="40" y="138" width="252" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="48" y="153">x<tspan dy="3">1</tspan><tspan dy="-3"> + 1 + 1 = 3,  so </tspan>x<tspan dy="3">1</tspan><tspan dy="-3"> = 1</tspan></text>
  <path class="fig-line" d="M8 168 H292"/>
  <text class="fig-note" x="8" y="186">4  check in the original system</text>
  <rect class="back-box" x="40" y="194" width="252" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="48" y="209">1+1+1 = 3,  1−1+2 = 2,  1+1 = 2</text>
</svg>
```

```html figure=cases
<svg viewBox="0 0 300 380" role="img" aria-label="Two columns of step panels, one for each system; the first two equations are x1 plus x2 plus x3 equals 3 and x1 minus x2 plus 2 x3 equals 2. Left, third equation 2 x1 plus 3 x3 equals 1; right, equal to 5. Start: rows 1 1 1 bar 3, 1 minus 1 2 bar 2, 2 0 3 bar 1 or 5. Step 1, R2 minus R1: row 2 becomes 0 minus 2 1 bar minus 1 in both. Step 2, R3 minus 2 R1: row 3 becomes 0 minus 2 1 bar minus 5 on the left and bar minus 1 on the right. Step 3, R3 minus R2: row 3 becomes 0 0 0 bar minus 4 on the left, 0 0 0 bar 0 on the right. Left: ranks 2 and 3, no solution. Right: ranks 2 and 2, infinitely many.">
  <style>.cases-box { fill: var(--surface); stroke: var(--accent); } .cases-diff { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="66" y="16" text-anchor="middle">= 1</text>
  <text class="fig-text" x="212" y="16" text-anchor="middle">= 5</text>
  <text class="fig-note" x="8" y="38">start</text>
  <ellipse class="cases-diff" cx="104" cy="89" rx="13" ry="9"/>
  <path class="fig-line" d="M22 46 H18 V98 H22 M112 46 H116 V98 H112"/>
  <path class="fig-line" d="M91 48 V96"/>
  <text class="fig-text" x="30" y="61" text-anchor="middle">1</text>
  <text class="fig-text" x="54" y="61" text-anchor="middle">1</text>
  <text class="fig-text" x="78" y="61" text-anchor="middle">1</text>
  <text class="fig-text" x="104" y="61" text-anchor="middle">3</text>
  <text class="fig-text" x="30" y="77" text-anchor="middle">1</text>
  <text class="fig-text" x="54" y="77" text-anchor="middle">−1</text>
  <text class="fig-text" x="78" y="77" text-anchor="middle">2</text>
  <text class="fig-text" x="104" y="77" text-anchor="middle">2</text>
  <text class="fig-text" x="30" y="93" text-anchor="middle">2</text>
  <text class="fig-text" x="54" y="93" text-anchor="middle">0</text>
  <text class="fig-text" x="78" y="93" text-anchor="middle">3</text>
  <text class="fig-text" x="104" y="93" text-anchor="middle">1</text>
  <ellipse class="cases-diff" cx="250" cy="89" rx="13" ry="9"/>
  <path class="fig-line" d="M168 46 H164 V98 H168 M258 46 H262 V98 H258"/>
  <path class="fig-line" d="M237 48 V96"/>
  <text class="fig-text" x="176" y="61" text-anchor="middle">1</text>
  <text class="fig-text" x="200" y="61" text-anchor="middle">1</text>
  <text class="fig-text" x="224" y="61" text-anchor="middle">1</text>
  <text class="fig-text" x="250" y="61" text-anchor="middle">3</text>
  <text class="fig-text" x="176" y="77" text-anchor="middle">1</text>
  <text class="fig-text" x="200" y="77" text-anchor="middle">−1</text>
  <text class="fig-text" x="224" y="77" text-anchor="middle">2</text>
  <text class="fig-text" x="250" y="77" text-anchor="middle">2</text>
  <text class="fig-text" x="176" y="93" text-anchor="middle">2</text>
  <text class="fig-text" x="200" y="93" text-anchor="middle">0</text>
  <text class="fig-text" x="224" y="93" text-anchor="middle">3</text>
  <text class="fig-text" x="250" y="93" text-anchor="middle">5</text>
  <path class="fig-line" d="M8 104 H292"/>
  <text class="fig-note" x="8" y="120">1  new R<tspan dy="3">2</tspan><tspan dy="-3"> = </tspan>R<tspan dy="3">2</tspan><tspan dy="-3"> − </tspan>R<tspan dy="3">1</tspan></text>
  <rect class="cases-box" x="14" y="147" width="106" height="16" rx="4" pointer-events="none"/>
  <ellipse class="cases-diff" cx="104" cy="171" rx="13" ry="9"/>
  <path class="fig-line" d="M22 128 H18 V180 H22 M112 128 H116 V180 H112"/>
  <path class="fig-line" d="M91 130 V178"/>
  <text class="fig-note" x="30" y="143" text-anchor="middle">1</text>
  <text class="fig-note" x="54" y="143" text-anchor="middle">1</text>
  <text class="fig-note" x="78" y="143" text-anchor="middle">1</text>
  <text class="fig-note" x="104" y="143" text-anchor="middle">3</text>
  <text class="fig-text" x="30" y="159" text-anchor="middle">0</text>
  <text class="fig-text" x="54" y="159" text-anchor="middle">−2</text>
  <text class="fig-text" x="78" y="159" text-anchor="middle">1</text>
  <text class="fig-text" x="104" y="159" text-anchor="middle">−1</text>
  <text class="fig-note" x="30" y="175" text-anchor="middle">2</text>
  <text class="fig-note" x="54" y="175" text-anchor="middle">0</text>
  <text class="fig-note" x="78" y="175" text-anchor="middle">3</text>
  <text class="fig-note" x="104" y="175" text-anchor="middle">1</text>
  <rect class="cases-box" x="160" y="147" width="106" height="16" rx="4" pointer-events="none"/>
  <ellipse class="cases-diff" cx="250" cy="171" rx="13" ry="9"/>
  <path class="fig-line" d="M168 128 H164 V180 H168 M258 128 H262 V180 H258"/>
  <path class="fig-line" d="M237 130 V178"/>
  <text class="fig-note" x="176" y="143" text-anchor="middle">1</text>
  <text class="fig-note" x="200" y="143" text-anchor="middle">1</text>
  <text class="fig-note" x="224" y="143" text-anchor="middle">1</text>
  <text class="fig-note" x="250" y="143" text-anchor="middle">3</text>
  <text class="fig-text" x="176" y="159" text-anchor="middle">0</text>
  <text class="fig-text" x="200" y="159" text-anchor="middle">−2</text>
  <text class="fig-text" x="224" y="159" text-anchor="middle">1</text>
  <text class="fig-text" x="250" y="159" text-anchor="middle">−1</text>
  <text class="fig-note" x="176" y="175" text-anchor="middle">2</text>
  <text class="fig-note" x="200" y="175" text-anchor="middle">0</text>
  <text class="fig-note" x="224" y="175" text-anchor="middle">3</text>
  <text class="fig-note" x="250" y="175" text-anchor="middle">5</text>
  <path class="fig-line" d="M8 186 H292"/>
  <text class="fig-note" x="8" y="202">2  new R<tspan dy="3">3</tspan><tspan dy="-3"> = </tspan>R<tspan dy="3">3</tspan><tspan dy="-3"> − 2</tspan>R<tspan dy="3">1</tspan></text>
  <rect class="cases-box" x="14" y="245" width="106" height="16" rx="4" pointer-events="none"/>
  <ellipse class="cases-diff" cx="104" cy="253" rx="13" ry="9"/>
  <path class="fig-line" d="M22 210 H18 V262 H22 M112 210 H116 V262 H112"/>
  <path class="fig-line" d="M91 212 V260"/>
  <text class="fig-note" x="30" y="225" text-anchor="middle">1</text>
  <text class="fig-note" x="54" y="225" text-anchor="middle">1</text>
  <text class="fig-note" x="78" y="225" text-anchor="middle">1</text>
  <text class="fig-note" x="104" y="225" text-anchor="middle">3</text>
  <text class="fig-note" x="30" y="241" text-anchor="middle">0</text>
  <text class="fig-note" x="54" y="241" text-anchor="middle">−2</text>
  <text class="fig-note" x="78" y="241" text-anchor="middle">1</text>
  <text class="fig-note" x="104" y="241" text-anchor="middle">−1</text>
  <text class="fig-text" x="30" y="257" text-anchor="middle">0</text>
  <text class="fig-text" x="54" y="257" text-anchor="middle">−2</text>
  <text class="fig-text" x="78" y="257" text-anchor="middle">1</text>
  <text class="fig-text" x="104" y="257" text-anchor="middle">−5</text>
  <rect class="cases-box" x="160" y="245" width="106" height="16" rx="4" pointer-events="none"/>
  <ellipse class="cases-diff" cx="250" cy="253" rx="13" ry="9"/>
  <path class="fig-line" d="M168 210 H164 V262 H168 M258 210 H262 V262 H258"/>
  <path class="fig-line" d="M237 212 V260"/>
  <text class="fig-note" x="176" y="225" text-anchor="middle">1</text>
  <text class="fig-note" x="200" y="225" text-anchor="middle">1</text>
  <text class="fig-note" x="224" y="225" text-anchor="middle">1</text>
  <text class="fig-note" x="250" y="225" text-anchor="middle">3</text>
  <text class="fig-note" x="176" y="241" text-anchor="middle">0</text>
  <text class="fig-note" x="200" y="241" text-anchor="middle">−2</text>
  <text class="fig-note" x="224" y="241" text-anchor="middle">1</text>
  <text class="fig-note" x="250" y="241" text-anchor="middle">−1</text>
  <text class="fig-text" x="176" y="257" text-anchor="middle">0</text>
  <text class="fig-text" x="200" y="257" text-anchor="middle">−2</text>
  <text class="fig-text" x="224" y="257" text-anchor="middle">1</text>
  <text class="fig-text" x="250" y="257" text-anchor="middle">−1</text>
  <path class="fig-line" d="M8 268 H292"/>
  <text class="fig-note" x="8" y="284">3  new R<tspan dy="3">3</tspan><tspan dy="-3"> = </tspan>R<tspan dy="3">3</tspan><tspan dy="-3"> − </tspan>R<tspan dy="3">2</tspan></text>
  <rect class="cases-box" x="14" y="327" width="106" height="16" rx="4" pointer-events="none"/>
  <ellipse class="cases-diff" cx="104" cy="335" rx="13" ry="9"/>
  <path class="fig-line" d="M22 292 H18 V344 H22 M112 292 H116 V344 H112"/>
  <path class="fig-line" d="M91 294 V342"/>
  <text class="fig-note" x="30" y="307" text-anchor="middle">1</text>
  <text class="fig-note" x="54" y="307" text-anchor="middle">1</text>
  <text class="fig-note" x="78" y="307" text-anchor="middle">1</text>
  <text class="fig-note" x="104" y="307" text-anchor="middle">3</text>
  <text class="fig-note" x="30" y="323" text-anchor="middle">0</text>
  <text class="fig-note" x="54" y="323" text-anchor="middle">−2</text>
  <text class="fig-note" x="78" y="323" text-anchor="middle">1</text>
  <text class="fig-note" x="104" y="323" text-anchor="middle">−1</text>
  <text class="fig-text" x="30" y="339" text-anchor="middle">0</text>
  <text class="fig-text" x="54" y="339" text-anchor="middle">0</text>
  <text class="fig-text" x="78" y="339" text-anchor="middle">0</text>
  <text class="fig-text" x="104" y="339" text-anchor="middle">−4</text>
  <rect class="cases-box" x="160" y="327" width="106" height="16" rx="4" pointer-events="none"/>
  <ellipse class="cases-diff" cx="250" cy="335" rx="13" ry="9"/>
  <path class="fig-line" d="M168 292 H164 V344 H168 M258 292 H262 V344 H258"/>
  <path class="fig-line" d="M237 294 V342"/>
  <text class="fig-note" x="176" y="307" text-anchor="middle">1</text>
  <text class="fig-note" x="200" y="307" text-anchor="middle">1</text>
  <text class="fig-note" x="224" y="307" text-anchor="middle">1</text>
  <text class="fig-note" x="250" y="307" text-anchor="middle">3</text>
  <text class="fig-note" x="176" y="323" text-anchor="middle">0</text>
  <text class="fig-note" x="200" y="323" text-anchor="middle">−2</text>
  <text class="fig-note" x="224" y="323" text-anchor="middle">1</text>
  <text class="fig-note" x="250" y="323" text-anchor="middle">−1</text>
  <text class="fig-text" x="176" y="339" text-anchor="middle">0</text>
  <text class="fig-text" x="200" y="339" text-anchor="middle">0</text>
  <text class="fig-text" x="224" y="339" text-anchor="middle">0</text>
  <text class="fig-text" x="250" y="339" text-anchor="middle">0</text>
  <text class="fig-text" x="66" y="356" text-anchor="middle">ranks 2 and 3</text>
  <text class="fig-note" x="66" y="372" text-anchor="middle">no solution</text>
  <text class="fig-text" x="212" y="356" text-anchor="middle">ranks 2 and 2</text>
  <text class="fig-note" x="212" y="372" text-anchor="middle">infinitely many</text>
</svg>
```
