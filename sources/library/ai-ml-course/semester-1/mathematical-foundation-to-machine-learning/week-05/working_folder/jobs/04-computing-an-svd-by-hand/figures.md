## Figures

```html figure=dots
<svg viewBox="0 0 300 150" role="img" aria-label="A has columns c1 = (1, minus 2), c2 = (0, 1) and c3 = (1, 0). Each entry of A transpose A is the dot product of two of them. The entry in row 1, column 2 is c1 dot c2 = 1 times 0 plus minus 2 times 1 = minus 2. The full matrix has rows 5, minus 2, 1; minus 2, 1, 0; and 1, 0, 1.">
  <style>.dots-br { fill: none; stroke: var(--fg); } .dots-hi { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="8.0" y="20.0" xml:space="preserve">A</text>
  <text class="fig-note" x="150.0" y="20.0" xml:space="preserve">A<tspan dy="-4">T</tspan><tspan dy="4">A</tspan></text>
  <rect class="dots-hi" x="14.0" y="50" width="26" height="38" rx="3"/>
  <rect class="dots-hi" x="44.0" y="50" width="26" height="38" rx="3"/>
  <text class="fig-text" x="20.4" y="42.0" xml:space="preserve">c<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="50.4" y="42.0" xml:space="preserve">c<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="80.4" y="42.0" xml:space="preserve">c<tspan dy="3">3</tspan></text>
  <text class="fig-text" x="23.7" y="65.0" xml:space="preserve">1</text>
  <text class="fig-text" x="53.7" y="65.0" xml:space="preserve">0</text>
  <text class="fig-note" x="83.7" y="65.0" xml:space="preserve">1</text>
  <text class="fig-text" x="20.4" y="82.0" xml:space="preserve">−2</text>
  <text class="fig-text" x="53.7" y="82.0" xml:space="preserve">1</text>
  <text class="fig-note" x="83.7" y="82.0" xml:space="preserve">0</text>
  <path class="dots-br" d="M12.0 52 H8.0 V88 H12.0 M102.0 52 H106.0 V88 H102.0"/>
  <rect class="dots-hi" x="206.0" y="49" width="26" height="21" rx="3"/>
  <text class="fig-note" x="182.4" y="42.0" xml:space="preserve">c<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="150.0" y="65.0" xml:space="preserve">c<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="212.4" y="42.0" xml:space="preserve">c<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="150.0" y="82.0" xml:space="preserve">c<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="242.4" y="42.0" xml:space="preserve">c<tspan dy="3">3</tspan></text>
  <text class="fig-note" x="150.0" y="99.0" xml:space="preserve">c<tspan dy="3">3</tspan></text>
  <text class="fig-note" x="185.7" y="65.0" xml:space="preserve">5</text>
  <text class="fig-text" x="212.4" y="65.0" xml:space="preserve">−2</text>
  <text class="fig-note" x="245.7" y="65.0" xml:space="preserve">1</text>
  <text class="fig-note" x="182.4" y="82.0" xml:space="preserve">−2</text>
  <text class="fig-note" x="215.7" y="82.0" xml:space="preserve">1</text>
  <text class="fig-note" x="245.7" y="82.0" xml:space="preserve">0</text>
  <text class="fig-note" x="185.7" y="99.0" xml:space="preserve">1</text>
  <text class="fig-note" x="215.7" y="99.0" xml:space="preserve">0</text>
  <text class="fig-note" x="245.7" y="99.0" xml:space="preserve">1</text>
  <path class="dots-br" d="M174.0 52 H170.0 V105 H174.0 M264.0 52 H268.0 V105 H264.0"/>
  <path class="fig-line" d="M8 118 H292"/>
  <text class="fig-text" x="8.0" y="138.0" xml:space="preserve">c<tspan dy="3">1</tspan><tspan dy="-3"> · c</tspan><tspan dy="3">2</tspan><tspan dy="-3"> = 1×0 + (−2)×1 = −2</tspan></text>
</svg>
```

