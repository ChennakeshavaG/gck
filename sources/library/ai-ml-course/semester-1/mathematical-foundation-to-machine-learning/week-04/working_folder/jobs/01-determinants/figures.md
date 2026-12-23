## Figures

```html figure=factor
<svg viewBox="0 0 300 124" role="img" aria-label="Top: the number 12 written as the product of primes 2 times 2 times 3. Below: the matrix with rows 2, 1 and 4, 5 written as L times U, where L has rows 1, 0 and 2, 1 and U has rows 2, 1 and 0, 3. L is zero above its diagonal and U is zero below it.">
<style>.factor-tri { fill: var(--surface); stroke: var(--accent); }</style>
<text class="fig-note" x="8" y="24">number</text>
<text class="fig-text" x="76" y="24">12 = 2 × 2 × 3</text>
<text class="fig-note" x="292" y="24" text-anchor="end">primes</text>
<path class="fig-line" d="M8 38 H292"/>
<text class="fig-note" x="8" y="70">matrix</text>
<path class="fig-line" d="M80 50 H76 V86 H80 M116 50 H120 V86 H116"/>
<text class="fig-text" x="89" y="64" text-anchor="middle">2</text>
<text class="fig-text" x="107" y="64" text-anchor="middle">1</text>
<text class="fig-text" x="89" y="80" text-anchor="middle">4</text>
<text class="fig-text" x="107" y="80" text-anchor="middle">5</text>
<text class="fig-text" x="132" y="70" text-anchor="middle">=</text>
<path class="factor-tri" d="M148 52 H166 V68 H184 V84 H148 z"/>
<path class="fig-line" d="M148 50 H144 V86 H148 M184 50 H188 V86 H184"/>
<text class="fig-text" x="157" y="64" text-anchor="middle">1</text>
<text class="fig-note" x="175" y="64" text-anchor="middle">0</text>
<text class="fig-text" x="157" y="80" text-anchor="middle">2</text>
<text class="fig-text" x="175" y="80" text-anchor="middle">1</text>
<path class="factor-tri" d="M202 52 H238 V84 H220 V68 H202 z"/>
<path class="fig-line" d="M202 50 H198 V86 H202 M238 50 H242 V86 H238"/>
<text class="fig-text" x="211" y="64" text-anchor="middle">2</text>
<text class="fig-text" x="229" y="64" text-anchor="middle">1</text>
<text class="fig-note" x="211" y="80" text-anchor="middle">0</text>
<text class="fig-text" x="229" y="80" text-anchor="middle">3</text>
<text class="fig-text" x="98" y="98" text-anchor="middle">A</text>
<text class="fig-text" x="166" y="98" text-anchor="middle">L</text>
<text class="fig-text" x="220" y="98" text-anchor="middle">U</text>
<text class="fig-note" x="166" y="114" text-anchor="middle">lower</text>
<text class="fig-note" x="220" y="114" text-anchor="middle">upper</text>
</svg>
```

```html figure=cross
<svg viewBox="0 0 300 118" role="img" aria-label="Left: the matrix with rows a, b and c, d. A solid line joins a to d, marked plus, and a dashed line joins c to b, marked minus, giving ad minus bc. Right: the matrix with rows 3, 1 and 1, 2 gives 3 times 2 minus 1 times 1, which is 5.">
<style>.cross-plus { fill: none; stroke: var(--accent); stroke-width: 1.5; } .cross-minus { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 4 3; } .cross-box { fill: var(--surface); stroke: var(--accent); }</style>
<path class="fig-line" d="M20 26 H16 V82 H20 M80 26 H84 V82 H80"/>
<text class="fig-text" x="35" y="50" text-anchor="middle">a</text>
<text class="fig-text" x="65" y="50" text-anchor="middle">b</text>
<text class="fig-text" x="35" y="76" text-anchor="middle">c</text>
<text class="fig-text" x="65" y="76" text-anchor="middle">d</text>
<path class="cross-plus" d="M41.0 42.2 L59.0 57.8"/>
<path class="cross-minus" d="M41.0 57.8 L59.0 42.2"/>
<text class="fig-note" x="50" y="16" text-anchor="middle">letters</text>
<text class="fig-note" x="90" y="71">+</text>
<text class="fig-note" x="90" y="39">−</text>
<rect class="cross-box" x="16" y="92" width="62" height="22" rx="4" pointer-events="none"/>
<text class="fig-text" x="24" y="107">ad − bc</text>
<path class="fig-line" d="M170 26 H166 V82 H170 M230 26 H234 V82 H230"/>
<text class="fig-text" x="185" y="50" text-anchor="middle">3</text>
<text class="fig-text" x="215" y="50" text-anchor="middle">1</text>
<text class="fig-text" x="185" y="76" text-anchor="middle">1</text>
<text class="fig-text" x="215" y="76" text-anchor="middle">2</text>
<path class="cross-plus" d="M191.0 42.2 L209.0 57.8"/>
<path class="cross-minus" d="M191.0 57.8 L209.0 42.2"/>
<text class="fig-note" x="200" y="16" text-anchor="middle">numbers</text>
<text class="fig-note" x="240" y="71">+</text>
<text class="fig-note" x="240" y="39">−</text>
<rect class="cross-box" x="166" y="92" width="75" height="22" rx="4" pointer-events="none"/>
<text class="fig-text" x="174" y="107">3·2 − 1·1</text>
<text class="fig-note" x="249" y="107">= 5</text>
</svg>
```

