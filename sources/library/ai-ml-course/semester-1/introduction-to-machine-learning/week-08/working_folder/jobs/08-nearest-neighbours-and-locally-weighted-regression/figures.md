## Figures

```html figure=rings
<svg viewBox="0 0 300 348" role="img" aria-label="Eight labelled points round the new point (1, 1), with rings at distances 1, 1.41 and 2. The 3 nearest are all Positive. The 5 nearest are 3 Positive and 2 Negative. The 7 nearest are 3 Positive and 4 Negative, so the answer turns to Negative.">
  <style>.rings-ring { fill: none; stroke: var(--muted); stroke-dasharray: 3 3; } .rings-pos { fill: var(--accent); stroke: var(--accent); } .rings-neg { fill: var(--bg); stroke: var(--fg); } .rings-new { fill: var(--bg); stroke: var(--fg); stroke-width: 2; }</style>
  <circle class="rings-ring" cx="146" cy="138" r="62"/>
  <circle class="rings-ring" cx="146" cy="138" r="87.7"/>
  <circle class="rings-ring" cx="146" cy="138" r="124"/>
  <text class="fig-note" x="213" y="142" text-anchor="start">1</text>
  <text class="fig-note" x="238.7" y="142" text-anchor="start">1.41</text>
  <text class="fig-note" x="275" y="142" text-anchor="start">2</text>
  <rect class="rings-neg" x="17" y="133" width="10" height="10"/>
  <text class="fig-note" x="32" y="142" text-anchor="start">X1</text>
  <path class="rings-pos" d="M84 132 l6 10.5 h-12 z"/>
  <text class="fig-note" x="94" y="142" text-anchor="start">X2</text>
  <rect class="rings-neg" x="79" y="71" width="10" height="10"/>
  <text class="fig-note" x="75" y="69" text-anchor="end">X3</text>
  <rect class="rings-neg" x="141" y="257" width="10" height="10"/>
  <text class="fig-note" x="155" y="256" text-anchor="start">X4</text>
  <path class="rings-pos" d="M146 194 l6 10.5 h-12 z"/>
  <text class="fig-note" x="155" y="194" text-anchor="start">X5</text>
  <path class="rings-pos" d="M146 70 l6 10.5 h-12 z"/>
  <text class="fig-note" x="155" y="92" text-anchor="start">X6</text>
  <rect class="rings-neg" x="203" y="71" width="10" height="10"/>
  <text class="fig-note" x="217" y="69" text-anchor="start">X7</text>
  <path class="rings-pos" d="M208 8 l6 10.5 h-12 z"/>
  <text class="fig-note" x="218" y="18" text-anchor="start">X8</text>
  <circle class="rings-new" cx="146" cy="138" r="5"/>
  <text class="fig-text" x="146" y="158" text-anchor="middle">new</text>
  <text class="fig-note" x="12" y="294" text-anchor="start">k = 3</text>
  <path class="rings-pos" d="M72 284 l6 10.5 h-12 z"/>
  <path class="rings-pos" d="M90 284 l6 10.5 h-12 z"/>
  <path class="rings-pos" d="M108 284 l6 10.5 h-12 z"/>
  <text class="fig-text" x="288" y="294" text-anchor="end">Positive</text>
  <text class="fig-note" x="12" y="316" text-anchor="start">k = 5</text>
  <path class="rings-pos" d="M72 306 l6 10.5 h-12 z"/>
  <path class="rings-pos" d="M90 306 l6 10.5 h-12 z"/>
  <path class="rings-pos" d="M108 306 l6 10.5 h-12 z"/>
  <rect class="rings-neg" x="121" y="307" width="10" height="10"/>
  <rect class="rings-neg" x="139" y="307" width="10" height="10"/>
  <text class="fig-text" x="288" y="316" text-anchor="end">Positive</text>
  <text class="fig-note" x="12" y="338" text-anchor="start">k = 7</text>
  <path class="rings-pos" d="M72 328 l6 10.5 h-12 z"/>
  <path class="rings-pos" d="M90 328 l6 10.5 h-12 z"/>
  <path class="rings-pos" d="M108 328 l6 10.5 h-12 z"/>
  <rect class="rings-neg" x="121" y="329" width="10" height="10"/>
  <rect class="rings-neg" x="139" y="329" width="10" height="10"/>
  <rect class="rings-neg" x="157" y="329" width="10" height="10"/>
  <rect class="rings-neg" x="175" y="329" width="10" height="10"/>
  <text class="fig-text" x="288" y="338" text-anchor="end">Negative</text>
</svg>
```

