## Figures

```html figure=rref
<svg viewBox="0 0 300 112" role="img" aria-label="The augmented matrix with rows 1, 0, 8, minus 4, 42 and 0, 1, 2, 12, 8. The pivots are the 1 in column x1 of row 1 and the 1 in column x2 of row 2, so x1 and x2 are pivot columns, shaded. The columns of x3 and x4 have no pivot and are marked free.">
<style>.rref-gf { color: var(--fg); } .rref-gm { color: var(--muted); } .rref-box { fill: var(--surface); stroke: var(--accent); } .rref-ring { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
<rect class="rref-box" x="59" y="4" width="34" height="104" rx="4" pointer-events="none"/>
<rect class="rref-box" x="99" y="4" width="34" height="104" rx="4" pointer-events="none"/>
<text class="fig-note" xml:space="preserve"><tspan x="69.4" y="20">x</tspan><tspan x="76" y="23">1</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="109.4" y="20">x</tspan><tspan x="116" y="23">2</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="149.4" y="20">x</tspan><tspan x="156" y="23">3</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="189.4" y="20">x</tspan><tspan x="196" y="23">4</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="246.7" y="20">b</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="8" y="48">row 1</tspan></text>
<text class="fig-text" xml:space="preserve"><tspan x="72.7" y="48">1</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="112.7" y="48">0</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="152.7" y="48">8</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="189.4" y="48">−4</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="243.4" y="48">42</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="8" y="70">row 2</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="72.7" y="70">0</tspan></text>
<text class="fig-text" xml:space="preserve"><tspan x="112.7" y="70">1</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="152.7" y="70">2</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="189.4" y="70">12</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="246.7" y="70">8</tspan></text>
<circle class="rref-ring" cx="76" cy="44" r="9"/>
<circle class="rref-ring" cx="116" cy="66" r="9"/>
<path class="fig-line" d="M61 32 H56 V80 H61 M267 32 H272 V80 H267"/>
<path class="fig-line" d="M220 34 V78"/>
<text class="fig-text" xml:space="preserve"><tspan x="59.5" y="100">pivot</tspan></text>
<text class="fig-text" xml:space="preserve"><tspan x="99.5" y="100">pivot</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="142.8" y="100">free</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="182.8" y="100">free</tspan></text>
</svg>
```

