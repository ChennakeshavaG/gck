## Figures

```html figure=parts
<svg viewBox="0 0 300 160" role="img" aria-label="The formula P of H given E equals P of E given H times P of H, over P of E, with each part boxed and named. The posterior, P of H given E, is the belief after E; the likelihood, P of E given H, is the chance of E if H is true; the prior, P of H, is the belief before E; the evidence, P of E, is the same for every H.">
  <style>.parts-on { fill: var(--accent); } .parts-onnum { fill: var(--bg); } .parts-bar { stroke: var(--fg); stroke-width: 1.5; fill: none; }</style>
  <text class="fig-text" x="176" y="28" text-anchor="end">likelihood</text>
  <text class="fig-note" x="176" y="42" text-anchor="end">E if H is true</text>
  <text class="fig-text" x="188" y="28">prior</text>
  <text class="fig-note" x="188" y="42">before E</text>
  <rect class="fig-box" x="112" y="50" width="64" height="24" rx="3"/>
  <text class="fig-text" x="144" y="66" text-anchor="middle">P(E | H)</text>
  <rect class="fig-box" x="188" y="50" width="44" height="24" rx="3"/>
  <text class="fig-text" x="210" y="66" text-anchor="middle">P(H)</text>
  <path class="parts-bar" d="M108 86 H236"/>
  <rect class="parts-on" x="16" y="74" width="64" height="24" rx="3"/>
  <text class="fig-text parts-onnum" x="48" y="90" text-anchor="middle">P(H | E)</text>
  <text class="fig-text" x="94" y="90" text-anchor="middle">=</text>
  <rect class="fig-box" x="150" y="98" width="44" height="24" rx="3"/>
  <text class="fig-text" x="172" y="114" text-anchor="middle">P(E)</text>
  <text class="fig-text" x="48" y="114" text-anchor="middle">posterior</text>
  <text class="fig-note" x="48" y="128" text-anchor="middle">after E</text>
  <text class="fig-text" x="172" y="138" text-anchor="middle">evidence</text>
  <text class="fig-note" x="172" y="152" text-anchor="middle">same for every H</text>
</svg>
```

```html figure=rowcol
<svg viewBox="0 0 300 270" role="img" aria-label="A table of 1,000 sick children drawn twice. Flu: 72 with a rash, 900 in all. Measles: 95 with a rash, 100 in all. In all, 167 have a rash. Top, the likelihoods as shares of rows: 72 of 900 is 0.08 and 95 of 100 is 0.95. Bottom, the posteriors as shares of the rash column: 72 of 167 is 0.431 and 95 of 167 is 0.569.">
  <style>.rowcol-on { fill: var(--accent); } .rowcol-onnum { fill: var(--bg); } .rowcol-out { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="14">likelihood: a share of a row</text>
  <text class="fig-note" x="122" y="38" text-anchor="middle">rash</text>
  <text class="fig-note" x="192" y="38" text-anchor="middle">total</text>
  <path class="fig-line" d="M8 44 H228"/>
  <rect class="rowcol-on" x="94" y="47" width="56" height="15" rx="3"/>
  <rect class="rowcol-on" x="94" y="67" width="56" height="15" rx="3"/>
  <rect class="rowcol-out" x="4" y="45" width="224" height="18" rx="3"/>
  <rect class="rowcol-out" x="4" y="66" width="224" height="18" rx="3"/>
  <text class="fig-note" x="12" y="58">flu</text>
  <text class="fig-text rowcol-onnum" x="122" y="58" text-anchor="middle">72</text>
  <text class="fig-text" x="192" y="58" text-anchor="middle">900</text>
  <text class="fig-note" x="12" y="79">measles</text>
  <text class="fig-text rowcol-onnum" x="122" y="79" text-anchor="middle">95</text>
  <text class="fig-text" x="192" y="79" text-anchor="middle">100</text>
  <path class="fig-line" d="M8 88 H228"/>
  <text class="fig-note" x="122" y="102" text-anchor="middle">167</text>
  <text class="fig-note" x="192" y="102" text-anchor="middle">1,000</text>
  <text class="fig-text" x="8" y="124">72/900 = 0.08</text>
  <text class="fig-text" x="150" y="124">95/100 = 0.95</text>
  <text class="fig-text" x="8" y="150">posterior: a share of a column</text>
  <text class="fig-note" x="122" y="174" text-anchor="middle">rash</text>
  <text class="fig-note" x="192" y="174" text-anchor="middle">total</text>
  <path class="fig-line" d="M8 180 H228"/>
  <rect class="rowcol-on" x="94" y="183" width="56" height="15" rx="3"/>
  <rect class="rowcol-on" x="94" y="203" width="56" height="15" rx="3"/>
  <text class="fig-note" x="12" y="194">flu</text>
  <text class="fig-text rowcol-onnum" x="122" y="194" text-anchor="middle">72</text>
  <text class="fig-note" x="192" y="194" text-anchor="middle">900</text>
  <text class="fig-note" x="12" y="215">measles</text>
  <text class="fig-text rowcol-onnum" x="122" y="215" text-anchor="middle">95</text>
  <text class="fig-note" x="192" y="215" text-anchor="middle">100</text>
  <path class="fig-line" d="M8 224 H228"/>
  <text class="fig-text" x="122" y="238" text-anchor="middle">167</text>
  <text class="fig-note" x="192" y="238" text-anchor="middle">1,000</text>
  <rect class="rowcol-out" x="91" y="181" width="62" height="63" rx="3"/>
  <text class="fig-text" x="8" y="264">72/167 = 0.431</text>
  <text class="fig-text" x="150" y="264">95/167 = 0.569</text>
</svg>
```

