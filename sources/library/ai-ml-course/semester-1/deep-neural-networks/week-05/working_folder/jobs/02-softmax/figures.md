## Figures

```html figure=steps
<svg viewBox="0 0 300 330" role="img" aria-label="Softmax in four steps, drawn as three panels of bars, one bar per class. Logits z: 2.0, 1.0 and 0.1. After e to the power z: 7.389, 2.718 and 1.105, which add to 11.212. After dividing each by 11.212: probabilities 0.659, 0.242 and 0.099, which add to 1; the bars keep the shape of the panel above. Step 4 picks the largest, class 1, highlighted.">
  <style>.steps-bar { fill: var(--muted); fill-opacity: 0.75; } .steps-top { fill: var(--accent); }</style>
  <defs><marker id="steps-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="20">1. logits z</text>
  <rect class="steps-bar" x="64" y="30" width="120.0" height="12"/>
  <text class="fig-note" x="8" y="40">class 1</text>
  <text class="fig-note" x="190.0" y="40">2.0</text>
  <rect class="steps-bar" x="64" y="50" width="60.0" height="12"/>
  <text class="fig-note" x="8" y="60">class 2</text>
  <text class="fig-note" x="130.0" y="60">1.0</text>
  <rect class="steps-bar" x="64" y="70" width="6.0" height="12"/>
  <text class="fig-note" x="8" y="80">class 3</text>
  <text class="fig-note" x="76.0" y="80">0.1</text>
  <path class="fig-line" d="M36 88 V108" marker-end="url(#steps-arrow)"/>
  <text class="fig-note" x="48" y="102">e<tspan dy="-5">z</tspan><tspan dy="5"> of each</tspan></text>
  <text class="fig-text" x="8" y="128">2. e<tspan dy="-5">z</tspan><tspan dy="5"></tspan></text>
  <text class="fig-note" x="292" y="128" text-anchor="end">sum 11.212</text>
  <rect class="steps-bar" x="64" y="138" width="180.0" height="12"/>
  <text class="fig-note" x="250.0" y="148">7.389</text>
  <rect class="steps-bar" x="64" y="158" width="66.2" height="12"/>
  <text class="fig-note" x="136.2" y="168">2.718</text>
  <rect class="steps-bar" x="64" y="178" width="26.9" height="12"/>
  <text class="fig-note" x="96.9" y="188">1.105</text>
  <path class="fig-line" d="M36 196 V216" marker-end="url(#steps-arrow)"/>
  <text class="fig-note" x="48" y="210">divide each by 11.212</text>
  <text class="fig-text" x="8" y="236">3. probabilities</text>
  <text class="fig-note" x="292" y="236" text-anchor="end">sum 1</text>
  <rect class="steps-top" x="64" y="246" width="180.0" height="12" data-value="0.659" data-dim="w"/>
  <text class="fig-note" x="250.0" y="256">0.659</text>
  <rect class="steps-bar" x="64" y="266" width="66.1" height="12" data-value="0.242" data-dim="w"/>
  <text class="fig-note" x="136.1" y="276">0.242</text>
  <rect class="steps-bar" x="64" y="286" width="27.0" height="12" data-value="0.099" data-dim="w"/>
  <text class="fig-note" x="97.0" y="296">0.099</text>
  <text class="fig-text" x="8" y="320">4. pick class 1</text>
</svg>
```

