## Figures

```html figure=houses
<svg viewBox="0 0 300 146" role="img" aria-label="A table of four houses with columns ID, bedrooms, location, square feet and price. A bracket over bedrooms, location and square feet marks them as the features X, d = 3. The price column is highlighted as the target t. A bracket down the four rows marks them as N = 4 examples. The ID column is outside both brackets.">
  <style>.houses-t { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="houses-t" x="240.5" y="38.5" width="49" height="99" rx="3"/>
  <rect class="fig-line" x="36.5" y="38.5" width="253" height="99" rx="3"/>
  <path class="fig-line" d="M36 58.5 H290"/>
  <text class="fig-note" x="50" y="52" text-anchor="middle">ID</text>
  <text class="fig-note" x="94" y="52" text-anchor="middle">Bedrooms</text>
  <text class="fig-note" x="157" y="52" text-anchor="middle">Location</text>
  <text class="fig-note" x="215" y="52" text-anchor="middle">Sq ft</text>
  <text class="fig-text" x="265" y="52" text-anchor="middle">Price</text>
  <text class="fig-note" x="50" y="72" text-anchor="middle">1</text>
  <text class="fig-note" x="94" y="72" text-anchor="middle">3</text>
  <text class="fig-note" x="157" y="72" text-anchor="middle">Urban</text>
  <text class="fig-note" x="215" y="72" text-anchor="middle">1500</text>
  <text class="fig-text" x="265" y="72" text-anchor="middle">350K</text>
  <text class="fig-note" x="50" y="92" text-anchor="middle">2</text>
  <text class="fig-note" x="94" y="92" text-anchor="middle">2</text>
  <text class="fig-note" x="157" y="92" text-anchor="middle">Suburban</text>
  <text class="fig-note" x="215" y="92" text-anchor="middle">1200</text>
  <text class="fig-text" x="265" y="92" text-anchor="middle">280K</text>
  <text class="fig-note" x="50" y="112" text-anchor="middle">3</text>
  <text class="fig-note" x="94" y="112" text-anchor="middle">4</text>
  <text class="fig-note" x="157" y="112" text-anchor="middle">Urban</text>
  <text class="fig-note" x="215" y="112" text-anchor="middle">2000</text>
  <text class="fig-text" x="265" y="112" text-anchor="middle">520K</text>
  <text class="fig-note" x="50" y="132" text-anchor="middle">4</text>
  <text class="fig-note" x="94" y="132" text-anchor="middle">3</text>
  <text class="fig-note" x="157" y="132" text-anchor="middle">Rural</text>
  <text class="fig-note" x="215" y="132" text-anchor="middle">1800</text>
  <text class="fig-text" x="265" y="132" text-anchor="middle">310K</text>
  <path class="fig-line" d="M67 34 V28 H237 V34"/>
  <text class="fig-text" x="152" y="20" text-anchor="middle">features, d = 3</text>
  <path class="fig-line" d="M243 34 V28 H287 V34"/>
  <text class="fig-text" x="265" y="20" text-anchor="middle">target t</text>
  <path class="fig-line" d="M32 61 H26 V135 H32"/>
  <text class="fig-text" x="18" y="98" text-anchor="middle" transform="rotate(-90 18 98)">4 examples</text>
</svg>
```

