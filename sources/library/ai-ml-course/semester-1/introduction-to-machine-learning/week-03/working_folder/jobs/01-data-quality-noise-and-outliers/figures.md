## Figures

```html figure=quality
<svg viewBox="0 0 300 222" role="img" aria-label="Six conditions drawn round a ring labelled Quality, each joined to it by a line: Interpretable, clear meaning; Trustable, known source; Consistent, one format; Usable on demand, ready when needed; Correct, true values; Complete, no blanks.">
  <path class="fig-line" d="M150 84 V44 M150 140 V184 M126.4 96.9 L100 80 M173.6 96.9 L200 80 M126.8 127.7 L100 146 M173.2 127.7 L200 146"/>
  <circle class="fig-box fig-focus" cx="150" cy="112" r="28"/>
  <text class="fig-text" x="150" y="116" text-anchor="middle">Quality</text>
  <text class="fig-text" x="150" y="22" text-anchor="middle">Interpretable</text>
  <text class="fig-note" x="150" y="36" text-anchor="middle">clear meaning</text>
  <text class="fig-text" x="96" y="74" text-anchor="end">Complete</text>
  <text class="fig-note" x="96" y="88" text-anchor="end">no blanks</text>
  <text class="fig-text" x="204" y="74">Trustable</text>
  <text class="fig-note" x="204" y="88">known source</text>
  <text class="fig-text" x="96" y="146" text-anchor="end">Correct</text>
  <text class="fig-note" x="96" y="160" text-anchor="end">true values</text>
  <text class="fig-text" x="204" y="146">Consistent</text>
  <text class="fig-note" x="204" y="160">one format</text>
  <text class="fig-text" x="150" y="198" text-anchor="middle">Usable on demand</text>
  <text class="fig-note" x="150" y="212" text-anchor="middle">ready when needed</text>
</svg>
```

```html figure=dates
<svg viewBox="0 0 300 196" role="img" aria-label="A column headed date with five cells: 11/15/2026, month, day, year; 15/11/2026, day, month, year; 15th Nov 2026, in words; 2026-11-15, year first; 15.11.26, two-digit year. All five mean 15 November 2026.">
  <rect class="fig-box" x="8.5" y="8.5" width="124" height="26"/>
  <rect class="fig-box" x="8.5" y="34.5" width="124" height="26"/>
  <rect class="fig-box" x="8.5" y="60.5" width="124" height="26"/>
  <rect class="fig-box" x="8.5" y="86.5" width="124" height="26"/>
  <rect class="fig-box" x="8.5" y="112.5" width="124" height="26"/>
  <rect class="fig-box" x="8.5" y="138.5" width="124" height="26"/>
  <rect class="fig-line fig-focus" x="8.5" y="8.5" width="124" height="156"/>
  <text class="fig-text" x="16" y="26">date</text>
  <text class="fig-note" x="16" y="52">11/15/2026</text>
  <text class="fig-note" x="16" y="78">15/11/2026</text>
  <text class="fig-note" x="16" y="104">15th Nov 2026</text>
  <text class="fig-note" x="16" y="130">2026-11-15</text>
  <text class="fig-note" x="16" y="156">15.11.26</text>
  <text class="fig-note" x="144" y="52">month/day/year</text>
  <text class="fig-note" x="144" y="78">day/month/year</text>
  <text class="fig-note" x="144" y="104">in words</text>
  <text class="fig-note" x="144" y="130">year first</text>
  <text class="fig-note" x="144" y="156">two-digit year</text>
  <text class="fig-text" x="8" y="186">all: 15 Nov 2026</text>
</svg>
```

