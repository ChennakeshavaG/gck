## Figures

```html figure=rules
<svg viewBox="0 0 300 204" role="img" aria-label="Two boxes, one above the other. Perceptron, after one example: w plus-equals eta times e times x, and b plus-equals eta times e. Gradient descent, after all N examples: w plus-equals eta over N times the sum of e times x, and b plus-equals eta over N times the sum of e. The division by N and the sum are underlined. Below: e is target minus prediction.">
  <style>.rules-mark { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="fig-box" x="8.5" y="8.5" width="283" height="68" rx="4"/>
  <text class="fig-text" x="20" y="28">perceptron</text>
  <text class="fig-note" x="280" y="28" text-anchor="end">one example</text>
  <text class="fig-text" x="20" y="50">w += eta * e * x</text>
  <text class="fig-note" x="20" y="68">b += eta * e</text>
  <rect class="fig-box" x="8.5" y="88.5" width="283" height="88" rx="4"/>
  <text class="fig-text" x="20" y="108">gradient descent</text>
  <text class="fig-note" x="280" y="108" text-anchor="end">all N examples</text>
  <text class="fig-text" x="20" y="130">w += eta/N * sum(e * x)</text>
  <path class="rules-mark" d="M72.8 135 H132.2 M165.2 135 H171.8"/>
  <text class="fig-note" x="20" y="150">b += eta/N * sum(e)</text>
  <path class="rules-mark" d="M72.8 155 H132.2 M138.8 155 H145.4"/>
  <text class="fig-note" x="20" y="170">adds over all rows, then moves</text>
  <text class="fig-note" x="8" y="196">e is target minus prediction</text>
</svg>
```

```html figure=outputs
<svg viewBox="0 0 300 150" role="img" aria-label="Two small graphs side by side. Left, step, for the perceptron: the output is 0 for z below 0 and jumps to 1 at z equal to 0; both flat parts have slope 0, so the output is only 0 or 1. Right, identity, for the linear neuron: the output equals z, a straight line of slope 1, so the output can be any number.">
  <style>.outputs-fn { fill: none; stroke: var(--accent); stroke-width: 2; }</style>
  <text class="fig-text" x="76" y="16" text-anchor="middle">step</text>
  <path class="fig-line" d="M16 100 H136 M76 28 V112"/>
  <path class="outputs-fn" d="M16 100 H76 M76 50 H136"/>
  <text class="fig-note" x="70" y="47" text-anchor="end">1</text>
  <text class="fig-note" x="46" y="92" text-anchor="middle">slope 0</text>
  <text class="fig-note" x="106" y="42" text-anchor="middle">slope 0</text>
  <text class="fig-note" x="136" y="114" text-anchor="end">z</text>
  <text class="fig-note" x="76" y="136" text-anchor="middle">ŷ is 0 or 1</text>
  <text class="fig-text" x="224" y="16" text-anchor="middle">identity</text>
  <path class="fig-line" d="M164 70 H284 M224 28 V112"/>
  <path class="outputs-fn" d="M184 110 L264 30"/>
  <text class="fig-note" x="238" y="96">slope 1</text>
  <text class="fig-note" x="284" y="84" text-anchor="end">z</text>
  <text class="fig-note" x="224" y="136" text-anchor="middle">ŷ = z, any number</text>
</svg>
```

