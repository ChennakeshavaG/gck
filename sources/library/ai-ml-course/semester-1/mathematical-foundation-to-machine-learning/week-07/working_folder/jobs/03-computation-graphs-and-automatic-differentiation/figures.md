## Figures

```html figure=small
<svg viewBox="0 0 300 232" role="img" aria-label="Panel 1: circles x and y feed a plus box, which gives z. Panel 2: x goes through a sin box and y through an exp box into a plus box; x also goes straight into the plus box, which gives z.">
  <style>.small-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); } .small-node { fill: var(--surface); stroke: var(--muted); } .small-tipfill { fill: var(--accent); }</style>
  <defs><marker id="small-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker><marker id="small-tiphot" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="small-tipfill" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <text class="fig-text" x="12.0" y="18.0" xml:space="preserve">1  z = x + y</text>
  <circle class="small-node" cx="30.0" cy="46.0" r="12"/>
  <text class="fig-text" x="26.7" y="50.0" xml:space="preserve">x</text>
  <circle class="small-node" cx="30.0" cy="86.0" r="12"/>
  <text class="fig-text" x="26.7" y="90.0" xml:space="preserve">y</text>
  <rect class="small-node" x="138.0" y="55.0" width="24.0" height="22.0"/>
  <text class="fig-note" x="146.7" y="70.0" xml:space="preserve">+</text>
  <circle class="small-node" cx="262.0" cy="66.0" r="12"/>
  <text class="fig-text" x="258.7" y="70.0" xml:space="preserve">z</text>
  <path class="fig-line" d="M45.0 48.5 L135.0 63.0" marker-end="url(#small-tip)"/>
  <path class="fig-line" d="M45.0 83.5 L135.0 69.0" marker-end="url(#small-tip)"/>
  <path class="fig-line" d="M165.0 66.0 L247.0 66.0" marker-end="url(#small-tip)"/>
  <text class="fig-text" x="12.0" y="122.0" xml:space="preserve">2  z = x + sin x + e<tspan dy="-4">y</tspan></text>
  <circle class="small-node" cx="30.0" cy="172.0" r="12"/>
  <text class="fig-text" x="26.7" y="176.0" xml:space="preserve">x</text>
  <circle class="small-node" cx="30.0" cy="212.0" r="12"/>
  <text class="fig-text" x="26.7" y="216.0" xml:space="preserve">y</text>
  <rect class="small-node" x="81.1" y="161.0" width="33.8" height="22.0"/>
  <text class="fig-note" x="88.1" y="176.0" xml:space="preserve">sin</text>
  <rect class="small-node" x="81.1" y="201.0" width="33.8" height="22.0"/>
  <text class="fig-note" x="88.1" y="216.0" xml:space="preserve">exp</text>
  <rect class="small-node" x="176.0" y="181.0" width="24.0" height="22.0"/>
  <text class="fig-note" x="184.7" y="196.0" xml:space="preserve">+</text>
  <circle class="small-node" cx="262.0" cy="192.0" r="12"/>
  <text class="fig-text" x="258.7" y="196.0" xml:space="preserve">z</text>
  <path class="fig-line" d="M45.0 172.0 L78.1 172.0" marker-end="url(#small-tip)"/>
  <path class="fig-line" d="M45.0 212.0 L78.1 212.0" marker-end="url(#small-tip)"/>
  <path class="fig-line" d="M117.9 174.0 L173.0 189.0" marker-end="url(#small-tip)"/>
  <path class="fig-line" d="M117.9 210.0 L173.0 195.0" marker-end="url(#small-tip)"/>
  <path class="fig-line" d="M203.0 192.0 L247.0 192.0" marker-end="url(#small-tip)"/>
  <path class="fig-line fig-focus" d="M39.0 160.0 C70.0 132.0 160.0 132.0 184.0 178.0" marker-end="url(#small-tiphot)"/>
  <text class="fig-note" x="206.0" y="150.0" xml:space="preserve">x used twice</text>
</svg>
```

