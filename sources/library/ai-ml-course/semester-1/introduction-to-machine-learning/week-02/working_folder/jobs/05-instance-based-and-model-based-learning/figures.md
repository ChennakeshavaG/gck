## Figures

```html figure=ways
<svg viewBox="0 0 300 298" role="img" aria-label="Two rows, training on the left and answering on the right. Instance-based: in training the six samples are only stored; to answer, the new sample, a hollow dot labelled new, is compared with every stored sample, drawn as lines from it to each. An arrow leads from each training panel to its answering panel. Model-based: in training a line is found between the triangles and the squares; to answer, only the line is left, and the new sample is checked against it.">
  <defs><marker id="ways-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <style>.ways-mark { fill: var(--bg); stroke: var(--fg); } .ways-new { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; } .ways-edge { stroke-width: 1.5; } .ways-kept { stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-note" x="77" y="14" text-anchor="middle">training</text>
  <text class="fig-note" x="227" y="14" text-anchor="middle">answering</text>
  <text class="fig-text" x="8" y="34">instance-based</text>
  <text class="fig-note" x="110.4" y="34">keeps every sample</text>
  <rect class="fig-box" id="ways-p00" x="8" y="42" width="130" height="92" rx="4"/>
  <path class="ways-mark" d="M43 53 L47.5 61.6 L38.5 61.6 z"/>
  <path class="ways-mark" d="M53 73 L57.5 81.6 L48.5 81.6 z"/>
  <rect class="ways-mark" x="79" y="104" width="8" height="8"/>
  <path class="ways-mark" d="M73 63 L77.5 71.6 L68.5 71.6 z"/>
  <rect class="ways-mark" x="99" y="84" width="8" height="8"/>
  <rect class="ways-mark" x="109" y="104" width="8" height="8"/>
  <rect class="fig-box" id="ways-p01" x="162" y="42" width="130" height="92" rx="4"/>
  <path class="fig-line fig-focus" d="M217 88 L197 58 M217 88 L207 78 M217 88 L237 108 M217 88 L227 68 M217 88 L257 88 M217 88 L267 108"/>
  <path class="ways-mark" d="M197 53 L201.5 61.6 L192.5 61.6 z"/>
  <path class="ways-mark" d="M207 73 L211.5 81.6 L202.5 81.6 z"/>
  <rect class="ways-mark" x="233" y="104" width="8" height="8"/>
  <path class="ways-mark" d="M227 63 L231.5 71.6 L222.5 71.6 z"/>
  <rect class="ways-mark" x="253" y="84" width="8" height="8"/>
  <rect class="ways-mark" x="263" y="104" width="8" height="8"/>
  <circle class="ways-new" cx="217" cy="88" r="4"/>
  <text class="fig-note" x="211" y="104" text-anchor="end">new</text>
  <path class="fig-line" d="M140 88 H160" marker-end="url(#ways-arrow)" data-to="ways-p01"/>
  <text class="fig-note" x="73" y="148" text-anchor="middle">only stores</text>
  <text class="fig-note" x="227" y="148" text-anchor="middle">compares with all</text>
  <text class="fig-text" x="8" y="176">model-based</text>
  <text class="fig-note" x="90.6" y="176">keeps only the line</text>
  <rect class="fig-box" id="ways-p10" x="8" y="184" width="130" height="92" rx="4"/>
  <path class="fig-line fig-focus ways-edge" d="M33 270 L113 190"/>
  <path class="ways-mark" d="M43 195.1 L47.5 203.6 L38.5 203.6 z"/>
  <path class="ways-mark" d="M53 215.1 L57.5 223.6 L48.5 223.6 z"/>
  <rect class="ways-mark" x="79" y="246" width="8" height="8"/>
  <path class="ways-mark" d="M73 205.1 L77.5 213.6 L68.5 213.6 z"/>
  <rect class="ways-mark" x="99" y="226" width="8" height="8"/>
  <rect class="ways-mark" x="109" y="246" width="8" height="8"/>
  <rect class="fig-box" id="ways-p11" x="162" y="184" width="130" height="92" rx="4"/>
  <path class="ways-kept" d="M187 270 L267 190"/>
  <circle class="ways-new" cx="217" cy="230" r="4"/>
  <text class="fig-note" x="211" y="224" text-anchor="end">new</text>
  <path class="fig-line" d="M140 230 H160" marker-end="url(#ways-arrow)" data-to="ways-p11"/>
  <text class="fig-note" x="73" y="290" text-anchor="middle">finds the line</text>
  <text class="fig-note" x="227" y="290" text-anchor="middle">checks its side</text>
</svg>
```

