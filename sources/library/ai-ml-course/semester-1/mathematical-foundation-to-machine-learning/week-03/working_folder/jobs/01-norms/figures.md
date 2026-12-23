## Figures

```html figure=school
<svg viewBox="0 0 300 172" role="img" aria-label="The vector r equals 3 i hat plus 4 j hat drawn from the origin to the point (3, 4) on a grid. Its two legs, 3 along and 4 up, meet at a right angle, and its length is the square root of 3 squared plus 4 squared, which is 5.">
  <style>.school-grid { fill: none; stroke: var(--line); } .school-leg { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; } .school-hi { fill: none; stroke: var(--accent); stroke-width: 1.5; } .school-ahead { fill: var(--accent); } .school-box { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="school-head" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="school-ahead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="school-grid" d="M40 150 V30 M70 150 V30 M100 150 V30 M130 150 V30 M160 150 V30 M40 150 H160 M40 120 H160 M40 90 H160 M40 60 H160 M40 30 H160"/>
  <path class="school-leg" d="M40 150 H130 V30"/>
  <path class="fig-line" d="M122 150 V142 H130"/>
  <path class="school-hi" d="M40 150 L127.6 33.2" marker-end="url(#school-head)"/>
  <text class="fig-note" x="85" y="166" text-anchor="middle">3î</text>
  <text class="fig-note" x="136" y="94">4ĵ</text>
  <text class="fig-text" x="76" y="82" text-anchor="end">r</text>
  <text class="fig-note" x="34" y="166" text-anchor="middle">O</text>
  <text class="fig-text" x="168" y="44">r = 3î + 4ĵ</text>
  <text class="fig-note" x="168" y="74">|r| = sqrt(9 + 16)</text>
  <text class="fig-note" x="194" y="94">= sqrt(25)</text>
  <rect class="school-box" x="162" y="104" width="64" height="24" rx="4"/>
  <text class="fig-text" x="168" y="120">|r| = 5</text>
</svg>
```

```html figure=three
<svg viewBox="0 0 300 150" role="img" aria-label="The vector (3, 4) measured three ways on the same grid. L1: the route along the grid, 3 across and 4 up, length 7. L2: the straight line from the origin, length 5. L-infinity: the longer of the two legs, 4.">
  <style>.three-grid { fill: none; stroke: var(--line); } .three-ref { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; } .three-hi { fill: none; stroke: var(--accent); stroke-width: 1.5; } .three-ahead { fill: var(--accent); } .three-pt { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="three-head" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="three-ahead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="three-grid" d="M22 112 V40 M40 112 V40 M58 112 V40 M76 112 V40 M94 112 V40 M22 112 H94 M22 94 H94 M22 76 H94 M22 58 H94 M22 40 H94"/>
  <path class="three-hi" d="M22 112 H76 V40"/>
  <path class="three-ref" d="M22 112 L76 40"/>
  <text class="fig-text" x="49" y="125" text-anchor="middle">3</text>
  <text class="fig-text" x="82" y="80">4</text>
  <circle class="three-pt" cx="76" cy="40" r="3"/>
  <text class="fig-text" x="58" y="20" text-anchor="middle">L1 = 7</text>
  <text class="fig-note" x="58" y="142" text-anchor="middle">3 + 4</text>
  <path class="three-grid" d="M122 112 V40 M140 112 V40 M158 112 V40 M176 112 V40 M194 112 V40 M122 112 H194 M122 94 H194 M122 76 H194 M122 58 H194 M122 40 H194"/>
  <path class="three-ref" d="M122 112 H176 V40"/>
  <path class="three-hi" d="M122 112 L173.6 43.2" marker-end="url(#three-head)"/>
  <text class="fig-text" x="141" y="70" text-anchor="end">5</text>
  <circle class="three-pt" cx="176" cy="40" r="3"/>
  <text class="fig-text" x="158" y="20" text-anchor="middle">L2 = 5</text>
  <text class="fig-note" x="158" y="142" text-anchor="middle">sqrt(9 + 16)</text>
  <path class="three-grid" d="M222 112 V40 M240 112 V40 M258 112 V40 M276 112 V40 M294 112 V40 M222 112 H294 M222 94 H294 M222 76 H294 M222 58 H294 M222 40 H294"/>
  <path class="three-ref" d="M222 112 H276 M222 112 L276 40"/>
  <path class="three-hi" d="M276 112 V40"/>
  <text class="fig-note" x="249" y="125" text-anchor="middle">3</text>
  <text class="fig-text" x="282" y="80">4</text>
  <circle class="three-pt" cx="276" cy="40" r="3"/>
  <text class="fig-text" x="258" y="20" text-anchor="middle">L-inf = 4</text>
  <text class="fig-note" x="258" y="142" text-anchor="middle">max(3, 4)</text>
</svg>
```

