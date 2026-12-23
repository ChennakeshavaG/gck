## Figures

```html figure=taxpayers
<svg viewBox="0 0 300 214" role="img" aria-label="A table of ten taxpayer records with Tid, marital status, taxable income and cheat. Record 5 has an income of 10000K, boxed: a mistake or a millionaire. Record 6 has a NULL marital status and record 7 a NULL cheat value, both boxed: missing. Two records carry Tid 9, the same in every column except marital status, Married in one and Single in the other.">
  <rect class="fig-line" x="8" y="6" width="192" height="200"/>
  <path class="fig-line" d="M8 26 H200"/>
  <rect class="fig-line fig-focus" x="105" y="100" width="46" height="14" rx="3"/>
  <rect class="fig-line fig-focus" x="37" y="118" width="34" height="14" rx="3"/>
  <rect class="fig-line fig-focus" x="161" y="136" width="34" height="14" rx="3"/>
  <rect class="fig-line fig-focus" x="11" y="172" width="186" height="32" rx="3"/>
  <text class="fig-note" y="20"><tspan x="20" text-anchor="middle">Tid</tspan><tspan x="40" text-anchor="start">status</tspan><tspan x="108" text-anchor="start">income</tspan><tspan x="164" text-anchor="start">cheat</tspan></text>
  <text class="fig-note" y="39"><tspan x="20" text-anchor="middle">1</tspan><tspan x="40" text-anchor="start">Single</tspan><tspan x="108" text-anchor="start">125K</tspan><tspan x="164" text-anchor="start">No</tspan></text>
  <text class="fig-note" y="57"><tspan x="20" text-anchor="middle">2</tspan><tspan x="40" text-anchor="start">Married</tspan><tspan x="108" text-anchor="start">100K</tspan><tspan x="164" text-anchor="start">No</tspan></text>
  <text class="fig-note" y="75"><tspan x="20" text-anchor="middle">3</tspan><tspan x="40" text-anchor="start">Single</tspan><tspan x="108" text-anchor="start">70K</tspan><tspan x="164" text-anchor="start">No</tspan></text>
  <text class="fig-note" y="93"><tspan x="20" text-anchor="middle">4</tspan><tspan x="40" text-anchor="start">Married</tspan><tspan x="108" text-anchor="start">120K</tspan><tspan x="164" text-anchor="start">No</tspan></text>
  <text class="fig-note" y="111"><tspan x="20" text-anchor="middle">5</tspan><tspan x="40" text-anchor="start">Divorced</tspan><tspan class="fig-text" x="108" text-anchor="start">10000K</tspan><tspan x="164" text-anchor="start">Yes</tspan></text>
  <text class="fig-note" y="129"><tspan x="20" text-anchor="middle">6</tspan><tspan class="fig-text" x="40" text-anchor="start">NULL</tspan><tspan x="108" text-anchor="start">60K</tspan><tspan x="164" text-anchor="start">No</tspan></text>
  <text class="fig-note" y="147"><tspan x="20" text-anchor="middle">7</tspan><tspan x="40" text-anchor="start">Divorced</tspan><tspan x="108" text-anchor="start">220K</tspan><tspan class="fig-text" x="164" text-anchor="start">NULL</tspan></text>
  <text class="fig-note" y="165"><tspan x="20" text-anchor="middle">8</tspan><tspan x="40" text-anchor="start">Single</tspan><tspan x="108" text-anchor="start">85K</tspan><tspan x="164" text-anchor="start">Yes</tspan></text>
  <text class="fig-note" y="183"><tspan x="20" text-anchor="middle">9</tspan><tspan class="fig-text" x="40" text-anchor="start">Married</tspan><tspan x="108" text-anchor="start">90K</tspan><tspan x="164" text-anchor="start">No</tspan></text>
  <text class="fig-note" y="201"><tspan x="20" text-anchor="middle">9</tspan><tspan class="fig-text" x="40" text-anchor="start">Single</tspan><tspan x="108" text-anchor="start">90K</tspan><tspan x="164" text-anchor="start">No</tspan></text>
  <text class="fig-note" y="104"><tspan x="208">mistake or</tspan><tspan x="208" dy="14">millionaire?</tspan></text>
  <text class="fig-note" x="208" y="138">missing</text>
  <text class="fig-note" y="184"><tspan x="208">same Tid,</tspan><tspan x="208" dy="14">two statuses</tspan></text>
</svg>
```

