## Figures

```html figure=corners
<svg viewBox="0 0 300 290" role="img" aria-label="An empty square with the false positive rate across and the true positive rate up. Top left corner: perfect. Bottom left: nothing called positive. Top right: everything called positive. A dashed diagonal: random guessing.">
  <style>.corners-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .corners-bar { fill: var(--accent); } .corners-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .corners-pt { fill: var(--muted); } .corners-cut { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .corners-cell { fill: var(--accent); fill-opacity: 0.3; stroke: var(--muted); stroke-width: 0.75; } .corners-none { fill: none; stroke: var(--muted); stroke-width: 0.75; }</style>
  <rect class="fig-box" x="40.0" y="26.0" width="220.0" height="220.0"/>
  <path class="corners-cut" d="M40.0 246.0 L260.0 26.0"/>
  <text class="fig-note" x="40.0" y="264.0" text-anchor="middle">0</text>
  <text class="fig-note" x="260.0" y="264.0" text-anchor="middle">1</text>
  <text class="fig-note" x="34.0" y="247.0" text-anchor="end">0</text>
  <text class="fig-note" x="34.0" y="30.0" text-anchor="end">1</text>
  <text class="fig-note" x="150.0" y="279.0" text-anchor="middle">FPR</text>
  <text class="fig-note" x="40.0" y="17.0">TPR (recall)</text>
  <circle class="corners-bar" cx="40.0" cy="26.0" r="6"/>
  <circle class="corners-pt" cx="40.0" cy="246.0" r="5"/>
  <circle class="corners-pt" cx="260.0" cy="26.0" r="5"/>
  <text class="fig-text" x="52.0" y="44.0">perfect</text>
  <text class="fig-note" x="260.0" y="17.0" text-anchor="end">all called +</text>
  <text class="fig-note" x="70.0" y="238.0">none called +</text>
  <text class="fig-note" x="162.0" y="158.0">random</text>
  <text class="fig-text" x="66.4" y="96.4">better</text>
  <text class="fig-note" x="185.2" y="184.4">worse</text>
</svg>
```

