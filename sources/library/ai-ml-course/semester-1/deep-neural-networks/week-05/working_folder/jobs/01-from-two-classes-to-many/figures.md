## Figures

```html figure=cycle
<svg viewBox="0 0 300 204" role="img" aria-label="The binary model as a loop of four boxes. 1 data: rows of x and a label y of 0 or 1. An arrow, sample, leads to 2 model, highlighted: the sigmoid of w times x. An arrow, predict, leads to 3 loss: binary cross-entropy. An arrow, gradient, leads to 4 update: one step of SGD. An arrow, next, leads back to the data.">
  <style>.cycle-hi { fill: var(--accent); fill-opacity: 0.12; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="cycle-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="cycle-b1" x="8.5" y="28.5" width="111" height="60" rx="6"/>
  <text class="fig-text" x="64.0" y="54.0" text-anchor="middle">1 data</text>
  <text class="fig-note" x="64.0" y="72.0" text-anchor="middle">rows of x and y</text>
  <rect class="cycle-hi" id="cycle-b2" x="180.5" y="28.5" width="111" height="60" rx="6"/>
  <text class="fig-text" x="236.0" y="54.0" text-anchor="middle">2 model</text>
  <text class="fig-text" x="236.0" y="72.0" text-anchor="middle">sigmoid of w·x</text>
  <rect class="fig-box" id="cycle-b3" x="180.5" y="136.5" width="111" height="60" rx="6"/>
  <text class="fig-text" x="236.0" y="162.0" text-anchor="middle">3 loss</text>
  <text class="fig-note" x="236.0" y="180.0" text-anchor="middle">cross-entropy</text>
  <rect class="fig-box" id="cycle-b4" x="8.5" y="136.5" width="111" height="60" rx="6"/>
  <text class="fig-text" x="64.0" y="162.0" text-anchor="middle">4 update</text>
  <text class="fig-note" x="64.0" y="180.0" text-anchor="middle">one step of SGD</text>
  <path class="fig-line" d="M119.5 58.5 H180.5" marker-end="url(#cycle-arrow)" data-to="cycle-b2"/>
  <text class="fig-note" x="150" y="50" text-anchor="middle">sample</text>
  <path class="fig-line" d="M236 88.5 V136.5" marker-end="url(#cycle-arrow)" data-to="cycle-b3"/>
  <text class="fig-note" x="228" y="116" text-anchor="end">predict</text>
  <path class="fig-line" d="M180.5 166.5 H119.5" marker-end="url(#cycle-arrow)" data-to="cycle-b4"/>
  <text class="fig-note" x="150" y="158" text-anchor="middle">gradient</text>
  <path class="fig-line" d="M64 136.5 V88.5" marker-end="url(#cycle-arrow)" data-to="cycle-b1"/>
  <text class="fig-note" x="72" y="116">next</text>
</svg>
```

