## Figures

```html figure=zipcode
<svg viewBox="0 0 300 128" role="img" aria-label="A table of two customers. C1 has zip code 560001 and spent 300 rupees; C2 has zip code 560034 and spent 600 rupees. The mean amount spent, 450 rupees, is an amount. The mean zip code, 560017.5, is outlined and means nothing.">
  <style>.fig-text.zipcode-bad { fill: var(--accent); }</style>
  <text class="fig-note" x="110" y="20" text-anchor="middle">Zip code</text>
  <text class="fig-note" x="226" y="20" text-anchor="middle">Spent, rupees</text>
  <path class="fig-line" d="M8 28 H292"/>
  <text class="fig-note" x="8" y="46">C1</text>
  <text class="fig-text" x="110" y="46" text-anchor="middle">560001</text>
  <text class="fig-text" x="226" y="46" text-anchor="middle">300</text>
  <text class="fig-note" x="8" y="66">C2</text>
  <text class="fig-text" x="110" y="66" text-anchor="middle">560034</text>
  <text class="fig-text" x="226" y="66" text-anchor="middle">600</text>
  <path class="fig-line" d="M8 76 H292"/>
  <text class="fig-note" x="8" y="94">mean</text>
  <text class="fig-text zipcode-bad" x="110" y="94" text-anchor="middle">560017.5</text>
  <text class="fig-text" x="226" y="94" text-anchor="middle">450</text>
  <rect class="fig-line fig-focus" x="77.6" y="80" width="64.8" height="20" rx="3"/>
  <text class="fig-note" x="110" y="118" text-anchor="middle">means nothing</text>
  <text class="fig-note" x="226" y="118" text-anchor="middle">an amount</text>
</svg>
```

```html figure=types
<svg viewBox="0 0 300 228" role="img" aria-label="A tree of attribute types. Attribute splits into categorical, whose values name a group, and quantitative, whose values are amounts. Categorical splits into nominal and ordinal. Quantitative is split two ways: by its values, into discrete and continuous, and by its zero, into interval and ratio. Below the tree: binary, two values, treated like nominal.">
  <rect class="fig-box" x="8" y="71" width="72" height="28" rx="4"/>
  <text class="fig-text" x="44" y="89" text-anchor="middle">Attribute</text>
  <path class="fig-line" d="M80 85 H87 M87 29 V141 M87 29 H94 M87 141 H94"/>
  <rect class="fig-box" x="94" y="15" width="92" height="28" rx="4"/>
  <text class="fig-text" x="140" y="33" text-anchor="middle">Categorical</text>
  <text class="fig-note" x="140" y="58" text-anchor="middle">names a group</text>
  <rect class="fig-box" x="94" y="127" width="92" height="28" rx="4"/>
  <text class="fig-text" x="140" y="145" text-anchor="middle">Quantitative</text>
  <text class="fig-note" x="140" y="170" text-anchor="middle">an amount</text>
  <path class="fig-line" d="M186 29 H195 M199 18 H195 V40 H199"/>
  <text class="fig-text" x="203" y="22">Nominal</text>
  <text class="fig-text" x="203" y="44">Ordinal</text>
  <path class="fig-line" d="M186 141 H190 M190 105 V177 M190 105 H195 M190 177 H195 M199 94 H195 V116 H199 M199 166 H195 V188 H199"/>
  <text class="fig-note" x="203" y="78">by its values</text>
  <text class="fig-text" x="203" y="98">Discrete</text>
  <text class="fig-text" x="203" y="120">Continuous</text>
  <text class="fig-note" x="203" y="150">by its zero</text>
  <text class="fig-text" x="203" y="170">Interval</text>
  <text class="fig-text" x="203" y="192">Ratio</text>
  <path class="fig-line" d="M8 204 H292"/>
  <text class="fig-note" x="8" y="220">Binary: two values, like nominal</text>
</svg>
```

```html figure=order
<svg viewBox="0 0 300 180" role="img" aria-label="Two panels. Nominal, eye colour: blue, brown and black placed anywhere, with no line to put them on; two values can only be the same or different. Ordinal, shirt size: S, M, L and XL in order along a line, with a question mark in each gap, because the gaps are not measured.">
  <style>.order-axis { stroke-width: 2; }</style>
  <rect class="fig-box" x="8.5" y="8.5" width="283" height="76" rx="4"/>
  <text class="fig-text" x="16" y="26">Nominal: eye colour</text>
  <text class="fig-note" x="284" y="26" text-anchor="end">same or different</text>
  <text class="fig-text" x="56" y="54" text-anchor="middle">blue</text>
  <text class="fig-text" x="150" y="72" text-anchor="middle">brown</text>
  <text class="fig-text" x="236" y="50" text-anchor="middle">black</text>
  <rect class="fig-box" x="8.5" y="92.5" width="283" height="80" rx="4"/>
  <text class="fig-text" x="16" y="110">Ordinal: shirt size</text>
  <text class="fig-note" x="284" y="110" text-anchor="end">gaps not measured</text>
  <path class="fig-line fig-focus order-axis" d="M40 146 H260"/>
  <path class="fig-line fig-focus" d="M60 141 V151 M120 141 V151 M180 141 V151 M240 141 V151"/>
  <text class="fig-text" x="60" y="135" text-anchor="middle">S</text>
  <text class="fig-text" x="120" y="135" text-anchor="middle">M</text>
  <text class="fig-text" x="180" y="135" text-anchor="middle">L</text>
  <text class="fig-text" x="240" y="135" text-anchor="middle">XL</text>
  <text class="fig-note" x="90" y="164" text-anchor="middle">?</text>
  <text class="fig-note" x="150" y="164" text-anchor="middle">?</text>
  <text class="fig-note" x="210" y="164" text-anchor="middle">?</text>
</svg>
```

