## Figures

```html figure=cuts
<svg viewBox="0 0 300 310" role="img" aria-label="Three number lines of the weighted sum before the bias. Squares are rows that must give 0, triangles rows that must give 1. Buzzer: squares at -1, 0 and 0, triangle at 1, cut at 0.5, so the bias is -0.5. AND with inputs 0 and 1: squares at 0, 1 and 1, triangle at 2, cut at 1.5, bias -1.5. AND with inputs -1 and 1: squares at -2, 0 and 0, triangle at 2, cut at 1, bias -1.">
  <style>.cuts-one { fill: var(--fg); } .cuts-zero { fill: var(--muted); } .cuts-yes { fill: var(--accent); fill-opacity: 0.14; } .cuts-cut { fill: none; stroke: var(--accent); stroke-width: 2; }</style>
  <text class="fig-text" x="8" y="16">buzzer, inputs 0 and 1</text>
  <rect class="cuts-yes" x="177" y="40" width="113" height="36"/>
  <path class="fig-line" d="M10 76.5 H290"/>
  <path class="cuts-cut" d="M177 40 V81"/>
  <text class="fig-text" x="177" y="34" text-anchor="middle">b = −0.5</text>
  <rect class="cuts-zero" x="91" y="62" width="10" height="10"/>
  <rect class="cuts-zero" x="145" y="62" width="10" height="10"/>
  <rect class="cuts-zero" x="145" y="48" width="10" height="10"/>
  <path class="cuts-one" d="M204 61 L210 71.8 L198 71.8 Z"/>
  <path class="fig-line" d="M42 76 v4"/>
  <text class="fig-note" x="42" y="93" text-anchor="middle">−2</text>
  <path class="fig-line" d="M96 76 v4"/>
  <text class="fig-note" x="96" y="93" text-anchor="middle">−1</text>
  <path class="fig-line" d="M150 76 v4"/>
  <text class="fig-note" x="150" y="93" text-anchor="middle">0</text>
  <path class="fig-line" d="M204 76 v4"/>
  <text class="fig-note" x="204" y="93" text-anchor="middle">1</text>
  <path class="fig-line" d="M258 76 v4"/>
  <text class="fig-note" x="258" y="93" text-anchor="middle">2</text>
  <text class="fig-text" x="8" y="120">AND, inputs 0 and 1</text>
  <rect class="cuts-yes" x="231" y="144" width="59" height="36"/>
  <path class="fig-line" d="M10 180.5 H290"/>
  <path class="cuts-cut" d="M231 144 V185"/>
  <text class="fig-text" x="231" y="138" text-anchor="middle">b = −1.5</text>
  <rect class="cuts-zero" x="145" y="166" width="10" height="10"/>
  <rect class="cuts-zero" x="199" y="166" width="10" height="10"/>
  <rect class="cuts-zero" x="199" y="152" width="10" height="10"/>
  <path class="cuts-one" d="M258 165 L264 175.8 L252 175.8 Z"/>
  <path class="fig-line" d="M42 180 v4"/>
  <text class="fig-note" x="42" y="197" text-anchor="middle">−2</text>
  <path class="fig-line" d="M96 180 v4"/>
  <text class="fig-note" x="96" y="197" text-anchor="middle">−1</text>
  <path class="fig-line" d="M150 180 v4"/>
  <text class="fig-note" x="150" y="197" text-anchor="middle">0</text>
  <path class="fig-line" d="M204 180 v4"/>
  <text class="fig-note" x="204" y="197" text-anchor="middle">1</text>
  <path class="fig-line" d="M258 180 v4"/>
  <text class="fig-note" x="258" y="197" text-anchor="middle">2</text>
  <text class="fig-text" x="8" y="224">AND, inputs −1 and 1</text>
  <rect class="cuts-yes" x="204" y="248" width="86" height="36"/>
  <path class="fig-line" d="M10 284.5 H290"/>
  <path class="cuts-cut" d="M204 248 V289"/>
  <text class="fig-text" x="204" y="242" text-anchor="middle">b = −1</text>
  <rect class="cuts-zero" x="37" y="270" width="10" height="10"/>
  <rect class="cuts-zero" x="145" y="270" width="10" height="10"/>
  <rect class="cuts-zero" x="145" y="256" width="10" height="10"/>
  <path class="cuts-one" d="M258 269 L264 279.8 L252 279.8 Z"/>
  <path class="fig-line" d="M42 284 v4"/>
  <text class="fig-note" x="42" y="301" text-anchor="middle">−2</text>
  <path class="fig-line" d="M96 284 v4"/>
  <text class="fig-note" x="96" y="301" text-anchor="middle">−1</text>
  <path class="fig-line" d="M150 284 v4"/>
  <text class="fig-note" x="150" y="301" text-anchor="middle">0</text>
  <path class="fig-line" d="M204 284 v4"/>
  <text class="fig-note" x="204" y="301" text-anchor="middle">1</text>
  <path class="fig-line" d="M258 284 v4"/>
  <text class="fig-note" x="258" y="301" text-anchor="middle">2</text>
</svg>
```

