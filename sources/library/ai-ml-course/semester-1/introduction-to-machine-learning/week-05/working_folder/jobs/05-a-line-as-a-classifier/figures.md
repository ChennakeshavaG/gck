## Figures

```html figure=zeroone
<svg viewBox="0 0 300 240" role="img" aria-label="Eight rows: squares at x = 1, 2, 3, 4 with label 0, triangles at 6, 7, 8, 9 with label 1. The least squares line rises through them, from -0.17 at x = 1 to 1.17 at x = 9, and reaches 0.5 at x = 5. Left of 5 a row is called 0, right of 5 it is called 1.">
  <style>.zeroone-pt { fill: var(--muted); } .zeroone-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .zeroone-side { fill: var(--accent); fill-opacity: 0.1; } .zeroone-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .zeroone-strong { fill: none; stroke: var(--fg); stroke-width: 1.5; } .zeroone-wrong { fill: var(--bg); stroke: var(--accent); stroke-width: 2; }</style>
  <rect class="zeroone-side" x="165.0" y="30" width="127.0" height="171"/>
  <path class="fig-line" d="M40 170.0 H292 M40 60.0 H292"/>
  <path class="fig-line" d="M40.5 30 V201 M36 170.0 h4 M36 115.0 h4 M36 60.0 h4"/>
  <path class="zeroone-old" d="M40 115.0 H165.0 V201"/>
  <path class="zeroone-hot" d="M55.0 195.7 L280.0 30.7"/>
  <rect class="zeroone-pt" x="61.0" y="166.0" width="8.0" height="8.0"/>
  <rect class="zeroone-pt" x="86.0" y="166.0" width="8.0" height="8.0"/>
  <rect class="zeroone-pt" x="111.0" y="166.0" width="8.0" height="8.0"/>
  <rect class="zeroone-pt" x="136.0" y="166.0" width="8.0" height="8.0"/>
  <path class="zeroone-pt" d="M190.0 54.8 L195.0 64.0 L185.0 64.0 Z"/>
  <path class="zeroone-pt" d="M215.0 54.8 L220.0 64.0 L210.0 64.0 Z"/>
  <path class="zeroone-pt" d="M240.0 54.8 L245.0 64.0 L235.0 64.0 Z"/>
  <path class="zeroone-pt" d="M265.0 54.8 L270.0 64.0 L260.0 64.0 Z"/>
  <text class="fig-note" x="65.0" y="216.0" text-anchor="middle">1</text>
  <text class="fig-note" x="90.0" y="216.0" text-anchor="middle">2</text>
  <text class="fig-note" x="115.0" y="216.0" text-anchor="middle">3</text>
  <text class="fig-note" x="140.0" y="216.0" text-anchor="middle">4</text>
  <text class="fig-text" x="165.0" y="216.0" text-anchor="middle">5</text>
  <text class="fig-note" x="190.0" y="216.0" text-anchor="middle">6</text>
  <text class="fig-note" x="215.0" y="216.0" text-anchor="middle">7</text>
  <text class="fig-note" x="240.0" y="216.0" text-anchor="middle">8</text>
  <text class="fig-note" x="265.0" y="216.0" text-anchor="middle">9</text>
  <text class="fig-note" x="31.0" y="174.0" text-anchor="end">0</text>
  <text class="fig-note" x="31.0" y="119.0" text-anchor="end">0.5</text>
  <text class="fig-note" x="31.0" y="64.0" text-anchor="end">1</text>
  <text class="fig-text" x="102.5" y="22.0" text-anchor="middle">called 0</text>
  <text class="fig-text" x="227.5" y="22.0" text-anchor="middle">called 1</text>
  <text class="fig-text" x="202.5" y="112.8">fitted line</text>
  <text class="fig-note" x="165.0" y="234.0" text-anchor="middle">x</text>
</svg>
```