```html figure=digit
<svg viewBox="0 0 300 196" role="img" aria-label="A bar chart of the probabilities a model gives one handwritten digit, one bar per class 0 to 9: 2, 5, 15, 4, 3, 2, 1, 50, 3 and 15 percent. Class 7, highlighted, has the tallest bar at 50 percent and is the prediction. The ten bars add to 100 percent.">
  <style>.digit-bar { fill: var(--muted); fill-opacity: 0.35; stroke: var(--muted); } .digit-top { fill: var(--accent); fill-opacity: 0.85; stroke: var(--accent); }</style>
  <g data-count="10">
    <rect class="digit-bar" data-item data-value="2" data-dim="h" x="29.0" y="155.7" width="17.0" height="3.8"/>
    <rect class="digit-bar" data-item data-value="5" data-dim="h" x="56.0" y="148.5" width="17.0" height="11.0"/>
    <rect class="digit-bar" data-item data-value="15" data-dim="h" x="83.0" y="124.5" width="17.0" height="35.0"/>
    <rect class="digit-bar" data-item data-value="4" data-dim="h" x="110.0" y="150.9" width="17.0" height="8.6"/>
    <rect class="digit-bar" data-item data-value="3" data-dim="h" x="137.0" y="153.3" width="17.0" height="6.2"/>
    <rect class="digit-bar" data-item data-value="2" data-dim="h" x="164.0" y="155.7" width="17.0" height="3.8"/>
    <rect class="digit-bar" data-item data-value="1" data-dim="h" x="191.0" y="158.1" width="17.0" height="1.4"/>
    <rect class="digit-top" data-item data-value="50" data-dim="h" x="218.0" y="40.5" width="17.0" height="119.0"/>
    <rect class="digit-bar" data-item data-value="3" data-dim="h" x="245.0" y="153.3" width="17.0" height="6.2"/>
    <rect class="digit-bar" data-item data-value="15" data-dim="h" x="272.0" y="124.5" width="17.0" height="35.0"/>
  </g>
  <text class="fig-note" x="37.5" y="150.2" text-anchor="middle">2</text>
  <text class="fig-note" x="37.5" y="176.0" text-anchor="middle">0</text>
  <text class="fig-note" x="64.5" y="143.0" text-anchor="middle">5</text>
  <text class="fig-note" x="64.5" y="176.0" text-anchor="middle">1</text>
  <text class="fig-note" x="91.5" y="119.0" text-anchor="middle">15</text>
  <text class="fig-note" x="91.5" y="176.0" text-anchor="middle">2</text>
  <text class="fig-note" x="118.5" y="145.4" text-anchor="middle">4</text>
  <text class="fig-note" x="118.5" y="176.0" text-anchor="middle">3</text>
  <text class="fig-note" x="145.5" y="147.8" text-anchor="middle">3</text>
  <text class="fig-note" x="145.5" y="176.0" text-anchor="middle">4</text>
  <text class="fig-note" x="172.5" y="150.2" text-anchor="middle">2</text>
  <text class="fig-note" x="172.5" y="176.0" text-anchor="middle">5</text>
  <text class="fig-note" x="199.5" y="152.6" text-anchor="middle">1</text>
  <text class="fig-note" x="199.5" y="176.0" text-anchor="middle">6</text>
  <text class="fig-text" x="226.5" y="35.0" text-anchor="middle">50</text>
  <text class="fig-text" x="226.5" y="176.0" text-anchor="middle">7</text>
  <text class="fig-note" x="253.5" y="147.8" text-anchor="middle">3</text>
  <text class="fig-note" x="253.5" y="176.0" text-anchor="middle">8</text>
  <text class="fig-note" x="280.5" y="119.0" text-anchor="middle">15</text>
  <text class="fig-note" x="280.5" y="176.0" text-anchor="middle">9</text>
  <path class="fig-line" d="M24.0 160.0 H294.0"/>
  <text class="fig-note" x="8" y="16">percent</text>
  <text class="fig-text" x="212.5" y="28" text-anchor="end">predicted: 7</text>
  <text class="fig-note" x="159.0" y="190" text-anchor="middle">class (digit)</text>
</svg>
```

