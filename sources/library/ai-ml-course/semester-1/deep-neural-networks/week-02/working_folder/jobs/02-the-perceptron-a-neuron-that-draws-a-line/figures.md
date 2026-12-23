## Figures

```html figure=points
<svg viewBox="0 0 300 172" role="img" aria-label="On the left, a table of three rows with columns x1, x2 and y: 2, 3, 3; 5, 3, 4; 7, 3, 5. The first row is highlighted. On the right, a plot with x1 across from 0 to 8 and x2 up from 0 to 4, holding three dots at (2, 3), (5, 3) and (7, 3). The dot at (2, 3) is highlighted and labelled.">
  <style>.points-row { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); } .points-dot { fill: var(--muted); } .points-hit { fill: var(--accent); }</style>
  <rect class="points-row" x="8.5" y="42.5" width="108" height="20" rx="3"/>
  <text class="fig-note" x="26" y="28" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="62" y="28" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="98" y="28" text-anchor="middle">y</text>
  <path class="fig-line" d="M8 36.5 H116"/>
  <text class="fig-text" x="26" y="57" text-anchor="middle">2</text>
  <text class="fig-text" x="62" y="57" text-anchor="middle">3</text>
  <text class="fig-text" x="98" y="57" text-anchor="middle">3</text>
  <text class="fig-note" x="26" y="80" text-anchor="middle">5</text>
  <text class="fig-note" x="62" y="80" text-anchor="middle">3</text>
  <text class="fig-note" x="98" y="80" text-anchor="middle">4</text>
  <text class="fig-note" x="26" y="102" text-anchor="middle">7</text>
  <text class="fig-note" x="62" y="102" text-anchor="middle">3</text>
  <text class="fig-note" x="98" y="102" text-anchor="middle">5</text>
  <path class="fig-line" d="M150 132.5 H290 M150.5 132 V28 M184 132 V136 M218 132 V136 M252 132 V136 M286 132 V136 M146 107 H150 M146 82 H150 M146 57 H150 M146 32 H150"/>
  <text class="fig-note" x="184" y="148" text-anchor="middle">2</text>
  <text class="fig-note" x="218" y="148" text-anchor="middle">4</text>
  <text class="fig-note" x="252" y="148" text-anchor="middle">6</text>
  <text class="fig-note" x="286" y="148" text-anchor="middle">8</text>
  <text class="fig-note" x="142" y="111" text-anchor="end">1</text>
  <text class="fig-note" x="142" y="86" text-anchor="end">2</text>
  <text class="fig-note" x="142" y="61" text-anchor="end">3</text>
  <text class="fig-note" x="142" y="36" text-anchor="end">4</text>
  <text class="fig-note" x="290" y="126" text-anchor="end">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="156" y="30">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="points-hit" cx="184" cy="57" r="4.5"/>
  <circle class="points-dot" cx="235" cy="57" r="4.5"/>
  <circle class="points-dot" cx="269" cy="57" r="4.5"/>
  <text class="fig-text" x="184" y="46" text-anchor="middle">(2, 3)</text>
  <text class="fig-note" x="62" y="166" text-anchor="middle">table</text>
  <text class="fig-note" x="218" y="166" text-anchor="middle">feature space</text>
</svg>
```

