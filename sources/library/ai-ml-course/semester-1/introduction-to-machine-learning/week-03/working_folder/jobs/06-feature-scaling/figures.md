## Figures

```html figure=scales
<svg viewBox="0 0 300 216" role="img" aria-label="Seven people drawn twice on shared axes. Raw values: on an axis from 0 to 100,000, the seven ages, 18 to 70, all sit on top of each other at 0, while the incomes, 12,000 to 98,000, spread across the axis. After min-max normalization, on an axis from 0 to 1, both the ages and the incomes spread from 0 to 1.">
  <style>.scales-age { fill: var(--accent); } .scales-inc { fill: var(--muted); }</style>
  <text class="fig-text" x="8" y="16">Raw values</text>
  <text class="fig-note" x="8" y="44">age</text>
  <text class="fig-note" x="8" y="68">income</text>
  <circle class="scales-age" cx="64.04" cy="40" r="3"/>
  <circle class="scales-age" cx="64.05" cy="40" r="3"/>
  <circle class="scales-age" cx="64.06" cy="40" r="3"/>
  <circle class="scales-age" cx="64.09" cy="40" r="3"/>
  <circle class="scales-age" cx="64.11" cy="40" r="3"/>
  <circle class="scales-age" cx="64.13" cy="40" r="3"/>
  <circle class="scales-age" cx="64.15" cy="40" r="3"/>
  <text class="fig-text" x="74" y="44">all 7 ages here</text>
  <circle class="scales-inc" cx="89.92" cy="64" r="3"/>
  <circle class="scales-inc" cx="172" cy="64" r="3"/>
  <circle class="scales-inc" cx="180.64" cy="64" r="3"/>
  <circle class="scales-inc" cx="130.96" cy="64" r="3"/>
  <circle class="scales-inc" cx="222.98" cy="64" r="3"/>
  <circle class="scales-inc" cx="189.28" cy="64" r="3"/>
  <circle class="scales-inc" cx="275.68" cy="64" r="3"/>
  <path class="fig-line" d="M64 80 H280 M64 80 v4 M172 80 v4 M280 80 v4"/>
  <text class="fig-note" x="64" y="96" text-anchor="middle">0</text>
  <text class="fig-note" x="172" y="96" text-anchor="middle">50,000</text>
  <text class="fig-note" x="288" y="96" text-anchor="end">100,000</text>
  <text class="fig-text" x="8" y="128">After min-max</text>
  <text class="fig-note" x="8" y="156">age</text>
  <text class="fig-note" x="8" y="180">income</text>
  <circle class="scales-age" cx="64" cy="152" r="3"/>
  <circle class="scales-age" cx="93.08" cy="152" r="3"/>
  <circle class="scales-age" cx="101.38" cy="152" r="3"/>
  <circle class="scales-age" cx="155.38" cy="152" r="3"/>
  <circle class="scales-age" cx="205.23" cy="152" r="3"/>
  <circle class="scales-age" cx="246.77" cy="152" r="3"/>
  <circle class="scales-age" cx="280" cy="152" r="3"/>
  <circle class="scales-inc" cx="64" cy="176" r="3"/>
  <circle class="scales-inc" cx="159.44" cy="176" r="3"/>
  <circle class="scales-inc" cx="169.49" cy="176" r="3"/>
  <circle class="scales-inc" cx="111.72" cy="176" r="3"/>
  <circle class="scales-inc" cx="218.72" cy="176" r="3"/>
  <circle class="scales-inc" cx="179.53" cy="176" r="3"/>
  <circle class="scales-inc" cx="280" cy="176" r="3"/>
  <path class="fig-line" d="M64 192 H280 M64 192 v4 M172 192 v4 M280 192 v4"/>
  <text class="fig-note" x="64" y="208" text-anchor="middle">0</text>
  <text class="fig-note" x="172" y="208" text-anchor="middle">0.5</text>
  <text class="fig-note" x="280" y="208" text-anchor="middle">1</text>
</svg>
```

