## Figures

```html figure=steps
<svg viewBox="0 0 300 222" role="img" aria-label="Five steps in a column, each joined to the next by an arrow. 1, output error, by rule 1: a minus y. 2, output gradients, by rule 3 on W2 and b2. 3, hidden error, by rule 2. 4, hidden gradients, by rule 3 on W1 and b1. Steps 1 to 4 are the backward pass and are highlighted. 5, update: each parameter becomes old minus 0.1 times its gradient.">
<style>.steps-back { fill: var(--accent); fill-opacity: 0.12; stroke: var(--accent); }</style>
<defs><marker id="steps-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<rect class="steps-back" id="steps-b1" x="24.5" y="8.5" width="128" height="30" rx="4"/>
<text class="fig-note" x="8" y="27">1</text>
<text class="fig-text" x="34" y="27">output error</text>
<text class="fig-note" x="162" y="27">rule 1: a − y</text>
<path class="fig-line" d="M88.0 38.5 V52.5" marker-end="url(#steps-arrow)" data-to="steps-b2"/>
<rect class="steps-back" id="steps-b2" x="24.5" y="52.5" width="128" height="30" rx="4"/>
<text class="fig-note" x="8" y="71">2</text>
<text class="fig-text" x="34" y="71">output gradients</text>
<text class="fig-note" x="162" y="71">rule 3 on W[2], b[2]</text>
<path class="fig-line" d="M88.0 82.5 V96.5" marker-end="url(#steps-arrow)" data-to="steps-b3"/>
<rect class="steps-back" id="steps-b3" x="24.5" y="96.5" width="128" height="30" rx="4"/>
<text class="fig-note" x="8" y="115">3</text>
<text class="fig-text" x="34" y="115">hidden error</text>
<text class="fig-note" x="162" y="115">rule 2</text>
<path class="fig-line" d="M88.0 126.5 V140.5" marker-end="url(#steps-arrow)" data-to="steps-b4"/>
<rect class="steps-back" id="steps-b4" x="24.5" y="140.5" width="128" height="30" rx="4"/>
<text class="fig-note" x="8" y="159">4</text>
<text class="fig-text" x="34" y="159">hidden gradients</text>
<text class="fig-note" x="162" y="159">rule 3 on W[1], b[1]</text>
<path class="fig-line" d="M88.0 170.5 V184.5" marker-end="url(#steps-arrow)" data-to="steps-b5"/>
<rect class="fig-box" id="steps-b5" x="24.5" y="184.5" width="128" height="30" rx="4"/>
<text class="fig-note" x="8" y="203">5</text>
<text class="fig-text" x="34" y="203">update</text>
<text class="fig-note" x="162" y="203">old − 0.1 × gradient</text>
</svg>
```

```html figure=factors
<svg viewBox="0 0 300 150" role="img" aria-label="The output error as two factors and their product. Output 1, target 1: the slope of the loss, minus 1.5488, times the sigmoid slope, 0.2288, gives minus 0.354. Output 2, target 0: 1.9802 times 0.2500 gives 0.495. The products, highlighted, equal a minus y: 0.646 minus 1 and 0.495 minus 0.">
<style>.factors-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); }</style>
<rect class="factors-hi" x="236" y="36" width="52" height="54" rx="4"/>
<text class="fig-note" x="124" y="24" text-anchor="middle">dL/da</text>
<text class="fig-note" x="192" y="24" text-anchor="middle">slope</text>
<text class="fig-text" x="262" y="24" text-anchor="middle">delta</text>
<text class="fig-note" x="8" y="56">out 1, y = 1</text>
<text class="fig-note" x="124" y="56" text-anchor="middle">−1.5488</text>
<text class="fig-note" x="158" y="56" text-anchor="middle">×</text>
<text class="fig-note" x="192" y="56" text-anchor="middle">0.2288</text>
<text class="fig-note" x="226" y="56" text-anchor="middle">=</text>
<text class="fig-text" x="262" y="56" text-anchor="middle">−0.354</text>
<text class="fig-note" x="8" y="82">out 2, y = 0</text>
<text class="fig-note" x="124" y="82" text-anchor="middle">1.9802</text>
<text class="fig-note" x="158" y="82" text-anchor="middle">×</text>
<text class="fig-note" x="192" y="82" text-anchor="middle">0.2500</text>
<text class="fig-note" x="226" y="82" text-anchor="middle">=</text>
<text class="fig-text" x="262" y="82" text-anchor="middle">0.495</text>
<path class="fig-line" d="M8 104.5 H292"/>
<text class="fig-note" x="150" y="124" text-anchor="middle">the slope cancels, leaving</text>
<text class="fig-text" x="150" y="142" text-anchor="middle">delta = a − y</text>
</svg>
```