```html figure=values
<svg viewBox="0 0 300 200" role="img" aria-label="Two panels. Discrete, number of children: possible values are separate marks at 0, 1, 2, 3, 4, 5 and 6 on a line, with nothing between them, and the line goes on past 6; no family has 2.5. Continuous, height in centimetres: the whole line from 170 to 176 is marked, every value is possible, and a height of 172.4 is stored as 172.">
  <style>.values-mark { fill: var(--accent); }</style>
  <rect class="fig-box" x="8.5" y="8.5" width="283" height="88" rx="4"/>
  <text class="fig-text" x="16" y="26">Discrete: number of children</text>
  <path class="fig-line" d="M28 66 H266"/>
  <text class="fig-note" x="270" y="69">...</text>
  <rect class="values-mark" x="30.5" y="60" width="3" height="12"/>
  <text class="fig-note" x="32" y="86" text-anchor="middle">0</text>
  <rect class="values-mark" x="68.5" y="60" width="3" height="12"/>
  <text class="fig-note" x="70" y="86" text-anchor="middle">1</text>
  <rect class="values-mark" x="106.5" y="60" width="3" height="12"/>
  <text class="fig-note" x="108" y="86" text-anchor="middle">2</text>
  <rect class="values-mark" x="144.5" y="60" width="3" height="12"/>
  <text class="fig-note" x="146" y="86" text-anchor="middle">3</text>
  <rect class="values-mark" x="182.5" y="60" width="3" height="12"/>
  <text class="fig-note" x="184" y="86" text-anchor="middle">4</text>
  <rect class="values-mark" x="220.5" y="60" width="3" height="12"/>
  <text class="fig-note" x="222" y="86" text-anchor="middle">5</text>
  <rect class="values-mark" x="258.5" y="60" width="3" height="12"/>
  <text class="fig-note" x="260" y="86" text-anchor="middle">6</text>
  <text class="fig-note" x="127" y="48" text-anchor="middle">no family has 2.5</text>
  <path class="fig-line" d="M127 52 V63"/>
  <rect class="fig-box" x="8.5" y="104.5" width="283" height="88" rx="4"/>
  <text class="fig-text" x="16" y="122">Continuous: height in cm</text>
  <rect class="values-mark" x="32" y="160.5" width="228" height="3"/>
  <path class="fig-line" d="M32 166 V170"/>
  <text class="fig-note" x="32" y="183" text-anchor="middle">170</text>
  <path class="fig-line" d="M70 166 V170"/>
  <text class="fig-note" x="70" y="183" text-anchor="middle">171</text>
  <path class="fig-line" d="M108 166 V170"/>
  <text class="fig-note" x="108" y="183" text-anchor="middle">172</text>
  <path class="fig-line" d="M146 166 V170"/>
  <text class="fig-note" x="146" y="183" text-anchor="middle">173</text>
  <path class="fig-line" d="M184 166 V170"/>
  <text class="fig-note" x="184" y="183" text-anchor="middle">174</text>
  <path class="fig-line" d="M222 166 V170"/>
  <text class="fig-note" x="222" y="183" text-anchor="middle">175</text>
  <path class="fig-line" d="M260 166 V170"/>
  <text class="fig-note" x="260" y="183" text-anchor="middle">176</text>
  <text class="fig-note" x="123.2" y="144" text-anchor="middle">172.4 stored as 172</text>
  <path class="fig-line" d="M123.2 148 V158"/>
</svg>
```

