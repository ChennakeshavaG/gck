## Figures

```html figure=near
<svg viewBox="0 0 300 200" role="img" aria-label="A curve f(x) and its tangent at x0. Beside x0 the tangent and the curve almost coincide. Further away the gap between them grows.">
  <style>.near-curve { fill: none; stroke: var(--fg); stroke-width: 1.5; } .near-line { fill: none; stroke: var(--accent); stroke-width: 2; } .near-dot { fill: var(--fg); }</style>
  <path class="fig-line" d="M10.0 176.0 L290.0 176.0"/>
  <path class="near-curve" d="M20.0 107.0 L25.0 103.3 L29.9 99.7 L34.9 96.1 L39.8 92.5 L44.8 89.1 L49.8 85.8 L54.7 82.6 L59.7 79.5 L64.6 76.7 L69.6 74.0 L74.6 71.5 L79.5 69.3 L84.5 67.3 L89.4 65.6 L94.4 64.1 L99.4 62.9 L104.3 62.0 L109.3 61.4 L114.2 61.1 L119.2 61.0 L124.2 61.3 L129.1 61.8 L134.1 62.7 L139.0 63.8 L144.0 65.2 L149.0 66.8 L153.9 68.8 L158.9 70.9 L163.8 73.3 L168.8 75.9 L173.8 78.7 L178.7 81.7 L183.7 84.9 L188.6 88.2 L193.6 91.6 L198.6 95.1 L203.5 98.7 L208.5 102.3 L213.4 106.0 L218.4 109.7 L223.4 113.3 L228.3 117.0 L233.3 120.5 L238.2 124.0 L243.2 127.4 L248.2 130.6 L253.1 133.7 L258.1 136.6 L263.0 139.3 L268.0 141.8 L273.0 144.1"/>
  <path class="near-line" d="M13.8 99.6 L165.7 29.5"/>
  <path class="fig-line" d="M75.8 71.0 L75.8 176.0" stroke-dasharray="2 3"/>
  <path class="fig-line" d="M150.2 39.7 L150.2 65.3"/>
  <path class="fig-line" d="M146.2 39.7 L154.2 39.7"/>
  <path class="fig-line" d="M146.2 65.3 L154.2 65.3"/>
  <circle class="near-dot" cx="75.8" cy="71.0" r="4"/>
  <text class="fig-note" x="69.2" y="191.0" xml:space="preserve">x<tspan dy="3">0</tspan></text>
  <text class="fig-text" x="160.2" y="56.0" xml:space="preserve">gap grows</text>
  <text class="fig-text" x="171.7" y="33.5" xml:space="preserve">T<tspan dy="3">1</tspan><tspan dy="-3">, tangent</tspan></text>
  <text class="fig-note" x="206.0" y="96.0" xml:space="preserve">f(x)</text>
  <text class="fig-note" x="10.0" y="34.0" xml:space="preserve">almost no gap</text>
  <path class="fig-line" d="M58.0 40.0 L72.8 64.0"/>
</svg>
```

