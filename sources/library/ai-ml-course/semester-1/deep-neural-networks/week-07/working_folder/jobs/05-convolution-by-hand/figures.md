## Figures

```html figure=steps
<svg viewBox="0 0 300 344" role="img" aria-label="Top: the 5 by 5 image, every row 10, 10, 10, 0, 0, with row 1 outlined, and the kernel 0, 1, minus 1. Below, three panels slide the kernel along row 1. Window 10, 10, 10 gives 0. Window 10, 10, 0 gives 10. Window 10, 0, 0 gives 0. The feature map row fills to 0, 10, 0.">
<style>.steps-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .steps-hi { fill: var(--muted); fill-opacity: 0.14; stroke: var(--muted); stroke-opacity: 0.6; } .steps-k { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; } .steps-win { fill: none; stroke: var(--accent); stroke-width: 1.5; } .steps-row { fill: none; stroke: var(--accent); stroke-width: 1.5; } .steps-empty { fill: none; stroke: var(--muted); stroke-opacity: 0.5; stroke-dasharray: 3 2; } .steps-new { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
<defs><marker id="steps-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-text" x="8" y="18">image, 5 by 5</text>
<g data-count="25"><rect class="steps-hi" x="8.5" y="26.5" width="18" height="18" data-item/><rect class="steps-hi" x="26.5" y="26.5" width="18" height="18" data-item/><rect class="steps-hi" x="44.5" y="26.5" width="18" height="18" data-item/><rect class="steps-cell" x="62.5" y="26.5" width="18" height="18" data-item/><rect class="steps-cell" x="80.5" y="26.5" width="18" height="18" data-item/><rect class="steps-hi" x="8.5" y="44.5" width="18" height="18" data-item/><rect class="steps-hi" x="26.5" y="44.5" width="18" height="18" data-item/><rect class="steps-hi" x="44.5" y="44.5" width="18" height="18" data-item/><rect class="steps-cell" x="62.5" y="44.5" width="18" height="18" data-item/><rect class="steps-cell" x="80.5" y="44.5" width="18" height="18" data-item/><rect class="steps-hi" x="8.5" y="62.5" width="18" height="18" data-item/><rect class="steps-hi" x="26.5" y="62.5" width="18" height="18" data-item/><rect class="steps-hi" x="44.5" y="62.5" width="18" height="18" data-item/><rect class="steps-cell" x="62.5" y="62.5" width="18" height="18" data-item/><rect class="steps-cell" x="80.5" y="62.5" width="18" height="18" data-item/><rect class="steps-hi" x="8.5" y="80.5" width="18" height="18" data-item/><rect class="steps-hi" x="26.5" y="80.5" width="18" height="18" data-item/><rect class="steps-hi" x="44.5" y="80.5" width="18" height="18" data-item/><rect class="steps-cell" x="62.5" y="80.5" width="18" height="18" data-item/><rect class="steps-cell" x="80.5" y="80.5" width="18" height="18" data-item/><rect class="steps-hi" x="8.5" y="98.5" width="18" height="18" data-item/><rect class="steps-hi" x="26.5" y="98.5" width="18" height="18" data-item/><rect class="steps-hi" x="44.5" y="98.5" width="18" height="18" data-item/><rect class="steps-cell" x="62.5" y="98.5" width="18" height="18" data-item/><rect class="steps-cell" x="80.5" y="98.5" width="18" height="18" data-item/></g>
<text class="fig-text" x="17.5" y="39.5" text-anchor="middle">10</text>
<text class="fig-text" x="35.5" y="39.5" text-anchor="middle">10</text>
<text class="fig-text" x="53.5" y="39.5" text-anchor="middle">10</text>
<text class="fig-note" x="71.5" y="39.5" text-anchor="middle">0</text>
<text class="fig-note" x="89.5" y="39.5" text-anchor="middle">0</text>
<text class="fig-text" x="17.5" y="57.5" text-anchor="middle">10</text>
<text class="fig-text" x="35.5" y="57.5" text-anchor="middle">10</text>
<text class="fig-text" x="53.5" y="57.5" text-anchor="middle">10</text>
<text class="fig-note" x="71.5" y="57.5" text-anchor="middle">0</text>
<text class="fig-note" x="89.5" y="57.5" text-anchor="middle">0</text>
<text class="fig-text" x="17.5" y="75.5" text-anchor="middle">10</text>
<text class="fig-text" x="35.5" y="75.5" text-anchor="middle">10</text>
<text class="fig-text" x="53.5" y="75.5" text-anchor="middle">10</text>
<text class="fig-note" x="71.5" y="75.5" text-anchor="middle">0</text>
<text class="fig-note" x="89.5" y="75.5" text-anchor="middle">0</text>
<text class="fig-text" x="17.5" y="93.5" text-anchor="middle">10</text>
<text class="fig-text" x="35.5" y="93.5" text-anchor="middle">10</text>
<text class="fig-text" x="53.5" y="93.5" text-anchor="middle">10</text>
<text class="fig-note" x="71.5" y="93.5" text-anchor="middle">0</text>
<text class="fig-note" x="89.5" y="93.5" text-anchor="middle">0</text>
<text class="fig-text" x="17.5" y="111.5" text-anchor="middle">10</text>
<text class="fig-text" x="35.5" y="111.5" text-anchor="middle">10</text>
<text class="fig-text" x="53.5" y="111.5" text-anchor="middle">10</text>
<text class="fig-note" x="71.5" y="111.5" text-anchor="middle">0</text>
<text class="fig-note" x="89.5" y="111.5" text-anchor="middle">0</text>
<rect class="steps-row" x="8.5" y="26.5" width="90" height="18"/>
<text class="fig-text" x="150" y="18">kernel, 1 by 3</text>
<rect class="steps-k" x="150.5" y="26.5" width="28" height="28"/>
<text class="fig-text" x="164.5" y="44.5" text-anchor="middle">0</text>
<rect class="steps-k" x="178.5" y="26.5" width="28" height="28"/>
<text class="fig-text" x="192.5" y="44.5" text-anchor="middle">1</text>
<rect class="steps-k" x="206.5" y="26.5" width="28" height="28"/>
<text class="fig-text" x="220.5" y="44.5" text-anchor="middle">−1</text>
<text class="fig-note" x="150" y="76">stride 1:</text>
<text class="fig-note" x="150" y="90">one pixel per step</text>
<text class="fig-note" x="8" y="138">1. pixels 1 to 3</text>
<rect class="steps-hi" x="8.5" y="146.5" width="28" height="28"/>
<text class="fig-text" x="22.5" y="164.5" text-anchor="middle">10</text>
<rect class="steps-hi" x="36.5" y="146.5" width="28" height="28"/>
<text class="fig-text" x="50.5" y="164.5" text-anchor="middle">10</text>
<rect class="steps-hi" x="64.5" y="146.5" width="28" height="28"/>
<text class="fig-text" x="78.5" y="164.5" text-anchor="middle">10</text>
<rect class="steps-cell" x="92.5" y="146.5" width="28" height="28"/>
<text class="fig-note" x="106.5" y="164.5" text-anchor="middle">0</text>
<rect class="steps-cell" x="120.5" y="146.5" width="28" height="28"/>
<text class="fig-note" x="134.5" y="164.5" text-anchor="middle">0</text>
<rect class="steps-win" x="8.5" y="146.5" width="84" height="28"/>
<path class="fig-line" d="M152 160.5 H204" marker-end="url(#steps-arrow)"/>
<rect class="steps-new" x="208.5" y="146.5" width="28" height="28"/>
<text class="fig-text" x="222.5" y="164.5" text-anchor="middle">0</text>
<rect class="steps-empty" x="236.5" y="146.5" width="28" height="28"/>
<rect class="steps-empty" x="264.5" y="146.5" width="28" height="28"/>
<text class="fig-note" x="8" y="192">0×10 + 1×10 − 1×10 = 0</text>
<text class="fig-note" x="208" y="138">map, row 1</text>
<text class="fig-note" x="8" y="210">2. pixels 2 to 4</text>
<rect class="steps-hi" x="8.5" y="218.5" width="28" height="28"/>
<text class="fig-text" x="22.5" y="236.5" text-anchor="middle">10</text>
<rect class="steps-hi" x="36.5" y="218.5" width="28" height="28"/>
<text class="fig-text" x="50.5" y="236.5" text-anchor="middle">10</text>
<rect class="steps-hi" x="64.5" y="218.5" width="28" height="28"/>
<text class="fig-text" x="78.5" y="236.5" text-anchor="middle">10</text>
<rect class="steps-cell" x="92.5" y="218.5" width="28" height="28"/>
<text class="fig-note" x="106.5" y="236.5" text-anchor="middle">0</text>
<rect class="steps-cell" x="120.5" y="218.5" width="28" height="28"/>
<text class="fig-note" x="134.5" y="236.5" text-anchor="middle">0</text>
<rect class="steps-win" x="36.5" y="218.5" width="84" height="28"/>
<path class="fig-line" d="M152 232.5 H204" marker-end="url(#steps-arrow)"/>
<rect class="steps-cell" x="208.5" y="218.5" width="28" height="28"/>
<text class="fig-note" x="222.5" y="236.5" text-anchor="middle">0</text>
<rect class="steps-new" x="236.5" y="218.5" width="28" height="28"/>
<text class="fig-text" x="250.5" y="236.5" text-anchor="middle">10</text>
<rect class="steps-empty" x="264.5" y="218.5" width="28" height="28"/>
<text class="fig-note" x="8" y="264">0×10 + 1×10 − 1×0 = 10</text>
<text class="fig-note" x="8" y="282">3. pixels 3 to 5</text>
<rect class="steps-hi" x="8.5" y="290.5" width="28" height="28"/>
<text class="fig-text" x="22.5" y="308.5" text-anchor="middle">10</text>
<rect class="steps-hi" x="36.5" y="290.5" width="28" height="28"/>
<text class="fig-text" x="50.5" y="308.5" text-anchor="middle">10</text>
<rect class="steps-hi" x="64.5" y="290.5" width="28" height="28"/>
<text class="fig-text" x="78.5" y="308.5" text-anchor="middle">10</text>
<rect class="steps-cell" x="92.5" y="290.5" width="28" height="28"/>
<text class="fig-note" x="106.5" y="308.5" text-anchor="middle">0</text>
<rect class="steps-cell" x="120.5" y="290.5" width="28" height="28"/>
<text class="fig-note" x="134.5" y="308.5" text-anchor="middle">0</text>
<rect class="steps-win" x="64.5" y="290.5" width="84" height="28"/>
<path class="fig-line" d="M152 304.5 H204" marker-end="url(#steps-arrow)"/>
<rect class="steps-cell" x="208.5" y="290.5" width="28" height="28"/>
<text class="fig-note" x="222.5" y="308.5" text-anchor="middle">0</text>
<rect class="steps-cell" x="236.5" y="290.5" width="28" height="28"/>
<text class="fig-note" x="250.5" y="308.5" text-anchor="middle">10</text>
<rect class="steps-new" x="264.5" y="290.5" width="28" height="28"/>
<text class="fig-text" x="278.5" y="308.5" text-anchor="middle">0</text>
<text class="fig-note" x="8" y="336">0×10 + 1×0 − 1×0 = 0</text>
</svg>
```

