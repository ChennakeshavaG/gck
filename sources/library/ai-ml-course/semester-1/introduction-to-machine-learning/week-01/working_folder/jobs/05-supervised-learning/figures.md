## Figures

```html figure=kinds
<svg viewBox="0 0 300 186" role="img" aria-label="Two kinds of answer. Top: the label Job offered? has two possible values, Yes (a triangle) and No (a square), a category, so predicting it is classification. Bottom: the label Price is a point on a scale from 0 to 10,00,000 rupees, here 3,50,000, a number, so predicting it is regression.">
  <style>.kinds-mark { fill: none; stroke: var(--fg); }</style>
  <text class="fig-note" x="8" y="16">Job offered?</text>
  <text class="fig-text" x="292" y="16" text-anchor="end">classification</text>
  <rect class="fig-box" x="8" y="26" width="64" height="26" rx="3"/>
  <path class="kinds-mark" d="M24 34.5 L28.5 43.5 L19.5 43.5 z"/>
  <text class="fig-text" x="36" y="43">Yes</text>
  <rect class="fig-box" x="80" y="26" width="64" height="26" rx="3"/>
  <rect class="kinds-mark" x="91.5" y="34.5" width="9" height="9"/>
  <text class="fig-text" x="108" y="43">No</text>
  <text class="fig-note" x="8" y="72">a category: one of a fixed set</text>
  <text class="fig-note" x="8" y="102">Price (Rs.)</text>
  <text class="fig-text" x="292" y="102" text-anchor="end">regression</text>
  <path class="fig-line" d="M8 140 H292"/>
  <path class="fig-line" d="M8 140 V145 M150 140 V145 M292 140 V145"/>
  <path class="fig-line fig-focus" d="M107.4 128 V140" stroke-width="2"/>
  <text class="fig-text" x="107.4" y="122" text-anchor="middle">3,50,000</text>
  <text class="fig-note" x="8" y="158">0</text>
  <text class="fig-note" x="150" y="158" text-anchor="middle">5,00,000</text>
  <text class="fig-note" x="292" y="158" text-anchor="end">10,00,000</text>
  <text class="fig-note" x="8" y="178">a number: any amount on a scale</text>
</svg>
```

```html figure=cgpa
<svg viewBox="0 0 300 190" role="img" aria-label="The five students of the job table, one per row, sorted by CGPA and placed along a CGPA scale from 7 to 9.4. Student 4, 7.1, no offer; student 5, 8.2, no; student 3, 8.3, no; student 2, 8.4, yes; student 1, 9.1, yes. A shaded band from 8.3 to 8.4 marks where a cut-off could go. Below a line, a new student at 8.35 sits inside the band, with a question mark for the answer.">
  <style>.cgpa-band { fill: var(--accent); fill-opacity: 0.15; } .cgpa-mark { fill: var(--bg); stroke: var(--fg); } .cgpa-new { fill: var(--muted); } .fig-text.cgpa-q { fill: var(--accent); }</style>
  <rect class="cgpa-band" x="166.5" y="20" width="8.5" height="132"/>
  <text class="fig-note" x="8" y="14">No.</text>
  <text class="fig-note" x="170.75" y="14" text-anchor="middle">cut-off: anywhere here</text>
  <text class="fig-note" x="292" y="14" text-anchor="end">Job?</text>
  <text class="fig-note" x="8" y="38">4</text>
  <rect class="cgpa-mark" x="60" y="29.5" width="9" height="9"/>
  <text class="fig-text" x="55.5" y="38" text-anchor="end">7.1</text>
  <text class="fig-note" x="292" y="38" text-anchor="end">no</text>
  <text class="fig-note" x="8" y="58">5</text>
  <rect class="cgpa-mark" x="153.5" y="49.5" width="9" height="9"/>
  <text class="fig-text" x="149" y="58" text-anchor="end">8.2</text>
  <text class="fig-note" x="292" y="58" text-anchor="end">no</text>
  <text class="fig-note" x="8" y="78">3</text>
  <rect class="cgpa-mark" x="162" y="69.5" width="9" height="9"/>
  <text class="fig-text" x="157.5" y="78" text-anchor="end">8.3</text>
  <text class="fig-note" x="292" y="78" text-anchor="end">no</text>
  <text class="fig-note" x="8" y="98">2</text>
  <path class="cgpa-mark" d="M175 89.5 L179.5 98.5 L170.5 98.5 z"/>
  <text class="fig-text" x="184" y="98">8.4</text>
  <text class="fig-note" x="292" y="98" text-anchor="end">yes</text>
  <text class="fig-note" x="8" y="118">1</text>
  <path class="cgpa-mark" d="M234.5 109.5 L239 118.5 L230 118.5 z"/>
  <text class="fig-text" x="243.5" y="118">9.1</text>
  <text class="fig-note" x="292" y="118" text-anchor="end">yes</text>
  <path class="fig-line" d="M8 126 H292"/>
  <circle class="cgpa-new" cx="170.75" cy="142" r="3.5"/>
  <text class="fig-note" x="160.75" y="146" text-anchor="end">new student, 8.35</text>
  <text class="fig-text cgpa-q" x="292" y="146" text-anchor="end">?</text>
  <path class="fig-line" d="M56 164 H260"/>
  <path class="fig-line" d="M56 164 V169 M141 164 V169 M226 164 V169"/>
  <text class="fig-note" x="56" y="182" text-anchor="middle">7</text>
  <text class="fig-note" x="141" y="182" text-anchor="middle">8</text>
  <text class="fig-note" x="226" y="182" text-anchor="middle">9</text>
  <text class="fig-note" x="292" y="182" text-anchor="end">CGPA</text>
</svg>
```