```html figure=features
<svg viewBox="0 0 300 200" role="img" aria-label="Three kinds of example, each turned into a row of features. A house: three features, 3, Urban and 1500. A sentence, I love to learn deep learning: six tokens, one per word. An image of 4 by 4 pixels: its four rows laid end to end give a row of 16 pixel values.">
  <style>.features-cell { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); } .features-hi { fill: var(--accent); fill-opacity: 0.45; stroke: var(--accent); } .features-lo { fill: var(--surface); stroke: var(--line); } .features-grid { fill: none; stroke: var(--muted); }</style>
  <defs><marker id="features-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="20">house: 3</text>
  <rect class="features-cell" x="8.5" y="28.5" width="20" height="23" rx="3"/>
  <text class="fig-text" x="18.5" y="44" text-anchor="middle">3</text>
  <rect class="features-cell" x="34.5" y="28.5" width="46" height="23" rx="3"/>
  <text class="fig-text" x="57.5" y="44" text-anchor="middle">Urban</text>
  <rect class="features-cell" x="86.5" y="28.5" width="39" height="23" rx="3"/>
  <text class="fig-text" x="106" y="44" text-anchor="middle">1500</text>
  <text class="fig-text" x="8" y="76">sentence: 6</text>
  <rect class="features-cell" x="8.5" y="84.5" width="20" height="23" rx="3"/>
  <text class="fig-text" x="18.5" y="100" text-anchor="middle">I</text>
  <rect class="features-cell" x="34.5" y="84.5" width="39" height="23" rx="3"/>
  <text class="fig-text" x="54" y="100" text-anchor="middle">love</text>
  <rect class="features-cell" x="79.5" y="84.5" width="26" height="23" rx="3"/>
  <text class="fig-text" x="92.5" y="100" text-anchor="middle">to</text>
  <rect class="features-cell" x="111.5" y="84.5" width="46" height="23" rx="3"/>
  <text class="fig-text" x="134.5" y="100" text-anchor="middle">learn</text>
  <rect class="features-cell" x="163.5" y="84.5" width="39" height="23" rx="3"/>
  <text class="fig-text" x="183" y="100" text-anchor="middle">deep</text>
  <rect class="features-cell" x="208.5" y="84.5" width="66" height="23" rx="3"/>
  <text class="fig-text" x="241.5" y="100" text-anchor="middle">learning</text>
  <text class="fig-text" x="8" y="132">image: 16 pixels</text>
  <rect class="features-hi" x="8" y="140" width="11" height="11"/>
  <rect class="features-hi" x="20" y="140" width="11" height="11"/>
  <rect class="features-hi" x="32" y="140" width="11" height="11"/>
  <rect class="features-lo" x="44" y="140" width="11" height="11"/>
  <rect class="features-lo" x="8" y="152" width="11" height="11"/>
  <rect class="features-lo" x="20" y="152" width="11" height="11"/>
  <rect class="features-hi" x="32" y="152" width="11" height="11"/>
  <rect class="features-lo" x="44" y="152" width="11" height="11"/>
  <rect class="features-lo" x="8" y="164" width="11" height="11"/>
  <rect class="features-hi" x="20" y="164" width="11" height="11"/>
  <rect class="features-lo" x="32" y="164" width="11" height="11"/>
  <rect class="features-lo" x="44" y="164" width="11" height="11"/>
  <rect class="features-lo" x="8" y="176" width="11" height="11"/>
  <rect class="features-hi" x="20" y="176" width="11" height="11"/>
  <rect class="features-lo" x="32" y="176" width="11" height="11"/>
  <rect class="features-lo" x="44" y="176" width="11" height="11"/>
  <path class="fig-line" d="M62 164 H78" marker-end="url(#features-arrow)"/>
  <rect class="features-hi" x="82" y="158" width="11" height="11"/>
  <rect class="features-hi" x="94" y="158" width="11" height="11"/>
  <rect class="features-hi" x="106" y="158" width="11" height="11"/>
  <rect class="features-lo" x="118" y="158" width="11" height="11"/>
  <rect class="features-lo" x="130" y="158" width="11" height="11"/>
  <rect class="features-lo" x="142" y="158" width="11" height="11"/>
  <rect class="features-hi" x="154" y="158" width="11" height="11"/>
  <rect class="features-lo" x="166" y="158" width="11" height="11"/>
  <rect class="features-lo" x="178" y="158" width="11" height="11"/>
  <rect class="features-hi" x="190" y="158" width="11" height="11"/>
  <rect class="features-lo" x="202" y="158" width="11" height="11"/>
  <rect class="features-lo" x="214" y="158" width="11" height="11"/>
  <rect class="features-lo" x="226" y="158" width="11" height="11"/>
  <rect class="features-hi" x="238" y="158" width="11" height="11"/>
  <rect class="features-lo" x="250" y="158" width="11" height="11"/>
  <rect class="features-lo" x="262" y="158" width="11" height="11"/>
  <rect class="features-cell" x="79.5" y="155.5" width="196" height="16" rx="3" fill-opacity="0"/>
  <text class="fig-note" x="82" y="190">the 4 rows, end to end</text>
</svg>
```

