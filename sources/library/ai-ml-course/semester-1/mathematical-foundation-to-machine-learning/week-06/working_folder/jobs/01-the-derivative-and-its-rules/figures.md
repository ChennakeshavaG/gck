## Figures

```html figure=rise
<svg viewBox="0 0 300 212" role="img" aria-label="A curve y = f(x) with a straight line, the chord, through the points (x, f(x)) and (x + h, f(x + h)). The horizontal gap between the points is h and the vertical gap is f(x + h) minus f(x).">
  <style>.rise-curve { fill: none; stroke: var(--fg); stroke-width: 1.5; } .rise-chord { fill: none; stroke: var(--accent); stroke-width: 2; } .rise-dot { fill: var(--fg); }</style>
  <path class="fig-line" d="M8 188 H292"/>
  <path class="fig-line" d="M80 151.9 V188 M180 151.9 V188" stroke-dasharray="2 3"/>
  <path class="rise-curve" d="M20 165.0 L26 164.9 L32 164.5 L38 163.8 L44 162.9 L50 161.7 L56 160.3 L62 158.6 L68 156.6 L74 154.4 L80 151.9 L86 149.2 L92 146.1 L98 142.9 L104 139.3 L110 135.5 L116 131.5 L122 127.2 L128 122.6 L134 117.7 L140 112.6 L146 107.3 L152 101.6 L158 95.7 L164 89.6 L170 83.2 L176 76.5 L182 69.6 L188 62.4 L194 54.9 L200 47.2 L206 39.2 L212 30.9"/>
  <path class="rise-chord" d="M44 180.7 L222 38.3"/>
  <path class="fig-line" d="M80 151.9 H180 V71.9"/>
  <circle class="rise-dot" cx="80" cy="151.9" r="4"/>
  <circle class="rise-dot" cx="180" cy="71.9" r="4"/>
  <text class="fig-note" x="14.0" y="136.0" xml:space="preserve">(x, f(x))</text>
  <text class="fig-note" x="50.0" y="60.0" xml:space="preserve">(x + h, f(x + h))</text>
  <text class="fig-text" x="126.7" y="166.9" xml:space="preserve">h</text>
  <text class="fig-text" x="188.0" y="118.0" xml:space="preserve">f(x + h) − f(x)</text>
  <text class="fig-text" x="228.0" y="36.0" xml:space="preserve">chord</text>
  <text class="fig-note" x="214.0" y="66.0" xml:space="preserve">y = f(x)</text>
  <text class="fig-note" x="76.7" y="203.0" xml:space="preserve">x</text>
  <text class="fig-note" x="163.5" y="203.0" xml:space="preserve">x + h</text>
</svg>
```

