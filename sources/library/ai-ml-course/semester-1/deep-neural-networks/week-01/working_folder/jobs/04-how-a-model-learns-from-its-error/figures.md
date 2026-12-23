## Figures

```html figure=pipeline
<svg viewBox="0 0 300 180" role="img" aria-label="Two rows of boxes joined by arrows. Training: data flows into a learning algorithm, which holds a loss function inside it, and the learning algorithm gives out a model. In use: a new input flows into the model, which gives out a prediction, y-hat.">
  <style>.pipeline-loss { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="pipeline-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="8" y="16">training</text>
  <rect class="fig-box" id="pipeline-data" x="8.5" y="44.5" width="52" height="32" rx="4"/>
  <text class="fig-note" x="34.5" y="64.5" text-anchor="middle">data</text>
  <rect class="fig-box" id="pipeline-algo" x="80.5" y="24.5" width="136" height="72" rx="4"/>
  <text class="fig-text" x="148.5" y="44" text-anchor="middle">learning algorithm</text>
  <rect class="pipeline-loss" x="98.5" y="56.5" width="100" height="28" rx="4"/>
  <text class="fig-text" x="148.5" y="74.5" text-anchor="middle">loss function</text>
  <rect class="fig-box" id="pipeline-model" x="236.5" y="44.5" width="56" height="32" rx="4"/>
  <text class="fig-text" x="264.5" y="64.5" text-anchor="middle">model</text>
  <path class="fig-line" d="M60.5 60.5 H80.5" marker-end="url(#pipeline-arrow)" data-to="pipeline-algo"/>
  <path class="fig-line" d="M216.5 60.5 H236.5" marker-end="url(#pipeline-arrow)" data-to="pipeline-model"/>
  <text class="fig-note" x="8" y="124">in use</text>
  <rect class="fig-box" x="8.5" y="136.5" width="92" height="32" rx="4"/>
  <text class="fig-note" x="54.5" y="156.5" text-anchor="middle">new input</text>
  <rect class="fig-box" id="pipeline-model2" x="120.5" y="136.5" width="56" height="32" rx="4"/>
  <text class="fig-note" x="148.5" y="156.5" text-anchor="middle">model</text>
  <rect class="fig-box" id="pipeline-pred" x="196.5" y="136.5" width="96" height="32" rx="4"/>
  <text class="fig-note" x="244.5" y="156.5" text-anchor="middle">prediction ŷ</text>
  <path class="fig-line" d="M100.5 152.5 H120.5" marker-end="url(#pipeline-arrow)" data-to="pipeline-model2"/>
  <path class="fig-line" d="M176.5 152.5 H196.5" marker-end="url(#pipeline-arrow)" data-to="pipeline-pred"/>
</svg>
```

