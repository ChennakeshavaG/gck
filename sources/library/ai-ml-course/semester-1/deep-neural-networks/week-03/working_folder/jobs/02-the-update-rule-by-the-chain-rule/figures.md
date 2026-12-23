## Figures

```html figure=chain
<svg viewBox="0 0 300 214" role="img" aria-label="A chain of four boxes from top to bottom: w; y-hat = wx + b; e = y minus y-hat; L = one half e squared. Solid arrows point down between the boxes, the forward pass. Dashed arrows point up, the backward pass, each marked with the local derivative it multiplies by: from L to e, times e; from e to y-hat, times minus 1; from y-hat to w, times x. Beside the boxes: y-hat holds w; e holds y-hat but no w; L holds e but no w.">
  <style>.chain-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .chain-tip { fill: var(--accent); } .chain-d { fill: var(--accent); }</style>
  <defs><marker id="chain-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="chain-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="chain-tip" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="chain-w" x="20.5" y="10.5" width="88" height="26" rx="4"/>
  <text class="fig-note" x="64.5" y="27.5" text-anchor="middle">w</text>
  <rect class="fig-box" id="chain-yhat" x="20.5" y="66.5" width="88" height="26" rx="4"/>
  <text class="fig-note" x="64.5" y="83.5" text-anchor="middle">ŷ = wx + b</text>
  <rect class="fig-box" id="chain-e" x="20.5" y="122.5" width="88" height="26" rx="4"/>
  <text class="fig-note" x="64.5" y="139.5" text-anchor="middle">e = y − ŷ</text>
  <rect class="fig-box" id="chain-l" x="20.5" y="178.5" width="88" height="26" rx="4"/>
  <text class="fig-note" x="64.5" y="195.5" text-anchor="middle">L = ½e²</text>
  <path class="fig-line" d="M48 36.5 V66.5" marker-end="url(#chain-arrow)" data-to="chain-yhat"/>
  <path class="fig-line" d="M48 92.5 V122.5" marker-end="url(#chain-arrow)" data-to="chain-e"/>
  <path class="fig-line" d="M48 148.5 V178.5" marker-end="url(#chain-arrow)" data-to="chain-l"/>
  <path class="chain-back" d="M82 66.5 V36.5" marker-end="url(#chain-head)" data-to="chain-w"/>
  <path class="chain-back" d="M82 122.5 V92.5" marker-end="url(#chain-head)" data-to="chain-yhat"/>
  <path class="chain-back" d="M82 178.5 V148.5" marker-end="url(#chain-head)" data-to="chain-e"/>
  <text class="fig-note" x="124" y="28">the weight</text>
  <text class="fig-text chain-d" x="124" y="56">× x</text>
  <text class="fig-text" x="124" y="84">holds w</text>
  <text class="fig-text chain-d" x="124" y="112">× (−1)</text>
  <text class="fig-note" x="124" y="140">holds ŷ, no w</text>
  <text class="fig-text chain-d" x="124" y="168">× e</text>
  <text class="fig-note" x="124" y="196">holds e, no w</text>
</svg>
```

