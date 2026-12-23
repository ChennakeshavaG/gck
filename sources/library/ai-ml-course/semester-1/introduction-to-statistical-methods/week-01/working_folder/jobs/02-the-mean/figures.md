## Figures

```html figure=times
<svg viewBox="0 0 300 120" role="img" aria-label="Ten getting-ready times as dots on a line from 25 to 55 minutes: 29, 31, 35, 39, 39, 40, 43, 44, 44 and 52. A solid line marks the mean, 39.6, among the dots. The largest value, 52, sits alone at the right edge.">
  <style>.times-dot { fill: var(--muted); } .times-hi { fill: var(--accent); } .times-mean, .times-median, .times-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .times-median { stroke-dasharray: 5 3; } .times-mode { stroke-dasharray: 1.5 2.5; } .times-acc { fill: var(--accent); }</style>
  <path class="times-mean" d="M146.53 80 V30"/>
  <text class="fig-text" x="146.53" y="25" text-anchor="middle">mean 39.6</text>
  <text class="fig-note" x="254" y="66" text-anchor="middle">largest 52</text>
  <path class="fig-line" d="M12 80 H288"/>
  <path class="fig-line" d="M20 80 V83"/>
  <text class="fig-note" x="20" y="94" text-anchor="middle">25</text>
  <path class="fig-line" d="M63.33 80 V83"/>
  <text class="fig-note" x="63.33" y="94" text-anchor="middle">30</text>
  <path class="fig-line" d="M106.67 80 V83"/>
  <text class="fig-note" x="106.67" y="94" text-anchor="middle">35</text>
  <path class="fig-line" d="M150 80 V83"/>
  <text class="fig-note" x="150" y="94" text-anchor="middle">40</text>
  <path class="fig-line" d="M193.33 80 V83"/>
  <text class="fig-note" x="193.33" y="94" text-anchor="middle">45</text>
  <path class="fig-line" d="M236.67 80 V83"/>
  <text class="fig-note" x="236.67" y="94" text-anchor="middle">50</text>
  <path class="fig-line" d="M280 80 V83"/>
  <text class="fig-note" x="280" y="94" text-anchor="middle">55</text>
  <text class="fig-note" x="150" y="112" text-anchor="middle">minutes to get ready</text>
  <g data-count="10"><circle class="times-dot" cx="54.67" cy="76" r="3" data-item/><circle class="times-dot" cx="72" cy="76" r="3" data-item/><circle class="times-dot" cx="106.67" cy="76" r="3" data-item/><circle class="times-dot" cx="141.33" cy="76" r="3" data-item/><circle class="times-dot" cx="141.33" cy="69.5" r="3" data-item/><circle class="times-dot" cx="150" cy="76" r="3" data-item/><circle class="times-dot" cx="176" cy="76" r="3" data-item/><circle class="times-dot" cx="184.67" cy="76" r="3" data-item/><circle class="times-dot" cx="184.67" cy="69.5" r="3" data-item/><circle class="times-hi" cx="254" cy="76" r="3" data-item/></g>
</svg>
```