```html figure=pipeline
<svg viewBox="0 0 300 272" role="img" aria-label="Seven boxes from top to bottom, joined by arrows: load, 392 cars; pick columns, horsepower and MPG; split, 313 train and 79 test; scale, fitted on the training rows; train, highlighted, 200 epochs at eta 0.05; test, MSE 22.15; plot, the loss curve and the line.">
  <defs><marker id="pipeline-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="pipeline-load" x="8.5" y="8.5" width="112" height="26" rx="4"/>
  <text class="fig-note" x="64.5" y="25.5" text-anchor="middle">load</text>
  <text class="fig-note" x="132" y="25.5">392 cars</text>
  <rect class="fig-box" id="pipeline-pick" x="8.5" y="46.5" width="112" height="26" rx="4"/>
  <text class="fig-note" x="64.5" y="63.5" text-anchor="middle">pick columns</text>
  <text class="fig-note" x="132" y="63.5">horsepower, MPG</text>
  <rect class="fig-box" id="pipeline-split" x="8.5" y="84.5" width="112" height="26" rx="4"/>
  <text class="fig-note" x="64.5" y="101.5" text-anchor="middle">split</text>
  <text class="fig-note" x="132" y="101.5">313 train, 79 test</text>
  <rect class="fig-box" id="pipeline-scale" x="8.5" y="122.5" width="112" height="26" rx="4"/>
  <text class="fig-note" x="64.5" y="139.5" text-anchor="middle">scale</text>
  <text class="fig-note" x="132" y="139.5">fit on training rows</text>
  <rect class="fig-box fig-focus" id="pipeline-train" x="8.5" y="160.5" width="112" height="26" rx="4"/>
  <text class="fig-text" x="64.5" y="177.5" text-anchor="middle">train</text>
  <text class="fig-note" x="132" y="177.5">200 epochs, eta 0.05</text>
  <rect class="fig-box" id="pipeline-test" x="8.5" y="198.5" width="112" height="26" rx="4"/>
  <text class="fig-note" x="64.5" y="215.5" text-anchor="middle">test</text>
  <text class="fig-note" x="132" y="215.5">MSE 22.15 on test</text>
  <rect class="fig-box" id="pipeline-plot" x="8.5" y="236.5" width="112" height="26" rx="4"/>
  <text class="fig-note" x="64.5" y="253.5" text-anchor="middle">plot</text>
  <text class="fig-note" x="132" y="253.5">loss curve, line</text>
  <path class="fig-line" d="M64.5 34.5 V46.5" marker-end="url(#pipeline-arrow)" data-to="pipeline-pick"/>
  <path class="fig-line" d="M64.5 72.5 V84.5" marker-end="url(#pipeline-arrow)" data-to="pipeline-split"/>
  <path class="fig-line" d="M64.5 110.5 V122.5" marker-end="url(#pipeline-arrow)" data-to="pipeline-scale"/>
  <path class="fig-line" d="M64.5 148.5 V160.5" marker-end="url(#pipeline-arrow)" data-to="pipeline-train"/>
  <path class="fig-line" d="M64.5 186.5 V198.5" marker-end="url(#pipeline-arrow)" data-to="pipeline-test"/>
  <path class="fig-line" d="M64.5 224.5 V236.5" marker-end="url(#pipeline-arrow)" data-to="pipeline-plot"/>
</svg>
```

