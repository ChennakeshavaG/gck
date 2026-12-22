## Figures

```html figure=layer
<svg viewBox="0 0 300 190" role="img" aria-label="Three inputs x1, x2, x3, each joined to both Z1 and Z2. Then Z1 leads only to a1, and Z2 only to a2, through the sigmoid. Both a1 and a2 lead to the loss L.">
  <style>.layer-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); } .layer-sym { fill: none; stroke: var(--fg); stroke-width: 1; stroke-linecap: round; }</style>
  <defs><marker id="layer-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <rect class="fig-box" x="259.0" y="76.0" width="28.0" height="28.0"/>
  <circle class="fig-box" cx="34" cy="40" r="15"/>
  <text class="fig-text" x="27.4" y="44.0" xml:space="preserve">x<tspan dy="4">1</tspan></text>
  <circle class="fig-box" cx="34" cy="90" r="15"/>
  <text class="fig-text" x="27.4" y="94.0" xml:space="preserve">x<tspan dy="4">2</tspan></text>
  <circle class="fig-box" cx="34" cy="140" r="15"/>
  <text class="fig-text" x="27.4" y="144.0" xml:space="preserve">x<tspan dy="4">3</tspan></text>
  <path class="fig-line" d="M50.6 43.5 L122.4 58.3" marker-end="url(#layer-tip)"/>
  <path class="fig-line" d="M50.4 85.7 L122.6 66.6" marker-end="url(#layer-tip)"/>
  <path class="fig-line" d="M47.7 129.9 L125.5 72.7" marker-end="url(#layer-tip)"/>
  <path class="fig-line" d="M47.7 50.1 L125.5 107.3" marker-end="url(#layer-tip)"/>
  <path class="fig-line" d="M50.4 94.3 L122.6 113.4" marker-end="url(#layer-tip)"/>
  <path class="fig-line" d="M50.6 136.5 L122.4 121.7" marker-end="url(#layer-tip)"/>
  <circle class="fig-box" cx="140" cy="62" r="15"/>
  <text class="fig-text" x="133.4" y="66.0" xml:space="preserve">Z<tspan dy="4">1</tspan></text>
  <circle class="layer-hot" cx="214" cy="62" r="15"/>
  <text class="fig-text" x="207.4" y="66.0" xml:space="preserve">a<tspan dy="4">1</tspan></text>
  <path class="fig-line fig-focus" d="M157.0 62.0 L196.0 62.0" marker-end="url(#layer-tip)"/>
  <path class="fig-line" d="M229.3 69.4 L257.6 83.0" marker-end="url(#layer-tip)"/>
  <circle class="fig-box" cx="140" cy="118" r="15"/>
  <text class="fig-text" x="133.4" y="122.0" xml:space="preserve">Z<tspan dy="4">2</tspan></text>
  <circle class="layer-hot" cx="214" cy="118" r="15"/>
  <text class="fig-text" x="207.4" y="122.0" xml:space="preserve">a<tspan dy="4">2</tspan></text>
  <path class="fig-line fig-focus" d="M157.0 118.0 L196.0 118.0" marker-end="url(#layer-tip)"/>
  <path class="fig-line" d="M229.3 110.6 L257.6 97.0" marker-end="url(#layer-tip)"/>
  <text class="fig-text" x="269.7" y="94.0" xml:space="preserve">L</text>
  <text class="fig-note" x="17.5" y="178.0" xml:space="preserve">input</text>
  <text class="fig-text" x="107.0" y="178.0" xml:space="preserve">Z = Ax + b</text>
  <text class="fig-text" x="195.6" y="178.0" xml:space="preserve">a =  (Z)</text>
  <path class="layer-sym" d="M228.2 172.4 L225.2 172.4 C222.2 172.4 222.2 178.0 225.0 178.0 C227.8 178.0 227.6 173.4 225.4 172.4"/>
  <text class="fig-text" x="173.7" y="50.0" xml:space="preserve"> </text>
  <path class="layer-sym" d="M179.9 44.4 L176.9 44.4 C173.9 44.4 173.9 50.0 176.7 50.0 C179.5 50.0 179.3 45.4 177.1 44.4"/>
  <text class="fig-text" x="173.7" y="106.0" xml:space="preserve"> </text>
  <path class="layer-sym" d="M179.9 100.4 L176.9 100.4 C173.9 100.4 173.9 106.0 176.7 106.0 C179.5 106.0 179.3 101.4 177.1 100.4"/>
</svg>
```

