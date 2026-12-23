## Figures

```html figure=storm
<svg viewBox="0 0 300 144" role="img" aria-label="A table of made-up counts for 100 days. Rain and thunder 12, rain and no thunder 20, rain total 32. No rain and thunder 3, no rain and no thunder 65, total 68. Thunder 15, no thunder 85, 100 days. Thunder given rain is 12 of 32, 0.375, against 15 of 100, 0.15, over all days.">
  <style>.storm-hi { fill: none; stroke: var(--accent); stroke-width: 1.5; } .storm-base { fill: none; stroke: var(--fg); stroke-dasharray: 3 2; } .storm-acc { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="12">all 100 days</text>
  <text class="fig-note" x="100" y="32" text-anchor="middle">thunder</text>
  <text class="fig-note" x="176" y="32" text-anchor="middle">no thunder</text>
  <text class="fig-note" x="252" y="32" text-anchor="middle">total</text>
  <path class="fig-line" d="M8 38 H292"/>
  <text class="fig-note" x="8" y="54">rain</text>
  <rect class="storm-hi" x="76" y="41" width="48" height="18" rx="3"/>
  <text class="fig-text" x="100" y="54" text-anchor="middle">12</text>
  <text class="fig-note" x="176" y="54" text-anchor="middle">20</text>
  <rect class="storm-hi" x="228" y="41" width="48" height="18" rx="3"/>
  <text class="fig-text" x="252" y="54" text-anchor="middle">32</text>
  <text class="fig-note" x="8" y="74">no rain</text>
  <text class="fig-note" x="100" y="74" text-anchor="middle">3</text>
  <text class="fig-note" x="176" y="74" text-anchor="middle">65</text>
  <text class="fig-note" x="252" y="74" text-anchor="middle">68</text>
  <path class="fig-line" d="M8 80 H292"/>
  <text class="fig-note" x="8" y="94">total</text>
  <rect class="storm-base" x="76" y="81" width="48" height="18" rx="3"/>
  <text class="fig-text" x="100" y="94" text-anchor="middle">15</text>
  <text class="fig-note" x="176" y="94" text-anchor="middle">85</text>
  <rect class="storm-base" x="228" y="81" width="48" height="18" rx="3"/>
  <text class="fig-text" x="252" y="94" text-anchor="middle">100</text>
  <text class="fig-text storm-acc" x="8" y="120">given rain: 12/32 = 0.375</text>
  <text class="fig-text" x="8" y="136">all days: 15/100 = 0.15</text>
</svg>
```

```html figure=lightning
<svg viewBox="0 0 300 144" role="img" aria-label="The same counts for the 20 lightning days only. Rain and thunder 12, rain and no thunder 4, total 16. No rain and thunder 3, no rain and no thunder 1, total 4. Thunder 15, no thunder 5, 20 days. Thunder given rain is 12 of 16, 0.75, the same as 15 of 20 over all lightning days.">
  <style>.lightning-hi { fill: none; stroke: var(--accent); stroke-width: 1.5; } .lightning-base { fill: none; stroke: var(--fg); stroke-dasharray: 3 2; } .lightning-acc { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="12">lightning days</text>
  <text class="fig-note" x="100" y="32" text-anchor="middle">thunder</text>
  <text class="fig-note" x="176" y="32" text-anchor="middle">no thunder</text>
  <text class="fig-note" x="252" y="32" text-anchor="middle">total</text>
  <path class="fig-line" d="M8 38 H292"/>
  <text class="fig-note" x="8" y="54">rain</text>
  <rect class="lightning-hi" x="76" y="41" width="48" height="18" rx="3"/>
  <text class="fig-text" x="100" y="54" text-anchor="middle">12</text>
  <text class="fig-note" x="176" y="54" text-anchor="middle">4</text>
  <rect class="lightning-hi" x="228" y="41" width="48" height="18" rx="3"/>
  <text class="fig-text" x="252" y="54" text-anchor="middle">16</text>
  <text class="fig-note" x="8" y="74">no rain</text>
  <text class="fig-note" x="100" y="74" text-anchor="middle">3</text>
  <text class="fig-note" x="176" y="74" text-anchor="middle">1</text>
  <text class="fig-note" x="252" y="74" text-anchor="middle">4</text>
  <path class="fig-line" d="M8 80 H292"/>
  <text class="fig-note" x="8" y="94">total</text>
  <rect class="lightning-base" x="76" y="81" width="48" height="18" rx="3"/>
  <text class="fig-text" x="100" y="94" text-anchor="middle">15</text>
  <text class="fig-note" x="176" y="94" text-anchor="middle">5</text>
  <rect class="lightning-base" x="228" y="81" width="48" height="18" rx="3"/>
  <text class="fig-text" x="252" y="94" text-anchor="middle">20</text>
  <text class="fig-text lightning-acc" x="8" y="120">given rain: 12/16 = 0.75</text>
  <text class="fig-text" x="8" y="136">all 20 days: 15/20 = 0.75</text>
</svg>
```

