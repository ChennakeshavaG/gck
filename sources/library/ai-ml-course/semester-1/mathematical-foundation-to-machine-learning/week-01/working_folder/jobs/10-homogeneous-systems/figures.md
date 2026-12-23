## Figures

```html figure=kinds
<svg viewBox="0 0 300 336" role="img" aria-label="Three pairs of lines, each drawn twice: on the left with its own right sides, on the right with every right side 0. Pair 1, x minus 2y and x plus 2y: crossing at (3, minus one half), and with zeros crossing only at the origin. Pair 2, x plus 2y equals 4 and 6: parallel with no common point, and with zeros one line through the origin. Pair 3, x plus 2y equals 4 and 2x plus 4y equals 8: one line, and with zeros one line through the origin.">
  <style>.kinds-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .kinds-b { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .kinds-pt { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="83" y="14" text-anchor="middle">Ax = b</text>
  <text class="fig-text" x="225" y="14" text-anchor="middle">Ax = 0</text>
  <text class="fig-text" x="8" y="84.5">1</text>
  <text class="fig-note" x="20" y="36">point (3, −1/2)</text>
  <rect class="fig-box" x="20" y="42" width="126" height="77" rx="4"/>
  <path class="fig-line" d="M20 91 H146 M62 42 V119"/>
  <path class="kinds-a" d="M146 77 L62 119"/>
  <path class="kinds-b" d="M20 56 L146 119"/>
  <circle class="kinds-pt" cx="104" cy="98" r="3.5"/>
  <text class="fig-note" x="162" y="36">only (0, 0)</text>
  <rect class="fig-box" x="162" y="42" width="126" height="77" rx="4"/>
  <path class="fig-line" d="M162 91 H288 M204 42 V119"/>
  <path class="kinds-a" d="M162 112 L288 49"/>
  <path class="kinds-b" d="M162 70 L260 119"/>
  <circle class="kinds-pt" cx="204" cy="91" r="3.5"/>
  <text class="fig-text" x="8" y="188.5">2</text>
  <text class="fig-note" x="20" y="140">none: parallel</text>
  <rect class="fig-box" x="20" y="146" width="126" height="77" rx="4"/>
  <path class="fig-line" d="M20 195 H146 M62 146 V223"/>
  <path class="kinds-a" d="M20 146 L146 209"/>
  <path class="kinds-b" d="M146 195 L48 146"/>
  <text class="fig-note" x="162" y="140">one line</text>
  <rect class="fig-box" x="162" y="146" width="126" height="77" rx="4"/>
  <path class="fig-line" d="M162 195 H288 M204 146 V223"/>
  <path class="kinds-a" d="M162 174 L260 223"/>
  <path class="kinds-b" d="M162 174 L260 223"/>
  <text class="fig-text" x="8" y="292.5">3</text>
  <text class="fig-note" x="20" y="244">one line</text>
  <rect class="fig-box" x="20" y="250" width="126" height="77" rx="4"/>
  <path class="fig-line" d="M20 299 H146 M62 250 V327"/>
  <path class="kinds-a" d="M20 250 L146 313"/>
  <path class="kinds-b" d="M20 250 L146 313"/>
  <text class="fig-note" x="162" y="244">one line</text>
  <rect class="fig-box" x="162" y="250" width="126" height="77" rx="4"/>
  <path class="fig-line" d="M162 299 H288 M204 250 V327"/>
  <path class="kinds-a" d="M162 278 L260 327"/>
  <path class="kinds-b" d="M162 278 L260 327"/>
</svg>
```