```html figure=regions
<svg viewBox="0 0 300 232" role="img" aria-label="Points of three classes in the plane of two features, x1 across and x2 up. Class 1, triangles, sits upper left; class 2, squares, upper right; class 3, diamonds, at the bottom. Three straight boundaries, highlighted, start from one point in the middle: one runs straight up between classes 1 and 2, labelled z1 = z2; one runs down to the left between classes 1 and 3, labelled z1 = z3; and one runs down to the right between classes 2 and 3, labelled z2 = z3. The meeting point is marked z1 = z2 = z3, where all three scores are equal.">
  <style>.regions-pt { fill: var(--fg); fill-opacity: 0.75; } .regions-cut { fill: none; stroke: var(--accent); stroke-width: 1.5; } .regions-meet { fill: var(--accent); }</style>
  <defs><marker id="regions-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M16 212 H286" marker-end="url(#regions-arrow)"/>
  <path class="fig-line" d="M16 212 V14" marker-end="url(#regions-arrow)"/>
  <text class="fig-note" x="290" y="225" text-anchor="end">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="22" y="18">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <path class="regions-cut" d="M152 116 L152.0 18.0 M152 116 L22.0 196.6 M152 116 L282.0 196.6"/>
  <path class="regions-pt" d="M60 46 L65.7 55.6 L54.3 55.6 Z M84 34 L89.7 43.6 L78.3 43.6 Z M72 68 L77.7 77.6 L66.3 77.6 Z M100 56 L105.7 65.6 L94.3 65.6 Z M52 86 L57.7 95.6 L46.3 95.6 Z"/>
  <path class="regions-pt" d="M194 38 H206 V50 H194 Z M222 52 H234 V64 H222 Z M206 74 H218 V86 H206 Z M240 34 H252 V46 H240 Z M232 84 H244 V96 H232 Z"/>
  <path class="regions-pt" d="M128 165.5 L134.5 172 L128 178.5 L121.5 172 Z M152 153.5 L158.5 160 L152 166.5 L145.5 160 Z M172 171.5 L178.5 178 L172 184.5 L165.5 178 Z M144 187.5 L150.5 194 L144 200.5 L137.5 194 Z M190 189.5 L196.5 196 L190 202.5 L183.5 196 Z"/>
  <text class="fig-text" x="40" y="128">class 1</text>
  <text class="fig-text" x="272" y="128" text-anchor="end">class 2</text>
  <text class="fig-text" x="104" y="190" text-anchor="end">class 3</text>
  <text class="fig-note" x="158" y="28">z<tspan dy="3">1</tspan><tspan dy="-3"> = z</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="47.4" y="175" transform="rotate(-31.8 47.4 175)">z<tspan dy="3">1</tspan><tspan dy="-3"> = z</tspan><tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="217.6" y="150.9" transform="rotate(31.8 217.6 150.9)">z<tspan dy="3">2</tspan><tspan dy="-3"> = z</tspan><tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <circle class="regions-meet" cx="152" cy="116" r="2.5"/>
  <text class="fig-note" x="158" y="111">z<tspan dy="3">1</tspan><tspan dy="-3"> = z</tspan><tspan dy="3">2</tspan><tspan dy="-3"> = z</tspan><tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
</svg>
```

```html figure=arch
<svg viewBox="0 0 300 236" role="img" aria-label="The multi-class model, left to right. Input nodes 1, x1, x2, dots, xd. Every input node is joined to every one of the output neurons z1, z2, dots, zK, which are highlighted: one neuron per class. The K neuron outputs, the logits, all go into one box, softmax, which gives the K probabilities y-hat 1 to y-hat K. An arrow under the drawing points forward.">
  <style>.arch-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .arch-hid { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .arch-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .arch-dot { fill: var(--muted); }</style>
  <defs><marker id="arch-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="arch-wire" d="M51.9 41.6 L118.1 50.4 M50.2 46.3 L119.8 89.7 M47.0 49.7 L123.0 154.3 M51.5 76.4 L118.5 55.6 M51.8 82.1 L118.2 93.9 M48.8 88.2 L121.2 155.8 M49.6 112.8 L120.4 59.2 M51.6 116.9 L118.4 99.1 M50.8 125.3 L119.2 158.7 M47.0 166.3 L123.0 61.7 M49.0 168.0 L121.0 104.0 M51.9 174.4 L118.1 165.6 M142 52 H166.5 M142 96 H166.5 M142 164 H166.5 M228.5 52 H252 M228.5 96 H252 M228.5 164 H252"/>
  <circle class="arch-node" cx="40" cy="40" r="12"/>
  <text class="fig-note" x="40" y="44" text-anchor="middle">1</text>
  <circle class="arch-node" cx="40" cy="80" r="12"/>
  <text class="fig-note" x="39" y="84" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="arch-node" cx="40" cy="120" r="12"/>
  <text class="fig-note" x="39" y="124" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="arch-node" cx="40" cy="176" r="12"/>
  <text class="fig-note" x="39" y="180" text-anchor="middle">x<tspan dy="3">d</tspan><tspan dy="-3"></tspan></text>
  <circle class="arch-dot" cx="40" cy="142" r="1.5"/>
  <circle class="arch-dot" cx="40" cy="148" r="1.5"/>
  <circle class="arch-dot" cx="40" cy="154" r="1.5"/>
  <circle class="arch-hid" cx="130" cy="52" r="12"/>
  <text class="fig-text" x="129" y="56" text-anchor="middle">z<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="arch-hid" cx="130" cy="96" r="12"/>
  <text class="fig-text" x="129" y="100" text-anchor="middle">z<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="arch-hid" cx="130" cy="164" r="12"/>
  <text class="fig-text" x="129" y="168" text-anchor="middle">z<tspan dy="3">K</tspan><tspan dy="-3"></tspan></text>
  <circle class="arch-dot" cx="130" cy="124" r="1.5"/>
  <circle class="arch-dot" cx="262" cy="124" r="1.5"/>
  <circle class="arch-dot" cx="130" cy="130" r="1.5"/>
  <circle class="arch-dot" cx="262" cy="130" r="1.5"/>
  <circle class="arch-dot" cx="130" cy="136" r="1.5"/>
  <circle class="arch-dot" cx="262" cy="136" r="1.5"/>
  <rect class="fig-box" x="166.5" y="36.5" width="62" height="144" rx="4"/>
  <text class="fig-text" x="197.5" y="112" text-anchor="middle">softmax</text>
  <text class="fig-note" x="256" y="56">ŷ<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="256" y="100">ŷ<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="256" y="168">ŷ<tspan dy="3">K</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="40" y="18" text-anchor="middle">inputs</text>
  <text class="fig-note" x="130" y="18" text-anchor="middle">K neurons</text>
  <text class="fig-note" x="292" y="18" text-anchor="end">probabilities</text>
  <text class="fig-note" x="130" y="198" text-anchor="middle">logits</text>
  <path class="fig-line" d="M40 210 H264" marker-end="url(#arch-arrow)"/>
  <text class="fig-note" x="152" y="228" text-anchor="middle">forward</text>
</svg>
```