```html figure=zero
<svg viewBox="0 0 300 198" role="img" aria-label="Two scales. Interval, degrees Celsius, from minus 20 to 40: zero is a point partway along, where water freezes, and colder temperatures lie below it. Ratio, rupees, from 0 to 120: zero is the start of the scale and means no money; bars from zero for 50 and 100 rupees, the second twice as long.">
  <style>.zero-heavy { stroke-width: 2; } .zero-bar { fill: var(--muted); fill-opacity: 0.5; }</style>
  <rect class="fig-box" x="8.5" y="8.5" width="283" height="78" rx="4"/>
  <text class="fig-text" x="16" y="26">Interval: °C</text>
  <text class="fig-note" x="20" y="44">colder</text>
  <text class="fig-note" x="112.67" y="44">0 °C: water freezes</text>
  <path class="fig-line" d="M20 60 H280"/>
  <text class="fig-note" x="20" y="78" text-anchor="middle">-20</text>
  <text class="fig-note" x="63.33" y="78" text-anchor="middle">-10</text>
  <text class="fig-note" x="106.67" y="78" text-anchor="middle">0</text>
  <text class="fig-note" x="150" y="78" text-anchor="middle">10</text>
  <text class="fig-note" x="193.33" y="78" text-anchor="middle">20</text>
  <text class="fig-note" x="236.67" y="78" text-anchor="middle">30</text>
  <text class="fig-note" x="280" y="78" text-anchor="middle">40</text>
  <path class="fig-line" d="M20 56 V64 M63.33 56 V64 M150 56 V64 M193.33 56 V64 M236.67 56 V64 M280 56 V64"/>
  <path class="fig-line fig-focus zero-heavy" d="M106.67 48 V68"/>
  <rect class="fig-box" x="8.5" y="94.5" width="283" height="96" rx="4"/>
  <text class="fig-text" x="16" y="112">Ratio: rupees</text>
  <rect class="zero-bar" x="20" y="120" width="108.33" height="8" data-value="50" data-dim="w"/>
  <text class="fig-note" x="132.33" y="127.5">50</text>
  <rect class="zero-bar" x="20" y="132" width="216.67" height="8" data-value="100" data-dim="w"/>
  <text class="fig-note" x="240.67" y="139.5">100</text>
  <path class="fig-line" d="M20 148 H280"/>
  <text class="fig-note" x="20" y="166" text-anchor="start">0</text>
  <text class="fig-note" x="63.33" y="166" text-anchor="middle">20</text>
  <text class="fig-note" x="106.67" y="166" text-anchor="middle">40</text>
  <text class="fig-note" x="150" y="166" text-anchor="middle">60</text>
  <text class="fig-note" x="193.33" y="166" text-anchor="middle">80</text>
  <text class="fig-note" x="236.67" y="166" text-anchor="middle">100</text>
  <text class="fig-note" x="280" y="166" text-anchor="middle">120</text>
  <path class="fig-line" d="M63.33 144 V152 M106.67 144 V152 M150 144 V152 M193.33 144 V152 M236.67 144 V152 M280 144 V152"/>
  <path class="fig-line fig-focus zero-heavy" d="M20 116 V156"/>
  <text class="fig-note" x="20" y="182">0 rupees: no money</text>
</svg>
```

```html figure=kelvin
<svg viewBox="0 0 300 206" role="img" aria-label="Two bars on a kelvin scale from 0 to 300. The bar for 10 degrees Celsius reaches 283.15 kelvin and the bar for 20 degrees Celsius reaches 293.15 kelvin, so they are almost the same length. Only the end of each bar, past 0 degrees Celsius at 273.15 kelvin, is highlighted: 10 units long and 20 units long. Below, the same two temperatures on three scales: Celsius 10 and 20, ratio 2; Fahrenheit 50 and 68, ratio 1.36; kelvin 283.15 and 293.15, ratio 1.035.">
  <style>.kelvin-celsius { fill: var(--accent); } .kelvin-dash { stroke-dasharray: 3 3; }</style>
  <text class="fig-text" x="8" y="41">10 °C</text>
  <rect class="fig-box" x="48" y="30" width="175.55" height="14" data-value="283.15" data-dim="w"/>
  <rect class="kelvin-celsius" x="217.35" y="30" width="6.2" height="14" data-value="10" data-dim="w"/>
  <text class="fig-note" x="227.55" y="41">283.15 K</text>
  <text class="fig-text" x="8" y="67">20 °C</text>
  <rect class="fig-box" x="48" y="56" width="181.75" height="14" data-value="293.15" data-dim="w"/>
  <rect class="kelvin-celsius" x="217.35" y="56" width="12.4" height="14" data-value="20" data-dim="w"/>
  <text class="fig-note" x="233.75" y="67">293.15 K</text>
  <path class="fig-line kelvin-dash" d="M217.35 22 V78"/>
  <text class="fig-note" x="217.35" y="16" text-anchor="middle">0 °C = 273.15 K</text>
  <path class="fig-line" d="M48 92 H234 M48 88 V96 M110 88 V96 M172 88 V96 M234 88 V96"/>
  <text class="fig-note" x="48" y="108" text-anchor="middle">0 K</text>
  <text class="fig-note" x="110" y="108" text-anchor="middle">100</text>
  <text class="fig-note" x="172" y="108" text-anchor="middle">200</text>
  <text class="fig-note" x="234" y="108" text-anchor="middle">300 K</text>
  <text class="fig-note" x="34" y="122">absolute zero</text>
  <text class="fig-note" x="136" y="144" text-anchor="middle">colder</text>
  <text class="fig-note" x="200" y="144" text-anchor="middle">warmer</text>
  <text class="fig-note" x="262" y="144" text-anchor="middle">ratio</text>
  <path class="fig-line" d="M40 150 H292"/>
  <text class="fig-text" x="48" y="166">°C</text>
  <text class="fig-note" x="136" y="166" text-anchor="middle">10</text>
  <text class="fig-note" x="200" y="166" text-anchor="middle">20</text>
  <text class="fig-text" x="262" y="166" text-anchor="middle">2</text>
  <text class="fig-text" x="48" y="182">°F</text>
  <text class="fig-note" x="136" y="182" text-anchor="middle">50</text>
  <text class="fig-note" x="200" y="182" text-anchor="middle">68</text>
  <text class="fig-text" x="262" y="182" text-anchor="middle">1.36</text>
  <text class="fig-text" x="48" y="198">K</text>
  <text class="fig-note" x="136" y="198" text-anchor="middle">283.15</text>
  <text class="fig-note" x="200" y="198" text-anchor="middle">293.15</text>
  <text class="fig-text" x="262" y="198" text-anchor="middle">1.035</text>
</svg>
```