```html figure=back
<svg viewBox="0 0 300 266" role="img" aria-label="Three steps. Step 1: x3 is named lambda and x4 is named mu, and each can be any number. Step 2: row 2 reads x2 plus 2 x3 plus 12 x4 equals 8; putting in lambda and mu and moving them to the right gives x2 equals 8 minus 2 lambda minus 12 mu. Step 3: row 1 reads x1 plus 8 x3 minus 4 x4 equals 42, which gives x1 equals 42 minus 8 lambda plus 4 mu.">
<defs><g id="back-lam"><path d="M0.6 -8.2 Q1.8 -8.6 2.6 -7 L5.9 0 M3.3 -5.2 L0.8 0" fill="none" stroke="currentColor" stroke-width="1.1"/></g><g id="back-mu"><path d="M1.3 -5.8 V3 M1.3 -2.2 Q1.3 0 3.2 0 Q5.1 0 5.1 -2.2 V-5.8 M5.1 -1.2 Q5.1 0 6.1 0" fill="none" stroke="currentColor" stroke-width="1.1"/></g></defs>
<style>.back-gf { color: var(--fg); } .back-gm { color: var(--muted); } .back-box { fill: var(--surface); stroke: var(--accent); } </style>
<text class="fig-text" xml:space="preserve"><tspan x="8" y="18">1  free values</tspan></text>
<rect class="back-box" x="20" y="28" width="140" height="22" rx="4" pointer-events="none"/>
<text class="fig-text" xml:space="preserve"><tspan x="28" y="43">x</tspan><tspan x="34.6" y="46">3</tspan><tspan x="41.2" y="43"> = </tspan><tspan x="67.6" y="43">    x</tspan><tspan x="100.6" y="46">4</tspan><tspan x="107.2" y="43"> = </tspan></text><use class="back-gf" href="#back-lam" x="61" y="43"/><use class="back-gf" href="#back-mu" x="127" y="43"/>
<text class="fig-note" xml:space="preserve"><tspan x="172" y="43">any numbers</tspan></text>
<path class="fig-line" d="M8 62 H292"/>
<text class="fig-text" xml:space="preserve"><tspan x="8" y="82">2  row 2</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="28" y="104">x</tspan><tspan x="34.6" y="107">2</tspan><tspan x="41.2" y="104"> + 2x</tspan><tspan x="74.2" y="107">3</tspan><tspan x="80.8" y="104"> + 12x</tspan><tspan x="120.4" y="107">4</tspan><tspan x="127" y="104"> = 8</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="28" y="124">x</tspan><tspan x="34.6" y="127">2</tspan><tspan x="41.2" y="124"> + 2</tspan><tspan x="74.2" y="124"> + 12</tspan><tspan x="113.8" y="124"> = 8</tspan></text><use class="back-gm" href="#back-lam" x="67.6" y="124"/><use class="back-gm" href="#back-mu" x="107.2" y="124"/>
<text class="fig-note" xml:space="preserve"><tspan x="188" y="124">put in </tspan><tspan x="240.8" y="124">, </tspan></text><use class="back-gm" href="#back-lam" x="234.2" y="124"/><use class="back-gm" href="#back-mu" x="254" y="124"/>
<rect class="back-box" x="20" y="133" width="134" height="22" rx="4" pointer-events="none"/>
<text class="fig-text" xml:space="preserve"><tspan x="28" y="148">x</tspan><tspan x="34.6" y="151">2</tspan><tspan x="41.2" y="148"> = 8 − 2</tspan><tspan x="100.6" y="148"> − 12</tspan></text><use class="back-gf" href="#back-lam" x="94" y="148"/><use class="back-gf" href="#back-mu" x="133.6" y="148"/>
<path class="fig-line" d="M8 166 H292"/>
<text class="fig-text" xml:space="preserve"><tspan x="8" y="186">3  row 1</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="28" y="208">x</tspan><tspan x="34.6" y="211">1</tspan><tspan x="41.2" y="208"> + 8x</tspan><tspan x="74.2" y="211">3</tspan><tspan x="80.8" y="208"> − 4x</tspan><tspan x="113.8" y="211">4</tspan><tspan x="120.4" y="208"> = 42</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="28" y="228">x</tspan><tspan x="34.6" y="231">1</tspan><tspan x="41.2" y="228"> + 8</tspan><tspan x="74.2" y="228"> − 4</tspan><tspan x="107.2" y="228"> = 42</tspan></text><use class="back-gm" href="#back-lam" x="67.6" y="228"/><use class="back-gm" href="#back-mu" x="100.6" y="228"/>
<rect class="back-box" x="20" y="237" width="134" height="22" rx="4" pointer-events="none"/>
<text class="fig-text" xml:space="preserve"><tspan x="28" y="252">x</tspan><tspan x="34.6" y="255">1</tspan><tspan x="41.2" y="252"> = 42 − 8</tspan><tspan x="107.2" y="252"> + 4</tspan></text><use class="back-gf" href="#back-lam" x="100.6" y="252"/><use class="back-gf" href="#back-mu" x="133.6" y="252"/>
</svg>
```

