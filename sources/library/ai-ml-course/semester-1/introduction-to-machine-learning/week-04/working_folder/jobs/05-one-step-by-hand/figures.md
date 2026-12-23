## Figures

```html figure=single
<svg viewBox="0 0 300 206" role="img" aria-label="One step for a line. Rows x, y, predicted, error, error times x: 1, 3, 2, −1, −1. Then 2, 5, 3, −2, −4. Then 4, 6, 5, −1, −4. The errors add up to −4 and the products to −9. Divided by 3: −1.3333 and −3. Times the learning rate 0.1: −0.1333 and −0.3. Old values 1 and 1 minus these give the new intercept 1.1333 and the new slope 1.3.">
  <style>.single-cell { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="22" y="16" text-anchor="middle">x</text>
  <text class="fig-note" x="70" y="16" text-anchor="middle">y</text>
  <text class="fig-note" x="124" y="16" text-anchor="middle">predicted</text>
  <text class="fig-note" x="186" y="16" text-anchor="middle">error</text>
  <text class="fig-note" x="254" y="16" text-anchor="middle">error × x</text>
  <path class="fig-line" d="M8 24 H292"/>
  <g data-item><text class="fig-note" x="22" y="42" text-anchor="middle">1</text><text class="fig-note" x="70" y="42" text-anchor="middle">3</text><text class="fig-note" x="124" y="42" text-anchor="middle">2</text><text class="fig-note" x="186" y="42" text-anchor="middle">−1</text><text class="fig-note" x="254" y="42" text-anchor="middle">−1</text></g>
  <g data-item><text class="fig-note" x="22" y="60" text-anchor="middle">2</text><text class="fig-note" x="70" y="60" text-anchor="middle">5</text><text class="fig-note" x="124" y="60" text-anchor="middle">3</text><text class="fig-note" x="186" y="60" text-anchor="middle">−2</text><text class="fig-note" x="254" y="60" text-anchor="middle">−4</text></g>
  <g data-item><text class="fig-note" x="22" y="78" text-anchor="middle">4</text><text class="fig-note" x="70" y="78" text-anchor="middle">6</text><text class="fig-note" x="124" y="78" text-anchor="middle">5</text><text class="fig-note" x="186" y="78" text-anchor="middle">−1</text><text class="fig-note" x="254" y="78" text-anchor="middle">−4</text></g>
  <path class="fig-line" d="M8 88 H292"/>
  <text class="fig-note" x="8" y="106">sum</text><text class="fig-note" x="186" y="106" text-anchor="middle">−4</text><text class="fig-note" x="254" y="106" text-anchor="middle">−9</text>
  <text class="fig-note" x="8" y="124">divided by 3</text><text class="fig-note" x="186" y="124" text-anchor="middle">−1.3333</text><text class="fig-note" x="254" y="124" text-anchor="middle">−3</text>
  <text class="fig-note" x="8" y="142">times 0.1</text><text class="fig-note" x="186" y="142" text-anchor="middle">−0.1333</text><text class="fig-note" x="254" y="142" text-anchor="middle">−0.3</text>
  <path class="fig-line" d="M8 150 H292"/>
  <text class="fig-note" x="8" y="168">old value</text><text class="fig-note" x="186" y="168" text-anchor="middle">1</text><text class="fig-note" x="254" y="168" text-anchor="middle">1</text>
  <rect class="single-cell" x="156" y="177" width="60" height="22" rx="4"/>
  <rect class="single-cell" x="224" y="177" width="60" height="22" rx="4"/>
  <text class="fig-text" x="8" y="192">new value</text><text class="fig-text" x="186" y="192" text-anchor="middle">1.1333</text><text class="fig-text" x="254" y="192" text-anchor="middle">1.3</text>
</svg>
```