```html figure=area
<svg viewBox="0 0 300 160" role="img" aria-label="Three panels on one scale. Left: columns (3, 1) and (1, 2) span a parallelogram of area 5; turning from column 1 to column 2 goes anticlockwise, so the determinant is 5. Middle: the same columns in the other order, so the turn is clockwise and the determinant is minus 5. Right: columns (2, 1) and (4, 2) lie on one line, the shape is flat and the determinant is 0. A dashed unit square at the corner of each panel has area 1.">
<style>.area-face { fill: var(--accent); fill-opacity: 0.15; stroke: var(--accent); } .area-c1 { fill: none; stroke: var(--accent); stroke-width: 2; } .area-c2 { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 4 3; } .area-unit { fill: none; stroke: var(--muted); stroke-dasharray: 2 2; } .area-tip { fill: var(--accent); } .area-tip2 { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; }</style>
<text class="fig-text" x="52" y="18" text-anchor="middle">det = 5</text>
<path class="fig-line" d="M12 82 H96 M12 82 V32"/>
<path class="area-face" d="M12 82 L54 68 L68 40 L26 54 z"/>
<path class="area-unit" d="M12 82 H26 V68 H12 z"/>
<path class="area-c2" d="M12 82 L26 54"/>
<path class="area-c1" d="M12 82 L54 68"/>
<circle class="area-tip2" cx="26" cy="54" r="3"/>
<circle class="area-tip" cx="54" cy="68" r="3"/>
<path class="fig-line" d="M34 96 H30 V132 H34 M70 96 H74 V132 H70"/>
<text class="fig-text" x="43" y="110" text-anchor="middle">3</text>
<text class="fig-text" x="61" y="110" text-anchor="middle">1</text>
<text class="fig-text" x="43" y="126" text-anchor="middle">1</text>
<text class="fig-text" x="61" y="126" text-anchor="middle">2</text>
<text class="fig-note" x="52" y="152" text-anchor="middle">anticlockwise</text>
<text class="fig-text" x="150" y="18" text-anchor="middle">det = −5</text>
<path class="fig-line" d="M110 82 H194 M110 82 V32"/>
<path class="area-face" d="M110 82 L124 54 L166 40 L152 68 z"/>
<path class="area-unit" d="M110 82 H124 V68 H110 z"/>
<path class="area-c2" d="M110 82 L152 68"/>
<path class="area-c1" d="M110 82 L124 54"/>
<circle class="area-tip2" cx="152" cy="68" r="3"/>
<circle class="area-tip" cx="124" cy="54" r="3"/>
<path class="fig-line" d="M132 96 H128 V132 H132 M168 96 H172 V132 H168"/>
<text class="fig-text" x="141" y="110" text-anchor="middle">1</text>
<text class="fig-text" x="159" y="110" text-anchor="middle">3</text>
<text class="fig-text" x="141" y="126" text-anchor="middle">2</text>
<text class="fig-text" x="159" y="126" text-anchor="middle">1</text>
<text class="fig-note" x="150" y="152" text-anchor="middle">clockwise</text>
<text class="fig-text" x="248" y="18" text-anchor="middle">det = 0</text>
<path class="fig-line" d="M208 82 H292 M208 82 V32"/>
<path class="area-unit" d="M208 82 H222 V68 H208 z"/>
<path class="area-c2" d="M208 82 L264 54"/>
<path class="area-c1" d="M208 82 L236 68"/>
<circle class="area-tip2" cx="264" cy="54" r="3"/>
<circle class="area-tip" cx="236" cy="68" r="3"/>
<path class="fig-line" d="M230 96 H226 V132 H230 M266 96 H270 V132 H266"/>
<text class="fig-text" x="239" y="110" text-anchor="middle">2</text>
<text class="fig-text" x="257" y="110" text-anchor="middle">4</text>
<text class="fig-text" x="239" y="126" text-anchor="middle">1</text>
<text class="fig-text" x="257" y="126" text-anchor="middle">2</text>
<text class="fig-note" x="248" y="152" text-anchor="middle">flat</text>
<text class="fig-note" x="58" y="80">col 1</text>
<text class="fig-note" x="15" y="42">col 2</text>
</svg>
```

