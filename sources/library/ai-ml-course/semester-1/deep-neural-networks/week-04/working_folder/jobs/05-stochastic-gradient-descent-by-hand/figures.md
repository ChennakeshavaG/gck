## Figures

```html figure=strip
<svg viewBox="0 0 300 184" role="img" aria-label="Three strips of 100 records, one per kind. Batch: the whole strip is highlighted, all 100 records, with one update mark at the end: 1 update a pass. Stochastic: one record is highlighted, and there are 100 update marks, one after every record: 100 updates a pass. Mini-batch with B = 25: four boxes of 25 records, the first highlighted, with an update mark after each box: 4 updates a pass.">
  <style>.strip-read { fill: var(--accent); fill-opacity: 0.08; stroke: var(--accent); stroke-width: 1.5; } .strip-one { fill: var(--accent); } .strip-tick { fill: none; stroke: var(--fg); }</style>
  <text class="fig-text" x="8" y="16">batch</text>
  <text class="fig-note" x="292" y="16" text-anchor="end">1 update a pass</text>
  <rect class="strip-read" x="8.5" y="24.5" width="284" height="16" rx="2"/>
  <text class="fig-text" x="150" y="36.5" text-anchor="middle">all 100 records</text>
  <path class="strip-tick" d="M292.5 44 V54"/>
  <text class="fig-text" x="8" y="78">stochastic (SGD)</text>
  <text class="fig-note" x="292" y="78" text-anchor="end">100 updates a pass</text>
  <rect class="fig-box" x="8.5" y="86.5" width="284" height="16" rx="2"/>
  <rect class="strip-one" x="110.7" y="86.5" width="2.8" height="16"/>
  <path class="strip-tick" d="M11.3 106 V116 M14.2 106 V116 M17.0 106 V116 M19.9 106 V116 M22.7 106 V116 M25.5 106 V116 M28.4 106 V116 M31.2 106 V116 M34.1 106 V116 M36.9 106 V116 M39.7 106 V116 M42.6 106 V116 M45.4 106 V116 M48.3 106 V116 M51.1 106 V116 M53.9 106 V116 M56.8 106 V116 M59.6 106 V116 M62.5 106 V116 M65.3 106 V116 M68.1 106 V116 M71.0 106 V116 M73.8 106 V116 M76.7 106 V116 M79.5 106 V116 M82.3 106 V116 M85.2 106 V116 M88.0 106 V116 M90.9 106 V116 M93.7 106 V116 M96.5 106 V116 M99.4 106 V116 M102.2 106 V116 M105.1 106 V116 M107.9 106 V116 M110.7 106 V116 M113.6 106 V116 M116.4 106 V116 M119.3 106 V116 M122.1 106 V116 M124.9 106 V116 M127.8 106 V116 M130.6 106 V116 M133.5 106 V116 M136.3 106 V116 M139.1 106 V116 M142.0 106 V116 M144.8 106 V116 M147.7 106 V116 M150.5 106 V116 M153.3 106 V116 M156.2 106 V116 M159.0 106 V116 M161.9 106 V116 M164.7 106 V116 M167.5 106 V116 M170.4 106 V116 M173.2 106 V116 M176.1 106 V116 M178.9 106 V116 M181.7 106 V116 M184.6 106 V116 M187.4 106 V116 M190.3 106 V116 M193.1 106 V116 M195.9 106 V116 M198.8 106 V116 M201.6 106 V116 M204.5 106 V116 M207.3 106 V116 M210.1 106 V116 M213.0 106 V116 M215.8 106 V116 M218.7 106 V116 M221.5 106 V116 M224.3 106 V116 M227.2 106 V116 M230.0 106 V116 M232.9 106 V116 M235.7 106 V116 M238.5 106 V116 M241.4 106 V116 M244.2 106 V116 M247.1 106 V116 M249.9 106 V116 M252.7 106 V116 M255.6 106 V116 M258.4 106 V116 M261.3 106 V116 M264.1 106 V116 M266.9 106 V116 M269.8 106 V116 M272.6 106 V116 M275.5 106 V116 M278.3 106 V116 M281.1 106 V116 M284.0 106 V116 M286.8 106 V116 M289.7 106 V116 M292.5 106 V116"/>
  <text class="fig-text" x="8" y="140">mini-batch, B = 25</text>
  <text class="fig-note" x="292" y="140" text-anchor="end">4 updates a pass</text>
  <rect class="strip-read" x="8.5" y="148.5" width="68" height="16" rx="2"/>
  <text class="fig-text" x="42.5" y="160.5" text-anchor="middle">25</text>
  <path class="strip-tick" d="M76.5 168 V178"/>
  <rect class="fig-box" x="80.5" y="148.5" width="68" height="16" rx="2"/>
  <text class="fig-note" x="114.5" y="160.5" text-anchor="middle">25</text>
  <path class="strip-tick" d="M148.5 168 V178"/>
  <rect class="fig-box" x="152.5" y="148.5" width="68" height="16" rx="2"/>
  <text class="fig-note" x="186.5" y="160.5" text-anchor="middle">25</text>
  <path class="strip-tick" d="M220.5 168 V178"/>
  <rect class="fig-box" x="224.5" y="148.5" width="68" height="16" rx="2"/>
  <text class="fig-note" x="258.5" y="160.5" text-anchor="middle">25</text>
  <path class="strip-tick" d="M292.5 168 V178"/>
</svg>
```

