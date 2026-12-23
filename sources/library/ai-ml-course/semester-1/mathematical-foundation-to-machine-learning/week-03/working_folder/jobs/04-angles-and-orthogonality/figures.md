## Figures

```html figure=why
<svg viewBox="0 0 300 150" role="img" aria-label="Left: the vectors a = (1, 0) and b = (0, 1) at a right angle, with a transpose b = 0. Right: x and y = 2x drawn from one point along the same line.">
  <style>.why-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .why-f { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .why-hf { fill: var(--accent); } .why-hd { fill: var(--fg); }</style>
  <defs><marker id="why-ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path class="why-hd" d="M0 0 L8 4 L0 8 z"/></marker><marker id="why-af" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path class="why-hf" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="8" y="16">perpendicular</text>
  <text class="fig-note" x="160" y="16">parallel</text>
  <path class="fig-line" d="M150 8 V142"/>
  <path class="why-a" d="M40 112 H116" marker-end="url(#why-ah)"/>
  <path class="why-f" d="M40 112 V36" marker-end="url(#why-af)"/>
  <path class="fig-line" d="M50 112 V102 H40"/>
  <text class="fig-text" x="116" y="128" text-anchor="end">a</text>
  <text class="fig-text" x="48" y="42">b</text>
  <text class="fig-text" x="64" y="64">aᵀb = 0</text>
  <path class="why-f" d="M172 112 L276 60" marker-end="url(#why-af)"/>
  <path class="why-a" d="M172 112 L224 86" marker-end="url(#why-ah)"/>
  <text class="fig-text" x="226" y="102">x</text>
  <text class="fig-text" x="276" y="50" text-anchor="end">y = 2x</text>
  <text class="fig-note" x="160" y="138">same direction</text>
  <text class="fig-note" x="8" y="138">different directions</text>
</svg>
```

```html figure=band
<svg viewBox="0 0 300 96" role="img" aria-label="A number line with the band from minus k to k highlighted: |a| at most k. The two ends are where |a| = k. With k = 1 the band runs from minus 1 to 1.">
  <style>.band-in { fill: var(--surface); stroke: var(--accent); } .band-end { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M12 46 H288"/>
  <rect class="band-in" x="70" y="40" width="160" height="12" rx="3"/>
  <circle class="band-end" cx="70" cy="46" r="5"/>
  <circle class="band-end" cx="230" cy="46" r="5"/>
  <path class="fig-line" d="M150 40 V52"/>
  <text class="fig-note" x="70" y="68" text-anchor="middle">−k</text>
  <text class="fig-note" x="150" y="68" text-anchor="middle">0</text>
  <text class="fig-note" x="230" y="68" text-anchor="middle">k</text>
  <text class="fig-text" x="150" y="30" text-anchor="middle">|a| at most k</text>
  <text class="fig-note" x="70" y="30" text-anchor="middle">|a| = k</text>
  <text class="fig-note" x="230" y="30" text-anchor="middle">|a| = k</text>
  <text class="fig-text" x="150" y="90" text-anchor="middle">k = 1: −1 to 1</text>
</svg>
```