```html figure=vecs
<svg viewBox="0 0 300 266" role="img" aria-label="Three panels. a: A transpose A minus 6I sends (5, minus 2, 1) to 0, so v1 is that vector over root 30. b: A transpose A minus I sends (0, 1, 2) to 0, so v2 is that vector over root 5. c: A transpose A itself sends (minus 1, minus 2, 1) to 0, so v3 is that vector over root 6.">
  <style>.vecs-gf { fill: none; stroke: var(--fg); stroke-width: 1.2; stroke-linecap: round; } .vecs-gn { fill: none; stroke: var(--muted); stroke-width: 1.2; stroke-linecap: round; } .vecs-br { fill: none; stroke: var(--fg); } .vecs-head { fill: var(--accent); }</style>
  <defs><marker id="vecs-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="vecs-arrowa" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="vecs-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="8.0" y="20.0" xml:space="preserve">a  A<tspan dy="-4">T</tspan><tspan dy="4">A − 6I</tspan></text>
  <text class="fig-note" x="18.4" y="41.0" xml:space="preserve">−1</text>
  <text class="fig-note" x="44.4" y="41.0" xml:space="preserve">−2</text>
  <text class="fig-note" x="73.7" y="41.0" xml:space="preserve">1</text>
  <text class="fig-note" x="18.4" y="58.0" xml:space="preserve">−2</text>
  <text class="fig-note" x="44.4" y="58.0" xml:space="preserve">−5</text>
  <text class="fig-note" x="73.7" y="58.0" xml:space="preserve">0</text>
  <text class="fig-note" x="21.7" y="75.0" xml:space="preserve">1</text>
  <text class="fig-note" x="47.7" y="75.0" xml:space="preserve">0</text>
  <text class="fig-note" x="70.4" y="75.0" xml:space="preserve">−5</text>
  <path class="vecs-br" d="M12.0 28 H8.0 V81 H12.0 M90.0 28 H94.0 V81 H90.0"/>
  <path class="fig-line" d="M104.0 53 H134.0" marker-end="url(#vecs-arrow)"/>
  <text class="fig-text" x="146.0" y="57.0" xml:space="preserve">(5, −2, 1)/ 30</text>
  <path class="vecs-gf" d="M218.6 53.4 L220.1 52.6 L222.0 57.0 L224.2 47.4 H238.8"/>
  <text class="fig-text" x="146.0" y="20.0" xml:space="preserve">v<tspan dy="3">1</tspan></text>
  <path class="fig-line" d="M8 92 H292"/>
  <text class="fig-note" x="8.0" y="108.0" xml:space="preserve">b  A<tspan dy="-4">T</tspan><tspan dy="4">A − I</tspan></text>
  <text class="fig-note" x="21.7" y="129.0" xml:space="preserve">4</text>
  <text class="fig-note" x="44.4" y="129.0" xml:space="preserve">−2</text>
  <text class="fig-note" x="73.7" y="129.0" xml:space="preserve">1</text>
  <text class="fig-note" x="18.4" y="146.0" xml:space="preserve">−2</text>
  <text class="fig-note" x="47.7" y="146.0" xml:space="preserve">0</text>
  <text class="fig-note" x="73.7" y="146.0" xml:space="preserve">0</text>
  <text class="fig-note" x="21.7" y="163.0" xml:space="preserve">1</text>
  <text class="fig-note" x="47.7" y="163.0" xml:space="preserve">0</text>
  <text class="fig-note" x="73.7" y="163.0" xml:space="preserve">0</text>
  <path class="vecs-br" d="M12.0 116 H8.0 V169 H12.0 M90.0 116 H94.0 V169 H90.0"/>
  <path class="fig-line" d="M104.0 141 H134.0" marker-end="url(#vecs-arrow)"/>
  <text class="fig-text" x="146.0" y="145.0" xml:space="preserve">(0, 1, 2)/ 5</text>
  <path class="vecs-gf" d="M212.0 141.4 L213.5 140.6 L215.4 145.0 L217.6 135.4 H225.6"/>
  <text class="fig-text" x="146.0" y="108.0" xml:space="preserve">v<tspan dy="3">2</tspan></text>
  <path class="fig-line" d="M8 180 H292"/>
  <text class="fig-note" x="8.0" y="196.0" xml:space="preserve">c  A<tspan dy="-4">T</tspan><tspan dy="4">A</tspan></text>
  <text class="fig-note" x="21.7" y="217.0" xml:space="preserve">5</text>
  <text class="fig-note" x="44.4" y="217.0" xml:space="preserve">−2</text>
  <text class="fig-note" x="73.7" y="217.0" xml:space="preserve">1</text>
  <text class="fig-note" x="18.4" y="234.0" xml:space="preserve">−2</text>
  <text class="fig-note" x="47.7" y="234.0" xml:space="preserve">1</text>
  <text class="fig-note" x="73.7" y="234.0" xml:space="preserve">0</text>
  <text class="fig-note" x="21.7" y="251.0" xml:space="preserve">1</text>
  <text class="fig-note" x="47.7" y="251.0" xml:space="preserve">0</text>
  <text class="fig-note" x="73.7" y="251.0" xml:space="preserve">1</text>
  <path class="vecs-br" d="M12.0 204 H8.0 V257 H12.0 M90.0 204 H94.0 V257 H90.0"/>
  <path class="fig-line" d="M104.0 229 H134.0" marker-end="url(#vecs-arrow)"/>
  <text class="fig-text" x="146.0" y="233.0" xml:space="preserve">(−1, −2, 1)/ 6</text>
  <path class="vecs-gf" d="M225.2 229.4 L226.7 228.6 L228.6 233.0 L230.8 223.4 H238.8"/>
  <text class="fig-text" x="146.0" y="196.0" xml:space="preserve">v<tspan dy="3">3</tspan></text>
</svg>
```

