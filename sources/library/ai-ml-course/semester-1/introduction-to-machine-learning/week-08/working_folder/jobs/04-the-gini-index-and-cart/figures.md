## Figures

```html figure=twocurves
<svg viewBox="0 0 300 240" role="img" aria-label="Entropy and the Gini index of a two-class group against the share of Yes. Both are arches, 0 at shares 0 and 1. Entropy peaks at 1 and Gini at 0.5, both at share 0.5. At share 0.3, entropy is 0.881 and Gini is 0.42.">
  <style>.twocurves-h { fill: none; stroke: var(--muted); stroke-width: 2; stroke-dasharray: 5 3; } .twocurves-g { fill: none; stroke: var(--accent); stroke-width: 2; } .twocurves-at { stroke: var(--muted); stroke-dasharray: 2 3; } .twocurves-dot { fill: var(--accent); } .twocurves-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 2; }</style>
  <line class="fig-line" x1="40" y1="196" x2="280" y2="196"/>
  <line class="fig-line" x1="40" y1="37" x2="40" y2="196"/>
  <text class="fig-note" x="32" y="200" text-anchor="end">0</text>
  <text class="fig-note" x="32" y="125" text-anchor="end">0.5</text>
  <text class="fig-note" x="32" y="50" text-anchor="end">1</text>
  <text class="fig-note" x="40" y="214" text-anchor="middle">0</text>
  <text class="fig-note" x="100" y="214" text-anchor="middle">0.25</text>
  <text class="fig-note" x="160" y="214" text-anchor="middle">0.5</text>
  <text class="fig-note" x="220" y="214" text-anchor="middle">0.75</text>
  <text class="fig-note" x="280" y="214" text-anchor="middle">1</text>
  <path class="twocurves-h" d="M40 196 L40.5 192.9 L41.2 189.2 L42.4 183.9 L44 177.7 L48 164.4 L52 153 L56 143 L60 133.9 L64 125.7 L68 118 L72 111 L76 104.5 L80 98.5 L84 92.9 L88 87.7 L92 82.9 L96 78.4 L100 74.3 L104 70.5 L108 67 L112 63.8 L116 60.9 L120 58.3 L124 55.9 L128 53.8 L132 51.9 L136 50.4 L140 49 L144 47.9 L148 47.1 L152 46.5 L156 46.1 L160 46 L164 46.1 L168 46.5 L172 47.1 L176 47.9 L180 49 L184 50.4 L188 51.9 L192 53.8 L196 55.9 L200 58.3 L204 60.9 L208 63.8 L212 67 L216 70.5 L220 74.3 L224 78.4 L228 82.9 L232 87.7 L236 92.9 L240 98.5 L244 104.5 L248 111 L252 118 L256 125.7 L260 133.9 L264 143 L268 153 L272 164.4 L276 177.7 L277.6 183.9 L278.8 189.2 L279.5 192.9 L280 196"/>
  <path class="twocurves-g" d="M40 196 L40.5 195.4 L41.2 194.5 L42.4 193 L44 191.1 L48 186.3 L52 181.8 L56 177.3 L60 173.1 L64 169 L68 165.1 L72 161.3 L76 157.8 L80 154.3 L84 151.1 L88 148 L92 145.1 L96 142.3 L100 139.8 L104 137.3 L108 135.1 L112 133 L116 131.1 L120 129.3 L124 127.8 L128 126.3 L132 125.1 L136 124 L140 123.1 L144 122.3 L148 121.7 L152 121.3 L156 121.1 L160 121 L164 121.1 L168 121.3 L172 121.8 L176 122.3 L180 123.1 L184 124 L188 125.1 L192 126.3 L196 127.8 L200 129.3 L204 131.1 L208 133 L212 135.1 L216 137.3 L220 139.8 L224 142.3 L228 145.1 L232 148 L236 151.1 L240 154.3 L244 157.8 L248 161.3 L252 165.1 L256 169 L260 173.1 L264 177.3 L268 181.8 L272 186.3 L276 191.1 L277.6 193 L278.8 194.5 L279.5 195.4 L280 196"/>
  <line class="twocurves-at" x1="112" y1="63.8" x2="112" y2="196"/>
  <circle class="twocurves-ring" cx="112" cy="63.8" r="4"/>
  <circle class="twocurves-dot" cx="112" cy="133" r="4"/>
  <text class="fig-note" x="102" y="59.8" text-anchor="end">0.881</text>
  <text class="fig-text" x="121" y="149" text-anchor="start">0.42</text>
  <text class="fig-note" x="160" y="36" text-anchor="middle">entropy</text>
  <text class="fig-text" x="160" y="113" text-anchor="middle">Gini index</text>
  <text class="fig-note" x="160" y="232" text-anchor="middle">share of Yes</text>
</svg>
```