```html figure=neighbours
<svg viewBox="0 0 300 232" role="img" aria-label="Six samples with feature 1 across and feature 2 up. Triangles A at (2, 7), B at (3, 5) and D at (5, 6); squares C at (6, 2), E at (8, 4) and F at (9, 2). The new sample, a hollow dot at (4, 4) labelled new, is joined to each by a line, and each is labelled with its distance to the new sample: A 3.61, B 1.41, C 2.83, D 2.24, E 4.00, F 5.39.">
  <style>.neighbours-mark { fill: var(--bg); stroke: var(--fg); } .neighbours-new { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M36 14 V196 H262"/>
  <path class="fig-line" d="M58 196 V200 M80 196 V200 M102 196 V200 M124 196 V200 M146 196 V200 M168 196 V200 M190 196 V200 M212 196 V200 M234 196 V200 M256 196 V200 M32 174 H36 M32 152 H36 M32 130 H36 M32 108 H36 M32 86 H36 M32 64 H36 M32 42 H36 M32 20 H36"/>
  <text class="fig-note" x="36" y="210" text-anchor="middle">0</text>
  <text class="fig-note" x="80" y="210" text-anchor="middle">2</text>
  <text class="fig-note" x="124" y="210" text-anchor="middle">4</text>
  <text class="fig-note" x="168" y="210" text-anchor="middle">6</text>
  <text class="fig-note" x="212" y="210" text-anchor="middle">8</text>
  <text class="fig-note" x="256" y="210" text-anchor="middle">10</text>
  <text class="fig-note" x="30" y="156" text-anchor="end">2</text>
  <text class="fig-note" x="30" y="112" text-anchor="end">4</text>
  <text class="fig-note" x="30" y="68" text-anchor="end">6</text>
  <text class="fig-note" x="30" y="24" text-anchor="end">8</text>
  <text class="fig-note" x="262" y="226" text-anchor="end">feature 1</text>
  <text class="fig-note" x="44" y="12">feature 2</text>
  <path class="fig-line fig-focus" d="M124 108 L80 42 M124 108 L102 86 M124 108 L168 152 M124 108 L146 64 M124 108 L212 108 M124 108 L234 152"/>
  <path class="neighbours-mark" d="M80 36.5 L85 46 L75 46 z"/>
  <path class="neighbours-mark" d="M102 80.5 L107 90 L97 90 z"/>
  <rect class="neighbours-mark" x="163.5" y="147.5" width="9" height="9"/>
  <path class="neighbours-mark" d="M146 58.5 L151 68 L141 68 z"/>
  <rect class="neighbours-mark" x="207.5" y="103.5" width="9" height="9"/>
  <rect class="neighbours-mark" x="229.5" y="147.5" width="9" height="9"/>
  <text class="fig-note" x="88" y="46">A</text>
  <text class="fig-text" x="98" y="46">3.61</text>
  <text class="fig-note" x="62" y="90" text-anchor="end">B</text>
  <text class="fig-text" x="92" y="90" text-anchor="end">1.41</text>
  <text class="fig-note" x="152" y="172" text-anchor="middle">C</text>
  <text class="fig-text" x="176" y="172" text-anchor="middle">2.83</text>
  <text class="fig-note" x="154" y="68">D</text>
  <text class="fig-text" x="164" y="68">2.24</text>
  <text class="fig-note" x="220" y="112">E</text>
  <text class="fig-text" x="230" y="112">4.00</text>
  <text class="fig-note" x="242" y="156">F</text>
  <text class="fig-text" x="252" y="156">5.39</text>
  <circle class="neighbours-new" cx="124" cy="108" r="4.5"/>
  <text class="fig-note" x="118" y="128" text-anchor="end">new (4, 4)</text>
</svg>
```

```html figure=vote
<svg viewBox="0 0 300 92" role="img" aria-label="The six samples placed along a line by their distance to the new sample, from 0 to 6: B 1.41, D 2.24, C 2.83, A 3.61, E 4.00, F 5.39. A dashed line after C marks off the three nearest, B, D and C, two triangles and a square; A, E and F get no vote.">
  <style>.vote-mark { fill: var(--bg); stroke: var(--fg); } .vote-near { fill: var(--accent); stroke: var(--accent); } .vote-cut { stroke-dasharray: 3 3; }</style>
  <path class="fig-line" d="M20 56 H284"/>
  <path class="fig-line" d="M20 56 V60 M64 56 V60 M108 56 V60 M152 56 V60 M196 56 V60 M240 56 V60 M284 56 V60"/>
  <text class="fig-note" x="20" y="72" text-anchor="middle">0</text>
  <text class="fig-note" x="64" y="72" text-anchor="middle">1</text>
  <text class="fig-note" x="108" y="72" text-anchor="middle">2</text>
  <text class="fig-note" x="152" y="72" text-anchor="middle">3</text>
  <text class="fig-note" x="196" y="72" text-anchor="middle">4</text>
  <text class="fig-note" x="240" y="72" text-anchor="middle">5</text>
  <text class="fig-note" x="284" y="72" text-anchor="middle">6</text>
  <text class="fig-note" x="284" y="88" text-anchor="end">distance to the new sample</text>
  <path class="fig-line vote-cut" d="M161.5 18 V56"/>
  <path class="vote-near" d="M82.2 38.5 L87.2 48 L77.2 48 z"/>
  <text class="fig-text" x="82.2" y="30" text-anchor="middle">B</text>
  <path class="vote-near" d="M118.4 38.5 L123.4 48 L113.4 48 z"/>
  <text class="fig-text" x="118.4" y="30" text-anchor="middle">D</text>
  <rect class="vote-near" x="140" y="39.5" width="9" height="9"/>
  <text class="fig-text" x="144.5" y="30" text-anchor="middle">C</text>
  <path class="vote-mark" d="M178.6 38.5 L183.6 48 L173.6 48 z"/>
  <text class="fig-note" x="178.6" y="30" text-anchor="middle">A</text>
  <rect class="vote-mark" x="191.5" y="39.5" width="9" height="9"/>
  <text class="fig-note" x="196" y="30" text-anchor="middle">E</text>
  <rect class="vote-mark" x="252.4" y="39.5" width="9" height="9"/>
  <text class="fig-note" x="256.9" y="30" text-anchor="middle">F</text>
  <text class="fig-text" x="113.3" y="14" text-anchor="middle">3 nearest</text>
  <text class="fig-note" x="217.8" y="14" text-anchor="middle">no vote</text>
</svg>
```

