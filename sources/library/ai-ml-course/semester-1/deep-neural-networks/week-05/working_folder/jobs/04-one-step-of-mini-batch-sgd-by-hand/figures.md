## Figures

```html figure=graph
<svg viewBox="0 0 300 284" role="img" aria-label="One iteration of mini-batch SGD as a computational graph. On the left, solid arrows run down a chain of boxes: W and the batch X_B; the logits Z_B = X_B W; softmax gives Y-hat_B. The labels Y_B come in from the left and join Y-hat_B, and the pair feeds two boxes: the error E = Y-hat_B minus Y_B, highlighted, straight below, and the loss J at the bottom, reached by a line down the left side. On the right, dashed accent arrows run backward: from the error box to the gradient, X_B transpose times E over B; from the gradient, times minus eta and added to W, up to the new W, highlighted.">
  <style>.graph-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; } .graph-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .graph-tip { fill: var(--accent); }</style>
  <defs><marker id="graph-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="graph-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="graph-tip" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="100.5" y="14" text-anchor="middle">forward</text>
  <text class="fig-note" x="238.5" y="14" text-anchor="middle">backward</text>
  <rect class="fig-box" id="graph-b0" x="36.5" y="22.5" width="128" height="38" rx="4"/>
  <text class="fig-note" x="100.5" y="38.0" text-anchor="middle">W, the weights</text>
  <text class="fig-note" x="100.5" y="53.0" text-anchor="middle">X<tspan dy="3">B</tspan><tspan dy="-3"></tspan>, the batch</text>
  <rect class="fig-box" id="graph-b1" x="36.5" y="82.5" width="128" height="26" rx="4"/>
  <text class="fig-note" x="100.5" y="99.5" text-anchor="middle">Z<tspan dy="3">B</tspan><tspan dy="-3"></tspan> = X<tspan dy="3">B</tspan><tspan dy="-3"></tspan> W</text>
  <rect class="fig-box" id="graph-b2" x="36.5" y="134.5" width="128" height="26" rx="4"/>
  <text class="fig-note" x="100.5" y="151.5" text-anchor="middle">softmax: Ŷ<tspan dy="3">B</tspan><tspan dy="-3"></tspan></text>
  <rect class="graph-hi" id="graph-b3" x="36.5" y="186.5" width="128" height="26" rx="4"/>
  <text class="fig-text" x="100.5" y="203.5" text-anchor="middle">E = Ŷ<tspan dy="3">B</tspan><tspan dy="-3"></tspan> − Y<tspan dy="3">B</tspan><tspan dy="-3"></tspan></text>
  <rect class="fig-box" id="graph-b4" x="36.5" y="238.5" width="128" height="26" rx="4"/>
  <text class="fig-note" x="100.5" y="255.5" text-anchor="middle">loss J</text>
  <path class="fig-line" d="M100.5 60.5 V82.5" marker-end="url(#graph-arrow)" data-to="graph-b1"/>
  <path class="fig-line" d="M100.5 108.5 V134.5" marker-end="url(#graph-arrow)" data-to="graph-b2"/>
  <path class="fig-line" d="M100.5 160.5 V186.5" marker-end="url(#graph-arrow)" data-to="graph-b3"/>
  <path class="fig-line" d="M8 173.5 H100.5"/>
  <path class="fig-line" d="M22 173.5 V251.5 H36.5" marker-end="url(#graph-arrow)" data-to="graph-b4"/>
  <circle class="fig-arrowhead" cx="22" cy="173.5" r="2.5"/>
  <circle class="fig-arrowhead" cx="100.5" cy="173.5" r="2.5"/>
  <text class="fig-note" x="8" y="167">Y<tspan dy="3">B</tspan><tspan dy="-3"></tspan></text>
  <rect class="graph-hi" id="graph-w" x="184.5" y="22.5" width="108" height="38" rx="4"/>
  <text class="fig-text" x="238.5" y="38" text-anchor="middle">new W</text>
  <text class="fig-text" x="238.5" y="53" text-anchor="middle">W − eta × grad</text>
  <rect class="fig-box" id="graph-g" x="184.5" y="238.5" width="108" height="26" rx="4"/>
  <text class="fig-text" x="238.5" y="255.5" text-anchor="middle">X<tspan dy="3">B</tspan><tspan dy="-3">ᵀ</tspan>E / B</text>
  <text class="fig-note" x="238.5" y="280" text-anchor="middle">gradient</text>
  <path class="graph-back" d="M164.5 199.5 H210 V238.5" marker-end="url(#graph-head)" data-to="graph-g"/>
  <path class="graph-back" d="M270 238.5 V60.5" marker-end="url(#graph-head)" data-to="graph-w"/>
  <text class="fig-note" x="264" y="150" text-anchor="end">× (−eta)</text>
</svg>
```

