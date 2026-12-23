## Figures

```html figure=fiverows
<svg viewBox="0 0 300 198" role="img" aria-label="Five rows, 2 Yes and 3 No, split by the column x1, which has the values 1 to 5. Each value gets a branch with one row: Yes, No, Yes, No, No. Every group is pure.">
  <style>.fiverows-yes { fill: var(--accent); stroke: var(--accent); } .fiverows-no { fill: var(--bg); stroke: var(--fg); }</style>
  <line class="fig-line" x1="150" y1="34" x2="30" y2="84"/>
  <line class="fig-line" x1="150" y1="34" x2="90" y2="84"/>
  <line class="fig-line" x1="150" y1="34" x2="150" y2="84"/>
  <line class="fig-line" x1="150" y1="34" x2="210" y2="84"/>
  <line class="fig-line" x1="150" y1="34" x2="270" y2="84"/>
  <rect class="fig-box" x="135.4" y="10" width="29.2" height="24" rx="3"/>
  <text class="fig-text" x="150" y="26" text-anchor="middle">x1</text>
  <text class="fig-note" x="228" y="26" text-anchor="middle">2 Yes, 3 No</text>
  <rect class="fig-box" x="8" y="84" width="44" height="48" rx="8"/>
  <path class="fiverows-yes" d="M30 95 l5 9 h-10 z"/>
  <text class="fig-note" x="30" y="122" text-anchor="middle">Yes</text>
  <text class="fig-note" x="30" y="148" text-anchor="middle">1</text>
  <rect class="fig-box" x="68" y="84" width="44" height="48" rx="8"/>
  <rect class="fiverows-no" x="86" y="96" width="8" height="8"/>
  <text class="fig-note" x="90" y="122" text-anchor="middle">No</text>
  <text class="fig-note" x="90" y="148" text-anchor="middle">2</text>
  <rect class="fig-box" x="128" y="84" width="44" height="48" rx="8"/>
  <path class="fiverows-yes" d="M150 95 l5 9 h-10 z"/>
  <text class="fig-note" x="150" y="122" text-anchor="middle">Yes</text>
  <text class="fig-note" x="150" y="148" text-anchor="middle">3</text>
  <rect class="fig-box" x="188" y="84" width="44" height="48" rx="8"/>
  <rect class="fiverows-no" x="206" y="96" width="8" height="8"/>
  <text class="fig-note" x="210" y="122" text-anchor="middle">No</text>
  <text class="fig-note" x="210" y="148" text-anchor="middle">4</text>
  <rect class="fig-box" x="248" y="84" width="44" height="48" rx="8"/>
  <rect class="fiverows-no" x="266" y="96" width="8" height="8"/>
  <text class="fig-note" x="270" y="122" text-anchor="middle">No</text>
  <text class="fig-note" x="270" y="148" text-anchor="middle">5</text>
  <text class="fig-note" x="150" y="164" text-anchor="middle">value of x1</text>
  <text class="fig-note" x="150" y="188" text-anchor="middle">every entropy is 0</text>
</svg>
```

