## Figures

```html figure=chain
<svg viewBox="0 0 300 288" role="img" aria-label="Four boxes from top to bottom: weight j, z, h, cost J, joined by arrows. The slopes on the arrows are xj, then h(1 - h), then (h - y) divided by h(1 - h). The two h(1 - h), in dashed frames, cancel, and the product is (h - y) times xj.">
  <style>.chain-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .chain-side { fill: var(--accent); fill-opacity: 0.07; } .chain-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .chain-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .chain-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .chain-pt { fill: var(--muted); } .chain-dot { fill: var(--accent); }</style>
  <rect class="chain-soft" id="chain-b0" x="16" y="10" width="76" height="30" rx="4"/>
  <text class="fig-note" x="54.0" y="29.0" text-anchor="middle">weight j</text>
  <path class="chain-soft" d="M54.0 42 V73"/>
  <path class="chain-pt" data-to="chain-b1" d="M54.0 80 l-4 -8 h8 Z"/>
  <rect class="chain-soft" id="chain-b1" x="16" y="80" width="76" height="30" rx="4"/>
  <text class="fig-note" x="54.0" y="99.0" text-anchor="middle">z</text>
  <path class="chain-soft" d="M54.0 112 V143"/>
  <path class="chain-pt" data-to="chain-b2" d="M54.0 150 l-4 -8 h8 Z"/>
  <rect class="chain-soft" id="chain-b2" x="16" y="150" width="76" height="30" rx="4"/>
  <text class="fig-note" x="54.0" y="169.0" text-anchor="middle">h</text>
  <path class="chain-soft" d="M54.0 182 V213"/>
  <path class="chain-pt" data-to="chain-b3" d="M54.0 220 l-4 -8 h8 Z"/>
  <rect class="chain-hot" id="chain-b3" x="16" y="220" width="76" height="30" rx="4"/>
  <text class="fig-note" x="54.0" y="239.0" text-anchor="middle">cost J</text>
  <text class="fig-note" x="112.0" y="64.0">slope</text>
  <text class="fig-text" x="156.0" y="64.0">xj</text>
  <text class="fig-note" x="112.0" y="134.0">slope</text>
  <rect class="chain-old" x="156.0" y="120.0" width="64.8" height="20" rx="4"/>
  <text class="fig-text" x="188.4" y="134.0" text-anchor="middle">h(1 - h)</text>
  <text class="fig-note" x="112.0" y="204.0">slope</text>
  <text class="fig-text" x="190.0" y="193.0" text-anchor="middle">h - y</text>
  <path class="chain-soft" d="M156 200.0 H226"/>
  <rect class="chain-old" x="158.5" y="204.0" width="64.8" height="20" rx="4"/>
  <text class="fig-text" x="190.9" y="218.0" text-anchor="middle">h(1 - h)</text>
  <text class="fig-note" x="16.0" y="276.0">multiplied:</text>
  <text class="fig-text" x="112.0" y="276.0">(h - y) times xj</text>
</svg>
```

