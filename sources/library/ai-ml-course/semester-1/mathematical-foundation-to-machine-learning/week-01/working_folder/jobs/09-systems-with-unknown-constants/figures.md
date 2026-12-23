## Figures

```html figure=order
<svg viewBox="0 0 300 172" role="img" aria-label="Two panels. Panel 1: the system x plus y plus z equals 3, 2x plus lambda y plus 3z equals mu, 3x plus 4y plus 5z equals 9, with equation 2 highlighted. Panel 2: the augmented matrix with rows 1, 1, 1 bar 3; 3, 4, 5 bar 9; and 2, lambda, 3 bar mu, the row from equation 2 last and highlighted.">
  <style>.order-new { fill: var(--surface); stroke: var(--accent); } .order-lam { fill: none; stroke: var(--fg); stroke-width: 1.1; }</style>
  <text class="fig-text" x="8.0" y="16">1  the system</text>
  <rect class="order-new" x="40.0" y="43.0" width="200.0" height="16.0" rx="3" pointer-events="none"/>
  <text class="fig-note" x="8.0" y="38">eq 1</text>
  <text class="fig-note"><tspan x="73.4" y="38">x</tspan><tspan x="88.7" y="38">+</tspan><tspan x="117.4" y="38">y</tspan><tspan x="132.7" y="38">+</tspan><tspan x="161.4" y="38">z</tspan><tspan x="178.7" y="38">=</tspan><tspan x="196.0" y="38">3</tspan></text>
  <text class="fig-note" x="8.0" y="54">eq 2</text>
  <path class="order-lam" d="M112.0 46 L116.4 54 M114.1 49.8 L111.8 54"/>
  <text class="fig-text"><tspan x="66.8" y="54">2x</tspan><tspan x="88.7" y="54">+</tspan><tspan x="110.8" y="54"> y</tspan><tspan x="132.7" y="54">+</tspan><tspan x="154.8" y="54">3z</tspan><tspan x="178.7" y="54">=</tspan><tspan x="196.0" y="54">µ</tspan></text>
  <text class="fig-note" x="8.0" y="70">eq 3</text>
  <text class="fig-note"><tspan x="66.8" y="70">3x</tspan><tspan x="88.7" y="70">+</tspan><tspan x="110.8" y="70">4y</tspan><tspan x="132.7" y="70">+</tspan><tspan x="154.8" y="70">5z</tspan><tspan x="178.7" y="70">=</tspan><tspan x="196.0" y="70">9</tspan></text>
  <path class="fig-line" d="M8 86 H292"/>
  <text class="fig-text" x="8.0" y="104">2  [A | b]</text>
  <rect class="order-new" x="23.0" y="147.0" width="138.0" height="15.0" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M24 113 H20 V164 H24 M160 113 H164 V164 H160"/>
  <path class="fig-line" d="M124 115 V162"/>
  <text class="fig-note"><tspan x="36.7" y="126">1</tspan><tspan x="68.7" y="126">1</tspan><tspan x="100.7" y="126">1</tspan><tspan x="140.7" y="126">3</tspan></text>
  <text class="fig-note"><tspan x="36.7" y="142">3</tspan><tspan x="68.7" y="142">4</tspan><tspan x="100.7" y="142">5</tspan><tspan x="140.7" y="142">9</tspan></text>
  <path class="order-lam" d="M69.9 150 L74.3 158 M72.0 153.8 L69.7 158"/>
  <text class="fig-text"><tspan x="36.7" y="158">2</tspan><tspan x="68.7" y="158"> </tspan><tspan x="100.7" y="158">3</tspan><tspan x="140.7" y="158">µ</tspan></text>
  <text class="fig-note" x="176.0" y="126">from eq 1</text>
  <text class="fig-note" x="176.0" y="142">from eq 3</text>
  <text class="fig-text" x="176.0" y="158">from eq 2</text>
</svg>
```

