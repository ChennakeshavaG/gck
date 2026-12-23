## Figures

```html figure=classical
<svg viewBox="0 0 300 150" role="img" aria-label="Two step panels, each a sample space S of six die faces. Panel 1: the event odd number picks 1, 3 and 5, 3 of 6 outcomes, so P = 3/6 = 1/2. Panel 2: the event less than 5 picks 1, 2, 3 and 4, 4 of 6 outcomes, so P = 4/6 = 2/3.">
  <style>.classical-cell { fill: var(--surface); stroke: var(--line); } .classical-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .classical-frame { fill: none; stroke: var(--muted); }</style>
  <text class="fig-text" x="8" y="15">1  odd: 3 of 6</text>
  <text class="fig-text" x="292" y="15" text-anchor="end">P = 3/6 = 1/2</text>
  <rect class="classical-frame" x="8" y="24" width="284" height="44" rx="3"/>
  <text class="fig-note" x="284" y="50" text-anchor="end">S</text>
  <rect class="classical-pick" x="16" y="30" width="32" height="32" rx="3"/>
  <text class="fig-text" x="32" y="50" text-anchor="middle">1</text>
  <rect class="classical-cell" x="58" y="30" width="32" height="32" rx="3"/>
  <text class="fig-note" x="74" y="50" text-anchor="middle">2</text>
  <rect class="classical-pick" x="100" y="30" width="32" height="32" rx="3"/>
  <text class="fig-text" x="116" y="50" text-anchor="middle">3</text>
  <rect class="classical-cell" x="142" y="30" width="32" height="32" rx="3"/>
  <text class="fig-note" x="158" y="50" text-anchor="middle">4</text>
  <rect class="classical-pick" x="184" y="30" width="32" height="32" rx="3"/>
  <text class="fig-text" x="200" y="50" text-anchor="middle">5</text>
  <rect class="classical-cell" x="226" y="30" width="32" height="32" rx="3"/>
  <text class="fig-note" x="242" y="50" text-anchor="middle">6</text>
  <text class="fig-text" x="8" y="92">2  less than 5: 4 of 6</text>
  <text class="fig-text" x="292" y="92" text-anchor="end">P = 4/6 = 2/3</text>
  <rect class="classical-frame" x="8" y="101" width="284" height="44" rx="3"/>
  <text class="fig-note" x="284" y="127" text-anchor="end">S</text>
  <rect class="classical-pick" x="16" y="107" width="32" height="32" rx="3"/>
  <text class="fig-text" x="32" y="127" text-anchor="middle">1</text>
  <rect class="classical-pick" x="58" y="107" width="32" height="32" rx="3"/>
  <text class="fig-text" x="74" y="127" text-anchor="middle">2</text>
  <rect class="classical-pick" x="100" y="107" width="32" height="32" rx="3"/>
  <text class="fig-text" x="116" y="127" text-anchor="middle">3</text>
  <rect class="classical-pick" x="142" y="107" width="32" height="32" rx="3"/>
  <text class="fig-text" x="158" y="127" text-anchor="middle">4</text>
  <rect class="classical-cell" x="184" y="107" width="32" height="32" rx="3"/>
  <text class="fig-note" x="200" y="127" text-anchor="middle">5</text>
  <rect class="classical-cell" x="226" y="107" width="32" height="32" rx="3"/>
  <text class="fig-note" x="242" y="127" text-anchor="middle">6</text>
</svg>
```

