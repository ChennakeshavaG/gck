## Figures

```html figure=trace
<svg viewBox="0 0 300 132" role="img" aria-label="Left: the 3 by 3 matrix with rows 2, 7, 1; 0, 5, 4; 6, 3, minus 1. Its diagonal entries 2, 5 and minus 1 are boxed, and the trace is 2 plus 5 minus 1, which is 6. Right: the 2 by 3 matrix with rows 1, 2, 3; 4, 5, 6. It is not square, its diagonal does not end in a corner, and it has no trace.">
  <style>.trace-hl { fill: var(--surface); stroke: var(--accent); } .trace-br { fill: none; stroke: var(--fg); } .trace-off { fill: none; stroke: var(--muted); stroke-dasharray: 3 3; }</style>
  <text class="fig-note" x="8" y="16">square, 3 × 3</text>
  <rect class="trace-hl" x="17" y="29" width="26" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="30" y="42" text-anchor="middle" xml:space="preserve">2</text>
  <text class="fig-note" x="58" y="42" text-anchor="middle" xml:space="preserve">7</text>
  <text class="fig-note" x="86" y="42" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-note" x="30" y="60" text-anchor="middle" xml:space="preserve">0</text>
  <rect class="trace-hl" x="45" y="47" width="26" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="58" y="60" text-anchor="middle" xml:space="preserve">5</text>
  <text class="fig-note" x="86" y="60" text-anchor="middle" xml:space="preserve">4</text>
  <text class="fig-note" x="30" y="78" text-anchor="middle" xml:space="preserve">6</text>
  <text class="fig-note" x="58" y="78" text-anchor="middle" xml:space="preserve">3</text>
  <rect class="trace-hl" x="73" y="65" width="26" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="86" y="78" text-anchor="middle" xml:space="preserve">−1</text>
  <path class="trace-br" d="M16 29 H12 V83 H16 M100 29 H104 V83 H100"/>
  <text class="fig-text" x="8" y="118">tr = 2 + 5 − 1 = 6</text>
  <text class="fig-note" x="170" y="16">2 × 3, not square</text>
  <text class="fig-note" x="192" y="42" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-note" x="220" y="42" text-anchor="middle" xml:space="preserve">2</text>
  <text class="fig-note" x="248" y="42" text-anchor="middle" xml:space="preserve">3</text>
  <text class="fig-note" x="192" y="60" text-anchor="middle" xml:space="preserve">4</text>
  <text class="fig-note" x="220" y="60" text-anchor="middle" xml:space="preserve">5</text>
  <text class="fig-note" x="248" y="60" text-anchor="middle" xml:space="preserve">6</text>
  <path class="trace-br" d="M178 29 H174 V65 H178 M262 29 H266 V65 H262"/>
  <rect class="trace-off" x="179" y="29" width="26" height="18" rx="4" pointer-events="none"/>
  <rect class="trace-off" x="207" y="47" width="26" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="170" y="118">no trace</text>
  </svg>
```

