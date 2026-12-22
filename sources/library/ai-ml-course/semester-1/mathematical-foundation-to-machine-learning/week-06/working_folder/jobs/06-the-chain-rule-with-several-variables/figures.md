## Figures

```html figure=strips
<svg viewBox="0 0 300 176" role="img" aria-label="A rectangle 3 wide and 2 high, area 6, grows by 1 in width and 0.5 in height. The new area is a side strip of 2, a top strip of 1.5 and a small corner of 0.5.">
  <style>.strips-one { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); } .strips-two { fill: var(--accent); fill-opacity: 0.12; stroke: var(--accent); } .strips-corner { fill: none; stroke: var(--muted); stroke-dasharray: 3 3; }</style>
  <rect class="fig-box" x="66.0" y="48.0" width="144.0" height="96.0"/>
  <rect class="strips-one" x="210.0" y="48.0" width="48.0" height="96.0"/>
  <rect class="strips-two" x="66.0" y="24.0" width="144.0" height="24.0"/>
  <rect class="strips-corner" x="210.0" y="24.0" width="48.0" height="24.0"/>
  <text class="fig-text" x="134.7" y="100.0" xml:space="preserve">6</text>
  <text class="fig-text" x="230.7" y="100.0" xml:space="preserve">2</text>
  <text class="fig-text" x="128.1" y="40.0" xml:space="preserve">1.5</text>
  <text class="fig-note" x="224.1" y="40.0" xml:space="preserve">0.5</text>
  <text class="fig-note" x="118.2" y="162.0" xml:space="preserve">x<tspan dy="4">1</tspan><tspan dy="-4"> = 3</tspan></text>
  <text class="fig-text" x="227.4" y="162.0" xml:space="preserve">+1</text>
  <text class="fig-note" x="18.4" y="100.0" xml:space="preserve">x<tspan dy="4">2</tspan><tspan dy="-4"> = 2</tspan></text>
  <text class="fig-text" x="31.6" y="40.0" xml:space="preserve">+0.5</text>
</svg>
```

