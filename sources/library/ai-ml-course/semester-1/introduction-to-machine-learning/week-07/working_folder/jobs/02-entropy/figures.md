## Figures

```html figure=groups
<svg viewBox="0 0 300 194" role="img" aria-label="Three groups of 14 rows. All 14 triangles: entropy 0. Nine triangles and five squares: entropy 0.940. Seven triangles and seven squares: entropy 1.">
  <style>.groups-tri { fill: var(--accent); stroke: var(--accent); } .groups-sq { fill: var(--bg); stroke: var(--fg); }</style>
  <text class="fig-text" x="12" y="18" text-anchor="start">one class only</text>
  <rect class="fig-box" x="12" y="26" width="204" height="28" rx="3"/>
  <path class="groups-tri" d="M23 35.5 L28 44.5 L18 44.5 z"/>
  <path class="groups-tri" d="M37 35.5 L42 44.5 L32 44.5 z"/>
  <path class="groups-tri" d="M51 35.5 L56 44.5 L46 44.5 z"/>
  <path class="groups-tri" d="M65 35.5 L70 44.5 L60 44.5 z"/>
  <path class="groups-tri" d="M79 35.5 L84 44.5 L74 44.5 z"/>
  <path class="groups-tri" d="M93 35.5 L98 44.5 L88 44.5 z"/>
  <path class="groups-tri" d="M107 35.5 L112 44.5 L102 44.5 z"/>
  <path class="groups-tri" d="M121 35.5 L126 44.5 L116 44.5 z"/>
  <path class="groups-tri" d="M135 35.5 L140 44.5 L130 44.5 z"/>
  <path class="groups-tri" d="M149 35.5 L154 44.5 L144 44.5 z"/>
  <path class="groups-tri" d="M163 35.5 L168 44.5 L158 44.5 z"/>
  <path class="groups-tri" d="M177 35.5 L182 44.5 L172 44.5 z"/>
  <path class="groups-tri" d="M191 35.5 L196 44.5 L186 44.5 z"/>
  <path class="groups-tri" d="M205 35.5 L210 44.5 L200 44.5 z"/>
  <text class="fig-text" x="228" y="44" text-anchor="start">H = 0</text>
  <text class="fig-text" x="12" y="84" text-anchor="start">9 and 5</text>
  <rect class="fig-box" x="12" y="92" width="204" height="28" rx="3"/>
  <path class="groups-tri" d="M23 101.5 L28 110.5 L18 110.5 z"/>
  <path class="groups-tri" d="M37 101.5 L42 110.5 L32 110.5 z"/>
  <path class="groups-tri" d="M51 101.5 L56 110.5 L46 110.5 z"/>
  <path class="groups-tri" d="M65 101.5 L70 110.5 L60 110.5 z"/>
  <path class="groups-tri" d="M79 101.5 L84 110.5 L74 110.5 z"/>
  <path class="groups-tri" d="M93 101.5 L98 110.5 L88 110.5 z"/>
  <path class="groups-tri" d="M107 101.5 L112 110.5 L102 110.5 z"/>
  <path class="groups-tri" d="M121 101.5 L126 110.5 L116 110.5 z"/>
  <path class="groups-tri" d="M135 101.5 L140 110.5 L130 110.5 z"/>
  <rect class="groups-sq" x="145" y="102" width="8" height="8"/>
  <rect class="groups-sq" x="159" y="102" width="8" height="8"/>
  <rect class="groups-sq" x="173" y="102" width="8" height="8"/>
  <rect class="groups-sq" x="187" y="102" width="8" height="8"/>
  <rect class="groups-sq" x="201" y="102" width="8" height="8"/>
  <text class="fig-text" x="228" y="110" text-anchor="start">H = 0.940</text>
  <text class="fig-text" x="12" y="150" text-anchor="start">even mix</text>
  <rect class="fig-box" x="12" y="158" width="204" height="28" rx="3"/>
  <path class="groups-tri" d="M23 167.5 L28 176.5 L18 176.5 z"/>
  <path class="groups-tri" d="M37 167.5 L42 176.5 L32 176.5 z"/>
  <path class="groups-tri" d="M51 167.5 L56 176.5 L46 176.5 z"/>
  <path class="groups-tri" d="M65 167.5 L70 176.5 L60 176.5 z"/>
  <path class="groups-tri" d="M79 167.5 L84 176.5 L74 176.5 z"/>
  <path class="groups-tri" d="M93 167.5 L98 176.5 L88 176.5 z"/>
  <path class="groups-tri" d="M107 167.5 L112 176.5 L102 176.5 z"/>
  <rect class="groups-sq" x="117" y="168" width="8" height="8"/>
  <rect class="groups-sq" x="131" y="168" width="8" height="8"/>
  <rect class="groups-sq" x="145" y="168" width="8" height="8"/>
  <rect class="groups-sq" x="159" y="168" width="8" height="8"/>
  <rect class="groups-sq" x="173" y="168" width="8" height="8"/>
  <rect class="groups-sq" x="187" y="168" width="8" height="8"/>
  <rect class="groups-sq" x="201" y="168" width="8" height="8"/>
  <text class="fig-text" x="228" y="176" text-anchor="start">H = 1</text>
</svg>
```

