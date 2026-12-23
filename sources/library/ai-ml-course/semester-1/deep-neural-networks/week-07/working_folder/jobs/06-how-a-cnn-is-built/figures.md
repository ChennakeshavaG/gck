## Figures

```html figure=anywhere
<svg viewBox="0 0 300 138" role="img" aria-label="Two one-row images go through the same kernel 0, 1, -1. Image A is 10, 10, 10, 0, 0 and gives the feature map 0, 10, 0. Image B, whose edge sits one column further left, is 10, 10, 0, 0, 0 and gives 10, 0, 0. The 10 in the map moves one column left with the edge. The largest value of each map is 10.">
  <style>.anywhere-px { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .anywhere-lit { fill: var(--fg); fill-opacity: 0.12; stroke: var(--muted); stroke-width: 1; } .anywhere-hit { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="anywhere-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="209" y="22" text-anchor="middle">feature map</text>
  <text class="fig-text" x="8" y="22">image A</text>
  <rect class="anywhere-lit" x="8.5" y="30.5" width="22" height="22"/>
  <text class="fig-text" x="19" y="45" text-anchor="middle">10</text>
  <rect class="anywhere-lit" x="30.5" y="30.5" width="22" height="22"/>
  <text class="fig-text" x="41" y="45" text-anchor="middle">10</text>
  <rect class="anywhere-lit" x="52.5" y="30.5" width="22" height="22"/>
  <text class="fig-text" x="63" y="45" text-anchor="middle">10</text>
  <rect class="anywhere-px" x="74.5" y="30.5" width="22" height="22"/>
  <text class="fig-note" x="85" y="45" text-anchor="middle">0</text>
  <rect class="anywhere-px" x="96.5" y="30.5" width="22" height="22"/>
  <text class="fig-note" x="107" y="45" text-anchor="middle">0</text>
  <path class="fig-line" d="M124 41 L166 41" marker-end="url(#anywhere-arrow)"/>
  <rect class="anywhere-px" x="176.5" y="30.5" width="22" height="22"/>
  <text class="fig-note" x="187" y="45" text-anchor="middle">0</text>
  <rect class="anywhere-hit" x="198.5" y="30.5" width="22" height="22"/>
  <text class="fig-text" x="209" y="45" text-anchor="middle">10</text>
  <rect class="anywhere-px" x="220.5" y="30.5" width="22" height="22"/>
  <text class="fig-note" x="231" y="45" text-anchor="middle">0</text>
  <text class="fig-note" x="250" y="45">max 10</text>
  <text class="fig-text" x="8" y="92">image B</text>
  <rect class="anywhere-lit" x="8.5" y="100.5" width="22" height="22"/>
  <text class="fig-text" x="19" y="115" text-anchor="middle">10</text>
  <rect class="anywhere-lit" x="30.5" y="100.5" width="22" height="22"/>
  <text class="fig-text" x="41" y="115" text-anchor="middle">10</text>
  <rect class="anywhere-px" x="52.5" y="100.5" width="22" height="22"/>
  <text class="fig-note" x="63" y="115" text-anchor="middle">0</text>
  <rect class="anywhere-px" x="74.5" y="100.5" width="22" height="22"/>
  <text class="fig-note" x="85" y="115" text-anchor="middle">0</text>
  <rect class="anywhere-px" x="96.5" y="100.5" width="22" height="22"/>
  <text class="fig-note" x="107" y="115" text-anchor="middle">0</text>
  <path class="fig-line" d="M124 111 L166 111" marker-end="url(#anywhere-arrow)"/>
  <rect class="anywhere-hit" x="176.5" y="100.5" width="22" height="22"/>
  <text class="fig-text" x="187" y="115" text-anchor="middle">10</text>
  <rect class="anywhere-px" x="198.5" y="100.5" width="22" height="22"/>
  <text class="fig-note" x="209" y="115" text-anchor="middle">0</text>
  <rect class="anywhere-px" x="220.5" y="100.5" width="22" height="22"/>
  <text class="fig-note" x="231" y="115" text-anchor="middle">0</text>
  <text class="fig-note" x="250" y="115">max 10</text>
  <text class="fig-note" x="145" y="57" text-anchor="middle">0, 1, -1</text>
  <text class="fig-note" x="145" y="127" text-anchor="middle">0, 1, -1</text>
</svg>
```

