## Figures

```html figure=news
<svg viewBox="0 0 300 222" role="img" aria-label="The same 20 people drawn twice as squares; a filled square has the disease and an empty square does not. All 20 people: the top row of 11 is labelled 11 negative and the bottom row of 9 is labelled 9 positive; 8 squares are filled, 1 in the top row and 7 in the bottom row, so 8 of 20 have the disease, 0.4. After a negative test: the 11 people of the negative row are boxed; the positive row is faded and labelled 9 positive: out. 1 of the 11 has the disease, about 0.09.">
  <style>.news-sick { fill: var(--accent); } .news-well { fill: none; stroke: var(--fg); stroke-width: 1.2; } .news-box { fill: none; stroke: var(--fg); stroke-width: 1.5; } .news-fade { opacity: 0.3; }</style>
  <text class="fig-text" x="8" y="14">all 20 people</text>
  <g data-count="20">
  <rect data-item class="news-sick" x="12" y="24" width="14" height="14" rx="2"/><rect data-item class="news-well" x="30" y="24" width="14" height="14" rx="2"/><rect data-item class="news-well" x="48" y="24" width="14" height="14" rx="2"/><rect data-item class="news-well" x="66" y="24" width="14" height="14" rx="2"/><rect data-item class="news-well" x="84" y="24" width="14" height="14" rx="2"/><rect data-item class="news-well" x="102" y="24" width="14" height="14" rx="2"/><rect data-item class="news-well" x="120" y="24" width="14" height="14" rx="2"/><rect data-item class="news-well" x="138" y="24" width="14" height="14" rx="2"/><rect data-item class="news-well" x="156" y="24" width="14" height="14" rx="2"/><rect data-item class="news-well" x="174" y="24" width="14" height="14" rx="2"/><rect data-item class="news-well" x="192" y="24" width="14" height="14" rx="2"/>
  <rect data-item class="news-sick" x="12" y="50" width="14" height="14" rx="2"/><rect data-item class="news-sick" x="30" y="50" width="14" height="14" rx="2"/><rect data-item class="news-sick" x="48" y="50" width="14" height="14" rx="2"/><rect data-item class="news-sick" x="66" y="50" width="14" height="14" rx="2"/><rect data-item class="news-sick" x="84" y="50" width="14" height="14" rx="2"/><rect data-item class="news-sick" x="102" y="50" width="14" height="14" rx="2"/><rect data-item class="news-sick" x="120" y="50" width="14" height="14" rx="2"/><rect data-item class="news-well" x="138" y="50" width="14" height="14" rx="2"/><rect data-item class="news-well" x="156" y="50" width="14" height="14" rx="2"/>
  </g>
  <text class="fig-note" x="218" y="35">11 negative</text>
  <text class="fig-note" x="178" y="61">9 positive</text>
  <text class="fig-note" x="8" y="84">filled: disease, empty: no disease</text>
  <text class="fig-text" x="8" y="106">disease: 8 of 20 = 0.4</text>
  <text class="fig-text" x="8" y="134">given a negative test: 11 people</text>
  <rect class="news-box" x="6" y="141" width="206" height="26" rx="2"/>
  <g data-count="20">
  <rect data-item class="news-sick" x="12" y="147" width="14" height="14" rx="2"/><rect data-item class="news-well" x="30" y="147" width="14" height="14" rx="2"/><rect data-item class="news-well" x="48" y="147" width="14" height="14" rx="2"/><rect data-item class="news-well" x="66" y="147" width="14" height="14" rx="2"/><rect data-item class="news-well" x="84" y="147" width="14" height="14" rx="2"/><rect data-item class="news-well" x="102" y="147" width="14" height="14" rx="2"/><rect data-item class="news-well" x="120" y="147" width="14" height="14" rx="2"/><rect data-item class="news-well" x="138" y="147" width="14" height="14" rx="2"/><rect data-item class="news-well" x="156" y="147" width="14" height="14" rx="2"/><rect data-item class="news-well" x="174" y="147" width="14" height="14" rx="2"/><rect data-item class="news-well" x="192" y="147" width="14" height="14" rx="2"/>
  <g class="news-fade"><rect data-item class="news-sick" x="12" y="175" width="14" height="14" rx="2"/><rect data-item class="news-sick" x="30" y="175" width="14" height="14" rx="2"/><rect data-item class="news-sick" x="48" y="175" width="14" height="14" rx="2"/><rect data-item class="news-sick" x="66" y="175" width="14" height="14" rx="2"/><rect data-item class="news-sick" x="84" y="175" width="14" height="14" rx="2"/><rect data-item class="news-sick" x="102" y="175" width="14" height="14" rx="2"/><rect data-item class="news-sick" x="120" y="175" width="14" height="14" rx="2"/><rect data-item class="news-well" x="138" y="175" width="14" height="14" rx="2"/><rect data-item class="news-well" x="156" y="175" width="14" height="14" rx="2"/></g>
  </g>
  <text class="fig-note" x="218" y="158">11 negative</text>
  <text class="fig-note" x="178" y="186">9 positive: out</text>
  <text class="fig-text" x="8" y="212">disease: 1 of 11</text>
</svg>
```

