## Figures

```html figure=rules
<svg viewBox="0 0 300 242" role="img" aria-label="Six stages of a CNN from top to bottom, joined by arrows: convolution, ReLU, max pooling, flatten, fully connected, softmax. Beside each, what it learns. Convolution, highlighted: k times k times C in, plus 1, times C out. ReLU: 0. Max pooling: 0. Flatten: 0. Fully connected, highlighted: n in times n out plus n out. Softmax: 0.">
  <style>.rules-learn { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="rules-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="rules-learn" id="rules-b0" x="8.5" y="8.5" width="112" height="26" rx="4"/>
  <text class="fig-text" x="64.5" y="25.5" text-anchor="middle">convolution</text>
  <text class="fig-text" x="132" y="18">(k x k x C_in + 1)</text>
  <text class="fig-text" x="132" y="32">x C_out</text>
  <rect class="fig-box" id="rules-b1" x="8.5" y="48.5" width="112" height="26" rx="4"/>
  <text class="fig-note" x="64.5" y="65.5" text-anchor="middle">ReLU</text>
  <text class="fig-note" x="132" y="65.5">0</text>
  <rect class="fig-box" id="rules-b2" x="8.5" y="88.5" width="112" height="26" rx="4"/>
  <text class="fig-note" x="64.5" y="105.5" text-anchor="middle">max pooling</text>
  <text class="fig-note" x="132" y="105.5">0</text>
  <rect class="fig-box" id="rules-b3" x="8.5" y="128.5" width="112" height="26" rx="4"/>
  <text class="fig-note" x="64.5" y="145.5" text-anchor="middle">flatten</text>
  <text class="fig-note" x="132" y="145.5">0</text>
  <rect class="rules-learn" id="rules-b4" x="8.5" y="168.5" width="112" height="26" rx="4"/>
  <text class="fig-text" x="64.5" y="185.5" text-anchor="middle">fully connected</text>
  <text class="fig-text" x="132" y="185.5">n_in x n_out + n_out</text>
  <rect class="fig-box" id="rules-b5" x="8.5" y="208.5" width="112" height="26" rx="4"/>
  <text class="fig-note" x="64.5" y="225.5" text-anchor="middle">softmax</text>
  <text class="fig-note" x="132" y="225.5">0</text>
  <path class="fig-line" d="M64.5 34.5 L64.5 48.5" marker-end="url(#rules-arrow)" data-to="rules-b1"/>
  <path class="fig-line" d="M64.5 74.5 L64.5 88.5" marker-end="url(#rules-arrow)" data-to="rules-b2"/>
  <path class="fig-line" d="M64.5 114.5 L64.5 128.5" marker-end="url(#rules-arrow)" data-to="rules-b3"/>
  <path class="fig-line" d="M64.5 154.5 L64.5 168.5" marker-end="url(#rules-arrow)" data-to="rules-b4"/>
  <path class="fig-line" d="M64.5 194.5 L64.5 208.5" marker-end="url(#rules-arrow)" data-to="rules-b5"/>
</svg>
```

