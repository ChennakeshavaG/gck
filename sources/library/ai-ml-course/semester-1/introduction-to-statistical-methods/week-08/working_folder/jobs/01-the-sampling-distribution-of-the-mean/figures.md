## Figures

```html figure=pairs
<svg viewBox="0 0 300 278" role="img" aria-label="A 3 by 3 table of the means of all pairs from 2, 4, 6. Below, on one axis, the three numbers and the nine means: one mean of 2, two of 3, three of 4, two of 5, one of 6. Both balance at 4.">
  <style>.pairs-cell { fill: var(--surface); stroke: var(--muted); } .pairs-mid { fill: var(--accent); fill-opacity: 0.35; } .pairs-pop { fill: var(--muted); } .pairs-dot { fill: var(--accent); } .pairs-ring { fill: var(--bg); stroke: var(--fg); stroke-width: 2; }</style>
  <text class="fig-note" x="182" y="16" text-anchor="middle">second number</text>
  <text class="fig-note" x="8" y="86">first number</text>
  <text class="fig-note" x="138" y="36" text-anchor="middle">2</text>
  <text class="fig-note" x="102" y="62" text-anchor="middle">2</text>
  <rect class="pairs-cell" x="116" y="44" width="44" height="28"/>
  <text class="fig-text" x="138" y="62" text-anchor="middle">2</text>
  <rect class="pairs-cell" x="160" y="44" width="44" height="28"/>
  <text class="fig-text" x="182" y="62" text-anchor="middle">3</text>
  <rect class="pairs-cell pairs-mid" x="204" y="44" width="44" height="28"/>
  <text class="fig-text" x="226" y="62" text-anchor="middle">4</text>
  <text class="fig-note" x="182" y="36" text-anchor="middle">4</text>
  <text class="fig-note" x="102" y="90" text-anchor="middle">4</text>
  <rect class="pairs-cell" x="116" y="72" width="44" height="28"/>
  <text class="fig-text" x="138" y="90" text-anchor="middle">3</text>
  <rect class="pairs-cell pairs-mid" x="160" y="72" width="44" height="28"/>
  <text class="fig-text" x="182" y="90" text-anchor="middle">4</text>
  <rect class="pairs-cell" x="204" y="72" width="44" height="28"/>
  <text class="fig-text" x="226" y="90" text-anchor="middle">5</text>
  <text class="fig-note" x="226" y="36" text-anchor="middle">6</text>
  <text class="fig-note" x="102" y="118" text-anchor="middle">6</text>
  <rect class="pairs-cell pairs-mid" x="116" y="100" width="44" height="28"/>
  <text class="fig-text" x="138" y="118" text-anchor="middle">4</text>
  <rect class="pairs-cell" x="160" y="100" width="44" height="28"/>
  <text class="fig-text" x="182" y="118" text-anchor="middle">5</text>
  <rect class="pairs-cell" x="204" y="100" width="44" height="28"/>
  <text class="fig-text" x="226" y="118" text-anchor="middle">6</text>
  <text class="fig-note" x="8" y="154">population: 3 numbers</text>
  <circle class="pairs-pop" cx="40" cy="172" r="5"/>
  <circle class="pairs-pop" cx="150" cy="172" r="5"/>
  <circle class="pairs-pop" cx="260" cy="172" r="5"/>
  <line class="fig-line" x1="24" y1="180" x2="276" y2="180"/>
  <text class="fig-text" x="8" y="204">means: 9 samples</text>
  <circle class="pairs-dot" cx="40" cy="240" r="5"/>
  <circle class="pairs-dot" cx="95" cy="240" r="5"/>
  <circle class="pairs-dot" cx="95" cy="227" r="5"/>
  <circle class="pairs-dot" cx="150" cy="240" r="5"/>
  <circle class="pairs-dot" cx="150" cy="227" r="5"/>
  <circle class="pairs-dot" cx="150" cy="214" r="5"/>
  <circle class="pairs-dot" cx="205" cy="240" r="5"/>
  <circle class="pairs-dot" cx="205" cy="227" r="5"/>
  <circle class="pairs-dot" cx="260" cy="240" r="5"/>
  <line class="fig-line" x1="24" y1="248" x2="276" y2="248"/>
  <circle class="pairs-ring" cx="150" cy="180" r="5"/>
  <circle class="pairs-ring" cx="150" cy="248" r="5"/>
  <text class="fig-note" x="40" y="268" text-anchor="middle">2</text>
  <text class="fig-note" x="95" y="268" text-anchor="middle">3</text>
  <text class="fig-note" x="150" y="268" text-anchor="middle">4</text>
  <text class="fig-note" x="205" y="268" text-anchor="middle">5</text>
  <text class="fig-note" x="260" y="268" text-anchor="middle">6</text>
</svg>
```

