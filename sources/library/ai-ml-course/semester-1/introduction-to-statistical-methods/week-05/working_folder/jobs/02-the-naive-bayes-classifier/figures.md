## Figures

```html figure=tally
<svg viewBox="0 0 300 160" role="img" aria-label="The 24 emails counted in one grid of word by class. Each cell holds one mark per email, triangles for normal and squares for spam, and its count: Dear 8 normal and 2 spam, Friend 5 and 1, Lunch 3 and 0, Money 1 and 4. The row totals are Dear 10, Friend 6, Lunch 3, Money 5; the column totals are 17 normal and 7 spam, 24 emails in all. The totals are boxed.">
  <style>.tally-tile { fill: var(--surface); stroke: var(--line); } .tally-mark { fill: var(--muted); } .tally-box { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="115" y="16" text-anchor="middle">normal</text>
  <text class="fig-note" x="212" y="16" text-anchor="middle">spam</text>
  <text class="fig-note" x="270" y="16" text-anchor="middle">total</text>
  <text class="fig-note" x="8" y="38">Dear</text>
  <rect class="tally-tile" x="56" y="24" width="118" height="20" rx="3"/>
  <text class="fig-text" x="168" y="38" text-anchor="end">8</text>
  <rect class="tally-tile" x="178" y="24" width="68" height="20" rx="3"/>
  <text class="fig-text" x="240" y="38" text-anchor="end">2</text>
  <text class="fig-text" x="270" y="38" text-anchor="middle">10</text>
  <text class="fig-note" x="8" y="62">Friend</text>
  <rect class="tally-tile" x="56" y="48" width="118" height="20" rx="3"/>
  <text class="fig-text" x="168" y="62" text-anchor="end">5</text>
  <rect class="tally-tile" x="178" y="48" width="68" height="20" rx="3"/>
  <text class="fig-text" x="240" y="62" text-anchor="end">1</text>
  <text class="fig-text" x="270" y="62" text-anchor="middle">6</text>
  <text class="fig-note" x="8" y="86">Lunch</text>
  <rect class="tally-tile" x="56" y="72" width="118" height="20" rx="3"/>
  <text class="fig-text" x="168" y="86" text-anchor="end">3</text>
  <rect class="tally-tile" x="178" y="72" width="68" height="20" rx="3"/>
  <text class="fig-text" x="240" y="86" text-anchor="end">0</text>
  <text class="fig-text" x="270" y="86" text-anchor="middle">3</text>
  <text class="fig-note" x="8" y="110">Money</text>
  <rect class="tally-tile" x="56" y="96" width="118" height="20" rx="3"/>
  <text class="fig-text" x="168" y="110" text-anchor="end">1</text>
  <rect class="tally-tile" x="178" y="96" width="68" height="20" rx="3"/>
  <text class="fig-text" x="240" y="110" text-anchor="end">4</text>
  <text class="fig-text" x="270" y="110" text-anchor="middle">5</text>
  <g data-count="24"><path class="tally-mark" d="M65 30 L69.5 38 L60.5 38 Z" data-item/><path class="tally-mark" d="M76 30 L80.5 38 L71.5 38 Z" data-item/><path class="tally-mark" d="M87 30 L91.5 38 L82.5 38 Z" data-item/><path class="tally-mark" d="M98 30 L102.5 38 L93.5 38 Z" data-item/><path class="tally-mark" d="M109 30 L113.5 38 L104.5 38 Z" data-item/><path class="tally-mark" d="M120 30 L124.5 38 L115.5 38 Z" data-item/><path class="tally-mark" d="M131 30 L135.5 38 L126.5 38 Z" data-item/><path class="tally-mark" d="M142 30 L146.5 38 L137.5 38 Z" data-item/><rect class="tally-mark" x="183.5" y="30.5" width="7" height="7" data-item/><rect class="tally-mark" x="194.5" y="30.5" width="7" height="7" data-item/><path class="tally-mark" d="M65 54 L69.5 62 L60.5 62 Z" data-item/><path class="tally-mark" d="M76 54 L80.5 62 L71.5 62 Z" data-item/><path class="tally-mark" d="M87 54 L91.5 62 L82.5 62 Z" data-item/><path class="tally-mark" d="M98 54 L102.5 62 L93.5 62 Z" data-item/><path class="tally-mark" d="M109 54 L113.5 62 L104.5 62 Z" data-item/><rect class="tally-mark" x="183.5" y="54.5" width="7" height="7" data-item/><path class="tally-mark" d="M65 78 L69.5 86 L60.5 86 Z" data-item/><path class="tally-mark" d="M76 78 L80.5 86 L71.5 86 Z" data-item/><path class="tally-mark" d="M87 78 L91.5 86 L82.5 86 Z" data-item/><path class="tally-mark" d="M65 102 L69.5 110 L60.5 110 Z" data-item/><rect class="tally-mark" x="183.5" y="102.5" width="7" height="7" data-item/><rect class="tally-mark" x="194.5" y="102.5" width="7" height="7" data-item/><rect class="tally-mark" x="205.5" y="102.5" width="7" height="7" data-item/><rect class="tally-mark" x="216.5" y="102.5" width="7" height="7" data-item/></g>
  <rect class="tally-box" x="250" y="20" width="40" height="100" rx="3"/>
  <rect class="tally-box" x="4" y="132" width="292" height="20" rx="3"/>
  <text class="fig-text" x="10" y="146">total</text><text class="fig-text" x="115" y="146" text-anchor="middle">17</text><text class="fig-text" x="212" y="146" text-anchor="middle">7</text><text class="fig-text" x="270" y="146" text-anchor="middle">24</text>
</svg>
```

