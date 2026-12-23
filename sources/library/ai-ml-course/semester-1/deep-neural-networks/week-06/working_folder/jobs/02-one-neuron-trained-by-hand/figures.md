## Figures

```html figure=graph
<svg viewBox="0 0 300 202" role="img" aria-label="One neuron as a computational graph, left to right. The input x and the weight w go into a multiply box, giving wx. The bias b comes up into an add box, giving z. A sigmoid box turns z into y. The target t comes up into a loss box with y, giving L. The weight and the bias are highlighted. A solid arrow above points right, labelled forward: values, then the loss. A dashed arrow below points left, labelled backward: slopes of L.">
  <style>.graph-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .graph-par { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .graph-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .graph-tip { fill: var(--accent); }</style>
  <defs><marker id="graph-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="graph-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="4" markerHeight="4" orient="auto"><path class="graph-tip" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="150" y="16" text-anchor="middle">forward: values, then the loss</text>
  <path class="fig-line" d="M20 26 H284" marker-end="url(#graph-arrow)"/>
  <path class="fig-line" d="M34.1 70.4 L52 81.7" marker-end="url(#graph-arrow)" data-to="graph-mul"/>
  <path class="fig-line" d="M34.1 105.6 L52 94.3" marker-end="url(#graph-arrow)" data-to="graph-mul"/>
  <path class="fig-line" d="M76.5 88.5 H104" marker-end="url(#graph-arrow)" data-to="graph-add"/>
  <path class="fig-line" d="M116.5 128 V101" marker-end="url(#graph-arrow)" data-to="graph-add"/>
  <path class="fig-line" d="M128.5 88.5 H152" marker-end="url(#graph-arrow)" data-to="graph-sig"/>
  <path class="fig-line" d="M212.5 88.5 H236" marker-end="url(#graph-arrow)" data-to="graph-loss"/>
  <path class="fig-line" d="M263.5 128 V101" marker-end="url(#graph-arrow)" data-to="graph-loss"/>
  <circle class="graph-node" cx="24" cy="64" r="12"/>
  <text class="fig-note" x="24" y="68" text-anchor="middle">x</text>
  <circle class="graph-par" cx="24" cy="112" r="12"/>
  <text class="fig-text" x="24" y="116" text-anchor="middle">w</text>
  <rect class="fig-box" id="graph-mul" x="52.5" y="76.5" width="24" height="24" rx="4"/>
  <text class="fig-text" x="64.5" y="92.5" text-anchor="middle">×</text>
  <text class="fig-note" x="90.5" y="80" text-anchor="middle">wx</text>
  <rect class="fig-box" id="graph-add" x="104.5" y="76.5" width="24" height="24" rx="4"/>
  <text class="fig-text" x="116.5" y="92.5" text-anchor="middle">+</text>
  <circle class="graph-par" cx="116.5" cy="140" r="12"/>
  <text class="fig-text" x="116.5" y="144" text-anchor="middle">b</text>
  <text class="fig-note" x="140.5" y="80" text-anchor="middle">z</text>
  <rect class="fig-box" id="graph-sig" x="152.5" y="76.5" width="60" height="24" rx="4"/>
  <text class="fig-note" x="182.5" y="92.5" text-anchor="middle">sigmoid</text>
  <text class="fig-note" x="224.5" y="80" text-anchor="middle">y</text>
  <rect class="fig-box" id="graph-loss" x="236.5" y="76.5" width="54" height="24" rx="4"/>
  <text class="fig-text" x="263.5" y="92.5" text-anchor="middle">loss L</text>
  <circle class="graph-node" cx="263.5" cy="140" r="12"/>
  <text class="fig-note" x="263.5" y="144" text-anchor="middle">t</text>
  <path class="graph-back" d="M284 176 H20" marker-end="url(#graph-head)"/>
  <text class="fig-note" x="150" y="196" text-anchor="middle">backward: slopes of L</text>
</svg>
```

