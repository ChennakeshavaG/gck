## Figures

```html figure=pairs
<svg viewBox="0 0 300 196" role="img" aria-label="Two eigenpairs feed two matrices. Pair 1, eigenvalue 3.5 with eigenvector (minus 1, 1) over root 2, gives column 1 of P and entry 1 of D. Pair 2, eigenvalue 1.5 with (1, 1) over root 2, gives column 2 of P and entry 2 of D.">
  <style>.pairs-br { fill: none; stroke: var(--fg); } .pairs-hl { fill: var(--surface); stroke: var(--accent); } .pairs-u1 { fill: none; stroke: var(--accent); stroke-width: 2; } .pairs-u2 { fill: none; stroke: var(--muted); stroke-width: 1.5; } .pairs-head { fill: var(--accent); } .pairs-lamf { fill: none; stroke: var(--fg); stroke-width: 1.2; stroke-linecap: round; } .pairs-lamn { fill: none; stroke: var(--muted); stroke-width: 1.2; stroke-linecap: round; }</style>
  <defs><marker id="pairs-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="pairs-arrowa" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="pairs-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="pairs-hl" x="8" y="24" width="136" height="50" rx="4"/>
  <rect class="fig-box" x="156" y="24" width="136" height="50" rx="4"/>
  <text class="fig-note" x="56.2" y="16.0" xml:space="preserve">pair 1</text>
  <text class="fig-note" x="204.2" y="16.0" xml:space="preserve">pair 2</text>
  <path class="pairs-lamf" d="M53.9 35.8 Q55.9 35.4 56.5 38.0 L58.3 44.0 M56.1 39.2 L53.7 44.0"/>
  <text class="fig-text" x="52.9" y="44.0" xml:space="preserve">  = 3.5</text>
  <path class="pairs-lamf" d="M95.8 59.4 L97.3 58.6 L99.2 63.0 L101.4 53.4 H108.8"/>
  <text class="fig-text" x="43.0" y="63.0" xml:space="preserve">(−1, 1)/ 2</text>
  <path class="pairs-lamn" d="M201.9 35.8 Q203.9 35.4 204.5 38.0 L206.3 44.0 M204.1 39.2 L201.7 44.0"/>
  <text class="fig-note" x="200.9" y="44.0" xml:space="preserve">  = 1.5</text>
  <path class="pairs-lamn" d="M240.5 59.4 L242.0 58.6 L243.9 63.0 L246.1 53.4 H253.5"/>
  <text class="fig-note" x="194.3" y="63.0" xml:space="preserve">(1, 1)/ 2</text>
  <path class="pairs-u1" d="M46 74 V129" marker-end="url(#pairs-arrowa)"/>
  <path class="pairs-u1" d="M120 74 V88 H202 V129" marker-end="url(#pairs-arrowa)"/>
  <path class="pairs-u2" d="M180 74 V102 H98 V129" marker-end="url(#pairs-arrow)"/>
  <path class="pairs-u2" d="M254 74 V129" marker-end="url(#pairs-arrow)"/>
  <rect class="pairs-hl" x="24.0" y="136.0" width="44" height="34" rx="4"/>
  <path class="pairs-lamf" d="M49.3 144.4 L50.8 143.6 L52.7 148.0 L54.9 138.4 H62.3"/>
  <text class="fig-text" x="29.5" y="148.0" xml:space="preserve">−1/ 2</text>
  <path class="pairs-lamf" d="M46.0 161.4 L47.5 160.6 L49.4 165.0 L51.6 155.4 H59.0"/>
  <text class="fig-text" x="32.8" y="165.0" xml:space="preserve">1/ 2</text>
  <path class="pairs-lamf" d="M98.0 144.4 L99.5 143.6 L101.4 148.0 L103.6 138.4 H111.0"/>
  <text class="fig-text" x="84.8" y="148.0" xml:space="preserve">1/ 2</text>
  <path class="pairs-lamf" d="M98.0 161.4 L99.5 160.6 L101.4 165.0 L103.6 155.4 H111.0"/>
  <text class="fig-text" x="84.8" y="165.0" xml:space="preserve">1/ 2</text>
  <path class="pairs-br" d="M24 135 H20 V171 H24 M120 135 H124 V171 H120"/>
  <rect class="pairs-hl" x="182" y="136" width="40" height="16" rx="4"/>
  <text class="fig-text" x="192.1" y="148.0" xml:space="preserve">3.5</text>
  <text class="fig-text" x="198.7" y="165.0" xml:space="preserve">0</text>
  <text class="fig-text" x="250.7" y="148.0" xml:space="preserve">0</text>
  <text class="fig-text" x="244.1" y="165.0" xml:space="preserve">1.5</text>
  <path class="pairs-br" d="M180 135 H176 V171 H180 M276 135 H280 V171 H276"/>
  <text class="fig-text" x="68.7" y="188.0" xml:space="preserve">P</text>
  <text class="fig-text" x="224.7" y="188.0" xml:space="preserve">D</text>
</svg>
```