```html figure=data
<svg viewBox="0 0 300 118" role="img" aria-label="A table of three patients. Each row has a 1 in the column of ones, x0, then BMI as x1, diastolic pressure as x2, and the relative risk of coronary heart disease as y. Row 1: 1, 35, 80, 1.81. Row 2: 1, 25, 80, 1.22. Row 3: 1, 30, 100, 1.71. The column of ones is highlighted.">
  <style>.data-ones { fill: var(--surface); stroke: var(--accent); }</style>
  <rect class="data-ones" x="60" y="6" width="48" height="104" rx="4"/>
  <text class="fig-note" x="28" y="22" text-anchor="middle">row</text>
  <text class="fig-text" x="84" y="22" text-anchor="middle">ones</text>
  <text class="fig-note" x="140" y="22" text-anchor="middle">BMI</text>
  <text class="fig-note" x="200" y="22" text-anchor="middle">diastolic</text>
  <text class="fig-note" x="262" y="22" text-anchor="middle">risk</text>
  <text class="fig-note" x="84" y="38" text-anchor="middle">x<tspan dy="3">0</tspan></text>
  <text class="fig-note" x="140" y="38" text-anchor="middle">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="200" y="38" text-anchor="middle">x<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="262" y="38" text-anchor="middle">y</text>
  <path class="fig-line" d="M8 46 H292"/>
  <g data-item><text class="fig-note" x="28" y="64" text-anchor="middle">1</text><text class="fig-text" x="84" y="64" text-anchor="middle">1</text><text class="fig-note" x="140" y="64" text-anchor="middle">35</text><text class="fig-note" x="200" y="64" text-anchor="middle">80</text><text class="fig-note" x="262" y="64" text-anchor="middle">1.81</text></g>
  <g data-item><text class="fig-note" x="28" y="82" text-anchor="middle">2</text><text class="fig-text" x="84" y="82" text-anchor="middle">1</text><text class="fig-note" x="140" y="82" text-anchor="middle">25</text><text class="fig-note" x="200" y="82" text-anchor="middle">80</text><text class="fig-note" x="262" y="82" text-anchor="middle">1.22</text></g>
  <g data-item><text class="fig-note" x="28" y="100" text-anchor="middle">3</text><text class="fig-text" x="84" y="100" text-anchor="middle">1</text><text class="fig-note" x="140" y="100" text-anchor="middle">30</text><text class="fig-note" x="200" y="100" text-anchor="middle">100</text><text class="fig-note" x="262" y="100" text-anchor="middle">1.71</text></g>
</svg>
```

```html figure=predict
<svg viewBox="0 0 300 154" role="img" aria-label="The prediction for each patient, as three terms added up. Row 1: 5, minus 0.03 times 35 which is −1.05, minus 0.03 times 80 which is −2.40, gives 1.55. Row 2: 5, −0.75 and −2.40 give 1.85. Row 3: 5, −0.90 and −3.00 give 1.10.">
  <text class="fig-note" x="38" y="16" text-anchor="middle">intercept</text>
  <text class="fig-note" x="100" y="16" text-anchor="middle">BMI</text>
  <text class="fig-note" x="182" y="16" text-anchor="middle">diastolic</text>
  <text class="fig-note" x="262" y="16" text-anchor="middle">predicted</text>
  <path class="fig-line" d="M8 24 H292"/>
  <g data-item><text class="fig-note" x="38" y="42" text-anchor="middle">5</text><text class="fig-note" x="100" y="42" text-anchor="middle">−0.03 × 35</text><text class="fig-note" x="182" y="42" text-anchor="middle">−0.03 × 80</text></g>
  <text class="fig-note" x="38" y="58" text-anchor="middle">5</text><text class="fig-note" x="100" y="58" text-anchor="middle">−1.05</text><text class="fig-note" x="182" y="58" text-anchor="middle">−2.40</text><text class="fig-text" x="262" y="58" text-anchor="middle">1.55</text>
  <path class="fig-line" d="M8 68 H292"/>
  <g data-item><text class="fig-note" x="38" y="86" text-anchor="middle">5</text><text class="fig-note" x="100" y="86" text-anchor="middle">−0.03 × 25</text><text class="fig-note" x="182" y="86" text-anchor="middle">−0.03 × 80</text></g>
  <text class="fig-note" x="38" y="102" text-anchor="middle">5</text><text class="fig-note" x="100" y="102" text-anchor="middle">−0.75</text><text class="fig-note" x="182" y="102" text-anchor="middle">−2.40</text><text class="fig-text" x="262" y="102" text-anchor="middle">1.85</text>
  <path class="fig-line" d="M8 112 H292"/>
  <g data-item><text class="fig-note" x="38" y="130" text-anchor="middle">5</text><text class="fig-note" x="100" y="130" text-anchor="middle">−0.03 × 30</text><text class="fig-note" x="182" y="130" text-anchor="middle">−0.03 × 100</text></g>
  <text class="fig-note" x="38" y="146" text-anchor="middle">5</text><text class="fig-note" x="100" y="146" text-anchor="middle">−0.90</text><text class="fig-note" x="182" y="146" text-anchor="middle">−3.00</text><text class="fig-text" x="262" y="146" text-anchor="middle">1.10</text>
</svg>
```

