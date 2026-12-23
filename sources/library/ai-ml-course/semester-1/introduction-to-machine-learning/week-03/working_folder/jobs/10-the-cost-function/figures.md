## Figures

```html figure=which
<svg viewBox="0 0 300 200" role="img" aria-label="Six meals as dots, total bill against tip: bills 34 to 108 dollars, tips 5 to 17 dollars. Two straight lines run through the dots. Line A is tip = 0.1462 times bill minus 0.8188. Line B, dashed and steeper, is tip = 0.2 times bill minus 5. Both pass close to the dots.">
  <style>.which-dot { fill: var(--fg); } .which-b { stroke-dasharray: 5 4; }</style>
  <path class="fig-line" d="M40 170.0 H292 M40 170.0 V14"/>
  <path class="fig-line" d="M36 95.0 H40"/>
  <text class="fig-note" x="32" y="99.0" text-anchor="end">10</text>
  <path class="fig-line" d="M36 20.0 H40"/>
  <text class="fig-note" x="32" y="24.0" text-anchor="end">20</text>
  <text class="fig-note" x="32" y="174.0" text-anchor="end">0</text>
  <path class="fig-line" d="M40 170.0 V174.0"/>
  <text class="fig-note" x="40" y="186.0" text-anchor="middle">20</text>
  <path class="fig-line" d="M90.0 170.0 V174.0"/>
  <text class="fig-note" x="90.0" y="186.0" text-anchor="middle">40</text>
  <path class="fig-line" d="M190.0 170.0 V174.0"/>
  <text class="fig-note" x="190.0" y="186.0" text-anchor="middle">80</text>
  <path class="fig-line" d="M290.0 170.0 V174.0"/>
  <text class="fig-note" x="290.0" y="186.0" text-anchor="middle">120</text>
  <text class="fig-note" x="46" y="18">tip ($)</text>
  <text class="fig-note" x="292" y="164.0" text-anchor="end">bill ($)</text>
  <path class="fig-line" d="M60.0 145.4 L280.0 48.9"/>
  <path class="fig-line which-b" d="M65.0 162.5 L280.0 33.5"/>
  <text class="fig-text" x="285.0" y="56.9">A</text>
  <text class="fig-text" x="285.0" y="37.5">B</text>
  <circle class="which-dot" cx="75.0" cy="132.5" r="3.5"/>
  <circle class="which-dot" cx="260.0" cy="42.5" r="3.5"/>
  <circle class="which-dot" cx="150.0" cy="87.5" r="3.5"/>
  <circle class="which-dot" cx="210.0" cy="110.0" r="3.5"/>
  <circle class="which-dot" cx="237.5" cy="65.0" r="3.5"/>
  <circle class="which-dot" cx="117.5" cy="132.5" r="3.5"/>
</svg>
```