```html figure=balls
<svg viewBox="0 0 300 142" role="img" aria-label="The vectors of length 1 under three norms, each on its own axes with the same scale. Under L1 they form a diamond with corners at 1 on each axis. Under L2 they form a circle of radius 1. Under L-infinity they form a square whose sides cross the axes at 1.">
  <style>.balls-hi { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M6 68 H94 M50 112 V24"/>
  <path class="fig-line" d="M84 68 v4 M50 34 h-4"/>
  <text class="fig-note" x="87" y="82" text-anchor="middle">1</text>
  <path class="balls-hi" d="M84 68 L50 34 L16 68 L50 102 Z"/>
  <text class="fig-text" x="50" y="16" text-anchor="middle">L1</text>
  <text class="fig-note" x="50" y="132" text-anchor="middle">|x<tspan dy="3">1</tspan><tspan dy="-3"></tspan>|+|x<tspan dy="3">2</tspan><tspan dy="-3"></tspan>| = 1</text>
  <path class="fig-line" d="M106 68 H194 M150 112 V24"/>
  <path class="fig-line" d="M184 68 v4 M150 34 h-4"/>
  <text class="fig-note" x="187" y="82" text-anchor="middle">1</text>
  <circle class="balls-hi" cx="150" cy="68" r="34"/>
  <text class="fig-text" x="150" y="16" text-anchor="middle">L2</text>
  <text class="fig-note" x="150" y="132" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan>² + x<tspan dy="3">2</tspan><tspan dy="-3"></tspan>² = 1</text>
  <path class="fig-line" d="M206 68 H294 M250 112 V24"/>
  <path class="fig-line" d="M284 68 v4 M250 34 h-4"/>
  <text class="fig-note" x="287" y="82" text-anchor="middle">1</text>
  <rect class="balls-hi" x="216" y="34" width="68" height="68"/>
  <text class="fig-text" x="250" y="16" text-anchor="middle">L-inf</text>
  <text class="fig-note" x="250" y="132" text-anchor="middle">largest = 1</text>
</svg>
```

```html figure=map
<svg viewBox="0 0 300 186" role="img" aria-label="The L2 norm as a function. On the left, four vectors: (3, 4), (minus 3, minus 4), (1, 2) and (0, 0). On the right, a number line of real numbers. Arrows take (3, 4) and (minus 3, minus 4) both to 5, (1, 2) to the square root of 5, and (0, 0) to 0.">
  <style>.map-hi { fill: none; stroke: var(--accent); stroke-width: 1.5; } .map-ahead { fill: var(--accent); }</style>
  <defs><marker id="map-head" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <defs><marker id="map-hi-head" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="map-ahead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="12" y="20">vectors in V</text>
  <text class="fig-note" x="288" y="20" text-anchor="end">real numbers</text>
  <path class="fig-line" d="M236 31 V182"/>
  <path class="fig-line" d="M232 174 h8"/>
  <path class="fig-line" d="M232 152 h8"/>
  <path class="fig-line" d="M232 130 h8"/>
  <path class="fig-line" d="M232 108 h8"/>
  <path class="fig-line" d="M232 86 h8"/>
  <path class="fig-line" d="M232 64 h8"/>
  <path class="fig-line" d="M232 42 h8"/>
  <text class="fig-note" x="12" y="60">(3, 4)</text>
  <path class="fig-line" d="M76 56 L228 64" marker-end="url(#map-head)"/>
  <text class="fig-note" x="12" y="92">(−3, −4)</text>
  <path class="fig-line" d="M76 88 L228 64" marker-end="url(#map-head)"/>
  <text class="fig-text" x="12" y="126">(1, 2)</text>
  <path class="map-hi" d="M76 122 L228 124.8" marker-end="url(#map-hi-head)"/>
  <text class="fig-note" x="12" y="172">(0, 0)</text>
  <path class="fig-line" d="M76 168 L228 174" marker-end="url(#map-head)"/>
  <text class="fig-note" x="246" y="68">5</text>
  <text class="fig-text" x="246" y="128.8">sqrt 5</text>
  <text class="fig-note" x="246" y="178">0</text>
  <text class="fig-note" x="150" y="44" text-anchor="middle">L2 norm</text>
</svg>
```

