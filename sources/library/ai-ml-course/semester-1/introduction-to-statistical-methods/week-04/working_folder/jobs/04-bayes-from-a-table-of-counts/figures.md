## Figures

```html figure=days
<svg viewBox="0 0 300 166" role="img" aria-label="Fourteen tiles, one per past day in the order recorded, each with its weather and a mark for play: a triangle if the player played, a square if he did not. In order: sunny no, overcast yes, rainy yes, sunny yes, sunny yes, overcast yes, rainy no, rainy no, sunny yes, rainy yes, sunny no, overcast yes, overcast yes, rainy no.">
  <style>.days-tile { fill: var(--surface); stroke: var(--line); } .days-mark { fill: var(--muted); }</style>
  <rect class="days-tile" x="8" y="8" width="68" height="34" rx="3"/>
  <text class="fig-note" x="16" y="22">sunny</text>
  <rect class="days-tile" x="80" y="8" width="68" height="34" rx="3"/>
  <text class="fig-note" x="88" y="22">overcast</text>
  <rect class="days-tile" x="152" y="8" width="68" height="34" rx="3"/>
  <text class="fig-note" x="160" y="22">rainy</text>
  <rect class="days-tile" x="224" y="8" width="68" height="34" rx="3"/>
  <text class="fig-note" x="232" y="22">sunny</text>
  <rect class="days-tile" x="8" y="46" width="68" height="34" rx="3"/>
  <text class="fig-note" x="16" y="60">sunny</text>
  <rect class="days-tile" x="80" y="46" width="68" height="34" rx="3"/>
  <text class="fig-note" x="88" y="60">overcast</text>
  <rect class="days-tile" x="152" y="46" width="68" height="34" rx="3"/>
  <text class="fig-note" x="160" y="60">rainy</text>
  <rect class="days-tile" x="224" y="46" width="68" height="34" rx="3"/>
  <text class="fig-note" x="232" y="60">rainy</text>
  <rect class="days-tile" x="8" y="84" width="68" height="34" rx="3"/>
  <text class="fig-note" x="16" y="98">sunny</text>
  <rect class="days-tile" x="80" y="84" width="68" height="34" rx="3"/>
  <text class="fig-note" x="88" y="98">rainy</text>
  <rect class="days-tile" x="152" y="84" width="68" height="34" rx="3"/>
  <text class="fig-note" x="160" y="98">sunny</text>
  <rect class="days-tile" x="224" y="84" width="68" height="34" rx="3"/>
  <text class="fig-note" x="232" y="98">overcast</text>
  <rect class="days-tile" x="8" y="122" width="68" height="34" rx="3"/>
  <text class="fig-note" x="16" y="136">overcast</text>
  <rect class="days-tile" x="80" y="122" width="68" height="34" rx="3"/>
  <text class="fig-note" x="88" y="136">rainy</text>
  <g data-count="14"><rect class="days-mark" x="16.5" y="29.5" width="7" height="7" data-item/><path class="days-mark" d="M92 28.5 L96.5 36.5 L87.5 36.5 Z" data-item/><path class="days-mark" d="M164 28.5 L168.5 36.5 L159.5 36.5 Z" data-item/><path class="days-mark" d="M236 28.5 L240.5 36.5 L231.5 36.5 Z" data-item/><path class="days-mark" d="M20 66.5 L24.5 74.5 L15.5 74.5 Z" data-item/><path class="days-mark" d="M92 66.5 L96.5 74.5 L87.5 74.5 Z" data-item/><rect class="days-mark" x="160.5" y="67.5" width="7" height="7" data-item/><rect class="days-mark" x="232.5" y="67.5" width="7" height="7" data-item/><path class="days-mark" d="M20 104.5 L24.5 112.5 L15.5 112.5 Z" data-item/><path class="days-mark" d="M92 104.5 L96.5 112.5 L87.5 112.5 Z" data-item/><rect class="days-mark" x="160.5" y="105.5" width="7" height="7" data-item/><path class="days-mark" d="M236 104.5 L240.5 112.5 L231.5 112.5 Z" data-item/><path class="days-mark" d="M20 142.5 L24.5 150.5 L15.5 150.5 Z" data-item/><rect class="days-mark" x="88.5" y="143.5" width="7" height="7" data-item/></g>
</svg>
```