```html figure=stack
<svg viewBox="0 0 300 160" role="img" aria-label="Two convolutions in a row. A 5 by 5 image whose rows are 10, 10, 10, 0, 0 goes through the 1 by 3 kernel 0, 1, -1 and gives map 1, 5 by 3, whose rows are 0, 10, 0. Map 1 goes through the 2 by 2 kernel 1, 0 over 0, 1 and gives map 2, 4 by 2, all 10s. The top left value of map 2 is highlighted, with the 2 by 2 window of map 1 it reads and the 2 by 4 patch of the image that window depends on.">
  <style>.stack-c { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .stack-f { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1; } .stack-me { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="stack-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="stack-f" x="8.5" y="28.5" width="20" height="20"/>
  <text class="fig-text" x="18" y="42" text-anchor="middle">10</text>
  <rect class="stack-f" x="28.5" y="28.5" width="20" height="20"/>
  <text class="fig-text" x="38" y="42" text-anchor="middle">10</text>
  <rect class="stack-f" x="48.5" y="28.5" width="20" height="20"/>
  <text class="fig-text" x="58" y="42" text-anchor="middle">10</text>
  <rect class="stack-f" x="68.5" y="28.5" width="20" height="20"/>
  <text class="fig-text" x="78" y="42" text-anchor="middle">0</text>
  <rect class="stack-c" x="88.5" y="28.5" width="20" height="20"/>
  <text class="fig-note" x="98" y="42" text-anchor="middle">0</text>
  <rect class="stack-f" x="8.5" y="48.5" width="20" height="20"/>
  <text class="fig-text" x="18" y="62" text-anchor="middle">10</text>
  <rect class="stack-f" x="28.5" y="48.5" width="20" height="20"/>
  <text class="fig-text" x="38" y="62" text-anchor="middle">10</text>
  <rect class="stack-f" x="48.5" y="48.5" width="20" height="20"/>
  <text class="fig-text" x="58" y="62" text-anchor="middle">10</text>
  <rect class="stack-f" x="68.5" y="48.5" width="20" height="20"/>
  <text class="fig-text" x="78" y="62" text-anchor="middle">0</text>
  <rect class="stack-c" x="88.5" y="48.5" width="20" height="20"/>
  <text class="fig-note" x="98" y="62" text-anchor="middle">0</text>
  <rect class="stack-c" x="8.5" y="68.5" width="20" height="20"/>
  <text class="fig-note" x="18" y="82" text-anchor="middle">10</text>
  <rect class="stack-c" x="28.5" y="68.5" width="20" height="20"/>
  <text class="fig-note" x="38" y="82" text-anchor="middle">10</text>
  <rect class="stack-c" x="48.5" y="68.5" width="20" height="20"/>
  <text class="fig-note" x="58" y="82" text-anchor="middle">10</text>
  <rect class="stack-c" x="68.5" y="68.5" width="20" height="20"/>
  <text class="fig-note" x="78" y="82" text-anchor="middle">0</text>
  <rect class="stack-c" x="88.5" y="68.5" width="20" height="20"/>
  <text class="fig-note" x="98" y="82" text-anchor="middle">0</text>
  <rect class="stack-c" x="8.5" y="88.5" width="20" height="20"/>
  <text class="fig-note" x="18" y="102" text-anchor="middle">10</text>
  <rect class="stack-c" x="28.5" y="88.5" width="20" height="20"/>
  <text class="fig-note" x="38" y="102" text-anchor="middle">10</text>
  <rect class="stack-c" x="48.5" y="88.5" width="20" height="20"/>
  <text class="fig-note" x="58" y="102" text-anchor="middle">10</text>
  <rect class="stack-c" x="68.5" y="88.5" width="20" height="20"/>
  <text class="fig-note" x="78" y="102" text-anchor="middle">0</text>
  <rect class="stack-c" x="88.5" y="88.5" width="20" height="20"/>
  <text class="fig-note" x="98" y="102" text-anchor="middle">0</text>
  <rect class="stack-c" x="8.5" y="108.5" width="20" height="20"/>
  <text class="fig-note" x="18" y="122" text-anchor="middle">10</text>
  <rect class="stack-c" x="28.5" y="108.5" width="20" height="20"/>
  <text class="fig-note" x="38" y="122" text-anchor="middle">10</text>
  <rect class="stack-c" x="48.5" y="108.5" width="20" height="20"/>
  <text class="fig-note" x="58" y="122" text-anchor="middle">10</text>
  <rect class="stack-c" x="68.5" y="108.5" width="20" height="20"/>
  <text class="fig-note" x="78" y="122" text-anchor="middle">0</text>
  <rect class="stack-c" x="88.5" y="108.5" width="20" height="20"/>
  <text class="fig-note" x="98" y="122" text-anchor="middle">0</text>
  <rect class="stack-f" x="148.5" y="28.5" width="20" height="20"/>
  <text class="fig-text" x="158" y="42" text-anchor="middle">0</text>
  <rect class="stack-f" x="168.5" y="28.5" width="20" height="20"/>
  <text class="fig-text" x="178" y="42" text-anchor="middle">10</text>
  <rect class="stack-c" x="188.5" y="28.5" width="20" height="20"/>
  <text class="fig-note" x="198" y="42" text-anchor="middle">0</text>
  <rect class="stack-f" x="148.5" y="48.5" width="20" height="20"/>
  <text class="fig-text" x="158" y="62" text-anchor="middle">0</text>
  <rect class="stack-f" x="168.5" y="48.5" width="20" height="20"/>
  <text class="fig-text" x="178" y="62" text-anchor="middle">10</text>
  <rect class="stack-c" x="188.5" y="48.5" width="20" height="20"/>
  <text class="fig-note" x="198" y="62" text-anchor="middle">0</text>
  <rect class="stack-c" x="148.5" y="68.5" width="20" height="20"/>
  <text class="fig-note" x="158" y="82" text-anchor="middle">0</text>
  <rect class="stack-c" x="168.5" y="68.5" width="20" height="20"/>
  <text class="fig-note" x="178" y="82" text-anchor="middle">10</text>
  <rect class="stack-c" x="188.5" y="68.5" width="20" height="20"/>
  <text class="fig-note" x="198" y="82" text-anchor="middle">0</text>
  <rect class="stack-c" x="148.5" y="88.5" width="20" height="20"/>
  <text class="fig-note" x="158" y="102" text-anchor="middle">0</text>
  <rect class="stack-c" x="168.5" y="88.5" width="20" height="20"/>
  <text class="fig-note" x="178" y="102" text-anchor="middle">10</text>
  <rect class="stack-c" x="188.5" y="88.5" width="20" height="20"/>
  <text class="fig-note" x="198" y="102" text-anchor="middle">0</text>
  <rect class="stack-c" x="148.5" y="108.5" width="20" height="20"/>
  <text class="fig-note" x="158" y="122" text-anchor="middle">0</text>
  <rect class="stack-c" x="168.5" y="108.5" width="20" height="20"/>
  <text class="fig-note" x="178" y="122" text-anchor="middle">10</text>
  <rect class="stack-c" x="188.5" y="108.5" width="20" height="20"/>
  <text class="fig-note" x="198" y="122" text-anchor="middle">0</text>
  <rect class="stack-me" x="250.5" y="28.5" width="20" height="20"/>
  <text class="fig-text" x="260" y="42" text-anchor="middle">10</text>
  <rect class="stack-c" x="270.5" y="28.5" width="20" height="20"/>
  <text class="fig-note" x="280" y="42" text-anchor="middle">10</text>
  <rect class="stack-c" x="250.5" y="48.5" width="20" height="20"/>
  <text class="fig-note" x="260" y="62" text-anchor="middle">10</text>
  <rect class="stack-c" x="270.5" y="48.5" width="20" height="20"/>
  <text class="fig-note" x="280" y="62" text-anchor="middle">10</text>
  <rect class="stack-c" x="250.5" y="68.5" width="20" height="20"/>
  <text class="fig-note" x="260" y="82" text-anchor="middle">10</text>
  <rect class="stack-c" x="270.5" y="68.5" width="20" height="20"/>
  <text class="fig-note" x="280" y="82" text-anchor="middle">10</text>
  <rect class="stack-c" x="250.5" y="88.5" width="20" height="20"/>
  <text class="fig-note" x="260" y="102" text-anchor="middle">10</text>
  <rect class="stack-c" x="270.5" y="88.5" width="20" height="20"/>
  <text class="fig-note" x="280" y="102" text-anchor="middle">10</text>
  <text class="fig-text" x="58" y="20" text-anchor="middle">image</text>
  <text class="fig-text" x="178" y="20" text-anchor="middle">map 1</text>
  <text class="fig-text" x="270" y="20" text-anchor="middle">map 2</text>
  <text class="fig-note" x="58" y="148" text-anchor="middle">5 x 5</text>
  <text class="fig-note" x="178" y="148" text-anchor="middle">5 x 3</text>
  <text class="fig-note" x="270" y="128" text-anchor="middle">4 x 2</text>
  <path class="fig-line" d="M112 78 L144 78" marker-end="url(#stack-arrow)"/>
  <path class="fig-line" d="M212 78 L246 78" marker-end="url(#stack-arrow)"/>
  <text class="fig-note" x="128" y="70" text-anchor="middle">1 x 3</text>
  <text class="fig-note" x="229" y="70" text-anchor="middle">2 x 2</text>
</svg>
```

