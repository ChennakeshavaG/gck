## Figures

```html figure=div
<svg viewBox="0 0 300 150" role="img" aria-label="Group 1's sum of squares, 44, divided two ways. Treated as a whole population, it is divided by N, 9: variance 4.89, standard deviation 2.211. Treated as a sample, it is divided by n minus 1, 8: variance 5.5, standard deviation 2.345. The divisor is the only difference.">
  <style>.div-dot { fill: var(--muted); } .div-hi { fill: var(--accent); } .div-mean { stroke: var(--fg); stroke-width: 1.5; fill: none; } .div-gap { stroke: var(--fg); fill: none; } .div-acc { stroke: var(--accent); fill: none; stroke-width: 1.5; } .div-acct { fill: var(--accent); } .div-cell { fill: var(--surface); stroke: var(--line); } .div-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="div-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" x="90" y="8" width="120" height="26" rx="3"/>
  <text class="fig-note" x="150" y="25" text-anchor="middle">SS = 44</text>
  <path class="fig-line" d="M120 34 L76 70" marker-end="url(#div-arrow)"/>
  <text class="fig-note" x="8" y="56" text-anchor="start">population</text>
  <rect class="div-pick" x="8" y="72" width="136" height="26" rx="3"/>
  <text class="fig-text" x="76" y="89" text-anchor="middle">÷ N = 9</text>
  <text class="fig-note" x="76" y="120" text-anchor="middle">variance 4.89</text>
  <text class="fig-text" x="76" y="140" text-anchor="middle">sd 2.211</text>
  <path class="fig-line" d="M180 34 L224 70" marker-end="url(#div-arrow)"/>
  <text class="fig-note" x="292" y="56" text-anchor="end">sample</text>
  <rect class="div-pick" x="156" y="72" width="136" height="26" rx="3"/>
  <text class="fig-text" x="224" y="89" text-anchor="middle">÷ (n − 1) = 8</text>
  <text class="fig-note" x="224" y="120" text-anchor="middle">variance 5.5</text>
  <text class="fig-text" x="224" y="140" text-anchor="middle">sd 2.345</text>
</svg>
```

