## Figures

```html figure=combo
<svg viewBox="0 0 300 130" role="img" aria-label="Two linear combinations of x1 equals (1, 1) and x2 equals (2, 1), drawn as arrows joined tip to tail. One times x1 plus one times x2 ends at (3, 2). Two times x1 minus one times x2 ends at (0, 1).">
  <style>.combo-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .combo-b { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; } .combo-r { fill: none; stroke: var(--accent); stroke-width: 1.5; } .combo-pt { fill: var(--accent); }</style>
  <defs><marker id="combo-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="18">1·x<tspan dy="3">1</tspan><tspan dy="-3"> + 1·x</tspan><tspan dy="3">2</tspan></text>
  <path class="fig-line" d="M23 112 H146 M38 124 V34"/>
  <path class="fig-line" d="M68 112 v3 M98 112 v3 M128 112 v3 M38 82 h-3 M38 52 h-3"/>
  <path class="combo-a" d="M38 112 L68 82" marker-end="url(#combo-arrow)"/>
  <path class="combo-b" d="M68 82 L128 52" marker-end="url(#combo-arrow)"/>
  <path class="combo-r" d="M38 112 L128 52"/>
  <circle class="combo-pt" cx="128" cy="52" r="3.5"/>
  <text class="fig-note" x="49" y="93" text-anchor="end">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="98" y="81" text-anchor="start">x<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="122" y="46" text-anchor="end">(3, 2)</text>
  <text class="fig-text" x="158" y="18">2·x<tspan dy="3">1</tspan><tspan dy="-3"> − 1·x</tspan><tspan dy="3">2</tspan></text>
  <path class="fig-line" d="M173 112 H296 M188 124 V34"/>
  <path class="fig-line" d="M218 112 v3 M248 112 v3 M278 112 v3 M188 82 h-3 M188 52 h-3"/>
  <path class="combo-a" d="M188 112 L248 52" marker-end="url(#combo-arrow)"/>
  <path class="combo-b" d="M248 52 L188 82" marker-end="url(#combo-arrow)"/>
  <path class="combo-r" d="M188 112 L188 82"/>
  <circle class="combo-pt" cx="188" cy="82" r="3.5"/>
  <text class="fig-note" x="226" y="86">2x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="200" y="60">−x<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="183" y="79" text-anchor="end">(0, 1)</text>
</svg>
```