```html figure=counts
<svg viewBox="0 0 300 222" role="img" aria-label="Two bar charts on one scale. As typed, seven values: M 3, Male 1, male 1, 1 1, F 2, female 1, 0 1. After cleaning, two values: male 6, female 4.">
  <style>.counts-typed { fill: var(--accent); } .counts-clean { fill: none; stroke: var(--muted); }</style>
  <text class="fig-text" x="8" y="16">As typed</text>
  <text class="fig-note" x="292" y="16" text-anchor="end">7 values</text>
  <text class="fig-note" x="60" y="36" text-anchor="end">M</text>
  <rect class="counts-typed" x="68" y="26" width="72" height="12" data-value="3" data-dim="w"/>
  <text class="fig-note" x="146" y="36">3</text>
  <text class="fig-note" x="60" y="54" text-anchor="end">Male</text>
  <rect class="counts-typed" x="68" y="44" width="24" height="12" data-value="1" data-dim="w"/>
  <text class="fig-note" x="98" y="54">1</text>
  <text class="fig-note" x="60" y="72" text-anchor="end">male</text>
  <rect class="counts-typed" x="68" y="62" width="24" height="12" data-value="1" data-dim="w"/>
  <text class="fig-note" x="98" y="72">1</text>
  <text class="fig-note" x="60" y="90" text-anchor="end">1</text>
  <rect class="counts-typed" x="68" y="80" width="24" height="12" data-value="1" data-dim="w"/>
  <text class="fig-note" x="98" y="90">1</text>
  <text class="fig-note" x="60" y="108" text-anchor="end">F</text>
  <rect class="counts-typed" x="68" y="98" width="48" height="12" data-value="2" data-dim="w"/>
  <text class="fig-note" x="122" y="108">2</text>
  <text class="fig-note" x="60" y="126" text-anchor="end">female</text>
  <rect class="counts-typed" x="68" y="116" width="24" height="12" data-value="1" data-dim="w"/>
  <text class="fig-note" x="98" y="126">1</text>
  <text class="fig-note" x="60" y="144" text-anchor="end">0</text>
  <rect class="counts-typed" x="68" y="134" width="24" height="12" data-value="1" data-dim="w"/>
  <text class="fig-note" x="98" y="144">1</text>
  <text class="fig-text" x="8" y="172">Cleaned</text>
  <text class="fig-note" x="292" y="172" text-anchor="end">2 values</text>
  <text class="fig-note" x="60" y="192" text-anchor="end">male</text>
  <rect class="counts-clean" x="68.5" y="182.5" width="143" height="11" data-value="6" data-dim="w"/>
  <text class="fig-note" x="218" y="192">6</text>
  <text class="fig-note" x="60" y="210" text-anchor="end">female</text>
  <rect class="counts-clean" x="68.5" y="200.5" width="95" height="11" data-value="4" data-dim="w"/>
  <text class="fig-note" x="170" y="210">4</text>
</svg>
```