```html figure=jacobian
<svg viewBox="0 0 300 162" role="img" aria-label="A 3 by 3 grid, rows a1, a2, a3 and columns Z1, Z2, Z3. The diagonal holds a1(1−a1), a2(1−a2), a3(1−a3). Every other entry is 0.">
  <style>.jacobian-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); }</style>
  <rect class="fig-box" x="122.0" y="44.0" width="78.0" height="36.0"/>
  <rect class="fig-box" x="200.0" y="44.0" width="78.0" height="36.0"/>
  <rect class="fig-box" x="44.0" y="80.0" width="78.0" height="36.0"/>
  <rect class="fig-box" x="200.0" y="80.0" width="78.0" height="36.0"/>
  <rect class="fig-box" x="44.0" y="116.0" width="78.0" height="36.0"/>
  <rect class="fig-box" x="122.0" y="116.0" width="78.0" height="36.0"/>
  <rect class="jacobian-hot" x="44.0" y="44.0" width="78.0" height="36.0"/>
  <rect class="jacobian-hot" x="122.0" y="80.0" width="78.0" height="36.0"/>
  <rect class="jacobian-hot" x="200.0" y="116.0" width="78.0" height="36.0"/>
  <text class="fig-note" x="78.5" y="14.0" xml:space="preserve">one column for each input</text>
  <text class="fig-text" x="76.4" y="34.0" xml:space="preserve">Z<tspan dy="4">1</tspan></text>
  <text class="fig-text" x="154.4" y="34.0" xml:space="preserve">Z<tspan dy="4">2</tspan></text>
  <text class="fig-text" x="232.4" y="34.0" xml:space="preserve">Z<tspan dy="4">3</tspan></text>
  <text class="fig-text" x="19.4" y="66.0" xml:space="preserve">a<tspan dy="4">1</tspan></text>
  <text class="fig-text" x="56.6" y="66.0" xml:space="preserve">a<tspan dy="4">1</tspan><tspan dy="-4">(1−a</tspan><tspan dy="4">1</tspan><tspan dy="-4">)</tspan></text>
  <text class="fig-note" x="157.7" y="66.0" xml:space="preserve">0</text>
  <text class="fig-note" x="235.7" y="66.0" xml:space="preserve">0</text>
  <text class="fig-text" x="19.4" y="102.0" xml:space="preserve">a<tspan dy="4">2</tspan></text>
  <text class="fig-note" x="79.7" y="102.0" xml:space="preserve">0</text>
  <text class="fig-text" x="134.6" y="102.0" xml:space="preserve">a<tspan dy="4">2</tspan><tspan dy="-4">(1−a</tspan><tspan dy="4">2</tspan><tspan dy="-4">)</tspan></text>
  <text class="fig-note" x="235.7" y="102.0" xml:space="preserve">0</text>
  <text class="fig-text" x="19.4" y="138.0" xml:space="preserve">a<tspan dy="4">3</tspan></text>
  <text class="fig-note" x="79.7" y="138.0" xml:space="preserve">0</text>
  <text class="fig-note" x="157.7" y="138.0" xml:space="preserve">0</text>
  <text class="fig-text" x="212.6" y="138.0" xml:space="preserve">a<tspan dy="4">3</tspan><tspan dy="-4">(1−a</tspan><tspan dy="4">3</tspan><tspan dy="-4">)</tspan></text>
</svg>
```

