## Figures

```html figure=table
<svg viewBox="0 0 300 190" role="img" aria-label="The new message as five word tiles: Lunch, then Money four times. Below, the frequency table of the 24 training emails: Dear 8 normal and 2 spam, total 10; Friend 5 and 1, total 6; Lunch 3 and 0, total 3; Money 1 and 4, total 5; columns 17 normal, 7 spam, 24 in all. The Lunch tile and the 0 in the Lunch and spam cell are circled.">
  <style>.table-tile { fill: var(--surface); stroke: var(--line); } .table-hit { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .table-ring { fill: none; stroke: var(--accent); stroke-width: 1.5; } .table-acc { fill: var(--accent); }</style>
  <rect class="table-hit" x="8" y="8" width="52" height="22" rx="3"/>
  <text class="fig-text" x="34" y="23" text-anchor="middle">Lunch</text>
  <rect class="table-tile" x="64" y="8" width="52" height="22" rx="3"/>
  <text class="fig-note" x="90" y="23" text-anchor="middle">Money</text>
  <rect class="table-tile" x="120" y="8" width="52" height="22" rx="3"/>
  <text class="fig-note" x="146" y="23" text-anchor="middle">Money</text>
  <rect class="table-tile" x="176" y="8" width="52" height="22" rx="3"/>
  <text class="fig-note" x="202" y="23" text-anchor="middle">Money</text>
  <rect class="table-tile" x="232" y="8" width="52" height="22" rx="3"/>
  <text class="fig-note" x="258" y="23" text-anchor="middle">Money</text>
  <text class="fig-note" x="130" y="58" text-anchor="middle">normal</text><text class="fig-note" x="198" y="58" text-anchor="middle">spam</text><text class="fig-note" x="262" y="58" text-anchor="middle">total</text>
  <text class="fig-note" x="8" y="78">Dear</text><text class="fig-note" x="130" y="78" text-anchor="middle">8</text><text class="fig-note" x="198" y="78" text-anchor="middle">2</text><text class="fig-note" x="262" y="78" text-anchor="middle">10</text>
  <text class="fig-note" x="8" y="96">Friend</text><text class="fig-note" x="130" y="96" text-anchor="middle">5</text><text class="fig-note" x="198" y="96" text-anchor="middle">1</text><text class="fig-note" x="262" y="96" text-anchor="middle">6</text>
  <text class="fig-text" x="8" y="114">Lunch</text><text class="fig-text" x="130" y="114" text-anchor="middle">3</text><text class="fig-text" x="198" y="114" text-anchor="middle">0</text><text class="fig-note" x="262" y="114" text-anchor="middle">3</text>
  <circle class="table-ring" cx="198" cy="110" r="9"/>
  <text class="fig-text" x="8" y="132">Money</text><text class="fig-text" x="130" y="132" text-anchor="middle">1</text><text class="fig-text" x="198" y="132" text-anchor="middle">4</text><text class="fig-note" x="262" y="132" text-anchor="middle">5</text>
  <path class="fig-line" d="M8 138 H292"/>
  <text class="fig-note" x="8" y="153">total</text><text class="fig-note" x="130" y="153" text-anchor="middle">17</text><text class="fig-note" x="198" y="153" text-anchor="middle">7</text><text class="fig-note" x="262" y="153" text-anchor="middle">24</text>
  <text class="fig-note table-acc" x="8" y="179">no spam email held Lunch</text>
</svg>
```

