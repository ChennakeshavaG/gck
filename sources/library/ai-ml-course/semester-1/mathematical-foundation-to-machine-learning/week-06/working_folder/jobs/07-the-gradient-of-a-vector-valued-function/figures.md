## Figures

```html figure=kinds
<svg viewBox="0 0 300 208" role="img" aria-label="The input x1 = 1, x2 = 2 goes into two functions. The real-valued one gives one number, 3. The vector-valued one gives a column of two numbers, 3 and −1.">
  <style>.kinds-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); }</style>
  <defs><marker id="kinds-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <rect class="fig-box" x="40.0" y="28.0" width="36.0" height="26.0"/>
  <rect class="fig-box" x="40.0" y="54.0" width="36.0" height="26.0"/>
  <rect class="fig-box" x="120.0" y="39.0" width="36.0" height="30.0"/>
  <rect class="fig-box" x="40.0" y="134.0" width="36.0" height="26.0"/>
  <rect class="fig-box" x="40.0" y="160.0" width="36.0" height="26.0"/>
  <rect class="fig-box" x="120.0" y="145.0" width="36.0" height="30.0"/>
  <rect class="kinds-hot" x="200.0" y="41.0" width="36.0" height="26.0"/>
  <rect class="kinds-hot" x="200.0" y="134.0" width="36.0" height="26.0"/>
  <rect class="kinds-hot" x="200.0" y="160.0" width="36.0" height="26.0"/>
  <text class="fig-text" x="12.0" y="16.0" xml:space="preserve">real-valued</text>
  <text class="fig-text" x="54.7" y="45.0" xml:space="preserve">1</text>
  <text class="fig-note" x="18.8" y="45.0" xml:space="preserve">x<tspan dy="4">1</tspan></text>
  <text class="fig-text" x="54.7" y="71.0" xml:space="preserve">2</text>
  <text class="fig-note" x="18.8" y="71.0" xml:space="preserve">x<tspan dy="4">2</tspan></text>
  <path class="fig-line" d="M80.0 54.0 L118.0 54.0" marker-end="url(#kinds-tip)"/>
  <text class="fig-text" x="134.7" y="58.0" xml:space="preserve">f</text>
  <path class="fig-line" d="M158.0 54.0 L196.0 54.0" marker-end="url(#kinds-tip)"/>
  <text class="fig-text" x="214.7" y="58.0" xml:space="preserve">3</text>
  <text class="fig-note" x="244.0" y="58.0" xml:space="preserve">f</text>
  <text class="fig-note" x="185.0" y="83.0" xml:space="preserve">one number</text>
  <text class="fig-text" x="12.0" y="122.0" xml:space="preserve">vector-valued</text>
  <text class="fig-text" x="54.7" y="151.0" xml:space="preserve">1</text>
  <text class="fig-note" x="18.8" y="151.0" xml:space="preserve">x<tspan dy="4">1</tspan></text>
  <text class="fig-text" x="54.7" y="177.0" xml:space="preserve">2</text>
  <text class="fig-note" x="18.8" y="177.0" xml:space="preserve">x<tspan dy="4">2</tspan></text>
  <path class="fig-line" d="M80.0 160.0 L118.0 160.0" marker-end="url(#kinds-tip)"/>
  <text class="fig-text" x="134.7" y="164.0" xml:space="preserve">f</text>
  <path class="fig-line" d="M158.0 160.0 L196.0 160.0" marker-end="url(#kinds-tip)"/>
  <text class="fig-text" x="214.7" y="151.0" xml:space="preserve">3</text>
  <text class="fig-note" x="244.0" y="151.0" xml:space="preserve">f<tspan dy="4">1</tspan></text>
  <text class="fig-text" x="211.4" y="177.0" xml:space="preserve">−1</text>
  <text class="fig-note" x="244.0" y="177.0" xml:space="preserve">f<tspan dy="4">2</tspan></text>
  <text class="fig-note" x="191.6" y="202.0" xml:space="preserve">a column</text>
</svg>
```