```html figure=distance
<svg viewBox="0 0 300 164" role="img" aria-label="A table of three people. A is 25 with income 50,000, B is 62 with 54,000, C is 27 with 58,000. After min-max scaling A is 0.13 and 0.44, B 0.85 and 0.49, C 0.17 and 0.53. Raw distance from A: to B 4,000, to C 8,000, so B is nearest. Scaled distance from A: to B 0.71, to C 0.10, so C is nearest.">
  <style>.fig-text.distance-near { fill: var(--accent); }</style>
  <text class="fig-note" x="123" y="14" text-anchor="middle">raw</text>
  <text class="fig-note" x="242" y="14" text-anchor="middle">min-max</text>
  <text class="fig-note" x="96" y="32" text-anchor="middle">age</text>
  <text class="fig-note" x="150" y="32" text-anchor="middle">income</text>
  <text class="fig-note" x="214" y="32" text-anchor="middle">age</text>
  <text class="fig-note" x="270" y="32" text-anchor="middle">income</text>
  <path class="fig-line" d="M8 40 H292 M8 108 H292 M182 4 V156"/>
  <text class="fig-text" x="8" y="58">A</text>
  <text class="fig-text" x="96" y="58" text-anchor="middle">25</text>
  <text class="fig-text" x="150" y="58" text-anchor="middle">50,000</text>
  <text class="fig-text" x="214" y="58" text-anchor="middle">0.13</text>
  <text class="fig-text" x="270" y="58" text-anchor="middle">0.44</text>
  <text class="fig-text" x="8" y="78">B</text>
  <text class="fig-text" x="96" y="78" text-anchor="middle">62</text>
  <text class="fig-text" x="150" y="78" text-anchor="middle">54,000</text>
  <text class="fig-text" x="214" y="78" text-anchor="middle">0.85</text>
  <text class="fig-text" x="270" y="78" text-anchor="middle">0.49</text>
  <text class="fig-text" x="8" y="98">C</text>
  <text class="fig-text" x="96" y="98" text-anchor="middle">27</text>
  <text class="fig-text" x="150" y="98" text-anchor="middle">58,000</text>
  <text class="fig-text" x="214" y="98" text-anchor="middle">0.17</text>
  <text class="fig-text" x="270" y="98" text-anchor="middle">0.53</text>
  <text class="fig-text" x="8" y="128">A to B</text>
  <text class="fig-text" x="8" y="148">A to C</text>
  <text class="fig-text distance-near" x="123" y="128" text-anchor="middle">4,000</text>
  <text class="fig-text" x="123" y="148" text-anchor="middle">8,000</text>
  <text class="fig-text" x="242" y="128" text-anchor="middle">0.71</text>
  <text class="fig-text distance-near" x="242" y="148" text-anchor="middle">0.10</text>
  <rect class="fig-line fig-focus" x="101" y="115" width="44" height="18" rx="3"/>
  <rect class="fig-line fig-focus" x="222" y="135" width="40" height="18" rx="3"/>
</svg>
```

```html figure=minmax
<svg viewBox="0 0 300 184" role="img" aria-label="Two number lines. Income from 12,000 to 98,000 maps onto 0 to 1: 12,000 becomes 0, 98,000 becomes 1, and 73,600 becomes 0.716, at the same place along both lines. 73,600 minus 12,000 is 61,600; 98,000 minus 12,000 is 86,000; 61,600 divided by 86,000 is 0.716.">
  <style>.fig-text.minmax-hit { fill: var(--accent); } .minmax-pt { fill: var(--accent); }</style>
  <defs>
    <marker id="minmax-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <text class="fig-note" x="8" y="44">income</text>
  <text class="fig-note" x="8" y="104">scaled</text>
  <path class="fig-line" d="M70 40 H270 M70 36 v8 M270 36 v8 M70 100 H270 M70 96 v8 M270 96 v8"/>
  <text class="fig-text" x="70" y="30" text-anchor="middle">12,000</text>
  <text class="fig-text" x="70" y="120" text-anchor="middle">0</text>
  <path class="fig-line" d="M70 48 V90" marker-end="url(#minmax-arrow)"/>
  <text class="fig-text" x="270" y="30" text-anchor="middle">98,000</text>
  <text class="fig-text" x="270" y="120" text-anchor="middle">1</text>
  <path class="fig-line" d="M270 48 V90" marker-end="url(#minmax-arrow)"/>
  <circle class="minmax-pt" cx="213.26" cy="40" r="3"/>
  <circle class="minmax-pt" cx="213.26" cy="100" r="3"/>
  <text class="fig-text minmax-hit" x="213.26" y="30" text-anchor="middle">73,600</text>
  <text class="fig-text minmax-hit" x="213.26" y="120" text-anchor="middle">0.716</text>
  <path class="fig-line fig-focus" d="M213.26 48 V90" marker-end="url(#minmax-arrow)"/>
  <text class="fig-note" x="8" y="144">73,600 - 12,000 = 61,600</text>
  <text class="fig-note" x="8" y="160">98,000 - 12,000 = 86,000</text>
  <text class="fig-note" x="8" y="176">61,600 / 86,000 = 0.716</text>
</svg>
```

