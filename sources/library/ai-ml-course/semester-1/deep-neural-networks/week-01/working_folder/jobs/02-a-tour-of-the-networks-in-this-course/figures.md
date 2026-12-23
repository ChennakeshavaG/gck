## Figures

```html figure=plan
<svg viewBox="0 0 300 348" role="img" aria-label="The sessions of the course from top to bottom: 1 introduction; 2 the artificial neuron and the perceptron; 3 and 4 linear networks; 5 deep feedforward networks; 6 CNNs; 7 and 8 deep CNNs and transfer learning; 9 RNNs; 10 LSTMs and deep RNNs; 11 attention; 12 transformers; 13 vision transformers; 14 optimisation; 15 regularisation; 16 review. Sessions 6 to 13, the network families, are highlighted.">
  <style>.plan-on { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="fig-box" x="44.5" y="8.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="22" text-anchor="end">1</text>
  <text class="fig-note" x="54" y="22">introduction</text>
  <rect class="fig-box" x="44.5" y="32.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="46" text-anchor="end">2</text>
  <text class="fig-note" x="54" y="46">neuron, perceptron</text>
  <rect class="fig-box" x="44.5" y="56.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="70" text-anchor="end">3, 4</text>
  <text class="fig-note" x="54" y="70">linear networks</text>
  <rect class="fig-box" x="44.5" y="80.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="94" text-anchor="end">5</text>
  <text class="fig-note" x="54" y="94">deep feedforward</text>
  <rect class="plan-box plan-on" x="44.5" y="104.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="118" text-anchor="end">6</text>
  <text class="fig-text" x="54" y="118">CNNs</text>
  <rect class="plan-box plan-on" x="44.5" y="128.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="142" text-anchor="end">7, 8</text>
  <text class="fig-text" x="54" y="142">deep CNNs, transfer learning</text>
  <rect class="plan-box plan-on" x="44.5" y="152.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="166" text-anchor="end">9</text>
  <text class="fig-text" x="54" y="166">RNNs</text>
  <rect class="plan-box plan-on" x="44.5" y="176.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="190" text-anchor="end">10</text>
  <text class="fig-text" x="54" y="190">LSTMs, deep RNNs</text>
  <rect class="plan-box plan-on" x="44.5" y="200.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="214" text-anchor="end">11</text>
  <text class="fig-text" x="54" y="214">attention</text>
  <rect class="plan-box plan-on" x="44.5" y="224.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="238" text-anchor="end">12</text>
  <text class="fig-text" x="54" y="238">transformers</text>
  <rect class="plan-box plan-on" x="44.5" y="248.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="262" text-anchor="end">13</text>
  <text class="fig-text" x="54" y="262">vision transformers</text>
  <rect class="fig-box" x="44.5" y="272.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="286" text-anchor="end">14</text>
  <text class="fig-note" x="54" y="286">optimisation</text>
  <rect class="fig-box" x="44.5" y="296.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="310" text-anchor="end">15</text>
  <text class="fig-note" x="54" y="310">regularisation</text>
  <rect class="fig-box" x="44.5" y="320.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="334" text-anchor="end">16</text>
  <text class="fig-note" x="54" y="334">review of sessions 1 to 15</text>
</svg>
```