```html figure=edge
<svg viewBox="0 0 300 344" role="img" aria-label="The 5 by 5 image, three columns of 10 then two of 0, with the edge marked between columns 3 and 4. Under it the 5 by 3 feature map, each value drawn under the middle of its window: a column of 0, a column of 10, highlighted, and a column of 0. The 10s sit under the last column of 10s, beside the edge.">
<style>.edge-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .edge-hi { fill: var(--muted); fill-opacity: 0.22; stroke: var(--muted); stroke-opacity: 0.6; } .edge-ten { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .edge-line { stroke: var(--accent); stroke-width: 1.5; }</style>
<text class="fig-text" x="164" y="16" text-anchor="middle">edge</text>
<g data-count="25"><rect class="edge-hi" x="80.5" y="28.5" width="28" height="28" data-item/><rect class="edge-hi" x="108.5" y="28.5" width="28" height="28" data-item/><rect class="edge-hi" x="136.5" y="28.5" width="28" height="28" data-item/><rect class="edge-cell" x="164.5" y="28.5" width="28" height="28" data-item/><rect class="edge-cell" x="192.5" y="28.5" width="28" height="28" data-item/><rect class="edge-hi" x="80.5" y="56.5" width="28" height="28" data-item/><rect class="edge-hi" x="108.5" y="56.5" width="28" height="28" data-item/><rect class="edge-hi" x="136.5" y="56.5" width="28" height="28" data-item/><rect class="edge-cell" x="164.5" y="56.5" width="28" height="28" data-item/><rect class="edge-cell" x="192.5" y="56.5" width="28" height="28" data-item/><rect class="edge-hi" x="80.5" y="84.5" width="28" height="28" data-item/><rect class="edge-hi" x="108.5" y="84.5" width="28" height="28" data-item/><rect class="edge-hi" x="136.5" y="84.5" width="28" height="28" data-item/><rect class="edge-cell" x="164.5" y="84.5" width="28" height="28" data-item/><rect class="edge-cell" x="192.5" y="84.5" width="28" height="28" data-item/><rect class="edge-hi" x="80.5" y="112.5" width="28" height="28" data-item/><rect class="edge-hi" x="108.5" y="112.5" width="28" height="28" data-item/><rect class="edge-hi" x="136.5" y="112.5" width="28" height="28" data-item/><rect class="edge-cell" x="164.5" y="112.5" width="28" height="28" data-item/><rect class="edge-cell" x="192.5" y="112.5" width="28" height="28" data-item/><rect class="edge-hi" x="80.5" y="140.5" width="28" height="28" data-item/><rect class="edge-hi" x="108.5" y="140.5" width="28" height="28" data-item/><rect class="edge-hi" x="136.5" y="140.5" width="28" height="28" data-item/><rect class="edge-cell" x="164.5" y="140.5" width="28" height="28" data-item/><rect class="edge-cell" x="192.5" y="140.5" width="28" height="28" data-item/></g>
<text class="fig-text" x="94.5" y="46.5" text-anchor="middle">10</text>
<text class="fig-text" x="122.5" y="46.5" text-anchor="middle">10</text>
<text class="fig-text" x="150.5" y="46.5" text-anchor="middle">10</text>
<text class="fig-note" x="178.5" y="46.5" text-anchor="middle">0</text>
<text class="fig-note" x="206.5" y="46.5" text-anchor="middle">0</text>
<text class="fig-text" x="94.5" y="74.5" text-anchor="middle">10</text>
<text class="fig-text" x="122.5" y="74.5" text-anchor="middle">10</text>
<text class="fig-text" x="150.5" y="74.5" text-anchor="middle">10</text>
<text class="fig-note" x="178.5" y="74.5" text-anchor="middle">0</text>
<text class="fig-note" x="206.5" y="74.5" text-anchor="middle">0</text>
<text class="fig-text" x="94.5" y="102.5" text-anchor="middle">10</text>
<text class="fig-text" x="122.5" y="102.5" text-anchor="middle">10</text>
<text class="fig-text" x="150.5" y="102.5" text-anchor="middle">10</text>
<text class="fig-note" x="178.5" y="102.5" text-anchor="middle">0</text>
<text class="fig-note" x="206.5" y="102.5" text-anchor="middle">0</text>
<text class="fig-text" x="94.5" y="130.5" text-anchor="middle">10</text>
<text class="fig-text" x="122.5" y="130.5" text-anchor="middle">10</text>
<text class="fig-text" x="150.5" y="130.5" text-anchor="middle">10</text>
<text class="fig-note" x="178.5" y="130.5" text-anchor="middle">0</text>
<text class="fig-note" x="206.5" y="130.5" text-anchor="middle">0</text>
<text class="fig-text" x="94.5" y="158.5" text-anchor="middle">10</text>
<text class="fig-text" x="122.5" y="158.5" text-anchor="middle">10</text>
<text class="fig-text" x="150.5" y="158.5" text-anchor="middle">10</text>
<text class="fig-note" x="178.5" y="158.5" text-anchor="middle">0</text>
<text class="fig-note" x="206.5" y="158.5" text-anchor="middle">0</text>
<path class="edge-line" d="M164.5 22 V172"/>
<text class="fig-text" x="8" y="46">image</text>
<text class="fig-note" x="8" y="60">5 by 5</text>
<g data-count="15"><rect class="edge-cell" x="108.5" y="196.5" width="28" height="28" data-item/><rect class="edge-ten" x="136.5" y="196.5" width="28" height="28" data-item/><rect class="edge-cell" x="164.5" y="196.5" width="28" height="28" data-item/><rect class="edge-cell" x="108.5" y="224.5" width="28" height="28" data-item/><rect class="edge-ten" x="136.5" y="224.5" width="28" height="28" data-item/><rect class="edge-cell" x="164.5" y="224.5" width="28" height="28" data-item/><rect class="edge-cell" x="108.5" y="252.5" width="28" height="28" data-item/><rect class="edge-ten" x="136.5" y="252.5" width="28" height="28" data-item/><rect class="edge-cell" x="164.5" y="252.5" width="28" height="28" data-item/><rect class="edge-cell" x="108.5" y="280.5" width="28" height="28" data-item/><rect class="edge-ten" x="136.5" y="280.5" width="28" height="28" data-item/><rect class="edge-cell" x="164.5" y="280.5" width="28" height="28" data-item/><rect class="edge-cell" x="108.5" y="308.5" width="28" height="28" data-item/><rect class="edge-ten" x="136.5" y="308.5" width="28" height="28" data-item/><rect class="edge-cell" x="164.5" y="308.5" width="28" height="28" data-item/></g>
<text class="fig-note" x="122.5" y="214.5" text-anchor="middle">0</text>
<text class="fig-text" x="150.5" y="214.5" text-anchor="middle">10</text>
<text class="fig-note" x="178.5" y="214.5" text-anchor="middle">0</text>
<text class="fig-note" x="122.5" y="242.5" text-anchor="middle">0</text>
<text class="fig-text" x="150.5" y="242.5" text-anchor="middle">10</text>
<text class="fig-note" x="178.5" y="242.5" text-anchor="middle">0</text>
<text class="fig-note" x="122.5" y="270.5" text-anchor="middle">0</text>
<text class="fig-text" x="150.5" y="270.5" text-anchor="middle">10</text>
<text class="fig-note" x="178.5" y="270.5" text-anchor="middle">0</text>
<text class="fig-note" x="122.5" y="298.5" text-anchor="middle">0</text>
<text class="fig-text" x="150.5" y="298.5" text-anchor="middle">10</text>
<text class="fig-note" x="178.5" y="298.5" text-anchor="middle">0</text>
<text class="fig-note" x="122.5" y="326.5" text-anchor="middle">0</text>
<text class="fig-text" x="150.5" y="326.5" text-anchor="middle">10</text>
<text class="fig-note" x="178.5" y="326.5" text-anchor="middle">0</text>
<text class="fig-text" x="8" y="214">feature map</text>
<text class="fig-note" x="8" y="228">5 by 3</text>
</svg>
```

