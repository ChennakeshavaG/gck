## Figures

```html figure=failures
<svg viewBox="0 0 300 216" role="img" aria-label="The 13 daily counts of server failures in three steps. As recorded: 1, 3, 0, 3, 26, 2, 7, 4, 2, 3, 3, 6, 3. Sorted: 0, 1, 2, 2, 3, 3, 3, 3, 3, 4, 6, 7, 26, with the five 3s side by side. Stacked as a dot plot, the tallest stack is at 3, five dots high, so the mode is 3. The 26 sits alone far to the right.">
  <style>.failures-dot { fill: var(--muted); } .failures-hi { fill: var(--accent); } .failures-mean, .failures-median, .failures-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .failures-median { stroke-dasharray: 5 3; } .failures-mode { stroke-dasharray: 1.5 2.5; } .failures-acc { fill: var(--accent); } .failures-cell { fill: var(--surface); stroke: var(--line); } .failures-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="8" y="16">1  the 13 days as recorded</text>
  <rect class="failures-cell" x="8" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="18" y="38" text-anchor="middle">1</text>
  <rect class="failures-cell" x="30" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="40" y="38" text-anchor="middle">3</text>
  <rect class="failures-cell" x="52" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="62" y="38" text-anchor="middle">0</text>
  <rect class="failures-cell" x="74" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="84" y="38" text-anchor="middle">3</text>
  <rect class="failures-cell" x="96" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="106" y="38" text-anchor="middle">26</text>
  <rect class="failures-cell" x="118" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="128" y="38" text-anchor="middle">2</text>
  <rect class="failures-cell" x="140" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="150" y="38" text-anchor="middle">7</text>
  <rect class="failures-cell" x="162" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="172" y="38" text-anchor="middle">4</text>
  <rect class="failures-cell" x="184" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="194" y="38" text-anchor="middle">2</text>
  <rect class="failures-cell" x="206" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="216" y="38" text-anchor="middle">3</text>
  <rect class="failures-cell" x="228" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="238" y="38" text-anchor="middle">3</text>
  <rect class="failures-cell" x="250" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="260" y="38" text-anchor="middle">6</text>
  <rect class="failures-cell" x="272" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="282" y="38" text-anchor="middle">3</text>
  <text class="fig-text" x="8" y="64">2  sort: equal values together</text>
  <rect class="failures-cell" x="8" y="72" width="20" height="20" rx="3"/>
  <text class="fig-note" x="18" y="86" text-anchor="middle">0</text>
  <rect class="failures-cell" x="30" y="72" width="20" height="20" rx="3"/>
  <text class="fig-note" x="40" y="86" text-anchor="middle">1</text>
  <rect class="failures-cell" x="52" y="72" width="20" height="20" rx="3"/>
  <text class="fig-note" x="62" y="86" text-anchor="middle">2</text>
  <rect class="failures-cell" x="74" y="72" width="20" height="20" rx="3"/>
  <text class="fig-note" x="84" y="86" text-anchor="middle">2</text>
  <rect class="failures-pick" x="96" y="72" width="20" height="20" rx="3"/>
  <text class="fig-text" x="106" y="86" text-anchor="middle">3</text>
  <rect class="failures-pick" x="118" y="72" width="20" height="20" rx="3"/>
  <text class="fig-text" x="128" y="86" text-anchor="middle">3</text>
  <rect class="failures-pick" x="140" y="72" width="20" height="20" rx="3"/>
  <text class="fig-text" x="150" y="86" text-anchor="middle">3</text>
  <rect class="failures-pick" x="162" y="72" width="20" height="20" rx="3"/>
  <text class="fig-text" x="172" y="86" text-anchor="middle">3</text>
  <rect class="failures-pick" x="184" y="72" width="20" height="20" rx="3"/>
  <text class="fig-text" x="194" y="86" text-anchor="middle">3</text>
  <rect class="failures-cell" x="206" y="72" width="20" height="20" rx="3"/>
  <text class="fig-note" x="216" y="86" text-anchor="middle">4</text>
  <rect class="failures-cell" x="228" y="72" width="20" height="20" rx="3"/>
  <text class="fig-note" x="238" y="86" text-anchor="middle">6</text>
  <rect class="failures-cell" x="250" y="72" width="20" height="20" rx="3"/>
  <text class="fig-note" x="260" y="86" text-anchor="middle">7</text>
  <rect class="failures-cell" x="272" y="72" width="20" height="20" rx="3"/>
  <text class="fig-note" x="282" y="86" text-anchor="middle">26</text>
  <text class="fig-note" x="150" y="106" text-anchor="middle">3 appears 5 times</text>
  <text class="fig-text" x="8" y="130">3  stack equal values</text>
  <path class="fig-line" d="M8 196 H297"/>
  <path class="fig-line" d="M16 196 V199"/>
  <text class="fig-note" x="16" y="210" text-anchor="middle">0</text>
  <path class="fig-line" d="M68.5 196 V199"/>
  <text class="fig-note" x="68.5" y="210" text-anchor="middle">5</text>
  <path class="fig-line" d="M121 196 V199"/>
  <text class="fig-note" x="121" y="210" text-anchor="middle">10</text>
  <path class="fig-line" d="M173.5 196 V199"/>
  <text class="fig-note" x="173.5" y="210" text-anchor="middle">15</text>
  <path class="fig-line" d="M226 196 V199"/>
  <text class="fig-note" x="226" y="210" text-anchor="middle">20</text>
  <path class="fig-line" d="M278.5 196 V199"/>
  <text class="fig-note" x="278.5" y="210" text-anchor="middle">25</text>
  <path class="failures-mode" d="M47.5 196 V142"/>
  <text class="fig-text" x="51.5" y="150">mode 3</text>
  <text class="fig-note" x="289" y="182" text-anchor="middle">26</text>
  <g data-count="13"><circle class="failures-dot" cx="16" cy="192" r="3" data-item/><circle class="failures-dot" cx="26.5" cy="192" r="3" data-item/><circle class="failures-dot" cx="37" cy="192" r="3" data-item/><circle class="failures-dot" cx="37" cy="185.5" r="3" data-item/><circle class="failures-hi" cx="47.5" cy="192" r="3" data-item/><circle class="failures-hi" cx="47.5" cy="185.5" r="3" data-item/><circle class="failures-hi" cx="47.5" cy="179" r="3" data-item/><circle class="failures-hi" cx="47.5" cy="172.5" r="3" data-item/><circle class="failures-hi" cx="47.5" cy="166" r="3" data-item/><circle class="failures-dot" cx="58" cy="192" r="3" data-item/><circle class="failures-dot" cx="79" cy="192" r="3" data-item/><circle class="failures-dot" cx="89.5" cy="192" r="3" data-item/><circle class="failures-dot" cx="289" cy="192" r="3" data-item/></g>
</svg>
```

