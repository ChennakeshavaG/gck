## Figures

```html figure=steps
<svg viewBox="0 0 300 182" role="img" aria-label="Inference as a chain of four boxes, top to bottom, joined by arrows. A new input x, a 1 followed by its features. Step 1, logits z equals W transpose x: one score per class. Step 2, softmax: K probabilities that add to 1. Step 3, argmax, highlighted: the class with the largest probability.">
  <defs><marker id="steps-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="steps-b0" x="8.5" y="8.5" width="116" height="28" rx="4"/>
  <text class="fig-text" x="18" y="26">new input x</text>
  <text class="fig-note" x="134" y="26">1, then d features</text>
  <path class="fig-line" d="M66.5 36.5 V54.5" marker-end="url(#steps-arrow)" data-to="steps-b1"/>
  <rect class="fig-box" id="steps-b1" x="8.5" y="54.5" width="116" height="28" rx="4"/>
  <text class="fig-text" x="18" y="72">1. z = W<tspan dy="-4">T</tspan><tspan dy="4">x</tspan></text>
  <text class="fig-note" x="134" y="72">one logit per class</text>
  <path class="fig-line" d="M66.5 82.5 V100.5" marker-end="url(#steps-arrow)" data-to="steps-b2"/>
  <rect class="fig-box" id="steps-b2" x="8.5" y="100.5" width="116" height="28" rx="4"/>
  <text class="fig-text" x="18" y="118">2. softmax</text>
  <text class="fig-note" x="134" y="118">probabilities, sum 1</text>
  <path class="fig-line" d="M66.5 128.5 V146.5" marker-end="url(#steps-arrow)" data-to="steps-b3"/>
  <rect class="fig-box fig-focus" id="steps-b3" x="8.5" y="146.5" width="116" height="28" rx="4"/>
  <text class="fig-text" x="18" y="164">3. argmax</text>
  <text class="fig-note" x="134" y="164">the most likely class</text>
</svg>
```

```html figure=worked
<svg viewBox="0 0 300 214" role="img" aria-label="The worked inference as a table and bars. Logits for classes 1, 2 and 3: 1.2, 2.5 and 0.8. Their exponentials: 3.32, 12.18 and 2.23, which add to 17.73. Dividing each by 17.73 gives the probabilities 0.187, 0.687 and 0.126, drawn as bars. The class 2 bar, highlighted, is the tallest, so argmax picks class 2.">
  <style>.worked-bar { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .worked-top { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="130" y="16" text-anchor="middle">class 1</text>
  <text class="fig-text" x="190" y="16" text-anchor="middle">class 2</text>
  <text class="fig-note" x="250" y="16" text-anchor="middle">class 3</text>
  <text class="fig-note" x="8" y="42">logit z</text>
  <text class="fig-note" x="8" y="66">exp(z)</text>
  <text class="fig-text" x="130" y="42" text-anchor="middle">1.2</text>
  <text class="fig-text" x="130" y="66" text-anchor="middle">3.32</text>
  <text class="fig-text" x="190" y="42" text-anchor="middle">2.5</text>
  <text class="fig-text" x="190" y="66" text-anchor="middle">12.18</text>
  <text class="fig-text" x="250" y="42" text-anchor="middle">0.8</text>
  <text class="fig-text" x="250" y="66" text-anchor="middle">2.23</text>
  <text class="fig-note" x="8" y="90">sum</text>
  <text class="fig-note" x="190" y="90" text-anchor="middle">3.32 + 12.18 + 2.23 = 17.73</text>
  <text class="fig-note" x="8" y="150">softmax ŷ</text>
  <rect class="worked-bar" x="115.5" y="168.8" width="30" height="17.2" data-value="0.187" data-dim="h"/>
  <text class="fig-text" x="130" y="161.3" text-anchor="middle">0.187</text>
  <rect class="worked-top" x="175.5" y="118.8" width="30" height="67.2" data-value="0.687" data-dim="h"/>
  <text class="fig-text" x="190" y="111.3" text-anchor="middle">0.687</text>
  <rect class="worked-bar" x="235.5" y="174.9" width="30" height="11.1" data-value="0.126" data-dim="h"/>
  <text class="fig-text" x="250" y="167.4" text-anchor="middle">0.126</text>
  <path class="fig-line" d="M108 186.5 H272"/>
  <text class="fig-text" x="190" y="206" text-anchor="middle">argmax</text>
</svg>
```

