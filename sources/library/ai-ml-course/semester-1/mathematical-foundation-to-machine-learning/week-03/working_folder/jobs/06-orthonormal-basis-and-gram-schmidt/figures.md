## Figures

```html figure=onb
<svg viewBox="0 0 300 268" role="img" aria-label="Four pairs of arrows, each with a unit circle. Top left: the standard basis, 1 0 and 0 1, an orthonormal basis. Top right: one over root 2 times 1 1 and 1 minus 1, also orthonormal. Bottom left: 2 0 and 0 1 are at right angles but the first has length 2, so not orthonormal. Bottom right: 1 0 and one over root 2 times 1 1 both have length 1 but meet at 45 degrees, so not orthonormal.">
  <style>.onb-vec { fill: none; stroke: var(--fg); stroke-width: 1.5; } .onb-acc { fill: none; stroke: var(--accent); stroke-width: 2; } .onb-ahacc { fill: var(--accent); } .onb-dash { fill: none; stroke: var(--muted); stroke-width: 1; stroke-dasharray: 3 3; } .onb-axis { fill: none; stroke: var(--line); stroke-width: 1; } .onb-box { fill: var(--surface); stroke: var(--accent); } .onb-circ { fill: none; stroke: var(--muted); stroke-width: 1; stroke-dasharray: 2 3; }</style>
  <defs><marker id="onb-ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="onb-ah2" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="onb-ahacc" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="16">ONB: standard</text>
  <path class="onb-axis" d="M8 74 H142 M46 26 V124"/>
  <circle class="onb-circ" cx="46" cy="74" r="40"/>
  <path class="onb-dash" d="M53 74 L53 67 L46 67"/>
  <path class="onb-vec" d="M46 74 L86 74" marker-end="url(#onb-ah)"/>
  <path class="onb-vec" d="M46 74 L46 34" marker-end="url(#onb-ah)"/>
  <text class="fig-text" x="158" y="16">ONB: turned</text>
  <path class="onb-axis" d="M158 74 H292 M196 26 V124"/>
  <circle class="onb-circ" cx="196" cy="74" r="40"/>
  <path class="onb-dash" d="M200.9 69.1 L205.9 74 L200.9 78.9"/>
  <path class="onb-vec" d="M196 74 L224.3 45.7" marker-end="url(#onb-ah)"/>
  <path class="onb-vec" d="M196 74 L224.3 102.3" marker-end="url(#onb-ah)"/>
  <text class="fig-text" x="8" y="152">not ONB</text>
  <path class="onb-axis" d="M8 210 H142 M46 162 V260"/>
  <circle class="onb-circ" cx="46" cy="210" r="40"/>
  <path class="onb-dash" d="M53 210 L53 203 L46 203"/>
  <path class="onb-acc" d="M46 210 L126 210" marker-end="url(#onb-ah2)"/>
  <path class="onb-vec" d="M46 210 L46 170" marker-end="url(#onb-ah)"/>
  <text class="fig-text" x="126" y="226" text-anchor="end">length 2</text>
  <text class="fig-text" x="158" y="152">not ONB</text>
  <path class="onb-axis" d="M158 210 H292 M196 162 V260"/>
  <circle class="onb-circ" cx="196" cy="210" r="40"/>
  <path class="onb-vec" d="M196 210 L236 210" marker-end="url(#onb-ah)"/>
  <path class="onb-acc" d="M196 210 L224.3 181.7" marker-end="url(#onb-ah2)"/>
  <path class="onb-acc" d="M214 210 A18 18 0 0 0 208.7 197.3"/>
  <text class="fig-text" x="218" y="206">45°</text>
  <path class="fig-line" d="M8 128 H292"/>
</svg>
```