```html figure=reduce
<svg viewBox="0 0 300 176" role="img" aria-label="Two steps. Step 1: R2 minus 3 R1 and R3 minus 2 R1 give rows 0, 1, 2 bar 0 and 0, lambda minus 2, 1 bar mu minus 6. Step 2: R3 minus lambda minus 2 times R2 gives the last row 0, 0, 5 minus 2 lambda, bar mu minus 6.">
  <style>.reduce-new { fill: var(--surface); stroke: var(--accent); } .reduce-lam { fill: none; stroke: var(--fg); stroke-width: 1.1; }</style>
  <text class="fig-text" x="8.0" y="16">1  clear col 1</text>
  <rect class="reduce-new" x="11.0" y="43.0" width="170.0" height="15.0" rx="3" pointer-events="none"/>
  <rect class="reduce-new" x="11.0" y="59.0" width="170.0" height="15.0" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M12 25 H8 V76 H12 M180 25 H184 V76 H180"/>
  <path class="fig-line" d="M134 27 V74"/>
  <text class="fig-note"><tspan x="20.7" y="38">1</tspan><tspan x="56.7" y="38">1</tspan><tspan x="102.7" y="38">1</tspan><tspan x="156.7" y="38">3</tspan></text>
  <text class="fig-text"><tspan x="20.7" y="54">0</tspan><tspan x="56.7" y="54">1</tspan><tspan x="102.7" y="54">2</tspan><tspan x="156.7" y="54">0</tspan></text>
  <path class="reduce-lam" d="M44.7 62 L49.1 70 M46.8 65.8 L44.5 70"/>
  <text class="fig-text"><tspan x="20.7" y="70">0</tspan><tspan x="43.5" y="70">  − 2</tspan><tspan x="102.7" y="70">1</tspan><tspan x="143.5" y="70">µ − 6</tspan></text>
  <text class="fig-text" x="194.0" y="54">R<tspan dy="3">2</tspan><tspan dy="-3"> − 3R</tspan><tspan dy="3">1</tspan></text>
  <text class="fig-text" x="194.0" y="70">R<tspan dy="3">3</tspan><tspan dy="-3"> − 2R</tspan><tspan dy="3">1</tspan></text>
  <path class="fig-line" d="M8 90 H292"/>
  <text class="fig-text" x="8.0" y="108">2  clear col 2</text>
  <rect class="reduce-new" x="11.0" y="151.0" width="170.0" height="15.0" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M12 117 H8 V168 H12 M180 117 H184 V168 H180"/>
  <path class="fig-line" d="M134 119 V166"/>
  <text class="fig-note"><tspan x="20.7" y="130">1</tspan><tspan x="56.7" y="130">1</tspan><tspan x="102.7" y="130">1</tspan><tspan x="156.7" y="130">3</tspan></text>
  <text class="fig-note"><tspan x="20.7" y="146">0</tspan><tspan x="56.7" y="146">1</tspan><tspan x="102.7" y="146">2</tspan><tspan x="156.7" y="146">0</tspan></text>
  <path class="reduce-lam" d="M120.4 154 L124.8 162 M122.5 157.8 L120.2 162"/>
  <text class="fig-text"><tspan x="20.7" y="162">0</tspan><tspan x="56.7" y="162">0</tspan><tspan x="86.2" y="162">5 − 2 </tspan><tspan x="143.5" y="162">µ − 6</tspan></text>
  <text class="fig-text" x="194.0" y="162">R<tspan dy="3">3</tspan><tspan dy="-3"> − (  − 2)R</tspan><tspan dy="3">2</tspan></text>
  <path class="reduce-lam" d="M234.8 154 L239.2 162 M236.9 157.8 L234.6 162"/>
</svg>
```

```html figure=entry
<svg viewBox="0 0 300 104" role="img" aria-label="The operation R3 minus lambda minus 2 times R2, one column at a time. Column x: 0 minus lambda minus 2 times 0 is 0. Column y: lambda minus 2 minus lambda minus 2 times 1 is 0. Column z: 1 minus lambda minus 2 times 2 is 5 minus 2 lambda. Right-hand side: mu minus 6 minus lambda minus 2 times 0 is mu minus 6, highlighted.">
  <style>.entry-new { fill: var(--surface); stroke: var(--accent); } .entry-lam { fill: none; stroke: var(--fg); stroke-width: 1.1; } .entry-lamq { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <text class="fig-text" x="49.4" y="16">R<tspan dy="3">3</tspan></text>
  <text class="fig-text" x="151.4" y="16">R<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="202.2" y="16">new R<tspan dy="3">3</tspan></text>
  <path class="fig-line" d="M8 24 H292"/>
  <rect class="entry-new" x="32.0" y="81.0" width="224.0" height="16.0" rx="3" pointer-events="none"/>
  <path class="entry-lamq" d="M103.0 32 L107.4 40 M105.1 35.8 L102.8 40"/>
  <text class="fig-note"><tspan x="8.0" y="40">x</tspan><tspan x="52.7" y="40">0</tspan><tspan x="82.0" y="40">− (  − 2) ·</tspan><tspan x="154.7" y="40">0</tspan><tspan x="172.7" y="40">=</tspan><tspan x="218.7" y="40">0</tspan></text>
  <path class="entry-lamq" d="M40.7 48 L45.1 56 M42.8 51.8 L40.5 56"/>
  <path class="entry-lamq" d="M103.0 48 L107.4 56 M105.1 51.8 L102.8 56"/>
  <text class="fig-note"><tspan x="8.0" y="56">y</tspan><tspan x="39.5" y="56">  − 2</tspan><tspan x="82.0" y="56">− (  − 2) ·</tspan><tspan x="154.7" y="56">1</tspan><tspan x="172.7" y="56">=</tspan><tspan x="218.7" y="56">0</tspan></text>
  <path class="entry-lamq" d="M103.0 64 L107.4 72 M105.1 67.8 L102.8 72"/>
  <path class="entry-lamq" d="M236.4 64 L240.8 72 M238.5 67.8 L236.2 72"/>
  <text class="fig-note"><tspan x="8.0" y="72">z</tspan><tspan x="52.7" y="72">1</tspan><tspan x="82.0" y="72">− (  − 2) ·</tspan><tspan x="154.7" y="72">2</tspan><tspan x="172.7" y="72">=</tspan><tspan x="202.2" y="72">5 − 2 </tspan></text>
  <path class="entry-lam" d="M103.0 80 L107.4 88 M105.1 83.8 L102.8 88"/>
  <text class="fig-text"><tspan x="8.0" y="88">b</tspan><tspan x="39.5" y="88">µ − 6</tspan><tspan x="82.0" y="88">− (  − 2) ·</tspan><tspan x="154.7" y="88">0</tspan><tspan x="172.7" y="88">=</tspan><tspan x="205.5" y="88">µ − 6</tspan></text>
</svg>
```