```html figure=farpoint
<svg viewBox="0 0 300 200" role="img" aria-label="The same eight rows and a ninth, a triangle with label 1 at x = 30. The old line is steep and reaches 0.5 at x = 5. The new line is flatter and reaches 0.5 at x = 6.16. The triangle at x = 6, outlined, is now left of the cut and is called 0.">
  <style>.farpoint-pt { fill: var(--muted); } .farpoint-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .farpoint-side { fill: var(--accent); fill-opacity: 0.1; } .farpoint-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .farpoint-strong { fill: none; stroke: var(--fg); stroke-width: 1.5; } .farpoint-wrong { fill: var(--bg); stroke: var(--accent); stroke-width: 2; }</style>
  <path class="fig-line" d="M34 150.0 H292 M34 60.0 H292 M34.5 26 V176 M30 150.0 h4 M30 105.0 h4 M30 60.0 h4"/>
  <path class="farpoint-old" d="M34 105.0 H292"/>
  <path class="farpoint-old" d="M39.0 171.0 L115.3 33.0"/>
  <path class="farpoint-hot" d="M34.0 124.0 L291.3 28.3"/>
  <path class="farpoint-old" d="M75.5 105.0 V176"/>
  <path class="farpoint-hot" d="M85.1 105.0 V176"/>
  <rect class="farpoint-pt" x="38.9" y="146.6" width="6.8" height="6.8"/>
  <rect class="farpoint-pt" x="47.2" y="146.6" width="6.8" height="6.8"/>
  <rect class="farpoint-pt" x="55.5" y="146.6" width="6.8" height="6.8"/>
  <rect class="farpoint-pt" x="63.8" y="146.6" width="6.8" height="6.8"/>
  <path class="farpoint-pt" d="M92.1 55.6 L96.3 63.4 L87.9 63.4 Z"/>
  <path class="farpoint-pt" d="M100.4 55.6 L104.6 63.4 L96.2 63.4 Z"/>
  <path class="farpoint-pt" d="M108.7 55.6 L112.9 63.4 L104.5 63.4 Z"/>
  <path class="farpoint-pt" d="M283.0 55.6 L287.2 63.4 L278.8 63.4 Z"/>
  <path class="farpoint-wrong" d="M83.8 55.2 L88.4 63.7 L79.2 63.7 Z"/>
  <text class="fig-note" x="25.0" y="154.0" text-anchor="end">0</text>
  <text class="fig-note" x="25.0" y="109.0" text-anchor="end">0.5</text>
  <text class="fig-note" x="25.0" y="64.0" text-anchor="end">1</text>
  <text class="fig-note" x="121.3" y="37.9">old line</text>
  <text class="fig-text" x="183.4" y="86.4">new line</text>
  <text class="fig-note" x="293.0" y="78.0" text-anchor="end">x = 30</text>
  <text class="fig-note" x="72.5" y="190.0" text-anchor="end">5</text>
  <text class="fig-text" x="88.1" y="190.0">6.16</text>
  <text class="fig-text" x="75.8" y="54.0" text-anchor="end">x = 6</text>
</svg>
```