```html figure=ready
<svg viewBox="0 0 300 176" role="img" aria-label="The mean of the ten times in three steps. One: the times 39, 29, 43, 52, 39, 44, 40, 31, 44 and 35 minutes, day by day. Two: all ten are added, giving 396. Three: 396 divided by the count, 10, is 39.6 minutes.">
  <style>.ready-dot { fill: var(--muted); } .ready-hi { fill: var(--accent); } .ready-mean, .ready-median, .ready-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .ready-median { stroke-dasharray: 5 3; } .ready-mode { stroke-dasharray: 1.5 2.5; } .ready-acc { fill: var(--accent); } .ready-cell { fill: var(--surface); stroke: var(--line); } .ready-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="8" y="16">1  the ten times, day by day</text>
  <rect class="ready-cell" x="9" y="24" width="24" height="20" rx="3"/>
  <text class="fig-note" x="21" y="38" text-anchor="middle">39</text>
  <rect class="ready-cell" x="36" y="24" width="24" height="20" rx="3"/>
  <text class="fig-note" x="48" y="38" text-anchor="middle">29</text>
  <rect class="ready-cell" x="63" y="24" width="24" height="20" rx="3"/>
  <text class="fig-note" x="75" y="38" text-anchor="middle">43</text>
  <rect class="ready-cell" x="90" y="24" width="24" height="20" rx="3"/>
  <text class="fig-note" x="102" y="38" text-anchor="middle">52</text>
  <rect class="ready-cell" x="117" y="24" width="24" height="20" rx="3"/>
  <text class="fig-note" x="129" y="38" text-anchor="middle">39</text>
  <rect class="ready-cell" x="144" y="24" width="24" height="20" rx="3"/>
  <text class="fig-note" x="156" y="38" text-anchor="middle">44</text>
  <rect class="ready-cell" x="171" y="24" width="24" height="20" rx="3"/>
  <text class="fig-note" x="183" y="38" text-anchor="middle">40</text>
  <rect class="ready-cell" x="198" y="24" width="24" height="20" rx="3"/>
  <text class="fig-note" x="210" y="38" text-anchor="middle">31</text>
  <rect class="ready-cell" x="225" y="24" width="24" height="20" rx="3"/>
  <text class="fig-note" x="237" y="38" text-anchor="middle">44</text>
  <rect class="ready-cell" x="252" y="24" width="24" height="20" rx="3"/>
  <text class="fig-note" x="264" y="38" text-anchor="middle">35</text>
  <text class="fig-text" x="8" y="66">2  add all ten</text>
  <rect class="ready-pick" x="9" y="74" width="24" height="20" rx="3"/>
  <text class="fig-text" x="21" y="88" text-anchor="middle">39</text>
  <rect class="ready-pick" x="36" y="74" width="24" height="20" rx="3"/>
  <text class="fig-text" x="48" y="88" text-anchor="middle">29</text>
  <rect class="ready-pick" x="63" y="74" width="24" height="20" rx="3"/>
  <text class="fig-text" x="75" y="88" text-anchor="middle">43</text>
  <rect class="ready-pick" x="90" y="74" width="24" height="20" rx="3"/>
  <text class="fig-text" x="102" y="88" text-anchor="middle">52</text>
  <rect class="ready-pick" x="117" y="74" width="24" height="20" rx="3"/>
  <text class="fig-text" x="129" y="88" text-anchor="middle">39</text>
  <rect class="ready-pick" x="144" y="74" width="24" height="20" rx="3"/>
  <text class="fig-text" x="156" y="88" text-anchor="middle">44</text>
  <rect class="ready-pick" x="171" y="74" width="24" height="20" rx="3"/>
  <text class="fig-text" x="183" y="88" text-anchor="middle">40</text>
  <rect class="ready-pick" x="198" y="74" width="24" height="20" rx="3"/>
  <text class="fig-text" x="210" y="88" text-anchor="middle">31</text>
  <rect class="ready-pick" x="225" y="74" width="24" height="20" rx="3"/>
  <text class="fig-text" x="237" y="88" text-anchor="middle">44</text>
  <rect class="ready-pick" x="252" y="74" width="24" height="20" rx="3"/>
  <text class="fig-text" x="264" y="88" text-anchor="middle">35</text>
  <text class="fig-note" x="8" y="112">39 + 29 + 43 + ... + 35 =</text>
  <text class="fig-text ready-acc" x="178" y="112">396</text>
  <text class="fig-text" x="8" y="140">3  divide by the count, 10</text>
  <rect class="ready-pick" x="8" y="148" width="176" height="22" rx="3"/>
  <text class="fig-text" x="16" y="163">396 / 10 = 39.6 minutes</text>
</svg>
```

