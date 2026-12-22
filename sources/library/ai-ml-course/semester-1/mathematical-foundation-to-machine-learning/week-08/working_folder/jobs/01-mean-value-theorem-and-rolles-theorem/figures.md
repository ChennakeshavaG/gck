## Figures

```html figure=chord
<svg viewBox="0 0 300 212" role="img" aria-label="A rising curve from the point (a, f(a)) to the point (b, f(b)). The chord joins the two points. At c, between a and b, the tangent to the curve is parallel to the chord.">
  <style>.chord-curve { fill: none; stroke: var(--fg); stroke-width: 1.5; } .chord-hot { fill: none; stroke: var(--accent); stroke-width: 1.5; } .chord-dot { fill: var(--fg); } .chord-pt { fill: var(--accent); }</style>
  <path class="fig-line" d="M10.0 186.0 L290.0 186.0"/>
  <path class="fig-line" d="M66.0 156.4 L66.0 186.0" stroke-dasharray="2 3"/>
  <text class="fig-note" x="62.7" y="202.0" xml:space="preserve">a</text>
  <path class="fig-line" d="M128.4 82.3 L128.4 186.0" stroke-dasharray="2 3"/>
  <text class="fig-text" x="125.1" y="202.0" xml:space="preserve">c</text>
  <path class="fig-line" d="M234.0 25.4 L234.0 186.0" stroke-dasharray="2 3"/>
  <text class="fig-note" x="230.7" y="202.0" xml:space="preserve">b</text>
  <path class="chord-curve" d="M55.5 179.8 L59.8 169.3 L64.2 160.1 L68.5 151.7 L72.8 144.2 L77.1 137.3 L81.5 130.9 L85.8 125.0 L90.1 119.5 L94.4 114.3 L98.8 109.5 L103.1 104.9 L107.4 100.5 L111.7 96.4 L116.1 92.5 L120.4 88.8 L124.7 85.2 L129.0 81.8 L133.4 78.5 L137.7 75.3 L142.0 72.3 L146.3 69.4 L150.7 66.5 L155.0 63.8 L159.3 61.2 L163.7 58.6 L168.0 56.1 L172.3 53.7 L176.6 51.4 L181.0 49.1 L185.3 46.9 L189.6 44.7 L193.9 42.6 L198.3 40.6 L202.6 38.6 L206.9 36.6 L211.2 34.7 L215.6 32.9 L219.9 31.1 L224.2 29.3 L228.5 27.5 L232.9 25.8 L237.2 24.2 L241.5 22.5 L245.8 20.9 L250.2 19.4 L254.5 17.8 L258.8 16.3 L263.1 14.8 L267.5 13.4 L271.8 11.9"/>
  <path class="fig-line" d="M66.0 156.4 L234.0 25.4"/>
  <path class="chord-hot" d="M71.7 126.5 L189.3 34.8"/>
  <circle class="chord-dot" cx="66.0" cy="156.4" r="3.5"/>
  <circle class="chord-dot" cx="234.0" cy="25.4" r="3.5"/>
  <circle class="chord-pt" cx="128.4" cy="82.3" r="4"/>
  <text class="fig-note" x="4.0" y="148.4" xml:space="preserve">(a, f(a))</text>
  <text class="fig-note" x="168.0" y="17.4" xml:space="preserve">(b, f(b))</text>
  <text class="fig-note" x="170.6" y="95.1" xml:space="preserve">chord</text>
  <text class="fig-text" x="26.0" y="46.3" xml:space="preserve">tangent at c</text>
</svg>
```