```html figure=graph
<svg viewBox="0 0 300 444" role="img" aria-label="The worked graph, top to bottom. x is squared to give a. a goes through exp to give b. a and b are added to give c. c goes through sqrt to give d and through cos to give e. d and e are added to give f.">
  <style>.graph-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); } .graph-node { fill: var(--surface); stroke: var(--muted); }</style>
  <defs><marker id="graph-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <path class="fig-line" d="M150.0 35.0 L150.0 46.0" marker-end="url(#graph-tip)"/>
  <path class="fig-line" d="M161.7 109.4 L182.5 126.0" marker-end="url(#graph-tip)"/>
  <path class="fig-line" d="M150.0 115.0 L150.0 206.0" marker-end="url(#graph-tip)"/>
  <path class="fig-line" d="M188.3 189.4 L167.5 206.0" marker-end="url(#graph-tip)"/>
  <path class="fig-line" d="M138.3 269.4 L117.5 286.0" marker-end="url(#graph-tip)"/>
  <path class="fig-line" d="M161.7 269.4 L182.5 286.0" marker-end="url(#graph-tip)"/>
  <path class="fig-line" d="M111.7 349.4 L132.5 366.0" marker-end="url(#graph-tip)"/>
  <path class="fig-line" d="M188.3 349.4 L167.5 366.0" marker-end="url(#graph-tip)"/>
  <path class="fig-line" d="M150.0 74.0 L150.0 85.0" marker-end="url(#graph-tip)"/>
  <path class="fig-line" d="M200.0 154.0 L200.0 165.0" marker-end="url(#graph-tip)"/>
  <path class="fig-line" d="M150.0 234.0 L150.0 245.0" marker-end="url(#graph-tip)"/>
  <path class="fig-line" d="M100.0 314.0 L100.0 325.0" marker-end="url(#graph-tip)"/>
  <path class="fig-line" d="M200.0 314.0 L200.0 325.0" marker-end="url(#graph-tip)"/>
  <path class="fig-line" d="M150.0 394.0 L150.0 405.0" marker-end="url(#graph-tip)"/>
  <rect class="graph-node" x="123.2" y="49.0" width="53.6" height="22.0"/>
  <text class="fig-note" x="130.2" y="64.0" xml:space="preserve">square</text>
  <rect class="graph-node" x="183.1" y="129.0" width="33.8" height="22.0"/>
  <text class="fig-note" x="190.1" y="144.0" xml:space="preserve">exp</text>
  <rect class="graph-node" x="138.0" y="209.0" width="24.0" height="22.0"/>
  <text class="fig-note" x="146.7" y="224.0" xml:space="preserve">+</text>
  <rect class="graph-node" x="79.8" y="289.0" width="40.4" height="22.0"/>
  <text class="fig-note" x="86.8" y="304.0" xml:space="preserve">sqrt</text>
  <rect class="graph-node" x="183.1" y="289.0" width="33.8" height="22.0"/>
  <text class="fig-note" x="190.1" y="304.0" xml:space="preserve">cos</text>
  <rect class="graph-node" x="138.0" y="369.0" width="24.0" height="22.0"/>
  <text class="fig-note" x="146.7" y="384.0" xml:space="preserve">+</text>
  <circle class="graph-hot" cx="150.0" cy="20.0" r="12"/>
  <text class="fig-text" x="146.7" y="24.0" xml:space="preserve">x</text>
  <circle class="graph-node" cx="150.0" cy="100.0" r="12"/>
  <text class="fig-text" x="146.7" y="104.0" xml:space="preserve">a</text>
  <circle class="graph-node" cx="200.0" cy="180.0" r="12"/>
  <text class="fig-text" x="196.7" y="184.0" xml:space="preserve">b</text>
  <circle class="graph-node" cx="150.0" cy="260.0" r="12"/>
  <text class="fig-text" x="146.7" y="264.0" xml:space="preserve">c</text>
  <circle class="graph-node" cx="100.0" cy="340.0" r="12"/>
  <text class="fig-text" x="96.7" y="344.0" xml:space="preserve">d</text>
  <circle class="graph-node" cx="200.0" cy="340.0" r="12"/>
  <text class="fig-text" x="196.7" y="344.0" xml:space="preserve">e</text>
  <circle class="graph-hot" cx="150.0" cy="420.0" r="12"/>
  <text class="fig-text" x="146.7" y="424.0" xml:space="preserve">f</text>
  <text class="fig-note" x="168.0" y="24.0" xml:space="preserve">input</text>
  <text class="fig-note" x="92.4" y="104.0" xml:space="preserve">a = x²</text>
  <text class="fig-note" x="218.0" y="184.0" xml:space="preserve">b = exp(a)</text>
  <text class="fig-note" x="72.6" y="264.0" xml:space="preserve">c = a + b</text>
  <text class="fig-note" x="9.4" y="344.0" xml:space="preserve">d = sqrt(c)</text>
  <text class="fig-note" x="218.0" y="344.0" xml:space="preserve">e = cos(c)</text>
  <text class="fig-note" x="72.6" y="424.0" xml:space="preserve">f = d + e</text>
</svg>
```