```html figure=loaded
<svg viewBox="0 0 300 260" role="img" aria-label="Bar charts of 600 rolls of two dice. A fair die: faces 1 to 6 came up 108, 91, 104, 89, 114 and 94 times, scattered around the dashed line at 100, the count a chance of 1/6 gives; a 6 came up 94 times, 94/600 = 0.157. A loaded die: 97, 81, 92, 99, 84 and 147 times; a 6 came up 147 times, 147/600 = 0.245.">
  <style>.loaded-bar { fill: var(--muted); } .loaded-hi { fill: var(--accent); } .loaded-exp { stroke: var(--fg); stroke-dasharray: 5 3; fill: none; }</style>
  <text class="fig-text" x="8" y="15">fair die</text>
  <text class="fig-text" x="292" y="15" text-anchor="end">6: 94/600 = 0.157</text>
  <text class="fig-note" x="8" y="105">face</text>
  <text class="fig-note" x="8" y="119">rolls</text>
  <rect class="loaded-bar" x="52" y="43.4" width="26" height="48.6" data-value="108" data-dim="h"/>
  <text class="fig-note" x="65" y="105" text-anchor="middle">1</text>
  <text class="fig-note" x="65" y="119" text-anchor="middle">108</text>
  <rect class="loaded-bar" x="92" y="51.05" width="26" height="40.95" data-value="91" data-dim="h"/>
  <text class="fig-note" x="105" y="105" text-anchor="middle">2</text>
  <text class="fig-note" x="105" y="119" text-anchor="middle">91</text>
  <rect class="loaded-bar" x="132" y="45.2" width="26" height="46.8" data-value="104" data-dim="h"/>
  <text class="fig-note" x="145" y="105" text-anchor="middle">3</text>
  <text class="fig-note" x="145" y="119" text-anchor="middle">104</text>
  <rect class="loaded-bar" x="172" y="51.95" width="26" height="40.05" data-value="89" data-dim="h"/>
  <text class="fig-note" x="185" y="105" text-anchor="middle">4</text>
  <text class="fig-note" x="185" y="119" text-anchor="middle">89</text>
  <rect class="loaded-bar" x="212" y="40.7" width="26" height="51.3" data-value="114" data-dim="h"/>
  <text class="fig-note" x="225" y="105" text-anchor="middle">5</text>
  <text class="fig-note" x="225" y="119" text-anchor="middle">114</text>
  <rect class="loaded-hi" x="252" y="49.7" width="26" height="42.3" data-value="94" data-dim="h"/>
  <text class="fig-note" x="265" y="105" text-anchor="middle">6</text>
  <text class="fig-text" x="265" y="119" text-anchor="middle">94</text>
  <path class="fig-line" d="M44 92 H292"/>
  <path class="loaded-exp" d="M44 47 H292"/>
  <text class="fig-note" x="40" y="51" text-anchor="end">100</text>
  <text class="fig-text" x="8" y="147">loaded die</text>
  <text class="fig-text" x="292" y="147" text-anchor="end">6: 147/600 = 0.245</text>
  <text class="fig-note" x="8" y="237">face</text>
  <text class="fig-note" x="8" y="251">rolls</text>
  <rect class="loaded-bar" x="52" y="180.35" width="26" height="43.65" data-value="97" data-dim="h"/>
  <text class="fig-note" x="65" y="237" text-anchor="middle">1</text>
  <text class="fig-note" x="65" y="251" text-anchor="middle">97</text>
  <rect class="loaded-bar" x="92" y="187.55" width="26" height="36.45" data-value="81" data-dim="h"/>
  <text class="fig-note" x="105" y="237" text-anchor="middle">2</text>
  <text class="fig-note" x="105" y="251" text-anchor="middle">81</text>
  <rect class="loaded-bar" x="132" y="182.6" width="26" height="41.4" data-value="92" data-dim="h"/>
  <text class="fig-note" x="145" y="237" text-anchor="middle">3</text>
  <text class="fig-note" x="145" y="251" text-anchor="middle">92</text>
  <rect class="loaded-bar" x="172" y="179.45" width="26" height="44.55" data-value="99" data-dim="h"/>
  <text class="fig-note" x="185" y="237" text-anchor="middle">4</text>
  <text class="fig-note" x="185" y="251" text-anchor="middle">99</text>
  <rect class="loaded-bar" x="212" y="186.2" width="26" height="37.8" data-value="84" data-dim="h"/>
  <text class="fig-note" x="225" y="237" text-anchor="middle">5</text>
  <text class="fig-note" x="225" y="251" text-anchor="middle">84</text>
  <rect class="loaded-hi" x="252" y="157.85" width="26" height="66.15" data-value="147" data-dim="h"/>
  <text class="fig-note" x="265" y="237" text-anchor="middle">6</text>
  <text class="fig-text" x="265" y="251" text-anchor="middle">147</text>
  <path class="fig-line" d="M44 224 H292"/>
  <path class="loaded-exp" d="M44 179 H292"/>
  <text class="fig-note" x="40" y="183" text-anchor="end">100</text>
</svg>
```