```html figure=split
<svg viewBox="0 0 300 206" role="img" aria-label="Two steps. Step 1: x has entries 42 minus 8 lambda plus 4 mu, 8 minus 2 lambda minus 12 mu, lambda, and mu, with numbers, lambda terms and mu terms in their own columns. Step 2: x is split into three vectors: 42, 8, 0, 0, plus minus 8 lambda, minus 2 lambda, lambda, 0, plus 4 mu, minus 12 mu, 0, mu, with 0 wherever a kind of term is missing.">
<defs><g id="split-lam"><path d="M0.6 -8.2 Q1.8 -8.6 2.6 -7 L5.9 0 M3.3 -5.2 L0.8 0" fill="none" stroke="currentColor" stroke-width="1.1"/></g><g id="split-mu"><path d="M1.3 -5.8 V3 M1.3 -2.2 Q1.3 0 3.2 0 Q5.1 0 5.1 -2.2 V-5.8 M5.1 -1.2 Q5.1 0 6.1 0" fill="none" stroke="currentColor" stroke-width="1.1"/></g></defs>
<style>.split-gf { color: var(--fg); } .split-gm { color: var(--muted); } .split-box { fill: var(--surface); stroke: var(--accent); } </style>
<text class="fig-text" xml:space="preserve"><tspan x="8" y="16">1  collect</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="8" y="64">x =</tspan></text>
<path class="fig-line" d="M39 26 H34 V96 H39 M155 26 H160 V96 H155"/>
<text class="fig-note" xml:space="preserve"><tspan x="48.8" y="40">42</tspan><tspan x="77.6" y="40">− 8</tspan><tspan x="125.6" y="40">+ 4</tspan><tspan x="55.4" y="56">8</tspan><tspan x="77.6" y="56">− 2</tspan><tspan x="119" y="56">− 12</tspan></text><use class="split-gm" href="#split-lam" x="97.4" y="40"/><use class="split-gm" href="#split-mu" x="145.4" y="40"/><use class="split-gm" href="#split-lam" x="97.4" y="56"/><use class="split-gm" href="#split-mu" x="145.4" y="56"/><use class="split-gm" href="#split-lam" x="97.4" y="72"/><use class="split-gm" href="#split-mu" x="145.4" y="88"/>
<text class="fig-note" xml:space="preserve"><tspan x="172" y="56">numbers, </tspan><tspan x="238" y="56"> terms</tspan><tspan x="172" y="72">and </tspan><tspan x="205" y="72"> terms</tspan></text><use class="split-gm" href="#split-lam" x="231.4" y="56"/><use class="split-gm" href="#split-mu" x="198.4" y="72"/>
<path class="fig-line" d="M8 104 H292"/>
<text class="fig-text" xml:space="preserve"><tspan x="8" y="122">2  split by kind</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="8" y="170">x =</tspan></text><path class="fig-line" d="M39 132 H34 V202 H39 M59 132 H64 V202 H59"/><text class="fig-text" xml:space="preserve"><tspan x="42.4" y="146">42</tspan><tspan x="45.7" y="162">8</tspan><tspan x="45.7" y="178">0</tspan><tspan x="45.7" y="194">0</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="70" y="170">+</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="152" y="170">+</tspan></text><path class="fig-line" d="M107 132 H102 V202 H107 M141 132 H146 V202 H141"/><text class="fig-text" xml:space="preserve"><tspan x="114.1" y="146">−8</tspan><tspan x="114.1" y="162">−2</tspan><tspan x="120.7" y="194">0</tspan></text><use class="split-gf" href="#split-lam" x="127.3" y="146"/><use class="split-gf" href="#split-lam" x="127.3" y="162"/><use class="split-gf" href="#split-lam" x="120.7" y="178"/><path class="fig-line" d="M183 132 H178 V202 H183 M221 132 H226 V202 H221"/><text class="fig-text" xml:space="preserve"><tspan x="195.4" y="146">4</tspan><tspan x="188.8" y="162">−12</tspan><tspan x="198.7" y="178">0</tspan></text><use class="split-gf" href="#split-mu" x="202" y="146"/><use class="split-gf" href="#split-mu" x="208.6" y="162"/><use class="split-gf" href="#split-mu" x="198.7" y="194"/>
<text class="fig-note" xml:space="preserve"><tspan x="236" y="162">0 where</tspan><tspan x="236" y="176">none</tspan></text>
</svg>
```