```html figure=solve
<svg viewBox="0 0 300 204" role="img" aria-label="Three panels. a: the square of 2.5 minus lambda is 1, so 2.5 minus lambda is 1 or minus 1, and lambda is 1.5 or 3.5. b: A minus 3.5 I has every entry minus 1, so x1 plus x2 is 0, giving (minus 1, 1) over root 2. c: A minus 1.5 I has rows 1, minus 1 and minus 1, 1, so x1 equals x2, giving (1, 1) over root 2.">
  <style>.solve-br { fill: none; stroke: var(--fg); } .solve-head { fill: var(--accent); } .solve-lamf { fill: none; stroke: var(--fg); stroke-width: 1.2; stroke-linecap: round; } .solve-lamn { fill: none; stroke: var(--muted); stroke-width: 1.2; stroke-linecap: round; }</style>
  <text class="fig-note" x="8.0" y="20.0" xml:space="preserve">a  eigenvalues</text>
  <path class="solve-lamn" d="M48.6 37.8 Q50.6 37.4 51.2 40.0 L53.0 46.0 M50.8 41.2 L48.4 46.0"/>
  <text class="fig-note" x="8.0" y="46.0" xml:space="preserve">2.5 −   = ±1</text>
  <path class="solve-lamf" d="M201.0 37.8 Q203.0 37.4 203.6 40.0 L205.4 46.0 M203.2 41.2 L200.8 46.0"/>
  <text class="fig-text" x="200.0" y="46.0" xml:space="preserve">  = 3.5, 1.5</text>
  <path class="fig-line" d="M8 70 H292"/>
  <text class="fig-note" x="8.0" y="86.0" xml:space="preserve">b  eigenvector for 3.5</text>
  <text class="fig-note" x="8.0" y="115.0" xml:space="preserve">A − 3.5I =</text>
  <text class="fig-note" x="92.4" y="106.0" xml:space="preserve">−1</text>
  <text class="fig-note" x="92.4" y="123.0" xml:space="preserve">−1</text>
  <text class="fig-note" x="122.4" y="106.0" xml:space="preserve">−1</text>
  <text class="fig-note" x="122.4" y="123.0" xml:space="preserve">−1</text>
  <path class="solve-br" d="M88 93 H84 V129 H88 M140 93 H144 V129 H140"/>
  <path class="solve-lamf" d="M252.8 111.4 L254.3 110.6 L256.2 115.0 L258.4 105.4 H265.8"/>
  <text class="fig-text" x="200.0" y="115.0" xml:space="preserve">(−1, 1)/ 2</text>
  <defs><marker id="solve-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="solve-arrowa" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="solve-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M8 136 H292"/>
  <text class="fig-note" x="8.0" y="152.0" xml:space="preserve">c  eigenvector for 1.5</text>
  <text class="fig-note" x="8.0" y="181.0" xml:space="preserve">A − 1.5I =</text>
  <text class="fig-note" x="95.7" y="172.0" xml:space="preserve">1</text>
  <text class="fig-note" x="92.4" y="189.0" xml:space="preserve">−1</text>
  <text class="fig-note" x="122.4" y="172.0" xml:space="preserve">−1</text>
  <text class="fig-note" x="125.7" y="189.0" xml:space="preserve">1</text>
  <path class="solve-br" d="M88 159 H84 V195 H88 M140 159 H144 V195 H140"/>
  <path class="solve-lamf" d="M246.2 177.4 L247.7 176.6 L249.6 181.0 L251.8 171.4 H259.2"/>
  <text class="fig-text" x="200.0" y="181.0" xml:space="preserve">(1, 1)/ 2</text>
  <path class="fig-line" d="M156 42 H190" marker-end="url(#solve-arrow)"/>
  <path class="fig-line" d="M156 111 H190" marker-end="url(#solve-arrow)"/>
  <path class="fig-line" d="M156 177 H190" marker-end="url(#solve-arrow)"/>
</svg>
```

