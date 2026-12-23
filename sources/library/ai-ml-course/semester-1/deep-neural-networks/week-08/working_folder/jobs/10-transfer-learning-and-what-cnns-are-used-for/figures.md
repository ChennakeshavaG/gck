## Figures

```html figure=reuse
<svg viewBox="0 0 300 186" role="img" aria-label="Two networks, one above the other, each a chain of four convolution blocks and a head. Top, trained on ImageNet: the blocks find edges, textures, parts and objects, and the head, drawn dashed and marked removed, picks one of 1,000 classes. Arrows run down from each top block to the block below, marked copied weights. Bottom, the new task of 5 dog breeds: the same four blocks and a new, highlighted head with 5 outputs.">
  <style>.reuse-new { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .reuse-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; }</style>
  <defs><marker id="reuse-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="16">pre-trained</text>
  <rect class="fig-box" id="reuse-a1" x="8.5" y="26.5" width="42" height="36" rx="4"/>
  <rect class="fig-box" id="reuse-a2" x="64.5" y="26.5" width="42" height="36" rx="4"/>
  <rect class="fig-box" id="reuse-a3" x="120.5" y="26.5" width="42" height="36" rx="4"/>
  <rect class="fig-box" id="reuse-a4" x="176.5" y="26.5" width="42" height="36" rx="4"/>
  <rect class="reuse-old" id="reuse-a5" x="232.5" y="26.5" width="60" height="36" rx="4"/>
  <path class="fig-line" d="M50.5 44.5 H64.5" marker-end="url(#reuse-arrow)" data-to="reuse-a2"/>
  <path class="fig-line" d="M106.5 44.5 H120.5" marker-end="url(#reuse-arrow)" data-to="reuse-a3"/>
  <path class="fig-line" d="M162.5 44.5 H176.5" marker-end="url(#reuse-arrow)" data-to="reuse-a4"/>
  <path class="fig-line" d="M218.5 44.5 H232.5" marker-end="url(#reuse-arrow)" data-to="reuse-a5"/>
  <text class="fig-note" x="262.5" y="41" text-anchor="middle">1,000</text>
  <text class="fig-note" x="262.5" y="55" text-anchor="middle">classes</text>
  <text class="fig-note" x="29.5" y="78" text-anchor="middle">edges</text>
  <text class="fig-note" x="85.5" y="78" text-anchor="middle">textures</text>
  <text class="fig-note" x="141.5" y="78" text-anchor="middle">parts</text>
  <text class="fig-note" x="197.5" y="78" text-anchor="middle">objects</text>
  <text class="fig-note" x="262.5" y="78" text-anchor="middle">removed</text>
  <path class="fig-line" d="M29.5 84 V100.5" marker-end="url(#reuse-arrow)" data-to="reuse-b1"/>
  <path class="fig-line" d="M85.5 84 V100.5" marker-end="url(#reuse-arrow)" data-to="reuse-b2"/>
  <path class="fig-line" d="M141.5 84 V100.5" marker-end="url(#reuse-arrow)" data-to="reuse-b3"/>
  <path class="fig-line" d="M197.5 84 V100.5" marker-end="url(#reuse-arrow)" data-to="reuse-b4"/>
  <rect class="fig-box" id="reuse-b1" x="8.5" y="100.5" width="42" height="36" rx="4"/>
  <rect class="fig-box" id="reuse-b2" x="64.5" y="100.5" width="42" height="36" rx="4"/>
  <rect class="fig-box" id="reuse-b3" x="120.5" y="100.5" width="42" height="36" rx="4"/>
  <rect class="fig-box" id="reuse-b4" x="176.5" y="100.5" width="42" height="36" rx="4"/>
  <rect class="reuse-new" id="reuse-b5" x="232.5" y="100.5" width="60" height="36" rx="4"/>
  <path class="fig-line" d="M50.5 118.5 H64.5" marker-end="url(#reuse-arrow)" data-to="reuse-b2"/>
  <path class="fig-line" d="M106.5 118.5 H120.5" marker-end="url(#reuse-arrow)" data-to="reuse-b3"/>
  <path class="fig-line" d="M162.5 118.5 H176.5" marker-end="url(#reuse-arrow)" data-to="reuse-b4"/>
  <path class="fig-line" d="M218.5 118.5 H232.5" marker-end="url(#reuse-arrow)" data-to="reuse-b5"/>
  <text class="fig-text" x="262.5" y="115" text-anchor="middle">5</text>
  <text class="fig-text" x="262.5" y="129" text-anchor="middle">breeds</text>
  <text class="fig-note" x="113.5" y="152" text-anchor="middle">copied weights</text>
  <text class="fig-text" x="262.5" y="152" text-anchor="middle">new head</text>
  <text class="fig-text" x="8" y="176">new task</text>
</svg>
```