```html figure=minors
<svg viewBox="0 0 300 150" role="img" aria-label="Three copies of a 3 by 3 matrix of entries a11 to a33. For M13, row 1 and column 3 are struck out, leaving a21, a22, a31, a32, so M13 is a21 a32 minus a31 a22. For M32, row 3 and column 2 are struck out, leaving a11, a13, a21, a23, so M32 is a11 a23 minus a21 a13. For M22, row 2 and column 2 are struck out, leaving a11, a13, a31, a33, so M22 is a11 a33 minus a31 a13.">
<style>.minors-keep { fill: var(--surface); stroke: var(--accent); } .minors-cut { fill: none; stroke: var(--muted); stroke-width: 1.5; }</style>
<text class="fig-text" x="50" y="18" text-anchor="middle">M<tspan dy="3">13</tspan></text>
<text class="fig-note" x="18" y="44" text-anchor="middle">a<tspan dy="3">11</tspan></text>
<text class="fig-note" x="50" y="44" text-anchor="middle">a<tspan dy="3">12</tspan></text>
<text class="fig-note" x="82" y="44" text-anchor="middle">a<tspan dy="3">13</tspan></text>
<rect class="minors-keep" x="3" y="51" width="30" height="18" rx="3"/>
<text class="fig-text" x="18" y="64" text-anchor="middle">a<tspan dy="3">21</tspan></text>
<rect class="minors-keep" x="35" y="51" width="30" height="18" rx="3"/>
<text class="fig-text" x="50" y="64" text-anchor="middle">a<tspan dy="3">22</tspan></text>
<text class="fig-note" x="82" y="64" text-anchor="middle">a<tspan dy="3">23</tspan></text>
<rect class="minors-keep" x="3" y="71" width="30" height="18" rx="3"/>
<text class="fig-text" x="18" y="84" text-anchor="middle">a<tspan dy="3">31</tspan></text>
<rect class="minors-keep" x="35" y="71" width="30" height="18" rx="3"/>
<text class="fig-text" x="50" y="84" text-anchor="middle">a<tspan dy="3">32</tspan></text>
<text class="fig-note" x="82" y="84" text-anchor="middle">a<tspan dy="3">33</tspan></text>
<path class="minors-cut" d="M5 40 H95"/>
<path class="minors-cut" d="M85 28 V92"/>
<text class="fig-note" x="50" y="110" text-anchor="middle">row 1, col 3</text>
<text class="fig-text" x="50" y="128" text-anchor="middle">a<tspan dy="3">21</tspan><tspan dy="-3">a</tspan><tspan dy="3">32</tspan></text>
<text class="fig-text" x="50" y="144" text-anchor="middle">− a<tspan dy="3">31</tspan><tspan dy="-3">a</tspan><tspan dy="3">22</tspan></text>
<text class="fig-text" x="150" y="18" text-anchor="middle">M<tspan dy="3">32</tspan></text>
<rect class="minors-keep" x="103" y="31" width="30" height="18" rx="3"/>
<text class="fig-text" x="118" y="44" text-anchor="middle">a<tspan dy="3">11</tspan></text>
<text class="fig-note" x="150" y="44" text-anchor="middle">a<tspan dy="3">12</tspan></text>
<rect class="minors-keep" x="167" y="31" width="30" height="18" rx="3"/>
<text class="fig-text" x="182" y="44" text-anchor="middle">a<tspan dy="3">13</tspan></text>
<rect class="minors-keep" x="103" y="51" width="30" height="18" rx="3"/>
<text class="fig-text" x="118" y="64" text-anchor="middle">a<tspan dy="3">21</tspan></text>
<text class="fig-note" x="150" y="64" text-anchor="middle">a<tspan dy="3">22</tspan></text>
<rect class="minors-keep" x="167" y="51" width="30" height="18" rx="3"/>
<text class="fig-text" x="182" y="64" text-anchor="middle">a<tspan dy="3">23</tspan></text>
<text class="fig-note" x="118" y="84" text-anchor="middle">a<tspan dy="3">31</tspan></text>
<text class="fig-note" x="150" y="84" text-anchor="middle">a<tspan dy="3">32</tspan></text>
<text class="fig-note" x="182" y="84" text-anchor="middle">a<tspan dy="3">33</tspan></text>
<path class="minors-cut" d="M105 80 H195"/>
<path class="minors-cut" d="M153 28 V92"/>
<text class="fig-note" x="150" y="110" text-anchor="middle">row 3, col 2</text>
<text class="fig-text" x="150" y="128" text-anchor="middle">a<tspan dy="3">11</tspan><tspan dy="-3">a</tspan><tspan dy="3">23</tspan></text>
<text class="fig-text" x="150" y="144" text-anchor="middle">− a<tspan dy="3">21</tspan><tspan dy="-3">a</tspan><tspan dy="3">13</tspan></text>
<text class="fig-text" x="250" y="18" text-anchor="middle">M<tspan dy="3">22</tspan></text>
<rect class="minors-keep" x="203" y="31" width="30" height="18" rx="3"/>
<text class="fig-text" x="218" y="44" text-anchor="middle">a<tspan dy="3">11</tspan></text>
<text class="fig-note" x="250" y="44" text-anchor="middle">a<tspan dy="3">12</tspan></text>
<rect class="minors-keep" x="267" y="31" width="30" height="18" rx="3"/>
<text class="fig-text" x="282" y="44" text-anchor="middle">a<tspan dy="3">13</tspan></text>
<text class="fig-note" x="218" y="64" text-anchor="middle">a<tspan dy="3">21</tspan></text>
<text class="fig-note" x="250" y="64" text-anchor="middle">a<tspan dy="3">22</tspan></text>
<text class="fig-note" x="282" y="64" text-anchor="middle">a<tspan dy="3">23</tspan></text>
<rect class="minors-keep" x="203" y="71" width="30" height="18" rx="3"/>
<text class="fig-text" x="218" y="84" text-anchor="middle">a<tspan dy="3">31</tspan></text>
<text class="fig-note" x="250" y="84" text-anchor="middle">a<tspan dy="3">32</tspan></text>
<rect class="minors-keep" x="267" y="71" width="30" height="18" rx="3"/>
<text class="fig-text" x="282" y="84" text-anchor="middle">a<tspan dy="3">33</tspan></text>
<path class="minors-cut" d="M205 60 H295"/>
<path class="minors-cut" d="M253 28 V92"/>
<text class="fig-note" x="250" y="110" text-anchor="middle">row 2, col 2</text>
<text class="fig-note" x="250" y="128" text-anchor="middle">a<tspan dy="3">11</tspan><tspan dy="-3">a</tspan><tspan dy="3">33</tspan></text>
<text class="fig-note" x="250" y="144" text-anchor="middle">− a<tspan dy="3">31</tspan><tspan dy="-3">a</tspan><tspan dy="3">13</tspan></text>
</svg>
```

