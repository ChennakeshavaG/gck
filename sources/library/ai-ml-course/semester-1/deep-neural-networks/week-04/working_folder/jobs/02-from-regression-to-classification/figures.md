## Figures

```html figure=threshold
<svg viewBox="0 0 300 182" role="img" aria-label="Two number lines of predicted risk from 0 to 4, one above the other, with the same three predictions, 1.2, 2.8 and 3.2. Top: one cut at 2.5 makes two classes; 1.2 is no, 2.8 and 3.2 are yes. Bottom: two cuts, at 2 and 3, make three classes; 1.2 is no, 2.8 is maybe and 3.2 is yes.">
  <style>.threshold-yes { fill: var(--accent); fill-opacity: 0.14; } .threshold-maybe { fill: var(--muted); fill-opacity: 0.14; } .threshold-cut { fill: none; stroke: var(--accent); stroke-width: 2; } .threshold-dot { fill: var(--fg); }</style>
  <text class="fig-text" x="8" y="12">one cut: K = 2</text>
  <rect class="threshold-yes" x="182.5" y="28" width="97.5" height="32"/>
  <path class="fig-line" d="M20 52.5 H280"/>
  <path class="threshold-cut" d="M182.5 26 V62"/>
  <text class="fig-text" x="182.5" y="22" text-anchor="middle">2.5</text>
  <circle class="threshold-dot" cx="98.0" cy="52" r="4"/>
  <text class="fig-note" x="98.0" y="42" text-anchor="middle">1.2</text>
  <circle class="threshold-dot" cx="202.0" cy="52" r="4"/>
  <text class="fig-text" x="202.0" y="42" text-anchor="middle">2.8</text>
  <circle class="threshold-dot" cx="228.0" cy="52" r="4"/>
  <text class="fig-text" x="228.0" y="42" text-anchor="middle">3.2</text>
  <text class="fig-note" x="101.25" y="76" text-anchor="middle">no</text>
  <text class="fig-note" x="231.25" y="76" text-anchor="middle">yes</text>
  <text class="fig-text" x="8" y="108">two cuts: K = 3</text>
  <rect class="threshold-maybe" x="150" y="124" width="65" height="32"/>
  <rect class="threshold-yes" x="215" y="124" width="65" height="32"/>
  <path class="fig-line" d="M20 148.5 H280"/>
  <path class="threshold-cut" d="M150 122 V158"/>
  <text class="fig-text" x="150" y="118" text-anchor="middle">2</text>
  <path class="threshold-cut" d="M215 122 V158"/>
  <text class="fig-text" x="215" y="118" text-anchor="middle">3</text>
  <circle class="threshold-dot" cx="98.0" cy="148" r="4"/>
  <text class="fig-note" x="98.0" y="138" text-anchor="middle">1.2</text>
  <circle class="threshold-dot" cx="202.0" cy="148" r="4"/>
  <text class="fig-text" x="202.0" y="138" text-anchor="middle">2.8</text>
  <circle class="threshold-dot" cx="228.0" cy="148" r="4"/>
  <text class="fig-text" x="228.0" y="138" text-anchor="middle">3.2</text>
  <text class="fig-note" x="85.0" y="172" text-anchor="middle">no</text>
  <text class="fig-note" x="182.5" y="172" text-anchor="middle">maybe</text>
  <text class="fig-note" x="247.5" y="172" text-anchor="middle">yes</text>
</svg>
```