```html figure=outer
<svg viewBox="0 0 300 172" role="img" aria-label="The gradient of W2 as a grid, with the bias gradient beside it. Across the top: hidden outputs a1 = 0.7, 0 and 0.2 from h1, h2 and h3, and 1 for the bias. Down the side: the output errors, minus 0.354 and 0.495. Each cell is its row value times its column value. Row 1: minus 0.248, 0, minus 0.071, and minus 0.354 for the bias. Row 2: 0.347, 0, 0.099, and 0.495 for the bias. The h2 column, highlighted, is all zero.">
<style>.outer-cell { fill: var(--surface); stroke: var(--line); } .outer-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
<rect class="outer-cell" x="73.5" y="49.5" width="49" height="24" rx="2"/>
<rect class="outer-cell" x="125.5" y="49.5" width="49" height="24" rx="2"/>
<rect class="outer-cell" x="177.5" y="49.5" width="49" height="24" rx="2"/>
<rect class="outer-cell" x="237.5" y="49.5" width="49" height="24" rx="2"/>
<rect class="outer-cell" x="73.5" y="75.5" width="49" height="24" rx="2"/>
<rect class="outer-cell" x="125.5" y="75.5" width="49" height="24" rx="2"/>
<rect class="outer-cell" x="177.5" y="75.5" width="49" height="24" rx="2"/>
<rect class="outer-cell" x="237.5" y="75.5" width="49" height="24" rx="2"/>
<rect class="outer-hi" x="123.5" y="46.5" width="52" height="53" rx="4"/>
<text class="fig-note" x="98" y="20" text-anchor="middle">h1</text>
<text class="fig-text" x="98" y="38" text-anchor="middle">0.7</text>
<text class="fig-note" x="150" y="20" text-anchor="middle">h2</text>
<text class="fig-text" x="150" y="38" text-anchor="middle">0</text>
<text class="fig-note" x="202" y="20" text-anchor="middle">h3</text>
<text class="fig-text" x="202" y="38" text-anchor="middle">0.2</text>
<text class="fig-note" x="262" y="20" text-anchor="middle">bias</text>
<text class="fig-text" x="262" y="38" text-anchor="middle">1</text>
<text class="fig-note" x="34" y="38" text-anchor="middle">a[1]</text>
<path class="fig-line" d="M8 46.5 H292"/>
<text class="fig-text" x="34" y="66" text-anchor="middle">−0.354</text>
<text class="fig-note" x="98" y="66" text-anchor="middle">−0.248</text>
<text class="fig-text" x="150" y="66" text-anchor="middle">0</text>
<text class="fig-note" x="202" y="66" text-anchor="middle">−0.071</text>
<text class="fig-note" x="262" y="66" text-anchor="middle">−0.354</text>
<text class="fig-text" x="34" y="92" text-anchor="middle">0.495</text>
<text class="fig-note" x="98" y="92" text-anchor="middle">0.347</text>
<text class="fig-text" x="150" y="92" text-anchor="middle">0</text>
<text class="fig-note" x="202" y="92" text-anchor="middle">0.099</text>
<text class="fig-note" x="262" y="92" text-anchor="middle">0.495</text>
<text class="fig-note" x="34" y="122" text-anchor="middle">delta[2]</text>
<text class="fig-note" x="150" y="122" text-anchor="middle">dL/dW[2]</text>
<text class="fig-note" x="262" y="122" text-anchor="middle">dL/db[2]</text>
<text class="fig-text" x="150" y="146" text-anchor="middle">h2 sent 0</text>
</svg>
```

