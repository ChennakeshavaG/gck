## Figures

```html figure=share
<svg viewBox="0 0 300 172" role="img" aria-label="One die drawn twice as six faces, with A, the faces 1 to 4, inside a loop and B filled. Top: B is 1, 2 and 5, which is 3 of the 6 faces and 2 of the 4 faces in A, half each time, so A and B are independent. Bottom: B is 4, 5 and 6, which is 3 of the 6 faces but only 1 of the 4 in A, so A and B are dependent.">
  <style>.share-cell { fill: var(--surface); stroke: var(--line); } .share-on { fill: var(--accent); } .share-onnum { fill: var(--bg); } .share-loop { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="14">B = {1, 2, 5}: independent</text>
  <g data-count="6"><rect class="share-on" x="12" y="30" width="26" height="26" rx="3" data-item/><text class="fig-text share-onnum" x="25" y="47" text-anchor="middle">1</text><rect class="share-on" x="42" y="30" width="26" height="26" rx="3" data-item/><text class="fig-text share-onnum" x="55" y="47" text-anchor="middle">2</text><rect class="share-cell" x="72" y="30" width="26" height="26" rx="3" data-item/><text class="fig-note" x="85" y="47" text-anchor="middle">3</text><rect class="share-cell" x="102" y="30" width="26" height="26" rx="3" data-item/><text class="fig-note" x="115" y="47" text-anchor="middle">4</text><rect class="share-on" x="132" y="30" width="26" height="26" rx="3" data-item/><text class="fig-text share-onnum" x="145" y="47" text-anchor="middle">5</text><rect class="share-cell" x="162" y="30" width="26" height="26" rx="3" data-item/><text class="fig-note" x="175" y="47" text-anchor="middle">6</text></g>
  <rect class="share-loop" x="6" y="24" width="128" height="38" rx="3"/>
  <text class="fig-note" x="70" y="78" text-anchor="middle">A = {1, 2, 3, 4}</text>
  <text class="fig-note" x="200" y="40">B in S: 3 of 6</text>
  <text class="fig-text" x="200" y="58">B in A: 2 of 4</text>
  <text class="fig-text" x="8" y="104">B = {4, 5, 6}: dependent</text>
  <g data-count="6"><rect class="share-cell" x="12" y="120" width="26" height="26" rx="3" data-item/><text class="fig-note" x="25" y="137" text-anchor="middle">1</text><rect class="share-cell" x="42" y="120" width="26" height="26" rx="3" data-item/><text class="fig-note" x="55" y="137" text-anchor="middle">2</text><rect class="share-cell" x="72" y="120" width="26" height="26" rx="3" data-item/><text class="fig-note" x="85" y="137" text-anchor="middle">3</text><rect class="share-on" x="102" y="120" width="26" height="26" rx="3" data-item/><text class="fig-text share-onnum" x="115" y="137" text-anchor="middle">4</text><rect class="share-on" x="132" y="120" width="26" height="26" rx="3" data-item/><text class="fig-text share-onnum" x="145" y="137" text-anchor="middle">5</text><rect class="share-on" x="162" y="120" width="26" height="26" rx="3" data-item/><text class="fig-text share-onnum" x="175" y="137" text-anchor="middle">6</text></g>
  <rect class="share-loop" x="6" y="114" width="128" height="38" rx="3"/>
  <text class="fig-note" x="70" y="168" text-anchor="middle">A = {1, 2, 3, 4}</text>
  <text class="fig-note" x="200" y="130">B in S: 3 of 6</text>
  <text class="fig-text" x="200" y="148">B in A: 1 of 4</text>
</svg>
```