```html figure=cnn
<svg viewBox="0 0 300 146" role="img" aria-label="An image of 8 by 8 pixels with a 3 by 3 kernel highlighted at its top left corner and a dashed outline one pixel to the right, where it moves next. The kernel slides to every position, giving a feature map of 6 by 6 numbers; its top left number, highlighted, comes from the kernel position shown. Pooling then shrinks the 6 by 6 feature map to 3 by 3.">
  <style>.cnn-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; stroke-width: 1; } .cnn-k { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); stroke-width: 1.5; } .cnn-next { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 3 2; }</style>
  <defs><marker id="cnn-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <g data-count="64"><rect class="cnn-cell" data-item x="8.5" y="28.5" width="10" height="10"/><rect class="cnn-cell" data-item x="18.5" y="28.5" width="10" height="10"/><rect class="cnn-cell" data-item x="28.5" y="28.5" width="10" height="10"/><rect class="cnn-cell" data-item x="38.5" y="28.5" width="10" height="10"/><rect class="cnn-cell" data-item x="48.5" y="28.5" width="10" height="10"/><rect class="cnn-cell" data-item x="58.5" y="28.5" width="10" height="10"/><rect class="cnn-cell" data-item x="68.5" y="28.5" width="10" height="10"/><rect class="cnn-cell" data-item x="78.5" y="28.5" width="10" height="10"/><rect class="cnn-cell" data-item x="8.5" y="38.5" width="10" height="10"/><rect class="cnn-cell" data-item x="18.5" y="38.5" width="10" height="10"/><rect class="cnn-cell" data-item x="28.5" y="38.5" width="10" height="10"/><rect class="cnn-cell" data-item x="38.5" y="38.5" width="10" height="10"/><rect class="cnn-cell" data-item x="48.5" y="38.5" width="10" height="10"/><rect class="cnn-cell" data-item x="58.5" y="38.5" width="10" height="10"/><rect class="cnn-cell" data-item x="68.5" y="38.5" width="10" height="10"/><rect class="cnn-cell" data-item x="78.5" y="38.5" width="10" height="10"/><rect class="cnn-cell" data-item x="8.5" y="48.5" width="10" height="10"/><rect class="cnn-cell" data-item x="18.5" y="48.5" width="10" height="10"/><rect class="cnn-cell" data-item x="28.5" y="48.5" width="10" height="10"/><rect class="cnn-cell" data-item x="38.5" y="48.5" width="10" height="10"/><rect class="cnn-cell" data-item x="48.5" y="48.5" width="10" height="10"/><rect class="cnn-cell" data-item x="58.5" y="48.5" width="10" height="10"/><rect class="cnn-cell" data-item x="68.5" y="48.5" width="10" height="10"/><rect class="cnn-cell" data-item x="78.5" y="48.5" width="10" height="10"/><rect class="cnn-cell" data-item x="8.5" y="58.5" width="10" height="10"/><rect class="cnn-cell" data-item x="18.5" y="58.5" width="10" height="10"/><rect class="cnn-cell" data-item x="28.5" y="58.5" width="10" height="10"/><rect class="cnn-cell" data-item x="38.5" y="58.5" width="10" height="10"/><rect class="cnn-cell" data-item x="48.5" y="58.5" width="10" height="10"/><rect class="cnn-cell" data-item x="58.5" y="58.5" width="10" height="10"/><rect class="cnn-cell" data-item x="68.5" y="58.5" width="10" height="10"/><rect class="cnn-cell" data-item x="78.5" y="58.5" width="10" height="10"/><rect class="cnn-cell" data-item x="8.5" y="68.5" width="10" height="10"/><rect class="cnn-cell" data-item x="18.5" y="68.5" width="10" height="10"/><rect class="cnn-cell" data-item x="28.5" y="68.5" width="10" height="10"/><rect class="cnn-cell" data-item x="38.5" y="68.5" width="10" height="10"/><rect class="cnn-cell" data-item x="48.5" y="68.5" width="10" height="10"/><rect class="cnn-cell" data-item x="58.5" y="68.5" width="10" height="10"/><rect class="cnn-cell" data-item x="68.5" y="68.5" width="10" height="10"/><rect class="cnn-cell" data-item x="78.5" y="68.5" width="10" height="10"/><rect class="cnn-cell" data-item x="8.5" y="78.5" width="10" height="10"/><rect class="cnn-cell" data-item x="18.5" y="78.5" width="10" height="10"/><rect class="cnn-cell" data-item x="28.5" y="78.5" width="10" height="10"/><rect class="cnn-cell" data-item x="38.5" y="78.5" width="10" height="10"/><rect class="cnn-cell" data-item x="48.5" y="78.5" width="10" height="10"/><rect class="cnn-cell" data-item x="58.5" y="78.5" width="10" height="10"/><rect class="cnn-cell" data-item x="68.5" y="78.5" width="10" height="10"/><rect class="cnn-cell" data-item x="78.5" y="78.5" width="10" height="10"/><rect class="cnn-cell" data-item x="8.5" y="88.5" width="10" height="10"/><rect class="cnn-cell" data-item x="18.5" y="88.5" width="10" height="10"/><rect class="cnn-cell" data-item x="28.5" y="88.5" width="10" height="10"/><rect class="cnn-cell" data-item x="38.5" y="88.5" width="10" height="10"/><rect class="cnn-cell" data-item x="48.5" y="88.5" width="10" height="10"/><rect class="cnn-cell" data-item x="58.5" y="88.5" width="10" height="10"/><rect class="cnn-cell" data-item x="68.5" y="88.5" width="10" height="10"/><rect class="cnn-cell" data-item x="78.5" y="88.5" width="10" height="10"/><rect class="cnn-cell" data-item x="8.5" y="98.5" width="10" height="10"/><rect class="cnn-cell" data-item x="18.5" y="98.5" width="10" height="10"/><rect class="cnn-cell" data-item x="28.5" y="98.5" width="10" height="10"/><rect class="cnn-cell" data-item x="38.5" y="98.5" width="10" height="10"/><rect class="cnn-cell" data-item x="48.5" y="98.5" width="10" height="10"/><rect class="cnn-cell" data-item x="58.5" y="98.5" width="10" height="10"/><rect class="cnn-cell" data-item x="68.5" y="98.5" width="10" height="10"/><rect class="cnn-cell" data-item x="78.5" y="98.5" width="10" height="10"/></g>
  <rect class="cnn-k" x="8.5" y="28.5" width="30" height="30"/>
  <rect class="cnn-next" x="18.5" y="28.5" width="30" height="30"/>
  <g data-count="36"><rect class="cnn-cell" data-item x="128.5" y="38.5" width="10" height="10"/><rect class="cnn-cell" data-item x="138.5" y="38.5" width="10" height="10"/><rect class="cnn-cell" data-item x="148.5" y="38.5" width="10" height="10"/><rect class="cnn-cell" data-item x="158.5" y="38.5" width="10" height="10"/><rect class="cnn-cell" data-item x="168.5" y="38.5" width="10" height="10"/><rect class="cnn-cell" data-item x="178.5" y="38.5" width="10" height="10"/><rect class="cnn-cell" data-item x="128.5" y="48.5" width="10" height="10"/><rect class="cnn-cell" data-item x="138.5" y="48.5" width="10" height="10"/><rect class="cnn-cell" data-item x="148.5" y="48.5" width="10" height="10"/><rect class="cnn-cell" data-item x="158.5" y="48.5" width="10" height="10"/><rect class="cnn-cell" data-item x="168.5" y="48.5" width="10" height="10"/><rect class="cnn-cell" data-item x="178.5" y="48.5" width="10" height="10"/><rect class="cnn-cell" data-item x="128.5" y="58.5" width="10" height="10"/><rect class="cnn-cell" data-item x="138.5" y="58.5" width="10" height="10"/><rect class="cnn-cell" data-item x="148.5" y="58.5" width="10" height="10"/><rect class="cnn-cell" data-item x="158.5" y="58.5" width="10" height="10"/><rect class="cnn-cell" data-item x="168.5" y="58.5" width="10" height="10"/><rect class="cnn-cell" data-item x="178.5" y="58.5" width="10" height="10"/><rect class="cnn-cell" data-item x="128.5" y="68.5" width="10" height="10"/><rect class="cnn-cell" data-item x="138.5" y="68.5" width="10" height="10"/><rect class="cnn-cell" data-item x="148.5" y="68.5" width="10" height="10"/><rect class="cnn-cell" data-item x="158.5" y="68.5" width="10" height="10"/><rect class="cnn-cell" data-item x="168.5" y="68.5" width="10" height="10"/><rect class="cnn-cell" data-item x="178.5" y="68.5" width="10" height="10"/><rect class="cnn-cell" data-item x="128.5" y="78.5" width="10" height="10"/><rect class="cnn-cell" data-item x="138.5" y="78.5" width="10" height="10"/><rect class="cnn-cell" data-item x="148.5" y="78.5" width="10" height="10"/><rect class="cnn-cell" data-item x="158.5" y="78.5" width="10" height="10"/><rect class="cnn-cell" data-item x="168.5" y="78.5" width="10" height="10"/><rect class="cnn-cell" data-item x="178.5" y="78.5" width="10" height="10"/><rect class="cnn-cell" data-item x="128.5" y="88.5" width="10" height="10"/><rect class="cnn-cell" data-item x="138.5" y="88.5" width="10" height="10"/><rect class="cnn-cell" data-item x="148.5" y="88.5" width="10" height="10"/><rect class="cnn-cell" data-item x="158.5" y="88.5" width="10" height="10"/><rect class="cnn-cell" data-item x="168.5" y="88.5" width="10" height="10"/><rect class="cnn-cell" data-item x="178.5" y="88.5" width="10" height="10"/></g>
  <rect class="cnn-k" x="128.5" y="38.5" width="10" height="10"/>
  <g data-count="9"><rect class="cnn-cell" data-item x="240.5" y="53.5" width="10" height="10"/><rect class="cnn-cell" data-item x="250.5" y="53.5" width="10" height="10"/><rect class="cnn-cell" data-item x="260.5" y="53.5" width="10" height="10"/><rect class="cnn-cell" data-item x="240.5" y="63.5" width="10" height="10"/><rect class="cnn-cell" data-item x="250.5" y="63.5" width="10" height="10"/><rect class="cnn-cell" data-item x="260.5" y="63.5" width="10" height="10"/><rect class="cnn-cell" data-item x="240.5" y="73.5" width="10" height="10"/><rect class="cnn-cell" data-item x="250.5" y="73.5" width="10" height="10"/><rect class="cnn-cell" data-item x="260.5" y="73.5" width="10" height="10"/></g>
  <text class="fig-text" x="48" y="18" text-anchor="middle">image</text>
  <text class="fig-text" x="158" y="18" text-anchor="middle">feature map</text>
  <text class="fig-text" x="255" y="18" text-anchor="middle">pooled</text>
  <text class="fig-note" x="48" y="124" text-anchor="middle">8 by 8</text>
  <text class="fig-note" x="48" y="138" text-anchor="middle">kernel 3 by 3</text>
  <text class="fig-note" x="158" y="124" text-anchor="middle">6 by 6</text>
  <text class="fig-note" x="255" y="124" text-anchor="middle">3 by 3</text>
  <path class="fig-line" d="M92 68 H124" marker-end="url(#cnn-arrow)"/>
  <path class="fig-line" d="M192 68 H236" marker-end="url(#cnn-arrow)"/>
  <text class="fig-note" x="214" y="60" text-anchor="middle">pool</text>
  <text class="fig-note" x="108" y="60" text-anchor="middle">slide</text>
</svg>
```