```html figure=codes
<svg viewBox="0 0 300 156" role="img" aria-label="One yes or no column as typed holds Y, yes, 1, No, N and 0. Arrows map each to one format: yes, yes, yes, no, no, no.">
  <defs><marker id="codes-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="66" y="16" text-anchor="middle">as typed</text>
  <text class="fig-text" x="226" y="16" text-anchor="middle">one format</text>
  <rect class="fig-box" x="36" y="24" width="60" height="124" rx="4"/>
  <rect class="fig-box fig-focus" x="196" y="24" width="60" height="124" rx="4"/>
  <text class="fig-note" x="66" y="42" text-anchor="middle">Y</text>
  <path class="fig-line" d="M100 38 H194" marker-end="url(#codes-arrow)"/>
  <text class="fig-note" x="226" y="42" text-anchor="middle">yes</text>
  <text class="fig-note" x="66" y="62" text-anchor="middle">yes</text>
  <path class="fig-line" d="M100 58 H194" marker-end="url(#codes-arrow)"/>
  <text class="fig-note" x="226" y="62" text-anchor="middle">yes</text>
  <text class="fig-note" x="66" y="82" text-anchor="middle">1</text>
  <path class="fig-line" d="M100 78 H194" marker-end="url(#codes-arrow)"/>
  <text class="fig-note" x="226" y="82" text-anchor="middle">yes</text>
  <text class="fig-note" x="66" y="102" text-anchor="middle">No</text>
  <path class="fig-line" d="M100 98 H194" marker-end="url(#codes-arrow)"/>
  <text class="fig-note" x="226" y="102" text-anchor="middle">no</text>
  <text class="fig-note" x="66" y="122" text-anchor="middle">N</text>
  <path class="fig-line" d="M100 118 H194" marker-end="url(#codes-arrow)"/>
  <text class="fig-note" x="226" y="122" text-anchor="middle">no</text>
  <text class="fig-note" x="66" y="142" text-anchor="middle">0</text>
  <path class="fig-line" d="M100 138 H194" marker-end="url(#codes-arrow)"/>
  <text class="fig-note" x="226" y="142" text-anchor="middle">no</text>
</svg>
```

```html figure=decide
<svg viewBox="0 0 300 200" role="img" aria-label="A flow for an odd value. First ask whether it can be true. If not, it is an error: fix it or drop it. If it can, check the source: a slip is corrected, and a true value is kept.">
  <defs><marker id="decide-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect id="decide-odd" class="fig-box" x="8" y="8" width="124" height="28" rx="4"/>
  <rect id="decide-ask" class="fig-box" x="8" y="52" width="124" height="28" rx="4"/>
  <rect id="decide-error" class="fig-box" x="160" y="52" width="132" height="28" rx="4"/>
  <rect id="decide-check" class="fig-box fig-focus" x="8" y="108" width="124" height="28" rx="4"/>
  <rect id="decide-slip" class="fig-box" x="8" y="164" width="124" height="28" rx="4"/>
  <rect id="decide-keep" class="fig-box" x="160" y="164" width="132" height="28" rx="4"/>
  <text class="fig-note" x="70" y="26" text-anchor="middle">an odd value</text>
  <text class="fig-note" x="70" y="70" text-anchor="middle">can it be true?</text>
  <text class="fig-note" x="226" y="70" text-anchor="middle">error: fix or drop</text>
  <text class="fig-text" x="70" y="126" text-anchor="middle">check the source</text>
  <text class="fig-note" x="70" y="182" text-anchor="middle">slip: correct it</text>
  <text class="fig-note" x="226" y="182" text-anchor="middle">true: keep it</text>
  <path class="fig-line" d="M70 36 V50" marker-end="url(#decide-arrow)" data-to="decide-ask"/>
  <path class="fig-line" d="M132 66 H158" marker-end="url(#decide-arrow)" data-to="decide-error"/>
  <path class="fig-line" d="M70 80 V106" marker-end="url(#decide-arrow)" data-to="decide-check"/>
  <path class="fig-line" d="M70 136 V162" marker-end="url(#decide-arrow)" data-to="decide-slip"/>
  <path class="fig-line" d="M110 136 V148 H226 V162" marker-end="url(#decide-arrow)" data-to="decide-keep"/>
  <text class="fig-note" x="146" y="58" text-anchor="middle">no</text>
  <text class="fig-note" x="78" y="97">yes</text>
</svg>
```

