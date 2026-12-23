## Figures

```html figure=path
<svg viewBox="0 0 300 238" role="img" aria-label="A day that is Sunny, Hot, High, Weak. Outlook Sunny leads to Humidity, and Humidity High leads to the leaf No. The branches Overcast, Rain and Normal are skipped. Temperature and Wind are not read.">
  <style>.path-on { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); } .path-lit { stroke: var(--accent); stroke-width: 2.5; } .path-off { stroke: var(--muted); stroke-dasharray: 3 3; } .path-skip { fill: none; stroke: var(--muted); stroke-dasharray: 3 3; }</style>
  <rect class="path-on" x="10" y="10" width="58" height="40" rx="3"/>
  <text class="fig-text" x="39" y="26" text-anchor="middle">Outlook</text>
  <text class="fig-text" x="39" y="42" text-anchor="middle">Sunny</text>
  <rect class="fig-box" x="76" y="10" width="86" height="40" rx="3"/>
  <text class="fig-note" x="119" y="26" text-anchor="middle">Temperature</text>
  <text class="fig-note" x="119" y="42" text-anchor="middle">Hot</text>
  <rect class="path-on" x="170" y="10" width="66" height="40" rx="3"/>
  <text class="fig-text" x="203" y="26" text-anchor="middle">Humidity</text>
  <text class="fig-text" x="203" y="42" text-anchor="middle">High</text>
  <rect class="fig-box" x="244" y="10" width="46" height="40" rx="3"/>
  <text class="fig-note" x="267" y="26" text-anchor="middle">Wind</text>
  <text class="fig-note" x="267" y="42" text-anchor="middle">Weak</text>
  <line class="path-lit" x1="150" y1="94" x2="58" y2="136"/>
  <line class="path-off" x1="150" y1="94" x2="150" y2="136"/>
  <line class="path-off" x1="150" y1="94" x2="242" y2="136"/>
  <line class="path-lit" x1="58" y1="160" x2="30" y2="204"/>
  <line class="path-off" x1="58" y1="160" x2="102" y2="204"/>
  <rect class="path-on" x="114" y="70" width="72" height="24" rx="3"/>
  <text class="fig-text" x="150" y="86" text-anchor="middle">Outlook</text>
  <rect class="path-on" x="22" y="136" width="72" height="24" rx="3"/>
  <text class="fig-text" x="58" y="152" text-anchor="middle">Humidity</text>
  <rect class="path-on" x="10" y="204" width="40" height="24" rx="12"/>
  <text class="fig-text" x="30" y="220" text-anchor="middle">No</text>
  <rect class="path-skip" x="119" y="136" width="62" height="24" rx="3"/>
  <text class="fig-note" x="150" y="152" text-anchor="middle">skipped</text>
  <rect class="path-skip" x="211" y="136" width="62" height="24" rx="3"/>
  <text class="fig-note" x="242" y="152" text-anchor="middle">skipped</text>
  <rect class="path-skip" x="71" y="204" width="62" height="24" rx="3"/>
  <text class="fig-note" x="102" y="220" text-anchor="middle">skipped</text>
  <text class="fig-text" x="92" y="112" text-anchor="end">Sunny</text>
  <text class="fig-note" x="154" y="128" text-anchor="start">Overcast</text>
  <text class="fig-note" x="212" y="112" text-anchor="start">Rain</text>
  <text class="fig-text" x="36" y="184" text-anchor="end">High</text>
  <text class="fig-note" x="88" y="184" text-anchor="start">Normal</text>
</svg>
```