```html figure=sums
<svg viewBox="0 0 300 264" role="img" aria-label="A drawn table of one step. For each of six rows: h, the error, the error times x1 and the error times x2. Rows 2, 5 and 6 have errors near 1, the others near 0. The sums are 2.9955, 18.4727 and 22.2685; divided by 6, times 0.3 and subtracted from 0.5 they give the new weights 0.350, -0.424 and -0.613.">
  <style>.sums-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .sums-side { fill: var(--accent); fill-opacity: 0.07; } .sums-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .sums-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .sums-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .sums-pt { fill: var(--muted); } .sums-dot { fill: var(--accent); }</style>
  <rect class="sums-side" x="4" y="46" width="292" height="20"/>
  <rect class="sums-side" x="4" y="106" width="292" height="20"/>
  <rect class="sums-side" x="4" y="126" width="292" height="20"/>
  <text class="fig-note" x="10.0" y="20.0">row</text>
  <text class="fig-note" x="92.0" y="20.0" text-anchor="end">h</text>
  <text class="fig-note" x="152.0" y="20.0" text-anchor="end">error</text>
  <text class="fig-note" x="222.0" y="20.0" text-anchor="end">times x1</text>
  <text class="fig-note" x="292.0" y="20.0" text-anchor="end">times x2</text>
  <path class="fig-line" d="M4 27.5 H296"/>
  <text class="fig-note" x="10.0" y="40.0">1</text>
  <text class="fig-note" x="92.0" y="40.0" text-anchor="end">0.9986</text>
  <text class="fig-note" x="152.0" y="40.0" text-anchor="end">-0.0014</text>
  <text class="fig-note" x="222.0" y="40.0" text-anchor="end">-0.0075</text>
  <text class="fig-note" x="292.0" y="40.0" text-anchor="end">-0.0091</text>
  <text class="fig-text" x="10.0" y="60.0">2</text>
  <text class="fig-text" x="92.0" y="60.0" text-anchor="end">0.9985</text>
  <text class="fig-text" x="152.0" y="60.0" text-anchor="end">0.9985</text>
  <text class="fig-text" x="222.0" y="60.0" text-anchor="end">4.9925</text>
  <text class="fig-text" x="292.0" y="60.0" text-anchor="end">6.9895</text>
  <text class="fig-note" x="10.0" y="80.0">3</text>
  <text class="fig-note" x="92.0" y="80.0" text-anchor="end">0.9994</text>
  <text class="fig-note" x="152.0" y="80.0" text-anchor="end">-0.0006</text>
  <text class="fig-note" x="222.0" y="80.0" text-anchor="end">-0.0044</text>
  <text class="fig-note" x="292.0" y="80.0" text-anchor="end">-0.0033</text>
  <text class="fig-note" x="10.0" y="100.0">4</text>
  <text class="fig-note" x="92.0" y="100.0" text-anchor="end">0.9998</text>
  <text class="fig-note" x="152.0" y="100.0" text-anchor="end">-0.0002</text>
  <text class="fig-note" x="222.0" y="100.0" text-anchor="end">-0.0018</text>
  <text class="fig-note" x="292.0" y="100.0" text-anchor="end">-0.0014</text>
  <text class="fig-text" x="10.0" y="120.0">5</text>
  <text class="fig-text" x="92.0" y="120.0" text-anchor="end">0.9994</text>
  <text class="fig-text" x="152.0" y="120.0" text-anchor="end">0.9994</text>
  <text class="fig-text" x="222.0" y="120.0" text-anchor="end">5.9967</text>
  <text class="fig-text" x="292.0" y="120.0" text-anchor="end">7.9956</text>
  <text class="fig-text" x="10.0" y="140.0">6</text>
  <text class="fig-text" x="92.0" y="140.0" text-anchor="end">0.9996</text>
  <text class="fig-text" x="152.0" y="140.0" text-anchor="end">0.9996</text>
  <text class="fig-text" x="222.0" y="140.0" text-anchor="end">7.4972</text>
  <text class="fig-text" x="292.0" y="140.0" text-anchor="end">7.2973</text>
  <path class="fig-line" d="M4 153.5 H296"/>
  <text class="fig-note" x="10.0" y="168.0">sum</text>
  <text class="fig-note" x="152.0" y="168.0" text-anchor="end">2.9955</text>
  <text class="fig-note" x="222.0" y="168.0" text-anchor="end">18.4727</text>
  <text class="fig-note" x="292.0" y="168.0" text-anchor="end">22.2685</text>
  <text class="fig-note" x="10.0" y="188.0">divided by 6</text>
  <text class="fig-note" x="152.0" y="188.0" text-anchor="end">0.4992</text>
  <text class="fig-note" x="222.0" y="188.0" text-anchor="end">3.0788</text>
  <text class="fig-note" x="292.0" y="188.0" text-anchor="end">3.7114</text>
  <text class="fig-note" x="10.0" y="208.0">times 0.3</text>
  <text class="fig-note" x="152.0" y="208.0" text-anchor="end">0.1498</text>
  <text class="fig-note" x="222.0" y="208.0" text-anchor="end">0.9236</text>
  <text class="fig-note" x="292.0" y="208.0" text-anchor="end">1.1134</text>
  <text class="fig-note" x="10.0" y="228.0">old weight</text>
  <text class="fig-note" x="152.0" y="228.0" text-anchor="end">0.5</text>
  <text class="fig-note" x="222.0" y="228.0" text-anchor="end">0.5</text>
  <text class="fig-note" x="292.0" y="228.0" text-anchor="end">0.5</text>
  <path class="fig-line" d="M4 235.5 H296"/>
  <text class="fig-text" x="10.0" y="252.0">new weight</text>
  <text class="fig-text" x="152.0" y="252.0" text-anchor="end">0.350</text>
  <text class="fig-text" x="222.0" y="252.0" text-anchor="end">-0.424</text>
  <text class="fig-text" x="292.0" y="252.0" text-anchor="end">-0.613</text>
</svg>
```

