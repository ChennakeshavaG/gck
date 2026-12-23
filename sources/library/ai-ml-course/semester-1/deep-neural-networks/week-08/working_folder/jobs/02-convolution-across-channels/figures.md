## Figures

```html figure=depth
<svg viewBox="0 0 300 262" role="img" aria-label="A colour image as three channels, red, green and blue, each a 5 by 5 grid. One filter is three 3 by 3 slices, one beside each channel. Each slice multiplies its own channel and gives a partial map of 3 by 3. The three partial maps are added, a bias b is added, and the result is one feature map.">
<style>.depth-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .depth-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-opacity: 0.6; } .depth-win { fill: none; stroke: var(--accent); stroke-width: 1.5; } .depth-k { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); stroke-width: 1.5; } .depth-kg { fill: none; stroke: var(--accent); stroke-opacity: 0.6; } .depth-group { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; } .depth-sum { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .depth-out { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); stroke-width: 1.5; }</style>
<defs><marker id="depth-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-note" x="48" y="18">input</text>
<text class="fig-text" x="125.5" y="18" text-anchor="middle">one filter</text>
<text class="fig-note" x="176" y="18">partial maps</text>
<text class="fig-note" x="8" y="55">red</text>
<g data-count="25"><rect class="depth-hi" x="48.5" y="28.5" width="9" height="9" data-item/><rect class="depth-hi" x="57.5" y="28.5" width="9" height="9" data-item/><rect class="depth-hi" x="66.5" y="28.5" width="9" height="9" data-item/><rect class="depth-cell" x="75.5" y="28.5" width="9" height="9" data-item/><rect class="depth-cell" x="84.5" y="28.5" width="9" height="9" data-item/><rect class="depth-hi" x="48.5" y="37.5" width="9" height="9" data-item/><rect class="depth-hi" x="57.5" y="37.5" width="9" height="9" data-item/><rect class="depth-hi" x="66.5" y="37.5" width="9" height="9" data-item/><rect class="depth-cell" x="75.5" y="37.5" width="9" height="9" data-item/><rect class="depth-cell" x="84.5" y="37.5" width="9" height="9" data-item/><rect class="depth-hi" x="48.5" y="46.5" width="9" height="9" data-item/><rect class="depth-hi" x="57.5" y="46.5" width="9" height="9" data-item/><rect class="depth-hi" x="66.5" y="46.5" width="9" height="9" data-item/><rect class="depth-cell" x="75.5" y="46.5" width="9" height="9" data-item/><rect class="depth-cell" x="84.5" y="46.5" width="9" height="9" data-item/><rect class="depth-cell" x="48.5" y="55.5" width="9" height="9" data-item/><rect class="depth-cell" x="57.5" y="55.5" width="9" height="9" data-item/><rect class="depth-cell" x="66.5" y="55.5" width="9" height="9" data-item/><rect class="depth-cell" x="75.5" y="55.5" width="9" height="9" data-item/><rect class="depth-cell" x="84.5" y="55.5" width="9" height="9" data-item/><rect class="depth-cell" x="48.5" y="64.5" width="9" height="9" data-item/><rect class="depth-cell" x="57.5" y="64.5" width="9" height="9" data-item/><rect class="depth-cell" x="66.5" y="64.5" width="9" height="9" data-item/><rect class="depth-cell" x="75.5" y="64.5" width="9" height="9" data-item/><rect class="depth-cell" x="84.5" y="64.5" width="9" height="9" data-item/></g>
<rect class="depth-win" x="48.5" y="28.5" width="27" height="27"/>
<rect class="depth-k" x="112.5" y="37.5" width="27" height="27"/>
<path class="depth-kg" d="M121.5 37.5 V64.5 M130.5 37.5 V64.5 M112.5 46.5 H139.5 M112.5 55.5 H139.5"/>
<path class="fig-line" d="M146 51 H173.5" marker-end="url(#depth-arrow)"/>
<g data-count="9"><rect class="depth-hi" x="176.5" y="37.5" width="9" height="9" data-item/><rect class="depth-cell" x="185.5" y="37.5" width="9" height="9" data-item/><rect class="depth-cell" x="194.5" y="37.5" width="9" height="9" data-item/><rect class="depth-cell" x="176.5" y="46.5" width="9" height="9" data-item/><rect class="depth-cell" x="185.5" y="46.5" width="9" height="9" data-item/><rect class="depth-cell" x="194.5" y="46.5" width="9" height="9" data-item/><rect class="depth-cell" x="176.5" y="55.5" width="9" height="9" data-item/><rect class="depth-cell" x="185.5" y="55.5" width="9" height="9" data-item/><rect class="depth-cell" x="194.5" y="55.5" width="9" height="9" data-item/></g>
<text class="fig-note" x="8" y="117">green</text>
<g data-count="25"><rect class="depth-hi" x="48.5" y="90.5" width="9" height="9" data-item/><rect class="depth-hi" x="57.5" y="90.5" width="9" height="9" data-item/><rect class="depth-hi" x="66.5" y="90.5" width="9" height="9" data-item/><rect class="depth-cell" x="75.5" y="90.5" width="9" height="9" data-item/><rect class="depth-cell" x="84.5" y="90.5" width="9" height="9" data-item/><rect class="depth-hi" x="48.5" y="99.5" width="9" height="9" data-item/><rect class="depth-hi" x="57.5" y="99.5" width="9" height="9" data-item/><rect class="depth-hi" x="66.5" y="99.5" width="9" height="9" data-item/><rect class="depth-cell" x="75.5" y="99.5" width="9" height="9" data-item/><rect class="depth-cell" x="84.5" y="99.5" width="9" height="9" data-item/><rect class="depth-hi" x="48.5" y="108.5" width="9" height="9" data-item/><rect class="depth-hi" x="57.5" y="108.5" width="9" height="9" data-item/><rect class="depth-hi" x="66.5" y="108.5" width="9" height="9" data-item/><rect class="depth-cell" x="75.5" y="108.5" width="9" height="9" data-item/><rect class="depth-cell" x="84.5" y="108.5" width="9" height="9" data-item/><rect class="depth-cell" x="48.5" y="117.5" width="9" height="9" data-item/><rect class="depth-cell" x="57.5" y="117.5" width="9" height="9" data-item/><rect class="depth-cell" x="66.5" y="117.5" width="9" height="9" data-item/><rect class="depth-cell" x="75.5" y="117.5" width="9" height="9" data-item/><rect class="depth-cell" x="84.5" y="117.5" width="9" height="9" data-item/><rect class="depth-cell" x="48.5" y="126.5" width="9" height="9" data-item/><rect class="depth-cell" x="57.5" y="126.5" width="9" height="9" data-item/><rect class="depth-cell" x="66.5" y="126.5" width="9" height="9" data-item/><rect class="depth-cell" x="75.5" y="126.5" width="9" height="9" data-item/><rect class="depth-cell" x="84.5" y="126.5" width="9" height="9" data-item/></g>
<rect class="depth-win" x="48.5" y="90.5" width="27" height="27"/>
<rect class="depth-k" x="112.5" y="99.5" width="27" height="27"/>
<path class="depth-kg" d="M121.5 99.5 V126.5 M130.5 99.5 V126.5 M112.5 108.5 H139.5 M112.5 117.5 H139.5"/>
<path class="fig-line" d="M146 113 H173.5" marker-end="url(#depth-arrow)"/>
<g data-count="9"><rect class="depth-hi" x="176.5" y="99.5" width="9" height="9" data-item/><rect class="depth-cell" x="185.5" y="99.5" width="9" height="9" data-item/><rect class="depth-cell" x="194.5" y="99.5" width="9" height="9" data-item/><rect class="depth-cell" x="176.5" y="108.5" width="9" height="9" data-item/><rect class="depth-cell" x="185.5" y="108.5" width="9" height="9" data-item/><rect class="depth-cell" x="194.5" y="108.5" width="9" height="9" data-item/><rect class="depth-cell" x="176.5" y="117.5" width="9" height="9" data-item/><rect class="depth-cell" x="185.5" y="117.5" width="9" height="9" data-item/><rect class="depth-cell" x="194.5" y="117.5" width="9" height="9" data-item/></g>
<text class="fig-note" x="8" y="179">blue</text>
<g data-count="25"><rect class="depth-hi" x="48.5" y="152.5" width="9" height="9" data-item/><rect class="depth-hi" x="57.5" y="152.5" width="9" height="9" data-item/><rect class="depth-hi" x="66.5" y="152.5" width="9" height="9" data-item/><rect class="depth-cell" x="75.5" y="152.5" width="9" height="9" data-item/><rect class="depth-cell" x="84.5" y="152.5" width="9" height="9" data-item/><rect class="depth-hi" x="48.5" y="161.5" width="9" height="9" data-item/><rect class="depth-hi" x="57.5" y="161.5" width="9" height="9" data-item/><rect class="depth-hi" x="66.5" y="161.5" width="9" height="9" data-item/><rect class="depth-cell" x="75.5" y="161.5" width="9" height="9" data-item/><rect class="depth-cell" x="84.5" y="161.5" width="9" height="9" data-item/><rect class="depth-hi" x="48.5" y="170.5" width="9" height="9" data-item/><rect class="depth-hi" x="57.5" y="170.5" width="9" height="9" data-item/><rect class="depth-hi" x="66.5" y="170.5" width="9" height="9" data-item/><rect class="depth-cell" x="75.5" y="170.5" width="9" height="9" data-item/><rect class="depth-cell" x="84.5" y="170.5" width="9" height="9" data-item/><rect class="depth-cell" x="48.5" y="179.5" width="9" height="9" data-item/><rect class="depth-cell" x="57.5" y="179.5" width="9" height="9" data-item/><rect class="depth-cell" x="66.5" y="179.5" width="9" height="9" data-item/><rect class="depth-cell" x="75.5" y="179.5" width="9" height="9" data-item/><rect class="depth-cell" x="84.5" y="179.5" width="9" height="9" data-item/><rect class="depth-cell" x="48.5" y="188.5" width="9" height="9" data-item/><rect class="depth-cell" x="57.5" y="188.5" width="9" height="9" data-item/><rect class="depth-cell" x="66.5" y="188.5" width="9" height="9" data-item/><rect class="depth-cell" x="75.5" y="188.5" width="9" height="9" data-item/><rect class="depth-cell" x="84.5" y="188.5" width="9" height="9" data-item/></g>
<rect class="depth-win" x="48.5" y="152.5" width="27" height="27"/>
<rect class="depth-k" x="112.5" y="161.5" width="27" height="27"/>
<path class="depth-kg" d="M121.5 161.5 V188.5 M130.5 161.5 V188.5 M112.5 170.5 H139.5 M112.5 179.5 H139.5"/>
<path class="fig-line" d="M146 175 H173.5" marker-end="url(#depth-arrow)"/>
<g data-count="9"><rect class="depth-hi" x="176.5" y="161.5" width="9" height="9" data-item/><rect class="depth-cell" x="185.5" y="161.5" width="9" height="9" data-item/><rect class="depth-cell" x="194.5" y="161.5" width="9" height="9" data-item/><rect class="depth-cell" x="176.5" y="170.5" width="9" height="9" data-item/><rect class="depth-cell" x="185.5" y="170.5" width="9" height="9" data-item/><rect class="depth-cell" x="194.5" y="170.5" width="9" height="9" data-item/><rect class="depth-cell" x="176.5" y="179.5" width="9" height="9" data-item/><rect class="depth-cell" x="185.5" y="179.5" width="9" height="9" data-item/><rect class="depth-cell" x="194.5" y="179.5" width="9" height="9" data-item/></g>
<rect class="depth-group" x="106.5" y="31.5" width="39" height="164" rx="4"/>
<circle class="depth-sum" id="depth-sumc" cx="246" cy="112.5" r="12"/>
<text class="fig-text" x="246" y="117" text-anchor="middle">+</text>
<path class="fig-line" d="M207 50.5 L239.6 102.3" marker-end="url(#depth-arrow)"/>
<path class="fig-line" d="M207 112.5 L234.0 112.5" marker-end="url(#depth-arrow)"/>
<path class="fig-line" d="M207 174.5 L239.6 122.7" marker-end="url(#depth-arrow)"/>
<text class="fig-text" x="264" y="116.5">+ b</text>
<path class="fig-line" d="M246 124.5 V207.5" marker-end="url(#depth-arrow)"/>
<g data-count="9"><rect class="depth-out" x="232.5" y="210.5" width="9" height="9" data-item/><rect class="depth-cell" x="241.5" y="210.5" width="9" height="9" data-item/><rect class="depth-cell" x="250.5" y="210.5" width="9" height="9" data-item/><rect class="depth-cell" x="232.5" y="219.5" width="9" height="9" data-item/><rect class="depth-cell" x="241.5" y="219.5" width="9" height="9" data-item/><rect class="depth-cell" x="250.5" y="219.5" width="9" height="9" data-item/><rect class="depth-cell" x="232.5" y="228.5" width="9" height="9" data-item/><rect class="depth-cell" x="241.5" y="228.5" width="9" height="9" data-item/><rect class="depth-cell" x="250.5" y="228.5" width="9" height="9" data-item/></g>
<text class="fig-text" x="246" y="254" text-anchor="middle">one feature map</text>
</svg>
```