```html figure=rownet
<svg viewBox="0 0 300 276" role="img" aria-label="A network drawn left to right: inputs x1, x2, x3, three hidden neurons and one output. Solid wires have weight 1, dashed wires weight -1. h1 has weights -1, -1, 1 and bias -0.5 and fires only on row 0, 0, 1. h2 has weights 1, -1, -1 and bias -0.5 and fires only on row 1, 0, 0. h3 has weights 1, 1, -1 and bias -1.5 and fires only on row 1, 1, 0. The output is an OR: weights 1, bias -0.5.">
  <style>.rownet-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .rownet-hid { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .rownet-wire { fill: none; stroke: var(--muted); stroke-width: 1.5; } .rownet-neg { stroke-dasharray: 4 3; }</style>
  <path class="rownet-wire rownet-neg" d="M41 44 L137 44"/>
  <path class="rownet-wire rownet-neg" d="M39.7 98.3 L138.3 49.7"/>
  <path class="rownet-wire" d="M37.3 154.9 L140.7 53.1"/>
  <path class="rownet-wire" d="M161.5 50.1 L250.5 97.9"/>
  <path class="rownet-wire" d="M39.7 49.7 L138.3 98.3"/>
  <path class="rownet-wire rownet-neg" d="M41 104 L137 104"/>
  <path class="rownet-wire rownet-neg" d="M39.7 158.3 L138.3 109.7"/>
  <path class="rownet-wire" d="M163 104 L249 104"/>
  <path class="rownet-wire" d="M37.3 53.1 L140.7 154.9"/>
  <path class="rownet-wire" d="M39.7 109.7 L138.3 158.3"/>
  <path class="rownet-wire rownet-neg" d="M41 164 L137 164"/>
  <path class="rownet-wire" d="M161.5 157.9 L250.5 110.1"/>
  <circle class="rownet-node" cx="28" cy="44" r="13"/>
  <text class="fig-note" x="27" y="48" text-anchor="middle">x<tspan dy="3">1</tspan></text>
  <circle class="rownet-node" cx="28" cy="104" r="13"/>
  <text class="fig-note" x="27" y="108" text-anchor="middle">x<tspan dy="3">2</tspan></text>
  <circle class="rownet-node" cx="28" cy="164" r="13"/>
  <text class="fig-note" x="27" y="168" text-anchor="middle">x<tspan dy="3">3</tspan></text>
  <circle class="rownet-hid" cx="150" cy="44" r="13"/>
  <text class="fig-text" x="149" y="48" text-anchor="middle">h<tspan dy="3">1</tspan></text>
  <circle class="rownet-hid" cx="150" cy="104" r="13"/>
  <text class="fig-text" x="149" y="108" text-anchor="middle">h<tspan dy="3">2</tspan></text>
  <circle class="rownet-hid" cx="150" cy="164" r="13"/>
  <text class="fig-text" x="149" y="168" text-anchor="middle">h<tspan dy="3">3</tspan></text>
  <circle class="rownet-node" cx="262" cy="104" r="13"/>
  <text class="fig-note" x="262" y="108" text-anchor="middle">ŷ</text>
  <text class="fig-text" x="150" y="18" text-anchor="middle">one per row</text>
  <text class="fig-text" x="262" y="82" text-anchor="middle">OR</text>
  <text class="fig-note" x="262" y="132" text-anchor="middle">b = −0.5</text>
  <path class="rownet-wire" d="M40 197.5 H66"/>
  <text class="fig-note" x="72" y="201">weight 1</text>
  <path class="rownet-wire rownet-neg" d="M158 197.5 H184"/>
  <text class="fig-note" x="190" y="201">weight −1</text>
  <text class="fig-note" x="40" y="226">h<tspan dy="3">1</tspan><tspan dy="-3"> fires on 0, 0, 1; b = −0.5</tspan></text>
  <text class="fig-note" x="40" y="244">h<tspan dy="3">2</tspan><tspan dy="-3"> fires on 1, 0, 0; b = −0.5</tspan></text>
  <text class="fig-note" x="40" y="262">h<tspan dy="3">3</tspan><tspan dy="-3"> fires on 1, 1, 0; b = −1.5</tspan></text>
</svg>
```

