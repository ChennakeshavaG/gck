## Figures

```html figure=flat
<svg viewBox="0 0 300 188" role="img" aria-label="The U-shaped cost curve of the lines through the point 3 km, 7 minutes, drawn against the line's slope. Its lowest point is at slope 2, where the cost is 1. The tangent there is flat: the slope of the cost curve is 0.">
  <style>.flat-th { fill: none; stroke: var(--fg); stroke-width: 1.1; } .flat-thn { fill: none; stroke: var(--muted); stroke-width: 1.1; } .flat-low { fill: var(--accent); }</style>
  <path class="fig-line" d="M24 150 H270 M24 150 V14"/>
  <path class="fig-line" d="M20 124 H24"/>
  <text class="fig-note" x="18" y="128" text-anchor="end">1</text>
  <path class="fig-line" d="M20 20 H24"/>
  <text class="fig-note" x="18" y="24" text-anchor="end">5</text>
  <path class="fig-line" d="M68 150 V154"/>
  <text class="fig-note" x="68" y="166" text-anchor="middle">0</text>
  <path class="fig-line" d="M112 150 V154"/>
  <text class="fig-note" x="112" y="166" text-anchor="middle">1</text>
  <path class="fig-line" d="M156 150 V154"/>
  <text class="fig-note" x="156" y="166" text-anchor="middle">2</text>
  <path class="fig-line" d="M200 150 V154"/>
  <text class="fig-note" x="200" y="166" text-anchor="middle">3</text>
  <path class="fig-line" d="M244 150 V154"/>
  <text class="fig-note" x="244" y="166" text-anchor="middle">4</text>
  <text class="fig-note" x="30" y="20">cost J</text>
  <text class="fig-note" x="270" y="180" text-anchor="end">line's slope</text>
  <path class="fig-line" d="M72.4 30.1 L76.8 39.8 L81.2 48.9 L85.6 57.4 L90 65.5 L94.4 73 L98.8 80.1 L103.2 86.6 L107.6 92.5 L112 98 L116.4 102.9 L120.8 107.4 L125.2 111.3 L129.6 114.6 L134 117.5 L138.4 119.8 L142.8 121.7 L147.2 123 L151.6 123.7 L156 124 L160.4 123.7 L164.8 123 L169.2 121.7 L173.6 119.8 L178 117.5 L182.4 114.6 L186.8 111.3 L191.2 107.4 L195.6 102.9 L200 98 L204.4 92.5 L208.8 86.6 L213.2 80.1 L217.6 73 L222 65.5 L226.4 57.4 L230.8 48.9 L235.2 39.8 L239.6 30.1"/>
  <path class="fig-line fig-focus" d="M120.8 124 H191.2"/>
  <circle class="flat-low" cx="156" cy="124" r="4"/>
  <text class="fig-text" x="156" y="142" text-anchor="middle">slope of J is 0</text>
</svg>
```