```html figure=first
<svg viewBox="0 0 300 292" role="img" aria-label="Four steps on one die. Step 1: A is the faces 1 to 5, so P(A) is 5/6. Step 2: B is 4, 5 and 6, so P(B) is 3/6, which is 1/2. Step 3: the faces in both are 4 and 5, so P(A and B) is 2/6, which is 4/12. Step 4: on a line from 0 to 6/12, the product 5/6 times 1/2, 5/12, and the chance of both, 4/12, sit one twelfth apart, so A and B are dependent.">
  <style>.first-cell { fill: var(--surface); stroke: var(--line); } .first-on { fill: var(--accent); } .first-onnum { fill: var(--bg); } .first-mark { stroke: var(--fg); stroke-width: 1.5; fill: none; } .first-prod { stroke-dasharray: 4 3; } .first-gap { stroke: var(--fg); fill: none; }</style>
  <text class="fig-note" x="8" y="14">1  A: P(A) = 5/6</text>
  <g data-count="6"><rect class="first-on" x="12" y="24" width="26" height="26" rx="3" data-item/><text class="fig-text first-onnum" x="25" y="41" text-anchor="middle">1</text><rect class="first-on" x="42" y="24" width="26" height="26" rx="3" data-item/><text class="fig-text first-onnum" x="55" y="41" text-anchor="middle">2</text><rect class="first-on" x="72" y="24" width="26" height="26" rx="3" data-item/><text class="fig-text first-onnum" x="85" y="41" text-anchor="middle">3</text><rect class="first-on" x="102" y="24" width="26" height="26" rx="3" data-item/><text class="fig-text first-onnum" x="115" y="41" text-anchor="middle">4</text><rect class="first-on" x="132" y="24" width="26" height="26" rx="3" data-item/><text class="fig-text first-onnum" x="145" y="41" text-anchor="middle">5</text><rect class="first-cell" x="162" y="24" width="26" height="26" rx="3" data-item/><text class="fig-note" x="175" y="41" text-anchor="middle">6</text></g>
  <text class="fig-note" x="8" y="76">2  B: P(B) = 3/6 = 1/2</text>
  <g data-count="6"><rect class="first-cell" x="12" y="86" width="26" height="26" rx="3" data-item/><text class="fig-note" x="25" y="103" text-anchor="middle">1</text><rect class="first-cell" x="42" y="86" width="26" height="26" rx="3" data-item/><text class="fig-note" x="55" y="103" text-anchor="middle">2</text><rect class="first-cell" x="72" y="86" width="26" height="26" rx="3" data-item/><text class="fig-note" x="85" y="103" text-anchor="middle">3</text><rect class="first-on" x="102" y="86" width="26" height="26" rx="3" data-item/><text class="fig-text first-onnum" x="115" y="103" text-anchor="middle">4</text><rect class="first-on" x="132" y="86" width="26" height="26" rx="3" data-item/><text class="fig-text first-onnum" x="145" y="103" text-anchor="middle">5</text><rect class="first-on" x="162" y="86" width="26" height="26" rx="3" data-item/><text class="fig-text first-onnum" x="175" y="103" text-anchor="middle">6</text></g>
  <text class="fig-note" x="8" y="138">3  in both: 2/6 = 4/12</text>
  <g data-count="6"><rect class="first-cell" x="12" y="148" width="26" height="26" rx="3" data-item/><text class="fig-note" x="25" y="165" text-anchor="middle">1</text><rect class="first-cell" x="42" y="148" width="26" height="26" rx="3" data-item/><text class="fig-note" x="55" y="165" text-anchor="middle">2</text><rect class="first-cell" x="72" y="148" width="26" height="26" rx="3" data-item/><text class="fig-note" x="85" y="165" text-anchor="middle">3</text><rect class="first-on" x="102" y="148" width="26" height="26" rx="3" data-item/><text class="fig-text first-onnum" x="115" y="165" text-anchor="middle">4</text><rect class="first-on" x="132" y="148" width="26" height="26" rx="3" data-item/><text class="fig-text first-onnum" x="145" y="165" text-anchor="middle">5</text><rect class="first-cell" x="162" y="148" width="26" height="26" rx="3" data-item/><text class="fig-note" x="175" y="165" text-anchor="middle">6</text></g>
  <text class="fig-note" x="8" y="200">4  product 5/6 x 1/2 = 5/12</text>
  <path class="fig-line" d="M16 256 H284"/>
  <path class="fig-line" d="M24 256 V260"/>
  <path class="fig-line" d="M66 256 V260"/>
  <path class="fig-line" d="M108 256 V260"/>
  <path class="fig-line" d="M150 256 V260"/>
  <path class="fig-line" d="M192 256 V260"/>
  <path class="fig-line" d="M234 256 V260"/>
  <path class="fig-line" d="M276 256 V260"/>
  <text class="fig-note" x="24" y="272" text-anchor="middle">0</text>
  <text class="fig-note" x="276" y="272" text-anchor="middle">6/12</text>
  <path class="first-mark first-prod" d="M234 256 V226"/>
  <text class="fig-text" x="234" y="222" text-anchor="middle">product 5/12</text>
  <path class="first-mark" d="M192 256 V244"/>
  <text class="fig-text" x="192" y="240" text-anchor="middle">both 4/12</text>
  <path class="first-gap" d="M192 280 H234 M192 277 V283 M234 277 V283"/>
  <text class="fig-note" x="184" y="284" text-anchor="end">not equal: dependent</text>
</svg>
```