```html figure=rolle
<svg viewBox="0 0 300 150" role="img" aria-label="Three curves, each with a horizontal tangent. First a hump, with equal heights at a and b, level at its highest point. Then a dip, with equal heights at a and b, level at its lowest point. Then x cubed, level at 0, which is neither a highest nor a lowest point.">
  <style>.rolle-curve { fill: none; stroke: var(--fg); stroke-width: 1.5; } .rolle-hot { fill: none; stroke: var(--accent); stroke-width: 1.5; } .rolle-dot { fill: var(--fg); } .rolle-pt { fill: var(--accent); }</style>
  <text class="fig-text" x="28.9" y="16.0" xml:space="preserve">maximum</text>
  <path class="fig-line" d="M11.2 122.0 L92.8 122.0"/>
  <path class="fig-line" d="M18.0 91.0 L18.0 122.0" stroke-dasharray="2 3"/>
  <text class="fig-note" x="14.7" y="138.0" xml:space="preserve">a</text>
  <path class="fig-line" d="M86.0 91.0 L86.0 122.0" stroke-dasharray="2 3"/>
  <text class="fig-note" x="82.7" y="138.0" xml:space="preserve">b</text>
  <path class="fig-line" d="M56.1 42.3 L56.1 122.0" stroke-dasharray="2 3"/>
  <text class="fig-note" x="52.8" y="138.0" xml:space="preserve">c</text>
  <path class="rolle-curve" d="M18.0 91.0 L19.4 88.1 L20.7 85.3 L22.1 82.6 L23.4 79.8 L24.8 77.2 L26.2 74.6 L27.5 72.0 L28.9 69.6 L30.2 67.2 L31.6 64.9 L33.0 62.7 L34.3 60.5 L35.7 58.5 L37.0 56.6 L38.4 54.7 L39.8 53.0 L41.1 51.4 L42.5 49.9 L43.8 48.5 L45.2 47.2 L46.6 46.1 L47.9 45.1 L49.3 44.3 L50.6 43.6 L52.0 43.0 L53.4 42.6 L54.7 42.4 L56.1 42.3 L57.4 42.4 L58.8 42.6 L60.2 43.1 L61.5 43.7 L62.9 44.5 L64.2 45.5 L65.6 46.6 L67.0 48.0 L68.3 49.6 L69.7 51.4 L71.0 53.4 L72.4 55.7 L73.8 58.1 L75.1 60.8 L76.5 63.7 L77.8 66.9 L79.2 70.3 L80.6 73.9 L81.9 77.8 L83.3 81.9 L84.6 86.3 L86.0 91.0"/>
  <circle class="rolle-dot" cx="18.0" cy="91.0" r="3.5"/>
  <circle class="rolle-dot" cx="86.0" cy="91.0" r="3.5"/>
  <path class="rolle-hot" d="M35.7 42.3 L76.5 42.3"/>
  <circle class="rolle-pt" cx="56.1" cy="42.3" r="3.5"/>
  <text class="fig-text" x="126.9" y="16.0" xml:space="preserve">minimum</text>
  <path class="fig-line" d="M109.2 122.0 L190.8 122.0"/>
  <path class="fig-line" d="M116.0 55.0 L116.0 122.0" stroke-dasharray="2 3"/>
  <text class="fig-note" x="112.7" y="138.0" xml:space="preserve">a</text>
  <path class="fig-line" d="M184.0 55.0 L184.0 122.0" stroke-dasharray="2 3"/>
  <text class="fig-note" x="180.7" y="138.0" xml:space="preserve">b</text>
  <path class="fig-line" d="M145.9 103.7 L145.9 122.0" stroke-dasharray="2 3"/>
  <text class="fig-note" x="142.6" y="138.0" xml:space="preserve">c</text>
  <path class="rolle-curve" d="M116.0 55.0 L117.4 59.7 L118.7 64.1 L120.1 68.2 L121.4 72.1 L122.8 75.7 L124.2 79.1 L125.5 82.3 L126.9 85.2 L128.2 87.9 L129.6 90.3 L131.0 92.6 L132.3 94.6 L133.7 96.4 L135.0 98.0 L136.4 99.4 L137.8 100.5 L139.1 101.5 L140.5 102.3 L141.8 102.9 L143.2 103.4 L144.6 103.6 L145.9 103.7 L147.3 103.6 L148.6 103.4 L150.0 103.0 L151.4 102.4 L152.7 101.7 L154.1 100.9 L155.4 99.9 L156.8 98.8 L158.2 97.5 L159.5 96.1 L160.9 94.6 L162.2 93.0 L163.6 91.3 L165.0 89.4 L166.3 87.5 L167.7 85.5 L169.0 83.3 L170.4 81.1 L171.8 78.8 L173.1 76.4 L174.5 74.0 L175.8 71.4 L177.2 68.8 L178.6 66.2 L179.9 63.4 L181.3 60.7 L182.6 57.9 L184.0 55.0"/>
  <circle class="rolle-dot" cx="116.0" cy="55.0" r="3.5"/>
  <circle class="rolle-dot" cx="184.0" cy="55.0" r="3.5"/>
  <path class="rolle-hot" d="M125.5 103.7 L166.3 103.7"/>
  <circle class="rolle-pt" cx="145.9" cy="103.7" r="3.5"/>
  <text class="fig-text" x="224.9" y="16.0" xml:space="preserve">neither</text>
  <path class="fig-line" d="M207.2 122.0 L288.8 122.0"/>
  <path class="fig-line" d="M248.0 73.0 L248.0 122.0" stroke-dasharray="2 3"/>
  <text class="fig-note" x="244.7" y="138.0" xml:space="preserve">0</text>
  <path class="rolle-curve" d="M212.3 118.1 L213.7 112.9 L215.2 108.2 L216.6 103.8 L218.0 99.8 L219.4 96.1 L220.9 92.8 L222.3 89.9 L223.7 87.2 L225.2 84.8 L226.6 82.8 L228.0 80.9 L229.4 79.3 L230.9 78.0 L232.3 76.8 L233.7 75.9 L235.1 75.1 L236.6 74.5 L238.0 74.0 L239.4 73.6 L240.9 73.4 L242.3 73.2 L243.7 73.1 L245.1 73.0 L246.6 73.0 L248.0 73.0 L249.4 73.0 L250.9 73.0 L252.3 72.9 L253.7 72.8 L255.1 72.6 L256.6 72.4 L258.0 72.0 L259.4 71.5 L260.9 70.9 L262.3 70.1 L263.7 69.2 L265.1 68.0 L266.6 66.7 L268.0 65.1 L269.4 63.2 L270.8 61.2 L272.3 58.8 L273.7 56.1 L275.1 53.2 L276.6 49.9 L278.0 46.2 L279.4 42.2 L280.8 37.8 L282.3 33.1 L283.7 27.9"/>
  <path class="rolle-hot" d="M227.6 73.0 L268.4 73.0"/>
  <circle class="rolle-pt" cx="248.0" cy="73.0" r="3.5"/>
</svg>
```