```html figure=pair
<svg viewBox="0 0 300 182" role="img" aria-label="Two panels on the same axes from minus 3 to 3. Left: x1 equals (1, 1) and x2 equals (2, 1) point different ways, and the dots marking their whole-number combinations spread over the whole square. Right: x1 equals (1, 1) and x2 equals (2, 2) lie on one line, and every dot lies on that line.">
  <style>.pair-dot { fill: var(--accent); } .pair-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .pair-b { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; }</style>
  <defs><marker id="pair-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="18">x<tspan dy="3">2</tspan><tspan dy="-3"> = (2, 1)</tspan></text>
  <path class="fig-line" d="M15 93 H141 M78 156 V30"/>
  <circle class="pair-dot" cx="15" cy="30" r="2"/>
  <circle class="pair-dot" cx="36" cy="30" r="2"/>
  <circle class="pair-dot" cx="57" cy="30" r="2"/>
  <circle class="pair-dot" cx="78" cy="30" r="2"/>
  <circle class="pair-dot" cx="99" cy="30" r="2"/>
  <circle class="pair-dot" cx="120" cy="30" r="2"/>
  <circle class="pair-dot" cx="141" cy="30" r="2"/>
  <circle class="pair-dot" cx="15" cy="51" r="2"/>
  <circle class="pair-dot" cx="36" cy="51" r="2"/>
  <circle class="pair-dot" cx="57" cy="51" r="2"/>
  <circle class="pair-dot" cx="78" cy="51" r="2"/>
  <circle class="pair-dot" cx="99" cy="51" r="2"/>
  <circle class="pair-dot" cx="120" cy="51" r="2"/>
  <circle class="pair-dot" cx="141" cy="51" r="2"/>
  <circle class="pair-dot" cx="15" cy="72" r="2"/>
  <circle class="pair-dot" cx="36" cy="72" r="2"/>
  <circle class="pair-dot" cx="57" cy="72" r="2"/>
  <circle class="pair-dot" cx="78" cy="72" r="2"/>
  <circle class="pair-dot" cx="99" cy="72" r="2"/>
  <circle class="pair-dot" cx="120" cy="72" r="2"/>
  <circle class="pair-dot" cx="141" cy="72" r="2"/>
  <circle class="pair-dot" cx="15" cy="93" r="2"/>
  <circle class="pair-dot" cx="36" cy="93" r="2"/>
  <circle class="pair-dot" cx="57" cy="93" r="2"/>
  <circle class="pair-dot" cx="78" cy="93" r="2"/>
  <circle class="pair-dot" cx="99" cy="93" r="2"/>
  <circle class="pair-dot" cx="120" cy="93" r="2"/>
  <circle class="pair-dot" cx="141" cy="93" r="2"/>
  <circle class="pair-dot" cx="15" cy="114" r="2"/>
  <circle class="pair-dot" cx="36" cy="114" r="2"/>
  <circle class="pair-dot" cx="57" cy="114" r="2"/>
  <circle class="pair-dot" cx="78" cy="114" r="2"/>
  <circle class="pair-dot" cx="99" cy="114" r="2"/>
  <circle class="pair-dot" cx="120" cy="114" r="2"/>
  <circle class="pair-dot" cx="141" cy="114" r="2"/>
  <circle class="pair-dot" cx="15" cy="135" r="2"/>
  <circle class="pair-dot" cx="36" cy="135" r="2"/>
  <circle class="pair-dot" cx="57" cy="135" r="2"/>
  <circle class="pair-dot" cx="78" cy="135" r="2"/>
  <circle class="pair-dot" cx="99" cy="135" r="2"/>
  <circle class="pair-dot" cx="120" cy="135" r="2"/>
  <circle class="pair-dot" cx="141" cy="135" r="2"/>
  <circle class="pair-dot" cx="15" cy="156" r="2"/>
  <circle class="pair-dot" cx="36" cy="156" r="2"/>
  <circle class="pair-dot" cx="57" cy="156" r="2"/>
  <circle class="pair-dot" cx="78" cy="156" r="2"/>
  <circle class="pair-dot" cx="99" cy="156" r="2"/>
  <circle class="pair-dot" cx="120" cy="156" r="2"/>
  <circle class="pair-dot" cx="141" cy="156" r="2"/>
  <path class="pair-b" d="M78 93 L120 72" marker-end="url(#pair-arrow)"/>
  <path class="pair-a" d="M78 93 L99 72" marker-end="url(#pair-arrow)"/>
  <text class="fig-note" x="93" y="68" text-anchor="end">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="126" y="84">x<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="78" y="174" text-anchor="middle">whole plane</text>
  <text class="fig-text" x="156" y="18">x<tspan dy="3">2</tspan><tspan dy="-3"> = (2, 2)</tspan></text>
  <path class="fig-line" d="M163 93 H289 M226 156 V30"/>
  <circle class="pair-dot" cx="163" cy="156" r="2"/>
  <circle class="pair-dot" cx="184" cy="135" r="2"/>
  <circle class="pair-dot" cx="205" cy="114" r="2"/>
  <circle class="pair-dot" cx="226" cy="93" r="2"/>
  <circle class="pair-dot" cx="247" cy="72" r="2"/>
  <circle class="pair-dot" cx="268" cy="51" r="2"/>
  <circle class="pair-dot" cx="289" cy="30" r="2"/>
  <path class="pair-b" d="M226 93 L268 51" marker-end="url(#pair-arrow)"/>
  <path class="pair-a" d="M226 93 L247 72" marker-end="url(#pair-arrow)"/>
  <text class="fig-note" x="241" y="68" text-anchor="end">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="274" y="63">x<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="226" y="174" text-anchor="middle">one line</text>
</svg>
```