```html figure=zerocol
<svg viewBox="0 0 300 328" role="img" aria-label="Pair 1 reduced as [A | b] and as [A | 0] with the same three row operations. With b the last column goes from 4, 2 to 4, minus 2, then 4, minus one half, then 3, minus one half, giving x equals 3 and y equals minus one half. With 0 the last column stays 0, 0 at every step, giving x equals 0 and y equals 0.">
  <style>.zerocol-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-text" x="75" y="14" text-anchor="middle">[A | b]</text>
  <text class="fig-text" x="225" y="14" text-anchor="middle">[A | 0]</text>
  <text class="fig-note" x="8" y="40">pair 1</text>
  <path class="fig-line" d="M26 48 h-4 v38 h4 M132 48 h4 v38 h-4"/>
  <path class="fig-line" d="M94 50 V84"/>
  <text class="fig-text" x="40" y="63" text-anchor="middle">1</text>
  <text class="fig-text" x="72" y="63" text-anchor="middle">−2</text>
  <text class="fig-text" x="116" y="63" text-anchor="middle">4</text>
  <text class="fig-text" x="40" y="81" text-anchor="middle">1</text>
  <text class="fig-text" x="72" y="81" text-anchor="middle">2</text>
  <text class="fig-text" x="116" y="81" text-anchor="middle">2</text>
  <path class="fig-line" d="M176 48 h-4 v38 h4 M282 48 h4 v38 h-4"/>
  <path class="fig-line" d="M244 50 V84"/>
  <text class="fig-text" x="190" y="63" text-anchor="middle">1</text>
  <text class="fig-text" x="222" y="63" text-anchor="middle">−2</text>
  <text class="fig-text" x="266" y="63" text-anchor="middle">0</text>
  <text class="fig-text" x="190" y="81" text-anchor="middle">1</text>
  <text class="fig-text" x="222" y="81" text-anchor="middle">2</text>
  <text class="fig-text" x="266" y="81" text-anchor="middle">0</text>
  <path class="fig-line" d="M8 94 H292"/>
  <text class="fig-note" x="8" y="110">1  R<tspan dy="3">2</tspan><tspan dy="-3"> becomes R</tspan><tspan dy="3">2</tspan><tspan dy="-3"> − R</tspan><tspan dy="3">1</tspan></text>
  <path class="fig-line" d="M26 118 h-4 v38 h4 M132 118 h4 v38 h-4"/>
  <path class="fig-line" d="M94 120 V154"/>
  <text class="fig-note" x="40" y="133" text-anchor="middle">1</text>
  <text class="fig-note" x="72" y="133" text-anchor="middle">−2</text>
  <text class="fig-note" x="116" y="133" text-anchor="middle">4</text>
  <rect class="zerocol-box" x="101" y="139" width="30" height="17" rx="4" pointer-events="none"/>
  <text class="fig-text" x="40" y="151" text-anchor="middle">0</text>
  <text class="fig-text" x="72" y="151" text-anchor="middle">4</text>
  <text class="fig-text" x="116" y="151" text-anchor="middle">−2</text>
  <path class="fig-line" d="M176 118 h-4 v38 h4 M282 118 h4 v38 h-4"/>
  <path class="fig-line" d="M244 120 V154"/>
  <text class="fig-note" x="190" y="133" text-anchor="middle">1</text>
  <text class="fig-note" x="222" y="133" text-anchor="middle">−2</text>
  <text class="fig-note" x="266" y="133" text-anchor="middle">0</text>
  <rect class="zerocol-box" x="251" y="139" width="30" height="17" rx="4" pointer-events="none"/>
  <text class="fig-text" x="190" y="151" text-anchor="middle">0</text>
  <text class="fig-text" x="222" y="151" text-anchor="middle">4</text>
  <text class="fig-text" x="266" y="151" text-anchor="middle">0</text>
  <path class="fig-line" d="M8 164 H292"/>
  <text class="fig-note" x="8" y="180">2  R<tspan dy="3">2</tspan><tspan dy="-3"> becomes R</tspan><tspan dy="3">2</tspan><tspan dy="-3"> ÷ 4</tspan></text>
  <path class="fig-line" d="M26 188 h-4 v38 h4 M132 188 h4 v38 h-4"/>
  <path class="fig-line" d="M94 190 V224"/>
  <text class="fig-note" x="40" y="203" text-anchor="middle">1</text>
  <text class="fig-note" x="72" y="203" text-anchor="middle">−2</text>
  <text class="fig-note" x="116" y="203" text-anchor="middle">4</text>
  <rect class="zerocol-box" x="101" y="209" width="30" height="17" rx="4" pointer-events="none"/>
  <text class="fig-text" x="40" y="221" text-anchor="middle">0</text>
  <text class="fig-text" x="72" y="221" text-anchor="middle">1</text>
  <text class="fig-text" x="116" y="221" text-anchor="middle">−1/2</text>
  <path class="fig-line" d="M176 188 h-4 v38 h4 M282 188 h4 v38 h-4"/>
  <path class="fig-line" d="M244 190 V224"/>
  <text class="fig-note" x="190" y="203" text-anchor="middle">1</text>
  <text class="fig-note" x="222" y="203" text-anchor="middle">−2</text>
  <text class="fig-note" x="266" y="203" text-anchor="middle">0</text>
  <rect class="zerocol-box" x="251" y="209" width="30" height="17" rx="4" pointer-events="none"/>
  <text class="fig-text" x="190" y="221" text-anchor="middle">0</text>
  <text class="fig-text" x="222" y="221" text-anchor="middle">1</text>
  <text class="fig-text" x="266" y="221" text-anchor="middle">0</text>
  <path class="fig-line" d="M8 234 H292"/>
  <text class="fig-note" x="8" y="250">3  R<tspan dy="3">1</tspan><tspan dy="-3"> becomes R</tspan><tspan dy="3">1</tspan><tspan dy="-3"> + 2R</tspan><tspan dy="3">2</tspan></text>
  <path class="fig-line" d="M26 258 h-4 v38 h4 M132 258 h4 v38 h-4"/>
  <path class="fig-line" d="M94 260 V294"/>
  <rect class="zerocol-box" x="101" y="261" width="30" height="17" rx="4" pointer-events="none"/>
  <text class="fig-text" x="40" y="273" text-anchor="middle">1</text>
  <text class="fig-text" x="72" y="273" text-anchor="middle">0</text>
  <text class="fig-text" x="116" y="273" text-anchor="middle">3</text>
  <text class="fig-note" x="40" y="291" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="291" text-anchor="middle">1</text>
  <text class="fig-note" x="116" y="291" text-anchor="middle">−1/2</text>
  <path class="fig-line" d="M176 258 h-4 v38 h4 M282 258 h4 v38 h-4"/>
  <path class="fig-line" d="M244 260 V294"/>
  <rect class="zerocol-box" x="251" y="261" width="30" height="17" rx="4" pointer-events="none"/>
  <text class="fig-text" x="190" y="273" text-anchor="middle">1</text>
  <text class="fig-text" x="222" y="273" text-anchor="middle">0</text>
  <text class="fig-text" x="266" y="273" text-anchor="middle">0</text>
  <text class="fig-note" x="190" y="291" text-anchor="middle">0</text>
  <text class="fig-note" x="222" y="291" text-anchor="middle">1</text>
  <text class="fig-note" x="266" y="291" text-anchor="middle">0</text>
  <path class="fig-line" d="M8 304 H292"/>
  <text class="fig-text" x="75" y="320" text-anchor="middle">x = 3, y = −1/2</text>
  <text class="fig-text" x="225" y="320" text-anchor="middle">x = 0, y = 0</text>
</svg>
```

