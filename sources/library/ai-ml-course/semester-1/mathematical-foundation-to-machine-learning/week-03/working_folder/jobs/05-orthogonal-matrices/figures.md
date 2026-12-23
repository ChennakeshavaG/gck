## Figures

```html figure=onvec
<svg viewBox="0 0 300 300" role="img" aria-label="Four pairs of arrows. (1, 0) and (0, 1): perpendicular, length 1, orthonormal. (k, k) and (k, minus k) with k = 1 over root 2: orthonormal. (1, 1) and (1, minus 1): perpendicular but each of length 1.41, not orthonormal. (1, 0) and (k, k): each of length 1 but at 45 degrees, not orthonormal.">
  <style>.onvec-vec { fill: none; stroke: var(--accent); stroke-width: 1.5; } .onvec-head { fill: var(--accent); } .onvec-box { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="onvec-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="onvec-acc" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="onvec-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="8" y="16">(1, 0), (0, 1)</text>
  <path class="fig-line" d="M8 76 H142 M46 26 V126" stroke-dasharray="1 3"/>
  <path class="onvec-vec" d="M46 76 L90 76" marker-end="url(#onvec-acc)"/>
  <path class="onvec-vec" d="M46 76 L46 32" marker-end="url(#onvec-acc)"/>
  <path class="fig-line" d="M53 76 L53 69 L46 69"/>
  <rect class="onvec-box" x="8" y="128" width="84.6" height="18" rx="4"/>
  <text class="fig-text" x="14" y="141">orthonormal</text>
  <text class="fig-note" x="158" y="16">(k, k), (k, −k)</text>
  <path class="fig-line" d="M158 76 H292 M196 26 V126" stroke-dasharray="1 3"/>
  <path class="onvec-vec" d="M196 76 L227.1 44.9" marker-end="url(#onvec-acc)"/>
  <path class="onvec-vec" d="M196 76 L227.1 107.1" marker-end="url(#onvec-acc)"/>
  <path class="fig-line" d="M200.9 71.1 L205.9 76 L200.9 80.9"/>
  <rect class="onvec-box" x="158" y="128" width="84.6" height="18" rx="4"/>
  <text class="fig-text" x="164" y="141">orthonormal</text>
  <text class="fig-note" x="8" y="166">(1, 1), (1, −1)</text>
  <path class="fig-line" d="M8 226 H142 M46 176 V276" stroke-dasharray="1 3"/>
  <path class="fig-line" d="M46 226 L90 182" marker-end="url(#onvec-arrow)"/>
  <path class="fig-line" d="M46 226 L90 270" marker-end="url(#onvec-arrow)"/>
  <path class="fig-line" d="M50.9 221.1 L55.9 226 L50.9 230.9"/>
  <text class="fig-note" x="8" y="291">no: length 1.41</text>
  <text class="fig-note" x="158" y="166">(1, 0), (k, k)</text>
  <path class="fig-line" d="M158 226 H292 M196 176 V276" stroke-dasharray="1 3"/>
  <path class="fig-line" d="M196 226 L240 226" marker-end="url(#onvec-arrow)"/>
  <path class="fig-line" d="M196 226 L227.1 194.9" marker-end="url(#onvec-arrow)"/>
  <path class="fig-line" d="M214 226 A18 18 0 0 0 208.7 213.3"/>
  <text class="fig-note" x="222" y="222">45°</text>
  <text class="fig-note" x="158" y="291">no: angle 45°</text>
</svg>
```