```html figure=surprise
<svg viewBox="0 0 300 240" role="img" aria-label="Surprise against probability. The curve falls from very high near p = 0, through 2.32 bits at 0.2, 1 bit at 0.5 and 0.32 bits at 0.8, to 0 at p = 1.">
  <style>.surprise-curve { fill: none; stroke: var(--accent); stroke-width: 2; } .surprise-dot { fill: var(--accent); } .surprise-grid { stroke: var(--line); }</style>
  <text class="fig-note" x="32" y="200" text-anchor="end">0</text>
  <line class="surprise-grid" x1="40" y1="156" x2="280" y2="156"/>
  <text class="fig-note" x="32" y="160" text-anchor="end">1</text>
  <line class="surprise-grid" x1="40" y1="116" x2="280" y2="116"/>
  <text class="fig-note" x="32" y="120" text-anchor="end">2</text>
  <line class="surprise-grid" x1="40" y1="76" x2="280" y2="76"/>
  <text class="fig-note" x="32" y="80" text-anchor="end">3</text>
  <line class="surprise-grid" x1="40" y1="36" x2="280" y2="36"/>
  <text class="fig-note" x="32" y="40" text-anchor="end">4</text>
  <line class="fig-line" x1="40" y1="196" x2="280" y2="196"/>
  <line class="fig-line" x1="40" y1="28" x2="40" y2="196"/>
  <text class="fig-note" x="40" y="214" text-anchor="middle">0</text>
  <text class="fig-note" x="100" y="214" text-anchor="middle">0.25</text>
  <text class="fig-note" x="160" y="214" text-anchor="middle">0.5</text>
  <text class="fig-note" x="220" y="214" text-anchor="middle">0.75</text>
  <text class="fig-note" x="280" y="214" text-anchor="middle">1</text>
  <path class="surprise-curve" d="M53.1 28 L53.2 28.6 L54.4 33.6 L55.6 38.3 L56.8 42.5 L58 46.5 L59.2 50.2 L60.4 53.7 L61.6 57 L62.8 60.2 L64 63.1 L65.2 65.9 L66.4 68.6 L67.6 71.2 L68.8 73.6 L70 76 L71.2 78.3 L72.4 80.4 L73.6 82.5 L74.8 84.6 L76 86.5 L77.2 88.4 L78.4 90.2 L79.6 92 L80.8 93.7 L82 95.4 L83.2 97 L84.4 98.6 L85.6 100.2 L86.8 101.7 L88 103.1 L89.2 104.5 L90.4 105.9 L91.6 107.3 L92.8 108.6 L94 109.9 L95.2 111.2 L96.4 112.4 L97.6 113.6 L98.8 114.8 L100 116 L101.2 117.1 L102.4 118.3 L103.6 119.4 L104.8 120.4 L106 121.5 L107.2 122.5 L108.4 123.6 L109.6 124.6 L110.8 125.6 L112 126.5 L113.2 127.5 L114.4 128.4 L115.6 129.3 L116.8 130.2 L118 131.1 L119.2 132 L120.4 132.9 L121.6 133.7 L122.8 134.6 L124 135.4 L125.2 136.2 L126.4 137 L127.6 137.8 L128.8 138.6 L130 139.4 L131.2 140.2 L132.4 140.9 L133.6 141.7 L134.8 142.4 L136 143.1 L137.2 143.8 L138.4 144.5 L139.6 145.2 L140.8 145.9 L142 146.6 L143.2 147.3 L144.4 148 L145.6 148.6 L146.8 149.3 L148 149.9 L149.2 150.6 L150.4 151.2 L151.6 151.8 L152.8 152.4 L154 153 L155.2 153.6 L156.4 154.2 L157.6 154.8 L158.8 155.4 L160 156 L161.2 156.6 L162.4 157.1 L163.6 157.7 L164.8 158.3 L166 158.8 L167.2 159.4 L168.4 159.9 L169.6 160.4 L170.8 161 L172 161.5 L173.2 162 L174.4 162.5 L175.6 163.1 L176.8 163.6 L178 164.1 L179.2 164.6 L180.4 165.1 L181.6 165.6 L182.8 166 L184 166.5 L185.2 167 L186.4 167.5 L187.6 167.9 L188.8 168.4 L190 168.9 L191.2 169.3 L192.4 169.8 L193.6 170.2 L194.8 170.7 L196 171.1 L197.2 171.6 L198.4 172 L199.6 172.5 L200.8 172.9 L202 173.3 L203.2 173.7 L204.4 174.2 L205.6 174.6 L206.8 175 L208 175.4 L209.2 175.8 L210.4 176.2 L211.6 176.6 L212.8 177 L214 177.4 L215.2 177.8 L216.4 178.2 L217.6 178.6 L218.8 179 L220 179.4 L221.2 179.8 L222.4 180.2 L223.6 180.5 L224.8 180.9 L226 181.3 L227.2 181.7 L228.4 182 L229.6 182.4 L230.8 182.8 L232 183.1 L233.2 183.5 L234.4 183.8 L235.6 184.2 L236.8 184.5 L238 184.9 L239.2 185.2 L240.4 185.6 L241.6 185.9 L242.8 186.3 L244 186.6 L245.2 187 L246.4 187.3 L247.6 187.6 L248.8 188 L250 188.3 L251.2 188.6 L252.4 188.9 L253.6 189.3 L254.8 189.6 L256 189.9 L257.2 190.2 L258.4 190.6 L259.6 190.9 L260.8 191.2 L262 191.5 L263.2 191.8 L264.4 192.1 L265.6 192.4 L266.8 192.7 L268 193 L269.2 193.3 L270.4 193.6 L271.6 193.9 L272.8 194.2 L274 194.5 L275.2 194.8 L276.4 195.1 L277.6 195.4 L278.8 195.7 L280 196"/>
  <circle class="surprise-dot" cx="88" cy="103.1" r="4"/>
  <text class="fig-text" x="97" y="98.1" text-anchor="start">0.2: 2.32 bits</text>
  <circle class="surprise-dot" cx="160" cy="156" r="4"/>
  <text class="fig-text" x="169" y="151" text-anchor="start">0.5: 1 bit</text>
  <circle class="surprise-dot" cx="232" cy="183.1" r="4"/>
  <text class="fig-text" x="223" y="191.1" text-anchor="end">0.8: 0.32 bits</text>
  <circle class="surprise-dot" cx="280" cy="196" r="4"/>
  <text class="fig-note" x="12" y="18" text-anchor="start">surprise in bits</text>
  <text class="fig-note" x="160" y="232" text-anchor="middle">probability p</text>
</svg>
```

