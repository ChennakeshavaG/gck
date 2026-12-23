## Figures

```html figure=kfold
<svg viewBox="0 0 300 300" role="img" aria-label="100 rows. One split: 70 train, 10 validation, 20 test. Five folds: rows 1 to 80 are cut into five folds of 16, and in rounds 1 to 5 a different fold is held back. The test rows, 81 to 100, are used once at the end, after training on all 80.">
  <style>.kfold-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .kfold-bar { fill: var(--accent); } .kfold-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .kfold-pt { fill: var(--muted); } .kfold-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; } .kfold-dash { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; }</style>
  <text class="fig-text" x="8.0" y="14.0">one split</text>
  <rect class="kfold-soft" x="28.0" y="22.0" width="182.0" height="18.0"/>
  <rect class="kfold-bar" x="210.0" y="21.2" width="26.0" height="19.5"/>
  <rect class="kfold-dash" x="236.0" y="22.0" width="52.0" height="18.0"/>
  <text class="fig-note" x="119.0" y="35.0" text-anchor="middle">train 70</text>
  <text class="fig-note" x="223.0" y="54.0" text-anchor="middle">validation 10</text>
  <text class="fig-note" x="262.0" y="35.0" text-anchor="middle">test 20</text>
  <text class="fig-text" x="8.0" y="82.0">five folds</text>
  <text class="fig-note" x="8.0" y="105.0">1</text>
  <rect class="kfold-bar" x="28.0" y="91.2" width="41.6" height="19.6"/>
  <rect class="kfold-soft" x="69.6" y="92.0" width="41.6" height="18.0"/>
  <rect class="kfold-soft" x="111.2" y="92.0" width="41.6" height="18.0"/>
  <rect class="kfold-soft" x="152.8" y="92.0" width="41.6" height="18.0"/>
  <rect class="kfold-soft" x="194.4" y="92.0" width="41.6" height="18.0"/>
  <rect class="kfold-dash" x="240.0" y="92.0" width="48.0" height="18.0"/>
  <text class="fig-note" x="8.0" y="130.0">2</text>
  <rect class="kfold-soft" x="28.0" y="117.0" width="41.6" height="18.0"/>
  <rect class="kfold-bar" x="69.6" y="116.2" width="41.6" height="19.6"/>
  <rect class="kfold-soft" x="111.2" y="117.0" width="41.6" height="18.0"/>
  <rect class="kfold-soft" x="152.8" y="117.0" width="41.6" height="18.0"/>
  <rect class="kfold-soft" x="194.4" y="117.0" width="41.6" height="18.0"/>
  <rect class="kfold-dash" x="240.0" y="117.0" width="48.0" height="18.0"/>
  <text class="fig-note" x="8.0" y="155.0">3</text>
  <rect class="kfold-soft" x="28.0" y="142.0" width="41.6" height="18.0"/>
  <rect class="kfold-soft" x="69.6" y="142.0" width="41.6" height="18.0"/>
  <rect class="kfold-bar" x="111.2" y="141.2" width="41.6" height="19.6"/>
  <rect class="kfold-soft" x="152.8" y="142.0" width="41.6" height="18.0"/>
  <rect class="kfold-soft" x="194.4" y="142.0" width="41.6" height="18.0"/>
  <rect class="kfold-dash" x="240.0" y="142.0" width="48.0" height="18.0"/>
  <text class="fig-note" x="8.0" y="180.0">4</text>
  <rect class="kfold-soft" x="28.0" y="167.0" width="41.6" height="18.0"/>
  <rect class="kfold-soft" x="69.6" y="167.0" width="41.6" height="18.0"/>
  <rect class="kfold-soft" x="111.2" y="167.0" width="41.6" height="18.0"/>
  <rect class="kfold-bar" x="152.8" y="166.2" width="41.6" height="19.6"/>
  <rect class="kfold-soft" x="194.4" y="167.0" width="41.6" height="18.0"/>
  <rect class="kfold-dash" x="240.0" y="167.0" width="48.0" height="18.0"/>
  <text class="fig-note" x="8.0" y="205.0">5</text>
  <rect class="kfold-soft" x="28.0" y="192.0" width="41.6" height="18.0"/>
  <rect class="kfold-soft" x="69.6" y="192.0" width="41.6" height="18.0"/>
  <rect class="kfold-soft" x="111.2" y="192.0" width="41.6" height="18.0"/>
  <rect class="kfold-soft" x="152.8" y="192.0" width="41.6" height="18.0"/>
  <rect class="kfold-bar" x="194.4" y="191.2" width="41.6" height="19.6"/>
  <rect class="kfold-dash" x="240.0" y="192.0" width="48.0" height="18.0"/>
  <text class="fig-text" x="8.0" y="240.0">at the end, once</text>
  <rect class="kfold-soft" x="28.0" y="250.0" width="208.0" height="18.0"/>
  <rect class="kfold-bar" x="240.0" y="249.2" width="48.0" height="19.6"/>
  <text class="fig-note" x="28.0" y="284.0" text-anchor="start">row 1</text>
  <text class="fig-note" x="236.0" y="284.0" text-anchor="end">80</text>
  <text class="fig-note" x="288.0" y="284.0" text-anchor="end">100</text>
</svg>
```