```html figure=fc
<svg viewBox="0 0 300 184" role="img" aria-label="A fully connected layer drawn left to right. Three input nodes hold 2, -1 and 3. Two output nodes, highlighted, hold 1.6 and -0.6. Every input is joined to every output by a line, 6 lines in all. Above the first output its bias, 0.1; below the second its bias, -0.2. Beside the outputs, ReLU gives 1.6 and 0.">
  <style>.fc-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .fc-out { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; } .fc-wire { fill: none; stroke: var(--muted); stroke-width: 1; }</style>
  <path class="fc-wire" d="M40 42 L170 64 M40 42 L170 110 M40 87 L170 64 M40 87 L170 110 M40 132 L170 64 M40 132 L170 110"/>
  <circle class="fc-node" cx="40" cy="42" r="15"/>
  <circle class="fc-node" cx="40" cy="87" r="15"/>
  <circle class="fc-node" cx="40" cy="132" r="15"/>
  <text class="fig-text" x="40" y="46" text-anchor="middle">2</text>
  <text class="fig-text" x="40" y="91" text-anchor="middle">-1</text>
  <text class="fig-text" x="40" y="136" text-anchor="middle">3</text>
  <circle class="fc-out" cx="170" cy="64" r="18"/>
  <circle class="fc-out" cx="170" cy="110" r="18"/>
  <text class="fig-text" x="170" y="68" text-anchor="middle">1.6</text>
  <text class="fig-text" x="170" y="114" text-anchor="middle">-0.6</text>
  <text class="fig-note" x="170" y="38" text-anchor="middle">b = 0.1</text>
  <text class="fig-note" x="170" y="144" text-anchor="middle">b = -0.2</text>
  <text class="fig-note" x="200" y="68">ReLU: 1.6</text>
  <text class="fig-note" x="200" y="114">ReLU: 0</text>
  <text class="fig-note" x="40" y="172" text-anchor="middle">inputs</text>
  <text class="fig-text" x="105" y="172" text-anchor="middle">6 weights</text>
  <text class="fig-note" x="170" y="172" text-anchor="middle">outputs</text>
</svg>
```

```html figure=layer
<svg viewBox="0 0 300 136" role="img" aria-label="A 64 by 64 by 3 input, a stack of three squares, flows through one filter of 3 by 3 by 3, drawn enlarged and highlighted, which has 28 parameters. There are 10 such filters, 280 parameters in all, and they give an output of 62 by 62 by 10, a stack of ten squares.">
  <style>.layer-sq { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .layer-f { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="layer-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="layer-sq" x="14.5" y="14.5" width="56" height="56"/>
  <rect class="layer-sq" x="11.5" y="17.5" width="56" height="56"/>
  <rect class="layer-sq" x="8.5" y="20.5" width="56" height="56"/>
  <text class="fig-note" x="39" y="98" text-anchor="middle">64 x 64 x 3</text>
  <text class="fig-note" x="39" y="114" text-anchor="middle">input</text>
  <rect class="layer-f" x="128.5" y="30.5" width="18" height="18"/>
  <rect class="layer-f" x="125.5" y="33.5" width="18" height="18"/>
  <rect class="layer-f" x="122.5" y="36.5" width="18" height="18"/>
  <text class="fig-note" x="134" y="76" text-anchor="middle">3 x 3 x 3</text>
  <text class="fig-text" x="134" y="92" text-anchor="middle">28 parameters</text>
  <text class="fig-note" x="134" y="108" text-anchor="middle">x 10 filters</text>
  <text class="fig-text" x="134" y="124" text-anchor="middle">= 280</text>
  <rect class="layer-sq" x="236.5" y="20.5" width="54" height="54"/>
  <rect class="layer-sq" x="234.5" y="22.5" width="54" height="54"/>
  <rect class="layer-sq" x="232.5" y="24.5" width="54" height="54"/>
  <rect class="layer-sq" x="230.5" y="26.5" width="54" height="54"/>
  <rect class="layer-sq" x="228.5" y="28.5" width="54" height="54"/>
  <rect class="layer-sq" x="226.5" y="30.5" width="54" height="54"/>
  <rect class="layer-sq" x="224.5" y="32.5" width="54" height="54"/>
  <rect class="layer-sq" x="222.5" y="34.5" width="54" height="54"/>
  <rect class="layer-sq" x="220.5" y="36.5" width="54" height="54"/>
  <rect class="layer-sq" x="218.5" y="38.5" width="54" height="54"/>
  <text class="fig-note" x="292" y="112" text-anchor="end">62 x 62 x 10</text>
  <text class="fig-note" x="292" y="128" text-anchor="end">output</text>
  <path class="fig-line" d="M76 45 L121.5 45" marker-end="url(#layer-arrow)"/>
  <path class="fig-line" d="M154 56 L217.5 56" marker-end="url(#layer-arrow)"/>
</svg>
```