```html figure=setup
<svg viewBox="0 0 300 196" role="img" aria-label="On the left, the network: inputs 1, x1 and x2, each joined to three output neurons z1, z2 and z3. The connections into z1 and the neuron z1 are highlighted. On the right, the starting weights W(0), 3 rows by 3 columns: rows for the inputs 1, x1 and x2, columns for the classes 1, 2 and 3. Row 1 is 0.1, minus 0.1, 0.2; row x1 is 0.2, 0.1, minus 0.1; row x2 is minus 0.1, 0.2, 0.1. Column 1, highlighted, holds 0.1, 0.2 and minus 0.1, the weights on the connections into z1.">
  <style>.setup-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .setup-hid { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .setup-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .setup-hiw { fill: none; stroke: var(--accent); stroke-width: 1.5; } .setup-col { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="setup-wire" d="M38.6 57.6 L107.4 94.4 M36.2 60.8 L109.8 139.2 M40.0 100.0 L106.0 100.0 M38.6 105.6 L107.4 142.4 M38.6 142.4 L107.4 105.6 M40.0 148.0 L106.0 148.0"/>
  <path class="setup-hiw" d="M40.0 52.0 L106.0 52.0 M38.6 94.4 L107.4 57.6 M36.2 139.2 L109.8 60.8"/>
  <circle class="setup-node" cx="28" cy="52" r="12"/>
  <text class="fig-note" x="28" y="56" text-anchor="middle">1</text>
  <circle class="setup-node" cx="28" cy="100" r="12"/>
  <text class="fig-note" x="27" y="104" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="setup-node" cx="28" cy="148" r="12"/>
  <text class="fig-note" x="27" y="152" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="setup-hid" cx="118" cy="52" r="12"/>
  <text class="fig-text" x="117" y="56" text-anchor="middle">z<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="setup-node" cx="118" cy="100" r="12"/>
  <text class="fig-note" x="117" y="104" text-anchor="middle">z<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="setup-node" cx="118" cy="148" r="12"/>
  <text class="fig-note" x="117" y="152" text-anchor="middle">z<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="176" y="18">W<tspan dy="-4">(0)</tspan><tspan dy="4"></tspan></text>
  <text class="fig-note" x="236" y="18" text-anchor="middle">class</text>
  <text class="fig-note" x="160" y="38" text-anchor="middle">input</text>
  <text class="fig-text" x="196" y="38" text-anchor="middle">1</text>
  <text class="fig-note" x="236" y="38" text-anchor="middle">2</text>
  <text class="fig-note" x="276" y="38" text-anchor="middle">3</text>
  <rect class="setup-col" x="179" y="44" width="34" height="112" rx="3"/>
  <path class="fig-line" d="M180 44 H176 V156 H180 M292 44 H296 V156 H292"/>
  <text class="fig-note" x="160" y="64" text-anchor="middle">1</text>
  <text class="fig-text" x="196" y="64" text-anchor="middle">0.1</text>
  <text class="fig-note" x="236" y="64" text-anchor="middle">−0.1</text>
  <text class="fig-note" x="276" y="64" text-anchor="middle">0.2</text>
  <text class="fig-note" x="159" y="104" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="196" y="104" text-anchor="middle">0.2</text>
  <text class="fig-note" x="236" y="104" text-anchor="middle">0.1</text>
  <text class="fig-note" x="276" y="104" text-anchor="middle">−0.1</text>
  <text class="fig-note" x="159" y="144" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="196" y="144" text-anchor="middle">−0.1</text>
  <text class="fig-note" x="236" y="144" text-anchor="middle">0.2</text>
  <text class="fig-note" x="276" y="144" text-anchor="middle">0.1</text>
  <text class="fig-note" x="196" y="176" text-anchor="middle">class 1 weights</text>
  <text class="fig-note" x="292" y="192" text-anchor="end">top row: biases</text>
  <text class="fig-note" x="73" y="184" text-anchor="middle">eta = 0.1, B = 2</text>
</svg>
```