```html figure=trab
<svg viewBox="0 0 300 240" role="img" aria-label="A is 2 by 3 with rows 1, 2, 0 and 0, 1, 3. B is 3 by 2 with rows 1, 0; 2, 1; 0, 1. AB is 2 by 2 with rows 5, 2 and 2, 4, trace 9. BA is 3 by 3 with rows 1, 2, 0; 2, 5, 3; 0, 1, 3, trace 9. The two products differ in size and their traces are equal.">
  <style>.trab-hl { fill: var(--surface); stroke: var(--accent); } .trab-br { fill: none; stroke: var(--fg); }</style>
  <text class="fig-note" x="8" y="16">A, 2 × 3</text>
  <text class="fig-note" x="25" y="40" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-note" x="51" y="40" text-anchor="middle" xml:space="preserve">2</text>
  <text class="fig-note" x="77" y="40" text-anchor="middle" xml:space="preserve">0</text>
  <text class="fig-note" x="25" y="58" text-anchor="middle" xml:space="preserve">0</text>
  <text class="fig-note" x="51" y="58" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-note" x="77" y="58" text-anchor="middle" xml:space="preserve">3</text>
  <path class="trab-br" d="M12 27 H8 V63 H12 M90 27 H94 V63 H90"/>
  <text class="fig-note" x="170" y="16">B, 3 × 2</text>
  <text class="fig-note" x="187" y="40" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-note" x="213" y="40" text-anchor="middle" xml:space="preserve">0</text>
  <text class="fig-note" x="187" y="58" text-anchor="middle" xml:space="preserve">2</text>
  <text class="fig-note" x="213" y="58" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-note" x="187" y="76" text-anchor="middle" xml:space="preserve">0</text>
  <text class="fig-note" x="213" y="76" text-anchor="middle" xml:space="preserve">1</text>
  <path class="trab-br" d="M174 27 H170 V81 H174 M226 27 H230 V81 H226"/>
  <path class="fig-line" d="M8 100 H292"/>
  <text class="fig-text" x="8" y="120">AB, 2 × 2</text>
  <rect class="trab-hl" x="13" y="131" width="24" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="25" y="144" text-anchor="middle" xml:space="preserve">5</text>
  <text class="fig-note" x="51" y="144" text-anchor="middle" xml:space="preserve">2</text>
  <text class="fig-note" x="25" y="162" text-anchor="middle" xml:space="preserve">2</text>
  <rect class="trab-hl" x="39" y="149" width="24" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="51" y="162" text-anchor="middle" xml:space="preserve">4</text>
  <path class="trab-br" d="M12 131 H8 V167 H12 M64 131 H68 V167 H64"/>
  <text class="fig-note" x="8" y="200">tr(AB)</text>
  <text class="fig-text" x="8" y="218">5 + 4 = 9</text>
  <text class="fig-text" x="170" y="120">BA, 3 × 3</text>
  <rect class="trab-hl" x="175" y="131" width="24" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="187" y="144" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-note" x="213" y="144" text-anchor="middle" xml:space="preserve">2</text>
  <text class="fig-note" x="239" y="144" text-anchor="middle" xml:space="preserve">0</text>
  <text class="fig-note" x="187" y="162" text-anchor="middle" xml:space="preserve">2</text>
  <rect class="trab-hl" x="201" y="149" width="24" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="213" y="162" text-anchor="middle" xml:space="preserve">5</text>
  <text class="fig-note" x="239" y="162" text-anchor="middle" xml:space="preserve">3</text>
  <text class="fig-note" x="187" y="180" text-anchor="middle" xml:space="preserve">0</text>
  <text class="fig-note" x="213" y="180" text-anchor="middle" xml:space="preserve">1</text>
  <rect class="trab-hl" x="227" y="167" width="24" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="239" y="180" text-anchor="middle" xml:space="preserve">3</text>
  <path class="trab-br" d="M174 131 H170 V185 H174 M252 131 H256 V185 H252"/>
  <text class="fig-note" x="170" y="200">tr(BA)</text>
  <text class="fig-text" x="170" y="218">1 + 5 + 3 = 9</text>
  </svg>
```

