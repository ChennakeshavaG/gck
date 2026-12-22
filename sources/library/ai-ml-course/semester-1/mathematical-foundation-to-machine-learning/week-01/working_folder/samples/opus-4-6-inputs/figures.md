## Figures

```html figure=evenodd
<svg viewBox="0 0 300 200" role="img" aria-label="A table of the numbers 1 to 8 and whether each is even. Rows 1 to 6 are marked train: 1 no, 2 yes, 3 no, 4 yes, 5 no, 6 yes. Rows 7 and 8 are marked test and their answers are question marks.">
  <style>.evenodd-hide { fill: var(--surface); stroke: var(--accent); }</style>
  <rect class="evenodd-hide" x="172" y="151" width="76" height="40" rx="4" pointer-events="none"/>
  <text class="fig-note" x="130" y="18" text-anchor="middle">number</text>
  <text class="fig-note" x="210" y="18" text-anchor="middle">even?</text>
  <path class="fig-line" d="M70 26 H260"/>
  <g data-item><text class="fig-note" x="130" y="44" text-anchor="middle">1</text><text class="fig-note" x="210" y="44" text-anchor="middle">no</text></g>
  <g data-item><text class="fig-note" x="130" y="64" text-anchor="middle">2</text><text class="fig-note" x="210" y="64" text-anchor="middle">yes</text></g>
  <g data-item><text class="fig-note" x="130" y="84" text-anchor="middle">3</text><text class="fig-note" x="210" y="84" text-anchor="middle">no</text></g>
  <g data-item><text class="fig-note" x="130" y="104" text-anchor="middle">4</text><text class="fig-note" x="210" y="104" text-anchor="middle">yes</text></g>
  <g data-item><text class="fig-note" x="130" y="124" text-anchor="middle">5</text><text class="fig-note" x="210" y="124" text-anchor="middle">no</text></g>
  <g data-item><text class="fig-note" x="130" y="144" text-anchor="middle">6</text><text class="fig-note" x="210" y="144" text-anchor="middle">yes</text></g>
  <g data-item><text class="fig-note" x="130" y="164" text-anchor="middle">7</text><text class="fig-text" x="210" y="164" text-anchor="middle">?</text></g>
  <g data-item><text class="fig-note" x="130" y="184" text-anchor="middle">8</text><text class="fig-text" x="210" y="184" text-anchor="middle">?</text></g>
  <path class="fig-line" d="M66 33 H60 V147 H66"/>
  <text class="fig-note" x="54" y="94" text-anchor="end">train</text>
  <path class="fig-line" d="M66 153 H60 V189 H66"/>
  <text class="fig-note" x="54" y="175" text-anchor="end">test</text>
</svg>
```

