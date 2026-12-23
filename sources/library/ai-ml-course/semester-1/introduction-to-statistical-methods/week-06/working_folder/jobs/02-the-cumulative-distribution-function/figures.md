## Figures

```html figure=stairs
<svg viewBox="0 0 300 340" role="img" aria-label="Two panels on one scale. Above, bars for the sum of two dice, 1/36 at 2 rising to 6/36 at 7 and back to 1/36 at 12. Below, the staircase of the running total from 0 to 1. Its step at 7 goes from 15/36 to 21/36, as tall as the bar at 7.">
  <style>.stairs-bar { fill: var(--muted); } .stairs-on { fill: var(--accent); } .stairs-tread { stroke: var(--fg); stroke-width: 2; } .stairs-rise { stroke: var(--muted); stroke-dasharray: 2 3; } .stairs-dot { fill: var(--fg); } .stairs-hot { fill: none; stroke: var(--accent); stroke-width: 3; } .stairs-guide { stroke: var(--accent); stroke-dasharray: 3 3; }</style>
  <text class="fig-text" x="8" y="12">f(x): the bars</text>
  <rect class="stairs-bar" x="57.4" y="59" width="12" height="5" data-value="1" data-dim="h"/>
  <text class="fig-note" x="63.4" y="80" text-anchor="middle">2</text>
  <rect class="stairs-bar" x="77.8" y="54" width="12" height="10" data-value="2" data-dim="h"/>
  <text class="fig-note" x="83.8" y="80" text-anchor="middle">3</text>
  <rect class="stairs-bar" x="98.2" y="49" width="12" height="15" data-value="3" data-dim="h"/>
  <text class="fig-note" x="104.2" y="80" text-anchor="middle">4</text>
  <rect class="stairs-bar" x="118.6" y="44" width="12" height="20" data-value="4" data-dim="h"/>
  <text class="fig-note" x="124.6" y="80" text-anchor="middle">5</text>
  <rect class="stairs-bar" x="139" y="39" width="12" height="25" data-value="5" data-dim="h"/>
  <text class="fig-note" x="145" y="80" text-anchor="middle">6</text>
  <rect class="stairs-on" x="159.4" y="34" width="12" height="30" data-value="6" data-dim="h"/>
  <text class="fig-note" x="165.4" y="80" text-anchor="middle">7</text>
  <rect class="stairs-bar" x="179.8" y="39" width="12" height="25" data-value="5" data-dim="h"/>
  <text class="fig-note" x="185.8" y="80" text-anchor="middle">8</text>
  <rect class="stairs-bar" x="200.2" y="44" width="12" height="20" data-value="4" data-dim="h"/>
  <text class="fig-note" x="206.2" y="80" text-anchor="middle">9</text>
  <rect class="stairs-bar" x="220.6" y="49" width="12" height="15" data-value="3" data-dim="h"/>
  <text class="fig-note" x="226.6" y="80" text-anchor="middle">10</text>
  <rect class="stairs-bar" x="241" y="54" width="12" height="10" data-value="2" data-dim="h"/>
  <text class="fig-note" x="247" y="80" text-anchor="middle">11</text>
  <rect class="stairs-bar" x="261.4" y="59" width="12" height="5" data-value="1" data-dim="h"/>
  <text class="fig-note" x="267.4" y="80" text-anchor="middle">12</text>
  <text class="fig-note" x="43" y="80" text-anchor="middle">1</text>
  <line class="fig-line" x1="35" y1="64" x2="287.8" y2="64"/>
  <text class="fig-text" x="165.4" y="28" text-anchor="middle">6/36</text>
  <text class="fig-text" x="8" y="108">F(x): the staircase</text>
  <line class="fig-line" x1="35" y1="316" x2="287.8" y2="316"/>
  <line class="stairs-tread" x1="35" y1="316" x2="63.4" y2="316"/>
  <line class="stairs-rise" x1="63.4" y1="316" x2="63.4" y2="311"/>
  <line class="stairs-tread" x1="63.4" y1="311" x2="83.8" y2="311"/>
  <circle class="stairs-dot" cx="63.4" cy="311" r="3"/>
  <line class="stairs-rise" x1="83.8" y1="311" x2="83.8" y2="301"/>
  <line class="stairs-tread" x1="83.8" y1="301" x2="104.2" y2="301"/>
  <circle class="stairs-dot" cx="83.8" cy="301" r="3"/>
  <line class="stairs-rise" x1="104.2" y1="301" x2="104.2" y2="286"/>
  <line class="stairs-tread" x1="104.2" y1="286" x2="124.6" y2="286"/>
  <circle class="stairs-dot" cx="104.2" cy="286" r="3"/>
  <line class="stairs-rise" x1="124.6" y1="286" x2="124.6" y2="266"/>
  <line class="stairs-tread" x1="124.6" y1="266" x2="145" y2="266"/>
  <circle class="stairs-dot" cx="124.6" cy="266" r="3"/>
  <line class="stairs-rise" x1="145" y1="266" x2="145" y2="241"/>
  <line class="stairs-tread" x1="145" y1="241" x2="165.4" y2="241"/>
  <circle class="stairs-dot" cx="145" cy="241" r="3"/>
  <line class="stairs-hot" x1="165.4" y1="241" x2="165.4" y2="211"/>
  <line class="stairs-tread" x1="165.4" y1="211" x2="185.8" y2="211"/>
  <circle class="stairs-dot" cx="165.4" cy="211" r="3"/>
  <line class="stairs-rise" x1="185.8" y1="211" x2="185.8" y2="186"/>
  <line class="stairs-tread" x1="185.8" y1="186" x2="206.2" y2="186"/>
  <circle class="stairs-dot" cx="185.8" cy="186" r="3"/>
  <line class="stairs-rise" x1="206.2" y1="186" x2="206.2" y2="166"/>
  <line class="stairs-tread" x1="206.2" y1="166" x2="226.6" y2="166"/>
  <circle class="stairs-dot" cx="206.2" cy="166" r="3"/>
  <line class="stairs-rise" x1="226.6" y1="166" x2="226.6" y2="151"/>
  <line class="stairs-tread" x1="226.6" y1="151" x2="247" y2="151"/>
  <circle class="stairs-dot" cx="226.6" cy="151" r="3"/>
  <line class="stairs-rise" x1="247" y1="151" x2="247" y2="141"/>
  <line class="stairs-tread" x1="247" y1="141" x2="267.4" y2="141"/>
  <circle class="stairs-dot" cx="247" cy="141" r="3"/>
  <line class="stairs-rise" x1="267.4" y1="141" x2="267.4" y2="136"/>
  <line class="stairs-tread" x1="267.4" y1="136" x2="287.8" y2="136"/>
  <circle class="stairs-dot" cx="267.4" cy="136" r="3"/>
  <text class="fig-note" x="43" y="332" text-anchor="middle">1</text>
  <text class="fig-note" x="63.4" y="332" text-anchor="middle">2</text>
  <text class="fig-note" x="83.8" y="332" text-anchor="middle">3</text>
  <text class="fig-note" x="104.2" y="332" text-anchor="middle">4</text>
  <text class="fig-note" x="124.6" y="332" text-anchor="middle">5</text>
  <text class="fig-note" x="145" y="332" text-anchor="middle">6</text>
  <text class="fig-note" x="165.4" y="332" text-anchor="middle">7</text>
  <text class="fig-note" x="185.8" y="332" text-anchor="middle">8</text>
  <text class="fig-note" x="206.2" y="332" text-anchor="middle">9</text>
  <text class="fig-note" x="226.6" y="332" text-anchor="middle">10</text>
  <text class="fig-note" x="247" y="332" text-anchor="middle">11</text>
  <text class="fig-note" x="267.4" y="332" text-anchor="middle">12</text>
  <text class="fig-note" x="32" y="320" text-anchor="end">0</text>
  <text class="fig-note" x="32" y="140" text-anchor="end">1</text>
  <text class="fig-note" x="32" y="230" text-anchor="end">1/2</text>
  <line class="stairs-guide" x1="165.4" y1="86" x2="165.4" y2="205"/>
  <text class="fig-text" x="175.4" y="230">step 6/36</text>
  <text class="fig-note" x="157.4" y="215" text-anchor="end">21/36</text>
  <text class="fig-note" x="137" y="245" text-anchor="end">15/36</text>
</svg>
```