```html figure=data
<svg viewBox="0 0 300 176" role="img" aria-label="Left: five deliveries as dots, 1 km in 4 minutes, 2 km in 3, 3 km in 7, 4 km in 11 and 5 km in 10. Right: the same data as a matrix X with 5 rows and 2 columns, a column x0 of ones and a column x1 of the distances 1 to 5, and a vector y of the five times, 4, 3, 7, 11, 10. The fourth delivery is marked as a dot, as the row 1, 4 of X and as the entry 11 of y.">
  <style>.data-th { fill: none; stroke: var(--fg); stroke-width: 1.1; } .data-thn { fill: none; stroke: var(--muted); stroke-width: 1.1; } .data-dot { fill: var(--fg); } .data-hit { fill: var(--accent); }</style>
  <path class="fig-line" d="M28 138 H146 M28 138 V20"/>
  <path class="fig-line" d="M48 138 V142"/>
  <text class="fig-note" x="48" y="154" text-anchor="middle">1</text>
  <path class="fig-line" d="M68 138 V142"/>
  <text class="fig-note" x="68" y="154" text-anchor="middle">2</text>
  <path class="fig-line" d="M88 138 V142"/>
  <text class="fig-note" x="88" y="154" text-anchor="middle">3</text>
  <path class="fig-line" d="M108 138 V142"/>
  <text class="fig-note" x="108" y="154" text-anchor="middle">4</text>
  <path class="fig-line" d="M128 138 V142"/>
  <text class="fig-note" x="128" y="154" text-anchor="middle">5</text>
  <path class="fig-line" d="M24 93 H28"/>
  <text class="fig-note" x="21" y="97" text-anchor="end">5</text>
  <path class="fig-line" d="M24 48 H28"/>
  <text class="fig-note" x="21" y="52" text-anchor="end">10</text>
  <text class="fig-note" x="34" y="26">min</text>
  <text class="fig-note" x="146" y="168" text-anchor="end">km</text>
  <path class="fig-line" d="M108 39 L180 109"/>
  <circle class="data-dot" cx="48" cy="102" r="3.5"/>
  <circle class="data-dot" cx="68" cy="111" r="3.5"/>
  <circle class="data-dot" cx="88" cy="75" r="3.5"/>
  <circle class="data-hit" cx="108" cy="39" r="4.5"/>
  <circle class="data-dot" cx="128" cy="48" r="3.5"/>
  <text class="fig-text" x="117" y="35">(4, 11)</text>
  <path class="fig-line" d="M190 44 H186 V138 H190 M232 44 H236 V138 H232"/>
  <text class="fig-note" x="201" y="59" text-anchor="middle">1</text>
  <text class="fig-note" x="221" y="59" text-anchor="middle">1</text>
  <text class="fig-note" x="201" y="77" text-anchor="middle">1</text>
  <text class="fig-note" x="221" y="77" text-anchor="middle">2</text>
  <text class="fig-note" x="201" y="95" text-anchor="middle">1</text>
  <text class="fig-note" x="221" y="95" text-anchor="middle">3</text>
  <text class="fig-note" x="201" y="113" text-anchor="middle">1</text>
  <text class="fig-note" x="221" y="113" text-anchor="middle">4</text>
  <text class="fig-note" x="201" y="131" text-anchor="middle">1</text>
  <text class="fig-note" x="221" y="131" text-anchor="middle">5</text>
  <path class="fig-line" d="M260 44 H256 V138 H260 M284 44 H288 V138 H284"/>
  <text class="fig-note" x="272" y="59" text-anchor="middle">4</text>
  <text class="fig-note" x="272" y="77" text-anchor="middle">3</text>
  <text class="fig-note" x="272" y="95" text-anchor="middle">7</text>
  <text class="fig-note" x="272" y="113" text-anchor="middle">11</text>
  <text class="fig-note" x="272" y="131" text-anchor="middle">10</text>
  <rect class="fig-line fig-focus" x="180" y="100" width="112" height="18" rx="3"/>
  <text class="fig-text" x="211" y="18" text-anchor="middle">X</text>
  <text class="fig-text" x="272" y="18" text-anchor="middle">y</text>
  <text class="fig-note" x="201" y="36" text-anchor="middle">x0</text>
  <text class="fig-note" x="221" y="36" text-anchor="middle">x1</text>
  <text class="fig-note" x="211" y="156" text-anchor="middle">5 × 2</text>
  <text class="fig-note" x="272" y="156" text-anchor="middle">5 × 1</text>
</svg>
```