```html figure=lln
<svg viewBox="0 0 300 196" role="img" aria-label="Three runs of 1000 simulated tosses of a fair coin, the fraction of heads after each toss, with tosses on a scale that steps by ten. The highlighted run starts with 5 heads in a row, a fraction of 1. All three runs swing widely over the first 10 tosses, then close in on the dashed line at the true probability 0.5, ending at 0.499, 0.533 and 0.473.">
  <style>.lln-run { fill: none; stroke: var(--muted); stroke-width: 1; } .lln-hi { fill: none; stroke: var(--accent); stroke-width: 1.5; } .lln-true { stroke: var(--fg); stroke-dasharray: 5 3; fill: none; }</style>
  <path class="fig-line" d="M44.0 150 H284.0"/>
  <path class="fig-line" d="M44.0 150 V30"/>
  <path class="fig-line" d="M44.0 150 V153"/>
  <text class="fig-note" x="44.0" y="164" text-anchor="middle">1</text>
  <path class="fig-line" d="M124.0 150 V153"/>
  <text class="fig-note" x="124.0" y="164" text-anchor="middle">10</text>
  <path class="fig-line" d="M204.0 150 V153"/>
  <text class="fig-note" x="204.0" y="164" text-anchor="middle">100</text>
  <path class="fig-line" d="M284.0 150 V153"/>
  <text class="fig-note" x="284.0" y="164" text-anchor="middle">1000</text>
  <text class="fig-note" x="164.0" y="180" text-anchor="middle">tosses</text>
  <text class="fig-note" x="38.0" y="154" text-anchor="end">0</text>
  <text class="fig-note" x="38.0" y="94.0" text-anchor="end">0.5</text>
  <text class="fig-note" x="38.0" y="34" text-anchor="end">1</text>
  <path class="lln-true" d="M44.0 90.0 H284.0"/>
  <path class="lln-run" d="M44.0 150.0 L68.1 150.0 L82.2 150.0 L92.2 150.0 L99.9 126.0 L106.3 130.0 L111.6 132.9 L116.2 135.0 L120.3 136.7 L124.0 138.0 L127.3 128.2 L130.3 120.0 L133.1 122.3 L135.7 124.3 L138.1 126.0 L140.3 120.0 L142.4 121.8 L144.4 116.7 L146.3 118.4 L148.1 114.0 L149.8 110.0 L151.4 111.8 L152.9 108.3 L155.8 102.0 L158.5 96.7 L161.0 96.2 L163.3 91.9 L165.5 91.8 L167.5 95.1 L169.5 94.9 L171.3 91.5 L173.0 91.5 L174.7 94.2 L176.3 96.7 L177.8 98.9 L179.9 97.2 L181.9 97.9 L183.9 96.4 L185.7 97.1 L187.4 97.7 L189.0 96.5 L190.6 95.3 L192.6 95.0 L194.5 91.6 L196.2 93.0 L197.9 92.9 L199.6 92.7 L201.1 92.6 L202.9 94.3 L204.7 92.4 L206.4 91.7 L207.9 92.1 L209.5 92.6 L211.2 94.4 L212.8 93.3 L214.4 92.2 L215.9 92.1 L217.6 91.6 L219.2 91.2 L220.8 90.7 L222.4 89.3 L224.0 88.7 L225.6 87.4 L227.2 86.0 L228.8 84.7 L230.4 83.8 L232.0 84.6 L233.5 84.9 L235.1 82.9 L236.7 83.9 L238.3 83.7 L239.8 83.6 L241.3 82.8 L242.9 84.1 L244.4 85.5 L246.0 85.9 L247.5 86.9 L249.1 87.0 L250.7 87.0 L252.2 87.6 L253.7 87.7 L255.2 87.7 L256.8 88.0 L258.4 88.5 L259.9 87.1 L261.5 87.8 L263.0 87.5 L264.6 87.7 L266.1 88.8 L267.7 88.6 L269.2 88.3 L270.7 87.9 L272.2 87.9 L273.8 87.7 L275.3 86.8 L276.8 86.1 L278.3 86.4 L279.8 86.0 L281.4 85.8 L282.9 85.9 L284.0 86.0"/>
  <path class="lln-run" d="M44.0 150.0 L68.1 150.0 L82.2 150.0 L92.2 120.0 L99.9 102.0 L106.3 110.0 L111.6 98.6 L116.2 90.0 L120.3 96.7 L124.0 90.0 L127.3 95.5 L130.3 90.0 L133.1 85.4 L135.7 90.0 L138.1 94.0 L140.3 90.0 L142.4 93.5 L144.4 96.7 L146.3 99.5 L148.1 102.0 L149.8 104.3 L151.4 100.9 L152.9 103.0 L155.8 102.0 L158.5 101.1 L161.0 104.5 L163.3 103.5 L165.5 99.1 L167.5 102.0 L169.5 104.6 L171.3 103.8 L173.0 103.2 L174.7 102.6 L176.3 102.0 L177.8 101.5 L179.9 97.2 L181.9 95.7 L183.9 94.3 L185.7 95.1 L187.4 93.9 L189.0 90.9 L190.6 90.0 L192.6 90.0 L194.5 91.6 L196.2 93.0 L197.9 92.9 L199.6 91.4 L201.1 92.6 L202.9 91.9 L204.7 91.2 L206.4 90.6 L207.9 90.0 L209.5 88.5 L211.2 89.5 L212.8 89.5 L214.4 87.8 L215.9 89.6 L217.6 90.8 L219.2 91.2 L220.8 91.5 L222.4 92.8 L224.0 94.0 L225.6 93.9 L227.2 94.6 L228.8 92.4 L230.4 92.2 L232.0 93.2 L233.5 94.1 L235.1 92.7 L236.7 92.8 L238.3 91.3 L239.8 90.9 L241.3 91.0 L242.9 91.2 L244.4 91.5 L246.0 91.6 L247.5 91.7 L249.1 92.0 L250.7 92.3 L252.2 93.6 L253.7 94.0 L255.2 93.4 L256.8 93.8 L258.4 93.8 L259.9 93.4 L261.5 94.0 L263.0 94.1 L264.6 94.2 L266.1 94.0 L267.7 93.7 L269.2 94.3 L270.7 93.9 L272.2 94.0 L273.8 94.1 L275.3 94.8 L276.8 94.1 L278.3 93.7 L279.8 93.6 L281.4 93.2 L282.9 93.5 L284.0 93.2"/>
  <path class="lln-hi" d="M44.0 30.0 L68.1 30.0 L82.2 30.0 L92.2 30.0 L99.9 30.0 L106.3 50.0 L111.6 64.3 L116.2 60.0 L120.3 56.7 L124.0 66.0 L127.3 73.6 L130.3 80.0 L133.1 76.2 L135.7 81.4 L138.1 86.0 L140.3 90.0 L142.4 86.5 L144.4 83.3 L146.3 80.5 L148.1 84.0 L149.8 87.1 L151.4 90.0 L152.9 92.6 L155.8 87.6 L158.5 83.3 L161.0 79.7 L163.3 80.3 L165.5 84.5 L167.5 81.4 L169.5 78.6 L171.3 82.3 L173.0 82.7 L174.7 85.8 L176.3 88.7 L177.8 91.3 L179.9 92.4 L181.9 93.4 L183.9 92.1 L185.7 95.1 L187.4 95.8 L189.0 96.5 L190.6 95.3 L192.6 95.0 L194.5 94.7 L196.2 97.5 L197.9 97.1 L199.6 98.2 L201.1 99.1 L202.9 98.0 L204.7 97.1 L206.4 96.2 L207.9 95.4 L209.5 94.6 L211.2 93.4 L212.8 92.3 L214.4 93.1 L215.9 93.0 L217.6 92.4 L219.2 91.9 L220.8 90.7 L222.4 91.4 L224.0 90.7 L225.6 89.4 L227.2 89.7 L228.8 89.4 L230.4 89.4 L232.0 87.9 L233.5 87.4 L235.1 88.3 L236.7 88.6 L238.3 88.2 L239.8 87.9 L241.3 88.6 L242.9 88.8 L244.4 90.0 L246.0 91.3 L247.5 91.0 L249.1 91.0 L250.7 90.5 L252.2 90.9 L253.7 89.7 L255.2 89.6 L256.8 90.7 L258.4 90.3 L259.9 89.0 L261.5 89.7 L263.0 89.2 L264.6 89.2 L266.1 89.4 L267.7 89.7 L269.2 89.2 L270.7 88.9 L272.2 88.9 L273.8 89.1 L275.3 89.8 L276.8 89.6 L278.3 89.9 L279.8 90.7 L281.4 90.6 L282.9 90.4 L284.0 90.1"/>
  <text class="fig-text" x="105.9" y="26">5 heads in a row: 5/5</text>
  <text class="fig-text" x="284.0" y="80.0" text-anchor="end">true 0.5</text>
</svg>
```