```html figure=factorial
<svg viewBox="0 0 300 232" role="img" aria-label="The piece (x minus x0) cubed differentiated three times: 3 times (x minus x0) squared, then 6 times (x minus x0), then 6. At x0 the first three are 0 and the last is 6, which is 3 factorial.">
  <text class="fig-note" x="45.3" y="16.0" xml:space="preserve">the piece</text>
  <text class="fig-note" x="190.5" y="16.0" xml:space="preserve">its value at x<tspan dy="3">0</tspan></text>
  <defs><marker id="factorial-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <rect class="fig-box" x="15" y="26" width="120" height="28" rx="3"/>
  <text class="fig-note" x="45.3" y="44.0" xml:space="preserve">(x − x<tspan dy="3">0</tspan><tspan dy="-3">)</tspan><tspan dy="-4">3</tspan></text>
  <text class="fig-note" x="236.7" y="44.0" xml:space="preserve">0</text>
  <path class="fig-line" d="M75 54 V82" marker-end="url(#factorial-tip)"/>
  <text class="fig-note" x="84.0" y="72.0" xml:space="preserve">power 3 comes down</text>
  <rect class="fig-box" x="15" y="82" width="120" height="28" rx="3"/>
  <text class="fig-note" x="42.0" y="100.0" xml:space="preserve">3(x − x<tspan dy="3">0</tspan><tspan dy="-3">)</tspan><tspan dy="-4">2</tspan></text>
  <text class="fig-note" x="236.7" y="100.0" xml:space="preserve">0</text>
  <path class="fig-line" d="M75 110 V138" marker-end="url(#factorial-tip)"/>
  <text class="fig-note" x="84.0" y="128.0" xml:space="preserve">power 2 comes down</text>
  <rect class="fig-box" x="15" y="138" width="120" height="28" rx="3"/>
  <text class="fig-note" x="45.3" y="156.0" xml:space="preserve">6(x − x<tspan dy="3">0</tspan><tspan dy="-3">)</tspan></text>
  <text class="fig-note" x="236.7" y="156.0" xml:space="preserve">0</text>
  <path class="fig-line" d="M75 166 V194" marker-end="url(#factorial-tip)"/>
  <text class="fig-note" x="84.0" y="184.0" xml:space="preserve">power 1 comes down</text>
  <rect class="fig-box fig-focus" x="15" y="194" width="120" height="28" rx="3"/>
  <text class="fig-text" x="71.7" y="212.0" xml:space="preserve">6</text>
  <text class="fig-text" x="236.7" y="212.0" xml:space="preserve">6</text>
</svg>
```

