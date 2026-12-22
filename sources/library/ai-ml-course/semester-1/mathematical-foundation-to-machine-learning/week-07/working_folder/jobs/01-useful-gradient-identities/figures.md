## Figures

```html figure=one
<svg viewBox="0 0 300 168" role="img" aria-label="The sum 2 x1 + 5 x2 − 1 x3. The derivative by x1 is 2, by x2 is 5, by x3 is −1. Side by side they form the row 2, 5, −1, which is a transposed.">
  <style>.one-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); }</style>
  <defs><marker id="one-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <rect class="fig-box" x="52.0" y="30.0" width="56.0" height="30.0"/>
  <rect class="fig-box" x="52.0" y="106.0" width="56.0" height="30.0"/>
  <rect class="fig-box" x="216.0" y="30.0" width="56.0" height="30.0"/>
  <rect class="fig-box" x="216.0" y="106.0" width="56.0" height="30.0"/>
  <rect class="one-hot" x="134.0" y="30.0" width="56.0" height="30.0"/>
  <rect class="one-hot" x="134.0" y="106.0" width="56.0" height="30.0"/>
  <text class="fig-text" x="12.0" y="18.0" xml:space="preserve">x<tspan dy="-4">T</tspan><tspan dy="4">a, one term per entry</tspan></text>
  <text class="fig-text" x="70.1" y="49.0" xml:space="preserve">2x<tspan dy="4">1</tspan></text>
  <path class="fig-line" d="M80.0 64.0 L80.0 102.0" marker-end="url(#one-tip)"/>
  <text class="fig-text" x="76.7" y="125.0" xml:space="preserve">2</text>
  <text class="fig-note" x="86.0" y="87.0" xml:space="preserve">by x<tspan dy="4">1</tspan></text>
  <text class="fig-text" x="152.1" y="49.0" xml:space="preserve">5x<tspan dy="4">2</tspan></text>
  <path class="fig-line" d="M162.0 64.0 L162.0 102.0" marker-end="url(#one-tip)"/>
  <text class="fig-text" x="158.7" y="125.0" xml:space="preserve">5</text>
  <text class="fig-note" x="117.7" y="49.0" xml:space="preserve">+</text>
  <text class="fig-note" x="168.0" y="87.0" xml:space="preserve">by x<tspan dy="4">2</tspan></text>
  <text class="fig-text" x="230.8" y="49.0" xml:space="preserve">−1x<tspan dy="4">3</tspan></text>
  <path class="fig-line" d="M244.0 64.0 L244.0 102.0" marker-end="url(#one-tip)"/>
  <text class="fig-text" x="237.4" y="125.0" xml:space="preserve">−1</text>
  <text class="fig-note" x="199.7" y="49.0" xml:space="preserve">+</text>
  <text class="fig-note" x="250.0" y="87.0" xml:space="preserve">by x<tspan dy="4">3</tspan></text>
  <text class="fig-text" x="12.0" y="156.0" xml:space="preserve">the gradient: the row a<tspan dy="-4">T</tspan></text>
</svg>
```

```html figure=shapes
<svg viewBox="0 0 300 324" role="img" aria-label="Four expressions drawn as boxes to scale, each a row, then matrices, then a column, so each is one number. The gradients by x in the first and third, and by s in the last, are rows of n entries. The gradient by the matrix X in the second is m by n, the shape of X.">
  <style>.shapes-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); }</style>
  <rect class="fig-box" x="12.0" y="61.0" width="27.0" height="9.0"/>
  <rect class="fig-box" x="47.0" y="52.0" width="9.0" height="27.0"/>
  <rect class="fig-box" x="12.0" y="137.0" width="45.0" height="9.0"/>
  <rect class="fig-box" x="65.0" y="119.0" width="27.0" height="45.0"/>
  <rect class="fig-box" x="100.0" y="128.0" width="9.0" height="27.0"/>
  <rect class="fig-box" x="12.0" y="213.0" width="27.0" height="9.0"/>
  <rect class="fig-box" x="47.0" y="204.0" width="27.0" height="27.0"/>
  <rect class="fig-box" x="82.0" y="204.0" width="9.0" height="27.0"/>
  <rect class="fig-box" x="12.0" y="289.0" width="45.0" height="9.0"/>
  <rect class="fig-box" x="65.0" y="271.0" width="45.0" height="45.0"/>
  <rect class="fig-box" x="118.0" y="271.0" width="9.0" height="45.0"/>
  <rect class="shapes-hot" x="196.0" y="61.0" width="27.0" height="9.0"/>
  <rect class="shapes-hot" x="196.0" y="119.0" width="27.0" height="45.0"/>
  <rect class="shapes-hot" x="196.0" y="213.0" width="27.0" height="9.0"/>
  <rect class="shapes-hot" x="196.0" y="289.0" width="27.0" height="9.0"/>
  <text class="fig-note" x="12.0" y="18.0" xml:space="preserve">expression</text>
  <text class="fig-note" x="196.0" y="18.0" xml:space="preserve">its gradient</text>
  <text class="fig-text" x="12.0" y="42.0" xml:space="preserve">x<tspan dy="-4">T</tspan><tspan dy="4">a  or  a</tspan><tspan dy="-4">T</tspan><tspan dy="4">x</tspan></text>
  <text class="fig-text" x="236.0" y="69.5" xml:space="preserve">1 × n</text>
  <text class="fig-text" x="12.0" y="109.0" xml:space="preserve">a<tspan dy="-4">T</tspan><tspan dy="4">Xb</tspan></text>
  <text class="fig-text" x="236.0" y="145.5" xml:space="preserve">m × n</text>
  <text class="fig-text" x="12.0" y="194.0" xml:space="preserve">x<tspan dy="-4">T</tspan><tspan dy="4">Bx</tspan></text>
  <text class="fig-text" x="236.0" y="221.5" xml:space="preserve">1 × n</text>
  <text class="fig-text" x="12.0" y="261.0" xml:space="preserve">(x − As)<tspan dy="-4">T</tspan><tspan dy="4">W(x − As)</tspan></text>
  <text class="fig-text" x="236.0" y="297.5" xml:space="preserve">1 × n</text>
</svg>
```