```html figure=paths
<svg viewBox="0 0 300 240" role="img" aria-label="A diagram with f at the top, x1 and x2 in the middle and t at the bottom. The path through x1 carries the product of df by dx1 and dx1 by dt. The path through x2 carries the product of df by dx2 and dx2 by dt. The two products are added.">
  <style>.paths-one { fill: none; stroke: var(--accent); stroke-width: 2; } .paths-two { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; } .paths-del { fill: none; stroke: var(--fg); stroke-width: 1; stroke-linecap: round; }</style>
  <path class="paths-one" d="M142.0 37.0 L86.0 83.0"/>
  <path class="paths-one" d="M86.0 109.0 L142.0 155.0"/>
  <text class="fig-text" x="58.4" y="60.0" xml:space="preserve"> f/ x<tspan dy="4">1</tspan></text>
  <path class="paths-del" d="M59.8 53.0 C60.6 51.4 64.1 51.2 64.1 56.0 C64.1 58.6 63.0 60.0 61.5 60.0 C60.1 60.0 59.4 59.0 59.4 57.8 C59.4 56.2 60.5 55.1 61.8 55.1 C63.0 55.1 63.9 56.0 64.0 57.0 M79.6 53.0 C80.4 51.4 83.9 51.2 83.9 56.0 C83.9 58.6 82.8 60.0 81.3 60.0 C79.9 60.0 79.2 59.0 79.2 57.8 C79.2 56.2 80.3 55.1 81.6 55.1 C82.8 55.1 83.7 56.0 83.8 57.0"/>
  <text class="fig-text" x="58.4" y="140.0" xml:space="preserve">dx<tspan dy="4">1</tspan><tspan dy="-4">/dt</tspan></text>
  <path class="paths-two" d="M158.0 37.0 L214.0 83.0"/>
  <path class="paths-two" d="M214.0 109.0 L158.0 155.0"/>
  <text class="fig-text" x="202.0" y="60.0" xml:space="preserve"> f/ x<tspan dy="4">2</tspan></text>
  <path class="paths-del" d="M203.4 53.0 C204.2 51.4 207.7 51.2 207.7 56.0 C207.7 58.6 206.6 60.0 205.1 60.0 C203.7 60.0 203.0 59.0 203.0 57.8 C203.0 56.2 204.1 55.1 205.4 55.1 C206.6 55.1 207.5 56.0 207.6 57.0 M223.2 53.0 C224.0 51.4 227.5 51.2 227.5 56.0 C227.5 58.6 226.4 60.0 224.9 60.0 C223.5 60.0 222.8 59.0 222.8 57.8 C222.8 56.2 223.9 55.1 225.2 55.1 C226.4 55.1 227.3 56.0 227.4 57.0"/>
  <text class="fig-text" x="202.0" y="140.0" xml:space="preserve">dx<tspan dy="4">2</tspan><tspan dy="-4">/dt</tspan></text>
  <rect class="fig-box" x="133.0" y="11.0" width="34.0" height="26.0" rx="3"/>
  <text class="fig-text" x="146.7" y="28.0" xml:space="preserve">f</text>
  <rect class="fig-box" x="69.0" y="83.0" width="34.0" height="26.0" rx="3"/>
  <text class="fig-text" x="79.4" y="100.0" xml:space="preserve">x<tspan dy="4">1</tspan></text>
  <rect class="fig-box" x="197.0" y="83.0" width="34.0" height="26.0" rx="3"/>
  <text class="fig-text" x="207.4" y="100.0" xml:space="preserve">x<tspan dy="4">2</tspan></text>
  <rect class="fig-box" x="133.0" y="155.0" width="34.0" height="26.0" rx="3"/>
  <text class="fig-text" x="146.7" y="172.0" xml:space="preserve">t</text>
  <text class="fig-text" x="25.5" y="212.0" xml:space="preserve"> f/ x<tspan dy="4">1</tspan><tspan dy="-4"> · dx</tspan><tspan dy="4">1</tspan><tspan dy="-4">/dt</tspan></text>
  <path class="paths-del" d="M26.9 205.0 C27.7 203.4 31.2 203.2 31.2 208.0 C31.2 210.6 30.1 212.0 28.6 212.0 C27.2 212.0 26.5 211.0 26.5 209.8 C26.5 208.2 27.6 207.1 28.9 207.1 C30.1 207.1 31.0 208.0 31.1 209.0 M46.7 205.0 C47.5 203.4 51.0 203.2 51.0 208.0 C51.0 210.6 49.9 212.0 48.4 212.0 C47.0 212.0 46.3 211.0 46.3 209.8 C46.3 208.2 47.4 207.1 48.7 207.1 C49.9 207.1 50.8 208.0 50.9 209.0"/>
  <text class="fig-text" x="146.7" y="212.0" xml:space="preserve">+</text>
  <text class="fig-text" x="175.5" y="212.0" xml:space="preserve"> f/ x<tspan dy="4">2</tspan><tspan dy="-4"> · dx</tspan><tspan dy="4">2</tspan><tspan dy="-4">/dt</tspan></text>
  <path class="paths-del" d="M176.9 205.0 C177.7 203.4 181.2 203.2 181.2 208.0 C181.2 210.6 180.1 212.0 178.6 212.0 C177.2 212.0 176.5 211.0 176.5 209.8 C176.5 208.2 177.6 207.1 178.9 207.1 C180.1 207.1 181.0 208.0 181.1 209.0 M196.7 205.0 C197.5 203.4 201.0 203.2 201.0 208.0 C201.0 210.6 199.9 212.0 198.4 212.0 C197.0 212.0 196.3 211.0 196.3 209.8 C196.3 208.2 197.4 207.1 198.7 207.1 C199.9 207.1 200.8 208.0 200.9 209.0"/>
  <text class="fig-note" x="25.5" y="230.0" xml:space="preserve">path through x<tspan dy="4">1</tspan></text>
  <text class="fig-note" x="175.5" y="230.0" xml:space="preserve">path through x<tspan dy="4">2</tspan></text>
</svg>
```

