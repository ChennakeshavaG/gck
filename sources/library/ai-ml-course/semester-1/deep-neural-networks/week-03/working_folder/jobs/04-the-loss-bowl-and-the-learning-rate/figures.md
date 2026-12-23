## Figures

```html figure=errors
<svg viewBox="0 0 300 226" role="img" aria-label="Two rows of bars for the three errors. Top, the errors themselves: minus 0.2 to the left of zero, 0.1 and 0.2 to the right. Their plain sum is 0.1, because the minus cancels part of the rest. Bottom, the squared errors, drawn at five times the scale: 0.04, 0.01 and 0.04, all to the right of zero. Their sum is 0.09, and half their mean is 0.015.">
  <style>.errors-bar { fill: var(--muted); fill-opacity: 0.35; } .errors-sq { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); }</style>
  <text class="fig-text" x="8" y="14">error, y − ŷ</text>
  <path class="fig-line" d="M160 22 L160 86"/>
  <text class="fig-note" x="8" y="40">row 1</text>
  <rect class="errors-bar" x="100" y="30" width="60" height="12"/>
  <text class="fig-note" x="96" y="40" text-anchor="end">−0.2</text>
  <text class="fig-note" x="8" y="60">row 2</text>
  <rect class="errors-bar" x="160" y="50" width="30" height="12"/>
  <text class="fig-note" x="194" y="60">0.1</text>
  <text class="fig-note" x="8" y="80">row 3</text>
  <rect class="errors-bar" x="160" y="70" width="60" height="12"/>
  <text class="fig-note" x="224" y="80">0.2</text>
  <text class="fig-note" x="8" y="106">sum: 0.1, the signs cancel</text>
  <text class="fig-text" x="8" y="136">squared, e² (bars 5 times longer)</text>
  <path class="fig-line" d="M160 144 L160 208"/>
  <text class="fig-note" x="8" y="162">row 1</text>
  <rect class="errors-sq" x="160" y="152" width="60" height="12"/>
  <text class="fig-note" x="224" y="162">0.04</text>
  <text class="fig-note" x="8" y="182">row 2</text>
  <rect class="errors-sq" x="160" y="172" width="15" height="12"/>
  <text class="fig-note" x="179" y="182">0.01</text>
  <text class="fig-note" x="8" y="202">row 3</text>
  <rect class="errors-sq" x="160" y="192" width="60" height="12"/>
  <text class="fig-note" x="224" y="202">0.04</text>
  <text class="fig-note" x="8" y="222">sum: 0.09; half the mean: 0.015</text>
</svg>
```

```html figure=corner
<svg viewBox="0 0 300 150" role="img" aria-label="Two curves side by side over the error e from minus 1.8 to 1.8. Left, the absolute error: a V with a sharp corner at zero, where its slope jumps from minus 1 to plus 1. Right, half the squared error: a smooth U whose slope is e, shrinking to 0 at the bottom.">
  <style>.corner-pt { fill: var(--accent); } .corner-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; }</style>
  <g transform="translate(0 -26)">
    <path class="fig-line" d="M12 120 L136 120"/>
    <path class="fig-line" d="M23 66 L26 69 L29 72 L32 75 L35 78 L38 81 L41 84 L44 87 L47 90 L50 93 L53 96 L56 99 L59 102 L62 105 L65 108 L68 111 L71 114 L74 117 L77 120 L80 117 L83 114 L86 111 L89 108 L92 105 L95 102 L98 99 L101 96 L104 93 L107 90 L110 87 L113 84 L116 81 L119 78 L122 75 L125 72 L128 69 L131 66"/>
    <text class="fig-note" x="77" y="134" text-anchor="middle">0</text>
    <text class="fig-note" x="140" y="124">e</text>
    <path class="fig-line" d="M158 120 L282 120"/>
    <path class="fig-line fig-focus" d="M169 71.4 L172 76.7 L175 81.6 L178 86.2 L181 90.6 L184 94.7 L187 98.4 L190 101.8 L193 105 L196 107.8 L199 110.4 L202 112.7 L205 114.6 L208 116.2 L211 117.6 L214 118.7 L217 119.4 L220 119.8 L223 120 L226 119.8 L229 119.4 L232 118.7 L235 117.6 L238 116.2 L241 114.6 L244 112.7 L247 110.4 L250 107.8 L253 105 L256 101.8 L259 98.4 L262 94.7 L265 90.6 L268 86.2 L271 81.6 L274 76.7 L277 71.4"/>
    <text class="fig-note" x="223" y="134" text-anchor="middle">0</text>
    <text class="fig-note" x="286" y="124">e</text>
    <text class="fig-text" x="77" y="40" text-anchor="middle">absolute, |e|</text>
    <text class="fig-text" x="223" y="40" text-anchor="middle">half square, ½e²</text>
    <circle class="corner-ring" cx="77" cy="120" r="3.5"/>
    <circle class="corner-pt" cx="223" cy="120" r="3.5"/>
    <text class="fig-note" x="77" y="154" text-anchor="middle">slope jumps</text>
    <text class="fig-note" x="77" y="168" text-anchor="middle">from −1 to +1</text>
    <text class="fig-note" x="223" y="154" text-anchor="middle">slope shrinks</text>
    <text class="fig-note" x="223" y="168" text-anchor="middle">to 0 at bottom</text>
  </g>
</svg>
```

