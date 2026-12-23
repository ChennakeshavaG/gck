## Figures

```html figure=managers
<svg viewBox="0 0 300 250" role="img" aria-label="A probability tree. First branches: X becomes manager 4/9, Y 2/9, Z 1/3. Second branches: bonus or no bonus, with 3/10 and 7/10 under X, 1/2 and 1/2 under Y, 4/5 and 1/5 under Z. The six paths have probabilities 6/45, 14/45, 5/45, 5/45, 12/45 and 3/45, adding to 1. The three bonus paths, 6/45, 5/45 and 12/45, are set end to end in a bar of 23/45; X takes 6/23 of it, Y 5/23 and Z 12/23.">
  <style>.managers-on { fill: var(--muted); } .managers-acc { fill: var(--accent); } .managers-off { fill: none; stroke: var(--muted); } .managers-seg { fill: none; stroke: var(--muted); } .managers-hi { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); stroke-width: 1.5; } .managers-at { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">manager</text>
  <text class="fig-note" x="92" y="14">bonus?</text>
  <text class="fig-note" x="238" y="14">path</text>
  <path class="fig-line" d="M8 51 V155"/>
  <path class="fig-line" d="M8 51 H74"/>
  <text class="fig-note" x="41" y="47" text-anchor="middle">4/9</text>
  <text class="fig-text" x="78" y="55">X</text>
  <path class="fig-line" d="M87.6 51 H92 M92 40 V62"/>
  <path class="fig-line" d="M92 40 H162"/>
  <text class="fig-note" x="127" y="36" text-anchor="middle">3/10</text>
  <text class="fig-text" x="166" y="44">bonus</text>
  <rect class="managers-acc" x="226" y="36.5" width="7" height="7"/>
  <text class="fig-text" x="238" y="44">6/45</text>
  <path class="fig-line" d="M92 62 H162"/>
  <text class="fig-note" x="127" y="58" text-anchor="middle">7/10</text>
  <text class="fig-note" x="166" y="66">no bonus</text>
  <rect class="managers-off" x="226.5" y="59" width="6" height="6"/>
  <text class="fig-note" x="238" y="66">14/45</text>
  <path class="fig-line" d="M8 103 H74"/>
  <text class="fig-note" x="41" y="99" text-anchor="middle">2/9</text>
  <text class="fig-text" x="78" y="107">Y</text>
  <path class="fig-line" d="M87.6 103 H92 M92 92 V114"/>
  <path class="fig-line" d="M92 92 H162"/>
  <text class="fig-note" x="127" y="88" text-anchor="middle">1/2</text>
  <text class="fig-text" x="166" y="96">bonus</text>
  <rect class="managers-on" x="226" y="88.5" width="7" height="7"/>
  <text class="fig-text" x="238" y="96">5/45</text>
  <path class="fig-line" d="M92 114 H162"/>
  <text class="fig-note" x="127" y="110" text-anchor="middle">1/2</text>
  <text class="fig-note" x="166" y="118">no bonus</text>
  <rect class="managers-off" x="226.5" y="111" width="6" height="6"/>
  <text class="fig-note" x="238" y="118">5/45</text>
  <path class="fig-line" d="M8 155 H74"/>
  <text class="fig-note" x="41" y="151" text-anchor="middle">1/3</text>
  <text class="fig-text" x="78" y="159">Z</text>
  <path class="fig-line" d="M87.6 155 H92 M92 144 V166"/>
  <path class="fig-line" d="M92 144 H162"/>
  <text class="fig-note" x="127" y="140" text-anchor="middle">4/5</text>
  <text class="fig-text" x="166" y="148">bonus</text>
  <rect class="managers-on" x="226" y="140.5" width="7" height="7"/>
  <text class="fig-text" x="238" y="148">12/45</text>
  <path class="fig-line" d="M92 166 H162"/>
  <text class="fig-note" x="127" y="162" text-anchor="middle">1/5</text>
  <text class="fig-note" x="166" y="170">no bonus</text>
  <rect class="managers-off" x="226.5" y="163" width="6" height="6"/>
  <text class="fig-note" x="238" y="170">3/45</text>
  <text class="fig-note" x="8" y="196">bonus paths: 23/45 in all</text>
  <rect class="managers-hi" x="8" y="204" width="74.1" height="22"/>
  <text class="fig-text" x="45" y="219" text-anchor="middle">X 6/45</text>
  <text class="fig-text" x="45" y="240" text-anchor="middle">6/23</text>
  <rect class="managers-seg" x="82.1" y="204" width="61.7" height="22"/>
  <text class="fig-note" x="113" y="219" text-anchor="middle">Y 5/45</text>
  <text class="fig-note" x="113" y="240" text-anchor="middle">5/23</text>
  <rect class="managers-seg" x="143.8" y="204" width="148.2" height="22"/>
  <text class="fig-note" x="217.9" y="219" text-anchor="middle">Z 12/45</text>
  <text class="fig-note" x="217.9" y="240" text-anchor="middle">12/23</text>
</svg>
```