```html figure=worked
<svg viewBox="0 0 300 384" role="img" aria-label="Step 1: channel 1 is 1 2 3 0, 4 5 6 1, 7 8 9 2, 0 1 2 3, with the top left 3 by 3 window outlined. Slice 1 is 1 0 minus 1 in every row. The window gives 1 plus 4 plus 7 minus 3 minus 6 minus 9, which is minus 6. Step 2: channel 2 is a checkerboard of 0 and 1. Slice 2 is a plus shape of 1s. The window gives 1 plus 1 plus 1 plus 1, which is 4. Step 3: the partial maps minus 6, 12, minus 6, 8 and 4, 0, 0, 4 are added, with bias 0, giving minus 2, 12, minus 6, 12. The top left value is minus 6 plus 4 plus 0, which is minus 2.">
<style>.worked-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .worked-hi { fill: var(--muted); fill-opacity: 0.14; stroke: var(--muted); stroke-opacity: 0.6; } .worked-win { fill: none; stroke: var(--accent); stroke-width: 1.5; } .worked-k { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-opacity: 0.8; } .worked-res { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
<defs><marker id="worked-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-text" x="8" y="16">1. channel 1</text>
<g data-count="16"><rect class="worked-hi" x="8.5" y="26.5" width="20" height="20" data-item/><rect class="worked-hi" x="28.5" y="26.5" width="20" height="20" data-item/><rect class="worked-hi" x="48.5" y="26.5" width="20" height="20" data-item/><rect class="worked-cell" x="68.5" y="26.5" width="20" height="20" data-item/><rect class="worked-hi" x="8.5" y="46.5" width="20" height="20" data-item/><rect class="worked-hi" x="28.5" y="46.5" width="20" height="20" data-item/><rect class="worked-hi" x="48.5" y="46.5" width="20" height="20" data-item/><rect class="worked-cell" x="68.5" y="46.5" width="20" height="20" data-item/><rect class="worked-hi" x="8.5" y="66.5" width="20" height="20" data-item/><rect class="worked-hi" x="28.5" y="66.5" width="20" height="20" data-item/><rect class="worked-hi" x="48.5" y="66.5" width="20" height="20" data-item/><rect class="worked-cell" x="68.5" y="66.5" width="20" height="20" data-item/><rect class="worked-cell" x="8.5" y="86.5" width="20" height="20" data-item/><rect class="worked-cell" x="28.5" y="86.5" width="20" height="20" data-item/><rect class="worked-cell" x="48.5" y="86.5" width="20" height="20" data-item/><rect class="worked-cell" x="68.5" y="86.5" width="20" height="20" data-item/></g>
<text class="fig-text" x="18.5" y="40.5" text-anchor="middle">1</text>
<text class="fig-text" x="38.5" y="40.5" text-anchor="middle">2</text>
<text class="fig-text" x="58.5" y="40.5" text-anchor="middle">3</text>
<text class="fig-note" x="78.5" y="40.5" text-anchor="middle">0</text>
<text class="fig-text" x="18.5" y="60.5" text-anchor="middle">4</text>
<text class="fig-text" x="38.5" y="60.5" text-anchor="middle">5</text>
<text class="fig-text" x="58.5" y="60.5" text-anchor="middle">6</text>
<text class="fig-note" x="78.5" y="60.5" text-anchor="middle">1</text>
<text class="fig-text" x="18.5" y="80.5" text-anchor="middle">7</text>
<text class="fig-text" x="38.5" y="80.5" text-anchor="middle">8</text>
<text class="fig-text" x="58.5" y="80.5" text-anchor="middle">9</text>
<text class="fig-note" x="78.5" y="80.5" text-anchor="middle">2</text>
<text class="fig-note" x="18.5" y="100.5" text-anchor="middle">0</text>
<text class="fig-note" x="38.5" y="100.5" text-anchor="middle">1</text>
<text class="fig-note" x="58.5" y="100.5" text-anchor="middle">2</text>
<text class="fig-note" x="78.5" y="100.5" text-anchor="middle">3</text>
<rect class="worked-win" x="8.5" y="26.5" width="60" height="60"/>
<g data-count="9"><rect class="worked-k" x="112.5" y="36.5" width="20" height="20" data-item/><rect class="worked-k" x="132.5" y="36.5" width="20" height="20" data-item/><rect class="worked-k" x="152.5" y="36.5" width="20" height="20" data-item/><rect class="worked-k" x="112.5" y="56.5" width="20" height="20" data-item/><rect class="worked-k" x="132.5" y="56.5" width="20" height="20" data-item/><rect class="worked-k" x="152.5" y="56.5" width="20" height="20" data-item/><rect class="worked-k" x="112.5" y="76.5" width="20" height="20" data-item/><rect class="worked-k" x="132.5" y="76.5" width="20" height="20" data-item/><rect class="worked-k" x="152.5" y="76.5" width="20" height="20" data-item/></g>
<text class="fig-text" x="122.5" y="50.5" text-anchor="middle">1</text>
<text class="fig-text" x="142.5" y="50.5" text-anchor="middle">0</text>
<text class="fig-text" x="162.5" y="50.5" text-anchor="middle">−1</text>
<text class="fig-text" x="122.5" y="70.5" text-anchor="middle">1</text>
<text class="fig-text" x="142.5" y="70.5" text-anchor="middle">0</text>
<text class="fig-text" x="162.5" y="70.5" text-anchor="middle">−1</text>
<text class="fig-text" x="122.5" y="90.5" text-anchor="middle">1</text>
<text class="fig-text" x="142.5" y="90.5" text-anchor="middle">0</text>
<text class="fig-text" x="162.5" y="90.5" text-anchor="middle">−1</text>
<path class="fig-line" d="M180 66 H207.5" marker-end="url(#worked-arrow)" data-to="worked-r1"/>
<rect class="worked-res" id="worked-r1" x="210.5" y="50.5" width="36" height="32"/>
<text class="fig-text" x="228.5" y="71" text-anchor="middle">−6</text>
<text class="fig-note" x="8" y="124">(1 + 4 + 7) − (3 + 6 + 9) = −6</text>
<text class="fig-text" x="8" y="150">2. channel 2</text>
<g data-count="16"><rect class="worked-hi" x="8.5" y="160.5" width="20" height="20" data-item/><rect class="worked-hi" x="28.5" y="160.5" width="20" height="20" data-item/><rect class="worked-hi" x="48.5" y="160.5" width="20" height="20" data-item/><rect class="worked-cell" x="68.5" y="160.5" width="20" height="20" data-item/><rect class="worked-hi" x="8.5" y="180.5" width="20" height="20" data-item/><rect class="worked-hi" x="28.5" y="180.5" width="20" height="20" data-item/><rect class="worked-hi" x="48.5" y="180.5" width="20" height="20" data-item/><rect class="worked-cell" x="68.5" y="180.5" width="20" height="20" data-item/><rect class="worked-hi" x="8.5" y="200.5" width="20" height="20" data-item/><rect class="worked-hi" x="28.5" y="200.5" width="20" height="20" data-item/><rect class="worked-hi" x="48.5" y="200.5" width="20" height="20" data-item/><rect class="worked-cell" x="68.5" y="200.5" width="20" height="20" data-item/><rect class="worked-cell" x="8.5" y="220.5" width="20" height="20" data-item/><rect class="worked-cell" x="28.5" y="220.5" width="20" height="20" data-item/><rect class="worked-cell" x="48.5" y="220.5" width="20" height="20" data-item/><rect class="worked-cell" x="68.5" y="220.5" width="20" height="20" data-item/></g>
<text class="fig-text" x="18.5" y="174.5" text-anchor="middle">0</text>
<text class="fig-text" x="38.5" y="174.5" text-anchor="middle">1</text>
<text class="fig-text" x="58.5" y="174.5" text-anchor="middle">0</text>
<text class="fig-note" x="78.5" y="174.5" text-anchor="middle">1</text>
<text class="fig-text" x="18.5" y="194.5" text-anchor="middle">1</text>
<text class="fig-text" x="38.5" y="194.5" text-anchor="middle">0</text>
<text class="fig-text" x="58.5" y="194.5" text-anchor="middle">1</text>
<text class="fig-note" x="78.5" y="194.5" text-anchor="middle">0</text>
<text class="fig-text" x="18.5" y="214.5" text-anchor="middle">0</text>
<text class="fig-text" x="38.5" y="214.5" text-anchor="middle">1</text>
<text class="fig-text" x="58.5" y="214.5" text-anchor="middle">0</text>
<text class="fig-note" x="78.5" y="214.5" text-anchor="middle">1</text>
<text class="fig-note" x="18.5" y="234.5" text-anchor="middle">1</text>
<text class="fig-note" x="38.5" y="234.5" text-anchor="middle">0</text>
<text class="fig-note" x="58.5" y="234.5" text-anchor="middle">1</text>
<text class="fig-note" x="78.5" y="234.5" text-anchor="middle">0</text>
<rect class="worked-win" x="8.5" y="160.5" width="60" height="60"/>
<g data-count="9"><rect class="worked-k" x="112.5" y="170.5" width="20" height="20" data-item/><rect class="worked-k" x="132.5" y="170.5" width="20" height="20" data-item/><rect class="worked-k" x="152.5" y="170.5" width="20" height="20" data-item/><rect class="worked-k" x="112.5" y="190.5" width="20" height="20" data-item/><rect class="worked-k" x="132.5" y="190.5" width="20" height="20" data-item/><rect class="worked-k" x="152.5" y="190.5" width="20" height="20" data-item/><rect class="worked-k" x="112.5" y="210.5" width="20" height="20" data-item/><rect class="worked-k" x="132.5" y="210.5" width="20" height="20" data-item/><rect class="worked-k" x="152.5" y="210.5" width="20" height="20" data-item/></g>
<text class="fig-text" x="122.5" y="184.5" text-anchor="middle">0</text>
<text class="fig-text" x="142.5" y="184.5" text-anchor="middle">1</text>
<text class="fig-text" x="162.5" y="184.5" text-anchor="middle">0</text>
<text class="fig-text" x="122.5" y="204.5" text-anchor="middle">1</text>
<text class="fig-text" x="142.5" y="204.5" text-anchor="middle">0</text>
<text class="fig-text" x="162.5" y="204.5" text-anchor="middle">1</text>
<text class="fig-text" x="122.5" y="224.5" text-anchor="middle">0</text>
<text class="fig-text" x="142.5" y="224.5" text-anchor="middle">1</text>
<text class="fig-text" x="162.5" y="224.5" text-anchor="middle">0</text>
<path class="fig-line" d="M180 200 H207.5" marker-end="url(#worked-arrow)" data-to="worked-r2"/>
<rect class="worked-res" id="worked-r2" x="210.5" y="184.5" width="36" height="32"/>
<text class="fig-text" x="228.5" y="205" text-anchor="middle">4</text>
<text class="fig-note" x="8" y="258">1 + 1 + 1 + 1 = 4</text>
<text class="fig-text" x="8" y="284">3. add, b = 0</text>
<g data-count="4"><rect class="worked-res" x="16.5" y="294.5" width="22" height="22" data-item/><rect class="worked-cell" x="38.5" y="294.5" width="22" height="22" data-item/><rect class="worked-cell" x="16.5" y="316.5" width="22" height="22" data-item/><rect class="worked-cell" x="38.5" y="316.5" width="22" height="22" data-item/></g>
<text class="fig-text" x="27.5" y="309.5" text-anchor="middle">−6</text>
<text class="fig-note" x="49.5" y="309.5" text-anchor="middle">12</text>
<text class="fig-note" x="27.5" y="331.5" text-anchor="middle">−6</text>
<text class="fig-note" x="49.5" y="331.5" text-anchor="middle">8</text>
<text class="fig-note" x="38" y="356" text-anchor="middle">channel 1</text>
<g data-count="4"><rect class="worked-res" x="88.5" y="294.5" width="22" height="22" data-item/><rect class="worked-cell" x="110.5" y="294.5" width="22" height="22" data-item/><rect class="worked-cell" x="88.5" y="316.5" width="22" height="22" data-item/><rect class="worked-cell" x="110.5" y="316.5" width="22" height="22" data-item/></g>
<text class="fig-text" x="99.5" y="309.5" text-anchor="middle">4</text>
<text class="fig-note" x="121.5" y="309.5" text-anchor="middle">0</text>
<text class="fig-note" x="99.5" y="331.5" text-anchor="middle">0</text>
<text class="fig-note" x="121.5" y="331.5" text-anchor="middle">4</text>
<text class="fig-note" x="110" y="356" text-anchor="middle">channel 2</text>
<g data-count="4"><rect class="worked-res" x="194.5" y="294.5" width="22" height="22" data-item/><rect class="worked-cell" x="216.5" y="294.5" width="22" height="22" data-item/><rect class="worked-cell" x="194.5" y="316.5" width="22" height="22" data-item/><rect class="worked-cell" x="216.5" y="316.5" width="22" height="22" data-item/></g>
<text class="fig-text" x="205.5" y="309.5" text-anchor="middle">−2</text>
<text class="fig-note" x="227.5" y="309.5" text-anchor="middle">12</text>
<text class="fig-note" x="205.5" y="331.5" text-anchor="middle">−6</text>
<text class="fig-note" x="227.5" y="331.5" text-anchor="middle">12</text>
<text class="fig-note" x="216" y="356" text-anchor="middle">output</text>
<text class="fig-text" x="74" y="320" text-anchor="middle">+</text>
<text class="fig-text" x="152" y="320" text-anchor="middle">+ 0</text>
<text class="fig-text" x="178" y="320" text-anchor="middle">=</text>
<text class="fig-note" x="8" y="378">at (0, 0): −6 + 4 + 0 = −2</text>
</svg>
```

