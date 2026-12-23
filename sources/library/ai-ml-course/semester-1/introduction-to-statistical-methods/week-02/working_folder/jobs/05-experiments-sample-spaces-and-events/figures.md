## Figures

```html figure=experiments
<svg viewBox="0 0 300 258" role="img" aria-label="Five experiments, each with its possible outcomes drawn as tiles. Toss a coin: H, T. Throw a die: 1 to 6. Test a chip: a for accepted, r for rejected. Three calls, each voice or data: the 8 outcomes vvv, vvd, vdv, vdd, dvv, dvd, ddv, ddd. A coin with heads on both sides: H only, known in advance, so not a random experiment.">
  <style>.experiments-tile { fill: none; stroke: var(--muted); } .experiments-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .experiments-acc { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="16">toss a coin</text>
  <g data-count="2">
    <rect class="experiments-tile" x="8" y="22" width="28" height="24" rx="4" data-item/>
    <text class="fig-note" x="22" y="38" text-anchor="middle">H</text>
    <rect class="experiments-tile" x="40" y="22" width="28" height="24" rx="4" data-item/>
    <text class="fig-note" x="54" y="38" text-anchor="middle">T</text>
  </g>
  <text class="fig-note" x="8" y="68">throw a die</text>
  <g data-count="6">
    <rect class="experiments-tile" x="8" y="74" width="28" height="24" rx="4" data-item/>
    <text class="fig-note" x="22" y="90" text-anchor="middle">1</text>
    <rect class="experiments-tile" x="40" y="74" width="28" height="24" rx="4" data-item/>
    <text class="fig-note" x="54" y="90" text-anchor="middle">2</text>
    <rect class="experiments-tile" x="72" y="74" width="28" height="24" rx="4" data-item/>
    <text class="fig-note" x="86" y="90" text-anchor="middle">3</text>
    <rect class="experiments-tile" x="104" y="74" width="28" height="24" rx="4" data-item/>
    <text class="fig-note" x="118" y="90" text-anchor="middle">4</text>
    <rect class="experiments-tile" x="136" y="74" width="28" height="24" rx="4" data-item/>
    <text class="fig-note" x="150" y="90" text-anchor="middle">5</text>
    <rect class="experiments-tile" x="168" y="74" width="28" height="24" rx="4" data-item/>
    <text class="fig-note" x="182" y="90" text-anchor="middle">6</text>
  </g>
  <text class="fig-note" x="8" y="120">test a chip: accept or reject</text>
  <g data-count="2">
    <rect class="experiments-tile" x="8" y="126" width="28" height="24" rx="4" data-item/>
    <text class="fig-note" x="22" y="142" text-anchor="middle">a</text>
    <rect class="experiments-tile" x="40" y="126" width="28" height="24" rx="4" data-item/>
    <text class="fig-note" x="54" y="142" text-anchor="middle">r</text>
  </g>
  <text class="fig-note" x="8" y="172">three calls, each voice or data</text>
  <g data-count="8">
    <rect class="experiments-tile" x="8" y="178" width="32" height="24" rx="4" data-item/>
    <text class="fig-note" x="24" y="194" text-anchor="middle">vvv</text>
    <rect class="experiments-tile" x="44" y="178" width="32" height="24" rx="4" data-item/>
    <text class="fig-note" x="60" y="194" text-anchor="middle">vvd</text>
    <rect class="experiments-tile" x="80" y="178" width="32" height="24" rx="4" data-item/>
    <text class="fig-note" x="96" y="194" text-anchor="middle">vdv</text>
    <rect class="experiments-tile" x="116" y="178" width="32" height="24" rx="4" data-item/>
    <text class="fig-note" x="132" y="194" text-anchor="middle">vdd</text>
    <rect class="experiments-tile" x="152" y="178" width="32" height="24" rx="4" data-item/>
    <text class="fig-note" x="168" y="194" text-anchor="middle">dvv</text>
    <rect class="experiments-tile" x="188" y="178" width="32" height="24" rx="4" data-item/>
    <text class="fig-note" x="204" y="194" text-anchor="middle">dvd</text>
    <rect class="experiments-tile" x="224" y="178" width="32" height="24" rx="4" data-item/>
    <text class="fig-note" x="240" y="194" text-anchor="middle">ddv</text>
    <rect class="experiments-tile" x="260" y="178" width="32" height="24" rx="4" data-item/>
    <text class="fig-note" x="276" y="194" text-anchor="middle">ddd</text>
  </g>
  <text class="fig-note" x="8" y="224">a coin with heads on both sides</text>
  <g data-count="1">
    <rect class="experiments-pick" x="8" y="230" width="28" height="24" rx="4" data-item/>
    <text class="fig-text" x="22" y="246" text-anchor="middle">H</text>
  </g>
  <text class="fig-text experiments-acc" x="48" y="246">known in advance: not random</text>
</svg>
```