```html figure=question
<svg viewBox="0 0 300 197" role="img" aria-label="One row of the used car table: Brand Honda City ZX, Year 2008, Engine 1100 cc, Mileage 10.5, Distance 45000 km, Cab? N, Price 3,50,000. Two columns of roles. For the price question, Price is the label y and the rest are features x: regression. For the brand question, Brand is the label y and Price is now a feature x: classification.">
  <style>.fig-text.question-y { fill: var(--accent); }</style>
  <text class="fig-note" x="196" y="14" text-anchor="middle">price?</text>
  <text class="fig-note" x="256" y="14" text-anchor="middle">brand?</text>
  <path class="fig-line" d="M8 22 H292"/>
  <text class="fig-note" x="8" y="38">Brand</text>
  <text class="fig-note" x="72" y="38">Honda City ZX</text>
  <text class="fig-note" x="196" y="38" text-anchor="middle">x</text>
  <rect class="fig-box fig-focus" x="243" y="27" width="26" height="14" rx="3"/>
  <text class="fig-text question-y" x="256" y="38" text-anchor="middle">y</text>
  <text class="fig-note" x="8" y="56">Year</text>
  <text class="fig-note" x="72" y="56">2008</text>
  <text class="fig-note" x="196" y="56" text-anchor="middle">x</text>
  <text class="fig-note" x="256" y="56" text-anchor="middle">x</text>
  <text class="fig-note" x="8" y="74">Engine</text>
  <text class="fig-note" x="72" y="74">1100 cc</text>
  <text class="fig-note" x="196" y="74" text-anchor="middle">x</text>
  <text class="fig-note" x="256" y="74" text-anchor="middle">x</text>
  <text class="fig-note" x="8" y="92">Mileage</text>
  <text class="fig-note" x="72" y="92">10.5</text>
  <text class="fig-note" x="196" y="92" text-anchor="middle">x</text>
  <text class="fig-note" x="256" y="92" text-anchor="middle">x</text>
  <text class="fig-note" x="8" y="110">Distance</text>
  <text class="fig-note" x="72" y="110">45000 km</text>
  <text class="fig-note" x="196" y="110" text-anchor="middle">x</text>
  <text class="fig-note" x="256" y="110" text-anchor="middle">x</text>
  <text class="fig-note" x="8" y="128">Cab?</text>
  <text class="fig-note" x="72" y="128">N</text>
  <text class="fig-note" x="196" y="128" text-anchor="middle">x</text>
  <text class="fig-note" x="256" y="128" text-anchor="middle">x</text>
  <text class="fig-note" x="8" y="146">Price</text>
  <text class="fig-note" x="72" y="146">3,50,000</text>
  <rect class="fig-box fig-focus" x="183" y="135" width="26" height="14" rx="3"/>
  <text class="fig-text question-y" x="196" y="146" text-anchor="middle">y</text>
  <text class="fig-text" x="256" y="146" text-anchor="middle">x</text>
  <path class="fig-line" d="M8 153 H292"/>
  <text class="fig-text" x="196" y="171" text-anchor="middle">regression</text>
  <text class="fig-text" x="292" y="189" text-anchor="end">classification</text>
</svg>
```

```html figure=bmi
<svg viewBox="0 0 300 136" role="img" aria-label="A table of three people. A: 1.75 m, 70 kg, BMI 22.9. B: 1.90 m, 82.5 kg, BMI 22.9. C: 1.55 m, 55 kg, BMI 22.9. The BMI column is outlined. For A, 70 divided by 1.75 squared is 22.9. From BMI alone all three look the same.">
  <text class="fig-note" x="84" y="16" text-anchor="middle">height (m)</text>
  <text class="fig-note" x="172" y="16" text-anchor="middle">weight (kg)</text>
  <text class="fig-text" x="244" y="16" text-anchor="middle">BMI</text>
  <path class="fig-line" d="M8 24 H292"/>
  <text class="fig-note" x="20" y="42" text-anchor="middle">A</text>
  <text class="fig-text" x="84" y="42" text-anchor="middle">1.75</text>
  <text class="fig-text" x="172" y="42" text-anchor="middle">70</text>
  <text class="fig-text" x="244" y="42" text-anchor="middle">22.9</text>
  <text class="fig-note" x="20" y="62" text-anchor="middle">B</text>
  <text class="fig-text" x="84" y="62" text-anchor="middle">1.90</text>
  <text class="fig-text" x="172" y="62" text-anchor="middle">82.5</text>
  <text class="fig-text" x="244" y="62" text-anchor="middle">22.9</text>
  <text class="fig-note" x="20" y="82" text-anchor="middle">C</text>
  <text class="fig-text" x="84" y="82" text-anchor="middle">1.55</text>
  <text class="fig-text" x="172" y="82" text-anchor="middle">55</text>
  <text class="fig-text" x="244" y="82" text-anchor="middle">22.9</text>
  <rect class="fig-line fig-focus" x="220" y="4" width="48" height="84" rx="3"/>
  <text class="fig-note" x="8" y="110">A: 70 / 1.75² = 22.9</text>
  <text class="fig-note" x="8" y="128">BMI alone: all three alike</text>
</svg>
```

