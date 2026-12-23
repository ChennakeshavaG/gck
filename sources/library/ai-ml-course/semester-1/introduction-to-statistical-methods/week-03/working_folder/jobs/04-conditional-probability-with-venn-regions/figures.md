## Figures

```html figure=recipe
<svg viewBox="0 0 300 200" role="img" aria-label="A Venn diagram of two events A and B in the sample space S. Circle A has a dashed outline and is labelled whole: it is the event after the bar. The overlap of A and B is filled and labelled part. B given A is the part divided by the whole.">
  <style>.recipe-frame { fill: none; stroke: var(--muted); } .recipe-c { fill: none; stroke: var(--fg); stroke-width: 1.5; } .recipe-whole { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .recipe-part { fill: var(--accent); fill-opacity: 0.2; } .recipe-even { fill: var(--accent); fill-opacity: 0.2; fill-rule: evenodd; } .recipe-acc { fill: var(--accent); } .recipe-on { fill: var(--fg); }</style>
  <text class="fig-note" x="8" y="16">B given A = part / whole</text>
  <path class="recipe-part" d="M150 54.53 A48 48 0 0 1 150 129.47 A48 48 0 0 1 150 54.53 Z"/>
  <rect class="recipe-frame" x="8" y="28" width="284" height="128" rx="4"/>
  <circle class="recipe-c" cx="180" cy="92" r="48"/>
  <circle class="recipe-whole" cx="120" cy="92" r="48"/>
  <text class="fig-note" x="98" y="70" text-anchor="middle">A</text>
  <text class="fig-note" x="202" y="70" text-anchor="middle">B</text>
  <text class="fig-text" x="150" y="96" text-anchor="middle">part</text>
  <text class="fig-text recipe-acc" x="16" y="96">whole</text>
  <text class="fig-note" x="284" y="148" text-anchor="end">S</text>
  <text class="fig-note" x="8" y="176">dashed: the event after the bar</text>
  <text class="fig-note" x="8" y="192">filled: both events, the top</text>
</svg>
```

```html figure=subset
<svg viewBox="0 0 300 300" role="img" aria-label="Example 2 in three steps. A, an audio component, is a large circle, and B, a compact disc player, is a small circle wholly inside it. Step 1: P(A) is 0.6 and P(B) is 0.05. Step 2: the overlap of A and B is the whole of B, so P(A and B) is 0.05. Step 3: A has a dashed outline as the new whole, and B's share of it is 0.05 divided by 0.6, which is 0.0833.">
  <style>.subset-frame { fill: none; stroke: var(--muted); } .subset-c { fill: none; stroke: var(--fg); stroke-width: 1.5; } .subset-whole { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .subset-part { fill: var(--accent); fill-opacity: 0.2; } .subset-even { fill: var(--accent); fill-opacity: 0.2; fill-rule: evenodd; } .subset-acc { fill: var(--accent); } .subset-on { fill: var(--fg); }</style>
  <rect class="subset-frame" x="8" y="4" width="144" height="92" rx="4"/>
  <circle class="subset-c" cx="66" cy="50" r="36"/>
  <circle class="subset-c" cx="82" cy="58" r="13"/>
  <text class="fig-note" x="48" y="44" text-anchor="middle">A</text>
  <text class="fig-note" x="82" y="62" text-anchor="middle">B</text>
  <text class="fig-note" x="16" y="90">S</text>
  <text class="fig-note" x="164" y="18">1  B inside A</text>
  <text class="fig-note" x="164" y="34">every CD player is</text>
  <text class="fig-note" x="164" y="49">an audio component</text>
  <text class="fig-note" x="164" y="64">P(A) = 0.6</text>
  <text class="fig-note" x="164" y="79">P(B) = 0.05</text>
  <circle class="subset-part" cx="82" cy="158" r="13"/>
  <rect class="subset-frame" x="8" y="104" width="144" height="92" rx="4"/>
  <circle class="subset-c" cx="66" cy="150" r="36"/>
  <circle class="subset-c" cx="82" cy="158" r="13"/>
  <text class="fig-note" x="48" y="144" text-anchor="middle">A</text>
  <text class="fig-note subset-on" x="82" y="162" text-anchor="middle">B</text>
  <text class="fig-note" x="16" y="190">S</text>
  <text class="fig-note" x="164" y="118">2  A and B is B</text>
  <text class="fig-note" x="164" y="134">outcomes in both</text>
  <text class="fig-note" x="164" y="149">are all of B</text>
  <text class="fig-note" x="164" y="164">P(A and B) = 0.05</text>
  <circle class="subset-part" cx="82" cy="258" r="13"/>
  <rect class="subset-frame" x="8" y="204" width="144" height="92" rx="4"/>
  <circle class="subset-whole" cx="66" cy="250" r="36"/>
  <circle class="subset-c" cx="82" cy="258" r="13"/>
  <text class="fig-note" x="48" y="244" text-anchor="middle">A</text>
  <text class="fig-note subset-on" x="82" y="262" text-anchor="middle">B</text>
  <text class="fig-note" x="16" y="290">S</text>
  <text class="fig-text" x="164" y="218">3  share of A</text>
  <text class="fig-note" x="164" y="234">A is the new whole</text>
  <text class="fig-note" x="164" y="249">0.05 / 0.6 = 0.0833</text>
</svg>
```