```html figure=fails
<svg viewBox="0 0 300 166" role="img" aria-label="Two graphs with equal heights at both ends and no horizontal tangent between them. Left, a tent from 0 to 2 with a corner at 1: slope 1 on the way up, slope minus 1 on the way down. Right, a line of slope 1 from 0 that reaches towards height 1, with the value at 1 dropping to 0.">
  <style>.fails-curve { fill: none; stroke: var(--fg); stroke-width: 1.5; } .fails-dot { fill: var(--fg); } .fails-pt { fill: var(--accent); } .fails-ring { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-text" x="12.0" y="16.0" xml:space="preserve">a corner</text>
  <text class="fig-text" x="164.0" y="16.0" xml:space="preserve">a jump</text>
  <path class="fig-line" d="M10.0 130.0 L138.0 130.0"/>
  <path class="fails-curve" d="M20.0 130.0 L74.0 56.0 L128.0 130.0"/>
  <circle class="fails-dot" cx="20.0" cy="130.0" r="3.5"/>
  <circle class="fails-dot" cx="128.0" cy="130.0" r="3.5"/>
  <circle class="fails-pt" cx="74.0" cy="56.0" r="4"/>
  <text class="fig-note" x="29.7" y="79.0" xml:space="preserve">1</text>
  <text class="fig-note" x="110.4" y="79.0" xml:space="preserve">−1</text>
  <text class="fig-note" x="16.7" y="148.0" xml:space="preserve">0</text>
  <text class="fig-note" x="70.7" y="148.0" xml:space="preserve">1</text>
  <text class="fig-note" x="124.7" y="148.0" xml:space="preserve">2</text>
  <path class="fig-line" d="M162.0 130.0 L290.0 130.0"/>
  <path class="fails-curve" d="M176.0 130.0 L264.0 56.0"/>
  <path class="fig-line" d="M264.0 60.0 L264.0 130.0" stroke-dasharray="2 3"/>
  <circle class="fails-dot" cx="176.0" cy="130.0" r="3.5"/>
  <circle class="fails-ring" cx="264.0" cy="56.0" r="4"/>
  <circle class="fails-pt" cx="264.0" cy="130.0" r="4"/>
  <text class="fig-note" x="202.7" y="79.0" xml:space="preserve">1</text>
  <text class="fig-note" x="172.7" y="148.0" xml:space="preserve">0</text>
  <text class="fig-note" x="260.7" y="148.0" xml:space="preserve">1</text>
</svg>
```

