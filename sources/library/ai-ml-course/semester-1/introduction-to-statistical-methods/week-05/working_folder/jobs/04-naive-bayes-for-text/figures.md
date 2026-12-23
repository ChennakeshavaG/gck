## Figures

```html figure=data
<svg viewBox="0 0 300 196" role="img" aria-label="Five training sentences, each with its class. A great game: Sports. The election was over: Not Sports. Very clean match: Sports. A clean but forgettable game: Sports. It was a close election: Not Sports. Below them, the new sentence, A very close game, whose class is unknown.">
  <style>.data-mark { fill: var(--muted); } .data-new { fill: none; stroke: var(--accent); stroke-width: 1.5; } .data-acc { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="16">training data</text>
  <rect class="data-mark" x="10.5" y="31.5" width="7" height="7"/>
  <text class="fig-note" x="26" y="40">A great game</text>
  <text class="fig-note" x="292" y="40" text-anchor="end">Sports</text>
  <path class="data-mark" d="M14 53 L18.5 61 L9.5 61 Z"/>
  <text class="fig-note" x="26" y="62">The election was over</text>
  <text class="fig-note" x="292" y="62" text-anchor="end">Not Sports</text>
  <rect class="data-mark" x="10.5" y="75.5" width="7" height="7"/>
  <text class="fig-note" x="26" y="84">Very clean match</text>
  <text class="fig-note" x="292" y="84" text-anchor="end">Sports</text>
  <rect class="data-mark" x="10.5" y="97.5" width="7" height="7"/>
  <text class="fig-note" x="26" y="106">A clean but forgettable game</text>
  <text class="fig-note" x="292" y="106" text-anchor="end">Sports</text>
  <path class="data-mark" d="M14 119 L18.5 127 L9.5 127 Z"/>
  <text class="fig-note" x="26" y="128">It was a close election</text>
  <text class="fig-note" x="292" y="128" text-anchor="end">Not Sports</text>
  <path class="fig-line" d="M8 144 H292"/>
  <text class="fig-text" x="8" y="164">new sentence</text>
  <circle class="data-new" cx="14" cy="184" r="4"/>
  <text class="fig-text" x="26" y="188">A very close game</text>
  <text class="fig-text data-acc" x="292" y="188" text-anchor="end">?</text>
</svg>
```

```html figure=count
<svg viewBox="0 0 300 226" role="img" aria-label="The training sentences of each class, with the word a underlined and two counts per sentence: how many a's, and how many words. Sports: A great game, 1 and 3; Very clean match, 0 and 3; A clean but forgettable game, 1 and 5; totals 2 and 11. Not Sports: The election was over, 0 and 4; It was a close election, 1 and 5; totals 1 and 9.">
  <style>.count-mark { fill: var(--muted); } .count-acc { fill: var(--accent); } .count-under { stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">Sports</text>
  <text class="fig-note" x="232" y="16" text-anchor="middle">a</text>
  <text class="fig-note" x="272" y="16" text-anchor="middle">words</text>
  <path class="fig-line" d="M8 22 H292"/>
  <rect class="count-mark" x="10.5" y="31.5" width="7" height="7"/>
  <text class="fig-note" x="26" y="40"><tspan class="count-acc">A</tspan> great game</text>
  <path class="count-under" d="M26.0 43 H32.6"/>
  <text class="fig-note" x="232" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="272" y="40" text-anchor="middle">3</text>
  <rect class="count-mark" x="10.5" y="53.5" width="7" height="7"/>
  <text class="fig-note" x="26" y="62">Very clean match</text>
  <text class="fig-note" x="232" y="62" text-anchor="middle">0</text>
  <text class="fig-note" x="272" y="62" text-anchor="middle">3</text>
  <rect class="count-mark" x="10.5" y="75.5" width="7" height="7"/>
  <text class="fig-note" x="26" y="84"><tspan class="count-acc">A</tspan> clean but forgettable game</text>
  <path class="count-under" d="M26.0 87 H32.6"/>
  <text class="fig-note" x="232" y="84" text-anchor="middle">1</text>
  <text class="fig-note" x="272" y="84" text-anchor="middle">5</text>
  <path class="fig-line" d="M8 94 H292"/>
  <text class="fig-note" x="26" y="110">total</text>
  <text class="fig-text count-acc" x="232" y="110" text-anchor="middle">2</text>
  <text class="fig-text" x="272" y="110" text-anchor="middle">11</text>
  <text class="fig-text" x="8" y="144">Not Sports</text>
  <text class="fig-note" x="232" y="144" text-anchor="middle">a</text>
  <text class="fig-note" x="272" y="144" text-anchor="middle">words</text>
  <path class="fig-line" d="M8 150 H292"/>
  <path class="count-mark" d="M14 159 L18.5 167 L9.5 167 Z"/>
  <text class="fig-note" x="26" y="168">The election was over</text>
  <text class="fig-note" x="232" y="168" text-anchor="middle">0</text>
  <text class="fig-note" x="272" y="168" text-anchor="middle">4</text>
  <path class="count-mark" d="M14 181 L18.5 189 L9.5 189 Z"/>
  <text class="fig-note" x="26" y="190">It was <tspan class="count-acc">a</tspan> close election</text>
  <path class="count-under" d="M72.2 193 H78.8"/>
  <text class="fig-note" x="232" y="190" text-anchor="middle">1</text>
  <text class="fig-note" x="272" y="190" text-anchor="middle">5</text>
  <path class="fig-line" d="M8 200 H292"/>
  <text class="fig-note" x="26" y="216">total</text>
  <text class="fig-text count-acc" x="232" y="216" text-anchor="middle">1</text>
  <text class="fig-text" x="272" y="216" text-anchor="middle">9</text>
</svg>
```

