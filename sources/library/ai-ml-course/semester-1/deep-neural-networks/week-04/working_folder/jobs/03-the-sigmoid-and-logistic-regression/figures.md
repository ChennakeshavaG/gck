## Figures

```html figure=squeeze
<svg viewBox="0 0 300 298" role="img" aria-label="A chain of five boxes from top to bottom, joined by arrows. Features x go into a weighted sum, which gives z, the logit, any real number. These first two boxes are what linear regression already does. The sigmoid, highlighted as the one new step, turns z into y-hat, a number between 0 and 1 read as the chance of class 1. A threshold at 0.5 turns y-hat into the class label, 0 or 1.">
  <style>.squeeze-grp { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; } .squeeze-new { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="squeeze-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="squeeze-grp" x="8.5" y="8.5" width="283" height="88" rx="6"/>
  <text class="fig-note" x="150" y="26">linear regression</text>
  <rect class="fig-box" id="squeeze-x" x="20.5" y="20.5" width="112" height="26" rx="4"/>
  <text class="fig-note" x="76.5" y="38" text-anchor="middle">features x</text>
  <rect class="fig-box" id="squeeze-sum" x="20.5" y="64.5" width="112" height="26" rx="4"/>
  <text class="fig-note" x="76.5" y="82" text-anchor="middle">weighted sum</text>
  <rect class="squeeze-new" id="squeeze-sig" x="20.5" y="140.5" width="112" height="26" rx="4"/>
  <text class="fig-text" x="76.5" y="158" text-anchor="middle">sigmoid</text>
  <rect class="fig-box" id="squeeze-thr" x="20.5" y="208.5" width="112" height="26" rx="4"/>
  <text class="fig-note" x="76.5" y="226" text-anchor="middle">threshold</text>
  <rect class="fig-box" id="squeeze-lab" x="20.5" y="262.5" width="112" height="26" rx="4"/>
  <text class="fig-note" x="76.5" y="280" text-anchor="middle">class label</text>
  <path class="fig-line" d="M76.5 46.5 V64.5" marker-end="url(#squeeze-arrow)" data-to="squeeze-sum"/>
  <path class="fig-line" d="M76.5 90.5 V140.5" marker-end="url(#squeeze-arrow)" data-to="squeeze-sig"/>
  <path class="fig-line" d="M76.5 166.5 V208.5" marker-end="url(#squeeze-arrow)" data-to="squeeze-thr"/>
  <path class="fig-line" d="M76.5 234.5 V262.5" marker-end="url(#squeeze-arrow)" data-to="squeeze-lab"/>
  <text class="fig-text" x="148" y="82">z = w<tspan dy="-5">T</tspan><tspan dy="5"></tspan>x + w<tspan dy="3">0</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="88" y="114">z, the logit:</text>
  <text class="fig-note" x="88" y="128">any number</text>
  <text class="fig-text" x="148" y="158">ŷ = 1 / (1 + e<tspan dy="-5">-z</tspan><tspan dy="5"></tspan>)</text>
  <text class="fig-note" x="88" y="186">ŷ: chance of class 1,</text>
  <text class="fig-note" x="88" y="200">between 0 and 1</text>
  <text class="fig-note" x="148" y="226">1 if ŷ is 0.5 or more</text>
  <text class="fig-note" x="148" y="280">0 or 1</text>
</svg>
```