```html figure=bowl
<svg viewBox="0 0 300 292" role="img" aria-label="Top: the point x = 2, y = 5 and three lines through the origin with slopes w = 1, 2.5 and 3.5. The line w = 1, highlighted, passes 3 below the point; w = 2.5 passes through it; w = 3.5 passes 2 above it. Bottom: the loss L against w, a U-shaped bowl. The three lines are three points on it: w = 1 at L = 4.5, highlighted, w = 2.5 at the bottom, L = 0, and w = 3.5 at L = 2.">
  <style>.bowl-pt { fill: var(--fg); } .bowl-hi { fill: var(--accent); } .bowl-err { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M36 124 L228 124"/>
  <path class="fig-line" d="M36 124 L36 18"/>
  <path class="fig-line fig-focus" d="M36 124 L228 94"/>
  <path class="fig-line" d="M36 124 L228 49"/>
  <path class="fig-line" d="M36 124 L218.9 24"/>
  <path class="bowl-err" d="M164 74 L164 104"/>
  <path class="bowl-err" d="M161 104 L167 104"/>
  <path class="fig-line" d="M164 74 L164 54"/>
  <path class="fig-line" d="M161 54 L167 54"/>
  <circle class="bowl-pt" cx="164" cy="74" r="3.5"/>
  <text class="fig-text" x="169" y="97">3</text>
  <text class="fig-note" x="169" y="63">−2</text>
  <text class="fig-text" x="232" y="98">w = 1</text>
  <text class="fig-note" x="232" y="53">w = 2.5</text>
  <text class="fig-note" x="222.9" y="28">w = 3.5</text>
  <text class="fig-note" x="164" y="138" text-anchor="middle">2</text>
  <text class="fig-note" x="30" y="78" text-anchor="end">5</text>
  <path class="fig-line" d="M164 124 L164 128"/>
  <path class="fig-line" d="M32 74 L36 74"/>
  <text class="fig-note" x="236" y="128">x</text>
  <text class="fig-note" x="42" y="24">y</text>
  <text class="fig-note" x="8" y="170">loss L</text>
  <path class="fig-line" d="M36 270 L276 270"/>
  <path class="fig-line" d="M36 270 L36 176"/>
  <path class="fig-line" d="M54.2 180.1 L57.6 185.9 L61 191.6 L64.3 197 L67.7 202.3 L71 207.3 L74.4 212.2 L77.8 216.9 L81.1 221.3 L84.5 225.6 L87.8 229.7 L91.2 233.6 L94.6 237.2 L97.9 240.7 L101.3 244 L104.6 247.1 L108 250 L111.4 252.7 L114.7 255.2 L118.1 257.5 L121.4 259.6 L124.8 261.6 L128.2 263.3 L131.5 264.8 L134.9 266.1 L138.2 267.3 L141.6 268.2 L145 268.9 L148.3 269.5 L151.7 269.8 L155 270 L158.4 269.9 L161.8 269.7 L165.1 269.3 L168.5 268.6 L171.8 267.8 L175.2 266.8 L178.6 265.6 L181.9 264.2 L185.3 262.6 L188.6 260.8 L192 258.8 L195.4 256.6 L198.7 254.2 L202.1 251.6 L205.4 248.8 L208.8 245.8 L212.2 242.6 L215.5 239.2 L218.9 235.7 L222.2 231.9 L225.6 228 L229 223.8 L232.3 219.4 L235.7 214.9 L239 210.1 L242.4 205.2 L245.8 200.1 L249.1 194.7 L252.5 189.2 L255.8 183.5"/>
  <circle class="bowl-hi" cx="84" cy="225" r="3.5"/>
  <path class="fig-line" d="M84 270 L84 274"/>
  <circle class="bowl-pt" cx="156" cy="270" r="3.5"/>
  <path class="fig-line" d="M156 270 L156 274"/>
  <circle class="bowl-pt" cx="204" cy="250" r="3.5"/>
  <path class="fig-line" d="M204 270 L204 274"/>
  <text class="fig-text" x="92" y="228">L = 4.5</text>
  <text class="fig-note" x="156" y="262" text-anchor="middle">L = 0</text>
  <text class="fig-note" x="196" y="248" text-anchor="end">L = 2</text>
  <text class="fig-note" x="84" y="284" text-anchor="middle">1</text>
  <text class="fig-note" x="156" y="284" text-anchor="middle">2.5</text>
  <text class="fig-note" x="204" y="284" text-anchor="middle">3.5</text>
  <text class="fig-note" x="282" y="274">w</text>
</svg>
```