```html figure=birthdays
<svg viewBox="0 0 300 164" role="img" aria-label="Bar chart of 1,200 recorded birthdays by month, made-up data. An even share would be 100 a month. Most months hold 80 to 88, January holds 190 and June 160.">
  <style>.birthdays-bar { fill: var(--muted); fill-opacity: 0.35; } .birthdays-hi { fill: var(--accent); }</style>
  <rect class="birthdays-hi" x="23.3" y="33.6" width="16" height="106.4" data-value="190" data-dim="h"/>
  <rect class="birthdays-bar" x="46" y="95.2" width="16" height="44.8" data-value="80" data-dim="h"/>
  <rect class="birthdays-bar" x="68.7" y="91.8" width="16" height="48.2" data-value="86" data-dim="h"/>
  <rect class="birthdays-bar" x="91.3" y="93" width="16" height="47" data-value="84" data-dim="h"/>
  <rect class="birthdays-bar" x="114" y="90.7" width="16" height="49.3" data-value="88" data-dim="h"/>
  <rect class="birthdays-hi" x="136.7" y="50.4" width="16" height="89.6" data-value="160" data-dim="h"/>
  <rect class="birthdays-bar" x="159.3" y="91.8" width="16" height="48.2" data-value="86" data-dim="h"/>
  <rect class="birthdays-bar" x="182" y="90.7" width="16" height="49.3" data-value="88" data-dim="h"/>
  <rect class="birthdays-bar" x="204.7" y="91.8" width="16" height="48.2" data-value="86" data-dim="h"/>
  <rect class="birthdays-bar" x="227.3" y="93" width="16" height="47" data-value="84" data-dim="h"/>
  <rect class="birthdays-bar" x="250" y="94.1" width="16" height="45.9" data-value="82" data-dim="h"/>
  <rect class="birthdays-bar" x="272.7" y="91.8" width="16" height="48.2" data-value="86" data-dim="h"/>
  <path class="fig-line" d="M20 84 H292" stroke-dasharray="3 3"/>
  <text class="fig-note" x="292" y="78" text-anchor="end">even share: 100</text>
  <text class="fig-text" x="31.3" y="28.6" text-anchor="middle">190</text>
  <text class="fig-text" x="144.7" y="45.4" text-anchor="middle">160</text>
  <path class="fig-line" d="M20 140 H292"/>
  <text class="fig-note" x="31.3" y="155" text-anchor="middle">J</text>
  <text class="fig-note" x="54" y="155" text-anchor="middle">F</text>
  <text class="fig-note" x="76.7" y="155" text-anchor="middle">M</text>
  <text class="fig-note" x="99.3" y="155" text-anchor="middle">A</text>
  <text class="fig-note" x="122" y="155" text-anchor="middle">M</text>
  <text class="fig-note" x="144.7" y="155" text-anchor="middle">J</text>
  <text class="fig-note" x="167.3" y="155" text-anchor="middle">J</text>
  <text class="fig-note" x="190" y="155" text-anchor="middle">A</text>
  <text class="fig-note" x="212.7" y="155" text-anchor="middle">S</text>
  <text class="fig-note" x="235.3" y="155" text-anchor="middle">O</text>
  <text class="fig-note" x="258" y="155" text-anchor="middle">N</text>
  <text class="fig-note" x="280.7" y="155" text-anchor="middle">D</text>
</svg>
```

