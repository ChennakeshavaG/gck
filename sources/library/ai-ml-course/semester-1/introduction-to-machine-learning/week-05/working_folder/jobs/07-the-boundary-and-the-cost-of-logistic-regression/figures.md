## Figures

```html figure=straight
<svg viewBox="0 0 300 262" role="img" aria-label="A plane with x1 across and x2 up, from 0 to 4. The straight boundary x1 + x2 = 3 runs from (0, 3) to (3, 0); the side above it is tinted and labelled predict 1. The point (1, 1) has h = 0.269, (1, 2) lies on the line with h = 0.5, and (2, 2) has h = 0.731.">
  <style>.straight-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .straight-side { fill: var(--accent); fill-opacity: 0.07; } .straight-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .straight-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .straight-new { fill: var(--bg); stroke: var(--fg); stroke-width: 2; } .straight-pt { fill: var(--muted); } .straight-dot { fill: var(--accent); }</style>
  <path class="straight-side" d="M48.0 80.0 L213.0 236.0 H268.0 V28.0 H48.0 Z"/>
  <path class="straight-soft" d="M48.0 28.0 V236.0 H268.0"/>
  <path class="straight-hot" d="M48.0 80.0 L213.0 236.0"/>
  <circle class="straight-new" cx="103.0" cy="184.0" r="4"/>
  <circle class="straight-new" cx="103.0" cy="132.0" r="4"/>
  <circle class="straight-new" cx="158.0" cy="132.0" r="4"/>
  <text class="fig-text" x="103.0" y="202.0" text-anchor="middle">h = 0.269</text>
  <text class="fig-text" x="109.0" y="118.0">h = 0.5</text>
  <text class="fig-text" x="168.0" y="136.0">h = 0.731</text>
  <text class="fig-note" x="178.2" y="197.0">x1 + x2 = 3</text>
  <text class="fig-note" x="213.0" y="64.4" text-anchor="middle">predict 1</text>
  <text class="fig-note" x="56.0" y="225.6">predict 0</text>
  <text class="fig-note" x="48.0" y="254.0" text-anchor="middle">0</text>
  <text class="fig-note" x="103.0" y="254.0" text-anchor="middle">1</text>
  <text class="fig-note" x="158.0" y="254.0" text-anchor="middle">2</text>
  <text class="fig-note" x="213.0" y="254.0" text-anchor="middle">3</text>
  <text class="fig-note" x="268.0" y="254.0" text-anchor="middle">4</text>
  <text class="fig-note" x="39.0" y="188.0" text-anchor="end">1</text>
  <text class="fig-note" x="39.0" y="136.0" text-anchor="end">2</text>
  <text class="fig-note" x="39.0" y="84.0" text-anchor="end">3</text>
  <text class="fig-note" x="39.0" y="32.0" text-anchor="end">4</text>
  <text class="fig-note" x="240.5" y="254.0" text-anchor="middle">x1</text>
  <text class="fig-note" x="39.0" y="58.0" text-anchor="end">x2</text>
</svg>
```

```html figure=ring
<svg viewBox="0 0 300 258" role="img" aria-label="A plane with x1 across and x2 up, from -2 to 2. The boundary is a circle of radius 1 around the origin; everything outside it is tinted and labelled predict 1, the inside is predict 0. The origin has h = 0.269, (1, 0) lies on the circle with h = 0.5, and (1, 1) has h = 0.731.">
  <style>.ring-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .ring-side { fill: var(--accent); fill-opacity: 0.07; } .ring-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .ring-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .ring-new { fill: var(--bg); stroke: var(--fg); stroke-width: 2; } .ring-pt { fill: var(--muted); } .ring-dot { fill: var(--accent); }</style>
  <path class="ring-side" fill-rule="evenodd" d="M50.0 16.0 H266.0 V232.0 H50.0 Z M104.0 124.0 a54 54 0 1 0 108 0 a54 54 0 1 0 -108 0 Z"/>
  <path class="ring-soft" d="M50.0 16.0 V232.0 H266.0"/>
  <circle class="ring-hot" cx="158.0" cy="124.0" r="54"/>
  <circle class="ring-new" cx="158.0" cy="124.0" r="4"/>
  <circle class="ring-new" cx="212.0" cy="70.0" r="4"/>
  <circle class="ring-new" cx="212.0" cy="124.0" r="4"/>
  <text class="fig-text" x="158.0" y="142.0" text-anchor="middle">h = 0.269</text>
  <text class="fig-text" x="212.0" y="58.0" text-anchor="middle">h = 0.731</text>
  <text class="fig-text" x="221.0" y="128.0">h = 0.5</text>
  <text class="fig-note" x="158.0" y="97.0" text-anchor="middle">predict 0</text>
  <text class="fig-note" x="58.0" y="37.6">predict 1</text>
  <text class="fig-note" x="50.0" y="250.0" text-anchor="middle">-2</text>
  <text class="fig-note" x="104.0" y="250.0" text-anchor="middle">-1</text>
  <text class="fig-note" x="158.0" y="250.0" text-anchor="middle">0</text>
  <text class="fig-note" x="212.0" y="250.0" text-anchor="middle">1</text>
  <text class="fig-note" x="266.0" y="250.0" text-anchor="middle">2</text>
  <text class="fig-note" x="42.0" y="182.0" text-anchor="end">-1</text>
  <text class="fig-note" x="42.0" y="128.0" text-anchor="end">0</text>
  <text class="fig-note" x="42.0" y="74.0" text-anchor="end">1</text>
  <text class="fig-note" x="42.0" y="20.0" text-anchor="end">2</text>
  <text class="fig-note" x="239.0" y="250.0" text-anchor="middle">x1</text>
  <text class="fig-note" x="42.0" y="47.0" text-anchor="end">x2</text>
</svg>
```