```html figure=factor
<svg viewBox="0 0 300 206" role="img" aria-label="Two more steps. Step 3: minus lambda is taken out of the second vector and mu out of the third, leaving 42, 8, 0, 0 minus lambda times 8, 2, minus 1, 0 plus mu times 4, minus 12, 0, 1. Step 4: minus lambda is renamed lambda 1, so x equals 42, 8, 0, 0 plus lambda 1 times 8, 2, minus 1, 0 plus mu times 4, minus 12, 0, 1.">
<defs><g id="factor-lam"><path d="M0.6 -8.2 Q1.8 -8.6 2.6 -7 L5.9 0 M3.3 -5.2 L0.8 0" fill="none" stroke="currentColor" stroke-width="1.1"/></g><g id="factor-mu"><path d="M1.3 -5.8 V3 M1.3 -2.2 Q1.3 0 3.2 0 Q5.1 0 5.1 -2.2 V-5.8 M5.1 -1.2 Q5.1 0 6.1 0" fill="none" stroke="currentColor" stroke-width="1.1"/></g></defs>
<style>.factor-gf { color: var(--fg); } .factor-gm { color: var(--muted); } .factor-box { fill: var(--surface); stroke: var(--accent); } </style>
<text class="fig-text" xml:space="preserve"><tspan x="8" y="16">3  take out</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="8" y="64">x =</tspan></text><path class="fig-line" d="M39 26 H34 V96 H39 M59 26 H64 V96 H59"/><text class="fig-note" xml:space="preserve"><tspan x="42.4" y="40">42</tspan><tspan x="45.7" y="56">8</tspan><tspan x="45.7" y="72">0</tspan><tspan x="45.7" y="88">0</tspan></text><rect class="factor-box" x="67" y="51" width="30" height="20" rx="4" pointer-events="none"/><rect class="factor-box" x="149" y="51" width="24" height="20" rx="4" pointer-events="none"/><text class="fig-text" xml:space="preserve"><tspan x="70" y="64">− </tspan></text><use class="factor-gf" href="#factor-lam" x="83.2" y="64"/><text class="fig-text" xml:space="preserve"><tspan x="152" y="64">+ </tspan></text><use class="factor-gf" href="#factor-mu" x="165.2" y="64"/><path class="fig-line" d="M107 26 H102 V96 H107 M141 26 H146 V96 H141"/><text class="fig-note" xml:space="preserve"><tspan x="120.7" y="40">8</tspan><tspan x="120.7" y="56">2</tspan><tspan x="117.4" y="72">−1</tspan><tspan x="120.7" y="88">0</tspan></text><path class="fig-line" d="M183 26 H178 V96 H183 M221 26 H226 V96 H221"/><text class="fig-note" xml:space="preserve"><tspan x="198.7" y="40">4</tspan><tspan x="192.1" y="56">−12</tspan><tspan x="198.7" y="72">0</tspan><tspan x="198.7" y="88">1</tspan></text>
<path class="fig-line" d="M8 102 H292"/>
<text class="fig-text" xml:space="preserve"><tspan x="8" y="122">4  rename −</tspan><tspan x="87.2" y="122"> as </tspan><tspan x="120.2" y="125">1</tspan></text><use class="factor-gf" href="#factor-lam" x="80.6" y="122"/><use class="factor-gf" href="#factor-lam" x="113.6" y="122"/><text class="fig-note" xml:space="preserve"><tspan x="8" y="170">x =</tspan></text><path class="fig-line" d="M39 132 H34 V202 H39 M59 132 H64 V202 H59"/><text class="fig-note" xml:space="preserve"><tspan x="42.4" y="146">42</tspan><tspan x="45.7" y="162">8</tspan><tspan x="45.7" y="178">0</tspan><tspan x="45.7" y="194">0</tspan></text><rect class="factor-box" x="67" y="157" width="30" height="20" rx="4" pointer-events="none"/><text class="fig-text" xml:space="preserve"><tspan x="70" y="170">+ </tspan><tspan x="89.8" y="173">1</tspan></text><use class="factor-gf" href="#factor-lam" x="83.2" y="170"/><text class="fig-note" xml:space="preserve"><tspan x="152" y="170">+ </tspan></text><use class="factor-gm" href="#factor-mu" x="165.2" y="170"/><path class="fig-line" d="M107 132 H102 V202 H107 M141 132 H146 V202 H141"/><text class="fig-note" xml:space="preserve"><tspan x="120.7" y="146">8</tspan><tspan x="120.7" y="162">2</tspan><tspan x="117.4" y="178">−1</tspan><tspan x="120.7" y="194">0</tspan></text><path class="fig-line" d="M183 132 H178 V202 H183 M221 132 H226 V202 H221"/><text class="fig-note" xml:space="preserve"><tspan x="198.7" y="146">4</tspan><tspan x="192.1" y="162">−12</tspan><tspan x="198.7" y="178">0</tspan><tspan x="198.7" y="194">1</tspan></text>
</svg>
```

