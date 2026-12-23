## Figures

```html figure=overview
<svg viewBox="0 0 300 184" role="img" aria-label="Four boxes from top to bottom joined by arrows: a K by K confusion matrix that counts all classes; fold per class, giving K two-class tables; per-class scores, precision, recall and F1 for each class; and, highlighted, an average, macro or weighted, giving one number.">
  <defs><marker id="overview-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="overview-b0" x="8.5" y="8.5" width="140" height="28" rx="6"/>
  <text class="fig-text" x="78.5" y="26.5" text-anchor="middle">K by K matrix</text>
  <text class="fig-note" x="160" y="26.5">counts all classes</text>
  <path class="fig-line" d="M78.5 36.5 V54.5" marker-end="url(#overview-arrow)" data-to="overview-b1"/>
  <rect class="fig-box" id="overview-b1" x="8.5" y="54.5" width="140" height="28" rx="6"/>
  <text class="fig-text" x="78.5" y="72.5" text-anchor="middle">fold per class</text>
  <text class="fig-note" x="160" y="72.5">K two-class tables</text>
  <path class="fig-line" d="M78.5 82.5 V100.5" marker-end="url(#overview-arrow)" data-to="overview-b2"/>
  <rect class="fig-box" id="overview-b2" x="8.5" y="100.5" width="140" height="28" rx="6"/>
  <text class="fig-text" x="78.5" y="118.5" text-anchor="middle">per-class scores</text>
  <text class="fig-note" x="160" y="118.5">P, R and F1 each</text>
  <path class="fig-line" d="M78.5 128.5 V146.5" marker-end="url(#overview-arrow)" data-to="overview-b3"/>
  <rect class="fig-box fig-focus" id="overview-b3" x="8.5" y="146.5" width="140" height="28" rx="6"/>
  <text class="fig-text" x="78.5" y="164.5" text-anchor="middle">average</text>
  <text class="fig-note" x="160" y="164.5">macro or weighted</text>
</svg>
```

```html figure=matrix
<svg viewBox="0 0 300 200" role="img" aria-label="A three by three confusion matrix. Rows are the actual class, columns the predicted class. Row 1: 45, 3, 2. Row 2: 5, 38, 7. Row 3: 2, 4, 44. Each row sums to 50. The columns sum to 52, 45 and 53, and all cells to 150. The diagonal, 45, 38 and 44, is shaded: 127 correct answers.">
  <style>.matrix-ok { fill: var(--accent); fill-opacity: 0.18; }</style>
  <text class="fig-note" x="154" y="14" text-anchor="middle">predicted class</text>
  <text class="fig-note" x="8" y="34">actual</text>
  <text class="fig-note" x="102" y="34" text-anchor="middle">1</text>
  <text class="fig-note" x="154" y="34" text-anchor="middle">2</text>
  <text class="fig-note" x="206" y="34" text-anchor="middle">3</text>
  <text class="fig-note" x="258" y="34" text-anchor="middle">sum</text>
  <rect class="matrix-ok" x="76" y="42" width="52" height="32"/>
  <rect class="matrix-ok" x="128" y="74" width="52" height="32"/>
  <rect class="matrix-ok" x="180" y="106" width="52" height="32"/>
  <rect class="fig-line" x="76.5" y="42.5" width="156" height="96"/>
  <path class="fig-line" d="M128.5 42 V138 M180.5 42 V138 M76 74.5 H232 M76 106.5 H232"/>
  <text class="fig-note" x="8" y="62">class 1</text>
  <text class="fig-text" x="102" y="62" text-anchor="middle">45</text>
  <text class="fig-note" x="154" y="62" text-anchor="middle">3</text>
  <text class="fig-note" x="206" y="62" text-anchor="middle">2</text>
  <text class="fig-note" x="258" y="62" text-anchor="middle">50</text>
  <text class="fig-note" x="8" y="94">class 2</text>
  <text class="fig-note" x="102" y="94" text-anchor="middle">5</text>
  <text class="fig-text" x="154" y="94" text-anchor="middle">38</text>
  <text class="fig-note" x="206" y="94" text-anchor="middle">7</text>
  <text class="fig-note" x="258" y="94" text-anchor="middle">50</text>
  <text class="fig-note" x="8" y="126">class 3</text>
  <text class="fig-note" x="102" y="126" text-anchor="middle">2</text>
  <text class="fig-note" x="154" y="126" text-anchor="middle">4</text>
  <text class="fig-text" x="206" y="126" text-anchor="middle">44</text>
  <text class="fig-note" x="258" y="126" text-anchor="middle">50</text>
  <text class="fig-note" x="8" y="158">sum</text>
  <text class="fig-note" x="102" y="158" text-anchor="middle">52</text>
  <text class="fig-note" x="154" y="158" text-anchor="middle">45</text>
  <text class="fig-note" x="206" y="158" text-anchor="middle">53</text>
  <text class="fig-note" x="258" y="158" text-anchor="middle">150</text>
  <text class="fig-text" x="8" y="192">shaded: correct, 127 of 150</text>
</svg>
```