```html figure=pivots
<svg viewBox="0 0 300 120" role="img" aria-label="The matrix A with rows 1, 3, 0, 0, 3; 0, 0, 1, 0, 9; 0, 0, 0, 1, minus 4. Its pivots, each a 1, are boxed in columns 1, 3 and 4. Columns 2 and 5 are marked free. Rank 3, five unknowns.">
  <style>.pivots-box { fill: var(--surface); stroke: var(--accent); } .pivots-free { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; }</style>
  <text class="fig-note" x="96" y="18" text-anchor="middle">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="136" y="18" text-anchor="middle">x<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="176" y="18" text-anchor="middle">x<tspan dy="3">3</tspan></text>
  <text class="fig-note" x="216" y="18" text-anchor="middle">x<tspan dy="3">4</tspan></text>
  <text class="fig-note" x="256" y="18" text-anchor="middle">x<tspan dy="3">5</tspan></text>
  <rect class="pivots-free" x="122" y="28" width="28" height="64" rx="4" pointer-events="none"/>
  <rect class="pivots-free" x="242" y="28" width="28" height="64" rx="4" pointer-events="none"/>
  <text class="fig-note" x="8" y="46">row 1</text>
  <rect class="pivots-box" x="86" y="34" width="20" height="17" rx="4" pointer-events="none"/>
  <text class="fig-text" x="96" y="46" text-anchor="middle">1</text>
  <text class="fig-note" x="136" y="46" text-anchor="middle">3</text>
  <text class="fig-note" x="176" y="46" text-anchor="middle">0</text>
  <text class="fig-note" x="216" y="46" text-anchor="middle">0</text>
  <text class="fig-note" x="256" y="46" text-anchor="middle">3</text>
  <text class="fig-note" x="8" y="66">row 2</text>
  <rect class="pivots-box" x="166" y="54" width="20" height="17" rx="4" pointer-events="none"/>
  <text class="fig-note" x="96" y="66" text-anchor="middle">0</text>
  <text class="fig-note" x="136" y="66" text-anchor="middle">0</text>
  <text class="fig-text" x="176" y="66" text-anchor="middle">1</text>
  <text class="fig-note" x="216" y="66" text-anchor="middle">0</text>
  <text class="fig-note" x="256" y="66" text-anchor="middle">9</text>
  <text class="fig-note" x="8" y="86">row 3</text>
  <rect class="pivots-box" x="206" y="74" width="20" height="17" rx="4" pointer-events="none"/>
  <text class="fig-note" x="96" y="86" text-anchor="middle">0</text>
  <text class="fig-note" x="136" y="86" text-anchor="middle">0</text>
  <text class="fig-note" x="176" y="86" text-anchor="middle">0</text>
  <text class="fig-text" x="216" y="86" text-anchor="middle">1</text>
  <text class="fig-note" x="256" y="86" text-anchor="middle">−4</text>
  <path class="fig-line" d="M78 30 h-4 v60 h4 M274 30 h4 v60 h-4"/>
  <text class="fig-note" x="96" y="110" text-anchor="middle">pivot</text>
  <text class="fig-text" x="136" y="110" text-anchor="middle">free</text>
  <text class="fig-note" x="176" y="110" text-anchor="middle">pivot</text>
  <text class="fig-note" x="216" y="110" text-anchor="middle">pivot</text>
  <text class="fig-text" x="256" y="110" text-anchor="middle">free</text>
</svg>
```