```html figure=toscale
<svg viewBox="0 0 300 264" role="img" aria-label="The same twenty customers divided by three columns, drawn to scale. Gender: two groups of 10, split information 1. Car Type: groups of 4, 8 and 8, split information 1.522. Customer ID: twenty groups of one, split information 4.322.">
  <style>.toscale-yes { fill: var(--accent); stroke: var(--accent); } .toscale-no { fill: var(--bg); stroke: var(--fg); } .toscale-cell { fill: var(--surface); stroke: var(--muted); } .toscale-hot { fill: var(--surface); stroke: var(--muted); }</style>
  <text class="fig-text" x="10" y="18" text-anchor="start">Gender</text>
  <text class="fig-note" x="290" y="18" text-anchor="end">split information 1</text>
  <rect class="toscale-cell" x="18" y="28" width="130" height="26" rx="2"/>
  <path class="toscale-yes" d="M24.5 36 l5 9 h-10 z"/>
  <path class="toscale-yes" d="M37.5 36 l5 9 h-10 z"/>
  <path class="toscale-yes" d="M50.5 36 l5 9 h-10 z"/>
  <path class="toscale-yes" d="M63.5 36 l5 9 h-10 z"/>
  <path class="toscale-yes" d="M76.5 36 l5 9 h-10 z"/>
  <path class="toscale-yes" d="M89.5 36 l5 9 h-10 z"/>
  <rect class="toscale-no" x="98.5" y="37" width="8" height="8"/>
  <rect class="toscale-no" x="111.5" y="37" width="8" height="8"/>
  <rect class="toscale-no" x="124.5" y="37" width="8" height="8"/>
  <rect class="toscale-no" x="137.5" y="37" width="8" height="8"/>
  <text class="fig-note" x="83" y="70" text-anchor="middle">male</text>
  <rect class="toscale-cell" x="152" y="28" width="130" height="26" rx="2"/>
  <path class="toscale-yes" d="M158.5 36 l5 9 h-10 z"/>
  <path class="toscale-yes" d="M171.5 36 l5 9 h-10 z"/>
  <path class="toscale-yes" d="M184.5 36 l5 9 h-10 z"/>
  <path class="toscale-yes" d="M197.5 36 l5 9 h-10 z"/>
  <rect class="toscale-no" x="206.5" y="37" width="8" height="8"/>
  <rect class="toscale-no" x="219.5" y="37" width="8" height="8"/>
  <rect class="toscale-no" x="232.5" y="37" width="8" height="8"/>
  <rect class="toscale-no" x="245.5" y="37" width="8" height="8"/>
  <rect class="toscale-no" x="258.5" y="37" width="8" height="8"/>
  <rect class="toscale-no" x="271.5" y="37" width="8" height="8"/>
  <text class="fig-note" x="217" y="70" text-anchor="middle">female</text>
  <text class="fig-text" x="10" y="98" text-anchor="start">Car Type</text>
  <text class="fig-note" x="290" y="98" text-anchor="end">split information 1.522</text>
  <rect class="toscale-cell" x="16" y="108" width="52" height="26" rx="2"/>
  <path class="toscale-yes" d="M22.5 116 l5 9 h-10 z"/>
  <rect class="toscale-no" x="31.5" y="117" width="8" height="8"/>
  <rect class="toscale-no" x="44.5" y="117" width="8" height="8"/>
  <rect class="toscale-no" x="57.5" y="117" width="8" height="8"/>
  <text class="fig-note" x="42" y="150" text-anchor="middle">family</text>
  <rect class="toscale-cell" x="72" y="108" width="104" height="26" rx="2"/>
  <path class="toscale-yes" d="M78.5 116 l5 9 h-10 z"/>
  <path class="toscale-yes" d="M91.5 116 l5 9 h-10 z"/>
  <path class="toscale-yes" d="M104.5 116 l5 9 h-10 z"/>
  <path class="toscale-yes" d="M117.5 116 l5 9 h-10 z"/>
  <path class="toscale-yes" d="M130.5 116 l5 9 h-10 z"/>
  <path class="toscale-yes" d="M143.5 116 l5 9 h-10 z"/>
  <path class="toscale-yes" d="M156.5 116 l5 9 h-10 z"/>
  <path class="toscale-yes" d="M169.5 116 l5 9 h-10 z"/>
  <text class="fig-note" x="124" y="150" text-anchor="middle">sports</text>
  <rect class="toscale-cell" x="180" y="108" width="104" height="26" rx="2"/>
  <path class="toscale-yes" d="M186.5 116 l5 9 h-10 z"/>
  <rect class="toscale-no" x="195.5" y="117" width="8" height="8"/>
  <rect class="toscale-no" x="208.5" y="117" width="8" height="8"/>
  <rect class="toscale-no" x="221.5" y="117" width="8" height="8"/>
  <rect class="toscale-no" x="234.5" y="117" width="8" height="8"/>
  <rect class="toscale-no" x="247.5" y="117" width="8" height="8"/>
  <rect class="toscale-no" x="260.5" y="117" width="8" height="8"/>
  <rect class="toscale-no" x="273.5" y="117" width="8" height="8"/>
  <text class="fig-note" x="232" y="150" text-anchor="middle">luxury</text>
  <text class="fig-text" x="10" y="178" text-anchor="start">Customer ID</text>
  <text class="fig-note" x="290" y="178" text-anchor="end">split information 4.322</text>
  <rect class="toscale-hot" x="10" y="188" width="14" height="26" rx="2"/>
  <path class="toscale-yes" d="M17 196 l5 9 h-10 z"/>
  <rect class="toscale-hot" x="24" y="188" width="14" height="26" rx="2"/>
  <path class="toscale-yes" d="M31 196 l5 9 h-10 z"/>
  <rect class="toscale-hot" x="38" y="188" width="14" height="26" rx="2"/>
  <path class="toscale-yes" d="M45 196 l5 9 h-10 z"/>
  <rect class="toscale-hot" x="52" y="188" width="14" height="26" rx="2"/>
  <path class="toscale-yes" d="M59 196 l5 9 h-10 z"/>
  <rect class="toscale-hot" x="66" y="188" width="14" height="26" rx="2"/>
  <path class="toscale-yes" d="M73 196 l5 9 h-10 z"/>
  <rect class="toscale-hot" x="80" y="188" width="14" height="26" rx="2"/>
  <path class="toscale-yes" d="M87 196 l5 9 h-10 z"/>
  <rect class="toscale-hot" x="94" y="188" width="14" height="26" rx="2"/>
  <path class="toscale-yes" d="M101 196 l5 9 h-10 z"/>
  <rect class="toscale-hot" x="108" y="188" width="14" height="26" rx="2"/>
  <path class="toscale-yes" d="M115 196 l5 9 h-10 z"/>
  <rect class="toscale-hot" x="122" y="188" width="14" height="26" rx="2"/>
  <path class="toscale-yes" d="M129 196 l5 9 h-10 z"/>
  <rect class="toscale-hot" x="136" y="188" width="14" height="26" rx="2"/>
  <path class="toscale-yes" d="M143 196 l5 9 h-10 z"/>
  <rect class="toscale-hot" x="150" y="188" width="14" height="26" rx="2"/>
  <rect class="toscale-no" x="153" y="197" width="8" height="8"/>
  <rect class="toscale-hot" x="164" y="188" width="14" height="26" rx="2"/>
  <rect class="toscale-no" x="167" y="197" width="8" height="8"/>
  <rect class="toscale-hot" x="178" y="188" width="14" height="26" rx="2"/>
  <rect class="toscale-no" x="181" y="197" width="8" height="8"/>
  <rect class="toscale-hot" x="192" y="188" width="14" height="26" rx="2"/>
  <rect class="toscale-no" x="195" y="197" width="8" height="8"/>
  <rect class="toscale-hot" x="206" y="188" width="14" height="26" rx="2"/>
  <rect class="toscale-no" x="209" y="197" width="8" height="8"/>
  <rect class="toscale-hot" x="220" y="188" width="14" height="26" rx="2"/>
  <rect class="toscale-no" x="223" y="197" width="8" height="8"/>
  <rect class="toscale-hot" x="234" y="188" width="14" height="26" rx="2"/>
  <rect class="toscale-no" x="237" y="197" width="8" height="8"/>
  <rect class="toscale-hot" x="248" y="188" width="14" height="26" rx="2"/>
  <rect class="toscale-no" x="251" y="197" width="8" height="8"/>
  <rect class="toscale-hot" x="262" y="188" width="14" height="26" rx="2"/>
  <rect class="toscale-no" x="265" y="197" width="8" height="8"/>
  <rect class="toscale-hot" x="276" y="188" width="14" height="26" rx="2"/>
  <rect class="toscale-no" x="279" y="197" width="8" height="8"/>
  <text class="fig-note" x="150" y="230" text-anchor="middle">20 groups of one</text>
  <path class="toscale-yes" d="M94 246 l5 9 h-10 z"/>
  <text class="fig-note" x="104" y="255" text-anchor="start">C0</text>
  <rect class="toscale-no" x="166" y="247" width="8" height="8"/>
  <text class="fig-note" x="180" y="255" text-anchor="start">C1</text>
</svg>
```