```html figure=draws
<svg viewBox="0 0 300 244" role="img" aria-label="All nine ways to draw two values, one after the other, from the population 2, 4, 9, whose variance is 8.67. Each small axis shows the two values drawn and the sum of squares of the pair: 0 for 2,2, 4,4 and 9,9; 2 for 2,4 and 4,2; 24.5 for 2,9 and 9,2; 12.5 for 4,9 and 9,4. The nine sums add to 78. Divided by n minus 1, which is 1, they average 8.67, the population variance. Divided by n, 2, they average 4.33.">
  <style>.draws-dot { fill: var(--muted); } .draws-hi { fill: var(--accent); } .draws-mean { stroke: var(--fg); stroke-width: 1.5; fill: none; } .draws-gap { stroke: var(--fg); fill: none; } .draws-acc { stroke: var(--accent); fill: none; stroke-width: 1.5; } .draws-acct { fill: var(--accent); } .draws-cell { fill: var(--surface); stroke: var(--line); } .draws-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">population 2, 4, 9; variance 8.67</text>
  <text class="fig-note" x="8" y="34">every way to draw two values</text>
  <path class="fig-line" d="M10 64 H98"/>
  <path class="fig-line" d="M30 64 V67"/>
  <text class="fig-note" x="30" y="77" text-anchor="middle">2</text>
  <path class="fig-line" d="M46 64 V67"/>
  <text class="fig-note" x="46" y="77" text-anchor="middle">4</text>
  <path class="fig-line" d="M86 64 V67"/>
  <text class="fig-note" x="86" y="77" text-anchor="middle">9</text>
  <text class="fig-note" x="54" y="93" text-anchor="middle">SS 0</text>
  <path class="fig-line" d="M106 64 H194"/>
  <path class="fig-line" d="M126 64 V67"/>
  <text class="fig-note" x="126" y="77" text-anchor="middle">2</text>
  <path class="fig-line" d="M142 64 V67"/>
  <text class="fig-note" x="142" y="77" text-anchor="middle">4</text>
  <path class="fig-line" d="M182 64 V67"/>
  <text class="fig-note" x="182" y="77" text-anchor="middle">9</text>
  <text class="fig-note" x="150" y="93" text-anchor="middle">SS 2</text>
  <path class="fig-line" d="M202 64 H290"/>
  <path class="fig-line" d="M222 64 V67"/>
  <text class="fig-note" x="222" y="77" text-anchor="middle">2</text>
  <path class="fig-line" d="M238 64 V67"/>
  <text class="fig-note" x="238" y="77" text-anchor="middle">4</text>
  <path class="fig-line" d="M278 64 V67"/>
  <text class="fig-note" x="278" y="77" text-anchor="middle">9</text>
  <text class="fig-note" x="246" y="93" text-anchor="middle">SS 24.5</text>
  <path class="fig-line" d="M10 114 H98"/>
  <path class="fig-line" d="M30 114 V117"/>
  <text class="fig-note" x="30" y="127" text-anchor="middle">2</text>
  <path class="fig-line" d="M46 114 V117"/>
  <text class="fig-note" x="46" y="127" text-anchor="middle">4</text>
  <path class="fig-line" d="M86 114 V117"/>
  <text class="fig-note" x="86" y="127" text-anchor="middle">9</text>
  <text class="fig-note" x="54" y="143" text-anchor="middle">SS 2</text>
  <path class="fig-line" d="M106 114 H194"/>
  <path class="fig-line" d="M126 114 V117"/>
  <text class="fig-note" x="126" y="127" text-anchor="middle">2</text>
  <path class="fig-line" d="M142 114 V117"/>
  <text class="fig-note" x="142" y="127" text-anchor="middle">4</text>
  <path class="fig-line" d="M182 114 V117"/>
  <text class="fig-note" x="182" y="127" text-anchor="middle">9</text>
  <text class="fig-note" x="150" y="143" text-anchor="middle">SS 0</text>
  <path class="fig-line" d="M202 114 H290"/>
  <path class="fig-line" d="M222 114 V117"/>
  <text class="fig-note" x="222" y="127" text-anchor="middle">2</text>
  <path class="fig-line" d="M238 114 V117"/>
  <text class="fig-note" x="238" y="127" text-anchor="middle">4</text>
  <path class="fig-line" d="M278 114 V117"/>
  <text class="fig-note" x="278" y="127" text-anchor="middle">9</text>
  <text class="fig-note" x="246" y="143" text-anchor="middle">SS 12.5</text>
  <path class="fig-line" d="M10 164 H98"/>
  <path class="fig-line" d="M30 164 V167"/>
  <text class="fig-note" x="30" y="177" text-anchor="middle">2</text>
  <path class="fig-line" d="M46 164 V167"/>
  <text class="fig-note" x="46" y="177" text-anchor="middle">4</text>
  <path class="fig-line" d="M86 164 V167"/>
  <text class="fig-note" x="86" y="177" text-anchor="middle">9</text>
  <text class="fig-note" x="54" y="193" text-anchor="middle">SS 24.5</text>
  <path class="fig-line" d="M106 164 H194"/>
  <path class="fig-line" d="M126 164 V167"/>
  <text class="fig-note" x="126" y="177" text-anchor="middle">2</text>
  <path class="fig-line" d="M142 164 V167"/>
  <text class="fig-note" x="142" y="177" text-anchor="middle">4</text>
  <path class="fig-line" d="M182 164 V167"/>
  <text class="fig-note" x="182" y="177" text-anchor="middle">9</text>
  <text class="fig-note" x="150" y="193" text-anchor="middle">SS 12.5</text>
  <path class="fig-line" d="M202 164 H290"/>
  <path class="fig-line" d="M222 164 V167"/>
  <text class="fig-note" x="222" y="177" text-anchor="middle">2</text>
  <path class="fig-line" d="M238 164 V167"/>
  <text class="fig-note" x="238" y="177" text-anchor="middle">4</text>
  <path class="fig-line" d="M278 164 V167"/>
  <text class="fig-note" x="278" y="177" text-anchor="middle">9</text>
  <text class="fig-note" x="246" y="193" text-anchor="middle">SS 0</text>
  <g data-count="18"><circle class="draws-hi" cx="30" cy="60" r="3" data-item/><circle class="draws-hi" cx="30" cy="53.5" r="3" data-item/><circle class="draws-hi" cx="126" cy="60" r="3" data-item/><circle class="draws-hi" cx="142" cy="60" r="3" data-item/><circle class="draws-hi" cx="222" cy="60" r="3" data-item/><circle class="draws-hi" cx="278" cy="60" r="3" data-item/><circle class="draws-hi" cx="46" cy="110" r="3" data-item/><circle class="draws-hi" cx="30" cy="110" r="3" data-item/><circle class="draws-hi" cx="142" cy="110" r="3" data-item/><circle class="draws-hi" cx="142" cy="103.5" r="3" data-item/><circle class="draws-hi" cx="238" cy="110" r="3" data-item/><circle class="draws-hi" cx="278" cy="110" r="3" data-item/><circle class="draws-hi" cx="86" cy="160" r="3" data-item/><circle class="draws-hi" cx="30" cy="160" r="3" data-item/><circle class="draws-hi" cx="182" cy="160" r="3" data-item/><circle class="draws-hi" cx="142" cy="160" r="3" data-item/><circle class="draws-hi" cx="278" cy="160" r="3" data-item/><circle class="draws-hi" cx="278" cy="153.5" r="3" data-item/></g>
  <text class="fig-text draws-acct" x="8" y="218">SS ÷ (n − 1), averaged: 8.67</text>
  <text class="fig-note" x="8" y="236">SS ÷ n, averaged: 4.33</text>
</svg>
```

