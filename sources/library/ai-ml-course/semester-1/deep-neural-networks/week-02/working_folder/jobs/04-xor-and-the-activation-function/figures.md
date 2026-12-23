## Figures

```html figure=separable
<svg viewBox="0 0 300 192" role="img" aria-label="Two panels. Left, separable: six triangles in the top left and six squares in the bottom right, with one solid line between them and two dashed lines that also separate them. Right, not separable: triangles on an upper arc and squares on a lower arc, the two arcs hooked into each other; only a wavy solid curve, highlighted like the left line, passes between them.">
  <style>.separable-t, .separable-s { fill: var(--fg); } .separable-alt { stroke-dasharray: 4 3; } .separable-curve { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="fig-box" x="8.5" y="26.5" width="136" height="140" rx="4"/>
  <rect class="fig-box" x="156.5" y="26.5" width="136" height="140" rx="4"/>
  <path class="fig-line separable-alt" d="M18 166 L144 56"/>
  <path class="fig-line separable-alt" d="M8 160 L130 26"/>
  <path class="fig-line fig-focus" d="M14 162 L138 38"/>
  <path class="separable-t" d="M30 51 L35 60 L25 60 Z"/>
  <path class="separable-t" d="M52 43 L57 52 L47 52 Z"/>
  <path class="separable-t" d="M40 75 L45 84 L35 84 Z"/>
  <path class="separable-t" d="M66 61 L71 70 L61 70 Z"/>
  <path class="separable-t" d="M28 99 L33 108 L23 108 Z"/>
  <path class="separable-t" d="M56 87 L61 96 L51 96 Z"/>
  <rect class="separable-s" x="95.5" y="129.5" width="9" height="9"/>
  <rect class="separable-s" x="117.5" y="115.5" width="9" height="9"/>
  <rect class="separable-s" x="87.5" y="147.5" width="9" height="9"/>
  <rect class="separable-s" x="121.5" y="141.5" width="9" height="9"/>
  <rect class="separable-s" x="109.5" y="153.5" width="9" height="9"/>
  <rect class="separable-s" x="127.5" y="93.5" width="9" height="9"/>
  <path class="separable-curve" d="M156 123.8 L159.4 127.7 L162.8 129.6 L166.2 129.2 L169.6 126.7 L173 122.3 L176.4 116.1 L179.8 108.7 L183.2 100.6 L186.6 92.4 L190 84.6 L193.4 77.8 L196.8 72.5 L200.2 69.1 L203.6 67.7 L207 68.6 L210.4 71.5 L213.8 76.4 L217.2 82.9 L220.6 90.5 L224 98.7 L227.4 106.9 L230.8 114.5 L234.2 121 L237.6 125.9 L241 128.8 L244.4 129.7 L247.8 128.3 L251.2 124.9 L254.6 119.6 L258 112.8 L261.4 105 L264.8 96.8 L268.2 88.7 L271.6 81.3 L275 75.1 L278.4 70.7 L281.8 68.2 L285.2 67.8 L288.6 69.7 L292 73.6"/>
  <path class="separable-t" d="M244 109.2 L249 118.2 L239 118.2 Z"/>
  <path class="separable-t" d="M238.6 78.2 L243.6 87.2 L233.6 87.2 Z"/>
  <path class="separable-t" d="M224 55.5 L229 64.5 L219 64.5 Z"/>
  <path class="separable-t" d="M204 47.2 L209 56.2 L199 56.2 Z"/>
  <path class="separable-t" d="M184 55.5 L189 64.5 L179 64.5 Z"/>
  <path class="separable-t" d="M169.4 78.2 L174.4 87.2 L164.4 87.2 Z"/>
  <path class="separable-t" d="M164 109.2 L169 118.2 L159 118.2 Z"/>
  <rect class="separable-s" x="199.5" y="78.7" width="9" height="9"/>
  <rect class="separable-s" x="204.9" y="109.7" width="9" height="9"/>
  <rect class="separable-s" x="219.5" y="132.4" width="9" height="9"/>
  <rect class="separable-s" x="239.5" y="140.7" width="9" height="9"/>
  <rect class="separable-s" x="259.5" y="132.4" width="9" height="9"/>
  <rect class="separable-s" x="274.1" y="109.7" width="9" height="9"/>
  <rect class="separable-s" x="279.5" y="78.7" width="9" height="9"/>
  <text class="fig-text" x="76" y="16" text-anchor="middle">separable</text>
  <text class="fig-text" x="224" y="16" text-anchor="middle">not separable</text>
  <text class="fig-note" x="76" y="184" text-anchor="middle">many lines work</text>
  <text class="fig-note" x="224" y="184" text-anchor="middle">only a curve works</text>
</svg>
```