```html figure=product
<svg viewBox="0 0 300 174" role="img" aria-label="The matrix X, with rows 1 1, 1 2, 1 3, 1 4 and 1 5, times the column theta 0, theta 1, gives a column of five predictions: theta 0 plus 1 theta 1, theta 0 plus 2 theta 1, and so on to theta 0 plus 5 theta 1. Row 4 of X, 1 and 4, gives the fourth: theta 0 plus 4 theta 1. The sizes are 5 by 2 times 2 by 1, giving 5 by 1; the two inner numbers must match.">
  <style>.product-th { fill: none; stroke: var(--fg); stroke-width: 1.1; } .product-thn { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <path class="fig-line" d="M16 30 H12 V124 H16 M58 30 H62 V124 H58"/>
  <text class="fig-note" x="27" y="45" text-anchor="middle">1</text>
  <text class="fig-note" x="47" y="45" text-anchor="middle">1</text>
  <text class="fig-note" x="27" y="63" text-anchor="middle">1</text>
  <text class="fig-note" x="47" y="63" text-anchor="middle">2</text>
  <text class="fig-note" x="27" y="81" text-anchor="middle">1</text>
  <text class="fig-note" x="47" y="81" text-anchor="middle">3</text>
  <text class="fig-note" x="27" y="99" text-anchor="middle">1</text>
  <text class="fig-note" x="47" y="99" text-anchor="middle">4</text>
  <text class="fig-note" x="27" y="117" text-anchor="middle">1</text>
  <text class="fig-note" x="47" y="117" text-anchor="middle">5</text>
  <path class="fig-line" d="M78 57 H74 V97 H78 M102 57 H106 V97 H102"/>
  <g transform="translate(86.7 67.6) skewX(-12)"><ellipse class="product-th" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="product-th" d="M-2.2 0 H2.2"/></g>
  <text class="fig-text" x="90" y="74.5">0</text>
  <g transform="translate(86.7 85.6) skewX(-12)"><ellipse class="product-th" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="product-th" d="M-2.2 0 H2.2"/></g>
  <text class="fig-text" x="90" y="92.5">1</text>
  <text class="fig-note" x="118" y="81" text-anchor="middle">=</text>
  <path class="fig-line" d="M134 30 H130 V124 H134 M212 30 H216 V124 H212"/>
  <g transform="translate(149.9 40.6) skewX(-12)"><ellipse class="product-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="product-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="153.2" y="47.5">0</text>
  <text class="fig-note" x="166.4" y="45">+ 1</text>
  <g transform="translate(189.5 40.6) skewX(-12)"><ellipse class="product-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="product-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="192.8" y="47.5">1</text>
  <g transform="translate(149.9 58.6) skewX(-12)"><ellipse class="product-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="product-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="153.2" y="65.5">0</text>
  <text class="fig-note" x="166.4" y="63">+ 2</text>
  <g transform="translate(189.5 58.6) skewX(-12)"><ellipse class="product-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="product-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="192.8" y="65.5">1</text>
  <g transform="translate(149.9 76.6) skewX(-12)"><ellipse class="product-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="product-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="153.2" y="83.5">0</text>
  <text class="fig-note" x="166.4" y="81">+ 3</text>
  <g transform="translate(189.5 76.6) skewX(-12)"><ellipse class="product-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="product-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="192.8" y="83.5">1</text>
  <g transform="translate(149.9 94.6) skewX(-12)"><ellipse class="product-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="product-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="153.2" y="101.5">0</text>
  <text class="fig-note" x="166.4" y="99">+ 4</text>
  <g transform="translate(189.5 94.6) skewX(-12)"><ellipse class="product-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="product-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="192.8" y="101.5">1</text>
  <g transform="translate(149.9 112.6) skewX(-12)"><ellipse class="product-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="product-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="153.2" y="119.5">0</text>
  <text class="fig-note" x="166.4" y="117">+ 5</text>
  <g transform="translate(189.5 112.6) skewX(-12)"><ellipse class="product-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="product-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="192.8" y="119.5">1</text>
  <rect class="fig-line fig-focus" x="14" y="86" width="46" height="18" rx="3"/>
  <rect class="fig-line fig-focus" x="132" y="86" width="82" height="21" rx="3"/>
  <text class="fig-text" x="37" y="20" text-anchor="middle">X</text>
  <g transform="translate(90 15.6) skewX(-12)"><ellipse class="product-th" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="product-th" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="173" y="20" text-anchor="middle">predictions</text>
  <text class="fig-note" x="37" y="142" text-anchor="middle">5 × 2</text>
  <text class="fig-note" x="90" y="142" text-anchor="middle">2 × 1</text>
  <text class="fig-note" x="173" y="142" text-anchor="middle">5 × 1</text>
  <path class="fig-line" d="M50.2 146 V152 H76.8 V146"/>
  <text class="fig-note" x="63.5" y="166" text-anchor="middle">must match</text>
  <text class="fig-text" x="226" y="99">row 4</text>
</svg>
```

```html figure=sizes
<svg viewBox="0 0 300 174" role="img" aria-label="Three blocks. X is a wide block with n rows and d plus 1 columns, x0 to xd; row i, one sample, and column j, one feature, are marked. Theta is a short column of d plus 1 entries. Their product, y-hat, is a column of n entries, and its entry i comes from row i of X.">
  <style>.sizes-th { fill: none; stroke: var(--fg); stroke-width: 1.1; } .sizes-thn { fill: none; stroke: var(--muted); stroke-width: 1.1; } .sizes-blk { fill: var(--surface); stroke: var(--muted); } .sizes-col { fill: none; stroke: var(--muted); stroke-dasharray: 3 2; }</style>
  <rect class="sizes-blk" x="64" y="44" width="120" height="90" rx="3"/>
  <rect class="sizes-col" x="130" y="44" width="14" height="90"/>
  <rect class="fig-line fig-focus" x="64" y="82" width="120" height="14" rx="3"/>
  <text class="fig-note" x="73" y="36" text-anchor="middle">x0</text>
  <text class="fig-note" x="93" y="36" text-anchor="middle">x1</text>
  <text class="fig-note" x="137" y="36" text-anchor="middle">xj</text>
  <text class="fig-note" x="175" y="36" text-anchor="middle">xd</text>
  <text class="fig-text" x="124" y="18" text-anchor="middle">X</text>
  <text class="fig-note" x="56" y="60" text-anchor="end">n rows</text>
  <text class="fig-text" x="56" y="93" text-anchor="end">row i</text>
  <text class="fig-note" x="137" y="148" text-anchor="middle">column j</text>
  <text class="fig-note" x="124" y="166" text-anchor="middle">n × (d + 1)</text>
  <rect class="sizes-blk" x="216" y="44" width="16" height="50" rx="3"/>
  <g transform="translate(224 13.6) skewX(-12)"><ellipse class="sizes-th" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="sizes-th" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="224" y="110" text-anchor="middle">(d + 1) × 1</text>
  <text class="fig-note" x="250" y="74" text-anchor="middle">=</text>
  <rect class="sizes-blk" x="266" y="44" width="16" height="90" rx="3"/>
  <rect class="fig-line fig-focus" x="266" y="82" width="16" height="14" rx="3"/>
  <text class="fig-text" x="274" y="18" text-anchor="middle">ŷ</text>
  <text class="fig-note" x="274" y="148" text-anchor="middle">n × 1</text>
</svg>
```