```html figure=build
<svg viewBox="0 0 300 246" role="img" aria-label="Step 1: the derivatives of f1 and f2 by x1 form the column 2 x1 + x2, 3. The derivatives by x2 form the column x1, −2 x2. Step 2: the two columns side by side form a 2 by 2 matrix, one row per output and one column per input.">
  <style>.build-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); }</style>
  <rect class="fig-box" x="66.0" y="48.0" width="72.0" height="32.0"/>
  <rect class="fig-box" x="66.0" y="80.0" width="72.0" height="32.0"/>
  <rect class="fig-box" x="66.0" y="170.0" width="72.0" height="32.0"/>
  <rect class="fig-box" x="66.0" y="202.0" width="72.0" height="32.0"/>
  <rect class="build-hot" x="172.0" y="48.0" width="46.0" height="32.0"/>
  <rect class="build-hot" x="172.0" y="80.0" width="46.0" height="32.0"/>
  <rect class="build-hot" x="138.0" y="170.0" width="46.0" height="32.0"/>
  <rect class="build-hot" x="138.0" y="202.0" width="46.0" height="32.0"/>
  <text class="fig-text" x="12.0" y="18.0" xml:space="preserve">1  one column per input</text>
  <text class="fig-note" x="42.8" y="68.0" xml:space="preserve">f<tspan dy="4">1</tspan></text>
  <text class="fig-note" x="42.8" y="100.0" xml:space="preserve">f<tspan dy="4">2</tspan></text>
  <text class="fig-text" x="75.6" y="68.0" xml:space="preserve">2x<tspan dy="4">1</tspan><tspan dy="-4"> + x</tspan><tspan dy="4">2</tspan></text>
  <text class="fig-text" x="98.7" y="100.0" xml:space="preserve">3</text>
  <text class="fig-text" x="188.4" y="68.0" xml:space="preserve">x<tspan dy="4">1</tspan></text>
  <text class="fig-text" x="181.8" y="100.0" xml:space="preserve">−2x<tspan dy="4">2</tspan></text>
  <text class="fig-note" x="85.5" y="40.0" xml:space="preserve">by x<tspan dy="4">1</tspan></text>
  <text class="fig-text" x="178.5" y="40.0" xml:space="preserve">by x<tspan dy="4">2</tspan></text>
  <text class="fig-text" x="12.0" y="140.0" xml:space="preserve">2  side by side</text>
  <text class="fig-note" x="42.8" y="190.0" xml:space="preserve">f<tspan dy="4">1</tspan></text>
  <text class="fig-note" x="42.8" y="222.0" xml:space="preserve">f<tspan dy="4">2</tspan></text>
  <text class="fig-text" x="75.6" y="190.0" xml:space="preserve">2x<tspan dy="4">1</tspan><tspan dy="-4"> + x</tspan><tspan dy="4">2</tspan></text>
  <text class="fig-text" x="98.7" y="222.0" xml:space="preserve">3</text>
  <text class="fig-text" x="154.4" y="190.0" xml:space="preserve">x<tspan dy="4">1</tspan></text>
  <text class="fig-text" x="147.8" y="222.0" xml:space="preserve">−2x<tspan dy="4">2</tspan></text>
  <text class="fig-note" x="95.4" y="162.0" xml:space="preserve">x<tspan dy="4">1</tspan></text>
  <text class="fig-text" x="154.4" y="162.0" xml:space="preserve">x<tspan dy="4">2</tspan></text>
  <text class="fig-text" x="200.0" y="206.0" xml:space="preserve">2 × 2</text>
</svg>
```