```html figure=exp
<svg viewBox="0 0 300 196" role="img" aria-label="The curve of e to the power z, for z from minus 3 to 2. It stays above zero everywhere, close to it on the left, passes through 1 at z = 0, and climbs steeply on the right. Marked points: e to the minus 2 is 0.14, e to the 0.1 is 1.11, e to the 1 is 2.72, e to the 2 is 7.39.">
  <style>.exp-curve { fill: none; stroke: var(--accent); stroke-width: 1.5; } .exp-ring { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; } .exp-grid { stroke: var(--line); }</style>
  <path class="fig-line" d="M40 160 H284"/>
  <path class="fig-line" d="M182.1 10 V160"/>
  <path class="fig-line" d="M40.0 160 V164"/>
  <text class="fig-note" x="40.0" y="177" text-anchor="middle">-3</text>
  <path class="fig-line" d="M87.4 160 V164"/>
  <text class="fig-note" x="87.4" y="177" text-anchor="middle">-2</text>
  <path class="fig-line" d="M134.8 160 V164"/>
  <text class="fig-note" x="134.8" y="177" text-anchor="middle">-1</text>
  <path class="fig-line" d="M182.1 160 V164"/>
  <text class="fig-note" x="182.1" y="177" text-anchor="middle">0</text>
  <path class="fig-line" d="M229.5 160 V164"/>
  <text class="fig-note" x="229.5" y="177" text-anchor="middle">1</text>
  <path class="fig-line" d="M276.9 160 V164"/>
  <text class="fig-note" x="276.9" y="177" text-anchor="middle">2</text>
  <path class="fig-line" d="M178.1 124.0 H182.1"/>
  <text class="fig-note" x="174.1" y="128.0" text-anchor="end">2</text>
  <path class="fig-line" d="M178.1 88.0 H182.1"/>
  <text class="fig-note" x="174.1" y="92.0" text-anchor="end">4</text>
  <path class="fig-line" d="M178.1 52.0 H182.1"/>
  <text class="fig-note" x="174.1" y="56.0" text-anchor="end">6</text>
  <path class="fig-line" d="M178.1 16.0 H182.1"/>
  <text class="fig-note" x="174.1" y="20.0" text-anchor="end">8</text>
  <path class="exp-curve" d="M40.0 159.1 L44.1 159.0 L48.1 158.9 L52.2 158.8 L56.3 158.7 L60.3 158.6 L64.4 158.5 L68.5 158.4 L72.5 158.2 L76.6 158.1 L80.7 157.9 L84.7 157.7 L88.8 157.5 L92.9 157.3 L96.9 157.0 L101.0 156.8 L105.1 156.5 L109.1 156.1 L113.2 155.8 L117.3 155.4 L121.3 155.0 L125.4 154.6 L129.5 154.1 L133.5 153.5 L137.6 153.0 L141.7 152.3 L145.7 151.7 L149.8 150.9 L153.9 150.1 L157.9 149.2 L162.0 148.2 L166.1 147.2 L170.1 146.0 L174.2 144.8 L178.3 143.4 L182.3 141.9 L186.4 140.3 L190.5 138.5 L194.5 136.6 L198.6 134.5 L202.7 132.2 L206.7 129.7 L210.8 127.0 L214.9 124.1 L218.9 120.9 L223.0 117.4 L227.1 113.5 L231.1 109.4 L235.2 104.8 L239.3 99.9 L243.3 94.5 L247.4 88.6 L251.5 82.2 L255.5 75.3 L259.6 67.7 L263.7 59.4 L267.7 50.4 L271.8 40.6 L275.9 29.8 L279.9 18.2 L284.0 5.5"/>
  <circle class="exp-ring" cx="87.4" cy="157.6" r="3.5"/>
  <text class="fig-note" x="87.4" y="147.6" text-anchor="middle">0.14</text>
  <circle class="exp-ring" cx="186.9" cy="140.1" r="3.5"/>
  <text class="fig-note" x="194.9" y="154.1" text-anchor="start">1.11</text>
  <circle class="exp-ring" cx="229.5" cy="111.1" r="3.5"/>
  <text class="fig-note" x="239.5" y="115.1" text-anchor="start">2.72</text>
  <circle class="exp-ring" cx="276.9" cy="27.0" r="3.5"/>
  <text class="fig-note" x="266.9" y="31.0" text-anchor="end">7.39</text>
  <text class="fig-text" x="284" y="190" text-anchor="end">z</text>
  <text class="fig-text" x="190.1" y="18">e<tspan dy="-5">z</tspan><tspan dy="5"></tspan></text>
  <text class="fig-note" x="40" y="40">above 0,</text>
  <text class="fig-note" x="40" y="54">even for z below 0</text>
</svg>
```