```html figure=sincos
<svg viewBox="0 0 300 192" role="img" aria-label="Cosine and sine of theta from 0 to 180 degrees. Cosine falls from 1 to minus 1. Sine rises from 0 to 1 at 90 degrees and falls back to 0. At 30 and 150 degrees the sine is 1/2 both times, while the cosine is 0.87 and minus 0.87.">
  <style>.sincos-c { fill: none; stroke: var(--accent); stroke-width: 1.5; } .sincos-s { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; } .sincos-g { fill: none; stroke: var(--line); stroke-dasharray: 2 3; } .sincos-pc { fill: var(--accent); } .sincos-ps { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M40 20 V170 M40 95 H290"/>
  <text class="fig-note" x="34" y="29" text-anchor="end">1</text>
  <text class="fig-note" x="34" y="99" text-anchor="end">0</text>
  <text class="fig-note" x="34" y="169" text-anchor="end">−1</text>
  <path class="sincos-g" d="M81.7 34.4 V172"/>
  <path class="sincos-g" d="M248.3 60 V172"/>
  <path class="sincos-g" d="M81.7 60 H248.3"/>
  <polyline class="sincos-s" points="40 95 46.9 88.9 53.9 82.8 60.8 76.9 67.8 71.1 74.7 65.4 81.7 60 88.6 54.8 95.6 50 102.5 45.5 109.4 41.4 116.4 37.7 123.3 34.4 130.3 31.6 137.2 29.2 144.2 27.4 151.1 26.1 158.1 25.3 165 25 171.9 25.3 178.9 26.1 185.8 27.4 192.8 29.2 199.7 31.6 206.7 34.4 213.6 37.7 220.6 41.4 227.5 45.5 234.4 50 241.4 54.8 248.3 60 255.3 65.4 262.2 71.1 269.2 76.9 276.1 82.8 283.1 88.9 290 95"/>
  <polyline class="sincos-c" points="40 25 46.9 25.3 53.9 26.1 60.8 27.4 67.8 29.2 74.7 31.6 81.7 34.4 88.6 37.7 95.6 41.4 102.5 45.5 109.4 50 116.4 54.8 123.3 60 130.3 65.4 137.2 71.1 144.2 76.9 151.1 82.8 158.1 88.9 165 95 171.9 101.1 178.9 107.2 185.8 113.1 192.8 118.9 199.7 124.6 206.7 130 213.6 135.2 220.6 140 227.5 144.5 234.4 148.6 241.4 152.3 248.3 155.6 255.3 158.4 262.2 160.8 269.2 162.6 276.1 163.9 283.1 164.7 290 165"/>
  <circle class="sincos-ps" cx="81.7" cy="60" r="3.5"/>
  <circle class="sincos-pc" cx="81.7" cy="34.4" r="3.5"/>
  <circle class="sincos-ps" cx="248.3" cy="60" r="3.5"/>
  <circle class="sincos-pc" cx="248.3" cy="155.6" r="3.5"/>
  <text class="fig-text" x="48" y="16">cosine</text>
  <text class="fig-text" x="165" y="16" text-anchor="middle">sine</text>
  <text class="fig-note" x="165" y="54" text-anchor="middle">sin = 1/2</text>
  <text class="fig-note" x="89.7" y="26.4">0.87</text>
  <text class="fig-note" x="240.3" y="167.6" text-anchor="end">−0.87</text>
  <text class="fig-note" x="40" y="186" text-anchor="start">0°</text>
  <text class="fig-note" x="81.7" y="186" text-anchor="middle">30°</text>
  <text class="fig-note" x="165" y="186" text-anchor="middle">90°</text>
  <text class="fig-note" x="248.3" y="186" text-anchor="middle">150°</text>
  <text class="fig-note" x="290" y="186" text-anchor="end">180°</text>
</svg>
```

```html figure=cases
<svg viewBox="0 0 300 280" role="img" aria-label="Three rows. 90 degrees: x = (1, 1), y = (1, minus 1), x transpose y = 0. 0 degrees: x = (1, 1), y = (2, 2), x transpose y = 4, the two lengths multiplied. 180 degrees: x = (1, 1), y = (minus 2, minus 2), x transpose y = minus 4.">
  <style>.cases-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .cases-f { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .cases-hf { fill: var(--accent); } .cases-hd { fill: var(--fg); }</style>
  <defs><marker id="cases-ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path class="cases-hd" d="M0 0 L8 4 L0 8 z"/></marker><marker id="cases-af" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path class="cases-hf" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="cases-f" d="M55 50 L75 70" marker-end="url(#cases-af)"/>
  <path class="cases-a" d="M55 50 L75 30" marker-end="url(#cases-ah)"/>
  <path class="fig-line" d="M59.9 45.1 L64.9 50 L59.9 54.9"/>
  <text class="fig-text" x="80" y="32">x</text>
  <text class="fig-text" x="80" y="78">y</text>
  <text class="fig-text" x="128" y="34">angle 90°</text>
  <text class="fig-note" x="128" y="54">x = (1, 1), y = (1, −1)</text>
  <text class="fig-text" x="128" y="74">xᵀy = 1 − 1 = 0</text>
  <path class="fig-line" d="M8 96 H292"/>
  <path class="cases-f" d="M40 164 L80 124" marker-end="url(#cases-af)"/>
  <path class="cases-a" d="M40 164 L60 144" marker-end="url(#cases-ah)"/>
  <text class="fig-text" x="65" y="146">x</text>
  <text class="fig-text" x="85" y="126">y</text>
  <text class="fig-text" x="128" y="126">angle 0°</text>
  <text class="fig-note" x="128" y="146">x = (1, 1), y = (2, 2)</text>
  <text class="fig-text" x="128" y="166">xᵀy = 4 = ‖x‖‖y‖</text>
  <path class="fig-line" d="M8 188 H292"/>
  <path class="cases-f" d="M62 230 L22 270" marker-end="url(#cases-af)"/>
  <path class="cases-a" d="M62 230 L82 210" marker-end="url(#cases-ah)"/>
  <text class="fig-text" x="87" y="212">x</text>
  <text class="fig-text" x="17" y="274" text-anchor="end">y</text>
  <text class="fig-text" x="128" y="218">angle 180°</text>
  <text class="fig-note" x="128" y="238">x = (1, 1), y = (−2, −2)</text>
  <text class="fig-text" x="128" y="258">xᵀy = −4 = −‖x‖‖y‖</text>
</svg>
```