```html figure=holdout
<svg viewBox="0 0 300 256" role="img" aria-label="Three steps, top to bottom. Step 1: a table of three localities; Dum Dum, 800 square feet, 800 rupees per square foot, and Garia, 750, 1200, are used for training; Jadavpur, 1100, 1500, is held back. Step 2: the model predicts Jadavpur's price: y-hat is 1200. Step 3: on a price scale, the prediction 1200 sits 300 below the true value 1500.">
  <style>.holdout-train { fill: var(--accent); fill-opacity: 0.1; stroke: var(--accent); } .holdout-back { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; } .holdout-pred { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); } .holdout-ring { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; } .holdout-dot { fill: var(--fg); }</style>
  <text class="fig-text" x="8" y="16">1. train</text>
  <text class="fig-note" x="124" y="36" text-anchor="end">size</text>
  <text class="fig-note" x="192" y="36" text-anchor="end">price</text>
  <rect class="holdout-train" x="8.5" y="42.5" width="192" height="38" rx="4"/>
  <rect class="holdout-back" x="8.5" y="83.5" width="192" height="20" rx="4"/>
  <text class="fig-text" x="16" y="58">Dum Dum</text>
  <text class="fig-text" x="124" y="58" text-anchor="end">800</text>
  <text class="fig-text" x="192" y="58" text-anchor="end">800</text>
  <text class="fig-text" x="16" y="75">Garia</text>
  <text class="fig-text" x="124" y="75" text-anchor="end">750</text>
  <text class="fig-text" x="192" y="75" text-anchor="end">1200</text>
  <text class="fig-note" x="16" y="97">Jadavpur</text>
  <text class="fig-note" x="124" y="97" text-anchor="end">1100</text>
  <text class="fig-note" x="192" y="97" text-anchor="end">1500</text>
  <text class="fig-note" x="212" y="97">held back</text>
  <text class="fig-text" x="8" y="128">2. predict</text>
  <text class="fig-note" x="16" y="152">Jadavpur</text>
  <text class="fig-note" x="124" y="152" text-anchor="end">1100</text>
  <rect class="holdout-pred" x="136.5" y="138.5" width="64" height="20" rx="4"/>
  <text class="fig-text" x="168.5" y="152.5" text-anchor="middle">ŷ = 1200</text>
  <text class="fig-text" x="8" y="184">3. compare</text>
  <path class="fig-line" d="M40 228.5 H280"/>
  <path class="fig-line" d="M40 225.5 V231.5"/>
  <path class="fig-line" d="M88 225.5 V231.5"/>
  <path class="fig-line" d="M136 225.5 V231.5"/>
  <path class="fig-line" d="M184 225.5 V231.5"/>
  <path class="fig-line" d="M232 225.5 V231.5"/>
  <path class="fig-line" d="M280 225.5 V231.5"/>
  <path class="fig-line fig-focus" d="M88 208.5 H232 M88 204.5 V212.5 M232 204.5 V212.5" data-value="300"/>
  <text class="fig-text" x="160" y="200" text-anchor="middle">300 too low</text>
  <circle class="holdout-ring" cx="88" cy="228.5" r="4.5"/>
  <circle class="holdout-dot" cx="232" cy="228.5" r="4.5"/>
  <text class="fig-note" x="88" y="248" text-anchor="middle">ŷ = 1200</text>
  <text class="fig-note" x="232" y="248" text-anchor="middle">y = 1500</text>
</svg>
```

```html figure=family
<svg viewBox="0 0 300 184" role="img" aria-label="Two panels side by side. Left, lines: four straight lines with different slopes and intercepts, one highlighted; every one is still a straight line. Right, circles: three circles with different centres and radii, one highlighted; every one is still a circle.">
  <style>.family-one { fill: none; stroke: var(--muted); stroke-width: 1.5; } .family-hi { fill: none; stroke: var(--accent); stroke-width: 2.5; } .family-fill { fill: var(--accent); fill-opacity: 0.14; }</style>
  <text class="fig-text" x="76.5" y="18" text-anchor="middle">lines</text>
  <text class="fig-text" x="224.5" y="18" text-anchor="middle">circles</text>
  <rect class="fig-box" x="8.5" y="28.5" width="136" height="120" rx="4"/>
  <rect class="fig-box" x="156.5" y="28.5" width="136" height="120" rx="4"/>
  <path class="family-one" d="M8.5 141.3 L124.7 28.5"/>
  <path class="family-one" d="M8.5 46.5 L144.5 106.5"/>
  <path class="family-one" d="M8.5 70.5 L144.5 52.5"/>
  <path class="family-hi" d="M8.5 126.9 L144.5 72.9"/>
  <circle class="family-one" cx="250" cy="110" r="22"/>
  <circle class="family-one" cx="186" cy="126" r="12"/>
  <circle class="family-fill" cx="204" cy="72" r="28"/>
  <circle class="family-hi" cx="204" cy="72" r="28"/>
  <text class="fig-note" x="76.5" y="166" text-anchor="middle">any m and c</text>
  <text class="fig-note" x="224.5" y="166" text-anchor="middle">any centre, radius</text>
</svg>
```

