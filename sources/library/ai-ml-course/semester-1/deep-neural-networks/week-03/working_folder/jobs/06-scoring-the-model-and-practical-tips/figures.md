## Figures

```html figure=split
<svg viewBox="0 0 300 156" role="img" aria-label="A bar of 392 cars split in two: 313 training rows on the left, 79 test rows on the right, highlighted. An arrow from the training part leads to MSE train, which sets w and b. An arrow from the test part leads to MSE test, which judges the model. Both use the same formula on different rows.">
  <style>.split-test { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="split-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="121.5" y="20" text-anchor="middle">313 training rows</text>
  <text class="fig-text" x="291" y="20" text-anchor="end">79 test</text>
  <rect class="fig-box" x="8.5" y="28.5" width="226" height="24" rx="4"/>
  <rect class="split-test" x="234.5" y="28.5" width="57" height="24" rx="4"/>
  <path class="fig-line" d="M121.5 52.5 V80.5" marker-end="url(#split-arrow)" data-to="split-train"/>
  <path class="fig-line" d="M263 52.5 V80.5" marker-end="url(#split-arrow)" data-to="split-jtest"/>
  <rect class="fig-box" id="split-train" x="71.5" y="80.5" width="100" height="44" rx="4"/>
  <text class="fig-text" x="121.5" y="98" text-anchor="middle">MSE<tspan dy="3">train</tspan></text>
  <text class="fig-note" x="121.5" y="115" text-anchor="middle">sets w and b</text>
  <rect class="fig-box fig-focus" id="split-jtest" x="179.5" y="80.5" width="112" height="44" rx="4"/>
  <text class="fig-text" x="235.5" y="98" text-anchor="middle">MSE<tspan dy="3">test</tspan></text>
  <text class="fig-note" x="235.5" y="115" text-anchor="middle">judges the model</text>
  <text class="fig-note" x="150" y="146" text-anchor="middle">same formula, different rows</text>
</svg>
```

```html figure=scores
<svg viewBox="0 0 300 240" role="img" aria-label="A worked table for three rows with true values 1, 2, 3 and predictions 1.2, 1.9, 2.8. Errors minus 0.2, 0.1, 0.2. Squared errors 0.04, 0.01, 0.04, sum 0.09. Absolute errors 0.2, 0.1, 0.2, sum 0.5. Squared distances from the mean 2: 1, 0, 1, sum 2. Below, four results: MSE 0.09 over 3 is 0.030, RMSE the square root, 0.173, MAE 0.5 over 3 is 0.167, R-squared 1 minus 0.09 over 2 is 0.955, highlighted.">
  <style>.scores-hl { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; } .scores-sum { fill: var(--fg); fill-opacity: 0.06; }</style>
  <text class="fig-note" x="26" y="20" text-anchor="middle">y</text>
  <text class="fig-note" x="62" y="20" text-anchor="middle">ŷ</text>
  <text class="fig-note" x="102" y="20" text-anchor="middle">e</text>
  <text class="fig-note" x="147" y="20" text-anchor="middle">e²</text>
  <text class="fig-note" x="190" y="20" text-anchor="middle">|e|</text>
  <text class="fig-note" x="251" y="20" text-anchor="middle">(y − 2)²</text>
  <path class="fig-line" d="M8 28.5 H292"/>
  <text class="fig-note" x="26" y="46" text-anchor="middle">1</text>
  <text class="fig-note" x="62" y="46" text-anchor="middle">1.2</text>
  <text class="fig-note" x="102" y="46" text-anchor="middle">−0.2</text>
  <text class="fig-note" x="147" y="46" text-anchor="middle">0.04</text>
  <text class="fig-note" x="190" y="46" text-anchor="middle">0.2</text>
  <text class="fig-note" x="251" y="46" text-anchor="middle">1</text>
  <text class="fig-note" x="26" y="66" text-anchor="middle">2</text>
  <text class="fig-note" x="62" y="66" text-anchor="middle">1.9</text>
  <text class="fig-note" x="102" y="66" text-anchor="middle">0.1</text>
  <text class="fig-note" x="147" y="66" text-anchor="middle">0.01</text>
  <text class="fig-note" x="190" y="66" text-anchor="middle">0.1</text>
  <text class="fig-note" x="251" y="66" text-anchor="middle">0</text>
  <text class="fig-note" x="26" y="86" text-anchor="middle">3</text>
  <text class="fig-note" x="62" y="86" text-anchor="middle">2.8</text>
  <text class="fig-note" x="102" y="86" text-anchor="middle">0.2</text>
  <text class="fig-note" x="147" y="86" text-anchor="middle">0.04</text>
  <text class="fig-note" x="190" y="86" text-anchor="middle">0.2</text>
  <text class="fig-note" x="251" y="86" text-anchor="middle">1</text>
  <path class="fig-line" d="M8 94.5 H292"/>
  <rect class="scores-sum" x="80" y="96" width="212" height="22"/>
  <text class="fig-text" x="102" y="111" text-anchor="middle">sum</text>
  <text class="fig-text" x="147" y="111" text-anchor="middle">0.09</text>
  <text class="fig-text" x="190" y="111" text-anchor="middle">0.5</text>
  <text class="fig-text" x="251" y="111" text-anchor="middle">2</text>
  <rect class="fig-box" x="8.5" y="140.5" width="136" height="46" rx="4"/>
  <text class="fig-note" x="76.5" y="159.5" text-anchor="middle">MSE = 0.09 / 3</text>
  <text class="fig-text" x="76.5" y="176.5" text-anchor="middle">= 0.030</text>
  <rect class="fig-box" x="155.5" y="140.5" width="136" height="46" rx="4"/>
  <text class="fig-note" x="223.5" y="159.5" text-anchor="middle">RMSE: root of 0.030</text>
  <text class="fig-text" x="223.5" y="176.5" text-anchor="middle">= 0.173</text>
  <rect class="fig-box" x="8.5" y="190.5" width="136" height="46" rx="4"/>
  <text class="fig-note" x="76.5" y="209.5" text-anchor="middle">MAE = 0.5 / 3</text>
  <text class="fig-text" x="76.5" y="226.5" text-anchor="middle">= 0.167</text>
  <rect class="scores-hl" x="155.5" y="190.5" width="136" height="46" rx="4"/>
  <text class="fig-text" x="223.5" y="209.5" text-anchor="middle">R² = 1 − 0.09 / 2</text>
  <text class="fig-text" x="223.5" y="226.5" text-anchor="middle">= 0.955</text>
</svg>
```