```html figure=para
<svg viewBox="0 0 300 172" role="img" aria-label="A parallelogram. From one object, u = (3, 1) and v = (1, 2) are drawn; a copy of v from the tip of u and a copy of u from the tip of v meet at the far corner. The diagonal u + v = (4, 3) runs from the object to that corner.">
  <style>.para-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .para-m { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 5 3; } .para-d { fill: none; stroke: var(--accent); stroke-width: 2; } .para-hd { fill: var(--fg); } .para-hm { fill: var(--muted); } .para-hf { fill: var(--accent); } .para-obj { fill: var(--fg); }</style>
  <defs><marker id="para-ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path class="para-hd" d="M0 0 L8 4 L0 8 z"/></marker><marker id="para-am" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path class="para-hm" d="M0 0 L8 4 L0 8 z"/></marker><marker id="para-af" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path class="para-hf" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="para-d" d="M60 140 L220 20" marker-end="url(#para-af)"/>
  <path class="para-a" d="M60 140 L180 100" marker-end="url(#para-ah)"/>
  <path class="para-a" d="M60 140 L100 60" marker-end="url(#para-ah)"/>
  <path class="para-m" d="M180 100 L220 20" marker-end="url(#para-am)"/>
  <path class="para-m" d="M100 60 L220 20" marker-end="url(#para-am)"/>
  <rect class="para-obj" x="55" y="135" width="10" height="10"/>
  <text class="fig-note" x="60" y="164" text-anchor="middle">object</text>
  <text class="fig-text" x="126" y="136">u</text>
  <text class="fig-text" x="70" y="96" text-anchor="end">v</text>
  <text class="fig-note" x="208" y="68">v (moved)</text>
  <text class="fig-note" x="152" y="30" text-anchor="middle">u (moved)</text>
  <text class="fig-text" x="146" y="92">u + v</text>
</svg>
```