```html figure=twopairs
<svg viewBox="0 0 300 322" role="img" aria-label="The same steps on two pairs. For x2 equals (2, 1) the matrix with rows 1, 2 and 1, 1 becomes rows 1, 2 and 0, minus 1 after row 2 minus row 1: two pivots. Its two equations are two lines crossing only at the origin. For x2 equals (2, 2) the matrix with rows 1, 2 and 1, 2 becomes rows 1, 2 and 0, 0: one pivot, and column 2 is free. Its two equations are one line, with (minus 2, 1) marked on it.">
  <style>.twopairs-new { fill: var(--surface); } .twopairs-piv { fill: none; stroke: var(--accent); stroke-width: 1.5; } .twopairs-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .twopairs-b { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; } .twopairs-pt { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="18">x<tspan dy="3">2</tspan><tspan dy="-3"> = (2, 1)</tspan></text>
  <text class="fig-text" x="158" y="18">x<tspan dy="3">2</tspan><tspan dy="-3"> = (2, 2)</tspan></text>
  <text class="fig-note" x="8" y="40">1  x<tspan dy="3">1</tspan><tspan dy="-3">, x</tspan><tspan dy="3">2</tspan><tspan dy="-3"> as columns</tspan></text>
  <path class="fig-line" d="M43 48 H38 V84 H43 M93 48 H98 V84 H93"/>
  <text class="fig-text" x="55" y="62" text-anchor="middle">1</text>
  <text class="fig-text" x="81" y="62" text-anchor="middle">2</text>
  <text class="fig-text" x="55" y="77" text-anchor="middle">1</text>
  <text class="fig-text" x="81" y="77" text-anchor="middle">1</text>
  <path class="fig-line" d="M193 48 H188 V84 H193 M243 48 H248 V84 H243"/>
  <text class="fig-text" x="205" y="62" text-anchor="middle">1</text>
  <text class="fig-text" x="231" y="62" text-anchor="middle">2</text>
  <text class="fig-text" x="205" y="77" text-anchor="middle">1</text>
  <text class="fig-text" x="231" y="77" text-anchor="middle">2</text>
  <path class="fig-line" d="M8 96 H292"/>
  <text class="fig-note" x="8" y="114">2  R<tspan dy="3">2</tspan><tspan dy="-3"> − R</tspan><tspan dy="3">1</tspan></text>
  <rect class="twopairs-new" x="41" y="140" width="54" height="15" rx="3" pointer-events="none"/>
  <rect class="twopairs-piv" x="45" y="125.5" width="20" height="14" rx="3" pointer-events="none"/>
  <rect class="twopairs-piv" x="71" y="140.5" width="20" height="14" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M43 122 H38 V158 H43 M93 122 H98 V158 H93"/>
  <text class="fig-text" x="55" y="136" text-anchor="middle">1</text>
  <text class="fig-text" x="81" y="136" text-anchor="middle">2</text>
  <text class="fig-text" x="55" y="151" text-anchor="middle">0</text>
  <text class="fig-text" x="81" y="151" text-anchor="middle">−1</text>
  <rect class="twopairs-new" x="191" y="140" width="54" height="15" rx="3" pointer-events="none"/>
  <rect class="twopairs-piv" x="195" y="125.5" width="20" height="14" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M193 122 H188 V158 H193 M243 122 H248 V158 H243"/>
  <text class="fig-text" x="205" y="136" text-anchor="middle">1</text>
  <text class="fig-text" x="231" y="136" text-anchor="middle">2</text>
  <text class="fig-text" x="205" y="151" text-anchor="middle">0</text>
  <text class="fig-text" x="231" y="151" text-anchor="middle">0</text>
  <text class="fig-text" x="8" y="180">2 pivots</text>
  <text class="fig-text" x="158" y="180">1 pivot</text>
  <path class="fig-line" d="M8 192 H292"/>
  <text class="fig-note" x="8" y="210">3  the two equations as lines</text>
  <path class="fig-line" d="M12 258 H138 M75 297.6 V218.4"/>
  <path class="twopairs-a" d="M12 226.5 L138 289.5"/>
  <path class="twopairs-b" d="M35.4 218.4 L114.6 297.6"/>
  <circle class="twopairs-pt" cx="75" cy="258" r="3.5"/>
  <text class="fig-text" x="75" y="314" text-anchor="middle">only (0, 0)</text>
  <path class="fig-line" d="M162 258 H288 M225 297.6 V218.4"/>
  <path class="twopairs-a" d="M162 226.5 L288 289.5"/>
  <path class="twopairs-b" d="M162 226.5 L288 289.5"/>
  <circle class="twopairs-pt" cx="189" cy="240" r="3.5"/>
  <circle class="twopairs-pt" cx="225" cy="258" r="3.5"/>
  <circle class="twopairs-pt" cx="261" cy="276" r="3.5"/>
  <text class="fig-note" x="191" y="232" text-anchor="middle">(−2, 1)</text>
  <text class="fig-text" x="225" y="314" text-anchor="middle">every (−2c, c)</text>
</svg>
```