```html figure=fold
<svg viewBox="0 0 300 292" role="img" aria-label="The three by three matrix drawn three times, once for each class, each folded into a two by two table of that class against the rest. Class 1: TP 45, FN 5, FP 7, TN 93. Class 2: TP 38, FN 12, FP 7, TN 93. Class 3: TP 44, FN 6, FP 9, TN 91. In each small matrix the class's row and column are tinted and the cell where they cross, its true positives, is darker.">
  <style>.fold-band { fill: var(--accent); fill-opacity: 0.12; } .fold-tp { fill: var(--accent); fill-opacity: 0.35; }</style>
  <defs><marker id="fold-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="14">class 1</text>
  <rect class="fold-tp" x="16" y="24" width="24" height="20"/>
  <rect class="fold-band" x="40" y="24" width="24" height="20"/>
  <rect class="fold-band" x="64" y="24" width="24" height="20"/>
  <rect class="fold-band" x="16" y="44" width="24" height="20"/>
  <rect class="fold-band" x="16" y="64" width="24" height="20"/>
  <rect class="fig-line" x="16.5" y="24.5" width="72" height="60"/>
  <path class="fig-line" d="M40.5 24 V84 M64.5 24 V84 M16 44.5 H88 M16 64.5 H88"/>
  <text class="fig-text" x="28" y="38" text-anchor="middle">45</text>
  <text class="fig-text" x="52" y="38" text-anchor="middle">3</text>
  <text class="fig-text" x="76" y="38" text-anchor="middle">2</text>
  <text class="fig-text" x="28" y="58" text-anchor="middle">5</text>
  <text class="fig-note" x="52" y="58" text-anchor="middle">38</text>
  <text class="fig-note" x="76" y="58" text-anchor="middle">7</text>
  <text class="fig-text" x="28" y="78" text-anchor="middle">2</text>
  <text class="fig-note" x="52" y="78" text-anchor="middle">4</text>
  <text class="fig-note" x="76" y="78" text-anchor="middle">44</text>
  <path class="fig-line" d="M96 54.5 H160" marker-end="url(#fold-arrow)"/>
  <rect class="fold-tp" x="166" y="30" width="60" height="26"/>
  <rect class="fold-band" x="226" y="30" width="60" height="26"/>
  <rect class="fold-band" x="166" y="56" width="60" height="26"/>
  <rect class="fig-line" x="166.5" y="30.5" width="120" height="52"/>
  <path class="fig-line" d="M226.5 30 V82 M166 56.5 H286"/>
  <text class="fig-text" x="196" y="47" text-anchor="middle">TP 45</text>
  <text class="fig-text" x="256" y="47" text-anchor="middle">FN 5</text>
  <text class="fig-text" x="196" y="73" text-anchor="middle">FP 7</text>
  <text class="fig-note" x="256" y="73" text-anchor="middle">TN 93</text>
  <text class="fig-text" x="8" y="114">class 2</text>
  <rect class="fold-band" x="40" y="124" width="24" height="20"/>
  <rect class="fold-band" x="16" y="144" width="24" height="20"/>
  <rect class="fold-tp" x="40" y="144" width="24" height="20"/>
  <rect class="fold-band" x="64" y="144" width="24" height="20"/>
  <rect class="fold-band" x="40" y="164" width="24" height="20"/>
  <rect class="fig-line" x="16.5" y="124.5" width="72" height="60"/>
  <path class="fig-line" d="M40.5 124 V184 M64.5 124 V184 M16 144.5 H88 M16 164.5 H88"/>
  <text class="fig-note" x="28" y="138" text-anchor="middle">45</text>
  <text class="fig-text" x="52" y="138" text-anchor="middle">3</text>
  <text class="fig-note" x="76" y="138" text-anchor="middle">2</text>
  <text class="fig-text" x="28" y="158" text-anchor="middle">5</text>
  <text class="fig-text" x="52" y="158" text-anchor="middle">38</text>
  <text class="fig-text" x="76" y="158" text-anchor="middle">7</text>
  <text class="fig-note" x="28" y="178" text-anchor="middle">2</text>
  <text class="fig-text" x="52" y="178" text-anchor="middle">4</text>
  <text class="fig-note" x="76" y="178" text-anchor="middle">44</text>
  <path class="fig-line" d="M96 154.5 H160" marker-end="url(#fold-arrow)"/>
  <rect class="fold-tp" x="166" y="130" width="60" height="26"/>
  <rect class="fold-band" x="226" y="130" width="60" height="26"/>
  <rect class="fold-band" x="166" y="156" width="60" height="26"/>
  <rect class="fig-line" x="166.5" y="130.5" width="120" height="52"/>
  <path class="fig-line" d="M226.5 130 V182 M166 156.5 H286"/>
  <text class="fig-text" x="196" y="147" text-anchor="middle">TP 38</text>
  <text class="fig-text" x="256" y="147" text-anchor="middle">FN 12</text>
  <text class="fig-text" x="196" y="173" text-anchor="middle">FP 7</text>
  <text class="fig-note" x="256" y="173" text-anchor="middle">TN 93</text>
  <text class="fig-text" x="8" y="214">class 3</text>
  <rect class="fold-band" x="64" y="224" width="24" height="20"/>
  <rect class="fold-band" x="64" y="244" width="24" height="20"/>
  <rect class="fold-band" x="16" y="264" width="24" height="20"/>
  <rect class="fold-band" x="40" y="264" width="24" height="20"/>
  <rect class="fold-tp" x="64" y="264" width="24" height="20"/>
  <rect class="fig-line" x="16.5" y="224.5" width="72" height="60"/>
  <path class="fig-line" d="M40.5 224 V284 M64.5 224 V284 M16 244.5 H88 M16 264.5 H88"/>
  <text class="fig-note" x="28" y="238" text-anchor="middle">45</text>
  <text class="fig-note" x="52" y="238" text-anchor="middle">3</text>
  <text class="fig-text" x="76" y="238" text-anchor="middle">2</text>
  <text class="fig-note" x="28" y="258" text-anchor="middle">5</text>
  <text class="fig-note" x="52" y="258" text-anchor="middle">38</text>
  <text class="fig-text" x="76" y="258" text-anchor="middle">7</text>
  <text class="fig-text" x="28" y="278" text-anchor="middle">2</text>
  <text class="fig-text" x="52" y="278" text-anchor="middle">4</text>
  <text class="fig-text" x="76" y="278" text-anchor="middle">44</text>
  <path class="fig-line" d="M96 254.5 H160" marker-end="url(#fold-arrow)"/>
  <rect class="fold-tp" x="166" y="230" width="60" height="26"/>
  <rect class="fold-band" x="226" y="230" width="60" height="26"/>
  <rect class="fold-band" x="166" y="256" width="60" height="26"/>
  <rect class="fig-line" x="166.5" y="230.5" width="120" height="52"/>
  <path class="fig-line" d="M226.5 230 V282 M166 256.5 H286"/>
  <text class="fig-text" x="196" y="247" text-anchor="middle">TP 44</text>
  <text class="fig-text" x="256" y="247" text-anchor="middle">FN 6</text>
  <text class="fig-text" x="196" y="273" text-anchor="middle">FP 9</text>
  <text class="fig-note" x="256" y="273" text-anchor="middle">TN 91</text>
</svg>
```