```html figure=emails
<svg viewBox="0 0 300 166" role="img" aria-label="100 squares, each standing for 10 emails. 30 squares are spam, and 24 of them are filled because those emails contain offer. 70 squares are not spam, and 7 of them are filled. Of the 31 filled squares, 24 are spam, so P(spam given offer) is 24 of 31.">
  <style>.emails-on { fill: var(--accent); } .emails-off { fill: var(--surface); stroke: var(--muted); }</style>
  <text class="fig-note" x="8" y="12">filled: contains offer</text>
  <text class="fig-text" x="53" y="28" text-anchor="middle">spam 30</text>
  <text class="fig-text" x="193" y="28" text-anchor="middle">not spam 70</text>
  <g data-count="100"><rect class="emails-on" x="15" y="36" width="11" height="11" data-item/><rect class="emails-on" x="15" y="49" width="11" height="11" data-item/><rect class="emails-on" x="15" y="62" width="11" height="11" data-item/><rect class="emails-on" x="15" y="75" width="11" height="11" data-item/><rect class="emails-on" x="15" y="88" width="11" height="11" data-item/><rect class="emails-on" x="28" y="36" width="11" height="11" data-item/><rect class="emails-on" x="28" y="49" width="11" height="11" data-item/><rect class="emails-on" x="28" y="62" width="11" height="11" data-item/><rect class="emails-on" x="28" y="75" width="11" height="11" data-item/><rect class="emails-on" x="28" y="88" width="11" height="11" data-item/><rect class="emails-on" x="41" y="36" width="11" height="11" data-item/><rect class="emails-on" x="41" y="49" width="11" height="11" data-item/><rect class="emails-on" x="41" y="62" width="11" height="11" data-item/><rect class="emails-on" x="41" y="75" width="11" height="11" data-item/><rect class="emails-on" x="41" y="88" width="11" height="11" data-item/><rect class="emails-on" x="54" y="36" width="11" height="11" data-item/><rect class="emails-on" x="54" y="49" width="11" height="11" data-item/><rect class="emails-on" x="54" y="62" width="11" height="11" data-item/><rect class="emails-on" x="54" y="75" width="11" height="11" data-item/><rect class="emails-on" x="54" y="88" width="11" height="11" data-item/><rect class="emails-on" x="67" y="36" width="11" height="11" data-item/><rect class="emails-on" x="67" y="49" width="11" height="11" data-item/><rect class="emails-on" x="67" y="62" width="11" height="11" data-item/><rect class="emails-on" x="67" y="75" width="11" height="11" data-item/><rect class="emails-off" x="67" y="88" width="11" height="11" data-item/><rect class="emails-off" x="80" y="36" width="11" height="11" data-item/><rect class="emails-off" x="80" y="49" width="11" height="11" data-item/><rect class="emails-off" x="80" y="62" width="11" height="11" data-item/><rect class="emails-off" x="80" y="75" width="11" height="11" data-item/><rect class="emails-off" x="80" y="88" width="11" height="11" data-item/><rect class="emails-on" x="103" y="36" width="11" height="11" data-item/><rect class="emails-on" x="103" y="49" width="11" height="11" data-item/><rect class="emails-on" x="103" y="62" width="11" height="11" data-item/><rect class="emails-on" x="103" y="75" width="11" height="11" data-item/><rect class="emails-on" x="103" y="88" width="11" height="11" data-item/><rect class="emails-on" x="116" y="36" width="11" height="11" data-item/><rect class="emails-on" x="116" y="49" width="11" height="11" data-item/><rect class="emails-off" x="116" y="62" width="11" height="11" data-item/><rect class="emails-off" x="116" y="75" width="11" height="11" data-item/><rect class="emails-off" x="116" y="88" width="11" height="11" data-item/><rect class="emails-off" x="129" y="36" width="11" height="11" data-item/><rect class="emails-off" x="129" y="49" width="11" height="11" data-item/><rect class="emails-off" x="129" y="62" width="11" height="11" data-item/><rect class="emails-off" x="129" y="75" width="11" height="11" data-item/><rect class="emails-off" x="129" y="88" width="11" height="11" data-item/><rect class="emails-off" x="142" y="36" width="11" height="11" data-item/><rect class="emails-off" x="142" y="49" width="11" height="11" data-item/><rect class="emails-off" x="142" y="62" width="11" height="11" data-item/><rect class="emails-off" x="142" y="75" width="11" height="11" data-item/><rect class="emails-off" x="142" y="88" width="11" height="11" data-item/><rect class="emails-off" x="155" y="36" width="11" height="11" data-item/><rect class="emails-off" x="155" y="49" width="11" height="11" data-item/><rect class="emails-off" x="155" y="62" width="11" height="11" data-item/><rect class="emails-off" x="155" y="75" width="11" height="11" data-item/><rect class="emails-off" x="155" y="88" width="11" height="11" data-item/><rect class="emails-off" x="168" y="36" width="11" height="11" data-item/><rect class="emails-off" x="168" y="49" width="11" height="11" data-item/><rect class="emails-off" x="168" y="62" width="11" height="11" data-item/><rect class="emails-off" x="168" y="75" width="11" height="11" data-item/><rect class="emails-off" x="168" y="88" width="11" height="11" data-item/><rect class="emails-off" x="181" y="36" width="11" height="11" data-item/><rect class="emails-off" x="181" y="49" width="11" height="11" data-item/><rect class="emails-off" x="181" y="62" width="11" height="11" data-item/><rect class="emails-off" x="181" y="75" width="11" height="11" data-item/><rect class="emails-off" x="181" y="88" width="11" height="11" data-item/><rect class="emails-off" x="194" y="36" width="11" height="11" data-item/><rect class="emails-off" x="194" y="49" width="11" height="11" data-item/><rect class="emails-off" x="194" y="62" width="11" height="11" data-item/><rect class="emails-off" x="194" y="75" width="11" height="11" data-item/><rect class="emails-off" x="194" y="88" width="11" height="11" data-item/><rect class="emails-off" x="207" y="36" width="11" height="11" data-item/><rect class="emails-off" x="207" y="49" width="11" height="11" data-item/><rect class="emails-off" x="207" y="62" width="11" height="11" data-item/><rect class="emails-off" x="207" y="75" width="11" height="11" data-item/><rect class="emails-off" x="207" y="88" width="11" height="11" data-item/><rect class="emails-off" x="220" y="36" width="11" height="11" data-item/><rect class="emails-off" x="220" y="49" width="11" height="11" data-item/><rect class="emails-off" x="220" y="62" width="11" height="11" data-item/><rect class="emails-off" x="220" y="75" width="11" height="11" data-item/><rect class="emails-off" x="220" y="88" width="11" height="11" data-item/><rect class="emails-off" x="233" y="36" width="11" height="11" data-item/><rect class="emails-off" x="233" y="49" width="11" height="11" data-item/><rect class="emails-off" x="233" y="62" width="11" height="11" data-item/><rect class="emails-off" x="233" y="75" width="11" height="11" data-item/><rect class="emails-off" x="233" y="88" width="11" height="11" data-item/><rect class="emails-off" x="246" y="36" width="11" height="11" data-item/><rect class="emails-off" x="246" y="49" width="11" height="11" data-item/><rect class="emails-off" x="246" y="62" width="11" height="11" data-item/><rect class="emails-off" x="246" y="75" width="11" height="11" data-item/><rect class="emails-off" x="246" y="88" width="11" height="11" data-item/><rect class="emails-off" x="259" y="36" width="11" height="11" data-item/><rect class="emails-off" x="259" y="49" width="11" height="11" data-item/><rect class="emails-off" x="259" y="62" width="11" height="11" data-item/><rect class="emails-off" x="259" y="75" width="11" height="11" data-item/><rect class="emails-off" x="259" y="88" width="11" height="11" data-item/><rect class="emails-off" x="272" y="36" width="11" height="11" data-item/><rect class="emails-off" x="272" y="49" width="11" height="11" data-item/><rect class="emails-off" x="272" y="62" width="11" height="11" data-item/><rect class="emails-off" x="272" y="75" width="11" height="11" data-item/><rect class="emails-off" x="272" y="88" width="11" height="11" data-item/></g>
  <text class="fig-note" x="53" y="116" text-anchor="middle">24 of 30</text>
  <text class="fig-note" x="193" y="116" text-anchor="middle">7 of 70</text>
  <text class="fig-text" x="8" y="140">with offer: 24 + 7 = 31</text>
  <text class="fig-text" x="8" y="158">spam among them: 24 of 31</text>
</svg>
```

