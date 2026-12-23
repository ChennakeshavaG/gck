## Figures

```html figure=iid-draws
<svg viewBox="0 0 300 236" role="img" aria-label="One box on the left, one distribution D, with an arrow to each of three boxes on the right: training rows, test rows, and new rows met later in use. Each row is drawn separately from D. The test rows score 92 percent; the question is whether the new rows will too.">
  <style>.iid-draws-dot { fill: var(--muted); }</style>
  <defs>
    <marker id="iid-draws-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker>
  </defs>
  <rect class="fig-box fig-focus" id="iid-draws-d" x="8" y="66" width="96" height="88" rx="4"/>
  <text class="fig-note" x="56" y="98" text-anchor="middle">one</text>
  <text class="fig-text" x="56" y="114" text-anchor="middle">distribution</text>
  <text class="fig-text" x="56" y="130" text-anchor="middle">D</text>
  <text class="fig-note" x="8" y="176">each row drawn</text>
  <text class="fig-note" x="8" y="190">separately</text>
  <rect class="fig-box" id="iid-draws-training" x="144" y="8" width="148" height="40" rx="4"/>
  <text class="fig-text" x="152" y="32">training</text>
  <g data-count="6">
    <circle class="iid-draws-dot" data-item cx="220" cy="28" r="3.5"/>
    <circle class="iid-draws-dot" data-item cx="232" cy="28" r="3.5"/>
    <circle class="iid-draws-dot" data-item cx="244" cy="28" r="3.5"/>
    <circle class="iid-draws-dot" data-item cx="256" cy="28" r="3.5"/>
    <circle class="iid-draws-dot" data-item cx="268" cy="28" r="3.5"/>
    <circle class="iid-draws-dot" data-item cx="280" cy="28" r="3.5"/>
  </g>
  <path class="fig-line" d="M104 92 L144 28" marker-end="url(#iid-draws-arrow)" data-to="iid-draws-training"/>
  <rect class="fig-box" id="iid-draws-test" x="144" y="94" width="148" height="40" rx="4"/>
  <text class="fig-text" x="152" y="118">test</text>
  <g data-count="4">
    <circle class="iid-draws-dot" data-item cx="244" cy="114" r="3.5"/>
    <circle class="iid-draws-dot" data-item cx="256" cy="114" r="3.5"/>
    <circle class="iid-draws-dot" data-item cx="268" cy="114" r="3.5"/>
    <circle class="iid-draws-dot" data-item cx="280" cy="114" r="3.5"/>
  </g>
  <path class="fig-line" d="M104 110 L144 114" marker-end="url(#iid-draws-arrow)" data-to="iid-draws-test"/>
  <rect class="fig-box" id="iid-draws-new" x="144" y="180" width="148" height="40" rx="4"/>
  <text class="fig-text" x="152" y="204">new rows</text>
  <g data-count="3">
    <circle class="iid-draws-dot" data-item cx="256" cy="200" r="3.5"/>
    <circle class="iid-draws-dot" data-item cx="268" cy="200" r="3.5"/>
    <circle class="iid-draws-dot" data-item cx="280" cy="200" r="3.5"/>
  </g>
  <path class="fig-line" d="M104 128 L144 200" marker-end="url(#iid-draws-arrow)" data-to="iid-draws-new"/>
  <text class="fig-note" x="292" y="150" text-anchor="end">92% right</text>
  <text class="fig-note" x="292" y="230" text-anchor="end">92% in use too?</text>
</svg>
```

```html figure=iid-dist
<svg viewBox="0 0 300 160" role="img" aria-label="Two bar charts on one scale. A fair die: six equal bars, a chance of 1 in 6 for each face. Adult weights in a city, in a rough made-up shape, in bands of 10 kg from 40 to 110: 3, 16, 31, 27, 14, 6 and 3 percent, most near the average of about 71 kg, with a longer tail on the heavy side.">
  <style>.iid-dist-bar { fill: var(--muted); }</style>
  <text class="fig-text" x="8" y="14">a fair die</text>
  <text class="fig-note" x="70.5" y="69.59" text-anchor="middle">1/6 each</text>
  <rect class="iid-dist-bar" x="10" y="77.59" width="16" height="34.41" data-value="16.7" data-dim="h"/>
  <text class="fig-note" x="18" y="128" text-anchor="middle">1</text>
  <rect class="iid-dist-bar" x="31" y="77.59" width="16" height="34.41" data-value="16.7" data-dim="h"/>
  <text class="fig-note" x="39" y="128" text-anchor="middle">2</text>
  <rect class="iid-dist-bar" x="52" y="77.59" width="16" height="34.41" data-value="16.7" data-dim="h"/>
  <text class="fig-note" x="60" y="128" text-anchor="middle">3</text>
  <rect class="iid-dist-bar" x="73" y="77.59" width="16" height="34.41" data-value="16.7" data-dim="h"/>
  <text class="fig-note" x="81" y="128" text-anchor="middle">4</text>
  <rect class="iid-dist-bar" x="94" y="77.59" width="16" height="34.41" data-value="16.7" data-dim="h"/>
  <text class="fig-note" x="102" y="128" text-anchor="middle">5</text>
  <rect class="iid-dist-bar" x="115" y="77.59" width="16" height="34.41" data-value="16.7" data-dim="h"/>
  <text class="fig-note" x="123" y="128" text-anchor="middle">6</text>
  <text class="fig-note" x="70.5" y="144" text-anchor="middle">face</text>
  <path class="fig-line" d="M8 112 H134"/>
  <text class="fig-text" x="164" y="14">adult weights</text>
  <rect class="iid-dist-bar" x="166" y="105.81" width="14" height="6.19" data-value="3" data-dim="h"/>
  <rect class="iid-dist-bar" x="184" y="78.97" width="14" height="33.03" data-value="16" data-dim="h"/>
  <rect class="iid-dist-bar" x="202" y="48" width="14" height="64" data-value="31" data-dim="h"/>
  <rect class="iid-dist-bar" x="220" y="56.26" width="14" height="55.74" data-value="27" data-dim="h"/>
  <rect class="iid-dist-bar" x="238" y="83.1" width="14" height="28.9" data-value="14" data-dim="h"/>
  <rect class="iid-dist-bar" x="256" y="99.61" width="14" height="12.39" data-value="6" data-dim="h"/>
  <rect class="iid-dist-bar" x="274" y="105.81" width="14" height="6.19" data-value="3" data-dim="h"/>
  <path class="fig-line" d="M162 112 H292"/>
  <path class="fig-line" d="M164 112 V116"/>
  <text class="fig-note" x="164" y="128" text-anchor="middle">40</text>
  <path class="fig-line" d="M218 112 V116"/>
  <text class="fig-note" x="218" y="128" text-anchor="middle">70</text>
  <path class="fig-line" d="M272 112 V116"/>
  <text class="fig-note" x="272" y="128" text-anchor="middle">100</text>
  <text class="fig-note" x="227" y="144" text-anchor="middle">kg</text>
  <text class="fig-note" x="220" y="34" text-anchor="middle">most near average</text>
</svg>
```

