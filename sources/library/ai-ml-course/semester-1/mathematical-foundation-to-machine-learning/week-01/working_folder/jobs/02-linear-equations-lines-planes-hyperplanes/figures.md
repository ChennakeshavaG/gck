## Figures

```html figure=powers
<svg viewBox="0 0 300 244" role="img" aria-label="Five equations, with the power of each unknown term written under it. ax + by = c: powers 1 and 1, linear. y squared = 4ax: powers 2 and 1, not linear. x squared = 4ay: powers 2 and 1, not linear. ax + by + cxy = d: powers 1, 1 and 2, since x times y has power 1 + 1, not linear. ax + by + cz = d: powers 1, 1 and 1, linear.">
  <style>.powers-bad { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="8" y="18">power of each unknown term</text>
  <path class="fig-line" d="M8 26 H292"/>
  <text class="fig-text" x="8" y="46">ax + by = c</text>
  <text class="fig-note" x="17.9" y="63" text-anchor="middle">1</text>
  <text class="fig-note" x="50.9" y="63" text-anchor="middle">1</text>
  <text class="fig-text" x="292" y="46" text-anchor="end">linear</text>
  <path class="fig-line" d="M8 71 H292"/>
  <rect class="powers-bad" x="5" y="76" width="19.2" height="34" rx="3" pointer-events="none"/>
  <text class="fig-text" x="8" y="88">y<tspan dy="-4">2</tspan><tspan dy="4"> = 4ax</tspan></text>
  <text class="fig-text" x="14.6" y="105" text-anchor="middle">2</text>
  <text class="fig-note" x="57.5" y="105" text-anchor="middle">1</text>
  <text class="fig-note" x="292" y="88" text-anchor="end">not linear</text>
  <text class="fig-note" x="292" y="105" text-anchor="end">power 2</text>
  <path class="fig-line" d="M8 113 H292"/>
  <rect class="powers-bad" x="5" y="118" width="19.2" height="34" rx="3" pointer-events="none"/>
  <text class="fig-text" x="8" y="130">x<tspan dy="-4">2</tspan><tspan dy="4"> = 4ay</tspan></text>
  <text class="fig-text" x="14.6" y="147" text-anchor="middle">2</text>
  <text class="fig-note" x="57.5" y="147" text-anchor="middle">1</text>
  <text class="fig-note" x="292" y="130" text-anchor="end">not linear</text>
  <text class="fig-note" x="292" y="147" text-anchor="end">power 2</text>
  <path class="fig-line" d="M8 155 H292"/>
  <rect class="powers-bad" x="77.6" y="160" width="19.2" height="34" rx="3" pointer-events="none"/>
  <text class="fig-text" x="8" y="172">ax + by + cxy = d</text>
  <text class="fig-note" x="17.9" y="189" text-anchor="middle">1</text>
  <text class="fig-note" x="50.9" y="189" text-anchor="middle">1</text>
  <text class="fig-text" x="87.2" y="189" text-anchor="middle">2</text>
  <text class="fig-note" x="292" y="172" text-anchor="end">not linear</text>
  <text class="fig-note" x="292" y="189" text-anchor="end">x times y</text>
  <path class="fig-line" d="M8 197 H292"/>
  <text class="fig-text" x="8" y="214">ax + by + cz = d</text>
  <text class="fig-note" x="17.9" y="231" text-anchor="middle">1</text>
  <text class="fig-note" x="50.9" y="231" text-anchor="middle">1</text>
  <text class="fig-note" x="83.9" y="231" text-anchor="middle">1</text>
  <text class="fig-text" x="292" y="214" text-anchor="end">linear</text>
</svg>
```