```html figure=count
<svg viewBox="0 0 300 236" role="img" aria-label="The 14 days counted in two steps. Step 2, count: the marks sorted into a grid of weather by play, squares under no and triangles under yes: sunny 2 no and 3 yes, overcast 0 no and 4 yes, rainy 3 no and 2 yes. Step 3, add the totals: the same counts with their totals: rows sunny 5, overcast 4, rainy 5; columns no 5, yes 9; 14 days in all. The totals are boxed.">
  <style>.count-tile { fill: var(--surface); stroke: var(--line); } .count-mark { fill: var(--muted); } .count-box { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">step 2: count</text>
  <text class="fig-note" x="130" y="34" text-anchor="middle">no</text>
  <text class="fig-note" x="198" y="34" text-anchor="middle">yes</text>
  <text class="fig-note" x="8" y="54">sunny</text>
  <rect class="count-tile" x="98" y="40" width="64" height="20" rx="3"/>
  <text class="fig-text" x="156" y="54" text-anchor="end">2</text>
  <rect class="count-tile" x="166" y="40" width="64" height="20" rx="3"/>
  <text class="fig-text" x="224" y="54" text-anchor="end">3</text>
  <text class="fig-note" x="8" y="78">overcast</text>
  <rect class="count-tile" x="98" y="64" width="64" height="20" rx="3"/>
  <text class="fig-text" x="156" y="78" text-anchor="end">0</text>
  <rect class="count-tile" x="166" y="64" width="64" height="20" rx="3"/>
  <text class="fig-text" x="224" y="78" text-anchor="end">4</text>
  <text class="fig-note" x="8" y="102">rainy</text>
  <rect class="count-tile" x="98" y="88" width="64" height="20" rx="3"/>
  <text class="fig-text" x="156" y="102" text-anchor="end">3</text>
  <rect class="count-tile" x="166" y="88" width="64" height="20" rx="3"/>
  <text class="fig-text" x="224" y="102" text-anchor="end">2</text>
  <g data-count="14"><rect class="count-mark" x="103.5" y="47" width="7" height="7" data-item/><rect class="count-mark" x="114.5" y="47" width="7" height="7" data-item/><path class="count-mark" d="M175 46 L179.5 54 L170.5 54 Z" data-item/><path class="count-mark" d="M186 46 L190.5 54 L181.5 54 Z" data-item/><path class="count-mark" d="M197 46 L201.5 54 L192.5 54 Z" data-item/><path class="count-mark" d="M175 70 L179.5 78 L170.5 78 Z" data-item/><path class="count-mark" d="M186 70 L190.5 78 L181.5 78 Z" data-item/><path class="count-mark" d="M197 70 L201.5 78 L192.5 78 Z" data-item/><path class="count-mark" d="M208 70 L212.5 78 L203.5 78 Z" data-item/><rect class="count-mark" x="103.5" y="95" width="7" height="7" data-item/><rect class="count-mark" x="114.5" y="95" width="7" height="7" data-item/><rect class="count-mark" x="125.5" y="95" width="7" height="7" data-item/><path class="count-mark" d="M175 94 L179.5 102 L170.5 102 Z" data-item/><path class="count-mark" d="M186 94 L190.5 102 L181.5 102 Z" data-item/></g>
  <text class="fig-text" x="8" y="130">step 3: add the totals</text>
  <rect class="count-box" x="240" y="151" width="44" height="56" rx="3"/>
  <rect class="count-box" x="4" y="209" width="292" height="20" rx="3"/>
  <text class="fig-note" x="130" y="146" text-anchor="middle">no</text><text class="fig-note" x="198" y="146" text-anchor="middle">yes</text><text class="fig-note" x="262" y="146" text-anchor="middle">total</text>
  <text class="fig-note" x="8" y="162">sunny</text><text class="fig-note" x="130" y="162" text-anchor="middle">2</text><text class="fig-note" x="198" y="162" text-anchor="middle">3</text><text class="fig-text" x="262" y="162" text-anchor="middle">5</text>
  <text class="fig-note" x="8" y="180">overcast</text><text class="fig-note" x="130" y="180" text-anchor="middle">0</text><text class="fig-note" x="198" y="180" text-anchor="middle">4</text><text class="fig-text" x="262" y="180" text-anchor="middle">4</text>
  <text class="fig-note" x="8" y="198">rainy</text><text class="fig-note" x="130" y="198" text-anchor="middle">3</text><text class="fig-note" x="198" y="198" text-anchor="middle">2</text><text class="fig-text" x="262" y="198" text-anchor="middle">5</text>
  <text class="fig-text" x="10" y="222">total</text><text class="fig-text" x="130" y="222" text-anchor="middle">5</text><text class="fig-text" x="198" y="222" text-anchor="middle">9</text><text class="fig-text" x="262" y="222" text-anchor="middle">14</text>
</svg>
```

