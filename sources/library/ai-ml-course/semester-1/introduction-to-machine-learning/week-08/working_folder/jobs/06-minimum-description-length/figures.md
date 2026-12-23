## Figures

```html figure=message
<svg viewBox="0 0 300 264" role="img" aria-label="The bus tree without the Colour question, with its bits. Weather 00, Time 01, leaves 0, 0 and 1. The message is 0001 for the questions, 001 for the leaves and 0101 for row 5, the one wrong row: 11 bits.">
  <style>.message-err { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <line class="fig-line" x1="130" y1="32" x2="60" y2="80"/>
  <line class="fig-line" x1="130" y1="32" x2="200" y2="80"/>
  <line class="fig-line" x1="200" y1="104" x2="150" y2="152"/>
  <line class="fig-line" x1="200" y1="104" x2="250" y2="152"/>
  <rect class="fig-box" x="98.9" y="8" width="62.2" height="24" rx="3"/>
  <text class="fig-text" x="130" y="24" text-anchor="middle">Weather</text>
  <rect class="fig-box" x="38.8" y="80" width="42.4" height="24" rx="12"/>
  <text class="fig-text" x="60" y="96" text-anchor="middle">Late</text>
  <rect class="fig-box" x="178.8" y="80" width="42.4" height="24" rx="3"/>
  <text class="fig-text" x="200" y="96" text-anchor="middle">Time</text>
  <rect class="fig-box" x="128.8" y="152" width="42.4" height="24" rx="12"/>
  <text class="fig-text" x="150" y="168" text-anchor="middle">Late</text>
  <rect class="fig-box" x="218.9" y="152" width="62.2" height="24" rx="12"/>
  <text class="fig-text" x="250" y="168" text-anchor="middle">On time</text>
  <text class="fig-note" x="84" y="54" text-anchor="end">Rain</text>
  <text class="fig-note" x="176" y="54" text-anchor="start">Dry</text>
  <text class="fig-note" x="166" y="126" text-anchor="end">Peak</text>
  <text class="fig-note" x="234" y="126" text-anchor="start">Off</text>
  <text class="fig-text" x="168" y="24" text-anchor="start">00</text>
  <text class="fig-text" x="230" y="96" text-anchor="start">01</text>
  <text class="fig-text" x="60" y="120" text-anchor="middle">0</text>
  <text class="fig-text" x="150" y="192" text-anchor="middle">0</text>
  <text class="fig-text" x="250" y="192" text-anchor="middle">1</text>
  <rect class="fig-box" x="21" y="214" width="22" height="24" rx="0"/>
  <text class="fig-text" x="32" y="230" text-anchor="middle">0</text>
  <rect class="fig-box" x="43" y="214" width="22" height="24" rx="0"/>
  <text class="fig-text" x="54" y="230" text-anchor="middle">0</text>
  <rect class="fig-box" x="65" y="214" width="22" height="24" rx="0"/>
  <text class="fig-text" x="76" y="230" text-anchor="middle">0</text>
  <rect class="fig-box" x="87" y="214" width="22" height="24" rx="0"/>
  <text class="fig-text" x="98" y="230" text-anchor="middle">1</text>
  <text class="fig-note" x="65" y="254" text-anchor="middle">questions</text>
  <rect class="fig-box" x="117" y="214" width="22" height="24" rx="0"/>
  <text class="fig-text" x="128" y="230" text-anchor="middle">0</text>
  <rect class="fig-box" x="139" y="214" width="22" height="24" rx="0"/>
  <text class="fig-text" x="150" y="230" text-anchor="middle">0</text>
  <rect class="fig-box" x="161" y="214" width="22" height="24" rx="0"/>
  <text class="fig-text" x="172" y="230" text-anchor="middle">1</text>
  <text class="fig-note" x="150" y="254" text-anchor="middle">leaves</text>
  <rect class="message-err" x="191" y="214" width="22" height="24" rx="0"/>
  <text class="fig-text" x="202" y="230" text-anchor="middle">0</text>
  <rect class="message-err" x="213" y="214" width="22" height="24" rx="0"/>
  <text class="fig-text" x="224" y="230" text-anchor="middle">1</text>
  <rect class="message-err" x="235" y="214" width="22" height="24" rx="0"/>
  <text class="fig-text" x="246" y="230" text-anchor="middle">0</text>
  <rect class="message-err" x="257" y="214" width="22" height="24" rx="0"/>
  <text class="fig-text" x="268" y="230" text-anchor="middle">1</text>
  <text class="fig-note" x="235" y="254" text-anchor="middle">row 5 wrong</text>
</svg>
```

