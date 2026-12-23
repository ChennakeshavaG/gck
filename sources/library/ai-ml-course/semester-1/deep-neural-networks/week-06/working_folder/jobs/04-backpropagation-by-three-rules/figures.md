## Figures

```html figure=whole
<svg viewBox="0 0 300 396" role="img" aria-label="The 2-3-2-1 network drawn twice, one panel above the other. Panel 1, forward: inputs 0.5 and 0.8; layer A outputs 0.646, 0.445 and 0.547; layer B outputs 0.504 and 0.527; output 0.561 against target 0.9, loss 0.0576. A solid arrow under it points forward. Panel 2, backward, with the hidden and output neurons highlighted: error terms d of -0.0836 at the output, -0.0125 and 0.00625 in layer B, and -0.00115, 0.00031 and 0.00186 in layer A. A dashed arrow under it points backward, from output to input.">
  <style>.whole-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .whole-err { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .whole-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .whole-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .whole-tip { fill: var(--accent); }</style>
  <defs><marker id="whole-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="whole-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="whole-tip" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="28" y="14" text-anchor="middle">input</text>
  <text class="fig-note" x="108" y="14" text-anchor="middle">layer A</text>
  <text class="fig-note" x="188" y="14" text-anchor="middle">layer B</text>
  <text class="fig-note" x="268" y="14" text-anchor="middle">output</text>
  <path class="whole-wire" d="M37.6 69.1 L98.4 50.9 M37.6 74.9 L98.4 93.1 M35.4 78.7 L100.6 137.3 M35.4 113.3 L100.6 54.7 M37.6 117.1 L98.4 98.9 M37.6 122.9 L98.4 141.1 M117.6 50.9 L178.4 69.1 M115.4 54.7 L180.6 113.3 M117.6 93.1 L178.4 74.9 M117.6 98.9 L178.4 117.1 M115.4 137.3 L180.6 78.7 M117.6 141.1 L178.4 122.9 M197.6 74.9 L258.4 93.1 M197.6 117.1 L258.4 98.9"/>
  <circle class="whole-node" cx="28" cy="72" r="10"/>
  <text class="fig-note" x="28" y="75.5" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-node" cx="28" cy="120" r="10"/>
  <text class="fig-note" x="28" y="123.5" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-node" cx="108" cy="48" r="10"/>
  <text class="fig-note" x="108" y="51.5" text-anchor="middle">a<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-node" cx="108" cy="96" r="10"/>
  <text class="fig-note" x="108" y="99.5" text-anchor="middle">a<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-node" cx="108" cy="144" r="10"/>
  <text class="fig-note" x="108" y="147.5" text-anchor="middle">a<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-node" cx="188" cy="72" r="10"/>
  <text class="fig-note" x="188" y="75.5" text-anchor="middle">b<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-node" cx="188" cy="120" r="10"/>
  <text class="fig-note" x="188" y="123.5" text-anchor="middle">b<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-node" cx="268" cy="96" r="10"/>
  <text class="fig-note" x="268" y="99.5" text-anchor="middle">o</text>
  <text class="fig-note" x="28" y="58" text-anchor="middle">0.5</text>
  <text class="fig-note" x="28" y="144" text-anchor="middle">0.8</text>
  <text class="fig-note" x="108" y="34" text-anchor="middle">0.646</text>
  <text class="fig-note" x="108" y="82" text-anchor="middle">0.445</text>
  <text class="fig-note" x="108" y="168" text-anchor="middle">0.547</text>
  <text class="fig-note" x="188" y="58" text-anchor="middle">0.504</text>
  <text class="fig-note" x="188" y="144" text-anchor="middle">0.527</text>
  <text class="fig-note" x="268" y="82" text-anchor="middle">0.561</text>
  <text class="fig-note" x="292" y="120" text-anchor="end">t = 0.9</text>
  <text class="fig-text" x="292" y="134" text-anchor="end">L = 0.0576</text>
  <path class="fig-line" d="M28 182 H268" marker-end="url(#whole-arrow)"/>
  <text class="fig-note" x="148" y="198" text-anchor="middle">1  forward: outputs</text>
  <path class="whole-wire" d="M37.6 259.1 L98.4 240.9 M37.6 264.9 L98.4 283.1 M35.4 268.7 L100.6 327.3 M35.4 303.3 L100.6 244.7 M37.6 307.1 L98.4 288.9 M37.6 312.9 L98.4 331.1 M117.6 240.9 L178.4 259.1 M115.4 244.7 L180.6 303.3 M117.6 283.1 L178.4 264.9 M117.6 288.9 L178.4 307.1 M115.4 327.3 L180.6 268.7 M117.6 331.1 L178.4 312.9 M197.6 264.9 L258.4 283.1 M197.6 307.1 L258.4 288.9"/>
  <circle class="whole-node" cx="28" cy="262" r="10"/>
  <text class="fig-note" x="28" y="265.5" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-node" cx="28" cy="310" r="10"/>
  <text class="fig-note" x="28" y="313.5" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-err" cx="108" cy="238" r="10"/>
  <text class="fig-text" x="108" y="241.5" text-anchor="middle">a<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-err" cx="108" cy="286" r="10"/>
  <text class="fig-text" x="108" y="289.5" text-anchor="middle">a<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-err" cx="108" cy="334" r="10"/>
  <text class="fig-text" x="108" y="337.5" text-anchor="middle">a<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-err" cx="188" cy="262" r="10"/>
  <text class="fig-text" x="188" y="265.5" text-anchor="middle">b<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-err" cx="188" cy="310" r="10"/>
  <text class="fig-text" x="188" y="313.5" text-anchor="middle">b<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-err" cx="268" cy="286" r="10"/>
  <text class="fig-text" x="268" y="289.5" text-anchor="middle">o</text>
  <text class="fig-note" x="108" y="224" text-anchor="middle">−0.00115</text>
  <text class="fig-note" x="108" y="272" text-anchor="middle">0.00031</text>
  <text class="fig-note" x="108" y="358" text-anchor="middle">0.00186</text>
  <text class="fig-note" x="188" y="248" text-anchor="middle">−0.0125</text>
  <text class="fig-note" x="188" y="334" text-anchor="middle">0.00625</text>
  <text class="fig-text" x="268" y="272" text-anchor="middle">−0.0836</text>
  <path class="whole-back" d="M268 372 H30" marker-end="url(#whole-head)"/>
  <text class="fig-note" x="148" y="388" text-anchor="middle">2  backward: error terms d</text>
</svg>
```