```html figure=bayesroute
<svg viewBox="0 0 300 198" role="img" aria-label="The table of counts with the yes column boxed. Below it, three steps: 3 of the 9 yes days are sunny, so P(sunny given yes) is 3/9; times P(yes), 9/14, gives 3/14; over P(sunny), 5/14, gives 0.6.">
  <style>.bayesroute-box { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="bayesroute-box" x="176" y="28" width="44" height="78" rx="3"/>
  <text class="fig-note" x="130" y="20" text-anchor="middle">no</text><text class="fig-text" x="198" y="20" text-anchor="middle">yes</text><text class="fig-note" x="262" y="20" text-anchor="middle">total</text>
  <text class="fig-note" x="8" y="42">sunny</text><text class="fig-note" x="130" y="42" text-anchor="middle">2</text><text class="fig-text" x="198" y="42" text-anchor="middle">3</text><text class="fig-note" x="262" y="42" text-anchor="middle">5</text>
  <text class="fig-note" x="8" y="60">overcast</text><text class="fig-note" x="130" y="60" text-anchor="middle">0</text><text class="fig-note" x="198" y="60" text-anchor="middle">4</text><text class="fig-note" x="262" y="60" text-anchor="middle">4</text>
  <text class="fig-note" x="8" y="78">rainy</text><text class="fig-note" x="130" y="78" text-anchor="middle">3</text><text class="fig-note" x="198" y="78" text-anchor="middle">2</text><text class="fig-note" x="262" y="78" text-anchor="middle">5</text>
  <path class="fig-line" d="M8 86 H170 M226 86 H292"/>
  <text class="fig-note" x="8" y="101">total</text><text class="fig-note" x="130" y="101" text-anchor="middle">5</text><text class="fig-text" x="198" y="101" text-anchor="middle">9</text><text class="fig-note" x="262" y="101" text-anchor="middle">14</text>
  <text class="fig-note" x="8" y="134">3 of the 9 yes days: 3/9</text>
  <text class="fig-note" x="8" y="152">times P(yes) = 9/14: 3/14</text>
  <text class="fig-note" x="8" y="170">over P(sunny) = 5/14:</text>
  <text class="fig-text" x="8" y="188">P(yes | sunny) = 0.6</text>
</svg>
```