```html figure=shift
<svg viewBox="0 0 300 252" role="img" aria-label="Four bars, each the full width 1 and split into three parts whose widths are the softmax probabilities of classes 1, 2 and 3, labelled 1, 2 and 3 on the first bar. Start, logits 2.0, 1.0, 0.1: 0.659, 0.242, 0.099. All plus 5, logits 7.0, 6.0, 5.1: exactly the same bar. All times 2, logits 4.0, 2.0, 0.2: 0.864, 0.117, 0.019, class 1 takes more. All divided by 2, logits 1.0, 0.5, 0.05: 0.502, 0.304, 0.194, the parts more even.">
  <style>.shift-c1 { fill: var(--accent); } .shift-c2 { fill: var(--fg); } .shift-c3 { fill: var(--muted); } .shift-sep { stroke: var(--bg); stroke-width: 1.5; } .shift-whole { fill: none; stroke: var(--muted); stroke-width: 1; } text.shift-num { fill: var(--bg); }</style>
  <text class="fig-text" x="8" y="18">start</text>
  <text class="fig-note" x="292" y="18" text-anchor="end">z = (2.0, 1.0, 0.1)</text>
  <rect class="shift-c1" x="8.00" y="26" width="187.16" height="16" data-value="0.659" data-dim="w"/>
  <rect class="shift-c2" x="195.16" y="26" width="68.73" height="16" data-value="0.242" data-dim="w"/>
  <rect class="shift-c3" x="263.88" y="26" width="28.12" height="16" data-value="0.099" data-dim="w"/>
  <path class="shift-sep" d="M195.2 26 V42"/>
  <path class="shift-sep" d="M263.9 26 V42"/>
  <rect class="shift-whole" x="8.5" y="26.5" width="283" height="15"/>
  <text class="fig-text shift-num" x="101.6" y="38" text-anchor="middle">1</text>
  <text class="fig-text shift-num" x="229.6" y="38" text-anchor="middle">2</text>
  <text class="fig-text shift-num" x="278.0" y="38" text-anchor="middle">3</text>
  <text class="fig-note" x="8" y="58">ŷ = 0.659, 0.242, 0.099</text>
  <text class="fig-text" x="8" y="78">all + 5</text>
  <text class="fig-note" x="292" y="78" text-anchor="end">z = (7.0, 6.0, 5.1)</text>
  <rect class="shift-c1" x="8.00" y="86" width="187.16" height="16" data-value="0.659" data-dim="w"/>
  <rect class="shift-c2" x="195.16" y="86" width="68.73" height="16" data-value="0.242" data-dim="w"/>
  <rect class="shift-c3" x="263.88" y="86" width="28.12" height="16" data-value="0.099" data-dim="w"/>
  <path class="shift-sep" d="M195.2 86 V102"/>
  <path class="shift-sep" d="M263.9 86 V102"/>
  <rect class="shift-whole" x="8.5" y="86.5" width="283" height="15"/>
  <text class="fig-note" x="8" y="118">ŷ = 0.659, 0.242, 0.099</text>
  <text class="fig-text" x="8" y="138">all × 2</text>
  <text class="fig-note" x="292" y="138" text-anchor="end">z = (4.0, 2.0, 0.2)</text>
  <rect class="shift-c1" x="8.00" y="146" width="245.38" height="16" data-value="0.864" data-dim="w"/>
  <rect class="shift-c2" x="253.38" y="146" width="33.23" height="16" data-value="0.117" data-dim="w"/>
  <rect class="shift-c3" x="286.60" y="146" width="5.40" height="16" data-value="0.019" data-dim="w"/>
  <path class="shift-sep" d="M253.4 146 V162"/>
  <path class="shift-sep" d="M286.6 146 V162"/>
  <rect class="shift-whole" x="8.5" y="146.5" width="283" height="15"/>
  <text class="fig-note" x="8" y="178">ŷ = 0.864, 0.117, 0.019</text>
  <text class="fig-text" x="8" y="198">all / 2</text>
  <text class="fig-note" x="292" y="198" text-anchor="end">z = (1.0, 0.5, 0.05)</text>
  <rect class="shift-c1" x="8.00" y="206" width="142.57" height="16" data-value="0.502" data-dim="w"/>
  <rect class="shift-c2" x="150.57" y="206" width="86.34" height="16" data-value="0.304" data-dim="w"/>
  <rect class="shift-c3" x="236.90" y="206" width="55.10" height="16" data-value="0.194" data-dim="w"/>
  <path class="shift-sep" d="M150.6 206 V222"/>
  <path class="shift-sep" d="M236.9 206 V222"/>
  <rect class="shift-whole" x="8.5" y="206.5" width="283" height="15"/>
  <text class="fig-note" x="8" y="238">ŷ = 0.502, 0.304, 0.194</text>
</svg>
```