```html figure=signal
<svg viewBox="0 0 300 214" role="img" aria-label="Two line charts on the same scale over half a second. Top, the signal: two waves added, a smooth shape that repeats three times. Bottom, the same signal with random noise on every reading: a jagged line in which the repeating shape is hard to see.">
  <text class="fig-text" x="8" y="16">Signal</text>
  <text class="fig-note" x="292" y="16" text-anchor="end">two waves added</text>
  <polyline class="fig-line" points="8.0,60.0 9.2,56.3 10.4,52.7 11.6,49.4 12.7,46.6 13.9,44.3 15.1,42.7 16.3,41.8 17.5,41.5 18.6,42.0 19.8,43.0 21.0,44.6 22.2,46.6 23.4,48.8 24.6,51.2 25.8,53.5 26.9,55.6 28.1,57.5 29.3,58.8 30.5,59.7 31.7,60.0 32.9,59.7 34.0,58.8 35.2,57.5 36.4,55.6 37.6,53.5 38.8,51.2 40.0,48.8 41.1,46.6 42.3,44.6 43.5,43.0 44.7,42.0 45.9,41.5 47.0,41.8 48.2,42.7 49.4,44.3 50.6,46.6 51.8,49.4 53.0,52.7 54.1,56.3 55.3,60.0 56.5,63.7 57.7,67.3 58.9,70.6 60.1,73.4 61.2,75.7 62.4,77.3 63.6,78.2 64.8,78.5 66.0,78.0 67.2,77.0 68.3,75.4 69.5,73.4 70.7,71.2 71.9,68.8 73.1,66.5 74.3,64.4 75.5,62.5 76.6,61.2 77.8,60.3 79.0,60.0 80.2,60.3 81.4,61.2 82.5,62.5 83.7,64.4 84.9,66.5 86.1,68.8 87.3,71.2 88.5,73.4 89.7,75.4 90.8,77.0 92.0,78.0 93.2,78.5 94.4,78.2 95.6,77.3 96.8,75.7 97.9,73.4 99.1,70.6 100.3,67.3 101.5,63.7 102.7,60.0 103.8,56.3 105.0,52.7 106.2,49.4 107.4,46.6 108.6,44.3 109.8,42.7 111.0,41.8 112.1,41.5 113.3,42.0 114.5,43.0 115.7,44.6 116.9,46.6 118.0,48.8 119.2,51.2 120.4,53.5 121.6,55.6 122.8,57.5 124.0,58.8 125.2,59.7 126.3,60.0 127.5,59.7 128.7,58.8 129.9,57.5 131.1,55.6 132.2,53.5 133.4,51.2 134.6,48.8 135.8,46.6 137.0,44.6 138.2,43.0 139.3,42.0 140.5,41.5 141.7,41.8 142.9,42.7 144.1,44.3 145.3,46.6 146.4,49.4 147.6,52.7 148.8,56.3 150.0,60.0 151.2,63.7 152.4,67.3 153.6,70.6 154.7,73.4 155.9,75.7 157.1,77.3 158.3,78.2 159.5,78.5 160.7,78.0 161.8,77.0 163.0,75.4 164.2,73.4 165.4,71.2 166.6,68.8 167.8,66.5 168.9,64.4 170.1,62.5 171.3,61.2 172.5,60.3 173.7,60.0 174.8,60.3 176.0,61.2 177.2,62.5 178.4,64.4 179.6,66.5 180.8,68.8 181.9,71.2 183.1,73.4 184.3,75.4 185.5,77.0 186.7,78.0 187.9,78.5 189.1,78.2 190.2,77.3 191.4,75.7 192.6,73.4 193.8,70.6 195.0,67.3 196.2,63.7 197.3,60.0 198.5,56.3 199.7,52.7 200.9,49.4 202.1,46.6 203.2,44.3 204.4,42.7 205.6,41.8 206.8,41.5 208.0,42.0 209.2,43.0 210.3,44.6 211.5,46.6 212.7,48.8 213.9,51.2 215.1,53.5 216.3,55.6 217.4,57.5 218.6,58.8 219.8,59.7 221.0,60.0 222.2,59.7 223.4,58.8 224.6,57.5 225.7,55.6 226.9,53.5 228.1,51.2 229.3,48.8 230.5,46.6 231.7,44.6 232.8,43.0 234.0,42.0 235.2,41.5 236.4,41.8 237.6,42.7 238.8,44.3 239.9,46.6 241.1,49.4 242.3,52.7 243.5,56.3 244.7,60.0 245.8,63.7 247.0,67.3 248.2,70.6 249.4,73.4 250.6,75.7 251.8,77.3 252.9,78.2 254.1,78.5 255.3,78.0 256.5,77.0 257.7,75.4 258.9,73.4 260.1,71.2 261.2,68.8 262.4,66.5 263.6,64.4 264.8,62.5 266.0,61.2 267.1,60.3 268.3,60.0 269.5,60.3 270.7,61.2 271.9,62.5 273.1,64.4 274.2,66.5 275.4,68.8 276.6,71.2 277.8,73.4 279.0,75.4 280.2,77.0 281.4,78.0 282.5,78.5 283.7,78.2 284.9,77.3 286.1,75.7 287.3,73.4 288.4,70.6 289.6,67.3 290.8,63.7 292.0,60.0"/>
  <text class="fig-text" x="8" y="124">Signal + noise</text>
  <text class="fig-note" x="292" y="124" text-anchor="end">error on every reading</text>
  <polyline class="fig-line fig-focus" points="8.0,167.4 9.2,156.0 10.4,166.8 11.6,150.9 12.7,156.3 13.9,154.0 15.1,138.2 16.3,148.7 17.5,149.8 18.6,145.2 19.8,143.6 21.0,152.8 22.2,150.7 23.4,163.3 24.6,161.6 25.8,164.4 26.9,172.4 28.1,175.4 29.3,177.6 30.5,169.3 31.7,169.1 32.9,169.8 34.0,166.4 35.2,174.3 36.4,164.2 37.6,159.9 38.8,154.2 40.0,162.4 41.1,157.2 42.3,165.9 43.5,154.4 44.7,164.5 45.9,158.9 47.0,142.5 48.2,165.2 49.4,147.1 50.6,152.4 51.8,159.5 53.0,157.6 54.1,160.8 55.3,161.1 56.5,173.3 57.7,179.2 58.9,182.6 60.1,187.9 61.2,184.0 62.4,190.5 63.6,179.2 64.8,198.8 66.0,193.2 67.2,191.3 68.3,197.2 69.5,168.9 70.7,195.1 71.9,178.7 73.1,178.0 74.3,161.4 75.5,183.6 76.6,162.1 77.8,173.1 79.0,169.0 80.2,172.7 81.4,164.9 82.5,178.1 83.7,172.9 84.9,172.2 86.1,164.7 87.3,195.0 88.5,171.4 89.7,177.1 90.8,188.2 92.0,184.0 93.2,189.5 94.4,175.4 95.6,183.9 96.8,185.1 97.9,182.9 99.1,179.9 100.3,176.5 101.5,177.5 102.7,154.4 103.8,176.9 105.0,184.5 106.2,158.2 107.4,155.6 108.6,149.9 109.8,152.0 111.0,150.7 112.1,147.3 113.3,143.6 114.5,154.0 115.7,155.1 116.9,141.8 118.0,153.3 119.2,165.7 120.4,146.2 121.6,158.5 122.8,169.3 124.0,174.6 125.2,165.7 126.3,173.5 127.5,174.7 128.7,175.4 129.9,168.8 131.1,156.3 132.2,164.4 133.4,168.8 134.6,152.4 135.8,154.2 137.0,147.0 138.2,143.1 139.3,151.1 140.5,150.5 141.7,150.1 142.9,158.2 144.1,147.9 145.3,145.5 146.4,156.3 147.6,162.2 148.8,166.0 150.0,173.2 151.2,177.0 152.4,178.0 153.6,184.2 154.7,184.3 155.9,194.1 157.1,183.0 158.3,185.9 159.5,194.1 160.7,201.2 161.8,185.0 163.0,176.1 164.2,186.3 165.4,182.4 166.6,180.6 167.8,170.2 168.9,178.4 170.1,164.0 171.3,171.2 172.5,162.2 173.7,167.8 174.8,169.8 176.0,178.9 177.2,175.1 178.4,174.1 179.6,170.1 180.8,175.2 181.9,183.8 183.1,178.7 184.3,176.9 185.5,186.0 186.7,188.9 187.9,189.1 189.1,180.9 190.2,181.7 191.4,189.8 192.6,178.9 193.8,181.8 195.0,180.3 196.2,163.6 197.3,162.6 198.5,169.0 199.7,160.2 200.9,154.1 202.1,158.8 203.2,153.1 204.4,146.3 205.6,161.6 206.8,147.4 208.0,145.1 209.2,147.7 210.3,161.5 211.5,152.5 212.7,162.5 213.9,155.4 215.1,157.5 216.3,162.2 217.4,170.5 218.6,170.7 219.8,162.1 221.0,173.9 222.2,164.4 223.4,163.5 224.6,167.3 225.7,147.8 226.9,161.0 228.1,145.0 229.3,170.1 230.5,169.4 231.7,146.1 232.8,146.8 234.0,152.0 235.2,149.9 236.4,162.3 237.6,154.9 238.8,159.1 239.9,156.0 241.1,151.6 242.3,160.3 243.5,161.8 244.7,172.6 245.8,174.6 247.0,174.6 248.2,180.5 249.4,173.1 250.6,189.5 251.8,172.8 252.9,192.7 254.1,179.5 255.3,191.1 256.5,174.1 257.7,182.5 258.9,178.8 260.1,174.3 261.2,181.0 262.4,181.4 263.6,185.7 264.8,162.5 266.0,173.8 267.1,172.2 268.3,168.2 269.5,155.2 270.7,180.6 271.9,168.9 273.1,175.0 274.2,171.0 275.4,188.7 276.6,181.8 277.8,175.9 279.0,173.1 280.2,174.4 281.4,191.7 282.5,186.1 283.7,187.0 284.9,194.4 286.1,193.2 287.3,176.4 288.4,177.0 289.6,176.3 290.8,163.7 292.0,174.6"/>
</svg>
```