```html figure=line
<svg viewBox="0 0 300 136" role="img" aria-label="The line x + 2y = 4 on x and y axes. The points (0, 2), (2, 1) and (4, 0) lie on it, and for each x + 2y comes to 4. The point (4, 2) lies off it, and there x + 2y is 8.">
  <style>.line-l { fill: none; stroke: var(--accent); stroke-width: 1.5; } .line-on { fill: var(--accent); } .line-off { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M24 90 H164 M44 20 V110"/>
  <path class="fig-line" d="M84 90 v3 M124 90 v3 M44 70 h-3 M44 50 h-3"/>
  <text class="fig-note" x="84" y="104" text-anchor="middle">2</text>
  <text class="fig-note" x="124" y="104" text-anchor="middle">4</text>
  <text class="fig-note" x="38" y="74" text-anchor="end">1</text>
  <text class="fig-note" x="38" y="54" text-anchor="end">2</text>
  <text class="fig-note" x="164" y="84" text-anchor="end">x</text>
  <text class="fig-note" x="38" y="26" text-anchor="end">y</text>
  <path class="line-l" d="M24 40 L164 110"/>
  <text class="fig-text" x="56" y="36">x + 2y = 4</text>
  <circle class="line-on" cx="44" cy="50" r="3.5"/>
  <circle class="line-on" cx="84" cy="70" r="3.5"/>
  <circle class="line-on" cx="124" cy="90" r="3.5"/>
  <circle class="line-off" cx="124" cy="50" r="3.5"/>
  <text class="fig-note" x="131" y="54">(4, 2)</text>
  <text class="fig-note" x="180" y="28">x + 2y at:</text>
  <text class="fig-text" x="180" y="48">(0, 2): 0 + 4 = 4</text>
  <text class="fig-text" x="180" y="66">(2, 1): 2 + 2 = 4</text>
  <text class="fig-text" x="180" y="84">(4, 0): 4 + 0 = 4</text>
  <text class="fig-note" x="180" y="108">(4, 2): 4 + 4 = 8</text>
</svg>
```

```html figure=room
<svg viewBox="0 0 300 220" role="img" aria-label="The corner of a room, with the x, y and z directions along the edges where floor and walls meet. The floor is the plane z = 0, the back wall the plane x = 0 and the side wall the plane y = 0.">
  <style>.room-wall { fill: var(--muted); fill-opacity: 0.12; stroke: var(--accent); } .room-ax { fill: none; stroke: var(--muted); stroke-width: 1.5; }</style>
  <path class="room-wall" d="M140 140 L60 190 L189.6 211.6 L269.6 161.6 z"/>
  <path class="room-wall" d="M140 140 L269.6 161.6 L269.6 46.4 L140 24.8 z"/>
  <path class="room-wall" d="M140 140 L60 190 L60 74.8 L140 24.8 z"/>
  <path class="room-ax" d="M140 140 L60 190 M140 140 L269.6 161.6 M140 140 L140 24.8"/>
  <text class="fig-note" x="54" y="194" text-anchor="end">x</text>
  <text class="fig-note" x="275.6" y="165.6">y</text>
  <text class="fig-note" x="140" y="18.8" text-anchor="middle">z</text>
  <text class="fig-note" x="165" y="172" text-anchor="middle">floor</text>
  <text class="fig-text" x="165" y="186" text-anchor="middle">z = 0</text>
  <text class="fig-note" x="205" y="88" text-anchor="middle">back wall</text>
  <text class="fig-text" x="205" y="102" text-anchor="middle">x = 0</text>
  <text class="fig-note" x="100" y="104" text-anchor="middle">side wall</text>
  <text class="fig-text" x="100" y="118" text-anchor="middle">y = 0</text>
</svg>
```