```html figure=ex2
<svg viewBox="0 0 300 294" role="img" aria-label="Checking Q with entries k, k, k, minus k, where k is 1 over root 2. Step 2: the columns' dot product is k times k plus k times minus k, one half minus one half, 0. Step 3: each column's squared length is one half plus one half, 1. Step 4: Q transpose Q, entry by entry, is the identity.">
  <style>.ex2-vec { fill: none; stroke: var(--accent); stroke-width: 1.5; } .ex2-head { fill: var(--accent); } .ex2-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">1  the columns</text>
  <text class="fig-text" x="8" y="38">Q =</text>
  <path class="fig-line" d="M45 18 H40 V54 H45 M107 18 H112 V54 H107"/>
  <text class="fig-text" x="62" y="32" text-anchor="middle">k</text>
  <text class="fig-text" x="92" y="32" text-anchor="middle">k</text>
  <text class="fig-text" x="62" y="48" text-anchor="middle">k</text>
  <text class="fig-text" x="92" y="48" text-anchor="middle">−k</text>
  <text class="fig-note" x="62" y="70" text-anchor="middle">c<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="92" y="70" text-anchor="middle">c<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="140" y="40">k² = 1/2</text>
  <path class="fig-line" d="M8 82 H292"/>
  <text class="fig-note" x="8" y="100">2  c<tspan dy="3">1</tspan><tspan dy="-3"> · c</tspan><tspan dy="3">2</tspan><tspan dy="-3">: perpendicular?</tspan></text>
  <rect class="ex2-box" x="24" y="108" width="268" height="24" rx="4"/>
  <text class="fig-text" x="32" y="123">k·k + k·(−k) = 1/2 − 1/2 = 0</text>
  <path class="fig-line" d="M8 140 H292"/>
  <text class="fig-note" x="8" y="158">3  squared lengths: 1?</text>
  <rect class="ex2-box" x="24" y="166" width="268" height="40" rx="4"/>
  <text class="fig-text" x="32" y="181">c<tspan dy="3">1</tspan><tspan dy="-3">·c</tspan><tspan dy="3">1</tspan><tspan dy="-3"> = k² + k² = 1/2 + 1/2 = 1</tspan></text>
  <text class="fig-text" x="32" y="197">c<tspan dy="3">2</tspan><tspan dy="-3">·c</tspan><tspan dy="3">2</tspan><tspan dy="-3"> = k² + (−k)² = 1</tspan></text>
  <path class="fig-line" d="M8 214 H292"/>
  <text class="fig-note" x="8" y="232">4  QᵀQ from panels 2 and 3</text>
  <text class="fig-text" x="32" y="268">QᵀQ =</text>
  <rect class="ex2-box" x="84" y="238" width="60" height="48" rx="4"/>
  <path class="fig-line" d="M95 242 H90 V282 H95 M133 242 H138 V282 H133"/>
  <text class="fig-text" x="106" y="258" text-anchor="middle">1</text>
  <text class="fig-text" x="122" y="258" text-anchor="middle">0</text>
  <text class="fig-text" x="106" y="274" text-anchor="middle">0</text>
  <text class="fig-text" x="122" y="274" text-anchor="middle">1</text>
  <text class="fig-text" x="156" y="268">= I</text>
</svg>
```

```html figure=leftright
<svg viewBox="0 0 300 192" role="img" aria-label="Five steps. B equals B times I, which is B times AC, which is BA times C by moving the brackets, which is I times C, which is C. So the left inverse B equals the right inverse C.">
  <style>.leftright-vec { fill: none; stroke: var(--accent); stroke-width: 1.5; } .leftright-head { fill: var(--accent); } .leftright-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="16">given: BA = I and AC = I</text>
  <text class="fig-note" x="8" y="32">1</text>
  <rect class="leftright-box" x="53.4" y="18" width="19.2" height="20" rx="4"/>
  <text class="fig-text" x="30" y="32" xml:space="preserve">B = BI</text>
  <text class="fig-note" x="140" y="32">I changes nothing</text>
  <path class="fig-line" d="M8 44 H292"/>
  <text class="fig-note" x="8" y="62">2</text>
  <rect class="leftright-box" x="60" y="48" width="32.4" height="20" rx="4"/>
  <text class="fig-text" x="30" y="62" xml:space="preserve">  = B(AC)</text>
  <text class="fig-note" x="140" y="62">I = AC</text>
  <path class="fig-line" d="M8 74 H292"/>
  <text class="fig-note" x="8" y="92">3</text>
  <rect class="leftright-box" x="53.4" y="78" width="32.4" height="20" rx="4"/>
  <text class="fig-text" x="30" y="92" xml:space="preserve">  = (BA)C</text>
  <text class="fig-note" x="140" y="92">brackets move</text>
  <path class="fig-line" d="M8 104 H292"/>
  <text class="fig-note" x="8" y="122">4</text>
  <rect class="leftright-box" x="53.4" y="108" width="12.6" height="20" rx="4"/>
  <text class="fig-text" x="30" y="122" xml:space="preserve">  = IC</text>
  <text class="fig-note" x="140" y="122">BA = I</text>
  <path class="fig-line" d="M8 134 H292"/>
  <text class="fig-note" x="8" y="152">5</text>
  <rect class="leftright-box" x="53.4" y="138" width="12.6" height="20" rx="4"/>
  <text class="fig-text" x="30" y="152" xml:space="preserve">  = C</text>
  <text class="fig-note" x="140" y="152">I changes nothing</text>
  <path class="fig-line" d="M8 164 H292"/>
  <text class="fig-text" x="30" y="184">so B = C</text>
</svg>
```

