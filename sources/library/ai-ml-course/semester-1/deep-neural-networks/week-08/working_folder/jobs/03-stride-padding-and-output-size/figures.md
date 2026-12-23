## Figures

```html figure=stride
<svg viewBox="0 0 300 214" role="img" aria-label="A 5 by 5 image and a 3 by 3 kernel. Top row, stride 1: the kernel sits at columns 0 to 2, then 1 to 3, then 2 to 4, one pixel further right each time; 9 positions in all give a 3 by 3 map. Bottom row, stride 2: the kernel sits at the top left, then two pixels to the right, then two pixels down at the left, then two down and two right; 4 positions give a 2 by 2 map.">
<style>.stride-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .stride-win { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); stroke-width: 1.5; } .stride-out { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .stride-new { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .stride-dot { fill: var(--muted); }</style>
<text class="fig-text" x="8" y="16">stride 1</text>
<text class="fig-note" x="232" y="16" text-anchor="end">1 pixel per step</text>
<g data-count="25"><rect class="stride-cell" x="8.5" y="26.5" width="10" height="10" data-item/><rect class="stride-cell" x="18.5" y="26.5" width="10" height="10" data-item/><rect class="stride-cell" x="28.5" y="26.5" width="10" height="10" data-item/><rect class="stride-cell" x="38.5" y="26.5" width="10" height="10" data-item/><rect class="stride-cell" x="48.5" y="26.5" width="10" height="10" data-item/><rect class="stride-cell" x="8.5" y="36.5" width="10" height="10" data-item/><rect class="stride-cell" x="18.5" y="36.5" width="10" height="10" data-item/><rect class="stride-cell" x="28.5" y="36.5" width="10" height="10" data-item/><rect class="stride-cell" x="38.5" y="36.5" width="10" height="10" data-item/><rect class="stride-cell" x="48.5" y="36.5" width="10" height="10" data-item/><rect class="stride-cell" x="8.5" y="46.5" width="10" height="10" data-item/><rect class="stride-cell" x="18.5" y="46.5" width="10" height="10" data-item/><rect class="stride-cell" x="28.5" y="46.5" width="10" height="10" data-item/><rect class="stride-cell" x="38.5" y="46.5" width="10" height="10" data-item/><rect class="stride-cell" x="48.5" y="46.5" width="10" height="10" data-item/><rect class="stride-cell" x="8.5" y="56.5" width="10" height="10" data-item/><rect class="stride-cell" x="18.5" y="56.5" width="10" height="10" data-item/><rect class="stride-cell" x="28.5" y="56.5" width="10" height="10" data-item/><rect class="stride-cell" x="38.5" y="56.5" width="10" height="10" data-item/><rect class="stride-cell" x="48.5" y="56.5" width="10" height="10" data-item/><rect class="stride-cell" x="8.5" y="66.5" width="10" height="10" data-item/><rect class="stride-cell" x="18.5" y="66.5" width="10" height="10" data-item/><rect class="stride-cell" x="28.5" y="66.5" width="10" height="10" data-item/><rect class="stride-cell" x="38.5" y="66.5" width="10" height="10" data-item/><rect class="stride-cell" x="48.5" y="66.5" width="10" height="10" data-item/></g><rect class="stride-win" x="8.5" y="26.5" width="30" height="30"/>
<text class="fig-note" x="33" y="90" text-anchor="middle">1</text>
<g data-count="25"><rect class="stride-cell" x="66.5" y="26.5" width="10" height="10" data-item/><rect class="stride-cell" x="76.5" y="26.5" width="10" height="10" data-item/><rect class="stride-cell" x="86.5" y="26.5" width="10" height="10" data-item/><rect class="stride-cell" x="96.5" y="26.5" width="10" height="10" data-item/><rect class="stride-cell" x="106.5" y="26.5" width="10" height="10" data-item/><rect class="stride-cell" x="66.5" y="36.5" width="10" height="10" data-item/><rect class="stride-cell" x="76.5" y="36.5" width="10" height="10" data-item/><rect class="stride-cell" x="86.5" y="36.5" width="10" height="10" data-item/><rect class="stride-cell" x="96.5" y="36.5" width="10" height="10" data-item/><rect class="stride-cell" x="106.5" y="36.5" width="10" height="10" data-item/><rect class="stride-cell" x="66.5" y="46.5" width="10" height="10" data-item/><rect class="stride-cell" x="76.5" y="46.5" width="10" height="10" data-item/><rect class="stride-cell" x="86.5" y="46.5" width="10" height="10" data-item/><rect class="stride-cell" x="96.5" y="46.5" width="10" height="10" data-item/><rect class="stride-cell" x="106.5" y="46.5" width="10" height="10" data-item/><rect class="stride-cell" x="66.5" y="56.5" width="10" height="10" data-item/><rect class="stride-cell" x="76.5" y="56.5" width="10" height="10" data-item/><rect class="stride-cell" x="86.5" y="56.5" width="10" height="10" data-item/><rect class="stride-cell" x="96.5" y="56.5" width="10" height="10" data-item/><rect class="stride-cell" x="106.5" y="56.5" width="10" height="10" data-item/><rect class="stride-cell" x="66.5" y="66.5" width="10" height="10" data-item/><rect class="stride-cell" x="76.5" y="66.5" width="10" height="10" data-item/><rect class="stride-cell" x="86.5" y="66.5" width="10" height="10" data-item/><rect class="stride-cell" x="96.5" y="66.5" width="10" height="10" data-item/><rect class="stride-cell" x="106.5" y="66.5" width="10" height="10" data-item/></g><rect class="stride-win" x="76.5" y="26.5" width="30" height="30"/>
<text class="fig-note" x="91" y="90" text-anchor="middle">2</text>
<g data-count="25"><rect class="stride-cell" x="124.5" y="26.5" width="10" height="10" data-item/><rect class="stride-cell" x="134.5" y="26.5" width="10" height="10" data-item/><rect class="stride-cell" x="144.5" y="26.5" width="10" height="10" data-item/><rect class="stride-cell" x="154.5" y="26.5" width="10" height="10" data-item/><rect class="stride-cell" x="164.5" y="26.5" width="10" height="10" data-item/><rect class="stride-cell" x="124.5" y="36.5" width="10" height="10" data-item/><rect class="stride-cell" x="134.5" y="36.5" width="10" height="10" data-item/><rect class="stride-cell" x="144.5" y="36.5" width="10" height="10" data-item/><rect class="stride-cell" x="154.5" y="36.5" width="10" height="10" data-item/><rect class="stride-cell" x="164.5" y="36.5" width="10" height="10" data-item/><rect class="stride-cell" x="124.5" y="46.5" width="10" height="10" data-item/><rect class="stride-cell" x="134.5" y="46.5" width="10" height="10" data-item/><rect class="stride-cell" x="144.5" y="46.5" width="10" height="10" data-item/><rect class="stride-cell" x="154.5" y="46.5" width="10" height="10" data-item/><rect class="stride-cell" x="164.5" y="46.5" width="10" height="10" data-item/><rect class="stride-cell" x="124.5" y="56.5" width="10" height="10" data-item/><rect class="stride-cell" x="134.5" y="56.5" width="10" height="10" data-item/><rect class="stride-cell" x="144.5" y="56.5" width="10" height="10" data-item/><rect class="stride-cell" x="154.5" y="56.5" width="10" height="10" data-item/><rect class="stride-cell" x="164.5" y="56.5" width="10" height="10" data-item/><rect class="stride-cell" x="124.5" y="66.5" width="10" height="10" data-item/><rect class="stride-cell" x="134.5" y="66.5" width="10" height="10" data-item/><rect class="stride-cell" x="144.5" y="66.5" width="10" height="10" data-item/><rect class="stride-cell" x="154.5" y="66.5" width="10" height="10" data-item/><rect class="stride-cell" x="164.5" y="66.5" width="10" height="10" data-item/></g><rect class="stride-win" x="144.5" y="26.5" width="30" height="30"/>
<text class="fig-note" x="149" y="90" text-anchor="middle">3</text>
<text class="fig-note" x="207" y="55" text-anchor="middle">+6 more</text>
<g data-count="9">
<rect class="stride-new" x="244.5" y="30.5" width="14" height="14" data-item/>
<rect class="stride-new" x="258.5" y="30.5" width="14" height="14" data-item/>
<rect class="stride-new" x="272.5" y="30.5" width="14" height="14" data-item/>
<rect class="stride-out" x="244.5" y="44.5" width="14" height="14" data-item/>
<rect class="stride-out" x="258.5" y="44.5" width="14" height="14" data-item/>
<rect class="stride-out" x="272.5" y="44.5" width="14" height="14" data-item/>
<rect class="stride-out" x="244.5" y="58.5" width="14" height="14" data-item/>
<rect class="stride-out" x="258.5" y="58.5" width="14" height="14" data-item/>
<rect class="stride-out" x="272.5" y="58.5" width="14" height="14" data-item/>
</g>
<text class="fig-note" x="265" y="90" text-anchor="middle">3 by 3 map</text>
<text class="fig-text" x="8" y="118">stride 2</text>
<text class="fig-note" x="232" y="118" text-anchor="end">2 pixels per step</text>
<g data-count="25"><rect class="stride-cell" x="8.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="18.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="28.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="38.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="48.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="8.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="18.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="28.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="38.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="48.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="8.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="18.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="28.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="38.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="48.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="8.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="18.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="28.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="38.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="48.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="8.5" y="168.5" width="10" height="10" data-item/><rect class="stride-cell" x="18.5" y="168.5" width="10" height="10" data-item/><rect class="stride-cell" x="28.5" y="168.5" width="10" height="10" data-item/><rect class="stride-cell" x="38.5" y="168.5" width="10" height="10" data-item/><rect class="stride-cell" x="48.5" y="168.5" width="10" height="10" data-item/></g><rect class="stride-win" x="8.5" y="128.5" width="30" height="30"/>
<text class="fig-note" x="33" y="192" text-anchor="middle">1</text>
<g data-count="25"><rect class="stride-cell" x="66.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="76.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="86.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="96.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="106.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="66.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="76.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="86.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="96.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="106.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="66.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="76.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="86.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="96.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="106.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="66.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="76.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="86.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="96.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="106.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="66.5" y="168.5" width="10" height="10" data-item/><rect class="stride-cell" x="76.5" y="168.5" width="10" height="10" data-item/><rect class="stride-cell" x="86.5" y="168.5" width="10" height="10" data-item/><rect class="stride-cell" x="96.5" y="168.5" width="10" height="10" data-item/><rect class="stride-cell" x="106.5" y="168.5" width="10" height="10" data-item/></g><rect class="stride-win" x="86.5" y="128.5" width="30" height="30"/>
<text class="fig-note" x="91" y="192" text-anchor="middle">2</text>
<g data-count="25"><rect class="stride-cell" x="124.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="134.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="144.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="154.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="164.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="124.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="134.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="144.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="154.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="164.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="124.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="134.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="144.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="154.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="164.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="124.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="134.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="144.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="154.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="164.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="124.5" y="168.5" width="10" height="10" data-item/><rect class="stride-cell" x="134.5" y="168.5" width="10" height="10" data-item/><rect class="stride-cell" x="144.5" y="168.5" width="10" height="10" data-item/><rect class="stride-cell" x="154.5" y="168.5" width="10" height="10" data-item/><rect class="stride-cell" x="164.5" y="168.5" width="10" height="10" data-item/></g><rect class="stride-win" x="124.5" y="148.5" width="30" height="30"/>
<text class="fig-note" x="149" y="192" text-anchor="middle">3</text>
<g data-count="25"><rect class="stride-cell" x="182.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="192.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="202.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="212.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="222.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="182.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="192.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="202.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="212.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="222.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="182.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="192.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="202.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="212.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="222.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="182.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="192.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="202.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="212.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="222.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="182.5" y="168.5" width="10" height="10" data-item/><rect class="stride-cell" x="192.5" y="168.5" width="10" height="10" data-item/><rect class="stride-cell" x="202.5" y="168.5" width="10" height="10" data-item/><rect class="stride-cell" x="212.5" y="168.5" width="10" height="10" data-item/><rect class="stride-cell" x="222.5" y="168.5" width="10" height="10" data-item/></g><rect class="stride-win" x="202.5" y="148.5" width="30" height="30"/>
<text class="fig-note" x="207" y="192" text-anchor="middle">4</text>
<g data-count="4">
<rect class="stride-new" x="251.5" y="139.5" width="14" height="14" data-item/>
<rect class="stride-new" x="265.5" y="139.5" width="14" height="14" data-item/>
<rect class="stride-new" x="251.5" y="153.5" width="14" height="14" data-item/>
<rect class="stride-new" x="265.5" y="153.5" width="14" height="14" data-item/>
</g>
<text class="fig-note" x="265" y="192" text-anchor="middle">2 by 2 map</text>
<text class="fig-note" x="8" y="208">3 and 4: two rows down, also 2</text>
</svg>
```