```html figure=chords
<svg viewBox="0 0 300 320" role="img" aria-label="Four panels of the curve y = x squared near x = 1. With h = 1 the chord has slope 3, with h = 0.5 slope 2.5, with h = 0.1 slope 2.1. In the last panel only the tangent at x = 1 is left, with slope 2.">
  <style>.chords-curve { fill: none; stroke: var(--fg); stroke-width: 1.5; } .chords-line { fill: none; stroke: var(--accent); stroke-width: 2; } .chords-dot { fill: var(--fg); }</style>
  <text class="fig-note" x="8.0" y="18.0" xml:space="preserve">1  h = 1</text>
  <path class="fig-line" d="M8 140.0 H140"/>
  <path class="chords-curve" d="M12.0 140.0 L14.8 139.9 L17.6 139.8 L20.4 139.6 L23.2 139.2 L26.0 138.8 L28.8 138.2 L31.6 137.6 L34.4 136.8 L37.2 135.9 L40.0 135.0 L42.8 133.9 L45.6 132.8 L48.4 131.6 L51.2 130.2 L54.0 128.8 L56.8 127.2 L59.6 125.5 L62.4 123.8 L65.2 122.0 L68.0 120.0 L70.8 118.0 L73.6 115.8 L76.4 113.6 L79.2 111.2 L82.0 108.8 L84.8 106.2 L87.6 103.5 L90.4 100.8 L93.2 98.0 L96.0 95.0 L98.8 91.9 L101.6 88.8 L104.4 85.6 L107.2 82.2 L110.0 78.8 L112.8 75.2 L115.6 71.5 L118.4 67.8 L121.2 64.0 L124.0 60.0 L126.8 56.0 L129.6 51.8 L132.4 47.6 L135.2 43.2"/>
  <path class="fig-line" d="M40.0 140.0 L135.2 72.0" stroke-dasharray="3 3"/>
  <path class="chords-line" d="M46.7 142.8 L135.2 48.0"/>
  <circle class="chords-dot" cx="68.0" cy="120.0" r="3.5"/>
  <circle class="chords-dot" cx="124.0" cy="60.0" r="3.5"/>
  <text class="fig-text" x="12.0" y="58.0" xml:space="preserve">slope 3</text>
  <text class="fig-note" x="64.7" y="153.0" xml:space="preserve">1</text>
  <text class="fig-note" x="120.7" y="153.0" xml:space="preserve">2</text>
  <text class="fig-note" x="160.0" y="18.0" xml:space="preserve">2  h = 0.5</text>
  <path class="fig-line" d="M160 140.0 H292"/>
  <path class="chords-curve" d="M164.0 140.0 L166.8 139.9 L169.6 139.8 L172.4 139.6 L175.2 139.2 L178.0 138.8 L180.8 138.2 L183.6 137.6 L186.4 136.8 L189.2 135.9 L192.0 135.0 L194.8 133.9 L197.6 132.8 L200.4 131.6 L203.2 130.2 L206.0 128.8 L208.8 127.2 L211.6 125.5 L214.4 123.8 L217.2 122.0 L220.0 120.0 L222.8 118.0 L225.6 115.8 L228.4 113.6 L231.2 111.2 L234.0 108.8 L236.8 106.2 L239.6 103.5 L242.4 100.8 L245.2 98.0 L248.0 95.0 L250.8 91.9 L253.6 88.8 L256.4 85.6 L259.2 82.2 L262.0 78.8 L264.8 75.2 L267.6 71.5 L270.4 67.8 L273.2 64.0 L276.0 60.0 L278.8 56.0 L281.6 51.8 L284.4 47.6 L287.2 43.2"/>
  <path class="fig-line" d="M192.0 140.0 L287.2 72.0" stroke-dasharray="3 3"/>
  <path class="chords-line" d="M192.0 145.0 L287.2 60.0"/>
  <circle class="chords-dot" cx="220.0" cy="120.0" r="3.5"/>
  <circle class="chords-dot" cx="248.0" cy="95.0" r="3.5"/>
  <text class="fig-text" x="164.0" y="58.0" xml:space="preserve">slope 2.5</text>
  <text class="fig-note" x="216.7" y="153.0" xml:space="preserve">1</text>
  <text class="fig-note" x="238.1" y="153.0" xml:space="preserve">1.5</text>
  <text class="fig-note" x="8.0" y="176.0" xml:space="preserve">3  h = 0.1</text>
  <path class="fig-line" d="M8 298.0 H140"/>
  <path class="chords-curve" d="M12.0 298.0 L14.8 297.9 L17.6 297.8 L20.4 297.6 L23.2 297.2 L26.0 296.8 L28.8 296.2 L31.6 295.6 L34.4 294.8 L37.2 293.9 L40.0 293.0 L42.8 291.9 L45.6 290.8 L48.4 289.6 L51.2 288.2 L54.0 286.8 L56.8 285.2 L59.6 283.6 L62.4 281.8 L65.2 279.9 L68.0 278.0 L70.8 275.9 L73.6 273.8 L76.4 271.6 L79.2 269.2 L82.0 266.8 L84.8 264.2 L87.6 261.6 L90.4 258.8 L93.2 255.9 L96.0 253.0 L98.8 249.9 L101.6 246.8 L104.4 243.6 L107.2 240.2 L110.0 236.8 L112.8 233.2 L115.6 229.6 L118.4 225.8 L121.2 221.9 L124.0 218.0 L126.8 213.9 L129.6 209.8 L132.4 205.6 L135.2 201.2"/>
  <path class="fig-line" d="M40.0 298.0 L135.2 230.0" stroke-dasharray="3 3"/>
  <path class="chords-line" d="M40.0 299.0 L135.2 227.6"/>
  <circle class="chords-dot" cx="68.0" cy="278.0" r="3.5"/>
  <circle class="chords-dot" cx="73.6" cy="273.8" r="3.5"/>
  <text class="fig-text" x="12.0" y="216.0" xml:space="preserve">slope 2.1</text>
  <text class="fig-note" x="64.7" y="311.0" xml:space="preserve">1</text>
  <text class="fig-note" x="79.0" y="311.0" xml:space="preserve">1.1</text>
  <text class="fig-note" x="160.0" y="176.0" xml:space="preserve">4  tangent</text>
  <path class="fig-line" d="M160 298.0 H292"/>
  <path class="chords-curve" d="M164.0 298.0 L166.8 297.9 L169.6 297.8 L172.4 297.6 L175.2 297.2 L178.0 296.8 L180.8 296.2 L183.6 295.6 L186.4 294.8 L189.2 293.9 L192.0 293.0 L194.8 291.9 L197.6 290.8 L200.4 289.6 L203.2 288.2 L206.0 286.8 L208.8 285.2 L211.6 283.6 L214.4 281.8 L217.2 279.9 L220.0 278.0 L222.8 275.9 L225.6 273.8 L228.4 271.6 L231.2 269.2 L234.0 266.8 L236.8 264.2 L239.6 261.6 L242.4 258.8 L245.2 255.9 L248.0 253.0 L250.8 249.9 L253.6 246.8 L256.4 243.6 L259.2 240.2 L262.0 236.8 L264.8 233.2 L267.6 229.6 L270.4 225.8 L273.2 221.9 L276.0 218.0 L278.8 213.9 L281.6 209.8 L284.4 205.6 L287.2 201.2"/>
  <path class="chords-line" d="M192.0 298.0 L287.2 230.0"/>
  <circle class="chords-dot" cx="220.0" cy="278.0" r="3.5"/>
  <text class="fig-text" x="164.0" y="216.0" xml:space="preserve">slope 2</text>
  <text class="fig-note" x="216.7" y="311.0" xml:space="preserve">1</text>
</svg>
```