```html figure=pixels
<svg viewBox="0 0 300 186" role="img" aria-label="Left, a grey image of 4 by 4 pixels with a number from 0 to 255 in each pixel; the bright pixels, 225 and over, are tinted and form a 7. Right, a colour image drawn as three grids, red, green and blue. One pixel, the top left one, has a heavy outline in every grid: in the grey image it is one number, 250, and in the colour image it is three numbers, one in each grid.">
  <style>.pixels-one { fill: none; stroke: var(--fg); stroke-width: 2.5; } .pixels-hi { fill: var(--accent); fill-opacity: 0.35; stroke: var(--line); } .pixels-cell { fill: var(--surface); stroke: var(--line); }</style>
  <text class="fig-text" x="8" y="20">grey image</text>
  <rect class="pixels-hi" x="8.5" y="28.5" width="32" height="32"/>
  <rect class="pixels-hi" x="40.5" y="28.5" width="32" height="32"/>
  <rect class="pixels-hi" x="72.5" y="28.5" width="32" height="32"/>
  <rect class="pixels-cell" x="104.5" y="28.5" width="32" height="32"/>
  <rect class="pixels-cell" x="8.5" y="60.5" width="32" height="32"/>
  <rect class="pixels-cell" x="40.5" y="60.5" width="32" height="32"/>
  <rect class="pixels-hi" x="72.5" y="60.5" width="32" height="32"/>
  <rect class="pixels-cell" x="104.5" y="60.5" width="32" height="32"/>
  <rect class="pixels-cell" x="8.5" y="92.5" width="32" height="32"/>
  <rect class="pixels-hi" x="40.5" y="92.5" width="32" height="32"/>
  <rect class="pixels-cell" x="72.5" y="92.5" width="32" height="32"/>
  <rect class="pixels-cell" x="104.5" y="92.5" width="32" height="32"/>
  <rect class="pixels-cell" x="8.5" y="124.5" width="32" height="32"/>
  <rect class="pixels-hi" x="40.5" y="124.5" width="32" height="32"/>
  <rect class="pixels-cell" x="72.5" y="124.5" width="32" height="32"/>
  <rect class="pixels-cell" x="104.5" y="124.5" width="32" height="32"/>
  <rect class="pixels-one" x="8.5" y="28.5" width="32" height="32"/>
  <text class="fig-text" x="24" y="49" text-anchor="middle">250</text>
  <text class="fig-text" x="56" y="49" text-anchor="middle">245</text>
  <text class="fig-text" x="88" y="49" text-anchor="middle">240</text>
  <text class="fig-note" x="120" y="49" text-anchor="middle">20</text>
  <text class="fig-note" x="24" y="81" text-anchor="middle">15</text>
  <text class="fig-note" x="56" y="81" text-anchor="middle">10</text>
  <text class="fig-text" x="88" y="81" text-anchor="middle">235</text>
  <text class="fig-note" x="120" y="81" text-anchor="middle">25</text>
  <text class="fig-note" x="24" y="113" text-anchor="middle">20</text>
  <text class="fig-text" x="56" y="113" text-anchor="middle">230</text>
  <text class="fig-note" x="88" y="113" text-anchor="middle">15</text>
  <text class="fig-note" x="120" y="113" text-anchor="middle">10</text>
  <text class="fig-note" x="24" y="145" text-anchor="middle">10</text>
  <text class="fig-text" x="56" y="145" text-anchor="middle">225</text>
  <text class="fig-note" x="88" y="145" text-anchor="middle">20</text>
  <text class="fig-note" x="120" y="145" text-anchor="middle">15</text>
  <text class="fig-text" x="156" y="20">colour image</text>
  <rect class="pixels-cell" x="156.5" y="64.5" width="9" height="9"/>
  <rect class="pixels-one" x="156.5" y="64.5" width="9" height="9"/>
  <rect class="pixels-cell" x="166.5" y="64.5" width="9" height="9"/>
  <rect class="pixels-cell" x="176.5" y="64.5" width="9" height="9"/>
  <rect class="pixels-cell" x="186.5" y="64.5" width="9" height="9"/>
  <rect class="pixels-cell" x="156.5" y="74.5" width="9" height="9"/>
  <rect class="pixels-cell" x="166.5" y="74.5" width="9" height="9"/>
  <rect class="pixels-cell" x="176.5" y="74.5" width="9" height="9"/>
  <rect class="pixels-cell" x="186.5" y="74.5" width="9" height="9"/>
  <rect class="pixels-cell" x="156.5" y="84.5" width="9" height="9"/>
  <rect class="pixels-cell" x="166.5" y="84.5" width="9" height="9"/>
  <rect class="pixels-cell" x="176.5" y="84.5" width="9" height="9"/>
  <rect class="pixels-cell" x="186.5" y="84.5" width="9" height="9"/>
  <rect class="pixels-cell" x="156.5" y="94.5" width="9" height="9"/>
  <rect class="pixels-cell" x="166.5" y="94.5" width="9" height="9"/>
  <rect class="pixels-cell" x="176.5" y="94.5" width="9" height="9"/>
  <rect class="pixels-cell" x="186.5" y="94.5" width="9" height="9"/>
  <text class="fig-note" x="176" y="120" text-anchor="middle">red</text>
  <rect class="pixels-cell" x="204.5" y="64.5" width="9" height="9"/>
  <rect class="pixels-one" x="204.5" y="64.5" width="9" height="9"/>
  <rect class="pixels-cell" x="214.5" y="64.5" width="9" height="9"/>
  <rect class="pixels-cell" x="224.5" y="64.5" width="9" height="9"/>
  <rect class="pixels-cell" x="234.5" y="64.5" width="9" height="9"/>
  <rect class="pixels-cell" x="204.5" y="74.5" width="9" height="9"/>
  <rect class="pixels-cell" x="214.5" y="74.5" width="9" height="9"/>
  <rect class="pixels-cell" x="224.5" y="74.5" width="9" height="9"/>
  <rect class="pixels-cell" x="234.5" y="74.5" width="9" height="9"/>
  <rect class="pixels-cell" x="204.5" y="84.5" width="9" height="9"/>
  <rect class="pixels-cell" x="214.5" y="84.5" width="9" height="9"/>
  <rect class="pixels-cell" x="224.5" y="84.5" width="9" height="9"/>
  <rect class="pixels-cell" x="234.5" y="84.5" width="9" height="9"/>
  <rect class="pixels-cell" x="204.5" y="94.5" width="9" height="9"/>
  <rect class="pixels-cell" x="214.5" y="94.5" width="9" height="9"/>
  <rect class="pixels-cell" x="224.5" y="94.5" width="9" height="9"/>
  <rect class="pixels-cell" x="234.5" y="94.5" width="9" height="9"/>
  <text class="fig-note" x="224" y="120" text-anchor="middle">green</text>
  <rect class="pixels-cell" x="252.5" y="64.5" width="9" height="9"/>
  <rect class="pixels-one" x="252.5" y="64.5" width="9" height="9"/>
  <rect class="pixels-cell" x="262.5" y="64.5" width="9" height="9"/>
  <rect class="pixels-cell" x="272.5" y="64.5" width="9" height="9"/>
  <rect class="pixels-cell" x="282.5" y="64.5" width="9" height="9"/>
  <rect class="pixels-cell" x="252.5" y="74.5" width="9" height="9"/>
  <rect class="pixels-cell" x="262.5" y="74.5" width="9" height="9"/>
  <rect class="pixels-cell" x="272.5" y="74.5" width="9" height="9"/>
  <rect class="pixels-cell" x="282.5" y="74.5" width="9" height="9"/>
  <rect class="pixels-cell" x="252.5" y="84.5" width="9" height="9"/>
  <rect class="pixels-cell" x="262.5" y="84.5" width="9" height="9"/>
  <rect class="pixels-cell" x="272.5" y="84.5" width="9" height="9"/>
  <rect class="pixels-cell" x="282.5" y="84.5" width="9" height="9"/>
  <rect class="pixels-cell" x="252.5" y="94.5" width="9" height="9"/>
  <rect class="pixels-cell" x="262.5" y="94.5" width="9" height="9"/>
  <rect class="pixels-cell" x="272.5" y="94.5" width="9" height="9"/>
  <rect class="pixels-cell" x="282.5" y="94.5" width="9" height="9"/>
  <text class="fig-note" x="272" y="120" text-anchor="middle">blue</text>
  <text class="fig-note" x="8" y="178">1 number a pixel</text>
  <text class="fig-note" x="156" y="178">3 numbers a pixel</text>
</svg>
```

