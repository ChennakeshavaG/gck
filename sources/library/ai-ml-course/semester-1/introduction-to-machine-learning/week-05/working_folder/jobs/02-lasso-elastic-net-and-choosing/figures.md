## Figures

```html figure=data
<svg viewBox="0 0 300 182" role="img" aria-label="A table of four deliveries. Long trip in van B: 16 minutes, predicted 15. Long trip in van A: 12 minutes, predicted 13. Short trip in van B: 6 minutes, predicted 7. Short trip in van A: 6 minutes, predicted 5. Long is plus 1 and short minus 1; van B is plus 1 and van A minus 1. Below, two bars for the weights fitted with no penalty: 4 for distance and 1 for the van.">
  <style>.data-bar { fill: var(--muted); fill-opacity: 0.5; }</style>
  <text class="fig-note" x="46" y="16" text-anchor="middle">distance</text>
  <text class="fig-note" x="118" y="16" text-anchor="middle">van</text>
  <text class="fig-note" x="190" y="16" text-anchor="middle">minutes</text>
  <text class="fig-note" x="258" y="16" text-anchor="middle">predicted</text>
  <path class="fig-line" d="M8 24 H292"/>
  <text class="fig-note" x="46" y="42" text-anchor="middle">+1</text>
  <text class="fig-note" x="118" y="42" text-anchor="middle">+1</text>
  <text class="fig-text" x="190" y="42" text-anchor="middle">16</text>
  <text class="fig-note" x="258" y="42" text-anchor="middle">15</text>
  <text class="fig-note" x="46" y="60" text-anchor="middle">+1</text>
  <text class="fig-note" x="118" y="60" text-anchor="middle">-1</text>
  <text class="fig-text" x="190" y="60" text-anchor="middle">12</text>
  <text class="fig-note" x="258" y="60" text-anchor="middle">13</text>
  <text class="fig-note" x="46" y="78" text-anchor="middle">-1</text>
  <text class="fig-note" x="118" y="78" text-anchor="middle">+1</text>
  <text class="fig-text" x="190" y="78" text-anchor="middle">6</text>
  <text class="fig-note" x="258" y="78" text-anchor="middle">7</text>
  <text class="fig-note" x="46" y="96" text-anchor="middle">-1</text>
  <text class="fig-note" x="118" y="96" text-anchor="middle">-1</text>
  <text class="fig-text" x="190" y="96" text-anchor="middle">6</text>
  <text class="fig-note" x="258" y="96" text-anchor="middle">5</text>
  <path class="fig-line" d="M8 106 H292"/>
  <text class="fig-note" x="8" y="126">weights, no penalty</text>
  <rect class="data-bar" x="84" y="136" width="120" height="14" data-value="4" data-dim="w"/>
  <text class="fig-note" x="76" y="147" text-anchor="end">distance</text>
  <text class="fig-text" x="210" y="147">4</text>
  <rect class="data-bar" x="84" y="158" width="30" height="14" data-value="1" data-dim="w"/>
  <text class="fig-note" x="76" y="169" text-anchor="end">van</text>
  <text class="fig-text" x="120" y="169">1</text>
</svg>
```