```html figure=field
<svg viewBox="0 0 300 184" role="img" aria-label="Receptive fields in one dimension, with kernels 3 wide at stride 1. Four rows of cells: the input has 9, layer 1 has 7, layer 2 has 5, layer 3 has 3. The middle value of layer 3 is highlighted. It reads 3 values of layer 2, which read 5 values of layer 1, which read 7 inputs.">
  <style>.field-c { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .field-f { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); stroke-width: 1; } .field-me { fill: var(--accent); fill-opacity: 0.4; stroke: var(--accent); stroke-width: 1.5; } .field-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.8; }</style>
  <path class="field-wire" d="M87 30 L105 60 M105 30 L105 60 M123 30 L105 60 M105 30 L123 60 M123 30 L123 60 M141 30 L123 60 M123 30 L141 60 M141 30 L141 60 M159 30 L141 60 M141 30 L159 60 M159 30 L159 60 M177 30 L159 60 M159 30 L177 60 M177 30 L177 60 M195 30 L177 60 M105 78 L123 108 M123 78 L123 108 M141 78 L123 108 M123 78 L141 108 M141 78 L141 108 M159 78 L141 108 M141 78 L159 108 M159 78 L159 108 M177 78 L159 108 M123 126 L141 156 M141 126 L141 156 M159 126 L141 156"/>
  <rect class="field-c" x="60.5" y="12.5" width="18" height="18"/>
  <rect class="field-f" x="78.5" y="12.5" width="18" height="18"/>
  <rect class="field-f" x="96.5" y="12.5" width="18" height="18"/>
  <rect class="field-f" x="114.5" y="12.5" width="18" height="18"/>
  <rect class="field-f" x="132.5" y="12.5" width="18" height="18"/>
  <rect class="field-f" x="150.5" y="12.5" width="18" height="18"/>
  <rect class="field-f" x="168.5" y="12.5" width="18" height="18"/>
  <rect class="field-f" x="186.5" y="12.5" width="18" height="18"/>
  <rect class="field-c" x="204.5" y="12.5" width="18" height="18"/>
  <text class="fig-note" x="8" y="25">input</text>
  <text class="fig-text" x="230" y="25">7 inputs</text>
  <rect class="field-c" x="78.5" y="60.5" width="18" height="18"/>
  <rect class="field-f" x="96.5" y="60.5" width="18" height="18"/>
  <rect class="field-f" x="114.5" y="60.5" width="18" height="18"/>
  <rect class="field-f" x="132.5" y="60.5" width="18" height="18"/>
  <rect class="field-f" x="150.5" y="60.5" width="18" height="18"/>
  <rect class="field-f" x="168.5" y="60.5" width="18" height="18"/>
  <rect class="field-c" x="186.5" y="60.5" width="18" height="18"/>
  <text class="fig-note" x="8" y="73">layer 1</text>
  <text class="fig-note" x="230" y="73">5 values</text>
  <rect class="field-c" x="96.5" y="108.5" width="18" height="18"/>
  <rect class="field-f" x="114.5" y="108.5" width="18" height="18"/>
  <rect class="field-f" x="132.5" y="108.5" width="18" height="18"/>
  <rect class="field-f" x="150.5" y="108.5" width="18" height="18"/>
  <rect class="field-c" x="168.5" y="108.5" width="18" height="18"/>
  <text class="fig-note" x="8" y="121">layer 2</text>
  <text class="fig-note" x="230" y="121">3 values</text>
  <rect class="field-c" x="114.5" y="156.5" width="18" height="18"/>
  <rect class="field-me" x="132.5" y="156.5" width="18" height="18"/>
  <rect class="field-c" x="150.5" y="156.5" width="18" height="18"/>
  <text class="fig-text" x="8" y="169">layer 3</text>
  <text class="fig-note" x="230" y="169">1 value</text>
</svg>
```

