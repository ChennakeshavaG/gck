## Figures

```html figure=parts
<svg viewBox="0 0 300 236" role="img" aria-label="Four boxes from top to bottom joined by arrows. Data: rows whose target y is a number. Model: one neuron with no bend, highlighted. Objective: half the squared error. Learning: gradient descent. The model passes its prediction y-hat to the objective, the objective passes the loss to the learning algorithm, and an arrow runs from the learning algorithm back up to the model with new values of w and b.">
  <style>.parts-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="parts-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="parts-data" x="92.5" y="8.5" width="160" height="40" rx="4"/>
  <text class="fig-text" x="172.5" y="25" text-anchor="middle">data</text>
  <text class="fig-note" x="172.5" y="40" text-anchor="middle">rows with a number y</text>
  <rect class="parts-hi" id="parts-model" x="92.5" y="68.5" width="160" height="40" rx="4"/>
  <text class="fig-text" x="172.5" y="85" text-anchor="middle">model</text>
  <text class="fig-text" x="172.5" y="100" text-anchor="middle">one neuron, no bend</text>
  <rect class="fig-box" id="parts-obj" x="92.5" y="128.5" width="160" height="40" rx="4"/>
  <text class="fig-text" x="172.5" y="145" text-anchor="middle">objective</text>
  <text class="fig-note" x="172.5" y="160" text-anchor="middle">half squared error</text>
  <rect class="fig-box" id="parts-learn" x="92.5" y="188.5" width="160" height="40" rx="4"/>
  <text class="fig-text" x="172.5" y="205" text-anchor="middle">learning</text>
  <text class="fig-note" x="172.5" y="220" text-anchor="middle">gradient descent</text>
  <path class="fig-line" d="M172.5 48.5 V68.5" marker-end="url(#parts-arrow)" data-to="parts-model"/>
  <path class="fig-line" d="M172.5 108.5 V128.5" marker-end="url(#parts-arrow)" data-to="parts-obj"/>
  <path class="fig-line" d="M172.5 168.5 V188.5" marker-end="url(#parts-arrow)" data-to="parts-learn"/>
  <text class="fig-note" x="180" y="122">ŷ</text>
  <text class="fig-note" x="180" y="182">loss</text>
  <path class="fig-line" d="M92.5 208.5 H72.5 V88.5 H92.5" marker-end="url(#parts-arrow)" data-to="parts-model"/>
  <text class="fig-note" x="66" y="152" text-anchor="end">new w, b</text>
</svg>
```

```html figure=neuron
<svg viewBox="0 0 300 244" role="img" aria-label="One neuron drawn left to right. A column of input nodes: 1, x1, x2, dots, xd. Each input is joined to the neuron by a connection carrying its weight: w0, which is the bias b, then w1, w2 and wd. The neuron, highlighted, is a circle split in two: a sum sign on the left, f on the right, with f(z) = z written under it. Its output is y-hat. An arrow under the drawing points forward.">
  <style>.neuron-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .neuron-n { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .neuron-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .neuron-sig { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-linejoin: round; } .neuron-dot { fill: var(--muted); }</style>
  <defs><marker id="neuron-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="neuron-wire" d="M55.5 34.1 L173.1 96.8 M56.6 75.1 L170.7 102.9 M57.0 115.4 L170.0 110.2 M55.5 183.9 L173.1 121.2 M222 109 L248 109"/>
  <circle class="neuron-node" cx="44" cy="28" r="13"/>
  <circle class="neuron-node" cx="44" cy="72" r="13"/>
  <circle class="neuron-node" cx="44" cy="116" r="13"/>
  <circle class="neuron-node" cx="44" cy="190" r="13"/>
  <text class="fig-note" x="44" y="32" text-anchor="middle">1</text>
  <text class="fig-note" x="42" y="76" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="42" y="120" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="42" y="194" text-anchor="middle">x<tspan dy="3">d</tspan><tspan dy="-3"></tspan></text>
  <circle class="neuron-dot" cx="44" cy="146" r="1.5"/>
  <circle class="neuron-dot" cx="44" cy="153" r="1.5"/>
  <circle class="neuron-dot" cx="44" cy="160" r="1.5"/>
  <circle class="neuron-n" cx="196" cy="109" r="26"/>
  <path class="neuron-wire" d="M196 83 V135"/>
  <path class="neuron-sig" d="M188 102 H178 L184 109 L178 116 H188"/>
  <text class="fig-text" x="208" y="113" text-anchor="middle">f</text>
  <text class="fig-text" x="116" y="48" text-anchor="middle">w<tspan dy="3">0</tspan><tspan dy="-3"> = b</tspan></text>
  <text class="fig-text" x="112" y="80" text-anchor="middle">w<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="112" y="104" text-anchor="middle">w<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="124" y="168" text-anchor="middle">w<tspan dy="3">d</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="196" y="153" text-anchor="middle">f(z) = z</text>
  <text class="fig-text" x="254" y="113">ŷ</text>
  <path class="fig-line" d="M44 220 H254" marker-end="url(#neuron-arrow)"/>
  <text class="fig-note" x="149" y="238" text-anchor="middle">forward</text>
</svg>
```

