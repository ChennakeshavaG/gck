## Figures

```html figure=noisy
<svg viewBox="0 0 300 234" role="img" aria-label="The leaf holds D9 Yes, D11 Yes and the new day D15 No. Split by Temperature it becomes three leaves of one day each: Cool D9 Yes, Mild D11 Yes, Hot D15 No.">
  <style>.noisy-new { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="18" text-anchor="start">The leaf, with the new day in it</text>
  <rect class="fig-box" x="60" y="28" width="180" height="52" rx="3"/>
  <text class="fig-note" x="90" y="50" text-anchor="middle">D9</text>
  <text class="fig-text" x="90" y="66" text-anchor="middle">Yes</text>
  <text class="fig-note" x="150" y="50" text-anchor="middle">D11</text>
  <text class="fig-text" x="150" y="66" text-anchor="middle">Yes</text>
  <rect class="noisy-new" x="188" y="34" width="44" height="40" rx="3"/>
  <text class="fig-text" x="210" y="50" text-anchor="middle">D15</text>
  <text class="fig-text" x="210" y="66" text-anchor="middle">No</text>
  <text class="fig-note" x="8" y="112" text-anchor="start">Split by Temperature until pure</text>
  <line class="fig-line" x1="150" y1="146" x2="54" y2="184"/>
  <line class="fig-line" x1="150" y1="146" x2="150" y2="184"/>
  <line class="fig-line" x1="150" y1="146" x2="246" y2="184"/>
  <rect class="fig-box" x="105.7" y="122" width="88.6" height="24" rx="3"/>
  <text class="fig-text" x="150" y="138" text-anchor="middle">Temperature</text>
  <rect class="fig-box" x="28" y="184" width="52" height="24" rx="12"/>
  <text class="fig-text" x="54" y="200" text-anchor="middle">Yes</text>
  <text class="fig-note" x="54" y="224" text-anchor="middle">D9 only</text>
  <rect class="fig-box" x="124" y="184" width="52" height="24" rx="12"/>
  <text class="fig-text" x="150" y="200" text-anchor="middle">Yes</text>
  <text class="fig-note" x="150" y="224" text-anchor="middle">D11 only</text>
  <rect class="noisy-new" x="220" y="184" width="52" height="24" rx="12"/>
  <text class="fig-text" x="246" y="200" text-anchor="middle">No</text>
  <text class="fig-note" x="246" y="224" text-anchor="middle">D15 only</text>
  <text class="fig-note" x="82" y="164" text-anchor="end">Cool</text>
  <text class="fig-note" x="155" y="174" text-anchor="start">Mild</text>
  <text class="fig-note" x="218" y="164" text-anchor="start">Hot</text>
</svg>
```

