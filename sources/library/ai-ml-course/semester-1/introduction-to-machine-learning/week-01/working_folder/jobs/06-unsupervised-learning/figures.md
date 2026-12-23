## Figures

```html figure=rows
<svg viewBox="0 0 300 172" role="img" aria-label="Fourteen dots on a plot of money spent a month against visits a month, with no labels. Five sit low on the left, five low on the right, and four high in the middle.">
  <style>.rows-dot { fill: var(--muted); }</style>
  <path class="fig-line" d="M28 12 V150 H292"/>
  <text class="fig-note" x="34" y="14">spent a month</text>
  <text class="fig-note" x="292" y="166" text-anchor="end">visits a month</text>
  <g class="rows-dot" data-count="14">
    <circle cx="62" cy="108" r="4" data-item=""/>
    <circle cx="76" cy="116" r="4" data-item=""/>
    <circle cx="70" cy="94" r="4" data-item=""/>
    <circle cx="88" cy="102" r="4" data-item=""/>
    <circle cx="90" cy="116" r="4" data-item=""/>
    <circle cx="232" cy="96" r="4" data-item=""/>
    <circle cx="248" cy="108" r="4" data-item=""/>
    <circle cx="258" cy="92" r="4" data-item=""/>
    <circle cx="244" cy="86" r="4" data-item=""/>
    <circle cx="260" cy="108" r="4" data-item=""/>
    <circle cx="150" cy="42" r="4" data-item=""/>
    <circle cx="168" cy="32" r="4" data-item=""/>
    <circle cx="164" cy="52" r="4" data-item=""/>
    <circle cx="180" cy="44" r="4" data-item=""/>
  </g>
</svg>
```

```html figure=known
<svg viewBox="0 0 300 150" role="img" aria-label="Two panels with rows in the same places. Classification: the rows are triangles and squares, marked with the classes spam and not spam, which were named first. Clustering: the rows are plain dots, and two dashed outlines show groups found after learning, each with a question mark for a name.">
  <style>.known-mark { fill: var(--muted); }</style>
  <text class="fig-text" x="8" y="16">classification</text>
  <path class="known-mark" d="M36 55 L41.5 64.5 L30.5 64.5 Z"/>
  <path class="known-mark" d="M54 53 L59.5 62.5 L48.5 62.5 Z"/>
  <path class="known-mark" d="M44 69 L49.5 78.5 L38.5 78.5 Z"/>
  <rect class="known-mark" x="93.5" y="93.5" width="9" height="9"/>
  <rect class="known-mark" x="111.5" y="95.5" width="9" height="9"/>
  <rect class="known-mark" x="101.5" y="109.5" width="9" height="9"/>
  <text class="fig-note" x="66" y="70">spam</text>
  <text class="fig-note" x="86" y="108" text-anchor="end">not spam</text>
  <text class="fig-note" x="8" y="142">classes named first</text>
  <text class="fig-text" x="156" y="16">clustering</text>
  <circle class="known-mark" cx="184" cy="60" r="4"/>
  <circle class="known-mark" cx="202" cy="58" r="4"/>
  <circle class="known-mark" cx="192" cy="74" r="4"/>
  <circle class="known-mark" cx="246" cy="98" r="4"/>
  <circle class="known-mark" cx="264" cy="100" r="4"/>
  <circle class="known-mark" cx="254" cy="114" r="4"/>
  <ellipse class="fig-line fig-focus" stroke-dasharray="3 3" cx="193" cy="66" rx="20" ry="18"/>
  <ellipse class="fig-line fig-focus" stroke-dasharray="3 3" cx="255" cy="106" rx="20" ry="18"/>
  <text class="fig-text" x="220" y="70">?</text>
  <text class="fig-text" x="228" y="108" text-anchor="end">?</text>
  <text class="fig-note" x="156" y="142">groups found after</text>
</svg>
```

```html figure=distance
<svg viewBox="0 0 300 194" role="img" aria-label="Customer A at 4 visits and 3 thousand spent, customer B at 8 visits and 6 thousand spent. A dashed right angle between them has sides 4 and 3, and the straight line from A to B, the distance, is 5.">
  <style>.distance-point { fill: var(--fg); }</style>
  <path class="fig-line" d="M36 20 V172 H288"/>
  <text class="fig-note" x="42" y="16">spent a month, thousands</text>
  <text class="fig-note" x="288" y="188" text-anchor="end">visits a month</text>
  <path class="fig-line" d="M124 106 H212 V40" stroke-dasharray="3 3"/>
  <path class="fig-line fig-focus" d="M124 106 L212 40"/>
  <circle class="distance-point" cx="124" cy="106" r="4"/>
  <circle class="distance-point" cx="212" cy="40" r="4"/>
  <text class="fig-text" x="116" y="110" text-anchor="end">A (4, 3)</text>
  <text class="fig-text" x="220" y="44">B (8, 6)</text>
  <text class="fig-note" x="168" y="122" text-anchor="middle">4</text>
  <text class="fig-note" x="220" y="77">3</text>
  <text class="fig-text" x="160" y="67" text-anchor="end">5</text>
</svg>
```

