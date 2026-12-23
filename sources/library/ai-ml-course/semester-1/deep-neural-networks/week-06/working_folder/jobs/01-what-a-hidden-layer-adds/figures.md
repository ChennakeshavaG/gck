## Figures

```html figure=course
<svg viewBox="0 0 300 160" role="img" aria-label="The first six weeks of this subject from top to bottom: 1 what deep learning is; 2 the neuron, the perceptron and XOR; 3 regression with one neuron; 4 binary classification; 5 multi-class classification, these five marked done; 6 deep feedforward networks, highlighted as this week.">
  <style>.course-on { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="fig-box" x="32.5" y="8.5" width="186" height="20" rx="4"/>
  <text class="fig-note" x="24" y="22" text-anchor="end">1</text>
  <text class="fig-note" x="42" y="22">what deep learning is</text>
  <rect class="fig-box" x="32.5" y="32.5" width="186" height="20" rx="4"/>
  <text class="fig-note" x="24" y="46" text-anchor="end">2</text>
  <text class="fig-note" x="42" y="46">neuron, perceptron, XOR</text>
  <rect class="fig-box" x="32.5" y="56.5" width="186" height="20" rx="4"/>
  <text class="fig-note" x="24" y="70" text-anchor="end">3</text>
  <text class="fig-note" x="42" y="70">regression, one neuron</text>
  <rect class="fig-box" x="32.5" y="80.5" width="186" height="20" rx="4"/>
  <text class="fig-note" x="24" y="94" text-anchor="end">4</text>
  <text class="fig-note" x="42" y="94">binary classification</text>
  <rect class="fig-box" x="32.5" y="104.5" width="186" height="20" rx="4"/>
  <text class="fig-note" x="24" y="118" text-anchor="end">5</text>
  <text class="fig-note" x="42" y="118">multi-class</text>
  <rect class="course-on" x="32.5" y="128.5" width="186" height="20" rx="4"/>
  <text class="fig-note" x="24" y="142" text-anchor="end">6</text>
  <text class="fig-text" x="42" y="142">deep feedforward</text>
  <path class="fig-line" d="M226 8.5 H232 V124.5 H226"/>
  <text class="fig-note" x="240" y="70">done</text>
  <text class="fig-text" x="226" y="142">this week</text>
</svg>
```

