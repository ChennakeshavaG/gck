## Figures

```html figure=tree
<svg viewBox="0 0 300 268" role="img" aria-label="A tree of data types. Data splits into categorical, also called qualitative, and numerical, also called quantitative. Categorical values are defined categories, such as marital status and eye colour. Numerical splits into discrete, counted items such as number of children and defects per hour, and continuous, measured values such as weight and voltage.">
  <style>.tree-acc { fill: var(--accent); }</style>
  <rect class="fig-box" x="8.5" y="85.5" width="39" height="27" rx="4"/>
  <rect class="fig-box" x="64.5" y="8.5" width="103" height="39" rx="4"/>
  <rect class="fig-box" x="64.5" y="150.5" width="103" height="39" rx="4"/>
  <rect class="fig-box" x="184.5" y="112.5" width="107" height="27" rx="4"/>
  <rect class="fig-box" x="184.5" y="200.5" width="107" height="27" rx="4"/>
  <text class="fig-text" x="28" y="103" text-anchor="middle">Data</text>
  <text class="fig-text" x="116" y="25" text-anchor="middle">Categorical</text>
  <text class="fig-note" x="116" y="40" text-anchor="middle">(qualitative)</text>
  <text class="fig-text" x="116" y="167" text-anchor="middle">Numerical</text>
  <text class="fig-note" x="116" y="182" text-anchor="middle">(quantitative)</text>
  <text class="fig-text" x="238" y="130" text-anchor="middle">Discrete</text>
  <text class="fig-text" x="238" y="218" text-anchor="middle">Continuous</text>
  <path class="fig-line" d="M48 99 H56 M56 28 V170 M56 28 H64 M56 170 H64"/>
  <path class="fig-line" d="M168 170 H176 M176 126 V214 M176 126 H184 M176 214 H184"/>
  <text class="fig-note tree-acc" x="64" y="66">defined categories</text>
  <text class="fig-note" x="64" y="82">marital status, eye colour</text>
  <text class="fig-note tree-acc" x="184" y="156">counted</text>
  <text class="fig-note" x="184" y="170">children</text>
  <text class="fig-note" x="184" y="184">defects per hour</text>
  <text class="fig-note tree-acc" x="184" y="244">measured</text>
  <text class="fig-note" x="184" y="258">weight, voltage</text>
</svg>
```

```html figure=age
<svg viewBox="0 0 300 208" role="img" aria-label="Two panels. Discrete, number of children: possible values are separate marks at 0, 1, 2, 3, 4, 5 and 6, with nothing between 2 and 3, and the line goes on past 6. Continuous, age in years: the whole line from 0 to 6 is possible; a child of 2 years and 7 months is 2.58 years old, and is recorded as 2.">
  <style>.age-mark { fill: var(--accent); } .age-dot { fill: var(--fg); }</style>
  <rect class="fig-box" x="8.5" y="8.5" width="283" height="80" rx="4"/>
  <text class="fig-text" x="16" y="26">Discrete: number of children</text>
  <path class="fig-line" d="M24 62 H268"/>
  <text class="fig-note" x="269" y="65">...</text>
  <rect class="age-mark" x="30.5" y="56" width="3" height="12"/>
  <text class="fig-note" x="32" y="82" text-anchor="middle">0</text>
  <rect class="age-mark" x="68.5" y="56" width="3" height="12"/>
  <text class="fig-note" x="70" y="82" text-anchor="middle">1</text>
  <rect class="age-mark" x="106.5" y="56" width="3" height="12"/>
  <text class="fig-note" x="108" y="82" text-anchor="middle">2</text>
  <rect class="age-mark" x="144.5" y="56" width="3" height="12"/>
  <text class="fig-note" x="146" y="82" text-anchor="middle">3</text>
  <rect class="age-mark" x="182.5" y="56" width="3" height="12"/>
  <text class="fig-note" x="184" y="82" text-anchor="middle">4</text>
  <rect class="age-mark" x="220.5" y="56" width="3" height="12"/>
  <text class="fig-note" x="222" y="82" text-anchor="middle">5</text>
  <rect class="age-mark" x="258.5" y="56" width="3" height="12"/>
  <text class="fig-note" x="260" y="82" text-anchor="middle">6</text>
  <text class="fig-note" x="127" y="44" text-anchor="middle">nothing between 2 and 3</text>
  <path class="fig-line" d="M127 48 V59"/>
  <rect class="fig-box" x="8.5" y="96.5" width="283" height="104" rx="4"/>
  <text class="fig-text" x="16" y="114">Continuous: age in years</text>
  <rect class="age-mark" x="32" y="150.5" width="228" height="3"/>
  <path class="fig-line" d="M32 157 V161"/>
  <text class="fig-note" x="32" y="174" text-anchor="middle">0</text>
  <path class="fig-line" d="M70 157 V161"/>
  <text class="fig-note" x="70" y="174" text-anchor="middle">1</text>
  <path class="fig-line" d="M108 157 V161"/>
  <text class="fig-note" x="108" y="174" text-anchor="middle">2</text>
  <path class="fig-line" d="M146 157 V161"/>
  <text class="fig-note" x="146" y="174" text-anchor="middle">3</text>
  <path class="fig-line" d="M184 157 V161"/>
  <text class="fig-note" x="184" y="174" text-anchor="middle">4</text>
  <path class="fig-line" d="M222 157 V161"/>
  <text class="fig-note" x="222" y="174" text-anchor="middle">5</text>
  <path class="fig-line" d="M260 157 V161"/>
  <text class="fig-note" x="260" y="174" text-anchor="middle">6</text>
  <text class="fig-note" x="130.17" y="134" text-anchor="middle">2 years 7 months: 2.58</text>
  <path class="fig-line" d="M130.17 138 V147"/>
  <circle class="age-dot" cx="130.17" cy="152" r="3"/>
  <text class="fig-text" x="108" y="192" text-anchor="middle">recorded as 2</text>
</svg>
```

