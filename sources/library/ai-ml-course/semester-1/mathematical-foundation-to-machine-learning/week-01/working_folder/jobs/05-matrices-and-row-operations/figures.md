## Figures

```html figure=cols
<svg viewBox="0 0 300 236" role="img" aria-label="Two steps. Step 1: the equations x minus 2y equals 4 and x plus 2y equals 2 are read by column, giving the column 1, 1 times x, plus the column minus 2, 2 times y, equals the column 4, 2. The column of numbers that multiply x is highlighted. Step 2: the two columns side by side form the matrix A with rows 1, minus 2 and 1, 2, times the column X of x and y, equals the column b of 4 and 2.">
  <style>.cols-hi { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="cols-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="16">1  by column</text>
  <rect class="cols-hi" x="72" y="27" width="22" height="36" rx="4" pointer-events="none"/>
  <text class="fig-text" x="83" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="104" y="40" text-anchor="middle">x</text>
  <text class="fig-note" x="124" y="40" text-anchor="middle">−</text>
  <text class="fig-note" x="152" y="40" text-anchor="middle">2</text>
  <text class="fig-note" x="174" y="40" text-anchor="middle">y</text>
  <text class="fig-note" x="192" y="40" text-anchor="middle">=</text>
  <text class="fig-note" x="216" y="40" text-anchor="middle">4</text>
  <text class="fig-text" x="83" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="104" y="56" text-anchor="middle">x</text>
  <text class="fig-note" x="124" y="56" text-anchor="middle">+</text>
  <text class="fig-note" x="152" y="56" text-anchor="middle">2</text>
  <text class="fig-note" x="174" y="56" text-anchor="middle">y</text>
  <text class="fig-note" x="192" y="56" text-anchor="middle">=</text>
  <text class="fig-note" x="216" y="56" text-anchor="middle">2</text>
  <text class="fig-note" x="8" y="40">eq 1</text>
  <text class="fig-note" x="8" y="56">eq 2</text>
  <path class="fig-line" d="M83 66 V80" marker-end="url(#cols-arrow)"/>
  <path class="fig-line" d="M152 66 V80" marker-end="url(#cols-arrow)"/>
  <path class="fig-line" d="M216 66 V80" marker-end="url(#cols-arrow)"/>
  <rect class="cols-hi" x="72" y="89" width="22" height="36" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M77 87 H72 V125 H77 M89 87 H94 V125 H89"/>
  <text class="fig-text" x="83" y="102" text-anchor="middle">1</text>
  <text class="fig-text" x="83" y="118" text-anchor="middle">1</text>
  <text class="fig-text" x="104" y="110" text-anchor="middle">x</text>
  <text class="fig-note" x="124" y="110" text-anchor="middle">+</text>
  <path class="fig-line" d="M143 87 H138 V125 H143 M161 87 H166 V125 H161"/>
  <text class="fig-note" x="152" y="102" text-anchor="middle">−2</text>
  <text class="fig-note" x="152" y="118" text-anchor="middle">2</text>
  <text class="fig-note" x="174" y="110" text-anchor="middle">y</text>
  <text class="fig-note" x="192" y="110" text-anchor="middle">=</text>
  <path class="fig-line" d="M210 87 H205 V125 H210 M222 87 H227 V125 H222"/>
  <text class="fig-note" x="216" y="102" text-anchor="middle">4</text>
  <text class="fig-note" x="216" y="118" text-anchor="middle">2</text>
  <text class="fig-note" x="8" y="110">by column</text>
  <path class="fig-line" d="M8 140 H292"/>
  <text class="fig-text" x="8" y="160">2  side by side</text>
  <rect class="cols-hi" x="72" y="171" width="22" height="36" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M76 169 H71 V207 H76 M119 169 H124 V207 H119"/>
  <text class="fig-text" x="83" y="184" text-anchor="middle">1</text>
  <text class="fig-text" x="112" y="184" text-anchor="middle">−2</text>
  <text class="fig-text" x="83" y="200" text-anchor="middle">1</text>
  <text class="fig-text" x="112" y="200" text-anchor="middle">2</text>
  <path class="fig-line" d="M146 169 H141 V207 H146 M158 169 H163 V207 H158"/>
  <text class="fig-text" x="152" y="184" text-anchor="middle">x</text>
  <text class="fig-text" x="152" y="200" text-anchor="middle">y</text>
  <text class="fig-note" x="176" y="192" text-anchor="middle">=</text>
  <path class="fig-line" d="M198 169 H193 V207 H198 M210 169 H215 V207 H210"/>
  <text class="fig-text" x="204" y="184" text-anchor="middle">4</text>
  <text class="fig-text" x="204" y="200" text-anchor="middle">2</text>
  <text class="fig-text" x="98" y="226" text-anchor="middle">A</text>
  <text class="fig-text" x="152" y="226" text-anchor="middle">X</text>
  <text class="fig-text" x="204" y="226" text-anchor="middle">b</text>
</svg>
```