```html figure=counts
<svg viewBox="0 0 300 176" role="img" aria-label="The frequency table of the 13 days. Value 0 once, 1 once, 2 twice, 3 five times, 4 once, 6 once, 7 once, 26 once. The row for 3 is marked: 3 is the mode and 5 is its frequency. The row for 26 is the largest value, seen once, and is not the mode.">
  <style>.counts-dot { fill: var(--muted); } .counts-hi { fill: var(--accent); } .counts-mean, .counts-median, .counts-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .counts-median { stroke-dasharray: 5 3; } .counts-mode { stroke-dasharray: 1.5 2.5; } .counts-acc { fill: var(--accent); } .counts-cell { fill: var(--surface); stroke: var(--line); } .counts-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="30" y="16" text-anchor="middle">value</text>
  <text class="fig-note" x="78" y="16" text-anchor="middle">count</text>
  <rect class="counts-cell" x="8" y="24" width="44" height="16" rx="3"/>
  <text class="fig-note" x="30" y="36" text-anchor="middle">0</text>
  <rect class="counts-cell" x="56" y="24" width="44" height="16" rx="3"/>
  <text class="fig-note" x="78" y="36" text-anchor="middle">1</text>
  <g data-count="1"><circle class="counts-dot" cx="112" cy="32" r="2.5" data-item/></g>
  <rect class="counts-cell" x="8" y="42" width="44" height="16" rx="3"/>
  <text class="fig-note" x="30" y="54" text-anchor="middle">1</text>
  <rect class="counts-cell" x="56" y="42" width="44" height="16" rx="3"/>
  <text class="fig-note" x="78" y="54" text-anchor="middle">1</text>
  <g data-count="1"><circle class="counts-dot" cx="112" cy="50" r="2.5" data-item/></g>
  <rect class="counts-cell" x="8" y="60" width="44" height="16" rx="3"/>
  <text class="fig-note" x="30" y="72" text-anchor="middle">2</text>
  <rect class="counts-cell" x="56" y="60" width="44" height="16" rx="3"/>
  <text class="fig-note" x="78" y="72" text-anchor="middle">2</text>
  <g data-count="2"><circle class="counts-dot" cx="112" cy="68" r="2.5" data-item/><circle class="counts-dot" cx="120" cy="68" r="2.5" data-item/></g>
  <rect class="counts-pick" x="8" y="78" width="44" height="16" rx="3"/>
  <text class="fig-text" x="30" y="90" text-anchor="middle">3</text>
  <rect class="counts-pick" x="56" y="78" width="44" height="16" rx="3"/>
  <text class="fig-text" x="78" y="90" text-anchor="middle">5</text>
  <g data-count="5"><circle class="counts-hi" cx="112" cy="86" r="2.5" data-item/><circle class="counts-hi" cx="120" cy="86" r="2.5" data-item/><circle class="counts-hi" cx="128" cy="86" r="2.5" data-item/><circle class="counts-hi" cx="136" cy="86" r="2.5" data-item/><circle class="counts-hi" cx="144" cy="86" r="2.5" data-item/></g>
  <text class="fig-text" x="160" y="90">mode 3, frequency 5</text>
  <rect class="counts-cell" x="8" y="96" width="44" height="16" rx="3"/>
  <text class="fig-note" x="30" y="108" text-anchor="middle">4</text>
  <rect class="counts-cell" x="56" y="96" width="44" height="16" rx="3"/>
  <text class="fig-note" x="78" y="108" text-anchor="middle">1</text>
  <g data-count="1"><circle class="counts-dot" cx="112" cy="104" r="2.5" data-item/></g>
  <rect class="counts-cell" x="8" y="114" width="44" height="16" rx="3"/>
  <text class="fig-note" x="30" y="126" text-anchor="middle">6</text>
  <rect class="counts-cell" x="56" y="114" width="44" height="16" rx="3"/>
  <text class="fig-note" x="78" y="126" text-anchor="middle">1</text>
  <g data-count="1"><circle class="counts-dot" cx="112" cy="122" r="2.5" data-item/></g>
  <rect class="counts-cell" x="8" y="132" width="44" height="16" rx="3"/>
  <text class="fig-note" x="30" y="144" text-anchor="middle">7</text>
  <rect class="counts-cell" x="56" y="132" width="44" height="16" rx="3"/>
  <text class="fig-note" x="78" y="144" text-anchor="middle">1</text>
  <g data-count="1"><circle class="counts-dot" cx="112" cy="140" r="2.5" data-item/></g>
  <rect class="counts-cell" x="8" y="150" width="44" height="16" rx="3"/>
  <text class="fig-note" x="30" y="162" text-anchor="middle">26</text>
  <rect class="counts-cell" x="56" y="150" width="44" height="16" rx="3"/>
  <text class="fig-note" x="78" y="162" text-anchor="middle">1</text>
  <g data-count="1"><circle class="counts-dot" cx="112" cy="158" r="2.5" data-item/></g>
  <text class="fig-note" x="128" y="162">largest value, once</text>
</svg>
```