```html figure=duplicates
<svg viewBox="0 0 300 130" role="img" aria-label="Two pairs of records with Tid 9. Top: exact copies, Married, 90K, No twice: keep one. Bottom: the copies disagree, Married in one and Single in the other: check the source.">
  <rect class="fig-line" x="8" y="26" width="164" height="40"/>
  <rect class="fig-line" x="8" y="82" width="164" height="40"/>
  <rect class="fig-line fig-focus" x="29" y="85" width="54" height="34" rx="3"/>
  <text class="fig-note" y="16"><tspan x="16" text-anchor="middle">Tid</tspan><tspan x="33" text-anchor="start">status</tspan><tspan x="88" text-anchor="start">income</tspan><tspan x="134" text-anchor="start">cheat</tspan></text>
  <text class="fig-note" y="42"><tspan x="16" text-anchor="middle">9</tspan><tspan x="33" text-anchor="start">Married</tspan><tspan x="88" text-anchor="start">90K</tspan><tspan x="134" text-anchor="start">No</tspan></text>
  <text class="fig-note" y="60"><tspan x="16" text-anchor="middle">9</tspan><tspan x="33" text-anchor="start">Married</tspan><tspan x="88" text-anchor="start">90K</tspan><tspan x="134" text-anchor="start">No</tspan></text>
  <text class="fig-note" y="98"><tspan x="16" text-anchor="middle">9</tspan><tspan class="fig-text" x="33" text-anchor="start">Married</tspan><tspan x="88" text-anchor="start">90K</tspan><tspan x="134" text-anchor="start">No</tspan></text>
  <text class="fig-note" y="116"><tspan x="16" text-anchor="middle">9</tspan><tspan class="fig-text" x="33" text-anchor="start">Single</tspan><tspan x="88" text-anchor="start">90K</tspan><tspan x="134" text-anchor="start">No</tspan></text>
  <text class="fig-text" x="180" y="42">exact copies</text>
  <text class="fig-note" x="180" y="58">keep one</text>
  <text class="fig-text" x="180" y="98">copies disagree</text>
  <text class="fig-note" x="180" y="114">check the source</text>
</svg>
```

```html figure=dropfill
<svg viewBox="0 0 300 150" role="img" aria-label="Three small tables of age and income. With gaps: five rows, with the income of row 2 and the age of row 4 missing. Drop rows: rows 2 and 4 are removed, leaving three rows, and the real values 41 and 90 are lost with them. Fill gaps: all five rows kept, with 80 and 37.5 filled in and ringed.">
  <rect class="fig-line" x="8" y="36" width="92" height="90"/>
  <path class="fig-line" d="M52 36 V126"/>
  <rect class="fig-line" x="104" y="36" width="92" height="54"/>
  <path class="fig-line" d="M148 36 V90"/>
  <rect class="fig-line" x="200" y="36" width="92" height="90"/>
  <path class="fig-line" d="M244 36 V126"/>
  <rect class="fig-line" x="56" y="57" width="40" height="12" stroke-dasharray="2 2"/>
  <rect class="fig-line" x="12" y="93" width="36" height="12" stroke-dasharray="2 2"/>
  <rect class="fig-line fig-focus" x="248" y="56" width="40" height="14" rx="3"/>
  <rect class="fig-line fig-focus" x="204" y="92" width="36" height="14" rx="3"/>
  <text class="fig-text" x="8" y="16">with gaps</text>
  <text class="fig-text" x="104" y="16">drop rows</text>
  <text class="fig-text" x="200" y="16">fill gaps</text>
  <text class="fig-note" y="31"><tspan x="30" text-anchor="middle">age</tspan><tspan x="76" text-anchor="middle">income</tspan><tspan x="126" text-anchor="middle">age</tspan><tspan x="172" text-anchor="middle">income</tspan><tspan x="222" text-anchor="middle">age</tspan><tspan x="268" text-anchor="middle">income</tspan></text>
  <text class="fig-note" x="30" y="49" text-anchor="middle">34</text>
  <text class="fig-note" x="76" y="49" text-anchor="middle">70</text>
  <text class="fig-note" x="30" y="67" text-anchor="middle">41</text>
  <text class="fig-note" x="30" y="85" text-anchor="middle">29</text>
  <text class="fig-note" x="76" y="85" text-anchor="middle">55</text>
  <text class="fig-note" x="76" y="103" text-anchor="middle">90</text>
  <text class="fig-note" x="30" y="121" text-anchor="middle">52</text>
  <text class="fig-note" x="76" y="121" text-anchor="middle">120</text>
  <text class="fig-note" x="126" y="49" text-anchor="middle">34</text>
  <text class="fig-note" x="172" y="49" text-anchor="middle">70</text>
  <text class="fig-note" x="126" y="67" text-anchor="middle">29</text>
  <text class="fig-note" x="172" y="67" text-anchor="middle">55</text>
  <text class="fig-note" x="126" y="85" text-anchor="middle">52</text>
  <text class="fig-note" x="172" y="85" text-anchor="middle">120</text>
  <text class="fig-note" x="222" y="49" text-anchor="middle">34</text>
  <text class="fig-note" x="268" y="49" text-anchor="middle">70</text>
  <text class="fig-note" x="222" y="67" text-anchor="middle">41</text>
  <text class="fig-text" x="268" y="67" text-anchor="middle">80</text>
  <text class="fig-note" x="222" y="85" text-anchor="middle">29</text>
  <text class="fig-note" x="268" y="85" text-anchor="middle">55</text>
  <text class="fig-text" x="222" y="103" text-anchor="middle">37.5</text>
  <text class="fig-note" x="268" y="103" text-anchor="middle">90</text>
  <text class="fig-note" x="222" y="121" text-anchor="middle">52</text>
  <text class="fig-note" x="268" y="121" text-anchor="middle">120</text>
  <text class="fig-note" x="8" y="142">2 gaps</text>
  <text class="fig-note" x="104" y="104">lost: 41, 90</text>
  <text class="fig-note" x="200" y="142">2 guessed</text>
</svg>
```