```html figure=units
<svg viewBox="0 0 300 154" role="img" aria-label="Two bars, each drawn full width to show shares of the squared distance between A and B. With spending in thousands, visits give 16 and spending 9 of the 25. With spending in rupees, spending gives 9,000,000 and the visits part, 16, is too thin to see.">
  <style>.units-visits { fill: var(--muted); }</style>
  <text class="fig-text" x="8" y="14">spending in thousands</text>
  <text class="fig-note" x="292" y="14" text-anchor="end">distance 5</text>
  <rect class="units-visits" x="8" y="22" width="181.76" height="16"/>
  <rect class="fig-line fig-focus" x="189.76" y="22" width="102.24" height="16"/>
  <text class="fig-note" x="98.88" y="54" text-anchor="middle">visits 16</text>
  <text class="fig-text" x="240.88" y="54" text-anchor="middle">spending 9</text>
  <text class="fig-text" x="8" y="88">spending in rupees</text>
  <text class="fig-note" x="292" y="88" text-anchor="end">distance 3,000.003</text>
  <rect class="fig-line fig-focus" x="8" y="96" width="284" height="16"/>
  <text class="fig-text" x="150" y="128" text-anchor="middle">spending 9,000,000</text>
  <text class="fig-note" x="8" y="146">visits 16, too thin to see</text>
</svg>
```

```html figure=aim
<svg viewBox="0 0 300 172" role="img" aria-label="The same fourteen dots, each cloud outlined as one of three clusters. A short line with end ticks between two dots of one cluster is marked inside: small. A long line with end ticks from the top cluster to the right one is marked between: large.">
  <style>.aim-dot { fill: var(--muted); }</style>
  <path class="fig-line" d="M28 12 V150 H292"/>
  <text class="fig-note" x="34" y="14">spent a month</text>
  <text class="fig-note" x="292" y="166" text-anchor="end">visits a month</text>
  <ellipse class="fig-line" cx="76" cy="105" rx="24" ry="21"/>
  <ellipse class="fig-line" cx="246" cy="97" rx="24" ry="21"/>
  <ellipse class="fig-line" cx="165" cy="42" rx="25" ry="20"/>
  <path class="fig-line fig-focus" d="M74.04 98.44 L85.96 111.56 M70.34 101.8 L77.74 95.08 M82.26 114.92 L89.66 108.2"/>
  <path class="fig-line fig-focus" d="M185.85 47.84 L238.15 82.16 M183.11 52.02 L188.6 43.66 M235.4 86.34 L240.89 77.98"/>
  <g class="aim-dot" data-count="14">
    <circle cx="62" cy="108" r="4" data-item=""/>
    <circle cx="76" cy="116" r="4" data-item=""/>
    <circle cx="70" cy="94" r="4" data-item=""/>
    <circle cx="88" cy="102" r="4" data-item=""/>
    <circle cx="90" cy="116" r="4" data-item=""/>
    <circle cx="232" cy="96" r="4" data-item=""/>
    <circle cx="248" cy="108" r="4" data-item=""/>
    <circle cx="258" cy="92" r="4" data-item=""/>
    <circle cx="244" cy="86" r="4" data-item=""/>
    <circle cx="260" cy="108" r="4" data-item=""/>
    <circle cx="150" cy="42" r="4" data-item=""/>
    <circle cx="168" cy="32" r="4" data-item=""/>
    <circle cx="164" cy="52" r="4" data-item=""/>
    <circle cx="180" cy="44" r="4" data-item=""/>
  </g>
  <text class="fig-text" x="76" y="139" text-anchor="middle">inside: small</text>
  <text class="fig-text" x="204" y="86" text-anchor="end">between: large</text>
</svg>
```

```html figure=read
<svg viewBox="0 0 300 202" role="img" aria-label="Three boxes, cluster 1, 2 and 3, each with an arrow down to the name a doctor gives it: benign, malignant, benign. Below, two outcomes. No useful difference between the benign clusters: merge, the two benign boxes joined by a line into one group beside malignant. A useful difference: keep all three, benign 1, malignant and benign 2.">
  <style>.fig-text.read-name { fill: var(--accent); }</style>
  <defs><marker id="read-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" x="8" y="8" width="90" height="30" rx="4"/>
  <text class="fig-note" x="53" y="27" text-anchor="middle">cluster 1</text>
  <path class="fig-line" d="M53 38 V52" marker-end="url(#read-arrow)"/>
  <text class="fig-text read-name" x="53" y="66" text-anchor="middle">benign</text>
  <rect class="fig-box" x="105" y="8" width="90" height="30" rx="4"/>
  <text class="fig-note" x="150" y="27" text-anchor="middle">cluster 2</text>
  <path class="fig-line" d="M150 38 V52" marker-end="url(#read-arrow)"/>
  <text class="fig-text read-name" x="150" y="66" text-anchor="middle">malignant</text>
  <rect class="fig-box" x="202" y="8" width="90" height="30" rx="4"/>
  <text class="fig-note" x="247" y="27" text-anchor="middle">cluster 3</text>
  <path class="fig-line" d="M247 38 V52" marker-end="url(#read-arrow)"/>
  <text class="fig-text read-name" x="247" y="66" text-anchor="middle">benign</text>
  <text class="fig-note" x="8" y="96">no useful difference: merge</text>
  <rect class="fig-box" x="8" y="104" width="90" height="24" rx="4"/>
  <text class="fig-note" x="53" y="120" text-anchor="middle">benign</text>
  <rect class="fig-box" x="105" y="104" width="90" height="24" rx="4"/>
  <text class="fig-note" x="150" y="120" text-anchor="middle">malignant</text>
  <rect class="fig-box" x="202" y="104" width="90" height="24" rx="4"/>
  <text class="fig-note" x="247" y="120" text-anchor="middle">benign</text>
  <path class="fig-line fig-focus" d="M53 128 V138 H247 V128"/>
  <text class="fig-note" x="8" y="162">a useful difference: keep all</text>
  <rect class="fig-box" x="8" y="170" width="90" height="24" rx="4"/>
  <text class="fig-note" x="53" y="186" text-anchor="middle">benign 1</text>
  <rect class="fig-box" x="105" y="170" width="90" height="24" rx="4"/>
  <text class="fig-note" x="150" y="186" text-anchor="middle">malignant</text>
  <rect class="fig-box" x="202" y="170" width="90" height="24" rx="4"/>
  <text class="fig-note" x="247" y="186" text-anchor="middle">benign 2</text>
</svg>
```