```html figure=back
<svg viewBox="0 0 300 248" role="img" aria-label="Panel 1: x goes through A and b to Z, through the sigmoid to a, and on to L. Panel 2, right to left: L gives δ(a); times the slope gives δ(Z), marked; times A transposed gives the slope by x. From δ(Z) down: with x transposed, the gradient by A; unchanged, the gradient by b.">
  <style>.back-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); } .back-sym { fill: none; stroke: var(--fg); stroke-width: 1; stroke-linecap: round; }</style>
  <defs><marker id="back-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <rect class="fig-box" x="14.0" y="28.0" width="44.0" height="30.0"/>
  <rect class="fig-box" x="106.0" y="28.0" width="44.0" height="30.0"/>
  <rect class="fig-box" x="192.0" y="28.0" width="44.0" height="30.0"/>
  <rect class="fig-box" x="260.0" y="28.0" width="28.0" height="30.0"/>
  <rect class="fig-box" x="14.0" y="102.0" width="44.0" height="46.0"/>
  <rect class="fig-box" x="192.0" y="102.0" width="44.0" height="46.0"/>
  <rect class="fig-box" x="260.0" y="110.0" width="28.0" height="30.0"/>
  <rect class="fig-box" x="70.0" y="192.0" width="44.0" height="46.0"/>
  <rect class="fig-box" x="142.0" y="192.0" width="44.0" height="46.0"/>
  <rect class="back-hot" x="106.0" y="102.0" width="44.0" height="46.0"/>
  <text class="fig-text" x="12.0" y="16.0" xml:space="preserve">1  forward: the values</text>
  <text class="fig-text" x="32.7" y="47.0" xml:space="preserve">x</text>
  <text class="fig-text" x="124.7" y="47.0" xml:space="preserve">Z</text>
  <text class="fig-text" x="210.7" y="47.0" xml:space="preserve">a</text>
  <text class="fig-text" x="270.7" y="47.0" xml:space="preserve">L</text>
  <path class="fig-line" d="M61.0 43.0 L103.0 43.0" marker-end="url(#back-tip)"/>
  <path class="fig-line" d="M153.0 43.0 L189.0 43.0" marker-end="url(#back-tip)"/>
  <path class="fig-line" d="M239.0 43.0 L257.0 43.0" marker-end="url(#back-tip)"/>
  <text class="fig-note" x="68.8" y="36.0" xml:space="preserve">A, b</text>
  <text class="fig-text" x="167.7" y="36.0" xml:space="preserve"> </text>
  <path class="back-sym" d="M173.9 30.4 L170.9 30.4 C167.9 30.4 167.9 36.0 170.7 36.0 C173.5 36.0 173.3 31.4 171.1 30.4"/>
  <text class="fig-text" x="12.0" y="88.0" xml:space="preserve">2  backward: the slopes of L</text>
  <text class="fig-text" x="29.4" y="119.0" xml:space="preserve"> L</text>
  <path class="back-sym" d="M30.8 112.0 C31.6 110.4 35.1 110.2 35.1 115.0 C35.1 117.6 34.0 119.0 32.5 119.0 C31.1 119.0 30.4 118.0 30.4 116.8 C30.4 115.2 31.5 114.1 32.8 114.1 C34.0 114.1 34.9 115.0 35.0 116.0"/>
  <path class="fig-line" d="M21.0 126.0 L51.0 126.0"/>
  <text class="fig-text" x="29.4" y="140.0" xml:space="preserve"> x</text>
  <path class="back-sym" d="M30.8 133.0 C31.6 131.4 35.1 131.2 35.1 136.0 C35.1 138.6 34.0 140.0 32.5 140.0 C31.1 140.0 30.4 139.0 30.4 137.8 C30.4 136.2 31.5 135.1 32.8 135.1 C34.0 135.1 34.9 136.0 35.0 137.0"/>
  <text class="fig-text" x="114.8" y="130.0" xml:space="preserve"> <tspan dy="-4">(Z)</tspan></text>
  <path class="back-sym" d="M119.8 122.2 C118.4 121.0 116.5 121.4 116.7 122.8 C116.9 124.2 120.4 125.0 120.4 127.6 C120.4 129.2 119.4 130.0 118.1 130.0 C116.8 130.0 115.8 129.0 115.8 127.4 C115.8 125.8 117.0 124.8 118.4 125.0"/>
  <text class="fig-text" x="200.8" y="130.0" xml:space="preserve"> <tspan dy="-4">(a)</tspan></text>
  <path class="back-sym" d="M205.8 122.2 C204.4 121.0 202.5 121.4 202.7 122.8 C202.9 124.2 206.4 125.0 206.4 127.6 C206.4 129.2 205.4 130.0 204.1 130.0 C202.8 130.0 201.8 129.0 201.8 127.4 C201.8 125.8 203.0 124.8 204.4 125.0"/>
  <text class="fig-text" x="270.7" y="129.0" xml:space="preserve">L</text>
  <path class="fig-line" d="M257.0 125.0 L239.0 125.0" marker-end="url(#back-tip)"/>
  <path class="fig-line" d="M189.0 125.0 L153.0 125.0" marker-end="url(#back-tip)"/>
  <path class="fig-line" d="M103.0 125.0 L61.0 125.0" marker-end="url(#back-tip)"/>
  <text class="fig-text" x="75.4" y="118.0" xml:space="preserve">Aᵀ</text>
  <text class="fig-note" x="154.5" y="118.0" xml:space="preserve">slope</text>
  <text class="fig-text" x="85.4" y="209.0" xml:space="preserve"> L</text>
  <path class="back-sym" d="M86.8 202.0 C87.6 200.4 91.1 200.2 91.1 205.0 C91.1 207.6 90.0 209.0 88.5 209.0 C87.1 209.0 86.4 208.0 86.4 206.8 C86.4 205.2 87.5 204.1 88.8 204.1 C90.0 204.1 90.9 205.0 91.0 206.0"/>
  <path class="fig-line" d="M77.0 216.0 L107.0 216.0"/>
  <text class="fig-text" x="85.4" y="230.0" xml:space="preserve"> A</text>
  <path class="back-sym" d="M86.8 223.0 C87.6 221.4 91.1 221.2 91.1 226.0 C91.1 228.6 90.0 230.0 88.5 230.0 C87.1 230.0 86.4 229.0 86.4 227.8 C86.4 226.2 87.5 225.1 88.8 225.1 C90.0 225.1 90.9 226.0 91.0 227.0"/>
  <text class="fig-text" x="157.4" y="209.0" xml:space="preserve"> L</text>
  <path class="back-sym" d="M158.8 202.0 C159.6 200.4 163.1 200.2 163.1 205.0 C163.1 207.6 162.0 209.0 160.5 209.0 C159.1 209.0 158.4 208.0 158.4 206.8 C158.4 205.2 159.5 204.1 160.8 204.1 C162.0 204.1 162.9 205.0 163.0 206.0"/>
  <path class="fig-line" d="M149.0 216.0 L179.0 216.0"/>
  <text class="fig-text" x="157.4" y="230.0" xml:space="preserve"> b</text>
  <path class="back-sym" d="M158.8 223.0 C159.6 221.4 163.1 221.2 163.1 226.0 C163.1 228.6 162.0 230.0 160.5 230.0 C159.1 230.0 158.4 229.0 158.4 227.8 C158.4 226.2 159.5 225.1 160.8 225.1 C162.0 225.1 162.9 226.0 163.0 227.0"/>
  <path class="fig-line" d="M118.0 151.0 L100.0 189.0" marker-end="url(#back-tip)"/>
  <path class="fig-line" d="M138.0 151.0 L156.0 189.0" marker-end="url(#back-tip)"/>
  <text class="fig-text" x="85.4" y="174.0" xml:space="preserve">xᵀ</text>
  <text class="fig-note" x="162.8" y="174.0" xml:space="preserve">same</text>
</svg>
```