```html figure=boundary
<svg viewBox="0 0 300 232" role="img" aria-label="The same six samples and the new sample, a hollow dot at (4, 4), with a straight line from (1, 0) up to (9, 8). The triangles A, B and D and the new sample lie above and to the left of it, on the triangle side. The squares C, E and F lie below and to the right, on the square side.">
  <style>.boundary-mark { fill: var(--bg); stroke: var(--fg); } .boundary-new { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; } .boundary-edge { stroke-width: 1.5; }</style>
  <path class="fig-line" d="M36 14 V196 H262"/>
  <path class="fig-line" d="M58 196 V200 M80 196 V200 M102 196 V200 M124 196 V200 M146 196 V200 M168 196 V200 M190 196 V200 M212 196 V200 M234 196 V200 M256 196 V200 M32 174 H36 M32 152 H36 M32 130 H36 M32 108 H36 M32 86 H36 M32 64 H36 M32 42 H36 M32 20 H36"/>
  <text class="fig-note" x="36" y="210" text-anchor="middle">0</text>
  <text class="fig-note" x="80" y="210" text-anchor="middle">2</text>
  <text class="fig-note" x="124" y="210" text-anchor="middle">4</text>
  <text class="fig-note" x="168" y="210" text-anchor="middle">6</text>
  <text class="fig-note" x="212" y="210" text-anchor="middle">8</text>
  <text class="fig-note" x="256" y="210" text-anchor="middle">10</text>
  <text class="fig-note" x="30" y="156" text-anchor="end">2</text>
  <text class="fig-note" x="30" y="112" text-anchor="end">4</text>
  <text class="fig-note" x="30" y="68" text-anchor="end">6</text>
  <text class="fig-note" x="30" y="24" text-anchor="end">8</text>
  <text class="fig-note" x="262" y="226" text-anchor="end">feature 1</text>
  <text class="fig-note" x="44" y="12">feature 2</text>
  <path class="fig-line fig-focus boundary-edge" d="M58 196 L234 20"/>
  <text class="fig-text" x="240" y="24">boundary</text>
  <text class="fig-note" x="104" y="28">triangle side</text>
  <text class="fig-note" x="256" y="188" text-anchor="end">square side</text>
  <path class="boundary-mark" d="M80 36.5 L85 46 L75 46 z"/>
  <path class="boundary-mark" d="M102 80.5 L107 90 L97 90 z"/>
  <rect class="boundary-mark" x="163.5" y="147.5" width="9" height="9"/>
  <path class="boundary-mark" d="M146 58.5 L151 68 L141 68 z"/>
  <rect class="boundary-mark" x="207.5" y="103.5" width="9" height="9"/>
  <rect class="boundary-mark" x="229.5" y="147.5" width="9" height="9"/>
  <text class="fig-note" x="88" y="46">A</text>
  <text class="fig-note" x="94" y="90" text-anchor="end">B</text>
  <text class="fig-note" x="176" y="156">C</text>
  <text class="fig-note" x="154" y="68">D</text>
  <text class="fig-note" x="220" y="112">E</text>
  <text class="fig-note" x="242" y="156">F</text>
  <circle class="boundary-new" cx="124" cy="108" r="4.5"/>
  <text class="fig-note" x="118" y="128" text-anchor="end">new (4, 4)</text>
</svg>
```

```html figure=shapes
<svg viewBox="0 0 300 144" role="img" aria-label="Two panels with the same six samples, three triangles to the upper left and three squares to the lower right. Left, from a learning algorithm that draws straight lines: a straight boundary between them. Right, from one that draws curves: a curved boundary that also puts every sample on its own side, but runs lower on the left.">
  <style>.shapes-mark { fill: var(--bg); stroke: var(--fg); } .shapes-edge { stroke-width: 1.5; }</style>
  <rect class="fig-box" x="8" y="8" width="138" height="112" rx="4"/>
  <path class="fig-line fig-focus shapes-edge" d="M29 112 L125 16"/>
  <path class="shapes-mark" d="M41 22.5 L46 32 L36 32 z"/>
  <path class="shapes-mark" d="M53 46.5 L58 56 L48 56 z"/>
  <rect class="shapes-mark" x="84.5" y="83.5" width="9" height="9"/>
  <path class="shapes-mark" d="M77 34.5 L82 44 L72 44 z"/>
  <rect class="shapes-mark" x="108.5" y="59.5" width="9" height="9"/>
  <rect class="shapes-mark" x="120.5" y="83.5" width="9" height="9"/>
  <rect class="fig-box" x="154" y="8" width="138" height="112" rx="4"/>
  <path class="fig-line fig-focus shapes-edge" d="M163 75 L166 76.4 L169 77.6 L172 78.5 L175 79.4 L178 80 L181 80.4 L184 80.7 L187 80.8 L190 80.7 L193 80.4 L196 80 L199 79.4 L202 78.5 L205 77.6 L208 76.4 L211 75 L214 73.5 L217 71.8 L220 69.9 L223 67.8 L226 65.6 L229 63.2 L232 60.6 L235 57.8 L238 54.8 L241 51.6 L244 48.3 L247 44.8 L250 41.1 L253 37.2 L256 33.2 L259 29 L262 24.6 L265 20 L267.5 16"/>
  <path class="shapes-mark" d="M187 22.5 L192 32 L182 32 z"/>
  <path class="shapes-mark" d="M199 46.5 L204 56 L194 56 z"/>
  <rect class="shapes-mark" x="230.5" y="83.5" width="9" height="9"/>
  <path class="shapes-mark" d="M223 34.5 L228 44 L218 44 z"/>
  <rect class="shapes-mark" x="254.5" y="59.5" width="9" height="9"/>
  <rect class="shapes-mark" x="266.5" y="83.5" width="9" height="9"/>
  <text class="fig-text" x="77" y="136" text-anchor="middle">line algorithm</text>
  <text class="fig-text" x="223" y="136" text-anchor="middle">curve algorithm</text>
</svg>
```