```html figure=votes
<svg viewBox="0 0 300 158" role="img" aria-label="The seven votes at k = 7. Counted equally: Positive 3, Negative 4. Weighted by one over the distance squared: Positive 3, Negative 1.5, made of 0.5, 0.5, 0.25 and 0.25.">
  <style>.votes-pos { fill: var(--accent); } .votes-neg { fill: var(--muted); } .votes-gap { stroke: var(--surface); stroke-width: 2; }</style>
  <text class="fig-note" x="8" y="18" text-anchor="start">each counts 1</text>
  <text class="fig-note" x="76" y="42" text-anchor="end">Positive</text>
  <rect class="votes-pos" x="84" y="30" width="46" height="16" data-value="1" data-dim="w"/>
  <line class="votes-gap" x1="130" y1="30" x2="130" y2="46"/>
  <rect class="votes-pos" x="130" y="30" width="46" height="16" data-value="1" data-dim="w"/>
  <line class="votes-gap" x1="176" y1="30" x2="176" y2="46"/>
  <rect class="votes-pos" x="176" y="30" width="46" height="16" data-value="1" data-dim="w"/>
  <line class="votes-gap" x1="222" y1="30" x2="222" y2="46"/>
  <text class="fig-note" x="229" y="42" text-anchor="start">3</text>
  <text class="fig-note" x="76" y="66" text-anchor="end">Negative</text>
  <rect class="votes-neg" x="84" y="54" width="46" height="16" data-value="1" data-dim="w"/>
  <line class="votes-gap" x1="130" y1="54" x2="130" y2="70"/>
  <rect class="votes-neg" x="130" y="54" width="46" height="16" data-value="1" data-dim="w"/>
  <line class="votes-gap" x1="176" y1="54" x2="176" y2="70"/>
  <rect class="votes-neg" x="176" y="54" width="46" height="16" data-value="1" data-dim="w"/>
  <line class="votes-gap" x1="222" y1="54" x2="222" y2="70"/>
  <rect class="votes-neg" x="222" y="54" width="46" height="16" data-value="1" data-dim="w"/>
  <line class="votes-gap" x1="268" y1="54" x2="268" y2="70"/>
  <text class="fig-text" x="275" y="66" text-anchor="start">4</text>
  <text class="fig-note" x="8" y="98" text-anchor="start">each counts 1 / distance squared</text>
  <text class="fig-note" x="76" y="122" text-anchor="end">Positive</text>
  <rect class="votes-pos" x="84" y="110" width="46" height="16" data-value="1" data-dim="w"/>
  <line class="votes-gap" x1="130" y1="110" x2="130" y2="126"/>
  <rect class="votes-pos" x="130" y="110" width="46" height="16" data-value="1" data-dim="w"/>
  <line class="votes-gap" x1="176" y1="110" x2="176" y2="126"/>
  <rect class="votes-pos" x="176" y="110" width="46" height="16" data-value="1" data-dim="w"/>
  <line class="votes-gap" x1="222" y1="110" x2="222" y2="126"/>
  <text class="fig-text" x="229" y="122" text-anchor="start">3</text>
  <text class="fig-note" x="76" y="146" text-anchor="end">Negative</text>
  <rect class="votes-neg" x="84" y="134" width="23" height="16" data-value="0.5" data-dim="w"/>
  <line class="votes-gap" x1="107" y1="134" x2="107" y2="150"/>
  <rect class="votes-neg" x="107" y="134" width="23" height="16" data-value="0.5" data-dim="w"/>
  <line class="votes-gap" x1="130" y1="134" x2="130" y2="150"/>
  <rect class="votes-neg" x="130" y="134" width="11.5" height="16" data-value="0.25" data-dim="w"/>
  <line class="votes-gap" x1="141.5" y1="134" x2="141.5" y2="150"/>
  <rect class="votes-neg" x="141.5" y="134" width="11.5" height="16" data-value="0.25" data-dim="w"/>
  <line class="votes-gap" x1="153" y1="134" x2="153" y2="150"/>
  <text class="fig-note" x="160" y="146" text-anchor="start">1.5</text>
</svg>
```

