## Figures

```html figure=onebyone
<svg viewBox="0 0 300 276" role="img" aria-label="Top: an input stack of 6 feature maps, H by W by 6, goes through a 1 by 1 convolution with 3 filters and gives a stack of 3 maps, H by W by 3, the same height and width. One pixel is highlighted at the same place in every map of both stacks. Bottom: at that pixel the 6 channel values are joined to 3 outputs by 18 connections, like a small fully connected layer; the same 18 weights and 3 biases are used at every pixel.">
<style>.onebyone-sheet { fill: var(--surface); stroke: var(--muted); stroke-width: 1.2; } .onebyone-px { fill: var(--accent); fill-opacity: 0.35; stroke: var(--accent); stroke-width: 1.2; } .onebyone-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .onebyone-out { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .onebyone-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .onebyone-sep { fill: none; stroke: var(--line); }</style>
<defs><marker id="onebyone-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<rect class="onebyone-sheet" x="38.5" y="20.5" width="48" height="48"/>
<rect class="onebyone-sheet" x="32.5" y="26.5" width="48" height="48"/>
<rect class="onebyone-sheet" x="26.5" y="32.5" width="48" height="48"/>
<rect class="onebyone-sheet" x="20.5" y="38.5" width="48" height="48"/>
<rect class="onebyone-sheet" x="14.5" y="44.5" width="48" height="48"/>
<rect class="onebyone-sheet" x="8.5" y="50.5" width="48" height="48"/>
<rect class="onebyone-px" x="52.5" y="32.5" width="8" height="8"/>
<rect class="onebyone-px" x="46.5" y="38.5" width="8" height="8"/>
<rect class="onebyone-px" x="40.5" y="44.5" width="8" height="8"/>
<rect class="onebyone-px" x="34.5" y="50.5" width="8" height="8"/>
<rect class="onebyone-px" x="28.5" y="56.5" width="8" height="8"/>
<rect class="onebyone-px" x="22.5" y="62.5" width="8" height="8"/>
<rect class="onebyone-sheet" x="224.5" y="38.5" width="48" height="48"/>
<rect class="onebyone-sheet" x="218.5" y="44.5" width="48" height="48"/>
<rect class="onebyone-sheet" x="212.5" y="50.5" width="48" height="48"/>
<rect class="onebyone-px" x="238.5" y="50.5" width="8" height="8"/>
<rect class="onebyone-px" x="232.5" y="56.5" width="8" height="8"/>
<rect class="onebyone-px" x="226.5" y="62.5" width="8" height="8"/>
<path class="fig-line" d="M94 74 H206" marker-end="url(#onebyone-arrow)"/>
<text class="fig-text" x="150" y="64" text-anchor="middle">1 x 1 conv</text>
<text class="fig-note" x="150" y="90" text-anchor="middle">3 filters</text>
<text class="fig-note" x="47" y="116" text-anchor="middle">H x W x 6</text>
<text class="fig-note" x="242" y="116" text-anchor="middle">H x W x 3</text>
<path class="onebyone-sep" d="M8 130.5 H292"/>
<text class="fig-text" x="8" y="150">at every pixel</text>
<path class="onebyone-wire" d="M126.7 154.0 L203.3 177.0 M126.3 155.1 L203.7 193.9 M125.7 156.0 L204.3 211.0 M127.0 170.7 L203.0 178.3 M126.7 172.0 L203.3 195.0 M126.3 173.1 L203.7 211.9 M127.0 187.3 L203.0 179.7 M127.0 188.7 L203.0 196.3 M126.7 190.0 L203.3 213.0 M126.7 204.0 L203.3 181.0 M127.0 205.3 L203.0 197.7 M127.0 206.7 L203.0 214.3 M126.3 220.9 L203.7 182.1 M126.7 222.0 L203.3 199.0 M127.0 223.3 L203.0 215.7 M125.7 238.0 L204.3 183.0 M126.3 238.9 L203.7 200.1 M126.7 240.0 L203.3 217.0"/>
<circle class="onebyone-node" cx="120" cy="152" r="7"/>
<circle class="onebyone-node" cx="120" cy="170" r="7"/>
<circle class="onebyone-node" cx="120" cy="188" r="7"/>
<circle class="onebyone-node" cx="120" cy="206" r="7"/>
<circle class="onebyone-node" cx="120" cy="224" r="7"/>
<circle class="onebyone-node" cx="120" cy="242" r="7"/>
<circle class="onebyone-out" cx="210" cy="179" r="7"/>
<circle class="onebyone-out" cx="210" cy="197" r="7"/>
<circle class="onebyone-out" cx="210" cy="215" r="7"/>
<text class="fig-note" x="104" y="201" text-anchor="end">6 channels</text>
<text class="fig-note" x="226" y="201">3 outputs</text>
<text class="fig-text" x="165" y="266" text-anchor="middle">18 weights + 3 biases</text>
</svg>
```