```html figure=rowcol
<svg viewBox="0 0 300 158" role="img" aria-label="Two panels. Panel 1: row 1 of the matrix, 1 and minus 2, times the column x, y gives 1 times x plus minus 2 times y, which is x minus 2y, and it must equal the first entry of b, 4. Panel 2: row 2, 1 and 2, gives x plus 2y, which must equal 2. The row used and the matching entry of b are highlighted.">
  <style>.rowcol-hi { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-text" x="8" y="16">1  row 1 times X</text>
  <rect class="rowcol-hi" x="12" y="31" width="62" height="18" rx="4" pointer-events="none"/>
  <rect class="rowcol-hi" x="138" y="31" width="22" height="18" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M21 29 H16 V69 H21 M65 29 H70 V69 H65"/>
  <text class="fig-text" x="28" y="44" text-anchor="middle">1</text>
  <text class="fig-text" x="58" y="44" text-anchor="middle">−2</text>
  <text class="fig-note" x="28" y="62" text-anchor="middle">1</text>
  <text class="fig-note" x="58" y="62" text-anchor="middle">2</text>
  <path class="fig-line" d="M94 29 H89 V69 H94 M106 29 H111 V69 H106"/>
  <text class="fig-text" x="100" y="44" text-anchor="middle">x</text>
  <text class="fig-text" x="100" y="62" text-anchor="middle">y</text>
  <text class="fig-note" x="124" y="53" text-anchor="middle">=</text>
  <path class="fig-line" d="M143 29 H138 V69 H143 M155 29 H160 V69 H155"/>
  <text class="fig-text" x="149" y="44" text-anchor="middle">4</text>
  <text class="fig-note" x="149" y="62" text-anchor="middle">2</text>
  <text class="fig-note" x="176" y="44">1·x + (−2)·y</text>
  <text class="fig-text" x="176" y="62">= x − 2y = 4</text>
  <path class="fig-line" d="M8 82 H292"/>
  <text class="fig-text" x="8" y="104">2  row 2 times X</text>
  <rect class="rowcol-hi" x="12" y="137" width="62" height="18" rx="4" pointer-events="none"/>
  <rect class="rowcol-hi" x="138" y="137" width="22" height="18" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M21 117 H16 V157 H21 M65 117 H70 V157 H65"/>
  <text class="fig-note" x="28" y="132" text-anchor="middle">1</text>
  <text class="fig-note" x="58" y="132" text-anchor="middle">−2</text>
  <text class="fig-text" x="28" y="150" text-anchor="middle">1</text>
  <text class="fig-text" x="58" y="150" text-anchor="middle">2</text>
  <path class="fig-line" d="M94 117 H89 V157 H94 M106 117 H111 V157 H106"/>
  <text class="fig-text" x="100" y="132" text-anchor="middle">x</text>
  <text class="fig-text" x="100" y="150" text-anchor="middle">y</text>
  <text class="fig-note" x="124" y="141" text-anchor="middle">=</text>
  <path class="fig-line" d="M143 117 H138 V157 H143 M155 117 H160 V157 H155"/>
  <text class="fig-note" x="149" y="132" text-anchor="middle">4</text>
  <text class="fig-text" x="149" y="150" text-anchor="middle">2</text>
  <text class="fig-note" x="176" y="132">1·x + 2·y</text>
  <text class="fig-text" x="176" y="150">= x + 2y = 2</text>
</svg>
```

```html figure=kitsmatrix
<svg viewBox="0 0 300 176" role="img" aria-label="The furniture table as an augmented matrix. Rows wood, labour, machine time and shipping; columns chair, table and cabinet, then stock. The coefficient part, rows 1 2 1, 2 1 1, 1 1 2 and 3 1 2, is highlighted and labelled A, 4 by 3. The stock column 9, 8, 7, 11 is labelled b. Four rows are four equations, m equals 4; three columns are three unknowns, n equals 3.">
  <style>.kitsmatrix-hi { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="116" y="18" text-anchor="middle">chair</text>
  <text class="fig-note" x="164" y="18" text-anchor="middle">table</text>
  <text class="fig-note" x="212" y="18" text-anchor="middle">cabinet</text>
  <text class="fig-note" x="260" y="18" text-anchor="middle">stock</text>
  <rect class="kitsmatrix-hi" x="100" y="33" width="128" height="76" rx="4" pointer-events="none"/>
  <text class="fig-note" x="8" y="48">wood</text>
  <text class="fig-note" x="8" y="66">labour</text>
  <text class="fig-note" x="8" y="84">machine</text>
  <text class="fig-note" x="8" y="102">shipping</text>
  <path class="fig-line" d="M101 33 H96 V109 H101 M271 33 H276 V109 H271"/>
  <path class="fig-line" d="M236 35 V107"/>
  <text class="fig-text" x="116" y="48" text-anchor="middle">1</text>
  <text class="fig-text" x="164" y="48" text-anchor="middle">2</text>
  <text class="fig-text" x="212" y="48" text-anchor="middle">1</text>
  <text class="fig-text" x="260" y="48" text-anchor="middle">9</text>
  <text class="fig-text" x="116" y="66" text-anchor="middle">2</text>
  <text class="fig-text" x="164" y="66" text-anchor="middle">1</text>
  <text class="fig-text" x="212" y="66" text-anchor="middle">1</text>
  <text class="fig-text" x="260" y="66" text-anchor="middle">8</text>
  <text class="fig-text" x="116" y="84" text-anchor="middle">1</text>
  <text class="fig-text" x="164" y="84" text-anchor="middle">1</text>
  <text class="fig-text" x="212" y="84" text-anchor="middle">2</text>
  <text class="fig-text" x="260" y="84" text-anchor="middle">7</text>
  <text class="fig-text" x="116" y="102" text-anchor="middle">3</text>
  <text class="fig-text" x="164" y="102" text-anchor="middle">1</text>
  <text class="fig-text" x="212" y="102" text-anchor="middle">2</text>
  <text class="fig-text" x="260" y="102" text-anchor="middle">11</text>
  <text class="fig-text" x="164" y="128" text-anchor="middle">A, 4 × 3</text>
  <text class="fig-text" x="260" y="128" text-anchor="middle">b</text>
  <text class="fig-note" x="8" y="152">4 rows: equations, m = 4</text>
  <text class="fig-note" x="8" y="168">3 columns: unknowns, n = 3</text>
</svg>
```