```html figure=readings
<svg viewBox="0 0 300 184" role="img" aria-label="The three by three confusion matrix with column 1 and row 1 outlined. Down column 1: 45, 5 and 2, so precision for class 1 is 45 over 52, 0.865. Along row 1: 45, 3 and 2, so recall for class 1 is 45 over 50, 0.90. The cell 45, where they cross, is shaded.">
  <style>.readings-tp { fill: var(--accent); fill-opacity: 0.35; } .readings-band { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="116" y="14" text-anchor="middle">predicted</text>
  <text class="fig-note" x="76" y="32" text-anchor="middle">1</text>
  <text class="fig-note" x="116" y="32" text-anchor="middle">2</text>
  <text class="fig-note" x="156" y="32" text-anchor="middle">3</text>
  <text class="fig-note" x="8" y="32">actual</text>
  <rect class="readings-tp" x="56" y="40" width="40" height="28"/>
  <rect class="fig-line" x="56.5" y="40.5" width="120" height="84"/>
  <path class="fig-line" d="M96.5 40 V124 M136.5 40 V124 M56 68.5 H176 M56 96.5 H176"/>
  <text class="fig-note" x="44" y="58" text-anchor="end">1</text>
  <text class="fig-text" x="76" y="58" text-anchor="middle">45</text>
  <text class="fig-text" x="116" y="58" text-anchor="middle">3</text>
  <text class="fig-text" x="156" y="58" text-anchor="middle">2</text>
  <text class="fig-note" x="44" y="86" text-anchor="end">2</text>
  <text class="fig-text" x="76" y="86" text-anchor="middle">5</text>
  <text class="fig-note" x="116" y="86" text-anchor="middle">38</text>
  <text class="fig-note" x="156" y="86" text-anchor="middle">7</text>
  <text class="fig-note" x="44" y="114" text-anchor="end">3</text>
  <text class="fig-text" x="76" y="114" text-anchor="middle">2</text>
  <text class="fig-note" x="116" y="114" text-anchor="middle">4</text>
  <text class="fig-note" x="156" y="114" text-anchor="middle">44</text>
  <rect class="readings-band" x="53.5" y="37.5" width="45" height="89" rx="3"/>
  <rect class="readings-band" x="53.5" y="37.5" width="125" height="33" rx="3"/>
  <text class="fig-text" x="188" y="52">recall</text>
  <text class="fig-text" x="188" y="66">45 / 50 = 0.90</text>
  <text class="fig-note" x="188" y="80">along row 1</text>
  <text class="fig-text" x="56" y="148">precision</text>
  <text class="fig-text" x="56" y="162">45 / 52 = 0.865</text>
  <text class="fig-note" x="56" y="176">down column 1</text>
</svg>
```