```html figure=hardsoft
<svg viewBox="0 0 300 248" role="img" aria-label="Hard: two boxes, cricket holding A, B and C, politics holding D and E; A is ringed. Soft: one bar per person split into a cricket share and a politics share: A 0.50 and 0.50, B 0.80 and 0.20, C 0.95 and 0.05, D 0.10 and 0.90, E 0.05 and 0.95. A's bar is outlined.">
  <style>.hardsoft-on { fill: var(--muted); } .hardsoft-off { fill: var(--bg); stroke: var(--muted); } .hardsoft-a { fill: var(--accent); } .fig-text.hardsoft-a { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="14">hard</text>
  <text class="fig-note" x="292" y="14" text-anchor="end">each person on one side</text>
  <rect class="fig-box" x="8" y="24" width="136" height="36" rx="4"/>
  <rect class="fig-box" x="156" y="24" width="136" height="36" rx="4"/>
  <circle class="fig-line fig-focus" cx="40" cy="42" r="8"/>
  <circle class="hardsoft-a" cx="40" cy="42" r="4"/>
  <text class="fig-text hardsoft-a" x="52" y="46">A</text>
  <circle class="hardsoft-on" cx="76" cy="42" r="4"/>
  <text class="fig-text" x="84" y="46">B</text>
  <circle class="hardsoft-on" cx="112" cy="42" r="4"/>
  <text class="fig-text" x="120" y="46">C</text>
  <circle class="hardsoft-on" cx="196" cy="42" r="4"/>
  <text class="fig-text" x="204" y="46">D</text>
  <circle class="hardsoft-on" cx="244" cy="42" r="4"/>
  <text class="fig-text" x="252" y="46">E</text>
  <text class="fig-note" x="76" y="76" text-anchor="middle">cricket</text>
  <text class="fig-note" x="224" y="76" text-anchor="middle">politics</text>
  <text class="fig-text" x="8" y="104">soft</text>
  <text class="fig-note" x="292" y="104" text-anchor="end">a share in each, adding to 1</text>
  <text class="fig-note" x="200" y="120" text-anchor="middle">cricket</text>
  <text class="fig-note" x="258" y="120" text-anchor="middle">politics</text>
  <text class="fig-text hardsoft-a" x="8" y="139">A</text>
  <rect class="hardsoft-on" x="24" y="128" width="75" height="14" data-value="0.5" data-dim="w"/>
  <rect class="hardsoft-off" x="99" y="128" width="75" height="14" data-value="0.5" data-dim="w"/>
  <text class="fig-note" x="200" y="139" text-anchor="middle">0.50</text>
  <text class="fig-note" x="258" y="139" text-anchor="middle">0.50</text>
  <text class="fig-text" x="8" y="163">B</text>
  <rect class="hardsoft-on" x="24" y="152" width="120" height="14" data-value="0.8" data-dim="w"/>
  <rect class="hardsoft-off" x="144" y="152" width="30" height="14" data-value="0.2" data-dim="w"/>
  <text class="fig-note" x="200" y="163" text-anchor="middle">0.80</text>
  <text class="fig-note" x="258" y="163" text-anchor="middle">0.20</text>
  <text class="fig-text" x="8" y="187">C</text>
  <rect class="hardsoft-on" x="24" y="176" width="142.5" height="14" data-value="0.95" data-dim="w"/>
  <rect class="hardsoft-off" x="166.5" y="176" width="7.5" height="14" data-value="0.05" data-dim="w"/>
  <text class="fig-note" x="200" y="187" text-anchor="middle">0.95</text>
  <text class="fig-note" x="258" y="187" text-anchor="middle">0.05</text>
  <text class="fig-text" x="8" y="211">D</text>
  <rect class="hardsoft-on" x="24" y="200" width="15" height="14" data-value="0.1" data-dim="w"/>
  <rect class="hardsoft-off" x="39" y="200" width="135" height="14" data-value="0.9" data-dim="w"/>
  <text class="fig-note" x="200" y="211" text-anchor="middle">0.10</text>
  <text class="fig-note" x="258" y="211" text-anchor="middle">0.90</text>
  <text class="fig-text" x="8" y="235">E</text>
  <rect class="hardsoft-on" x="24" y="224" width="7.5" height="14" data-value="0.05" data-dim="w"/>
  <rect class="hardsoft-off" x="31.5" y="224" width="142.5" height="14" data-value="0.95" data-dim="w"/>
  <text class="fig-note" x="200" y="235" text-anchor="middle">0.05</text>
  <text class="fig-note" x="258" y="235" text-anchor="middle">0.95</text>
  <rect class="fig-line fig-focus" x="21" y="125" width="156" height="20" rx="4"/>
</svg>
```