```html figure=errors
<svg viewBox="0 0 300 194" role="img" aria-label="Three number lines of relative risk, one per patient, each with a ring at the prediction and a dot at the actual value. Row 1: predicted 1.55, actual 1.81, error −0.26. Row 2: predicted 1.85, actual 1.22, error 0.63. Row 3: predicted 1.10, actual 1.71, error −0.61.">
  <style>.errors-dot { fill: var(--fg); } .errors-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .errors-gap { stroke: var(--fg); fill: none; }</style>
  <text class="fig-note" x="8" y="44">row 1</text>
  <path class="fig-line" d="M60 40 H284"/>
  <path class="errors-gap" d="M183.2 28 H241.4 M183.2 24 V32 M241.4 24 V32"/>
  <text class="fig-text" x="212.32" y="22" text-anchor="middle">−0.26</text>
  <circle class="errors-ring" cx="183.2" cy="40" r="4.5"/>
  <circle class="errors-dot" cx="241.4" cy="40" r="4"/>
  <text class="fig-note" x="183.2" y="58" text-anchor="middle">1.55</text>
  <text class="fig-note" x="241.44" y="58" text-anchor="middle">1.81</text>
  <text class="fig-note" x="183.2" y="72" text-anchor="middle">predicted</text>
  <text class="fig-note" x="241.44" y="72" text-anchor="middle">actual</text>
  <text class="fig-note" x="8" y="114">row 2</text>
  <path class="fig-line" d="M60 110 H284"/>
  <path class="errors-gap" d="M109.3 98 H250.4 M109.3 94 V102 M250.4 94 V102"/>
  <text class="fig-text" x="179.84" y="92" text-anchor="middle">0.63</text>
  <circle class="errors-ring" cx="250.4" cy="110" r="4.5"/>
  <circle class="errors-dot" cx="109.3" cy="110" r="4"/>
  <text class="fig-note" x="250.4" y="128" text-anchor="middle">1.85</text>
  <text class="fig-note" x="109.28" y="128" text-anchor="middle">1.22</text>
  <text class="fig-note" x="8" y="170">row 3</text>
  <path class="fig-line" d="M60 166 H284"/>
  <path class="errors-gap" d="M82.4 154 H219.0 M82.4 150 V158 M219.0 150 V158"/>
  <text class="fig-text" x="150.72" y="148" text-anchor="middle">−0.61</text>
  <circle class="errors-ring" cx="82.4" cy="166" r="4.5"/>
  <circle class="errors-dot" cx="219.0" cy="166" r="4"/>
  <text class="fig-note" x="82.4" y="184" text-anchor="middle">1.10</text>
  <text class="fig-note" x="219.04" y="184" text-anchor="middle">1.71</text>
</svg>
```