```html figure=data
<svg viewBox="0 0 300 172" role="img" aria-label="The four-row data set as the matrix X and the label vector y. X has four columns: x0, which is 1 in every row and is highlighted, then x1, x2 and x3. Row 1 is 1, 1, 2, 3; row 2 is 1, 7, 8, 9; row 3 is 1, 10, 11, minus 1; row 4 is 1, 1, minus 1, 5. y holds the classes 1, 2, 3, 1. X is 4 by 4 and y is 4 by 1.">
  <style>.data-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="146.0" y="16" text-anchor="middle">X</text>
  <text class="fig-text" x="254" y="16" text-anchor="middle">y</text>
  <text class="fig-text" x="92" y="36" text-anchor="middle">x<tspan dy="3">0</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="128" y="36" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="164" y="36" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="200" y="36" text-anchor="middle">x<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="40" y="36" text-anchor="middle">row</text>
  <rect class="data-hi" x="78" y="46" width="28" height="74" rx="3"/>
  <path class="fig-line" d="M76 44 H72 V122 H76 M216 44 H220 V122 H216"/>
  <path class="fig-line" d="M242 44 H238 V122 H242 M266 44 H270 V122 H266"/>
  <text class="fig-note" x="40" y="60" text-anchor="middle">(1)</text>
  <text class="fig-text" x="92" y="60" text-anchor="middle">1</text>
  <text class="fig-note" x="128" y="60" text-anchor="middle">1</text>
  <text class="fig-note" x="164" y="60" text-anchor="middle">2</text>
  <text class="fig-note" x="200" y="60" text-anchor="middle">3</text>
  <text class="fig-text" x="254" y="60" text-anchor="middle">1</text>
  <text class="fig-note" x="40" y="78" text-anchor="middle">(2)</text>
  <text class="fig-text" x="92" y="78" text-anchor="middle">1</text>
  <text class="fig-note" x="128" y="78" text-anchor="middle">7</text>
  <text class="fig-note" x="164" y="78" text-anchor="middle">8</text>
  <text class="fig-note" x="200" y="78" text-anchor="middle">9</text>
  <text class="fig-text" x="254" y="78" text-anchor="middle">2</text>
  <text class="fig-note" x="40" y="96" text-anchor="middle">(3)</text>
  <text class="fig-text" x="92" y="96" text-anchor="middle">1</text>
  <text class="fig-note" x="128" y="96" text-anchor="middle">10</text>
  <text class="fig-note" x="164" y="96" text-anchor="middle">11</text>
  <text class="fig-note" x="200" y="96" text-anchor="middle">−1</text>
  <text class="fig-text" x="254" y="96" text-anchor="middle">3</text>
  <text class="fig-note" x="40" y="114" text-anchor="middle">(4)</text>
  <text class="fig-text" x="92" y="114" text-anchor="middle">1</text>
  <text class="fig-note" x="128" y="114" text-anchor="middle">1</text>
  <text class="fig-note" x="164" y="114" text-anchor="middle">−1</text>
  <text class="fig-note" x="200" y="114" text-anchor="middle">5</text>
  <text class="fig-text" x="254" y="114" text-anchor="middle">1</text>
  <text class="fig-note" x="146.0" y="142" text-anchor="middle">4 × 4</text>
  <text class="fig-note" x="254" y="142" text-anchor="middle">4 × 1</text>
  <text class="fig-text" x="92" y="164" text-anchor="middle">always 1</text>
  <text class="fig-note" x="254" y="164" text-anchor="middle">class</text>
</svg>
```