```html figure=ratio
<svg viewBox="0 0 300 116" role="img" aria-label="Two horizontal bars on one linear scale. The fully connected layer on 28 by 28 by 64 with 128 outputs: 6,422,656 parameters, a bar across the whole width. The convolution of 128 filters of 5 by 5 on the same input: 204,928 parameters, a highlighted sliver about a thirty-first as long.">
  <style>.ratio-fc { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .ratio-conv { fill: var(--accent); stroke: var(--accent); stroke-width: 1; } .ratio-fill { stroke: none; } .ratio-edge { fill: none; }</style>
  <text class="fig-note" x="8" y="20">fully connected: 6,422,656</text>
  <rect class="ratio-fc ratio-fill" x="8.5" y="28.5" width="280" height="20" data-value="6422656" data-dim="w"/><rect class="ratio-fc ratio-edge" x="8.5" y="28.5" width="280" height="20"/>
  <text class="fig-text" x="8" y="76">convolution: 204,928</text>
  <rect class="ratio-conv ratio-fill" x="8.5" y="84.5" width="8.93" height="20" data-value="204928" data-dim="w"/><rect class="ratio-conv ratio-edge" x="8.5" y="84.5" width="8.93" height="20"/>
  <text class="fig-text" x="26" y="99">about 31 times fewer</text>
</svg>
```

```html figure=ledger
<svg viewBox="0 0 300 278" role="img" aria-label="The small CNN as seven rows, each with the layer, its output shape and a bar for its parameters on one scale. Input, 32 by 32 by 3. Convolution 5 by 5 with 16 filters, 28 by 28 by 16, 1,216. Max pool, 14 by 14 by 16, 0. Convolution 3 by 3 with 32 filters and padding 1, 14 by 14 by 32, 4,640. Max pool, 7 by 7 by 32, 0. Flatten, 1,568, 0. Fully connected, 10 outputs, 15,690, about 73 percent of the total, highlighted.">
  <style>.ledger-bar { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .ledger-big { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; } .ledger-fill { stroke: none; } .ledger-edge { fill: none; }</style>
  <text class="fig-note" x="8" y="20">input</text>
  <text class="fig-note" x="292" y="20" text-anchor="end">32 x 32 x 3</text>
  <text class="fig-note" x="8" y="58">conv 5x5, 16 filters</text>
  <text class="fig-note" x="292" y="58" text-anchor="end">28 x 28 x 16</text>
  <rect class="ledger-bar ledger-fill" x="8.5" y="64.5" width="14.73" height="12" data-value="1216" data-dim="w"/><rect class="ledger-bar ledger-edge" x="8.5" y="64.5" width="14.73" height="12"/>
  <text class="fig-note" x="29" y="75">1,216</text>
  <text class="fig-note" x="8" y="96">max pool 2x2</text>
  <text class="fig-note" x="292" y="96" text-anchor="end">14 x 14 x 16</text>
  <text class="fig-note" x="8" y="113">0</text>
  <text class="fig-note" x="8" y="134">conv 3x3, 32, pad 1</text>
  <text class="fig-note" x="292" y="134" text-anchor="end">14 x 14 x 32</text>
  <rect class="ledger-bar ledger-fill" x="8.5" y="140.5" width="56.19" height="12" data-value="4640" data-dim="w"/><rect class="ledger-bar ledger-edge" x="8.5" y="140.5" width="56.19" height="12"/>
  <text class="fig-note" x="71" y="151">4,640</text>
  <text class="fig-note" x="8" y="172">max pool 2x2</text>
  <text class="fig-note" x="292" y="172" text-anchor="end">7 x 7 x 32</text>
  <text class="fig-note" x="8" y="189">0</text>
  <text class="fig-note" x="8" y="210">flatten</text>
  <text class="fig-note" x="292" y="210" text-anchor="end">1,568</text>
  <text class="fig-note" x="8" y="227">0</text>
  <text class="fig-text" x="8" y="248">fully connected</text>
  <text class="fig-note" x="292" y="248" text-anchor="end">10</text>
  <rect class="ledger-big ledger-fill" x="8.5" y="254.5" width="190" height="12" data-value="15690" data-dim="w"/><rect class="ledger-big ledger-edge" x="8.5" y="254.5" width="190" height="12"/>
  <text class="fig-text" x="205" y="265">15,690 (73%)</text>
</svg>
```