```html figure=cost
<svg viewBox="0 0 300 138" role="img" aria-label="A table for the flat line that predicts 7 minutes for every delivery. Predictions: 7, 7, 7, 7, 7. Minutes: 4, 3, 7, 11, 10. Gap, prediction minus minutes: 3, 4, 0, −4, −3. Gap times gap: 9, 16, 0, 16, 9. The sum is 50, so J is 50 divided by 2 times 5, which is 5.">
  <style>.cost-th { fill: none; stroke: var(--fg); stroke-width: 1.1; } .cost-thn { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <text class="fig-note" x="8" y="18">prediction</text>
  <text class="fig-note" x="124" y="18" text-anchor="middle">7</text>
  <text class="fig-note" x="160" y="18" text-anchor="middle">7</text>
  <text class="fig-note" x="196" y="18" text-anchor="middle">7</text>
  <text class="fig-note" x="232" y="18" text-anchor="middle">7</text>
  <text class="fig-note" x="268" y="18" text-anchor="middle">7</text>
  <text class="fig-note" x="8" y="36">minutes</text>
  <text class="fig-note" x="124" y="36" text-anchor="middle">4</text>
  <text class="fig-note" x="160" y="36" text-anchor="middle">3</text>
  <text class="fig-note" x="196" y="36" text-anchor="middle">7</text>
  <text class="fig-note" x="232" y="36" text-anchor="middle">11</text>
  <text class="fig-note" x="268" y="36" text-anchor="middle">10</text>
  <path class="fig-line" d="M8 44 H292"/>
  <text class="fig-text" x="8" y="62">gap</text>
  <text class="fig-text" x="124" y="62" text-anchor="middle">3</text>
  <text class="fig-text" x="160" y="62" text-anchor="middle">4</text>
  <text class="fig-text" x="196" y="62" text-anchor="middle">0</text>
  <text class="fig-text" x="232" y="62" text-anchor="middle">-4</text>
  <text class="fig-text" x="268" y="62" text-anchor="middle">-3</text>
  <text class="fig-note" x="8" y="80">gap × gap</text>
  <text class="fig-note" x="124" y="80" text-anchor="middle">9</text>
  <text class="fig-note" x="160" y="80" text-anchor="middle">16</text>
  <text class="fig-note" x="196" y="80" text-anchor="middle">0</text>
  <text class="fig-note" x="232" y="80" text-anchor="middle">16</text>
  <text class="fig-note" x="268" y="80" text-anchor="middle">9</text>
  <path class="fig-line" d="M8 88 H292"/>
  <text class="fig-note" x="8" y="106">sum</text>
  <text class="fig-note" x="196" y="106" text-anchor="middle">9 + 16 + 0 + 16 + 9 = 50</text>
  <text class="fig-text" x="150" y="128" text-anchor="middle">J = 50 / (2 × 5) = 5</text>
</svg>
```

