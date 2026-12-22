## Figures

```html figure=split
<svg viewBox="0 0 300 200" role="img" aria-label="Panel 1: the function written out, the square root of x² + e to the x², plus the cosine of the same x² + e to the x²; both copies are marked. Panel 2: x gives g, g gives the square root of g and cosine g, and these two are added to give f.">
  <style>.split-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); } .split-sym { fill: none; stroke: var(--fg); stroke-width: 1; stroke-linecap: round; }</style>
  <defs><marker id="split-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <rect class="fig-box" x="12.0" y="132.0" width="34.0" height="30.0"/>
  <rect class="fig-box" x="156.0" y="106.0" width="54.0" height="30.0"/>
  <rect class="fig-box" x="156.0" y="158.0" width="54.0" height="30.0"/>
  <rect class="fig-box" x="254.0" y="132.0" width="34.0" height="30.0"/>
  <rect class="split-hot" x="30.0" y="30.0" width="72.0" height="30.0"/>
  <rect class="split-hot" x="166.0" y="30.0" width="72.0" height="30.0"/>
  <rect class="split-hot" x="80.0" y="132.0" width="34.0" height="30.0"/>
  <text class="fig-text" x="12.0" y="18.0" xml:space="preserve">1  written out in full</text>
  <text class="fig-text" x="14.4" y="49.0" xml:space="preserve"> (</text>
  <path class="split-sym" d="M14.4 45.4 L15.8 44.6 L17.8 49.6 L20.4 39.6"/>
  <text class="fig-text" x="39.6" y="49.0" xml:space="preserve">x² + e<tspan dy="-4">x²</tspan></text>
  <text class="fig-text" x="106.7" y="49.0" xml:space="preserve">)</text>
  <text class="fig-text" x="121.7" y="49.0" xml:space="preserve">+</text>
  <text class="fig-text" x="135.8" y="49.0" xml:space="preserve">cos(</text>
  <text class="fig-text" x="175.6" y="49.0" xml:space="preserve">x² + e<tspan dy="-4">x²</tspan></text>
  <text class="fig-text" x="242.7" y="49.0" xml:space="preserve">)</text>
  <text class="fig-text" x="12.0" y="92.0" xml:space="preserve">2  the repeated part named g</text>
  <text class="fig-text" x="25.7" y="151.0" xml:space="preserve">x</text>
  <text class="fig-text" x="93.7" y="151.0" xml:space="preserve">g</text>
  <text class="fig-text" x="176.4" y="125.0" xml:space="preserve"> g</text>
  <path class="split-sym" d="M176.4 121.4 L177.8 120.6 L179.8 125.6 L182.4 115.6"/>
  <text class="fig-text" x="166.5" y="177.0" xml:space="preserve">cos g</text>
  <text class="fig-text" x="267.7" y="151.0" xml:space="preserve">f</text>
  <path class="fig-line" d="M50.0 147.0 L76.0 147.0" marker-end="url(#split-tip)"/>
  <path class="fig-line" d="M118.0 143.0 L152.0 124.0" marker-end="url(#split-tip)"/>
  <path class="fig-line" d="M118.0 151.0 L152.0 170.0" marker-end="url(#split-tip)"/>
  <path class="fig-line" d="M214.0 124.0 L250.0 143.0" marker-end="url(#split-tip)"/>
  <path class="fig-line" d="M214.0 170.0 L250.0 151.0" marker-end="url(#split-tip)"/>
  <text class="fig-note" x="12.0" y="184.0" xml:space="preserve">g = x² + e<tspan dy="-4">x²</tspan></text>
  <text class="fig-note" x="261.1" y="124.0" xml:space="preserve">add</text>
</svg>
```