```html figure=outliers
<svg viewBox="0 0 300 194" role="img" aria-label="A scatter of rows on two features. Most rows form three groups: a small tight one, a small one of middle spread, and a larger loose one. Three single rows lie far from every group, each labelled outlier.">
  <style>.outliers-dot { fill: var(--muted); } .outliers-far { fill: var(--accent); }</style>
  <path class="fig-line" d="M16 8 V172 H292"/>
  <text class="fig-note" x="22" y="16">feature 2</text>
  <text class="fig-note" x="292" y="186" text-anchor="end">feature 1</text>
  <circle class="outliers-dot" cx="71.0" cy="65.4" r="2.2"/>
  <circle class="outliers-dot" cx="91.0" cy="57.4" r="2.2"/>
  <circle class="outliers-dot" cx="70.0" cy="61.4" r="2.2"/>
  <circle class="outliers-dot" cx="86.3" cy="71.9" r="2.2"/>
  <circle class="outliers-dot" cx="71.1" cy="50.4" r="2.2"/>
  <circle class="outliers-dot" cx="88.4" cy="66.3" r="2.2"/>
  <circle class="outliers-dot" cx="95.8" cy="70.8" r="2.2"/>
  <circle class="outliers-dot" cx="81.1" cy="59.5" r="2.2"/>
  <circle class="outliers-dot" cx="105.1" cy="59.4" r="2.2"/>
  <circle class="outliers-dot" cx="74.9" cy="51.8" r="2.2"/>
  <circle class="outliers-dot" cx="82.9" cy="63.3" r="2.2"/>
  <circle class="outliers-dot" cx="78.9" cy="61.4" r="2.2"/>
  <circle class="outliers-dot" cx="84.5" cy="68.2" r="2.2"/>
  <circle class="outliers-dot" cx="91.9" cy="63.9" r="2.2"/>
  <circle class="outliers-dot" cx="65.9" cy="68.3" r="2.2"/>
  <circle class="outliers-dot" cx="69.2" cy="60.5" r="2.2"/>
  <circle class="outliers-dot" cx="68.7" cy="62.0" r="2.2"/>
  <circle class="outliers-dot" cx="75.0" cy="63.9" r="2.2"/>
  <circle class="outliers-dot" cx="111.7" cy="61.6" r="2.2"/>
  <circle class="outliers-dot" cx="89.6" cy="50.1" r="2.2"/>
  <circle class="outliers-dot" cx="79.4" cy="68.0" r="2.2"/>
  <circle class="outliers-dot" cx="81.2" cy="65.3" r="2.2"/>
  <circle class="outliers-dot" cx="82.9" cy="52.9" r="2.2"/>
  <circle class="outliers-dot" cx="87.1" cy="54.7" r="2.2"/>
  <circle class="outliers-dot" cx="227.8" cy="65.4" r="2.2"/>
  <circle class="outliers-dot" cx="207.7" cy="74.0" r="2.2"/>
  <circle class="outliers-dot" cx="212.2" cy="63.8" r="2.2"/>
  <circle class="outliers-dot" cx="213.0" cy="71.9" r="2.2"/>
  <circle class="outliers-dot" cx="217.5" cy="84.6" r="2.2"/>
  <circle class="outliers-dot" cx="198.4" cy="60.7" r="2.2"/>
  <circle class="outliers-dot" cx="209.1" cy="82.0" r="2.2"/>
  <circle class="outliers-dot" cx="223.9" cy="67.6" r="2.2"/>
  <circle class="outliers-dot" cx="205.4" cy="82.6" r="2.2"/>
  <circle class="outliers-dot" cx="200.8" cy="77.5" r="2.2"/>
  <circle class="outliers-dot" cx="199.1" cy="63.8" r="2.2"/>
  <circle class="outliers-dot" cx="178.8" cy="67.3" r="2.2"/>
  <circle class="outliers-dot" cx="206.0" cy="99.7" r="2.2"/>
  <circle class="outliers-dot" cx="212.6" cy="91.9" r="2.2"/>
  <circle class="outliers-dot" cx="209.2" cy="85.9" r="2.2"/>
  <circle class="outliers-dot" cx="199.1" cy="87.1" r="2.2"/>
  <circle class="outliers-dot" cx="226.2" cy="68.4" r="2.2"/>
  <circle class="outliers-dot" cx="184.2" cy="107.3" r="2.2"/>
  <circle class="outliers-dot" cx="200.2" cy="90.5" r="2.2"/>
  <circle class="outliers-dot" cx="210.9" cy="54.7" r="2.2"/>
  <circle class="outliers-dot" cx="237.4" cy="104.2" r="2.2"/>
  <circle class="outliers-dot" cx="199.0" cy="86.8" r="2.2"/>
  <circle class="outliers-dot" cx="198.2" cy="59.0" r="2.2"/>
  <circle class="outliers-dot" cx="194.1" cy="80.4" r="2.2"/>
  <circle class="outliers-dot" cx="215.0" cy="86.1" r="2.2"/>
  <circle class="outliers-dot" cx="197.0" cy="97.0" r="2.2"/>
  <circle class="outliers-dot" cx="183.1" cy="87.5" r="2.2"/>
  <circle class="outliers-dot" cx="214.9" cy="69.0" r="2.2"/>
  <circle class="outliers-dot" cx="165.6" cy="58.6" r="2.2"/>
  <circle class="outliers-dot" cx="200.0" cy="83.0" r="2.2"/>
  <circle class="outliers-dot" cx="143.3" cy="130.0" r="2.2"/>
  <circle class="outliers-dot" cx="134.0" cy="139.9" r="2.2"/>
  <circle class="outliers-dot" cx="133.1" cy="121.8" r="2.2"/>
  <circle class="outliers-dot" cx="138.8" cy="149.9" r="2.2"/>
  <circle class="outliers-dot" cx="140.0" cy="130.5" r="2.2"/>
  <circle class="outliers-dot" cx="131.5" cy="137.3" r="2.2"/>
  <circle class="outliers-dot" cx="148.9" cy="139.7" r="2.2"/>
  <circle class="outliers-dot" cx="134.7" cy="145.3" r="2.2"/>
  <circle class="outliers-dot" cx="133.5" cy="147.2" r="2.2"/>
  <circle class="outliers-dot" cx="129.9" cy="133.2" r="2.2"/>
  <circle class="outliers-dot" cx="138.3" cy="144.5" r="2.2"/>
  <circle class="outliers-dot" cx="137.9" cy="137.8" r="2.2"/>
  <circle class="outliers-dot" cx="123.1" cy="131.7" r="2.2"/>
  <circle class="outliers-dot" cx="130.3" cy="132.8" r="2.2"/>
  <circle class="outliers-dot" cx="137.5" cy="134.0" r="2.2"/>
  <circle class="outliers-dot" cx="138.7" cy="136.5" r="2.2"/>
  <circle class="outliers-dot" cx="132.0" cy="136.7" r="2.2"/>
  <circle class="outliers-dot" cx="136.6" cy="141.1" r="2.2"/>
  <circle class="outliers-far" cx="40" cy="150" r="3.5"/>
  <circle class="outliers-far" cx="140" cy="18" r="3.5"/>
  <circle class="outliers-far" cx="272" cy="148" r="3.5"/>
  <text class="fig-text" x="48" y="154">outlier</text>
  <text class="fig-text" x="148" y="22">outlier</text>
  <text class="fig-text" x="264" y="152" text-anchor="end">outlier</text>
</svg>
```

