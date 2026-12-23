## Figures

```html figure=fields
<svg viewBox="0 0 300 249" role="img" aria-label="Four nested boxes: artificial intelligence holds machine learning, which holds neural networks, which holds deep learning, the innermost box. A dashed box, data science, overlaps machine learning, neural networks and deep learning, and reaches outside artificial intelligence, where it also holds maths, statistics and databases.">
  <style>.fields-dl { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; } .fields-ds { stroke-dasharray: 5 3; }</style>
  <rect class="fig-line" x="8.5" y="8.5" width="184" height="232" rx="6"/>
  <rect class="fig-line" x="20.5" y="36.5" width="160" height="192" rx="6"/>
  <rect class="fig-line" x="32.5" y="64.5" width="136" height="152" rx="6"/>
  <rect class="fields-dl" x="44.5" y="92.5" width="112" height="112" rx="6"/>
  <rect class="fig-line fields-ds" x="116.5" y="124.5" width="175" height="98" rx="6"/>
  <text class="fig-note" x="16" y="26">Artificial intelligence</text>
  <text class="fig-note" x="28" y="54">Machine learning</text>
  <text class="fig-note" x="40" y="82">Neural networks</text>
  <text class="fig-text" x="52" y="110">Deep learning</text>
  <text class="fig-text" x="200" y="146">Data science</text>
  <text class="fig-note" x="200" y="168">maths,</text>
  <text class="fig-note" x="200" y="182">statistics,</text>
  <text class="fig-note" x="200" y="196">databases</text>
</svg>
```

```html figure=layers
<svg viewBox="0 0 300 228" role="img" aria-label="A small neural network drawn left to right. An input layer of three nodes, size, rooms and age, which come from the data. A hidden layer of four nodes, highlighted, whose values are not in the data. An output layer of one node, price, which is in the data during training. Every input node is joined to every hidden node, and every hidden node to the output node. An arrow under the network points forward, from input to output.">
  <style>.layers-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .layers-hid { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .layers-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; }</style>
  <defs><marker id="layers-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="60" y="20" text-anchor="middle">in the data</text>
  <text class="fig-note" x="150" y="20" text-anchor="middle">not in data</text>
  <text class="fig-note" x="240" y="20" text-anchor="middle">in the data</text>
  <path class="layers-wire" d="M69.8 62 L140.2 48 M69.8 66 L140.2 80 M68.6 69.1 L141.4 112.9 M67.1 71.1 L142.9 146.9 M68.6 94.9 L141.4 51.1 M69.8 98 L140.2 84 M69.8 102 L140.2 116 M68.6 105.1 L141.4 148.9 M67.1 128.9 L142.9 53.1 M68.6 130.9 L141.4 87.1 M69.8 134 L140.2 120 M69.8 138 L140.2 152 M158.6 51.1 L231.4 94.9 M159.8 84 L230.2 98 M159.8 116 L230.2 102 M158.6 148.9 L231.4 105.1"/>
  <circle class="layers-node" cx="60" cy="64" r="10"/>
  <circle class="layers-node" cx="60" cy="100" r="10"/>
  <circle class="layers-node" cx="60" cy="136" r="10"/>
  <circle class="layers-hid" cx="150" cy="46" r="10"/>
  <circle class="layers-hid" cx="150" cy="82" r="10"/>
  <circle class="layers-hid" cx="150" cy="118" r="10"/>
  <circle class="layers-hid" cx="150" cy="154" r="10"/>
  <circle class="layers-node" cx="240" cy="100" r="10"/>
  <text class="fig-note" x="44" y="68" text-anchor="end">size</text>
  <text class="fig-note" x="44" y="104" text-anchor="end">rooms</text>
  <text class="fig-note" x="44" y="140" text-anchor="end">age</text>
  <text class="fig-note" x="256" y="104">price</text>
  <text class="fig-text" x="60" y="186" text-anchor="middle">input layer</text>
  <text class="fig-text" x="150" y="186" text-anchor="middle">hidden layer</text>
  <text class="fig-text" x="240" y="186" text-anchor="middle">output layer</text>
  <path class="fig-line" d="M60 202 H240" marker-end="url(#layers-arrow)"/>
  <text class="fig-note" x="150" y="220" text-anchor="middle">forward</text>
</svg>
```