```html figure=paths
<svg viewBox="0 0 300 210" role="img" aria-label="The same graph four times, one route from x to f marked in each: through a, c, d; through a, b, c, d; through a, c, e; through a, b, c, e. At x = 1 their products are 0.5186, 1.4097, 1.0905, 2.9643.">
  <style>.paths-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); } .paths-node { fill: var(--surface); stroke: var(--muted); } .paths-on { fill: none; stroke: var(--accent); stroke-width: 2.5; }</style>
  <defs><marker id="paths-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <path class="paths-on" d="M43.5 27.0 L43.5 41.0"/>
  <path class="fig-line" d="M47.9 57.8 L57.1 74.2"/>
  <path class="paths-on" d="M43.5 59.0 L43.5 105.0"/>
  <path class="fig-line" d="M57.1 89.8 L47.9 106.2"/>
  <path class="paths-on" d="M39.1 121.8 L29.9 138.2"/>
  <path class="fig-line" d="M47.9 121.8 L57.1 138.2"/>
  <path class="paths-on" d="M29.9 153.8 L39.1 170.2"/>
  <path class="fig-line" d="M57.1 153.8 L47.9 170.2"/>
  <circle class="paths-hot" cx="43.5" cy="18.0" r="9"/>
  <text class="fig-text" x="40.2" y="22.0" xml:space="preserve">x</text>
  <circle class="paths-hot" cx="43.5" cy="50.0" r="9"/>
  <text class="fig-text" x="40.2" y="54.0" xml:space="preserve">a</text>
  <circle class="paths-node" cx="61.5" cy="82.0" r="9"/>
  <text class="fig-note" x="58.2" y="86.0" xml:space="preserve">b</text>
  <circle class="paths-hot" cx="43.5" cy="114.0" r="9"/>
  <text class="fig-text" x="40.2" y="118.0" xml:space="preserve">c</text>
  <circle class="paths-hot" cx="25.5" cy="146.0" r="9"/>
  <text class="fig-text" x="22.2" y="150.0" xml:space="preserve">d</text>
  <circle class="paths-node" cx="61.5" cy="146.0" r="9"/>
  <text class="fig-note" x="58.2" y="150.0" xml:space="preserve">e</text>
  <circle class="paths-hot" cx="43.5" cy="178.0" r="9"/>
  <text class="fig-text" x="40.2" y="182.0" xml:space="preserve">f</text>
  <text class="fig-text" x="23.7" y="204.0" xml:space="preserve">0.5186</text>
  <path class="paths-on" d="M114.5 27.0 L114.5 41.0"/>
  <path class="paths-on" d="M118.9 57.8 L128.1 74.2"/>
  <path class="fig-line" d="M114.5 59.0 L114.5 105.0"/>
  <path class="paths-on" d="M128.1 89.8 L118.9 106.2"/>
  <path class="paths-on" d="M110.1 121.8 L100.9 138.2"/>
  <path class="fig-line" d="M118.9 121.8 L128.1 138.2"/>
  <path class="paths-on" d="M100.9 153.8 L110.1 170.2"/>
  <path class="fig-line" d="M128.1 153.8 L118.9 170.2"/>
  <circle class="paths-hot" cx="114.5" cy="18.0" r="9"/>
  <text class="fig-text" x="111.2" y="22.0" xml:space="preserve">x</text>
  <circle class="paths-hot" cx="114.5" cy="50.0" r="9"/>
  <text class="fig-text" x="111.2" y="54.0" xml:space="preserve">a</text>
  <circle class="paths-hot" cx="132.5" cy="82.0" r="9"/>
  <text class="fig-text" x="129.2" y="86.0" xml:space="preserve">b</text>
  <circle class="paths-hot" cx="114.5" cy="114.0" r="9"/>
  <text class="fig-text" x="111.2" y="118.0" xml:space="preserve">c</text>
  <circle class="paths-hot" cx="96.5" cy="146.0" r="9"/>
  <text class="fig-text" x="93.2" y="150.0" xml:space="preserve">d</text>
  <circle class="paths-node" cx="132.5" cy="146.0" r="9"/>
  <text class="fig-note" x="129.2" y="150.0" xml:space="preserve">e</text>
  <circle class="paths-hot" cx="114.5" cy="178.0" r="9"/>
  <text class="fig-text" x="111.2" y="182.0" xml:space="preserve">f</text>
  <text class="fig-text" x="94.7" y="204.0" xml:space="preserve">1.4097</text>
  <path class="paths-on" d="M185.5 27.0 L185.5 41.0"/>
  <path class="fig-line" d="M189.9 57.8 L199.1 74.2"/>
  <path class="paths-on" d="M185.5 59.0 L185.5 105.0"/>
  <path class="fig-line" d="M199.1 89.8 L189.9 106.2"/>
  <path class="fig-line" d="M181.1 121.8 L171.9 138.2"/>
  <path class="paths-on" d="M189.9 121.8 L199.1 138.2"/>
  <path class="fig-line" d="M171.9 153.8 L181.1 170.2"/>
  <path class="paths-on" d="M199.1 153.8 L189.9 170.2"/>
  <circle class="paths-hot" cx="185.5" cy="18.0" r="9"/>
  <text class="fig-text" x="182.2" y="22.0" xml:space="preserve">x</text>
  <circle class="paths-hot" cx="185.5" cy="50.0" r="9"/>
  <text class="fig-text" x="182.2" y="54.0" xml:space="preserve">a</text>
  <circle class="paths-node" cx="203.5" cy="82.0" r="9"/>
  <text class="fig-note" x="200.2" y="86.0" xml:space="preserve">b</text>
  <circle class="paths-hot" cx="185.5" cy="114.0" r="9"/>
  <text class="fig-text" x="182.2" y="118.0" xml:space="preserve">c</text>
  <circle class="paths-node" cx="167.5" cy="146.0" r="9"/>
  <text class="fig-note" x="164.2" y="150.0" xml:space="preserve">d</text>
  <circle class="paths-hot" cx="203.5" cy="146.0" r="9"/>
  <text class="fig-text" x="200.2" y="150.0" xml:space="preserve">e</text>
  <circle class="paths-hot" cx="185.5" cy="178.0" r="9"/>
  <text class="fig-text" x="182.2" y="182.0" xml:space="preserve">f</text>
  <text class="fig-text" x="165.7" y="204.0" xml:space="preserve">1.0905</text>
  <path class="paths-on" d="M256.5 27.0 L256.5 41.0"/>
  <path class="paths-on" d="M260.9 57.8 L270.1 74.2"/>
  <path class="fig-line" d="M256.5 59.0 L256.5 105.0"/>
  <path class="paths-on" d="M270.1 89.8 L260.9 106.2"/>
  <path class="fig-line" d="M252.1 121.8 L242.9 138.2"/>
  <path class="paths-on" d="M260.9 121.8 L270.1 138.2"/>
  <path class="fig-line" d="M242.9 153.8 L252.1 170.2"/>
  <path class="paths-on" d="M270.1 153.8 L260.9 170.2"/>
  <circle class="paths-hot" cx="256.5" cy="18.0" r="9"/>
  <text class="fig-text" x="253.2" y="22.0" xml:space="preserve">x</text>
  <circle class="paths-hot" cx="256.5" cy="50.0" r="9"/>
  <text class="fig-text" x="253.2" y="54.0" xml:space="preserve">a</text>
  <circle class="paths-hot" cx="274.5" cy="82.0" r="9"/>
  <text class="fig-text" x="271.2" y="86.0" xml:space="preserve">b</text>
  <circle class="paths-hot" cx="256.5" cy="114.0" r="9"/>
  <text class="fig-text" x="253.2" y="118.0" xml:space="preserve">c</text>
  <circle class="paths-node" cx="238.5" cy="146.0" r="9"/>
  <text class="fig-note" x="235.2" y="150.0" xml:space="preserve">d</text>
  <circle class="paths-hot" cx="274.5" cy="146.0" r="9"/>
  <text class="fig-text" x="271.2" y="150.0" xml:space="preserve">e</text>
  <circle class="paths-hot" cx="256.5" cy="178.0" r="9"/>
  <text class="fig-text" x="253.2" y="182.0" xml:space="preserve">f</text>
  <text class="fig-text" x="236.7" y="204.0" xml:space="preserve">2.9643</text>
</svg>
```