```html figure=vocab
<svg viewBox="0 0 300 206" role="img" aria-label="The five training sentences. Reading in order, each word is underlined and numbered the first time it appears, 1 to 14: a, great, game, the, election, was, over, very, clean, match, but, forgettable, it, close. Repeats are left grey and unnumbered: a, clean and game in the fourth sentence, was, a and election in the fifth. The vocabulary has 14 words, so T is 14.">
  <style>.vocab-mark { fill: var(--muted); } .vocab-new { fill: var(--fg); } .vocab-num { fill: var(--accent); } .vocab-under { stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="vocab-mark" x="10.5" y="21.5" width="7" height="7"/>
  <text class="fig-note" x="26" y="30"><tspan class="vocab-new">A</tspan> <tspan class="vocab-new">great</tspan> <tspan class="vocab-new">game</tspan></text>
  <path class="vocab-under" d="M26.0 33 H32.6"/>
  <text class="fig-note vocab-num" x="29.3" y="17" text-anchor="middle">1</text>
  <path class="vocab-under" d="M39.2 33 H72.2"/>
  <text class="fig-note vocab-num" x="55.7" y="17" text-anchor="middle">2</text>
  <path class="vocab-under" d="M78.8 33 H105.2"/>
  <text class="fig-note vocab-num" x="92.0" y="17" text-anchor="middle">3</text>
  <path class="vocab-mark" d="M14 55 L18.5 63 L9.5 63 Z"/>
  <text class="fig-note" x="26" y="64"><tspan class="vocab-new">The</tspan> <tspan class="vocab-new">election</tspan> <tspan class="vocab-new">was</tspan> <tspan class="vocab-new">over</tspan></text>
  <path class="vocab-under" d="M26.0 67 H45.8"/>
  <text class="fig-note vocab-num" x="35.9" y="51" text-anchor="middle">4</text>
  <path class="vocab-under" d="M52.4 67 H105.2"/>
  <text class="fig-note vocab-num" x="78.8" y="51" text-anchor="middle">5</text>
  <path class="vocab-under" d="M111.8 67 H131.6"/>
  <text class="fig-note vocab-num" x="121.7" y="51" text-anchor="middle">6</text>
  <path class="vocab-under" d="M138.2 67 H164.6"/>
  <text class="fig-note vocab-num" x="151.4" y="51" text-anchor="middle">7</text>
  <rect class="vocab-mark" x="10.5" y="89.5" width="7" height="7"/>
  <text class="fig-note" x="26" y="98"><tspan class="vocab-new">Very</tspan> <tspan class="vocab-new">clean</tspan> <tspan class="vocab-new">match</tspan></text>
  <path class="vocab-under" d="M26.0 101 H52.4"/>
  <text class="fig-note vocab-num" x="39.2" y="85" text-anchor="middle">8</text>
  <path class="vocab-under" d="M59.0 101 H92.0"/>
  <text class="fig-note vocab-num" x="75.5" y="85" text-anchor="middle">9</text>
  <path class="vocab-under" d="M98.6 101 H131.6"/>
  <text class="fig-note vocab-num" x="115.1" y="85" text-anchor="middle">10</text>
  <rect class="vocab-mark" x="10.5" y="123.5" width="7" height="7"/>
  <text class="fig-note" x="26" y="132">A clean <tspan class="vocab-new">but</tspan> <tspan class="vocab-new">forgettable</tspan> game</text>
  <path class="vocab-under" d="M78.8 135 H98.6"/>
  <text class="fig-note vocab-num" x="88.7" y="119" text-anchor="middle">11</text>
  <path class="vocab-under" d="M105.2 135 H177.8"/>
  <text class="fig-note vocab-num" x="141.5" y="119" text-anchor="middle">12</text>
  <path class="vocab-mark" d="M14 157 L18.5 165 L9.5 165 Z"/>
  <text class="fig-note" x="26" y="166"><tspan class="vocab-new">It</tspan> was a <tspan class="vocab-new">close</tspan> election</text>
  <path class="vocab-under" d="M26.0 169 H39.2"/>
  <text class="fig-note vocab-num" x="32.6" y="153" text-anchor="middle">13</text>
  <path class="vocab-under" d="M85.4 169 H118.4"/>
  <text class="fig-note vocab-num" x="101.9" y="153" text-anchor="middle">14</text>
  <path class="fig-line" d="M8 182 H292"/>
  <text class="fig-text" x="8" y="200">14 words: T = 14</text>
</svg>
```