```html figure=outlier
<svg viewBox="0 0 300 136" role="img" aria-label="Two strips on one axis from 0 to 1. Five incomes from 20,000 to 60,000, min-max scaled alone, sit at 0, 0.25, 0.5, 0.75 and 1. Add one income of 500,000 and it takes the 1, while the other five are squeezed between 0 and 0.08.">
  <style>.outlier-out { fill: var(--accent); } .outlier-in { fill: var(--muted); } .fig-text.outlier-hit { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">five incomes, 20,000 to 60,000</text>
  <circle class="outlier-in" cx="30" cy="30" r="3"/>
  <text class="fig-note" x="30" y="48" text-anchor="middle">0</text>
  <circle class="outlier-in" cx="90" cy="30" r="3"/>
  <text class="fig-note" x="90" y="48" text-anchor="middle">0.25</text>
  <circle class="outlier-in" cx="150" cy="30" r="3"/>
  <text class="fig-note" x="150" y="48" text-anchor="middle">0.5</text>
  <circle class="outlier-in" cx="210" cy="30" r="3"/>
  <text class="fig-note" x="210" y="48" text-anchor="middle">0.75</text>
  <circle class="outlier-in" cx="270" cy="30" r="3"/>
  <text class="fig-note" x="270" y="48" text-anchor="middle">1</text>
  <text class="fig-note" x="8" y="72">the same five plus 500,000</text>
  <circle class="outlier-in" cx="30" cy="88" r="3"/>
  <circle class="outlier-in" cx="35" cy="88" r="3"/>
  <circle class="outlier-in" cx="40" cy="88" r="3"/>
  <circle class="outlier-in" cx="45" cy="88" r="3"/>
  <circle class="outlier-in" cx="50" cy="88" r="3"/>
  <circle class="outlier-out" cx="270" cy="88" r="3"/>
  <text class="fig-text" x="60" y="92" text-anchor="start">0 to 0.08</text>
  <text class="fig-text outlier-hit" x="262" y="92" text-anchor="end">500,000</text>
  <path class="fig-line" d="M30 104 H270 M30 104 v4 M150 104 v4 M270 104 v4"/>
  <text class="fig-note" x="30" y="120" text-anchor="middle">0</text>
  <text class="fig-note" x="150" y="120" text-anchor="middle">0.5</text>
  <text class="fig-note" x="270" y="120" text-anchor="middle">1</text>
</svg>
```

```html figure=ranges
<svg viewBox="0 0 300 172" role="img" aria-label="Three number lines with 73,600 at the same place along each: 0.716 on 0 to 1, 3.58 on 0 to 5, and 0.43 on minus 1 to 1. 0.716 times 5 plus 0 is 3.58; 0.716 times 2 plus minus 1 is 0.43.">
  <style>.ranges-pt { fill: var(--accent); } .fig-text.ranges-hit { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="34">0 to 1</text>
  <path class="fig-line" d="M70 30 H270 M70 26 v8 M270 26 v8"/>
  <text class="fig-note" x="70" y="48" text-anchor="middle">0</text>
  <text class="fig-note" x="270" y="48" text-anchor="middle">1</text>
  <circle class="ranges-pt" cx="213.26" cy="30" r="3"/>
  <text class="fig-text ranges-hit" x="213.26" y="22" text-anchor="middle">0.716</text>
  <text class="fig-note" x="8" y="74">0 to 5</text>
  <path class="fig-line" d="M70 70 H270 M70 66 v8 M270 66 v8"/>
  <text class="fig-note" x="70" y="88" text-anchor="middle">0</text>
  <text class="fig-note" x="270" y="88" text-anchor="middle">5</text>
  <circle class="ranges-pt" cx="213.26" cy="70" r="3"/>
  <text class="fig-text ranges-hit" x="213.26" y="62" text-anchor="middle">3.58</text>
  <text class="fig-note" x="8" y="114">-1 to 1</text>
  <path class="fig-line" d="M70 110 H270 M70 106 v8 M270 106 v8"/>
  <text class="fig-note" x="70" y="128" text-anchor="middle">-1</text>
  <text class="fig-note" x="270" y="128" text-anchor="middle">1</text>
  <circle class="ranges-pt" cx="213.26" cy="110" r="3"/>
  <text class="fig-text ranges-hit" x="213.26" y="102" text-anchor="middle">0.43</text>
  <text class="fig-note" x="8" y="148">0.716 × (5 - 0) + 0 = 3.58</text>
  <text class="fig-note" x="8" y="164">0.716 × (1 + 1) - 1 = 0.43</text>
</svg>
```