```html figure=logits
<svg viewBox="0 0 300 168" role="img" aria-label="X_B times W(0) equals Z_B. X_B is 2 by 3, with rows 1, 1, 2 and 1, 2, 1. W(0) is 3 by 3, with rows 0.1, minus 0.1, 0.2; 0.2, 0.1, minus 0.1; minus 0.1, 0.2, 0.1. Z_B is 2 by 3, with rows 0.1, 0.4, 0.3 and 0.4, 0.3, 0.1. Row 2 of X_B, column 2 of W(0) and the entry 0.3 of Z_B in row 2, column 2 are highlighted: 1 times minus 0.1 plus 2 times 0.1 plus 1 times 0.2 is 0.3.">
  <style>.logits-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="logits-hi" x="15" y="68" width="58" height="18" rx="3"/>
  <rect class="logits-hi" x="132" y="38" width="30" height="57" rx="3"/>
  <rect class="logits-hi" x="242" y="68" width="24" height="18" rx="3"/>
  <path class="fig-line" d="M16 46 H12 V90 H16 M72 46 H76 V90 H72"/>
  <path class="fig-line" d="M104 37 H100 V99 H104 M192 37 H196 V99 H192"/>
  <path class="fig-line" d="M218 46 H214 V90 H218 M290 46 H294 V90 H290"/>
  <text class="fig-text" x="44" y="24" text-anchor="middle">X<tspan dy="3">B</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="148" y="24" text-anchor="middle">W<tspan dy="-4">(0)</tspan><tspan dy="4"></tspan></text>
  <text class="fig-text" x="254" y="24" text-anchor="middle">Z<tspan dy="3">B</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="24" y="63" text-anchor="middle">1</text>
  <text class="fig-note" x="44" y="63" text-anchor="middle">1</text>
  <text class="fig-note" x="64" y="63" text-anchor="middle">2</text>
  <text class="fig-text" x="24" y="81" text-anchor="middle">1</text>
  <text class="fig-text" x="44" y="81" text-anchor="middle">2</text>
  <text class="fig-text" x="64" y="81" text-anchor="middle">1</text>
  <text class="fig-note" x="116" y="54" text-anchor="middle">0.1</text>
  <text class="fig-text" x="147" y="54" text-anchor="middle">−0.1</text>
  <text class="fig-note" x="178" y="54" text-anchor="middle">0.2</text>
  <text class="fig-note" x="116" y="72" text-anchor="middle">0.2</text>
  <text class="fig-text" x="147" y="72" text-anchor="middle">0.1</text>
  <text class="fig-note" x="178" y="72" text-anchor="middle">−0.1</text>
  <text class="fig-note" x="116" y="90" text-anchor="middle">−0.1</text>
  <text class="fig-text" x="147" y="90" text-anchor="middle">0.2</text>
  <text class="fig-note" x="178" y="90" text-anchor="middle">0.1</text>
  <text class="fig-note" x="228" y="63" text-anchor="middle">0.1</text>
  <text class="fig-note" x="254" y="63" text-anchor="middle">0.4</text>
  <text class="fig-note" x="280" y="63" text-anchor="middle">0.3</text>
  <text class="fig-note" x="228" y="81" text-anchor="middle">0.4</text>
  <text class="fig-text" x="254" y="81" text-anchor="middle">0.3</text>
  <text class="fig-note" x="280" y="81" text-anchor="middle">0.1</text>
  <text class="fig-note" x="88" y="72" text-anchor="middle">×</text>
  <text class="fig-note" x="205" y="72" text-anchor="middle">=</text>
  <text class="fig-note" x="44" y="118" text-anchor="middle">2 × 3</text>
  <text class="fig-note" x="148" y="118" text-anchor="middle">3 × 3</text>
  <text class="fig-note" x="254" y="118" text-anchor="middle">2 × 3</text>
  <text class="fig-note" x="150" y="142" text-anchor="middle">row 2 times column 2:</text>
  <text class="fig-text" x="150" y="160" text-anchor="middle">1·(−0.1) + 2·0.1 + 1·0.2 = 0.3</text>
</svg>
```

