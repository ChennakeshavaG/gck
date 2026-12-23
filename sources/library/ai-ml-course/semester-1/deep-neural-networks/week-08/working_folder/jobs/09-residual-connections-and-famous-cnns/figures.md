## Figures

```html figure=timeline
<svg viewBox="0 0 300 236" role="img" aria-label="Six CNNs listed by year, each with a bar for its number of layers with weights, drawn to scale, and its parameter count. LeNet-5, 1998: 5 layers, 60 thousand parameters. AlexNet, 2012: 8 layers, 60 million. VGG-16, 2014: 16 layers, 138 million. GoogLeNet, 2014: 22 layers, 5 million. ResNet-50, 2015: 50 layers, 25.6 million. ResNet-152, 2015: 152 layers, 60 million. The two ResNet bars are highlighted.">
  <style>.timeline-bar { fill: var(--muted); fill-opacity: 0.45; } .timeline-res { fill: var(--accent); }</style>
  <text class="fig-note" x="128" y="16">layers with weights</text>
  <text class="fig-note" x="8" y="40">LeNet-5, 1998</text>
  <text class="fig-note" x="8" y="54">60K parameters</text>
  <rect class="timeline-bar" x="128" y="36" width="4.6" height="12" data-value="5" data-dim="w"/>
  <text class="fig-note" x="137" y="46">5</text>
  <text class="fig-note" x="8" y="74">AlexNet, 2012</text>
  <text class="fig-note" x="8" y="88">60M parameters</text>
  <rect class="timeline-bar" x="128" y="70" width="7.4" height="12" data-value="8" data-dim="w"/>
  <text class="fig-note" x="140" y="80">8</text>
  <text class="fig-note" x="8" y="108">VGG-16, 2014</text>
  <text class="fig-note" x="8" y="122">138M parameters</text>
  <rect class="timeline-bar" x="128" y="104" width="14.7" height="12" data-value="16" data-dim="w"/>
  <text class="fig-note" x="147" y="114">16</text>
  <text class="fig-note" x="8" y="142">GoogLeNet, 2014</text>
  <text class="fig-note" x="8" y="156">5M parameters</text>
  <rect class="timeline-bar" x="128" y="138" width="20.3" height="12" data-value="22" data-dim="w"/>
  <text class="fig-note" x="153" y="148">22</text>
  <text class="fig-text" x="8" y="176">ResNet-50, 2015</text>
  <text class="fig-note" x="8" y="190">25.6M parameters</text>
  <rect class="timeline-res" x="128" y="172" width="46.1" height="12" data-value="50" data-dim="w"/>
  <text class="fig-text" x="178" y="182">50</text>
  <text class="fig-text" x="8" y="210">ResNet-152, 2015</text>
  <text class="fig-note" x="8" y="224">60M parameters</text>
  <rect class="timeline-res" x="128" y="206" width="140" height="12" data-value="152" data-dim="w"/>
  <text class="fig-text" x="272" y="216">152</text>
</svg>
```

