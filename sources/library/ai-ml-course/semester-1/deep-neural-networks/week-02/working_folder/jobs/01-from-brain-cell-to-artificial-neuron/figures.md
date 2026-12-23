## Figures

```html figure=cell
<svg viewBox="0 0 300 176" role="img" aria-label="A brain cell drawn left to right. Branching dendrites on the left lead into a round cell body, the soma, with a nucleus. A long axon runs right from the cell body and splits into three ends, each with a small knob. The knobs sit just short of the dendrites of the next neuron, drawn faintly at the right edge; these junctions are the synapses. An arrow under the drawing points right: the signal flows from the dendrites through the cell body and along the axon.">
  <style>.cell-ink { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; } .cell-soma { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .cell-nuc { fill: var(--muted); } .cell-next { fill: none; stroke: var(--muted); stroke-opacity: 0.5; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; } .cell-knob { fill: var(--muted); }</style>
  <defs><marker id="cell-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="cell-ink" d="M74.7 66 L50 50 L28 36 M50 50 L36 56 M28 36 L14 36 M28 36 L24 22 M72 76 L44 78 L16 72 M44 78 L22 90 M74.7 86 L54 104 L34 112 M54 104 L46 116"/>
  <path class="cell-ink" d="M112 76 H222 M222 76 L238 62 M222 76 L242 76 M222 76 L238 90"/>
  <circle class="cell-knob" cx="240" cy="60" r="3"/>
  <circle class="cell-knob" cx="245" cy="76" r="3"/>
  <circle class="cell-knob" cx="240" cy="92" r="3"/>
  <path class="cell-next" d="M252 58 L272 50 L292 46 M253 76 L292 76 M252 94 L272 102 L292 106"/>
  <circle class="cell-soma" cx="92" cy="76" r="20"/>
  <circle class="cell-nuc" cx="92" cy="76" r="5"/>
  <text class="fig-text" x="36" y="136" text-anchor="middle">dendrites</text>
  <text class="fig-text" x="80" y="114">cell body (soma)</text>
  <text class="fig-text" x="167" y="68" text-anchor="middle">axon</text>
  <path class="fig-line" d="M244 112 L241 98"/>
  <text class="fig-text" x="246" y="126" text-anchor="middle">synapses</text>
  <text class="fig-note" x="292" y="36" text-anchor="end">next neuron</text>
  <path class="fig-line" d="M24 150 H272" marker-end="url(#cell-arrow)"/>
  <text class="fig-note" x="148" y="168" text-anchor="middle">signal flows</text>
</svg>
```

```html figure=reflex
<svg viewBox="0 0 300 92" role="img" aria-label="Three stages joined by arrows, left to right. The palm feels heat. The brain decides. The hand pulls away. Under each arrow: signal.">
  <defs><marker id="reflex-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="reflex-palm" x="8.5" y="16.5" width="80" height="44" rx="6"/>
  <rect class="fig-box fig-focus" id="reflex-brain" x="110.5" y="16.5" width="80" height="44" rx="6"/>
  <rect class="fig-box" id="reflex-hand" x="212.5" y="16.5" width="80" height="44" rx="6"/>
  <text class="fig-text" x="48.5" y="35" text-anchor="middle">palm</text>
  <text class="fig-note" x="48.5" y="50" text-anchor="middle">feels heat</text>
  <text class="fig-text" x="150.5" y="35" text-anchor="middle">brain</text>
  <text class="fig-note" x="150.5" y="50" text-anchor="middle">decides</text>
  <text class="fig-text" x="252.5" y="35" text-anchor="middle">hand</text>
  <text class="fig-note" x="252.5" y="50" text-anchor="middle">pulls away</text>
  <path class="fig-line" d="M89 38.5 H110" marker-end="url(#reflex-arrow)" data-to="reflex-brain"/>
  <path class="fig-line" d="M191 38.5 H212" marker-end="url(#reflex-arrow)" data-to="reflex-hand"/>
  <text class="fig-note" x="99.5" y="80" text-anchor="middle">signal</text>
  <text class="fig-note" x="201.5" y="80" text-anchor="middle">signal</text>
</svg>
```