```html figure=cutoff
<svg viewBox="0 0 300 148" role="img" aria-label="Eleven tumours on a scale of size from 0 to 40 mm. Malignant tumours, triangles on the upper row, at 16, 21, 27, 31 and 34 mm. Benign tumours, squares on the lower row, at 4, 7, 9, 12, 18 and 23 mm. A cut-off line at 15.5 mm: left of it says benign, right of it says malignant. The benign squares at 18 and 23 mm are right of the line and filled: the rule calls them malignant.">
  <style>.cutoff-ok { fill: var(--bg); stroke: var(--fg); } .cutoff-bad { fill: var(--accent); stroke: var(--accent); }</style>
  <text class="fig-text" x="128.88" y="14" text-anchor="middle">15.5 mm</text>
  <text class="fig-note" x="122.88" y="34" text-anchor="end">says benign</text>
  <text class="fig-note" x="134.88" y="34">says malignant</text>
  <path class="fig-line fig-focus" d="M128.88 20 V106"/>
  <path class="cutoff-ok" d="M132 54 L136 62 L128 62 z"/>
  <path class="cutoff-ok" d="M163.25 54 L167.25 62 L159.25 62 z"/>
  <path class="cutoff-ok" d="M200.75 54 L204.75 62 L196.75 62 z"/>
  <path class="cutoff-ok" d="M225.75 54 L229.75 62 L221.75 62 z"/>
  <path class="cutoff-ok" d="M244.5 54 L248.5 62 L240.5 62 z"/>
  <rect class="cutoff-ok" x="53" y="82" width="8" height="8"/>
  <rect class="cutoff-ok" x="71.75" y="82" width="8" height="8"/>
  <rect class="cutoff-ok" x="84.25" y="82" width="8" height="8"/>
  <rect class="cutoff-ok" x="103" y="82" width="8" height="8"/>
  <rect class="cutoff-bad" x="140.5" y="82" width="8" height="8"/>
  <rect class="cutoff-bad" x="171.75" y="82" width="8" height="8"/>
  <text class="fig-text" x="8" y="62">malignant</text>
  <text class="fig-text" x="292" y="90" text-anchor="end">benign</text>
  <path class="fig-line" d="M32 106 H282"/>
  <path class="fig-line" d="M32 106 V111 M94.5 106 V111 M157 106 V111 M219.5 106 V111 M282 106 V111"/>
  <text class="fig-note" x="32" y="124" text-anchor="middle">0</text>
  <text class="fig-note" x="94.5" y="124" text-anchor="middle">10</text>
  <text class="fig-note" x="157" y="124" text-anchor="middle">20</text>
  <text class="fig-note" x="219.5" y="124" text-anchor="middle">30</text>
  <text class="fig-note" x="282" y="124" text-anchor="middle">40</text>
  <text class="fig-note" x="157" y="140" text-anchor="middle">tumour size (mm)</text>
</svg>
```

```html figure=mistakes
<svg viewBox="0 0 300 162" role="img" aria-label="A step chart of the number of mistakes against the threshold T, from 0 to 40 mm. At T from 0 to 4 mm the count is 6, every tumour called malignant; at 34 mm and above it is 5, every tumour called benign. It falls to 2 and no lower, in three stretches: 12 to 16 mm, 18 to 21 mm and 23 to 27 mm, drawn in colour. A ring at 12 mm marks the threshold train keeps.">
  <style>.mistakes-ring { fill: var(--bg); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="12">mistakes</text>
  <path class="fig-line" d="M32 30 V120"/>
  <path class="fig-line" d="M28 120 H32 M28 106 H32 M28 92 H32 M28 78 H32 M28 64 H32 M28 50 H32 M28 36 H32"/>
  <text class="fig-note" x="24" y="124" text-anchor="end">0</text>
  <text class="fig-note" x="24" y="110" text-anchor="end">1</text>
  <text class="fig-note" x="24" y="96" text-anchor="end">2</text>
  <text class="fig-note" x="24" y="82" text-anchor="end">3</text>
  <text class="fig-note" x="24" y="68" text-anchor="end">4</text>
  <text class="fig-note" x="24" y="54" text-anchor="end">5</text>
  <text class="fig-note" x="24" y="40" text-anchor="end">6</text>
  <path class="fig-line" d="M32 120 H282"/>
  <path class="fig-line" d="M32 120 V125 M94.5 120 V125 M157 120 V125 M219.5 120 V125 M282 120 V125"/>
  <text class="fig-note" x="32" y="138" text-anchor="middle">0</text>
  <text class="fig-note" x="94.5" y="138" text-anchor="middle">10</text>
  <text class="fig-note" x="157" y="138" text-anchor="middle">20</text>
  <text class="fig-note" x="219.5" y="138" text-anchor="middle">30</text>
  <text class="fig-note" x="282" y="138" text-anchor="middle">40</text>
  <text class="fig-note" x="157" y="154" text-anchor="middle">threshold T (mm)</text>
  <path class="fig-line" d="M32 36 H57 V50 H75.75 V64 H88.25 V78 H107 V92 H132 V78 H144.5 V92 H163.25 V78 H175.75 V92 H200.75 V78 H225.75 V64 H244.5 V50 H282"/>
  <path class="fig-line fig-focus" d="M107 92 H132" stroke-width="2"/>
  <path class="fig-line fig-focus" d="M144.5 92 H163.25" stroke-width="2"/>
  <path class="fig-line fig-focus" d="M175.75 92 H200.75" stroke-width="2"/>
  <circle class="mistakes-ring" cx="107" cy="92" r="4"/>
  <text class="fig-text" x="107" y="112" text-anchor="middle">train keeps 12</text>
  <text class="fig-note" x="36" y="30">all malignant</text>
  <text class="fig-note" x="282" y="44" text-anchor="end">all benign</text>
</svg>
```