```html figure=paths
<svg viewBox="0 0 300 212" role="img" aria-label="Rings of equal cost around a minimum, marked with a cross. Three paths reach it. Batch comes in from the upper right along a smooth curve. SGD comes in from the upper left in a zigzag and keeps wobbling around the minimum. Mini-batch comes in from the lower left with a small wobble.">
  <style>.paths-ring { fill: none; stroke: var(--muted); stroke-opacity: 0.6; } .paths-batch { fill: none; stroke: var(--fg); stroke-width: 1.5; } .paths-sgd { fill: none; stroke: var(--accent); stroke-width: 1.5; } .paths-mini { fill: none; stroke: var(--muted); stroke-width: 1.5; } .paths-min { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <ellipse class="paths-ring" cx="166" cy="100" rx="18.2" ry="11.3"/>
  <ellipse class="paths-ring" cx="166" cy="100" rx="41.6" ry="25.8"/>
  <ellipse class="paths-ring" cx="166" cy="100" rx="67.6" ry="41.9"/>
  <ellipse class="paths-ring" cx="166" cy="100" rx="96.2" ry="59.7"/>
  <ellipse class="paths-ring" cx="166" cy="100" rx="127.4" ry="79.0"/>
  <path class="paths-batch" d="M280.0 36.0 L261.8 62.6 L246.4 78.2 L233.6 87.3 L222.8 92.6 L213.7 95.7 L206.0 97.5 L199.6 98.5 L194.3 99.1 L189.7 99.5 L185.9 99.7 L182.7 99.8 L180.1 99.9 L177.8 99.9 L175.9 100.0 L174.3 100.0 L173.0 100.0 L171.9 100.0 L170.9 100.0 L170.2 100.0 L169.5 100.0 L168.9 100.0 L168.5 100.0 L168.1 100.0 L167.7 100.0 L167.5 100.0 L167.2 100.0 L167.0 100.0 L166.9 100.0 L166.7 100.0 L166.6 100.0"/>
  <path class="paths-mini" d="M60.0 186.0 L87.5 133.6 L103.5 110.6 L120.5 107.1 L130.2 99.6 L139.3 102.6 L145.4 97.5 L150.6 104.1 L154.2 96.3 L157.1 103.6 L159.2 97.7 L160.8 103.1 L162.1 97.5 L163.0 102.2 L163.7 100.0 L168.0 101.1 L169.6 98.7"/>
  <path class="paths-sgd" d="M34.0 40.0 L61.4 82.1 L93.2 84.0 L106.5 103.8 L122.9 90.2 L132.0 108.3 L140.7 94.6 L146.6 104.8 L151.4 89.8 L154.8 106.5 L157.5 93.7 L159.5 111.2 L161.1 100.0 L158.8 101.0 L160.0 100.6 L169.5 103.5 L169.6 97.2"/>
  <path class="paths-min" d="M162 96 L170 104 M162 104 L170 96"/>
  <text class="fig-text" x="44" y="36">SGD</text>
  <text class="fig-text" x="270" y="30" text-anchor="end">batch</text>
  <text class="fig-note" x="68" y="200">mini-batch</text>
  <path class="fig-line" d="M171 106 L206 152"/>
  <text class="fig-note" x="208" y="164">minimum</text>
</svg>
```