```html figure=scaler
<svg viewBox="0 0 300 184" role="img" aria-label="Training rows, 313 cars, flow into a highlighted box, fit mean and standard deviation. From it, arrows go to scale training, which gives mean 0 and standard deviation 1, and to scale test. Test rows, 79 cars, flow only into scale test, which uses the training rows' mean and standard deviation; the test rows are not used to fit.">
  <defs><marker id="scaler-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="scaler-train" x="8.5" y="8.5" width="132" height="40" rx="4"/>
  <text class="fig-note" x="74.5" y="24" text-anchor="middle">training rows</text>
  <text class="fig-note" x="74.5" y="40" text-anchor="middle">313 cars</text>
  <rect class="fig-box" id="scaler-test" x="159.5" y="8.5" width="132" height="40" rx="4"/>
  <text class="fig-note" x="225.5" y="24" text-anchor="middle">test rows</text>
  <text class="fig-note" x="225.5" y="40" text-anchor="middle">79 cars</text>
  <rect class="fig-box fig-focus" id="scaler-fit" x="8.5" y="72.5" width="132" height="30" rx="4"/>
  <text class="fig-text" x="74.5" y="91.5" text-anchor="middle">fit mean and sd</text>
  <rect class="fig-box" id="scaler-d" x="8.5" y="128.5" width="132" height="30" rx="4"/>
  <text class="fig-note" x="74.5" y="147.5" text-anchor="middle">scale training</text>
  <rect class="fig-box" id="scaler-e" x="159.5" y="128.5" width="132" height="30" rx="4"/>
  <text class="fig-note" x="225.5" y="147.5" text-anchor="middle">scale test</text>
  <path class="fig-line" d="M74.5 48.5 V72.5" marker-end="url(#scaler-arrow)" data-to="scaler-fit"/>
  <path class="fig-line" d="M74.5 102.5 V128.5" marker-end="url(#scaler-arrow)" data-to="scaler-d"/>
  <path class="fig-line" d="M124 102.5 L190 128.5" marker-end="url(#scaler-arrow)" data-to="scaler-e"/>
  <path class="fig-line" d="M225.5 48.5 V128.5" marker-end="url(#scaler-arrow)" data-to="scaler-e"/>
  <text class="fig-note" x="232" y="84">not used</text>
  <text class="fig-note" x="232" y="98">to fit</text>
  <text class="fig-note" x="74.5" y="176" text-anchor="middle">mean 0, sd 1</text>
  <text class="fig-note" x="225.5" y="176" text-anchor="middle">train's mean, sd</text>
</svg>
```

```html figure=tape
<svg viewBox="0 0 300 276" role="img" aria-label="Four boxes from top to bottom: x, w, b; y-hat equals w times x plus b; e equals y minus y-hat; L equals the mean of e squared. Solid arrows go down, the forward pass. Dashed arrows go back up, each with its local slope: dL/de equals 2e over N; de/dy-hat equals minus 1; dy-hat/dw equals x and dy-hat/db equals 1. At the bottom, highlighted: tape.gradient multiplies them, giving dL/dw equals minus 2 over N times the sum of e times x.">
  <style>.tape-back { stroke-dasharray: 4 3; }</style>
  <defs><marker id="tape-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="tape-in" x="8.5" y="8.5" width="124" height="28" rx="4"/>
  <text class="fig-note" x="70.5" y="26.5" text-anchor="middle">x, w, b</text>
  <rect class="fig-box" id="tape-yhat" x="8.5" y="64.5" width="124" height="28" rx="4"/>
  <text class="fig-note" x="70.5" y="82.5" text-anchor="middle">ŷ = w·x + b</text>
  <rect class="fig-box" id="tape-e" x="8.5" y="120.5" width="124" height="28" rx="4"/>
  <text class="fig-note" x="70.5" y="138.5" text-anchor="middle">e = y - ŷ</text>
  <rect class="fig-box" id="tape-l" x="8.5" y="176.5" width="124" height="28" rx="4"/>
  <text class="fig-note" x="70.5" y="194.5" text-anchor="middle">L = mean(e²)</text>
  <path class="fig-line" d="M40 36.5 V64.5" marker-end="url(#tape-arrow)" data-to="tape-yhat"/>
  <path class="fig-line" d="M40 92.5 V120.5" marker-end="url(#tape-arrow)" data-to="tape-e"/>
  <path class="fig-line" d="M40 148.5 V176.5" marker-end="url(#tape-arrow)" data-to="tape-l"/>
  <path class="fig-line tape-back" d="M104 176.5 V148.5" marker-end="url(#tape-arrow)" data-to="tape-e"/>
  <path class="fig-line tape-back" d="M104 120.5 V92.5" marker-end="url(#tape-arrow)" data-to="tape-yhat"/>
  <path class="fig-line tape-back" d="M104 64.5 V36.5" marker-end="url(#tape-arrow)" data-to="tape-in"/>
  <text class="fig-note" x="144" y="54">dŷ/dw = x, dŷ/db = 1</text>
  <text class="fig-note" x="144" y="110">de/dŷ = -1</text>
  <text class="fig-note" x="144" y="166">dL/de = 2e/N</text>
  <text class="fig-note" x="8" y="230">tape.gradient multiplies them</text>
  <rect class="fig-box fig-focus" x="8.5" y="238.5" width="283" height="30" rx="4"/>
  <text class="fig-text" x="150" y="258" text-anchor="middle">dL/dw = -2/N · sum(e·x)</text>
</svg>
```