```html figure=cases
<svg viewBox="0 0 300 100" role="img" aria-label="Three settings and the last row of the reduced augmented matrix. Lambda 3, mu 7: last row 0, 0, minus 1 bar 1; ranks 3 and 3; one solution. Lambda 5/2, mu 6: last row all zeros; ranks 2 and 2; many solutions. Lambda 5/2, mu 8: last row 0, 0, 0 bar 2; ranks 2 and 3; no solution. The last two entries of each row are highlighted.">
  <style>.cases-new { fill: var(--surface); stroke: var(--accent); } .cases-lamq { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <text class="fig-note" x="8.0" y="16">setting</text>
  <text class="fig-note" x="123.6" y="16">last row</text>
  <text class="fig-note" x="209.5" y="16">ranks</text>
  <text class="fig-note" x="252.0" y="16">case</text>
  <path class="fig-line" d="M8 24 H292"/>
  <rect class="cases-new" x="143.0" y="31.0" width="52.0" height="15.0" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M110 29 H107 V47 H110 M196 29 H199 V47 H196"/>
  <path class="fig-line" d="M170 31 V46"/>
  <path class="cases-lamq" d="M9.2 34 L13.6 42 M11.3 37.8 L9.0 42"/>
  <text class="fig-note"><tspan x="8.0" y="42">  = 3, µ = 7</tspan><tspan x="114.7" y="42">0</tspan><tspan x="132.7" y="42">0</tspan><tspan class="fig-text" x="149.4" y="42">−1</tspan><tspan class="fig-text" x="180.7" y="42">1</tspan><tspan x="212.8" y="42">3, 3</tspan></text>
  <text class="fig-text" x="252.0" y="42">one</text>
  <rect class="cases-new" x="143.0" y="53.0" width="52.0" height="15.0" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M110 51 H107 V69 H110 M196 51 H199 V69 H196"/>
  <path class="fig-line" d="M170 53 V68"/>
  <path class="cases-lamq" d="M9.2 56 L13.6 64 M11.3 59.8 L9.0 64"/>
  <text class="fig-note"><tspan x="8.0" y="64">  = 5/2, µ = 6</tspan><tspan x="114.7" y="64">0</tspan><tspan x="132.7" y="64">0</tspan><tspan class="fig-text" x="152.7" y="64">0</tspan><tspan class="fig-text" x="180.7" y="64">0</tspan><tspan x="212.8" y="64">2, 2</tspan></text>
  <text class="fig-text" x="252.0" y="64">many</text>
  <rect class="cases-new" x="143.0" y="75.0" width="52.0" height="15.0" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M110 73 H107 V91 H110 M196 73 H199 V91 H196"/>
  <path class="fig-line" d="M170 75 V90"/>
  <path class="cases-lamq" d="M9.2 78 L13.6 86 M11.3 81.8 L9.0 86"/>
  <text class="fig-note"><tspan x="8.0" y="86">  = 5/2, µ = 8</tspan><tspan x="114.7" y="86">0</tspan><tspan x="132.7" y="86">0</tspan><tspan class="fig-text" x="152.7" y="86">0</tspan><tspan class="fig-text" x="180.7" y="86">2</tspan><tspan x="212.8" y="86">2, 3</tspan></text>
  <text class="fig-text" x="252.0" y="86">none</text>
</svg>
```

