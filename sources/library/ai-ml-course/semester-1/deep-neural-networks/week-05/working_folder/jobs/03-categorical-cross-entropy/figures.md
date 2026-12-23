## Figures

```html figure=read
<svg viewBox="0 0 300 196" role="img" aria-label="Two bar charts side by side on one scale. Left, the prediction: class 1 gets 0.1, class 2 gets 0.8, class 3 gets 0.1. Right, the one-hot label: 0 for class 1, 1 for class 2, 0 for class 3. The class 2 bars are highlighted in both. Below, the loss: minus log 0.8 equals 0.22.">
  <style>.read-bar { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .read-true { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="74" y="16" text-anchor="middle">prediction ŷ</text>
  <text class="fig-text" x="226" y="16" text-anchor="middle">one-hot label y</text>
  <rect class="read-bar" x="20" y="126" width="28" height="10"/>
  <rect class="read-true" x="60" y="56" width="28" height="80"/>
  <rect class="read-bar" x="100" y="126" width="28" height="10"/>
  <text class="fig-note" x="34" y="120" text-anchor="middle">0.1</text>
  <text class="fig-text" x="74" y="50" text-anchor="middle">0.8</text>
  <text class="fig-note" x="114" y="120" text-anchor="middle">0.1</text>
  <rect class="read-true" x="212" y="36" width="28" height="100"/>
  <text class="fig-note" x="186" y="130" text-anchor="middle">0</text>
  <text class="fig-text" x="226" y="30" text-anchor="middle">1</text>
  <text class="fig-note" x="266" y="130" text-anchor="middle">0</text>
  <path class="fig-line" d="M8 136.5 H140 M160 136.5 H292"/>
  <text class="fig-note" x="34" y="152" text-anchor="middle">1</text>
  <text class="fig-note" x="74" y="152" text-anchor="middle">2</text>
  <text class="fig-note" x="114" y="152" text-anchor="middle">3</text>
  <text class="fig-note" x="186" y="152" text-anchor="middle">1</text>
  <text class="fig-note" x="226" y="152" text-anchor="middle">2</text>
  <text class="fig-note" x="266" y="152" text-anchor="middle">3</text>
  <text class="fig-note" x="150" y="152" text-anchor="middle">class</text>
  <text class="fig-text" x="150" y="184" text-anchor="middle">loss = -log 0.8 = 0.22</text>
</svg>
```

```html figure=grid
<svg viewBox="0 0 300 176" role="img" aria-label="A grid with two rows, examples 1 and 2, and three columns, classes 1, 2 and 3. Each cell shows the predicted chance and the label entry. Example 1: 0.280 with label 1, 0.378 with label 0, 0.342 with label 0; its row loss is 1.273. Example 2: 0.378 with label 0, 0.342 with label 1, 0.280 with label 0; its row loss is 1.073. The cells with label 1 are highlighted. The mean of the row losses, J, is 1.173.">
  <style>.grid-off { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .grid-on { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="74" y="20" text-anchor="middle">class 1</text>
  <text class="fig-note" x="130" y="20" text-anchor="middle">class 2</text>
  <text class="fig-note" x="186" y="20" text-anchor="middle">class 3</text>
  <text class="fig-note" x="254" y="20" text-anchor="middle">row loss</text>
  <text class="fig-note" x="26" y="55" text-anchor="middle">i = 1</text>
  <rect class="grid-on" x="48.5" y="30.5" width="51" height="42" rx="4"/>
  <rect class="grid-off" x="104.5" y="30.5" width="51" height="42" rx="4"/>
  <rect class="grid-off" x="160.5" y="30.5" width="51" height="42" rx="4"/>
  <text class="fig-text" x="74" y="49" text-anchor="middle">0.280</text>
  <text class="fig-text" x="74" y="65" text-anchor="middle">y = 1</text>
  <text class="fig-note" x="130" y="49" text-anchor="middle">0.378</text>
  <text class="fig-note" x="130" y="65" text-anchor="middle">y = 0</text>
  <text class="fig-note" x="186" y="49" text-anchor="middle">0.342</text>
  <text class="fig-note" x="186" y="65" text-anchor="middle">y = 0</text>
  <text class="fig-text" x="254" y="55" text-anchor="middle">1.273</text>
  <text class="fig-note" x="26" y="105" text-anchor="middle">i = 2</text>
  <rect class="grid-off" x="48.5" y="80.5" width="51" height="42" rx="4"/>
  <rect class="grid-on" x="104.5" y="80.5" width="51" height="42" rx="4"/>
  <rect class="grid-off" x="160.5" y="80.5" width="51" height="42" rx="4"/>
  <text class="fig-note" x="74" y="99" text-anchor="middle">0.378</text>
  <text class="fig-note" x="74" y="115" text-anchor="middle">y = 0</text>
  <text class="fig-text" x="130" y="99" text-anchor="middle">0.342</text>
  <text class="fig-text" x="130" y="115" text-anchor="middle">y = 1</text>
  <text class="fig-note" x="186" y="99" text-anchor="middle">0.280</text>
  <text class="fig-note" x="186" y="115" text-anchor="middle">y = 0</text>
  <text class="fig-text" x="254" y="105" text-anchor="middle">1.073</text>
  <path class="fig-line" d="M220 130.5 H288"/>
  <text class="fig-text" x="150" y="148" text-anchor="middle">mean: J = 1.173</text>
  <text class="fig-note" x="150" y="168" text-anchor="middle">a cell with y = 0 adds nothing</text>
</svg>
```

