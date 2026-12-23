## Figures

```html figure=skew
<svg viewBox="0 0 300 300" role="img" aria-label="Precision of three classifiers as the negatives grow from 100 to 1,000 to 10,000, with 100 positives. T1: 0.98, 0.83, 0.33. T2: 0.91, 0.50, 0.09. T3: 0.99, 0.91, 0.50.">
  <style>.skew-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .skew-bar { fill: var(--accent); } .skew-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .skew-pt { fill: var(--muted); } .skew-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 4 3; }</style>
  <text class="fig-note" x="8.0" y="14.0">negatives</text>
  <text class="fig-note" x="292.0" y="14.0" text-anchor="end">precision</text>
  <text class="fig-text" x="8.0" y="36.0">T1</text>
  <text class="fig-note" x="30.0" y="36.0">recall 0.50, FPR 0.01</text>
  <text class="fig-note" x="56.0" y="55.0" text-anchor="end">100</text>
  <rect class="skew-bar" x="66.0" y="44.0" width="176.5" height="14.0"/>
  <rect class="skew-soft" x="242.5" y="44.8" width="2.8" height="12.5"/>
  <text class="fig-text" x="292.0" y="55.0" text-anchor="end">0.98</text>
  <text class="fig-note" x="56.0" y="75.0" text-anchor="end">1,000</text>
  <rect class="skew-bar" x="66.0" y="64.0" width="150.0" height="14.0"/>
  <rect class="skew-soft" x="216.0" y="64.8" width="29.2" height="12.5"/>
  <text class="fig-text" x="292.0" y="75.0" text-anchor="end">0.83</text>
  <text class="fig-note" x="56.0" y="95.0" text-anchor="end">10,000</text>
  <rect class="skew-bar" x="66.0" y="84.0" width="60.0" height="14.0"/>
  <rect class="skew-soft" x="126.0" y="84.8" width="119.3" height="12.5"/>
  <text class="fig-text" x="292.0" y="95.0" text-anchor="end">0.33</text>
  <text class="fig-text" x="8.0" y="128.0">T2</text>
  <text class="fig-note" x="30.0" y="128.0">recall 0.99, FPR 0.10</text>
  <text class="fig-note" x="56.0" y="147.0" text-anchor="end">100</text>
  <rect class="skew-bar" x="66.0" y="136.0" width="163.5" height="14.0"/>
  <rect class="skew-soft" x="229.5" y="136.8" width="15.8" height="12.5"/>
  <text class="fig-text" x="292.0" y="147.0" text-anchor="end">0.91</text>
  <text class="fig-note" x="56.0" y="167.0" text-anchor="end">1,000</text>
  <rect class="skew-bar" x="66.0" y="156.0" width="89.5" height="14.0"/>
  <rect class="skew-soft" x="155.5" y="156.8" width="89.7" height="12.5"/>
  <text class="fig-text" x="292.0" y="167.0" text-anchor="end">0.50</text>
  <text class="fig-note" x="56.0" y="187.0" text-anchor="end">10,000</text>
  <rect class="skew-bar" x="66.0" y="176.0" width="16.2" height="14.0"/>
  <rect class="skew-soft" x="82.2" y="176.8" width="163.0" height="12.5"/>
  <text class="fig-text" x="292.0" y="187.0" text-anchor="end">0.09</text>
  <text class="fig-text" x="8.0" y="220.0">T3</text>
  <text class="fig-note" x="30.0" y="220.0">recall 0.99, FPR 0.01</text>
  <text class="fig-note" x="56.0" y="239.0" text-anchor="end">100</text>
  <rect class="skew-bar" x="66.0" y="228.0" width="178.2" height="14.0"/>
  <rect class="skew-soft" x="244.2" y="228.8" width="1.1" height="12.5"/>
  <text class="fig-text" x="292.0" y="239.0" text-anchor="end">0.99</text>
  <text class="fig-note" x="56.0" y="259.0" text-anchor="end">1,000</text>
  <rect class="skew-bar" x="66.0" y="248.0" width="163.5" height="14.0"/>
  <rect class="skew-soft" x="229.5" y="248.8" width="15.8" height="12.5"/>
  <text class="fig-text" x="292.0" y="259.0" text-anchor="end">0.91</text>
  <text class="fig-note" x="56.0" y="279.0" text-anchor="end">10,000</text>
  <rect class="skew-bar" x="66.0" y="268.0" width="89.5" height="14.0"/>
  <rect class="skew-soft" x="155.5" y="268.8" width="89.7" height="12.5"/>
  <text class="fig-text" x="292.0" y="279.0" text-anchor="end">0.50</text>
</svg>
```