```html figure=xor
<svg viewBox="0 0 300 306" role="img" aria-label="Four small plots of the XOR corners, squares at (0, 0) and (1, 1) for output 0 and triangles at (0, 1) and (1, 0) for output 1. Each of the first three has one straight line with the side that answers 1 tinted; a corner on the wrong side is drawn as an accent outline, the rest filled. Line 1 cuts off (0, 0) and leaves (1, 1) on the triangle side: 3 of 4 right. Line 2 cuts off (1, 1) and leaves (0, 0) on the triangle side: 3 of 4 right. Line 3 is vertical, with one square and one triangle on each side: 2 of 4 right. The fourth plot draws the two diagonals, from (0, 0) to (1, 1) and from (0, 1) to (1, 0), crossing at the centre (0.5, 0.5).">
  <style>.xor-yes { fill: var(--accent); fill-opacity: 0.10; } .xor-mark { fill: var(--fg); } .xor-wrong { fill: none; stroke: var(--accent); stroke-width: 1.2; } .xor-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; } .xor-diag { fill: none; stroke: var(--muted); } .xor-centre { fill: var(--accent); }</style>
  <rect class="fig-box" x="8.5" y="8.5" width="135" height="120" rx="4"/>
  <path class="xor-yes" d="M8.5 8.5 L143.5 8.5 L143.5 128.5 L104.5 128.5 L8.5 32.5 Z"/>
  <path class="xor-cut" d="M104.5 128.5 L8.5 32.5"/>
  <rect class="xor-mark" x="39.0" y="95.0" width="10" height="10"/>
  <path class="xor-mark" d="M44.0 30.0 L50.0 41.0 L38.0 41.0 Z"/>
  <path class="xor-mark" d="M108.0 94.0 L114.0 105.0 L102.0 105.0 Z"/>
  <rect class="xor-wrong" x="103.0" y="31.0" width="10" height="10"/>
  <text class="fig-text" x="75.5" y="146" text-anchor="middle">line 1: 3 of 4</text>
  <rect class="fig-box" x="156.5" y="8.5" width="135" height="120" rx="4"/>
  <path class="xor-yes" d="M156.5 8.5 L196.5 8.5 L291.5 103.5 L291.5 128.5 L156.5 128.5 Z"/>
  <path class="xor-cut" d="M196.5 8.5 L291.5 103.5"/>
  <rect class="xor-wrong" x="187.0" y="95.0" width="10" height="10"/>
  <path class="xor-mark" d="M192.0 30.0 L198.0 41.0 L186.0 41.0 Z"/>
  <path class="xor-mark" d="M256.0 94.0 L262.0 105.0 L250.0 105.0 Z"/>
  <rect class="xor-mark" x="251.0" y="31.0" width="10" height="10"/>
  <text class="fig-text" x="223.5" y="146" text-anchor="middle">line 2: 3 of 4</text>
  <rect class="fig-box" x="8.5" y="160.5" width="135" height="120" rx="4"/>
  <path class="xor-yes" d="M76.0 160.5 L143.5 160.5 L143.5 280.5 L76.0 280.5 Z"/>
  <path class="xor-cut" d="M76.0 160.5 L76.0 280.5"/>
  <rect class="xor-mark" x="39.0" y="247.0" width="10" height="10"/>
  <path class="xor-wrong" d="M44.0 182.0 L50.0 193.0 L38.0 193.0 Z"/>
  <path class="xor-mark" d="M108.0 246.0 L114.0 257.0 L102.0 257.0 Z"/>
  <rect class="xor-wrong" x="103.0" y="183.0" width="10" height="10"/>
  <text class="fig-text" x="75.5" y="298" text-anchor="middle">line 3: 2 of 4</text>
  <rect class="fig-box" x="156.5" y="160.5" width="135" height="120" rx="4"/>
  <path class="xor-diag" d="M192.0 252.0 L256.0 188.0 M192.0 188.0 L256.0 252.0"/>
  <rect class="xor-mark" x="187.0" y="247.0" width="10" height="10"/>
  <path class="xor-mark" d="M192.0 182.0 L198.0 193.0 L186.0 193.0 Z"/>
  <path class="xor-mark" d="M256.0 246.0 L262.0 257.0 L250.0 257.0 Z"/>
  <rect class="xor-mark" x="251.0" y="183.0" width="10" height="10"/>
  <circle class="xor-centre" cx="224.0" cy="220.0" r="3.5"/>
  <text class="fig-note" x="192.0" y="270.0" text-anchor="middle">(0, 0)</text>
  <text class="fig-note" x="192.0" y="176.0" text-anchor="middle">(0, 1)</text>
  <text class="fig-note" x="256.0" y="270.0" text-anchor="middle">(1, 0)</text>
  <text class="fig-note" x="256.0" y="176.0" text-anchor="middle">(1, 1)</text>
  <text class="fig-note" x="223.5" y="298" text-anchor="middle">centre (0.5, 0.5)</text>
</svg>
```