```html figure=gradient
<svg viewBox="0 0 300 232" role="img" aria-label="One half times X_B transpose times E gives the gradient. X_B transpose is 3 by 2, with rows 1, 1; 1, 2; 2, 1. E is 2 by 3, one row per example: minus 0.720, 0.378, 0.342 for example 1 and 0.378, minus 0.658, 0.280 for example 2. The gradient is 3 by 3, rows bias, x1, x2 and columns classes 1, 2, 3: minus 0.171, minus 0.140, 0.311; 0.018, minus 0.469, 0.451; minus 0.531, 0.049, 0.482. Highlighted: row x1 of X_B transpose, which is 1, 2, column 1 of E, and the gradient entry 0.018: 1 times minus 0.720 plus 2 times 0.378, halved.">
  <style>.gradient-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="gradient-hi" x="46" y="59" width="40" height="18" rx="3"/>
  <rect class="gradient-hi" x="112" y="47" width="42" height="38" rx="3"/>
  <path class="fig-line" d="M48 37 H44 V99 H48 M84 37 H88 V99 H84"/>
  <path class="fig-line" d="M112 46 H108 V90 H112 M246 46 H250 V90 H246"/>
  <text class="fig-note" x="22" y="72" text-anchor="middle">1/2 ×</text>
  <text class="fig-text" x="66" y="24" text-anchor="middle">X<tspan dy="3">B</tspan><tspan dy="-3">ᵀ</tspan></text>
  <text class="fig-text" x="180" y="24" text-anchor="middle">E</text>
  <text class="fig-note" x="56" y="54" text-anchor="middle">1</text>
  <text class="fig-note" x="76" y="54" text-anchor="middle">1</text>
  <text class="fig-text" x="56" y="72" text-anchor="middle">1</text>
  <text class="fig-text" x="76" y="72" text-anchor="middle">2</text>
  <text class="fig-note" x="56" y="90" text-anchor="middle">2</text>
  <text class="fig-note" x="76" y="90" text-anchor="middle">1</text>
  <text class="fig-note" x="98" y="72" text-anchor="middle">×</text>
  <text class="fig-text" x="133" y="63" text-anchor="middle">−0.720</text>
  <text class="fig-note" x="180" y="63" text-anchor="middle">0.378</text>
  <text class="fig-note" x="226" y="63" text-anchor="middle">0.342</text>
  <text class="fig-note" x="256" y="63">ex 1</text>
  <text class="fig-text" x="133" y="81" text-anchor="middle">0.378</text>
  <text class="fig-note" x="180" y="81" text-anchor="middle">−0.658</text>
  <text class="fig-note" x="226" y="81" text-anchor="middle">0.280</text>
  <text class="fig-note" x="256" y="81">ex 2</text>
  <text class="fig-note" x="20" y="166" text-anchor="middle">=</text>
  <text class="fig-note" x="100" y="130" text-anchor="middle">class 1</text>
  <text class="fig-note" x="160" y="130" text-anchor="middle">2</text>
  <text class="fig-note" x="220" y="130" text-anchor="middle">3</text>
  <rect class="gradient-hi" x="79" y="157" width="42" height="18" rx="3"/>
  <path class="fig-line" d="M74 136 H70 V196 H74 M246 136 H250 V196 H246"/>
  <text class="fig-note" x="62" y="152" text-anchor="end">bias</text>
  <text class="fig-note" x="100" y="152" text-anchor="middle">−0.171</text>
  <text class="fig-note" x="160" y="152" text-anchor="middle">−0.140</text>
  <text class="fig-note" x="220" y="152" text-anchor="middle">0.311</text>
  <text class="fig-note" x="62" y="170" text-anchor="end">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="100" y="170" text-anchor="middle">0.018</text>
  <text class="fig-note" x="160" y="170" text-anchor="middle">−0.469</text>
  <text class="fig-note" x="220" y="170" text-anchor="middle">0.451</text>
  <text class="fig-note" x="62" y="188" text-anchor="end">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="100" y="188" text-anchor="middle">−0.531</text>
  <text class="fig-note" x="160" y="188" text-anchor="middle">0.049</text>
  <text class="fig-note" x="220" y="188" text-anchor="middle">0.482</text>
  <text class="fig-text" x="8" y="130">gradient</text>
  <text class="fig-note" x="150" y="210" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"> row times class 1 column:</tspan></text>
  <text class="fig-text" x="150" y="226" text-anchor="middle">(1·(−0.72) + 2·0.378)/2 = 0.018</text>
</svg>
```