```html figure=size
<svg viewBox="0 0 300 220" role="img" aria-label="Two rows of 8 pixels with a kernel 3 pixels wide. With stride 1 the kernel fits at 6 positions, drawn as 6 brackets, each one pixel further right. With stride 2 it fits at 3 positions, starting at pixels 1, 3 and 5; a fourth would start at pixel 7 and run past the edge, so pixel 8 is never covered.">
<style>.size-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .size-off { fill: none; stroke: var(--muted); stroke-opacity: 0.6; stroke-dasharray: 3 2; } .size-span { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
<text class="fig-text" x="8" y="16">stride 1</text>
<text class="fig-note" x="292" y="16" text-anchor="end">6 positions</text>
<path class="size-span" d="M33 32 V28 H117 V32"/>
<path class="size-span" d="M63 39 V35 H147 V39"/>
<path class="size-span" d="M93 46 V42 H177 V46"/>
<path class="size-span" d="M123 53 V49 H207 V53"/>
<path class="size-span" d="M153 60 V56 H237 V60"/>
<path class="size-span" d="M183 67 V63 H267 V67"/>
<g data-count="8"><rect class="size-cell" x="30.5" y="73.5" width="30" height="30" data-item/><rect class="size-cell" x="60.5" y="73.5" width="30" height="30" data-item/><rect class="size-cell" x="90.5" y="73.5" width="30" height="30" data-item/><rect class="size-cell" x="120.5" y="73.5" width="30" height="30" data-item/><rect class="size-cell" x="150.5" y="73.5" width="30" height="30" data-item/><rect class="size-cell" x="180.5" y="73.5" width="30" height="30" data-item/><rect class="size-cell" x="210.5" y="73.5" width="30" height="30" data-item/><rect class="size-cell" x="240.5" y="73.5" width="30" height="30" data-item/></g>
<text class="fig-note" x="45.5" y="93" text-anchor="middle">1</text>
<text class="fig-note" x="75.5" y="93" text-anchor="middle">2</text>
<text class="fig-note" x="105.5" y="93" text-anchor="middle">3</text>
<text class="fig-note" x="135.5" y="93" text-anchor="middle">4</text>
<text class="fig-note" x="165.5" y="93" text-anchor="middle">5</text>
<text class="fig-note" x="195.5" y="93" text-anchor="middle">6</text>
<text class="fig-note" x="225.5" y="93" text-anchor="middle">7</text>
<text class="fig-note" x="255.5" y="93" text-anchor="middle">8</text>
<text class="fig-text" x="8" y="130">stride 2</text>
<text class="fig-note" x="292" y="130" text-anchor="end">3 positions</text>
<path class="size-span" d="M33 146 V142 H117 V146"/>
<path class="size-span" d="M93 153 V149 H177 V153"/>
<path class="size-span" d="M153 160 V156 H237 V160"/>
<g data-count="8"><rect class="size-cell" x="30.5" y="166.5" width="30" height="30" data-item/><rect class="size-cell" x="60.5" y="166.5" width="30" height="30" data-item/><rect class="size-cell" x="90.5" y="166.5" width="30" height="30" data-item/><rect class="size-cell" x="120.5" y="166.5" width="30" height="30" data-item/><rect class="size-cell" x="150.5" y="166.5" width="30" height="30" data-item/><rect class="size-cell" x="180.5" y="166.5" width="30" height="30" data-item/><rect class="size-cell" x="210.5" y="166.5" width="30" height="30" data-item/><rect class="size-off" x="240.5" y="166.5" width="30" height="30" data-item/></g>
<text class="fig-note" x="45.5" y="186" text-anchor="middle">1</text>
<text class="fig-note" x="75.5" y="186" text-anchor="middle">2</text>
<text class="fig-note" x="105.5" y="186" text-anchor="middle">3</text>
<text class="fig-note" x="135.5" y="186" text-anchor="middle">4</text>
<text class="fig-note" x="165.5" y="186" text-anchor="middle">5</text>
<text class="fig-note" x="195.5" y="186" text-anchor="middle">6</text>
<text class="fig-note" x="225.5" y="186" text-anchor="middle">7</text>
<text class="fig-note" x="255.5" y="186" text-anchor="middle">8</text>
<text class="fig-note" x="255" y="212" text-anchor="middle">unused</text>
</svg>
```