```html figure=identity
<svg viewBox="0 0 300 156" role="img" aria-label="Two panels side by side on the same scale. Left: the identity function f(z) = z, a straight line through the origin with slope 1, so the output equals the input. Right: its slope, f prime of z, a flat line at height 1 for every z.">
  <style>.identity-ax { fill: none; stroke: var(--muted); stroke-width: 1; } .identity-hi { fill: none; stroke: var(--accent); stroke-width: 2.5; }</style>
  <rect class="fig-box" x="8.5" y="28.5" width="136" height="112" rx="4"/>
  <text class="fig-text" x="76" y="18" text-anchor="middle">f(z) = z</text>
  <path class="identity-ax" d="M16 84.5 H136 M76.5 36 V132"/>
  <text class="fig-note" x="134" y="100" text-anchor="end">z</text>
  <rect class="fig-box" x="156.5" y="28.5" width="136" height="112" rx="4"/>
  <text class="fig-text" x="224" y="18" text-anchor="middle">slope: f'(z) = 1</text>
  <path class="identity-ax" d="M164 84.5 H284 M224.5 36 V132"/>
  <text class="fig-note" x="282" y="100" text-anchor="end">z</text>
  <path class="identity-hi" d="M28 132.5 L124 36.5"/>
  <text class="fig-note" x="84" y="124">slope 1</text>
  <path class="identity-hi" d="M164 64.5 H284"/>
  <text class="fig-note" x="166" y="56">1</text>
  <text class="fig-note" x="224" y="122" text-anchor="middle">1 for every z</text>
</svg>
```

```html figure=index
<svg viewBox="0 0 300 200" role="img" aria-label="A table of four examples, numbered 1 to 4 down the side, and three columns: feature x1, feature x2 and the target y. The subscript of x names the column, the feature; the bracketed superscript names the row, the example. The cell in row 3, column x2 is highlighted and holds 40: x sub 2, superscript 3, equals 40.">
  <style>.index-grid { fill: none; stroke: var(--line); stroke-width: 1; } .index-hi { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .index-br { fill: none; stroke: var(--muted); stroke-width: 1; }</style>
  <rect class="index-hi" x="188.5" y="112.5" width="52" height="24"/>
  <path class="index-grid" d="M96 40.5 H292 M96 64.5 H292 M96 88.5 H292 M96 112.5 H292 M96 136.5 H292 M96 160.5 H292 M96.5 40 V160 M136.5 40 V160 M188.5 40 V160 M240.5 40 V160 M292.5 40 V160"/>
  <text class="fig-note" x="188" y="16" text-anchor="middle">subscript: the feature</text>
  <path class="index-br" d="M140 32.5 V27.5 H236 V32.5"/>
  <text class="fig-note" x="8" y="94">superscript</text>
  <text class="fig-note" x="8" y="108">(i): the</text>
  <text class="fig-note" x="8" y="122">example</text>
  <path class="index-br" d="M92 68 H87.5 V156 H92"/>
  <text class="fig-text" x="162.0" y="57" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="214.0" y="57" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="266.0" y="57" text-anchor="middle">y</text>
  <text class="fig-note" x="116" y="81" text-anchor="middle">(1)</text>
  <text class="fig-note" x="162.0" y="81" text-anchor="middle">120</text>
  <text class="fig-note" x="214.0" y="81" text-anchor="middle">30</text>
  <text class="fig-note" x="266.0" y="81" text-anchor="middle">3.1</text>
  <text class="fig-note" x="116" y="105" text-anchor="middle">(2)</text>
  <text class="fig-note" x="162.0" y="105" text-anchor="middle">85</text>
  <text class="fig-note" x="214.0" y="105" text-anchor="middle">25</text>
  <text class="fig-note" x="266.0" y="105" text-anchor="middle">2.4</text>
  <text class="fig-note" x="116" y="129" text-anchor="middle">(3)</text>
  <text class="fig-note" x="162.0" y="129" text-anchor="middle">140</text>
  <text class="fig-text" x="214.0" y="129" text-anchor="middle">40</text>
  <text class="fig-note" x="266.0" y="129" text-anchor="middle">3.8</text>
  <text class="fig-note" x="116" y="153" text-anchor="middle">(4)</text>
  <text class="fig-note" x="162.0" y="153" text-anchor="middle">60</text>
  <text class="fig-note" x="214.0" y="153" text-anchor="middle">20</text>
  <text class="fig-note" x="266.0" y="153" text-anchor="middle">1.9</text>
  <text class="fig-text" x="214" y="186" text-anchor="middle">x<tspan dy="-5">(3)</tspan><tspan dx="-19.8" dy="8">2</tspan><tspan dx="13.2" dy="-3"> = 40</tspan></text>
</svg>
```