```html figure=whytwo
<svg viewBox="0 0 300 264" role="img" aria-label="Three copies of the tumour strip, malignant triangles above and benign squares below, with lines linking two pairs: malignant 16 mm with benign 18 mm, and malignant 21 mm with benign 23 mm. T = 14 mm: the benign 18 and 23 mm are wrong, 2 false alarms. T = 19.5 mm: the malignant 16 mm and the benign 23 mm are wrong, 1 of each. T = 25 mm: the malignant 16 and 21 mm are wrong, 2 missed cancers. In every copy exactly one tumour of each linked pair is wrong, and wrong tumours are filled.">
  <style>.whytwo-ok { fill: var(--bg); stroke: var(--fg); } .whytwo-bad { fill: var(--accent); stroke: var(--accent); } .whytwo-link { fill: none; stroke: var(--muted); stroke-dasharray: 3 2; }</style>
  <text class="fig-note" x="8" y="14">T = 14 mm</text>
  <text class="fig-text" x="292" y="14" text-anchor="end">2 false alarms</text>
  <path class="fig-line fig-focus" d="M119.5 22 V62"/>
  <path class="whytwo-link" d="M132 34 L144.5 52"/>
  <path class="whytwo-link" d="M163.25 34 L175.75 52"/>
  <path class="whytwo-ok" d="M132 30 L136 38 L128 38 z"/>
  <path class="whytwo-ok" d="M163.25 30 L167.25 38 L159.25 38 z"/>
  <path class="whytwo-ok" d="M200.75 30 L204.75 38 L196.75 38 z"/>
  <path class="whytwo-ok" d="M225.75 30 L229.75 38 L221.75 38 z"/>
  <path class="whytwo-ok" d="M244.5 30 L248.5 38 L240.5 38 z"/>
  <rect class="whytwo-ok" x="53" y="48" width="8" height="8"/>
  <rect class="whytwo-ok" x="71.75" y="48" width="8" height="8"/>
  <rect class="whytwo-ok" x="84.25" y="48" width="8" height="8"/>
  <rect class="whytwo-ok" x="103" y="48" width="8" height="8"/>
  <rect class="whytwo-bad" x="140.5" y="48" width="8" height="8"/>
  <rect class="whytwo-bad" x="171.75" y="48" width="8" height="8"/>
  <text class="fig-note" x="8" y="38">malignant</text>
  <text class="fig-note" x="292" y="56" text-anchor="end">benign</text>
  <text class="fig-note" x="8" y="88">T = 19.5 mm</text>
  <text class="fig-text" x="292" y="88" text-anchor="end">1 of each</text>
  <path class="fig-line fig-focus" d="M153.88 96 V136"/>
  <path class="whytwo-link" d="M132 108 L144.5 126"/>
  <path class="whytwo-link" d="M163.25 108 L175.75 126"/>
  <path class="whytwo-bad" d="M132 104 L136 112 L128 112 z"/>
  <path class="whytwo-ok" d="M163.25 104 L167.25 112 L159.25 112 z"/>
  <path class="whytwo-ok" d="M200.75 104 L204.75 112 L196.75 112 z"/>
  <path class="whytwo-ok" d="M225.75 104 L229.75 112 L221.75 112 z"/>
  <path class="whytwo-ok" d="M244.5 104 L248.5 112 L240.5 112 z"/>
  <rect class="whytwo-ok" x="53" y="122" width="8" height="8"/>
  <rect class="whytwo-ok" x="71.75" y="122" width="8" height="8"/>
  <rect class="whytwo-ok" x="84.25" y="122" width="8" height="8"/>
  <rect class="whytwo-ok" x="103" y="122" width="8" height="8"/>
  <rect class="whytwo-ok" x="140.5" y="122" width="8" height="8"/>
  <rect class="whytwo-bad" x="171.75" y="122" width="8" height="8"/>
  <text class="fig-note" x="8" y="162">T = 25 mm</text>
  <text class="fig-text" x="292" y="162" text-anchor="end">2 missed cancers</text>
  <path class="fig-line fig-focus" d="M188.25 170 V210"/>
  <path class="whytwo-link" d="M132 182 L144.5 200"/>
  <path class="whytwo-link" d="M163.25 182 L175.75 200"/>
  <path class="whytwo-bad" d="M132 178 L136 186 L128 186 z"/>
  <path class="whytwo-bad" d="M163.25 178 L167.25 186 L159.25 186 z"/>
  <path class="whytwo-ok" d="M200.75 178 L204.75 186 L196.75 186 z"/>
  <path class="whytwo-ok" d="M225.75 178 L229.75 186 L221.75 186 z"/>
  <path class="whytwo-ok" d="M244.5 178 L248.5 186 L240.5 186 z"/>
  <rect class="whytwo-ok" x="53" y="196" width="8" height="8"/>
  <rect class="whytwo-ok" x="71.75" y="196" width="8" height="8"/>
  <rect class="whytwo-ok" x="84.25" y="196" width="8" height="8"/>
  <rect class="whytwo-ok" x="103" y="196" width="8" height="8"/>
  <rect class="whytwo-ok" x="140.5" y="196" width="8" height="8"/>
  <rect class="whytwo-ok" x="171.75" y="196" width="8" height="8"/>
  <path class="fig-line" d="M32 222 H282"/>
  <path class="fig-line" d="M32 222 V227 M94.5 222 V227 M157 222 V227 M219.5 222 V227 M282 222 V227"/>
  <text class="fig-note" x="32" y="240" text-anchor="middle">0</text>
  <text class="fig-note" x="94.5" y="240" text-anchor="middle">10</text>
  <text class="fig-note" x="157" y="240" text-anchor="middle">20</text>
  <text class="fig-note" x="219.5" y="240" text-anchor="middle">30</text>
  <text class="fig-note" x="282" y="240" text-anchor="middle">40</text>
  <text class="fig-note" x="157" y="256" text-anchor="middle">tumour size (mm)</text>
</svg>
```