```html figure=matrix
<svg viewBox="0 0 300 182" role="img" aria-label="The numbers 1 to 8 and their labels 0, 1, 0, 1, 0, 1, 0, 1 as a matrix of 8 rows and 2 columns. The first column is the feature, the second the label. Row 3 is marked as one case. Rows 1 to 6 are marked train and rows 7 and 8 test.">
  <style>.matrix-row { fill: var(--surface); stroke: var(--accent); } .matrix-split { fill: none; stroke: var(--muted); stroke-dasharray: 3 3; }</style>
  <rect class="matrix-row" x="112" y="64" width="80" height="17" rx="4" pointer-events="none"/>
  <text class="fig-note" x="128" y="16" text-anchor="middle">feature</text>
  <text class="fig-note" x="178" y="16" text-anchor="middle">label</text>
  <path class="fig-line" d="M110 26 H104 V174 H110"/>
  <path class="fig-line" d="M196 26 H202 V174 H196"/>
  <g data-item><text class="fig-note" x="128" y="40" text-anchor="middle">1</text><text class="fig-note" x="178" y="40" text-anchor="middle">0</text></g>
  <g data-item><text class="fig-note" x="128" y="58" text-anchor="middle">2</text><text class="fig-note" x="178" y="58" text-anchor="middle">1</text></g>
  <g data-item><text class="fig-text" x="128" y="76" text-anchor="middle">3</text><text class="fig-text" x="178" y="76" text-anchor="middle">0</text></g>
  <g data-item><text class="fig-note" x="128" y="94" text-anchor="middle">4</text><text class="fig-note" x="178" y="94" text-anchor="middle">1</text></g>
  <g data-item><text class="fig-note" x="128" y="112" text-anchor="middle">5</text><text class="fig-note" x="178" y="112" text-anchor="middle">0</text></g>
  <g data-item><text class="fig-note" x="128" y="130" text-anchor="middle">6</text><text class="fig-note" x="178" y="130" text-anchor="middle">1</text></g>
  <g data-item><text class="fig-note" x="128" y="148" text-anchor="middle">7</text><text class="fig-note" x="178" y="148" text-anchor="middle">0</text></g>
  <g data-item><text class="fig-note" x="128" y="166" text-anchor="middle">8</text><text class="fig-note" x="178" y="166" text-anchor="middle">1</text></g>
  <path class="matrix-split" d="M110 139 H196"/>
  <text class="fig-text" x="212" y="77">one case</text>
  <path class="fig-line" d="M94 29 H90 V134 H94"/>
  <text class="fig-note" x="84" y="85" text-anchor="end">train</text>
  <path class="fig-line" d="M94 141 H90 V170 H94"/>
  <text class="fig-note" x="84" y="160" text-anchor="end">test</text>
</svg>
```

```html figure=map
<svg viewBox="0 0 300 228" role="img" aria-label="The parts of the course and their use. Linear systems: find unknowns (this week, highlighted). Vector spaces and basis: redundant columns. Length and angle: similar columns. Decompositions and SVD: find structure. Approximation: compress data. Vector calculus and optimization: train by gradients. PCA and SVMs: fewer columns, and classify.">
  <style>.map-now { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="map-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="map-now" x="4" y="9" width="292" height="22" rx="4" pointer-events="none"/>
  <g data-item><text class="fig-text" x="8" y="24">linear systems</text><path class="fig-line" d="M146 20 H162" marker-end="url(#map-arrow)"/><text class="fig-text" x="168" y="24">find unknowns</text></g>
  <g data-item><text class="fig-note" x="8" y="52">vector spaces, basis</text><path class="fig-line" d="M146 48 H162" marker-end="url(#map-arrow)"/><text class="fig-note" x="168" y="52">redundant columns</text></g>
  <g data-item><text class="fig-note" x="8" y="80">length and angle</text><path class="fig-line" d="M146 76 H162" marker-end="url(#map-arrow)"/><text class="fig-note" x="168" y="80">similar columns</text></g>
  <g data-item><text class="fig-note" x="8" y="108">decompositions, SVD</text><path class="fig-line" d="M146 104 H162" marker-end="url(#map-arrow)"/><text class="fig-note" x="168" y="108">find structure</text></g>
  <g data-item><text class="fig-note" x="8" y="136">approximation</text><path class="fig-line" d="M146 132 H162" marker-end="url(#map-arrow)"/><text class="fig-note" x="168" y="136">compress data</text></g>
  <g data-item><text class="fig-note" x="8" y="164">vector calculus,<tspan x="8" y="177">optimization</tspan></text><path class="fig-line" d="M146 160 H162" marker-end="url(#map-arrow)"/><text class="fig-note" x="168" y="164">train by gradients</text></g>
  <g data-item><text class="fig-note" x="8" y="205">PCA, SVMs</text><path class="fig-line" d="M146 201 H162" marker-end="url(#map-arrow)"/><text class="fig-note" x="168" y="205">fewer columns,<tspan x="168" y="218">classify</tspan></text></g>
</svg>
```