```html figure=coords
<svg viewBox="0 0 300 184" role="img" aria-label="The point x equals 3 1 and the basis q1 equals one over root 2 times 1 1, q2 equals one over root 2 times 1 minus 1. Dashed lines drop from x at right angles onto the two directions. The feet are at 2 2, which is 2.83 along q1, and at 1 minus 1, which is 1.41 along q2.">
  <style>.coords-vec { fill: none; stroke: var(--fg); stroke-width: 1.5; } .coords-acc { fill: none; stroke: var(--accent); stroke-width: 2; } .coords-ahacc { fill: var(--accent); } .coords-dash { fill: none; stroke: var(--muted); stroke-width: 1; stroke-dasharray: 3 3; } .coords-axis { fill: none; stroke: var(--line); stroke-width: 1; } .coords-box { fill: var(--surface); stroke: var(--accent); } </style>
  <defs><marker id="coords-ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="coords-ah2" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="coords-ahacc" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="coords-axis" d="M8 136 L136 8"/>
  <path class="coords-axis" d="M8 88 L96 176"/>
  <path class="coords-dash" d="M152 72 L112 32 M152 72 L72 152"/>
  <path class="coords-vec" d="M32 112 L152 72" marker-end="url(#coords-ah)"/>
  <path class="coords-acc" d="M32 112 L60.3 83.7" marker-end="url(#coords-ah2)"/>
  <path class="coords-acc" d="M32 112 L60.3 140.3" marker-end="url(#coords-ah2)"/>
  <circle class="coords-box" cx="112" cy="32" r="3"/>
  <circle class="coords-box" cx="72" cy="152" r="3"/>
  <text class="fig-text" x="158" y="76">x = (3, 1)</text>
  <text class="fig-text" x="36.3" y="79.7">q<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="38.3" y="154.3">q<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="106" y="24" text-anchor="end">x·q<tspan dy="3">1</tspan><tspan dy="-3"> = 2.83</tspan></text>
  <text class="fig-note" x="80" y="166">x·q<tspan dy="3">2</tspan><tspan dy="-3"> = 1.41</tspan></text>
</svg>
```

```html figure=ata
<svg viewBox="0 0 300 150" role="img" aria-label="A transpose, rows 3 1 and 2 2, times A, rows 3 2 and 1 2. Each entry of the product is a row of A transpose times a column of A: 3 times 3 plus 1 times 1 is 10, 3 times 2 plus 1 times 2 is 8, 2 times 3 plus 2 times 1 is 8, and 2 times 2 plus 2 times 2 is 8.">
  <style>.ata-vec { fill: none; stroke: var(--fg); stroke-width: 1.5; } .ata-acc { fill: none; stroke: var(--accent); stroke-width: 2; } .ata-ahacc { fill: var(--accent); } .ata-dash { fill: none; stroke: var(--muted); stroke-width: 1; stroke-dasharray: 3 3; } .ata-axis { fill: none; stroke: var(--line); stroke-width: 1; } .ata-box { fill: var(--surface); stroke: var(--accent); } </style>
  <text class="fig-text" x="8" y="20">A<tspan dy="-4">T</tspan></text>
  <text class="fig-note" x="46" y="18" text-anchor="middle">3</text>
  <text class="fig-note" x="68" y="18" text-anchor="middle">1</text>
  <text class="fig-note" x="46" y="34" text-anchor="middle">2</text>
  <text class="fig-note" x="68" y="34" text-anchor="middle">2</text>
  <path class="fig-line" d="M34 6 h-3 V39 h3 M80 6 h3 V39 h-3"/>
  <text class="fig-text" x="98" y="20">A</text>
  <text class="fig-note" x="126" y="18" text-anchor="middle">3</text>
  <text class="fig-note" x="148" y="18" text-anchor="middle">2</text>
  <text class="fig-note" x="126" y="34" text-anchor="middle">1</text>
  <text class="fig-note" x="148" y="34" text-anchor="middle">2</text>
  <path class="fig-line" d="M114 6 h-3 V39 h3 M160 6 h3 V39 h-3"/>
  <text class="fig-note" x="180" y="20">first A<tspan dy="-4">T</tspan><tspan dy="4">,</tspan></text>
  <text class="fig-note" x="180" y="36">then A</text>
  <path class="fig-line" d="M8 52 H292"/>
  <text class="fig-note" x="8" y="72">row of A<tspan dy="-4">T</tspan><tspan dy="4"> times column of A:</tspan></text>
  <text class="fig-note" x="8" y="92">3·3 + 1·1 = 10</text>
  <text class="fig-note" x="156" y="92">3·2 + 1·2 = 8</text>
  <text class="fig-note" x="8" y="118">2·3 + 2·1 = 8</text>
  <rect class="ata-box" x="150" y="104" width="112" height="20" rx="3" pointer-events="none"/>
  <text class="fig-text" x="156" y="118">2·2 + 2·2 = 8</text>
  <text class="fig-note" x="156" y="142">4 + 4, not 4 + 2</text>
</svg>
```

