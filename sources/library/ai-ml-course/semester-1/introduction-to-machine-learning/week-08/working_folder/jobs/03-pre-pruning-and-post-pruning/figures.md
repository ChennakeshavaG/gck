## Figures

```html figure=stopped
<svg viewBox="0 0 300 196" role="img" aria-label="Shape at the root. Round is a pure leaf, Reject. Square stops at gain 0.811 and becomes the leaf Allow. Oval has gain 0.918 and is split by Colour: Green Reject, Brown Allow.">
  <style>.stopped-new { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <line class="fig-line" x1="150" y1="32" x2="46" y2="76"/>
  <line class="fig-line" x1="150" y1="32" x2="136" y2="76"/>
  <line class="fig-line" x1="150" y1="32" x2="238" y2="76"/>
  <line class="fig-line" x1="238" y1="100" x2="198" y2="164"/>
  <line class="fig-line" x1="238" y1="100" x2="264" y2="164"/>
  <rect class="fig-box" x="125.5" y="8" width="49" height="24" rx="3"/>
  <text class="fig-text" x="150" y="24" text-anchor="middle">Shape</text>
  <rect class="fig-box" x="18.2" y="76" width="55.6" height="24" rx="12"/>
  <text class="fig-text" x="46" y="92" text-anchor="middle">Reject</text>
  <rect class="stopped-new" x="111.5" y="76" width="49" height="24" rx="12"/>
  <text class="fig-text" x="136" y="92" text-anchor="middle">Allow</text>
  <rect class="fig-box" x="210.2" y="76" width="55.6" height="24" rx="3"/>
  <text class="fig-text" x="238" y="92" text-anchor="middle">Colour</text>
  <rect class="fig-box" x="170.2" y="164" width="55.6" height="24" rx="12"/>
  <text class="fig-text" x="198" y="180" text-anchor="middle">Reject</text>
  <rect class="fig-box" x="239.5" y="164" width="49" height="24" rx="12"/>
  <text class="fig-text" x="264" y="180" text-anchor="middle">Allow</text>
  <text class="fig-note" x="84" y="50" text-anchor="end">Round</text>
  <text class="fig-note" x="147" y="68" text-anchor="start">Square</text>
  <text class="fig-note" x="206" y="50" text-anchor="start">Oval</text>
  <text class="fig-note" x="46" y="116" text-anchor="middle">pure</text>
  <text class="fig-text" x="136" y="116" text-anchor="middle">gain 0.811</text>
  <text class="fig-text" x="136" y="132" text-anchor="middle">stop here</text>
  <text class="fig-note" x="284" y="116" text-anchor="end">0.918</text>
  <text class="fig-note" x="208" y="136" text-anchor="end">Green</text>
  <text class="fig-note" x="258" y="136" text-anchor="start">Brown</text>
</svg>
```