```html figure=step1
<svg viewBox="0 0 300 222" role="img" aria-label="Step 1 as four rows. Example 1, x = (1, 1), y = 0, with w = (0, 0) and eta = 0.5. Forward: z = 1 times 0 plus 1 times 0 = 0, y-hat = sigmoid(0) = 0.5. Error: 0.5 minus 0 = 0.5. Gradient: 0.5 times (1, 1) = (0.5, 0.5). Update: w minus 0.5 times (0.5, 0.5); the new w, highlighted, is (-0.25, -0.25).">
  <style>.step1-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">step 1: example 1, x = (1, 1), y = 0</text>
  <text class="fig-note" x="8" y="32">w = (0, 0), eta = 0.5</text>
  <path class="fig-line" d="M8 42 H292"/>
  <text class="fig-note" x="8" y="60">1 forward</text>
  <text class="fig-note" x="96" y="60">z = 1·0 + 1·0 = 0</text>
  <text class="fig-text" x="96" y="76">ŷ = sigmoid(0) = 0.5</text>
  <path class="fig-line" d="M8 88 H292"/>
  <text class="fig-note" x="8" y="106">2 error</text>
  <text class="fig-text" x="96" y="106">e = ŷ − y = 0.5 − 0 = 0.5</text>
  <path class="fig-line" d="M8 118 H292"/>
  <text class="fig-note" x="8" y="136">3 gradient</text>
  <text class="fig-note" x="96" y="136">e·x = 0.5 × (1, 1)</text>
  <text class="fig-text" x="96" y="152">= (0.5, 0.5)</text>
  <path class="fig-line" d="M8 164 H292"/>
  <text class="fig-note" x="8" y="182">4 update</text>
  <text class="fig-note" x="96" y="182">w − 0.5 × (0.5, 0.5)</text>
  <rect class="step1-hi" x="90" y="192" width="184" height="22" rx="3"/>
  <text class="fig-text" x="98" y="207">new w = (−0.25, −0.25)</text>
</svg>
```

```html figure=step2
<svg viewBox="0 0 300 222" role="img" aria-label="Step 2 as four rows. Example 3, x = (1, 3), y = 1, with w = (-0.25, -0.25) and eta = 0.5. Forward: z = -0.25 plus 3 times -0.25 = -1, y-hat = sigmoid(-1) = 0.269. Error: 0.269 minus 1 = -0.731. Gradient: -0.731 times (1, 3) = (-0.731, -2.193). Update: w minus 0.5 times the gradient; the new w, highlighted, is (0.116, 0.847).">
  <style>.step2-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">step 2: example 3, x = (1, 3), y = 1</text>
  <text class="fig-note" x="8" y="32">w = (−0.25, −0.25), eta = 0.5</text>
  <path class="fig-line" d="M8 42 H292"/>
  <text class="fig-note" x="8" y="60">1 forward</text>
  <text class="fig-note" x="96" y="60">z = −0.25 + 3·(−0.25) = −1</text>
  <text class="fig-text" x="96" y="76">ŷ = sigmoid(−1) = 0.269</text>
  <path class="fig-line" d="M8 88 H292"/>
  <text class="fig-note" x="8" y="106">2 error</text>
  <text class="fig-text" x="96" y="106">e = 0.269 − 1 = −0.731</text>
  <path class="fig-line" d="M8 118 H292"/>
  <text class="fig-note" x="8" y="136">3 gradient</text>
  <text class="fig-note" x="96" y="136">e·x = −0.731 × (1, 3)</text>
  <text class="fig-text" x="96" y="152">= (−0.731, −2.193)</text>
  <path class="fig-line" d="M8 164 H292"/>
  <text class="fig-note" x="8" y="182">4 update</text>
  <text class="fig-note" x="96" y="182">w − 0.5 × (−0.731, −2.193)</text>
  <rect class="step2-hi" x="90" y="192" width="184" height="22" rx="3"/>
  <text class="fig-text" x="98" y="207">new w = (0.116, 0.847)</text>
</svg>
```