```html figure=layers
<svg viewBox="0 0 300 186" role="img" aria-label="The input x feeds f1, then further layers, then f K−1, f K and the loss L. Below, θ0 enters f1, θ K−2 enters f K−1, θ K−1 enters f K, and the label y enters L. Values go forward, left to right; gradients go back, right to left.">
  <style>.layers-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); } .layers-sym { fill: none; stroke: var(--fg); stroke-width: 1; stroke-linecap: round; }</style>
  <defs><marker id="layers-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <rect class="fig-box" x="12.0" y="52.0" width="26.0" height="30.0"/>
  <rect class="fig-box" x="62.0" y="52.0" width="30.0" height="30.0"/>
  <rect class="fig-box" x="136.0" y="52.0" width="44.0" height="30.0"/>
  <rect class="fig-box" x="204.0" y="52.0" width="32.0" height="30.0"/>
  <rect class="fig-box" x="260.0" y="52.0" width="28.0" height="30.0"/>
  <rect class="fig-box" x="260.0" y="110.0" width="28.0" height="28.0"/>
  <rect class="layers-hot" x="58.0" y="110.0" width="38.0" height="28.0"/>
  <rect class="layers-hot" x="139.0" y="110.0" width="38.0" height="28.0"/>
  <rect class="layers-hot" x="201.0" y="110.0" width="38.0" height="28.0"/>
  <path class="fig-line" d="M12.0 30.0 L288.0 30.0" marker-end="url(#layers-tip)"/>
  <text class="fig-note" x="12.0" y="20.0" xml:space="preserve">values go forward</text>
  <text class="fig-text" x="21.7" y="71.0" xml:space="preserve">x</text>
  <text class="fig-text" x="70.4" y="71.0" xml:space="preserve">f<tspan dy="4">1</tspan></text>
  <text class="fig-text" x="144.8" y="71.0" xml:space="preserve">f<tspan dy="4">K−1</tspan></text>
  <text class="fig-text" x="213.4" y="71.0" xml:space="preserve">f<tspan dy="4">K</tspan></text>
  <text class="fig-text" x="270.7" y="71.0" xml:space="preserve">L</text>
  <path class="fig-line" d="M41.0 67.0 L59.0 67.0" marker-end="url(#layers-tip)"/>
  <path class="fig-line" d="M95.0 67.0 L107.0 67.0" marker-end="url(#layers-tip)"/>
  <text class="fig-text" x="110.7" y="71.0" xml:space="preserve">…</text>
  <path class="fig-line" d="M121.0 67.0 L133.0 67.0" marker-end="url(#layers-tip)"/>
  <path class="fig-line" d="M183.0 67.0 L201.0 67.0" marker-end="url(#layers-tip)"/>
  <path class="fig-line" d="M239.0 67.0 L257.0 67.0" marker-end="url(#layers-tip)"/>
  <text class="fig-text" x="70.4" y="128.0" xml:space="preserve"> <tspan dy="4">0</tspan></text>
  <path class="layers-sym" d="M71.4 124.0 C71.4 118.6 76.0 118.6 76.0 124.0 C76.0 129.4 71.4 129.4 71.4 124.0 M71.4 124.0 L76.0 124.0"/>
  <path class="fig-line" d="M77.0 107.0 L77.0 85.0" marker-end="url(#layers-tip)"/>
  <text class="fig-text" x="144.8" y="128.0" xml:space="preserve"> <tspan dy="4">K−2</tspan></text>
  <path class="layers-sym" d="M145.8 124.0 C145.8 118.6 150.4 118.6 150.4 124.0 C150.4 129.4 145.8 129.4 145.8 124.0 M145.8 124.0 L150.4 124.0"/>
  <path class="fig-line" d="M158.0 107.0 L158.0 85.0" marker-end="url(#layers-tip)"/>
  <text class="fig-text" x="206.8" y="128.0" xml:space="preserve"> <tspan dy="4">K−1</tspan></text>
  <path class="layers-sym" d="M207.8 124.0 C207.8 118.6 212.4 118.6 212.4 124.0 C212.4 129.4 207.8 129.4 207.8 124.0 M207.8 124.0 L212.4 124.0"/>
  <path class="fig-line" d="M220.0 107.0 L220.0 85.0" marker-end="url(#layers-tip)"/>
  <text class="fig-text" x="270.7" y="128.0" xml:space="preserve">y</text>
  <path class="fig-line" d="M274.0 107.0 L274.0 85.0" marker-end="url(#layers-tip)"/>
  <path class="fig-line" d="M288.0 158.0 L12.0 158.0" marker-end="url(#layers-tip)"/>
  <text class="fig-note" x="175.8" y="176.0" xml:space="preserve">gradients go back</text>
</svg>
```

