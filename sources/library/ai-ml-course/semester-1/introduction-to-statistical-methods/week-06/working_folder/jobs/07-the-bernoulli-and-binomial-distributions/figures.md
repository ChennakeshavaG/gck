## Figures

```html figure=eight
<svg viewBox="0 0 300 168" role="img" aria-label="The 8 strings of three trials, grouped by successes. 0 successes: 1 string of chance .064. 1 success: 3 strings of .096, together .288. 2 successes: 3 strings of .144, together .432. 3 successes: 1 string of .216.">
  <style>.eight-yes { fill: var(--accent); stroke: var(--accent); } .eight-no { fill: none; stroke: var(--muted); }</style>
  <rect class="eight-no" x="78" y="60" width="12" height="12"/>
  <rect class="eight-no" x="92" y="60" width="12" height="12"/>
  <rect class="eight-no" x="106" y="60" width="12" height="12"/>
  <rect class="eight-yes" x="134" y="60" width="12" height="12"/>
  <rect class="eight-no" x="148" y="60" width="12" height="12"/>
  <rect class="eight-no" x="162" y="60" width="12" height="12"/>
  <rect class="eight-no" x="134" y="38" width="12" height="12"/>
  <rect class="eight-yes" x="148" y="38" width="12" height="12"/>
  <rect class="eight-no" x="162" y="38" width="12" height="12"/>
  <rect class="eight-no" x="134" y="16" width="12" height="12"/>
  <rect class="eight-no" x="148" y="16" width="12" height="12"/>
  <rect class="eight-yes" x="162" y="16" width="12" height="12"/>
  <rect class="eight-yes" x="190" y="60" width="12" height="12"/>
  <rect class="eight-yes" x="204" y="60" width="12" height="12"/>
  <rect class="eight-no" x="218" y="60" width="12" height="12"/>
  <rect class="eight-yes" x="190" y="38" width="12" height="12"/>
  <rect class="eight-no" x="204" y="38" width="12" height="12"/>
  <rect class="eight-yes" x="218" y="38" width="12" height="12"/>
  <rect class="eight-no" x="190" y="16" width="12" height="12"/>
  <rect class="eight-yes" x="204" y="16" width="12" height="12"/>
  <rect class="eight-yes" x="218" y="16" width="12" height="12"/>
  <rect class="eight-yes" x="246" y="60" width="12" height="12"/>
  <rect class="eight-yes" x="260" y="60" width="12" height="12"/>
  <rect class="eight-yes" x="274" y="60" width="12" height="12"/>
  <line class="fig-line" x1="70" y1="80" x2="292" y2="80"/>
  <text class="fig-note" x="6" y="98">successes</text>
  <text class="fig-note" x="6" y="118">strings</text>
  <text class="fig-note" x="6" y="138">each</text>
  <text class="fig-note" x="6" y="158">together</text>
  <text class="fig-note" x="98" y="98" text-anchor="middle">0</text>
  <text class="fig-note" x="98" y="118" text-anchor="middle">1</text>
  <text class="fig-note" x="98" y="138" text-anchor="middle">.064</text>
  <text class="fig-text" x="98" y="158" text-anchor="middle">.064</text>
  <text class="fig-note" x="154" y="98" text-anchor="middle">1</text>
  <text class="fig-note" x="154" y="118" text-anchor="middle">3</text>
  <text class="fig-note" x="154" y="138" text-anchor="middle">.096</text>
  <text class="fig-text" x="154" y="158" text-anchor="middle">.288</text>
  <text class="fig-note" x="210" y="98" text-anchor="middle">2</text>
  <text class="fig-note" x="210" y="118" text-anchor="middle">3</text>
  <text class="fig-note" x="210" y="138" text-anchor="middle">.144</text>
  <text class="fig-text" x="210" y="158" text-anchor="middle">.432</text>
  <text class="fig-note" x="266" y="98" text-anchor="middle">3</text>
  <text class="fig-note" x="266" y="118" text-anchor="middle">1</text>
  <text class="fig-note" x="266" y="138" text-anchor="middle">.216</text>
  <text class="fig-text" x="266" y="158" text-anchor="middle">.216</text>
</svg>
```