```html figure=pen
<svg viewBox="0 0 300 180" role="img" aria-label="Two curves against one weight theta from minus 2 to 2. The lasso penalty, the absolute value of theta, is a V with straight sides of slope 1 and a sharp tip at 0. The ridge penalty, theta squared over 2, is a bowl that is flat at 0. Both are 2 at theta equal to 2.">
  <style>.pen-sq { stroke-dasharray: 5 4; }</style>
  <path class="fig-line" d="M22 140 H278"/>
  <path class="fig-line" d="M30 140 V144"/>
  <text class="fig-note" x="30" y="156" text-anchor="middle">−2</text>
  <path class="fig-line" d="M90 140 V144"/>
  <text class="fig-note" x="90" y="156" text-anchor="middle">−1</text>
  <path class="fig-line" d="M150 140 V144"/>
  <text class="fig-note" x="150" y="156" text-anchor="middle">0</text>
  <path class="fig-line" d="M210 140 V144"/>
  <text class="fig-note" x="210" y="156" text-anchor="middle">1</text>
  <path class="fig-line" d="M270 140 V144"/>
  <text class="fig-note" x="270" y="156" text-anchor="middle">2</text>
  <path class="fig-line pen-sq" d="M30 20 L33 25.9 L36 31.7 L39 37.3 L42 42.8 L45 48.1 L48 53.3 L51 58.3 L54 63.2 L57 67.9 L60 72.5 L63 76.9 L66 81.2 L69 85.3 L72 89.3 L75 93.1 L78 96.8 L81 100.3 L84 103.7 L87 106.9 L90 110 L93 112.9 L96 115.7 L99 118.3 L102 120.8 L105 123.1 L108 125.3 L111 127.3 L114 129.2 L117 130.9 L120 132.5 L123 133.9 L126 135.2 L129 136.3 L132 137.3 L135 138.1 L138 138.8 L141 139.3 L144 139.7 L147 139.9 L150 140 L153 139.9 L156 139.7 L159 139.3 L162 138.8 L165 138.1 L168 137.3 L171 136.3 L174 135.2 L177 133.9 L180 132.5 L183 130.9 L186 129.2 L189 127.3 L192 125.3 L195 123.1 L198 120.8 L201 118.3 L204 115.7 L207 112.9 L210 110 L213 106.9 L216 103.7 L219 100.3 L222 96.8 L225 93.1 L228 89.3 L231 85.3 L234 81.2 L237 76.9 L240 72.5 L243 67.9 L246 63.2 L249 58.3 L252 53.3 L255 48.1 L258 42.8 L261 37.3 L264 31.7 L267 25.9 L270 20"/>
  <path class="fig-line fig-focus" d="M30 20 L150 140 L270 20"/>
  <text class="fig-text" x="8" y="16">lasso: |weight|</text>
  <text class="fig-note" x="292" y="16" text-anchor="end">ridge: weight²/2</text>
  <text class="fig-text" x="150" y="58" text-anchor="middle">V keeps slope 1</text>
  <text class="fig-note" x="150" y="76" text-anchor="middle">bowl flat at 0</text>
  <text class="fig-note" x="292" y="172" text-anchor="end">weight</text>
</svg>
```

```html figure=sign
<svg viewBox="0 0 300 140" role="img" aria-label="The slope of each penalty against theta. The slope of the lasso penalty is a step: minus 1 for every negative theta, plus 1 for every positive theta, and 0 at theta equal to 0. The slope of the ridge penalty is a straight line through 0, equal to theta itself.">
  <style>.sign-ridge { stroke-dasharray: 5 4; } .sign-open { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .sign-at { fill: var(--accent); }</style>
  <path class="fig-line" d="M22 76 H278 M150 132 V22"/>
  <path class="fig-line" d="M30 76 V80"/>
  <text class="fig-note" x="30" y="92" text-anchor="middle">−2</text>
  <path class="fig-line" d="M90 76 V80"/>
  <text class="fig-note" x="90" y="92" text-anchor="middle">−1</text>
  <path class="fig-line" d="M210 76 V80"/>
  <text class="fig-note" x="210" y="92" text-anchor="middle">1</text>
  <path class="fig-line" d="M270 76 V80"/>
  <text class="fig-note" x="270" y="92" text-anchor="middle">2</text>
  <path class="fig-line sign-ridge" d="M72 128 L228 24"/>
  <path class="fig-line fig-focus" d="M30 116 H146 M154 36 H270"/>
  <circle class="sign-open" cx="150" cy="116" r="4"/>
  <circle class="sign-open" cx="150" cy="36" r="4"/>
  <circle class="sign-at" cx="150" cy="76" r="4"/>
  <text class="fig-text" x="30" y="132">−1</text>
  <text class="fig-text" x="270" y="28" text-anchor="end">+1</text>
  <text class="fig-text" x="142" y="70" text-anchor="end">0 at 0</text>
  <text class="fig-text" x="8" y="16">lasso: the sign</text>
  <text class="fig-note" x="292" y="128" text-anchor="end">ridge: the weight</text>
  <text class="fig-note" x="292" y="60" text-anchor="end">weight</text>
</svg>
```