```html figure=twosteps
<svg viewBox="0 0 300 322" role="img" aria-label="Three stacked panels with the predicted chance of passing against hours, 1 to 4, and a dashed line at 0.5. Students 1 and 2 failed and are squares; students 3 and 4 passed and are triangles. Start: a flat line, all four at 0.500; the squares are outlined as wrong, the triangles filled. After step 1: all four fall, to 0.378, 0.321, 0.269 and 0.223; the squares are filled, the triangles outlined as wrong. After step 2: all four rise, to 0.724, 0.859, 0.934 and 0.971; the squares are outlined as wrong again.">
  <style>.twosteps-curve { fill: none; stroke: var(--fg); stroke-width: 1.5; } .twosteps-half { fill: none; stroke: var(--muted); stroke-dasharray: 3 3; } .twosteps-ok { fill: var(--fg); } .twosteps-bad { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="18">start: w = (0, 0)</text>
  <path class="fig-line" d="M60 80 H284"/>
  <path class="twosteps-half" d="M60 55 H284"/>
  <text class="fig-note" x="54" y="34" text-anchor="end">1</text>
  <text class="fig-note" x="54" y="59" text-anchor="end">0.5</text>
  <text class="fig-note" x="54" y="84" text-anchor="end">0</text>
  <path class="twosteps-curve" d="M60 55 L65.6 55 L71.2 55 L76.8 55 L82.4 55 L88 55 L93.6 55 L99.2 55 L104.8 55 L110.4 55 L116 55 L121.6 55 L127.2 55 L132.8 55 L138.4 55 L144 55 L149.6 55 L155.2 55 L160.8 55 L166.4 55 L172 55 L177.6 55 L183.2 55 L188.8 55 L194.4 55 L200 55 L205.6 55 L211.2 55 L216.8 55 L222.4 55 L228 55 L233.6 55 L239.2 55 L244.8 55 L250.4 55 L256 55 L261.6 55 L267.2 55 L272.8 55 L278.4 55 L284 55"/>
  <rect class="twosteps-bad" x="83.5" y="50.5" width="9" height="9"/>
  <text class="fig-note" x="88" y="96" text-anchor="middle">0.500</text>
  <rect class="twosteps-bad" x="139.5" y="50.5" width="9" height="9"/>
  <text class="fig-note" x="144" y="96" text-anchor="middle">0.500</text>
  <path class="twosteps-ok" d="M200 49.8 L205.2 59.1 L194.8 59.1 Z"/>
  <text class="fig-note" x="200" y="96" text-anchor="middle">0.500</text>
  <path class="twosteps-ok" d="M256 49.8 L261.2 59.1 L250.8 59.1 Z"/>
  <text class="fig-note" x="256" y="96" text-anchor="middle">0.500</text>
  <text class="fig-text" x="8" y="114">after step 1: example 1</text>
  <path class="fig-line" d="M60 176 H284"/>
  <path class="twosteps-half" d="M60 151 H284"/>
  <text class="fig-note" x="54" y="130" text-anchor="end">1</text>
  <text class="fig-note" x="54" y="155" text-anchor="end">0.5</text>
  <text class="fig-note" x="54" y="180" text-anchor="end">0</text>
  <path class="twosteps-curve" d="M60 155.6 L65.6 155.9 L71.2 156.2 L76.8 156.5 L82.4 156.8 L88 157.1 L93.6 157.4 L99.2 157.7 L104.8 158 L110.4 158.3 L116 158.6 L121.6 158.9 L127.2 159.1 L132.8 159.4 L138.4 159.7 L144 160 L149.6 160.2 L155.2 160.5 L160.8 160.8 L166.4 161 L172 161.3 L177.6 161.5 L183.2 161.8 L188.8 162.1 L194.4 162.3 L200 162.6 L205.6 162.8 L211.2 163 L216.8 163.3 L222.4 163.5 L228 163.7 L233.6 164 L239.2 164.2 L244.8 164.4 L250.4 164.6 L256 164.9 L261.6 165.1 L267.2 165.3 L272.8 165.5 L278.4 165.7 L284 165.9"/>
  <rect class="twosteps-ok" x="83.5" y="152.6" width="9" height="9"/>
  <text class="fig-note" x="88" y="192" text-anchor="middle">0.378</text>
  <rect class="twosteps-ok" x="139.5" y="155.5" width="9" height="9"/>
  <text class="fig-note" x="144" y="192" text-anchor="middle">0.321</text>
  <path class="twosteps-bad" d="M200 157.4 L205.2 166.7 L194.8 166.7 Z"/>
  <text class="fig-note" x="200" y="192" text-anchor="middle">0.269</text>
  <path class="twosteps-bad" d="M256 159.7 L261.2 169 L250.8 169 Z"/>
  <text class="fig-note" x="256" y="192" text-anchor="middle">0.223</text>
  <text class="fig-text" x="8" y="210">after step 2: example 3</text>
  <path class="fig-line" d="M60 272 H284"/>
  <path class="twosteps-half" d="M60 247 H284"/>
  <text class="fig-note" x="54" y="226" text-anchor="end">1</text>
  <text class="fig-note" x="54" y="251" text-anchor="end">0.5</text>
  <text class="fig-note" x="54" y="276" text-anchor="end">0</text>
  <path class="twosteps-curve" d="M60 240.4 L65.6 239.4 L71.2 238.5 L76.8 237.6 L82.4 236.7 L88 235.8 L93.6 235 L99.2 234.2 L104.8 233.4 L110.4 232.7 L116 232 L121.6 231.3 L127.2 230.7 L132.8 230.1 L138.4 229.6 L144 229 L149.6 228.5 L155.2 228.1 L160.8 227.6 L166.4 227.2 L172 226.8 L177.6 226.5 L183.2 226.2 L188.8 225.8 L194.4 225.6 L200 225.3 L205.6 225 L211.2 224.8 L216.8 224.6 L222.4 224.4 L228 224.2 L233.6 224 L239.2 223.9 L244.8 223.7 L250.4 223.6 L256 223.5 L261.6 223.3 L267.2 223.2 L272.8 223.1 L278.4 223.1 L284 223"/>
  <rect class="twosteps-bad" x="83.5" y="231.3" width="9" height="9"/>
  <text class="fig-note" x="88" y="288" text-anchor="middle">0.724</text>
  <rect class="twosteps-bad" x="139.5" y="224.5" width="9" height="9"/>
  <text class="fig-note" x="144" y="288" text-anchor="middle">0.859</text>
  <path class="twosteps-ok" d="M200 220.1 L205.2 229.4 L194.8 229.4 Z"/>
  <text class="fig-note" x="200" y="288" text-anchor="middle">0.934</text>
  <path class="twosteps-ok" d="M256 218.3 L261.2 227.6 L250.8 227.6 Z"/>
  <text class="fig-note" x="256" y="288" text-anchor="middle">0.971</text>
  <text class="fig-note" x="88" y="304" text-anchor="middle">1 h</text>
  <text class="fig-note" x="88" y="318" text-anchor="middle">fail</text>
  <text class="fig-note" x="144" y="304" text-anchor="middle">2 h</text>
  <text class="fig-note" x="144" y="318" text-anchor="middle">fail</text>
  <text class="fig-note" x="200" y="304" text-anchor="middle">3 h</text>
  <text class="fig-note" x="200" y="318" text-anchor="middle">pass</text>
  <text class="fig-note" x="256" y="304" text-anchor="middle">4 h</text>
  <text class="fig-note" x="256" y="318" text-anchor="middle">pass</text>
</svg>
```