```html figure=levels
<svg viewBox="0 0 300 128" role="img" aria-label="Four levels, each with one more block than the one before. Nominal allows same or different, and the mode. Ordinal adds more or less, and the median. Interval adds how much more, and the mean. Ratio adds twice as much, and no new average.">
  <style>.levels-new { fill: var(--accent); } .levels-old { fill: var(--muted); fill-opacity: 0.4; }</style>
  <text class="fig-note" x="114" y="16">allows</text>
  <text class="fig-note" x="236" y="16">average</text>
  <text class="fig-text" x="8" y="40">Nominal</text>
  <rect class="levels-new" x="66" y="30" width="9" height="12"/>
  <text class="fig-note" x="114" y="40">same or different</text>
  <text class="fig-note" x="236" y="40">mode</text>
  <text class="fig-text" x="8" y="66">Ordinal</text>
  <rect class="levels-old" x="66" y="56" width="9" height="12"/>
  <rect class="levels-new" x="77" y="56" width="9" height="12"/>
  <text class="fig-note" x="114" y="66">+ more or less</text>
  <text class="fig-note" x="236" y="66">+ median</text>
  <text class="fig-text" x="8" y="92">Interval</text>
  <rect class="levels-old" x="66" y="82" width="9" height="12"/>
  <rect class="levels-old" x="77" y="82" width="9" height="12"/>
  <rect class="levels-new" x="88" y="82" width="9" height="12"/>
  <text class="fig-note" x="114" y="92">+ how much more</text>
  <text class="fig-note" x="236" y="92">+ mean</text>
  <text class="fig-text" x="8" y="118">Ratio</text>
  <rect class="levels-old" x="66" y="108" width="9" height="12"/>
  <rect class="levels-old" x="77" y="108" width="9" height="12"/>
  <rect class="levels-old" x="88" y="108" width="9" height="12"/>
  <rect class="levels-new" x="99" y="108" width="9" height="12"/>
  <text class="fig-note" x="114" y="118">+ twice as much</text>
  <text class="fig-note" x="236" y="118">+ none</text>
</svg>
```