```html figure=formula
<svg viewBox="0 0 300 168" role="img" aria-label="The two formulas, one above the other. P(B given A) equals P(A and B) over P(A). P(A given B) equals P(A and B) over P(B). The tops are the same, the chance that both happen. Each bottom is the probability of the event after the bar, underlined together with that event.">
  <style>.formula-acc { fill: var(--accent); } .formula-mark { stroke: var(--accent); stroke-width: 1.5; fill: none; } .formula-bar { stroke: var(--fg); fill: none; }</style>
  <text class="fig-note" x="200" y="16" text-anchor="middle">top: both happen</text>
  <text class="fig-text" x="124" y="56" text-anchor="end">P(B | A)</text>
  <text class="fig-text" x="140" y="56" text-anchor="middle">=</text>
  <text class="fig-text" x="200" y="44" text-anchor="middle">P(A and B)</text>
  <path class="formula-bar" d="M160 51 H240"/>
  <text class="fig-text formula-acc" x="200" y="68" text-anchor="middle">P(A)</text>
  <path class="formula-mark" d="M110.8 61 H117.4 M186.8 72 H213.2"/>
  <text class="fig-text" x="124" y="118" text-anchor="end">P(A | B)</text>
  <text class="fig-text" x="140" y="118" text-anchor="middle">=</text>
  <text class="fig-text" x="200" y="106" text-anchor="middle">P(A and B)</text>
  <path class="formula-bar" d="M160 113 H240"/>
  <text class="fig-text formula-acc" x="200" y="130" text-anchor="middle">P(B)</text>
  <path class="formula-mark" d="M110.8 123 H117.4 M186.8 134 H213.2"/>
  <text class="fig-note" x="150" y="158" text-anchor="middle">bottom: the event after the bar</text>
</svg>
```

