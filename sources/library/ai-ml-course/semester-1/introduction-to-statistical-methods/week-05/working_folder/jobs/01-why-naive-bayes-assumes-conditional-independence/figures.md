## Figures

```html figure=lastcell
<svg viewBox="0 0 300 190" role="img" aria-label="Two yes-or-no features in one class have four combinations, 00, 01, 10 and 11. 1: three probabilities are stored, 0.4, 0.3 and 0.2, and the fourth is unknown. 2: the three add to 0.9. 3: the fourth is 1 minus 0.9, which is 0.1.">
  <style>.lastcell-box { fill: none; stroke: var(--muted); } .lastcell-boxnew { fill: none; stroke: var(--accent); stroke-width: 2; } .lastcell-calc { fill: none; stroke: var(--muted); stroke-dasharray: 3 2; } .lastcell-calcnew { fill: none; stroke: var(--accent); stroke-dasharray: 3 2; } .lastcell-acc { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="16">1  three numbers stored</text>
  <text class="fig-text" x="292" y="16" text-anchor="end">2<tspan dy="-4">2</tspan><tspan dy="4"> = 4 cells</tspan></text>
  <rect class="lastcell-box" x="60" y="24" width="52" height="24" rx="2"/>
  <text class="fig-text" x="86" y="40" text-anchor="middle">0.4</text>
  <rect class="lastcell-box" x="118" y="24" width="52" height="24" rx="2"/>
  <text class="fig-text" x="144" y="40" text-anchor="middle">0.3</text>
  <rect class="lastcell-box" x="176" y="24" width="52" height="24" rx="2"/>
  <text class="fig-text" x="202" y="40" text-anchor="middle">0.2</text>
  <rect class="lastcell-calc" x="234" y="24" width="52" height="24" rx="2"/>
  <text class="fig-note" x="260" y="40" text-anchor="middle">?</text>
  <text class="fig-note" x="8" y="62">X<tspan dy="3">1</tspan><tspan dy="-3"></tspan>X<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="86" y="62" text-anchor="middle">00</text>
  <text class="fig-note" x="144" y="62" text-anchor="middle">01</text>
  <text class="fig-note" x="202" y="62" text-anchor="middle">10</text>
  <text class="fig-note" x="260" y="62" text-anchor="middle">11</text>
  <path class="fig-line" d="M8 74 H292"/>
  <text class="fig-note" x="8" y="92">2  add the three</text>
  <text class="fig-text" x="292" y="92" text-anchor="end">0.4 + 0.3 + 0.2 = 0.9</text>
  <rect class="lastcell-boxnew" x="60" y="100" width="52" height="24" rx="2"/>
  <text class="fig-text lastcell-acc" x="86" y="116" text-anchor="middle">0.4</text>
  <rect class="lastcell-boxnew" x="118" y="100" width="52" height="24" rx="2"/>
  <text class="fig-text lastcell-acc" x="144" y="116" text-anchor="middle">0.3</text>
  <rect class="lastcell-boxnew" x="176" y="100" width="52" height="24" rx="2"/>
  <text class="fig-text lastcell-acc" x="202" y="116" text-anchor="middle">0.2</text>
  <rect class="lastcell-calc" x="234" y="100" width="52" height="24" rx="2"/>
  <text class="fig-note" x="260" y="116" text-anchor="middle">?</text>
  <path class="fig-line" d="M8 134 H292"/>
  <text class="fig-note" x="8" y="152">3  last = 1 minus the sum</text>
  <text class="fig-text" x="292" y="152" text-anchor="end">1 - 0.9 = 0.1</text>
  <rect class="lastcell-box" x="60" y="160" width="52" height="24" rx="2"/>
  <text class="fig-text" x="86" y="176" text-anchor="middle">0.4</text>
  <rect class="lastcell-box" x="118" y="160" width="52" height="24" rx="2"/>
  <text class="fig-text" x="144" y="176" text-anchor="middle">0.3</text>
  <rect class="lastcell-box" x="176" y="160" width="52" height="24" rx="2"/>
  <text class="fig-text" x="202" y="176" text-anchor="middle">0.2</text>
  <rect class="lastcell-calcnew" x="234" y="160" width="52" height="24" rx="2"/>
  <text class="fig-text lastcell-acc" x="260" y="176" text-anchor="middle">0.1</text>
</svg>
```