```html figure=rules
<svg viewBox="0 0 300 196" role="img" aria-label="Two strips, each placing the five people by their share in cricket, from 0 to 1: E 0.05, D 0.10, A 0.50, B 0.80, C 0.95. Largest share: a cut at 0.5, politics to the left and cricket to the right; A sits on the cut, a tie. Cut-off 0.7: cuts at 0.3 and 0.7; below 0.3 politics, above 0.7 cricket; A, in between, is undecided.">
  <style>.rules-dot { fill: var(--muted); } .rules-a { fill: var(--accent); } .fig-text.rules-a { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="14">largest share</text>
  <path class="fig-line" d="M24 48 H276"/>
  <path class="fig-line" d="M150 26 V58" stroke-dasharray="3 3"/>
  <text class="fig-note" x="150" y="20" text-anchor="middle">0.5</text>
  <circle class="rules-dot" cx="36.6" cy="48" r="4"/>
  <text class="fig-text" x="36.6" y="40" text-anchor="middle">E</text>
  <circle class="rules-dot" cx="49.2" cy="48" r="4"/>
  <text class="fig-text" x="49.2" y="40" text-anchor="middle">D</text>
  <circle class="rules-a" cx="150" cy="48" r="4"/>
  <text class="fig-text rules-a" x="157" y="40">A</text>
  <circle class="rules-dot" cx="225.6" cy="48" r="4"/>
  <text class="fig-text" x="225.6" y="40" text-anchor="middle">B</text>
  <circle class="rules-dot" cx="263.4" cy="48" r="4"/>
  <text class="fig-text" x="263.4" y="40" text-anchor="middle">C</text>
  <text class="fig-note" x="87" y="68" text-anchor="middle">politics</text>
  <text class="fig-note" x="213" y="68" text-anchor="middle">cricket</text>
  <text class="fig-text rules-a" x="150" y="82" text-anchor="middle">A: a tie</text>
  <text class="fig-text" x="8" y="104">cut-off 0.7</text>
  <path class="fig-line" d="M24 138 H276"/>
  <path class="fig-line" d="M99.6 116 V148" stroke-dasharray="3 3"/>
  <text class="fig-note" x="99.6" y="110" text-anchor="middle">0.3</text>
  <path class="fig-line" d="M200.4 116 V148" stroke-dasharray="3 3"/>
  <text class="fig-note" x="200.4" y="110" text-anchor="middle">0.7</text>
  <circle class="rules-dot" cx="36.6" cy="138" r="4"/>
  <text class="fig-text" x="36.6" y="130" text-anchor="middle">E</text>
  <circle class="rules-dot" cx="49.2" cy="138" r="4"/>
  <text class="fig-text" x="49.2" y="130" text-anchor="middle">D</text>
  <circle class="rules-a" cx="150" cy="138" r="4"/>
  <text class="fig-text rules-a" x="157" y="130">A</text>
  <circle class="rules-dot" cx="225.6" cy="138" r="4"/>
  <text class="fig-text" x="225.6" y="130" text-anchor="middle">B</text>
  <circle class="rules-dot" cx="263.4" cy="138" r="4"/>
  <text class="fig-text" x="263.4" y="130" text-anchor="middle">C</text>
  <text class="fig-note" x="61.8" y="158" text-anchor="middle">politics</text>
  <text class="fig-note" x="238.2" y="158" text-anchor="middle">cricket</text>
  <text class="fig-text rules-a" x="150" y="172" text-anchor="middle">A: undecided</text>
  <text class="fig-note" x="24" y="188" text-anchor="middle">0</text>
  <text class="fig-note" x="276" y="188" text-anchor="middle">1</text>
  <text class="fig-note" x="150" y="188" text-anchor="middle">share in cricket</text>
</svg>
```