```html figure=samples
<svg viewBox="0 0 300 282" role="img" aria-label="Two choices of lambda 1 and mu. Choice 1, lambda 1 equals 0 and mu equals minus 1: 42, 8, 0, 0 minus 4, minus 12, 0, 1 gives 38, 20, 0, minus 1; row 1, x1 plus 8 x3 minus 4 x4, gives 42 and row 2, x2 plus 2 x3 plus 12 x4, gives 8. Choice 2, lambda 1 equals minus 1 and mu equals 2: 42, 8, 0, 0 minus 8, 2, minus 1, 0 plus 8, minus 24, 0, 2 gives 42, minus 18, 1, 2; row 1 gives 42 and row 2 gives 8.">
<defs><g id="samples-lam"><path d="M0.6 -8.2 Q1.8 -8.6 2.6 -7 L5.9 0 M3.3 -5.2 L0.8 0" fill="none" stroke="currentColor" stroke-width="1.1"/></g><g id="samples-mu"><path d="M1.3 -5.8 V3 M1.3 -2.2 Q1.3 0 3.2 0 Q5.1 0 5.1 -2.2 V-5.8 M5.1 -1.2 Q5.1 0 6.1 0" fill="none" stroke="currentColor" stroke-width="1.1"/></g></defs>
<style>.samples-gf { color: var(--fg); } .samples-gm { color: var(--muted); } .samples-box { fill: var(--surface); stroke: var(--accent); } </style>
<text class="fig-text" xml:space="preserve"><tspan x="8" y="16">1  </tspan><tspan x="34.4" y="19">1</tspan><tspan x="41" y="16"> = 0, </tspan><tspan x="87.2" y="16"> = −1</tspan></text><use class="samples-gf" href="#samples-lam" x="27.8" y="16"/><use class="samples-gf" href="#samples-mu" x="80.6" y="16"/><text class="fig-note" xml:space="preserve"><tspan x="28" y="38">  (42,   8, 0,  0)</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="28" y="56">− ( 4, −12, 0,  1)</tspan></text><rect class="samples-box" x="20" y="60" width="146" height="22" rx="4" pointer-events="none"/><text class="fig-text" xml:space="preserve"><tspan x="28" y="75">= (38,  20, 0, −1)</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="28" y="98">row 1: 38 + 8·0 − 4·(−1) = 42</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="28" y="116">row 2: 20 + 2·0 + 12·(−1) = 8</tspan></text>
<path class="fig-line" d="M8 130 H292"/>
<text class="fig-text" xml:space="preserve"><tspan x="8" y="150">2  </tspan><tspan x="34.4" y="153">1</tspan><tspan x="41" y="150"> = −1, </tspan><tspan x="93.8" y="150"> = 2</tspan></text><use class="samples-gf" href="#samples-lam" x="27.8" y="150"/><use class="samples-gf" href="#samples-mu" x="87.2" y="150"/><text class="fig-note" xml:space="preserve"><tspan x="28" y="172">  (42,   8,  0, 0)</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="28" y="190">− ( 8,   2, −1, 0)</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="28" y="208">+ ( 8, −24,  0, 2)</tspan></text><rect class="samples-box" x="20" y="212" width="146" height="22" rx="4" pointer-events="none"/><text class="fig-text" xml:space="preserve"><tspan x="28" y="227">= (42, −18,  1, 2)</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="28" y="250">row 1: 42 + 8·1 − 4·2 = 42</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="28" y="268">row 2: −18 + 2·1 + 12·2 = 8</tspan></text>
</svg>
```