```html figure=settings
<svg viewBox="0 0 300 308" role="img" aria-label="Three panels on one scale from 0 to 1, with 8, 12 and 16 of the 20 lightning days rainy. The chance of thunder given rain is 6/24 = 0.25, 9/28 = 0.321 and 12/32 = 0.375, and moves from panel to panel; a tick marks 0.15, thunder over all days. The chance of thunder given rain and lightning is 6/8, 9/12 and 12/16, which is 0.75 in all three.">
  <style>.settings-move { fill: var(--accent); } .settings-stay { fill: none; stroke: var(--fg); stroke-width: 1.5; } .settings-ref { stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 2 2; } .settings-acc { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">chance of thunder, given ...</text>
  <text class="fig-text" x="8" y="36">8 of 20 rainy</text>
  <text class="fig-note settings-acc" x="16" y="54">rain: 6/24 = 0.25</text>
  <rect class="settings-move" x="16" y="58" width="67" height="12" data-value="0.2500" data-dim="w"/>
  <path class="settings-ref" d="M56.2 56 V72"/>
  <text class="fig-note" x="16" y="84">rain and lightning: 6/8 = 0.75</text>
  <rect class="settings-stay" x="16" y="88" width="201" height="12" data-value="0.7500" data-dim="w"/>
  <path class="fig-line" d="M8 106 H292"/>
  <text class="fig-text" x="8" y="122">12 of 20 rainy</text>
  <text class="fig-note settings-acc" x="16" y="140">rain: 9/28 = 0.321</text>
  <rect class="settings-move" x="16" y="144" width="86.1" height="12" data-value="0.3214" data-dim="w"/>
  <path class="settings-ref" d="M56.2 142 V158"/>
  <text class="fig-note" x="16" y="170">rain and lightning: 9/12 = 0.75</text>
  <rect class="settings-stay" x="16" y="174" width="201" height="12" data-value="0.7500" data-dim="w"/>
  <path class="fig-line" d="M8 192 H292"/>
  <text class="fig-text" x="8" y="208">16 of 20 rainy</text>
  <text class="fig-note settings-acc" x="16" y="226">rain: 12/32 = 0.375</text>
  <rect class="settings-move" x="16" y="230" width="100.5" height="12" data-value="0.3750" data-dim="w"/>
  <path class="settings-ref" d="M56.2 228 V244"/>
  <text class="fig-note" x="16" y="256">rain and lightning: 12/16 = 0.75</text>
  <rect class="settings-stay" x="16" y="260" width="201" height="12" data-value="0.7500" data-dim="w"/>
  <path class="fig-line" d="M16 284 H284"/>
  <path class="fig-line" d="M16 284 V288"/>
  <text class="fig-note" x="16" y="300" text-anchor="middle">0</text>
  <path class="fig-line" d="M150 284 V288"/>
  <text class="fig-note" x="150" y="300" text-anchor="middle">0.5</text>
  <path class="fig-line" d="M284 284 V288"/>
  <text class="fig-note" x="284" y="300" text-anchor="middle">1</text>
  <text class="fig-note" x="56.2" y="300" text-anchor="middle">0.15</text>
  <path class="fig-line" d="M217 284 V288"/>
  <text class="fig-note" x="217" y="300" text-anchor="middle">0.75</text>
</svg>
```