```html figure=full
<svg viewBox="0 0 300 286" role="img" aria-label="Four steps for three yes-or-no features. 1: one class, Y = 0, has 8 combinations of X1 X2 X3, from 000 to 111, one cell each: 2 to the n is 8. 2: the last cell is 1 minus the rest, so 7 are stored. 3: a second table for Y = 1, 14 stored. 4: the prior adds one stored number, P(Y = 1), with P(Y = 0) as 1 minus it: 15 in all.">
  <style>.full-old { fill: var(--muted); } .full-new { fill: var(--accent); } .full-calc { fill: none; stroke: var(--muted); stroke-dasharray: 3 2; } .full-calcnew { fill: none; stroke: var(--accent); stroke-dasharray: 3 2; } .full-acc { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="16">1  every combination, one class</text>
  <text class="fig-text" x="292" y="16" text-anchor="end">2<tspan dy="-4">n</tspan><tspan dy="4"> = 8</tspan></text>
  <g data-count="8"><rect class="full-new" x="52" y="24" width="26" height="16" rx="2" data-item/><rect class="full-new" x="82" y="24" width="26" height="16" rx="2" data-item/><rect class="full-new" x="112" y="24" width="26" height="16" rx="2" data-item/><rect class="full-new" x="142" y="24" width="26" height="16" rx="2" data-item/><rect class="full-new" x="172" y="24" width="26" height="16" rx="2" data-item/><rect class="full-new" x="202" y="24" width="26" height="16" rx="2" data-item/><rect class="full-new" x="232" y="24" width="26" height="16" rx="2" data-item/><rect class="full-new" x="262" y="24" width="26" height="16" rx="2" data-item/></g>
  <text class="fig-note" x="8" y="52">X<tspan dy="3">1</tspan><tspan dy="-3"></tspan>X<tspan dy="3">2</tspan><tspan dy="-3"></tspan>X<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="65" y="52" text-anchor="middle">000</text>
  <text class="fig-note" x="95" y="52" text-anchor="middle">001</text>
  <text class="fig-note" x="125" y="52" text-anchor="middle">010</text>
  <text class="fig-note" x="155" y="52" text-anchor="middle">011</text>
  <text class="fig-note" x="185" y="52" text-anchor="middle">100</text>
  <text class="fig-note" x="215" y="52" text-anchor="middle">101</text>
  <text class="fig-note" x="245" y="52" text-anchor="middle">110</text>
  <text class="fig-note" x="275" y="52" text-anchor="middle">111</text>
  <path class="fig-line" d="M8 66 H292"/>
  <text class="fig-note" x="8" y="84">2  last = 1 minus the rest</text>
  <text class="fig-text" x="292" y="84" text-anchor="end">2<tspan dy="-4">n</tspan><tspan dy="4"> - 1 = 7</tspan></text>
  <g data-count="7"><rect class="full-old" x="52" y="92" width="26" height="16" rx="2" data-item/><rect class="full-old" x="82" y="92" width="26" height="16" rx="2" data-item/><rect class="full-old" x="112" y="92" width="26" height="16" rx="2" data-item/><rect class="full-old" x="142" y="92" width="26" height="16" rx="2" data-item/><rect class="full-old" x="172" y="92" width="26" height="16" rx="2" data-item/><rect class="full-old" x="202" y="92" width="26" height="16" rx="2" data-item/><rect class="full-old" x="232" y="92" width="26" height="16" rx="2" data-item/></g>
  <rect class="full-calcnew" x="262" y="92" width="26" height="16" rx="2"/><text class="fig-note full-acc" x="275" y="104" text-anchor="middle">1-</text>
  <path class="fig-line" d="M8 120 H292"/>
  <text class="fig-note" x="8" y="138">3  one table per class</text>
  <text class="fig-text" x="292" y="138" text-anchor="end">2(2<tspan dy="-4">n</tspan><tspan dy="4"> - 1) = 14</tspan></text>
  <text class="fig-note" x="8" y="158">Y = 0</text>
  <text class="fig-note" x="8" y="178">Y = 1</text>
  <g data-count="14"><rect class="full-old" x="52" y="146" width="26" height="16" rx="2" data-item/><rect class="full-old" x="82" y="146" width="26" height="16" rx="2" data-item/><rect class="full-old" x="112" y="146" width="26" height="16" rx="2" data-item/><rect class="full-old" x="142" y="146" width="26" height="16" rx="2" data-item/><rect class="full-old" x="172" y="146" width="26" height="16" rx="2" data-item/><rect class="full-old" x="202" y="146" width="26" height="16" rx="2" data-item/><rect class="full-old" x="232" y="146" width="26" height="16" rx="2" data-item/><rect class="full-new" x="52" y="166" width="26" height="16" rx="2" data-item/><rect class="full-new" x="82" y="166" width="26" height="16" rx="2" data-item/><rect class="full-new" x="112" y="166" width="26" height="16" rx="2" data-item/><rect class="full-new" x="142" y="166" width="26" height="16" rx="2" data-item/><rect class="full-new" x="172" y="166" width="26" height="16" rx="2" data-item/><rect class="full-new" x="202" y="166" width="26" height="16" rx="2" data-item/><rect class="full-new" x="232" y="166" width="26" height="16" rx="2" data-item/></g>
  <rect class="full-calc" x="262" y="146" width="26" height="16" rx="2"/><text class="fig-note" x="275" y="158" text-anchor="middle">1-</text>
  <rect class="full-calcnew" x="262" y="166" width="26" height="16" rx="2"/><text class="fig-note full-acc" x="275" y="178" text-anchor="middle">1-</text>
  <path class="fig-line" d="M8 194 H292"/>
  <text class="fig-note" x="8" y="212">4  add the prior</text>
  <text class="fig-text" x="292" y="212" text-anchor="end">2(2<tspan dy="-4">n</tspan><tspan dy="4"> - 1) + 1 = 15</tspan></text>
  <text class="fig-note" x="8" y="232">Y = 0</text>
  <text class="fig-note" x="8" y="252">Y = 1</text>
  <text class="fig-note" x="8" y="272">P(Y)</text>
  <g data-count="15"><rect class="full-old" x="52" y="220" width="26" height="16" rx="2" data-item/><rect class="full-old" x="82" y="220" width="26" height="16" rx="2" data-item/><rect class="full-old" x="112" y="220" width="26" height="16" rx="2" data-item/><rect class="full-old" x="142" y="220" width="26" height="16" rx="2" data-item/><rect class="full-old" x="172" y="220" width="26" height="16" rx="2" data-item/><rect class="full-old" x="202" y="220" width="26" height="16" rx="2" data-item/><rect class="full-old" x="232" y="220" width="26" height="16" rx="2" data-item/><rect class="full-old" x="52" y="240" width="26" height="16" rx="2" data-item/><rect class="full-old" x="82" y="240" width="26" height="16" rx="2" data-item/><rect class="full-old" x="112" y="240" width="26" height="16" rx="2" data-item/><rect class="full-old" x="142" y="240" width="26" height="16" rx="2" data-item/><rect class="full-old" x="172" y="240" width="26" height="16" rx="2" data-item/><rect class="full-old" x="202" y="240" width="26" height="16" rx="2" data-item/><rect class="full-old" x="232" y="240" width="26" height="16" rx="2" data-item/><rect class="full-new" x="52" y="260" width="26" height="16" rx="2" data-item/></g>
  <rect class="full-calc" x="262" y="220" width="26" height="16" rx="2"/><text class="fig-note" x="275" y="232" text-anchor="middle">1-</text>
  <rect class="full-calc" x="262" y="240" width="26" height="16" rx="2"/><text class="fig-note" x="275" y="252" text-anchor="middle">1-</text>
  <rect class="full-calcnew" x="82" y="260" width="26" height="16" rx="2"/><text class="fig-note full-acc" x="95" y="272" text-anchor="middle">1-</text>
</svg>
```