```html figure=hidden
<svg viewBox="0 0 300 186" role="img" aria-label="Rule 2 at neuron a1, highlighted on the left, with output 0.646. Two dashed arrows come back to it from the right: from b1, whose d is -0.0125, multiplied by the weight 0.3, and from b2, whose d is 0.00625, multiplied by the weight -0.2. Under a1: the sum is -0.00501; times the slope 0.229 it gives d = -0.00115 for a1.">
  <style>.hidden-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .hidden-focus { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .hidden-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .hidden-tip { fill: var(--accent); }</style>
  <defs><marker id="hidden-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="hidden-tip" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="hidden-back" d="M224.6 43.7 L75.4 92.3" marker-end="url(#hidden-head)"/>
  <path class="hidden-back" d="M224.5 144.5 L75.5 99.5" marker-end="url(#hidden-head)"/>
  <circle class="hidden-focus" cx="64" cy="96" r="12"/>
  <circle class="hidden-node" cx="236" cy="40" r="12"/>
  <circle class="hidden-node" cx="236" cy="148" r="12"/>
  <text class="fig-text" x="64" y="99.5" text-anchor="middle">a<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="236" y="43.5" text-anchor="middle">b<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="236" y="151.5" text-anchor="middle">b<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="236" y="18" text-anchor="middle">d = −0.0125</text>
  <text class="fig-note" x="236" y="176" text-anchor="middle">d = 0.00625</text>
  <text class="fig-note" x="148" y="54" text-anchor="middle">× 0.3</text>
  <text class="fig-note" x="143" y="142" text-anchor="middle">× −0.2</text>
  <text class="fig-note" x="64" y="76" text-anchor="middle">out = 0.646</text>
  <text class="fig-note" x="16" y="128">sum = −0.00501</text>
  <text class="fig-note" x="16" y="146">× slope 0.229</text>
  <text class="fig-text" x="16" y="166">d = −0.00115</text>
</svg>
```