```html figure=dfnn
<svg viewBox="0 0 300 244" role="img" aria-label="A deep feedforward network drawn left to right: an input layer of three nodes x1, x2, x3; two hidden layers of four nodes each, highlighted; one output node y-hat. Every node is joined to every node of the next layer. Under each layer is what it computes: x; h1 = f(x); h2 = f(h1); y-hat = f(h2). At the bottom, highlighted: y-hat = f(f(f(x))). An arrow under the network points forward.">
  <style>.dfnn-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .dfnn-hid { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .dfnn-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .dfnn-sum { fill: var(--accent); fill-opacity: 0.12; stroke: var(--accent); }</style>
  <defs><marker id="dfnn-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="40" y="16" text-anchor="middle">input</text>
  <text class="fig-note" x="148" y="16" text-anchor="middle">hidden 1, hidden 2</text>
  <text class="fig-note" x="256" y="16" text-anchor="middle">output</text>
  <path class="dfnn-wire" d="M48.8 46.2 L103.2 34.8 M48.8 49.8 L103.2 61.2 M47.6 52.8 L104.4 88.2 M46.2 54.5 L105.8 116.5 M47.6 73.2 L104.4 37.8 M48.8 76.2 L103.2 64.8 M48.8 79.8 L103.2 91.2 M47.6 82.8 L104.4 118.2 M46.2 101.5 L105.8 39.5 M47.6 103.2 L104.4 67.8 M48.8 106.2 L103.2 94.8 M48.8 109.8 L103.2 121.2 M121.0 33.0 L175.0 33.0 M120.3 36.5 L175.7 59.5 M118.9 38.8 L177.1 87.2 M117.6 40.0 L178.4 116.0 M120.3 59.5 L175.7 36.5 M121.0 63.0 L175.0 63.0 M120.3 66.5 L175.7 89.5 M118.9 68.8 L177.1 117.2 M118.9 87.2 L177.1 38.8 M120.3 89.5 L175.7 66.5 M121.0 93.0 L175.0 93.0 M120.3 96.5 L175.7 119.5 M117.6 116.0 L178.4 40.0 M118.9 117.2 L177.1 68.8 M120.3 119.5 L175.7 96.5 M121.0 123.0 L175.0 123.0 M191.6 37.8 L248.4 73.2 M192.8 64.8 L247.2 76.2 M192.8 91.2 L247.2 79.8 M191.6 118.2 L248.4 82.8"/>
  <circle class="dfnn-node" cx="40" cy="48" r="9"/>
  <circle class="dfnn-node" cx="40" cy="78" r="9"/>
  <circle class="dfnn-node" cx="40" cy="108" r="9"/>
  <circle class="dfnn-hid" cx="112" cy="33" r="9"/>
  <circle class="dfnn-hid" cx="112" cy="63" r="9"/>
  <circle class="dfnn-hid" cx="112" cy="93" r="9"/>
  <circle class="dfnn-hid" cx="112" cy="123" r="9"/>
  <circle class="dfnn-hid" cx="184" cy="33" r="9"/>
  <circle class="dfnn-hid" cx="184" cy="63" r="9"/>
  <circle class="dfnn-hid" cx="184" cy="93" r="9"/>
  <circle class="dfnn-hid" cx="184" cy="123" r="9"/>
  <circle class="dfnn-node" cx="256" cy="78" r="9"/>
  <text class="fig-note" x="24" y="52" text-anchor="end">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="24" y="82" text-anchor="end">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="24" y="112" text-anchor="end">x<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="272" y="82">ŷ</text>
  <text class="fig-text" x="40" y="158" text-anchor="middle">x</text>
  <text class="fig-text" x="112" y="158" text-anchor="middle">h<tspan dy="3">1</tspan><tspan dy="-3"> = f(x)</tspan></text>
  <text class="fig-text" x="184" y="158" text-anchor="middle">h<tspan dy="3">2</tspan><tspan dy="-3"> = f(h</tspan><tspan dy="3">1</tspan><tspan dy="-3">)</tspan></text>
  <text class="fig-text" x="256" y="158" text-anchor="middle">ŷ = f(h<tspan dy="3">2</tspan><tspan dy="-3">)</tspan></text>
  <path class="fig-line" d="M40 178 H256" marker-end="url(#dfnn-arrow)"/>
  <text class="fig-note" x="148" y="194" text-anchor="middle">forward</text>
  <rect class="dfnn-sum" x="88.5" y="208.5" width="120" height="26" rx="4"/>
  <text class="fig-text" x="148.5" y="226" text-anchor="middle">ŷ = f(f(f(x)))</text>
</svg>
```