```html figure=loss
<svg viewBox="0 0 300 184" role="img" aria-label="A line of the cost on all four students after each of 20 SGD updates. It starts at 0.693, jumps to 0.919, and goes up and down at every update. The points at the end of each epoch are highlighted: 0.969, 0.829, 0.703, 0.599 and 0.514, falling after the first.">
  <style>.loss-line { fill: none; stroke: var(--muted); stroke-width: 1.5; } .loss-pt { fill: var(--muted); } .loss-end { fill: var(--accent); } .loss-sep { fill: none; stroke: var(--muted); stroke-opacity: 0.5; stroke-dasharray: 2 3; }</style>
  <path class="loss-sep" d="M92 34 V134"/>
  <path class="loss-sep" d="M140 34 V134"/>
  <path class="loss-sep" d="M188 34 V134"/>
  <path class="loss-sep" d="M236 34 V134"/>
  <path class="loss-sep" d="M284 34 V134"/>
  <path class="fig-line" d="M44 134 H284"/>
  <path class="fig-line" d="M44 134 V34"/>
  <text class="fig-note" x="38" y="138" text-anchor="end">0</text>
  <text class="fig-note" x="38" y="88" text-anchor="end">0.5</text>
  <text class="fig-note" x="38" y="38" text-anchor="end">1</text>
  <path class="loss-line" d="M44 64.7 L56 42.1 L68 50.4 L80 62.6 L92 37.1 L104 70.4 L116 60.2 L128 69.3 L140 51.1 L152 78.2 L164 68.1 L176 75.5 L188 63.7 L200 84.8 L212 74.8 L224 80.7 L236 74.1 L248 90 L260 80.3 L272 85.2 L284 82.6"/>
  <circle class="loss-pt" cx="44" cy="64.7" r="2.5"/>
  <circle class="loss-pt" cx="56" cy="42.1" r="2.5"/>
  <circle class="loss-pt" cx="68" cy="50.4" r="2.5"/>
  <circle class="loss-pt" cx="80" cy="62.6" r="2.5"/>
  <circle class="loss-end" cx="92" cy="37.1" r="3.5"/>
  <circle class="loss-pt" cx="104" cy="70.4" r="2.5"/>
  <circle class="loss-pt" cx="116" cy="60.2" r="2.5"/>
  <circle class="loss-pt" cx="128" cy="69.3" r="2.5"/>
  <circle class="loss-end" cx="140" cy="51.1" r="3.5"/>
  <circle class="loss-pt" cx="152" cy="78.2" r="2.5"/>
  <circle class="loss-pt" cx="164" cy="68.1" r="2.5"/>
  <circle class="loss-pt" cx="176" cy="75.5" r="2.5"/>
  <circle class="loss-end" cx="188" cy="63.7" r="3.5"/>
  <circle class="loss-pt" cx="200" cy="84.8" r="2.5"/>
  <circle class="loss-pt" cx="212" cy="74.8" r="2.5"/>
  <circle class="loss-pt" cx="224" cy="80.7" r="2.5"/>
  <circle class="loss-end" cx="236" cy="74.1" r="3.5"/>
  <circle class="loss-pt" cx="248" cy="90" r="2.5"/>
  <circle class="loss-pt" cx="260" cy="80.3" r="2.5"/>
  <circle class="loss-pt" cx="272" cy="85.2" r="2.5"/>
  <circle class="loss-end" cx="284" cy="82.6" r="3.5"/>
  <text class="fig-note" x="48" y="80.7">0.693</text>
  <text class="fig-text" x="92" y="29.1" text-anchor="middle">0.969</text>
  <text class="fig-text" x="288" y="72.6" text-anchor="end">0.514</text>
  <text class="fig-note" x="92" y="150" text-anchor="middle">1</text>
  <text class="fig-note" x="140" y="150" text-anchor="middle">2</text>
  <text class="fig-note" x="188" y="150" text-anchor="middle">3</text>
  <text class="fig-note" x="236" y="150" text-anchor="middle">4</text>
  <text class="fig-note" x="284" y="150" text-anchor="middle">5</text>
  <text class="fig-note" x="164" y="168" text-anchor="middle">end of epoch</text>
  <text class="fig-text" x="8" y="14">loss on all four after each update</text>
</svg>
```