```html figure=update
<svg viewBox="0 0 300 192" role="img" aria-label="The new weights W(1) as a 3 by 3 grid, rows bias, x1, x2 and columns classes 1, 2, 3, each cell with its change from W(0). Bias row: 0.117 up 0.017, minus 0.086 up 0.014, 0.169 down 0.031. Row x1: 0.198 down 0.002, 0.147 up 0.047, minus 0.145 down 0.045. Row x2: minus 0.047 up 0.053, 0.195 down 0.005, 0.052 down 0.048. Column 1, class 1, is highlighted.">
  <style>.update-cell { fill: none; stroke: var(--muted); } .update-col { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="update-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="20">W<tspan dy="-4">(1)</tspan><tspan dy="4"></tspan>, and the change from W<tspan dy="-4">(0)</tspan><tspan dy="4"></tspan></text>
  <text class="fig-text" x="95.0" y="36" text-anchor="middle">class 1</text>
  <text class="fig-note" x="173.0" y="36" text-anchor="middle">class 2</text>
  <text class="fig-note" x="251.0" y="36" text-anchor="middle">class 3</text>
  <rect class="update-col" x="56.5" y="44.5" width="78" height="120"/>
  <text class="fig-note" x="48" y="68" text-anchor="end">bias</text>
  <text class="fig-text" x="95.0" y="61" text-anchor="middle">0.117</text>
  <text class="fig-text" x="101.0" y="77" text-anchor="middle">+0.017</text>
  <path class="fig-line" d="M73.0 79 V68" marker-end="url(#update-arrow)"/>
  <rect class="update-cell" x="134.5" y="44.5" width="78" height="40"/>
  <text class="fig-note" x="173.0" y="61" text-anchor="middle">−0.086</text>
  <text class="fig-note" x="179.0" y="77" text-anchor="middle">+0.014</text>
  <path class="fig-line" d="M151.0 79 V68" marker-end="url(#update-arrow)"/>
  <rect class="update-cell" x="212.5" y="44.5" width="78" height="40"/>
  <text class="fig-note" x="251.0" y="61" text-anchor="middle">0.169</text>
  <text class="fig-note" x="257.0" y="77" text-anchor="middle">−0.031</text>
  <path class="fig-line" d="M229.0 67 V78" marker-end="url(#update-arrow)"/>
  <text class="fig-note" x="48" y="108" text-anchor="end">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="95.0" y="101" text-anchor="middle">0.198</text>
  <text class="fig-text" x="101.0" y="117" text-anchor="middle">−0.002</text>
  <path class="fig-line" d="M73.0 107 V118" marker-end="url(#update-arrow)"/>
  <rect class="update-cell" x="134.5" y="84.5" width="78" height="40"/>
  <text class="fig-note" x="173.0" y="101" text-anchor="middle">0.147</text>
  <text class="fig-note" x="179.0" y="117" text-anchor="middle">+0.047</text>
  <path class="fig-line" d="M151.0 119 V108" marker-end="url(#update-arrow)"/>
  <rect class="update-cell" x="212.5" y="84.5" width="78" height="40"/>
  <text class="fig-note" x="251.0" y="101" text-anchor="middle">−0.145</text>
  <text class="fig-note" x="257.0" y="117" text-anchor="middle">−0.045</text>
  <path class="fig-line" d="M229.0 107 V118" marker-end="url(#update-arrow)"/>
  <text class="fig-note" x="48" y="148" text-anchor="end">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="95.0" y="141" text-anchor="middle">−0.047</text>
  <text class="fig-text" x="101.0" y="157" text-anchor="middle">+0.053</text>
  <path class="fig-line" d="M73.0 159 V148" marker-end="url(#update-arrow)"/>
  <rect class="update-cell" x="134.5" y="124.5" width="78" height="40"/>
  <text class="fig-note" x="173.0" y="141" text-anchor="middle">0.195</text>
  <text class="fig-note" x="179.0" y="157" text-anchor="middle">−0.005</text>
  <path class="fig-line" d="M151.0 147 V158" marker-end="url(#update-arrow)"/>
  <rect class="update-cell" x="212.5" y="124.5" width="78" height="40"/>
  <text class="fig-note" x="251.0" y="141" text-anchor="middle">0.052</text>
  <text class="fig-note" x="257.0" y="157" text-anchor="middle">−0.048</text>
  <path class="fig-line" d="M229.0 147 V158" marker-end="url(#update-arrow)"/>
  <text class="fig-note" x="150" y="184" text-anchor="middle">each row of changes adds to 0</text>
</svg>
```