```html figure=share
<svg viewBox="0 0 300 302" role="img" aria-label="Two panels with the same layout: a row of 5 pixels on top and 3 outputs below. Fully connected: every output is joined to every pixel, 15 lines, each its own weight. Convolution: each output is joined only to the 3 pixels above it, and the three lines of every output are drawn in the same three styles, w1, w2 and w3, because all outputs use the same 3 weights.">
<style>.share-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .share-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .share-w1 { fill: none; stroke: var(--muted); stroke-width: 1.2; } .share-w2 { fill: none; stroke: var(--accent); stroke-width: 1.5; } .share-w3 { fill: none; stroke: var(--muted); stroke-width: 1.2; stroke-dasharray: 4 3; }</style>
<text class="fig-text" x="8" y="16">fully connected</text>
<text class="fig-note" x="292" y="16" text-anchor="end">15 weights</text>
<path class="share-wire" d="M110 110.5 L70 56.5 M110 110.5 L110 56.5 M110 110.5 L150 56.5 M110 110.5 L190 56.5 M110 110.5 L230 56.5 M150 110.5 L70 56.5 M150 110.5 L110 56.5 M150 110.5 L150 56.5 M150 110.5 L190 56.5 M150 110.5 L230 56.5 M190 110.5 L70 56.5 M190 110.5 L110 56.5 M190 110.5 L150 56.5 M190 110.5 L190 56.5 M190 110.5 L230 56.5"/>
<g data-count="5"><rect class="share-cell" x="54" y="24.5" width="32" height="32" data-item/><rect class="share-cell" x="94" y="24.5" width="32" height="32" data-item/><rect class="share-cell" x="134" y="24.5" width="32" height="32" data-item/><rect class="share-cell" x="174" y="24.5" width="32" height="32" data-item/><rect class="share-cell" x="214" y="24.5" width="32" height="32" data-item/></g>
<g data-count="3"><rect class="share-cell" x="94" y="110.5" width="32" height="32" data-item/><rect class="share-cell" x="134" y="110.5" width="32" height="32" data-item/><rect class="share-cell" x="174" y="110.5" width="32" height="32" data-item/></g>
<text class="fig-note" x="8" y="44.5">pixels</text>
<text class="fig-note" x="8" y="130.5">outputs</text>
<text class="fig-text" x="8" y="168">convolution</text>
<text class="fig-note" x="292" y="168" text-anchor="end">3 shared weights</text>
<path class="share-w1" d="M110 262.5 L70 208.5"/>
<path class="share-w2" d="M110 262.5 L110 208.5"/>
<path class="share-w3" d="M110 262.5 L150 208.5"/>
<path class="share-w1" d="M150 262.5 L110 208.5"/>
<path class="share-w2" d="M150 262.5 L150 208.5"/>
<path class="share-w3" d="M150 262.5 L190 208.5"/>
<path class="share-w1" d="M190 262.5 L150 208.5"/>
<path class="share-w2" d="M190 262.5 L190 208.5"/>
<path class="share-w3" d="M190 262.5 L230 208.5"/>
<g data-count="5"><rect class="share-cell" x="54" y="176.5" width="32" height="32" data-item/><rect class="share-cell" x="94" y="176.5" width="32" height="32" data-item/><rect class="share-cell" x="134" y="176.5" width="32" height="32" data-item/><rect class="share-cell" x="174" y="176.5" width="32" height="32" data-item/><rect class="share-cell" x="214" y="176.5" width="32" height="32" data-item/></g>
<g data-count="3"><rect class="share-cell" x="94" y="262.5" width="32" height="32" data-item/><rect class="share-cell" x="134" y="262.5" width="32" height="32" data-item/><rect class="share-cell" x="174" y="262.5" width="32" height="32" data-item/></g>
<text class="fig-note" x="8" y="196.5">pixels</text>
<text class="fig-note" x="8" y="282.5">outputs</text>
<text class="fig-note" x="78" y="230" text-anchor="end">w1</text>
<text class="fig-note" x="106" y="220" text-anchor="end">w2</text>
<text class="fig-note" x="222" y="230">w3</text>
</svg>
```