```html figure=uv
<svg viewBox="0 0 300 300" role="img" aria-label="Two plots on the same axes. Top: u is (minus 1, 1), in the second quadrant; A u is (minus 5, minus 1), in the third quadrant, pointing a different way. Bottom: v is (2, 1); A v is (4, 2), on the same line through the origin as v and twice as long.">
  <style>.uv-old { fill: none; stroke: var(--muted); stroke-width: 1.5; } .uv-new { fill: none; stroke: var(--accent); stroke-width: 2.5; } .uv-line { fill: none; stroke: var(--muted); stroke-dasharray: 3 4; } .uv-ah { fill: var(--accent); } .uv-ahm { fill: var(--muted); }</style>
  <defs><marker id="uv-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="uv-ah" d="M0 0 L8 4 L0 8 z"/></marker><marker id="uv-arrowm" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="uv-ahm" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M20 80 H262 M152 14 V124"/>
  <path class="fig-line" d="M20 80 v3 M42 80 v3 M64 80 v3 M86 80 v3 M108 80 v3 M130 80 v3 M174 80 v3 M196 80 v3 M218 80 v3 M240 80 v3 M262 80 v3 M152 124 h-3 M152 102 h-3 M152 58 h-3 M152 36 h-3 M152 14 h-3"/>
  <text class="fig-note" x="42" y="74" text-anchor="middle">−5</text>
  <text class="fig-note" x="240" y="74" text-anchor="middle">4</text>
  <text class="fig-note" x="146" y="40" text-anchor="end">2</text>
  <path class="uv-old" d="M152 80 L130 58" marker-end="url(#uv-arrowm)"/>
  <path class="uv-new" d="M152 80 L42 102" marker-end="url(#uv-arrow)"/>
  <text class="fig-text" x="126" y="52" text-anchor="end">u = (−1, 1)</text>
  <text class="fig-text" x="44" y="118">Au = (−5, −1)</text>
  <text class="fig-note" x="178" y="40">turned to a</text>
  <text class="fig-note" x="178" y="54">new direction</text>
  <path class="fig-line" d="M20 228 H262 M152 162 V272"/>
  <path class="fig-line" d="M20 228 v3 M42 228 v3 M64 228 v3 M86 228 v3 M108 228 v3 M130 228 v3 M174 228 v3 M196 228 v3 M218 228 v3 M240 228 v3 M262 228 v3 M152 272 h-3 M152 250 h-3 M152 206 h-3 M152 184 h-3 M152 162 h-3"/>
  <text class="fig-note" x="42" y="242" text-anchor="middle">−5</text>
  <text class="fig-note" x="240" y="242" text-anchor="middle">4</text>
  <text class="fig-note" x="146" y="188" text-anchor="end">2</text>
  <path class="uv-line" d="M64 272 L262 173"/>
  <path class="uv-new" d="M152 228 L240 184" marker-end="url(#uv-arrow)"/>
  <path class="uv-old" d="M152 228 L196 206" marker-end="url(#uv-arrowm)"/>
  <text class="fig-text" x="198" y="222">v = (2, 1)</text>
  <text class="fig-text" x="234" y="176" text-anchor="end">Av = (4, 2) = 2v</text>
  <text class="fig-note" x="22" y="188">same line,</text>
  <text class="fig-note" x="22" y="202">twice as long</text>
  <path class="fig-line" d="M8 150 H292"/>
  </svg>
```

```html figure=line
<svg viewBox="0 0 300 92" role="img" aria-label="The line through 0 and v, laid flat. Marked on it: minus v, 0, 0.3 v, v and 2 v. 10 v is further along the same line, off the drawing. A multiplier above 1 stretches v, between 0 and 1 shrinks it, and a negative one turns it to point the opposite way along the same line.">
  <style>.line-l { fill: none; stroke: var(--muted); } .line-pt { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .line-v { fill: var(--accent); } .line-ah { fill: var(--muted); }</style>
  <defs><marker id="line-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="line-ah" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="line-l" d="M12 54 H288" marker-end="url(#line-arrow)"/>
  <circle class="line-pt" cx="50" cy="54" r="3.5"/>
  <text class="fig-text" x="50" y="40" text-anchor="middle">−v</text>
  <text class="fig-note" x="50" y="76" text-anchor="middle">flipped</text>
  <path class="fig-line" d="M110 48 V60"/>
  <text class="fig-text" x="110" y="40" text-anchor="middle">0</text>
  <circle class="line-pt" cx="128" cy="54" r="3.5"/>
  <text class="fig-text" x="128" y="40" text-anchor="middle">0.3v</text>
  <text class="fig-note" x="128" y="76" text-anchor="middle">shrunk</text>
  <circle class="line-v" cx="170" cy="54" r="4"/>
  <text class="fig-text" x="170" y="40" text-anchor="middle">v</text>
  <circle class="line-pt" cx="230" cy="54" r="3.5"/>
  <text class="fig-text" x="230" y="40" text-anchor="middle">2v</text>
  <text class="fig-note" x="230" y="76" text-anchor="middle">stretched</text>
  <text class="fig-note" x="288" y="40" text-anchor="end">10v: off</text>
  <text class="fig-note" x="288" y="76" text-anchor="end">this way</text>
  </svg>
```