```html figure=tilt
<svg viewBox="0 0 300 220" role="img" aria-label="The plane x + 2y + 2z = 4 drawn as a triangle between the axes. It meets the x axis at (4, 0, 0), the y axis at (0, 2, 0) and the z axis at (0, 0, 2).">
  <style>.tilt-face { fill: var(--muted); fill-opacity: 0.2; stroke: var(--accent); stroke-width: 1.5; } .tilt-ax { fill: none; stroke: var(--muted); } .tilt-pt { fill: var(--accent); }</style>
  <path class="tilt-ax" d="M140 140 L60 190 M140 140 L269.6 161.6 M140 140 L140 24.8"/>
  <text class="fig-note" x="54" y="194" text-anchor="end">x</text>
  <text class="fig-note" x="275.6" y="165.6">y</text>
  <text class="fig-note" x="140" y="18.8" text-anchor="middle">z</text>
  <path class="tilt-face" d="M76 180 L212 152 L140 68 z"/>
  <circle class="tilt-pt" cx="76" cy="180" r="3.5"/>
  <circle class="tilt-pt" cx="212" cy="152" r="3.5"/>
  <circle class="tilt-pt" cx="140" cy="68" r="3.5"/>
  <text class="fig-note" x="68" y="184" text-anchor="end">(4, 0, 0)</text>
  <text class="fig-note" x="212" y="170" text-anchor="middle">(0, 2, 0)</text>
  <text class="fig-note" x="148" y="66">(0, 0, 2)</text>
  <text class="fig-text" x="292" y="20" text-anchor="end">x + 2y + 2z = 4</text>
</svg>
```

```html figure=edge
<svg viewBox="0 0 300 166" role="img" aria-label="One flat plane turned in three steps. Seen at an angle it is a wide four-sided shape; turned further it is narrow; seen edge on it looks like a single straight line.">
  <style>.edge-face { fill: var(--muted); fill-opacity: 0.2; stroke: var(--muted); stroke-width: 1.5; } .edge-on { fill: none; stroke: var(--accent); stroke-width: 3; }</style>
  <path class="edge-face" d="M19 42.4 L91 13.6 L91 109.6 L19 138.4 z"/>
  <text class="fig-note" x="55" y="156" text-anchor="middle">at an angle</text>
  <path class="edge-face" d="M137 33.2 L163 22.8 L163 118.8 L137 129.2 z"/>
  <text class="fig-note" x="150" y="156" text-anchor="middle">turned</text>
  <path class="edge-on" d="M245 28 V124"/>
  <text class="fig-text" x="245" y="156" text-anchor="middle">edge on</text>
</svg>
```

```html figure=kinds
<svg viewBox="0 0 300 204" role="img" aria-label="Three rows. Two unknowns: ax + by = c is a line in R2. Three unknowns: ax + by + cz = d is a plane in R3. Four or more unknowns: ax + by + cz + dw = e is a hyperplane in R4, which has no picture.">
  <style>.kinds-shape { fill: var(--muted); fill-opacity: 0.2; stroke: var(--accent); stroke-width: 1.5; } .kinds-ax { fill: none; stroke: var(--muted); } .kinds-none { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; }</style>
  <text class="fig-text" x="8" y="26">2 unknowns: a line</text>
  <text class="fig-note" x="8" y="44">ax + by = c</text>
  <text class="fig-note" x="8" y="62">lives in R<tspan dy="-4">2</tspan><tspan dy="4"></tspan></text>
  <path class="kinds-ax" d="M222 58 H288 M228 64 V14"/>
  <path class="kinds-shape" d="M222 22 L288 54"/>
  <path class="fig-line" d="M8 72 H292"/>
  <text class="fig-text" x="8" y="92">3 unknowns: a plane</text>
  <text class="fig-note" x="8" y="110">ax + by + cz = d</text>
  <text class="fig-note" x="8" y="128">lives in R<tspan dy="-4">3</tspan><tspan dy="4"></tspan></text>
  <path class="kinds-shape" d="M222 96 L262 82 L288 112 L248 126 z"/>
  <path class="fig-line" d="M8 138 H292"/>
  <text class="fig-text" x="8" y="158">4 or more: a hyperplane</text>
  <text class="fig-note" x="8" y="176">ax + by + cz + dw = e</text>
  <text class="fig-note" x="8" y="194">lives in R<tspan dy="-4">4</tspan><tspan dy="4"></tspan></text>
  <rect class="kinds-none" x="220" y="148" width="70" height="46" rx="4"/>
  <text class="fig-note" x="255" y="175" text-anchor="middle">no picture</text>
</svg>
```