```html figure=back
<svg viewBox="0 0 300 204" role="img" aria-label="Three panels. a: P is 1 over root 2 times the matrix with rows minus 1, 1 and 1, 1, and here P inverse is the same matrix. b: P D is 1 over root 2 times rows minus 3.5, 1.5 and 3.5, 1.5: each column of P times its eigenvalue. c: P D P inverse has rows 2.5, minus 1 and minus 1, 2.5, which is A.">
  <style>.back-br { fill: none; stroke: var(--fg); } .back-lamn { fill: none; stroke: var(--muted); stroke-width: 1.2; stroke-linecap: round; }</style>
  <text class="fig-note" x="8.0" y="20.0" xml:space="preserve">a  P, and here also P<tspan dy="-4">−1</tspan></text>
  <path class="back-lamn" d="M47.6 45.4 L49.1 44.6 L51.0 49.0 L53.2 39.4 H60.6"/>
  <text class="fig-note" x="8.0" y="49.0" xml:space="preserve">P = 1/ 2</text>
  <text class="fig-text" x="97.4" y="40.0" xml:space="preserve">−1</text>
  <text class="fig-text" x="100.7" y="57.0" xml:space="preserve">1</text>
  <text class="fig-text" x="140.7" y="40.0" xml:space="preserve">1</text>
  <text class="fig-text" x="140.7" y="57.0" xml:space="preserve">1</text>
  <path class="back-br" d="M88 27 H84 V63 H88 M160 27 H164 V63 H160"/>
  <path class="fig-line" d="M8 70 H292"/>
  <text class="fig-note" x="8.0" y="86.0" xml:space="preserve">b  scale the columns of P</text>
  <path class="back-lamn" d="M54.2 111.4 L55.7 110.6 L57.6 115.0 L59.8 105.4 H67.2"/>
  <text class="fig-note" x="8.0" y="115.0" xml:space="preserve">PD = 1/ 2</text>
  <text class="fig-text" x="90.8" y="106.0" xml:space="preserve">−3.5</text>
  <text class="fig-text" x="94.1" y="123.0" xml:space="preserve">3.5</text>
  <text class="fig-text" x="134.1" y="106.0" xml:space="preserve">1.5</text>
  <text class="fig-text" x="134.1" y="123.0" xml:space="preserve">1.5</text>
  <path class="back-br" d="M88 93 H84 V129 H88 M160 93 H164 V129 H160"/>
  <text class="fig-note" x="176.0" y="115.0" xml:space="preserve">×3.5 and ×1.5</text>
  <path class="fig-line" d="M8 136 H292"/>
  <text class="fig-note" x="8.0" y="152.0" xml:space="preserve">c  times P<tspan dy="-4">−1</tspan></text>
  <text class="fig-note" x="8.0" y="181.0" xml:space="preserve">PDP<tspan dy="-4">−1</tspan><tspan dy="4"> =</tspan></text>
  <text class="fig-text" x="94.1" y="172.0" xml:space="preserve">2.5</text>
  <text class="fig-text" x="97.4" y="189.0" xml:space="preserve">−1</text>
  <text class="fig-text" x="137.4" y="172.0" xml:space="preserve">−1</text>
  <text class="fig-text" x="134.1" y="189.0" xml:space="preserve">2.5</text>
  <path class="back-br" d="M88 159 H84 V195 H88 M160 159 H164 V195 H160"/>
  <text class="fig-text" x="176.0" y="181.0" xml:space="preserve">= A</text>
</svg>
```