```html figure=spread
<svg viewBox="0 0 300 298" role="img" aria-label="Accuracy on the same 569 patients. 30 single splits give 0.939 to 1.000. 30 averages over five folds, each with the folds redrawn, give 0.972 to 0.984.">
  <style>.spread-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .spread-bar { fill: var(--accent); } .spread-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .spread-pt { fill: var(--muted); } .spread-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; } .spread-dash { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; }</style>
  <text class="fig-text" x="8.0" y="14.0">30 single splits</text>
  <path class="fig-line" d="M14 109 H286"/>
  <circle class="spread-pt" cx="34.4" cy="104.0" r="3.1"/>
  <circle class="spread-pt" cx="69.5" cy="104.0" r="3.1"/>
  <circle class="spread-pt" cx="104.6" cy="104.0" r="3.1"/>
  <circle class="spread-pt" cx="139.6" cy="104.0" r="3.1"/>
  <circle class="spread-pt" cx="139.6" cy="97.0" r="3.1"/>
  <circle class="spread-pt" cx="139.6" cy="90.0" r="3.1"/>
  <circle class="spread-pt" cx="139.6" cy="83.0" r="3.1"/>
  <circle class="spread-pt" cx="139.6" cy="76.0" r="3.1"/>
  <circle class="spread-pt" cx="139.6" cy="69.0" r="3.1"/>
  <circle class="spread-pt" cx="174.7" cy="104.0" r="3.1"/>
  <circle class="spread-pt" cx="174.7" cy="97.0" r="3.1"/>
  <circle class="spread-pt" cx="174.7" cy="90.0" r="3.1"/>
  <circle class="spread-pt" cx="174.7" cy="83.0" r="3.1"/>
  <circle class="spread-pt" cx="174.7" cy="76.0" r="3.1"/>
  <circle class="spread-pt" cx="174.7" cy="69.0" r="3.1"/>
  <circle class="spread-pt" cx="174.7" cy="62.0" r="3.1"/>
  <circle class="spread-pt" cx="174.7" cy="55.0" r="3.1"/>
  <circle class="spread-pt" cx="174.7" cy="48.0" r="3.1"/>
  <circle class="spread-pt" cx="174.7" cy="41.0" r="3.1"/>
  <circle class="spread-pt" cx="174.7" cy="34.0" r="3.1"/>
  <circle class="spread-pt" cx="209.8" cy="104.0" r="3.1"/>
  <circle class="spread-pt" cx="209.8" cy="97.0" r="3.1"/>
  <circle class="spread-pt" cx="209.8" cy="90.0" r="3.1"/>
  <circle class="spread-pt" cx="209.8" cy="83.0" r="3.1"/>
  <circle class="spread-pt" cx="209.8" cy="76.0" r="3.1"/>
  <circle class="spread-pt" cx="244.9" cy="104.0" r="3.1"/>
  <circle class="spread-pt" cx="244.9" cy="97.0" r="3.1"/>
  <circle class="spread-pt" cx="244.9" cy="90.0" r="3.1"/>
  <circle class="spread-pt" cx="244.9" cy="83.0" r="3.1"/>
  <circle class="spread-pt" cx="280.0" cy="104.0" r="3.1"/>
  <text class="fig-text" x="8.0" y="136.0">30 five-fold averages</text>
  <path class="fig-line" d="M14 259 H286"/>
  <circle class="spread-bar" cx="168.0" cy="254.0" r="3.1"/>
  <circle class="spread-bar" cx="176.0" cy="254.0" r="3.1"/>
  <circle class="spread-bar" cx="176.0" cy="247.0" r="3.1"/>
  <circle class="spread-bar" cx="176.0" cy="240.0" r="3.1"/>
  <circle class="spread-bar" cx="184.0" cy="254.0" r="3.1"/>
  <circle class="spread-bar" cx="184.0" cy="247.0" r="3.1"/>
  <circle class="spread-bar" cx="192.0" cy="254.0" r="3.1"/>
  <circle class="spread-bar" cx="192.0" cy="247.0" r="3.1"/>
  <circle class="spread-bar" cx="192.0" cy="240.0" r="3.1"/>
  <circle class="spread-bar" cx="192.0" cy="233.0" r="3.1"/>
  <circle class="spread-bar" cx="192.0" cy="226.0" r="3.1"/>
  <circle class="spread-bar" cx="192.0" cy="219.0" r="3.1"/>
  <circle class="spread-bar" cx="192.0" cy="212.0" r="3.1"/>
  <circle class="spread-bar" cx="192.0" cy="205.0" r="3.1"/>
  <circle class="spread-bar" cx="192.0" cy="198.0" r="3.1"/>
  <circle class="spread-bar" cx="192.0" cy="191.0" r="3.1"/>
  <circle class="spread-bar" cx="192.0" cy="184.0" r="3.1"/>
  <circle class="spread-bar" cx="192.0" cy="177.0" r="3.1"/>
  <circle class="spread-bar" cx="192.0" cy="170.0" r="3.1"/>
  <circle class="spread-bar" cx="192.0" cy="163.0" r="3.1"/>
  <circle class="spread-bar" cx="192.0" cy="156.0" r="3.1"/>
  <circle class="spread-bar" cx="200.0" cy="254.0" r="3.1"/>
  <circle class="spread-bar" cx="200.0" cy="247.0" r="3.1"/>
  <circle class="spread-bar" cx="200.0" cy="240.0" r="3.1"/>
  <circle class="spread-bar" cx="200.0" cy="233.0" r="3.1"/>
  <circle class="spread-bar" cx="208.0" cy="254.0" r="3.1"/>
  <circle class="spread-bar" cx="208.0" cy="247.0" r="3.1"/>
  <circle class="spread-bar" cx="208.0" cy="240.0" r="3.1"/>
  <circle class="spread-bar" cx="208.0" cy="233.0" r="3.1"/>
  <circle class="spread-bar" cx="216.0" cy="254.0" r="3.1"/>
  <path class="fig-line" d="M40.0 259 v5"/>
  <text class="fig-note" x="40.0" y="276.0" text-anchor="middle">0.94</text>
  <path class="fig-line" d="M120.0 259 v5"/>
  <text class="fig-note" x="120.0" y="276.0" text-anchor="middle">0.96</text>
  <path class="fig-line" d="M200.0 259 v5"/>
  <text class="fig-note" x="200.0" y="276.0" text-anchor="middle">0.98</text>
  <path class="fig-line" d="M280.0 259 v5"/>
  <text class="fig-note" x="280.0" y="276.0" text-anchor="middle">1.00</text>
  <text class="fig-note" x="150.0" y="292.0" text-anchor="middle">accuracy</text>
</svg>
```