```html figure=means
<svg viewBox="0 0 300 238" role="img" aria-label="An 8 by 8 table of the means of all 64 pairs from 54, 55, 59, 63, 64, 68, 69, 70. The shade shows how many means share the interval. The 17 means from 61.25 to 63.75 are darkest and outlined, along the diagonal from bottom left to top right.">
  <style>.means-cell { fill: var(--accent); stroke: var(--line); } .means-mid { fill: none; stroke: var(--accent); stroke-width: 2; }</style>
  <text class="fig-note" x="166" y="14" text-anchor="middle">second number</text>
  <text class="fig-note" x="8" y="14">first</text>
  <text class="fig-note" x="39" y="32" text-anchor="middle">54</text>
  <text class="fig-note" x="11" y="54" text-anchor="middle">54</text>
  <text class="fig-note" x="73" y="32" text-anchor="middle">55</text>
  <text class="fig-note" x="11" y="78" text-anchor="middle">55</text>
  <text class="fig-note" x="107" y="32" text-anchor="middle">59</text>
  <text class="fig-note" x="11" y="102" text-anchor="middle">59</text>
  <text class="fig-note" x="141" y="32" text-anchor="middle">63</text>
  <text class="fig-note" x="11" y="126" text-anchor="middle">63</text>
  <text class="fig-note" x="175" y="32" text-anchor="middle">64</text>
  <text class="fig-note" x="11" y="150" text-anchor="middle">64</text>
  <text class="fig-note" x="209" y="32" text-anchor="middle">68</text>
  <text class="fig-note" x="11" y="174" text-anchor="middle">68</text>
  <text class="fig-note" x="243" y="32" text-anchor="middle">69</text>
  <text class="fig-note" x="11" y="198" text-anchor="middle">69</text>
  <text class="fig-note" x="277" y="32" text-anchor="middle">70</text>
  <text class="fig-note" x="11" y="222" text-anchor="middle">70</text>
  <rect class="means-cell" x="22" y="38" width="34" height="24" fill-opacity="0.08"/>
  <text class="fig-text" x="39" y="54" text-anchor="middle">54</text>
  <rect class="means-cell" x="56" y="38" width="34" height="24" fill-opacity="0.08"/>
  <text class="fig-text" x="73" y="54" text-anchor="middle">54.5</text>
  <rect class="means-cell" x="90" y="38" width="34" height="24" fill-opacity="0.13"/>
  <text class="fig-text" x="107" y="54" text-anchor="middle">56.5</text>
  <rect class="means-cell" x="124" y="38" width="34" height="24" fill-opacity="0.13"/>
  <text class="fig-text" x="141" y="54" text-anchor="middle">58.5</text>
  <rect class="means-cell" x="158" y="38" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="175" y="54" text-anchor="middle">59</text>
  <rect class="means-cell" x="192" y="38" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="209" y="54" text-anchor="middle">61</text>
  <rect class="means-cell" x="226" y="38" width="34" height="24" fill-opacity="0.36"/>
  <text class="fig-text" x="243" y="54" text-anchor="middle">61.5</text>
  <rect class="means-cell" x="260" y="38" width="34" height="24" fill-opacity="0.36"/>
  <text class="fig-text" x="277" y="54" text-anchor="middle">62</text>
  <rect class="means-cell" x="22" y="62" width="34" height="24" fill-opacity="0.08"/>
  <text class="fig-text" x="39" y="78" text-anchor="middle">54.5</text>
  <rect class="means-cell" x="56" y="62" width="34" height="24" fill-opacity="0.08"/>
  <text class="fig-text" x="73" y="78" text-anchor="middle">55</text>
  <rect class="means-cell" x="90" y="62" width="34" height="24" fill-opacity="0.13"/>
  <text class="fig-text" x="107" y="78" text-anchor="middle">57</text>
  <rect class="means-cell" x="124" y="62" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="141" y="78" text-anchor="middle">59</text>
  <rect class="means-cell" x="158" y="62" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="175" y="78" text-anchor="middle">59.5</text>
  <rect class="means-cell" x="192" y="62" width="34" height="24" fill-opacity="0.36"/>
  <text class="fig-text" x="209" y="78" text-anchor="middle">61.5</text>
  <rect class="means-cell" x="226" y="62" width="34" height="24" fill-opacity="0.36"/>
  <text class="fig-text" x="243" y="78" text-anchor="middle">62</text>
  <rect class="means-cell" x="260" y="62" width="34" height="24" fill-opacity="0.36"/>
  <text class="fig-text" x="277" y="78" text-anchor="middle">62.5</text>
  <rect class="means-cell" x="22" y="86" width="34" height="24" fill-opacity="0.13"/>
  <text class="fig-text" x="39" y="102" text-anchor="middle">56.5</text>
  <rect class="means-cell" x="56" y="86" width="34" height="24" fill-opacity="0.13"/>
  <text class="fig-text" x="73" y="102" text-anchor="middle">57</text>
  <rect class="means-cell" x="90" y="86" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="107" y="102" text-anchor="middle">59</text>
  <rect class="means-cell" x="124" y="86" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="141" y="102" text-anchor="middle">61</text>
  <rect class="means-cell" x="158" y="86" width="34" height="24" fill-opacity="0.36"/>
  <text class="fig-text" x="175" y="102" text-anchor="middle">61.5</text>
  <rect class="means-cell" x="192" y="86" width="34" height="24" fill-opacity="0.36"/>
  <text class="fig-text" x="209" y="102" text-anchor="middle">63.5</text>
  <rect class="means-cell" x="226" y="86" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="243" y="102" text-anchor="middle">64</text>
  <rect class="means-cell" x="260" y="86" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="277" y="102" text-anchor="middle">64.5</text>
  <rect class="means-cell" x="22" y="110" width="34" height="24" fill-opacity="0.13"/>
  <text class="fig-text" x="39" y="126" text-anchor="middle">58.5</text>
  <rect class="means-cell" x="56" y="110" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="73" y="126" text-anchor="middle">59</text>
  <rect class="means-cell" x="90" y="110" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="107" y="126" text-anchor="middle">61</text>
  <rect class="means-cell" x="124" y="110" width="34" height="24" fill-opacity="0.36"/>
  <text class="fig-text" x="141" y="126" text-anchor="middle">63</text>
  <rect class="means-cell" x="158" y="110" width="34" height="24" fill-opacity="0.36"/>
  <text class="fig-text" x="175" y="126" text-anchor="middle">63.5</text>
  <rect class="means-cell" x="192" y="110" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="209" y="126" text-anchor="middle">65.5</text>
  <rect class="means-cell" x="226" y="110" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="243" y="126" text-anchor="middle">66</text>
  <rect class="means-cell" x="260" y="110" width="34" height="24" fill-opacity="0.19"/>
  <text class="fig-text" x="277" y="126" text-anchor="middle">66.5</text>
  <rect class="means-cell" x="22" y="134" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="39" y="150" text-anchor="middle">59</text>
  <rect class="means-cell" x="56" y="134" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="73" y="150" text-anchor="middle">59.5</text>
  <rect class="means-cell" x="90" y="134" width="34" height="24" fill-opacity="0.36"/>
  <text class="fig-text" x="107" y="150" text-anchor="middle">61.5</text>
  <rect class="means-cell" x="124" y="134" width="34" height="24" fill-opacity="0.36"/>
  <text class="fig-text" x="141" y="150" text-anchor="middle">63.5</text>
  <rect class="means-cell" x="158" y="134" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="175" y="150" text-anchor="middle">64</text>
  <rect class="means-cell" x="192" y="134" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="209" y="150" text-anchor="middle">66</text>
  <rect class="means-cell" x="226" y="134" width="34" height="24" fill-opacity="0.19"/>
  <text class="fig-text" x="243" y="150" text-anchor="middle">66.5</text>
  <rect class="means-cell" x="260" y="134" width="34" height="24" fill-opacity="0.19"/>
  <text class="fig-text" x="277" y="150" text-anchor="middle">67</text>
  <rect class="means-cell" x="22" y="158" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="39" y="174" text-anchor="middle">61</text>
  <rect class="means-cell" x="56" y="158" width="34" height="24" fill-opacity="0.36"/>
  <text class="fig-text" x="73" y="174" text-anchor="middle">61.5</text>
  <rect class="means-cell" x="90" y="158" width="34" height="24" fill-opacity="0.36"/>
  <text class="fig-text" x="107" y="174" text-anchor="middle">63.5</text>
  <rect class="means-cell" x="124" y="158" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="141" y="174" text-anchor="middle">65.5</text>
  <rect class="means-cell" x="158" y="158" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="175" y="174" text-anchor="middle">66</text>
  <rect class="means-cell" x="192" y="158" width="34" height="24" fill-opacity="0.19"/>
  <text class="fig-text" x="209" y="174" text-anchor="middle">68</text>
  <rect class="means-cell" x="226" y="158" width="34" height="24" fill-opacity="0.19"/>
  <text class="fig-text" x="243" y="174" text-anchor="middle">68.5</text>
  <rect class="means-cell" x="260" y="158" width="34" height="24" fill-opacity="0.13"/>
  <text class="fig-text" x="277" y="174" text-anchor="middle">69</text>
  <rect class="means-cell" x="22" y="182" width="34" height="24" fill-opacity="0.36"/>
  <text class="fig-text" x="39" y="198" text-anchor="middle">61.5</text>
  <rect class="means-cell" x="56" y="182" width="34" height="24" fill-opacity="0.36"/>
  <text class="fig-text" x="73" y="198" text-anchor="middle">62</text>
  <rect class="means-cell" x="90" y="182" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="107" y="198" text-anchor="middle">64</text>
  <rect class="means-cell" x="124" y="182" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="141" y="198" text-anchor="middle">66</text>
  <rect class="means-cell" x="158" y="182" width="34" height="24" fill-opacity="0.19"/>
  <text class="fig-text" x="175" y="198" text-anchor="middle">66.5</text>
  <rect class="means-cell" x="192" y="182" width="34" height="24" fill-opacity="0.19"/>
  <text class="fig-text" x="209" y="198" text-anchor="middle">68.5</text>
  <rect class="means-cell" x="226" y="182" width="34" height="24" fill-opacity="0.13"/>
  <text class="fig-text" x="243" y="198" text-anchor="middle">69</text>
  <rect class="means-cell" x="260" y="182" width="34" height="24" fill-opacity="0.13"/>
  <text class="fig-text" x="277" y="198" text-anchor="middle">69.5</text>
  <rect class="means-cell" x="22" y="206" width="34" height="24" fill-opacity="0.36"/>
  <text class="fig-text" x="39" y="222" text-anchor="middle">62</text>
  <rect class="means-cell" x="56" y="206" width="34" height="24" fill-opacity="0.36"/>
  <text class="fig-text" x="73" y="222" text-anchor="middle">62.5</text>
  <rect class="means-cell" x="90" y="206" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="107" y="222" text-anchor="middle">64.5</text>
  <rect class="means-cell" x="124" y="206" width="34" height="24" fill-opacity="0.19"/>
  <text class="fig-text" x="141" y="222" text-anchor="middle">66.5</text>
  <rect class="means-cell" x="158" y="206" width="34" height="24" fill-opacity="0.19"/>
  <text class="fig-text" x="175" y="222" text-anchor="middle">67</text>
  <rect class="means-cell" x="192" y="206" width="34" height="24" fill-opacity="0.13"/>
  <text class="fig-text" x="209" y="222" text-anchor="middle">69</text>
  <rect class="means-cell" x="226" y="206" width="34" height="24" fill-opacity="0.13"/>
  <text class="fig-text" x="243" y="222" text-anchor="middle">69.5</text>
  <rect class="means-cell" x="260" y="206" width="34" height="24" fill-opacity="0.13"/>
  <text class="fig-text" x="277" y="222" text-anchor="middle">70</text>
  <rect class="means-mid" x="226" y="38" width="34" height="24"/>
  <rect class="means-mid" x="260" y="38" width="34" height="24"/>
  <rect class="means-mid" x="192" y="62" width="34" height="24"/>
  <rect class="means-mid" x="226" y="62" width="34" height="24"/>
  <rect class="means-mid" x="260" y="62" width="34" height="24"/>
  <rect class="means-mid" x="158" y="86" width="34" height="24"/>
  <rect class="means-mid" x="192" y="86" width="34" height="24"/>
  <rect class="means-mid" x="124" y="110" width="34" height="24"/>
  <rect class="means-mid" x="158" y="110" width="34" height="24"/>
  <rect class="means-mid" x="90" y="134" width="34" height="24"/>
  <rect class="means-mid" x="124" y="134" width="34" height="24"/>
  <rect class="means-mid" x="56" y="158" width="34" height="24"/>
  <rect class="means-mid" x="90" y="158" width="34" height="24"/>
  <rect class="means-mid" x="22" y="182" width="34" height="24"/>
  <rect class="means-mid" x="56" y="182" width="34" height="24"/>
  <rect class="means-mid" x="22" y="206" width="34" height="24"/>
  <rect class="means-mid" x="56" y="206" width="34" height="24"/>
</svg>
```