```html figure=bias
<svg viewBox="0 0 300 352" role="img" aria-label="The same two channels with a 2 by 2 filter. Step 1: the window 1 2, 4 5 of channel 1 times slice 1 0, 0 minus 1 gives 1 minus 5, which is minus 4. Step 2: the window 0 1, 1 0 of channel 2 times a slice of four 1s gives 2. Step 3: minus 4 plus 2 plus the bias 2 is 0, the top left value of a 3 by 3 output whose rows are 0 0 6, 0 0 8, 10 10 10.">
<style>.bias-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .bias-hi { fill: var(--muted); fill-opacity: 0.14; stroke: var(--muted); stroke-opacity: 0.6; } .bias-win { fill: none; stroke: var(--accent); stroke-width: 1.5; } .bias-k { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-opacity: 0.8; } .bias-res { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
<defs><marker id="bias-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-text" x="8" y="16">1. channel 1</text>
<g data-count="16"><rect class="bias-hi" x="8.5" y="26.5" width="18" height="18" data-item/><rect class="bias-hi" x="26.5" y="26.5" width="18" height="18" data-item/><rect class="bias-cell" x="44.5" y="26.5" width="18" height="18" data-item/><rect class="bias-cell" x="62.5" y="26.5" width="18" height="18" data-item/><rect class="bias-hi" x="8.5" y="44.5" width="18" height="18" data-item/><rect class="bias-hi" x="26.5" y="44.5" width="18" height="18" data-item/><rect class="bias-cell" x="44.5" y="44.5" width="18" height="18" data-item/><rect class="bias-cell" x="62.5" y="44.5" width="18" height="18" data-item/><rect class="bias-cell" x="8.5" y="62.5" width="18" height="18" data-item/><rect class="bias-cell" x="26.5" y="62.5" width="18" height="18" data-item/><rect class="bias-cell" x="44.5" y="62.5" width="18" height="18" data-item/><rect class="bias-cell" x="62.5" y="62.5" width="18" height="18" data-item/><rect class="bias-cell" x="8.5" y="80.5" width="18" height="18" data-item/><rect class="bias-cell" x="26.5" y="80.5" width="18" height="18" data-item/><rect class="bias-cell" x="44.5" y="80.5" width="18" height="18" data-item/><rect class="bias-cell" x="62.5" y="80.5" width="18" height="18" data-item/></g>
<text class="fig-text" x="17.5" y="39.5" text-anchor="middle">1</text>
<text class="fig-text" x="35.5" y="39.5" text-anchor="middle">2</text>
<text class="fig-note" x="53.5" y="39.5" text-anchor="middle">3</text>
<text class="fig-note" x="71.5" y="39.5" text-anchor="middle">0</text>
<text class="fig-text" x="17.5" y="57.5" text-anchor="middle">4</text>
<text class="fig-text" x="35.5" y="57.5" text-anchor="middle">5</text>
<text class="fig-note" x="53.5" y="57.5" text-anchor="middle">6</text>
<text class="fig-note" x="71.5" y="57.5" text-anchor="middle">1</text>
<text class="fig-note" x="17.5" y="75.5" text-anchor="middle">7</text>
<text class="fig-note" x="35.5" y="75.5" text-anchor="middle">8</text>
<text class="fig-note" x="53.5" y="75.5" text-anchor="middle">9</text>
<text class="fig-note" x="71.5" y="75.5" text-anchor="middle">2</text>
<text class="fig-note" x="17.5" y="93.5" text-anchor="middle">0</text>
<text class="fig-note" x="35.5" y="93.5" text-anchor="middle">1</text>
<text class="fig-note" x="53.5" y="93.5" text-anchor="middle">2</text>
<text class="fig-note" x="71.5" y="93.5" text-anchor="middle">3</text>
<rect class="bias-win" x="8.5" y="26.5" width="36" height="36"/>
<g data-count="4"><rect class="bias-k" x="112.5" y="42.5" width="20" height="20" data-item/><rect class="bias-k" x="132.5" y="42.5" width="20" height="20" data-item/><rect class="bias-k" x="112.5" y="62.5" width="20" height="20" data-item/><rect class="bias-k" x="132.5" y="62.5" width="20" height="20" data-item/></g>
<text class="fig-text" x="122.5" y="56.5" text-anchor="middle">1</text>
<text class="fig-text" x="142.5" y="56.5" text-anchor="middle">0</text>
<text class="fig-text" x="122.5" y="76.5" text-anchor="middle">0</text>
<text class="fig-text" x="142.5" y="76.5" text-anchor="middle">−1</text>
<path class="fig-line" d="M162 62 H189.5" marker-end="url(#bias-arrow)" data-to="bias-r1"/>
<rect class="bias-res" id="bias-r1" x="192.5" y="46.5" width="36" height="32"/>
<text class="fig-text" x="210.5" y="67" text-anchor="middle">−4</text>
<text class="fig-note" x="8" y="116">1×1 + 5×(−1) = −4</text>
<text class="fig-text" x="8" y="138">2. channel 2</text>
<g data-count="16"><rect class="bias-hi" x="8.5" y="148.5" width="18" height="18" data-item/><rect class="bias-hi" x="26.5" y="148.5" width="18" height="18" data-item/><rect class="bias-cell" x="44.5" y="148.5" width="18" height="18" data-item/><rect class="bias-cell" x="62.5" y="148.5" width="18" height="18" data-item/><rect class="bias-hi" x="8.5" y="166.5" width="18" height="18" data-item/><rect class="bias-hi" x="26.5" y="166.5" width="18" height="18" data-item/><rect class="bias-cell" x="44.5" y="166.5" width="18" height="18" data-item/><rect class="bias-cell" x="62.5" y="166.5" width="18" height="18" data-item/><rect class="bias-cell" x="8.5" y="184.5" width="18" height="18" data-item/><rect class="bias-cell" x="26.5" y="184.5" width="18" height="18" data-item/><rect class="bias-cell" x="44.5" y="184.5" width="18" height="18" data-item/><rect class="bias-cell" x="62.5" y="184.5" width="18" height="18" data-item/><rect class="bias-cell" x="8.5" y="202.5" width="18" height="18" data-item/><rect class="bias-cell" x="26.5" y="202.5" width="18" height="18" data-item/><rect class="bias-cell" x="44.5" y="202.5" width="18" height="18" data-item/><rect class="bias-cell" x="62.5" y="202.5" width="18" height="18" data-item/></g>
<text class="fig-text" x="17.5" y="161.5" text-anchor="middle">0</text>
<text class="fig-text" x="35.5" y="161.5" text-anchor="middle">1</text>
<text class="fig-note" x="53.5" y="161.5" text-anchor="middle">0</text>
<text class="fig-note" x="71.5" y="161.5" text-anchor="middle">1</text>
<text class="fig-text" x="17.5" y="179.5" text-anchor="middle">1</text>
<text class="fig-text" x="35.5" y="179.5" text-anchor="middle">0</text>
<text class="fig-note" x="53.5" y="179.5" text-anchor="middle">1</text>
<text class="fig-note" x="71.5" y="179.5" text-anchor="middle">0</text>
<text class="fig-note" x="17.5" y="197.5" text-anchor="middle">0</text>
<text class="fig-note" x="35.5" y="197.5" text-anchor="middle">1</text>
<text class="fig-note" x="53.5" y="197.5" text-anchor="middle">0</text>
<text class="fig-note" x="71.5" y="197.5" text-anchor="middle">1</text>
<text class="fig-note" x="17.5" y="215.5" text-anchor="middle">1</text>
<text class="fig-note" x="35.5" y="215.5" text-anchor="middle">0</text>
<text class="fig-note" x="53.5" y="215.5" text-anchor="middle">1</text>
<text class="fig-note" x="71.5" y="215.5" text-anchor="middle">0</text>
<rect class="bias-win" x="8.5" y="148.5" width="36" height="36"/>
<g data-count="4"><rect class="bias-k" x="112.5" y="164.5" width="20" height="20" data-item/><rect class="bias-k" x="132.5" y="164.5" width="20" height="20" data-item/><rect class="bias-k" x="112.5" y="184.5" width="20" height="20" data-item/><rect class="bias-k" x="132.5" y="184.5" width="20" height="20" data-item/></g>
<text class="fig-text" x="122.5" y="178.5" text-anchor="middle">1</text>
<text class="fig-text" x="142.5" y="178.5" text-anchor="middle">1</text>
<text class="fig-text" x="122.5" y="198.5" text-anchor="middle">1</text>
<text class="fig-text" x="142.5" y="198.5" text-anchor="middle">1</text>
<path class="fig-line" d="M162 184 H189.5" marker-end="url(#bias-arrow)" data-to="bias-r2"/>
<rect class="bias-res" id="bias-r2" x="192.5" y="168.5" width="36" height="32"/>
<text class="fig-text" x="210.5" y="189" text-anchor="middle">2</text>
<text class="fig-note" x="8" y="238">0 + 1 + 1 + 0 = 2</text>
<text class="fig-text" x="8" y="260">3. add, b = 2</text>
<g data-count="9"><rect class="bias-res" x="8.5" y="270.5" width="22" height="22" data-item/><rect class="bias-cell" x="30.5" y="270.5" width="22" height="22" data-item/><rect class="bias-cell" x="52.5" y="270.5" width="22" height="22" data-item/><rect class="bias-cell" x="8.5" y="292.5" width="22" height="22" data-item/><rect class="bias-cell" x="30.5" y="292.5" width="22" height="22" data-item/><rect class="bias-cell" x="52.5" y="292.5" width="22" height="22" data-item/><rect class="bias-cell" x="8.5" y="314.5" width="22" height="22" data-item/><rect class="bias-cell" x="30.5" y="314.5" width="22" height="22" data-item/><rect class="bias-cell" x="52.5" y="314.5" width="22" height="22" data-item/></g>
<text class="fig-text" x="19.5" y="285.5" text-anchor="middle">0</text>
<text class="fig-note" x="41.5" y="285.5" text-anchor="middle">0</text>
<text class="fig-note" x="63.5" y="285.5" text-anchor="middle">6</text>
<text class="fig-note" x="19.5" y="307.5" text-anchor="middle">0</text>
<text class="fig-note" x="41.5" y="307.5" text-anchor="middle">0</text>
<text class="fig-note" x="63.5" y="307.5" text-anchor="middle">8</text>
<text class="fig-note" x="19.5" y="329.5" text-anchor="middle">10</text>
<text class="fig-note" x="41.5" y="329.5" text-anchor="middle">10</text>
<text class="fig-note" x="63.5" y="329.5" text-anchor="middle">10</text>
<text class="fig-note" x="92" y="288">output, 3 by 3</text>
<text class="fig-note" x="92" y="310">at (0, 0):</text>
<text class="fig-text" x="92" y="328">−4 + 2 + 2 = 0</text>
</svg>
```