```html figure=shape
<svg viewBox="0 0 300 160" role="img" aria-label="Two panels side by side on the same vertical scale, z from -6 to 6. Left: the sigmoid, an S-shaped curve rising from near 0 to near 1, passing 0.5 at z = 0, with a dashed guide at 1. Right: its slope, a bell-shaped curve, highest at z = 0 where it is 0.25, and near 0 at both ends.">
  <style>.shape-ax { fill: none; stroke: var(--muted); stroke-width: 1; } .shape-guide { fill: none; stroke: var(--muted); stroke-width: 1; stroke-dasharray: 3 3; } .shape-hi { fill: none; stroke: var(--accent); stroke-width: 2.5; } .shape-pt { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; }</style>
  <rect class="fig-box" x="8.5" y="28.5" width="136" height="112" rx="4"/>
  <text class="fig-text" x="76" y="18" text-anchor="middle">sigmoid</text>
  <path class="shape-ax" d="M16 128.5 H136 M76.5 36 V132"/>
  <path class="shape-guide" d="M16 40.5 H136"/>
  <text class="fig-note" x="20" y="52">1</text>
  <path class="shape-hi" d="M16 127.8 L19 127.7 L22 127.6 L25 127.5 L28 127.3 L31 127 L34 126.7 L37 126.3 L40 125.7 L43 124.9 L46 123.8 L49 122.5 L52 120.7 L55 118.4 L58 115.5 L61 111.9 L64 107.6 L67 102.6 L70 96.8 L73 90.6 L76 84 L79 77.4 L82 71.2 L85 65.4 L88 60.4 L91 56.1 L94 52.5 L97 49.6 L100 47.3 L103 45.5 L106 44.2 L109 43.1 L112 42.3 L115 41.7 L118 41.3 L121 41 L124 40.7 L127 40.5 L130 40.4 L133 40.3 L136 40.2"/>
  <circle class="shape-pt" cx="76.5" cy="84" r="3.5"/>
  <text class="fig-note" x="84" y="100">0.5</text>
  <text class="fig-note" x="134" y="122" text-anchor="end">z</text>
  <rect class="fig-box" x="156.5" y="28.5" width="136" height="112" rx="4"/>
  <text class="fig-text" x="224" y="18" text-anchor="middle">its slope</text>
  <path class="shape-ax" d="M164 128.5 H284 M224.5 36 V132"/>
  <path class="shape-guide" d="M164 40.5 H284"/>
  <text class="fig-note" x="168" y="52">1</text>
  <path class="shape-hi" d="M164 127.8 L167 127.7 L170 127.6 L173 127.5 L176 127.3 L179 127 L182 126.7 L185 126.3 L188 125.7 L191 125 L194 124 L197 122.8 L200 121.3 L203 119.4 L206 117.3 L209 114.9 L212 112.3 L215 109.9 L218 107.9 L221 106.5 L224 106 L227 106.5 L230 107.9 L233 109.9 L236 112.3 L239 114.9 L242 117.3 L245 119.4 L248 121.3 L251 122.8 L254 124 L257 125 L260 125.7 L263 126.3 L266 126.7 L269 127 L272 127.3 L275 127.5 L278 127.6 L281 127.7 L284 127.8"/>
  <circle class="shape-pt" cx="224.5" cy="106" r="3.5"/>
  <text class="fig-note" x="232" y="96">0.25</text>
  <text class="fig-note" x="282" y="122" text-anchor="end">z</text>
</svg>
```

