## Figures

```html figure=clean
<svg viewBox="0 0 300 340" role="img" aria-label="One sentence through six steps. The flick is NOT boring, I enjoyed it! loses its comma and exclamation mark, becomes lower case, and is split into eight tokens. The, is, i and it are dropped. Flick becomes film. Boring becomes bore and enjoyed becomes enjoy. Four tokens are left: film, not, bore, enjoy.">
  <style>.clean-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .clean-bar { fill: var(--accent); } .clean-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .clean-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .clean-pt { fill: var(--muted); } .clean-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; }</style>
  <text class="fig-note" x="8.0" y="16.0">the text</text>
  <text class="fig-text" x="8.0" y="34.0">The flick is NOT boring, I enjoyed it!</text>
  <text class="fig-note" x="8.0" y="62.0">1 special characters out</text>
  <text class="fig-text" x="8.0" y="80.0">The flick is NOT boring I enjoyed it</text>
  <text class="fig-note" x="8.0" y="108.0">2 one case</text>
  <text class="fig-text" x="8.0" y="126.0">the flick is not boring i enjoyed it</text>
  <text class="fig-note" x="8.0" y="154.0">3 split into tokens</text>
  <rect class="clean-soft" x="8.0" y="161.0" width="27.8" height="19.0"/>
  <text class="fig-text" x="21.9" y="174.5" text-anchor="middle">the</text>
  <rect class="clean-soft" x="38.8" y="161.0" width="41.0" height="19.0"/>
  <text class="fig-text" x="59.3" y="174.5" text-anchor="middle">flick</text>
  <rect class="clean-soft" x="82.8" y="161.0" width="21.2" height="19.0"/>
  <text class="fig-text" x="93.4" y="174.5" text-anchor="middle">is</text>
  <rect class="clean-soft" x="107.0" y="161.0" width="27.8" height="19.0"/>
  <text class="fig-text" x="120.9" y="174.5" text-anchor="middle">not</text>
  <rect class="clean-soft" x="137.8" y="161.0" width="47.6" height="19.0"/>
  <text class="fig-text" x="161.6" y="174.5" text-anchor="middle">boring</text>
  <rect class="clean-soft" x="188.4" y="161.0" width="14.6" height="19.0"/>
  <text class="fig-text" x="195.7" y="174.5" text-anchor="middle">i</text>
  <rect class="clean-soft" x="206.0" y="161.0" width="54.2" height="19.0"/>
  <text class="fig-text" x="233.1" y="174.5" text-anchor="middle">enjoyed</text>
  <rect class="clean-soft" x="263.2" y="161.0" width="21.2" height="19.0"/>
  <text class="fig-text" x="273.8" y="174.5" text-anchor="middle">it</text>
  <text class="fig-note" x="8.0" y="204.0">4 stop words out</text>
  <rect class="clean-old" x="8.0" y="211.0" width="27.8" height="19.0"/>
  <rect class="clean-soft" x="38.8" y="211.0" width="41.0" height="19.0"/>
  <text class="fig-text" x="59.3" y="224.5" text-anchor="middle">flick</text>
  <rect class="clean-old" x="82.8" y="211.0" width="21.2" height="19.0"/>
  <rect class="clean-soft" x="107.0" y="211.0" width="27.8" height="19.0"/>
  <text class="fig-text" x="120.9" y="224.5" text-anchor="middle">not</text>
  <rect class="clean-soft" x="137.8" y="211.0" width="47.6" height="19.0"/>
  <text class="fig-text" x="161.6" y="224.5" text-anchor="middle">boring</text>
  <rect class="clean-old" x="188.4" y="211.0" width="14.6" height="19.0"/>
  <rect class="clean-soft" x="206.0" y="211.0" width="54.2" height="19.0"/>
  <text class="fig-text" x="233.1" y="224.5" text-anchor="middle">enjoyed</text>
  <rect class="clean-old" x="263.2" y="211.0" width="21.2" height="19.0"/>
  <text class="fig-note" x="8.0" y="254.0">5 one word for one thing</text>
  <rect class="clean-old" x="8.0" y="261.0" width="27.8" height="19.0"/>
  <rect class="clean-hot" x="38.8" y="261.0" width="41.0" height="19.0"/>
  <text class="fig-text" x="59.3" y="274.5" text-anchor="middle">film</text>
  <rect class="clean-old" x="82.8" y="261.0" width="21.2" height="19.0"/>
  <rect class="clean-soft" x="107.0" y="261.0" width="27.8" height="19.0"/>
  <text class="fig-text" x="120.9" y="274.5" text-anchor="middle">not</text>
  <rect class="clean-soft" x="137.8" y="261.0" width="47.6" height="19.0"/>
  <text class="fig-text" x="161.6" y="274.5" text-anchor="middle">boring</text>
  <rect class="clean-old" x="188.4" y="261.0" width="14.6" height="19.0"/>
  <rect class="clean-soft" x="206.0" y="261.0" width="54.2" height="19.0"/>
  <text class="fig-text" x="233.1" y="274.5" text-anchor="middle">enjoyed</text>
  <rect class="clean-old" x="263.2" y="261.0" width="21.2" height="19.0"/>
  <text class="fig-note" x="8.0" y="304.0">6 cut to the stem</text>
  <rect class="clean-old" x="8.0" y="311.0" width="27.8" height="19.0"/>
  <rect class="clean-soft" x="38.8" y="311.0" width="41.0" height="19.0"/>
  <text class="fig-text" x="59.3" y="324.5" text-anchor="middle">film</text>
  <rect class="clean-old" x="82.8" y="311.0" width="21.2" height="19.0"/>
  <rect class="clean-soft" x="107.0" y="311.0" width="27.8" height="19.0"/>
  <text class="fig-text" x="120.9" y="324.5" text-anchor="middle">not</text>
  <rect class="clean-hot" x="137.8" y="311.0" width="47.6" height="19.0"/>
  <text class="fig-text" x="161.6" y="324.5" text-anchor="middle">bore</text>
  <rect class="clean-old" x="188.4" y="311.0" width="14.6" height="19.0"/>
  <rect class="clean-hot" x="206.0" y="311.0" width="54.2" height="19.0"/>
  <text class="fig-text" x="233.1" y="324.5" text-anchor="middle">enjoy</text>
  <rect class="clean-old" x="263.2" y="311.0" width="21.2" height="19.0"/>
</svg>
```