```html figure=strategies
<svg viewBox="0 0 300 264" role="img" aria-label="Four rows, each the same network of conv 1 to conv 4 and a head, drawn as five segments, with a key under the column names: plain means frozen, filled means trains. Feature extraction: four frozen segments and a training head. Selective fine-tuning: conv 1 and conv 2 frozen, conv 3, conv 4 and the head training. Fine-tuning: all five training, with small steps. Train every layer: all five training, from a random start or from pre-trained weights.">
  <style>.strategies-on { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="38" y="16" text-anchor="middle">conv 1</text>
  <text class="fig-note" x="94" y="16" text-anchor="middle">conv 2</text>
  <text class="fig-note" x="150" y="16" text-anchor="middle">conv 3</text>
  <text class="fig-note" x="206" y="16" text-anchor="middle">conv 4</text>
  <text class="fig-note" x="262" y="16" text-anchor="middle">head</text>
  <rect class="fig-box" x="12.5" y="27.5" width="16" height="10" rx="2"/>
  <text class="fig-note" x="34" y="36">frozen</text>
  <rect class="strategies-on" x="80.5" y="27.5" width="16" height="10" rx="2"/>
  <text class="fig-note" x="102" y="36">trains</text>
  <g transform="translate(0 18)">
  <text class="fig-text" x="12" y="38">feature extraction</text>
  <rect class="fig-box" x="12.5" y="46.5" width="51" height="24" rx="3"/>
  <rect class="fig-box" x="68.5" y="46.5" width="51" height="24" rx="3"/>
  <rect class="fig-box" x="124.5" y="46.5" width="51" height="24" rx="3"/>
  <rect class="fig-box" x="180.5" y="46.5" width="51" height="24" rx="3"/>
  <rect class="strategies-on" x="236.5" y="46.5" width="51" height="24" rx="3"/>
  <text class="fig-text" x="12" y="94">selective fine-tuning</text>
  <rect class="fig-box" x="12.5" y="102.5" width="51" height="24" rx="3"/>
  <rect class="fig-box" x="68.5" y="102.5" width="51" height="24" rx="3"/>
  <rect class="strategies-on" x="124.5" y="102.5" width="51" height="24" rx="3"/>
  <rect class="strategies-on" x="180.5" y="102.5" width="51" height="24" rx="3"/>
  <rect class="strategies-on" x="236.5" y="102.5" width="51" height="24" rx="3"/>
  <text class="fig-text" x="12" y="150">fine-tuning</text>
  <text class="fig-note" x="288" y="150" text-anchor="end">small steps</text>
  <rect class="strategies-on" x="12.5" y="158.5" width="51" height="24" rx="3"/>
  <rect class="strategies-on" x="68.5" y="158.5" width="51" height="24" rx="3"/>
  <rect class="strategies-on" x="124.5" y="158.5" width="51" height="24" rx="3"/>
  <rect class="strategies-on" x="180.5" y="158.5" width="51" height="24" rx="3"/>
  <rect class="strategies-on" x="236.5" y="158.5" width="51" height="24" rx="3"/>
  <text class="fig-text" x="12" y="206">train every layer</text>
  <text class="fig-note" x="288" y="206" text-anchor="end">random or pre-trained</text>
  <rect class="strategies-on" x="12.5" y="214.5" width="51" height="24" rx="3"/>
  <rect class="strategies-on" x="68.5" y="214.5" width="51" height="24" rx="3"/>
  <rect class="strategies-on" x="124.5" y="214.5" width="51" height="24" rx="3"/>
  <rect class="strategies-on" x="180.5" y="214.5" width="51" height="24" rx="3"/>
  <rect class="strategies-on" x="236.5" y="214.5" width="51" height="24" rx="3"/>
  </g>
</svg>
```