```html figure=twofeatures
<svg viewBox="0 0 300 230" role="img" aria-label="A scatter plot with tumour size from 0 to 40 mm across and patient age from 20 to 80 up. Six benign tumours, squares, lie to the lower left and five malignant tumours, triangles, to the upper right. A straight line sloping down separates them: says malignant above it, says benign below. The malignant 16 mm tumour is in a patient of 70 and the benign 18 mm tumour in a patient of 28.">
  <style>.twofeatures-mark { fill: var(--bg); stroke: var(--fg); }</style>
  <path class="fig-line" d="M44 26 V186 H284"/>
  <path class="fig-line" d="M44 186 V191 M104 186 V191 M164 186 V191 M224 186 V191 M284 186 V191 M39 186 H44 M39 108 H44 M39 30 H44"/>
  <text class="fig-note" x="44" y="204" text-anchor="middle">0</text>
  <text class="fig-note" x="104" y="204" text-anchor="middle">10</text>
  <text class="fig-note" x="164" y="204" text-anchor="middle">20</text>
  <text class="fig-note" x="224" y="204" text-anchor="middle">30</text>
  <text class="fig-note" x="284" y="204" text-anchor="middle">40</text>
  <text class="fig-note" x="164" y="222" text-anchor="middle">tumour size (mm)</text>
  <text class="fig-note" x="36" y="190" text-anchor="end">20</text>
  <text class="fig-note" x="36" y="112" text-anchor="end">50</text>
  <text class="fig-note" x="36" y="34" text-anchor="end">80</text>
  <text class="fig-note" x="52" y="20">age</text>
  <path class="fig-line fig-focus" d="M89 30 L269 186" stroke-width="2"/>
  <rect class="twofeatures-mark" x="63.5" y="155.5" width="9" height="9"/>
  <rect class="twofeatures-mark" x="81.5" y="116.5" width="9" height="9"/>
  <rect class="twofeatures-mark" x="93.5" y="168.5" width="9" height="9"/>
  <rect class="twofeatures-mark" x="111.5" y="103.5" width="9" height="9"/>
  <rect class="twofeatures-mark" x="147.5" y="160.7" width="9" height="9"/>
  <rect class="twofeatures-mark" x="177.5" y="142.5" width="9" height="9"/>
  <path class="twofeatures-mark" d="M140 51.5 L144.5 60.5 L135.5 60.5 z"/>
  <path class="twofeatures-mark" d="M170 77.5 L174.5 86.5 L165.5 86.5 z"/>
  <path class="twofeatures-mark" d="M206 103.5 L210.5 112.5 L201.5 112.5 z"/>
  <path class="twofeatures-mark" d="M230 61.9 L234.5 70.9 L225.5 70.9 z"/>
  <path class="twofeatures-mark" d="M248 116.5 L252.5 125.5 L243.5 125.5 z"/>
  <text class="fig-text" x="149" y="60">16 mm</text>
  <text class="fig-text" x="161" y="169.2">18 mm</text>
  <text class="fig-note" x="284" y="40" text-anchor="end">says malignant</text>
  <text class="fig-note" x="52" y="140">says benign</text>
  <text class="fig-note" x="100" y="32">boundary</text>
</svg>
```