```html figure=jacobian
<svg viewBox="0 0 300 204" role="img" aria-label="The Jacobian as a grid with m rows, f1 to fm, and n columns, x1 to xn. The entry in row i and column j is the partial derivative of f i by x j. Row 2 is marked: it is the gradient of f2.">
  <style>.jacobian-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); } .jacobian-dots { fill: none; stroke: var(--muted); stroke-width: 2; stroke-linecap: round; } .jacobian-del { fill: none; stroke: var(--fg); stroke-width: 1; stroke-linecap: round; }</style>
  <rect class="fig-box" x="26.0" y="52.0" width="58.0" height="32.0"/>
  <rect class="fig-box" x="84.0" y="52.0" width="58.0" height="32.0"/>
  <rect class="fig-box" x="142.0" y="52.0" width="32.0" height="32.0"/>
  <rect class="fig-box" x="174.0" y="52.0" width="58.0" height="32.0"/>
  <rect class="fig-box" x="26.0" y="116.0" width="58.0" height="24.0"/>
  <rect class="fig-box" x="84.0" y="116.0" width="58.0" height="24.0"/>
  <rect class="fig-box" x="142.0" y="116.0" width="32.0" height="24.0"/>
  <rect class="fig-box" x="174.0" y="116.0" width="58.0" height="24.0"/>
  <rect class="fig-box" x="26.0" y="140.0" width="58.0" height="32.0"/>
  <rect class="fig-box" x="84.0" y="140.0" width="58.0" height="32.0"/>
  <rect class="fig-box" x="142.0" y="140.0" width="32.0" height="32.0"/>
  <rect class="fig-box" x="174.0" y="140.0" width="58.0" height="32.0"/>
  <rect class="jacobian-hot" x="26.0" y="84.0" width="58.0" height="32.0"/>
  <rect class="jacobian-hot" x="84.0" y="84.0" width="58.0" height="32.0"/>
  <rect class="jacobian-hot" x="142.0" y="84.0" width="32.0" height="32.0"/>
  <rect class="jacobian-hot" x="174.0" y="84.0" width="58.0" height="32.0"/>
  <text class="fig-text" x="31.9" y="72.0" xml:space="preserve"> f<tspan dy="4">1</tspan><tspan dy="-4">/ x</tspan><tspan dy="4">1</tspan></text>
  <path class="jacobian-del" d="M33.3 65.0 C34.1 63.4 37.6 63.2 37.6 68.0 C37.6 70.6 36.5 72.0 35.0 72.0 C33.6 72.0 32.9 71.0 32.9 69.8 C32.9 68.2 34.0 67.1 35.3 67.1 C36.5 67.1 37.4 68.0 37.5 69.0 M59.7 65.0 C60.5 63.4 64.0 63.2 64.0 68.0 C64.0 70.6 62.9 72.0 61.4 72.0 C60.0 72.0 59.3 71.0 59.3 69.8 C59.3 68.2 60.4 67.1 61.7 67.1 C62.9 67.1 63.8 68.0 63.9 69.0"/>
  <text class="fig-text" x="89.9" y="72.0" xml:space="preserve"> f<tspan dy="4">1</tspan><tspan dy="-4">/ x</tspan><tspan dy="4">2</tspan></text>
  <path class="jacobian-del" d="M91.3 65.0 C92.1 63.4 95.6 63.2 95.6 68.0 C95.6 70.6 94.5 72.0 93.0 72.0 C91.6 72.0 90.9 71.0 90.9 69.8 C90.9 68.2 92.0 67.1 93.3 67.1 C94.5 67.1 95.4 68.0 95.5 69.0 M117.7 65.0 C118.5 63.4 122.0 63.2 122.0 68.0 C122.0 70.6 120.9 72.0 119.4 72.0 C118.0 72.0 117.3 71.0 117.3 69.8 C117.3 68.2 118.4 67.1 119.7 67.1 C120.9 67.1 121.8 68.0 121.9 69.0"/>
  <path class="jacobian-dots" d="M153.0 68.0 h0.01 M158.0 68.0 h0.01 M163.0 68.0 h0.01"/>
  <text class="fig-text" x="179.9" y="72.0" xml:space="preserve"> f<tspan dy="4">1</tspan><tspan dy="-4">/ x</tspan><tspan dy="4">n</tspan></text>
  <path class="jacobian-del" d="M181.3 65.0 C182.1 63.4 185.6 63.2 185.6 68.0 C185.6 70.6 184.5 72.0 183.0 72.0 C181.6 72.0 180.9 71.0 180.9 69.8 C180.9 68.2 182.0 67.1 183.3 67.1 C184.5 67.1 185.4 68.0 185.5 69.0 M207.7 65.0 C208.5 63.4 212.0 63.2 212.0 68.0 C212.0 70.6 210.9 72.0 209.4 72.0 C208.0 72.0 207.3 71.0 207.3 69.8 C207.3 68.2 208.4 67.1 209.7 67.1 C210.9 67.1 211.8 68.0 211.9 69.0"/>
  <text class="fig-text" x="31.9" y="104.0" xml:space="preserve"> f<tspan dy="4">2</tspan><tspan dy="-4">/ x</tspan><tspan dy="4">1</tspan></text>
  <path class="jacobian-del" d="M33.3 97.0 C34.1 95.4 37.6 95.2 37.6 100.0 C37.6 102.6 36.5 104.0 35.0 104.0 C33.6 104.0 32.9 103.0 32.9 101.8 C32.9 100.2 34.0 99.1 35.3 99.1 C36.5 99.1 37.4 100.0 37.5 101.0 M59.7 97.0 C60.5 95.4 64.0 95.2 64.0 100.0 C64.0 102.6 62.9 104.0 61.4 104.0 C60.0 104.0 59.3 103.0 59.3 101.8 C59.3 100.2 60.4 99.1 61.7 99.1 C62.9 99.1 63.8 100.0 63.9 101.0"/>
  <text class="fig-text" x="89.9" y="104.0" xml:space="preserve"> f<tspan dy="4">2</tspan><tspan dy="-4">/ x</tspan><tspan dy="4">2</tspan></text>
  <path class="jacobian-del" d="M91.3 97.0 C92.1 95.4 95.6 95.2 95.6 100.0 C95.6 102.6 94.5 104.0 93.0 104.0 C91.6 104.0 90.9 103.0 90.9 101.8 C90.9 100.2 92.0 99.1 93.3 99.1 C94.5 99.1 95.4 100.0 95.5 101.0 M117.7 97.0 C118.5 95.4 122.0 95.2 122.0 100.0 C122.0 102.6 120.9 104.0 119.4 104.0 C118.0 104.0 117.3 103.0 117.3 101.8 C117.3 100.2 118.4 99.1 119.7 99.1 C120.9 99.1 121.8 100.0 121.9 101.0"/>
  <path class="jacobian-dots" d="M153.0 100.0 h0.01 M158.0 100.0 h0.01 M163.0 100.0 h0.01"/>
  <text class="fig-text" x="179.9" y="104.0" xml:space="preserve"> f<tspan dy="4">2</tspan><tspan dy="-4">/ x</tspan><tspan dy="4">n</tspan></text>
  <path class="jacobian-del" d="M181.3 97.0 C182.1 95.4 185.6 95.2 185.6 100.0 C185.6 102.6 184.5 104.0 183.0 104.0 C181.6 104.0 180.9 103.0 180.9 101.8 C180.9 100.2 182.0 99.1 183.3 99.1 C184.5 99.1 185.4 100.0 185.5 101.0 M207.7 97.0 C208.5 95.4 212.0 95.2 212.0 100.0 C212.0 102.6 210.9 104.0 209.4 104.0 C208.0 104.0 207.3 103.0 207.3 101.8 C207.3 100.2 208.4 99.1 209.7 99.1 C210.9 99.1 211.8 100.0 211.9 101.0"/>
  <path class="jacobian-dots" d="M55.0 123.0 h0.01 M55.0 128.0 h0.01 M55.0 133.0 h0.01"/>
  <path class="jacobian-dots" d="M113.0 123.0 h0.01 M113.0 128.0 h0.01 M113.0 133.0 h0.01"/>
  <path class="jacobian-dots" d="M203.0 123.0 h0.01 M203.0 128.0 h0.01 M203.0 133.0 h0.01"/>
  <text class="fig-text" x="31.9" y="160.0" xml:space="preserve"> f<tspan dy="4">m</tspan><tspan dy="-4">/ x</tspan><tspan dy="4">1</tspan></text>
  <path class="jacobian-del" d="M33.3 153.0 C34.1 151.4 37.6 151.2 37.6 156.0 C37.6 158.6 36.5 160.0 35.0 160.0 C33.6 160.0 32.9 159.0 32.9 157.8 C32.9 156.2 34.0 155.1 35.3 155.1 C36.5 155.1 37.4 156.0 37.5 157.0 M59.7 153.0 C60.5 151.4 64.0 151.2 64.0 156.0 C64.0 158.6 62.9 160.0 61.4 160.0 C60.0 160.0 59.3 159.0 59.3 157.8 C59.3 156.2 60.4 155.1 61.7 155.1 C62.9 155.1 63.8 156.0 63.9 157.0"/>
  <text class="fig-text" x="89.9" y="160.0" xml:space="preserve"> f<tspan dy="4">m</tspan><tspan dy="-4">/ x</tspan><tspan dy="4">2</tspan></text>
  <path class="jacobian-del" d="M91.3 153.0 C92.1 151.4 95.6 151.2 95.6 156.0 C95.6 158.6 94.5 160.0 93.0 160.0 C91.6 160.0 90.9 159.0 90.9 157.8 C90.9 156.2 92.0 155.1 93.3 155.1 C94.5 155.1 95.4 156.0 95.5 157.0 M117.7 153.0 C118.5 151.4 122.0 151.2 122.0 156.0 C122.0 158.6 120.9 160.0 119.4 160.0 C118.0 160.0 117.3 159.0 117.3 157.8 C117.3 156.2 118.4 155.1 119.7 155.1 C120.9 155.1 121.8 156.0 121.9 157.0"/>
  <path class="jacobian-dots" d="M153.0 156.0 h0.01 M158.0 156.0 h0.01 M163.0 156.0 h0.01"/>
  <text class="fig-text" x="179.9" y="160.0" xml:space="preserve"> f<tspan dy="4">m</tspan><tspan dy="-4">/ x</tspan><tspan dy="4">n</tspan></text>
  <path class="jacobian-del" d="M181.3 153.0 C182.1 151.4 185.6 151.2 185.6 156.0 C185.6 158.6 184.5 160.0 183.0 160.0 C181.6 160.0 180.9 159.0 180.9 157.8 C180.9 156.2 182.0 155.1 183.3 155.1 C184.5 155.1 185.4 156.0 185.5 157.0 M207.7 153.0 C208.5 151.4 212.0 151.2 212.0 156.0 C212.0 158.6 210.9 160.0 209.4 160.0 C208.0 160.0 207.3 159.0 207.3 157.8 C207.3 156.2 208.4 155.1 209.7 155.1 C210.9 155.1 211.8 156.0 211.9 157.0"/>
  <text class="fig-note" x="6.8" y="72.0" xml:space="preserve">f<tspan dy="4">1</tspan></text>
  <text class="fig-text" x="6.8" y="104.0" xml:space="preserve">f<tspan dy="4">2</tspan></text>
  <text class="fig-note" x="6.8" y="160.0" xml:space="preserve">f<tspan dy="4">m</tspan></text>
  <text class="fig-note" x="48.4" y="44.0" xml:space="preserve">x<tspan dy="4">1</tspan></text>
  <text class="fig-note" x="106.4" y="44.0" xml:space="preserve">x<tspan dy="4">2</tspan></text>
  <text class="fig-note" x="196.4" y="44.0" xml:space="preserve">x<tspan dy="4">n</tspan></text>
  <text class="fig-note" x="49.8" y="18.0" xml:space="preserve">n columns, one per input</text>
  <text class="fig-note" x="56.4" y="192.0" xml:space="preserve">m rows, one per output</text>
  <text class="fig-text" x="239.0" y="104.0" xml:space="preserve">gradient</text>
</svg>
```

