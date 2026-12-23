## Figures

```html figure=split
<svg viewBox="0 0 300 108" role="img" aria-label="Two bars, each of length 1. The first: pass, y-hat = 0.8, fills 0.8 of the bar, highlighted; the rest, re-sit, 1 minus y-hat = 0.2. The second: pass, y-hat = 0.95; re-sit, 0.05.">
  <style>.split-one { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .split-zero { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; }</style>
  <rect class="split-one" x="24.5" y="10.5" width="190.5" height="24" data-value="0.8" data-dim="w"/>
  <rect class="split-zero" x="216.5" y="10.5" width="46.5" height="24" data-value="0.2" data-dim="w"/>
  <text class="fig-text" x="32" y="26.5">pass: ŷ = 0.8</text>
  <text class="fig-note" x="264" y="50" text-anchor="end">re-sit: 1 − ŷ = 0.2</text>
  <rect class="split-one" x="24.5" y="62.5" width="226.5" height="24" data-value="0.95" data-dim="w"/>
  <rect class="split-zero" x="252.5" y="62.5" width="10.5" height="24" data-value="0.05" data-dim="w"/>
  <text class="fig-text" x="32" y="78.5">pass: ŷ = 0.95</text>
  <text class="fig-note" x="264" y="102" text-anchor="end">re-sit: 1 − ŷ = 0.05</text>
</svg>
```

```html figure=switch
<svg viewBox="0 0 300 174" role="img" aria-label="Two panels. True label y = 1: loss = minus bracket 1 times log y-hat plus 0 times log of 1 minus y-hat; the second term drops out, leaving minus log y-hat. True label y = 0: loss = minus bracket 0 times log y-hat plus 1 times log of 1 minus y-hat; the first term drops out, leaving minus log of 1 minus y-hat.">
  <style>.switch-live { fill: var(--accent); }</style>
  <rect class="fig-box" x="8.5" y="8.5" width="283" height="72" rx="4"/>
  <text class="fig-text" x="20" y="28">true label y = 1</text>
  <text class="fig-note" x="20" y="48">loss = −[</text>
  <text class="fig-text switch-live" x="86" y="48">1 · log ŷ</text>
  <text class="fig-note" x="155" y="48">+</text>
  <text class="fig-note" x="169" y="48">0 · log(1 − ŷ)</text>
  <text class="fig-note" x="270" y="48">]</text>
  <text class="fig-text switch-live" x="86" y="66">= −log ŷ</text>
  <text class="fig-note" x="169" y="66">drops out</text>
  <rect class="fig-box" x="8.5" y="92.5" width="283" height="72" rx="4"/>
  <text class="fig-text" x="20" y="112">true label y = 0</text>
  <text class="fig-note" x="20" y="132">loss = −[</text>
  <text class="fig-note" x="86" y="132">0 · log ŷ</text>
  <text class="fig-note" x="155" y="132">+</text>
  <text class="fig-text switch-live" x="169" y="132">1 · log(1 − ŷ)</text>
  <text class="fig-note" x="270" y="132">]</text>
  <text class="fig-note" x="86" y="150">drops out</text>
  <text class="fig-text switch-live" x="169" y="150">= −log(1 − ŷ)</text>
</svg>
```

```html figure=ladder
<svg viewBox="0 0 300 152" role="img" aria-label="Bars of the loss for one example whose true label is 1, on a linear scale from 0. y-hat 0.9 gives 0.105, nearly right. y-hat 0.6 gives 0.511. y-hat 0.5 gives 0.693. y-hat 0.1 gives 2.303. y-hat 0.01 gives 4.605, highlighted, the longest bar.">
  <style>.ladder-bar { fill: var(--muted); fill-opacity: 0.55; } .ladder-hot { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">loss when the true label is 1</text>
  <path class="fig-line" d="M64.5 22 V146"/>
  <text class="fig-note" x="8" y="36">ŷ = 0.9</text>
  <rect class="ladder-bar" x="64.5" y="26" width="4.1" height="13" data-value="0.105" data-dim="w"/>
  <text class="fig-text" x="74.6" y="36">0.105</text>
  <text class="fig-note" x="116" y="36">nearly right</text>
  <text class="fig-note" x="8" y="62">ŷ = 0.6</text>
  <rect class="ladder-bar" x="64.5" y="52" width="20" height="13" data-value="0.511" data-dim="w"/>
  <text class="fig-note" x="90.5" y="62">0.511</text>
  <text class="fig-note" x="8" y="88">ŷ = 0.5</text>
  <rect class="ladder-bar" x="64.5" y="78" width="27.1" height="13" data-value="0.693" data-dim="w"/>
  <text class="fig-note" x="97.6" y="88">0.693</text>
  <text class="fig-note" x="8" y="114">ŷ = 0.1</text>
  <rect class="ladder-bar" x="64.5" y="104" width="90" height="13" data-value="2.303" data-dim="w"/>
  <text class="fig-note" x="160.5" y="114">2.303</text>
  <text class="fig-note" x="8" y="140">ŷ = 0.01</text>
  <rect class="ladder-hot" x="64.5" y="130" width="180" height="13" data-value="4.605" data-dim="w"/>
  <text class="fig-text" x="250.5" y="140">4.605</text>
</svg>
```

