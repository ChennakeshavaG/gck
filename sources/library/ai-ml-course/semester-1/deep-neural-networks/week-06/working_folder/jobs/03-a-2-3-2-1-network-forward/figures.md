## Figures

```html figure=net
<svg viewBox="0 0 300 252" role="img" aria-label="The 2-3-2-1 network drawn left to right. Inputs x1 = 0.5 and x2 = 0.8. Layer A has neurons a1, a2, a3 with biases 0.1, -0.1, 0.2. Weights from x1 to a1, a2, a3: 0.2, -0.4, 0.3; from x2: 0.5, 0.1, -0.2. Layer B has neurons b1, b2 with biases 0.05 and -0.05. Weights from a1 to b1, b2: 0.3, -0.2; from a2: 0.1, 0.4; from a3: -0.5, 0.2. The output neuron o has bias 0.1 and weights 0.6 from b1 and -0.3 from b2. The target is 0.9. The hidden layers are highlighted.">
  <style>.net-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .net-hid { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .net-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .net-back { fill: var(--bg); } .net-tag { fill: var(--bg); stroke: var(--muted); }</style>
  <defs><marker id="net-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="44" y="16" text-anchor="middle">input</text>
  <text class="fig-text" x="116" y="16" text-anchor="middle">layer A</text>
  <text class="fig-text" x="204" y="16" text-anchor="middle">layer B</text>
  <text class="fig-text" x="272" y="16" text-anchor="middle">output</text>
  <path class="net-wire" d="M54.6 77.1 L105.4 62.9 M53.0 86.3 L107.0 123.7 M49.7 89.4 L110.3 190.6 M49.7 170.6 L110.3 69.4 M53.0 173.7 L107.0 136.3 M54.6 182.9 L105.4 197.1 M126.2 64.1 L193.8 90.9 M123.1 68.4 L196.9 156.6 M126.2 125.9 L193.8 99.1 M126.2 134.1 L193.8 160.9 M123.1 191.6 L196.9 103.4 M126.2 195.9 L193.8 169.1 M213.8 100.0 L262.2 125.0 M213.8 160.0 L262.2 135.0"/>
  <circle class="net-node" cx="44" cy="80" r="11"/>
  <circle class="net-node" cx="44" cy="180" r="11"/>
  <circle class="net-node" cx="272" cy="130" r="11"/>
  <circle class="net-hid" cx="116" cy="60" r="11"/>
  <circle class="net-hid" cx="116" cy="130" r="11"/>
  <circle class="net-hid" cx="116" cy="200" r="11"/>
  <circle class="net-hid" cx="204" cy="95" r="11"/>
  <circle class="net-hid" cx="204" cy="165" r="11"/>
  <rect class="net-back" x="58.0" y="65.8" width="23.8" height="15"/>
  <rect class="net-back" x="54.7" y="91.0" width="30.4" height="15"/>
  <rect class="net-back" x="58.0" y="116.2" width="23.8" height="15"/>
  <rect class="net-back" x="58.0" y="129.8" width="23.8" height="15"/>
  <rect class="net-back" x="58.0" y="155.0" width="23.8" height="15"/>
  <rect class="net-back" x="59.0" y="181.4" width="30.4" height="15"/>
  <rect class="net-back" x="135.8" y="65.6" width="23.8" height="15"/>
  <rect class="net-back" x="132.5" y="90.8" width="30.4" height="15"/>
  <rect class="net-back" x="135.8" y="110.4" width="23.8" height="15"/>
  <rect class="net-back" x="135.8" y="135.6" width="23.8" height="15"/>
  <rect class="net-back" x="132.5" y="155.2" width="30.4" height="15"/>
  <rect class="net-back" x="135.8" y="180.4" width="23.8" height="15"/>
  <rect class="net-back" x="229.5" y="107.2" width="23.8" height="15"/>
  <rect class="net-back" x="226.2" y="138.8" width="30.4" height="15"/>
  <rect class="net-tag" x="102.6" y="32.0" width="27.8" height="15" rx="3"/>
  <rect class="net-tag" x="99.3" y="102.0" width="34.4" height="15" rx="3"/>
  <rect class="net-tag" x="102.6" y="172.0" width="27.8" height="15" rx="3"/>
  <rect class="net-tag" x="187.3" y="67.0" width="34.4" height="15" rx="3"/>
  <rect class="net-tag" x="184.0" y="137.0" width="41.0" height="15" rx="3"/>
  <rect class="net-tag" x="258.6" y="102.0" width="27.8" height="15" rx="3"/>
  <text class="fig-note" x="69.9" y="76.8" text-anchor="middle">0.2</text>
  <text class="fig-note" x="69.9" y="102.0" text-anchor="middle">−0.4</text>
  <text class="fig-note" x="69.9" y="127.2" text-anchor="middle">0.3</text>
  <text class="fig-note" x="69.9" y="140.8" text-anchor="middle">0.5</text>
  <text class="fig-note" x="69.9" y="166.0" text-anchor="middle">0.1</text>
  <text class="fig-note" x="74.2" y="192.4" text-anchor="middle">−0.2</text>
  <text class="fig-note" x="147.7" y="76.6" text-anchor="middle">0.3</text>
  <text class="fig-note" x="147.7" y="101.8" text-anchor="middle">−0.2</text>
  <text class="fig-note" x="147.7" y="121.4" text-anchor="middle">0.1</text>
  <text class="fig-note" x="147.7" y="146.6" text-anchor="middle">0.4</text>
  <text class="fig-note" x="147.7" y="166.2" text-anchor="middle">−0.5</text>
  <text class="fig-note" x="147.7" y="191.4" text-anchor="middle">0.2</text>
  <text class="fig-note" x="241.4" y="118.2" text-anchor="middle">0.6</text>
  <text class="fig-note" x="241.4" y="149.8" text-anchor="middle">−0.3</text>
  <text class="fig-note" x="116.0" y="43.0" text-anchor="middle">0.1</text>
  <text class="fig-note" x="116.0" y="113.0" text-anchor="middle">−0.1</text>
  <text class="fig-note" x="116.0" y="183.0" text-anchor="middle">0.2</text>
  <text class="fig-note" x="204.0" y="78.0" text-anchor="middle">0.05</text>
  <text class="fig-note" x="204.0" y="148.0" text-anchor="middle">−0.05</text>
  <text class="fig-note" x="272.0" y="113.0" text-anchor="middle">0.1</text>
  <text class="fig-note" x="43" y="84" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="43" y="184" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="115" y="64" text-anchor="middle">a<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="115" y="134" text-anchor="middle">a<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="115" y="204" text-anchor="middle">a<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="203" y="99" text-anchor="middle">b<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="203" y="169" text-anchor="middle">b<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="272" y="134" text-anchor="middle">o</text>
  <text class="fig-note" x="28" y="84" text-anchor="end">0.5</text>
  <text class="fig-note" x="28" y="184" text-anchor="end">0.8</text>
  <text class="fig-note" x="272" y="163" text-anchor="middle">target</text>
  <text class="fig-text" x="272" y="177" text-anchor="middle">0.9</text>
  <path class="fig-line" d="M44 228 H272" marker-end="url(#net-arrow)"/>
  <text class="fig-note" x="158" y="246" text-anchor="middle">forward</text>
</svg>
```