```html figure=ownersplit
<svg viewBox="0 0 300 252" role="img" aria-label="Ten rows, 3 default and 7 not, Gini 0.42, split by Home Owner. Owners: 3 rows, none default, Gini 0, weight 3/10. Others: 7 rows, 3 default and 4 not, Gini 0.490, weight 7/10. Weighted Gini 0.343.">
  <style>.ownersplit-yes { fill: var(--accent); stroke: var(--accent); } .ownersplit-no { fill: var(--bg); stroke: var(--fg); }</style>
  <line class="fig-line" x1="150" y1="64" x2="66" y2="122"/>
  <line class="fig-line" x1="150" y1="64" x2="222" y2="122"/>
  <rect class="fig-box" x="80" y="28" width="140" height="36" rx="3"/>
  <text class="fig-note" x="150" y="18" text-anchor="middle">all ten rows</text>
  <path class="ownersplit-yes" d="M91.5 41 l5 9 h-10 z"/>
  <path class="ownersplit-yes" d="M104.5 41 l5 9 h-10 z"/>
  <path class="ownersplit-yes" d="M117.5 41 l5 9 h-10 z"/>
  <rect class="ownersplit-no" x="126.5" y="42" width="8" height="8"/>
  <rect class="ownersplit-no" x="139.5" y="42" width="8" height="8"/>
  <rect class="ownersplit-no" x="152.5" y="42" width="8" height="8"/>
  <rect class="ownersplit-no" x="165.5" y="42" width="8" height="8"/>
  <rect class="ownersplit-no" x="178.5" y="42" width="8" height="8"/>
  <rect class="ownersplit-no" x="191.5" y="42" width="8" height="8"/>
  <rect class="ownersplit-no" x="204.5" y="42" width="8" height="8"/>
  <text class="fig-text" x="228" y="50" text-anchor="start">0.42</text>
  <text class="fig-note" x="96" y="90" text-anchor="end">owner: yes</text>
  <text class="fig-note" x="200" y="90" text-anchor="start">owner: no</text>
  <rect class="fig-box" x="36" y="122" width="60" height="36" rx="3"/>
  <rect class="fig-box" x="167" y="122" width="110" height="36" rx="3"/>
  <rect class="ownersplit-no" x="49" y="136" width="8" height="8"/>
  <rect class="ownersplit-no" x="62" y="136" width="8" height="8"/>
  <rect class="ownersplit-no" x="75" y="136" width="8" height="8"/>
  <path class="ownersplit-yes" d="M183 135 l5 9 h-10 z"/>
  <path class="ownersplit-yes" d="M196 135 l5 9 h-10 z"/>
  <path class="ownersplit-yes" d="M209 135 l5 9 h-10 z"/>
  <rect class="ownersplit-no" x="218" y="136" width="8" height="8"/>
  <rect class="ownersplit-no" x="231" y="136" width="8" height="8"/>
  <rect class="ownersplit-no" x="244" y="136" width="8" height="8"/>
  <rect class="ownersplit-no" x="257" y="136" width="8" height="8"/>
  <text class="fig-text" x="66" y="176" text-anchor="middle">Gini 0</text>
  <text class="fig-text" x="222" y="176" text-anchor="middle">Gini 0.490</text>
  <text class="fig-note" x="66" y="192" text-anchor="middle">weight 3/10</text>
  <text class="fig-note" x="222" y="192" text-anchor="middle">weight 7/10</text>
  <text class="fig-text" x="150" y="220" text-anchor="middle">weighted Gini 0.343</text>
  <path class="ownersplit-yes" d="M74 234 l5 9 h-10 z"/>
  <text class="fig-note" x="84" y="243" text-anchor="start">default</text>
  <rect class="ownersplit-no" x="146" y="235" width="8" height="8"/>
  <text class="fig-note" x="160" y="243" text-anchor="start">no default</text>
</svg>
```