```html figure=fork
<svg viewBox="0 0 300 236" role="img" aria-label="The homogeneous system (A minus lambda I) x equals 0 splits two ways. If the determinant of A minus lambda I is not 0, the rank is n and x equals 0 is the only solution, so there is no eigenvector. If the determinant is 0, the rank is less than n, there is a free variable, and there are non-zero solutions: eigenvectors.">
  <style>.fork-box { fill: var(--surface); stroke: var(--line); } .fork-yes { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .fork-ah { fill: var(--muted); } .fork-lams { fill: none; stroke: var(--fg); stroke-width: 1.1; } .fork-lamn { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <defs><marker id="fork-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fork-ah" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fork-box" x="80" y="8" width="140" height="26" rx="4"/>
  <text class="fig-text" x="150" y="25" text-anchor="middle" xml:space="preserve">(A −  I)x = 0</text><path class="fork-lams" d="M141.5 17 L145.7 25 M143.6 20.8 L141.1 25"/>
  <path class="fig-line" d="M120 34 L76 60" marker-end="url(#fork-arrow)"/>
  <path class="fig-line" d="M180 34 L224 60" marker-end="url(#fork-arrow)"/>
  <rect class="fork-box" x="8" y="62" width="132" height="26" rx="4"/>
  <text class="fig-note" x="74" y="79" text-anchor="middle" xml:space="preserve">det not 0</text>
  <rect class="fork-yes" x="160" y="62" width="132" height="26" rx="4"/>
  <text class="fig-text" x="226" y="79" text-anchor="middle" xml:space="preserve">det = 0</text>
  <path class="fig-line" d="M74 88 V104" marker-end="url(#fork-arrow)"/>
  <path class="fig-line" d="M226 88 V104" marker-end="url(#fork-arrow)"/>
  <rect class="fork-box" x="8" y="106" width="132" height="26" rx="4"/>
  <text class="fig-note" x="74" y="123" text-anchor="middle" xml:space="preserve">rank n</text>
  <rect class="fork-yes" x="160" y="106" width="132" height="26" rx="4"/>
  <text class="fig-text" x="226" y="123" text-anchor="middle" xml:space="preserve">rank below n</text>
  <path class="fig-line" d="M74 132 V148" marker-end="url(#fork-arrow)"/>
  <path class="fig-line" d="M226 132 V148" marker-end="url(#fork-arrow)"/>
  <rect class="fork-box" x="8" y="150" width="132" height="26" rx="4"/>
  <text class="fig-note" x="74" y="167" text-anchor="middle" xml:space="preserve">only x = 0</text>
  <rect class="fork-yes" x="160" y="150" width="132" height="26" rx="4"/>
  <text class="fig-text" x="226" y="167" text-anchor="middle" xml:space="preserve">a free variable</text>
  <path class="fig-line" d="M74 176 V192" marker-end="url(#fork-arrow)"/>
  <path class="fig-line" d="M226 176 V192" marker-end="url(#fork-arrow)"/>
  <rect class="fork-box" x="8" y="194" width="132" height="26" rx="4"/>
  <text class="fig-note" x="74" y="211" text-anchor="middle" xml:space="preserve">no eigenvector</text>
  <rect class="fork-yes" x="160" y="194" width="132" height="26" rx="4"/>
  <text class="fig-text" x="226" y="211" text-anchor="middle" xml:space="preserve">non-zero x</text>
  <text class="fig-text" x="226" y="226" text-anchor="middle">eigenvectors</text>
  </svg>
```