```html figure=pool
<svg viewBox="0 0 300 160" role="img" aria-label="A 4 by 4 feature map split into four blocks of 2 by 2. Its rows are 1 3 0 2, 2 8 4 2, 5 1 3 3, 0 2 1 1. Max pooling keeps the largest number of each block: 8, 4, 5, 3. Average pooling keeps the mean of each block: 3.5, 2, 2, 2. The top left block, 1 3 2 8, and its results 8 and 3.5 are highlighted.">
  <style>.pool-cell { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .pool-on { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); stroke-width: 1; } .pool-split { fill: none; stroke: var(--fg); stroke-width: 2; }</style>
  <defs><marker id="pool-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="pool-on" x="8.5" y="22.5" width="28" height="28"/>
  <text class="fig-text" x="22" y="40" text-anchor="middle">1</text>
  <rect class="pool-on" x="36.5" y="22.5" width="28" height="28"/>
  <text class="fig-text" x="50" y="40" text-anchor="middle">3</text>
  <rect class="pool-cell" x="64.5" y="22.5" width="28" height="28"/>
  <text class="fig-note" x="78" y="40" text-anchor="middle">0</text>
  <rect class="pool-cell" x="92.5" y="22.5" width="28" height="28"/>
  <text class="fig-note" x="106" y="40" text-anchor="middle">2</text>
  <rect class="pool-on" x="8.5" y="50.5" width="28" height="28"/>
  <text class="fig-text" x="22" y="68" text-anchor="middle">2</text>
  <rect class="pool-on" x="36.5" y="50.5" width="28" height="28"/>
  <text class="fig-text" x="50" y="68" text-anchor="middle">8</text>
  <rect class="pool-cell" x="64.5" y="50.5" width="28" height="28"/>
  <text class="fig-note" x="78" y="68" text-anchor="middle">4</text>
  <rect class="pool-cell" x="92.5" y="50.5" width="28" height="28"/>
  <text class="fig-note" x="106" y="68" text-anchor="middle">2</text>
  <rect class="pool-cell" x="8.5" y="78.5" width="28" height="28"/>
  <text class="fig-note" x="22" y="96" text-anchor="middle">5</text>
  <rect class="pool-cell" x="36.5" y="78.5" width="28" height="28"/>
  <text class="fig-note" x="50" y="96" text-anchor="middle">1</text>
  <rect class="pool-cell" x="64.5" y="78.5" width="28" height="28"/>
  <text class="fig-note" x="78" y="96" text-anchor="middle">3</text>
  <rect class="pool-cell" x="92.5" y="78.5" width="28" height="28"/>
  <text class="fig-note" x="106" y="96" text-anchor="middle">3</text>
  <rect class="pool-cell" x="8.5" y="106.5" width="28" height="28"/>
  <text class="fig-note" x="22" y="124" text-anchor="middle">0</text>
  <rect class="pool-cell" x="36.5" y="106.5" width="28" height="28"/>
  <text class="fig-note" x="50" y="124" text-anchor="middle">2</text>
  <rect class="pool-cell" x="64.5" y="106.5" width="28" height="28"/>
  <text class="fig-note" x="78" y="124" text-anchor="middle">1</text>
  <rect class="pool-cell" x="92.5" y="106.5" width="28" height="28"/>
  <text class="fig-note" x="106" y="124" text-anchor="middle">1</text>
  <path class="pool-split" d="M64.5 22 V134 M8 78.5 H120"/>
  <rect class="pool-on" x="180.5" y="8.5" width="28" height="28"/>
  <text class="fig-text" x="194" y="26" text-anchor="middle">8</text>
  <rect class="pool-cell" x="208.5" y="8.5" width="28" height="28"/>
  <text class="fig-note" x="222" y="26" text-anchor="middle">4</text>
  <rect class="pool-cell" x="180.5" y="36.5" width="28" height="28"/>
  <text class="fig-note" x="194" y="54" text-anchor="middle">5</text>
  <rect class="pool-cell" x="208.5" y="36.5" width="28" height="28"/>
  <text class="fig-note" x="222" y="54" text-anchor="middle">3</text>
  <text class="fig-text" x="244" y="40">max</text>
  <rect class="pool-on" x="180.5" y="84.5" width="28" height="28"/>
  <text class="fig-text" x="194" y="102" text-anchor="middle">3.5</text>
  <rect class="pool-cell" x="208.5" y="84.5" width="28" height="28"/>
  <text class="fig-note" x="222" y="102" text-anchor="middle">2</text>
  <rect class="pool-cell" x="180.5" y="112.5" width="28" height="28"/>
  <text class="fig-note" x="194" y="130" text-anchor="middle">2</text>
  <rect class="pool-cell" x="208.5" y="112.5" width="28" height="28"/>
  <text class="fig-note" x="222" y="130" text-anchor="middle">2</text>
  <text class="fig-text" x="244" y="116">average</text>
  <path class="fig-line" d="M126 64 L174 40" marker-end="url(#pool-arrow)"/>
  <path class="fig-line" d="M126 92 L174 108" marker-end="url(#pool-arrow)"/>
  <text class="fig-note" x="64" y="14" text-anchor="middle">feature map</text>
  <text class="fig-note" x="8" y="152">4 by 4, in blocks of 2 by 2</text>
</svg>
```