```html figure=shapes
<svg viewBox="0 0 300 332" role="img" aria-label="Two cost curves for the same row, x = 1 and y = 1, against theta from -8 to 8. Top: squared error is flat near 0.5 on the left, then drops, then is flat near 0. Its value at -3, 0.454, lies above the dashed segment from -6 to 0. Bottom: cross entropy falls steadily from 8, with slope -0.998 at -6, and flattens only near 0.">
  <style>.shapes-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .shapes-side { fill: var(--accent); fill-opacity: 0.07; } .shapes-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .shapes-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .shapes-new { fill: var(--bg); stroke: var(--fg); stroke-width: 2; } .shapes-pt { fill: var(--muted); } .shapes-dot { fill: var(--accent); }</style>
  <path class="fig-line" d="M48 140.0 H280 M48.5 40.0 V140.0 M48 290.0 H280 M48.5 190.0 V290.0"/>
  <path class="shapes-old" d="M77.0 40.5 L164.0 115.0"/>
  <path class="shapes-soft" d="M48.0 40.1 L50.9 40.1 L53.8 40.1 L56.7 40.1 L59.6 40.1 L62.5 40.2 L65.4 40.2 L68.3 40.3 L71.2 40.3 L74.1 40.4 L77.0 40.5 L79.9 40.6 L82.8 40.7 L85.7 40.9 L88.6 41.1 L91.5 41.3 L94.4 41.6 L97.3 42.0 L100.2 42.4 L103.1 42.9 L106.0 43.6 L108.9 44.3 L111.8 45.2 L114.7 46.4 L117.6 47.7 L120.5 49.3 L123.4 51.1 L126.3 53.3 L129.2 55.9 L132.1 59.0 L135.0 62.4 L137.9 66.4 L140.8 70.8 L143.7 75.7 L146.6 80.9 L149.5 86.6 L152.4 92.4 L155.3 98.3 L158.2 104.2 L161.1 109.8 L164.0 115.0 L166.9 119.7 L169.8 123.9 L172.7 127.4 L175.6 130.4 L178.5 132.8 L181.4 134.6 L184.3 136.1 L187.2 137.2 L190.1 138.0 L193.0 138.6 L195.9 139.0 L198.8 139.3 L201.7 139.5 L204.6 139.7 L207.5 139.8 L210.4 139.8 L213.3 139.9 L216.2 139.9 L219.1 140.0 L222.0 140.0 L224.9 140.0 L227.8 140.0 L230.7 140.0 L233.6 140.0 L236.5 140.0 L239.4 140.0 L242.3 140.0 L245.2 140.0 L248.1 140.0 L251.0 140.0 L253.9 140.0 L256.8 140.0 L259.7 140.0 L262.6 140.0 L265.5 140.0 L268.4 140.0 L271.3 140.0 L274.2 140.0 L277.1 140.0 L280.0 140.0"/>
  <path class="shapes-hot" d="M48.0 190.0 L50.9 192.5 L53.8 195.0 L56.7 197.5 L59.6 200.0 L62.5 202.5 L65.4 205.0 L68.3 207.5 L71.2 210.0 L74.1 212.5 L77.0 215.0 L79.9 217.5 L82.8 220.0 L85.7 222.4 L88.6 224.9 L91.5 227.4 L94.4 229.9 L97.3 232.4 L100.2 234.8 L103.1 237.3 L106.0 239.8 L108.9 242.2 L111.8 244.7 L114.7 247.1 L117.6 249.5 L120.5 251.9 L123.4 254.3 L126.3 256.6 L129.2 258.9 L132.1 261.2 L135.0 263.4 L137.9 265.6 L140.8 267.7 L143.7 269.7 L146.6 271.7 L149.5 273.6 L152.4 275.4 L155.3 277.0 L158.2 278.6 L161.1 280.0 L164.0 281.3 L166.9 282.5 L169.8 283.6 L172.7 284.5 L175.6 285.4 L178.5 286.1 L181.4 286.7 L184.3 287.2 L187.2 287.7 L190.1 288.1 L193.0 288.4 L195.9 288.7 L198.8 288.9 L201.7 289.1 L204.6 289.3 L207.5 289.4 L210.4 289.5 L213.3 289.6 L216.2 289.7 L219.1 289.7 L222.0 289.8 L224.9 289.8 L227.8 289.8 L230.7 289.9 L233.6 289.9 L236.5 289.9 L239.4 289.9 L242.3 289.9 L245.2 290.0 L248.1 290.0 L251.0 290.0 L253.9 290.0 L256.8 290.0 L259.7 290.0 L262.6 290.0 L265.5 290.0 L268.4 290.0 L271.3 290.0 L274.2 290.0 L277.1 290.0 L280.0 290.0"/>
  <circle class="shapes-pt" cx="77.0" cy="40.5" r="3.5"/>
  <circle class="shapes-pt" cx="120.5" cy="49.3" r="3.5"/>
  <circle class="shapes-pt" cx="164.0" cy="115.0" r="3.5"/>
  <circle class="shapes-dot" cx="77.0" cy="215.0" r="3.5"/>
  <text class="fig-text" x="69.0" y="30.0">slope -0.0025</text>
  <text class="fig-note" x="129.5" y="51.3">0.454</text>
  <text class="fig-note" x="172.0" y="111.0">0.125</text>
  <text class="fig-text" x="87.0" y="213.0">slope -0.998</text>
  <text class="fig-note" x="280.0" y="64.0" text-anchor="end">squared error</text>
  <text class="fig-text" x="280.0" y="240.0" text-anchor="end">cross entropy</text>
  <text class="fig-note" x="39.0" y="144.0" text-anchor="end">0</text>
  <text class="fig-note" x="39.0" y="44.0" text-anchor="end">0.5</text>
  <text class="fig-note" x="39.0" y="294.0" text-anchor="end">0</text>
  <text class="fig-note" x="39.0" y="244.0" text-anchor="end">4</text>
  <text class="fig-note" x="39.0" y="194.0" text-anchor="end">8</text>
  <text class="fig-note" x="77.0" y="308.0" text-anchor="middle">-6</text>
  <text class="fig-note" x="120.5" y="308.0" text-anchor="middle">-3</text>
  <text class="fig-note" x="164.0" y="308.0" text-anchor="middle">0</text>
  <text class="fig-note" x="207.5" y="308.0" text-anchor="middle">3</text>
  <text class="fig-note" x="251.0" y="308.0" text-anchor="middle">6</text>
  <text class="fig-note" x="185.8" y="324.0" text-anchor="middle">theta</text>
  <text class="fig-note" x="77.0" y="158.0" text-anchor="middle">-6</text>
  <text class="fig-note" x="120.5" y="158.0" text-anchor="middle">-3</text>
  <text class="fig-note" x="164.0" y="158.0" text-anchor="middle">0</text>
  <text class="fig-note" x="207.5" y="158.0" text-anchor="middle">3</text>
  <text class="fig-note" x="251.0" y="158.0" text-anchor="middle">6</text>
</svg>
```