```html figure=steps
<svg viewBox="0 0 300 324" role="img" aria-label="Model A: ten rows sorted by score, + + + - + + + - - -, and the curve they draw. Each + goes up by one sixth, each - goes right by one quarter. The cut at 0.42 gives the point 0.25 across, 1 up.">
  <style>.steps-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .steps-bar { fill: var(--accent); } .steps-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .steps-pt { fill: var(--muted); } .steps-cut { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .steps-cell { fill: var(--accent); fill-opacity: 0.3; stroke: var(--muted); stroke-width: 0.75; } .steps-none { fill: none; stroke: var(--muted); stroke-width: 0.75; }</style>
  <path class="steps-bar" d="M22.0 6.6 L28.0 17.4 H16.0 Z"/>
  <text class="fig-note" x="22.0" y="34.0" text-anchor="middle">.93</text>
  <path class="steps-bar" d="M50.4 6.6 L56.4 17.4 H44.4 Z"/>
  <text class="fig-note" x="50.4" y="34.0" text-anchor="middle">.81</text>
  <path class="steps-bar" d="M78.8 6.6 L84.8 17.4 H72.8 Z"/>
  <text class="fig-note" x="78.8" y="34.0" text-anchor="middle">.66</text>
  <rect class="steps-soft" x="102.2" y="7.0" width="10.0" height="10.0"/>
  <text class="fig-note" x="107.2" y="34.0" text-anchor="middle">.58</text>
  <path class="steps-bar" d="M135.6 6.6 L141.6 17.4 H129.6 Z"/>
  <text class="fig-note" x="135.6" y="34.0" text-anchor="middle">.54</text>
  <path class="steps-bar" d="M164.0 6.6 L170.0 17.4 H158.0 Z"/>
  <text class="fig-note" x="164.0" y="34.0" text-anchor="middle">.47</text>
  <path class="steps-bar" d="M192.4 6.6 L198.4 17.4 H186.4 Z"/>
  <text class="fig-note" x="192.4" y="34.0" text-anchor="middle">.42</text>
  <rect class="steps-soft" x="215.8" y="7.0" width="10.0" height="10.0"/>
  <text class="fig-note" x="220.8" y="34.0" text-anchor="middle">.36</text>
  <rect class="steps-soft" x="244.2" y="7.0" width="10.0" height="10.0"/>
  <text class="fig-note" x="249.2" y="34.0" text-anchor="middle">.21</text>
  <rect class="steps-soft" x="272.6" y="7.0" width="10.0" height="10.0"/>
  <text class="fig-note" x="277.6" y="34.0" text-anchor="middle">.08</text>
  <rect class="fig-box" x="44.0" y="68.0" width="224.0" height="216.0"/>
  <path class="steps-cut" d="M44.0 284.0 L268.0 68.0"/>
  <text class="fig-note" x="44.0" y="302.0" text-anchor="middle">0</text>
  <text class="fig-note" x="100.0" y="302.0" text-anchor="middle">0.25</text>
  <text class="fig-note" x="156.0" y="302.0" text-anchor="middle">0.5</text>
  <text class="fig-note" x="212.0" y="302.0" text-anchor="middle">0.75</text>
  <text class="fig-note" x="268.0" y="302.0" text-anchor="middle">1</text>
  <text class="fig-note" x="38.0" y="285.0" text-anchor="end">0</text>
  <text class="fig-note" x="38.0" y="180.0" text-anchor="end">0.5</text>
  <text class="fig-note" x="38.0" y="72.0" text-anchor="end">1</text>
  <text class="fig-note" x="156.0" y="317.0" text-anchor="middle">FPR</text>
  <text class="fig-note" x="44.0" y="59.0">TPR</text>
  <path class="steps-hot" d="M44.0 284.0 L44.0 248.0 L44.0 212.0 L44.0 176.0 L100.0 176.0 L100.0 140.0 L100.0 104.0 L100.0 68.0 L156.0 68.0 L212.0 68.0 L268.0 68.0"/>
  <text class="fig-text" x="72.0" y="270.0">.93</text>
  <text class="fig-text" x="52.0" y="234.0">.81</text>
  <text class="fig-text" x="52.0" y="198.0">.66</text>
  <text class="fig-note" x="72.0" y="169.0" text-anchor="middle">.58</text>
  <text class="fig-text" x="108.0" y="162.0">.54</text>
  <text class="fig-text" x="108.0" y="126.0">.47</text>
  <text class="fig-text" x="108.0" y="90.0">.42</text>
  <text class="fig-note" x="128.0" y="61.0" text-anchor="middle">.36</text>
  <text class="fig-note" x="184.0" y="61.0" text-anchor="middle">.21</text>
  <text class="fig-note" x="240.0" y="61.0" text-anchor="middle">.08</text>
  <circle class="steps-bar" cx="44.0" cy="284.0" r="3"/>
  <circle class="steps-bar" cx="44.0" cy="248.0" r="3"/>
  <circle class="steps-bar" cx="44.0" cy="212.0" r="3"/>
  <circle class="steps-bar" cx="44.0" cy="176.0" r="3"/>
  <circle class="steps-bar" cx="100.0" cy="176.0" r="3"/>
  <circle class="steps-bar" cx="100.0" cy="140.0" r="3"/>
  <circle class="steps-bar" cx="100.0" cy="104.0" r="3"/>
  <circle class="steps-bar" cx="100.0" cy="68.0" r="3"/>
  <circle class="steps-bar" cx="156.0" cy="68.0" r="3"/>
  <circle class="steps-bar" cx="212.0" cy="68.0" r="3"/>
  <circle class="steps-bar" cx="268.0" cy="68.0" r="3"/>
  <circle class="steps-hot" cx="100.0" cy="68.0" r="7"/>
</svg>
```