```html figure=padded
<svg viewBox="0 0 300 196" role="img" aria-label="Left: the 6 by 6 image of ones and zeros with a border of zeros one pixel wide, 8 by 8 in all; the border cells are dashed. An arrow marked filter 1, stride 1, leads to the 6 by 6 feature map, the same size as the image. Its outer ring of 20 values, highlighted, is new; its inner 4 by 4 is the map the filter gives without padding: 3, -1, -3, -1; -3, 1, 0, -3; -3, -3, 0, 1; 3, -2, -2, -1.">
<style>.padded-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .padded-pad { fill: none; stroke: var(--muted); stroke-opacity: 0.6; stroke-dasharray: 3 2; } .padded-old { fill: var(--muted); fill-opacity: 0.14; stroke: var(--muted); stroke-opacity: 0.6; } .padded-new { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); stroke-opacity: 0.8; }</style>
<defs><marker id="padded-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-text" x="8" y="16">image, padding 1</text>
<g data-count="64">
<rect class="padded-pad" x="8.5" y="26.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="22.5" y="26.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="36.5" y="26.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="50.5" y="26.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="64.5" y="26.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="78.5" y="26.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="92.5" y="26.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="106.5" y="26.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="8.5" y="40.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="22.5" y="40.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="36.5" y="40.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="50.5" y="40.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="64.5" y="40.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="78.5" y="40.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="92.5" y="40.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="106.5" y="40.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="8.5" y="54.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="22.5" y="54.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="36.5" y="54.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="50.5" y="54.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="64.5" y="54.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="78.5" y="54.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="92.5" y="54.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="106.5" y="54.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="8.5" y="68.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="22.5" y="68.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="36.5" y="68.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="50.5" y="68.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="64.5" y="68.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="78.5" y="68.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="92.5" y="68.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="106.5" y="68.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="8.5" y="82.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="22.5" y="82.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="36.5" y="82.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="50.5" y="82.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="64.5" y="82.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="78.5" y="82.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="92.5" y="82.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="106.5" y="82.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="8.5" y="96.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="22.5" y="96.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="36.5" y="96.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="50.5" y="96.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="64.5" y="96.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="78.5" y="96.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="92.5" y="96.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="106.5" y="96.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="8.5" y="110.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="22.5" y="110.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="36.5" y="110.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="50.5" y="110.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="64.5" y="110.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="78.5" y="110.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="92.5" y="110.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="106.5" y="110.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="8.5" y="124.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="22.5" y="124.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="36.5" y="124.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="50.5" y="124.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="64.5" y="124.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="78.5" y="124.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="92.5" y="124.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="106.5" y="124.5" width="14" height="14" data-item/>
</g>
<text class="fig-note" x="15.5" y="37.5" text-anchor="middle">0</text>
<text class="fig-note" x="29.5" y="37.5" text-anchor="middle">0</text>
<text class="fig-note" x="43.5" y="37.5" text-anchor="middle">0</text>
<text class="fig-note" x="57.5" y="37.5" text-anchor="middle">0</text>
<text class="fig-note" x="71.5" y="37.5" text-anchor="middle">0</text>
<text class="fig-note" x="85.5" y="37.5" text-anchor="middle">0</text>
<text class="fig-note" x="99.5" y="37.5" text-anchor="middle">0</text>
<text class="fig-note" x="113.5" y="37.5" text-anchor="middle">0</text>
<text class="fig-note" x="15.5" y="51.5" text-anchor="middle">0</text>
<text class="fig-text" x="29.5" y="51.5" text-anchor="middle">1</text>
<text class="fig-note" x="43.5" y="51.5" text-anchor="middle">0</text>
<text class="fig-note" x="57.5" y="51.5" text-anchor="middle">0</text>
<text class="fig-note" x="71.5" y="51.5" text-anchor="middle">0</text>
<text class="fig-note" x="85.5" y="51.5" text-anchor="middle">0</text>
<text class="fig-text" x="99.5" y="51.5" text-anchor="middle">1</text>
<text class="fig-note" x="113.5" y="51.5" text-anchor="middle">0</text>
<text class="fig-note" x="15.5" y="65.5" text-anchor="middle">0</text>
<text class="fig-note" x="29.5" y="65.5" text-anchor="middle">0</text>
<text class="fig-text" x="43.5" y="65.5" text-anchor="middle">1</text>
<text class="fig-note" x="57.5" y="65.5" text-anchor="middle">0</text>
<text class="fig-note" x="71.5" y="65.5" text-anchor="middle">0</text>
<text class="fig-text" x="85.5" y="65.5" text-anchor="middle">1</text>
<text class="fig-note" x="99.5" y="65.5" text-anchor="middle">0</text>
<text class="fig-note" x="113.5" y="65.5" text-anchor="middle">0</text>
<text class="fig-note" x="15.5" y="79.5" text-anchor="middle">0</text>
<text class="fig-note" x="29.5" y="79.5" text-anchor="middle">0</text>
<text class="fig-note" x="43.5" y="79.5" text-anchor="middle">0</text>
<text class="fig-text" x="57.5" y="79.5" text-anchor="middle">1</text>
<text class="fig-text" x="71.5" y="79.5" text-anchor="middle">1</text>
<text class="fig-note" x="85.5" y="79.5" text-anchor="middle">0</text>
<text class="fig-note" x="99.5" y="79.5" text-anchor="middle">0</text>
<text class="fig-note" x="113.5" y="79.5" text-anchor="middle">0</text>
<text class="fig-note" x="15.5" y="93.5" text-anchor="middle">0</text>
<text class="fig-text" x="29.5" y="93.5" text-anchor="middle">1</text>
<text class="fig-note" x="43.5" y="93.5" text-anchor="middle">0</text>
<text class="fig-note" x="57.5" y="93.5" text-anchor="middle">0</text>
<text class="fig-note" x="71.5" y="93.5" text-anchor="middle">0</text>
<text class="fig-text" x="85.5" y="93.5" text-anchor="middle">1</text>
<text class="fig-note" x="99.5" y="93.5" text-anchor="middle">0</text>
<text class="fig-note" x="113.5" y="93.5" text-anchor="middle">0</text>
<text class="fig-note" x="15.5" y="107.5" text-anchor="middle">0</text>
<text class="fig-note" x="29.5" y="107.5" text-anchor="middle">0</text>
<text class="fig-text" x="43.5" y="107.5" text-anchor="middle">1</text>
<text class="fig-note" x="57.5" y="107.5" text-anchor="middle">0</text>
<text class="fig-note" x="71.5" y="107.5" text-anchor="middle">0</text>
<text class="fig-text" x="85.5" y="107.5" text-anchor="middle">1</text>
<text class="fig-note" x="99.5" y="107.5" text-anchor="middle">0</text>
<text class="fig-note" x="113.5" y="107.5" text-anchor="middle">0</text>
<text class="fig-note" x="15.5" y="121.5" text-anchor="middle">0</text>
<text class="fig-note" x="29.5" y="121.5" text-anchor="middle">0</text>
<text class="fig-note" x="43.5" y="121.5" text-anchor="middle">0</text>
<text class="fig-text" x="57.5" y="121.5" text-anchor="middle">1</text>
<text class="fig-note" x="71.5" y="121.5" text-anchor="middle">0</text>
<text class="fig-text" x="85.5" y="121.5" text-anchor="middle">1</text>
<text class="fig-note" x="99.5" y="121.5" text-anchor="middle">0</text>
<text class="fig-note" x="113.5" y="121.5" text-anchor="middle">0</text>
<text class="fig-note" x="15.5" y="135.5" text-anchor="middle">0</text>
<text class="fig-note" x="29.5" y="135.5" text-anchor="middle">0</text>
<text class="fig-note" x="43.5" y="135.5" text-anchor="middle">0</text>
<text class="fig-note" x="57.5" y="135.5" text-anchor="middle">0</text>
<text class="fig-note" x="71.5" y="135.5" text-anchor="middle">0</text>
<text class="fig-note" x="85.5" y="135.5" text-anchor="middle">0</text>
<text class="fig-note" x="99.5" y="135.5" text-anchor="middle">0</text>
<text class="fig-note" x="113.5" y="135.5" text-anchor="middle">0</text>
<path class="fig-line" d="M126 88 H178" marker-end="url(#padded-arrow)"/>
<text class="fig-note" x="152" y="80" text-anchor="middle">filter 1</text>
<text class="fig-note" x="152" y="104" text-anchor="middle">stride 1</text>
<text class="fig-text" x="184" y="30">map, 6 by 6</text>
<g data-count="36">
<rect class="padded-new" x="184.5" y="38.5" width="18" height="18" data-item/>
<rect class="padded-new" x="202.5" y="38.5" width="18" height="18" data-item/>
<rect class="padded-new" x="220.5" y="38.5" width="18" height="18" data-item/>
<rect class="padded-new" x="238.5" y="38.5" width="18" height="18" data-item/>
<rect class="padded-new" x="256.5" y="38.5" width="18" height="18" data-item/>
<rect class="padded-new" x="274.5" y="38.5" width="18" height="18" data-item/>
<rect class="padded-new" x="184.5" y="56.5" width="18" height="18" data-item/>
<rect class="padded-old" x="202.5" y="56.5" width="18" height="18" data-item/>
<rect class="padded-old" x="220.5" y="56.5" width="18" height="18" data-item/>
<rect class="padded-old" x="238.5" y="56.5" width="18" height="18" data-item/>
<rect class="padded-old" x="256.5" y="56.5" width="18" height="18" data-item/>
<rect class="padded-new" x="274.5" y="56.5" width="18" height="18" data-item/>
<rect class="padded-new" x="184.5" y="74.5" width="18" height="18" data-item/>
<rect class="padded-old" x="202.5" y="74.5" width="18" height="18" data-item/>
<rect class="padded-old" x="220.5" y="74.5" width="18" height="18" data-item/>
<rect class="padded-old" x="238.5" y="74.5" width="18" height="18" data-item/>
<rect class="padded-old" x="256.5" y="74.5" width="18" height="18" data-item/>
<rect class="padded-new" x="274.5" y="74.5" width="18" height="18" data-item/>
<rect class="padded-new" x="184.5" y="92.5" width="18" height="18" data-item/>
<rect class="padded-old" x="202.5" y="92.5" width="18" height="18" data-item/>
<rect class="padded-old" x="220.5" y="92.5" width="18" height="18" data-item/>
<rect class="padded-old" x="238.5" y="92.5" width="18" height="18" data-item/>
<rect class="padded-old" x="256.5" y="92.5" width="18" height="18" data-item/>
<rect class="padded-new" x="274.5" y="92.5" width="18" height="18" data-item/>
<rect class="padded-new" x="184.5" y="110.5" width="18" height="18" data-item/>
<rect class="padded-old" x="202.5" y="110.5" width="18" height="18" data-item/>
<rect class="padded-old" x="220.5" y="110.5" width="18" height="18" data-item/>
<rect class="padded-old" x="238.5" y="110.5" width="18" height="18" data-item/>
<rect class="padded-old" x="256.5" y="110.5" width="18" height="18" data-item/>
<rect class="padded-new" x="274.5" y="110.5" width="18" height="18" data-item/>
<rect class="padded-new" x="184.5" y="128.5" width="18" height="18" data-item/>
<rect class="padded-new" x="202.5" y="128.5" width="18" height="18" data-item/>
<rect class="padded-new" x="220.5" y="128.5" width="18" height="18" data-item/>
<rect class="padded-new" x="238.5" y="128.5" width="18" height="18" data-item/>
<rect class="padded-new" x="256.5" y="128.5" width="18" height="18" data-item/>
<rect class="padded-new" x="274.5" y="128.5" width="18" height="18" data-item/>
</g>
<text class="fig-text" x="193.5" y="51.5" text-anchor="middle">2</text>
<text class="fig-text" x="211.5" y="51.5" text-anchor="middle">−2</text>
<text class="fig-text" x="229.5" y="51.5" text-anchor="middle">−1</text>
<text class="fig-text" x="247.5" y="51.5" text-anchor="middle">1</text>
<text class="fig-text" x="265.5" y="51.5" text-anchor="middle">−2</text>
<text class="fig-text" x="283.5" y="51.5" text-anchor="middle">0</text>
<text class="fig-text" x="193.5" y="69.5" text-anchor="middle">−2</text>
<text class="fig-text" x="211.5" y="69.5" text-anchor="middle">3</text>
<text class="fig-text" x="229.5" y="69.5" text-anchor="middle">−1</text>
<text class="fig-text" x="247.5" y="69.5" text-anchor="middle">−3</text>
<text class="fig-text" x="265.5" y="69.5" text-anchor="middle">−1</text>
<text class="fig-text" x="283.5" y="69.5" text-anchor="middle">−2</text>
<text class="fig-text" x="193.5" y="87.5" text-anchor="middle">−2</text>
<text class="fig-text" x="211.5" y="87.5" text-anchor="middle">−3</text>
<text class="fig-text" x="229.5" y="87.5" text-anchor="middle">1</text>
<text class="fig-text" x="247.5" y="87.5" text-anchor="middle">0</text>
<text class="fig-text" x="265.5" y="87.5" text-anchor="middle">−3</text>
<text class="fig-text" x="283.5" y="87.5" text-anchor="middle">0</text>
<text class="fig-text" x="193.5" y="105.5" text-anchor="middle">2</text>
<text class="fig-text" x="211.5" y="105.5" text-anchor="middle">−3</text>
<text class="fig-text" x="229.5" y="105.5" text-anchor="middle">−3</text>
<text class="fig-text" x="247.5" y="105.5" text-anchor="middle">0</text>
<text class="fig-text" x="265.5" y="105.5" text-anchor="middle">1</text>
<text class="fig-text" x="283.5" y="105.5" text-anchor="middle">−2</text>
<text class="fig-text" x="193.5" y="123.5" text-anchor="middle">−2</text>
<text class="fig-text" x="211.5" y="123.5" text-anchor="middle">3</text>
<text class="fig-text" x="229.5" y="123.5" text-anchor="middle">−2</text>
<text class="fig-text" x="247.5" y="123.5" text-anchor="middle">−2</text>
<text class="fig-text" x="265.5" y="123.5" text-anchor="middle">−1</text>
<text class="fig-text" x="283.5" y="123.5" text-anchor="middle">−1</text>
<text class="fig-text" x="193.5" y="141.5" text-anchor="middle">−1</text>
<text class="fig-text" x="211.5" y="141.5" text-anchor="middle">−2</text>
<text class="fig-text" x="229.5" y="141.5" text-anchor="middle">2</text>
<text class="fig-text" x="247.5" y="141.5" text-anchor="middle">−3</text>
<text class="fig-text" x="265.5" y="141.5" text-anchor="middle">0</text>
<text class="fig-text" x="283.5" y="141.5" text-anchor="middle">0</text>
<text class="fig-note" x="184" y="162">ring: new</text>
<text class="fig-note" x="184" y="176">inside: the map</text>
<text class="fig-note" x="184" y="190">without padding</text>
</svg>
```