```html figure=residuals
<svg viewBox="0 0 300 196" role="img" aria-label="Tips for six meals as dots: 5, 17, 11, 8, 14 and 5 dollars. A flat line at the mean, 10 dollars, predicts every tip. A ticked line joins each dot to the flat line, labelled with its residual: minus 5, plus 7, plus 1, minus 2, plus 4, minus 5.">
  <style>.residuals-dot { fill: var(--fg); }</style>
  <path class="fig-line" d="M30 176.0 H292 M30 176.0 V12"/>
  <text class="fig-note" x="24" y="180.0" text-anchor="end">0</text>
  <text class="fig-note" x="24" y="95.0" text-anchor="end">10</text>
  <path class="fig-line" d="M26 91.0 H30"/>
  <text class="fig-note" x="50" y="191.0" text-anchor="middle">1</text>
  <text class="fig-note" x="94" y="191.0" text-anchor="middle">2</text>
  <text class="fig-note" x="138" y="191.0" text-anchor="middle">3</text>
  <text class="fig-note" x="182" y="191.0" text-anchor="middle">4</text>
  <text class="fig-note" x="226" y="191.0" text-anchor="middle">5</text>
  <text class="fig-note" x="270" y="191.0" text-anchor="middle">6</text>
  <text class="fig-note" x="36" y="16">tip ($)</text>
  <text class="fig-note" x="292" y="170.0" text-anchor="end">meal</text>
  <path class="fig-line fig-focus" d="M30 91.0 H292"/>
  <text class="fig-text" x="36" y="85.0">mean 10</text>
  <path class="fig-line" d="M57 133.5 H63 M60 133.5 V91.0 M57 91.0 H63"/>
  <text class="fig-text" x="66" y="116.25">−5</text>
  <circle class="residuals-dot" cx="50" cy="133.5" r="3.5"/>
  <path class="fig-line" d="M101 31.5 H107 M104 31.5 V91.0 M101 91.0 H107"/>
  <text class="fig-text" x="110" y="65.25">+7</text>
  <circle class="residuals-dot" cx="94" cy="31.5" r="3.5"/>
  <path class="fig-line" d="M145 82.5 H151 M148 82.5 V91.0 M145 91.0 H151"/>
  <text class="fig-text" x="154" y="76.5">+1</text>
  <circle class="residuals-dot" cx="138" cy="82.5" r="3.5"/>
  <path class="fig-line" d="M189 108.0 H195 M192 108.0 V91.0 M189 91.0 H195"/>
  <text class="fig-text" x="198" y="103.5">−2</text>
  <circle class="residuals-dot" cx="182" cy="108.0" r="3.5"/>
  <path class="fig-line" d="M233 57.0 H239 M236 57.0 V91.0 M233 91.0 H239"/>
  <text class="fig-text" x="242" y="78.0">+4</text>
  <circle class="residuals-dot" cx="226" cy="57.0" r="3.5"/>
  <path class="fig-line" d="M277 133.5 H283 M280 133.5 V91.0 M277 91.0 H283"/>
  <text class="fig-text" x="286" y="116.25">−5</text>
  <circle class="residuals-dot" cx="270" cy="133.5" r="3.5"/>
</svg>
```

```html figure=squares
<svg viewBox="0 0 300 212" role="img" aria-label="Top: the six residuals as bars from a baseline, up for plus 7, plus 1 and plus 4, down for minus 5, minus 2 and minus 5. The bars above add to 12 and those below to minus 12, so the sum is 0. Bottom: a square built on each residual, with areas 25, 49, 1, 4, 16 and 25, which add to 120.">
  <style>.squares-bar { fill: var(--muted); fill-opacity: 0.5; } .squares-sq { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); }</style>
  <text class="fig-text" x="8" y="16">residuals</text>
  <path class="fig-line" d="M8 76 H206"/>
  <rect class="squares-bar" x="19.5" y="76" width="10" height="25"/>
  <text class="fig-note" x="24.5" y="113" text-anchor="middle">−5</text>
  <rect class="squares-bar" x="61.5" y="41" width="10" height="35"/>
  <text class="fig-note" x="66.5" y="36" text-anchor="middle">+7</text>
  <rect class="squares-bar" x="93.5" y="71" width="10" height="5"/>
  <text class="fig-note" x="98.5" y="66" text-anchor="middle">+1</text>
  <rect class="squares-bar" x="113.0" y="76" width="10" height="10"/>
  <text class="fig-note" x="118.0" y="98" text-anchor="middle">−2</text>
  <rect class="squares-bar" x="140.0" y="56" width="10" height="20"/>
  <text class="fig-note" x="145.0" y="51" text-anchor="middle">+4</text>
  <rect class="squares-bar" x="174.5" y="76" width="10" height="25"/>
  <text class="fig-note" x="179.5" y="113" text-anchor="middle">−5</text>
  <text class="fig-text" x="214" y="80">sum 0</text>
  <text class="fig-text" x="8" y="134">squared</text>
  <path class="fig-line" d="M8 202 H206"/>
  <rect class="squares-sq" x="12" y="177" width="25" height="25"/>
  <text class="fig-note" x="24.5" y="172" text-anchor="middle">25</text>
  <rect class="squares-sq" x="49" y="167" width="35" height="35"/>
  <text class="fig-note" x="66.5" y="162" text-anchor="middle">49</text>
  <rect class="squares-sq" x="96" y="197" width="5" height="5"/>
  <text class="fig-note" x="98.5" y="192" text-anchor="middle">1</text>
  <rect class="squares-sq" x="113" y="192" width="10" height="10"/>
  <text class="fig-note" x="118.0" y="187" text-anchor="middle">4</text>
  <rect class="squares-sq" x="135" y="182" width="20" height="20"/>
  <text class="fig-note" x="145.0" y="177" text-anchor="middle">16</text>
  <rect class="squares-sq" x="167" y="177" width="25" height="25"/>
  <text class="fig-note" x="179.5" y="172" text-anchor="middle">25</text>
  <text class="fig-text" x="214" y="198">sum 120</text>
</svg>
```