```html figure=grid
<svg viewBox="0 0 300 136" role="img" aria-label="A two by two grid. Across: small data set, large data set. Down: similar to ImageNet, different. Small and similar: feature extraction. Large and similar: fine-tune all layers. Small and different: selective fine-tuning. Large and different: train every layer.">
  <text class="fig-text" x="98" y="16" text-anchor="middle">small data set</text>
  <text class="fig-text" x="230" y="16" text-anchor="middle">large data set</text>
  <text class="fig-text" x="20" y="50" text-anchor="middle" transform="rotate(-90 20 50)">similar</text>
  <text class="fig-text" x="20" y="102" text-anchor="middle" transform="rotate(-90 20 102)">different</text>
  <rect class="fig-box" x="32.5" y="24.5" width="132" height="52"/>
  <rect class="fig-box" x="164.5" y="24.5" width="132" height="52"/>
  <rect class="fig-box" x="32.5" y="76.5" width="132" height="52"/>
  <rect class="fig-box" x="164.5" y="76.5" width="132" height="52"/>
  <text class="fig-text" x="42" y="46">feature</text>
  <text class="fig-text" x="42" y="60">extraction</text>
  <text class="fig-text" x="174" y="46">fine-tune</text>
  <text class="fig-text" x="174" y="60">all layers</text>
  <text class="fig-text" x="42" y="98">selective</text>
  <text class="fig-text" x="42" y="112">fine-tuning</text>
  <text class="fig-text" x="174" y="98">train every</text>
  <text class="fig-text" x="174" y="112">layer</text>
</svg>
```

```html figure=tasks
<svg viewBox="0 0 300 228" role="img" aria-label="Three copies of the same small scene, a dog on the left and a ball on the right, one above the other. Classification: the scene, with one label for the whole image, dog. Object detection: the same scene with a highlighted box around the dog labelled dog and a box around the ball labelled ball. Semantic segmentation: the scene as a grid of cells, the cells covered by the dog highlighted and the cells covered by the ball shaded, so every pixel has a class.">
  <style>.tasks-ink { fill: none; stroke: var(--muted); stroke-width: 1.5; } .tasks-box { fill: none; stroke: var(--accent); stroke-width: 1.5; } .tasks-dog { fill: var(--accent); fill-opacity: 0.35; } .tasks-ball { fill: var(--fg); fill-opacity: 0.3; } .tasks-grid { fill: none; stroke: var(--line); stroke-width: 0.5; }</style>
  <rect class="fig-box" x="8.5" y="8.5" width="96" height="60"/>
  <ellipse class="tasks-ink" cx="36" cy="48" rx="18" ry="9"/>
  <circle class="tasks-ink" cx="58" cy="38" r="7"/>
  <path class="tasks-ink" d="M23 54 h6 v10 h-6 z M43 54 h6 v10 h-6 z M54 33 L56 27 L60 32 M18 46 L11 39"/>
  <circle class="tasks-ink" cx="86" cy="58" r="6"/>
  <text class="fig-text" x="116" y="22">classification</text>
  <text class="fig-note" x="116" y="40">one label for the</text>
  <text class="fig-note" x="116" y="54">whole image: dog</text>
  <rect class="fig-box" x="8.5" y="84.5" width="96" height="60"/>
  <ellipse class="tasks-ink" cx="36" cy="124" rx="18" ry="9"/>
  <circle class="tasks-ink" cx="58" cy="114" r="7"/>
  <path class="tasks-ink" d="M23 130 h6 v10 h-6 z M43 130 h6 v10 h-6 z M54 109 L56 103 L60 108 M18 122 L11 115"/>
  <circle class="tasks-ink" cx="86" cy="134" r="6"/>
  <rect class="tasks-box" x="10.5" y="100.5" width="56" height="42"/>
  <rect class="tasks-box" x="78.5" y="126.5" width="16" height="16"/>
  <text class="fig-text" x="12" y="97">dog</text>
  <text class="fig-text" x="100" y="122" text-anchor="end">ball</text>
  <text class="fig-text" x="116" y="98">object detection</text>
  <text class="fig-note" x="116" y="116">a box and a label</text>
  <text class="fig-note" x="116" y="130">for each object</text>
  <rect class="fig-box" x="8.5" y="160.5" width="96" height="60"/>
  <path class="tasks-dog" d="M50 184h6v6h-6z M56 184h6v6h-6z M26 190h6v6h-6z M32 190h6v6h-6z M38 190h6v6h-6z M44 190h6v6h-6z M50 190h6v6h-6z M56 190h6v6h-6z M20 196h6v6h-6z M26 196h6v6h-6z M32 196h6v6h-6z M38 196h6v6h-6z M44 196h6v6h-6z M50 196h6v6h-6z M20 202h6v6h-6z M26 202h6v6h-6z M32 202h6v6h-6z M38 202h6v6h-6z M44 202h6v6h-6z M20 208h6v6h-6z M26 208h6v6h-6z M44 208h6v6h-6z"/>
  <path class="tasks-ball" d="M80 202h6v6h-6z M86 202h6v6h-6z M80 208h6v6h-6z M86 208h6v6h-6z"/>
  <path class="tasks-grid" d="M14 160 V220 M20 160 V220 M26 160 V220 M32 160 V220 M38 160 V220 M44 160 V220 M50 160 V220 M56 160 V220 M62 160 V220 M68 160 V220 M74 160 V220 M80 160 V220 M86 160 V220 M92 160 V220 M98 160 V220 M8 166 H104 M8 172 H104 M8 178 H104 M8 184 H104 M8 190 H104 M8 196 H104 M8 202 H104 M8 208 H104 M8 214 H104"/>
  <ellipse class="tasks-ink" cx="36" cy="200" rx="18" ry="9"/>
  <circle class="tasks-ink" cx="58" cy="190" r="7"/>
  <path class="tasks-ink" d="M23 206 h6 v10 h-6 z M43 206 h6 v10 h-6 z M54 185 L56 179 L60 184 M18 198 L11 191"/>
  <circle class="tasks-ink" cx="86" cy="210" r="6"/>
  <text class="fig-text" x="116" y="174">semantic segmentation</text>
  <text class="fig-note" x="116" y="192">a class for each pixel:</text>
  <text class="fig-note" x="116" y="206">dog, ball or neither</text>
</svg>
```