```html figure=appoint
<svg viewBox="0 0 300 204" role="img" aria-label="90 imagined appointments drawn as squares, ten to a row: 40 under X, 20 under Y, 30 under Z. Filled squares are appointments with a bonus: 12 under X, 10 under Y, 24 under Z, 46 in all. Of the 46 with a bonus, 12 are under X, so the share is 12/46 = 6/23.">
  <style>.appoint-on { fill: var(--muted); } .appoint-acc { fill: var(--accent); } .appoint-off { fill: none; stroke: var(--muted); } .appoint-seg { fill: none; stroke: var(--muted); } .appoint-hi { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); stroke-width: 1.5; } .appoint-at { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="21">X: 40</text>
  <text class="fig-text" x="197" y="21">12 bonus</text>
  <g data-count="40">
  <rect data-item class="appoint-acc" x="52" y="12" width="11" height="11"/>
  <rect data-item class="appoint-acc" x="66" y="12" width="11" height="11"/>
  <rect data-item class="appoint-acc" x="80" y="12" width="11" height="11"/>
  <rect data-item class="appoint-acc" x="94" y="12" width="11" height="11"/>
  <rect data-item class="appoint-acc" x="108" y="12" width="11" height="11"/>
  <rect data-item class="appoint-acc" x="122" y="12" width="11" height="11"/>
  <rect data-item class="appoint-acc" x="136" y="12" width="11" height="11"/>
  <rect data-item class="appoint-acc" x="150" y="12" width="11" height="11"/>
  <rect data-item class="appoint-acc" x="164" y="12" width="11" height="11"/>
  <rect data-item class="appoint-acc" x="178" y="12" width="11" height="11"/>
  <rect data-item class="appoint-acc" x="52" y="26" width="11" height="11"/>
  <rect data-item class="appoint-acc" x="66" y="26" width="11" height="11"/>
  <rect data-item class="appoint-off" x="80.5" y="26.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="94.5" y="26.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="108.5" y="26.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="122.5" y="26.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="136.5" y="26.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="150.5" y="26.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="164.5" y="26.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="178.5" y="26.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="52.5" y="40.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="66.5" y="40.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="80.5" y="40.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="94.5" y="40.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="108.5" y="40.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="122.5" y="40.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="136.5" y="40.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="150.5" y="40.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="164.5" y="40.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="178.5" y="40.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="52.5" y="54.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="66.5" y="54.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="80.5" y="54.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="94.5" y="54.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="108.5" y="54.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="122.5" y="54.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="136.5" y="54.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="150.5" y="54.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="164.5" y="54.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="178.5" y="54.5" width="10" height="10"/>
  </g>
  <text class="fig-text" x="8" y="85">Y: 20</text>
  <text class="fig-note" x="197" y="85">10 bonus</text>
  <g data-count="20">
  <rect data-item class="appoint-on" x="52" y="76" width="11" height="11"/>
  <rect data-item class="appoint-on" x="66" y="76" width="11" height="11"/>
  <rect data-item class="appoint-on" x="80" y="76" width="11" height="11"/>
  <rect data-item class="appoint-on" x="94" y="76" width="11" height="11"/>
  <rect data-item class="appoint-on" x="108" y="76" width="11" height="11"/>
  <rect data-item class="appoint-on" x="122" y="76" width="11" height="11"/>
  <rect data-item class="appoint-on" x="136" y="76" width="11" height="11"/>
  <rect data-item class="appoint-on" x="150" y="76" width="11" height="11"/>
  <rect data-item class="appoint-on" x="164" y="76" width="11" height="11"/>
  <rect data-item class="appoint-on" x="178" y="76" width="11" height="11"/>
  <rect data-item class="appoint-off" x="52.5" y="90.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="66.5" y="90.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="80.5" y="90.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="94.5" y="90.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="108.5" y="90.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="122.5" y="90.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="136.5" y="90.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="150.5" y="90.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="164.5" y="90.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="178.5" y="90.5" width="10" height="10"/>
  </g>
  <text class="fig-text" x="8" y="121">Z: 30</text>
  <text class="fig-note" x="197" y="121">24 bonus</text>
  <g data-count="30">
  <rect data-item class="appoint-on" x="52" y="112" width="11" height="11"/>
  <rect data-item class="appoint-on" x="66" y="112" width="11" height="11"/>
  <rect data-item class="appoint-on" x="80" y="112" width="11" height="11"/>
  <rect data-item class="appoint-on" x="94" y="112" width="11" height="11"/>
  <rect data-item class="appoint-on" x="108" y="112" width="11" height="11"/>
  <rect data-item class="appoint-on" x="122" y="112" width="11" height="11"/>
  <rect data-item class="appoint-on" x="136" y="112" width="11" height="11"/>
  <rect data-item class="appoint-on" x="150" y="112" width="11" height="11"/>
  <rect data-item class="appoint-on" x="164" y="112" width="11" height="11"/>
  <rect data-item class="appoint-on" x="178" y="112" width="11" height="11"/>
  <rect data-item class="appoint-on" x="52" y="126" width="11" height="11"/>
  <rect data-item class="appoint-on" x="66" y="126" width="11" height="11"/>
  <rect data-item class="appoint-on" x="80" y="126" width="11" height="11"/>
  <rect data-item class="appoint-on" x="94" y="126" width="11" height="11"/>
  <rect data-item class="appoint-on" x="108" y="126" width="11" height="11"/>
  <rect data-item class="appoint-on" x="122" y="126" width="11" height="11"/>
  <rect data-item class="appoint-on" x="136" y="126" width="11" height="11"/>
  <rect data-item class="appoint-on" x="150" y="126" width="11" height="11"/>
  <rect data-item class="appoint-on" x="164" y="126" width="11" height="11"/>
  <rect data-item class="appoint-on" x="178" y="126" width="11" height="11"/>
  <rect data-item class="appoint-on" x="52" y="140" width="11" height="11"/>
  <rect data-item class="appoint-on" x="66" y="140" width="11" height="11"/>
  <rect data-item class="appoint-on" x="80" y="140" width="11" height="11"/>
  <rect data-item class="appoint-on" x="94" y="140" width="11" height="11"/>
  <rect data-item class="appoint-off" x="108.5" y="140.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="122.5" y="140.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="136.5" y="140.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="150.5" y="140.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="164.5" y="140.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="178.5" y="140.5" width="10" height="10"/>
  </g>
  <text class="fig-note" x="8" y="176">bonus in all: 12 + 10 + 24 = 46</text>
  <text class="fig-text" x="8" y="194">under X: 12 of 46 = 6/23</text>
</svg>
```