```html figure=forward
<svg viewBox="0 0 300 332" role="img" aria-label="Forward pass at x = 1, top to bottom. Values: x = 1, a = 1, b = 2.7183, c = 3.7183, d = 1.9283, e = −0.8383, f = 1.0900. Local slopes on the lines: x to a 2, a to b 2.7183, a to c 1, b to c 1, c to d 0.2593, c to e 0.5453, d to f 1, e to f 1.">
  <style>.forward-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); } .forward-node { fill: var(--surface); stroke: var(--muted); }</style>
  <defs><marker id="forward-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <path class="fig-line" d="M150.0 37.0 L150.0 65.0" marker-end="url(#forward-tip)"/>
  <text class="fig-note" x="159.0" y="55.0" xml:space="preserve">2</text>
  <path class="fig-line" d="M161.0 90.2 L201.0 127.8" marker-end="url(#forward-tip)"/>
  <text class="fig-note" x="190.0" y="113.0" xml:space="preserve">2.7183</text>
  <path class="fig-line" d="M150.0 95.0 L150.0 181.0" marker-end="url(#forward-tip)"/>
  <text class="fig-note" x="134.4" y="142.0" xml:space="preserve">1</text>
  <path class="fig-line" d="M201.0 148.2 L161.0 185.8" marker-end="url(#forward-tip)"/>
  <text class="fig-note" x="190.0" y="171.0" xml:space="preserve">1</text>
  <path class="fig-line" d="M139.0 206.2 L99.0 243.8" marker-end="url(#forward-tip)"/>
  <text class="fig-note" x="70.4" y="229.0" xml:space="preserve">0.2593</text>
  <path class="fig-line" d="M161.0 206.2 L201.0 243.8" marker-end="url(#forward-tip)"/>
  <text class="fig-note" x="190.0" y="229.0" xml:space="preserve">0.5453</text>
  <path class="fig-line" d="M99.0 264.2 L139.0 301.8" marker-end="url(#forward-tip)"/>
  <text class="fig-note" x="103.4" y="287.0" xml:space="preserve">1</text>
  <path class="fig-line" d="M201.0 264.2 L161.0 301.8" marker-end="url(#forward-tip)"/>
  <text class="fig-note" x="190.0" y="287.0" xml:space="preserve">1</text>
  <circle class="forward-node" cx="150.0" cy="22.0" r="12"/>
  <text class="fig-text" x="146.7" y="26.0" xml:space="preserve">x</text>
  <text class="fig-text" x="168.0" y="26.0" xml:space="preserve">1</text>
  <circle class="forward-node" cx="150.0" cy="80.0" r="12"/>
  <text class="fig-text" x="146.7" y="84.0" xml:space="preserve">a</text>
  <text class="fig-text" x="125.4" y="84.0" xml:space="preserve">1</text>
  <circle class="forward-node" cx="212.0" cy="138.0" r="12"/>
  <text class="fig-text" x="208.7" y="142.0" xml:space="preserve">b</text>
  <text class="fig-text" x="230.0" y="142.0" xml:space="preserve">2.7183</text>
  <circle class="forward-node" cx="150.0" cy="196.0" r="12"/>
  <text class="fig-text" x="146.7" y="200.0" xml:space="preserve">c</text>
  <text class="fig-text" x="92.4" y="200.0" xml:space="preserve">3.7183</text>
  <circle class="forward-node" cx="88.0" cy="254.0" r="12"/>
  <text class="fig-text" x="84.7" y="258.0" xml:space="preserve">d</text>
  <text class="fig-text" x="30.4" y="258.0" xml:space="preserve">1.9283</text>
  <circle class="forward-node" cx="212.0" cy="254.0" r="12"/>
  <text class="fig-text" x="208.7" y="258.0" xml:space="preserve">e</text>
  <text class="fig-text" x="230.0" y="258.0" xml:space="preserve">−0.8383</text>
  <circle class="forward-hot" cx="150.0" cy="312.0" r="12"/>
  <text class="fig-text" x="146.7" y="316.0" xml:space="preserve">f</text>
  <text class="fig-text" x="168.0" y="316.0" xml:space="preserve">1.0900</text>
  <text class="fig-note" x="12.0" y="18.0" xml:space="preserve">value: by a circle</text>
  <text class="fig-note" x="12.0" y="34.0" xml:space="preserve">slope: by a line</text>
</svg>
```

