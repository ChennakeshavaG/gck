## Figures

```html figure=total
<svg viewBox="0 0 300 262" role="img" aria-label="Bars laid end to end: the constant adds 0.4, CGPA 5 adds 1.5, IQ 6 takes away 2.7, and the sum z is -0.8. Below, a track from 0 to 1: h is 0.310, left of 0.5, on the side of answer 0.">
  <style>.total-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .total-bar { fill: var(--accent); } .total-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .total-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .total-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .total-pt { fill: var(--muted); }</style>
  <path class="total-old" d="M180 24 V172"/>
  <text class="fig-note" x="180.0" y="16.0" text-anchor="middle">0</text>
  <text class="fig-note" x="8.0" y="47.0">constant</text>
  <rect class="total-ring" x="180.0" y="34.0" width="18.4" height="18.0"/>
  <text class="fig-note" x="204.4" y="47.0">0.4</text>
  <path class="total-soft" d="M198.4 52 V70"/>
  <text class="fig-note" x="8.0" y="83.0">CGPA 5</text>
  <rect class="total-ring" x="198.4" y="70.0" width="69.0" height="18.0"/>
  <text class="fig-note" x="273.4" y="83.0">1.5</text>
  <path class="total-soft" d="M267.4 88 V106"/>
  <text class="fig-note" x="8.0" y="119.0">IQ 6</text>
  <rect class="total-pt" x="143.2" y="106.0" width="124.2" height="18.0"/>
  <text class="fig-note" x="137.2" y="119.0" text-anchor="end">-2.7</text>
  <path class="total-soft" d="M143.2 124 V142"/>
  <text class="fig-text" x="8.0" y="155.0">sum z</text>
  <rect class="total-bar" x="143.2" y="142.0" width="36.8" height="18.0"/>
  <text class="fig-text" x="186.0" y="155.0">-0.8</text>
  <path class="total-soft" d="M84 214 H280"/>
  <path class="total-soft" d="M84 209 V219"/>
  <text class="fig-note" x="84.0" y="234.0" text-anchor="middle">0</text>
  <path class="total-soft" d="M182.0 209 V219"/>
  <text class="fig-note" x="182.0" y="234.0" text-anchor="middle">0.5</text>
  <path class="total-soft" d="M280 209 V219"/>
  <text class="fig-note" x="280.0" y="234.0" text-anchor="middle">1</text>
  <text class="fig-text" x="8.0" y="218.0">h</text>
  <circle class="total-bar" cx="144.8" cy="214.0" r="5"/>
  <text class="fig-text" x="144.8" y="203.0" text-anchor="middle">0.310</text>
  <text class="fig-note" x="133.0" y="252.0" text-anchor="middle">answer 0</text>
  <text class="fig-note" x="231.0" y="252.0" text-anchor="middle">answer 1</text>
</svg>
```

```html figure=factor
<svg viewBox="0 0 300 162" role="img" aria-label="Bars for the odds of three candidates. CGPA 5 and IQ 6: odds 0.449, h 0.310. One more CGPA point: odds times 1.350, 0.607, h 0.378. One more unit of IQ instead: odds times 0.638, 0.287, h 0.223.">
  <style>.factor-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .factor-bar { fill: var(--accent); } .factor-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .factor-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .factor-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .factor-pt { fill: var(--muted); }</style>
  <text class="fig-note" x="100.0" y="16.0">odds</text>
  <text class="fig-note" x="292.0" y="16.0" text-anchor="end">h</text>
  <text class="fig-text" x="8.0" y="41.0">CGPA 5, IQ 6</text>
  <rect class="factor-pt" x="100" y="26" width="80.9" height="22" data-value="0.4493" data-dim="w"/>
  <text class="fig-text" x="186.9" y="41.0">0.449</text>
  <text class="fig-note" x="292.0" y="41.0" text-anchor="end">0.310</text>
  <text class="fig-note" x="8.0" y="75.0">CGPA 6, IQ 6</text>
  <rect class="factor-bar" x="100" y="60" width="109.2" height="22" data-value="0.6065" data-dim="w"/>
  <text class="fig-text" x="215.2" y="75.0">0.607</text>
  <text class="fig-note" x="292.0" y="75.0" text-anchor="end">0.378</text>
  <text class="fig-note" x="100.0" y="98.0">times 1.350</text>
  <text class="fig-note" x="8.0" y="129.0">CGPA 5, IQ 7</text>
  <rect class="factor-bar" x="100" y="114" width="51.6" height="22" data-value="0.2865" data-dim="w"/>
  <text class="fig-text" x="186.9" y="129.0">0.287</text>
  <text class="fig-note" x="292.0" y="129.0" text-anchor="end">0.223</text>
  <text class="fig-note" x="100.0" y="152.0">times 0.638</text>
  <path class="factor-old" d="M180.9 50 V132"/>
</svg>
```