```html figure=events
<svg viewBox="0 0 300 322" role="img" aria-label="Four events on one die, each drawn as the six outcomes 1 to 6 in a frame for the sample space S, with a loop round the outcomes in the event. The whole of S: all six. Getting 4: the set holding 4. Less than 4: 1, 2 and 3. A 7 or an 8: no outcome, the empty set, so no loop.">
  <style>.events-frame { fill: none; stroke: var(--muted); } .events-tile { fill: none; stroke: var(--line); } .events-loop { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">all of S: {1, 2, 3, 4, 5, 6}</text>
  <rect class="events-frame" x="8" y="22" width="284" height="52" rx="4"/>
  <text class="fig-note" x="292" y="16" text-anchor="end">S</text>
  <rect class="events-tile" x="17" y="30" width="36" height="36" rx="4"/>
  <text class="fig-text" x="35" y="52" text-anchor="middle">1</text>
  <rect class="events-tile" x="63" y="30" width="36" height="36" rx="4"/>
  <text class="fig-text" x="81" y="52" text-anchor="middle">2</text>
  <rect class="events-tile" x="109" y="30" width="36" height="36" rx="4"/>
  <text class="fig-text" x="127" y="52" text-anchor="middle">3</text>
  <rect class="events-tile" x="155" y="30" width="36" height="36" rx="4"/>
  <text class="fig-text" x="173" y="52" text-anchor="middle">4</text>
  <rect class="events-tile" x="201" y="30" width="36" height="36" rx="4"/>
  <text class="fig-text" x="219" y="52" text-anchor="middle">5</text>
  <rect class="events-tile" x="247" y="30" width="36" height="36" rx="4"/>
  <text class="fig-text" x="265" y="52" text-anchor="middle">6</text>
  <rect class="events-loop" x="13" y="26" width="274" height="44" rx="4"/>
  <text class="fig-text" x="8" y="96">getting 4: {4}</text>
  <rect class="events-frame" x="8" y="102" width="284" height="52" rx="4"/>
  <text class="fig-note" x="292" y="96" text-anchor="end">S</text>
  <rect class="events-tile" x="17" y="110" width="36" height="36" rx="4"/>
  <text class="fig-note" x="35" y="132" text-anchor="middle">1</text>
  <rect class="events-tile" x="63" y="110" width="36" height="36" rx="4"/>
  <text class="fig-note" x="81" y="132" text-anchor="middle">2</text>
  <rect class="events-tile" x="109" y="110" width="36" height="36" rx="4"/>
  <text class="fig-note" x="127" y="132" text-anchor="middle">3</text>
  <rect class="events-tile" x="155" y="110" width="36" height="36" rx="4"/>
  <text class="fig-text" x="173" y="132" text-anchor="middle">4</text>
  <rect class="events-tile" x="201" y="110" width="36" height="36" rx="4"/>
  <text class="fig-note" x="219" y="132" text-anchor="middle">5</text>
  <rect class="events-tile" x="247" y="110" width="36" height="36" rx="4"/>
  <text class="fig-note" x="265" y="132" text-anchor="middle">6</text>
  <rect class="events-loop" x="151" y="106" width="44" height="44" rx="4"/>
  <text class="fig-text" x="8" y="176">less than 4: {1, 2, 3}</text>
  <rect class="events-frame" x="8" y="182" width="284" height="52" rx="4"/>
  <text class="fig-note" x="292" y="176" text-anchor="end">S</text>
  <rect class="events-tile" x="17" y="190" width="36" height="36" rx="4"/>
  <text class="fig-text" x="35" y="212" text-anchor="middle">1</text>
  <rect class="events-tile" x="63" y="190" width="36" height="36" rx="4"/>
  <text class="fig-text" x="81" y="212" text-anchor="middle">2</text>
  <rect class="events-tile" x="109" y="190" width="36" height="36" rx="4"/>
  <text class="fig-text" x="127" y="212" text-anchor="middle">3</text>
  <rect class="events-tile" x="155" y="190" width="36" height="36" rx="4"/>
  <text class="fig-note" x="173" y="212" text-anchor="middle">4</text>
  <rect class="events-tile" x="201" y="190" width="36" height="36" rx="4"/>
  <text class="fig-note" x="219" y="212" text-anchor="middle">5</text>
  <rect class="events-tile" x="247" y="190" width="36" height="36" rx="4"/>
  <text class="fig-note" x="265" y="212" text-anchor="middle">6</text>
  <rect class="events-loop" x="13" y="186" width="136" height="44" rx="4"/>
  <text class="fig-text" x="8" y="256">a 7 or an 8: the empty set</text>
  <rect class="events-frame" x="8" y="262" width="284" height="52" rx="4"/>
  <text class="fig-note" x="292" y="256" text-anchor="end">S</text>
  <rect class="events-tile" x="17" y="270" width="36" height="36" rx="4"/>
  <text class="fig-note" x="35" y="292" text-anchor="middle">1</text>
  <rect class="events-tile" x="63" y="270" width="36" height="36" rx="4"/>
  <text class="fig-note" x="81" y="292" text-anchor="middle">2</text>
  <rect class="events-tile" x="109" y="270" width="36" height="36" rx="4"/>
  <text class="fig-note" x="127" y="292" text-anchor="middle">3</text>
  <rect class="events-tile" x="155" y="270" width="36" height="36" rx="4"/>
  <text class="fig-note" x="173" y="292" text-anchor="middle">4</text>
  <rect class="events-tile" x="201" y="270" width="36" height="36" rx="4"/>
  <text class="fig-note" x="219" y="292" text-anchor="middle">5</text>
  <rect class="events-tile" x="247" y="270" width="36" height="36" rx="4"/>
  <text class="fig-note" x="265" y="292" text-anchor="middle">6</text>
</svg>
```