```html figure=pass
<svg viewBox="0 0 300 230" role="img" aria-label="Two panels of the same chain: w and b feed y-hat, which gives e, which gives L. Panel 1, forward: w = 1, b = 0, with x = 2 on the link, give y-hat = 2; with y = 5, e = 3; and L = one half e squared = 4.5. Panel 2, backward, with dashed arrows pointing left: the slope of L is 1 at L, times 3 gives 3 at e, times minus 1 gives minus 3 at y-hat, times 2 gives minus 6 at w, and times 1 gives minus 3 at b.">
  <style>.pass-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .pass-g { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .pass-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .pass-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .pass-tip { fill: var(--accent); }</style>
  <defs><marker id="pass-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="pass-tip" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="8" y="16">1  forward: the values</text>
  <path class="pass-wire" d="M49.4 48 L102.6 64 M49.4 88 L102.6 72 M130 68 H182 M210 68 H262"/>
  <text class="fig-note" x="76" y="40" text-anchor="middle">x = 2</text>
  <text class="fig-note" x="156" y="60" text-anchor="middle">y = 5</text>
  <text class="fig-note" x="236" y="60" text-anchor="middle">½e²</text>
  <circle class="pass-node" cx="36" cy="44" r="14"/>
  <text class="fig-text" x="36" y="48" text-anchor="middle">1</text>
  <circle class="pass-node" cx="36" cy="92" r="14"/>
  <text class="fig-text" x="36" y="96" text-anchor="middle">0</text>
  <circle class="pass-node" cx="116" cy="68" r="14"/>
  <text class="fig-text" x="116" y="72" text-anchor="middle">2</text>
  <circle class="pass-node" cx="196" cy="68" r="14"/>
  <text class="fig-text" x="196" y="72" text-anchor="middle">3</text>
  <circle class="pass-node" cx="276" cy="68" r="14"/>
  <text class="fig-text" x="276" y="72" text-anchor="middle">4.5</text>
  <text class="fig-note" x="16" y="48" text-anchor="end">w</text>
  <text class="fig-note" x="16" y="96" text-anchor="end">b</text>
  <text class="fig-note" x="116" y="98" text-anchor="middle">ŷ</text>
  <text class="fig-note" x="196" y="98" text-anchor="middle">e</text>
  <text class="fig-note" x="276" y="98" text-anchor="middle">L</text>
  <path class="fig-line" d="M8 114 H292"/>
  <text class="fig-note" x="8" y="134">2  backward: slope of L</text>
  <path class="pass-back" d="M262 186 H210" marker-end="url(#pass-head)"/>
  <path class="pass-back" d="M182 186 H130" marker-end="url(#pass-head)"/>
  <path class="pass-back" d="M102.6 182 L49.4 166" marker-end="url(#pass-head)"/>
  <path class="pass-back" d="M102.6 190 L49.4 206" marker-end="url(#pass-head)"/>
  <text class="fig-text" x="236" y="178" text-anchor="middle">× 3</text>
  <text class="fig-text" x="156" y="178" text-anchor="middle">× (−1)</text>
  <text class="fig-text" x="76" y="160" text-anchor="middle">× 2</text>
  <text class="fig-text" x="76" y="222" text-anchor="middle">× 1</text>
  <circle class="pass-g" cx="36" cy="162" r="14"/>
  <text class="fig-text" x="36" y="166" text-anchor="middle">−6</text>
  <circle class="pass-g" cx="36" cy="210" r="14"/>
  <text class="fig-text" x="36" y="214" text-anchor="middle">−3</text>
  <circle class="pass-g" cx="116" cy="186" r="14"/>
  <text class="fig-text" x="116" y="190" text-anchor="middle">−3</text>
  <circle class="pass-g" cx="196" cy="186" r="14"/>
  <text class="fig-text" x="196" y="190" text-anchor="middle">3</text>
  <circle class="pass-g" cx="276" cy="186" r="14"/>
  <text class="fig-text" x="276" y="190" text-anchor="middle">1</text>
  <text class="fig-note" x="16" y="166" text-anchor="end">w</text>
  <text class="fig-note" x="16" y="214" text-anchor="end">b</text>
  <text class="fig-note" x="116" y="216" text-anchor="middle">ŷ</text>
  <text class="fig-note" x="196" y="216" text-anchor="middle">e</text>
  <text class="fig-note" x="276" y="216" text-anchor="middle">L</text>
</svg>
```

```html figure=minus-one
<svg viewBox="0 0 300 210" role="img" aria-label="The error e plotted against the prediction y-hat, with the target y held at 5. The points lie on a straight line, e = 5 minus y-hat, falling from e = 5 at y-hat = 0 to e = 0 at y-hat = 5. At y-hat = 2 the error is 3. A small step drawn on the line shows y-hat rising by 1 and e falling by 1: the slope is minus 1.">
  <style>.minus-one-line { fill: none; stroke: var(--accent); stroke-width: 1.5; } .minus-one-guide { fill: none; stroke: var(--muted); stroke-dasharray: 2 3; } .minus-one-dot { fill: var(--accent); } .minus-one-step { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M40 170 H208 M40 170 V14"/>
  <path class="minus-one-guide" d="M100 80 V170 M100 80 H40"/>
  <path class="minus-one-line" d="M40 20 L190 170"/>
  <path class="minus-one-step" d="M100 80 H130 V110"/>
  <circle class="minus-one-dot" cx="100" cy="80" r="3.5"/>
  <text class="fig-text" x="115" y="73" text-anchor="middle">+1</text>
  <text class="fig-text" x="136" y="99">−1</text>
  <text class="fig-text" x="67" y="24">e = 5 − ŷ</text>
  <text class="fig-note" x="292" y="40" text-anchor="end">y = 5, fixed</text>
  <text class="fig-note" x="100" y="186" text-anchor="middle">2</text>
  <text class="fig-note" x="190" y="186" text-anchor="middle">5</text>
  <text class="fig-note" x="32" y="84" text-anchor="end">3</text>
  <text class="fig-note" x="32" y="24" text-anchor="end">5</text>
  <text class="fig-note" x="214" y="174">ŷ</text>
  <text class="fig-note" x="46" y="20">e</text>
  <text class="fig-note" x="145" y="202" text-anchor="middle">prediction ŷ</text>
</svg>
```