```html figure=zigzag
<svg viewBox="0 0 300 240" role="img" aria-label="The cost J over ten steps from the same start, 3.65. With rate 0.3 it goes 3.43, 3.78, 3.12, 3.89, 2.81, 3.99, 2.53, 4.06, 2.27, 4.08, up and down. With rate 0.05 it falls to 0.71 in three steps and then slowly to 0.63.">
  <style>.zigzag-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .zigzag-side { fill: var(--accent); fill-opacity: 0.07; } .zigzag-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .zigzag-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .zigzag-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .zigzag-pt { fill: var(--muted); } .zigzag-dot { fill: var(--accent); }</style>
  <path class="fig-line" d="M36.5 16 V196.5 H290"/>
  <path class="zigzag-old" d="M44.0 50.0 L68.0 96.8 L92.0 140.9 L116.0 167.4 L140.0 169.4 L164.0 169.7 L188.0 170.0 L212.0 170.2 L236.0 170.4 L260.0 170.7 L284.0 170.9"/>
  <path class="zigzag-hot" d="M44.0 50.0 L68.0 58.8 L92.0 44.9 L116.0 71.4 L140.0 40.3 L164.0 83.4 L188.0 36.3 L212.0 94.8 L236.0 33.5 L260.0 105.0 L284.0 32.6"/>
  <circle class="zigzag-ring" cx="68.0" cy="96.8" r="3"/>
  <circle class="zigzag-ring" cx="92.0" cy="140.9" r="3"/>
  <circle class="zigzag-ring" cx="116.0" cy="167.4" r="3"/>
  <circle class="zigzag-ring" cx="140.0" cy="169.4" r="3"/>
  <circle class="zigzag-ring" cx="164.0" cy="169.7" r="3"/>
  <circle class="zigzag-ring" cx="188.0" cy="170.0" r="3"/>
  <circle class="zigzag-ring" cx="212.0" cy="170.2" r="3"/>
  <circle class="zigzag-ring" cx="236.0" cy="170.4" r="3"/>
  <circle class="zigzag-ring" cx="260.0" cy="170.7" r="3"/>
  <circle class="zigzag-ring" cx="284.0" cy="170.9" r="3"/>
  <circle class="zigzag-dot" cx="44.0" cy="50.0" r="3.5"/>
  <circle class="zigzag-dot" cx="68.0" cy="58.8" r="3.5"/>
  <circle class="zigzag-dot" cx="92.0" cy="44.9" r="3.5"/>
  <circle class="zigzag-dot" cx="116.0" cy="71.4" r="3.5"/>
  <circle class="zigzag-dot" cx="140.0" cy="40.3" r="3.5"/>
  <circle class="zigzag-dot" cx="164.0" cy="83.4" r="3.5"/>
  <circle class="zigzag-dot" cx="188.0" cy="36.3" r="3.5"/>
  <circle class="zigzag-dot" cx="212.0" cy="94.8" r="3.5"/>
  <circle class="zigzag-dot" cx="236.0" cy="33.5" r="3.5"/>
  <circle class="zigzag-dot" cx="260.0" cy="105.0" r="3.5"/>
  <circle class="zigzag-dot" cx="284.0" cy="32.6" r="3.5"/>
  <text class="fig-text" x="254.0" y="128.0" text-anchor="end">rate 0.3</text>
  <text class="fig-note" x="188.0" y="187.0" text-anchor="middle">rate 0.05</text>
  <text class="fig-note" x="28.0" y="200.0" text-anchor="end">0</text>
  <text class="fig-note" x="28.0" y="160.0" text-anchor="end">1</text>
  <text class="fig-note" x="28.0" y="120.0" text-anchor="end">2</text>
  <text class="fig-note" x="28.0" y="80.0" text-anchor="end">3</text>
  <text class="fig-note" x="28.0" y="40.0" text-anchor="end">4</text>
  <text class="fig-note" x="44.0" y="213.0" text-anchor="middle">0</text>
  <text class="fig-note" x="92.0" y="213.0" text-anchor="middle">2</text>
  <text class="fig-note" x="140.0" y="213.0" text-anchor="middle">4</text>
  <text class="fig-note" x="188.0" y="213.0" text-anchor="middle">6</text>
  <text class="fig-note" x="236.0" y="213.0" text-anchor="middle">8</text>
  <text class="fig-note" x="284.0" y="213.0" text-anchor="middle">10</text>
  <text class="fig-note" x="160.0" y="230.0" text-anchor="middle">steps taken</text>
  <text class="fig-note" x="44.0" y="12.0">J</text>
</svg>
```