```html figure=naive
<svg viewBox="0 0 300 346" role="img" aria-label="Five steps for the same three features with the assumption. 1: one feature X1 in one class has two cells, for the values 0 and 1. 2: the second is 1 minus the first, so one number per feature. 3: X2 and X3 add one each, 3 for the class. 4: the same for Y = 1, 6 in all. 5: the prior P(Y = 1) makes 7.">
  <style>.naive-old { fill: var(--muted); } .naive-new { fill: var(--accent); } .naive-calc { fill: none; stroke: var(--muted); stroke-dasharray: 3 2; } .naive-calcnew { fill: none; stroke: var(--accent); stroke-dasharray: 3 2; } .naive-acc { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="16">1  one feature, one class</text>
  <text class="fig-text" x="292" y="16" text-anchor="end">2</text>
  <g data-count="2"><rect class="naive-new" x="52" y="24" width="26" height="16" rx="2" data-item/><rect class="naive-new" x="82" y="24" width="26" height="16" rx="2" data-item/></g>
  <text class="fig-note" x="65" y="52" text-anchor="middle">0</text>
  <text class="fig-note" x="95" y="52" text-anchor="middle">1</text>
  <path class="fig-line" d="M8 62 H292"/>
  <text class="fig-note" x="8" y="80">2  one is 1 minus the other</text>
  <text class="fig-text" x="292" y="80" text-anchor="end">2 - 1 = 1</text>
  <g data-count="1"><rect class="naive-old" x="52" y="88" width="26" height="16" rx="2" data-item/></g>
  <rect class="naive-calcnew" x="82" y="88" width="26" height="16" rx="2"/><text class="fig-note naive-acc" x="95" y="100" text-anchor="middle">1-</text>
  <path class="fig-line" d="M8 116 H292"/>
  <text class="fig-note" x="8" y="134">3  every feature</text>
  <text class="fig-text" x="292" y="134" text-anchor="end">n = 3</text>
  <g data-count="3"><rect class="naive-old" x="52" y="142" width="26" height="16" rx="2" data-item/><rect class="naive-new" x="128" y="142" width="26" height="16" rx="2" data-item/><rect class="naive-new" x="204" y="142" width="26" height="16" rx="2" data-item/></g>
  <rect class="naive-calc" x="82" y="142" width="26" height="16" rx="2"/><text class="fig-note" x="95" y="154" text-anchor="middle">1-</text>
  <rect class="naive-calcnew" x="158" y="142" width="26" height="16" rx="2"/><text class="fig-note naive-acc" x="171" y="154" text-anchor="middle">1-</text>
  <rect class="naive-calcnew" x="234" y="142" width="26" height="16" rx="2"/><text class="fig-note naive-acc" x="247" y="154" text-anchor="middle">1-</text>
  <text class="fig-note" x="80" y="170" text-anchor="middle">X<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="156" y="170" text-anchor="middle">X<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="232" y="170" text-anchor="middle">X<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <path class="fig-line" d="M8 180 H292"/>
  <text class="fig-note" x="8" y="198">4  one set per class</text>
  <text class="fig-text" x="292" y="198" text-anchor="end">2n = 6</text>
  <text class="fig-note" x="8" y="218">Y = 0</text>
  <text class="fig-note" x="8" y="238">Y = 1</text>
  <g data-count="6"><rect class="naive-old" x="52" y="206" width="26" height="16" rx="2" data-item/><rect class="naive-old" x="128" y="206" width="26" height="16" rx="2" data-item/><rect class="naive-old" x="204" y="206" width="26" height="16" rx="2" data-item/><rect class="naive-new" x="52" y="226" width="26" height="16" rx="2" data-item/><rect class="naive-new" x="128" y="226" width="26" height="16" rx="2" data-item/><rect class="naive-new" x="204" y="226" width="26" height="16" rx="2" data-item/></g>
  <rect class="naive-calc" x="82" y="206" width="26" height="16" rx="2"/><text class="fig-note" x="95" y="218" text-anchor="middle">1-</text>
  <rect class="naive-calc" x="158" y="206" width="26" height="16" rx="2"/><text class="fig-note" x="171" y="218" text-anchor="middle">1-</text>
  <rect class="naive-calc" x="234" y="206" width="26" height="16" rx="2"/><text class="fig-note" x="247" y="218" text-anchor="middle">1-</text>
  <rect class="naive-calcnew" x="82" y="226" width="26" height="16" rx="2"/><text class="fig-note naive-acc" x="95" y="238" text-anchor="middle">1-</text>
  <rect class="naive-calcnew" x="158" y="226" width="26" height="16" rx="2"/><text class="fig-note naive-acc" x="171" y="238" text-anchor="middle">1-</text>
  <rect class="naive-calcnew" x="234" y="226" width="26" height="16" rx="2"/><text class="fig-note naive-acc" x="247" y="238" text-anchor="middle">1-</text>
  <path class="fig-line" d="M8 254 H292"/>
  <text class="fig-note" x="8" y="272">5  add the prior</text>
  <text class="fig-text" x="292" y="272" text-anchor="end">2n + 1 = 7</text>
  <text class="fig-note" x="8" y="292">Y = 0</text>
  <text class="fig-note" x="8" y="312">Y = 1</text>
  <text class="fig-note" x="8" y="332">P(Y)</text>
  <g data-count="7"><rect class="naive-old" x="52" y="280" width="26" height="16" rx="2" data-item/><rect class="naive-old" x="128" y="280" width="26" height="16" rx="2" data-item/><rect class="naive-old" x="204" y="280" width="26" height="16" rx="2" data-item/><rect class="naive-old" x="52" y="300" width="26" height="16" rx="2" data-item/><rect class="naive-old" x="128" y="300" width="26" height="16" rx="2" data-item/><rect class="naive-old" x="204" y="300" width="26" height="16" rx="2" data-item/><rect class="naive-new" x="52" y="320" width="26" height="16" rx="2" data-item/></g>
  <rect class="naive-calc" x="82" y="280" width="26" height="16" rx="2"/><text class="fig-note" x="95" y="292" text-anchor="middle">1-</text>
  <rect class="naive-calc" x="158" y="280" width="26" height="16" rx="2"/><text class="fig-note" x="171" y="292" text-anchor="middle">1-</text>
  <rect class="naive-calc" x="234" y="280" width="26" height="16" rx="2"/><text class="fig-note" x="247" y="292" text-anchor="middle">1-</text>
  <rect class="naive-calc" x="82" y="300" width="26" height="16" rx="2"/><text class="fig-note" x="95" y="312" text-anchor="middle">1-</text>
  <rect class="naive-calc" x="158" y="300" width="26" height="16" rx="2"/><text class="fig-note" x="171" y="312" text-anchor="middle">1-</text>
  <rect class="naive-calc" x="234" y="300" width="26" height="16" rx="2"/><text class="fig-note" x="247" y="312" text-anchor="middle">1-</text>
  <rect class="naive-calcnew" x="82" y="320" width="26" height="16" rx="2"/><text class="fig-note naive-acc" x="95" y="332" text-anchor="middle">1-</text>
</svg>
```