```html figure=worked
<svg viewBox="0 0 300 284" role="img" aria-label="Top: the input, 2 by 2 by 3, as three 2 by 2 grids. Channel 1 is 2 1, 3 2. Channel 2 is 3 4, 2 1. Channel 3 is 1 2, 4 3. The top left pixel, 2 3 1, is highlighted. Middle: filter 1 has the weights 1, minus 1, 2, one under each channel, and bias 1. Filter 2 has 0, 2, minus 1 and bias minus 1. Bottom: the output, 2 by 2 by 2. Map 1 is 2 2, 10 8. Map 2 is 4 5, minus 1 minus 2. The top left values, 2 and 4, are highlighted.">
<style>.worked-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .worked-hi { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .worked-w { fill: var(--muted); fill-opacity: 0.14; stroke: var(--muted); stroke-opacity: 0.6; }</style>
<text class="fig-text" x="8" y="16">input 2 x 2 x 3</text>
<g data-count="4">
<rect class="worked-hi" x="70.5" y="26.5" width="26" height="26" data-item/>
<rect class="worked-cell" x="96.5" y="26.5" width="26" height="26" data-item/>
<rect class="worked-cell" x="70.5" y="52.5" width="26" height="26" data-item/>
<rect class="worked-cell" x="96.5" y="52.5" width="26" height="26" data-item/>
</g>
<text class="fig-text" x="83.5" y="43.5" text-anchor="middle">2</text>
<text class="fig-text" x="109.5" y="43.5" text-anchor="middle">1</text>
<text class="fig-text" x="83.5" y="69.5" text-anchor="middle">3</text>
<text class="fig-text" x="109.5" y="69.5" text-anchor="middle">2</text>
<text class="fig-note" x="96" y="94" text-anchor="middle">channel 1</text>
<g data-count="4">
<rect class="worked-hi" x="150.5" y="26.5" width="26" height="26" data-item/>
<rect class="worked-cell" x="176.5" y="26.5" width="26" height="26" data-item/>
<rect class="worked-cell" x="150.5" y="52.5" width="26" height="26" data-item/>
<rect class="worked-cell" x="176.5" y="52.5" width="26" height="26" data-item/>
</g>
<text class="fig-text" x="163.5" y="43.5" text-anchor="middle">3</text>
<text class="fig-text" x="189.5" y="43.5" text-anchor="middle">4</text>
<text class="fig-text" x="163.5" y="69.5" text-anchor="middle">2</text>
<text class="fig-text" x="189.5" y="69.5" text-anchor="middle">1</text>
<text class="fig-note" x="176" y="94" text-anchor="middle">channel 2</text>
<g data-count="4">
<rect class="worked-hi" x="230.5" y="26.5" width="26" height="26" data-item/>
<rect class="worked-cell" x="256.5" y="26.5" width="26" height="26" data-item/>
<rect class="worked-cell" x="230.5" y="52.5" width="26" height="26" data-item/>
<rect class="worked-cell" x="256.5" y="52.5" width="26" height="26" data-item/>
</g>
<text class="fig-text" x="243.5" y="43.5" text-anchor="middle">1</text>
<text class="fig-text" x="269.5" y="43.5" text-anchor="middle">2</text>
<text class="fig-text" x="243.5" y="69.5" text-anchor="middle">4</text>
<text class="fig-text" x="269.5" y="69.5" text-anchor="middle">3</text>
<text class="fig-note" x="256" y="94" text-anchor="middle">channel 3</text>
<rect class="worked-w" x="83.5" y="106.5" width="26" height="26"/>
<text class="fig-text" x="96.5" y="123.5" text-anchor="middle">1</text>
<rect class="worked-w" x="163.5" y="106.5" width="26" height="26"/>
<text class="fig-text" x="176.5" y="123.5" text-anchor="middle">−1</text>
<rect class="worked-w" x="243.5" y="106.5" width="26" height="26"/>
<text class="fig-text" x="256.5" y="123.5" text-anchor="middle">2</text>
<text class="fig-text" x="8" y="117">filter 1</text>
<text class="fig-note" x="8" y="131">bias 1</text>
<rect class="worked-w" x="83.5" y="142.5" width="26" height="26"/>
<text class="fig-text" x="96.5" y="159.5" text-anchor="middle">0</text>
<rect class="worked-w" x="163.5" y="142.5" width="26" height="26"/>
<text class="fig-text" x="176.5" y="159.5" text-anchor="middle">2</text>
<rect class="worked-w" x="243.5" y="142.5" width="26" height="26"/>
<text class="fig-text" x="256.5" y="159.5" text-anchor="middle">−1</text>
<text class="fig-text" x="8" y="153">filter 2</text>
<text class="fig-note" x="8" y="167">bias −1</text>
<text class="fig-text" x="8" y="196">output 2 x 2 x 2</text>
<g data-count="4">
<rect class="worked-hi" x="110.5" y="206.5" width="26" height="26" data-item/>
<rect class="worked-cell" x="136.5" y="206.5" width="26" height="26" data-item/>
<rect class="worked-cell" x="110.5" y="232.5" width="26" height="26" data-item/>
<rect class="worked-cell" x="136.5" y="232.5" width="26" height="26" data-item/>
</g>
<text class="fig-text" x="123.5" y="223.5" text-anchor="middle">2</text>
<text class="fig-text" x="149.5" y="223.5" text-anchor="middle">2</text>
<text class="fig-text" x="123.5" y="249.5" text-anchor="middle">10</text>
<text class="fig-text" x="149.5" y="249.5" text-anchor="middle">8</text>
<text class="fig-note" x="136" y="274" text-anchor="middle">map 1</text>
<g data-count="4">
<rect class="worked-hi" x="190.5" y="206.5" width="26" height="26" data-item/>
<rect class="worked-cell" x="216.5" y="206.5" width="26" height="26" data-item/>
<rect class="worked-cell" x="190.5" y="232.5" width="26" height="26" data-item/>
<rect class="worked-cell" x="216.5" y="232.5" width="26" height="26" data-item/>
</g>
<text class="fig-text" x="203.5" y="223.5" text-anchor="middle">4</text>
<text class="fig-text" x="229.5" y="223.5" text-anchor="middle">5</text>
<text class="fig-text" x="203.5" y="249.5" text-anchor="middle">−1</text>
<text class="fig-text" x="229.5" y="249.5" text-anchor="middle">−2</text>
<text class="fig-note" x="216" y="274" text-anchor="middle">map 2</text>
</svg>
```