```html figure=steep
<svg viewBox="0 0 300 242" role="img" aria-label="Six small plots of the curve sigmoid(w x + b) for x from -6 to 6, each with a dashed line at 0.5 and a ring where the curve crosses it. Top row, b = 0: w = 0.5 gives a gentle S, w = 1 a steeper one, w = 3 almost a step; all cross 0.5 at x = 0. Bottom row, w = 1: b = -2 moves the S right so it crosses at x = 2; b = 0 crosses at 0; b = 2 moves it left to cross at x = -2.">
  <style>.steep-ax { fill: none; stroke: var(--muted); stroke-width: 1; } .steep-guide { fill: none; stroke: var(--muted); stroke-width: 1; stroke-dasharray: 3 3; } .steep-hi { fill: none; stroke: var(--accent); stroke-width: 2; } .steep-pt { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="14">w changes, b = 0</text>
  <text class="fig-text" x="8" y="134">b changes, w = 1</text>
  <rect class="fig-box" x="8.5" y="36.5" width="88" height="64" rx="4"/>
  <text class="fig-note" x="52" y="30" text-anchor="middle">w = 0.5</text>
  <path class="steep-ax" d="M52.5 40 V96"/>
  <path class="steep-guide" d="M12 68.5 H92"/>
  <path class="steep-hi" d="M12 93.3 L13.7 93 L15.3 92.6 L17 92.2 L18.7 91.8 L20.3 91.2 L22 90.7 L23.7 90 L25.3 89.3 L27 88.6 L28.7 87.7 L30.3 86.8 L32 85.8 L33.7 84.7 L35.3 83.5 L37 82.3 L38.7 80.9 L40.3 79.5 L42 78 L43.7 76.5 L45.3 74.9 L47 73.2 L48.7 71.5 L50.3 69.7 L52 68 L53.7 66.3 L55.3 64.5 L57 62.8 L58.7 61.1 L60.3 59.5 L62 58 L63.7 56.5 L65.3 55.1 L67 53.7 L68.7 52.5 L70.3 51.3 L72 50.2 L73.7 49.2 L75.3 48.3 L77 47.4 L78.7 46.7 L80.3 46 L82 45.3 L83.7 44.8 L85.3 44.2 L87 43.8 L88.7 43.4 L90.3 43 L92 42.7"/>
  <circle class="steep-pt" cx="52" cy="68.5" r="3"/>
  <rect class="fig-box" x="104.5" y="36.5" width="88" height="64" rx="4"/>
  <text class="fig-note" x="148" y="30" text-anchor="middle">w = 1</text>
  <path class="steep-ax" d="M148.5 40 V96"/>
  <path class="steep-guide" d="M108 68.5 H188"/>
  <path class="steep-hi" d="M108 95.9 L109.7 95.8 L111.3 95.8 L113 95.7 L114.7 95.6 L116.3 95.5 L118 95.4 L119.7 95.2 L121.3 95 L123 94.7 L124.7 94.4 L126.3 93.9 L128 93.3 L129.7 92.6 L131.3 91.8 L133 90.7 L134.7 89.3 L136.3 87.7 L138 85.8 L139.7 83.5 L141.3 80.9 L143 78 L144.7 74.9 L146.3 71.5 L148 68 L149.7 64.5 L151.3 61.1 L153 58 L154.7 55.1 L156.3 52.5 L158 50.2 L159.7 48.3 L161.3 46.7 L163 45.3 L164.7 44.2 L166.3 43.4 L168 42.7 L169.7 42.1 L171.3 41.6 L173 41.3 L174.7 41 L176.3 40.8 L178 40.6 L179.7 40.5 L181.3 40.4 L183 40.3 L184.7 40.2 L186.3 40.2 L188 40.1"/>
  <circle class="steep-pt" cx="148" cy="68.5" r="3"/>
  <rect class="fig-box" x="200.5" y="36.5" width="88" height="64" rx="4"/>
  <text class="fig-note" x="244" y="30" text-anchor="middle">w = 3</text>
  <path class="steep-ax" d="M244.5 40 V96"/>
  <path class="steep-guide" d="M204 68.5 H284"/>
  <path class="steep-hi" d="M204 96 L205.7 96 L207.3 96 L209 96 L210.7 96 L212.3 96 L214 96 L215.7 96 L217.3 96 L219 96 L220.7 96 L222.3 96 L224 96 L225.7 96 L227.3 96 L229 95.9 L230.7 95.9 L232.3 95.7 L234 95.4 L235.7 94.7 L237.3 93.3 L239 90.7 L240.7 85.8 L242.3 78 L244 68 L245.7 58 L247.3 50.2 L249 45.3 L250.7 42.7 L252.3 41.3 L254 40.6 L255.7 40.3 L257.3 40.1 L259 40.1 L260.7 40 L262.3 40 L264 40 L265.7 40 L267.3 40 L269 40 L270.7 40 L272.3 40 L274 40 L275.7 40 L277.3 40 L279 40 L280.7 40 L282.3 40 L284 40"/>
  <circle class="steep-pt" cx="244" cy="68.5" r="3"/>
  <rect class="fig-box" x="8.5" y="156.5" width="88" height="64" rx="4"/>
  <text class="fig-note" x="52" y="150" text-anchor="middle">b = -2</text>
  <path class="steep-ax" d="M52.5 160 V216"/>
  <path class="steep-guide" d="M12 188.5 H92"/>
  <path class="steep-hi" d="M12 216 L13.7 216 L15.3 216 L17 216 L18.7 215.9 L20.3 215.9 L22 215.9 L23.7 215.9 L25.3 215.9 L27 215.8 L28.7 215.8 L30.3 215.7 L32 215.6 L33.7 215.5 L35.3 215.4 L37 215.2 L38.7 215 L40.3 214.7 L42 214.4 L43.7 213.9 L45.3 213.3 L47 212.6 L48.7 211.8 L50.3 210.7 L52 209.3 L53.7 207.7 L55.3 205.8 L57 203.5 L58.7 200.9 L60.3 198 L62 194.9 L63.7 191.5 L65.3 188 L67 184.5 L68.7 181.1 L70.3 178 L72 175.1 L73.7 172.5 L75.3 170.2 L77 168.3 L78.7 166.7 L80.3 165.3 L82 164.2 L83.7 163.4 L85.3 162.7 L87 162.1 L88.7 161.6 L90.3 161.3 L92 161"/>
  <circle class="steep-pt" cx="65.3" cy="188.5" r="3"/>
  <text class="fig-note" x="65.3" y="234" text-anchor="middle">x = 2</text>
  <rect class="fig-box" x="104.5" y="156.5" width="88" height="64" rx="4"/>
  <text class="fig-note" x="148" y="150" text-anchor="middle">b = 0</text>
  <path class="steep-ax" d="M148.5 160 V216"/>
  <path class="steep-guide" d="M108 188.5 H188"/>
  <path class="steep-hi" d="M108 215.9 L109.7 215.8 L111.3 215.8 L113 215.7 L114.7 215.6 L116.3 215.5 L118 215.4 L119.7 215.2 L121.3 215 L123 214.7 L124.7 214.4 L126.3 213.9 L128 213.3 L129.7 212.6 L131.3 211.8 L133 210.7 L134.7 209.3 L136.3 207.7 L138 205.8 L139.7 203.5 L141.3 200.9 L143 198 L144.7 194.9 L146.3 191.5 L148 188 L149.7 184.5 L151.3 181.1 L153 178 L154.7 175.1 L156.3 172.5 L158 170.2 L159.7 168.3 L161.3 166.7 L163 165.3 L164.7 164.2 L166.3 163.4 L168 162.7 L169.7 162.1 L171.3 161.6 L173 161.3 L174.7 161 L176.3 160.8 L178 160.6 L179.7 160.5 L181.3 160.4 L183 160.3 L184.7 160.2 L186.3 160.2 L188 160.1"/>
  <circle class="steep-pt" cx="148" cy="188.5" r="3"/>
  <text class="fig-note" x="148" y="234" text-anchor="middle">x = 0</text>
  <rect class="fig-box" x="200.5" y="156.5" width="88" height="64" rx="4"/>
  <text class="fig-note" x="244" y="150" text-anchor="middle">b = 2</text>
  <path class="steep-ax" d="M244.5 160 V216"/>
  <path class="steep-guide" d="M204 188.5 H284"/>
  <path class="steep-hi" d="M204 215 L205.7 214.7 L207.3 214.4 L209 213.9 L210.7 213.3 L212.3 212.6 L214 211.8 L215.7 210.7 L217.3 209.3 L219 207.7 L220.7 205.8 L222.3 203.5 L224 200.9 L225.7 198 L227.3 194.9 L229 191.5 L230.7 188 L232.3 184.5 L234 181.1 L235.7 178 L237.3 175.1 L239 172.5 L240.7 170.2 L242.3 168.3 L244 166.7 L245.7 165.3 L247.3 164.2 L249 163.4 L250.7 162.7 L252.3 162.1 L254 161.6 L255.7 161.3 L257.3 161 L259 160.8 L260.7 160.6 L262.3 160.5 L264 160.4 L265.7 160.3 L267.3 160.2 L269 160.2 L270.7 160.1 L272.3 160.1 L274 160.1 L275.7 160.1 L277.3 160.1 L279 160 L280.7 160 L282.3 160 L284 160"/>
  <circle class="steep-pt" cx="230.7" cy="188.5" r="3"/>
  <text class="fig-note" x="230.7" y="234" text-anchor="middle">x = -2</text>
</svg>
```