```html figure=zscore
<svg viewBox="0 0 300 182" role="img" aria-label="Two number lines. Income, with mean 54,000 and standard deviation 16,000, has ticks at 22,000, 38,000, 54,000, 70,000 and 86,000; these become minus 2, minus 1, 0, 1 and 2. 73,600 becomes 1.225. 73,600 minus 54,000 is 19,600; 19,600 divided by 16,000 is 1.225.">
  <style>.fig-text.zscore-hit { fill: var(--accent); } .zscore-pt { fill: var(--accent); }</style>
  <defs>
    <marker id="zscore-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <text class="fig-note" x="8" y="44">income</text>
  <text class="fig-note" x="8" y="104">z-score</text>
  <path class="fig-line" d="M70 40 H270 M70 36 v8 M120 36 v8 M170 36 v8 M220 36 v8 M270 36 v8 M70 100 H270 M70 96 v8 M120 96 v8 M170 96 v8 M220 96 v8 M270 96 v8"/>
  <text class="fig-note" x="70" y="30" text-anchor="middle">22,000</text>
  <text class="fig-note" x="70" y="116" text-anchor="middle">-2</text>
  <text class="fig-note" x="120" y="30" text-anchor="middle">38,000</text>
  <text class="fig-note" x="120" y="116" text-anchor="middle">-1</text>
  <text class="fig-note" x="170" y="30" text-anchor="middle">54,000</text>
  <text class="fig-note" x="170" y="116" text-anchor="middle">0</text>
  <text class="fig-note" x="220" y="30" text-anchor="middle">70,000</text>
  <text class="fig-note" x="220" y="116" text-anchor="middle">1</text>
  <text class="fig-note" x="270" y="30" text-anchor="middle">86,000</text>
  <text class="fig-note" x="270" y="116" text-anchor="middle">2</text>
  <text class="fig-note" x="170" y="62" text-anchor="middle">mean</text>
  <circle class="zscore-pt" cx="231.25" cy="40" r="3"/>
  <circle class="zscore-pt" cx="231.25" cy="100" r="3"/>
  <text class="fig-text zscore-hit" x="231.25" y="14" text-anchor="middle">73,600</text>
  <text class="fig-text zscore-hit" x="231.25" y="132" text-anchor="middle">1.225</text>
  <path class="fig-line fig-focus" d="M231.25 48 V90" marker-end="url(#zscore-arrow)"/>
  <text class="fig-note" x="8" y="156">73,600 - 54,000 = 19,600</text>
  <text class="fig-note" x="8" y="172">19,600 / 16,000 = 1.225</text>
</svg>
```