```html figure=flip
<svg viewBox="0 0 300 252" role="img" aria-label="Four panels. 1: the unit circle with eigenvectors along (minus 1, 1) and (1, 1), and the mirror line at 67.5 degrees. 2: P inverse flips them onto the horizontal and vertical axes. 3: D stretches the horizontal axis by 3.5 and the vertical by 1.5, giving an ellipse. 4: P flips back, so the ellipse has its long half-axis, 3.5, along (minus 1, 1) and its short half-axis, 1.5, along (1, 1).">
  <style>.flip-shape { fill: var(--surface); stroke: var(--fg); stroke-width: 1.5; } .flip-u1 { fill: none; stroke: var(--accent); stroke-width: 2; } .flip-u2 { fill: none; stroke: var(--muted); stroke-width: 1.5; } .flip-head { fill: var(--accent); }</style>
  <defs><marker id="flip-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="flip-arrowa" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="flip-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="9.0" y="20.0" xml:space="preserve">1  start</text>
  <path class="fig-line" d="M9 76 H141 M75 28 V124" stroke-dasharray="2 3"/>
  <path class="flip-shape" d="M58.0 76.0 A17.0 17.0 0 1 1 92.0 76.0 A17.0 17.0 0 1 1 58.0 76.0 z"/>
  <path class="fig-line" d="M57.4 118.5 L92.6 33.5"/>
  <path class="flip-u1" d="M75 76 L63.0 64.0" marker-end="url(#flip-arrowa)"/>
  <path class="flip-u2" d="M75 76 L87.0 64.0" marker-end="url(#flip-arrow)"/>
  <text class="fig-text" x="17.4" y="58.0" xml:space="preserve">(−1,1)</text>
  <text class="fig-note" x="93.0" y="64.0" xml:space="preserve">(1,1)</text>
  <text class="fig-note" x="97.0" y="41.0" xml:space="preserve">mirror</text>
  <text class="fig-note" x="159.0" y="20.0" xml:space="preserve">2  P<tspan dy="-4">−1</tspan><tspan dy="4">: flip</tspan></text>
  <path class="fig-line" d="M159 76 H291 M225 28 V124" stroke-dasharray="2 3"/>
  <path class="flip-shape" d="M208.0 76.0 A17.0 17.0 0 1 1 242.0 76.0 A17.0 17.0 0 1 1 208.0 76.0 z"/>
  <path class="flip-u1" d="M225 76 L242.0 76.0" marker-end="url(#flip-arrowa)"/>
  <path class="flip-u2" d="M225 76 L225.0 59.0" marker-end="url(#flip-arrow)"/>
  <text class="fig-note" x="9.0" y="142.0" xml:space="preserve">3  D: ×3.5, ×1.5</text>
  <path class="fig-line" d="M9 198 H141 M75 150 V246" stroke-dasharray="2 3"/>
  <path class="flip-shape" d="M15.5 198.0 A59.5 25.5 0 1 1 134.5 198.0 A59.5 25.5 0 1 1 15.5 198.0 z"/>
  <path class="flip-u1" d="M75 198 L134.5 198.0" marker-end="url(#flip-arrowa)"/>
  <path class="flip-u2" d="M75 198 L75.0 172.5" marker-end="url(#flip-arrow)"/>
  <text class="fig-text" x="159.0" y="142.0" xml:space="preserve">4  P: flip back</text>
  <path class="fig-line" d="M159 198 H291 M225 150 V246" stroke-dasharray="2 3"/>
  <path class="flip-shape" d="M182.9 155.9 A59.5 25.5 45 1 1 267.1 240.1 A59.5 25.5 45 1 1 182.9 155.9 z"/>
  <path class="flip-u1" d="M225 198 L182.9 155.9" marker-end="url(#flip-arrowa)"/>
  <path class="flip-u2" d="M225 198 L243.0 180.0" marker-end="url(#flip-arrow)"/>
  <text class="fig-text" x="155.2" y="168.0" xml:space="preserve">3.5</text>
  <text class="fig-note" x="247.0" y="178.0" xml:space="preserve">1.5</text>
</svg>
```