```html figure=flip
<svg viewBox="0 0 300 152" role="img" aria-label="Two curves on the same axes, z from -6 to 6. The sigmoid, 1 over 1 plus e to the minus z, highlighted and solid, rises from near 0 to near 1. The other, 1 over 1 plus e to the z, dashed, falls from near 1 to near 0. Both pass 0.5 at z = 0 and both stay between 0 and 1.">
  <style>.flip-ax { fill: none; stroke: var(--muted); stroke-width: 1; } .flip-guide { fill: none; stroke: var(--muted); stroke-width: 1; stroke-dasharray: 3 3; } .flip-up { fill: none; stroke: var(--accent); stroke-width: 2.5; } .flip-down { fill: none; stroke: var(--muted); stroke-width: 2; stroke-dasharray: 6 4; }</style>
  <path class="flip-ax" d="M40 128.5 H280 M160.5 22 V132"/>
  <path class="flip-guide" d="M40 28.5 H280 M40 78.5 H280"/>
  <text class="fig-note" x="34" y="32" text-anchor="end">1</text>
  <text class="fig-note" x="34" y="82" text-anchor="end">0.5</text>
  <text class="fig-note" x="34" y="132" text-anchor="end">0</text>
  <path class="flip-down" d="M40 28.2 L46 28.3 L52 28.4 L58 28.6 L64 28.8 L70 29.1 L76 29.5 L82 30 L88 30.7 L94 31.6 L100 32.7 L106 34.3 L112 36.3 L118 38.9 L124 42.2 L130 46.2 L136 51.1 L142 56.9 L148 63.4 L154 70.6 L160 78 L166 85.4 L172 92.6 L178 99.1 L184 104.9 L190 109.8 L196 113.8 L202 117.1 L208 119.7 L214 121.7 L220 123.3 L226 124.4 L232 125.3 L238 126 L244 126.5 L250 126.9 L256 127.2 L262 127.4 L268 127.6 L274 127.7 L280 127.8"/>
  <path class="flip-up" d="M40 127.8 L46 127.7 L52 127.6 L58 127.4 L64 127.2 L70 126.9 L76 126.5 L82 126 L88 125.3 L94 124.4 L100 123.3 L106 121.7 L112 119.7 L118 117.1 L124 113.8 L130 109.8 L136 104.9 L142 99.1 L148 92.6 L154 85.4 L160 78 L166 70.6 L172 63.4 L178 56.9 L184 51.1 L190 46.2 L196 42.2 L202 38.9 L208 36.3 L214 34.3 L220 32.7 L226 31.6 L232 30.7 L238 30 L244 29.5 L250 29.1 L256 28.8 L262 28.6 L268 28.4 L274 28.3 L280 28.2"/>
  <text class="fig-text" x="278" y="58" text-anchor="end">1 / (1 + e<tspan dy="-5">-z</tspan><tspan dy="5"></tspan>)</text>
  <text class="fig-note" x="44" y="58">1 / (1 + e<tspan dy="-5">z</tspan><tspan dy="5"></tspan>)</text>
  <text class="fig-note" x="160" y="146" text-anchor="middle">z</text>
</svg>
```