```html figure=zero
<svg viewBox="0 0 300 178" role="img" aria-label="Two tables. Flat line, 7 plus 0 times km: the gaps are 3, 4, 0, −4, −3 and add to 0; km times gap is 3, 8, 0, −16, −15 and adds to −20. Best line, 1 plus 2 times km: the gaps are −1, 2, 0, −2, 1 and add to 0; km times gap is −1, 4, 0, −8, 5 and adds to 0. Both sums of the best line are 0.">
  <style>.zero-th { fill: none; stroke: var(--fg); stroke-width: 1.1; } .zero-thn { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <text class="fig-note" x="8" y="14">flat line: 7 + 0 × km</text>
  <text class="fig-note" x="276" y="14" text-anchor="middle">sum</text>
  <path class="fig-line" d="M8 20 H292"/>
  <text class="fig-note" x="8" y="36">km</text>
  <text class="fig-note" x="112" y="36" text-anchor="middle">1</text>
  <text class="fig-note" x="144" y="36" text-anchor="middle">2</text>
  <text class="fig-note" x="176" y="36" text-anchor="middle">3</text>
  <text class="fig-note" x="208" y="36" text-anchor="middle">4</text>
  <text class="fig-note" x="240" y="36" text-anchor="middle">5</text>
  <text class="fig-note" x="8" y="54">gap</text>
  <text class="fig-note" x="112" y="54" text-anchor="middle">3</text>
  <text class="fig-note" x="144" y="54" text-anchor="middle">4</text>
  <text class="fig-note" x="176" y="54" text-anchor="middle">0</text>
  <text class="fig-note" x="208" y="54" text-anchor="middle">-4</text>
  <text class="fig-note" x="240" y="54" text-anchor="middle">-3</text>
  <text class="fig-note" x="8" y="72">km × gap</text>
  <text class="fig-note" x="112" y="72" text-anchor="middle">3</text>
  <text class="fig-note" x="144" y="72" text-anchor="middle">8</text>
  <text class="fig-note" x="176" y="72" text-anchor="middle">0</text>
  <text class="fig-note" x="208" y="72" text-anchor="middle">-16</text>
  <text class="fig-note" x="240" y="72" text-anchor="middle">-15</text>
  <text class="fig-note" x="276" y="54" text-anchor="middle">0</text>
  <text class="fig-note" x="276" y="72" text-anchor="middle">-20</text>
  <text class="fig-text" x="8" y="110">best line: 1 + 2 × km</text>
  <text class="fig-note" x="276" y="110" text-anchor="middle">sum</text>
  <path class="fig-line" d="M8 116 H292"/>
  <text class="fig-note" x="8" y="132">km</text>
  <text class="fig-note" x="112" y="132" text-anchor="middle">1</text>
  <text class="fig-note" x="144" y="132" text-anchor="middle">2</text>
  <text class="fig-note" x="176" y="132" text-anchor="middle">3</text>
  <text class="fig-note" x="208" y="132" text-anchor="middle">4</text>
  <text class="fig-note" x="240" y="132" text-anchor="middle">5</text>
  <text class="fig-note" x="8" y="150">gap</text>
  <text class="fig-note" x="112" y="150" text-anchor="middle">-1</text>
  <text class="fig-note" x="144" y="150" text-anchor="middle">2</text>
  <text class="fig-note" x="176" y="150" text-anchor="middle">0</text>
  <text class="fig-note" x="208" y="150" text-anchor="middle">-2</text>
  <text class="fig-note" x="240" y="150" text-anchor="middle">1</text>
  <text class="fig-note" x="8" y="168">km × gap</text>
  <text class="fig-note" x="112" y="168" text-anchor="middle">-1</text>
  <text class="fig-note" x="144" y="168" text-anchor="middle">4</text>
  <text class="fig-note" x="176" y="168" text-anchor="middle">0</text>
  <text class="fig-note" x="208" y="168" text-anchor="middle">-8</text>
  <text class="fig-note" x="240" y="168" text-anchor="middle">5</text>
  <text class="fig-text" x="276" y="150" text-anchor="middle">0</text>
  <text class="fig-text" x="276" y="168" text-anchor="middle">0</text>
  <rect class="fig-line fig-focus" x="262" y="138" width="28" height="36" rx="3"/>
</svg>
```