```html figure=params
<svg viewBox="0 0 300 224" role="img" aria-label="Three small plots, one above the other. First, the boundary minus x1 plus x2 plus 1 equals 0. Second, b changed from 1 to 4: the line moves down and to the right and keeps its slope; the first line is shown dashed. Third, w1 changed from minus 1 to minus 2: the line turns and is steeper; the first line is shown dashed.">
  <style>.params-edge { stroke-width: 1.5; } .params-old { stroke-dasharray: 3 3; }</style>
  <rect class="fig-box" x="8" y="8" width="96" height="64" rx="4"/>
  <path class="fig-line fig-focus params-edge" d="M28 68 L84 12"/>
  <text class="fig-text" x="118" y="36">as learned</text>
  <text class="fig-note" x="118" y="54">-x1 + x2 + 1 = 0</text>
  <rect class="fig-box" x="8" y="80" width="96" height="64" rx="4"/>
  <path class="fig-line params-old" d="M28 140 L84 84"/>
  <path class="fig-line fig-focus params-edge" d="M49 140 L91 98"/>
  <text class="fig-text" x="118" y="108">b: moves</text>
  <text class="fig-note" x="118" y="126">-x1 + x2 + 4 = 0</text>
  <rect class="fig-box" x="8" y="152" width="96" height="64" rx="4"/>
  <path class="fig-line params-old" d="M28 212 L84 156"/>
  <path class="fig-line fig-focus params-edge" d="M24.5 212 L52.5 156"/>
  <text class="fig-text" x="118" y="180">w1: turns</text>
  <text class="fig-note" x="118" y="198">-2x1 + x2 + 1 = 0</text>
</svg>
```

```html figure=signs
<svg viewBox="0 0 300 232" role="img" aria-label="The same six samples and the boundary line, each labelled with its letter and the value of minus x1 plus x2 plus 1: A 6, B 3, D 2 and the new sample 1, all positive, on the triangle side; C minus 3, E minus 3 and F minus 6, all negative, on the square side. A label points to the line: 0 on the line.">
  <style>.signs-mark { fill: var(--bg); stroke: var(--fg); } .signs-new { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; } .signs-edge { stroke-width: 1.5; }</style>
  <path class="fig-line" d="M36 14 V196 H262"/>
  <path class="fig-line" d="M58 196 V200 M80 196 V200 M102 196 V200 M124 196 V200 M146 196 V200 M168 196 V200 M190 196 V200 M212 196 V200 M234 196 V200 M256 196 V200 M32 174 H36 M32 152 H36 M32 130 H36 M32 108 H36 M32 86 H36 M32 64 H36 M32 42 H36 M32 20 H36"/>
  <text class="fig-note" x="36" y="210" text-anchor="middle">0</text>
  <text class="fig-note" x="80" y="210" text-anchor="middle">2</text>
  <text class="fig-note" x="124" y="210" text-anchor="middle">4</text>
  <text class="fig-note" x="168" y="210" text-anchor="middle">6</text>
  <text class="fig-note" x="212" y="210" text-anchor="middle">8</text>
  <text class="fig-note" x="256" y="210" text-anchor="middle">10</text>
  <text class="fig-note" x="30" y="156" text-anchor="end">2</text>
  <text class="fig-note" x="30" y="112" text-anchor="end">4</text>
  <text class="fig-note" x="30" y="68" text-anchor="end">6</text>
  <text class="fig-note" x="30" y="24" text-anchor="end">8</text>
  <text class="fig-note" x="262" y="226" text-anchor="end">feature 1</text>
  <text class="fig-note" x="44" y="12">feature 2</text>
  <path class="fig-line fig-focus signs-edge" d="M58 196 L234 20"/>
  <text class="fig-note" x="96" y="28">positive: triangle</text>
  <text class="fig-note" x="256" y="188" text-anchor="end">negative: square</text>
  <path class="fig-line" d="M144 129 L132 122"/>
  <text class="fig-text" x="146" y="136">0 on the line</text>
  <path class="signs-mark" d="M80 36.5 L85 46 L75 46 z"/>
  <path class="signs-mark" d="M102 80.5 L107 90 L97 90 z"/>
  <rect class="signs-mark" x="163.5" y="147.5" width="9" height="9"/>
  <path class="signs-mark" d="M146 58.5 L151 68 L141 68 z"/>
  <rect class="signs-mark" x="207.5" y="103.5" width="9" height="9"/>
  <rect class="signs-mark" x="229.5" y="147.5" width="9" height="9"/>
  <text class="fig-note" x="88" y="46">A</text>
  <text class="fig-text" x="98.6" y="46">+6</text>
  <text class="fig-note" x="68.2" y="90">B</text>
  <text class="fig-text" x="78.8" y="90">+3</text>
  <text class="fig-note" x="176" y="156">C</text>
  <text class="fig-text" x="186.6" y="156">-3</text>
  <text class="fig-note" x="154" y="68">D</text>
  <text class="fig-text" x="164.6" y="68">+2</text>
  <text class="fig-note" x="220" y="112">E</text>
  <text class="fig-text" x="230.6" y="112">-3</text>
  <text class="fig-note" x="242" y="156">F</text>
  <text class="fig-text" x="252.6" y="156">-6</text>
  <circle class="signs-new" cx="124" cy="108" r="4.5"/>
  <text class="fig-note" x="81" y="128">new</text>
  <text class="fig-text" x="104.8" y="128">+1</text>
</svg>
```