```html figure=bill
<svg viewBox="0 0 300 226" role="img" aria-label="A table for line A, predicted tip = 0.1462 times bill minus 0.8188. Bill 34, tip 5, predicted 4.15, residual 0.85, squared 0.72. Bill 108, tip 17, predicted 14.97, residual 2.03, squared 4.12. Bill 64, tip 11, predicted 8.54, residual 2.46, squared 6.05. Bill 88, tip 8, predicted 12.05, residual minus 4.05, squared 16.40. Bill 99, tip 14, predicted 13.66, residual 0.34, squared 0.12. Bill 51, tip 5, predicted 6.64, residual minus 1.64, squared 2.69. Before rounding the residuals add to 0; the squares add to 30.10. J = 30.10 divided by 12 = 2.51.">
  <style>.fig-text.bill-j { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="16">A: 0.1462 x − 0.8188</text>
  <text class="fig-note" x="40" y="40" text-anchor="end">bill</text>
  <text class="fig-note" x="80" y="40" text-anchor="end">tip</text>
  <text class="fig-note" x="152" y="40" text-anchor="end">predicted</text>
  <text class="fig-note" x="218" y="40" text-anchor="end">residual</text>
  <text class="fig-note" x="288" y="40" text-anchor="end">squared</text>
  <path class="fig-line" d="M8 48 H292"/>
  <text class="fig-text" x="40" y="66" text-anchor="end">34</text>
  <text class="fig-text" x="80" y="66" text-anchor="end">5</text>
  <text class="fig-text" x="152" y="66" text-anchor="end">4.15</text>
  <text class="fig-text" x="218" y="66" text-anchor="end">0.85</text>
  <text class="fig-text" x="288" y="66" text-anchor="end">0.72</text>
  <text class="fig-text" x="40" y="86" text-anchor="end">108</text>
  <text class="fig-text" x="80" y="86" text-anchor="end">17</text>
  <text class="fig-text" x="152" y="86" text-anchor="end">14.97</text>
  <text class="fig-text" x="218" y="86" text-anchor="end">2.03</text>
  <text class="fig-text" x="288" y="86" text-anchor="end">4.12</text>
  <text class="fig-text" x="40" y="106" text-anchor="end">64</text>
  <text class="fig-text" x="80" y="106" text-anchor="end">11</text>
  <text class="fig-text" x="152" y="106" text-anchor="end">8.54</text>
  <text class="fig-text" x="218" y="106" text-anchor="end">2.46</text>
  <text class="fig-text" x="288" y="106" text-anchor="end">6.05</text>
  <text class="fig-text" x="40" y="126" text-anchor="end">88</text>
  <text class="fig-text" x="80" y="126" text-anchor="end">8</text>
  <text class="fig-text" x="152" y="126" text-anchor="end">12.05</text>
  <text class="fig-text" x="218" y="126" text-anchor="end">−4.05</text>
  <text class="fig-text" x="288" y="126" text-anchor="end">16.40</text>
  <text class="fig-text" x="40" y="146" text-anchor="end">99</text>
  <text class="fig-text" x="80" y="146" text-anchor="end">14</text>
  <text class="fig-text" x="152" y="146" text-anchor="end">13.66</text>
  <text class="fig-text" x="218" y="146" text-anchor="end">0.34</text>
  <text class="fig-text" x="288" y="146" text-anchor="end">0.12</text>
  <text class="fig-text" x="40" y="166" text-anchor="end">51</text>
  <text class="fig-text" x="80" y="166" text-anchor="end">5</text>
  <text class="fig-text" x="152" y="166" text-anchor="end">6.64</text>
  <text class="fig-text" x="218" y="166" text-anchor="end">−1.64</text>
  <text class="fig-text" x="288" y="166" text-anchor="end">2.69</text>
  <path class="fig-line" d="M8 176 H292"/>
  <text class="fig-note" x="8" y="194">sum</text>
  <text class="fig-text" x="218" y="194" text-anchor="end">0</text>
  <text class="fig-text" x="288" y="194" text-anchor="end">30.10</text>
  <text class="fig-text bill-j" x="288" y="216" text-anchor="end">J = 30.10 / 12 = 2.51</text>
</svg>
```