```html figure=oneword
<svg viewBox="0 0 300 300" role="img" aria-label="P(a given Sports) in three steps. Step 1, the formula: N sub ic plus 1 over N sub c plus T, where N sub ic is the number of a's in Sports, the plus 1 adds one, N sub c is the number of Sports words and T is the vocabulary size. Step 2, the counts: 2 plus 1 over 11 plus 14. Step 3: 3 over 25, which is 0.12.">
  <style>.oneword-acc { fill: var(--accent); } .oneword-bar { stroke: var(--fg); stroke-width: 1; }</style>
  <text class="fig-text" x="8" y="16">step 1: formula</text>
  <text class="fig-note" x="8" y="76">P(a | Sports) =</text>
  <text class="fig-text" x="173" y="66" text-anchor="middle">N<tspan dy="3">ic</tspan><tspan dy="-3"></tspan> + 1</text>
  <path class="oneword-bar" d="M145.9 72 H200.1"/>
  <text class="fig-text" x="173" y="87" text-anchor="middle">N<tspan dy="3">c</tspan><tspan dy="-3"></tspan> + T</text>
  <text class="fig-note" x="112" y="38" text-anchor="middle">a in Sports</text>
  <path class="fig-line" d="M124 42 L159.8 54"/>
  <text class="fig-note" x="244" y="38" text-anchor="middle">add one</text>
  <path class="fig-line" d="M236 42 L196.8 54"/>
  <text class="fig-note" x="104" y="116" text-anchor="middle">Sports words</text>
  <path class="fig-line" d="M122 105 L157.8 94"/>
  <text class="fig-note" x="244" y="116" text-anchor="middle">vocabulary</text>
  <path class="fig-line" d="M234 105 L193.5 94"/>
  <text class="fig-text" x="8" y="150">step 2: counts</text>
  <text class="fig-note" x="8" y="196">P(a | Sports) =</text>
  <text class="fig-text oneword-acc" x="173" y="186" text-anchor="middle">2 + 1</text>
  <path class="oneword-bar" d="M145.9 192 H200.1"/>
  <text class="fig-text oneword-acc" x="173" y="207" text-anchor="middle">11 + 14</text>
  <text class="fig-text" x="8" y="244">step 3: result</text>
  <text class="fig-note" x="8" y="282">P(a | Sports) =</text>
  <text class="fig-text" x="130" y="272" text-anchor="middle">3</text>
  <path class="oneword-bar" d="M119.4 278 H140.6"/>
  <text class="fig-text" x="130" y="293" text-anchor="middle">25</text>
  <text class="fig-text oneword-acc" x="150" y="282">= 0.12</text>
</svg>
```

