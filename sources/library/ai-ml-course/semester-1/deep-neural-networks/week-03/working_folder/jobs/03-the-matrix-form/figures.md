## Figures

```html figure=design
<svg viewBox="0 0 300 184" role="img" aria-label="The five-row table written as the design matrix X and the target vector y. X has three columns: x0, which is 1 in every row and is highlighted, then x1 with 2, 3, 4, 5, 6 and x2 with 3, 4, 9, 20, 9. The rows are numbered 1 to 5. y holds minus 1, 2, 3, 4, 5. X is 5 by 3 and y is 5 by 1.">
  <style>.design-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="134" y="16" text-anchor="middle">X</text>
  <text class="fig-text" x="246" y="16" text-anchor="middle">y</text>
  <text class="fig-text" x="94" y="36" text-anchor="middle">x<tspan dy="3">0</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="134" y="36" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="174" y="36" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <rect class="design-hi" x="80" y="46" width="28" height="92" rx="3"/>
  <path class="fig-line" d="M80 44 H76 V140 H80 M188 44 H192 V140 H188"/>
  <path class="fig-line" d="M234 44 H230 V140 H234 M258 44 H262 V140 H258"/>
  <text class="fig-note" x="44" y="60" text-anchor="middle">(1)</text>
  <text class="fig-text" x="94" y="60" text-anchor="middle">1</text>
  <text class="fig-note" x="134" y="60" text-anchor="middle">2</text>
  <text class="fig-note" x="174" y="60" text-anchor="middle">3</text>
  <text class="fig-note" x="246" y="60" text-anchor="middle">−1</text>
  <text class="fig-note" x="44" y="78" text-anchor="middle">(2)</text>
  <text class="fig-text" x="94" y="78" text-anchor="middle">1</text>
  <text class="fig-note" x="134" y="78" text-anchor="middle">3</text>
  <text class="fig-note" x="174" y="78" text-anchor="middle">4</text>
  <text class="fig-note" x="246" y="78" text-anchor="middle">2</text>
  <text class="fig-note" x="44" y="96" text-anchor="middle">(3)</text>
  <text class="fig-text" x="94" y="96" text-anchor="middle">1</text>
  <text class="fig-note" x="134" y="96" text-anchor="middle">4</text>
  <text class="fig-note" x="174" y="96" text-anchor="middle">9</text>
  <text class="fig-note" x="246" y="96" text-anchor="middle">3</text>
  <text class="fig-note" x="44" y="114" text-anchor="middle">(4)</text>
  <text class="fig-text" x="94" y="114" text-anchor="middle">1</text>
  <text class="fig-note" x="134" y="114" text-anchor="middle">5</text>
  <text class="fig-note" x="174" y="114" text-anchor="middle">20</text>
  <text class="fig-note" x="246" y="114" text-anchor="middle">4</text>
  <text class="fig-note" x="44" y="132" text-anchor="middle">(5)</text>
  <text class="fig-text" x="94" y="132" text-anchor="middle">1</text>
  <text class="fig-note" x="134" y="132" text-anchor="middle">6</text>
  <text class="fig-note" x="174" y="132" text-anchor="middle">9</text>
  <text class="fig-note" x="246" y="132" text-anchor="middle">5</text>
  <text class="fig-note" x="44" y="36" text-anchor="middle">row</text>
  <text class="fig-note" x="134" y="158" text-anchor="middle">5 × 3</text>
  <text class="fig-note" x="246" y="158" text-anchor="middle">5 × 1</text>
  <text class="fig-text" x="94" y="176" text-anchor="middle">always 1</text>
</svg>
```