```html figure=steps2
<svg viewBox="0 0 300 334" role="img" aria-label="The pair x minus 2y equals 4, x plus 2y equals 2 in three panels, each showing the lines, labelled R1 and R2 by their rows, the equations and the augmented matrix. Start: two lines crossing at (3, minus one half); rows 1, minus 2, 4 and 1, 2, 2. Step 1, R2 becomes R2 minus R1: row 2 becomes 0, 4, minus 2, the equation 4y equals minus 2, a horizontal line through the same crossing point. Step 2, R2 becomes one half R2: row 2 becomes 0, 2, minus 1, the equation 2y equals minus 1, and the line does not move.">
  <style>.steps2-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .steps2-b { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .steps2-pt { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .steps2-hi { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="52" y="14" text-anchor="middle">picture</text>
  <text class="fig-note" x="148" y="14" text-anchor="middle">equations</text>
  <text class="fig-note" x="246" y="14" text-anchor="middle">rows</text>
  <path class="fig-line" d="M12 66 H92 M25.3 26 V106"/>
  <path class="steps2-a" d="M12 99.3 L92 59.3"/>
  <path class="steps2-b" d="M12 46 L92 86"/>
  <circle class="steps2-pt" cx="65.3" cy="72.7" r="3.5"/>
  <text class="fig-note" x="72" y="54">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="72" y="97">R<tspan dy="3">2</tspan></text>
  <text class="fig-note"><tspan x="124" y="62" text-anchor="end">x</tspan><tspan x="134" y="62" text-anchor="middle">−</tspan><tspan x="160" y="62" text-anchor="end">2y</tspan><tspan x="170" y="62" text-anchor="middle">=</tspan><tspan x="178" y="62">4</tspan><tspan x="124" y="82" text-anchor="end">x</tspan><tspan x="134" y="82" text-anchor="middle">+</tspan><tspan x="160" y="82" text-anchor="end">2y</tspan><tspan x="170" y="82" text-anchor="middle">=</tspan><tspan x="178" y="82">2</tspan></text>
  <path class="fig-line" d="M213 47 H208 V89 H213 M281 47 H286 V89 H281"/>
  <path class="fig-line" d="M258 49 V87"/>
  <text class="fig-note" x="220" y="62" text-anchor="middle">1</text>
  <text class="fig-note" x="244" y="62" text-anchor="middle">−2</text>
  <text class="fig-note" x="274" y="62" text-anchor="middle">4</text>
  <text class="fig-note" x="220" y="82" text-anchor="middle">1</text>
  <text class="fig-note" x="244" y="82" text-anchor="middle">2</text>
  <text class="fig-note" x="274" y="82" text-anchor="middle">2</text>
  <path class="fig-line" d="M12 178 H92 M25.3 138 V218"/>
  <path class="steps2-a" d="M12 211.3 L92 171.3"/>
  <path class="steps2-b" d="M12 184.7 L92 184.7"/>
  <circle class="steps2-pt" cx="65.3" cy="184.7" r="3.5"/>
  <text class="fig-note" x="72" y="166">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="72" y="199">R<tspan dy="3">2</tspan></text>
  <rect class="steps2-hi" x="102" y="181" width="92" height="20" rx="4" pointer-events="none"/>
  <rect class="steps2-hi" x="204" y="181" width="88" height="20" rx="4" pointer-events="none"/>
  <text class="fig-note"><tspan x="124" y="174" text-anchor="end">x</tspan><tspan x="134" y="174" text-anchor="middle">−</tspan><tspan x="160" y="174" text-anchor="end">2y</tspan><tspan x="170" y="174" text-anchor="middle">=</tspan><tspan x="178" y="174">4</tspan><tspan class="fig-text" x="160" y="194" text-anchor="end">4y</tspan><tspan class="fig-text" x="170" y="194" text-anchor="middle">=</tspan><tspan class="fig-text" x="178" y="194">−2</tspan></text>
  <path class="fig-line" d="M213 159 H208 V201 H213 M281 159 H286 V201 H281"/>
  <path class="fig-line" d="M258 161 V199"/>
  <text class="fig-note" x="220" y="174" text-anchor="middle">1</text>
  <text class="fig-note" x="244" y="174" text-anchor="middle">−2</text>
  <text class="fig-note" x="274" y="174" text-anchor="middle">4</text>
  <text class="fig-text" x="220" y="194" text-anchor="middle">0</text>
  <text class="fig-text" x="244" y="194" text-anchor="middle">4</text>
  <text class="fig-text" x="274" y="194" text-anchor="middle">−2</text>
  <path class="fig-line" d="M12 290 H92 M25.3 250 V330"/>
  <path class="steps2-a" d="M12 323.3 L92 283.3"/>
  <path class="steps2-b" d="M12 296.7 L92 296.7"/>
  <circle class="steps2-pt" cx="65.3" cy="296.7" r="3.5"/>
  <text class="fig-note" x="72" y="278">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="72" y="311">R<tspan dy="3">2</tspan></text>
  <rect class="steps2-hi" x="102" y="293" width="92" height="20" rx="4" pointer-events="none"/>
  <rect class="steps2-hi" x="204" y="293" width="88" height="20" rx="4" pointer-events="none"/>
  <text class="fig-note"><tspan x="124" y="286" text-anchor="end">x</tspan><tspan x="134" y="286" text-anchor="middle">−</tspan><tspan x="160" y="286" text-anchor="end">2y</tspan><tspan x="170" y="286" text-anchor="middle">=</tspan><tspan x="178" y="286">4</tspan><tspan class="fig-text" x="160" y="306" text-anchor="end">2y</tspan><tspan class="fig-text" x="170" y="306" text-anchor="middle">=</tspan><tspan class="fig-text" x="178" y="306">−1</tspan></text>
  <path class="fig-line" d="M213 271 H208 V313 H213 M281 271 H286 V313 H281"/>
  <path class="fig-line" d="M258 273 V311"/>
  <text class="fig-note" x="220" y="286" text-anchor="middle">1</text>
  <text class="fig-note" x="244" y="286" text-anchor="middle">−2</text>
  <text class="fig-note" x="274" y="286" text-anchor="middle">4</text>
  <text class="fig-text" x="220" y="306" text-anchor="middle">0</text>
  <text class="fig-text" x="244" y="306" text-anchor="middle">2</text>
  <text class="fig-text" x="274" y="306" text-anchor="middle">−1</text>
  <path class="fig-line" d="M8 110 H292"/>
  <text class="fig-text" x="150" y="127" text-anchor="middle">1  R<tspan dy="3">2</tspan><tspan dy="-3"> minus R</tspan><tspan dy="3">1</tspan></text>
  <path class="fig-line" d="M8 222 H292"/>
  <text class="fig-text" x="150" y="239" text-anchor="middle">2  R<tspan dy="3">2</tspan><tspan dy="-3"> times 1/2</tspan></text>
</svg>
```