```html figure=columns
<svg viewBox="0 0 300 259.4" role="img" aria-label="The four columns of A as arrows in the plane: c1 is 1, 0; c2 is 0, 1; c3 is 8, 2; c4 is minus 4, 12. Starting at the origin, 8 c1 goes right to 8, 0, then 2 c2 goes up to 8, 2, then minus c3 goes straight back to the origin. In the same way minus 4 c1 goes left to minus 4, 0, then 12 c2 goes up to minus 4, 12, then minus c4 returns to the origin.">
<defs><g id="columns-lam"><path d="M0.6 -8.2 Q1.8 -8.6 2.6 -7 L5.9 0 M3.3 -5.2 L0.8 0" fill="none" stroke="currentColor" stroke-width="1.1"/></g><g id="columns-mu"><path d="M1.3 -5.8 V3 M1.3 -2.2 Q1.3 0 3.2 0 Q5.1 0 5.1 -2.2 V-5.8 M5.1 -1.2 Q5.1 0 6.1 0" fill="none" stroke="currentColor" stroke-width="1.1"/></g></defs>
<style>.columns-gf { color: var(--fg); } .columns-gm { color: var(--muted); } .columns-box { fill: var(--surface); stroke: var(--accent); } .columns-arr { fill: none; stroke: var(--fg); stroke-width: 1.5; } .columns-o { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
<defs><marker id="columns-head" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<path class="fig-line" d="M25 224.2 H263 M110 231 V11.7"/>
<path class="columns-arr" d="M110 224.2 L246 224.2" marker-end="url(#columns-head)"/>
<path class="columns-arr" d="M246 224.2 L246 190.2" marker-end="url(#columns-head)"/>
<path class="columns-arr" d="M246 190.2 L116 222.7" marker-end="url(#columns-head)"/>
<path class="columns-arr" d="M110 224.2 L42 224.2" marker-end="url(#columns-head)"/>
<path class="columns-arr" d="M42 224.2 L42 20.2" marker-end="url(#columns-head)"/>
<path class="columns-arr" d="M42 20.2 L108.3 219.1" marker-end="url(#columns-head)"/>
<circle class="columns-o" cx="110" cy="224.2" r="4"/>
<text class="fig-text" xml:space="preserve"><tspan x="168.1" y="238.2">8c</tspan><tspan x="181.3" y="241.2">1</tspan></text>
<text class="fig-text" xml:space="preserve"><tspan x="252" y="211.2">2c</tspan><tspan x="265.2" y="214.2">2</tspan></text>
<text class="fig-text" xml:space="preserve"><tspan x="174.9" y="199.5">−c</tspan><tspan x="188.1" y="202.5">3</tspan></text>
<text class="fig-text" xml:space="preserve"><tspan x="62.8" y="238.2">−4c</tspan><tspan x="82.6" y="241.2">1</tspan></text>
<text class="fig-text" xml:space="preserve"><tspan x="9.6" y="122.2">12c</tspan><tspan x="29.4" y="125.2">2</tspan></text>
<text class="fig-text" xml:space="preserve"><tspan x="80" y="122.2">−c</tspan><tspan x="93.2" y="125.2">4</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="118" y="252.2">back at 0</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="118.5" y="27">c</tspan><tspan x="125.1" y="30">1</tspan><tspan x="131.7" y="27"> = (1, 0)</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="201.8" y="27">c</tspan><tspan x="208.4" y="30">2</tspan><tspan x="215" y="27"> = (0, 1)</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="118.5" y="47.4">c</tspan><tspan x="125.1" y="50.4">3</tspan><tspan x="131.7" y="47.4"> = (8, 2)</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="201.8" y="47.4">c</tspan><tspan x="208.4" y="50.4">4</tspan><tspan x="215" y="47.4"> = (−4, 12)</tspan></text>
</svg>
```