```html figure=compare
<svg viewBox="0 0 300 256" role="img" aria-label="Two drawings, one above the other, with matching parts at the same left-to-right position. Top, a brain cell: dendrites on the left, the cell body in the middle, the axon to the right ending in small knobs. Bottom, an artificial neuron: inputs x1, x2 and xd on the left, joined by connections to one node in the middle, and an output edge to the right ending at y-hat. The connections sit under the dendrites, the node under the cell body, and the output under the axon.">
  <style>.compare-ink { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; } .compare-soma { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .compare-dot { fill: var(--muted); } .compare-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .compare-n { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .compare-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; stroke-width: 1.5; }</style>
  <text class="fig-note" x="8" y="12">brain cell</text>
  <path class="compare-ink" d="M116 50 L84 34 L52 26 L24 22 M84 34 L66 42 M114 58 L70 58 L24 56 M70 58 L46 70 M116 66 L84 82 L52 92 L24 96 M84 82 L62 76"/>
  <path class="compare-ink" d="M146 58 H236 M236 58 L252 46 M236 58 L256 58 M236 58 L252 70"/>
  <circle class="compare-dot" cx="254" cy="44" r="2.5"/>
  <circle class="compare-dot" cx="259" cy="58" r="2.5"/>
  <circle class="compare-dot" cx="254" cy="72" r="2.5"/>
  <circle class="compare-soma" cx="130" cy="58" r="16"/>
  <circle class="compare-dot" cx="130" cy="58" r="4"/>
  <text class="fig-note" x="64" y="116" text-anchor="middle">dendrites</text>
  <text class="fig-note" x="130" y="116" text-anchor="middle">cell body</text>
  <text class="fig-note" x="191" y="116" text-anchor="middle">axon</text>
  <text class="fig-note" x="8" y="140">artificial neuron</text>
  <path class="compare-wire" d="M33.6 158.7 L114.6 181.6 M34 180.6 L114 185.1 M33.5 216.9 L114.8 190.9"/>
  <path class="compare-wire" d="M146 186 H236"/>
  <circle class="compare-node" cx="24" cy="156" r="10"/>
  <circle class="compare-node" cx="24" cy="180" r="10"/>
  <circle class="compare-dot" cx="24" cy="196" r="1.5"/>
  <circle class="compare-dot" cx="24" cy="201" r="1.5"/>
  <circle class="compare-dot" cx="24" cy="206" r="1.5"/>
  <circle class="compare-node" cx="24" cy="220" r="10"/>
  <circle class="compare-n" cx="130" cy="186" r="16"/>
  <text class="fig-note" x="24" y="160" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="24" y="184" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="24" y="224" text-anchor="middle">x<tspan dy="3">d</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="244" y="190">ŷ</text>
  <text class="fig-text" x="70" y="248" text-anchor="middle">connections</text>
  <text class="fig-text" x="130" y="248" text-anchor="middle">node</text>
  <text class="fig-text" x="191" y="248" text-anchor="middle">output</text>
</svg>
```

```html figure=weights
<svg viewBox="0 0 300 224" role="img" aria-label="One neuron with three inputs. Input x1 is 2, x2 is 1 and x3 is 3. The connections carry the weights w1 = 0.5, w2 = -1 and w3 = 2. The neuron, highlighted, holds z. Underneath: 0.5 times 2 plus -1 times 1 plus 2 times 3 equals 6. An arrow under the drawing points forward.">
  <style>.weights-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .weights-n { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .weights-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; stroke-width: 1.5; }</style>
  <defs><marker id="weights-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="weights-wire" d="M60.8 45.6 L167.7 92 M62 100 L166 100 M60.8 154.4 L167.7 108 M206 100 L232 100"/>
  <circle class="weights-node" cx="48" cy="40" r="14"/>
  <circle class="weights-node" cx="48" cy="100" r="14"/>
  <circle class="weights-node" cx="48" cy="160" r="14"/>
  <circle class="weights-n" cx="186" cy="100" r="20"/>
  <text class="fig-note" x="48" y="44" text-anchor="middle">2</text>
  <text class="fig-note" x="48" y="104" text-anchor="middle">1</text>
  <text class="fig-note" x="48" y="164" text-anchor="middle">3</text>
  <text class="fig-text" x="186" y="104" text-anchor="middle">z</text>
  <text class="fig-note" x="28" y="44" text-anchor="end">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="28" y="104" text-anchor="end">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="28" y="164" text-anchor="end">x<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="136" y="56" text-anchor="middle">w<tspan dy="3">1</tspan><tspan dy="-3"></tspan> = 0.5</text>
  <text class="fig-text" x="114" y="92" text-anchor="middle">w<tspan dy="3">2</tspan><tspan dy="-3"></tspan> = −1</text>
  <text class="fig-text" x="136" y="152" text-anchor="middle">w<tspan dy="3">3</tspan><tspan dy="-3"></tspan> = 2</text>
  <text class="fig-note" x="150" y="186" text-anchor="middle">0.5 × 2 + (−1) × 1 + 2 × 3 = 6</text>
  <path class="fig-line" d="M48 200 H252" marker-end="url(#weights-arrow)"/>
  <text class="fig-note" x="150" y="218" text-anchor="middle">forward</text>
</svg>
```