```html figure=shapes
<svg viewBox="0 0 300 326" role="img" aria-label="Binomial bars for n = 10 on one scale. With p = 0.1 they crowd near 0, mean 1. With p = 0.5 they are symmetric about 5. With p = 0.9 they are the mirror image of the first, mean 9.">
  <style>.shapes-bar { fill: var(--accent); fill-opacity: 0.55; stroke: var(--accent); } .shapes-mean { fill: none; stroke: var(--fg); stroke-width: 2; }</style>
  <rect class="shapes-bar" x="22" y="24.7" width="16" height="59.3"/>
  <rect class="shapes-bar" x="47" y="18.1" width="16" height="65.9"/>
  <rect class="shapes-bar" x="72" y="51.1" width="16" height="32.9"/>
  <rect class="shapes-bar" x="97" y="74.2" width="16" height="9.8"/>
  <rect class="shapes-bar" x="122" y="82.1" width="16" height="1.9"/>
  <line class="fig-line" x1="16" y1="84" x2="292" y2="84"/>
  <circle class="shapes-mean" cx="55" cy="93" r="4"/>
  <text class="fig-text" x="200" y="30" text-anchor="middle">p = 0.1</text>
  <text class="fig-note" x="200" y="46" text-anchor="middle">mean 1</text>
  <rect class="shapes-bar" x="47" y="180.3" width="16" height="1.7"/>
  <rect class="shapes-bar" x="72" y="174.5" width="16" height="7.5"/>
  <rect class="shapes-bar" x="97" y="162.1" width="16" height="19.9"/>
  <rect class="shapes-bar" x="122" y="147.1" width="16" height="34.9"/>
  <rect class="shapes-bar" x="147" y="140.2" width="16" height="41.8"/>
  <rect class="shapes-bar" x="172" y="147.1" width="16" height="34.9"/>
  <rect class="shapes-bar" x="197" y="162.1" width="16" height="19.9"/>
  <rect class="shapes-bar" x="222" y="174.5" width="16" height="7.5"/>
  <rect class="shapes-bar" x="247" y="180.3" width="16" height="1.7"/>
  <line class="fig-line" x1="16" y1="182" x2="292" y2="182"/>
  <circle class="shapes-mean" cx="155" cy="191" r="4"/>
  <text class="fig-text" x="60" y="128" text-anchor="middle">p = 0.5</text>
  <text class="fig-note" x="60" y="144" text-anchor="middle">mean 5</text>
  <rect class="shapes-bar" x="172" y="278.1" width="16" height="1.9"/>
  <rect class="shapes-bar" x="197" y="270.2" width="16" height="9.8"/>
  <rect class="shapes-bar" x="222" y="247.1" width="16" height="32.9"/>
  <rect class="shapes-bar" x="247" y="214.1" width="16" height="65.9"/>
  <rect class="shapes-bar" x="272" y="220.7" width="16" height="59.3"/>
  <line class="fig-line" x1="16" y1="280" x2="292" y2="280"/>
  <circle class="shapes-mean" cx="255" cy="289" r="4"/>
  <text class="fig-text" x="60" y="226" text-anchor="middle">p = 0.9</text>
  <text class="fig-note" x="60" y="242" text-anchor="middle">mean 9</text>
  <text class="fig-note" x="30" y="302" text-anchor="middle">0</text>
  <text class="fig-note" x="155" y="302" text-anchor="middle">5</text>
  <text class="fig-note" x="280" y="302" text-anchor="middle">10</text>
  <text class="fig-note" x="155" y="318" text-anchor="middle">successes out of 10</text>
</svg>
```