```html figure=cover
<svg viewBox="0 0 300 200" role="img" aria-label="Two 5 by 5 images, each pixel labelled with how many positions of a 3 by 3 kernel at stride 1 cover it. Without padding: the corners are covered once, the edge pixels 2 or 3 times, the centre 9 times. With padding 1, drawn as a dashed border of zeros: the corners are covered 4 times, the other edge pixels 6 times, and the inner pixels 9 times. The corners are highlighted.">
<style>.cover-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .cover-pad { fill: none; stroke: var(--muted); stroke-opacity: 0.6; stroke-dasharray: 3 2; } .cover-hot { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
<text class="fig-text" x="8" y="16">no padding</text>
<g data-count="25">
<rect class="cover-hot" x="8.5" y="37.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="28.5" y="37.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="48.5" y="37.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="68.5" y="37.5" width="20" height="20" data-item/>
<rect class="cover-hot" x="88.5" y="37.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="8.5" y="57.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="28.5" y="57.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="48.5" y="57.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="68.5" y="57.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="88.5" y="57.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="8.5" y="77.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="28.5" y="77.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="48.5" y="77.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="68.5" y="77.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="88.5" y="77.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="8.5" y="97.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="28.5" y="97.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="48.5" y="97.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="68.5" y="97.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="88.5" y="97.5" width="20" height="20" data-item/>
<rect class="cover-hot" x="8.5" y="117.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="28.5" y="117.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="48.5" y="117.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="68.5" y="117.5" width="20" height="20" data-item/>
<rect class="cover-hot" x="88.5" y="117.5" width="20" height="20" data-item/>
</g>
<text class="fig-text" x="18.5" y="51" text-anchor="middle">1</text>
<text class="fig-text" x="38.5" y="51" text-anchor="middle">2</text>
<text class="fig-text" x="58.5" y="51" text-anchor="middle">3</text>
<text class="fig-text" x="78.5" y="51" text-anchor="middle">2</text>
<text class="fig-text" x="98.5" y="51" text-anchor="middle">1</text>
<text class="fig-text" x="18.5" y="71" text-anchor="middle">2</text>
<text class="fig-text" x="38.5" y="71" text-anchor="middle">4</text>
<text class="fig-text" x="58.5" y="71" text-anchor="middle">6</text>
<text class="fig-text" x="78.5" y="71" text-anchor="middle">4</text>
<text class="fig-text" x="98.5" y="71" text-anchor="middle">2</text>
<text class="fig-text" x="18.5" y="91" text-anchor="middle">3</text>
<text class="fig-text" x="38.5" y="91" text-anchor="middle">6</text>
<text class="fig-text" x="58.5" y="91" text-anchor="middle">9</text>
<text class="fig-text" x="78.5" y="91" text-anchor="middle">6</text>
<text class="fig-text" x="98.5" y="91" text-anchor="middle">3</text>
<text class="fig-text" x="18.5" y="111" text-anchor="middle">2</text>
<text class="fig-text" x="38.5" y="111" text-anchor="middle">4</text>
<text class="fig-text" x="58.5" y="111" text-anchor="middle">6</text>
<text class="fig-text" x="78.5" y="111" text-anchor="middle">4</text>
<text class="fig-text" x="98.5" y="111" text-anchor="middle">2</text>
<text class="fig-text" x="18.5" y="131" text-anchor="middle">1</text>
<text class="fig-text" x="38.5" y="131" text-anchor="middle">2</text>
<text class="fig-text" x="58.5" y="131" text-anchor="middle">3</text>
<text class="fig-text" x="78.5" y="131" text-anchor="middle">2</text>
<text class="fig-text" x="98.5" y="131" text-anchor="middle">1</text>
<text class="fig-note" x="8" y="156">corner: 1 window</text>
<text class="fig-text" x="152" y="16">padding 1</text>
<g data-count="24">
<rect class="cover-pad" x="152.5" y="24.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="172.5" y="24.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="192.5" y="24.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="212.5" y="24.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="232.5" y="24.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="252.5" y="24.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="272.5" y="24.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="152.5" y="44.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="272.5" y="44.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="152.5" y="64.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="272.5" y="64.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="152.5" y="84.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="272.5" y="84.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="152.5" y="104.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="272.5" y="104.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="152.5" y="124.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="272.5" y="124.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="152.5" y="144.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="172.5" y="144.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="192.5" y="144.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="212.5" y="144.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="232.5" y="144.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="252.5" y="144.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="272.5" y="144.5" width="20" height="20" data-item/>
</g><g data-count="25">
<rect class="cover-hot" x="172.5" y="44.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="192.5" y="44.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="212.5" y="44.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="232.5" y="44.5" width="20" height="20" data-item/>
<rect class="cover-hot" x="252.5" y="44.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="172.5" y="64.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="192.5" y="64.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="212.5" y="64.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="232.5" y="64.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="252.5" y="64.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="172.5" y="84.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="192.5" y="84.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="212.5" y="84.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="232.5" y="84.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="252.5" y="84.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="172.5" y="104.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="192.5" y="104.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="212.5" y="104.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="232.5" y="104.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="252.5" y="104.5" width="20" height="20" data-item/>
<rect class="cover-hot" x="172.5" y="124.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="192.5" y="124.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="212.5" y="124.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="232.5" y="124.5" width="20" height="20" data-item/>
<rect class="cover-hot" x="252.5" y="124.5" width="20" height="20" data-item/>
</g>
<text class="fig-text" x="182.5" y="58" text-anchor="middle">4</text>
<text class="fig-text" x="202.5" y="58" text-anchor="middle">6</text>
<text class="fig-text" x="222.5" y="58" text-anchor="middle">6</text>
<text class="fig-text" x="242.5" y="58" text-anchor="middle">6</text>
<text class="fig-text" x="262.5" y="58" text-anchor="middle">4</text>
<text class="fig-text" x="182.5" y="78" text-anchor="middle">6</text>
<text class="fig-text" x="202.5" y="78" text-anchor="middle">9</text>
<text class="fig-text" x="222.5" y="78" text-anchor="middle">9</text>
<text class="fig-text" x="242.5" y="78" text-anchor="middle">9</text>
<text class="fig-text" x="262.5" y="78" text-anchor="middle">6</text>
<text class="fig-text" x="182.5" y="98" text-anchor="middle">6</text>
<text class="fig-text" x="202.5" y="98" text-anchor="middle">9</text>
<text class="fig-text" x="222.5" y="98" text-anchor="middle">9</text>
<text class="fig-text" x="242.5" y="98" text-anchor="middle">9</text>
<text class="fig-text" x="262.5" y="98" text-anchor="middle">6</text>
<text class="fig-text" x="182.5" y="118" text-anchor="middle">6</text>
<text class="fig-text" x="202.5" y="118" text-anchor="middle">9</text>
<text class="fig-text" x="222.5" y="118" text-anchor="middle">9</text>
<text class="fig-text" x="242.5" y="118" text-anchor="middle">9</text>
<text class="fig-text" x="262.5" y="118" text-anchor="middle">6</text>
<text class="fig-text" x="182.5" y="138" text-anchor="middle">4</text>
<text class="fig-text" x="202.5" y="138" text-anchor="middle">6</text>
<text class="fig-text" x="222.5" y="138" text-anchor="middle">6</text>
<text class="fig-text" x="242.5" y="138" text-anchor="middle">6</text>
<text class="fig-text" x="262.5" y="138" text-anchor="middle">4</text>
<text class="fig-note" x="152" y="182">corner: 4 windows</text>
<text class="fig-note" x="152" y="196">dashed: zeros</text>
</svg>
```