```html figure=axioms
<svg viewBox="0 0 300 174" role="img" aria-label="Two step panels on the six faces of a die. Axiom 1: the event S holds all six faces, 6 of 6, so P(S) = 1. Axiom 3: E1 = 1, 2 and E2 = 5 share no face, so P(E1 or E2) = 2/6 + 1/6 = 3/6, the same as counting the 3 faces 1, 2 and 5.">
  <style>.axioms-cell { fill: var(--surface); stroke: var(--line); } .axioms-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .axioms-frame { fill: none; stroke: var(--muted); }</style>
  <text class="fig-text" x="8" y="15">axiom 1: S, 6 of 6</text>
  <text class="fig-text" x="292" y="15" text-anchor="end">P(S) = 1</text>
  <rect class="axioms-frame" x="8" y="24" width="284" height="44" rx="3"/>
  <text class="fig-note" x="284" y="50" text-anchor="end">S</text>
  <rect class="axioms-pick" x="16" y="30" width="32" height="32" rx="3"/>
  <text class="fig-text" x="32" y="50" text-anchor="middle">1</text>
  <rect class="axioms-pick" x="58" y="30" width="32" height="32" rx="3"/>
  <text class="fig-text" x="74" y="50" text-anchor="middle">2</text>
  <rect class="axioms-pick" x="100" y="30" width="32" height="32" rx="3"/>
  <text class="fig-text" x="116" y="50" text-anchor="middle">3</text>
  <rect class="axioms-pick" x="142" y="30" width="32" height="32" rx="3"/>
  <text class="fig-text" x="158" y="50" text-anchor="middle">4</text>
  <rect class="axioms-pick" x="184" y="30" width="32" height="32" rx="3"/>
  <text class="fig-text" x="200" y="50" text-anchor="middle">5</text>
  <rect class="axioms-pick" x="226" y="30" width="32" height="32" rx="3"/>
  <text class="fig-text" x="242" y="50" text-anchor="middle">6</text>
  <text class="fig-text" x="8" y="92">axiom 3: no face shared</text>
  <text class="fig-text" x="292" y="92" text-anchor="end">2/6 + 1/6 = 3/6</text>
  <rect class="axioms-frame" x="8" y="101" width="284" height="44" rx="3"/>
  <text class="fig-note" x="284" y="127" text-anchor="end">S</text>
  <rect class="axioms-pick" x="16" y="107" width="32" height="32" rx="3"/>
  <text class="fig-text" x="32" y="127" text-anchor="middle">1</text>
  <rect class="axioms-pick" x="58" y="107" width="32" height="32" rx="3"/>
  <text class="fig-text" x="74" y="127" text-anchor="middle">2</text>
  <rect class="axioms-cell" x="100" y="107" width="32" height="32" rx="3"/>
  <text class="fig-note" x="116" y="127" text-anchor="middle">3</text>
  <rect class="axioms-cell" x="142" y="107" width="32" height="32" rx="3"/>
  <text class="fig-note" x="158" y="127" text-anchor="middle">4</text>
  <rect class="axioms-pick" x="184" y="107" width="32" height="32" rx="3"/>
  <text class="fig-text" x="200" y="127" text-anchor="middle">5</text>
  <rect class="axioms-cell" x="226" y="107" width="32" height="32" rx="3"/>
  <text class="fig-note" x="242" y="127" text-anchor="middle">6</text>
  <path class="fig-line" d="M16 153 H90 M16 149 V153 M90 149 V153"/>
  <text class="fig-note" x="53" y="166" text-anchor="middle">E1</text>
  <path class="fig-line" d="M184 153 H216 M184 149 V153 M216 149 V153"/>
  <text class="fig-note" x="200" y="166" text-anchor="middle">E2</text>
</svg>
```