```html figure=share
<svg viewBox="0 0 300 146" role="img" aria-label="Two binary attributes, 20 rows each, a filled square for a 1. Symmetric, gender: half the rows are 1. Asymmetric, caviar bought: one row in 20 is 1. Two rows that are both 1 are alike in either case. Two rows that are both 0 are alike for the symmetric attribute and not alike for the asymmetric one, which is outlined.">
  <style>.share-one { fill: var(--fg); } .share-zero { fill: none; stroke: var(--muted); } .fig-text.share-bad { fill: var(--accent); }</style>
  <text class="fig-text" x="140" y="18" text-anchor="middle">Symmetric</text>
  <text class="fig-text" x="240" y="18" text-anchor="middle">Asymmetric</text>
  <text class="fig-note" x="140" y="34" text-anchor="middle">gender</text>
  <text class="fig-note" x="240" y="34" text-anchor="middle">caviar bought</text>
  <rect class="share-one" x="96" y="44" width="7" height="7"/>
  <rect class="share-zero" x="105" y="44" width="7" height="7"/>
  <rect class="share-zero" x="114" y="44" width="7" height="7"/>
  <rect class="share-one" x="123" y="44" width="7" height="7"/>
  <rect class="share-one" x="132" y="44" width="7" height="7"/>
  <rect class="share-zero" x="141" y="44" width="7" height="7"/>
  <rect class="share-zero" x="150" y="44" width="7" height="7"/>
  <rect class="share-one" x="159" y="44" width="7" height="7"/>
  <rect class="share-zero" x="168" y="44" width="7" height="7"/>
  <rect class="share-one" x="177" y="44" width="7" height="7"/>
  <rect class="share-zero" x="96" y="53" width="7" height="7"/>
  <rect class="share-one" x="105" y="53" width="7" height="7"/>
  <rect class="share-one" x="114" y="53" width="7" height="7"/>
  <rect class="share-zero" x="123" y="53" width="7" height="7"/>
  <rect class="share-zero" x="132" y="53" width="7" height="7"/>
  <rect class="share-one" x="141" y="53" width="7" height="7"/>
  <rect class="share-one" x="150" y="53" width="7" height="7"/>
  <rect class="share-zero" x="159" y="53" width="7" height="7"/>
  <rect class="share-one" x="168" y="53" width="7" height="7"/>
  <rect class="share-zero" x="177" y="53" width="7" height="7"/>
  <rect class="share-zero" x="196" y="44" width="7" height="7"/>
  <rect class="share-zero" x="205" y="44" width="7" height="7"/>
  <rect class="share-zero" x="214" y="44" width="7" height="7"/>
  <rect class="share-zero" x="223" y="44" width="7" height="7"/>
  <rect class="share-zero" x="232" y="44" width="7" height="7"/>
  <rect class="share-zero" x="241" y="44" width="7" height="7"/>
  <rect class="share-zero" x="250" y="44" width="7" height="7"/>
  <rect class="share-zero" x="259" y="44" width="7" height="7"/>
  <rect class="share-zero" x="268" y="44" width="7" height="7"/>
  <rect class="share-zero" x="277" y="44" width="7" height="7"/>
  <rect class="share-zero" x="196" y="53" width="7" height="7"/>
  <rect class="share-zero" x="205" y="53" width="7" height="7"/>
  <rect class="share-zero" x="214" y="53" width="7" height="7"/>
  <rect class="share-one" x="223" y="53" width="7" height="7"/>
  <rect class="share-zero" x="232" y="53" width="7" height="7"/>
  <rect class="share-zero" x="241" y="53" width="7" height="7"/>
  <rect class="share-zero" x="250" y="53" width="7" height="7"/>
  <rect class="share-zero" x="259" y="53" width="7" height="7"/>
  <rect class="share-zero" x="268" y="53" width="7" height="7"/>
  <rect class="share-zero" x="277" y="53" width="7" height="7"/>
  <text class="fig-note" x="8" y="56">filled = 1</text>
  <text class="fig-note" x="140" y="76" text-anchor="middle">half are 1</text>
  <text class="fig-note" x="240" y="76" text-anchor="middle">1 is rare</text>
  <path class="fig-line" d="M8 86 H292"/>
  <rect class="share-one" x="8" y="97" width="7" height="7"/>
  <rect class="share-one" x="17" y="97" width="7" height="7"/>
  <text class="fig-note" x="32" y="106">both 1</text>
  <rect class="share-zero" x="8" y="123" width="7" height="7"/>
  <rect class="share-zero" x="17" y="123" width="7" height="7"/>
  <text class="fig-note" x="32" y="132">both 0</text>
  <text class="fig-note" x="140" y="106" text-anchor="middle">alike</text>
  <text class="fig-note" x="240" y="106" text-anchor="middle">alike</text>
  <text class="fig-note" x="140" y="132" text-anchor="middle">alike</text>
  <text class="fig-text share-bad" x="240" y="132" text-anchor="middle">not alike</text>
  <rect class="fig-line fig-focus" x="204.3" y="118" width="71.4" height="20" rx="3"/>
</svg>
```