```html figure=sides
<svg viewBox="0 0 300 352" role="img" aria-label="Two planes, x1 across and x2 up, each with the same three triangles and three squares near the top right. Before the step the boundary is near the bottom left corner and the side with all six points is predict 1. After the step the boundary is still near that corner, but predict 1 is now the small corner side, and all six points are on the predict 0 side.">
  <style>.sides-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .sides-side { fill: var(--accent); fill-opacity: 0.07; } .sides-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .sides-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .sides-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .sides-pt { fill: var(--muted); } .sides-dot { fill: var(--accent); }</style>
  <path class="sides-side" d="M40.0 120.0 L100.0 152.0 H280.0 V24.0 H40.0 Z"/>
  <path class="sides-soft" d="M40.0 24.0 V152.0 H280.0"/>
  <path class="sides-hot" d="M40.0 120.0 L100.0 152.0"/>
  <path class="sides-pt" d="M190.0 54.7 L194.5 62.8 H185.5 Z"/>
  <rect class="sides-pt" x="176.3" y="52.3" width="7.4" height="7.4"/>
  <path class="sides-pt" d="M240.0 62.2 L244.5 70.3 H235.5 Z"/>
  <path class="sides-pt" d="M260.0 51.5 L264.5 59.6 H255.5 Z"/>
  <rect class="sides-pt" x="196.3" y="41.6" width="7.4" height="7.4"/>
  <rect class="sides-pt" x="226.3" y="49.1" width="7.4" height="7.4"/>
  <text class="fig-text" x="40.0" y="15.0">before</text>
  <text class="fig-note" x="280.0" y="15.0" text-anchor="end">every row called 1</text>
  <text class="fig-note" x="120.0" y="98.7">predict 1</text>
  <text class="fig-note" x="80.0" y="167.0" text-anchor="middle">0</text>
  <text class="fig-note" x="33.0" y="134.7" text-anchor="end">0</text>
  <text class="fig-note" x="180.0" y="167.0" text-anchor="middle">5</text>
  <text class="fig-note" x="33.0" y="81.3" text-anchor="end">5</text>
  <text class="fig-note" x="280.0" y="167.0" text-anchor="middle">10</text>
  <text class="fig-note" x="33.0" y="28.0" text-anchor="end">10</text>
  <text class="fig-note" x="230.0" y="167.0" text-anchor="middle">x1</text>
  <text class="fig-note" x="33.0" y="54.7" text-anchor="end">x2</text>
  <path class="sides-side" d="M40.0 285.8 L154.5 328.0 H40.0 Z"/>
  <path class="sides-soft" d="M40.0 200.0 V328.0 H280.0"/>
  <path class="sides-hot" d="M40.0 285.8 L154.5 328.0"/>
  <path class="sides-pt" d="M190.0 230.7 L194.5 238.8 H185.5 Z"/>
  <rect class="sides-pt" x="176.3" y="228.3" width="7.4" height="7.4"/>
  <path class="sides-pt" d="M240.0 238.2 L244.5 246.3 H235.5 Z"/>
  <path class="sides-pt" d="M260.0 227.5 L264.5 235.6 H255.5 Z"/>
  <rect class="sides-pt" x="196.3" y="217.6" width="7.4" height="7.4"/>
  <rect class="sides-pt" x="226.3" y="225.1" width="7.4" height="7.4"/>
  <text class="fig-text" x="40.0" y="191.0">after</text>
  <text class="fig-note" x="280.0" y="191.0" text-anchor="end">every row called 0</text>
  <text class="fig-note" x="48.0" y="324.8">predict 1</text>
  <text class="fig-note" x="160.0" y="290.7">predict 0</text>
  <text class="fig-note" x="80.0" y="343.0" text-anchor="middle">0</text>
  <text class="fig-note" x="33.0" y="310.7" text-anchor="end">0</text>
  <text class="fig-note" x="180.0" y="343.0" text-anchor="middle">5</text>
  <text class="fig-note" x="33.0" y="257.3" text-anchor="end">5</text>
  <text class="fig-note" x="280.0" y="343.0" text-anchor="middle">10</text>
  <text class="fig-note" x="33.0" y="204.0" text-anchor="end">10</text>
  <text class="fig-note" x="230.0" y="343.0" text-anchor="middle">x1</text>
  <text class="fig-note" x="33.0" y="230.7" text-anchor="end">x2</text>
</svg>
```