```html figure=frauds
<svg viewBox="0 0 300 278" role="img" aria-label="Frauds in each of five folds of 600 payments. Plain folds, cut in file order: 30, 39, 37, 29, 28. Stratified folds: 32, 32, 33, 33, 33.">
  <style>.frauds-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .frauds-bar { fill: var(--accent); } .frauds-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .frauds-pt { fill: var(--muted); } .frauds-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; } .frauds-dash { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; }</style>
  <text class="fig-text" x="8.0" y="16.0">plain folds</text>
  <text class="fig-note" x="292.0" y="16.0" text-anchor="end">frauds</text>
  <text class="fig-note" x="8.0" y="38.0">fold 1</text>
  <rect class="frauds-pt" x="60.0" y="26.0" width="150.0" height="15.0" data-value="30" data-dim="w"/>
  <text class="fig-text" x="292.0" y="38.0" text-anchor="end">30</text>
  <text class="fig-note" x="8.0" y="59.0">fold 2</text>
  <rect class="frauds-pt" x="60.0" y="47.0" width="195.0" height="15.0" data-value="39" data-dim="w"/>
  <text class="fig-text" x="292.0" y="59.0" text-anchor="end">39</text>
  <text class="fig-note" x="8.0" y="80.0">fold 3</text>
  <rect class="frauds-pt" x="60.0" y="68.0" width="185.0" height="15.0" data-value="37" data-dim="w"/>
  <text class="fig-text" x="292.0" y="80.0" text-anchor="end">37</text>
  <text class="fig-note" x="8.0" y="101.0">fold 4</text>
  <rect class="frauds-pt" x="60.0" y="89.0" width="145.0" height="15.0" data-value="29" data-dim="w"/>
  <text class="fig-text" x="292.0" y="101.0" text-anchor="end">29</text>
  <text class="fig-note" x="8.0" y="122.0">fold 5</text>
  <rect class="frauds-pt" x="60.0" y="110.0" width="140.0" height="15.0" data-value="28" data-dim="w"/>
  <text class="fig-text" x="292.0" y="122.0" text-anchor="end">28</text>
  <path class="fig-line" d="M60 22 V130"/>
  <text class="fig-text" x="8.0" y="154.0">stratified folds</text>
  <text class="fig-note" x="292.0" y="154.0" text-anchor="end">frauds</text>
  <text class="fig-note" x="8.0" y="176.0">fold 1</text>
  <rect class="frauds-bar" x="60.0" y="164.0" width="160.0" height="15.0" data-value="32" data-dim="w"/>
  <text class="fig-text" x="292.0" y="176.0" text-anchor="end">32</text>
  <text class="fig-note" x="8.0" y="197.0">fold 2</text>
  <rect class="frauds-bar" x="60.0" y="185.0" width="160.0" height="15.0" data-value="32" data-dim="w"/>
  <text class="fig-text" x="292.0" y="197.0" text-anchor="end">32</text>
  <text class="fig-note" x="8.0" y="218.0">fold 3</text>
  <rect class="frauds-bar" x="60.0" y="206.0" width="165.0" height="15.0" data-value="33" data-dim="w"/>
  <text class="fig-text" x="292.0" y="218.0" text-anchor="end">33</text>
  <text class="fig-note" x="8.0" y="239.0">fold 4</text>
  <rect class="frauds-bar" x="60.0" y="227.0" width="165.0" height="15.0" data-value="33" data-dim="w"/>
  <text class="fig-text" x="292.0" y="239.0" text-anchor="end">33</text>
  <text class="fig-note" x="8.0" y="260.0">fold 5</text>
  <rect class="frauds-bar" x="60.0" y="248.0" width="165.0" height="15.0" data-value="33" data-dim="w"/>
  <text class="fig-text" x="292.0" y="260.0" text-anchor="end">33</text>
  <path class="fig-line" d="M60 160 V268"/>
</svg>
```