```html figure=busfull
<svg viewBox="0 0 300 226" role="img" aria-label="The full tree. Weather at the root. Rain asks Colour: Red is Late with 4 rows, Blue is On time with 1 row. Dry asks Time: Peak is Late with 2 rows, Off is On time with 3 rows.">
  <style>.busfull-new { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <line class="fig-line" x1="150" y1="32" x2="78" y2="80"/>
  <line class="fig-line" x1="150" y1="32" x2="222" y2="80"/>
  <line class="fig-line" x1="78" y1="104" x2="42" y2="156"/>
  <line class="fig-line" x1="78" y1="104" x2="114" y2="156"/>
  <line class="fig-line" x1="222" y1="104" x2="188" y2="156"/>
  <line class="fig-line" x1="222" y1="104" x2="256" y2="156"/>
  <rect class="fig-box" x="118.9" y="8" width="62.2" height="24" rx="3"/>
  <text class="fig-text" x="150" y="24" text-anchor="middle">Weather</text>
  <text class="fig-note" x="104" y="54" text-anchor="end">Rain</text>
  <text class="fig-note" x="196" y="54" text-anchor="start">Dry</text>
  <rect class="fig-box" x="50.2" y="80" width="55.6" height="24" rx="3"/>
  <text class="fig-text" x="78" y="96" text-anchor="middle">Colour</text>
  <rect class="fig-box" x="200.8" y="80" width="42.4" height="24" rx="3"/>
  <text class="fig-text" x="222" y="96" text-anchor="middle">Time</text>
  <rect class="fig-box" x="20.8" y="156" width="42.4" height="24" rx="12"/>
  <text class="fig-text" x="42" y="172" text-anchor="middle">Late</text>
  <rect class="busfull-new" x="82.9" y="156" width="62.2" height="24" rx="12"/>
  <text class="fig-text" x="114" y="172" text-anchor="middle">On time</text>
  <text class="fig-note" x="54" y="132" text-anchor="end">Red</text>
  <text class="fig-note" x="104" y="132" text-anchor="start">Blue</text>
  <text class="fig-note" x="42" y="196" text-anchor="middle">4</text>
  <text class="fig-text" x="114" y="196" text-anchor="middle">1</text>
  <text class="fig-note" x="150" y="216" text-anchor="middle">training rows in each leaf</text>
  <rect class="fig-box" x="164" y="156" width="48" height="24" rx="12"/>
  <text class="fig-text" x="188" y="172" text-anchor="middle">Late</text>
  <rect class="fig-box" x="224.9" y="156" width="62.2" height="24" rx="12"/>
  <text class="fig-text" x="256" y="172" text-anchor="middle">On time</text>
  <text class="fig-note" x="200" y="132" text-anchor="end">Peak</text>
  <text class="fig-note" x="246" y="132" text-anchor="start">Off</text>
  <text class="fig-note" x="188" y="196" text-anchor="middle">2</text>
  <text class="fig-note" x="256" y="196" text-anchor="middle">3</text>
  <text class="fig-note" x="38" y="96" text-anchor="end">4, 1</text>
  <text class="fig-note" x="258" y="96" text-anchor="start">2, 3</text>
  <text class="fig-note" x="192" y="24" text-anchor="start">6, 4</text>
</svg>
```