```html figure=fill
<svg viewBox="0 0 300 234" role="img" aria-label="f1 = 1 x1 + 2 x2 + 0 x3 and f2 = 3 x1 − 1 x2 + 4 x3. The derivatives by x1, x2 and x3 are 1, 2, 0 for f1 and 3, −1, 4 for f2: the rows of A. The x2 column, 2 and −1, is marked.">
  <style>.fill-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); }</style>
  <rect class="fig-box" x="56.0" y="33.0" width="56.0" height="24.0"/>
  <rect class="fig-box" x="204.0" y="33.0" width="56.0" height="24.0"/>
  <rect class="fig-box" x="56.0" y="63.0" width="56.0" height="24.0"/>
  <rect class="fig-box" x="204.0" y="63.0" width="56.0" height="24.0"/>
  <rect class="fig-box" x="47.0" y="146.0" width="74.0" height="30.0"/>
  <rect class="fig-box" x="195.0" y="146.0" width="74.0" height="30.0"/>
  <rect class="fig-box" x="47.0" y="176.0" width="74.0" height="30.0"/>
  <rect class="fig-box" x="195.0" y="176.0" width="74.0" height="30.0"/>
  <rect class="fill-hot" x="130.0" y="33.0" width="56.0" height="24.0"/>
  <rect class="fill-hot" x="130.0" y="63.0" width="56.0" height="24.0"/>
  <rect class="fill-hot" x="121.0" y="146.0" width="74.0" height="30.0"/>
  <rect class="fill-hot" x="121.0" y="176.0" width="74.0" height="30.0"/>
  <text class="fig-text" x="12.0" y="18.0" xml:space="preserve">f = Ax, written out</text>
  <text class="fig-note" x="19.6" y="49.0" xml:space="preserve">f<tspan dy="4">1</tspan><tspan dy="-4"> =</tspan></text>
  <text class="fig-text" x="74.1" y="49.0" xml:space="preserve">1x<tspan dy="4">1</tspan></text>
  <text class="fig-text" x="148.1" y="49.0" xml:space="preserve">2x<tspan dy="4">2</tspan></text>
  <text class="fig-note" x="117.7" y="49.0" xml:space="preserve">+</text>
  <text class="fig-text" x="222.1" y="49.0" xml:space="preserve">0x<tspan dy="4">3</tspan></text>
  <text class="fig-note" x="191.7" y="49.0" xml:space="preserve">+</text>
  <text class="fig-note" x="19.6" y="79.0" xml:space="preserve">f<tspan dy="4">2</tspan><tspan dy="-4"> =</tspan></text>
  <text class="fig-text" x="74.1" y="79.0" xml:space="preserve">3x<tspan dy="4">1</tspan></text>
  <text class="fig-text" x="144.8" y="79.0" xml:space="preserve">−1x<tspan dy="4">2</tspan></text>
  <text class="fig-note" x="117.7" y="79.0" xml:space="preserve">+</text>
  <text class="fig-text" x="222.1" y="79.0" xml:space="preserve">4x<tspan dy="4">3</tspan></text>
  <text class="fig-note" x="191.7" y="79.0" xml:space="preserve">+</text>
  <text class="fig-text" x="12.0" y="118.0" xml:space="preserve">its six partial derivatives</text>
  <text class="fig-note" x="67.5" y="138.0" xml:space="preserve">by x<tspan dy="4">1</tspan></text>
  <text class="fig-text" x="141.5" y="138.0" xml:space="preserve">by x<tspan dy="4">2</tspan></text>
  <text class="fig-note" x="215.5" y="138.0" xml:space="preserve">by x<tspan dy="4">3</tspan></text>
  <text class="fig-note" x="24.8" y="165.0" xml:space="preserve">f<tspan dy="4">1</tspan></text>
  <text class="fig-text" x="80.7" y="165.0" xml:space="preserve">1</text>
  <text class="fig-text" x="154.7" y="165.0" xml:space="preserve">2</text>
  <text class="fig-text" x="228.7" y="165.0" xml:space="preserve">0</text>
  <text class="fig-note" x="24.8" y="195.0" xml:space="preserve">f<tspan dy="4">2</tspan></text>
  <text class="fig-text" x="80.7" y="195.0" xml:space="preserve">3</text>
  <text class="fig-text" x="151.4" y="195.0" xml:space="preserve">−1</text>
  <text class="fig-text" x="228.7" y="195.0" xml:space="preserve">4</text>
  <text class="fig-note" x="98.6" y="224.0" xml:space="preserve">the matrix A again</text>
</svg>
```