```html figure=uses
<svg viewBox="0 0 300 264" role="img" aria-label="Two tables of outcomes. Screening for an infection: the costly cell is ill people called healthy, who infect others. Spam filter: the costly cell is real mail called spam, which is lost.">
  <style>.uses-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .uses-bar { fill: var(--accent); } .uses-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .uses-pt { fill: var(--muted); } .uses-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 4 3; }</style>
  <text class="fig-text" x="8.0" y="16.0">infection</text>
  <text class="fig-note" x="120.0" y="34.0" text-anchor="middle">called ill</text>
  <text class="fig-note" x="236.0" y="34.0" text-anchor="middle">called healthy</text>
  <text class="fig-note" x="8.0" y="64.0">ill</text>
  <rect class="fig-box" x="62.0" y="40.0" width="116.0" height="40.0"/>
  <text class="fig-note" x="120.0" y="64.0" text-anchor="middle">TP</text>
  <rect class="uses-hot" x="180.0" y="42.0" width="112.0" height="36.0"/>
  <text class="fig-text" x="236.0" y="57.0" text-anchor="middle">FN</text>
  <text class="fig-text" x="236.0" y="72.0" text-anchor="middle">infects others</text>
  <text class="fig-note" x="8.0" y="104.0">healthy</text>
  <rect class="fig-box" x="62.0" y="80.0" width="116.0" height="40.0"/>
  <text class="fig-note" x="120.0" y="97.0" text-anchor="middle">FP</text>
  <text class="fig-note" x="120.0" y="112.0" text-anchor="middle">kept apart</text>
  <rect class="fig-box" x="178.0" y="80.0" width="116.0" height="40.0"/>
  <text class="fig-note" x="236.0" y="104.0" text-anchor="middle">TN</text>
  <text class="fig-text" x="8.0" y="152.0">spam filter</text>
  <text class="fig-note" x="120.0" y="170.0" text-anchor="middle">called spam</text>
  <text class="fig-note" x="236.0" y="170.0" text-anchor="middle">called real</text>
  <text class="fig-note" x="8.0" y="200.0">spam</text>
  <rect class="fig-box" x="62.0" y="176.0" width="116.0" height="40.0"/>
  <text class="fig-note" x="120.0" y="200.0" text-anchor="middle">TP</text>
  <rect class="fig-box" x="178.0" y="176.0" width="116.0" height="40.0"/>
  <text class="fig-note" x="236.0" y="193.0" text-anchor="middle">FN</text>
  <text class="fig-note" x="236.0" y="208.0" text-anchor="middle">one to delete</text>
  <text class="fig-note" x="8.0" y="240.0">real</text>
  <rect class="uses-hot" x="64.0" y="218.0" width="112.0" height="36.0"/>
  <text class="fig-text" x="120.0" y="233.0" text-anchor="middle">FP</text>
  <text class="fig-text" x="120.0" y="248.0" text-anchor="middle">real mail lost</text>
  <rect class="fig-box" x="178.0" y="216.0" width="116.0" height="40.0"/>
  <text class="fig-note" x="236.0" y="240.0" text-anchor="middle">TN</text>
</svg>
```