```html figure=stack
<svg viewBox="0 0 300 200" role="img" aria-label="A chain of three nodes: x, then h, then y-hat. The connection into h has weight 2 and h adds a bias of 1; the connection into y-hat has weight 3 and y-hat adds a bias of -4. Under it, three small plots: h = 2x + 1 is a straight line, y-hat = 3h - 4 is a straight line, and y-hat as a function of x, 6x - 1, is a steeper straight line, highlighted.">
  <style>.stack-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .stack-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .stack-res { fill: none; stroke: var(--accent); stroke-width: 1.5; } .stack-ln { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <path class="stack-wire" d="M52 36 H138 M162 36 H248"/>
  <circle class="stack-node" cx="40" cy="36" r="12"/>
  <text class="fig-text" x="40" y="40" text-anchor="middle">x</text>
  <circle class="stack-node" cx="150" cy="36" r="12"/>
  <text class="fig-text" x="150" y="40" text-anchor="middle">h</text>
  <circle class="stack-node" cx="260" cy="36" r="12"/>
  <text class="fig-text" x="260" y="40" text-anchor="middle">ŷ</text>
  <text class="fig-note" x="95" y="28" text-anchor="middle">w<tspan dy="3">1</tspan><tspan dy="-3"> = 2</tspan></text>
  <text class="fig-note" x="205" y="28" text-anchor="middle">w<tspan dy="3">2</tspan><tspan dy="-3"> = 3</tspan></text>
  <text class="fig-note" x="150" y="66" text-anchor="middle">b<tspan dy="3">1</tspan><tspan dy="-3"> = 1</tspan></text>
  <text class="fig-note" x="260" y="66" text-anchor="middle">b<tspan dy="3">2</tspan><tspan dy="-3"> = −4</tspan></text>
  <rect class="fig-box" x="12.5" y="96.5" width="84" height="68" rx="4"/>
  <path class="fig-line" d="M16 130 H92 M54 100 V160"/>
  <path class="stack-ln" d="M16 136 L92 118"/>
  <text class="fig-note" x="18" y="126">x</text>
  <text class="fig-note" x="54.0" y="184" text-anchor="middle">h = 2x + 1</text>
  <rect class="fig-box" x="108.5" y="96.5" width="84" height="68" rx="4"/>
  <path class="fig-line" d="M112 130 H188 M150 100 V160"/>
  <path class="stack-ln" d="M112 155.5 L188 128.5"/>
  <text class="fig-note" x="114" y="126">h</text>
  <text class="fig-note" x="150.0" y="184" text-anchor="middle">ŷ = 3h − 4</text>
  <rect class="fig-box" x="204.5" y="96.5" width="84" height="68" rx="4"/>
  <path class="fig-line" d="M208 130 H284 M246 100 V160"/>
  <path class="stack-res" d="M208 160 L284 106"/>
  <text class="fig-note" x="210" y="126">x</text>
  <text class="fig-text" x="246.0" y="184" text-anchor="middle">ŷ = 6x − 1</text>
</svg>
```