```html figure=edges
<svg viewBox="0 0 300 282" role="img" aria-label="A plane with x1 from 0 to 6 and x2 from 0 to 6. Three straight lines, edge 1, edge 2 and edge 3, enclose a shaded triangle with corners (1,1), (5,1) and (3,5). The triangle mark at (3,2) lies inside all three edges. Three squares lie outside, each past one edge: (3,0.4) below edge 1, (1,3) left of edge 2, (5,3) right of edge 3.">
  <style>.edges-one { fill: var(--fg); } .edges-zero { fill: var(--muted); } .edges-yes { fill: var(--accent); fill-opacity: 0.14; } .edges-cut { fill: none; stroke: var(--accent); stroke-width: 2; }</style>
  <rect class="fig-box" x="28.5" y="32.5" width="228" height="228"/>
  <path class="edges-yes" d="M66 222 L218 222 L142 70 Z"/>
  <text class="fig-note" x="28" y="275" text-anchor="middle">0</text>
  <text class="fig-note" x="66" y="275" text-anchor="middle">1</text>
  <text class="fig-note" x="104" y="275" text-anchor="middle">2</text>
  <text class="fig-note" x="142" y="275" text-anchor="middle">3</text>
  <text class="fig-note" x="180" y="275" text-anchor="middle">4</text>
  <text class="fig-note" x="218" y="275" text-anchor="middle">5</text>
  <text class="fig-note" x="256" y="275" text-anchor="middle">6</text>
  <text class="fig-note" x="22" y="226" text-anchor="end">1</text>
  <text class="fig-note" x="22" y="188" text-anchor="end">2</text>
  <text class="fig-note" x="22" y="150" text-anchor="end">3</text>
  <text class="fig-note" x="22" y="112" text-anchor="end">4</text>
  <text class="fig-note" x="22" y="74" text-anchor="end">5</text>
  <text class="fig-note" x="22" y="36" text-anchor="end">6</text>
  <text class="fig-note" x="266" y="262">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="38" y="20" text-anchor="middle">x<tspan dy="3">2</tspan></text>
  <path class="edges-cut" d="M28 222 L256 222 M47 260 L161 32 M237 260 L123 32"/>
  <text class="fig-text" x="102.1" y="241.2" text-anchor="middle">edge 1</text>
  <text class="fig-text" x="94.5" y="123.2" text-anchor="end">edge 2</text>
  <text class="fig-text" x="189.5" y="123.2">edge 3</text>
  <path class="edges-one" d="M142 178 L148 188.8 L136 188.8 Z"/>
  <text class="fig-text" x="142" y="174" text-anchor="middle">3,2</text>
  <rect class="edges-zero" x="137" y="239.8" width="10" height="10"/>
  <text class="fig-note" x="152" y="248.8">3,0.4</text>
  <rect class="edges-zero" x="61" y="141" width="10" height="10"/>
  <text class="fig-note" x="57" y="164" text-anchor="middle">1,3</text>
  <rect class="edges-zero" x="213" y="141" width="10" height="10"/>
  <text class="fig-note" x="227" y="164" text-anchor="middle">5,3</text>
</svg>
```