```html figure=planes
<svg viewBox="0 0 300 148" role="img" aria-label="Three sketches of a line L, where planes 1 and 3 meet, and plane 2. With lambda 3, L passes through plane 2 at one point. With lambda 5/2 and mu 6, L lies in plane 2. With lambda 5/2 and mu 8, L runs beside plane 2 and never meets it.">
  <style>.planes-lamq { fill: none; stroke: var(--muted); stroke-width: 1.1; } .planes-plane { fill: var(--surface); stroke: var(--muted); } .planes-l { fill: none; stroke: var(--accent); stroke-width: 2; } .planes-pt { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-note" x="34.5" y="16">  = 3</text>
  <path class="planes-lamq" d="M35.7 8 L40.1 16 M37.8 11.8 L35.5 16"/>
  <path class="planes-plane" d="M10 84 H64 L92 44 H38 Z"/>
  <path class="planes-l" d="M44 24 L60 104"/>
  <circle class="planes-pt" cx="52" cy="64" r="3.5"/>
  <text class="fig-text" x="21.3" y="122">one point</text>
  <text class="fig-note" x="132.5" y="16">µ = 6</text>
  <path class="planes-plane" d="M108 84 H162 L190 44 H136 Z"/>
  <path class="planes-l" d="M106 80 L192 48"/>
  <text class="fig-text" x="116.0" y="122">whole line</text>
  <text class="fig-note" x="230.5" y="16">µ = 8</text>
  <path class="planes-plane" d="M206 84 H260 L288 44 H234 Z"/>
  <path class="planes-l" d="M204 52 L290 20"/>
  <text class="fig-text" x="220.6" y="122">no point</text>
  <text class="fig-note" x="74.1" y="140">  = 5/2 in the last two</text>
  <path class="planes-lamq" d="M75.3 132 L79.7 140 M77.4 135.8 L75.1 140"/>
</svg>
```

```html figure=map
<svg viewBox="0 0 300 152" role="img" aria-label="The plane of all pairs lambda, mu, from lambda 0 to 5 and mu 2 to 10. Every pair has one solution, except on the vertical dashed line lambda equals 5/2, where there is no solution, and at the single ringed point lambda 5/2, mu 6, where there are many.">
  <style>.map-lamq { fill: none; stroke: var(--muted); stroke-width: 1.1; } .map-one { fill: var(--surface); stroke: var(--line); } .map-none { fill: none; stroke: var(--accent); stroke-width: 2; stroke-dasharray: 5 3; } .map-many { fill: var(--bg); stroke: var(--accent); stroke-width: 2; }</style>
  <rect class="map-one" x="44" y="24" width="240" height="104"/>
  <path class="map-none" d="M164.0 24 V128"/>
  <circle class="map-many" cx="164.0" cy="76" r="5"/>
  <path class="fig-line" d="M44 128 v4 M164.0 128 v4 M284 128 v4 M44 128 h-4 M44 76 h-4 M44 24 h-4"/>
  <text class="fig-note" x="40.7" y="144">0</text>
  <text class="fig-note" x="154.1" y="144">5/2</text>
  <text class="fig-note" x="280.7" y="144">5</text>
  <text class="fig-note" x="292.0" y="132"> </text>
  <path class="map-lamq" d="M293.2 124 L297.6 132 M295.3 127.8 L293.0 132"/>
  <text class="fig-note" x="29.4" y="132">2</text>
  <text class="fig-note" x="29.4" y="80">6</text>
  <text class="fig-note" x="22.8" y="28">10</text>
  <text class="fig-note" x="29.4" y="14">µ</text>
  <text class="fig-text" x="52.0" y="37">one solution</text>
  <text class="fig-text" x="172.0" y="37">none on the line</text>
  <text class="fig-text" x="174.0" y="80">many: the point</text>
</svg>
```

