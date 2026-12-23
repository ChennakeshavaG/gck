## Figures

```html figure=houses
<svg viewBox="0 0 300 176" role="img" aria-label="A table of four houses, size x in square feet and price y in thousands of dollars: 2104 and 460, 1416 and 232, 1534 and 315, 852 and 178, and a new house of size 900 with price unknown. Beside it the four houses as dots on axes of size and price, and a dashed vertical line at size 900 marked with a question mark.">
  <style>.houses-dot { fill: var(--fg); } .houses-ask { fill: var(--accent); } .houses-dash { fill: none; stroke: var(--accent); stroke-dasharray: 3 3; }</style>
  <text class="fig-note" x="34" y="16" text-anchor="middle">size x</text>
  <text class="fig-note" x="96" y="16" text-anchor="middle">price y</text>
  <path class="fig-line" d="M8 24 H124"/>
  <text class="fig-text" x="34" y="42" text-anchor="middle">2104</text>
  <text class="fig-text" x="96" y="42" text-anchor="middle">460</text>
  <text class="fig-text" x="34" y="61" text-anchor="middle">1416</text>
  <text class="fig-text" x="96" y="61" text-anchor="middle">232</text>
  <text class="fig-text" x="34" y="80" text-anchor="middle">1534</text>
  <text class="fig-text" x="96" y="80" text-anchor="middle">315</text>
  <text class="fig-text" x="34" y="99" text-anchor="middle">852</text>
  <text class="fig-text" x="96" y="99" text-anchor="middle">178</text>
  <path class="fig-line" d="M8 116 H124"/>
  <text class="fig-text" x="34" y="134" text-anchor="middle">900</text>
  <text class="fig-text houses-ask" x="96" y="134" text-anchor="middle">?</text>
  <rect class="fig-line fig-focus" x="10" y="121" width="112" height="19" rx="3"/>
  <path class="fig-line" d="M152 20 V150 H292"/>
  <text class="fig-note" x="158" y="18">price</text>
  <text class="fig-note" x="292" y="144" text-anchor="end">size</text>
  <path class="fig-line" d="M208.67 150 V154"/>
  <text class="fig-note" x="208.67" y="166" text-anchor="middle">1000</text>
  <path class="fig-line" d="M265.33 150 V154"/>
  <text class="fig-note" x="265.33" y="166" text-anchor="middle">2000</text>
  <path class="fig-line" d="M148 99.6 H152"/>
  <text class="fig-note" x="146" y="103.6" text-anchor="end">200</text>
  <path class="fig-line" d="M148 49.2 H152"/>
  <text class="fig-note" x="146" y="53.2" text-anchor="end">400</text>
  <circle class="houses-dot" cx="271.23" cy="34.08" r="3"/>
  <circle class="houses-dot" cx="232.24" cy="91.54" r="3"/>
  <circle class="houses-dot" cx="238.93" cy="70.62" r="3"/>
  <circle class="houses-dot" cx="200.28" cy="105.14" r="3"/>
  <path class="houses-dash" d="M203 150 V56"/>
  <text class="fig-text houses-ask" x="203" y="48" text-anchor="middle">?</text>
</svg>
```