```html figure=ladder
<svg viewBox="0 0 300 164" role="img" aria-label="The four levels of measurement, each with one more block than the one before. Nominal allows same or different: single is not married. Ordinal adds more or less: grade A is above grade B. Interval adds how much more: 20 degrees Celsius is 10 degrees above 10 degrees Celsius. Ratio adds how many times: 20 kg is twice 10 kg.">
  <style>.ladder-new { fill: var(--accent); } .ladder-old { fill: var(--muted); fill-opacity: 0.4; }</style>
  <text class="fig-note" x="128" y="14">allows</text>
  <rect class="ladder-new" x="8" y="24" width="9" height="12"/>
  <text class="fig-text" x="58" y="34">Nominal</text>
  <text class="fig-text" x="128" y="34">same or different</text>
  <text class="fig-note" x="128" y="48">single is not married</text>
  <rect class="ladder-old" x="8" y="60" width="9" height="12"/>
  <rect class="ladder-new" x="19" y="60" width="9" height="12"/>
  <text class="fig-text" x="58" y="70">Ordinal</text>
  <text class="fig-text" x="128" y="70">+ more or less</text>
  <text class="fig-note" x="128" y="84">grade A is above B</text>
  <rect class="ladder-old" x="8" y="96" width="9" height="12"/>
  <rect class="ladder-old" x="19" y="96" width="9" height="12"/>
  <rect class="ladder-new" x="30" y="96" width="9" height="12"/>
  <text class="fig-text" x="58" y="106">Interval</text>
  <text class="fig-text" x="128" y="106">+ how much more</text>
  <text class="fig-note" x="128" y="120">20 °C is 10 above 10 °C</text>
  <rect class="ladder-old" x="8" y="132" width="9" height="12"/>
  <rect class="ladder-old" x="19" y="132" width="9" height="12"/>
  <rect class="ladder-old" x="30" y="132" width="9" height="12"/>
  <rect class="ladder-new" x="41" y="132" width="9" height="12"/>
  <text class="fig-text" x="58" y="142">Ratio</text>
  <text class="fig-text" x="128" y="142">+ how many times</text>
  <text class="fig-note" x="128" y="156">20 kg is twice 10 kg</text>
</svg>
```