```html figure=pool
<svg viewBox="0 0 300 248" role="img" aria-label="Max pooling in blocks of 2 by 2. Map A has rows 9 1 0 2, 2 0 7 1, 0 1 3 0, 6 2 8 1 and pools to 9 7 over 6 8. Map B is map A moved one column right, with rows 0 9 1 0, 0 2 0 7, 0 0 1 3, 0 6 2 8. It pools to the same 9 7 over 6 8. The largest value of each block is highlighted.">
  <style>.pool-c { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .pool-max { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1; } .pool-split { fill: none; stroke: var(--fg); stroke-width: 2; }</style>
  <defs><marker id="pool-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="16">map A</text>
  <rect class="pool-max" x="8.5" y="24.5" width="22" height="22"/>
  <text class="fig-text" x="19" y="39" text-anchor="middle">9</text>
  <rect class="pool-c" x="30.5" y="24.5" width="22" height="22"/>
  <text class="fig-note" x="41" y="39" text-anchor="middle">1</text>
  <rect class="pool-c" x="52.5" y="24.5" width="22" height="22"/>
  <text class="fig-note" x="63" y="39" text-anchor="middle">0</text>
  <rect class="pool-c" x="74.5" y="24.5" width="22" height="22"/>
  <text class="fig-note" x="85" y="39" text-anchor="middle">2</text>
  <rect class="pool-c" x="8.5" y="46.5" width="22" height="22"/>
  <text class="fig-note" x="19" y="61" text-anchor="middle">2</text>
  <rect class="pool-c" x="30.5" y="46.5" width="22" height="22"/>
  <text class="fig-note" x="41" y="61" text-anchor="middle">0</text>
  <rect class="pool-max" x="52.5" y="46.5" width="22" height="22"/>
  <text class="fig-text" x="63" y="61" text-anchor="middle">7</text>
  <rect class="pool-c" x="74.5" y="46.5" width="22" height="22"/>
  <text class="fig-note" x="85" y="61" text-anchor="middle">1</text>
  <rect class="pool-c" x="8.5" y="68.5" width="22" height="22"/>
  <text class="fig-note" x="19" y="83" text-anchor="middle">0</text>
  <rect class="pool-c" x="30.5" y="68.5" width="22" height="22"/>
  <text class="fig-note" x="41" y="83" text-anchor="middle">1</text>
  <rect class="pool-c" x="52.5" y="68.5" width="22" height="22"/>
  <text class="fig-note" x="63" y="83" text-anchor="middle">3</text>
  <rect class="pool-c" x="74.5" y="68.5" width="22" height="22"/>
  <text class="fig-note" x="85" y="83" text-anchor="middle">0</text>
  <rect class="pool-max" x="8.5" y="90.5" width="22" height="22"/>
  <text class="fig-text" x="19" y="105" text-anchor="middle">6</text>
  <rect class="pool-c" x="30.5" y="90.5" width="22" height="22"/>
  <text class="fig-note" x="41" y="105" text-anchor="middle">2</text>
  <rect class="pool-max" x="52.5" y="90.5" width="22" height="22"/>
  <text class="fig-text" x="63" y="105" text-anchor="middle">8</text>
  <rect class="pool-c" x="74.5" y="90.5" width="22" height="22"/>
  <text class="fig-note" x="85" y="105" text-anchor="middle">1</text>
  <path class="pool-split" d="M52.5 24 V113 M8 68.5 H97"/>
  <path class="fig-line" d="M108 68 L160 68" marker-end="url(#pool-arrow)"/>
  <text class="fig-note" x="134" y="60" text-anchor="middle">max</text>
  <rect class="pool-max" x="168.5" y="46.5" width="22" height="22"/>
  <text class="fig-text" x="179" y="61" text-anchor="middle">9</text>
  <rect class="pool-max" x="190.5" y="46.5" width="22" height="22"/>
  <text class="fig-text" x="201" y="61" text-anchor="middle">7</text>
  <rect class="pool-max" x="168.5" y="68.5" width="22" height="22"/>
  <text class="fig-text" x="179" y="83" text-anchor="middle">6</text>
  <rect class="pool-max" x="190.5" y="68.5" width="22" height="22"/>
  <text class="fig-text" x="201" y="83" text-anchor="middle">8</text>
  <text class="fig-text" x="8" y="142">map B</text>
  <rect class="pool-c" x="8.5" y="150.5" width="22" height="22"/>
  <text class="fig-note" x="19" y="165" text-anchor="middle">0</text>
  <rect class="pool-max" x="30.5" y="150.5" width="22" height="22"/>
  <text class="fig-text" x="41" y="165" text-anchor="middle">9</text>
  <rect class="pool-c" x="52.5" y="150.5" width="22" height="22"/>
  <text class="fig-note" x="63" y="165" text-anchor="middle">1</text>
  <rect class="pool-c" x="74.5" y="150.5" width="22" height="22"/>
  <text class="fig-note" x="85" y="165" text-anchor="middle">0</text>
  <rect class="pool-c" x="8.5" y="172.5" width="22" height="22"/>
  <text class="fig-note" x="19" y="187" text-anchor="middle">0</text>
  <rect class="pool-c" x="30.5" y="172.5" width="22" height="22"/>
  <text class="fig-note" x="41" y="187" text-anchor="middle">2</text>
  <rect class="pool-c" x="52.5" y="172.5" width="22" height="22"/>
  <text class="fig-note" x="63" y="187" text-anchor="middle">0</text>
  <rect class="pool-max" x="74.5" y="172.5" width="22" height="22"/>
  <text class="fig-text" x="85" y="187" text-anchor="middle">7</text>
  <rect class="pool-c" x="8.5" y="194.5" width="22" height="22"/>
  <text class="fig-note" x="19" y="209" text-anchor="middle">0</text>
  <rect class="pool-c" x="30.5" y="194.5" width="22" height="22"/>
  <text class="fig-note" x="41" y="209" text-anchor="middle">0</text>
  <rect class="pool-c" x="52.5" y="194.5" width="22" height="22"/>
  <text class="fig-note" x="63" y="209" text-anchor="middle">1</text>
  <rect class="pool-c" x="74.5" y="194.5" width="22" height="22"/>
  <text class="fig-note" x="85" y="209" text-anchor="middle">3</text>
  <rect class="pool-c" x="8.5" y="216.5" width="22" height="22"/>
  <text class="fig-note" x="19" y="231" text-anchor="middle">0</text>
  <rect class="pool-max" x="30.5" y="216.5" width="22" height="22"/>
  <text class="fig-text" x="41" y="231" text-anchor="middle">6</text>
  <rect class="pool-c" x="52.5" y="216.5" width="22" height="22"/>
  <text class="fig-note" x="63" y="231" text-anchor="middle">2</text>
  <rect class="pool-max" x="74.5" y="216.5" width="22" height="22"/>
  <text class="fig-text" x="85" y="231" text-anchor="middle">8</text>
  <path class="pool-split" d="M52.5 150 V239 M8 194.5 H97"/>
  <path class="fig-line" d="M108 194 L160 194" marker-end="url(#pool-arrow)"/>
  <text class="fig-note" x="134" y="186" text-anchor="middle">max</text>
  <rect class="pool-max" x="168.5" y="172.5" width="22" height="22"/>
  <text class="fig-text" x="179" y="187" text-anchor="middle">9</text>
  <rect class="pool-max" x="190.5" y="172.5" width="22" height="22"/>
  <text class="fig-text" x="201" y="187" text-anchor="middle">7</text>
  <rect class="pool-max" x="168.5" y="194.5" width="22" height="22"/>
  <text class="fig-text" x="179" y="209" text-anchor="middle">6</text>
  <rect class="pool-max" x="190.5" y="194.5" width="22" height="22"/>
  <text class="fig-text" x="201" y="209" text-anchor="middle">8</text>
  <text class="fig-note" x="190" y="124" text-anchor="middle">the same result</text>
</svg>
```