```html figure=candidates
<svg viewBox="0 0 300 390" role="img" aria-label="Six small plots in three rows of two, each with the same six squares low and to the left and six triangles high and to the right, and one straight line with its triangle side tinted. Points on the wrong side are drawn as accent outlines, the rest filled. Line 1, near the left edge, puts all six squares on the wrong side: error 0.50. Line 2, a shallow line, has four points wrong: error 0.33. Line 3 has two wrong: error 0.17. Line 4, a diagonal between the two groups, has none wrong: error 0. Line 5 has one wrong: error 0.08. Line 6 has three wrong: error 0.25.">
  <style>.candidates-yes { fill: var(--accent); fill-opacity: 0.10; } .candidates-mark { fill: var(--muted); } .candidates-wrong { fill: none; stroke: var(--accent); stroke-width: 1.2; } .candidates-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-note" x="8" y="20">line 1</text>
  <text class="fig-note" x="144" y="20" text-anchor="end">error 0.50</text>
  <rect class="fig-box" x="8.5" y="26.5" width="135" height="99" rx="4"/>
  <path class="candidates-yes" d="M17.7 27.0 L143.0 27.0 L143.0 125.0 L17.7 125.0 Z"/>
  <path class="candidates-cut" d="M17.7 125.0 L17.7 27.0"/>
  <rect class="candidates-wrong" x="29.2" y="99.0" width="6.8" height="6.8"/>
  <rect class="candidates-wrong" x="41.6" y="77.0" width="6.8" height="6.8"/>
  <rect class="candidates-wrong" x="47.8" y="106.0" width="6.8" height="6.8"/>
  <rect class="candidates-wrong" x="62.7" y="93.7" width="6.8" height="6.8"/>
  <rect class="candidates-wrong" x="25.5" y="63.8" width="6.8" height="6.8"/>
  <rect class="candidates-wrong" x="78.8" y="100.8" width="6.8" height="6.8"/>
  <path class="candidates-mark" d="M93.4 48.9 L97.6 56.5 L89.2 56.5 Z"/>
  <path class="candidates-mark" d="M107.0 71.8 L111.2 79.4 L102.8 79.4 Z"/>
  <path class="candidates-mark" d="M119.4 45.4 L123.6 53.0 L115.2 53.0 Z"/>
  <path class="candidates-mark" d="M76.0 41.0 L80.2 48.6 L71.8 48.6 Z"/>
  <path class="candidates-mark" d="M123.1 85.0 L127.3 92.6 L118.9 92.6 Z"/>
  <path class="candidates-mark" d="M95.8 61.2 L100.0 68.8 L91.6 68.8 Z"/>
  <text class="fig-note" x="156" y="20">line 2</text>
  <text class="fig-note" x="292" y="20" text-anchor="end">error 0.33</text>
  <rect class="fig-box" x="156.5" y="26.5" width="135" height="99" rx="4"/>
  <path class="candidates-yes" d="M157.0 27.0 L291.0 27.0 L291.0 125.0 L278.8 125.0 L157.0 90.4 Z"/>
  <path class="candidates-cut" d="M157.0 90.4 L278.8 125.0"/>
  <rect class="candidates-mark" x="177.2" y="99.0" width="6.8" height="6.8"/>
  <rect class="candidates-wrong" x="189.6" y="77.0" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="195.8" y="106.0" width="6.8" height="6.8"/>
  <rect class="candidates-wrong" x="210.7" y="93.7" width="6.8" height="6.8"/>
  <rect class="candidates-wrong" x="173.5" y="63.8" width="6.8" height="6.8"/>
  <rect class="candidates-wrong" x="226.8" y="100.8" width="6.8" height="6.8"/>
  <path class="candidates-mark" d="M241.4 48.9 L245.6 56.5 L237.2 56.5 Z"/>
  <path class="candidates-mark" d="M255.0 71.8 L259.2 79.4 L250.8 79.4 Z"/>
  <path class="candidates-mark" d="M267.4 45.4 L271.6 53.0 L263.2 53.0 Z"/>
  <path class="candidates-mark" d="M224.0 41.0 L228.2 48.6 L219.8 48.6 Z"/>
  <path class="candidates-mark" d="M271.1 85.0 L275.3 92.6 L266.9 92.6 Z"/>
  <path class="candidates-mark" d="M243.8 61.2 L248.0 68.8 L239.6 68.8 Z"/>
  <text class="fig-note" x="8" y="148">line 3</text>
  <text class="fig-note" x="144" y="148" text-anchor="end">error 0.17</text>
  <rect class="fig-box" x="8.5" y="154.5" width="135" height="99" rx="4"/>
  <path class="candidates-yes" d="M9.0 155.0 L143.0 155.0 L143.0 247.1 L9.0 199.6 Z"/>
  <path class="candidates-cut" d="M9.0 199.6 L143.0 247.1"/>
  <rect class="candidates-mark" x="29.2" y="227.0" width="6.8" height="6.8"/>
  <rect class="candidates-wrong" x="41.6" y="205.0" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="47.8" y="234.0" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="62.7" y="221.7" width="6.8" height="6.8"/>
  <rect class="candidates-wrong" x="25.5" y="191.8" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="78.8" y="228.8" width="6.8" height="6.8"/>
  <path class="candidates-mark" d="M93.4 176.9 L97.6 184.5 L89.2 184.5 Z"/>
  <path class="candidates-mark" d="M107.0 199.8 L111.2 207.4 L102.8 207.4 Z"/>
  <path class="candidates-mark" d="M119.4 173.4 L123.6 181.0 L115.2 181.0 Z"/>
  <path class="candidates-mark" d="M76.0 169.0 L80.2 176.6 L71.8 176.6 Z"/>
  <path class="candidates-mark" d="M123.1 213.0 L127.3 220.6 L118.9 220.6 Z"/>
  <path class="candidates-mark" d="M95.8 189.2 L100.0 196.8 L91.6 196.8 Z"/>
  <text class="fig-note" x="156" y="148">line 4</text>
  <text class="fig-note" x="292" y="148" text-anchor="end">error 0.00</text>
  <rect class="fig-box" x="156.5" y="154.5" width="135" height="99" rx="4"/>
  <path class="candidates-yes" d="M157.0 155.0 L291.0 155.0 L291.0 251.5 L157.0 156.5 Z"/>
  <path class="candidates-cut" d="M157.0 156.5 L291.0 251.5"/>
  <rect class="candidates-mark" x="177.2" y="227.0" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="189.6" y="205.0" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="195.8" y="234.0" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="210.7" y="221.7" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="173.5" y="191.8" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="226.8" y="228.8" width="6.8" height="6.8"/>
  <path class="candidates-mark" d="M241.4 176.9 L245.6 184.5 L237.2 184.5 Z"/>
  <path class="candidates-mark" d="M255.0 199.8 L259.2 207.4 L250.8 207.4 Z"/>
  <path class="candidates-mark" d="M267.4 173.4 L271.6 181.0 L263.2 181.0 Z"/>
  <path class="candidates-mark" d="M224.0 169.0 L228.2 176.6 L219.8 176.6 Z"/>
  <path class="candidates-mark" d="M271.1 213.0 L275.3 220.6 L266.9 220.6 Z"/>
  <path class="candidates-mark" d="M243.8 189.2 L248.0 196.8 L239.6 196.8 Z"/>
  <text class="fig-note" x="8" y="276">line 5</text>
  <text class="fig-note" x="144" y="276" text-anchor="end">error 0.08</text>
  <rect class="fig-box" x="8.5" y="282.5" width="135" height="99" rx="4"/>
  <path class="candidates-yes" d="M73.9 283.0 L143.0 283.0 L143.0 381.0 L115.3 381.0 Z"/>
  <path class="candidates-cut" d="M115.3 381.0 L73.9 283.0"/>
  <rect class="candidates-mark" x="29.2" y="355.0" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="41.6" y="333.0" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="47.8" y="362.0" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="62.7" y="349.7" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="25.5" y="319.8" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="78.8" y="356.8" width="6.8" height="6.8"/>
  <path class="candidates-mark" d="M93.4 304.9 L97.6 312.5 L89.2 312.5 Z"/>
  <path class="candidates-mark" d="M107.0 327.8 L111.2 335.4 L102.8 335.4 Z"/>
  <path class="candidates-mark" d="M119.4 301.4 L123.6 309.0 L115.2 309.0 Z"/>
  <path class="candidates-wrong" d="M76.0 297.0 L80.2 304.6 L71.8 304.6 Z"/>
  <path class="candidates-mark" d="M123.1 341.0 L127.3 348.6 L118.9 348.6 Z"/>
  <path class="candidates-mark" d="M95.8 317.2 L100.0 324.8 L91.6 324.8 Z"/>
  <text class="fig-note" x="156" y="276">line 6</text>
  <text class="fig-note" x="292" y="276" text-anchor="end">error 0.25</text>
  <rect class="fig-box" x="156.5" y="282.5" width="135" height="99" rx="4"/>
  <path class="candidates-yes" d="M262.6 283.0 L291.0 283.0 L291.0 381.0 L235.0 381.0 Z"/>
  <path class="candidates-cut" d="M235.0 381.0 L262.6 283.0"/>
  <rect class="candidates-mark" x="177.2" y="355.0" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="189.6" y="333.0" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="195.8" y="362.0" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="210.7" y="349.7" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="173.5" y="319.8" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="226.8" y="356.8" width="6.8" height="6.8"/>
  <path class="candidates-wrong" d="M241.4 304.9 L245.6 312.5 L237.2 312.5 Z"/>
  <path class="candidates-mark" d="M255.0 327.8 L259.2 335.4 L250.8 335.4 Z"/>
  <path class="candidates-mark" d="M267.4 301.4 L271.6 309.0 L263.2 309.0 Z"/>
  <path class="candidates-wrong" d="M224.0 297.0 L228.2 304.6 L219.8 304.6 Z"/>
  <path class="candidates-mark" d="M271.1 341.0 L275.3 348.6 L266.9 348.6 Z"/>
  <path class="candidates-wrong" d="M243.8 317.2 L248.0 324.8 L239.6 324.8 Z"/>
</svg>
```