```html figure=positions
<svg viewBox="0 0 300 300" role="img" aria-label="Two rows of cells with a kernel 3 cells wide at stride 2. Top: an image 5 wide with one zero of padding at each end, 7 cells. The kernel starts at cell 1, then moves 2 to cell 3, then 2 more to cell 5, where it reaches the end. Its left edge has room to move 4 cells: 4 divided by 2 is 2 steps, plus the starting position, 3 positions. Bottom: an image 6 wide with no padding. The kernel starts at cell 1 and moves to cell 3; one more step would start at cell 5 and run past the edge. The room is 3 cells, 3 divided by 2 is 1.5, rounded down to 1 step, plus the start, 2 positions, and cell 6 is never covered.">
<style>.positions-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .positions-pad { fill: none; stroke: var(--muted); stroke-opacity: 0.6; stroke-dasharray: 3 2; } .positions-span { fill: none; stroke: var(--accent); stroke-width: 1.5; } .positions-past { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .positions-off { fill: none; stroke: var(--accent); stroke-width: 1.5; } .positions-room { fill: none; stroke: var(--fg); stroke-width: 1.2; }</style>
<text class="fig-text" x="8" y="16">n=5, p=1, k=3, s=2</text>
<path class="positions-span" d="M41 35 V30 H131 V35"/>
<path class="positions-span" d="M105 43 V38 H195 V43"/>
<path class="positions-span" d="M169 51 V46 H259 V51"/>
<g data-count="7">
<rect class="positions-pad" x="38.5" y="60.5" width="32" height="32" data-item/>
<rect class="positions-cell" x="70.5" y="60.5" width="32" height="32" data-item/>
<rect class="positions-cell" x="102.5" y="60.5" width="32" height="32" data-item/>
<rect class="positions-cell" x="134.5" y="60.5" width="32" height="32" data-item/>
<rect class="positions-cell" x="166.5" y="60.5" width="32" height="32" data-item/>
<rect class="positions-cell" x="198.5" y="60.5" width="32" height="32" data-item/>
<rect class="positions-pad" x="230.5" y="60.5" width="32" height="32" data-item/>
</g>
<text class="fig-note" x="54.5" y="81" text-anchor="middle">0</text>
<text class="fig-note" x="86.5" y="81" text-anchor="middle">1</text>
<text class="fig-note" x="118.5" y="81" text-anchor="middle">2</text>
<text class="fig-note" x="150.5" y="81" text-anchor="middle">3</text>
<text class="fig-note" x="182.5" y="81" text-anchor="middle">4</text>
<text class="fig-note" x="214.5" y="81" text-anchor="middle">5</text>
<text class="fig-note" x="246.5" y="81" text-anchor="middle">0</text>
<path class="positions-room" d="M38.5 100 V108 M38.5 104 H166.5 M166.5 100 V108"/>
<text class="fig-text" x="174" y="108">room: 7 − 3 = 4</text>
<text class="fig-note" x="8" y="128">4 / 2 = 2 steps, + 1 start = 3</text>
<text class="fig-text" x="8" y="154">n=6, p=0, k=3, s=2</text>
<path class="positions-span" d="M41 173 V168 H131 V173"/>
<path class="positions-span" d="M105 181 V176 H195 V181"/>
<path class="positions-past" d="M169 189 V184 H259 V189"/>
<g data-count="6">
<rect class="positions-cell" x="38.5" y="198.5" width="32" height="32" data-item/>
<rect class="positions-cell" x="70.5" y="198.5" width="32" height="32" data-item/>
<rect class="positions-cell" x="102.5" y="198.5" width="32" height="32" data-item/>
<rect class="positions-cell" x="134.5" y="198.5" width="32" height="32" data-item/>
<rect class="positions-cell" x="166.5" y="198.5" width="32" height="32" data-item/>
<rect class="positions-off" x="198.5" y="198.5" width="32" height="32" data-item/>
</g>
<text class="fig-note" x="54.5" y="219" text-anchor="middle">1</text>
<text class="fig-note" x="86.5" y="219" text-anchor="middle">2</text>
<text class="fig-note" x="118.5" y="219" text-anchor="middle">3</text>
<text class="fig-note" x="150.5" y="219" text-anchor="middle">4</text>
<text class="fig-note" x="182.5" y="219" text-anchor="middle">5</text>
<text class="fig-note" x="214.5" y="219" text-anchor="middle">6</text>
<path class="positions-room" d="M38.5 238 V246 M38.5 242 H134.5 M134.5 238 V246"/>
<text class="fig-text" x="142" y="246">room: 6 − 3 = 3</text>
<text class="fig-note" x="8" y="266">3 / 2 = 1.5: round down to 1</text>
<text class="fig-note" x="8" y="280">1 step + 1 start = 2</text>
<text class="fig-note" x="214.0" y="280" text-anchor="middle">unused</text>
</svg>
```