```html figure=steps
<svg viewBox="0 0 300 354" role="img" aria-label="Four steps for the five deliveries. Step 1: X transposed, with rows 1 1 1 1 1 and 1 2 3 4 5, times X gives the 2 by 2 matrix 5, 15, 15, 55. Step 2: X transposed times y, the times 4, 3, 7, 11, 10, gives 35 and 125. Step 3: the inverse of 5, 15, 15, 55, whose determinant is 50, is 1.1, −0.3, −0.3, 0.1. Step 4: that inverse times 35, 125 gives theta 0 = 1 and theta 1 = 2.">
  <style>.steps-th { fill: none; stroke: var(--fg); stroke-width: 1.1; } .steps-thn { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <g transform="translate(0 4)">
  <text class="fig-text" x="8" y="14">step 1: X</text>
  <text class="fig-text" x="67.4" y="10">T</text>
  <text class="fig-text" x="74" y="14">X</text>
  <path class="fig-line" d="M12 40 H8 V76 H12 M84 40 H88 V76 H84"/>
  <text class="fig-note" x="20" y="54" text-anchor="middle">1</text>
  <text class="fig-note" x="34" y="54" text-anchor="middle">1</text>
  <text class="fig-note" x="48" y="54" text-anchor="middle">1</text>
  <text class="fig-note" x="62" y="54" text-anchor="middle">1</text>
  <text class="fig-note" x="76" y="54" text-anchor="middle">1</text>
  <text class="fig-note" x="20" y="70" text-anchor="middle">1</text>
  <text class="fig-note" x="34" y="70" text-anchor="middle">2</text>
  <text class="fig-note" x="48" y="70" text-anchor="middle">3</text>
  <text class="fig-note" x="62" y="70" text-anchor="middle">4</text>
  <text class="fig-note" x="76" y="70" text-anchor="middle">5</text>
  <path class="fig-line" d="M104 24 H100 V93 H104 M138 24 H142 V93 H138"/>
  <text class="fig-note" x="113" y="36.5" text-anchor="middle">1</text>
  <text class="fig-note" x="129" y="36.5" text-anchor="middle">1</text>
  <text class="fig-note" x="113" y="49.5" text-anchor="middle">1</text>
  <text class="fig-note" x="129" y="49.5" text-anchor="middle">2</text>
  <text class="fig-note" x="113" y="62.5" text-anchor="middle">1</text>
  <text class="fig-note" x="129" y="62.5" text-anchor="middle">3</text>
  <text class="fig-note" x="113" y="75.5" text-anchor="middle">1</text>
  <text class="fig-note" x="129" y="75.5" text-anchor="middle">4</text>
  <text class="fig-note" x="113" y="88.5" text-anchor="middle">1</text>
  <text class="fig-note" x="129" y="88.5" text-anchor="middle">5</text>
  <text class="fig-note" x="154" y="62" text-anchor="middle">=</text>
  <path class="fig-line" d="M170 40 H166 V76 H170 M220 40 H224 V76 H220"/>
  <text class="fig-note" x="183" y="54" text-anchor="middle">5</text>
  <text class="fig-note" x="207" y="54" text-anchor="middle">15</text>
  <text class="fig-note" x="183" y="70" text-anchor="middle">15</text>
  <text class="fig-note" x="207" y="70" text-anchor="middle">55</text>
  <path class="fig-line" d="M8 100 H292"/>
  <text class="fig-text" x="8" y="116">step 2: X</text>
  <text class="fig-text" x="67.4" y="112">T</text>
  <text class="fig-text" x="74" y="116">y</text>
  <path class="fig-line" d="M12 142 H8 V178 H12 M84 142 H88 V178 H84"/>
  <text class="fig-note" x="20" y="156" text-anchor="middle">1</text>
  <text class="fig-note" x="34" y="156" text-anchor="middle">1</text>
  <text class="fig-note" x="48" y="156" text-anchor="middle">1</text>
  <text class="fig-note" x="62" y="156" text-anchor="middle">1</text>
  <text class="fig-note" x="76" y="156" text-anchor="middle">1</text>
  <text class="fig-note" x="20" y="172" text-anchor="middle">1</text>
  <text class="fig-note" x="34" y="172" text-anchor="middle">2</text>
  <text class="fig-note" x="48" y="172" text-anchor="middle">3</text>
  <text class="fig-note" x="62" y="172" text-anchor="middle">4</text>
  <text class="fig-note" x="76" y="172" text-anchor="middle">5</text>
  <path class="fig-line" d="M104 126 H100 V195 H104 M128 126 H132 V195 H128"/>
  <text class="fig-note" x="116" y="138.5" text-anchor="middle">4</text>
  <text class="fig-note" x="116" y="151.5" text-anchor="middle">3</text>
  <text class="fig-note" x="116" y="164.5" text-anchor="middle">7</text>
  <text class="fig-note" x="116" y="177.5" text-anchor="middle">11</text>
  <text class="fig-note" x="116" y="190.5" text-anchor="middle">10</text>
  <text class="fig-note" x="144" y="164" text-anchor="middle">=</text>
  <path class="fig-line" d="M160 142 H156 V178 H160 M190 142 H194 V178 H190"/>
  <text class="fig-note" x="175" y="156" text-anchor="middle">35</text>
  <text class="fig-note" x="175" y="172" text-anchor="middle">125</text>
  <path class="fig-line" d="M8 202 H292"/>
  <text class="fig-text" x="8" y="218">step 3: invert X</text>
  <text class="fig-text" x="113.6" y="214">T</text>
  <text class="fig-text" x="120.2" y="218">X</text>
  <path class="fig-line" d="M12 230 H8 V266 H12 M62 230 H66 V266 H62"/>
  <text class="fig-note" x="25" y="244" text-anchor="middle">5</text>
  <text class="fig-note" x="49" y="244" text-anchor="middle">15</text>
  <text class="fig-note" x="25" y="260" text-anchor="middle">15</text>
  <text class="fig-note" x="49" y="260" text-anchor="middle">55</text>
  <text class="fig-note" x="68" y="238">-1</text>
  <text class="fig-note" x="94" y="252" text-anchor="middle">=</text>
  <path class="fig-line" d="M110 230 H106 V266 H110 M176 230 H180 V266 H176"/>
  <text class="fig-note" x="127" y="244" text-anchor="middle">1.1</text>
  <text class="fig-note" x="159" y="244" text-anchor="middle">-0.3</text>
  <text class="fig-note" x="127" y="260" text-anchor="middle">-0.3</text>
  <text class="fig-note" x="159" y="260" text-anchor="middle">0.1</text>
  <text class="fig-note" x="292" y="218" text-anchor="end">determinant 50</text>
  <path class="fig-line" d="M8 276 H292"/>
  <text class="fig-text" x="8" y="292">step 4: multiply</text>
  <path class="fig-line" d="M12 304 H8 V340 H12 M78 304 H82 V340 H78"/>
  <text class="fig-note" x="29" y="318" text-anchor="middle">1.1</text>
  <text class="fig-note" x="61" y="318" text-anchor="middle">-0.3</text>
  <text class="fig-note" x="29" y="334" text-anchor="middle">-0.3</text>
  <text class="fig-note" x="61" y="334" text-anchor="middle">0.1</text>
  <path class="fig-line" d="M96 304 H92 V340 H96 M126 304 H130 V340 H126"/>
  <text class="fig-note" x="111" y="318" text-anchor="middle">35</text>
  <text class="fig-note" x="111" y="334" text-anchor="middle">125</text>
  <text class="fig-note" x="142" y="326" text-anchor="middle">=</text>
  <path class="fig-line" d="M158 304 H154 V340 H158 M176 304 H180 V340 H176"/>
  <text class="fig-text" x="167" y="318" text-anchor="middle">1</text>
  <text class="fig-text" x="167" y="334" text-anchor="middle">2</text>
  <rect class="fig-line fig-focus" x="151" y="301" width="32" height="42" rx="3"/>
  <g transform="translate(197.3 313.6) skewX(-12)"><ellipse class="steps-th" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="steps-th" d="M-2.2 0 H2.2"/></g>
  <text class="fig-text" x="200.6" y="320.5">0</text>
  <text class="fig-text" x="213.8" y="318">= 1</text>
  <g transform="translate(197.3 329.6) skewX(-12)"><ellipse class="steps-th" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="steps-th" d="M-2.2 0 H2.2"/></g>
  <text class="fig-text" x="200.6" y="336.5">1</text>
  <text class="fig-text" x="213.8" y="334">= 2</text>
  </g>
</svg>
```