```html figure=pairs
<svg viewBox="0 0 300 206" role="img" aria-label="Two squares of 24 cells, one for each pair of a positive and a negative row. Model A: 21 cells lie under the curve. Model B: 13.">
  <style>.pairs-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .pairs-bar { fill: var(--accent); } .pairs-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .pairs-pt { fill: var(--muted); } .pairs-cut { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .pairs-cell { fill: var(--accent); fill-opacity: 0.3; stroke: var(--muted); stroke-width: 0.75; } .pairs-none { fill: none; stroke: var(--muted); stroke-width: 0.75; }</style>
  <text class="fig-text" x="22.0" y="14.0">model A</text>
  <text class="fig-note" x="22.0" y="31.0">TPR</text>
  <g>
  <rect class="pairs-cell" x="22.0" y="155.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="22.0" y="132.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="22.0" y="109.0" width="30.0" height="23.0"/>
  <rect class="pairs-none" x="22.0" y="86.0" width="30.0" height="23.0"/>
  <rect class="pairs-none" x="22.0" y="63.0" width="30.0" height="23.0"/>
  <rect class="pairs-none" x="22.0" y="40.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="52.0" y="155.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="52.0" y="132.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="52.0" y="109.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="52.0" y="86.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="52.0" y="63.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="52.0" y="40.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="82.0" y="155.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="82.0" y="132.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="82.0" y="109.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="82.0" y="86.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="82.0" y="63.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="82.0" y="40.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="112.0" y="155.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="112.0" y="132.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="112.0" y="109.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="112.0" y="86.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="112.0" y="63.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="112.0" y="40.0" width="30.0" height="23.0"/>
  </g>
  <path class="pairs-hot" d="M22.0 178.0 L22.0 155.0 L22.0 132.0 L22.0 109.0 L52.0 109.0 L52.0 86.0 L52.0 63.0 L52.0 40.0 L82.0 40.0 L112.0 40.0 L142.0 40.0"/>
  <text class="fig-text" x="142.0" y="31.0" text-anchor="end">21 of 24</text>
  <text class="fig-note" x="82.0" y="196.0" text-anchor="middle">FPR</text>
  <text class="fig-text" x="168.0" y="14.0">model B</text>
  <text class="fig-note" x="168.0" y="31.0">TPR</text>
  <g>
  <rect class="pairs-cell" x="168.0" y="155.0" width="30.0" height="23.0"/>
  <rect class="pairs-none" x="168.0" y="132.0" width="30.0" height="23.0"/>
  <rect class="pairs-none" x="168.0" y="109.0" width="30.0" height="23.0"/>
  <rect class="pairs-none" x="168.0" y="86.0" width="30.0" height="23.0"/>
  <rect class="pairs-none" x="168.0" y="63.0" width="30.0" height="23.0"/>
  <rect class="pairs-none" x="168.0" y="40.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="198.0" y="155.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="198.0" y="132.0" width="30.0" height="23.0"/>
  <rect class="pairs-none" x="198.0" y="109.0" width="30.0" height="23.0"/>
  <rect class="pairs-none" x="198.0" y="86.0" width="30.0" height="23.0"/>
  <rect class="pairs-none" x="198.0" y="63.0" width="30.0" height="23.0"/>
  <rect class="pairs-none" x="198.0" y="40.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="228.0" y="155.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="228.0" y="132.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="228.0" y="109.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="228.0" y="86.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="228.0" y="63.0" width="30.0" height="23.0"/>
  <rect class="pairs-none" x="228.0" y="40.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="258.0" y="155.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="258.0" y="132.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="258.0" y="109.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="258.0" y="86.0" width="30.0" height="23.0"/>
  <rect class="pairs-cell" x="258.0" y="63.0" width="30.0" height="23.0"/>
  <rect class="pairs-none" x="258.0" y="40.0" width="30.0" height="23.0"/>
  </g>
  <path class="pairs-hot" d="M168.0 178.0 L168.0 155.0 L198.0 155.0 L198.0 132.0 L228.0 132.0 L228.0 109.0 L228.0 86.0 L228.0 63.0 L258.0 63.0 L288.0 63.0 L288.0 40.0"/>
  <text class="fig-text" x="288.0" y="31.0" text-anchor="end">13 of 24</text>
  <text class="fig-note" x="228.0" y="196.0" text-anchor="middle">FPR</text>
</svg>
```