```html figure=boundaries
<svg viewBox="0 0 300 142" role="img" aria-label="Three panels. One feature: squares and triangles on a line, divided by a single point. Two features: squares and triangles on a plane, divided by a straight line. Three features: a box drawn in perspective, cut by a flat sheet, with a square on one side and a triangle on the other.">
  <style>.boundaries-mark { fill: var(--bg); stroke: var(--fg); } .boundaries-edge { fill: none; stroke: var(--muted); } .boundaries-sheet { fill: var(--accent); fill-opacity: 0.15; stroke: var(--accent); }</style>
  <path class="fig-line" d="M10 60 H94"/>
  <rect class="boundaries-mark" x="14" y="56" width="8" height="8"/>
  <rect class="boundaries-mark" x="26" y="56" width="8" height="8"/>
  <rect class="boundaries-mark" x="38" y="56" width="8" height="8"/>
  <path class="boundaries-mark" d="M64 56 L68 64 L60 64 z"/>
  <path class="boundaries-mark" d="M76 56 L80 64 L72 64 z"/>
  <path class="boundaries-mark" d="M88 56 L92 64 L84 64 z"/>
  <path class="fig-line fig-focus" d="M53 44 V76" stroke-width="2"/>
  <path class="fig-line" d="M110 24 V96 H194"/>
  <rect class="boundaries-mark" x="118" y="80" width="8" height="8"/>
  <rect class="boundaries-mark" x="132" y="66" width="8" height="8"/>
  <rect class="boundaries-mark" x="122" y="54" width="8" height="8"/>
  <rect class="boundaries-mark" x="142" y="82" width="8" height="8"/>
  <path class="boundaries-mark" d="M168 32 L172 40 L164 40 z"/>
  <path class="boundaries-mark" d="M182 48 L186 56 L178 56 z"/>
  <path class="boundaries-mark" d="M180 60 L184 68 L176 68 z"/>
  <path class="boundaries-mark" d="M158 26 L162 34 L154 34 z"/>
  <path class="fig-line fig-focus" d="M134 26 L190 90" stroke-width="2"/>
  <path class="boundaries-edge" d="M210 96 L266 96 M266 96 L266 40 M266 40 L210 40 M210 40 L210 96 M232 78 L288 78 M288 78 L288 22 M288 22 L232 22 M232 22 L232 78 M210 96 L232 78 M266 96 L288 78 M266 40 L288 22 M210 40 L232 22"/>
  <path class="boundaries-sheet" d="M266 96 L288 78 L232 22 L210 40 z"/>
  <rect class="boundaries-mark" x="226" y="73.6" width="8" height="8"/>
  <path class="boundaries-mark" d="M265.8 35.4 L269.8 43.4 L261.8 43.4 z"/>
  <text class="fig-note" x="52" y="118" text-anchor="middle">1 feature</text>
  <text class="fig-text" x="52" y="134" text-anchor="middle">a point</text>
  <text class="fig-note" x="150" y="118" text-anchor="middle">2 features</text>
  <text class="fig-text" x="150" y="134" text-anchor="middle">a line</text>
  <text class="fig-note" x="248" y="118" text-anchor="middle">3 features</text>
  <text class="fig-text" x="248" y="134" text-anchor="middle">a flat sheet</text>
</svg>
```

```html figure=workflow
<svg viewBox="0 0 300 166" role="img" aria-label="Two rows. Training: images go to a features step, then to training, which also receives the labels y, and a model comes out. Predicting: a new image goes through the same features step, then into the same model, which answers apple. Dashed lines join the two features boxes and the two model boxes.">
  <style>.workflow-same { fill: none; stroke: var(--accent); stroke-dasharray: 4 3; }</style>
  <defs><marker id="workflow-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="8" y="16">Training</text>
  <rect class="fig-box" id="workflow-labels" x="161" y="24" width="78" height="22" rx="3"/>
  <text class="fig-note" x="200" y="39" text-anchor="middle">labels (y)</text>
  <rect class="fig-box" id="workflow-r1c1" x="8" y="58" width="70" height="28" rx="3"/>
  <text class="fig-note" x="43" y="76" text-anchor="middle">images</text>
  <rect class="fig-box fig-focus" id="workflow-r1c2" x="91" y="58" width="64" height="28" rx="3"/>
  <text class="fig-text" x="123" y="76" text-anchor="middle">features</text>
  <rect class="fig-box" id="workflow-r1c3" x="168" y="58" width="64" height="28" rx="3"/>
  <text class="fig-note" x="200" y="76" text-anchor="middle">training</text>
  <rect class="fig-box fig-focus" id="workflow-r1c4" x="245" y="58" width="47" height="28" rx="3"/>
  <text class="fig-text" x="268.5" y="76" text-anchor="middle">model</text>
  <path class="fig-line" d="M78 72 H91" marker-end="url(#workflow-arrow)" data-to="workflow-r1c2"/>
  <path class="fig-line" d="M155 72 H168" marker-end="url(#workflow-arrow)" data-to="workflow-r1c3"/>
  <path class="fig-line" d="M232 72 H245" marker-end="url(#workflow-arrow)" data-to="workflow-r1c4"/>
  <rect class="fig-box" id="workflow-r2c1" x="8" y="130" width="70" height="28" rx="3"/>
  <text class="fig-note" x="43" y="148" text-anchor="middle">new image</text>
  <rect class="fig-box fig-focus" id="workflow-r2c2" x="91" y="130" width="64" height="28" rx="3"/>
  <text class="fig-text" x="123" y="148" text-anchor="middle">features</text>
  <rect class="fig-box fig-focus" id="workflow-r2c3" x="168" y="130" width="64" height="28" rx="3"/>
  <text class="fig-text" x="200" y="148" text-anchor="middle">model</text>
  <rect class="fig-box" id="workflow-r2c4" x="245" y="130" width="47" height="28" rx="3"/>
  <text class="fig-note" x="268.5" y="148" text-anchor="middle">apple</text>
  <path class="fig-line" d="M78 144 H91" marker-end="url(#workflow-arrow)" data-to="workflow-r2c2"/>
  <path class="fig-line" d="M155 144 H168" marker-end="url(#workflow-arrow)" data-to="workflow-r2c3"/>
  <path class="fig-line" d="M232 144 H245" marker-end="url(#workflow-arrow)" data-to="workflow-r2c4"/>
  <path class="fig-line" d="M200 46 V58" marker-end="url(#workflow-arrow)" data-to="workflow-r1c3"/>
  <text class="fig-note" x="8" y="122">Predicting</text>
  <path class="workflow-same" d="M123 86 V130"/>
  <text class="fig-note" x="117" y="104" text-anchor="end">the same</text>
  <path class="workflow-same" d="M268.5 86 V108 H200 V130"/>
  <text class="fig-note" x="260.5" y="102" text-anchor="end">the same</text>
</svg>
```