```html figure=tilt
<svg viewBox="0 0 300 300" role="img" aria-label="Top: the curve x squared from 1 to 3, the chord 4x minus 3 above it, and the tangent at 2, parallel to the chord. Bottom, on the same scales: the curve minus the chord, x squared minus 4x plus 3. It is 0 at 1 and at 3, and has a horizontal tangent at 2, where the gap is 1.">
  <style>.tilt-curve { fill: none; stroke: var(--fg); stroke-width: 1.5; } .tilt-hot { fill: none; stroke: var(--accent); stroke-width: 1.5; } .tilt-dot { fill: var(--fg); } .tilt-pt { fill: var(--accent); }</style>
  <text class="fig-text" x="12.0" y="18.0" xml:space="preserve">1  f and its chord</text>
  <path class="fig-line" d="M10.0 196.0 L290.0 196.0"/>
  <path class="fig-line" d="M140.0 111.0 L140.0 196.0" stroke-dasharray="2 3"/>
  <path class="tilt-curve" d="M25.0 183.7 L29.5 182.4 L34.0 181.0 L38.5 179.5 L43.0 178.0 L47.5 176.4 L52.0 174.7 L56.5 172.9 L61.0 171.1 L65.5 169.2 L70.0 167.3 L74.5 165.2 L79.0 163.2 L83.5 161.0 L88.0 158.8 L92.5 156.5 L97.0 154.1 L101.5 151.7 L106.0 149.2 L110.5 146.6 L115.0 143.9 L119.5 141.2 L124.0 138.4 L128.5 135.6 L133.0 132.7 L137.5 129.7 L142.0 126.6 L146.5 123.5 L151.0 120.3 L155.5 117.1 L160.0 113.7 L164.5 110.3 L169.0 106.9 L173.5 103.3 L178.0 99.7 L182.5 96.0 L187.0 92.3 L191.5 88.5 L196.0 84.6 L200.5 80.6 L205.0 76.6 L209.5 72.5 L214.0 68.4 L218.5 64.1 L223.0 59.8 L227.5 55.5 L232.0 51.1 L236.5 46.5 L241.0 42.0 L245.5 37.3 L250.0 32.6"/>
  <path class="fig-line" d="M40.0 179.0 L240.0 43.0"/>
  <path class="tilt-hot" d="M70.0 175.6 L215.0 77.0"/>
  <circle class="tilt-dot" cx="40.0" cy="179.0" r="3.5"/>
  <circle class="tilt-dot" cx="240.0" cy="43.0" r="3.5"/>
  <circle class="tilt-pt" cx="140.0" cy="128.0" r="4"/>
  <text class="fig-note" x="86.0" y="83.8" xml:space="preserve">chord 4x − 3</text>
  <text class="fig-note" x="248.0" y="57.0" xml:space="preserve">x²</text>
  <text class="fig-note" x="221.0" y="89.0" xml:space="preserve">tangent</text>
  <text class="fig-text" x="12.0" y="226.0" xml:space="preserve">2  f minus the chord</text>
  <path class="fig-line" d="M10.0 248.0 L290.0 248.0"/>
  <path class="tilt-curve" d="M25.0 242.5 L29.6 244.3 L34.2 246.0 L38.8 247.6 L43.4 249.1 L48.0 250.6 L52.6 252.0 L57.2 253.3 L61.8 254.6 L66.4 255.8 L71.0 256.9 L75.6 257.9 L80.2 258.9 L84.8 259.8 L89.4 260.6 L94.0 261.4 L98.6 262.1 L103.2 262.7 L107.8 263.2 L112.4 263.7 L117.0 264.1 L121.6 264.4 L126.2 264.7 L130.8 264.9 L135.4 265.0 L140.0 265.0 L144.6 265.0 L149.2 264.9 L153.8 264.7 L158.4 264.4 L163.0 264.1 L167.6 263.7 L172.2 263.2 L176.8 262.7 L181.4 262.1 L186.0 261.4 L190.6 260.6 L195.2 259.8 L199.8 258.9 L204.4 257.9 L209.0 256.9 L213.6 255.8 L218.2 254.6 L222.8 253.3 L227.4 252.0 L232.0 250.6 L236.6 249.1 L241.2 247.6 L245.8 246.0 L250.4 244.3 L255.0 242.5"/>
  <path class="tilt-hot" d="M90.0 265.0 L190.0 265.0"/>
  <circle class="tilt-dot" cx="40.0" cy="248.0" r="3.5"/>
  <circle class="tilt-dot" cx="240.0" cy="248.0" r="3.5"/>
  <circle class="tilt-pt" cx="140.0" cy="265.0" r="4"/>
  <text class="fig-note" x="36.7" y="288.0" xml:space="preserve">1</text>
  <text class="fig-note" x="136.7" y="288.0" xml:space="preserve">2</text>
  <text class="fig-note" x="236.7" y="288.0" xml:space="preserve">3</text>
</svg>
```