```html figure=back
<svg viewBox="0 0 300 224" role="img" aria-label="Four steps. Name the free variables: x2 equals a, x5 equals b. Row 3, x4 minus 4 x5 equals 0, gives x4 equals 4b. Row 2, x3 plus 9 x5 equals 0, gives x3 equals minus 9b. Row 1, x1 plus 3 x2 plus 3 x5 equals 0, gives x1 equals minus 3a minus 3b.">
  <style>.back-box { fill: var(--surface); stroke: var(--accent); } .back-ask { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; }</style>
  <text class="fig-note" x="8" y="18">1  name the free variables</text>
  <rect class="back-box" x="40" y="26" width="130" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="48" y="41">x<tspan dy="3">2</tspan><tspan dy="-3"> = a,  x</tspan><tspan dy="3">5</tspan><tspan dy="-3"> = b</tspan></text>
  <path class="fig-line" d="M8 56 H292"/>
  <text class="fig-note" x="8" y="74">2  row 3: x<tspan dy="3">4</tspan><tspan dy="-3"> − 4x</tspan><tspan dy="3">5</tspan><tspan dy="-3"> = 0</tspan></text>
  <rect class="back-box" x="40" y="82" width="71" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="48" y="97">x<tspan dy="3">4</tspan><tspan dy="-3"> = 4b</tspan></text>
  <path class="fig-line" d="M8 112 H292"/>
  <text class="fig-note" x="8" y="130">3  row 2: x<tspan dy="3">3</tspan><tspan dy="-3"> + 9x</tspan><tspan dy="3">5</tspan><tspan dy="-3"> = 0</tspan></text>
  <rect class="back-box" x="40" y="138" width="77" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="48" y="153">x<tspan dy="3">3</tspan><tspan dy="-3"> = −9b</tspan></text>
  <path class="fig-line" d="M8 168 H292"/>
  <text class="fig-note" x="8" y="186">4  row 1: x<tspan dy="3">1</tspan><tspan dy="-3"> + 3x</tspan><tspan dy="3">2</tspan><tspan dy="-3"> + 3x</tspan><tspan dy="3">5</tspan><tspan dy="-3"> = 0</tspan></text>
  <rect class="back-box" x="40" y="194" width="110" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="48" y="209">x<tspan dy="3">1</tspan><tspan dy="-3"> = −3a − 3b</tspan></text>
</svg>
```

