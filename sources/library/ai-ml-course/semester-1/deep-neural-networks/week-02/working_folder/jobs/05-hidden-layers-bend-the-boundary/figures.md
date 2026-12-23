## Figures

```html figure=pipeline
<svg viewBox="0 0 300 154" role="img" aria-label="A chain of three boxes from top to bottom joined by arrows. Input point (x1, x2): no line splits the classes. Hidden layer, highlighted: moves each point to new coordinates. Output neuron: draws one straight line.">
  <style>.pipeline-hid { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="pipeline-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="pipeline-in" x="8.5" y="8.5" width="128" height="32" rx="4"/>
  <text class="fig-note" x="72.5" y="29" text-anchor="middle">input (x<tspan dy="3">1</tspan><tspan dy="-3">, x</tspan><tspan dy="3">2</tspan><tspan dy="-3">)</tspan></text>
  <rect class="pipeline-hid" id="pipeline-hid" x="8.5" y="60.5" width="128" height="32" rx="4"/>
  <text class="fig-text" x="72.5" y="81" text-anchor="middle">hidden layer</text>
  <rect class="fig-box" id="pipeline-out" x="8.5" y="112.5" width="128" height="32" rx="4"/>
  <text class="fig-note" x="72.5" y="133" text-anchor="middle">output neuron</text>
  <path class="fig-line" d="M72.5 40.5 V60.5" marker-end="url(#pipeline-arrow)" data-to="pipeline-hid"/>
  <path class="fig-line" d="M72.5 92.5 V112.5" marker-end="url(#pipeline-arrow)" data-to="pipeline-out"/>
  <text class="fig-note" x="152" y="29">no line splits</text>
  <text class="fig-text" x="152" y="81">moves each point</text>
  <text class="fig-note" x="152" y="133">draws one line</text>
</svg>
```