```html figure=redrawn
<svg viewBox="0 0 300 350" role="img" aria-label="With 14 days the Sunny branch asks Humidity: High No, Normal Yes. With the noisy day added it asks Temperature first: Hot No, Cool Yes, and Mild asks Humidity.">
  <style>.redrawn-new { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="18" text-anchor="start">Sunny branch, 14 days</text>
  <line class="fig-line" x1="150" y1="54" x2="90" y2="86"/>
  <line class="fig-line" x1="150" y1="54" x2="210" y2="86"/>
  <rect class="fig-box" x="115.6" y="30" width="68.8" height="24" rx="3"/>
  <text class="fig-text" x="150" y="46" text-anchor="middle">Humidity</text>
  <rect class="fig-box" x="64" y="86" width="52" height="24" rx="12"/>
  <text class="fig-text" x="90" y="102" text-anchor="middle">No</text>
  <rect class="fig-box" x="184" y="86" width="52" height="24" rx="12"/>
  <text class="fig-text" x="210" y="102" text-anchor="middle">Yes</text>
  <text class="fig-note" x="108" y="74" text-anchor="end">High</text>
  <text class="fig-note" x="192" y="74" text-anchor="start">Normal</text>
  <text class="fig-note" x="90" y="126" text-anchor="middle">D1 D2 D8</text>
  <text class="fig-note" x="210" y="126" text-anchor="middle">D9 D11</text>
  <line class="fig-line" x1="8" y1="142" x2="292" y2="142"/>
  <text class="fig-note" x="8" y="164" text-anchor="start">Sunny branch, 15 days</text>
  <line class="fig-line" x1="150" y1="200" x2="48" y2="238"/>
  <line class="fig-line" x1="150" y1="200" x2="150" y2="238"/>
  <line class="fig-line" x1="150" y1="200" x2="252" y2="238"/>
  <line class="fig-line" x1="150" y1="262" x2="100" y2="300"/>
  <line class="fig-line" x1="150" y1="262" x2="200" y2="300"/>
  <rect class="redrawn-new" x="105.7" y="176" width="88.6" height="24" rx="3"/>
  <text class="fig-text" x="150" y="192" text-anchor="middle">Temperature</text>
  <rect class="fig-box" x="22" y="238" width="52" height="24" rx="12"/>
  <text class="fig-text" x="48" y="254" text-anchor="middle">No</text>
  <rect class="fig-box" x="115.6" y="238" width="68.8" height="24" rx="3"/>
  <text class="fig-text" x="150" y="254" text-anchor="middle">Humidity</text>
  <rect class="fig-box" x="226" y="238" width="52" height="24" rx="12"/>
  <text class="fig-text" x="252" y="254" text-anchor="middle">Yes</text>
  <rect class="fig-box" x="74" y="300" width="52" height="24" rx="12"/>
  <text class="fig-text" x="100" y="316" text-anchor="middle">No</text>
  <rect class="fig-box" x="174" y="300" width="52" height="24" rx="12"/>
  <text class="fig-text" x="200" y="316" text-anchor="middle">Yes</text>
  <text class="fig-note" x="80" y="220" text-anchor="end">Hot</text>
  <text class="fig-note" x="155" y="226" text-anchor="start">Mild</text>
  <text class="fig-note" x="222" y="220" text-anchor="start">Cool</text>
  <text class="fig-note" x="116" y="284" text-anchor="end">High</text>
  <text class="fig-note" x="184" y="284" text-anchor="start">Normal</text>
  <text class="fig-note" x="48" y="278" text-anchor="middle">D1 D2 D15</text>
  <text class="fig-note" x="252" y="278" text-anchor="middle">D9</text>
  <text class="fig-note" x="100" y="340" text-anchor="middle">D8</text>
  <text class="fig-note" x="200" y="340" text-anchor="middle">D11</text>
</svg>
```

```html figure=ticks
<svg viewBox="0 0 300 164" role="img" aria-label="All nine training rows are predicted right. Of the held-back rows 10 to 13, rows 10 and 12 are right and rows 11 and 13 are wrong.">
  <style>.ticks-wrong { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="18" text-anchor="start">9 training rows: 9 right</text>
  <rect class="fig-box" x="8" y="28" width="28" height="44" rx="3"/>
  <text class="fig-note" x="22" y="44" text-anchor="middle">1</text>
  <path class="fig-line" d="M 17 59 l 4 5 l 7 -10"/>
  <rect class="fig-box" x="40" y="28" width="28" height="44" rx="3"/>
  <text class="fig-note" x="54" y="44" text-anchor="middle">2</text>
  <path class="fig-line" d="M 49 59 l 4 5 l 7 -10"/>
  <rect class="fig-box" x="72" y="28" width="28" height="44" rx="3"/>
  <text class="fig-note" x="86" y="44" text-anchor="middle">3</text>
  <path class="fig-line" d="M 81 59 l 4 5 l 7 -10"/>
  <rect class="fig-box" x="104" y="28" width="28" height="44" rx="3"/>
  <text class="fig-note" x="118" y="44" text-anchor="middle">4</text>
  <path class="fig-line" d="M 113 59 l 4 5 l 7 -10"/>
  <rect class="fig-box" x="136" y="28" width="28" height="44" rx="3"/>
  <text class="fig-note" x="150" y="44" text-anchor="middle">5</text>
  <path class="fig-line" d="M 145 59 l 4 5 l 7 -10"/>
  <rect class="fig-box" x="168" y="28" width="28" height="44" rx="3"/>
  <text class="fig-note" x="182" y="44" text-anchor="middle">6</text>
  <path class="fig-line" d="M 177 59 l 4 5 l 7 -10"/>
  <rect class="fig-box" x="200" y="28" width="28" height="44" rx="3"/>
  <text class="fig-note" x="214" y="44" text-anchor="middle">7</text>
  <path class="fig-line" d="M 209 59 l 4 5 l 7 -10"/>
  <rect class="fig-box" x="232" y="28" width="28" height="44" rx="3"/>
  <text class="fig-note" x="246" y="44" text-anchor="middle">8</text>
  <path class="fig-line" d="M 241 59 l 4 5 l 7 -10"/>
  <rect class="fig-box" x="264" y="28" width="28" height="44" rx="3"/>
  <text class="fig-note" x="278" y="44" text-anchor="middle">9</text>
  <path class="fig-line" d="M 273 59 l 4 5 l 7 -10"/>
  <text class="fig-note" x="8" y="102" text-anchor="start">4 held-back rows: 2 right</text>
  <rect class="fig-box" x="8" y="112" width="28" height="44" rx="3"/>
  <text class="fig-note" x="22" y="128" text-anchor="middle">10</text>
  <path class="fig-line" d="M 17 143 l 4 5 l 7 -10"/>
  <rect class="ticks-wrong" x="40" y="112" width="28" height="44" rx="3"/>
  <text class="fig-text" x="54" y="128" text-anchor="middle">11</text>
  <path class="fig-line fig-focus" d="M 49 138 l 10 10 m 0 -10 l -10 10"/>
  <rect class="fig-box" x="72" y="112" width="28" height="44" rx="3"/>
  <text class="fig-note" x="86" y="128" text-anchor="middle">12</text>
  <path class="fig-line" d="M 81 143 l 4 5 l 7 -10"/>
  <rect class="ticks-wrong" x="104" y="112" width="28" height="44" rx="3"/>
  <text class="fig-text" x="118" y="128" text-anchor="middle">13</text>
  <path class="fig-line fig-focus" d="M 113 138 l 10 10 m 0 -10 l -10 10"/>
</svg>
```