```html figure=build
<svg viewBox="0 0 300 300" role="img" aria-label="Five boxes from top to bottom, joined by arrows. 1, a penalty for each class: minus log y-hat and minus log of 1 minus y-hat. 2, times its class's true label: minus y log y-hat and minus 1 minus y times log of 1 minus y-hat. 3, add the two. 4, one minus sign outside the bracket: minus bracket y log y-hat plus 1 minus y log 1 minus y-hat. 5, average over the N examples: J = minus 1 over N times the sum over i of the bracket.">
  <style>.build-new { fill: var(--accent); }</style>
  <defs><marker id="build-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="build-1" x="8.5" y="8.5" width="283" height="44" rx="4"/>
  <text class="fig-note" x="20" y="26">1. a penalty for each class</text>
  <text class="fig-text" x="20" y="44">−log ŷ   and   −log(1 − ŷ)</text>
  <rect class="fig-box" id="build-2" x="8.5" y="68.5" width="283" height="44" rx="4"/>
  <text class="fig-note" x="20" y="86">2. times its class's true label</text>
  <text class="fig-text" x="20" y="104">−<tspan class="build-new">y</tspan> log ŷ   and   −<tspan class="build-new">(1 − y)</tspan> log(1 − ŷ)</text>
  <rect class="fig-box" id="build-3" x="8.5" y="128.5" width="283" height="44" rx="4"/>
  <text class="fig-note" x="20" y="146">3. add the two</text>
  <text class="fig-text" x="20" y="164">−y log ŷ <tspan class="build-new">+ (</tspan>−(1 − y) log(1 − ŷ)<tspan class="build-new">)</tspan></text>
  <rect class="fig-box" id="build-4" x="8.5" y="188.5" width="283" height="44" rx="4"/>
  <text class="fig-note" x="20" y="206">4. minus sign outside a bracket</text>
  <text class="fig-text" x="20" y="224"><tspan class="build-new">−[</tspan>y log ŷ + (1 − y) log(1 − ŷ)<tspan class="build-new">]</tspan></text>
  <rect class="fig-box" id="build-5" x="8.5" y="248.5" width="283" height="44" rx="4"/>
  <text class="fig-note" x="20" y="266">5. average over the N examples</text>
  <text class="fig-text" x="20" y="284"><tspan class="build-new">J = </tspan>−<tspan class="build-new">(1/N) sum over i of </tspan>[...]</text>
  <path class="fig-line" d="M150 52.5 V68.5" marker-end="url(#build-arrow)" data-to="build-2"/>
  <path class="fig-line" d="M150 112.5 V128.5" marker-end="url(#build-arrow)" data-to="build-3"/>
  <path class="fig-line" d="M150 172.5 V188.5" marker-end="url(#build-arrow)" data-to="build-4"/>
  <path class="fig-line" d="M150 232.5 V248.5" marker-end="url(#build-arrow)" data-to="build-5"/>
</svg>
```