```html figure=penalty
<svg viewBox="0 0 300 204" role="img" aria-label="Cost of one row against h from 0 to 1. For y = 1 the solid curve falls from very high near h = 0 through 4.605 at 0.01, 2.303 at 0.1, 1.204 at 0.3 and 0.693 at 0.5 to 0 at h = 1. For y = 0 the dashed curve is its mirror image. They cross at h = 0.5.">
  <style>.penalty-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .penalty-side { fill: var(--accent); fill-opacity: 0.07; } .penalty-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .penalty-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .penalty-new { fill: var(--bg); stroke: var(--fg); stroke-width: 2; } .penalty-pt { fill: var(--muted); } .penalty-dot { fill: var(--accent); }</style>
  <path class="fig-line" d="M48 178.0 H284 M48.5 18.0 V178.0"/>
  <path class="penalty-old" d="M48.0 178.0 L49.5 177.8 L50.9 177.6 L52.4 177.4 L53.9 177.2 L55.3 177.0 L56.8 176.8 L58.2 176.6 L59.7 176.4 L61.2 176.2 L62.6 176.0 L64.1 175.7 L65.6 175.5 L67.0 175.3 L68.5 175.1 L70.0 174.9 L71.4 174.7 L72.9 174.4 L74.4 174.2 L75.8 174.0 L77.3 173.8 L78.7 173.5 L80.2 173.3 L81.7 173.1 L83.1 172.8 L84.6 172.6 L86.1 172.4 L87.5 172.1 L89.0 171.9 L90.5 171.7 L91.9 171.4 L93.4 171.2 L94.8 170.9 L96.3 170.7 L97.8 170.4 L99.2 170.2 L100.7 169.9 L102.2 169.7 L103.6 169.4 L105.1 169.1 L106.6 168.9 L108.0 168.6 L109.5 168.3 L110.9 168.1 L112.4 167.8 L113.9 167.5 L115.3 167.2 L116.8 167.0 L118.3 166.7 L119.7 166.4 L121.2 166.1 L122.7 165.8 L124.1 165.5 L125.6 165.2 L127.1 164.9 L128.5 164.6 L130.0 164.3 L131.4 164.0 L132.9 163.7 L134.4 163.4 L135.8 163.1 L137.3 162.8 L138.8 162.5 L140.2 162.1 L141.7 161.8 L143.2 161.5 L144.6 161.1 L146.1 160.8 L147.5 160.5 L149.0 160.1 L150.5 159.8 L151.9 159.4 L153.4 159.1 L154.9 158.7 L156.3 158.3 L157.8 158.0 L159.3 157.6 L160.7 157.2 L162.2 156.8 L163.7 156.5 L165.1 156.1 L166.6 155.7 L168.0 155.3 L169.5 154.9 L171.0 154.4 L172.4 154.0 L173.9 153.6 L175.4 153.2 L176.8 152.7 L178.3 152.3 L179.8 151.9 L181.2 151.4 L182.7 150.9 L184.1 150.5 L185.6 150.0 L187.1 149.5 L188.5 149.0 L190.0 148.5 L191.5 148.0 L192.9 147.5 L194.4 147.0 L195.9 146.5 L197.3 145.9 L198.8 145.4 L200.2 144.8 L201.7 144.3 L203.2 143.7 L204.6 143.1 L206.1 142.5 L207.6 141.9 L209.0 141.3 L210.5 140.7 L212.0 140.0 L213.4 139.4 L214.9 138.7 L216.4 138.0 L217.8 137.3 L219.3 136.6 L220.7 135.9 L222.2 135.1 L223.7 134.4 L225.1 133.6 L226.6 132.8 L228.1 131.9 L229.5 131.1 L231.0 130.2 L232.5 129.3 L233.9 128.4 L235.4 127.4 L236.8 126.5 L238.3 125.5 L239.8 124.4 L241.2 123.3 L242.7 122.2 L244.2 121.1 L245.6 119.9 L247.1 118.6 L248.6 117.3 L250.0 116.0 L251.5 114.6 L253.0 113.1 L254.4 111.5 L255.9 109.9 L257.3 108.2 L258.8 106.4 L260.3 104.5 L261.7 102.5 L263.2 100.3 L264.7 97.9 L266.1 95.4 L267.6 92.7 L269.1 89.7 L270.5 86.4 L272.0 82.7 L273.4 78.6 L274.9 73.8 L276.4 68.2 L277.8 61.3 L279.3 52.7 L280.8 40.7 L282.2 21.4"/>
  <path class="penalty-hot" d="M49.8 21.4 L51.2 40.7 L52.7 52.7 L54.2 61.3 L55.6 68.2 L57.1 73.8 L58.6 78.6 L60.0 82.7 L61.5 86.4 L62.9 89.7 L64.4 92.7 L65.9 95.4 L67.3 97.9 L68.8 100.3 L70.3 102.5 L71.7 104.5 L73.2 106.4 L74.7 108.2 L76.1 109.9 L77.6 111.5 L79.0 113.1 L80.5 114.6 L82.0 116.0 L83.4 117.3 L84.9 118.6 L86.4 119.9 L87.8 121.1 L89.3 122.2 L90.8 123.3 L92.2 124.4 L93.7 125.5 L95.2 126.5 L96.6 127.4 L98.1 128.4 L99.5 129.3 L101.0 130.2 L102.5 131.1 L103.9 131.9 L105.4 132.8 L106.9 133.6 L108.3 134.4 L109.8 135.1 L111.3 135.9 L112.7 136.6 L114.2 137.3 L115.6 138.0 L117.1 138.7 L118.6 139.4 L120.0 140.0 L121.5 140.7 L123.0 141.3 L124.4 141.9 L125.9 142.5 L127.4 143.1 L128.8 143.7 L130.3 144.3 L131.8 144.8 L133.2 145.4 L134.7 145.9 L136.1 146.5 L137.6 147.0 L139.1 147.5 L140.5 148.0 L142.0 148.5 L143.5 149.0 L144.9 149.5 L146.4 150.0 L147.9 150.5 L149.3 150.9 L150.8 151.4 L152.2 151.9 L153.7 152.3 L155.2 152.7 L156.6 153.2 L158.1 153.6 L159.6 154.0 L161.0 154.4 L162.5 154.9 L164.0 155.3 L165.4 155.7 L166.9 156.1 L168.3 156.5 L169.8 156.8 L171.3 157.2 L172.7 157.6 L174.2 158.0 L175.7 158.3 L177.1 158.7 L178.6 159.1 L180.1 159.4 L181.5 159.8 L183.0 160.1 L184.5 160.5 L185.9 160.8 L187.4 161.1 L188.8 161.5 L190.3 161.8 L191.8 162.1 L193.2 162.5 L194.7 162.8 L196.2 163.1 L197.6 163.4 L199.1 163.7 L200.6 164.0 L202.0 164.3 L203.5 164.6 L204.9 164.9 L206.4 165.2 L207.9 165.5 L209.3 165.8 L210.8 166.1 L212.3 166.4 L213.7 166.7 L215.2 167.0 L216.7 167.2 L218.1 167.5 L219.6 167.8 L221.1 168.1 L222.5 168.3 L224.0 168.6 L225.4 168.9 L226.9 169.1 L228.4 169.4 L229.8 169.7 L231.3 169.9 L232.8 170.2 L234.2 170.4 L235.7 170.7 L237.2 170.9 L238.6 171.2 L240.1 171.4 L241.5 171.7 L243.0 171.9 L244.5 172.1 L245.9 172.4 L247.4 172.6 L248.9 172.8 L250.3 173.1 L251.8 173.3 L253.3 173.5 L254.7 173.8 L256.2 174.0 L257.6 174.2 L259.1 174.4 L260.6 174.7 L262.0 174.9 L263.5 175.1 L265.0 175.3 L266.4 175.5 L267.9 175.7 L269.4 176.0 L270.8 176.2 L272.3 176.4 L273.8 176.6 L275.2 176.8 L276.7 177.0 L278.1 177.2 L279.6 177.4 L281.1 177.6 L282.5 177.8 L284.0 178.0"/>
  <circle class="penalty-dot" cx="50.4" cy="30.6" r="3.5"/>
  <circle class="penalty-dot" cx="71.6" cy="104.3" r="3.5"/>
  <circle class="penalty-dot" cx="118.8" cy="139.5" r="3.5"/>
  <circle class="penalty-dot" cx="166.0" cy="155.8" r="3.5"/>
  <circle class="penalty-dot" cx="213.2" cy="166.6" r="3.5"/>
  <circle class="penalty-dot" cx="260.4" cy="174.6" r="3.5"/>
  <circle class="penalty-dot" cx="281.6" cy="177.7" r="3.5"/>
  <text class="fig-note" x="58.4" y="34.6">4.605</text>
  <text class="fig-note" x="79.6" y="105.3">2.303</text>
  <text class="fig-note" x="124.8" y="134.5">1.204</text>
  <text class="fig-note" x="166.0" y="171.8" text-anchor="middle">0.693</text>
  <text class="fig-text" x="68.5" y="67.6">y = 1: -ln h</text>
  <text class="fig-note" x="267.5" y="46.8" text-anchor="end">y = 0: -ln(1 - h)</text>
  <text class="fig-note" x="39.0" y="182.0" text-anchor="end">0</text>
  <text class="fig-note" x="39.0" y="150.0" text-anchor="end">1</text>
  <text class="fig-note" x="39.0" y="118.0" text-anchor="end">2</text>
  <text class="fig-note" x="39.0" y="86.0" text-anchor="end">3</text>
  <text class="fig-note" x="39.0" y="54.0" text-anchor="end">4</text>
  <text class="fig-note" x="39.0" y="22.0" text-anchor="end">5</text>
  <text class="fig-note" x="48.0" y="196.0" text-anchor="middle">0</text>
  <text class="fig-note" x="166.0" y="196.0" text-anchor="middle">0.5</text>
  <text class="fig-note" x="284.0" y="196.0" text-anchor="middle">1</text>
  <text class="fig-note" x="225.0" y="196.0" text-anchor="middle">h</text>
</svg>
```