```html figure=count
<svg viewBox="0 0 300 332" role="img" aria-label="A film review of 66 words with the counted words marked, above the six features. Excellent, lovely and delight are positive: x1 is 3. Predictable and dull are negative: x2 is 2. The word no is there: x3 is 1. I, me and you: x4 is 3. No exclamation mark: x5 is 0. The natural log of 66 words: x6 is 4.19.">
  <style>.count-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .count-bar { fill: var(--accent); } .count-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .count-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .count-pt { fill: var(--muted); } .count-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; }</style>
  <path class="count-soft" d="M8.0 22.5 H14.6"/>
  <text class="fig-note" x="8.0" y="18.0"><tspan class="fig-text">I</tspan> saw this film on a Sunday evening. The</text>
  <rect class="count-soft" x="203.5" y="27.0" width="17.2" height="15.0"/>
  <rect class="count-old" x="58.3" y="27.0" width="76.6" height="15.0"/>
  <text class="fig-note" x="8.0" y="38.0">plot is <tspan class="fig-text">predictable</tspan>, there is <tspan class="fig-text">no</tspan> twist at</text>
  <rect class="count-old" x="216.7" y="47.0" width="30.4" height="15.0"/>
  <text class="fig-note" x="8.0" y="58.0">the end, and the middle hour is <tspan class="fig-text">dull</tspan>. So</text>
  <path class="count-soft" d="M146.6 82.5 H159.8"/>
  <text class="fig-note" x="8.0" y="78.0">why did it stay with <tspan class="fig-text">me</tspan>? The acting is</text>
  <rect class="count-hot" x="170.5" y="87.0" width="43.6" height="15.0"/>
  <rect class="count-hot" x="5.5" y="87.0" width="63.4" height="15.0"/>
  <text class="fig-note" x="8.0" y="98.0"><tspan class="fig-text">excellent</tspan>, the songs are <tspan class="fig-text">lovely</tspan>, and the</text>
  <rect class="count-hot" x="163.9" y="107.0" width="50.2" height="15.0"/>
  <text class="fig-note" x="8.0" y="118.0">scenes by the sea are a <tspan class="fig-text">delight</tspan>. The story</text>
  <text class="fig-note" x="8.0" y="138.0">follows two brothers who open a tea shop.</text>
  <path class="count-soft" d="M100.4 162.5 H120.2"/>
  <text class="fig-note" x="8.0" y="158.0">See it before <tspan class="fig-text">you</tspan> read about it.</text>
  <rect class="count-hot" x="11.5" y="187.0" width="27.2" height="15.0"/>
  <text class="fig-text" x="18.0" y="198.0">x1</text>
  <text class="fig-note" x="56.0" y="198.0">positive words</text>
  <text class="fig-text" x="284.0" y="198.0" text-anchor="end">3</text>
  <path class="fig-line" d="M8 206 H292"/>
  <rect class="count-old" x="11.5" y="211.0" width="27.2" height="15.0"/>
  <text class="fig-text" x="18.0" y="222.0">x2</text>
  <text class="fig-note" x="56.0" y="222.0">negative words</text>
  <text class="fig-text" x="284.0" y="222.0" text-anchor="end">2</text>
  <path class="fig-line" d="M8 230 H292"/>
  <rect class="count-soft" x="11.5" y="235.0" width="27.2" height="15.0"/>
  <text class="fig-text" x="18.0" y="246.0">x3</text>
  <text class="fig-note" x="56.0" y="246.0">&quot;no&quot; is there</text>
  <text class="fig-text" x="284.0" y="246.0" text-anchor="end">1</text>
  <path class="fig-line" d="M8 254 H292"/>
  <path class="count-soft" d="M18.0 274.5 H31.2"/>
  <text class="fig-text" x="18.0" y="270.0">x4</text>
  <text class="fig-note" x="56.0" y="270.0">I, me, you</text>
  <text class="fig-text" x="284.0" y="270.0" text-anchor="end">3</text>
  <path class="fig-line" d="M8 278 H292"/>
  <text class="fig-text" x="18.0" y="294.0">x5</text>
  <text class="fig-note" x="56.0" y="294.0">&quot;!&quot; is there</text>
  <text class="fig-text" x="284.0" y="294.0" text-anchor="end">0</text>
  <path class="fig-line" d="M8 302 H292"/>
  <text class="fig-text" x="18.0" y="318.0">x6</text>
  <text class="fig-note" x="56.0" y="318.0">ln of 66 words</text>
  <text class="fig-text" x="284.0" y="318.0" text-anchor="end">4.19</text>
</svg>
```