```html figure=swap
<svg viewBox="0 0 300 204" role="img" aria-label="Two panels. Panel 1: the augmented matrix of the system with a, whose first entry, minus 2, is highlighted. Panel 2: rows 1 and 3 swapped, so the row 1, minus 2, 1, minus 1, 1 bar 0 is on top.">
  <style>.swap-new { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-text" x="8.0" y="16">1  as given</text>
  <rect class="swap-new" x="17.0" y="27.0" width="26.0" height="15.0" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M18 25 H14 V92 H18 M180 25 H184 V92 H180"/>
  <path class="fig-line" d="M150 27 V90"/>
  <text class="fig-note"><tspan class="fig-text" x="23.4" y="38">−2</tspan><tspan x="52.7" y="38">4</tspan><tspan x="75.4" y="38">−2</tspan><tspan x="101.4" y="38">−1</tspan><tspan x="130.7" y="38">4</tspan><tspan x="161.4" y="38">−3</tspan></text>
  <text class="fig-note"><tspan x="26.7" y="54">4</tspan><tspan x="49.4" y="54">−8</tspan><tspan x="78.7" y="54">3</tspan><tspan x="101.4" y="54">−3</tspan><tspan x="130.7" y="54">1</tspan><tspan x="164.7" y="54">2</tspan></text>
  <text class="fig-note"><tspan x="26.7" y="70">1</tspan><tspan x="49.4" y="70">−2</tspan><tspan x="78.7" y="70">1</tspan><tspan x="101.4" y="70">−1</tspan><tspan x="130.7" y="70">1</tspan><tspan x="164.7" y="70">0</tspan></text>
  <text class="fig-note"><tspan x="26.7" y="86">1</tspan><tspan x="49.4" y="86">−2</tspan><tspan x="78.7" y="86">0</tspan><tspan x="101.4" y="86">−3</tspan><tspan x="130.7" y="86">4</tspan><tspan x="164.7" y="86">a</tspan></text>
  <text class="fig-text" x="194.0" y="38">pivot −2</text>
  <path class="fig-line" d="M8 102 H292"/>
  <text class="fig-text" x="8.0" y="120">2  swap R<tspan dy="3">1</tspan><tspan dy="-3">, R</tspan><tspan dy="3">3</tspan></text>
  <rect class="swap-new" x="17.0" y="131.0" width="164.0" height="15.0" rx="3" pointer-events="none"/>
  <rect class="swap-new" x="17.0" y="163.0" width="164.0" height="15.0" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M18 129 H14 V196 H18 M180 129 H184 V196 H180"/>
  <path class="fig-line" d="M150 131 V194"/>
  <text class="fig-text"><tspan x="26.7" y="142">1</tspan><tspan x="49.4" y="142">−2</tspan><tspan x="78.7" y="142">1</tspan><tspan x="101.4" y="142">−1</tspan><tspan x="130.7" y="142">1</tspan><tspan x="164.7" y="142">0</tspan></text>
  <text class="fig-note"><tspan x="26.7" y="158">4</tspan><tspan x="49.4" y="158">−8</tspan><tspan x="78.7" y="158">3</tspan><tspan x="101.4" y="158">−3</tspan><tspan x="130.7" y="158">1</tspan><tspan x="164.7" y="158">2</tspan></text>
  <text class="fig-text"><tspan x="23.4" y="174">−2</tspan><tspan x="52.7" y="174">4</tspan><tspan x="75.4" y="174">−2</tspan><tspan x="101.4" y="174">−1</tspan><tspan x="130.7" y="174">4</tspan><tspan x="161.4" y="174">−3</tspan></text>
  <text class="fig-note"><tspan x="26.7" y="190">1</tspan><tspan x="49.4" y="190">−2</tspan><tspan x="78.7" y="190">0</tspan><tspan x="101.4" y="190">−3</tspan><tspan x="130.7" y="190">4</tspan><tspan x="164.7" y="190">a</tspan></text>
  <text class="fig-text" x="194.0" y="142">was R<tspan dy="3">3</tspan></text>
  <text class="fig-text" x="194.0" y="174">was R<tspan dy="3">1</tspan></text>
</svg>
```