```html figure=kinds
<svg viewBox="0 0 300 178" role="img" aria-label="Three rows, one per kind of classification. Binary: an email, two boxes, not spam and spam, with spam chosen, so y = 1. Multi-class: a handwritten digit, ten boxes 0 to 9, with exactly one, 7, chosen, so y = 7. Multi-label: a film, four boxes, action, comedy, horror and romance, with two chosen, action and comedy, so y = (1, 1, 0, 0).">
  <style>.kinds-box { fill: var(--surface); stroke: var(--muted); } .kinds-on { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="14">binary</text>
  <text class="fig-text" x="292" y="14" text-anchor="end">y = 1</text>
  <rect class="kinds-box" x="8.5" y="22.5" width="139.0" height="24" rx="3"/>
  <text class="fig-note" x="78.0" y="38.5" text-anchor="middle">not spam</text>
  <rect class="kinds-on" x="152.5" y="22.5" width="139.0" height="24" rx="3"/>
  <text class="fig-text" x="222.0" y="38.5" text-anchor="middle">spam</text>
  <text class="fig-text" x="8" y="76">multi-class</text>
  <text class="fig-text" x="292" y="76" text-anchor="end">y = 7</text>
  <rect class="kinds-box" x="8.5" y="84.5" width="23.8" height="24" rx="3"/>
  <text class="fig-note" x="20.4" y="100.5" text-anchor="middle">0</text>
  <rect class="kinds-box" x="37.3" y="84.5" width="23.8" height="24" rx="3"/>
  <text class="fig-note" x="49.2" y="100.5" text-anchor="middle">1</text>
  <rect class="kinds-box" x="66.1" y="84.5" width="23.8" height="24" rx="3"/>
  <text class="fig-note" x="78.0" y="100.5" text-anchor="middle">2</text>
  <rect class="kinds-box" x="94.9" y="84.5" width="23.8" height="24" rx="3"/>
  <text class="fig-note" x="106.8" y="100.5" text-anchor="middle">3</text>
  <rect class="kinds-box" x="123.7" y="84.5" width="23.8" height="24" rx="3"/>
  <text class="fig-note" x="135.6" y="100.5" text-anchor="middle">4</text>
  <rect class="kinds-box" x="152.5" y="84.5" width="23.8" height="24" rx="3"/>
  <text class="fig-note" x="164.4" y="100.5" text-anchor="middle">5</text>
  <rect class="kinds-box" x="181.3" y="84.5" width="23.8" height="24" rx="3"/>
  <text class="fig-note" x="193.2" y="100.5" text-anchor="middle">6</text>
  <rect class="kinds-on" x="210.1" y="84.5" width="23.8" height="24" rx="3"/>
  <text class="fig-text" x="222.0" y="100.5" text-anchor="middle">7</text>
  <rect class="kinds-box" x="238.9" y="84.5" width="23.8" height="24" rx="3"/>
  <text class="fig-note" x="250.8" y="100.5" text-anchor="middle">8</text>
  <rect class="kinds-box" x="267.7" y="84.5" width="23.8" height="24" rx="3"/>
  <text class="fig-note" x="279.6" y="100.5" text-anchor="middle">9</text>
  <text class="fig-text" x="8" y="138">multi-label</text>
  <text class="fig-text" x="292" y="138" text-anchor="end">y = (1, 1, 0, 0)</text>
  <rect class="kinds-on" x="8.5" y="146.5" width="67.0" height="24" rx="3"/>
  <text class="fig-text" x="42.0" y="162.5" text-anchor="middle">action</text>
  <rect class="kinds-on" x="80.5" y="146.5" width="67.0" height="24" rx="3"/>
  <text class="fig-text" x="114.0" y="162.5" text-anchor="middle">comedy</text>
  <rect class="kinds-box" x="152.5" y="146.5" width="67.0" height="24" rx="3"/>
  <text class="fig-note" x="186.0" y="162.5" text-anchor="middle">horror</text>
  <rect class="kinds-box" x="224.5" y="146.5" width="67.0" height="24" rx="3"/>
  <text class="fig-note" x="258.0" y="162.5" text-anchor="middle">romance</text>
</svg>
```

```html figure=boundary
<svg viewBox="0 0 300 232" role="img" aria-label="A scatter plot with feature x1 across and feature x2 up. Class 0, squares, sits to the upper left and class 1, triangles, to the lower right. A straight line, the decision boundary, runs diagonally between them: the side above it says 0 and the side below it says 1. Two points are on the wrong side and drawn hollow: one triangle among the squares and one square among the triangles.">
  <style>.boundary-mark { fill: var(--fg); } .boundary-wrong { fill: none; stroke: var(--accent); stroke-width: 1.5; } .boundary-line { fill: none; stroke: var(--accent); stroke-width: 2; }</style>
  <path class="fig-line" d="M44 20 V196 H288"/>
  <path class="boundary-line" d="M68 187.5 L284 34.5"/>
  <rect class="boundary-mark" x="68.8" y="86.6" width="8" height="8"/>
  <rect class="boundary-mark" x="92.8" y="45.8" width="8" height="8"/>
  <rect class="boundary-mark" x="107.2" y="113.8" width="8" height="8"/>
  <rect class="boundary-mark" x="116.8" y="56.0" width="8" height="8"/>
  <rect class="boundary-mark" x="78.4" y="134.2" width="8" height="8"/>
  <rect class="boundary-mark" x="160.0" y="49.2" width="8" height="8"/>
  <rect class="boundary-mark" x="136.0" y="28.8" width="8" height="8"/>
  <path class="boundary-mark" d="M192.8 157.0 L197.8 166.5 L187.8 166.5 z"/>
  <path class="boundary-mark" d="M212.0 116.2 L217.0 125.7 L207.0 125.7 z"/>
  <path class="boundary-mark" d="M240.8 140.0 L245.8 149.5 L235.8 149.5 z"/>
  <path class="boundary-mark" d="M188.0 177.4 L193.0 186.9 L183.0 186.9 z"/>
  <path class="boundary-mark" d="M264.8 112.8 L269.8 122.3 L259.8 122.3 z"/>
  <path class="boundary-mark" d="M269.6 153.6 L274.6 163.1 L264.6 163.1 z"/>
  <path class="boundary-mark" d="M226.4 174.0 L231.4 183.5 L221.4 183.5 z"/>
  <path class="boundary-wrong" d="M154.4 89.0 L159.4 98.5 L149.4 98.5 z"/>
  <rect class="boundary-wrong" x="232.0" y="79.8" width="8" height="8"/>
  <text class="fig-note" x="154.4" y="82" text-anchor="middle">wrong side</text>
  <text class="fig-note" x="236.0" y="108" text-anchor="middle">wrong side</text>
  <text class="fig-text" x="53.6" y="23.2">says 0</text>
  <text class="fig-text" x="284" y="188" text-anchor="end">says 1</text>
  <text class="fig-note" x="278" y="30.5" text-anchor="end">boundary</text>
  <text class="fig-note" x="288" y="214" text-anchor="end">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="20" y="30">x<tspan dy="3">2</tspan></text>
</svg>
```