```html figure=ranked
<svg viewBox="0 0 300 216" role="img" aria-label="Five bars of the same length, 0.420, each cut into weighted Gini and gain. Income at 97.5: 0.300 and 0.120. Home Owner: 0.343 and 0.077. Married alone: 0.343 and 0.077. Single alone: 0.400 and 0.020. Divorced alone: 0.400 and 0.020.">
  <style>.ranked-rest { fill: var(--surface); } .ranked-edge { fill: none; stroke: var(--muted); } .ranked-part { fill: var(--muted); } .ranked-top { fill: var(--accent); }</style>
  <text class="fig-note" x="100" y="18" text-anchor="start">still mixed</text>
  <text class="fig-text" x="292" y="18" text-anchor="end">gain</text>
  <text class="fig-text" x="82" y="45" text-anchor="end">Income 97.5</text>
  <rect class="ranked-rest" x="88" y="30" width="120" height="22" rx="0" data-value="0.3000" data-dim="w"/>
  <rect class="ranked-top" x="208" y="30" width="48" height="22" rx="0" data-value="0.1200" data-dim="w"/>
  <rect class="ranked-edge" x="88" y="30" width="168" height="22" rx="0"/>
  <text class="fig-text" x="96" y="45" text-anchor="start">0.300</text>
  <text class="fig-text" x="294" y="45" text-anchor="end">0.120</text>
  <text class="fig-note" x="82" y="75" text-anchor="end">Home Owner</text>
  <rect class="ranked-rest" x="88" y="60" width="137.1" height="22" rx="0" data-value="0.3429" data-dim="w"/>
  <rect class="ranked-part" x="225.1" y="60" width="30.9" height="22" rx="0" data-value="0.0771" data-dim="w"/>
  <rect class="ranked-edge" x="88" y="60" width="168" height="22" rx="0"/>
  <text class="fig-note" x="96" y="75" text-anchor="start">0.343</text>
  <text class="fig-note" x="294" y="75" text-anchor="end">0.077</text>
  <text class="fig-note" x="82" y="105" text-anchor="end">Married</text>
  <rect class="ranked-rest" x="88" y="90" width="137.1" height="22" rx="0" data-value="0.3429" data-dim="w"/>
  <rect class="ranked-part" x="225.1" y="90" width="30.9" height="22" rx="0" data-value="0.0771" data-dim="w"/>
  <rect class="ranked-edge" x="88" y="90" width="168" height="22" rx="0"/>
  <text class="fig-note" x="96" y="105" text-anchor="start">0.343</text>
  <text class="fig-note" x="294" y="105" text-anchor="end">0.077</text>
  <text class="fig-note" x="82" y="135" text-anchor="end">Single</text>
  <rect class="ranked-rest" x="88" y="120" width="160" height="22" rx="0" data-value="0.4000" data-dim="w"/>
  <rect class="ranked-part" x="248" y="120" width="8" height="22" rx="0" data-value="0.0200" data-dim="w"/>
  <rect class="ranked-edge" x="88" y="120" width="168" height="22" rx="0"/>
  <text class="fig-note" x="96" y="135" text-anchor="start">0.400</text>
  <text class="fig-note" x="294" y="135" text-anchor="end">0.020</text>
  <text class="fig-note" x="82" y="165" text-anchor="end">Divorced</text>
  <rect class="ranked-rest" x="88" y="150" width="160" height="22" rx="0" data-value="0.4000" data-dim="w"/>
  <rect class="ranked-part" x="248" y="150" width="8" height="22" rx="0" data-value="0.0200" data-dim="w"/>
  <rect class="ranked-edge" x="88" y="150" width="168" height="22" rx="0"/>
  <text class="fig-note" x="96" y="165" text-anchor="start">0.400</text>
  <text class="fig-note" x="294" y="165" text-anchor="end">0.020</text>
  <line class="fig-line" x1="88" y1="188" x2="256" y2="188"/>
  <line class="fig-line" x1="88" y1="183" x2="88" y2="193"/>
  <line class="fig-line" x1="256" y1="183" x2="256" y2="193"/>
  <text class="fig-note" x="172" y="206" text-anchor="middle">0.420 before any split</text>
</svg>
```