```html figure=clear
<svg viewBox="0 0 300 100" role="img" aria-label="Step 3: R2 minus 4 R1, R3 plus 2 R1 and R4 minus R1 give rows 0, 0, minus 1, 1, minus 3 bar 2; 0, 0, 0, minus 3, 6 bar minus 3; and 0, 0, minus 1, minus 2, 3 bar a. The changed rows are highlighted.">
  <style>.clear-new { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-text" x="8.0" y="16">3  clear col 1</text>
  <rect class="clear-new" x="17.0" y="43.0" width="164.0" height="15.0" rx="3" pointer-events="none"/>
  <rect class="clear-new" x="17.0" y="59.0" width="164.0" height="15.0" rx="3" pointer-events="none"/>
  <rect class="clear-new" x="17.0" y="75.0" width="164.0" height="15.0" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M18 25 H14 V92 H18 M180 25 H184 V92 H180"/>
  <path class="fig-line" d="M150 27 V90"/>
  <text class="fig-note"><tspan x="26.7" y="38">1</tspan><tspan x="49.4" y="38">−2</tspan><tspan x="78.7" y="38">1</tspan><tspan x="101.4" y="38">−1</tspan><tspan x="130.7" y="38">1</tspan><tspan x="164.7" y="38">0</tspan></text>
  <text class="fig-text"><tspan x="26.7" y="54">0</tspan><tspan x="52.7" y="54">0</tspan><tspan x="75.4" y="54">−1</tspan><tspan x="104.7" y="54">1</tspan><tspan x="127.4" y="54">−3</tspan><tspan x="164.7" y="54">2</tspan></text>
  <text class="fig-text"><tspan x="26.7" y="70">0</tspan><tspan x="52.7" y="70">0</tspan><tspan x="78.7" y="70">0</tspan><tspan x="101.4" y="70">−3</tspan><tspan x="130.7" y="70">6</tspan><tspan x="161.4" y="70">−3</tspan></text>
  <text class="fig-text"><tspan x="26.7" y="86">0</tspan><tspan x="52.7" y="86">0</tspan><tspan x="75.4" y="86">−1</tspan><tspan x="101.4" y="86">−2</tspan><tspan x="130.7" y="86">3</tspan><tspan x="164.7" y="86">a</tspan></text>
  <text class="fig-text" x="194.0" y="54">R<tspan dy="3">2</tspan><tspan dy="-3"> − 4R</tspan><tspan dy="3">1</tspan></text>
  <text class="fig-text" x="194.0" y="70">R<tspan dy="3">3</tspan><tspan dy="-3"> + 2R</tspan><tspan dy="3">1</tspan></text>
  <text class="fig-text" x="194.0" y="86">R<tspan dy="3">4</tspan><tspan dy="-3"> − R</tspan><tspan dy="3">1</tspan></text>
</svg>
```

```html figure=stair
<svg viewBox="0 0 300 212" role="img" aria-label="Two panels with a staircase line under the leading entries 1, minus 1 and minus 3 in columns 1, 3 and 4. Panel 1: row 4 starts with minus 1 in column 3, left of row 3's leading entry, highlighted. Panel 2: R4 minus R2 minus R3 turns row 4 into 0, 0, 0, 0, 0 bar a plus 1.">
  <style>.stair-new { fill: var(--surface); stroke: var(--accent); } .stair-step { fill: none; stroke: var(--muted); stroke-dasharray: 3 2; }</style>
  <text class="fig-text" x="8.0" y="16">1  out of step</text>
  <path class="stair-step" d="M17 26 V42 H69 V58 H95 V74 H150"/>
  <rect class="stair-new" x="69.0" y="75.0" width="26.0" height="15.0" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M18 25 H14 V92 H18 M180 25 H184 V92 H180"/>
  <path class="fig-line" d="M150 27 V90"/>
  <text class="fig-note"><tspan class="fig-text" x="26.7" y="38">1</tspan><tspan x="49.4" y="38">−2</tspan><tspan x="78.7" y="38">1</tspan><tspan x="101.4" y="38">−1</tspan><tspan x="130.7" y="38">1</tspan><tspan x="164.7" y="38">0</tspan></text>
  <text class="fig-note"><tspan x="26.7" y="54">0</tspan><tspan x="52.7" y="54">0</tspan><tspan class="fig-text" x="75.4" y="54">−1</tspan><tspan x="104.7" y="54">1</tspan><tspan x="127.4" y="54">−3</tspan><tspan x="164.7" y="54">2</tspan></text>
  <text class="fig-note"><tspan x="26.7" y="70">0</tspan><tspan x="52.7" y="70">0</tspan><tspan x="78.7" y="70">0</tspan><tspan class="fig-text" x="101.4" y="70">−3</tspan><tspan x="130.7" y="70">6</tspan><tspan x="161.4" y="70">−3</tspan></text>
  <text class="fig-note"><tspan x="26.7" y="86">0</tspan><tspan x="52.7" y="86">0</tspan><tspan class="fig-text" x="75.4" y="86">−1</tspan><tspan x="101.4" y="86">−2</tspan><tspan x="130.7" y="86">3</tspan><tspan x="164.7" y="86">a</tspan></text>
  <text class="fig-text" x="194.0" y="86">left of the</text>
  <text class="fig-note" x="194.0" y="100">step above</text>
  <path class="fig-line" d="M8 112 H292"/>
  <text class="fig-text" x="8.0" y="130">2  clear it</text>
  <path class="stair-step" d="M17 140 V156 H69 V172 H95 V188 H150"/>
  <rect class="stair-new" x="17.0" y="189.0" width="164.0" height="15.0" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M18 139 H14 V206 H18 M180 139 H184 V206 H180"/>
  <path class="fig-line" d="M150 141 V204"/>
  <text class="fig-note"><tspan class="fig-text" x="26.7" y="152">1</tspan><tspan x="49.4" y="152">−2</tspan><tspan x="78.7" y="152">1</tspan><tspan x="101.4" y="152">−1</tspan><tspan x="130.7" y="152">1</tspan><tspan x="164.7" y="152">0</tspan></text>
  <text class="fig-note"><tspan x="26.7" y="168">0</tspan><tspan x="52.7" y="168">0</tspan><tspan class="fig-text" x="75.4" y="168">−1</tspan><tspan x="104.7" y="168">1</tspan><tspan x="127.4" y="168">−3</tspan><tspan x="164.7" y="168">2</tspan></text>
  <text class="fig-note"><tspan x="26.7" y="184">0</tspan><tspan x="52.7" y="184">0</tspan><tspan x="78.7" y="184">0</tspan><tspan class="fig-text" x="101.4" y="184">−3</tspan><tspan x="130.7" y="184">6</tspan><tspan x="161.4" y="184">−3</tspan></text>
  <text class="fig-text"><tspan x="26.7" y="200">0</tspan><tspan x="52.7" y="200">0</tspan><tspan x="78.7" y="200">0</tspan><tspan x="104.7" y="200">0</tspan><tspan x="130.7" y="200">0</tspan><tspan x="158.1" y="200">a+1</tspan></text>
  <text class="fig-text" x="194.0" y="200">R<tspan dy="3">4</tspan><tspan dy="-3"> − R</tspan><tspan dy="3">2</tspan><tspan dy="-3"> − R</tspan><tspan dy="3">3</tspan></text>
</svg>
```