```html figure=baskets
<svg viewBox="0 0 300 180" role="img" aria-label="Two baskets from a shop of eight items. A holds tea, milk and eggs; B holds tea and jam. The items fall into four groups: both bought, tea, 1; A only, milk and eggs, 2; B only, jam, 1; neither, rice, salt, soap and caviar, 4, outlined. Simple matching spans all eight items: 5 of 8 agree, 0.625. Jaccard spans only the first four, leaving out the neither group: 1 of 4, 0.25.">
  <text class="fig-note" x="38" y="18" text-anchor="middle">tea</text>
  <text class="fig-note" x="70" y="18" text-anchor="middle">milk</text>
  <text class="fig-note" x="102" y="18" text-anchor="middle">eggs</text>
  <text class="fig-note" x="134" y="18" text-anchor="middle">jam</text>
  <text class="fig-note" x="166" y="18" text-anchor="middle">rice</text>
  <text class="fig-note" x="198" y="18" text-anchor="middle">salt</text>
  <text class="fig-note" x="230" y="18" text-anchor="middle">soap</text>
  <text class="fig-note" x="268" y="18" text-anchor="middle">caviar</text>
  <rect class="fig-box" x="22" y="26" width="268" height="40"/>
  <path class="fig-line" d="M22 46 H290 M54 26 V66 M118 26 V66 M150 26 V66"/>
  <text class="fig-text" x="8" y="40">A</text>
  <text class="fig-text" x="8" y="60">B</text>
  <text class="fig-text" x="38" y="40" text-anchor="middle">1</text>
  <text class="fig-text" x="38" y="60" text-anchor="middle">1</text>
  <text class="fig-text" x="70" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="70" y="60" text-anchor="middle">0</text>
  <text class="fig-text" x="102" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="102" y="60" text-anchor="middle">0</text>
  <text class="fig-note" x="134" y="40" text-anchor="middle">0</text>
  <text class="fig-text" x="134" y="60" text-anchor="middle">1</text>
  <text class="fig-note" x="166" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="166" y="60" text-anchor="middle">0</text>
  <text class="fig-note" x="198" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="198" y="60" text-anchor="middle">0</text>
  <text class="fig-note" x="230" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="230" y="60" text-anchor="middle">0</text>
  <text class="fig-note" x="268" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="268" y="60" text-anchor="middle">0</text>
  <rect class="fig-line fig-focus" x="151.5" y="27.5" width="137" height="37" rx="3"/>
  <path class="fig-line" d="M25 72 V76 H51 V72"/>
  <text class="fig-note" x="38" y="90" text-anchor="middle">both</text>
  <text class="fig-text" x="38" y="106" text-anchor="middle">1</text>
  <path class="fig-line" d="M57 72 V76 H115 V72"/>
  <text class="fig-note" x="86" y="90" text-anchor="middle">A only</text>
  <text class="fig-text" x="86" y="106" text-anchor="middle">2</text>
  <path class="fig-line" d="M121 72 V76 H147 V72"/>
  <text class="fig-note" x="134" y="90" text-anchor="middle">B only</text>
  <text class="fig-text" x="134" y="106" text-anchor="middle">1</text>
  <path class="fig-line" d="M153 72 V76 H287 V72"/>
  <text class="fig-note" x="220" y="90" text-anchor="middle">neither</text>
  <text class="fig-text" x="220" y="106" text-anchor="middle">4</text>
  <path class="fig-line" d="M22 116 V124 M22 120 H290 M290 116 V124"/>
  <text class="fig-note" x="22" y="138">simple matching: 5 / 8 = <tspan class="fig-text">0.625</tspan></text>
  <path class="fig-line" d="M22 150 V158 M22 154 H150 M150 150 V158"/>
  <text class="fig-note" x="22" y="172">Jaccard: 1 / 4 = <tspan class="fig-text">0.25</tspan></text>
</svg>
```

```html figure=bigshop
<svg viewBox="0 0 300 150" role="img" aria-label="Bars on a scale from 0 to 1 for the same two baskets. In a shop of 8 items, simple matching is 0.625 and Jaccard 0.25. In a shop of 2,000 items, simple matching is 0.9985, highlighted, almost 1, and Jaccard is still 0.25.">
  <style>.bigshop-bar { fill: var(--muted); fill-opacity: 0.5; } .bigshop-focus { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="16">8 items</text>
  <text class="fig-note" x="8" y="34">simple matching</text>
  <rect class="bigshop-bar" x="116" y="25" width="81.25" height="10" data-value="0.625" data-dim="w"/>
  <text class="fig-note" x="201.25" y="34">0.625</text>
  <text class="fig-note" x="8" y="52">Jaccard</text>
  <rect class="bigshop-bar" x="116" y="43" width="32.5" height="10" data-value="0.25" data-dim="w"/>
  <text class="fig-note" x="152.5" y="52">0.25</text>
  <text class="fig-text" x="8" y="78">2,000 items</text>
  <text class="fig-note" x="8" y="96">simple matching</text>
  <rect class="bigshop-focus" x="116" y="87" width="129.81" height="10" data-value="0.9985" data-dim="w"/>
  <text class="fig-text" x="249.81" y="96">0.9985</text>
  <text class="fig-note" x="8" y="114">Jaccard</text>
  <rect class="bigshop-bar" x="116" y="105" width="32.5" height="10" data-value="0.25" data-dim="w"/>
  <text class="fig-note" x="152.5" y="114">0.25</text>
  <path class="fig-line" d="M116 126 H246 M116 122 V130 M181 122 V130 M246 122 V130"/>
  <text class="fig-note" x="116" y="142" text-anchor="middle">0</text>
  <text class="fig-note" x="181" y="142" text-anchor="middle">0.5</text>
  <text class="fig-note" x="246" y="142" text-anchor="middle">1</text>
</svg>
```