```html figure=perceptron
<svg viewBox="0 0 300 208" role="img" aria-label="A perceptron drawn left to right. Three input nodes: the constant 1, x1 and x2. Their connections carry the weights b, w1 and w2 into a node that computes the weighted sum z. A line joins z to a highlighted box holding a small step shape, and the output y-hat leaves the box. An arrow under the drawing points forward.">
  <style>.perceptron-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .perceptron-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .perceptron-step { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; } .perceptron-ink { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="perceptron-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="perceptron-wire" d="M67.7 45.6 L143.8 82.2 M69 90 L142 90 M67.7 134.4 L143.8 97.8 M178 90 L200.5 90 M240.5 90 L252 90"/>
  <circle class="perceptron-node" cx="56" cy="40" r="13"/>
  <circle class="perceptron-node" cx="56" cy="90" r="13"/>
  <circle class="perceptron-node" cx="56" cy="140" r="13"/>
  <circle class="perceptron-node" cx="160" cy="90" r="18"/>
  <rect class="perceptron-step" x="200.5" y="72.5" width="40" height="35" rx="4"/>
  <path class="perceptron-ink" d="M206 100 H220 V80 H235"/>
  <text class="fig-note" x="56" y="44" text-anchor="middle">1</text>
  <text class="fig-note" x="56" y="94" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="56" y="144" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="74" y="36">b</text>
  <text class="fig-text" x="108" y="84" text-anchor="middle">w<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="74" y="152">w<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="160" y="94" text-anchor="middle">z</text>
  <text class="fig-text" x="256" y="94">ŷ</text>
  <text class="fig-note" x="160" y="126" text-anchor="middle">weighted sum</text>
  <text class="fig-note" x="220.5" y="126" text-anchor="middle">step</text>
  <path class="fig-line" d="M56 176 H256" marker-end="url(#perceptron-arrow)"/>
  <text class="fig-note" x="156" y="196" text-anchor="middle">forward</text>
</svg>
```