```html figure=signs
<svg viewBox="0 0 300 106" role="img" aria-label="Left: the sign pattern of a 3 by 3 matrix, plus, minus, plus in the first row, minus, plus, minus in the second, plus, minus, plus in the third, with the first row outlined. Right: C11 equals plus M11 since 1 plus 1 is even, C12 equals minus M12 since 1 plus 2 is odd, and C13 equals plus M13 since 1 plus 3 is even.">
<style>.signs-row { fill: var(--surface); stroke: var(--accent); }</style>
<rect class="signs-row" x="12" y="14" width="78" height="22" rx="3"/>
<text class="fig-text" x="25" y="29" text-anchor="middle">+</text>
<text class="fig-text" x="51" y="29" text-anchor="middle">−</text>
<text class="fig-text" x="77" y="29" text-anchor="middle">+</text>
<text class="fig-note" x="25" y="51" text-anchor="middle">−</text>
<text class="fig-note" x="51" y="51" text-anchor="middle">+</text>
<text class="fig-note" x="77" y="51" text-anchor="middle">−</text>
<text class="fig-note" x="25" y="73" text-anchor="middle">+</text>
<text class="fig-note" x="51" y="73" text-anchor="middle">−</text>
<text class="fig-note" x="77" y="73" text-anchor="middle">+</text>
<text class="fig-note" x="51" y="98" text-anchor="middle">(−1)<tspan dy="-4">i+j</tspan></text>
<text class="fig-text" x="116" y="30">C<tspan dy="3">11</tspan><tspan dy="-3"> = +M</tspan><tspan dy="3">11</tspan></text>
<text class="fig-note" x="196" y="30">1 + 1 = 2, even</text>
<text class="fig-text" x="116" y="52">C<tspan dy="3">12</tspan><tspan dy="-3"> = −M</tspan><tspan dy="3">12</tspan></text>
<text class="fig-note" x="196" y="52">1 + 2 = 3, odd</text>
<text class="fig-text" x="116" y="74">C<tspan dy="3">13</tspan><tspan dy="-3"> = +M</tspan><tspan dy="3">13</tspan></text>
<text class="fig-note" x="196" y="74">1 + 3 = 4, even</text>
</svg>
```