```html figure=zero
<svg viewBox="0 0 300 226" role="img" aria-label="Two scales. Interval, temperature: one line from minus 20 to 40 degrees Celsius, with the Fahrenheit values underneath. 0 degrees Celsius and 0 degrees Fahrenheit are two different points partway along. 10 and 20 degrees Celsius are 50 and 68 degrees Fahrenheit: the ratio is 2 in Celsius and 1.36 in Fahrenheit. Ratio, sugar in kg: the line starts at 0, which means no sugar; bars from zero for 10 and 20 kg, the second twice as long, a ratio of 2 in any unit.">
  <style>.zero-heavy { stroke-width: 2; } .zero-acc { fill: var(--accent); } .zero-dot { fill: var(--fg); } .zero-bar { fill: var(--muted); fill-opacity: 0.5; }</style>
  <rect class="fig-box" x="8.5" y="8.5" width="283" height="110" rx="4"/>
  <text class="fig-text" x="16" y="26">Interval: temperature</text>
  <path class="fig-line" d="M20 70 H260"/>
  <path class="fig-line" d="M24 64 V70 M62.67 64 V70 M140 64 V70 M178.67 64 V70 M217.33 64 V70 M256 64 V70"/>
  <text class="fig-note" x="24" y="58" text-anchor="middle">-20</text>
  <text class="fig-note" x="62.67" y="58" text-anchor="middle">-10</text>
  <text class="fig-text zero-acc" x="101.33" y="58" text-anchor="middle">0</text>
  <text class="fig-note" x="140" y="58" text-anchor="middle">10</text>
  <text class="fig-note" x="178.67" y="58" text-anchor="middle">20</text>
  <text class="fig-note" x="217.33" y="58" text-anchor="middle">30</text>
  <text class="fig-note" x="256" y="58" text-anchor="middle">40</text>
  <text class="fig-note" x="271" y="58">°C</text>
  <path class="fig-line" d="M140 70 V76 M178.67 70 V76 M256 70 V76"/>
  <path class="fig-line" d="M101.33 70 V76"/>
  <text class="fig-note" x="101.33" y="88" text-anchor="middle">32</text>
  <text class="fig-note" x="140" y="88" text-anchor="middle">50</text>
  <text class="fig-note" x="178.67" y="88" text-anchor="middle">68</text>
  <text class="fig-note" x="256" y="88" text-anchor="middle">104</text>
  <path class="fig-line fig-focus zero-heavy" d="M101.33 62 V70"/>
  <path class="fig-line fig-focus zero-heavy" d="M32.59 70 V78"/>
  <text class="fig-text zero-acc" x="32.59" y="88" text-anchor="middle">0</text>
  <text class="fig-note" x="271" y="88">°F</text>
  <circle class="zero-dot" cx="140" cy="70" r="3"/>
  <circle class="zero-dot" cx="178.67" cy="70" r="3"/>
  <text class="fig-note" x="16" y="108">°C: 20 / 10 = <tspan class="fig-text">2</tspan></text>
  <text class="fig-note" x="150" y="108">°F: 68 / 50 = <tspan class="fig-text">1.36</tspan></text>
  <rect class="fig-box" x="8.5" y="126.5" width="283" height="92" rx="4"/>
  <text class="fig-text" x="16" y="144">Ratio: sugar in kg</text>
  <rect class="zero-bar" x="24" y="152" width="92.8" height="8" data-value="10" data-dim="w"/>
  <text class="fig-note" x="120.8" y="159.5">10 kg</text>
  <rect class="zero-bar" x="24" y="164" width="185.6" height="8" data-value="20" data-dim="w"/>
  <text class="fig-note" x="213.6" y="171.5">20 kg</text>
  <path class="fig-line" d="M24 182 H260"/>
  <path class="fig-line" d="M70.4 182 V186 M116.8 182 V186 M163.2 182 V186 M209.6 182 V186 M256 182 V186"/>
  <text class="fig-text zero-acc" x="24" y="196" text-anchor="middle">0</text>
  <text class="fig-note" x="70.4" y="196" text-anchor="middle">5</text>
  <text class="fig-note" x="116.8" y="196" text-anchor="middle">10</text>
  <text class="fig-note" x="163.2" y="196" text-anchor="middle">15</text>
  <text class="fig-note" x="209.6" y="196" text-anchor="middle">20</text>
  <text class="fig-note" x="256" y="196" text-anchor="middle">25</text>
  <path class="fig-line fig-focus zero-heavy" d="M24 148 V186"/>
  <text class="fig-note" x="24" y="212">0 kg: no sugar</text>
  <text class="fig-note" x="284" y="212" text-anchor="end">20 / 10 = <tspan class="fig-text">2</tspan> in any unit</text>
</svg>
```

```html figure=whole
<svg viewBox="0 0 300 212" role="img" aria-label="The types of variable. Categorical splits into nominal, such as eye colour, and ordinal, such as grades A to F. Numerical is sorted two ways at once, in a grid: discrete and interval, calendar year; discrete and ratio, number of children, highlighted; continuous and interval, temperature in degrees Celsius; continuous and ratio, height and weight.">
  <style>.whole-acc { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="16">Categorical</text>
  <rect class="fig-box" x="8.5" y="24.5" width="137" height="43" rx="4"/>
  <text class="fig-text" x="77" y="42" text-anchor="middle">Nominal</text>
  <text class="fig-note" x="77" y="58" text-anchor="middle">eye colour</text>
  <rect class="fig-box" x="154.5" y="24.5" width="137" height="43" rx="4"/>
  <text class="fig-text" x="223" y="42" text-anchor="middle">Ordinal</text>
  <text class="fig-note" x="223" y="58" text-anchor="middle">grades A to F</text>
  <text class="fig-text" x="8" y="92">Numerical</text>
  <text class="fig-note" x="132" y="110" text-anchor="middle">interval</text>
  <text class="fig-note" x="240" y="110" text-anchor="middle">ratio</text>
  <text class="fig-note" x="8" y="142">discrete</text>
  <text class="fig-note" x="8" y="188">continuous</text>
  <rect class="fig-box" x="80.5" y="118.5" width="103" height="39" rx="4"/>
  <text class="fig-note" x="132" y="142" text-anchor="middle">calendar year</text>
  <rect class="fig-box fig-focus" x="188.5" y="118.5" width="103" height="39" rx="4"/>
  <text class="fig-text whole-acc" x="240" y="142" text-anchor="middle">children</text>
  <rect class="fig-box" x="80.5" y="164.5" width="103" height="39" rx="4"/>
  <text class="fig-note" x="132" y="188" text-anchor="middle">temperature, °C</text>
  <rect class="fig-box" x="188.5" y="164.5" width="103" height="39" rx="4"/>
  <text class="fig-note" x="240" y="188" text-anchor="middle">height, weight</text>
</svg>
```