```html figure=panels
<svg viewBox="0 0 300 376" role="img" aria-label="Three rows, each a line on the left and its cost on the right. The data are three points, (1, 1), (2, 2) and (3, 3). Row 1: slope 1, the line passes through all three, residuals 0, J = 0 / 6 = 0, a point at slope 1, J 0. Row 2: slope 0.5, the line runs below the points, residuals 0.5, 1 and 1.5, J = 3.5 / 6 = 0.58, a second point. Row 3: slope 0, a flat line along the bottom, residuals 1, 2 and 3, J = 14 / 6 = 2.33, a third point, and a dashed U-shaped curve through all three points with its lowest point at slope 1.">
  <style>.panels-dot { fill: var(--fg); } .panels-j { fill: var(--accent); } .panels-old { fill: var(--bg); stroke: var(--muted); } .panels-curve { stroke-dasharray: 4 3; }</style>
  <text class="fig-text" x="8" y="20">slope 1</text>
  <text class="fig-text" x="292" y="20" text-anchor="end">J = 0 / 6 = 0</text>
  <path class="fig-line" d="M28 108 H109.6 M28 108 V26.400000000000006"/>
  <path class="fig-line" d="M52 108 V111"/>
  <text class="fig-note" x="52" y="121" text-anchor="middle">1</text>
  <path class="fig-line" d="M76 108 V111"/>
  <text class="fig-note" x="76" y="121" text-anchor="middle">2</text>
  <path class="fig-line" d="M100 108 V111"/>
  <text class="fig-note" x="100" y="121" text-anchor="middle">3</text>
  <text class="fig-note" x="22" y="40" text-anchor="end">3</text>
  <path class="fig-line" d="M25 36 H28"/>
  <path class="fig-line fig-focus" d="M28 108 L107.2 28.8"/>
  <circle class="panels-dot" cx="52" cy="84" r="3"/>
  <circle class="panels-dot" cx="76" cy="60" r="3"/>
  <circle class="panels-dot" cx="100" cy="36" r="3"/>
  <path class="fig-line" d="M150.0 108 H288.0 M173.0 108 V26.4"/>
  <path class="fig-line" d="M219.0 108 V111"/>
  <text class="fig-note" x="219.0" y="121" text-anchor="middle">1</text>
  <path class="fig-line" d="M265.0 108 V111"/>
  <text class="fig-note" x="265.0" y="121" text-anchor="middle">2</text>
  <text class="fig-note" x="173.0" y="121" text-anchor="middle">0</text>
  <path class="fig-line" d="M170.0 60 H173.0"/>
  <text class="fig-note" x="167.0" y="64" text-anchor="end">2</text>
  <circle class="panels-j" cx="219.0" cy="108.0" r="4"/>
  <text class="fig-note" x="34" y="30.4">y</text>
  <text class="fig-note" x="113.6" y="112">x</text>
  <text class="fig-note" x="179.0" y="30.4">J</text>
  <text class="fig-note" x="288.0" y="102" text-anchor="end">slope</text>
  <text class="fig-text" x="8" y="144">slope 0.5</text>
  <text class="fig-text" x="292" y="144" text-anchor="end">J = 3.5 / 6 = 0.58</text>
  <path class="fig-line" d="M28 232 H109.6 M28 232 V150.4"/>
  <path class="fig-line" d="M52 232 V235"/>
  <text class="fig-note" x="52" y="245" text-anchor="middle">1</text>
  <path class="fig-line" d="M76 232 V235"/>
  <text class="fig-note" x="76" y="245" text-anchor="middle">2</text>
  <path class="fig-line" d="M100 232 V235"/>
  <text class="fig-note" x="100" y="245" text-anchor="middle">3</text>
  <text class="fig-note" x="22" y="164" text-anchor="end">3</text>
  <path class="fig-line" d="M25 160 H28"/>
  <path class="fig-line fig-focus" d="M28 232 L107.2 192.4"/>
  <path class="fig-line" d="M54 208 H60 M57 208 V220.0 M54 220.0 H60"/>
  <circle class="panels-dot" cx="52" cy="208" r="3"/>
  <path class="fig-line" d="M78 184 H84 M81 184 V208.0 M78 208.0 H84"/>
  <circle class="panels-dot" cx="76" cy="184" r="3"/>
  <path class="fig-line" d="M102 160 H108 M105 160 V196.0 M102 196.0 H108"/>
  <circle class="panels-dot" cx="100" cy="160" r="3"/>
  <path class="fig-line" d="M150.0 232 H288.0 M173.0 232 V150.4"/>
  <path class="fig-line" d="M219.0 232 V235"/>
  <text class="fig-note" x="219.0" y="245" text-anchor="middle">1</text>
  <path class="fig-line" d="M265.0 232 V235"/>
  <text class="fig-note" x="265.0" y="245" text-anchor="middle">2</text>
  <text class="fig-note" x="173.0" y="245" text-anchor="middle">0</text>
  <path class="fig-line" d="M170.0 184 H173.0"/>
  <text class="fig-note" x="167.0" y="188" text-anchor="end">2</text>
  <circle class="panels-old" cx="219.0" cy="232.0" r="3.5"/>
  <circle class="panels-j" cx="196.0" cy="218.0" r="4"/>
  <text class="fig-text" x="8" y="268">slope 0</text>
  <text class="fig-text" x="292" y="268" text-anchor="end">J = 14 / 6 = 2.33</text>
  <path class="fig-line" d="M28 356 H109.6 M28 356 V274.4"/>
  <path class="fig-line" d="M52 356 V359"/>
  <text class="fig-note" x="52" y="369" text-anchor="middle">1</text>
  <path class="fig-line" d="M76 356 V359"/>
  <text class="fig-note" x="76" y="369" text-anchor="middle">2</text>
  <path class="fig-line" d="M100 356 V359"/>
  <text class="fig-note" x="100" y="369" text-anchor="middle">3</text>
  <text class="fig-note" x="22" y="288" text-anchor="end">3</text>
  <path class="fig-line" d="M25 284 H28"/>
  <path class="fig-line fig-focus" d="M28 356 L107.2 356.0"/>
  <path class="fig-line" d="M54 332 H60 M57 332 V356.0 M54 356.0 H60"/>
  <circle class="panels-dot" cx="52" cy="332" r="3"/>
  <path class="fig-line" d="M78 308 H84 M81 308 V356.0 M78 356.0 H84"/>
  <circle class="panels-dot" cx="76" cy="308" r="3"/>
  <path class="fig-line" d="M102 284 H108 M105 284 V356.0 M102 356.0 H108"/>
  <circle class="panels-dot" cx="100" cy="284" r="3"/>
  <path class="fig-line" d="M150.0 356 H288.0 M173.0 356 V274.4"/>
  <path class="fig-line" d="M219.0 356 V359"/>
  <text class="fig-note" x="219.0" y="369" text-anchor="middle">1</text>
  <path class="fig-line" d="M265.0 356 V359"/>
  <text class="fig-note" x="265.0" y="369" text-anchor="middle">2</text>
  <text class="fig-note" x="173.0" y="369" text-anchor="middle">0</text>
  <path class="fig-line" d="M170.0 308 H173.0"/>
  <text class="fig-note" x="167.0" y="312" text-anchor="end">2</text>
  <polyline class="fig-line panels-curve" points="166.1,281.9 168.4,288.2 170.7,294.3 173.0,300.0 175.3,305.5 177.6,310.6 179.9,315.5 182.2,320.2 184.5,324.5 186.8,328.6 189.1,332.3 191.4,335.8 193.7,339.1 196.0,342.0 198.3,344.7 200.6,347.0 202.9,349.1 205.2,351.0 207.5,352.5 209.8,353.8 212.1,354.7 214.4,355.4 216.7,355.9 219.0,356.0 221.3,355.9 223.6,355.4 225.9,354.7 228.2,353.8 230.5,352.5 232.8,351.0 235.1,349.1 237.4,347.0 239.7,344.7 242.0,342.0 244.3,339.1 246.6,335.8 248.9,332.3 251.2,328.6 253.5,324.5 255.8,320.2 258.1,315.5 260.4,310.6 262.7,305.5 265.0,300.0 267.3,294.3 269.6,288.2 271.9,281.9"/>
  <circle class="panels-old" cx="219.0" cy="356.0" r="3.5"/>
  <circle class="panels-old" cx="196.0" cy="342.0" r="3.5"/>
  <circle class="panels-j" cx="173.0" cy="300.0" r="4"/>
</svg>
```