```html figure=cards
<svg viewBox="0 0 300 200" role="img" aria-label="Example 3. Two overlapping circles in S: A, a Visa card, with probability 0.5, and B, a MasterCard, with probability 0.5. The overlap, both cards, is 0.25. Below, part (a): circle A has a dashed outline as the whole and the overlap is filled; 0.25 divided by 0.5 is 0.5.">
  <style>.cards-frame { fill: none; stroke: var(--muted); } .cards-c { fill: none; stroke: var(--fg); stroke-width: 1.5; } .cards-whole { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .cards-part { fill: var(--accent); fill-opacity: 0.2; } .cards-even { fill: var(--accent); fill-opacity: 0.2; fill-rule: evenodd; } .cards-acc { fill: var(--accent); } .cards-on { fill: var(--fg); }</style>
  <rect class="cards-frame" x="8" y="4" width="144" height="92" rx="4"/>
  <circle class="cards-c" cx="55" cy="50" r="38"/>
  <circle class="cards-c" cx="93" cy="50" r="38"/>
  <text class="fig-note" x="16" y="20">A</text>
  <text class="fig-note" x="144" y="20" text-anchor="end">B</text>
  <text class="fig-note" x="16" y="90">S</text>
  <text class="fig-text" x="74" y="54" text-anchor="middle">0.25</text>
  <text class="fig-note" x="164" y="18">the facts given</text>
  <text class="fig-note" x="164" y="34">A: Visa, 0.5</text>
  <text class="fig-note" x="164" y="49">B: MasterCard, 0.5</text>
  <text class="fig-note" x="164" y="64">both: 0.25</text>
  <path class="cards-part" d="M74 117.09 A38 38 0 0 1 74 182.91 A38 38 0 0 1 74 117.09 Z"/>
  <rect class="cards-frame" x="8" y="104" width="144" height="92" rx="4"/>
  <circle class="cards-c" cx="93" cy="150" r="38"/>
  <circle class="cards-whole" cx="55" cy="150" r="38"/>
  <text class="fig-note" x="16" y="120">A</text>
  <text class="fig-note" x="144" y="120" text-anchor="end">B</text>
  <text class="fig-note" x="16" y="190">S</text>
  <text class="fig-text" x="74" y="154" text-anchor="middle">0.25</text>
  <text class="fig-text" x="164" y="118">(a) B given A</text>
  <text class="fig-note" x="164" y="134">share of A in both</text>
  <text class="fig-note" x="164" y="149">0.25 / 0.5 = 0.5</text>
</svg>
```

```html figure=shade
<svg viewBox="0 0 300 300" role="img" aria-label="Part (b) in three steps on the Visa and MasterCard diagram. Step 1: everything in S outside circle B is shaded, the event not B. Step 2: only the part of that inside A is kept, the part of A outside B. Step 3: that part is 0.5 minus 0.25, which is 0.25; with A outlined as the whole, 0.25 divided by 0.5 is 0.5.">
  <style>.shade-frame { fill: none; stroke: var(--muted); } .shade-c { fill: none; stroke: var(--fg); stroke-width: 1.5; } .shade-whole { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .shade-part { fill: var(--accent); fill-opacity: 0.2; } .shade-even { fill: var(--accent); fill-opacity: 0.2; fill-rule: evenodd; } .shade-acc { fill: var(--accent); } .shade-on { fill: var(--fg); }</style>
  <path class="shade-even" d="M8 4 H152 V96 H8 Z M55 50 A38 38 0 1 1 131 50 A38 38 0 1 1 55 50 Z"/>
  <rect class="shade-frame" x="8" y="4" width="144" height="92" rx="4"/>
  <circle class="shade-c" cx="55" cy="50" r="38"/>
  <circle class="shade-c" cx="93" cy="50" r="38"/>
  <text class="fig-note shade-on" x="16" y="20">A</text>
  <text class="fig-note shade-on" x="144" y="20" text-anchor="end">B</text>
  <text class="fig-note shade-on" x="16" y="90">S</text>
  <text class="fig-note" x="164" y="18">1  shade not B</text>
  <text class="fig-note" x="164" y="34">everything in S</text>
  <text class="fig-note" x="164" y="49">outside circle B</text>
  <path class="shade-part" d="M74 117.09 A38 38 0 1 0 74 182.91 A38 38 0 0 1 74 117.09 Z"/>
  <rect class="shade-frame" x="8" y="104" width="144" height="92" rx="4"/>
  <circle class="shade-c" cx="55" cy="150" r="38"/>
  <circle class="shade-c" cx="93" cy="150" r="38"/>
  <text class="fig-note" x="16" y="120">A</text>
  <text class="fig-note" x="144" y="120" text-anchor="end">B</text>
  <text class="fig-note" x="16" y="190">S</text>
  <text class="fig-note" x="164" y="118">2  keep what is in A</text>
  <text class="fig-note" x="164" y="134">A and not B:</text>
  <text class="fig-note" x="164" y="149">A outside B</text>
  <path class="shade-part" d="M74 217.09 A38 38 0 1 0 74 282.91 A38 38 0 0 1 74 217.09 Z"/>
  <rect class="shade-frame" x="8" y="204" width="144" height="92" rx="4"/>
  <circle class="shade-c" cx="93" cy="250" r="38"/>
  <circle class="shade-whole" cx="55" cy="250" r="38"/>
  <text class="fig-note" x="16" y="220">A</text>
  <text class="fig-note" x="144" y="220" text-anchor="end">B</text>
  <text class="fig-note" x="16" y="290">S</text>
  <text class="fig-text" x="36" y="254" text-anchor="middle">0.25</text>
  <text class="fig-text" x="164" y="218">3  over P(A)</text>
  <text class="fig-note" x="164" y="234">0.5 - 0.25 = 0.25</text>
  <text class="fig-note" x="164" y="249">0.25 / 0.5 = 0.5</text>
</svg>
```