```html figure=zeros
<svg viewBox="0 0 300 214" role="img" aria-label="Four rows over the stretch from a to b. F is 0 at a and b. F prime is 0 at a and at c1. F double prime is 0 at a and at c2. F triple prime is 0 at c. Each new zero lies between the two zeros of the row above.">
  <style> .zeros-dot { fill: var(--fg); } .zeros-pt { fill: var(--accent); }</style>
  <defs><marker id="zeros-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <path class="fig-line" d="M52.0 28.0 L287.0 28.0"/>
  <text class="fig-note" x="12.0" y="32.0" xml:space="preserve">F</text>
  <path class="fig-line" d="M52.0 76.0 L287.0 76.0"/>
  <text class="fig-note" x="12.0" y="80.0" xml:space="preserve">F'</text>
  <path class="fig-line" d="M52.0 124.0 L287.0 124.0"/>
  <text class="fig-note" x="12.0" y="128.0" xml:space="preserve">F''</text>
  <path class="fig-line" d="M52.0 172.0 L287.0 172.0"/>
  <text class="fig-note" x="12.0" y="176.0" xml:space="preserve">F'''</text>
  <path class="fig-line" d="M67.7 29.7 L214.0 74.3" marker-end="url(#zeros-tip)"/>
  <path class="fig-line" d="M266.6 32.1 L224.1 71.9" marker-end="url(#zeros-tip)"/>
  <path class="fig-line" d="M67.5 78.5 L162.8 121.5" marker-end="url(#zeros-tip)"/>
  <path class="fig-line" d="M215.4 80.1 L172.7 119.9" marker-end="url(#zeros-tip)"/>
  <path class="fig-line" d="M66.5 128.0 L111.8 168.0" marker-end="url(#zeros-tip)"/>
  <path class="fig-line" d="M163.9 128.1 L120.7 167.9" marker-end="url(#zeros-tip)"/>
  <circle class="zeros-dot" cx="62.0" cy="28.0" r="4"/>
  <circle class="zeros-dot" cx="271.0" cy="28.0" r="4"/>
  <circle class="zeros-dot" cx="62.0" cy="76.0" r="4"/>
  <circle class="zeros-pt" cx="219.7" cy="76.0" r="4"/>
  <circle class="zeros-dot" cx="62.0" cy="124.0" r="4"/>
  <circle class="zeros-pt" cx="168.3" cy="124.0" r="4"/>
  <circle class="zeros-pt" cx="116.3" cy="172.0" r="4"/>
  <text class="fig-note" x="58.7" y="16.0" xml:space="preserve">a</text>
  <text class="fig-note" x="267.7" y="16.0" xml:space="preserve">b</text>
  <text class="fig-note" x="227.7" y="94.0" xml:space="preserve">c<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="176.3" y="142.0" xml:space="preserve">c<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="113.0" y="194.0" xml:space="preserve">c</text>
</svg>
```