```html figure=grow
<svg viewBox="0 0 300 225" role="img" aria-label="The weight against the number of steps, steps on a scale where each mark is ten times the last. With no penalty it is 2.10, 4.02, 6.23 and 8.52 after 10, 100, 1,000 and 10,000 steps and still rising. With lambda 0.025 it levels off at 2.28, with lambda 0.25 at 1.01.">
  <style>.grow-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .grow-bar { fill: var(--accent); } .grow-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .grow-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .grow-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .grow-pt { fill: var(--muted); }</style>
  <path class="fig-line" d="M34.5 20 V180.5 H254"/>
  <path class="grow-soft" d="M34.0 166.7 L50.3 163.9 L59.8 162.9 L66.5 162.4 L71.7 162.3 L76.0 162.2 L79.6 162.1 L82.8 162.1 L88.0 162.1 L92.3 162.1 L97.5 162.1 L101.8 162.1 L106.5 162.1 L110.4 162.1 L115.3 162.1 L119.3 162.1 L123.8 162.1 L128.4 162.1 L133.0 162.1 L137.6 162.1 L142.0 162.1 L146.5 162.1 L151.0 162.1 L155.5 162.1 L160.0 162.1 L164.5 162.1 L169.0 162.1 L173.5 162.1 L178.0 162.1 L182.5 162.1 L187.0 162.1 L191.5 162.1 L196.0 162.1 L200.5 162.1 L205.0 162.1 L209.5 162.1 L214.0 162.1 L218.5 162.1 L223.0 162.1 L227.5 162.1 L232.0 162.1 L236.5 162.1 L241.0 162.1 L245.5 162.1 L250.0 162.1"/>
  <text class="fig-note" x="256.0" y="166.1">1.01</text>
  <path class="grow-old" d="M34.0 166.7 L50.3 160.9 L59.8 157.3 L66.5 154.6 L71.7 152.6 L76.0 150.9 L79.6 149.5 L82.8 148.4 L88.0 146.5 L92.3 145.2 L97.5 143.6 L101.8 142.5 L106.5 141.6 L110.4 140.9 L115.3 140.3 L119.3 140.0 L123.8 139.7 L128.4 139.6 L133.0 139.5 L137.6 139.5 L142.0 139.5 L146.5 139.5 L151.0 139.5 L155.5 139.5 L160.0 139.5 L164.5 139.5 L169.0 139.5 L173.5 139.5 L178.0 139.5 L182.5 139.5 L187.0 139.5 L191.5 139.5 L196.0 139.5 L200.5 139.5 L205.0 139.5 L209.5 139.5 L214.0 139.5 L218.5 139.5 L223.0 139.5 L227.5 139.5 L232.0 139.5 L236.5 139.5 L241.0 139.5 L245.5 139.5 L250.0 139.5"/>
  <text class="fig-note" x="256.0" y="143.5">2.28</text>
  <path class="grow-hot" d="M34.0 166.7 L50.3 160.6 L59.8 156.5 L66.5 153.5 L71.7 151.0 L76.0 148.9 L79.6 147.0 L82.8 145.4 L88.0 142.6 L92.3 140.2 L97.5 137.3 L101.8 134.8 L106.5 131.9 L110.4 129.5 L115.3 126.5 L119.3 123.9 L123.8 120.9 L128.4 117.9 L133.0 114.8 L137.6 111.6 L142.0 108.6 L146.5 105.4 L151.0 102.2 L155.5 99.0 L160.0 95.8 L164.5 92.5 L169.0 89.2 L173.5 85.9 L178.0 82.6 L182.5 79.3 L187.0 75.9 L191.5 72.6 L196.0 69.2 L200.5 65.8 L205.0 62.5 L209.5 59.1 L214.0 55.7 L218.5 52.3 L223.0 48.9 L227.5 45.5 L232.0 42.1 L236.5 38.8 L241.0 35.3 L245.5 31.9 L250.0 28.5"/>
  <circle class="grow-bar" cx="88.0" cy="142.6" r="3.5"/>
  <text class="fig-text" x="83.0" y="134.6" text-anchor="end">2.10</text>
  <circle class="grow-bar" cx="142.0" cy="108.6" r="3.5"/>
  <text class="fig-text" x="137.0" y="100.6" text-anchor="end">4.02</text>
  <circle class="grow-bar" cx="196.0" cy="69.2" r="3.5"/>
  <text class="fig-text" x="191.0" y="61.2" text-anchor="end">6.23</text>
  <circle class="grow-bar" cx="250.0" cy="28.5" r="3.5"/>
  <text class="fig-text" x="245.0" y="20.5" text-anchor="end">8.52</text>
  <text class="fig-note" x="175.7" y="125.7" text-anchor="middle">lambda 0.025</text>
  <text class="fig-note" x="175.7" y="177.1" text-anchor="middle">lambda 0.25</text>
  <text class="fig-text" x="203.9" y="91.1">no penalty</text>
  <text class="fig-note" x="27.0" y="184.0" text-anchor="end">0</text>
  <text class="fig-note" x="27.0" y="148.4" text-anchor="end">2</text>
  <text class="fig-note" x="27.0" y="112.9" text-anchor="end">4</text>
  <text class="fig-note" x="27.0" y="77.3" text-anchor="end">6</text>
  <text class="fig-note" x="27.0" y="41.8" text-anchor="end">8</text>
  <text class="fig-note" x="34.0" y="197.0" text-anchor="middle">1</text>
  <text class="fig-note" x="88.0" y="197.0" text-anchor="middle">10</text>
  <text class="fig-note" x="142.0" y="197.0" text-anchor="middle">100</text>
  <text class="fig-note" x="196.0" y="197.0" text-anchor="middle">1,000</text>
  <text class="fig-note" x="250.0" y="197.0" text-anchor="middle">10,000</text>
  <text class="fig-note" x="142.0" y="215.0" text-anchor="middle">steps taken</text>
  <text class="fig-note" x="42.0" y="16.0">weight</text>
</svg>
```