```html figure=families
<svg viewBox="0 0 300 192" role="img" aria-label="Three rows of layer marks, one mark per layer, on one scale. Tall boxes are convolutions, short boxes pooling, circles fully connected layers. LeNet-5: conv, pool, conv, pool, then three fully connected. AlexNet: conv, pool, conv, pool, three conv, pool, then three fully connected. VGG-16: two conv, pool, two conv, pool, three conv, pool, three conv, pool, three conv, pool, then three fully connected; it is the longest row.">
  <style>.families-conv { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.2; } .families-pool { fill: var(--surface); stroke: var(--muted); stroke-width: 1.2; } .families-fc { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .families-lead { stroke: var(--muted); stroke-width: 1; }</style>
  <text class="fig-note" x="23" y="30" text-anchor="middle">pool</text>
  <path class="families-lead" d="M23 34 V46"/>
  <rect class="families-conv" x="8" y="40" width="8" height="24"/>
  <rect class="families-pool" x="19" y="47" width="8" height="10"/>
  <rect class="families-conv" x="30" y="40" width="8" height="24"/>
  <rect class="families-pool" x="41" y="47" width="8" height="10"/>
  <circle class="families-fc" cx="56" cy="52" r="4"/>
  <circle class="families-fc" cx="67" cy="52" r="4"/>
  <circle class="families-fc" cx="78" cy="52" r="4"/>
  <text class="fig-text" x="92" y="56">LeNet-5</text>
  <path class="families-lead" d="M12 65 V70 M56 57 V70"/>
  <text class="fig-note" x="8" y="82">conv</text>
  <text class="fig-note" x="50" y="82">fully connected</text>
  <rect class="families-conv" x="8" y="108" width="8" height="24"/>
  <rect class="families-pool" x="19" y="115" width="8" height="10"/>
  <rect class="families-conv" x="30" y="108" width="8" height="24"/>
  <rect class="families-pool" x="41" y="115" width="8" height="10"/>
  <rect class="families-conv" x="52" y="108" width="8" height="24"/>
  <rect class="families-conv" x="63" y="108" width="8" height="24"/>
  <rect class="families-conv" x="74" y="108" width="8" height="24"/>
  <rect class="families-pool" x="85" y="115" width="8" height="10"/>
  <circle class="families-fc" cx="100" cy="120" r="4"/>
  <circle class="families-fc" cx="111" cy="120" r="4"/>
  <circle class="families-fc" cx="122" cy="120" r="4"/>
  <text class="fig-text" x="136" y="124">AlexNet</text>
  <rect class="families-conv" x="8" y="156" width="8" height="24"/>
  <rect class="families-conv" x="19" y="156" width="8" height="24"/>
  <rect class="families-pool" x="30" y="163" width="8" height="10"/>
  <rect class="families-conv" x="41" y="156" width="8" height="24"/>
  <rect class="families-conv" x="52" y="156" width="8" height="24"/>
  <rect class="families-pool" x="63" y="163" width="8" height="10"/>
  <rect class="families-conv" x="74" y="156" width="8" height="24"/>
  <rect class="families-conv" x="85" y="156" width="8" height="24"/>
  <rect class="families-conv" x="96" y="156" width="8" height="24"/>
  <rect class="families-pool" x="107" y="163" width="8" height="10"/>
  <rect class="families-conv" x="118" y="156" width="8" height="24"/>
  <rect class="families-conv" x="129" y="156" width="8" height="24"/>
  <rect class="families-conv" x="140" y="156" width="8" height="24"/>
  <rect class="families-pool" x="151" y="163" width="8" height="10"/>
  <rect class="families-conv" x="162" y="156" width="8" height="24"/>
  <rect class="families-conv" x="173" y="156" width="8" height="24"/>
  <rect class="families-conv" x="184" y="156" width="8" height="24"/>
  <rect class="families-pool" x="195" y="163" width="8" height="10"/>
  <circle class="families-fc" cx="210" cy="168" r="4"/>
  <circle class="families-fc" cx="221" cy="168" r="4"/>
  <circle class="families-fc" cx="232" cy="168" r="4"/>
  <text class="fig-text" x="244" y="172">VGG-16</text>
</svg>
```