```html figure=mse
<svg viewBox="0 0 300 300" role="img" aria-label="A worked table of three rows. Row 1: actual 3, predicted 3.2, error plus 0.2, drawn as a square of side 0.2 with area 0.04. Row 2: actual 2, predicted 1.9, error minus 0.1, a square of area 0.01. Row 3: actual 5, predicted 4.7, error minus 0.3, a square of area 0.09. Below, highlighted: the mean square, 0.14 divided by 3, about 0.047.">
  <style>.mse-sq { fill: var(--muted); fill-opacity: 0.18; } .mse-edge { fill: none; stroke: var(--muted); } .mse-mean { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="28" y="16" text-anchor="middle">y</text>
  <text class="fig-note" x="76" y="16" text-anchor="middle">ŷ</text>
  <text class="fig-note" x="132" y="16" text-anchor="middle">ŷ − y</text>
  <text class="fig-note" x="176" y="16">squared error</text>
  <text class="fig-note" x="28" y="66" text-anchor="middle">3</text>
  <text class="fig-note" x="76" y="66" text-anchor="middle">3.2</text>
  <text class="fig-text" x="132" y="66" text-anchor="middle">+0.2</text>
  <rect class="mse-sq" x="176.5" y="42" width="40" height="40" data-value="40" data-dim="w"/>
  <rect class="mse-edge" x="176.5" y="42" width="40" height="40"/>
  <text class="fig-text" x="250" y="66">0.04</text>
  <text class="fig-note" x="28" y="134" text-anchor="middle">2</text>
  <text class="fig-note" x="76" y="134" text-anchor="middle">1.9</text>
  <text class="fig-text" x="132" y="134" text-anchor="middle">−0.1</text>
  <rect class="mse-sq" x="176.5" y="120" width="20" height="20" data-value="20" data-dim="w"/>
  <rect class="mse-edge" x="176.5" y="120" width="20" height="20"/>
  <text class="fig-text" x="250" y="134">0.01</text>
  <text class="fig-note" x="28" y="202" text-anchor="middle">5</text>
  <text class="fig-note" x="76" y="202" text-anchor="middle">4.7</text>
  <text class="fig-text" x="132" y="202" text-anchor="middle">−0.3</text>
  <rect class="mse-sq" x="176.5" y="168" width="60" height="60" data-value="60" data-dim="w"/>
  <rect class="mse-edge" x="176.5" y="168" width="60" height="60"/>
  <text class="fig-text" x="250" y="202">0.09</text>
  <path class="fig-line" d="M8 236.5 H292"/>
  <text class="fig-note" x="16" y="260">sum 0.14</text>
  <text class="fig-text" x="16" y="280">MSE = 0.14 / 3</text>
  <rect class="mse-mean" x="176.5" y="246.4" width="43.2" height="43.2"/>
  <text class="fig-text" x="250" y="272">0.047</text>
</svg>
```

