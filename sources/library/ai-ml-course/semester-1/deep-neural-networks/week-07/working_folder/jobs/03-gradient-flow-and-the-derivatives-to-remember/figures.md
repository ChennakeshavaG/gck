## Figures

```html figure=flow
<svg viewBox="0 0 300 212" role="img" aria-label="A network drawn left to right: an input layer of two nodes, three hidden layers of three nodes, and one output node, layer 4. Dashed arrows run backward from layer 4 to layer 1, each marked times 0.2. Under each layer is the size of its error: 1 at the output, 0.2 in layer 3, 0.04 in layer 2 and 0.008 in layer 1, which is highlighted. The input layer has no error.">
  <style>.flow-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .flow-first { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .flow-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .flow-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .flow-tip { fill: var(--accent); }</style>
  <defs><marker id="flow-btip" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="flow-tip" d="M0 0 L8 4 L0 8 z"/></marker><marker id="flow-ftip" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="flow-wire" d="M42.7 75.9 L83.3 66.1 M42.7 80.1 L83.3 89.9 M41.3 83.3 L84.7 114.7 M41.3 100.7 L84.7 69.3 M42.7 103.9 L83.3 94.1 M42.7 108.1 L83.3 117.9 M101 64 L141 64 M100.1 67.9 L141.9 88.1 M98.5 70.3 L143.5 113.7 M100.1 88.1 L141.9 67.9 M101 92 L141 92 M100.1 95.9 L141.9 116.1 M98.5 113.7 L143.5 70.3 M100.1 116.1 L141.9 95.9 M101 120 L141 120 M159 64 L199 64 M158.1 67.9 L199.9 88.1 M156.5 70.3 L201.5 113.7 M158.1 88.1 L199.9 67.9 M159 92 L199 92 M158.1 95.9 L199.9 116.1 M156.5 113.7 L201.5 70.3 M158.1 116.1 L199.9 95.9 M159 120 L199 120 M216.1 67.9 L257.9 88.1 M217 92 L257 92 M216.1 116.1 L257.9 95.9"/>
  <circle class="flow-node" cx="34" cy="78" r="9"/>
  <circle class="flow-node" cx="34" cy="106" r="9"/>
  <circle class="flow-first" cx="92" cy="64" r="9"/>
  <circle class="flow-first" cx="92" cy="92" r="9"/>
  <circle class="flow-first" cx="92" cy="120" r="9"/>
  <circle class="flow-node" cx="150" cy="64" r="9"/>
  <circle class="flow-node" cx="150" cy="92" r="9"/>
  <circle class="flow-node" cx="150" cy="120" r="9"/>
  <circle class="flow-node" cx="208" cy="64" r="9"/>
  <circle class="flow-node" cx="208" cy="92" r="9"/>
  <circle class="flow-node" cx="208" cy="120" r="9"/>
  <circle class="flow-node" cx="266" cy="92" r="9"/>
  <path class="flow-back" d="M256 38 H218" marker-end="url(#flow-btip)"/>
  <text class="fig-note" x="237" y="28" text-anchor="middle">x 0.2</text>
  <path class="flow-back" d="M198 38 H160" marker-end="url(#flow-btip)"/>
  <text class="fig-note" x="179" y="28" text-anchor="middle">x 0.2</text>
  <path class="flow-back" d="M140 38 H102" marker-end="url(#flow-btip)"/>
  <text class="fig-note" x="121" y="28" text-anchor="middle">x 0.2</text>
  <text class="fig-note" x="34" y="150" text-anchor="middle">input</text>
  <text class="fig-note" x="34" y="186" text-anchor="middle">no error</text>
  <text class="fig-note" x="92" y="150" text-anchor="middle">layer 1</text>
  <text class="fig-note" x="92" y="164" text-anchor="middle">hidden</text>
  <text class="fig-text" x="92" y="186" text-anchor="middle">0.008</text>
  <text class="fig-note" x="150" y="150" text-anchor="middle">layer 2</text>
  <text class="fig-note" x="150" y="164" text-anchor="middle">hidden</text>
  <text class="fig-text" x="150" y="186" text-anchor="middle">0.04</text>
  <text class="fig-note" x="208" y="150" text-anchor="middle">layer 3</text>
  <text class="fig-note" x="208" y="164" text-anchor="middle">hidden</text>
  <text class="fig-text" x="208" y="186" text-anchor="middle">0.2</text>
  <text class="fig-note" x="266" y="150" text-anchor="middle">layer 4</text>
  <text class="fig-note" x="266" y="164" text-anchor="middle">output</text>
  <text class="fig-text" x="266" y="186" text-anchor="middle">1</text>
  <path class="fig-line" d="M34 200 H266" marker-end="url(#flow-ftip)"/>
</svg>
```