```html figure=predict
<svg viewBox="0 0 300 196" role="img" aria-label="X times w equals y-hat. X is the 5 by 3 matrix with rows 1 2 3, 1 3 4, 1 4 9, 1 5 20 and 1 6 9. w is the column 0, 1, 0. The product is the column 2, 3, 4, 5, 6. Row 4 of X and the fourth prediction are highlighted: 1 times 0 plus 5 times 1 plus 20 times 0 is 5. The sizes are 5 by 3 times 3 by 1, giving 5 by 1; the two inner numbers must match.">
  <style>.predict-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="55" y="16" text-anchor="middle">X</text>
  <text class="fig-text" x="128" y="16" text-anchor="middle">w</text>
  <text class="fig-text" x="190" y="16" text-anchor="middle">ŷ</text>
  <rect class="predict-hi" x="18" y="85" width="74" height="18" rx="3"/>
  <rect class="predict-hi" x="178" y="85" width="24" height="18" rx="3"/>
  <path class="fig-line" d="M18 28 H14 V124 H18 M92 28 H96 V124 H92"/>
  <path class="fig-line" d="M120 46 H116 V106 H120 M136 46 H140 V106 H136"/>
  <path class="fig-line" d="M180 28 H176 V124 H180 M200 28 H204 V124 H200"/>
  <text class="fig-note" x="30" y="44" text-anchor="middle">1</text>
  <text class="fig-note" x="54" y="44" text-anchor="middle">2</text>
  <text class="fig-note" x="80" y="44" text-anchor="middle">3</text>
  <text class="fig-note" x="190" y="44" text-anchor="middle">2</text>
  <text class="fig-note" x="30" y="62" text-anchor="middle">1</text>
  <text class="fig-note" x="54" y="62" text-anchor="middle">3</text>
  <text class="fig-note" x="80" y="62" text-anchor="middle">4</text>
  <text class="fig-note" x="190" y="62" text-anchor="middle">3</text>
  <text class="fig-note" x="30" y="80" text-anchor="middle">1</text>
  <text class="fig-note" x="54" y="80" text-anchor="middle">4</text>
  <text class="fig-note" x="80" y="80" text-anchor="middle">9</text>
  <text class="fig-note" x="190" y="80" text-anchor="middle">4</text>
  <text class="fig-text" x="30" y="98" text-anchor="middle">1</text>
  <text class="fig-text" x="54" y="98" text-anchor="middle">5</text>
  <text class="fig-text" x="80" y="98" text-anchor="middle">20</text>
  <text class="fig-text" x="190" y="98" text-anchor="middle">5</text>
  <text class="fig-note" x="30" y="116" text-anchor="middle">1</text>
  <text class="fig-note" x="54" y="116" text-anchor="middle">6</text>
  <text class="fig-note" x="80" y="116" text-anchor="middle">9</text>
  <text class="fig-note" x="190" y="116" text-anchor="middle">6</text>
  <text class="fig-text" x="128" y="62" text-anchor="middle">0</text>
  <text class="fig-text" x="128" y="80" text-anchor="middle">1</text>
  <text class="fig-text" x="128" y="98" text-anchor="middle">0</text>
  <text class="fig-note" x="106" y="80" text-anchor="middle">×</text>
  <text class="fig-note" x="158" y="80" text-anchor="middle">=</text>
  <text class="fig-text" x="216" y="98">row 4</text>
  <text class="fig-note" x="55" y="142" text-anchor="middle">5 × 3</text>
  <text class="fig-note" x="128" y="142" text-anchor="middle">3 × 1</text>
  <text class="fig-note" x="190" y="142" text-anchor="middle">5 × 1</text>
  <path class="fig-line" d="M68.2 147 V153 H114.8 V147"/>
  <text class="fig-note" x="91.5" y="167" text-anchor="middle">must match</text>
  <text class="fig-text" x="150" y="188" text-anchor="middle">1·0 + 5·1 + 20·0 = 5</text>
</svg>
```