```html figure=dot
<svg viewBox="0 0 300 212" role="img" aria-label="Top: the row w transpose, holding 0.5, 2 and -1, times the column x, holding 1, 3 and 2, equals 4.5. The second entries, 2 and 3, are highlighted as a matching pair. Bottom: the three pairs multiplied: 0.5 times 1 is 0.5, the bias term; 2 times 3 is 6, highlighted; -1 times 2 is -2. Then 0.5 + 6 - 2 = 4.5, which is y-hat.">
  <style>.dot-hi { fill: var(--accent); fill-opacity: 0.08; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="72" y="44" text-anchor="middle">w<tspan dy="-5">T</tspan><tspan dy="5">, a row</tspan></text>
  <rect class="fig-box" x="24.5" y="52.5" width="32" height="24" rx="2"/>
  <text class="fig-text" x="40" y="69" text-anchor="middle">0.5</text>
  <rect class="dot-hi" x="60.5" y="52.5" width="32" height="24" rx="2"/>
  <text class="fig-text" x="76" y="69" text-anchor="middle">2</text>
  <rect class="fig-box" x="96.5" y="52.5" width="32" height="24" rx="2"/>
  <text class="fig-text" x="112" y="69" text-anchor="middle">−1</text>
  <text class="fig-note" x="146" y="69" text-anchor="middle">×</text>
  <text class="fig-note" x="184" y="18" text-anchor="middle">x, a column</text>
  <rect class="fig-box" x="168.5" y="28.5" width="32" height="24" rx="2"/>
  <text class="fig-text" x="184" y="45" text-anchor="middle">1</text>
  <rect class="dot-hi" x="168.5" y="52.5" width="32" height="24" rx="2"/>
  <text class="fig-text" x="184" y="69" text-anchor="middle">3</text>
  <rect class="fig-box" x="168.5" y="76.5" width="32" height="24" rx="2"/>
  <text class="fig-text" x="184" y="93" text-anchor="middle">2</text>
  <text class="fig-text" x="214" y="69">= 4.5</text>
  <rect class="fig-box" x="20.5" y="124.5" width="72" height="24" rx="2"/>
  <text class="fig-note" x="56" y="141" text-anchor="middle">0.5 × 1</text>
  <text class="fig-text" x="56" y="168" text-anchor="middle">0.5</text>
  <rect class="dot-hi" x="114.5" y="124.5" width="72" height="24" rx="2"/>
  <text class="fig-text" x="150" y="141" text-anchor="middle">2 × 3</text>
  <text class="fig-text" x="150" y="168" text-anchor="middle">6</text>
  <rect class="fig-box" x="208.5" y="124.5" width="72" height="24" rx="2"/>
  <text class="fig-note" x="244" y="141" text-anchor="middle">−1 × 2</text>
  <text class="fig-text" x="244" y="168" text-anchor="middle">−2</text>
  <text class="fig-note" x="56" y="116" text-anchor="middle">bias term</text>
  <text class="fig-text" x="150" y="200" text-anchor="middle">0.5 + 6 − 2 = 4.5</text>
</svg>
```