```html figure=cluster
<svg viewBox="0 0 300 200" role="img" aria-label="Two scatter plots with the boundary of least squares and of logistic regression. Left, 8 squares at the upper left and 8 triangles at the lower right: the two boundaries almost coincide. Right, 4 more triangles far to the lower right: the least squares boundary turns flatter and leaves 2 triangles, outlined, on the wrong side. The logistic boundary has not moved.">
  <style>.cluster-pt { fill: var(--muted); } .cluster-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .cluster-side { fill: var(--accent); fill-opacity: 0.1; } .cluster-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .cluster-strong { fill: none; stroke: var(--fg); stroke-width: 1.5; } .cluster-wrong { fill: var(--bg); stroke: var(--accent); stroke-width: 2; }</style>
  <text class="fig-text" x="8.0" y="18.0">8 and 8 rows</text>
  <rect class="fig-box" x="8.5" y="28.5" width="138" height="138" rx="4"/>
  <path class="cluster-strong" d="M10.1 113.9 L121.4 30.2"/>
  <path class="cluster-hot" d="M10.1 115.0 L120.3 30.2"/>
  <rect class="cluster-pt" x="15.6" y="83.4" width="6.0" height="6.0"/>
  <rect class="cluster-pt" x="20.9" y="62.2" width="6.0" height="6.0"/>
  <rect class="cluster-pt" x="31.5" y="74.9" width="6.0" height="6.0"/>
  <rect class="cluster-pt" x="36.8" y="51.5" width="6.0" height="6.0"/>
  <rect class="cluster-pt" x="47.5" y="63.2" width="6.0" height="6.0"/>
  <rect class="cluster-pt" x="52.8" y="46.2" width="6.0" height="6.0"/>
  <rect class="cluster-pt" x="62.3" y="53.7" width="6.0" height="6.0"/>
  <rect class="cluster-pt" x="71.9" y="42.0" width="6.0" height="6.0"/>
  <path class="cluster-pt" d="M37.7 114.2 L41.5 121.3 L33.9 121.3 Z"/>
  <path class="cluster-pt" d="M50.5 96.2 L54.3 103.2 L46.7 103.2 Z"/>
  <path class="cluster-pt" d="M54.7 111.1 L58.5 118.1 L50.9 118.1 Z"/>
  <path class="cluster-pt" d="M65.3 85.6 L69.1 92.6 L61.5 92.6 Z"/>
  <path class="cluster-pt" d="M69.6 102.6 L73.4 109.6 L65.8 109.6 Z"/>
  <path class="cluster-pt" d="M80.2 73.9 L84.0 80.9 L76.4 80.9 Z"/>
  <path class="cluster-pt" d="M84.4 89.8 L88.2 96.9 L80.6 96.9 Z"/>
  <path class="cluster-pt" d="M95.0 64.3 L98.8 71.4 L91.2 71.4 Z"/>
  <text class="fig-text" x="154.0" y="18.0">4 rows more</text>
  <rect class="fig-box" x="154.5" y="28.5" width="138" height="138" rx="4"/>
  <path class="cluster-strong" d="M156.1 113.9 L267.4 30.2"/>
  <path class="cluster-hot" d="M156.1 102.7 L289.9 55.4"/>
  <rect class="cluster-pt" x="161.6" y="83.4" width="6.0" height="6.0"/>
  <rect class="cluster-pt" x="166.9" y="62.2" width="6.0" height="6.0"/>
  <rect class="cluster-pt" x="177.5" y="74.9" width="6.0" height="6.0"/>
  <rect class="cluster-pt" x="182.8" y="51.5" width="6.0" height="6.0"/>
  <rect class="cluster-pt" x="193.5" y="63.2" width="6.0" height="6.0"/>
  <rect class="cluster-pt" x="198.8" y="46.2" width="6.0" height="6.0"/>
  <rect class="cluster-pt" x="208.3" y="53.7" width="6.0" height="6.0"/>
  <rect class="cluster-pt" x="217.9" y="42.0" width="6.0" height="6.0"/>
  <path class="cluster-pt" d="M183.7 114.2 L187.5 121.3 L179.9 121.3 Z"/>
  <path class="cluster-pt" d="M196.5 96.2 L200.3 103.2 L192.7 103.2 Z"/>
  <path class="cluster-pt" d="M200.7 111.1 L204.5 118.1 L196.9 118.1 Z"/>
  <path class="cluster-pt" d="M211.3 85.6 L215.1 92.6 L207.5 92.6 Z"/>
  <path class="cluster-pt" d="M215.6 102.6 L219.4 109.6 L211.8 109.6 Z"/>
  <path class="cluster-wrong" d="M226.2 73.9 L230.0 80.9 L222.4 80.9 Z"/>
  <path class="cluster-pt" d="M230.4 89.8 L234.2 96.9 L226.6 96.9 Z"/>
  <path class="cluster-wrong" d="M241.0 64.3 L244.8 71.4 L237.2 71.4 Z"/>
  <path class="cluster-pt" d="M266.5 142.9 L270.3 149.9 L262.7 149.9 Z"/>
  <path class="cluster-pt" d="M272.9 134.4 L276.7 141.4 L269.1 141.4 Z"/>
  <path class="cluster-pt" d="M275.0 149.3 L278.8 156.3 L271.2 156.3 Z"/>
  <path class="cluster-pt" d="M281.4 140.8 L285.2 147.8 L277.6 147.8 Z"/>
  <text class="fig-note" x="274.0" y="127.8" text-anchor="middle">new</text>
  <path class="cluster-hot" d="M8 187.5 h20"/>
  <text class="fig-text" x="34.0" y="191.0">least squares</text>
  <path class="cluster-strong" d="M154 187.5 h20"/>
  <text class="fig-note" x="180.0" y="191.0">logistic</text>
</svg>
```