```html figure=two
<svg viewBox="0 0 300 184" role="img" aria-label="With two classes, the probability of class 1 plotted against the gap z1 minus z2, from minus 6 to 6. The curve is the sigmoid: an S from 0 to 1 through 0.5 at a gap of 0. The point at a gap of 1.2 is marked at 0.7685.">
  <style>.two-curve { fill: none; stroke: var(--accent); stroke-width: 1.5; } .two-ring { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; } .two-guide { fill: none; stroke: var(--muted); stroke-dasharray: 2 3; }</style>
  <path class="fig-line" d="M40 140 H284"/>
  <path class="fig-line" d="M40 16 V140"/>
  <path class="fig-line" d="M40.0 140 V144"/>
  <text class="fig-note" x="40.0" y="157" text-anchor="middle">-6</text>
  <path class="fig-line" d="M101.0 140 V144"/>
  <text class="fig-note" x="101.0" y="157" text-anchor="middle">-3</text>
  <path class="fig-line" d="M162.0 140 V144"/>
  <text class="fig-note" x="162.0" y="157" text-anchor="middle">0</text>
  <path class="fig-line" d="M223.0 140 V144"/>
  <text class="fig-note" x="223.0" y="157" text-anchor="middle">3</text>
  <path class="fig-line" d="M284.0 140 V144"/>
  <text class="fig-note" x="284.0" y="157" text-anchor="middle">6</text>
  <path class="fig-line" d="M36 140.0 H40"/>
  <text class="fig-note" x="32" y="144.0" text-anchor="end">0</text>
  <path class="fig-line" d="M36 80.0 H40"/>
  <text class="fig-note" x="32" y="84.0" text-anchor="end">0.5</text>
  <path class="fig-line" d="M36 20.0 H40"/>
  <text class="fig-note" x="32" y="24.0" text-anchor="end">1</text>
  <path class="two-curve" d="M40.0 139.7 L44.1 139.6 L48.1 139.6 L52.2 139.5 L56.3 139.3 L60.3 139.2 L64.4 139.0 L68.5 138.8 L72.5 138.5 L76.6 138.2 L80.7 137.8 L84.7 137.4 L88.8 136.8 L92.9 136.1 L96.9 135.3 L101.0 134.3 L105.1 133.1 L109.1 131.7 L113.2 130.0 L117.3 128.0 L121.3 125.7 L125.4 123.0 L129.5 119.8 L133.5 116.3 L137.6 112.2 L141.7 107.7 L145.7 102.8 L149.8 97.5 L153.9 91.8 L157.9 86.0 L162.0 80.0 L166.1 74.0 L170.1 68.2 L174.2 62.5 L178.3 57.2 L182.3 52.3 L186.4 47.8 L190.5 43.7 L194.5 40.2 L198.6 37.0 L202.7 34.3 L206.7 32.0 L210.8 30.0 L214.9 28.3 L218.9 26.9 L223.0 25.7 L227.1 24.7 L231.1 23.9 L235.2 23.2 L239.3 22.6 L243.3 22.2 L247.4 21.8 L251.5 21.5 L255.5 21.2 L259.6 21.0 L263.7 20.8 L267.7 20.7 L271.8 20.5 L275.9 20.4 L279.9 20.4 L284.0 20.3"/>
  <path class="two-guide" d="M186.4 140 V47.8 H40"/>
  <circle class="two-ring" cx="186.4" cy="47.8" r="3.5"/>
  <text class="fig-note" x="178.4" y="39.8" text-anchor="end">gap 1.2: 0.7685</text>
  <text class="fig-text" x="284" y="174" text-anchor="end">gap z<tspan dy="3">1</tspan><tspan dy="-3"> - z</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="48" y="24">ŷ<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
</svg>
```