```html figure=hidden
<svg viewBox="0 0 300 306" role="img" aria-label="Two panels. Panel 1, collect: three hidden nodes h1, h2 and h3 on the left, top to bottom, and two output nodes o1 and o2 on the right. h2 is marked off. Lines join h1 and h3 to both outputs. The output errors, minus 0.354 and 0.495, flow back along the lines, shown as dashed arrows into h2. Each hidden node collects a sum: minus 0.043 for h1, 0.382 for h2, minus 0.361 for h3. For h2: minus 0.1 times minus 0.354 plus 0.7 times 0.495, which is 0.035 plus 0.347, 0.382. Panel 2, times the ReLU slope: h1, z 0.7, collected minus 0.043 times slope 1 gives minus 0.043. h2, z minus 0.1, collected 0.382 times slope 0 gives 0; this row is highlighted. h3, z 0.2, collected minus 0.361 times slope 1 gives minus 0.361.">
<style>.hidden-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .hidden-off { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .hidden-word { fill: var(--accent); } .hidden-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .hidden-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .hidden-tip { fill: var(--accent); } .hidden-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
<defs><marker id="hidden-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="hidden-tip" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-note" x="8" y="16">1  collect from the outputs</text>
<path class="hidden-wire" d="M120.8 46.0 L209.2 62.0 M119.7 49.3 L210.3 98.7 M119.7 118.7 L210.3 69.3 M120.8 122.0 L209.2 106.0"/>
<path class="hidden-back" d="M207.2 66.3 L121.8 81.9" marker-end="url(#hidden-head)"/>
<path class="hidden-back" d="M207.2 101.7 L121.8 86.1" marker-end="url(#hidden-head)"/>
<circle class="hidden-node" cx="110" cy="44" r="11"/>
<text class="fig-note" x="110" y="48" text-anchor="middle">h1</text>
<circle class="hidden-off" cx="110" cy="84" r="11"/>
<text class="fig-note" x="110" y="88" text-anchor="middle">h2</text>
<circle class="hidden-node" cx="110" cy="124" r="11"/>
<text class="fig-note" x="110" y="128" text-anchor="middle">h3</text>
<circle class="hidden-node" cx="220" cy="64" r="11"/>
<text class="fig-note" x="220" y="68" text-anchor="middle">o1</text>
<circle class="hidden-node" cx="220" cy="104" r="11"/>
<text class="fig-note" x="220" y="108" text-anchor="middle">o2</text>
<text class="fig-text hidden-word" x="91" y="104" text-anchor="end">off</text>
<text class="fig-note" x="91" y="48" text-anchor="end">−0.043</text>
<text class="fig-text" x="91" y="88" text-anchor="end">0.382</text>
<text class="fig-note" x="91" y="128" text-anchor="end">−0.361</text>
<text class="fig-note" x="239" y="68">−0.354</text>
<text class="fig-note" x="239" y="108">0.495</text>
<text class="fig-note" x="58" y="150">−0.1 × (−0.354) + 0.7 × 0.495</text>
<path class="fig-line" d="M8 182.5 H292"/>
<text class="fig-note" x="8" y="202">2  times the ReLU slope</text>
<text class="fig-note" x="118" y="224" text-anchor="middle">collected</text>
<text class="fig-note" x="184" y="224" text-anchor="middle">slope</text>
<text class="fig-note" x="252" y="224" text-anchor="middle">delta[1]</text>
<rect class="hidden-hi" x="4" y="255" width="288" height="24" rx="4"/>
<text class="fig-note" x="8" y="248">h1, z 0.7</text>
<text class="fig-note" x="118" y="248" text-anchor="middle">−0.043</text>
<text class="fig-note" x="154" y="248" text-anchor="middle">×</text>
<text class="fig-note" x="184" y="248" text-anchor="middle">1</text>
<text class="fig-text" x="252" y="248" text-anchor="middle">−0.043</text>
<text class="fig-text" x="8" y="272">h2, z −0.1</text>
<text class="fig-text" x="118" y="272" text-anchor="middle">0.382</text>
<text class="fig-text" x="154" y="272" text-anchor="middle">×</text>
<text class="fig-text" x="184" y="272" text-anchor="middle">0</text>
<text class="fig-text" x="252" y="272" text-anchor="middle">0</text>
<text class="fig-note" x="8" y="296">h3, z 0.2</text>
<text class="fig-note" x="118" y="296" text-anchor="middle">−0.361</text>
<text class="fig-note" x="154" y="296" text-anchor="middle">×</text>
<text class="fig-note" x="184" y="296" text-anchor="middle">1</text>
<text class="fig-text" x="252" y="296" text-anchor="middle">−0.361</text>
</svg>
```