```html figure=bottleneck
<svg viewBox="0 0 300 312" role="img" aria-label="Two ways from 256 channels to 256 channels, drawn top to bottom, with each bar as wide as its number of channels. Left, direct: one 5 by 5 convolution from 256 to 256 channels, 1,638,400 weights. Right, bottleneck: a 1 by 1 convolution down to 64 channels, 16,384 weights; a 5 by 5 convolution from 64 to 64, 102,400 weights; a 1 by 1 convolution back up to 256, 16,384 weights. Total 135,168 weights, about 12 times fewer. Biases are left out.">
<style>.bottleneck-bar { fill: var(--muted); fill-opacity: 0.22; stroke: var(--muted); } .bottleneck-one { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; } .bottleneck-fill { stroke: none; } .bottleneck-edge { fill: none; }</style>
<defs><marker id="bottleneck-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-note" x="76" y="16" text-anchor="middle">direct</text>
<text class="fig-note" x="224" y="16" text-anchor="middle">bottleneck</text>
<rect class="bottleneck-bar bottleneck-fill" x="16.5" y="104.5" width="120" height="18" data-value="256" data-dim="w"/><rect class="bottleneck-bar bottleneck-edge" x="16.5" y="104.5" width="120" height="18"/>
<text class="fig-text" x="76" y="117" text-anchor="middle">256</text>
<path class="fig-line" d="M76 123 V136" marker-end="url(#bottleneck-arrow)" data-to="bottleneck-l"/>
<rect class="fig-box" id="bottleneck-l" x="20.5" y="136.5" width="112" height="34" rx="4"/>
<text class="fig-text" x="76" y="151" text-anchor="middle">5 x 5, 256</text>
<text class="fig-note" x="76" y="165" text-anchor="middle">1,638,400</text>
<path class="fig-line" d="M76 171 V184" marker-end="url(#bottleneck-arrow)"/>
<rect class="bottleneck-bar bottleneck-fill" x="16.5" y="184.5" width="120" height="18" data-value="256" data-dim="w"/><rect class="bottleneck-bar bottleneck-edge" x="16.5" y="184.5" width="120" height="18"/>
<text class="fig-text" x="76" y="197" text-anchor="middle">256</text>
<rect class="bottleneck-bar bottleneck-fill" x="164.5" y="24.5" width="120" height="18" data-value="256" data-dim="w"/><rect class="bottleneck-bar bottleneck-edge" x="164.5" y="24.5" width="120" height="18"/>
<text class="fig-text" x="224" y="37" text-anchor="middle">256</text>
<path class="fig-line" d="M224 43 V56" marker-end="url(#bottleneck-arrow)" data-to="bottleneck-r1"/>
<rect class="bottleneck-one" id="bottleneck-r1" x="168.5" y="56.5" width="112" height="34" rx="4"/>
<text class="fig-text" x="224" y="71" text-anchor="middle">1 x 1, 64</text>
<text class="fig-text" x="224" y="85" text-anchor="middle">16,384</text>
<path class="fig-line" d="M224 91 V104" marker-end="url(#bottleneck-arrow)"/>
<rect class="bottleneck-bar bottleneck-fill" x="209.5" y="104.5" width="30" height="18" data-value="64" data-dim="w"/><rect class="bottleneck-bar bottleneck-edge" x="209.5" y="104.5" width="30" height="18"/>
<text class="fig-text" x="224" y="117" text-anchor="middle">64</text>
<path class="fig-line" d="M224 123 V136" marker-end="url(#bottleneck-arrow)" data-to="bottleneck-r2"/>
<rect class="fig-box" id="bottleneck-r2" x="168.5" y="136.5" width="112" height="34" rx="4"/>
<text class="fig-text" x="224" y="151" text-anchor="middle">5 x 5, 64</text>
<text class="fig-note" x="224" y="165" text-anchor="middle">102,400</text>
<path class="fig-line" d="M224 171 V184" marker-end="url(#bottleneck-arrow)"/>
<rect class="bottleneck-bar bottleneck-fill" x="209.5" y="184.5" width="30" height="18" data-value="64" data-dim="w"/><rect class="bottleneck-bar bottleneck-edge" x="209.5" y="184.5" width="30" height="18"/>
<text class="fig-text" x="224" y="197" text-anchor="middle">64</text>
<path class="fig-line" d="M224 203 V216" marker-end="url(#bottleneck-arrow)" data-to="bottleneck-r3"/>
<rect class="bottleneck-one" id="bottleneck-r3" x="168.5" y="216.5" width="112" height="34" rx="4"/>
<text class="fig-text" x="224" y="231" text-anchor="middle">1 x 1, 256</text>
<text class="fig-text" x="224" y="245" text-anchor="middle">16,384</text>
<path class="fig-line" d="M224 251 V264" marker-end="url(#bottleneck-arrow)"/>
<rect class="bottleneck-bar bottleneck-fill" x="164.5" y="264.5" width="120" height="18" data-value="256" data-dim="w"/><rect class="bottleneck-bar bottleneck-edge" x="164.5" y="264.5" width="120" height="18"/>
<text class="fig-text" x="224" y="277" text-anchor="middle">256</text>
<text class="fig-text" x="76" y="302" text-anchor="middle">1,638,400</text>
<text class="fig-text" x="224" y="302" text-anchor="middle">135,168</text>
</svg>
```