```html figure=average
<svg viewBox="0 0 300 218" role="img" aria-label="Two bars. The first is 9/14 wide and 0.637 high, area 0.410. The second is 5/14 wide and 1.485 high, area 0.531. A dashed line at 0.940 marks the average height, the entropy.">
  <style>.average-a { fill: var(--surface); stroke: var(--fg); } .average-b { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); } .average-line { stroke: var(--accent); stroke-width: 2; stroke-dasharray: 5 3; }</style>
  <text class="fig-note" x="36" y="180" text-anchor="end">0</text>
  <text class="fig-note" x="36" y="100" text-anchor="end">1</text>
  <text class="fig-note" x="36" y="60" text-anchor="end">1.5</text>
  <rect class="average-a" x="44" y="125" width="141.4" height="51"/>
  <text class="fig-note" x="114.7" y="119" text-anchor="middle">0.637</text>
  <text class="fig-text" x="114.7" y="154.5" text-anchor="middle">0.410</text>
  <text class="fig-note" x="114.7" y="192" text-anchor="middle">9 of 14</text>
  <rect class="average-b" x="185.4" y="57.2" width="78.6" height="118.8"/>
  <text class="fig-note" x="224.7" y="51.2" text-anchor="middle">1.485</text>
  <text class="fig-text" x="224.7" y="120.6" text-anchor="middle">0.531</text>
  <text class="fig-note" x="224.7" y="192" text-anchor="middle">5 of 14</text>
  <line class="fig-line" x1="44" y1="176" x2="264" y2="176"/>
  <line class="fig-line" x1="44" y1="40" x2="44" y2="176"/>
  <line class="average-line" x1="40" y1="100.8" x2="268" y2="100.8"/>
  <text class="fig-text" x="52" y="94.8" text-anchor="start">average 0.940</text>
  <text class="fig-note" x="12" y="20" text-anchor="start">surprise in bits</text>
  <text class="fig-note" x="154" y="210" text-anchor="middle">share of the group</text>
</svg>
```