```html figure=bowl
<svg viewBox="0 0 300 272" role="img" aria-label="Two panels sharing one horizontal axis, the weight on hours from minus 2 to 7, with the bias held at minus 5. Top, binary cross-entropy: a single bowl, about 6 at weight minus 2, lowest at weight 2.13 with cost 0.174, rising to about 2.8 at weight 7. Bottom, squared error on its own vertical scale from 0 to 0.25: flat at 0.25 from minus 2 to about 0, a dip to 0.018 near weight 2.07, then rising and levelling off towards 0.25.">
  <style>.bowl-bce { fill: none; stroke: var(--accent); stroke-width: 2; } .bowl-mse { fill: none; stroke: var(--muted); stroke-width: 1.5; } .bowl-ring { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="14">binary cross-entropy: one bowl</text>
  <path class="fig-line" d="M44.5 20 V124.5 H284"/>
  <text class="fig-note" x="38" y="35.7" text-anchor="end">6</text>
  <text class="fig-note" x="38" y="128" text-anchor="end">0</text>
  <path class="fig-line" d="M41 31.7 H44.5"/>
  <path class="bowl-bce" d="M44.0 31.7 L46.7 34.4 L49.3 37.1 L52.0 39.8 L54.7 42.5 L57.3 45.1 L60.0 47.8 L62.7 50.5 L65.3 53.2 L68.0 55.9 L70.7 58.6 L73.3 61.3 L76.0 64.0 L78.7 66.7 L81.3 69.4 L84.0 72.0 L86.7 74.7 L89.3 77.4 L92.0 80.1 L94.7 82.8 L97.3 85.4 L100.0 88.1 L102.7 90.7 L105.3 93.4 L108.0 96.0 L110.7 98.6 L113.3 101.1 L116.0 103.6 L118.7 106.0 L121.3 108.3 L124.0 110.5 L126.7 112.5 L129.3 114.3 L132.0 115.9 L134.7 117.3 L137.3 118.4 L140.0 119.4 L142.7 120.1 L145.3 120.6 L148.0 121.0 L150.7 121.2 L153.3 121.3 L156.0 121.3 L158.7 121.2 L161.3 121.0 L164.0 120.7 L166.7 120.4 L169.3 119.9 L172.0 119.5 L174.7 119.0 L177.3 118.4 L180.0 117.8 L182.7 117.1 L185.3 116.5 L188.0 115.8 L190.7 115.0 L193.3 114.3 L196.0 113.5 L198.7 112.7 L201.3 111.9 L204.0 111.1 L206.7 110.2 L209.3 109.4 L212.0 108.5 L214.7 107.6 L217.3 106.7 L220.0 105.8 L222.7 104.9 L225.3 104.0 L228.0 103.0 L230.7 102.1 L233.3 101.1 L236.0 100.1 L238.7 99.2 L241.3 98.2 L244.0 97.2 L246.7 96.2 L249.3 95.1 L252.0 94.1 L254.7 93.1 L257.3 92.0 L260.0 91.0 L262.7 89.9 L265.3 88.8 L268.0 87.8 L270.7 86.7 L273.3 85.6 L276.0 84.5 L278.7 83.4 L281.3 82.3 L284.0 81.2"/>
  <path class="fig-line" d="M154 74 V116"/>
  <circle class="bowl-ring" cx="154.1" cy="121.3" r="4"/>
  <text class="fig-note" x="154" y="70" text-anchor="middle">lowest point</text>
  <text class="fig-text" x="8" y="152">squared error: flat at the ends</text>
  <path class="fig-line" d="M44.5 160 V234.5 H284"/>
  <text class="fig-note" x="38" y="168" text-anchor="end">0.25</text>
  <text class="fig-note" x="38" y="238" text-anchor="end">0</text>
  <path class="fig-line" d="M41 164 H44.5"/>
  <path class="bowl-mse" d="M44.0 164.0 L46.7 164.0 L49.3 164.0 L52.0 164.0 L54.7 164.0 L57.3 164.0 L60.0 164.0 L62.7 164.0 L65.3 164.0 L68.0 164.0 L70.7 164.0 L73.3 164.0 L76.0 164.1 L78.7 164.1 L81.3 164.1 L84.0 164.2 L86.7 164.2 L89.3 164.3 L92.0 164.5 L94.7 164.7 L97.3 164.9 L100.0 165.3 L102.7 165.9 L105.3 166.6 L108.0 167.7 L110.7 169.2 L113.3 171.3 L116.0 174.2 L118.7 177.9 L121.3 182.5 L124.0 188.1 L126.7 194.3 L129.3 200.7 L132.0 206.9 L134.7 212.6 L137.3 217.4 L140.0 221.3 L142.7 224.4 L145.3 226.6 L148.0 228.0 L150.7 228.8 L153.3 228.9 L156.0 228.5 L158.7 227.6 L161.3 226.4 L164.0 224.8 L166.7 223.1 L169.3 221.1 L172.0 219.0 L174.7 216.9 L177.3 214.8 L180.0 212.7 L182.7 210.8 L185.3 208.9 L188.0 207.2 L190.7 205.7 L193.3 204.3 L196.0 203.0 L198.7 201.8 L201.3 200.7 L204.0 199.7 L206.7 198.8 L209.3 197.9 L212.0 197.0 L214.7 196.1 L217.3 195.3 L220.0 194.4 L222.7 193.5 L225.3 192.6 L228.0 191.7 L230.7 190.7 L233.3 189.7 L236.0 188.7 L238.7 187.7 L241.3 186.7 L244.0 185.6 L246.7 184.6 L249.3 183.5 L252.0 182.4 L254.7 181.4 L257.3 180.4 L260.0 179.4 L262.7 178.4 L265.3 177.4 L268.0 176.5 L270.7 175.6 L273.3 174.8 L276.0 174.0 L278.7 173.2 L281.3 172.5 L284.0 171.9"/>
  <text class="fig-note" x="52" y="182">flat</text>
  <text class="fig-note" x="284" y="216" text-anchor="end">levels off</text>
  <path class="fig-line" d="M44.5 234.5 V238 M97.3 234.5 V238 M150.7 234.5 V238 M204 234.5 V238 M257.3 234.5 V238 M97.3 124.5 V128 M150.7 124.5 V128 M204 124.5 V128 M257.3 124.5 V128"/>
  <text class="fig-note" x="44" y="250" text-anchor="middle">−2</text>
  <text class="fig-note" x="97.3" y="250" text-anchor="middle">0</text>
  <text class="fig-note" x="150.7" y="250" text-anchor="middle">2</text>
  <text class="fig-note" x="204" y="250" text-anchor="middle">4</text>
  <text class="fig-note" x="257.3" y="250" text-anchor="middle">6</text>
  <text class="fig-note" x="164" y="266" text-anchor="middle">weight on hours, bias held at −5</text>
</svg>
```