```html figure=stop
<svg viewBox="0 0 300 196" role="img" aria-label="The training loss of the notebook over 200 epochs at learning rate 0.05. It starts at 1.020, falls fast, and is flat at 0.388 from about epoch 40. Rings mark the values the notebook printed every 20 epochs. A dashed line at epoch 36 marks where the loss changes by less than 0.0001 per epoch; another at epoch 93 marks where the gradient falls below 0.0001.">
  <style>.stop-curve { fill: none; stroke: var(--accent); stroke-width: 1.5; } .stop-ring { fill: var(--bg); stroke: var(--fg); stroke-width: 1.2; } .stop-mark { fill: none; stroke: var(--muted); stroke-dasharray: 3 3; }</style>
  <path class="fig-line" d="M36 40 V160 H288"/>
  <path class="fig-line" d="M32 160 H36"/>
  <text class="fig-note" x="29" y="164" text-anchor="end">0</text>
  <path class="fig-line" d="M32 107.3 H36"/>
  <text class="fig-note" x="29" y="111.3" text-anchor="end">0.5</text>
  <path class="fig-line" d="M32 54.5 H36"/>
  <text class="fig-note" x="29" y="58.5" text-anchor="end">1</text>
  <path class="fig-line" d="M36 160 V164"/>
  <text class="fig-note" x="36" y="176" text-anchor="middle">0</text>
  <path class="fig-line" d="M99 160 V164"/>
  <text class="fig-note" x="99" y="176" text-anchor="middle">50</text>
  <path class="fig-line" d="M162 160 V164"/>
  <text class="fig-note" x="162" y="176" text-anchor="middle">100</text>
  <path class="fig-line" d="M225 160 V164"/>
  <text class="fig-note" x="225" y="176" text-anchor="middle">150</text>
  <path class="fig-line" d="M288 160 V164"/>
  <text class="fig-note" x="288" y="176" text-anchor="middle">200</text>
  <text class="fig-note" x="288" y="192" text-anchor="end">epoch</text>
  <path class="stop-mark" d="M81.4 20 V160"/>
  <text class="fig-note" x="85.4" y="16">loss change &lt; 0.0001: 36</text>
  <path class="stop-mark" d="M153.2 36 V160"/>
  <text class="fig-note" x="157.2" y="32">gradient &lt; 0.0001: 93</text>
  <path class="stop-curve" d="M37.3 52.4 L38.5 65.1 L39.8 75.3 L41 83.7 L42.3 90.4 L43.6 95.8 L44.8 100.3 L46.1 103.8 L47.3 106.7 L48.6 109.1 L49.9 111 L51.1 112.5 L52.4 113.8 L53.6 114.8 L54.9 115.6 L56.2 116.3 L57.4 116.8 L58.7 117.2 L59.9 117.6 L61.2 117.9 L62.5 118.1 L63.7 118.3 L65 118.4 L66.2 118.6 L67.5 118.7 L68.8 118.8 L70 118.8 L71.3 118.9 L72.5 118.9 L73.8 118.9 L75.1 119 L76.3 119 L77.6 119 L78.8 119 L80.1 119 L81.4 119.1 L82.6 119.1 L83.9 119.1 L85.1 119.1 L86.4 119.1 L87.7 119.1 L88.9 119.1 L90.2 119.1 L91.4 119.1 L92.7 119.1 L94 119.1 L95.2 119.1 L96.5 119.1 L97.7 119.1 L99 119.1 L100.3 119.1 L101.5 119.1 L102.8 119.1 L104 119.1 L105.3 119.1 L106.6 119.1 L107.8 119.1 L109.1 119.1 L110.3 119.1 L111.6 119.1 L117.9 119.1 L124.2 119.1 L130.5 119.1 L136.8 119.1 L143.1 119.1 L149.4 119.1 L155.7 119.1 L162 119.1 L168.3 119.1 L174.6 119.1 L180.9 119.1 L187.2 119.1 L193.5 119.1 L199.8 119.1 L206.1 119.1 L212.4 119.1 L218.7 119.1 L225 119.1 L231.3 119.1 L237.6 119.1 L243.9 119.1 L250.2 119.1 L256.5 119.1 L262.8 119.1 L269.1 119.1 L275.4 119.1 L281.7 119.1 L288 119.1"/>
  <g data-count="11"><circle class="stop-ring" data-item cx="37.3" cy="52.4" r="2.5"/><circle class="stop-ring" data-item cx="61.2" cy="117.9" r="2.5"/><circle class="stop-ring" data-item cx="86.4" cy="119.1" r="2.5"/><circle class="stop-ring" data-item cx="111.6" cy="119.1" r="2.5"/><circle class="stop-ring" data-item cx="136.8" cy="119.1" r="2.5"/><circle class="stop-ring" data-item cx="162" cy="119.1" r="2.5"/><circle class="stop-ring" data-item cx="187.2" cy="119.1" r="2.5"/><circle class="stop-ring" data-item cx="212.4" cy="119.1" r="2.5"/><circle class="stop-ring" data-item cx="237.6" cy="119.1" r="2.5"/><circle class="stop-ring" data-item cx="262.8" cy="119.1" r="2.5"/><circle class="stop-ring" data-item cx="288" cy="119.1" r="2.5"/></g>
  <text class="fig-text" x="45.3" y="56.4">1.020</text>
  <text class="fig-text" x="288" y="111.1" text-anchor="end">0.388</text>
</svg>
```