```html figure=minus
<svg viewBox="0 0 300 176" role="img" aria-label="The loss L against w for the point x = 2, y = 5, with the bias held at 0: a bowl with its bottom at w = 2.5. At w = 1 the tangent slopes down, slope minus 6, and the step takes w up to 1.6. At w = 4 the tangent slopes up, slope plus 6, and the step takes w down to 3.4. Both steps move towards the bottom.">
  <defs><marker id="minus-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="minus-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <style>.minus-head { fill: var(--accent); } .minus-dot { fill: var(--fg); } .minus-low { fill: var(--bg); stroke: var(--muted); }</style>
  <g transform="translate(0 -58)">
    <path class="fig-line" d="M36 170 L276 170"/>
    <path class="fig-line" d="M36 170 L36 78"/>
    <path class="fig-line" d="M54.2 80.1 L57.6 86 L61 91.6 L64.3 97 L67.7 102.3 L71 107.3 L74.4 112.2 L77.8 116.9 L81.1 121.3 L84.5 125.6 L87.8 129.7 L91.2 133.6 L94.6 137.2 L97.9 140.7 L101.3 144 L104.6 147.1 L108 150 L111.4 152.7 L114.7 155.2 L118.1 157.5 L121.4 159.6 L124.8 161.6 L128.2 163.3 L131.5 164.8 L134.9 166.1 L138.2 167.3 L141.6 168.2 L145 168.9 L148.3 169.5 L151.7 169.8 L155 170 L158.4 169.9 L161.8 169.7 L165.1 169.3 L168.5 168.6 L171.8 167.8 L175.2 166.8 L178.6 165.6 L181.9 164.2 L185.3 162.6 L188.6 160.8 L192 158.8 L195.4 156.6 L198.7 154.2 L202.1 151.6 L205.4 148.8 L208.8 145.8 L212.2 142.6 L215.5 139.2 L218.9 135.7 L222.2 131.9 L225.6 128 L229 123.8 L232.3 119.4 L235.7 114.9 L239 110.1 L242.4 105.2 L245.8 100.1 L249.1 94.7 L252.5 89.2 L255.8 83.5"/>
    <path class="fig-line" d="M67.2 104 L100.8 146"/>
    <circle class="minus-dot" cx="84" cy="125" r="3.5"/>
    <path class="fig-line" d="M211.2 146 L244.8 104"/>
    <circle class="minus-dot" cx="228" cy="125" r="3.5"/>
    <path class="fig-line fig-focus" d="M84 160 L112.8 160" marker-end="url(#minus-arrow)"/>
    <path class="fig-line fig-focus" d="M228 160 L199.2 160" marker-end="url(#minus-arrow)"/>
    <circle class="minus-low" cx="156" cy="170" r="3.5"/>
    <text class="fig-note" x="156" y="150" text-anchor="middle">L = 0</text>
    <text class="fig-note" x="40" y="152">slope −6</text>
    <text class="fig-note" x="220" y="152">slope +6</text>
    <text class="fig-text" x="98" y="186" text-anchor="middle">w goes up</text>
    <text class="fig-text" x="214" y="186" text-anchor="middle">w goes down</text>
    <text class="fig-note" x="282" y="174">w</text>
    <text class="fig-note" x="8" y="72">loss L</text>
    <text class="fig-note" x="8" y="210">left:</text>
    <text class="fig-text" x="56" y="210">1 − 0.1 × (−6) = 1.6</text>
    <text class="fig-note" x="8" y="228">right:</text>
    <text class="fig-text" x="56" y="228">4 − 0.1 × (+6) = 3.4</text>
  </g>
</svg>
```

