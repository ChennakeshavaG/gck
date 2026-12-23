## Figures

```html figure=net
<svg viewBox="0 0 300 276" role="img" aria-label="The 2-3-2 network drawn left to right. Inputs x1 = 1.0 and x2 = 0.5. A bias node holding 1 sits above the inputs and is joined to the three hidden neurons h1, h2, h3; a second bias node holding 1 sits above the hidden layer and is joined to the two output neurons o1 and o2. Every input is joined to every hidden neuron, and every hidden neuron to every output. The targets are y = 1 for o1 and y = 0 for o2. Between the input and hidden layers the weights form W[1], 3 by 2; between the hidden and output layers, W[2], 2 by 3.">
  <style>.net-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .net-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; }</style>
  <defs><marker id="net-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="net-wire" d="M70.4 112.5 L139.6 89.5 M70.4 119.5 L139.6 142.5 M67.8 123.8 L142.2 198.2 M67.8 168.2 L142.2 93.8 M70.4 172.5 L139.6 149.5 M70.4 179.5 L139.6 202.5 M160.1 90.5 L229.9 121.5 M157.4 94.2 L232.6 177.8 M160.7 143.6 L229.3 128.4 M160.1 150.5 L229.9 181.5 M158.2 198.7 L231.8 133.3 M160.7 203.6 L229.3 188.4 M70.4 59.5 L139.6 82.5 M67.8 63.8 L142.2 138.2 M65.7 65.4 L144.3 196.6 M157.5 38 L232.5 118 M155.5 39.5 L234.5 176.5"/>
  <circle class="net-node" cx="60" cy="116" r="11"/>
  <circle class="net-node" cx="60" cy="176" r="11"/>
  <circle class="net-node" cx="150" cy="86" r="11"/>
  <circle class="net-node" cx="150" cy="146" r="11"/>
  <circle class="net-node" cx="150" cy="206" r="11"/>
  <circle class="net-node" cx="240" cy="126" r="11"/>
  <circle class="net-node" cx="240" cy="186" r="11"/>
  <circle class="net-node" cx="60" cy="56" r="11"/>
  <text class="fig-note" x="60" y="60" text-anchor="middle">1</text>
  <circle class="net-node" cx="150" cy="30" r="11"/>
  <text class="fig-note" x="150" y="34" text-anchor="middle">1</text>
  <text class="fig-note" x="44" y="60" text-anchor="end">bias</text>
  <text class="fig-note" x="134" y="34" text-anchor="end">bias</text>
  <text class="fig-note" x="59" y="120" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="59" y="180" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="149" y="90" text-anchor="middle">h<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="149" y="150" text-anchor="middle">h<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="149" y="210" text-anchor="middle">h<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="239" y="130" text-anchor="middle">o<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="239" y="190" text-anchor="middle">o<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="44" y="120" text-anchor="end">1.0</text>
  <text class="fig-note" x="44" y="180" text-anchor="end">0.5</text>
  <text class="fig-note" x="256" y="130">y = 1</text>
  <text class="fig-note" x="256" y="190">y = 0</text>
  <text class="fig-note" x="105" y="236" text-anchor="middle">W[1]: 3 by 2</text>
  <text class="fig-note" x="195" y="236" text-anchor="middle">W[2]: 2 by 3</text>
  <path class="fig-line" d="M60 250 H240" marker-end="url(#net-arrow)"/>
  <text class="fig-note" x="150" y="268" text-anchor="middle">forward</text>
</svg>
```