```html figure=balance
<svg viewBox="0 0 300 250" role="img" aria-label="The ten times, one row per day, each joined to the mean, 39.6, by a line as long as its deviation: minus 0.6, minus 10.6, plus 3.4, plus 12.4, minus 0.6, plus 4.4, plus 0.4, minus 8.6, plus 4.4, minus 4.6. The deviations below the mean add to minus 25, those above to plus 25, so the sum is 0 and the line balances on a point at the mean.">
  <style>.balance-dot { fill: var(--muted); } .balance-hi { fill: var(--accent); } .balance-mean, .balance-median, .balance-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .balance-median { stroke-dasharray: 5 3; } .balance-mode { stroke-dasharray: 1.5 2.5; } .balance-acc { fill: var(--accent); } .balance-gap { stroke: var(--fg); fill: none; } .balance-pivot { fill: var(--accent); }</style>
  <path class="balance-mean" d="M146.53 182 V30"/>
  <text class="fig-text" x="146.53" y="24" text-anchor="middle">mean 39.6</text>
  <path class="balance-gap" d="M146.53 42 H141.33 M141.33 39 V45"/>
  <text class="fig-note" x="135.33" y="46" text-anchor="end">−0.6</text>
  <path class="balance-gap" d="M146.53 56 H54.67 M54.67 53 V59"/>
  <text class="fig-note" x="48.67" y="60" text-anchor="end">−10.6</text>
  <path class="balance-gap" d="M146.53 70 H176 M176 67 V73"/>
  <text class="fig-note" x="182" y="74">+3.4</text>
  <path class="balance-gap" d="M146.53 84 H254 M254 81 V87"/>
  <text class="fig-note" x="260" y="88">+12.4</text>
  <path class="balance-gap" d="M146.53 98 H141.33 M141.33 95 V101"/>
  <text class="fig-note" x="135.33" y="102" text-anchor="end">−0.6</text>
  <path class="balance-gap" d="M146.53 112 H184.67 M184.67 109 V115"/>
  <text class="fig-note" x="190.67" y="116">+4.4</text>
  <path class="balance-gap" d="M146.53 126 H150 M150 123 V129"/>
  <text class="fig-note" x="156" y="130">+0.4</text>
  <path class="balance-gap" d="M146.53 140 H72 M72 137 V143"/>
  <text class="fig-note" x="66" y="144" text-anchor="end">−8.6</text>
  <path class="balance-gap" d="M146.53 154 H184.67 M184.67 151 V157"/>
  <text class="fig-note" x="190.67" y="158">+4.4</text>
  <path class="balance-gap" d="M146.53 168 H106.67 M106.67 165 V171"/>
  <text class="fig-note" x="100.67" y="172" text-anchor="end">−4.6</text>
  <path class="fig-line" d="M12 182 H288"/>
  <path class="fig-line" d="M20 182 V185"/>
  <text class="fig-note" x="20" y="202" text-anchor="middle">25</text>
  <path class="fig-line" d="M63.33 182 V185"/>
  <text class="fig-note" x="63.33" y="202" text-anchor="middle">30</text>
  <path class="fig-line" d="M106.67 182 V185"/>
  <text class="fig-note" x="106.67" y="202" text-anchor="middle">35</text>
  <path class="fig-line" d="M150 182 V185"/>
  <text class="fig-note" x="150" y="202" text-anchor="middle">40</text>
  <path class="fig-line" d="M193.33 182 V185"/>
  <text class="fig-note" x="193.33" y="202" text-anchor="middle">45</text>
  <path class="fig-line" d="M236.67 182 V185"/>
  <text class="fig-note" x="236.67" y="202" text-anchor="middle">50</text>
  <path class="fig-line" d="M280 182 V185"/>
  <text class="fig-note" x="280" y="202" text-anchor="middle">55</text>
  <path class="balance-pivot" d="M146.53 182 L140.53 191 L152.53 191 Z"/>
  <text class="fig-text" x="136.53" y="226" text-anchor="end">below: −25</text>
  <text class="fig-text" x="156.53" y="226">above: +25</text>
  <text class="fig-text balance-acc" x="146.53" y="244" text-anchor="middle">sum 0</text>
  <g data-count="10"><circle class="balance-dot" cx="141.33" cy="42" r="3" data-item/><circle class="balance-dot" cx="54.67" cy="56" r="3" data-item/><circle class="balance-dot" cx="176" cy="70" r="3" data-item/><circle class="balance-dot" cx="254" cy="84" r="3" data-item/><circle class="balance-dot" cx="141.33" cy="98" r="3" data-item/><circle class="balance-dot" cx="184.67" cy="112" r="3" data-item/><circle class="balance-dot" cx="150" cy="126" r="3" data-item/><circle class="balance-dot" cx="72" cy="140" r="3" data-item/><circle class="balance-dot" cx="184.67" cy="154" r="3" data-item/><circle class="balance-dot" cx="106.67" cy="168" r="3" data-item/></g>
</svg>
```