```html figure=entry
<svg viewBox="0 0 300 380" role="img" aria-label="Three panels with a = 2, −1 down the left side and b = 1, 3, 4 along the top. Panel 1: the entry x12 of X is marked. Panel 2: its slope, 2 times 3 = 6, in the same position. Panel 3: all six products, rows 2, 6, 8 and −1, −3, −4.">
  <style>.entry-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); }</style>
  <rect class="fig-box" x="62.0" y="60.0" width="48.0" height="28.0"/>
  <rect class="fig-box" x="158.0" y="60.0" width="48.0" height="28.0"/>
  <rect class="fig-box" x="62.0" y="88.0" width="48.0" height="28.0"/>
  <rect class="fig-box" x="110.0" y="88.0" width="48.0" height="28.0"/>
  <rect class="fig-box" x="158.0" y="88.0" width="48.0" height="28.0"/>
  <rect class="fig-box" x="62.0" y="186.0" width="48.0" height="28.0"/>
  <rect class="fig-box" x="158.0" y="186.0" width="48.0" height="28.0"/>
  <rect class="fig-box" x="62.0" y="214.0" width="48.0" height="28.0"/>
  <rect class="fig-box" x="110.0" y="214.0" width="48.0" height="28.0"/>
  <rect class="fig-box" x="158.0" y="214.0" width="48.0" height="28.0"/>
  <rect class="fig-box" x="62.0" y="312.0" width="48.0" height="28.0"/>
  <rect class="fig-box" x="158.0" y="312.0" width="48.0" height="28.0"/>
  <rect class="fig-box" x="62.0" y="340.0" width="48.0" height="28.0"/>
  <rect class="fig-box" x="110.0" y="340.0" width="48.0" height="28.0"/>
  <rect class="fig-box" x="158.0" y="340.0" width="48.0" height="28.0"/>
  <rect class="entry-hot" x="110.0" y="60.0" width="48.0" height="28.0"/>
  <rect class="entry-hot" x="110.0" y="186.0" width="48.0" height="28.0"/>
  <rect class="entry-hot" x="110.0" y="312.0" width="48.0" height="28.0"/>
  <text class="fig-text" x="12.0" y="18.0" xml:space="preserve">1  move one entry of X</text>
  <text class="fig-note" x="82.7" y="52.0" xml:space="preserve">1</text>
  <text class="fig-text" x="130.7" y="52.0" xml:space="preserve">3</text>
  <text class="fig-note" x="178.7" y="52.0" xml:space="preserve">4</text>
  <text class="fig-text" x="45.4" y="78.0" xml:space="preserve">2</text>
  <text class="fig-note" x="38.8" y="106.0" xml:space="preserve">−1</text>
  <text class="fig-note" x="218.0" y="52.0" xml:space="preserve">b<tspan dy="-4">T</tspan></text>
  <text class="fig-note" x="45.4" y="52.0" xml:space="preserve">a</text>
  <text class="fig-text" x="76.1" y="78.0" xml:space="preserve">x<tspan dy="4">1</tspan>1</text>
  <text class="fig-text" x="124.1" y="78.0" xml:space="preserve">x<tspan dy="4">1</tspan>2</text>
  <text class="fig-text" x="172.1" y="78.0" xml:space="preserve">x<tspan dy="4">1</tspan>3</text>
  <text class="fig-text" x="76.1" y="106.0" xml:space="preserve">x<tspan dy="4">2</tspan>1</text>
  <text class="fig-text" x="124.1" y="106.0" xml:space="preserve">x<tspan dy="4">2</tspan>2</text>
  <text class="fig-text" x="172.1" y="106.0" xml:space="preserve">x<tspan dy="4">2</tspan>3</text>
  <text class="fig-text" x="12.0" y="144.0" xml:space="preserve">2  its slope is 2 × 3</text>
  <text class="fig-note" x="82.7" y="178.0" xml:space="preserve">1</text>
  <text class="fig-text" x="130.7" y="178.0" xml:space="preserve">3</text>
  <text class="fig-note" x="178.7" y="178.0" xml:space="preserve">4</text>
  <text class="fig-text" x="45.4" y="204.0" xml:space="preserve">2</text>
  <text class="fig-note" x="38.8" y="232.0" xml:space="preserve">−1</text>
  <text class="fig-note" x="218.0" y="178.0" xml:space="preserve">b<tspan dy="-4">T</tspan></text>
  <text class="fig-note" x="45.4" y="178.0" xml:space="preserve">a</text>
  <text class="fig-text" x="130.7" y="204.0" xml:space="preserve">6</text>
  <text class="fig-text" x="12.0" y="270.0" xml:space="preserve">3  every entry the same way</text>
  <text class="fig-text" x="82.7" y="304.0" xml:space="preserve">1</text>
  <text class="fig-text" x="130.7" y="304.0" xml:space="preserve">3</text>
  <text class="fig-text" x="178.7" y="304.0" xml:space="preserve">4</text>
  <text class="fig-text" x="45.4" y="330.0" xml:space="preserve">2</text>
  <text class="fig-text" x="38.8" y="358.0" xml:space="preserve">−1</text>
  <text class="fig-note" x="218.0" y="304.0" xml:space="preserve">b<tspan dy="-4">T</tspan></text>
  <text class="fig-note" x="45.4" y="304.0" xml:space="preserve">a</text>
  <text class="fig-text" x="82.7" y="330.0" xml:space="preserve">2</text>
  <text class="fig-text" x="130.7" y="330.0" xml:space="preserve">6</text>
  <text class="fig-text" x="178.7" y="330.0" xml:space="preserve">8</text>
  <text class="fig-text" x="79.4" y="358.0" xml:space="preserve">−1</text>
  <text class="fig-text" x="127.4" y="358.0" xml:space="preserve">−3</text>
  <text class="fig-text" x="175.4" y="358.0" xml:space="preserve">−4</text>
</svg>
```