```html figure=flat
<svg viewBox="0 0 300 186" role="img" aria-label="On the left, a stack of 7 maps of 3 by 3. An arrow marked flatten leads to a column of cells standing for the 63 values of the row. Every cell is joined to every one of 10 output nodes, highlighted, 630 weights in all, and each output has one bias, 10 biases in all.">
  <style>.flat-sq { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .flat-cell { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .flat-out { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; } .flat-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.6; stroke-width: 0.75; }</style>
  <defs><marker id="flat-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="flat-sq" x="26.5" y="66.5" width="30" height="30"/>
  <rect class="flat-sq" x="23.5" y="69.5" width="30" height="30"/>
  <rect class="flat-sq" x="20.5" y="72.5" width="30" height="30"/>
  <rect class="flat-sq" x="17.5" y="75.5" width="30" height="30"/>
  <rect class="flat-sq" x="14.5" y="78.5" width="30" height="30"/>
  <rect class="flat-sq" x="11.5" y="81.5" width="30" height="30"/>
  <rect class="flat-sq" x="8.5" y="84.5" width="30" height="30"/>
  <text class="fig-note" x="34" y="134" text-anchor="middle">3 x 3 x 7</text>
  <path class="fig-line" d="M62 92 L104 92" marker-end="url(#flat-arrow)"/>
  <text class="fig-note" x="80" y="82" text-anchor="middle">flatten</text>
  <path class="flat-wire" d="M118 37 L208 22.5 M118 37 L208 37.5 M118 37 L208 52.5 M118 37 L208 67.5 M118 37 L208 82.5 M118 37 L208 97.5 M118 37 L208 112.5 M118 37 L208 127.5 M118 37 L208 142.5 M118 37 L208 157.5 M118 57 L208 22.5 M118 57 L208 37.5 M118 57 L208 52.5 M118 57 L208 67.5 M118 57 L208 82.5 M118 57 L208 97.5 M118 57 L208 112.5 M118 57 L208 127.5 M118 57 L208 142.5 M118 57 L208 157.5 M118 77 L208 22.5 M118 77 L208 37.5 M118 77 L208 52.5 M118 77 L208 67.5 M118 77 L208 82.5 M118 77 L208 97.5 M118 77 L208 112.5 M118 77 L208 127.5 M118 77 L208 142.5 M118 77 L208 157.5 M118 97 L208 22.5 M118 97 L208 37.5 M118 97 L208 52.5 M118 97 L208 67.5 M118 97 L208 82.5 M118 97 L208 97.5 M118 97 L208 112.5 M118 97 L208 127.5 M118 97 L208 142.5 M118 97 L208 157.5 M118 117 L208 22.5 M118 117 L208 37.5 M118 117 L208 52.5 M118 117 L208 67.5 M118 117 L208 82.5 M118 117 L208 97.5 M118 117 L208 112.5 M118 117 L208 127.5 M118 117 L208 142.5 M118 117 L208 157.5 M118 137 L208 22.5 M118 137 L208 37.5 M118 137 L208 52.5 M118 137 L208 67.5 M118 137 L208 82.5 M118 137 L208 97.5 M118 137 L208 112.5 M118 137 L208 127.5 M118 137 L208 142.5 M118 137 L208 157.5 M118 157 L208 22.5 M118 157 L208 37.5 M118 157 L208 52.5 M118 157 L208 67.5 M118 157 L208 82.5 M118 157 L208 97.5 M118 157 L208 112.5 M118 157 L208 127.5 M118 157 L208 142.5 M118 157 L208 157.5"/>
  <rect class="flat-cell" x="104.5" y="30.5" width="14" height="14"/>
  <rect class="flat-cell" x="104.5" y="50.5" width="14" height="14"/>
  <rect class="flat-cell" x="104.5" y="70.5" width="14" height="14"/>
  <rect class="flat-cell" x="104.5" y="90.5" width="14" height="14"/>
  <rect class="flat-cell" x="104.5" y="110.5" width="14" height="14"/>
  <rect class="flat-cell" x="104.5" y="130.5" width="14" height="14"/>
  <rect class="flat-cell" x="104.5" y="150.5" width="14" height="14"/>
  <circle class="flat-out" cx="214" cy="22.5" r="6"/>
  <circle class="flat-out" cx="214" cy="37.5" r="6"/>
  <circle class="flat-out" cx="214" cy="52.5" r="6"/>
  <circle class="flat-out" cx="214" cy="67.5" r="6"/>
  <circle class="flat-out" cx="214" cy="82.5" r="6"/>
  <circle class="flat-out" cx="214" cy="97.5" r="6"/>
  <circle class="flat-out" cx="214" cy="112.5" r="6"/>
  <circle class="flat-out" cx="214" cy="127.5" r="6"/>
  <circle class="flat-out" cx="214" cy="142.5" r="6"/>
  <circle class="flat-out" cx="214" cy="157.5" r="6"/>
  <text class="fig-text" x="163" y="14" text-anchor="middle">630 weights</text>
  <text class="fig-text" x="228" y="96">10 biases</text>
  <text class="fig-note" x="111" y="178" text-anchor="middle">63 values</text>
  <text class="fig-note" x="214" y="178" text-anchor="middle">10 outputs</text>
</svg>
```