```html figure=us
<svg viewBox="0 0 300 190" role="img" aria-label="A v1 is (6, minus 12) over root 30; dividing by root 6 gives u1 = (1, minus 2) over root 5. A v2 is (2, 1) over root 5; dividing by 1 gives u2, the same vector. A v3 is (0, 0), and there is no u3.">
  <style>.us-gf { fill: none; stroke: var(--fg); stroke-width: 1.2; stroke-linecap: round; } .us-gn { fill: none; stroke: var(--muted); stroke-width: 1.2; stroke-linecap: round; } .us-head { fill: var(--accent); }</style>
  <defs><marker id="us-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="us-arrowa" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="us-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="8.0" y="20.0" xml:space="preserve">Av<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="200.0" y="20.0" xml:space="preserve">u<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="8.0" y="45.0" xml:space="preserve">(6, −12)/ 30</text>
  <path class="us-gn" d="M67.4 41.4 L68.9 40.6 L70.8 45.0 L73.0 35.4 H87.6"/>
  <path class="fig-line" d="M116 41 H190" marker-end="url(#us-arrow)"/>
  <path class="us-gn" d="M139.2 30.4 L140.7 29.6 L142.6 34.0 L144.8 24.4 H152.8"/>
  <text class="fig-note" x="126.0" y="34.0" xml:space="preserve">÷  6</text>
  <text class="fig-text" x="200.0" y="45.0" xml:space="preserve">(1, −2)/ 5</text>
  <path class="us-gf" d="M252.8 41.4 L254.3 40.6 L256.2 45.0 L258.4 35.4 H266.4"/>
  <path class="fig-line" d="M8 70 H292"/>
  <text class="fig-note" x="8.0" y="86.0" xml:space="preserve">Av<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="200.0" y="86.0" xml:space="preserve">u<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="8.0" y="111.0" xml:space="preserve">(2, 1)/ 5</text>
  <path class="us-gn" d="M54.2 107.4 L55.7 106.6 L57.6 111.0 L59.8 101.4 H67.8"/>
  <path class="fig-line" d="M116 107 H190" marker-end="url(#us-arrow)"/>
  <text class="fig-note" x="126.0" y="100.0" xml:space="preserve">÷ 1</text>
  <text class="fig-text" x="200.0" y="111.0" xml:space="preserve">(2, 1)/ 5</text>
  <path class="us-gf" d="M246.2 107.4 L247.7 106.6 L249.6 111.0 L251.8 101.4 H259.8"/>
  <path class="fig-line" d="M8 136 H292"/>
  <text class="fig-note" x="8.0" y="152.0" xml:space="preserve">Av<tspan dy="3">3</tspan></text>
  <text class="fig-note" x="8.0" y="177.0" xml:space="preserve">(0, 0)</text>
  <text class="fig-note" x="200.0" y="177.0" xml:space="preserve">no u<tspan dy="3">3</tspan></text>
</svg>
```