```html figure=rash
<svg viewBox="0 0 300 198" role="img" aria-label="A probability tree for a sick child. First branches: flu 0.9, measles 0.1. Second branches: rash or no rash, with 0.08 and 0.92 under flu, 0.95 and 0.05 under measles. The four paths have probabilities 0.072, 0.828, 0.095 and 0.005, adding to 1. The two rash paths, 0.072 and 0.095, are set end to end in a bar of 0.167; flu takes 0.072 over 0.167, about 0.431, of it.">
  <style>.rash-on { fill: var(--muted); } .rash-acc { fill: var(--accent); } .rash-off { fill: none; stroke: var(--muted); } .rash-seg { fill: none; stroke: var(--muted); } .rash-hi { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); stroke-width: 1.5; } .rash-at { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">illness</text>
  <text class="fig-note" x="120" y="14">rash?</text>
  <text class="fig-note" x="248" y="14">path</text>
  <path class="fig-line" d="M8 51 V103"/>
  <path class="fig-line" d="M8 51 H63"/>
  <text class="fig-note" x="35.5" y="47" text-anchor="middle">0.9</text>
  <text class="fig-text" x="67" y="55">flu</text>
  <path class="fig-line" d="M89.8 51 H120 M120 40 V62"/>
  <path class="fig-line" d="M120 40 H179"/>
  <text class="fig-note" x="149.5" y="36" text-anchor="middle">0.08</text>
  <text class="fig-text" x="183" y="44">rash</text>
  <rect class="rash-acc" x="236" y="36.5" width="7" height="7"/>
  <text class="fig-text" x="248" y="44">0.072</text>
  <path class="fig-line" d="M120 62 H179"/>
  <text class="fig-note" x="149.5" y="58" text-anchor="middle">0.92</text>
  <text class="fig-note" x="183" y="66">no rash</text>
  <rect class="rash-off" x="236.5" y="59" width="6" height="6"/>
  <text class="fig-note" x="248" y="66">0.828</text>
  <path class="fig-line" d="M8 103 H63"/>
  <text class="fig-note" x="35.5" y="99" text-anchor="middle">0.1</text>
  <text class="fig-text" x="67" y="107">measles</text>
  <path class="fig-line" d="M116.2 103 H120 M120 92 V114"/>
  <path class="fig-line" d="M120 92 H179"/>
  <text class="fig-note" x="149.5" y="88" text-anchor="middle">0.95</text>
  <text class="fig-text" x="183" y="96">rash</text>
  <rect class="rash-on" x="236" y="88.5" width="7" height="7"/>
  <text class="fig-text" x="248" y="96">0.095</text>
  <path class="fig-line" d="M120 114 H179"/>
  <text class="fig-note" x="149.5" y="110" text-anchor="middle">0.05</text>
  <text class="fig-note" x="183" y="118">no rash</text>
  <rect class="rash-off" x="236.5" y="111" width="6" height="6"/>
  <text class="fig-note" x="248" y="118">0.005</text>
  <text class="fig-note" x="8" y="144">rash paths: 0.167 in all</text>
  <rect class="rash-hi" x="8" y="152" width="122.4" height="22"/>
  <text class="fig-text" x="69.2" y="167" text-anchor="middle">flu 0.072</text>
  <text class="fig-text" x="69.2" y="188" text-anchor="middle">0.431</text>
  <rect class="rash-seg" x="130.4" y="152" width="161.6" height="22"/>
  <text class="fig-note" x="211.2" y="167" text-anchor="middle">measles 0.095</text>
</svg>
```