```html figure=bars
<svg viewBox="0 0 300 348" role="img" aria-label="Seven bars laid end to end: constant 0.1, three positive words 7.5, two negative words -10, the word no -1.2, three pronouns 1.5, no exclamation mark 0, log of the length 2.93. They end at z = 0.833. Below, h is 0.697 on a track from 0 to 1, on the positive side of 0.5.">
  <style>.bars-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .bars-bar { fill: var(--accent); } .bars-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .bars-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .bars-pt { fill: var(--muted); } .bars-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; }</style>
  <path class="bars-old" d="M153 22 V260"/>
  <text class="fig-note" x="153.0" y="16.0" text-anchor="middle">0</text>
  <text class="fig-note" x="8.0" y="41.0">constant</text>
  <rect class="bars-ring" x="153.0" y="28.0" width="1.2" height="18.0"/>
  <text class="fig-note" x="292.0" y="41.0" text-anchor="end">0.1</text>
  <path class="bars-soft" d="M154.2 46 V58"/>
  <text class="fig-note" x="8.0" y="71.0">3 positive</text>
  <rect class="bars-ring" x="154.2" y="58.0" width="90.0" height="18.0" data-value="7.500" data-dim="w"/>
  <text class="fig-note" x="292.0" y="71.0" text-anchor="end">7.5</text>
  <path class="bars-soft" d="M244.2 76 V88"/>
  <text class="fig-note" x="8.0" y="101.0">2 negative</text>
  <rect class="bars-pt" x="124.2" y="88.0" width="120.0" height="18.0" data-value="10.000" data-dim="w"/>
  <text class="fig-note" x="292.0" y="101.0" text-anchor="end">-10</text>
  <path class="bars-soft" d="M124.2 106 V118"/>
  <text class="fig-note" x="8.0" y="131.0">has &quot;no&quot;</text>
  <rect class="bars-pt" x="109.8" y="118.0" width="14.4" height="18.0"/>
  <text class="fig-note" x="292.0" y="131.0" text-anchor="end">-1.2</text>
  <path class="bars-soft" d="M109.8 136 V148"/>
  <text class="fig-note" x="8.0" y="161.0">3 pronouns</text>
  <rect class="bars-ring" x="109.8" y="148.0" width="18.0" height="18.0"/>
  <text class="fig-note" x="292.0" y="161.0" text-anchor="end">1.5</text>
  <path class="bars-soft" d="M127.8 166 V178"/>
  <text class="fig-note" x="8.0" y="191.0">no &quot;!&quot;</text>
  <text class="fig-note" x="292.0" y="191.0" text-anchor="end">0</text>
  <path class="bars-soft" d="M127.8 178 V208"/>
  <text class="fig-note" x="8.0" y="221.0">ln of 66</text>
  <rect class="bars-ring" x="127.8" y="208.0" width="35.2" height="18.0"/>
  <text class="fig-note" x="292.0" y="221.0" text-anchor="end">2.93</text>
  <path class="bars-soft" d="M163.0 226 V238"/>
  <text class="fig-text" x="8.0" y="251.0">sum z</text>
  <rect class="bars-bar" x="153.0" y="238.0" width="10.0" height="18.0"/>
  <text class="fig-text" x="292.0" y="251.0" text-anchor="end">0.833</text>
  <path class="bars-soft" d="M84 300 H280"/>
  <path class="bars-soft" d="M84 295 V305"/>
  <text class="fig-note" x="84.0" y="320.0" text-anchor="middle">0</text>
  <path class="bars-soft" d="M182.0 295 V305"/>
  <text class="fig-note" x="182.0" y="320.0" text-anchor="middle">0.5</text>
  <path class="bars-soft" d="M280 295 V305"/>
  <text class="fig-note" x="280.0" y="320.0" text-anchor="middle">1</text>
  <text class="fig-text" x="8.0" y="304.0">h</text>
  <circle class="bars-bar" cx="220.6" cy="300" r="5"/>
  <text class="fig-text" x="220.6" y="289.0" text-anchor="middle">0.697</text>
  <text class="fig-note" x="133.0" y="338.0" text-anchor="middle">negative</text>
  <text class="fig-note" x="231.0" y="338.0" text-anchor="middle">positive</text>
</svg>
```