```html figure=grow
<svg viewBox="0 0 300 184" role="img" aria-label="A square of side x grows to side x + h. The added area is two strips of area x times h and a corner of area h squared. Divided by h this is 2x + h, which goes to 2x as h goes to 0.">
  <style>.grow-old { fill: var(--surface); stroke: var(--muted); } .grow-new { fill: none; stroke: var(--accent); stroke-width: 2; }</style>
  <rect class="grow-old" x="30" y="30" width="112" height="112"/>
  <rect class="grow-new" x="142" y="30" width="30" height="112"/>
  <rect class="grow-new" x="30" y="142" width="112" height="30"/>
  <rect class="fig-line" x="142" y="142" width="30" height="30" stroke-dasharray="3 3"/>
  <text class="fig-note" x="79.4" y="90.0" xml:space="preserve">x²</text>
  <text class="fig-text" x="150.4" y="90.0" xml:space="preserve">xh</text>
  <text class="fig-text" x="79.4" y="161.0" xml:space="preserve">xh</text>
  <text class="fig-note" x="150.4" y="161.0" xml:space="preserve">h²</text>
  <text class="fig-note" x="82.7" y="22.0" xml:space="preserve">x</text>
  <text class="fig-note" x="153.7" y="22.0" xml:space="preserve">h</text>
  <text class="fig-note" x="14.7" y="90.0" xml:space="preserve">x</text>
  <text class="fig-note" x="14.7" y="161.0" xml:space="preserve">h</text>
  <text class="fig-note" x="196.0" y="54.0" xml:space="preserve">added area</text>
  <text class="fig-text" x="196.0" y="70.0" xml:space="preserve">2xh + h²</text>
  <text class="fig-note" x="196.0" y="98.0" xml:space="preserve">divide by h</text>
  <text class="fig-note" x="196.0" y="114.0" xml:space="preserve">2x + h</text>
  <text class="fig-note" x="196.0" y="142.0" xml:space="preserve">h goes to 0</text>
  <text class="fig-text" x="196.0" y="158.0" xml:space="preserve">2x</text>
</svg>
```