```html figure=cuts
<svg viewBox="0 0 300 330" role="img" aria-label="Model A and its ten rows with four thresholds. At 0.6: precision 1, recall 0.50. At 0.5: 0.80 and 0.67. At 0.42: 0.86 and 1. At 0.35: 0.75 and 1.">
  <style>.cuts-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .cuts-bar { fill: var(--accent); } .cuts-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .cuts-pt { fill: var(--muted); } .cuts-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 4 3; }</style>
  <text class="fig-text" x="8.0" y="16.0">threshold 0.6</text>
  <text class="fig-note" x="292.0" y="16.0" text-anchor="end">precision 1.00  recall 0.50</text>
  <rect class="fig-box" x="176.0" y="24.0" width="108.0" height="46.0"/>
  <path class="cuts-cut" d="M176.0 24 V70"/>
  <path class="fig-line" d="M20 47 H280"/>
  <path class="cuts-pt" d="M230.6 30.1 L236.6 40.9 H224.6 Z"/>
  <rect class="cuts-pt" x="108.6" y="53.0" width="10.0" height="10.0"/>
  <path class="cuts-hot" d="M142.2 30.1 L148.2 40.9 H136.2 Z"/>
  <path class="cuts-pt" d="M261.8 30.1 L267.8 40.9 H255.8 Z"/>
  <rect class="cuts-pt" x="165.8" y="53.0" width="10.0" height="10.0"/>
  <path class="cuts-pt" d="M191.6 30.1 L197.6 40.9 H185.6 Z"/>
  <rect class="cuts-pt" x="35.8" y="53.0" width="10.0" height="10.0"/>
  <path class="cuts-hot" d="M129.2 30.1 L135.2 40.9 H123.2 Z"/>
  <rect class="cuts-pt" x="69.6" y="53.0" width="10.0" height="10.0"/>
  <path class="cuts-hot" d="M160.4 30.1 L166.4 40.9 H154.4 Z"/>
  <text class="fig-text" x="8.0" y="93.0">threshold 0.5</text>
  <text class="fig-note" x="292.0" y="93.0" text-anchor="end">precision 0.80  recall 0.67</text>
  <rect class="fig-box" x="150.0" y="101.0" width="134.0" height="46.0"/>
  <path class="cuts-cut" d="M150.0 101 V147"/>
  <path class="fig-line" d="M20 124 H280"/>
  <path class="cuts-pt" d="M230.6 107.1 L236.6 117.9 H224.6 Z"/>
  <rect class="cuts-pt" x="108.6" y="130.0" width="10.0" height="10.0"/>
  <path class="cuts-hot" d="M142.2 107.1 L148.2 117.9 H136.2 Z"/>
  <path class="cuts-pt" d="M261.8 107.1 L267.8 117.9 H255.8 Z"/>
  <rect class="cuts-hot" x="165.8" y="130.0" width="10.0" height="10.0"/>
  <path class="cuts-pt" d="M191.6 107.1 L197.6 117.9 H185.6 Z"/>
  <rect class="cuts-pt" x="35.8" y="130.0" width="10.0" height="10.0"/>
  <path class="cuts-hot" d="M129.2 107.1 L135.2 117.9 H123.2 Z"/>
  <rect class="cuts-pt" x="69.6" y="130.0" width="10.0" height="10.0"/>
  <path class="cuts-pt" d="M160.4 107.1 L166.4 117.9 H154.4 Z"/>
  <text class="fig-text" x="8.0" y="170.0">threshold 0.42</text>
  <text class="fig-note" x="292.0" y="170.0" text-anchor="end">precision 0.86  recall 1.00</text>
  <rect class="fig-box" x="129.2" y="178.0" width="154.8" height="46.0"/>
  <path class="cuts-cut" d="M129.2 178 V224"/>
  <path class="fig-line" d="M20 201 H280"/>
  <path class="cuts-pt" d="M230.6 184.1 L236.6 194.9 H224.6 Z"/>
  <rect class="cuts-pt" x="108.6" y="207.0" width="10.0" height="10.0"/>
  <path class="cuts-pt" d="M142.2 184.1 L148.2 194.9 H136.2 Z"/>
  <path class="cuts-pt" d="M261.8 184.1 L267.8 194.9 H255.8 Z"/>
  <rect class="cuts-hot" x="165.8" y="207.0" width="10.0" height="10.0"/>
  <path class="cuts-pt" d="M191.6 184.1 L197.6 194.9 H185.6 Z"/>
  <rect class="cuts-pt" x="35.8" y="207.0" width="10.0" height="10.0"/>
  <path class="cuts-pt" d="M129.2 184.1 L135.2 194.9 H123.2 Z"/>
  <rect class="cuts-pt" x="69.6" y="207.0" width="10.0" height="10.0"/>
  <path class="cuts-pt" d="M160.4 184.1 L166.4 194.9 H154.4 Z"/>
  <text class="fig-text" x="8.0" y="247.0">threshold 0.35</text>
  <text class="fig-note" x="292.0" y="247.0" text-anchor="end">precision 0.75  recall 1.00</text>
  <rect class="fig-box" x="111.0" y="255.0" width="173.0" height="46.0"/>
  <path class="cuts-cut" d="M111.0 255 V301"/>
  <path class="fig-line" d="M20 278 H280"/>
  <path class="cuts-pt" d="M230.6 261.1 L236.6 271.9 H224.6 Z"/>
  <rect class="cuts-hot" x="108.6" y="284.0" width="10.0" height="10.0"/>
  <path class="cuts-pt" d="M142.2 261.1 L148.2 271.9 H136.2 Z"/>
  <path class="cuts-pt" d="M261.8 261.1 L267.8 271.9 H255.8 Z"/>
  <rect class="cuts-hot" x="165.8" y="284.0" width="10.0" height="10.0"/>
  <path class="cuts-pt" d="M191.6 261.1 L197.6 271.9 H185.6 Z"/>
  <rect class="cuts-pt" x="35.8" y="284.0" width="10.0" height="10.0"/>
  <path class="cuts-pt" d="M129.2 261.1 L135.2 271.9 H123.2 Z"/>
  <rect class="cuts-pt" x="69.6" y="284.0" width="10.0" height="10.0"/>
  <path class="cuts-pt" d="M160.4 261.1 L166.4 271.9 H154.4 Z"/>
  <text class="fig-note" x="20.0" y="324.0" text-anchor="middle">0</text>
  <text class="fig-note" x="150.0" y="324.0" text-anchor="middle">0.5</text>
  <text class="fig-note" x="280.0" y="324.0" text-anchor="middle">1</text>
</svg>
```