```html figure=twobytwo
<svg viewBox="0 0 300 168" role="img" aria-label="A two by two grid. Rows: independent, dependent. Columns: conditionally independent given Z, yes or no. Independent but not conditionally independent: two coin tosses, given that they landed the same way. Dependent but conditionally independent: rain and thunder, given lightning. The other two cells say also possible.">
  <style>.twobytwo-hi { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="194" y="14" text-anchor="middle">conditionally independent</text>
  <text class="fig-note" x="194" y="28" text-anchor="middle">given Z?</text>
  <text class="fig-note" x="145" y="40" text-anchor="middle">yes</text>
  <text class="fig-note" x="245" y="40" text-anchor="middle">no</text>
  <text class="fig-text" x="8" y="76">independent</text>
  <text class="fig-text" x="8" y="136">dependent</text>
  <rect class="fig-box" x="96" y="44" width="98" height="56" rx="3"/>
  <text class="fig-note" x="145" y="76" text-anchor="middle">also possible</text>
  <rect class="twobytwo-hi" x="198" y="44" width="94" height="56" rx="3"/>
  <text class="fig-text" x="245" y="69" text-anchor="middle">two coins</text>
  <text class="fig-text" x="245" y="83" text-anchor="middle">Z: same face</text>
  <rect class="twobytwo-hi" x="96" y="104" width="98" height="56" rx="3"/>
  <text class="fig-text" x="145" y="129" text-anchor="middle">rain, thunder</text>
  <text class="fig-text" x="145" y="143" text-anchor="middle">Z: lightning</text>
  <rect class="fig-box" x="198" y="104" width="94" height="56" rx="3"/>
  <text class="fig-note" x="245" y="136" text-anchor="middle">also possible</text>
</svg>
```

```html figure=letters
<svg viewBox="0 0 300 138" role="img" aria-label="Two columns of letters joined by lines. Definition X becomes X1 for features, the variable asked about. Definition Y becomes X2, the variable dropped from the condition, outlined in the accent. Definition Z becomes Y, the condition that is kept: the class.">
  <style>.letters-hi { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 2; } .letters-acc { fill: var(--accent); }</style>
  <text class="fig-note" x="48" y="14" text-anchor="middle">definition</text>
  <text class="fig-note" x="140" y="14" text-anchor="middle">features</text>
  <rect class="fig-box" x="28" y="24" width="40" height="26" rx="3"/>
  <text class="fig-text" x="48" y="41" text-anchor="middle">X</text>
  <path class="fig-line" d="M68 37.0 H120"/>
  <rect class="fig-box" x="120" y="24" width="40" height="26" rx="3"/>
  <text class="fig-text" x="140" y="41" text-anchor="middle">X<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="172" y="41">asked about</text>
  <rect class="letters-hi" x="28" y="64" width="40" height="26" rx="3"/>
  <text class="fig-text" x="48" y="81" text-anchor="middle">Y</text>
  <path class="fig-line" d="M68 77.0 H120"/>
  <rect class="letters-hi" x="120" y="64" width="40" height="26" rx="3"/>
  <text class="fig-text" x="140" y="81" text-anchor="middle">X<tspan dy="3">2</tspan></text>
  <text class="fig-text letters-acc" x="172" y="81">dropped</text>
  <rect class="fig-box" x="28" y="104" width="40" height="26" rx="3"/>
  <text class="fig-text" x="48" y="121" text-anchor="middle">Z</text>
  <path class="fig-line" d="M68 117.0 H120"/>
  <rect class="fig-box" x="120" y="104" width="40" height="26" rx="3"/>
  <text class="fig-text" x="140" y="121" text-anchor="middle">Y</text>
  <text class="fig-note" x="172" y="121">kept: the class</text>
</svg>
```