```html figure=atleast
<svg viewBox="0 0 300 200" role="img" aria-label="Part (d) in two steps. Each of the four regions has probability 0.25: Visa only, both, MasterCard only, and neither. Step 1: the outline of both circles together is dashed, the event A or B, at least one card, 0.75; the neither corner, 0.25, is outside it. Step 2: all of circle A is filled, since A lies inside A or B; 0.5 divided by 0.75 is 2/3.">
  <style>.atleast-frame { fill: none; stroke: var(--muted); } .atleast-c { fill: none; stroke: var(--fg); stroke-width: 1.5; } .atleast-whole { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .atleast-part { fill: var(--accent); fill-opacity: 0.2; } .atleast-even { fill: var(--accent); fill-opacity: 0.2; fill-rule: evenodd; } .atleast-acc { fill: var(--accent); } .atleast-on { fill: var(--fg); }</style>
  <rect class="atleast-frame" x="8" y="4" width="144" height="92" rx="4"/>
  <path class="atleast-c" d="M74 17.09 A38 38 0 0 1 74 82.91 A38 38 0 0 1 74 17.09 Z"/>
  <path class="atleast-whole" d="M74 17.09 A38 38 0 1 0 74 82.91 A38 38 0 1 0 74 17.09 Z"/>
  <text class="fig-note" x="16" y="20">A</text>
  <text class="fig-note" x="144" y="20" text-anchor="end">B</text>
  <text class="fig-note" x="16" y="90">S</text>
  <text class="fig-note" x="36" y="54" text-anchor="middle">0.25</text>
  <text class="fig-note" x="74" y="54" text-anchor="middle">0.25</text>
  <text class="fig-note" x="112" y="54" text-anchor="middle">0.25</text>
  <text class="fig-note" x="146" y="90" text-anchor="end">0.25</text>
  <text class="fig-note" x="164" y="18">1  at least one card</text>
  <text class="fig-note" x="164" y="34">A or B, dashed:</text>
  <text class="fig-note" x="164" y="49">0.5 + 0.5 - 0.25</text>
  <text class="fig-note" x="164" y="64">= 0.75</text>
  <text class="fig-note" x="164" y="79">neither 0.25: out</text>
  <path class="atleast-part" d="M74 117.09 A38 38 0 1 0 74 182.91 A38 38 0 0 1 74 117.09 Z"/>
  <path class="atleast-part" d="M74 117.09 A38 38 0 0 1 74 182.91 A38 38 0 0 1 74 117.09 Z"/>
  <rect class="atleast-frame" x="8" y="104" width="144" height="92" rx="4"/>
  <path class="atleast-c" d="M74 117.09 A38 38 0 0 1 74 182.91 A38 38 0 0 1 74 117.09 Z"/>
  <path class="atleast-whole" d="M74 117.09 A38 38 0 1 0 74 182.91 A38 38 0 1 0 74 117.09 Z"/>
  <text class="fig-note" x="16" y="120">A</text>
  <text class="fig-note" x="144" y="120" text-anchor="end">B</text>
  <text class="fig-note" x="16" y="190">S</text>
  <text class="fig-text" x="36" y="154" text-anchor="middle">0.25</text>
  <text class="fig-text" x="74" y="154" text-anchor="middle">0.25</text>
  <text class="fig-note" x="112" y="154" text-anchor="middle">0.25</text>
  <text class="fig-note" x="146" y="190" text-anchor="end">0.25</text>
  <text class="fig-text" x="164" y="118">2  A's share</text>
  <text class="fig-note" x="164" y="134">A and (A or B) = A</text>
  <text class="fig-note" x="164" y="149">0.5 / 0.75 = 2/3</text>
</svg>
```

```html figure=four
<svg viewBox="0 0 300 400" role="img" aria-label="The four parts of example 3 on the same diagram, where each of the four regions has probability 0.25. In each panel the event after the bar has a dashed outline and the top of the fraction is filled. (a) A outlined, the overlap filled: 0.25 over 0.5 is 0.5. (b) A outlined, the part of A outside B filled: 0.5. (c) B outlined, the part of B outside A filled: 0.5. (d) both circles together outlined, all of A filled: 0.5 over 0.75 is 2/3.">
  <style>.four-frame { fill: none; stroke: var(--muted); } .four-c { fill: none; stroke: var(--fg); stroke-width: 1.5; } .four-whole { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .four-part { fill: var(--accent); fill-opacity: 0.2; } .four-even { fill: var(--accent); fill-opacity: 0.2; fill-rule: evenodd; } .four-acc { fill: var(--accent); } .four-on { fill: var(--fg); }</style>
  <path class="four-part" d="M74 17.09 A38 38 0 0 1 74 82.91 A38 38 0 0 1 74 17.09 Z"/>
  <rect class="four-frame" x="8" y="4" width="144" height="92" rx="4"/>
  <circle class="four-c" cx="93" cy="50" r="38"/>
  <circle class="four-whole" cx="55" cy="50" r="38"/>
  <text class="fig-note" x="16" y="20">A</text>
  <text class="fig-note" x="144" y="20" text-anchor="end">B</text>
  <text class="fig-note" x="16" y="90">S</text>
  <text class="fig-note" x="36" y="54" text-anchor="middle">0.25</text>
  <text class="fig-note four-on" x="74" y="54" text-anchor="middle">0.25</text>
  <text class="fig-note" x="112" y="54" text-anchor="middle">0.25</text>
  <text class="fig-note" x="146" y="90" text-anchor="end">0.25</text>
  <text class="fig-note" x="164" y="18">(a) B given A</text>
  <text class="fig-note" x="164" y="34">0.25 / 0.5 = 0.5</text>
  <path class="four-part" d="M74 117.09 A38 38 0 1 0 74 182.91 A38 38 0 0 1 74 117.09 Z"/>
  <rect class="four-frame" x="8" y="104" width="144" height="92" rx="4"/>
  <circle class="four-c" cx="93" cy="150" r="38"/>
  <circle class="four-whole" cx="55" cy="150" r="38"/>
  <text class="fig-note" x="16" y="120">A</text>
  <text class="fig-note" x="144" y="120" text-anchor="end">B</text>
  <text class="fig-note" x="16" y="190">S</text>
  <text class="fig-note four-on" x="36" y="154" text-anchor="middle">0.25</text>
  <text class="fig-note" x="74" y="154" text-anchor="middle">0.25</text>
  <text class="fig-note" x="112" y="154" text-anchor="middle">0.25</text>
  <text class="fig-note" x="146" y="190" text-anchor="end">0.25</text>
  <text class="fig-note" x="164" y="118">(b) not B given A</text>
  <text class="fig-note" x="164" y="134">0.25 / 0.5 = 0.5</text>
  <path class="four-part" d="M74 217.09 A38 38 0 0 1 74 282.91 A38 38 0 1 0 74 217.09 Z"/>
  <rect class="four-frame" x="8" y="204" width="144" height="92" rx="4"/>
  <circle class="four-c" cx="55" cy="250" r="38"/>
  <circle class="four-whole" cx="93" cy="250" r="38"/>
  <text class="fig-note" x="16" y="220">A</text>
  <text class="fig-note" x="144" y="220" text-anchor="end">B</text>
  <text class="fig-note" x="16" y="290">S</text>
  <text class="fig-note" x="36" y="254" text-anchor="middle">0.25</text>
  <text class="fig-note" x="74" y="254" text-anchor="middle">0.25</text>
  <text class="fig-note four-on" x="112" y="254" text-anchor="middle">0.25</text>
  <text class="fig-note" x="146" y="290" text-anchor="end">0.25</text>
  <text class="fig-note" x="164" y="218">(c) not A given B</text>
  <text class="fig-note" x="164" y="234">0.25 / 0.5 = 0.5</text>
  <path class="four-part" d="M74 317.09 A38 38 0 1 0 74 382.91 A38 38 0 0 1 74 317.09 Z"/>
  <path class="four-part" d="M74 317.09 A38 38 0 0 1 74 382.91 A38 38 0 0 1 74 317.09 Z"/>
  <rect class="four-frame" x="8" y="304" width="144" height="92" rx="4"/>
  <path class="four-c" d="M74 317.09 A38 38 0 0 1 74 382.91 A38 38 0 0 1 74 317.09 Z"/>
  <path class="four-whole" d="M74 317.09 A38 38 0 1 0 74 382.91 A38 38 0 1 0 74 317.09 Z"/>
  <text class="fig-note" x="16" y="320">A</text>
  <text class="fig-note" x="144" y="320" text-anchor="end">B</text>
  <text class="fig-note" x="16" y="390">S</text>
  <text class="fig-note four-on" x="36" y="354" text-anchor="middle">0.25</text>
  <text class="fig-note four-on" x="74" y="354" text-anchor="middle">0.25</text>
  <text class="fig-note" x="112" y="354" text-anchor="middle">0.25</text>
  <text class="fig-note" x="146" y="390" text-anchor="end">0.25</text>
  <text class="fig-note" x="164" y="318">(d) A given A or B</text>
  <text class="fig-text" x="164" y="334">0.5 / 0.75 = 2/3</text>
</svg>
```