```html figure=step
<svg viewBox="0 0 300 140" role="img" aria-label="The step function plotted. The horizontal axis is z from -3 to 3, the vertical axis y-hat. For every z below 0 the output is 0, a flat line along the axis ending in a hollow dot at z = 0. At z = 0 the output jumps to 1, a filled dot, and stays at 1 for every larger z.">
  <style>.step-ink { fill: none; stroke: var(--accent); stroke-width: 2; } .step-open { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .step-shut { fill: var(--accent); }</style>
  <path class="fig-line" d="M20 110.5 H288 M150.5 120 V24 M70 110 V114 M110 110 V114 M190 110 V114 M230 110 V114 M146 50.5 H150"/>
  <path class="step-ink" d="M30 110 H146.5 M150 50 H270"/>
  <circle class="step-open" cx="150" cy="110" r="3.5"/>
  <circle class="step-shut" cx="150" cy="50" r="3.5"/>
  <text class="fig-note" x="70" y="126" text-anchor="middle">−2</text>
  <text class="fig-note" x="110" y="126" text-anchor="middle">−1</text>
  <text class="fig-note" x="150" y="126" text-anchor="middle">0</text>
  <text class="fig-note" x="190" y="126" text-anchor="middle">1</text>
  <text class="fig-note" x="230" y="126" text-anchor="middle">2</text>
  <text class="fig-note" x="142" y="54" text-anchor="end">1</text>
  <text class="fig-note" x="288" y="104" text-anchor="end">z</text>
  <text class="fig-note" x="156" y="28">ŷ</text>
  <text class="fig-text" x="160" y="40">ŷ = 1</text>
  <text class="fig-text" x="140" y="100" text-anchor="end">ŷ = 0</text>
</svg>
```