```html figure=row
<svg viewBox="0 0 300 126" role="img" aria-label="A row of two entries, df by dx1 and df by dx2, shape 1 by 2, times a column of two entries, dx1 by dt and dx2 by dt, shape 2 by 1, gives one number, df by dt, shape 1 by 1.">
  <style>.row-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); } .row-del { fill: none; stroke: var(--fg); stroke-width: 1; stroke-linecap: round; }</style>
  <rect class="fig-box" x="12.0" y="46.0" width="54.0" height="32.0"/>
  <text class="fig-text" x="19.2" y="66.0" xml:space="preserve"> f/ x<tspan dy="4">1</tspan></text>
  <path class="row-del" d="M20.6 59.0 C21.4 57.4 24.9 57.2 24.9 62.0 C24.9 64.6 23.8 66.0 22.3 66.0 C20.9 66.0 20.2 65.0 20.2 63.8 C20.2 62.2 21.3 61.1 22.6 61.1 C23.8 61.1 24.7 62.0 24.8 63.0 M40.4 59.0 C41.2 57.4 44.7 57.2 44.7 62.0 C44.7 64.6 43.6 66.0 42.1 66.0 C40.7 66.0 40.0 65.0 40.0 63.8 C40.0 62.2 41.1 61.1 42.4 61.1 C43.6 61.1 44.5 62.0 44.6 63.0"/>
  <rect class="fig-box" x="66.0" y="46.0" width="54.0" height="32.0"/>
  <text class="fig-text" x="73.2" y="66.0" xml:space="preserve"> f/ x<tspan dy="4">2</tspan></text>
  <path class="row-del" d="M74.6 59.0 C75.4 57.4 78.9 57.2 78.9 62.0 C78.9 64.6 77.8 66.0 76.3 66.0 C74.9 66.0 74.2 65.0 74.2 63.8 C74.2 62.2 75.3 61.1 76.6 61.1 C77.8 61.1 78.7 62.0 78.8 63.0 M94.4 59.0 C95.2 57.4 98.7 57.2 98.7 62.0 C98.7 64.6 97.6 66.0 96.1 66.0 C94.7 66.0 94.0 65.0 94.0 63.8 C94.0 62.2 95.1 61.1 96.4 61.1 C97.6 61.1 98.5 62.0 98.6 63.0"/>
  <text class="fig-note" x="126.7" y="66.0" xml:space="preserve">×</text>
  <rect class="fig-box" x="140.0" y="30.0" width="56.0" height="32.0"/>
  <text class="fig-text" x="148.2" y="50.0" xml:space="preserve">dx<tspan dy="4">1</tspan><tspan dy="-4">/dt</tspan></text>
  <rect class="fig-box" x="140.0" y="62.0" width="56.0" height="32.0"/>
  <text class="fig-text" x="148.2" y="82.0" xml:space="preserve">dx<tspan dy="4">2</tspan><tspan dy="-4">/dt</tspan></text>
  <text class="fig-note" x="207.7" y="66.0" xml:space="preserve">=</text>
  <rect class="row-hot" x="226.0" y="46.0" width="56.0" height="32.0"/>
  <text class="fig-text" x="237.5" y="66.0" xml:space="preserve">df/dt</text>
  <text class="fig-note" x="39.6" y="18.0" xml:space="preserve">gradient</text>
  <text class="fig-note" x="151.5" y="18.0" xml:space="preserve">rates</text>
  <text class="fig-text" x="49.5" y="116.0" xml:space="preserve">1 × 2</text>
  <text class="fig-text" x="151.5" y="116.0" xml:space="preserve">2 × 1</text>
  <text class="fig-text" x="237.5" y="116.0" xml:space="preserve">1 × 1</text>
</svg>
```