```html figure=tie
<svg viewBox="0 0 300 168" role="img" aria-label="The confusion matrix of a model that gives every class 1/3. Column 1 holds 50, 50 and 50; columns 2 and 3 are all 0. Recall is 1 for class 1 and 0 for classes 2 and 3. Precision is 50 over 150, 0.333, for class 1, and 0 over 0, undefined, for classes 2 and 3.">
  <style>.tie-col { fill: var(--accent); fill-opacity: 0.18; }</style>
  <text class="fig-note" x="142" y="14" text-anchor="middle">predicted</text>
  <text class="fig-note" x="98" y="32" text-anchor="middle">1</text>
  <text class="fig-note" x="142" y="32" text-anchor="middle">2</text>
  <text class="fig-note" x="186" y="32" text-anchor="middle">3</text>
  <text class="fig-note" x="8" y="32">actual</text>
  <text class="fig-note" x="246" y="32" text-anchor="middle">recall</text>
  <rect class="tie-col" x="76" y="40" width="44" height="78"/>
  <rect class="fig-line" x="76.5" y="40.5" width="132" height="78"/>
  <path class="fig-line" d="M120.5 40 V118 M164.5 40 V118 M76 66.5 H208 M76 92.5 H208"/>
  <text class="fig-note" x="8" y="57">class 1</text>
  <text class="fig-text" x="98" y="57" text-anchor="middle">50</text>
  <text class="fig-note" x="142" y="57" text-anchor="middle">0</text>
  <text class="fig-note" x="186" y="57" text-anchor="middle">0</text>
  <text class="fig-text" x="246" y="57" text-anchor="middle">1</text>
  <text class="fig-note" x="8" y="83">class 2</text>
  <text class="fig-text" x="98" y="83" text-anchor="middle">50</text>
  <text class="fig-note" x="142" y="83" text-anchor="middle">0</text>
  <text class="fig-note" x="186" y="83" text-anchor="middle">0</text>
  <text class="fig-text" x="246" y="83" text-anchor="middle">0</text>
  <text class="fig-note" x="8" y="109">class 3</text>
  <text class="fig-text" x="98" y="109" text-anchor="middle">50</text>
  <text class="fig-note" x="142" y="109" text-anchor="middle">0</text>
  <text class="fig-note" x="186" y="109" text-anchor="middle">0</text>
  <text class="fig-text" x="246" y="109" text-anchor="middle">0</text>
  <text class="fig-note" x="8" y="140">precision</text>
  <text class="fig-text" x="98" y="140" text-anchor="middle">0.333</text>
  <text class="fig-text" x="142" y="140" text-anchor="middle">0/0</text>
  <text class="fig-text" x="186" y="140" text-anchor="middle">0/0</text>
  <text class="fig-note" x="8" y="160">every example called class 1</text>
</svg>
```