```html figure=params
<svg viewBox="0 0 300 146" role="img" aria-label="The parameters of the 2-3-2-1 network as three blocks, one row per neuron. Layer A: a grid of 3 rows and 2 columns of weights and a column of 3 biases, 9 in all. Layer B: 2 rows and 3 columns of weights and a column of 2 biases, 8 in all. Output: 1 row of 2 weights and 1 bias, 3 in all. Total 20.">
  <style>.params-w { fill: var(--surface); stroke: var(--muted); } .params-b { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); }</style>
  <text class="fig-text" x="46" y="18" text-anchor="middle">layer A</text>
  <text class="fig-note" x="32" y="37" text-anchor="middle">W</text>
  <text class="fig-note" x="70" y="37" text-anchor="middle">b</text>
  <g data-count="9">
    <rect class="params-w" data-item x="12.5" y="44.5" width="20" height="16"/>
    <rect class="params-w" data-item x="32.5" y="44.5" width="20" height="16"/>
    <rect class="params-b" data-item x="60.5" y="44.5" width="20" height="16"/>
    <rect class="params-w" data-item x="12.5" y="60.5" width="20" height="16"/>
    <rect class="params-w" data-item x="32.5" y="60.5" width="20" height="16"/>
    <rect class="params-b" data-item x="60.5" y="60.5" width="20" height="16"/>
    <rect class="params-w" data-item x="12.5" y="76.5" width="20" height="16"/>
    <rect class="params-w" data-item x="32.5" y="76.5" width="20" height="16"/>
    <rect class="params-b" data-item x="60.5" y="76.5" width="20" height="16"/>
  </g>
  <text class="fig-note" x="46" y="110" text-anchor="middle">6 + 3 = 9</text>
  <text class="fig-text" x="150" y="18" text-anchor="middle">layer B</text>
  <text class="fig-note" x="136" y="37" text-anchor="middle">W</text>
  <text class="fig-note" x="184" y="37" text-anchor="middle">b</text>
  <g data-count="8">
    <rect class="params-w" data-item x="106.5" y="44.5" width="20" height="16"/>
    <rect class="params-w" data-item x="126.5" y="44.5" width="20" height="16"/>
    <rect class="params-w" data-item x="146.5" y="44.5" width="20" height="16"/>
    <rect class="params-b" data-item x="174.5" y="44.5" width="20" height="16"/>
    <rect class="params-w" data-item x="106.5" y="60.5" width="20" height="16"/>
    <rect class="params-w" data-item x="126.5" y="60.5" width="20" height="16"/>
    <rect class="params-w" data-item x="146.5" y="60.5" width="20" height="16"/>
    <rect class="params-b" data-item x="174.5" y="60.5" width="20" height="16"/>
  </g>
  <text class="fig-note" x="150" y="110" text-anchor="middle">6 + 2 = 8</text>
  <text class="fig-text" x="254" y="18" text-anchor="middle">output</text>
  <text class="fig-note" x="240" y="37" text-anchor="middle">W</text>
  <text class="fig-note" x="278" y="37" text-anchor="middle">b</text>
  <g data-count="3">
    <rect class="params-w" data-item x="220.5" y="44.5" width="20" height="16"/>
    <rect class="params-w" data-item x="240.5" y="44.5" width="20" height="16"/>
    <rect class="params-b" data-item x="268.5" y="44.5" width="20" height="16"/>
  </g>
  <text class="fig-note" x="254" y="110" text-anchor="middle">2 + 1 = 3</text>
  <text class="fig-text" x="150" y="136" text-anchor="middle">total 20</text>
</svg>
```