```html figure=epochs
<svg viewBox="0 0 300 128" role="img" aria-label="Two strips of 24 cells, each strip standing for the 313 training rows of one epoch. Batch descent: one diamond, one update, after the last cell. One at a time: a diamond under every cell, 313 updates per epoch.">
  <style>.epochs-cell { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .epochs-up { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="16">batch descent</text>
  <text class="fig-note" x="292" y="16" text-anchor="end">1 update per epoch</text>
  <g data-count="24">
    <rect class="epochs-cell" data-item x="14.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="25.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="36.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="47.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="58.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="69.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="80.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="91.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="102.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="113.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="124.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="135.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="146.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="157.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="168.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="179.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="190.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="201.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="212.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="223.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="234.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="245.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="256.5" y="24.5" width="11" height="14"/><rect class="epochs-cell" data-item x="267.5" y="24.5" width="11" height="14"/>
  </g>
  <path class="epochs-up" d="M273 45 L278 50 L273 55 L268 50 Z"/>
  <text class="fig-text" x="8" y="82">one at a time</text>
  <text class="fig-note" x="292" y="82" text-anchor="end">313 updates per epoch</text>
  <g data-count="24">
    <rect class="epochs-cell" data-item x="14.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="25.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="36.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="47.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="58.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="69.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="80.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="91.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="102.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="113.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="124.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="135.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="146.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="157.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="168.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="179.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="190.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="201.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="212.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="223.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="234.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="245.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="256.5" y="90.5" width="11" height="14"/><rect class="epochs-cell" data-item x="267.5" y="90.5" width="11" height="14"/>
  </g>
  <path class="epochs-up" d="M20 112 L24 116 L20 120 L16 116 Z M31 112 L35 116 L31 120 L27 116 Z M42 112 L46 116 L42 120 L38 116 Z M53 112 L57 116 L53 120 L49 116 Z M64 112 L68 116 L64 120 L60 116 Z M75 112 L79 116 L75 120 L71 116 Z M86 112 L90 116 L86 120 L82 116 Z M97 112 L101 116 L97 120 L93 116 Z M108 112 L112 116 L108 120 L104 116 Z M119 112 L123 116 L119 120 L115 116 Z M130 112 L134 116 L130 120 L126 116 Z M141 112 L145 116 L141 120 L137 116 Z M152 112 L156 116 L152 120 L148 116 Z M163 112 L167 116 L163 120 L159 116 Z M174 112 L178 116 L174 120 L170 116 Z M185 112 L189 116 L185 120 L181 116 Z M196 112 L200 116 L196 120 L192 116 Z M207 112 L211 116 L207 120 L203 116 Z M218 112 L222 116 L218 120 L214 116 Z M229 112 L233 116 L229 120 L225 116 Z M240 112 L244 116 L240 120 L236 116 Z M251 112 L255 116 L251 120 L247 116 Z M262 112 L266 116 L262 120 L258 116 Z M273 112 L277 116 L273 120 L269 116 Z"/>
</svg>
```