```html figure=shapes
<svg viewBox="0 0 300 248" role="img" aria-label="Two products drawn as grids for m = 2 and n = 3. A 2 × 1 column times a 1 × 3 row gives a 2 × 3 grid, the shape of A. A 3 × 2 grid times a 2 × 1 column gives a 3 × 1 column, the shape of x.">
  <style>.shapes-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); } .shapes-sym { fill: none; stroke: var(--fg); stroke-width: 1; stroke-linecap: round; }</style>
  <rect class="fig-box" x="51.0" y="50.0" width="18.0" height="18.0"/>
  <rect class="fig-box" x="51.0" y="68.0" width="18.0" height="18.0"/>
  <rect class="fig-box" x="123.0" y="59.0" width="18.0" height="18.0"/>
  <rect class="fig-box" x="141.0" y="59.0" width="18.0" height="18.0"/>
  <rect class="fig-box" x="159.0" y="59.0" width="18.0" height="18.0"/>
  <rect class="fig-box" x="42.0" y="168.0" width="18.0" height="18.0"/>
  <rect class="fig-box" x="60.0" y="168.0" width="18.0" height="18.0"/>
  <rect class="fig-box" x="42.0" y="186.0" width="18.0" height="18.0"/>
  <rect class="fig-box" x="60.0" y="186.0" width="18.0" height="18.0"/>
  <rect class="fig-box" x="42.0" y="204.0" width="18.0" height="18.0"/>
  <rect class="fig-box" x="60.0" y="204.0" width="18.0" height="18.0"/>
  <rect class="fig-box" x="141.0" y="177.0" width="18.0" height="18.0"/>
  <rect class="fig-box" x="141.0" y="195.0" width="18.0" height="18.0"/>
  <rect class="shapes-hot" x="218.0" y="50.0" width="18.0" height="18.0"/>
  <rect class="shapes-hot" x="236.0" y="50.0" width="18.0" height="18.0"/>
  <rect class="shapes-hot" x="254.0" y="50.0" width="18.0" height="18.0"/>
  <rect class="shapes-hot" x="218.0" y="68.0" width="18.0" height="18.0"/>
  <rect class="shapes-hot" x="236.0" y="68.0" width="18.0" height="18.0"/>
  <rect class="shapes-hot" x="254.0" y="68.0" width="18.0" height="18.0"/>
  <rect class="shapes-hot" x="236.0" y="168.0" width="18.0" height="18.0"/>
  <rect class="shapes-hot" x="236.0" y="186.0" width="18.0" height="18.0"/>
  <rect class="shapes-hot" x="236.0" y="204.0" width="18.0" height="18.0"/>
  <text class="fig-text" x="12.0" y="16.0" xml:space="preserve">1  gradient by A</text>
  <text class="fig-text" x="46.8" y="42.0" xml:space="preserve"> <tspan dy="-4">(Z)</tspan></text>
  <path class="shapes-sym" d="M51.8 34.2 C50.4 33.0 48.5 33.4 48.7 34.8 C48.9 36.2 52.4 37.0 52.4 39.6 C52.4 41.2 51.4 42.0 50.1 42.0 C48.8 42.0 47.8 41.0 47.8 39.4 C47.8 37.8 49.0 36.8 50.4 37.0"/>
  <text class="fig-note" x="50.1" y="102.0" xml:space="preserve">2×1</text>
  <text class="fig-text" x="143.4" y="51.0" xml:space="preserve">xᵀ</text>
  <text class="fig-note" x="140.1" y="102.0" xml:space="preserve">1×3</text>
  <text class="fig-text" x="228.5" y="42.0" xml:space="preserve"> L/ A</text>
  <path class="shapes-sym" d="M229.9 35.0 C230.7 33.4 234.2 33.2 234.2 38.0 C234.2 40.6 233.1 42.0 231.6 42.0 C230.2 42.0 229.5 41.0 229.5 39.8 C229.5 38.2 230.6 37.1 231.9 37.1 C233.1 37.1 234.0 38.0 234.1 39.0 M249.7 35.0 C250.5 33.4 254.0 33.2 254.0 38.0 C254.0 40.6 252.9 42.0 251.4 42.0 C250.0 42.0 249.3 41.0 249.3 39.8 C249.3 38.2 250.4 37.1 251.7 37.1 C252.9 37.1 253.8 38.0 253.9 39.0"/>
  <text class="fig-note" x="235.1" y="102.0" xml:space="preserve">2×3</text>
  <text class="fig-text" x="101.7" y="72.0" xml:space="preserve">×</text>
  <text class="fig-text" x="194.7" y="72.0" xml:space="preserve">=</text>
  <text class="fig-text" x="12.0" y="134.0" xml:space="preserve">2  gradient by x, a column</text>
  <text class="fig-text" x="53.4" y="160.0" xml:space="preserve">Aᵀ</text>
  <text class="fig-note" x="50.1" y="238.0" xml:space="preserve">3×2</text>
  <text class="fig-text" x="136.8" y="169.0" xml:space="preserve"> <tspan dy="-4">(Z)</tspan></text>
  <path class="shapes-sym" d="M141.8 161.2 C140.4 160.0 138.5 160.4 138.7 161.8 C138.9 163.2 142.4 164.0 142.4 166.6 C142.4 168.2 141.4 169.0 140.1 169.0 C138.8 169.0 137.8 168.0 137.8 166.4 C137.8 164.8 139.0 163.8 140.4 164.0"/>
  <text class="fig-note" x="140.1" y="238.0" xml:space="preserve">2×1</text>
  <text class="fig-text" x="228.5" y="160.0" xml:space="preserve"> L/ x</text>
  <path class="shapes-sym" d="M229.9 153.0 C230.7 151.4 234.2 151.2 234.2 156.0 C234.2 158.6 233.1 160.0 231.6 160.0 C230.2 160.0 229.5 159.0 229.5 157.8 C229.5 156.2 230.6 155.1 231.9 155.1 C233.1 155.1 234.0 156.0 234.1 157.0 M249.7 153.0 C250.5 151.4 254.0 151.2 254.0 156.0 C254.0 158.6 252.9 160.0 251.4 160.0 C250.0 160.0 249.3 159.0 249.3 157.8 C249.3 156.2 250.4 155.1 251.7 155.1 C252.9 155.1 253.8 156.0 253.9 157.0"/>
  <text class="fig-note" x="235.1" y="238.0" xml:space="preserve">3×1</text>
  <text class="fig-text" x="101.7" y="199.0" xml:space="preserve">×</text>
  <text class="fig-text" x="194.7" y="199.0" xml:space="preserve">=</text>
</svg>
```