```html figure=pull
<svg viewBox="0 0 300 248" role="img" aria-label="Two dot plots on the same axis, broken between 7 and 26. With the 26: the mean is 63 over 13, 4.85, to the right of the mode 3. With the 26 left out: the mean is 37 over 12, 3.08, next to the mode, which is still 3.">
  <style>.pull-dot { fill: var(--muted); } .pull-hi { fill: var(--accent); } .pull-mean, .pull-median, .pull-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .pull-median { stroke-dasharray: 5 3; } .pull-mode { stroke-dasharray: 1.5 2.5; } .pull-acc { fill: var(--accent); } .pull-cell { fill: var(--surface); stroke: var(--line); } .pull-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">with the 26: 63 / 13 = 4.85</text>
  <path class="fig-line" d="M12 102 H244 M252 102 H288"/>
  <path class="fig-line" d="M241 106 L247 98 M249 106 L255 98"/>
  <path class="fig-line" d="M20 102 V105"/>
  <text class="fig-note" x="20" y="116" text-anchor="middle">0</text>
  <path class="fig-line" d="M50 102 V105"/>
  <text class="fig-note" x="50" y="116" text-anchor="middle">1</text>
  <path class="fig-line" d="M80 102 V105"/>
  <text class="fig-note" x="80" y="116" text-anchor="middle">2</text>
  <path class="fig-line" d="M110 102 V105"/>
  <text class="fig-note" x="110" y="116" text-anchor="middle">3</text>
  <path class="fig-line" d="M140 102 V105"/>
  <text class="fig-note" x="140" y="116" text-anchor="middle">4</text>
  <path class="fig-line" d="M170 102 V105"/>
  <text class="fig-note" x="170" y="116" text-anchor="middle">5</text>
  <path class="fig-line" d="M200 102 V105"/>
  <text class="fig-note" x="200" y="116" text-anchor="middle">6</text>
  <path class="fig-line" d="M230 102 V105"/>
  <text class="fig-note" x="230" y="116" text-anchor="middle">7</text>
  <path class="fig-line" d="M276 102 V105"/>
  <text class="fig-note" x="276" y="116" text-anchor="middle">26</text>
  <path class="pull-mode" d="M110 102 V28"/>
  <text class="fig-note" x="106" y="36" text-anchor="end">mode 3</text>
  <path class="pull-mean" d="M165.38 102 V41"/>
  <text class="fig-text" x="169.38" y="49">mean 4.85</text>
  <g data-count="13"><circle class="pull-dot" cx="20" cy="98" r="3" data-item/><circle class="pull-dot" cx="50" cy="98" r="3" data-item/><circle class="pull-dot" cx="80" cy="98" r="3" data-item/><circle class="pull-dot" cx="80" cy="91.5" r="3" data-item/><circle class="pull-dot" cx="110" cy="98" r="3" data-item/><circle class="pull-dot" cx="110" cy="91.5" r="3" data-item/><circle class="pull-dot" cx="110" cy="85" r="3" data-item/><circle class="pull-dot" cx="110" cy="78.5" r="3" data-item/><circle class="pull-dot" cx="110" cy="72" r="3" data-item/><circle class="pull-dot" cx="140" cy="98" r="3" data-item/><circle class="pull-dot" cx="200" cy="98" r="3" data-item/><circle class="pull-dot" cx="230" cy="98" r="3" data-item/><circle class="pull-hi" cx="276" cy="98" r="3" data-item/></g>
  <text class="fig-text" x="8" y="142">without it: 37 / 12 = 3.08</text>
  <path class="fig-line" d="M12 228 H244 M252 228 H288"/>
  <path class="fig-line" d="M241 232 L247 224 M249 232 L255 224"/>
  <path class="fig-line" d="M20 228 V231"/>
  <text class="fig-note" x="20" y="242" text-anchor="middle">0</text>
  <path class="fig-line" d="M50 228 V231"/>
  <text class="fig-note" x="50" y="242" text-anchor="middle">1</text>
  <path class="fig-line" d="M80 228 V231"/>
  <text class="fig-note" x="80" y="242" text-anchor="middle">2</text>
  <path class="fig-line" d="M110 228 V231"/>
  <text class="fig-note" x="110" y="242" text-anchor="middle">3</text>
  <path class="fig-line" d="M140 228 V231"/>
  <text class="fig-note" x="140" y="242" text-anchor="middle">4</text>
  <path class="fig-line" d="M170 228 V231"/>
  <text class="fig-note" x="170" y="242" text-anchor="middle">5</text>
  <path class="fig-line" d="M200 228 V231"/>
  <text class="fig-note" x="200" y="242" text-anchor="middle">6</text>
  <path class="fig-line" d="M230 228 V231"/>
  <text class="fig-note" x="230" y="242" text-anchor="middle">7</text>
  <path class="fig-line" d="M276 228 V231"/>
  <text class="fig-note" x="276" y="242" text-anchor="middle">26</text>
  <path class="pull-mode" d="M110 228 V154"/>
  <text class="fig-note" x="106" y="162" text-anchor="end">mode 3</text>
  <path class="pull-mean" d="M112.5 228 V167"/>
  <text class="fig-text" x="116.5" y="175">mean 3.08</text>
  <text class="fig-note" x="292" y="220" text-anchor="end">no 26</text>
  <g data-count="12"><circle class="pull-dot" cx="20" cy="224" r="3" data-item/><circle class="pull-dot" cx="50" cy="224" r="3" data-item/><circle class="pull-dot" cx="80" cy="224" r="3" data-item/><circle class="pull-dot" cx="80" cy="217.5" r="3" data-item/><circle class="pull-dot" cx="110" cy="224" r="3" data-item/><circle class="pull-dot" cx="110" cy="217.5" r="3" data-item/><circle class="pull-dot" cx="110" cy="211" r="3" data-item/><circle class="pull-dot" cx="110" cy="204.5" r="3" data-item/><circle class="pull-dot" cx="110" cy="198" r="3" data-item/><circle class="pull-dot" cx="140" cy="224" r="3" data-item/><circle class="pull-dot" cx="200" cy="224" r="3" data-item/><circle class="pull-dot" cx="230" cy="224" r="3" data-item/></g>
</svg>
```