```html figure=rows
<svg viewBox="0 0 300 204" role="img" aria-label="Left: inputs x1 and x2 joined to hidden neurons h1, h2, h3. The two lines into h1 are highlighted and carry the weights 0.5 from x1 and 0.2 from x2. Right: the matrix W[1] as a grid of 3 rows and 2 columns. Rows are labelled h1, h2, h3, the neuron the weights go to; columns are labelled x1 and x2, the input they come from. Row 1, 0.5 and 0.2, is highlighted: it holds the two weights into h1. The other rows are -0.3, 0.8 and 0.1, -0.4.">
  <style>.rows-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .rows-hot { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .rows-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.45; } .rows-wire-hot { fill: none; stroke: var(--accent); stroke-width: 1.5; } .rows-cell { fill: var(--surface); stroke: var(--muted); } .rows-cell-hot { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); } .rows-back { fill: var(--bg); }</style>
  <path class="rows-wire" d="M46.3 67.9 L105.7 90.1 M43.6 72 L108.4 140 M46.3 120.1 L105.7 97.9 M46.5 127.2 L105.5 144.8"/>
  <path class="rows-wire-hot" d="M46.5 60.8 L105.5 43.2 M43.6 116 L108.4 48"/>
  <circle class="rows-node" cx="36" cy="64" r="11"/>
  <circle class="rows-node" cx="36" cy="124" r="11"/>
  <circle class="rows-hot" cx="116" cy="40" r="11"/>
  <circle class="rows-node" cx="116" cy="94" r="11"/>
  <circle class="rows-node" cx="116" cy="148" r="11"/>
  <text class="fig-note" x="35" y="68" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="35" y="128" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="115" y="44" text-anchor="middle">h<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="115" y="98" text-anchor="middle">h<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="115" y="152" text-anchor="middle">h<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <rect class="rows-back" x="57.6" y="42.9" width="24" height="16"/>
  <text class="fig-text" x="69.6" y="54.9" text-anchor="middle">0.5</text>
  <rect class="rows-back" x="84" y="50" width="24" height="16"/>
  <text class="fig-text" x="96" y="62" text-anchor="middle">0.2</text>
  <text class="fig-text" x="240" y="18" text-anchor="middle">W[1]</text>
  <text class="fig-note" x="218" y="36" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="262" y="36" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="184" y="62" text-anchor="end">h<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <rect class="rows-cell-hot" x="196.5" y="44.5" width="44" height="28"/>
  <text class="fig-text" x="218.5" y="62.5" text-anchor="middle">0.5</text>
  <rect class="rows-cell-hot" x="240.5" y="44.5" width="44" height="28"/>
  <text class="fig-text" x="262.5" y="62.5" text-anchor="middle">0.2</text>
  <text class="fig-note" x="184" y="90" text-anchor="end">h<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <rect class="rows-cell" x="196.5" y="72.5" width="44" height="28"/>
  <text class="fig-note" x="218.5" y="90.5" text-anchor="middle">−0.3</text>
  <rect class="rows-cell" x="240.5" y="72.5" width="44" height="28"/>
  <text class="fig-note" x="262.5" y="90.5" text-anchor="middle">0.8</text>
  <text class="fig-note" x="184" y="118" text-anchor="end">h<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <rect class="rows-cell" x="196.5" y="100.5" width="44" height="28"/>
  <text class="fig-note" x="218.5" y="118.5" text-anchor="middle">0.1</text>
  <rect class="rows-cell" x="240.5" y="100.5" width="44" height="28"/>
  <text class="fig-note" x="262.5" y="118.5" text-anchor="middle">−0.4</text>
  <text class="fig-note" x="292" y="180" text-anchor="end">row: neuron it goes to</text>
  <text class="fig-note" x="292" y="196" text-anchor="end">column: input it comes from</text>
</svg>
```