```html figure=reuse
<svg viewBox="0 0 300 338" role="img" aria-label="Four rows of factors to be multiplied, for θ K−1, θ K−2, θ K−3 and θ K−4. They hold 2, 3, 4 and 5 factors. The marked factors at the start of each row, 0, 1, 2 and 3 of them, were already multiplied for the row above; the last two in rows 2 to 4 are new.">
  <style>.reuse-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); } .reuse-sym { fill: none; stroke: var(--fg); stroke-width: 1; stroke-linecap: round; }</style>
  <rect class="fig-box" x="12.0" y="30.0" width="48.0" height="46.0"/>
  <rect class="fig-box" x="66.0" y="30.0" width="48.0" height="46.0"/>
  <rect class="fig-box" x="66.0" y="114.0" width="48.0" height="46.0"/>
  <rect class="fig-box" x="120.0" y="114.0" width="48.0" height="46.0"/>
  <rect class="fig-box" x="120.0" y="198.0" width="48.0" height="46.0"/>
  <rect class="fig-box" x="174.0" y="198.0" width="48.0" height="46.0"/>
  <rect class="fig-box" x="174.0" y="282.0" width="48.0" height="46.0"/>
  <rect class="fig-box" x="228.0" y="282.0" width="48.0" height="46.0"/>
  <rect class="reuse-hot" x="12.0" y="114.0" width="48.0" height="46.0"/>
  <rect class="reuse-hot" x="12.0" y="198.0" width="48.0" height="46.0"/>
  <rect class="reuse-hot" x="66.0" y="198.0" width="48.0" height="46.0"/>
  <rect class="reuse-hot" x="12.0" y="282.0" width="48.0" height="46.0"/>
  <rect class="reuse-hot" x="66.0" y="282.0" width="48.0" height="46.0"/>
  <rect class="reuse-hot" x="120.0" y="282.0" width="48.0" height="46.0"/>
  <text class="fig-text" x="12.0" y="18.0" xml:space="preserve">1  for  <tspan dy="4">K−1</tspan></text>
  <path class="reuse-sym" d="M59.2 14.0 C59.2 8.6 63.8 8.6 63.8 14.0 C63.8 19.4 59.2 19.4 59.2 14.0 M59.2 14.0 L63.8 14.0"/>
  <text class="fig-note" x="182.4" y="18.0" xml:space="preserve">nothing to reuse</text>
  <text class="fig-text" x="29.4" y="46.0" xml:space="preserve"> L</text>
  <path class="reuse-sym" d="M30.8 39.0 C31.6 37.4 35.1 37.2 35.1 42.0 C35.1 44.6 34.0 46.0 32.5 46.0 C31.1 46.0 30.4 45.0 30.4 43.8 C30.4 42.2 31.5 41.1 32.8 41.1 C34.0 41.1 34.9 42.0 35.0 43.0"/>
  <path class="fig-line" d="M18.0 54.0 L54.0 54.0"/>
  <text class="fig-text" x="26.1" y="67.0" xml:space="preserve"> f<tspan dy="4">K</tspan></text>
  <path class="reuse-sym" d="M27.5 60.0 C28.3 58.4 31.8 58.2 31.8 63.0 C31.8 65.6 30.7 67.0 29.2 67.0 C27.8 67.0 27.1 66.0 27.1 64.8 C27.1 63.2 28.2 62.1 29.5 62.1 C30.7 62.1 31.6 63.0 31.7 64.0"/>
  <text class="fig-text" x="80.1" y="46.0" xml:space="preserve"> f<tspan dy="4">K</tspan></text>
  <path class="reuse-sym" d="M81.5 39.0 C82.3 37.4 85.8 37.2 85.8 42.0 C85.8 44.6 84.7 46.0 83.2 46.0 C81.8 46.0 81.1 45.0 81.1 43.8 C81.1 42.2 82.2 41.1 83.5 41.1 C84.7 41.1 85.6 42.0 85.7 43.0"/>
  <path class="fig-line" d="M72.0 54.0 L108.0 54.0"/>
  <text class="fig-text" x="73.5" y="67.0" xml:space="preserve">  <tspan dy="4">K−1</tspan></text>
  <path class="reuse-sym" d="M74.9 60.0 C75.7 58.4 79.2 58.2 79.2 63.0 C79.2 65.6 78.1 67.0 76.6 67.0 C75.2 67.0 74.5 66.0 74.5 64.8 C74.5 63.2 75.6 62.1 76.9 62.1 C78.1 62.1 79.0 63.0 79.1 64.0 M81.1 63.0 C81.1 57.6 85.7 57.6 85.7 63.0 C85.7 68.4 81.1 68.4 81.1 63.0 M81.1 63.0 L85.7 63.0"/>
  <text class="fig-text" x="12.0" y="102.0" xml:space="preserve">2  for  <tspan dy="4">K−2</tspan></text>
  <path class="reuse-sym" d="M59.2 98.0 C59.2 92.6 63.8 92.6 63.8 98.0 C63.8 103.4 59.2 103.4 59.2 98.0 M59.2 98.0 L63.8 98.0"/>
  <text class="fig-note" x="189.0" y="102.0" xml:space="preserve">1 reused, 2 new</text>
  <text class="fig-text" x="29.4" y="130.0" xml:space="preserve"> L</text>
  <path class="reuse-sym" d="M30.8 123.0 C31.6 121.4 35.1 121.2 35.1 126.0 C35.1 128.6 34.0 130.0 32.5 130.0 C31.1 130.0 30.4 129.0 30.4 127.8 C30.4 126.2 31.5 125.1 32.8 125.1 C34.0 125.1 34.9 126.0 35.0 127.0"/>
  <path class="fig-line" d="M18.0 138.0 L54.0 138.0"/>
  <text class="fig-text" x="26.1" y="151.0" xml:space="preserve"> f<tspan dy="4">K</tspan></text>
  <path class="reuse-sym" d="M27.5 144.0 C28.3 142.4 31.8 142.2 31.8 147.0 C31.8 149.6 30.7 151.0 29.2 151.0 C27.8 151.0 27.1 150.0 27.1 148.8 C27.1 147.2 28.2 146.1 29.5 146.1 C30.7 146.1 31.6 147.0 31.7 148.0"/>
  <text class="fig-text" x="80.1" y="130.0" xml:space="preserve"> f<tspan dy="4">K</tspan></text>
  <path class="reuse-sym" d="M81.5 123.0 C82.3 121.4 85.8 121.2 85.8 126.0 C85.8 128.6 84.7 130.0 83.2 130.0 C81.8 130.0 81.1 129.0 81.1 127.8 C81.1 126.2 82.2 125.1 83.5 125.1 C84.7 125.1 85.6 126.0 85.7 127.0"/>
  <path class="fig-line" d="M72.0 138.0 L108.0 138.0"/>
  <text class="fig-text" x="73.5" y="151.0" xml:space="preserve"> f<tspan dy="4">K−1</tspan></text>
  <path class="reuse-sym" d="M74.9 144.0 C75.7 142.4 79.2 142.2 79.2 147.0 C79.2 149.6 78.1 151.0 76.6 151.0 C75.2 151.0 74.5 150.0 74.5 148.8 C74.5 147.2 75.6 146.1 76.9 146.1 C78.1 146.1 79.0 147.0 79.1 148.0"/>
  <text class="fig-text" x="127.5" y="130.0" xml:space="preserve"> f<tspan dy="4">K−1</tspan></text>
  <path class="reuse-sym" d="M128.9 123.0 C129.7 121.4 133.2 121.2 133.2 126.0 C133.2 128.6 132.1 130.0 130.6 130.0 C129.2 130.0 128.5 129.0 128.5 127.8 C128.5 126.2 129.6 125.1 130.9 125.1 C132.1 125.1 133.0 126.0 133.1 127.0"/>
  <path class="fig-line" d="M126.0 138.0 L162.0 138.0"/>
  <text class="fig-text" x="127.5" y="151.0" xml:space="preserve">  <tspan dy="4">K−2</tspan></text>
  <path class="reuse-sym" d="M128.9 144.0 C129.7 142.4 133.2 142.2 133.2 147.0 C133.2 149.6 132.1 151.0 130.6 151.0 C129.2 151.0 128.5 150.0 128.5 148.8 C128.5 147.2 129.6 146.1 130.9 146.1 C132.1 146.1 133.0 147.0 133.1 148.0 M135.1 147.0 C135.1 141.6 139.7 141.6 139.7 147.0 C139.7 152.4 135.1 152.4 135.1 147.0 M135.1 147.0 L139.7 147.0"/>
  <text class="fig-text" x="12.0" y="186.0" xml:space="preserve">3  for  <tspan dy="4">K−3</tspan></text>
  <path class="reuse-sym" d="M59.2 182.0 C59.2 176.6 63.8 176.6 63.8 182.0 C63.8 187.4 59.2 187.4 59.2 182.0 M59.2 182.0 L63.8 182.0"/>
  <text class="fig-note" x="189.0" y="186.0" xml:space="preserve">2 reused, 2 new</text>
  <text class="fig-text" x="29.4" y="214.0" xml:space="preserve"> L</text>
  <path class="reuse-sym" d="M30.8 207.0 C31.6 205.4 35.1 205.2 35.1 210.0 C35.1 212.6 34.0 214.0 32.5 214.0 C31.1 214.0 30.4 213.0 30.4 211.8 C30.4 210.2 31.5 209.1 32.8 209.1 C34.0 209.1 34.9 210.0 35.0 211.0"/>
  <path class="fig-line" d="M18.0 222.0 L54.0 222.0"/>
  <text class="fig-text" x="26.1" y="235.0" xml:space="preserve"> f<tspan dy="4">K</tspan></text>
  <path class="reuse-sym" d="M27.5 228.0 C28.3 226.4 31.8 226.2 31.8 231.0 C31.8 233.6 30.7 235.0 29.2 235.0 C27.8 235.0 27.1 234.0 27.1 232.8 C27.1 231.2 28.2 230.1 29.5 230.1 C30.7 230.1 31.6 231.0 31.7 232.0"/>
  <text class="fig-text" x="80.1" y="214.0" xml:space="preserve"> f<tspan dy="4">K</tspan></text>
  <path class="reuse-sym" d="M81.5 207.0 C82.3 205.4 85.8 205.2 85.8 210.0 C85.8 212.6 84.7 214.0 83.2 214.0 C81.8 214.0 81.1 213.0 81.1 211.8 C81.1 210.2 82.2 209.1 83.5 209.1 C84.7 209.1 85.6 210.0 85.7 211.0"/>
  <path class="fig-line" d="M72.0 222.0 L108.0 222.0"/>
  <text class="fig-text" x="73.5" y="235.0" xml:space="preserve"> f<tspan dy="4">K−1</tspan></text>
  <path class="reuse-sym" d="M74.9 228.0 C75.7 226.4 79.2 226.2 79.2 231.0 C79.2 233.6 78.1 235.0 76.6 235.0 C75.2 235.0 74.5 234.0 74.5 232.8 C74.5 231.2 75.6 230.1 76.9 230.1 C78.1 230.1 79.0 231.0 79.1 232.0"/>
  <text class="fig-text" x="127.5" y="214.0" xml:space="preserve"> f<tspan dy="4">K−1</tspan></text>
  <path class="reuse-sym" d="M128.9 207.0 C129.7 205.4 133.2 205.2 133.2 210.0 C133.2 212.6 132.1 214.0 130.6 214.0 C129.2 214.0 128.5 213.0 128.5 211.8 C128.5 210.2 129.6 209.1 130.9 209.1 C132.1 209.1 133.0 210.0 133.1 211.0"/>
  <path class="fig-line" d="M126.0 222.0 L162.0 222.0"/>
  <text class="fig-text" x="127.5" y="235.0" xml:space="preserve"> f<tspan dy="4">K−2</tspan></text>
  <path class="reuse-sym" d="M128.9 228.0 C129.7 226.4 133.2 226.2 133.2 231.0 C133.2 233.6 132.1 235.0 130.6 235.0 C129.2 235.0 128.5 234.0 128.5 232.8 C128.5 231.2 129.6 230.1 130.9 230.1 C132.1 230.1 133.0 231.0 133.1 232.0"/>
  <text class="fig-text" x="181.5" y="214.0" xml:space="preserve"> f<tspan dy="4">K−2</tspan></text>
  <path class="reuse-sym" d="M182.9 207.0 C183.7 205.4 187.2 205.2 187.2 210.0 C187.2 212.6 186.1 214.0 184.6 214.0 C183.2 214.0 182.5 213.0 182.5 211.8 C182.5 210.2 183.6 209.1 184.9 209.1 C186.1 209.1 187.0 210.0 187.1 211.0"/>
  <path class="fig-line" d="M180.0 222.0 L216.0 222.0"/>
  <text class="fig-text" x="181.5" y="235.0" xml:space="preserve">  <tspan dy="4">K−3</tspan></text>
  <path class="reuse-sym" d="M182.9 228.0 C183.7 226.4 187.2 226.2 187.2 231.0 C187.2 233.6 186.1 235.0 184.6 235.0 C183.2 235.0 182.5 234.0 182.5 232.8 C182.5 231.2 183.6 230.1 184.9 230.1 C186.1 230.1 187.0 231.0 187.1 232.0 M189.1 231.0 C189.1 225.6 193.7 225.6 193.7 231.0 C193.7 236.4 189.1 236.4 189.1 231.0 M189.1 231.0 L193.7 231.0"/>
  <text class="fig-text" x="12.0" y="270.0" xml:space="preserve">4  for  <tspan dy="4">K−4</tspan></text>
  <path class="reuse-sym" d="M59.2 266.0 C59.2 260.6 63.8 260.6 63.8 266.0 C63.8 271.4 59.2 271.4 59.2 266.0 M59.2 266.0 L63.8 266.0"/>
  <text class="fig-note" x="189.0" y="270.0" xml:space="preserve">3 reused, 2 new</text>
  <text class="fig-text" x="29.4" y="298.0" xml:space="preserve"> L</text>
  <path class="reuse-sym" d="M30.8 291.0 C31.6 289.4 35.1 289.2 35.1 294.0 C35.1 296.6 34.0 298.0 32.5 298.0 C31.1 298.0 30.4 297.0 30.4 295.8 C30.4 294.2 31.5 293.1 32.8 293.1 C34.0 293.1 34.9 294.0 35.0 295.0"/>
  <path class="fig-line" d="M18.0 306.0 L54.0 306.0"/>
  <text class="fig-text" x="26.1" y="319.0" xml:space="preserve"> f<tspan dy="4">K</tspan></text>
  <path class="reuse-sym" d="M27.5 312.0 C28.3 310.4 31.8 310.2 31.8 315.0 C31.8 317.6 30.7 319.0 29.2 319.0 C27.8 319.0 27.1 318.0 27.1 316.8 C27.1 315.2 28.2 314.1 29.5 314.1 C30.7 314.1 31.6 315.0 31.7 316.0"/>
  <text class="fig-text" x="80.1" y="298.0" xml:space="preserve"> f<tspan dy="4">K</tspan></text>
  <path class="reuse-sym" d="M81.5 291.0 C82.3 289.4 85.8 289.2 85.8 294.0 C85.8 296.6 84.7 298.0 83.2 298.0 C81.8 298.0 81.1 297.0 81.1 295.8 C81.1 294.2 82.2 293.1 83.5 293.1 C84.7 293.1 85.6 294.0 85.7 295.0"/>
  <path class="fig-line" d="M72.0 306.0 L108.0 306.0"/>
  <text class="fig-text" x="73.5" y="319.0" xml:space="preserve"> f<tspan dy="4">K−1</tspan></text>
  <path class="reuse-sym" d="M74.9 312.0 C75.7 310.4 79.2 310.2 79.2 315.0 C79.2 317.6 78.1 319.0 76.6 319.0 C75.2 319.0 74.5 318.0 74.5 316.8 C74.5 315.2 75.6 314.1 76.9 314.1 C78.1 314.1 79.0 315.0 79.1 316.0"/>
  <text class="fig-text" x="127.5" y="298.0" xml:space="preserve"> f<tspan dy="4">K−1</tspan></text>
  <path class="reuse-sym" d="M128.9 291.0 C129.7 289.4 133.2 289.2 133.2 294.0 C133.2 296.6 132.1 298.0 130.6 298.0 C129.2 298.0 128.5 297.0 128.5 295.8 C128.5 294.2 129.6 293.1 130.9 293.1 C132.1 293.1 133.0 294.0 133.1 295.0"/>
  <path class="fig-line" d="M126.0 306.0 L162.0 306.0"/>
  <text class="fig-text" x="127.5" y="319.0" xml:space="preserve"> f<tspan dy="4">K−2</tspan></text>
  <path class="reuse-sym" d="M128.9 312.0 C129.7 310.4 133.2 310.2 133.2 315.0 C133.2 317.6 132.1 319.0 130.6 319.0 C129.2 319.0 128.5 318.0 128.5 316.8 C128.5 315.2 129.6 314.1 130.9 314.1 C132.1 314.1 133.0 315.0 133.1 316.0"/>
  <text class="fig-text" x="181.5" y="298.0" xml:space="preserve"> f<tspan dy="4">K−2</tspan></text>
  <path class="reuse-sym" d="M182.9 291.0 C183.7 289.4 187.2 289.2 187.2 294.0 C187.2 296.6 186.1 298.0 184.6 298.0 C183.2 298.0 182.5 297.0 182.5 295.8 C182.5 294.2 183.6 293.1 184.9 293.1 C186.1 293.1 187.0 294.0 187.1 295.0"/>
  <path class="fig-line" d="M180.0 306.0 L216.0 306.0"/>
  <text class="fig-text" x="181.5" y="319.0" xml:space="preserve"> f<tspan dy="4">K−3</tspan></text>
  <path class="reuse-sym" d="M182.9 312.0 C183.7 310.4 187.2 310.2 187.2 315.0 C187.2 317.6 186.1 319.0 184.6 319.0 C183.2 319.0 182.5 318.0 182.5 316.8 C182.5 315.2 183.6 314.1 184.9 314.1 C186.1 314.1 187.0 315.0 187.1 316.0"/>
  <text class="fig-text" x="235.5" y="298.0" xml:space="preserve"> f<tspan dy="4">K−3</tspan></text>
  <path class="reuse-sym" d="M236.9 291.0 C237.7 289.4 241.2 289.2 241.2 294.0 C241.2 296.6 240.1 298.0 238.6 298.0 C237.2 298.0 236.5 297.0 236.5 295.8 C236.5 294.2 237.6 293.1 238.9 293.1 C240.1 293.1 241.0 294.0 241.1 295.0"/>
  <path class="fig-line" d="M234.0 306.0 L270.0 306.0"/>
  <text class="fig-text" x="235.5" y="319.0" xml:space="preserve">  <tspan dy="4">K−4</tspan></text>
  <path class="reuse-sym" d="M236.9 312.0 C237.7 310.4 241.2 310.2 241.2 315.0 C241.2 317.6 240.1 319.0 238.6 319.0 C237.2 319.0 236.5 318.0 236.5 316.8 C236.5 315.2 237.6 314.1 238.9 314.1 C240.1 314.1 241.0 315.0 241.1 316.0 M243.1 315.0 C243.1 309.6 247.7 309.6 247.7 315.0 C247.7 320.4 243.1 320.4 243.1 315.0 M243.1 315.0 L247.7 315.0"/>
</svg>
```