```html figure=curve
<svg viewBox="0 0 300 204" role="img" aria-label="A curve of the loss, minus log p, against p, the chance given to the true class, from 0 to 1. The loss is 0 at p = 1 and climbs steeply as p nears 0, past the top of the chart. Four rings mark the table's predictions: p = 0.8 with loss 0.22, p = 0.5 with loss 0.69, p = 0.2 with loss 1.61, and p = 0.05 with loss 3.00.">
  <style>.curve-line { fill: none; stroke: var(--fg); stroke-width: 1.5; } .curve-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M40 24 V164 H284"/>
  <path class="fig-line" d="M36 164 H40 M36 94 H40 M36 24 H40 M160 164 V168 M280 164 V168"/>
  <text class="fig-note" x="32" y="168" text-anchor="end">0</text>
  <text class="fig-note" x="32" y="98" text-anchor="end">2</text>
  <text class="fig-note" x="32" y="28" text-anchor="end">4</text>
  <text class="fig-note" x="40" y="180" text-anchor="middle">0</text>
  <text class="fig-note" x="160" y="180" text-anchor="middle">0.5</text>
  <text class="fig-note" x="280" y="180" text-anchor="middle">1</text>
  <text class="fig-note" x="40" y="14" text-anchor="middle">loss</text>
  <text class="fig-note" x="160" y="198" text-anchor="middle">p, chance of the true class</text>
  <path class="curve-line" d="M44.4 24.0 L44.8 27.1 L46.0 34.9 L47.2 41.3 L48.4 46.7 L49.6 51.3 L50.8 55.5 L52.0 59.1 L53.2 62.5 L54.4 65.5 L55.6 68.3 L56.8 70.9 L58.0 73.3 L59.2 75.6 L60.4 77.7 L61.6 79.7 L62.8 81.6 L64.0 83.4 L70.0 91.2 L76.0 97.6 L82.0 103.0 L88.0 107.7 L94.0 111.8 L100.0 115.5 L106.0 118.8 L112.0 121.9 L118.0 124.7 L124.0 127.3 L130.0 129.7 L136.0 131.9 L142.0 134.1 L148.0 136.1 L154.0 137.9 L160.0 139.7 L166.0 141.4 L172.0 143.1 L178.0 144.6 L184.0 146.1 L190.0 147.5 L196.0 148.9 L202.0 150.2 L208.0 151.5 L214.0 152.7 L220.0 153.9 L226.0 155.1 L232.0 156.2 L238.0 157.3 L244.0 158.3 L250.0 159.3 L256.0 160.3 L262.0 161.3 L268.0 162.2 L274.0 163.1 L280.0 164.0"/>
  <circle class="curve-ring" cx="232" cy="156.2" r="3.5"/>
  <circle class="curve-ring" cx="160" cy="139.7" r="3.5"/>
  <circle class="curve-ring" cx="88" cy="107.7" r="3.5"/>
  <circle class="curve-ring" cx="52" cy="59.1" r="3.5"/>
  <text class="fig-note" x="236" y="150">0.22</text>
  <text class="fig-note" x="166" y="134">0.69</text>
  <text class="fig-note" x="94" y="102">1.61</text>
  <text class="fig-text" x="58" y="55">3.00</text>
  <text class="fig-note" x="66" y="32">no ceiling near p = 0</text>
</svg>
```

```html figure=pairs
<svg viewBox="0 0 300 128" role="img" aria-label="A table for two classes. In the label row, class 1 holds 1 minus y and class 2 holds y; they add to 1. In the prediction row, class 1 holds 1 minus y-hat, class 2 holds y-hat; they add to 1. The class 2 column is highlighted: binary cross-entropy keeps only the class 2 entries.">
  <style>.pairs-off { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .pairs-on { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="118" y="18" text-anchor="middle">class 1</text>
  <text class="fig-note" x="194" y="18" text-anchor="middle">class 2</text>
  <text class="fig-note" x="8" y="47">label</text>
  <rect class="pairs-off" x="84.5" y="28.5" width="67" height="28" rx="4"/>
  <rect class="pairs-on" x="160.5" y="28.5" width="67" height="28" rx="4"/>
  <text class="fig-text" x="118" y="47" text-anchor="middle">1 - y</text>
  <text class="fig-text" x="194" y="47" text-anchor="middle">y</text>
  <text class="fig-note" x="240" y="47">sum 1</text>
  <text class="fig-note" x="8" y="87">prediction</text>
  <rect class="pairs-off" x="84.5" y="68.5" width="67" height="28" rx="4"/>
  <rect class="pairs-on" x="160.5" y="68.5" width="67" height="28" rx="4"/>
  <text class="fig-text" x="118" y="87" text-anchor="middle">1 - ŷ</text>
  <text class="fig-text" x="194" y="87" text-anchor="middle">ŷ</text>
  <text class="fig-note" x="240" y="87">sum 1</text>
  <text class="fig-note" x="194" y="118" text-anchor="middle">kept by the binary loss</text>
</svg>
```