```html figure=products
<svg viewBox="0 0 300 124" role="img" aria-label="Two 2 by 2 grids. Q transpose Q: each entry is a dot product of columns c1, c2; diagonal entries 1, the others 0. Q Q transpose: each entry is a dot product of rows r1, r2; diagonal 1, others 0. Both are the identity.">
  <style>.products-vec { fill: none; stroke: var(--accent); stroke-width: 1.5; } .products-head { fill: var(--accent); } .products-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-text" x="8" y="16">QᵀQ: columns</text>
  <rect class="products-box" x="8" y="26" width="62" height="36" rx="4"/>
  <text class="fig-text" x="39" y="41" text-anchor="middle">c<tspan dy="3">1</tspan><tspan dy="-3">·c</tspan><tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="39" y="55" text-anchor="middle">1</text>
  <rect class="fig-box" x="74" y="26" width="62" height="36" rx="4"/>
  <text class="fig-text" x="105" y="41" text-anchor="middle">c<tspan dy="3">1</tspan><tspan dy="-3">·c</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="105" y="55" text-anchor="middle">0</text>
  <rect class="fig-box" x="8" y="66" width="62" height="36" rx="4"/>
  <text class="fig-text" x="39" y="81" text-anchor="middle">c<tspan dy="3">2</tspan><tspan dy="-3">·c</tspan><tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="39" y="95" text-anchor="middle">0</text>
  <rect class="products-box" x="74" y="66" width="62" height="36" rx="4"/>
  <text class="fig-text" x="105" y="81" text-anchor="middle">c<tspan dy="3">2</tspan><tspan dy="-3">·c</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="105" y="95" text-anchor="middle">1</text>
  <text class="fig-note" x="8" y="120">= I</text>
  <text class="fig-text" x="160" y="16">QQᵀ: rows</text>
  <rect class="products-box" x="160" y="26" width="62" height="36" rx="4"/>
  <text class="fig-text" x="191" y="41" text-anchor="middle">r<tspan dy="3">1</tspan><tspan dy="-3">·r</tspan><tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="191" y="55" text-anchor="middle">1</text>
  <rect class="fig-box" x="226" y="26" width="62" height="36" rx="4"/>
  <text class="fig-text" x="257" y="41" text-anchor="middle">r<tspan dy="3">1</tspan><tspan dy="-3">·r</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="257" y="55" text-anchor="middle">0</text>
  <rect class="fig-box" x="160" y="66" width="62" height="36" rx="4"/>
  <text class="fig-text" x="191" y="81" text-anchor="middle">r<tspan dy="3">2</tspan><tspan dy="-3">·r</tspan><tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="191" y="95" text-anchor="middle">0</text>
  <rect class="products-box" x="226" y="66" width="62" height="36" rx="4"/>
  <text class="fig-text" x="257" y="81" text-anchor="middle">r<tspan dy="3">2</tspan><tspan dy="-3">·r</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="257" y="95" text-anchor="middle">1</text>
  <text class="fig-note" x="160" y="120">= I</text>
</svg>
```

```html figure=stretch
<svg viewBox="0 0 300 148" role="img" aria-label="Left, before: x = (1, 1) and y = (minus 1, 1) at 90 degrees, lengths 1.41, dot product 0. Right, after S = diag(root 2, 1): Sx = (1.41, 1) and Sy = (minus 1.41, 1) at 109.47 degrees, lengths 1.73, dot product minus 1.">
  <style>.stretch-vec { fill: none; stroke: var(--accent); stroke-width: 1.5; } .stretch-head { fill: var(--accent); } .stretch-box { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="stretch-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="stretch-acc" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="stretch-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="75" y="14" text-anchor="middle">before</text>
  <path class="fig-line" d="M5 92 H145" stroke-dasharray="1 3"/>
  <path class="stretch-vec" d="M75 92 L119 48" marker-end="url(#stretch-acc)"/>
  <text class="fig-text" x="119" y="40" text-anchor="middle">x</text>
  <path class="stretch-vec" d="M75 92 L31 48" marker-end="url(#stretch-acc)"/>
  <text class="fig-text" x="31" y="40" text-anchor="middle">y</text>
  <path class="fig-line" d="M80.7 86.3 L75 80.7 L69.3 86.3"/>
  <text class="fig-text" x="75" y="108" text-anchor="middle">90°</text>
  <text class="fig-note" x="75" y="124" text-anchor="middle">lengths 1.41</text>
  <text class="fig-note" x="75" y="140" text-anchor="middle">x·y = 0</text>
  <text class="fig-note" x="225" y="14" text-anchor="middle">after S</text>
  <path class="fig-line" d="M155 92 H295" stroke-dasharray="1 3"/>
  <path class="stretch-vec" d="M225 92 L287.2 48" marker-end="url(#stretch-acc)"/>
  <text class="fig-text" x="287.2" y="40" text-anchor="middle">Sx</text>
  <path class="stretch-vec" d="M225 92 L162.8 48" marker-end="url(#stretch-acc)"/>
  <text class="fig-text" x="162.8" y="40" text-anchor="middle">Sy</text>
  <path class="fig-line" d="M236.4 83.9 A14 14 0 0 0 213.6 83.9"/>
  <text class="fig-text" x="225" y="108" text-anchor="middle">109.47°</text>
  <text class="fig-note" x="225" y="124" text-anchor="middle">lengths 1.73</text>
  <text class="fig-note" x="225" y="140" text-anchor="middle">Sx·Sy = −1</text>
  <path class="fig-line" d="M150 30 V140" stroke-dasharray="2 3"/>
</svg>
```