```html figure=strips
<svg viewBox="0 0 300 158" role="img" aria-label="A rectangle with sides f and g grows by p in f and by q in g. The added area is a strip f times q, a strip g times p and a small corner p times q. Divided by h, as h goes to 0, the strips give f times g prime and g times f prime, and the corner gives 0.">
  <style>.strips-old { fill: var(--surface); stroke: var(--muted); } .strips-new { fill: none; stroke: var(--accent); stroke-width: 2; }</style>
  <rect class="strips-old" x="30" y="30" width="104" height="84"/>
  <rect class="strips-new" x="134" y="30" width="38" height="84"/>
  <rect class="strips-new" x="30" y="114" width="104" height="30"/>
  <rect class="fig-line" x="134" y="114" width="38" height="30" stroke-dasharray="3 3"/>
  <text class="fig-note" x="65.5" y="76.0" xml:space="preserve">f × g</text>
  <text class="fig-text" x="146.4" y="76.0" xml:space="preserve">gp</text>
  <text class="fig-text" x="75.4" y="133.0" xml:space="preserve">fq</text>
  <text class="fig-note" x="146.4" y="133.0" xml:space="preserve">pq</text>
  <text class="fig-note" x="78.7" y="22.0" xml:space="preserve">f</text>
  <text class="fig-note" x="149.7" y="22.0" xml:space="preserve">p</text>
  <text class="fig-note" x="14.7" y="76.0" xml:space="preserve">g</text>
  <text class="fig-note" x="14.7" y="133.0" xml:space="preserve">q</text>
  <text class="fig-note" x="190.0" y="42.0" xml:space="preserve">divide by h,</text>
  <text class="fig-note" x="190.0" y="57.0" xml:space="preserve">h goes to 0</text>
  <text class="fig-text" x="190.0" y="86.0" xml:space="preserve">fq gives f g'</text>
  <text class="fig-text" x="190.0" y="106.0" xml:space="preserve">gp gives g f'</text>
  <text class="fig-note" x="190.0" y="126.0" xml:space="preserve">pq gives 0</text>
</svg>
```