```html figure=rates
<svg viewBox="0 0 300 440" role="img" aria-label="Four panels of the same bowl, one per learning rate, the loss L against w for one point with the bias held at 0, each starting at w = 1. Rate 0.02 crawls: five small steps reach only w = 1.51, L = 1.96. Rate 0.1 arrives: five steps reach w = 2.38, L = 0.03, near the bottom at 2.5. Rate 0.45 zigzags: each step jumps across the bottom and lands a little lower, L = 0.48 after five. Rate 0.55 diverges: the first step jumps to w = 4.3, where L = 6.48, higher than the start, and the second jumps back to w = 0.34, where L = 9.33, higher again.">
  <defs><marker id="rates-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="rates-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <style>.rates-head { fill: var(--accent); } .rates-end { fill: var(--accent); } .rates-start { fill: var(--bg); stroke: var(--fg); }</style>
  <text class="fig-text" x="8" y="14">0.02: crawls</text>
  <text class="fig-note" x="292" y="14" text-anchor="end">5 steps: L = 1.96</text>
  <path class="fig-line" d="M36 86 L276 86"/>
  <path class="fig-line" d="M36 86 L36 20"/>
  <path class="fig-line" d="M84 86 L84 90"/>
  <path class="fig-line" d="M156 86 L156 90"/>
  <path class="fig-line" d="M54.2 29.4 L57.6 33 L61 36.6 L64.3 40 L67.7 43.3 L71 46.5 L74.4 49.6 L77.8 52.5 L81.1 55.3 L84.5 58 L87.8 60.6 L91.2 63 L94.6 65.4 L97.9 67.6 L101.3 69.6 L104.6 71.6 L108 73.4 L111.4 75.1 L114.7 76.7 L118.1 78.1 L121.4 79.5 L124.8 80.7 L128.2 81.8 L131.5 82.7 L134.9 83.6 L138.2 84.3 L141.6 84.9 L145 85.3 L148.3 85.7 L151.7 85.9 L155 86 L158.4 86 L161.8 85.8 L165.1 85.5 L168.5 85.1 L171.8 84.6 L175.2 84 L178.6 83.2 L181.9 82.3 L185.3 81.3 L188.6 80.2 L192 78.9 L195.4 77.5 L198.7 76 L202.1 74.4 L205.4 72.6 L208.8 70.8 L212.2 68.8 L215.5 66.6 L218.9 64.4 L222.2 62 L225.6 59.5 L229 56.9 L232.3 54.1 L235.7 51.3 L239 48.3 L242.4 45.2 L245.8 41.9 L249.1 38.6 L252.5 35.1 L255.8 31.5"/>
  <path class="fig-line fig-focus" d="M84 57.7 L89.8 62 L95.1 65.7 L99.9 68.8 L104.4 71.5 L108.5 73.7"/>
  <path class="fig-line" d="M87.3 59.5 L92.3 64.5"/>
  <path class="fig-line" d="M87.3 64.5 L92.3 59.5"/>
  <path class="fig-line" d="M92.6 63.2 L97.6 68.2"/>
  <path class="fig-line" d="M92.6 68.2 L97.6 63.2"/>
  <path class="fig-line" d="M97.4 66.3 L102.4 71.3"/>
  <path class="fig-line" d="M97.4 71.3 L102.4 66.3"/>
  <path class="fig-line" d="M101.9 69 L106.9 74"/>
  <path class="fig-line" d="M101.9 74 L106.9 69"/>
  <circle class="rates-end" cx="108.5" cy="73.7" r="3.5"/>
  <circle class="rates-start" cx="84" cy="57.7" r="3.5"/>
  <text class="fig-text" x="8" y="122">0.1: arrives</text>
  <text class="fig-note" x="292" y="122" text-anchor="end">5 steps: L = 0.03</text>
  <path class="fig-line" d="M36 194 L276 194"/>
  <path class="fig-line" d="M36 194 L36 128"/>
  <path class="fig-line" d="M84 194 L84 198"/>
  <path class="fig-line" d="M156 194 L156 198"/>
  <path class="fig-line" d="M54.2 137.4 L57.6 141 L61 144.6 L64.3 148 L67.7 151.3 L71 154.5 L74.4 157.6 L77.8 160.5 L81.1 163.3 L84.5 166 L87.8 168.6 L91.2 171 L94.6 173.4 L97.9 175.6 L101.3 177.6 L104.6 179.6 L108 181.4 L111.4 183.1 L114.7 184.7 L118.1 186.1 L121.4 187.5 L124.8 188.7 L128.2 189.8 L131.5 190.7 L134.9 191.6 L138.2 192.3 L141.6 192.9 L145 193.3 L148.3 193.7 L151.7 193.9 L155 194 L158.4 194 L161.8 193.8 L165.1 193.5 L168.5 193.1 L171.8 192.6 L175.2 192 L178.6 191.2 L181.9 190.3 L185.3 189.3 L188.6 188.2 L192 186.9 L195.4 185.5 L198.7 184 L202.1 182.4 L205.4 180.6 L208.8 178.8 L212.2 176.8 L215.5 174.6 L218.9 172.4 L222.2 170 L225.6 167.5 L229 164.9 L232.3 162.1 L235.7 159.3 L239 156.3 L242.4 153.2 L245.8 149.9 L249.1 146.6 L252.5 143.1 L255.8 139.5"/>
  <path class="fig-line fig-focus" d="M84 165.7 L112.8 183.8 L130.1 190.3 L140.4 192.7 L146.7 193.5 L150.4 193.8"/>
  <path class="fig-line" d="M110.3 181.3 L115.3 186.3"/>
  <path class="fig-line" d="M110.3 186.3 L115.3 181.3"/>
  <path class="fig-line" d="M127.6 187.8 L132.6 192.8"/>
  <path class="fig-line" d="M127.6 192.8 L132.6 187.8"/>
  <path class="fig-line" d="M137.9 190.2 L142.9 195.2"/>
  <path class="fig-line" d="M137.9 195.2 L142.9 190.2"/>
  <path class="fig-line" d="M144.2 191 L149.2 196"/>
  <path class="fig-line" d="M144.2 196 L149.2 191"/>
  <circle class="rates-end" cx="150.4" cy="193.8" r="3.5"/>
  <circle class="rates-start" cx="84" cy="165.7" r="3.5"/>
  <text class="fig-text" x="8" y="230">0.45: zigzags</text>
  <text class="fig-note" x="292" y="230" text-anchor="end">5 steps: L = 0.48</text>
  <path class="fig-line" d="M36 302 L276 302"/>
  <path class="fig-line" d="M36 302 L36 236"/>
  <path class="fig-line" d="M84 302 L84 306"/>
  <path class="fig-line" d="M156 302 L156 306"/>
  <path class="fig-line" d="M54.2 245.4 L57.6 249 L61 252.6 L64.3 256 L67.7 259.3 L71 262.5 L74.4 265.6 L77.8 268.5 L81.1 271.3 L84.5 274 L87.8 276.6 L91.2 279 L94.6 281.4 L97.9 283.6 L101.3 285.6 L104.6 287.6 L108 289.4 L111.4 291.1 L114.7 292.7 L118.1 294.1 L121.4 295.5 L124.8 296.7 L128.2 297.8 L131.5 298.7 L134.9 299.6 L138.2 300.3 L141.6 300.9 L145 301.3 L148.3 301.7 L151.7 301.9 L155 302 L158.4 302 L161.8 301.8 L165.1 301.5 L168.5 301.1 L171.8 300.6 L175.2 300 L178.6 299.2 L181.9 298.3 L185.3 297.3 L188.6 296.2 L192 294.9 L195.4 293.5 L198.7 292 L202.1 290.4 L205.4 288.6 L208.8 286.8 L212.2 284.8 L215.5 282.6 L218.9 280.4 L222.2 278 L225.6 275.5 L229 272.9 L232.3 270.1 L235.7 267.3 L239 264.3 L242.4 261.2 L245.8 257.9 L249.1 254.6 L252.5 251.1 L255.8 247.5"/>
  <path class="fig-line fig-focus" d="M84 273.6 L213.6 283.9 L109.9 290.4 L192.9 294.6 L126.5 297.2 L179.6 299"/>
  <path class="fig-line" d="M211.1 281.4 L216.1 286.4"/>
  <path class="fig-line" d="M211.1 286.4 L216.1 281.4"/>
  <path class="fig-line" d="M107.4 287.9 L112.4 292.9"/>
  <path class="fig-line" d="M107.4 292.9 L112.4 287.9"/>
  <path class="fig-line" d="M190.4 292.1 L195.4 297.1"/>
  <path class="fig-line" d="M190.4 297.1 L195.4 292.1"/>
  <path class="fig-line" d="M124 294.7 L129 299.7"/>
  <path class="fig-line" d="M124 299.7 L129 294.7"/>
  <circle class="rates-end" cx="179.6" cy="299" r="3.5"/>
  <circle class="rates-start" cx="84" cy="273.6" r="3.5"/>
  <text class="fig-text" x="8" y="338">0.55: diverges</text>
  <text class="fig-note" x="292" y="338" text-anchor="end">2 steps: L = 9.33</text>
  <path class="fig-line" d="M36 410 L276 410"/>
  <path class="fig-line" d="M36 410 L36 344"/>
  <path class="fig-line" d="M84 410 L84 414"/>
  <path class="fig-line" d="M156 410 L156 414"/>
  <path class="fig-line" d="M54.2 353.4 L57.6 357 L61 360.6 L64.3 364 L67.7 367.3 L71 370.5 L74.4 373.6 L77.8 376.5 L81.1 379.3 L84.5 382 L87.8 384.6 L91.2 387 L94.6 389.4 L97.9 391.6 L101.3 393.6 L104.6 395.6 L108 397.4 L111.4 399.1 L114.7 400.7 L118.1 402.1 L121.4 403.5 L124.8 404.7 L128.2 405.8 L131.5 406.7 L134.9 407.6 L138.2 408.3 L141.6 408.9 L145 409.3 L148.3 409.7 L151.7 409.9 L155 410 L158.4 410 L161.8 409.8 L165.1 409.5 L168.5 409.1 L171.8 408.6 L175.2 408 L178.6 407.2 L181.9 406.3 L185.3 405.3 L188.6 404.2 L192 402.9 L195.4 401.5 L198.7 400 L202.1 398.4 L205.4 396.6 L208.8 394.8 L212.2 392.8 L215.5 390.6 L218.9 388.4 L222.2 386 L225.6 383.5 L229 380.9 L232.3 378.1 L235.7 375.3 L239 372.3 L242.4 369.2 L245.8 365.9 L249.1 362.6 L252.5 359.1 L255.8 355.5"/>
  <path class="fig-line fig-focus" d="M84 381.6 L242.4 369.2"/>
  <path class="fig-line" d="M239.9 366.7 L244.9 371.7"/>
  <path class="fig-line" d="M239.9 371.7 L244.9 366.7"/>
  <path class="fig-line fig-focus" d="M242.4 369.2 L52.3 351.2" marker-end="url(#rates-arrow)"/>
  <circle class="rates-start" cx="84" cy="381.6" r="3.5"/>
  <text class="fig-note" x="84" y="422" text-anchor="middle">1</text>
  <text class="fig-note" x="156" y="422" text-anchor="middle">2.5</text>
  <text class="fig-note" x="282" y="412">w</text>
  <text class="fig-note" x="8" y="436">loss L on each vertical axis</text>
</svg>
```