```html figure=shapes
<svg viewBox="0 0 300 346" role="img" aria-label="Two sketches. First, three axes x1, x2 and x3, with the point 5/2, 1/2, 0 on the floor and an arrow from it in one direction; the line through the point along that arrow is every solution. Second, a flat sheet drawn as a slanted outline through the point 42, 8, 0, 0, with one arrow for lambda 1 and one for mu. The choices lambda 1 equals 0, mu equals minus 1 and lambda 1 equals minus 1, mu equals 2 are two marked points of the grid.">
<defs><g id="shapes-lam"><path d="M0.6 -8.2 Q1.8 -8.6 2.6 -7 L5.9 0 M3.3 -5.2 L0.8 0" fill="none" stroke="currentColor" stroke-width="1.1"/></g><g id="shapes-mu"><path d="M1.3 -5.8 V3 M1.3 -2.2 Q1.3 0 3.2 0 Q5.1 0 5.1 -2.2 V-5.8 M5.1 -1.2 Q5.1 0 6.1 0" fill="none" stroke="currentColor" stroke-width="1.1"/></g></defs>
<style>.shapes-gf { color: var(--fg); } .shapes-gm { color: var(--muted); } .shapes-box { fill: var(--surface); stroke: var(--accent); } .shapes-sol { fill: none; stroke: var(--accent); stroke-width: 2; } .shapes-pt { fill: var(--accent); stroke: var(--accent); } .shapes-ring { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; } .shapes-arr { fill: none; stroke: var(--fg); stroke-width: 1.5; } .shapes-grid { fill: none; stroke: var(--line); }</style>
<defs><marker id="shapes-head" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-text" xml:space="preserve"><tspan x="8" y="16">1  one free: a line</tspan></text>
<path class="fig-line" d="M110 128 L46 172.8"/>
<text class="fig-note" xml:space="preserve"><tspan x="32" y="178.8">x</tspan><tspan x="38.6" y="181.8">1</tspan></text>
<path class="fig-line" d="M110 128 L269.6 157.4"/>
<text class="fig-note" xml:space="preserve"><tspan x="273.6" y="169.4">x</tspan><tspan x="280.2" y="172.4">2</tspan></text>
<path class="fig-line" d="M110 128 L110 34.4"/>
<text class="fig-note" xml:space="preserve"><tspan x="116" y="38.4">x</tspan><tspan x="122.6" y="41.4">3</tspan></text>
<path class="shapes-sol" d="M69.2 177.2 L164.8 72.9"/>
<path class="fig-line" d="M60 163 L79 166.5 M129 131.5 L79 166.5"/>
<path class="shapes-arr" d="M79 166.5 L128 113" marker-end="url(#shapes-head)"/>
<circle class="shapes-pt" cx="79" cy="166.5" r="3.5"/>
<text class="fig-note" xml:space="preserve"><tspan x="71" y="186.5">(5/2, 1/2, 0)</tspan></text>
<text class="fig-note" xml:space="preserve"><tspan x="138" y="117">one direction</tspan></text>
<text class="fig-text" xml:space="preserve"><tspan x="172.8" y="74.9">all solutions</tspan></text>
<path class="fig-line" d="M8 200 H292"/>
<text class="fig-text" xml:space="preserve"><tspan x="8" y="220">2  two free: a sheet</tspan></text>
<path class="shapes-grid" d="M14 334 L122 310 L170 230 L62 254 z"/>
<path class="shapes-arr" d="M86 292 L122 284" marker-end="url(#shapes-head)"/>
<path class="shapes-arr" d="M86 292 L98 272" marker-end="url(#shapes-head)"/>
<circle class="shapes-pt" cx="86" cy="292" r="3.5"/>
<path class="fig-line" d="M91 292 H180"/><text class="fig-note" xml:space="preserve"><tspan x="184" y="296">(42, 8, 0, 0)</tspan></text>
<circle class="shapes-ring" cx="74" cy="312" r="3.5"/>
<path class="fig-line" d="M79 312 H180"/><text class="fig-note" xml:space="preserve"><tspan x="190.6" y="319">1</tspan><tspan x="197.2" y="316"> = 0, </tspan><tspan x="243.4" y="316"> = −1</tspan></text><use class="shapes-gm" href="#shapes-lam" x="184" y="316"/><use class="shapes-gm" href="#shapes-mu" x="236.8" y="316"/>
<circle class="shapes-ring" cx="74" cy="260" r="3.5"/>
<path class="fig-line" d="M79 260 H180"/><text class="fig-note" xml:space="preserve"><tspan x="190.6" y="267">1</tspan><tspan x="197.2" y="264"> = −1, </tspan><tspan x="250" y="264"> = 2</tspan></text><use class="shapes-gm" href="#shapes-lam" x="184" y="264"/><use class="shapes-gm" href="#shapes-mu" x="243.4" y="264"/>
<text class="fig-text" xml:space="preserve"><tspan x="132.6" y="283">1</tspan></text><use class="shapes-gf" href="#shapes-lam" x="126" y="280"/>
<text class="fig-text" xml:space="preserve"></text><use class="shapes-gf" href="#shapes-mu" x="84" y="274"/>
</svg>
```