```html figure=check
<svg viewBox="0 0 300 256" role="img" aria-label="Two plots on the same axes, x from 0 to 2.5. Top: the straight line f(x) = 0.5x. f(2) = 1 and f(1) + f(1) = 1 fall on the same spot, so the test passes. Bottom: the sigmoid. f(2) = 0.881 on the curve, but f(1) + f(1) = 1.462, a ring above the curve, 0.581 higher, so the test fails.">
  <style>.check-curve { fill: none; stroke: var(--muted); stroke-width: 1.5; } .check-dot { fill: var(--accent); } .check-one { fill: var(--muted); } .check-ring { fill: none; stroke: var(--fg); stroke-width: 1.5; } .check-guide { stroke: var(--line); stroke-dasharray: 2 3; }</style>
  <text class="fig-text" x="36" y="18">f(x) = 0.5x</text>
  <path class="fig-line" d="M36 110.0 H174 M36 110.0 V26.8"/>
  <path class="check-guide" d="M36 58.0 H170"/>
  <text class="fig-note" x="30" y="62" text-anchor="end">1</text>
  <text class="fig-note" x="30" y="114" text-anchor="end">0</text>
  <path class="fig-line" d="M89.6 110.0 v4"/>
  <text class="fig-note" x="89.6" y="126" text-anchor="middle">1</text>
  <path class="fig-line" d="M143.2 110.0 v4"/>
  <text class="fig-note" x="143.2" y="126" text-anchor="middle">2</text>
  <path class="check-curve" d="M36.0 110.0 L41.4 107.4 L46.7 104.8 L52.1 102.2 L57.4 99.6 L62.8 97.0 L68.2 94.4 L73.5 91.8 L78.9 89.2 L84.2 86.6 L89.6 84.0 L95.0 81.4 L100.3 78.8 L105.7 76.2 L111.0 73.6 L116.4 71.0 L121.8 68.4 L127.1 65.8 L132.5 63.2 L137.8 60.6 L143.2 58.0 L148.6 55.4 L153.9 52.8 L159.3 50.2 L164.6 47.6 L170.0 45.0"/>
  <circle class="check-one" cx="89.6" cy="84.0" r="3"/>
  <text class="fig-note" x="83.6" y="78" text-anchor="end">f(1)</text>
  <circle class="check-dot" cx="143.2" cy="58.0" r="4"/>
  <circle class="check-ring" cx="143.2" cy="58.0" r="6.5"/>
  <text class="fig-note" x="204" y="42">f(2) = 1</text>
  <text class="fig-note" x="204" y="58">f(1) + f(1)</text>
  <text class="fig-note" x="204" y="74">= 1</text>
  <text class="fig-text" x="204" y="90">equal</text>
  <text class="fig-text" x="36" y="142">f = sigmoid</text>
  <path class="fig-line" d="M36 234.0 H174 M36 234.0 V150.8"/>
  <path class="check-guide" d="M36 182.0 H170"/>
  <text class="fig-note" x="30" y="186" text-anchor="end">1</text>
  <text class="fig-note" x="30" y="238" text-anchor="end">0</text>
  <path class="fig-line" d="M89.6 234.0 v4"/>
  <text class="fig-note" x="89.6" y="250" text-anchor="middle">1</text>
  <path class="fig-line" d="M143.2 234.0 v4"/>
  <text class="fig-note" x="143.2" y="250" text-anchor="middle">2</text>
  <path class="check-curve" d="M36.0 208.0 L41.4 206.7 L46.7 205.4 L52.1 204.1 L57.4 202.9 L62.8 201.6 L68.2 200.4 L73.5 199.3 L78.9 198.1 L84.2 197.0 L89.6 196.0 L95.0 195.0 L100.3 194.0 L105.7 193.1 L111.0 192.3 L116.4 191.5 L121.8 190.7 L127.1 190.0 L132.5 189.4 L137.8 188.8 L143.2 188.2 L148.6 187.7 L153.9 187.2 L159.3 186.7 L164.6 186.3 L170.0 185.9"/>
  <circle class="check-one" cx="89.6" cy="196.0" r="3"/>
  <text class="fig-note" x="83.6" y="190" text-anchor="end">f(1)</text>
  <circle class="check-dot" cx="143.2" cy="188.2" r="4"/>
  <circle class="check-ring" cx="143.2" cy="158.0" r="6.5"/>
  <path class="fig-line" d="M155.2 165.0 V183.2 M152.2 165.0 h6 M152.2 183.2 h6"/>
  <text class="fig-note" x="160.2" y="178">0.581</text>
  <text class="fig-note" x="204" y="166">f(2) = 0.881</text>
  <text class="fig-note" x="204" y="182">f(1) + f(1)</text>
  <text class="fig-note" x="204" y="198">= 1.462</text>
  <text class="fig-text" x="204" y="214">not equal</text>
</svg>
```