```html figure=ends
<svg viewBox="0 0 300 204" role="img" aria-label="The path diagram drawn twice. Left: two paths from f to s, through x1 and through x2. Right: two paths from f to t, through x1 and through x2. Each lower step is a partial derivative, of x1 or x2, by s on the left and by t on the right.">
  <style>.ends-one { fill: none; stroke: var(--accent); stroke-width: 2; } .ends-two { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; } .ends-del { fill: none; stroke: var(--fg); stroke-width: 1; stroke-linecap: round; }</style>
  <path class="ends-one" d="M67.0 57.0 L45.0 99.0"/>
  <path class="ends-one" d="M45.0 125.0 L67.0 167.0"/>
  <text class="fig-text" x="6.4" y="78.0" xml:space="preserve"> f/ x<tspan dy="4">1</tspan></text>
  <path class="ends-del" d="M7.8 71.0 C8.6 69.4 12.1 69.2 12.1 74.0 C12.1 76.6 11.0 78.0 9.5 78.0 C8.1 78.0 7.4 77.0 7.4 75.8 C7.4 74.2 8.5 73.1 9.8 73.1 C11.0 73.1 11.9 74.0 12.0 75.0 M27.6 71.0 C28.4 69.4 31.9 69.2 31.9 74.0 C31.9 76.6 30.8 78.0 29.3 78.0 C27.9 78.0 27.2 77.0 27.2 75.8 C27.2 74.2 28.3 73.1 29.6 73.1 C30.8 73.1 31.7 74.0 31.8 75.0"/>
  <text class="fig-text" x="6.4" y="154.0" xml:space="preserve"> x<tspan dy="4">1</tspan><tspan dy="-4">/ s</tspan></text>
  <path class="ends-del" d="M7.8 147.0 C8.6 145.4 12.1 145.2 12.1 150.0 C12.1 152.6 11.0 154.0 9.5 154.0 C8.1 154.0 7.4 153.0 7.4 151.8 C7.4 150.2 8.5 149.1 9.8 149.1 C11.0 149.1 11.9 150.0 12.0 151.0 M34.2 147.0 C35.0 145.4 38.5 145.2 38.5 150.0 C38.5 152.6 37.4 154.0 35.9 154.0 C34.5 154.0 33.8 153.0 33.8 151.8 C33.8 150.2 34.9 149.1 36.2 149.1 C37.4 149.1 38.3 150.0 38.4 151.0"/>
  <path class="ends-two" d="M83.0 57.0 L105.0 99.0"/>
  <path class="ends-two" d="M105.0 125.0 L83.0 167.0"/>
  <text class="fig-text" x="104.0" y="78.0" xml:space="preserve"> f/ x<tspan dy="4">2</tspan></text>
  <path class="ends-del" d="M105.4 71.0 C106.2 69.4 109.7 69.2 109.7 74.0 C109.7 76.6 108.6 78.0 107.1 78.0 C105.7 78.0 105.0 77.0 105.0 75.8 C105.0 74.2 106.1 73.1 107.4 73.1 C108.6 73.1 109.5 74.0 109.6 75.0 M125.2 71.0 C126.0 69.4 129.5 69.2 129.5 74.0 C129.5 76.6 128.4 78.0 126.9 78.0 C125.5 78.0 124.8 77.0 124.8 75.8 C124.8 74.2 125.9 73.1 127.2 73.1 C128.4 73.1 129.3 74.0 129.4 75.0"/>
  <text class="fig-text" x="104.0" y="154.0" xml:space="preserve"> x<tspan dy="4">2</tspan><tspan dy="-4">/ s</tspan></text>
  <path class="ends-del" d="M105.4 147.0 C106.2 145.4 109.7 145.2 109.7 150.0 C109.7 152.6 108.6 154.0 107.1 154.0 C105.7 154.0 105.0 153.0 105.0 151.8 C105.0 150.2 106.1 149.1 107.4 149.1 C108.6 149.1 109.5 150.0 109.6 151.0 M131.8 147.0 C132.6 145.4 136.1 145.2 136.1 150.0 C136.1 152.6 135.0 154.0 133.5 154.0 C132.1 154.0 131.4 153.0 131.4 151.8 C131.4 150.2 132.5 149.1 133.8 149.1 C135.0 149.1 135.9 150.0 136.0 151.0"/>
  <rect class="fig-box" x="58.0" y="31.0" width="34.0" height="26.0" rx="3"/>
  <text class="fig-text" x="71.7" y="48.0" xml:space="preserve">f</text>
  <rect class="fig-box" x="28.0" y="99.0" width="34.0" height="26.0" rx="3"/>
  <text class="fig-text" x="38.4" y="116.0" xml:space="preserve">x<tspan dy="4">1</tspan></text>
  <rect class="fig-box" x="88.0" y="99.0" width="34.0" height="26.0" rx="3"/>
  <text class="fig-text" x="98.4" y="116.0" xml:space="preserve">x<tspan dy="4">2</tspan></text>
  <rect class="fig-box" x="58.0" y="167.0" width="34.0" height="26.0" rx="3"/>
  <text class="fig-text" x="71.7" y="184.0" xml:space="preserve">s</text>
  <text class="fig-note" x="35.4" y="18.0" xml:space="preserve">only s moves</text>
  <path class="ends-one" d="M217.0 57.0 L195.0 99.0"/>
  <path class="ends-one" d="M195.0 125.0 L217.0 167.0"/>
  <text class="fig-text" x="156.4" y="78.0" xml:space="preserve"> f/ x<tspan dy="4">1</tspan></text>
  <path class="ends-del" d="M157.8 71.0 C158.6 69.4 162.1 69.2 162.1 74.0 C162.1 76.6 161.0 78.0 159.5 78.0 C158.1 78.0 157.4 77.0 157.4 75.8 C157.4 74.2 158.5 73.1 159.8 73.1 C161.0 73.1 161.9 74.0 162.0 75.0 M177.6 71.0 C178.4 69.4 181.9 69.2 181.9 74.0 C181.9 76.6 180.8 78.0 179.3 78.0 C177.9 78.0 177.2 77.0 177.2 75.8 C177.2 74.2 178.3 73.1 179.6 73.1 C180.8 73.1 181.7 74.0 181.8 75.0"/>
  <text class="fig-text" x="156.4" y="154.0" xml:space="preserve"> x<tspan dy="4">1</tspan><tspan dy="-4">/ t</tspan></text>
  <path class="ends-del" d="M157.8 147.0 C158.6 145.4 162.1 145.2 162.1 150.0 C162.1 152.6 161.0 154.0 159.5 154.0 C158.1 154.0 157.4 153.0 157.4 151.8 C157.4 150.2 158.5 149.1 159.8 149.1 C161.0 149.1 161.9 150.0 162.0 151.0 M184.2 147.0 C185.0 145.4 188.5 145.2 188.5 150.0 C188.5 152.6 187.4 154.0 185.9 154.0 C184.5 154.0 183.8 153.0 183.8 151.8 C183.8 150.2 184.9 149.1 186.2 149.1 C187.4 149.1 188.3 150.0 188.4 151.0"/>
  <path class="ends-two" d="M233.0 57.0 L255.0 99.0"/>
  <path class="ends-two" d="M255.0 125.0 L233.0 167.0"/>
  <text class="fig-text" x="254.0" y="78.0" xml:space="preserve"> f/ x<tspan dy="4">2</tspan></text>
  <path class="ends-del" d="M255.4 71.0 C256.2 69.4 259.7 69.2 259.7 74.0 C259.7 76.6 258.6 78.0 257.1 78.0 C255.7 78.0 255.0 77.0 255.0 75.8 C255.0 74.2 256.1 73.1 257.4 73.1 C258.6 73.1 259.5 74.0 259.6 75.0 M275.2 71.0 C276.0 69.4 279.5 69.2 279.5 74.0 C279.5 76.6 278.4 78.0 276.9 78.0 C275.5 78.0 274.8 77.0 274.8 75.8 C274.8 74.2 275.9 73.1 277.2 73.1 C278.4 73.1 279.3 74.0 279.4 75.0"/>
  <text class="fig-text" x="254.0" y="154.0" xml:space="preserve"> x<tspan dy="4">2</tspan><tspan dy="-4">/ t</tspan></text>
  <path class="ends-del" d="M255.4 147.0 C256.2 145.4 259.7 145.2 259.7 150.0 C259.7 152.6 258.6 154.0 257.1 154.0 C255.7 154.0 255.0 153.0 255.0 151.8 C255.0 150.2 256.1 149.1 257.4 149.1 C258.6 149.1 259.5 150.0 259.6 151.0 M281.8 147.0 C282.6 145.4 286.1 145.2 286.1 150.0 C286.1 152.6 285.0 154.0 283.5 154.0 C282.1 154.0 281.4 153.0 281.4 151.8 C281.4 150.2 282.5 149.1 283.8 149.1 C285.0 149.1 285.9 150.0 286.0 151.0"/>
  <rect class="fig-box" x="208.0" y="31.0" width="34.0" height="26.0" rx="3"/>
  <text class="fig-text" x="221.7" y="48.0" xml:space="preserve">f</text>
  <rect class="fig-box" x="178.0" y="99.0" width="34.0" height="26.0" rx="3"/>
  <text class="fig-text" x="188.4" y="116.0" xml:space="preserve">x<tspan dy="4">1</tspan></text>
  <rect class="fig-box" x="238.0" y="99.0" width="34.0" height="26.0" rx="3"/>
  <text class="fig-text" x="248.4" y="116.0" xml:space="preserve">x<tspan dy="4">2</tspan></text>
  <rect class="fig-box" x="208.0" y="167.0" width="34.0" height="26.0" rx="3"/>
  <text class="fig-text" x="221.7" y="184.0" xml:space="preserve">t</text>
  <text class="fig-note" x="185.4" y="18.0" xml:space="preserve">only t moves</text>
</svg>
```