```html figure=move
<svg viewBox="0 0 300 168" role="img" aria-label="Two panels of straight lines on the same axes. Left, change w: three lines start from the same point b = 1 on the vertical axis and fan out with weights 0, 0.5 and 1, so changing the weight tilts the line. Right, change b: three parallel lines with weight 0.5 and biases 0, 1 and 2, so changing the bias lifts the line. The line with w = 0.5 and b = 1 is highlighted in both.">
  <style>.move-mid { fill: none; stroke: var(--accent); stroke-width: 1.5; } .move-alt { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 5 3; } .move-b { fill: var(--surface); stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">change w: tilts</text>
  <path class="fig-line" d="M28 140 H144 M28 140 V24"/>
  <path class="move-alt" d="M28 112 L140 112"/>
  <path class="move-mid" d="M28 112 L140 56"/>
  <path class="move-alt" d="M28 112 L112 28"/>
  <text class="fig-note" x="84" y="158" text-anchor="middle">b stays 1</text>
  <circle class="move-b" cx="28" cy="112" r="3"/>
  <text class="fig-note" x="22" y="116" text-anchor="end">b</text>
  <text class="fig-text" x="156" y="16">change b: lifts</text>
  <path class="fig-line" d="M176 140 H292 M176 140 V24"/>
  <path class="move-alt" d="M176 140 L288 84"/>
  <path class="move-mid" d="M176 112 L288 56"/>
  <path class="move-alt" d="M176 84 L288 28"/>
  <text class="fig-note" x="232" y="158" text-anchor="middle">w stays 0.5</text>
</svg>
```

```html figure=steps
<svg viewBox="0 0 300 264" role="img" aria-label="Four small panels of the same six points, each with the line of the current weight and bias. Start: w = 0, b = 0, a flat line along the bottom, J = 9.92. After 1 update: w = 0.34, b = 0.08, the line has tilted up, J = 4.64. After 3 updates: w = 0.74, b = 0.18, J = 1.06. After 1,000 updates: w = 0.91, b = 0.97, the line runs through the points, J = 0.03.">
  <style>.steps-line { fill: none; stroke: var(--accent); stroke-width: 1.5; } .steps-dot { fill: var(--fg); }</style>
  <text class="fig-text" x="8" y="18">start</text>
  <text class="fig-note" x="144" y="18" text-anchor="end">J 9.92</text>
  <text class="fig-note" x="8" y="34">w 0.00, b 0.00</text>
  <path class="fig-line" d="M16 124 H142 M16 124 V41"/>
  <path class="steps-line" d="M16 124 L135 124"/>
  <g data-count="6"><circle data-item class="steps-dot" cx="33" cy="103.3" r="2.5"/><circle data-item class="steps-dot" cx="50" cy="88.3" r="2.5"/><circle data-item class="steps-dot" cx="67" cy="84.9" r="2.5"/><circle data-item class="steps-dot" cx="84" cy="67.7" r="2.5"/><circle data-item class="steps-dot" cx="101" cy="64.2" r="2.5"/><circle data-item class="steps-dot" cx="118" cy="48.1" r="2.5"/></g>
  <text class="fig-text" x="156" y="18">1 update</text>
  <text class="fig-note" x="292" y="18" text-anchor="end">J 4.64</text>
  <text class="fig-note" x="156" y="34">w 0.34, b 0.08</text>
  <path class="fig-line" d="M164 124 H290 M164 124 V41"/>
  <path class="steps-line" d="M164 123 L283 95.3"/>
  <g data-count="6"><circle data-item class="steps-dot" cx="181" cy="103.3" r="2.5"/><circle data-item class="steps-dot" cx="198" cy="88.3" r="2.5"/><circle data-item class="steps-dot" cx="215" cy="84.9" r="2.5"/><circle data-item class="steps-dot" cx="232" cy="67.7" r="2.5"/><circle data-item class="steps-dot" cx="249" cy="64.2" r="2.5"/><circle data-item class="steps-dot" cx="266" cy="48.1" r="2.5"/></g>
  <text class="fig-text" x="8" y="146">3 updates</text>
  <text class="fig-note" x="144" y="146" text-anchor="end">J 1.06</text>
  <text class="fig-note" x="8" y="162">w 0.74, b 0.18</text>
  <path class="fig-line" d="M16 252 H142 M16 252 V169"/>
  <path class="steps-line" d="M16 249.9 L135 190.5"/>
  <g data-count="6"><circle data-item class="steps-dot" cx="33" cy="231.3" r="2.5"/><circle data-item class="steps-dot" cx="50" cy="216.3" r="2.5"/><circle data-item class="steps-dot" cx="67" cy="212.9" r="2.5"/><circle data-item class="steps-dot" cx="84" cy="195.7" r="2.5"/><circle data-item class="steps-dot" cx="101" cy="192.2" r="2.5"/><circle data-item class="steps-dot" cx="118" cy="176.1" r="2.5"/></g>
  <text class="fig-text" x="156" y="146">1,000 updates</text>
  <text class="fig-note" x="292" y="146" text-anchor="end">J 0.03</text>
  <text class="fig-note" x="156" y="162">w 0.91, b 0.97</text>
  <path class="fig-line" d="M164 252 H290 M164 252 V169"/>
  <path class="steps-line" d="M164 240.9 L283 167.4"/>
  <g data-count="6"><circle data-item class="steps-dot" cx="181" cy="231.3" r="2.5"/><circle data-item class="steps-dot" cx="198" cy="216.3" r="2.5"/><circle data-item class="steps-dot" cx="215" cy="212.9" r="2.5"/><circle data-item class="steps-dot" cx="232" cy="195.7" r="2.5"/><circle data-item class="steps-dot" cx="249" cy="192.2" r="2.5"/><circle data-item class="steps-dot" cx="266" cy="176.1" r="2.5"/></g>
</svg>
```