```html figure=steps
<svg viewBox="0 0 300 150" role="img" aria-label="One weight that starts at 0.5, moved five times by the penalty alone. Under ridge each step keeps nine tenths of the weight: 0.5, 0.45, 0.405, 0.365, 0.328, 0.295, never reaching 0. Under lasso each step takes off 0.1: 0.5, 0.4, 0.3, 0.2, 0.1, 0, so the weight is exactly 0 after five steps.">
  <style>.steps-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .steps-end { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="20">ridge: times 0.9 each step</text>
  <path class="fig-line" d="M30 46 H270 M30 41 V51"/>
  <text class="fig-note" x="30" y="66" text-anchor="middle">0</text>
  <circle class="steps-ring" cx="270" cy="46" r="3.5"/>
  <circle class="steps-ring" cx="246" cy="46" r="3.5"/>
  <circle class="steps-ring" cx="224.4" cy="46" r="3.5"/>
  <circle class="steps-ring" cx="205" cy="46" r="3.5"/>
  <circle class="steps-ring" cx="187.5" cy="46" r="3.5"/>
  <circle class="steps-end" cx="171.7" cy="46" r="4.5"/>
  <text class="fig-note" x="270" y="66" text-anchor="middle">0.5</text>
  <text class="fig-text" x="171.7" y="66" text-anchor="middle">0.295</text>
  <text class="fig-note" x="102" y="38" text-anchor="middle">never reaches 0</text>
  <text class="fig-note" x="8" y="96">lasso: minus 0.1 each step</text>
  <path class="fig-line" d="M30 122 H270 M30 117 V127"/>
  <text class="fig-note" x="30" y="142" text-anchor="middle">0</text>
  <circle class="steps-ring" cx="270" cy="122" r="3.5"/>
  <circle class="steps-ring" cx="222" cy="122" r="3.5"/>
  <circle class="steps-ring" cx="174" cy="122" r="3.5"/>
  <circle class="steps-ring" cx="126" cy="122" r="3.5"/>
  <circle class="steps-ring" cx="78" cy="122" r="3.5"/>
  <circle class="steps-end" cx="30" cy="122" r="4.5"/>
  <text class="fig-note" x="270" y="142" text-anchor="middle">0.5</text>
  <text class="fig-note" x="222" y="142" text-anchor="middle">0.4</text>
  <text class="fig-note" x="174" y="142" text-anchor="middle">0.3</text>
  <text class="fig-note" x="126" y="142" text-anchor="middle">0.2</text>
  <text class="fig-note" x="78" y="142" text-anchor="middle">0.1</text>
  <text class="fig-text" x="52" y="112">at 0 after 5</text>
</svg>
```