```html figure=union
<svg viewBox="0 0 300 258" role="img" aria-label="A plane with x1 from 0 to 7 and x2 from 0 to 6. An L-shaped region, shaded and outlined, is made of two overlapping rectangles. A runs from x1 = 1 to 6 and x2 = 1 to 3; B runs from x1 = 1 to 3 and x2 = 1 to 5. They share the square from 1 to 3 both ways. Six dashed lines continue the six edges. A square mark in the notch at (4, 4) is outside both rectangles and gives 0.">
  <style>.union-one { fill: var(--fg); } .union-zero { fill: var(--muted); } .union-yes { fill: var(--accent); fill-opacity: 0.14; } .union-cut { fill: none; stroke: var(--accent); stroke-width: 2; } .union-ext { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; }</style>
  <rect class="fig-box" x="28.5" y="32.5" width="238" height="204"/>
  <path class="union-yes" d="M62 202 L232 202 L232 134 L62 134 Z"/>
  <path class="union-yes" d="M62 202 L130 202 L130 66 L62 66 Z"/>
  <text class="fig-note" x="28" y="251" text-anchor="middle">0</text>
  <text class="fig-note" x="62" y="251" text-anchor="middle">1</text>
  <text class="fig-note" x="96" y="251" text-anchor="middle">2</text>
  <text class="fig-note" x="130" y="251" text-anchor="middle">3</text>
  <text class="fig-note" x="164" y="251" text-anchor="middle">4</text>
  <text class="fig-note" x="198" y="251" text-anchor="middle">5</text>
  <text class="fig-note" x="232" y="251" text-anchor="middle">6</text>
  <text class="fig-note" x="266" y="251" text-anchor="middle">7</text>
  <text class="fig-note" x="22" y="206" text-anchor="end">1</text>
  <text class="fig-note" x="22" y="172" text-anchor="end">2</text>
  <text class="fig-note" x="22" y="138" text-anchor="end">3</text>
  <text class="fig-note" x="22" y="104" text-anchor="end">4</text>
  <text class="fig-note" x="22" y="70" text-anchor="end">5</text>
  <text class="fig-note" x="22" y="36" text-anchor="end">6</text>
  <text class="fig-note" x="276" y="238">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="38" y="20" text-anchor="middle">x<tspan dy="3">2</tspan></text>
  <path class="union-ext" d="M62 236 L62 32 M28 202 L266 202 M232 236 L232 32 M28 134 L266 134 M130 236 L130 32 M28 66 L266 66"/>
  <path class="union-cut" d="M62 202 L232 202 L232 134 L130 134 L130 66 L62 66 Z"/>
  <text class="fig-text" x="181" y="172" text-anchor="middle">A only</text>
  <text class="fig-text" x="96" y="104" text-anchor="middle">B only</text>
  <text class="fig-text" x="96" y="172" text-anchor="middle">both</text>
  <rect class="union-zero" x="159" y="95" width="10" height="10"/>
  <text class="fig-note" x="174" y="104">gives 0</text>
</svg>
```

