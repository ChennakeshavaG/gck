## Figures

```html figure=flat
<svg viewBox="0 0 300 160" role="img" aria-label="Six data points in the plane, all on the line through the origin in the direction (2, 1). The point (1.8, 0.9) is 0.9 times (2, 1).">
  <style>.flat-line { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .flat-dot { fill: var(--fg); } .flat-ring { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M12 80 H288 M150 10 V150"/>
  <text class="fig-note" x="284" y="94" text-anchor="end">x</text>
  <text class="fig-note" x="158" y="20">y</text>
  <text class="fig-note" x="144" y="94" text-anchor="end">0</text>
  <path class="flat-line" d="M12 149 L288 11"/>
  <g data-count="6">
    <circle data-item class="flat-dot" cx="42" cy="134" r="3.5"/>
    <circle data-item class="flat-dot" cx="84" cy="113" r="3.5"/>
    <circle data-item class="flat-dot" cx="120" cy="95" r="3.5"/>
    <circle data-item class="flat-dot" cx="174" cy="68" r="3.5"/>
    <circle data-item class="flat-dot" cx="204" cy="53" r="3.5"/>
    <circle data-item class="flat-dot" cx="246" cy="32" r="3.5"/>
  </g>
  <circle class="flat-ring" cx="204" cy="53" r="7"/>
  <text class="fig-text" x="16" y="24">each point is t · (2, 1)</text>
  <text class="fig-note" x="214" y="72">t = 0.9</text>
</svg>
```

```html figure=through
<svg viewBox="0 0 300 276" role="img" aria-label="Two rows of small sketches. The subspaces of R2: the origin alone, a line through the origin, the whole plane. The subspaces of R3: the origin alone, a line through the origin, a plane through the origin, the whole space.">
  <style>.through-frame { fill: none; stroke: var(--line); } .through-fill { fill: var(--surface); stroke: var(--accent); } .through-dot { fill: var(--accent); } .through-sub { fill: none; stroke: var(--accent); stroke-width: 2; } .through-plane { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">in R<tspan dy="-4">2</tspan></text>
  <text class="fig-text" x="6" y="162">in R<tspan dy="-4">3</tspan></text>
  <rect class="through-frame" x="8" y="26" width="92" height="80" rx="4"/>
  <path class="fig-line" d="M16 66 H92 M54 34 V98"/>
  <circle class="through-dot" cx="54" cy="66" r="4"/>
  <rect class="through-frame" x="104" y="26" width="92" height="80" rx="4"/>
  <path class="fig-line" d="M112 66 H188 M150 34 V98"/>
  <path class="through-sub" d="M114 90 L186 42"/>
  <rect class="through-frame" x="200" y="26" width="92" height="80" rx="4"/>
  <rect class="through-fill" x="204" y="30" width="84" height="72" rx="2"/>
  <path class="fig-line" d="M208 66 H284 M246 34 V98"/>
  <text class="fig-note" x="54" y="122" text-anchor="middle">{0}</text>
  <text class="fig-note" x="150" y="122" text-anchor="middle">a line</text>
  <text class="fig-note" x="150" y="136" text-anchor="middle">through 0</text>
  <text class="fig-note" x="246" y="122" text-anchor="middle">all of R<tspan dy="-4">2</tspan></text>
  <rect class="through-frame" x="6" y="172" width="66" height="64" rx="4"/>
  <path class="fig-line" d="M39 210 V184 M39 210 H65 M39 210 L23 222"/>
  <circle class="through-dot" cx="39" cy="210" r="4"/>
  <rect class="through-frame" x="80" y="172" width="66" height="64" rx="4"/>
  <path class="fig-line" d="M113 210 V184 M113 210 H139 M113 210 L97 222"/>
  <path class="through-sub" d="M91 228 L135 192"/>
  <rect class="through-frame" x="154" y="172" width="66" height="64" rx="4"/>
  <path class="through-plane" d="M195 219 L215 201 L179 201 L159 219 Z"/>
  <path class="fig-line" d="M187 210 V184 M187 210 H213 M187 210 L171 222"/>
  <rect class="through-frame" x="228" y="172" width="66" height="64" rx="4"/>
  <rect class="through-fill" x="232" y="176" width="58" height="56" rx="2"/>
  <path class="fig-line" d="M261 210 V184 M261 210 H287 M261 210 L245 222"/>
  <text class="fig-note" x="39" y="252" text-anchor="middle">{0}</text>
  <text class="fig-note" x="113" y="252" text-anchor="middle">a line</text>
  <text class="fig-note" x="113" y="266" text-anchor="middle">through 0</text>
  <text class="fig-note" x="187" y="252" text-anchor="middle">a plane</text>
  <text class="fig-note" x="187" y="266" text-anchor="middle">through 0</text>
  <text class="fig-note" x="261" y="252" text-anchor="middle">all of R<tspan dy="-4">3</tspan></text>
</svg>
```