```html figure=salary
<svg viewBox="0 0 300 162" role="img" aria-label="The 2 by 5 matrix made from X alone, with rows 0.8, 0.5, 0.2, −0.1, −0.4 and −0.2, −0.1, 0, 0.1, 0.2, times the salaries 2, 3, 4, 5, 6, gives theta 0 = 1 and theta 1 = 1. Row one: 1.6 + 1.5 + 0.8 − 0.5 − 2.4 = 1. Row two: −0.4 − 0.3 + 0 + 0.5 + 1.2 = 1.">
  <style>.salary-th { fill: none; stroke: var(--fg); stroke-width: 1.1; } .salary-thn { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <path class="fig-line" d="M12 52 H8 V88 H12 M164 52 H168 V88 H164"/>
  <text class="fig-note" x="28" y="66" text-anchor="middle">0.8</text>
  <text class="fig-note" x="58" y="66" text-anchor="middle">0.5</text>
  <text class="fig-note" x="88" y="66" text-anchor="middle">0.2</text>
  <text class="fig-note" x="118" y="66" text-anchor="middle">-0.1</text>
  <text class="fig-note" x="148" y="66" text-anchor="middle">-0.4</text>
  <text class="fig-note" x="28" y="82" text-anchor="middle">-0.2</text>
  <text class="fig-note" x="58" y="82" text-anchor="middle">-0.1</text>
  <text class="fig-note" x="88" y="82" text-anchor="middle">0</text>
  <text class="fig-note" x="118" y="82" text-anchor="middle">0.1</text>
  <text class="fig-note" x="148" y="82" text-anchor="middle">0.2</text>
  <path class="fig-line" d="M182 28 H178 V112 H182 M200 28 H204 V112 H200"/>
  <text class="fig-note" x="191" y="42" text-anchor="middle">2</text>
  <text class="fig-note" x="191" y="58" text-anchor="middle">3</text>
  <text class="fig-note" x="191" y="74" text-anchor="middle">4</text>
  <text class="fig-note" x="191" y="90" text-anchor="middle">5</text>
  <text class="fig-note" x="191" y="106" text-anchor="middle">6</text>
  <text class="fig-note" x="216" y="74" text-anchor="middle">=</text>
  <path class="fig-line" d="M232 52 H228 V88 H232 M250 52 H254 V88 H250"/>
  <text class="fig-text" x="241" y="66" text-anchor="middle">1</text>
  <text class="fig-text" x="241" y="82" text-anchor="middle">1</text>
  <rect class="fig-line fig-focus" x="225" y="49" width="32" height="42" rx="3"/>
  <text class="fig-note" x="58.3" y="42">(X</text>
  <text class="fig-note" x="71.5" y="38">T</text>
  <text class="fig-note" x="78.1" y="42">X)</text>
  <text class="fig-note" x="91.3" y="38">−1</text>
  <text class="fig-note" x="104.5" y="42">X</text>
  <text class="fig-note" x="111.1" y="38">T</text>
  <text class="fig-text" x="191" y="18" text-anchor="middle">y</text>
  <g transform="translate(241 37.6) skewX(-12)"><ellipse class="salary-th" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="salary-th" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="150" y="134" text-anchor="middle">1.6 + 1.5 + 0.8 − 0.5 − 2.4 = 1</text>
  <text class="fig-note" x="150" y="152" text-anchor="middle">−0.4 − 0.3 + 0 + 0.5 + 1.2 = 1</text>
</svg>
```