```html figure=epochs
<svg viewBox="0 0 300 236" role="img" aria-label="Four small panels of the sigmoid curve over hours 1 to 4, with a dashed line at 0.5. After epoch 1 the curve is high and both failed students, squares, are above it, outlined as wrong. After epoch 5 student 1 is below 0.5 and student 2 is still above. After epoch 11 student 2 sits just below the line and all four are right. After epoch 50 the curve is a steep S crossing 0.5 between 2 and 3 hours.">
  <style>.epochs-curve { fill: none; stroke: var(--fg); stroke-width: 1.5; } .epochs-half { fill: none; stroke: var(--muted); stroke-dasharray: 3 3; } .epochs-ok { fill: var(--fg); } .epochs-bad { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="18">epoch 1</text>
  <path class="fig-line" d="M18 96 H138"/>
  <path class="epochs-half" d="M18 61 H138"/>
  <path class="epochs-curve" d="M18 53 L21 51.5 L24 50 L27 48.6 L30 47.2 L33 46 L36 44.8 L39 43.6 L42 42.6 L45 41.6 L48 40.7 L51 39.9 L54 39.1 L57 38.4 L60 37.8 L63 37.2 L66 36.7 L69 36.2 L72 35.8 L75 35.4 L78 35 L81 34.7 L84 34.4 L87 34.2 L90 33.9 L93 33.7 L96 33.5 L99 33.4 L102 33.2 L105 33.1 L108 33 L111 32.9 L114 32.8 L117 32.7 L120 32.6 L123 32.5 L126 32.5 L129 32.4 L132 32.4 L135 32.3 L138 32.3"/>
  <rect class="epochs-bad" x="29" y="42" width="8" height="8"/>
  <rect class="epochs-bad" x="59" y="33.2" width="8" height="8"/>
  <path class="epochs-ok" d="M93 29.1 L97.6 37.4 L88.4 37.4 Z"/>
  <path class="epochs-ok" d="M123 27.9 L127.6 36.2 L118.4 36.2 Z"/>
  <text class="fig-text" x="154" y="18">epoch 5</text>
  <path class="fig-line" d="M164 96 H284"/>
  <path class="epochs-half" d="M164 61 H284"/>
  <path class="epochs-curve" d="M164 74 L167 72.3 L170 70.6 L173 68.8 L176 66.9 L179 64.9 L182 63 L185 61 L188 59 L191 57 L194 55.1 L197 53.2 L200 51.4 L203 49.7 L206 48 L209 46.5 L212 45 L215 43.7 L218 42.5 L221 41.3 L224 40.3 L227 39.4 L230 38.5 L233 37.8 L236 37.1 L239 36.5 L242 36 L245 35.5 L248 35.1 L251 34.7 L254 34.4 L257 34.1 L260 33.8 L263 33.6 L266 33.4 L269 33.2 L272 33.1 L275 32.9 L278 32.8 L281 32.7 L284 32.6"/>
  <rect class="epochs-ok" x="175" y="60.9" width="8" height="8"/>
  <rect class="epochs-bad" x="205" y="42.5" width="8" height="8"/>
  <path class="epochs-ok" d="M239 31.9 L243.6 40.2 L234.4 40.2 Z"/>
  <path class="epochs-ok" d="M269 28.6 L273.6 36.9 L264.4 36.9 Z"/>
  <text class="fig-text" x="8" y="122">epoch 11</text>
  <path class="fig-line" d="M18 200 H138"/>
  <path class="epochs-half" d="M18 165 H138"/>
  <path class="epochs-curve" d="M18 189 L21 188.3 L24 187.4 L27 186.4 L30 185.3 L33 184.1 L36 182.7 L39 181.2 L42 179.6 L45 177.8 L48 175.9 L51 173.9 L54 171.8 L57 169.6 L60 167.4 L63 165.1 L66 162.8 L69 160.5 L72 158.3 L75 156.2 L78 154.2 L81 152.3 L84 150.5 L87 148.9 L90 147.3 L93 146 L96 144.7 L99 143.6 L102 142.6 L105 141.8 L108 141 L111 140.3 L114 139.7 L117 139.2 L120 138.8 L123 138.4 L126 138.1 L129 137.8 L132 137.5 L135 137.3 L138 137.1"/>
  <rect class="epochs-ok" x="29" y="180.1" width="8" height="8"/>
  <rect class="epochs-ok" x="59" y="161.1" width="8" height="8"/>
  <path class="epochs-ok" d="M93 141.4 L97.6 149.7 L88.4 149.7 Z"/>
  <path class="epochs-ok" d="M123 133.8 L127.6 142.1 L118.4 142.1 Z"/>
  <text class="fig-note" x="33" y="216" text-anchor="middle">1</text>
  <text class="fig-note" x="63" y="216" text-anchor="middle">2</text>
  <text class="fig-note" x="93" y="216" text-anchor="middle">3</text>
  <text class="fig-note" x="123" y="216" text-anchor="middle">4</text>
  <text class="fig-text" x="154" y="122">epoch 50</text>
  <path class="fig-line" d="M164 200 H284"/>
  <path class="epochs-half" d="M164 165 H284"/>
  <path class="epochs-curve" d="M164 193.8 L167 193.7 L170 193.6 L173 193.5 L176 193.3 L179 193.1 L182 192.8 L185 192.5 L188 192 L191 191.4 L194 190.6 L197 189.6 L200 188.4 L203 186.9 L206 185 L209 182.7 L212 180 L215 176.9 L218 173.5 L221 169.7 L224 165.8 L227 161.9 L230 158 L233 154.5 L236 151.2 L239 148.3 L242 145.9 L245 143.9 L248 142.2 L251 140.8 L254 139.8 L257 138.9 L260 138.2 L263 137.7 L266 137.3 L269 137 L272 136.8 L275 136.6 L278 136.4 L281 136.3 L284 136.3"/>
  <rect class="epochs-ok" x="175" y="189.1" width="8" height="8"/>
  <rect class="epochs-ok" x="205" y="178.7" width="8" height="8"/>
  <path class="epochs-ok" d="M239 143.7 L243.6 152 L234.4 152 Z"/>
  <path class="epochs-ok" d="M269 132.4 L273.6 140.7 L264.4 140.7 Z"/>
  <text class="fig-note" x="179" y="216" text-anchor="middle">1</text>
  <text class="fig-note" x="209" y="216" text-anchor="middle">2</text>
  <text class="fig-note" x="239" y="216" text-anchor="middle">3</text>
  <text class="fig-note" x="269" y="216" text-anchor="middle">4</text>
</svg>
```