```html figure=firstlayer
<svg viewBox="0 0 300 172" role="img" aria-label="Height and width drawn to scale, depth not: the input, 224 by 224 by 3, as three stacked sheets, with a small 7 by 7 window highlighted at its top left. An arrow marked 64 filters, 7 by 7, stride 2, padding 3 leads to the output, 112 by 112 by 64, half as wide and half as tall, drawn as a deep stack of sheets. One output value, highlighted, sees the 7 by 7 window. The output holds 802,816 values.">
<style>.firstlayer-sheet { fill: var(--surface); stroke: var(--muted); stroke-width: 1.2; } .firstlayer-win { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); stroke-width: 1.5; } .firstlayer-val { fill: var(--accent); fill-opacity: 0.5; stroke: var(--accent); stroke-width: 1.5; }</style>
<defs><marker id="firstlayer-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-text" x="8" y="16">224 × 224 × 3</text>
<rect class="firstlayer-sheet" x="20.5" y="28.5" width="96" height="96"/>
<rect class="firstlayer-sheet" x="14.5" y="34.5" width="96" height="96"/>
<rect class="firstlayer-sheet" x="8.5" y="40.5" width="96" height="96"/>
<rect class="firstlayer-win" x="8.5" y="40.5" width="12" height="12"/>
<text class="fig-note" x="56" y="158" text-anchor="middle">input</text>
<path class="fig-line" d="M126 88 H178" marker-end="url(#firstlayer-arrow)"/>
<text class="fig-note" x="152" y="64" text-anchor="middle">64 filters</text>
<text class="fig-note" x="152" y="78" text-anchor="middle">7 × 7</text>
<text class="fig-note" x="152" y="104" text-anchor="middle">s 2, p 3</text>
<rect class="firstlayer-sheet" x="214.5" y="44.5" width="48" height="48"/>
<rect class="firstlayer-sheet" x="210.5" y="48.5" width="48" height="48"/>
<rect class="firstlayer-sheet" x="206.5" y="52.5" width="48" height="48"/>
<rect class="firstlayer-sheet" x="202.5" y="56.5" width="48" height="48"/>
<rect class="firstlayer-sheet" x="198.5" y="60.5" width="48" height="48"/>
<rect class="firstlayer-sheet" x="194.5" y="64.5" width="48" height="48"/>
<rect class="firstlayer-sheet" x="190.5" y="68.5" width="48" height="48"/>
<rect class="firstlayer-sheet" x="186.5" y="72.5" width="48" height="48"/>
<rect class="firstlayer-val" x="186.5" y="72.5" width="6" height="6"/>
<text class="fig-text" x="292" y="16" text-anchor="end">112 × 112 × 64</text>
<text class="fig-note" x="226" y="140" text-anchor="middle">802,816 values</text>
<text class="fig-note" x="226" y="158" text-anchor="middle">output</text>
</svg>
```