```html figure=chain
<svg viewBox="0 0 300 288" role="img" aria-label="A chain of four boxes from top to bottom: weights w; z = w dot x; y-hat = sigmoid of z; the loss. Solid arrows point down, the forward pass, with the values w = 0, 0 and x = 1, 1, z = 0, y-hat = 0.5, loss 0.693 for y = 0. Dashed arrows point up, the backward pass, each marked with its local slope: from the loss to y-hat, times y-hat minus y over y-hat times 1 minus y-hat, here 2; from y-hat to z, times y-hat times 1 minus y-hat, here 0.25; from z to w, times x, here 1, since x = 1, 1. At the bottom, highlighted: the product, the slope for w, y-hat minus y times x, here 0.5.">
  <style>.chain-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .chain-tip { fill: var(--accent); } .chain-d { fill: var(--accent); } .chain-sum { fill: var(--accent); fill-opacity: 0.12; stroke: var(--accent); }</style>
  <defs><marker id="chain-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="chain-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="chain-tip" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="chain-w" x="8.5" y="8.5" width="104" height="26" rx="4"/>
  <text class="fig-note" x="60.5" y="25.5" text-anchor="middle">weights w</text>
  <rect class="fig-box" id="chain-z" x="8.5" y="70.5" width="104" height="26" rx="4"/>
  <text class="fig-note" x="60.5" y="87.5" text-anchor="middle">z = w · x</text>
  <rect class="fig-box" id="chain-yhat" x="8.5" y="132.5" width="104" height="26" rx="4"/>
  <text class="fig-note" x="60.5" y="149.5" text-anchor="middle">ŷ = sigmoid(z)</text>
  <rect class="fig-box" id="chain-l" x="8.5" y="194.5" width="104" height="26" rx="4"/>
  <text class="fig-note" x="60.5" y="211.5" text-anchor="middle">loss</text>
  <path class="fig-line" d="M36 34.5 V70.5" marker-end="url(#chain-arrow)" data-to="chain-z"/>
  <path class="fig-line" d="M36 96.5 V132.5" marker-end="url(#chain-arrow)" data-to="chain-yhat"/>
  <path class="fig-line" d="M36 158.5 V194.5" marker-end="url(#chain-arrow)" data-to="chain-l"/>
  <path class="chain-back" d="M84 70.5 V34.5" marker-end="url(#chain-head)" data-to="chain-w"/>
  <path class="chain-back" d="M84 132.5 V96.5" marker-end="url(#chain-head)" data-to="chain-z"/>
  <path class="chain-back" d="M84 194.5 V158.5" marker-end="url(#chain-head)" data-to="chain-yhat"/>
  <text class="fig-note" x="124" y="25.5">w = [0, 0], x = [1, 1]</text>
  <text class="fig-text chain-d" x="124" y="48">× x</text>
  <text class="fig-note" x="124" y="87.5">z = 0</text>
  <text class="fig-text chain-d" x="124" y="110">× ŷ(1 − ŷ)</text>
  <text class="fig-note" x="124" y="124">here 0.25</text>
  <text class="fig-note" x="124" y="149.5">ŷ = 0.5</text>
  <text class="fig-text chain-d" x="124" y="172">× (ŷ − y) / ŷ(1 − ŷ)</text>
  <text class="fig-note" x="124" y="186">here 0.5 / 0.25 = 2</text>
  <text class="fig-note" x="124" y="211.5">loss = 0.693, y = 0</text>
  <rect class="chain-sum" x="8.5" y="248.5" width="283" height="30" rx="4"/>
  <text class="fig-text" x="20" y="268">product: (ŷ − y) x = 0.5</text>
</svg>
```
