## Figures

```html figure=forms
<svg viewBox="0 0 300 354" role="img" aria-label="The driving test distribution given three ways. Formula: f of x equals 4 minus x, over 6, for x equal to 1, 2 or 3 attempts. Table: x equal to 1, 2, 3 gives f of x equal to 3/6 or 1/2, 2/6 or 1/3, and 1/6. Graph: three bars over 1, 2 and 3, of heights 1/2, 1/3 and 1/6.">
  <style>.forms-bar { fill: var(--accent); } .forms-row { fill: var(--surface); } .forms-acc { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="16">1. formula</text>
  <text class="fig-note" x="292" y="16" text-anchor="end">given</text>
  <text class="fig-text" x="150" y="42" text-anchor="middle">f(x) = (4 − x) / 6</text>
  <text class="fig-note" x="150" y="60" text-anchor="middle">for x = 1, 2, 3</text>
  <text class="fig-text" x="8" y="92">2. table</text>
  <text class="fig-note" x="292" y="92" text-anchor="end">put in each x</text>
  <rect class="forms-row" x="68" y="124" width="224" height="22"/>
  <path class="fig-line" d="M8 102 H292 M8 124 H292 M8 146 H292 M68 102 V146"/>
  <text class="fig-note" x="38" y="117" text-anchor="middle">x</text>
  <text class="fig-note" x="38" y="139" text-anchor="middle">f(x)</text>
  <text class="fig-note" x="105.33" y="117" text-anchor="middle">1</text>
  <text class="fig-note forms-acc" x="105.33" y="139" text-anchor="middle">3/6 = 1/2</text>
  <text class="fig-note" x="180" y="117" text-anchor="middle">2</text>
  <text class="fig-note forms-acc" x="180" y="139" text-anchor="middle">2/6 = 1/3</text>
  <text class="fig-note" x="254.67" y="117" text-anchor="middle">3</text>
  <text class="fig-note forms-acc" x="254.67" y="139" text-anchor="middle">1/6</text>
  <text class="fig-text" x="8" y="178">3. graph</text>
  <text class="fig-note" x="292" y="178" text-anchor="end">a bar per value</text>
  <rect class="forms-bar" x="85.33" y="196" width="40" height="120" data-value="3" data-dim="h"/>
  <text class="fig-note" x="105.33" y="190" text-anchor="middle">1/2</text>
  <rect class="forms-bar" x="160" y="236" width="40" height="80" data-value="2" data-dim="h"/>
  <text class="fig-note" x="180" y="230" text-anchor="middle">1/3</text>
  <rect class="forms-bar" x="234.67" y="276" width="40" height="40" data-value="1" data-dim="h"/>
  <text class="fig-note" x="254.67" y="270" text-anchor="middle">1/6</text>
  <path class="fig-line" d="M60 316 H292"/>
  <path class="fig-line" d="M105.33 316 V319"/>
  <text class="fig-note" x="105.33" y="331" text-anchor="middle">1</text>
  <path class="fig-line" d="M180 316 V319"/>
  <text class="fig-note" x="180" y="331" text-anchor="middle">2</text>
  <path class="fig-line" d="M254.67 316 V319"/>
  <text class="fig-note" x="254.67" y="331" text-anchor="middle">3</text>
  <text class="fig-note" x="180" y="348" text-anchor="middle">x, attempts</text>
</svg>
```