```html figure=derive
<svg viewBox="0 0 300 278" role="img" aria-label="Four panels, one step each, for P(N given D, F). 1: Bayes' theorem, P(D, F given N) times P(N), over P(D, F). 2: the top is split by conditional independence into P(D given N) times P(F given N) times P(N). 3: the bottom, P(D, F), is written by total probability as P(D, F given N) P(N) plus P(D, F given S) P(S). 4: both terms of the bottom are split the same way, giving P(D given N) P(F given N) P(N) plus P(D given S) P(F given S) P(S). In each panel the part that changed is underlined.">
  <style>.derive-new { fill: var(--accent); } .derive-under { stroke: var(--accent); stroke-width: 1.5; fill: none; } .derive-bar { stroke: var(--fg); stroke-width: 1; fill: none; } .derive-frame { fill: none; stroke: var(--line); }</style>
  <rect class="derive-frame" x="4" y="4" width="292" height="62" rx="3"/>
  <text class="fig-text" x="12" y="18">1  Bayes' theorem for P(N|D,F)</text>
  <text class="fig-text" x="150" y="35" text-anchor="middle">P(D,F|N) P(N)</text>
  <text class="fig-text" x="150" y="57" text-anchor="middle">P(D,F)</text>
  <path class="derive-bar" d="M101.1 43 H198.9"/>
  <rect class="derive-frame" x="4" y="74" width="292" height="62" rx="3"/>
  <text class="fig-text" x="12" y="88">2  top: conditional independence</text>
  <text class="fig-text derive-new" x="150" y="105" text-anchor="middle">P(D|N) P(F|N) P(N)</text>
  <path class="derive-under" d="M90.6 108 H209.4"/>
  <text class="fig-note" x="150" y="127" text-anchor="middle">P(D,F)</text>
  <path class="derive-bar" d="M84.6 113 H215.4"/>
  <rect class="derive-frame" x="4" y="144" width="292" height="62" rx="3"/>
  <text class="fig-text" x="12" y="158">3  bottom: total probability</text>
  <text class="fig-note" x="150" y="175" text-anchor="middle">P(D|N) P(F|N) P(N)</text>
  <text class="fig-text derive-new" x="150" y="197" text-anchor="middle">P(D,F|N) P(N) + P(D,F|S) P(S)</text>
  <path class="derive-under" d="M54.3 200 H245.7"/>
  <path class="derive-bar" d="M48.3 183 H251.7"/>
  <rect class="derive-frame" x="4" y="214" width="292" height="62" rx="3"/>
  <text class="fig-text" x="12" y="228">4  bottom: split both terms</text>
  <text class="fig-note" x="150" y="245" text-anchor="middle">P(D|N) P(F|N) P(N)</text>
  <text class="fig-text derive-new" x="150" y="267" text-anchor="middle">P(D|N)P(F|N)P(N) + P(D|S)P(F|S)P(S)</text>
  <path class="derive-under" d="M34.5 270 H265.5"/>
  <path class="derive-bar" d="M28.5 253 H271.5"/>
</svg>
```