```html figure=factors
<svg viewBox="0 0 300 278" role="img" aria-label="Three rows of four bars on one log scale, one bar per layer, layer 1 on the left and the output, layer 4, on the right. Each bar starts at the line for 1. Top row, sigmoid with weight norm 0.8, factor 0.2 per layer: bars hang down to 0.2, 0.04 and 0.008. Middle row, tanh or ReLU with norm 0.8, factor 0.8: bars hang down to 0.8, 0.64 and 0.512. Bottom row, ReLU with norm 1.5, factor 1.5: bars rise to 1.5, 2.25 and 3.375.">
  <style>.factors-bar { fill: var(--muted); fill-opacity: 0.45; } .factors-first { fill: var(--accent); fill-opacity: 0.7; } .factors-one { fill: none; stroke: var(--muted); }</style>
  <text class="fig-note" x="8" y="18">sigmoid: 0.8 x 0.25 = 0.2</text>
  <path class="factors-one" d="M30 34 H292"/>
  <text class="fig-note" x="8" y="38">1</text>
  <rect class="factors-first" x="51" y="34" width="30" height="75.5"/>
  <text class="fig-note" x="66" y="122.5" text-anchor="middle">0.008</text>
  <rect class="factors-bar" x="121" y="34" width="30" height="50.3"/>
  <text class="fig-note" x="136" y="97.3" text-anchor="middle">0.04</text>
  <rect class="factors-bar" x="191" y="34" width="30" height="25.2"/>
  <text class="fig-note" x="206" y="72.2" text-anchor="middle">0.2</text>
  <text class="fig-note" x="270" y="28" text-anchor="middle">1</text>
  <text class="fig-note" x="8" y="143">tanh or ReLU: 0.8 x 1 = 0.8</text>
  <path class="factors-one" d="M30 159 H292"/>
  <text class="fig-note" x="8" y="163">1</text>
  <rect class="factors-first" x="51" y="159" width="30" height="10.5"/>
  <text class="fig-note" x="66" y="182.5" text-anchor="middle">0.512</text>
  <rect class="factors-bar" x="121" y="159" width="30" height="7"/>
  <text class="fig-note" x="136" y="179" text-anchor="middle">0.64</text>
  <rect class="factors-bar" x="191" y="159" width="30" height="3.5"/>
  <text class="fig-note" x="206" y="175.5" text-anchor="middle">0.8</text>
  <text class="fig-note" x="270" y="153" text-anchor="middle">1</text>
  <text class="fig-note" x="8" y="203">ReLU, norm 1.5: 1.5 x 1 = 1.5</text>
  <path class="factors-one" d="M30 252 H292"/>
  <text class="fig-note" x="8" y="256">1</text>
  <rect class="factors-first" x="51" y="233" width="30" height="19"/>
  <text class="fig-note" x="66" y="228" text-anchor="middle">3.375</text>
  <rect class="factors-bar" x="121" y="239.3" width="30" height="12.7"/>
  <text class="fig-note" x="136" y="234.3" text-anchor="middle">2.25</text>
  <rect class="factors-bar" x="191" y="245.7" width="30" height="6.3"/>
  <text class="fig-note" x="206" y="240.7" text-anchor="middle">1.5</text>
  <text class="fig-note" x="270" y="246" text-anchor="middle">1</text>
  <text class="fig-text" x="66" y="270" text-anchor="middle">layer 1</text>
  <text class="fig-text" x="136" y="270" text-anchor="middle">layer 2</text>
  <text class="fig-text" x="206" y="270" text-anchor="middle">layer 3</text>
  <text class="fig-text" x="270" y="270" text-anchor="middle">layer 4</text>
</svg>
```