```html figure=ops
<svg viewBox="0 0 300 302" role="img" aria-label="Three row operations on the augmented matrix with rows 1 1 1 3, 1 minus 1 2 2, and 0 1 1 2. One: swapping R1 and R3 exchanges the first and last rows; undo by swapping them back. Two: R2 becomes 2 R2 turns row 2 into 2 minus 2 4 4; undo by halving it. Three: R2 becomes R2 minus R1 turns row 2 into 0 minus 2 1 minus 1; undo by adding R1 back. The changed rows are highlighted.">
  <style>.ops-hi { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="ops-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="16">1  swap R<tspan dy="3">1</tspan><tspan dy="-3">, R</tspan><tspan dy="3">3</tspan></text>
  <rect class="ops-hi" x="178" y="26" width="104" height="16" rx="4" pointer-events="none"/>
  <rect class="ops-hi" x="178" y="58" width="104" height="16" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M19 23 H14 V77 H19 M109 23 H114 V77 H109"/>
  <path class="fig-line" d="M88 25 V75"/>
  <text class="fig-note" x="26" y="38" text-anchor="middle">1</text>
  <text class="fig-note" x="50" y="38" text-anchor="middle">1</text>
  <text class="fig-note" x="74" y="38" text-anchor="middle">1</text>
  <text class="fig-note" x="102" y="38" text-anchor="middle">3</text>
  <text class="fig-note" x="26" y="54" text-anchor="middle">1</text>
  <text class="fig-note" x="50" y="54" text-anchor="middle">−1</text>
  <text class="fig-note" x="74" y="54" text-anchor="middle">2</text>
  <text class="fig-note" x="102" y="54" text-anchor="middle">2</text>
  <text class="fig-note" x="26" y="70" text-anchor="middle">0</text>
  <text class="fig-note" x="50" y="70" text-anchor="middle">1</text>
  <text class="fig-note" x="74" y="70" text-anchor="middle">1</text>
  <text class="fig-note" x="102" y="70" text-anchor="middle">2</text>
  <path class="fig-line" d="M128 50 H160" marker-end="url(#ops-arrow)"/>
  <path class="fig-line" d="M183 23 H178 V77 H183 M273 23 H278 V77 H273"/>
  <path class="fig-line" d="M252 25 V75"/>
  <text class="fig-text" x="190" y="38" text-anchor="middle">0</text>
  <text class="fig-text" x="214" y="38" text-anchor="middle">1</text>
  <text class="fig-text" x="238" y="38" text-anchor="middle">1</text>
  <text class="fig-text" x="266" y="38" text-anchor="middle">2</text>
  <text class="fig-note" x="190" y="54" text-anchor="middle">1</text>
  <text class="fig-note" x="214" y="54" text-anchor="middle">−1</text>
  <text class="fig-note" x="238" y="54" text-anchor="middle">2</text>
  <text class="fig-note" x="266" y="54" text-anchor="middle">2</text>
  <text class="fig-text" x="190" y="70" text-anchor="middle">1</text>
  <text class="fig-text" x="214" y="70" text-anchor="middle">1</text>
  <text class="fig-text" x="238" y="70" text-anchor="middle">1</text>
  <text class="fig-text" x="266" y="70" text-anchor="middle">3</text>
  <text class="fig-note" x="8" y="92">undo: swap them back</text>
  <path class="fig-line" d="M8 100 H292"/>
  <text class="fig-text" x="8" y="118">2  R<tspan dy="3">2</tspan><tspan dy="-3"> times 2</tspan></text>
  <rect class="ops-hi" x="178" y="144" width="104" height="16" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M19 125 H14 V179 H19 M109 125 H114 V179 H109"/>
  <path class="fig-line" d="M88 127 V177"/>
  <text class="fig-note" x="26" y="140" text-anchor="middle">1</text>
  <text class="fig-note" x="50" y="140" text-anchor="middle">1</text>
  <text class="fig-note" x="74" y="140" text-anchor="middle">1</text>
  <text class="fig-note" x="102" y="140" text-anchor="middle">3</text>
  <text class="fig-note" x="26" y="156" text-anchor="middle">1</text>
  <text class="fig-note" x="50" y="156" text-anchor="middle">−1</text>
  <text class="fig-note" x="74" y="156" text-anchor="middle">2</text>
  <text class="fig-note" x="102" y="156" text-anchor="middle">2</text>
  <text class="fig-note" x="26" y="172" text-anchor="middle">0</text>
  <text class="fig-note" x="50" y="172" text-anchor="middle">1</text>
  <text class="fig-note" x="74" y="172" text-anchor="middle">1</text>
  <text class="fig-note" x="102" y="172" text-anchor="middle">2</text>
  <path class="fig-line" d="M128 152 H160" marker-end="url(#ops-arrow)"/>
  <path class="fig-line" d="M183 125 H178 V179 H183 M273 125 H278 V179 H273"/>
  <path class="fig-line" d="M252 127 V177"/>
  <text class="fig-note" x="190" y="140" text-anchor="middle">1</text>
  <text class="fig-note" x="214" y="140" text-anchor="middle">1</text>
  <text class="fig-note" x="238" y="140" text-anchor="middle">1</text>
  <text class="fig-note" x="266" y="140" text-anchor="middle">3</text>
  <text class="fig-text" x="190" y="156" text-anchor="middle">2</text>
  <text class="fig-text" x="214" y="156" text-anchor="middle">−2</text>
  <text class="fig-text" x="238" y="156" text-anchor="middle">4</text>
  <text class="fig-text" x="266" y="156" text-anchor="middle">4</text>
  <text class="fig-note" x="190" y="172" text-anchor="middle">0</text>
  <text class="fig-note" x="214" y="172" text-anchor="middle">1</text>
  <text class="fig-note" x="238" y="172" text-anchor="middle">1</text>
  <text class="fig-note" x="266" y="172" text-anchor="middle">2</text>
  <text class="fig-note" x="8" y="194">undo: R<tspan dy="3">2</tspan><tspan dy="-3"> times 1/2</tspan></text>
  <path class="fig-line" d="M8 202 H292"/>
  <text class="fig-text" x="8" y="220">3  R<tspan dy="3">2</tspan><tspan dy="-3"> minus R</tspan><tspan dy="3">1</tspan></text>
  <rect class="ops-hi" x="178" y="246" width="104" height="16" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M19 227 H14 V281 H19 M109 227 H114 V281 H109"/>
  <path class="fig-line" d="M88 229 V279"/>
  <text class="fig-note" x="26" y="242" text-anchor="middle">1</text>
  <text class="fig-note" x="50" y="242" text-anchor="middle">1</text>
  <text class="fig-note" x="74" y="242" text-anchor="middle">1</text>
  <text class="fig-note" x="102" y="242" text-anchor="middle">3</text>
  <text class="fig-note" x="26" y="258" text-anchor="middle">1</text>
  <text class="fig-note" x="50" y="258" text-anchor="middle">−1</text>
  <text class="fig-note" x="74" y="258" text-anchor="middle">2</text>
  <text class="fig-note" x="102" y="258" text-anchor="middle">2</text>
  <text class="fig-note" x="26" y="274" text-anchor="middle">0</text>
  <text class="fig-note" x="50" y="274" text-anchor="middle">1</text>
  <text class="fig-note" x="74" y="274" text-anchor="middle">1</text>
  <text class="fig-note" x="102" y="274" text-anchor="middle">2</text>
  <path class="fig-line" d="M128 254 H160" marker-end="url(#ops-arrow)"/>
  <path class="fig-line" d="M183 227 H178 V281 H183 M273 227 H278 V281 H273"/>
  <path class="fig-line" d="M252 229 V279"/>
  <text class="fig-note" x="190" y="242" text-anchor="middle">1</text>
  <text class="fig-note" x="214" y="242" text-anchor="middle">1</text>
  <text class="fig-note" x="238" y="242" text-anchor="middle">1</text>
  <text class="fig-note" x="266" y="242" text-anchor="middle">3</text>
  <text class="fig-text" x="190" y="258" text-anchor="middle">0</text>
  <text class="fig-text" x="214" y="258" text-anchor="middle">−2</text>
  <text class="fig-text" x="238" y="258" text-anchor="middle">1</text>
  <text class="fig-text" x="266" y="258" text-anchor="middle">−1</text>
  <text class="fig-note" x="190" y="274" text-anchor="middle">0</text>
  <text class="fig-note" x="214" y="274" text-anchor="middle">1</text>
  <text class="fig-note" x="238" y="274" text-anchor="middle">1</text>
  <text class="fig-note" x="266" y="274" text-anchor="middle">2</text>
  <text class="fig-note" x="8" y="296">undo: R<tspan dy="3">2</tspan><tspan dy="-3"> plus R</tspan><tspan dy="3">1</tspan></text>
</svg>
```