```html figure=complement
<svg viewBox="0 0 300 166" role="img" aria-label="A Venn picture of one die. A rectangle is the sample space S. A circle inside it is the event A, less than 4, holding 1, 2 and 3. The shaded rest of the rectangle holds 4, 5 and 6: not A, the complement of A.">
  <style>.complement-frame { fill: none; stroke: var(--muted); } .complement-circle { fill: none; stroke: var(--fg); stroke-width: 1.5; } .complement-shade { fill: var(--accent); fill-opacity: 0.16; fill-rule: evenodd; } .complement-acc { fill: var(--accent); }</style>
  <path class="complement-shade" d="M8 26 H292 V158 H8 Z M48 92 A52 52 0 1 1 152 92 A52 52 0 1 1 48 92 Z"/>
  <rect class="complement-frame" x="8" y="26" width="284" height="132" rx="4"/>
  <circle class="complement-circle" cx="100" cy="92" r="52"/>
  <text class="fig-text" x="8" y="16">A: less than 4</text>
  <text class="fig-text complement-acc" x="292" y="16" text-anchor="end">not A: the rest of S</text>
  <text class="fig-note" x="100" y="66" text-anchor="middle">A</text>
  <text class="fig-note" x="86" y="96" text-anchor="middle">1</text>
  <text class="fig-note" x="114" y="96" text-anchor="middle">2</text>
  <text class="fig-note" x="100" y="120" text-anchor="middle">3</text>
  <text class="fig-text" x="196" y="74" text-anchor="middle">4</text>
  <text class="fig-text" x="240" y="98" text-anchor="middle">5</text>
  <text class="fig-text" x="196" y="122" text-anchor="middle">6</text>
  <text class="fig-text" x="284" y="150" text-anchor="end">S</text>
</svg>
```