```html figure=backward
<svg viewBox="0 0 300 332" role="img" aria-label="Backward pass at x = 1, bottom to top. Slope of f by each variable: f 1, d 1, e 1, c 0.8045, b 0.8045, a 2.9915, x 5.9831. At c the parts 0.2593 and 0.5453 are added; at a the parts 0.8045 and 2.1870 are added.">
  <style>.backward-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); } .backward-node { fill: var(--surface); stroke: var(--muted); }</style>
  <defs><marker id="backward-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <path class="fig-line" d="M150.0 65.0 L150.0 37.0" marker-end="url(#backward-tip)"/>
  <text class="fig-note" x="159.0" y="55.0" xml:space="preserve">2</text>
  <path class="fig-line" d="M201.0 127.8 L161.0 90.2" marker-end="url(#backward-tip)"/>
  <text class="fig-note" x="190.0" y="113.0" xml:space="preserve">2.7183</text>
  <path class="fig-line" d="M150.0 181.0 L150.0 95.0" marker-end="url(#backward-tip)"/>
  <text class="fig-note" x="134.4" y="142.0" xml:space="preserve">1</text>
  <path class="fig-line" d="M161.0 185.8 L201.0 148.2" marker-end="url(#backward-tip)"/>
  <text class="fig-note" x="190.0" y="171.0" xml:space="preserve">1</text>
  <path class="fig-line" d="M99.0 243.8 L139.0 206.2" marker-end="url(#backward-tip)"/>
  <text class="fig-note" x="70.4" y="229.0" xml:space="preserve">0.2593</text>
  <path class="fig-line" d="M201.0 243.8 L161.0 206.2" marker-end="url(#backward-tip)"/>
  <text class="fig-note" x="190.0" y="229.0" xml:space="preserve">0.5453</text>
  <path class="fig-line" d="M139.0 301.8 L99.0 264.2" marker-end="url(#backward-tip)"/>
  <text class="fig-note" x="103.4" y="287.0" xml:space="preserve">1</text>
  <path class="fig-line" d="M161.0 301.8 L201.0 264.2" marker-end="url(#backward-tip)"/>
  <text class="fig-note" x="190.0" y="287.0" xml:space="preserve">1</text>
  <circle class="backward-hot" cx="150.0" cy="22.0" r="12"/>
  <text class="fig-text" x="146.7" y="26.0" xml:space="preserve">x</text>
  <text class="fig-text" x="168.0" y="26.0" xml:space="preserve">5.9831</text>
  <circle class="backward-node" cx="150.0" cy="80.0" r="12"/>
  <text class="fig-text" x="146.7" y="84.0" xml:space="preserve">a</text>
  <text class="fig-text" x="92.4" y="84.0" xml:space="preserve">2.9915</text>
  <circle class="backward-node" cx="212.0" cy="138.0" r="12"/>
  <text class="fig-text" x="208.7" y="142.0" xml:space="preserve">b</text>
  <text class="fig-text" x="230.0" y="142.0" xml:space="preserve">0.8045</text>
  <circle class="backward-node" cx="150.0" cy="196.0" r="12"/>
  <text class="fig-text" x="146.7" y="200.0" xml:space="preserve">c</text>
  <text class="fig-text" x="92.4" y="200.0" xml:space="preserve">0.8045</text>
  <circle class="backward-node" cx="88.0" cy="254.0" r="12"/>
  <text class="fig-text" x="84.7" y="258.0" xml:space="preserve">d</text>
  <text class="fig-text" x="63.4" y="258.0" xml:space="preserve">1</text>
  <circle class="backward-node" cx="212.0" cy="254.0" r="12"/>
  <text class="fig-text" x="208.7" y="258.0" xml:space="preserve">e</text>
  <text class="fig-text" x="230.0" y="258.0" xml:space="preserve">1</text>
  <circle class="backward-node" cx="150.0" cy="312.0" r="12"/>
  <text class="fig-text" x="146.7" y="316.0" xml:space="preserve">f</text>
  <text class="fig-text" x="168.0" y="316.0" xml:space="preserve">1</text>
  <text class="fig-note" x="19.8" y="185.0" xml:space="preserve">0.2593 + 0.5453 =</text>
  <text class="fig-note" x="19.8" y="69.0" xml:space="preserve">0.8045 + 2.1870 =</text>
  <text class="fig-note" x="12.0" y="316.0" xml:space="preserve">start here</text>
  <path class="fig-line" d="M82.0 312.0 L132.0 312.0"/>
</svg>
```