```html figure=graph
<svg viewBox="0 0 300 292" role="img" aria-label="Step 2 as a computational graph. On the left, solid arrows run down a chain of boxes: w = (-0.25, -0.25) and x = (1, 3); z = w transpose x = -1; sigmoid gives y-hat = 0.269; with y = 1 coming in from the left, e = y-hat minus y = -0.731; loss = 1.313. On the right, dashed accent arrows run backward: from the error box, times x, to the gradient (-0.731, -2.193); from the gradient, times minus eta, up to the new w; and from the old w, added, across to the new w, highlighted, (0.116, 0.847).">
  <style>.graph-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; } .graph-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .graph-tip { fill: var(--accent); }</style>
  <defs><marker id="graph-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="graph-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="graph-tip" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="94.5" y="14" text-anchor="middle">forward</text>
  <text class="fig-note" x="240.5" y="14" text-anchor="middle">backward</text>
  <rect class="fig-box" id="graph-b0" x="30.5" y="22.5" width="128" height="38" rx="4"/>
  <text class="fig-note" x="94.5" y="38" text-anchor="middle">w = (−0.25, −0.25)</text>
  <text class="fig-note" x="94.5" y="53" text-anchor="middle">x = (1, 3)</text>
  <rect class="fig-box" id="graph-b1" x="30.5" y="82.5" width="128" height="26" rx="4"/>
  <text class="fig-note" x="94.5" y="99.5" text-anchor="middle">z = wᵀx = −1</text>
  <rect class="fig-box" id="graph-b2" x="30.5" y="134.5" width="128" height="26" rx="4"/>
  <text class="fig-note" x="94.5" y="151.5" text-anchor="middle">sigmoid: ŷ = 0.269</text>
  <rect class="fig-box" id="graph-b3" x="30.5" y="186.5" width="128" height="26" rx="4"/>
  <text class="fig-text" x="94.5" y="203.5" text-anchor="middle">e = ŷ − y = −0.731</text>
  <rect class="fig-box" id="graph-b4" x="30.5" y="238.5" width="128" height="26" rx="4"/>
  <text class="fig-note" x="94.5" y="255.5" text-anchor="middle">loss = 1.313</text>
  <path class="fig-line" d="M94.5 60.5 V82.5" marker-end="url(#graph-arrow)" data-to="graph-b1"/>
  <path class="fig-line" d="M94.5 108.5 V134.5" marker-end="url(#graph-arrow)" data-to="graph-b2"/>
  <path class="fig-line" d="M94.5 160.5 V186.5" marker-end="url(#graph-arrow)" data-to="graph-b3"/>
  <path class="fig-line" d="M94.5 212.5 V238.5" marker-end="url(#graph-arrow)" data-to="graph-b4"/>
  <path class="fig-line" d="M6 199.5 H30.5" marker-end="url(#graph-arrow)" data-to="graph-b3"/>
  <text class="fig-note" x="4" y="190">y = 1</text>
  <rect class="graph-hi" id="graph-w" x="184.5" y="22.5" width="112" height="38" rx="4"/>
  <text class="fig-text" x="240.5" y="38" text-anchor="middle">new w</text>
  <text class="fig-text" x="240.5" y="53" text-anchor="middle">(0.116, 0.847)</text>
  <rect class="fig-box" id="graph-g" x="184.5" y="238.5" width="112" height="26" rx="4"/>
  <text class="fig-text" x="240.5" y="255.5" text-anchor="middle">(−0.731, −2.193)</text>
  <text class="fig-note" x="240.5" y="282" text-anchor="middle">gradient</text>
  <path class="graph-back" d="M158.5 199.5 H214 V238.5" marker-end="url(#graph-head)" data-to="graph-g"/>
  <text class="fig-note" x="220" y="224">× x</text>
  <path class="graph-back" d="M276 238.5 V60.5" marker-end="url(#graph-head)" data-to="graph-w"/>
  <text class="fig-note" x="270" y="142" text-anchor="end">× −eta,</text>
  <text class="fig-note" x="270" y="157" text-anchor="end">+ old w</text>
  <path class="graph-back" d="M158.5 41.5 H184.5" marker-end="url(#graph-head)" data-to="graph-w"/>
</svg>
```