```html figure=split
<svg viewBox="0 0 300 196" role="img" aria-label="The solution x1 to x5 equals minus 3a minus 3b, a, minus 9b, 4b, b, split into an a part, minus 3a, a, 0, 0, 0, and a b part, minus 3b, 0, minus 9b, 4b, b. Taking out a and b leaves a times (minus 3, 1, 0, 0, 0) plus b times (minus 3, 0, minus 9, 4, 1).">
  <style>.split-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="104" y="16" text-anchor="middle">value</text>
  <text class="fig-note" x="150" y="16" text-anchor="middle">=</text>
  <text class="fig-text" x="196" y="16" text-anchor="middle">a part</text>
  <text class="fig-note" x="228" y="16" text-anchor="middle">+</text>
  <text class="fig-text" x="260" y="16" text-anchor="middle">b part</text>
  <path class="fig-line" d="M8 24 H292"/>
  <text class="fig-note" x="24" y="42" text-anchor="middle">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="104" y="42" text-anchor="middle">−3a − 3b</text>
  <text class="fig-text" x="196" y="42" text-anchor="middle">−3a</text>
  <text class="fig-text" x="260" y="42" text-anchor="middle">−3b</text>
  <text class="fig-note" x="24" y="60" text-anchor="middle">x<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="104" y="60" text-anchor="middle">a</text>
  <text class="fig-text" x="196" y="60" text-anchor="middle">a</text>
  <text class="fig-note" x="260" y="60" text-anchor="middle">0</text>
  <text class="fig-note" x="24" y="78" text-anchor="middle">x<tspan dy="3">3</tspan></text>
  <text class="fig-note" x="104" y="78" text-anchor="middle">−9b</text>
  <text class="fig-note" x="196" y="78" text-anchor="middle">0</text>
  <text class="fig-text" x="260" y="78" text-anchor="middle">−9b</text>
  <text class="fig-note" x="24" y="96" text-anchor="middle">x<tspan dy="3">4</tspan></text>
  <text class="fig-note" x="104" y="96" text-anchor="middle">4b</text>
  <text class="fig-note" x="196" y="96" text-anchor="middle">0</text>
  <text class="fig-text" x="260" y="96" text-anchor="middle">4b</text>
  <text class="fig-note" x="24" y="114" text-anchor="middle">x<tspan dy="3">5</tspan></text>
  <text class="fig-note" x="104" y="114" text-anchor="middle">b</text>
  <text class="fig-note" x="196" y="114" text-anchor="middle">0</text>
  <text class="fig-text" x="260" y="114" text-anchor="middle">b</text>
  <path class="fig-line" d="M8 128 H292"/>
  <rect class="split-box" x="40" y="138" width="190" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="48" y="153">a(−3, 1, 0, 0, 0)</text>
  <rect class="split-box" x="40" y="166" width="190" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="48" y="181">b(−3, 0, −9, 4, 1)</text>
</svg>
```