```html figure=boom
<svg viewBox="0 0 300 249" role="img" aria-label="Cost with penalty after 0, 1 and 2 steps, on a scale where each mark is ten times the one below. With rate 0.8 it goes 2.50, 183, 9,381. With rate 0.01 it goes 2.50, 1.97, 1.60.">
  <style>.boom-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .boom-bar { fill: var(--accent); } .boom-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .boom-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .boom-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .boom-pt { fill: var(--muted); }</style>
  <path class="fig-line" d="M52 204.0 H56"/>
  <text class="fig-note" x="49.0" y="208.0" text-anchor="end">1</text>
  <path class="fig-line" d="M52 161.5 H56"/>
  <text class="fig-note" x="49.0" y="165.5" text-anchor="end">10</text>
  <path class="fig-line" d="M52 119.0 H56"/>
  <text class="fig-note" x="49.0" y="123.0" text-anchor="end">100</text>
  <path class="fig-line" d="M52 76.5 H56"/>
  <text class="fig-note" x="49.0" y="80.5" text-anchor="end">1,000</text>
  <path class="fig-line" d="M52 34.0 H56"/>
  <text class="fig-note" x="49.0" y="38.0" text-anchor="end">10,000</text>
  <path class="fig-line" d="M56 34 V204 H250"/>
  <path class="boom-old" d="M70.0 187.1 L153.0 191.5 L236.0 195.3"/>
  <path class="boom-hot" d="M70.0 187.1 L153.0 107.8 L236.0 35.2"/>
  <circle class="boom-ring" cx="153.0" cy="191.5" r="4"/>
  <circle class="boom-ring" cx="236.0" cy="195.3" r="4"/>
  <circle class="boom-bar" cx="70.0" cy="187.1" r="4"/>
  <circle class="boom-bar" cx="153.0" cy="107.8" r="4"/>
  <circle class="boom-bar" cx="236.0" cy="35.2" r="4"/>
  <text class="fig-text" x="80.0" y="202.1" text-anchor="middle">2.50</text>
  <text class="fig-text" x="145.0" y="101.8" text-anchor="end">183</text>
  <text class="fig-text" x="227.0" y="35.2" text-anchor="end">9,381</text>
  <text class="fig-note" x="153.0" y="181.5" text-anchor="middle">1.97</text>
  <text class="fig-note" x="236.0" y="185.3" text-anchor="middle">1.60</text>
  <text class="fig-text" x="204.5" y="97.0">rate 0.8</text>
  <text class="fig-note" x="194.5" y="164.5" text-anchor="middle">rate 0.01</text>
  <text class="fig-note" x="70.0" y="221.0" text-anchor="middle">0</text>
  <text class="fig-note" x="153.0" y="221.0" text-anchor="middle">1</text>
  <text class="fig-note" x="236.0" y="221.0" text-anchor="middle">2</text>
  <text class="fig-note" x="146.0" y="239.0" text-anchor="middle">steps taken</text>
  <text class="fig-note" x="8.0" y="14.0">cost with penalty</text>
</svg>
```