```html figure=worked
<svg viewBox="0 0 300 410" role="img" aria-label="Forward: x = (1, 2, −1), Z = (0, 0), a = (0.5, 0.5), L = 0.5. Backward: δ(a) = (−1, 1), times 0.25 gives δ(Z) = (−0.25, 0.25), then the slope by x is (−0.25, 0.25, 0.25). Gradient by A: rows −0.25, −0.5, 0.25 and 0.25, 0.5, −0.25. Gradient by b: (−0.25, 0.25).">
  <style>.worked-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); } .worked-sym { fill: none; stroke: var(--fg); stroke-width: 1; stroke-linecap: round; }</style>
  <defs><marker id="worked-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <rect class="fig-box" x="12.0" y="43.0" width="46.0" height="26.0"/>
  <rect class="fig-box" x="12.0" y="69.0" width="46.0" height="26.0"/>
  <rect class="fig-box" x="12.0" y="95.0" width="46.0" height="26.0"/>
  <rect class="fig-box" x="88.0" y="56.0" width="46.0" height="26.0"/>
  <rect class="fig-box" x="88.0" y="82.0" width="46.0" height="26.0"/>
  <rect class="fig-box" x="164.0" y="56.0" width="46.0" height="26.0"/>
  <rect class="fig-box" x="164.0" y="82.0" width="46.0" height="26.0"/>
  <rect class="fig-box" x="242.0" y="69.0" width="46.0" height="26.0"/>
  <rect class="fig-box" x="12.0" y="177.0" width="46.0" height="26.0"/>
  <rect class="fig-box" x="12.0" y="203.0" width="46.0" height="26.0"/>
  <rect class="fig-box" x="12.0" y="229.0" width="46.0" height="26.0"/>
  <rect class="fig-box" x="164.0" y="190.0" width="46.0" height="26.0"/>
  <rect class="fig-box" x="164.0" y="216.0" width="46.0" height="26.0"/>
  <rect class="fig-box" x="242.0" y="203.0" width="46.0" height="26.0"/>
  <rect class="fig-box" x="239.0" y="330.0" width="46.0" height="26.0"/>
  <rect class="fig-box" x="239.0" y="356.0" width="46.0" height="26.0"/>
  <rect class="worked-hot" x="88.0" y="190.0" width="46.0" height="26.0"/>
  <rect class="worked-hot" x="88.0" y="216.0" width="46.0" height="26.0"/>
  <rect class="worked-hot" x="66.0" y="330.0" width="46.0" height="26.0"/>
  <rect class="worked-hot" x="112.0" y="330.0" width="46.0" height="26.0"/>
  <rect class="worked-hot" x="158.0" y="330.0" width="46.0" height="26.0"/>
  <rect class="worked-hot" x="66.0" y="356.0" width="46.0" height="26.0"/>
  <rect class="worked-hot" x="112.0" y="356.0" width="46.0" height="26.0"/>
  <rect class="worked-hot" x="158.0" y="356.0" width="46.0" height="26.0"/>
  <text class="fig-text" x="12.0" y="16.0" xml:space="preserve">1  forward: the values</text>
  <text class="fig-text" x="31.7" y="35.0" xml:space="preserve">x</text>
  <text class="fig-text" x="31.7" y="60.0" xml:space="preserve">1</text>
  <text class="fig-text" x="31.7" y="86.0" xml:space="preserve">2</text>
  <text class="fig-text" x="28.4" y="112.0" xml:space="preserve">−1</text>
  <text class="fig-text" x="107.7" y="48.0" xml:space="preserve">Z</text>
  <text class="fig-text" x="107.7" y="73.0" xml:space="preserve">0</text>
  <text class="fig-text" x="107.7" y="99.0" xml:space="preserve">0</text>
  <text class="fig-text" x="183.7" y="48.0" xml:space="preserve">a</text>
  <text class="fig-text" x="177.1" y="73.0" xml:space="preserve">0.5</text>
  <text class="fig-text" x="177.1" y="99.0" xml:space="preserve">0.5</text>
  <text class="fig-text" x="261.7" y="61.0" xml:space="preserve">L</text>
  <text class="fig-text" x="255.1" y="86.0" xml:space="preserve">0.5</text>
  <path class="fig-line" d="M61.0 82.0 L85.0 82.0" marker-end="url(#worked-tip)"/>
  <path class="fig-line" d="M137.0 82.0 L161.0 82.0" marker-end="url(#worked-tip)"/>
  <path class="fig-line" d="M213.0 82.0 L239.0 82.0" marker-end="url(#worked-tip)"/>
  <text class="fig-text" x="12.0" y="148.0" xml:space="preserve">2  backward: the slopes of L</text>
  <text class="fig-text" x="18.5" y="169.0" xml:space="preserve"> L/ x</text>
  <path class="worked-sym" d="M19.9 162.0 C20.7 160.4 24.2 160.2 24.2 165.0 C24.2 167.6 23.1 169.0 21.6 169.0 C20.2 169.0 19.5 168.0 19.5 166.8 C19.5 165.2 20.6 164.1 21.9 164.1 C23.1 164.1 24.0 165.0 24.1 166.0 M39.7 162.0 C40.5 160.4 44.0 160.2 44.0 165.0 C44.0 167.6 42.9 169.0 41.4 169.0 C40.0 169.0 39.3 168.0 39.3 166.8 C39.3 165.2 40.4 164.1 41.7 164.1 C42.9 164.1 43.8 165.0 43.9 166.0"/>
  <text class="fig-text" x="18.5" y="194.0" xml:space="preserve">−0.25</text>
  <text class="fig-text" x="21.8" y="220.0" xml:space="preserve">0.25</text>
  <text class="fig-text" x="21.8" y="246.0" xml:space="preserve">0.25</text>
  <text class="fig-text" x="97.8" y="182.0" xml:space="preserve"> <tspan dy="-4">(Z)</tspan></text>
  <path class="worked-sym" d="M102.8 174.2 C101.4 173.0 99.5 173.4 99.7 174.8 C99.9 176.2 103.4 177.0 103.4 179.6 C103.4 181.2 102.4 182.0 101.1 182.0 C99.8 182.0 98.8 181.0 98.8 179.4 C98.8 177.8 100.0 176.8 101.4 177.0"/>
  <text class="fig-text" x="94.5" y="207.0" xml:space="preserve">−0.25</text>
  <text class="fig-text" x="97.8" y="233.0" xml:space="preserve">0.25</text>
  <text class="fig-text" x="173.8" y="182.0" xml:space="preserve"> <tspan dy="-4">(a)</tspan></text>
  <path class="worked-sym" d="M178.8 174.2 C177.4 173.0 175.5 173.4 175.7 174.8 C175.9 176.2 179.4 177.0 179.4 179.6 C179.4 181.2 178.4 182.0 177.1 182.0 C175.8 182.0 174.8 181.0 174.8 179.4 C174.8 177.8 176.0 176.8 177.4 177.0"/>
  <text class="fig-text" x="180.4" y="207.0" xml:space="preserve">−1</text>
  <text class="fig-text" x="183.7" y="233.0" xml:space="preserve">1</text>
  <text class="fig-text" x="261.7" y="220.0" xml:space="preserve">L</text>
  <path class="fig-line" d="M85.0 216.0 L61.0 216.0" marker-end="url(#worked-tip)"/>
  <path class="fig-line" d="M161.0 216.0 L137.0 216.0" marker-end="url(#worked-tip)"/>
  <path class="fig-line" d="M239.0 216.0 L213.0 216.0" marker-end="url(#worked-tip)"/>
  <text class="fig-note" x="116.0" y="260.0" xml:space="preserve">×0.25 each</text>
  <text class="fig-text" x="12.0" y="286.0" xml:space="preserve">3  gradients by A and b</text>
  <text class="fig-note" x="78.9" y="306.0" xml:space="preserve">xᵀ across the top</text>
  <text class="fig-text" x="245.5" y="322.0" xml:space="preserve"> L/ b</text>
  <path class="worked-sym" d="M246.9 315.0 C247.7 313.4 251.2 313.2 251.2 318.0 C251.2 320.6 250.1 322.0 248.6 322.0 C247.2 322.0 246.5 321.0 246.5 319.8 C246.5 318.2 247.6 317.1 248.9 317.1 C250.1 317.1 251.0 318.0 251.1 319.0 M266.7 315.0 C267.5 313.4 271.0 313.2 271.0 318.0 C271.0 320.6 269.9 322.0 268.4 322.0 C267.0 322.0 266.3 321.0 266.3 319.8 C266.3 318.2 267.4 317.1 268.7 317.1 C269.9 317.1 270.8 318.0 270.9 319.0"/>
  <text class="fig-text" x="24.8" y="322.0" xml:space="preserve"> <tspan dy="-4">(Z)</tspan></text>
  <path class="worked-sym" d="M29.8 314.2 C28.4 313.0 26.5 313.4 26.7 314.8 C26.9 316.2 30.4 317.0 30.4 319.6 C30.4 321.2 29.4 322.0 28.1 322.0 C26.8 322.0 25.8 321.0 25.8 319.4 C25.8 317.8 27.0 316.8 28.4 317.0"/>
  <text class="fig-text" x="85.7" y="322.0" xml:space="preserve">1</text>
  <text class="fig-text" x="131.7" y="322.0" xml:space="preserve">2</text>
  <text class="fig-text" x="174.4" y="322.0" xml:space="preserve">−1</text>
  <text class="fig-text" x="25.0" y="347.0" xml:space="preserve">−0.25</text>
  <text class="fig-text" x="245.5" y="347.0" xml:space="preserve">−0.25</text>
  <text class="fig-text" x="72.5" y="347.0" xml:space="preserve">−0.25</text>
  <text class="fig-text" x="121.8" y="347.0" xml:space="preserve">−0.5</text>
  <text class="fig-text" x="167.8" y="347.0" xml:space="preserve">0.25</text>
  <text class="fig-text" x="31.6" y="373.0" xml:space="preserve">0.25</text>
  <text class="fig-text" x="248.8" y="373.0" xml:space="preserve">0.25</text>
  <text class="fig-text" x="75.8" y="373.0" xml:space="preserve">0.25</text>
  <text class="fig-text" x="125.1" y="373.0" xml:space="preserve">0.5</text>
  <text class="fig-text" x="164.5" y="373.0" xml:space="preserve">−0.25</text>
  <text class="fig-note" x="62.4" y="400.0" xml:space="preserve">each entry: side × top</text>
</svg>
```