```html figure=pipeline
<svg viewBox="0 0 300 312" role="img" aria-label="The stages of a CNN from top to bottom, joined by arrows: input image; then convolution, ReLU and pooling inside a dashed box marked repeat N times; then flatten, fully connected layers and output. A note beside the input says height by width by channels. Beside the last three stages a small fully connected network is drawn left to right: a column of five cells, the flattened row, each joined to three hidden nodes, each joined to two output nodes.">
  <style>.pipeline-rep { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 5 3; } .pipeline-cell { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .pipeline-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .pipeline-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; stroke-width: 1; }</style>
  <defs><marker id="pipeline-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" x="24.5" y="8.5" width="120" height="26" rx="4" id="pipeline-b0"/>
  <text class="fig-note" x="84" y="25" text-anchor="middle">input image</text>
  <text class="fig-note" x="160" y="25">H x W x C</text>
  <rect class="fig-box" x="24.5" y="56.5" width="120" height="26" rx="4" id="pipeline-b1"/>
  <text class="fig-text" x="84" y="73" text-anchor="middle">convolution</text>
  <rect class="fig-box" x="24.5" y="96.5" width="120" height="26" rx="4" id="pipeline-b2"/>
  <text class="fig-note" x="84" y="113" text-anchor="middle">ReLU</text>
  <rect class="fig-box" x="24.5" y="136.5" width="120" height="26" rx="4" id="pipeline-b3"/>
  <text class="fig-text" x="84" y="153" text-anchor="middle">pooling</text>
  <rect class="fig-box" x="24.5" y="188.5" width="120" height="26" rx="4" id="pipeline-b4"/>
  <text class="fig-note" x="84" y="205" text-anchor="middle">flatten</text>
  <rect class="fig-box" x="24.5" y="232.5" width="120" height="26" rx="4" id="pipeline-b5"/>
  <text class="fig-note" x="84" y="249" text-anchor="middle">fully connected</text>
  <rect class="fig-box" x="24.5" y="276.5" width="120" height="26" rx="4" id="pipeline-b6"/>
  <text class="fig-note" x="84" y="293" text-anchor="middle">output</text>
  <path class="fig-line" d="M84.5 34.5 L84.5 56.5" marker-end="url(#pipeline-arrow)" data-to="pipeline-b1"/>
  <path class="fig-line" d="M84.5 82.5 L84.5 96.5" marker-end="url(#pipeline-arrow)" data-to="pipeline-b2"/>
  <path class="fig-line" d="M84.5 122.5 L84.5 136.5" marker-end="url(#pipeline-arrow)" data-to="pipeline-b3"/>
  <path class="fig-line" d="M84.5 162.5 L84.5 188.5" marker-end="url(#pipeline-arrow)" data-to="pipeline-b4"/>
  <path class="fig-line" d="M84.5 214.5 L84.5 232.5" marker-end="url(#pipeline-arrow)" data-to="pipeline-b5"/>
  <path class="fig-line" d="M84.5 258.5 L84.5 276.5" marker-end="url(#pipeline-arrow)" data-to="pipeline-b6"/>
  <rect class="pipeline-rep" x="12.5" y="48.5" width="144" height="122" rx="6"/>
  <text class="fig-text" x="166" y="108">repeat N times</text>
  <path class="pipeline-wire" d="M187 196 L228 205 M187 196 L228 232 M187 196 L228 259 M187 214 L228 205 M187 214 L228 232 M187 214 L228 259 M187 232 L228 205 M187 232 L228 232 M187 232 L228 259 M187 250 L228 205 M187 250 L228 232 M187 250 L228 259 M187 268 L228 205 M187 268 L228 232 M187 268 L228 259 M228 205 L276 218 M228 205 L276 246 M228 232 L276 218 M228 232 L276 246 M228 259 L276 218 M228 259 L276 246"/>
  <rect class="pipeline-cell" x="173.5" y="189.5" width="14" height="14"/>
  <rect class="pipeline-cell" x="173.5" y="207.5" width="14" height="14"/>
  <rect class="pipeline-cell" x="173.5" y="225.5" width="14" height="14"/>
  <rect class="pipeline-cell" x="173.5" y="243.5" width="14" height="14"/>
  <rect class="pipeline-cell" x="173.5" y="261.5" width="14" height="14"/>
  <circle class="pipeline-node" cx="228" cy="205" r="8"/>
  <circle class="pipeline-node" cx="228" cy="232" r="8"/>
  <circle class="pipeline-node" cx="228" cy="259" r="8"/>
  <circle class="pipeline-node" cx="276" cy="218" r="8"/>
  <circle class="pipeline-node" cx="276" cy="246" r="8"/>
  <text class="fig-note" x="180" y="294" text-anchor="middle">row</text>
  <text class="fig-note" x="228" y="294" text-anchor="middle">hidden</text>
  <text class="fig-note" x="276" y="294" text-anchor="middle">output</text>
</svg>
```