```html figure=disagree
<svg viewBox="0 0 300 268" role="img" aria-label="The 22 samples of the demo with feature 1 from 0 to 10 across and feature 2 from 0 to 9 up, and the straight boundary from (1, 0) to (10, 9). A shaded strip along the line, broken in a few places, marks where the vote of the three nearest samples and the boundary give different answers; it is widest around the two triangles among the squares, near (7.5, 5.5), and near the two ends of the line. Around the one square among the triangles, at (1.8, 6.6), nothing is shaded. The three samples on the wrong side of the line, the two triangles and that square, are filled.">
  <style>.disagree-mark { fill: var(--bg); stroke: var(--fg); } .disagree-edge { stroke-width: 1.5; } .disagree-shade { fill: var(--accent); fill-opacity: 0.24; stroke: none; } .disagree-wrong { fill: var(--accent); stroke: var(--accent); }</style>
  <path class="disagree-shade" d="M56 229.6 H96.8 V232 H56 z M58.4 227.2 H99.2 V229.6 H58.4 z M60.8 224.8 H99.2 V227.2 H60.8 z M63.2 222.4 H99.2 V224.8 H63.2 z M65.6 220 H99.2 V222.4 H65.6 z M68 217.6 H99.2 V220 H68 z M70.4 215.2 H101.6 V217.6 H70.4 z M72.8 212.8 H101.6 V215.2 H72.8 z M75.2 210.4 H101.6 V212.8 H75.2 z M77.6 208 H101.6 V210.4 H77.6 z M80 205.6 H104 V208 H80 z M84.8 203.2 H104 V205.6 H84.8 z M84.8 200.8 H104 V203.2 H84.8 z M87.2 198.4 H104 V200.8 H87.2 z M89.6 196 H104 V198.4 H89.6 z M92 193.6 H106.4 V196 H92 z M94.4 191.2 H106.4 V193.6 H94.4 z M96.8 188.8 H106.4 V191.2 H96.8 z M99.2 186.4 H106.4 V188.8 H99.2 z M101.6 184 H108.8 V186.4 H101.6 z M104 181.6 H108.8 V184 H104 z M106.4 179.2 H108.8 V181.6 H106.4 z M108.8 176.8 H111.2 V179.2 H108.8 z M111.2 174.4 H113.6 V176.8 H111.2 z M113.6 172 H116 V174.4 H113.6 z M116 169.6 H118.4 V172 H116 z M118.4 164.8 H120.8 V167.2 H118.4 z M118.4 162.4 H123.2 V164.8 H118.4 z M118.4 160 H125.6 V162.4 H118.4 z M118.4 157.6 H130.4 V160 H118.4 z M116 155.2 H130.4 V157.6 H116 z M118.4 152.8 H132.8 V155.2 H118.4 z M118.4 150.4 H132.8 V152.8 H118.4 z M135.2 150.4 H147.2 V152.8 H135.2 z M137.6 148 H149.6 V150.4 H137.6 z M142.4 145.6 H152 V148 H142.4 z M142.4 143.2 H154.4 V145.6 H142.4 z M144.8 140.8 H154.4 V143.2 H144.8 z M147.2 138.4 H156.8 V140.8 H147.2 z M149.6 136 H156.8 V138.4 H149.6 z M152 133.6 H168.8 V136 H152 z M154.4 131.2 H173.6 V133.6 H154.4 z M156.8 128.8 H176 V131.2 H156.8 z M159.2 126.4 H178.4 V128.8 H159.2 z M161.6 124 H180.8 V126.4 H161.6 z M164 121.6 H183.2 V124 H164 z M188 121.6 H202.4 V124 H188 z M166.4 119.2 H207.2 V121.6 H166.4 z M168.8 116.8 H209.6 V119.2 H168.8 z M171.2 114.4 H231.2 V116.8 H171.2 z M173.6 112 H233.6 V114.4 H173.6 z M176 109.6 H238.4 V112 H176 z M178.4 107.2 H243.2 V109.6 H178.4 z M180.8 104.8 H240.8 V107.2 H180.8 z M183.2 102.4 H238.4 V104.8 H183.2 z M185.6 100 H236 V102.4 H185.6 z M188 97.6 H233.6 V100 H188 z M190.4 95.2 H231.2 V97.6 H190.4 z M192.8 92.8 H228.8 V95.2 H192.8 z M195.2 90.4 H228.8 V92.8 H195.2 z M197.6 88 H226.4 V90.4 H197.6 z M200 85.6 H224 V88 H200 z M202.4 83.2 H224 V85.6 H202.4 z M204.8 80.8 H226.4 V83.2 H204.8 z M207.2 78.4 H226.4 V80.8 H207.2 z M209.6 76 H226.4 V78.4 H209.6 z M212 73.6 H226.4 V76 H212 z M214.4 71.2 H226.4 V73.6 H214.4 z M216.8 68.8 H226.4 V71.2 H216.8 z M219.2 66.4 H226.4 V68.8 H219.2 z M221.6 64 H224 V66.4 H221.6 z M224 59.2 H226.4 V61.6 H224 z M224 56.8 H228.8 V59.2 H224 z M224 54.4 H233.6 V56.8 H224 z M221.6 52 H233.6 V54.4 H221.6 z M219.2 49.6 H236 V52 H219.2 z M214.4 47.2 H238.4 V49.6 H214.4 z M212 44.8 H240.8 V47.2 H212 z M209.6 42.4 H245.6 V44.8 H209.6 z M204.8 40 H245.6 V42.4 H204.8 z M202.4 37.6 H248 V40 H202.4 z M200 35.2 H250.4 V37.6 H200 z M200 32.8 H252.8 V35.2 H200 z M200 30.4 H255.2 V32.8 H200 z M202.4 28 H257.6 V30.4 H202.4 z M202.4 25.6 H260 V28 H202.4 z M202.4 23.2 H262.4 V25.6 H202.4 z M202.4 20.8 H264.8 V23.2 H202.4 z M204.8 18.4 H267.2 V20.8 H204.8 z M204.8 16 H269.6 V18.4 H204.8 z"/>
  <path class="fig-line" d="M32 12 V232 H278"/>
  <path class="fig-line" d="M56 232 V236 M80 232 V236 M104 232 V236 M128 232 V236 M152 232 V236 M176 232 V236 M200 232 V236 M224 232 V236 M248 232 V236 M272 232 V236 M28 208 H32 M28 184 H32 M28 160 H32 M28 136 H32 M28 112 H32 M28 88 H32 M28 64 H32 M28 40 H32 M28 16 H32"/>
  <text class="fig-note" x="32" y="248" text-anchor="middle">0</text>
  <text class="fig-note" x="80" y="248" text-anchor="middle">2</text>
  <text class="fig-note" x="128" y="248" text-anchor="middle">4</text>
  <text class="fig-note" x="176" y="248" text-anchor="middle">6</text>
  <text class="fig-note" x="224" y="248" text-anchor="middle">8</text>
  <text class="fig-note" x="272" y="248" text-anchor="middle">10</text>
  <text class="fig-note" x="26" y="188" text-anchor="end">2</text>
  <text class="fig-note" x="26" y="140" text-anchor="end">4</text>
  <text class="fig-note" x="26" y="92" text-anchor="end">6</text>
  <text class="fig-note" x="26" y="44" text-anchor="end">8</text>
  <text class="fig-note" x="278" y="264" text-anchor="end">feature 1</text>
  <text class="fig-note" x="40" y="10">feature 2</text>
  <path class="fig-line fig-focus disagree-edge" d="M56 232 L272 16"/>
  <path class="disagree-mark" d="M80 58.5 L85 68 L75 68 z"/>
  <path class="disagree-mark" d="M104 106.5 L109 116 L99 116 z"/>
  <path class="disagree-mark" d="M152 82.5 L157 92 L147 92 z"/>
  <rect class="disagree-mark" x="171.5" y="179.5" width="9" height="9"/>
  <rect class="disagree-mark" x="219.5" y="131.5" width="9" height="9"/>
  <rect class="disagree-mark" x="243.5" y="179.5" width="9" height="9"/>
  <path class="disagree-mark" d="M56 34.5 L61 44 L51 44 z"/>
  <path class="disagree-mark" d="M56 87.3 L61 96.8 L51 96.8 z"/>
  <path class="disagree-mark" d="M104 29.7 L109 39.2 L99 39.2 z"/>
  <path class="disagree-mark" d="M140 46.5 L145 56 L135 56 z"/>
  <path class="disagree-mark" d="M188 29.7 L193 39.2 L183 39.2 z"/>
  <path class="disagree-mark" d="M46.4 149.7 L51.4 159.2 L41.4 159.2 z"/>
  <path class="disagree-mark" d="M60.8 183.3 L65.8 192.8 L55.8 192.8 z"/>
  <path class="disagree-wrong" d="M209.6 104.1 L214.6 113.6 L204.6 113.6 z"/>
  <path class="disagree-wrong" d="M224 89.7 L229 99.2 L219 99.2 z"/>
  <rect class="disagree-mark" x="195.5" y="208.3" width="9" height="9"/>
  <rect class="disagree-mark" x="243.5" y="71.5" width="9" height="9"/>
  <rect class="disagree-mark" x="257.9" y="35.5" width="9" height="9"/>
  <rect class="disagree-mark" x="133.1" y="213.1" width="9" height="9"/>
  <rect class="disagree-mark" x="205.1" y="157.9" width="9" height="9"/>
  <rect class="disagree-mark" x="231.5" y="107.5" width="9" height="9"/>
  <rect class="disagree-wrong" x="70.7" y="69.1" width="9" height="9"/>
  <text class="fig-note" x="84" y="81.6">agree</text>
  <path class="fig-line" d="M163.6 138 L190.4 114.4"/>
  <text class="fig-note" x="157.6" y="150">differ</text>
</svg>
```