```html figure=contours
<svg viewBox="0 0 300 268" role="img" aria-label="Two contour maps of the loss over two weights. Top, features on different scales: the rings are long thin ellipses, and gradient descent at the largest safe rate zigzags across the narrow valley and creeps along it, 15 steps to get close to the lowest point. Bottom, features scaled: the rings are circles, and the path runs straight to the lowest point in 5 steps.">
  <style>.contours-ring { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .contours-path { fill: none; stroke: var(--accent); stroke-width: 1.5; } .contours-step { fill: var(--accent); } .contours-start { fill: var(--bg); stroke: var(--fg); stroke-width: 1.2; } .contours-low { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-note" x="8" y="16">features on different scales</text>
  <ellipse class="contours-ring" cx="160" cy="74" rx="120" ry="37.9"/>
  <ellipse class="contours-ring" cx="160" cy="74" rx="84" ry="26.6"/>
  <ellipse class="contours-ring" cx="160" cy="74" rx="48" ry="15.2"/>
  <path class="contours-path" d="M46 50 L66.5 93.2 L83.3 58.6 L97.1 86.3 L108.5 64.2 L117.7 81.9 L125.3 67.7 L131.6 79 L136.7 70 L140.9 77.2 L144.3 71.4 L147.2 76.1 L149.5 72.4 L151.4 75.3 L152.9 72.9 L154.2 74.8"/>
  <g data-count="15"><circle class="contours-step" data-item cx="66.5" cy="93.2" r="1.8"/><circle class="contours-step" data-item cx="83.3" cy="58.6" r="1.8"/><circle class="contours-step" data-item cx="97.1" cy="86.3" r="1.8"/><circle class="contours-step" data-item cx="108.5" cy="64.2" r="1.8"/><circle class="contours-step" data-item cx="117.7" cy="81.9" r="1.8"/><circle class="contours-step" data-item cx="125.3" cy="67.7" r="1.8"/><circle class="contours-step" data-item cx="131.6" cy="79" r="1.8"/><circle class="contours-step" data-item cx="136.7" cy="70" r="1.8"/><circle class="contours-step" data-item cx="140.9" cy="77.2" r="1.8"/><circle class="contours-step" data-item cx="144.3" cy="71.4" r="1.8"/><circle class="contours-step" data-item cx="147.2" cy="76.1" r="1.8"/><circle class="contours-step" data-item cx="149.5" cy="72.4" r="1.8"/><circle class="contours-step" data-item cx="151.4" cy="75.3" r="1.8"/><circle class="contours-step" data-item cx="152.9" cy="72.9" r="1.8"/><circle class="contours-step" data-item cx="154.2" cy="74.8" r="1.8"/></g>
  <circle class="contours-start" cx="46" cy="50" r="3.5"/>
  <path class="contours-low" d="M156 70 L164 78 M156 78 L164 70"/>
  <text class="fig-text" x="292" y="128" text-anchor="end">15 steps</text>
  <text class="fig-note" x="39" y="54" text-anchor="end">start</text>
  <text class="fig-note" x="8" y="150">features scaled</text>
  <circle class="contours-ring" cx="160" cy="200" r="60"/>
  <circle class="contours-ring" cx="160" cy="200" r="42"/>
  <circle class="contours-ring" cx="160" cy="200" r="24"/>
  <path class="contours-path" d="M103.6 179.6 L131.8 189.8 L145.9 194.9 L152.9 197.4 L156.5 198.7 L158.2 199.4"/>
  <g data-count="5"><circle class="contours-step" data-item cx="131.8" cy="189.8" r="1.8"/><circle class="contours-step" data-item cx="145.9" cy="194.9" r="1.8"/><circle class="contours-step" data-item cx="152.9" cy="197.4" r="1.8"/><circle class="contours-step" data-item cx="156.5" cy="198.7" r="1.8"/><circle class="contours-step" data-item cx="158.2" cy="199.4" r="1.8"/></g>
  <circle class="contours-start" cx="103.6" cy="179.6" r="3.5"/>
  <path class="contours-low" d="M156 196 L164 204 M156 204 L164 196"/>
  <text class="fig-text" x="292" y="258" text-anchor="end">5 steps</text>
  <text class="fig-note" x="96.6" y="183.6" text-anchor="end">start</text>
</svg>
```