```html figure=piles
<svg viewBox="0 0 300 352" role="img" aria-label="Two histograms on one axis. The population of 8 has counts 2, 0, 1, 1, 1, 1, 2, flat with a gap. The 64 means have counts 4, 6, 11, 17, 11, 9, 6, with one peak in the middle. Both have mean 62.75; the SDs are 5.83 and 4.12.">
  <style>.piles-pop { fill: var(--muted); fill-opacity: 0.4; stroke: var(--muted); } .piles-bar { fill: var(--accent); fill-opacity: 0.55; stroke: var(--accent); } .piles-sd { fill: none; stroke: var(--fg); stroke-width: 2; } .piles-ring { fill: var(--bg); stroke: var(--fg); stroke-width: 2; }</style>
  <text class="fig-note" x="8" y="12">population: 8 numbers</text>
  <rect class="piles-pop" x="17.0" y="41.0" width="36.29" height="75.0"/>
  <text class="fig-note" x="35.14" y="36" text-anchor="middle">2</text>
  <text class="fig-note" x="73.43" y="111" text-anchor="middle">0</text>
  <rect class="piles-pop" x="93.57" y="78.5" width="36.29" height="37.5"/>
  <text class="fig-note" x="111.71" y="73.5" text-anchor="middle">1</text>
  <rect class="piles-pop" x="131.86" y="78.5" width="36.29" height="37.5"/>
  <text class="fig-note" x="150" y="73.5" text-anchor="middle">1</text>
  <rect class="piles-pop" x="170.14" y="78.5" width="36.29" height="37.5"/>
  <text class="fig-note" x="188.28" y="73.5" text-anchor="middle">1</text>
  <rect class="piles-pop" x="208.43" y="78.5" width="36.29" height="37.5"/>
  <text class="fig-note" x="226.57" y="73.5" text-anchor="middle">1</text>
  <rect class="piles-pop" x="246.71" y="41.0" width="36.29" height="75.0"/>
  <text class="fig-note" x="264.85" y="36" text-anchor="middle">2</text>
  <line class="fig-line" x1="12" y1="116" x2="288" y2="116"/>
  <line class="fig-line" x1="35.14" y1="116" x2="35.14" y2="120"/>
  <text class="fig-note" x="35.14" y="132" text-anchor="middle">55</text>
  <line class="fig-line" x1="111.71" y1="116" x2="111.71" y2="120"/>
  <text class="fig-note" x="111.71" y="132" text-anchor="middle">60</text>
  <line class="fig-line" x1="188.29" y1="116" x2="188.29" y2="120"/>
  <text class="fig-note" x="188.29" y="132" text-anchor="middle">65</text>
  <line class="fig-line" x1="264.86" y1="116" x2="264.86" y2="120"/>
  <text class="fig-note" x="264.86" y="132" text-anchor="middle">70</text>
  <path class="piles-sd" d="M64.61 146 H243.04 M64.61 141 V151 M243.04 141 V151"/>
  <circle class="piles-ring" cx="153.83" cy="146" r="4"/>
  <text class="fig-note" x="153.83" y="166" text-anchor="middle">SD 5.83 each side</text>
  <text class="fig-text" x="8" y="188">means: 64 samples of 2</text>
  <rect class="piles-bar" x="17.0" y="273.25" width="36.29" height="18.75"/>
  <text class="fig-text" x="35.14" y="268.25" text-anchor="middle">4</text>
  <rect class="piles-bar" x="55.29" y="263.88" width="36.29" height="28.12"/>
  <text class="fig-text" x="73.43" y="258.88" text-anchor="middle">6</text>
  <rect class="piles-bar" x="93.57" y="240.44" width="36.29" height="51.56"/>
  <text class="fig-text" x="111.71" y="235.44" text-anchor="middle">11</text>
  <rect class="piles-bar" x="131.86" y="212.31" width="36.29" height="79.69"/>
  <text class="fig-text" x="150" y="207.31" text-anchor="middle">17</text>
  <rect class="piles-bar" x="170.14" y="240.44" width="36.29" height="51.56"/>
  <text class="fig-text" x="188.28" y="235.44" text-anchor="middle">11</text>
  <rect class="piles-bar" x="208.43" y="249.81" width="36.29" height="42.19"/>
  <text class="fig-text" x="226.57" y="244.81" text-anchor="middle">9</text>
  <rect class="piles-bar" x="246.71" y="263.88" width="36.29" height="28.12"/>
  <text class="fig-text" x="264.85" y="258.88" text-anchor="middle">6</text>
  <line class="fig-line" x1="12" y1="292" x2="288" y2="292"/>
  <line class="fig-line" x1="35.14" y1="292" x2="35.14" y2="296"/>
  <text class="fig-note" x="35.14" y="308" text-anchor="middle">55</text>
  <line class="fig-line" x1="111.71" y1="292" x2="111.71" y2="296"/>
  <text class="fig-note" x="111.71" y="308" text-anchor="middle">60</text>
  <line class="fig-line" x1="188.29" y1="292" x2="188.29" y2="296"/>
  <text class="fig-note" x="188.29" y="308" text-anchor="middle">65</text>
  <line class="fig-line" x1="264.86" y1="292" x2="264.86" y2="296"/>
  <text class="fig-note" x="264.86" y="308" text-anchor="middle">70</text>
  <path class="piles-sd" d="M90.74 322 H216.91 M90.74 317 V327 M216.91 317 V327"/>
  <circle class="piles-ring" cx="153.83" cy="322" r="4"/>
  <text class="fig-note" x="153.83" y="342" text-anchor="middle">SD 4.12 each side</text>
</svg>
```