```html figure=rnn
<svg viewBox="0 0 300 156" role="img" aria-label="An RNN unrolled over the words I, love, to, read. Each word enters a box from below; the boxes are the states h1 to h4. An arrow carries each state to the next box. From h4 an arrow points up to the next word, still to be predicted. The four boxes are the same cell with the same weights, used once per word.">
  <style>.rnn-cell { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="rnn-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="rnn-cell" id="rnn-c1" x="18.5" y="56.5" width="44" height="28" rx="4"/>
  <text class="fig-text" x="40" y="74" text-anchor="middle">h<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <path class="fig-line" d="M40 110 V85" marker-end="url(#rnn-arrow)" data-to="rnn-c1"/>
  <text class="fig-note" x="40" y="124" text-anchor="middle">I</text>
  <path class="fig-line" d="M62.5 70.5 H86" marker-end="url(#rnn-arrow)" data-to="rnn-c2"/>
  <rect class="rnn-cell" id="rnn-c2" x="86.5" y="56.5" width="44" height="28" rx="4"/>
  <text class="fig-text" x="108" y="74" text-anchor="middle">h<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <path class="fig-line" d="M108 110 V85" marker-end="url(#rnn-arrow)" data-to="rnn-c2"/>
  <text class="fig-note" x="108" y="124" text-anchor="middle">love</text>
  <path class="fig-line" d="M130.5 70.5 H154" marker-end="url(#rnn-arrow)" data-to="rnn-c3"/>
  <rect class="rnn-cell" id="rnn-c3" x="154.5" y="56.5" width="44" height="28" rx="4"/>
  <text class="fig-text" x="176" y="74" text-anchor="middle">h<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <path class="fig-line" d="M176 110 V85" marker-end="url(#rnn-arrow)" data-to="rnn-c3"/>
  <text class="fig-note" x="176" y="124" text-anchor="middle">to</text>
  <path class="fig-line" d="M198.5 70.5 H222" marker-end="url(#rnn-arrow)" data-to="rnn-c4"/>
  <rect class="rnn-cell" id="rnn-c4" x="222.5" y="56.5" width="44" height="28" rx="4"/>
  <text class="fig-text" x="244" y="74" text-anchor="middle">h<tspan dy="3">4</tspan><tspan dy="-3"></tspan></text>
  <path class="fig-line" d="M244 110 V85" marker-end="url(#rnn-arrow)" data-to="rnn-c4"/>
  <text class="fig-note" x="244" y="124" text-anchor="middle">read</text>
  <path class="fig-line" d="M244 56 V34" marker-end="url(#rnn-arrow)"/>
  <text class="fig-text" x="244" y="24" text-anchor="middle">next word?</text>
  <text class="fig-note" x="74" y="50" text-anchor="middle">state</text>
  <text class="fig-note" x="150" y="146" text-anchor="middle">same weights at every step</text>
</svg>
```