```html figure=scale
<svg viewBox="0 0 300 100" role="img" aria-label="The row echelon form: rows 1, minus 2, 1, minus 1, 1 bar 0; 0, 0, 1, minus 1, 3 bar minus 2; 0, 0, 0, 1, minus 2 bar 1; and 0, 0, 0, 0, 0 bar a plus 1. Row 2 was multiplied by minus 1 and row 3 by minus one third; both are highlighted.">
  <style>.scale-new { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-text" x="8.0" y="16">leading 1s</text>
  <rect class="scale-new" x="17.0" y="43.0" width="164.0" height="15.0" rx="3" pointer-events="none"/>
  <rect class="scale-new" x="17.0" y="59.0" width="164.0" height="15.0" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M18 25 H14 V92 H18 M180 25 H184 V92 H180"/>
  <path class="fig-line" d="M150 27 V90"/>
  <text class="fig-note"><tspan x="26.7" y="38">1</tspan><tspan x="49.4" y="38">−2</tspan><tspan x="78.7" y="38">1</tspan><tspan x="101.4" y="38">−1</tspan><tspan x="130.7" y="38">1</tspan><tspan x="164.7" y="38">0</tspan></text>
  <text class="fig-text"><tspan x="26.7" y="54">0</tspan><tspan x="52.7" y="54">0</tspan><tspan x="78.7" y="54">1</tspan><tspan x="101.4" y="54">−1</tspan><tspan x="130.7" y="54">3</tspan><tspan x="161.4" y="54">−2</tspan></text>
  <text class="fig-text"><tspan x="26.7" y="70">0</tspan><tspan x="52.7" y="70">0</tspan><tspan x="78.7" y="70">0</tspan><tspan x="104.7" y="70">1</tspan><tspan x="127.4" y="70">−2</tspan><tspan x="164.7" y="70">1</tspan></text>
  <text class="fig-note"><tspan x="26.7" y="86">0</tspan><tspan x="52.7" y="86">0</tspan><tspan x="78.7" y="86">0</tspan><tspan x="104.7" y="86">0</tspan><tspan x="130.7" y="86">0</tspan><tspan x="158.1" y="86">a+1</tspan></text>
  <text class="fig-text" x="194.0" y="54">−1 · R<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="194.0" y="70">−1/3 · R<tspan dy="3">3</tspan></text>
</svg>
```