```html figure=matvec
<svg viewBox="0 0 300 172" role="img" aria-label="The product W[1] x plus b[1] laid out as grids. W[1] is 3 by 2: rows 0.5, 0.2; -0.3, 0.8; 0.1, -0.4. It multiplies the column x = 1.0, 0.5. The bias column b[1] = 0.1, -0.2, 0.3 is added, giving z[1] = 0.7, -0.1, 0.2. Row 1 of W[1], the column x, and the first entries of b[1] and z[1] are highlighted. Below: 0.5 times 1.0 plus 0.2 times 0.5 plus 0.1 equals 0.7.">
  <style>.matvec-cell { fill: var(--surface); stroke: var(--muted); } .matvec-hot { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); }</style>
  <text class="fig-note" x="48" y="30" text-anchor="middle">W[1]</text>
  <rect class="matvec-hot" x="8.5" y="40.5" width="40" height="26"/>
  <text class="fig-text" x="28.5" y="57.5" text-anchor="middle">0.5</text>
  <rect class="matvec-hot" x="48.5" y="40.5" width="40" height="26"/>
  <text class="fig-text" x="68.5" y="57.5" text-anchor="middle">0.2</text>
  <rect class="matvec-cell" x="8.5" y="66.5" width="40" height="26"/>
  <text class="fig-note" x="28.5" y="83.5" text-anchor="middle">−0.3</text>
  <rect class="matvec-cell" x="48.5" y="66.5" width="40" height="26"/>
  <text class="fig-note" x="68.5" y="83.5" text-anchor="middle">0.8</text>
  <rect class="matvec-cell" x="8.5" y="92.5" width="40" height="26"/>
  <text class="fig-note" x="28.5" y="109.5" text-anchor="middle">0.1</text>
  <rect class="matvec-cell" x="48.5" y="92.5" width="40" height="26"/>
  <text class="fig-note" x="68.5" y="109.5" text-anchor="middle">−0.4</text>
  <text class="fig-note" x="120" y="30" text-anchor="middle">x</text>
  <rect class="matvec-hot" x="100.5" y="40.5" width="40" height="26"/>
  <text class="fig-text" x="120.5" y="57.5" text-anchor="middle">1.0</text>
  <rect class="matvec-hot" x="100.5" y="66.5" width="40" height="26"/>
  <text class="fig-text" x="120.5" y="83.5" text-anchor="middle">0.5</text>
  <text class="fig-text" x="157" y="83.0" text-anchor="middle">+</text>
  <text class="fig-note" x="190" y="30" text-anchor="middle">b[1]</text>
  <rect class="matvec-hot" x="170.5" y="40.5" width="40" height="26"/>
  <text class="fig-text" x="190.5" y="57.5" text-anchor="middle">0.1</text>
  <rect class="matvec-cell" x="170.5" y="66.5" width="40" height="26"/>
  <text class="fig-note" x="190.5" y="83.5" text-anchor="middle">−0.2</text>
  <rect class="matvec-cell" x="170.5" y="92.5" width="40" height="26"/>
  <text class="fig-note" x="190.5" y="109.5" text-anchor="middle">0.3</text>
  <text class="fig-text" x="227" y="83.0" text-anchor="middle">=</text>
  <text class="fig-note" x="264" y="30" text-anchor="middle">z[1]</text>
  <rect class="matvec-hot" x="244.5" y="40.5" width="40" height="26"/>
  <text class="fig-text" x="264.5" y="57.5" text-anchor="middle">0.7</text>
  <rect class="matvec-cell" x="244.5" y="66.5" width="40" height="26"/>
  <text class="fig-note" x="264.5" y="83.5" text-anchor="middle">−0.1</text>
  <rect class="matvec-cell" x="244.5" y="92.5" width="40" height="26"/>
  <text class="fig-note" x="264.5" y="109.5" text-anchor="middle">0.2</text>
  <text class="fig-note" x="150" y="140" text-anchor="middle">row 1 times x, plus its bias:</text>
  <text class="fig-text" x="150" y="160" text-anchor="middle">0.5(1.0) + 0.2(0.5) + 0.1 = 0.7</text>
</svg>
```

```html figure=relu
<svg viewBox="0 0 300 244" role="img" aria-label="The network after ReLU. Inputs 1.0 and 0.5. Hidden neuron h1 has z = 0.7 and outputs 0.7. Hidden neuron h2, highlighted and marked off, has z = -0.1 and outputs 0; its two lines to the outputs are faded. Hidden neuron h3 has z = 0.2 and outputs 0.2. Lines from h1 and h3 to the outputs o1 and o2 are drawn normally.">
  <style>.relu-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .relu-off { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .relu-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .relu-gone { fill: none; stroke: var(--muted); stroke-opacity: 0.2; } .relu-back { fill: var(--bg); } .relu-word { fill: var(--accent); }</style>
  <path class="relu-wire" d="M49.4 91.8 L136.6 64.2 M49.5 99.8 L136.5 124.2 M46.5 105.2 L139.5 186.8 M46.5 150.8 L139.5 69.2 M49.5 156.2 L136.5 131.8 M49.4 164.2 L136.6 191.8 M163.4 64.1 L248.6 89.9 M160.4 69.4 L251.6 152.6 M160.4 186.6 L251.6 103.4 M163.4 191.9 L248.6 166.1"/>
  <path class="relu-gone" d="M163.4 123.9 L248.6 98.1 M163.4 132.1 L248.6 157.9"/>
  <circle class="relu-node" cx="36" cy="96" r="14"/>
  <circle class="relu-node" cx="36" cy="160" r="14"/>
  <circle class="relu-node" cx="262" cy="94" r="14"/>
  <circle class="relu-node" cx="262" cy="162" r="14"/>
  <circle class="relu-node" cx="150" cy="60" r="14"/>
  <circle class="relu-off" cx="150" cy="128" r="14"/>
  <circle class="relu-node" cx="150" cy="196" r="14"/>
  <text class="fig-note" x="36" y="100" text-anchor="middle">1.0</text>
  <text class="fig-note" x="36" y="164" text-anchor="middle">0.5</text>
  <text class="fig-text" x="150" y="64" text-anchor="middle">0.7</text>
  <text class="fig-note" x="150" y="36" text-anchor="middle">0.7</text>
  <text class="fig-text" x="150" y="132" text-anchor="middle">0</text>
  <text class="fig-note" x="150" y="104" text-anchor="middle">−0.1</text>
  <text class="fig-text" x="150" y="200" text-anchor="middle">0.2</text>
  <text class="fig-note" x="150" y="172" text-anchor="middle">0.2</text>
  <text class="fig-text relu-word" x="181" y="132">off</text>
  <text class="fig-note" x="261" y="98" text-anchor="middle">o<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="261" y="166" text-anchor="middle">o<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="36" y="232" text-anchor="middle">input</text>
  <text class="fig-note" x="150" y="232" text-anchor="middle">z above, ReLU(z) inside</text>
  <text class="fig-note" x="262" y="232" text-anchor="middle">output</text>
</svg>
```