```html figure=spaces
<svg viewBox="0 0 300 170" role="img" aria-label="Two plots joined by an arrow labelled hidden layer. Left, the input space: the XOR corners, squares at (0, 0) and (1, 1), triangles at (0, 1) and (1, 0), with the two lines the hidden neurons draw, marked OR and NAND. Right, the hidden space: the square from (0, 0) lands at (0, 1), the square from (1, 1) lands at (1, 0), and both triangles land at (1, 1). One straight line, highlighted, separates the triangles from the squares.">
  <style>.spaces-mark { fill: var(--fg); } .spaces-sep { stroke: var(--accent); stroke-width: 2; } .spaces-unit { stroke: var(--muted); stroke-width: 1; }</style>
  <defs><marker id="spaces-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><clipPath id="spaces-clipl"><rect x="16" y="30" width="100" height="100"/></clipPath><clipPath id="spaces-clipr"><rect x="184" y="30" width="100" height="100"/></clipPath></defs>
  <text class="fig-text" x="66" y="18" text-anchor="middle">input: x<tspan dy="3">1</tspan><tspan dy="-3">, x</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="234" y="18" text-anchor="middle">hidden: h<tspan dy="3">1</tspan><tspan dy="-3">, h</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <rect class="fig-box" x="16.5" y="30.5" width="100" height="100" rx="4"/>
  <rect class="fig-box" x="184.5" y="30.5" width="100" height="100" rx="4"/>
  <path class="spaces-unit" clip-path="url(#spaces-clipl)" d="M16 62 L84 130"/>
  <path class="spaces-unit" clip-path="url(#spaces-clipl)" d="M48 30 L116 98"/>
  <path class="spaces-sep" clip-path="url(#spaces-clipr)" d="M216 30 L284 98"/>
  <text class="fig-note" x="84" y="144" text-anchor="middle">OR</text>
  <text class="fig-note" x="120" y="110">NAND</text>
  <rect class="spaces-mark" x="29.0" y="107.0" width="10" height="10"/>
  <path class="spaces-mark" d="M34.0 42.0 L40.0 53.0 L28.0 53.0 Z"/>
  <path class="spaces-mark" d="M98.0 106.0 L104.0 117.0 L92.0 117.0 Z"/>
  <rect class="spaces-mark" x="93.0" y="43.0" width="10" height="10"/>
  <rect class="spaces-mark" x="197.0" y="43.0" width="10" height="10"/>
  <rect class="spaces-mark" x="261.0" y="107.0" width="10" height="10"/>
  <path class="spaces-mark" d="M259.0 42.0 L265.0 53.0 L253.0 53.0 Z"/>
  <path class="spaces-mark" d="M273.0 42.0 L279.0 53.0 L267.0 53.0 Z"/>
  <path class="fig-line" d="M144 80.0 H178" marker-end="url(#spaces-arrow)"/>
  <text class="fig-note" x="161" y="72.0" text-anchor="middle">hidden</text>
  <text class="fig-note" x="161" y="96.0" text-anchor="middle">layer</text>
  <text class="fig-text" x="234" y="160" text-anchor="middle">one line splits</text>
</svg>
```