```html figure=local
<svg viewBox="0 0 300 274" role="img" aria-label="Six houses, size against price, and below them the weight of each house for a query of 2000 square feet: 0.04, 0.61, 0.88, 0.61, 0.04 and 0.00. The line fitted with those weights gives 427 at 2000.">
  <style>.local-line { fill: none; stroke: var(--accent); stroke-width: 2; } .local-dot { fill: var(--muted); } .local-new { fill: var(--bg); stroke: var(--fg); stroke-width: 2; } .local-bar { fill: var(--accent); }</style>
  <line class="fig-line" x1="40" y1="176" x2="290" y2="176"/>
  <line class="fig-line" x1="40" y1="16" x2="40" y2="176"/>
  <line class="fig-line" x1="36" y1="152.6" x2="40" y2="152.6"/>
  <text class="fig-note" x="33" y="156.6" text-anchor="end">300</text>
  <line class="fig-line" x1="36" y1="113.6" x2="40" y2="113.6"/>
  <text class="fig-note" x="33" y="117.6" text-anchor="end">400</text>
  <line class="fig-line" x1="36" y1="74.6" x2="40" y2="74.6"/>
  <text class="fig-note" x="33" y="78.6" text-anchor="end">500</text>
  <line class="fig-line" x1="36" y1="35.6" x2="40" y2="35.6"/>
  <text class="fig-note" x="33" y="39.6" text-anchor="end">600</text>
  <path class="local-line" d="M51.8 168 L210.6 32.9"/>
  <circle class="local-dot" cx="54.7" cy="152.6" r="3.5"/>
  <circle class="local-dot" cx="98.8" cy="133.1" r="3.5"/>
  <circle class="local-dot" cx="113.5" cy="113.6" r="3.5"/>
  <circle class="local-dot" cx="157.6" cy="74.6" r="3.5"/>
  <circle class="local-dot" cx="201.8" cy="66.8" r="3.5"/>
  <circle class="local-dot" cx="275.3" cy="35.6" r="3.5"/>
  <line class="fig-line" x1="128.2" y1="108" x2="128.2" y2="250" stroke-dasharray="3 3"/>
  <circle class="local-new" cx="128.2" cy="103" r="5"/>
  <text class="fig-text" x="120.2" y="93" text-anchor="end">427</text>
  <text class="fig-text" x="181.2" y="36.4" text-anchor="end">local line</text>
  <path class="fig-line" d="M40 249.4 L43.7 249.1 L47.4 248.7 L51 248.2 L54.7 247.5 L58.4 246.7 L62.1 245.5 L65.7 244.1 L69.4 242.4 L73.1 240.3 L76.8 237.9 L80.4 235 L84.1 231.8 L87.8 228.2 L91.5 224.4 L95.1 220.3 L98.8 216 L102.5 211.8 L106.2 207.7 L109.9 203.9 L113.5 200.6 L117.2 197.8 L120.9 195.7 L124.6 194.4 L128.2 194 L131.9 194.4 L135.6 195.7 L139.3 197.8 L142.9 200.6 L146.6 203.9 L150.3 207.7 L154 211.8 L157.6 216 L161.3 220.3 L165 224.4 L168.7 228.2 L172.4 231.8 L176 235 L179.7 237.9 L183.4 240.3 L187.1 242.4 L190.7 244.1 L194.4 245.5 L198.1 246.7 L201.8 247.5 L205.4 248.2 L209.1 248.7 L212.8 249.1 L216.5 249.4 L220.1 249.6 L223.8 249.7 L227.5 249.8 L231.2 249.9 L234.9 249.9 L238.5 250 L242.2 250 L245.9 250 L249.6 250 L253.2 250 L256.9 250 L260.6 250 L264.3 250 L267.9 250 L271.6 250 L275.3 250 L279 250 L282.6 250 L286.3 250 L290 250"/>
  <line class="fig-line" x1="40" y1="250" x2="290" y2="250"/>
  <rect class="local-bar" x="51.7" y="247.540" width="6" height="2.460" data-value="0.0439" data-dim="h"/>
  <rect class="local-bar" x="95.8" y="216.034" width="6" height="33.966" data-value="0.6065" data-dim="h"/>
  <rect class="local-bar" x="110.5" y="200.580" width="6" height="49.420" data-value="0.8825" data-dim="h"/>
  <rect class="local-bar" x="154.6" y="216.034" width="6" height="33.966" data-value="0.6065" data-dim="h"/>
  <rect class="local-bar" x="198.8" y="247.540" width="6" height="2.460" data-value="0.0439" data-dim="h"/>
  <text class="fig-note" x="290" y="204" text-anchor="end">weight of a house</text>
  <text class="fig-note" x="49.7" y="241" text-anchor="middle">0.04</text>
  <text class="fig-note" x="90.8" y="211" text-anchor="end">0.61</text>
  <text class="fig-note" x="165.6" y="219" text-anchor="start">0.61</text>
  <text class="fig-note" x="110.5" y="192.6" text-anchor="end">0.88</text>
  <text class="fig-note" x="201.8" y="241" text-anchor="middle">0.04</text>
  <text class="fig-note" x="275.3" y="244" text-anchor="middle">0.00</text>
  <text class="fig-note" x="54.7" y="266" text-anchor="middle">1500</text>
  <text class="fig-text" x="128.2" y="266" text-anchor="middle">2000</text>
  <text class="fig-note" x="201.8" y="266" text-anchor="middle">2500</text>
  <text class="fig-note" x="275.3" y="266" text-anchor="middle">3000</text>
</svg>
```