```html figure=depth
<svg viewBox="0 0 300 216" role="img" aria-label="Three networks stacked, drawn to the same scale and starting at the same left edge. Each has an input layer of three nodes and one output node. The first has 1 hidden layer, 3 layers in all, and is shallow. The second has 2 hidden layers, 4 layers in all, and is deep. The third has 6 hidden layers, 8 layers in all, and is deep; it reaches almost across the figure. Hidden layers are highlighted.">
  <style>.depth-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.2; } .depth-hid { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.2; } .depth-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; stroke-width: 1.2; }</style>
  <text class="fig-text" x="8" y="16">1 hidden: shallow</text>
  <text class="fig-note" x="292" y="16" text-anchor="end">3 layers</text>
  <path class="depth-wire" d="M28.5 30 L55.5 30 M28.2 31.6 L55.8 42.4 M27.6 32.8 L56.4 55.2 M28.2 42.4 L55.8 31.6 M28.5 44 L55.5 44 M28.2 45.6 L55.8 56.4 M27.6 55.2 L56.4 32.8 M28.2 56.4 L55.8 45.6 M28.5 58 L55.5 58 M64.2 31.6 L91.8 42.4 M64.5 44 L91.5 44 M64.2 56.4 L91.8 45.6"/>
  <circle class="depth-node" cx="24" cy="30" r="4.5"/>
  <circle class="depth-node" cx="24" cy="44" r="4.5"/>
  <circle class="depth-node" cx="24" cy="58" r="4.5"/>
  <circle class="depth-hid" cx="60" cy="30" r="4.5"/>
  <circle class="depth-hid" cx="60" cy="44" r="4.5"/>
  <circle class="depth-hid" cx="60" cy="58" r="4.5"/>
  <circle class="depth-node" cx="96" cy="44" r="4.5"/>
  <text class="fig-text" x="8" y="88">2 hidden: deep</text>
  <text class="fig-note" x="292" y="88" text-anchor="end">4 layers</text>
  <path class="depth-wire" d="M28.5 102 L55.5 102 M28.2 103.6 L55.8 114.4 M27.6 104.8 L56.4 127.2 M28.2 114.4 L55.8 103.6 M28.5 116 L55.5 116 M28.2 117.6 L55.8 128.4 M27.6 127.2 L56.4 104.8 M28.2 128.4 L55.8 117.6 M28.5 130 L55.5 130 M64.5 102 L91.5 102 M64.2 103.6 L91.8 114.4 M63.6 104.8 L92.4 127.2 M64.2 114.4 L91.8 103.6 M64.5 116 L91.5 116 M64.2 117.6 L91.8 128.4 M63.6 127.2 L92.4 104.8 M64.2 128.4 L91.8 117.6 M64.5 130 L91.5 130 M100.2 103.6 L127.8 114.4 M100.5 116 L127.5 116 M100.2 128.4 L127.8 117.6"/>
  <circle class="depth-node" cx="24" cy="102" r="4.5"/>
  <circle class="depth-node" cx="24" cy="116" r="4.5"/>
  <circle class="depth-node" cx="24" cy="130" r="4.5"/>
  <circle class="depth-hid" cx="60" cy="102" r="4.5"/>
  <circle class="depth-hid" cx="60" cy="116" r="4.5"/>
  <circle class="depth-hid" cx="60" cy="130" r="4.5"/>
  <circle class="depth-hid" cx="96" cy="102" r="4.5"/>
  <circle class="depth-hid" cx="96" cy="116" r="4.5"/>
  <circle class="depth-hid" cx="96" cy="130" r="4.5"/>
  <circle class="depth-node" cx="132" cy="116" r="4.5"/>
  <text class="fig-text" x="8" y="160">6 hidden: deep</text>
  <text class="fig-note" x="292" y="160" text-anchor="end">8 layers</text>
  <path class="depth-wire" d="M28.5 174 L55.5 174 M28.2 175.6 L55.8 186.4 M27.6 176.8 L56.4 199.2 M28.2 186.4 L55.8 175.6 M28.5 188 L55.5 188 M28.2 189.6 L55.8 200.4 M27.6 199.2 L56.4 176.8 M28.2 200.4 L55.8 189.6 M28.5 202 L55.5 202 M64.5 174 L91.5 174 M64.2 175.6 L91.8 186.4 M63.6 176.8 L92.4 199.2 M64.2 186.4 L91.8 175.6 M64.5 188 L91.5 188 M64.2 189.6 L91.8 200.4 M63.6 199.2 L92.4 176.8 M64.2 200.4 L91.8 189.6 M64.5 202 L91.5 202 M100.5 174 L127.5 174 M100.2 175.6 L127.8 186.4 M99.6 176.8 L128.4 199.2 M100.2 186.4 L127.8 175.6 M100.5 188 L127.5 188 M100.2 189.6 L127.8 200.4 M99.6 199.2 L128.4 176.8 M100.2 200.4 L127.8 189.6 M100.5 202 L127.5 202 M136.5 174 L163.5 174 M136.2 175.6 L163.8 186.4 M135.6 176.8 L164.4 199.2 M136.2 186.4 L163.8 175.6 M136.5 188 L163.5 188 M136.2 189.6 L163.8 200.4 M135.6 199.2 L164.4 176.8 M136.2 200.4 L163.8 189.6 M136.5 202 L163.5 202 M172.5 174 L199.5 174 M172.2 175.6 L199.8 186.4 M171.6 176.8 L200.4 199.2 M172.2 186.4 L199.8 175.6 M172.5 188 L199.5 188 M172.2 189.6 L199.8 200.4 M171.6 199.2 L200.4 176.8 M172.2 200.4 L199.8 189.6 M172.5 202 L199.5 202 M208.5 174 L235.5 174 M208.2 175.6 L235.8 186.4 M207.6 176.8 L236.4 199.2 M208.2 186.4 L235.8 175.6 M208.5 188 L235.5 188 M208.2 189.6 L235.8 200.4 M207.6 199.2 L236.4 176.8 M208.2 200.4 L235.8 189.6 M208.5 202 L235.5 202 M244.2 175.6 L271.8 186.4 M244.5 188 L271.5 188 M244.2 200.4 L271.8 189.6"/>
  <circle class="depth-node" cx="24" cy="174" r="4.5"/>
  <circle class="depth-node" cx="24" cy="188" r="4.5"/>
  <circle class="depth-node" cx="24" cy="202" r="4.5"/>
  <circle class="depth-hid" cx="60" cy="174" r="4.5"/>
  <circle class="depth-hid" cx="60" cy="188" r="4.5"/>
  <circle class="depth-hid" cx="60" cy="202" r="4.5"/>
  <circle class="depth-hid" cx="96" cy="174" r="4.5"/>
  <circle class="depth-hid" cx="96" cy="188" r="4.5"/>
  <circle class="depth-hid" cx="96" cy="202" r="4.5"/>
  <circle class="depth-hid" cx="132" cy="174" r="4.5"/>
  <circle class="depth-hid" cx="132" cy="188" r="4.5"/>
  <circle class="depth-hid" cx="132" cy="202" r="4.5"/>
  <circle class="depth-hid" cx="168" cy="174" r="4.5"/>
  <circle class="depth-hid" cx="168" cy="188" r="4.5"/>
  <circle class="depth-hid" cx="168" cy="202" r="4.5"/>
  <circle class="depth-hid" cx="204" cy="174" r="4.5"/>
  <circle class="depth-hid" cx="204" cy="188" r="4.5"/>
  <circle class="depth-hid" cx="204" cy="202" r="4.5"/>
  <circle class="depth-hid" cx="240" cy="174" r="4.5"/>
  <circle class="depth-hid" cx="240" cy="188" r="4.5"/>
  <circle class="depth-hid" cx="240" cy="202" r="4.5"/>
  <circle class="depth-node" cx="276" cy="188" r="4.5"/>
</svg>
```