```html figure=held
<svg viewBox="0 0 300 246" role="img" aria-label="The shapes tree with four new rows. Row 12, Square and Big, reaches Allow: right. Row 11, Round, reaches Reject: wrong. Row 13, Oval and Green, reaches Reject: wrong. Row 10, Oval and Black, reaches Reject: right.">
  <style>.held-on { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <line class="fig-line" x1="136" y1="34" x2="63" y2="76"/>
  <line class="fig-line" x1="136" y1="34" x2="136" y2="76"/>
  <line class="fig-line" x1="136" y1="34" x2="208" y2="76"/>
  <line class="fig-line" x1="63" y1="100" x2="34" y2="176"/>
  <line class="fig-line" x1="63" y1="100" x2="92" y2="176"/>
  <line class="fig-line" x1="208" y1="100" x2="150" y2="176"/>
  <line class="fig-line" x1="208" y1="100" x2="208" y2="176"/>
  <line class="fig-line" x1="208" y1="100" x2="266" y2="176"/>
  <rect class="fig-box" x="108" y="10" width="56" height="24" rx="3"/>
  <text class="fig-text" x="136" y="26" text-anchor="middle">Shape</text>
  <rect class="fig-box" x="41" y="76" width="44" height="24" rx="3"/>
  <text class="fig-text" x="63" y="92" text-anchor="middle">Size</text>
  <rect class="fig-box" x="180" y="76" width="56" height="24" rx="3"/>
  <text class="fig-text" x="208" y="92" text-anchor="middle">Colour</text>
  <rect class="fig-box" x="110" y="76" width="52" height="24" rx="12"/>
  <text class="fig-text" x="136" y="92" text-anchor="middle">Reject</text>
  <text class="fig-text" x="136" y="116" text-anchor="middle">row 11</text>
  <rect class="held-on" x="114" y="121" width="44" height="17" rx="3"/>
  <text class="fig-text" x="136" y="133" text-anchor="middle">wrong</text>
  <rect class="fig-box" x="8" y="176" width="52" height="24" rx="12"/>
  <text class="fig-text" x="34" y="192" text-anchor="middle">Allow</text>
  <text class="fig-text" x="34" y="216" text-anchor="middle">row 12</text>
  <text class="fig-note" x="34" y="233" text-anchor="middle">right</text>
  <rect class="fig-box" x="66" y="176" width="52" height="24" rx="12"/>
  <text class="fig-text" x="92" y="192" text-anchor="middle">Reject</text>
  <rect class="fig-box" x="124" y="176" width="52" height="24" rx="12"/>
  <text class="fig-text" x="150" y="192" text-anchor="middle">Reject</text>
  <text class="fig-text" x="150" y="216" text-anchor="middle">row 13</text>
  <rect class="held-on" x="128" y="221" width="44" height="17" rx="3"/>
  <text class="fig-text" x="150" y="233" text-anchor="middle">wrong</text>
  <rect class="fig-box" x="182" y="176" width="52" height="24" rx="12"/>
  <text class="fig-text" x="208" y="192" text-anchor="middle">Reject</text>
  <text class="fig-text" x="208" y="216" text-anchor="middle">row 10</text>
  <text class="fig-note" x="208" y="233" text-anchor="middle">right</text>
  <rect class="fig-box" x="240" y="176" width="52" height="24" rx="12"/>
  <text class="fig-text" x="266" y="192" text-anchor="middle">Allow</text>
  <text class="fig-note" x="92" y="54" text-anchor="end">Square</text>
  <text class="fig-note" x="140" y="66" text-anchor="start">Round</text>
  <text class="fig-note" x="180" y="54" text-anchor="start">Oval</text>
  <text class="fig-note" x="42" y="140" text-anchor="end">Big</text>
  <text class="fig-note" x="87" y="150" text-anchor="start">Small</text>
  <text class="fig-note" x="151" y="168" text-anchor="end">Green</text>
  <text class="fig-note" x="212" y="168" text-anchor="start">Black</text>
  <text class="fig-note" x="244" y="140" text-anchor="start">Brown</text>
</svg>
```