```html figure=iid-dice
<svg viewBox="0 0 300 200" role="img" aria-label="A 6 by 6 grid of the 36 pairs of two rolls of a die, first roll across, second roll down. The column where the first roll is 6 is outlined: 6 cells, of which one, both rolls 6, is filled. So after a 6 the chance of a 6 is still 1 in 6, and two sixes are 1 pair in 36.">
  <style>.iid-dice-hit { fill: var(--accent); }</style>
  <text class="fig-note" x="136" y="14" text-anchor="middle">first roll</text>
  <text class="fig-note" x="81" y="32" text-anchor="middle">1</text>
  <text class="fig-note" x="62" y="55" text-anchor="end">1</text>
  <text class="fig-note" x="103" y="32" text-anchor="middle">2</text>
  <text class="fig-note" x="62" y="77" text-anchor="end">2</text>
  <text class="fig-note" x="125" y="32" text-anchor="middle">3</text>
  <text class="fig-note" x="62" y="99" text-anchor="end">3</text>
  <text class="fig-note" x="147" y="32" text-anchor="middle">4</text>
  <text class="fig-note" x="62" y="121" text-anchor="end">4</text>
  <text class="fig-note" x="169" y="32" text-anchor="middle">5</text>
  <text class="fig-note" x="62" y="143" text-anchor="end">5</text>
  <text class="fig-note" x="191" y="32" text-anchor="middle">6</text>
  <text class="fig-note" x="62" y="165" text-anchor="end">6</text>
  <text class="fig-note" x="8" y="88">second</text>
  <text class="fig-note" x="8" y="102">roll</text>
  <g data-count="36">
    <rect class="fig-box" data-item x="72" y="42" width="18" height="18"/>
    <rect class="fig-box" data-item x="94" y="42" width="18" height="18"/>
    <rect class="fig-box" data-item x="116" y="42" width="18" height="18"/>
    <rect class="fig-box" data-item x="138" y="42" width="18" height="18"/>
    <rect class="fig-box" data-item x="160" y="42" width="18" height="18"/>
    <rect class="fig-box" data-item x="182" y="42" width="18" height="18"/>
    <rect class="fig-box" data-item x="72" y="64" width="18" height="18"/>
    <rect class="fig-box" data-item x="94" y="64" width="18" height="18"/>
    <rect class="fig-box" data-item x="116" y="64" width="18" height="18"/>
    <rect class="fig-box" data-item x="138" y="64" width="18" height="18"/>
    <rect class="fig-box" data-item x="160" y="64" width="18" height="18"/>
    <rect class="fig-box" data-item x="182" y="64" width="18" height="18"/>
    <rect class="fig-box" data-item x="72" y="86" width="18" height="18"/>
    <rect class="fig-box" data-item x="94" y="86" width="18" height="18"/>
    <rect class="fig-box" data-item x="116" y="86" width="18" height="18"/>
    <rect class="fig-box" data-item x="138" y="86" width="18" height="18"/>
    <rect class="fig-box" data-item x="160" y="86" width="18" height="18"/>
    <rect class="fig-box" data-item x="182" y="86" width="18" height="18"/>
    <rect class="fig-box" data-item x="72" y="108" width="18" height="18"/>
    <rect class="fig-box" data-item x="94" y="108" width="18" height="18"/>
    <rect class="fig-box" data-item x="116" y="108" width="18" height="18"/>
    <rect class="fig-box" data-item x="138" y="108" width="18" height="18"/>
    <rect class="fig-box" data-item x="160" y="108" width="18" height="18"/>
    <rect class="fig-box" data-item x="182" y="108" width="18" height="18"/>
    <rect class="fig-box" data-item x="72" y="130" width="18" height="18"/>
    <rect class="fig-box" data-item x="94" y="130" width="18" height="18"/>
    <rect class="fig-box" data-item x="116" y="130" width="18" height="18"/>
    <rect class="fig-box" data-item x="138" y="130" width="18" height="18"/>
    <rect class="fig-box" data-item x="160" y="130" width="18" height="18"/>
    <rect class="fig-box" data-item x="182" y="130" width="18" height="18"/>
    <rect class="fig-box" data-item x="72" y="152" width="18" height="18"/>
    <rect class="fig-box" data-item x="94" y="152" width="18" height="18"/>
    <rect class="fig-box" data-item x="116" y="152" width="18" height="18"/>
    <rect class="fig-box" data-item x="138" y="152" width="18" height="18"/>
    <rect class="fig-box" data-item x="160" y="152" width="18" height="18"/>
    <rect class="iid-dice-hit" data-item x="182" y="152" width="18" height="18"/>
  </g>
  <rect class="fig-line fig-focus" x="179" y="39" width="24" height="134" rx="3"/>
  <text class="fig-note" x="212" y="52">first is 6:</text>
  <text class="fig-note" x="212" y="66">6 cells</text>
  <text class="fig-note" x="212" y="110">a 6 next:</text>
  <text class="fig-text" x="212" y="124">1 in 6</text>
  <text class="fig-note" x="212" y="154">both 6:</text>
  <text class="fig-text" x="212" y="168">1 in 36</text>
</svg>
```