```html figure=twoways
<svg viewBox="0 0 300 140" role="img" aria-label="Two rows of squares. Top: the 11 people who tested negative; one of them, ringed and filled, has the disease, so P(B given A) is 1/11, about 0.09. Bottom: the 8 people with the disease, all filled; the same ringed person is the one who tested negative, so P(A given B) is 1/8, 0.125.">
  <style>.twoways-both { fill: var(--accent); } .twoways-well { fill: none; stroke: var(--muted); } .twoways-ring { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="14">given A, a negative test: 11</text>
  <g data-count="11"><rect data-item class="twoways-both" x="12" y="22" width="16" height="16" rx="2"/><rect data-item class="twoways-well" x="36" y="22" width="16" height="16" rx="2"/><rect data-item class="twoways-well" x="60" y="22" width="16" height="16" rx="2"/><rect data-item class="twoways-well" x="84" y="22" width="16" height="16" rx="2"/><rect data-item class="twoways-well" x="108" y="22" width="16" height="16" rx="2"/><rect data-item class="twoways-well" x="132" y="22" width="16" height="16" rx="2"/><rect data-item class="twoways-well" x="156" y="22" width="16" height="16" rx="2"/><rect data-item class="twoways-well" x="180" y="22" width="16" height="16" rx="2"/><rect data-item class="twoways-well" x="204" y="22" width="16" height="16" rx="2"/><rect data-item class="twoways-well" x="228" y="22" width="16" height="16" rx="2"/><rect data-item class="twoways-well" x="252" y="22" width="16" height="16" rx="2"/></g>
  <rect class="twoways-ring" x="8" y="18" width="24" height="24" rx="2"/>
  <text class="fig-text" x="8" y="58">P(B | A) = 1/11</text>
  <text class="fig-text" x="8" y="86">given B, the disease: 8</text>
  <g data-count="8"><rect data-item class="twoways-both" x="12" y="94" width="16" height="16" rx="2"/><rect data-item class="twoways-both" x="36" y="94" width="16" height="16" rx="2"/><rect data-item class="twoways-both" x="60" y="94" width="16" height="16" rx="2"/><rect data-item class="twoways-both" x="84" y="94" width="16" height="16" rx="2"/><rect data-item class="twoways-both" x="108" y="94" width="16" height="16" rx="2"/><rect data-item class="twoways-both" x="132" y="94" width="16" height="16" rx="2"/><rect data-item class="twoways-both" x="156" y="94" width="16" height="16" rx="2"/><rect data-item class="twoways-both" x="180" y="94" width="16" height="16" rx="2"/></g>
  <rect class="twoways-ring" x="8" y="90" width="24" height="24" rx="2"/>
  <text class="fig-text" x="8" y="130">P(A | B) = 1/8</text>
</svg>
```

```html figure=apart
<svg viewBox="0 0 300 368" role="img" aria-label="100 students as two Venn pictures, A the 50 who play cricket and B the 10 who play football; the circles are to scale with each other, the box is not. Regions: 42 cricket only, 8 both, 2 football only, 48 neither. Top: given B, everything outside B is faded and excluded, B is shaded as the new sample space, and the 8 in both are 8 of 10, 0.8. Bottom: given A, everything outside A is excluded, A is shaded as the new sample space, and the same 8 are 8 of 50, 0.16.">
  <style>.apart-gone { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; } .apart-new { fill: var(--accent); fill-opacity: 0.12; stroke: var(--accent); stroke-width: 1.5; } .apart-shade { fill: var(--accent); fill-opacity: 0.25; } .apart-acc { fill: var(--accent); } .apart-lead { stroke: var(--muted); fill: none; }</style>
  <text class="fig-text apart-acc" x="8" y="16">given B, football: 8 of 10 = 0.8</text>
  <rect class="apart-gone" x="8" y="26" width="284" height="144" rx="4"/>
  <circle class="apart-gone" cx="110" cy="91" r="52"/>
  <circle class="apart-new" cx="149.11" cy="91" r="23.26"/>
  <path class="apart-shade" d="M157.21 69.2 A23.26 23.26 0 1 0 157.21 112.8 A52 52 0 0 0 157.21 69.2 Z"/>
  <text class="fig-note" x="14" y="44">A cricket</text>
  <text class="fig-text" x="180" y="66">B football</text>
  <text class="fig-note" x="91.93" y="95" text-anchor="middle">42</text>
  <text class="fig-text" x="143.93" y="95" text-anchor="middle">8</text>
  <path class="apart-lead" d="M167.18 91 H184"/>
  <text class="fig-text" x="188" y="95">2</text>
  <text class="fig-note" x="262" y="95" text-anchor="middle">48</text>
  <text class="fig-note" x="14" y="164">outside B: excluded</text>
  <text class="fig-note" x="286" y="164" text-anchor="end">S: 100</text>
  <text class="fig-text apart-acc" x="8" y="206">given A, cricket: 8 of 50 = 0.16</text>
  <rect class="apart-gone" x="8" y="216" width="284" height="144" rx="4"/>
  <circle class="apart-new" cx="110" cy="281" r="52"/>
  <circle class="apart-gone" cx="149.11" cy="281" r="23.26"/>
  <path class="apart-shade" d="M157.21 259.2 A23.26 23.26 0 1 0 157.21 302.8 A52 52 0 0 0 157.21 259.2 Z"/>
  <text class="fig-text" x="14" y="234">A cricket</text>
  <text class="fig-note" x="180" y="256">B football</text>
  <text class="fig-text" x="91.93" y="285" text-anchor="middle">42</text>
  <text class="fig-text" x="143.93" y="285" text-anchor="middle">8</text>
  <path class="apart-lead" d="M167.18 281 H184"/>
  <text class="fig-note" x="188" y="285">2</text>
  <text class="fig-note" x="262" y="285" text-anchor="middle">48</text>
  <text class="fig-note" x="14" y="354">outside A: excluded</text>
  <text class="fig-note" x="286" y="354" text-anchor="end">S: 100</text>
</svg>
```