```html figure=flatten
<svg viewBox="0 0 300 160" role="img" aria-label="Two feature maps of 2 by 2, map 1 with rows 0.5 0.75 and 0.1 0.9, map 2 with rows 0.2 0 and 0.6 0.3, are unrolled into one row of 8 numbers: 0.5, 0.75, 0.1, 0.9, 0.2, 0, 0.6, 0.3. Map 1 and the first four numbers of the row are highlighted.">
  <style>.flatten-c { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .flatten-one { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); stroke-width: 1; }</style>
  <defs><marker id="flatten-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="94" y="18" text-anchor="middle">map 1</text>
  <rect class="flatten-one" x="64.5" y="26.5" width="30" height="30"/>
  <text class="fig-text" x="79" y="45" text-anchor="middle">0.5</text>
  <rect class="flatten-one" x="94.5" y="26.5" width="30" height="30"/>
  <text class="fig-text" x="109" y="45" text-anchor="middle">0.75</text>
  <rect class="flatten-one" x="64.5" y="56.5" width="30" height="30"/>
  <text class="fig-text" x="79" y="75" text-anchor="middle">0.1</text>
  <rect class="flatten-one" x="94.5" y="56.5" width="30" height="30"/>
  <text class="fig-text" x="109" y="75" text-anchor="middle">0.9</text>
  <text class="fig-text" x="206" y="18" text-anchor="middle">map 2</text>
  <rect class="flatten-c" x="176.5" y="26.5" width="30" height="30"/>
  <text class="fig-note" x="191" y="45" text-anchor="middle">0.2</text>
  <rect class="flatten-c" x="206.5" y="26.5" width="30" height="30"/>
  <text class="fig-note" x="221" y="45" text-anchor="middle">0</text>
  <rect class="flatten-c" x="176.5" y="56.5" width="30" height="30"/>
  <text class="fig-note" x="191" y="75" text-anchor="middle">0.6</text>
  <rect class="flatten-c" x="206.5" y="56.5" width="30" height="30"/>
  <text class="fig-note" x="221" y="75" text-anchor="middle">0.3</text>
  <path class="fig-line" d="M150.5 74 L150.5 104" marker-end="url(#flatten-arrow)"/>
  <rect class="flatten-one" x="14.5" y="110.5" width="34" height="28"/>
  <text class="fig-text" x="31" y="128" text-anchor="middle">0.5</text>
  <rect class="flatten-one" x="48.5" y="110.5" width="34" height="28"/>
  <text class="fig-text" x="65" y="128" text-anchor="middle">0.75</text>
  <rect class="flatten-one" x="82.5" y="110.5" width="34" height="28"/>
  <text class="fig-text" x="99" y="128" text-anchor="middle">0.1</text>
  <rect class="flatten-one" x="116.5" y="110.5" width="34" height="28"/>
  <text class="fig-text" x="133" y="128" text-anchor="middle">0.9</text>
  <rect class="flatten-c" x="150.5" y="110.5" width="34" height="28"/>
  <text class="fig-note" x="167" y="128" text-anchor="middle">0.2</text>
  <rect class="flatten-c" x="184.5" y="110.5" width="34" height="28"/>
  <text class="fig-note" x="201" y="128" text-anchor="middle">0</text>
  <rect class="flatten-c" x="218.5" y="110.5" width="34" height="28"/>
  <text class="fig-note" x="235" y="128" text-anchor="middle">0.6</text>
  <rect class="flatten-c" x="252.5" y="110.5" width="34" height="28"/>
  <text class="fig-note" x="269" y="128" text-anchor="middle">0.3</text>
  <text class="fig-note" x="150" y="156" text-anchor="middle">one row: 2 x 2 x 2 = 8 numbers</text>
</svg>
```