```html figure=share
<svg viewBox="0 0 300 204" role="img" aria-label="Three networks, each drawn as one bar of the same length split into two parts. The small CNN, 21,546 parameters: convolutions 27 percent, fully connected 73 percent. The four-layer CNN, 545,098: convolutions 4 percent, fully connected 96 percent. VGG-16, 138,357,544: convolutions 11 percent, fully connected 89 percent. The fully connected parts are highlighted.">
  <style>.share-conv { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .share-fc { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; } .share-fill { stroke: none; } .share-edge { fill: none; }</style>
  <text class="fig-note" x="8" y="20">small CNN: 21,546</text>
  <rect class="share-conv share-fill" x="8.5" y="26.5" width="77.19" height="18" data-value="27.2" data-dim="w"/><rect class="share-conv share-edge" x="8.5" y="26.5" width="77.19" height="18"/>
  <rect class="share-fc share-fill" x="85.69" y="26.5" width="206.81" height="18" data-value="72.8" data-dim="w"/><rect class="share-fc share-edge" x="85.69" y="26.5" width="206.81" height="18"/>
  <text class="fig-note" x="8" y="60">conv 27%</text>
  <text class="fig-text" x="292" y="60" text-anchor="end">fully connected 73%</text>
  <text class="fig-note" x="8" y="88">four-layer CNN: 545,098</text>
  <rect class="share-conv share-fill" x="8.5" y="94.5" width="10.11" height="18" data-value="3.56" data-dim="w"/><rect class="share-conv share-edge" x="8.5" y="94.5" width="10.11" height="18"/>
  <rect class="share-fc share-fill" x="18.61" y="94.5" width="273.89" height="18" data-value="96.44" data-dim="w"/><rect class="share-fc share-edge" x="18.61" y="94.5" width="273.89" height="18"/>
  <text class="fig-note" x="8" y="128">conv 4%</text>
  <text class="fig-text" x="292" y="128" text-anchor="end">fully connected 96%</text>
  <text class="fig-note" x="8" y="156">VGG-16: 138,357,544</text>
  <rect class="share-conv share-fill" x="8.5" y="162.5" width="30.20" height="18" data-value="10.64" data-dim="w"/><rect class="share-conv share-edge" x="8.5" y="162.5" width="30.20" height="18"/>
  <rect class="share-fc share-fill" x="38.70" y="162.5" width="253.80" height="18" data-value="89.36" data-dim="w"/><rect class="share-fc share-edge" x="38.70" y="162.5" width="253.80" height="18"/>
  <text class="fig-note" x="8" y="196">conv 11%</text>
  <text class="fig-text" x="292" y="196" text-anchor="end">fully connected 89%</text>
</svg>
```