```html figure=zero
<svg viewBox="0 0 300 204" role="img" aria-label="Two panels. Before: rows 1, minus 2, 4 and 1, 2, 2, two lines, labelled R1 and R2, crossing at one point. After R2 becomes 0 times R2: rows 1, minus 2, 4 and 0, 0, 0; only the line x minus 2y equals 4 is left, and every point on it, such as (0, minus 2), (2, minus 1), (4, 0) and (6, 1), now solves the system.">
  <style>.zero-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .zero-b { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .zero-all { fill: none; stroke: var(--fg); stroke-width: 1.5; } .zero-pt { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .zero-hi { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-text" x="8" y="16">before</text>
  <text class="fig-text" x="158" y="16">R<tspan dy="3">2</tspan><tspan dy="-3"> times 0</tspan></text>
  <path class="fig-line" d="M33 25 H28 V65 H33 M101 25 H106 V65 H101"/>
  <path class="fig-line" d="M78 27 V63"/>
  <text class="fig-note" x="40" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="64" y="40" text-anchor="middle">−2</text>
  <text class="fig-note" x="94" y="40" text-anchor="middle">4</text>
  <text class="fig-note" x="40" y="58" text-anchor="middle">1</text>
  <text class="fig-note" x="64" y="58" text-anchor="middle">2</text>
  <text class="fig-note" x="94" y="58" text-anchor="middle">2</text>
  <rect class="zero-hi" x="178" y="45" width="92" height="18" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M183 25 H178 V65 H183 M251 25 H256 V65 H251"/>
  <path class="fig-line" d="M228 27 V63"/>
  <text class="fig-note" x="190" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="214" y="40" text-anchor="middle">−2</text>
  <text class="fig-note" x="244" y="40" text-anchor="middle">4</text>
  <text class="fig-text" x="190" y="58" text-anchor="middle">0</text>
  <text class="fig-text" x="214" y="58" text-anchor="middle">0</text>
  <text class="fig-text" x="244" y="58" text-anchor="middle">0</text>
  <path class="fig-line" d="M16 124 H136 M31 76 V176"/>
  <path class="zero-a" d="M16 161.5 L136 101.5"/>
  <path class="zero-b" d="M16 101.5 L136 161.5"/>
  <circle class="zero-pt" cx="76" cy="131.5" r="3.5"/>
  <text class="fig-note" x="110" y="101">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="110" y="168">R<tspan dy="3">2</tspan></text>
  <path class="fig-line" d="M166 124 H286 M181 76 V176"/>
  <path class="zero-all" d="M166 161.5 L286 101.5"/>
  <circle class="zero-pt" cx="181" cy="154" r="3.5"/>
  <circle class="zero-pt" cx="211" cy="139" r="3.5"/>
  <circle class="zero-pt" cx="241" cy="124" r="3.5"/>
  <circle class="zero-pt" cx="271" cy="109" r="3.5"/>
  <text class="fig-note" x="240" y="108">R<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="76" y="196" text-anchor="middle">one point</text>
  <text class="fig-text" x="226" y="196" text-anchor="middle">the whole line</text>
</svg>
```