```html figure=blocks
<svg viewBox="0 0 300 132" role="img" aria-label="A, 2 by 3, is U, 2 by 2, times Sigma, 2 by 3, times V transpose, 3 by 3. Sigma holds root 6 and 1 on its diagonal and a third column of zeros, shaded. That column meets the third row of V transpose, also shaded, which is v3, the direction A sends to 0.">
  <style>.blocks-gf { fill: none; stroke: var(--fg); stroke-width: 1.2; stroke-linecap: round; } .blocks-gn { fill: none; stroke: var(--muted); stroke-width: 1.2; stroke-linecap: round; } .blocks-cell { fill: none; stroke: var(--muted); } .blocks-pad { fill: var(--line); stroke: var(--muted); } </style>
  <g data-count="6">
    <rect data-item class="blocks-cell" x="8.0" y="50.0" width="20" height="20"/>
    <rect data-item class="blocks-cell" x="28.0" y="50.0" width="20" height="20"/>
    <rect data-item class="blocks-cell" x="48.0" y="50.0" width="20" height="20"/>
    <rect data-item class="blocks-cell" x="8.0" y="70.0" width="20" height="20"/>
    <rect data-item class="blocks-cell" x="28.0" y="70.0" width="20" height="20"/>
    <rect data-item class="blocks-cell" x="48.0" y="70.0" width="20" height="20"/>
  </g>
  <text class="fig-note" x="34.7" y="16.0" xml:space="preserve">A</text>
  <text class="fig-note" x="28.1" y="29.0" xml:space="preserve">2×3</text>
  <text class="fig-note" x="75.0" y="74.0" xml:space="preserve">=</text>
  <g data-count="4">
    <rect data-item class="blocks-cell" x="88.0" y="50.0" width="20" height="20"/>
    <rect data-item class="blocks-cell" x="108.0" y="50.0" width="20" height="20"/>
    <rect data-item class="blocks-cell" x="88.0" y="70.0" width="20" height="20"/>
    <rect data-item class="blocks-cell" x="108.0" y="70.0" width="20" height="20"/>
  </g>
  <text class="fig-note" x="104.7" y="16.0" xml:space="preserve">U</text>
  <text class="fig-note" x="98.1" y="29.0" xml:space="preserve">2×2</text>
  <g data-count="6">
    <rect data-item class="blocks-cell" x="138.0" y="50.0" width="20" height="20"/>
    <rect data-item class="blocks-cell" x="158.0" y="50.0" width="20" height="20"/>
    <rect data-item class="blocks-cell" x="138.0" y="70.0" width="20" height="20"/>
    <rect data-item class="blocks-cell" x="158.0" y="70.0" width="20" height="20"/>
    <rect data-item class="blocks-pad" x="178.0" y="50.0" width="20" height="20"/>
    <rect data-item class="blocks-pad" x="178.0" y="70.0" width="20" height="20"/>
  </g>
  <path class="blocks-gf" d="M171.0 9.4 V8.0 H165.0 L168.6 12.0 L165.0 16.0 H171.0 V14.6"/>
  <text class="fig-note" x="158.1" y="29.0" xml:space="preserve">2×3</text>
  <g data-count="9">
    <rect data-item class="blocks-cell" x="208.0" y="40.0" width="20" height="20"/>
    <rect data-item class="blocks-cell" x="228.0" y="40.0" width="20" height="20"/>
    <rect data-item class="blocks-cell" x="248.0" y="40.0" width="20" height="20"/>
    <rect data-item class="blocks-cell" x="208.0" y="60.0" width="20" height="20"/>
    <rect data-item class="blocks-cell" x="228.0" y="60.0" width="20" height="20"/>
    <rect data-item class="blocks-cell" x="248.0" y="60.0" width="20" height="20"/>
    <rect data-item class="blocks-pad" x="208.0" y="80.0" width="20" height="20"/>
    <rect data-item class="blocks-pad" x="228.0" y="80.0" width="20" height="20"/>
    <rect data-item class="blocks-pad" x="248.0" y="80.0" width="20" height="20"/>
  </g>
  <text class="fig-note" x="231.4" y="16.0" xml:space="preserve">V<tspan dy="-4">T</tspan></text>
  <text class="fig-note" x="228.1" y="29.0" xml:space="preserve">3×3</text>
  <text class="fig-text" x="141.5" y="64.0" xml:space="preserve"> 6</text>
  <path class="blocks-gf" d="M141.5 60.4 L143.0 59.6 L144.9 64.0 L147.1 54.4 H155.1"/>
  <text class="fig-text" x="164.7" y="84.0" xml:space="preserve">1</text>
  <text class="fig-note" x="164.7" y="64.0" xml:space="preserve">0</text>
  <text class="fig-note" x="144.7" y="84.0" xml:space="preserve">0</text>
  <text class="fig-text" x="184.7" y="64.0" xml:space="preserve">0</text>
  <text class="fig-text" x="184.7" y="84.0" xml:space="preserve">0</text>
  <text class="fig-note" x="91.4" y="106.0" xml:space="preserve">u<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="111.4" y="106.0" xml:space="preserve">u<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="273.0" y="54.0" xml:space="preserve">v<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="273.0" y="74.0" xml:space="preserve">v<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="273.0" y="94.0" xml:space="preserve">v<tspan dy="3">3</tspan></text>
  <text class="fig-text" x="199.6" y="120.0" xml:space="preserve">sent to 0 by A</text>
</svg>
```