```html figure=investigate
<svg viewBox="0 0 300 236" role="img" aria-label="A flow. An outlier leads to an investigation, which has three findings. A data error is noise: correct or remove it. Fraud is the goal: flag it; perhaps 2 or 3 in 500,000 payments. Real, not fraud: keep it, as with a bank's own error.">
  <defs>
    <marker id="investigate-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <rect class="fig-box" x="8.5" y="8.5" width="150" height="30" rx="4"/>
  <text class="fig-note" x="16" y="28">an outlier</text>
  <path class="fig-line" d="M40 38.5 V58" marker-end="url(#investigate-arrow)" data-to="investigate-check"/>
  <rect id="investigate-check" class="fig-box fig-focus" x="8.5" y="58.5" width="150" height="30" rx="4"/>
  <text class="fig-text" x="16" y="78">investigate</text>
  <path class="fig-line" d="M24 88.5 V211.5"/>
  <path class="fig-line" d="M24 123.5 H48" marker-end="url(#investigate-arrow)" data-to="investigate-error"/>
  <path class="fig-line" d="M24 167.5 H48" marker-end="url(#investigate-arrow)" data-to="investigate-fraud"/>
  <path class="fig-line" d="M24 211.5 H48" marker-end="url(#investigate-arrow)" data-to="investigate-real"/>
  <rect id="investigate-error" class="fig-box" x="48.5" y="108.5" width="112" height="30" rx="4"/>
  <text class="fig-text" x="56" y="128">data error</text>
  <text class="fig-note" x="170" y="120.5">noise: correct</text>
  <text class="fig-note" x="170" y="134.5">or remove it</text>
  <rect id="investigate-fraud" class="fig-box" x="48.5" y="152.5" width="112" height="30" rx="4"/>
  <text class="fig-text" x="56" y="172">fraud</text>
  <text class="fig-note" x="170" y="164.5">the goal: flag it</text>
  <text class="fig-note" x="170" y="178.5">2 or 3 in 500,000</text>
  <rect id="investigate-real" class="fig-box" x="48.5" y="196.5" width="112" height="30" rx="4"/>
  <text class="fig-text" x="56" y="216">real, not fraud</text>
  <text class="fig-note" x="170" y="208.5">keep it</text>
  <text class="fig-note" x="170" y="222.5">a bank's own error</text>
</svg>
```