```html figure=forward
<svg viewBox="0 0 300 200" role="img" aria-label="Three panels, one per step, each with three boxes z, y and L in a row. Panel 1, weighted sum: 0.5 times 2 plus 0.1 gives z = 1.1, highlighted; y and L are empty. Panel 2, sigmoid: sigmoid of 1.1 gives y = 0.75, highlighted. Panel 3, loss: one half of 0.75 minus 0.8, squared, gives L = 0.00125, highlighted.">
  <style>.forward-new { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="forward-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="8" y="20">1 weighted sum</text>
  <text class="fig-note" x="136.5" y="20" text-anchor="middle">z</text>
  <text class="fig-note" x="196.5" y="20" text-anchor="middle">y</text>
  <text class="fig-note" x="262.5" y="20" text-anchor="middle">L</text>
  <text class="fig-text" x="8" y="51">0.5 × 2 + 0.1</text>
  <rect class="forward-new" x="112.5" y="32.5" width="48" height="28" rx="4"/>
  <rect class="fig-box" x="172.5" y="32.5" width="48" height="28" rx="4"/>
  <rect class="fig-box" x="232.5" y="32.5" width="60" height="28" rx="4"/>
  <path class="fig-line" d="M160.5 46.5 H172" marker-end="url(#forward-arrow)"/>
  <path class="fig-line" d="M220.5 46.5 H232" marker-end="url(#forward-arrow)"/>
  <text class="fig-text" x="136.5" y="51" text-anchor="middle">1.1</text>
  <path class="fig-line" d="M8 70.5 H292"/>
  <text class="fig-note" x="8" y="84">2 sigmoid</text>
  <text class="fig-note" x="136.5" y="84" text-anchor="middle">z</text>
  <text class="fig-note" x="196.5" y="84" text-anchor="middle">y</text>
  <text class="fig-note" x="262.5" y="84" text-anchor="middle">L</text>
  <text class="fig-text" x="8" y="115">sigmoid(1.1)</text>
  <rect class="fig-box" x="112.5" y="96.5" width="48" height="28" rx="4"/>
  <rect class="forward-new" x="172.5" y="96.5" width="48" height="28" rx="4"/>
  <rect class="fig-box" x="232.5" y="96.5" width="60" height="28" rx="4"/>
  <path class="fig-line" d="M160.5 110.5 H172" marker-end="url(#forward-arrow)"/>
  <path class="fig-line" d="M220.5 110.5 H232" marker-end="url(#forward-arrow)"/>
  <text class="fig-note" x="136.5" y="115" text-anchor="middle">1.1</text>
  <text class="fig-text" x="196.5" y="115" text-anchor="middle">0.75</text>
  <path class="fig-line" d="M8 134.5 H292"/>
  <text class="fig-note" x="8" y="148">3 loss</text>
  <text class="fig-note" x="136.5" y="148" text-anchor="middle">z</text>
  <text class="fig-note" x="196.5" y="148" text-anchor="middle">y</text>
  <text class="fig-note" x="262.5" y="148" text-anchor="middle">L</text>
  <text class="fig-text" x="8" y="179">½(0.75 − 0.8)²</text>
  <rect class="fig-box" x="112.5" y="160.5" width="48" height="28" rx="4"/>
  <rect class="fig-box" x="172.5" y="160.5" width="48" height="28" rx="4"/>
  <rect class="forward-new" x="232.5" y="160.5" width="60" height="28" rx="4"/>
  <path class="fig-line" d="M160.5 174.5 H172" marker-end="url(#forward-arrow)"/>
  <path class="fig-line" d="M220.5 174.5 H232" marker-end="url(#forward-arrow)"/>
  <text class="fig-note" x="136.5" y="179" text-anchor="middle">1.1</text>
  <text class="fig-note" x="196.5" y="179" text-anchor="middle">0.75</text>
  <text class="fig-text" x="262.5" y="179" text-anchor="middle">0.00125</text>
</svg>
```