```html figure=children
<svg viewBox="0 0 300 241" role="img" aria-label="1,000 imagined sick children as a grid of small squares: 900 with flu on the left, 100 with measles on the right. Filled squares are children with a rash: the bottom two rows of the flu block, 72 children, and 95 of the 100 measles squares. Of the 167 children with a rash, 72 have flu, a share of 72/167.">
  <style>.children-on { fill: var(--muted); } .children-acc { fill: var(--accent); } .children-off { fill: none; stroke: var(--muted); } .children-seg { fill: none; stroke: var(--muted); } .children-hi { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); stroke-width: 1.5; } .children-at { fill: var(--accent); }</style>
  <defs><pattern id="children-foff" x="7" y="22" width="7" height="7" patternUnits="userSpaceOnUse"><rect class="children-off" x="0.5" y="0.5" width="5" height="5"/></pattern><pattern id="children-facc" x="7" y="22" width="7" height="7" patternUnits="userSpaceOnUse"><rect class="children-acc" x="0" y="0" width="6" height="6"/></pattern><pattern id="children-moff" x="265" y="22" width="7" height="7" patternUnits="userSpaceOnUse"><rect class="children-off" x="0.5" y="0.5" width="5" height="5"/></pattern><pattern id="children-mon" x="265" y="22" width="7" height="7" patternUnits="userSpaceOnUse"><rect class="children-on" x="0" y="0" width="6" height="6"/></pattern></defs>
  <text class="fig-text" x="7" y="14">flu: 900</text>
  <text class="fig-text" x="293" y="14" text-anchor="end">measles: 100</text>
  <rect x="7" y="22" width="252" height="161" fill="url(#children-foff)"/>
  <rect x="7" y="183" width="252" height="14" fill="url(#children-facc)"/>
  <rect x="265" y="22" width="28" height="7" fill="url(#children-moff)"/>
  <rect x="265" y="29" width="7" height="7" fill="url(#children-moff)"/>
  <rect x="272" y="29" width="21" height="7" fill="url(#children-mon)"/>
  <rect x="265" y="36" width="28" height="161" fill="url(#children-mon)"/>
  <text class="fig-text children-at" x="7" y="213">72 with a rash</text>
  <text class="fig-note" x="293" y="213" text-anchor="end">95 with a rash</text>
  <text class="fig-text" x="7" y="231">flu among the 167 with a rash: 72/167</text>
</svg>
```