```html figure=zero
<svg viewBox="0 0 300 298" role="img" aria-label="Two panels, each plotting cost against the weight of the van from minus 0.5 to 1.5, with strength 1. A dashed curve in both is the fit part alone, a bowl with its lowest point at a weight of 1. Top, ridge: fit plus half the weight squared is a smooth bowl with its lowest point at 0.5. Bottom, lasso: fit plus the absolute value of the weight has a corner at 0, and the corner is its lowest point.">
  <style>.zero-fit { stroke-dasharray: 5 4; } .zero-min { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="18">with ridge</text>
  <path class="fig-line" d="M34 110 H286 M40 110 V24"/>
  <path class="fig-line" d="M100 110 V114"/>
  <text class="fig-note" x="100" y="126" text-anchor="middle">0</text>
  <path class="fig-line" d="M160 110 V114"/>
  <text class="fig-note" x="160" y="126" text-anchor="middle">0.5</text>
  <path class="fig-line" d="M220 110 V114"/>
  <text class="fig-note" x="220" y="126" text-anchor="middle">1</text>
  <path class="fig-line" d="M36 75 H40"/>
  <text class="fig-note" x="32" y="79" text-anchor="end">0.5</text>
  <path class="fig-line" d="M36 40 H40"/>
  <text class="fig-note" x="32" y="44" text-anchor="end">1</text>
  <path class="fig-line zero-fit" d="M40 31.2 L44.8 35.4 L49.6 39.4 L54.4 43.3 L59.2 47.2 L64 50.8 L68.8 54.4 L73.6 57.9 L78.4 61.3 L83.2 64.5 L88 67.6 L92.8 70.7 L97.6 73.6 L102.4 76.4 L107.2 79.1 L112 81.7 L116.8 84.1 L121.6 86.5 L126.4 88.7 L131.2 90.8 L136 92.8 L140.8 94.8 L145.6 96.5 L150.4 98.2 L155.2 99.8 L160 101.2 L164.8 102.6 L169.6 103.8 L174.4 104.9 L179.2 106 L184 106.8 L188.8 107.6 L193.6 108.3 L198.4 108.9 L203.2 109.3 L208 109.7 L212.8 109.9 L217.6 110 L222.4 110 L227.2 109.9 L232 109.7 L236.8 109.3 L241.6 108.9 L246.4 108.3 L251.2 107.6 L256 106.8 L260.8 106 L265.6 104.9 L270.4 103.8 L275.2 102.6 L280 101.2"/>
  <path class="fig-line fig-focus" d="M43.6 26.6 L47.5 31 L51.4 35.1 L55.2 39.2 L59.1 43 L63 46.8 L66.9 50.3 L70.8 53.8 L74.6 57.1 L78.5 60.2 L82.4 63.2 L86.3 66.1 L90.2 68.8 L94 71.4 L97.9 73.8 L101.8 76 L105.7 78.2 L109.6 80.1 L113.4 82 L117.3 83.6 L121.2 85.2 L125.1 86.6 L129 87.8 L132.8 88.9 L136.7 89.9 L140.6 90.7 L144.5 91.3 L148.4 91.8 L152.2 92.2 L156.1 92.4 L160 92.5 L163.9 92.4 L167.8 92.2 L171.6 91.8 L175.5 91.3 L179.4 90.7 L183.3 89.9 L187.2 88.9 L191 87.8 L194.9 86.6 L198.8 85.2 L202.7 83.6 L206.6 82 L210.4 80.1 L214.3 78.2 L218.2 76 L222.1 73.8 L226 71.4 L229.8 68.8 L233.7 66.1 L237.6 63.2 L241.5 60.2 L245.4 57.1 L249.2 53.8 L253.1 50.3 L257 46.8 L260.9 43 L264.8 39.2 L268.6 35.1 L272.5 31 L276.4 26.6"/>
  <circle class="zero-min" cx="160" cy="92.5" r="4.5"/>
  <text class="fig-text" x="117" y="50">lowest at 0.5</text>
  <text class="fig-note" x="286" y="140" text-anchor="end">van weight</text>
  <path class="fig-line" d="M160 56 V86"/>
  <text class="fig-note" x="238" y="96">fit only</text>
  <text class="fig-text" x="8" y="168">with lasso</text>
  <path class="fig-line" d="M34 260 H286 M40 260 V174"/>
  <path class="fig-line" d="M100 260 V264"/>
  <text class="fig-note" x="100" y="276" text-anchor="middle">0</text>
  <path class="fig-line" d="M160 260 V264"/>
  <text class="fig-note" x="160" y="276" text-anchor="middle">0.5</text>
  <path class="fig-line" d="M220 260 V264"/>
  <text class="fig-note" x="220" y="276" text-anchor="middle">1</text>
  <path class="fig-line" d="M36 225 H40"/>
  <text class="fig-note" x="32" y="229" text-anchor="end">0.5</text>
  <path class="fig-line" d="M36 190 H40"/>
  <text class="fig-note" x="32" y="194" text-anchor="end">1</text>
  <path class="fig-line zero-fit" d="M40 181.2 L44.8 185.4 L49.6 189.4 L54.4 193.3 L59.2 197.2 L64 200.8 L68.8 204.4 L73.6 207.9 L78.4 211.3 L83.2 214.5 L88 217.6 L92.8 220.7 L97.6 223.6 L102.4 226.4 L107.2 229.1 L112 231.7 L116.8 234.1 L121.6 236.5 L126.4 238.7 L131.2 240.8 L136 242.8 L140.8 244.8 L145.6 246.5 L150.4 248.2 L155.2 249.8 L160 251.2 L164.8 252.6 L169.6 253.8 L174.4 254.9 L179.2 256 L184 256.9 L188.8 257.6 L193.6 258.3 L198.4 258.9 L203.2 259.3 L208 259.6 L212.8 259.9 L217.6 260 L222.4 260 L227.2 259.9 L232 259.6 L236.8 259.3 L241.6 258.9 L246.4 258.3 L251.2 257.6 L256 256.9 L260.8 256 L265.6 254.9 L270.4 253.8 L275.2 252.6 L280 251.2"/>
  <path class="fig-line fig-focus" d="M61.6 176.6 L64.6 180.7 L67.6 184.6 L70.6 188.6 L73.6 192.5 L76.6 196.4 L79.6 200.2 L82.6 204 L85.6 207.7 L88.6 211.4 L91.6 215 L94.6 218.6 L97.6 222.2 L100.6 225 L103.6 225 L106.6 224.9 L109.6 224.8 L112.6 224.6 L115.6 224.4 L118.6 224.2 L121.6 223.9 L124.6 223.5 L127.6 223.1 L130.6 222.7 L133.6 222.3 L136.6 221.7 L139.6 221.2 L142.6 220.6 L145.6 219.9 L148.6 219.3 L151.6 218.5 L154.6 217.8 L157.6 216.9 L160.6 216.1 L163.6 215.2 L166.6 214.2 L169.6 213.2 L172.6 212.2 L175.6 211.1 L178.6 210 L181.6 208.8 L184.6 207.6 L187.6 206.3 L190.6 205 L193.6 203.7 L196.6 202.3 L199.6 200.9 L202.6 199.4 L205.6 197.9 L208.6 196.3 L211.6 194.7 L214.6 193.1 L217.6 191.4 L220.6 189.6 L223.6 187.9 L226.6 186 L229.6 184.2 L232.6 182.3 L235.6 180.3 L238.6 178.3 L241.6 176.3"/>
  <circle class="zero-min" cx="100" cy="225" r="4.5"/>
  <text class="fig-text" x="104" y="200">lowest at 0</text>
  <text class="fig-note" x="286" y="290" text-anchor="end">van weight</text>
</svg>
```