```html figure=iid-rows
<svg viewBox="0 0 300 176" role="img" aria-label="Two small tables side by side. Left: one row for each of four patients, P1 to P4, with age and weight in kg; shuffling the rows loses nothing. Right: a share price for days 1 to 4: 100, 103, 101 and 106, with an arrow from each day to the next marked plus 3, minus 2 and plus 5; shuffling these rows loses the changes.">
  <defs>
    <marker id="iid-rows-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker>
    <marker id="iid-rows-on" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path class="iid-rows-head" d="M0 0 L8 4 L0 8 z"/></marker>
  </defs>
  <style>.iid-rows-head { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="14">one per patient</text>
  <rect class="fig-box" x="8" y="24" width="132" height="110"/>
  <path class="fig-line" d="M8 46 H140 M8 68 H140 M8 90 H140 M8 112 H140 M68 24 V134 M104 24 V134"/>
  <text class="fig-note" x="38" y="39" text-anchor="middle">Patient</text>
  <text class="fig-note" x="86" y="39" text-anchor="middle">Age</text>
  <text class="fig-note" x="122" y="39" text-anchor="middle">kg</text>
  <text class="fig-note" x="38" y="61" text-anchor="middle">P1</text>
  <text class="fig-note" x="86" y="61" text-anchor="middle">54</text>
  <text class="fig-note" x="122" y="61" text-anchor="middle">72</text>
  <text class="fig-note" x="38" y="83" text-anchor="middle">P2</text>
  <text class="fig-note" x="86" y="83" text-anchor="middle">31</text>
  <text class="fig-note" x="122" y="83" text-anchor="middle">58</text>
  <text class="fig-note" x="38" y="105" text-anchor="middle">P3</text>
  <text class="fig-note" x="86" y="105" text-anchor="middle">67</text>
  <text class="fig-note" x="122" y="105" text-anchor="middle">81</text>
  <text class="fig-note" x="38" y="127" text-anchor="middle">P4</text>
  <text class="fig-note" x="86" y="127" text-anchor="middle">45</text>
  <text class="fig-note" x="122" y="127" text-anchor="middle">66</text>
  <text class="fig-note" x="8" y="154">shuffle: no loss</text>
  <text class="fig-text" x="160" y="14">day by day</text>
  <rect class="fig-box" x="160" y="24" width="84" height="110"/>
  <path class="fig-line" d="M160 46 H244 M160 68 H244 M160 90 H244 M160 112 H244 M196 24 V134"/>
  <text class="fig-note" x="178" y="39" text-anchor="middle">Day</text>
  <text class="fig-note" x="220" y="39" text-anchor="middle">Price</text>
  <text class="fig-note" x="178" y="61" text-anchor="middle">1</text>
  <text class="fig-note" x="220" y="61" text-anchor="middle">100</text>
  <text class="fig-note" x="178" y="83" text-anchor="middle">2</text>
  <text class="fig-note" x="220" y="83" text-anchor="middle">103</text>
  <text class="fig-note" x="178" y="105" text-anchor="middle">3</text>
  <text class="fig-note" x="220" y="105" text-anchor="middle">101</text>
  <text class="fig-note" x="178" y="127" text-anchor="middle">4</text>
  <text class="fig-note" x="220" y="127" text-anchor="middle">106</text>
  <path class="fig-line fig-focus" d="M248 57 C268 60 268 76 250 79" marker-end="url(#iid-rows-on)"/>
  <text class="fig-text" x="272" y="72">+3</text>
  <path class="fig-line fig-focus" d="M248 79 C268 82 268 98 250 101" marker-end="url(#iid-rows-on)"/>
  <text class="fig-text" x="272" y="94">-2</text>
  <path class="fig-line fig-focus" d="M248 101 C268 104 268 120 250 123" marker-end="url(#iid-rows-on)"/>
  <text class="fig-text" x="272" y="116">+5</text>
  <text class="fig-note" x="160" y="154">shuffle: changes lost</text>
</svg>
```

```html figure=iid-evidence
<svg viewBox="0 0 300 186" role="img" aria-label="Ranges of test scores for a model that gets 90 percent of all new rows right, on an axis from 50 to 100 percent. With 5 independent test rows the score lands between 60 and 100 percent; with 20 rows between 75 and 100; with 200 rows between 85.5 and 94; with 2,000 rows between 88.7 and 91.3. The ranges close in on 90 percent.">
  <style>.iid-evidence-true { stroke-dasharray: 3 3; }</style>
  <path class="fig-line fig-focus iid-evidence-true" d="M247.2 22 V144"/>
  <text class="fig-text" x="247.2" y="14" text-anchor="middle">true 90%</text>
  <path class="fig-line" d="M136.8 44 H284 M136.8 39 V49 M284 39 V49" data-value="40" data-dim="w"/>
  <text class="fig-note" x="8" y="48">5 rows: 60 to 100</text>
  <path class="fig-line" d="M192 74 H284 M192 69 V79 M284 69 V79" data-value="25" data-dim="w"/>
  <text class="fig-note" x="8" y="78">20 rows: 75 to 100</text>
  <path class="fig-line" d="M230.64 104 H261.92 M230.64 99 V109 M261.92 99 V109" data-value="8.5" data-dim="w"/>
  <text class="fig-note" x="8" y="108">200 rows: 85.5 to 94</text>
  <path class="fig-line" d="M242.42 134 H251.98 M242.42 129 V139 M251.98 129 V139" data-value="2.6" data-dim="w"/>
  <text class="fig-note" x="8" y="138">2,000 rows: 88.7 to 91.3</text>
  <path class="fig-line" d="M100 156 H284"/>
  <path class="fig-line" d="M100 156 V160"/>
  <text class="fig-note" x="100" y="172" text-anchor="middle">50</text>
  <path class="fig-line" d="M136.8 156 V160"/>
  <text class="fig-note" x="136.8" y="172" text-anchor="middle">60</text>
  <path class="fig-line" d="M173.6 156 V160"/>
  <text class="fig-note" x="173.6" y="172" text-anchor="middle">70</text>
  <path class="fig-line" d="M210.4 156 V160"/>
  <text class="fig-note" x="210.4" y="172" text-anchor="middle">80</text>
  <path class="fig-line" d="M247.2 156 V160"/>
  <text class="fig-note" x="247.2" y="172" text-anchor="middle">90</text>
  <path class="fig-line" d="M284 156 V160"/>
  <text class="fig-note" x="284" y="172" text-anchor="middle">100</text>
  <text class="fig-note" x="8" y="172">score %</text>
</svg>
```