```html figure=labels
<svg viewBox="0 0 300 160" role="img" aria-label="A table of five examples. Row z: 0.4, -0.4, 0.4, -1.4, 0.6. Row y-hat, the sigmoid of z: 0.599, 0.401, 0.599, 0.198, 0.646. Row predicted label: 1, 0, 1, 0, 1. Row true label: 1, 0, 1, 1, 0. Row right: yes, yes, yes, no, no. Columns 4 and 5, the two wrong predictions, are outlined.">
  <style>.labels-wrong { fill: none; stroke: var(--accent); stroke-width: 1.5; } .labels-rule { fill: none; stroke: var(--line); stroke-width: 1; } .labels-no { fill: var(--accent); }</style>
  <rect class="labels-wrong" x="206.5" y="8.5" width="40" height="142" rx="4"/>
  <rect class="labels-wrong" x="250.5" y="8.5" width="40" height="142" rx="4"/>
  <path class="labels-rule" d="M8 32.5 H292 M8 120.5 H292"/>
  <text class="fig-note" x="8" y="26">example</text>
  <text class="fig-note" x="94" y="26" text-anchor="middle">1</text>
  <text class="fig-note" x="138" y="26" text-anchor="middle">2</text>
  <text class="fig-note" x="182" y="26" text-anchor="middle">3</text>
  <text class="fig-note" x="226" y="26" text-anchor="middle">4</text>
  <text class="fig-note" x="270" y="26" text-anchor="middle">5</text>
  <text class="fig-note" x="8" y="48">z</text>
  <text class="fig-note" x="94" y="48" text-anchor="middle">0.4</text>
  <text class="fig-note" x="138" y="48" text-anchor="middle">-0.4</text>
  <text class="fig-note" x="182" y="48" text-anchor="middle">0.4</text>
  <text class="fig-note" x="226" y="48" text-anchor="middle">-1.4</text>
  <text class="fig-note" x="270" y="48" text-anchor="middle">0.6</text>
  <text class="fig-note" x="8" y="70">ŷ</text>
  <text class="fig-note" x="94" y="70" text-anchor="middle">0.599</text>
  <text class="fig-note" x="138" y="70" text-anchor="middle">0.401</text>
  <text class="fig-note" x="182" y="70" text-anchor="middle">0.599</text>
  <text class="fig-note" x="226" y="70" text-anchor="middle">0.198</text>
  <text class="fig-note" x="270" y="70" text-anchor="middle">0.646</text>
  <text class="fig-note" x="8" y="92">predicted</text>
  <text class="fig-text" x="94" y="92" text-anchor="middle">1</text>
  <text class="fig-text" x="138" y="92" text-anchor="middle">0</text>
  <text class="fig-text" x="182" y="92" text-anchor="middle">1</text>
  <text class="fig-text" x="226" y="92" text-anchor="middle">0</text>
  <text class="fig-text" x="270" y="92" text-anchor="middle">1</text>
  <text class="fig-note" x="8" y="114">true y</text>
  <text class="fig-text" x="94" y="114" text-anchor="middle">1</text>
  <text class="fig-text" x="138" y="114" text-anchor="middle">0</text>
  <text class="fig-text" x="182" y="114" text-anchor="middle">1</text>
  <text class="fig-text" x="226" y="114" text-anchor="middle">1</text>
  <text class="fig-text" x="270" y="114" text-anchor="middle">0</text>
  <text class="fig-note" x="8" y="140">right?</text>
  <text class="fig-note" x="94" y="140" text-anchor="middle">yes</text>
  <text class="fig-note" x="138" y="140" text-anchor="middle">yes</text>
  <text class="fig-note" x="182" y="140" text-anchor="middle">yes</text>
  <text class="fig-text labels-no" x="226" y="140" text-anchor="middle">no</text>
  <text class="fig-text labels-no" x="270" y="140" text-anchor="middle">no</text>
</svg>
```