```html figure=nin
<svg viewBox="0 0 300 240" role="img" aria-label="Two chains of stages, top to bottom. Left, an ordinary convolution: patch, then a k by k convolution, then ReLU, then the output. Right, a Network in Network block: patch, then a k by k convolution with ReLU, then a 1 by 1 convolution with ReLU, then another 1 by 1 convolution with ReLU, highlighted, then the output.">
<style>.nin-one { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
<defs><marker id="nin-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-note" x="70" y="16" text-anchor="middle">ordinary conv</text>
<text class="fig-note" x="214" y="16" text-anchor="middle">NiN block</text>
<rect class="fig-box" id="nin-l0" x="18.5" y="26.5" width="104" height="26" rx="4"/>
<text class="fig-note" x="70" y="43" text-anchor="middle">patch</text>
<path class="fig-line" d="M70 53 V70" marker-end="url(#nin-arrow)" data-to="nin-l1"/>
<rect class="fig-box" id="nin-l1" x="18.5" y="70.5" width="104" height="26" rx="4"/>
<text class="fig-note" x="70" y="87" text-anchor="middle">k x k conv</text>
<path class="fig-line" d="M70 97 V114" marker-end="url(#nin-arrow)" data-to="nin-l2"/>
<rect class="fig-box" id="nin-l2" x="18.5" y="114.5" width="104" height="26" rx="4"/>
<text class="fig-note" x="70" y="131" text-anchor="middle">ReLU</text>
<path class="fig-line" d="M70 141 V202" marker-end="url(#nin-arrow)" data-to="nin-l3"/>
<rect class="fig-box" id="nin-l3" x="18.5" y="202.5" width="104" height="26" rx="4"/>
<text class="fig-note" x="70" y="219" text-anchor="middle">output</text>
<rect class="fig-box" id="nin-r0" x="144.5" y="26.5" width="140" height="26" rx="4"/>
<text class="fig-note" x="214" y="43" text-anchor="middle">patch</text>
<path class="fig-line" d="M214 53 V70" marker-end="url(#nin-arrow)" data-to="nin-r1"/>
<rect class="fig-box" id="nin-r1" x="144.5" y="70.5" width="140" height="26" rx="4"/>
<text class="fig-note" x="214" y="87" text-anchor="middle">k x k conv, ReLU</text>
<path class="fig-line" d="M214 97 V114" marker-end="url(#nin-arrow)" data-to="nin-r2"/>
<rect class="nin-one" id="nin-r2" x="144.5" y="114.5" width="140" height="26" rx="4"/>
<text class="fig-text" x="214" y="131" text-anchor="middle">1x1 conv, ReLU</text>
<path class="fig-line" d="M214 141 V158" marker-end="url(#nin-arrow)" data-to="nin-r3"/>
<rect class="nin-one" id="nin-r3" x="144.5" y="158.5" width="140" height="26" rx="4"/>
<text class="fig-text" x="214" y="175" text-anchor="middle">1x1 conv, ReLU</text>
<path class="fig-line" d="M214 185 V202" marker-end="url(#nin-arrow)" data-to="nin-r4"/>
<rect class="fig-box" id="nin-r4" x="144.5" y="202.5" width="140" height="26" rx="4"/>
<text class="fig-note" x="214" y="219" text-anchor="middle">output</text>
</svg>
```