```html figure=turn
<svg viewBox="0 0 300 154" role="img" aria-label="Left: the unit square and arrows x = (2, 1), y = (1, 2), each of length 2.24, 36.87 degrees apart. Right, after turning by 45 degrees: Qx = (0.71, 2.12), Qy = (minus 0.71, 2.12), the square turned onto its corner, the same lengths and the same angle.">
  <style>.turn-vec { fill: none; stroke: var(--accent); stroke-width: 1.5; } .turn-head { fill: var(--accent); } .turn-box { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="turn-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="turn-acc" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="turn-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="80" y="14" text-anchor="middle">before</text>
  <path class="fig-box" d="M44 112 L84 112 L84 72 L44 72 Z"/>
  <path class="turn-vec" d="M44 112 L124 72" marker-end="url(#turn-acc)"/>
  <text class="fig-text" x="129" y="76" text-anchor="start">x</text>
  <path class="turn-vec" d="M44 112 L84 32" marker-end="url(#turn-acc)"/>
  <text class="fig-text" x="79" y="36" text-anchor="end">y</text>
  <path class="fig-line" d="M63.7 102.2 A22 22 0 0 0 53.8 92.3"/>
  <text class="fig-note" x="80" y="130" text-anchor="middle">lengths 2.24</text>
  <text class="fig-text" x="80" y="146" text-anchor="middle">angle 36.87°</text>
  <text class="fig-note" x="218" y="14" text-anchor="middle">after R(45°)</text>
  <path class="fig-box" d="M218 112 L246.3 83.7 L218 55.4 L189.7 83.7 Z"/>
  <path class="turn-vec" d="M218 112 L246.3 27.1" marker-end="url(#turn-acc)"/>
  <text class="fig-text" x="251.3" y="31.1" text-anchor="start">Qx</text>
  <path class="turn-vec" d="M218 112 L189.7 27.1" marker-end="url(#turn-acc)"/>
  <text class="fig-text" x="184.7" y="31.1" text-anchor="end">Qy</text>
  <path class="fig-line" d="M225 91.1 A22 22 0 0 0 211 91.1"/>
  <text class="fig-note" x="218" y="130" text-anchor="middle">lengths 2.24</text>
  <text class="fig-text" x="218" y="146" text-anchor="middle">angle 36.87°</text>
  <path class="fig-line" d="M150 24 V150" stroke-dasharray="2 3"/>
</svg>
```