```html figure=sig
<svg viewBox="0 0 300 226" role="img" aria-label="The sigmoid curve for z from -3 to 3, with the output from 0 to 1. Two rings sit near the middle of the S: o1 at z = 0.6 with output 0.646, and o2 at z = -0.02 with output 0.495. A measured line runs from o1 up to the target 1, length 0.354, and another from o2 down to the target 0, length 0.495.">
  <style>.sig-curve { fill: none; stroke: var(--fg); stroke-width: 1.5; } .sig-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 2; } .sig-gap { fill: none; stroke: var(--accent); stroke-width: 1.5; } .sig-guide { fill: none; stroke: var(--line); }</style>
  <rect class="sig-guide" x="40.5" y="28.5" width="244" height="160"/>
  <path class="sig-guide" d="M40 108 H284"/>
  <path class="sig-curve" d="M40 180.4 L44.1 179.7 L48.1 178.8 L52.2 177.9 L56.3 176.9 L60.3 175.9 L64.4 174.7 L68.5 173.4 L72.5 172 L76.6 170.5 L80.7 168.9 L84.7 167.2 L88.8 165.3 L92.9 163.3 L96.9 161.1 L101 158.8 L105.1 156.3 L109.1 153.7 L113.2 151 L117.3 148 L121.3 145 L125.4 141.8 L129.5 138.4 L133.5 134.9 L137.6 131.3 L141.7 127.6 L145.7 123.8 L149.8 119.9 L153.9 116 L157.9 112 L162 108 L166.1 104 L170.1 100 L174.2 96.1 L178.3 92.2 L182.3 88.4 L186.4 84.7 L190.5 81.1 L194.5 77.6 L198.6 74.2 L202.7 71 L206.7 68 L210.8 65 L214.9 62.3 L218.9 59.7 L223 57.2 L227.1 54.9 L231.1 52.7 L235.2 50.7 L239.3 48.8 L243.3 47.1 L247.4 45.5 L251.5 44 L255.5 42.6 L259.6 41.3 L263.7 40.1 L267.7 39.1 L271.8 38.1 L275.9 37.2 L279.9 36.3 L284 35.6"/>
  <text class="fig-note" x="34" y="32" text-anchor="end">1</text>
  <text class="fig-note" x="34" y="112" text-anchor="end">0.5</text>
  <text class="fig-note" x="34" y="192" text-anchor="end">0</text>
  <text class="fig-note" x="40" y="204" text-anchor="middle">−3</text>
  <text class="fig-note" x="162" y="204" text-anchor="middle">0</text>
  <text class="fig-note" x="284" y="204" text-anchor="middle">3</text>
  <text class="fig-note" x="223" y="204" text-anchor="middle">z</text>
  <path class="sig-gap" d="M186.4 78.7 V28 M182.4 28 H190.4 M182.4 78.7 H190.4"/>
  <path class="sig-gap" d="M161.2 114.8 V188 M157.2 188 H165.2 M157.2 114.8 H165.2"/>
  <circle class="sig-ring" cx="186.4" cy="84.7" r="4"/>
  <circle class="sig-ring" cx="161.2" cy="108.8" r="4"/>
  <text class="fig-text" x="196.4" y="96.7" text-anchor="start">o<tspan dy="3">1</tspan><tspan dy="-3"></tspan>: 0.646</text>
  <text class="fig-text" x="151.2" y="102.8" text-anchor="end">o<tspan dy="3">2</tspan><tspan dy="-3"></tspan>: 0.495</text>
  <text class="fig-note" x="178.4" y="60.3" text-anchor="end">0.354 to target 1</text>
  <text class="fig-note" x="169.2" y="152.4">0.495 to target 0</text>
  <text class="fig-note" x="250" y="80" text-anchor="middle">sigmoid(z)</text>
</svg>
```