```html figure=checks
<svg viewBox="0 0 300 196" role="img" aria-label="Three functions on x equal to 1, 2, 3, each drawn as its three values laid end to end from 0 against a dashed line at 1. (a) 4 minus x over 6 gives 1/2, 1/3 and 1/6, which end exactly at 1, none below 0: valid. (b) 4 minus x over 5 gives 3/5, 2/5 and 1/5, which run past 1 to 6/5: not valid. (c) 5 minus 2x over 3 gives 1, 1/3 and minus 1/3. The first two run to 4/3, past the line, and the negative third value is an arrow pointing left that steps back from 4/3 to end on the line at 1. The sum is exactly 1, yet f(3) is below 0: not valid.">
  <style>.checks-seg { fill: var(--surface); stroke: var(--muted); } .checks-hi { fill: var(--accent); } .checks-one { stroke: var(--fg); stroke-dasharray: 4 3; fill: none; }</style>
  <text class="fig-note" x="64" y="16" text-anchor="middle">0</text>
  <text class="fig-text" x="214" y="16" text-anchor="middle">1</text>
  <path class="checks-one" d="M214 22 V26"/>
  <text class="fig-note" x="8" y="46">(a) (4 − x)/6: 1/2, 1/3, 1/6</text>
  <text class="fig-text" x="292" y="46" text-anchor="end">valid</text>
  <path class="fig-line" d="M64 50 V72"/>
  <path class="checks-one" d="M214 50 V72"/>
  <rect class="checks-seg" x="64" y="55" width="75" height="12"/>
  <rect class="checks-seg" x="139" y="55" width="50" height="12"/>
  <rect class="checks-seg" x="189" y="55" width="25" height="12"/>
  <text class="fig-note" x="8" y="98">(b) (4 − x)/5: 3/5, 2/5, 1/5</text>
  <text class="fig-note" x="292" y="98" text-anchor="end">sum 6/5</text>
  <path class="fig-line" d="M64 102 V124"/>
  <path class="checks-one" d="M214 102 V124"/>
  <rect class="checks-seg" x="64" y="107" width="90" height="12"/>
  <rect class="checks-seg" x="154" y="107" width="60" height="12"/>
  <rect class="checks-hi" x="214" y="107" width="30" height="12"/>
  <text class="fig-note" x="8" y="150">(c) (5 − 2x)/3: 1, 1/3, −1/3</text>
  <text class="fig-note" x="292" y="150" text-anchor="end">f(3) &lt; 0</text>
  <path class="fig-line" d="M64 154 V176"/>
  <path class="checks-one" d="M214 154 V190"/>
  <rect class="checks-seg" x="64" y="159" width="150" height="12"/>
  <rect class="checks-seg" x="214" y="159" width="50" height="12"/>
  <path class="fig-line" d="M264 171 V176"/>
  <path class="checks-hi" d="M214 180 L222 175 V177 H264 V183 H222 V185 Z"/>
  <text class="fig-note" x="268" y="184">−1/3</text>
</svg>
```

```html figure=missing
<svg viewBox="0 0 300 112" role="img" aria-label="Four probabilities laid end to end on a line from 0 to 1: f(0) is 0.1, f(1) is 0.3, then a gap with a dashed outline for f(2), then f(3), 0.2, ending at 1. The gap is 0.4 wide, which is 1 minus 0.1, 0.3 and 0.2.">
  <style>.missing-seg { fill: var(--surface); stroke: var(--muted); } .missing-gap { fill: none; stroke: var(--accent); stroke-dasharray: 4 3; } .missing-acc { fill: var(--accent); }</style>
  <text class="fig-note" x="37.5" y="16" text-anchor="middle">f(0)</text>
  <rect class="missing-seg" x="25" y="24" width="25" height="26"/>
  <text class="fig-note" x="37.5" y="41" text-anchor="middle">0.1</text>
  <text class="fig-note" x="87.5" y="16" text-anchor="middle">f(1)</text>
  <rect class="missing-seg" x="50" y="24" width="75" height="26"/>
  <text class="fig-note" x="87.5" y="41" text-anchor="middle">0.3</text>
  <text class="fig-note" x="175" y="16" text-anchor="middle">f(2)</text>
  <rect class="missing-gap" x="125" y="24" width="100" height="26"/>
  <text class="fig-note missing-acc" x="175" y="41" text-anchor="middle">?</text>
  <text class="fig-note" x="250" y="16" text-anchor="middle">f(3)</text>
  <rect class="missing-seg" x="225" y="24" width="50" height="26"/>
  <text class="fig-note" x="250" y="41" text-anchor="middle">0.2</text>
  <path class="fig-line" d="M25 54 V60 M275 54 V60 M25 57 H275"/>
  <text class="fig-note" x="25" y="74" text-anchor="middle">0</text>
  <text class="fig-note" x="275" y="74" text-anchor="middle">1</text>
  <text class="fig-text missing-acc" x="150" y="100" text-anchor="middle">1 − 0.6 = 0.4</text>
</svg>
```