```html figure=ten
<svg viewBox="0 0 300 276" role="img" aria-label="Three rows of ten bars, one bar per feature, drawn up for a positive weight and down for a negative one. Top, no penalty: 4, 1, minus 3, 0.5, 2, minus 0.8, 6, minus 1.5, 0.3, minus 5. Middle, ridge at strength 1: every weight is halved, to 2, 0.5, minus 1.5, 0.25, 1, minus 0.4, 3, minus 0.75, 0.15, minus 2.5; none is 0. Bottom, lasso at strength 1: every weight moves 1 towards 0, to 3, 0, minus 2, 0, 1, 0, 5, minus 0.5, 0, minus 4; features 2, 4, 6 and 9 are exactly 0.">
  <style>.ten-bar { fill: var(--muted); fill-opacity: 0.5; } .ten-on { fill: var(--accent); fill-opacity: 0.6; }</style>
  <text class="fig-note" x="8" y="14">no penalty</text>
  <path class="fig-line" d="M24 52 H288"/>
  <rect class="ten-bar" x="30" y="32" width="18" height="20" data-value="4" data-dim="h"/>
  <rect class="ten-bar" x="56" y="47" width="18" height="5" data-value="1" data-dim="h"/>
  <rect class="ten-bar" x="82" y="52" width="18" height="15" data-value="3" data-dim="h"/>
  <rect class="ten-bar" x="108" y="49.5" width="18" height="2.5" data-value="0.5" data-dim="h"/>
  <rect class="ten-bar" x="134" y="42" width="18" height="10" data-value="2" data-dim="h"/>
  <rect class="ten-bar" x="160" y="52" width="18" height="4" data-value="0.8" data-dim="h"/>
  <rect class="ten-bar" x="186" y="22" width="18" height="30" data-value="6" data-dim="h"/>
  <rect class="ten-bar" x="212" y="52" width="18" height="7.5" data-value="1.5" data-dim="h"/>
  <rect class="ten-bar" x="238" y="50.5" width="18" height="1.5" data-value="0.3" data-dim="h"/>
  <rect class="ten-bar" x="264" y="52" width="18" height="25" data-value="5" data-dim="h"/>
  <text class="fig-note" x="8" y="98">ridge: every weight halved</text>
  <path class="fig-line" d="M24 136 H288"/>
  <rect class="ten-bar" x="30" y="126" width="18" height="10" data-value="2" data-dim="h"/>
  <rect class="ten-bar" x="56" y="133.5" width="18" height="2.5" data-value="0.5" data-dim="h"/>
  <rect class="ten-bar" x="82" y="136" width="18" height="7.5" data-value="1.5" data-dim="h"/>
  <rect class="ten-bar" x="108" y="134.75" width="18" height="1.25" data-value="0.25" data-dim="h"/>
  <rect class="ten-bar" x="134" y="131" width="18" height="5" data-value="1" data-dim="h"/>
  <rect class="ten-bar" x="160" y="136" width="18" height="2" data-value="0.4" data-dim="h"/>
  <rect class="ten-bar" x="186" y="121" width="18" height="15" data-value="3" data-dim="h"/>
  <rect class="ten-bar" x="212" y="136" width="18" height="3.75" data-value="0.75" data-dim="h"/>
  <rect class="ten-bar" x="238" y="135.25" width="18" height="0.75" data-value="0.15" data-dim="h"/>
  <rect class="ten-bar" x="264" y="136" width="18" height="12.5" data-value="2.5" data-dim="h"/>
  <text class="fig-text" x="8" y="182">lasso: four at 0</text>
  <path class="fig-line" d="M24 220 H288"/>
  <rect class="ten-on" x="30" y="205" width="18" height="15" data-value="3" data-dim="h"/>
  <text class="fig-text" x="65" y="215" text-anchor="middle">0</text>
  <rect class="ten-on" x="82" y="220" width="18" height="10" data-value="2" data-dim="h"/>
  <text class="fig-text" x="117" y="215" text-anchor="middle">0</text>
  <rect class="ten-on" x="134" y="215" width="18" height="5" data-value="1" data-dim="h"/>
  <text class="fig-text" x="169" y="215" text-anchor="middle">0</text>
  <rect class="ten-on" x="186" y="195" width="18" height="25" data-value="5" data-dim="h"/>
  <rect class="ten-on" x="212" y="220" width="18" height="2.5" data-value="0.5" data-dim="h"/>
  <text class="fig-text" x="247" y="215" text-anchor="middle">0</text>
  <rect class="ten-on" x="264" y="220" width="18" height="20" data-value="4" data-dim="h"/>
  <text class="fig-note" x="39" y="268" text-anchor="middle">1</text>
  <text class="fig-note" x="65" y="268" text-anchor="middle">2</text>
  <text class="fig-note" x="91" y="268" text-anchor="middle">3</text>
  <text class="fig-note" x="117" y="268" text-anchor="middle">4</text>
  <text class="fig-note" x="143" y="268" text-anchor="middle">5</text>
  <text class="fig-note" x="169" y="268" text-anchor="middle">6</text>
  <text class="fig-note" x="195" y="268" text-anchor="middle">7</text>
  <text class="fig-note" x="221" y="268" text-anchor="middle">8</text>
  <text class="fig-note" x="247" y="268" text-anchor="middle">9</text>
  <text class="fig-note" x="273" y="268" text-anchor="middle">10</text>
  <text class="fig-note" x="195" y="16" text-anchor="middle">6</text>
  <text class="fig-note" x="39" y="26" text-anchor="middle">4</text>
  <text class="fig-note" x="273" y="90" text-anchor="middle">−5</text>
</svg>
```