```html figure=before
<svg viewBox="0 0 300 172" role="img" aria-label="Two rows of six factors, multiplied, from the table before smoothing. Normal: prior 17/24, Lunch 3/17, then 1/17 four times for Money; product 0.0000015. Spam: prior 7/24, Lunch 0/7, then 4/7 four times; product 0. The 0/7 factor is outlined.">
  <style>.before-box { fill: var(--surface); stroke: var(--line); } .before-hit { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .before-acc { fill: var(--accent); }</style>
  <text class="fig-note" x="30" y="14" text-anchor="middle">prior</text>
  <text class="fig-note" x="78" y="14" text-anchor="middle">Lunch</text>
  <text class="fig-note" x="198" y="14" text-anchor="middle">Money, four times</text>
  <path class="fig-line" d="M104 24 V20 H292 V24"/>
  <text class="fig-text" x="8" y="42">normal</text>
  <rect class="before-box" x="8" y="48" width="44" height="24" rx="3"/>
  <text class="fig-note" x="30" y="64" text-anchor="middle">17/24</text>
  <rect class="before-box" x="56" y="48" width="44" height="24" rx="3"/>
  <text class="fig-note" x="78" y="64" text-anchor="middle">3/17</text>
  <rect class="before-box" x="104" y="48" width="44" height="24" rx="3"/>
  <text class="fig-note" x="126" y="64" text-anchor="middle">1/17</text>
  <rect class="before-box" x="152" y="48" width="44" height="24" rx="3"/>
  <text class="fig-note" x="174" y="64" text-anchor="middle">1/17</text>
  <rect class="before-box" x="200" y="48" width="44" height="24" rx="3"/>
  <text class="fig-note" x="222" y="64" text-anchor="middle">1/17</text>
  <rect class="before-box" x="248" y="48" width="44" height="24" rx="3"/>
  <text class="fig-note" x="270" y="64" text-anchor="middle">1/17</text>
  <text class="fig-note" x="292" y="92" text-anchor="end">product 0.0000015</text>
  <text class="fig-text" x="8" y="110">spam</text>
  <rect class="before-box" x="8" y="116" width="44" height="24" rx="3"/>
  <text class="fig-note" x="30" y="132" text-anchor="middle">7/24</text>
  <rect class="before-hit" x="56" y="116" width="44" height="24" rx="3"/>
  <text class="fig-text" x="78" y="132" text-anchor="middle">0/7</text>
  <rect class="before-box" x="104" y="116" width="44" height="24" rx="3"/>
  <text class="fig-note" x="126" y="132" text-anchor="middle">4/7</text>
  <rect class="before-box" x="152" y="116" width="44" height="24" rx="3"/>
  <text class="fig-note" x="174" y="132" text-anchor="middle">4/7</text>
  <rect class="before-box" x="200" y="116" width="44" height="24" rx="3"/>
  <text class="fig-note" x="222" y="132" text-anchor="middle">4/7</text>
  <rect class="before-box" x="248" y="116" width="44" height="24" rx="3"/>
  <text class="fig-note" x="270" y="132" text-anchor="middle">4/7</text>
  <text class="fig-text before-acc" x="292" y="160" text-anchor="end">product 0</text>
</svg>
```

```html figure=smoothed
<svg viewBox="0 0 300 168" role="img" aria-label="The frequency table with 1 added to every cell. Dear 8+1 and 2+1, row total 12; Friend 5+1 and 1+1, total 8; Lunch 3+1 and 0+1, total 5; Money 1+1 and 4+1, total 7. Column totals 21 normal and 11 spam, 32 in all. The totals are boxed: each row grew by 2, each column by 4, the grand total by 8.">
  <style>.smoothed-box { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="smoothed-box" x="240" y="24" width="44" height="74" rx="3"/>
  <rect class="smoothed-box" x="4" y="102" width="292" height="20" rx="3"/>
  <text class="fig-note" x="130" y="16" text-anchor="middle">normal</text><text class="fig-note" x="198" y="16" text-anchor="middle">spam</text><text class="fig-note" x="262" y="16" text-anchor="middle">total</text>
  <text class="fig-note" x="8" y="36">Dear</text><text class="fig-note" x="130" y="36" text-anchor="middle">8+1</text><text class="fig-note" x="198" y="36" text-anchor="middle">2+1</text><text class="fig-text" x="262" y="36" text-anchor="middle">12</text>
  <text class="fig-note" x="8" y="54">Friend</text><text class="fig-note" x="130" y="54" text-anchor="middle">5+1</text><text class="fig-note" x="198" y="54" text-anchor="middle">1+1</text><text class="fig-text" x="262" y="54" text-anchor="middle">8</text>
  <text class="fig-note" x="8" y="72">Lunch</text><text class="fig-note" x="130" y="72" text-anchor="middle">3+1</text><text class="fig-note" x="198" y="72" text-anchor="middle">0+1</text><text class="fig-text" x="262" y="72" text-anchor="middle">5</text>
  <text class="fig-note" x="8" y="90">Money</text><text class="fig-note" x="130" y="90" text-anchor="middle">1+1</text><text class="fig-note" x="198" y="90" text-anchor="middle">4+1</text><text class="fig-text" x="262" y="90" text-anchor="middle">7</text>
  <text class="fig-text" x="10" y="116">total</text><text class="fig-text" x="130" y="116" text-anchor="middle">21</text><text class="fig-text" x="198" y="116" text-anchor="middle">11</text><text class="fig-text" x="262" y="116" text-anchor="middle">32</text>
  <text class="fig-note" x="8" y="142">normal: 17 + 4 = 21</text>
  <text class="fig-note" x="8" y="160">spam: 7 + 4 = 11</text>
</svg>
```