```html figure=updates
<svg viewBox="0 0 300 246" role="img" aria-label="A table that turns the three errors into the three new parameters. Errors: −0.26, 0.63, −0.61. Times 1 they add up to −0.24. Times BMI 35, 25, 30 they are −9.10, 15.75, −18.30, which add up to −11.65. Times diastolic pressure 80, 80, 100 they are −20.80, 50.40, −61.00, which add up to −31.40. Divided by 3: −0.08, −3.8833, −10.4667. Times the learning rate 0.02: −0.0016, −0.0777, −0.2093. Old values 5, −0.03 and −0.03 minus these give the new values 5.0016, 0.0477 and 0.1793.">
  <style>.updates-cell { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="44" y="16" text-anchor="middle">error</text>
  <text class="fig-note" x="122" y="16" text-anchor="middle">× 1</text>
  <text class="fig-note" x="186" y="16" text-anchor="middle">× BMI</text>
  <text class="fig-note" x="254" y="16" text-anchor="middle">× diastolic</text>
  <path class="fig-line" d="M8 24 H292"/>
  <g data-item><text class="fig-note" x="186" y="40" text-anchor="middle">× 35</text><text class="fig-note" x="254" y="40" text-anchor="middle">× 80</text><text class="fig-note" x="44" y="54" text-anchor="middle">−0.26</text><text class="fig-note" x="122" y="54" text-anchor="middle">−0.26</text><text class="fig-note" x="186" y="54" text-anchor="middle">−9.10</text><text class="fig-note" x="254" y="54" text-anchor="middle">−20.80</text></g>
  <g data-item><text class="fig-note" x="186" y="72" text-anchor="middle">× 25</text><text class="fig-note" x="254" y="72" text-anchor="middle">× 80</text><text class="fig-note" x="44" y="86" text-anchor="middle">0.63</text><text class="fig-note" x="122" y="86" text-anchor="middle">0.63</text><text class="fig-note" x="186" y="86" text-anchor="middle">15.75</text><text class="fig-note" x="254" y="86" text-anchor="middle">50.40</text></g>
  <g data-item><text class="fig-note" x="186" y="104" text-anchor="middle">× 30</text><text class="fig-note" x="254" y="104" text-anchor="middle">× 100</text><text class="fig-note" x="44" y="118" text-anchor="middle">−0.61</text><text class="fig-note" x="122" y="118" text-anchor="middle">−0.61</text><text class="fig-note" x="186" y="118" text-anchor="middle">−18.30</text><text class="fig-note" x="254" y="118" text-anchor="middle">−61.00</text></g>
  <path class="fig-line" d="M8 128 H292"/>
  <text class="fig-note" x="8" y="146">sum</text><text class="fig-note" x="122" y="146" text-anchor="middle">−0.24</text><text class="fig-note" x="186" y="146" text-anchor="middle">−11.65</text><text class="fig-note" x="254" y="146" text-anchor="middle">−31.40</text>
  <text class="fig-note" x="8" y="164">divided by 3</text><text class="fig-note" x="122" y="164" text-anchor="middle">−0.08</text><text class="fig-note" x="186" y="164" text-anchor="middle">−3.8833</text><text class="fig-note" x="254" y="164" text-anchor="middle">−10.4667</text>
  <text class="fig-note" x="8" y="182">times 0.02</text><text class="fig-note" x="122" y="182" text-anchor="middle">−0.0016</text><text class="fig-note" x="186" y="182" text-anchor="middle">−0.0777</text><text class="fig-note" x="254" y="182" text-anchor="middle">−0.2093</text>
  <path class="fig-line" d="M8 190 H292"/>
  <text class="fig-note" x="8" y="208">old value</text><text class="fig-note" x="122" y="208" text-anchor="middle">5</text><text class="fig-note" x="186" y="208" text-anchor="middle">−0.03</text><text class="fig-note" x="254" y="208" text-anchor="middle">−0.03</text>
  <rect class="updates-cell" x="92" y="217" width="60" height="22" rx="4"/>
  <rect class="updates-cell" x="156" y="217" width="60" height="22" rx="4"/>
  <rect class="updates-cell" x="224" y="217" width="60" height="22" rx="4"/>
  <text class="fig-text" x="8" y="232">new value</text><text class="fig-text" x="122" y="232" text-anchor="middle">5.0016</text><text class="fig-text" x="186" y="232" text-anchor="middle">0.0477</text><text class="fig-text" x="254" y="232" text-anchor="middle">0.1793</text>
</svg>
```

```html figure=moved
<svg viewBox="0 0 300 154" role="img" aria-label="How far one step moved each parameter, as bars on one scale. The intercept rose by 0.0016, from 5 to 5.0016. The BMI weight rose by 0.0777, from −0.03 to 0.0477. The diastolic weight rose by 0.2093, from −0.03 to 0.1793, the longest bar.">
  <style>.moved-bar { fill: var(--muted); } .moved-top { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="18">intercept</text>
  <text class="fig-note" x="292" y="18" text-anchor="end">5 to 5.0016</text>
  <rect class="moved-bar" x="8" y="26" width="1.152" height="12" data-value="0.001600" data-dim="w"/>
  <text class="fig-note" x="15.152" y="36">+0.0016</text>
  <text class="fig-note" x="8" y="68">BMI weight</text>
  <text class="fig-note" x="292" y="68" text-anchor="end">−0.03 to 0.0477</text>
  <rect class="moved-bar" x="8" y="76" width="55.920" height="12" data-value="0.077667" data-dim="w"/>
  <text class="fig-note" x="69.92" y="86">+0.0777</text>
  <text class="fig-text" x="8" y="118">diastolic weight</text>
  <text class="fig-note" x="292" y="118" text-anchor="end">−0.03 to 0.1793</text>
  <rect class="moved-top" x="8" y="126" width="150.720" height="12" data-value="0.209333" data-dim="w"/>
  <text class="fig-text" x="164.72" y="136">+0.2093</text>
</svg>
```