```html figure=iid-time
<svg viewBox="0 0 300 304" role="img" aria-label="A share price over 16 days, going up and down between 101 and 112, drawn twice. Top, random split: test days 3, 7, 10 and 14 are scattered, and each has training days just before and after it with close prices. Bottom, split by time: days 1 to 12 are training and days 13 to 16, all later, are test; their prices are inside the range of the training days.">
  <style>.iid-time-train { fill: var(--muted); } .iid-time-test { fill: var(--accent); } .iid-time-cut { stroke-dasharray: 3 3; }</style>
  <text class="fig-text" x="8" y="18">random split</text>
  <path class="fig-line" d="M20 70 L37.33 58 L54.67 74 L72 62 L89.33 46 L106.67 54 L124 70 L141.33 82 L158.67 66 L176 50 L193.33 38 L210.67 54 L228 62 L245.33 74 L262.67 58 L280 66"/>
  <circle class="iid-time-train" cx="20" cy="70" r="2.5"/>
  <circle class="iid-time-train" cx="37.33" cy="58" r="2.5"/>
  <circle class="iid-time-test" cx="54.67" cy="74" r="4.5"/>
  <circle class="iid-time-train" cx="72" cy="62" r="2.5"/>
  <circle class="iid-time-train" cx="89.33" cy="46" r="2.5"/>
  <circle class="iid-time-train" cx="106.67" cy="54" r="2.5"/>
  <circle class="iid-time-test" cx="124" cy="70" r="4.5"/>
  <circle class="iid-time-train" cx="141.33" cy="82" r="2.5"/>
  <circle class="iid-time-train" cx="158.67" cy="66" r="2.5"/>
  <circle class="iid-time-test" cx="176" cy="50" r="4.5"/>
  <circle class="iid-time-train" cx="193.33" cy="38" r="2.5"/>
  <circle class="iid-time-train" cx="210.67" cy="54" r="2.5"/>
  <circle class="iid-time-train" cx="228" cy="62" r="2.5"/>
  <circle class="iid-time-test" cx="245.33" cy="74" r="4.5"/>
  <circle class="iid-time-train" cx="262.67" cy="58" r="2.5"/>
  <circle class="iid-time-train" cx="280" cy="66" r="2.5"/>
  <path class="fig-line" d="M20 102 H280"/>
  <path class="fig-line fig-focus" d="M54.67 102 V107"/>
  <path class="fig-line fig-focus" d="M124 102 V107"/>
  <path class="fig-line fig-focus" d="M176 102 V107"/>
  <path class="fig-line fig-focus" d="M245.33 102 V107"/>
  <text class="fig-text" x="8" y="192">split by time</text>
  <path class="fig-line" d="M20 244 L37.33 232 L54.67 248 L72 236 L89.33 220 L106.67 228 L124 244 L141.33 256 L158.67 240 L176 224 L193.33 212 L210.67 228 L228 236 L245.33 248 L262.67 232 L280 240"/>
  <circle class="iid-time-train" cx="20" cy="244" r="2.5"/>
  <circle class="iid-time-train" cx="37.33" cy="232" r="2.5"/>
  <circle class="iid-time-train" cx="54.67" cy="248" r="2.5"/>
  <circle class="iid-time-train" cx="72" cy="236" r="2.5"/>
  <circle class="iid-time-train" cx="89.33" cy="220" r="2.5"/>
  <circle class="iid-time-train" cx="106.67" cy="228" r="2.5"/>
  <circle class="iid-time-train" cx="124" cy="244" r="2.5"/>
  <circle class="iid-time-train" cx="141.33" cy="256" r="2.5"/>
  <circle class="iid-time-train" cx="158.67" cy="240" r="2.5"/>
  <circle class="iid-time-train" cx="176" cy="224" r="2.5"/>
  <circle class="iid-time-train" cx="193.33" cy="212" r="2.5"/>
  <circle class="iid-time-train" cx="210.67" cy="228" r="2.5"/>
  <circle class="iid-time-test" cx="228" cy="236" r="4.5"/>
  <circle class="iid-time-test" cx="245.33" cy="248" r="4.5"/>
  <circle class="iid-time-test" cx="262.67" cy="232" r="4.5"/>
  <circle class="iid-time-test" cx="280" cy="240" r="4.5"/>
  <path class="fig-line" d="M20 276 H280"/>
  <path class="fig-line fig-focus" d="M228 276 V281"/>
  <path class="fig-line fig-focus" d="M245.33 276 V281"/>
  <path class="fig-line fig-focus" d="M262.67 276 V281"/>
  <path class="fig-line fig-focus" d="M280 276 V281"/>
  <text class="fig-note" x="124" y="122" text-anchor="middle">test day</text>
  <text class="fig-note" x="8" y="138">each test day sits between</text>
  <text class="fig-note" x="8" y="152">training days of close price</text>
  <path class="fig-line iid-time-cut" d="M219.33 198 V276"/>
  <text class="fig-note" x="213.33" y="296" text-anchor="end">training: earlier</text>
  <text class="fig-note" x="225.33" y="296">test: later</text>
</svg>
```