```html figure=model
<svg viewBox="0 0 300 220" role="img" aria-label="The multi-class model for one example. Inputs 1, x1 and x2 are each joined to three logit nodes holding 2.0, 1.0 and 0.1. The three logits go together into one softmax box, which gives three probabilities: 0.66, 0.24 and 0.10, the first highlighted as the largest. The three probabilities are boxed together, and an arrow leads from the box down to argmax, which picks class 1.">
  <style>.model-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .model-top { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .model-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .model-group { fill: none; stroke: var(--muted); }</style>
  <defs><marker id="model-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="24" y="28" text-anchor="middle">input</text>
  <text class="fig-note" x="100" y="28" text-anchor="middle">logits</text>
  <text class="fig-note" x="226" y="28" text-anchor="middle">ŷ</text>
  <path class="model-wire" d="M36.0 56.0 L88.0 56.0 M34.4 62.0 L89.6 94.0 M31.8 65.1 L92.2 134.9 M34.4 94.0 L89.6 62.0 M36.0 100.0 L88.0 100.0 M34.4 106.0 L89.6 138.0 M31.8 134.9 L92.2 65.1 M34.4 138.0 L89.6 106.0 M36.0 144.0 L88.0 144.0 M112 56 H136 M192 56 H211 M112 100 H136 M192 100 H211 M112 144 H136 M192 144 H211"/>
  <circle class="model-node" cx="24" cy="56" r="12"/>
  <text class="fig-note" x="24" y="60" text-anchor="middle">1</text>
  <circle class="model-node" cx="24" cy="100" r="12"/>
  <text class="fig-note" x="24" y="104" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="model-node" cx="24" cy="144" r="12"/>
  <text class="fig-note" x="24" y="148" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="model-node" cx="100" cy="56" r="12"/>
  <text class="fig-note" x="100" y="60" text-anchor="middle">2.0</text>
  <circle class="model-node" cx="100" cy="100" r="12"/>
  <text class="fig-note" x="100" y="104" text-anchor="middle">1.0</text>
  <circle class="model-node" cx="100" cy="144" r="12"/>
  <text class="fig-note" x="100" y="148" text-anchor="middle">0.1</text>
  <rect class="fig-box" x="136.5" y="40.5" width="56" height="120" rx="4"/>
  <text class="fig-text" x="164.5" y="104" text-anchor="middle">softmax</text>
  <rect class="model-group" x="207.5" y="36.5" width="37" height="127" rx="6"/>
  <circle class="model-top" cx="226" cy="56" r="15"/>
  <text class="fig-text" x="226" y="60" text-anchor="middle">0.66</text>
  <circle class="model-node" cx="226" cy="100" r="15"/>
  <text class="fig-note" x="226" y="104" text-anchor="middle">0.24</text>
  <circle class="model-node" cx="226" cy="144" r="15"/>
  <text class="fig-note" x="226" y="148" text-anchor="middle">0.10</text>
  <text class="fig-note" x="246" y="60">class 1</text>
  <text class="fig-note" x="246" y="104">class 2</text>
  <text class="fig-note" x="246" y="148">class 3</text>
  <path class="fig-line" d="M226 164 V178" marker-end="url(#model-arrow)" data-to="model-pick"/>
  <rect class="fig-box fig-focus" id="model-pick" x="162.5" y="178.5" width="128" height="26" rx="4"/>
  <text class="fig-text" x="226.5" y="196" text-anchor="middle">argmax: class 1</text>
</svg>
```