```html figure=xortree
<svg viewBox="0 0 300 300" role="img" aria-label="Two ways to join three two-input XOR blocks for four inputs. Top, in pairs: x1 and x2 go into one block, x3 and x4 into another, side by side in layers 1 and 2; their outputs go into a third block in layers 3 and 4, which gives the answer. Bottom, one after another: x1 and x2 into the first block, its output and x3 into the second, its output and x4 into the third, using layers 1 to 6.">
  <style>.xortree-box { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="xortree-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="16">in pairs: 4 layers</text>
  <text class="fig-note" x="22" y="42" text-anchor="middle">x<tspan dy="3">1</tspan></text>
  <path class="fig-line" d="M34 38 H70" marker-end="url(#xortree-arrow)" data-to="xortree-b1"/>
  <text class="fig-note" x="22" y="66" text-anchor="middle">x<tspan dy="3">2</tspan></text>
  <path class="fig-line" d="M34 62 H70" marker-end="url(#xortree-arrow)" data-to="xortree-b1"/>
  <text class="fig-note" x="22" y="102" text-anchor="middle">x<tspan dy="3">3</tspan></text>
  <path class="fig-line" d="M34 98 H70" marker-end="url(#xortree-arrow)" data-to="xortree-b2"/>
  <text class="fig-note" x="22" y="126" text-anchor="middle">x<tspan dy="3">4</tspan></text>
  <path class="fig-line" d="M34 122 H70" marker-end="url(#xortree-arrow)" data-to="xortree-b2"/>
  <rect class="xortree-box" id="xortree-b1" x="70" y="36" width="54" height="28" rx="4"/>
  <text class="fig-text" x="97" y="54" text-anchor="middle">XOR</text>
  <rect class="xortree-box" id="xortree-b2" x="70" y="96" width="54" height="28" rx="4"/>
  <text class="fig-text" x="97" y="114" text-anchor="middle">XOR</text>
  <rect class="xortree-box" id="xortree-b3" x="176" y="66" width="54" height="28" rx="4"/>
  <text class="fig-text" x="203" y="84" text-anchor="middle">XOR</text>
  <path class="fig-line" d="M124 50 H150 V73 H176" marker-end="url(#xortree-arrow)" data-to="xortree-b3"/>
  <path class="fig-line" d="M124 110 H150 V87 H176" marker-end="url(#xortree-arrow)" data-to="xortree-b3"/>
  <path class="fig-line" d="M230 80 H266" marker-end="url(#xortree-arrow)"/>
  <text class="fig-text" x="276" y="84" text-anchor="middle">ŷ</text>
  <text class="fig-note" x="97" y="146" text-anchor="middle">layers 1, 2</text>
  <text class="fig-note" x="203" y="146" text-anchor="middle">layers 3, 4</text>
  <text class="fig-text" x="8" y="184">one after another: 6 layers</text>
  <text class="fig-note" x="16" y="214" text-anchor="middle">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="16" y="238" text-anchor="middle">x<tspan dy="3">2</tspan></text>
  <path class="fig-line" d="M26 210 H46" marker-end="url(#xortree-arrow)" data-to="xortree-b4"/>
  <path class="fig-line" d="M26 234 H46" marker-end="url(#xortree-arrow)" data-to="xortree-b4"/>
  <rect class="xortree-box" id="xortree-b4" x="46" y="208" width="54" height="28" rx="4"/>
  <text class="fig-text" x="73" y="226" text-anchor="middle">XOR</text>
  <rect class="xortree-box" id="xortree-b5" x="126" y="208" width="54" height="28" rx="4"/>
  <text class="fig-text" x="153" y="226" text-anchor="middle">XOR</text>
  <rect class="xortree-box" id="xortree-b6" x="206" y="208" width="54" height="28" rx="4"/>
  <text class="fig-text" x="233" y="226" text-anchor="middle">XOR</text>
  <path class="fig-line" d="M100 222 H126" marker-end="url(#xortree-arrow)" data-to="xortree-b5"/>
  <path class="fig-line" d="M180 222 H206" marker-end="url(#xortree-arrow)" data-to="xortree-b6"/>
  <path class="fig-line" d="M260 222 H276" marker-end="url(#xortree-arrow)"/>
  <text class="fig-text" x="285" y="226" text-anchor="middle">ŷ</text>
  <text class="fig-note" x="153" y="272" text-anchor="middle">x<tspan dy="3">3</tspan></text>
  <path class="fig-line" d="M153 258 V236" marker-end="url(#xortree-arrow)" data-to="xortree-b5"/>
  <text class="fig-note" x="233" y="272" text-anchor="middle">x<tspan dy="3">4</tspan></text>
  <path class="fig-line" d="M233 258 V236" marker-end="url(#xortree-arrow)" data-to="xortree-b6"/>
  <text class="fig-note" x="73" y="290" text-anchor="middle">1, 2</text>
  <text class="fig-note" x="153" y="290" text-anchor="middle">3, 4</text>
  <text class="fig-note" x="233" y="290" text-anchor="middle">5, 6</text>
</svg>
```