```html figure=regions
<svg viewBox="0 0 300 262" role="img" aria-label="The plane of x1 from 0 to 6 and x2 from 0 to 11, split into three regions by the trained model after 500 epochs. Class 1, highlighted, takes everything above a line that rises to the right, about where x2 is larger than x1. Class 2 is a thin strip along the bottom. Class 3 is a wedge between them on the right. The four training points sit in their own regions: two triangles of class 1, the square of class 2 and the diamond of class 3. The new point (5, 10), a hollow dot near the top, falls in the class 1 region.">
  <style>.regions-c1 { fill: var(--accent); fill-opacity: 0.14; } .regions-c2 { fill: var(--muted); fill-opacity: 0.28; } .regions-c3 { fill: var(--muted); fill-opacity: 0.1; } .regions-edge { fill: none; stroke: var(--fg); stroke-width: 1.5; } .regions-mark { fill: var(--fg); } .regions-new { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="regions-c1" d="M276 78 L276 12 L36 12 L36 213.5 L106.7 192.7 Z"/>
  <path class="regions-c2" d="M36 221 L276 221 L276 200.8 L106.7 192.7 L36 213.5 Z"/>
  <path class="regions-c3" d="M276 200.8 L276 78 L106.7 192.7 Z"/>
  <rect class="fig-line" x="36.5" y="12.5" width="240" height="209"/>
  <path class="regions-edge" d="M106.7 192.7 L36 213.5"/>
  <path class="regions-edge" d="M106.7 192.7 L276 200.8"/>
  <path class="regions-edge" d="M106.7 192.7 L276 78"/>
  <text class="fig-note" x="36" y="237" text-anchor="middle">0</text>
  <text class="fig-note" x="116" y="237" text-anchor="middle">2</text>
  <text class="fig-note" x="196" y="237" text-anchor="middle">4</text>
  <text class="fig-note" x="276" y="237" text-anchor="middle">6</text>
  <text class="fig-note" x="30" y="225" text-anchor="end">0</text>
  <text class="fig-note" x="30" y="130" text-anchor="end">5</text>
  <text class="fig-note" x="30" y="35" text-anchor="end">10</text>
  <text class="fig-note" x="156" y="255" text-anchor="middle">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="8" y="78.5">x<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="60" y="88">class 1</text>
  <text class="fig-text" x="208" y="162.1">class 3</text>
  <text class="fig-text" x="208" y="216.8">class 2</text>
  <path class="regions-mark" d="M76 177 L82 187 L70 187 Z"/>
  <path class="regions-mark" d="M116 158 L122 168 L110 168 Z"/>
  <rect class="regions-mark" x="111.5" y="197.5" width="9" height="9"/>
  <path class="regions-mark" d="M156 177 L162 183 L156 189 L150 183 Z"/>
  <circle class="regions-new" cx="236" cy="31" r="5"/>
  <text class="fig-text" x="226" y="35" text-anchor="end">new (5, 10)</text>
</svg>
```