```html figure=growth
<svg viewBox="0 0 300 230" role="img" aria-label="Numbers to learn for n = 1 to 4 yes-or-no features, one small cell per number. Without the assumption: 3, 7, 15, 31, doubling plus one each time. With it: 3, 5, 7, 9, two more each time.">
  <style>.growth-old { fill: var(--muted); } .growth-new { fill: var(--accent); } .growth-acc { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="12">n = 1</text>
  <text class="fig-note" x="8" y="27">without</text>
  <g data-count="3"><rect class="growth-old" x="62" y="18" width="5" height="10" data-item/><rect class="growth-old" x="68.8" y="18" width="5" height="10" data-item/><rect class="growth-old" x="75.6" y="18" width="5" height="10" data-item/></g>
  <text class="fig-note" x="85.6" y="27">3</text>
  <text class="fig-note" x="8" y="41">with</text>
  <g data-count="3"><rect class="growth-new" x="62" y="32" width="5" height="10" data-item/><rect class="growth-new" x="68.8" y="32" width="5" height="10" data-item/><rect class="growth-new" x="75.6" y="32" width="5" height="10" data-item/></g>
  <text class="fig-text growth-acc" x="85.6" y="41">3</text>
  <path class="fig-line" d="M8 54 H292"/>
  <text class="fig-text" x="8" y="72">n = 2</text>
  <text class="fig-note" x="8" y="87">without</text>
  <g data-count="7"><rect class="growth-old" x="62" y="78" width="5" height="10" data-item/><rect class="growth-old" x="68.8" y="78" width="5" height="10" data-item/><rect class="growth-old" x="75.6" y="78" width="5" height="10" data-item/><rect class="growth-old" x="82.4" y="78" width="5" height="10" data-item/><rect class="growth-old" x="89.2" y="78" width="5" height="10" data-item/><rect class="growth-old" x="96" y="78" width="5" height="10" data-item/><rect class="growth-old" x="102.8" y="78" width="5" height="10" data-item/></g>
  <text class="fig-note" x="112.8" y="87">7</text>
  <text class="fig-note" x="8" y="101">with</text>
  <g data-count="5"><rect class="growth-new" x="62" y="92" width="5" height="10" data-item/><rect class="growth-new" x="68.8" y="92" width="5" height="10" data-item/><rect class="growth-new" x="75.6" y="92" width="5" height="10" data-item/><rect class="growth-new" x="82.4" y="92" width="5" height="10" data-item/><rect class="growth-new" x="89.2" y="92" width="5" height="10" data-item/></g>
  <text class="fig-text growth-acc" x="99.2" y="101">5</text>
  <path class="fig-line" d="M8 114 H292"/>
  <text class="fig-text" x="8" y="132">n = 3</text>
  <text class="fig-note" x="8" y="147">without</text>
  <g data-count="15"><rect class="growth-old" x="62" y="138" width="5" height="10" data-item/><rect class="growth-old" x="68.8" y="138" width="5" height="10" data-item/><rect class="growth-old" x="75.6" y="138" width="5" height="10" data-item/><rect class="growth-old" x="82.4" y="138" width="5" height="10" data-item/><rect class="growth-old" x="89.2" y="138" width="5" height="10" data-item/><rect class="growth-old" x="96" y="138" width="5" height="10" data-item/><rect class="growth-old" x="102.8" y="138" width="5" height="10" data-item/><rect class="growth-old" x="109.6" y="138" width="5" height="10" data-item/><rect class="growth-old" x="116.4" y="138" width="5" height="10" data-item/><rect class="growth-old" x="123.2" y="138" width="5" height="10" data-item/><rect class="growth-old" x="130" y="138" width="5" height="10" data-item/><rect class="growth-old" x="136.8" y="138" width="5" height="10" data-item/><rect class="growth-old" x="143.6" y="138" width="5" height="10" data-item/><rect class="growth-old" x="150.4" y="138" width="5" height="10" data-item/><rect class="growth-old" x="157.2" y="138" width="5" height="10" data-item/></g>
  <text class="fig-note" x="167.2" y="147">15</text>
  <text class="fig-note" x="8" y="161">with</text>
  <g data-count="7"><rect class="growth-new" x="62" y="152" width="5" height="10" data-item/><rect class="growth-new" x="68.8" y="152" width="5" height="10" data-item/><rect class="growth-new" x="75.6" y="152" width="5" height="10" data-item/><rect class="growth-new" x="82.4" y="152" width="5" height="10" data-item/><rect class="growth-new" x="89.2" y="152" width="5" height="10" data-item/><rect class="growth-new" x="96" y="152" width="5" height="10" data-item/><rect class="growth-new" x="102.8" y="152" width="5" height="10" data-item/></g>
  <text class="fig-text growth-acc" x="112.8" y="161">7</text>
  <path class="fig-line" d="M8 174 H292"/>
  <text class="fig-text" x="8" y="192">n = 4</text>
  <text class="fig-note" x="8" y="207">without</text>
  <g data-count="31"><rect class="growth-old" x="62" y="198" width="5" height="10" data-item/><rect class="growth-old" x="68.8" y="198" width="5" height="10" data-item/><rect class="growth-old" x="75.6" y="198" width="5" height="10" data-item/><rect class="growth-old" x="82.4" y="198" width="5" height="10" data-item/><rect class="growth-old" x="89.2" y="198" width="5" height="10" data-item/><rect class="growth-old" x="96" y="198" width="5" height="10" data-item/><rect class="growth-old" x="102.8" y="198" width="5" height="10" data-item/><rect class="growth-old" x="109.6" y="198" width="5" height="10" data-item/><rect class="growth-old" x="116.4" y="198" width="5" height="10" data-item/><rect class="growth-old" x="123.2" y="198" width="5" height="10" data-item/><rect class="growth-old" x="130" y="198" width="5" height="10" data-item/><rect class="growth-old" x="136.8" y="198" width="5" height="10" data-item/><rect class="growth-old" x="143.6" y="198" width="5" height="10" data-item/><rect class="growth-old" x="150.4" y="198" width="5" height="10" data-item/><rect class="growth-old" x="157.2" y="198" width="5" height="10" data-item/><rect class="growth-old" x="164" y="198" width="5" height="10" data-item/><rect class="growth-old" x="170.8" y="198" width="5" height="10" data-item/><rect class="growth-old" x="177.6" y="198" width="5" height="10" data-item/><rect class="growth-old" x="184.4" y="198" width="5" height="10" data-item/><rect class="growth-old" x="191.2" y="198" width="5" height="10" data-item/><rect class="growth-old" x="198" y="198" width="5" height="10" data-item/><rect class="growth-old" x="204.8" y="198" width="5" height="10" data-item/><rect class="growth-old" x="211.6" y="198" width="5" height="10" data-item/><rect class="growth-old" x="218.4" y="198" width="5" height="10" data-item/><rect class="growth-old" x="225.2" y="198" width="5" height="10" data-item/><rect class="growth-old" x="232" y="198" width="5" height="10" data-item/><rect class="growth-old" x="238.8" y="198" width="5" height="10" data-item/><rect class="growth-old" x="245.6" y="198" width="5" height="10" data-item/><rect class="growth-old" x="252.4" y="198" width="5" height="10" data-item/><rect class="growth-old" x="259.2" y="198" width="5" height="10" data-item/><rect class="growth-old" x="266" y="198" width="5" height="10" data-item/></g>
  <text class="fig-note" x="276" y="207">31</text>
  <text class="fig-note" x="8" y="221">with</text>
  <g data-count="9"><rect class="growth-new" x="62" y="212" width="5" height="10" data-item/><rect class="growth-new" x="68.8" y="212" width="5" height="10" data-item/><rect class="growth-new" x="75.6" y="212" width="5" height="10" data-item/><rect class="growth-new" x="82.4" y="212" width="5" height="10" data-item/><rect class="growth-new" x="89.2" y="212" width="5" height="10" data-item/><rect class="growth-new" x="96" y="212" width="5" height="10" data-item/><rect class="growth-new" x="102.8" y="212" width="5" height="10" data-item/><rect class="growth-new" x="109.6" y="212" width="5" height="10" data-item/><rect class="growth-new" x="116.4" y="212" width="5" height="10" data-item/></g>
  <text class="fig-text growth-acc" x="126.4" y="221">9</text>
</svg>
```