```html figure=bars
<svg viewBox="0 0 300 270" role="img" aria-label="Bits for two bus trees written in two ways. Names and wrong rows only: full tree 10, Colour pruned 7 for the tree and 4 for one error, 11 in all. With one more bit for every box: full tree 17, Colour pruned 12 and 4, 16 in all.">
  <style>.bars-err { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <text class="fig-note" x="10" y="18" text-anchor="start">names and wrong rows only</text>
  <text class="fig-text" x="10" y="40" text-anchor="start">Full tree: 10 bits</text>
  <rect class="fig-box" x="10" y="48" width="155" height="24" rx="0" data-value="10" data-dim="w"/>
  <text class="fig-note" x="87.5" y="64" text-anchor="middle">tree 10</text>
  <text class="fig-text" x="10" y="92" text-anchor="start">Colour pruned: 11 bits</text>
  <rect class="fig-box" x="10" y="100" width="108.5" height="24" rx="0" data-value="7" data-dim="w"/>
  <text class="fig-note" x="64.2" y="116" text-anchor="middle">tree 7</text>
  <rect class="bars-err" x="118.5" y="100" width="62" height="24" rx="0" data-value="4" data-dim="w"/>
  <text class="fig-text" x="149.5" y="116" text-anchor="middle">error 4</text>
  <text class="fig-note" x="10" y="154" text-anchor="start">one more bit for every box</text>
  <text class="fig-text" x="10" y="176" text-anchor="start">Full tree: 17 bits</text>
  <rect class="fig-box" x="10" y="184" width="263.5" height="24" rx="0" data-value="17" data-dim="w"/>
  <text class="fig-note" x="141.8" y="200" text-anchor="middle">tree 17</text>
  <text class="fig-text" x="10" y="228" text-anchor="start">Colour pruned: 16 bits</text>
  <rect class="fig-box" x="10" y="236" width="186" height="24" rx="0" data-value="12" data-dim="w"/>
  <text class="fig-note" x="103" y="252" text-anchor="middle">tree 12</text>
  <rect class="bars-err" x="196" y="236" width="62" height="24" rx="0" data-value="4" data-dim="w"/>
  <text class="fig-text" x="227" y="252" text-anchor="middle">error 4</text>
</svg>
```

```html figure=abtrees
<svg viewBox="0 0 300 320" role="img" aria-label="Two trees with the bits of each part. Tree (a): 2 questions of 4 bits and 3 leaves of 2 bits, 14 bits, 7 errors. Tree (b): 4 questions and 5 leaves, 26 bits, 4 errors.">
  <text class="fig-text" x="58" y="18" text-anchor="middle">tree (a)</text>
  <text class="fig-text" x="212" y="18" text-anchor="middle">tree (b)</text>
  <line class="fig-line" x1="58" y1="54" x2="24" y2="94"/>
  <line class="fig-line" x1="58" y1="54" x2="82" y2="94"/>
  <line class="fig-line" x1="82" y1="118" x2="62" y2="158"/>
  <line class="fig-line" x1="82" y1="118" x2="104" y2="158"/>
  <rect class="fig-box" x="45" y="30" width="26" height="24" rx="3"/>
  <text class="fig-text" x="58" y="46" text-anchor="middle">4</text>
  <rect class="fig-box" x="10" y="94" width="28" height="24" rx="12"/>
  <text class="fig-note" x="24" y="110" text-anchor="middle">C1</text>
  <text class="fig-text" x="24" y="134" text-anchor="middle">2</text>
  <rect class="fig-box" x="69" y="94" width="26" height="24" rx="3"/>
  <text class="fig-text" x="82" y="110" text-anchor="middle">4</text>
  <rect class="fig-box" x="48" y="158" width="28" height="24" rx="12"/>
  <text class="fig-note" x="62" y="174" text-anchor="middle">C2</text>
  <text class="fig-text" x="62" y="198" text-anchor="middle">2</text>
  <rect class="fig-box" x="90" y="158" width="28" height="24" rx="12"/>
  <text class="fig-note" x="104" y="174" text-anchor="middle">C3</text>
  <text class="fig-text" x="104" y="198" text-anchor="middle">2</text>
  <line class="fig-line" x1="212" y1="54" x2="170" y2="94"/>
  <line class="fig-line" x1="212" y1="54" x2="254" y2="94"/>
  <line class="fig-line" x1="170" y1="118" x2="146" y2="158"/>
  <line class="fig-line" x1="170" y1="118" x2="190" y2="158"/>
  <line class="fig-line" x1="254" y1="118" x2="236" y2="158"/>
  <line class="fig-line" x1="254" y1="118" x2="274" y2="158"/>
  <line class="fig-line" x1="190" y1="182" x2="170" y2="222"/>
  <line class="fig-line" x1="190" y1="182" x2="210" y2="222"/>
  <rect class="fig-box" x="199" y="30" width="26" height="24" rx="3"/>
  <text class="fig-text" x="212" y="46" text-anchor="middle">4</text>
  <rect class="fig-box" x="157" y="94" width="26" height="24" rx="3"/>
  <text class="fig-text" x="170" y="110" text-anchor="middle">4</text>
  <rect class="fig-box" x="241" y="94" width="26" height="24" rx="3"/>
  <text class="fig-text" x="254" y="110" text-anchor="middle">4</text>
  <rect class="fig-box" x="132" y="158" width="28" height="24" rx="12"/>
  <text class="fig-note" x="146" y="174" text-anchor="middle">C1</text>
  <text class="fig-text" x="146" y="198" text-anchor="middle">2</text>
  <rect class="fig-box" x="177" y="158" width="26" height="24" rx="3"/>
  <text class="fig-text" x="190" y="174" text-anchor="middle">4</text>
  <rect class="fig-box" x="222" y="158" width="28" height="24" rx="12"/>
  <text class="fig-note" x="236" y="174" text-anchor="middle">C2</text>
  <text class="fig-text" x="236" y="198" text-anchor="middle">2</text>
  <rect class="fig-box" x="260" y="158" width="28" height="24" rx="12"/>
  <text class="fig-note" x="274" y="174" text-anchor="middle">C3</text>
  <text class="fig-text" x="274" y="198" text-anchor="middle">2</text>
  <rect class="fig-box" x="156" y="222" width="28" height="24" rx="12"/>
  <text class="fig-note" x="170" y="238" text-anchor="middle">C1</text>
  <text class="fig-text" x="170" y="262" text-anchor="middle">2</text>
  <rect class="fig-box" x="196" y="222" width="28" height="24" rx="12"/>
  <text class="fig-note" x="210" y="238" text-anchor="middle">C2</text>
  <text class="fig-text" x="210" y="262" text-anchor="middle">2</text>
  <text class="fig-note" x="58" y="290" text-anchor="middle">14 bits</text>
  <text class="fig-note" x="212" y="290" text-anchor="middle">26 bits</text>
  <text class="fig-text" x="58" y="308" text-anchor="middle">7 errors</text>
  <text class="fig-text" x="212" y="308" text-anchor="middle">4 errors</text>
</svg>
```