```html figure=degrees
<svg viewBox="0 0 300 350" role="img" aria-label="Four panels of x to the power 4 with its Taylor polynomials at x0 = 1. The line stays within 0.1 of the curve from 0.87 to 1.12, the parabola from 0.70 to 1.28, the cubic from 0.44 to 1.56, and the polynomial of degree 4 is the curve itself.">
  <style>.degrees-curve { fill: none; stroke: var(--fg); stroke-width: 1.5; } .degrees-poly { fill: none; stroke: var(--accent); stroke-width: 2; } .degrees-dot { fill: var(--fg); }</style>
  <text class="fig-note" x="12.0" y="15.0" xml:space="preserve">n = 1, line</text>
  <path class="fig-line" d="M12.0 112.4 L137.4 112.4"/>
  <path class="degrees-curve" d="M12.0 112.4 L14.9 112.4 L17.8 112.4 L20.7 112.4 L23.6 112.4 L26.5 112.4 L29.4 112.4 L32.3 112.3 L35.2 112.3 L38.1 112.2 L41.0 112.1 L43.9 111.9 L46.8 111.7 L49.7 111.4 L52.5 111.1 L55.4 110.7 L58.3 110.2 L61.2 109.6 L64.1 108.9 L67.0 108.0 L69.9 107.0 L72.8 105.8 L75.7 104.5 L78.6 103.0 L81.5 101.2 L84.4 99.2 L87.3 97.0 L90.2 94.5 L93.1 91.7 L96.0 88.5 L98.9 85.1 L101.8 81.2 L104.7 77.0 L107.6 72.4 L110.5 67.3 L113.4 61.8 L116.3 55.7 L119.2 49.1 L122.1 42.0 L125.0 34.3 L127.9 26.0"/>
  <path class="degrees-poly" d="M38.6 138.0 L137.4 54.8"/>
  <circle class="degrees-dot" cx="88.0" cy="96.4" r="3.5"/>
  <path class="degrees-poly" d="M77.7 146.0 L97.4 146.0"/>
  <path class="degrees-poly" d="M77.7 142.0 L77.7 150.0"/>
  <path class="degrees-poly" d="M97.4 142.0 L97.4 150.0"/>
  <text class="fig-text" x="35.1" y="163.0" xml:space="preserve">0.87 to 1.12</text>
  <text class="fig-note" x="162.0" y="15.0" xml:space="preserve">n = 2, parabola</text>
  <path class="fig-line" d="M162.0 112.4 L287.4 112.4"/>
  <path class="degrees-curve" d="M162.0 112.4 L164.9 112.4 L167.8 112.4 L170.7 112.4 L173.6 112.4 L176.5 112.4 L179.4 112.4 L182.3 112.3 L185.2 112.3 L188.1 112.2 L191.0 112.1 L193.9 111.9 L196.8 111.7 L199.7 111.4 L202.5 111.1 L205.4 110.7 L208.3 110.2 L211.2 109.6 L214.1 108.9 L217.0 108.0 L219.9 107.0 L222.8 105.8 L225.7 104.5 L228.6 103.0 L231.5 101.2 L234.4 99.2 L237.3 97.0 L240.2 94.5 L243.1 91.7 L246.0 88.5 L248.9 85.1 L251.8 81.2 L254.7 77.0 L257.6 72.4 L260.5 67.3 L263.4 61.8 L266.3 55.7 L269.2 49.1 L272.1 42.0 L275.0 34.3 L277.9 26.0"/>
  <path class="degrees-poly" d="M162.0 64.4 L164.5 68.5 L167.0 72.4 L169.5 76.1 L172.0 79.6 L174.5 82.9 L177.0 86.0 L179.6 88.8 L182.1 91.5 L184.6 93.9 L187.1 96.2 L189.6 98.2 L192.1 100.0 L194.6 101.6 L197.1 103.0 L199.6 104.2 L202.1 105.2 L204.6 106.0 L207.1 106.6 L209.7 106.9 L212.2 107.1 L214.7 107.0 L217.2 106.7 L219.7 106.2 L222.2 105.6 L224.7 104.7 L227.2 103.6 L229.7 102.2 L232.2 100.7 L234.7 99.0 L237.2 97.0 L239.7 94.9 L242.3 92.5 L244.8 89.9 L247.3 87.2 L249.8 84.2 L252.3 81.0 L254.8 77.6 L257.3 74.0 L259.8 70.1 L262.3 66.1 L264.8 61.8 L267.3 57.4 L269.8 52.7 L272.4 47.9 L274.9 42.8 L277.4 37.5 L279.9 32.0 L282.4 26.3 L282.4 26.3"/>
  <circle class="degrees-dot" cx="238.0" cy="96.4" r="3.5"/>
  <path class="degrees-poly" d="M215.2 146.0 L259.7 146.0"/>
  <path class="degrees-poly" d="M215.2 142.0 L215.2 150.0"/>
  <path class="degrees-poly" d="M259.7 142.0 L259.7 150.0"/>
  <text class="fig-text" x="185.1" y="163.0" xml:space="preserve">0.70 to 1.28</text>
  <text class="fig-note" x="12.0" y="197.0" xml:space="preserve">n = 3, cubic</text>
  <path class="fig-line" d="M12.0 294.4 L137.4 294.4"/>
  <path class="degrees-curve" d="M12.0 294.4 L14.9 294.4 L17.8 294.4 L20.7 294.4 L23.6 294.4 L26.5 294.4 L29.4 294.4 L32.3 294.3 L35.2 294.3 L38.1 294.2 L41.0 294.1 L43.9 293.9 L46.8 293.7 L49.7 293.4 L52.5 293.1 L55.4 292.7 L58.3 292.2 L61.2 291.6 L64.1 290.9 L67.0 290.0 L69.9 289.0 L72.8 287.8 L75.7 286.5 L78.6 285.0 L81.5 283.2 L84.4 281.2 L87.3 279.0 L90.2 276.5 L93.1 273.7 L96.0 270.5 L98.9 267.1 L101.8 263.2 L104.7 259.0 L107.6 254.4 L110.5 249.3 L113.4 243.8 L116.3 237.7 L119.2 231.1 L122.1 224.0 L125.0 216.3 L127.9 208.0"/>
  <path class="degrees-poly" d="M12.0 310.4 L14.5 308.4 L17.0 306.6 L19.5 304.9 L22.0 303.5 L24.5 302.2 L27.0 301.0 L29.6 299.9 L32.1 299.0 L34.6 298.2 L37.1 297.4 L39.6 296.8 L42.1 296.1 L44.6 295.6 L47.1 295.0 L49.6 294.5 L52.1 294.0 L54.6 293.4 L57.1 292.8 L59.7 292.2 L62.2 291.6 L64.7 290.9 L67.2 290.0 L69.7 289.1 L72.2 288.1 L74.7 287.0 L77.2 285.7 L79.7 284.3 L82.2 282.7 L84.7 281.0 L87.2 279.0 L89.7 276.9 L92.3 274.5 L94.8 271.9 L97.3 269.0 L99.8 265.9 L102.3 262.5 L104.8 258.9 L107.3 254.9 L109.8 250.6 L112.3 246.0 L114.8 241.0 L117.3 235.7 L119.8 230.0 L122.4 223.9 L124.9 217.5 L127.4 210.6 L128.0 208.8"/>
  <circle class="degrees-dot" cx="88.0" cy="278.4" r="3.5"/>
  <path class="degrees-poly" d="M45.3 328.0 L130.7 328.0"/>
  <path class="degrees-poly" d="M45.3 324.0 L45.3 332.0"/>
  <path class="degrees-poly" d="M130.7 324.0 L130.7 332.0"/>
  <text class="fig-text" x="35.1" y="345.0" xml:space="preserve">0.44 to 1.56</text>
  <text class="fig-note" x="162.0" y="197.0" xml:space="preserve">n = 4, exact</text>
  <path class="fig-line" d="M162.0 294.4 L287.4 294.4"/>
  <path class="degrees-curve" d="M162.0 294.4 L164.9 294.4 L167.8 294.4 L170.7 294.4 L173.6 294.4 L176.5 294.4 L179.4 294.4 L182.3 294.3 L185.2 294.3 L188.1 294.2 L191.0 294.1 L193.9 293.9 L196.8 293.7 L199.7 293.4 L202.5 293.1 L205.4 292.7 L208.3 292.2 L211.2 291.6 L214.1 290.9 L217.0 290.0 L219.9 289.0 L222.8 287.8 L225.7 286.5 L228.6 285.0 L231.5 283.2 L234.4 281.2 L237.3 279.0 L240.2 276.5 L243.1 273.7 L246.0 270.5 L248.9 267.1 L251.8 263.2 L254.7 259.0 L257.6 254.4 L260.5 249.3 L263.4 243.8 L266.3 237.7 L269.2 231.1 L272.1 224.0 L275.0 216.3 L277.9 208.0"/>
  <path class="degrees-poly" d="M162.0 294.4 L164.5 294.4 L167.0 294.4 L169.5 294.4 L172.0 294.4 L174.5 294.4 L177.0 294.4 L179.6 294.4 L182.1 294.3 L184.6 294.3 L187.1 294.2 L189.6 294.1 L192.1 294.0 L194.6 293.9 L197.1 293.7 L199.6 293.4 L202.1 293.2 L204.6 292.8 L207.1 292.4 L209.7 291.9 L212.2 291.4 L214.7 290.7 L217.2 290.0 L219.7 289.1 L222.2 288.1 L224.7 287.0 L227.2 285.7 L229.7 284.3 L232.2 282.7 L234.7 281.0 L237.2 279.0 L239.7 276.9 L242.3 274.5 L244.8 271.9 L247.3 269.0 L249.8 265.9 L252.3 262.5 L254.8 258.8 L257.3 254.8 L259.8 250.5 L262.3 245.8 L264.8 240.8 L267.3 235.4 L269.8 229.5 L272.4 223.3 L274.9 216.6 L277.4 209.4 L277.7 208.5" stroke-dasharray="6 4"/>
  <circle class="degrees-dot" cx="238.0" cy="278.4" r="3.5"/>
  <path class="degrees-poly" d="M162.0 328.0 L287.4 328.0"/>
  <text class="fig-text" x="201.6" y="345.0" xml:space="preserve">every x</text>
</svg>
```