```html figure=shapes
<svg viewBox="0 0 300 336" role="img" aria-label="Six blocks from top to bottom, drawn to scale: height stands for the side of the map, width for the number of channels. Input 32 by 32 by 3, a tall thin block. Conv with 32 filters: 32 by 32 by 32, as tall and wider. Max pool: 16 by 16 by 32, half as tall. Conv with 64 filters: 16 by 16 by 64, twice as wide. Max pool: 8 by 8 by 64, half as tall. Conv with 128 filters: 8 by 8 by 128, the widest and flattest. Convolution blocks are highlighted.">
<style>.shapes-plain { fill: var(--surface); stroke: var(--muted); stroke-width: 1.2; } .shapes-conv { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .shapes-fill { stroke: none; } .shapes-edge { fill: none; }</style>
<rect class="shapes-fill shapes-plain" x="8.5" y="8.5" width="3" height="64" data-value="3" data-dim="w"/><rect class="shapes-edge shapes-plain" x="8.5" y="8.5" width="3" height="64"/>
<text class="fig-text" x="148" y="20">32 × 32 × 3</text>
<text class="fig-note" x="148" y="34">input</text>
<rect class="shapes-fill shapes-conv" x="8.5" y="84.5" width="32" height="64" data-value="32" data-dim="w"/><rect class="shapes-edge shapes-conv" x="8.5" y="84.5" width="32" height="64"/>
<text class="fig-text" x="148" y="96">32 × 32 × 32</text>
<text class="fig-note" x="148" y="110">conv, 32 filters</text>
<rect class="shapes-fill shapes-plain" x="8.5" y="160.5" width="32" height="32" data-value="32" data-dim="w"/><rect class="shapes-edge shapes-plain" x="8.5" y="160.5" width="32" height="32"/>
<text class="fig-text" x="148" y="172">16 × 16 × 32</text>
<text class="fig-note" x="148" y="186">max pool 2 × 2</text>
<rect class="shapes-fill shapes-conv" x="8.5" y="204.5" width="64" height="32" data-value="64" data-dim="w"/><rect class="shapes-edge shapes-conv" x="8.5" y="204.5" width="64" height="32"/>
<text class="fig-text" x="148" y="216">16 × 16 × 64</text>
<text class="fig-note" x="148" y="230">conv, 64 filters</text>
<rect class="shapes-fill shapes-plain" x="8.5" y="248.5" width="64" height="16" data-value="64" data-dim="w"/><rect class="shapes-edge shapes-plain" x="8.5" y="248.5" width="64" height="16"/>
<text class="fig-text" x="148" y="260">8 × 8 × 64</text>
<text class="fig-note" x="148" y="274">max pool 2 × 2</text>
<rect class="shapes-fill shapes-conv" x="8.5" y="292.5" width="128" height="16" data-value="128" data-dim="w"/><rect class="shapes-edge shapes-conv" x="8.5" y="292.5" width="128" height="16"/>
<text class="fig-text" x="148" y="304">8 × 8 × 128</text>
<text class="fig-note" x="148" y="318">conv, 128 filters</text>
</svg>
```