```html figure=lines
<svg viewBox="0 0 300 256" role="img" aria-label="Total bits against the number of training rows, 4 to 64, each step a doubling. Tree (a) rises from 28 to 56, tree (b) from 34 to 50. They meet at 16 rows, both 42 bits. Tree (a) is lower to the left, tree (b) to the right.">
  <style>.lines-dot { fill: var(--bg); stroke: var(--accent); } .lines-drop { stroke: var(--muted); stroke-dasharray: 3 4; }</style>
  <line class="fig-line" x1="44" y1="30" x2="44" y2="210"/>
  <line class="fig-line" x1="44" y1="210" x2="276" y2="210"/>
  <text class="fig-note" x="36" y="214" text-anchor="end">20</text>
  <text class="fig-note" x="36" y="169" text-anchor="end">30</text>
  <text class="fig-note" x="36" y="124" text-anchor="end">40</text>
  <text class="fig-note" x="36" y="79" text-anchor="end">50</text>
  <text class="fig-note" x="36" y="34" text-anchor="end">60</text>
  <line class="fig-line" x1="44" y1="210" x2="44" y2="214"/>
  <text class="fig-note" x="44" y="228" text-anchor="middle">4</text>
  <line class="fig-line" x1="100" y1="210" x2="100" y2="214"/>
  <text class="fig-note" x="100" y="228" text-anchor="middle">8</text>
  <line class="fig-line" x1="156" y1="210" x2="156" y2="214"/>
  <text class="fig-note" x="156" y="228" text-anchor="middle">16</text>
  <line class="fig-line" x1="212" y1="210" x2="212" y2="214"/>
  <text class="fig-note" x="212" y="228" text-anchor="middle">32</text>
  <line class="fig-line" x1="268" y1="210" x2="268" y2="214"/>
  <text class="fig-note" x="268" y="228" text-anchor="middle">64</text>
  <line class="fig-line fig-focus" x1="44" y1="174" x2="268" y2="48"/>
  <line class="fig-line" x1="44" y1="147" x2="268" y2="75"/>
  <line class="lines-drop" x1="156" y1="117" x2="156" y2="210"/>
  <circle class="lines-dot" cx="156" cy="111" r="5"/>
  <text class="fig-text" x="152" y="97" text-anchor="end">both 42</text>
  <text class="fig-text" x="254" y="47" text-anchor="end">tree (a)</text>
  <text class="fig-note" x="272" y="109" text-anchor="end">tree (b)</text>
  <text class="fig-note" x="10" y="18" text-anchor="start">total bits</text>
  <text class="fig-note" x="160" y="246" text-anchor="middle">training rows n, doubling</text>
</svg>
```