```html figure=gap
<svg viewBox="0 0 300 206" role="img" aria-label="Global average pooling for three classes. The cat map, 6 8, 4 6, averages to 6. The dog map, 2 0, 1 1, averages to 1. The bird map, 0 1, 0 3, averages to 1. A softmax turns 6, 1, 1 into 0.987, 0.007, 0.007. The cat row is highlighted.">
<style>.gap-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .gap-hi { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .gap-val { fill: var(--surface); stroke: var(--muted); stroke-width: 1.2; }</style>
<defs><marker id="gap-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-note" x="98" y="16" text-anchor="middle">last maps</text>
<text class="fig-note" x="182" y="16" text-anchor="middle">average</text>
<text class="fig-note" x="258" y="16" text-anchor="middle">softmax</text>
<text class="fig-text" x="8" y="54">cat</text>
<g data-count="4">
<rect class="gap-hi" x="76.5" y="28.5" width="22" height="22" data-item/>
<rect class="gap-hi" x="98.5" y="28.5" width="22" height="22" data-item/>
<rect class="gap-hi" x="76.5" y="50.5" width="22" height="22" data-item/>
<rect class="gap-hi" x="98.5" y="50.5" width="22" height="22" data-item/>
</g>
<text class="fig-text" x="87.5" y="43.5" text-anchor="middle">6</text>
<text class="fig-text" x="109.5" y="43.5" text-anchor="middle">8</text>
<text class="fig-text" x="87.5" y="65.5" text-anchor="middle">4</text>
<text class="fig-text" x="109.5" y="65.5" text-anchor="middle">6</text>
<path class="fig-line" d="M126 50 H166" marker-end="url(#gap-arrow)" data-to="gap-v0"/>
<rect class="gap-hi" id="gap-v0" x="166.5" y="37.5" width="32" height="26" rx="4"/>
<text class="fig-text" x="182.5" y="54.5" text-anchor="middle">6</text>
<path class="fig-line" d="M202 50 H228" marker-end="url(#gap-arrow)"/>
<text class="fig-text" x="234" y="54">0.987</text>
<text class="fig-note" x="8" y="114">dog</text>
<g data-count="4">
<rect class="gap-cell" x="76.5" y="88.5" width="22" height="22" data-item/>
<rect class="gap-cell" x="98.5" y="88.5" width="22" height="22" data-item/>
<rect class="gap-cell" x="76.5" y="110.5" width="22" height="22" data-item/>
<rect class="gap-cell" x="98.5" y="110.5" width="22" height="22" data-item/>
</g>
<text class="fig-text" x="87.5" y="103.5" text-anchor="middle">2</text>
<text class="fig-text" x="109.5" y="103.5" text-anchor="middle">0</text>
<text class="fig-text" x="87.5" y="125.5" text-anchor="middle">1</text>
<text class="fig-text" x="109.5" y="125.5" text-anchor="middle">1</text>
<path class="fig-line" d="M126 110 H166" marker-end="url(#gap-arrow)" data-to="gap-v1"/>
<rect class="gap-val" id="gap-v1" x="166.5" y="97.5" width="32" height="26" rx="4"/>
<text class="fig-text" x="182.5" y="114.5" text-anchor="middle">1</text>
<path class="fig-line" d="M202 110 H228" marker-end="url(#gap-arrow)"/>
<text class="fig-note" x="234" y="114">0.007</text>
<text class="fig-note" x="8" y="174">bird</text>
<g data-count="4">
<rect class="gap-cell" x="76.5" y="148.5" width="22" height="22" data-item/>
<rect class="gap-cell" x="98.5" y="148.5" width="22" height="22" data-item/>
<rect class="gap-cell" x="76.5" y="170.5" width="22" height="22" data-item/>
<rect class="gap-cell" x="98.5" y="170.5" width="22" height="22" data-item/>
</g>
<text class="fig-text" x="87.5" y="163.5" text-anchor="middle">0</text>
<text class="fig-text" x="109.5" y="163.5" text-anchor="middle">1</text>
<text class="fig-text" x="87.5" y="185.5" text-anchor="middle">0</text>
<text class="fig-text" x="109.5" y="185.5" text-anchor="middle">3</text>
<path class="fig-line" d="M126 170 H166" marker-end="url(#gap-arrow)" data-to="gap-v2"/>
<rect class="gap-val" id="gap-v2" x="166.5" y="157.5" width="32" height="26" rx="4"/>
<text class="fig-text" x="182.5" y="174.5" text-anchor="middle">1</text>
<path class="fig-line" d="M202 170 H228" marker-end="url(#gap-arrow)"/>
<text class="fig-note" x="234" y="174">0.007</text>
</svg>
```