```html figure=backward
<svg viewBox="0 0 300 280" role="img" aria-label="The backward pass as boxes from bottom to top. At L, at the bottom, the slope is 1. A dashed arrow up, times y minus t, which is minus 0.05, gives minus 0.05 at y. A dashed arrow up, times y times 1 minus y, which is 0.1875, gives minus 0.009375 at z. From z two dashed arrows go up: times x = 2 gives minus 0.01875 at w; times 1 gives minus 0.009375 at b. The w and b boxes, at the top, are highlighted.">
  <style>.backward-g { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .backward-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .backward-tip { fill: var(--accent); } .backward-d { fill: var(--accent); }</style>
  <defs><marker id="backward-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="4" markerHeight="4" orient="auto"><path class="backward-tip" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="150" y="14" text-anchor="middle">slope of L, passed back up</text>
  <rect class="backward-g" id="backward-w" x="16.5" y="24.5" width="120" height="28" rx="4"/>
  <text class="fig-text" x="76.5" y="43" text-anchor="middle">at w: −0.01875</text>
  <rect class="backward-g" id="backward-b" x="164.5" y="24.5" width="120" height="28" rx="4"/>
  <text class="fig-text" x="224.5" y="43" text-anchor="middle">at b: −0.009375</text>
  <path class="backward-back" d="M130 108.5 L92 53" marker-end="url(#backward-head)" data-to="backward-w"/>
  <path class="backward-back" d="M171 108.5 L209 53" marker-end="url(#backward-head)" data-to="backward-b"/>
  <text class="fig-text backward-d" x="104" y="84" text-anchor="end">× x = 2</text>
  <text class="fig-text backward-d" x="197" y="84">× 1</text>
  <rect class="fig-box" id="backward-z" x="90.5" y="108.5" width="120" height="28" rx="4"/>
  <text class="fig-note" x="150.5" y="127" text-anchor="middle">at z: −0.009375</text>
  <path class="backward-back" d="M150.5 176.5 V137" marker-end="url(#backward-head)" data-to="backward-z"/>
  <text class="fig-text backward-d" x="162" y="154">× y(1 − y)</text>
  <text class="fig-note" x="162" y="170">y(1 − y) = 0.1875</text>
  <rect class="fig-box" id="backward-y" x="90.5" y="176.5" width="120" height="28" rx="4"/>
  <text class="fig-note" x="150.5" y="195" text-anchor="middle">at y: −0.05</text>
  <path class="backward-back" d="M150.5 244.5 V205" marker-end="url(#backward-head)" data-to="backward-y"/>
  <text class="fig-text backward-d" x="162" y="222">× (y − t)</text>
  <text class="fig-note" x="162" y="238">y − t = −0.05</text>
  <rect class="fig-box" id="backward-l" x="90.5" y="244.5" width="120" height="28" rx="4"/>
  <text class="fig-note" x="150.5" y="263" text-anchor="middle">at L: 1</text>
</svg>
```