```html figure=spam
<svg viewBox="0 0 300 198" role="img" aria-label="A probability tree for an email. First branches: spam 0.5, not spam 0.5. Second branches: flagged or not flagged, with 0.99 and 0.01 under spam, 0.05 and 0.95 under not spam. The four paths have probabilities 0.495, 0.005, 0.025 and 0.475, adding to 1. The two flagged paths are set end to end in a bar of 0.52: spam takes 0.495 of it and not spam a thin sliver of 0.025, which is 0.025 over 0.52, about 0.048, of the flagged emails.">
  <style>.spam-on { fill: var(--muted); } .spam-acc { fill: var(--accent); } .spam-off { fill: none; stroke: var(--muted); } .spam-seg { fill: none; stroke: var(--muted); } .spam-hi { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); stroke-width: 1.5; } .spam-at { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">email</text>
  <text class="fig-note" x="112" y="14">flagged?</text>
  <text class="fig-note" x="250" y="14">path</text>
  <path class="fig-line" d="M8 51 V103"/>
  <path class="fig-line" d="M8 51 H47"/>
  <text class="fig-note" x="27.5" y="47" text-anchor="middle">0.5</text>
  <text class="fig-text" x="51" y="55">spam</text>
  <path class="fig-line" d="M80.4 51 H112 M112 40 V62"/>
  <path class="fig-line" d="M112 40 H155"/>
  <text class="fig-note" x="133.5" y="36" text-anchor="middle">0.99</text>
  <text class="fig-text" x="159" y="44">flagged</text>
  <rect class="spam-on" x="238" y="36.5" width="7" height="7"/>
  <text class="fig-text" x="250" y="44">0.495</text>
  <path class="fig-line" d="M112 62 H155"/>
  <text class="fig-note" x="133.5" y="58" text-anchor="middle">0.01</text>
  <text class="fig-note" x="159" y="66">not flagged</text>
  <rect class="spam-off" x="238.5" y="59" width="6" height="6"/>
  <text class="fig-note" x="250" y="66">0.005</text>
  <path class="fig-line" d="M8 103 H47"/>
  <text class="fig-note" x="27.5" y="99" text-anchor="middle">0.5</text>
  <text class="fig-text" x="51" y="107">not spam</text>
  <path class="fig-line" d="M106.8 103 H112 M112 92 V114"/>
  <path class="fig-line" d="M112 92 H155"/>
  <text class="fig-note" x="133.5" y="88" text-anchor="middle">0.05</text>
  <text class="fig-text" x="159" y="96">flagged</text>
  <rect class="spam-acc" x="238" y="88.5" width="7" height="7"/>
  <text class="fig-text" x="250" y="96">0.025</text>
  <path class="fig-line" d="M112 114 H155"/>
  <text class="fig-note" x="133.5" y="110" text-anchor="middle">0.95</text>
  <text class="fig-note" x="159" y="118">not flagged</text>
  <rect class="spam-off" x="238.5" y="111" width="6" height="6"/>
  <text class="fig-note" x="250" y="118">0.475</text>
  <text class="fig-note" x="8" y="144">flagged paths: 0.52 in all</text>
  <rect class="spam-seg" x="8" y="152" width="270.3" height="22"/>
  <text class="fig-note" x="143.2" y="167" text-anchor="middle">spam 0.495</text>
  <rect class="spam-hi" x="278.3" y="152" width="13.7" height="22"/>
  <text class="fig-text" x="292" y="188" text-anchor="end">not spam: 0.025/0.52</text>
</svg>
```

```html figure=emails
<svg viewBox="0 0 300 241" role="img" aria-label="1,000 imagined emails as a grid of small squares: 500 spam on the left, 500 not spam on the right. Filled squares are emails the filter flagged: all but 5 of the spam, 495, and 25 of the emails that are not spam, in the bottom rows. Of the 520 flagged emails, 25 are not spam, a share of 25/520 = 5/104.">
  <style>.emails-on { fill: var(--muted); } .emails-acc { fill: var(--accent); } .emails-off { fill: none; stroke: var(--muted); } .emails-seg { fill: none; stroke: var(--muted); } .emails-hi { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); stroke-width: 1.5; } .emails-at { fill: var(--accent); }</style>
  <defs><pattern id="emails-soff" x="7" y="22" width="7" height="7" patternUnits="userSpaceOnUse"><rect class="emails-off" x="0.5" y="0.5" width="5" height="5"/></pattern><pattern id="emails-son" x="7" y="22" width="7" height="7" patternUnits="userSpaceOnUse"><rect class="emails-on" x="0" y="0" width="6" height="6"/></pattern><pattern id="emails-noff" x="153" y="22" width="7" height="7" patternUnits="userSpaceOnUse"><rect class="emails-off" x="0.5" y="0.5" width="5" height="5"/></pattern><pattern id="emails-nacc" x="153" y="22" width="7" height="7" patternUnits="userSpaceOnUse"><rect class="emails-acc" x="0" y="0" width="6" height="6"/></pattern></defs>
  <text class="fig-text" x="7" y="14">spam: 500</text>
  <text class="fig-text" x="153" y="14">not spam: 500</text>
  <rect x="7" y="22" width="35" height="7" fill="url(#emails-soff)"/>
  <rect x="42" y="22" width="105" height="7" fill="url(#emails-son)"/>
  <rect x="7" y="29" width="140" height="168" fill="url(#emails-son)"/>
  <rect x="153" y="22" width="140" height="161" fill="url(#emails-noff)"/>
  <rect x="153" y="183" width="35" height="7" fill="url(#emails-nacc)"/>
  <rect x="188" y="183" width="105" height="7" fill="url(#emails-noff)"/>
  <rect x="153" y="190" width="140" height="7" fill="url(#emails-nacc)"/>
  <text class="fig-note" x="7" y="213">495 flagged</text>
  <text class="fig-text emails-at" x="153" y="213">25 flagged</text>
  <text class="fig-text" x="7" y="231">not spam among the 520 flagged: 25/520</text>
</svg>
```