```html figure=prices
<svg viewBox="0 0 300 148" role="img" aria-label="Thirty dots, the closing price of a share on days 1 to 30, joined by a line. A hollow dot marked with a question mark on day 31 is the price to predict. A dashed curve runs from day 1, highlighted, to day 31: the prediction may depend on a value 30 steps back.">
  <style>.prices-line { fill: none; stroke: var(--muted); stroke-opacity: 0.6; } .prices-dot { fill: var(--muted); } .prices-on { fill: var(--accent); } .prices-new { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; } .prices-arc { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; }</style>
  <defs><marker id="prices-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M14 108 H290"/>
  <polyline class="prices-line" points="20.0,46.0 28.4,48.0 36.8,52.0 45.2,50.0 53.6,44.0 62.0,50.0 70.4,56.0 78.8,52.0 87.2,58.0 95.6,60.0 104.0,56.0 112.4,62.0 120.8,58.0 129.2,62.0 137.6,68.0 146.0,74.0 154.4,72.0 162.8,70.0 171.2,76.0 179.6,80.0 188.0,86.0 196.4,82.0 204.8,80.0 213.2,86.0 221.6,82.0 230.0,88.0 238.4,92.0 246.8,86.0 255.2,80.0 263.6,76.0"/>
  <g data-count="30"><circle class="prices-on" data-item cx="20.0" cy="46.0" r="3"/><circle class="prices-dot" data-item cx="28.4" cy="48.0" r="2.2"/><circle class="prices-dot" data-item cx="36.8" cy="52.0" r="2.2"/><circle class="prices-dot" data-item cx="45.2" cy="50.0" r="2.2"/><circle class="prices-dot" data-item cx="53.6" cy="44.0" r="2.2"/><circle class="prices-dot" data-item cx="62.0" cy="50.0" r="2.2"/><circle class="prices-dot" data-item cx="70.4" cy="56.0" r="2.2"/><circle class="prices-dot" data-item cx="78.8" cy="52.0" r="2.2"/><circle class="prices-dot" data-item cx="87.2" cy="58.0" r="2.2"/><circle class="prices-dot" data-item cx="95.6" cy="60.0" r="2.2"/><circle class="prices-dot" data-item cx="104.0" cy="56.0" r="2.2"/><circle class="prices-dot" data-item cx="112.4" cy="62.0" r="2.2"/><circle class="prices-dot" data-item cx="120.8" cy="58.0" r="2.2"/><circle class="prices-dot" data-item cx="129.2" cy="62.0" r="2.2"/><circle class="prices-dot" data-item cx="137.6" cy="68.0" r="2.2"/><circle class="prices-dot" data-item cx="146.0" cy="74.0" r="2.2"/><circle class="prices-dot" data-item cx="154.4" cy="72.0" r="2.2"/><circle class="prices-dot" data-item cx="162.8" cy="70.0" r="2.2"/><circle class="prices-dot" data-item cx="171.2" cy="76.0" r="2.2"/><circle class="prices-dot" data-item cx="179.6" cy="80.0" r="2.2"/><circle class="prices-dot" data-item cx="188.0" cy="86.0" r="2.2"/><circle class="prices-dot" data-item cx="196.4" cy="82.0" r="2.2"/><circle class="prices-dot" data-item cx="204.8" cy="80.0" r="2.2"/><circle class="prices-dot" data-item cx="213.2" cy="86.0" r="2.2"/><circle class="prices-dot" data-item cx="221.6" cy="82.0" r="2.2"/><circle class="prices-dot" data-item cx="230.0" cy="88.0" r="2.2"/><circle class="prices-dot" data-item cx="238.4" cy="92.0" r="2.2"/><circle class="prices-dot" data-item cx="246.8" cy="86.0" r="2.2"/><circle class="prices-dot" data-item cx="255.2" cy="80.0" r="2.2"/><circle class="prices-dot" data-item cx="263.6" cy="76.0" r="2.2"/></g>
  <circle class="prices-new" cx="272.0" cy="76.0" r="3.5"/>
  <text class="fig-text" x="272.0" y="66.0" text-anchor="middle">?</text>
  <path class="prices-arc" d="M20.0 40.0 Q146.0 -10 270.0 54.0" marker-end="url(#prices-arrow)"/>
  <text class="fig-note" x="20.0" y="124" text-anchor="middle">day 1</text>
  <text class="fig-text" x="272.0" y="124" text-anchor="middle">day 31</text>
  <text class="fig-note" x="150" y="140" text-anchor="middle">closing price, one dot a day</text>
</svg>
```