```html figure=ring
<svg viewBox="0 0 300 186" role="img" aria-label="Two panels. Left, the input plane: six squares near the centre and ten triangles in a ring around them; a dashed circle of radius about 1.26 runs between them. Right, the same points seen from the side after each is lifted to the height x1 squared plus x2 squared: the squares sit below height 0.64, the triangles above 2.4, and a horizontal line, the flat cut at height 1.6, runs between them.">
  <style>.ring-mark { fill: var(--muted); } .ring-cut { fill: none; stroke: var(--accent); stroke-width: 1.5; } .ring-dash { stroke-dasharray: 4 3; }</style>
  <text class="fig-text" x="74.5" y="18" text-anchor="middle">input: x<tspan dy="3">1</tspan><tspan dy="-3">, x</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="224.5" y="18" text-anchor="middle">height x<tspan dy="3">1</tspan><tspan dy="-3">² + x</tspan><tspan dy="3">2</tspan><tspan dy="-3">²</tspan></text>
  <rect class="fig-box" x="8.5" y="30.5" width="132" height="132" rx="4"/>
  <rect class="fig-box" x="158.5" y="30.5" width="132" height="132" rx="4"/>
  <circle class="ring-cut ring-dash" cx="74.5" cy="96.5" r="35.4"/>
  <path class="ring-cut" d="M160 108.5 H289"/>
  <rect class="ring-mark" x="84.3" y="88.3" width="6.8" height="6.8"/>
  <rect class="ring-mark" x="69.4" y="73.6" width="6.8" height="6.8"/>
  <rect class="ring-mark" x="59.3" y="88.8" width="6.8" height="6.8"/>
  <rect class="ring-mark" x="53.9" y="105.1" width="6.8" height="6.8"/>
  <rect class="ring-mark" x="76.8" y="108.9" width="6.8" height="6.8"/>
  <rect class="ring-mark" x="80.3" y="96.5" width="6.8" height="6.8"/>
  <path class="ring-mark" d="M118.6 84.5 L122.8 92.1 L114.4 92.1 Z"/>
  <path class="ring-mark" d="M111.1 55.7 L115.3 63.3 L106.9 63.3 Z"/>
  <path class="ring-mark" d="M82.0 49.6 L86.2 57.2 L77.8 57.2 Z"/>
  <path class="ring-mark" d="M53.2 46.6 L57.4 54.2 L49.0 54.2 Z"/>
  <path class="ring-mark" d="M34.5 69.2 L38.7 76.8 L30.3 76.8 Z"/>
  <path class="ring-mark" d="M21.5 96.9 L25.7 104.5 L17.3 104.5 Z"/>
  <path class="ring-mark" d="M40.2 121.1 L44.4 128.7 L36.0 128.7 Z"/>
  <path class="ring-mark" d="M61.8 139.6 L66.0 147.2 L57.6 147.2 Z"/>
  <path class="ring-mark" d="M92.2 141.0 L96.4 148.6 L88.0 148.6 Z"/>
  <path class="ring-mark" d="M110.1 117.2 L114.3 124.8 L105.9 124.8 Z"/>
  <rect class="ring-mark" x="234.3" y="145.6" width="6.8" height="6.8"/>
  <rect class="ring-mark" x="219.4" y="138.4" width="6.8" height="6.8"/>
  <rect class="ring-mark" x="209.3" y="147.0" width="6.8" height="6.8"/>
  <rect class="ring-mark" x="203.9" y="136.2" width="6.8" height="6.8"/>
  <rect class="ring-mark" x="226.8" y="142.3" width="6.8" height="6.8"/>
  <rect class="ring-mark" x="230.3" y="149.4" width="6.8" height="6.8"/>
  <path class="ring-mark" d="M268.6 75.5 L272.8 83.1 L264.4 83.1 Z"/>
  <path class="ring-mark" d="M261.1 49.6 L265.3 57.2 L256.9 57.2 Z"/>
  <path class="ring-mark" d="M232.0 80.2 L236.2 87.8 L227.8 87.8 Z"/>
  <path class="ring-mark" d="M203.2 55.1 L207.4 62.7 L199.0 62.7 Z"/>
  <path class="ring-mark" d="M184.5 70.6 L188.7 78.2 L180.3 78.2 Z"/>
  <path class="ring-mark" d="M171.5 44.0 L175.7 51.6 L167.3 51.6 Z"/>
  <path class="ring-mark" d="M190.2 75.5 L194.4 83.1 L186.0 83.1 Z"/>
  <path class="ring-mark" d="M211.8 60.4 L216.0 68.0 L207.6 68.0 Z"/>
  <path class="ring-mark" d="M242.2 49.6 L246.4 57.2 L238.0 57.2 Z"/>
  <path class="ring-mark" d="M260.1 80.2 L264.3 87.8 L255.9 87.8 Z"/>
  <text class="fig-text" x="284" y="103" text-anchor="end">flat cut at 1.6</text>
  <text class="fig-note" x="74.5" y="178" text-anchor="middle">seen from above</text>
  <text class="fig-note" x="224.5" y="178" text-anchor="middle">seen from the side</text>
</svg>
```