```html figure=straight
<svg viewBox="0 0 300 220" role="img" aria-label="Seven students: four who studied 1 to 4 hours and failed, drawn as squares at 0, and three who studied 6 to 8 hours and passed, drawn as triangles at 1. A straight line fitted to them by least squares runs from minus 0.39 at 0 hours to 1.46 at 10 hours. It is below 0 for the students at 1 and 2 hours and above 1 for the student at 8 hours, so it leaves the band from 0 to 1, the only values a probability can take, at both ends.">
  <style>.straight-band { fill: var(--muted); fill-opacity: 0.14; } .straight-mark { fill: var(--fg); } .straight-fit { fill: none; stroke: var(--accent); stroke-width: 2; } .straight-end { fill: var(--accent); }</style>
  <rect class="straight-band" x="44" y="64" width="240" height="80"/>
  <path class="fig-line" d="M44 24 V184 H284"/>
  <path class="fig-line" d="M39 144 H44 M39 104.0 H44 M39 64 H44"/>
  <text class="fig-note" x="35" y="148" text-anchor="end">0</text>
  <text class="fig-note" x="35" y="108.0" text-anchor="end">0.5</text>
  <text class="fig-note" x="35" y="68" text-anchor="end">1</text>
  <path class="fig-line" d="M44 184 V189 M92 184 V189 M140 184 V189 M188 184 V189 M236 184 V189 M284 184 V189"/>
  <text class="fig-note" x="44" y="202" text-anchor="middle">0</text>
  <text class="fig-note" x="92" y="202" text-anchor="middle">2</text>
  <text class="fig-note" x="140" y="202" text-anchor="middle">4</text>
  <text class="fig-note" x="188" y="202" text-anchor="middle">6</text>
  <text class="fig-note" x="236" y="202" text-anchor="middle">8</text>
  <text class="fig-note" x="284" y="202" text-anchor="middle">10</text>
  <text class="fig-note" x="164" y="216" text-anchor="middle">hours studied</text>
  <text class="fig-note" x="52" y="20">ŷ</text>
  <text class="fig-text" x="280" y="100" text-anchor="end">probabilities</text>
  <text class="fig-text" x="280" y="114" text-anchor="end">0 to 1</text>
  <path class="straight-fit" d="M44 175.2 L284 27.3"/>
  <rect class="straight-mark" x="64.0" y="140.0" width="8" height="8"/>
  <rect class="straight-mark" x="88.0" y="140.0" width="8" height="8"/>
  <rect class="straight-mark" x="112.0" y="140.0" width="8" height="8"/>
  <rect class="straight-mark" x="136.0" y="140.0" width="8" height="8"/>
  <path class="straight-mark" d="M188.0 59.0 L193.0 68.5 L183.0 68.5 z"/>
  <path class="straight-mark" d="M212.0 59.0 L217.0 68.5 L207.0 68.5 z"/>
  <path class="straight-mark" d="M236.0 59.0 L241.0 68.5 L231.0 68.5 z"/>
  <circle class="straight-end" cx="44" cy="175.2" r="3"/>
  <circle class="straight-end" cx="284" cy="27.3" r="3"/>
  <text class="fig-text" x="58" y="181">-0.39, below 0</text>
  <text class="fig-text" x="266" y="22" text-anchor="end">1.46, above 1</text>
</svg>
```