```html figure=seven
<svg viewBox="0 0 300 236" role="img" aria-label="Seven points and the boundary halfway between the two class means. With all seven the boundary is at 0.83. With (0, 0) left out it is at 1.5. The point (0, 0) is below the boundary both times, so it is called positive, which is wrong.">
  <style>.seven-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .seven-bar { fill: var(--accent); } .seven-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .seven-pt { fill: var(--muted); } .seven-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; } .seven-dash { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; }</style>
  <text class="fig-text" x="8.0" y="14.0">all seven</text>
  <rect class="fig-box" x="4.0" y="134.7" width="142.0" height="79.3"/>
  <path class="seven-cut" d="M4 134.7 H146"/>
  <text class="fig-text" x="8.0" y="128.7">0.83</text>
  <text class="fig-note" x="8.0" y="208.0">called positive</text>
  <path class="seven-pt" d="M27.0 180.6 L33.0 191.4 H21.0 Z"/>
  <path class="seven-pt" d="M51.0 180.6 L57.0 191.4 H45.0 Z"/>
  <path class="seven-pt" d="M99.0 180.6 L105.0 191.4 H93.0 Z"/>
  <path class="seven-pt" d="M123.0 180.6 L129.0 191.4 H117.0 Z"/>
  <rect class="seven-pt" x="22.0" y="41.0" width="10.0" height="10.0"/>
  <rect class="seven-pt" x="118.0" y="41.0" width="10.0" height="10.0"/>
  <rect class="seven-hot" x="70.0" y="153.0" width="10.0" height="10.0"/>
  <path class="seven-cut" d="M70.0 181.0 L80.0 191.0 M70.0 191.0 L80.0 181.0"/>
  <path class="seven-cut" d="M70.0 78.3 L80.0 88.3 M70.0 88.3 L80.0 78.3"/>
  <text class="fig-text" x="158.0" y="14.0">(0, 0) left out</text>
  <rect class="fig-box" x="154.0" y="116.0" width="142.0" height="98.0"/>
  <path class="seven-cut" d="M154 116.0 H296"/>
  <text class="fig-text" x="158.0" y="110.0">1.5</text>
  <text class="fig-note" x="158.0" y="208.0">called positive</text>
  <path class="seven-pt" d="M177.0 180.6 L183.0 191.4 H171.0 Z"/>
  <path class="seven-pt" d="M201.0 180.6 L207.0 191.4 H195.0 Z"/>
  <path class="seven-pt" d="M249.0 180.6 L255.0 191.4 H243.0 Z"/>
  <path class="seven-pt" d="M273.0 180.6 L279.0 191.4 H267.0 Z"/>
  <rect class="seven-pt" x="172.0" y="41.0" width="10.0" height="10.0"/>
  <rect class="seven-pt" x="268.0" y="41.0" width="10.0" height="10.0"/>
  <rect class="seven-hot" x="220.0" y="153.0" width="10.0" height="10.0"/>
  <path class="seven-cut" d="M220.0 181.0 L230.0 191.0 M220.0 191.0 L230.0 181.0"/>
  <path class="seven-cut" d="M220.0 41.0 L230.0 51.0 M220.0 51.0 L230.0 41.0"/>
  <text class="fig-note" x="150.0" y="230.0" text-anchor="middle">crosses: class means</text>
</svg>
```