```html figure=supervised
<svg viewBox="0 0 300 116" role="img" aria-label="Top row: a stack of training inputs and a stack of training labels both point into supervised learning, in the middle. An arrow goes down from supervised learning to the model, highlighted. Bottom row: an input goes into the model, and the model gives an output.">
  <style>.supervised-m { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); stroke-width: 1.5; } .supervised-back { fill: var(--surface); stroke: var(--muted); }</style>
  <defs><marker id="supervised-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="supervised-back" x="14.5" y="8.5" width="71" height="39" rx="3"/>
  <rect class="supervised-back" x="11.5" y="11.5" width="71" height="39" rx="3"/>
  <rect class="fig-box" id="supervised-in" x="8.5" y="14.5" width="71" height="39" rx="3"/>
  <text class="fig-note" x="44" y="29" text-anchor="middle">training</text>
  <text class="fig-note" x="44" y="42" text-anchor="middle">inputs</text>
  <rect class="supervised-back" x="220.5" y="8.5" width="71" height="39" rx="3"/>
  <rect class="supervised-back" x="217.5" y="11.5" width="71" height="39" rx="3"/>
  <rect class="fig-box" id="supervised-lab" x="214.5" y="14.5" width="71" height="39" rx="3"/>
  <text class="fig-note" x="250" y="29" text-anchor="middle">training</text>
  <text class="fig-note" x="250" y="42" text-anchor="middle">labels</text>
  <rect class="fig-box" id="supervised-sl" x="110.5" y="14.5" width="79" height="39" rx="3"/>
  <text class="fig-note" x="150" y="29" text-anchor="middle">supervised</text>
  <text class="fig-note" x="150" y="42" text-anchor="middle">learning</text>
  <path class="fig-line" d="M87 34 H110" marker-end="url(#supervised-arrow)" data-to="supervised-sl"/>
  <path class="fig-line" d="M214 34 H190" marker-end="url(#supervised-arrow)" data-to="supervised-sl"/>
  <path class="fig-line" d="M150 54 V80" marker-end="url(#supervised-arrow)" data-to="supervised-model"/>
  <rect class="fig-box" id="supervised-input" x="8.5" y="80.5" width="71" height="27" rx="3"/>
  <text class="fig-note" x="44" y="98" text-anchor="middle">input</text>
  <rect class="supervised-m" id="supervised-model" x="110.5" y="80.5" width="79" height="27" rx="3"/>
  <text class="fig-text" x="150" y="98" text-anchor="middle">model</text>
  <rect class="fig-box" id="supervised-output" x="214.5" y="80.5" width="71" height="27" rx="3"/>
  <text class="fig-note" x="250" y="98" text-anchor="middle">output</text>
  <path class="fig-line" d="M80 94 H110" marker-end="url(#supervised-arrow)" data-to="supervised-model"/>
  <path class="fig-line" d="M190 94 H214" marker-end="url(#supervised-arrow)" data-to="supervised-output"/>
</svg>
```