```html figure=parts
<svg viewBox="0 0 300 196" role="img" aria-label="Axes x from 0 to 8 and y from 0 to 5, and the straight line y = 0.5x + 1. A ring marks where it crosses the y axis, at 1: intercept c = 1. From x = 2 to x = 4 the line runs 2 to the right and rises 1, marked run 2 and rise 1.">
  <style>.parts-ring { fill: var(--bg); stroke: var(--accent); }</style>
  <path class="fig-line" d="M40 20 V168 H288"/>
  <text class="fig-note" x="46" y="20">y</text>
  <text class="fig-note" x="288" y="160" text-anchor="end">x</text>
  <path class="fig-line" d="M100 168 V172"/>
  <text class="fig-note" x="100" y="186" text-anchor="middle">2</text>
  <path class="fig-line" d="M160 168 V172"/>
  <text class="fig-note" x="160" y="186" text-anchor="middle">4</text>
  <path class="fig-line" d="M220 168 V172"/>
  <text class="fig-note" x="220" y="186" text-anchor="middle">6</text>
  <path class="fig-line" d="M280 168 V172"/>
  <text class="fig-note" x="280" y="186" text-anchor="middle">8</text>
  <text class="fig-note" x="40" y="186" text-anchor="middle">0</text>
  <path class="fig-line" d="M36 140 H40"/>
  <text class="fig-note" x="32" y="144" text-anchor="end">1</text>
  <path class="fig-line" d="M36 112 H40"/>
  <text class="fig-note" x="32" y="116" text-anchor="end">2</text>
  <path class="fig-line" d="M36 84 H40"/>
  <text class="fig-note" x="32" y="88" text-anchor="end">3</text>
  <path class="fig-line" d="M36 56 H40"/>
  <text class="fig-note" x="32" y="60" text-anchor="end">4</text>
  <path class="fig-line" d="M36 28 H40"/>
  <text class="fig-note" x="32" y="32" text-anchor="end">5</text>
  <path class="fig-line" d="M40 140 L280 28"/>
  <path class="fig-line fig-focus" d="M100 112 H160 M100 108 V116 M160 108 V116 M160 112 V84 M156 84 H164" stroke-width="2"/>
  <text class="fig-text" x="130" y="128" text-anchor="middle">run 2</text>
  <text class="fig-text" x="168" y="102">rise 1</text>
  <circle class="parts-ring" cx="40" cy="140" r="3.5"/>
  <text class="fig-text" x="50" y="158">intercept c = 1</text>
  <text class="fig-note" x="212" y="110">y = 0.5x + 1</text>
</svg>
```

```html figure=twonumbers
<svg viewBox="0 0 300 254" role="img" aria-label="Two panels on the same axes. Top, change c: three parallel lines with slope 0.5 that cross the y axis at c = 0, 1 and 2. Bottom, change m: three lines through the point where y = 1 on the y axis, with slopes m = 0 (level), 0.5 and 1 (steepest).">
  <style>.twonumbers-ring { fill: var(--bg); stroke: var(--muted); }</style>
  <text class="fig-text" x="8" y="14">c: line moves</text>
  <path class="fig-line" d="M46 22 V108 H290"/>
  <text class="fig-note" x="52" y="30">y</text>
  <text class="fig-note" x="290" y="102" text-anchor="end">x</text>
  <path class="fig-line fig-focus" d="M46 108 L286 44"/>
  <path class="fig-line" d="M46 92 L286 28"/>
  <path class="fig-line fig-focus" d="M46 76 L286 12"/>
  <text class="fig-text" x="40" y="112" text-anchor="end">c = 0</text>
  <text class="fig-note" x="40" y="96" text-anchor="end">c = 1</text>
  <text class="fig-text" x="40" y="80" text-anchor="end">c = 2</text>
  <text class="fig-text" x="8" y="150">m: line turns</text>
  <path class="fig-line" d="M46 158 V244 H290"/>
  <text class="fig-note" x="52" y="166">y</text>
  <text class="fig-note" x="290" y="238" text-anchor="end">x</text>
  <path class="fig-line fig-focus" d="M46 228 L286 228"/>
  <path class="fig-line" d="M46 228 L286 164"/>
  <path class="fig-line fig-focus" d="M46 228 L196 148"/>
  <circle class="twonumbers-ring" cx="46" cy="228" r="3.5"/>
  <text class="fig-text" x="286" y="222" text-anchor="end">m = 0</text>
  <text class="fig-note" x="286" y="156" text-anchor="end">m = 0.5</text>
  <text class="fig-text" x="202" y="152">m = 1</text>
</svg>
```