```html figure=zoom
<svg viewBox="0 0 300 220" role="img" aria-label="The staircase from 2 to 5, enlarged. It is flat between whole numbers, so at 3.7 it is still at 3/36, the height it reached at 3. At 4 a filled dot sits at 6/36 and a hollow dot at 3/36.">
  <style>.zoom-tread { stroke: var(--fg); stroke-width: 2; } .zoom-rise { stroke: var(--muted); stroke-dasharray: 2 3; } .zoom-dot { fill: var(--fg); } .zoom-hot { fill: none; stroke: var(--accent); stroke-width: 3; } .zoom-guide { stroke: var(--accent); stroke-dasharray: 3 3; } .zoom-open { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; } .zoom-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 2.5; }</style>
  <text class="fig-text" x="8" y="12">F(x) between the values</text>
  <line class="fig-line" x1="30" y1="194" x2="290" y2="194"/>
  <line class="zoom-tread" x1="30" y1="194" x2="50" y2="194"/>
  <line class="zoom-rise" x1="50" y1="194" x2="50" y2="178"/>
  <line class="zoom-tread" x1="50" y1="178" x2="121" y2="178"/>
  <line class="zoom-rise" x1="121" y1="178" x2="121" y2="146"/>
  <line class="zoom-tread" x1="121" y1="146" x2="192" y2="146"/>
  <line class="zoom-rise" x1="192" y1="146" x2="192" y2="98"/>
  <line class="zoom-tread" x1="192" y1="98" x2="263" y2="98"/>
  <line class="zoom-rise" x1="263" y1="98" x2="263" y2="34"/>
  <line class="zoom-tread" x1="263" y1="34" x2="290" y2="34"/>
  <circle class="zoom-open" cx="50" cy="194" r="3.5"/>
  <circle class="zoom-dot" cx="50" cy="178" r="3.5"/>
  <text class="fig-note" x="50" y="211" text-anchor="middle">2</text>
  <text class="fig-note" x="42" y="182" text-anchor="end">1/36</text>
  <circle class="zoom-open" cx="121" cy="178" r="3.5"/>
  <circle class="zoom-dot" cx="121" cy="146" r="3.5"/>
  <text class="fig-note" x="121" y="211" text-anchor="middle">3</text>
  <circle class="zoom-open" cx="192" cy="146" r="3.5"/>
  <circle class="zoom-dot" cx="192" cy="98" r="3.5"/>
  <text class="fig-note" x="192" y="211" text-anchor="middle">4</text>
  <text class="fig-note" x="184" y="102" text-anchor="end">6/36</text>
  <circle class="zoom-open" cx="263" cy="98" r="3.5"/>
  <circle class="zoom-dot" cx="263" cy="34" r="3.5"/>
  <text class="fig-note" x="263" y="211" text-anchor="middle">5</text>
  <text class="fig-note" x="255" y="38" text-anchor="end">10/36</text>
  <text class="fig-note" x="113" y="150" text-anchor="end">3/36</text>
  <line class="zoom-guide" x1="170.7" y1="193" x2="170.7" y2="153"/>
  <circle class="zoom-ring" cx="170.7" cy="146" r="5"/>
  <text class="fig-text" x="170.7" y="211" text-anchor="middle">3.7</text>
  <text class="fig-text" x="201" y="150">F(3.7) = 3/36</text>
</svg>
```