```html figure=fits
<svg viewBox="0 0 300 330" role="img" aria-label="Three panels of the same sixteen points, squares under an arch and triangles above it, with one triangle sitting among the squares. Too simple: a straight line, which gets 6 training points wrong; the model underfits. About right: a smooth arch, which gets only the stray triangle wrong; it generalises. Too wiggly: a curve that dips sharply to wrap around the stray triangle and gets no training point wrong; the model overfits.">
  <style>.fits-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; } .fits-mark { fill: var(--muted); } .fits-wrong { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="fig-box" x="8.5" y="8.5" width="130" height="91"/>
  <path class="fits-cut" d="M9 60 L10.1 60 L11.2 60 L12.2 60 L13.3 60 L14.4 60 L15.5 60 L16.6 60 L17.7 60 L18.8 60 L19.8 60 L20.9 60 L22 60 L23.1 60 L24.2 60 L25.2 60 L26.3 60 L27.4 60 L28.5 60 L29.6 60 L30.7 60 L31.8 60 L32.8 60 L33.9 60 L35 60 L36.1 60 L37.2 60 L38.2 60 L39.3 60 L40.4 60 L41.5 60 L42.6 60 L43.7 60 L44.8 60 L45.8 60 L46.9 60 L48 60 L49.1 60 L50.2 60 L51.2 60 L52.3 60 L53.4 60 L54.5 60 L55.6 60 L56.7 60 L57.8 60 L58.8 60 L59.9 60 L61 60 L62.1 60 L63.2 60 L64.2 60 L65.3 60 L66.4 60 L67.5 60 L68.6 60 L69.7 60 L70.8 60 L71.8 60 L72.9 60 L74 60 L75.1 60 L76.2 60 L77.2 60 L78.3 60 L79.4 60 L80.5 60 L81.6 60 L82.7 60 L83.8 60 L84.8 60 L85.9 60 L87 60 L88.1 60 L89.2 60 L90.2 60 L91.3 60 L92.4 60 L93.5 60 L94.6 60 L95.7 60 L96.8 60 L97.8 60 L98.9 60 L100 60 L101.1 60 L102.2 60 L103.2 60 L104.3 60 L105.4 60 L106.5 60 L107.6 60 L108.7 60 L109.8 60 L110.8 60 L111.9 60 L113 60 L114.1 60 L115.2 60 L116.2 60 L117.3 60 L118.4 60 L119.5 60 L120.6 60 L121.7 60 L122.8 60 L123.8 60 L124.9 60 L126 60 L127.1 60 L128.2 60 L129.2 60 L130.3 60 L131.4 60 L132.5 60 L133.6 60 L134.7 60 L135.8 60 L136.8 60 L137.9 60 L139 60"/>
  <rect class="fits-mark" x="49.7" y="69.5" width="7" height="7"/>
  <rect class="fits-wrong" x="70.5" y="47.4" width="7" height="7"/>
  <rect class="fits-mark" x="91.3" y="69.5" width="7" height="7"/>
  <rect class="fits-mark" x="65.3" y="83.8" width="7" height="7"/>
  <rect class="fits-wrong" x="54.9" y="51.3" width="7" height="7"/>
  <rect class="fits-wrong" x="87.4" y="48.7" width="7" height="7"/>
  <rect class="fits-mark" x="101.7" y="82.5" width="7" height="7"/>
  <rect class="fits-mark" x="36.7" y="83.8" width="7" height="7"/>
  <path class="fits-wrong" d="M18.1 58.1 L22.6 66.1 L13.6 66.1 Z"/>
  <path class="fits-mark" d="M29.8 29.5 L34.3 37.5 L25.3 37.5 Z"/>
  <path class="fits-mark" d="M50.6 17.8 L55.1 25.8 L46.1 25.8 Z"/>
  <path class="fits-mark" d="M74 11.3 L78.5 19.3 L69.5 19.3 Z"/>
  <path class="fits-mark" d="M100 16.5 L104.5 24.5 L95.5 24.5 Z"/>
  <path class="fits-mark" d="M120.8 34.7 L125.3 42.7 L116.3 42.7 Z"/>
  <path class="fits-wrong" d="M129.9 59.4 L134.4 67.4 L125.4 67.4 Z"/>
  <path class="fits-wrong" d="M81.8 63.3 L86.3 71.3 L77.3 71.3 Z"/>
  <text class="fig-text" x="154" y="40">too simple</text>
  <text class="fig-note" x="154" y="58">underfits</text>
  <text class="fig-note" x="154" y="76">training: 6 wrong</text>
  <rect class="fig-box" x="8.5" y="119.5" width="130" height="91"/>
  <path class="fits-cut" d="M9 194.4 L10.1 192.7 L11.2 191 L12.2 189.3 L13.3 187.7 L14.4 186.1 L15.5 184.5 L16.6 183 L17.7 181.5 L18.8 180 L19.8 178.5 L20.9 177.1 L22 175.7 L23.1 174.3 L24.2 173 L25.2 171.7 L26.3 170.4 L27.4 169.1 L28.5 167.9 L29.6 166.7 L30.7 165.5 L31.8 164.4 L32.8 163.3 L33.9 162.2 L35 161.1 L36.1 160.1 L37.2 159.1 L38.2 158.1 L39.3 157.2 L40.4 156.3 L41.5 155.4 L42.6 154.5 L43.7 153.7 L44.8 152.9 L45.8 152.2 L46.9 151.4 L48 150.7 L49.1 150 L50.2 149.4 L51.2 148.8 L52.3 148.2 L53.4 147.6 L54.5 147.1 L55.6 146.6 L56.7 146.1 L57.8 145.7 L58.8 145.2 L59.9 144.8 L61 144.5 L62.1 144.1 L63.2 143.8 L64.2 143.6 L65.3 143.3 L66.4 143.1 L67.5 142.9 L68.6 142.8 L69.7 142.6 L70.8 142.5 L71.8 142.5 L72.9 142.4 L74 142.4 L75.1 142.4 L76.2 142.5 L77.2 142.5 L78.3 142.6 L79.4 142.8 L80.5 142.9 L81.6 143.1 L82.7 143.3 L83.8 143.6 L84.8 143.8 L85.9 144.1 L87 144.5 L88.1 144.8 L89.2 145.2 L90.2 145.7 L91.3 146.1 L92.4 146.6 L93.5 147.1 L94.6 147.6 L95.7 148.2 L96.8 148.8 L97.8 149.4 L98.9 150 L100 150.7 L101.1 151.4 L102.2 152.2 L103.2 152.9 L104.3 153.7 L105.4 154.5 L106.5 155.4 L107.6 156.3 L108.7 157.2 L109.8 158.1 L110.8 159.1 L111.9 160.1 L113 161.1 L114.1 162.2 L115.2 163.3 L116.2 164.4 L117.3 165.5 L118.4 166.7 L119.5 167.9 L120.6 169.1 L121.7 170.4 L122.8 171.7 L123.8 173 L124.9 174.3 L126 175.7 L127.1 177.1 L128.2 178.5 L129.2 180 L130.3 181.5 L131.4 183 L132.5 184.5 L133.6 186.1 L134.7 187.7 L135.8 189.3 L136.8 191 L137.9 192.7 L139 194.4"/>
  <rect class="fits-mark" x="49.7" y="180.5" width="7" height="7"/>
  <rect class="fits-mark" x="70.5" y="158.4" width="7" height="7"/>
  <rect class="fits-mark" x="91.3" y="180.5" width="7" height="7"/>
  <rect class="fits-mark" x="65.3" y="194.8" width="7" height="7"/>
  <rect class="fits-mark" x="54.9" y="162.3" width="7" height="7"/>
  <rect class="fits-mark" x="87.4" y="159.7" width="7" height="7"/>
  <rect class="fits-mark" x="101.7" y="193.5" width="7" height="7"/>
  <rect class="fits-mark" x="36.7" y="194.8" width="7" height="7"/>
  <path class="fits-mark" d="M18.1 169.1 L22.6 177.1 L13.6 177.1 Z"/>
  <path class="fits-mark" d="M29.8 140.5 L34.3 148.5 L25.3 148.5 Z"/>
  <path class="fits-mark" d="M50.6 128.8 L55.1 136.8 L46.1 136.8 Z"/>
  <path class="fits-mark" d="M74 122.3 L78.5 130.3 L69.5 130.3 Z"/>
  <path class="fits-mark" d="M100 127.5 L104.5 135.5 L95.5 135.5 Z"/>
  <path class="fits-mark" d="M120.8 145.7 L125.3 153.7 L116.3 153.7 Z"/>
  <path class="fits-mark" d="M129.9 170.4 L134.4 178.4 L125.4 178.4 Z"/>
  <path class="fits-wrong" d="M81.8 174.3 L86.3 182.3 L77.3 182.3 Z"/>
  <text class="fig-text" x="154" y="151">about right</text>
  <text class="fig-note" x="154" y="169">generalises</text>
  <text class="fig-note" x="154" y="187">training: 1 wrong</text>
  <rect class="fig-box" x="8.5" y="230.5" width="130" height="91"/>
  <path class="fits-cut" d="M9 305.4 L10.1 302.8 L11.2 300.4 L12.2 298 L13.3 295.7 L14.4 293.6 L15.5 291.8 L16.6 290.1 L17.7 288.6 L18.8 287.3 L19.8 286.3 L20.9 285.4 L22 284.7 L23.1 284.1 L24.2 283.5 L25.2 283.1 L26.3 282.6 L27.4 282.1 L28.5 281.6 L29.6 280.9 L30.7 280.1 L31.8 279.2 L32.8 278.2 L33.9 276.9 L35 275.6 L36.1 274.1 L37.2 272.5 L38.2 270.8 L39.3 269 L40.4 267.3 L41.5 265.6 L42.6 263.9 L43.7 262.4 L44.8 261 L45.8 259.7 L46.9 258.7 L48 257.8 L49.1 257.2 L50.2 256.8 L51.2 256.5 L52.3 256.5 L53.4 256.6 L54.5 256.8 L55.6 257.2 L56.7 257.5 L57.8 257.9 L58.8 258.2 L59.9 258.5 L61 258.7 L62.1 258.8 L63.2 258.7 L64.2 258.5 L65.3 258.1 L66.4 257.6 L67.5 256.9 L68.6 256.1 L69.7 255.3 L70.8 254.4 L71.8 253.5 L72.9 252.8 L74 252.6 L75.1 253.5 L76.2 256.3 L77.2 262.1 L78.3 271.1 L79.4 282.1 L80.5 292 L81.6 297.1 L82.7 295.6 L83.8 288.3 L84.8 278.4 L85.9 269.3 L87 263 L88.1 259.8 L89.2 258.8 L90.2 259.1 L91.3 259.9 L92.4 260.8 L93.5 261.7 L94.6 262.5 L95.7 263.1 L96.8 263.5 L97.8 263.8 L98.9 264 L100 264.1 L101.1 264.1 L102.2 264 L103.2 263.9 L104.3 263.9 L105.4 263.9 L106.5 264 L107.6 264.3 L108.7 264.7 L109.8 265.4 L110.8 266.2 L111.9 267.2 L113 268.5 L114.1 269.9 L115.2 271.6 L116.2 273.4 L117.3 275.3 L118.4 277.3 L119.5 279.3 L120.6 281.4 L121.7 283.4 L122.8 285.3 L123.8 287.2 L124.9 288.9 L126 290.5 L127.1 292 L128.2 293.3 L129.2 294.4 L130.3 295.4 L131.4 296.3 L132.5 297.2 L133.6 297.9 L134.7 298.7 L135.8 299.5 L136.8 300.4 L137.9 301.3 L139 302.4"/>
  <rect class="fits-mark" x="49.7" y="291.5" width="7" height="7"/>
  <rect class="fits-mark" x="70.5" y="269.4" width="7" height="7"/>
  <rect class="fits-mark" x="91.3" y="291.5" width="7" height="7"/>
  <rect class="fits-mark" x="65.3" y="305.8" width="7" height="7"/>
  <rect class="fits-mark" x="54.9" y="273.3" width="7" height="7"/>
  <rect class="fits-mark" x="87.4" y="270.7" width="7" height="7"/>
  <rect class="fits-mark" x="101.7" y="304.5" width="7" height="7"/>
  <rect class="fits-mark" x="36.7" y="305.8" width="7" height="7"/>
  <path class="fits-mark" d="M18.1 280.1 L22.6 288.1 L13.6 288.1 Z"/>
  <path class="fits-mark" d="M29.8 251.5 L34.3 259.5 L25.3 259.5 Z"/>
  <path class="fits-mark" d="M50.6 239.8 L55.1 247.8 L46.1 247.8 Z"/>
  <path class="fits-mark" d="M74 233.3 L78.5 241.3 L69.5 241.3 Z"/>
  <path class="fits-mark" d="M100 238.5 L104.5 246.5 L95.5 246.5 Z"/>
  <path class="fits-mark" d="M120.8 256.7 L125.3 264.7 L116.3 264.7 Z"/>
  <path class="fits-mark" d="M129.9 281.4 L134.4 289.4 L125.4 289.4 Z"/>
  <path class="fits-mark" d="M81.8 285.3 L86.3 293.3 L77.3 293.3 Z"/>
  <text class="fig-text" x="154" y="262">too wiggly</text>
  <text class="fig-note" x="154" y="280">overfits</text>
  <text class="fig-note" x="154" y="298">training: 0 wrong</text>
</svg>
```