```html figure=fills
<svg viewBox="0 0 300 442" role="img" aria-label="Top: a made-up monthly series over three years, rising from about 110 to about 320, with gaps in May, July and November of year 1. The mean of the 33 known months is 205, above every value of year 1. Below, year 1 four times, the gaps filled four ways and ringed. Zero drops each gap to 0. Last known value repeats the month before: 122, 148, 130. Mean puts 205 in every gap, far above its neighbours. Spline follows the curve: 130, 162, 105.">
  <style>.fills-dot { fill: var(--muted); } .fills-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="8" y="14">the whole series: 3 years</text>
  <path class="fig-line" d="M16 96 H288"/>
  <polyline class="fig-line" points="16,72.2 23.8,71.4 31.5,68.8 39.3,70.1"/>
  <circle class="fills-dot" cx="54.9" cy="64.6" r="1.5"/>
  <polyline class="fig-line" points="70.4,61.6 78.2,65 85.9,68.4"/>
  <polyline class="fig-line" points="101.5,71.8 109.3,59.9 117,58.7 124.8,54.8 132.6,56.8 140.3,52.5 148.1,48.7 155.9,45.1 163.7,44.5 171.4,49.3 179.2,54.4 187,58 194.7,59.3 202.5,47.8 210.3,46.4 218.1,41.5 225.8,43.8 233.6,38.3 241.4,33.4 249.1,28.5 256.9,27.7 264.7,34.3 272.5,40.6 280.2,45.5 288,47"/>
  <path class="fig-line fig-focus" d="M16 52.5 H288" stroke-dasharray="4 3"/>
  <text class="fig-note" x="16" y="46.5">mean 205</text>
  <text class="fig-note" x="58.7" y="110" text-anchor="middle">year 1</text>
  <text class="fig-note" x="152" y="110" text-anchor="middle">year 2</text>
  <text class="fig-note" x="245.3" y="110" text-anchor="middle">year 3</text>
  <text class="fig-text" x="8" y="138">zero</text>
  <path class="fig-line" d="M24 194 H284"/>
  <polyline class="fig-line" points="24,167.5 47.6,166.6 71.3,163.7 94.9,165.2 118.5,194 142.2,159 165.8,194 189.5,155.7 213.1,159.5 236.7,163.3 260.4,194 284,167.1"/>
  <circle class="fills-dot" cx="24" cy="167.5" r="2"/>
  <circle class="fills-dot" cx="47.6" cy="166.6" r="2"/>
  <circle class="fills-dot" cx="71.3" cy="163.7" r="2"/>
  <circle class="fills-dot" cx="94.9" cy="165.2" r="2"/>
  <circle class="fills-ring" cx="118.5" cy="194" r="3.5"/>
  <circle class="fills-dot" cx="142.2" cy="159" r="2"/>
  <circle class="fills-ring" cx="165.8" cy="194" r="3.5"/>
  <circle class="fills-dot" cx="189.5" cy="155.7" r="2"/>
  <circle class="fills-dot" cx="213.1" cy="159.5" r="2"/>
  <circle class="fills-dot" cx="236.7" cy="163.3" r="2"/>
  <circle class="fills-ring" cx="260.4" cy="194" r="3.5"/>
  <circle class="fills-dot" cx="284" cy="167.1" r="2"/>
  <text class="fig-text" x="8" y="214">last known value</text>
  <path class="fig-line" d="M24 270 H284"/>
  <polyline class="fig-line" points="24,243.5 47.6,242.6 71.3,239.7 94.9,241.2 118.5,241.2 142.2,235 165.8,235 189.5,231.7 213.1,235.5 236.7,239.3 260.4,239.3 284,243.1"/>
  <circle class="fills-dot" cx="24" cy="243.5" r="2"/>
  <circle class="fills-dot" cx="47.6" cy="242.6" r="2"/>
  <circle class="fills-dot" cx="71.3" cy="239.7" r="2"/>
  <circle class="fills-dot" cx="94.9" cy="241.2" r="2"/>
  <circle class="fills-ring" cx="118.5" cy="241.2" r="3.5"/>
  <circle class="fills-dot" cx="142.2" cy="235" r="2"/>
  <circle class="fills-ring" cx="165.8" cy="235" r="3.5"/>
  <circle class="fills-dot" cx="189.5" cy="231.7" r="2"/>
  <circle class="fills-dot" cx="213.1" cy="235.5" r="2"/>
  <circle class="fills-dot" cx="236.7" cy="239.3" r="2"/>
  <circle class="fills-ring" cx="260.4" cy="239.3" r="3.5"/>
  <circle class="fills-dot" cx="284" cy="243.1" r="2"/>
  <text class="fig-text" x="8" y="290">mean</text>
  <path class="fig-line" d="M24 346 H284"/>
  <polyline class="fig-line" points="24,319.5 47.6,318.6 71.3,315.7 94.9,317.2 118.5,297.5 142.2,311 165.8,297.5 189.5,307.7 213.1,311.5 236.7,315.3 260.4,297.5 284,319.1"/>
  <circle class="fills-dot" cx="24" cy="319.5" r="2"/>
  <circle class="fills-dot" cx="47.6" cy="318.6" r="2"/>
  <circle class="fills-dot" cx="71.3" cy="315.7" r="2"/>
  <circle class="fills-dot" cx="94.9" cy="317.2" r="2"/>
  <circle class="fills-ring" cx="118.5" cy="297.5" r="3.5"/>
  <circle class="fills-dot" cx="142.2" cy="311" r="2"/>
  <circle class="fills-ring" cx="165.8" cy="297.5" r="3.5"/>
  <circle class="fills-dot" cx="189.5" cy="307.7" r="2"/>
  <circle class="fills-dot" cx="213.1" cy="311.5" r="2"/>
  <circle class="fills-dot" cx="236.7" cy="315.3" r="2"/>
  <circle class="fills-ring" cx="260.4" cy="297.5" r="3.5"/>
  <circle class="fills-dot" cx="284" cy="319.1" r="2"/>
  <text class="fig-text" x="8" y="366">spline</text>
  <path class="fig-line" d="M24 422 H284"/>
  <polyline class="fig-line" points="24,395.5 47.6,394.6 71.3,391.7 94.9,393.2 118.5,391.3 142.2,387 165.8,383.7 189.5,383.7 213.1,387.5 236.7,391.3 260.4,397.2 284,395.1"/>
  <circle class="fills-dot" cx="24" cy="395.5" r="2"/>
  <circle class="fills-dot" cx="47.6" cy="394.6" r="2"/>
  <circle class="fills-dot" cx="71.3" cy="391.7" r="2"/>
  <circle class="fills-dot" cx="94.9" cy="393.2" r="2"/>
  <circle class="fills-ring" cx="118.5" cy="391.3" r="3.5"/>
  <circle class="fills-dot" cx="142.2" cy="387" r="2"/>
  <circle class="fills-ring" cx="165.8" cy="383.7" r="3.5"/>
  <circle class="fills-dot" cx="189.5" cy="383.7" r="2"/>
  <circle class="fills-dot" cx="213.1" cy="387.5" r="2"/>
  <circle class="fills-dot" cx="236.7" cy="391.3" r="2"/>
  <circle class="fills-ring" cx="260.4" cy="397.2" r="3.5"/>
  <circle class="fills-dot" cx="284" cy="395.1" r="2"/>
  <text class="fig-note" x="24" y="436" text-anchor="middle">J</text>
  <text class="fig-note" x="47.6" y="436" text-anchor="middle">F</text>
  <text class="fig-note" x="71.3" y="436" text-anchor="middle">M</text>
  <text class="fig-note" x="94.9" y="436" text-anchor="middle">A</text>
  <text class="fig-note" x="118.5" y="436" text-anchor="middle">M</text>
  <text class="fig-note" x="142.2" y="436" text-anchor="middle">J</text>
  <text class="fig-note" x="165.8" y="436" text-anchor="middle">J</text>
  <text class="fig-note" x="189.5" y="436" text-anchor="middle">A</text>
  <text class="fig-note" x="213.1" y="436" text-anchor="middle">S</text>
  <text class="fig-note" x="236.7" y="436" text-anchor="middle">O</text>
  <text class="fig-note" x="260.4" y="436" text-anchor="middle">N</text>
  <text class="fig-note" x="284" y="436" text-anchor="middle">D</text>
</svg>
```