```html figure=homog
<svg viewBox="0 0 300 154" role="img" aria-label="Three arrows drawn to the same scale. The vector x equals (3, 4) has length 5. The vector 2x equals (6, 8) is twice as long, length 10. The vector minus x equals (minus 3, minus 4) points the other way and has length 5, the size of minus 1 times 5.">
  <style>.homog-hi { fill: none; stroke: var(--accent); stroke-width: 1.5; } .homog-ahead { fill: var(--accent); } .homog-o { fill: var(--muted); }</style>
  <defs><marker id="homog-head" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <defs><marker id="homog-hi-head" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="homog-ahead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <circle class="homog-o" cx="30" cy="106" r="2.5"/>
  <path class="fig-line" d="M30 106 L62.4 62.8" marker-end="url(#homog-head)"/>
  <text class="fig-text" x="50" y="128" text-anchor="middle">x</text>
  <text class="fig-note" x="50" y="146" text-anchor="middle">‖x‖ = 5</text>
  <circle class="homog-o" cx="116" cy="106" r="2.5"/>
  <path class="homog-hi" d="M116 106 L181.4 18.8" marker-end="url(#homog-hi-head)"/>
  <text class="fig-text" x="150" y="128" text-anchor="middle">2x</text>
  <text class="fig-note" x="150" y="146" text-anchor="middle">2 · 5 = 10</text>
  <circle class="homog-o" cx="250" cy="62" r="2.5"/>
  <path class="fig-line" d="M250 62 L217.6 105.2" marker-end="url(#homog-head)"/>
  <text class="fig-text" x="250" y="128" text-anchor="middle">−x</text>
  <text class="fig-note" x="250" y="146" text-anchor="middle">|−1| · 5 = 5</text>
</svg>
```

```html figure=tri
<svg viewBox="0 0 300 152" role="img" aria-label="The vector x equals (4, 1), then y equals (1, 3) drawn from its tip, and x plus y equals (5, 4) drawn straight from the start. The two legs have lengths about 4.1 and 3.2, which add to about 7.3. The straight side x plus y has length 6.4, which is less.">
  <style>.tri-x { fill: none; stroke: var(--muted); stroke-width: 1.5; } .tri-hi { fill: none; stroke: var(--accent); stroke-width: 1.5; } .tri-ahead { fill: var(--accent); } .tri-box { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="tri-head" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <defs><marker id="tri-hi-head" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="tri-ahead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="tri-x" d="M20 140 L130.5 112.4" marker-end="url(#tri-head)"/>
  <path class="tri-x" d="M132 112 L159.5 29.4" marker-end="url(#tri-head)"/>
  <path class="tri-hi" d="M20 140 L158.8 28.9" marker-end="url(#tri-hi-head)"/>
  <text class="fig-text" x="80" y="144">x</text>
  <text class="fig-text" x="158" y="76">y</text>
  <text class="fig-text" x="80" y="78" text-anchor="end">x + y</text>
  <text class="fig-note" x="196" y="40">‖x‖ = 4.1</text>
  <text class="fig-note" x="196" y="58">‖y‖ = 3.2</text>
  <path class="fig-line" d="M196 66 H288"/>
  <text class="fig-note" x="196" y="82">sum = 7.3</text>
  <rect class="tri-box" x="190" y="98" width="100" height="24" rx="4"/>
  <text class="fig-text" x="196" y="114">‖x + y‖ = 6.4</text>
  <text class="fig-note" x="196" y="140">6.4 is less</text>
</svg>
```

```html figure=unit
<svg viewBox="0 0 300 232" role="img" aria-label="Two panels. Left: the vector (3, 4) and the circle of L2 length 1; dividing by 5 gives (0.6, 0.8), an arrow in the same direction that ends on the circle. Right: the same vector and the diamond of L1 length 1; dividing by 7 gives (3/7, 4/7), which ends on the diamond.">
  <style>.unit-shape { fill: var(--surface); stroke: var(--muted); } .unit-long { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .unit-hi { fill: none; stroke: var(--accent); stroke-width: 2; } .unit-ahead { fill: var(--accent); }</style>
  <defs><marker id="unit-head" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <defs><marker id="unit-hi-head" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="unit-ahead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M8 150 H148 M44 190 V16"/>
  <circle class="unit-shape" cx="44" cy="150" r="32"/>
  <path class="unit-long" d="M44 150 L139.1 23.2" marker-end="url(#unit-head)"/>
  <path class="unit-hi" d="M44 150 L62.6 125.2" marker-end="url(#unit-hi-head)"/>
  <text class="fig-note" x="134" y="26" text-anchor="end">(3, 4)</text>
  <text class="fig-text" x="74" y="206" text-anchor="middle">L2: x / 5</text>
  <text class="fig-note" x="74" y="224" text-anchor="middle">(0.6, 0.8)</text>
  <path class="fig-line" d="M158 150 H298 M194 190 V16"/>
  <path class="unit-shape" d="M226 150 L194 118 L162 150 L194 182 Z"/>
  <path class="unit-long" d="M194 150 L289.1 23.2" marker-end="url(#unit-head)"/>
  <path class="unit-hi" d="M194 150 L207.1 132.5" marker-end="url(#unit-hi-head)"/>
  <text class="fig-note" x="284" y="26" text-anchor="end">(3, 4)</text>
  <text class="fig-text" x="224" y="206" text-anchor="middle">L1: x / 7</text>
  <text class="fig-note" x="224" y="224" text-anchor="middle">(3/7, 4/7)</text>
</svg>
```