```html figure=faces
<svg viewBox="0 0 300 198" role="img" aria-label="Left: a drawn face inside a highlighted bounding box, with a 2 by 1 filter laid across the eyes: its upper half, shaded, weight minus 1, covers the eyes, and its lower half, weight plus 1, covers the cheeks. Right: three filters of dark and light rectangles. A 2 by 1 filter, minus 1 over plus 1, for eyes over cheeks. A 1 by 2 filter, minus 1 beside plus 1, for an edge. A 1 by 3 filter, minus 1, plus 1, minus 1, for the eyes on either side of the nose bridge.">
<style>.faces-ink { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-linecap: round; } .faces-dot { fill: var(--fg); } .faces-box { fill: none; stroke: var(--accent); stroke-width: 1.5; } .faces-dark { fill: var(--muted); fill-opacity: 0.4; stroke: var(--fg); } .faces-light { fill: var(--surface); stroke: var(--fg); } .faces-over { fill: none; stroke: var(--accent); stroke-width: 1.5; } .faces-overdark { fill: var(--muted); fill-opacity: 0.4; stroke: none; }</style>
<text class="fig-text" x="34" y="40">bounding box</text>
<ellipse class="faces-ink" cx="80" cy="106" rx="36" ry="48"/>
<path class="faces-ink" d="M60 92 Q67 87 74 92 Q67 97 60 92 Z M86 92 Q93 87 100 92 Q93 97 86 92 Z"/>
<circle class="faces-dot" cx="67" cy="92" r="1.8"/><circle class="faces-dot" cx="93" cy="92" r="1.8"/>
<path class="faces-ink" d="M80 98 L76 118 L84 118"/>
<path class="faces-ink" d="M68 132 Q80 140 92 132"/>
<rect class="faces-overdark" x="54" y="82" width="52" height="16"/>
<rect class="faces-over" x="54.5" y="82.5" width="52" height="32"/>
<path class="faces-over" d="M54.5 98.5 H106.5"/>
<rect class="faces-box" x="36.5" y="48.5" width="88" height="116"/>
<path class="fig-line" d="M106.5 90.5 L178 48"/>
<text class="fig-text" x="180" y="22">2 by 1</text>
<rect class="faces-dark" x="180.5" y="30.5" width="26" height="20"/>
<rect class="faces-light" x="180.5" y="50.5" width="26" height="20"/>
<text class="fig-text" x="193.5" y="44.5" text-anchor="middle">−1</text>
<text class="fig-text" x="193.5" y="64.5" text-anchor="middle">+1</text>
<text class="fig-note" x="216" y="46">eyes over</text>
<text class="fig-note" x="216" y="60">cheeks</text>
<text class="fig-text" x="180" y="98">1 by 2</text>
<rect class="faces-dark" x="180.5" y="106.5" width="26" height="20"/>
<rect class="faces-light" x="206.5" y="106.5" width="26" height="20"/>
<text class="fig-text" x="193.5" y="120.5" text-anchor="middle">−1</text>
<text class="fig-text" x="219.5" y="120.5" text-anchor="middle">+1</text>
<text class="fig-note" x="242" y="120.5">an edge</text>
<text class="fig-text" x="180" y="150">1 by 3</text>
<rect class="faces-dark" x="180.5" y="158.5" width="26" height="20"/>
<rect class="faces-light" x="206.5" y="158.5" width="26" height="20"/>
<rect class="faces-dark" x="232.5" y="158.5" width="26" height="20"/>
<text class="fig-text" x="193.5" y="172.5" text-anchor="middle">−1</text>
<text class="fig-text" x="219.5" y="172.5" text-anchor="middle">+1</text>
<text class="fig-text" x="245.5" y="172.5" text-anchor="middle">−1</text>
<text class="fig-note" x="180" y="194">eyes, nose bridge</text>
</svg>
```