```html figure=proof
<svg viewBox="0 0 300 182" role="img" aria-label="Three steps, a comma meaning and. 1: the first factor, P(X1 | X2, Y), is P(X1, X2, Y) over P(X2, Y). 2: the second factor, P(X2 | Y), is P(X2, Y) over P(Y). 3: the right side is their product, and the P(X2, Y) below the first fraction and above the second are struck through.">
  <style>.proof-bar { stroke: var(--fg); stroke-width: 1; } .proof-cut { fill: var(--accent); text-decoration: line-through; } .proof-dot { fill: var(--fg); }</style>
  <text class="fig-note" x="8" y="18">1  first: A = X<tspan dy="3">1</tspan><tspan dy="-3">; B = X</tspan><tspan dy="3">2</tspan><tspan dy="-3">, Y</tspan></text>
  <text class="fig-note" x="12" y="46">P(X<tspan dy="3">1</tspan><tspan dy="-3"> | X</tspan><tspan dy="3">2</tspan><tspan dy="-3">, Y) = </tspan></text>
  <text class="fig-text" x="157.2" y="36" text-anchor="middle">P(X<tspan dy="3">1</tspan><tspan dy="-3">, X</tspan><tspan dy="3">2</tspan><tspan dy="-3">, Y)</tspan></text>
  <path class="proof-bar" d="M117.6 42 H196.8"/>
  <text class="fig-text" x="157.2" y="56" text-anchor="middle">P(X<tspan dy="3">2</tspan><tspan dy="-3">, Y)</tspan></text>
  <path class="fig-line" d="M8 64 H292"/>
  <text class="fig-note" x="8" y="78">2  second: A = X<tspan dy="3">2</tspan><tspan dy="-3">; B = Y</tspan></text>
  <text class="fig-note" x="12" y="106">P(X<tspan dy="3">2</tspan><tspan dy="-3"> | Y) = </tspan></text>
  <text class="fig-text" x="117.6" y="96" text-anchor="middle">P(X<tspan dy="3">2</tspan><tspan dy="-3">, Y)</tspan></text>
  <path class="proof-bar" d="M91.2 102 H144"/>
  <text class="fig-text" x="117.6" y="116" text-anchor="middle">P(Y)</text>
  <path class="fig-line" d="M8 124 H292"/>
  <text class="fig-note" x="8" y="138">3  multiply: P(X<tspan dy="3">2</tspan><tspan dy="-3">, Y) cancels</tspan></text>
  <text class="fig-note" x="12" y="166">RHS = </text>
  <text class="fig-text" x="91.2" y="156" text-anchor="middle">P(X<tspan dy="3">1</tspan><tspan dy="-3">, X</tspan><tspan dy="3">2</tspan><tspan dy="-3">, Y)</tspan></text>
  <path class="proof-bar" d="M51.6 162 H130.8"/>
  <text class="fig-text proof-cut" x="91.2" y="176" text-anchor="middle">P(X<tspan dy="3">2</tspan><tspan dy="-3">, Y)</tspan></text>
  <circle class="proof-dot" cx="140.8" cy="162" r="1.6"/>
  <text class="fig-text proof-cut" x="177.2" y="156" text-anchor="middle">P(X<tspan dy="3">2</tspan><tspan dy="-3">, Y)</tspan></text>
  <path class="proof-bar" d="M150.8 162 H203.6"/>
  <text class="fig-text" x="177.2" y="176" text-anchor="middle">P(Y)</text>
</svg>
```