```html figure=ex3
<svg viewBox="0 0 300 146" role="img" aria-label="The matrix with rows 1, 2, 3 and 2, 4, 4. Row 2 minus 2 times row 1 gives rows 1, 2, 3 and 0, 0, minus 2. The pivots are in columns 1 and 3. Column 2 is twice column 1: (2, 4) equals 2 times (1, 2) in the original, and (2, 0) equals 2 times (1, 0) in the echelon form.">
  <style>.ex3-new { fill: var(--surface); } .ex3-piv { fill: none; stroke: var(--accent); stroke-width: 1.5; } .ex3-col { fill: none; stroke: var(--muted); stroke-dasharray: 3 2; }</style>
  <text class="fig-note" x="24" y="18">original</text>
  <text class="fig-note" x="190" y="18">echelon form</text>
  <rect class="ex3-col" x="54" y="29" width="26" height="34" rx="3" pointer-events="none"/>
  <rect class="ex3-col" x="220" y="29" width="26" height="34" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M29 28 H24 V64 H29 M105 28 H110 V64 H105"/>
  <text class="fig-text" x="41" y="42" text-anchor="middle">1</text>
  <text class="fig-text" x="67" y="42" text-anchor="middle">2</text>
  <text class="fig-text" x="93" y="42" text-anchor="middle">3</text>
  <text class="fig-text" x="41" y="57" text-anchor="middle">2</text>
  <text class="fig-text" x="67" y="57" text-anchor="middle">4</text>
  <text class="fig-text" x="93" y="57" text-anchor="middle">4</text>
  <rect class="ex3-new" x="193" y="46" width="80" height="15" rx="3" pointer-events="none"/>
  <rect class="ex3-piv" x="197" y="31.5" width="20" height="14" rx="3" pointer-events="none"/>
  <rect class="ex3-piv" x="249" y="46.5" width="20" height="14" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M195 28 H190 V64 H195 M271 28 H276 V64 H271"/>
  <text class="fig-text" x="207" y="42" text-anchor="middle">1</text>
  <text class="fig-text" x="233" y="42" text-anchor="middle">2</text>
  <text class="fig-text" x="259" y="42" text-anchor="middle">3</text>
  <text class="fig-text" x="207" y="57" text-anchor="middle">0</text>
  <text class="fig-text" x="233" y="57" text-anchor="middle">0</text>
  <text class="fig-text" x="259" y="57" text-anchor="middle">−2</text>
  <text class="fig-note" x="148" y="40" text-anchor="middle">R<tspan dy="3">2</tspan><tspan dy="-3"> − 2R</tspan><tspan dy="3">1</tspan></text>
  <defs><marker id="ex3-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M118 48 H182" marker-end="url(#ex3-arrow)"/>
  <text class="fig-note" x="190" y="84">pivots in columns 1, 3</text>
  <path class="fig-line" d="M8 96 H292"/>
  <text class="fig-text" x="8" y="114">column 2 = 2 × column 1</text>
  <text class="fig-note" x="8" y="136">(2, 4) = 2·(1, 2)</text>
  <text class="fig-note" x="158" y="136">(2, 0) = 2·(1, 0)</text>
</svg>
```