```html figure=gradient
<svg viewBox="0 0 300 180" role="img" aria-label="X transpose times e. X transpose is 3 by 5, with rows 1 1 1 1 1, then 2 3 4 5 6, then 3 4 9 20 9. e is the column minus 3, minus 1, minus 1, minus 1, minus 1. The product is the column minus 7, minus 24, minus 51. Divided by minus 5 it gives the gradient 1.4, 4.8, 10.2. Row 2 of X transpose, the x1 values, is highlighted with its result: 2 times minus 3 plus 3, 4, 5 and 6 times minus 1 is minus 24, which gives 4.8.">
  <style>.gradient-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="gradient-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="66" y="16" text-anchor="middle">Xᵀ</text>
  <text class="fig-text" x="150" y="16" text-anchor="middle">e</text>
  <text class="fig-text" x="196" y="16" text-anchor="middle">Xᵀe</text>
  <text class="fig-text" x="292" y="16" text-anchor="end">gradient</text>
  <rect class="gradient-hi" x="14" y="61" width="104" height="18" rx="3"/>
  <rect class="gradient-hi" x="183" y="61" width="26" height="18" rx="3"/>
  <rect class="gradient-hi" x="258" y="61" width="28" height="18" rx="3"/>
  <path class="fig-line" d="M14 43 H10 V97 H14 M118 43 H122 V97 H118"/>
  <path class="fig-line" d="M142 25 H138 V115 H142 M158 25 H162 V115 H158"/>
  <path class="fig-line" d="M184 43 H180 V97 H184 M208 43 H212 V97 H208"/>
  <path class="fig-line" d="M258 43 H254 V97 H258 M286 43 H290 V97 H286"/>
  <text class="fig-note" x="26" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="46" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="66" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="86" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="106" y="56" text-anchor="middle">1</text>
  <text class="fig-text" x="26" y="74" text-anchor="middle">2</text>
  <text class="fig-text" x="46" y="74" text-anchor="middle">3</text>
  <text class="fig-text" x="66" y="74" text-anchor="middle">4</text>
  <text class="fig-text" x="86" y="74" text-anchor="middle">5</text>
  <text class="fig-text" x="106" y="74" text-anchor="middle">6</text>
  <text class="fig-note" x="26" y="92" text-anchor="middle">3</text>
  <text class="fig-note" x="46" y="92" text-anchor="middle">4</text>
  <text class="fig-note" x="66" y="92" text-anchor="middle">9</text>
  <text class="fig-note" x="86" y="92" text-anchor="middle">20</text>
  <text class="fig-note" x="106" y="92" text-anchor="middle">9</text>
  <text class="fig-note" x="150" y="38" text-anchor="middle">−3</text>
  <text class="fig-note" x="150" y="56" text-anchor="middle">−1</text>
  <text class="fig-note" x="150" y="74" text-anchor="middle">−1</text>
  <text class="fig-note" x="150" y="92" text-anchor="middle">−1</text>
  <text class="fig-note" x="150" y="110" text-anchor="middle">−1</text>
  <text class="fig-note" x="196" y="56" text-anchor="middle">−7</text>
  <text class="fig-text" x="196" y="74" text-anchor="middle">−24</text>
  <text class="fig-note" x="196" y="92" text-anchor="middle">−51</text>
  <text class="fig-note" x="272" y="56" text-anchor="middle">1.4</text>
  <text class="fig-text" x="272" y="74" text-anchor="middle">4.8</text>
  <text class="fig-note" x="272" y="92" text-anchor="middle">10.2</text>
  <text class="fig-note" x="130" y="74" text-anchor="middle">×</text>
  <text class="fig-note" x="171" y="74" text-anchor="middle">=</text>
  <path class="fig-line" d="M216 70 H250" marker-end="url(#gradient-arrow)"/>
  <text class="fig-note" x="233" y="62" text-anchor="middle">÷ −5</text>
  <text class="fig-note" x="66" y="134" text-anchor="middle">3 × 5</text>
  <text class="fig-note" x="150" y="134" text-anchor="middle">5 × 1</text>
  <text class="fig-note" x="196" y="134" text-anchor="middle">3 × 1</text>
  <text class="fig-note" x="272" y="134" text-anchor="middle">3 × 1</text>
  <text class="fig-note" x="150" y="156" text-anchor="middle">row 2 of Xᵀ times e:</text>
  <text class="fig-text" x="150" y="174" text-anchor="middle">−6 − 3 − 4 − 5 − 6 = −24</text>
</svg>
```