```html figure=bp
<svg viewBox="0 0 300 202" role="img" aria-label="A worked gradient step for the weight of diastolic pressure. Three patients: diastolic 80, BMI 35, risk 1.81, predicted 1.55, error minus 0.26; diastolic 80, BMI 25, risk 1.22, predicted 1.85, error plus 0.63; diastolic 100, BMI 30, risk 1.71, predicted 1.10, error minus 0.61. Each error times its diastolic value adds to minus 31.4, so the fit part of the step is plus 0.2093. New weight with no penalty: minus 0.03 plus 0.2093, 0.1793. Ridge: minus 0.03 times 0.9 plus 0.2093, 0.1823. Lasso: minus 0.03 plus 0.1 plus 0.2093, 0.2793.">
  <text class="fig-note" x="38" y="16" text-anchor="middle">diastolic</text>
  <text class="fig-note" x="96" y="16" text-anchor="middle">BMI</text>
  <text class="fig-note" x="146" y="16" text-anchor="middle">risk</text>
  <text class="fig-note" x="206" y="16" text-anchor="middle">predicted</text>
  <text class="fig-note" x="268" y="16" text-anchor="middle">error</text>
  <path class="fig-line" d="M8 24 H292"/>
  <text class="fig-note" x="38" y="42" text-anchor="middle">80</text>
  <text class="fig-note" x="96" y="42" text-anchor="middle">35</text>
  <text class="fig-note" x="146" y="42" text-anchor="middle">1.81</text>
  <text class="fig-note" x="206" y="42" text-anchor="middle">1.55</text>
  <text class="fig-text" x="268" y="42" text-anchor="middle">−0.26</text>
  <text class="fig-note" x="38" y="60" text-anchor="middle">80</text>
  <text class="fig-note" x="96" y="60" text-anchor="middle">25</text>
  <text class="fig-note" x="146" y="60" text-anchor="middle">1.22</text>
  <text class="fig-note" x="206" y="60" text-anchor="middle">1.85</text>
  <text class="fig-text" x="268" y="60" text-anchor="middle">+0.63</text>
  <text class="fig-note" x="38" y="78" text-anchor="middle">100</text>
  <text class="fig-note" x="96" y="78" text-anchor="middle">30</text>
  <text class="fig-note" x="146" y="78" text-anchor="middle">1.71</text>
  <text class="fig-note" x="206" y="78" text-anchor="middle">1.10</text>
  <text class="fig-text" x="268" y="78" text-anchor="middle">−0.61</text>
  <path class="fig-line" d="M8 88 H292"/>
  <text class="fig-note" x="8" y="108">error × diastolic, added</text>
  <text class="fig-text" x="292" y="108" text-anchor="end">−31.4</text>
  <text class="fig-note" x="8" y="126">fit part: 0.02 / 3 × 31.4</text>
  <text class="fig-text" x="292" y="126" text-anchor="end">+0.2093</text>
  <path class="fig-line" d="M8 136 H292"/>
  <text class="fig-note" x="8" y="156">none: −0.03 + 0.2093</text>
  <text class="fig-text" x="292" y="156" text-anchor="end">0.1793</text>
  <text class="fig-note" x="8" y="174">ridge: −0.03 × 0.9 + 0.2093</text>
  <text class="fig-text" x="292" y="174" text-anchor="end">0.1823</text>
  <text class="fig-note" x="8" y="192">lasso: −0.03 + 0.1 + 0.2093</text>
  <text class="fig-text" x="292" y="192" text-anchor="end">0.2793</text>
</svg>
```