```html figure=shares
<svg viewBox="0 0 300 186" role="img" aria-label="Two copies of the frequency table side by side. Left, the counts: Dear 8 normal and 2 spam, Friend 5 and 1, Lunch 3 and 0, Money 1 and 4, totals 17 and 7. Right, each count divided by its column total: Dear 8/17 and 2/7, Friend 5/17 and 1/7, Lunch 3/17 and 0/7, Money 1/17 and 4/7; the total row divided by 24 gives 17/24 and 7/24. The Dear and Friend rows and the total row on the right are boxed: these six numbers are the ones the email needs. Lunch and Money are greyed, as the email does not hold them.">
  <style>.shares-box { fill: none; stroke: var(--accent); stroke-width: 1.5; } .shares-rule { stroke: var(--line); fill: none; }</style>
  <text class="fig-text" x="116" y="16" text-anchor="middle">counts</text>
  <text class="fig-text" x="230" y="16" text-anchor="middle">shares</text>
  <text class="fig-note" x="96" y="36" text-anchor="middle">normal</text>
  <text class="fig-note" x="136" y="36" text-anchor="middle">spam</text>
  <text class="fig-note" x="204" y="36" text-anchor="middle">normal</text>
  <text class="fig-note" x="256" y="36" text-anchor="middle">spam</text>
  <text class="fig-text" x="8" y="56">Dear</text>
  <text class="fig-note" x="96" y="56" text-anchor="middle">8</text><text class="fig-note" x="136" y="56" text-anchor="middle">2</text>
  <text class="fig-text" x="204" y="56" text-anchor="middle">8/17</text><text class="fig-text" x="256" y="56" text-anchor="middle">2/7</text>
  <text class="fig-text" x="8" y="74">Friend</text>
  <text class="fig-note" x="96" y="74" text-anchor="middle">5</text><text class="fig-note" x="136" y="74" text-anchor="middle">1</text>
  <text class="fig-text" x="204" y="74" text-anchor="middle">5/17</text><text class="fig-text" x="256" y="74" text-anchor="middle">1/7</text>
  <text class="fig-note" x="8" y="92">Lunch</text>
  <text class="fig-note" x="96" y="92" text-anchor="middle">3</text><text class="fig-note" x="136" y="92" text-anchor="middle">0</text>
  <text class="fig-note" x="204" y="92" text-anchor="middle">3/17</text><text class="fig-note" x="256" y="92" text-anchor="middle">0/7</text>
  <text class="fig-note" x="8" y="110">Money</text>
  <text class="fig-note" x="96" y="110" text-anchor="middle">1</text><text class="fig-note" x="136" y="110" text-anchor="middle">4</text>
  <text class="fig-note" x="204" y="110" text-anchor="middle">1/17</text><text class="fig-note" x="256" y="110" text-anchor="middle">4/7</text>
  <path class="shares-rule" d="M8 118 H292"/>
  <text class="fig-text" x="8" y="136">total</text><text class="fig-note" x="96" y="136" text-anchor="middle">17</text><text class="fig-note" x="136" y="136" text-anchor="middle">7</text>
  <text class="fig-text" x="204" y="136" text-anchor="middle">17/24</text><text class="fig-text" x="256" y="136" text-anchor="middle">7/24</text>
  <rect class="shares-box" x="176" y="42" width="112" height="38" rx="3"/>
  <rect class="shares-box" x="176" y="122" width="112" height="20" rx="3"/>
  <text class="fig-note" x="8" y="164">Lunch, Money: not in the email</text>
  <text class="fig-note" x="8" y="178">shares: count over column total</text>
</svg>
```

```html figure=answer
<svg viewBox="0 0 300 186" role="img" aria-label="Two panels on the same scale from 0 to 1. Panel 1, the two numerators: normal 0.0980 and spam 0.0119, both short bars; together they make 0.1099. Panel 2, each divided by 0.1099: normal 0.892 and spam 0.108. Dividing makes both bars longer by the same factor, so normal stays the longer one.">
  <style>.answer-n { fill: var(--accent); } .answer-s { fill: var(--muted); } .answer-axis { stroke: var(--muted); fill: none; } .answer-brace { stroke: var(--fg); fill: none; }</style>
  <text class="fig-text" x="8" y="16">1  the two numerators</text>
  <text class="fig-text" x="8" y="36">normal</text>
  <rect class="answer-n" x="56" y="26" width="19.6" height="12" data-value="0.0980" data-dim="w"/>
  <text class="fig-text" x="81.6" y="36">0.0980</text>
  <text class="fig-note" x="8" y="56">spam</text>
  <rect class="answer-s" x="56" y="46" width="2.38" height="12" data-value="0.0119" data-dim="w"/>
  <text class="fig-note" x="64.4" y="56">0.0119</text>
  <path class="answer-axis" d="M56 68 H256"/>
  <path class="answer-axis" d="M56 68 V72"/>
  <text class="fig-note" x="56" y="83" text-anchor="middle">0</text>
  <path class="answer-axis" d="M156 68 V72"/>
  <text class="fig-note" x="156" y="83" text-anchor="middle">0.5</text>
  <path class="answer-axis" d="M256 68 V72"/>
  <text class="fig-note" x="256" y="83" text-anchor="middle">1</text>
  <text class="fig-text" x="8" y="104">2  each divided by 0.1099</text>
  <text class="fig-text" x="8" y="124">normal</text>
  <rect class="answer-n" x="56" y="114" width="178.34" height="12" data-value="0.8917" data-dim="w"/>
  <text class="fig-text" x="240.3" y="124">0.892</text>
  <text class="fig-note" x="8" y="144">spam</text>
  <rect class="answer-s" x="56" y="134" width="21.66" height="12" data-value="0.1083" data-dim="w"/>
  <text class="fig-note" x="83.7" y="144">0.108</text>
  <path class="answer-axis" d="M56 156 H256"/>
  <path class="answer-axis" d="M56 156 V160"/>
  <text class="fig-note" x="56" y="171" text-anchor="middle">0</text>
  <path class="answer-axis" d="M156 156 V160"/>
  <text class="fig-note" x="156" y="171" text-anchor="middle">0.5</text>
  <path class="answer-axis" d="M256 156 V160"/>
  <text class="fig-note" x="256" y="171" text-anchor="middle">1</text>
</svg>
```