```html figure=helped
<svg viewBox="0 0 300 188" role="img" aria-label="Bars of the chance the model gives each example's true class, before and after the step, on one scale from 0. Example 1, true class 1: 0.280 before, 0.316 after. Example 2, true class 2: 0.342 before, 0.372 after. A dashed line marks one third, the chance of a blind guess. The after bars are highlighted. The batch loss falls from 1.173 to 1.071.">
  <style>.helped-before { fill: none; stroke: var(--muted); stroke-width: 1.5; } .helped-after { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .helped-third { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; }</style>
  <text class="fig-note" x="8" y="20">example 1, true class 1</text>
  <rect class="helped-before" x="72" y="28" width="112.0" height="16" data-value="0.28" data-dim="w"/>
  <rect class="helped-after" x="72" y="50" width="126.4" height="16" data-value="0.316" data-dim="w"/>
  <text class="fig-note" x="66" y="40" text-anchor="end">before</text>
  <text class="fig-text" x="66" y="62" text-anchor="end">after</text>
  <text class="fig-note" x="292" y="40" text-anchor="end">0.280</text>
  <text class="fig-text" x="292" y="62" text-anchor="end">0.316</text>
  <text class="fig-note" x="8" y="92">example 2, true class 2</text>
  <rect class="helped-before" x="72" y="100" width="136.8" height="16" data-value="0.342" data-dim="w"/>
  <rect class="helped-after" x="72" y="122" width="148.8" height="16" data-value="0.372" data-dim="w"/>
  <text class="fig-note" x="66" y="112" text-anchor="end">before</text>
  <text class="fig-text" x="66" y="134" text-anchor="end">after</text>
  <text class="fig-note" x="292" y="112" text-anchor="end">0.342</text>
  <text class="fig-text" x="292" y="134" text-anchor="end">0.372</text>
  <path class="fig-line" d="M72 24 V144"/>
  <path class="helped-third" d="M205.3 24 V144"/>
  <text class="fig-note" x="205.3" y="158" text-anchor="middle">1/3</text>
  <text class="fig-note" x="72" y="158" text-anchor="middle">0</text>
  <text class="fig-text" x="150" y="182" text-anchor="middle">batch loss 1.173, then 1.071</text>
</svg>
```