```html figure=many
<svg viewBox="0 0 300 300" role="img" aria-label="An input of 32 by 32 by 3, drawn as three stacked sheets, feeds 64 filters, each 3 by 3 by 3. Filter 1, filter 2 and filter 64 are drawn, with dots for the rest. Filter 1 gives map 1, filter 2 gives map 2, filter 64 gives map 64. Together the maps are the output, 30 by 30 by 64 with no padding. Filter depth 3 equals the 3 input channels; 64 output channels equal the 64 filters.">
<style>.many-sheet { fill: var(--surface); stroke: var(--muted); stroke-width: 1.2; } .many-k { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); stroke-width: 1.5; } .many-map { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; } .many-group { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; }</style>
<defs><marker id="many-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-note" x="112" y="16">64 filters</text>
<rect class="many-sheet" x="22.5" y="102.5" width="48" height="48"/>
<rect class="many-sheet" x="17.5" y="107.5" width="48" height="48"/>
<rect class="many-sheet" x="12.5" y="112.5" width="48" height="48"/>
<text class="fig-text" x="8" y="186">input</text>
<text class="fig-note" x="8" y="202">32×32×3</text>
<rect class="many-k" x="126.5" y="44.5" width="18" height="18"/>
<rect class="many-k" x="123.5" y="47.5" width="18" height="18"/>
<rect class="many-k" x="120.5" y="50.5" width="18" height="18"/>
<text class="fig-note" x="120" y="38">filter 1</text>
<text class="fig-note" x="120" y="82">3×3×3</text>
<path class="fig-line" d="M72 136 L117.5 59" marker-end="url(#many-arrow)"/>
<path class="fig-line" d="M148 59 H193.5" marker-end="url(#many-arrow)" data-to="many-m0"/>
<rect class="many-map" id="many-m0" x="196.5" y="39.5" width="40" height="40"/>
<text class="fig-note" x="244" y="63">map 1</text>
<rect class="many-k" x="126.5" y="100.5" width="18" height="18"/>
<rect class="many-k" x="123.5" y="103.5" width="18" height="18"/>
<rect class="many-k" x="120.5" y="106.5" width="18" height="18"/>
<text class="fig-note" x="120" y="94">filter 2</text>
<path class="fig-line" d="M72 136 L117.5 115" marker-end="url(#many-arrow)"/>
<path class="fig-line" d="M148 115 H193.5" marker-end="url(#many-arrow)" data-to="many-m1"/>
<rect class="many-map" id="many-m1" x="196.5" y="95.5" width="40" height="40"/>
<text class="fig-note" x="244" y="119">map 2</text>
<rect class="many-k" x="126.5" y="192.5" width="18" height="18"/>
<rect class="many-k" x="123.5" y="195.5" width="18" height="18"/>
<rect class="many-k" x="120.5" y="198.5" width="18" height="18"/>
<text class="fig-note" x="120" y="186">filter 64</text>
<path class="fig-line" d="M72 136 L117.5 207" marker-end="url(#many-arrow)"/>
<path class="fig-line" d="M148 207 H193.5" marker-end="url(#many-arrow)" data-to="many-m2"/>
<rect class="many-map" id="many-m2" x="196.5" y="187.5" width="40" height="40"/>
<text class="fig-note" x="244" y="211">map 64</text>
<text class="fig-note" x="132" y="160" text-anchor="middle">...</text>
<text class="fig-note" x="216.5" y="160" text-anchor="middle">...</text>
<rect class="many-group" x="188.5" y="30.5" width="104" height="206" rx="4"/>
<text class="fig-text" x="188" y="254">output 30×30×64</text>
<text class="fig-text" x="8" y="276">depth 3 = 3 input channels</text>
<text class="fig-text" x="8" y="294">64 channels out = 64 filters</text>
</svg>
```