```html figure=split
<svg viewBox="0 0 300 186" role="img" aria-label="Six triangles at the lower left and six squares at the upper right, plotted against two features x1 and x2. The line x1 + x2 - 7 = 0 runs between them. On the triangles' side x1 + x2 - 7 is below 0; on the squares' side it is above 0. The square at (6, 4) is marked with its value 3, the triangle at (1, 1) with its value -5.">
  <style>.split-l { fill: none; stroke: var(--accent); stroke-width: 1.5; } .split-tri { fill: none; stroke: var(--fg); stroke-width: 1.2; } .split-sq { fill: var(--fg); }</style>
  <path class="fig-line" d="M24 162 H284 M24 162 V30"/>
  <text class="fig-note" x="284" y="178" text-anchor="end">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="18" y="38" text-anchor="end">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <path class="split-l" d="M50 30 L206 162"/>
  <path class="split-tri" d="M50 135 L55 144 L45 144 z"/>
  <path class="split-tri" d="M50 95.4 L55 104.4 L45 104.4 z"/>
  <path class="split-tri" d="M89 146 L94 155 L84 155 z"/>
  <path class="split-tri" d="M115 124 L120 133 L110 133 z"/>
  <path class="split-tri" d="M44.8 47 L49.8 56 L39.8 56 z"/>
  <path class="split-tri" d="M76 108.6 L81 117.6 L71 117.6 z"/>
  <rect class="split-sq" x="176" y="70" width="8" height="8"/>
  <rect class="split-sq" x="202" y="114" width="8" height="8"/>
  <rect class="split-sq" x="228" y="48" width="8" height="8"/>
  <rect class="split-sq" x="254" y="136" width="8" height="8"/>
  <rect class="split-sq" x="150" y="48" width="8" height="8"/>
  <rect class="split-sq" x="163" y="81" width="8" height="8"/>
  <text class="fig-text" x="58" y="26">x<tspan dy="3">1</tspan><tspan dy="-3"> + x</tspan><tspan dy="3">2</tspan><tspan dy="-3"> − 7 = 0</tspan></text>
  <text class="fig-text" x="98.2" y="103.2" text-anchor="middle">&lt; 0</text>
  <text class="fig-text" x="131.8" y="74.8" text-anchor="middle">&gt; 0</text>
  <text class="fig-text" x="188" y="78">3</text>
  <text class="fig-text" x="58" y="144">−5</text>
</svg>
```

```html figure=layer
<svg viewBox="0 0 300 196" role="img" aria-label="An input x feeds three neurons of one layer. Beside each neuron is its equation: y-hat 1 = W1 x + b1, y-hat 2 = W2 x + b2, y-hat 3 = W3 x + b3.">
  <style>.layer-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .layer-n { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="layer-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="124" y="16" text-anchor="middle">one layer</text>
  <path class="fig-line" d="M48.4 97.5 L111.6 54.5" marker-end="url(#layer-arrow)"/>
  <path class="fig-line" d="M51 106 L109 106" marker-end="url(#layer-arrow)"/>
  <path class="fig-line" d="M48.4 114.5 L111.6 157.5" marker-end="url(#layer-arrow)"/>
  <circle class="layer-node" cx="36" cy="106" r="14"/>
  <text class="fig-text" x="36" y="110" text-anchor="middle">x</text>
  <text class="fig-note" x="36" y="140" text-anchor="middle">input</text>
  <circle class="layer-n" cx="124" cy="46" r="14"/>
  <text class="fig-note" x="124" y="50" text-anchor="middle">1</text>
  <text class="fig-text" x="150" y="50">ŷ<tspan dy="3">1</tspan><tspan dy="-3"> = W</tspan><tspan dy="3">1</tspan><tspan dy="-3">x + b</tspan><tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="layer-n" cx="124" cy="106" r="14"/>
  <text class="fig-note" x="124" y="110" text-anchor="middle">2</text>
  <text class="fig-text" x="150" y="110">ŷ<tspan dy="3">2</tspan><tspan dy="-3"> = W</tspan><tspan dy="3">2</tspan><tspan dy="-3">x + b</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="layer-n" cx="124" cy="166" r="14"/>
  <text class="fig-note" x="124" y="170" text-anchor="middle">3</text>
  <text class="fig-text" x="150" y="170">ŷ<tspan dy="3">3</tspan><tspan dy="-3"> = W</tspan><tspan dy="3">3</tspan><tspan dy="-3">x + b</tspan><tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
</svg>
```

