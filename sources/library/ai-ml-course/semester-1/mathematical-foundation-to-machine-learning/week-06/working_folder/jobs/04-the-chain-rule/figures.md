## Figures

```html figure=walls
<svg viewBox="0 0 300 176" role="img" aria-label="A dot x inside a circle g = e to the x, inside a larger circle f = sin g. The value is worked out from the inside: x, then g, then f. The derivative is taken from the outside: f first, then g.">
  <style>.walls-out { fill: var(--surface); stroke: var(--muted); } .walls-in { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .walls-x { fill: var(--fg); }</style>
  <circle class="walls-out" cx="82" cy="92" r="74"/>
  <circle class="walls-in" cx="82" cy="92" r="44"/>
  <circle class="walls-x" cx="82" cy="96" r="4"/>
  <text class="fig-text" x="52.3" y="34.0" xml:space="preserve">f = sin g</text>
  <text class="fig-text" x="62.2" y="70.0" xml:space="preserve">g = e<tspan dy="-4">x</tspan></text>
  <text class="fig-text" x="78.7" y="114.0" xml:space="preserve">x</text>
  <text class="fig-note" x="170.0" y="28.0" xml:space="preserve">work out the value</text>
  <text class="fig-note" x="170.0" y="44.0" xml:space="preserve">from the inside</text>
  <text class="fig-text" x="170.0" y="64.0" xml:space="preserve">x, then g, then f</text>
  <path class="fig-line" d="M170.0 92.0 L290.0 92.0"/>
  <text class="fig-note" x="170.0" y="116.0" xml:space="preserve">differentiate</text>
  <text class="fig-note" x="170.0" y="132.0" xml:space="preserve">from the outside</text>
  <text class="fig-text" x="170.0" y="152.0" xml:space="preserve">f first, then g</text>
</svg>
```

```html figure=rates
<svg viewBox="0 0 300 150" role="img" aria-label="Three boxes in a row: x, g = 2x, f = 3g. When x grows by 1, g grows by 2 and f by 6. The arrow from x to g is times 2, from g to f times 3, and from x to f times 6.">
  <defs><marker id="rates-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <rect class="fig-box" x="8.0" y="34.0" width="68.0" height="30.0" rx="3"/>
  <text class="fig-text" x="38.7" y="53.0" xml:space="preserve">x</text>
  <text class="fig-text" x="35.4" y="84.0" xml:space="preserve">+1</text>
  <rect class="fig-box" x="116.0" y="34.0" width="68.0" height="30.0" rx="3"/>
  <text class="fig-text" x="130.2" y="53.0" xml:space="preserve">g = 2x</text>
  <text class="fig-text" x="143.4" y="84.0" xml:space="preserve">+2</text>
  <rect class="fig-box" x="224.0" y="34.0" width="68.0" height="30.0" rx="3"/>
  <text class="fig-text" x="238.2" y="53.0" xml:space="preserve">f = 3g</text>
  <text class="fig-text" x="251.4" y="84.0" xml:space="preserve">+6</text>
  <path class="fig-line" d="M76.0 49.0 L116.0 49.0" marker-end="url(#rates-tip)"/>
  <text class="fig-note" x="79.5" y="26.0" xml:space="preserve">times</text>
  <text class="fig-text" x="92.7" y="40.0" xml:space="preserve">2</text>
  <path class="fig-line" d="M184.0 49.0 L224.0 49.0" marker-end="url(#rates-tip)"/>
  <text class="fig-note" x="187.5" y="26.0" xml:space="preserve">times</text>
  <text class="fig-text" x="200.7" y="40.0" xml:space="preserve">3</text>
  <text class="fig-note" x="44.4" y="104.0" xml:space="preserve">change in each when x grows by 1</text>
  <path class="fig-line" d="M42.0 122.0 L258.0 122.0"/>
  <path class="fig-line" d="M42.0 118.0 L42.0 126.0"/>
  <path class="fig-line" d="M258.0 118.0 L258.0 126.0"/>
  <text class="fig-text" x="57.6" y="140.0" xml:space="preserve">from x to f: times 2 × 3 = 6</text>
</svg>
```