```html figure=points
<svg viewBox="0 0 300 288" role="img" aria-label="Three panels on one z axis from -2.5 to 2.5 and one height scale from 0 to 1: the slopes of sigmoid, tanh and ReLU, each with the four inputs z = 2.0, -1.5, 0.8 and -0.3 marked. Sigmoid slopes: 0.105, 0.149, 0.214, 0.244, all low. Tanh slopes: 0.071, 0.181, 0.559, 0.915. ReLU slopes: 1, 0, 1, 0.">
  <style>.points-c { fill: none; stroke: var(--fg); stroke-width: 1.5; } .points-ring { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .points-guide { fill: none; stroke: var(--muted); stroke-opacity: 0.6; stroke-dasharray: 2 3; }</style>
  <text class="fig-text" x="8" y="16">sigmoid slope</text>
  <path class="points-guide" d="M30 26 H270 M30 82 H270"/>
  <text class="fig-note" x="278" y="30">1</text>
  <text class="fig-note" x="278" y="86">0</text>
  <path class="points-c" d="M30 78.1 L32.4 77.9 L34.8 77.7 L37.2 77.5 L39.6 77.4 L42 77.2 L44.4 77 L46.8 76.8 L49.2 76.6 L51.6 76.3 L54 76.1 L56.4 75.9 L58.8 75.7 L61.2 75.4 L63.6 75.2 L66 74.9 L68.4 74.7 L70.8 74.4 L73.2 74.2 L75.6 73.9 L78 73.6 L80.4 73.4 L82.8 73.1 L85.2 72.8 L87.6 72.6 L90 72.3 L92.4 72 L94.8 71.8 L97.2 71.5 L99.6 71.2 L102 71 L104.4 70.7 L106.8 70.5 L109.2 70.3 L111.6 70 L114 69.8 L116.4 69.6 L118.8 69.4 L121.2 69.2 L123.6 69 L126 68.8 L128.4 68.7 L130.8 68.5 L133.2 68.4 L135.6 68.3 L138 68.2 L140.4 68.1 L142.8 68.1 L145.2 68 L147.6 68 L150 68 L152.4 68 L154.8 68 L157.2 68.1 L159.6 68.1 L162 68.2 L164.4 68.3 L166.8 68.4 L169.2 68.5 L171.6 68.7 L174 68.8 L176.4 69 L178.8 69.2 L181.2 69.4 L183.6 69.6 L186 69.8 L188.4 70 L190.8 70.3 L193.2 70.5 L195.6 70.7 L198 71 L200.4 71.2 L202.8 71.5 L205.2 71.8 L207.6 72 L210 72.3 L212.4 72.6 L214.8 72.8 L217.2 73.1 L219.6 73.4 L222 73.6 L224.4 73.9 L226.8 74.2 L229.2 74.4 L231.6 74.7 L234 74.9 L236.4 75.2 L238.8 75.4 L241.2 75.7 L243.6 75.9 L246 76.1 L248.4 76.3 L250.8 76.6 L253.2 76.8 L255.6 77 L258 77.2 L260.4 77.4 L262.8 77.5 L265.2 77.7 L267.6 77.9 L270 78.1"/>
  <circle class="points-ring" cx="246" cy="76.1" r="3.5"/>
  <text class="fig-note" x="246" y="68.1" text-anchor="middle">0.105</text>
  <circle class="points-ring" cx="78" cy="73.6" r="3.5"/>
  <text class="fig-note" x="78" y="65.6" text-anchor="middle">0.149</text>
  <circle class="points-ring" cx="188.4" cy="70" r="3.5"/>
  <text class="fig-note" x="188.4" y="62" text-anchor="middle">0.214</text>
  <circle class="points-ring" cx="135.6" cy="68.3" r="3.5"/>
  <text class="fig-note" x="135.6" y="60.3" text-anchor="middle">0.244</text>
  <text class="fig-text" x="8" y="106">tanh slope</text>
  <path class="points-guide" d="M30 116 H270 M30 172 H270"/>
  <text class="fig-note" x="278" y="120">1</text>
  <text class="fig-note" x="278" y="176">0</text>
  <path class="points-c" d="M30 170.5 L32.4 170.4 L34.8 170.2 L37.2 170 L39.6 169.8 L42 169.6 L44.4 169.3 L46.8 169 L49.2 168.7 L51.6 168.4 L54 168 L56.4 167.6 L58.8 167.2 L61.2 166.7 L63.6 166.2 L66 165.6 L68.4 165 L70.8 164.3 L73.2 163.6 L75.6 162.8 L78 161.9 L80.4 160.9 L82.8 159.9 L85.2 158.8 L87.6 157.6 L90 156.3 L92.4 154.9 L94.8 153.4 L97.2 151.9 L99.6 150.2 L102 148.5 L104.4 146.6 L106.8 144.7 L109.2 142.7 L111.6 140.7 L114 138.6 L116.4 136.5 L118.8 134.3 L121.2 132.2 L123.6 130 L126 128 L128.4 126 L130.8 124.1 L133.2 122.3 L135.6 120.8 L138 119.4 L140.4 118.2 L142.8 117.2 L145.2 116.6 L147.6 116.1 L150 116 L152.4 116.1 L154.8 116.6 L157.2 117.2 L159.6 118.2 L162 119.4 L164.4 120.8 L166.8 122.3 L169.2 124.1 L171.6 126 L174 128 L176.4 130 L178.8 132.2 L181.2 134.3 L183.6 136.5 L186 138.6 L188.4 140.7 L190.8 142.7 L193.2 144.7 L195.6 146.6 L198 148.5 L200.4 150.2 L202.8 151.9 L205.2 153.4 L207.6 154.9 L210 156.3 L212.4 157.6 L214.8 158.8 L217.2 159.9 L219.6 160.9 L222 161.9 L224.4 162.8 L226.8 163.6 L229.2 164.3 L231.6 165 L234 165.6 L236.4 166.2 L238.8 166.7 L241.2 167.2 L243.6 167.6 L246 168 L248.4 168.4 L250.8 168.7 L253.2 169 L255.6 169.3 L258 169.6 L260.4 169.8 L262.8 170 L265.2 170.2 L267.6 170.4 L270 170.5"/>
  <circle class="points-ring" cx="246" cy="168" r="3.5"/>
  <text class="fig-note" x="246" y="160" text-anchor="middle">0.071</text>
  <circle class="points-ring" cx="78" cy="161.9" r="3.5"/>
  <text class="fig-note" x="78" y="153.9" text-anchor="middle">0.181</text>
  <circle class="points-ring" cx="188.4" cy="140.7" r="3.5"/>
  <text class="fig-note" x="195.4" y="136.7">0.559</text>
  <circle class="points-ring" cx="135.6" cy="120.8" r="3.5"/>
  <text class="fig-note" x="142.6" y="124.8">0.915</text>
  <text class="fig-text" x="8" y="196">ReLU slope</text>
  <path class="points-guide" d="M30 206 H270 M30 262 H270"/>
  <text class="fig-note" x="278" y="210">1</text>
  <text class="fig-note" x="278" y="266">0</text>
  <path class="points-c" d="M30 262 H150 M150 206 H270"/>
  <path class="points-guide" d="M150 262 V206"/>
  <circle class="points-ring" cx="246" cy="206" r="3.5"/>
  <text class="fig-note" x="246" y="222" text-anchor="middle">1</text>
  <circle class="points-ring" cx="78" cy="262" r="3.5"/>
  <text class="fig-note" x="78" y="254" text-anchor="middle">0</text>
  <circle class="points-ring" cx="188.4" cy="206" r="3.5"/>
  <text class="fig-note" x="188.4" y="222" text-anchor="middle">1</text>
  <circle class="points-ring" cx="135.6" cy="262" r="3.5"/>
  <text class="fig-note" x="135.6" y="254" text-anchor="middle">0</text>
  <text class="fig-note" x="54" y="280" text-anchor="middle">-2</text>
  <text class="fig-note" x="102" y="280" text-anchor="middle">-1</text>
  <text class="fig-note" x="150" y="280" text-anchor="middle">0</text>
  <text class="fig-note" x="198" y="280" text-anchor="middle">1</text>
  <text class="fig-note" x="246" y="280" text-anchor="middle">2</text>
  <text class="fig-text" x="8" y="280">z</text>
</svg>
```