```html figure=inception
<svg viewBox="0 0 300 202" role="img" aria-label="The Inception module with 1 by 1 reductions. The previous layer, 28 by 28 by 256, feeds four branches side by side. Branch 1: a 1 by 1 convolution with 64 filters. Branch 2: a 1 by 1 convolution down to 96 channels, highlighted, then a 3 by 3 convolution with 128 filters. Branch 3: a 1 by 1 convolution down to 16 channels, highlighted, then a 5 by 5 convolution with 32 filters. Branch 4: 3 by 3 max pooling, then a 1 by 1 convolution with 32 filters, highlighted. The four outputs, 64, 128, 32 and 32 channels, are concatenated into 28 by 28 by 256.">
<style>.inception-one { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
<defs><marker id="inception-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<rect class="fig-box" x="24.5" y="8.5" width="252" height="26" rx="4"/>
<text class="fig-note" x="150.5" y="25.5" text-anchor="middle">previous layer, 28x28x256</text>
<path class="fig-line" d="M40.5 35 V112" marker-end="url(#inception-arrow)" data-to="inception-a3"/>
<rect class="fig-box" id="inception-a3" x="7.5" y="112.5" width="66" height="26" rx="4"/>
<text class="fig-note" x="40.5" y="129.5" text-anchor="middle">1x1, 64</text>
<path class="fig-line" d="M112.5 35 V60" marker-end="url(#inception-arrow)" data-to="inception-b2"/>
<rect class="inception-one" id="inception-b2" x="79.5" y="60.5" width="66" height="26" rx="4"/>
<text class="fig-text" x="112.5" y="77.5" text-anchor="middle">1x1, 96</text>
<path class="fig-line" d="M112.5 87 V112" marker-end="url(#inception-arrow)" data-to="inception-b3"/>
<rect class="fig-box" id="inception-b3" x="79.5" y="112.5" width="66" height="26" rx="4"/>
<text class="fig-note" x="112.5" y="129.5" text-anchor="middle">3x3, 128</text>
<path class="fig-line" d="M184.5 35 V60" marker-end="url(#inception-arrow)" data-to="inception-c2"/>
<rect class="inception-one" id="inception-c2" x="151.5" y="60.5" width="66" height="26" rx="4"/>
<text class="fig-text" x="184.5" y="77.5" text-anchor="middle">1x1, 16</text>
<path class="fig-line" d="M184.5 87 V112" marker-end="url(#inception-arrow)" data-to="inception-c3"/>
<rect class="fig-box" id="inception-c3" x="151.5" y="112.5" width="66" height="26" rx="4"/>
<text class="fig-note" x="184.5" y="129.5" text-anchor="middle">5x5, 32</text>
<path class="fig-line" d="M256.5 35 V60" marker-end="url(#inception-arrow)" data-to="inception-d2"/>
<rect class="fig-box" id="inception-d2" x="223.5" y="60.5" width="66" height="26" rx="4"/>
<text class="fig-note" x="256.5" y="77.5" text-anchor="middle">3x3 pool</text>
<path class="fig-line" d="M256.5 87 V112" marker-end="url(#inception-arrow)" data-to="inception-d3"/>
<rect class="inception-one" id="inception-d3" x="223.5" y="112.5" width="66" height="26" rx="4"/>
<text class="fig-text" x="256.5" y="129.5" text-anchor="middle">1x1, 32</text>
<path class="fig-line" d="M40.5 139 V166" marker-end="url(#inception-arrow)" data-to="inception-cat"/>
<text class="fig-note" x="46" y="157">64</text>
<path class="fig-line" d="M112.5 139 V166" marker-end="url(#inception-arrow)" data-to="inception-cat"/>
<text class="fig-note" x="118" y="157">128</text>
<path class="fig-line" d="M184.5 139 V166" marker-end="url(#inception-arrow)" data-to="inception-cat"/>
<text class="fig-note" x="190" y="157">32</text>
<path class="fig-line" d="M256.5 139 V166" marker-end="url(#inception-arrow)" data-to="inception-cat"/>
<text class="fig-note" x="262" y="157">32</text>
<rect class="fig-box" id="inception-cat" x="24.5" y="166.5" width="252" height="26" rx="4"/>
<text class="fig-text" x="150.5" y="183.5" text-anchor="middle">concatenate: 28x28x256</text>
</svg>
```