```html figure=copies
<svg viewBox="0 0 300 212" role="img" aria-label="With B = 1, 2, 3, 4 and x = 1, 2. Only the left copy of x moves: the row 5, 11. Only the right copy moves: the row 7, 10. Their sum is the gradient: 12, 21.">
  <style>.copies-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); }</style>
  <rect class="fig-box" x="130.0" y="30.0" width="40.0" height="28.0"/>
  <rect class="fig-box" x="170.0" y="30.0" width="40.0" height="28.0"/>
  <rect class="fig-box" x="130.0" y="102.0" width="40.0" height="28.0"/>
  <rect class="fig-box" x="170.0" y="102.0" width="40.0" height="28.0"/>
  <rect class="copies-hot" x="130.0" y="174.0" width="40.0" height="28.0"/>
  <rect class="copies-hot" x="170.0" y="174.0" width="40.0" height="28.0"/>
  <text class="fig-text" x="12.0" y="18.0" xml:space="preserve">1  only the left x moves</text>
  <text class="fig-note" x="83.0" y="48.0" xml:space="preserve">(Bx)<tspan dy="-4">T</tspan></text>
  <text class="fig-text" x="146.7" y="48.0" xml:space="preserve">5</text>
  <text class="fig-text" x="183.4" y="48.0" xml:space="preserve">11</text>
  <text class="fig-text" x="12.0" y="90.0" xml:space="preserve">2  only the right x moves</text>
  <text class="fig-note" x="96.2" y="120.0" xml:space="preserve">x<tspan dy="-4">T</tspan><tspan dy="4">B</tspan></text>
  <text class="fig-text" x="146.7" y="120.0" xml:space="preserve">7</text>
  <text class="fig-text" x="183.4" y="120.0" xml:space="preserve">10</text>
  <text class="fig-text" x="12.0" y="162.0" xml:space="preserve">3  add the two rows</text>
  <text class="fig-note" x="50.0" y="192.0" xml:space="preserve">x<tspan dy="-4">T</tspan><tspan dy="4">(B + B</tspan><tspan dy="-4">T</tspan><tspan dy="4">)</tspan></text>
  <text class="fig-text" x="143.4" y="192.0" xml:space="preserve">12</text>
  <text class="fig-text" x="183.4" y="192.0" xml:space="preserve">21</text>
</svg>
```