```html figure=shapes
<svg viewBox="0 0 300 250" role="img" aria-label="A small CNN, its feature maps drawn as blocks to scale. Top row: the input, 32 by 32 by 3, a stack of three squares; convolution 1 with six 5 by 5 filters gives 28 by 28 by 6, a slightly smaller stack of six; max pooling of 2 by 2 gives 14 by 14 by 6, half as wide and half as tall. Bottom row: convolution 2 gives 10 by 10 by 16, a stack of sixteen small squares; pooling 2 gives 5 by 5 by 16; then a fully connected layer of 120 values, drawn as a tall bar, and an output of 10, a short bar.">
  <style>.shapes-sq { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .shapes-fill { stroke: none; } .shapes-edge { fill: none; }</style>
  <defs><marker id="shapes-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="shapes-sq" x="14.5" y="14.5" width="64" height="64"/>
  <rect class="shapes-sq" x="11.5" y="17.5" width="64" height="64"/>
  <rect class="shapes-sq" x="8.5" y="20.5" width="64" height="64"/>
  <text class="fig-note" x="43" y="104" text-anchor="middle">32 x 32 x 3</text>
  <text class="fig-text" x="43" y="120" text-anchor="middle">input</text>
  <rect class="shapes-sq" x="127.5" y="13.5" width="56" height="56"/>
  <rect class="shapes-sq" x="124.5" y="16.5" width="56" height="56"/>
  <rect class="shapes-sq" x="121.5" y="19.5" width="56" height="56"/>
  <rect class="shapes-sq" x="118.5" y="22.5" width="56" height="56"/>
  <rect class="shapes-sq" x="115.5" y="25.5" width="56" height="56"/>
  <rect class="shapes-sq" x="112.5" y="28.5" width="56" height="56"/>
  <text class="fig-note" x="147.5" y="104" text-anchor="middle">28 x 28 x 6</text>
  <text class="fig-text" x="147.5" y="120" text-anchor="middle">conv 1</text>
  <rect class="shapes-sq" x="232.5" y="41.5" width="28" height="28"/>
  <rect class="shapes-sq" x="229.5" y="44.5" width="28" height="28"/>
  <rect class="shapes-sq" x="226.5" y="47.5" width="28" height="28"/>
  <rect class="shapes-sq" x="223.5" y="50.5" width="28" height="28"/>
  <rect class="shapes-sq" x="220.5" y="53.5" width="28" height="28"/>
  <rect class="shapes-sq" x="217.5" y="56.5" width="28" height="28"/>
  <text class="fig-note" x="238.5" y="104" text-anchor="middle">14 x 14 x 6</text>
  <text class="fig-text" x="238.5" y="120" text-anchor="middle">pool</text>
  <path class="fig-line" d="M83 64 L107 64" marker-end="url(#shapes-arrow)"/>
  <path class="fig-line" d="M188 64 L212 64" marker-end="url(#shapes-arrow)"/>
  <rect class="shapes-sq" x="53.5" y="150.5" width="20" height="20"/>
  <rect class="shapes-sq" x="51.5" y="152.5" width="20" height="20"/>
  <rect class="shapes-sq" x="49.5" y="154.5" width="20" height="20"/>
  <rect class="shapes-sq" x="47.5" y="156.5" width="20" height="20"/>
  <rect class="shapes-sq" x="45.5" y="158.5" width="20" height="20"/>
  <rect class="shapes-sq" x="43.5" y="160.5" width="20" height="20"/>
  <rect class="shapes-sq" x="41.5" y="162.5" width="20" height="20"/>
  <rect class="shapes-sq" x="39.5" y="164.5" width="20" height="20"/>
  <rect class="shapes-sq" x="37.5" y="166.5" width="20" height="20"/>
  <rect class="shapes-sq" x="35.5" y="168.5" width="20" height="20"/>
  <rect class="shapes-sq" x="33.5" y="170.5" width="20" height="20"/>
  <rect class="shapes-sq" x="31.5" y="172.5" width="20" height="20"/>
  <rect class="shapes-sq" x="29.5" y="174.5" width="20" height="20"/>
  <rect class="shapes-sq" x="27.5" y="176.5" width="20" height="20"/>
  <rect class="shapes-sq" x="25.5" y="178.5" width="20" height="20"/>
  <rect class="shapes-sq" x="23.5" y="180.5" width="20" height="20"/>
  <text class="fig-note" x="48.5" y="224" text-anchor="middle">10 x 10 x 16</text>
  <text class="fig-text" x="48.5" y="240" text-anchor="middle">conv 2</text>
  <path class="fig-line" d="M80 198 L112 198" marker-end="url(#shapes-arrow)"/>
  <rect class="shapes-sq" x="150.5" y="160.5" width="10" height="10"/>
  <rect class="shapes-sq" x="148.5" y="162.5" width="10" height="10"/>
  <rect class="shapes-sq" x="146.5" y="164.5" width="10" height="10"/>
  <rect class="shapes-sq" x="144.5" y="166.5" width="10" height="10"/>
  <rect class="shapes-sq" x="142.5" y="168.5" width="10" height="10"/>
  <rect class="shapes-sq" x="140.5" y="170.5" width="10" height="10"/>
  <rect class="shapes-sq" x="138.5" y="172.5" width="10" height="10"/>
  <rect class="shapes-sq" x="136.5" y="174.5" width="10" height="10"/>
  <rect class="shapes-sq" x="134.5" y="176.5" width="10" height="10"/>
  <rect class="shapes-sq" x="132.5" y="178.5" width="10" height="10"/>
  <rect class="shapes-sq" x="130.5" y="180.5" width="10" height="10"/>
  <rect class="shapes-sq" x="128.5" y="182.5" width="10" height="10"/>
  <rect class="shapes-sq" x="126.5" y="184.5" width="10" height="10"/>
  <rect class="shapes-sq" x="124.5" y="186.5" width="10" height="10"/>
  <rect class="shapes-sq" x="122.5" y="188.5" width="10" height="10"/>
  <rect class="shapes-sq" x="120.5" y="190.5" width="10" height="10"/>
  <text class="fig-note" x="140.5" y="224" text-anchor="middle">5 x 5 x 16</text>
  <text class="fig-text" x="140.5" y="240" text-anchor="middle">pool 2</text>
  <path class="fig-line" d="M166 198 L204 198" marker-end="url(#shapes-arrow)"/>
  <rect class="shapes-sq shapes-fill" x="210.5" y="140.5" width="8" height="60" data-value="120" data-dim="h"/><rect class="shapes-sq shapes-edge" x="210.5" y="140.5" width="8" height="60"/>
  <text class="fig-note" x="214.5" y="224" text-anchor="middle">120</text>
  <text class="fig-text" x="214.5" y="240" text-anchor="middle">fc</text>
  <path class="fig-line" d="M224 198 L260 198" marker-end="url(#shapes-arrow)"/>
  <rect class="shapes-sq shapes-fill" x="266.5" y="195.5" width="8" height="5" data-value="10" data-dim="h"/><rect class="shapes-sq shapes-edge" x="266.5" y="195.5" width="8" height="5"/>
  <text class="fig-note" x="270.5" y="224" text-anchor="middle">10</text>
  <text class="fig-text" x="270.5" y="240" text-anchor="middle">output</text>
</svg>
```