```html figure=sports
<svg viewBox="0 0 300 284" role="img" aria-label="100 students as three overlapping circles in S: A plays cricket, B football, C tennis. The eight regions hold: no sport 20, only cricket 18, only football 14, only tennis 12, cricket and football only 10, cricket and tennis only 9, football and tennis only 7, all three 10. Below, the base probabilities: P(A) 0.47, P(B) 0.41, P(C) 0.38, P(A and B) 0.20, P(A and C) 0.19, P(B and C) 0.17, P(all three) 0.10.">
  <style>.sports-frame { fill: none; stroke: var(--muted); } .sports-c { fill: none; stroke: var(--fg); stroke-width: 1.5; } .sports-whole { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .sports-part { fill: var(--accent); fill-opacity: 0.2; fill-rule: evenodd; } .sports-hatch { fill: none; stroke: var(--accent); stroke-width: 1; } .sports-on { fill: var(--fg); } .sports-back { fill: var(--bg); }</style>
  <rect class="sports-frame" x="8" y="4" width="284" height="200" rx="4"/>
  <circle class="sports-c" cx="120" cy="78.02" r="56"/>
  <circle class="sports-c" cx="180" cy="78.02" r="56"/>
  <circle class="sports-c" cx="150" cy="129.98" r="56"/>
  <text class="fig-text" x="96.5" y="68" text-anchor="middle">18</text>
  <text class="fig-text" x="203.5" y="68" text-anchor="middle">14</text>
  <text class="fig-text" x="150" y="161" text-anchor="middle">12</text>
  <text class="fig-text" x="150" y="59.5" text-anchor="middle">10</text>
  <text class="fig-text" x="115.5" y="119" text-anchor="middle">9</text>
  <text class="fig-text" x="184.5" y="119" text-anchor="middle">7</text>
  <text class="fig-text" x="150" y="99.5" text-anchor="middle">10</text>
  <text class="fig-note" x="16" y="20">A cricket</text>
  <text class="fig-note" x="284" y="20" text-anchor="end">B football</text>
  <text class="fig-note" x="88" y="173.98" text-anchor="end">C tennis</text>
  <text class="fig-note" x="16" y="198">S</text>
  <text class="fig-note" x="284" y="182" text-anchor="end">no sport</text>
  <text class="fig-text" x="284" y="198" text-anchor="end">20</text>
  <text class="fig-note" x="8" y="226">P(A) = 0.47</text>
  <text class="fig-note" x="160" y="226">P(A and B) = 0.20</text>
  <text class="fig-note" x="8" y="242">P(B) = 0.41</text>
  <text class="fig-note" x="160" y="242">P(A and C) = 0.19</text>
  <text class="fig-note" x="8" y="258">P(C) = 0.38</text>
  <text class="fig-note" x="160" y="258">P(B and C) = 0.17</text>
  <text class="fig-note" x="8" y="274">P(all three) = 0.10</text>
</svg>
```