```html figure=step1
<svg viewBox="0 0 300 206" role="img" aria-label="Step 1 as a table. With w = (0, 0) every prediction is 0, so the errors are 2, 4 and 5, their squares 4, 16 and 25, and the errors times x are 2, 8 and 15. The sums are 11, 45 and 25. J is 45 over 6, 7.5. The gradient is minus 11 and minus 25 over 3: minus 3.667 and minus 8.333. The new w, highlighted, is 0.367 and 0.833.">
  <style>.step1-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">step 1: w = (0, 0)</text>
  <text class="fig-note" x="28" y="40" text-anchor="middle">x</text>
  <text class="fig-note" x="70" y="40" text-anchor="middle">y</text>
  <text class="fig-note" x="118" y="40" text-anchor="middle">ŷ</text>
  <text class="fig-text" x="168" y="40" text-anchor="middle">e</text>
  <text class="fig-note" x="218" y="40" text-anchor="middle">e²</text>
  <text class="fig-text" x="266" y="40" text-anchor="middle">e·x</text>
  <path class="fig-line" d="M8 48 H292"/>
  <text class="fig-note" x="28" y="66" text-anchor="middle">1</text>
  <text class="fig-note" x="70" y="66" text-anchor="middle">2</text>
  <text class="fig-note" x="118" y="66" text-anchor="middle">0</text>
  <text class="fig-note" x="168" y="66" text-anchor="middle">2</text>
  <text class="fig-note" x="218" y="66" text-anchor="middle">4</text>
  <text class="fig-note" x="266" y="66" text-anchor="middle">2</text>
  <text class="fig-note" x="28" y="84" text-anchor="middle">2</text>
  <text class="fig-note" x="70" y="84" text-anchor="middle">4</text>
  <text class="fig-note" x="118" y="84" text-anchor="middle">0</text>
  <text class="fig-note" x="168" y="84" text-anchor="middle">4</text>
  <text class="fig-note" x="218" y="84" text-anchor="middle">16</text>
  <text class="fig-note" x="266" y="84" text-anchor="middle">8</text>
  <text class="fig-note" x="28" y="102" text-anchor="middle">3</text>
  <text class="fig-note" x="70" y="102" text-anchor="middle">5</text>
  <text class="fig-note" x="118" y="102" text-anchor="middle">0</text>
  <text class="fig-note" x="168" y="102" text-anchor="middle">5</text>
  <text class="fig-note" x="218" y="102" text-anchor="middle">25</text>
  <text class="fig-note" x="266" y="102" text-anchor="middle">15</text>
  <path class="fig-line" d="M8 112 H292"/>
  <text class="fig-note" x="8" y="130">sum</text>
  <text class="fig-text" x="168" y="130" text-anchor="middle">11</text>
  <text class="fig-text" x="218" y="130" text-anchor="middle">45</text>
  <text class="fig-text" x="266" y="130" text-anchor="middle">25</text>
  <text class="fig-note" x="8" y="154">J = 45 / 6 = 7.5</text>
  <text class="fig-note" x="8" y="174">gradient = (−3.667, −8.333)</text>
  <rect class="step1-hi" x="4" y="182" width="170" height="20" rx="3"/>
  <text class="fig-text" x="12" y="196">new w = (0.367, 0.833)</text>
</svg>
```

```html figure=step2
<svg viewBox="0 0 300 206" role="img" aria-label="Step 2 as a table, same layout. With w = (0.367, 0.833) the predictions are 1.200, 2.033 and 2.867, the errors 0.800, 1.967 and 2.133, their squares 0.640, 3.868 and 4.551, and the errors times x 0.800, 3.933 and 6.400. The sums are 4.900, 9.059 and 11.133. J is 1.510. The gradient is minus 1.633 and minus 3.711. The new w, highlighted, is 0.530 and 1.204.">
  <style>.step2-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">step 2: w = (0.367, 0.833)</text>
  <text class="fig-note" x="28" y="40" text-anchor="middle">x</text>
  <text class="fig-note" x="70" y="40" text-anchor="middle">y</text>
  <text class="fig-note" x="118" y="40" text-anchor="middle">ŷ</text>
  <text class="fig-text" x="168" y="40" text-anchor="middle">e</text>
  <text class="fig-note" x="218" y="40" text-anchor="middle">e²</text>
  <text class="fig-text" x="266" y="40" text-anchor="middle">e·x</text>
  <path class="fig-line" d="M8 48 H292"/>
  <text class="fig-note" x="28" y="66" text-anchor="middle">1</text>
  <text class="fig-note" x="70" y="66" text-anchor="middle">2</text>
  <text class="fig-note" x="118" y="66" text-anchor="middle">1.200</text>
  <text class="fig-note" x="168" y="66" text-anchor="middle">0.800</text>
  <text class="fig-note" x="218" y="66" text-anchor="middle">0.640</text>
  <text class="fig-note" x="266" y="66" text-anchor="middle">0.800</text>
  <text class="fig-note" x="28" y="84" text-anchor="middle">2</text>
  <text class="fig-note" x="70" y="84" text-anchor="middle">4</text>
  <text class="fig-note" x="118" y="84" text-anchor="middle">2.033</text>
  <text class="fig-note" x="168" y="84" text-anchor="middle">1.967</text>
  <text class="fig-note" x="218" y="84" text-anchor="middle">3.868</text>
  <text class="fig-note" x="266" y="84" text-anchor="middle">3.933</text>
  <text class="fig-note" x="28" y="102" text-anchor="middle">3</text>
  <text class="fig-note" x="70" y="102" text-anchor="middle">5</text>
  <text class="fig-note" x="118" y="102" text-anchor="middle">2.867</text>
  <text class="fig-note" x="168" y="102" text-anchor="middle">2.133</text>
  <text class="fig-note" x="218" y="102" text-anchor="middle">4.551</text>
  <text class="fig-note" x="266" y="102" text-anchor="middle">6.400</text>
  <path class="fig-line" d="M8 112 H292"/>
  <text class="fig-note" x="8" y="130">sum</text>
  <text class="fig-text" x="168" y="130" text-anchor="middle">4.900</text>
  <text class="fig-text" x="218" y="130" text-anchor="middle">9.059</text>
  <text class="fig-text" x="266" y="130" text-anchor="middle">11.133</text>
  <text class="fig-note" x="8" y="154">J = 9.059 / 6 = 1.510</text>
  <text class="fig-note" x="8" y="174">gradient = (−1.633, −3.711)</text>
  <rect class="step2-hi" x="4" y="182" width="170" height="20" rx="3"/>
  <text class="fig-text" x="12" y="196">new w = (0.530, 1.204)</text>
</svg>
```