```html figure=factors
<svg viewBox="0 0 300 232" role="img" aria-label="For each number that goes into the two scores, a pair of bars on one scale from 0 to 1, S1 above S2. Prior: 4/8 and 4/8. Green: 2/4 and 1/4. 2 legs: 1/4 and 4/4. Tall: 1/4 and 2/4. Not smelly: 1/4 and 3/4. Only green favours S1; the other three features favour S2. Multiplied together the scores are 1/256 for S1 and 12/256 for S2.">
  <style>.factors-one { fill: var(--muted); } .factors-two { fill: var(--accent); } .factors-rule { stroke: var(--line); fill: none; }</style>
  <text class="fig-text" x="8" y="27">prior</text>
  <text class="fig-note" x="86" y="19">S1</text>
  <rect class="factors-one" x="108" y="10" width="70" height="11" data-value="0.5" data-dim="w"/>
  <text class="fig-text" x="185" y="19">4/8</text>
  <text class="fig-note" x="86" y="35">S2</text>
  <rect class="factors-two" x="108" y="26" width="70" height="11" data-value="0.5" data-dim="w"/>
  <text class="fig-text" x="185" y="35">4/8</text>
  <text class="fig-text" x="8" y="65">green</text>
  <text class="fig-note" x="86" y="57">S1</text>
  <rect class="factors-one" x="108" y="48" width="70" height="11" data-value="0.5" data-dim="w"/>
  <text class="fig-text" x="185" y="57">2/4</text>
  <text class="fig-note" x="86" y="73">S2</text>
  <rect class="factors-two" x="108" y="64" width="35" height="11" data-value="0.25" data-dim="w"/>
  <text class="fig-text" x="150" y="73">1/4</text>
  <text class="fig-text" x="8" y="103">2 legs</text>
  <text class="fig-note" x="86" y="95">S1</text>
  <rect class="factors-one" x="108" y="86" width="35" height="11" data-value="0.25" data-dim="w"/>
  <text class="fig-text" x="150" y="95">1/4</text>
  <text class="fig-note" x="86" y="111">S2</text>
  <rect class="factors-two" x="108" y="102" width="140" height="11" data-value="1" data-dim="w"/>
  <text class="fig-text" x="255" y="111">4/4</text>
  <text class="fig-text" x="8" y="141">tall</text>
  <text class="fig-note" x="86" y="133">S1</text>
  <rect class="factors-one" x="108" y="124" width="35" height="11" data-value="0.25" data-dim="w"/>
  <text class="fig-text" x="150" y="133">1/4</text>
  <text class="fig-note" x="86" y="149">S2</text>
  <rect class="factors-two" x="108" y="140" width="70" height="11" data-value="0.5" data-dim="w"/>
  <text class="fig-text" x="185" y="149">2/4</text>
  <text class="fig-text" x="8" y="179">not smelly</text>
  <text class="fig-note" x="86" y="171">S1</text>
  <rect class="factors-one" x="108" y="162" width="35" height="11" data-value="0.25" data-dim="w"/>
  <text class="fig-text" x="150" y="171">1/4</text>
  <text class="fig-note" x="86" y="187">S2</text>
  <rect class="factors-two" x="108" y="178" width="105" height="11" data-value="0.75" data-dim="w"/>
  <text class="fig-text" x="220" y="187">3/4</text>
  <path class="factors-rule" d="M8 198 H292"/>
  <text class="fig-text" x="8" y="218">multiplied</text>
  <text class="fig-note" x="86" y="218">S1</text><text class="fig-text" x="108" y="218">1/256</text>
  <text class="fig-note" x="178" y="218">S2</text><text class="fig-text" x="200" y="218">12/256</text>
</svg>
```