```html figure=trials
<svg viewBox="0 0 300 250" role="img" aria-label="Validation rows A to F under three trees. Full tree: A, B and C wrong, 3 of 6 right. Colour pruned: only C wrong, 5 of 6. Time pruned: A, B, C and D wrong, 2 of 6.">
  <style>.trials-wrong { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <text class="fig-note" x="65" y="18" text-anchor="middle">Rain</text>
  <text class="fig-note" x="187" y="18" text-anchor="middle">Dry</text>
  <text class="fig-text" x="8" y="44" text-anchor="start">Full tree</text>
  <rect class="trials-wrong" x="8" y="52" width="34" height="42" rx="3"/>
  <text class="fig-text" x="25" y="67" text-anchor="middle">A</text>
  <path class="fig-line fig-focus" d="M 20 76 l 10 10 m 0 -10 l -10 10"/>
  <rect class="trials-wrong" x="46" y="52" width="34" height="42" rx="3"/>
  <text class="fig-text" x="63" y="67" text-anchor="middle">B</text>
  <path class="fig-line fig-focus" d="M 58 76 l 10 10 m 0 -10 l -10 10"/>
  <rect class="trials-wrong" x="84" y="52" width="34" height="42" rx="3"/>
  <text class="fig-text" x="101" y="67" text-anchor="middle">C</text>
  <path class="fig-line fig-focus" d="M 96 76 l 10 10 m 0 -10 l -10 10"/>
  <rect class="fig-box" x="132" y="52" width="34" height="42" rx="3"/>
  <text class="fig-note" x="149" y="67" text-anchor="middle">D</text>
  <path class="fig-line" d="M 144 81 l 4 5 l 7 -10"/>
  <rect class="fig-box" x="170" y="52" width="34" height="42" rx="3"/>
  <text class="fig-note" x="187" y="67" text-anchor="middle">E</text>
  <path class="fig-line" d="M 182 81 l 4 5 l 7 -10"/>
  <rect class="fig-box" x="208" y="52" width="34" height="42" rx="3"/>
  <text class="fig-note" x="225" y="67" text-anchor="middle">F</text>
  <path class="fig-line" d="M 220 81 l 4 5 l 7 -10"/>
  <text class="fig-text" x="294" y="77" text-anchor="end">3 of 6</text>
  <text class="fig-text" x="8" y="118" text-anchor="start">Colour pruned</text>
  <rect class="fig-box" x="8" y="126" width="34" height="42" rx="3"/>
  <text class="fig-note" x="25" y="141" text-anchor="middle">A</text>
  <path class="fig-line" d="M 20 155 l 4 5 l 7 -10"/>
  <rect class="fig-box" x="46" y="126" width="34" height="42" rx="3"/>
  <text class="fig-note" x="63" y="141" text-anchor="middle">B</text>
  <path class="fig-line" d="M 58 155 l 4 5 l 7 -10"/>
  <rect class="trials-wrong" x="84" y="126" width="34" height="42" rx="3"/>
  <text class="fig-text" x="101" y="141" text-anchor="middle">C</text>
  <path class="fig-line fig-focus" d="M 96 150 l 10 10 m 0 -10 l -10 10"/>
  <rect class="fig-box" x="132" y="126" width="34" height="42" rx="3"/>
  <text class="fig-note" x="149" y="141" text-anchor="middle">D</text>
  <path class="fig-line" d="M 144 155 l 4 5 l 7 -10"/>
  <rect class="fig-box" x="170" y="126" width="34" height="42" rx="3"/>
  <text class="fig-note" x="187" y="141" text-anchor="middle">E</text>
  <path class="fig-line" d="M 182 155 l 4 5 l 7 -10"/>
  <rect class="fig-box" x="208" y="126" width="34" height="42" rx="3"/>
  <text class="fig-note" x="225" y="141" text-anchor="middle">F</text>
  <path class="fig-line" d="M 220 155 l 4 5 l 7 -10"/>
  <text class="fig-text" x="294" y="151" text-anchor="end">5 of 6</text>
  <text class="fig-text" x="8" y="192" text-anchor="start">Time pruned</text>
  <rect class="trials-wrong" x="8" y="200" width="34" height="42" rx="3"/>
  <text class="fig-text" x="25" y="215" text-anchor="middle">A</text>
  <path class="fig-line fig-focus" d="M 20 224 l 10 10 m 0 -10 l -10 10"/>
  <rect class="trials-wrong" x="46" y="200" width="34" height="42" rx="3"/>
  <text class="fig-text" x="63" y="215" text-anchor="middle">B</text>
  <path class="fig-line fig-focus" d="M 58 224 l 10 10 m 0 -10 l -10 10"/>
  <rect class="trials-wrong" x="84" y="200" width="34" height="42" rx="3"/>
  <text class="fig-text" x="101" y="215" text-anchor="middle">C</text>
  <path class="fig-line fig-focus" d="M 96 224 l 10 10 m 0 -10 l -10 10"/>
  <rect class="trials-wrong" x="132" y="200" width="34" height="42" rx="3"/>
  <text class="fig-text" x="149" y="215" text-anchor="middle">D</text>
  <path class="fig-line fig-focus" d="M 144 224 l 10 10 m 0 -10 l -10 10"/>
  <rect class="fig-box" x="170" y="200" width="34" height="42" rx="3"/>
  <text class="fig-note" x="187" y="215" text-anchor="middle">E</text>
  <path class="fig-line" d="M 182 229 l 4 5 l 7 -10"/>
  <rect class="fig-box" x="208" y="200" width="34" height="42" rx="3"/>
  <text class="fig-note" x="225" y="215" text-anchor="middle">F</text>
  <path class="fig-line" d="M 220 229 l 4 5 l 7 -10"/>
  <text class="fig-text" x="294" y="225" text-anchor="end">2 of 6</text>
</svg>
```