```html figure=singular
<svg viewBox="0 0 300 200" role="img" aria-label="Top: the matrix 1, 2, 2, 4. Its second row is twice its first, its determinant is 1 times 4 minus 2 times 2, which is 0, and it has no inverse. Bottom: a table with three columns, x0 always 1, x1 the distance in km, 1 to 5, and x2 twice the distance, 2 to 10. The line 1 + 2 x1 + 0 x2 and the line 1 + 0 x1 + 1 x2 give the same five predictions, so there is no single best line.">
  <style>.singular-th { fill: none; stroke: var(--fg); stroke-width: 1.1; } .singular-thn { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <path class="fig-line" d="M12 10 H8 V46 H12 M50 10 H54 V46 H50"/>
  <text class="fig-note" x="22" y="24" text-anchor="middle">1</text>
  <text class="fig-note" x="40" y="24" text-anchor="middle">2</text>
  <text class="fig-note" x="22" y="40" text-anchor="middle">2</text>
  <text class="fig-note" x="40" y="40" text-anchor="middle">4</text>
  <text class="fig-note" x="70" y="20">row 2 is 2 × row 1</text>
  <text class="fig-text" x="70" y="38">1 × 4 − 2 × 2 = 0</text>
  <text class="fig-note" x="70" y="56">determinant 0: no inverse</text>
  <path class="fig-line" d="M8 70 H292"/>
  <text class="fig-note" x="22" y="88" text-anchor="middle">x0</text>
  <text class="fig-note" x="22" y="104" text-anchor="middle">1</text>
  <text class="fig-note" x="52" y="88" text-anchor="middle">x1</text>
  <text class="fig-note" x="52" y="104" text-anchor="middle">km</text>
  <text class="fig-note" x="88" y="88" text-anchor="middle">x2</text>
  <text class="fig-note" x="88" y="104" text-anchor="middle">2 × km</text>
  <path class="fig-line" d="M8 110 H112"/>
  <text class="fig-note" x="22" y="126" text-anchor="middle">1</text>
  <text class="fig-note" x="52" y="126" text-anchor="middle">1</text>
  <text class="fig-note" x="88" y="126" text-anchor="middle">2</text>
  <text class="fig-note" x="22" y="141" text-anchor="middle">1</text>
  <text class="fig-note" x="52" y="141" text-anchor="middle">2</text>
  <text class="fig-note" x="88" y="141" text-anchor="middle">4</text>
  <text class="fig-note" x="22" y="156" text-anchor="middle">1</text>
  <text class="fig-note" x="52" y="156" text-anchor="middle">3</text>
  <text class="fig-note" x="88" y="156" text-anchor="middle">6</text>
  <text class="fig-note" x="22" y="171" text-anchor="middle">1</text>
  <text class="fig-note" x="52" y="171" text-anchor="middle">4</text>
  <text class="fig-note" x="88" y="171" text-anchor="middle">8</text>
  <text class="fig-note" x="22" y="186" text-anchor="middle">1</text>
  <text class="fig-note" x="52" y="186" text-anchor="middle">5</text>
  <text class="fig-note" x="88" y="186" text-anchor="middle">10</text>
  <rect class="fig-line fig-focus" x="66" y="76" width="44" height="118" rx="3"/>
  <text class="fig-note" x="124" y="126">1 + 2 × x1 + 0 × x2</text>
  <text class="fig-note" x="124" y="144">1 + 0 × x1 + 1 × x2</text>
  <text class="fig-text" x="124" y="166">same five predictions</text>
  <text class="fig-note" x="124" y="184">so no single best line</text>
</svg>
```