```html figure=columns
<svg viewBox="0 0 300 144" role="img" aria-label="Three small plots of a new column against x, for x = 1, 2, 3, 4. x squared: 1, 4, 9, 16, a curve that bends upward. Gaussian bump centred on the mean 2.5: 0.41, 0.90, 0.90, 0.41, a curve that rises and falls. Standardised, x minus the mean over the standard deviation: -1.34, -0.45, 0.45, 1.34, a straight line.">
  <style>.columns-curve { fill: none; stroke: var(--muted); stroke-width: 1.5; } .columns-dot { fill: var(--fg); } .columns-flat { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="fig-box" x="8.5" y="24.5" width="86" height="86" rx="4"/>
  <text class="fig-text" x="51" y="15" text-anchor="middle">x squared</text>
  <path class="columns-curve" d="M16.0 102.4 L17.8 101.9 L19.7 101.2 L21.5 100.5 L23.4 99.6 L25.2 98.7 L27.1 97.7 L28.9 96.6 L30.7 95.5 L32.6 94.2 L34.4 92.9 L36.3 91.4 L38.1 89.9 L39.9 88.3 L41.8 86.6 L43.6 84.8 L45.5 82.9 L47.3 81.0 L49.2 78.9 L51.0 76.8 L52.8 74.6 L54.7 72.3 L56.5 69.9 L58.4 67.4 L60.2 64.8 L62.1 62.2 L63.9 59.4 L65.7 56.6 L67.6 53.7 L69.4 50.7 L71.3 47.6 L73.1 44.4 L74.9 41.1 L76.8 37.8 L78.6 34.4 L80.5 30.8 L82.3 27.2 L84.2 23.5 L86.0 19.7"/>
  <circle class="columns-dot" cx="23.4" cy="99.6" r="3"/>
  <circle class="columns-dot" cx="41.8" cy="86.6" r="3"/>
  <circle class="columns-dot" cx="60.2" cy="64.8" r="3"/>
  <circle class="columns-dot" cx="78.6" cy="34.4" r="3"/>
  <text class="fig-note" x="23.4" y="124" text-anchor="middle">1</text>
  <text class="fig-note" x="78.6" y="124" text-anchor="middle">4</text>
  <text class="fig-note" x="51" y="124" text-anchor="middle">x</text>
  <text class="fig-note" x="51" y="140" text-anchor="middle">bends</text>
  <rect class="fig-box" x="106.5" y="24.5" width="86" height="86" rx="4"/>
  <text class="fig-text" x="149" y="15" text-anchor="middle">Gaussian</text>
  <path class="columns-curve" d="M114.0 88.1 L115.8 85.6 L117.7 82.8 L119.5 79.8 L121.4 76.6 L123.2 73.3 L125.1 69.8 L126.9 66.2 L128.7 62.5 L130.6 58.9 L132.4 55.3 L134.3 51.9 L136.1 48.7 L137.9 45.7 L139.8 43.1 L141.6 40.9 L143.5 39.1 L145.3 37.8 L147.2 37.0 L149.0 36.7 L150.8 37.0 L152.7 37.8 L154.5 39.1 L156.4 40.9 L158.2 43.1 L160.1 45.7 L161.9 48.7 L163.7 51.9 L165.6 55.3 L167.4 58.9 L169.3 62.5 L171.1 66.2 L172.9 69.8 L174.8 73.3 L176.6 76.6 L178.5 79.8 L180.3 82.8 L182.2 85.6 L184.0 88.1"/>
  <circle class="columns-dot" cx="121.4" cy="76.6" r="3"/>
  <circle class="columns-dot" cx="139.8" cy="43.1" r="3"/>
  <circle class="columns-dot" cx="158.2" cy="43.1" r="3"/>
  <circle class="columns-dot" cx="176.6" cy="76.6" r="3"/>
  <text class="fig-note" x="121.4" y="124" text-anchor="middle">1</text>
  <text class="fig-note" x="176.6" y="124" text-anchor="middle">4</text>
  <text class="fig-note" x="149" y="124" text-anchor="middle">x</text>
  <text class="fig-note" x="149" y="140" text-anchor="middle">bends</text>
  <rect class="fig-box" x="204.5" y="24.5" width="86" height="86" rx="4"/>
  <text class="fig-text" x="247" y="15" text-anchor="middle">standardised</text>
  <path class="columns-flat" d="M212.0 106.3 L213.8 104.2 L215.7 102.2 L217.5 100.1 L219.4 98.0 L221.2 96.0 L223.1 93.9 L224.9 91.8 L226.7 89.8 L228.6 87.7 L230.4 85.6 L232.3 83.5 L234.1 81.5 L235.9 79.4 L237.8 77.3 L239.6 75.3 L241.5 73.2 L243.3 71.1 L245.2 69.1 L247.0 67.0 L248.8 64.9 L250.7 62.9 L252.5 60.8 L254.4 58.7 L256.2 56.7 L258.1 54.6 L259.9 52.5 L261.7 50.5 L263.6 48.4 L265.4 46.3 L267.3 44.2 L269.1 42.2 L270.9 40.1 L272.8 38.0 L274.6 36.0 L276.5 33.9 L278.3 31.8 L280.2 29.8 L282.0 27.7"/>
  <circle class="columns-dot" cx="219.4" cy="98.0" r="3"/>
  <circle class="columns-dot" cx="237.8" cy="77.3" r="3"/>
  <circle class="columns-dot" cx="256.2" cy="56.7" r="3"/>
  <circle class="columns-dot" cx="274.6" cy="36.0" r="3"/>
  <text class="fig-note" x="219.4" y="124" text-anchor="middle">1</text>
  <text class="fig-note" x="274.6" y="124" text-anchor="middle">4</text>
  <text class="fig-note" x="247" y="124" text-anchor="middle">x</text>
  <text class="fig-text" x="247" y="140" text-anchor="middle">straight</text>
</svg>
```