```html figure=flow
<svg viewBox="0 0 300 180" role="img" aria-label="Two rows. Training: training set, then learning algorithm, then the two parameters theta 0 = -42.8 and theta 1 = 0.23. An arrow takes the parameters down into the hypothesis h theta of x = -42.8 + 0.23x. Predicting: a new house x = 900 goes into the hypothesis, which gives the price y-hat = 164. Below: -42.8 + 0.23 times 900 = 164.">
  <style>.flow-th { fill: none; stroke: var(--fg); stroke-width: 1.1; } .flow-thn { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <defs><marker id="flow-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" x="8" y="22" width="84" height="42" rx="4"/>
  <text class="fig-note" x="50" y="40" text-anchor="middle">training</text>
  <text class="fig-note" x="50" y="55" text-anchor="middle">set</text>
  <rect class="fig-box" x="108" y="22" width="84" height="42" rx="4"/>
  <text class="fig-note" x="150" y="40" text-anchor="middle">learning</text>
  <text class="fig-note" x="150" y="55" text-anchor="middle">algorithm</text>
  <rect class="fig-box fig-focus" id="flow-theta" x="208" y="22" width="84" height="42" rx="4"/>
  <ellipse class="flow-th" cx="219.9" cy="36.1" rx="2.5" ry="3.9"/><path class="flow-th" d="M217.4 36.1 H222.4"/><text class="fig-text" x="223.2" y="40">0 = -42.8</text>
  <ellipse class="flow-th" cx="223.2" cy="51.1" rx="2.5" ry="3.9"/><path class="flow-th" d="M220.7 51.1 H225.7"/><text class="fig-text" x="226.5" y="55">1 = 0.23</text>
  <path class="fig-line" d="M92 43 H108" marker-end="url(#flow-arrow)"/>
  <path class="fig-line" d="M192 43 H208" marker-end="url(#flow-arrow)" data-to="flow-theta"/>
  <rect class="fig-box" x="8" y="106" width="76" height="42" rx="4"/>
  <text class="fig-note" x="46" y="124" text-anchor="middle">new house</text>
  <text class="fig-text" x="46" y="139" text-anchor="middle">x = 900</text>
  <rect class="fig-box" id="flow-h" x="100" y="106" width="112" height="42" rx="4"/>
  <text class="fig-text" x="132.9" y="124">h</text><ellipse class="flow-th" cx="142.8" cy="120.1" rx="2.5" ry="3.9"/><path class="flow-th" d="M140.3 120.1 H145.3"/><text class="fig-text" x="146.1" y="124">(x) =</text>
  <text class="fig-text" x="156" y="139" text-anchor="middle">-42.8 + 0.23x</text>
  <rect class="fig-box" id="flow-y" x="228" y="106" width="64" height="42" rx="4"/>
  <text class="fig-text" x="260" y="131" text-anchor="middle">ŷ = 164</text>
  <path class="fig-line" d="M84 127 H100" marker-end="url(#flow-arrow)" data-to="flow-h"/>
  <path class="fig-line" d="M212 127 H228" marker-end="url(#flow-arrow)" data-to="flow-y"/>
  <path class="fig-line" d="M250 64 V82 H180 V106" marker-end="url(#flow-arrow)" data-to="flow-h"/>
  <text class="fig-note" x="150" y="172" text-anchor="middle">-42.8 + 0.23 × 900 = 164</text>
</svg>
```