```html figure=peel
<svg viewBox="0 0 300 254" role="img" aria-label="Four steps. 1: name the layers, g = e to the x and f = sin g. 2: slope of the outer in g, cos g. 3: slope of the inner in x, e to the x. 4: multiply and put g back, cos of e to the x, times e to the x.">
  <style>.peel-end { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="fig-box" x="8.0" y="6.0" width="284.0" height="54.0" rx="3"/>
  <text class="fig-text" x="18.0" y="27.0" xml:space="preserve">1</text>
  <text class="fig-note" x="38.0" y="27.0" xml:space="preserve">name the layers</text>
  <text class="fig-text" x="38.0" y="48.0" xml:space="preserve">g = e<tspan dy="-4">x</tspan></text>
  <text class="fig-text" x="150.0" y="48.0" xml:space="preserve">f = sin g</text>
  <rect class="fig-box" x="8.0" y="68.0" width="284.0" height="54.0" rx="3"/>
  <text class="fig-text" x="18.0" y="89.0" xml:space="preserve">2</text>
  <text class="fig-note" x="38.0" y="89.0" xml:space="preserve">slope of the outer, in g</text>
  <text class="fig-text" x="38.0" y="110.0" xml:space="preserve">df/dg = cos g</text>
  <rect class="fig-box" x="8.0" y="130.0" width="284.0" height="54.0" rx="3"/>
  <text class="fig-text" x="18.0" y="151.0" xml:space="preserve">3</text>
  <text class="fig-note" x="38.0" y="151.0" xml:space="preserve">slope of the inner, in x</text>
  <text class="fig-text" x="38.0" y="172.0" xml:space="preserve">dg/dx = e<tspan dy="-4">x</tspan></text>
  <rect class="peel-end" x="8.0" y="192.0" width="284.0" height="54.0" rx="3"/>
  <text class="fig-text" x="18.0" y="213.0" xml:space="preserve">4</text>
  <text class="fig-note" x="38.0" y="213.0" xml:space="preserve">multiply, put g = e<tspan dy="-4">x</tspan><tspan dy="4"> back</tspan></text>
  <text class="fig-text" x="38.0" y="234.0" xml:space="preserve">df/dx = cos(e<tspan dy="-4">x</tspan><tspan dy="4">) · e</tspan><tspan dy="-4">x</tspan></text>
</svg>
```