```html figure=shift
<svg viewBox="0 0 300 196" role="img" aria-label="Three pairs of bars, each the whole of 1; in each pair the top bar is before the evidence and the bottom bar after. Managers: X falls from 4/9 to 6/23 once the bonus is known, and Z grows from 1/3 to 12/23. Illness: flu falls from 0.9 to 0.431 once a rash is seen. Email: not spam falls from 0.5 to 0.048 once the filter flags it.">
  <style>.shift-on { fill: var(--muted); } .shift-acc { fill: var(--accent); } .shift-off { fill: none; stroke: var(--muted); } .shift-seg { fill: none; stroke: var(--muted); } .shift-hi { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); stroke-width: 1.5; } .shift-at { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="21">before</text>
  <rect class="shift-hi" x="56" y="8" width="104.9" height="18"/>
  <text class="fig-text" x="108.4" y="21" text-anchor="middle">X 4/9</text>
  <rect class="shift-seg" x="160.9" y="8" width="52.4" height="18"/>
  <text class="fig-note" x="187.1" y="21" text-anchor="middle">Y</text>
  <rect class="shift-seg" x="213.3" y="8" width="78.7" height="18"/>
  <text class="fig-note" x="252.7" y="21" text-anchor="middle">Z</text>
  <text class="fig-note" x="8" y="45">after</text>
  <rect class="shift-hi" x="56" y="32" width="61.6" height="18"/>
  <text class="fig-text" x="86.8" y="45" text-anchor="middle">X 6/23</text>
  <rect class="shift-seg" x="117.6" y="32" width="51.3" height="18"/>
  <text class="fig-note" x="143.2" y="45" text-anchor="middle">Y</text>
  <rect class="shift-seg" x="168.9" y="32" width="123.1" height="18"/>
  <text class="fig-note" x="230.4" y="45" text-anchor="middle">Z</text>
  <text class="fig-note" x="8" y="83">before</text>
  <rect class="shift-hi" x="56" y="70" width="212.4" height="18"/>
  <text class="fig-text" x="162.2" y="83" text-anchor="middle">flu 0.9</text>
  <rect class="shift-seg" x="268.4" y="70" width="23.6" height="18"/>
  <text class="fig-note" x="8" y="107">after</text>
  <rect class="shift-hi" x="56" y="94" width="101.7" height="18"/>
  <text class="fig-text" x="106.9" y="107" text-anchor="middle">flu 0.431</text>
  <rect class="shift-seg" x="157.7" y="94" width="134.3" height="18"/>
  <text class="fig-note" x="224.9" y="107" text-anchor="middle">measles</text>
  <text class="fig-note" x="8" y="145">before</text>
  <rect class="shift-seg" x="56" y="132" width="118" height="18"/>
  <text class="fig-note" x="115" y="145" text-anchor="middle">spam</text>
  <rect class="shift-hi" x="174" y="132" width="118" height="18"/>
  <text class="fig-text" x="233" y="145" text-anchor="middle">not spam 0.5</text>
  <text class="fig-note" x="8" y="169">after</text>
  <rect class="shift-seg" x="56" y="156" width="224.7" height="18"/>
  <rect class="shift-hi" x="280.7" y="156" width="11.3" height="18"/>
  <text class="fig-text" x="292" y="188" text-anchor="end">not spam 0.048</text>
</svg>
```