```html figure=twopicks
<svg viewBox="0 0 300 248" role="img" aria-label="Two bar charts on one scale. Gain: Gender 0.029, Car Type 0.620, Customer ID 1, the highest. Gain ratio: Gender 0.029, Car Type 0.408, the highest, Customer ID 0.231.">
  <style>.twopicks-bar { fill: var(--muted); } .twopicks-top { fill: var(--accent); }</style>
  <text class="fig-text" x="10" y="18" text-anchor="start">gain</text>
  <text class="fig-note" x="90" y="44" text-anchor="end">Gender</text>
  <rect class="twopicks-bar" x="96" y="30" width="4.9" height="20" rx="0" data-value="0.0290" data-dim="w"/>
  <text class="fig-note" x="106.9" y="44" text-anchor="start">0.029</text>
  <text class="fig-note" x="90" y="72" text-anchor="end">Car Type</text>
  <rect class="twopicks-bar" x="96" y="58" width="105.5" height="20" rx="0" data-value="0.6203" data-dim="w"/>
  <text class="fig-note" x="207.5" y="72" text-anchor="start">0.620</text>
  <text class="fig-text" x="90" y="100" text-anchor="end">Customer ID</text>
  <rect class="twopicks-top" x="96" y="86" width="170" height="20" rx="0" data-value="1.0000" data-dim="w"/>
  <text class="fig-text" x="272" y="100" text-anchor="start">1</text>
  <line class="fig-line" x1="96" y1="26" x2="96" y2="110"/>
  <text class="fig-text" x="10" y="142" text-anchor="start">gain ratio</text>
  <text class="fig-note" x="90" y="168" text-anchor="end">Gender</text>
  <rect class="twopicks-bar" x="96" y="154" width="4.9" height="20" rx="0" data-value="0.0290" data-dim="w"/>
  <text class="fig-note" x="106.9" y="168" text-anchor="start">0.029</text>
  <text class="fig-text" x="90" y="196" text-anchor="end">Car Type</text>
  <rect class="twopicks-top" x="96" y="182" width="69.3" height="20" rx="0" data-value="0.4076" data-dim="w"/>
  <text class="fig-text" x="171.3" y="196" text-anchor="start">0.408</text>
  <text class="fig-note" x="90" y="224" text-anchor="end">Customer ID</text>
  <rect class="twopicks-bar" x="96" y="210" width="39.3" height="20" rx="0" data-value="0.2314" data-dim="w"/>
  <text class="fig-note" x="141.3" y="224" text-anchor="start">0.231</text>
  <line class="fig-line" x1="96" y1="150" x2="96" y2="234"/>
</svg>
```