```html figure=cost
<svg viewBox="0 0 300 124" role="img" aria-label="Predictions before and after the step, beside the actual values. Row 1: actual 1.81, before 1.55, after 21.02. Row 2: actual 1.22, before 1.85, after 20.54. Row 3: actual 1.71, before 1.10, after 24.36. The cost J rose from 0.14 to 209.23.">
  <style>.cost-cell { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="28" y="16" text-anchor="middle">row</text>
  <text class="fig-note" x="100" y="16" text-anchor="middle">actual</text>
  <text class="fig-note" x="180" y="16" text-anchor="middle">before</text>
  <text class="fig-note" x="256" y="16" text-anchor="middle">after</text>
  <path class="fig-line" d="M8 24 H292"/>
  <g data-item><text class="fig-note" x="28" y="42" text-anchor="middle">1</text><text class="fig-note" x="100" y="42" text-anchor="middle">1.81</text><text class="fig-note" x="180" y="42" text-anchor="middle">1.55</text><text class="fig-note" x="256" y="42" text-anchor="middle">21.02</text></g>
  <g data-item><text class="fig-note" x="28" y="60" text-anchor="middle">2</text><text class="fig-note" x="100" y="60" text-anchor="middle">1.22</text><text class="fig-note" x="180" y="60" text-anchor="middle">1.85</text><text class="fig-note" x="256" y="60" text-anchor="middle">20.54</text></g>
  <g data-item><text class="fig-note" x="28" y="78" text-anchor="middle">3</text><text class="fig-note" x="100" y="78" text-anchor="middle">1.71</text><text class="fig-note" x="180" y="78" text-anchor="middle">1.10</text><text class="fig-note" x="256" y="78" text-anchor="middle">24.36</text></g>
  <path class="fig-line" d="M8 86 H292"/>
  <rect class="cost-cell" x="222" y="95" width="68" height="22" rx="4"/>
  <text class="fig-text" x="8" y="110">cost J</text><text class="fig-note" x="180" y="110" text-anchor="middle">0.14</text><text class="fig-text" x="256" y="110" text-anchor="middle">209.23</text>
</svg>
```

