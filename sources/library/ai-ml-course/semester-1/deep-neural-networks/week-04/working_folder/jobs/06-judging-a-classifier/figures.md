## Figures

```html figure=tenpoints
<svg viewBox="0 0 300 212" role="img" aria-label="Ten points in a box, split by a straight boundary running from bottom left to top right. The tinted side on the right is where the model says class 1, the other side where it says class 0. Five triangles are class 1: four lie on the tinted side and one, drawn as an outline, lies on the class 0 side. Five squares are class 0: three lie on the class 0 side and two, drawn as outlines, lie on the tinted side.">
  <style>.tenpoints-yes { fill: var(--accent); fill-opacity: 0.10; } .tenpoints-mark { fill: var(--muted); } .tenpoints-wrong { fill: none; stroke: var(--accent); stroke-width: 1.2; } .tenpoints-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <rect class="fig-box" x="8.5" y="22.5" width="283" height="182" rx="4"/>
  <path class="tenpoints-yes" d="M96 204 L236 23 L291 23 L291 204 Z"/>
  <path class="tenpoints-cut" d="M96 204 L236 22"/>
  <text class="fig-text" x="292" y="14" text-anchor="end">says 1</text>
  <text class="fig-text" x="8" y="14">says 0</text>
  <text class="fig-text" x="114" y="198">boundary</text>
  <text class="fig-text" x="284" y="146" text-anchor="end">class 1</text>
  <text class="fig-text" x="44" y="66">class 0</text>
  <path class="tenpoints-mark" d="M241 170.5 L246.5 180 L235.5 180 Z"/>
  <path class="tenpoints-mark" d="M252 104.5 L257.5 114 L246.5 114 Z"/>
  <path class="tenpoints-mark" d="M184 159.5 L189.5 169 L178.5 169 Z"/>
  <path class="tenpoints-mark" d="M193 83.5 L198.5 93 L187.5 93 Z"/>
  <path class="tenpoints-wrong" d="M179 47.5 L184.5 57 L173.5 57 Z"/>
  <rect class="tenpoints-mark" x="108.5" y="161.5" width="9" height="9"/>
  <rect class="tenpoints-mark" x="100.5" y="111.5" width="9" height="9"/>
  <rect class="tenpoints-mark" x="110.5" y="43.5" width="9" height="9"/>
  <rect class="tenpoints-wrong" x="228.5" y="65.5" width="9" height="9"/>
  <rect class="tenpoints-wrong" x="162.5" y="134.5" width="9" height="9"/>
</svg>
```

```html figure=matrix
<svg viewBox="0 0 300 180" role="img" aria-label="The confusion matrix of the ten points. Rows are the actual class, columns the predicted class. Actual 1, predicted 1: TP = 4, true positives. Actual 1, predicted 0: FN = 1, false negative, a Type II error. Actual 0, predicted 1: FP = 2, false positives, a Type I error. Actual 0, predicted 0: TN = 3, true negatives. The two error cells are highlighted.">
  <style>.matrix-err { fill: var(--accent); fill-opacity: 0.10; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="126.5" y="20" text-anchor="middle">predicted 1</text>
  <text class="fig-note" x="239.5" y="20" text-anchor="middle">predicted 0</text>
  <text class="fig-note" x="8" y="68.0">actual 1</text>
  <rect class="fig-box" x="72.5" y="30.5" width="107" height="68" rx="4"/>
  <text class="fig-text" x="126.0" y="59" text-anchor="middle">TP = 4</text>
  <text class="fig-note" x="126.0" y="77" text-anchor="middle">true positive</text>
  <rect class="matrix-err" x="185.5" y="30.5" width="107" height="68" rx="4"/>
  <text class="fig-text" x="239.0" y="52" text-anchor="middle">FN = 1</text>
  <text class="fig-text" x="239.0" y="70" text-anchor="middle">false negative</text>
  <text class="fig-text" x="239.0" y="87" text-anchor="middle">Type II error</text>
  <text class="fig-note" x="8" y="140.0">actual 0</text>
  <rect class="matrix-err" x="72.5" y="102.5" width="107" height="68" rx="4"/>
  <text class="fig-text" x="126.0" y="124" text-anchor="middle">FP = 2</text>
  <text class="fig-text" x="126.0" y="142" text-anchor="middle">false positive</text>
  <text class="fig-text" x="126.0" y="159" text-anchor="middle">Type I error</text>
  <rect class="fig-box" x="185.5" y="102.5" width="107" height="68" rx="4"/>
  <text class="fig-text" x="239.0" y="131" text-anchor="middle">TN = 3</text>
  <text class="fig-note" x="239.0" y="149" text-anchor="middle">true negative</text>
</svg>
```