```html figure=cols
<svg viewBox="0 0 300 208" role="img" aria-label="A times x written as weights on the columns of A. Columns: (1, 0, 0), (3, 0, 0), (0, 1, 0), (0, 0, 1), (3, 9, minus 4). Weights 3, minus 1, 0, 0, 0 give 3 times column 1 minus column 2, which is the zero vector. Weights 3, 0, 9, minus 4, minus 1 give (3, 9, minus 4) minus column 5, which is also the zero vector.">
  <style>.cols-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="18">1  weights (3, −1, 0, 0, 0)</text>
  <text class="fig-text" x="32" y="38" text-anchor="middle">3</text>
  <path class="fig-line" d="M21 46 h-4 v52 h4 M43 46 h4 v52 h-4"/>
  <text class="fig-text" x="32" y="60" text-anchor="middle">1</text>
  <text class="fig-text" x="32" y="76" text-anchor="middle">0</text>
  <text class="fig-text" x="32" y="92" text-anchor="middle">0</text>
  <text class="fig-note" x="54" y="76" text-anchor="middle">+</text>
  <text class="fig-text" x="76" y="38" text-anchor="middle">−1</text>
  <path class="fig-line" d="M65 46 h-4 v52 h4 M87 46 h4 v52 h-4"/>
  <text class="fig-text" x="76" y="60" text-anchor="middle">3</text>
  <text class="fig-text" x="76" y="76" text-anchor="middle">0</text>
  <text class="fig-text" x="76" y="92" text-anchor="middle">0</text>
  <text class="fig-note" x="98" y="76" text-anchor="middle">+</text>
  <text class="fig-note" x="120" y="38" text-anchor="middle">0</text>
  <path class="fig-line" d="M109 46 h-4 v52 h4 M131 46 h4 v52 h-4"/>
  <text class="fig-note" x="120" y="60" text-anchor="middle">0</text>
  <text class="fig-note" x="120" y="76" text-anchor="middle">1</text>
  <text class="fig-note" x="120" y="92" text-anchor="middle">0</text>
  <text class="fig-note" x="142" y="76" text-anchor="middle">+</text>
  <text class="fig-note" x="164" y="38" text-anchor="middle">0</text>
  <path class="fig-line" d="M153 46 h-4 v52 h4 M175 46 h4 v52 h-4"/>
  <text class="fig-note" x="164" y="60" text-anchor="middle">0</text>
  <text class="fig-note" x="164" y="76" text-anchor="middle">0</text>
  <text class="fig-note" x="164" y="92" text-anchor="middle">1</text>
  <text class="fig-note" x="186" y="76" text-anchor="middle">+</text>
  <text class="fig-note" x="208" y="38" text-anchor="middle">0</text>
  <path class="fig-line" d="M197 46 h-4 v52 h4 M219 46 h4 v52 h-4"/>
  <text class="fig-note" x="208" y="60" text-anchor="middle">3</text>
  <text class="fig-note" x="208" y="76" text-anchor="middle">9</text>
  <text class="fig-note" x="208" y="92" text-anchor="middle">−4</text>
  <text class="fig-text" x="236" y="76" text-anchor="middle">=</text>
  <rect class="cols-box" x="254" y="46" width="28" height="52" rx="4" pointer-events="none"/>
  <text class="fig-text" x="268" y="60" text-anchor="middle">0</text>
  <text class="fig-text" x="268" y="76" text-anchor="middle">0</text>
  <text class="fig-text" x="268" y="92" text-anchor="middle">0</text>
  <path class="fig-line" d="M8 104 H292"/>
  <text class="fig-note" x="8" y="122">2  weights (3, 0, 9, −4, −1)</text>
  <text class="fig-text" x="32" y="142" text-anchor="middle">3</text>
  <path class="fig-line" d="M21 150 h-4 v52 h4 M43 150 h4 v52 h-4"/>
  <text class="fig-text" x="32" y="164" text-anchor="middle">1</text>
  <text class="fig-text" x="32" y="180" text-anchor="middle">0</text>
  <text class="fig-text" x="32" y="196" text-anchor="middle">0</text>
  <text class="fig-note" x="54" y="180" text-anchor="middle">+</text>
  <text class="fig-note" x="76" y="142" text-anchor="middle">0</text>
  <path class="fig-line" d="M65 150 h-4 v52 h4 M87 150 h4 v52 h-4"/>
  <text class="fig-note" x="76" y="164" text-anchor="middle">3</text>
  <text class="fig-note" x="76" y="180" text-anchor="middle">0</text>
  <text class="fig-note" x="76" y="196" text-anchor="middle">0</text>
  <text class="fig-note" x="98" y="180" text-anchor="middle">+</text>
  <text class="fig-text" x="120" y="142" text-anchor="middle">9</text>
  <path class="fig-line" d="M109 150 h-4 v52 h4 M131 150 h4 v52 h-4"/>
  <text class="fig-text" x="120" y="164" text-anchor="middle">0</text>
  <text class="fig-text" x="120" y="180" text-anchor="middle">1</text>
  <text class="fig-text" x="120" y="196" text-anchor="middle">0</text>
  <text class="fig-note" x="142" y="180" text-anchor="middle">+</text>
  <text class="fig-text" x="164" y="142" text-anchor="middle">−4</text>
  <path class="fig-line" d="M153 150 h-4 v52 h4 M175 150 h4 v52 h-4"/>
  <text class="fig-text" x="164" y="164" text-anchor="middle">0</text>
  <text class="fig-text" x="164" y="180" text-anchor="middle">0</text>
  <text class="fig-text" x="164" y="196" text-anchor="middle">1</text>
  <text class="fig-note" x="186" y="180" text-anchor="middle">+</text>
  <text class="fig-text" x="208" y="142" text-anchor="middle">−1</text>
  <path class="fig-line" d="M197 150 h-4 v52 h4 M219 150 h4 v52 h-4"/>
  <text class="fig-text" x="208" y="164" text-anchor="middle">3</text>
  <text class="fig-text" x="208" y="180" text-anchor="middle">9</text>
  <text class="fig-text" x="208" y="196" text-anchor="middle">−4</text>
  <text class="fig-text" x="236" y="180" text-anchor="middle">=</text>
  <rect class="cols-box" x="254" y="150" width="28" height="52" rx="4" pointer-events="none"/>
  <text class="fig-text" x="268" y="164" text-anchor="middle">0</text>
  <text class="fig-text" x="268" y="180" text-anchor="middle">0</text>
  <text class="fig-text" x="268" y="196" text-anchor="middle">0</text>
</svg>
```