```html figure=gap
<svg viewBox="0 0 300 74" role="img" aria-label="The 13 daily counts on a scale from 0 to 26. Twelve values lie between 0 and 7. The 26 lies alone, 19 failures beyond the 7, with no values in between.">
  <style>.gap-dot { fill: var(--muted); } .gap-hi { fill: var(--accent); } .gap-mean, .gap-median, .gap-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .gap-median { stroke-dasharray: 5 3; } .gap-mode { stroke-dasharray: 1.5 2.5; } .gap-acc { fill: var(--accent); } .gap-cell { fill: var(--surface); stroke: var(--line); } .gap-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .gap-span { stroke: var(--fg); fill: none; }</style>
  <path class="fig-line" d="M8 54 H297"/>
  <path class="fig-line" d="M16 54 V57"/>
  <text class="fig-note" x="16" y="68" text-anchor="middle">0</text>
  <path class="fig-line" d="M68.5 54 V57"/>
  <text class="fig-note" x="68.5" y="68" text-anchor="middle">5</text>
  <path class="fig-line" d="M121 54 V57"/>
  <text class="fig-note" x="121" y="68" text-anchor="middle">10</text>
  <path class="fig-line" d="M173.5 54 V57"/>
  <text class="fig-note" x="173.5" y="68" text-anchor="middle">15</text>
  <path class="fig-line" d="M226 54 V57"/>
  <text class="fig-note" x="226" y="68" text-anchor="middle">20</text>
  <path class="fig-line" d="M278.5 54 V57"/>
  <text class="fig-note" x="278.5" y="68" text-anchor="middle">25</text>
  <path class="gap-span" d="M89.5 34 H289 M89.5 30 V38 M289 30 V38"/>
  <text class="fig-text" x="189.25" y="26" text-anchor="middle">19, with nothing in it</text>
  <g data-count="13"><circle class="gap-dot" cx="16" cy="50" r="3" data-item/><circle class="gap-dot" cx="26.5" cy="50" r="3" data-item/><circle class="gap-dot" cx="37" cy="50" r="3" data-item/><circle class="gap-dot" cx="37" cy="43.5" r="3" data-item/><circle class="gap-dot" cx="47.5" cy="50" r="3" data-item/><circle class="gap-dot" cx="47.5" cy="43.5" r="3" data-item/><circle class="gap-dot" cx="47.5" cy="37" r="3" data-item/><circle class="gap-dot" cx="47.5" cy="30.5" r="3" data-item/><circle class="gap-dot" cx="47.5" cy="24" r="3" data-item/><circle class="gap-dot" cx="58" cy="50" r="3" data-item/><circle class="gap-dot" cx="79" cy="50" r="3" data-item/><circle class="gap-dot" cx="89.5" cy="50" r="3" data-item/><circle class="gap-hi" cx="289" cy="50" r="3" data-item/></g>
</svg>
```