```html figure=genes
<svg viewBox="0 0 300 66" role="img" aria-label="Fifteen genes in a row. Genes 1 to 6 and 11 to 13 are filled: lasso kept a weight on them. Genes 7 to 10, 14 and 15 are outlines: their weights are 0.">
  <style>.genes-on { fill: var(--accent); fill-opacity: 0.6; stroke: var(--accent); } .genes-off { fill: none; stroke: var(--muted); }</style>
  <g data-count="15">
    <rect data-item class="genes-on" x="8" y="26" width="16" height="16"/>
    <rect data-item class="genes-on" x="27" y="26" width="16" height="16"/>
    <rect data-item class="genes-on" x="46" y="26" width="16" height="16"/>
    <rect data-item class="genes-on" x="65" y="26" width="16" height="16"/>
    <rect data-item class="genes-on" x="84" y="26" width="16" height="16"/>
    <rect data-item class="genes-on" x="103" y="26" width="16" height="16"/>
    <rect data-item class="genes-off" x="122" y="26" width="16" height="16"/>
    <rect data-item class="genes-off" x="141" y="26" width="16" height="16"/>
    <rect data-item class="genes-off" x="160" y="26" width="16" height="16"/>
    <rect data-item class="genes-off" x="179" y="26" width="16" height="16"/>
    <rect data-item class="genes-on" x="198" y="26" width="16" height="16"/>
    <rect data-item class="genes-on" x="217" y="26" width="16" height="16"/>
    <rect data-item class="genes-on" x="236" y="26" width="16" height="16"/>
    <rect data-item class="genes-off" x="255" y="26" width="16" height="16"/>
    <rect data-item class="genes-off" x="274" y="26" width="16" height="16"/>
  </g>
  <text class="fig-note" x="16" y="58" text-anchor="middle">1</text>
  <text class="fig-note" x="35" y="58" text-anchor="middle">2</text>
  <text class="fig-note" x="54" y="58" text-anchor="middle">3</text>
  <text class="fig-note" x="73" y="58" text-anchor="middle">4</text>
  <text class="fig-note" x="92" y="58" text-anchor="middle">5</text>
  <text class="fig-note" x="111" y="58" text-anchor="middle">6</text>
  <text class="fig-note" x="130" y="58" text-anchor="middle">7</text>
  <text class="fig-note" x="149" y="58" text-anchor="middle">8</text>
  <text class="fig-note" x="168" y="58" text-anchor="middle">9</text>
  <text class="fig-note" x="187" y="58" text-anchor="middle">10</text>
  <text class="fig-note" x="206" y="58" text-anchor="middle">11</text>
  <text class="fig-note" x="225" y="58" text-anchor="middle">12</text>
  <text class="fig-note" x="244" y="58" text-anchor="middle">13</text>
  <text class="fig-note" x="263" y="58" text-anchor="middle">14</text>
  <text class="fig-note" x="282" y="58" text-anchor="middle">15</text>
  <text class="fig-text" x="63.5" y="18" text-anchor="middle">kept</text>
  <text class="fig-note" x="158.5" y="18" text-anchor="middle">weight 0</text>
  <text class="fig-text" x="225" y="18" text-anchor="middle">kept</text>
  <text class="fig-note" x="272.5" y="18" text-anchor="middle">0</text>
</svg>
```