```html figure=stillday
<svg viewBox="0 0 300 174" role="img" aria-label="Gain ratio of five columns on the fourteen tennis days. Day 0.247, Outlook 0.156, Humidity 0.152, Wind 0.049, Temperature 0.019. Day is still the highest.">
  <style>.stillday-bar { fill: var(--muted); } .stillday-top { fill: var(--accent); }</style>
  <text class="fig-text" x="10" y="18" text-anchor="start">gain ratio</text>
  <text class="fig-text" x="90" y="44" text-anchor="end">Day</text>
  <rect class="stillday-top" x="96" y="30" width="148.2" height="20" rx="0" data-value="0.2470" data-dim="w"/>
  <text class="fig-text" x="250.2" y="44" text-anchor="start">0.247</text>
  <text class="fig-note" x="90" y="72" text-anchor="end">Outlook</text>
  <rect class="stillday-bar" x="96" y="58" width="93.9" height="20" rx="0" data-value="0.1564" data-dim="w"/>
  <text class="fig-note" x="195.9" y="72" text-anchor="start">0.156</text>
  <text class="fig-note" x="90" y="100" text-anchor="end">Humidity</text>
  <rect class="stillday-bar" x="96" y="86" width="91.1" height="20" rx="0" data-value="0.1518" data-dim="w"/>
  <text class="fig-note" x="193.1" y="100" text-anchor="start">0.152</text>
  <text class="fig-note" x="90" y="128" text-anchor="end">Wind</text>
  <rect class="stillday-bar" x="96" y="114" width="29.3" height="20" rx="0" data-value="0.0488" data-dim="w"/>
  <text class="fig-note" x="131.3" y="128" text-anchor="start">0.049</text>
  <text class="fig-note" x="90" y="156" text-anchor="end">Temperature</text>
  <rect class="stillday-bar" x="96" y="142" width="11.3" height="20" rx="0" data-value="0.0188" data-dim="w"/>
  <text class="fig-note" x="113.3" y="156" text-anchor="start">0.019</text>
  <line class="fig-line" x1="96" y1="26" x2="96" y2="166"/>
</svg>
```