```html figure=gen3
<svg viewBox="0 0 300 292" role="img" aria-label="A general 3 by 3 matrix in three panels. Start: a11 is the key element; a21 and a31 are to be cleared. Step 1: R2 minus a21 over a11 times R1, and R3 minus a31 over a11 times R1, put zeros below a11; the other entries of rows 2 and 3 change and get a dash, and a dashed a22 is the new key element. Step 2: R3 minus a dashed 32 over a dashed 22 times R2 puts a zero below it, leaving zeros everywhere below the diagonal.">
  <style>.gen3-key { fill: none; stroke: var(--accent); stroke-width: 1.5; } .gen3-hi { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-text" x="8" y="16">start</text>
  <rect class="gen3-key" x="19" y="28" width="34" height="17" rx="4" pointer-events="none"/>
  <text class="fig-text" x="36" y="40" text-anchor="middle">a<tspan dy="3">11</tspan></text>
  <text class="fig-note" x="72" y="40" text-anchor="middle">a<tspan dy="3">12</tspan></text>
  <text class="fig-note" x="108" y="40" text-anchor="middle">a<tspan dy="3">13</tspan></text>
  <text class="fig-note" x="36" y="58" text-anchor="middle">a<tspan dy="3">21</tspan></text>
  <text class="fig-note" x="72" y="58" text-anchor="middle">a<tspan dy="3">22</tspan></text>
  <text class="fig-note" x="108" y="58" text-anchor="middle">a<tspan dy="3">23</tspan></text>
  <text class="fig-note" x="36" y="76" text-anchor="middle">a<tspan dy="3">31</tspan></text>
  <text class="fig-note" x="72" y="76" text-anchor="middle">a<tspan dy="3">32</tspan></text>
  <text class="fig-note" x="108" y="76" text-anchor="middle">a<tspan dy="3">33</tspan></text>
  <path class="fig-line" d="M19 25 H14 V83 H19 M125 25 H130 V83 H125"/>
  <text class="fig-note" x="142" y="40">key element a<tspan dy="3">11</tspan></text>
  <path class="fig-line" d="M8 92 H292"/>
  <text class="fig-text" x="8" y="116">1  column 1</text>
  <rect class="gen3-key" x="55" y="146" width="34" height="17" rx="4" pointer-events="none"/>
  <rect class="gen3-hi" x="24" y="146" width="24" height="17" rx="4" pointer-events="none"/>
  <rect class="gen3-hi" x="24" y="164" width="24" height="17" rx="4" pointer-events="none"/>
  <text class="fig-note" x="36" y="140" text-anchor="middle">a<tspan dy="3">11</tspan></text>
  <text class="fig-note" x="72" y="140" text-anchor="middle">a<tspan dy="3">12</tspan></text>
  <text class="fig-note" x="108" y="140" text-anchor="middle">a<tspan dy="3">13</tspan></text>
  <text class="fig-text" x="36" y="158" text-anchor="middle">0</text>
  <text class="fig-text" x="72" y="158" text-anchor="middle">a'<tspan dy="3">22</tspan></text>
  <text class="fig-note" x="108" y="158" text-anchor="middle">a'<tspan dy="3">23</tspan></text>
  <text class="fig-text" x="36" y="176" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="176" text-anchor="middle">a'<tspan dy="3">32</tspan></text>
  <text class="fig-note" x="108" y="176" text-anchor="middle">a'<tspan dy="3">33</tspan></text>
  <path class="fig-line" d="M19 125 H14 V183 H19 M125 125 H130 V183 H125"/>
  <text class="fig-note" x="142" y="140">R<tspan dy="3">2</tspan><tspan dy="-3"> − (a</tspan><tspan dy="3">21</tspan><tspan dy="-3">/a</tspan><tspan dy="3">11</tspan><tspan dy="-3">) R</tspan><tspan dy="3">1</tspan></text>
  <text class="fig-note" x="142" y="158">R<tspan dy="3">3</tspan><tspan dy="-3"> − (a</tspan><tspan dy="3">31</tspan><tspan dy="-3">/a</tspan><tspan dy="3">11</tspan><tspan dy="-3">) R</tspan><tspan dy="3">1</tspan></text>
  <path class="fig-line" d="M8 192 H292"/>
  <text class="fig-text" x="8" y="216">2  column 2</text>
  <rect class="gen3-hi" x="60" y="264" width="24" height="17" rx="4" pointer-events="none"/>
  <text class="fig-note" x="36" y="240" text-anchor="middle">a<tspan dy="3">11</tspan></text>
  <text class="fig-note" x="72" y="240" text-anchor="middle">a<tspan dy="3">12</tspan></text>
  <text class="fig-note" x="108" y="240" text-anchor="middle">a<tspan dy="3">13</tspan></text>
  <text class="fig-note" x="36" y="258" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="258" text-anchor="middle">a'<tspan dy="3">22</tspan></text>
  <text class="fig-note" x="108" y="258" text-anchor="middle">a'<tspan dy="3">23</tspan></text>
  <text class="fig-note" x="36" y="276" text-anchor="middle">0</text>
  <text class="fig-text" x="72" y="276" text-anchor="middle">0</text>
  <text class="fig-note" x="108" y="276" text-anchor="middle">a''<tspan dy="3">33</tspan></text>
  <path class="fig-line" d="M19 225 H14 V283 H19 M125 225 H130 V283 H125"/>
  <text class="fig-note" x="142" y="240">R<tspan dy="3">3</tspan><tspan dy="-3"> − (a'</tspan><tspan dy="3">32</tspan><tspan dy="-3">/a'</tspan><tspan dy="3">22</tspan><tspan dy="-3">) R</tspan><tspan dy="3">2</tspan></text>
</svg>
```