```html figure=onehot
<svg viewBox="0 0 300 200" role="img" aria-label="Five labels written two ways. On the left, integer encoding: the column 3, 1, 2, 1, 3. An arrow leads to the one-hot matrix on the right: a grid of 5 rows and 4 columns, one column per class 1 to 4. Each row holds a single 1, highlighted, in the column of its class, and 0 everywhere else. Column 4 is all zeros, because no example here is in class 4. The integer column is 5 by 1 and the one-hot matrix 5 by 4.">
  <style>.onehot-cell { fill: none; stroke: var(--line); } .onehot-hot { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="onehot-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="60" y="16" text-anchor="middle">integer</text>
  <text class="fig-text" x="208" y="16" text-anchor="middle">one-hot</text>
  <text class="fig-note" x="132" y="37" text-anchor="end">class</text>
  <text class="fig-note" x="157.0" y="37" text-anchor="middle">1</text>
  <text class="fig-note" x="191.0" y="37" text-anchor="middle">2</text>
  <text class="fig-note" x="225.0" y="37" text-anchor="middle">3</text>
  <text class="fig-note" x="259.0" y="37" text-anchor="middle">4</text>
  <text class="fig-note" x="20" y="59" text-anchor="middle">(1)</text>
  <text class="fig-text" x="60" y="59" text-anchor="middle">3</text>
  <rect class="onehot-cell" x="140.5" y="44.5" width="34" height="22"/>
  <text class="fig-note" x="157.0" y="59" text-anchor="middle">0</text>
  <rect class="onehot-cell" x="174.5" y="44.5" width="34" height="22"/>
  <text class="fig-note" x="191.0" y="59" text-anchor="middle">0</text>
  <rect class="onehot-hot" x="208.5" y="44.5" width="34" height="22"/>
  <text class="fig-text" x="225.0" y="59" text-anchor="middle">1</text>
  <rect class="onehot-cell" x="242.5" y="44.5" width="34" height="22"/>
  <text class="fig-note" x="259.0" y="59" text-anchor="middle">0</text>
  <text class="fig-note" x="20" y="81" text-anchor="middle">(2)</text>
  <text class="fig-text" x="60" y="81" text-anchor="middle">1</text>
  <rect class="onehot-hot" x="140.5" y="66.5" width="34" height="22"/>
  <text class="fig-text" x="157.0" y="81" text-anchor="middle">1</text>
  <rect class="onehot-cell" x="174.5" y="66.5" width="34" height="22"/>
  <text class="fig-note" x="191.0" y="81" text-anchor="middle">0</text>
  <rect class="onehot-cell" x="208.5" y="66.5" width="34" height="22"/>
  <text class="fig-note" x="225.0" y="81" text-anchor="middle">0</text>
  <rect class="onehot-cell" x="242.5" y="66.5" width="34" height="22"/>
  <text class="fig-note" x="259.0" y="81" text-anchor="middle">0</text>
  <text class="fig-note" x="20" y="103" text-anchor="middle">(3)</text>
  <text class="fig-text" x="60" y="103" text-anchor="middle">2</text>
  <rect class="onehot-cell" x="140.5" y="88.5" width="34" height="22"/>
  <text class="fig-note" x="157.0" y="103" text-anchor="middle">0</text>
  <rect class="onehot-hot" x="174.5" y="88.5" width="34" height="22"/>
  <text class="fig-text" x="191.0" y="103" text-anchor="middle">1</text>
  <rect class="onehot-cell" x="208.5" y="88.5" width="34" height="22"/>
  <text class="fig-note" x="225.0" y="103" text-anchor="middle">0</text>
  <rect class="onehot-cell" x="242.5" y="88.5" width="34" height="22"/>
  <text class="fig-note" x="259.0" y="103" text-anchor="middle">0</text>
  <text class="fig-note" x="20" y="125" text-anchor="middle">(4)</text>
  <text class="fig-text" x="60" y="125" text-anchor="middle">1</text>
  <rect class="onehot-hot" x="140.5" y="110.5" width="34" height="22"/>
  <text class="fig-text" x="157.0" y="125" text-anchor="middle">1</text>
  <rect class="onehot-cell" x="174.5" y="110.5" width="34" height="22"/>
  <text class="fig-note" x="191.0" y="125" text-anchor="middle">0</text>
  <rect class="onehot-cell" x="208.5" y="110.5" width="34" height="22"/>
  <text class="fig-note" x="225.0" y="125" text-anchor="middle">0</text>
  <rect class="onehot-cell" x="242.5" y="110.5" width="34" height="22"/>
  <text class="fig-note" x="259.0" y="125" text-anchor="middle">0</text>
  <text class="fig-note" x="20" y="147" text-anchor="middle">(5)</text>
  <text class="fig-text" x="60" y="147" text-anchor="middle">3</text>
  <rect class="onehot-cell" x="140.5" y="132.5" width="34" height="22"/>
  <text class="fig-note" x="157.0" y="147" text-anchor="middle">0</text>
  <rect class="onehot-cell" x="174.5" y="132.5" width="34" height="22"/>
  <text class="fig-note" x="191.0" y="147" text-anchor="middle">0</text>
  <rect class="onehot-hot" x="208.5" y="132.5" width="34" height="22"/>
  <text class="fig-text" x="225.0" y="147" text-anchor="middle">1</text>
  <rect class="onehot-cell" x="242.5" y="132.5" width="34" height="22"/>
  <text class="fig-note" x="259.0" y="147" text-anchor="middle">0</text>
  <path class="fig-line" d="M48 42 H44 V156 H48 M72 42 H76 V156 H72"/>
  <path class="fig-line" d="M88 99.0 H134" marker-end="url(#onehot-arrow)"/>
  <text class="fig-note" x="60" y="174" text-anchor="middle">5 × 1</text>
  <text class="fig-note" x="208" y="174" text-anchor="middle">5 × 4</text>
  <text class="fig-note" x="276" y="194" text-anchor="end">one 1 in each row</text>
</svg>
```