```html figure=calc
<svg viewBox="0 0 300 228" role="img" aria-label="Five steps. A times y = (minus 2, 1). x transpose A y = minus 1. A times x = (2, 1), so the squared length of x is 3, and of y is 3. cos theta = minus 1 over root 3 times root 3 = minus 1/3.">
  <style>.calc-new { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="20">1  A times y</text>
  <text class="fig-text" x="8" y="40">Ay = (2·(−1), 1·1) =</text>
  <rect class="calc-new" x="238" y="26" width="54" height="20" rx="4"/>
  <text class="fig-text" x="265" y="40" text-anchor="middle">(−2, 1)</text>
  <path class="fig-line" d="M8 48 H292"/>
  <text class="fig-note" x="8" y="64">2  inner product</text>
  <text class="fig-text" x="8" y="84">xᵀAy = 1·(−2) + 1·1 =</text>
  <rect class="calc-new" x="238" y="70" width="54" height="20" rx="4"/>
  <text class="fig-text" x="265" y="84" text-anchor="middle">−1</text>
  <path class="fig-line" d="M8 92 H292"/>
  <text class="fig-note" x="8" y="108">3  length of x, with Ax = (2, 1)</text>
  <text class="fig-text" x="8" y="128">‖x‖² = xᵀAx = (1, 1)·(2, 1) =</text>
  <rect class="calc-new" x="238" y="114" width="54" height="20" rx="4"/>
  <text class="fig-text" x="265" y="128" text-anchor="middle">3</text>
  <path class="fig-line" d="M8 136 H292"/>
  <text class="fig-note" x="8" y="152">4  length of y</text>
  <text class="fig-text" x="8" y="172">‖y‖² = yᵀAy = (−1, 1)·(−2, 1) =</text>
  <rect class="calc-new" x="238" y="158" width="54" height="20" rx="4"/>
  <text class="fig-text" x="265" y="172" text-anchor="middle">3</text>
  <path class="fig-line" d="M8 180 H292"/>
  <text class="fig-note" x="8" y="196">5  cosine, with ‖x‖ ‖y‖ = 3</text>
  <text class="fig-text" x="8" y="216">cos = xᵀAy / (‖x‖ ‖y‖) = −1 / 3 =</text>
  <rect class="calc-new" x="238" y="202" width="54" height="20" rx="4"/>
  <text class="fig-text" x="265" y="216" text-anchor="middle">−1/3</text>
</svg>
```

```html figure=twoip
<svg viewBox="0 0 300 172" role="img" aria-label="Left, under x transpose y: x = (1, 1) and y = (minus 1, 1) at 90 degrees, cos theta = 0. Right, under x transpose A y: the plane stretched by root 2 along the first axis, the same pair at about 109.5 degrees, cos theta = minus 1/3.">
  <style>.twoip-g { fill: none; stroke: var(--line); } .twoip-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .twoip-f { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .twoip-hd { fill: var(--fg); } .twoip-hf { fill: var(--accent); }</style>
  <defs><marker id="twoip-ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path class="twoip-hd" d="M0 0 L8 4 L0 8 z"/></marker><marker id="twoip-af" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path class="twoip-hf" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M150 8 V164"/>
  <path class="twoip-g" d="M35 56 V116 M75 90 V116 M115 56 V116 M25 106 H125 M25 66 H125"/>
  <path class="twoip-a" d="M75 106 L115 66" marker-end="url(#twoip-ah)"/>
  <path class="twoip-f" d="M75 106 L35 66" marker-end="url(#twoip-af)"/>
  <path class="fig-line" d="M81.4 99.6 L75 93.3 L68.6 99.6"/>
  <text class="fig-note" x="75" y="82" text-anchor="middle">90°</text>
  <text class="fig-text" x="118" y="60">x</text>
  <text class="fig-text" x="32" y="60" text-anchor="end">y</text>
  <text class="fig-note" x="75" y="20" text-anchor="middle">dot product</text>
  <text class="fig-text" x="75" y="138" text-anchor="middle">xᵀy = 0</text>
  <text class="fig-text" x="75" y="158" text-anchor="middle">cosine 0</text>
  <path class="twoip-g" d="M168.4 56 V116 M225 90 V116 M281.6 56 V116 M154.3 106 H295.7 M154.3 66 H295.7"/>
  <path class="twoip-a" d="M225 106 L281.6 66" marker-end="url(#twoip-ah)"/>
  <path class="twoip-f" d="M225 106 L168.4 66" marker-end="url(#twoip-af)"/>
  <path class="fig-line" d="M236.4 97.9 A14 14 0 0 0 213.6 97.9"/>
  <text class="fig-note" x="225" y="82" text-anchor="middle">109.5°</text>
  <text class="fig-text" x="284.6" y="60">x</text>
  <text class="fig-text" x="165.4" y="60" text-anchor="end">y</text>
  <text class="fig-note" x="225" y="20" text-anchor="middle">xᵀAy</text>
  <text class="fig-text" x="225" y="138" text-anchor="middle">xᵀAy = −1</text>
  <text class="fig-text" x="225" y="158" text-anchor="middle">cosine −1/3</text>
</svg>
```