```html figure=cancel
<svg viewBox="0 0 300 168" role="img" aria-label="A squared written as six factors in a row: P, D, P inverse, P, D, P inverse. The middle P inverse and P multiply to I and drop out. The two D factors meet and become D squared, leaving P, D squared, P inverse.">
  <style>.cancel-hl { fill: var(--surface); stroke: var(--accent); } .cancel-head { fill: var(--accent); }</style>
  <defs><marker id="cancel-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="cancel-arrowa" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="cancel-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="74.7" y="16.0" xml:space="preserve">A</text>
  <text class="fig-note" x="218.7" y="16.0" xml:space="preserve">A</text>
  <path class="fig-line" d="M10.0 28 V22 H146.0 V28 M154.0 28 V22 H290.0 V28"/>
  <rect class="fig-box" x="10.0" y="34" width="40" height="28" rx="4"/>
  <text class="fig-text" x="26.7" y="52.0" xml:space="preserve">P</text>
  <rect class="fig-box" x="58.0" y="34" width="40" height="28" rx="4"/>
  <text class="fig-text" x="74.7" y="52.0" xml:space="preserve">D</text>
  <rect class="cancel-hl" x="106.0" y="34" width="40" height="28" rx="4"/>
  <text class="fig-text" x="116.1" y="52.0" xml:space="preserve">P<tspan dy="-4">−1</tspan></text>
  <rect class="cancel-hl" x="154.0" y="34" width="40" height="28" rx="4"/>
  <text class="fig-text" x="170.7" y="52.0" xml:space="preserve">P</text>
  <rect class="fig-box" x="202.0" y="34" width="40" height="28" rx="4"/>
  <text class="fig-text" x="218.7" y="52.0" xml:space="preserve">D</text>
  <rect class="fig-box" x="250.0" y="34" width="40" height="28" rx="4"/>
  <text class="fig-text" x="260.1" y="52.0" xml:space="preserve">P<tspan dy="-4">−1</tspan></text>
  <path class="fig-line" d="M106.0 68 V74 H194.0 V68"/>
  <text class="fig-text" x="123.6" y="90.0" xml:space="preserve">P<tspan dy="-4">−1</tspan><tspan dy="4">P = I</tspan></text>
  <path class="fig-line" d="M150.0 98 V118" marker-end="url(#cancel-arrow)"/>
  <text class="fig-note" x="41.6" y="138.0" xml:space="preserve">A<tspan dy="-4">2</tspan><tspan dy="4"> =</tspan></text>
  <rect class="fig-box" x="78.0" y="120" width="40" height="28" rx="4"/>
  <text class="fig-text" x="94.7" y="138.0" xml:space="preserve">P</text>
  <rect class="fig-box" x="126.0" y="120" width="48" height="28" rx="4"/>
  <text class="fig-text" x="143.4" y="138.0" xml:space="preserve">D<tspan dy="-4">2</tspan></text>
  <rect class="fig-box" x="182.0" y="120" width="40" height="28" rx="4"/>
  <text class="fig-text" x="192.1" y="138.0" xml:space="preserve">P<tspan dy="-4">−1</tspan></text>
</svg>
```

```html figure=takeover
<svg viewBox="0 0 300 150" role="img" aria-label="The unit circle under A, A squared and A cubed, each drawn so that its long axis has the same length. The long axis stays on the line through (minus 1, 1) and the ellipse gets thinner: long to short is 2.3, then 5.4, then 12.7. The image of (1, 0) moves towards that line, at 22, 35 and 40 degrees below the horizontal axis.">
  <style>.takeover-shape { fill: var(--surface); stroke: var(--fg); stroke-width: 1.5; } .takeover-u1 { fill: none; stroke: var(--accent); stroke-width: 2; } .takeover-head { fill: var(--accent); }</style>
  <defs><marker id="takeover-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="takeover-arrowa" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="takeover-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="48.7" y="18.0" xml:space="preserve">A</text>
  <path class="fig-line" d="M8 72 H96 M52 28 V116" stroke-dasharray="2 3"/>
  <path class="takeover-shape" d="M20.9 40.9 A44.0 18.9 45 1 1 83.1 103.1 A44.0 18.9 45 1 1 20.9 40.9 z"/>
  <path class="takeover-u1" d="M52 72 L83.4 84.6" marker-end="url(#takeover-arrowa)"/>
  <text class="fig-note" x="25.6" y="138.0" xml:space="preserve">2.3 to 1</text>
  <text class="fig-text" x="143.4" y="18.0" xml:space="preserve">A<tspan dy="-4">2</tspan></text>
  <path class="fig-line" d="M106 72 H194 M150 28 V116" stroke-dasharray="2 3"/>
  <path class="takeover-shape" d="M118.9 40.9 A44.0 8.1 45 1 1 181.1 103.1 A44.0 8.1 45 1 1 118.9 40.9 z"/>
  <path class="takeover-u1" d="M150 72 L176.0 90.0" marker-end="url(#takeover-arrowa)"/>
  <text class="fig-note" x="123.6" y="138.0" xml:space="preserve">5.4 to 1</text>
  <text class="fig-text" x="241.4" y="18.0" xml:space="preserve">A<tspan dy="-4">3</tspan></text>
  <path class="fig-line" d="M204 72 H292 M248 28 V116" stroke-dasharray="2 3"/>
  <path class="takeover-shape" d="M216.9 40.9 A44.0 3.5 45 1 1 279.1 103.1 A44.0 3.5 45 1 1 216.9 40.9 z"/>
  <path class="takeover-u1" d="M248 72 L271.7 92.3" marker-end="url(#takeover-arrowa)"/>
  <text class="fig-note" x="218.3" y="138.0" xml:space="preserve">12.7 to 1</text>
</svg>
```
