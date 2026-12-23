## Figures

```html figure=loop
<svg viewBox="0 0 300 204" role="img" aria-label="The multi-class model as a loop of four boxes. 1 data, highlighted: one-hot labels. An arrow, batch, leads to 2 model, highlighted: softmax of X W. An arrow, predict, leads to 3 loss: categorical cross-entropy. An arrow, gradient, leads to 4 update: mini-batch SGD. An arrow, iterate, leads back to the data.">
  <style>.loop-hi { fill: var(--accent); fill-opacity: 0.12; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="loop-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="loop-hi" id="loop-b1" x="8.5" y="28.5" width="111" height="60" rx="6"/>
  <text class="fig-text" x="64" y="54" text-anchor="middle">1 data</text>
  <text class="fig-text" x="64" y="72" text-anchor="middle">one-hot labels</text>
  <rect class="loop-hi" id="loop-b2" x="180.5" y="28.5" width="111" height="60" rx="6"/>
  <text class="fig-text" x="236" y="54" text-anchor="middle">2 model</text>
  <text class="fig-text" x="236" y="72" text-anchor="middle">softmax of XW</text>
  <rect class="fig-box" id="loop-b3" x="180.5" y="136.5" width="111" height="60" rx="6"/>
  <text class="fig-text" x="236" y="162" text-anchor="middle">3 loss</text>
  <text class="fig-note" x="236" y="180" text-anchor="middle">categorical CE</text>
  <rect class="fig-box" id="loop-b4" x="8.5" y="136.5" width="111" height="60" rx="6"/>
  <text class="fig-text" x="64" y="162" text-anchor="middle">4 update</text>
  <text class="fig-note" x="64" y="180" text-anchor="middle">mini-batch SGD</text>
  <path class="fig-line" d="M119.5 58.5 H180.5" marker-end="url(#loop-arrow)" data-to="loop-b2"/>
  <text class="fig-note" x="150" y="50" text-anchor="middle">batch</text>
  <path class="fig-line" d="M236 88.5 V136.5" marker-end="url(#loop-arrow)" data-to="loop-b3"/>
  <text class="fig-note" x="228" y="116" text-anchor="end">predict</text>
  <path class="fig-line" d="M180.5 166.5 H119.5" marker-end="url(#loop-arrow)" data-to="loop-b4"/>
  <text class="fig-note" x="150" y="158" text-anchor="middle">gradient</text>
  <path class="fig-line" d="M64 136.5 V88.5" marker-end="url(#loop-arrow)" data-to="loop-b1"/>
  <text class="fig-note" x="72" y="116">iterate</text>
</svg>
```