```html figure=gates
<svg viewBox="0 0 300 258" role="img" aria-label="Tracks from 0 to 1 showing h before and after one step, with the wanted label at the end of each track. NOT gate: input 0 goes from 0.5 to 0.442, wanted 1; input 1 from 0.731 to 0.509, wanted 0. OR gate: inputs 0, 0 go from 0.5 to 0.731, wanted 0; 0, 1 from 0.5 to 0.881, wanted 1; 1, 1 from 0.5 to 0.953, wanted 1.">
  <style>.gates-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .gates-side { fill: var(--accent); fill-opacity: 0.07; } .gates-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .gates-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .gates-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .gates-pt { fill: var(--muted); } .gates-dot { fill: var(--accent); }</style>
  <text class="fig-text" x="10.0" y="20.0">NOT gate</text>
  <path class="gates-old" d="M180.0 28 V96"/>
  <text class="fig-note" x="180.0" y="20.0" text-anchor="middle">0.5</text>
  <text class="fig-note" x="84.0" y="20.0" text-anchor="middle">0</text>
  <text class="fig-note" x="276.0" y="20.0" text-anchor="middle">1</text>
  <text class="fig-note" x="10.0" y="54.0">0</text>
  <path class="fig-line" d="M84 50.5 H276"/>
  <path class="gates-hot" d="M180.0 50 H169.0"/>
  <path class="gates-pt" d="M276.0 45.5 L280.5 53.6 H271.5 Z"/>
  <circle class="gates-ring" cx="180.0" cy="50" r="4"/>
  <circle class="gates-dot" cx="169.0" cy="50" r="4"/>
  <text class="fig-text" x="149.0" y="41.0" text-anchor="middle">0.442</text>
  <text class="fig-note" x="10.0" y="90.0">1</text>
  <path class="fig-line" d="M84 86.5 H276"/>
  <path class="gates-hot" d="M224.4 86 H181.8"/>
  <rect class="gates-pt" x="80.3" y="82.3" width="7.4" height="7.4"/>
  <circle class="gates-ring" cx="224.4" cy="86" r="4"/>
  <circle class="gates-dot" cx="181.8" cy="86" r="4"/>
  <text class="fig-text" x="203.8" y="77.0" text-anchor="middle">0.509</text>
  <text class="fig-text" x="10.0" y="136.0">OR gate</text>
  <path class="gates-old" d="M180.0 144 V248"/>
  <text class="fig-note" x="180.0" y="136.0" text-anchor="middle">0.5</text>
  <text class="fig-note" x="84.0" y="136.0" text-anchor="middle">0</text>
  <text class="fig-note" x="276.0" y="136.0" text-anchor="middle">1</text>
  <text class="fig-note" x="10.0" y="170.0">0, 0</text>
  <path class="fig-line" d="M84 166.5 H276"/>
  <path class="gates-hot" d="M180.0 166 H224.4"/>
  <rect class="gates-pt" x="80.3" y="162.3" width="7.4" height="7.4"/>
  <circle class="gates-ring" cx="180.0" cy="166" r="4"/>
  <circle class="gates-dot" cx="224.4" cy="166" r="4"/>
  <text class="fig-text" x="224.4" y="157.0" text-anchor="middle">0.731</text>
  <text class="fig-note" x="10.0" y="206.0">0, 1</text>
  <path class="fig-line" d="M84 202.5 H276"/>
  <path class="gates-hot" d="M180.0 202 H253.1"/>
  <path class="gates-pt" d="M276.0 197.5 L280.5 205.6 H271.5 Z"/>
  <circle class="gates-ring" cx="180.0" cy="202" r="4"/>
  <circle class="gates-dot" cx="253.1" cy="202" r="4"/>
  <text class="fig-text" x="253.1" y="193.0" text-anchor="middle">0.881</text>
  <text class="fig-note" x="10.0" y="242.0">1, 1</text>
  <path class="fig-line" d="M84 238.5 H276"/>
  <path class="gates-hot" d="M180.0 238 H266.9"/>
  <path class="gates-pt" d="M276.0 233.5 L280.5 241.6 H271.5 Z"/>
  <circle class="gates-ring" cx="180.0" cy="238" r="4"/>
  <circle class="gates-dot" cx="266.9" cy="238" r="4"/>
  <text class="fig-text" x="266.9" y="229.0" text-anchor="middle">0.953</text>
</svg>
```