```html figure=evolution
<svg viewBox="0 0 300 152" role="img" aria-label="Five stages of a CNN. Side length: 224, 112, 56, 28, 14. Channels: 3, 64, 128, 256, 512. Height times width times channels: 150,528, then 802,816, 401,408, 200,704 and 100,352, halving at each step after conv1.">
<style>.evolution-bar { fill: var(--muted); fill-opacity: 0.5; } .evolution-cbar { fill: var(--accent); fill-opacity: 0.6; }</style>
<text class="fig-note" x="48" y="18">side</text>
<text class="fig-note" x="140" y="18">channels</text>
<text class="fig-text" x="292" y="18" text-anchor="end">H×W×C</text>
<text class="fig-note" x="8" y="41">input</text>
<rect class="evolution-bar" x="48" y="30" width="60.00" height="14"/>
<text class="fig-note" x="112" y="41">224</text>
<rect class="evolution-cbar" x="140" y="30" width="0.35" height="14"/>
<text class="fig-note" x="144.352" y="41">3</text>
<text class="fig-text" x="292" y="41" text-anchor="end">150,528</text>
<text class="fig-note" x="8" y="67">conv1</text>
<rect class="evolution-bar" x="48" y="56" width="30.00" height="14"/>
<text class="fig-note" x="82" y="67">112</text>
<rect class="evolution-cbar" x="140" y="56" width="7.50" height="14" data-value="64" data-dim="w"/>
<text class="fig-note" x="151.5" y="67">64</text>
<text class="fig-text" x="292" y="67" text-anchor="end">802,816</text>
<text class="fig-note" x="8" y="93">conv2</text>
<rect class="evolution-bar" x="48" y="82" width="15.00" height="14"/>
<text class="fig-note" x="67" y="93">56</text>
<rect class="evolution-cbar" x="140" y="82" width="15.00" height="14" data-value="128" data-dim="w"/>
<text class="fig-note" x="159" y="93">128</text>
<text class="fig-text" x="292" y="93" text-anchor="end">401,408</text>
<text class="fig-note" x="8" y="119">conv3</text>
<rect class="evolution-bar" x="48" y="108" width="7.50" height="14"/>
<text class="fig-note" x="59.5" y="119">28</text>
<rect class="evolution-cbar" x="140" y="108" width="30.00" height="14" data-value="256" data-dim="w"/>
<text class="fig-note" x="174" y="119">256</text>
<text class="fig-text" x="292" y="119" text-anchor="end">200,704</text>
<text class="fig-note" x="8" y="145">conv4</text>
<rect class="evolution-bar" x="48" y="134" width="3.75" height="14"/>
<text class="fig-note" x="55.75" y="145">14</text>
<rect class="evolution-cbar" x="140" y="134" width="60.00" height="14" data-value="512" data-dim="w"/>
<text class="fig-note" x="204" y="145">512</text>
<text class="fig-text" x="292" y="145" text-anchor="end">100,352</text>
</svg>
```