```html figure=averages
<svg viewBox="0 0 300 258" role="img" aria-label="Two panels on the same precision axis from 0.5 to 1. Bars stand at the precision of each class: cat 0.600, dog 0.837, tiger 0.889. Top, macro: the three bars are the same height, and the average, a ring, sits at 0.775. Bottom, weighted: the bar heights follow the class sizes, 10 cats, 40 dogs and 30 tigers, and the average sits at 0.827, pulled toward dog and tiger.">
  <style>.averages-bar { fill: var(--muted); } .averages-ring { fill: var(--surface); stroke: var(--accent); stroke-width: 2; }</style>
  <text class="fig-text" x="8" y="14">macro: each class counts 1/3</text>
  <rect class="averages-bar" x="60.0" y="60.0" width="8" height="40.0" data-value="40.0" data-dim="h"/>
  <text class="fig-note" x="64" y="52" text-anchor="middle">cat 0.600</text>
  <rect class="averages-bar" x="173.9" y="60.0" width="8" height="40.0" data-value="40.0" data-dim="h"/>
  <text class="fig-note" x="171.9" y="52" text-anchor="end">dog 0.837</text>
  <rect class="averages-bar" x="198.7" y="60.0" width="8" height="40.0" data-value="40.0" data-dim="h"/>
  <text class="fig-note" x="208.7" y="52" text-anchor="start">tiger 0.889</text>
  <path class="fig-line" d="M16 100.5 H256"/>
  <path class="fig-line" d="M16 100 V104 M256 100 V104"/>
  <text class="fig-note" x="16" y="118" text-anchor="middle">0.5</text>
  <text class="fig-note" x="256" y="118" text-anchor="middle">1</text>
  <circle class="averages-ring" cx="148.2" cy="100" r="4.5"/>
  <text class="fig-text" x="148.2" y="118" text-anchor="middle">macro 0.775</text>
  <text class="fig-text" x="8" y="144">weighted: by class size</text>
  <rect class="averages-bar" x="60.0" y="215.0" width="8" height="15.0" data-value="15.0" data-dim="h"/>
  <text class="fig-note" x="64" y="207" text-anchor="middle">10 cats</text>
  <rect class="averages-bar" x="173.9" y="170.0" width="8" height="60.0" data-value="60.0" data-dim="h"/>
  <text class="fig-note" x="171.9" y="162" text-anchor="end">40 dogs</text>
  <rect class="averages-bar" x="198.7" y="185.0" width="8" height="45.0" data-value="45.0" data-dim="h"/>
  <text class="fig-note" x="208.7" y="177" text-anchor="start">30 tigers</text>
  <path class="fig-line" d="M16 230.5 H256"/>
  <path class="fig-line" d="M16 230 V234 M256 230 V234"/>
  <text class="fig-note" x="16" y="248" text-anchor="middle">0.5</text>
  <text class="fig-note" x="256" y="248" text-anchor="middle">1</text>
  <circle class="averages-ring" cx="172.9" cy="230" r="4.5"/>
  <text class="fig-text" x="172.9" y="248" text-anchor="middle">weighted 0.827</text>
</svg>
```