```html figure=points
<svg viewBox="0 0 300 214" role="img" aria-label="Axes x from 0 to 6 and y from 0 to 14. Two known points, (1, 3) and (3, 7), are filled dots. The straight line y = 2x + 1 runs through both. A new point, a hollow dot, sits on the line at x = 5, and thin guide lines read off y = 11.">
  <style>.points-line { fill: none; stroke: var(--fg); stroke-width: 1.5; } .points-guide { fill: none; stroke: var(--muted); stroke-opacity: 0.6; } .points-dot { fill: var(--fg); } .points-new { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M40.5 12 V180.5 H286"/>
  <text class="fig-note" x="40" y="196" text-anchor="middle">0</text>
  <text class="fig-note" x="80" y="196" text-anchor="middle">1</text>
  <text class="fig-note" x="120" y="196" text-anchor="middle">2</text>
  <text class="fig-note" x="160" y="196" text-anchor="middle">3</text>
  <text class="fig-note" x="200" y="196" text-anchor="middle">4</text>
  <text class="fig-note" x="240" y="196" text-anchor="middle">5</text>
  <text class="fig-note" x="280" y="196" text-anchor="middle">6</text>
  <text class="fig-note" x="34" y="184" text-anchor="end">0</text>
  <text class="fig-note" x="34" y="124" text-anchor="end">5</text>
  <text class="fig-note" x="34" y="64" text-anchor="end">10</text>
  <text class="fig-note" x="290" y="184">x</text>
  <text class="fig-note" x="34" y="14" text-anchor="end">y</text>
  <path class="points-guide" d="M240 180 V53 M235 48 H40"/>
  <path class="points-line" d="M40 168 L280 24"/>
  <circle class="points-dot" cx="80" cy="144" r="4"/>
  <circle class="points-dot" cx="160" cy="96" r="4"/>
  <circle class="points-new" cx="240" cy="48" r="4.5"/>
  <text class="fig-note" x="90" y="160">(1, 3)</text>
  <text class="fig-note" x="170" y="112">(3, 7)</text>
  <text class="fig-text" x="176" y="66" text-anchor="end">y = 2x + 1</text>
  <text class="fig-text" x="230" y="40" text-anchor="end">x = 5 gives 11</text>
</svg>
```