```html figure=units
<svg viewBox="0 0 300 204" role="img" aria-label="A weight scale in kilograms where each tick is ten times the last: 0.1, 1, 10, 100, 1000. Training rows: two fruit, triangles, at 0.1 and 0.2 kg, and three animals, squares, at 20, 350 and 700 kg. A new apple sent in kilograms, 0.15, lands among the fruit. The same apple sent in grams, 150, is read as 150 kg and lands among the animals.">
  <style>.units-mark { fill: var(--bg); stroke: var(--fg); } .units-dot { fill: var(--muted); } .units-wrong { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">training rows</text>
  <path class="units-mark" d="M32 27.5 L36.5 36.5 L27.5 36.5 z"/>
  <path class="units-mark" d="M50.06 27.5 L54.56 36.5 L45.56 36.5 z"/>
  <rect class="units-mark" x="165.56" y="27.5" width="9" height="9"/>
  <rect class="units-mark" x="240.14" y="27.5" width="9" height="9"/>
  <rect class="units-mark" x="258.21" y="27.5" width="9" height="9"/>
  <text class="fig-note" x="41.03" y="54" text-anchor="middle">fruit</text>
  <text class="fig-note" x="216.38" y="54" text-anchor="middle">animals</text>
  <text class="fig-note" x="8" y="80">new apple, sent in kg</text>
  <circle class="units-dot" cx="42.57" cy="96" r="3.5"/>
  <text class="fig-text" x="51.57" y="100">0.15</text>
  <text class="fig-note" x="8" y="124">the same apple, sent in grams</text>
  <circle class="units-wrong" cx="222.57" cy="140" r="3.5"/>
  <text class="fig-text" x="213.57" y="144" text-anchor="end">150</text>
  <path class="fig-line" d="M32 160 H272"/>
  <path class="fig-line" d="M32 160 V165 M92 160 V165 M152 160 V165 M212 160 V165 M272 160 V165"/>
  <text class="fig-note" x="32" y="178" text-anchor="middle">0.1</text>
  <text class="fig-note" x="92" y="178" text-anchor="middle">1</text>
  <text class="fig-note" x="152" y="178" text-anchor="middle">10</text>
  <text class="fig-note" x="212" y="178" text-anchor="middle">100</text>
  <text class="fig-note" x="272" y="178" text-anchor="middle">1000</text>
  <text class="fig-note" x="152" y="196" text-anchor="middle">weight read as kg</text>
</svg>
```

```html figure=through
<svg viewBox="0 0 300 170" role="img" aria-label="Two panels. Classification, with feature 1 across and feature 2 up: squares to the lower left and triangles to the upper right, with a straight boundary running between the two groups. Regression, with a feature across and the label up: eight points rising from left to right, with a straight line running through the middle of them.">
  <style>.through-mark { fill: var(--bg); stroke: var(--fg); } .through-dot { fill: var(--fg); }</style>
  <path class="fig-line" d="M12 20 V112 H142"/>
  <rect class="through-mark" x="23.5" y="93.5" width="9" height="9"/>
  <rect class="through-mark" x="39.5" y="79.5" width="9" height="9"/>
  <rect class="through-mark" x="29.5" y="65.5" width="9" height="9"/>
  <rect class="through-mark" x="55.5" y="95.5" width="9" height="9"/>
  <rect class="through-mark" x="47.5" y="57.5" width="9" height="9"/>
  <path class="through-mark" d="M96 31.5 L100.5 40.5 L91.5 40.5 z"/>
  <path class="through-mark" d="M118 47.5 L122.5 56.5 L113.5 56.5 z"/>
  <path class="through-mark" d="M104 59.5 L108.5 68.5 L99.5 68.5 z"/>
  <path class="through-mark" d="M126 25.5 L130.5 34.5 L121.5 34.5 z"/>
  <path class="through-mark" d="M82 27.5 L86.5 36.5 L77.5 36.5 z"/>
  <path class="fig-line fig-focus" d="M44 24 L138 104" stroke-width="2"/>
  <path class="fig-line" d="M162 20 V112 H292"/>
  <path class="fig-line fig-focus" d="M168 97.57 L288 40.18" stroke-width="2"/>
  <circle class="through-dot" cx="176" cy="96.3" r="3"/>
  <circle class="through-dot" cx="191" cy="85.94" r="3"/>
  <circle class="through-dot" cx="206" cy="81.54" r="3"/>
  <circle class="through-dot" cx="221" cy="69.67" r="3"/>
  <circle class="through-dot" cx="236" cy="59.93" r="3"/>
  <circle class="through-dot" cx="251" cy="56.12" r="3"/>
  <circle class="through-dot" cx="266" cy="54.85" r="3"/>
  <circle class="through-dot" cx="281" cy="44.71" r="3"/>
  <text class="fig-note" x="16" y="14">feature 2</text>
  <text class="fig-note" x="142" y="126" text-anchor="end">feature 1</text>
  <text class="fig-note" x="166" y="14">label</text>
  <text class="fig-note" x="292" y="126" text-anchor="end">feature</text>
  <text class="fig-text" x="77" y="146" text-anchor="middle">classification</text>
  <text class="fig-note" x="77" y="162" text-anchor="middle">between the classes</text>
  <text class="fig-text" x="227" y="146" text-anchor="middle">regression</text>
  <text class="fig-note" x="227" y="162" text-anchor="middle">through the points</text>
</svg>
```