```html figure=curve
<svg viewBox="0 0 300 240" role="img" aria-label="Entropy of a two-class group against the share of the positive class: an arch from 0 at share 0, up to 1 at share 0.5, down to 0 at share 1. Marked: 7 and 7 at 1, 9 and 5 at 0.940, 3 and 1 at 0.811, 14 and 0 at 0.">
  <style>.curve-line { fill: none; stroke: var(--accent); stroke-width: 2; } .curve-dot { fill: var(--accent); } .curve-grid { stroke: var(--line); }</style>
  <line class="curve-grid" x1="40" y1="121" x2="280" y2="121"/>
  <line class="curve-grid" x1="40" y1="46" x2="280" y2="46"/>
  <text class="fig-note" x="32" y="200" text-anchor="end">0</text>
  <text class="fig-note" x="32" y="125" text-anchor="end">0.5</text>
  <text class="fig-note" x="32" y="50" text-anchor="end">1</text>
  <line class="fig-line" x1="40" y1="196" x2="280" y2="196"/>
  <line class="fig-line" x1="40" y1="37" x2="40" y2="196"/>
  <text class="fig-note" x="40" y="214" text-anchor="middle">0</text>
  <text class="fig-note" x="100" y="214" text-anchor="middle">0.25</text>
  <text class="fig-note" x="160" y="214" text-anchor="middle">0.5</text>
  <text class="fig-note" x="220" y="214" text-anchor="middle">0.75</text>
  <text class="fig-note" x="280" y="214" text-anchor="middle">1</text>
  <path class="curve-line" d="M40 196 L40.5 192.9 L41 190.4 L41.4 188.1 L41.9 185.9 L42.4 183.9 L42.9 181.9 L43.4 180.1 L43.8 178.2 L44.3 176.5 L44.8 174.8 L47.2 166.8 L49.6 159.7 L52 153 L54.4 146.9 L56.8 141.1 L59.2 135.7 L61.6 130.5 L64 125.7 L66.4 121 L68.8 116.6 L71.2 112.4 L73.6 108.4 L76 104.5 L78.4 100.9 L80.8 97.3 L83.2 94 L85.6 90.8 L88 87.7 L90.4 84.8 L92.8 82 L95.2 79.3 L97.6 76.7 L100 74.3 L102.4 72 L104.8 69.8 L107.2 67.7 L109.6 65.7 L112 63.8 L114.4 62 L116.8 60.3 L119.2 58.8 L121.6 57.3 L124 55.9 L126.4 54.6 L128.8 53.4 L131.2 52.3 L133.6 51.3 L136 50.4 L138.4 49.5 L140.8 48.8 L143.2 48.1 L145.6 47.6 L148 47.1 L150.4 46.7 L152.8 46.4 L155.2 46.2 L157.6 46 L160 46 L162.4 46 L164.8 46.2 L167.2 46.4 L169.6 46.7 L172 47.1 L174.4 47.6 L176.8 48.1 L179.2 48.8 L181.6 49.5 L184 50.4 L186.4 51.3 L188.8 52.3 L191.2 53.4 L193.6 54.6 L196 55.9 L198.4 57.3 L200.8 58.8 L203.2 60.3 L205.6 62 L208 63.8 L210.4 65.7 L212.8 67.7 L215.2 69.8 L217.6 72 L220 74.3 L222.4 76.7 L224.8 79.3 L227.2 82 L229.6 84.8 L232 87.7 L234.4 90.8 L236.8 94 L239.2 97.3 L241.6 100.9 L244 104.5 L246.4 108.4 L248.8 112.4 L251.2 116.6 L253.6 121 L256 125.7 L258.4 130.5 L260.8 135.7 L263.2 141.1 L265.6 146.9 L268 153 L270.4 159.7 L272.8 166.8 L275.2 174.8 L275.7 176.5 L276.2 178.2 L276.6 180.1 L277.1 181.9 L277.6 183.9 L278.1 185.9 L278.6 188.1 L279 190.4 L279.5 192.9 L280 196"/>
  <circle class="curve-dot" cx="280" cy="196" r="4"/>
  <text class="fig-text" x="272" y="188" text-anchor="end">14, 0</text>
  <circle class="curve-dot" cx="160" cy="46" r="4"/>
  <text class="fig-text" x="160" y="37" text-anchor="middle">7, 7</text>
  <circle class="curve-dot" cx="194.3" cy="55" r="4"/>
  <text class="fig-text" x="206.3" y="57" text-anchor="start">9, 5</text>
  <circle class="curve-dot" cx="220" cy="74.3" r="4"/>
  <text class="fig-text" x="229" y="76.3" text-anchor="start">3, 1</text>
  <text class="fig-note" x="12" y="18" text-anchor="start">entropy in bits</text>
  <text class="fig-note" x="160" y="232" text-anchor="middle">share of the positive class</text>
</svg>
```