```html figure=union
<svg viewBox="0 0 300 360" role="img" aria-label="A given B or C in three step panels on the 100 students. Panel 1: the two pieces, A and B (20 students) hatched one way and A and C (19) hatched the other; the centre, all three (10), is cross-hatched because it is in both. Panel 2: the top, A and (B or C), the three regions 10, 9 and 10, filled: 20 plus 19 minus 10 is 29. Panel 3: the condition B or C has a dashed outline: 41 plus 38 minus 17 is 62 students; 29 over 62 is about 0.468.">
  <style>.union-frame { fill: none; stroke: var(--muted); } .union-c { fill: none; stroke: var(--fg); stroke-width: 1.5; } .union-whole { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .union-part { fill: var(--accent); fill-opacity: 0.2; fill-rule: evenodd; } .union-hatch { fill: none; stroke: var(--accent); stroke-width: 1; } .union-on { fill: var(--fg); } .union-halo { paint-order: stroke; stroke: var(--bg); stroke-width: 4; }</style>
  <defs><pattern id="union-h1" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line class="union-hatch" x1="0" y1="0" x2="0" y2="4"/></pattern><pattern id="union-h2" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><line class="union-hatch" x1="0" y1="0" x2="0" y2="4"/></pattern></defs>
  <path fill="url(#union-h1)" d="M94.98 46.44 A32 32 0 0 1 80 72.39 A32 32 0 0 1 65.02 46.44 A32 32 0 0 1 80 18.17 A32 32 0 0 1 94.98 46.44 Z"/>
  <path fill="url(#union-h2)" d="M94.98 46.44 A32 32 0 0 1 80 72.39 A32 32 0 0 1 48.02 73.56 A32 32 0 0 1 65.02 46.44 A32 32 0 0 1 94.98 46.44 Z"/>
  <rect class="union-frame" x="8" y="4" width="144" height="112" rx="4"/>
  <circle class="union-c" cx="63" cy="45.28" r="32"/>
  <circle class="union-c" cx="97" cy="45.28" r="32"/>
  <circle class="union-c" cx="80" cy="74.72" r="32"/>
  <text class="fig-note" x="16" y="20">A</text>
  <text class="fig-note" x="144" y="20" text-anchor="end">B</text>
  <text class="fig-note" x="40" y="100.32">C</text>
  <text class="fig-note" x="16" y="110">S</text>
  <text class="fig-note" x="49.5" y="41" text-anchor="middle">18</text>
  <text class="fig-note" x="110.5" y="41" text-anchor="middle">14</text>
  <text class="fig-note" x="80" y="94.5" text-anchor="middle">12</text>
  <text class="fig-note union-on union-halo" x="80" y="36" text-anchor="middle">10</text>
  <text class="fig-note union-on union-halo" x="60" y="70.5" text-anchor="middle">9</text>
  <text class="fig-note" x="100" y="70.5" text-anchor="middle">7</text>
  <text class="fig-note union-on union-halo" x="80" y="59" text-anchor="middle">10</text>
  <text class="fig-note" x="146" y="110" text-anchor="end">20</text>
  <text class="fig-note" x="164" y="18">1  two pieces</text>
  <text class="fig-note" x="164" y="33">A and B = 20</text>
  <text class="fig-note" x="164" y="48">A and C = 19</text>
  <text class="fig-note" x="164" y="63">the centre, 10,</text>
  <text class="fig-note" x="164" y="78">is in both</text>
  <path class="union-part" d="M94.98 166.44 A32 32 0 0 1 80 192.39 A32 32 0 0 1 48.02 193.56 A32 32 0 0 1 65.02 166.44 A32 32 0 0 1 80 138.17 A32 32 0 0 1 94.98 166.44 Z"/>
  <rect class="union-frame" x="8" y="124" width="144" height="112" rx="4"/>
  <circle class="union-c" cx="63" cy="165.28" r="32"/>
  <circle class="union-c" cx="97" cy="165.28" r="32"/>
  <circle class="union-c" cx="80" cy="194.72" r="32"/>
  <text class="fig-note" x="16" y="140">A</text>
  <text class="fig-note" x="144" y="140" text-anchor="end">B</text>
  <text class="fig-note" x="40" y="220.32">C</text>
  <text class="fig-note" x="16" y="230">S</text>
  <text class="fig-note" x="49.5" y="161" text-anchor="middle">18</text>
  <text class="fig-note" x="110.5" y="161" text-anchor="middle">14</text>
  <text class="fig-note" x="80" y="214.5" text-anchor="middle">12</text>
  <text class="fig-note union-on" x="80" y="156" text-anchor="middle">10</text>
  <text class="fig-note union-on" x="60" y="190.5" text-anchor="middle">9</text>
  <text class="fig-note" x="100" y="190.5" text-anchor="middle">7</text>
  <text class="fig-note union-on" x="80" y="179" text-anchor="middle">10</text>
  <text class="fig-note" x="146" y="230" text-anchor="end">20</text>
  <text class="fig-note" x="164" y="138">2  top</text>
  <text class="fig-note" x="164" y="153">A and (B or C)</text>
  <text class="fig-note" x="164" y="168">20 + 19 - 10 = 29</text>
  <path class="union-part" d="M94.98 286.44 A32 32 0 0 1 80 312.39 A32 32 0 0 1 48.02 313.56 A32 32 0 0 1 65.02 286.44 A32 32 0 0 1 80 258.17 A32 32 0 0 1 94.98 286.44 Z"/>
  <rect class="union-frame" x="8" y="244" width="144" height="112" rx="4"/>
  <path class="union-c" d="M94.98 286.44 A32 32 0 0 1 80 312.39 M80 312.39 A32 32 0 0 1 48.02 313.56 M48.02 313.56 A32 32 0 1 1 80 258.17 M80 258.17 A32 32 0 0 1 94.98 286.44 M111.98 313.56 A32 32 0 0 1 80 312.39 M80 312.39 A32 32 0 0 1 65.02 286.44 M65.02 286.44 A32 32 0 0 1 94.98 286.44 M94.98 286.44 A32 32 0 0 1 111.98 313.56"/>
  <path class="union-whole" d="M65.02 286.44 A32 32 0 0 1 80 258.17 A32 32 0 1 1 111.98 313.56 A32 32 0 1 1 48.02 313.56 A32 32 0 0 1 65.02 286.44 Z"/>
  <text class="fig-note" x="16" y="260">A</text>
  <text class="fig-note" x="144" y="260" text-anchor="end">B</text>
  <text class="fig-note" x="40" y="340.32">C</text>
  <text class="fig-note" x="16" y="350">S</text>
  <text class="fig-note" x="49.5" y="281" text-anchor="middle">18</text>
  <text class="fig-note" x="110.5" y="281" text-anchor="middle">14</text>
  <text class="fig-note" x="80" y="334.5" text-anchor="middle">12</text>
  <text class="fig-note union-on" x="80" y="276" text-anchor="middle">10</text>
  <text class="fig-note union-on" x="60" y="310.5" text-anchor="middle">9</text>
  <text class="fig-note" x="100" y="310.5" text-anchor="middle">7</text>
  <text class="fig-note union-on" x="80" y="299" text-anchor="middle">10</text>
  <text class="fig-note" x="146" y="350" text-anchor="end">20</text>
  <text class="fig-text" x="164" y="258">3  over B or C</text>
  <text class="fig-note" x="164" y="273">B or C, dashed:</text>
  <text class="fig-note" x="164" y="288">41 + 38 - 17 = 62</text>
  <text class="fig-note" x="164" y="303">29 / 62 = 0.468</text>
</svg>
```