```html figure=fit
<svg viewBox="0 0 300 178" role="img" aria-label="Thirteen points, one per measured year, nearly level at first and then falling faster. A dashed straight line and a solid curve are both fitted to them and both pass close to the points. Both continue past the last point to a later year, marked by a dotted line, where the curve is far below the straight line; the gap between them there is marked.">
  <style>.fit-point { fill: var(--fg); } .fit-straight { fill: none; stroke: var(--muted); stroke-dasharray: 5 4; } .fit-curve { fill: none; stroke: var(--muted); } .fit-later { fill: none; stroke: var(--muted); stroke-dasharray: 2 3; }</style>
  <path class="fig-line" d="M36 24 V156 H284"/>
  <text class="fig-note" x="42" y="16">ice extent</text>
  <text class="fig-note" x="115" y="172" text-anchor="middle">year</text>
  <path class="fit-later" d="M227.5 30 V156"/>
  <text class="fig-note" x="227.5" y="172" text-anchor="middle">a later year</text>
  <path class="fit-straight" d="M40 24.51 L227.5 99.77"/>
  <polyline class="fit-curve" points="40,34.17 44.69,34.13 49.38,34.23 54.06,34.44 58.75,34.78 63.44,35.24 68.12,35.83 72.81,36.53 77.5,37.37 82.19,38.32 86.88,39.4 91.56,40.6 96.25,41.93 100.94,43.38 105.62,44.95 110.31,46.65 115,48.47 119.69,50.41 124.38,52.48 129.06,54.67 133.75,56.98 138.44,59.42 143.12,61.98 147.81,64.66 152.5,67.47 157.19,70.4 161.88,73.46 166.56,76.63 171.25,79.94 175.94,83.36 180.62,86.91 185.31,90.58 190,94.37 194.69,98.29 199.38,102.34 204.06,106.5 208.75,110.79 213.44,115.2 218.12,119.74 222.81,124.4 227.5,129.18"/>
  <circle class="fit-point" cx="40" cy="34.74" r="3"/>
  <circle class="fit-point" cx="52.5" cy="34.38" r="3"/>
  <circle class="fit-point" cx="65" cy="33.01" r="3"/>
  <circle class="fit-point" cx="77.5" cy="38.24" r="3"/>
  <circle class="fit-point" cx="90" cy="40.74" r="3"/>
  <circle class="fit-point" cx="102.5" cy="43.78" r="3"/>
  <circle class="fit-point" cx="115" cy="51.02" r="3"/>
  <circle class="fit-point" cx="127.5" cy="53.92" r="3"/>
  <circle class="fit-point" cx="140" cy="59.09" r="3"/>
  <circle class="fit-point" cx="152.5" cy="64.74" r="3"/>
  <circle class="fit-point" cx="165" cy="77.26" r="3"/>
  <circle class="fit-point" cx="177.5" cy="84.18" r="3"/>
  <circle class="fit-point" cx="190" cy="94.88" r="3"/>
  <path class="fig-line fig-focus" d="M223.5 99.77 H231.5 M227.5 99.77 V129.18 M223.5 129.18 H231.5" stroke-width="2"/>
  <text class="fig-note" x="234.5" y="103.77">straight</text>
  <text class="fig-note" x="234.5" y="133.18">curved</text>
</svg>
```

```html figure=error
<svg viewBox="0 0 300 160" role="img" aria-label="A price scale from 2,50,000 to 5,50,000 rupees with a dashed vertical line at 3,50,000, the price the car sold for. A predicted price of 3,40,000, a ring just left of the line, is off by 10,000. A predicted price of 5,00,000, a ring far to the right, is off by 1,50,000; a line joins each ring to the true price.">
  <style>.error-true { fill: none; stroke: var(--accent); stroke-dasharray: 4 3; } .error-ring { fill: var(--bg); stroke: var(--fg); }</style>
  <text class="fig-note" x="116" y="16">sold for 3,50,000</text>
  <path class="error-true" d="M108 6 V118"/>
  <path class="fig-line" d="M99.2 44 H108"/>
  <circle class="error-ring" cx="99.2" cy="44" r="3.5"/>
  <text class="fig-note" x="91.2" y="48" text-anchor="end">3,40,000</text>
  <text class="fig-text" x="116" y="48">off by 10,000</text>
  <path class="fig-line" d="M108 88 H240"/>
  <circle class="error-ring" cx="240" cy="88" r="3.5"/>
  <text class="fig-text" x="174" y="80" text-anchor="middle">off by 1,50,000</text>
  <path class="fig-line" d="M20 118 H284"/>
  <path class="fig-line" d="M64 118 V123 M152 118 V123 M240 118 V123"/>
  <text class="fig-note" x="64" y="136" text-anchor="middle">3,00,000</text>
  <text class="fig-note" x="152" y="136" text-anchor="middle">4,00,000</text>
  <text class="fig-note" x="240" y="136" text-anchor="middle">5,00,000</text>
  <text class="fig-note" x="150" y="154" text-anchor="middle">price (Rs.)</text>
</svg>
```