```html figure=loss
<svg viewBox="0 0 300 176" role="img" aria-label="Training MSE against epoch, 0 to 200. The curve starts at 1.020 at epoch 1, falls steeply to 0.399 by epoch 20, and from about epoch 40 lies on a dashed line at 0.388, the lowest a straight line can reach. Rings mark the printed values at epoch 1 and every 20th epoch.">
  <style>.loss-curve { fill: none; stroke: var(--accent); stroke-width: 2; } .loss-floor { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; } .loss-dot { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M44 140.5 H280 M44.5 140 V16"/>
  <text class="fig-note" x="38" y="31" text-anchor="end">1.0</text>
  <text class="fig-note" x="38" y="88" text-anchor="end">0.5</text>
  <text class="fig-note" x="103" y="154" text-anchor="middle">50</text>
  <text class="fig-note" x="162" y="154" text-anchor="middle">100</text>
  <text class="fig-note" x="221" y="154" text-anchor="middle">150</text>
  <text class="fig-note" x="280" y="154" text-anchor="middle">200</text>
  <text class="fig-note" x="290" y="170" text-anchor="end">epoch</text>
  <text class="fig-note" x="50" y="12">training MSE</text>
  <path class="loss-floor" d="M44 96.3 H280"/>
  <text class="fig-note" x="280" y="88" text-anchor="end">0.388: lowest for a line</text>
  <path class="loss-curve" d="M45.2 25.0 L46.4 38.5 L47.5 49.5 L48.7 58.4 L49.9 65.6 L51.1 71.4 L52.3 76.1 L53.4 80.0 L54.6 83.1 L55.8 85.6 L57.0 87.6 L58.2 89.3 L59.3 90.6 L60.5 91.7 L61.7 92.5 L62.9 93.3 L64.1 93.8 L65.2 94.3 L66.4 94.7 L67.6 95.0 L68.8 95.2 L70.0 95.4 L71.1 95.6 L72.3 95.7 L73.5 95.8 L74.7 95.9 L75.9 96.0 L77.0 96.0 L78.2 96.1 L79.4 96.1 L91.2 96.3 L280.0 96.3"/>
  <g data-count="11">
    <circle class="loss-dot" cx="45.2" cy="25.0" r="2.5" data-item/>
    <circle class="loss-dot" cx="67.6" cy="95.0" r="2.5" data-item/>
    <circle class="loss-dot" cx="91.2" cy="96.3" r="2.5" data-item/>
    <circle class="loss-dot" cx="114.8" cy="96.3" r="2.5" data-item/>
    <circle class="loss-dot" cx="138.4" cy="96.3" r="2.5" data-item/>
    <circle class="loss-dot" cx="162.0" cy="96.3" r="2.5" data-item/>
    <circle class="loss-dot" cx="185.6" cy="96.3" r="2.5" data-item/>
    <circle class="loss-dot" cx="209.2" cy="96.3" r="2.5" data-item/>
    <circle class="loss-dot" cx="232.8" cy="96.3" r="2.5" data-item/>
    <circle class="loss-dot" cx="256.4" cy="96.3" r="2.5" data-item/>
    <circle class="loss-dot" cx="280.0" cy="96.3" r="2.5" data-item/>
  </g>
  <text class="fig-text" x="54" y="29">1.020 at epoch 1</text>
  <text class="fig-note" x="72" y="116">0.399 at epoch 20</text>
</svg>
```