```html figure=salaries
<svg viewBox="0 0 300 160" role="img" aria-label="Five salaries on a line from 0 to 200,000: four between 1,000 and 10,000 bunched at the left, one at 200,000 at the right. The mean, 43,600, is marked with a cross far from all five. Below, the salaries sorted: 1,000, 2,000, 5,000, 10,000, 200,000. The middle one, 5,000, is the median. 218,000 divided by 5 is the mean, 43,600.">
  <style>.salaries-dot { fill: var(--fg); } .salaries-cross { stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M16 52 H284 M16 49 V55 M150 49 V55 M284 49 V55"/>
  <circle class="salaries-dot" cx="17.3" cy="46" r="2.5"/>
  <circle class="salaries-dot" cx="18.7" cy="40" r="2.5"/>
  <circle class="salaries-dot" cx="22.7" cy="34" r="2.5"/>
  <circle class="salaries-dot" cx="29.4" cy="28" r="2.5"/>
  <circle class="salaries-dot" cx="284" cy="40" r="2.5"/>
  <path class="salaries-cross" d="M70.4 36 L78.4 44 M70.4 44 L78.4 36"/>
  <text class="fig-text" x="83.4" y="44">mean 43,600</text>
  <text class="fig-note" x="36" y="22">four salaries</text>
  <text class="fig-note" x="16" y="68" text-anchor="middle">0</text>
  <text class="fig-note" x="150" y="68" text-anchor="middle">100,000</text>
  <text class="fig-note" x="292" y="68" text-anchor="end">200,000</text>
  <text class="fig-note" x="8" y="92">sorted</text>
  <rect class="fig-box" x="8" y="98" width="52" height="24" rx="4"/>
  <rect class="fig-box" x="66" y="98" width="52" height="24" rx="4"/>
  <rect class="fig-box fig-focus" x="124" y="98" width="52" height="24" rx="4"/>
  <rect class="fig-box" x="182" y="98" width="52" height="24" rx="4"/>
  <rect class="fig-box" x="240" y="98" width="52" height="24" rx="4"/>
  <text class="fig-note" x="34" y="114" text-anchor="middle">1,000</text>
  <text class="fig-note" x="92" y="114" text-anchor="middle">2,000</text>
  <text class="fig-text" x="150" y="114" text-anchor="middle">5,000</text>
  <text class="fig-note" x="208" y="114" text-anchor="middle">10,000</text>
  <text class="fig-note" x="266" y="114" text-anchor="middle">200,000</text>
  <text class="fig-note" x="150" y="138" text-anchor="middle">middle value: median 5,000</text>
  <text class="fig-note" x="150" y="154" text-anchor="middle">mean: 218,000 / 5 = 43,600</text>
</svg>
```