```html figure=hgrad
<svg viewBox="0 0 300 198" role="img" aria-label="The gradient of W1 as a grid, with the bias gradient beside it. Across the top: the inputs x1 = 1.0 and x2 = 0.5, and 1 for the bias. Down the side: the hidden errors, minus 0.043, 0 and minus 0.361. Row h1: minus 0.043, minus 0.021, and minus 0.043 for the bias. Row h2, highlighted: all zero. Row h3: minus 0.361, minus 0.181, and minus 0.361 for the bias.">
<style>.hgrad-cell { fill: var(--surface); stroke: var(--line); } .hgrad-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
<rect class="hgrad-cell" x="75.5" y="49.5" width="49" height="24" rx="2"/>
<rect class="hgrad-cell" x="135.5" y="49.5" width="49" height="24" rx="2"/>
<rect class="hgrad-cell" x="225.5" y="49.5" width="49" height="24" rx="2"/>
<rect class="hgrad-cell" x="75.5" y="75.5" width="49" height="24" rx="2"/>
<rect class="hgrad-cell" x="135.5" y="75.5" width="49" height="24" rx="2"/>
<rect class="hgrad-cell" x="225.5" y="75.5" width="49" height="24" rx="2"/>
<rect class="hgrad-cell" x="75.5" y="101.5" width="49" height="24" rx="2"/>
<rect class="hgrad-cell" x="135.5" y="101.5" width="49" height="24" rx="2"/>
<rect class="hgrad-cell" x="225.5" y="101.5" width="49" height="24" rx="2"/>
<rect class="hgrad-hi" x="73.5" y="73.5" width="202" height="27" rx="4"/>
<text class="fig-note" x="100" y="20" text-anchor="middle">x1</text>
<text class="fig-text" x="100" y="38" text-anchor="middle">1.0</text>
<text class="fig-note" x="160" y="20" text-anchor="middle">x2</text>
<text class="fig-text" x="160" y="38" text-anchor="middle">0.5</text>
<text class="fig-note" x="250" y="20" text-anchor="middle">bias</text>
<text class="fig-text" x="250" y="38" text-anchor="middle">1</text>
<text class="fig-note" x="34" y="38" text-anchor="middle">x</text>
<path class="fig-line" d="M8 46.5 H292"/>
<text class="fig-text" x="34" y="66" text-anchor="middle">−0.043</text>
<text class="fig-note" x="100" y="66" text-anchor="middle">−0.043</text>
<text class="fig-note" x="160" y="66" text-anchor="middle">−0.021</text>
<text class="fig-note" x="250" y="66" text-anchor="middle">−0.043</text>
<text class="fig-text" x="34" y="92" text-anchor="middle">0</text>
<text class="fig-text" x="100" y="92" text-anchor="middle">0</text>
<text class="fig-text" x="160" y="92" text-anchor="middle">0</text>
<text class="fig-text" x="250" y="92" text-anchor="middle">0</text>
<text class="fig-text" x="34" y="118" text-anchor="middle">−0.361</text>
<text class="fig-note" x="100" y="118" text-anchor="middle">−0.361</text>
<text class="fig-note" x="160" y="118" text-anchor="middle">−0.181</text>
<text class="fig-note" x="250" y="118" text-anchor="middle">−0.361</text>
<text class="fig-note" x="34" y="148" text-anchor="middle">delta[1]</text>
<text class="fig-note" x="130" y="148" text-anchor="middle">dL/dW[1]</text>
<text class="fig-note" x="250" y="148" text-anchor="middle">dL/db[1]</text>
<text class="fig-text" x="150" y="172" text-anchor="middle">h2's slope is 0</text>
</svg>
```