```html figure=lines
<svg viewBox="0 0 300 268" role="img" aria-label="Four small plots on the same axes, each with the three houses as dots at size 1, 2, 3 and price 2, 4, 5. Start: w = (0, 0), the line lies flat on zero and the errors are long; J = 7.5. After step 1 the line has risen and tilted; J = 1.510. After step 2 it is closer; J = 0.322. The best line, 0.667 plus 1.5 times size, passes close to all three; J = 0.028. The error of each house is drawn as a line with end ticks from the dot to the line, except where it is too short to see: house 1 after step 2, and houses 1 and 3 on the best line.">
  <style>.lines-fit { fill: none; stroke: var(--accent); stroke-width: 1.5; } .lines-dot { fill: var(--fg); } .lines-err { fill: none; stroke: var(--muted); }</style>
  <text class="fig-note" x="10" y="16">start: J = 7.5</text>
  <path class="fig-line" d="M22 28 V116 H146"/>
  <path class="lines-fit" d="M22.0 116.0 L142.0 116.0"/>
  <path class="lines-err" d="M52.0 89.0 V116.0 M49.0 89.0 H55.0 M49.0 116.0 H55.0"/>
  <circle class="lines-dot" cx="52.0" cy="89.0" r="3"/>
  <path class="lines-err" d="M82.0 62.0 V116.0 M79.0 62.0 H85.0 M79.0 116.0 H85.0"/>
  <circle class="lines-dot" cx="82.0" cy="62.0" r="3"/>
  <path class="lines-err" d="M112.0 48.5 V116.0 M109.0 48.5 H115.0 M109.0 116.0 H115.0"/>
  <circle class="lines-dot" cx="112.0" cy="48.5" r="3"/>
  <text class="fig-note" x="156" y="16">step 1: J = 1.510</text>
  <path class="fig-line" d="M168 28 V116 H292"/>
  <path class="lines-fit" d="M168.0 111.0 L288.0 66.0"/>
  <path class="lines-err" d="M198.0 89.0 V99.8 M195.0 89.0 H201.0 M195.0 99.8 H201.0"/>
  <circle class="lines-dot" cx="198.0" cy="89.0" r="3"/>
  <path class="lines-err" d="M228.0 62.0 V88.5 M225.0 62.0 H231.0 M225.0 88.5 H231.0"/>
  <circle class="lines-dot" cx="228.0" cy="62.0" r="3"/>
  <path class="lines-err" d="M258.0 48.5 V77.3 M255.0 48.5 H261.0 M255.0 77.3 H261.0"/>
  <circle class="lines-dot" cx="258.0" cy="48.5" r="3"/>
  <text class="fig-note" x="10" y="150">step 2: J = 0.322</text>
  <path class="fig-line" d="M22 162 V250 H146"/>
  <path class="lines-fit" d="M22.0 242.8 L142.0 177.8"/>
  <circle class="lines-dot" cx="52.0" cy="223.0" r="3"/>
  <path class="lines-err" d="M82.0 196.0 V210.3 M79.0 196.0 H85.0 M79.0 210.3 H85.0"/>
  <circle class="lines-dot" cx="82.0" cy="196.0" r="3"/>
  <path class="lines-err" d="M112.0 182.5 V194.1 M109.0 182.5 H115.0 M109.0 194.1 H115.0"/>
  <circle class="lines-dot" cx="112.0" cy="182.5" r="3"/>
  <text class="fig-text" x="156" y="150">best: J = 0.028</text>
  <path class="fig-line" d="M168 162 V250 H292"/>
  <path class="lines-fit" d="M168.0 241.0 L274.7 169.0"/>
  <circle class="lines-dot" cx="198.0" cy="223.0" r="3"/>
  <path class="lines-err" d="M228.0 196.0 V200.5 M225.0 196.0 H231.0 M225.0 200.5 H231.0"/>
  <circle class="lines-dot" cx="228.0" cy="196.0" r="3"/>
  <circle class="lines-dot" cx="258.0" cy="182.5" r="3"/>
</svg>
```