```html figure=bowl
<svg viewBox="0 0 300 132" role="img" aria-label="Left, convex: a U-shaped curve with one lowest point, marked with a ring. Right, not convex: a wavy curve with two dips; the left dip is the lowest point, and the right dip is higher, with the curve rising on both sides of it.">
  <style>.bowl-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 2; } .bowl-dip { fill: var(--bg); stroke: var(--muted); }</style>
  <text class="fig-text" x="8" y="16">convex</text>
  <text class="fig-text" x="160" y="16">not convex</text>
  <polyline class="fig-line fig-focus" points="12.0,28.0 15.2,35.8 18.3,43.2 21.4,50.2 24.6,56.8 27.8,63.0 30.9,68.8 34.0,74.2 37.2,79.2 40.4,83.8 43.5,88.0 46.7,91.8 49.8,95.2 53.0,98.2 56.1,100.8 59.2,103.0 62.4,104.8 65.5,106.2 68.7,107.2 71.8,107.8 75.0,108.0 78.2,107.8 81.3,107.2 84.4,106.2 87.6,104.8 90.8,103.0 93.9,100.8 97.1,98.2 100.2,95.2 103.3,91.8 106.5,88.0 109.7,83.8 112.8,79.2 115.9,74.2 119.1,68.8 122.2,63.0 125.4,56.8 128.6,50.2 131.7,43.2 134.8,35.8 138.0,28.0"/>
  <circle class="bowl-ring" cx="75" cy="108" r="4"/>
  <text class="fig-note" x="75" y="126" text-anchor="middle">one lowest point</text>
  <polyline class="fig-line fig-focus" points="162.0,39.8 163.6,50.7 165.2,60.3 166.8,68.9 168.4,76.4 170.0,83.0 171.6,88.6 173.2,93.4 174.8,97.5 176.4,100.7 178.0,103.4 179.6,105.3 181.2,106.7 182.8,107.6 184.4,108.0 186.0,108.0 187.6,107.5 189.2,106.7 190.8,105.6 192.4,104.2 194.0,102.6 195.6,100.8 197.2,98.9 198.8,96.8 200.4,94.6 202.0,92.3 203.6,90.0 205.2,87.6 206.8,85.3 208.4,83.0 210.0,80.8 211.6,78.6 213.2,76.5 214.8,74.5 216.4,72.6 218.0,70.9 219.6,69.3 221.2,67.9 222.8,66.6 224.4,65.5 226.0,64.6 227.6,63.8 229.2,63.3 230.8,62.9 232.4,62.7 234.0,62.6 235.6,62.8 237.2,63.1 238.8,63.5 240.4,64.1 242.0,64.8 243.6,65.7 245.2,66.7 246.8,67.7 248.4,68.8 250.0,70.0 251.6,71.2 253.2,72.5 254.8,73.7 256.4,74.9 258.0,76.0 259.6,77.0 261.2,77.9 262.8,78.6 264.4,79.2 266.0,79.5 267.6,79.6 269.2,79.3 270.8,78.7 272.4,77.7 274.0,76.3 275.6,74.5 277.2,72.1 278.8,69.1 280.4,65.5 282.0,61.3 283.6,56.3 285.2,50.5 286.8,43.9 288.4,36.4 290.0,28.0"/>
  <circle class="bowl-ring" cx="184.4" cy="108.0" r="4"/>
  <circle class="bowl-dip" cx="267.6" cy="79.6" r="4"/>
  <text class="fig-note" x="184.4" y="126" text-anchor="middle">lowest</text>
  <text class="fig-note" x="292" y="99.6" text-anchor="end">higher dip</text>
</svg>
```