```html figure=lstm
<svg viewBox="0 0 300 160" role="img" aria-label="One step of an LSTM. The memory, highlighted, runs across the top from left to right. On it sit the forget gate, which drops part of what the memory holds, and the input gate, which adds new information. Below, the output gate reads the memory and gives the new state. The current word and the previous state feed all three gates.">
  <style>.lstm-mem { fill: none; stroke: var(--accent); stroke-width: 2.5; }</style>
  <defs><marker id="lstm-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="lstm-mem" d="M8 48 H290" marker-end="url(#lstm-arrow)"/>
  <rect class="fig-box" id="lstm-f" x="66.5" y="36.5" width="60" height="24" rx="4"/>
  <text class="fig-text" x="96.5" y="52.5" text-anchor="middle">forget</text>
  <rect class="fig-box" id="lstm-i" x="146.5" y="36.5" width="60" height="24" rx="4"/>
  <text class="fig-text" x="176.5" y="52.5" text-anchor="middle">input</text>
  <rect class="fig-box" id="lstm-o" x="216.5" y="84.5" width="64" height="24" rx="4"/>
  <text class="fig-text" x="248.5" y="100.5" text-anchor="middle">output</text>
  <path class="fig-line" d="M262.5 48.5 V84" marker-end="url(#lstm-arrow)" data-to="lstm-o"/>
  <path class="fig-line" d="M24 130.5 H232.5 V109" marker-end="url(#lstm-arrow)" data-to="lstm-o"/>
  <path class="fig-line" d="M96.5 130.5 V61" marker-end="url(#lstm-arrow)" data-to="lstm-f"/>
  <path class="fig-line" d="M176.5 130.5 V61" marker-end="url(#lstm-arrow)" data-to="lstm-i"/>
  <path class="fig-line" d="M264.5 109 V136" marker-end="url(#lstm-arrow)"/>
  <text class="fig-note" x="8" y="24">memory in</text>
  <text class="fig-note" x="292" y="24" text-anchor="end">memory out</text>
  <text class="fig-note" x="96.5" y="24" text-anchor="middle">drops</text>
  <text class="fig-note" x="176.5" y="24" text-anchor="middle">adds</text>
  <text class="fig-note" x="24" y="148">word + previous state</text>
  <text class="fig-note" x="264.5" y="152" text-anchor="middle">new state</text>
</svg>
```