```html figure=filters
<svg viewBox="0 0 300 262" role="img" aria-label="Top: a colour image drawn as three stacked grids, the red, green and blue channels. A 3 by 3 by 3 filter, highlighted, reaches through all three. Its 27 products and one bias are summed into one number, the top left value of one feature map. Bottom: 64 such filters give 64 feature maps, drawn as a stack. The count is (27 + 1) times 64, which is 1,792 parameters.">
<style>.filters-sheet { fill: var(--surface); stroke: var(--muted); stroke-width: 1.2; } .filters-grid { fill: none; stroke: var(--muted); stroke-opacity: 0.4; } .filters-k { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); stroke-width: 1.5; } .filters-edge { fill: none; stroke: var(--accent); stroke-width: 1.5; } .filters-cell { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); stroke-width: 1.5; }</style>
<defs><marker id="filters-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-text" x="8" y="18">filter 3×3×3</text>
<rect class="filters-sheet" x="32.5" y="38.5" width="60" height="60"/>
<rect class="filters-sheet" x="24.5" y="46.5" width="60" height="60"/>
<rect class="filters-sheet" x="16.5" y="54.5" width="60" height="60"/>
<path class="filters-grid" d="M26.5 54.5 V114.5 M16.5 64.5 H76.5 M36.5 54.5 V114.5 M16.5 74.5 H76.5 M46.5 54.5 V114.5 M16.5 84.5 H76.5 M56.5 54.5 V114.5 M16.5 94.5 H76.5 M66.5 54.5 V114.5 M16.5 104.5 H76.5"/>
<rect class="filters-edge" x="32.5" y="38.5" width="30" height="30"/>
<path class="filters-edge" d="M16.5 54.5 L32.5 38.5 M46.5 54.5 L62.5 38.5 M46.5 84.5 L62.5 68.5"/>
<rect class="filters-k" x="16.5" y="54.5" width="30" height="30"/>
<text class="fig-note" x="8" y="134">3 channels: R, G, B</text>
<path class="fig-line" d="M102 84.5 H153.5" marker-end="url(#filters-arrow)" data-to="filters-map"/>
<text class="fig-note" x="126" y="77" text-anchor="middle">sum</text>
<rect class="filters-sheet" x="154.5" y="64.5" width="40" height="40" id="filters-map"/>
<path class="filters-grid" d="M164.5 64.5 V104.5 M154.5 74.5 H194.5 M174.5 64.5 V104.5 M154.5 84.5 H194.5 M184.5 64.5 V104.5 M154.5 94.5 H194.5"/>
<rect class="filters-cell" x="154.5" y="64.5" width="10" height="10"/>
<text class="fig-text" x="154" y="56">one feature map</text>
<text class="fig-note" x="154" y="122">27 weights + 1 bias</text>
<text class="fig-text" x="8" y="170">64 filters</text>
<text class="fig-text" x="8" y="204">(27 + 1) × 64</text>
<text class="fig-note" x="8" y="220">= 1,792 parameters</text>
<rect class="filters-sheet" x="202.5" y="154.5" width="40" height="40"/>
<rect class="filters-sheet" x="195.5" y="161.5" width="40" height="40"/>
<rect class="filters-sheet" x="188.5" y="168.5" width="40" height="40"/>
<rect class="filters-sheet" x="181.5" y="175.5" width="40" height="40"/>
<rect class="filters-sheet" x="174.5" y="182.5" width="40" height="40"/>
<rect class="filters-sheet" x="167.5" y="189.5" width="40" height="40"/>
<rect class="filters-sheet" x="160.5" y="196.5" width="40" height="40"/>
<text class="fig-note" x="160" y="254">64 feature maps</text>
</svg>
```