```html figure=regions
<svg viewBox="0 0 300 188" role="img" aria-label="Two trees on the same square of points. With 4 questions, one box round the middle cloud is called plus. With 50 questions, the box is broken up and thin strips run out to single points.">
  <style>.regions-yes { fill: var(--accent); fill-opacity: 0.25; stroke: var(--accent); stroke-width: 0.6; } .regions-sq { fill: none; stroke: var(--muted); stroke-width: 0.6; } .regions-tri { fill: var(--fg); }</style>
  <text class="fig-text" x="8" y="18" text-anchor="start">4 questions</text>
  <rect class="fig-box" x="8" y="26" width="134" height="134"/>
  <rect class="regions-yes" x="53.2" y="70.8" width="43.5" height="45.9"/>
  <path class="regions-sq" d="M82.7 58.9h2.8v2.8h-2.8zM135.1 130.7h2.8v2.8h-2.8zM51.5 78.5h2.8v2.8h-2.8zM70.4 116h2.8v2.8h-2.8zM125.1 30.3h2.8v2.8h-2.8zM103.9 77.8h2.8v2.8h-2.8zM33.9 125.5h2.8v2.8h-2.8zM127.3 107.4h2.8v2.8h-2.8zM114.2 99.5h2.8v2.8h-2.8zM72 75h2.8v2.8h-2.8zM10.9 83.2h2.8v2.8h-2.8zM69.7 107h2.8v2.8h-2.8zM49.1 150h2.8v2.8h-2.8zM48 95.4h2.8v2.8h-2.8zM43.8 41.2h2.8v2.8h-2.8zM127.1 123.7h2.8v2.8h-2.8zM82.8 75h2.8v2.8h-2.8zM136.3 51.6h2.8v2.8h-2.8zM76.4 84.2h2.8v2.8h-2.8zM105.7 73.5h2.8v2.8h-2.8zM45 148.4h2.8v2.8h-2.8zM104.5 154h2.8v2.8h-2.8zM76.6 28.2h2.8v2.8h-2.8zM10.4 70.7h2.8v2.8h-2.8zM77.3 120.6h2.8v2.8h-2.8zM67.1 146.9h2.8v2.8h-2.8zM128.3 93.5h2.8v2.8h-2.8zM54.9 43.3h2.8v2.8h-2.8zM108.2 86.9h2.8v2.8h-2.8zM93.7 117.5h2.8v2.8h-2.8zM31.7 100.8h2.8v2.8h-2.8zM73 98.2h2.8v2.8h-2.8zM14.9 153.6h2.8v2.8h-2.8zM108.3 50.7h2.8v2.8h-2.8zM94.3 144.2h2.8v2.8h-2.8zM107.1 135.9h2.8v2.8h-2.8z"/>
  <path class="regions-tri" d="M104.8 61.6l2 3.6h-4zM69.4 113.2l2 3.6h-4zM90 88.6l2 3.6h-4zM48.4 110.6l2 3.6h-4zM100.5 88.7l2 3.6h-4zM67.8 106.6l2 3.6h-4zM85.1 82.9l2 3.6h-4zM52 78.1l2 3.6h-4zM60.6 77.6l2 3.6h-4zM81.3 88.9l2 3.6h-4zM69.6 70.3l2 3.6h-4zM96.1 63.8l2 3.6h-4zM93.6 95.5l2 3.6h-4zM66.9 99.3l2 3.6h-4zM110 73.5l2 3.6h-4zM65.4 45.3l2 3.6h-4zM134.9 122.7l2 3.6h-4zM77.6 81.6l2 3.6h-4zM77.2 89.6l2 3.6h-4zM101.1 145.8l2 3.6h-4zM75.2 90.6l2 3.6h-4zM75.8 95.8l2 3.6h-4zM67.3 87.3l2 3.6h-4zM84.5 80.1l2 3.6h-4zM66.1 88.5l2 3.6h-4zM94.9 81.9l2 3.6h-4zM19 157.4l2 3.6h-4zM138.9 98.7l2 3.6h-4zM84.4 74.8l2 3.6h-4zM105.4 73.4l2 3.6h-4zM76.7 71.5l2 3.6h-4zM38.9 157.6l2 3.6h-4zM12.1 75.8l2 3.6h-4zM78.3 83.8l2 3.6h-4zM90.6 89l2 3.6h-4zM73.7 97.3l2 3.6h-4zM133.7 93.1l2 3.6h-4zM23.6 130.8l2 3.6h-4zM100.5 111l2 3.6h-4zM66.6 90l2 3.6h-4zM82.5 137.9l2 3.6h-4zM76.3 92.6l2 3.6h-4zM61.4 139.1l2 3.6h-4zM138.8 50.1l2 3.6h-4zM64 88.2l2 3.6h-4zM67.8 71.1l2 3.6h-4zM38.7 92.2l2 3.6h-4zM48.7 87.3l2 3.6h-4zM65.8 95.2l2 3.6h-4zM65 76l2 3.6h-4zM91.5 117.7l2 3.6h-4zM8.2 96.3l2 3.6h-4zM83.1 95.8l2 3.6h-4zM133.3 30.1l2 3.6h-4zM65.4 101.2l2 3.6h-4zM120.2 28.4l2 3.6h-4zM71.8 74.9l2 3.6h-4zM76.4 79.7l2 3.6h-4zM97.2 70.9l2 3.6h-4zM77.1 80.6l2 3.6h-4zM134.3 84.3l2 3.6h-4zM57.6 109.3l2 3.6h-4zM83.1 88.7l2 3.6h-4zM67.9 89.3l2 3.6h-4z"/>
  <text class="fig-note" x="8" y="178" text-anchor="start">new rows: 9.3% wrong</text>
  <text class="fig-text" x="158" y="18" text-anchor="start">50 questions</text>
  <rect class="fig-box" x="158" y="26" width="134" height="134"/>
  <rect class="regions-yes" x="158" y="159.4" width="45.2" height="0.6"/>
  <rect class="regions-yes" x="158" y="132.2" width="45.2" height="0.6"/>
  <rect class="regions-yes" x="198.2" y="77.8" width="0.6" height="54.4"/>
  <rect class="regions-yes" x="158" y="77.4" width="45.2" height="0.5"/>
  <rect class="regions-yes" x="203.2" y="141" width="43.5" height="0.7"/>
  <rect class="regions-yes" x="231" y="135.4" width="15.7" height="5.6"/>
  <rect class="regions-yes" x="205.9" y="105.4" width="8.2" height="11.3"/>
  <rect class="regions-yes" x="216.4" y="111.9" width="30.3" height="4.8"/>
  <rect class="regions-yes" x="218.3" y="105.4" width="28.4" height="4.7"/>
  <rect class="regions-yes" x="203.2" y="80.7" width="4.3" height="24.7"/>
  <rect class="regions-yes" x="207.5" y="80.7" width="0.8" height="4.3"/>
  <rect class="regions-yes" x="208.4" y="80.7" width="6.6" height="24.7"/>
  <rect class="regions-yes" x="215.1" y="82.5" width="8.2" height="22.8"/>
  <rect class="regions-yes" x="223.4" y="82.5" width="10.4" height="22.8"/>
  <rect class="regions-yes" x="217.6" y="80.7" width="16.2" height="1.7"/>
  <rect class="regions-yes" x="233.9" y="80.7" width="2.9" height="24.7"/>
  <rect class="regions-yes" x="237.1" y="80.7" width="0.5" height="24.7"/>
  <rect class="regions-yes" x="237.6" y="97.8" width="7.9" height="7.6"/>
  <rect class="regions-yes" x="237.6" y="80.7" width="9.1" height="17.1"/>
  <rect class="regions-yes" x="212.2" y="77.9" width="27.7" height="2.8"/>
  <rect class="regions-yes" x="212.2" y="70.8" width="18.9" height="7.1"/>
  <rect class="regions-yes" x="245.2" y="26" width="1.5" height="44.8"/>
  <rect class="regions-yes" x="246.7" y="100.6" width="45.3" height="0.5"/>
  <path class="regions-sq" d="M232.7 58.9h2.8v2.8h-2.8zM285.1 130.7h2.8v2.8h-2.8zM201.5 78.5h2.8v2.8h-2.8zM220.4 116h2.8v2.8h-2.8zM275.1 30.3h2.8v2.8h-2.8zM253.9 77.8h2.8v2.8h-2.8zM183.9 125.5h2.8v2.8h-2.8zM277.3 107.4h2.8v2.8h-2.8zM264.2 99.5h2.8v2.8h-2.8zM222 75h2.8v2.8h-2.8zM160.9 83.2h2.8v2.8h-2.8zM219.7 107h2.8v2.8h-2.8zM199.1 150h2.8v2.8h-2.8zM198 95.4h2.8v2.8h-2.8zM193.8 41.2h2.8v2.8h-2.8zM277.1 123.7h2.8v2.8h-2.8zM232.8 75h2.8v2.8h-2.8zM286.3 51.6h2.8v2.8h-2.8zM226.4 84.2h2.8v2.8h-2.8zM255.7 73.5h2.8v2.8h-2.8zM195 148.4h2.8v2.8h-2.8zM254.5 154h2.8v2.8h-2.8zM226.6 28.2h2.8v2.8h-2.8zM160.4 70.7h2.8v2.8h-2.8zM227.3 120.6h2.8v2.8h-2.8zM217.1 146.9h2.8v2.8h-2.8zM278.3 93.5h2.8v2.8h-2.8zM204.9 43.3h2.8v2.8h-2.8zM258.2 86.9h2.8v2.8h-2.8zM243.7 117.5h2.8v2.8h-2.8zM181.7 100.8h2.8v2.8h-2.8zM223 98.2h2.8v2.8h-2.8zM164.9 153.6h2.8v2.8h-2.8zM258.3 50.7h2.8v2.8h-2.8zM244.3 144.2h2.8v2.8h-2.8zM257.1 135.9h2.8v2.8h-2.8z"/>
  <path class="regions-tri" d="M254.8 61.6l2 3.6h-4zM219.4 113.2l2 3.6h-4zM240 88.6l2 3.6h-4zM198.4 110.6l2 3.6h-4zM250.5 88.7l2 3.6h-4zM217.8 106.6l2 3.6h-4zM235.1 82.9l2 3.6h-4zM202 78.1l2 3.6h-4zM210.6 77.6l2 3.6h-4zM231.3 88.9l2 3.6h-4zM219.6 70.3l2 3.6h-4zM246.1 63.8l2 3.6h-4zM243.6 95.5l2 3.6h-4zM216.9 99.3l2 3.6h-4zM260 73.5l2 3.6h-4zM215.4 45.3l2 3.6h-4zM284.9 122.7l2 3.6h-4zM227.6 81.6l2 3.6h-4zM227.2 89.6l2 3.6h-4zM251.1 145.8l2 3.6h-4zM225.2 90.6l2 3.6h-4zM225.8 95.8l2 3.6h-4zM217.3 87.3l2 3.6h-4zM234.5 80.1l2 3.6h-4zM216.1 88.5l2 3.6h-4zM244.9 81.9l2 3.6h-4zM169 157.4l2 3.6h-4zM288.9 98.7l2 3.6h-4zM234.4 74.8l2 3.6h-4zM255.4 73.4l2 3.6h-4zM226.7 71.5l2 3.6h-4zM188.9 157.6l2 3.6h-4zM162.1 75.8l2 3.6h-4zM228.3 83.8l2 3.6h-4zM240.6 89l2 3.6h-4zM223.7 97.3l2 3.6h-4zM283.7 93.1l2 3.6h-4zM173.6 130.8l2 3.6h-4zM250.5 111l2 3.6h-4zM216.6 90l2 3.6h-4zM232.5 137.9l2 3.6h-4zM226.3 92.6l2 3.6h-4zM211.4 139.1l2 3.6h-4zM288.8 50.1l2 3.6h-4zM214 88.2l2 3.6h-4zM217.8 71.1l2 3.6h-4zM188.7 92.2l2 3.6h-4zM198.7 87.3l2 3.6h-4zM215.8 95.2l2 3.6h-4zM215 76l2 3.6h-4zM241.5 117.7l2 3.6h-4zM158.2 96.3l2 3.6h-4zM233.1 95.8l2 3.6h-4zM283.3 30.1l2 3.6h-4zM215.4 101.2l2 3.6h-4zM270.2 28.4l2 3.6h-4zM221.8 74.9l2 3.6h-4zM226.4 79.7l2 3.6h-4zM247.2 70.9l2 3.6h-4zM227.1 80.6l2 3.6h-4zM284.3 84.3l2 3.6h-4zM207.6 109.3l2 3.6h-4zM233.1 88.7l2 3.6h-4zM217.9 89.3l2 3.6h-4z"/>
  <text class="fig-note" x="158" y="178" text-anchor="start">new rows: 12.1%</text>
</svg>
```