```html figure=iid-split
<svg viewBox="0 0 300 184" role="img" aria-label="Ten patients, P1 to P10, with ten visits each, one square per visit; a filled square is a test row. Left, random split of rows: 20 squares filled, scattered, and 9 of the 10 patients have rows in both training and test; only P7 has none in test. Right, split by patient: all ten rows of P4 and of P8 are test, and every other patient is all training.">
  <style>.iid-split-row { fill: none; stroke: var(--muted); } .iid-split-test { fill: var(--accent); stroke: var(--accent); }</style>
  <text class="fig-text" x="90" y="18" text-anchor="middle">random split</text>
  <text class="fig-text" x="226" y="18" text-anchor="middle">by patient</text>
  <text class="fig-note" x="8" y="44.5">P1</text>
  <rect class="iid-split-test" x="36" y="36" width="9" height="9"/>
  <rect class="iid-split-row" x="47" y="36" width="9" height="9"/>
  <rect class="iid-split-row" x="58" y="36" width="9" height="9"/>
  <rect class="iid-split-test" x="69" y="36" width="9" height="9"/>
  <rect class="iid-split-row" x="80" y="36" width="9" height="9"/>
  <rect class="iid-split-row" x="91" y="36" width="9" height="9"/>
  <rect class="iid-split-row" x="102" y="36" width="9" height="9"/>
  <rect class="iid-split-test" x="113" y="36" width="9" height="9"/>
  <rect class="iid-split-row" x="124" y="36" width="9" height="9"/>
  <rect class="iid-split-row" x="135" y="36" width="9" height="9"/>
  <rect class="iid-split-row" x="172" y="36" width="9" height="9"/>
  <rect class="iid-split-row" x="183" y="36" width="9" height="9"/>
  <rect class="iid-split-row" x="194" y="36" width="9" height="9"/>
  <rect class="iid-split-row" x="205" y="36" width="9" height="9"/>
  <rect class="iid-split-row" x="216" y="36" width="9" height="9"/>
  <rect class="iid-split-row" x="227" y="36" width="9" height="9"/>
  <rect class="iid-split-row" x="238" y="36" width="9" height="9"/>
  <rect class="iid-split-row" x="249" y="36" width="9" height="9"/>
  <rect class="iid-split-row" x="260" y="36" width="9" height="9"/>
  <rect class="iid-split-row" x="271" y="36" width="9" height="9"/>
  <text class="fig-note" x="8" y="56.5">P2</text>
  <rect class="iid-split-row" x="36" y="48" width="9" height="9"/>
  <rect class="iid-split-row" x="47" y="48" width="9" height="9"/>
  <rect class="iid-split-row" x="58" y="48" width="9" height="9"/>
  <rect class="iid-split-row" x="69" y="48" width="9" height="9"/>
  <rect class="iid-split-row" x="80" y="48" width="9" height="9"/>
  <rect class="iid-split-test" x="91" y="48" width="9" height="9"/>
  <rect class="iid-split-test" x="102" y="48" width="9" height="9"/>
  <rect class="iid-split-row" x="113" y="48" width="9" height="9"/>
  <rect class="iid-split-row" x="124" y="48" width="9" height="9"/>
  <rect class="iid-split-test" x="135" y="48" width="9" height="9"/>
  <rect class="iid-split-row" x="172" y="48" width="9" height="9"/>
  <rect class="iid-split-row" x="183" y="48" width="9" height="9"/>
  <rect class="iid-split-row" x="194" y="48" width="9" height="9"/>
  <rect class="iid-split-row" x="205" y="48" width="9" height="9"/>
  <rect class="iid-split-row" x="216" y="48" width="9" height="9"/>
  <rect class="iid-split-row" x="227" y="48" width="9" height="9"/>
  <rect class="iid-split-row" x="238" y="48" width="9" height="9"/>
  <rect class="iid-split-row" x="249" y="48" width="9" height="9"/>
  <rect class="iid-split-row" x="260" y="48" width="9" height="9"/>
  <rect class="iid-split-row" x="271" y="48" width="9" height="9"/>
  <text class="fig-note" x="8" y="68.5">P3</text>
  <rect class="iid-split-row" x="36" y="60" width="9" height="9"/>
  <rect class="iid-split-row" x="47" y="60" width="9" height="9"/>
  <rect class="iid-split-row" x="58" y="60" width="9" height="9"/>
  <rect class="iid-split-test" x="69" y="60" width="9" height="9"/>
  <rect class="iid-split-row" x="80" y="60" width="9" height="9"/>
  <rect class="iid-split-row" x="91" y="60" width="9" height="9"/>
  <rect class="iid-split-row" x="102" y="60" width="9" height="9"/>
  <rect class="iid-split-row" x="113" y="60" width="9" height="9"/>
  <rect class="iid-split-row" x="124" y="60" width="9" height="9"/>
  <rect class="iid-split-row" x="135" y="60" width="9" height="9"/>
  <rect class="iid-split-row" x="172" y="60" width="9" height="9"/>
  <rect class="iid-split-row" x="183" y="60" width="9" height="9"/>
  <rect class="iid-split-row" x="194" y="60" width="9" height="9"/>
  <rect class="iid-split-row" x="205" y="60" width="9" height="9"/>
  <rect class="iid-split-row" x="216" y="60" width="9" height="9"/>
  <rect class="iid-split-row" x="227" y="60" width="9" height="9"/>
  <rect class="iid-split-row" x="238" y="60" width="9" height="9"/>
  <rect class="iid-split-row" x="249" y="60" width="9" height="9"/>
  <rect class="iid-split-row" x="260" y="60" width="9" height="9"/>
  <rect class="iid-split-row" x="271" y="60" width="9" height="9"/>
  <text class="fig-note" x="8" y="80.5">P4</text>
  <rect class="iid-split-row" x="36" y="72" width="9" height="9"/>
  <rect class="iid-split-row" x="47" y="72" width="9" height="9"/>
  <rect class="iid-split-row" x="58" y="72" width="9" height="9"/>
  <rect class="iid-split-row" x="69" y="72" width="9" height="9"/>
  <rect class="iid-split-row" x="80" y="72" width="9" height="9"/>
  <rect class="iid-split-row" x="91" y="72" width="9" height="9"/>
  <rect class="iid-split-test" x="102" y="72" width="9" height="9"/>
  <rect class="iid-split-test" x="113" y="72" width="9" height="9"/>
  <rect class="iid-split-test" x="124" y="72" width="9" height="9"/>
  <rect class="iid-split-row" x="135" y="72" width="9" height="9"/>
  <rect class="iid-split-test" x="172" y="72" width="9" height="9"/>
  <rect class="iid-split-test" x="183" y="72" width="9" height="9"/>
  <rect class="iid-split-test" x="194" y="72" width="9" height="9"/>
  <rect class="iid-split-test" x="205" y="72" width="9" height="9"/>
  <rect class="iid-split-test" x="216" y="72" width="9" height="9"/>
  <rect class="iid-split-test" x="227" y="72" width="9" height="9"/>
  <rect class="iid-split-test" x="238" y="72" width="9" height="9"/>
  <rect class="iid-split-test" x="249" y="72" width="9" height="9"/>
  <rect class="iid-split-test" x="260" y="72" width="9" height="9"/>
  <rect class="iid-split-test" x="271" y="72" width="9" height="9"/>
  <text class="fig-note" x="8" y="92.5">P5</text>
  <rect class="iid-split-row" x="36" y="84" width="9" height="9"/>
  <rect class="iid-split-test" x="47" y="84" width="9" height="9"/>
  <rect class="iid-split-row" x="58" y="84" width="9" height="9"/>
  <rect class="iid-split-row" x="69" y="84" width="9" height="9"/>
  <rect class="iid-split-test" x="80" y="84" width="9" height="9"/>
  <rect class="iid-split-row" x="91" y="84" width="9" height="9"/>
  <rect class="iid-split-row" x="102" y="84" width="9" height="9"/>
  <rect class="iid-split-test" x="113" y="84" width="9" height="9"/>
  <rect class="iid-split-test" x="124" y="84" width="9" height="9"/>
  <rect class="iid-split-row" x="135" y="84" width="9" height="9"/>
  <rect class="iid-split-row" x="172" y="84" width="9" height="9"/>
  <rect class="iid-split-row" x="183" y="84" width="9" height="9"/>
  <rect class="iid-split-row" x="194" y="84" width="9" height="9"/>
  <rect class="iid-split-row" x="205" y="84" width="9" height="9"/>
  <rect class="iid-split-row" x="216" y="84" width="9" height="9"/>
  <rect class="iid-split-row" x="227" y="84" width="9" height="9"/>
  <rect class="iid-split-row" x="238" y="84" width="9" height="9"/>
  <rect class="iid-split-row" x="249" y="84" width="9" height="9"/>
  <rect class="iid-split-row" x="260" y="84" width="9" height="9"/>
  <rect class="iid-split-row" x="271" y="84" width="9" height="9"/>
  <text class="fig-note" x="8" y="104.5">P6</text>
  <rect class="iid-split-row" x="36" y="96" width="9" height="9"/>
  <rect class="iid-split-row" x="47" y="96" width="9" height="9"/>
  <rect class="iid-split-row" x="58" y="96" width="9" height="9"/>
  <rect class="iid-split-row" x="69" y="96" width="9" height="9"/>
  <rect class="iid-split-row" x="80" y="96" width="9" height="9"/>
  <rect class="iid-split-row" x="91" y="96" width="9" height="9"/>
  <rect class="iid-split-row" x="102" y="96" width="9" height="9"/>
  <rect class="iid-split-test" x="113" y="96" width="9" height="9"/>
  <rect class="iid-split-row" x="124" y="96" width="9" height="9"/>
  <rect class="iid-split-test" x="135" y="96" width="9" height="9"/>
  <rect class="iid-split-row" x="172" y="96" width="9" height="9"/>
  <rect class="iid-split-row" x="183" y="96" width="9" height="9"/>
  <rect class="iid-split-row" x="194" y="96" width="9" height="9"/>
  <rect class="iid-split-row" x="205" y="96" width="9" height="9"/>
  <rect class="iid-split-row" x="216" y="96" width="9" height="9"/>
  <rect class="iid-split-row" x="227" y="96" width="9" height="9"/>
  <rect class="iid-split-row" x="238" y="96" width="9" height="9"/>
  <rect class="iid-split-row" x="249" y="96" width="9" height="9"/>
  <rect class="iid-split-row" x="260" y="96" width="9" height="9"/>
  <rect class="iid-split-row" x="271" y="96" width="9" height="9"/>
  <text class="fig-note" x="8" y="116.5">P7</text>
  <rect class="iid-split-row" x="36" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="47" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="58" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="69" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="80" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="91" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="102" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="113" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="124" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="135" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="172" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="183" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="194" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="205" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="216" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="227" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="238" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="249" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="260" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="271" y="108" width="9" height="9"/>
  <text class="fig-note" x="8" y="128.5">P8</text>
  <rect class="iid-split-test" x="36" y="120" width="9" height="9"/>
  <rect class="iid-split-row" x="47" y="120" width="9" height="9"/>
  <rect class="iid-split-row" x="58" y="120" width="9" height="9"/>
  <rect class="iid-split-row" x="69" y="120" width="9" height="9"/>
  <rect class="iid-split-row" x="80" y="120" width="9" height="9"/>
  <rect class="iid-split-row" x="91" y="120" width="9" height="9"/>
  <rect class="iid-split-row" x="102" y="120" width="9" height="9"/>
  <rect class="iid-split-row" x="113" y="120" width="9" height="9"/>
  <rect class="iid-split-row" x="124" y="120" width="9" height="9"/>
  <rect class="iid-split-row" x="135" y="120" width="9" height="9"/>
  <rect class="iid-split-test" x="172" y="120" width="9" height="9"/>
  <rect class="iid-split-test" x="183" y="120" width="9" height="9"/>
  <rect class="iid-split-test" x="194" y="120" width="9" height="9"/>
  <rect class="iid-split-test" x="205" y="120" width="9" height="9"/>
  <rect class="iid-split-test" x="216" y="120" width="9" height="9"/>
  <rect class="iid-split-test" x="227" y="120" width="9" height="9"/>
  <rect class="iid-split-test" x="238" y="120" width="9" height="9"/>
  <rect class="iid-split-test" x="249" y="120" width="9" height="9"/>
  <rect class="iid-split-test" x="260" y="120" width="9" height="9"/>
  <rect class="iid-split-test" x="271" y="120" width="9" height="9"/>
  <text class="fig-note" x="8" y="140.5">P9</text>
  <rect class="iid-split-row" x="36" y="132" width="9" height="9"/>
  <rect class="iid-split-row" x="47" y="132" width="9" height="9"/>
  <rect class="iid-split-row" x="58" y="132" width="9" height="9"/>
  <rect class="iid-split-row" x="69" y="132" width="9" height="9"/>
  <rect class="iid-split-row" x="80" y="132" width="9" height="9"/>
  <rect class="iid-split-row" x="91" y="132" width="9" height="9"/>
  <rect class="iid-split-row" x="102" y="132" width="9" height="9"/>
  <rect class="iid-split-row" x="113" y="132" width="9" height="9"/>
  <rect class="iid-split-test" x="124" y="132" width="9" height="9"/>
  <rect class="iid-split-test" x="135" y="132" width="9" height="9"/>
  <rect class="iid-split-row" x="172" y="132" width="9" height="9"/>
  <rect class="iid-split-row" x="183" y="132" width="9" height="9"/>
  <rect class="iid-split-row" x="194" y="132" width="9" height="9"/>
  <rect class="iid-split-row" x="205" y="132" width="9" height="9"/>
  <rect class="iid-split-row" x="216" y="132" width="9" height="9"/>
  <rect class="iid-split-row" x="227" y="132" width="9" height="9"/>
  <rect class="iid-split-row" x="238" y="132" width="9" height="9"/>
  <rect class="iid-split-row" x="249" y="132" width="9" height="9"/>
  <rect class="iid-split-row" x="260" y="132" width="9" height="9"/>
  <rect class="iid-split-row" x="271" y="132" width="9" height="9"/>
  <text class="fig-note" x="8" y="152.5">P10</text>
  <rect class="iid-split-row" x="36" y="144" width="9" height="9"/>
  <rect class="iid-split-row" x="47" y="144" width="9" height="9"/>
  <rect class="iid-split-row" x="58" y="144" width="9" height="9"/>
  <rect class="iid-split-test" x="69" y="144" width="9" height="9"/>
  <rect class="iid-split-row" x="80" y="144" width="9" height="9"/>
  <rect class="iid-split-row" x="91" y="144" width="9" height="9"/>
  <rect class="iid-split-row" x="102" y="144" width="9" height="9"/>
  <rect class="iid-split-row" x="113" y="144" width="9" height="9"/>
  <rect class="iid-split-row" x="124" y="144" width="9" height="9"/>
  <rect class="iid-split-row" x="135" y="144" width="9" height="9"/>
  <rect class="iid-split-row" x="172" y="144" width="9" height="9"/>
  <rect class="iid-split-row" x="183" y="144" width="9" height="9"/>
  <rect class="iid-split-row" x="194" y="144" width="9" height="9"/>
  <rect class="iid-split-row" x="205" y="144" width="9" height="9"/>
  <rect class="iid-split-row" x="216" y="144" width="9" height="9"/>
  <rect class="iid-split-row" x="227" y="144" width="9" height="9"/>
  <rect class="iid-split-row" x="238" y="144" width="9" height="9"/>
  <rect class="iid-split-row" x="249" y="144" width="9" height="9"/>
  <rect class="iid-split-row" x="260" y="144" width="9" height="9"/>
  <rect class="iid-split-row" x="271" y="144" width="9" height="9"/>
  <text class="fig-note" x="90" y="172" text-anchor="middle">9 of 10 on both sides</text>
  <text class="fig-note" x="226" y="172" text-anchor="middle">test patients new</text>
</svg>
```