```html figure=cells
<svg viewBox="0 0 300 196" role="img" aria-label="Four copies of the confusion matrix, laid out like the one above: TP 4 top left, FN 1 top right, FP 2 bottom left, TN 3 bottom right. In each copy the cells on top of the fraction are filled and the other cells of the bottom are outlined. Accuracy, 7/10: TP and TN on top, all four cells below. Precision, 4/6: TP on top, the predicted 1 column, TP and FP, below. Recall, 4/5: TP on top, the actual 1 row, TP and FN, below. F1, 8/11: TP counted twice on top, and below twice TP plus FP plus FN. TN plays no part in precision, recall or F1.">
  <style>.cells-num { fill: var(--accent); fill-opacity: 0.25; stroke: var(--accent); stroke-width: 1.5; } .cells-den { fill: var(--surface); stroke: var(--fg); stroke-width: 1.5; } .cells-off { fill: none; stroke: var(--line); }</style>
  <text class="fig-text" x="8" y="20">accuracy</text>
  <text class="fig-text" x="146" y="20" text-anchor="end">7/10</text>
  <rect class="cells-num" x="19.5" y="30.5" width="56" height="28" rx="3"/>
  <text class="fig-text" x="47.5" y="48.5" text-anchor="middle">4</text>
  <rect class="cells-den" x="79.5" y="30.5" width="56" height="28" rx="3"/>
  <text class="fig-text" x="107.5" y="48.5" text-anchor="middle">1</text>
  <rect class="cells-den" x="19.5" y="62.5" width="56" height="28" rx="3"/>
  <text class="fig-text" x="47.5" y="80.5" text-anchor="middle">2</text>
  <rect class="cells-num" x="79.5" y="62.5" width="56" height="28" rx="3"/>
  <text class="fig-text" x="107.5" y="80.5" text-anchor="middle">3</text>
  <text class="fig-text" x="154" y="20">precision</text>
  <text class="fig-text" x="292" y="20" text-anchor="end">4/6</text>
  <rect class="cells-num" x="165.5" y="30.5" width="56" height="28" rx="3"/>
  <text class="fig-text" x="193.5" y="48.5" text-anchor="middle">4</text>
  <rect class="cells-off" x="225.5" y="30.5" width="56" height="28" rx="3"/>
  <text class="fig-note" x="253.5" y="48.5" text-anchor="middle">1</text>
  <rect class="cells-den" x="165.5" y="62.5" width="56" height="28" rx="3"/>
  <text class="fig-text" x="193.5" y="80.5" text-anchor="middle">2</text>
  <rect class="cells-off" x="225.5" y="62.5" width="56" height="28" rx="3"/>
  <text class="fig-note" x="253.5" y="80.5" text-anchor="middle">3</text>
  <text class="fig-text" x="8" y="116">recall</text>
  <text class="fig-text" x="146" y="116" text-anchor="end">4/5</text>
  <rect class="cells-num" x="19.5" y="126.5" width="56" height="28" rx="3"/>
  <text class="fig-text" x="47.5" y="144.5" text-anchor="middle">4</text>
  <rect class="cells-den" x="79.5" y="126.5" width="56" height="28" rx="3"/>
  <text class="fig-text" x="107.5" y="144.5" text-anchor="middle">1</text>
  <rect class="cells-off" x="19.5" y="158.5" width="56" height="28" rx="3"/>
  <text class="fig-note" x="47.5" y="176.5" text-anchor="middle">2</text>
  <rect class="cells-off" x="79.5" y="158.5" width="56" height="28" rx="3"/>
  <text class="fig-note" x="107.5" y="176.5" text-anchor="middle">3</text>
  <text class="fig-text" x="154" y="116">F1</text>
  <text class="fig-text" x="292" y="116" text-anchor="end">8/11</text>
  <rect class="cells-num" x="165.5" y="126.5" width="56" height="28" rx="3"/>
  <text class="fig-text" x="193.5" y="144.5" text-anchor="middle">4 x 2</text>
  <rect class="cells-den" x="225.5" y="126.5" width="56" height="28" rx="3"/>
  <text class="fig-text" x="253.5" y="144.5" text-anchor="middle">1</text>
  <rect class="cells-den" x="165.5" y="158.5" width="56" height="28" rx="3"/>
  <text class="fig-text" x="193.5" y="176.5" text-anchor="middle">2</text>
  <rect class="cells-off" x="225.5" y="158.5" width="56" height="28" rx="3"/>
  <text class="fig-note" x="253.5" y="176.5" text-anchor="middle">3</text>
</svg>
```