```html figure=largest
<svg viewBox="0 0 300 244" role="img" aria-label="Two columns, each divided by its largest size. Incomes on a line from 0 to 98,000 map onto 0 to 1: 12,000 becomes 0.122, 73,600 becomes 0.751 and 98,000 becomes 1, while 0 stays at 0. Balance changes of minus 40, 10 and 30 are divided by 40 and map onto minus 1 to 1: they become minus 1, 0.25 and 0.75, and 0 stays at 0.">
  <style>.largest-pt { fill: var(--accent); } .fig-text.largest-hit { fill: var(--accent); }</style>
  <defs>
    <marker id="largest-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <text class="fig-note" x="8" y="14">divide by 98,000</text>
  <text class="fig-note" x="8" y="52">income</text>
  <text class="fig-note" x="8" y="98">scaled</text>
  <path class="fig-line" d="M70 48 H270 M70 44 v8 M270 44 v8 M70 94 H270 M70 90 v8 M270 90 v8"/>
  <text class="fig-note" x="64" y="38" text-anchor="end">0</text>
  <text class="fig-note" x="64" y="114" text-anchor="end">0</text>
  <circle class="largest-pt" cx="94.49" cy="48" r="3"/>
  <circle class="largest-pt" cx="94.49" cy="94" r="3"/>
  <text class="fig-text" x="94.49" y="38" text-anchor="middle">12,000</text>
  <text class="fig-text" x="94.49" y="114" text-anchor="middle">0.122</text>
  <path class="fig-line" d="M94.49 56 V84" marker-end="url(#largest-arrow)"/>
  <circle class="largest-pt" cx="220.2" cy="48" r="3"/>
  <circle class="largest-pt" cx="220.2" cy="94" r="3"/>
  <text class="fig-text" x="220.2" y="38" text-anchor="middle">73,600</text>
  <text class="fig-text" x="220.2" y="114" text-anchor="middle">0.751</text>
  <path class="fig-line" d="M220.2 56 V84" marker-end="url(#largest-arrow)"/>
  <circle class="largest-pt" cx="270.0" cy="48" r="3"/>
  <circle class="largest-pt" cx="270.0" cy="94" r="3"/>
  <text class="fig-text largest-hit" x="270.0" y="38" text-anchor="middle">98,000</text>
  <text class="fig-text largest-hit" x="270.0" y="114" text-anchor="middle">1</text>
  <path class="fig-line" d="M270.0 56 V84" marker-end="url(#largest-arrow)"/>
  <text class="fig-note" x="8" y="132">divide by 40, the largest size</text>
  <text class="fig-note" x="8" y="170">change</text>
  <text class="fig-note" x="8" y="216">scaled</text>
  <path class="fig-line" d="M70 166 H270 M70 162 v8 M170 162 v8 M270 162 v8 M70 212 H270 M70 208 v8 M170 208 v8 M270 208 v8"/>
  <text class="fig-note" x="170" y="156" text-anchor="middle">0</text>
  <text class="fig-note" x="170" y="232" text-anchor="middle">0</text>
  <circle class="largest-pt" cx="70.0" cy="166" r="3"/>
  <circle class="largest-pt" cx="70.0" cy="212" r="3"/>
  <text class="fig-text largest-hit" x="70.0" y="156" text-anchor="middle">-40</text>
  <text class="fig-text largest-hit" x="70.0" y="232" text-anchor="middle">-1</text>
  <path class="fig-line" d="M70.0 174 V202" marker-end="url(#largest-arrow)"/>
  <circle class="largest-pt" cx="195.0" cy="166" r="3"/>
  <circle class="largest-pt" cx="195.0" cy="212" r="3"/>
  <text class="fig-text" x="195.0" y="156" text-anchor="middle">10</text>
  <text class="fig-text" x="195.0" y="232" text-anchor="middle">0.25</text>
  <path class="fig-line" d="M195.0 174 V202" marker-end="url(#largest-arrow)"/>
  <circle class="largest-pt" cx="245.0" cy="166" r="3"/>
  <circle class="largest-pt" cx="245.0" cy="212" r="3"/>
  <text class="fig-text" x="245.0" y="156" text-anchor="middle">30</text>
  <text class="fig-text" x="245.0" y="232" text-anchor="middle">0.75</text>
  <path class="fig-line" d="M245.0 174 V202" marker-end="url(#largest-arrow)"/>
</svg>
```

```html figure=decimal
<svg viewBox="0 0 300 172" role="img" aria-label="Two strips on one axis from 0 to 1 for the incomes 12,000, 73,600 and 98,000. Min-max puts them at 0, 0.716 and 1. Decimal scaling divides by 100,000, since 98,000 divided by 10,000 is 9.8, too big, and puts them at 0.12, 0.736 and 0.98.">
  <style>.decimal-mm { fill: var(--muted); } .decimal-ds { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="34">min-max</text>
  <circle class="decimal-mm" cx="70" cy="30" r="3"/>
  <text class="fig-note" x="70" y="48" text-anchor="middle">0</text>
  <circle class="decimal-mm" cx="213.26" cy="30" r="3"/>
  <text class="fig-note" x="213.26" y="48" text-anchor="middle">0.716</text>
  <circle class="decimal-mm" cx="270" cy="30" r="3"/>
  <text class="fig-note" x="270" y="48" text-anchor="middle">1</text>
  <text class="fig-text" x="8" y="78">decimal</text>
  <circle class="decimal-ds" cx="94" cy="74" r="3"/>
  <text class="fig-text" x="94" y="92" text-anchor="middle">0.12</text>
  <circle class="decimal-ds" cx="217.2" cy="74" r="3"/>
  <text class="fig-text" x="217.2" y="92" text-anchor="middle">0.736</text>
  <circle class="decimal-ds" cx="266" cy="74" r="3"/>
  <text class="fig-text" x="266" y="92" text-anchor="middle">0.98</text>
  <path class="fig-line" d="M70 106 H270 M70 106 v4 M170 106 v4 M270 106 v4"/>
  <text class="fig-note" x="70" y="122" text-anchor="middle">0</text>
  <text class="fig-note" x="170" y="122" text-anchor="middle">0.5</text>
  <text class="fig-note" x="270" y="122" text-anchor="middle">1</text>
  <text class="fig-note" x="8" y="148">j = 5, so divide by 100,000</text>
  <text class="fig-note" x="8" y="164">98,000 / 10,000 = 9.8: too big</text>
</svg>
```