```html figure=ex4
<svg viewBox="0 0 300 340" role="img" aria-label="Two 4 by 3 matrices reduced side by side; they differ only in the third entry of column 3, 3 on the left and 2 on the right. Step 1, row 2 minus row 1 and row 3 minus 2 times row 1, gives row 3 as 0, 0, 1 on the left and all zeros on the right. Step 2, row 4 minus row 2, makes row 4 zero in both. The left has pivots in all three columns and is independent; the right has pivots in columns 1 and 2 only, and column 3 equals column 2 minus column 1.">
  <style>.ex4-new { fill: var(--surface); } .ex4-piv { fill: none; stroke: var(--accent); stroke-width: 1.5; } .ex4-diff { fill: none; stroke: var(--muted); stroke-dasharray: 3 2; }</style>
  <text class="fig-text" x="8" y="16">x<tspan dy="3">3</tspan><tspan dy="-3"> = (1, 2, 3, 1)</tspan></text>
  <text class="fig-text" x="158" y="16">x<tspan dy="3">3</tspan><tspan dy="-3"> = (1, 2, 2, 1)</tspan></text>
  <text class="fig-note" x="8" y="34">start</text>
  <rect class="ex4-diff" x="94" y="73" width="20" height="14" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M45 42 H40 V104 H45 M115 42 H120 V104 H115"/>
  <text class="fig-text" x="56" y="56" text-anchor="middle">1</text>
  <text class="fig-text" x="80" y="56" text-anchor="middle">2</text>
  <text class="fig-text" x="104" y="56" text-anchor="middle">1</text>
  <text class="fig-text" x="56" y="70" text-anchor="middle">1</text>
  <text class="fig-text" x="80" y="70" text-anchor="middle">3</text>
  <text class="fig-text" x="104" y="70" text-anchor="middle">2</text>
  <text class="fig-text" x="56" y="84" text-anchor="middle">2</text>
  <text class="fig-text" x="80" y="84" text-anchor="middle">4</text>
  <text class="fig-text" x="104" y="84" text-anchor="middle">3</text>
  <text class="fig-text" x="56" y="98" text-anchor="middle">0</text>
  <text class="fig-text" x="80" y="98" text-anchor="middle">1</text>
  <text class="fig-text" x="104" y="98" text-anchor="middle">1</text>
  <rect class="ex4-diff" x="244" y="73" width="20" height="14" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M195 42 H190 V104 H195 M265 42 H270 V104 H265"/>
  <text class="fig-text" x="206" y="56" text-anchor="middle">1</text>
  <text class="fig-text" x="230" y="56" text-anchor="middle">2</text>
  <text class="fig-text" x="254" y="56" text-anchor="middle">1</text>
  <text class="fig-text" x="206" y="70" text-anchor="middle">1</text>
  <text class="fig-text" x="230" y="70" text-anchor="middle">3</text>
  <text class="fig-text" x="254" y="70" text-anchor="middle">2</text>
  <text class="fig-text" x="206" y="84" text-anchor="middle">2</text>
  <text class="fig-text" x="230" y="84" text-anchor="middle">4</text>
  <text class="fig-text" x="254" y="84" text-anchor="middle">2</text>
  <text class="fig-text" x="206" y="98" text-anchor="middle">0</text>
  <text class="fig-text" x="230" y="98" text-anchor="middle">1</text>
  <text class="fig-text" x="254" y="98" text-anchor="middle">1</text>
  <path class="fig-line" d="M8 104 H292"/>
  <text class="fig-note" x="8" y="124">1  R<tspan dy="3">2</tspan><tspan dy="-3"> − R</tspan><tspan dy="3">1</tspan><tspan dy="-3">,  R</tspan><tspan dy="3">3</tspan><tspan dy="-3"> − 2R</tspan><tspan dy="3">1</tspan></text>
  <rect class="ex4-new" x="43" y="149" width="74" height="14" rx="3" pointer-events="none"/>
  <rect class="ex4-new" x="43" y="163" width="74" height="14" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M45 132 H40 V194 H45 M115 132 H120 V194 H115"/>
  <text class="fig-text" x="56" y="146" text-anchor="middle">1</text>
  <text class="fig-text" x="80" y="146" text-anchor="middle">2</text>
  <text class="fig-text" x="104" y="146" text-anchor="middle">1</text>
  <text class="fig-text" x="56" y="160" text-anchor="middle">0</text>
  <text class="fig-text" x="80" y="160" text-anchor="middle">1</text>
  <text class="fig-text" x="104" y="160" text-anchor="middle">1</text>
  <text class="fig-text" x="56" y="174" text-anchor="middle">0</text>
  <text class="fig-text" x="80" y="174" text-anchor="middle">0</text>
  <text class="fig-text" x="104" y="174" text-anchor="middle">1</text>
  <text class="fig-text" x="56" y="188" text-anchor="middle">0</text>
  <text class="fig-text" x="80" y="188" text-anchor="middle">1</text>
  <text class="fig-text" x="104" y="188" text-anchor="middle">1</text>
  <rect class="ex4-new" x="193" y="149" width="74" height="14" rx="3" pointer-events="none"/>
  <rect class="ex4-new" x="193" y="163" width="74" height="14" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M195 132 H190 V194 H195 M265 132 H270 V194 H265"/>
  <text class="fig-text" x="206" y="146" text-anchor="middle">1</text>
  <text class="fig-text" x="230" y="146" text-anchor="middle">2</text>
  <text class="fig-text" x="254" y="146" text-anchor="middle">1</text>
  <text class="fig-text" x="206" y="160" text-anchor="middle">0</text>
  <text class="fig-text" x="230" y="160" text-anchor="middle">1</text>
  <text class="fig-text" x="254" y="160" text-anchor="middle">1</text>
  <text class="fig-text" x="206" y="174" text-anchor="middle">0</text>
  <text class="fig-text" x="230" y="174" text-anchor="middle">0</text>
  <text class="fig-text" x="254" y="174" text-anchor="middle">0</text>
  <text class="fig-text" x="206" y="188" text-anchor="middle">0</text>
  <text class="fig-text" x="230" y="188" text-anchor="middle">1</text>
  <text class="fig-text" x="254" y="188" text-anchor="middle">1</text>
  <path class="fig-line" d="M8 194 H292"/>
  <text class="fig-note" x="8" y="214">2  R<tspan dy="3">4</tspan><tspan dy="-3"> − R</tspan><tspan dy="3">2</tspan></text>
  <rect class="ex4-new" x="43" y="267" width="74" height="14" rx="3" pointer-events="none"/>
  <rect class="ex4-piv" x="46" y="225" width="20" height="14" rx="3" pointer-events="none"/>
  <rect class="ex4-piv" x="70" y="239" width="20" height="14" rx="3" pointer-events="none"/>
  <rect class="ex4-piv" x="94" y="253" width="20" height="14" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M45 222 H40 V284 H45 M115 222 H120 V284 H115"/>
  <text class="fig-text" x="56" y="236" text-anchor="middle">1</text>
  <text class="fig-text" x="80" y="236" text-anchor="middle">2</text>
  <text class="fig-text" x="104" y="236" text-anchor="middle">1</text>
  <text class="fig-text" x="56" y="250" text-anchor="middle">0</text>
  <text class="fig-text" x="80" y="250" text-anchor="middle">1</text>
  <text class="fig-text" x="104" y="250" text-anchor="middle">1</text>
  <text class="fig-text" x="56" y="264" text-anchor="middle">0</text>
  <text class="fig-text" x="80" y="264" text-anchor="middle">0</text>
  <text class="fig-text" x="104" y="264" text-anchor="middle">1</text>
  <text class="fig-text" x="56" y="278" text-anchor="middle">0</text>
  <text class="fig-text" x="80" y="278" text-anchor="middle">0</text>
  <text class="fig-text" x="104" y="278" text-anchor="middle">0</text>
  <rect class="ex4-new" x="193" y="267" width="74" height="14" rx="3" pointer-events="none"/>
  <rect class="ex4-piv" x="196" y="225" width="20" height="14" rx="3" pointer-events="none"/>
  <rect class="ex4-piv" x="220" y="239" width="20" height="14" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M195 222 H190 V284 H195 M265 222 H270 V284 H265"/>
  <text class="fig-text" x="206" y="236" text-anchor="middle">1</text>
  <text class="fig-text" x="230" y="236" text-anchor="middle">2</text>
  <text class="fig-text" x="254" y="236" text-anchor="middle">1</text>
  <text class="fig-text" x="206" y="250" text-anchor="middle">0</text>
  <text class="fig-text" x="230" y="250" text-anchor="middle">1</text>
  <text class="fig-text" x="254" y="250" text-anchor="middle">1</text>
  <text class="fig-text" x="206" y="264" text-anchor="middle">0</text>
  <text class="fig-text" x="230" y="264" text-anchor="middle">0</text>
  <text class="fig-text" x="254" y="264" text-anchor="middle">0</text>
  <text class="fig-text" x="206" y="278" text-anchor="middle">0</text>
  <text class="fig-text" x="230" y="278" text-anchor="middle">0</text>
  <text class="fig-text" x="254" y="278" text-anchor="middle">0</text>
  <path class="fig-line" d="M8 296 H292"/>
  <text class="fig-text" x="8" y="314">3 pivots: independent</text>
  <text class="fig-text" x="158" y="314">2 pivots: dependent</text>
  <text class="fig-note" x="158" y="332">c<tspan dy="3">3</tspan><tspan dy="-3"> = c</tspan><tspan dy="3">2</tspan><tspan dy="-3"> − c</tspan><tspan dy="3">1</tspan></text>
</svg>
```