```html figure=stride3
<svg viewBox="0 0 300 162" role="img" aria-label="The 6 by 6 image split into four 3 by 3 blocks, shaded in turn; the top left block is highlighted. Filter 1 at stride 3 visits each block once, and each block gives one value of a 2 by 2 map: 3 and -1 in the top row, 3 and -1 in the bottom row. The top left block gives the highlighted 3.">
<style>.stride3-a { fill: var(--muted); fill-opacity: 0.16; stroke: var(--muted); stroke-opacity: 0.6; } .stride3-b { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .stride3-hot { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); stroke-opacity: 0.6; } .stride3-edge { fill: none; stroke: var(--accent); stroke-width: 1.5; } .stride3-blk { fill: none; stroke: var(--muted); stroke-width: 1.5; } .stride3-one { font-weight: var(--bold-weight); }</style>
<defs><marker id="stride3-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-text" x="8" y="16">image, 6 by 6</text>
<g data-count="36">
<rect class="stride3-hot" x="8.5" y="26.5" width="18" height="18" data-item/>
<rect class="stride3-hot" x="26.5" y="26.5" width="18" height="18" data-item/>
<rect class="stride3-hot" x="44.5" y="26.5" width="18" height="18" data-item/>
<rect class="stride3-b" x="62.5" y="26.5" width="18" height="18" data-item/>
<rect class="stride3-b" x="80.5" y="26.5" width="18" height="18" data-item/>
<rect class="stride3-b" x="98.5" y="26.5" width="18" height="18" data-item/>
<rect class="stride3-hot" x="8.5" y="44.5" width="18" height="18" data-item/>
<rect class="stride3-hot" x="26.5" y="44.5" width="18" height="18" data-item/>
<rect class="stride3-hot" x="44.5" y="44.5" width="18" height="18" data-item/>
<rect class="stride3-b" x="62.5" y="44.5" width="18" height="18" data-item/>
<rect class="stride3-b" x="80.5" y="44.5" width="18" height="18" data-item/>
<rect class="stride3-b" x="98.5" y="44.5" width="18" height="18" data-item/>
<rect class="stride3-hot" x="8.5" y="62.5" width="18" height="18" data-item/>
<rect class="stride3-hot" x="26.5" y="62.5" width="18" height="18" data-item/>
<rect class="stride3-hot" x="44.5" y="62.5" width="18" height="18" data-item/>
<rect class="stride3-b" x="62.5" y="62.5" width="18" height="18" data-item/>
<rect class="stride3-b" x="80.5" y="62.5" width="18" height="18" data-item/>
<rect class="stride3-b" x="98.5" y="62.5" width="18" height="18" data-item/>
<rect class="stride3-b" x="8.5" y="80.5" width="18" height="18" data-item/>
<rect class="stride3-b" x="26.5" y="80.5" width="18" height="18" data-item/>
<rect class="stride3-b" x="44.5" y="80.5" width="18" height="18" data-item/>
<rect class="stride3-a" x="62.5" y="80.5" width="18" height="18" data-item/>
<rect class="stride3-a" x="80.5" y="80.5" width="18" height="18" data-item/>
<rect class="stride3-a" x="98.5" y="80.5" width="18" height="18" data-item/>
<rect class="stride3-b" x="8.5" y="98.5" width="18" height="18" data-item/>
<rect class="stride3-b" x="26.5" y="98.5" width="18" height="18" data-item/>
<rect class="stride3-b" x="44.5" y="98.5" width="18" height="18" data-item/>
<rect class="stride3-a" x="62.5" y="98.5" width="18" height="18" data-item/>
<rect class="stride3-a" x="80.5" y="98.5" width="18" height="18" data-item/>
<rect class="stride3-a" x="98.5" y="98.5" width="18" height="18" data-item/>
<rect class="stride3-b" x="8.5" y="116.5" width="18" height="18" data-item/>
<rect class="stride3-b" x="26.5" y="116.5" width="18" height="18" data-item/>
<rect class="stride3-b" x="44.5" y="116.5" width="18" height="18" data-item/>
<rect class="stride3-a" x="62.5" y="116.5" width="18" height="18" data-item/>
<rect class="stride3-a" x="80.5" y="116.5" width="18" height="18" data-item/>
<rect class="stride3-a" x="98.5" y="116.5" width="18" height="18" data-item/>
</g>
<text class="fig-text stride3-one" x="17.5" y="39" text-anchor="middle">1</text>
<text class="fig-text" x="35.5" y="39" text-anchor="middle">0</text>
<text class="fig-text" x="53.5" y="39" text-anchor="middle">0</text>
<text class="fig-note" x="71.5" y="39" text-anchor="middle">0</text>
<text class="fig-note" x="89.5" y="39" text-anchor="middle">0</text>
<text class="fig-text stride3-one" x="107.5" y="39" text-anchor="middle">1</text>
<text class="fig-text" x="17.5" y="57" text-anchor="middle">0</text>
<text class="fig-text stride3-one" x="35.5" y="57" text-anchor="middle">1</text>
<text class="fig-text" x="53.5" y="57" text-anchor="middle">0</text>
<text class="fig-note" x="71.5" y="57" text-anchor="middle">0</text>
<text class="fig-text stride3-one" x="89.5" y="57" text-anchor="middle">1</text>
<text class="fig-note" x="107.5" y="57" text-anchor="middle">0</text>
<text class="fig-text" x="17.5" y="75" text-anchor="middle">0</text>
<text class="fig-text" x="35.5" y="75" text-anchor="middle">0</text>
<text class="fig-text stride3-one" x="53.5" y="75" text-anchor="middle">1</text>
<text class="fig-text stride3-one" x="71.5" y="75" text-anchor="middle">1</text>
<text class="fig-note" x="89.5" y="75" text-anchor="middle">0</text>
<text class="fig-note" x="107.5" y="75" text-anchor="middle">0</text>
<text class="fig-text stride3-one" x="17.5" y="93" text-anchor="middle">1</text>
<text class="fig-note" x="35.5" y="93" text-anchor="middle">0</text>
<text class="fig-note" x="53.5" y="93" text-anchor="middle">0</text>
<text class="fig-text" x="71.5" y="93" text-anchor="middle">0</text>
<text class="fig-text stride3-one" x="89.5" y="93" text-anchor="middle">1</text>
<text class="fig-text" x="107.5" y="93" text-anchor="middle">0</text>
<text class="fig-note" x="17.5" y="111" text-anchor="middle">0</text>
<text class="fig-text stride3-one" x="35.5" y="111" text-anchor="middle">1</text>
<text class="fig-note" x="53.5" y="111" text-anchor="middle">0</text>
<text class="fig-text" x="71.5" y="111" text-anchor="middle">0</text>
<text class="fig-text stride3-one" x="89.5" y="111" text-anchor="middle">1</text>
<text class="fig-text" x="107.5" y="111" text-anchor="middle">0</text>
<text class="fig-note" x="17.5" y="129" text-anchor="middle">0</text>
<text class="fig-note" x="35.5" y="129" text-anchor="middle">0</text>
<text class="fig-text stride3-one" x="53.5" y="129" text-anchor="middle">1</text>
<text class="fig-text" x="71.5" y="129" text-anchor="middle">0</text>
<text class="fig-text stride3-one" x="89.5" y="129" text-anchor="middle">1</text>
<text class="fig-text" x="107.5" y="129" text-anchor="middle">0</text>
<rect class="stride3-blk" x="8.5" y="26.5" width="108" height="108"/>
<path class="stride3-blk" d="M62.5 26.5 V134.5 M8.5 80.5 H116.5"/>
<rect class="stride3-edge" x="8.5" y="26.5" width="54" height="54"/>
<path class="fig-line" d="M126 80 H190" marker-end="url(#stride3-arrow)"/>
<text class="fig-note" x="158" y="72" text-anchor="middle">filter 1</text>
<text class="fig-note" x="158" y="96" text-anchor="middle">stride 3</text>
<text class="fig-text" x="198" y="48">map, 2 by 2</text>
<g data-count="4">
<rect class="stride3-hot" x="198.5" y="56.5" width="28" height="28" data-item/>
<rect class="stride3-b" x="226.5" y="56.5" width="28" height="28" data-item/>
<rect class="stride3-b" x="198.5" y="84.5" width="28" height="28" data-item/>
<rect class="stride3-a" x="226.5" y="84.5" width="28" height="28" data-item/>
</g>
<rect class="stride3-edge" x="198.5" y="56.5" width="28" height="28"/>
<text class="fig-text" x="212.5" y="74" text-anchor="middle">3</text>
<text class="fig-text" x="240.5" y="74" text-anchor="middle">−1</text>
<text class="fig-text" x="212.5" y="102" text-anchor="middle">3</text>
<text class="fig-text" x="240.5" y="102" text-anchor="middle">−1</text>
<text class="fig-note" x="8" y="154">each block gives one value</text>
</svg>
```