```html figure=mixed
<svg viewBox="0 0 300 296" role="img" aria-label="Three ways to deal with mixed classes. Accept mistakes: a straight line between triangles and squares, with one triangle among the squares left on the wrong side. A curve: four triangles in a group surrounded by squares, with a closed curve drawn round the group. Add a feature: on feature 1 alone the triangles and squares overlap along one line; with feature 2 added the same samples spread apart, and a sloping line that uses both features separates them; feature 2 alone would not.">
  <style>.mixed-mark { fill: var(--bg); stroke: var(--fg); } .mixed-wrong { fill: var(--accent); stroke: var(--accent); } .mixed-edge { stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="14">accept mistakes</text>
  <rect class="fig-box" x="8" y="22" width="138" height="90" rx="4"/>
  <path class="fig-line fig-focus mixed-edge" d="M29 108 L113 24"/>
  <path class="mixed-mark" d="M35 36.5 L40 46 L30 46 z"/>
  <path class="mixed-mark" d="M47 60.5 L52 70 L42 70 z"/>
  <path class="mixed-mark" d="M59 30.5 L64 40 L54 40 z"/>
  <path class="mixed-mark" d="M77 36.5 L82 46 L72 46 z"/>
  <path class="mixed-mark" d="M29 78.5 L34 88 L24 88 z"/>
  <rect class="mixed-mark" x="84.5" y="89.1" width="9" height="9"/>
  <rect class="mixed-mark" x="110.9" y="65.1" width="9" height="9"/>
  <rect class="mixed-mark" x="120.5" y="93.9" width="9" height="9"/>
  <rect class="mixed-mark" x="115.7" y="36.3" width="9" height="9"/>
  <path class="mixed-wrong" d="M103.4 76.1 L108.4 85.6 L98.4 85.6 z"/>
  <text class="fig-note" x="77" y="126" text-anchor="middle">1 on the wrong side</text>
  <text class="fig-text" x="154" y="14">a curve</text>
  <rect class="fig-box" x="154" y="22" width="138" height="90" rx="4"/>
  <ellipse class="fig-line fig-focus mixed-edge" cx="223" cy="68.4" rx="31.2" ry="24"/>
  <path class="mixed-mark" d="M211 64.1 L216 73.6 L206 73.6 z"/>
  <path class="mixed-mark" d="M223 49.7 L228 59.2 L218 59.2 z"/>
  <path class="mixed-mark" d="M235 61.7 L240 71.2 L230 71.2 z"/>
  <path class="mixed-mark" d="M223 76.1 L228 85.6 L218 85.6 z"/>
  <rect class="mixed-mark" x="176.5" y="89.1" width="9" height="9"/>
  <rect class="mixed-mark" x="177.7" y="36.3" width="9" height="9"/>
  <rect class="mixed-mark" x="261.7" y="33.9" width="9" height="9"/>
  <rect class="mixed-mark" x="264.1" y="89.1" width="9" height="9"/>
  <rect class="mixed-mark" x="218.5" y="26.7" width="9" height="9"/>
  <rect class="mixed-mark" x="218.5" y="98.7" width="9" height="9"/>
  <rect class="mixed-mark" x="172.9" y="62.7" width="9" height="9"/>
  <rect class="mixed-mark" x="264.1" y="62.7" width="9" height="9"/>
  <text class="fig-note" x="223" y="126" text-anchor="middle">goes round a group</text>
  <text class="fig-text" x="8" y="154">add a feature</text>
  <path class="fig-line" d="M12 192 H288"/>
  <path class="mixed-mark" d="M56.2 180.5 L61.2 190 L51.2 190 z"/>
  <path class="mixed-mark" d="M96.4 180.5 L101.4 190 L91.4 190 z"/>
  <path class="mixed-mark" d="M128.6 180.5 L133.6 190 L123.6 190 z"/>
  <path class="mixed-mark" d="M163.4 180.5 L168.4 190 L158.4 190 z"/>
  <path class="mixed-mark" d="M190.2 180.5 L195.2 190 L185.2 190 z"/>
  <rect class="mixed-mark" x="105.3" y="181.5" width="9" height="9"/>
  <rect class="mixed-mark" x="145.5" y="181.5" width="9" height="9"/>
  <rect class="mixed-mark" x="172.3" y="181.5" width="9" height="9"/>
  <rect class="mixed-mark" x="212.5" y="181.5" width="9" height="9"/>
  <rect class="mixed-mark" x="239.3" y="181.5" width="9" height="9"/>
  <text class="fig-note" x="8" y="170">feature 1 alone: mixed</text>
  <rect class="fig-box" x="8" y="202" width="284" height="72" rx="4"/>
  <path class="fig-line fig-focus mixed-edge" d="M12 259 L288 217.8"/>
  <path class="mixed-mark" d="M56.2 235.3 L61.2 244.8 L51.2 244.8 z"/>
  <path class="mixed-mark" d="M96.4 224.1 L101.4 233.6 L91.4 233.6 z"/>
  <path class="mixed-mark" d="M128.6 227.3 L133.6 236.8 L123.6 236.8 z"/>
  <path class="mixed-mark" d="M163.4 219.3 L168.4 228.8 L158.4 228.8 z"/>
  <path class="mixed-mark" d="M190.2 216.1 L195.2 225.6 L185.2 225.6 z"/>
  <rect class="mixed-mark" x="105.3" y="250.7" width="9" height="9"/>
  <rect class="mixed-mark" x="145.5" y="242.7" width="9" height="9"/>
  <rect class="mixed-mark" x="172.3" y="239.5" width="9" height="9"/>
  <rect class="mixed-mark" x="212.5" y="233.1" width="9" height="9"/>
  <rect class="mixed-mark" x="239.3" y="229.9" width="9" height="9"/>
  <text class="fig-note" x="8" y="290">with feature 2 up: apart</text>
</svg>
```