```html figure=xornet
<svg viewBox="0 0 300 210" role="img" aria-label="A network drawn left to right. Two input nodes, x1 and x2, each joined to two hidden nodes, h1 and h2, which are highlighted; every input weight is 1. h1 is an OR gate with bias -0.5, h2 an AND gate with bias -1.5. Both join the output node y-hat, with weight 1 from h1 and -1 from h2; the output's bias is -0.5. An arrow under the network points forward.">
  <style>.xornet-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .xornet-hid { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .xornet-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; }</style>
  <defs><marker id="xornet-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="xornet-wire" d="M57.5 56.0 L136.5 56.0 M55.4 63.3 L138.6 116.7 M55.4 116.7 L138.6 63.3 M57.5 124.0 L136.5 124.0 M162.9 60.1 L243.1 85.9 M162.9 119.9 L243.1 94.1"/>
  <circle class="xornet-node" cx="44" cy="56" r="12"/>
  <circle class="xornet-node" cx="44" cy="124" r="12"/>
  <circle class="xornet-hid" cx="150" cy="56" r="12"/>
  <circle class="xornet-hid" cx="150" cy="124" r="12"/>
  <circle class="xornet-node" cx="256" cy="90" r="12"/>
  <text class="fig-note" x="42" y="60" text-anchor="middle">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="42" y="128" text-anchor="middle">x<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="148" y="60" text-anchor="middle">h<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="148" y="128" text-anchor="middle">h<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="256" y="94" text-anchor="middle">ŷ</text>
  <text class="fig-text" x="150" y="34" text-anchor="middle">OR, b = −0.5</text>
  <text class="fig-text" x="150" y="154" text-anchor="middle">AND, b = −1.5</text>
  <text class="fig-note" x="256" y="70" text-anchor="middle">b = −0.5</text>
  <text class="fig-note" x="203" y="66" text-anchor="middle">1</text>
  <text class="fig-note" x="203" y="122" text-anchor="middle">−1</text>
  <text class="fig-note" x="97" y="174" text-anchor="middle">input weights all 1</text>
  <path class="fig-line" d="M44 186 H256" marker-end="url(#xornet-arrow)"/>
  <text class="fig-note" x="150" y="202" text-anchor="middle">forward</text>
</svg>
```

```html figure=xorspaces
<svg viewBox="0 0 300 178" role="img" aria-label="Two panels joined by an arrow. Left, the input space: squares at (0, 0) and (1, 1), triangles at (0, 1) and (1, 0); no line splits them. Right, the hidden space with axes h1 and h2: the square from (0, 0) stays at (0, 0), both triangles land together at (1, 0), and the square from (1, 1) lands at (1, 1). A diagonal output line, h1 minus h2 equals 0.5, puts the triangles on one side and both squares on the other.">
  <style>.xorspaces-mark { fill: var(--muted); } .xorspaces-cut { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="xorspaces-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="70.5" y="18" text-anchor="middle">input: x<tspan dy="3">1</tspan><tspan dy="-3">, x</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="230.5" y="18" text-anchor="middle">hidden: h<tspan dy="3">1</tspan><tspan dy="-3">, h</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <rect class="fig-box" x="8.5" y="28.5" width="124" height="124" rx="4"/>
  <rect class="fig-box" x="168.5" y="28.5" width="124" height="124" rx="4"/>
  <path class="fig-line" d="M136 90.5 H164" marker-end="url(#xorspaces-arrow)"/>
  <rect class="xorspaces-mark" x="33.1" y="113.1" width="6.8" height="6.8"/>
  <path class="xorspaces-mark" d="M36.5 40.3 L40.7 47.9 L32.3 47.9 Z"/>
  <path class="xorspaces-mark" d="M108.5 112.3 L112.7 119.9 L104.3 119.9 Z"/>
  <rect class="xorspaces-mark" x="105.1" y="41.1" width="6.8" height="6.8"/>
  <text class="fig-note" x="36.5" y="134" text-anchor="middle">0,0</text>
  <text class="fig-note" x="108.5" y="134" text-anchor="middle">1,0</text>
  <text class="fig-note" x="46" y="48">0,1</text>
  <text class="fig-note" x="99" y="48" text-anchor="end">1,1</text>
  <path class="xorspaces-cut" d="M197.9 151.1 L291.0 58.0"/>
  <rect class="xorspaces-mark" x="193.1" y="113.1" width="6.8" height="6.8"/>
  <path class="xorspaces-mark" d="M262.5 112.3 L266.7 119.9 L258.3 119.9 Z"/>
  <path class="xorspaces-mark" d="M274.5 112.3 L278.7 119.9 L270.3 119.9 Z"/>
  <rect class="xorspaces-mark" x="265.1" y="41.1" width="6.8" height="6.8"/>
  <text class="fig-note" x="200" y="100" text-anchor="middle">from 0,0</text>
  <text class="fig-note" x="288" y="134" text-anchor="end">from 0,1</text>
  <text class="fig-note" x="288" y="148" text-anchor="end">and 1,0</text>
  <text class="fig-note" x="258" y="48" text-anchor="end">from 1,1</text>
  <text class="fig-text" x="274" y="66" text-anchor="end">output line</text>
  <text class="fig-note" x="70.5" y="170" text-anchor="middle">no line splits</text>
  <text class="fig-note" x="230.5" y="170" text-anchor="middle">one line splits</text>
</svg>
```