```html figure=yaxis
<svg viewBox="0 0 300 212" role="img" aria-label="Two panels on the y-axis. Left: u at (0, 1) and v at (0, 1.5) add up to (0, 2.5), still on the axis. Right: minus 2 times u is (0, minus 2), still on the axis.">
  <style>.yaxis-u { fill: none; stroke: var(--accent); stroke-width: 2.5; } .yaxis-dot { fill: var(--fg); } .yaxis-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M12 100 H130 M162 100 H280"/>
  <path class="yaxis-u" d="M60 14 V186 M210 14 V186"/>
  <text class="fig-note" x="68" y="190">U</text>
  <text class="fig-note" x="218" y="190">U</text>
  <circle class="yaxis-dot" cx="60" cy="72" r="3.5"/>
  <circle class="yaxis-dot" cx="60" cy="58" r="3.5"/>
  <circle class="yaxis-ring" cx="60" cy="30" r="5"/>
  <text class="fig-note" x="68" y="76">u</text>
  <text class="fig-note" x="68" y="62">v</text>
  <text class="fig-text" x="68" y="34">u + v</text>
  <circle class="yaxis-dot" cx="210" cy="72" r="3.5"/>
  <circle class="yaxis-ring" cx="210" cy="156" r="5"/>
  <text class="fig-note" x="218" y="76">u</text>
  <text class="fig-text" x="218" y="160">−2u</text>
  <text class="fig-note" x="12" y="206">(a) sum: on U</text>
  <text class="fig-note" x="162" y="206">(b) multiple: on U</text>
</svg>
```

```html figure=xone
<svg viewBox="0 0 300 222" role="img" aria-label="Vertical lines x = 0, x = 1 and x = 2. u = (1, 1) and v = (1, 2) on the line x = 1 add up to (2, 3), on the line x = 2. The origin is not on x = 1.">
  <style>.xone-u { fill: none; stroke: var(--accent); stroke-width: 2.5; } .xone-two { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 5 3; } .xone-dot { fill: var(--fg); } .xone-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .xone-zero { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M20 190 H290 M60 24 V206"/>
  <path class="xone-u" d="M106 24 V206"/>
  <path class="xone-two" d="M152 24 V206"/>
  <text class="fig-note" x="60" y="16" text-anchor="middle">x = 0</text>
  <text class="fig-text" x="106" y="16" text-anchor="middle">U: x = 1</text>
  <text class="fig-note" x="166" y="16">x = 2</text>
  <circle class="xone-dot" cx="106" cy="144" r="3.5"/>
  <circle class="xone-dot" cx="106" cy="98" r="3.5"/>
  <circle class="xone-ring" cx="152" cy="52" r="5"/>
  <text class="fig-note" x="98" y="148" text-anchor="end">u</text>
  <text class="fig-note" x="98" y="102" text-anchor="end">v</text>
  <text class="fig-text" x="160" y="56">u + v</text>
  <text class="fig-note" x="196" y="100">(1, 1) + (1, 2)</text>
  <text class="fig-note" x="196" y="116">= (2, 3)</text>
  <text class="fig-note" x="196" y="132">on x = 2</text>
  <path class="xone-zero" d="M55 185 L65 195 M65 185 L55 195"/>
  <text class="fig-text" x="68" y="210">0 is not on U</text>
</svg>
```