```html figure=tv
<svg viewBox="0 0 300 392" role="img" aria-label="The mean of the TV data in three steps. One: a bar chart of children against hours: 104 children watched 1 hour, 130 watched 2 hours, 98 watched 3 hours. Two: each bar laid on its side, as a block as wide as its number of children and as tall as its hours; the blocks hold 104, 260 and 294 hours, 658 in all, over a width of 332 children. Three: the three blocks drawn faint, and over them one flat block of the same area, as wide as the 332 children and 1.98 hours tall, the mean.">
  <style>.tv-dot { fill: var(--muted); } .tv-hi { fill: var(--accent); } .tv-mean, .tv-median, .tv-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .tv-median { stroke-dasharray: 5 3; } .tv-mode { stroke-dasharray: 1.5 2.5; } .tv-acc { fill: var(--accent); } .tv-bar { fill: var(--muted); } .tv-faint { fill: var(--line); } .tv-even { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="8" y="16">1  the table as bars: children</text>
  <rect class="tv-bar" x="70" y="51.2" width="40" height="44.8"/>
  <text class="fig-note" x="90" y="46.2" text-anchor="middle">104</text>
  <text class="fig-note" x="90" y="110" text-anchor="middle">1 h</text>
  <rect class="tv-bar" x="140" y="40" width="40" height="56"/>
  <text class="fig-note" x="160" y="35" text-anchor="middle">130</text>
  <text class="fig-note" x="160" y="110" text-anchor="middle">2 h</text>
  <rect class="tv-bar" x="210" y="53.78" width="40" height="42.22"/>
  <text class="fig-note" x="230" y="48.78" text-anchor="middle">98</text>
  <text class="fig-note" x="230" y="110" text-anchor="middle">3 h</text>
  <path class="fig-line" d="M54 96 H266"/>
  <text class="fig-text" x="8" y="142">2  each bar on its side: hours</text>
  <rect class="tv-bar" x="34" y="208" width="80.82" height="22" data-value="104" data-dim="w"/>
  <text class="fig-text" x="74.41" y="203" text-anchor="middle">104 h</text>
  <text class="fig-note" x="74.41" y="244" text-anchor="middle">104</text>
  <rect class="tv-bar" x="114.82" y="186" width="101.02" height="44" data-value="130" data-dim="w"/>
  <text class="fig-text" x="165.33" y="181" text-anchor="middle">260 h</text>
  <text class="fig-note" x="165.33" y="244" text-anchor="middle">130</text>
  <rect class="tv-bar" x="215.84" y="164" width="76.16" height="66" data-value="98" data-dim="w"/>
  <text class="fig-text" x="253.92" y="159" text-anchor="middle">294 h</text>
  <text class="fig-note" x="253.92" y="244" text-anchor="middle">98</text>
  <path class="fig-line" d="M34 230 H292"/>
  <text class="fig-note" x="30" y="212" text-anchor="end">1</text>
  <text class="fig-note" x="30" y="190" text-anchor="end">2</text>
  <text class="fig-note" x="30" y="168" text-anchor="end">3</text>
  <text class="fig-note" x="163.0" y="258" text-anchor="middle">children, 332 in all</text>
  <text class="fig-text" x="8" y="272">3  spread evenly: 658 / 332</text>
  <rect class="tv-faint" x="34" y="338" width="80.82" height="22" data-value="104" data-dim="w"/>
  <text class="fig-note" x="74.41" y="374" text-anchor="middle">104</text>
  <rect class="tv-faint" x="114.82" y="316" width="101.02" height="44" data-value="130" data-dim="w"/>
  <text class="fig-note" x="165.33" y="374" text-anchor="middle">130</text>
  <rect class="tv-faint" x="215.84" y="294" width="76.16" height="66" data-value="98" data-dim="w"/>
  <rect class="tv-even" x="34" y="316.4" width="258" height="43.6"/>
  <text class="fig-note" x="253.92" y="374" text-anchor="middle">98</text>
  <path class="fig-line" d="M34 360 H292"/>
  <text class="fig-note" x="30" y="342" text-anchor="end">1</text>
  <text class="fig-note" x="30" y="320" text-anchor="end">2</text>
  <text class="fig-note" x="30" y="298" text-anchor="end">3</text>
  <text class="fig-note" x="163.0" y="388" text-anchor="middle">children, 332 in all</text>
  <path class="tv-mean" d="M34 316.4 H292"/>
  <text class="fig-text tv-acc" x="38" y="310.4">mean 1.98 h</text>
</svg>
```