```html figure=pruned
<svg viewBox="0 0 300 208" role="img" aria-label="The pruned tree. Weather at the root. Rain is the leaf Late, where Colour was pruned first. Dry still asks Time, checked second and kept. The root was checked third and kept.">
  <style>.pruned-new { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <line class="fig-line" x1="150" y1="32" x2="78" y2="80"/>
  <line class="fig-line" x1="150" y1="32" x2="222" y2="80"/>
  <line class="fig-line" x1="222" y1="104" x2="188" y2="156"/>
  <line class="fig-line" x1="222" y1="104" x2="256" y2="156"/>
  <rect class="fig-box" x="118.9" y="8" width="62.2" height="24" rx="3"/>
  <text class="fig-text" x="150" y="24" text-anchor="middle">Weather</text>
  <text class="fig-note" x="104" y="54" text-anchor="end">Rain</text>
  <text class="fig-note" x="196" y="54" text-anchor="start">Dry</text>
  <rect class="pruned-new" x="56.8" y="80" width="42.4" height="24" rx="12"/>
  <text class="fig-text" x="78" y="96" text-anchor="middle">Late</text>
  <rect class="fig-box" x="200.8" y="80" width="42.4" height="24" rx="3"/>
  <text class="fig-text" x="222" y="96" text-anchor="middle">Time</text>
  <rect class="fig-box" x="164" y="156" width="48" height="24" rx="12"/>
  <text class="fig-text" x="188" y="172" text-anchor="middle">Late</text>
  <rect class="fig-box" x="224.9" y="156" width="62.2" height="24" rx="12"/>
  <text class="fig-text" x="256" y="172" text-anchor="middle">On time</text>
  <text class="fig-note" x="200" y="132" text-anchor="end">Peak</text>
  <text class="fig-note" x="246" y="132" text-anchor="start">Off</text>
  <text class="fig-note" x="188" y="196" text-anchor="middle">2</text>
  <text class="fig-note" x="256" y="196" text-anchor="middle">3</text>
  <text class="fig-text" x="78" y="122" text-anchor="middle">1: Colour pruned</text>
  <text class="fig-note" x="194" y="96" text-anchor="end">2: kept</text>
  <text class="fig-note" x="192" y="24" text-anchor="start">3: kept</text>
</svg>
```

```html figure=loantree
<svg viewBox="0 0 300 256" role="img" aria-label="The loan tree. Owners: No, rows 1, 4, 7. Others by Marital Status. Married: No, rows 2, 9. Single or Divorced by Income: up to 85K No, rows 3, 6, 8, with row 8 wrong; above, Yes, rows 5, 10.">
  <style>.loantree-new { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <line class="fig-line" x1="110" y1="32" x2="32" y2="72"/>
  <line class="fig-line" x1="110" y1="32" x2="164" y2="72"/>
  <line class="fig-line" x1="164" y1="96" x2="98" y2="136"/>
  <line class="fig-line" x1="164" y1="96" x2="214" y2="136"/>
  <line class="fig-line" x1="214" y1="160" x2="150" y2="204"/>
  <line class="fig-line" x1="214" y1="160" x2="256" y2="204"/>
  <rect class="fig-box" x="69" y="8" width="82" height="24" rx="3"/>
  <text class="fig-text" x="110" y="24" text-anchor="middle">Home Owner</text>
  <rect class="fig-box" x="8" y="72" width="48" height="24" rx="12"/>
  <text class="fig-text" x="32" y="88" text-anchor="middle">No</text>
  <rect class="fig-box" x="109.8" y="72" width="108.4" height="24" rx="3"/>
  <text class="fig-text" x="164" y="88" text-anchor="middle">Marital Status</text>
  <rect class="fig-box" x="74" y="136" width="48" height="24" rx="12"/>
  <text class="fig-text" x="98" y="152" text-anchor="middle">No</text>
  <rect class="fig-box" x="186.2" y="136" width="55.6" height="24" rx="3"/>
  <text class="fig-text" x="214" y="152" text-anchor="middle">Income</text>
  <rect class="loantree-new" x="126" y="204" width="48" height="24" rx="12"/>
  <text class="fig-text" x="150" y="220" text-anchor="middle">No</text>
  <rect class="fig-box" x="232" y="204" width="48" height="24" rx="12"/>
  <text class="fig-text" x="256" y="220" text-anchor="middle">Yes</text>
  <text class="fig-note" x="62" y="50" text-anchor="end">yes</text>
  <text class="fig-note" x="148" y="52" text-anchor="start">no</text>
  <text class="fig-note" x="111" y="124" text-anchor="end">Married</text>
  <text class="fig-note" x="208" y="112" text-anchor="start">Single,</text>
  <text class="fig-note" x="208" y="126" text-anchor="start">Divorced</text>
  <text class="fig-note" x="172" y="184" text-anchor="end">to 85K</text>
  <text class="fig-note" x="242" y="184" text-anchor="start">above</text>
  <text class="fig-note" x="32" y="112" text-anchor="middle">1, 4, 7</text>
  <text class="fig-note" x="98" y="176" text-anchor="middle">2, 9</text>
  <text class="fig-text" x="150" y="244" text-anchor="middle">3, 6, 8</text>
  <text class="fig-note" x="256" y="244" text-anchor="middle">5, 10</text>
</svg>
```