```html figure=plane
<svg viewBox="0 0 300 190" role="img" aria-label="The output plane. The unit ball of three-dimensional space lands on a filled ellipse. Its long half-axis is A v1 = root 6 times u1, pointing along (1, minus 2), length about 2.45. Its short half-axis is A v2 = u2, along (2, 1), length 1. A v3 is the origin.">
  <style>.plane-gf { fill: none; stroke: var(--fg); stroke-width: 1.2; stroke-linecap: round; } .plane-gn { fill: none; stroke: var(--muted); stroke-width: 1.2; stroke-linecap: round; } .plane-shape { fill: var(--surface); stroke: var(--fg); stroke-width: 1.5; } .plane-u1 { fill: none; stroke: var(--accent); stroke-width: 2; } .plane-u2 { fill: none; stroke: var(--muted); stroke-width: 1.5; } .plane-head { fill: var(--accent); } .plane-dot { fill: var(--fg); }</style>
  <defs><marker id="plane-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="plane-arrowa" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="plane-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M40 96 H260 M150 10 V182" stroke-dasharray="2 3"/>
  <path class="plane-shape" d="M114.9 25.9 A78.4 32 63.4 1 1 185.1 166.1 A78.4 32 63.4 1 1 114.9 25.9 z"/>
  <path class="plane-u1" d="M150 96 L185.1 166.1" marker-end="url(#plane-arrowa)"/>
  <path class="plane-u2" d="M150 96 L178.6 81.7" marker-end="url(#plane-arrow)"/>
  <circle class="plane-dot" cx="150" cy="96" r="3"/>
  <text class="fig-text" x="199.1" y="168.1" xml:space="preserve">Av<tspan dy="3">1</tspan><tspan dy="-3"> =  6</tspan>u<tspan dy="3">1</tspan></text>
  <path class="plane-gf" d="M238.7 164.5 L240.2 163.7 L242.1 168.1 L244.3 158.5 H252.3"/>
  <text class="fig-note" x="186.6" y="79.7" xml:space="preserve">Av<tspan dy="3">2</tspan><tspan dy="-3"> = </tspan>u<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="40.0" y="130.0" xml:space="preserve">Av<tspan dy="3">3</tspan><tspan dy="-3"> = 0</tspan></text>
  <path class="fig-line" d="M88 120 L145 99"/>
</svg>
```