```html figure=dice7
<svg viewBox="0 0 300 186" role="img" aria-label="The 36 pairs of two dice in a 6 by 6 grid, first die across and second die down. A, the 3 pairs whose larger number is 2, is outlined: (1, 2), (2, 1) and (2, 2). B, the 9 pairs whose smaller number is 2, is filled. The only pair in both is (2, 2), in the accent colour. Of the 3 pairs in A, 1 is in B.">
  <style>.dice7-cell { fill: var(--surface); stroke: var(--line); } .dice7-b { fill: var(--muted); } .dice7-a { fill: none; stroke: var(--fg); stroke-width: 2; } .dice7-both { fill: var(--accent); stroke: var(--fg); stroke-width: 2; }</style>
  <text class="fig-note" x="8" y="14">first die across, second down</text>
  <text class="fig-note" x="41" y="32" text-anchor="middle">1</text>
  <text class="fig-note" x="24" y="53" text-anchor="end">1</text>
  <text class="fig-note" x="63" y="32" text-anchor="middle">2</text>
  <text class="fig-note" x="24" y="75" text-anchor="end">2</text>
  <text class="fig-note" x="85" y="32" text-anchor="middle">3</text>
  <text class="fig-note" x="24" y="97" text-anchor="end">3</text>
  <text class="fig-note" x="107" y="32" text-anchor="middle">4</text>
  <text class="fig-note" x="24" y="119" text-anchor="end">4</text>
  <text class="fig-note" x="129" y="32" text-anchor="middle">5</text>
  <text class="fig-note" x="24" y="141" text-anchor="end">5</text>
  <text class="fig-note" x="151" y="32" text-anchor="middle">6</text>
  <text class="fig-note" x="24" y="163" text-anchor="end">6</text>
  <g data-count="36"><rect class="dice7-cell" x="32" y="40" width="18" height="18" data-item/><rect class="dice7-cell" x="54" y="40" width="18" height="18" data-item/><rect class="dice7-cell" x="76" y="40" width="18" height="18" data-item/><rect class="dice7-cell" x="98" y="40" width="18" height="18" data-item/><rect class="dice7-cell" x="120" y="40" width="18" height="18" data-item/><rect class="dice7-cell" x="142" y="40" width="18" height="18" data-item/><rect class="dice7-cell" x="32" y="62" width="18" height="18" data-item/><rect class="dice7-both" x="54" y="62" width="18" height="18" data-item/><rect class="dice7-b" x="76" y="62" width="18" height="18" data-item/><rect class="dice7-b" x="98" y="62" width="18" height="18" data-item/><rect class="dice7-b" x="120" y="62" width="18" height="18" data-item/><rect class="dice7-b" x="142" y="62" width="18" height="18" data-item/><rect class="dice7-cell" x="32" y="84" width="18" height="18" data-item/><rect class="dice7-b" x="54" y="84" width="18" height="18" data-item/><rect class="dice7-cell" x="76" y="84" width="18" height="18" data-item/><rect class="dice7-cell" x="98" y="84" width="18" height="18" data-item/><rect class="dice7-cell" x="120" y="84" width="18" height="18" data-item/><rect class="dice7-cell" x="142" y="84" width="18" height="18" data-item/><rect class="dice7-cell" x="32" y="106" width="18" height="18" data-item/><rect class="dice7-b" x="54" y="106" width="18" height="18" data-item/><rect class="dice7-cell" x="76" y="106" width="18" height="18" data-item/><rect class="dice7-cell" x="98" y="106" width="18" height="18" data-item/><rect class="dice7-cell" x="120" y="106" width="18" height="18" data-item/><rect class="dice7-cell" x="142" y="106" width="18" height="18" data-item/><rect class="dice7-cell" x="32" y="128" width="18" height="18" data-item/><rect class="dice7-b" x="54" y="128" width="18" height="18" data-item/><rect class="dice7-cell" x="76" y="128" width="18" height="18" data-item/><rect class="dice7-cell" x="98" y="128" width="18" height="18" data-item/><rect class="dice7-cell" x="120" y="128" width="18" height="18" data-item/><rect class="dice7-cell" x="142" y="128" width="18" height="18" data-item/><rect class="dice7-cell" x="32" y="150" width="18" height="18" data-item/><rect class="dice7-b" x="54" y="150" width="18" height="18" data-item/><rect class="dice7-cell" x="76" y="150" width="18" height="18" data-item/><rect class="dice7-cell" x="98" y="150" width="18" height="18" data-item/><rect class="dice7-cell" x="120" y="150" width="18" height="18" data-item/><rect class="dice7-cell" x="142" y="150" width="18" height="18" data-item/></g>
  <rect class="dice7-a" x="32" y="62" width="18" height="18"/>
  <rect class="dice7-a" x="54" y="40" width="18" height="18"/>
  <text class="fig-text" x="172" y="50">A: larger is 2</text>
  <text class="fig-note" x="172" y="64">3 cells, outlined</text>
  <text class="fig-text" x="172" y="102">B: smaller is 2</text>
  <text class="fig-note" x="172" y="116">9 cells, filled</text>
  <text class="fig-text" x="172" y="154">both: (2, 2)</text>
  <text class="fig-note" x="172" y="168">1 cell</text>
</svg>
```