```html figure=waves
<svg viewBox="0 0 300 204" role="img" aria-label="The curve sin of e to the x from x = minus 0.5 to 2.5. It crosses 0 at x = 1.14, 1.84 and 2.24 with slopes minus 3.14, 6.28 and minus 9.42. The outer factor there is minus 1, 1, minus 1, and the inner factor 3.14, 6.28, 9.42.">
  <style>.waves-curve { fill: none; stroke: var(--fg); stroke-width: 1.5; } .waves-tan { fill: none; stroke: var(--accent); stroke-width: 2; } .waves-dot { fill: var(--accent); }</style>
  <path class="fig-line" d="M14.0 86.0 L284.0 86.0"/>
  <path class="waves-curve" d="M14.0 59.8 L18.5 58.6 L23.0 57.4 L27.5 56.2 L32.0 55.0 L36.5 53.7 L41.0 52.4 L45.5 51.1 L50.0 49.8 L54.5 48.6 L59.0 47.3 L63.5 46.1 L68.0 44.9 L72.5 43.8 L77.0 42.8 L81.5 41.9 L86.0 41.1 L90.5 40.5 L95.0 40.1 L99.5 40.0 L104.0 40.1 L108.5 40.6 L109.6 40.8 L110.7 41.0 L111.9 41.2 L113.0 41.4 L114.1 41.7 L115.2 42.0 L116.4 42.3 L117.5 42.7 L118.6 43.1 L119.7 43.5 L120.9 44.0 L122.0 44.4 L123.1 45.0 L124.2 45.5 L125.4 46.1 L126.5 46.7 L127.6 47.3 L128.7 48.0 L129.9 48.8 L131.0 49.5 L132.1 50.3 L133.2 51.1 L134.4 52.0 L135.5 52.9 L136.6 53.9 L137.7 54.9 L138.9 55.9 L140.0 57.0 L141.1 58.1 L142.2 59.3 L143.4 60.5 L144.5 61.7 L145.6 63.0 L146.7 64.3 L147.9 65.7 L149.0 67.1 L150.1 68.5 L151.2 70.0 L152.4 71.6 L153.5 73.1 L154.6 74.7 L155.7 76.3 L156.9 78.0 L158.0 79.7 L159.1 81.4 L160.2 83.2 L161.4 85.0 L162.5 86.8 L163.6 88.6 L164.7 90.4 L165.9 92.3 L167.0 94.2 L168.1 96.1 L169.2 97.9 L170.4 99.8 L171.5 101.7 L172.6 103.6 L173.7 105.5 L174.9 107.3 L176.0 109.2 L177.1 111.0 L178.2 112.7 L179.4 114.5 L180.5 116.2 L181.6 117.8 L182.7 119.4 L183.9 121.0 L185.0 122.4 L186.1 123.8 L187.2 125.1 L188.4 126.3 L189.5 127.4 L190.6 128.4 L191.7 129.3 L192.9 130.1 L194.0 130.8 L195.1 131.3 L196.2 131.7 L197.4 131.9 L198.5 132.0 L199.6 131.9 L200.7 131.7 L201.9 131.3 L203.0 130.7 L204.1 129.9 L205.2 129.0 L206.4 127.8 L207.5 126.5 L208.6 125.0 L209.7 123.3 L210.9 121.4 L212.0 119.3 L213.1 117.0 L214.2 114.6 L215.4 112.0 L216.5 109.2 L217.6 106.3 L218.7 103.2 L219.9 100.0 L221.0 96.6 L222.1 93.2 L223.2 89.7 L224.4 86.1 L225.5 82.5 L226.6 78.8 L227.7 75.2 L228.9 71.5 L230.0 68.0 L231.1 64.5 L232.2 61.1 L233.4 57.9 L234.5 54.8 L235.6 51.9 L236.7 49.3 L237.9 46.9 L239.0 44.9 L240.1 43.1 L241.2 41.8 L242.4 40.8 L243.5 40.2 L244.6 40.0 L245.7 40.3 L246.9 41.0 L248.0 42.2 L249.1 43.9 L250.2 46.1 L251.4 48.7 L252.5 51.7 L253.6 55.3 L254.7 59.2 L255.9 63.5 L257.0 68.1 L258.1 73.0 L259.2 78.2 L260.4 83.5 L261.5 88.9 L262.6 94.3 L263.7 99.7 L264.9 105.0 L266.0 110.0 L267.1 114.7 L268.2 119.1 L269.4 122.9 L270.5 126.1 L271.6 128.8 L272.8 130.6 L273.9 131.7 L275.0 132.0 L276.1 131.4 L277.3 129.9 L278.4 127.4 L279.5 124.2 L280.6 120.0 L281.8 115.1 L282.9 109.5 L284.0 103.2"/>
  <path class="fig-line" d="M59.0 83.0 L59.0 89.0"/>
  <text class="fig-note" x="55.7" y="103.0" xml:space="preserve">0</text>
  <path class="fig-line" d="M149.0 83.0 L149.0 89.0"/>
  <text class="fig-note" x="145.7" y="103.0" xml:space="preserve">1</text>
  <path class="waves-tan" d="M146.2 60.5 L177.9 111.5"/>
  <circle class="waves-dot" cx="162.0" cy="86.0" r="3.5"/>
  <path class="fig-line" d="M162.0 144.0 L162.0 90.0" stroke-dasharray="2 3"/>
  <text class="fig-text" x="141.5" y="158.0" xml:space="preserve">−3.14</text>
  <path class="waves-tan" d="M215.5 114.6 L233.3 57.4"/>
  <circle class="waves-dot" cx="224.4" cy="86.0" r="3.5"/>
  <path class="fig-line" d="M224.4 144.0 L224.4 90.0" stroke-dasharray="2 3"/>
  <text class="fig-text" x="211.2" y="158.0" xml:space="preserve">6.28</text>
  <path class="waves-tan" d="M254.8 56.6 L267.0 115.4"/>
  <circle class="waves-dot" cx="260.9" cy="86.0" r="3.5"/>
  <path class="fig-line" d="M260.9 144.0 L260.9 90.0" stroke-dasharray="2 3"/>
  <text class="fig-text" x="248.4" y="158.0" xml:space="preserve">−9.42</text>
  <text class="fig-note" x="14.0" y="158.0" xml:space="preserve">slope there</text>
  <text class="fig-text" x="14.0" y="26.0" xml:space="preserve">y = sin(e<tspan dy="-4">x</tspan><tspan dy="4">)</tspan></text>
  <text class="fig-note" x="14.0" y="176.0" xml:space="preserve">outer factor</text>
  <text class="fig-note" x="151.4" y="176.0" xml:space="preserve">−1</text>
  <text class="fig-note" x="221.1" y="176.0" xml:space="preserve">1</text>
  <text class="fig-note" x="258.3" y="176.0" xml:space="preserve">−1</text>
  <text class="fig-note" x="14.0" y="194.0" xml:space="preserve">inner factor</text>
  <text class="fig-note" x="144.8" y="194.0" xml:space="preserve">3.14</text>
  <text class="fig-note" x="211.2" y="194.0" xml:space="preserve">6.28</text>
  <text class="fig-note" x="251.7" y="194.0" xml:space="preserve">9.42</text>
</svg>
```