```html figure=free
<svg viewBox="0 0 300 214" role="img" aria-label="Three rows of boxes, each row with a fixed total. Two numbers adding to 80: 55 is chosen, 25 is fixed, so 1 is free. Three numbers adding to 100: 45 and 35 are chosen, 20 is fixed, so 2 are free. The nine deviations of group 1, which must add to 0: the first eight are minus 3, 3, 0, minus 2, 2, 3, 0, minus 3, and the ninth is fixed at 0, so 8 are free.">
  <style>.free-cell { fill: var(--surface); stroke: var(--line); } .free-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 2; stroke-dasharray: 4 3; } .free-acct { fill: var(--accent); }</style>
  <text class="fig-note" x="10" y="18">a + b = 80</text>
  <text class="fig-text" x="290" y="18" text-anchor="end">1 free</text>
  <rect class="free-cell" x="10" y="28" width="28" height="24" rx="3"/>
  <text class="fig-note" x="24" y="44" text-anchor="middle">55</text>
  <rect class="free-pick" x="41.5" y="28" width="28" height="24" rx="3"/>
  <text class="fig-text free-acct" x="55.5" y="44" text-anchor="middle">25</text>
  <text class="fig-note" x="10" y="82">a + b + c = 100</text>
  <text class="fig-text" x="290" y="82" text-anchor="end">2 free</text>
  <rect class="free-cell" x="10" y="92" width="28" height="24" rx="3"/>
  <text class="fig-note" x="24" y="108" text-anchor="middle">45</text>
  <rect class="free-cell" x="41.5" y="92" width="28" height="24" rx="3"/>
  <text class="fig-note" x="55.5" y="108" text-anchor="middle">35</text>
  <rect class="free-pick" x="73" y="92" width="28" height="24" rx="3"/>
  <text class="fig-text free-acct" x="87" y="108" text-anchor="middle">20</text>
  <text class="fig-note" x="10" y="146">group 1 deviations add to 0</text>
  <text class="fig-text" x="290" y="146" text-anchor="end">8 free</text>
  <rect class="free-cell" x="10" y="156" width="28" height="24" rx="3"/>
  <text class="fig-note" x="24" y="172" text-anchor="middle">−3</text>
  <rect class="free-cell" x="41.5" y="156" width="28" height="24" rx="3"/>
  <text class="fig-note" x="55.5" y="172" text-anchor="middle">3</text>
  <rect class="free-cell" x="73" y="156" width="28" height="24" rx="3"/>
  <text class="fig-note" x="87" y="172" text-anchor="middle">0</text>
  <rect class="free-cell" x="104.5" y="156" width="28" height="24" rx="3"/>
  <text class="fig-note" x="118.5" y="172" text-anchor="middle">−2</text>
  <rect class="free-cell" x="136" y="156" width="28" height="24" rx="3"/>
  <text class="fig-note" x="150" y="172" text-anchor="middle">2</text>
  <rect class="free-cell" x="167.5" y="156" width="28" height="24" rx="3"/>
  <text class="fig-note" x="181.5" y="172" text-anchor="middle">3</text>
  <rect class="free-cell" x="199" y="156" width="28" height="24" rx="3"/>
  <text class="fig-note" x="213" y="172" text-anchor="middle">0</text>
  <rect class="free-cell" x="230.5" y="156" width="28" height="24" rx="3"/>
  <text class="fig-note" x="244.5" y="172" text-anchor="middle">−3</text>
  <rect class="free-pick" x="262" y="156" width="28" height="24" rx="3"/>
  <text class="fig-text free-acct" x="276" y="172" text-anchor="middle">0</text>
  <text class="fig-text free-acct" x="290" y="202" text-anchor="end">dashed: fixed by the total</text>
</svg>
```