```html figure=yours
<svg viewBox="0 0 300 224" role="img" aria-label="Four steps for the matrix with rows 1, 2, 0, minus 1; 0, 0, 1, 3; and a zero row. Step 1: name the free variables x2 equals s and x4 equals t. Step 2: row 2, x3 plus 3 x4 equals 0, gives x3 equals minus 3t. Step 3, left to the reader: row 1 gives x1. Step 4, left to the reader: split x into an s part and a t part.">
  <style>.yours-box { fill: var(--surface); stroke: var(--accent); } .yours-ask { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; }</style>
  <text class="fig-note" x="8" y="18">1  name the free variables</text>
  <rect class="yours-box" x="40" y="26" width="130" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="48" y="41">x<tspan dy="3">2</tspan><tspan dy="-3"> = s,  x</tspan><tspan dy="3">4</tspan><tspan dy="-3"> = t</tspan></text>
  <path class="fig-line" d="M8 56 H292"/>
  <text class="fig-note" x="8" y="74">2  row 2: x<tspan dy="3">3</tspan><tspan dy="-3"> + 3x</tspan><tspan dy="3">4</tspan><tspan dy="-3"> = 0</tspan></text>
  <rect class="yours-box" x="40" y="82" width="77" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="48" y="97">x<tspan dy="3">3</tspan><tspan dy="-3"> = −3t</tspan></text>
  <path class="fig-line" d="M8 112 H292"/>
  <text class="fig-note" x="8" y="130">3  your turn: row 1</text>
  <rect class="yours-ask" x="40" y="138" width="64" height="22" rx="4" pointer-events="none"/>
  <text class="fig-note" x="48" y="153">x<tspan dy="3">1</tspan><tspan dy="-3"> = ?</tspan></text>
  <path class="fig-line" d="M8 168 H292"/>
  <text class="fig-note" x="8" y="186">4  your turn: split</text>
  <rect class="yours-ask" x="40" y="194" width="117" height="22" rx="4" pointer-events="none"/>
  <text class="fig-note" x="48" y="209">x = s(?) + t(?)</text>
</svg>
```