```html figure=cancel
<svg viewBox="0 0 300 198" role="img" aria-label="The five terms of the Taylor polynomial opened out, one row each, with their coefficients in columns for the number, x, x squared, x cubed and x to the power 4. The columns add to 0, 0, 0, 0 and 1.">
  <style>.cancel-ring { fill: none; stroke: var(--accent); stroke-width: 2; }</style>
  <text class="fig-note" x="92.2" y="16.0" xml:space="preserve">number</text>
  <text class="fig-note" x="149.7" y="16.0" xml:space="preserve">x</text>
  <text class="fig-note" x="187.4" y="16.0" xml:space="preserve">x<tspan dy="-4">2</tspan></text>
  <text class="fig-note" x="228.4" y="16.0" xml:space="preserve">x<tspan dy="-4">3</tspan></text>
  <text class="fig-note" x="269.4" y="16.0" xml:space="preserve">x<tspan dy="-4">4</tspan></text>
  <path class="fig-line" d="M8.0 24.0 L292.0 24.0"/>
  <text class="fig-note" x="8.0" y="44.0" xml:space="preserve">1</text>
  <text class="fig-note" x="108.7" y="44.0" xml:space="preserve">1</text>
  <text class="fig-note" x="8.0" y="70.0" xml:space="preserve">4(x − 1)</text>
  <text class="fig-note" x="105.4" y="70.0" xml:space="preserve">−4</text>
  <text class="fig-note" x="149.7" y="70.0" xml:space="preserve">4</text>
  <text class="fig-note" x="8.0" y="96.0" xml:space="preserve">6(x − 1)<tspan dy="-4">2</tspan></text>
  <text class="fig-note" x="108.7" y="96.0" xml:space="preserve">6</text>
  <text class="fig-note" x="143.1" y="96.0" xml:space="preserve">−12</text>
  <text class="fig-note" x="190.7" y="96.0" xml:space="preserve">6</text>
  <text class="fig-note" x="8.0" y="122.0" xml:space="preserve">4(x − 1)<tspan dy="-4">3</tspan></text>
  <text class="fig-note" x="105.4" y="122.0" xml:space="preserve">−4</text>
  <text class="fig-note" x="146.4" y="122.0" xml:space="preserve">12</text>
  <text class="fig-note" x="184.1" y="122.0" xml:space="preserve">−12</text>
  <text class="fig-note" x="231.7" y="122.0" xml:space="preserve">4</text>
  <text class="fig-note" x="8.0" y="148.0" xml:space="preserve">(x − 1)<tspan dy="-4">4</tspan></text>
  <text class="fig-note" x="108.7" y="148.0" xml:space="preserve">1</text>
  <text class="fig-note" x="146.4" y="148.0" xml:space="preserve">−4</text>
  <text class="fig-note" x="190.7" y="148.0" xml:space="preserve">6</text>
  <text class="fig-note" x="228.4" y="148.0" xml:space="preserve">−4</text>
  <text class="fig-note" x="272.7" y="148.0" xml:space="preserve">1</text>
  <text class="fig-text" x="8.0" y="182.0" xml:space="preserve">sum</text>
  <text class="fig-text" x="108.7" y="182.0" xml:space="preserve">0</text>
  <text class="fig-text" x="149.7" y="182.0" xml:space="preserve">0</text>
  <text class="fig-text" x="190.7" y="182.0" xml:space="preserve">0</text>
  <text class="fig-text" x="231.7" y="182.0" xml:space="preserve">0</text>
  <text class="fig-text" x="272.7" y="182.0" xml:space="preserve">1</text>
  <path class="fig-line" d="M8.0 158.0 L292.0 158.0"/>
  <rect class="cancel-ring" x="262" y="166" width="28" height="22" rx="3"/>
</svg>
```