```html figure=built
<svg viewBox="0 0 300 326" role="img" aria-label="The matrix A with columns (1, minus 2, 1, minus 1), (minus 4, minus 2, 0, 4), (2, 3, minus 1, minus 3) and (17, minus 10, 11, 1). Step 1 clears column 1 below the first pivot. Step 2, row 3 becomes 5 times row 3 plus 2 times row 2, which is 0, 0, minus 1, 18. Step 3, row 4 minus row 3, gives a zero row. Pivots are in columns 1, 2 and 3, none in column 4.">
  <style>.built-new { fill: var(--surface); } .built-piv { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="25" y="16" text-anchor="middle">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="51" y="16" text-anchor="middle">x<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="77" y="16" text-anchor="middle">x<tspan dy="3">3</tspan></text>
  <text class="fig-note" x="103" y="16" text-anchor="middle">x<tspan dy="3">4</tspan></text>
  <path class="fig-line" d="M13 24 H8 V86 H13 M115 24 H120 V86 H115"/>
  <text class="fig-text" x="25" y="38" text-anchor="middle">1</text>
  <text class="fig-text" x="51" y="38" text-anchor="middle">−4</text>
  <text class="fig-text" x="77" y="38" text-anchor="middle">2</text>
  <text class="fig-text" x="103" y="38" text-anchor="middle">17</text>
  <text class="fig-text" x="25" y="52" text-anchor="middle">−2</text>
  <text class="fig-text" x="51" y="52" text-anchor="middle">−2</text>
  <text class="fig-text" x="77" y="52" text-anchor="middle">3</text>
  <text class="fig-text" x="103" y="52" text-anchor="middle">−10</text>
  <text class="fig-text" x="25" y="66" text-anchor="middle">1</text>
  <text class="fig-text" x="51" y="66" text-anchor="middle">0</text>
  <text class="fig-text" x="77" y="66" text-anchor="middle">−1</text>
  <text class="fig-text" x="103" y="66" text-anchor="middle">11</text>
  <text class="fig-text" x="25" y="80" text-anchor="middle">−1</text>
  <text class="fig-text" x="51" y="80" text-anchor="middle">4</text>
  <text class="fig-text" x="77" y="80" text-anchor="middle">−3</text>
  <text class="fig-text" x="103" y="80" text-anchor="middle">1</text>
  <text class="fig-text" x="136" y="42">A</text>
  <text class="fig-note" x="136" y="59">one column per x</text>
  <path class="fig-line" d="M8 94 H292"/>
  <rect class="built-new" x="11" y="119" width="106" height="14" rx="3" pointer-events="none"/>
  <rect class="built-new" x="11" y="133" width="106" height="14" rx="3" pointer-events="none"/>
  <rect class="built-new" x="11" y="147" width="106" height="14" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M13 102 H8 V164 H13 M115 102 H120 V164 H115"/>
  <text class="fig-text" x="25" y="116" text-anchor="middle">1</text>
  <text class="fig-text" x="51" y="116" text-anchor="middle">−4</text>
  <text class="fig-text" x="77" y="116" text-anchor="middle">2</text>
  <text class="fig-text" x="103" y="116" text-anchor="middle">17</text>
  <text class="fig-text" x="25" y="130" text-anchor="middle">0</text>
  <text class="fig-text" x="51" y="130" text-anchor="middle">−10</text>
  <text class="fig-text" x="77" y="130" text-anchor="middle">7</text>
  <text class="fig-text" x="103" y="130" text-anchor="middle">24</text>
  <text class="fig-text" x="25" y="144" text-anchor="middle">0</text>
  <text class="fig-text" x="51" y="144" text-anchor="middle">4</text>
  <text class="fig-text" x="77" y="144" text-anchor="middle">−3</text>
  <text class="fig-text" x="103" y="144" text-anchor="middle">−6</text>
  <text class="fig-text" x="25" y="158" text-anchor="middle">0</text>
  <text class="fig-text" x="51" y="158" text-anchor="middle">0</text>
  <text class="fig-text" x="77" y="158" text-anchor="middle">−1</text>
  <text class="fig-text" x="103" y="158" text-anchor="middle">18</text>
  <text class="fig-text" x="136" y="120">1  clear column 1</text>
  <text class="fig-note" x="136" y="137">R<tspan dy="3">2</tspan><tspan dy="-3"> + 2R</tspan><tspan dy="3">1</tspan><tspan dy="-3">,  R</tspan><tspan dy="3">3</tspan><tspan dy="-3"> − R</tspan><tspan dy="3">1</tspan></text>
  <text class="fig-note" x="136" y="153">R<tspan dy="3">4</tspan><tspan dy="-3"> + R</tspan><tspan dy="3">1</tspan></text>
  <path class="fig-line" d="M8 172 H292"/>
  <rect class="built-new" x="11" y="211" width="106" height="14" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M13 180 H8 V242 H13 M115 180 H120 V242 H115"/>
  <text class="fig-text" x="25" y="194" text-anchor="middle">1</text>
  <text class="fig-text" x="51" y="194" text-anchor="middle">−4</text>
  <text class="fig-text" x="77" y="194" text-anchor="middle">2</text>
  <text class="fig-text" x="103" y="194" text-anchor="middle">17</text>
  <text class="fig-text" x="25" y="208" text-anchor="middle">0</text>
  <text class="fig-text" x="51" y="208" text-anchor="middle">−10</text>
  <text class="fig-text" x="77" y="208" text-anchor="middle">7</text>
  <text class="fig-text" x="103" y="208" text-anchor="middle">24</text>
  <text class="fig-text" x="25" y="222" text-anchor="middle">0</text>
  <text class="fig-text" x="51" y="222" text-anchor="middle">0</text>
  <text class="fig-text" x="77" y="222" text-anchor="middle">−1</text>
  <text class="fig-text" x="103" y="222" text-anchor="middle">18</text>
  <text class="fig-text" x="25" y="236" text-anchor="middle">0</text>
  <text class="fig-text" x="51" y="236" text-anchor="middle">0</text>
  <text class="fig-text" x="77" y="236" text-anchor="middle">−1</text>
  <text class="fig-text" x="103" y="236" text-anchor="middle">18</text>
  <text class="fig-text" x="136" y="198">2  new R<tspan dy="3">3</tspan><tspan dy="-3">:</tspan></text>
  <text class="fig-note" x="136" y="215">5R<tspan dy="3">3</tspan><tspan dy="-3"> + 2R</tspan><tspan dy="3">2</tspan></text>
  <path class="fig-line" d="M8 250 H292"/>
  <rect class="built-new" x="11" y="303" width="106" height="14" rx="3" pointer-events="none"/>
  <rect class="built-piv" x="15" y="261" width="20" height="14" rx="3" pointer-events="none"/>
  <rect class="built-piv" x="41" y="275" width="20" height="14" rx="3" pointer-events="none"/>
  <rect class="built-piv" x="67" y="289" width="20" height="14" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M13 258 H8 V320 H13 M115 258 H120 V320 H115"/>
  <text class="fig-text" x="25" y="272" text-anchor="middle">1</text>
  <text class="fig-text" x="51" y="272" text-anchor="middle">−4</text>
  <text class="fig-text" x="77" y="272" text-anchor="middle">2</text>
  <text class="fig-text" x="103" y="272" text-anchor="middle">17</text>
  <text class="fig-text" x="25" y="286" text-anchor="middle">0</text>
  <text class="fig-text" x="51" y="286" text-anchor="middle">−10</text>
  <text class="fig-text" x="77" y="286" text-anchor="middle">7</text>
  <text class="fig-text" x="103" y="286" text-anchor="middle">24</text>
  <text class="fig-text" x="25" y="300" text-anchor="middle">0</text>
  <text class="fig-text" x="51" y="300" text-anchor="middle">0</text>
  <text class="fig-text" x="77" y="300" text-anchor="middle">−1</text>
  <text class="fig-text" x="103" y="300" text-anchor="middle">18</text>
  <text class="fig-text" x="25" y="314" text-anchor="middle">0</text>
  <text class="fig-text" x="51" y="314" text-anchor="middle">0</text>
  <text class="fig-text" x="77" y="314" text-anchor="middle">0</text>
  <text class="fig-text" x="103" y="314" text-anchor="middle">0</text>
  <text class="fig-text" x="136" y="276">3  R<tspan dy="3">4</tspan><tspan dy="-3"> − R</tspan><tspan dy="3">3</tspan></text>
  <text class="fig-note" x="136" y="293">no pivot in column 4</text>
</svg>
```