```html figure=curves
<svg viewBox="0 0 300 216" role="img" aria-label="The cost J of the three rows against epochs 0 to 20, for four learning rates, all starting at J = 3.67. Rate 1.0 shoots off the top: J is 113 after one epoch. Rate 0.1, highlighted, falls to 0.51 after one epoch and is near 0.1 from the third, then creeps slowly towards 0.083. Rate 0.01 falls steadily to 0.34 at epoch 20. Rate 0.001 has only reached 2.83 at epoch 20.">
  <defs><marker id="curves-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="curves-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <style>.curves-head { fill: var(--muted); }</style>
  <path class="fig-line" d="M36 180 L244 180"/>
  <path class="fig-line" d="M36 180 L36 36"/>
  <path class="fig-line" d="M32 180 L36 180"/>
  <text class="fig-note" x="29" y="184" text-anchor="end">0</text>
  <path class="fig-line" d="M32 110 L36 110"/>
  <text class="fig-note" x="29" y="114" text-anchor="end">2</text>
  <path class="fig-line" d="M32 40 L36 40"/>
  <text class="fig-note" x="29" y="44" text-anchor="end">4</text>
  <path class="fig-line" d="M40 180 L40 184"/>
  <text class="fig-note" x="40" y="196" text-anchor="middle">0</text>
  <path class="fig-line" d="M140 180 L140 184"/>
  <text class="fig-note" x="140" y="196" text-anchor="middle">10</text>
  <path class="fig-line" d="M240 180 L240 184"/>
  <text class="fig-note" x="240" y="196" text-anchor="middle">20</text>
  <text class="fig-note" x="140" y="212" text-anchor="middle">epochs</text>
  <text class="fig-note" x="8" y="16">cost J</text>
  <path class="fig-line" d="M40 51.7 L50 53.3 L60 54.9 L70 56.5 L80 58.1 L90 59.7 L100 61.2 L110 62.8 L120 64.3 L130 65.7 L140 67.2 L150 68.6 L160 70.1 L170 71.5 L180 72.8 L190 74.2 L200 75.6 L210 76.9 L220 78.2 L230 79.5 L240 80.8"/>
  <path class="fig-line" d="M40 51.7 L50 67.6 L60 81.6 L70 93.7 L80 104.3 L90 113.5 L100 121.6 L110 128.6 L120 134.7 L130 140 L140 144.7 L150 148.7 L160 152.3 L170 155.3 L180 158 L190 160.4 L200 162.4 L210 164.2 L220 165.7 L230 167.1 L240 168.3"/>
  <path class="fig-line fig-focus" d="M40 51.7 L50 162.1 L60 174.7 L70 176.1 L80 176.2 L90 176.3 L100 176.3 L110 176.3 L120 176.3 L130 176.3 L140 176.3 L150 176.3 L160 176.3 L170 176.3 L180 176.3 L190 176.3 L200 176.3 L210 176.3 L220 176.3 L230 176.3 L240 176.4"/>
  <path class="fig-line" d="M40 51.7 L43 30" marker-end="url(#curves-arrow)"/>
  <text class="fig-note" x="48" y="32">1.0: 113 after one epoch</text>
  <text class="fig-text" x="246" y="180">0.1</text>
  <text class="fig-note" x="246" y="166.3">0.01</text>
  <text class="fig-note" x="246" y="84.8">0.001</text>
</svg>
```