```html figure=fans
<svg viewBox="0 0 300 192" role="img" aria-label="Two plots side by side, each with x and y axes. Left, titled y = mx: five straight lines with different slopes, all passing through the origin, which is marked with a ring. Right, titled y = mx + c: five straight lines with different slopes that cross the y axis at different heights; one line is highlighted, and the point where it crosses the y axis is marked c.">
  <style>.fans-axis { fill: none; stroke: var(--muted); stroke-width: 1; } .fans-fan { fill: none; stroke: var(--muted); stroke-opacity: 0.6; stroke-width: 1.5; } .fans-hi { fill: none; stroke: var(--accent); stroke-width: 2; } .fans-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 2; }</style>
  <text class="fig-text" x="76" y="16" text-anchor="middle">y = mx</text>
  <text class="fig-text" x="224" y="16" text-anchor="middle">y = mx + c</text>
  <path class="fans-axis" d="M12 126 H140 M44 30 V158 M160 126 H288 M192 30 V158"/>
  <path class="fans-fan" d="M12 110 L108 158 M12 135.6 L140 97.2 M12 158 L140 30 M31.2 158 L82.4 30"/>
  <path class="fans-hi" d="M12 145.2 L140 68.4"/>
  <path class="fans-fan" d="M160 39.6 L288 103.6 M176 158 L288 46 M160 113.2 L288 87.6 M163.2 158 L227.2 30"/>
  <path class="fans-hi" d="M160 94 L288 30"/>
  <circle class="fans-ring" cx="44" cy="126" r="4"/>
  <circle class="fans-ring" cx="192" cy="78" r="4"/>
  <text class="fig-note" x="140" y="140" text-anchor="end">x</text>
  <text class="fig-note" x="288" y="140" text-anchor="end">x</text>
  <text class="fig-note" x="38" y="40" text-anchor="end">y</text>
  <text class="fig-note" x="186" y="40" text-anchor="end">y</text>
  <path class="fig-line" d="M56 170 L46 131"/>
  <text class="fig-note" x="60" y="182">origin</text>
  <text class="fig-text" x="184" y="74" text-anchor="end">c</text>
</svg>
```

```html figure=general
<svg viewBox="0 0 300 212" role="img" aria-label="One neuron, highlighted, with four inputs drawn as circles: the constant 1, x1, x2 and, after dots, xd. Their connections, highlighted, carry the bias b and the weights w1, w2 and wd. An output edge leads to y-hat. Above the inputs: inputs, from the data. Above the connections: parameters, learned.">
  <style>.general-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .general-n { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .general-wire { fill: none; stroke: var(--accent); stroke-width: 1.5; } .general-out { fill: none; stroke: var(--muted); stroke-opacity: 0.7; stroke-width: 1.5; } .general-dot { fill: var(--muted); }</style>
  <text class="fig-text" x="44" y="16" text-anchor="middle">inputs</text>
  <text class="fig-note" x="44" y="30" text-anchor="middle">from data</text>
  <text class="fig-text" x="116" y="16" text-anchor="middle">parameters</text>
  <text class="fig-note" x="116" y="30" text-anchor="middle">learned</text>
  <path class="general-wire" d="M55 56.8 L177.7 110 M55.8 90.3 L176.4 114.1 M56 123.5 L176 118.8 M55 179.2 L177.7 126"/>
  <path class="general-out" d="M216 118 H242"/>
  <circle class="general-node" cx="44" cy="52" r="12"/>
  <circle class="general-node" cx="44" cy="88" r="12"/>
  <circle class="general-node" cx="44" cy="124" r="12"/>
  <circle class="general-dot" cx="44" cy="148" r="1.5"/>
  <circle class="general-dot" cx="44" cy="154" r="1.5"/>
  <circle class="general-dot" cx="44" cy="160" r="1.5"/>
  <circle class="general-node" cx="44" cy="184" r="12"/>
  <circle class="general-n" cx="196" cy="118" r="20"/>
  <text class="fig-note" x="44" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="44" y="92" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="44" y="128" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="44" y="188" text-anchor="middle">x<tspan dy="3">d</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="70" y="58">b</text>
  <text class="fig-text" x="70" y="87">w<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="70" y="116">w<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="70" y="188">w<tspan dy="3">d</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="248" y="122">ŷ</text>
</svg>
```