```html figure=grid
<svg viewBox="0 0 300 140" role="img" aria-label="Three panels. Left: a square grid of input points with one highlighted straight line running diagonally across it. Middle: the same grid after the weights, a tilted and stretched grid whose lines are still straight and evenly spaced, and the highlighted line still straight. Right: the same grid after the sigmoid, squeezed into a square, its lines curved, and the highlighted line now a clear curve.">
  <style>.grid-line { fill: none; stroke: var(--muted); stroke-width: 1; stroke-opacity: 0.8; } .grid-focus { fill: none; stroke: var(--accent); stroke-width: 2; }</style>
  <defs><clipPath id="grid-c2"><rect x="204" y="26" width="88" height="88"/></clipPath></defs>
  <defs><clipPath id="grid-c1"><rect x="106" y="26" width="88" height="88"/></clipPath></defs>
  <defs><clipPath id="grid-c0"><rect x="8" y="26" width="88" height="88"/></clipPath></defs>
  <rect class="fig-box" x="8.5" y="26.5" width="88" height="88" rx="4"/>
  <text class="fig-text" x="52" y="16" text-anchor="middle">input</text>
  <path class="grid-line" clip-path="url(#grid-c0)" d="M12.0 110.0 L12.0 30.0 M12.0 110.0 L92.0 110.0 M32.0 110.0 L32.0 30.0 M12.0 90.0 L92.0 90.0 M52.0 110.0 L52.0 30.0 M12.0 70.0 L92.0 70.0 M72.0 110.0 L72.0 30.0 M12.0 50.0 L92.0 50.0 M92.0 110.0 L92.0 30.0 M12.0 30.0 L92.0 30.0"/>
  <path class="grid-focus" clip-path="url(#grid-c0)" d="M12.0 30.0 L92.0 70.0"/>
  <rect class="fig-box" x="106.5" y="26.5" width="88" height="88" rx="4"/>
  <text class="fig-text" x="150" y="16" text-anchor="middle">after weights</text>
  <path class="grid-line" clip-path="url(#grid-c1)" d="M113.7 81.0 L140.1 37.0 M113.7 81.0 L166.5 107.4 M126.9 87.6 L153.3 43.6 M120.3 70.0 L173.1 96.4 M140.1 94.2 L166.5 50.2 M126.9 59.0 L179.7 85.4 M153.3 100.8 L179.7 56.8 M133.5 48.0 L186.3 74.4 M166.5 107.4 L192.9 63.4 M140.1 37.0 L192.9 63.4"/>
  <path class="grid-focus" clip-path="url(#grid-c1)" d="M140.1 37.0 L179.7 85.4"/>
  <rect class="fig-box" x="204.5" y="26.5" width="88" height="88" rx="4"/>
  <text class="fig-text" x="248" y="16" text-anchor="middle">after bend</text>
  <path class="grid-line" clip-path="url(#grid-c2)" d="M210.8 88.5 L211.0 86.9 L211.2 85.2 L211.4 83.5 L211.6 81.7 L211.8 79.8 L212.0 77.9 L212.3 76.0 L212.5 74.0 L212.8 72.0 L213.0 70.0 L213.3 68.0 L213.6 66.0 L214.0 64.0 L214.3 62.1 L214.7 60.2 L215.0 58.3 L215.4 56.5 L215.8 54.8 L216.3 53.1 L216.7 51.5 L217.2 50.0 L217.7 48.5 L218.2 47.1 L218.8 45.8 L219.3 44.6 L219.9 43.4 L220.6 42.4 L221.2 41.3 L221.9 40.4 L222.6 39.5 L223.3 38.7 L224.1 38.0 L224.9 37.3 L225.7 36.7 L226.5 36.1 L227.4 35.5 L228.3 35.0 L229.2 34.6 L230.2 34.2 L231.1 33.8 M210.8 88.5 L211.2 89.4 L211.6 90.3 L212.0 91.2 L212.5 92.0 L213.0 92.9 L213.6 93.7 L214.3 94.4 L215.0 95.2 L215.8 95.9 L216.7 96.6 L217.7 97.2 L218.8 97.9 L219.9 98.5 L221.2 99.0 L222.6 99.6 L224.1 100.1 L225.7 100.6 L227.4 101.1 L229.2 101.6 L231.1 102.0 L233.1 102.4 L235.3 102.8 L237.5 103.2 L239.7 103.6 L242.0 103.9 L244.4 104.3 L246.8 104.6 L249.2 104.9 L251.6 105.1 L254.0 105.4 L256.3 105.7 L258.5 105.9 L260.7 106.1 L262.9 106.3 L264.9 106.6 L266.8 106.7 L268.6 106.9 L270.3 107.1 L271.9 107.3 L273.4 107.4 M216.7 96.6 L217.2 95.4 L217.7 94.2 L218.2 92.9 L218.8 91.5 L219.3 90.0 L219.9 88.5 L220.6 86.9 L221.2 85.2 L221.9 83.5 L222.6 81.7 L223.3 79.8 L224.1 77.9 L224.9 76.0 L225.7 74.0 L226.5 72.0 L227.4 70.0 L228.3 68.0 L229.2 66.0 L230.2 64.0 L231.1 62.1 L232.1 60.2 L233.1 58.3 L234.2 56.5 L235.3 54.8 L236.3 53.1 L237.5 51.5 L238.6 50.0 L239.7 48.5 L240.9 47.1 L242.0 45.8 L243.2 44.6 L244.4 43.4 L245.6 42.4 L246.8 41.3 L248.0 40.4 L249.2 39.5 L250.4 38.7 L251.6 38.0 L252.8 37.3 L254.0 36.7 M213.0 70.0 L213.6 71.2 L214.3 72.4 L215.0 73.6 L215.8 74.8 L216.7 76.0 L217.7 77.1 L218.8 78.3 L219.9 79.4 L221.2 80.5 L222.6 81.7 L224.1 82.7 L225.7 83.8 L227.4 84.9 L229.2 85.9 L231.1 86.9 L233.1 87.8 L235.3 88.8 L237.5 89.7 L239.7 90.6 L242.0 91.5 L244.4 92.3 L246.8 93.1 L249.2 93.9 L251.6 94.7 L254.0 95.4 L256.3 96.1 L258.5 96.8 L260.7 97.4 L262.9 98.1 L264.9 98.7 L266.8 99.2 L268.6 99.8 L270.3 100.3 L271.9 100.8 L273.4 101.3 L274.8 101.7 L276.1 102.2 L277.2 102.6 L278.3 103.0 L279.3 103.3 M231.1 102.0 L232.1 101.3 L233.1 100.5 L234.2 99.6 L235.3 98.7 L236.3 97.6 L237.5 96.6 L238.6 95.4 L239.7 94.2 L240.9 92.9 L242.0 91.5 L243.2 90.0 L244.4 88.5 L245.6 86.9 L246.8 85.2 L248.0 83.5 L249.2 81.7 L250.4 79.8 L251.6 77.9 L252.8 76.0 L254.0 74.0 L255.1 72.0 L256.3 70.0 L257.4 68.0 L258.5 66.0 L259.7 64.0 L260.7 62.1 L261.8 60.2 L262.9 58.3 L263.9 56.5 L264.9 54.8 L265.8 53.1 L266.8 51.5 L267.7 50.0 L268.6 48.5 L269.5 47.1 L270.3 45.8 L271.1 44.6 L271.9 43.4 L272.7 42.4 L273.4 41.3 M216.7 51.5 L217.7 52.5 L218.8 53.5 L219.9 54.5 L221.2 55.5 L222.6 56.5 L224.1 57.6 L225.7 58.7 L227.4 59.8 L229.2 61.0 L231.1 62.1 L233.1 63.3 L235.3 64.4 L237.5 65.6 L239.7 66.8 L242.0 68.0 L244.4 69.2 L246.8 70.4 L249.2 71.6 L251.6 72.8 L254.0 74.0 L256.3 75.2 L258.5 76.3 L260.7 77.5 L262.9 78.7 L264.9 79.8 L266.8 80.9 L268.6 82.0 L270.3 83.1 L271.9 84.2 L273.4 85.2 L274.8 86.2 L276.1 87.2 L277.2 88.2 L278.3 89.1 L279.3 90.0 L280.2 90.9 L281.0 91.8 L281.7 92.6 L282.4 93.4 L283.0 94.2 M254.0 105.4 L255.1 105.0 L256.3 104.5 L257.4 103.9 L258.5 103.3 L259.7 102.7 L260.7 102.0 L261.8 101.3 L262.9 100.5 L263.9 99.6 L264.9 98.7 L265.8 97.6 L266.8 96.6 L267.7 95.4 L268.6 94.2 L269.5 92.9 L270.3 91.5 L271.1 90.0 L271.9 88.5 L272.7 86.9 L273.4 85.2 L274.1 83.5 L274.8 81.7 L275.4 79.8 L276.1 77.9 L276.7 76.0 L277.2 74.0 L277.8 72.0 L278.3 70.0 L278.8 68.0 L279.3 66.0 L279.7 64.0 L280.2 62.1 L280.6 60.2 L281.0 58.3 L281.3 56.5 L281.7 54.8 L282.0 53.1 L282.4 51.5 L282.7 50.0 L283.0 48.5 M222.6 39.5 L224.1 40.1 L225.7 40.6 L227.4 41.2 L229.2 41.7 L231.1 42.4 L233.1 43.0 L235.3 43.7 L237.5 44.4 L239.7 45.1 L242.0 45.8 L244.4 46.6 L246.8 47.4 L249.2 48.2 L251.6 49.1 L254.0 50.0 L256.3 50.9 L258.5 51.8 L260.7 52.8 L262.9 53.8 L264.9 54.8 L266.8 55.8 L268.6 56.9 L270.3 58.0 L271.9 59.1 L273.4 60.2 L274.8 61.3 L276.1 62.5 L277.2 63.7 L278.3 64.8 L279.3 66.0 L280.2 67.2 L281.0 68.4 L281.7 69.6 L282.4 70.8 L283.0 72.0 L283.5 73.2 L284.0 74.4 L284.4 75.6 L284.8 76.7 L285.2 77.9 M273.4 107.4 L274.1 107.2 L274.8 106.9 L275.4 106.6 L276.1 106.2 L276.7 105.8 L277.2 105.4 L277.8 105.0 L278.3 104.5 L278.8 103.9 L279.3 103.3 L279.7 102.7 L280.2 102.0 L280.6 101.3 L281.0 100.5 L281.3 99.6 L281.7 98.7 L282.0 97.6 L282.4 96.6 L282.7 95.4 L283.0 94.2 L283.2 92.9 L283.5 91.5 L283.7 90.0 L284.0 88.5 L284.2 86.9 L284.4 85.2 L284.6 83.5 L284.8 81.7 L285.0 79.8 L285.2 77.9 L285.3 76.0 L285.5 74.0 L285.6 72.0 L285.7 70.0 L285.9 68.0 L286.0 66.0 L286.1 64.0 L286.2 62.1 L286.3 60.2 L286.4 58.3 M231.1 33.8 L233.1 34.0 L235.3 34.3 L237.5 34.5 L239.7 34.8 L242.0 35.0 L244.4 35.3 L246.8 35.6 L249.2 36.0 L251.6 36.3 L254.0 36.7 L256.3 37.0 L258.5 37.4 L260.7 37.8 L262.9 38.3 L264.9 38.7 L266.8 39.2 L268.6 39.7 L270.3 40.2 L271.9 40.8 L273.4 41.3 L274.8 41.9 L276.1 42.6 L277.2 43.2 L278.3 43.9 L279.3 44.6 L280.2 45.3 L281.0 46.1 L281.7 46.9 L282.4 47.7 L283.0 48.5 L283.5 49.4 L284.0 50.3 L284.4 51.2 L284.8 52.2 L285.2 53.1 L285.5 54.1 L285.7 55.1 L286.0 56.2 L286.2 57.3 L286.4 58.3"/>
  <path class="grid-focus" clip-path="url(#grid-c2)" d="M231.1 33.8 L232.6 34.2 L234.2 34.7 L235.8 35.2 L237.5 35.7 L239.1 36.4 L240.9 37.0 L242.6 37.8 L244.4 38.6 L246.2 39.5 L248.0 40.4 L249.8 41.4 L251.6 42.6 L253.4 43.8 L255.1 45.1 L256.9 46.5 L258.5 48.0 L260.2 49.5 L261.8 51.2 L263.4 53.0 L264.9 54.8 L266.3 56.7 L267.7 58.7 L269.1 60.8 L270.3 62.9 L271.5 65.0 L272.7 67.2 L273.8 69.4 L274.8 71.6 L275.7 73.8 L276.7 76.0 L277.5 78.1 L278.3 80.2 L279.0 82.2 L279.7 84.2 L280.4 86.0 L281.0 87.8 L281.5 89.6 L282.0 91.2 L282.5 92.7 L283.0 94.2"/>
  <text class="fig-note" x="150" y="132" text-anchor="middle">still straight</text>
  <text class="fig-note" x="248" y="132" text-anchor="middle">curved</text>
</svg>
```