```html figure=sales
<svg viewBox="0 0 300 134" role="img" aria-label="Sales on four days. Online, store and total: 12 plus 30 equals 42, 8 plus 25 equals 33, 20 plus 14 equals 34, 5 plus 40 equals 45. The total column is highlighted: it is online plus store in every row.">
  <style>.sales-sum { fill: var(--surface); stroke: var(--accent); }</style>
  <rect class="sales-sum" x="226" y="5" width="48" height="104" rx="4" pointer-events="none"/>
  <text class="fig-note" x="90" y="18" text-anchor="middle">online</text>
  <text class="fig-note" x="160" y="18" text-anchor="middle">store</text>
  <text class="fig-text" x="250" y="18" text-anchor="middle">total</text>
  <path class="fig-line" d="M8 26 H220"/>
  <g data-item><text class="fig-note" x="8" y="44">day 1</text><text class="fig-note" x="90" y="44" text-anchor="middle">12</text><text class="fig-note" x="125" y="44" text-anchor="middle">+</text><text class="fig-note" x="160" y="44" text-anchor="middle">30</text><text class="fig-note" x="205" y="44" text-anchor="middle">=</text><text class="fig-text" x="250" y="44" text-anchor="middle">42</text></g>
  <g data-item><text class="fig-note" x="8" y="64">day 2</text><text class="fig-note" x="90" y="64" text-anchor="middle">8</text><text class="fig-note" x="125" y="64" text-anchor="middle">+</text><text class="fig-note" x="160" y="64" text-anchor="middle">25</text><text class="fig-note" x="205" y="64" text-anchor="middle">=</text><text class="fig-text" x="250" y="64" text-anchor="middle">33</text></g>
  <g data-item><text class="fig-note" x="8" y="84">day 3</text><text class="fig-note" x="90" y="84" text-anchor="middle">20</text><text class="fig-note" x="125" y="84" text-anchor="middle">+</text><text class="fig-note" x="160" y="84" text-anchor="middle">14</text><text class="fig-note" x="205" y="84" text-anchor="middle">=</text><text class="fig-text" x="250" y="84" text-anchor="middle">34</text></g>
  <g data-item><text class="fig-note" x="8" y="104">day 4</text><text class="fig-note" x="90" y="104" text-anchor="middle">5</text><text class="fig-note" x="125" y="104" text-anchor="middle">+</text><text class="fig-note" x="160" y="104" text-anchor="middle">40</text><text class="fig-note" x="205" y="104" text-anchor="middle">=</text><text class="fig-text" x="250" y="104" text-anchor="middle">45</text></g>
  <text class="fig-note" x="292" y="128" text-anchor="end">total = online + store</text>
</svg>
```