```html figure=scale
<svg viewBox="0 0 300 128" role="img" aria-label="A line from 0 to 1. At 0, a 7 on one die: impossible. At 1/6, a 6. At 1/2, an odd number: as likely as not. At 2/3, less than 5. At 1, a face from 1 to 6: certain.">
  <style>.scale-ev { stroke: var(--accent); stroke-width: 1.5; } .scale-axis { stroke: var(--fg); }</style>
  <text class="fig-note" x="16" y="18">impossible</text>
  <text class="fig-note" x="150" y="18" text-anchor="middle">as likely as not</text>
  <text class="fig-note" x="284" y="18" text-anchor="end">certain</text>
  <path class="scale-axis" d="M24 46 H276"/>
  <path class="scale-ev" d="M24.0 38 V54"/>
  <text class="fig-text" x="24.0" y="68" text-anchor="middle">0</text>
  <path class="scale-ev" d="M66.0 38 V54"/>
  <text class="fig-text" x="66.0" y="68" text-anchor="middle">1/6</text>
  <path class="scale-ev" d="M150.0 38 V54"/>
  <text class="fig-text" x="150.0" y="68" text-anchor="middle">1/2</text>
  <path class="scale-ev" d="M192.0 38 V54"/>
  <text class="fig-text" x="192.0" y="68" text-anchor="middle">2/3</text>
  <path class="scale-ev" d="M276.0 38 V54"/>
  <text class="fig-text" x="276.0" y="68" text-anchor="middle">1</text>
  <text class="fig-note" x="24.0" y="84" text-anchor="middle">a 7</text>
  <text class="fig-note" x="66.0" y="84" text-anchor="middle">a 6</text>
  <text class="fig-note" x="150.0" y="84" text-anchor="middle">odd</text>
  <text class="fig-note" x="192.0" y="100" text-anchor="middle">less than 5</text>
  <text class="fig-note" x="284.0" y="84" text-anchor="end">1 to 6</text>
  <text class="fig-note" x="150" y="122" text-anchor="middle">further right: more likely</text>
</svg>
```