```html figure=proofend
<svg viewBox="0 0 300 122" role="img" aria-label="Two steps. 4: what is left of the right side is P(X1, X2, Y) over P(Y). 5: the left side, P(X1, X2 | Y), by the definition with A = X1 and X2 and B = Y, is P(X1, X2, Y) over P(Y), so it equals the right side.">
  <style>.proofend-bar { stroke: var(--fg); stroke-width: 1; } .proofend-hi { fill: none; stroke: var(--accent); stroke-width: 1.5; } .proofend-acc { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="18">4  what is left</text>
  <text class="fig-note" x="12" y="46">RHS = </text>
  <text class="fig-text" x="91.2" y="36" text-anchor="middle">P(X<tspan dy="3">1</tspan><tspan dy="-3">, X</tspan><tspan dy="3">2</tspan><tspan dy="-3">, Y)</tspan></text>
  <path class="proofend-bar" d="M51.6 42 H130.8"/>
  <text class="fig-text" x="91.2" y="56" text-anchor="middle">P(Y)</text>
  <path class="fig-line" d="M8 64 H292"/>
  <text class="fig-note" x="8" y="78">5  left side: A = X<tspan dy="3">1</tspan><tspan dy="-3">, X</tspan><tspan dy="3">2</tspan><tspan dy="-3">; B = Y</tspan></text>
  <text class="fig-note" x="12" y="106">LHS = </text>
  <text class="fig-text" x="91.2" y="96" text-anchor="middle">P(X<tspan dy="3">1</tspan><tspan dy="-3">, X</tspan><tspan dy="3">2</tspan><tspan dy="-3">, Y)</tspan></text>
  <path class="proofend-bar" d="M51.6 102 H130.8"/>
  <text class="fig-text" x="91.2" y="116" text-anchor="middle">P(Y)</text>
  <rect class="proofend-hi" x="138.8" y="92" width="45" height="20" rx="3"/>
  <text class="fig-text proofend-acc" x="144.8" y="106">= RHS</text>
</svg>
```

```html figure=estate
<svg viewBox="0 0 300 232" role="img" aria-label="The same chain twice: Length and Breadth each with an arrow to Area, and Area with an arrow to Price. Top, Area filled as the condition: given Area, Length adds nothing about Price, which holds. Bottom, Price filled as the condition, as Naive Bayes needs: Area is Length times Breadth, so Length still tells about Area, and it fails.">
  <style>.estate-on { fill: var(--accent); stroke: var(--accent); } .estate-onnum { fill: var(--bg); } .estate-acc { fill: var(--accent); }</style>
  <defs><marker id="estate-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="8" markerHeight="8" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="12">given Area: holds</text>
  <rect class="fig-box" x="8" y="22" width="64" height="22" rx="3"/>
  <text class="fig-note" x="40" y="37" text-anchor="middle">Length</text>
  <rect class="fig-box" x="8" y="52" width="64" height="22" rx="3"/>
  <text class="fig-note" x="40" y="67" text-anchor="middle">Breadth</text>
  <rect class="estate-on" x="120" y="37" width="56" height="22" rx="3"/>
  <text class="fig-text estate-onnum" x="148" y="52" text-anchor="middle">Area</text>
  <rect class="fig-box" x="228" y="37" width="60" height="22" rx="3"/>
  <text class="fig-note" x="258" y="52" text-anchor="middle">Price</text>
  <path class="fig-line" d="M72 33.0 L120 48" marker-end="url(#estate-head)"/>
  <path class="fig-line" d="M72 63.0 L120 48" marker-end="url(#estate-head)"/>
  <path class="fig-line" d="M176 48.0 L228 48.0" marker-end="url(#estate-head)"/>
  <text class="fig-note" x="8" y="92">Length adds nothing about Price</text>
  <path class="fig-line" d="M8 112 H292"/>
  <text class="fig-text estate-acc" x="8" y="130">given Price: fails</text>
  <rect class="fig-box" x="8" y="140" width="64" height="22" rx="3"/>
  <text class="fig-note" x="40" y="155" text-anchor="middle">Length</text>
  <rect class="fig-box" x="8" y="170" width="64" height="22" rx="3"/>
  <text class="fig-note" x="40" y="185" text-anchor="middle">Breadth</text>
  <rect class="fig-box" x="120" y="155" width="56" height="22" rx="3"/>
  <text class="fig-note" x="148" y="170" text-anchor="middle">Area</text>
  <rect class="estate-on" x="228" y="155" width="60" height="22" rx="3"/>
  <text class="fig-text estate-onnum" x="258" y="170" text-anchor="middle">Price</text>
  <path class="fig-line" d="M72 151.0 L120 166" marker-end="url(#estate-head)"/>
  <path class="fig-line" d="M72 181.0 L120 166" marker-end="url(#estate-head)"/>
  <path class="fig-line" d="M176 166.0 L228 166.0" marker-end="url(#estate-head)"/>
  <text class="fig-note" x="8" y="210">Area = Length x Breadth, so</text>
  <text class="fig-note" x="8" y="224">Length still tells about Area</text>
</svg>
```