```html figure=sentence
<svg viewBox="0 0 300 152" role="img" aria-label="The sentence the film was not very good, drawn as six columns, one per word, each a column of four numbers: the word vectors. A kernel three words wide, highlighted, covers not very good. It gives one number, the last of four outputs, one for each place the kernel fits.">
<style>.sentence-cell { fill: var(--muted); stroke: var(--muted); stroke-opacity: 0.6; } .sentence-win { fill: var(--accent); fill-opacity: 0.08; stroke: var(--accent); stroke-width: 1.5; } .sentence-out { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .sentence-new { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
<defs><marker id="sentence-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<rect class="sentence-win" x="152.5" y="18.5" width="122" height="76"/>
<text class="fig-text" x="213" y="12" text-anchor="middle">kernel: 3 words</text>
<g data-count="24"><rect class="sentence-cell" data-item x="30.5" y="24.5" width="30" height="12" fill-opacity="0.15"/><rect class="sentence-cell" data-item x="30.5" y="36.5" width="30" height="12" fill-opacity="0.5"/><rect class="sentence-cell" data-item x="30.5" y="48.5" width="30" height="12" fill-opacity="0.3"/><rect class="sentence-cell" data-item x="30.5" y="60.5" width="30" height="12" fill-opacity="0.7"/><rect class="sentence-cell" data-item x="72.5" y="24.5" width="30" height="12" fill-opacity="0.6"/><rect class="sentence-cell" data-item x="72.5" y="36.5" width="30" height="12" fill-opacity="0.2"/><rect class="sentence-cell" data-item x="72.5" y="48.5" width="30" height="12" fill-opacity="0.45"/><rect class="sentence-cell" data-item x="72.5" y="60.5" width="30" height="12" fill-opacity="0.1"/><rect class="sentence-cell" data-item x="114.5" y="24.5" width="30" height="12" fill-opacity="0.3"/><rect class="sentence-cell" data-item x="114.5" y="36.5" width="30" height="12" fill-opacity="0.65"/><rect class="sentence-cell" data-item x="114.5" y="48.5" width="30" height="12" fill-opacity="0.15"/><rect class="sentence-cell" data-item x="114.5" y="60.5" width="30" height="12" fill-opacity="0.4"/><rect class="sentence-cell" data-item x="156.5" y="24.5" width="30" height="12" fill-opacity="0.7"/><rect class="sentence-cell" data-item x="156.5" y="36.5" width="30" height="12" fill-opacity="0.1"/><rect class="sentence-cell" data-item x="156.5" y="48.5" width="30" height="12" fill-opacity="0.55"/><rect class="sentence-cell" data-item x="156.5" y="60.5" width="30" height="12" fill-opacity="0.25"/><rect class="sentence-cell" data-item x="198.5" y="24.5" width="30" height="12" fill-opacity="0.2"/><rect class="sentence-cell" data-item x="198.5" y="36.5" width="30" height="12" fill-opacity="0.45"/><rect class="sentence-cell" data-item x="198.5" y="48.5" width="30" height="12" fill-opacity="0.7"/><rect class="sentence-cell" data-item x="198.5" y="60.5" width="30" height="12" fill-opacity="0.35"/><rect class="sentence-cell" data-item x="240.5" y="24.5" width="30" height="12" fill-opacity="0.5"/><rect class="sentence-cell" data-item x="240.5" y="36.5" width="30" height="12" fill-opacity="0.3"/><rect class="sentence-cell" data-item x="240.5" y="48.5" width="30" height="12" fill-opacity="0.1"/><rect class="sentence-cell" data-item x="240.5" y="60.5" width="30" height="12" fill-opacity="0.6"/></g>
<text class="fig-note" x="45.5" y="88" text-anchor="middle">the</text>
<text class="fig-note" x="87.5" y="88" text-anchor="middle">film</text>
<text class="fig-note" x="129.5" y="88" text-anchor="middle">was</text>
<text class="fig-text" x="171.5" y="88" text-anchor="middle">not</text>
<text class="fig-text" x="213.5" y="88" text-anchor="middle">very</text>
<text class="fig-text" x="255.5" y="88" text-anchor="middle">good</text>
<path class="fig-line" d="M213.5 95 V122" marker-end="url(#sentence-arrow)" data-to="sentence-last"/>
<rect class="sentence-out" x="72.5" y="122.5" width="30" height="18"/>
<rect class="sentence-out" x="114.5" y="122.5" width="30" height="18"/>
<rect class="sentence-out" x="156.5" y="122.5" width="30" height="18"/>
<rect class="sentence-new" x="198.5" y="122.5" width="30" height="18" id="sentence-last"/>
<text class="fig-note" x="8" y="136">4 outputs</text>
</svg>
```