```html figure=root
<svg viewBox="0 0 300 218" role="img" aria-label="The standard error falls as the sample size grows, fast at first and then slowly: 5.83 at n = 1, 2.91 at 4, 1.46 at 16, 0.97 at 36.">
  <style>.root-curve { fill: none; stroke: var(--accent); stroke-width: 2; } .root-dot { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">standard error</text>
  <text class="fig-note" x="18" y="180" text-anchor="middle">0</text>
  <text class="fig-note" x="18" y="132" text-anchor="middle">2</text>
  <text class="fig-note" x="18" y="84" text-anchor="middle">4</text>
  <text class="fig-note" x="18" y="36" text-anchor="middle">6</text>
  <line class="fig-line" x1="32" y1="176" x2="288" y2="176"/>
  <line class="fig-line" x1="32" y1="27.2" x2="32" y2="176"/>
  <path class="root-curve" d="M39.0 36.19 L40.75 50.95 L42.5 61.84 L44.25 70.31 L46.0 77.14 L47.75 82.79 L49.5 87.57 L51.25 91.69 L53.0 95.28 L54.75 98.45 L56.5 101.27 L58.25 103.8 L60.0 106.09 L61.75 108.18 L63.5 110.09 L65.25 111.85 L67.0 113.47 L68.75 114.98 L70.5 116.38 L72.25 117.69 L74.0 118.92 L75.75 120.07 L77.5 121.16 L79.25 122.19 L81.0 123.16 L82.75 124.07 L84.5 124.95 L86.25 125.78 L88 126.57 L95 129.4 L102 131.79 L109 133.84 L116 135.64 L123 137.22 L130 138.63 L137 139.9 L144 141.05 L151 142.09 L158 143.05 L165 143.92 L172 144.74 L179 145.49 L186 146.19 L193 146.85 L200 147.46 L207 148.04 L214 148.58 L221 149.09 L228 149.58 L235 150.04 L242 150.47 L249 150.89 L256 151.28 L263 151.66 L270 152.02 L277 152.37 L284 152.7"/>
  <circle class="root-dot" cx="39" cy="36.19" r="4.5"/>
  <text class="fig-text" x="49" y="40.19">5.83</text>
  <line class="fig-line" x1="39" y1="176" x2="39" y2="180"/>
  <text class="fig-note" x="39" y="193" text-anchor="middle">1</text>
  <circle class="root-dot" cx="60" cy="106.09" r="4.5"/>
  <text class="fig-text" x="70" y="102.09">2.91</text>
  <line class="fig-line" x1="60" y1="176" x2="60" y2="180"/>
  <text class="fig-note" x="60" y="193" text-anchor="middle">4</text>
  <circle class="root-dot" cx="144" cy="141.05" r="4.5"/>
  <text class="fig-text" x="144" y="130.05" text-anchor="middle">1.46</text>
  <line class="fig-line" x1="144" y1="176" x2="144" y2="180"/>
  <text class="fig-note" x="144" y="193" text-anchor="middle">16</text>
  <circle class="root-dot" cx="284" cy="152.7" r="4.5"/>
  <text class="fig-text" x="282" y="141.7" text-anchor="middle">0.97</text>
  <line class="fig-line" x1="284" y1="176" x2="284" y2="180"/>
  <text class="fig-note" x="284" y="193" text-anchor="middle">36</text>
  <text class="fig-note" x="160" y="210" text-anchor="middle">sample size n</text>
</svg>
```