```html figure=inception-cost
<svg viewBox="0 0 300 158" role="img" aria-label="Multiplications in the 3 by 3 and 5 by 5 branches of the Inception module, as two bars on one scale. Naive: 231.2 million for the 3 by 3 convolution and 160.6 million for the 5 by 5, 391.8 million in all. With 1 by 1 reductions: 19.3 million for the 1 by 1 to 96, 86.7 million for the 3 by 3, 3.2 million for the 1 by 1 to 16 and 10.0 million for the 5 by 5, 119.2 million in all, with the 1 by 1 parts highlighted. About 3.3 times fewer.">
<style>.inception-cost-big { fill: var(--muted); fill-opacity: 0.22; stroke: var(--muted); } .inception-cost-one { fill: var(--accent); fill-opacity: 0.5; stroke: var(--accent); } .inception-cost-fill { stroke: none; } .inception-cost-edge { fill: none; }</style>
<text class="fig-text" x="16" y="22">naive: 391.8 M</text>
<rect class="inception-cost-big inception-cost-fill" x="16.0" y="30" width="159.34" height="20" data-value="231.211008" data-dim="w"/><rect class="inception-cost-big inception-cost-edge" x="16.0" y="30" width="159.34" height="20"/>
<rect class="inception-cost-big inception-cost-fill" x="175.34" y="30" width="110.66" height="20" data-value="160.5632" data-dim="w"/><rect class="inception-cost-big inception-cost-edge" x="175.34" y="30" width="110.66" height="20"/>
<text class="fig-text" x="95.7" y="44" text-anchor="middle">3x3</text>
<text class="fig-text" x="230.7" y="44" text-anchor="middle">5x5</text>
<text class="fig-text" x="16" y="82">with 1x1: 119.2 M</text>
<rect class="inception-cost-one inception-cost-fill" x="16.0" y="90" width="13.28" height="20" data-value="19.267584" data-dim="w"/><rect class="inception-cost-one inception-cost-edge" x="16.0" y="90" width="13.28" height="20"/>
<rect class="inception-cost-big inception-cost-fill" x="29.28" y="90" width="59.75" height="20" data-value="86.704128" data-dim="w"/><rect class="inception-cost-big inception-cost-edge" x="29.28" y="90" width="59.75" height="20"/>
<rect class="inception-cost-one inception-cost-fill" x="89.03" y="90" width="2.21" height="20"/><rect class="inception-cost-one inception-cost-edge" x="89.03" y="90" width="2.21" height="20"/>
<rect class="inception-cost-big inception-cost-fill" x="91.25" y="90" width="6.92" height="20"/><rect class="inception-cost-big inception-cost-edge" x="91.25" y="90" width="6.92" height="20"/>
<text class="fig-text" x="59.2" y="104" text-anchor="middle">3x3</text>
<text class="fig-note" x="104" y="104">1x1, 5x5</text>
<text class="fig-note" x="16" y="130">1x1 19.3 + 3x3 86.7</text>
<text class="fig-note" x="16" y="146">+ 1x1 3.2 + 5x5 10.0 (millions)</text>
</svg>
```