```html figure=iid-shift
<svg viewBox="0 0 300 214" role="img" aria-label="A scale of tumour size from 10 to 22 mm, with the model's cut-off at 15 mm: below it says benign, above it says malignant. Three patients at hospital B, each measured on scanner A and scanner B. Patient 1, benign: 12 and 14 mm, called benign either way. Patient 2, benign: 14 mm on A, 16 mm on B, so B's size crosses the cut-off and the model calls it malignant, which is wrong. Patient 3, malignant: 18 and 20 mm, called malignant either way. Every benign tumour between 15 and 17 mm on scanner B is flagged.">
  <style>.iid-shift-ok { fill: var(--bg); stroke: var(--fg); } .iid-shift-bad { fill: var(--accent); stroke: var(--accent); } .iid-shift-link { stroke-dasharray: 2 2; }</style>
  <text class="fig-text" x="169.67" y="14" text-anchor="middle">15 mm</text>
  <text class="fig-note" x="163.67" y="32" text-anchor="end">says benign</text>
  <text class="fig-note" x="175.67" y="32">says malignant</text>
  <path class="fig-line fig-focus" d="M169.67 40 V120"/>
  <text class="fig-note" x="8" y="66">scanner A</text>
  <text class="fig-note" x="8" y="112">scanner B</text>
  <path class="fig-line iid-shift-link" d="M120.67 69 L153.33 101"/>
  <rect class="iid-shift-ok" x="116.67" y="58" width="8" height="8"/>
  <rect class="iid-shift-ok" x="149.33" y="104" width="8" height="8"/>
  <text class="fig-note" x="120.67" y="52" text-anchor="middle">1</text>
  <path class="fig-line iid-shift-link" d="M153.33 69 L186 101"/>
  <rect class="iid-shift-ok" x="149.33" y="58" width="8" height="8"/>
  <rect class="iid-shift-bad" x="182" y="104" width="8" height="8"/>
  <text class="fig-note" x="153.33" y="52" text-anchor="middle">2</text>
  <path class="fig-line iid-shift-link" d="M218.67 69 L251.33 101"/>
  <path class="iid-shift-ok" d="M218.67 57 L223.17 66 L214.17 66 z"/>
  <path class="iid-shift-ok" d="M251.33 103 L255.83 112 L246.83 112 z"/>
  <text class="fig-note" x="218.67" y="52" text-anchor="middle">3</text>
  <path class="fig-line fig-focus" d="M169.67 128 H202.33 M169.67 124 V132 M202.33 124 V132" data-value="2" data-dim="w"/>
  <text class="fig-text" x="186" y="146" text-anchor="middle">benign: flagged</text>
  <path class="fig-line" d="M88 168 H284"/>
  <path class="fig-line" d="M88 168 V172"/>
  <text class="fig-note" x="88" y="184" text-anchor="middle">10</text>
  <path class="fig-line" d="M120.67 168 V172"/>
  <text class="fig-note" x="120.67" y="184" text-anchor="middle">12</text>
  <path class="fig-line" d="M153.33 168 V172"/>
  <text class="fig-note" x="153.33" y="184" text-anchor="middle">14</text>
  <path class="fig-line" d="M186 168 V172"/>
  <text class="fig-note" x="186" y="184" text-anchor="middle">16</text>
  <path class="fig-line" d="M218.67 168 V172"/>
  <text class="fig-note" x="218.67" y="184" text-anchor="middle">18</text>
  <path class="fig-line" d="M251.33 168 V172"/>
  <text class="fig-note" x="251.33" y="184" text-anchor="middle">20</text>
  <path class="fig-line" d="M284 168 V172"/>
  <text class="fig-note" x="284" y="184" text-anchor="middle">22</text>
  <text class="fig-note" x="186" y="202" text-anchor="middle">measured size (mm)</text>
</svg>
```