```html figure=augment
<svg viewBox="0 0 300 104" role="img" aria-label="Five small squares in a row, each holding a simple drawing of a house with a door on one side and a window on the other. Original. Flipped: the door and window swap sides. Rotated: the house tilted. Cropped: a closer view, cut off at the edges. Dimmer: the same house, fainter. Below: every copy keeps the label house.">
  <style>.augment-ink { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-linejoin: round; }</style>
  <defs><clipPath id="augment-clip"><rect x="188" y="8" width="48" height="48"/></clipPath></defs>
  <rect class="fig-box" x="8.5" y="8.5" width="48" height="48"/>
  <rect class="fig-box" x="68.5" y="8.5" width="48" height="48"/>
  <rect class="fig-box" x="128.5" y="8.5" width="48" height="48"/>
  <rect class="fig-box" x="188.5" y="8.5" width="48" height="48"/>
  <rect class="fig-box" x="248.5" y="8.5" width="48" height="48"/>
  <path class="augment-ink" d="M17 30 L32 16 L47 30 Z M20 30 h24 v18 h-24 z M23 38 h6 v10 h-6 z M35 34 h6 v6 h-6 z"/>
  <path class="augment-ink" d="M77 30 L92 16 L107 30 Z M80 30 h24 v18 h-24 z M95 38 h6 v10 h-6 z M83 34 h6 v6 h-6 z"/>
  <path class="augment-ink" transform="rotate(20 152 32)" d="M137 30 L152 16 L167 30 Z M140 30 h24 v18 h-24 z M143 38 h6 v10 h-6 z M155 34 h6 v6 h-6 z"/>
  <g clip-path="url(#augment-clip)"><path class="augment-ink" transform="translate(212 32) scale(1.6) translate(-212 -32)" d="M197 30 L212 16 L227 30 Z M200 30 h24 v18 h-24 z M203 38 h6 v10 h-6 z M215 34 h6 v6 h-6 z"/></g>
  <path class="augment-ink" opacity="0.4" d="M257 30 L272 16 L287 30 Z M260 30 h24 v18 h-24 z M263 38 h6 v10 h-6 z M275 34 h6 v6 h-6 z"/>
  <text class="fig-note" x="32" y="72" text-anchor="middle">original</text>
  <text class="fig-note" x="92" y="72" text-anchor="middle">flipped</text>
  <text class="fig-note" x="152" y="72" text-anchor="middle">rotated</text>
  <text class="fig-note" x="212" y="72" text-anchor="middle">cropped</text>
  <text class="fig-note" x="272" y="72" text-anchor="middle">dimmer</text>
  <text class="fig-text" x="150" y="94" text-anchor="middle">same label: house</text>
</svg>
```