```html figure=sides
<svg viewBox="0 0 300 200" role="img" aria-label="The plane of x1 and x2 with the boundary -6 + x1 + 2 x2 = 0, a line from (0, 3) to (6, 0). The arrow w = (1, 2) starts on the boundary at a right angle and points to the +1 side, which is tinted. The point (4, 3) has f = 4 and lies on the +1 side; (1, 1) has f = -3 and lies on the -1 side.">
  <style>.sides-pt { fill: var(--muted); } .sides-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .sides-side { fill: var(--accent); fill-opacity: 0.1; } .sides-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .sides-strong { fill: none; stroke: var(--fg); stroke-width: 1.5; } .sides-wrong { fill: var(--bg); stroke: var(--accent); stroke-width: 2; }</style>
  <path class="sides-side" d="M34 86 L214 176 H274 V26 H34 Z"/>
  <path class="fig-line" d="M34.5 26 V176.5 H274 M94 176 v4 M154 176 v4 M214 176 v4 M274 176 v4 M34 146 h-4 M34 116 h-4 M34 86 h-4 M34 56 h-4 M34 26 h-4"/>
  <path class="sides-hot" d="M34 86 L214 176"/>
  <defs><marker id="sides-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 Z"/></marker></defs>
  <path class="sides-strong" d="M94 116 L124 56" marker-end="url(#sides-arrow)"/>
  <path class="sides-strong" d="M102.0 120.0 l4.02 -8.05 l-8.05 -4.02"/>
  <path class="sides-pt" d="M154.0 80.8 L159.0 90.0 L149.0 90.0 Z"/>
  <rect class="sides-pt" x="60.0" y="142.0" width="8.0" height="8.0"/>
  <text class="fig-text" x="163.0" y="90.0">(4, 3): f = 4</text>
  <text class="fig-text" x="44.0" y="164.0">(1, 1): f = -3</text>
  <text class="fig-text" x="130.0" y="58.0">w = (1, 2)</text>
  <text class="fig-text" x="172.0" y="150.0">f = 0</text>
  <text class="fig-text" x="211.0" y="38.0">+1 side</text>
  <text class="fig-text" x="44.0" y="123.0">-1 side</text>
  <text class="fig-note" x="34.0" y="192.0" text-anchor="middle">0</text>
  <text class="fig-note" x="94.0" y="192.0" text-anchor="middle">2</text>
  <text class="fig-note" x="154.0" y="192.0" text-anchor="middle">4</text>
  <text class="fig-note" x="214.0" y="192.0" text-anchor="middle">6</text>
  <text class="fig-note" x="274.0" y="192.0" text-anchor="middle">8</text>
  <text class="fig-note" x="25.0" y="150.0" text-anchor="end">1</text>
  <text class="fig-note" x="25.0" y="120.0" text-anchor="end">2</text>
  <text class="fig-note" x="25.0" y="90.0" text-anchor="end">3</text>
  <text class="fig-note" x="25.0" y="60.0" text-anchor="end">4</text>
  <text class="fig-note" x="25.0" y="30.0" text-anchor="end">5</text>
  <text class="fig-note" x="244.0" y="192.0" text-anchor="middle">x1</text>
  <text class="fig-note" x="34.0" y="16.0" text-anchor="middle">x2</text>
</svg>
```