```html figure=test
<svg viewBox="0 0 300 261" role="img" aria-label="Top: a bar for 10,000 people. The 50 who are ill are a thin sliver at its left end, the other 9,950 are well. Bottom: the 443 people who test positive, one square each: 45 ill and 398 well. Of the 443 positives, 45 are ill, a share of 45/443, about 0.102.">
  <style>.test-acc { fill: var(--accent); } .test-off { fill: none; stroke: var(--muted); } .test-on { fill: var(--muted); }</style>
  <text class="fig-text" x="8" y="14">ill: 50</text>
  <text class="fig-note" x="292" y="14" text-anchor="end">well: 9,950</text>
  <rect class="test-off" x="8" y="20" width="284" height="18"/>
  <rect class="test-acc" data-value="50" data-dim="w" x="8" y="20" width="1.4" height="18"/>
  <text class="fig-note" x="8" y="62">positives, one square each</text>
  <text class="fig-text" x="8" y="79">45 ill</text>
  <text class="fig-note" x="57" y="79">398 well</text>
  <g data-count="45">
  <rect data-item class="test-acc" x="8" y="86" width="7" height="7"/>
  <rect data-item class="test-acc" x="8" y="95" width="7" height="7"/>
  <rect data-item class="test-acc" x="8" y="104" width="7" height="7"/>
  <rect data-item class="test-acc" x="8" y="113" width="7" height="7"/>
  <rect data-item class="test-acc" x="8" y="122" width="7" height="7"/>
  <rect data-item class="test-acc" x="8" y="131" width="7" height="7"/>
  <rect data-item class="test-acc" x="8" y="140" width="7" height="7"/>
  <rect data-item class="test-acc" x="8" y="149" width="7" height="7"/>
  <rect data-item class="test-acc" x="8" y="158" width="7" height="7"/>
  <rect data-item class="test-acc" x="8" y="167" width="7" height="7"/>
  <rect data-item class="test-acc" x="8" y="176" width="7" height="7"/>
  <rect data-item class="test-acc" x="8" y="185" width="7" height="7"/>
  <rect data-item class="test-acc" x="8" y="194" width="7" height="7"/>
  <rect data-item class="test-acc" x="8" y="203" width="7" height="7"/>
  <rect data-item class="test-acc" x="8" y="212" width="7" height="7"/>
  <rect data-item class="test-acc" x="17" y="86" width="7" height="7"/>
  <rect data-item class="test-acc" x="17" y="95" width="7" height="7"/>
  <rect data-item class="test-acc" x="17" y="104" width="7" height="7"/>
  <rect data-item class="test-acc" x="17" y="113" width="7" height="7"/>
  <rect data-item class="test-acc" x="17" y="122" width="7" height="7"/>
  <rect data-item class="test-acc" x="17" y="131" width="7" height="7"/>
  <rect data-item class="test-acc" x="17" y="140" width="7" height="7"/>
  <rect data-item class="test-acc" x="17" y="149" width="7" height="7"/>
  <rect data-item class="test-acc" x="17" y="158" width="7" height="7"/>
  <rect data-item class="test-acc" x="17" y="167" width="7" height="7"/>
  <rect data-item class="test-acc" x="17" y="176" width="7" height="7"/>
  <rect data-item class="test-acc" x="17" y="185" width="7" height="7"/>
  <rect data-item class="test-acc" x="17" y="194" width="7" height="7"/>
  <rect data-item class="test-acc" x="17" y="203" width="7" height="7"/>
  <rect data-item class="test-acc" x="17" y="212" width="7" height="7"/>
  <rect data-item class="test-acc" x="26" y="86" width="7" height="7"/>
  <rect data-item class="test-acc" x="26" y="95" width="7" height="7"/>
  <rect data-item class="test-acc" x="26" y="104" width="7" height="7"/>
  <rect data-item class="test-acc" x="26" y="113" width="7" height="7"/>
  <rect data-item class="test-acc" x="26" y="122" width="7" height="7"/>
  <rect data-item class="test-acc" x="26" y="131" width="7" height="7"/>
  <rect data-item class="test-acc" x="26" y="140" width="7" height="7"/>
  <rect data-item class="test-acc" x="26" y="149" width="7" height="7"/>
  <rect data-item class="test-acc" x="26" y="158" width="7" height="7"/>
  <rect data-item class="test-acc" x="26" y="167" width="7" height="7"/>
  <rect data-item class="test-acc" x="26" y="176" width="7" height="7"/>
  <rect data-item class="test-acc" x="26" y="185" width="7" height="7"/>
  <rect data-item class="test-acc" x="26" y="194" width="7" height="7"/>
  <rect data-item class="test-acc" x="26" y="203" width="7" height="7"/>
  <rect data-item class="test-acc" x="26" y="212" width="7" height="7"/>
  </g>
  <g data-count="398">
  <rect data-item class="test-on" x="49" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="49" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="49" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="49" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="49" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="49" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="49" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="49" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="49" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="49" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="49" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="49" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="49" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="49" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="49" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="58" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="58" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="58" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="58" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="58" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="58" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="58" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="58" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="58" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="58" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="58" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="58" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="58" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="58" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="58" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="67" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="67" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="67" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="67" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="67" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="67" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="67" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="67" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="67" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="67" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="67" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="67" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="67" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="67" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="67" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="76" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="76" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="76" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="76" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="76" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="76" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="76" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="76" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="76" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="76" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="76" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="76" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="76" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="76" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="76" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="85" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="85" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="85" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="85" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="85" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="85" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="85" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="85" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="85" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="85" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="85" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="85" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="85" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="85" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="85" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="94" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="94" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="94" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="94" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="94" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="94" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="94" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="94" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="94" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="94" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="94" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="94" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="94" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="94" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="94" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="103" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="103" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="103" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="103" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="103" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="103" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="103" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="103" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="103" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="103" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="103" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="103" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="103" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="103" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="103" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="112" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="112" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="112" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="112" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="112" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="112" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="112" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="112" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="112" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="112" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="112" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="112" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="112" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="112" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="112" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="121" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="121" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="121" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="121" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="121" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="121" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="121" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="121" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="121" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="121" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="121" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="121" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="121" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="121" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="121" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="130" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="130" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="130" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="130" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="130" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="130" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="130" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="130" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="130" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="130" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="130" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="130" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="130" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="130" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="130" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="139" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="139" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="139" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="139" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="139" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="139" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="139" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="139" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="139" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="139" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="139" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="139" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="139" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="139" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="139" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="148" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="148" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="148" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="148" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="148" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="148" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="148" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="148" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="148" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="148" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="148" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="148" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="148" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="148" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="148" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="157" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="157" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="157" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="157" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="157" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="157" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="157" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="157" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="157" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="157" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="157" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="157" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="157" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="157" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="157" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="166" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="166" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="166" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="166" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="166" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="166" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="166" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="166" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="166" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="166" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="166" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="166" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="166" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="166" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="166" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="175" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="175" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="175" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="175" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="175" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="175" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="175" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="175" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="175" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="175" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="175" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="175" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="175" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="175" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="175" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="184" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="184" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="184" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="184" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="184" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="184" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="184" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="184" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="184" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="184" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="184" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="184" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="184" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="184" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="184" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="193" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="193" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="193" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="193" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="193" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="193" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="193" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="193" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="193" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="193" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="193" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="193" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="193" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="193" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="193" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="202" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="202" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="202" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="202" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="202" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="202" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="202" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="202" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="202" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="202" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="202" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="202" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="202" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="202" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="202" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="211" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="211" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="211" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="211" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="211" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="211" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="211" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="211" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="211" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="211" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="211" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="211" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="211" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="211" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="211" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="220" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="220" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="220" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="220" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="220" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="220" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="220" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="220" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="220" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="220" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="220" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="220" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="220" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="220" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="220" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="229" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="229" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="229" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="229" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="229" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="229" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="229" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="229" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="229" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="229" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="229" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="229" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="229" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="229" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="229" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="238" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="238" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="238" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="238" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="238" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="238" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="238" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="238" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="238" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="238" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="238" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="238" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="238" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="238" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="238" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="247" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="247" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="247" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="247" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="247" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="247" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="247" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="247" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="247" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="247" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="247" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="247" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="247" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="247" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="247" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="256" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="256" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="256" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="256" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="256" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="256" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="256" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="256" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="256" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="256" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="256" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="256" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="256" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="256" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="256" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="265" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="265" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="265" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="265" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="265" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="265" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="265" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="265" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="265" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="265" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="265" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="265" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="265" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="265" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="265" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="274" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="274" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="274" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="274" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="274" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="274" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="274" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="274" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="274" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="274" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="274" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="274" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="274" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="274" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="274" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="283" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="283" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="283" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="283" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="283" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="283" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="283" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="283" y="149" width="7" height="7"/>
  </g>
  <text class="fig-text" x="8" y="241">ill among positives: 45/443</text>
</svg>
```