```html figure=lossslopes
<svg viewBox="0 0 300 216" role="img" aria-label="Two panels on one scale. The x axis is the error, prediction minus target, from -4 to 4. Top, the slope of MSE: a straight line equal to the error, with the examples marked: error 2 gives slope 2, error -3 gives slope -3. Bottom, the slope of MAE: -1 for every negative error and +1 for every positive error, with the same examples giving +1 and -1.">
  <style>.lossslopes-c { fill: none; stroke: var(--fg); stroke-width: 1.5; } .lossslopes-ring { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .lossslopes-axis { fill: none; stroke: var(--muted); stroke-opacity: 0.6; stroke-dasharray: 2 3; }</style>
  <text class="fig-text" x="8" y="16">MSE slope</text>
  <path class="lossslopes-axis" d="M30 66 H270 M150 26 V106"/>
  <path class="lossslopes-c" d="M30 106 L270 26"/>
  <circle class="lossslopes-ring" cx="210" cy="46" r="3.5"/>
  <text class="fig-note" x="218" y="60">slope 2</text>
  <circle class="lossslopes-ring" cx="60" cy="96" r="3.5"/>
  <text class="fig-note" x="68" y="100">slope -3</text>
  <text class="fig-note" x="278" y="70">0</text>
  <text class="fig-text" x="8" y="132">MAE slope</text>
  <path class="lossslopes-axis" d="M30 157 H270 M150 142 V172"/>
  <path class="lossslopes-c" d="M30 167 H150 M150 147 H270"/>
  <circle class="lossslopes-ring" cx="210" cy="147" r="3.5"/>
  <text class="fig-note" x="210" y="139" text-anchor="middle">+1</text>
  <circle class="lossslopes-ring" cx="60" cy="167" r="3.5"/>
  <text class="fig-note" x="60" y="183" text-anchor="middle">-1</text>
  <text class="fig-note" x="278" y="161">0</text>
  <text class="fig-note" x="30" y="192" text-anchor="middle">-4</text>
  <text class="fig-note" x="90" y="192" text-anchor="middle">-2</text>
  <text class="fig-note" x="150" y="192" text-anchor="middle">0</text>
  <text class="fig-note" x="210" y="192" text-anchor="middle">2</text>
  <text class="fig-note" x="270" y="192" text-anchor="middle">4</text>
  <text class="fig-note" x="150" y="208" text-anchor="middle">error: prediction minus target</text>
</svg>
```