```html figure=outlier
<svg viewBox="0 0 300 282" role="img" aria-label="Two panels on the same scale, hours studied from 0 to 22. Top: the seven students, four fails at 1 to 4 hours and three passes at 6 to 8 hours, with the least squares line; it crosses 0.5 at 4.8 hours, and every student is on the right side. Bottom: the same seven plus one more pass at 20 hours. The line is much flatter and crosses 0.5 at 6.4 hours, so the student who studied 6 hours and passed now gets 0.48 and is called a fail.">
  <style>.outlier-mark { fill: var(--fg); } .outlier-wrong { fill: none; stroke: var(--accent); stroke-width: 1.5; } .outlier-fit { fill: none; stroke: var(--accent); stroke-width: 2; } .outlier-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; } .outlier-grid { fill: none; stroke: var(--line); }</style>
  <text class="fig-text" x="8" y="14">7 students</text>
  <path class="outlier-grid" d="M44 50 H286 M44 75.0 H286 M44 100 H286"/>
  <path class="fig-line" d="M44 24 V125.0 H286"/>
  <text class="fig-note" x="38" y="104" text-anchor="end">0</text>
  <text class="fig-note" x="38" y="79.0" text-anchor="end">0.5</text>
  <text class="fig-note" x="38" y="54" text-anchor="end">1</text>
  <path class="outlier-fit" d="M44 119.5 L156.4 25.0"/>
  <path class="outlier-cut" d="M97.0 75.0 V125.0"/>
  <text class="fig-text" x="102.0" y="119.0">4.8</text>
  <rect class="outlier-mark" x="51.0" y="96.0" width="8" height="8"/>
  <rect class="outlier-mark" x="62.0" y="96.0" width="8" height="8"/>
  <rect class="outlier-mark" x="73.0" y="96.0" width="8" height="8"/>
  <rect class="outlier-mark" x="84.0" y="96.0" width="8" height="8"/>
  <path class="outlier-mark" d="M110.0 45.0 L115.0 54.5 L105.0 54.5 z"/>
  <path class="outlier-mark" d="M121.0 45.0 L126.0 54.5 L116.0 54.5 z"/>
  <path class="outlier-mark" d="M132.0 45.0 L137.0 54.5 L127.0 54.5 z"/>
  <path class="fig-line" d="M44 125.0 V130.0 M99 125.0 V130.0 M154 125.0 V130.0 M209 125.0 V130.0 M264 125.0 V130.0"/>
  <text class="fig-text" x="8" y="136">8 students</text>
  <path class="outlier-grid" d="M44 172 H286 M44 197.0 H286 M44 222 H286"/>
  <path class="fig-line" d="M44 146 V247.0 H286"/>
  <text class="fig-note" x="38" y="226" text-anchor="end">0</text>
  <text class="fig-note" x="38" y="201.0" text-anchor="end">0.5</text>
  <text class="fig-note" x="38" y="176" text-anchor="end">1</text>
  <path class="outlier-fit" d="M44 216.5 L286.0 149.3"/>
  <path class="outlier-cut" d="M114.1 197.0 V247.0"/>
  <text class="fig-text" x="119.1" y="241.0">6.4</text>
  <rect class="outlier-mark" x="51.0" y="218.0" width="8" height="8"/>
  <rect class="outlier-mark" x="62.0" y="218.0" width="8" height="8"/>
  <rect class="outlier-mark" x="73.0" y="218.0" width="8" height="8"/>
  <rect class="outlier-mark" x="84.0" y="218.0" width="8" height="8"/>
  <path class="outlier-wrong" d="M110.0 167.0 L115.0 176.5 L105.0 176.5 z"/>
  <path class="outlier-mark" d="M121.0 167.0 L126.0 176.5 L116.0 176.5 z"/>
  <path class="outlier-mark" d="M132.0 167.0 L137.0 176.5 L127.0 176.5 z"/>
  <path class="outlier-mark" d="M264.0 167.0 L269.0 176.5 L259.0 176.5 z"/>
  <text class="fig-note" x="119" y="160">now 0.48: fail</text>
  <path class="fig-line" d="M44 247.0 V252.0 M99 247.0 V252.0 M154 247.0 V252.0 M209 247.0 V252.0 M264 247.0 V252.0"/>
  <text class="fig-note" x="44" y="265.0" text-anchor="middle">0</text>
  <text class="fig-note" x="99" y="265.0" text-anchor="middle">5</text>
  <text class="fig-note" x="154" y="265.0" text-anchor="middle">10</text>
  <text class="fig-note" x="209" y="265.0" text-anchor="middle">15</text>
  <text class="fig-note" x="264" y="265.0" text-anchor="middle">20</text>
  <text class="fig-note" x="286" y="279.0" text-anchor="end">hours</text>
</svg>
```