```html figure=longer
<svg viewBox="0 0 300 152" role="img" aria-label="Two chains, aligned on the loss at the right. Top, one neuron: w, z, y, L, three links, with a dashed backward arrow under them. Bottom, a weight one layer further back: w1, z1, h, z2, y, L, five links, with a longer dashed backward arrow. The extra nodes w1, z1 and h are highlighted.">
  <style>.longer-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .longer-new { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .longer-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .longer-tip { fill: var(--accent); }</style>
  <defs><marker id="longer-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="longer-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="4" markerHeight="4" orient="auto"><path class="longer-tip" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="8" y="16">one neuron: 3 links</text>
  <path class="fig-line" d="M144 40 H168" marker-end="url(#longer-arrow)"/>
  <path class="fig-line" d="M192 40 H216" marker-end="url(#longer-arrow)"/>
  <path class="fig-line" d="M240 40 H264" marker-end="url(#longer-arrow)"/>
  <circle class="longer-node" cx="132" cy="40" r="12"/>
  <circle class="longer-node" cx="180" cy="40" r="12"/>
  <circle class="longer-node" cx="228" cy="40" r="12"/>
  <circle class="longer-node" cx="276" cy="40" r="12"/>
  <text class="fig-note" x="132" y="44" text-anchor="middle">w</text>
  <text class="fig-note" x="180" y="44" text-anchor="middle">z</text>
  <text class="fig-note" x="228" y="44" text-anchor="middle">y</text>
  <text class="fig-note" x="276" y="44" text-anchor="middle">L</text>
  <path class="longer-back" d="M276 64 H132" marker-end="url(#longer-head)"/>
  <text class="fig-note" x="8" y="92">a layer further back: 5 links</text>
  <path class="fig-line" d="M48 116 H72" marker-end="url(#longer-arrow)"/>
  <path class="fig-line" d="M96 116 H120" marker-end="url(#longer-arrow)"/>
  <path class="fig-line" d="M144 116 H168" marker-end="url(#longer-arrow)"/>
  <path class="fig-line" d="M192 116 H216" marker-end="url(#longer-arrow)"/>
  <path class="fig-line" d="M240 116 H264" marker-end="url(#longer-arrow)"/>
  <circle class="longer-new" cx="36" cy="116" r="12"/>
  <circle class="longer-new" cx="84" cy="116" r="12"/>
  <circle class="longer-new" cx="132" cy="116" r="12"/>
  <circle class="longer-node" cx="180" cy="116" r="12"/>
  <circle class="longer-node" cx="228" cy="116" r="12"/>
  <circle class="longer-node" cx="276" cy="116" r="12"/>
  <text class="fig-text" x="36" y="120" text-anchor="middle">w<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="84" y="120" text-anchor="middle">z<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="132" y="120" text-anchor="middle">h</text>
  <text class="fig-note" x="180" y="120" text-anchor="middle">z<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="228" y="120" text-anchor="middle">y</text>
  <text class="fig-note" x="276" y="120" text-anchor="middle">L</text>
  <path class="longer-back" d="M276 140 H36" marker-end="url(#longer-head)"/>
</svg>
```

```html figure=update
<svg viewBox="0 0 300 190" role="img" aria-label="A worked update in two columns, w and b. Old value: 0.5 and 0.1. Slope of L: minus 0.01875 and minus 0.009375. Step, 0.1 times the slope: minus 0.001875 and minus 0.0009375. New value, old minus step, highlighted: 0.501875 and 0.1009375. A note: a negative slope raises both.">
  <style>.update-new { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="168.5" y="20" text-anchor="middle">w</text>
  <text class="fig-text" x="252.5" y="20" text-anchor="middle">b</text>
  <path class="fig-line" d="M8 28.5 H292"/>
  <text class="fig-note" x="8" y="50">old value</text>
  <text class="fig-note" x="168.5" y="50" text-anchor="middle">0.5</text>
  <text class="fig-note" x="252.5" y="50" text-anchor="middle">0.1</text>
  <text class="fig-note" x="8" y="78">slope of L</text>
  <text class="fig-note" x="168.5" y="78" text-anchor="middle">−0.01875</text>
  <text class="fig-note" x="252.5" y="78" text-anchor="middle">−0.009375</text>
  <text class="fig-note" x="8" y="106">step = 0.1 × slope</text>
  <text class="fig-note" x="168.5" y="106" text-anchor="middle">−0.001875</text>
  <text class="fig-note" x="252.5" y="106" text-anchor="middle">−0.0009375</text>
  <text class="fig-text" x="8" y="141">new = old − step</text>
  <rect class="update-new" x="128.5" y="122.5" width="80" height="28" rx="4"/>
  <rect class="update-new" x="212.5" y="122.5" width="80" height="28" rx="4"/>
  <text class="fig-text" x="168.5" y="141" text-anchor="middle">0.501875</text>
  <text class="fig-text" x="252.5" y="141" text-anchor="middle">0.1009375</text>
  <text class="fig-note" x="8" y="176">a negative slope raises both</text>
</svg>
```