```html figure=union
<svg viewBox="0 0 300 304" role="img" aria-label="Two Venn pictures of one die with A, less than 4, and B, even. 1 and 3 are in A only, 2 is in both, 4 and 6 are in B only, and 5 is in neither. Top: A or B is shaded, the five outcomes 1, 2, 3, 4 and 6. Bottom: A and B is shaded, the overlap, holding only 2.">
  <style>.union-frame { fill: none; stroke: var(--muted); } .union-circle { fill: none; stroke: var(--fg); stroke-width: 1.5; } .union-shade { fill: var(--accent); fill-opacity: 0.16; } .union-acc { fill: var(--accent); }</style>
  <text class="fig-text union-acc" x="8" y="16">A or B: {1, 2, 3, 4, 6}</text>
  <path class="union-shade" d="M72 84 A48 48 0 1 1 168 84 A48 48 0 1 1 72 84 Z M132 84 A48 48 0 1 1 228 84 A48 48 0 1 1 132 84 Z"/>
  <rect class="union-frame" x="8" y="26" width="284" height="116" rx="4"/>
  <circle class="union-circle" cx="120" cy="84" r="48"/>
  <circle class="union-circle" cx="180" cy="84" r="48"/>
  <text class="fig-note" x="70" y="46" text-anchor="middle">A</text>
  <text class="fig-note" x="230" y="46" text-anchor="middle">B</text>
  <text class="fig-text" x="98" y="78" text-anchor="middle">1</text>
  <text class="fig-text" x="98" y="102" text-anchor="middle">3</text>
  <text class="fig-text" x="150" y="90" text-anchor="middle">2</text>
  <text class="fig-text" x="202" y="78" text-anchor="middle">4</text>
  <text class="fig-text" x="202" y="102" text-anchor="middle">6</text>
  <text class="fig-note" x="262" y="90" text-anchor="middle">5</text>
  <text class="fig-note" x="284" y="134" text-anchor="end">S</text>
  <text class="fig-text union-acc" x="8" y="166">A and B: {2}</text>
  <path class="union-shade" d="M150 196.53 A48 48 0 0 1 150 271.47 A48 48 0 0 1 150 196.53 Z"/>
  <rect class="union-frame" x="8" y="176" width="284" height="116" rx="4"/>
  <circle class="union-circle" cx="120" cy="234" r="48"/>
  <circle class="union-circle" cx="180" cy="234" r="48"/>
  <text class="fig-note" x="70" y="196" text-anchor="middle">A</text>
  <text class="fig-note" x="230" y="196" text-anchor="middle">B</text>
  <text class="fig-note" x="98" y="228" text-anchor="middle">1</text>
  <text class="fig-note" x="98" y="252" text-anchor="middle">3</text>
  <text class="fig-text" x="150" y="240" text-anchor="middle">2</text>
  <text class="fig-note" x="202" y="228" text-anchor="middle">4</text>
  <text class="fig-note" x="202" y="252" text-anchor="middle">6</text>
  <text class="fig-note" x="262" y="240" text-anchor="middle">5</text>
  <text class="fig-note" x="284" y="284" text-anchor="end">S</text>
</svg>
```