```html figure=slopes
<svg viewBox="0 0 300 276" role="img" aria-label="Top: the curve sin x from 0 to 6.28 radians with short tangents at five points. Their slopes are 1, 0, minus 1, 0 and 1. Bottom: the curve cos x, which has exactly those heights, 1, 0, minus 1, 0 and 1, at the same five points.">
  <style>.slopes-curve { fill: none; stroke: var(--fg); stroke-width: 1.5; } .slopes-tan { fill: none; stroke: var(--accent); stroke-width: 2.5; } .slopes-dot { fill: var(--accent); } .slopes-pt { fill: var(--fg); }</style>
  <path class="fig-line" d="M28.0 76.0 V158.0 M87.7 38.0 V196.0 M147.4 76.0 V234.0 M207.1 114.0 V196.0 M266.8 76.0 V158.0" stroke-dasharray="2 3"/>
  <path class="fig-line" d="M14 76 H286 M14 196 H286"/>
  <path class="slopes-curve" d="M28.0 76.0 L31.3 72.7 L34.6 69.4 L37.9 66.2 L41.3 63.0 L44.6 59.9 L47.9 57.0 L51.2 54.2 L54.5 51.6 L57.8 49.1 L61.2 46.9 L64.5 44.9 L67.8 43.1 L71.1 41.6 L74.4 40.3 L77.7 39.3 L81.1 38.6 L84.4 38.1 L87.7 38.0 L91.0 38.1 L94.3 38.6 L97.6 39.3 L101.0 40.3 L104.3 41.6 L107.6 43.1 L110.9 44.9 L114.2 46.9 L117.5 49.1 L120.9 51.6 L124.2 54.2 L127.5 57.0 L130.8 59.9 L134.1 63.0 L137.4 66.2 L140.7 69.4 L144.1 72.7 L147.4 76.0 L150.7 79.3 L154.0 82.6 L157.3 85.8 L160.6 89.0 L164.0 92.1 L167.3 95.0 L170.6 97.8 L173.9 100.4 L177.2 102.9 L180.5 105.1 L183.9 107.1 L187.2 108.9 L190.5 110.4 L193.8 111.7 L197.1 112.7 L200.4 113.4 L203.8 113.9 L207.1 114.0 L210.4 113.9 L213.7 113.4 L217.0 112.7 L220.3 111.7 L223.7 110.4 L227.0 108.9 L230.3 107.1 L233.6 105.1 L236.9 102.9 L240.2 100.4 L243.5 97.8 L246.9 95.0 L250.2 92.1 L253.5 89.0 L256.8 85.8 L260.1 82.6 L263.4 79.3 L266.8 76.0"/>
  <path class="slopes-curve" d="M28.0 158.0 L31.3 158.1 L34.6 158.6 L37.9 159.3 L41.3 160.3 L44.6 161.6 L47.9 163.1 L51.2 164.9 L54.5 166.9 L57.8 169.1 L61.2 171.6 L64.5 174.2 L67.8 177.0 L71.1 179.9 L74.4 183.0 L77.7 186.2 L81.1 189.4 L84.4 192.7 L87.7 196.0 L91.0 199.3 L94.3 202.6 L97.6 205.8 L101.0 209.0 L104.3 212.1 L107.6 215.0 L110.9 217.8 L114.2 220.4 L117.5 222.9 L120.9 225.1 L124.2 227.1 L127.5 228.9 L130.8 230.4 L134.1 231.7 L137.4 232.7 L140.7 233.4 L144.1 233.9 L147.4 234.0 L150.7 233.9 L154.0 233.4 L157.3 232.7 L160.6 231.7 L164.0 230.4 L167.3 228.9 L170.6 227.1 L173.9 225.1 L177.2 222.9 L180.5 220.4 L183.9 217.8 L187.2 215.0 L190.5 212.1 L193.8 209.0 L197.1 205.8 L200.4 202.6 L203.8 199.3 L207.1 196.0 L210.4 192.7 L213.7 189.4 L217.0 186.2 L220.3 183.0 L223.7 179.9 L227.0 177.0 L230.3 174.2 L233.6 171.6 L236.9 169.1 L240.2 166.9 L243.5 164.9 L246.9 163.1 L250.2 161.6 L253.5 160.3 L256.8 159.3 L260.1 158.6 L263.4 158.1 L266.8 158.0"/>
  <path class="slopes-tan" d="M16.7 87.3 L39.3 64.7"/>
  <circle class="slopes-pt" cx="28.0" cy="76.0" r="3"/>
  <circle class="slopes-dot" cx="28.0" cy="158.0" r="4"/>
  <path class="slopes-tan" d="M71.7 38.0 L103.7 38.0"/>
  <circle class="slopes-pt" cx="87.7" cy="38.0" r="3"/>
  <circle class="slopes-dot" cx="87.7" cy="196.0" r="4"/>
  <path class="slopes-tan" d="M136.1 64.7 L158.7 87.3"/>
  <circle class="slopes-pt" cx="147.4" cy="76.0" r="3"/>
  <circle class="slopes-dot" cx="147.4" cy="234.0" r="4"/>
  <path class="slopes-tan" d="M191.1 114.0 L223.1 114.0"/>
  <circle class="slopes-pt" cx="207.1" cy="114.0" r="3"/>
  <circle class="slopes-dot" cx="207.1" cy="196.0" r="4"/>
  <path class="slopes-tan" d="M255.4 87.3 L278.1 64.7"/>
  <circle class="slopes-pt" cx="266.8" cy="76.0" r="3"/>
  <circle class="slopes-dot" cx="266.8" cy="158.0" r="4"/>
  <text class="fig-note" x="120.0" y="28.0" xml:space="preserve">sin x and its tangents</text>
  <text class="fig-note" x="101.0" y="170.0" xml:space="preserve">cos x</text>
  <text class="fig-text" x="36.0" y="154.0" xml:space="preserve">1</text>
  <text class="fig-text" x="94.7" y="190.0" xml:space="preserve">0</text>
  <text class="fig-text" x="140.8" y="251.0" xml:space="preserve">−1</text>
  <text class="fig-text" x="193.1" y="190.0" xml:space="preserve">0</text>
  <text class="fig-text" x="251.8" y="154.0" xml:space="preserve">1</text>
  <text class="fig-note" x="24.7" y="266.0" xml:space="preserve">0</text>
  <text class="fig-note" x="74.5" y="266.0" xml:space="preserve">1.57</text>
  <text class="fig-note" x="134.2" y="266.0" xml:space="preserve">3.14</text>
  <text class="fig-note" x="193.9" y="266.0" xml:space="preserve">4.71</text>
  <text class="fig-note" x="253.6" y="266.0" xml:space="preserve">6.28</text>
</svg>
```