```html figure=scaled
<svg viewBox="0 0 300 246" role="img" aria-label="The same step on standardized columns. The errors are again −0.26, 0.63 and −0.61. Times 1 they add up to −0.24. Times standardized BMI, 1.2247, −1.2247 and 0, they add up to −1.0900. Times standardized diastolic pressure, −0.7071, −0.7071 and 1.4142, they add up to −1.1243. Divided by 3: −0.0800, −0.3633, −0.3748. Times the learning rate 0.5: −0.0400, −0.1817, −0.1874. Old values 1.5, −0.1225 and −0.2828 minus these give the new values 1.54, 0.0592 and −0.0955.">
  <style>.scaled-cell { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="44" y="16" text-anchor="middle">error</text><text class="fig-note" x="122" y="16" text-anchor="middle">× 1</text><text class="fig-note" x="186" y="16" text-anchor="middle">× z<tspan dy="3">1</tspan></text><text class="fig-note" x="254" y="16" text-anchor="middle">× z<tspan dy="3">2</tspan></text>
  <path class="fig-line" d="M8 24 H292"/>
  <g data-item><text class="fig-note" x="186" y="40" text-anchor="middle">× 1.2247</text><text class="fig-note" x="254" y="40" text-anchor="middle">× −0.7071</text><text class="fig-note" x="44" y="54" text-anchor="middle">−0.26</text><text class="fig-note" x="122" y="54" text-anchor="middle">−0.26</text><text class="fig-note" x="186" y="54" text-anchor="middle">−0.3184</text><text class="fig-note" x="254" y="54" text-anchor="middle">0.1838</text></g>
  <g data-item><text class="fig-note" x="186" y="72" text-anchor="middle">× −1.2247</text><text class="fig-note" x="254" y="72" text-anchor="middle">× −0.7071</text><text class="fig-note" x="44" y="86" text-anchor="middle">0.63</text><text class="fig-note" x="122" y="86" text-anchor="middle">0.63</text><text class="fig-note" x="186" y="86" text-anchor="middle">−0.7716</text><text class="fig-note" x="254" y="86" text-anchor="middle">−0.4455</text></g>
  <g data-item><text class="fig-note" x="186" y="104" text-anchor="middle">× 0</text><text class="fig-note" x="254" y="104" text-anchor="middle">× 1.4142</text><text class="fig-note" x="44" y="118" text-anchor="middle">−0.61</text><text class="fig-note" x="122" y="118" text-anchor="middle">−0.61</text><text class="fig-note" x="186" y="118" text-anchor="middle">0</text><text class="fig-note" x="254" y="118" text-anchor="middle">−0.8627</text></g>
  <path class="fig-line" d="M8 128 H292"/>
  <text class="fig-note" x="8" y="146">sum</text><text class="fig-note" x="122" y="146" text-anchor="middle">−0.24</text><text class="fig-note" x="186" y="146" text-anchor="middle">−1.0900</text><text class="fig-note" x="254" y="146" text-anchor="middle">−1.1243</text>
  <text class="fig-note" x="8" y="164">divided by 3</text><text class="fig-note" x="122" y="164" text-anchor="middle">−0.08</text><text class="fig-note" x="186" y="164" text-anchor="middle">−0.3633</text><text class="fig-note" x="254" y="164" text-anchor="middle">−0.3748</text>
  <text class="fig-note" x="8" y="182">times 0.5</text><text class="fig-note" x="122" y="182" text-anchor="middle">−0.04</text><text class="fig-note" x="186" y="182" text-anchor="middle">−0.1817</text><text class="fig-note" x="254" y="182" text-anchor="middle">−0.1874</text>
  <path class="fig-line" d="M8 190 H292"/>
  <text class="fig-note" x="8" y="208">old value</text><text class="fig-note" x="122" y="208" text-anchor="middle">1.5</text><text class="fig-note" x="186" y="208" text-anchor="middle">−0.1225</text><text class="fig-note" x="254" y="208" text-anchor="middle">−0.2828</text>
  <rect class="scaled-cell" x="92" y="217" width="60" height="22" rx="4"/>
  <rect class="scaled-cell" x="156" y="217" width="60" height="22" rx="4"/>
  <rect class="scaled-cell" x="224" y="217" width="60" height="22" rx="4"/>
  <text class="fig-text" x="8" y="232">new value</text><text class="fig-text" x="122" y="232" text-anchor="middle">1.54</text><text class="fig-text" x="186" y="232" text-anchor="middle">0.0592</text><text class="fig-text" x="254" y="232" text-anchor="middle">−0.0955</text>
</svg>
```

```html figure=scale
<svg viewBox="0 0 300 156" role="img" aria-label="The weights of the model that fits the three patients exactly, as bars on one scale. As measured, the BMI weight is 0.059 and the diastolic weight 0.00975, six times smaller. With both columns standardized the weights are 0.241 and 0.092, and the BMI weight is 2.6 times larger.">
  <style>.scale-bar { fill: var(--muted); } .scale-top { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="18">as measured</text>
  <text class="fig-note" x="8" y="40">BMI weight</text>
  <rect class="scale-bar" x="124" y="30" width="31.86" height="12" data-value="0.05900" data-dim="w"/>
  <text class="fig-note" x="161.86" y="40">0.059</text>
  <text class="fig-note" x="8" y="62">diastolic weight</text>
  <rect class="scale-bar" x="124" y="52" width="5.265" height="12" data-value="0.00975" data-dim="w"/>
  <text class="fig-note" x="135.27" y="62">0.00975</text>
  <path class="fig-line" d="M8 74 H292"/>
  <text class="fig-text" x="8" y="102">standardized</text>
  <text class="fig-note" x="8" y="124">BMI weight</text>
  <rect class="scale-top" x="124" y="114" width="130.07" height="12" data-value="0.24087" data-dim="w"/>
  <text class="fig-text" x="260.07" y="124">0.241</text>
  <text class="fig-note" x="8" y="146">diastolic weight</text>
  <rect class="scale-top" x="124" y="136" width="49.64" height="12" data-value="0.09192" data-dim="w"/>
  <text class="fig-text" x="179.64" y="146">0.092</text>
</svg>
```