```html figure=groups
<svg viewBox="0 0 300 212" role="img" aria-label="Twelve dots on a line, placed by money spent a month, shown three times. First split into two groups, low and big spenders; then into three, low, medium and big; then into four, low, medium, big and top.">
  <style>.groups-dot { fill: var(--muted); }</style>
  <text class="fig-text" x="8" y="34">2 groups</text>
  <g class="groups-dot" data-count="12">
    <circle cx="72" cy="30" r="4" data-item=""/>
    <circle cx="82.89" cy="30" r="4" data-item=""/>
    <circle cx="93.78" cy="30" r="4" data-item=""/>
    <circle cx="104.67" cy="30" r="4" data-item=""/>
    <circle cx="144.61" cy="30" r="4" data-item=""/>
    <circle cx="155.5" cy="30" r="4" data-item=""/>
    <circle cx="166.39" cy="30" r="4" data-item=""/>
    <circle cx="215.39" cy="30" r="4" data-item=""/>
    <circle cx="226.29" cy="30" r="4" data-item=""/>
    <circle cx="237.18" cy="30" r="4" data-item=""/>
    <circle cx="277.11" cy="30" r="4" data-item=""/>
    <circle cx="288" cy="30" r="4" data-item=""/>
  </g>
  <path class="fig-line" d="M66 40 V46 H172.39 V40 M209.39 40 V46 H294 V40"/>
  <text class="fig-note" x="119.19" y="60" text-anchor="middle">low</text>
  <text class="fig-note" x="251.7" y="60" text-anchor="middle">big</text>
  <text class="fig-text" x="8" y="89">3 groups</text>
  <g class="groups-dot" data-count="12">
    <circle cx="72" cy="85" r="4" data-item=""/>
    <circle cx="82.89" cy="85" r="4" data-item=""/>
    <circle cx="93.78" cy="85" r="4" data-item=""/>
    <circle cx="104.67" cy="85" r="4" data-item=""/>
    <circle cx="144.61" cy="85" r="4" data-item=""/>
    <circle cx="155.5" cy="85" r="4" data-item=""/>
    <circle cx="166.39" cy="85" r="4" data-item=""/>
    <circle cx="215.39" cy="85" r="4" data-item=""/>
    <circle cx="226.29" cy="85" r="4" data-item=""/>
    <circle cx="237.18" cy="85" r="4" data-item=""/>
    <circle cx="277.11" cy="85" r="4" data-item=""/>
    <circle cx="288" cy="85" r="4" data-item=""/>
  </g>
  <path class="fig-line" d="M66 95 V101 H110.67 V95 M138.61 95 V101 H172.39 V95 M209.39 95 V101 H294 V95"/>
  <text class="fig-note" x="88.34" y="115" text-anchor="middle">low</text>
  <text class="fig-note" x="155.5" y="115" text-anchor="middle">medium</text>
  <text class="fig-note" x="251.7" y="115" text-anchor="middle">big</text>
  <text class="fig-text" x="8" y="144">4 groups</text>
  <g class="groups-dot" data-count="12">
    <circle cx="72" cy="140" r="4" data-item=""/>
    <circle cx="82.89" cy="140" r="4" data-item=""/>
    <circle cx="93.78" cy="140" r="4" data-item=""/>
    <circle cx="104.67" cy="140" r="4" data-item=""/>
    <circle cx="144.61" cy="140" r="4" data-item=""/>
    <circle cx="155.5" cy="140" r="4" data-item=""/>
    <circle cx="166.39" cy="140" r="4" data-item=""/>
    <circle cx="215.39" cy="140" r="4" data-item=""/>
    <circle cx="226.29" cy="140" r="4" data-item=""/>
    <circle cx="237.18" cy="140" r="4" data-item=""/>
    <circle cx="277.11" cy="140" r="4" data-item=""/>
    <circle cx="288" cy="140" r="4" data-item=""/>
  </g>
  <path class="fig-line" d="M66 150 V156 H110.67 V150 M138.61 150 V156 H172.39 V150 M209.39 150 V156 H243.18 V150 M271.11 150 V156 H294 V150"/>
  <text class="fig-note" x="88.34" y="170" text-anchor="middle">low</text>
  <text class="fig-note" x="155.5" y="170" text-anchor="middle">medium</text>
  <text class="fig-note" x="226.29" y="170" text-anchor="middle">big</text>
  <text class="fig-note" x="282.55" y="170" text-anchor="middle">top</text>
  <path class="fig-line" d="M72 188 H288"/>
  <text class="fig-note" x="72" y="204">spends less</text>
  <text class="fig-note" x="288" y="204" text-anchor="end">spends more</text>
</svg>
```