```html figure=parts
<svg viewBox="0 0 300 154" role="img" aria-label="A 3 by 3 matrix of entries a11 to a33. The diagonal entries a11, a22, a33 are boxed and labelled diagonal. The entries above them, a12, a13, a23, are labelled upper triangular. The entries below them, a21, a31, a32, are in dashed boxes and labelled lower triangular.">
  <style>.parts-diag { fill: var(--surface); stroke: var(--accent); } .parts-low { fill: none; stroke: var(--muted); stroke-dasharray: 3 2; }</style>
  <rect class="parts-diag" x="95" y="36" width="30" height="20" rx="4" pointer-events="none"/>
  <rect class="parts-low" x="95" y="66" width="30" height="20" rx="4" pointer-events="none"/>
  <rect class="parts-diag" x="135" y="66" width="30" height="20" rx="4" pointer-events="none"/>
  <rect class="parts-low" x="95" y="96" width="30" height="20" rx="4" pointer-events="none"/>
  <rect class="parts-low" x="135" y="96" width="30" height="20" rx="4" pointer-events="none"/>
  <rect class="parts-diag" x="175" y="96" width="30" height="20" rx="4" pointer-events="none"/>
  <text class="fig-text" x="110" y="50" text-anchor="middle">a<tspan dy="3">11</tspan></text>
  <text class="fig-note" x="150" y="50" text-anchor="middle">a<tspan dy="3">12</tspan></text>
  <text class="fig-note" x="190" y="50" text-anchor="middle">a<tspan dy="3">13</tspan></text>
  <text class="fig-note" x="110" y="80" text-anchor="middle">a<tspan dy="3">21</tspan></text>
  <text class="fig-text" x="150" y="80" text-anchor="middle">a<tspan dy="3">22</tspan></text>
  <text class="fig-note" x="190" y="80" text-anchor="middle">a<tspan dy="3">23</tspan></text>
  <text class="fig-note" x="110" y="110" text-anchor="middle">a<tspan dy="3">31</tspan></text>
  <text class="fig-note" x="150" y="110" text-anchor="middle">a<tspan dy="3">32</tspan></text>
  <text class="fig-text" x="190" y="110" text-anchor="middle">a<tspan dy="3">33</tspan></text>
  <path class="fig-line" d="M91 30 H86 V122 H91 M209 30 H214 V122 H209"/>
  <text class="fig-note" x="200" y="16" text-anchor="middle">upper triangular</text>
  <path class="fig-line" d="M196 21 L192 34"/>
  <text class="fig-text" x="228" y="106">diagonal</text>
  <text class="fig-note" x="100" y="146" text-anchor="middle">lower triangular</text>
  <path class="fig-line" d="M104 135 L108 122"/>
</svg>
```