```html figure=shapes
<svg viewBox="0 0 300 228" role="img" aria-label="The forward pass as a chain of four boxes, top to bottom: the input x, a column of 2 by 1; h[1], layer A, 3 by 1; h[2], layer B, 2 by 1; y-hat, the output, 1 by 1. Each arrow is one layer: W[1] of shape 3 by 2 and 3 biases, then W[2] of 2 by 3 and 2 biases, then W[3] of 1 by 2 and 1 bias, each followed by the sigmoid.">
  <defs><marker id="shapes-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="shapes-b0" x="16.5" y="8.5" width="104" height="26" rx="4"/>
  <text class="fig-note" x="68.0" y="25" text-anchor="middle">x = h<tspan dy="-4">[0]</tspan><tspan dy="4"></tspan></text>
  <text class="fig-text" x="134" y="25">2 x 1</text>
  <path class="fig-line" d="M68.0 34.5 V70.5" marker-end="url(#shapes-arrow)" data-to="shapes-b1"/>
  <text class="fig-note" x="78.0" y="56.5">W<tspan dy="-4">[1]</tspan><tspan dy="4"></tspan> 3 x 2, 3 biases, sigmoid</text>
  <rect class="fig-box" id="shapes-b1" x="16.5" y="70.5" width="104" height="26" rx="4"/>
  <text class="fig-note" x="68.0" y="87" text-anchor="middle">h<tspan dy="-4">[1]</tspan><tspan dy="4"></tspan></text>
  <text class="fig-text" x="134" y="87">3 x 1</text>
  <path class="fig-line" d="M68.0 96.5 V132.5" marker-end="url(#shapes-arrow)" data-to="shapes-b2"/>
  <text class="fig-note" x="78.0" y="118.5">W<tspan dy="-4">[2]</tspan><tspan dy="4"></tspan> 2 x 3, 2 biases, sigmoid</text>
  <rect class="fig-box" id="shapes-b2" x="16.5" y="132.5" width="104" height="26" rx="4"/>
  <text class="fig-note" x="68.0" y="149" text-anchor="middle">h<tspan dy="-4">[2]</tspan><tspan dy="4"></tspan></text>
  <text class="fig-text" x="134" y="149">2 x 1</text>
  <path class="fig-line" d="M68.0 158.5 V194.5" marker-end="url(#shapes-arrow)" data-to="shapes-b3"/>
  <text class="fig-note" x="78.0" y="180.5">W<tspan dy="-4">[3]</tspan><tspan dy="4"></tspan> 1 x 2, 1 bias, sigmoid</text>
  <rect class="fig-box fig-focus" id="shapes-b3" x="16.5" y="194.5" width="104" height="26" rx="4"/>
  <text class="fig-note" x="68.0" y="211" text-anchor="middle">ŷ = h<tspan dy="-4">[3]</tspan><tspan dy="4"></tspan></text>
  <text class="fig-text" x="134" y="211">1 x 1</text>
</svg>
```