```html figure=space
<svg viewBox="0 0 300 306" role="img" aria-label="Top: twelve houses as dots, price against size, with four straight lines A, B, C and D, labelled where they cross the price axis. A follows the dots; B and D are too flat; C is too steep and too high. Bottom: the same four lines as points on axes of slope (across) and intercept (up): A at slope 0.15 and intercept 50, B at 0.08 and 180, C at 0.2 and 100, D at 0.02 and 300.">
  <style>.space-dot { fill: var(--fg); } .space-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.2; } .space-best { fill: var(--accent); stroke: var(--accent); }</style>
  <path class="fig-line" d="M44 16 V142 H292"/>
  <text class="fig-note" x="50" y="16">price</text>
  <text class="fig-note" x="292" y="136" text-anchor="end">size</text>
  <path class="fig-line fig-focus" d="M44 130 L288 22"/>
  <text class="fig-text" x="38" y="134" text-anchor="end">A</text>
  <path class="fig-line" d="M44 98.8 L288 41.2"/>
  <text class="fig-text" x="38" y="102.8" text-anchor="end">B</text>
  <path class="fig-line" d="M44 118 L206.67 22"/>
  <text class="fig-text" x="38" y="122" text-anchor="end">C</text>
  <path class="fig-line" d="M44 70 L288 55.6"/>
  <text class="fig-text" x="38" y="74" text-anchor="end">D</text>
  <circle class="space-dot" cx="110.69" cy="97.6" r="3"/>
  <circle class="space-dot" cx="121.27" cy="100.24" r="3"/>
  <circle class="space-dot" cx="133.47" cy="84.4" r="3"/>
  <circle class="space-dot" cx="145.67" cy="87.28" r="3"/>
  <circle class="space-dot" cx="156.24" cy="73.12" r="3"/>
  <circle class="space-dot" cx="166" cy="81.28" r="3"/>
  <circle class="space-dot" cx="178.2" cy="68.56" r="3"/>
  <circle class="space-dot" cx="190.4" cy="71.92" r="3"/>
  <circle class="space-dot" cx="202.6" cy="56.08" r="3"/>
  <circle class="space-dot" cx="218.87" cy="47.92" r="3"/>
  <circle class="space-dot" cx="239.2" cy="47.2" r="3"/>
  <circle class="space-dot" cx="259.53" cy="33.52" r="3"/>
  <path class="fig-line" d="M44 174 V284 H292"/>
  <text class="fig-note" x="50" y="174">intercept</text>
  <text class="fig-note" x="292" y="278" text-anchor="end">slope</text>
  <path class="fig-line" d="M141.6 284 V288"/>
  <text class="fig-note" x="141.6" y="300" text-anchor="middle">0.1</text>
  <path class="fig-line" d="M239.2 284 V288"/>
  <text class="fig-note" x="239.2" y="300" text-anchor="middle">0.2</text>
  <text class="fig-note" x="44" y="300" text-anchor="middle">0</text>
  <path class="fig-line" d="M40 232 H44"/>
  <text class="fig-note" x="38" y="236" text-anchor="end">200</text>
  <path class="fig-line" d="M40 180 H44"/>
  <text class="fig-note" x="38" y="184" text-anchor="end">400</text>
  <circle class="space-best" cx="190.4" cy="271" r="3.5"/>
  <text class="fig-text" x="198.4" y="275">A</text>
  <circle class="space-ring" cx="122.08" cy="237.2" r="3.5"/>
  <text class="fig-text" x="130.08" y="241.2">B</text>
  <circle class="space-ring" cx="239.2" cy="258" r="3.5"/>
  <text class="fig-text" x="247.2" y="262">C</text>
  <circle class="space-ring" cx="63.52" cy="206" r="3.5"/>
  <text class="fig-text" x="71.52" y="210">D</text>
</svg>
```