```html figure=degrade
<svg viewBox="0 0 300 176" role="img" aria-label="A line chart of training error against training steps. Two curves start at the same error. The curve for 20 layers falls fast and ends low. The curve for 56 layers, highlighted, falls more slowly and ends higher, staying above the 20-layer curve throughout. The shape is illustrative.">
  <style>.degrade-deep { fill: none; stroke: var(--accent); stroke-width: 2; } .degrade-shallow { fill: none; stroke: var(--muted); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M40 24 V150 H284"/>
  <text class="fig-note" x="44" y="16">training error</text>
  <text class="fig-note" x="284" y="166" text-anchor="end">training steps</text>
  <path class="degrade-shallow" d="M40.0 42.9 L46.1 51.3 L52.2 58.9 L58.3 65.8 L64.4 72.0 L70.5 77.6 L76.6 82.7 L82.7 87.3 L88.8 91.5 L94.9 95.2 L101.0 98.7 L107.1 101.7 L113.2 104.5 L119.3 107.1 L125.4 109.4 L131.5 111.4 L137.6 113.3 L143.7 115.0 L149.8 116.5 L155.9 117.9 L162.0 119.2 L168.1 120.3 L174.2 121.3 L180.3 122.3 L186.4 123.1 L192.5 123.9 L198.6 124.5 L204.7 125.2 L210.8 125.7 L216.9 126.2 L223.0 126.7 L229.1 127.1 L235.2 127.5 L241.3 127.8 L247.4 128.2 L253.5 128.4 L259.6 128.7 L265.7 128.9 L271.8 129.1 L277.9 129.3 L284.0 129.5"/>
  <path class="degrade-deep" d="M40.0 42.9 L46.1 46.8 L52.2 50.4 L58.3 53.8 L64.4 57.0 L70.5 59.9 L76.6 62.7 L82.7 65.2 L88.8 67.6 L94.9 69.8 L101.0 71.8 L107.1 73.8 L113.2 75.5 L119.3 77.2 L125.4 78.7 L131.5 80.2 L137.6 81.5 L143.7 82.8 L149.8 83.9 L155.9 85.0 L162.0 86.0 L168.1 86.9 L174.2 87.8 L180.3 88.6 L186.4 89.4 L192.5 90.1 L198.6 90.7 L204.7 91.4 L210.8 91.9 L216.9 92.5 L223.0 92.9 L229.1 93.4 L235.2 93.8 L241.3 94.2 L247.4 94.6 L253.5 94.9 L259.6 95.3 L265.7 95.6 L271.8 95.8 L277.9 96.1 L284.0 96.3"/>
  <text class="fig-text" x="200" y="82">56 layers</text>
  <text class="fig-note" x="200" y="144">20 layers</text>
</svg>
```

```html figure=block
<svg viewBox="0 0 300 200" role="img" aria-label="Two blocks side by side, each running top to bottom. Left, plain: x goes through two layers and comes out as H(x). Right, residual: x goes through two layers, marked F(x), into an addition node; a highlighted identity line carries x around the layers to the same addition node, and the output is y = F(x) + x.">
  <style>.block-id { fill: none; stroke: var(--accent); stroke-width: 1.5; } .block-head { fill: var(--accent); } .block-add { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .block-plus { stroke: var(--fg); stroke-width: 1.5; } .block-idtext { fill: var(--accent); }</style>
  <defs><marker id="block-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="block-arrow-id" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="block-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="64" y="16" text-anchor="middle">plain</text>
  <text class="fig-note" x="64" y="36" text-anchor="middle">x</text>
  <path class="fig-line" d="M64 42 V56" marker-end="url(#block-arrow)" data-to="block-l1"/>
  <rect class="fig-box" id="block-l1" x="34.5" y="56.5" width="60" height="24" rx="4"/>
  <text class="fig-note" x="64" y="72" text-anchor="middle">layer</text>
  <path class="fig-line" d="M64 81 V96" marker-end="url(#block-arrow)" data-to="block-l2"/>
  <rect class="fig-box" id="block-l2" x="34.5" y="96.5" width="60" height="24" rx="4"/>
  <text class="fig-note" x="64" y="112" text-anchor="middle">layer</text>
  <path class="fig-line" d="M64 121 V172" marker-end="url(#block-arrow)"/>
  <text class="fig-note" x="64" y="188" text-anchor="middle">H(x)</text>
  <text class="fig-text" x="196" y="16" text-anchor="middle">residual</text>
  <text class="fig-note" x="196" y="36" text-anchor="middle">x</text>
  <path class="fig-line" d="M196 42 V56" marker-end="url(#block-arrow)" data-to="block-r1"/>
  <rect class="fig-box" id="block-r1" x="166.5" y="56.5" width="60" height="24" rx="4"/>
  <text class="fig-note" x="196" y="72" text-anchor="middle">layer</text>
  <path class="fig-line" d="M196 81 V96" marker-end="url(#block-arrow)" data-to="block-r2"/>
  <rect class="fig-box" id="block-r2" x="166.5" y="96.5" width="60" height="24" rx="4"/>
  <text class="fig-note" x="196" y="112" text-anchor="middle">layer</text>
  <path class="fig-line" d="M196 121 V140" marker-end="url(#block-arrow)" data-to="block-add"/>
  <circle class="block-add" id="block-add" cx="196" cy="150" r="10"/>
  <path class="block-plus" d="M190 150 H202 M196 144 V156"/>
  <path class="fig-line" d="M196 160 V172" marker-end="url(#block-arrow)"/>
  <text class="fig-text" x="196" y="188" text-anchor="middle">y = F(x) + x</text>
  <path class="fig-line" d="M158 58 H162 V118 H158"/>
  <text class="fig-text" x="154" y="92" text-anchor="end">F(x)</text>
  <path class="block-id" d="M196 47 H268 V150 H206" marker-end="url(#block-arrow-id)" data-to="block-add"/>
  <text class="fig-text block-idtext" x="212" y="41">identity</text>
</svg>
```