```html figure=kitsfirst
<svg viewBox="0 0 300 198" role="img" aria-label="The first three furniture equations as an augmented matrix, rows 1 2 1 9, 2 1 1 8, 1 1 2 7, with the key element 1 in the top left boxed. After step 1, R2 becomes R2 minus 2 R1 and R3 becomes R3 minus R1: rows 1 2 1 9, 0 minus 3 minus 1 minus 10, and 0 minus 1 1 minus 2. Row 1 is unchanged. The minus 1 in row 3, column 2 is circled for the reader to clear.">
  <style>.kitsfirst-key { fill: none; stroke: var(--accent); stroke-width: 1.5; } .kitsfirst-hi { fill: var(--surface); stroke: var(--accent); } .kitsfirst-q { fill: none; stroke: var(--accent); stroke-dasharray: 3 2; }</style>
  <text class="fig-text" x="8" y="16">start</text>
  <rect class="kitsfirst-key" x="16" y="28" width="20" height="16" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M19 25 H14 V79 H19 M117 25 H122 V79 H117"/>
  <path class="fig-line" d="M94 27 V77"/>
  <text class="fig-note" x="26" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="52" y="40" text-anchor="middle">2</text>
  <text class="fig-note" x="78" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="110" y="40" text-anchor="middle">9</text>
  <text class="fig-note" x="26" y="56" text-anchor="middle">2</text>
  <text class="fig-note" x="52" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="78" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="110" y="56" text-anchor="middle">8</text>
  <text class="fig-note" x="26" y="72" text-anchor="middle">1</text>
  <text class="fig-note" x="52" y="72" text-anchor="middle">1</text>
  <text class="fig-note" x="78" y="72" text-anchor="middle">2</text>
  <text class="fig-note" x="110" y="72" text-anchor="middle">7</text>
  <text class="fig-note" x="142" y="40">key element 1</text>
  <path class="fig-line" d="M8 88 H292"/>
  <text class="fig-text" x="8" y="106">1  column 1</text>
  <rect class="kitsfirst-hi" x="16" y="134" width="112" height="32" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M19 115 H14 V169 H19 M117 115 H122 V169 H117"/>
  <path class="fig-line" d="M94 117 V167"/>
  <text class="fig-note" x="26" y="130" text-anchor="middle">1</text>
  <text class="fig-note" x="52" y="130" text-anchor="middle">2</text>
  <text class="fig-note" x="78" y="130" text-anchor="middle">1</text>
  <text class="fig-note" x="110" y="130" text-anchor="middle">9</text>
  <text class="fig-text" x="26" y="146" text-anchor="middle">0</text>
  <text class="fig-text" x="52" y="146" text-anchor="middle">−3</text>
  <text class="fig-text" x="78" y="146" text-anchor="middle">−1</text>
  <text class="fig-text" x="110" y="146" text-anchor="middle">−10</text>
  <text class="fig-text" x="26" y="162" text-anchor="middle">0</text>
  <text class="fig-text" x="52" y="162" text-anchor="middle">−1</text>
  <text class="fig-text" x="78" y="162" text-anchor="middle">1</text>
  <text class="fig-text" x="110" y="162" text-anchor="middle">−2</text>
  <text class="fig-note" x="142" y="146">R<tspan dy="3">2</tspan><tspan dy="-3"> becomes R</tspan><tspan dy="3">2</tspan><tspan dy="-3"> − 2R</tspan><tspan dy="3">1</tspan></text>
  <text class="fig-note" x="142" y="162">R<tspan dy="3">3</tspan><tspan dy="-3"> becomes R</tspan><tspan dy="3">3</tspan><tspan dy="-3"> − R</tspan><tspan dy="3">1</tspan></text>
  <text class="fig-note" x="142" y="130">unchanged</text>
  <circle class="kitsfirst-q" cx="52" cy="158" r="10"/>
  <text class="fig-note" x="8" y="190">your turn: clear the circled −1</text>
</svg>
```

```html figure=transpose
<svg viewBox="0 0 300 130" role="img" aria-label="The 2 by 3 matrix A with rows 1 2 3 and 4 5 6, and its 3 by 2 transpose with rows 1 4, 2 5 and 3 6. Row 1 of A, 1 2 3, is highlighted, and so is column 1 of the transpose, the same numbers read downwards.">
  <style>.transpose-hi { fill: var(--surface); stroke: var(--accent); } .transpose-two { fill: none; stroke: var(--muted); stroke-dasharray: 3 2; }</style>
  <defs><marker id="transpose-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="transpose-hi" x="18" y="51" width="84" height="18" rx="4" pointer-events="none"/>
  <rect class="transpose-two" x="18" y="71" width="84" height="18" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M23 49 H18 V91 H23 M97 49 H102 V91 H97"/>
  <text class="fig-text" x="30" y="64" text-anchor="middle">1</text>
  <text class="fig-text" x="60" y="64" text-anchor="middle">2</text>
  <text class="fig-text" x="90" y="64" text-anchor="middle">3</text>
  <text class="fig-note" x="30" y="84" text-anchor="middle">4</text>
  <text class="fig-note" x="60" y="84" text-anchor="middle">5</text>
  <text class="fig-note" x="90" y="84" text-anchor="middle">6</text>
  <rect class="transpose-hi" x="202" y="37" width="24" height="58" rx="4" pointer-events="none"/>
  <rect class="transpose-two" x="232" y="37" width="24" height="58" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M207 35 H202 V97 H207 M251 35 H256 V97 H251"/>
  <text class="fig-text" x="214" y="50" text-anchor="middle">1</text>
  <text class="fig-text" x="244" y="50" text-anchor="middle">4</text>
  <text class="fig-text" x="214" y="70" text-anchor="middle">2</text>
  <text class="fig-text" x="244" y="70" text-anchor="middle">5</text>
  <text class="fig-text" x="214" y="90" text-anchor="middle">3</text>
  <text class="fig-text" x="244" y="90" text-anchor="middle">6</text>
  <path class="fig-line" d="M124 70 H178" marker-end="url(#transpose-arrow)"/>
  <text class="fig-text" x="60" y="120" text-anchor="middle">A: 2 × 3</text>
  <text class="fig-text" x="229" y="120" text-anchor="middle">A<tspan dy="-4">T</tspan><tspan dy="4">: 3 × 2</tspan></text>
  <text class="fig-note" x="60" y="30" text-anchor="middle">row 1</text>
  <text class="fig-note" x="214" y="22" text-anchor="middle">column 1</text>
  <path class="fig-line" d="M60 35 V49"/>
</svg>
```