```html figure=die
<svg viewBox="0 0 300 172" role="img" aria-label="One fair die: six bars of the same height, 1/6, over the faces 1 to 6. A solid line and a balance point under the axis mark the expected value, 3.5, halfway between the bars of faces 3 and 4. No face is 3.5.">
  <style>.die-bar { fill: var(--muted); } .die-mean { stroke: var(--fg); stroke-width: 1.5; fill: none; } .die-pivot { fill: var(--accent); } .die-acc { fill: var(--accent); }</style>
  <rect class="die-bar" x="28.67" y="84" width="26" height="40" data-value="1" data-dim="h"/>
  <text class="fig-note" x="41.67" y="78" text-anchor="middle">1/6</text>
  <rect class="die-bar" x="72" y="84" width="26" height="40" data-value="1" data-dim="h"/>
  <text class="fig-note" x="85" y="78" text-anchor="middle">1/6</text>
  <rect class="die-bar" x="115.33" y="84" width="26" height="40" data-value="1" data-dim="h"/>
  <text class="fig-note" x="128.33" y="78" text-anchor="middle">1/6</text>
  <rect class="die-bar" x="158.67" y="84" width="26" height="40" data-value="1" data-dim="h"/>
  <text class="fig-note" x="171.67" y="78" text-anchor="middle">1/6</text>
  <rect class="die-bar" x="202" y="84" width="26" height="40" data-value="1" data-dim="h"/>
  <text class="fig-note" x="215" y="78" text-anchor="middle">1/6</text>
  <rect class="die-bar" x="245.33" y="84" width="26" height="40" data-value="1" data-dim="h"/>
  <text class="fig-note" x="258.33" y="78" text-anchor="middle">1/6</text>
  <path class="die-mean" d="M150 124 V36"/>
  <text class="fig-text" x="150" y="28" text-anchor="middle">E(X) = 3.5</text>
  <path class="fig-line" d="M12 124 H288"/>
  <path class="fig-line" d="M41.67 124 V127"/>
  <text class="fig-note" x="41.67" y="142" text-anchor="middle">1</text>
  <path class="fig-line" d="M85 124 V127"/>
  <text class="fig-note" x="85" y="142" text-anchor="middle">2</text>
  <path class="fig-line" d="M128.33 124 V127"/>
  <text class="fig-note" x="128.33" y="142" text-anchor="middle">3</text>
  <path class="fig-line" d="M171.67 124 V127"/>
  <text class="fig-note" x="171.67" y="142" text-anchor="middle">4</text>
  <path class="fig-line" d="M215 124 V127"/>
  <text class="fig-note" x="215" y="142" text-anchor="middle">5</text>
  <path class="fig-line" d="M258.33 124 V127"/>
  <text class="fig-note" x="258.33" y="142" text-anchor="middle">6</text>
  <path class="die-pivot" d="M150 124 L144 133 L156 133 Z"/>
  <text class="fig-note" x="150" y="160" text-anchor="middle">x, the face shown</text>
</svg>
```

```html figure=drive
<svg viewBox="0 0 300 264" role="img" aria-label="The expected value of the driving test in two steps. The three bars, 1/2, 1/3 and 1/6, over x equal to 1, 2 and 3. Step 1, multiply: 1 times 1/2 is 3/6, 2 times 1/3 is 4/6, 3 times 1/6 is 3/6. Step 2, add: 3/6 plus 4/6 plus 3/6 is 10/6, which is 5/3, about 1.67.">
  <style>.drive-bar { fill: var(--muted); } .drive-acc { fill: var(--accent); } .drive-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="16">the distribution</text>
  <rect class="drive-bar" x="54" y="44" width="32" height="80" data-value="3" data-dim="h"/>
  <text class="fig-note" x="70" y="38" text-anchor="middle">1/2</text>
  <rect class="drive-bar" x="134" y="70.67" width="32" height="53.33" data-value="2" data-dim="h"/>
  <text class="fig-note" x="150" y="64.67" text-anchor="middle">1/3</text>
  <rect class="drive-bar" x="214" y="97.33" width="32" height="26.67" data-value="1" data-dim="h"/>
  <text class="fig-note" x="230" y="91.33" text-anchor="middle">1/6</text>
  <path class="fig-line" d="M22 124 H278"/>
  <path class="fig-line" d="M70 124 V127"/>
  <text class="fig-note" x="70" y="140" text-anchor="middle">1</text>
  <path class="fig-line" d="M150 124 V127"/>
  <text class="fig-note" x="150" y="140" text-anchor="middle">2</text>
  <path class="fig-line" d="M230 124 V127"/>
  <text class="fig-note" x="230" y="140" text-anchor="middle">3</text>
  <text class="fig-text" x="8" y="166">1. multiply</text>
  <text class="fig-note" x="292" y="166" text-anchor="end">x times f(x)</text>
  <text class="fig-note" x="70" y="186" text-anchor="middle">1 × 1/2</text>
  <text class="fig-note drive-acc" x="70" y="202" text-anchor="middle">= 3/6</text>
  <text class="fig-note" x="150" y="186" text-anchor="middle">2 × 1/3</text>
  <text class="fig-note drive-acc" x="150" y="202" text-anchor="middle">= 4/6</text>
  <text class="fig-note" x="230" y="186" text-anchor="middle">3 × 1/6</text>
  <text class="fig-note drive-acc" x="230" y="202" text-anchor="middle">= 3/6</text>
  <text class="fig-text" x="8" y="228">2. add</text>
  <rect class="drive-box" x="20" y="234" width="260" height="22" rx="3"/>
  <text class="fig-note drive-acc" x="150" y="249" text-anchor="middle">3/6 + 4/6 + 3/6 = 10/6 = 5/3</text>
</svg>
```