```html figure=neuron
<svg viewBox="0 0 300 160" role="img" aria-label="One neuron. Inputs 1, x1, x2 and so on to xd are joined to a sum node; their connections carry the bias b and the weights w1, w2 and wd. The sum node gives z, which flows into a box f, the activation function, highlighted, which gives y-hat.">
  <style>.neuron-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .neuron-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .neuron-f { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); stroke-width: 1.5; } .neuron-dot { fill: var(--muted); }</style>
  <defs><marker id="neuron-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="neuron-wire" d="M54 20 L136.2 67.9 M54 52 L134.5 72.1 M54 84 L134.1 77.3 M54 132 L136.2 84.1"/>
  <circle class="neuron-node" cx="46" cy="20" r="8"/>
  <text class="fig-note" x="32" y="24" text-anchor="end">1</text>
  <circle class="neuron-node" cx="46" cy="52" r="8"/>
  <text class="fig-note" x="32" y="56" text-anchor="end">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="neuron-node" cx="46" cy="84" r="8"/>
  <text class="fig-note" x="32" y="88" text-anchor="end">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="neuron-node" cx="46" cy="132" r="8"/>
  <text class="fig-note" x="32" y="136" text-anchor="end">x<tspan dy="3">d</tspan><tspan dy="-3"></tspan></text>
  <circle class="neuron-dot" cx="46" cy="102" r="1.5"/>
  <circle class="neuron-dot" cx="46" cy="108" r="1.5"/>
  <circle class="neuron-dot" cx="46" cy="114" r="1.5"/>
  <text class="fig-note" x="74" y="25" text-anchor="middle">b</text>
  <text class="fig-note" x="74" y="49" text-anchor="middle">w<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="74" y="94" text-anchor="middle">w<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="84" y="136" text-anchor="middle">w<tspan dy="3">d</tspan><tspan dy="-3"></tspan></text>
  <circle class="neuron-node" cx="150" cy="76" r="16"/>
  <text class="fig-text" x="150" y="80" text-anchor="middle">sum</text>
  <path class="fig-line" d="M166 76 H194" marker-end="url(#neuron-arrow)"/>
  <text class="fig-text" x="180.0" y="70" text-anchor="middle">z</text>
  <rect class="neuron-f" x="194.5" y="62.5" width="36" height="28" rx="4" id="neuron-fbox"/>
  <text class="fig-text" x="212.5" y="80" text-anchor="middle">f</text>
  <path class="fig-line" d="M231 76 H258" marker-end="url(#neuron-arrow)"/>
  <text class="fig-text" x="264" y="80">ŷ</text>
  <text class="fig-note" x="150" y="120" text-anchor="middle">weighted sum</text>
  <text class="fig-note" x="212.5" y="54" text-anchor="middle">activation</text>
</svg>
```