```html figure=paths
<svg viewBox="0 0 300 222" role="img" aria-label="Top, a residual network of two blocks: from x, each block has an upper path through its layers, F1 with slope a and F2 with slope b, and a lower highlighted shortcut with slope 1, meeting at an addition node. Four paths lead back: 1, a, b and a times b. Bottom, a plain network of the same two layers in a chain, with only one path back, a times b.">
  <style>.paths-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .paths-plus { stroke: var(--fg); stroke-width: 1.5; } .paths-sc { fill: none; stroke: var(--accent); stroke-width: 1.5; } .paths-head { fill: var(--accent); } .paths-sctext { fill: var(--accent); }</style>
  <defs><marker id="paths-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="paths-arrow-sc" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="paths-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="12">residual</text>
  <text class="fig-note" x="85" y="30" text-anchor="middle">slope a</text>
  <text class="fig-note" x="215" y="30" text-anchor="middle">slope b</text>
  <rect class="fig-box" id="paths-f1" x="62.5" y="36.5" width="46" height="20" rx="4"/>
  <text class="fig-text" x="85" y="50" text-anchor="middle">F1</text>
  <rect class="fig-box" id="paths-f2" x="192.5" y="36.5" width="46" height="20" rx="4"/>
  <text class="fig-text" x="215" y="50" text-anchor="middle">F2</text>
  <circle class="paths-node" cx="20" cy="78" r="10"/>
  <text class="fig-text" x="20" y="82" text-anchor="middle">x</text>
  <circle class="paths-node" id="paths-add1" cx="150" cy="78" r="10"/>
  <path class="paths-plus" d="M144 78 H156 M150 72 V84"/>
  <circle class="paths-node" id="paths-add2" cx="280" cy="78" r="10"/>
  <path class="paths-plus" d="M274 78 H286 M280 72 V84"/>
  <path class="fig-line" d="M40 78 V46.5 H62" marker-end="url(#paths-arrow)" data-to="paths-f1"/>
  <path class="fig-line" d="M109 46.5 H150 V68" marker-end="url(#paths-arrow)" data-to="paths-add1"/>
  <path class="fig-line" d="M170 78 V46.5 H192" marker-end="url(#paths-arrow)" data-to="paths-f2"/>
  <path class="fig-line" d="M239 46.5 H280 V68" marker-end="url(#paths-arrow)" data-to="paths-add2"/>
  <path class="paths-sc" d="M30 78 H140" marker-end="url(#paths-arrow-sc)" data-to="paths-add1"/>
  <path class="paths-sc" d="M160 78 H270" marker-end="url(#paths-arrow-sc)" data-to="paths-add2"/>
  <text class="fig-text paths-sctext" x="85" y="96" text-anchor="middle">slope 1</text>
  <text class="fig-text paths-sctext" x="215" y="96" text-anchor="middle">slope 1</text>
  <text class="fig-note" x="8" y="120">four paths back: 1, a, b and ab</text>
  <text class="fig-text" x="8" y="148">plain</text>
  <circle class="paths-node" cx="20" cy="172" r="10"/>
  <text class="fig-text" x="20" y="176" text-anchor="middle">x</text>
  <rect class="fig-box" id="paths-p1" x="62.5" y="162.5" width="46" height="20" rx="4"/>
  <text class="fig-text" x="85" y="176" text-anchor="middle">F1</text>
  <rect class="fig-box" id="paths-p2" x="192.5" y="162.5" width="46" height="20" rx="4"/>
  <text class="fig-text" x="215" y="176" text-anchor="middle">F2</text>
  <circle class="paths-node" id="paths-out" cx="280" cy="172" r="10"/>
  <text class="fig-text" x="280" y="176" text-anchor="middle">y</text>
  <path class="fig-line" d="M30 172 H62" marker-end="url(#paths-arrow)" data-to="paths-p1"/>
  <path class="fig-line" d="M109 172 H192" marker-end="url(#paths-arrow)" data-to="paths-p2"/>
  <path class="fig-line" d="M239 172 H270" marker-end="url(#paths-arrow)" data-to="paths-out"/>
  <text class="fig-note" x="85" y="198" text-anchor="middle">slope a</text>
  <text class="fig-note" x="215" y="198" text-anchor="middle">slope b</text>
  <text class="fig-note" x="8" y="216">one path back: ab</text>
</svg>
```