```html figure=step
<svg viewBox="0 0 300 277" role="img" aria-label="Five boxes from top to bottom, joined by arrows. 1, predict: y-hat = 1 times 2 plus 0 = 2, and the error e = 5 minus 2 = 3. 2, loss: L = half of 3 squared = 4.5. 3, slopes: dL/dw = minus 3 times 2 = minus 6, and dL/db = minus 3. 4, update: w = 1 minus 0.1 times minus 6 = 1.6, and b = 0 minus 0.1 times minus 3 = 0.3. 5, check, highlighted: y-hat = 1.6 times 2 plus 0.3 = 3.5, and L = half of 1.5 squared = 1.125.">
  <defs><marker id="step-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <style>.step-last { fill: var(--accent); fill-opacity: 0.12; stroke: var(--accent); }</style>
  <rect class="fig-box" id="step-b1" x="8.5" y="8.5" width="283" height="44" rx="4"/>
  <text class="fig-note" x="18" y="28">1 predict</text>
  <text class="fig-note" x="104" y="28">ŷ = 1 × 2 + 0 = 2</text>
  <text class="fig-note" x="104" y="44">e = 5 − 2 = 3</text>
  <path class="fig-line" d="M150 52.5 V66.5" marker-end="url(#step-arrow)" data-to="step-b2"/>
  <rect class="fig-box" id="step-b2" x="8.5" y="66.5" width="283" height="28" rx="4"/>
  <text class="fig-note" x="18" y="86">2 loss</text>
  <text class="fig-note" x="104" y="86">L = ½ × 3² = 4.5</text>
  <path class="fig-line" d="M150 94.5 V108.5" marker-end="url(#step-arrow)" data-to="step-b3"/>
  <rect class="fig-box" id="step-b3" x="8.5" y="108.5" width="283" height="44" rx="4"/>
  <text class="fig-note" x="18" y="128">3 slopes</text>
  <text class="fig-note" x="104" y="128">dL/dw = −3 × 2 = −6</text>
  <text class="fig-note" x="104" y="144">dL/db = −3</text>
  <path class="fig-line" d="M150 152.5 V166.5" marker-end="url(#step-arrow)" data-to="step-b4"/>
  <rect class="fig-box" id="step-b4" x="8.5" y="166.5" width="283" height="44" rx="4"/>
  <text class="fig-note" x="18" y="186">4 update</text>
  <text class="fig-text" x="104" y="186">w = 1 − 0.1 × (−6) = 1.6</text>
  <text class="fig-text" x="104" y="202">b = 0 − 0.1 × (−3) = 0.3</text>
  <path class="fig-line" d="M150 210.5 V224.5" marker-end="url(#step-arrow)" data-to="step-b5"/>
  <rect class="step-last" id="step-b5" x="8.5" y="224.5" width="283" height="44" rx="4"/>
  <text class="fig-text" x="18" y="244">5 check</text>
  <text class="fig-text" x="104" y="244">ŷ = 1.6 × 2 + 0.3 = 3.5</text>
  <text class="fig-text" x="104" y="260">L = ½ × 1.5² = 1.125</text>
</svg>
```