```html figure=strided
<svg viewBox="0 0 300 162" role="img" aria-label="A 4 by 4 input holding 1 to 16 row by row, split into four 2 by 2 blocks; the top left block, 1, 2, 5, 6, is highlighted. The kernel is 1, 0 in the top row and 0, -1 in the bottom row. At stride 2 each block gives one value, and all four are -5: 1 times 1 plus 2 times 0 plus 5 times 0 plus 6 times -1 is -5.">
<style>.strided-a { fill: var(--muted); fill-opacity: 0.16; stroke: var(--muted); stroke-opacity: 0.6; } .strided-b { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .strided-hot { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); stroke-opacity: 0.6; } .strided-edge { fill: none; stroke: var(--accent); stroke-width: 1.5; } .strided-k { fill: var(--surface); stroke: var(--fg); stroke-opacity: 0.7; }</style>
<defs><marker id="strided-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-text" x="8" y="16">input, 4 by 4</text>
<g data-count="16">
<rect class="strided-hot" x="8.5" y="26.5" width="24" height="24" data-item/>
<rect class="strided-hot" x="32.5" y="26.5" width="24" height="24" data-item/>
<rect class="strided-b" x="56.5" y="26.5" width="24" height="24" data-item/>
<rect class="strided-b" x="80.5" y="26.5" width="24" height="24" data-item/>
<rect class="strided-hot" x="8.5" y="50.5" width="24" height="24" data-item/>
<rect class="strided-hot" x="32.5" y="50.5" width="24" height="24" data-item/>
<rect class="strided-b" x="56.5" y="50.5" width="24" height="24" data-item/>
<rect class="strided-b" x="80.5" y="50.5" width="24" height="24" data-item/>
<rect class="strided-b" x="8.5" y="74.5" width="24" height="24" data-item/>
<rect class="strided-b" x="32.5" y="74.5" width="24" height="24" data-item/>
<rect class="strided-a" x="56.5" y="74.5" width="24" height="24" data-item/>
<rect class="strided-a" x="80.5" y="74.5" width="24" height="24" data-item/>
<rect class="strided-b" x="8.5" y="98.5" width="24" height="24" data-item/>
<rect class="strided-b" x="32.5" y="98.5" width="24" height="24" data-item/>
<rect class="strided-a" x="56.5" y="98.5" width="24" height="24" data-item/>
<rect class="strided-a" x="80.5" y="98.5" width="24" height="24" data-item/>
</g>
<text class="fig-text" x="20.5" y="42" text-anchor="middle">1</text>
<text class="fig-text" x="44.5" y="42" text-anchor="middle">2</text>
<text class="fig-text" x="68.5" y="42" text-anchor="middle">3</text>
<text class="fig-text" x="92.5" y="42" text-anchor="middle">4</text>
<text class="fig-text" x="20.5" y="66" text-anchor="middle">5</text>
<text class="fig-text" x="44.5" y="66" text-anchor="middle">6</text>
<text class="fig-text" x="68.5" y="66" text-anchor="middle">7</text>
<text class="fig-text" x="92.5" y="66" text-anchor="middle">8</text>
<text class="fig-text" x="20.5" y="90" text-anchor="middle">9</text>
<text class="fig-text" x="44.5" y="90" text-anchor="middle">10</text>
<text class="fig-text" x="68.5" y="90" text-anchor="middle">11</text>
<text class="fig-text" x="92.5" y="90" text-anchor="middle">12</text>
<text class="fig-text" x="20.5" y="114" text-anchor="middle">13</text>
<text class="fig-text" x="44.5" y="114" text-anchor="middle">14</text>
<text class="fig-text" x="68.5" y="114" text-anchor="middle">15</text>
<text class="fig-text" x="92.5" y="114" text-anchor="middle">16</text>
<rect class="strided-edge" x="8.5" y="26.5" width="48" height="48"/>
<text class="fig-text" x="128" y="16">kernel</text>
<rect class="strided-k" x="128.5" y="26.5" width="24" height="24"/>
<text class="fig-text" x="140.5" y="42" text-anchor="middle">1</text>
<rect class="strided-k" x="152.5" y="26.5" width="24" height="24"/>
<text class="fig-text" x="164.5" y="42" text-anchor="middle">0</text>
<rect class="strided-k" x="128.5" y="50.5" width="24" height="24"/>
<text class="fig-text" x="140.5" y="66" text-anchor="middle">0</text>
<rect class="strided-k" x="152.5" y="50.5" width="24" height="24"/>
<text class="fig-text" x="164.5" y="66" text-anchor="middle">−1</text>
<path class="fig-line" d="M112 98 H202" marker-end="url(#strided-arrow)"/>
<text class="fig-note" x="152" y="114" text-anchor="middle">stride 2</text>
<text class="fig-text" x="210" y="48">output</text>
<g data-count="4">
<rect class="strided-hot" x="210.5" y="56.5" width="24" height="24" data-item/>
<rect class="strided-b" x="234.5" y="56.5" width="24" height="24" data-item/>
<rect class="strided-b" x="210.5" y="80.5" width="24" height="24" data-item/>
<rect class="strided-a" x="234.5" y="80.5" width="24" height="24" data-item/>
</g>
<rect class="strided-edge" x="210.5" y="56.5" width="24" height="24"/>
<text class="fig-text" x="222.5" y="72" text-anchor="middle">−5</text>
<text class="fig-text" x="246.5" y="72" text-anchor="middle">−5</text>
<text class="fig-text" x="222.5" y="96" text-anchor="middle">−5</text>
<text class="fig-text" x="246.5" y="96" text-anchor="middle">−5</text>
<text class="fig-note" x="8" y="148">1×1 + 2×0 + 5×0 + 6×(−1) = −5</text>
</svg>
```