```html figure=shape
<svg viewBox="0 0 300 300" role="img" aria-label="Two panels with the same twelve made-up points, an extent from about 7.7 falling slowly and then faster to about 3.9, over the years 1979 to 2012. Top: a straight line; the points sit below it at both ends and above it in the middle, and it predicts 3.5 for 2020. Bottom: a curve with an x squared term that follows the points; it predicts 1.7 for 2020. A dotted line marks the last data year.">
  <style>.shape-dot { fill: var(--fg); } .shape-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .shape-end { fill: none; stroke: var(--muted); stroke-dasharray: 2 3; }</style>
  <text class="fig-text" x="8" y="14">straight line</text>
  <path class="fig-line" d="M40 22 V116 H288"/>
  <path class="fig-line" d="M36 76 H40"/>
  <text class="fig-note" x="34" y="80" text-anchor="end">4</text>
  <path class="fig-line" d="M36 36 H40"/>
  <text class="fig-note" x="34" y="40" text-anchor="end">8</text>
  <path class="shape-end" d="M233.17 26 V116"/>
  <polyline class="fig-line fig-focus" points="40,33.95 42.93,34.53 45.85,35.11 48.78,35.69 51.71,36.27 54.63,36.85 57.56,37.43 60.49,38.01 63.41,38.59 66.34,39.17 69.27,39.74 72.2,40.32 75.12,40.9 78.05,41.48 80.98,42.06 83.9,42.64 86.83,43.22 89.76,43.8 92.68,44.38 95.61,44.96 98.54,45.54 101.46,46.12 104.39,46.7 107.32,47.28 110.24,47.86 113.17,48.44 116.1,49.02 119.02,49.6 121.95,50.18 124.88,50.76 127.8,51.34 130.73,51.92 133.66,52.49 136.59,53.07 139.51,53.65 142.44,54.23 145.37,54.81 148.29,55.39 151.22,55.97 154.15,56.55 157.07,57.13 160,57.71 162.93,58.29 165.85,58.87 168.78,59.45 171.71,60.03 174.63,60.61 177.56,61.19 180.49,61.77 183.41,62.35 186.34,62.93 189.27,63.51 192.2,64.09 195.12,64.66 198.05,65.24 200.98,65.82 203.9,66.4 206.83,66.98 209.76,67.56 212.68,68.14 215.61,68.72 218.54,69.3 221.46,69.88 224.39,70.46 227.32,71.04 230.24,71.62 233.17,72.2 236.1,72.78 239.02,73.36 241.95,73.94 244.88,74.52 247.8,75.1 250.73,75.68 253.66,76.26 256.59,76.84 259.51,77.41 262.44,77.99 265.37,78.57 268.29,79.15 271.22,79.73 274.15,80.31 277.07,80.89 280,81.47"/>
  <circle class="shape-dot" cx="40" cy="39" r="3"/>
  <circle class="shape-dot" cx="57.56" cy="42.31" r="3"/>
  <circle class="shape-dot" cx="75.12" cy="38.76" r="3"/>
  <circle class="shape-dot" cx="92.68" cy="43.33" r="3"/>
  <circle class="shape-dot" cx="110.24" cy="43.54" r="3"/>
  <circle class="shape-dot" cx="127.8" cy="50.38" r="3"/>
  <circle class="shape-dot" cx="145.37" cy="49.34" r="3"/>
  <circle class="shape-dot" cx="162.93" cy="56.43" r="3"/>
  <circle class="shape-dot" cx="180.49" cy="59.66" r="3"/>
  <circle class="shape-dot" cx="198.05" cy="62.52" r="3"/>
  <circle class="shape-dot" cx="215.61" cy="74.5" r="3"/>
  <circle class="shape-dot" cx="233.17" cy="77.12" r="3"/>
  <circle class="shape-ring" cx="280" cy="81.47" r="3.5"/>
  <text class="fig-text" x="292" y="14" text-anchor="end">2020: 3.5</text>
  <text class="fig-note" x="57.56" y="57" text-anchor="middle">below</text>
  <text class="fig-note" x="136.59" y="33" text-anchor="middle">above</text>
  <text class="fig-note" x="209.76" y="90" text-anchor="middle">below</text>
  <text class="fig-text" x="8" y="160">with an x² term</text>
  <path class="fig-line" d="M40 168 V262 H288"/>
  <path class="fig-line" d="M36 222 H40"/>
  <text class="fig-note" x="34" y="226" text-anchor="end">4</text>
  <path class="fig-line" d="M36 182 H40"/>
  <text class="fig-note" x="34" y="186" text-anchor="end">8</text>
  <path class="shape-end" d="M233.17 172 V262"/>
  <polyline class="fig-line fig-focus" points="40,185.75 42.93,185.76 45.85,185.79 48.78,185.83 51.71,185.89 54.63,185.97 57.56,186.07 60.49,186.18 63.41,186.31 66.34,186.46 69.27,186.62 72.2,186.81 75.12,187.01 78.05,187.23 80.98,187.46 83.9,187.72 86.83,187.99 89.76,188.28 92.68,188.59 95.61,188.91 98.54,189.25 101.46,189.61 104.39,189.99 107.32,190.39 110.24,190.8 113.17,191.23 116.1,191.68 119.02,192.14 121.95,192.62 124.88,193.12 127.8,193.64 130.73,194.18 133.66,194.73 136.59,195.3 139.51,195.89 142.44,196.5 145.37,197.12 148.29,197.76 151.22,198.42 154.15,199.09 157.07,199.79 160,200.5 162.93,201.23 165.85,201.98 168.78,202.74 171.71,203.52 174.63,204.32 177.56,205.14 180.49,205.97 183.41,206.83 186.34,207.7 189.27,208.58 192.2,209.49 195.12,210.41 198.05,211.35 200.98,212.31 203.9,213.28 206.83,214.28 209.76,215.29 212.68,216.31 215.61,217.36 218.54,218.42 221.46,219.5 224.39,220.6 227.32,221.72 230.24,222.85 233.17,224 236.1,225.17 239.02,226.36 241.95,227.56 244.88,228.78 247.8,230.02 250.73,231.28 253.66,232.55 256.59,233.85 259.51,235.16 262.44,236.48 265.37,237.83 268.29,239.19 271.22,240.57 274.15,241.97 277.07,243.38 280,244.82"/>
  <circle class="shape-dot" cx="40" cy="185" r="3"/>
  <circle class="shape-dot" cx="57.56" cy="188.31" r="3"/>
  <circle class="shape-dot" cx="75.12" cy="184.76" r="3"/>
  <circle class="shape-dot" cx="92.68" cy="189.33" r="3"/>
  <circle class="shape-dot" cx="110.24" cy="189.54" r="3"/>
  <circle class="shape-dot" cx="127.8" cy="196.38" r="3"/>
  <circle class="shape-dot" cx="145.37" cy="195.34" r="3"/>
  <circle class="shape-dot" cx="162.93" cy="202.44" r="3"/>
  <circle class="shape-dot" cx="180.49" cy="205.66" r="3"/>
  <circle class="shape-dot" cx="198.05" cy="208.52" r="3"/>
  <circle class="shape-dot" cx="215.61" cy="220.5" r="3"/>
  <circle class="shape-dot" cx="233.17" cy="223.12" r="3"/>
  <circle class="shape-ring" cx="280" cy="244.82" r="3.5"/>
  <text class="fig-text" x="292" y="160" text-anchor="end">2020: 1.7</text>
  <text class="fig-note" x="45.85" y="278" text-anchor="middle">1980</text>
  <text class="fig-note" x="162.93" y="278" text-anchor="middle">2000</text>
  <text class="fig-note" x="280" y="278" text-anchor="middle">2020</text>
  <text class="fig-note" x="233.17" y="292" text-anchor="middle">last data</text>
</svg>
```