```html figure=nob
<svg viewBox="0 0 300 240" role="img" aria-label="Not A given not B in two step panels. Panel 1: the top, not A and not B, is everything outside A or B: the no-sport corner, 20, and only tennis, 12, filled: 100 minus 68 is 32. Panel 2: not B, everything outside circle B, has a dashed outline: 100 minus 41 is 59; 32 over 59 is about 0.542.">
  <style>.nob-frame { fill: none; stroke: var(--muted); } .nob-c { fill: none; stroke: var(--fg); stroke-width: 1.5; } .nob-whole { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .nob-part { fill: var(--accent); fill-opacity: 0.2; fill-rule: evenodd; } .nob-hatch { fill: none; stroke: var(--accent); stroke-width: 1; } .nob-on { fill: var(--fg); } .nob-back { fill: var(--bg); }</style>
  <path class="nob-part" d="M80 72.39 A32 32 0 0 1 48.02 73.56 A32 32 0 1 1 80 18.17 A32 32 0 1 1 111.98 73.56 A32 32 0 0 1 80 72.39 Z M8 4 H152 V116 H8 Z"/>
  <rect class="nob-frame" x="8" y="4" width="144" height="112" rx="4"/>
  <circle class="nob-c" cx="63" cy="45.28" r="32"/>
  <circle class="nob-c" cx="97" cy="45.28" r="32"/>
  <circle class="nob-c" cx="80" cy="74.72" r="32"/>
  <text class="fig-note nob-on" x="16" y="20">A</text>
  <text class="fig-note nob-on" x="144" y="20" text-anchor="end">B</text>
  <text class="fig-note nob-on" x="40" y="100.32">C</text>
  <text class="fig-note nob-on" x="16" y="110">S</text>
  <text class="fig-note" x="49.5" y="41" text-anchor="middle">18</text>
  <text class="fig-note" x="110.5" y="41" text-anchor="middle">14</text>
  <text class="fig-note nob-on" x="80" y="94.5" text-anchor="middle">12</text>
  <text class="fig-note" x="80" y="36" text-anchor="middle">10</text>
  <text class="fig-note" x="60" y="70.5" text-anchor="middle">9</text>
  <text class="fig-note" x="100" y="70.5" text-anchor="middle">7</text>
  <text class="fig-note" x="80" y="59" text-anchor="middle">10</text>
  <text class="fig-note nob-on" x="146" y="110" text-anchor="end">20</text>
  <text class="fig-note" x="164" y="18">1  top</text>
  <text class="fig-note" x="164" y="33">not A and not B</text>
  <text class="fig-note" x="164" y="48">is not (A or B):</text>
  <text class="fig-note" x="164" y="63">100 - 68 = 32</text>
  <path class="nob-part" d="M80 192.39 A32 32 0 0 1 48.02 193.56 A32 32 0 1 1 80 138.17 A32 32 0 1 1 111.98 193.56 A32 32 0 0 1 80 192.39 Z M8 124 H152 V236 H8 Z"/>
  <rect class="nob-whole" x="8" y="124" width="144" height="112" rx="4"/>
  <path class="nob-c" d="M94.98 166.44 A32 32 0 0 1 80 192.39 M80 192.39 A32 32 0 0 1 48.02 193.56 M48.02 193.56 A32 32 0 1 1 80 138.17 M80 138.17 A32 32 0 0 1 94.98 166.44 M48.02 193.56 A32 32 0 0 1 65.02 166.44 M65.02 166.44 A32 32 0 0 1 94.98 166.44 M94.98 166.44 A32 32 0 0 1 111.98 193.56 M111.98 193.56 A32 32 0 1 1 48.02 193.56"/>
  <path class="nob-whole" d="M111.98 193.56 A32 32 0 0 1 80 192.39 A32 32 0 0 1 65.02 166.44 A32 32 0 0 1 80 138.17 A32 32 0 1 1 111.98 193.56 Z"/>
  <text class="fig-note nob-on" x="16" y="140">A</text>
  <text class="fig-note nob-on" x="144" y="140" text-anchor="end">B</text>
  <text class="fig-note nob-on" x="40" y="220.32">C</text>
  <text class="fig-note nob-on" x="16" y="230">S</text>
  <text class="fig-note" x="49.5" y="161" text-anchor="middle">18</text>
  <text class="fig-note" x="110.5" y="161" text-anchor="middle">14</text>
  <text class="fig-note nob-on" x="80" y="214.5" text-anchor="middle">12</text>
  <text class="fig-note" x="80" y="156" text-anchor="middle">10</text>
  <text class="fig-note" x="60" y="190.5" text-anchor="middle">9</text>
  <text class="fig-note" x="100" y="190.5" text-anchor="middle">7</text>
  <text class="fig-note" x="80" y="179" text-anchor="middle">10</text>
  <text class="fig-note nob-on" x="146" y="230" text-anchor="end">20</text>
  <text class="fig-text" x="164" y="138">2  over not B</text>
  <text class="fig-note" x="164" y="153">not B, dashed:</text>
  <text class="fig-note" x="164" y="168">100 - 41 = 59</text>
  <text class="fig-note" x="164" y="183">32 / 59 = 0.542</text>
</svg>
```