```html figure=iid-genes
<svg viewBox="0 0 300 172" role="img" aria-label="Two scatter plots of the four patients, Gene 1 across from 0 to 10. Left: Gene 4, from 0 to 20, against Gene 1; the four dots lie close to a dashed line where Gene 4 is twice Gene 1. Right: Gene 2, from 0 to 8, against Gene 1; the dots follow no pattern.">
  <style>.iid-genes-dot { fill: var(--fg); } .iid-genes-twice { stroke-dasharray: 3 3; }</style>
  <path class="fig-line" d="M36 28 V124 H136"/>
  <text class="fig-note" x="30" y="32" text-anchor="end">20</text>
  <text class="fig-note" x="30" y="128" text-anchor="end">0</text>
  <text class="fig-note" x="136" y="140" text-anchor="middle">10</text>
  <text class="fig-text" x="36" y="16">Gene 4</text>
  <text class="fig-note" x="86" y="156" text-anchor="middle">Gene 1</text>
  <path class="fig-line fig-focus iid-genes-twice" d="M36 124 L136 28"/>
  <circle class="iid-genes-dot" cx="118" cy="46.72" r="3.5"/>
  <circle class="iid-genes-dot" cx="56" cy="103.84" r="3.5"/>
  <circle class="iid-genes-dot" cx="51" cy="109.6" r="3.5"/>
  <circle class="iid-genes-dot" cx="126" cy="36.16" r="3.5"/>
  <path class="fig-line" d="M184 28 V124 H284"/>
  <text class="fig-note" x="178" y="32" text-anchor="end">8</text>
  <text class="fig-note" x="178" y="128" text-anchor="end">0</text>
  <text class="fig-note" x="284" y="140" text-anchor="middle">10</text>
  <text class="fig-text" x="184" y="16">Gene 2</text>
  <text class="fig-note" x="234" y="156" text-anchor="middle">Gene 1</text>
  <circle class="iid-genes-dot" cx="266" cy="98.8" r="3.5"/>
  <circle class="iid-genes-dot" cx="204" cy="47.2" r="3.5"/>
  <circle class="iid-genes-dot" cx="199" cy="89.2" r="3.5"/>
  <circle class="iid-genes-dot" cx="274" cy="58" r="3.5"/>
</svg>
```