```html figure=bestfit
<svg viewBox="0 0 300 282" role="img" aria-label="Top: houses as dots, price against size, and a fitted line. Two houses of the same size have different prices, the higher one near a park and the lower one with no park; the line passes between them. Bottom: forty sales as small grey dots, six of them drawn larger. A solid line fitted to the six and a dashed line fitted to all forty have different slopes.">
  <style>.bestfit-dot { fill: var(--fg); } .bestfit-pop { fill: var(--muted); } .bestfit-hit { fill: var(--accent); } .bestfit-all { fill: none; stroke: var(--muted); stroke-dasharray: 5 4; }</style>
  <text class="fig-text" x="8" y="14">same size</text>
  <path class="fig-line" d="M44 20 V128 H292"/>
  <text class="fig-note" x="50" y="28">price</text>
  <text class="fig-note" x="292" y="122" text-anchor="end">size</text>
  <path class="fig-line fig-focus" d="M53.76 104.6 L278.24 14.9"/>
  <circle class="bestfit-dot" cx="73.28" cy="100.7" r="3"/>
  <circle class="bestfit-dot" cx="92.8" cy="84.32" r="3"/>
  <circle class="bestfit-dot" cx="107.44" cy="87.7" r="3"/>
  <circle class="bestfit-dot" cx="180.64" cy="50" r="3"/>
  <circle class="bestfit-dot" cx="209.92" cy="47.4" r="3"/>
  <circle class="bestfit-dot" cx="239.2" cy="25.3" r="3"/>
  <circle class="bestfit-dot" cx="258.72" cy="27.9" r="3"/>
  <circle class="bestfit-hit" cx="141.6" cy="60.4" r="3.5"/>
  <text class="fig-text" x="133.6" y="64.4" text-anchor="end">park nearby</text>
  <circle class="bestfit-hit" cx="141.6" cy="78.6" r="3.5"/>
  <text class="fig-text" x="149.6" y="82.6">no park</text>
  <text class="fig-text" x="8" y="164">six or all sales</text>
  <path class="fig-line" d="M44 172 V270 H292"/>
  <text class="fig-note" x="50" y="180">price</text>
  <text class="fig-note" x="292" y="264" text-anchor="end">size</text>
  <circle class="bestfit-pop" cx="112.29" cy="243.63" r="2"/>
  <circle class="bestfit-pop" cx="191.77" cy="207.35" r="2"/>
  <circle class="bestfit-pop" cx="235.17" cy="192.27" r="2"/>
  <circle class="bestfit-pop" cx="116.68" cy="233.24" r="2"/>
  <circle class="bestfit-pop" cx="94.39" cy="242.09" r="2"/>
  <circle class="bestfit-pop" cx="193.64" cy="201.93" r="2"/>
  <circle class="bestfit-pop" cx="201.13" cy="194.09" r="2"/>
  <circle class="bestfit-pop" cx="184.67" cy="206.32" r="2"/>
  <circle class="bestfit-pop" cx="160.41" cy="217" r="2"/>
  <circle class="bestfit-pop" cx="210.85" cy="193.44" r="2"/>
  <circle class="bestfit-pop" cx="252.31" cy="194.24" r="2"/>
  <circle class="bestfit-pop" cx="144.47" cy="223.08" r="2"/>
  <circle class="bestfit-pop" cx="255.28" cy="192.73" r="2"/>
  <circle class="bestfit-pop" cx="243.65" cy="186.55" r="2"/>
  <circle class="bestfit-pop" cx="107.99" cy="236.47" r="2"/>
  <circle class="bestfit-pop" cx="261.4" cy="192.37" r="2"/>
  <circle class="bestfit-pop" cx="125.22" cy="228.58" r="2"/>
  <circle class="bestfit-pop" cx="167.48" cy="222.12" r="2"/>
  <circle class="bestfit-pop" cx="183.44" cy="207.11" r="2"/>
  <circle class="bestfit-pop" cx="183.27" cy="202.68" r="2"/>
  <circle class="bestfit-pop" cx="253.92" cy="192" r="2"/>
  <circle class="bestfit-pop" cx="239.05" cy="180.83" r="2"/>
  <circle class="bestfit-pop" cx="96.95" cy="243.25" r="2"/>
  <circle class="bestfit-pop" cx="239.92" cy="176.11" r="2"/>
  <circle class="bestfit-pop" cx="180.16" cy="215.97" r="2"/>
  <circle class="bestfit-pop" cx="209.82" cy="198.67" r="2"/>
  <circle class="bestfit-pop" cx="181.07" cy="199.36" r="2"/>
  <circle class="bestfit-pop" cx="121.92" cy="220.89" r="2"/>
  <circle class="bestfit-pop" cx="266.39" cy="176.09" r="2"/>
  <circle class="bestfit-pop" cx="94.42" cy="250.45" r="2"/>
  <circle class="bestfit-pop" cx="123.76" cy="231.28" r="2"/>
  <circle class="bestfit-pop" cx="72.58" cy="265.67" r="2"/>
  <circle class="bestfit-pop" cx="189.47" cy="198.45" r="2"/>
  <circle class="bestfit-pop" cx="131.35" cy="227.1" r="2"/>
  <path class="bestfit-all" d="M53.76 255.77 L278.24 175.03"/>
  <path class="fig-line fig-focus" d="M53.76 241.15 L278.24 186.89"/>
  <circle class="bestfit-dot" cx="81.66" cy="245.91" r="3"/>
  <circle class="bestfit-dot" cx="125.27" cy="218.57" r="3"/>
  <circle class="bestfit-dot" cx="159.91" cy="196.78" r="3"/>
  <circle class="bestfit-dot" cx="187.3" cy="211.88" r="3"/>
  <circle class="bestfit-dot" cx="215.45" cy="206.18" r="3"/>
  <circle class="bestfit-dot" cx="234.96" cy="202.76" r="3"/>
</svg>
```