```html figure=keep
<svg viewBox="0 0 300 192" role="img" aria-label="Length: the squared length of Qx is (Qx) transpose (Qx), which is x transpose Q transpose Q x, which is x transpose x, the squared length of x. Angle: Qx dot Qy is x transpose Q transpose Q y, which is x transpose y, the dot product of x and y. Both use Q transpose Q equals I.">
  <style>.keep-vec { fill: none; stroke: var(--accent); stroke-width: 1.5; } .keep-head { fill: var(--accent); } .keep-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="20">length</text>
  <text class="fig-note" x="8" y="44">1</text>
  <rect class="keep-box" x="75.8" y="30" width="65.4" height="20" rx="4"/>
  <text class="fig-text" x="26" y="44" xml:space="preserve">‖Qx‖² = (Qx)ᵀ(Qx)</text>
  <text class="fig-note" x="186" y="44">‖v‖² = vᵀv</text>
  <text class="fig-note" x="8" y="72">2</text>
  <rect class="keep-box" x="75.8" y="58" width="32.4" height="20" rx="4"/>
  <text class="fig-text" x="26" y="72" xml:space="preserve">      = xᵀQᵀQx</text>
  <text class="fig-note" x="186" y="72">(Qx)ᵀ = xᵀQᵀ</text>
  <text class="fig-note" x="8" y="100">3</text>
  <rect class="keep-box" x="75.8" y="86" width="25.8" height="20" rx="4"/>
  <text class="fig-text" x="26" y="100" xml:space="preserve">      = xᵀx = ‖x‖²</text>
  <text class="fig-note" x="186" y="100">QᵀQ = I</text>
  <text class="fig-note" x="8" y="126">angle</text>
  <text class="fig-note" x="8" y="150">4</text>
  <rect class="keep-box" x="75.8" y="136" width="45.6" height="20" rx="4"/>
  <text class="fig-text" x="26" y="150" xml:space="preserve">Qx·Qy = xᵀQᵀQy</text>
  <text class="fig-note" x="186" y="150">(Qx)ᵀ = xᵀQᵀ</text>
  <text class="fig-note" x="8" y="178">5</text>
  <rect class="keep-box" x="75.8" y="164" width="25.8" height="20" rx="4"/>
  <text class="fig-text" x="26" y="178" xml:space="preserve">      = xᵀy = x·y</text>
  <text class="fig-note" x="186" y="178">QᵀQ = I</text>
</svg>
```

```html figure=rot
<svg viewBox="0 0 300 162" role="img" aria-label="Three panels at 0, 45 and 90 degrees. At 0, (1, 0) and (0, 1) stay. At 45, they land on (0.71, 0.71) and (minus 0.71, 0.71). At 90, they land on (0, 1) and (minus 1, 0).">
  <style>.rot-vec { fill: none; stroke: var(--accent); stroke-width: 1.5; } .rot-head { fill: var(--accent); } .rot-box { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="rot-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="rot-acc" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="rot-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="50" y="14" text-anchor="middle">0°</text>
  <circle class="fig-line" cx="50" cy="70" r="32" stroke-dasharray="1 3"/>
  <path class="fig-line" d="M50 70 L82 70" stroke-dasharray="3 3" marker-end="url(#rot-arrow)"/>
  <path class="fig-line" d="M50 70 L50 38" stroke-dasharray="3 3" marker-end="url(#rot-arrow)"/>
  <path class="rot-vec" d="M50 70 L82 70" marker-end="url(#rot-acc)"/>
  <path class="rot-vec" d="M50 70 L50 38" marker-end="url(#rot-acc)"/>
  <text class="fig-note" x="50" y="122" text-anchor="middle">(1, 0)</text>
  <text class="fig-note" x="50" y="138" text-anchor="middle">(0, 1)</text>
  <text class="fig-text" x="150" y="14" text-anchor="middle">45°</text>
  <circle class="fig-line" cx="150" cy="70" r="32" stroke-dasharray="1 3"/>
  <path class="fig-line" d="M150 70 L182 70" stroke-dasharray="3 3" marker-end="url(#rot-arrow)"/>
  <path class="fig-line" d="M150 70 L150 38" stroke-dasharray="3 3" marker-end="url(#rot-arrow)"/>
  <path class="rot-vec" d="M150 70 L172.6 47.4" marker-end="url(#rot-acc)"/>
  <path class="rot-vec" d="M150 70 L127.4 47.4" marker-end="url(#rot-acc)"/>
  <text class="fig-note" x="150" y="122" text-anchor="middle">(0.71, 0.71)</text>
  <text class="fig-note" x="150" y="138" text-anchor="middle">(−0.71, 0.71)</text>
  <text class="fig-text" x="250" y="14" text-anchor="middle">90°</text>
  <circle class="fig-line" cx="250" cy="70" r="32" stroke-dasharray="1 3"/>
  <path class="fig-line" d="M250 70 L282 70" stroke-dasharray="3 3" marker-end="url(#rot-arrow)"/>
  <path class="fig-line" d="M250 70 L250 38" stroke-dasharray="3 3" marker-end="url(#rot-arrow)"/>
  <path class="rot-vec" d="M250 70 L250 38" marker-end="url(#rot-acc)"/>
  <path class="rot-vec" d="M250 70 L218 70" marker-end="url(#rot-acc)"/>
  <text class="fig-note" x="250" y="122" text-anchor="middle">(0, 1)</text>
  <text class="fig-note" x="250" y="138" text-anchor="middle">(−1, 0)</text>
  <text class="fig-note" x="8" y="156">below: (1, 0) lands, then (0, 1)</text>
</svg>
```