```html figure=compare
<svg viewBox="0 0 300 188" role="img" aria-label="Two Venn diagrams of one die. Left, mutually exclusive: A is the odd faces 1, 3, 5 and B the even faces 2, 4, 6, in two circles that do not touch. The chance of both is 0 and the product of the chances is 1/4, so A and B are dependent. Right, independent: A is 1, 2, 3, 4 and B is 1, 2, 5; the circles overlap in 1 and 2, and 6 lies outside both. The chance of both is 2/6, which is 1/3, equal to the product, so A and B are independent.">
  <defs><clipPath id="compare-clip"><circle cx="202" cy="76" r="32"/></clipPath></defs>
  <style>.compare-frame { fill: none; stroke: var(--muted); } .compare-ring { fill: none; stroke: var(--fg); stroke-width: 1.5; } .compare-lens { fill: var(--accent); } .compare-onnum { fill: var(--bg); }</style>
  <text class="fig-text" x="77" y="14" text-anchor="middle">mutually exclusive</text>
  <text class="fig-text" x="223" y="14" text-anchor="middle">independent</text>
  <rect class="compare-frame" x="8" y="24" width="138" height="104" rx="4"/>
  <rect class="compare-frame" x="154" y="24" width="138" height="104" rx="4"/>
  <text class="fig-note" x="14" y="122">S</text>
  <text class="fig-note" x="160" y="122">S</text>
  <circle class="compare-ring" cx="44" cy="76" r="26"/>
  <circle class="compare-ring" cx="110" cy="76" r="26"/>
  <text class="fig-note" x="44" y="44" text-anchor="middle">A</text>
  <text class="fig-note" x="110" y="44" text-anchor="middle">B</text>
  <text class="fig-note" x="36" y="72" text-anchor="middle">1</text>
  <text class="fig-note" x="54" y="72" text-anchor="middle">3</text>
  <text class="fig-note" x="44" y="92" text-anchor="middle">5</text>
  <text class="fig-note" x="102" y="72" text-anchor="middle">2</text>
  <text class="fig-note" x="120" y="72" text-anchor="middle">4</text>
  <text class="fig-note" x="110" y="92" text-anchor="middle">6</text>
  <circle class="compare-lens" cx="244" cy="76" r="32" clip-path="url(#compare-clip)"/>
  <circle class="compare-ring" cx="202" cy="76" r="32"/>
  <circle class="compare-ring" cx="244" cy="76" r="32"/>
  <text class="fig-note" x="190" y="38" text-anchor="middle">A</text>
  <text class="fig-note" x="256" y="38" text-anchor="middle">B</text>
  <text class="fig-note" x="186" y="72" text-anchor="middle">3</text>
  <text class="fig-note" x="186" y="92" text-anchor="middle">4</text>
  <text class="fig-note" x="262" y="82" text-anchor="middle">5</text>
  <text class="fig-note" x="282" y="118" text-anchor="middle">6</text>
  <text class="fig-text compare-onnum" x="223" y="72" text-anchor="middle">1</text>
  <text class="fig-text compare-onnum" x="223" y="92" text-anchor="middle">2</text>
  <text class="fig-note" x="8" y="148">both: 0</text>
  <text class="fig-note" x="8" y="164">product: 1/4</text>
  <text class="fig-text" x="8" y="182">dependent</text>
  <text class="fig-note" x="154" y="148">both: 2/6 = 1/3</text>
  <text class="fig-note" x="154" y="164">product: 1/3</text>
  <text class="fig-text" x="154" y="182">independent</text>
</svg>
```