```html figure=addition
<svg viewBox="0 0 300 380" role="img" aria-label="Three step panels of one Venn diagram of a die. A, odd, holds 1, 3 and 5; B, less than 5, holds 1, 2, 3 and 4; they overlap in 1 and 3; 6 lies outside both. Step 1: P(A) = 3/6. Step 2: adding P(B) = 4/6 gives 7/6, because 1 and 3 are counted twice. Step 3: taking away the overlap, 2/6, gives 5/6, each of the five faces 1 to 5 counted once.">
  <style>.addition-frame { fill: none; stroke: var(--muted); } .addition-off { fill: none; stroke: var(--muted); } .addition-on { fill: none; stroke: var(--accent); stroke-width: 1.5; } .addition-acc { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="15">1  P(A) = 3/6</text>
  <text class="fig-note" x="292" y="15" text-anchor="end">A odd, B less than 5</text>
  <rect class="addition-frame" x="8" y="24" width="284" height="92" rx="3"/>
  <text class="fig-note" x="284" y="40" text-anchor="end">S</text>
  <circle class="addition-on" cx="126" cy="66" r="34"/>
  <circle class="addition-off" cx="174" cy="66" r="34"/>
  <text class="fig-note" x="91" y="40" text-anchor="end">A</text>
  <text class="fig-note" x="209" y="40">B</text>
  <text class="fig-text" x="106" y="70" text-anchor="middle">5</text>
  <text class="fig-text" x="150" y="62" text-anchor="middle">1</text>
  <text class="fig-text" x="150" y="80" text-anchor="middle">3</text>
  <text class="fig-note" x="192" y="62" text-anchor="middle">2</text>
  <text class="fig-note" x="192" y="80" text-anchor="middle">4</text>
  <text class="fig-note" x="44" y="70" text-anchor="middle">6</text>
  <text class="fig-text" x="8" y="143">2  add P(B) = 4/6: 7/6</text>
  <text class="fig-note" x="292" y="143" text-anchor="end">more than 1</text>
  <rect class="addition-frame" x="8" y="152" width="284" height="92" rx="3"/>
  <text class="fig-note" x="284" y="168" text-anchor="end">S</text>
  <circle class="addition-on" cx="126" cy="194" r="34"/>
  <circle class="addition-on" cx="174" cy="194" r="34"/>
  <text class="fig-note" x="91" y="168" text-anchor="end">A</text>
  <text class="fig-note" x="209" y="168">B</text>
  <text class="fig-text" x="106" y="198" text-anchor="middle">5</text>
  <text class="fig-text addition-acc" x="150" y="190" text-anchor="middle">1</text>
  <text class="fig-text addition-acc" x="150" y="208" text-anchor="middle">3</text>
  <text class="fig-text" x="192" y="190" text-anchor="middle">2</text>
  <text class="fig-text" x="192" y="208" text-anchor="middle">4</text>
  <text class="fig-note" x="44" y="198" text-anchor="middle">6</text>
  <text class="fig-text addition-acc" x="150" y="238" text-anchor="middle">counted twice</text>
  <text class="fig-text" x="8" y="271">3  minus overlap 2/6: 5/6</text>
  <text class="fig-note" x="292" y="271" text-anchor="end">5 of 6</text>
  <rect class="addition-frame" x="8" y="280" width="284" height="92" rx="3"/>
  <text class="fig-note" x="284" y="296" text-anchor="end">S</text>
  <circle class="addition-on" cx="126" cy="322" r="34"/>
  <circle class="addition-on" cx="174" cy="322" r="34"/>
  <text class="fig-note" x="91" y="296" text-anchor="end">A</text>
  <text class="fig-note" x="209" y="296">B</text>
  <text class="fig-text" x="106" y="326" text-anchor="middle">5</text>
  <text class="fig-text" x="150" y="318" text-anchor="middle">1</text>
  <text class="fig-text" x="150" y="336" text-anchor="middle">3</text>
  <text class="fig-text" x="192" y="318" text-anchor="middle">2</text>
  <text class="fig-text" x="192" y="336" text-anchor="middle">4</text>
  <text class="fig-note" x="44" y="326" text-anchor="middle">6</text>
  <text class="fig-note addition-acc" x="150" y="366" text-anchor="middle">counted once</text>
</svg>
```