```html figure=parallel
<svg viewBox="0 0 300 184" role="img" aria-label="A timeline from left to right. In the first time slot, the three neurons of layer 1, highlighted, are stacked one above the other: they compute at the same time. A dashed vertical line follows, labelled wait for all. In the second time slot, the two neurons of layer 2 compute at the same time. An arrow under the drawing points right, labelled time.">
  <style>.parallel-on { fill: var(--accent); fill-opacity: 0.16; stroke: var(--accent); } .parallel-wait { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 5 3; }</style>
  <defs><marker id="parallel-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="72" y="20" text-anchor="middle">layer 1</text>
  <text class="fig-text" x="228" y="20" text-anchor="middle">layer 2</text>
  <rect class="parallel-on" x="20.5" y="32.5" width="104" height="24" rx="4"/>
  <rect class="parallel-on" x="20.5" y="64.5" width="104" height="24" rx="4"/>
  <rect class="parallel-on" x="20.5" y="96.5" width="104" height="24" rx="4"/>
  <text class="fig-text" x="72.5" y="48.5" text-anchor="middle">neuron 1</text>
  <text class="fig-text" x="72.5" y="80.5" text-anchor="middle">neuron 2</text>
  <text class="fig-text" x="72.5" y="112.5" text-anchor="middle">neuron 3</text>
  <path class="parallel-wait" d="M150 28 V124"/>
  <text class="fig-note" x="150" y="140" text-anchor="middle">wait for all</text>
  <rect class="fig-box" x="176.5" y="48.5" width="104" height="24" rx="4"/>
  <rect class="fig-box" x="176.5" y="80.5" width="104" height="24" rx="4"/>
  <text class="fig-note" x="228.5" y="64.5" text-anchor="middle">neuron 1</text>
  <text class="fig-note" x="228.5" y="96.5" text-anchor="middle">neuron 2</text>
  <path class="fig-line" d="M20 156 H280" marker-end="url(#parallel-arrow)"/>
  <text class="fig-note" x="150" y="176" text-anchor="middle">time</text>
</svg>
```

```html figure=links
<svg viewBox="0 0 300 112" role="img" aria-label="Three small drawings side by side. Forward: an arrow from one neuron to the next. Back: an arrow from one neuron to the next, and a curved arrow from the second back to the first. Self loop: one neuron with a curved arrow that leaves it and returns to it.">
  <style>.links-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .links-back { fill: none; stroke: var(--accent); stroke-width: 1.5; } .links-head { fill: var(--accent); }</style>
  <defs><marker id="links-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="links-arrow-hi" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="links-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M40 50 H68" marker-end="url(#links-arrow)"/>
  <circle class="links-node" cx="30" cy="50" r="10"/>
  <circle class="links-node" cx="78" cy="50" r="10"/>
  <path class="fig-line" d="M136 46 H164" marker-end="url(#links-arrow)"/>
  <path class="links-back" d="M171 59.5 Q150 86 129 59.5" marker-end="url(#links-arrow-hi)"/>
  <circle class="links-node" cx="126" cy="50" r="10"/>
  <circle class="links-node" cx="174" cy="50" r="10"/>
  <path class="links-back" d="M240 50 C228 14 264 14 252 50" marker-end="url(#links-arrow-hi)"/>
  <circle class="links-node" cx="246" cy="58" r="10"/>
  <text class="fig-text" x="54" y="100" text-anchor="middle">forward</text>
  <text class="fig-text" x="150" y="100" text-anchor="middle">back</text>
  <text class="fig-text" x="246" y="100" text-anchor="middle">self loop</text>
</svg>
```