```html figure=pq
<svg viewBox="0 0 300 184" role="img" aria-label="The variance pq drawn against p. It is 0 at p = 0 and p = 1, 0.09 at p = 0.1 and p = 0.9, and largest, 0.25, at p = 0.5.">
  <style>.pq-curve { fill: none; stroke: var(--accent); stroke-width: 2; } .pq-point { fill: var(--accent); } .pq-drop { stroke: var(--muted); stroke-dasharray: 3 3; }</style>
  <line class="fig-line" x1="40" y1="140" x2="284" y2="140"/>
  <path class="pq-curve" d="M40 140 L45.8 129.3 L51.6 119.1 L57.4 109.5 L63.2 100.4 L69 91.9 L74.8 83.9 L80.6 76.5 L86.4 69.6 L92.2 63.3 L98 57.5 L103.8 52.3 L109.6 47.6 L115.4 43.5 L121.2 39.9 L127 36.9 L132.8 34.4 L138.6 32.5 L144.4 31.1 L150.2 30.3 L156 30 L161.8 30.3 L167.6 31.1 L173.4 32.5 L179.2 34.4 L185 36.9 L190.8 39.9 L196.6 43.5 L202.4 47.6 L208.2 52.3 L214 57.5 L219.8 63.3 L225.6 69.6 L231.4 76.5 L237.2 83.9 L243 91.9 L248.8 100.4 L254.6 109.5 L260.4 119.1 L266.2 129.3 L272 140"/>
  <line class="pq-drop" x1="156.0" y1="35.0" x2="156.0" y2="140"/>
  <circle class="pq-point" cx="63.2" cy="100.4" r="4"/>
  <circle class="pq-point" cx="156" cy="30" r="4"/>
  <circle class="pq-point" cx="248.8" cy="100.4" r="4"/>
  <text class="fig-text" x="156" y="18" text-anchor="middle">largest, 0.25</text>
  <text class="fig-note" x="75.2" y="108.4">0.09</text>
  <text class="fig-note" x="236.8" y="108.4" text-anchor="end">0.09</text>
  <text class="fig-note" x="40" y="157" text-anchor="middle">0</text>
  <text class="fig-note" x="63.2" y="157" text-anchor="middle">0.1</text>
  <text class="fig-note" x="156" y="157" text-anchor="middle">0.5</text>
  <text class="fig-note" x="248.8" y="157" text-anchor="middle">0.9</text>
  <text class="fig-note" x="272" y="157" text-anchor="middle">1</text>
  <text class="fig-note" x="156" y="175" text-anchor="middle">p, chance of success</text>
  <text class="fig-note" x="6" y="60">pq</text>
</svg>
```

```html figure=water
<svg viewBox="0 0 300 208" role="img" aria-label="Binomial bars for n = 10 and p = 0.6. The bars for 0, 1 and 2 are almost flat and add to 0.0123. The bars from 3 to 10 add to 0.9877. The tallest is .251 at 6.">
  <style>.water-few { fill: var(--muted); stroke: var(--muted); } .water-many { fill: var(--accent); fill-opacity: 0.55; stroke: var(--accent); }</style>
  <rect class="water-few" x="22" y="139.4" width="16" height="0.6"/>
  <text class="fig-note" x="30" y="155" text-anchor="middle">0</text>
  <rect class="water-few" x="47" y="139.3" width="16" height="0.7"/>
  <text class="fig-note" x="55" y="155" text-anchor="middle">1</text>
  <rect class="water-few" x="72" y="135.3" width="16" height="4.7"/>
  <text class="fig-note" x="80" y="155" text-anchor="middle">2</text>
  <rect class="water-many" x="97" y="121.3" width="16" height="18.7"/>
  <text class="fig-note" x="105" y="155" text-anchor="middle">3</text>
  <rect class="water-many" x="122" y="91" width="16" height="49"/>
  <text class="fig-note" x="130" y="155" text-anchor="middle">4</text>
  <rect class="water-many" x="147" y="51.7" width="16" height="88.3"/>
  <text class="fig-note" x="155" y="155" text-anchor="middle">5</text>
  <rect class="water-many" x="172" y="29.6" width="16" height="110.4"/>
  <text class="fig-note" x="180" y="155" text-anchor="middle">6</text>
  <rect class="water-many" x="197" y="45.4" width="16" height="94.6"/>
  <text class="fig-note" x="205" y="155" text-anchor="middle">7</text>
  <rect class="water-many" x="222" y="86.8" width="16" height="53.2"/>
  <text class="fig-note" x="230" y="155" text-anchor="middle">8</text>
  <rect class="water-many" x="247" y="122.3" width="16" height="17.7"/>
  <text class="fig-note" x="255" y="155" text-anchor="middle">9</text>
  <rect class="water-many" x="272" y="137.3" width="16" height="2.7"/>
  <text class="fig-note" x="280" y="155" text-anchor="middle">10</text>
  <line class="fig-line" x1="16" y1="140" x2="292" y2="140"/>
  <path class="fig-line" d="M20 162 V168 H90 V162"/>
  <path class="fig-line" d="M95 162 V168 H290 V162"/>
  <text class="fig-text" x="55" y="184" text-anchor="middle">at most 2</text>
  <text class="fig-text" x="55" y="200" text-anchor="middle">0.0123</text>
  <text class="fig-text" x="192.5" y="184" text-anchor="middle">at least 3</text>
  <text class="fig-text" x="192.5" y="200" text-anchor="middle">0.9877</text>
  <text class="fig-note" x="180" y="22" text-anchor="middle">.251</text>
</svg>
```