```html figure=outputs
<svg viewBox="0 0 300 236" role="img" aria-label="Three small networks stacked, each with three input nodes. Regression: one output neuron, then an identity box, giving any number; loss MSE. Binary: one output neuron, then a sigmoid box, giving the probability of class 1, between 0 and 1; loss BCE. Multi-class, highlighted: three output neurons, all feeding one tall softmax box, giving 3 chances that sum to 1; loss CCE.">
  <style>.outputs-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .outputs-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .outputs-hi { fill: var(--accent); fill-opacity: 0.12; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="outputs-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="20">regression</text>
  <text class="fig-note" x="292" y="20" text-anchor="end">loss: MSE</text>
  <path class="outputs-wire" d="M28 38 L96 54 M28 54 L96 54 M28 70 L96 54 M96 54 H124.5"/>
  <circle class="outputs-node" cx="28" cy="38" r="5"/>
  <circle class="outputs-node" cx="28" cy="54" r="5"/>
  <circle class="outputs-node" cx="28" cy="70" r="5"/>
  <circle class="outputs-node" cx="96" cy="54" r="7"/>
  <rect class="fig-box" x="124.5" y="42.5" width="72" height="24" rx="4"/>
  <text class="fig-note" x="160.5" y="58.5" text-anchor="middle">identity</text>
  <path class="fig-line" d="M196.5 54.5 H212" marker-end="url(#outputs-arrow)"/>
  <text class="fig-note" x="216" y="58.5">any number</text>
  <text class="fig-text" x="8" y="96">binary</text>
  <text class="fig-note" x="292" y="96" text-anchor="end">loss: BCE</text>
  <path class="outputs-wire" d="M28 114 L96 130 M28 130 L96 130 M28 146 L96 130 M96 130 H124.5"/>
  <circle class="outputs-node" cx="28" cy="114" r="5"/>
  <circle class="outputs-node" cx="28" cy="130" r="5"/>
  <circle class="outputs-node" cx="28" cy="146" r="5"/>
  <circle class="outputs-node" cx="96" cy="130" r="7"/>
  <rect class="fig-box" x="124.5" y="118.5" width="72" height="24" rx="4"/>
  <text class="fig-note" x="160.5" y="134.5" text-anchor="middle">sigmoid</text>
  <path class="fig-line" d="M196.5 130.5 H212" marker-end="url(#outputs-arrow)"/>
  <text class="fig-note" x="216" y="126">P(class 1)</text>
  <text class="fig-note" x="216" y="140">0 to 1</text>
  <text class="fig-text" x="8" y="172">multi-class</text>
  <text class="fig-note" x="292" y="172" text-anchor="end">loss: CCE</text>
  <path class="outputs-wire" d="M28 190 L96 190 M28 190 L96 206 M28 190 L96 222 M28 206 L96 190 M28 206 L96 206 M28 206 L96 222 M28 222 L96 190 M28 222 L96 206 M28 222 L96 222 M96 190 H124.5 M96 206 H124.5 M96 222 H124.5"/>
  <circle class="outputs-node" cx="28" cy="190" r="5"/>
  <circle class="outputs-node" cx="28" cy="206" r="5"/>
  <circle class="outputs-node" cx="28" cy="222" r="5"/>
  <circle class="outputs-node" cx="96" cy="190" r="6"/>
  <circle class="outputs-node" cx="96" cy="206" r="6"/>
  <circle class="outputs-node" cx="96" cy="222" r="6"/>
  <rect class="outputs-hi" x="124.5" y="182.5" width="72" height="48" rx="4"/>
  <text class="fig-text" x="160.5" y="210.5" text-anchor="middle">softmax</text>
  <path class="fig-line" d="M196.5 206.5 H212" marker-end="url(#outputs-arrow)"/>
  <text class="fig-note" x="216" y="202">3 chances</text>
  <text class="fig-note" x="216" y="216">sum to 1</text>
</svg>
```

```html figure=shapes
<svg viewBox="0 0 300 184" role="img" aria-label="Two panels. A, breast cancer: X @ w + b passes through the sigmoid to y-hat, 455 by 1; the 455 labels y pass through reshape to a column, 455 by 1, highlighted. B, Iris: X @ W + B passes through softmax to y-hat, 120 by 3; the 120 labels pass through one_hot to Y, 120 by 3, highlighted.">
  <style>.shapes-hi { fill: var(--accent); fill-opacity: 0.12; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="shapes-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="16">A: breast cancer</text>
  <rect class="fig-box" x="8.5" y="26.5" width="120" height="24" rx="4"/>
  <text class="fig-note" x="68.5" y="42.5" text-anchor="middle">X @ w + b</text>
  <path class="fig-line" d="M128.5 38.5 H191.5" marker-end="url(#shapes-arrow)"/>
  <text class="fig-note" x="160" y="32" text-anchor="middle">sigmoid</text>
  <rect class="fig-box" x="191.5" y="26.5" width="100" height="24" rx="4"/>
  <text class="fig-note" x="241.5" y="42.5" text-anchor="middle">ŷ: 455 x 1</text>
  <rect class="fig-box" x="8.5" y="62.5" width="120" height="24" rx="4"/>
  <text class="fig-note" x="68.5" y="78.5" text-anchor="middle">y: 455 labels</text>
  <path class="fig-line" d="M128.5 74.5 H191.5" marker-end="url(#shapes-arrow)"/>
  <text class="fig-note" x="160" y="68" text-anchor="middle">reshape</text>
  <rect class="shapes-hi" x="191.5" y="62.5" width="100" height="24" rx="4"/>
  <text class="fig-text" x="241.5" y="78.5" text-anchor="middle">y: 455 x 1</text>
  <text class="fig-text" x="8" y="104">B: Iris</text>
  <rect class="fig-box" x="8.5" y="114.5" width="120" height="24" rx="4"/>
  <text class="fig-note" x="68.5" y="130.5" text-anchor="middle">X @ W + B</text>
  <path class="fig-line" d="M128.5 126.5 H191.5" marker-end="url(#shapes-arrow)"/>
  <text class="fig-note" x="160" y="120" text-anchor="middle">softmax</text>
  <rect class="fig-box" x="191.5" y="114.5" width="100" height="24" rx="4"/>
  <text class="fig-note" x="241.5" y="130.5" text-anchor="middle">ŷ: 120 x 3</text>
  <rect class="fig-box" x="8.5" y="150.5" width="120" height="24" rx="4"/>
  <text class="fig-note" x="68.5" y="166.5" text-anchor="middle">y: 120 labels</text>
  <path class="fig-line" d="M128.5 162.5 H191.5" marker-end="url(#shapes-arrow)"/>
  <text class="fig-note" x="160" y="156" text-anchor="middle">one_hot</text>
  <rect class="shapes-hi" x="191.5" y="150.5" width="100" height="24" rx="4"/>
  <text class="fig-text" x="241.5" y="166.5" text-anchor="middle">Y: 120 x 3</text>
</svg>
```