```html figure=acases
<svg viewBox="0 0 300 118" role="img" aria-label="A number line of a from minus 4 to 2, dashed everywhere except a ring at a equals minus 1. Every a other than minus 1 makes the last row read 0 equals a plus 1, which is false, so there is no solution. At a equals minus 1 it reads 0 equals 0 and there are many solutions. No value of a gives one solution.">
  <style>.acases-none { fill: none; stroke: var(--accent); stroke-width: 2; stroke-dasharray: 5 3; } .acases-many { fill: var(--bg); stroke: var(--accent); stroke-width: 2; }</style>
  <path class="acases-none" d="M44 50 H276"/>
  <path class="fig-line" d="M52 50 v4"/>
  <text class="fig-note" x="45.4" y="68">−4</text>
  <path class="fig-line" d="M88 50 v4"/>
  <text class="fig-note" x="81.4" y="68">−3</text>
  <path class="fig-line" d="M124 50 v4"/>
  <text class="fig-note" x="117.4" y="68">−2</text>
  <path class="fig-line" d="M160 50 v4"/>
  <text class="fig-note" x="153.4" y="68">−1</text>
  <path class="fig-line" d="M196 50 v4"/>
  <text class="fig-note" x="192.7" y="68">0</text>
  <path class="fig-line" d="M232 50 v4"/>
  <text class="fig-note" x="228.7" y="68">1</text>
  <path class="fig-line" d="M268 50 v4"/>
  <text class="fig-note" x="264.7" y="68">2</text>
  <circle class="acases-many" cx="160" cy="50" r="5"/>
  <text class="fig-text" x="8.0" y="16">any other a: none</text>
  <text class="fig-note" x="8.0" y="32">0 = a + 1 is false (dashed)</text>
  <text class="fig-text" x="170.0" y="88">a = −1: many</text>
  <path class="fig-line" d="M160 56 V80 H166"/>
  <text class="fig-note" x="8.0" y="110">one solution: no value of a</text>
</svg>
```

```html figure=pivotcols
<svg viewBox="0 0 300 126" role="img" aria-label="The row echelon form with a equals minus 1, so the last row is all zeros. The columns of x1, x3 and x4 hold the leading entries and are boxed as pivot columns; the columns of x2 and x5 are marked free.">
  <style>.pivotcols-new { fill: var(--surface); stroke: var(--accent); }</style>
  <rect class="pivotcols-new" x="18.0" y="34.0" width="24.0" height="66.0" rx="3" pointer-events="none"/>
  <rect class="pivotcols-new" x="70.0" y="34.0" width="24.0" height="66.0" rx="3" pointer-events="none"/>
  <rect class="pivotcols-new" x="96.0" y="34.0" width="24.0" height="66.0" rx="3" pointer-events="none"/>
  <text class="fig-text" x="23.4" y="16">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="49.4" y="16">x<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="75.4" y="16">x<tspan dy="3">3</tspan></text>
  <text class="fig-text" x="101.4" y="16">x<tspan dy="3">4</tspan></text>
  <text class="fig-note" x="127.4" y="16">x<tspan dy="3">5</tspan></text>
  <path class="fig-line" d="M18 35 H14 V102 H18 M180 35 H184 V102 H180"/>
  <path class="fig-line" d="M150 37 V100"/>
  <text class="fig-note"><tspan class="fig-text" x="26.7" y="48">1</tspan><tspan x="49.4" y="48">−2</tspan><tspan class="fig-text" x="78.7" y="48">1</tspan><tspan class="fig-text" x="101.4" y="48">−1</tspan><tspan x="130.7" y="48">1</tspan><tspan x="164.7" y="48">0</tspan></text>
  <text class="fig-note"><tspan class="fig-text" x="26.7" y="64">0</tspan><tspan x="52.7" y="64">0</tspan><tspan class="fig-text" x="78.7" y="64">1</tspan><tspan class="fig-text" x="101.4" y="64">−1</tspan><tspan x="130.7" y="64">3</tspan><tspan x="161.4" y="64">−2</tspan></text>
  <text class="fig-note"><tspan class="fig-text" x="26.7" y="80">0</tspan><tspan x="52.7" y="80">0</tspan><tspan class="fig-text" x="78.7" y="80">0</tspan><tspan class="fig-text" x="104.7" y="80">1</tspan><tspan x="127.4" y="80">−2</tspan><tspan x="164.7" y="80">1</tspan></text>
  <text class="fig-note"><tspan class="fig-text" x="26.7" y="96">0</tspan><tspan x="52.7" y="96">0</tspan><tspan class="fig-text" x="78.7" y="96">0</tspan><tspan class="fig-text" x="104.7" y="96">0</tspan><tspan x="130.7" y="96">0</tspan><tspan x="164.7" y="96">0</tspan></text>
  <text class="fig-note" x="42.8" y="118">free</text>
  <text class="fig-note" x="120.8" y="118">free</text>
  <text class="fig-text" x="194.0" y="54">a = −1, so</text>
  <text class="fig-note" x="194.0" y="70">row 4 is all 0</text>
</svg>
```