```html figure=fit
<svg viewBox="0 0 300 200" role="img" aria-label="Thirty-four made-up test cars, horsepower from 51 to 229 against MPG from 10 to 38, falling steeply at first and levelling off at about 14 MPG at high horsepower. The best straight line falls from about 32 MPG at 51 horsepower to about 8 at 229. At 229 horsepower the car does 14 MPG and the line predicts 8: 6 MPG too low.">
  <style>.fit-dot { fill: var(--fg); } .fit-line { fill: none; stroke: var(--accent); stroke-width: 2; } .fit-gap { fill: none; stroke: var(--fg); stroke-width: 1; }</style>
  <path class="fig-line" d="M44 168.5 H288 M44.5 168 V16"/>
  <text class="fig-note" x="38" y="138" text-anchor="end">10</text>
  <text class="fig-note" x="38" y="104" text-anchor="end">20</text>
  <text class="fig-note" x="38" y="71" text-anchor="end">30</text>
  <text class="fig-note" x="38" y="37" text-anchor="end">40</text>
  <text class="fig-note" x="8" y="12">MPG</text>
  <text class="fig-note" x="56" y="182" text-anchor="middle">50</text>
  <text class="fig-note" x="117" y="182" text-anchor="middle">100</text>
  <text class="fig-note" x="178" y="182" text-anchor="middle">150</text>
  <text class="fig-note" x="239" y="182" text-anchor="middle">200</text>
  <text class="fig-note" x="290" y="196" text-anchor="end">horsepower</text>
  <path class="fit-line" d="M51.3 57.4 L278.2 142.4"/>
  <path class="fig-line" d="M170 44 V100"/>
  <text class="fig-text" x="150" y="40">fitted line</text>
  <g data-count="34">
    <circle class="fit-dot" cx="57.4" cy="43.0" r="2.5" data-item/>
    <circle class="fit-dot" cx="58.6" cy="46.4" r="2.5" data-item/>
    <circle class="fit-dot" cx="62.3" cy="39.6" r="2.5" data-item/>
    <circle class="fit-dot" cx="64.7" cy="46.4" r="2.5" data-item/>
    <circle class="fit-dot" cx="69.6" cy="49.8" r="2.5" data-item/>
    <circle class="fit-dot" cx="79.4" cy="80.2" r="2.5" data-item/>
    <circle class="fit-dot" cx="81.8" cy="66.7" r="2.5" data-item/>
    <circle class="fit-dot" cx="81.8" cy="63.3" r="2.5" data-item/>
    <circle class="fit-dot" cx="83.0" cy="86.9" r="2.5" data-item/>
    <circle class="fit-dot" cx="86.7" cy="66.7" r="2.5" data-item/>
    <circle class="fit-dot" cx="87.9" cy="70.0" r="2.5" data-item/>
    <circle class="fit-dot" cx="95.2" cy="76.8" r="2.5" data-item/>
    <circle class="fit-dot" cx="95.2" cy="73.4" r="2.5" data-item/>
    <circle class="fit-dot" cx="101.3" cy="73.4" r="2.5" data-item/>
    <circle class="fit-dot" cx="103.8" cy="90.3" r="2.5" data-item/>
    <circle class="fit-dot" cx="106.2" cy="73.4" r="2.5" data-item/>
    <circle class="fit-dot" cx="113.5" cy="76.8" r="2.5" data-item/>
    <circle class="fit-dot" cx="117.2" cy="90.3" r="2.5" data-item/>
    <circle class="fit-dot" cx="119.6" cy="97.1" r="2.5" data-item/>
    <circle class="fit-dot" cx="122.1" cy="110.6" r="2.5" data-item/>
    <circle class="fit-dot" cx="123.3" cy="53.2" r="2.5" data-item/>
    <circle class="fit-dot" cx="125.7" cy="86.9" r="2.5" data-item/>
    <circle class="fit-dot" cx="127.0" cy="103.8" r="2.5" data-item/>
    <circle class="fit-dot" cx="148.9" cy="127.5" r="2.5" data-item/>
    <circle class="fit-dot" cx="156.2" cy="86.9" r="2.5" data-item/>
    <circle class="fit-dot" cx="163.6" cy="103.8" r="2.5" data-item/>
    <circle class="fit-dot" cx="175.8" cy="103.8" r="2.5" data-item/>
    <circle class="fit-dot" cx="183.1" cy="124.1" r="2.5" data-item/>
    <circle class="fit-dot" cx="185.5" cy="124.1" r="2.5" data-item/>
    <circle class="fit-dot" cx="188.0" cy="134.2" r="2.5" data-item/>
    <circle class="fit-dot" cx="222.1" cy="107.2" r="2.5" data-item/>
    <circle class="fit-dot" cx="238.0" cy="117.3" r="2.5" data-item/>
    <circle class="fit-dot" cx="272.1" cy="120.7" r="2.5" data-item/>
    <circle class="fit-dot" cx="274.6" cy="120.7" r="2.5" data-item/>
  </g>
  <path class="fit-gap" d="M274.6 123.2 V141 M271.6 141 H277.6"/>
  <text class="fig-text" x="288" y="160" text-anchor="end">6 MPG too low</text>
</svg>
```