```html figure=forward
<svg viewBox="0 0 300 404" role="img" aria-label="The forward pass in three panels. Panel 1: inputs 0.5 and 0.8 give layer A z values 0.600, -0.220, 0.190 and outputs 0.646, 0.445, 0.547. Panel 2: those three outputs are the inputs of layer B, whose z values are 0.015 and 0.108 and outputs 0.504 and 0.527. Panel 3: those two are the inputs of the output neuron, z 0.244, output 0.561, against a target of 0.9.">
  <style>.forward-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .forward-new { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .forward-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; }</style>
  <text class="fig-text" x="8" y="20">1  layer A</text>
  <path class="forward-wire" d="M106.8 61.8 L185.2 46.2 M106.8 66.2 L185.2 81.8 M105.4 69.7 L186.6 118.3 M105.4 98.3 L186.6 49.7 M106.8 101.8 L185.2 86.2 M106.8 106.2 L185.2 121.8"/>
  <circle class="forward-node" cx="96" cy="64" r="11"/>
  <text class="fig-note" x="95" y="68" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="79" y="68" text-anchor="end">0.5</text>
  <circle class="forward-node" cx="96" cy="104" r="11"/>
  <text class="fig-note" x="95" y="108" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="79" y="108" text-anchor="end">0.8</text>
  <circle class="forward-new" cx="196" cy="44" r="11"/>
  <text class="fig-text" x="195" y="48" text-anchor="middle">a<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="213" y="43">0.646</text>
  <text class="fig-note" x="213" y="57">z 0.600</text>
  <circle class="forward-new" cx="196" cy="84" r="11"/>
  <text class="fig-text" x="195" y="88" text-anchor="middle">a<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="213" y="83">0.445</text>
  <text class="fig-note" x="213" y="97">z −0.220</text>
  <circle class="forward-new" cx="196" cy="124" r="11"/>
  <text class="fig-text" x="195" y="128" text-anchor="middle">a<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="213" y="123">0.547</text>
  <text class="fig-note" x="213" y="137">z 0.190</text>
  <text class="fig-text" x="8" y="162">2  layer B</text>
  <path class="forward-wire" d="M106.8 188.2 L185.2 203.8 M105.4 191.7 L186.6 240.3 M106.8 223.8 L185.2 208.2 M106.8 228.2 L185.2 243.8 M105.4 260.3 L186.6 211.7 M106.8 263.8 L185.2 248.2"/>
  <circle class="forward-node" cx="96" cy="186" r="11"/>
  <text class="fig-note" x="95" y="190" text-anchor="middle">a<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="79" y="190" text-anchor="end">0.646</text>
  <circle class="forward-node" cx="96" cy="226" r="11"/>
  <text class="fig-note" x="95" y="230" text-anchor="middle">a<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="79" y="230" text-anchor="end">0.445</text>
  <circle class="forward-node" cx="96" cy="266" r="11"/>
  <text class="fig-note" x="95" y="270" text-anchor="middle">a<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="79" y="270" text-anchor="end">0.547</text>
  <circle class="forward-new" cx="196" cy="206" r="11"/>
  <text class="fig-text" x="195" y="210" text-anchor="middle">b<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="213" y="205">0.504</text>
  <text class="fig-note" x="213" y="219">z 0.015</text>
  <circle class="forward-new" cx="196" cy="246" r="11"/>
  <text class="fig-text" x="195" y="250" text-anchor="middle">b<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="213" y="245">0.527</text>
  <text class="fig-note" x="213" y="259">z 0.108</text>
  <text class="fig-text" x="8" y="304">3  output</text>
  <path class="forward-wire" d="M106.8 330.2 L185.2 345.8 M106.8 365.8 L185.2 350.2"/>
  <circle class="forward-node" cx="96" cy="328" r="11"/>
  <text class="fig-note" x="95" y="332" text-anchor="middle">b<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="79" y="332" text-anchor="end">0.504</text>
  <circle class="forward-node" cx="96" cy="368" r="11"/>
  <text class="fig-note" x="95" y="372" text-anchor="middle">b<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="79" y="372" text-anchor="end">0.527</text>
  <circle class="forward-new" cx="196" cy="348" r="11"/>
  <text class="fig-text" x="196" y="352" text-anchor="middle">o</text>
  <text class="fig-text" x="213" y="347">0.561</text>
  <text class="fig-note" x="213" y="361">z 0.244</text>
  <text class="fig-note" x="213" y="379">target 0.9</text>
</svg>
```