```html figure=matrix
<svg viewBox="0 0 300 144" role="img" aria-label="Four new rows and their confusion matrix, Allow as positive. Row 10: true Reject, tree Reject. Row 11: true Allow, tree Reject. Row 12: true Allow, tree Allow. Row 13: true Allow, tree Reject. TP 1, FN 2, FP 0, TN 1.">
  <style>.matrix-on { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <text class="fig-note" x="18" y="38" text-anchor="middle">row</text>
  <text class="fig-note" x="58" y="38" text-anchor="middle">true</text>
  <text class="fig-note" x="108" y="38" text-anchor="middle">tree</text>
  <text class="fig-text" x="18" y="62" text-anchor="middle">10</text>
  <text class="fig-text" x="58" y="62" text-anchor="middle">Reject</text>
  <text class="fig-text" x="108" y="62" text-anchor="middle">Reject</text>
  <rect class="matrix-on" x="4" y="70" width="132" height="20" rx="3"/>
  <text class="fig-text" x="18" y="84" text-anchor="middle">11</text>
  <text class="fig-text" x="58" y="84" text-anchor="middle">Allow</text>
  <text class="fig-text" x="108" y="84" text-anchor="middle">Reject</text>
  <text class="fig-text" x="18" y="106" text-anchor="middle">12</text>
  <text class="fig-text" x="58" y="106" text-anchor="middle">Allow</text>
  <text class="fig-text" x="108" y="106" text-anchor="middle">Allow</text>
  <rect class="matrix-on" x="4" y="114" width="132" height="20" rx="3"/>
  <text class="fig-text" x="18" y="128" text-anchor="middle">13</text>
  <text class="fig-text" x="58" y="128" text-anchor="middle">Allow</text>
  <text class="fig-text" x="108" y="128" text-anchor="middle">Reject</text>
  <text class="fig-note" x="242" y="18" text-anchor="middle">tree says</text>
  <text class="fig-note" x="216" y="38" text-anchor="middle">Allow</text>
  <text class="fig-note" x="268" y="38" text-anchor="middle">Reject</text>
  <text class="fig-note" x="186" y="72" text-anchor="end">Allow</text>
  <text class="fig-note" x="186" y="118" text-anchor="end">Reject</text>
  <rect class="fig-box" x="192" y="46" width="48" height="42" rx="3"/>
  <text class="fig-text" x="216" y="64" text-anchor="middle">TP 1</text>
  <text class="fig-note" x="216" y="80" text-anchor="middle">row 12</text>
  <rect class="matrix-on" x="244" y="46" width="48" height="42" rx="3"/>
  <text class="fig-text" x="268" y="64" text-anchor="middle">FN 2</text>
  <text class="fig-text" x="268" y="80" text-anchor="middle">11, 13</text>
  <rect class="fig-box" x="192" y="92" width="48" height="42" rx="3"/>
  <text class="fig-text" x="216" y="110" text-anchor="middle">FP 0</text>
  <text class="fig-note" x="216" y="126" text-anchor="middle">none</text>
  <rect class="fig-box" x="244" y="92" width="48" height="42" rx="3"/>
  <text class="fig-text" x="268" y="110" text-anchor="middle">TN 1</text>
  <text class="fig-note" x="268" y="126" text-anchor="middle">row 10</text>
</svg>
```

```html figure=stairs
<svg viewBox="0 0 300 144" role="img" aria-label="One slanted boundary, three trees. A tree of 2 leaves puts 25 percent of the square on the wrong side, 4 leaves 12.5 percent, 8 leaves 6.25 percent.">
  <style>.stairs-bad { fill: var(--accent); fill-opacity: 0.35; } .stairs-true { stroke: var(--fg); stroke-dasharray: 3 3; } .stairs-edge { fill: none; stroke: var(--accent); stroke-width: 2; } .stairs-mark { fill: var(--bg); stroke: var(--fg); }</style>
  <text class="fig-text" x="52" y="18" text-anchor="middle">2 leaves</text>
  <rect class="fig-box" x="8" y="30" width="88" height="88" rx="0"/>
  <path class="stairs-bad" d="M8 30 L8 74 L52 74 z M52 74 L96 74 L96 118 z"/>
  <line class="stairs-true" x1="8" y1="30" x2="96" y2="118"/>
  <path class="stairs-edge" d="M8 74 H96"/>
  <path class="stairs-mark" d="M22.1 100.7 L27.1 109.7 L17.1 109.7 z"/>
  <rect class="stairs-mark" x="77.9" y="38.3" width="8" height="8"/>
  <text class="fig-note" x="52" y="134" text-anchor="middle">25% wrong</text>
  <text class="fig-text" x="150" y="18" text-anchor="middle">4 leaves</text>
  <rect class="fig-box" x="106" y="30" width="88" height="88" rx="0"/>
  <path class="stairs-bad" d="M106 30 L106 52 L128 52 z M128 52 L150 52 L150 74 z"/>
  <path class="stairs-bad" d="M150 74 L150 96 L172 96 z M172 96 L194 96 L194 118 z"/>
  <line class="stairs-true" x1="106" y1="30" x2="194" y2="118"/>
  <path class="stairs-edge" d="M106 52 H150 V96 H194"/>
  <path class="stairs-mark" d="M120.1 100.7 L125.1 109.7 L115.1 109.7 z"/>
  <rect class="stairs-mark" x="175.9" y="38.3" width="8" height="8"/>
  <text class="fig-note" x="150" y="134" text-anchor="middle">12.5% wrong</text>
  <text class="fig-text" x="248" y="18" text-anchor="middle">8 leaves</text>
  <rect class="fig-box" x="204" y="30" width="88" height="88" rx="0"/>
  <path class="stairs-bad" d="M204 30 L204 41 L215 41 z M215 41 L226 41 L226 52 z"/>
  <path class="stairs-bad" d="M226 52 L226 63 L237 63 z M237 63 L248 63 L248 74 z"/>
  <path class="stairs-bad" d="M248 74 L248 85 L259 85 z M259 85 L270 85 L270 96 z"/>
  <path class="stairs-bad" d="M270 96 L270 107 L281 107 z M281 107 L292 107 L292 118 z"/>
  <line class="stairs-true" x1="204" y1="30" x2="292" y2="118"/>
  <path class="stairs-edge" d="M204 41 H226 V63 H248 V85 H270 V107 H292"/>
  <path class="stairs-mark" d="M218.1 100.7 L223.1 109.7 L213.1 109.7 z"/>
  <rect class="stairs-mark" x="273.9" y="38.3" width="8" height="8"/>
  <text class="fig-note" x="248" y="134" text-anchor="middle">6.25% wrong</text>
</svg>
```