```html figure=two
<svg viewBox="0 0 300 228" role="img" aria-label="Two dot plots on the same axis, broken between 7 and 26. The 13 days as recorded have one tallest stack, five 3s, so one mode, 3. With four more days of 1 failure and the 26 left out, there are 16 days and two stacks of five, at 1 and at 3: two modes, 1 and 3.">
  <style>.two-dot { fill: var(--muted); } .two-hi { fill: var(--accent); } .two-mean, .two-median, .two-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .two-median { stroke-dasharray: 5 3; } .two-mode { stroke-dasharray: 1.5 2.5; } .two-acc { fill: var(--accent); } .two-cell { fill: var(--surface); stroke: var(--line); } .two-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">as recorded: one mode</text>
  <path class="fig-line" d="M12 92 H244 M252 92 H288"/>
  <path class="fig-line" d="M241 96 L247 88 M249 96 L255 88"/>
  <path class="fig-line" d="M20 92 V95"/>
  <text class="fig-note" x="20" y="106" text-anchor="middle">0</text>
  <path class="fig-line" d="M50 92 V95"/>
  <text class="fig-note" x="50" y="106" text-anchor="middle">1</text>
  <path class="fig-line" d="M80 92 V95"/>
  <text class="fig-note" x="80" y="106" text-anchor="middle">2</text>
  <path class="fig-line" d="M110 92 V95"/>
  <text class="fig-note" x="110" y="106" text-anchor="middle">3</text>
  <path class="fig-line" d="M140 92 V95"/>
  <text class="fig-note" x="140" y="106" text-anchor="middle">4</text>
  <path class="fig-line" d="M170 92 V95"/>
  <text class="fig-note" x="170" y="106" text-anchor="middle">5</text>
  <path class="fig-line" d="M200 92 V95"/>
  <text class="fig-note" x="200" y="106" text-anchor="middle">6</text>
  <path class="fig-line" d="M230 92 V95"/>
  <text class="fig-note" x="230" y="106" text-anchor="middle">7</text>
  <path class="fig-line" d="M276 92 V95"/>
  <text class="fig-note" x="276" y="106" text-anchor="middle">26</text>
  <path class="two-mode" d="M110 92 V36"/>
  <text class="fig-note" x="110" y="32" text-anchor="middle">mode 3</text>
  <g data-count="13"><circle class="two-dot" cx="20" cy="88" r="3" data-item/><circle class="two-dot" cx="50" cy="88" r="3" data-item/><circle class="two-dot" cx="80" cy="88" r="3" data-item/><circle class="two-dot" cx="80" cy="81.5" r="3" data-item/><circle class="two-hi" cx="110" cy="88" r="3" data-item/><circle class="two-hi" cx="110" cy="81.5" r="3" data-item/><circle class="two-hi" cx="110" cy="75" r="3" data-item/><circle class="two-hi" cx="110" cy="68.5" r="3" data-item/><circle class="two-hi" cx="110" cy="62" r="3" data-item/><circle class="two-dot" cx="140" cy="88" r="3" data-item/><circle class="two-dot" cx="200" cy="88" r="3" data-item/><circle class="two-dot" cx="230" cy="88" r="3" data-item/><circle class="two-dot" cx="276" cy="88" r="3" data-item/></g>
  <text class="fig-text" x="8" y="132">four more 1s, no 26: two modes</text>
  <path class="fig-line" d="M12 208 H244 M252 208 H288"/>
  <path class="fig-line" d="M241 212 L247 204 M249 212 L255 204"/>
  <path class="fig-line" d="M20 208 V211"/>
  <text class="fig-note" x="20" y="222" text-anchor="middle">0</text>
  <path class="fig-line" d="M50 208 V211"/>
  <text class="fig-note" x="50" y="222" text-anchor="middle">1</text>
  <path class="fig-line" d="M80 208 V211"/>
  <text class="fig-note" x="80" y="222" text-anchor="middle">2</text>
  <path class="fig-line" d="M110 208 V211"/>
  <text class="fig-note" x="110" y="222" text-anchor="middle">3</text>
  <path class="fig-line" d="M140 208 V211"/>
  <text class="fig-note" x="140" y="222" text-anchor="middle">4</text>
  <path class="fig-line" d="M170 208 V211"/>
  <text class="fig-note" x="170" y="222" text-anchor="middle">5</text>
  <path class="fig-line" d="M200 208 V211"/>
  <text class="fig-note" x="200" y="222" text-anchor="middle">6</text>
  <path class="fig-line" d="M230 208 V211"/>
  <text class="fig-note" x="230" y="222" text-anchor="middle">7</text>
  <path class="fig-line" d="M276 208 V211"/>
  <text class="fig-note" x="276" y="222" text-anchor="middle">26</text>
  <path class="two-mode" d="M50 208 V152"/>
  <text class="fig-note" x="50" y="148" text-anchor="middle">mode 1</text>
  <path class="two-mode" d="M110 208 V152"/>
  <text class="fig-note" x="110" y="148" text-anchor="middle">mode 3</text>
  <g data-count="16"><circle class="two-dot" cx="20" cy="204" r="3" data-item/><circle class="two-hi" cx="50" cy="204" r="3" data-item/><circle class="two-hi" cx="50" cy="197.5" r="3" data-item/><circle class="two-hi" cx="50" cy="191" r="3" data-item/><circle class="two-hi" cx="50" cy="184.5" r="3" data-item/><circle class="two-hi" cx="50" cy="178" r="3" data-item/><circle class="two-dot" cx="80" cy="204" r="3" data-item/><circle class="two-dot" cx="80" cy="197.5" r="3" data-item/><circle class="two-hi" cx="110" cy="204" r="3" data-item/><circle class="two-hi" cx="110" cy="197.5" r="3" data-item/><circle class="two-hi" cx="110" cy="191" r="3" data-item/><circle class="two-hi" cx="110" cy="184.5" r="3" data-item/><circle class="two-hi" cx="110" cy="178" r="3" data-item/><circle class="two-dot" cx="140" cy="204" r="3" data-item/><circle class="two-dot" cx="200" cy="204" r="3" data-item/><circle class="two-dot" cx="230" cy="204" r="3" data-item/></g>
</svg>
```