```html figure=six
<svg viewBox="0 0 300 284" role="img" aria-label="Six points on a line: positive at 2, 3 and 7, negative at 8, 12 and 13. With all six the cut is at 7.5 and all are right. Leaving out 7 moves the cut to 6.75 and 7 is wrong. Leaving out 8 moves the cut to 8.25 and 8 is wrong. The other four stay right.">
  <style>.six-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .six-bar { fill: var(--accent); } .six-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .six-pt { fill: var(--muted); } .six-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; } .six-dash { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; }</style>
  <text class="fig-note" x="8.0" y="14.0">left out</text>
  <text class="fig-note" x="292.0" y="14.0" text-anchor="end">cut</text>
  <text class="fig-note" x="8.0" y="40.0">none</text>
  <path class="fig-line" d="M76 44 H236"/>
  <path class="six-cut" d="M155.5 24 V48"/>
  <text class="fig-text" x="292.0" y="40.0" text-anchor="end">7.5</text>
  <path class="six-pt" d="M84.0 30.6 L90.0 41.4 H78.0 Z"/>
  <path class="six-pt" d="M97.0 30.6 L103.0 41.4 H91.0 Z"/>
  <path class="six-pt" d="M149.0 30.6 L155.0 41.4 H143.0 Z"/>
  <rect class="six-pt" x="157.0" y="31.0" width="10.0" height="10.0"/>
  <rect class="six-pt" x="209.0" y="31.0" width="10.0" height="10.0"/>
  <rect class="six-pt" x="222.0" y="31.0" width="10.0" height="10.0"/>
  <text class="fig-note" x="8.0" y="74.0">2</text>
  <path class="fig-line" d="M76 78 H236"/>
  <path class="six-cut" d="M162.0 58 V82"/>
  <text class="fig-text" x="292.0" y="74.0" text-anchor="end">8</text>
  <path class="six-soft" d="M84.0 64.6 L90.0 75.4 H78.0 Z"/>
  <path class="six-pt" d="M97.0 64.6 L103.0 75.4 H91.0 Z"/>
  <path class="six-pt" d="M149.0 64.6 L155.0 75.4 H143.0 Z"/>
  <rect class="six-pt" x="157.0" y="65.0" width="10.0" height="10.0"/>
  <rect class="six-pt" x="209.0" y="65.0" width="10.0" height="10.0"/>
  <rect class="six-pt" x="222.0" y="65.0" width="10.0" height="10.0"/>
  <text class="fig-note" x="8.0" y="108.0">3</text>
  <path class="fig-line" d="M76 112 H236"/>
  <path class="six-cut" d="M158.8 92 V116"/>
  <text class="fig-text" x="292.0" y="108.0" text-anchor="end">7.75</text>
  <path class="six-pt" d="M84.0 98.6 L90.0 109.4 H78.0 Z"/>
  <path class="six-soft" d="M97.0 98.6 L103.0 109.4 H91.0 Z"/>
  <path class="six-pt" d="M149.0 98.6 L155.0 109.4 H143.0 Z"/>
  <rect class="six-pt" x="157.0" y="99.0" width="10.0" height="10.0"/>
  <rect class="six-pt" x="209.0" y="99.0" width="10.0" height="10.0"/>
  <rect class="six-pt" x="222.0" y="99.0" width="10.0" height="10.0"/>
  <text class="fig-text" x="8.0" y="142.0">7, wrong</text>
  <path class="fig-line" d="M76 146 H236"/>
  <path class="six-cut" d="M145.8 126 V150"/>
  <text class="fig-text" x="292.0" y="142.0" text-anchor="end">6.75</text>
  <path class="six-pt" d="M84.0 132.6 L90.0 143.4 H78.0 Z"/>
  <path class="six-pt" d="M97.0 132.6 L103.0 143.4 H91.0 Z"/>
  <path class="six-hot" d="M149.0 132.6 L155.0 143.4 H143.0 Z"/>
  <rect class="six-pt" x="157.0" y="133.0" width="10.0" height="10.0"/>
  <rect class="six-pt" x="209.0" y="133.0" width="10.0" height="10.0"/>
  <rect class="six-pt" x="222.0" y="133.0" width="10.0" height="10.0"/>
  <text class="fig-text" x="8.0" y="176.0">8, wrong</text>
  <path class="fig-line" d="M76 180 H236"/>
  <path class="six-cut" d="M165.2 160 V184"/>
  <text class="fig-text" x="292.0" y="176.0" text-anchor="end">8.25</text>
  <path class="six-pt" d="M84.0 166.6 L90.0 177.4 H78.0 Z"/>
  <path class="six-pt" d="M97.0 166.6 L103.0 177.4 H91.0 Z"/>
  <path class="six-pt" d="M149.0 166.6 L155.0 177.4 H143.0 Z"/>
  <rect class="six-hot" x="157.0" y="167.0" width="10.0" height="10.0"/>
  <rect class="six-pt" x="209.0" y="167.0" width="10.0" height="10.0"/>
  <rect class="six-pt" x="222.0" y="167.0" width="10.0" height="10.0"/>
  <text class="fig-note" x="8.0" y="210.0">12</text>
  <path class="fig-line" d="M76 214 H236"/>
  <path class="six-cut" d="M152.2 194 V218"/>
  <text class="fig-text" x="292.0" y="210.0" text-anchor="end">7.25</text>
  <path class="six-pt" d="M84.0 200.6 L90.0 211.4 H78.0 Z"/>
  <path class="six-pt" d="M97.0 200.6 L103.0 211.4 H91.0 Z"/>
  <path class="six-pt" d="M149.0 200.6 L155.0 211.4 H143.0 Z"/>
  <rect class="six-pt" x="157.0" y="201.0" width="10.0" height="10.0"/>
  <rect class="six-soft" x="209.0" y="201.0" width="10.0" height="10.0"/>
  <rect class="six-pt" x="222.0" y="201.0" width="10.0" height="10.0"/>
  <text class="fig-note" x="8.0" y="244.0">13</text>
  <path class="fig-line" d="M76 248 H236"/>
  <path class="six-cut" d="M149.0 228 V252"/>
  <text class="fig-text" x="292.0" y="244.0" text-anchor="end">7</text>
  <path class="six-pt" d="M84.0 234.6 L90.0 245.4 H78.0 Z"/>
  <path class="six-pt" d="M97.0 234.6 L103.0 245.4 H91.0 Z"/>
  <path class="six-pt" d="M149.0 234.6 L155.0 245.4 H143.0 Z"/>
  <rect class="six-pt" x="157.0" y="235.0" width="10.0" height="10.0"/>
  <rect class="six-pt" x="209.0" y="235.0" width="10.0" height="10.0"/>
  <rect class="six-soft" x="222.0" y="235.0" width="10.0" height="10.0"/>
  <text class="fig-note" x="84.0" y="268.0" text-anchor="middle">2</text>
  <text class="fig-note" x="162.0" y="268.0" text-anchor="middle">8</text>
  <text class="fig-note" x="227.0" y="268.0" text-anchor="middle">13</text>
</svg>
```