```html figure=wiring
<svg viewBox="0 0 300 258" role="img" aria-label="Three ways to join the same five convolution layers. First, one after another: input, 1x1, 3x3, 3x3, 5x5, 5x5 in a row, 35,896 parameters. Second, all read the 1x1: the input feeds the 1x1, and the 1x1 feeds both 3x3 and both 5x5 layers side by side, 21,256 parameters. Third, all read the input: the input feeds all five layers side by side, 1,456 parameters.">
  <style>.wiring-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="wiring-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="8" y="18">one after another</text>
  <text class="fig-text" x="292" y="18" text-anchor="end">35,896 parameters</text>
  <rect class="fig-box" id="wiring-a0" x="8.5" y="30.5" width="44" height="22" rx="4"/>
  <text class="fig-text" x="30.5" y="45.5" text-anchor="middle">input</text>
  <rect class="wiring-hi" id="wiring-a1" x="67.5" y="30.5" width="33" height="22" rx="4"/>
  <text class="fig-text" x="84" y="45.5" text-anchor="middle">1x1</text>
  <path class="fig-line" d="M52.5 41.5 L67.5 41.5" marker-end="url(#wiring-arrow)" data-to="wiring-a1"/>
  <rect class="wiring-hi" id="wiring-a2" x="115.5" y="30.5" width="33" height="22" rx="4"/>
  <text class="fig-text" x="132" y="45.5" text-anchor="middle">3x3</text>
  <path class="fig-line" d="M100.5 41.5 L115.5 41.5" marker-end="url(#wiring-arrow)" data-to="wiring-a2"/>
  <rect class="wiring-hi" id="wiring-a3" x="163.5" y="30.5" width="33" height="22" rx="4"/>
  <text class="fig-text" x="180" y="45.5" text-anchor="middle">3x3</text>
  <path class="fig-line" d="M148.5 41.5 L163.5 41.5" marker-end="url(#wiring-arrow)" data-to="wiring-a3"/>
  <rect class="wiring-hi" id="wiring-a4" x="211.5" y="30.5" width="33" height="22" rx="4"/>
  <text class="fig-text" x="228" y="45.5" text-anchor="middle">5x5</text>
  <path class="fig-line" d="M196.5 41.5 L211.5 41.5" marker-end="url(#wiring-arrow)" data-to="wiring-a4"/>
  <rect class="wiring-hi" id="wiring-a5" x="259.5" y="30.5" width="33" height="22" rx="4"/>
  <text class="fig-text" x="276" y="45.5" text-anchor="middle">5x5</text>
  <path class="fig-line" d="M244.5 41.5 L259.5 41.5" marker-end="url(#wiring-arrow)" data-to="wiring-a5"/>
  <text class="fig-note" x="8" y="86">all read the 1x1</text>
  <text class="fig-note" x="164" y="86">all read the input</text>
  <rect class="fig-box" id="wiring-bin" x="8.5" y="156.5" width="44" height="22" rx="4"/>
  <text class="fig-text" x="30.5" y="171.5" text-anchor="middle">input</text>
  <rect class="wiring-hi" id="wiring-b1" x="67.5" y="156.5" width="33" height="22" rx="4"/>
  <text class="fig-text" x="84" y="171.5" text-anchor="middle">1x1</text>
  <path class="fig-line" d="M52.5 167.5 L67.5 167.5" marker-end="url(#wiring-arrow)" data-to="wiring-b1"/>
  <rect class="wiring-hi" id="wiring-c0" x="119.5" y="114.5" width="33" height="22" rx="4"/>
  <text class="fig-text" x="136" y="129.5" text-anchor="middle">3x3</text>
  <path class="fig-line" d="M100.5 167.5 L119.5 125.5" marker-end="url(#wiring-arrow)" data-to="wiring-c0"/>
  <rect class="wiring-hi" id="wiring-c1" x="119.5" y="142.5" width="33" height="22" rx="4"/>
  <text class="fig-text" x="136" y="157.5" text-anchor="middle">3x3</text>
  <path class="fig-line" d="M100.5 167.5 L119.5 153.5" marker-end="url(#wiring-arrow)" data-to="wiring-c1"/>
  <rect class="wiring-hi" id="wiring-c2" x="119.5" y="170.5" width="33" height="22" rx="4"/>
  <text class="fig-text" x="136" y="185.5" text-anchor="middle">5x5</text>
  <path class="fig-line" d="M100.5 167.5 L119.5 181.5" marker-end="url(#wiring-arrow)" data-to="wiring-c2"/>
  <rect class="wiring-hi" id="wiring-c3" x="119.5" y="198.5" width="33" height="22" rx="4"/>
  <text class="fig-text" x="136" y="213.5" text-anchor="middle">5x5</text>
  <path class="fig-line" d="M100.5 167.5 L119.5 209.5" marker-end="url(#wiring-arrow)" data-to="wiring-c3"/>
  <rect class="fig-box" id="wiring-din" x="164.5" y="156.5" width="44" height="22" rx="4"/>
  <text class="fig-text" x="186.5" y="171.5" text-anchor="middle">input</text>
  <rect class="wiring-hi" id="wiring-e0" x="258.5" y="100.5" width="33" height="22" rx="4"/>
  <text class="fig-text" x="275" y="115.5" text-anchor="middle">1x1</text>
  <path class="fig-line" d="M208.5 167.5 L258.5 111.5" marker-end="url(#wiring-arrow)" data-to="wiring-e0"/>
  <rect class="wiring-hi" id="wiring-e1" x="258.5" y="128.5" width="33" height="22" rx="4"/>
  <text class="fig-text" x="275" y="143.5" text-anchor="middle">3x3</text>
  <path class="fig-line" d="M208.5 167.5 L258.5 139.5" marker-end="url(#wiring-arrow)" data-to="wiring-e1"/>
  <rect class="wiring-hi" id="wiring-e2" x="258.5" y="156.5" width="33" height="22" rx="4"/>
  <text class="fig-text" x="275" y="171.5" text-anchor="middle">3x3</text>
  <path class="fig-line" d="M208.5 167.5 L258.5 167.5" marker-end="url(#wiring-arrow)" data-to="wiring-e2"/>
  <rect class="wiring-hi" id="wiring-e3" x="258.5" y="184.5" width="33" height="22" rx="4"/>
  <text class="fig-text" x="275" y="199.5" text-anchor="middle">5x5</text>
  <path class="fig-line" d="M208.5 167.5 L258.5 195.5" marker-end="url(#wiring-arrow)" data-to="wiring-e3"/>
  <rect class="wiring-hi" id="wiring-e4" x="258.5" y="212.5" width="33" height="22" rx="4"/>
  <text class="fig-text" x="275" y="227.5" text-anchor="middle">5x5</text>
  <path class="fig-line" d="M208.5 167.5 L258.5 223.5" marker-end="url(#wiring-arrow)" data-to="wiring-e4"/>
  <text class="fig-text" x="8" y="250">21,256 parameters</text>
  <text class="fig-text" x="164" y="250">1,456 parameters</text>
</svg>
```