```html figure=topk
<svg viewBox="0 0 300 186" role="img" aria-label="Three copies of the same ranked probabilities: class 2 0.687, class 1 0.187, class 3 0.126. Class 1, the true class, is marked true in each. Top-1 fills only class 2: if the true class is class 1, a miss. Top-2 fills class 2 and class 1: a hit. Top-3 fills all three: a hit.">
  <style>.topk-in { fill: var(--accent); fill-opacity: 0.35; stroke: var(--accent); stroke-width: 1.5; } .topk-out { fill: none; stroke: var(--muted); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="30">top-1</text>
  <text class="fig-note" x="80" y="17" text-anchor="middle">class</text>
  <text class="fig-text" x="292" y="30" text-anchor="end">miss</text>
  <text class="fig-text" x="80" y="30" text-anchor="middle">2</text>
  <rect class="topk-in" x="104.5" y="21.5" width="94.68" height="9" data-value="0.687" data-dim="w"/>
  <text class="fig-note" x="206.2" y="30">0.687</text>
  <text class="fig-note" x="80" y="46" text-anchor="middle">1</text>
  <text class="fig-note" x="70" y="46" text-anchor="end">true</text>
  <rect class="topk-out" x="104.5" y="37.5" width="24.68" height="9" data-value="0.187" data-dim="w"/>
  <text class="fig-note" x="136.2" y="46">0.187</text>
  <text class="fig-note" x="80" y="62" text-anchor="middle">3</text>
  <rect class="topk-out" x="104.5" y="53.5" width="16.14" height="9" data-value="0.126" data-dim="w"/>
  <text class="fig-note" x="127.6" y="62">0.126</text>
  <text class="fig-text" x="8" y="88">top-2</text>
  <text class="fig-text" x="292" y="88" text-anchor="end">hit</text>
  <text class="fig-text" x="80" y="88" text-anchor="middle">2</text>
  <rect class="topk-in" x="104.5" y="79.5" width="94.68" height="9" data-value="0.687" data-dim="w"/>
  <text class="fig-note" x="206.2" y="88">0.687</text>
  <text class="fig-text" x="80" y="104" text-anchor="middle">1</text>
  <text class="fig-note" x="70" y="104" text-anchor="end">true</text>
  <rect class="topk-in" x="104.5" y="95.5" width="24.68" height="9" data-value="0.187" data-dim="w"/>
  <text class="fig-note" x="136.2" y="104">0.187</text>
  <text class="fig-note" x="80" y="120" text-anchor="middle">3</text>
  <rect class="topk-out" x="104.5" y="111.5" width="16.14" height="9" data-value="0.126" data-dim="w"/>
  <text class="fig-note" x="127.6" y="120">0.126</text>
  <text class="fig-text" x="8" y="146">top-3</text>
  <text class="fig-text" x="292" y="146" text-anchor="end">hit</text>
  <text class="fig-text" x="80" y="146" text-anchor="middle">2</text>
  <rect class="topk-in" x="104.5" y="137.5" width="94.68" height="9" data-value="0.687" data-dim="w"/>
  <text class="fig-note" x="206.2" y="146">0.687</text>
  <text class="fig-text" x="80" y="162" text-anchor="middle">1</text>
  <text class="fig-note" x="70" y="162" text-anchor="end">true</text>
  <rect class="topk-in" x="104.5" y="153.5" width="24.68" height="9" data-value="0.187" data-dim="w"/>
  <text class="fig-note" x="136.2" y="162">0.187</text>
  <text class="fig-text" x="80" y="178" text-anchor="middle">3</text>
  <rect class="topk-in" x="104.5" y="169.5" width="16.14" height="9" data-value="0.126" data-dim="w"/>
  <text class="fig-note" x="127.6" y="178">0.126</text>
</svg>
```