```html figure=losses
<svg viewBox="0 0 300 236" role="img" aria-label="Two loss curves over 300 epochs on the same scale. A, breast cancer, binary cross-entropy: starts at 0.703, next to the dashed line log 2 = 0.693, drops steeply to about 0.17 by epoch 50 and ends flat at 0.087. B, Iris, categorical cross-entropy: starts at 1.103, next to the dashed line log 3 = 1.099, drops to about 0.40 by epoch 50 and is still falling slowly at 0.212 at epoch 300. Rings mark the values the notebook printed every 50 epochs, joined by straight lines.">
  <style>.losses-axis { fill: none; stroke: var(--muted); } .losses-ref { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; } .losses-curve { fill: none; stroke: var(--fg); stroke-width: 1.5; } .losses-curve-b { fill: none; stroke: var(--accent); stroke-width: 1.5; } .losses-ring { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">A: breast cancer</text>
  <path class="losses-axis" d="M40 28 V100 H284"/>
  <text class="fig-note" x="34" y="104" text-anchor="end">0</text>
  <text class="fig-note" x="34" y="74" text-anchor="end">0.5</text>
  <text class="fig-note" x="34" y="44" text-anchor="end">1.0</text>
  <path class="losses-ref" d="M40 58.4 H284"/>
  <text class="fig-note" x="284" y="52" text-anchor="end">log 2 = 0.693</text>
  <path class="losses-curve" d="M40.8 57.8 L80.7 89.9 L121.3 92.4 L162.0 93.5 L202.7 94.1 L243.3 94.5 L284.0 94.8"/>
  <circle class="losses-ring" cx="40.8" cy="57.8" r="2.5"/>
  <circle class="losses-ring" cx="80.7" cy="89.9" r="2.5"/>
  <circle class="losses-ring" cx="121.3" cy="92.4" r="2.5"/>
  <circle class="losses-ring" cx="162.0" cy="93.5" r="2.5"/>
  <circle class="losses-ring" cx="202.7" cy="94.1" r="2.5"/>
  <circle class="losses-ring" cx="243.3" cy="94.5" r="2.5"/>
  <circle class="losses-ring" cx="284.0" cy="94.8" r="2.5"/>
  <text class="fig-note" x="284" y="88" text-anchor="end">0.087</text>
  <text class="fig-text" x="8" y="128">B: Iris</text>
  <path class="losses-axis" d="M40 140 V212 H284"/>
  <text class="fig-note" x="34" y="216" text-anchor="end">0</text>
  <text class="fig-note" x="34" y="186" text-anchor="end">0.5</text>
  <text class="fig-note" x="34" y="156" text-anchor="end">1.0</text>
  <path class="losses-ref" d="M40 146.1 H284"/>
  <text class="fig-note" x="284" y="140" text-anchor="end">log 3 = 1.099</text>
  <path class="losses-curve-b" d="M40.8 145.8 L80.7 188.2 L121.3 192.7 L162.0 195.1 L202.7 196.9 L243.3 198.2 L284.0 199.3"/>
  <circle class="losses-ring" cx="40.8" cy="145.8" r="2.5"/>
  <circle class="losses-ring" cx="80.7" cy="188.2" r="2.5"/>
  <circle class="losses-ring" cx="121.3" cy="192.7" r="2.5"/>
  <circle class="losses-ring" cx="162.0" cy="195.1" r="2.5"/>
  <circle class="losses-ring" cx="202.7" cy="196.9" r="2.5"/>
  <circle class="losses-ring" cx="243.3" cy="198.2" r="2.5"/>
  <circle class="losses-ring" cx="284.0" cy="199.3" r="2.5"/>
  <text class="fig-note" x="284" y="192" text-anchor="end">0.212</text>
  <text class="fig-note" x="40" y="230" text-anchor="middle">0</text>
  <text class="fig-note" x="162" y="230" text-anchor="middle">150</text>
  <text class="fig-note" x="290" y="230" text-anchor="end">300 epochs</text>
</svg>
```