```html figure=fit
<svg viewBox="0 0 300 204" role="img" aria-label="Sixteen made-up points of years of experience, 0 to 10, against salary. A dashed grey line is the true relationship, salary = 2 + 1.5 times experience. A solid highlighted line is the line fitted to the points, salary = 2.96 + 1.20 times experience; it starts a little higher and rises a little less steeply, ending about 2 below the true line at 10 years. The points scatter around both lines. One vertical gap, between the point at 9.3 years and the fitted line, is marked as the error.">
  <style>.fit-ax { fill: none; stroke: var(--muted); stroke-width: 1; } .fit-true { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 5 3; } .fit-hi { fill: none; stroke: var(--accent); stroke-width: 2.5; } .fit-dot { fill: var(--fg); fill-opacity: 0.7; } .fit-err { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <path class="fit-ax" d="M40.5 180.5 H236 M40.5 180.5 V20"/>
  <path class="fit-true" d="M40.0 162.7 L232.0 32.7"/>
  <path class="fit-hi" d="M40.0 154.3 L232.0 50.1"/>
  <path class="fit-err" d="M218.6 57.4 V75.1 M214.6 57.4 H222.6 M214.6 75.1 H222.6"/>
  <g data-count="16">
    <circle class="fit-dot" data-item="1" cx="51.5" cy="130.6" r="3"/>
    <circle class="fit-dot" data-item="1" cx="61.1" cy="154.9" r="3"/>
    <circle class="fit-dot" data-item="1" cx="72.6" cy="136.7" r="3"/>
    <circle class="fit-dot" data-item="1" cx="82.2" cy="132.3" r="3"/>
    <circle class="fit-dot" data-item="1" cx="95.7" cy="115.9" r="3"/>
    <circle class="fit-dot" data-item="1" cx="105.3" cy="133.2" r="3"/>
    <circle class="fit-dot" data-item="1" cx="114.9" cy="115.9" r="3"/>
    <circle class="fit-dot" data-item="1" cx="126.4" cy="112.4" r="3"/>
    <circle class="fit-dot" data-item="1" cx="137.9" cy="107.2" r="3"/>
    <circle class="fit-dot" data-item="1" cx="147.5" cy="98.5" r="3"/>
    <circle class="fit-dot" data-item="1" cx="159.0" cy="87.3" r="3"/>
    <circle class="fit-dot" data-item="1" cx="170.6" cy="76.9" r="3"/>
    <circle class="fit-dot" data-item="1" cx="180.2" cy="76.9" r="3"/>
    <circle class="fit-dot" data-item="1" cx="191.7" cy="55.2" r="3"/>
    <circle class="fit-dot" data-item="1" cx="205.1" cy="56.9" r="3"/>
    <circle class="fit-dot" data-item="1" cx="218.6" cy="75.1" r="3"/>
  </g>
  <text class="fig-note" x="218.6" y="91" text-anchor="middle">error</text>
  <text class="fig-note" x="242" y="37">true</text>
  <text class="fig-text" x="242" y="54">fitted</text>
  <text class="fig-note" x="40" y="196" text-anchor="middle">0</text>
  <text class="fig-note" x="232.0" y="196" text-anchor="middle">10</text>
  <text class="fig-note" x="138" y="196" text-anchor="middle">experience (years)</text>
  <text class="fig-note" x="46" y="16">salary</text>
</svg>
```

```html figure=hidden
<svg viewBox="0 0 300 180" role="img" aria-label="Two networks side by side. Left, this week: three inputs joined straight to one output neuron, with no hidden layer. Right, week 6: three inputs, a highlighted hidden layer of three nodes, and one output. An arrow under both points forward.">
  <style>.hidden-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .hidden-hid { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .hidden-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; }</style>
  <defs><marker id="hidden-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="hidden-wire" d="M38.4 55.2 L101.6 78.8 M39.0 82.0 L101.0 82.0 M38.4 108.8 L101.6 85.2 M173.0 52.0 L215.0 52.0 M172.0 56.0 L216.0 78.0 M170.4 58.4 L217.6 105.6 M172.0 78.0 L216.0 56.0 M173.0 82.0 L215.0 82.0 M172.0 86.0 L216.0 108.0 M170.4 105.6 L217.6 58.4 M172.0 108.0 L216.0 86.0 M173.0 112.0 L215.0 112.0 M232.0 56.1 L274.0 77.9 M233.0 82.0 L273.0 82.0 M232.0 107.9 L274.0 86.1"/>
  <circle class="hidden-node" cx="30" cy="52" r="9"/>
  <circle class="hidden-node" cx="30" cy="82" r="9"/>
  <circle class="hidden-node" cx="30" cy="112" r="9"/>
  <circle class="hidden-node" cx="110" cy="82" r="9"/>
  <circle class="hidden-node" cx="164" cy="52" r="9"/>
  <circle class="hidden-node" cx="164" cy="82" r="9"/>
  <circle class="hidden-node" cx="164" cy="112" r="9"/>
  <circle class="hidden-hid" cx="224" cy="52" r="9"/>
  <circle class="hidden-hid" cx="224" cy="82" r="9"/>
  <circle class="hidden-hid" cx="224" cy="112" r="9"/>
  <circle class="hidden-node" cx="282" cy="82" r="9"/>
  <text class="fig-text" x="70" y="20" text-anchor="middle">this week</text>
  <text class="fig-text" x="223" y="20" text-anchor="middle">week 6</text>
  <text class="fig-note" x="70" y="144" text-anchor="middle">no hidden layer</text>
  <text class="fig-note" x="223" y="144" text-anchor="middle">a hidden layer</text>
  <path class="fig-line" d="M30 156 H282" marker-end="url(#hidden-arrow)"/>
  <text class="fig-note" x="156" y="172" text-anchor="middle">forward</text>
</svg>
```