```html figure=dot
<svg viewBox="0 0 300 168" role="img" aria-label="A table with four columns: x0, always 1; x1, years of study; x2, skills score; x3, years of work. Row x: 1, 4, 7, 5. Row theta: 3, 1.5, 0.5, 1.2. Row product: 3, 6, 3.5, 6. The x0 column is outlined. Below: 3 + 6 + 3.5 + 6 = 18.5, the predicted income y-hat.">
  <style>.dot-th { fill: none; stroke: var(--fg); stroke-width: 1.1; } .dot-thn { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <rect class="fig-line fig-focus" x="66" y="4" width="60" height="114" rx="4"/>
  <text class="fig-text" x="96" y="18" text-anchor="middle">x0</text>
  <text class="fig-note" x="96" y="32" text-anchor="middle">always 1</text>
  <text class="fig-text" x="96" y="58" text-anchor="middle">1</text>
  <text class="fig-text" x="96" y="80" text-anchor="middle">3</text>
  <text class="fig-text" x="96" y="108" text-anchor="middle">3</text>
  <text class="fig-text" x="152" y="18" text-anchor="middle">x1</text>
  <text class="fig-note" x="152" y="32" text-anchor="middle">study</text>
  <text class="fig-text" x="152" y="58" text-anchor="middle">4</text>
  <text class="fig-text" x="152" y="80" text-anchor="middle">1.5</text>
  <text class="fig-text" x="152" y="108" text-anchor="middle">6</text>
  <text class="fig-text" x="208" y="18" text-anchor="middle">x2</text>
  <text class="fig-note" x="208" y="32" text-anchor="middle">skills</text>
  <text class="fig-text" x="208" y="58" text-anchor="middle">7</text>
  <text class="fig-text" x="208" y="80" text-anchor="middle">0.5</text>
  <text class="fig-text" x="208" y="108" text-anchor="middle">3.5</text>
  <text class="fig-text" x="264" y="18" text-anchor="middle">x3</text>
  <text class="fig-note" x="264" y="32" text-anchor="middle">work</text>
  <text class="fig-text" x="264" y="58" text-anchor="middle">5</text>
  <text class="fig-text" x="264" y="80" text-anchor="middle">1.2</text>
  <text class="fig-text" x="264" y="108" text-anchor="middle">6</text>
  <path class="fig-line" d="M8 40 H292 M8 90 H292"/>
  <text class="fig-note" x="8" y="58">x</text>
  <ellipse class="dot-thn" cx="11.3" cy="76.1" rx="2.5" ry="3.9"/><path class="dot-thn" d="M8.8 76.1 H13.8"/>
  <text class="fig-note" x="8" y="108">product</text>
  <text class="fig-text" x="150" y="140" text-anchor="middle">3 + 6 + 3.5 + 6 = 18.5</text>
  <text class="fig-note" x="150" y="158" text-anchor="middle">predicted income ŷ = 18.5</text>
</svg>
```