```html figure=curve
<svg viewBox="0 0 300 200" role="img" aria-label="The six houses with two predictions at every size. One line for all rows is straight. The local fits, joined up, make a curve: steep between 1800 and 2200 square feet, flatter after that.">
  <style>.curve-local { fill: none; stroke: var(--accent); stroke-width: 2; } .curve-dot { fill: var(--muted); }</style>
  <line class="fig-line" x1="40" y1="176" x2="290" y2="176"/>
  <line class="fig-line" x1="40" y1="16" x2="40" y2="176"/>
  <line class="fig-line" x1="36" y1="152.6" x2="40" y2="152.6"/>
  <text class="fig-note" x="33" y="156.6" text-anchor="end">300</text>
  <line class="fig-line" x1="36" y1="113.6" x2="40" y2="113.6"/>
  <text class="fig-note" x="33" y="117.6" text-anchor="end">400</text>
  <line class="fig-line" x1="36" y1="74.6" x2="40" y2="74.6"/>
  <text class="fig-note" x="33" y="78.6" text-anchor="end">500</text>
  <line class="fig-line" x1="36" y1="35.6" x2="40" y2="35.6"/>
  <text class="fig-note" x="33" y="39.6" text-anchor="end">600</text>
  <path class="fig-line" d="M44.4 153.9 L285.6 22.2" stroke-dasharray="5 4"/>
  <path class="curve-local" d="M47.4 156.8 L50.3 155.3 L53.2 153.8 L56.2 152.2 L59.1 150.7 L62.1 149.1 L65 147.5 L67.9 145.9 L70.9 144.3 L73.8 142.7 L76.8 141 L79.7 139.3 L82.6 137.6 L85.6 135.9 L88.5 134 L91.5 132.2 L94.4 130.2 L97.4 128.2 L100.3 126.1 L103.2 123.9 L106.2 121.6 L109.1 119.2 L112.1 116.8 L115 114.3 L117.9 111.8 L120.9 109.2 L123.8 106.7 L126.8 104.2 L129.7 101.8 L132.6 99.3 L135.6 97 L138.5 94.7 L141.5 92.5 L144.4 90.4 L147.4 88.4 L150.3 86.4 L153.2 84.6 L156.2 82.8 L159.1 81.1 L162.1 79.5 L165 78.1 L167.9 76.7 L170.9 75.4 L173.8 74.2 L176.8 73.1 L179.7 72 L182.6 71.1 L185.6 70.2 L188.5 69.3 L191.5 68.5 L194.4 67.7 L197.4 66.8 L200.3 65.9 L203.2 65 L206.2 64 L209.1 63 L212.1 61.8 L215 60.7 L217.9 59.5 L220.9 58.3 L223.8 57 L226.8 55.8 L229.7 54.6 L232.6 53.4 L235.6 52.2 L238.5 51 L241.5 49.8 L244.4 48.5 L247.4 47.3 L250.3 46.1 L253.2 44.9 L256.2 43.6 L259.1 42.4 L262.1 41.2 L265 39.9 L267.9 38.7 L270.9 37.5 L273.8 36.2 L276.8 35 L279.7 33.7 L282.6 32.5"/>
  <circle class="curve-dot" cx="54.7" cy="152.6" r="3.5"/>
  <circle class="curve-dot" cx="98.8" cy="133.1" r="3.5"/>
  <circle class="curve-dot" cx="113.5" cy="113.6" r="3.5"/>
  <circle class="curve-dot" cx="157.6" cy="74.6" r="3.5"/>
  <circle class="curve-dot" cx="201.8" cy="66.8" r="3.5"/>
  <circle class="curve-dot" cx="275.3" cy="35.6" r="3.5"/>
  <text class="fig-text" x="135.6" y="62.9" text-anchor="end">local fits</text>
  <text class="fig-note" x="204.7" y="98" text-anchor="start">one line</text>
  <line class="fig-line" x1="137.6" y1="63.9" x2="151.6" y2="80.7"/>
  <line class="fig-line" x1="219.4" y1="86" x2="219.4" y2="60.3"/>
  <text class="fig-note" x="54.7" y="192" text-anchor="middle">1500</text>
  <text class="fig-note" x="128.2" y="192" text-anchor="middle">2000</text>
  <text class="fig-note" x="201.8" y="192" text-anchor="middle">2500</text>
  <text class="fig-note" x="275.3" y="192" text-anchor="middle">3000</text>
</svg>
```