```html figure=cost
<svg viewBox="0 0 300 212" role="img" aria-label="Total cost of the mistakes at four thresholds, in thousand rupees. 0.5: misses 360, false alarms 20, total 380. 0.2: 144, 76, 220. 0.1: 90, 110, 200, the lowest. 0.02: 45, 255, 300.">
  <style>.cost-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .cost-bar { fill: var(--accent); } .cost-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .cost-pt { fill: var(--muted); } .cost-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 4 3; }</style>
  <text class="fig-note" x="8.0" y="14.0">threshold</text>
  <text class="fig-note" x="292.0" y="14.0" text-anchor="end">thousand rupees</text>
  <text class="fig-text" x="8.0" y="41.0">0.5</text>
  <rect class="cost-bar" x="50.0" y="26.0" width="180.0" height="20.0" data-value="360" data-dim="w"/>
  <rect class="cost-soft" x="230.8" y="26.8" width="8.5" height="18.5"/>
  <text class="fig-text" x="292.0" y="41.0" text-anchor="end">380</text>
  <text class="fig-note" x="57.0" y="60.0">misses 360, false alarms 20</text>
  <text class="fig-text" x="8.0" y="87.0">0.2</text>
  <rect class="cost-bar" x="50.0" y="72.0" width="72.0" height="20.0" data-value="144" data-dim="w"/>
  <rect class="cost-soft" x="122.8" y="72.8" width="36.5" height="18.5"/>
  <text class="fig-text" x="292.0" y="87.0" text-anchor="end">220</text>
  <text class="fig-note" x="57.0" y="106.0">misses 144, false alarms 76</text>
  <text class="fig-text" x="8.0" y="133.0">0.1</text>
  <rect class="cost-bar" x="50.0" y="118.0" width="45.0" height="20.0" data-value="90" data-dim="w"/>
  <rect class="cost-soft" x="95.8" y="118.8" width="53.5" height="18.5"/>
  <text class="fig-text" x="292.0" y="133.0" text-anchor="end">200</text>
  <text class="fig-note" x="57.0" y="152.0">misses 90, false alarms 110</text>
  <text class="fig-text" x="158.0" y="133.0">lowest</text>
  <text class="fig-text" x="8.0" y="179.0">0.02</text>
  <rect class="cost-bar" x="50.0" y="164.0" width="22.5" height="20.0" data-value="45" data-dim="w"/>
  <rect class="cost-soft" x="73.2" y="164.8" width="126.0" height="18.5"/>
  <text class="fig-text" x="292.0" y="179.0" text-anchor="end">300</text>
  <text class="fig-note" x="57.0" y="198.0">misses 45, false alarms 255</text>
  <path class="fig-line" d="M50 22 V206"/>
</svg>
```