```html figure=twobanks
<svg viewBox="0 0 300 104" role="img" aria-label="The column multiple accounts in two banks, 20 customers each, a filled square for a customer with several accounts. Bank 1: 3 of 20 say yes, so the attribute is asymmetric. Bank 2: 10 of 20 say yes, so it is symmetric.">
  <style>.twobanks-one { fill: var(--fg); } .twobanks-zero { fill: none; stroke: var(--muted); }</style>
  <text class="fig-note" x="8" y="14">filled: several accounts</text>
  <text class="fig-note" x="8" y="40">Bank 1</text>
  <rect class="twobanks-zero" x="64" y="26" width="8" height="8"/>
  <rect class="twobanks-zero" x="75" y="26" width="8" height="8"/>
  <rect class="twobanks-zero" x="86" y="26" width="8" height="8"/>
  <rect class="twobanks-zero" x="97" y="26" width="8" height="8"/>
  <rect class="twobanks-one" x="108" y="26" width="8" height="8"/>
  <rect class="twobanks-zero" x="119" y="26" width="8" height="8"/>
  <rect class="twobanks-zero" x="130" y="26" width="8" height="8"/>
  <rect class="twobanks-zero" x="141" y="26" width="8" height="8"/>
  <rect class="twobanks-zero" x="152" y="26" width="8" height="8"/>
  <rect class="twobanks-zero" x="163" y="26" width="8" height="8"/>
  <rect class="twobanks-zero" x="64" y="37" width="8" height="8"/>
  <rect class="twobanks-zero" x="75" y="37" width="8" height="8"/>
  <rect class="twobanks-one" x="86" y="37" width="8" height="8"/>
  <rect class="twobanks-zero" x="97" y="37" width="8" height="8"/>
  <rect class="twobanks-zero" x="108" y="37" width="8" height="8"/>
  <rect class="twobanks-zero" x="119" y="37" width="8" height="8"/>
  <rect class="twobanks-zero" x="130" y="37" width="8" height="8"/>
  <rect class="twobanks-one" x="141" y="37" width="8" height="8"/>
  <rect class="twobanks-zero" x="152" y="37" width="8" height="8"/>
  <rect class="twobanks-zero" x="163" y="37" width="8" height="8"/>
  <text class="fig-text" x="188" y="36">asymmetric</text>
  <text class="fig-note" x="188" y="50">yes: 3 of 20</text>
  <text class="fig-note" x="8" y="84">Bank 2</text>
  <rect class="twobanks-one" x="64" y="70" width="8" height="8"/>
  <rect class="twobanks-zero" x="75" y="70" width="8" height="8"/>
  <rect class="twobanks-one" x="86" y="70" width="8" height="8"/>
  <rect class="twobanks-one" x="97" y="70" width="8" height="8"/>
  <rect class="twobanks-zero" x="108" y="70" width="8" height="8"/>
  <rect class="twobanks-zero" x="119" y="70" width="8" height="8"/>
  <rect class="twobanks-one" x="130" y="70" width="8" height="8"/>
  <rect class="twobanks-zero" x="141" y="70" width="8" height="8"/>
  <rect class="twobanks-zero" x="152" y="70" width="8" height="8"/>
  <rect class="twobanks-one" x="163" y="70" width="8" height="8"/>
  <rect class="twobanks-one" x="64" y="81" width="8" height="8"/>
  <rect class="twobanks-one" x="75" y="81" width="8" height="8"/>
  <rect class="twobanks-zero" x="86" y="81" width="8" height="8"/>
  <rect class="twobanks-zero" x="97" y="81" width="8" height="8"/>
  <rect class="twobanks-one" x="108" y="81" width="8" height="8"/>
  <rect class="twobanks-one" x="119" y="81" width="8" height="8"/>
  <rect class="twobanks-zero" x="130" y="81" width="8" height="8"/>
  <rect class="twobanks-zero" x="141" y="81" width="8" height="8"/>
  <rect class="twobanks-one" x="152" y="81" width="8" height="8"/>
  <rect class="twobanks-zero" x="163" y="81" width="8" height="8"/>
  <text class="fig-text" x="188" y="80">symmetric</text>
  <text class="fig-note" x="188" y="94">yes: 10 of 20</text>
</svg>
```

```html figure=codes
<svg viewBox="0 0 300 104" role="img" aria-label="Eye colours coded on a number line: blue is 1, black is 2 and brown is 3. The distance from blue to black is 1, highlighted, and from blue to brown is 2, so the codes put blue nearer black than brown.">
  <style>.fig-text.codes-bad { fill: var(--accent); }</style>
  <path class="fig-line" d="M30 40 H270 M60 35 V45 M150 35 V45 M240 35 V45"/>
  <text class="fig-text" x="60" y="28" text-anchor="middle">blue = 1</text>
  <text class="fig-text" x="150" y="28" text-anchor="middle">black = 2</text>
  <text class="fig-text" x="240" y="28" text-anchor="middle">brown = 3</text>
  <path class="fig-line fig-focus" d="M60 50 V58 M60 54 H150 M150 50 V58"/>
  <text class="fig-text codes-bad" x="105" y="70" text-anchor="middle">distance 1</text>
  <path class="fig-line" d="M60 76 V84 M60 80 H240 M240 76 V84"/>
  <text class="fig-note" x="150" y="96" text-anchor="middle">distance 2</text>
</svg>
```