```html figure=curves
<svg viewBox="0 0 300 262" role="img" aria-label="Four small plots on the same axes, z from -4 to 4. Step: 0 for negative z, then a jump to 1 at z = 0. Sigmoid: an S-shaped curve rising smoothly from near 0 to near 1, passing 0.5 at z = 0. Tanh: the same S shape stretched from -1 to 1, passing 0 at z = 0. ReLU: 0 for negative z, then a straight line of slope 1 that keeps rising.">
  <style>.curves-c { fill: none; stroke: var(--accent); stroke-width: 2; } .curves-guide { fill: none; stroke: var(--muted); stroke-opacity: 0.6; stroke-dasharray: 2 3; } .curves-jump { fill: none; stroke: var(--muted); stroke-dasharray: 2 2; }</style>
  <rect class="fig-box" x="28.5" y="26.5" width="120" height="90" rx="3"/>
  <path class="curves-guide" d="M28 48.5 H148 M28 108.5 H148"/>
  <path class="fig-line" d="M28 78.5 H148 M88 26 V116"/>
  <path class="curves-c" d="M28 78.5 H88 M88 48.5 H148"/>
  <path class="curves-jump" d="M88 78.5 V48.5"/>
  <text class="fig-note" x="24" y="52.5" text-anchor="end">1</text>
  <text class="fig-note" x="24" y="112.5" text-anchor="end">−1</text>
  <text class="fig-text" x="28" y="18">step</text>
  <text class="fig-note" x="148" y="18" text-anchor="end">0 or 1</text>
  <rect class="fig-box" x="172.5" y="26.5" width="120" height="90" rx="3"/>
  <path class="curves-guide" d="M172 48.5 H292 M172 108.5 H292"/>
  <path class="fig-line" d="M172 78.5 H292 M232 26 V116"/>
  <path class="curves-c" d="M172 78 L173.5 77.9 L175 77.8 L176.5 77.8 L178 77.7 L179.5 77.6 L181 77.5 L182.5 77.4 L184 77.3 L185.5 77.2 L187 77.1 L188.5 76.9 L190 76.8 L191.5 76.6 L193 76.4 L194.5 76.2 L196 76 L197.5 75.8 L199 75.5 L200.5 75.2 L202 74.9 L203.5 74.6 L205 74.2 L206.5 73.9 L208 73.5 L209.5 73 L211 72.6 L212.5 72.1 L214 71.6 L215.5 71 L217 70.4 L218.5 69.8 L220 69.2 L221.5 68.5 L223 67.9 L224.5 67.2 L226 66.5 L227.5 65.7 L229 65 L230.5 64.2 L232 63.5 L233.5 62.8 L235 62 L236.5 61.3 L238 60.5 L239.5 59.8 L241 59.1 L242.5 58.5 L244 57.8 L245.5 57.2 L247 56.6 L248.5 56 L250 55.4 L251.5 54.9 L253 54.4 L254.5 54 L256 53.5 L257.5 53.1 L259 52.8 L260.5 52.4 L262 52.1 L263.5 51.8 L265 51.5 L266.5 51.2 L268 51 L269.5 50.8 L271 50.6 L272.5 50.4 L274 50.2 L275.5 50.1 L277 49.9 L278.5 49.8 L280 49.7 L281.5 49.6 L283 49.5 L284.5 49.4 L286 49.3 L287.5 49.2 L289 49.2 L290.5 49.1 L292 49"/>
  <text class="fig-note" x="168" y="52.5" text-anchor="end">1</text>
  <text class="fig-note" x="168" y="112.5" text-anchor="end">−1</text>
  <text class="fig-text" x="172" y="18">sigmoid</text>
  <text class="fig-note" x="292" y="18" text-anchor="end">0 to 1</text>
  <rect class="fig-box" x="28.5" y="156.5" width="120" height="90" rx="3"/>
  <path class="curves-guide" d="M28 178.5 H148 M28 238.5 H148"/>
  <path class="fig-line" d="M28 208.5 H148 M88 156 V246"/>
  <path class="curves-c" d="M28 238.5 L29.5 238.5 L31 238.5 L32.5 238.5 L34 238.5 L35.5 238.4 L37 238.4 L38.5 238.4 L40 238.4 L41.5 238.4 L43 238.4 L44.5 238.3 L46 238.3 L47.5 238.2 L49 238.2 L50.5 238.1 L52 238 L53.5 237.9 L55 237.8 L56.5 237.6 L58 237.4 L59.5 237.2 L61 236.9 L62.5 236.6 L64 236.2 L65.5 235.7 L67 235.1 L68.5 234.4 L70 233.5 L71.5 232.5 L73 231.3 L74.5 230 L76 228.4 L77.5 226.6 L79 224.6 L80.5 222.4 L82 219.9 L83.5 217.2 L85 214.4 L86.5 211.5 L88 208.5 L89.5 205.5 L91 202.6 L92.5 199.8 L94 197.1 L95.5 194.6 L97 192.4 L98.5 190.4 L100 188.6 L101.5 187 L103 185.7 L104.5 184.5 L106 183.5 L107.5 182.6 L109 181.9 L110.5 181.3 L112 180.8 L113.5 180.4 L115 180.1 L116.5 179.8 L118 179.6 L119.5 179.4 L121 179.2 L122.5 179.1 L124 179 L125.5 178.9 L127 178.8 L128.5 178.8 L130 178.7 L131.5 178.7 L133 178.6 L134.5 178.6 L136 178.6 L137.5 178.6 L139 178.6 L140.5 178.6 L142 178.5 L143.5 178.5 L145 178.5 L146.5 178.5 L148 178.5"/>
  <text class="fig-note" x="24" y="182.5" text-anchor="end">1</text>
  <text class="fig-note" x="24" y="242.5" text-anchor="end">−1</text>
  <text class="fig-text" x="28" y="148">tanh</text>
  <text class="fig-note" x="148" y="148" text-anchor="end">−1 to 1</text>
  <rect class="fig-box" x="172.5" y="156.5" width="120" height="90" rx="3"/>
  <path class="curves-guide" d="M172 178.5 H292 M172 238.5 H292"/>
  <path class="fig-line" d="M172 208.5 H292 M232 156 V246"/>
  <path class="curves-c" d="M172 208.5 L173.5 208.5 L175 208.5 L176.5 208.5 L178 208.5 L179.5 208.5 L181 208.5 L182.5 208.5 L184 208.5 L185.5 208.5 L187 208.5 L188.5 208.5 L190 208.5 L191.5 208.5 L193 208.5 L194.5 208.5 L196 208.5 L197.5 208.5 L199 208.5 L200.5 208.5 L202 208.5 L203.5 208.5 L205 208.5 L206.5 208.5 L208 208.5 L209.5 208.5 L211 208.5 L212.5 208.5 L214 208.5 L215.5 208.5 L217 208.5 L218.5 208.5 L220 208.5 L221.5 208.5 L223 208.5 L224.5 208.5 L226 208.5 L227.5 208.5 L229 208.5 L230.5 208.5 L232 208.5 L233.5 205.5 L235 202.5 L236.5 199.5 L238 196.5 L239.5 193.5 L241 190.5 L242.5 187.5 L244 184.5 L245.5 181.5 L247 178.5 L248.5 175.5 L250 172.5 L251.5 169.5 L253 166.5 L254.5 163.5 L256 160.5 L257.5 157.5 L258.2 156"/>
  <text class="fig-note" x="168" y="182.5" text-anchor="end">1</text>
  <text class="fig-note" x="168" y="242.5" text-anchor="end">−1</text>
  <text class="fig-text" x="172" y="148">ReLU</text>
  <text class="fig-note" x="292" y="148" text-anchor="end">0 and up</text>
</svg>
```