```html figure=chain
<svg viewBox="0 0 300 268" role="img" aria-label="s gives r = x − A s, and r gives the number r transposed W r. The slopes along the two steps are −A and 2 r transposed W. With numbers: the row 8, 4, −6 times the 3 by 2 matrix −A gives the row −12, 8.">
  <style>.chain-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); }</style>
  <defs><marker id="chain-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <rect class="fig-box" x="12.0" y="30.0" width="64.0" height="30.0"/>
  <rect class="fig-box" x="118.0" y="30.0" width="64.0" height="30.0"/>
  <rect class="fig-box" x="224.0" y="30.0" width="64.0" height="30.0"/>
  <rect class="fig-box" x="12.0" y="144.0" width="34.0" height="26.0"/>
  <rect class="fig-box" x="46.0" y="144.0" width="34.0" height="26.0"/>
  <rect class="fig-box" x="80.0" y="144.0" width="34.0" height="26.0"/>
  <rect class="fig-box" x="156.0" y="118.0" width="34.0" height="26.0"/>
  <rect class="fig-box" x="190.0" y="118.0" width="34.0" height="26.0"/>
  <rect class="fig-box" x="156.0" y="144.0" width="34.0" height="26.0"/>
  <rect class="fig-box" x="190.0" y="144.0" width="34.0" height="26.0"/>
  <rect class="fig-box" x="156.0" y="170.0" width="34.0" height="26.0"/>
  <rect class="fig-box" x="190.0" y="170.0" width="34.0" height="26.0"/>
  <rect class="chain-hot" x="156.0" y="232.0" width="34.0" height="26.0"/>
  <rect class="chain-hot" x="190.0" y="232.0" width="34.0" height="26.0"/>
  <text class="fig-text" x="40.7" y="49.0" xml:space="preserve">s</text>
  <text class="fig-text" x="146.7" y="49.0" xml:space="preserve">r</text>
  <text class="fig-text" x="242.8" y="49.0" xml:space="preserve">r<tspan dy="-4">T</tspan><tspan dy="4">Wr</tspan></text>
  <path class="fig-line" d="M80.0 45.0 L114.0 45.0" marker-end="url(#chain-tip)"/>
  <path class="fig-line" d="M186.0 45.0 L220.0 45.0" marker-end="url(#chain-tip)"/>
  <text class="fig-note" x="117.0" y="18.0" xml:space="preserve">r = x − As</text>
  <text class="fig-note" x="223.0" y="18.0" xml:space="preserve">one number</text>
  <text class="fig-text" x="90.4" y="80.0" xml:space="preserve">−A</text>
  <text class="fig-text" x="189.8" y="80.0" xml:space="preserve">2r<tspan dy="-4">T</tspan><tspan dy="4">W</tspan></text>
  <text class="fig-note" x="12.0" y="108.0" xml:space="preserve">2r<tspan dy="-4">T</tspan><tspan dy="4">W</tspan></text>
  <text class="fig-note" x="156.0" y="108.0" xml:space="preserve">−A</text>
  <text class="fig-text" x="25.7" y="161.0" xml:space="preserve">8</text>
  <text class="fig-text" x="59.7" y="161.0" xml:space="preserve">4</text>
  <text class="fig-text" x="90.4" y="161.0" xml:space="preserve">−6</text>
  <text class="fig-note" x="131.7" y="161.0" xml:space="preserve">×</text>
  <text class="fig-text" x="166.4" y="135.0" xml:space="preserve">−1</text>
  <text class="fig-text" x="203.7" y="135.0" xml:space="preserve">0</text>
  <text class="fig-text" x="166.4" y="161.0" xml:space="preserve">−1</text>
  <text class="fig-text" x="200.4" y="161.0" xml:space="preserve">−1</text>
  <text class="fig-text" x="169.7" y="187.0" xml:space="preserve">0</text>
  <text class="fig-text" x="200.4" y="187.0" xml:space="preserve">−2</text>
  <text class="fig-note" x="46.5" y="186.0" xml:space="preserve">1 × m</text>
  <text class="fig-note" x="173.5" y="212.0" xml:space="preserve">m × n</text>
  <text class="fig-note" x="12.0" y="249.0" xml:space="preserve">= −2r<tspan dy="-4">T</tspan><tspan dy="4">WA</tspan></text>
  <text class="fig-text" x="163.1" y="249.0" xml:space="preserve">−12</text>
  <text class="fig-text" x="203.7" y="249.0" xml:space="preserve">8</text>
  <text class="fig-text" x="236.0" y="249.0" xml:space="preserve">1 × n</text>
</svg>
```