```html figure=columns
<svg viewBox="0 0 300 200" role="img" aria-label="On the left, a network with inputs 1, x1 and x2, each joined to three output neurons z1, z2 and z3. The three connections into z2 and the neuron z2 are highlighted. On the right, the weight matrix W, 3 rows by 3 columns: rows for the inputs 1, x1 and x2, columns for the classes 1, 2 and 3. Column 2 is highlighted and holds w0,2, w1,2 and w2,2, the weights on the three connections into z2. Row 0 holds the biases. Nine weights in all.">
  <style>.columns-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .columns-hid { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .columns-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .columns-hiw { fill: none; stroke: var(--accent); stroke-width: 1.5; } .columns-col { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="columns-wire" d="M40.0 52.0 L106.0 52.0 M36.2 60.8 L109.8 139.2 M38.6 94.4 L107.4 57.6 M38.6 105.6 L107.4 142.4 M36.2 139.2 L109.8 60.8 M40.0 148.0 L106.0 148.0"/>
  <path class="columns-hiw" d="M38.6 57.6 L107.4 94.4 M40.0 100.0 L106.0 100.0 M38.6 142.4 L107.4 105.6"/>
  <circle class="columns-node" cx="28" cy="52" r="12"/>
  <text class="fig-note" x="28" y="56" text-anchor="middle">1</text>
  <circle class="columns-node" cx="28" cy="100" r="12"/>
  <text class="fig-note" x="27" y="104" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="columns-node" cx="28" cy="148" r="12"/>
  <text class="fig-note" x="27" y="152" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="columns-node" cx="118" cy="52" r="12"/>
  <text class="fig-note" x="117" y="56" text-anchor="middle">z<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="columns-hid" cx="118" cy="100" r="12"/>
  <text class="fig-text" x="117" y="104" text-anchor="middle">z<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="columns-node" cx="118" cy="148" r="12"/>
  <text class="fig-note" x="117" y="152" text-anchor="middle">z<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="176" y="18">W</text>
  <text class="fig-note" x="236" y="18" text-anchor="middle">class</text>
  <text class="fig-note" x="160" y="38" text-anchor="middle">input</text>
  <text class="fig-note" x="196" y="38" text-anchor="middle">1</text>
  <text class="fig-text" x="236" y="38" text-anchor="middle">2</text>
  <text class="fig-note" x="276" y="38" text-anchor="middle">3</text>
  <rect class="columns-col" x="218" y="44" width="36" height="112" rx="3"/>
  <path class="fig-line" d="M180 44 H176 V156 H180 M292 44 H296 V156 H292"/>
  <text class="fig-note" x="160" y="64" text-anchor="middle">1</text>
  <text class="fig-note" x="194" y="64" text-anchor="middle">w<tspan dy="3">0,1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="234" y="64" text-anchor="middle">w<tspan dy="3">0,2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="274" y="64" text-anchor="middle">w<tspan dy="3">0,3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="160" y="104" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="194" y="104" text-anchor="middle">w<tspan dy="3">1,1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="234" y="104" text-anchor="middle">w<tspan dy="3">1,2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="274" y="104" text-anchor="middle">w<tspan dy="3">1,3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="160" y="144" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="194" y="144" text-anchor="middle">w<tspan dy="3">2,1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="234" y="144" text-anchor="middle">w<tspan dy="3">2,2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="274" y="144" text-anchor="middle">w<tspan dy="3">2,3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="236" y="176" text-anchor="middle">class 2 weights</text>
  <text class="fig-note" x="292" y="194" text-anchor="end">row 0: biases</text>
  <text class="fig-note" x="73" y="184" text-anchor="middle">9 connections</text>
</svg>
```