```html figure=brain
<svg viewBox="0 0 300 140" role="img" aria-label="A tree. The brain divides into five regions: frontal, parietal, temporal, occipital and cerebellum. Each region divides further into parts; the frontal lobe into five or six. The level of regions is marked 5 regions, the level of parts about 50 parts.">
  <text class="fig-text" x="8" y="86">brain</text>
  <text class="fig-text" x="80" y="14">5 regions</text>
  <text class="fig-text" x="156" y="14">about 50 parts</text>
  <path class="fig-line" d="M46 82 L76 30"/>
  <text class="fig-note" x="80" y="34">frontal</text>
  <path class="fig-line" d="M152 30 L176 20 M152 30 L176 24 M152 30 L176 28 M152 30 L176 32 M152 30 L176 36 M152 30 L176 40"/>
  <path class="fig-line" d="M46 82 L76 54"/>
  <text class="fig-note" x="80" y="58">parietal</text>
  <path class="fig-line" d="M152 54 L176 48 M152 54 L176 54 M152 54 L176 60"/>
  <path class="fig-line" d="M46 82 L76 78"/>
  <text class="fig-note" x="80" y="82">temporal</text>
  <path class="fig-line" d="M152 78 L176 72 M152 78 L176 78 M152 78 L176 84"/>
  <path class="fig-line" d="M46 82 L76 102"/>
  <text class="fig-note" x="80" y="106">occipital</text>
  <path class="fig-line" d="M152 102 L176 96 M152 102 L176 102 M152 102 L176 108"/>
  <path class="fig-line" d="M46 82 L76 126"/>
  <text class="fig-note" x="80" y="130">cerebellum</text>
  <path class="fig-line" d="M152 126 L176 120 M152 126 L176 126 M152 126 L176 132"/>
  <text class="fig-note" x="184" y="34">5 or 6 parts</text>
  <text class="fig-note" x="184" y="82">and so on</text>
</svg>
```

```html figure=sse
<svg viewBox="0 0 300 500" role="img" aria-label="Two plots of the same six customers, at (1, 2), (3, 1), (2, 3), (8, 7), (10, 8) and (9, 9). Tight: the first three around the centroid (2, 2), the last three around (9, 8); dashed lines to the centroids have squared lengths 1, 2, 1 and 2, 1, 1, so the SSE is 8. Mixed: (1, 2), (8, 7) and (9, 9) around (6, 6), and (3, 1), (2, 3) and (10, 8) around (5, 4); the dashed lines are long and the SSE is 128.">
  <style>.sse-dot { fill: var(--muted); } .fig-line.sse-cross { stroke: var(--fg); }</style>
  <text class="fig-text" x="8" y="14">tight: SSE 1+2+1 + 2+1+1 = 8</text>
  <text class="fig-note" x="8" y="30">each number is a squared length</text>
  <path class="fig-line" d="M8 46 V236 H250"/>
  <text class="fig-note" x="8" y="252">visits across, spending up</text>
  <path class="fig-line fig-focus" d="M60 196 L80 196" stroke-dasharray="3 3"/>
  <text class="fig-text" x="70" y="209" text-anchor="middle">1</text>
  <path class="fig-line fig-focus" d="M100 216 L80 196" stroke-dasharray="3 3"/>
  <text class="fig-text" x="84" y="215" text-anchor="end">2</text>
  <path class="fig-line fig-focus" d="M80 176 L80 196" stroke-dasharray="3 3"/>
  <text class="fig-text" x="74" y="190" text-anchor="end">1</text>
  <path class="fig-line fig-focus" d="M200 96 L220 76" stroke-dasharray="3 3"/>
  <text class="fig-text" x="204" y="84" text-anchor="end">2</text>
  <path class="fig-line fig-focus" d="M240 76 L220 76" stroke-dasharray="3 3"/>
  <text class="fig-text" x="230" y="89" text-anchor="middle">1</text>
  <path class="fig-line fig-focus" d="M220 56 L220 76" stroke-dasharray="3 3"/>
  <text class="fig-text" x="214" y="70" text-anchor="end">1</text>
  <circle class="sse-dot" cx="60" cy="196" r="4"/>
  <text class="fig-note" x="52" y="200" text-anchor="end">(1, 2)</text>
  <circle class="sse-dot" cx="100" cy="216" r="4"/>
  <text class="fig-note" x="108" y="220">(3, 1)</text>
  <circle class="sse-dot" cx="80" cy="176" r="4"/>
  <text class="fig-note" x="80" y="166" text-anchor="middle">(2, 3)</text>
  <circle class="sse-dot" cx="200" cy="96" r="4"/>
  <text class="fig-note" x="192" y="100" text-anchor="end">(8, 7)</text>
  <circle class="sse-dot" cx="240" cy="76" r="4"/>
  <text class="fig-note" x="248" y="80">(10, 8)</text>
  <circle class="sse-dot" cx="220" cy="56" r="4"/>
  <text class="fig-note" x="220" y="46" text-anchor="middle">(9, 9)</text>
  <path class="fig-line sse-cross" d="M75 191 L85 201 M75 201 L85 191"/>
  <path class="fig-line sse-cross" d="M215 71 L225 81 M215 81 L225 71"/>
  <text class="fig-note" x="90" y="190">centroid (2, 2)</text>
  <path class="fig-line" d="M218 83 L214 108"/>
  <text class="fig-note" x="212" y="120" text-anchor="end">centroid (9, 8)</text>
  <text class="fig-text" x="8" y="276">mixed: SSE 64 + 64 = 128</text>
  <path class="fig-line" d="M8 300 V490 H250"/>
  <path class="fig-line fig-focus" d="M60 450 L160 370" stroke-dasharray="3 3"/>
  <path class="fig-line fig-focus" d="M200 350 L160 370" stroke-dasharray="3 3"/>
  <path class="fig-line fig-focus" d="M220 310 L160 370" stroke-dasharray="3 3"/>
  <path class="fig-line fig-focus" d="M100 470 L140 410" stroke-dasharray="3 3"/>
  <path class="fig-line fig-focus" d="M80 430 L140 410" stroke-dasharray="3 3"/>
  <path class="fig-line fig-focus" d="M240 330 L140 410" stroke-dasharray="3 3"/>
  <circle class="sse-dot" cx="60" cy="450" r="4"/>
  <circle class="sse-dot" cx="100" cy="470" r="4"/>
  <circle class="sse-dot" cx="80" cy="430" r="4"/>
  <circle class="sse-dot" cx="200" cy="350" r="4"/>
  <circle class="sse-dot" cx="240" cy="330" r="4"/>
  <circle class="sse-dot" cx="220" cy="310" r="4"/>
  <path class="fig-line sse-cross" d="M155 365 L165 375 M155 375 L165 365"/>
  <path class="fig-line sse-cross" d="M135 405 L145 415 M135 415 L145 405"/>
  <text class="fig-note" x="150" y="362" text-anchor="end">(6, 6)</text>
  <text class="fig-note" x="148" y="428">(5, 4)</text>
</svg>
```

