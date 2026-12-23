## Figures

```html figure=humidity
<svg viewBox="0 0 300 264" role="img" aria-label="Four rows, three enjoyed and one not, entropy 0.811. Humidity sorts them into Normal, row 1, entropy 0, and High, rows 2, 3 and 4, entropy 0.918. The weighted entropy is 0.689.">
  <style>.humidity-yes { fill: var(--accent); stroke: var(--accent); } .humidity-no { fill: var(--bg); stroke: var(--fg); }</style>
  <path class="humidity-yes" d="M84 9 L89 18 L79 18 z"/>
  <text class="fig-note" x="94" y="18" text-anchor="start">enjoyed</text>
  <rect class="humidity-no" x="166" y="10" width="8" height="8"/>
  <text class="fig-note" x="180" y="18" text-anchor="start">did not</text>
  <line class="fig-line" x1="150" y1="72" x2="150" y2="88"/>
  <line class="fig-line" x1="150" y1="112" x2="70" y2="152"/>
  <line class="fig-line" x1="150" y1="112" x2="210" y2="152"/>
  <rect class="fig-box" x="96" y="30" width="108" height="42" rx="3"/>
  <text class="fig-note" x="111" y="45" text-anchor="middle">1</text>
  <path class="humidity-yes" d="M111 54 L116 63 L106 63 z"/>
  <text class="fig-note" x="137" y="45" text-anchor="middle">2</text>
  <path class="humidity-yes" d="M137 54 L142 63 L132 63 z"/>
  <text class="fig-note" x="163" y="45" text-anchor="middle">3</text>
  <rect class="humidity-no" x="159" y="55" width="8" height="8"/>
  <text class="fig-note" x="189" y="45" text-anchor="middle">4</text>
  <path class="humidity-yes" d="M189 54 L194 63 L184 63 z"/>
  <text class="fig-text" x="214" y="55" text-anchor="start">H = 0.811</text>
  <rect class="fig-box" x="112" y="88" width="76" height="24" rx="3"/>
  <text class="fig-text" x="150" y="104" text-anchor="middle">Humidity?</text>
  <text class="fig-note" x="100" y="132" text-anchor="end">Normal</text>
  <text class="fig-note" x="192" y="132" text-anchor="start">High</text>
  <rect class="fig-box" x="55" y="152" width="30" height="42" rx="3"/>
  <text class="fig-note" x="70" y="167" text-anchor="middle">1</text>
  <path class="humidity-yes" d="M70 176 L75 185 L65 185 z"/>
  <rect class="fig-box" x="169" y="152" width="82" height="42" rx="3"/>
  <text class="fig-note" x="184" y="167" text-anchor="middle">2</text>
  <path class="humidity-yes" d="M184 176 L189 185 L179 185 z"/>
  <text class="fig-note" x="210" y="167" text-anchor="middle">3</text>
  <rect class="humidity-no" x="206" y="177" width="8" height="8"/>
  <text class="fig-note" x="236" y="167" text-anchor="middle">4</text>
  <path class="humidity-yes" d="M236 176 L241 185 L231 185 z"/>
  <text class="fig-text" x="70" y="212" text-anchor="middle">H = 0</text>
  <text class="fig-text" x="210" y="212" text-anchor="middle">H = 0.918</text>
  <text class="fig-note" x="70" y="228" text-anchor="middle">1 of 4 rows</text>
  <text class="fig-note" x="210" y="228" text-anchor="middle">3 of 4 rows</text>
  <text class="fig-text" x="150" y="254" text-anchor="middle">weighted entropy 0.689</text>
</svg>
```

```html figure=weights
<svg viewBox="0 0 300 184" role="img" aria-label="Two groups as bars. Normal is a quarter of the width and has height 0. High is three quarters of the width and 0.918 high. A dashed line at 0.689 marks the average height, the weighted entropy.">
  <style>.weights-bar { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); } .weights-zero { stroke: var(--fg); stroke-width: 3; } .weights-line { stroke: var(--accent); stroke-width: 2; stroke-dasharray: 5 3; }</style>
  <text class="fig-note" x="12" y="18" text-anchor="start">entropy of the group</text>
  <text class="fig-note" x="40" y="144" text-anchor="end">0</text>
  <text class="fig-note" x="40" y="94" text-anchor="end">0.5</text>
  <text class="fig-note" x="40" y="44" text-anchor="end">1</text>
  <rect class="weights-bar" x="103" y="48.2" width="165" height="91.8"/>
  <line class="fig-line" x1="48" y1="36" x2="48" y2="140"/>
  <line class="fig-line" x1="48" y1="140" x2="268" y2="140"/>
  <line class="weights-zero" x1="48" y1="140" x2="103" y2="140"/>
  <line class="weights-line" x1="44" y1="71.1" x2="272" y2="71.1"/>
  <text class="fig-note" x="185.5" y="42.2" text-anchor="middle">0.918</text>
  <text class="fig-text" x="185.5" y="89.1" text-anchor="middle">average 0.689</text>
  <text class="fig-note" x="75.5" y="132" text-anchor="middle">0</text>
  <text class="fig-text" x="75.5" y="158" text-anchor="middle">Normal</text>
  <text class="fig-text" x="185.5" y="158" text-anchor="middle">High</text>
  <text class="fig-note" x="75.5" y="173" text-anchor="middle">1 of 4</text>
  <text class="fig-note" x="185.5" y="173" text-anchor="middle">3 of 4</text>
</svg>
```