```html figure=graph
<svg viewBox="0 0 300 244" role="img" aria-label="The forward pass as a computational graph, top to bottom. The input x = [1.0, 0.5]; the step with W[1] and b[1] gives z[1] = [0.7, -0.1, 0.2]; ReLU gives a[1] = [0.7, 0, 0.2]; the step with W[2] and b[2] gives z[2] = [0.6, -0.02]; the sigmoid gives a[2] = [0.646, 0.495]; and binary cross-entropy against the target y gives the loss L = 0.560, highlighted.">
  <style>.graph-op { fill: var(--surface); stroke: var(--muted); } .graph-loss { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); }</style>
  <defs><marker id="graph-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="graph-op" id="graph-r0" x="40.5" y="10.5" width="80" height="24" rx="4"/>
  <text class="fig-note" x="80.5" y="26" text-anchor="middle">input</text>
  <text class="fig-note" x="132" y="26">x = [1.0, 0.5]</text>
  <rect class="graph-op" id="graph-r1" x="40.5" y="50.5" width="80" height="24" rx="4"/>
  <text class="fig-note" x="80.5" y="66" text-anchor="middle">W[1], b[1]</text>
  <text class="fig-note" x="132" y="66">z[1] = [0.7, −0.1, 0.2]</text>
  <path class="fig-line" d="M80.5 34.5 V50.5" marker-end="url(#graph-arrow)" data-to="graph-r1"/>
  <rect class="graph-op" id="graph-r2" x="40.5" y="90.5" width="80" height="24" rx="4"/>
  <text class="fig-note" x="80.5" y="106" text-anchor="middle">ReLU</text>
  <text class="fig-note" x="132" y="106">a[1] = [0.7, 0, 0.2]</text>
  <path class="fig-line" d="M80.5 74.5 V90.5" marker-end="url(#graph-arrow)" data-to="graph-r2"/>
  <rect class="graph-op" id="graph-r3" x="40.5" y="130.5" width="80" height="24" rx="4"/>
  <text class="fig-note" x="80.5" y="146" text-anchor="middle">W[2], b[2]</text>
  <text class="fig-note" x="132" y="146">z[2] = [0.6, −0.02]</text>
  <path class="fig-line" d="M80.5 114.5 V130.5" marker-end="url(#graph-arrow)" data-to="graph-r3"/>
  <rect class="graph-op" id="graph-r4" x="40.5" y="170.5" width="80" height="24" rx="4"/>
  <text class="fig-note" x="80.5" y="186" text-anchor="middle">sigmoid</text>
  <text class="fig-text" x="132" y="186">a[2] = [0.646, 0.495]</text>
  <path class="fig-line" d="M80.5 154.5 V170.5" marker-end="url(#graph-arrow)" data-to="graph-r4"/>
  <rect class="graph-loss" id="graph-r5" x="40.5" y="210.5" width="80" height="24" rx="4"/>
  <text class="fig-text" x="80.5" y="226" text-anchor="middle">BCE, y</text>
  <text class="fig-text" x="132" y="226">L = 0.560</text>
  <path class="fig-line" d="M80.5 194.5 V210.5" marker-end="url(#graph-arrow)" data-to="graph-r5"/>
</svg>
```

```html figure=loss
<svg viewBox="0 0 300 166" role="img" aria-label="Three bars on one scale. Output o1, target 1, keeps the term -ln 0.646 = 0.437. Output o2, target 0, keeps -ln(1 - 0.495) = 0.683, the longest bar. The loss, highlighted, is the mean of the two, 0.560.">
  <style>.loss-bar { fill: var(--muted); fill-opacity: 0.45; } .loss-mean { fill: var(--accent); fill-opacity: 0.7; }</style>
  <text class="fig-note" x="84" y="20">−ln 0.646</text>
  <rect class="loss-bar" x="84" y="26" width="87.4" height="18" data-value="0.437" data-dim="w"/>
  <text class="fig-note" x="76" y="39" text-anchor="end">o1</text>
  <text class="fig-note" x="76" y="53" text-anchor="end">y = 1</text>
  <text class="fig-text" x="177.4" y="39">0.437</text>
  <text class="fig-note" x="84" y="72">−ln(1 − 0.495)</text>
  <rect class="loss-bar" x="84" y="78" width="136.6" height="18" data-value="0.683" data-dim="w"/>
  <text class="fig-note" x="76" y="91" text-anchor="end">o2</text>
  <text class="fig-note" x="76" y="105" text-anchor="end">y = 0</text>
  <text class="fig-text" x="226.6" y="91">0.683</text>
  <text class="fig-note" x="84" y="124">mean of the two</text>
  <rect class="loss-mean" x="84" y="130" width="112" height="18" data-value="0.56" data-dim="w"/>
  <text class="fig-text" x="76" y="143" text-anchor="end">loss</text>
  <text class="fig-text" x="202" y="143">0.560</text>
  <path class="fig-line" d="M83.5 14 V156"/>
</svg>
```