```html figure=batch
<svg viewBox="0 0 300 214" role="img" aria-label="A batch of two examples. The logit matrix Z has one row per example: row 1 is 0.1, 0.4, 0.3 and row 2 is 0.4, 0.3, 0.1. Softmax is applied to each row on its own, giving Y-hat: row 1 is 0.280, 0.378, 0.342 and row 2 is 0.378, 0.342, 0.280; each row adds to 1. The largest entry of each row is highlighted, and argmax per row gives class 2 for example 1 and class 1 for example 2.">
  <style>.batch-cell { fill: none; stroke: var(--muted); } .batch-top { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); }</style>
  <defs><marker id="batch-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="28">Z = XW</text>
  <text class="fig-note" x="80.0" y="28" text-anchor="middle">1</text>
  <text class="fig-note" x="128.0" y="28" text-anchor="middle">2</text>
  <text class="fig-note" x="176.0" y="28" text-anchor="middle">3</text>
  <text class="fig-note" x="8" y="52">row 1</text>
  <rect class="batch-cell" x="56.5" y="36.5" width="48" height="24"/>
  <text class="fig-note" x="80.0" y="52" text-anchor="middle">0.1</text>
  <rect class="batch-cell" x="104.5" y="36.5" width="48" height="24"/>
  <text class="fig-note" x="128.0" y="52" text-anchor="middle">0.4</text>
  <rect class="batch-cell" x="152.5" y="36.5" width="48" height="24"/>
  <text class="fig-note" x="176.0" y="52" text-anchor="middle">0.3</text>
  <text class="fig-note" x="8" y="76">row 2</text>
  <rect class="batch-cell" x="56.5" y="60.5" width="48" height="24"/>
  <text class="fig-note" x="80.0" y="76" text-anchor="middle">0.4</text>
  <rect class="batch-cell" x="104.5" y="60.5" width="48" height="24"/>
  <text class="fig-note" x="128.0" y="76" text-anchor="middle">0.3</text>
  <rect class="batch-cell" x="152.5" y="60.5" width="48" height="24"/>
  <text class="fig-note" x="176.0" y="76" text-anchor="middle">0.1</text>
  <path class="fig-line" d="M128 88 V112" marker-end="url(#batch-arrow)"/>
  <text class="fig-note" x="140" y="104">softmax on each row</text>
  <text class="fig-text" x="8" y="128">Ŷ</text>
  <text class="fig-note" x="80.0" y="128" text-anchor="middle">1</text>
  <text class="fig-note" x="128.0" y="128" text-anchor="middle">2</text>
  <text class="fig-note" x="176.0" y="128" text-anchor="middle">3</text>
  <text class="fig-note" x="8" y="152">row 1</text>
  <rect class="batch-cell" x="56.5" y="136.5" width="48" height="24"/>
  <text class="fig-note" x="80.0" y="152" text-anchor="middle">0.280</text>
  <rect class="batch-top" x="104.5" y="136.5" width="48" height="24"/>
  <text class="fig-text" x="128.0" y="152" text-anchor="middle">0.378</text>
  <rect class="batch-cell" x="152.5" y="136.5" width="48" height="24"/>
  <text class="fig-note" x="176.0" y="152" text-anchor="middle">0.342</text>
  <text class="fig-note" x="8" y="176">row 2</text>
  <rect class="batch-top" x="56.5" y="160.5" width="48" height="24"/>
  <text class="fig-text" x="80.0" y="176" text-anchor="middle">0.378</text>
  <rect class="batch-cell" x="104.5" y="160.5" width="48" height="24"/>
  <text class="fig-note" x="128.0" y="176" text-anchor="middle">0.342</text>
  <rect class="batch-cell" x="152.5" y="160.5" width="48" height="24"/>
  <text class="fig-note" x="176.0" y="176" text-anchor="middle">0.280</text>
  <text class="fig-note" x="268" y="128" text-anchor="middle">class</text>
  <path class="fig-line" d="M206 148.5 H246" marker-end="url(#batch-arrow)"/>
  <rect class="fig-box" x="250.5" y="136.5" width="36" height="24"/>
  <text class="fig-text" x="268.5" y="152" text-anchor="middle">2</text>
  <path class="fig-line" d="M206 172.5 H246" marker-end="url(#batch-arrow)"/>
  <rect class="fig-box" x="250.5" y="160.5" width="36" height="24"/>
  <text class="fig-text" x="268.5" y="176" text-anchor="middle">1</text>
  <text class="fig-note" x="292" y="204" text-anchor="end">argmax per row</text>
</svg>
```