```html figure=band
<svg viewBox="0 0 300 330" role="img" aria-label="The finished CART tree. First question: income below 97.5? No leads to the leaf No, 4 rows. Yes leads to: income below 80? Yes gives the leaf No, 3 rows. No gives the leaf Yes, 3 rows. Below the tree, the ten incomes in order, with the band from 80 to 97.5 shaded: it holds 85, 90 and 95, the three defaults.">
  <style>.band-yes { fill: var(--accent); stroke: var(--accent); } .band-no { fill: var(--bg); stroke: var(--fg); } .band-hot { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); } .band-cut { stroke: var(--accent); stroke-width: 2; stroke-dasharray: 5 3; }</style>
  <line class="fig-line" x1="180" y1="32" x2="96" y2="82"/>
  <line class="fig-line" x1="180" y1="32" x2="256" y2="82"/>
  <line class="fig-line" x1="96" y1="106" x2="48" y2="152"/>
  <line class="fig-line" x1="96" y1="106" x2="146" y2="152"/>
  <rect class="fig-box" x="112.6" y="8" width="134.8" height="24" rx="3"/>
  <text class="fig-text" x="180" y="24" text-anchor="middle">Income below 97.5?</text>
  <rect class="fig-box" x="35.2" y="82" width="121.6" height="24" rx="3"/>
  <text class="fig-text" x="96" y="98" text-anchor="middle">Income below 80?</text>
  <rect class="fig-box" x="232" y="82" width="48" height="24" rx="12"/>
  <text class="fig-text" x="256" y="98" text-anchor="middle">No</text>
  <rect class="fig-box" x="24" y="152" width="48" height="24" rx="12"/>
  <text class="fig-text" x="48" y="168" text-anchor="middle">No</text>
  <rect class="band-hot" x="122" y="152" width="48" height="24" rx="12"/>
  <text class="fig-text" x="146" y="168" text-anchor="middle">Yes</text>
  <text class="fig-note" x="128" y="54" text-anchor="end">yes</text>
  <text class="fig-note" x="230" y="54" text-anchor="start">no</text>
  <text class="fig-note" x="62" y="130" text-anchor="end">yes</text>
  <text class="fig-note" x="132" y="130" text-anchor="start">no</text>
  <text class="fig-note" x="256" y="122" text-anchor="middle">4 rows</text>
  <text class="fig-note" x="48" y="192" text-anchor="middle">3 rows</text>
  <text class="fig-note" x="146" y="192" text-anchor="middle">3 rows</text>
  <rect class="band-hot" x="95" y="216" width="78" height="40" rx="0"/>
  <line class="fig-line" x1="14" y1="236" x2="280" y2="236"/>
  <line class="band-cut" x1="95" y1="212" x2="95" y2="260"/>
  <line class="band-cut" x1="173" y1="212" x2="173" y2="260"/>
  <rect class="band-no" x="26" y="232" width="8" height="8"/>
  <text class="fig-note" x="30" y="284" text-anchor="middle">60</text>
  <rect class="band-no" x="52" y="232" width="8" height="8"/>
  <text class="fig-note" x="56" y="298" text-anchor="middle">70</text>
  <rect class="band-no" x="78" y="232" width="8" height="8"/>
  <text class="fig-note" x="82" y="284" text-anchor="middle">75</text>
  <path class="band-yes" d="M108 231 l5 9 h-10 z"/>
  <text class="fig-note" x="108" y="298" text-anchor="middle">85</text>
  <path class="band-yes" d="M134 231 l5 9 h-10 z"/>
  <text class="fig-note" x="134" y="284" text-anchor="middle">90</text>
  <path class="band-yes" d="M160 231 l5 9 h-10 z"/>
  <text class="fig-note" x="160" y="298" text-anchor="middle">95</text>
  <rect class="band-no" x="182" y="232" width="8" height="8"/>
  <text class="fig-note" x="186" y="284" text-anchor="middle">100</text>
  <rect class="band-no" x="208" y="232" width="8" height="8"/>
  <text class="fig-note" x="212" y="298" text-anchor="middle">120</text>
  <rect class="band-no" x="234" y="232" width="8" height="8"/>
  <text class="fig-note" x="238" y="284" text-anchor="middle">125</text>
  <rect class="band-no" x="260" y="232" width="8" height="8"/>
  <text class="fig-note" x="264" y="298" text-anchor="middle">220</text>
  <text class="fig-text" x="90" y="226" text-anchor="end">80</text>
  <text class="fig-text" x="178" y="226" text-anchor="start">97.5</text>
  <path class="band-yes" d="M74 312 l5 9 h-10 z"/>
  <text class="fig-note" x="84" y="321" text-anchor="start">default</text>
  <rect class="band-no" x="146" y="313" width="8" height="8"/>
  <text class="fig-note" x="160" y="321" text-anchor="start">no default</text>
</svg>
```