```html figure=roots
<svg viewBox="0 0 300 290" role="img" aria-label="Four words on the left: computer, computing, computed, computation. Stemming sends all four to one token, comput. Lemmatization gives three: computer stays, computing and computed become compute, computation stays.">
  <style>.roots-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .roots-bar { fill: var(--accent); } .roots-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .roots-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .roots-pt { fill: var(--muted); } .roots-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; }</style>
  <defs><marker id="roots-tip" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 Z"/></marker></defs>
  <text class="fig-text" x="8.0" y="20.0">stemming: one token</text>
  <text class="fig-note" x="8.0" y="50.0">computer</text>
  <text class="fig-note" x="8.0" y="76.0">computing</text>
  <text class="fig-note" x="8.0" y="102.0">computed</text>
  <text class="fig-note" x="8.0" y="128.0">computation</text>
  <rect id="roots-8-0-box" class="roots-hot" x="190" y="74.0" width="55.6" height="22"/>
  <text class="fig-text" x="198.0" y="89.0">comput</text>
  <path class="fig-line" d="M90 46 L190 81.6" marker-end="url(#roots-tip)" data-to="roots-8-0-box"/>
  <path class="fig-line" d="M90 72 L190 83.9" marker-end="url(#roots-tip)" data-to="roots-8-0-box"/>
  <path class="fig-line" d="M90 98 L190 86.1" marker-end="url(#roots-tip)" data-to="roots-8-0-box"/>
  <path class="fig-line" d="M90 124 L190 88.4" marker-end="url(#roots-tip)" data-to="roots-8-0-box"/>
  <text class="fig-text" x="8.0" y="170.0">lemmatization: three tokens</text>
  <text class="fig-note" x="8.0" y="200.0">computer</text>
  <text class="fig-note" x="8.0" y="226.0">computing</text>
  <text class="fig-note" x="8.0" y="252.0">computed</text>
  <text class="fig-note" x="8.0" y="278.0">computation</text>
  <rect id="roots-158-0-box" class="roots-hot" x="190" y="185.0" width="68.8" height="22"/>
  <text class="fig-text" x="198.0" y="200.0">computer</text>
  <rect id="roots-158-1-box" class="roots-hot" x="190" y="224.0" width="62.2" height="22"/>
  <text class="fig-text" x="198.0" y="239.0">compute</text>
  <rect id="roots-158-2-box" class="roots-hot" x="190" y="263.0" width="88.6" height="22"/>
  <text class="fig-text" x="198.0" y="278.0">computation</text>
  <path class="fig-line" d="M90 196 L190 196.0" marker-end="url(#roots-tip)" data-to="roots-158-0-box"/>
  <path class="fig-line" d="M90 222 L190 232.7" marker-end="url(#roots-tip)" data-to="roots-158-1-box"/>
  <path class="fig-line" d="M90 248 L190 237.3" marker-end="url(#roots-tip)" data-to="roots-158-1-box"/>
  <path class="fig-line" d="M90 274 L190 274.0" marker-end="url(#roots-tip)" data-to="roots-158-2-box"/>
</svg>
```