```html figure=four
<svg viewBox="0 0 300 182" role="img" aria-label="Shares of four classes A to D. Even: 0.25 each, entropy 2 bits. Uneven: 0.7, 0.1, 0.1 and 0.1, entropy 1.357 bits.">
  <style>.four-bar { fill: var(--muted); } .four-top { fill: var(--accent); }</style>
  <text class="fig-text" x="76" y="18" text-anchor="middle">even</text>
  <rect class="four-bar" x="20" y="103.5" width="24" height="32.5" data-value="0.25" data-dim="h"/>
  <text class="fig-note" x="32" y="151" text-anchor="middle">A</text>
  <rect class="four-bar" x="49" y="103.5" width="24" height="32.5" data-value="0.25" data-dim="h"/>
  <text class="fig-note" x="61" y="151" text-anchor="middle">B</text>
  <rect class="four-bar" x="78" y="103.5" width="24" height="32.5" data-value="0.25" data-dim="h"/>
  <text class="fig-note" x="90" y="151" text-anchor="middle">C</text>
  <rect class="four-bar" x="107" y="103.5" width="24" height="32.5" data-value="0.25" data-dim="h"/>
  <text class="fig-note" x="119" y="151" text-anchor="middle">D</text>
  <line class="fig-line" x1="16" y1="136" x2="136" y2="136"/>
  <text class="fig-note" x="76" y="95.5" text-anchor="middle">0.25 each</text>
  <text class="fig-text" x="76" y="172" text-anchor="middle">2 bits</text>
  <text class="fig-text" x="220" y="18" text-anchor="middle">uneven</text>
  <rect class="four-top" x="164" y="45" width="24" height="91" data-value="0.7" data-dim="h"/>
  <text class="fig-note" x="176" y="151" text-anchor="middle">A</text>
  <rect class="four-bar" x="193" y="123" width="24" height="13" data-value="0.1" data-dim="h"/>
  <text class="fig-note" x="205" y="151" text-anchor="middle">B</text>
  <rect class="four-bar" x="222" y="123" width="24" height="13" data-value="0.1" data-dim="h"/>
  <text class="fig-note" x="234" y="151" text-anchor="middle">C</text>
  <rect class="four-bar" x="251" y="123" width="24" height="13" data-value="0.1" data-dim="h"/>
  <text class="fig-note" x="263" y="151" text-anchor="middle">D</text>
  <line class="fig-line" x1="160" y1="136" x2="280" y2="136"/>
  <text class="fig-note" x="176" y="39" text-anchor="middle">0.7</text>
  <text class="fig-note" x="234.5" y="115" text-anchor="middle">0.1 each</text>
  <text class="fig-text" x="220" y="172" text-anchor="middle">1.357 bits</text>
</svg>
```