```html figure=outputs
<svg viewBox="0 0 300 228" role="img" aria-label="Four rows show what a model can output. Regression: a ring on a number line from 200K to 700K, at 350K; the answer can fall anywhere on the line. Binary classification: two boxes, dog and not dog, with dog chosen. Multi-class classification: four boxes, dog, cat, bird and fish, with exactly one, dog, chosen. Multi-label classification: four boxes, dog, ball, grass and car, with three chosen, dog, ball and grass.">
  <style>.outputs-on { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); stroke-width: 1.5; } .outputs-off { fill: none; stroke: var(--muted); } .outputs-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 2; }</style>
  <text class="fig-text" x="8" y="20">regression</text>
  <path class="fig-line" d="M20 40 H280"/>
  <path class="fig-line" d="M20 37 V43"/>
  <path class="fig-line" d="M46 37 V43"/>
  <path class="fig-line" d="M72 37 V43"/>
  <path class="fig-line" d="M98 37 V43"/>
  <path class="fig-line" d="M124 37 V43"/>
  <path class="fig-line" d="M150 37 V43"/>
  <path class="fig-line" d="M176 37 V43"/>
  <path class="fig-line" d="M202 37 V43"/>
  <path class="fig-line" d="M228 37 V43"/>
  <path class="fig-line" d="M254 37 V43"/>
  <path class="fig-line" d="M280 37 V43"/>
  <text class="fig-note" x="20" y="58" text-anchor="middle">200K</text>
  <text class="fig-note" x="280" y="58" text-anchor="middle">700K</text>
  <circle class="outputs-ring" cx="98" cy="40" r="5"/>
  <text class="fig-text" x="98" y="58" text-anchor="middle">350K</text>
  <text class="fig-text" x="8" y="84">binary</text>
  <rect class="outputs-on" x="8.5" y="92.5" width="95" height="23" rx="3"/>
  <text class="fig-text" x="56" y="108" text-anchor="middle">dog</text>
  <rect class="outputs-off" x="112.5" y="92.5" width="95" height="23" rx="3"/>
  <text class="fig-note" x="160" y="108" text-anchor="middle">not dog</text>
  <text class="fig-text" x="8" y="140">multi-class</text>
  <rect class="outputs-on" x="8.5" y="148.5" width="63" height="23" rx="3"/>
  <text class="fig-text" x="40" y="164" text-anchor="middle">dog</text>
  <rect class="outputs-off" x="80.5" y="148.5" width="63" height="23" rx="3"/>
  <text class="fig-note" x="112" y="164" text-anchor="middle">cat</text>
  <rect class="outputs-off" x="152.5" y="148.5" width="63" height="23" rx="3"/>
  <text class="fig-note" x="184" y="164" text-anchor="middle">bird</text>
  <rect class="outputs-off" x="224.5" y="148.5" width="63" height="23" rx="3"/>
  <text class="fig-note" x="256" y="164" text-anchor="middle">fish</text>
  <text class="fig-text" x="8" y="196">multi-label</text>
  <rect class="outputs-on" x="8.5" y="204.5" width="63" height="23" rx="3"/>
  <text class="fig-text" x="40" y="220" text-anchor="middle">dog</text>
  <rect class="outputs-on" x="80.5" y="204.5" width="63" height="23" rx="3"/>
  <text class="fig-text" x="112" y="220" text-anchor="middle">ball</text>
  <rect class="outputs-on" x="152.5" y="204.5" width="63" height="23" rx="3"/>
  <text class="fig-text" x="184" y="220" text-anchor="middle">grass</text>
  <rect class="outputs-off" x="224.5" y="204.5" width="63" height="23" rx="3"/>
  <text class="fig-note" x="256" y="220" text-anchor="middle">car</text>
</svg>
```