```html figure=softmax
<svg viewBox="0 0 300 174" role="img" aria-label="A worked table for four classes with scores 2.0, 1.0, 0.1 and -1.0. Subtracting the largest, 2, gives 0, -1, -1.9 and -3. Their exponentials are 1.0000, 0.3679, 0.1496 and 0.0498, adding to 1.5672. Dividing gives p = 0.638, 0.235, 0.095 and 0.032. The true class, class 2, is highlighted, with y = 1. The error p minus y is 0.638, -0.765, 0.095 and 0.032. The loss is minus ln 0.2347, which is 1.449.">
  <style>.softmax-true { fill: var(--accent); fill-opacity: 0.16; stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="softmax-true" x="8.5" y="59.5" width="283" height="22" rx="4"/>
  <text class="fig-text" x="26" y="22" text-anchor="middle">class</text>
  <text class="fig-text" x="66" y="22" text-anchor="middle">z</text>
  <text class="fig-text" x="108" y="22" text-anchor="middle">z - 2</text>
  <text class="fig-text" x="152" y="22" text-anchor="middle">exp</text>
  <text class="fig-text" x="198" y="22" text-anchor="middle">p</text>
  <text class="fig-text" x="236" y="22" text-anchor="middle">y</text>
  <text class="fig-text" x="270" y="22" text-anchor="middle">p - y</text>
  <path class="fig-line" d="M8 30 H292"/>
  <text class="fig-note" x="26" y="52" text-anchor="middle">1</text>
  <text class="fig-note" x="66" y="52" text-anchor="middle">2.0</text>
  <text class="fig-note" x="108" y="52" text-anchor="middle">0</text>
  <text class="fig-note" x="152" y="52" text-anchor="middle">1.0000</text>
  <text class="fig-note" x="198" y="52" text-anchor="middle">0.638</text>
  <text class="fig-note" x="236" y="52" text-anchor="middle">0</text>
  <text class="fig-note" x="270" y="52" text-anchor="middle">0.638</text>
  <text class="fig-text" x="26" y="74" text-anchor="middle">2</text>
  <text class="fig-text" x="66" y="74" text-anchor="middle">1.0</text>
  <text class="fig-text" x="108" y="74" text-anchor="middle">-1.0</text>
  <text class="fig-text" x="152" y="74" text-anchor="middle">0.3679</text>
  <text class="fig-text" x="198" y="74" text-anchor="middle">0.235</text>
  <text class="fig-text" x="236" y="74" text-anchor="middle">1</text>
  <text class="fig-text" x="270" y="74" text-anchor="middle">-0.765</text>
  <text class="fig-note" x="26" y="96" text-anchor="middle">3</text>
  <text class="fig-note" x="66" y="96" text-anchor="middle">0.1</text>
  <text class="fig-note" x="108" y="96" text-anchor="middle">-1.9</text>
  <text class="fig-note" x="152" y="96" text-anchor="middle">0.1496</text>
  <text class="fig-note" x="198" y="96" text-anchor="middle">0.095</text>
  <text class="fig-note" x="236" y="96" text-anchor="middle">0</text>
  <text class="fig-note" x="270" y="96" text-anchor="middle">0.095</text>
  <text class="fig-note" x="26" y="118" text-anchor="middle">4</text>
  <text class="fig-note" x="66" y="118" text-anchor="middle">-1.0</text>
  <text class="fig-note" x="108" y="118" text-anchor="middle">-3.0</text>
  <text class="fig-note" x="152" y="118" text-anchor="middle">0.0498</text>
  <text class="fig-note" x="198" y="118" text-anchor="middle">0.032</text>
  <text class="fig-note" x="236" y="118" text-anchor="middle">0</text>
  <text class="fig-note" x="270" y="118" text-anchor="middle">0.032</text>
  <path class="fig-line" d="M130 126 H174"/>
  <text class="fig-note" x="152" y="140" text-anchor="middle">1.5672</text>
  <text class="fig-note" x="108" y="140" text-anchor="end">sum</text>
  <text class="fig-note" x="8" y="166">loss = -ln 0.2347 = 1.449</text>
</svg>
```