```html figure=band
<svg viewBox="0 0 300 186" role="img" aria-label="Two panels. Left, the XOR network's answers over the input square: a shaded band between the parallel lines x1 + x2 = 0.5 and x1 + x2 = 1.5 is labelled y-hat = 1 and holds the triangles at (0, 1) and (1, 0); the two corners outside it, the squares at (0, 0) and (1, 1), are labelled y-hat = 0. Right, two interleaved crescents, triangles above and squares below, with a wavy curve running between them.">
  <style>.band-mark { fill: var(--muted); } .band-fill { fill: var(--accent); fill-opacity: 0.14; } .band-cut { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="70.5" y="18" text-anchor="middle">XOR network</text>
  <text class="fig-text" x="230.5" y="18" text-anchor="middle">two moons</text>
  <rect class="fig-box" x="8.5" y="28.5" width="124" height="124" rx="4"/>
  <rect class="fig-box" x="168.5" y="28.5" width="124" height="124" rx="4"/>
  <path class="band-fill" d="M8.5 28.5 L8.5 75.5 L85.5 152.5 L132.5 152.5 L132.5 133.5 L27.5 28.5 Z"/>
  <path class="band-cut" d="M8.5 75.5 L85.5 152.5 M27.5 28.5 L132.5 133.5"/>
  <rect class="band-mark" x="27.1" y="127.1" width="6.8" height="6.8"/>
  <path class="band-mark" d="M30.5 60.3 L34.7 67.9 L26.3 67.9 Z"/>
  <path class="band-mark" d="M96.5 126.3 L100.7 133.9 L92.3 133.9 Z"/>
  <rect class="band-mark" x="93.1" y="61.1" width="6.8" height="6.8"/>
  <text class="fig-text" x="63.5" y="101" text-anchor="middle">ŷ = 1</text>
  <text class="fig-note" x="12" y="148">ŷ = 0</text>
  <text class="fig-note" x="126" y="44" text-anchor="end">ŷ = 0</text>
  <path class="band-cut" d="M175.2 104.9 L178.0 106.7 L180.9 107.5 L183.7 107.1 L186.6 105.5 L189.5 102.9 L192.3 99.4 L195.2 95.3 L198.0 90.9 L200.9 86.5 L203.7 82.3 L206.6 78.7 L209.5 75.9 L212.3 74.1 L215.2 73.5 L218.0 74.0 L220.9 75.7 L223.7 78.4 L226.6 81.9 L229.4 86.1 L232.3 90.5 L235.2 94.9 L238.0 99.1 L240.9 102.6 L243.7 105.3 L246.6 107.0 L249.4 107.5 L252.3 106.9 L255.1 105.1 L258.0 102.3 L260.9 98.7 L263.7 94.5 L266.6 90.1 L269.4 85.7 L272.3 81.6 L275.1 78.1 L278.0 75.5 L280.9 73.9 L283.7 73.5 L286.6 74.3 L289.4 76.1"/>
  <path class="band-mark" d="M248.0 89.3 L252.2 96.9 L243.8 96.9 Z"/>
  <path class="band-mark" d="M246.0 80.8 L250.2 88.4 L241.8 88.4 Z"/>
  <path class="band-mark" d="M238.5 71.7 L242.7 79.3 L234.3 79.3 Z"/>
  <path class="band-mark" d="M231.9 64.6 L236.1 72.2 L227.7 72.2 Z"/>
  <path class="band-mark" d="M221.1 60.0 L225.3 67.6 L216.9 67.6 Z"/>
  <path class="band-mark" d="M210.6 62.7 L214.8 70.3 L206.4 70.3 Z"/>
  <path class="band-mark" d="M199.2 66.1 L203.4 73.7 L195.0 73.7 Z"/>
  <path class="band-mark" d="M192.0 69.5 L196.2 77.1 L187.8 77.1 Z"/>
  <path class="band-mark" d="M184.6 78.3 L188.8 85.9 L180.4 85.9 Z"/>
  <path class="band-mark" d="M183.0 90.8 L187.2 98.4 L178.8 98.4 Z"/>
  <rect class="band-mark" x="211.9" y="83.6" width="6.8" height="6.8"/>
  <rect class="band-mark" x="214.0" y="92.9" width="6.8" height="6.8"/>
  <rect class="band-mark" x="223.5" y="102.7" width="6.8" height="6.8"/>
  <rect class="band-mark" x="230.9" y="110.1" width="6.8" height="6.8"/>
  <rect class="band-mark" x="240.7" y="111.4" width="6.8" height="6.8"/>
  <rect class="band-mark" x="252.1" y="111.9" width="6.8" height="6.8"/>
  <rect class="band-mark" x="262.6" y="109.0" width="6.8" height="6.8"/>
  <rect class="band-mark" x="270.7" y="101.2" width="6.8" height="6.8"/>
  <rect class="band-mark" x="276.0" y="92.6" width="6.8" height="6.8"/>
  <rect class="band-mark" x="278.2" y="84.9" width="6.8" height="6.8"/>
  <text class="fig-note" x="70.5" y="170" text-anchor="middle">two straight cuts</text>
  <text class="fig-note" x="230.5" y="170" text-anchor="middle">one smooth curve</text>
</svg>
```