```html figure=update
<svg viewBox="0 0 300 198" role="img" aria-label="Three bars, each of whole length 1. Prior: spam 0.3, not spam 0.7. Times the likelihoods 0.8 and 0.1: spam 0.24, not spam 0.07, together 0.31 of the bar. Divided by 0.31: spam 0.774, not spam 0.226, which fill the bar again.">
  <style>.update-frame { fill: none; stroke: var(--muted); stroke-dasharray: 3 3; } .update-spam { fill: var(--accent); } .update-ns { fill: var(--surface); stroke: var(--fg); } .update-onnum { fill: var(--bg); }</style>
  <text class="fig-text" x="8" y="14">1  prior</text>
  <rect class="update-frame" x="20" y="22" width="260" height="22"/>
  <rect class="update-spam" x="20" y="22" width="78" height="22" data-value="30" data-dim="w"/>
  <rect class="update-ns" x="98" y="22" width="182" height="22" data-value="70" data-dim="w"/>
  <text class="fig-text update-onnum" x="59" y="37" text-anchor="middle">spam 0.3</text>
  <text class="fig-note" x="189" y="37" text-anchor="middle">not spam 0.7</text>
  <text class="fig-text" x="8" y="66">2  times likelihood 0.8 and 0.1</text>
  <rect class="update-frame" x="20" y="74" width="260" height="22"/>
  <rect class="update-spam" x="20" y="74" width="62.4" height="22" data-value="24" data-dim="w"/>
  <rect class="update-ns" x="82.4" y="74" width="18.2" height="22" data-value="7" data-dim="w"/>
  <text class="fig-text update-onnum" x="51.2" y="89" text-anchor="middle">0.24</text>
  <text class="fig-note" x="107" y="89">0.07</text>
  <text class="fig-note" x="8" y="114">0.24 + 0.07 = 0.31 = P(offer)</text>
  <text class="fig-text" x="8" y="144">3  divide by 0.31</text>
  <rect class="update-frame" x="20" y="152" width="260" height="22"/>
  <rect class="update-spam" x="20" y="152" width="201.3" height="22" data-value="77.4" data-dim="w"/>
  <rect class="update-ns" x="221.3" y="152" width="58.7" height="22" data-value="22.6" data-dim="w"/>
  <text class="fig-text update-onnum" x="120.65" y="167" text-anchor="middle">spam 0.774</text>
  <text class="fig-note" x="250.65" y="167" text-anchor="middle">0.226</text>
  <text class="fig-note" x="8" y="192">0.774 + 0.226 = 1</text>
</svg>
```