```html figure=neuron
<svg viewBox="0 0 300 264" role="img" aria-label="Logistic regression drawn as one neuron, left to right. Input nodes 1, x1, x2, dots, xd, each joined by a connection carrying its weight w0 to wd to a node that adds the weighted inputs. Its output z, the pre-activation, goes to a second node, the sigmoid, highlighted. Its output y-hat, the post-activation, is the chance of class 1. An arrow under the drawing points forward.">
  <style>.neuron-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .neuron-n { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .neuron-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .neuron-sig { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-linejoin: round; } .neuron-dot { fill: var(--muted); }</style>
  <defs><marker id="neuron-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="neuron-wire" d="M54.3 35.9 L134.1 96.9 M56.3 76.3 L131.1 102.4 M57.0 115.1 L130.0 110.3 M54.3 182.1 L134.1 121.1 M170 109 L204 109 M244 109 L264 109"/>
  <circle class="neuron-node" cx="44" cy="28" r="13"/>
  <text class="fig-note" x="44" y="32" text-anchor="middle">1</text>
  <circle class="neuron-node" cx="44" cy="72" r="13"/>
  <text class="fig-note" x="42" y="76" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="neuron-node" cx="44" cy="116" r="13"/>
  <text class="fig-note" x="42" y="120" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="neuron-node" cx="44" cy="190" r="13"/>
  <text class="fig-note" x="42" y="194" text-anchor="middle">x<tspan dy="3">d</tspan><tspan dy="-3"></tspan></text>
  <circle class="neuron-dot" cx="44" cy="146" r="1.5"/>
  <circle class="neuron-dot" cx="44" cy="153" r="1.5"/>
  <circle class="neuron-dot" cx="44" cy="160" r="1.5"/>
  <circle class="neuron-node" cx="150" cy="109" r="20"/>
  <path class="neuron-sig" d="M156 102 H145 L151 109 L145 116 H156"/>
  <circle class="neuron-n" cx="224" cy="109" r="20"/>
  <path class="neuron-sig" d="M212 116.9 L213.2 116.8 L214.4 116.7 L215.6 116.5 L216.8 116.2 L218 115.8 L219.2 115.1 L220.4 114.1 L221.6 112.7 L222.8 111 L224 109 L225.2 107 L226.4 105.3 L227.6 103.9 L228.8 102.9 L230 102.2 L231.2 101.8 L232.4 101.5 L233.6 101.3 L234.8 101.2 L236 101.1"/>
  <text class="fig-text" x="80" y="46" text-anchor="middle">w<tspan dy="3">0</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="80" y="77" text-anchor="middle">w<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="80" y="129" text-anchor="middle">w<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="80" y="182" text-anchor="middle">w<tspan dy="3">d</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="187" y="101" text-anchor="middle">z</text>
  <text class="fig-text" x="270" y="113">ŷ</text>
  <text class="fig-note" x="150" y="78" text-anchor="middle">sum</text>
  <text class="fig-note" x="224" y="78" text-anchor="middle">sigmoid</text>
  <text class="fig-note" x="187" y="148" text-anchor="middle">z: pre-activation</text>
  <text class="fig-note" x="292" y="170" text-anchor="end">ŷ: post-activation</text>
  <path class="fig-line" d="M44 228 H270" marker-end="url(#neuron-arrow)"/>
  <text class="fig-note" x="157" y="250" text-anchor="middle">forward</text>
</svg>
```