```html figure=rowshare
<svg viewBox="0 0 300 142" role="img" aria-label="The same table of counts with the sunny row boxed: 2 no, 3 yes, 5 in all. 3 of the 5 sunny days are yes days, so P(yes given sunny) is 3/5, which is 0.6.">
  <style>.rowshare-box { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="rowshare-box" x="4" y="28" width="292" height="20" rx="3"/>
  <text class="fig-note" x="130" y="20" text-anchor="middle">no</text><text class="fig-note" x="198" y="20" text-anchor="middle">yes</text><text class="fig-note" x="262" y="20" text-anchor="middle">total</text>
  <text class="fig-text" x="8" y="42">sunny</text><text class="fig-text" x="130" y="42" text-anchor="middle">2</text><text class="fig-text" x="198" y="42" text-anchor="middle">3</text><text class="fig-text" x="262" y="42" text-anchor="middle">5</text>
  <text class="fig-note" x="8" y="60">overcast</text><text class="fig-note" x="130" y="60" text-anchor="middle">0</text><text class="fig-note" x="198" y="60" text-anchor="middle">4</text><text class="fig-note" x="262" y="60" text-anchor="middle">4</text>
  <text class="fig-note" x="8" y="78">rainy</text><text class="fig-note" x="130" y="78" text-anchor="middle">3</text><text class="fig-note" x="198" y="78" text-anchor="middle">2</text><text class="fig-note" x="262" y="78" text-anchor="middle">5</text>
  <path class="fig-line" d="M8 86 H292"/>
  <text class="fig-note" x="8" y="101">total</text><text class="fig-note" x="130" y="101" text-anchor="middle">5</text><text class="fig-note" x="198" y="101" text-anchor="middle">9</text><text class="fig-note" x="262" y="101" text-anchor="middle">14</text>
  <text class="fig-note" x="8" y="132">3 of the 5 sunny days: 3/5 = 0.6</text>
</svg>
```

```html figure=combos
<svg viewBox="0 0 300 226" role="img" aria-label="A grid of every combination of four weather features, 36 cells in three blocks, one per outlook: sunny, overcast, rainy. In each block the rows are hot, mild and cool, labelled in the first block only, and the columns are high humidity calm, high windy, normal calm and normal windy. Each of the 14 days of a fuller record fills one cell, a triangle for play and a square for no play; no two days share a cell, so 22 cells are empty. The cell for today, sunny, hot, normal humidity and calm, is empty and holds a ring and a question mark. The whole sunny and hot row is empty.">
  <style>.combos-cell { fill: var(--surface); stroke: var(--line); } .combos-mark { fill: var(--muted); } .combos-new { fill: none; stroke: var(--accent); stroke-width: 1.5; } .combos-acc { fill: var(--accent); }</style>
  <text class="fig-note" x="160" y="16" text-anchor="middle">high</text>
  <text class="fig-note" x="248" y="16" text-anchor="middle">normal</text>
  <path class="fig-line" d="M120 20 H200 M208 20 H288"/>
  <text class="fig-note" x="138" y="34" text-anchor="middle">calm</text>
  <text class="fig-note" x="182" y="34" text-anchor="middle">windy</text>
  <text class="fig-note" x="226" y="34" text-anchor="middle">calm</text>
  <text class="fig-note" x="270" y="34" text-anchor="middle">windy</text>
  <text class="fig-text" x="8" y="73">sunny</text>
  <text class="fig-note" x="76" y="55">hot</text>
  <rect class="combos-cell" x="117" y="43" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="161" y="43" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="205" y="43" width="42" height="16" rx="2"/>
  <circle class="combos-new" cx="220" cy="51" r="4.5"/><text class="fig-text combos-acc" x="232" y="55" text-anchor="middle">?</text>
  <rect class="combos-cell" x="249" y="43" width="42" height="16" rx="2"/>
  <text class="fig-note" x="76" y="73">mild</text>
  <rect class="combos-cell" x="117" y="61" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="161" y="61" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="205" y="61" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="249" y="61" width="42" height="16" rx="2"/>
  <text class="fig-note" x="76" y="91">cool</text>
  <rect class="combos-cell" x="117" y="79" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="161" y="79" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="205" y="79" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="249" y="79" width="42" height="16" rx="2"/>
  <text class="fig-text" x="8" y="133">overcast</text>
  <rect class="combos-cell" x="117" y="103" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="161" y="103" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="205" y="103" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="249" y="103" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="117" y="121" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="161" y="121" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="205" y="121" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="249" y="121" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="117" y="139" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="161" y="139" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="205" y="139" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="249" y="139" width="42" height="16" rx="2"/>
  <text class="fig-text" x="8" y="193">rainy</text>
  <rect class="combos-cell" x="117" y="163" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="161" y="163" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="205" y="163" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="249" y="163" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="117" y="181" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="161" y="181" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="205" y="181" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="249" y="181" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="117" y="199" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="161" y="199" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="205" y="199" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="249" y="199" width="42" height="16" rx="2"/>
  <g data-count="14"><path class="combos-mark" d="M138 64.5 L142.5 72.5 L133.5 72.5 Z" data-item/><rect class="combos-mark" x="178.5" y="65.5" width="7" height="7" data-item/><path class="combos-mark" d="M226 64.5 L230.5 72.5 L221.5 72.5 Z" data-item/><path class="combos-mark" d="M226 82.5 L230.5 90.5 L221.5 90.5 Z" data-item/><rect class="combos-mark" x="266.5" y="83.5" width="7" height="7" data-item/><path class="combos-mark" d="M138 106.5 L142.5 114.5 L133.5 114.5 Z" data-item/><path class="combos-mark" d="M226 106.5 L230.5 114.5 L221.5 114.5 Z" data-item/><path class="combos-mark" d="M182 124.5 L186.5 132.5 L177.5 132.5 Z" data-item/><path class="combos-mark" d="M270 142.5 L274.5 150.5 L265.5 150.5 Z" data-item/><rect class="combos-mark" x="134.5" y="167.5" width="7" height="7" data-item/><rect class="combos-mark" x="178.5" y="167.5" width="7" height="7" data-item/><rect class="combos-mark" x="134.5" y="185.5" width="7" height="7" data-item/><path class="combos-mark" d="M270 184.5 L274.5 192.5 L265.5 192.5 Z" data-item/><path class="combos-mark" d="M226 202.5 L230.5 210.5 L221.5 210.5 Z" data-item/></g>
</svg>
```