```html figure=loop
<svg viewBox="0 0 300 240" role="img" aria-label="A loop of boxes from top to bottom: design the model, predict on the data, measure the loss, then a check: is the loss small enough? Yes leads to stop. No leads to update the parameters, and an arrow runs from there back up to predict on the data.">
  <style>.loop-check { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="loop-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="loop-design" x="40.5" y="8.5" width="160" height="28" rx="4"/>
  <text class="fig-note" x="120.5" y="26.5" text-anchor="middle">design the model</text>
  <rect class="fig-box" id="loop-predict" x="40.5" y="56.5" width="160" height="28" rx="4"/>
  <text class="fig-note" x="120.5" y="74.5" text-anchor="middle">predict on data</text>
  <rect class="fig-box" id="loop-measure" x="40.5" y="104.5" width="160" height="28" rx="4"/>
  <text class="fig-note" x="120.5" y="122.5" text-anchor="middle">measure the loss</text>
  <rect class="loop-check" id="loop-check" x="40.5" y="152.5" width="160" height="28" rx="4"/>
  <text class="fig-text" x="120.5" y="170.5" text-anchor="middle">loss small enough?</text>
  <rect class="fig-box" id="loop-update" x="40.5" y="200.5" width="160" height="28" rx="4"/>
  <text class="fig-note" x="120.5" y="218.5" text-anchor="middle">update parameters</text>
  <path class="fig-line" d="M120.5 36.5 V56.5" marker-end="url(#loop-arrow)" data-to="loop-predict"/>
  <path class="fig-line" d="M120.5 84.5 V104.5" marker-end="url(#loop-arrow)" data-to="loop-measure"/>
  <path class="fig-line" d="M120.5 132.5 V152.5" marker-end="url(#loop-arrow)" data-to="loop-check"/>
  <path class="fig-line" d="M120.5 180.5 V200.5" marker-end="url(#loop-arrow)" data-to="loop-update"/>
  <text class="fig-note" x="128" y="194">no</text>
  <path class="fig-line" d="M40.5 214.5 H20.5 V70.5 H40.5" marker-end="url(#loop-arrow)" data-to="loop-predict"/>
  <rect class="fig-box" id="loop-stop" x="228.5" y="152.5" width="60" height="28" rx="4"/>
  <text class="fig-text" x="258.5" y="170.5" text-anchor="middle">stop</text>
  <path class="fig-line" d="M200.5 166.5 H228.5" marker-end="url(#loop-arrow)" data-to="loop-stop"/>
  <text class="fig-note" x="214.5" y="160" text-anchor="middle">yes</text>
</svg>
```

```html figure=wake
<svg viewBox="0 0 300 84" role="img" aria-label="A sound wave, labelled audio clip, flows into a box, the wake word model, which gives out yes or no.">
  <style>.wake-wave { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-linejoin: round; } .wake-box { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="wake-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="wake-wave" d="M10 36 L12 37.4 L14 34.6 L16 34.9 L18 37.4 L20 35.9 L22 32.5 L24 40.8 L26 41.3 L28 23.3 L30 37.9 L32 44.6 L34 31.7 L36 34.6 L38 39.6 L40 34.5 L42 26.8 L44 47.1 L46 41.3 L48 22.9 L50 38.7 L52 40 L54 33.9 L56 35.3 L58 39.9 L60 34 L62 31.4 L64 40.2 L66 36.6 L68 34.9 L70 36"/>
  <text class="fig-note" x="40" y="72" text-anchor="middle">audio clip</text>
  <path class="fig-line" d="M76 36.5 H92.5" marker-end="url(#wake-arrow)" data-to="wake-model"/>
  <rect class="wake-box" id="wake-model" x="92.5" y="20.5" width="120" height="32" rx="4"/>
  <text class="fig-text" x="152.5" y="40.5" text-anchor="middle">wake word model</text>
  <path class="fig-line" d="M212.5 36.5 H232.5" marker-end="url(#wake-arrow)"/>
  <text class="fig-text" x="238" y="40.5">yes / no</text>
</svg>
```