```html figure=means
<svg viewBox="0 0 300 200" role="img" aria-label="Two number lines from 0 to 1. Top, the ten points: precision 0.667 and recall 0.8; their F1, 0.727, and their plain mean, 0.733, almost coincide between them. Bottom, one poor score: precision 1.0 and recall 0.1; the plain mean is 0.55, in the middle, while F1 is 0.18, close to the smaller score.">
  <style>.means-tick { stroke: var(--fg); stroke-width: 1.5; } .means-mean { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .means-f1 { fill: var(--surface); stroke: var(--accent); stroke-width: 2; }</style>
  <text class="fig-text" x="8" y="14">the ten points</text>
  <path class="fig-line" d="M20 58.5 H280"/>
  <path class="fig-line" d="M20 58 V62"/>
  <text class="fig-note" x="20" y="74" text-anchor="middle">0</text>
  <path class="fig-line" d="M280 58 V62"/>
  <text class="fig-note" x="280" y="74" text-anchor="middle">1</text>
  <path class="means-tick" d="M193.4 50 V66"/>
  <path class="means-tick" d="M228.0 50 V66"/>
  <text class="fig-note" x="189.4" y="88" text-anchor="end">precision 0.667</text>
  <text class="fig-note" x="292" y="88" text-anchor="end">recall 0.8</text>
  <circle class="means-mean" cx="210.6" cy="58" r="4.5"/>
  <circle class="means-f1" cx="209.0" cy="58" r="4.5"/>
  <text class="fig-text" x="209.8" y="44" text-anchor="middle">F1 and mean 0.73</text>
  <text class="fig-text" x="8" y="110">one poor score</text>
  <path class="fig-line" d="M20 154.5 H280"/>
  <path class="fig-line" d="M20 154 V158"/>
  <text class="fig-note" x="20" y="170" text-anchor="middle">0</text>
  <path class="fig-line" d="M280 154 V158"/>
  <text class="fig-note" x="280" y="170" text-anchor="middle">1</text>
  <path class="means-tick" d="M280.0 146 V162"/>
  <path class="means-tick" d="M46.0 146 V162"/>
  <text class="fig-note" x="280.0" y="184" text-anchor="end">precision 1.0</text>
  <text class="fig-note" x="42.0" y="184">recall 0.1</text>
  <circle class="means-mean" cx="163.0" cy="154" r="4.5"/>
  <circle class="means-f1" cx="67.3" cy="154" r="4.5"/>
  <text class="fig-note" x="163.0" y="140" text-anchor="middle">mean 0.55</text>
  <text class="fig-text" x="67.3" y="140" text-anchor="middle">F1 0.18</text>
</svg>
```