```html figure=cellsize
<svg viewBox="0 0 300 146" role="img" aria-label="The memory cell of an LSTM drawn as a row of 4 numbers at three moments: after word 1 it holds 0.0, 0.3, -0.2, 0.0; after word 2 it holds 0.5, 0.3, -0.2, 0.1; after word 50 it holds 0.5, -0.6, 0.9, 0.1. The row has the same length every time; the numbers that changed since the row above are highlighted.">
  <style>.cellsize-cell { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .cellsize-on { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); stroke-width: 1; }</style>
  <path class="fig-line" d="M104.5 22 V18 H280.5 V22"/>
  <text class="fig-note" x="192" y="12" text-anchor="middle">length fixed before training</text>
  <text class="fig-note" x="96" y="47" text-anchor="end">after word 1</text>
  <rect class="cellsize-cell" x="104.5" y="32.5" width="44" height="22"/>
  <text class="fig-note" x="126" y="47" text-anchor="middle">0.0</text>
  <rect class="cellsize-cell" x="148.5" y="32.5" width="44" height="22"/>
  <text class="fig-note" x="170" y="47" text-anchor="middle">0.3</text>
  <rect class="cellsize-cell" x="192.5" y="32.5" width="44" height="22"/>
  <text class="fig-note" x="214" y="47" text-anchor="middle">-0.2</text>
  <rect class="cellsize-cell" x="236.5" y="32.5" width="44" height="22"/>
  <text class="fig-note" x="258" y="47" text-anchor="middle">0.0</text>
  <text class="fig-note" x="96" y="79" text-anchor="end">after word 2</text>
  <rect class="cellsize-on" x="104.5" y="64.5" width="44" height="22"/>
  <text class="fig-text" x="126" y="79" text-anchor="middle">0.5</text>
  <rect class="cellsize-cell" x="148.5" y="64.5" width="44" height="22"/>
  <text class="fig-note" x="170" y="79" text-anchor="middle">0.3</text>
  <rect class="cellsize-cell" x="192.5" y="64.5" width="44" height="22"/>
  <text class="fig-note" x="214" y="79" text-anchor="middle">-0.2</text>
  <rect class="cellsize-on" x="236.5" y="64.5" width="44" height="22"/>
  <text class="fig-text" x="258" y="79" text-anchor="middle">0.1</text>
  <text class="fig-note" x="96" y="111" text-anchor="end">after word 50</text>
  <rect class="cellsize-cell" x="104.5" y="96.5" width="44" height="22"/>
  <text class="fig-note" x="126" y="111" text-anchor="middle">0.5</text>
  <rect class="cellsize-on" x="148.5" y="96.5" width="44" height="22"/>
  <text class="fig-text" x="170" y="111" text-anchor="middle">-0.6</text>
  <rect class="cellsize-on" x="192.5" y="96.5" width="44" height="22"/>
  <text class="fig-text" x="214" y="111" text-anchor="middle">0.9</text>
  <rect class="cellsize-cell" x="236.5" y="96.5" width="44" height="22"/>
  <text class="fig-note" x="258" y="111" text-anchor="middle">0.1</text>
  <text class="fig-note" x="192" y="138" text-anchor="middle">real cells: hundreds of numbers</text>
</svg>
```

```html figure=attention
<svg viewBox="0 0 300 156" role="img" aria-label="Two rows of the same five boxes: I, love, to, read, and a question mark for the next word. In the top row, labelled RNN, arrows join each word only to the next, so information reaches the question mark one step at a time. In the bottom row, labelled attention, a curved arrow runs from every earlier word straight to the question mark; these arrows are highlighted.">
  <style>.attention-q { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; } .attention-arc { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="attention-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="16">RNN: step by step</text>
  <rect class="fig-box" id="attention-a0" x="10.5" y="26.5" width="48" height="24" rx="4"/>
  <text class="fig-note" x="34.5" y="42.5" text-anchor="middle">I</text>
  <rect class="fig-box" id="attention-a1" x="68.5" y="26.5" width="48" height="24" rx="4"/>
  <text class="fig-note" x="92.5" y="42.5" text-anchor="middle">love</text>
  <rect class="fig-box" id="attention-a2" x="126.5" y="26.5" width="48" height="24" rx="4"/>
  <text class="fig-note" x="150.5" y="42.5" text-anchor="middle">to</text>
  <rect class="fig-box" id="attention-a3" x="184.5" y="26.5" width="48" height="24" rx="4"/>
  <text class="fig-note" x="208.5" y="42.5" text-anchor="middle">read</text>
  <rect class="attention-q" id="attention-a4" x="242.5" y="26.5" width="48" height="24" rx="4"/>
  <text class="fig-text" x="266.5" y="42.5" text-anchor="middle">?</text>
  <path class="fig-line" d="M59 38.5 H68" marker-end="url(#attention-arrow)" data-to="attention-a1"/>
  <path class="fig-line" d="M117 38.5 H126" marker-end="url(#attention-arrow)" data-to="attention-a2"/>
  <path class="fig-line" d="M175 38.5 H184" marker-end="url(#attention-arrow)" data-to="attention-a3"/>
  <path class="fig-line" d="M233 38.5 H242" marker-end="url(#attention-arrow)" data-to="attention-a4"/>
  <text class="fig-text" x="8" y="80">attention: all at once</text>
  <rect class="fig-box" id="attention-b0" x="10.5" y="122.5" width="48" height="24" rx="4"/>
  <text class="fig-note" x="34.5" y="138.5" text-anchor="middle">I</text>
  <rect class="fig-box" id="attention-b1" x="68.5" y="122.5" width="48" height="24" rx="4"/>
  <text class="fig-note" x="92.5" y="138.5" text-anchor="middle">love</text>
  <rect class="fig-box" id="attention-b2" x="126.5" y="122.5" width="48" height="24" rx="4"/>
  <text class="fig-note" x="150.5" y="138.5" text-anchor="middle">to</text>
  <rect class="fig-box" id="attention-b3" x="184.5" y="122.5" width="48" height="24" rx="4"/>
  <text class="fig-note" x="208.5" y="138.5" text-anchor="middle">read</text>
  <rect class="attention-q" id="attention-b4" x="242.5" y="122.5" width="48" height="24" rx="4"/>
  <text class="fig-text" x="266.5" y="138.5" text-anchor="middle">?</text>
  <path class="attention-arc" d="M34.5 122 C34.5 72 249 72 249 122" marker-end="url(#attention-arrow)" data-to="attention-b4"/>
  <path class="attention-arc" d="M92.5 122 C92.5 81 260 81 260 122" marker-end="url(#attention-arrow)" data-to="attention-b4"/>
  <path class="attention-arc" d="M150.5 122 C150.5 90 271 90 271 122" marker-end="url(#attention-arrow)" data-to="attention-b4"/>
  <path class="attention-arc" d="M208.5 122 C208.5 99 282 99 282 122" marker-end="url(#attention-arrow)" data-to="attention-b4"/>
</svg>
```