```html figure=twice
<svg viewBox="0 0 300 190" role="img" aria-label="A prior of 0.5 for each class and one feature with probability 0.8 in spam and 0.2 in normal mail. Counted once, the numerators are 0.40 and 0.10 and P(spam) is 0.80. The same feature counted twice gives 0.32 and 0.02, and P(spam) rises to 0.94. Spam wins both times.">
  <style>.twice-track { fill: none; stroke: var(--muted); } .twice-bar { fill: var(--accent); } .twice-acc { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="12">counted once</text>
  <text class="fig-note" x="8" y="30">spam: 0.5 × 0.8 = 0.40</text>
  <text class="fig-note" x="8" y="45">normal: 0.5 × 0.2 = 0.10</text>
  <text class="fig-note" x="8" y="67">P(spam)</text>
  <rect class="twice-track" x="72" y="56" width="180" height="14" rx="2"/>
  <rect class="twice-bar" x="72" y="56" width="144.0" height="14" rx="2" data-value="0.800" data-dim="w"/>
  <text class="fig-text twice-acc" x="258" y="67">0.80</text>
  <text class="fig-note" x="72" y="84" text-anchor="middle">0</text>
  <text class="fig-note" x="252" y="84" text-anchor="middle">1</text>
  <path class="fig-line" d="M8 94 H292"/>
  <text class="fig-text" x="8" y="112">counted twice</text>
  <text class="fig-note" x="8" y="130">spam: 0.5 × 0.8 × 0.8 = 0.32</text>
  <text class="fig-note" x="8" y="145">normal: 0.5 × 0.2 × 0.2 = 0.02</text>
  <text class="fig-note" x="8" y="167">P(spam)</text>
  <rect class="twice-track" x="72" y="156" width="180" height="14" rx="2"/>
  <rect class="twice-bar" x="72" y="156" width="169.4" height="14" rx="2" data-value="0.941" data-dim="w"/>
  <text class="fig-text twice-acc" x="258" y="167">0.94</text>
  <text class="fig-note" x="72" y="184" text-anchor="middle">0</text>
  <text class="fig-note" x="252" y="184" text-anchor="middle">1</text>
</svg>
```