```html figure=eig
<svg viewBox="0 0 300 302" role="img" aria-label="Finding the eigenvalues of the matrix with every entry 1. Panel a: A minus lambda I has 1 minus lambda on the diagonal and 1 elsewhere. Panel b: its determinant, (1 minus lambda) squared minus 1, is set to 0. Panel c: (1 minus lambda) squared equals 1. Panel d: 1 minus lambda is 1 or minus 1. Panel e: lambda is 0 or 2, written in decreasing order as 2, 0.">
  <style>.eig-hl { fill: var(--surface); stroke: var(--accent); } .eig-br { fill: none; stroke: var(--fg); } .eig-box { fill: var(--surface); stroke: var(--accent); } .eig-lams { fill: none; stroke: var(--fg); stroke-width: 1.1; } .eig-lamn { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <text class="fig-note" x="8" y="14" xml:space="preserve">a  subtract   on the diagonal</text><path class="eig-lamn" d="M88.6 6 L92.8 14 M90.7 9.8 L88.2 14"/>
  <text class="fig-note" x="56" y="37" xml:space="preserve">A −  I =</text><path class="eig-lamn" d="M83.8 29 L88 37 M85.9 32.8 L83.4 37"/>
  <rect class="eig-hl" x="121.8" y="24" width="38" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="140.8" y="37" text-anchor="middle" xml:space="preserve">1 −  </text><path class="eig-lams" d="M152.1 29 L156.3 37 M154.2 32.8 L151.7 37"/>
  <text class="fig-note" x="180.8" y="37" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-note" x="140.8" y="55" text-anchor="middle" xml:space="preserve">1</text>
  <rect class="eig-hl" x="161.8" y="42" width="38" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="180.8" y="55" text-anchor="middle" xml:space="preserve">1 −  </text><path class="eig-lams" d="M192.1 47 L196.3 55 M194.2 50.8 L191.7 55"/>
  <path class="eig-br" d="M120.8 24 H116.8 V60 H120.8 M200.8 24 H204.8 V60 H200.8"/>
  <path class="fig-line" d="M8 68 H292"/>
  <text class="fig-note" x="8" y="90" xml:space="preserve">b  determinant = 0, by ad − bc</text>
  <rect class="eig-box" x="56" y="98" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="64" y="113" xml:space="preserve">(1 −  )² − 1 = 0</text><path class="eig-lams" d="M98.4 105 L102.6 113 M100.5 108.8 L98 113"/>
  <path class="fig-line" d="M8 126 H292"/>
  <text class="fig-note" x="8" y="148" xml:space="preserve">c  move the 1 across</text>
  <rect class="eig-box" x="56" y="156" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="64" y="171" xml:space="preserve">(1 −  )² = 1</text><path class="eig-lams" d="M98.4 163 L102.6 171 M100.5 166.8 L98 171"/>
  <path class="fig-line" d="M8 184 H292"/>
  <text class="fig-note" x="8" y="206" xml:space="preserve">d  square root: plus or minus</text>
  <rect class="eig-box" x="56" y="214" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="64" y="229" xml:space="preserve">1 −   = 1   or   1 −   = −1</text><path class="eig-lams" d="M91.8 221 L96 229 M93.9 224.8 L91.4 229 M204 221 L208.2 229 M206.1 224.8 L203.6 229"/>
  <path class="fig-line" d="M8 242 H292"/>
  <text class="fig-note" x="8" y="264" xml:space="preserve">e  solve, largest first</text>
  <rect class="eig-box" x="56" y="272" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="64" y="287" xml:space="preserve">  = 0 or 2, listed as 2, 0</text><path class="eig-lams" d="M65.4 279 L69.6 287 M67.5 282.8 L65 287"/>
  </svg>
```