```html figure=mapml
<svg viewBox="0 0 300 194" role="img" aria-label="Two blocks side by side for the two causes of a fire. A block's width is the prior and its height is the likelihood, so its area is likelihood times prior. Short circuit: width 0.8, height 0.30, area 0.24, the largest area, the MAP choice. Gas explosion: width 0.2, height 0.95, area 0.19, the tallest block, the maximum likelihood choice.">
  <style>.mapml-on { fill: var(--accent); } .mapml-off { fill: var(--surface); stroke: var(--fg); } .mapml-onnum { fill: var(--bg); }</style>
  <text class="fig-text" x="125.6" y="96" text-anchor="middle">short circuit</text>
  <text class="fig-note" x="125.6" y="111" text-anchor="middle">largest area: MAP</text>
  <rect class="mapml-on" x="36" y="120" width="179.2" height="30" data-value="30" data-dim="h"/>
  <text class="fig-text mapml-onnum" x="125.6" y="139" text-anchor="middle">0.30 x 0.8 = 0.24</text>
  <text class="fig-note" x="31" y="139" text-anchor="end">0.30</text>
  <text class="fig-text" x="290" y="31" text-anchor="end">gas explosion</text>
  <text class="fig-note" x="290" y="46" text-anchor="end">tallest: ML</text>
  <rect class="mapml-off" x="215.2" y="55" width="44.8" height="95" data-value="95" data-dim="h"/>
  <text class="fig-text" x="237.6" y="106.5" text-anchor="middle">0.19</text>
  <text class="fig-note" x="265" y="106.5">0.95</text>
  <text class="fig-note" x="125.6" y="166" text-anchor="middle">prior 0.8</text>
  <text class="fig-note" x="237.6" y="166" text-anchor="middle">0.2</text>
  <text class="fig-note" x="36" y="186">width: prior, height: likelihood</text>
</svg>
```