```html figure=gs
<svg viewBox="0 0 300 288" role="img" aria-label="Four panels of the augmented matrix. Start: 10 8 bar 3 1, and 8 8 bar 2 2. Operation a, R1 divided by 10: row 1 becomes 1 0.8 bar 0.3 0.1. Operation b, R2 minus 8 R1: row 2 becomes 0 1.6 bar minus 0.4 1.2. Operation c, R2 divided by 1.6: row 2 becomes 0 1 bar minus 0.25 0.75. The left side is now upper triangular.">
  <style>.gs-vec { fill: none; stroke: var(--fg); stroke-width: 1.5; } .gs-acc { fill: none; stroke: var(--accent); stroke-width: 2; } .gs-ahacc { fill: var(--accent); } .gs-dash { fill: none; stroke: var(--muted); stroke-width: 1; stroke-dasharray: 3 3; } .gs-axis { fill: none; stroke: var(--line); stroke-width: 1; } .gs-box { fill: var(--surface); stroke: var(--accent); } </style>
  <text class="fig-text" x="8" y="18">start</text>
  <text class="fig-note" x="16" y="40">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="48" y="40" text-anchor="middle">10</text>
  <text class="fig-note" x="86" y="40" text-anchor="middle">8</text>
  <text class="fig-note" x="140" y="40" text-anchor="middle">3</text>
  <text class="fig-note" x="186" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="16" y="58">R<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="48" y="58" text-anchor="middle">8</text>
  <text class="fig-note" x="86" y="58" text-anchor="middle">8</text>
  <text class="fig-note" x="140" y="58" text-anchor="middle">2</text>
  <text class="fig-note" x="186" y="58" text-anchor="middle">2</text>
  <path class="fig-line" d="M30 26 h-3 V63 h3 M210 26 h3 V63 h-3 M113 26 V63"/>
  <path class="fig-line" d="M8 72 H292"/>
  <text class="fig-text" x="8" y="90">(a)  R<tspan dy="3">1</tspan><tspan dy="-3"> ÷ 10</tspan></text>
  <rect class="gs-box" x="28" y="99" width="184" height="17" rx="3" pointer-events="none"/>
  <text class="fig-note" x="16" y="112">R<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="48" y="112" text-anchor="middle">1</text>
  <text class="fig-text" x="86" y="112" text-anchor="middle">0.8</text>
  <text class="fig-text" x="140" y="112" text-anchor="middle">0.3</text>
  <text class="fig-text" x="186" y="112" text-anchor="middle">0.1</text>
  <text class="fig-note" x="16" y="130">R<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="48" y="130" text-anchor="middle">8</text>
  <text class="fig-note" x="86" y="130" text-anchor="middle">8</text>
  <text class="fig-note" x="140" y="130" text-anchor="middle">2</text>
  <text class="fig-note" x="186" y="130" text-anchor="middle">2</text>
  <path class="fig-line" d="M30 98 h-3 V135 h3 M210 98 h3 V135 h-3 M113 98 V135"/>
  <text class="fig-note" x="222" y="112">1 on the</text>
  <text class="fig-note" x="222" y="130">diagonal</text>
  <path class="fig-line" d="M8 144 H292"/>
  <text class="fig-text" x="8" y="162">(b)  R<tspan dy="3">2</tspan><tspan dy="-3"> − 8R</tspan><tspan dy="3">1</tspan></text>
  <rect class="gs-box" x="28" y="189" width="184" height="17" rx="3" pointer-events="none"/>
  <text class="fig-note" x="16" y="184">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="48" y="184" text-anchor="middle">1</text>
  <text class="fig-note" x="86" y="184" text-anchor="middle">0.8</text>
  <text class="fig-note" x="140" y="184" text-anchor="middle">0.3</text>
  <text class="fig-note" x="186" y="184" text-anchor="middle">0.1</text>
  <text class="fig-note" x="16" y="202">R<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="48" y="202" text-anchor="middle">0</text>
  <text class="fig-text" x="86" y="202" text-anchor="middle">1.6</text>
  <text class="fig-text" x="140" y="202" text-anchor="middle">−0.4</text>
  <text class="fig-text" x="186" y="202" text-anchor="middle">1.2</text>
  <path class="fig-line" d="M30 170 h-3 V207 h3 M210 170 h3 V207 h-3 M113 170 V207"/>
  <text class="fig-note" x="222" y="184">clears</text>
  <text class="fig-note" x="222" y="202">the 8</text>
  <path class="fig-line" d="M8 216 H292"/>
  <text class="fig-text" x="8" y="234">(c)  R<tspan dy="3">2</tspan><tspan dy="-3"> ÷ 1.6</tspan></text>
  <rect class="gs-box" x="28" y="261" width="184" height="17" rx="3" pointer-events="none"/>
  <text class="fig-note" x="16" y="256">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="48" y="256" text-anchor="middle">1</text>
  <text class="fig-note" x="86" y="256" text-anchor="middle">0.8</text>
  <text class="fig-note" x="140" y="256" text-anchor="middle">0.3</text>
  <text class="fig-note" x="186" y="256" text-anchor="middle">0.1</text>
  <text class="fig-note" x="16" y="274">R<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="48" y="274" text-anchor="middle">0</text>
  <text class="fig-text" x="86" y="274" text-anchor="middle">1</text>
  <text class="fig-text" x="140" y="274" text-anchor="middle">−0.25</text>
  <text class="fig-text" x="186" y="274" text-anchor="middle">0.75</text>
  <path class="fig-line" d="M30 242 h-3 V279 h3 M210 242 h3 V279 h-3 M113 242 V279"/>
  <text class="fig-note" x="222" y="256">1 on the</text>
  <text class="fig-note" x="222" y="274">diagonal</text>
</svg>
```