```html figure=vec2
<svg viewBox="0 0 300 320" role="img" aria-label="The eigenvector for lambda equals 2. Panel a: A minus 2I has rows minus 1, 1 and 1, minus 1, and multiplies x to give 0. Panel b: adding row 1 to row 2 makes row 2 all zeros. Panel c: column 2 has no pivot, so x2 is free; put x2 equals k. Row 1 says minus x1 plus k equals 0, so x1 equals k. Panel d: x is k times (1, 1), so the eigenvector is (1, 1). Panel e: check, A times (1, 1) is (2, 2), which is 2 times (1, 1).">
  <style>.vec2-hl { fill: var(--surface); stroke: var(--accent); } .vec2-br { fill: none; stroke: var(--fg); } .vec2-box { fill: var(--surface); stroke: var(--accent); } .vec2-lams { fill: none; stroke: var(--fg); stroke-width: 1.1; } .vec2-lamn { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <text class="fig-note" x="8" y="14" xml:space="preserve">a  put   = 2: (A − 2I)x = 0</text><path class="vec2-lamn" d="M55.6 6 L59.8 14 M57.7 9.8 L55.2 14"/>
  <text class="fig-note" x="56" y="37" xml:space="preserve">A − 2I =</text>
  <text class="fig-text" x="140.8" y="37" text-anchor="middle" xml:space="preserve">−1</text>
  <text class="fig-text" x="180.8" y="37" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-text" x="140.8" y="55" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-text" x="180.8" y="55" text-anchor="middle" xml:space="preserve">−1</text>
  <path class="vec2-br" d="M120.8 24 H116.8 V60 H120.8 M200.8 24 H204.8 V60 H200.8"/>
  <path class="fig-line" d="M8 68 H292"/>
  <text class="fig-note" x="8" y="90" xml:space="preserve">b  add row 1 to row 2</text>
  <rect class="vec2-hl" x="60" y="118" width="88" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="80" y="113" text-anchor="middle" xml:space="preserve">−1</text>
  <text class="fig-text" x="120" y="113" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-text" x="80" y="131" text-anchor="middle" xml:space="preserve">0</text>
  <text class="fig-text" x="120" y="131" text-anchor="middle" xml:space="preserve">0</text>
  <path class="vec2-br" d="M60 100 H56 V136 H60 M140 100 H144 V136 H140"/>
  <text class="fig-note" x="154" y="122">no pivot in col 2</text>
  <path class="fig-line" d="M8 144 H292"/>
  <text class="fig-note" x="8" y="166" xml:space="preserve">c  x<tspan dy="3">2</tspan><tspan dy="-3"> = k is free; row 1 gives</tspan></text>
  <rect class="vec2-box" x="56" y="174" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="64" y="189" xml:space="preserve">−x<tspan dy="3">1</tspan><tspan dy="-3"> + k = 0,  so  x</tspan><tspan dy="3">1</tspan><tspan dy="-3"> = k</tspan></text>
  <path class="fig-line" d="M8 202 H292"/>
  <text class="fig-note" x="8" y="224" xml:space="preserve">d  every solution</text>
  <rect class="vec2-box" x="56" y="232" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="64" y="247" xml:space="preserve">x = k(1, 1):  take (1, 1)</text>
  <path class="fig-line" d="M8 260 H292"/>
  <text class="fig-note" x="8" y="282" xml:space="preserve">e  check</text>
  <text class="fig-text" x="64" y="305" xml:space="preserve">A(1, 1) = (2, 2) = 2·(1, 1)</text>
  </svg>
```