```html figure=lowrank
<svg viewBox="0 0 300 136" role="img" aria-label="Three 5 by 5 grids of numbers from 0 to 9, each cell shaded by its number. Rank 1 is a blur and stores 10 numbers. Rank 2 has the walls and door right and the roof blurred, and stores 20. The full picture, a house, has rank 3 and 25 numbers.">
  <style>.lowrank-cell { stroke: var(--line); fill: var(--fg); } .lowrank-on { fill: var(--bg); }</style>
  <text class="fig-text" x="48" y="16" text-anchor="middle">rank 1</text>
  <g data-count="25"><rect data-item class="lowrank-cell" x="8" y="26" width="16" height="16" fill-opacity="0.11"/><rect data-item class="lowrank-cell" x="24" y="26" width="16" height="16" fill-opacity="0.22"/><rect data-item class="lowrank-cell" x="40" y="26" width="16" height="16" fill-opacity="0.22"/><rect data-item class="lowrank-cell" x="56" y="26" width="16" height="16" fill-opacity="0.22"/><rect data-item class="lowrank-cell" x="72" y="26" width="16" height="16" fill-opacity="0.11"/><rect data-item class="lowrank-cell" x="8" y="42" width="16" height="16" fill-opacity="0.33"/><rect data-item class="lowrank-cell" x="24" y="42" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="40" y="42" width="16" height="16" fill-opacity="0.67"/><rect data-item class="lowrank-cell" x="56" y="42" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="72" y="42" width="16" height="16" fill-opacity="0.33"/><rect data-item class="lowrank-cell" x="8" y="58" width="16" height="16" fill-opacity="0.44"/><rect data-item class="lowrank-cell" x="24" y="58" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="40" y="58" width="16" height="16" fill-opacity="0.89"/><rect data-item class="lowrank-cell" x="56" y="58" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="72" y="58" width="16" height="16" fill-opacity="0.44"/><rect data-item class="lowrank-cell" x="8" y="74" width="16" height="16" fill-opacity="0.22"/><rect data-item class="lowrank-cell" x="24" y="74" width="16" height="16" fill-opacity="0.78"/><rect data-item class="lowrank-cell" x="40" y="74" width="16" height="16" fill-opacity="0.56"/><rect data-item class="lowrank-cell" x="56" y="74" width="16" height="16" fill-opacity="0.78"/><rect data-item class="lowrank-cell" x="72" y="74" width="16" height="16" fill-opacity="0.22"/><rect data-item class="lowrank-cell" x="8" y="90" width="16" height="16" fill-opacity="0.22"/><rect data-item class="lowrank-cell" x="24" y="90" width="16" height="16" fill-opacity="0.78"/><rect data-item class="lowrank-cell" x="40" y="90" width="16" height="16" fill-opacity="0.56"/><rect data-item class="lowrank-cell" x="56" y="90" width="16" height="16" fill-opacity="0.78"/><rect data-item class="lowrank-cell" x="72" y="90" width="16" height="16" fill-opacity="0.22"/></g>
  <text class="fig-note" x="16" y="38" text-anchor="middle">1</text>
  <text class="fig-note" x="32" y="38" text-anchor="middle">2</text>
  <text class="fig-note" x="48" y="38" text-anchor="middle">2</text>
  <text class="fig-note" x="64" y="38" text-anchor="middle">2</text>
  <text class="fig-note" x="80" y="38" text-anchor="middle">1</text>
  <text class="fig-text" x="16" y="54" text-anchor="middle">3</text>
  <text class="fig-note lowrank-on" x="32" y="54" text-anchor="middle">9</text>
  <text class="fig-note lowrank-on" x="48" y="54" text-anchor="middle">6</text>
  <text class="fig-note lowrank-on" x="64" y="54" text-anchor="middle">9</text>
  <text class="fig-text" x="80" y="54" text-anchor="middle">3</text>
  <text class="fig-text" x="16" y="70" text-anchor="middle">4</text>
  <text class="fig-note lowrank-on" x="32" y="70" text-anchor="middle">9</text>
  <text class="fig-note lowrank-on" x="48" y="70" text-anchor="middle">8</text>
  <text class="fig-note lowrank-on" x="64" y="70" text-anchor="middle">9</text>
  <text class="fig-text" x="80" y="70" text-anchor="middle">4</text>
  <text class="fig-note" x="16" y="86" text-anchor="middle">2</text>
  <text class="fig-note lowrank-on" x="32" y="86" text-anchor="middle">7</text>
  <text class="fig-note lowrank-on" x="48" y="86" text-anchor="middle">5</text>
  <text class="fig-note lowrank-on" x="64" y="86" text-anchor="middle">7</text>
  <text class="fig-note" x="80" y="86" text-anchor="middle">2</text>
  <text class="fig-note" x="16" y="102" text-anchor="middle">2</text>
  <text class="fig-note lowrank-on" x="32" y="102" text-anchor="middle">7</text>
  <text class="fig-note lowrank-on" x="48" y="102" text-anchor="middle">5</text>
  <text class="fig-note lowrank-on" x="64" y="102" text-anchor="middle">7</text>
  <text class="fig-note" x="80" y="102" text-anchor="middle">2</text>
  <text class="fig-note" x="48" y="126" text-anchor="middle">10 numbers</text>
  <text class="fig-text" x="150" y="16" text-anchor="middle">rank 2</text>
  <g data-count="25"><rect data-item class="lowrank-cell" x="110" y="26" width="16" height="16" fill-opacity="0.33"/><rect data-item class="lowrank-cell" x="126" y="26" width="16" height="16" fill-opacity="0.00"/><rect data-item class="lowrank-cell" x="142" y="26" width="16" height="16" fill-opacity="0.67"/><rect data-item class="lowrank-cell" x="158" y="26" width="16" height="16" fill-opacity="0.00"/><rect data-item class="lowrank-cell" x="174" y="26" width="16" height="16" fill-opacity="0.33"/><rect data-item class="lowrank-cell" x="110" y="42" width="16" height="16" fill-opacity="0.33"/><rect data-item class="lowrank-cell" x="126" y="42" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="142" y="42" width="16" height="16" fill-opacity="0.67"/><rect data-item class="lowrank-cell" x="158" y="42" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="174" y="42" width="16" height="16" fill-opacity="0.33"/><rect data-item class="lowrank-cell" x="110" y="58" width="16" height="16" fill-opacity="0.67"/><rect data-item class="lowrank-cell" x="126" y="58" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="142" y="58" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="158" y="58" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="174" y="58" width="16" height="16" fill-opacity="0.67"/><rect data-item class="lowrank-cell" x="110" y="74" width="16" height="16" fill-opacity="0.00"/><rect data-item class="lowrank-cell" x="126" y="74" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="142" y="74" width="16" height="16" fill-opacity="0.00"/><rect data-item class="lowrank-cell" x="158" y="74" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="174" y="74" width="16" height="16" fill-opacity="0.00"/><rect data-item class="lowrank-cell" x="110" y="90" width="16" height="16" fill-opacity="0.00"/><rect data-item class="lowrank-cell" x="126" y="90" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="142" y="90" width="16" height="16" fill-opacity="0.00"/><rect data-item class="lowrank-cell" x="158" y="90" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="174" y="90" width="16" height="16" fill-opacity="0.00"/></g>
  <text class="fig-text" x="118" y="38" text-anchor="middle">3</text>
  <text class="fig-note" x="134" y="38" text-anchor="middle">0</text>
  <text class="fig-note lowrank-on" x="150" y="38" text-anchor="middle">6</text>
  <text class="fig-note" x="166" y="38" text-anchor="middle">0</text>
  <text class="fig-text" x="182" y="38" text-anchor="middle">3</text>
  <text class="fig-text" x="118" y="54" text-anchor="middle">3</text>
  <text class="fig-note lowrank-on" x="134" y="54" text-anchor="middle">9</text>
  <text class="fig-note lowrank-on" x="150" y="54" text-anchor="middle">6</text>
  <text class="fig-note lowrank-on" x="166" y="54" text-anchor="middle">9</text>
  <text class="fig-text" x="182" y="54" text-anchor="middle">3</text>
  <text class="fig-note lowrank-on" x="118" y="70" text-anchor="middle">6</text>
  <text class="fig-note lowrank-on" x="134" y="70" text-anchor="middle">9</text>
  <text class="fig-note lowrank-on" x="150" y="70" text-anchor="middle">9</text>
  <text class="fig-note lowrank-on" x="166" y="70" text-anchor="middle">9</text>
  <text class="fig-note lowrank-on" x="182" y="70" text-anchor="middle">6</text>
  <text class="fig-note" x="118" y="86" text-anchor="middle">0</text>
  <text class="fig-note lowrank-on" x="134" y="86" text-anchor="middle">9</text>
  <text class="fig-note" x="150" y="86" text-anchor="middle">0</text>
  <text class="fig-note lowrank-on" x="166" y="86" text-anchor="middle">9</text>
  <text class="fig-note" x="182" y="86" text-anchor="middle">0</text>
  <text class="fig-note" x="118" y="102" text-anchor="middle">0</text>
  <text class="fig-note lowrank-on" x="134" y="102" text-anchor="middle">9</text>
  <text class="fig-note" x="150" y="102" text-anchor="middle">0</text>
  <text class="fig-note lowrank-on" x="166" y="102" text-anchor="middle">9</text>
  <text class="fig-note" x="182" y="102" text-anchor="middle">0</text>
  <text class="fig-note" x="150" y="126" text-anchor="middle">20 numbers</text>
  <text class="fig-text" x="252" y="16" text-anchor="middle">full: rank 3</text>
  <g data-count="25"><rect data-item class="lowrank-cell" x="212" y="26" width="16" height="16" fill-opacity="0.00"/><rect data-item class="lowrank-cell" x="228" y="26" width="16" height="16" fill-opacity="0.00"/><rect data-item class="lowrank-cell" x="244" y="26" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="260" y="26" width="16" height="16" fill-opacity="0.00"/><rect data-item class="lowrank-cell" x="276" y="26" width="16" height="16" fill-opacity="0.00"/><rect data-item class="lowrank-cell" x="212" y="42" width="16" height="16" fill-opacity="0.00"/><rect data-item class="lowrank-cell" x="228" y="42" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="244" y="42" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="260" y="42" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="276" y="42" width="16" height="16" fill-opacity="0.00"/><rect data-item class="lowrank-cell" x="212" y="58" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="228" y="58" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="244" y="58" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="260" y="58" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="276" y="58" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="212" y="74" width="16" height="16" fill-opacity="0.00"/><rect data-item class="lowrank-cell" x="228" y="74" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="244" y="74" width="16" height="16" fill-opacity="0.00"/><rect data-item class="lowrank-cell" x="260" y="74" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="276" y="74" width="16" height="16" fill-opacity="0.00"/><rect data-item class="lowrank-cell" x="212" y="90" width="16" height="16" fill-opacity="0.00"/><rect data-item class="lowrank-cell" x="228" y="90" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="244" y="90" width="16" height="16" fill-opacity="0.00"/><rect data-item class="lowrank-cell" x="260" y="90" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="276" y="90" width="16" height="16" fill-opacity="0.00"/></g>
  <text class="fig-note" x="220" y="38" text-anchor="middle">0</text>
  <text class="fig-note" x="236" y="38" text-anchor="middle">0</text>
  <text class="fig-note lowrank-on" x="252" y="38" text-anchor="middle">9</text>
  <text class="fig-note" x="268" y="38" text-anchor="middle">0</text>
  <text class="fig-note" x="284" y="38" text-anchor="middle">0</text>
  <text class="fig-note" x="220" y="54" text-anchor="middle">0</text>
  <text class="fig-note lowrank-on" x="236" y="54" text-anchor="middle">9</text>
  <text class="fig-note lowrank-on" x="252" y="54" text-anchor="middle">9</text>
  <text class="fig-note lowrank-on" x="268" y="54" text-anchor="middle">9</text>
  <text class="fig-note" x="284" y="54" text-anchor="middle">0</text>
  <text class="fig-note lowrank-on" x="220" y="70" text-anchor="middle">9</text>
  <text class="fig-note lowrank-on" x="236" y="70" text-anchor="middle">9</text>
  <text class="fig-note lowrank-on" x="252" y="70" text-anchor="middle">9</text>
  <text class="fig-note lowrank-on" x="268" y="70" text-anchor="middle">9</text>
  <text class="fig-note lowrank-on" x="284" y="70" text-anchor="middle">9</text>
  <text class="fig-note" x="220" y="86" text-anchor="middle">0</text>
  <text class="fig-note lowrank-on" x="236" y="86" text-anchor="middle">9</text>
  <text class="fig-note" x="252" y="86" text-anchor="middle">0</text>
  <text class="fig-note lowrank-on" x="268" y="86" text-anchor="middle">9</text>
  <text class="fig-note" x="284" y="86" text-anchor="middle">0</text>
  <text class="fig-note" x="220" y="102" text-anchor="middle">0</text>
  <text class="fig-note lowrank-on" x="236" y="102" text-anchor="middle">9</text>
  <text class="fig-note" x="252" y="102" text-anchor="middle">0</text>
  <text class="fig-note lowrank-on" x="268" y="102" text-anchor="middle">9</text>
  <text class="fig-note" x="284" y="102" text-anchor="middle">0</text>
  <text class="fig-note" x="252" y="126" text-anchor="middle">25 numbers</text>
</svg>
```