```html figure=thresholds
<svg viewBox="0 0 300 244" role="img" aria-label="The ten points placed on a score line from 0 to 1, three times, with the threshold at 0.3, 0.5 and 0.7. Triangles, class 1, score 0.34, 0.54, 0.76, 0.84 and 0.92. Squares, class 0, score 0.12, 0.24, 0.44, 0.60 and 0.66. Points at or above the threshold, on the tinted side, are called 1; points shown as outlines are wrong. At 0.3: precision 0.625, recall 1.0. At 0.5: precision 0.667, recall 0.8. At 0.7: precision 1.0, recall 0.6.">
  <style>.thresholds-yes { fill: var(--accent); fill-opacity: 0.10; } .thresholds-mark { fill: var(--muted); } .thresholds-wrong { fill: none; stroke: var(--accent); stroke-width: 1.2; } .thresholds-cut { stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="8" y="20">threshold 0.3</text>
  <text class="fig-text" x="292" y="20" text-anchor="end">P 0.625, R 1.0</text>
  <rect class="thresholds-yes" x="98.0" y="30" width="182.0" height="28"/>
  <path class="fig-line" d="M20 58.5 H280"/>
  <path class="thresholds-cut" d="M98.0 30 V64"/>
  <path class="thresholds-mark" d="M259.2 40.5 L264.7 50 L253.7 50 Z"/>
  <path class="thresholds-mark" d="M238.4 40.5 L243.9 50 L232.9 50 Z"/>
  <path class="thresholds-mark" d="M217.6 40.5 L223.1 50 L212.1 50 Z"/>
  <path class="thresholds-mark" d="M160.4 40.5 L165.9 50 L154.9 50 Z"/>
  <path class="thresholds-mark" d="M108.4 40.5 L113.9 50 L102.9 50 Z"/>
  <rect class="thresholds-wrong" x="187.1" y="41.5" width="9" height="9"/>
  <rect class="thresholds-wrong" x="171.5" y="41.5" width="9" height="9"/>
  <rect class="thresholds-wrong" x="129.9" y="41.5" width="9" height="9"/>
  <rect class="thresholds-mark" x="77.9" y="41.5" width="9" height="9"/>
  <rect class="thresholds-mark" x="46.7" y="41.5" width="9" height="9"/>
  <path class="fig-line" d="M20 58 V62"/>
  <text class="fig-note" x="20" y="74" text-anchor="middle">0</text>
  <path class="fig-line" d="M280 58 V62"/>
  <text class="fig-note" x="280" y="74" text-anchor="middle">1</text>
  <text class="fig-note" x="94.0" y="74" text-anchor="end">says 0</text>
  <text class="fig-note" x="102.0" y="74">says 1</text>
  <text class="fig-note" x="8" y="100">threshold 0.5</text>
  <text class="fig-text" x="292" y="100" text-anchor="end">P 0.667, R 0.8</text>
  <rect class="thresholds-yes" x="150.0" y="110" width="130.0" height="28"/>
  <path class="fig-line" d="M20 138.5 H280"/>
  <path class="thresholds-cut" d="M150.0 110 V144"/>
  <path class="thresholds-mark" d="M259.2 120.5 L264.7 130 L253.7 130 Z"/>
  <path class="thresholds-mark" d="M238.4 120.5 L243.9 130 L232.9 130 Z"/>
  <path class="thresholds-mark" d="M217.6 120.5 L223.1 130 L212.1 130 Z"/>
  <path class="thresholds-mark" d="M160.4 120.5 L165.9 130 L154.9 130 Z"/>
  <path class="thresholds-wrong" d="M108.4 120.5 L113.9 130 L102.9 130 Z"/>
  <rect class="thresholds-wrong" x="187.1" y="121.5" width="9" height="9"/>
  <rect class="thresholds-wrong" x="171.5" y="121.5" width="9" height="9"/>
  <rect class="thresholds-mark" x="129.9" y="121.5" width="9" height="9"/>
  <rect class="thresholds-mark" x="77.9" y="121.5" width="9" height="9"/>
  <rect class="thresholds-mark" x="46.7" y="121.5" width="9" height="9"/>
  <path class="fig-line" d="M20 138 V142"/>
  <text class="fig-note" x="20" y="154" text-anchor="middle">0</text>
  <path class="fig-line" d="M280 138 V142"/>
  <text class="fig-note" x="280" y="154" text-anchor="middle">1</text>
  <text class="fig-note" x="8" y="180">threshold 0.7</text>
  <text class="fig-text" x="292" y="180" text-anchor="end">P 1.0, R 0.6</text>
  <rect class="thresholds-yes" x="202.0" y="190" width="78.0" height="28"/>
  <path class="fig-line" d="M20 218.5 H280"/>
  <path class="thresholds-cut" d="M202.0 190 V224"/>
  <path class="thresholds-mark" d="M259.2 200.5 L264.7 210 L253.7 210 Z"/>
  <path class="thresholds-mark" d="M238.4 200.5 L243.9 210 L232.9 210 Z"/>
  <path class="thresholds-mark" d="M217.6 200.5 L223.1 210 L212.1 210 Z"/>
  <path class="thresholds-wrong" d="M160.4 200.5 L165.9 210 L154.9 210 Z"/>
  <path class="thresholds-wrong" d="M108.4 200.5 L113.9 210 L102.9 210 Z"/>
  <rect class="thresholds-mark" x="187.1" y="201.5" width="9" height="9"/>
  <rect class="thresholds-mark" x="171.5" y="201.5" width="9" height="9"/>
  <rect class="thresholds-mark" x="129.9" y="201.5" width="9" height="9"/>
  <rect class="thresholds-mark" x="77.9" y="201.5" width="9" height="9"/>
  <rect class="thresholds-mark" x="46.7" y="201.5" width="9" height="9"/>
  <path class="fig-line" d="M20 218 V222"/>
  <text class="fig-note" x="20" y="234" text-anchor="middle">0</text>
  <path class="fig-line" d="M280 218 V222"/>
  <text class="fig-note" x="280" y="234" text-anchor="middle">1</text>
  <text class="fig-note" x="150" y="234" text-anchor="middle">score</text>
</svg>
```