```html figure=cross
<svg viewBox="0 0 300 290" role="img" aria-label="Two curves with the same area, 0.60. C goes straight up to 0.6, then across. D goes across to 0.4, then straight up to 1. C is higher left of 0.4, D is higher right of it.">
  <style>.cross-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .cross-bar { fill: var(--accent); } .cross-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .cross-pt { fill: var(--muted); } .cross-cut { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .cross-cell { fill: var(--accent); fill-opacity: 0.3; stroke: var(--muted); stroke-width: 0.75; } .cross-none { fill: none; stroke: var(--muted); stroke-width: 0.75; }</style>
  <rect class="fig-box" x="40.0" y="26.0" width="220.0" height="220.0"/>
  <path class="cross-cut" d="M40.0 246.0 L260.0 26.0"/>
  <text class="fig-note" x="40.0" y="264.0" text-anchor="middle">0</text>
  <text class="fig-note" x="128.0" y="264.0" text-anchor="middle">0.4</text>
  <text class="fig-note" x="260.0" y="264.0" text-anchor="middle">1</text>
  <text class="fig-note" x="34.0" y="247.0" text-anchor="end">0</text>
  <text class="fig-note" x="34.0" y="118.0" text-anchor="end">0.6</text>
  <text class="fig-note" x="34.0" y="30.0" text-anchor="end">1</text>
  <text class="fig-note" x="150.0" y="279.0" text-anchor="middle">FPR</text>
  <text class="fig-note" x="40.0" y="17.0">TPR (recall)</text>
  <path class="cross-hot" d="M40.0 246.0 L40.0 202.0 L40.0 158.0 L40.0 114.0 L84.0 114.0 L128.0 114.0 L172.0 114.0 L216.0 114.0 L260.0 114.0 L260.0 70.0 L260.0 26.0"/>
  <path class="cross-soft" d="M40.0 246.0 L84.0 246.0 L128.0 246.0 L128.0 202.0 L128.0 158.0 L128.0 114.0 L128.0 70.0 L128.0 26.0 L172.0 26.0 L216.0 26.0 L260.0 26.0"/>
  <text class="fig-text" x="53.2" y="106.0">model C</text>
  <text class="fig-note" x="138.0" y="44.0">model D</text>
</svg>
```

```html figure=rare
<svg viewBox="0 0 300 306" role="img" aria-label="Precision against recall for model A at every cut. With 4 negatives, precision stays between 0.6 and 1. With 40 negatives it falls to 0.23 at a recall of 0.5 and is never above 0.38 after that.">
  <style>.rare-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .rare-bar { fill: var(--accent); } .rare-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .rare-pt { fill: var(--muted); } .rare-cut { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .rare-cell { fill: var(--accent); fill-opacity: 0.3; stroke: var(--muted); stroke-width: 0.75; } .rare-none { fill: none; stroke: var(--muted); stroke-width: 0.75; }</style>
  <rect class="fig-box" x="40.0" y="26.0" width="220.0" height="220.0"/>
  <text class="fig-note" x="40.0" y="264.0" text-anchor="middle">0</text>
  <text class="fig-note" x="150.0" y="264.0" text-anchor="middle">0.5</text>
  <text class="fig-note" x="260.0" y="264.0" text-anchor="middle">1</text>
  <text class="fig-note" x="34.0" y="247.0" text-anchor="end">0</text>
  <text class="fig-note" x="34.0" y="140.0" text-anchor="end">0.5</text>
  <text class="fig-note" x="34.0" y="30.0" text-anchor="end">1</text>
  <text class="fig-note" x="150.0" y="279.0" text-anchor="middle">recall</text>
  <text class="fig-note" x="40.0" y="17.0">precision</text>
  <path class="rare-soft" d="M76.7 26.0 L113.3 26.0 L150.0 26.0 L150.0 81.0 L186.7 70.0 L223.3 62.7 L260.0 57.4 L260.0 81.0 L260.0 99.3 L260.0 114.0"/>
  <circle class="rare-pt" cx="76.7" cy="26.0" r="3.5"/>
  <circle class="rare-pt" cx="113.3" cy="26.0" r="3.5"/>
  <circle class="rare-pt" cx="150.0" cy="26.0" r="3.5"/>
  <circle class="rare-pt" cx="150.0" cy="81.0" r="3.5"/>
  <circle class="rare-pt" cx="186.7" cy="70.0" r="3.5"/>
  <circle class="rare-pt" cx="223.3" cy="62.7" r="3.5"/>
  <circle class="rare-pt" cx="260.0" cy="57.4" r="3.5"/>
  <circle class="rare-pt" cx="260.0" cy="81.0" r="3.5"/>
  <circle class="rare-pt" cx="260.0" cy="99.3" r="3.5"/>
  <circle class="rare-pt" cx="260.0" cy="114.0" r="3.5"/>
  <path class="rare-hot" d="M76.7 26.0 L113.3 26.0 L150.0 26.0 L150.0 195.2 L186.7 183.1 L223.3 172.7 L260.0 163.5 L260.0 195.2 L260.0 209.3 L260.0 217.3"/>
  <circle class="rare-bar" cx="76.7" cy="26.0" r="3.5"/>
  <circle class="rare-bar" cx="113.3" cy="26.0" r="3.5"/>
  <circle class="rare-bar" cx="150.0" cy="26.0" r="3.5"/>
  <circle class="rare-bar" cx="150.0" cy="195.2" r="3.5"/>
  <circle class="rare-bar" cx="186.7" cy="183.1" r="3.5"/>
  <circle class="rare-bar" cx="223.3" cy="172.7" r="3.5"/>
  <circle class="rare-bar" cx="260.0" cy="163.5" r="3.5"/>
  <circle class="rare-bar" cx="260.0" cy="195.2" r="3.5"/>
  <circle class="rare-bar" cx="260.0" cy="209.3" r="3.5"/>
  <circle class="rare-bar" cx="260.0" cy="217.3" r="3.5"/>
  <text class="fig-note" x="251.2" y="41.4" text-anchor="end">4 negatives</text>
  <text class="fig-text" x="244.6" y="153.6" text-anchor="end">40 negatives</text>
  <text class="fig-note" x="150.0" y="300.0" text-anchor="middle">the ROC curve is the same</text>
</svg>
```