```html figure=interval
<svg viewBox="0 0 300 254" role="img" aria-label="The staircase for the sum of two dice. The steps at 5, 6, 7 and 8 are highlighted. Together they climb from 6/36, the height at 4, to 26/36, the height at 8, a rise of 20/36.">
  <style>.interval-tread { stroke: var(--fg); stroke-width: 2; } .interval-rise { stroke: var(--muted); stroke-dasharray: 2 3; } .interval-dot { fill: var(--fg); } .interval-hot { fill: none; stroke: var(--accent); stroke-width: 3; } .interval-guide { stroke: var(--accent); stroke-dasharray: 3 3; } .interval-gap { fill: none; stroke: var(--accent); stroke-width: 2; } .interval-out { fill: var(--bg); stroke: var(--accent); stroke-width: 2; } .interval-in { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="12">X above 4, up to 8</text>
  <line class="fig-line" x1="35" y1="212" x2="287.8" y2="212"/>
  <line class="interval-tread" x1="35" y1="212" x2="63.4" y2="212"/>
  <line class="interval-rise" x1="63.4" y1="212" x2="63.4" y2="207"/>
  <line class="interval-tread" x1="63.4" y1="207" x2="83.8" y2="207"/>
  <circle class="interval-dot" cx="63.4" cy="207" r="3"/>
  <line class="interval-rise" x1="83.8" y1="207" x2="83.8" y2="197"/>
  <line class="interval-tread" x1="83.8" y1="197" x2="104.2" y2="197"/>
  <circle class="interval-dot" cx="83.8" cy="197" r="3"/>
  <line class="interval-rise" x1="104.2" y1="197" x2="104.2" y2="182"/>
  <line class="interval-tread" x1="104.2" y1="182" x2="124.6" y2="182"/>
  <circle class="interval-dot" cx="104.2" cy="182" r="3"/>
  <line class="interval-hot" x1="124.6" y1="182" x2="124.6" y2="162"/>
  <line class="interval-tread" x1="124.6" y1="162" x2="145" y2="162"/>
  <circle class="interval-dot" cx="124.6" cy="162" r="3"/>
  <line class="interval-hot" x1="145" y1="162" x2="145" y2="137"/>
  <line class="interval-tread" x1="145" y1="137" x2="165.4" y2="137"/>
  <circle class="interval-dot" cx="145" cy="137" r="3"/>
  <line class="interval-hot" x1="165.4" y1="137" x2="165.4" y2="107"/>
  <line class="interval-tread" x1="165.4" y1="107" x2="185.8" y2="107"/>
  <circle class="interval-dot" cx="165.4" cy="107" r="3"/>
  <line class="interval-hot" x1="185.8" y1="107" x2="185.8" y2="82"/>
  <line class="interval-tread" x1="185.8" y1="82" x2="206.2" y2="82"/>
  <circle class="interval-dot" cx="185.8" cy="82" r="3"/>
  <line class="interval-rise" x1="206.2" y1="82" x2="206.2" y2="62"/>
  <line class="interval-tread" x1="206.2" y1="62" x2="226.6" y2="62"/>
  <circle class="interval-dot" cx="206.2" cy="62" r="3"/>
  <line class="interval-rise" x1="226.6" y1="62" x2="226.6" y2="47"/>
  <line class="interval-tread" x1="226.6" y1="47" x2="247" y2="47"/>
  <circle class="interval-dot" cx="226.6" cy="47" r="3"/>
  <line class="interval-rise" x1="247" y1="47" x2="247" y2="37"/>
  <line class="interval-tread" x1="247" y1="37" x2="267.4" y2="37"/>
  <circle class="interval-dot" cx="247" cy="37" r="3"/>
  <line class="interval-rise" x1="267.4" y1="37" x2="267.4" y2="32"/>
  <line class="interval-tread" x1="267.4" y1="32" x2="287.8" y2="32"/>
  <circle class="interval-dot" cx="267.4" cy="32" r="3"/>
  <text class="fig-note" x="43" y="228" text-anchor="middle">1</text>
  <text class="fig-note" x="63.4" y="228" text-anchor="middle">2</text>
  <text class="fig-note" x="83.8" y="228" text-anchor="middle">3</text>
  <text class="fig-note" x="104.2" y="228" text-anchor="middle">4</text>
  <text class="fig-note" x="124.6" y="228" text-anchor="middle">5</text>
  <text class="fig-note" x="145" y="228" text-anchor="middle">6</text>
  <text class="fig-note" x="165.4" y="228" text-anchor="middle">7</text>
  <text class="fig-note" x="185.8" y="228" text-anchor="middle">8</text>
  <text class="fig-note" x="206.2" y="228" text-anchor="middle">9</text>
  <text class="fig-note" x="226.6" y="228" text-anchor="middle">10</text>
  <text class="fig-note" x="247" y="228" text-anchor="middle">11</text>
  <text class="fig-note" x="267.4" y="228" text-anchor="middle">12</text>
  <text class="fig-note" x="32" y="216" text-anchor="end">0</text>
  <text class="fig-note" x="32" y="36" text-anchor="end">1</text>
  <text class="fig-note" x="32" y="126" text-anchor="end">1/2</text>
  <line class="interval-guide" x1="127.6" y1="182" x2="275.4" y2="182"/>
  <line class="interval-guide" x1="209.2" y1="82" x2="275.4" y2="82"/>
  <path class="interval-gap" d="M267.4 182 V82 M262.4 182 H272.4 M262.4 82 H272.4"/>
  <text class="fig-text" x="258.4" y="136" text-anchor="end">20/36</text>
  <text class="fig-note" x="177.8" y="86" text-anchor="end">F(8) = 26/36</text>
  <text class="fig-note" x="96.2" y="186" text-anchor="end">6/36</text>
  <line class="interval-hot" x1="104.2" y1="240" x2="185.8" y2="240"/>
  <circle class="interval-out" cx="104.2" cy="240" r="4"/>
  <circle class="interval-in" cx="185.8" cy="240" r="4"/>
  <text class="fig-note" x="94.2" y="244" text-anchor="end">4 out</text>
  <text class="fig-note" x="195.8" y="244">8 in</text>
</svg>
```