```html figure=project
<svg viewBox="0 0 300 184" role="img" aria-label="A residual block running top to bottom. The input x, at the top, is 56 by 56 by 64. The main path goes through a convolution with stride 2, then a convolution, into an addition node. The shortcut, highlighted, goes through a 1 by 1 convolution with stride 2, which matches the shape, into the same addition node. The output y, at the bottom, is 28 by 28 by 128.">
  <style>.project-sc { fill: none; stroke: var(--accent); stroke-width: 1.5; } .project-head { fill: var(--accent); } .project-add { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .project-plus { stroke: var(--fg); stroke-width: 1.5; } .project-box { fill: var(--accent); fill-opacity: 0.12; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="project-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="project-arrow-sc" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="project-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="96" y="16" text-anchor="middle">56 by 56 by 64</text>
  <path class="fig-line" d="M96 22 V40" marker-end="url(#project-arrow)" data-to="project-c1"/>
  <rect class="fig-box" id="project-c1" x="42.5" y="40.5" width="108" height="24" rx="4"/>
  <text class="fig-note" x="96" y="56" text-anchor="middle">conv, stride 2</text>
  <path class="fig-line" d="M96 65 V80" marker-end="url(#project-arrow)" data-to="project-c2"/>
  <rect class="fig-box" id="project-c2" x="42.5" y="80.5" width="108" height="24" rx="4"/>
  <text class="fig-note" x="96" y="96" text-anchor="middle">conv</text>
  <path class="fig-line" d="M96 105 V122" marker-end="url(#project-arrow)" data-to="project-add"/>
  <circle class="project-add" id="project-add" cx="96" cy="132" r="10"/>
  <path class="project-plus" d="M90 132 H102 M96 126 V138"/>
  <path class="fig-line" d="M96 142 V156" marker-end="url(#project-arrow)"/>
  <text class="fig-text" x="96" y="172" text-anchor="middle">28 by 28 by 128</text>
  <path class="project-sc" d="M96 30 H232 V62" marker-end="url(#project-arrow-sc)" data-to="project-s"/>
  <rect class="project-box" id="project-s" x="178.5" y="62.5" width="108" height="36" rx="4"/>
  <text class="fig-text" x="232" y="77" text-anchor="middle">1 by 1 conv</text>
  <text class="fig-text" x="232" y="91" text-anchor="middle">stride 2</text>
  <path class="project-sc" d="M232 99 V132 H106" marker-end="url(#project-arrow-sc)" data-to="project-add"/>
  <text class="fig-note" x="226" y="122" text-anchor="end">matches the shape</text>
</svg>
```