```html figure=androw
<svg viewBox="0 0 300 208" role="img" aria-label="The perceptron with the numbers of row 4 of the AND table. The bias input is 1 with weight b = -1.5, input x1 is 1 with weight w1 = 1, input x2 is 1 with weight w2 = 1. The sum node, highlighted, holds 0.5, worked out below as 1 times 1 plus 1 times 1 plus 1 times -1.5. The step turns 0.5 into the output y-hat = 1.">
  <style>.androw-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .androw-sum { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .androw-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .androw-ink { fill: none; stroke: var(--muted); stroke-width: 1.5; }</style>
  <defs><marker id="androw-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="androw-wire" d="M67.7 45.6 L143.8 82.2 M69 90 L142 90 M67.7 134.4 L143.8 97.8 M178 90 L200.5 90 M240.5 90 L252 90"/>
  <circle class="androw-node" cx="56" cy="40" r="13"/>
  <circle class="androw-node" cx="56" cy="90" r="13"/>
  <circle class="androw-node" cx="56" cy="140" r="13"/>
  <circle class="androw-sum" cx="160" cy="90" r="18"/>
  <rect class="fig-box" x="200.5" y="72.5" width="40" height="35" rx="4"/>
  <path class="androw-ink" d="M206 100 H220 V80 H235"/>
  <text class="fig-note" x="56" y="44" text-anchor="middle">1</text>
  <text class="fig-note" x="56" y="94" text-anchor="middle">1</text>
  <text class="fig-note" x="56" y="144" text-anchor="middle">1</text>
  <text class="fig-note" x="36" y="44" text-anchor="end">bias</text>
  <text class="fig-note" x="36" y="94" text-anchor="end">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="36" y="144" text-anchor="end">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="74" y="36">b = −1.5</text>
  <text class="fig-note" x="108" y="84" text-anchor="middle">w<tspan dy="3">1</tspan><tspan dy="-3"> = 1</tspan></text>
  <text class="fig-note" x="74" y="152">w<tspan dy="3">2</tspan><tspan dy="-3"> = 1</tspan></text>
  <text class="fig-text" x="160" y="94" text-anchor="middle">0.5</text>
  <text class="fig-text" x="256" y="94">ŷ = 1</text>
  <text class="fig-note" x="220.5" y="126" text-anchor="middle">step</text>
  <text class="fig-text" x="150" y="168" text-anchor="middle">1×1 + 1×1 + 1×(−1.5) = 0.5</text>
  <path class="fig-line" d="M56 180 H256" marker-end="url(#androw-arrow)"/>
  <text class="fig-note" x="156" y="200" text-anchor="middle">forward</text>
</svg>
```