```html figure=complement
<svg viewBox="0 0 300 124" role="img" aria-label="A Venn diagram of a die. The event A, a 6, is a circle holding 6. The faces 1 to 5 lie outside it: the complement of A. P(A) = 1/6, so the complement has probability 1 − 1/6 = 5/6.">
  <style>.complement-frame { fill: none; stroke: var(--muted); } .complement-on { fill: none; stroke: var(--accent); stroke-width: 1.5; } .complement-brace { fill: none; stroke: var(--fg); }</style>
  <text class="fig-text" x="8" y="15">not a 6: 1 − 1/6 = 5/6</text>
  <rect class="complement-frame" x="8" y="24" width="284" height="92" rx="3"/>
  <text class="fig-note" x="284" y="40" text-anchor="end">S</text>
  <circle class="complement-on" cx="236" cy="70" r="26"/>
  <text class="fig-text" x="236" y="74" text-anchor="middle">6</text>
  <text class="fig-note" x="204" y="48" text-anchor="end">A</text>
  <text class="fig-text" x="40" y="64" text-anchor="middle">1</text>
  <text class="fig-text" x="72" y="64" text-anchor="middle">2</text>
  <text class="fig-text" x="104" y="64" text-anchor="middle">3</text>
  <text class="fig-text" x="136" y="64" text-anchor="middle">4</text>
  <text class="fig-text" x="168" y="64" text-anchor="middle">5</text>
  <path class="complement-brace" d="M34 74 V78 H174 V74"/>
  <text class="fig-note" x="104.0" y="94" text-anchor="middle">complement of A</text>
</svg>
```