```html figure=measured
<svg viewBox="0 0 300 226" role="img" aria-label="Ten page load times in seconds: 1.2, 1.7, 2.1, 2.3, 2.4, 2.6, 2.8, 3.1, 3.9, 4.6. On a dot plot every value appears once, so no value is the most frequent. Grouped into one-second ranges the counts are 2, 5, 2 and 1, and the tallest bar is the range from 2 to 3 seconds.">
  <style>.measured-dot { fill: var(--muted); } .measured-hi { fill: var(--accent); } .measured-mean, .measured-median, .measured-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .measured-median { stroke-dasharray: 5 3; } .measured-mode { stroke-dasharray: 1.5 2.5; } .measured-acc { fill: var(--accent); } .measured-cell { fill: var(--surface); stroke: var(--line); } .measured-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .measured-bar { fill: var(--surface); stroke: var(--muted); }</style>
  <text class="fig-text" x="8" y="16">each time once: no mode</text>
  <path class="fig-line" d="M12 56 H288"/>
  <path class="fig-line" d="M20 56 V59"/>
  <text class="fig-note" x="20" y="70" text-anchor="middle">1</text>
  <path class="fig-line" d="M85 56 V59"/>
  <text class="fig-note" x="85" y="70" text-anchor="middle">2</text>
  <path class="fig-line" d="M150 56 V59"/>
  <text class="fig-note" x="150" y="70" text-anchor="middle">3</text>
  <path class="fig-line" d="M215 56 V59"/>
  <text class="fig-note" x="215" y="70" text-anchor="middle">4</text>
  <path class="fig-line" d="M280 56 V59"/>
  <text class="fig-note" x="280" y="70" text-anchor="middle">5</text>
  <g data-count="10"><circle class="measured-dot" cx="33" cy="52" r="3" data-item/><circle class="measured-dot" cx="65.5" cy="52" r="3" data-item/><circle class="measured-dot" cx="91.5" cy="52" r="3" data-item/><circle class="measured-dot" cx="104.5" cy="52" r="3" data-item/><circle class="measured-dot" cx="111" cy="52" r="3" data-item/><circle class="measured-dot" cx="124" cy="52" r="3" data-item/><circle class="measured-dot" cx="137" cy="52" r="3" data-item/><circle class="measured-dot" cx="156.5" cy="52" r="3" data-item/><circle class="measured-dot" cx="208.5" cy="52" r="3" data-item/><circle class="measured-dot" cx="254" cy="52" r="3" data-item/></g>
  <text class="fig-text" x="8" y="96">grouped into one-second ranges</text>
  <rect class="measured-bar" x="21" y="176" width="63" height="28" data-value="2" data-dim="h"/>
  <text class="fig-note" x="52.5" y="171" text-anchor="middle">2</text>
  <rect class="measured-pick" x="86" y="134" width="63" height="70" data-value="5" data-dim="h"/>
  <text class="fig-text" x="117.5" y="129" text-anchor="middle">5</text>
  <rect class="measured-bar" x="151" y="176" width="63" height="28" data-value="2" data-dim="h"/>
  <text class="fig-note" x="182.5" y="171" text-anchor="middle">2</text>
  <rect class="measured-bar" x="216" y="190" width="63" height="14" data-value="1" data-dim="h"/>
  <text class="fig-note" x="247.5" y="185" text-anchor="middle">1</text>
  <path class="fig-line" d="M12 204 H288"/>
  <path class="fig-line" d="M20 204 V207"/>
  <text class="fig-note" x="20" y="218" text-anchor="middle">1</text>
  <path class="fig-line" d="M85 204 V207"/>
  <text class="fig-note" x="85" y="218" text-anchor="middle">2</text>
  <path class="fig-line" d="M150 204 V207"/>
  <text class="fig-note" x="150" y="218" text-anchor="middle">3</text>
  <path class="fig-line" d="M215 204 V207"/>
  <text class="fig-note" x="215" y="218" text-anchor="middle">4</text>
  <path class="fig-line" d="M280 204 V207"/>
  <text class="fig-note" x="280" y="218" text-anchor="middle">5</text>
  <text class="fig-note" x="117" y="116" text-anchor="middle">modal class: 2 to 3</text>
</svg>
```