```html figure=grid
<svg viewBox="0 0 300 138" role="img" aria-label="The row [12, 2], shape 1 by 2, times the matrix with rows [3, 2] and [1, −1], shape 2 by 2, gives the row [38, 22], shape 1 by 2. The columns of the matrix and of the result are s, then t. The t column of the matrix gives the t entry, 12 times 2 plus 2 times −1, which is 22.">
  <style>.grid-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); }</style>
  <rect class="fig-box" x="16.0" y="58.0" width="40.0" height="32.0"/>
  <text class="fig-text" x="29.4" y="78.0" xml:space="preserve">12</text>
  <rect class="fig-box" x="56.0" y="58.0" width="40.0" height="32.0"/>
  <text class="fig-text" x="72.7" y="78.0" xml:space="preserve">2</text>
  <text class="fig-note" x="104.7" y="78.0" xml:space="preserve">×</text>
  <rect class="fig-box" x="120.0" y="42.0" width="40.0" height="32.0"/>
  <text class="fig-text" x="136.7" y="62.0" xml:space="preserve">3</text>
  <rect class="grid-hot" x="160.0" y="42.0" width="40.0" height="32.0"/>
  <text class="fig-text" x="176.7" y="62.0" xml:space="preserve">2</text>
  <rect class="fig-box" x="120.0" y="74.0" width="40.0" height="32.0"/>
  <text class="fig-text" x="136.7" y="94.0" xml:space="preserve">1</text>
  <rect class="grid-hot" x="160.0" y="74.0" width="40.0" height="32.0"/>
  <text class="fig-text" x="173.4" y="94.0" xml:space="preserve">−1</text>
  <text class="fig-note" x="208.7" y="78.0" xml:space="preserve">=</text>
  <rect class="fig-box" x="220.0" y="58.0" width="36.0" height="32.0"/>
  <text class="fig-text" x="231.4" y="78.0" xml:space="preserve">38</text>
  <rect class="grid-hot" x="256.0" y="58.0" width="36.0" height="32.0"/>
  <text class="fig-text" x="267.4" y="78.0" xml:space="preserve">22</text>
  <text class="fig-note" x="136.7" y="34.0" xml:space="preserve">s</text>
  <text class="fig-text" x="176.7" y="34.0" xml:space="preserve">t</text>
  <text class="fig-note" x="234.7" y="50.0" xml:space="preserve">s</text>
  <text class="fig-text" x="270.7" y="50.0" xml:space="preserve">t</text>
  <text class="fig-note" x="29.6" y="18.0" xml:space="preserve">gradient</text>
  <text class="fig-text" x="39.5" y="128.0" xml:space="preserve">1 × 2</text>
  <text class="fig-text" x="143.5" y="128.0" xml:space="preserve">2 × 2</text>
  <text class="fig-text" x="239.5" y="128.0" xml:space="preserve">1 × 2</text>
</svg>
```