```html figure=neither
<svg viewBox="0 0 300 240" role="img" aria-label="A given neither B nor C in two step panels. Panel 1: the top is only A, the region of 18, filled: 47 minus 29 is 18. Panel 2: neither B nor C, the region of 18 and the no-sport corner of 20, has a dashed outline: 100 minus 62 is 38; 18 over 38 is about 0.474.">
  <style>.neither-frame { fill: none; stroke: var(--muted); } .neither-c { fill: none; stroke: var(--fg); stroke-width: 1.5; } .neither-whole { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .neither-part { fill: var(--accent); fill-opacity: 0.2; fill-rule: evenodd; } .neither-hatch { fill: none; stroke: var(--accent); stroke-width: 1; } .neither-on { fill: var(--fg); } .neither-back { fill: var(--bg); }</style>
  <path class="neither-part" d="M48.02 73.56 A32 32 0 1 1 80 18.17 A32 32 0 0 0 65.02 46.44 A32 32 0 0 0 48.02 73.56 Z"/>
  <rect class="neither-frame" x="8" y="4" width="144" height="112" rx="4"/>
  <circle class="neither-c" cx="63" cy="45.28" r="32"/>
  <circle class="neither-c" cx="97" cy="45.28" r="32"/>
  <circle class="neither-c" cx="80" cy="74.72" r="32"/>
  <text class="fig-note" x="16" y="20">A</text>
  <text class="fig-note" x="144" y="20" text-anchor="end">B</text>
  <text class="fig-note" x="40" y="100.32">C</text>
  <text class="fig-note" x="16" y="110">S</text>
  <text class="fig-note neither-on" x="49.5" y="41" text-anchor="middle">18</text>
  <text class="fig-note" x="110.5" y="41" text-anchor="middle">14</text>
  <text class="fig-note" x="80" y="94.5" text-anchor="middle">12</text>
  <text class="fig-note" x="80" y="36" text-anchor="middle">10</text>
  <text class="fig-note" x="60" y="70.5" text-anchor="middle">9</text>
  <text class="fig-note" x="100" y="70.5" text-anchor="middle">7</text>
  <text class="fig-note" x="80" y="59" text-anchor="middle">10</text>
  <text class="fig-note" x="146" y="110" text-anchor="end">20</text>
  <text class="fig-note" x="164" y="18">1  top</text>
  <text class="fig-note" x="164" y="33">only A: A less</text>
  <text class="fig-note" x="164" y="48">A and (B or C)</text>
  <text class="fig-note" x="164" y="63">47 - 29 = 18</text>
  <path class="neither-part" d="M48.02 193.56 A32 32 0 1 1 80 138.17 A32 32 0 0 0 65.02 166.44 A32 32 0 0 0 48.02 193.56 Z"/>
  <rect class="neither-whole" x="8" y="124" width="144" height="112" rx="4"/>
  <path class="neither-c" d="M94.98 166.44 A32 32 0 0 1 80 192.39 M80 192.39 A32 32 0 0 1 48.02 193.56 M48.02 193.56 A32 32 0 1 1 80 138.17 M80 138.17 A32 32 0 0 1 94.98 166.44 M111.98 193.56 A32 32 0 0 1 80 192.39 M80 192.39 A32 32 0 0 1 65.02 166.44 M65.02 166.44 A32 32 0 0 1 94.98 166.44 M94.98 166.44 A32 32 0 0 1 111.98 193.56"/>
  <path class="neither-whole" d="M65.02 166.44 A32 32 0 0 1 80 138.17 A32 32 0 1 1 111.98 193.56 A32 32 0 1 1 48.02 193.56 A32 32 0 0 1 65.02 166.44 Z"/>
  <text class="fig-note" x="16" y="140">A</text>
  <text class="fig-note" x="144" y="140" text-anchor="end">B</text>
  <text class="fig-note" x="40" y="220.32">C</text>
  <text class="fig-note" x="16" y="230">S</text>
  <text class="fig-note neither-on" x="49.5" y="161" text-anchor="middle">18</text>
  <text class="fig-note" x="110.5" y="161" text-anchor="middle">14</text>
  <text class="fig-note" x="80" y="214.5" text-anchor="middle">12</text>
  <text class="fig-note" x="80" y="156" text-anchor="middle">10</text>
  <text class="fig-note" x="60" y="190.5" text-anchor="middle">9</text>
  <text class="fig-note" x="100" y="190.5" text-anchor="middle">7</text>
  <text class="fig-note" x="80" y="179" text-anchor="middle">10</text>
  <text class="fig-note" x="146" y="230" text-anchor="end">20</text>
  <text class="fig-text" x="164" y="138">2  over neither</text>
  <text class="fig-note" x="164" y="153">not B and not C,</text>
  <text class="fig-note" x="164" y="168">dashed:</text>
  <text class="fig-note" x="164" y="183">100 - 62 = 38</text>
  <text class="fig-note" x="164" y="198">18 / 38 = 0.474</text>
</svg>
```