```html figure=nudge
<svg viewBox="0 0 300 248" role="img" aria-label="x = 0 leads to f = 2x + 1 = 1 and then g = f to the 4 = 1. The slopes are 2 and 4, product 8. When x moves by 0.001, f moves by 0.002 and g by 0.008024, a ratio of 8.024.">
  <defs><marker id="nudge-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <text class="fig-note" x="8.0" y="18.0" xml:space="preserve">at x = 0</text>
  <text class="fig-note" x="186.4" y="18.0" xml:space="preserve">x moves by 0.001</text>
  <rect class="fig-box" x="8.0" y="28.0" width="170.0" height="28.0" rx="3"/>
  <text class="fig-text" x="18.0" y="46.0" xml:space="preserve">x = 0</text>
  <text class="fig-text" x="252.4" y="46.0" xml:space="preserve">+0.001</text>
  <path class="fig-line" d="M60.0 56.0 L60.0 94.0" marker-end="url(#nudge-tip)"/>
  <text class="fig-note" x="74.0" y="79.0" xml:space="preserve">slope df/dx = 2</text>
  <rect class="fig-box" x="8.0" y="94.0" width="170.0" height="28.0" rx="3"/>
  <text class="fig-text" x="18.0" y="112.0" xml:space="preserve">f = 2x + 1 = 1</text>
  <text class="fig-text" x="252.4" y="112.0" xml:space="preserve">+0.002</text>
  <path class="fig-line" d="M60.0 122.0 L60.0 160.0" marker-end="url(#nudge-tip)"/>
  <text class="fig-note" x="74.0" y="145.0" xml:space="preserve">slope dg/df = 4f<tspan dy="-4">3</tspan><tspan dy="4"> = 4</tspan></text>
  <rect class="fig-box" x="8.0" y="160.0" width="170.0" height="28.0" rx="3"/>
  <text class="fig-text" x="18.0" y="178.0" xml:space="preserve">g = f<tspan dy="-4">4</tspan><tspan dy="4"> = 1</tspan></text>
  <text class="fig-text" x="232.6" y="178.0" xml:space="preserve">+0.008024</text>
  <path class="fig-line" d="M8.0 202.0 L292.0 202.0"/>
  <text class="fig-note" x="8.0" y="220.0" xml:space="preserve">product of the slopes</text>
  <text class="fig-text" x="232.6" y="220.0" xml:space="preserve">4 × 2 = 8</text>
  <text class="fig-note" x="8.0" y="238.0" xml:space="preserve">0.008024 / 0.001</text>
  <text class="fig-text" x="259.0" y="238.0" xml:space="preserve">8.024</text>
</svg>
```