```html figure=square
<svg viewBox="0 0 300 194" role="img" aria-label="Two panels with the square from minus 1 to 1. Left: (1, 1) plus (0.5, 0.5) is (1.5, 1.5), outside the square. Right: w = (0.9, 0.8) times 2 is (1.8, 1.6), outside the square.">
  <style>.square-u { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .square-dot { fill: var(--fg); } .square-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="square-u" x="45" y="60" width="60" height="60"/>
  <rect class="square-u" x="195" y="60" width="60" height="60"/>
  <path class="fig-line" d="M9 90 H141 M75 24 V156 M159 90 H291 M225 24 V156"/>
  <text class="fig-note" x="40" y="134" text-anchor="end">U</text>
  <text class="fig-note" x="190" y="134" text-anchor="end">U</text>
  <circle class="square-dot" cx="105" cy="60" r="3.5"/>
  <circle class="square-dot" cx="90" cy="75" r="3.5"/>
  <circle class="square-ring" cx="120" cy="45" r="5"/>
  <text class="fig-note" x="98" y="52" text-anchor="end">u</text>
  <text class="fig-note" x="84" y="82" text-anchor="end">v</text>
  <text class="fig-text" x="128" y="38" text-anchor="middle">u + v</text>
  <circle class="square-dot" cx="252" cy="66" r="3.5"/>
  <circle class="square-ring" cx="279" cy="42" r="5"/>
  <text class="fig-note" x="246" y="76" text-anchor="end">w</text>
  <text class="fig-text" x="272" y="30" text-anchor="end">2w</text>
  <text class="fig-note" x="9" y="178">(a) sum: outside</text>
  <text class="fig-note" x="159" y="178">(b) multiple: outside</text>
</svg>
```

```html figure=nullb
<svg viewBox="0 0 300 308" role="img" aria-label="Top panel: the null space line x + 2y = 0 through the origin, with u = (2, minus 1), v = (minus 4, 2) and their sum (minus 2, 1) on it. Bottom panel: the line x + 2y = 4, the solutions of Ax = b, with p = (4, 0) and q = (0, 2); their sum (4, 2) lies on the parallel line x + 2y = 8. The origin is not on x + 2y = 4.">
  <style>.nullb-n { fill: none; stroke: var(--accent); stroke-width: 2.5; } .nullb-b { fill: none; stroke: var(--fg); stroke-width: 1.5; } .nullb-off { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 5 3; } .nullb-dot { fill: var(--fg); } .nullb-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .nullb-zero { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M16 74 H290 M150 8 V140"/>
  <path class="nullb-n" d="M18 8 L282 140"/>
  <text class="fig-text" x="160" y="28">N(A): x + 2y = 0</text>
  <text class="fig-note" x="144" y="88" text-anchor="end">0</text>
  <circle class="nullb-dot" cx="202" cy="100" r="3.5"/>
  <circle class="nullb-dot" cx="46" cy="22" r="3.5"/>
  <circle class="nullb-ring" cx="98" cy="48" r="5"/>
  <text class="fig-note" x="196" y="114" text-anchor="end">u</text>
  <text class="fig-note" x="40" y="38" text-anchor="end">v</text>
  <text class="fig-text" x="92" y="62" text-anchor="end">u + v</text>
  <path class="fig-line" d="M8 154 H292"/>
  <path class="fig-line" d="M16 270 H290 M60 166 V296"/>
  <path class="nullb-off" d="M60 166 L289 280.5"/>
  <path class="nullb-b" d="M16 196 L216 296"/>
  <text class="fig-note" x="290" y="240" text-anchor="end">x + 2y = 8</text>
  <text class="fig-text" x="222" y="302">x + 2y = 4</text>
  <circle class="nullb-dot" cx="164" cy="270" r="3.5"/>
  <circle class="nullb-dot" cx="60" cy="218" r="3.5"/>
  <circle class="nullb-ring" cx="164" cy="218" r="5"/>
  <path class="nullb-zero" d="M55 265 L65 275 M65 265 L55 275"/>
  <text class="fig-note" x="158" y="284" text-anchor="end">p</text>
  <text class="fig-note" x="66" y="236">q</text>
  <text class="fig-text" x="170" y="212">p + q</text>
  <text class="fig-note" x="54" y="284" text-anchor="end">0</text>
</svg>
```