```html figure=lam
<svg viewBox="0 0 300 196" role="img" aria-label="Mean squared error against the strength of the lasso penalty, from 0 to 3, for the delivery model. On the four training rows the error only rises: 1, 3, 6 and 11 at strengths 0, 1, 2 and 3. On the four held-back rows it falls from 3 at strength 0 to its lowest, 1, at strength 1, then rises to 2 and 5.">
  <style>.lam-train { stroke-dasharray: 5 4; } .lam-tdot { fill: var(--muted); } .lam-vdot { fill: var(--accent); } .lam-min { fill: var(--accent); stroke: var(--fg); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M38 160 H232 M44 160 V26"/>
  <path class="fig-line" d="M44 160 V164"/>
  <text class="fig-note" x="44" y="176" text-anchor="middle">0</text>
  <path class="fig-line" d="M102 160 V164"/>
  <text class="fig-note" x="102" y="176" text-anchor="middle">1</text>
  <path class="fig-line" d="M160 160 V164"/>
  <text class="fig-note" x="160" y="176" text-anchor="middle">2</text>
  <path class="fig-line" d="M218 160 V164"/>
  <text class="fig-note" x="218" y="176" text-anchor="middle">3</text>
  <path class="fig-line" d="M40 105 H44"/>
  <text class="fig-note" x="36" y="109" text-anchor="end">5</text>
  <path class="fig-line" d="M40 50 H44"/>
  <text class="fig-note" x="36" y="54" text-anchor="end">10</text>
  <text class="fig-note" x="36" y="164" text-anchor="end">0</text>
  <text class="fig-note" x="50" y="22">mean squared error</text>
  <text class="fig-note" x="232" y="190" text-anchor="end">strength</text>
  <path class="fig-line lam-train" d="M44 149 L46.9 148.9 L49.8 148.8 L52.7 148.5 L55.6 148.1 L58.5 147.6 L61.4 147 L64.3 146.3 L67.2 145.5 L70.1 144.5 L73 143.5 L75.9 142.3 L78.8 141.1 L81.7 139.7 L84.6 138.2 L87.5 136.6 L90.4 134.9 L93.3 133.1 L96.2 131.2 L99.1 129.1 L102 127 L104.9 125.9 L107.8 124.7 L110.7 123.5 L113.6 122.2 L116.5 120.8 L119.4 119.4 L122.3 118 L125.2 116.4 L128.1 114.9 L131 113.2 L133.9 111.6 L136.8 109.8 L139.7 108.1 L142.6 106.2 L145.5 104.3 L148.4 102.4 L151.3 100.4 L154.2 98.3 L157.1 96.2 L160 94 L162.9 91.8 L165.8 89.5 L168.7 87.2 L171.6 84.8 L174.5 82.3 L177.4 79.8 L180.3 77.3 L183.2 74.6 L186.1 72 L189 69.2 L191.9 66.5 L194.8 63.6 L197.7 60.8 L200.6 57.8 L203.5 54.8 L206.4 51.8 L209.3 48.7 L212.2 45.5 L215.1 42.3 L218 39"/>
  <path class="fig-line fig-focus" d="M44 127 L46.9 129.1 L49.8 131.2 L52.7 133.1 L55.6 134.9 L58.5 136.6 L61.4 138.2 L64.3 139.7 L67.2 141.1 L70.1 142.3 L73 143.5 L75.9 144.5 L78.8 145.5 L81.7 146.3 L84.6 147 L87.5 147.6 L90.4 148.1 L93.3 148.5 L96.2 148.8 L99.1 148.9 L102 149 L104.9 149 L107.8 148.9 L110.7 148.8 L113.6 148.6 L116.5 148.3 L119.4 148 L122.3 147.7 L125.2 147.2 L128.1 146.8 L131 146.2 L133.9 145.7 L136.8 145 L139.7 144.4 L142.6 143.6 L145.5 142.8 L148.4 142 L151.3 141.1 L154.2 140.1 L157.1 139.1 L160 138 L162.9 136.9 L165.8 135.7 L168.7 134.5 L171.6 133.2 L174.5 131.8 L177.4 130.4 L180.3 129 L183.2 127.4 L186.1 125.9 L189 124.2 L191.9 122.6 L194.8 120.8 L197.7 119.1 L200.6 117.2 L203.5 115.3 L206.4 113.4 L209.3 111.4 L212.2 109.3 L215.1 107.2 L218 105"/>
  <circle class="lam-tdot" cx="44" cy="149" r="3"/>
  <circle class="lam-vdot" cx="44" cy="127" r="3"/>
  <circle class="lam-tdot" cx="102" cy="127" r="3"/>
  <circle class="lam-min" cx="102" cy="149" r="4.5"/>
  <circle class="lam-tdot" cx="160" cy="94" r="3"/>
  <circle class="lam-vdot" cx="160" cy="138" r="3"/>
  <circle class="lam-tdot" cx="218" cy="39" r="3"/>
  <circle class="lam-vdot" cx="218" cy="105" r="3"/>
  <text class="fig-note" x="226" y="43">training</text>
  <text class="fig-text" x="226" y="109">held back</text>
  <text class="fig-note" x="52" y="123">3</text>
  <text class="fig-note" x="160" y="154" text-anchor="middle">2</text>
  <text class="fig-note" x="210" y="109" text-anchor="end">5</text>
  <text class="fig-note" x="152" y="96" text-anchor="end">6</text>
  <text class="fig-note" x="210" y="45" text-anchor="end">11</text>
</svg>
```