```html figure=match
<svg viewBox="0 0 300 214" role="img" aria-label="Three steps. Step 1: y-hat 1 = W1 x + b1. Step 2: subtract y-hat 1 from both sides to get W1 x - y-hat 1 + b1 = 0. Step 3: match it term by term with ax + by + c = 0, which gives a = W1, b = -1 and c = b1.">
  <style>.match-new { fill: none; stroke: var(--accent); stroke-width: 1.5; } .match-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="18">1  one neuron</text>
  <text class="fig-text" x="150" y="42" text-anchor="middle">ŷ<tspan dy="3">1</tspan><tspan dy="-3"> = W</tspan><tspan dy="3">1</tspan><tspan dy="-3">x + b</tspan><tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <path class="fig-line" d="M8 56 H292"/>
  <text class="fig-note" x="8" y="76">2  subtract ŷ<tspan dy="3">1</tspan><tspan dy="-3"> from both sides</tspan></text>
  <rect class="match-new" x="117.3" y="88" width="32.4" height="18" rx="3" pointer-events="none"/>
  <text class="fig-text" x="93.9" y="100">W<tspan dy="3">1</tspan><tspan dy="-3">x − ŷ</tspan><tspan dy="3">1</tspan><tspan dy="-3"> + b</tspan><tspan dy="3">1</tspan><tspan dy="-3"> = 0</tspan></text>
  <path class="fig-line" d="M8 116 H292"/>
  <text class="fig-note" x="8" y="136">3  match with ax + by + c = 0</text>
  <text class="fig-text" x="60" y="160" text-anchor="middle">W<tspan dy="3">1</tspan><tspan dy="-3">x</tspan></text>
  <text class="fig-text" x="150" y="160" text-anchor="middle">(−1)ŷ<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="240" y="160" text-anchor="middle">b<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="105" y="160" text-anchor="middle">+</text>
  <text class="fig-note" x="195" y="160" text-anchor="middle">+</text>
  <text class="fig-note" x="292" y="160" text-anchor="end">= 0</text>
  <text class="fig-note" x="60" y="180" text-anchor="middle">ax</text>
  <text class="fig-note" x="150" y="180" text-anchor="middle">by</text>
  <text class="fig-note" x="240" y="180" text-anchor="middle">c</text>
  <text class="fig-note" x="105" y="180" text-anchor="middle">+</text>
  <text class="fig-note" x="195" y="180" text-anchor="middle">+</text>
  <text class="fig-note" x="292" y="180" text-anchor="end">= 0</text>
  <rect class="match-box" x="30" y="188" width="60" height="20" rx="4" pointer-events="none"/>
  <text class="fig-text" x="60" y="202" text-anchor="middle">a = W<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <rect class="match-box" x="120" y="188" width="60" height="20" rx="4" pointer-events="none"/>
  <text class="fig-text" x="150" y="202" text-anchor="middle">b = −1</text>
  <rect class="match-box" x="210" y="188" width="60" height="20" rx="4" pointer-events="none"/>
  <text class="fig-text" x="240" y="202" text-anchor="middle">c = b<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
</svg>
```