```html figure=minmax
<svg viewBox="0 0 300 156" role="img" aria-label="Two number lines with the same five points at the same places. Top, the raw values 2, 10, 50, 200 and 500, with 2 marked min and 500 marked max. Bottom, the min-max scaled values: 2 becomes 0, 200 becomes 0.398, 500 becomes 1. Dashed lines join each raw value straight down to its scaled value.">
  <style>.minmax-dot { fill: var(--fg); } .minmax-hl { fill: var(--accent); } .minmax-join { fill: none; stroke: var(--muted); stroke-dasharray: 2 3; }</style>
  <text class="fig-note" x="8" y="16">raw values</text>
  <path class="fig-line" d="M16 46 H284"/>
  <text class="fig-note" x="8" y="148">min-max scaled</text>
  <path class="fig-line" d="M16 112 H284"/>
  <path class="minmax-join" d="M24 50 V108"/>
  <path class="minmax-join" d="M124.2 50 V108"/>
  <path class="minmax-join" d="M276 50 V108"/>
  <path class="minmax-join" d="M28 50 V108"/>
  <path class="minmax-join" d="M48.3 50 V108"/>
  <circle class="minmax-dot" cx="24" cy="46" r="3"/>
  <circle class="minmax-dot" cx="24" cy="112" r="3"/>
  <circle class="minmax-hl" cx="124.2" cy="46" r="3"/>
  <circle class="minmax-hl" cx="124.2" cy="112" r="3"/>
  <circle class="minmax-dot" cx="276" cy="46" r="3"/>
  <circle class="minmax-dot" cx="276" cy="112" r="3"/>
  <circle class="minmax-dot" cx="28" cy="46" r="3"/>
  <circle class="minmax-dot" cx="28" cy="112" r="3"/>
  <circle class="minmax-dot" cx="48.3" cy="46" r="3"/>
  <circle class="minmax-dot" cx="48.3" cy="112" r="3"/>
  <text class="fig-note" x="24" y="36" text-anchor="middle">min 2</text>
  <text class="fig-text" x="124.2" y="36" text-anchor="middle">200</text>
  <text class="fig-note" x="292" y="36" text-anchor="end">max 500</text>
  <text class="fig-note" x="24" y="132" text-anchor="middle">0</text>
  <text class="fig-text" x="124.2" y="132" text-anchor="middle">0.398</text>
  <text class="fig-note" x="276" y="132" text-anchor="middle">1</text>
</svg>
```