```html figure=shrink
<svg viewBox="0 0 300 344" role="img" aria-label="The clinic as two Venn pictures, with A the 11 negative tests and B the 8 people with the disease. Regions: 10 in A only, 1 in both, 7 in B only, 2 in neither, 20 in all. Top: only the overlap is shaded, measured against the whole sample space S: P(A and B) is 1/20. Bottom: everything outside B is faded and excluded, B is shaded as the new sample space, and the overlap is measured against it: P(A given B) is 1/8, which equals 1/20 divided by 8/20.">
  <style>.shrink-frame { fill: none; stroke: var(--muted); } .shrink-gone { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; } .shrink-circle { fill: none; stroke: var(--fg); stroke-width: 1.5; } .shrink-new { fill: var(--accent); fill-opacity: 0.12; stroke: var(--accent); stroke-width: 1.5; } .shrink-shade { fill: var(--accent); fill-opacity: 0.25; } .shrink-acc { fill: var(--accent); }</style>
  <text class="fig-text shrink-acc" x="8" y="16">in S: P(A and B) = 1/20</text>
  <path class="shrink-shade" d="M150 51.53 A48 48 0 0 1 150 126.47 A48 48 0 0 1 150 51.53 Z"/>
  <rect class="shrink-frame" x="8" y="26" width="284" height="126" rx="4"/>
  <circle class="shrink-circle" cx="120" cy="89" r="48"/>
  <circle class="shrink-circle" cx="180" cy="89" r="48"/>
  <text class="fig-note" x="14" y="44">A negative</text>
  <text class="fig-note" x="286" y="44" text-anchor="end">B disease</text>
  <text class="fig-text" x="96" y="93" text-anchor="middle">10</text>
  <text class="fig-text" x="150" y="93" text-anchor="middle">1</text>
  <text class="fig-text" x="204" y="93" text-anchor="middle">7</text>
  <text class="fig-text" x="262" y="93" text-anchor="middle">2</text>
  <text class="fig-note" x="284" y="146" text-anchor="end">S: 20</text>
  <text class="fig-text shrink-acc" x="8" y="176">given B, 8 with disease: P(A | B) = 1/8</text>
  <rect class="shrink-gone" x="8" y="186" width="284" height="132" rx="4"/>
  <circle class="shrink-new" cx="180" cy="249" r="48"/>
  <path class="shrink-shade" d="M150 211.53 A48 48 0 0 1 150 286.47 A48 48 0 0 1 150 211.53 Z"/>
  <circle class="shrink-gone" cx="120" cy="249" r="48"/>
  <text class="fig-note" x="14" y="204">A negative</text>
  <text class="fig-note" x="286" y="204" text-anchor="end">B: the new S</text>
  <text class="fig-note" x="96" y="253" text-anchor="middle">10</text>
  <text class="fig-text" x="150" y="253" text-anchor="middle">1</text>
  <text class="fig-text" x="204" y="253" text-anchor="middle">7</text>
  <text class="fig-note" x="262" y="253" text-anchor="middle">2</text>
  <text class="fig-note" x="14" y="311">outside B: excluded</text>
  <text class="fig-text" x="8" y="338">(1/20) / (8/20) = 1/8</text>
</svg>
```