```html figure=proof
<svg viewBox="0 0 300 192" role="img" aria-label="Step 1: f i is the sum of A i1 x1 up to A in xn, with A ij xj among the terms. Step 2: differentiated by xj, every term gives 0 except A ij xj, which gives A ij. Step 3: the derivative of f i by xj is A ij.">
  <style>.proof-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); } .proof-dots { fill: none; stroke: var(--muted); stroke-width: 2; stroke-linecap: round; } .proof-del { fill: none; stroke: var(--fg); stroke-width: 1; stroke-linecap: round; }</style>
  <rect class="fig-box" x="14.0" y="34.0" width="60.0" height="28.0"/>
  <rect class="fig-box" x="222.0" y="34.0" width="64.0" height="28.0"/>
  <rect class="fig-box" x="14.0" y="100.0" width="60.0" height="28.0"/>
  <rect class="fig-box" x="222.0" y="100.0" width="64.0" height="28.0"/>
  <rect class="proof-hot" x="142.0" y="34.0" width="62.0" height="28.0"/>
  <rect class="proof-hot" x="142.0" y="100.0" width="62.0" height="28.0"/>
  <text class="fig-text" x="12.0" y="22.0" xml:space="preserve">1  f<tspan dy="4">i</tspan><tspan dy="-4">: row i of A times x</tspan></text>
  <text class="fig-text" x="27.5" y="52.0" xml:space="preserve">A<tspan dy="4">i1</tspan><tspan dy="-4">x</tspan><tspan dy="4">1</tspan></text>
  <path class="proof-dots" d="M103.0 48.0 h0.01 M108.0 48.0 h0.01 M113.0 48.0 h0.01"/>
  <text class="fig-text" x="156.5" y="52.0" xml:space="preserve">A<tspan dy="4">ij</tspan><tspan dy="-4">x</tspan><tspan dy="4">j</tspan></text>
  <text class="fig-text" x="237.5" y="52.0" xml:space="preserve">A<tspan dy="4">in</tspan><tspan dy="-4">x</tspan><tspan dy="4">n</tspan></text>
  <text class="fig-note" x="79.7" y="52.0" xml:space="preserve">+</text>
  <text class="fig-note" x="129.7" y="52.0" xml:space="preserve">+</text>
  <text class="fig-note" x="209.7" y="52.0" xml:space="preserve">+</text>
  <text class="fig-text" x="12.0" y="88.0" xml:space="preserve">2  differentiate by x<tspan dy="4">j</tspan></text>
  <text class="fig-text" x="40.7" y="118.0" xml:space="preserve">0</text>
  <path class="proof-dots" d="M103.0 114.0 h0.01 M108.0 114.0 h0.01 M113.0 114.0 h0.01"/>
  <text class="fig-text" x="163.1" y="118.0" xml:space="preserve">A<tspan dy="4">ij</tspan></text>
  <text class="fig-text" x="250.7" y="118.0" xml:space="preserve">0</text>
  <text class="fig-note" x="79.7" y="118.0" xml:space="preserve">+</text>
  <text class="fig-note" x="129.7" y="118.0" xml:space="preserve">+</text>
  <text class="fig-note" x="209.7" y="118.0" xml:space="preserve">+</text>
  <text class="fig-text" x="12.0" y="154.0" xml:space="preserve">3  add: only one term is left</text>
  <text class="fig-text" x="107.1" y="180.0" xml:space="preserve"> f<tspan dy="4">i</tspan><tspan dy="-4">/ x</tspan><tspan dy="4">j</tspan><tspan dy="-4"> = A</tspan><tspan dy="4">ij</tspan></text>
  <path class="proof-del" d="M108.5 173.0 C109.3 171.4 112.8 171.2 112.8 176.0 C112.8 178.6 111.7 180.0 110.2 180.0 C108.8 180.0 108.1 179.0 108.1 177.8 C108.1 176.2 109.2 175.1 110.5 175.1 C111.7 175.1 112.6 176.0 112.7 177.0 M134.9 173.0 C135.7 171.4 139.2 171.2 139.2 176.0 C139.2 178.6 138.1 180.0 136.6 180.0 C135.2 180.0 134.5 179.0 134.5 177.8 C134.5 176.2 135.6 175.1 136.9 175.1 C138.1 175.1 139.0 176.0 139.1 177.0"/>
</svg>
```