```html figure=features
<svg viewBox="0 0 300 108" role="img" aria-label="Four small panels left to right, joined by arrows. Input: a grid of pixels. Layer 1: short edges at different angles. Layer 2: parts built from edges, an eye, a nose and a mouth. A later layer: a whole face, highlighted.">
  <style>.features-px { fill: var(--fg); } .features-ink { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-linecap: round; } .features-face { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-linecap: round; } .features-dot { fill: var(--accent); }</style>
  <defs><marker id="features-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" x="8.5" y="24.5" width="60" height="60" rx="4"/>
  <text class="fig-text" x="38" y="16" text-anchor="middle">input</text>
  <text class="fig-note" x="38" y="100" text-anchor="middle">pixels</text>
  <rect class="fig-box" x="82.5" y="24.5" width="60" height="60" rx="4"/>
  <text class="fig-text" x="112" y="16" text-anchor="middle">layer 1</text>
  <text class="fig-note" x="112" y="100" text-anchor="middle">edges</text>
  <rect class="fig-box" x="156.5" y="24.5" width="60" height="60" rx="4"/>
  <text class="fig-text" x="186" y="16" text-anchor="middle">layer 2</text>
  <text class="fig-note" x="186" y="100" text-anchor="middle">parts</text>
  <rect class="fig-box fig-focus" x="230.5" y="24.5" width="60" height="60" rx="4"/>
  <text class="fig-text" x="260" y="16" text-anchor="middle">later layer</text>
  <text class="fig-note" x="260" y="100" text-anchor="middle">faces</text>
  <path class="fig-line" d="M71 54.5 H80" marker-end="url(#features-arrow)"/>
  <path class="fig-line" d="M145 54.5 H154" marker-end="url(#features-arrow)"/>
  <path class="fig-line" d="M219 54.5 H228" marker-end="url(#features-arrow)"/>
  <rect class="features-px" x="14" y="30" width="7" height="7" fill-opacity="0.08"/>
  <rect class="features-px" x="22" y="30" width="7" height="7" fill-opacity="0.3"/>
  <rect class="features-px" x="30" y="30" width="7" height="7" fill-opacity="0.3"/>
  <rect class="features-px" x="38" y="30" width="7" height="7" fill-opacity="0.3"/>
  <rect class="features-px" x="46" y="30" width="7" height="7" fill-opacity="0.3"/>
  <rect class="features-px" x="54" y="30" width="7" height="7" fill-opacity="0.08"/>
  <rect class="features-px" x="14" y="38" width="7" height="7" fill-opacity="0.3"/>
  <rect class="features-px" x="22" y="38" width="7" height="7" fill-opacity="0.08"/>
  <rect class="features-px" x="30" y="38" width="7" height="7" fill-opacity="0.08"/>
  <rect class="features-px" x="38" y="38" width="7" height="7" fill-opacity="0.08"/>
  <rect class="features-px" x="46" y="38" width="7" height="7" fill-opacity="0.08"/>
  <rect class="features-px" x="54" y="38" width="7" height="7" fill-opacity="0.3"/>
  <rect class="features-px" x="14" y="46" width="7" height="7" fill-opacity="0.3"/>
  <rect class="features-px" x="22" y="46" width="7" height="7" fill-opacity="0.75"/>
  <rect class="features-px" x="30" y="46" width="7" height="7" fill-opacity="0.08"/>
  <rect class="features-px" x="38" y="46" width="7" height="7" fill-opacity="0.08"/>
  <rect class="features-px" x="46" y="46" width="7" height="7" fill-opacity="0.75"/>
  <rect class="features-px" x="54" y="46" width="7" height="7" fill-opacity="0.3"/>
  <rect class="features-px" x="14" y="54" width="7" height="7" fill-opacity="0.3"/>
  <rect class="features-px" x="22" y="54" width="7" height="7" fill-opacity="0.08"/>
  <rect class="features-px" x="30" y="54" width="7" height="7" fill-opacity="0.08"/>
  <rect class="features-px" x="38" y="54" width="7" height="7" fill-opacity="0.75"/>
  <rect class="features-px" x="46" y="54" width="7" height="7" fill-opacity="0.08"/>
  <rect class="features-px" x="54" y="54" width="7" height="7" fill-opacity="0.3"/>
  <rect class="features-px" x="14" y="62" width="7" height="7" fill-opacity="0.3"/>
  <rect class="features-px" x="22" y="62" width="7" height="7" fill-opacity="0.08"/>
  <rect class="features-px" x="30" y="62" width="7" height="7" fill-opacity="0.75"/>
  <rect class="features-px" x="38" y="62" width="7" height="7" fill-opacity="0.75"/>
  <rect class="features-px" x="46" y="62" width="7" height="7" fill-opacity="0.08"/>
  <rect class="features-px" x="54" y="62" width="7" height="7" fill-opacity="0.3"/>
  <rect class="features-px" x="14" y="70" width="7" height="7" fill-opacity="0.08"/>
  <rect class="features-px" x="22" y="70" width="7" height="7" fill-opacity="0.3"/>
  <rect class="features-px" x="30" y="70" width="7" height="7" fill-opacity="0.3"/>
  <rect class="features-px" x="38" y="70" width="7" height="7" fill-opacity="0.3"/>
  <rect class="features-px" x="46" y="70" width="7" height="7" fill-opacity="0.3"/>
  <rect class="features-px" x="54" y="70" width="7" height="7" fill-opacity="0.08"/>
  <path class="features-ink" d="M91 40 L103 40 M112 46 L112 34 M122.8 44.2 L131.2 35.8 M101.2 72.2 L92.8 63.8 M106.8 71 L117.2 65 M132.2 71 L121.8 65"/>
  <path class="features-ink" d="M164 42 Q172 34 180 42 Q172 50 164 42 Z"/>
  <circle class="features-px" cx="172" cy="42" r="2"/>
  <path class="features-ink" d="M200 34 L196 50 L203 50"/>
  <path class="features-ink" d="M174 66 Q186 76 198 66"/>
  <ellipse class="features-face" cx="260" cy="55" rx="19" ry="25"/>
  <path class="features-face" d="M248 47 Q253 43 258 47 Q253 51 248 47 Z M262 47 Q267 43 272 47 Q267 51 262 47 Z"/>
  <path class="features-face" d="M261 51 L258 60 L263 60"/>
  <path class="features-face" d="M252 67 Q260 73 268 67"/>
</svg>
```