```html figure=elbow
<svg viewBox="0 0 300 192" role="img" aria-label="A line chart of the lowest SSE of the six customers against the number of clusters: 135.5 at 1, 8 at 2, 5 at 3, 2 at 4, 1 at 5 and 0 at 6. The line drops steeply to 2 clusters and is almost flat after; the point at 2 is ringed and labelled elbow.">
  <style>.elbow-dot { fill: var(--muted); } .elbow-two { fill: var(--accent); }</style>
  <path class="fig-line" d="M36 8 V152 H284"/>
  <text class="fig-note" x="42" y="14">lowest SSE</text>
  <path class="fig-line fig-focus" d="M52 30.05 L96 144.8 L140 147.5 L184 150.2 L228 151.1 L272 152"/>
  <circle class="elbow-dot" cx="52" cy="30.05" r="4"/>
  <text class="fig-text" x="62" y="46.05">135.5</text>
  <text class="fig-note" x="52" y="168" text-anchor="middle">1</text>
  <circle class="fig-line fig-focus" cx="96" cy="144.8" r="8"/>
  <circle class="elbow-two" cx="96" cy="144.8" r="4"/>
  <text class="fig-text" x="96" y="132.8" text-anchor="middle">8</text>
  <text class="fig-note" x="96" y="168" text-anchor="middle">2</text>
  <circle class="elbow-dot" cx="140" cy="147.5" r="4"/>
  <text class="fig-note" x="140" y="137.5" text-anchor="middle">5</text>
  <text class="fig-note" x="140" y="168" text-anchor="middle">3</text>
  <circle class="elbow-dot" cx="184" cy="150.2" r="4"/>
  <text class="fig-note" x="184" y="140.2" text-anchor="middle">2</text>
  <text class="fig-note" x="184" y="168" text-anchor="middle">4</text>
  <circle class="elbow-dot" cx="228" cy="151.1" r="4"/>
  <text class="fig-note" x="228" y="141.1" text-anchor="middle">1</text>
  <text class="fig-note" x="228" y="168" text-anchor="middle">5</text>
  <circle class="elbow-dot" cx="272" cy="152" r="4"/>
  <text class="fig-note" x="272" y="142" text-anchor="middle">0</text>
  <text class="fig-note" x="272" y="168" text-anchor="middle">6</text>
  <text class="fig-note" x="284" y="184" text-anchor="end">number of clusters, K</text>
  <path class="fig-line" d="M102 138.8 L120 92"/>
  <text class="fig-text" x="124" y="90">elbow</text>
</svg>
```