```html figure=expand2
<svg viewBox="0 0 300 242" role="img" aria-label="The determinant of the matrix with rows a, b and c, d, expanded along row 1 on the left and along row 2 on the right. Row 1: striking row 1 and column 1 leaves d, and 1 plus 1 is even, so C11 is d; striking row 1 and column 2 leaves c, and 1 plus 2 is odd, so C12 is minus c; then a times d plus b times minus c gives ad minus bc. Row 2: striking row 2 and column 1 leaves b, and 2 plus 1 is odd, so C21 is minus b; striking row 2 and column 2 leaves a, and 2 plus 2 is even, so C22 is a; then c times minus b plus d times a gives ad minus bc. Both rows give the same answer.">
<style>.expand2-keep { fill: var(--surface); stroke: var(--accent); } .expand2-cut { fill: none; stroke: var(--muted); stroke-width: 1.5; } .expand2-box { fill: var(--surface); stroke: var(--accent); }</style>
<text class="fig-text" x="8" y="16">along row 1</text>
<text class="fig-text" x="158" y="16">along row 2</text>
<path class="fig-line" d="M8 28 H292"/>
<text class="fig-note" x="8" y="44">1  first element, sign: row+col</text>
<path class="fig-line" d="M150 52 V92"/>
<text class="fig-note" x="18" y="68" text-anchor="middle">a</text>
<text class="fig-note" x="34" y="68" text-anchor="middle">b</text>
<text class="fig-note" x="18" y="84" text-anchor="middle">c</text>
<rect class="expand2-keep" x="27" y="73" width="14" height="14" rx="3"/>
<text class="fig-text" x="34" y="84" text-anchor="middle">d</text>
<path class="expand2-cut" d="M8 64 H44 M18 54 V90"/>
<text class="fig-text" x="56" y="78">C<tspan dy="3">11</tspan><tspan dy="-3"> = +d</tspan></text>
<text class="fig-note" x="166" y="68" text-anchor="middle">a</text>
<rect class="expand2-keep" x="175" y="57" width="14" height="14" rx="3"/>
<text class="fig-text" x="182" y="68" text-anchor="middle">b</text>
<text class="fig-note" x="166" y="84" text-anchor="middle">c</text>
<text class="fig-note" x="182" y="84" text-anchor="middle">d</text>
<path class="expand2-cut" d="M156 80 H192 M166 54 V90"/>
<text class="fig-text" x="204" y="78">C<tspan dy="3">21</tspan><tspan dy="-3"> = −b</tspan></text>
<path class="fig-line" d="M8 100 H292"/>
<text class="fig-note" x="8" y="116">2  second element: even +, odd −</text>
<path class="fig-line" d="M150 124 V164"/>
<text class="fig-note" x="18" y="140" text-anchor="middle">a</text>
<text class="fig-note" x="34" y="140" text-anchor="middle">b</text>
<rect class="expand2-keep" x="11" y="145" width="14" height="14" rx="3"/>
<text class="fig-text" x="18" y="156" text-anchor="middle">c</text>
<text class="fig-note" x="34" y="156" text-anchor="middle">d</text>
<path class="expand2-cut" d="M8 136 H44 M34 126 V162"/>
<text class="fig-text" x="56" y="150">C<tspan dy="3">12</tspan><tspan dy="-3"> = −c</tspan></text>
<rect class="expand2-keep" x="159" y="129" width="14" height="14" rx="3"/>
<text class="fig-text" x="166" y="140" text-anchor="middle">a</text>
<text class="fig-note" x="182" y="140" text-anchor="middle">b</text>
<text class="fig-note" x="166" y="156" text-anchor="middle">c</text>
<text class="fig-note" x="182" y="156" text-anchor="middle">d</text>
<path class="expand2-cut" d="M156 152 H192 M182 126 V162"/>
<text class="fig-text" x="204" y="150">C<tspan dy="3">22</tspan><tspan dy="-3"> = +a</tspan></text>
<path class="fig-line" d="M8 172 H292"/>
<text class="fig-note" x="8" y="188">3  element times cofactor, added</text>
<path class="fig-line" d="M150 196 V238"/>
<text class="fig-text" x="10" y="208">a·d + b·(−c)</text>
<text class="fig-text" x="158" y="208">c·(−b) + d·a</text>
<rect class="expand2-box" x="10" y="216" width="64" height="22" rx="4" pointer-events="none"/>
<text class="fig-text" x="18" y="231">ad − bc</text>
<rect class="expand2-box" x="158" y="216" width="64" height="22" rx="4" pointer-events="none"/>
<text class="fig-text" x="166" y="231">ad − bc</text>
</svg>
```