```html figure=contrast
<svg viewBox="0 0 300 314" role="img" aria-label="Two echelon forms. First, three unknowns: rows 1, 1, 1, 3; 0, minus 2, 1, minus 1; 0, 0, 3, 3. Each of the three columns has a pivot, nothing is free, and the one solution is 1, 1, 1. Second, four unknowns: rows 1, 0, 8, minus 4, 42 and 0, 1, 2, 12, 8. Only x1 and x2 have pivots; x3 and x4 are free, and there are infinitely many solutions.">
<style>.contrast-gf { color: var(--fg); } .contrast-gm { color: var(--muted); } .contrast-box { fill: var(--surface); stroke: var(--accent); } .contrast-ring { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
<text class="fig-text" xml:space="preserve"><tspan x="8" y="16">1  three pivots</tspan></text><rect class="contrast-box" x="59" y="26" width="34" height="112" rx="4" pointer-events="none"/><rect class="contrast-box" x="99" y="26" width="34" height="112" rx="4" pointer-events="none"/><rect class="contrast-box" x="139" y="26" width="34" height="112" rx="4" pointer-events="none"/><text class="fig-note" xml:space="preserve"><tspan x="69.4" y="42">x</tspan><tspan x="76" y="45">1</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="109.4" y="42">x</tspan><tspan x="116" y="45">2</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="149.4" y="42">x</tspan><tspan x="156" y="45">3</tspan></text><text class="fig-text" xml:space="preserve"><tspan x="72.7" y="64">1</tspan></text><circle class="contrast-ring" cx="76" cy="60" r="10"/><text class="fig-note" xml:space="preserve"><tspan x="112.7" y="64">1</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="152.7" y="64">1</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="206.7" y="64">3</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="72.7" y="86">0</tspan></text><text class="fig-text" xml:space="preserve"><tspan x="109.4" y="86">−2</tspan></text><circle class="contrast-ring" cx="116" cy="82" r="10"/><text class="fig-note" xml:space="preserve"><tspan x="152.7" y="86">1</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="203.4" y="86">−1</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="72.7" y="108">0</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="112.7" y="108">0</tspan></text><text class="fig-text" xml:space="preserve"><tspan x="152.7" y="108">3</tspan></text><circle class="contrast-ring" cx="156" cy="104" r="10"/><text class="fig-note" xml:space="preserve"><tspan x="206.7" y="108">3</tspan></text><path class="fig-line" d="M61 48 H56 V116 H61 M225 48 H230 V116 H225"/><path class="fig-line" d="M180 50 V114"/><text class="fig-text" xml:space="preserve"><tspan x="59.5" y="134">pivot</tspan></text><text class="fig-text" xml:space="preserve"><tspan x="99.5" y="134">pivot</tspan></text><text class="fig-text" xml:space="preserve"><tspan x="139.5" y="134">pivot</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="8" y="156">one solution: (1, 1, 1)</tspan></text>
<path class="fig-line" d="M8 168 H292"/>
<text class="fig-text" xml:space="preserve"><tspan x="8" y="188">2  two pivots</tspan></text><rect class="contrast-box" x="59" y="198" width="34" height="90" rx="4" pointer-events="none"/><rect class="contrast-box" x="99" y="198" width="34" height="90" rx="4" pointer-events="none"/><text class="fig-note" xml:space="preserve"><tspan x="69.4" y="214">x</tspan><tspan x="76" y="217">1</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="109.4" y="214">x</tspan><tspan x="116" y="217">2</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="149.4" y="214">x</tspan><tspan x="156" y="217">3</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="189.4" y="214">x</tspan><tspan x="196" y="217">4</tspan></text><text class="fig-text" xml:space="preserve"><tspan x="72.7" y="236">1</tspan></text><circle class="contrast-ring" cx="76" cy="232" r="10"/><text class="fig-note" xml:space="preserve"><tspan x="112.7" y="236">0</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="152.7" y="236">8</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="189.4" y="236">−4</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="243.4" y="236">42</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="72.7" y="258">0</tspan></text><text class="fig-text" xml:space="preserve"><tspan x="112.7" y="258">1</tspan></text><circle class="contrast-ring" cx="116" cy="254" r="10"/><text class="fig-note" xml:space="preserve"><tspan x="152.7" y="258">2</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="189.4" y="258">12</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="246.7" y="258">8</tspan></text><path class="fig-line" d="M61 220 H56 V266 H61 M265 220 H270 V266 H265"/><path class="fig-line" d="M220 222 V264"/><text class="fig-text" xml:space="preserve"><tspan x="59.5" y="284">pivot</tspan></text><text class="fig-text" xml:space="preserve"><tspan x="99.5" y="284">pivot</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="142.8" y="284">free</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="182.8" y="284">free</tspan></text><text class="fig-note" xml:space="preserve"><tspan x="8" y="306">two free: infinitely many</tspan></text>
</svg>
```