```html figure=chain
<svg viewBox="0 0 300 284" role="img" aria-label="A chain of boxes from top to bottom, joined by arrows: input x, hidden h1, hidden h2, dots for the layers in between, hidden hn, output y-hat. Beside each box is what it computes: h1 = f1(x), h2 = f2(h1), hn = fn(hn-1), y-hat = fn+1(hn). At the bottom, highlighted: h2 = f2(f1(x)).">
  <style>.chain-sum { fill: var(--accent); fill-opacity: 0.12; stroke: var(--accent); } .chain-dot { fill: var(--muted); }</style>
  <defs><marker id="chain-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="chain-x" x="20.5" y="9.5" width="80" height="26" rx="4"/>
  <text class="fig-note" x="60" y="26" text-anchor="middle">input x</text>
  <rect class="fig-box" id="chain-h1" x="20.5" y="53.5" width="80" height="26" rx="4"/>
  <text class="fig-note" x="60" y="70" text-anchor="middle">hidden h<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="124" y="70">h<tspan dy="3">1</tspan><tspan dy="-3"> = f</tspan><tspan dy="3">1</tspan><tspan dy="-3">(x)</tspan></text>
  <rect class="fig-box" id="chain-h2" x="20.5" y="97.5" width="80" height="26" rx="4"/>
  <text class="fig-note" x="60" y="114" text-anchor="middle">hidden h<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="124" y="114">h<tspan dy="3">2</tspan><tspan dy="-3"> = f</tspan><tspan dy="3">2</tspan><tspan dy="-3">(h</tspan><tspan dy="3">1</tspan><tspan dy="-3">)</tspan></text>
  <rect class="fig-box" id="chain-hn" x="20.5" y="169.5" width="80" height="26" rx="4"/>
  <text class="fig-note" x="60" y="186" text-anchor="middle">hidden h<tspan dy="3">n</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="124" y="186">h<tspan dy="3">n</tspan><tspan dy="-3"> = f</tspan><tspan dy="3">n</tspan><tspan dy="-3">(h</tspan><tspan dy="3">n-1</tspan><tspan dy="-3">)</tspan></text>
  <rect class="fig-box" id="chain-y" x="20.5" y="213.5" width="80" height="26" rx="4"/>
  <text class="fig-note" x="60" y="230" text-anchor="middle">output ŷ</text>
  <text class="fig-text" x="124" y="230">ŷ = f<tspan dy="3">n+1</tspan><tspan dy="-3">(h</tspan><tspan dy="3">n</tspan><tspan dy="-3">)</tspan></text>
  <path class="fig-line" d="M60 35.5 V53.5" marker-end="url(#chain-arrow)" data-to="chain-h1"/>
  <path class="fig-line" d="M60 79.5 V97.5" marker-end="url(#chain-arrow)" data-to="chain-h2"/>
  <path class="fig-line" d="M60 123.5 V136"/>
  <circle class="chain-dot" cx="60" cy="141" r="1.5"/>
  <circle class="chain-dot" cx="60" cy="146" r="1.5"/>
  <circle class="chain-dot" cx="60" cy="151" r="1.5"/>
  <path class="fig-line" d="M60 156 V169.5" marker-end="url(#chain-arrow)" data-to="chain-hn"/>
  <path class="fig-line" d="M60 195.5 V213.5" marker-end="url(#chain-arrow)" data-to="chain-y"/>
  <rect class="chain-sum" x="96.5" y="252.5" width="164" height="24" rx="4"/>
  <text class="fig-text" x="178" y="269" text-anchor="middle">h<tspan dy="3">2</tspan><tspan dy="-3"> = f</tspan><tspan dy="3">2</tspan><tspan dy="-3">(f</tspan><tspan dy="3">1</tspan><tspan dy="-3">(x))</tspan></text>
</svg>
```