```html figure=xor
<svg viewBox="0 0 300 150" role="img" aria-label="Four rows of two switches, A and B; the lamp is on when they differ. Asking A alone leaves one on and one off in each group, entropy 1. Asking B next leaves four pure groups, entropy 0.">
  <style>.xor-on { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); } .xor-yes { fill: var(--accent); stroke: var(--accent); } .xor-no { fill: var(--bg); stroke: var(--fg); }</style>
  <text class="fig-text" x="51" y="18" text-anchor="middle">4 rows</text>
  <rect class="fig-box" x="14" y="30" width="74" height="74" rx="3"/>
  <rect class="xor-no" x="27" y="83" width="8" height="8"/>
  <path class="xor-yes" d="M31 42 L36 51 L26 51 z"/>
  <path class="xor-yes" d="M71 82 L76 91 L66 91 z"/>
  <rect class="xor-no" x="67" y="43" width="8" height="8"/>
  <text class="fig-note" x="31" y="120" text-anchor="middle">A=0</text>
  <text class="fig-note" x="71" y="120" text-anchor="middle">A=1</text>
  <text class="fig-text" x="51" y="140" text-anchor="middle">H = 1</text>
  <text class="fig-text" x="150" y="18" text-anchor="middle">ask A</text>
  <rect class="fig-box" x="112" y="30" width="35" height="74" rx="3"/>
  <rect class="fig-box" x="153" y="30" width="35" height="74" rx="3"/>
  <rect class="xor-no" x="126" y="83" width="8" height="8"/>
  <path class="xor-yes" d="M130 42 L135 51 L125 51 z"/>
  <path class="xor-yes" d="M170 82 L175 91 L165 91 z"/>
  <rect class="xor-no" x="166" y="43" width="8" height="8"/>
  <text class="fig-note" x="130" y="120" text-anchor="middle">A=0</text>
  <text class="fig-note" x="170" y="120" text-anchor="middle">A=1</text>
  <text class="fig-text" x="150" y="140" text-anchor="middle">H = 1 in each</text>
  <text class="fig-text" x="249" y="18" text-anchor="middle">then ask B</text>
  <rect class="fig-box" x="212" y="70" width="34" height="34" rx="3"/>
  <rect class="xor-no" x="225" y="83" width="8" height="8"/>
  <rect class="xor-on" x="212" y="30" width="34" height="34" rx="3"/>
  <path class="xor-yes" d="M229 42 L234 51 L224 51 z"/>
  <rect class="xor-on" x="252" y="70" width="34" height="34" rx="3"/>
  <path class="xor-yes" d="M269 82 L274 91 L264 91 z"/>
  <rect class="fig-box" x="252" y="30" width="34" height="34" rx="3"/>
  <rect class="xor-no" x="265" y="43" width="8" height="8"/>
  <text class="fig-note" x="229" y="120" text-anchor="middle">A=0</text>
  <text class="fig-note" x="269" y="120" text-anchor="middle">A=1</text>
  <text class="fig-text" x="249" y="140" text-anchor="middle">H = 0 in each</text>
</svg>
```