```html figure=twelve
<svg viewBox="0 0 300 324" role="img" aria-label="Top: twelve students as dots stacked over the number of attempts they took: 6 at 1, 4 at 2, 2 at 3. Their mean, 20 attempts over 12 students, is 5/3, about 1.67, marked by a solid line. Bottom: the driving test distribution as bars of 1/2, 1/3 and 1/6 over the same positions, with its expected value 5/3 marked by a solid line and a balance point under the axis. A ring on the axis at 2 marks the plain average of the values 1, 2 and 3.">
  <style>.twelve-dot { fill: var(--muted); } .twelve-bar { fill: var(--muted); } .twelve-mean { stroke: var(--fg); stroke-width: 1.5; fill: none; } .twelve-pivot { fill: var(--accent); } .twelve-ring { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; } .twelve-acc { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="16">12 students</text>
  <path class="twelve-mean" d="M123.33 112 V34"/>
  <text class="fig-note" x="128.33" y="40">mean 20/12 = 5/3</text>
  <g data-count="12"><circle class="twelve-dot" cx="70" cy="108" r="3" data-item/><circle class="twelve-dot" cx="70" cy="101" r="3" data-item/><circle class="twelve-dot" cx="70" cy="94" r="3" data-item/><circle class="twelve-dot" cx="70" cy="87" r="3" data-item/><circle class="twelve-dot" cx="70" cy="80" r="3" data-item/><circle class="twelve-dot" cx="70" cy="73" r="3" data-item/><circle class="twelve-dot" cx="150" cy="108" r="3" data-item/><circle class="twelve-dot" cx="150" cy="101" r="3" data-item/><circle class="twelve-dot" cx="150" cy="94" r="3" data-item/><circle class="twelve-dot" cx="150" cy="87" r="3" data-item/><circle class="twelve-dot" cx="230" cy="108" r="3" data-item/><circle class="twelve-dot" cx="230" cy="101" r="3" data-item/></g>
  <path class="fig-line" d="M22 112 H278"/>
  <path class="fig-line" d="M70 112 V115"/>
  <text class="fig-note" x="70" y="128" text-anchor="middle">1</text>
  <text class="fig-note twelve-acc" x="70" y="144" text-anchor="middle">6 of 12</text>
  <path class="fig-line" d="M150 112 V115"/>
  <text class="fig-note" x="150" y="128" text-anchor="middle">2</text>
  <text class="fig-note twelve-acc" x="150" y="144" text-anchor="middle">4 of 12</text>
  <path class="fig-line" d="M230 112 V115"/>
  <text class="fig-note" x="230" y="128" text-anchor="middle">3</text>
  <text class="fig-note twelve-acc" x="230" y="144" text-anchor="middle">2 of 12</text>
  <text class="fig-text" x="8" y="176">the distribution</text>
  <path class="twelve-mean" d="M123.33 280 V194"/>
  <text class="fig-note" x="128.33" y="200">E(X) = 5/3</text>
  <rect class="twelve-bar" x="54" y="200" width="32" height="80" data-value="3" data-dim="h"/>
  <text class="fig-note" x="70" y="194" text-anchor="middle">1/2</text>
  <rect class="twelve-bar" x="134" y="226.67" width="32" height="53.33" data-value="2" data-dim="h"/>
  <text class="fig-note" x="150" y="220.67" text-anchor="middle">1/3</text>
  <rect class="twelve-bar" x="214" y="253.33" width="32" height="26.67" data-value="1" data-dim="h"/>
  <text class="fig-note" x="230" y="247.33" text-anchor="middle">1/6</text>
  <path class="fig-line" d="M22 280 H278"/>
  <path class="fig-line" d="M70 280 V283"/>
  <text class="fig-note" x="70" y="298" text-anchor="middle">1</text>
  <path class="fig-line" d="M150 280 V283"/>
  <text class="fig-note" x="150" y="298" text-anchor="middle">2</text>
  <path class="fig-line" d="M230 280 V283"/>
  <text class="fig-note" x="230" y="298" text-anchor="middle">3</text>
  <path class="twelve-pivot" d="M123.33 280 L117.33 289 L129.33 289 Z"/>
  <circle class="twelve-ring" cx="150" cy="280" r="4"/>
  <path class="fig-line" d="M154 283 L176 308"/>
  <text class="fig-note" x="180" y="314">plain average 2</text>
</svg>
```