```html figure=bend
<svg viewBox="0 0 300 244" role="img" aria-label="Two plots of y-hat against x, on the same scale, x from -1.5 to 1.5. Top, no activation: the straight line y-hat = 6x - 1, from -10 up to 8. Bottom, with ReLU between the layers: y-hat stays flat at -4 until x = -0.5, highlighted as the bend, then rises with slope 6 along the same line as the top plot. The straight line of the top plot is drawn dashed and muted under the flat part for comparison.">
  <style>.bend-ln { fill: none; stroke: var(--fg); stroke-width: 1.5; } .bend-res { fill: none; stroke: var(--accent); stroke-width: 1.5; } .bend-ghost { fill: none; stroke: var(--muted); stroke-dasharray: 3 3; } .bend-dot { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="14">no activation</text>
  <path class="fig-line" d="M24 59.3 H286 M24 22 V106"/>
  <text class="fig-note" x="288" y="53.3" text-anchor="end">x</text>
  <text class="fig-note" x="30" y="32">ŷ</text>
  <path class="bend-ln" d="M30 106 L280 22"/>
  <text class="fig-note" x="196" y="40" text-anchor="end">slope 6</text>
  <text class="fig-text" x="8" y="136">ReLU in between</text>
  <path class="fig-line" d="M24 181.3 H286 M24 144 V228"/>
  <text class="fig-note" x="288" y="175.3" text-anchor="end">x</text>
  <text class="fig-note" x="30" y="154">ŷ</text>
  <path class="bend-ghost" d="M30 228 L113.3 200"/>
  <path class="bend-res" d="M30 200 L113.3 200 L280 144"/>
  <circle class="bend-dot" cx="113.3" cy="200" r="3.5"/>
  <text class="fig-note" x="30" y="194">flat at −4</text>
  <text class="fig-note" x="196" y="158" text-anchor="end">slope 6</text>
  <text class="fig-text" x="121.3" y="214">bend at x = −0.5</text>
</svg>
```