```html figure=after
<svg viewBox="0 0 300 172" role="img" aria-label="The same two rows of six factors from the smoothed table. Normal: prior 21/32, Lunch 4/21, then 2/21 four times for Money; product 0.0000103. Spam: prior 11/32, Lunch 1/11, then 5/11 four times; product 0.001334. The 1/11 factor, which was 0/7, is outlined.">
  <style>.after-box { fill: var(--surface); stroke: var(--line); } .after-hit { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .after-acc { fill: var(--accent); }</style>
  <text class="fig-note" x="30" y="14" text-anchor="middle">prior</text>
  <text class="fig-note" x="78" y="14" text-anchor="middle">Lunch</text>
  <text class="fig-note" x="198" y="14" text-anchor="middle">Money, four times</text>
  <path class="fig-line" d="M104 24 V20 H292 V24"/>
  <text class="fig-text" x="8" y="42">normal</text>
  <rect class="after-box" x="8" y="48" width="44" height="24" rx="3"/>
  <text class="fig-note" x="30" y="64" text-anchor="middle">21/32</text>
  <rect class="after-box" x="56" y="48" width="44" height="24" rx="3"/>
  <text class="fig-note" x="78" y="64" text-anchor="middle">4/21</text>
  <rect class="after-box" x="104" y="48" width="44" height="24" rx="3"/>
  <text class="fig-note" x="126" y="64" text-anchor="middle">2/21</text>
  <rect class="after-box" x="152" y="48" width="44" height="24" rx="3"/>
  <text class="fig-note" x="174" y="64" text-anchor="middle">2/21</text>
  <rect class="after-box" x="200" y="48" width="44" height="24" rx="3"/>
  <text class="fig-note" x="222" y="64" text-anchor="middle">2/21</text>
  <rect class="after-box" x="248" y="48" width="44" height="24" rx="3"/>
  <text class="fig-note" x="270" y="64" text-anchor="middle">2/21</text>
  <text class="fig-note" x="292" y="92" text-anchor="end">product 0.0000103</text>
  <text class="fig-text" x="8" y="110">spam</text>
  <rect class="after-box" x="8" y="116" width="44" height="24" rx="3"/>
  <text class="fig-note" x="30" y="132" text-anchor="middle">11/32</text>
  <rect class="after-hit" x="56" y="116" width="44" height="24" rx="3"/>
  <text class="fig-text" x="78" y="132" text-anchor="middle">1/11</text>
  <rect class="after-box" x="104" y="116" width="44" height="24" rx="3"/>
  <text class="fig-note" x="126" y="132" text-anchor="middle">5/11</text>
  <rect class="after-box" x="152" y="116" width="44" height="24" rx="3"/>
  <text class="fig-note" x="174" y="132" text-anchor="middle">5/11</text>
  <rect class="after-box" x="200" y="116" width="44" height="24" rx="3"/>
  <text class="fig-note" x="222" y="132" text-anchor="middle">5/11</text>
  <rect class="after-box" x="248" y="116" width="44" height="24" rx="3"/>
  <text class="fig-note" x="270" y="132" text-anchor="middle">5/11</text>
  <text class="fig-text after-acc" x="292" y="160" text-anchor="end">product 0.001334</text>
</svg>
```

```html figure=bars
<svg viewBox="0 0 300 190" role="img" aria-label="Posterior bars on one scale from 0 to 1, normal filled in the accent colour and spam in grey, each labelled. Before smoothing: normal 1, a full bar, and spam 0, no bar. After smoothing: normal 0.0076, a sliver, and spam 0.9924, almost a full bar.">
  <style>.bars-n { fill: var(--accent); } .bars-s { fill: var(--muted); }</style>
  <text class="fig-text" x="8" y="16">before smoothing</text>
  <text class="fig-note" x="8" y="38">normal</text>
  <rect class="bars-n" x="64" y="26" width="172.00" height="16" data-value="1.0" data-dim="w"/>
  <text class="fig-note" x="242" y="38">1</text>
  <text class="fig-note" x="8" y="60">spam</text>
  <text class="fig-note" x="70" y="60">0</text>
  <path class="fig-line" d="M64 72 H236 M64 72 V76 M150 72 V76 M236 72 V76"/>
  <text class="fig-note" x="64" y="87" text-anchor="middle">0</text><text class="fig-note" x="150" y="87" text-anchor="middle">0.5</text><text class="fig-note" x="236" y="87" text-anchor="middle">1</text>
  <text class="fig-text" x="8" y="106">after smoothing</text>
  <text class="fig-note" x="8" y="128">normal</text>
  <rect class="bars-n" x="64" y="116" width="1.31" height="16" data-value="0.0076" data-dim="w"/>
  <text class="fig-note" x="71.3072" y="128">0.0076</text>
  <text class="fig-note" x="8" y="150">spam</text>
  <rect class="bars-s" x="64" y="138" width="170.69" height="16" data-value="0.9924" data-dim="w"/>
  <text class="fig-text" x="240.693" y="150">0.9924</text>
  <path class="fig-line" d="M64 162 H236 M64 162 V166 M150 162 V166 M236 162 V166"/>
  <text class="fig-note" x="64" y="177" text-anchor="middle">0</text><text class="fig-note" x="150" y="177" text-anchor="middle">0.5</text><text class="fig-note" x="236" y="177" text-anchor="middle">1</text>
</svg>
```