```html figure=memory
<svg viewBox="0 0 300 140" role="img" aria-label="Memory for one convolution layer on a batch of 32 images: input batch 18.4 MB, output maps 98.0 MB, parameters 0.036 MB, total 116.4 MB. The output maps take most of it and the parameters almost none.">
<style>.memory-bar { fill: var(--muted); fill-opacity: 0.5; } .memory-focus { fill: var(--accent); fill-opacity: 0.6; }</style>
<text class="fig-note" x="8" y="32">input batch</text>
<rect class="memory-bar" x="92" y="20" width="28.12" height="16" data-value="18.375" data-dim="w"/>
<text class="fig-note" x="124.125" y="32">18.4 MB</text>
<text class="fig-text" x="8" y="60">output maps</text>
<rect class="memory-focus" x="92" y="48" width="150.00" height="16" data-value="98.0" data-dim="w"/>
<text class="fig-text" x="246" y="60">98.0 MB</text>
<text class="fig-note" x="8" y="88">parameters</text>
<rect class="memory-bar" x="92" y="76" width="0.50" height="16"/>
<text class="fig-note" x="96.5" y="88">0.036 MB</text>
<path class="fig-line" d="M92 14 V106"/>
<text class="fig-text" x="8" y="124">total 116.4 MB</text>
</svg>
```