```html figure=curves
<svg viewBox="0 0 300 234" role="img" aria-label="Error against number of questions. Training error falls from 32 percent at 1 question to 0 at about 130. Error on new rows falls to 9.4 percent at 4 questions, then climbs to 14.6 percent.">
  <style>.curves-grid { stroke: var(--line); } .curves-low { fill: var(--accent); }</style>
  <line class="curves-grid" x1="40" y1="190" x2="290" y2="190"/>
  <text class="fig-note" x="34" y="194" text-anchor="end">0%</text>
  <line class="curves-grid" x1="40" y1="144" x2="290" y2="144"/>
  <text class="fig-note" x="34" y="148" text-anchor="end">10%</text>
  <line class="curves-grid" x1="40" y1="98" x2="290" y2="98"/>
  <text class="fig-note" x="34" y="102" text-anchor="end">20%</text>
  <line class="curves-grid" x1="40" y1="52" x2="290" y2="52"/>
  <text class="fig-note" x="34" y="56" text-anchor="end">30%</text>
  <line class="fig-line" x1="47.7" y1="190" x2="47.7" y2="194"/>
  <text class="fig-note" x="47.7" y="208" text-anchor="middle">4</text>
  <line class="fig-line" x1="136.2" y1="190" x2="136.2" y2="194"/>
  <text class="fig-note" x="136.2" y="208" text-anchor="middle">50</text>
  <line class="fig-line" x1="232.3" y1="190" x2="232.3" y2="194"/>
  <text class="fig-note" x="232.3" y="208" text-anchor="middle">100</text>
  <line class="fig-line" x1="290" y1="190" x2="290" y2="194"/>
  <text class="fig-note" x="292" y="208" text-anchor="end">130</text>
  <text class="fig-note" x="165" y="226" text-anchor="middle">number of questions in the tree</text>
  <polyline class="fig-line" stroke-dasharray="4 3" points="41.9,40.7 43.8,111.2 45.8,133 47.7,150.8 49.6,150.8 51.5,151.4 53.5,151.4 55.4,151.7 57.3,152.3 59.2,152.7 63.1,153.8 68.8,155.5 78.5,157.2 88.1,159 97.7,160.7 116.9,164.4 136.2,168 155.4,171 174.6,174.2 193.8,177 213.1,179.4 232.3,182 251.5,184.6 270.8,187.1 290,189.3"/>
  <polyline class="fig-line fig-focus" points="41.9,32.5 43.8,104.2 45.8,125.7 47.7,146.9 49.6,146.9 51.5,146.3 53.5,146.3 55.4,146.2 57.3,146.1 59.2,145.4 63.1,144.2 68.8,143.7 78.5,142.1 88.1,141 97.7,140.2 116.9,136.8 136.2,135 155.4,133.4 174.6,131.6 193.8,130.1 213.1,128 232.3,126 251.5,124.6 270.8,123.7 290,122.8"/>
  <circle class="curves-low" cx="47.7" cy="146.9" r="4"/>
  <text class="fig-text" x="203.5" y="116.4" text-anchor="middle">new rows</text>
  <text class="fig-note" x="95.8" y="183.6" text-anchor="middle">training rows</text>
  <line class="fig-line" x1="51.6" y1="142.9" x2="72" y2="96"/>
  <text class="fig-text" x="76" y="92" text-anchor="start">lowest: 4 or 5</text>
</svg>
```