```html figure=sixrows
<svg viewBox="0 0 300 208" role="img" aria-label="The costs of the six candidates as bars. Row 1, y = 1, h = 0.80, cost 0.223. Row 2, y = 0, h = 0.40, cost 0.511. Row 3, y = 1, h = 0.75, cost 0.288. Row 4, y = 1, h = 0.95, cost 0.051. Row 5, y = 0, h = 0.35, cost 0.431. Row 6, y = 0, h = 0.40, cost 0.511. An upright line marks the mean, 0.336.">
  <style>.sixrows-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .sixrows-side { fill: var(--accent); fill-opacity: 0.07; } .sixrows-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .sixrows-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .sixrows-new { fill: var(--bg); stroke: var(--fg); stroke-width: 2; } .sixrows-pt { fill: var(--muted); } .sixrows-dot { fill: var(--accent); } .sixrows-line { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 4 3; }</style>
  <text class="fig-note" x="20.0" y="16.0" text-anchor="middle">y</text>
  <text class="fig-note" x="56.0" y="16.0" text-anchor="middle">h</text>
  <text class="fig-note" x="284.0" y="16.0" text-anchor="end">cost</text>
  <path class="sixrows-pt" d="M20 32 L26.5 43 H13.5 Z"/>
  <text class="fig-note" x="56.0" y="42.0" text-anchor="middle">0.80</text>
  <rect class="sixrows-pt" x="80" y="31" width="73.6" height="14" data-value="0.223" data-dim="w"/>
  <text class="fig-note" x="292.0" y="42.0" text-anchor="end">0.223</text>
  <rect class="sixrows-pt" x="14.5" y="58.5" width="11" height="11"/>
  <text class="fig-note" x="56.0" y="68.0" text-anchor="middle">0.40</text>
  <rect class="sixrows-dot" x="80" y="57" width="168.6" height="14" data-value="0.511" data-dim="w"/>
  <text class="fig-text" x="292.0" y="68.0" text-anchor="end">0.511</text>
  <path class="sixrows-pt" d="M20 84 L26.5 95 H13.5 Z"/>
  <text class="fig-note" x="56.0" y="94.0" text-anchor="middle">0.75</text>
  <rect class="sixrows-pt" x="80" y="83" width="94.9" height="14" data-value="0.288" data-dim="w"/>
  <text class="fig-note" x="292.0" y="94.0" text-anchor="end">0.288</text>
  <path class="sixrows-pt" d="M20 110 L26.5 121 H13.5 Z"/>
  <text class="fig-note" x="56.0" y="120.0" text-anchor="middle">0.95</text>
  <rect class="sixrows-pt" x="80" y="109" width="16.9" height="14" data-value="0.051" data-dim="w"/>
  <text class="fig-note" x="292.0" y="120.0" text-anchor="end">0.051</text>
  <rect class="sixrows-pt" x="14.5" y="136.5" width="11" height="11"/>
  <text class="fig-note" x="56.0" y="146.0" text-anchor="middle">0.35</text>
  <rect class="sixrows-pt" x="80" y="135" width="142.2" height="14" data-value="0.431" data-dim="w"/>
  <text class="fig-note" x="292.0" y="146.0" text-anchor="end">0.431</text>
  <rect class="sixrows-pt" x="14.5" y="162.5" width="11" height="11"/>
  <text class="fig-note" x="56.0" y="172.0" text-anchor="middle">0.40</text>
  <rect class="sixrows-dot" x="80" y="161" width="168.6" height="14" data-value="0.511" data-dim="w"/>
  <text class="fig-text" x="292.0" y="172.0" text-anchor="end">0.511</text>
  <path class="sixrows-line" d="M190.8 24 V184"/>
  <text class="fig-text" x="190.8" y="200.0" text-anchor="middle">mean 0.336</text>
</svg>
```