```html figure=numerators
<svg viewBox="0 0 300 218" role="img" aria-label="Two stacked bars on one scale from 0 to 1. Top: the two numerators, yes 3/14 and no 2/14, which together make 5/14, P(sunny). Bottom: each divided by 5/14, yes 0.6 and no 0.4, which together make 1. Both parts grow by the same factor, and yes stays the longer part.">
  <style>.numerators-yes { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .numerators-no { fill: var(--surface); stroke: var(--muted); }</style>
  <text class="fig-text" x="8" y="16">1  numerators: 3/14 and 2/14</text>
  <rect class="numerators-yes" x="8" y="40" width="60.86" height="18" data-value="0.2143" data-dim="w"/>
  <rect class="numerators-no" x="68.86" y="40" width="40.57" height="18" data-value="0.1429" data-dim="w"/>
  <text class="fig-text" x="38.43" y="34" text-anchor="middle">yes 3/14</text>
  <text class="fig-note" x="89.14" y="72" text-anchor="middle">no 2/14</text>
  <text class="fig-note" x="116" y="53">total 5/14 = P(sunny)</text>
  <path class="fig-line" d="M8 84 H292 M8 84 V88 M150 84 V88 M292 84 V88"/>
  <text class="fig-note" x="8" y="100">0</text><text class="fig-note" x="150" y="100" text-anchor="middle">0.5</text><text class="fig-note" x="292" y="100" text-anchor="end">1</text>
  <text class="fig-text" x="8" y="124">2  over 5/14</text>
  <rect class="numerators-yes" x="8" y="148" width="170.4" height="18" data-value="0.6000" data-dim="w"/>
  <rect class="numerators-no" x="178.4" y="148" width="113.6" height="18" data-value="0.4000" data-dim="w"/>
  <text class="fig-text" x="93.2" y="142" text-anchor="middle">yes 0.6</text>
  <text class="fig-note" x="235.2" y="180" text-anchor="middle">no 0.4</text>
  <text class="fig-note" x="292" y="142" text-anchor="end">total 1</text>
  <path class="fig-line" d="M8 192 H292 M8 192 V196 M150 192 V196 M292 192 V196"/>
  <text class="fig-note" x="8" y="208">0</text><text class="fig-note" x="150" y="208" text-anchor="middle">0.5</text><text class="fig-note" x="292" y="208" text-anchor="end">1</text>
</svg>
```