```html figure=means
<svg viewBox="0 0 300 232" role="img" aria-label="Seven points. Positives, triangles, at (-2, -1), (-1, -1), (1, -1), (2, -1), with mean (0, -1). Negatives, squares, at (0, 0), (-2, 4), (2, 4), with mean (0, 2.67). The boundary is the level line halfway between the means, at x2 = 0.83. The square at (0, 0), outlined, lies below it, on the positive side, so it is wrong.">
  <style>.means-pt { fill: var(--muted); } .means-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .means-side { fill: var(--accent); fill-opacity: 0.1; } .means-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .means-strong { fill: none; stroke: var(--fg); stroke-width: 1.5; } .means-wrong { fill: var(--bg); stroke: var(--accent); stroke-width: 2; }</style>
  <rect class="means-side" x="44" y="135.0" width="180" height="73.0"/>
  <path class="fig-line" d="M44.5 24 V208.5 H224 M74 208 v4 M104 208 v4 M134 208 v4 M164 208 v4 M194 208 v4 M44 190 h-4 M44 160 h-4 M44 130 h-4 M44 100 h-4 M44 70 h-4 M44 40 h-4"/>
  <path class="means-old" d="M134 190 V80.0"/>
  <path class="means-hot" d="M44 135.0 H224"/>
  <path class="means-pt" d="M74.0 184.8 L79.0 194.0 L69.0 194.0 Z"/>
  <path class="means-pt" d="M104.0 184.8 L109.0 194.0 L99.0 194.0 Z"/>
  <path class="means-pt" d="M164.0 184.8 L169.0 194.0 L159.0 194.0 Z"/>
  <path class="means-pt" d="M194.0 184.8 L199.0 194.0 L189.0 194.0 Z"/>
  <rect class="means-pt" x="70.0" y="36.0" width="8.0" height="8.0"/>
  <rect class="means-pt" x="190.0" y="36.0" width="8.0" height="8.0"/>
  <rect class="means-wrong" x="129.6" y="155.6" width="8.8" height="8.8"/>
  <path class="means-strong" d="M129 185.0 l10 10 m0 -10 l-10 10"/>
  <path class="means-strong" d="M129 75.0 l10 10 m0 -10 l-10 10"/>
  <text class="fig-text" x="142.0" y="84.0">mean</text>
  <text class="fig-text" x="142.0" y="181.0">mean</text>
  <text class="fig-text" x="230.0" y="132.0">x2 = 0.83</text>
  <text class="fig-text" x="230.0" y="165.0">called</text>
  <text class="fig-text" x="230.0" y="180.0">positive</text>
  <text class="fig-text" x="144.0" y="164.0">(0, 0)</text>
  <text class="fig-note" x="230.0" y="44.0">negative</text>
  <text class="fig-note" x="74.0" y="224.0" text-anchor="middle">-2</text>
  <text class="fig-note" x="104.0" y="224.0" text-anchor="middle">-1</text>
  <text class="fig-note" x="134.0" y="224.0" text-anchor="middle">0</text>
  <text class="fig-note" x="164.0" y="224.0" text-anchor="middle">1</text>
  <text class="fig-note" x="194.0" y="224.0" text-anchor="middle">2</text>
  <text class="fig-note" x="35.0" y="194.0" text-anchor="end">-1</text>
  <text class="fig-note" x="35.0" y="164.0" text-anchor="end">0</text>
  <text class="fig-note" x="35.0" y="134.0" text-anchor="end">1</text>
  <text class="fig-note" x="35.0" y="104.0" text-anchor="end">2</text>
  <text class="fig-note" x="35.0" y="74.0" text-anchor="end">3</text>
  <text class="fig-note" x="35.0" y="44.0" text-anchor="end">4</text>
  <text class="fig-note" x="44.0" y="16.0" text-anchor="middle">x2</text>
  <text class="fig-note" x="232.0" y="224.0">x1</text>
</svg>
```