```html figure=line
<svg viewBox="0 0 300 184" role="img" aria-label="The point x = 2, y = 5 with two lines. Before the step, the dashed line y-hat = x passes 3 below the point. After the step, the highlighted line y-hat = 1.6x + 0.3 passes 1.5 below it. The line has tilted up and lifted, halving the error.">
  <style>.line-pt { fill: var(--fg); } .line-before { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; } .line-err { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M36 160 L232 160"/>
  <path class="fig-line" d="M36 160 L36 30"/>
  <path class="line-before" d="M36 160 L228 100"/>
  <path class="fig-line fig-focus" d="M36 154 L228 58"/>
  <path class="fig-line" d="M158 60 L158 120"/>
  <path class="fig-line" d="M155 60 L161 60"/>
  <path class="fig-line" d="M155 120 L161 120"/>
  <path class="line-err" d="M170 60 L170 90"/>
  <path class="line-err" d="M167 60 L173 60"/>
  <path class="line-err" d="M167 90 L173 90"/>
  <circle class="line-pt" cx="164" cy="60" r="3.5"/>
  <text class="fig-note" x="152" y="88" text-anchor="end">3</text>
  <text class="fig-text" x="176" y="72">1.5</text>
  <text class="fig-text" x="40" y="40">after: ŷ = 1.6x + 0.3</text>
  <text class="fig-note" x="228" y="140" text-anchor="end">before: ŷ = x</text>
  <text class="fig-note" x="176" y="54">(2, 5)</text>
  <text class="fig-note" x="164" y="174" text-anchor="middle">2</text>
  <path class="fig-line" d="M164 160 L164 164"/>
  <text class="fig-note" x="30" y="64" text-anchor="end">5</text>
  <path class="fig-line" d="M32 60 L36 60"/>
  <text class="fig-note" x="236" y="164">x</text>
</svg>
```