```html figure=shapes
<svg viewBox="0 0 300 196" role="img" aria-label="The sizes in Z = XW for the four-row data set, drawn as grids of cells. X is 4 by 4, W is 4 by 3, and Z is 4 by 3. Row 2 of X, column 3 of W and the cell in row 2, column 3 of Z are highlighted: that row times that column gives that one logit. The inner sizes, 4 and 4, must match. In general X is N by d plus 1, W is d plus 1 by K, and Z is N by K: one row of K logits per example.">
  <style>.shapes-cell { fill: none; stroke: var(--line); } .shapes-hi { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="shapes-cell" x="44.5" y="34.5" width="14" height="14"/>
  <rect class="shapes-cell" x="58.5" y="34.5" width="14" height="14"/>
  <rect class="shapes-cell" x="72.5" y="34.5" width="14" height="14"/>
  <rect class="shapes-cell" x="86.5" y="34.5" width="14" height="14"/>
  <rect class="shapes-hi" x="44.5" y="48.5" width="14" height="14"/>
  <rect class="shapes-hi" x="58.5" y="48.5" width="14" height="14"/>
  <rect class="shapes-hi" x="72.5" y="48.5" width="14" height="14"/>
  <rect class="shapes-hi" x="86.5" y="48.5" width="14" height="14"/>
  <rect class="shapes-cell" x="44.5" y="62.5" width="14" height="14"/>
  <rect class="shapes-cell" x="58.5" y="62.5" width="14" height="14"/>
  <rect class="shapes-cell" x="72.5" y="62.5" width="14" height="14"/>
  <rect class="shapes-cell" x="86.5" y="62.5" width="14" height="14"/>
  <rect class="shapes-cell" x="44.5" y="76.5" width="14" height="14"/>
  <rect class="shapes-cell" x="58.5" y="76.5" width="14" height="14"/>
  <rect class="shapes-cell" x="72.5" y="76.5" width="14" height="14"/>
  <rect class="shapes-cell" x="86.5" y="76.5" width="14" height="14"/>
  <rect class="shapes-cell" x="136.5" y="34.5" width="14" height="14"/>
  <rect class="shapes-cell" x="150.5" y="34.5" width="14" height="14"/>
  <rect class="shapes-hi" x="164.5" y="34.5" width="14" height="14"/>
  <rect class="shapes-cell" x="136.5" y="48.5" width="14" height="14"/>
  <rect class="shapes-cell" x="150.5" y="48.5" width="14" height="14"/>
  <rect class="shapes-hi" x="164.5" y="48.5" width="14" height="14"/>
  <rect class="shapes-cell" x="136.5" y="62.5" width="14" height="14"/>
  <rect class="shapes-cell" x="150.5" y="62.5" width="14" height="14"/>
  <rect class="shapes-hi" x="164.5" y="62.5" width="14" height="14"/>
  <rect class="shapes-cell" x="136.5" y="76.5" width="14" height="14"/>
  <rect class="shapes-cell" x="150.5" y="76.5" width="14" height="14"/>
  <rect class="shapes-hi" x="164.5" y="76.5" width="14" height="14"/>
  <rect class="shapes-cell" x="230.5" y="34.5" width="14" height="14"/>
  <rect class="shapes-cell" x="244.5" y="34.5" width="14" height="14"/>
  <rect class="shapes-cell" x="258.5" y="34.5" width="14" height="14"/>
  <rect class="shapes-cell" x="230.5" y="48.5" width="14" height="14"/>
  <rect class="shapes-cell" x="244.5" y="48.5" width="14" height="14"/>
  <rect class="shapes-hi" x="258.5" y="48.5" width="14" height="14"/>
  <rect class="shapes-cell" x="230.5" y="62.5" width="14" height="14"/>
  <rect class="shapes-cell" x="244.5" y="62.5" width="14" height="14"/>
  <rect class="shapes-cell" x="258.5" y="62.5" width="14" height="14"/>
  <rect class="shapes-cell" x="230.5" y="76.5" width="14" height="14"/>
  <rect class="shapes-cell" x="244.5" y="76.5" width="14" height="14"/>
  <rect class="shapes-cell" x="258.5" y="76.5" width="14" height="14"/>
  <text class="fig-text" x="72" y="22" text-anchor="middle">X</text>
  <text class="fig-text" x="157.0" y="22" text-anchor="middle">W</text>
  <text class="fig-text" x="251.0" y="22" text-anchor="middle">Z</text>
  <text class="fig-note" x="118.0" y="66" text-anchor="middle">×</text>
  <text class="fig-note" x="204.0" y="66" text-anchor="middle">=</text>
  <text class="fig-text" x="72" y="112" text-anchor="middle">4 × 4</text>
  <text class="fig-text" x="157.0" y="112" text-anchor="middle">4 × 3</text>
  <text class="fig-text" x="251.0" y="112" text-anchor="middle">4 × 3</text>
  <path class="fig-line" d="M85 117 V123 H144.0 V117"/>
  <text class="fig-note" x="114.5" y="137" text-anchor="middle">must match</text>
  <text class="fig-note" x="72" y="162" text-anchor="middle">N × (d+1)</text>
  <text class="fig-note" x="157.0" y="162" text-anchor="middle">(d+1) × K</text>
  <text class="fig-note" x="251.0" y="162" text-anchor="middle">N × K</text>
  <text class="fig-note" x="8" y="184">in general</text>
</svg>
```