```html figure=numbers
<svg viewBox="0 0 300 300" role="img" aria-label="Forward: x = 2, f1 = 3, f2 = 2, f3 = 5, L = 1. Backward from L: the slope of L by f3 is 2, by f2 is 4, by f1 is 12, by x is 12, each found from the one to its right by multiplying by 2, 2, 3 and 1. The gradients by A are 24, 12, 4 for layers 1, 2, 3, and by b are 12, 4, 2.">
  <style>.numbers-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); }</style>
  <defs><marker id="numbers-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <rect class="fig-box" x="12.0" y="48.0" width="32.0" height="28.0"/>
  <rect class="fig-box" x="73.0" y="48.0" width="32.0" height="28.0"/>
  <rect class="fig-box" x="134.0" y="48.0" width="32.0" height="28.0"/>
  <rect class="fig-box" x="195.0" y="48.0" width="32.0" height="28.0"/>
  <rect class="fig-box" x="256.0" y="48.0" width="32.0" height="28.0"/>
  <rect class="fig-box" x="12.0" y="138.0" width="32.0" height="28.0"/>
  <rect class="fig-box" x="256.0" y="138.0" width="32.0" height="28.0"/>
  <rect class="fig-box" x="67.0" y="228.0" width="44.0" height="28.0"/>
  <rect class="fig-box" x="67.0" y="262.0" width="44.0" height="28.0"/>
  <rect class="fig-box" x="128.0" y="228.0" width="44.0" height="28.0"/>
  <rect class="fig-box" x="128.0" y="262.0" width="44.0" height="28.0"/>
  <rect class="fig-box" x="189.0" y="228.0" width="44.0" height="28.0"/>
  <rect class="fig-box" x="189.0" y="262.0" width="44.0" height="28.0"/>
  <rect class="numbers-hot" x="73.0" y="138.0" width="32.0" height="28.0"/>
  <rect class="numbers-hot" x="134.0" y="138.0" width="32.0" height="28.0"/>
  <rect class="numbers-hot" x="195.0" y="138.0" width="32.0" height="28.0"/>
  <text class="fig-text" x="12.0" y="18.0" xml:space="preserve">1  forward: the values</text>
  <text class="fig-note" x="24.7" y="40.0" xml:space="preserve">x</text>
  <text class="fig-text" x="24.7" y="66.0" xml:space="preserve">2</text>
  <text class="fig-note" x="82.4" y="40.0" xml:space="preserve">f<tspan dy="4">1</tspan></text>
  <text class="fig-text" x="85.7" y="66.0" xml:space="preserve">3</text>
  <text class="fig-note" x="143.4" y="40.0" xml:space="preserve">f<tspan dy="4">2</tspan></text>
  <text class="fig-text" x="146.7" y="66.0" xml:space="preserve">2</text>
  <text class="fig-note" x="204.4" y="40.0" xml:space="preserve">f<tspan dy="4">3</tspan></text>
  <text class="fig-text" x="207.7" y="66.0" xml:space="preserve">5</text>
  <text class="fig-note" x="268.7" y="40.0" xml:space="preserve">L</text>
  <text class="fig-text" x="268.7" y="66.0" xml:space="preserve">1</text>
  <path class="fig-line" d="M47.0 62.0 L70.0 62.0" marker-end="url(#numbers-tip)"/>
  <path class="fig-line" d="M108.0 62.0 L131.0 62.0" marker-end="url(#numbers-tip)"/>
  <path class="fig-line" d="M169.0 62.0 L192.0 62.0" marker-end="url(#numbers-tip)"/>
  <path class="fig-line" d="M230.0 62.0 L253.0 62.0" marker-end="url(#numbers-tip)"/>
  <text class="fig-text" x="12.0" y="108.0" xml:space="preserve">2  backward: the slope of L</text>
  <text class="fig-note" x="24.7" y="130.0" xml:space="preserve">x</text>
  <text class="fig-text" x="21.4" y="156.0" xml:space="preserve">12</text>
  <text class="fig-note" x="82.4" y="130.0" xml:space="preserve">f<tspan dy="4">1</tspan></text>
  <text class="fig-text" x="82.4" y="156.0" xml:space="preserve">12</text>
  <text class="fig-note" x="143.4" y="130.0" xml:space="preserve">f<tspan dy="4">2</tspan></text>
  <text class="fig-text" x="146.7" y="156.0" xml:space="preserve">4</text>
  <text class="fig-note" x="204.4" y="130.0" xml:space="preserve">f<tspan dy="4">3</tspan></text>
  <text class="fig-text" x="207.7" y="156.0" xml:space="preserve">2</text>
  <text class="fig-note" x="268.7" y="130.0" xml:space="preserve">L</text>
  <text class="fig-text" x="268.7" y="156.0" xml:space="preserve">1</text>
  <path class="fig-line" d="M70.0 152.0 L47.0 152.0" marker-end="url(#numbers-tip)"/>
  <text class="fig-text" x="51.9" y="144.0" xml:space="preserve">×1</text>
  <path class="fig-line" d="M131.0 152.0 L108.0 152.0" marker-end="url(#numbers-tip)"/>
  <text class="fig-text" x="112.9" y="144.0" xml:space="preserve">×3</text>
  <path class="fig-line" d="M192.0 152.0 L169.0 152.0" marker-end="url(#numbers-tip)"/>
  <text class="fig-text" x="173.9" y="144.0" xml:space="preserve">×2</text>
  <path class="fig-line" d="M253.0 152.0 L230.0 152.0" marker-end="url(#numbers-tip)"/>
  <text class="fig-text" x="234.9" y="144.0" xml:space="preserve">×2</text>
  <text class="fig-text" x="12.0" y="198.0" xml:space="preserve">3  the six gradients</text>
  <text class="fig-note" x="65.9" y="220.0" xml:space="preserve">layer 1</text>
  <text class="fig-text" x="82.4" y="246.0" xml:space="preserve">24</text>
  <text class="fig-text" x="82.4" y="280.0" xml:space="preserve">12</text>
  <text class="fig-note" x="126.9" y="220.0" xml:space="preserve">layer 2</text>
  <text class="fig-text" x="143.4" y="246.0" xml:space="preserve">12</text>
  <text class="fig-text" x="146.7" y="280.0" xml:space="preserve">4</text>
  <text class="fig-note" x="187.9" y="220.0" xml:space="preserve">layer 3</text>
  <text class="fig-text" x="207.7" y="246.0" xml:space="preserve">4</text>
  <text class="fig-text" x="207.7" y="280.0" xml:space="preserve">2</text>
  <text class="fig-note" x="12.0" y="246.0" xml:space="preserve">by A</text>
  <text class="fig-note" x="12.0" y="280.0" xml:space="preserve">by b</text>
</svg>
```