```html figure=timeline
<svg viewBox="0 0 300 408" role="img" aria-label="A timeline from 1940 at the top to 2025 at the bottom. Filled dots, the ideas this course teaches: the first artificial neuron, by McCulloch and Pitts, 1943, the perceptron 1958, the XOR problem 1969, backpropagation 1974, early RNNs in the 1980s, LeNet, a CNN, 1989, LSTM 1997, AlexNet 2012, the transformer 2017 and BERT 2018. Hollow dots, not taught as topics: GANs 2014 and ChatGPT 2022. Long gaps early on; the events crowd together after 2010.">
  <style>.timeline-on { fill: var(--accent); stroke: var(--accent); } .timeline-off { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .timeline-lead { fill: none; stroke: var(--muted); stroke-opacity: 0.6; stroke-width: 1; }</style>
  <path class="fig-line" d="M40.5 16 V396"/>
  <path class="fig-line" d="M36 60.7 H40"/>
  <text class="fig-note" x="32" y="64.7" text-anchor="end">1950</text>
  <path class="fig-line" d="M36 172.5 H40"/>
  <text class="fig-note" x="32" y="176.5" text-anchor="end">1975</text>
  <path class="fig-line" d="M36 284.2 H40"/>
  <text class="fig-note" x="32" y="288.2" text-anchor="end">2000</text>
  <path class="fig-line" d="M36 396.0 H40"/>
  <text class="fig-note" x="32" y="400.0" text-anchor="end">2025</text>
  <path class="timeline-lead" d="M43 29.4 L78 25.4"/>
  <circle class="timeline-on" cx="40.5" cy="29.4" r="2.4"/>
  <text class="fig-note" x="82" y="29.4">1943</text>
  <text class="fig-text" x="122" y="29.4">artificial neuron</text>
  <path class="timeline-lead" d="M43 96.5 L78 92.5"/>
  <circle class="timeline-on" cx="40.5" cy="96.5" r="2.4"/>
  <text class="fig-note" x="82" y="96.5">1958</text>
  <text class="fig-text" x="122" y="96.5">perceptron</text>
  <path class="timeline-lead" d="M43 145.6 L78 141.6"/>
  <circle class="timeline-on" cx="40.5" cy="145.6" r="2.4"/>
  <text class="fig-note" x="82" y="145.6">1969</text>
  <text class="fig-text" x="122" y="145.6">XOR problem</text>
  <path class="timeline-lead" d="M43 168.0 L78 164.0"/>
  <circle class="timeline-on" cx="40.5" cy="168.0" r="2.4"/>
  <text class="fig-note" x="82" y="168.0">1974</text>
  <text class="fig-text" x="122" y="168.0">backpropagation</text>
  <path class="timeline-lead" d="M43 221.6 L78 215.9"/>
  <circle class="timeline-on" cx="40.5" cy="221.6" r="2.4"/>
  <text class="fig-note" x="82" y="219.9">1980s</text>
  <text class="fig-text" x="122" y="219.9">early RNNs</text>
  <path class="timeline-lead" d="M43 235.1 L78 232.9"/>
  <circle class="timeline-on" cx="40.5" cy="235.1" r="2.4"/>
  <text class="fig-note" x="82" y="236.9">1989</text>
  <text class="fig-text" x="122" y="236.9">LeNet, a CNN</text>
  <path class="timeline-lead" d="M43 270.8 L78 266.8"/>
  <circle class="timeline-on" cx="40.5" cy="270.8" r="2.4"/>
  <text class="fig-note" x="82" y="270.8">1997</text>
  <text class="fig-text" x="122" y="270.8">LSTM</text>
  <path class="timeline-lead" d="M43 337.9 L78 320.4"/>
  <circle class="timeline-on" cx="40.5" cy="337.9" r="2.4"/>
  <text class="fig-note" x="82" y="324.4">2012</text>
  <text class="fig-text" x="122" y="324.4">AlexNet</text>
  <path class="timeline-lead" d="M43 346.8 L78 337.4"/>
  <circle class="timeline-off" cx="40.5" cy="346.8" r="2.4"/>
  <text class="fig-note" x="82" y="341.4">2014</text>
  <text class="fig-note" x="122" y="341.4">GANs</text>
  <path class="timeline-lead" d="M43 360.2 L78 354.4"/>
  <circle class="timeline-on" cx="40.5" cy="360.2" r="2.4"/>
  <text class="fig-note" x="82" y="358.4">2017</text>
  <text class="fig-text" x="122" y="358.4">transformer</text>
  <path class="timeline-lead" d="M43 364.7 L78 371.4"/>
  <circle class="timeline-on" cx="40.5" cy="364.7" r="2.4"/>
  <text class="fig-note" x="82" y="375.4">2018</text>
  <text class="fig-text" x="122" y="375.4">BERT</text>
  <path class="timeline-lead" d="M43 382.6 L78 388.4"/>
  <circle class="timeline-off" cx="40.5" cy="382.6" r="2.4"/>
  <text class="fig-note" x="82" y="392.4">2022</text>
  <text class="fig-note" x="122" y="392.4">ChatGPT</text>
</svg>
```