```html figure=proj
<svg viewBox="0 0 300 312" role="img" aria-label="Three panels. Shadow: v2 equals 2 2 casts a shadow on v1 equals 3 1, the vector 0.8 v1 equals 2.4 0.8. Subtract: w equals v2 minus 0.8 v1 equals minus 0.4 1.2, at right angles to v1, the same numbers as row 2 of the matrix after R2 minus 8 R1. Normalise: v1 and w divided by their lengths give q1 equals 3 1 over root 10 and q2 equals minus 1 3 over root 10, both on the unit circle.">
  <style>.proj-vec { fill: none; stroke: var(--fg); stroke-width: 1.5; } .proj-acc { fill: none; stroke: var(--accent); stroke-width: 2; } .proj-ahacc { fill: var(--accent); } .proj-dash { fill: none; stroke: var(--muted); stroke-width: 1; stroke-dasharray: 3 3; } .proj-axis { fill: none; stroke: var(--line); stroke-width: 1; } .proj-box { fill: var(--surface); stroke: var(--accent); } .proj-circ { fill: none; stroke: var(--muted); stroke-width: 1; stroke-dasharray: 2 3; }</style>
  <defs><marker id="proj-ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="proj-ah2" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="proj-ahacc" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="proj-axis" d="M8 90.2 H150.8 M42 8 V98.7"/>
  <text class="fig-text" x="176" y="20">1  shadow</text>
  <text class="fig-note" x="176" y="40">v<tspan dy="3">1</tspan><tspan dy="-3">·v</tspan><tspan dy="3">2</tspan><tspan dy="-3"> / v</tspan><tspan dy="3">1</tspan><tspan dy="-3">·v</tspan><tspan dy="3">1</tspan></text>
  <text class="fig-note" x="176" y="56">= 8 / 10 = 0.8</text>
  <text class="fig-note" x="176" y="72">shadow 0.8v<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="176" y="88">= (2.4, 0.8)</text>
  <path class="proj-dash" d="M110 22.2 L123.6 63"/>
  <path class="proj-vec" d="M42 90.2 L144 56.2" marker-end="url(#proj-ah)"/>
  <path class="proj-vec" d="M42 90.2 L110 22.2" marker-end="url(#proj-ah)"/>
  <path class="proj-acc" d="M42 90.2 L123.6 63" marker-end="url(#proj-ah2)"/>
  <text class="fig-text" x="142" y="72.2">v<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="116" y="26.2">v<tspan dy="3">2</tspan></text>
  <path class="fig-line" d="M8 104 H292"/>
  <path class="proj-axis" d="M8 194.2 H150.8 M42 112 V202.7"/>
  <text class="fig-text" x="176" y="124">2  subtract</text>
  <text class="fig-note" x="176" y="144">w = v<tspan dy="3">2</tspan><tspan dy="-3"> − 0.8v</tspan><tspan dy="3">1</tspan></text>
  <text class="fig-note" x="176" y="160">= (−0.4, 1.2)</text>
  <text class="fig-text" x="176" y="176">row 2 after</text>
  <text class="fig-text" x="176" y="192">R<tspan dy="3">2</tspan><tspan dy="-3"> − 8R</tspan><tspan dy="3">1</tspan></text>
  <path class="proj-dash" d="M123.6 167 L110 126.2"/>
  <path class="proj-vec" d="M42 194.2 L144 160.2" marker-end="url(#proj-ah)"/>
  <path class="proj-vec" d="M42 194.2 L110 126.2" marker-end="url(#proj-ah)"/>
  <path class="proj-acc" d="M42 194.2 L28.4 153.4" marker-end="url(#proj-ah2)"/>
  <path class="proj-dash" d="M48.6 192 L46.4 185.3 L39.8 187.6"/>
  <text class="fig-text" x="142" y="176.2">v<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="116" y="130.2">v<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="24.4" y="149.4" text-anchor="end">w</text>
  <path class="fig-line" d="M8 208 H292"/>
  <path class="proj-axis" d="M8 298.2 H150.8 M42 216 V306.7"/>
  <text class="fig-text" x="176" y="228">3  normalise</text>
  <text class="fig-note" x="176" y="248">divide by length</text>
  <text class="fig-note" x="176" y="264">q<tspan dy="3">1</tspan><tspan dy="-3"> = (0.95, 0.32)</tspan></text>
  <text class="fig-note" x="176" y="280">q<tspan dy="3">2</tspan><tspan dy="-3"> = (−0.32, 0.95)</tspan></text>
  <circle class="proj-circ" cx="42" cy="298.2" r="34"/>
  <path class="proj-dash" d="M74.3 287.4 L144 264.2"/>
  <path class="proj-acc" d="M42 298.2 L74.3 287.4" marker-end="url(#proj-ah2)"/>
  <path class="proj-acc" d="M42 298.2 L31.2 265.9" marker-end="url(#proj-ah2)"/>
  <path class="proj-dash" d="M48.6 296 L46.4 289.3 L39.8 291.6"/>
  <circle class="proj-box" cx="144" cy="264.2" r="2.5"/>
  <text class="fig-note" x="142" y="280.2">v<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="78.3" y="301.4">q<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="27.2" y="263.9" text-anchor="end">q<tspan dy="3">2</tspan></text>
</svg>
```