```html figure=walk
<svg viewBox="0 0 300 170" role="img" aria-label="A made-up cost with two weights, w0 across and w1 up, drawn as rings of equal cost, stretched into ellipses. A path of steps starts between the two outer rings, crosses each ring at a right angle, zigzags a little across the narrow direction, and stops short of the centre, which is marked best. Short lines join the labels start, stopped and best to their marks.">
  <style>.walk-ring { fill: none; stroke: var(--muted); stroke-opacity: 0.8; } .walk-path { fill: none; stroke: var(--accent); stroke-width: 1.5; } .walk-pt { fill: var(--accent); } .walk-stop { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .walk-best { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">two weights: rings</text>
  <ellipse class="walk-ring" cx="160" cy="92" rx="26.0" ry="9.2" transform="rotate(28.0 160 92)"/>
  <ellipse class="walk-ring" cx="160" cy="92" rx="52.0" ry="18.4" transform="rotate(28.0 160 92)"/>
  <ellipse class="walk-ring" cx="160" cy="92" rx="80.6" ry="28.5" transform="rotate(28.0 160 92)"/>
  <polygon class="walk-ring" points="261.0,145.7 259.0,148.6 256.2,151.1 252.7,153.1 248.4,154.7 243.5,155.8 238.0,156.3 231.9,156.5 225.2,156.1 218.0,155.2 210.4,153.8 202.4,152.0 194.1,149.7 185.5,147.0 176.7,143.9 167.8,140.4 158.9,136.5 149.9,132.2 141.0,127.7 132.3,122.9 123.8,117.8 115.5,112.6 107.6,107.2 100.1,101.6 93.1,96.0 86.5,90.4 80.5,84.8 75.2,79.2 70.4,73.8 66.4,68.5 63.0,63.3 60.4,58.4 58.6,53.7 57.5,49.4 57.2,45.3 57.7,41.6 59.0,38.3 61.0,35.4 63.8,32.9 67.3,30.9 71.6,29.3 76.5,28.2 82.0,27.7 88.1,27.5 94.8,27.9 102.0,28.8 109.6,30.2 117.6,32.0 125.9,34.3 134.5,37.0 143.3,40.1 152.2,43.6 161.1,47.5 170.1,51.8 179.0,56.3 187.7,61.1 196.2,66.2 204.5,71.4 212.4,76.8 219.9,82.4 226.9,88.0 233.5,93.6 239.5,99.2 244.8,104.8 249.6,110.2 253.6,115.5 257.0,120.7 259.6,125.6 261.4,130.3 262.5,134.6 262.8,138.7 262.3,142.4"/>
  <path class="fig-line" d="M53 33 H85 M120 131 L144.5 88.5 M166 87 L231 45"/>
  <path class="walk-path" d="M88.8 32.1 L90.2 68.2 L111.9 58.5 L116.9 73.8 L128.3 72.3 L133.0 79.3 L139.4 80.0 L142.9 83.5 L146.7 84.5"/>
  <circle class="walk-pt" cx="88.8" cy="32.1" r="2.5"/>
  <circle class="walk-pt" cx="90.2" cy="68.2" r="2.5"/>
  <circle class="walk-pt" cx="111.9" cy="58.5" r="2.5"/>
  <circle class="walk-pt" cx="116.9" cy="73.8" r="2.5"/>
  <circle class="walk-pt" cx="128.3" cy="72.3" r="2.5"/>
  <circle class="walk-pt" cx="133.0" cy="79.3" r="2.5"/>
  <circle class="walk-pt" cx="139.4" cy="80.0" r="2.5"/>
  <circle class="walk-pt" cx="142.9" cy="83.5" r="2.5"/>
  <circle class="walk-stop" cx="146.7" cy="84.5" r="4"/>
  <path class="walk-best" d="M156 88 L164 96 M156 96 L164 88"/>
  <text class="fig-note" x="50" y="37" text-anchor="end">start</text>
  <text class="fig-text" x="84" y="142">stopped</text>
  <text class="fig-text" x="234" y="45">best</text>
  <path class="fig-line" d="M20 158 H60"/>
  <text class="fig-note" x="66" y="162">w<tspan dy="3">0</tspan><tspan dy="-3"></tspan></text>
  <path class="fig-line" d="M20 158 V118"/>
  <text class="fig-note" x="20" y="112" text-anchor="middle">w<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
</svg>
```