```html figure=expand3
<svg viewBox="0 0 300 308" role="img" aria-label="Expanding the matrix with rows 2, 0, 1 and 1, 3, 2 and 0, 1, 1 along row 1. Step 1: the first element 2 has cofactor plus the determinant of rows 3, 2 and 1, 1, which is 3 minus 2, so 1. Step 2: the second element is 0, so its term is 0 and its cofactor is not needed. Step 3, left to the reader: the cofactor of the third element 1 is plus the determinant of rows 1, 3 and 0, 1. Step 4, left to the reader: add 2 times 1, 0 and 1 times that cofactor.">
<style>.expand3-row { fill: var(--surface); stroke: var(--accent); } .expand3-ask { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; }</style>
<text class="fig-note" x="8" y="34">expand along</text>
<text class="fig-note" x="8" y="48">row 1</text>
<rect class="expand3-row" x="100" y="14" width="66" height="18" rx="3"/>
<path class="fig-line" d="M100 12 H96 V70 H100 M166 12 H170 V70 H166"/>
<text class="fig-text" x="111" y="28" text-anchor="middle">2</text>
<text class="fig-text" x="133" y="28" text-anchor="middle">0</text>
<text class="fig-text" x="155" y="28" text-anchor="middle">1</text>
<text class="fig-text" x="111" y="46" text-anchor="middle">1</text>
<text class="fig-text" x="133" y="46" text-anchor="middle">3</text>
<text class="fig-text" x="155" y="46" text-anchor="middle">2</text>
<text class="fig-text" x="111" y="64" text-anchor="middle">0</text>
<text class="fig-text" x="133" y="64" text-anchor="middle">1</text>
<text class="fig-text" x="155" y="64" text-anchor="middle">1</text>
<text class="fig-text" x="190" y="48">A</text>
<path class="fig-line" d="M8 76 H292"/>
<text class="fig-note" x="8" y="92">1  for 2: delete row 1, col 1</text>
<text class="fig-text" x="24" y="120">C<tspan dy="3">11</tspan><tspan dy="-3"> = +</tspan></text>
<path class="fig-line" d="M82 102 V138 M126 102 V138"/>
<text class="fig-text" x="95" y="116" text-anchor="middle">3</text>
<text class="fig-text" x="113" y="116" text-anchor="middle">2</text>
<text class="fig-text" x="95" y="132" text-anchor="middle">1</text>
<text class="fig-text" x="113" y="132" text-anchor="middle">1</text>
<text class="fig-text" x="132" y="120">= 3 − 2 = 1</text>
<path class="fig-line" d="M8 138 H292"/>
<text class="fig-note" x="8" y="154">2  for 0: its term is 0</text>
<text class="fig-text" x="24" y="176">0 · C<tspan dy="3">12</tspan><tspan dy="-3"> = 0</tspan></text>
<path class="fig-line" d="M8 188 H292"/>
<text class="fig-note" x="8" y="204">3  for 1: delete row 1, col 3</text>
<text class="fig-text" x="24" y="232">C<tspan dy="3">13</tspan><tspan dy="-3"> = +</tspan></text>
<path class="fig-line" d="M82 214 V250 M126 214 V250"/>
<text class="fig-text" x="95" y="228" text-anchor="middle">1</text>
<text class="fig-text" x="113" y="228" text-anchor="middle">3</text>
<text class="fig-text" x="95" y="244" text-anchor="middle">0</text>
<text class="fig-text" x="113" y="244" text-anchor="middle">1</text>
<rect class="expand3-ask" x="132" y="217" width="44" height="22" rx="4" pointer-events="none"/>
<text class="fig-note" x="140" y="232">= ?</text>
<path class="fig-line" d="M8 250 H292"/>
<text class="fig-note" x="8" y="266">4  add the terms: your turn</text>
<text class="fig-text" x="24" y="288">|A| = 2·1 + 0 + 1·C<tspan dy="3">13</tspan></text>
<rect class="expand3-ask" x="166" y="273" width="44" height="22" rx="4" pointer-events="none"/>
<text class="fig-note" x="174" y="288">= ?</text>
</svg>
```