```html figure=graph
<svg viewBox="0 0 300 314" role="img" aria-label="The backward pass as a graph, read from the top. The loss L, sum of the two outputs 1.121, mean 0.560. A dashed arrow, the slope of BCE, leads down to dL/da2, minus 1.549 and 1.980. Times the sigmoid slope leads to delta2, minus 0.354 and 0.495, highlighted, which branches right to dL/dW2 and dL/db2. W2 transposed times delta2 leads down to dL/da1, minus 0.043, 0.382 and minus 0.361. Times the ReLU slope leads to delta1, minus 0.043, 0 and minus 0.361, highlighted, which branches right to dL/dW1 and dL/db1.">
<style>.graph-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; } .graph-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .graph-tip { fill: var(--accent); }</style>
<defs><marker id="graph-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="graph-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="graph-tip" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<rect class="fig-box" id="graph-n0" x="8.5" y="8.5" width="150" height="36" rx="4"/>
<text class="fig-text" x="83" y="23" text-anchor="middle">loss L</text>
<text class="fig-note" x="83" y="38" text-anchor="middle">sum 1.121, mean 0.560</text>
<path class="graph-back" d="M53.0 45 V69.5" marker-end="url(#graph-head)" data-to="graph-n1"/>
<text class="fig-note" x="63" y="61">BCE slope</text>
<rect class="fig-box" id="graph-n1" x="8.5" y="70.5" width="150" height="36" rx="4"/>
<text class="fig-note" x="83" y="85" text-anchor="middle">dL/da[2]</text>
<text class="fig-note" x="83" y="100" text-anchor="middle">−1.549, 1.980</text>
<path class="graph-back" d="M53.0 107 V131.5" marker-end="url(#graph-head)" data-to="graph-n2"/>
<text class="fig-note" x="63" y="123">× sigmoid slope</text>
<rect class="graph-hi" id="graph-n2" x="8.5" y="132.5" width="150" height="36" rx="4"/>
<text class="fig-text" x="83" y="147" text-anchor="middle">delta[2]</text>
<text class="fig-text" x="83" y="162" text-anchor="middle">−0.354, 0.495</text>
<path class="graph-back" d="M53.0 169 V193.5" marker-end="url(#graph-head)" data-to="graph-n3"/>
<text class="fig-note" x="63" y="185">W[2] transposed ×</text>
<rect class="fig-box" id="graph-n3" x="8.5" y="194.5" width="150" height="36" rx="4"/>
<text class="fig-note" x="83" y="209" text-anchor="middle">dL/da[1]</text>
<text class="fig-note" x="83" y="224" text-anchor="middle">−0.043, 0.382, −0.361</text>
<path class="graph-back" d="M53.0 231 V255.5" marker-end="url(#graph-head)" data-to="graph-n4"/>
<text class="fig-note" x="63" y="247">× ReLU slope</text>
<rect class="graph-hi" id="graph-n4" x="8.5" y="256.5" width="150" height="36" rx="4"/>
<text class="fig-text" x="83" y="271" text-anchor="middle">delta[1]</text>
<text class="fig-text" x="83" y="286" text-anchor="middle">−0.043, 0, −0.361</text>
<rect class="fig-box" id="graph-g20" x="196.5" y="118.5" width="94" height="24" rx="4"/>
<text class="fig-note" x="243" y="134" text-anchor="middle">dL/dW[2]</text>
<path class="fig-line" d="M158.5 144.0 L195.5 130.0" marker-end="url(#graph-arrow)" data-to="graph-g20"/>
<rect class="fig-box" id="graph-g21" x="196.5" y="158.5" width="94" height="24" rx="4"/>
<text class="fig-note" x="243" y="174" text-anchor="middle">dL/db[2]</text>
<path class="fig-line" d="M158.5 156.0 L195.5 170.0" marker-end="url(#graph-arrow)" data-to="graph-g21"/>
<rect class="fig-box" id="graph-g40" x="196.5" y="242.5" width="94" height="24" rx="4"/>
<text class="fig-note" x="243" y="258" text-anchor="middle">dL/dW[1]</text>
<path class="fig-line" d="M158.5 268.0 L195.5 254.0" marker-end="url(#graph-arrow)" data-to="graph-g40"/>
<rect class="fig-box" id="graph-g41" x="196.5" y="282.5" width="94" height="24" rx="4"/>
<text class="fig-note" x="243" y="298" text-anchor="middle">dL/db[1]</text>
<path class="fig-line" d="M158.5 280.0 L195.5 294.0" marker-end="url(#graph-arrow)" data-to="graph-g41"/>
</svg>
```