```html figure=bce
<svg viewBox="0 0 300 224" role="img" aria-label="The loss for one row against the predicted chance of yes, y-hat, from 0 to 1. The highlighted curve, for a row whose answer is yes, falls from about 3 near y-hat = 0 to 0 at y-hat = 1. The other curve, for a row whose answer is no, is its mirror image. Marked: 0.105 for yes at y-hat 0.9, 0.223 for no at y-hat 0.2, and 2.303 for yes at y-hat 0.1.">
  <style>.bce-yes { fill: none; stroke: var(--accent); stroke-width: 2; } .bce-no { fill: none; stroke: var(--muted); stroke-width: 1.5; } .bce-ring { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M44.5 28 V188.5 H288"/>
  <path class="fig-line" d="M41 136.5 H44.5" />
  <path class="fig-line" d="M41 84.5 H44.5" />
  <path class="fig-line" d="M41 32.5 H44.5" />
  <text class="fig-note" x="36" y="192" text-anchor="end">0</text>
  <text class="fig-note" x="36" y="140" text-anchor="end">1</text>
  <text class="fig-note" x="36" y="88" text-anchor="end">2</text>
  <text class="fig-note" x="36" y="36" text-anchor="end">3</text>
  <text class="fig-note" x="44" y="204" text-anchor="middle">0</text>
  <text class="fig-note" x="164" y="204" text-anchor="middle">0.5</text>
  <text class="fig-note" x="284" y="204" text-anchor="middle">1</text>
  <text class="fig-note" x="164" y="220" text-anchor="middle">ŷ, predicted chance of yes</text>
  <text class="fig-note" x="52" y="24">loss</text>
  <path class="bce-no" d="M44 188 L47.8 187.2 L51.6 186.3 L55.4 185.5 L59.2 184.6 L63 183.7 L66.8 182.8 L70.6 181.9 L74.4 181 L78.2 180 L82 179 L85.8 178 L89.6 177 L93.4 176 L97.2 175 L101 173.9 L104.8 172.8 L108.6 171.7 L112.4 170.6 L116.2 169.4 L120 168.2 L123.8 167 L127.6 165.7 L131.4 164.4 L135.2 163.1 L139 161.8 L142.8 160.4 L146.6 159 L150.4 157.5 L154.2 156 L158 154.5 L161.8 152.9 L165.6 151.2 L169.4 149.5 L173.2 147.8 L177 146 L180.8 144.1 L184.6 142.1 L188.4 140.1 L192.2 138 L196 135.8 L199.8 133.5 L203.6 131.1 L207.4 128.6 L211.2 125.9 L215 123.2 L218.8 120.2 L222.6 117.1 L226.4 113.8 L230.2 110.2 L234 106.4 L237.8 102.3 L241.6 97.8 L245.4 92.9 L249.2 87.5 L253 81.5 L256.8 74.7 L260.6 66.8 L264.4 57.6 L268.3 46.4 L272.1 32"/>
  <path class="bce-yes" d="M55.9 32 L59.7 46.4 L63.6 57.6 L67.4 66.8 L71.2 74.7 L75 81.5 L78.8 87.5 L82.6 92.9 L86.4 97.8 L90.2 102.3 L94 106.4 L97.8 110.2 L101.6 113.8 L105.4 117.1 L109.2 120.2 L113 123.2 L116.8 125.9 L120.6 128.6 L124.4 131.1 L128.2 133.5 L132 135.8 L135.8 138 L139.6 140.1 L143.4 142.1 L147.2 144.1 L151 146 L154.8 147.8 L158.6 149.5 L162.4 151.2 L166.2 152.9 L170 154.5 L173.8 156 L177.6 157.5 L181.4 159 L185.2 160.4 L189 161.8 L192.8 163.1 L196.6 164.4 L200.4 165.7 L204.2 167 L208 168.2 L211.8 169.4 L215.6 170.6 L219.4 171.7 L223.2 172.8 L227 173.9 L230.8 175 L234.6 176 L238.4 177 L242.2 178 L246 179 L249.8 180 L253.6 181 L257.4 181.9 L261.2 182.8 L265 183.7 L268.8 184.6 L272.6 185.5 L276.4 186.3 L280.2 187.2 L284 188"/>
  <text class="fig-text" x="66" y="40">y = 1</text>
  <text class="fig-note" x="262" y="40" text-anchor="end">y = 0</text>
  <circle class="bce-ring" cx="260" cy="182.5" r="4"/>
  <text class="fig-text" x="260" y="172.5" text-anchor="middle">0.105</text>
  <circle class="bce-ring" cx="92" cy="176.4" r="4"/>
  <text class="fig-text" x="92" y="166.4" text-anchor="middle">0.223</text>
  <circle class="bce-ring" cx="68" cy="68.3" r="4"/>
  <text class="fig-text" x="77" y="72.3" text-anchor="start">2.303</text>
</svg>
```