```html figure=exactlyone
<svg viewBox="0 0 300 160" role="img" aria-label="A Venn diagram of two services with a probability in each of its four regions: internet only 0.1, both 0.5, television only 0.3, neither 0.1. The two only regions are shaded: exactly one service, 0.1 + 0.3 = 0.4.">
  <style>.exactlyone-frame { fill: none; stroke: var(--muted); } .exactlyone-circle { fill: none; stroke: var(--fg); stroke-width: 1.5; } .exactlyone-shade { fill: var(--accent); fill-opacity: 0.16; fill-rule: evenodd; } .exactlyone-acc { fill: var(--accent); }</style>
  <text class="fig-text exactlyone-acc" x="8" y="15">exactly one: 0.1 + 0.3 = 0.4</text>
  <path class="exactlyone-shade" d="M68 88 A50 50 0 1 1 168 88 A50 50 0 1 1 68 88 Z M132 88 A50 50 0 1 1 232 88 A50 50 0 1 1 132 88 Z"/>
  <rect class="exactlyone-frame" x="8" y="24" width="284" height="128" rx="3"/>
  <circle class="exactlyone-circle" cx="118" cy="88" r="50"/>
  <circle class="exactlyone-circle" cx="182" cy="88" r="50"/>
  <text class="fig-note" x="76" y="46" text-anchor="end">internet</text>
  <text class="fig-note" x="284" y="46" text-anchor="end">television</text>
  <text class="fig-text" x="100" y="92" text-anchor="middle">0.1</text>
  <text class="fig-note" x="150" y="82" text-anchor="middle">both</text>
  <text class="fig-text" x="150" y="98" text-anchor="middle">0.5</text>
  <text class="fig-text" x="200" y="92" text-anchor="middle">0.3</text>
  <text class="fig-note" x="16" y="144">neither 0.1</text>
  <text class="fig-note" x="284" y="144" text-anchor="end">S</text>
</svg>
```