```html figure=bottleneck
<svg viewBox="0 0 300 254" role="img" aria-label="Two residual blocks side by side, each taking 256 channels in and giving 256 out, with box widths in proportion to channels. In each, the input goes down through the block's convolutions into an addition node, and a shortcut line carries the input around them to the same node. Left, the basic block: two 3 by 3 convolutions of 256, 1,180,160 parameters. Right, the bottleneck block: a narrow 1 by 1 convolution to 64 and a narrow 3 by 3 convolution with 64, both highlighted, then a wide 1 by 1 convolution back to 256, 70,016 parameters.">
  <style>.bottleneck-thin { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .bottleneck-add { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .bottleneck-plus { stroke: var(--fg); stroke-width: 1.5; }</style>
  <defs><marker id="bottleneck-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <g transform="translate(5 0)">
  <text class="fig-text" x="54" y="16" text-anchor="middle">basic block</text>
  <text class="fig-note" x="54" y="34" text-anchor="middle">256 channels in</text>
  <path class="fig-line" d="M54 40 V52" marker-end="url(#bottleneck-arrow)" data-to="bottleneck-b1"/>
  <rect class="fig-box" id="bottleneck-b1" x="6.5" y="52.5" width="96" height="24" rx="4"/>
  <text class="fig-note" x="54" y="68" text-anchor="middle">3 by 3, 256</text>
  <path class="fig-line" d="M54 77 V88" marker-end="url(#bottleneck-arrow)" data-to="bottleneck-b2"/>
  <rect class="fig-box" id="bottleneck-b2" x="6.5" y="88.5" width="96" height="24" rx="4"/>
  <text class="fig-note" x="54" y="104" text-anchor="middle">3 by 3, 256</text>
  <path class="fig-line" d="M54 113 V162" marker-end="url(#bottleneck-arrow)" data-to="bottleneck-addl"/>
  <path class="fig-line" d="M54 44 H116 V172 H64" marker-end="url(#bottleneck-arrow)" data-to="bottleneck-addl"/>
  <circle class="bottleneck-add" id="bottleneck-addl" cx="54" cy="172" r="10"/>
  <path class="bottleneck-plus" d="M48 172 H60 M54 166 V178"/>
  <path class="fig-line" d="M54 182 V196" marker-end="url(#bottleneck-arrow)"/>
  <text class="fig-note" x="54" y="210" text-anchor="middle">256 channels out</text>
  <text class="fig-text" x="54" y="232" text-anchor="middle">1,180,160</text>
  <text class="fig-note" x="54" y="246" text-anchor="middle">parameters</text>
  </g>
  <text class="fig-text" x="210" y="16" text-anchor="middle">bottleneck block</text>
  <text class="fig-note" x="210" y="34" text-anchor="middle">256 channels in</text>
  <path class="fig-line" d="M210 40 V52" marker-end="url(#bottleneck-arrow)" data-to="bottleneck-t1"/>
  <rect class="bottleneck-thin" id="bottleneck-t1" x="198.5" y="52.5" width="24" height="24" rx="4"/>
  <text class="fig-text" x="192" y="68" text-anchor="end">1 by 1, 64</text>
  <path class="fig-line" d="M210 77 V88" marker-end="url(#bottleneck-arrow)" data-to="bottleneck-t2"/>
  <rect class="bottleneck-thin" id="bottleneck-t2" x="198.5" y="88.5" width="24" height="24" rx="4"/>
  <text class="fig-text" x="192" y="104" text-anchor="end">3 by 3, 64</text>
  <path class="fig-line" d="M210 113 V124" marker-end="url(#bottleneck-arrow)" data-to="bottleneck-t3"/>
  <rect class="fig-box" id="bottleneck-t3" x="162.5" y="124.5" width="96" height="24" rx="4"/>
  <text class="fig-note" x="210" y="140" text-anchor="middle">1 by 1, 256</text>
  <path class="fig-line" d="M210 149 V162" marker-end="url(#bottleneck-arrow)" data-to="bottleneck-addr"/>
  <path class="fig-line" d="M210 44 H274 V172 H220" marker-end="url(#bottleneck-arrow)" data-to="bottleneck-addr"/>
  <circle class="bottleneck-add" id="bottleneck-addr" cx="210" cy="172" r="10"/>
  <path class="bottleneck-plus" d="M204 172 H216 M210 166 V178"/>
  <path class="fig-line" d="M210 182 V196" marker-end="url(#bottleneck-arrow)"/>
  <text class="fig-note" x="210" y="210" text-anchor="middle">256 channels out</text>
  <text class="fig-text" x="210" y="232" text-anchor="middle">70,016</text>
  <text class="fig-note" x="210" y="246" text-anchor="middle">parameters</text>
</svg>
```