```html figure=pull
<svg viewBox="0 0 300 226" role="img" aria-label="Two dot plots of ten marks out of 100 on the same axis. The same nine marks, 58 to 70, in both. Top: the tenth mark is 70 and the mean is 66.4. Bottom: the tenth mark is 99 and the mean is 69.3, with 7 of the 10 marks below it and 3 above.">
  <style>.pull-dot { fill: var(--muted); } .pull-hi { fill: var(--accent); } .pull-mean, .pull-median, .pull-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .pull-median { stroke-dasharray: 5 3; } .pull-mode { stroke-dasharray: 1.5 2.5; } .pull-acc { fill: var(--accent); } .pull-gap { stroke: var(--fg); fill: none; }</style>
  <text class="fig-text" x="8" y="15">tenth mark 70</text>
  <path class="pull-mean" d="M85.87 80 V34"/>
  <text class="fig-text" x="85.87" y="29" text-anchor="middle">mean 66.4</text>
  <path class="fig-line" d="M30 80 H288"/>
  <path class="fig-line" d="M48.89 80 V83"/>
  <text class="fig-note" x="48.89" y="94" text-anchor="middle">60</text>
  <path class="fig-line" d="M106.67 80 V83"/>
  <text class="fig-note" x="106.67" y="94" text-anchor="middle">70</text>
  <path class="fig-line" d="M164.44 80 V83"/>
  <text class="fig-note" x="164.44" y="94" text-anchor="middle">80</text>
  <path class="fig-line" d="M222.22 80 V83"/>
  <text class="fig-note" x="222.22" y="94" text-anchor="middle">90</text>
  <path class="fig-line" d="M280 80 V83"/>
  <text class="fig-note" x="280" y="94" text-anchor="middle">100</text>
  <g data-count="10"><circle class="pull-dot" cx="37.33" cy="76" r="2.8" data-item/><circle class="pull-dot" cx="60.44" cy="76" r="2.8" data-item/><circle class="pull-dot" cx="72" cy="76" r="2.8" data-item/><circle class="pull-dot" cx="83.56" cy="76" r="2.8" data-item/><circle class="pull-dot" cx="89.33" cy="76" r="2.8" data-item/><circle class="pull-dot" cx="95.11" cy="76" r="2.8" data-item/><circle class="pull-dot" cx="100.89" cy="76" r="2.8" data-item/><circle class="pull-dot" cx="106.67" cy="76" r="2.8" data-item/><circle class="pull-dot" cx="106.67" cy="70" r="2.8" data-item/><circle class="pull-hi" cx="106.67" cy="64" r="2.8" data-item/></g>
  <text class="fig-text" x="8" y="133">tenth mark 99</text>
  <path class="pull-mean" d="M102.62 198 V152"/>
  <text class="fig-text" x="102.62" y="147" text-anchor="middle">mean 69.3</text>
  <text class="fig-note" x="96.62" y="162" text-anchor="end">7 below</text>
  <text class="fig-note" x="108.62" y="162">3 above</text>
  <path class="pull-gap" d="M106.67 178 H274.22 M106.67 175 V181 M274.22 175 V181"/>
  <text class="fig-note" x="190.44" y="173" text-anchor="middle">moved 29</text>
  <path class="fig-line" d="M30 198 H288"/>
  <path class="fig-line" d="M48.89 198 V201"/>
  <text class="fig-note" x="48.89" y="212" text-anchor="middle">60</text>
  <path class="fig-line" d="M106.67 198 V201"/>
  <text class="fig-note" x="106.67" y="212" text-anchor="middle">70</text>
  <path class="fig-line" d="M164.44 198 V201"/>
  <text class="fig-note" x="164.44" y="212" text-anchor="middle">80</text>
  <path class="fig-line" d="M222.22 198 V201"/>
  <text class="fig-note" x="222.22" y="212" text-anchor="middle">90</text>
  <path class="fig-line" d="M280 198 V201"/>
  <text class="fig-note" x="280" y="212" text-anchor="middle">100</text>
  <g data-count="10"><circle class="pull-dot" cx="37.33" cy="194" r="2.8" data-item/><circle class="pull-dot" cx="60.44" cy="194" r="2.8" data-item/><circle class="pull-dot" cx="72" cy="194" r="2.8" data-item/><circle class="pull-dot" cx="83.56" cy="194" r="2.8" data-item/><circle class="pull-dot" cx="89.33" cy="194" r="2.8" data-item/><circle class="pull-dot" cx="95.11" cy="194" r="2.8" data-item/><circle class="pull-dot" cx="100.89" cy="194" r="2.8" data-item/><circle class="pull-dot" cx="106.67" cy="194" r="2.8" data-item/><circle class="pull-dot" cx="106.67" cy="188" r="2.8" data-item/><circle class="pull-hi" cx="274.22" cy="194" r="2.8" data-item/></g>
</svg>
```