```html figure=wide
<svg viewBox="0 0 300 154" role="img" aria-label="A matrix in echelon form with 3 rows and 5 columns. Its pivots are in columns 1, 2 and 4, one in each row. Columns 3 and 5 have no pivot. With 3 rows there are at most 3 pivots, so at least 2 of the 5 columns have none.">
  <style>.wide-piv { fill: var(--surface); stroke: var(--accent); } .wide-cell { fill: none; stroke: var(--line); }</style>
  <text class="fig-note" x="170" y="18" text-anchor="middle">5 columns</text>
  <text class="fig-note" x="8" y="68">3 rows</text>
  <rect class="wide-piv" x="62" y="30" width="40" height="20" rx="3" pointer-events="none"/>
  <text class="fig-text" x="82" y="44" text-anchor="middle">2</text>
  <rect class="wide-cell" x="106" y="30" width="40" height="20" rx="3" pointer-events="none"/>
  <text class="fig-note" x="126" y="44" text-anchor="middle">1</text>
  <rect class="wide-cell" x="150" y="30" width="40" height="20" rx="3" pointer-events="none"/>
  <text class="fig-note" x="170" y="44" text-anchor="middle">4</text>
  <rect class="wide-cell" x="194" y="30" width="40" height="20" rx="3" pointer-events="none"/>
  <text class="fig-note" x="214" y="44" text-anchor="middle">0</text>
  <rect class="wide-cell" x="238" y="30" width="40" height="20" rx="3" pointer-events="none"/>
  <text class="fig-note" x="258" y="44" text-anchor="middle">3</text>
  <rect class="wide-cell" x="62" y="54" width="40" height="20" rx="3" pointer-events="none"/>
  <text class="fig-note" x="82" y="68" text-anchor="middle">0</text>
  <rect class="wide-piv" x="106" y="54" width="40" height="20" rx="3" pointer-events="none"/>
  <text class="fig-text" x="126" y="68" text-anchor="middle">3</text>
  <rect class="wide-cell" x="150" y="54" width="40" height="20" rx="3" pointer-events="none"/>
  <text class="fig-note" x="170" y="68" text-anchor="middle">1</text>
  <rect class="wide-cell" x="194" y="54" width="40" height="20" rx="3" pointer-events="none"/>
  <text class="fig-note" x="214" y="68" text-anchor="middle">5</text>
  <rect class="wide-cell" x="238" y="54" width="40" height="20" rx="3" pointer-events="none"/>
  <text class="fig-note" x="258" y="68" text-anchor="middle">2</text>
  <rect class="wide-cell" x="62" y="78" width="40" height="20" rx="3" pointer-events="none"/>
  <text class="fig-note" x="82" y="92" text-anchor="middle">0</text>
  <rect class="wide-cell" x="106" y="78" width="40" height="20" rx="3" pointer-events="none"/>
  <text class="fig-note" x="126" y="92" text-anchor="middle">0</text>
  <rect class="wide-cell" x="150" y="78" width="40" height="20" rx="3" pointer-events="none"/>
  <text class="fig-note" x="170" y="92" text-anchor="middle">0</text>
  <rect class="wide-piv" x="194" y="78" width="40" height="20" rx="3" pointer-events="none"/>
  <text class="fig-text" x="214" y="92" text-anchor="middle">1</text>
  <rect class="wide-cell" x="238" y="78" width="40" height="20" rx="3" pointer-events="none"/>
  <text class="fig-note" x="258" y="92" text-anchor="middle">6</text>
  <text class="fig-text" x="82" y="116" text-anchor="middle">pivot</text>
  <text class="fig-text" x="126" y="116" text-anchor="middle">pivot</text>
  <text class="fig-note" x="170" y="116" text-anchor="middle">free</text>
  <text class="fig-text" x="214" y="116" text-anchor="middle">pivot</text>
  <text class="fig-note" x="258" y="116" text-anchor="middle">free</text>
  <text class="fig-text" x="8" y="144">at most 3 pivots</text>
</svg>
```