```html figure=frozen
<svg viewBox="0 0 300 196" role="img" aria-label="The network after the update, with its values for the same input. Inputs 1.0 and 0.5; hidden z values 0.709, minus 0.1 and 0.281; outputs 0.670 and 0.470. h2 is marked off. The lines into and out of it are faint: their weights did not change, and h2 is still switched off for this input. All other lines are highlighted: their weights changed.">
<style>.frozen-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .frozen-idle { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .frozen-word { fill: var(--accent); } .frozen-on { fill: none; stroke: var(--accent); stroke-width: 1.5; } .frozen-off { fill: none; stroke: var(--muted); stroke-opacity: 0.35; }</style>
<path class="frozen-off" d="M66.8 76.3 L139.2 91.7 M66.8 111.7 L139.2 96.3 M160.8 91.7 L233.2 76.3 M160.8 96.3 L233.2 111.7"/>
<path class="frozen-on" d="M66.8 71.7 L139.2 56.3 M65.3 79.9 L140.7 128.1 M65.3 108.1 L140.7 59.9 M66.8 116.3 L139.2 131.7 M160.8 56.3 L233.2 71.7 M159.3 59.9 L234.7 108.1 M159.3 128.1 L234.7 79.9 M160.8 131.7 L233.2 116.3"/>
<circle class="frozen-node" cx="56" cy="74" r="11"/>
<circle class="frozen-node" cx="56" cy="114" r="11"/>
<circle class="frozen-node" cx="150" cy="54" r="11"/>
<circle class="frozen-idle" cx="150" cy="94" r="11"/>
<text class="fig-text frozen-word" x="167" y="98">off</text>
<circle class="frozen-node" cx="150" cy="134" r="11"/>
<circle class="frozen-node" cx="244" cy="74" r="11"/>
<circle class="frozen-node" cx="244" cy="114" r="11"/>
<text class="fig-text" x="56" y="30" text-anchor="middle">input</text>
<text class="fig-text" x="150" y="30" text-anchor="middle">hidden z</text>
<text class="fig-text" x="244" y="30" text-anchor="middle">output</text>
<text class="fig-note" x="39" y="78" text-anchor="end">1.0</text>
<text class="fig-note" x="39" y="118" text-anchor="end">0.5</text>
<text class="fig-note" x="261" y="78">0.670</text>
<text class="fig-note" x="261" y="118">0.470</text>
<text class="fig-note" x="150" y="168" text-anchor="middle">z: 0.709, −0.1, 0.281</text>
<text class="fig-text" x="150" y="186" text-anchor="middle">h2 still off</text>
</svg>
```