```html figure=shift
<svg viewBox="0 0 300 155" role="img" aria-label="The line x plus 2y equals 0 through the origin, and the parallel line x plus 2y equals 4. An arrow p from the origin to (2, 1) moves the first line onto the second. The point h equals (minus 2, 1) on the first line moves to p plus h equals (0, 2) on the second, and (2, minus 1) moves to (4, 0).">
  <defs><marker id="shift-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <style>.shift-h { fill: none; stroke: var(--fg); stroke-width: 1.5; } .shift-b { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; } .shift-p { fill: none; stroke: var(--accent); stroke-width: 1.5; } .shift-q { fill: none; stroke: var(--muted); stroke-width: 1; } .shift-pt { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .shift-dot { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M15 100 H285 M120 10 V145"/>
  <path class="shift-h" d="M15 47.5 L210 145"/>
  <path class="shift-b" d="M285 122.5 L60 10"/>
  <path class="shift-p" d="M124.5 97.8 L175.5 72.2" marker-end="url(#shift-arrow)"/>
  <path class="shift-q" d="M64.5 67.8 L115.5 42.2" marker-end="url(#shift-arrow)"/>
  <path class="shift-q" d="M184.5 127.8 L235.5 102.2" marker-end="url(#shift-arrow)"/>
  <circle class="shift-dot" cx="120" cy="100" r="3.5"/>
  <circle class="shift-dot" cx="60" cy="70" r="3.5"/>
  <circle class="shift-dot" cx="180" cy="130" r="3.5"/>
  <circle class="shift-pt" cx="180" cy="70" r="3.5"/>
  <circle class="shift-pt" cx="120" cy="40" r="3.5"/>
  <circle class="shift-pt" cx="240" cy="100" r="3.5"/>
  <text class="fig-text" x="144" y="77.5" text-anchor="end">p</text>
  <text class="fig-text" x="188" y="64">p = (2, 1)</text>
  <text class="fig-note" x="60" y="62" text-anchor="middle">h</text>
  <text class="fig-note" x="126" y="32">p + h</text>
  <text class="fig-note" x="21" y="133">x + 2y = 0</text>
  <text class="fig-note" x="198" y="22">x + 2y = 4</text>
</svg>
```