```html figure=tables
<svg viewBox="0 0 300 164" role="img" aria-label="P(word given class) for a, very, close and game, before and after smoothing. Before: Sports 2/11, 1/11, 0/11, 2/11; Not Sports 1/9, 0/9, 1/9, 0/9. After, with T = 14: Sports 3/25, 2/25, 1/25, 3/25; Not Sports 2/23, 1/23, 2/23, 1/23. The three zero cells and the cells they become are boxed. Before smoothing both products are 0; after, both are above 0.">
  <style>.tables-box { fill: none; stroke: var(--accent); stroke-width: 1.5; } .tables-acc { fill: var(--accent); }</style>
  <text class="fig-text" x="125" y="16" text-anchor="middle">before</text>
  <text class="fig-text" x="239" y="16" text-anchor="middle">after</text>
  <path class="fig-line" d="M78 22 H172 M192 22 H286"/>
  <text class="fig-note" x="100" y="38" text-anchor="middle">S</text>
  <text class="fig-note" x="150" y="38" text-anchor="middle">NS</text>
  <text class="fig-note" x="214" y="38" text-anchor="middle">S</text>
  <text class="fig-note" x="264" y="38" text-anchor="middle">NS</text>
  <text class="fig-note" x="8" y="38">word</text>
  <path class="fig-line" d="M8 44 H292"/>
  <text class="fig-note" x="8" y="62">a</text>
  <text class="fig-note" x="100" y="62" text-anchor="middle">2/11</text>
  <text class="fig-note" x="150" y="62" text-anchor="middle">1/9</text>
  <text class="fig-note" x="214" y="62" text-anchor="middle">3/25</text>
  <text class="fig-note" x="264" y="62" text-anchor="middle">2/23</text>
  <text class="fig-note" x="8" y="84">very</text>
  <text class="fig-note" x="100" y="84" text-anchor="middle">1/11</text>
  <rect class="tables-box" x="130" y="71" width="40" height="18" rx="3"/>
  <text class="fig-text" x="150" y="84" text-anchor="middle">0/9</text>
  <text class="fig-note" x="214" y="84" text-anchor="middle">2/25</text>
  <rect class="tables-box" x="244" y="71" width="40" height="18" rx="3"/>
  <text class="fig-text" x="264" y="84" text-anchor="middle">1/23</text>
  <text class="fig-note" x="8" y="106">close</text>
  <rect class="tables-box" x="80" y="93" width="40" height="18" rx="3"/>
  <text class="fig-text" x="100" y="106" text-anchor="middle">0/11</text>
  <text class="fig-note" x="150" y="106" text-anchor="middle">1/9</text>
  <rect class="tables-box" x="194" y="93" width="40" height="18" rx="3"/>
  <text class="fig-text" x="214" y="106" text-anchor="middle">1/25</text>
  <text class="fig-note" x="264" y="106" text-anchor="middle">2/23</text>
  <text class="fig-note" x="8" y="128">game</text>
  <text class="fig-note" x="100" y="128" text-anchor="middle">2/11</text>
  <rect class="tables-box" x="130" y="115" width="40" height="18" rx="3"/>
  <text class="fig-text" x="150" y="128" text-anchor="middle">0/9</text>
  <text class="fig-note" x="214" y="128" text-anchor="middle">3/25</text>
  <rect class="tables-box" x="244" y="115" width="40" height="18" rx="3"/>
  <text class="fig-text" x="264" y="128" text-anchor="middle">1/23</text>
  <path class="fig-line" d="M8 138 H292"/>
  <text class="fig-note" x="8" y="156">product</text>
  <text class="fig-text tables-acc" x="100" y="156" text-anchor="middle">0</text>
  <text class="fig-text tables-acc" x="150" y="156" text-anchor="middle">0</text>
  <text class="fig-text" x="214" y="156" text-anchor="middle">&gt; 0</text>
  <text class="fig-text" x="264" y="156" text-anchor="middle">&gt; 0</text>
</svg>
```

```html figure=bars
<svg viewBox="0 0 300 168" role="img" aria-label="Two pairs of bars. The numerators, in units of 10 to the power minus 5: Sports 2.76, Not Sports 0.572. Divided by their sum, the posteriors: Sports 0.83, Not Sports 0.17. Sports is longer in both.">
  <style>.bars-hi { fill: var(--accent); } .bars-lo { fill: var(--muted); } .bars-mark { fill: var(--muted); }</style>
  <text class="fig-text" x="8" y="16">numerators × 10<tspan dy="-4">−5</tspan></text>
  <rect class="bars-mark" x="10.5" y="33.5" width="7" height="7"/>
  <text class="fig-note" x="26" y="40">Sports</text>
  <rect class="bars-hi" x="100" y="28" width="152.1" height="16" data-value="2.7648" data-dim="w"/>
  <text class="fig-text" x="258.1" y="40">2.76</text>
  <path class="bars-mark" d="M14 57 L18.5 65 L9.5 65 Z"/>
  <text class="fig-note" x="26" y="64">Not Sports</text>
  <rect class="bars-lo" x="100" y="52" width="31.4" height="16" data-value="0.57175" data-dim="w"/>
  <text class="fig-text" x="137.4" y="64">0.572</text>
  <path class="fig-line" d="M100 22 V76"/>
  <text class="fig-text" x="8" y="100">posteriors</text>
  <rect class="bars-mark" x="10.5" y="117.5" width="7" height="7"/>
  <text class="fig-note" x="26" y="124">Sports</text>
  <rect class="bars-hi" x="100" y="112" width="140.9" height="16"/>
  <text class="fig-text" x="246.9" y="124">0.83</text>
  <path class="bars-mark" d="M14 141 L18.5 149 L9.5 149 Z"/>
  <text class="fig-note" x="26" y="148">Not Sports</text>
  <rect class="bars-lo" x="100" y="136" width="29.1" height="16"/>
  <text class="fig-text" x="135.1" y="148">0.17</text>
  <path class="fig-line" d="M100 106 V160"/>
</svg>
```