```html figure=nobend
<svg viewBox="0 0 300 184" role="img" aria-label="The hidden space of the XOR network with the step removed, with axes h1 across and h2 up. A dashed diagonal line runs from bottom left to top right. On it, in order: the square from (0, 0) at (-0.5, -1.5), both triangles from (0, 1) and (1, 0) at (0.5, -0.5), and the square from (1, 1) at (1.5, 0.5). The triangles sit between the two squares. A short straight cut crosses the diagonal once, between the triangles and the upper square, so the lower square ends up on the triangles' side.">
  <style>.nobend-mark { fill: var(--muted); } .nobend-diag { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; } .nobend-axis { fill: none; stroke: var(--line); } .nobend-cut { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">without the step</text>
  <rect class="fig-box" x="8.5" y="24.5" width="283" height="148" rx="4"/>
  <path class="nobend-axis" d="M14 76.5 H286 M60.5 30 V130"/>
  <text class="fig-note" x="284" y="71" text-anchor="end">h<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="66" y="40">h<tspan dy="3">2</tspan></text>
  <path class="nobend-diag" d="M16.5 164.5 L148.5 32.5"/>
  <path class="nobend-cut" d="M86.5 58.5 L118.5 90.5"/>
  <rect class="nobend-mark" x="35.1" y="139.1" width="6.8" height="6.8"/>
  <path class="nobend-mark" d="M76.5 94.3 L80.7 101.9 L72.3 101.9 Z"/>
  <path class="nobend-mark" d="M88.5 94.3 L92.7 101.9 L84.3 101.9 Z"/>
  <rect class="nobend-mark" x="123.1" y="51.1" width="6.8" height="6.8"/>
  <text class="fig-note" x="48" y="146">from 0,0</text>
  <text class="fig-note" x="98" y="102">from 0,1 and 1,0</text>
  <text class="fig-note" x="138" y="58">from 1,1</text>
  <text class="fig-text" x="176" y="136">a straight cut</text>
  <text class="fig-text" x="176" y="150">crosses it once</text>
</svg>
```