```html figure=gap
<svg viewBox="0 0 300 330" role="img" aria-label="Top: the curve e to the x from minus 1 to 2 with its Taylor polynomials of order 1, 2 and 3 about 0, all meeting at 0. Bottom: the values at x = 0.5 on a number line. Order 1 gives 1.5, short by 0.1487. Order 2 gives 1.625, short by 0.0237. Order 3 gives 1.6458, short by 0.0029. The true value is 1.6487.">
  <style>.gap-curve { fill: none; stroke: var(--fg); stroke-width: 1.5; } .gap-hot { fill: none; stroke: var(--accent); stroke-width: 1.5; } .gap-dot { fill: var(--fg); }</style>
  <text class="fig-text" x="12.0" y="18.0" xml:space="preserve">1  the curves</text>
  <path class="fig-line" d="M8.0 178.0 L292.0 178.0"/>
  <path class="fig-line" d="M125.0 145.0 L125.0 178.0" stroke-dasharray="2 3"/>
  <path class="fig-line" d="M8.0 178.0 L12.7 176.8 L17.4 175.6 L22.0 174.4 L26.7 173.2 L31.4 172.0 L36.1 170.8 L40.8 169.6 L45.4 168.4 L50.1 167.2 L54.8 166.0 L59.5 164.8 L64.2 163.6 L68.8 162.4 L73.5 161.2 L78.2 160.0 L82.9 158.8 L87.6 157.6 L92.2 156.4 L96.9 155.2 L101.6 154.0 L106.3 152.8 L111.0 151.6 L115.6 150.4 L120.3 149.2 L125.0 148.0 L129.7 146.8 L134.4 145.6 L139.0 144.4 L143.7 143.2 L148.4 142.0 L153.1 140.8 L157.8 139.6 L162.4 138.4 L167.1 137.2 L171.8 136.0 L176.5 134.8 L181.2 133.6 L185.8 132.4 L190.5 131.2 L195.2 130.0 L199.9 128.8 L204.6 127.6 L209.2 126.4 L213.9 125.2 L218.6 124.0 L223.3 122.8 L228.0 121.6 L232.6 120.4 L237.3 119.2 L242.0 118.0"/>
  <path class="fig-line" d="M8.0 168.0 L12.7 168.0 L17.4 167.9 L22.0 167.7 L26.7 167.4 L31.4 167.1 L36.1 166.7 L40.8 166.2 L45.4 165.7 L50.1 165.1 L54.8 164.4 L59.5 163.6 L64.2 162.8 L68.8 161.9 L73.5 160.9 L78.2 159.9 L82.9 158.8 L87.6 157.6 L92.2 156.3 L96.9 155.0 L101.6 153.6 L106.3 152.1 L111.0 150.6 L115.6 149.0 L120.3 147.3 L125.0 145.5 L129.7 143.7 L134.4 141.8 L139.0 139.8 L143.7 137.7 L148.4 135.6 L153.1 133.4 L157.8 131.1 L162.4 128.8 L167.1 126.4 L171.8 123.9 L176.5 121.3 L181.2 118.7 L185.8 116.0 L190.5 113.2 L195.2 110.4 L199.9 107.5 L204.6 104.5 L209.2 101.4 L213.9 98.3 L218.6 95.1 L223.3 91.8 L228.0 88.5 L232.6 85.1 L237.3 81.6 L242.0 78.0"/>
  <path class="fig-line" d="M8.0 171.3 L12.7 170.7 L17.4 170.1 L22.0 169.5 L26.7 168.9 L31.4 168.2 L36.1 167.6 L40.8 166.9 L45.4 166.2 L50.1 165.4 L54.8 164.6 L59.5 163.8 L64.2 162.9 L68.8 162.0 L73.5 161.0 L78.2 159.9 L82.9 158.8 L87.6 157.6 L92.2 156.3 L96.9 155.0 L101.6 153.6 L106.3 152.1 L111.0 150.5 L115.6 148.8 L120.3 147.0 L125.0 145.1 L129.7 143.1 L134.4 141.0 L139.0 138.7 L143.7 136.4 L148.4 133.9 L153.1 131.3 L157.8 128.5 L162.4 125.7 L167.1 122.6 L171.8 119.5 L176.5 116.1 L181.2 112.7 L185.8 109.0 L190.5 105.2 L195.2 101.3 L199.9 97.1 L204.6 92.8 L209.2 88.3 L213.9 83.6 L218.6 78.7 L223.3 73.7 L228.0 68.4 L232.6 62.9 L237.3 57.2 L242.0 51.3"/>
  <path class="gap-curve" d="M8.0 170.6 L12.7 170.2 L17.4 169.7 L22.0 169.2 L26.7 168.6 L31.4 168.1 L36.1 167.5 L40.8 166.8 L45.4 166.1 L50.1 165.4 L54.8 164.6 L59.5 163.8 L64.2 162.9 L68.8 161.9 L73.5 161.0 L78.2 159.9 L82.9 158.8 L87.6 157.6 L92.2 156.3 L96.9 155.0 L101.6 153.6 L106.3 152.1 L111.0 150.5 L115.6 148.8 L120.3 146.9 L125.0 145.0 L129.7 143.0 L134.4 140.8 L139.0 138.5 L143.7 136.1 L148.4 133.5 L153.1 130.7 L157.8 127.8 L162.4 124.7 L167.1 121.4 L171.8 117.9 L176.5 114.2 L181.2 110.3 L185.8 106.1 L190.5 101.6 L195.2 96.9 L199.9 91.9 L204.6 86.6 L209.2 80.9 L213.9 74.9 L218.6 68.5 L223.3 61.8 L228.0 54.6 L232.6 46.9 L237.3 38.8 L242.0 30.2"/>
  <circle class="gap-dot" cx="86.0" cy="158.0" r="3.5"/>
  <text class="fig-note" x="248.0" y="32.2" xml:space="preserve">e<tspan dy="-4">x</tspan></text>
  <text class="fig-note" x="248.0" y="122.0" xml:space="preserve">T<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="248.0" y="82.0" xml:space="preserve">T<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="248.0" y="55.3" xml:space="preserve">T<tspan dy="3">3</tspan></text>
  <text class="fig-note" x="82.7" y="194.0" xml:space="preserve">0</text>
  <text class="fig-note" x="115.1" y="194.0" xml:space="preserve">0.5</text>
  <text class="fig-text" x="12.0" y="220.0" xml:space="preserve">2  the values at 0.5</text>
  <path class="gap-curve" d="M255.4 244.0 L255.4 312.0"/>
  <text class="fig-note" x="239.6" y="240.0" xml:space="preserve">1.6487</text>
  <text class="fig-note" x="12.0" y="262.0" xml:space="preserve">T<tspan dy="3">1</tspan></text>
  <path class="fig-line" d="M44.2 258.0 L255.4 258.0"/>
  <path class="fig-line" d="M44.2 254.0 L44.2 262.0"/>
  <text class="fig-note" x="130.0" y="253.0" xml:space="preserve">0.1487</text>
  <text class="fig-note" x="12.0" y="284.0" xml:space="preserve">T<tspan dy="3">2</tspan></text>
  <path class="gap-hot" d="M221.7 280.0 L255.4 280.0"/>
  <path class="gap-hot" d="M221.7 276.0 L221.7 284.0"/>
  <text class="fig-text" x="169.7" y="284.0" xml:space="preserve">0.0237</text>
  <text class="fig-note" x="12.0" y="306.0" xml:space="preserve">T<tspan dy="3">3</tspan></text>
  <path class="fig-line" d="M251.3 302.0 L255.4 302.0"/>
  <path class="fig-line" d="M251.3 298.0 L251.3 306.0"/>
  <text class="fig-note" x="199.3" y="306.0" xml:space="preserve">0.0029</text>
</svg>
```