```html figure=scores
<svg viewBox="0 0 300 196" role="img" aria-label="Weighted entropy of the five columns, lowest first: Sky 0, AirTemp 0, Forecast 0.5, Humidity 0.689, Wind 0.811. A dashed line marks 0.811, the entropy before any question. Only Wind reaches it.">
  <style>.scores-bar { fill: var(--surface); stroke: var(--muted); } .scores-zero { fill: var(--accent); } .scores-line { stroke: var(--muted); stroke-dasharray: 4 3; }</style>
  <text class="fig-note" x="292" y="18" text-anchor="end">no question: 0.811</text>
  <line class="scores-line" x1="246.3" y1="26" x2="246.3" y2="188"/>
  <line class="fig-line" x1="84" y1="30" x2="84" y2="188"/>
  <text class="fig-text" x="76" y="52" text-anchor="end">Sky</text>
  <circle class="scores-zero" cx="84" cy="48" r="5"/>
  <text class="fig-text" x="96" y="52" text-anchor="start">0, the lowest</text>
  <text class="fig-text" x="76" y="82" text-anchor="end">AirTemp</text>
  <circle class="scores-zero" cx="84" cy="78" r="5"/>
  <text class="fig-text" x="96" y="82" text-anchor="start">0, the lowest</text>
  <text class="fig-text" x="76" y="112" text-anchor="end">Forecast</text>
  <rect class="scores-bar" x="84" y="98" width="100" height="20" data-value="0.5000" data-dim="w"/>
  <text class="fig-text" x="176" y="112" text-anchor="end">0.5</text>
  <text class="fig-text" x="76" y="142" text-anchor="end">Humidity</text>
  <rect class="scores-bar" x="84" y="128" width="137.7" height="20" data-value="0.6887" data-dim="w"/>
  <text class="fig-text" x="213.7" y="142" text-anchor="end">0.689</text>
  <text class="fig-text" x="76" y="172" text-anchor="end">Wind</text>
  <rect class="scores-bar" x="84" y="158" width="162.3" height="20" data-value="0.8113" data-dim="w"/>
  <text class="fig-text" x="238.3" y="172" text-anchor="end">0.811</text>
</svg>
```

```html figure=branch
<svg viewBox="0 0 300 298" role="img" aria-label="A tree with Humidity at the root. Row 1 goes to Normal, pure, Yes. Rows 2, 3 and 4 go to High, entropy 0.918, and are asked about Sky. Sunny holds rows 2 and 4, pure, Yes. Rainy holds row 3, pure, No.">
  <style>.branch-yes { fill: var(--accent); stroke: var(--accent); } .branch-no { fill: var(--bg); stroke: var(--fg); } .branch-on { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="branch-yes" d="M84 9 L89 18 L79 18 z"/>
  <text class="fig-note" x="94" y="18" text-anchor="start">enjoyed</text>
  <rect class="branch-no" x="166" y="10" width="8" height="8"/>
  <text class="fig-note" x="180" y="18" text-anchor="start">did not</text>
  <line class="fig-line" x1="120" y1="54" x2="58" y2="94"/>
  <line class="fig-line" x1="120" y1="54" x2="190" y2="94"/>
  <line class="fig-line" x1="190" y1="136" x2="190" y2="166"/>
  <line class="fig-line" x1="190" y1="190" x2="130" y2="230"/>
  <line class="fig-line" x1="190" y1="190" x2="250" y2="230"/>
  <rect class="fig-box" x="82" y="30" width="76" height="24" rx="3"/>
  <text class="fig-text" x="120" y="46" text-anchor="middle">Humidity?</text>
  <text class="fig-note" x="80" y="74" text-anchor="end">Normal</text>
  <text class="fig-note" x="166" y="74" text-anchor="start">High</text>
  <rect class="fig-box" x="43" y="94" width="30" height="42" rx="3"/>
  <text class="fig-note" x="58" y="109" text-anchor="middle">1</text>
  <path class="branch-yes" d="M58 118 L63 127 L53 127 z"/>
  <rect class="branch-on" x="149" y="94" width="82" height="42" rx="3"/>
  <text class="fig-text" x="164" y="109" text-anchor="middle">2</text>
  <path class="branch-yes" d="M164 118 L169 127 L159 127 z"/>
  <text class="fig-text" x="190" y="109" text-anchor="middle">3</text>
  <rect class="branch-no" x="186" y="119" width="8" height="8"/>
  <text class="fig-text" x="216" y="109" text-anchor="middle">4</text>
  <path class="branch-yes" d="M216 118 L221 127 L211 127 z"/>
  <text class="fig-text" x="58" y="152" text-anchor="middle">pure: Yes</text>
  <text class="fig-text" x="182" y="154" text-anchor="end">H = 0.918</text>
  <rect class="fig-box" x="165" y="166" width="50" height="24" rx="3"/>
  <text class="fig-text" x="190" y="182" text-anchor="middle">Sky?</text>
  <text class="fig-note" x="152" y="210" text-anchor="end">Sunny</text>
  <text class="fig-note" x="230" y="210" text-anchor="start">Rainy</text>
  <rect class="fig-box" x="102" y="230" width="56" height="42" rx="3"/>
  <text class="fig-note" x="117" y="245" text-anchor="middle">2</text>
  <path class="branch-yes" d="M117 254 L122 263 L112 263 z"/>
  <text class="fig-note" x="143" y="245" text-anchor="middle">4</text>
  <path class="branch-yes" d="M143 254 L148 263 L138 263 z"/>
  <rect class="fig-box" x="235" y="230" width="30" height="42" rx="3"/>
  <text class="fig-note" x="250" y="245" text-anchor="middle">3</text>
  <rect class="branch-no" x="246" y="255" width="8" height="8"/>
  <text class="fig-text" x="130" y="288" text-anchor="middle">pure: Yes</text>
  <text class="fig-text" x="250" y="288" text-anchor="middle">pure: No</text>
</svg>
```