```html figure=family
<svg viewBox="0 0 300 216" role="img" aria-label="A variable x i in the middle. Its parents, above, feed it. Its children x j and x k, below, are fed by it. Marked arrows bring one part of the slope back from each child, and the parts are added at x i.">
  <style>.family-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); } .family-node { fill: var(--surface); stroke: var(--muted); } .family-tipfill { fill: var(--accent); }</style>
  <defs><marker id="family-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker><marker id="family-tiphot" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="family-tipfill" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <path class="fig-line" d="M109.5 41.3 L140.5 90.7" marker-end="url(#family-tip)"/>
  <path class="fig-line" d="M190.5 41.3 L159.5 90.7" marker-end="url(#family-tip)"/>
  <path class="fig-line" d="M144.7 123.9 L113.8 173.4" marker-end="url(#family-tip)"/>
  <path class="fig-line fig-focus" d="M105.3 168.1 L136.2 118.6" marker-end="url(#family-tiphot)"/>
  <path class="fig-line" d="M155.3 123.9 L186.2 173.4" marker-end="url(#family-tip)"/>
  <path class="fig-line fig-focus" d="M194.7 168.1 L163.8 118.6" marker-end="url(#family-tiphot)"/>
  <circle class="family-node" cx="100.0" cy="26.0" r="15"/>
  <text class="fig-text" x="100.0" y="30.0" xml:space="preserve"></text>
  <circle class="family-node" cx="200.0" cy="26.0" r="15"/>
  <text class="fig-text" x="200.0" y="30.0" xml:space="preserve"></text>
  <circle class="family-hot" cx="150.0" cy="106.0" r="15"/>
  <text class="fig-text" x="143.4" y="110.0" xml:space="preserve">x<tspan dy="4">i</tspan></text>
  <circle class="family-node" cx="100.0" cy="186.0" r="15"/>
  <text class="fig-text" x="93.4" y="190.0" xml:space="preserve">x<tspan dy="4">j</tspan></text>
  <circle class="family-node" cx="200.0" cy="186.0" r="15"/>
  <text class="fig-text" x="193.4" y="190.0" xml:space="preserve">x<tspan dy="4">k</tspan></text>
  <text class="fig-note" x="12.0" y="30.0" xml:space="preserve">parents</text>
  <text class="fig-note" x="12.0" y="190.0" xml:space="preserve">children</text>
  <text class="fig-text" x="180.0" y="103.0" xml:space="preserve">parts added</text>
  <text class="fig-text" x="180.0" y="117.0" xml:space="preserve">here</text>
</svg>
```