```html figure=grid
<svg viewBox="0 0 300 160" role="img" aria-label="A grid of two rows, discrete and continuous, and two columns, interval with an agreed zero and ratio with a true zero. Every cell has an example: discrete interval, calendar year; discrete ratio, children and tickets sold; continuous interval, temperature in degrees Celsius; continuous ratio, height, weight and elapsed time.">
  <text class="fig-text" x="134" y="18" text-anchor="middle">Interval</text>
  <text class="fig-text" x="242" y="18" text-anchor="middle">Ratio</text>
  <text class="fig-note" x="134" y="32" text-anchor="middle">agreed zero</text>
  <text class="fig-note" x="242" y="32" text-anchor="middle">true zero</text>
  <text class="fig-text" x="8" y="70">Discrete</text>
  <rect class="fig-box" x="84" y="40" width="100" height="52" rx="4"/>
  <text class="fig-note" x="134" y="70" text-anchor="middle">calendar year</text>
  <rect class="fig-box" x="192" y="40" width="100" height="52" rx="4"/>
  <text class="fig-note" x="242" y="63" text-anchor="middle">children</text>
  <text class="fig-note" x="242" y="77" text-anchor="middle">tickets sold</text>
  <text class="fig-text" x="8" y="130">Continuous</text>
  <rect class="fig-box" x="84" y="100" width="100" height="52" rx="4"/>
  <text class="fig-note" x="134" y="123" text-anchor="middle">temperature</text>
  <text class="fig-note" x="134" y="137" text-anchor="middle">in °C</text>
  <rect class="fig-box" x="192" y="100" width="100" height="52" rx="4"/>
  <text class="fig-note" x="242" y="116" text-anchor="middle">height</text>
  <text class="fig-note" x="242" y="130" text-anchor="middle">weight</text>
  <text class="fig-note" x="242" y="144" text-anchor="middle">elapsed time</text>
</svg>
```

```html figure=bank
<svg viewBox="0 0 300 216" role="img" aria-label="A bank table of three customers, C1, C2 and C3, listed column by column with each column's type under its name. Customer: C1, C2, C3; nominal, it only names the row. Service rating: 5, 2, 9; discrete and ordinal. Priority customer: yes, no, no; binary, asymmetric if priority customers are few. Card type: Platinum, Gold, Gold; ordinal. Credit score: 7.5, 8.2, 7; continuous, interval at most. Multiple accounts: yes, no, yes; binary, symmetric or asymmetric depending on the customers.">
  <style>.bank-one { fill: var(--fg); } .bank-zero { fill: none; stroke: var(--muted); }</style>
  <text class="fig-note" x="8" y="20">Customer</text>
  <text class="fig-text" x="8" y="34">nominal; only names the row</text>
  <text class="fig-note" x="166" y="20" text-anchor="middle">C1</text>
  <text class="fig-note" x="216" y="20" text-anchor="middle">C2</text>
  <text class="fig-note" x="266" y="20" text-anchor="middle">C3</text>
  <path class="fig-line" d="M8 42 H292"/>
  <text class="fig-note" x="8" y="54">Service rating</text>
  <text class="fig-text" x="8" y="68">discrete; ordinal</text>
  <text class="fig-note" x="166" y="54" text-anchor="middle">5</text>
  <text class="fig-note" x="216" y="54" text-anchor="middle">2</text>
  <text class="fig-note" x="266" y="54" text-anchor="middle">9</text>
  <path class="fig-line" d="M8 76 H292"/>
  <text class="fig-note" x="8" y="88">Priority customer</text>
  <text class="fig-text" x="8" y="102">binary; asymmetric if few</text>
  <rect class="bank-one" x="162" y="80" width="8" height="8"/>
  <rect class="bank-zero" x="212" y="80" width="8" height="8"/>
  <rect class="bank-zero" x="262" y="80" width="8" height="8"/>
  <path class="fig-line" d="M8 110 H292"/>
  <text class="fig-note" x="8" y="122">Card type</text>
  <text class="fig-text" x="8" y="136">ordinal</text>
  <text class="fig-note" x="166" y="122"><tspan x="166" text-anchor="middle">Platinum</tspan><tspan x="216" text-anchor="middle">Gold</tspan><tspan x="266" text-anchor="middle">Gold</tspan></text>
  <path class="fig-line" d="M8 144 H292"/>
  <text class="fig-note" x="8" y="156">Credit score</text>
  <text class="fig-text" x="8" y="170">continuous; interval at most</text>
  <text class="fig-note" x="166" y="156" text-anchor="middle">7.5</text>
  <text class="fig-note" x="216" y="156" text-anchor="middle">8.2</text>
  <text class="fig-note" x="266" y="156" text-anchor="middle">7</text>
  <path class="fig-line" d="M8 178 H292"/>
  <text class="fig-note" x="8" y="190">Multiple accounts</text>
  <text class="fig-text" x="8" y="204">binary; depends on customers</text>
  <rect class="bank-one" x="162" y="182" width="8" height="8"/>
  <rect class="bank-zero" x="212" y="182" width="8" height="8"/>
  <rect class="bank-one" x="262" y="182" width="8" height="8"/>
</svg>
```