```html figure=winners
<svg viewBox="0 0 300 262" role="img" aria-label="Five models on five measures. Best accuracy: logistic, 0.972. Best precision: neighbours, 1.000. Best recall: balanced logistic, 0.792. Best F1: logistic, 0.653. Best AUC: forest, 0.918.">
  <style>.winners-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .winners-bar { fill: var(--accent); } .winners-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .winners-pt { fill: var(--muted); } .winners-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 4 3; }</style>
  <text class="fig-text" x="8.0" y="14.0">accuracy</text>
  <text class="fig-text" x="292.0" y="14.0" text-anchor="end">logistic 0.972</text>
  <path class="fig-line" d="M20 32 H280"/>
  <rect class="winners-pt" x="242.6" y="26.0" width="2.0" height="12.0"/>
  <rect class="winners-pt" x="267.6" y="26.0" width="2.0" height="12.0"/>
  <rect class="winners-pt" x="266.8" y="26.0" width="2.0" height="12.0"/>
  <rect class="winners-pt" x="269.6" y="26.0" width="2.0" height="12.0"/>
  <rect class="winners-bar" x="269.7" y="22.0" width="6.0" height="20.0"/>
  <text class="fig-text" x="8.0" y="62.0">precision</text>
  <text class="fig-text" x="292.0" y="62.0" text-anchor="end">neighbours 1.000</text>
  <path class="fig-line" d="M20 80 H280"/>
  <rect class="winners-pt" x="266.8" y="74.0" width="2.0" height="12.0"/>
  <rect class="winners-pt" x="84.5" y="74.0" width="2.0" height="12.0"/>
  <rect class="winners-pt" x="211.7" y="74.0" width="2.0" height="12.0"/>
  <rect class="winners-pt" x="271.5" y="74.0" width="2.0" height="12.0"/>
  <rect class="winners-bar" x="277.0" y="70.0" width="6.0" height="20.0"/>
  <text class="fig-text" x="8.0" y="110.0">recall</text>
  <text class="fig-text" x="292.0" y="110.0" text-anchor="end">balanced logistic 0.792</text>
  <path class="fig-line" d="M20 128 H280"/>
  <rect class="winners-pt" x="149.8" y="122.0" width="2.0" height="12.0"/>
  <rect class="winners-pt" x="98.6" y="122.0" width="2.0" height="12.0"/>
  <rect class="winners-pt" x="55.7" y="122.0" width="2.0" height="12.0"/>
  <rect class="winners-pt" x="111.6" y="122.0" width="2.0" height="12.0"/>
  <rect class="winners-bar" x="222.9" y="118.0" width="6.0" height="20.0"/>
  <text class="fig-text" x="8.0" y="158.0">F1</text>
  <text class="fig-text" x="292.0" y="158.0" text-anchor="end">logistic 0.653</text>
  <path class="fig-line" d="M20 176 H280"/>
  <rect class="winners-pt" x="118.1" y="170.0" width="2.0" height="12.0"/>
  <rect class="winners-pt" x="129.5" y="170.0" width="2.0" height="12.0"/>
  <rect class="winners-pt" x="83.2" y="170.0" width="2.0" height="12.0"/>
  <rect class="winners-pt" x="153.4" y="170.0" width="2.0" height="12.0"/>
  <rect class="winners-bar" x="186.8" y="166.0" width="6.0" height="20.0"/>
  <text class="fig-text" x="8.0" y="206.0">AUC</text>
  <text class="fig-text" x="292.0" y="206.0" text-anchor="end">forest 0.918</text>
  <path class="fig-line" d="M20 224 H280"/>
  <rect class="winners-pt" x="242.6" y="218.0" width="2.0" height="12.0"/>
  <rect class="winners-pt" x="246.0" y="218.0" width="2.0" height="12.0"/>
  <rect class="winners-pt" x="234.8" y="218.0" width="2.0" height="12.0"/>
  <rect class="winners-pt" x="244.4" y="218.0" width="2.0" height="12.0"/>
  <rect class="winners-bar" x="255.7" y="214.0" width="6.0" height="20.0"/>
  <text class="fig-note" x="20.0" y="256.0" text-anchor="middle">0</text>
  <text class="fig-note" x="150.0" y="256.0" text-anchor="middle">0.5</text>
  <text class="fig-note" x="280.0" y="256.0" text-anchor="middle">1</text>
</svg>
```