```html figure=start
<svg viewBox="0 0 300 176" role="img" aria-label="One die drawn twice as six faces, with B, the faces 4, 5 and 6, filled. Top, before any news: B is 3 of the 6 faces, a chance of 1/2. Bottom, told that A happened: A, the faces 1 to 5, is inside a loop, and B is 2 of those 5 faces, a chance of 2/5. The chance of B changed, so A and B are dependent.">
  <style>.start-cell { fill: var(--surface); stroke: var(--line); } .start-on { fill: var(--accent); } .start-onnum { fill: var(--bg); } .start-loop { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-note" x="8" y="14">1  before any news</text>
  <g data-count="6"><rect class="start-cell" x="12" y="30" width="26" height="26" rx="3" data-item/><text class="fig-note" x="25" y="47" text-anchor="middle">1</text><rect class="start-cell" x="42" y="30" width="26" height="26" rx="3" data-item/><text class="fig-note" x="55" y="47" text-anchor="middle">2</text><rect class="start-cell" x="72" y="30" width="26" height="26" rx="3" data-item/><text class="fig-note" x="85" y="47" text-anchor="middle">3</text><rect class="start-on" x="102" y="30" width="26" height="26" rx="3" data-item/><text class="fig-text start-onnum" x="115" y="47" text-anchor="middle">4</text><rect class="start-on" x="132" y="30" width="26" height="26" rx="3" data-item/><text class="fig-text start-onnum" x="145" y="47" text-anchor="middle">5</text><rect class="start-on" x="162" y="30" width="26" height="26" rx="3" data-item/><text class="fig-text start-onnum" x="175" y="47" text-anchor="middle">6</text></g>
  <text class="fig-note" x="100" y="78" text-anchor="middle">S, all six faces</text>
  <text class="fig-note" x="200" y="40">B in S: 3 of 6</text>
  <text class="fig-text" x="200" y="58">chance 1/2</text>
  <text class="fig-note" x="8" y="104">2  told that A happened</text>
  <g data-count="6"><rect class="start-cell" x="12" y="120" width="26" height="26" rx="3" data-item/><text class="fig-note" x="25" y="137" text-anchor="middle">1</text><rect class="start-cell" x="42" y="120" width="26" height="26" rx="3" data-item/><text class="fig-note" x="55" y="137" text-anchor="middle">2</text><rect class="start-cell" x="72" y="120" width="26" height="26" rx="3" data-item/><text class="fig-note" x="85" y="137" text-anchor="middle">3</text><rect class="start-on" x="102" y="120" width="26" height="26" rx="3" data-item/><text class="fig-text start-onnum" x="115" y="137" text-anchor="middle">4</text><rect class="start-on" x="132" y="120" width="26" height="26" rx="3" data-item/><text class="fig-text start-onnum" x="145" y="137" text-anchor="middle">5</text><rect class="start-on" x="162" y="120" width="26" height="26" rx="3" data-item/><text class="fig-text start-onnum" x="175" y="137" text-anchor="middle">6</text></g>
  <rect class="start-loop" x="9" y="114" width="151" height="38" rx="3"/>
  <text class="fig-note" x="85" y="168" text-anchor="middle">A = {1, 2, 3, 4, 5}</text>
  <text class="fig-note" x="200" y="130">B in A: 2 of 5</text>
  <text class="fig-text" x="200" y="148">chance 2/5</text>
</svg>
```