```html figure=cases
<svg viewBox="0 0 300 306" role="img" aria-label="Four cases on the 100 students, each with the top filled and the condition dashed. A and B: the condition is all of S, 20 over 100 is 0.20. A given B: circle B dashed, the same 20 filled, 20 over 41 is about 0.488. A given B and C: the lens of B and C dashed, the centre filled, 10 over 17 is about 0.588. Not A: the condition is all of S, everything outside circle A filled, 53 over 100 is 0.53.">
  <style>.cases-frame { fill: none; stroke: var(--muted); } .cases-c { fill: none; stroke: var(--fg); stroke-width: 1.5; } .cases-whole { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .cases-part { fill: var(--accent); fill-opacity: 0.2; fill-rule: evenodd; } .cases-hatch { fill: none; stroke: var(--accent); stroke-width: 1; } .cases-on { fill: var(--fg); } .cases-back { fill: var(--bg); }</style>
  <path class="cases-part" d="M90.98 46.44 A32 32 0 0 1 76 72.39 A32 32 0 0 1 61.02 46.44 A32 32 0 0 1 76 18.17 A32 32 0 0 1 90.98 46.44 Z"/>
  <rect class="cases-whole" x="6" y="4" width="140" height="112" rx="4"/>
  <path class="cases-c" d="M90.98 46.44 A32 32 0 0 1 76 72.39 M76 72.39 A32 32 0 0 1 44.02 73.56 M44.02 73.56 A32 32 0 1 1 76 18.17 M76 18.17 A32 32 0 0 1 90.98 46.44 M107.98 73.56 A32 32 0 0 1 76 72.39 M76 72.39 A32 32 0 0 1 61.02 46.44 M61.02 46.44 A32 32 0 0 1 76 18.17 M76 18.17 A32 32 0 1 1 107.98 73.56 M44.02 73.56 A32 32 0 0 1 61.02 46.44 M61.02 46.44 A32 32 0 0 1 90.98 46.44 M90.98 46.44 A32 32 0 0 1 107.98 73.56 M107.98 73.56 A32 32 0 1 1 44.02 73.56"/>
  <text class="fig-note" x="14" y="20">A</text>
  <text class="fig-note" x="138" y="20" text-anchor="end">B</text>
  <text class="fig-note" x="36" y="100.32">C</text>
  <text class="fig-note" x="14" y="110">S</text>
  <text class="fig-note" x="45.5" y="41" text-anchor="middle">18</text>
  <text class="fig-note" x="106.5" y="41" text-anchor="middle">14</text>
  <text class="fig-note" x="76" y="94.5" text-anchor="middle">12</text>
  <text class="fig-note cases-on" x="76" y="36" text-anchor="middle">10</text>
  <text class="fig-note" x="56" y="70.5" text-anchor="middle">9</text>
  <text class="fig-note" x="96" y="70.5" text-anchor="middle">7</text>
  <text class="fig-note cases-on" x="76" y="59" text-anchor="middle">10</text>
  <text class="fig-note" x="140" y="110" text-anchor="end">20</text>
  <text class="fig-text" x="6" y="132">A and B</text>
  <text class="fig-note" x="6" y="147">20 / 100 = 0.20</text>
  <path class="cases-part" d="M238.98 46.44 A32 32 0 0 1 224 72.39 A32 32 0 0 1 209.02 46.44 A32 32 0 0 1 224 18.17 A32 32 0 0 1 238.98 46.44 Z"/>
  <rect class="cases-frame" x="154" y="4" width="140" height="112" rx="4"/>
  <path class="cases-c" d="M238.98 46.44 A32 32 0 0 1 224 72.39 M224 72.39 A32 32 0 0 1 192.02 73.56 M192.02 73.56 A32 32 0 1 1 224 18.17 M224 18.17 A32 32 0 0 1 238.98 46.44 M192.02 73.56 A32 32 0 0 1 209.02 46.44 M209.02 46.44 A32 32 0 0 1 238.98 46.44 M238.98 46.44 A32 32 0 0 1 255.98 73.56 M255.98 73.56 A32 32 0 1 1 192.02 73.56"/>
  <path class="cases-whole" d="M255.98 73.56 A32 32 0 0 1 224 72.39 A32 32 0 0 1 209.02 46.44 A32 32 0 0 1 224 18.17 A32 32 0 1 1 255.98 73.56 Z"/>
  <text class="fig-note" x="162" y="20">A</text>
  <text class="fig-note" x="286" y="20" text-anchor="end">B</text>
  <text class="fig-note" x="184" y="100.32">C</text>
  <text class="fig-note" x="162" y="110">S</text>
  <text class="fig-note" x="193.5" y="41" text-anchor="middle">18</text>
  <text class="fig-note" x="254.5" y="41" text-anchor="middle">14</text>
  <text class="fig-note" x="224" y="94.5" text-anchor="middle">12</text>
  <text class="fig-note cases-on" x="224" y="36" text-anchor="middle">10</text>
  <text class="fig-note" x="204" y="70.5" text-anchor="middle">9</text>
  <text class="fig-note" x="244" y="70.5" text-anchor="middle">7</text>
  <text class="fig-note cases-on" x="224" y="59" text-anchor="middle">10</text>
  <text class="fig-note" x="288" y="110" text-anchor="end">20</text>
  <text class="fig-text" x="154" y="132">A given B</text>
  <text class="fig-note" x="154" y="147">20 / 41 = 0.488</text>
  <path class="cases-part" d="M90.98 198.44 A32 32 0 0 1 76 224.39 A32 32 0 0 1 61.02 198.44 A32 32 0 0 1 90.98 198.44 Z"/>
  <rect class="cases-frame" x="6" y="156" width="140" height="112" rx="4"/>
  <path class="cases-c" d="M90.98 198.44 A32 32 0 0 1 76 224.39 M76 224.39 A32 32 0 0 1 44.02 225.56 M44.02 225.56 A32 32 0 1 1 76 170.17 M76 170.17 A32 32 0 0 1 90.98 198.44 M61.02 198.44 A32 32 0 0 1 76 170.17 M76 170.17 A32 32 0 1 1 107.98 225.56 M44.02 225.56 A32 32 0 0 1 61.02 198.44 M107.98 225.56 A32 32 0 1 1 44.02 225.56"/>
  <path class="cases-whole" d="M107.98 225.56 A32 32 0 0 1 76 224.39 A32 32 0 0 1 61.02 198.44 A32 32 0 0 1 90.98 198.44 A32 32 0 0 1 107.98 225.56 Z"/>
  <text class="fig-note" x="14" y="172">A</text>
  <text class="fig-note" x="138" y="172" text-anchor="end">B</text>
  <text class="fig-note" x="36" y="252.32">C</text>
  <text class="fig-note" x="14" y="262">S</text>
  <text class="fig-note" x="45.5" y="193" text-anchor="middle">18</text>
  <text class="fig-note" x="106.5" y="193" text-anchor="middle">14</text>
  <text class="fig-note" x="76" y="246.5" text-anchor="middle">12</text>
  <text class="fig-note" x="76" y="188" text-anchor="middle">10</text>
  <text class="fig-note" x="56" y="222.5" text-anchor="middle">9</text>
  <text class="fig-note" x="96" y="222.5" text-anchor="middle">7</text>
  <text class="fig-note cases-on" x="76" y="211" text-anchor="middle">10</text>
  <text class="fig-note" x="140" y="262" text-anchor="end">20</text>
  <text class="fig-text" x="6" y="284">A given B and C</text>
  <text class="fig-note" x="6" y="299">10 / 17 = 0.588</text>
  <path class="cases-part" d="M238.98 198.44 A32 32 0 0 1 224 224.39 A32 32 0 0 1 192.02 225.56 A32 32 0 1 1 224 170.17 A32 32 0 0 1 238.98 198.44 Z M154 156 H294 V268 H154 Z"/>
  <rect class="cases-whole" x="154" y="156" width="140" height="112" rx="4"/>
  <path class="cases-c" d="M238.98 198.44 A32 32 0 0 1 224 224.39 M224 224.39 A32 32 0 0 1 192.02 225.56 M192.02 225.56 A32 32 0 1 1 224 170.17 M224 170.17 A32 32 0 0 1 238.98 198.44 M255.98 225.56 A32 32 0 0 1 224 224.39 M224 224.39 A32 32 0 0 1 209.02 198.44 M209.02 198.44 A32 32 0 0 1 224 170.17 M224 170.17 A32 32 0 1 1 255.98 225.56 M192.02 225.56 A32 32 0 0 1 209.02 198.44 M209.02 198.44 A32 32 0 0 1 238.98 198.44 M238.98 198.44 A32 32 0 0 1 255.98 225.56 M255.98 225.56 A32 32 0 1 1 192.02 225.56"/>
  <text class="fig-note cases-on" x="162" y="172">A</text>
  <text class="fig-note cases-on" x="286" y="172" text-anchor="end">B</text>
  <text class="fig-note cases-on" x="184" y="252.32">C</text>
  <text class="fig-note cases-on" x="162" y="262">S</text>
  <text class="fig-note" x="193.5" y="193" text-anchor="middle">18</text>
  <text class="fig-note cases-on" x="254.5" y="193" text-anchor="middle">14</text>
  <text class="fig-note cases-on" x="224" y="246.5" text-anchor="middle">12</text>
  <text class="fig-note" x="224" y="188" text-anchor="middle">10</text>
  <text class="fig-note" x="204" y="222.5" text-anchor="middle">9</text>
  <text class="fig-note cases-on" x="244" y="222.5" text-anchor="middle">7</text>
  <text class="fig-note" x="224" y="211" text-anchor="middle">10</text>
  <text class="fig-note cases-on" x="288" y="262" text-anchor="end">20</text>
  <text class="fig-text" x="154" y="284">not A</text>
  <text class="fig-note" x="154" y="299">53 / 100 = 0.53</text>
</svg>
```