```html figure=loop
<svg viewBox="0 0 300 190" role="img" aria-label="Four boxes in a loop, clockwise. Data and start: scaled features, weights at zero. Model: a single neuron, y-hat equals w transpose x. Objective: the loss J, half the mean squared error. Learning: a step downhill, against the gradient. Arrows: forward from data to model, compute from model to objective, gradient from objective to learning, iterate from learning back to data and start.">
  <defs><marker id="loop-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="loop-data" x="8.5" y="8.5" width="112" height="52" rx="4"/>
  <text class="fig-text" x="64.5" y="29.5" text-anchor="middle">data and start</text>
  <text class="fig-note" x="64.5" y="47.5" text-anchor="middle">scaled, w = 0</text>
  <rect class="fig-box" id="loop-model" x="179.5" y="8.5" width="112" height="52" rx="4"/>
  <text class="fig-text" x="235.5" y="29.5" text-anchor="middle">model</text>
  <text class="fig-note" x="235.5" y="47.5" text-anchor="middle">ŷ = w<tspan dy="-4">T</tspan><tspan dy="4">x</tspan></text>
  <rect class="fig-box" id="loop-obj" x="179.5" y="128.5" width="112" height="52" rx="4"/>
  <text class="fig-text" x="235.5" y="149.5" text-anchor="middle">objective</text>
  <text class="fig-note" x="235.5" y="167.5" text-anchor="middle">J: squared error</text>
  <rect class="fig-box fig-focus" id="loop-learn" x="8.5" y="128.5" width="112" height="52" rx="4"/>
  <text class="fig-text" x="64.5" y="149.5" text-anchor="middle">learning</text>
  <text class="fig-note" x="64.5" y="167.5" text-anchor="middle">a step downhill</text>
  <path class="fig-line" d="M120.5 34.5 H179.5" marker-end="url(#loop-arrow)" data-to="loop-model"/>
  <text class="fig-note" x="150" y="28" text-anchor="middle">forward</text>
  <path class="fig-line" d="M235.5 60.5 V128.5" marker-end="url(#loop-arrow)" data-to="loop-obj"/>
  <text class="fig-note" x="243" y="98">compute</text>
  <path class="fig-line" d="M179.5 154.5 H120.5" marker-end="url(#loop-arrow)" data-to="loop-learn"/>
  <text class="fig-note" x="150" y="168" text-anchor="middle">gradient</text>
  <path class="fig-line" d="M64.5 128.5 V60.5" marker-end="url(#loop-arrow)" data-to="loop-data"/>
  <text class="fig-note" x="57" y="98" text-anchor="end">iterate</text>
</svg>
```