```html figure=one
<svg viewBox="0 0 300 120" role="img" aria-label="A number line from minus 3 to 3. Above it, the segment from 0 to 1 has length 1. Below it, the 1 by 1 matrix with entry minus 2 sends that segment to the segment from 0 to minus 2: twice as long and pointing the other way, so the determinant is minus 2.">
<style>.one-in { fill: none; stroke: var(--fg); stroke-width: 3; } .one-out { fill: none; stroke: var(--accent); stroke-width: 3; stroke-dasharray: 6 3; }</style>
<path class="fig-line" d="M20 56 H280"/>
<path class="fig-line" d="M30 52 V60"/>
<text class="fig-note" x="30" y="74" text-anchor="middle">−3</text>
<path class="fig-line" d="M70 52 V60"/>
<text class="fig-note" x="70" y="74" text-anchor="middle">−2</text>
<path class="fig-line" d="M110 52 V60"/>
<text class="fig-note" x="110" y="74" text-anchor="middle">−1</text>
<path class="fig-line" d="M150 52 V60"/>
<text class="fig-note" x="150" y="74" text-anchor="middle">0</text>
<path class="fig-line" d="M190 52 V60"/>
<text class="fig-note" x="190" y="74" text-anchor="middle">1</text>
<path class="fig-line" d="M230 52 V60"/>
<text class="fig-note" x="230" y="74" text-anchor="middle">2</text>
<path class="fig-line" d="M270 52 V60"/>
<text class="fig-note" x="270" y="74" text-anchor="middle">3</text>
<path class="one-in" d="M150 42 H190"/>
<text class="fig-note" x="198" y="46">length 1</text>
<path class="one-out" d="M150 86 H70"/>
<text class="fig-text" x="158" y="90">times −2</text>
<text class="fig-note" x="8" y="112">length 2, pointing the other way</text>
<text class="fig-text" x="8" y="18">|[−2]| = −2</text>
</svg>
```