```html figure=center
<svg viewBox="0 0 300 214" role="img" aria-label="The ten times twice, on one axis from minus 12 to 54. Top: the raw times, 29 to 52 minutes, with the mean at 39.6. Bottom: each time minus 39.6, from minus 10.6 to 12.4, with the mean at 0. The dots keep the same gaps; the whole set has moved 39.6 to the left.">
  <style>.center-dot { fill: var(--muted); } .center-hi { fill: var(--accent); } .center-mean, .center-median, .center-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .center-median { stroke-dasharray: 5 3; } .center-mode { stroke-dasharray: 1.5 2.5; } .center-acc { fill: var(--accent); } .center-head { fill: var(--fg); }</style>
  <defs><marker id="center-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="15">raw times, in minutes</text>
  <path class="center-mean" d="M225.53 82 V36"/>
  <text class="fig-note" x="225.53" y="31" text-anchor="middle">mean 39.6</text>
  <path class="fig-line" d="M16.12 82 H284"/>
  <path class="fig-line" d="M24.12 82 V85"/>
  <text class="fig-note" x="24.12" y="96" text-anchor="middle">−10</text>
  <path class="fig-line" d="M64.73 82 V85"/>
  <text class="fig-note" x="64.73" y="96" text-anchor="middle">0</text>
  <path class="fig-line" d="M105.33 82 V85"/>
  <text class="fig-note" x="105.33" y="96" text-anchor="middle">10</text>
  <path class="fig-line" d="M145.94 82 V85"/>
  <text class="fig-note" x="145.94" y="96" text-anchor="middle">20</text>
  <path class="fig-line" d="M186.55 82 V85"/>
  <text class="fig-note" x="186.55" y="96" text-anchor="middle">30</text>
  <path class="fig-line" d="M227.15 82 V85"/>
  <text class="fig-note" x="227.15" y="96" text-anchor="middle">40</text>
  <path class="fig-line" d="M267.76 82 V85"/>
  <text class="fig-note" x="267.76" y="96" text-anchor="middle">50</text>
  <g data-count="10"><circle class="center-dot" cx="182.48" cy="78" r="2" data-item/><circle class="center-dot" cx="190.61" cy="78" r="2" data-item/><circle class="center-dot" cx="206.85" cy="78" r="2" data-item/><circle class="center-dot" cx="223.09" cy="78" r="2" data-item/><circle class="center-dot" cx="223.09" cy="73" r="2" data-item/><circle class="center-dot" cx="227.15" cy="78" r="2" data-item/><circle class="center-dot" cx="239.33" cy="78" r="2" data-item/><circle class="center-dot" cx="243.39" cy="78" r="2" data-item/><circle class="center-dot" cx="243.39" cy="73" r="2" data-item/><circle class="center-dot" cx="275.88" cy="78" r="2" data-item/></g>
  <text class="fig-text" x="8" y="122">centered: each time minus 39.6</text>
  <path class="fig-line" d="M225.53 138 H66.73" marker-end="url(#center-arrow)"/>
  <path class="center-mean" d="M64.73 188 V148"/>
  <text class="fig-text center-acc" x="58.73" y="160" text-anchor="end">mean 0</text>
  <path class="fig-line" d="M16.12 188 H284"/>
  <path class="fig-line" d="M24.12 188 V191"/>
  <text class="fig-note" x="24.12" y="202" text-anchor="middle">−10</text>
  <path class="fig-line" d="M64.73 188 V191"/>
  <text class="fig-note" x="64.73" y="202" text-anchor="middle">0</text>
  <path class="fig-line" d="M105.33 188 V191"/>
  <text class="fig-note" x="105.33" y="202" text-anchor="middle">10</text>
  <path class="fig-line" d="M145.94 188 V191"/>
  <text class="fig-note" x="145.94" y="202" text-anchor="middle">20</text>
  <path class="fig-line" d="M186.55 188 V191"/>
  <text class="fig-note" x="186.55" y="202" text-anchor="middle">30</text>
  <path class="fig-line" d="M227.15 188 V191"/>
  <text class="fig-note" x="227.15" y="202" text-anchor="middle">40</text>
  <path class="fig-line" d="M267.76 188 V191"/>
  <text class="fig-note" x="267.76" y="202" text-anchor="middle">50</text>
  <g data-count="10"><circle class="center-hi" cx="21.68" cy="184" r="2" data-item/><circle class="center-hi" cx="29.81" cy="184" r="2" data-item/><circle class="center-hi" cx="46.05" cy="184" r="2" data-item/><circle class="center-hi" cx="62.29" cy="184" r="2" data-item/><circle class="center-hi" cx="62.29" cy="179" r="2" data-item/><circle class="center-hi" cx="66.35" cy="184" r="2" data-item/><circle class="center-hi" cx="78.53" cy="184" r="2" data-item/><circle class="center-hi" cx="82.59" cy="184" r="2" data-item/><circle class="center-hi" cx="82.59" cy="179" r="2" data-item/><circle class="center-hi" cx="115.08" cy="184" r="2" data-item/></g>
</svg>
```