```html figure=bumps
<svg viewBox="0 0 300 242" role="img" aria-label="Below, three Gaussian bumps with centres 2, 5 and 8 and heights 2, 3 and 1. Above, their sum plus 1, a smooth curve that is 4.41 at 5.">
  <style>.bumps-sum { fill: none; stroke: var(--accent); stroke-width: 2; } .bumps-new { fill: var(--bg); stroke: var(--fg); stroke-width: 2; }</style>
  <line class="fig-line" x1="26" y1="112" x2="286" y2="112"/>
  <path class="bumps-sum" d="M26 73.5 L28.6 71.9 L31.2 70.2 L33.8 68.4 L36.4 66.6 L39 64.8 L41.6 63 L44.2 61.1 L46.8 59.3 L49.4 57.4 L52 55.6 L54.6 53.8 L57.2 52 L59.8 50.3 L62.4 48.7 L65 47.1 L67.6 45.6 L70.2 44.2 L72.8 42.9 L75.4 41.6 L78 40.5 L80.6 39.4 L83.2 38.3 L85.8 37.3 L88.4 36.4 L91 35.5 L93.6 34.7 L96.2 33.8 L98.8 33 L101.4 32.2 L104 31.4 L106.6 30.6 L109.2 29.7 L111.8 28.8 L114.4 28 L117 27.1 L119.6 26.2 L122.2 25.3 L124.8 24.4 L127.4 23.5 L130 22.7 L132.6 21.9 L135.2 21.2 L137.8 20.5 L140.4 20 L143 19.6 L145.6 19.2 L148.2 19.1 L150.8 19 L153.4 19.2 L156 19.5 L158.6 19.9 L161.2 20.6 L163.8 21.4 L166.4 22.3 L169 23.4 L171.6 24.6 L174.2 26 L176.8 27.5 L179.4 29.1 L182 30.7 L184.6 32.4 L187.2 34.2 L189.8 36 L192.4 37.8 L195 39.6 L197.6 41.4 L200.2 43.1 L202.8 44.8 L205.4 46.5 L208 48.1 L210.6 49.7 L213.2 51.2 L215.8 52.6 L218.4 54 L221 55.4 L223.6 56.7 L226.2 57.9 L228.8 59.1 L231.4 60.3 L234 61.5 L236.6 62.6 L239.2 63.7 L241.8 64.8 L244.4 65.9 L247 67 L249.6 68.1 L252.2 69.2 L254.8 70.2 L257.4 71.3 L260 72.4 L262.6 73.4 L265.2 74.5 L267.8 75.5 L270.4 76.6 L273 77.6 L275.6 78.5 L278.2 79.5 L280.8 80.4 L283.4 81.3 L286 82.1"/>
  <text class="fig-text" x="286" y="18" text-anchor="end">1 + all three</text>
  <line class="fig-line" x1="26" y1="220" x2="286" y2="220"/>
  <path class="fig-line" d="M26 202.7 L28.6 201.2 L31.2 199.6 L33.8 197.9 L36.4 196.2 L39 194.5 L41.6 192.8 L44.2 191.1 L46.8 189.5 L49.4 187.9 L52 186.4 L54.6 184.9 L57.2 183.6 L59.8 182.3 L62.4 181.2 L65 180.3 L67.6 179.5 L70.2 178.8 L72.8 178.4 L75.4 178.1 L78 178 L80.6 178.1 L83.2 178.4 L85.8 178.8 L88.4 179.5 L91 180.3 L93.6 181.2 L96.2 182.3 L98.8 183.6 L101.4 184.9 L104 186.4 L106.6 187.9 L109.2 189.5 L111.8 191.1 L114.4 192.8 L117 194.5 L119.6 196.2 L122.2 197.9 L124.8 199.6 L127.4 201.2 L130 202.7 L132.6 204.2 L135.2 205.7 L137.8 207 L140.4 208.3 L143 209.5 L145.6 210.6 L148.2 211.7 L150.8 212.6 L153.4 213.5 L156 214.3 L158.6 215 L161.2 215.7 L163.8 216.3 L166.4 216.8 L169 217.2 L171.6 217.6 L174.2 218 L176.8 218.3 L179.4 218.6 L182 218.8 L184.6 219 L187.2 219.2 L189.8 219.3 L192.4 219.4 L195 219.5 L197.6 219.6 L200.2 219.7 L202.8 219.7 L205.4 219.8 L208 219.8 L210.6 219.9 L213.2 219.9 L215.8 219.9 L218.4 219.9 L221 219.9 L223.6 220 L226.2 220 L228.8 220 L231.4 220 L234 220 L236.6 220 L239.2 220 L241.8 220 L244.4 220 L247 220 L249.6 220 L252.2 220 L254.8 220 L257.4 220 L260 220 L262.6 220 L265.2 220 L267.8 220 L270.4 220 L273 220 L275.6 220 L278.2 220 L280.8 220 L283.4 220 L286 220"/>
  <text class="fig-note" x="78" y="172" text-anchor="middle">height 2</text>
  <text class="fig-note" x="78" y="235" text-anchor="middle">2</text>
  <path class="fig-line" d="M26 219.8 L28.6 219.7 L31.2 219.6 L33.8 219.5 L36.4 219.4 L39 219.3 L41.6 219.1 L44.2 219 L46.8 218.8 L49.4 218.5 L52 218.2 L54.6 217.9 L57.2 217.5 L59.8 217 L62.4 216.5 L65 215.9 L67.6 215.2 L70.2 214.4 L72.8 213.5 L75.4 212.6 L78 211.5 L80.6 210.3 L83.2 209 L85.8 207.5 L88.4 206 L91 204.3 L93.6 202.5 L96.2 200.6 L98.8 198.5 L101.4 196.4 L104 194.1 L106.6 191.8 L109.2 189.3 L111.8 186.9 L114.4 184.3 L117 181.8 L119.6 179.2 L122.2 176.7 L124.8 174.3 L127.4 171.9 L130 169.6 L132.6 167.4 L135.2 165.4 L137.8 163.5 L140.4 161.8 L143 160.4 L145.6 159.2 L148.2 158.2 L150.8 157.6 L153.4 157.1 L156 157 L158.6 157.1 L161.2 157.6 L163.8 158.2 L166.4 159.2 L169 160.4 L171.6 161.8 L174.2 163.5 L176.8 165.4 L179.4 167.4 L182 169.6 L184.6 171.9 L187.2 174.3 L189.8 176.7 L192.4 179.2 L195 181.8 L197.6 184.3 L200.2 186.9 L202.8 189.3 L205.4 191.8 L208 194.1 L210.6 196.4 L213.2 198.5 L215.8 200.6 L218.4 202.5 L221 204.3 L223.6 206 L226.2 207.5 L228.8 209 L231.4 210.3 L234 211.5 L236.6 212.6 L239.2 213.5 L241.8 214.4 L244.4 215.2 L247 215.9 L249.6 216.5 L252.2 217 L254.8 217.5 L257.4 217.9 L260 218.2 L262.6 218.5 L265.2 218.8 L267.8 219 L270.4 219.1 L273 219.3 L275.6 219.4 L278.2 219.5 L280.8 219.6 L283.4 219.7 L286 219.8"/>
  <text class="fig-note" x="156" y="151" text-anchor="middle">height 3</text>
  <text class="fig-note" x="156" y="235" text-anchor="middle">5</text>
  <path class="fig-line" d="M26 220 L28.6 220 L31.2 220 L33.8 220 L36.4 220 L39 220 L41.6 220 L44.2 220 L46.8 220 L49.4 220 L52 220 L54.6 220 L57.2 220 L59.8 220 L62.4 220 L65 220 L67.6 220 L70.2 220 L72.8 220 L75.4 220 L78 220 L80.6 220 L83.2 220 L85.8 220 L88.4 220 L91 220 L93.6 220 L96.2 220 L98.8 219.9 L101.4 219.9 L104 219.9 L106.6 219.9 L109.2 219.9 L111.8 219.8 L114.4 219.8 L117 219.8 L119.6 219.7 L122.2 219.7 L124.8 219.6 L127.4 219.5 L130 219.4 L132.6 219.3 L135.2 219.2 L137.8 219 L140.4 218.8 L143 218.6 L145.6 218.4 L148.2 218.1 L150.8 217.8 L153.4 217.5 L156 217.2 L158.6 216.8 L161.2 216.3 L163.8 215.8 L166.4 215.3 L169 214.8 L171.6 214.2 L174.2 213.5 L176.8 212.8 L179.4 212.1 L182 211.4 L184.6 210.6 L187.2 209.8 L189.8 209 L192.4 208.1 L195 207.3 L197.6 206.4 L200.2 205.6 L202.8 204.8 L205.4 204 L208 203.2 L210.6 202.5 L213.2 201.8 L215.8 201.2 L218.4 200.6 L221 200.1 L223.6 199.7 L226.2 199.4 L228.8 199.2 L231.4 199 L234 199 L236.6 199 L239.2 199.2 L241.8 199.4 L244.4 199.7 L247 200.1 L249.6 200.6 L252.2 201.2 L254.8 201.8 L257.4 202.5 L260 203.2 L262.6 204 L265.2 204.8 L267.8 205.6 L270.4 206.4 L273 207.3 L275.6 208.1 L278.2 209 L280.8 209.8 L283.4 210.6 L286 211.4"/>
  <text class="fig-note" x="260" y="193" text-anchor="middle">height 1</text>
  <text class="fig-note" x="234" y="235" text-anchor="middle">8</text>
  <circle class="bumps-new" cx="156" cy="19.5" r="4"/>
  <text class="fig-text" x="156" y="39.5" text-anchor="middle">4.41</text>
</svg>
```