```html figure=vec0
<svg viewBox="0 0 300 320" role="img" aria-label="The eigenvector for lambda equals 0. Panel a: A minus 0I is A itself, every entry 1. Panel b: subtracting row 1 from row 2 makes row 2 all zeros. Panel c: x2 is free; put x2 equals c. Row 1 says x1 plus c equals 0, so x1 equals minus c. Panel d: x is minus c times (1, minus 1), so the eigenvector is (1, minus 1). Panel e: check, A times (1, minus 1) is (0, 0), which is 0 times (1, minus 1).">
  <style>.vec0-hl { fill: var(--surface); stroke: var(--accent); } .vec0-br { fill: none; stroke: var(--fg); } .vec0-box { fill: var(--surface); stroke: var(--accent); } .vec0-lams { fill: none; stroke: var(--fg); stroke-width: 1.1; } .vec0-lamn { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <text class="fig-note" x="8" y="14" xml:space="preserve">a  put   = 0: A − 0I is A</text><path class="vec0-lamn" d="M55.6 6 L59.8 14 M57.7 9.8 L55.2 14"/>
  <text class="fig-note" x="56" y="37" xml:space="preserve">A − 0I =</text>
  <text class="fig-text" x="140.8" y="37" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-text" x="180.8" y="37" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-text" x="140.8" y="55" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-text" x="180.8" y="55" text-anchor="middle" xml:space="preserve">1</text>
  <path class="vec0-br" d="M120.8 24 H116.8 V60 H120.8 M200.8 24 H204.8 V60 H200.8"/>
  <path class="fig-line" d="M8 68 H292"/>
  <text class="fig-note" x="8" y="90" xml:space="preserve">b  subtract row 1 from row 2</text>
  <rect class="vec0-hl" x="60" y="118" width="88" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="80" y="113" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-text" x="120" y="113" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-text" x="80" y="131" text-anchor="middle" xml:space="preserve">0</text>
  <text class="fig-text" x="120" y="131" text-anchor="middle" xml:space="preserve">0</text>
  <path class="vec0-br" d="M60 100 H56 V136 H60 M140 100 H144 V136 H140"/>
  <text class="fig-note" x="154" y="122">no pivot in col 2</text>
  <path class="fig-line" d="M8 144 H292"/>
  <text class="fig-note" x="8" y="166" xml:space="preserve">c  x<tspan dy="3">2</tspan><tspan dy="-3"> = c is free; row 1 gives</tspan></text>
  <rect class="vec0-box" x="56" y="174" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="64" y="189" xml:space="preserve">x<tspan dy="3">1</tspan><tspan dy="-3"> + c = 0,  so  x</tspan><tspan dy="3">1</tspan><tspan dy="-3"> = −c</tspan></text>
  <path class="fig-line" d="M8 202 H292"/>
  <text class="fig-note" x="8" y="224" xml:space="preserve">d  every solution</text>
  <rect class="vec0-box" x="56" y="232" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="64" y="247" xml:space="preserve">x = −c(1, −1):  take (1, −1)</text>
  <path class="fig-line" d="M8 260 H292"/>
  <text class="fig-note" x="8" y="282" xml:space="preserve">e  check</text>
  <text class="fig-text" x="64" y="305" xml:space="preserve">A(1, −1) = (0, 0) = 0·(1, −1)</text>
  </svg>
```

```html figure=espace
<svg viewBox="0 0 300 236" role="img" aria-label="Two lines through the origin. E 2 is the line through (1, 1), where A doubles every vector: (1, 1) goes to (2, 2). E 0 is the line through (1, minus 1), where A sends every vector to 0. The two lines cross at the origin at a right angle.">
  <style>.espace-e2 { fill: none; stroke: var(--accent); stroke-width: 2.5; } .espace-e0 { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 6 4; } .espace-pt { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .espace-dot { fill: var(--fg); } .espace-ah { fill: var(--muted); } .espace-mv { fill: none; stroke: var(--muted); }</style>
  <defs><marker id="espace-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="espace-ah" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M46 112 H254 M150 13.2 V210.8"/>
  <text class="fig-note" x="254" y="106" text-anchor="end" xml:space="preserve">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="156" y="23.2" xml:space="preserve">x<tspan dy="3">2</tspan></text>
  <path class="espace-e2" d="M56.4 205.6 L243.6 18.4"/>
  <path class="espace-e0" d="M56.4 18.4 L243.6 205.6"/>
  <text class="fig-text" x="249.6" y="22.4" xml:space="preserve">E<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="249.6" y="209.6" xml:space="preserve">E<tspan dy="3">0</tspan></text>
  <path class="espace-mv" d="M181 91 M179.9 89.9 Q199.4 88.6 200.7 66.5" marker-end="url(#espace-arrow)"/>
  <circle class="espace-pt" cx="176" cy="86" r="3.5"/>
  <circle class="espace-pt" cx="202" cy="60" r="3.5"/>
  <text class="fig-note" x="168" y="82" text-anchor="end">(1, 1)</text>
  <text class="fig-note" x="194" y="56" text-anchor="end">(2, 2)</text>
  <path class="espace-mv" d="M179.9 138 Q173.4 117.2 155.2 114.6" marker-end="url(#espace-arrow)"/>
  <circle class="espace-pt" cx="176" cy="138" r="3.5"/>
  <text class="fig-note" x="184" y="130">(1, −1) to 0</text>
  <text class="fig-note" x="8" y="226.8" xml:space="preserve">E<tspan dy="3">2</tspan><tspan dy="-3">: doubled</tspan></text>
  <text class="fig-note" x="292" y="226.8" text-anchor="end" xml:space="preserve">E<tspan dy="3">0</tspan><tspan dy="-3">: sent to 0</tspan></text>
  </svg>
```