```html figure=baskets
<svg viewBox="0 0 300 166" role="img" aria-label="A grid of five baskets by five items, milk, eggs, bread, cheese and tea, with a filled cell for each item bought. Basket 1: milk, eggs, bread, cheese. Basket 2: milk, eggs. Basket 3: milk, bread, cheese. Basket 4: milk, eggs, tea. Basket 5: bread, tea. The milk and eggs columns are outlined. Below: milk, then eggs, 3 of 4; eggs, then milk, 3 of 3.">
  <style>.baskets-on { fill: var(--muted); }</style>
  <text class="fig-note" x="8" y="16">basket</text>
  <text class="fig-text" x="83" y="16" text-anchor="middle">milk</text>
  <text class="fig-text" x="129" y="16" text-anchor="middle">eggs</text>
  <text class="fig-note" x="175" y="16" text-anchor="middle">bread</text>
  <text class="fig-note" x="221" y="16" text-anchor="middle">cheese</text>
  <text class="fig-note" x="267" y="16" text-anchor="middle">tea</text>
  <rect class="fig-box" x="60" y="22" width="230" height="100"/>
  <path class="fig-line" d="M60 42 H290 M60 62 H290 M60 82 H290 M60 102 H290 M106 22 V122 M152 22 V122 M198 22 V122 M244 22 V122"/>
  <text class="fig-note" x="30" y="36" text-anchor="middle">1</text>
  <rect class="baskets-on" x="66" y="27" width="34" height="10" rx="2"/>
  <rect class="baskets-on" x="112" y="27" width="34" height="10" rx="2"/>
  <rect class="baskets-on" x="158" y="27" width="34" height="10" rx="2"/>
  <rect class="baskets-on" x="204" y="27" width="34" height="10" rx="2"/>
  <text class="fig-note" x="30" y="56" text-anchor="middle">2</text>
  <rect class="baskets-on" x="66" y="47" width="34" height="10" rx="2"/>
  <rect class="baskets-on" x="112" y="47" width="34" height="10" rx="2"/>
  <text class="fig-note" x="30" y="76" text-anchor="middle">3</text>
  <rect class="baskets-on" x="66" y="67" width="34" height="10" rx="2"/>
  <rect class="baskets-on" x="158" y="67" width="34" height="10" rx="2"/>
  <rect class="baskets-on" x="204" y="67" width="34" height="10" rx="2"/>
  <text class="fig-note" x="30" y="96" text-anchor="middle">4</text>
  <rect class="baskets-on" x="66" y="87" width="34" height="10" rx="2"/>
  <rect class="baskets-on" x="112" y="87" width="34" height="10" rx="2"/>
  <rect class="baskets-on" x="250" y="87" width="34" height="10" rx="2"/>
  <text class="fig-note" x="30" y="116" text-anchor="middle">5</text>
  <rect class="baskets-on" x="158" y="107" width="34" height="10" rx="2"/>
  <rect class="baskets-on" x="250" y="107" width="34" height="10" rx="2"/>
  <rect class="fig-line fig-focus" x="62" y="24" width="88" height="96" rx="2"/>
  <text class="fig-text" x="8" y="142">milk, then eggs: 3 of 4</text>
  <text class="fig-text" x="8" y="158">eggs, then milk: 3 of 3</text>
</svg>
```

```html figure=relate
<svg viewBox="0 0 300 134" role="img" aria-label="Two copies of a small table with customers as rows and items as columns. Clustering: brackets join rows 1 and 2, and rows 3 and 4, as groups of rows. Association: a bracket joins the first two columns, as a rule about columns.">
  <style>.relate-on { fill: var(--muted); }</style>
  <text class="fig-text" x="8" y="14">clustering</text>
  <rect class="fig-box" x="22" y="28" width="104" height="64"/>
  <path class="fig-line" d="M22 44 H126 M22 60 H126 M22 76 H126 M48 28 V92 M74 28 V92 M100 28 V92"/>
  <rect class="relate-on" x="28" y="32" width="14" height="8" rx="1"/>
  <rect class="relate-on" x="54" y="32" width="14" height="8" rx="1"/>
  <rect class="relate-on" x="28" y="48" width="14" height="8" rx="1"/>
  <rect class="relate-on" x="54" y="48" width="14" height="8" rx="1"/>
  <rect class="relate-on" x="106" y="48" width="14" height="8" rx="1"/>
  <rect class="relate-on" x="80" y="64" width="14" height="8" rx="1"/>
  <rect class="relate-on" x="106" y="64" width="14" height="8" rx="1"/>
  <rect class="relate-on" x="54" y="80" width="14" height="8" rx="1"/>
  <rect class="relate-on" x="80" y="80" width="14" height="8" rx="1"/>
  <rect class="relate-on" x="106" y="80" width="14" height="8" rx="1"/>
  <path class="fig-line fig-focus" d="M18 30 H13 V58 H18"/>
  <path class="fig-line fig-focus" d="M18 62 H13 V90 H18"/>
  <text class="fig-note" x="74" y="108" text-anchor="middle">rows: customers</text>
  <text class="fig-note" x="8" y="126">groups of rows</text>
  <text class="fig-text" x="160" y="14">association</text>
  <rect class="fig-box" x="174" y="28" width="104" height="64"/>
  <path class="fig-line" d="M174 44 H278 M174 60 H278 M174 76 H278 M200 28 V92 M226 28 V92 M252 28 V92"/>
  <rect class="relate-on" x="180" y="32" width="14" height="8" rx="1"/>
  <rect class="relate-on" x="206" y="32" width="14" height="8" rx="1"/>
  <rect class="relate-on" x="180" y="48" width="14" height="8" rx="1"/>
  <rect class="relate-on" x="206" y="48" width="14" height="8" rx="1"/>
  <rect class="relate-on" x="258" y="48" width="14" height="8" rx="1"/>
  <rect class="relate-on" x="232" y="64" width="14" height="8" rx="1"/>
  <rect class="relate-on" x="258" y="64" width="14" height="8" rx="1"/>
  <rect class="relate-on" x="206" y="80" width="14" height="8" rx="1"/>
  <rect class="relate-on" x="232" y="80" width="14" height="8" rx="1"/>
  <rect class="relate-on" x="258" y="80" width="14" height="8" rx="1"/>
  <path class="fig-line fig-focus" d="M176 24 V19 H224 V24"/>
  <text class="fig-note" x="226" y="108" text-anchor="middle">columns: items</text>
  <text class="fig-note" x="160" y="126">rules about columns</text>
</svg>
```