```html figure=stable
<svg viewBox="0 0 300 212" role="img" aria-label="Two ways to compute softmax of the logits 1000 and 999. Left, as written: e to the 1000 and e to the 999 are too large for a computer number and become infinity, and infinity divided by infinity gives NaN, no answer. Right, subtracting the largest logit first: the logits become 0 and minus 1, their exponentials are 1 and 0.368, and the probabilities are 0.731 and 0.269, highlighted.">
  <defs><marker id="stable-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="stable-z" x="88.5" y="8.5" width="124" height="26" rx="4"/>
  <text class="fig-text" x="150.5" y="26" text-anchor="middle">z = (1000, 999)</text>
  <rect class="fig-box" id="stable-l1" x="8.5" y="72.5" width="136" height="26" rx="4"/>
  <text class="fig-note" x="76.5" y="90" text-anchor="middle">e<tspan dy="-5">z</tspan><tspan dy="5"> = (inf, inf)</tspan></text>
  <rect class="fig-box" id="stable-l2" x="8.5" y="124.5" width="136" height="26" rx="4"/>
  <text class="fig-note" x="76.5" y="142" text-anchor="middle">inf / inf = NaN</text>
  <rect class="fig-box" id="stable-r1" x="156.5" y="72.5" width="136" height="26" rx="4"/>
  <text class="fig-note" x="224.5" y="90" text-anchor="middle">z - 1000 = (0, -1)</text>
  <rect class="fig-box" id="stable-r2" x="156.5" y="124.5" width="136" height="26" rx="4"/>
  <text class="fig-note" x="224.5" y="142" text-anchor="middle">e<tspan dy="-5">z</tspan><tspan dy="5"> = (1, 0.368)</tspan></text>
  <rect class="fig-box fig-focus" id="stable-r3" x="156.5" y="176.5" width="136" height="26" rx="4"/>
  <text class="fig-text" x="224.5" y="194" text-anchor="middle">ŷ = (0.731, 0.269)</text>
  <path class="fig-line" d="M112 34.5 L82 72.5" marker-end="url(#stable-arrow)" data-to="stable-l1"/>
  <path class="fig-line" d="M188 34.5 L218 72.5" marker-end="url(#stable-arrow)" data-to="stable-r1"/>
  <text class="fig-note" x="8" y="56">as written</text>
  <text class="fig-note" x="292" y="56" text-anchor="end">max first</text>
  <path class="fig-line" d="M76.5 98.5 V124.5" marker-end="url(#stable-arrow)" data-to="stable-l2"/>
  <path class="fig-line" d="M224.5 98.5 V124.5" marker-end="url(#stable-arrow)" data-to="stable-r2"/>
  <path class="fig-line" d="M224.5 150.5 V176.5" marker-end="url(#stable-arrow)" data-to="stable-r3"/>
</svg>
```