```html figure=iid-two-questions
<svg viewBox="0 0 300 188" role="img" aria-label="On the left, a box for one clinic's patients, with an arrow to each of four rows, P1 to P4: IID asks how the rows were produced, each patient drawn separately. On the right, the rows form a table with columns Gene 1 to Gene 4; the Gene 1 and Gene 4 columns are outlined and joined by an arc marked correlated, a relation between columns.">
  <defs>
    <marker id="iid-two-questions-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker>
  </defs>
  <rect class="fig-box" id="iid-two-questions-clinic" x="8" y="66" width="72" height="88" rx="4"/>
  <text class="fig-note" x="44" y="104" text-anchor="middle">clinic's</text>
  <text class="fig-note" x="44" y="118" text-anchor="middle">patients</text>
  <rect class="fig-box" x="120" y="44" width="172" height="110"/>
  <path class="fig-line" d="M120 66 H292 M120 88 H292 M120 110 H292 M120 132 H292 M148 44 V154 M184 44 V154 M220 44 V154 M256 44 V154"/>
  <text class="fig-note" x="166" y="59" text-anchor="middle">G1</text>
  <text class="fig-note" x="202" y="59" text-anchor="middle">G2</text>
  <text class="fig-note" x="238" y="59" text-anchor="middle">G3</text>
  <text class="fig-note" x="274" y="59" text-anchor="middle">G4</text>
  <text class="fig-note" x="134" y="81" text-anchor="middle">P1</text>
  <path class="fig-line" id="iid-two-questions-a0" d="M80 84 L120 77" marker-end="url(#iid-two-questions-arrow)"/>
  <text class="fig-note" x="134" y="103" text-anchor="middle">P2</text>
  <path class="fig-line" id="iid-two-questions-a1" d="M80 102 L120 99" marker-end="url(#iid-two-questions-arrow)"/>
  <text class="fig-note" x="134" y="125" text-anchor="middle">P3</text>
  <path class="fig-line" id="iid-two-questions-a2" d="M80 120 L120 121" marker-end="url(#iid-two-questions-arrow)"/>
  <text class="fig-note" x="134" y="147" text-anchor="middle">P4</text>
  <path class="fig-line" id="iid-two-questions-a3" d="M80 138 L120 143" marker-end="url(#iid-two-questions-arrow)"/>
  <rect class="fig-line fig-focus" x="148" y="44" width="36" height="110"/>
  <rect class="fig-line fig-focus" x="256" y="44" width="36" height="110"/>
  <path class="fig-line fig-focus" d="M166.0 44 C166.0 22 274.0 22 274.0 44"/>
  <text class="fig-text" x="220" y="14" text-anchor="middle">correlated</text>
  <text class="fig-text" x="8" y="176">drawn separately</text>
</svg>
```

```html figure=iid-point
<svg viewBox="0 0 300 172" role="img" aria-label="A table of three rows, A, B and C, with columns cm and kg: A 160 and 55, B 175 and 80, C 185 and 66. Beside it, cm is the horizontal axis and kg the vertical axis, and each row is a dot at its two values. The cm column is outlined, and so is the cm axis it becomes; row B is outlined, and so is the dot it becomes, at 175 cm and 80 kg.">
  <style>.iid-point-dot { fill: var(--muted); } .iid-point-on { fill: var(--accent); }</style>
  <rect class="fig-box" x="8" y="40" width="104" height="88"/>
  <path class="fig-line" d="M8 62 H112 M8 84 H112 M8 106 H112 M32 40 V128 M72 40 V128"/>
  <rect class="fig-line fig-focus" x="32" y="40" width="40" height="88"/>
  <rect class="fig-line fig-focus" x="8" y="84" width="104" height="22"/>
  <text class="fig-note" x="52" y="55" text-anchor="middle">cm</text>
  <text class="fig-note" x="92" y="55" text-anchor="middle">kg</text>
  <text class="fig-note" x="20" y="77" text-anchor="middle">A</text>
  <text class="fig-note" x="52" y="77" text-anchor="middle">160</text>
  <text class="fig-note" x="92" y="77" text-anchor="middle">55</text>
  <text class="fig-note" x="20" y="99" text-anchor="middle">B</text>
  <text class="fig-note" x="52" y="99" text-anchor="middle">175</text>
  <text class="fig-note" x="92" y="99" text-anchor="middle">80</text>
  <text class="fig-note" x="20" y="121" text-anchor="middle">C</text>
  <text class="fig-note" x="52" y="121" text-anchor="middle">185</text>
  <text class="fig-note" x="92" y="121" text-anchor="middle">66</text>
  <text class="fig-text" x="52" y="30" text-anchor="middle">a column</text>
  <text class="fig-text" x="118" y="99">a row</text>
  <path class="fig-line" d="M168 32 V124"/>
  <path class="fig-line fig-focus" d="M168 124 H284"/>
  <text class="fig-note" x="162" y="36" text-anchor="end">90</text>
  <text class="fig-note" x="162" y="128" text-anchor="end">50</text>
  <text class="fig-note" x="168" y="140" text-anchor="middle">150</text>
  <text class="fig-note" x="284" y="140" text-anchor="middle">190</text>
  <text class="fig-text" x="226" y="158" text-anchor="middle">cm: an axis</text>
  <text class="fig-note" x="168" y="20" text-anchor="middle">kg</text>
  <circle class="iid-point-dot" cx="197" cy="112.5" r="4"/>
  <text class="fig-note" x="205" y="116.5">A</text>
  <circle class="iid-point-on" cx="240.5" cy="55" r="4"/>
  <text class="fig-text" x="240.5" y="45" text-anchor="middle">B: a point</text>
  <circle class="iid-point-dot" cx="269.5" cy="87.2" r="4"/>
  <text class="fig-note" x="277.5" y="91.2">C</text>
</svg>
```