```html figure=close
<svg viewBox="0 0 300 148" role="img" aria-label="Two examples, the classes in the same order. Clear, from logits 1.2, 2.5 and 0.8: class 1 0.187, class 2 0.687, class 3 0.126. Close, from logits 0.50, 0.58 and 0.52: class 1 0.322, class 2 0.349, class 3 0.329. Class 2 is the top-1 answer in both, filled.">
  <style>.close-in { fill: var(--accent); fill-opacity: 0.35; stroke: var(--accent); stroke-width: 1.5; } .close-out { fill: none; stroke: var(--muted); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="20">clear: logits 1.2, 2.5, 0.8</text>
  <text class="fig-note" x="8" y="38">class 1</text>
  <rect class="close-out" x="60.5" y="29.5" width="35.90" height="9" data-value="0.187" data-dim="w"/>
  <text class="fig-note" x="103.4" y="38">0.187</text>
  <text class="fig-text" x="8" y="54">class 2</text>
  <rect class="close-in" x="60.5" y="45.5" width="135.90" height="9" data-value="0.687" data-dim="w"/>
  <text class="fig-note" x="203.4" y="54">0.687</text>
  <text class="fig-note" x="8" y="70">class 3</text>
  <rect class="close-out" x="60.5" y="61.5" width="23.70" height="9" data-value="0.126" data-dim="w"/>
  <text class="fig-note" x="91.2" y="70">0.126</text>
  <text class="fig-text" x="8" y="92">close: logits 0.50, 0.58, 0.52</text>
  <text class="fig-note" x="8" y="110">class 1</text>
  <rect class="close-out" x="60.5" y="101.5" width="62.90" height="9" data-value="0.322" data-dim="w"/>
  <text class="fig-note" x="130.4" y="110">0.322</text>
  <text class="fig-text" x="8" y="126">class 2</text>
  <rect class="close-in" x="60.5" y="117.5" width="68.30" height="9" data-value="0.349" data-dim="w"/>
  <text class="fig-note" x="135.8" y="126">0.349</text>
  <text class="fig-note" x="8" y="142">class 3</text>
  <rect class="close-out" x="60.5" y="133.5" width="64.30" height="9" data-value="0.329" data-dim="w"/>
  <text class="fig-note" x="131.8" y="142">0.329</text>
</svg>
```