```html figure=overfit
<svg viewBox="0 0 300 330" role="img" aria-label="Two panels with the same training samples: triangles to the upper left, squares to the lower right, one square among the triangles and one triangle among the squares. Two new samples with dashed outlines sit beside those two: a triangle beside the stray square, and a square beside the stray triangle. Top, straight: the line leaves the two stray samples on the wrong side and puts both new samples on the correct side. Bottom, overfitted: the boundary bends round each stray sample, so every training sample is on its own side, and both new samples fall inside the bends, on the wrong side.">
  <style>.overfit-mark { fill: var(--bg); stroke: var(--fg); } .overfit-wrong { fill: var(--accent); stroke: var(--accent); } .overfit-new { fill: none; stroke: var(--fg); stroke-dasharray: 2 2; } .overfit-newwrong { fill: var(--accent); fill-opacity: 0.55; stroke: var(--accent); stroke-dasharray: 2 2; } .overfit-edge { stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="14">Straight</text>
  <text class="fig-note" x="292" y="14" text-anchor="end">training 2 wrong, new 0 wrong</text>
  <rect class="fig-box" x="8" y="22" width="284" height="133.6" rx="4"/>
  <path class="fig-line fig-focus overfit-edge" d="M41.4 155.6 L258.6 22"/>
  <path class="overfit-mark" d="M33.1 40.3 L38.1 49.8 L28.1 49.8 z"/>
  <path class="overfit-mark" d="M66.5 32 L71.5 41.5 L61.5 41.5 z"/>
  <path class="overfit-mark" d="M49.8 77.9 L54.8 87.4 L44.8 87.4 z"/>
  <path class="overfit-mark" d="M91.5 52.8 L96.5 62.3 L86.5 62.3 z"/>
  <path class="overfit-mark" d="M133.3 33.6 L138.3 43.1 L128.3 43.1 z"/>
  <path class="overfit-mark" d="M33.1 115.5 L38.1 125 L28.1 125 z"/>
  <path class="overfit-mark" d="M64.8 108.8 L69.8 118.3 L59.8 118.3 z"/>
  <path class="overfit-mark" d="M170.9 40.3 L175.9 49.8 L165.9 49.8 z"/>
  <path class="overfit-mark" d="M124.9 65.4 L129.9 74.9 L119.9 74.9 z"/>
  <path class="overfit-mark" d="M216.8 25.3 L221.8 34.8 L211.8 34.8 z"/>
  <rect class="overfit-mark" x="254.1" y="134.4" width="9" height="9"/>
  <rect class="overfit-mark" x="212.3" y="121.9" width="9" height="9"/>
  <rect class="overfit-mark" x="270.8" y="76" width="9" height="9"/>
  <rect class="overfit-mark" x="183.1" y="142.8" width="9" height="9"/>
  <rect class="overfit-mark" x="241.6" y="96.9" width="9" height="9"/>
  <rect class="overfit-mark" x="145.5" y="134.4" width="9" height="9"/>
  <rect class="overfit-mark" x="214" y="77.6" width="9" height="9"/>
  <rect class="overfit-mark" x="279.1" y="38.4" width="9" height="9"/>
  <rect class="overfit-mark" x="103.7" y="142.8" width="9" height="9"/>
  <path class="overfit-wrong" d="M175.1 86.2 L180.1 95.7 L170.1 95.7 z"/>
  <rect class="overfit-wrong" x="95.4" y="96.9" width="9" height="9"/>
  <path class="overfit-new" d="M113.2 88.8 L118.2 98.3 L108.2 98.3 z"/>
  <rect class="overfit-new" x="155.5" y="99.4" width="9" height="9"/>
  <text class="fig-note" x="108.2" y="84.3" text-anchor="middle">new</text>
  <text class="fig-note" x="168" y="119.9">new</text>
  <text class="fig-text" x="8" y="188">Overfitted</text>
  <text class="fig-note" x="292" y="188" text-anchor="end">training 0 wrong, new 2 wrong</text>
  <rect class="fig-box" x="8" y="196" width="284" height="133.6" rx="4"/>
  <path class="fig-line fig-focus overfit-edge" d="M41.4 329.6L73.2 310.1C83.2 303.8 81.5 251.1 103.2 251.1C124.9 251.1 124.9 278.3 133.3 273.1L141.6 268C150.2 262.8 140 297.9 171.7 297.9C196.8 297.9 200 232 208.5 226.8L258.6 196"/>
  <path class="overfit-mark" d="M33.1 214.3 L38.1 223.8 L28.1 223.8 z"/>
  <path class="overfit-mark" d="M66.5 206 L71.5 215.5 L61.5 215.5 z"/>
  <path class="overfit-mark" d="M49.8 251.9 L54.8 261.4 L44.8 261.4 z"/>
  <path class="overfit-mark" d="M91.5 226.8 L96.5 236.3 L86.5 236.3 z"/>
  <path class="overfit-mark" d="M133.3 207.6 L138.3 217.1 L128.3 217.1 z"/>
  <path class="overfit-mark" d="M33.1 289.5 L38.1 299 L28.1 299 z"/>
  <path class="overfit-mark" d="M64.8 282.8 L69.8 292.3 L59.8 292.3 z"/>
  <path class="overfit-mark" d="M170.9 214.3 L175.9 223.8 L165.9 223.8 z"/>
  <path class="overfit-mark" d="M124.9 239.4 L129.9 248.9 L119.9 248.9 z"/>
  <path class="overfit-mark" d="M216.8 199.3 L221.8 208.8 L211.8 208.8 z"/>
  <rect class="overfit-mark" x="254.1" y="308.4" width="9" height="9"/>
  <rect class="overfit-mark" x="212.3" y="295.9" width="9" height="9"/>
  <rect class="overfit-mark" x="270.8" y="250" width="9" height="9"/>
  <rect class="overfit-mark" x="183.1" y="316.8" width="9" height="9"/>
  <rect class="overfit-mark" x="241.6" y="270.9" width="9" height="9"/>
  <rect class="overfit-mark" x="145.5" y="308.4" width="9" height="9"/>
  <rect class="overfit-mark" x="214" y="251.6" width="9" height="9"/>
  <rect class="overfit-mark" x="279.1" y="212.4" width="9" height="9"/>
  <rect class="overfit-mark" x="103.7" y="316.8" width="9" height="9"/>
  <path class="overfit-mark" d="M175.1 260.2 L180.1 269.7 L170.1 269.7 z"/>
  <rect class="overfit-mark" x="95.4" y="270.9" width="9" height="9"/>
  <path class="overfit-newwrong" d="M113.2 262.8 L118.2 272.3 L108.2 272.3 z"/>
  <rect class="overfit-newwrong" x="155.5" y="273.4" width="9" height="9"/>
</svg>
```