```html figure=tie
<svg viewBox="0 0 300 290" role="img" aria-label="Three rows share the score 0.85. Taken together they draw one sloping line from 0.2, 0.4 to 0.6, 0.6. Drawn one by one they make a false corner at 0.2, 0.6.">
  <style>.tie-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .tie-bar { fill: var(--accent); } .tie-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .tie-pt { fill: var(--muted); } .tie-cut { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .tie-cell { fill: var(--accent); fill-opacity: 0.3; stroke: var(--muted); stroke-width: 0.75; } .tie-none { fill: none; stroke: var(--muted); stroke-width: 0.75; }</style>
  <rect class="fig-box" x="40.0" y="26.0" width="220.0" height="220.0"/>
  <text class="fig-note" x="40.0" y="264.0" text-anchor="middle">0</text>
  <text class="fig-note" x="84.0" y="264.0" text-anchor="middle">0.2</text>
  <text class="fig-note" x="172.0" y="264.0" text-anchor="middle">0.6</text>
  <text class="fig-note" x="260.0" y="264.0" text-anchor="middle">1</text>
  <text class="fig-note" x="34.0" y="247.0" text-anchor="end">0</text>
  <text class="fig-note" x="34.0" y="162.0" text-anchor="end">0.4</text>
  <text class="fig-note" x="34.0" y="118.0" text-anchor="end">0.6</text>
  <text class="fig-note" x="34.0" y="30.0" text-anchor="end">1</text>
  <text class="fig-note" x="150.0" y="279.0" text-anchor="middle">FPR</text>
  <text class="fig-note" x="40.0" y="17.0">TPR (recall)</text>
  <path class="tie-cut" d="M84.0 158.0 V114.0 H172.0"/>
  <path class="tie-hot" d="M40.0 246.0 L40.0 202.0 L40.0 158.0 L84.0 158.0 L172.0 114.0 L216.0 114.0 L216.0 70.0 L260.0 70.0 L260.0 26.0"/>
  <circle class="tie-bar" cx="40.0" cy="246.0" r="3.5"/>
  <circle class="tie-bar" cx="40.0" cy="202.0" r="3.5"/>
  <circle class="tie-bar" cx="40.0" cy="158.0" r="3.5"/>
  <circle class="tie-bar" cx="84.0" cy="158.0" r="3.5"/>
  <circle class="tie-bar" cx="172.0" cy="114.0" r="3.5"/>
  <circle class="tie-bar" cx="216.0" cy="114.0" r="3.5"/>
  <circle class="tie-bar" cx="216.0" cy="70.0" r="3.5"/>
  <circle class="tie-bar" cx="260.0" cy="70.0" r="3.5"/>
  <circle class="tie-bar" cx="260.0" cy="26.0" r="3.5"/>
  <circle class="tie-soft" cx="84.0" cy="114.0" r="5"/>
  <text class="fig-note" x="88.0" y="102.0">no cut gives this</text>
  <text class="fig-text" x="132.4" y="153.6">3 rows at .85</text>
</svg>
```