```html figure=versus
<svg viewBox="0 0 300 212" role="img" aria-label="Two panels, each with a dashed rising line as the pattern and twelve rows. Top, noise: every row sits a little above or below the line. Bottom, outlier: eleven rows sit on the line and one row lies far below it.">
  <style>.versus-pattern { stroke-dasharray: 4 3; } .versus-hit { fill: var(--accent); } .versus-dot { fill: var(--muted); }</style>
  <text class="fig-text" x="8" y="16">Noise</text>
  <text class="fig-note" x="292" y="16" text-anchor="end">every row a little off</text>
  <path class="fig-line versus-pattern" d="M16 80 L284 40"/>
  <circle class="versus-hit" cx="24.0" cy="71.7" r="3"/>
  <circle class="versus-hit" cx="47.5" cy="68.4" r="3"/>
  <circle class="versus-hit" cx="71.0" cy="75.8" r="3"/>
  <circle class="versus-hit" cx="94.5" cy="56.3" r="3"/>
  <circle class="versus-hit" cx="118.0" cy="63.9" r="3"/>
  <circle class="versus-hit" cx="141.5" cy="49.3" r="3"/>
  <circle class="versus-hit" cx="165.0" cy="64.4" r="3"/>
  <circle class="versus-hit" cx="188.5" cy="55.5" r="3"/>
  <circle class="versus-hit" cx="212.0" cy="58.9" r="3"/>
  <circle class="versus-hit" cx="235.5" cy="44.2" r="3"/>
  <circle class="versus-hit" cx="259.0" cy="46.1" r="3"/>
  <circle class="versus-hit" cx="282.5" cy="38.5" r="3"/>
  <text class="fig-text" x="8" y="122">Outlier</text>
  <text class="fig-note" x="292" y="122" text-anchor="end">one row far off</text>
  <path class="fig-line versus-pattern" d="M16 186 L284 146"/>
  <circle class="versus-dot" cx="24.0" cy="184.8" r="3"/>
  <circle class="versus-dot" cx="47.5" cy="181.3" r="3"/>
  <circle class="versus-dot" cx="71.0" cy="177.8" r="3"/>
  <circle class="versus-dot" cx="94.5" cy="174.3" r="3"/>
  <circle class="versus-dot" cx="118.0" cy="170.8" r="3"/>
  <circle class="versus-dot" cx="141.5" cy="167.3" r="3"/>
  <circle class="versus-dot" cx="165.0" cy="163.8" r="3"/>
  <circle class="versus-hit" cx="188.5" cy="196" r="3.5"/>
  <circle class="versus-dot" cx="212.0" cy="156.7" r="3"/>
  <circle class="versus-dot" cx="235.5" cy="153.2" r="3"/>
  <circle class="versus-dot" cx="259.0" cy="149.7" r="3"/>
  <circle class="versus-dot" cx="282.5" cy="146.2" r="3"/>
</svg>
```