```html figure=vehicles
<svg viewBox="0 0 300 100" role="img" aria-label="Bar chart of 30 vehicles in a car park by type: car 14, motorbike 9, bicycle 5, bus 2. The car bar is the longest, so the mode is car.">
  <style>.vehicles-dot { fill: var(--muted); } .vehicles-hi { fill: var(--accent); } .vehicles-mean, .vehicles-median, .vehicles-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .vehicles-median { stroke-dasharray: 5 3; } .vehicles-mode { stroke-dasharray: 1.5 2.5; } .vehicles-acc { fill: var(--accent); } .vehicles-cell { fill: var(--surface); stroke: var(--line); } .vehicles-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .vehicles-bar { fill: var(--surface); stroke: var(--muted); }</style>
  <text class="fig-text" x="67" y="19" text-anchor="end">car</text>
  <rect class="vehicles-pick" x="73" y="8" width="84" height="14" data-value="14" data-dim="w"/>
  <text class="fig-text" x="163" y="19">14: car is the mode</text>
  <text class="fig-note" x="67" y="41" text-anchor="end">motorbike</text>
  <rect class="vehicles-bar" x="73" y="30" width="54" height="14" data-value="9" data-dim="w"/>
  <text class="fig-note" x="133" y="41">9</text>
  <text class="fig-note" x="67" y="63" text-anchor="end">bicycle</text>
  <rect class="vehicles-bar" x="73" y="52" width="30" height="14" data-value="5" data-dim="w"/>
  <text class="fig-note" x="109" y="63">5</text>
  <text class="fig-note" x="67" y="85" text-anchor="end">bus</text>
  <rect class="vehicles-bar" x="73" y="74" width="12" height="14" data-value="2" data-dim="w"/>
  <text class="fig-note" x="91" y="85">2</text>
</svg>
```