```html figure=changes
<svg viewBox="0 0 300 192" role="img" aria-label="Bars showing how much each of the 20 parameters changed in one update, all on one scale, up for an increase. Into o: the weights from b1 and b2 and the bias rise by 0.021, 0.022 and 0.042. Into layer B: the four parameters of b1 rise and the four of b2 fall, at most 0.0063. Into layer A: the changes, at most 0.00093, are too small to see.">
  <style>.changes-bar { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="58">into o</text>
  <path class="fig-line" d="M84 60 H292"/>
  <rect class="changes-bar" x="88" y="39.86" width="10" height="20.14" data-value="0.021045" data-dim="h"/>
  <rect class="changes-bar" x="104" y="38.92" width="10" height="21.08" data-value="0.022024" data-dim="h"/>
  <rect class="changes-bar" x="120" y="20.01" width="10" height="39.99" data-value="0.041786" data-dim="h"/>
  <text class="fig-note" x="109.0" y="76" text-anchor="middle">o</text>
  <text class="fig-note" x="8" y="74">max 0.042</text>
  <text class="fig-text" x="8" y="114">into B</text>
  <path class="fig-line" d="M84 116 H292"/>
  <rect class="changes-bar" x="88" y="112.13" width="10" height="3.87" data-value="0.004047" data-dim="h"/>
  <rect class="changes-bar" x="104" y="113.33" width="10" height="2.67" data-value="0.002790" data-dim="h"/>
  <rect class="changes-bar" x="120" y="112.72" width="10" height="3.28" data-value="0.003431" data-dim="h"/>
  <rect class="changes-bar" x="136" y="110.00" width="10" height="6.00" data-value="0.006267" data-dim="h"/>
  <text class="fig-note" x="117.0" y="132" text-anchor="middle">b<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <rect class="changes-bar" x="162" y="116.00" width="10" height="1.93" data-value="-0.002017" data-dim="h"/>
  <rect class="changes-bar" x="178" y="116.00" width="10" height="1.33" data-value="-0.001391" data-dim="h"/>
  <rect class="changes-bar" x="194" y="116.00" width="10" height="1.64" data-value="-0.001710" data-dim="h"/>
  <rect class="changes-bar" x="210" y="116.00" width="10" height="2.99" data-value="-0.003125" data-dim="h"/>
  <text class="fig-note" x="191.0" y="132" text-anchor="middle">b<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="8" y="130">max 0.0063</text>
  <text class="fig-text" x="8" y="162">into A</text>
  <path class="fig-line" d="M84 164 H292"/>
  <rect class="changes-bar" x="88" y="163.73" width="10" height="0.27" data-value="0.000287" data-dim="h"/>
  <rect class="changes-bar" x="104" y="163.56" width="10" height="0.44" data-value="0.000459" data-dim="h"/>
  <rect class="changes-bar" x="120" y="163.45" width="10" height="0.55" data-value="0.000573" data-dim="h"/>
  <text class="fig-note" x="109.0" y="180" text-anchor="middle">a<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <rect class="changes-bar" x="146" y="164.00" width="10" height="0.07" data-value="-0.000077" data-dim="h"/>
  <rect class="changes-bar" x="162" y="164.00" width="10" height="0.12" data-value="-0.000123" data-dim="h"/>
  <rect class="changes-bar" x="178" y="164.00" width="10" height="0.15" data-value="-0.000154" data-dim="h"/>
  <text class="fig-note" x="167.0" y="180" text-anchor="middle">a<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <rect class="changes-bar" x="204" y="164.00" width="10" height="0.45" data-value="-0.000466" data-dim="h"/>
  <rect class="changes-bar" x="220" y="164.00" width="10" height="0.71" data-value="-0.000745" data-dim="h"/>
  <rect class="changes-bar" x="236" y="164.00" width="10" height="0.89" data-value="-0.000931" data-dim="h"/>
  <text class="fig-note" x="225.0" y="180" text-anchor="middle">a<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="8" y="178">max 0.00093</text>
</svg>
```

```html figure=cost
<svg viewBox="0 0 300 96" role="img" aria-label="Two rows of small squares, each square one pass through the network. Nudging each of 20 parameters: 21 forward passes. Backpropagation, highlighted: 1 forward pass and 1 backward pass of about the same size, about 2 forward passes of work.">
  <style>.cost-fwd { fill: var(--surface); stroke: var(--muted); } .cost-bp { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); } .cost-back { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-dasharray: 2 2; }</style>
  <text class="fig-note" x="14" y="18">nudging: 21 forward passes</text>
  <g data-count="21">
    <rect class="cost-fwd" x="14.0" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="26.4" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="38.8" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="51.2" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="63.6" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="76.0" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="88.4" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="100.8" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="113.2" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="125.6" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="138.0" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="150.4" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="162.8" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="175.2" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="187.6" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="200.0" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="212.4" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="224.8" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="237.2" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="249.6" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="262.0" y="26.5" width="11" height="11" data-item=""/>
  </g>
  <text class="fig-text" x="14" y="64">backpropagation</text>
  <rect class="cost-bp" x="14" y="72.5" width="11" height="11"/>
  <rect class="cost-back" x="26.4" y="72.5" width="11" height="11"/>
  <text class="fig-note" x="46" y="82">forward + backward: about 2</text>
</svg>
```