```html figure=andline
<svg viewBox="0 0 300 246" role="img" aria-label="The four corners of the AND table in the plane, x1 across and x2 up. Squares at (0, 0), (0, 1) and (1, 0) have output 0; a triangle at (1, 1) has output 1. The solid highlighted line x1 + x2 = 1.5 runs from (1.5, 0) to (0, 1.5); the side away from the origin is tinted and labelled z at least 0, y-hat = 1, and holds only (1, 1). The side of the origin is labelled z below 0, y-hat = 0. A dashed line, x1 + x2 = 4/3, from the other weights, lies a little closer to the origin and also separates the corners.">
  <style>.andline-yes { fill: var(--accent); fill-opacity: 0.10; } .andline-cut { fill: none; stroke: var(--accent); stroke-width: 2; } .andline-alt { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 5 3; } .andline-mark { fill: var(--muted); } .andline-one { fill: var(--fg); }</style>
  <path class="andline-yes" d="M256 238 L268 238 L268 10 L40 10 L40 22 Z"/>
  <path class="fig-line" d="M40 220.5 H276 M58.5 238 V6"/>
  <path class="andline-alt" d="M236 238 L40 42"/>
  <path class="andline-cut" d="M256 238 L40 22"/>
  <rect class="andline-mark" x="52" y="214" width="12" height="12"/>
  <rect class="andline-mark" x="52" y="94" width="12" height="12"/>
  <rect class="andline-mark" x="172" y="214" width="12" height="12"/>
  <path class="andline-one" d="M178 93 L185 106 L171 106 Z"/>
  <text class="fig-note" x="68" y="236">(0, 0)</text>
  <text class="fig-note" x="178" y="236" text-anchor="middle">(1, 0)</text>
  <text class="fig-note" x="48" y="104" text-anchor="end">(0, 1)</text>
  <text class="fig-text" x="190" y="104">(1, 1)</text>
  <text class="fig-text" x="274" y="214" text-anchor="end">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="64" y="16">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="150" y="128">x<tspan dy="3">1</tspan><tspan dy="-3"> + x</tspan><tspan dy="3">2</tspan><tspan dy="-3"> = 1.5</tspan></text>
  <text class="fig-text" x="190" y="40">ŷ = 1 side</text>
  <text class="fig-note" x="66" y="200">ŷ = 0 side</text>
  <text class="fig-note" x="150" y="180" text-anchor="end">other weights</text>
</svg>
```

```html figure=cut
<svg viewBox="0 0 300 166" role="img" aria-label="Two number lines, one above the other, each cut at the same place. Top: price per square foot from 0 to 6,000, with dots at 520, 3,500 and 5,000 and the cut at 3,000; prices below give output 0, prices at or above give output 1, the tinted side. Bottom: the AND perceptron's sums from -2 to 2, with a dot at -1.5, two dots at -0.5 and one at 0.5, and the cut at 0; sums below give y-hat = 0, sums at or above give y-hat = 1.">
  <style>.cut-yes { fill: var(--accent); fill-opacity: 0.12; } .cut-at { fill: none; stroke: var(--accent); stroke-width: 2; } .cut-dot { fill: var(--fg); }</style>
  <text class="fig-note" x="8" y="14">price per sq ft</text>
  <rect class="cut-yes" x="150" y="26" width="130" height="30"/>
  <path class="fig-line" d="M20 48.5 H280"/>
  <path class="cut-at" d="M150 24 V58"/>
  <circle class="cut-dot" cx="42.5" cy="48" r="4"/>
  <circle class="cut-dot" cx="171.7" cy="48" r="4"/>
  <circle class="cut-dot" cx="236.7" cy="48" r="4"/>
  <text class="fig-note" x="42.5" y="38" text-anchor="middle">520</text>
  <text class="fig-text" x="171.7" y="38" text-anchor="middle">3,500</text>
  <text class="fig-text" x="236.7" y="38" text-anchor="middle">5,000</text>
  <text class="fig-note" x="85" y="72" text-anchor="middle">output 0</text>
  <text class="fig-text" x="150" y="72" text-anchor="middle">3,000</text>
  <text class="fig-note" x="215" y="72" text-anchor="middle">output 1</text>
  <text class="fig-note" x="8" y="96">perceptron sum z</text>
  <rect class="cut-yes" x="150" y="108" width="130" height="30"/>
  <path class="fig-line" d="M20 132.5 H280"/>
  <path class="cut-at" d="M150 106 V142"/>
  <circle class="cut-dot" cx="52.5" cy="132" r="4"/>
  <circle class="cut-dot" cx="117.5" cy="132" r="4"/>
  <circle class="cut-dot" cx="117.5" cy="122" r="4"/>
  <circle class="cut-dot" cx="182.5" cy="132" r="4"/>
  <text class="fig-note" x="52.5" y="122" text-anchor="middle">−1.5</text>
  <text class="fig-note" x="117.5" y="112" text-anchor="middle">−0.5</text>
  <text class="fig-text" x="182.5" y="122" text-anchor="middle">0.5</text>
  <text class="fig-note" x="85" y="158" text-anchor="middle">ŷ = 0</text>
  <text class="fig-text" x="150" y="158" text-anchor="middle">0</text>
  <text class="fig-note" x="215" y="158" text-anchor="middle">ŷ = 1</text>
</svg>
```