```html figure=plane
<svg viewBox="0 0 300 262" role="img" aria-label="Two features, x1 across and x2 up, each from 0 to 10, for a neuron with z = 2 + x1 - x2. The decision boundary, highlighted, is the straight line where z = 0 and y-hat = 0.5. Two dashed lines parallel to it mark z = 2, where y-hat is 0.88, and z = -2, where y-hat is 0.12. Below and right of the boundary the neuron predicts class 1; above and left, class 0.">
  <style>.plane-ax { fill: none; stroke: var(--muted); stroke-width: 1; } .plane-b { fill: none; stroke: var(--accent); stroke-width: 2.5; } .plane-p { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 6 4; }</style>
  <path class="plane-ax" d="M40.5 12 V232.5 H260"/>
  <path class="plane-p" d="M40 144 L172 12"/>
  <text class="fig-note" x="66" y="110" text-anchor="middle" transform="rotate(-45 66 110)">ŷ = 0.12</text>
  <path class="plane-b" d="M40 188 L216 12"/>
  <text class="fig-text" x="136" y="84" text-anchor="middle" transform="rotate(-45 136 84)">z = 0, ŷ = 0.5</text>
  <path class="plane-p" d="M40 232 L260 12"/>
  <text class="fig-note" x="206" y="58" text-anchor="middle" transform="rotate(-45 206 58)">ŷ = 0.88</text>
  <text class="fig-text" x="58" y="40">class 0</text>
  <text class="fig-text" x="250" y="214" text-anchor="end">class 1</text>
  <text class="fig-note" x="258" y="250" text-anchor="end">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="30" y="20" text-anchor="end">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
</svg>
```