```html figure=exclusive
<svg viewBox="0 0 300 380" role="img" aria-label="Three pairs of events on one die as Venn pictures. Odd, 1, 3 and 5, and even, 2, 4 and 6: two separate circles that share nothing. 1, 2, 3, 4 and 4, 5, 6: the circles overlap and share 4. 1, 2, 3, 4 and 3, 4, 5, 6: they overlap and share 3 and 4.">
  <style>.exclusive-frame { fill: none; stroke: var(--muted); } .exclusive-circle { fill: none; stroke: var(--fg); stroke-width: 1.5; } .exclusive-shade { fill: var(--accent); fill-opacity: 0.16; } .exclusive-acc { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="16">odd and even</text>
  <text class="fig-text exclusive-acc" x="292" y="16" text-anchor="end">share nothing</text>
  <rect class="exclusive-frame" x="8" y="24" width="284" height="100" rx="4"/>
  <circle class="exclusive-circle" cx="84" cy="74" r="42"/>
  <circle class="exclusive-circle" cx="196" cy="74" r="42"/>
  <text class="fig-note" x="38" y="42" text-anchor="middle">A</text>
  <text class="fig-note" x="242" y="42" text-anchor="middle">B</text>
  <text class="fig-note" x="72" y="70" text-anchor="middle">1</text>
  <text class="fig-note" x="96" y="70" text-anchor="middle">3</text>
  <text class="fig-note" x="84" y="94" text-anchor="middle">5</text>
  <text class="fig-note" x="184" y="70" text-anchor="middle">2</text>
  <text class="fig-note" x="208" y="70" text-anchor="middle">4</text>
  <text class="fig-note" x="196" y="94" text-anchor="middle">6</text>
  <text class="fig-note" x="284" y="116" text-anchor="end">S</text>
  <text class="fig-note" x="8" y="140">{1, 2, 3, 4} and {4, 5, 6}</text>
  <text class="fig-text exclusive-acc" x="292" y="140" text-anchor="end">share 4</text>
  <path class="exclusive-shade" d="M150 168.61 A42 42 0 0 1 150 227.39 A42 42 0 0 1 150 168.61 Z"/>
  <rect class="exclusive-frame" x="8" y="148" width="284" height="100" rx="4"/>
  <circle class="exclusive-circle" cx="120" cy="198" r="42"/>
  <circle class="exclusive-circle" cx="180" cy="198" r="42"/>
  <text class="fig-note" x="74" y="166" text-anchor="middle">A</text>
  <text class="fig-note" x="226" y="166" text-anchor="middle">B</text>
  <text class="fig-note" x="100" y="194" text-anchor="middle">1</text>
  <text class="fig-note" x="120" y="194" text-anchor="middle">2</text>
  <text class="fig-note" x="110" y="218" text-anchor="middle">3</text>
  <text class="fig-text exclusive-acc" x="150" y="206" text-anchor="middle">4</text>
  <text class="fig-note" x="190" y="194" text-anchor="middle">5</text>
  <text class="fig-note" x="190" y="218" text-anchor="middle">6</text>
  <text class="fig-note" x="284" y="240" text-anchor="end">S</text>
  <text class="fig-note" x="8" y="264">{1, 2, 3, 4} and {3, 4, 5, 6}</text>
  <text class="fig-text exclusive-acc" x="292" y="264" text-anchor="end">share 3, 4</text>
  <path class="exclusive-shade" d="M150 292.61 A42 42 0 0 1 150 351.39 A42 42 0 0 1 150 292.61 Z"/>
  <rect class="exclusive-frame" x="8" y="272" width="284" height="100" rx="4"/>
  <circle class="exclusive-circle" cx="120" cy="322" r="42"/>
  <circle class="exclusive-circle" cx="180" cy="322" r="42"/>
  <text class="fig-note" x="74" y="290" text-anchor="middle">A</text>
  <text class="fig-note" x="226" y="290" text-anchor="middle">B</text>
  <text class="fig-note" x="110" y="318" text-anchor="middle">1</text>
  <text class="fig-note" x="110" y="342" text-anchor="middle">2</text>
  <text class="fig-text exclusive-acc" x="150" y="318" text-anchor="middle">3</text>
  <text class="fig-text exclusive-acc" x="150" y="342" text-anchor="middle">4</text>
  <text class="fig-note" x="190" y="318" text-anchor="middle">5</text>
  <text class="fig-note" x="190" y="342" text-anchor="middle">6</text>
  <text class="fig-note" x="284" y="364" text-anchor="end">S</text>
</svg>
```