```html figure=batch
<svg viewBox="0 0 300 206" role="img" aria-label="Layer A for a batch of two examples. X times the transpose of W[1] gives rows 0.5, -0.12, -0.01 and 0.3, -0.38, 0.26. The bias row 0.1, -0.1, 0.2 is added to both rows; the second copy is highlighted. The result Z has rows 0.6, -0.22, 0.19 and 0.4, -0.48, 0.46.">
  <style>.batch-copy { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); }</style>
  <text class="fig-note" x="124.0" y="18" text-anchor="middle">a<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="164.0" y="18" text-anchor="middle">a<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="204.0" y="18" text-anchor="middle">a<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="94" y="52" text-anchor="end">X times W<tspan dy="-4">T</tspan><tspan dy="4"></tspan></text>
  <rect class="fig-box" x="104.5" y="28.5" width="40" height="20"/>
  <text class="fig-note" x="124.0" y="42" text-anchor="middle">0.5</text>
  <rect class="fig-box" x="144.5" y="28.5" width="40" height="20"/>
  <text class="fig-note" x="164.0" y="42" text-anchor="middle">−0.12</text>
  <rect class="fig-box" x="184.5" y="28.5" width="40" height="20"/>
  <text class="fig-note" x="204.0" y="42" text-anchor="middle">−0.01</text>
  <text class="fig-note" x="234" y="42">example 1</text>
  <rect class="fig-box" x="104.5" y="48.5" width="40" height="20"/>
  <text class="fig-note" x="124.0" y="62" text-anchor="middle">0.3</text>
  <rect class="fig-box" x="144.5" y="48.5" width="40" height="20"/>
  <text class="fig-note" x="164.0" y="62" text-anchor="middle">−0.38</text>
  <rect class="fig-box" x="184.5" y="48.5" width="40" height="20"/>
  <text class="fig-note" x="204.0" y="62" text-anchor="middle">0.26</text>
  <text class="fig-note" x="234" y="62">example 2</text>
  <text class="fig-text" x="94" y="114" text-anchor="end">plus bias</text>
  <rect class="fig-box" x="104.5" y="90.5" width="40" height="20"/>
  <text class="fig-note" x="124.0" y="104" text-anchor="middle">0.1</text>
  <rect class="fig-box" x="144.5" y="90.5" width="40" height="20"/>
  <text class="fig-note" x="164.0" y="104" text-anchor="middle">−0.1</text>
  <rect class="fig-box" x="184.5" y="90.5" width="40" height="20"/>
  <text class="fig-note" x="204.0" y="104" text-anchor="middle">0.2</text>
  <text class="fig-note" x="234" y="104">bias</text>
  <rect class="batch-copy" x="104.5" y="110.5" width="40" height="20"/>
  <text class="fig-text" x="124.0" y="124" text-anchor="middle">0.1</text>
  <rect class="batch-copy" x="144.5" y="110.5" width="40" height="20"/>
  <text class="fig-text" x="164.0" y="124" text-anchor="middle">−0.1</text>
  <rect class="batch-copy" x="184.5" y="110.5" width="40" height="20"/>
  <text class="fig-text" x="204.0" y="124" text-anchor="middle">0.2</text>
  <text class="fig-text" x="234" y="124">same bias</text>
  <text class="fig-text" x="94" y="176" text-anchor="end">equals Z</text>
  <rect class="fig-box" x="104.5" y="152.5" width="40" height="20"/>
  <text class="fig-text" x="124.0" y="166" text-anchor="middle">0.6</text>
  <rect class="fig-box" x="144.5" y="152.5" width="40" height="20"/>
  <text class="fig-text" x="164.0" y="166" text-anchor="middle">−0.22</text>
  <rect class="fig-box" x="184.5" y="152.5" width="40" height="20"/>
  <text class="fig-text" x="204.0" y="166" text-anchor="middle">0.19</text>
  <text class="fig-note" x="234" y="166">example 1</text>
  <rect class="fig-box" x="104.5" y="172.5" width="40" height="20"/>
  <text class="fig-text" x="124.0" y="186" text-anchor="middle">0.4</text>
  <rect class="fig-box" x="144.5" y="172.5" width="40" height="20"/>
  <text class="fig-text" x="164.0" y="186" text-anchor="middle">−0.48</text>
  <rect class="fig-box" x="184.5" y="172.5" width="40" height="20"/>
  <text class="fig-text" x="204.0" y="186" text-anchor="middle">0.46</text>
  <text class="fig-note" x="234" y="186">example 2</text>
</svg>
```