```html figure=graph
<svg viewBox="0 0 300 268" role="img" aria-label="One step of batch gradient descent as a chain of four boxes from top to bottom: w and X, then y-hat = Xw, then e = y minus y-hat, with y coming in from the data, then J = the squared length of e over 2N. Solid arrows on the left run forward, down the chain. Dashed arrows on the right run backward, up the chain, each labelled with the factor it multiplies by: e over N from J to e, minus 1 from e to y-hat, X transpose from y-hat to w. They end at the gradient, minus X transpose e over N, highlighted. Below: the update, w minus the learning rate times the gradient.">
  <style>.graph-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; } .graph-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .graph-tip { fill: var(--accent); }</style>
  <defs><marker id="graph-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="graph-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="graph-tip" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="graph-b0" x="20.5" y="28.5" width="132" height="26" rx="4"/>
  <text class="fig-note" x="86.5" y="45.5" text-anchor="middle">w and X</text>
  <rect class="fig-box" id="graph-b1" x="20.5" y="80.5" width="132" height="26" rx="4"/>
  <text class="fig-note" x="86.5" y="97.5" text-anchor="middle">ŷ = Xw</text>
  <rect class="fig-box" id="graph-b2" x="20.5" y="132.5" width="132" height="26" rx="4"/>
  <text class="fig-note" x="86.5" y="149.5" text-anchor="middle">e = y − ŷ</text>
  <rect class="fig-box" id="graph-b3" x="20.5" y="184.5" width="132" height="26" rx="4"/>
  <text class="fig-note" x="86.5" y="201.5" text-anchor="middle">J = ‖e‖² / (2N)</text>
  <text class="fig-note" x="40" y="16" text-anchor="middle">forward</text>
  <text class="fig-note" x="132" y="16" text-anchor="middle">backward</text>
  <path class="fig-line" d="M50.5 54.5 V80.5" marker-end="url(#graph-arrow)" data-to="graph-b1"/>
  <path class="graph-back" d="M121.5 80.5 V54.5" marker-end="url(#graph-head)" data-to="graph-b0"/>
  <path class="fig-line" d="M50.5 106.5 V132.5" marker-end="url(#graph-arrow)" data-to="graph-b2"/>
  <path class="graph-back" d="M121.5 132.5 V106.5" marker-end="url(#graph-head)" data-to="graph-b1"/>
  <path class="fig-line" d="M50.5 158.5 V184.5" marker-end="url(#graph-arrow)" data-to="graph-b3"/>
  <path class="graph-back" d="M121.5 184.5 V158.5" marker-end="url(#graph-head)" data-to="graph-b2"/>
  <text class="fig-text" x="130" y="71">× Xᵀ</text>
  <text class="fig-text" x="130" y="123">× (−1)</text>
  <text class="fig-text" x="130" y="175">× e / N</text>
  <path class="fig-line" d="M236 145.5 H152.5" marker-end="url(#graph-arrow)" data-to="graph-b2"/>
  <text class="fig-note" x="242" y="149.5">y</text>
  <path class="graph-back" d="M152.5 41.5 H196" marker-end="url(#graph-head)" data-to="graph-g"/>
  <rect class="graph-hi" id="graph-g" x="196.5" y="28.5" width="94" height="26" rx="4"/>
  <text class="fig-text" x="243.5" y="45.5" text-anchor="middle">−Xᵀe / N</text>
  <text class="fig-note" x="243.5" y="16" text-anchor="middle">gradient</text>
  <path class="fig-line" d="M8 228 H292"/>
  <text class="fig-note" x="150" y="252" text-anchor="middle">update: w − rate × gradient</text>
</svg>
```