```html figure=patients
<svg viewBox="0 0 300 216" role="img" aria-label="The six pairs from patients A, B, C and D, where A and C are diabetic. One pair, BD, has none. Four pairs, AB, AD, BC and CD, have one. One pair, AC, has two.">
  <style>.patients-yes { fill: var(--accent); } .patients-no { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="12">The six pairs, by diabetic count</text>
  <rect class="fig-box" x="22" y="114" width="64" height="26" rx="4"/>
  <circle class="patients-no" cx="40" cy="127" r="10"/>
  <text class="fig-text" x="40" y="131" text-anchor="middle">B</text>
  <circle class="patients-no" cx="68" cy="127" r="10"/>
  <text class="fig-text" x="68" y="131" text-anchor="middle">D</text>
  <text class="fig-note" x="54" y="163" text-anchor="middle">X = 0</text>
  <text class="fig-text" x="54" y="180" text-anchor="middle">1/6</text>
  <rect class="fig-box" x="118" y="114" width="64" height="26" rx="4"/>
  <circle class="patients-yes" cx="136" cy="127" r="10"/>
  <text class="fig-text" x="136" y="131" text-anchor="middle" style="fill: var(--bg)">A</text>
  <circle class="patients-no" cx="164" cy="127" r="10"/>
  <text class="fig-text" x="164" y="131" text-anchor="middle">B</text>
  <rect class="fig-box" x="118" y="86" width="64" height="26" rx="4"/>
  <circle class="patients-yes" cx="136" cy="99" r="10"/>
  <text class="fig-text" x="136" y="103" text-anchor="middle" style="fill: var(--bg)">A</text>
  <circle class="patients-no" cx="164" cy="99" r="10"/>
  <text class="fig-text" x="164" y="103" text-anchor="middle">D</text>
  <rect class="fig-box" x="118" y="58" width="64" height="26" rx="4"/>
  <circle class="patients-no" cx="136" cy="71" r="10"/>
  <text class="fig-text" x="136" y="75" text-anchor="middle">B</text>
  <circle class="patients-yes" cx="164" cy="71" r="10"/>
  <text class="fig-text" x="164" y="75" text-anchor="middle" style="fill: var(--bg)">C</text>
  <rect class="fig-box" x="118" y="30" width="64" height="26" rx="4"/>
  <circle class="patients-yes" cx="136" cy="43" r="10"/>
  <text class="fig-text" x="136" y="47" text-anchor="middle" style="fill: var(--bg)">C</text>
  <circle class="patients-no" cx="164" cy="43" r="10"/>
  <text class="fig-text" x="164" y="47" text-anchor="middle">D</text>
  <text class="fig-note" x="150" y="163" text-anchor="middle">X = 1</text>
  <text class="fig-text" x="150" y="180" text-anchor="middle">4/6</text>
  <rect class="fig-box" x="214" y="114" width="64" height="26" rx="4"/>
  <circle class="patients-yes" cx="232" cy="127" r="10"/>
  <text class="fig-text" x="232" y="131" text-anchor="middle" style="fill: var(--bg)">A</text>
  <circle class="patients-yes" cx="260" cy="127" r="10"/>
  <text class="fig-text" x="260" y="131" text-anchor="middle" style="fill: var(--bg)">C</text>
  <text class="fig-note" x="246" y="163" text-anchor="middle">X = 2</text>
  <text class="fig-text" x="246" y="180" text-anchor="middle">1/6</text>
  <line class="fig-line" x1="12" y1="146" x2="288" y2="146"/>
  <circle class="patients-yes" cx="16" cy="200" r="6"/>
  <text class="fig-note" x="28" y="204">diabetic</text>
  <circle class="patients-no" cx="126" cy="200" r="6"/>
  <text class="fig-note" x="138" y="204">not diabetic</text>
</svg>
```
