## Figures

```html figure=bmo-timelines
<svg viewBox="0 0 300 230" role="img" aria-label="Three timelines that share the same new records, grey dots arriving at uneven moments, each after a first training run. Batch: no updates. Mini-batch: an update at the end of each equal period, three in all, after 3, 7 and 4 records. Online: an update after every record, fifteen in all.">
  <style>.bmo-timelines-rec { fill: var(--muted); } .bmo-timelines-upd { fill: var(--accent); }</style>
  <defs><marker id="bmo-timelines-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <!-- batch -->
  <text class="fig-text" x="8" y="20">batch</text>
  <text class="fig-note" x="292" y="20" text-anchor="end">no updates</text>
  <rect class="fig-box" x="8" y="30" width="44" height="22" rx="3"/>
  <text class="fig-note" x="30" y="45" text-anchor="middle">train</text>
  <path class="fig-line" d="M52 41 H290" marker-end="url(#bmo-timelines-arrow)"/>
  <g data-count="15">
    <circle class="bmo-timelines-rec" cx="67" cy="41" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="88" cy="41" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="110" cy="41" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="131" cy="41" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="141" cy="41" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="150" cy="41" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="160" cy="41" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="169" cy="41" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="178" cy="41" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="188" cy="41" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="210" cy="41" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="226" cy="41" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="239" cy="41" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="255" cy="41" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="276" cy="41" r="2.5" data-item/>
  </g>
  <!-- mini-batch -->
  <text class="fig-text" x="8" y="96">mini-batch</text>
  <text class="fig-note" x="292" y="96" text-anchor="end">update each period</text>
  <rect class="fig-box" x="8" y="106" width="44" height="22" rx="3"/>
  <text class="fig-note" x="30" y="121" text-anchor="middle">train</text>
  <path class="fig-line" d="M52 117 H290" marker-end="url(#bmo-timelines-arrow)"/>
  <g data-count="15">
    <circle class="bmo-timelines-rec" cx="67" cy="117" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="88" cy="117" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="110" cy="117" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="131" cy="117" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="141" cy="117" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="150" cy="117" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="160" cy="117" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="169" cy="117" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="178" cy="117" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="188" cy="117" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="210" cy="117" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="226" cy="117" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="239" cy="117" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="255" cy="117" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="276" cy="117" r="2.5" data-item/>
  </g>
  <g data-count="3">
    <rect class="bmo-timelines-upd" x="122.5" y="108" width="3" height="18" data-item/>
    <rect class="bmo-timelines-upd" x="194.5" y="108" width="3" height="18" data-item/>
    <rect class="bmo-timelines-upd" x="266.5" y="108" width="3" height="18" data-item/>
  </g>
  <path class="fig-line" d="M53 134 H123 M53 131 V137 M123 131 V137"/>
  <text class="fig-note" x="88" y="148" text-anchor="middle">one period</text>
  <!-- online -->
  <text class="fig-text" x="8" y="172">online</text>
  <text class="fig-note" x="292" y="172" text-anchor="end">update per record</text>
  <rect class="fig-box" x="8" y="182" width="44" height="22" rx="3"/>
  <text class="fig-note" x="30" y="197" text-anchor="middle">train</text>
  <path class="fig-line" d="M52 193 H290" marker-end="url(#bmo-timelines-arrow)"/>
  <g data-count="15">
    <circle class="bmo-timelines-rec" cx="67" cy="193" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="88" cy="193" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="110" cy="193" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="131" cy="193" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="141" cy="193" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="150" cy="193" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="160" cy="193" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="169" cy="193" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="178" cy="193" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="188" cy="193" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="210" cy="193" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="226" cy="193" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="239" cy="193" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="255" cy="193" r="2.5" data-item/>
    <circle class="bmo-timelines-rec" cx="276" cy="193" r="2.5" data-item/>
  </g>
  <g data-count="15">
    <rect class="bmo-timelines-upd" x="70.5" y="184" width="3" height="18" data-item/>
    <rect class="bmo-timelines-upd" x="91.5" y="184" width="3" height="18" data-item/>
    <rect class="bmo-timelines-upd" x="113.5" y="184" width="3" height="18" data-item/>
    <rect class="bmo-timelines-upd" x="134.5" y="184" width="3" height="18" data-item/>
    <rect class="bmo-timelines-upd" x="144.5" y="184" width="3" height="18" data-item/>
    <rect class="bmo-timelines-upd" x="153.5" y="184" width="3" height="18" data-item/>
    <rect class="bmo-timelines-upd" x="163.5" y="184" width="3" height="18" data-item/>
    <rect class="bmo-timelines-upd" x="172.5" y="184" width="3" height="18" data-item/>
    <rect class="bmo-timelines-upd" x="181.5" y="184" width="3" height="18" data-item/>
    <rect class="bmo-timelines-upd" x="191.5" y="184" width="3" height="18" data-item/>
    <rect class="bmo-timelines-upd" x="213.5" y="184" width="3" height="18" data-item/>
    <rect class="bmo-timelines-upd" x="229.5" y="184" width="3" height="18" data-item/>
    <rect class="bmo-timelines-upd" x="242.5" y="184" width="3" height="18" data-item/>
    <rect class="bmo-timelines-upd" x="258.5" y="184" width="3" height="18" data-item/>
    <rect class="bmo-timelines-upd" x="279.5" y="184" width="3" height="18" data-item/>
  </g>
  <text class="fig-note" x="290" y="216" text-anchor="end">time</text>
</svg>
```

```html figure=bmo-offline
<svg viewBox="0 0 300 96" role="img" aria-label="Offline: twenty training runs drawn as equal blocks along a time line, 3 hours each and 60 hours in all, each reading all 50 GB. The last block, good enough, leads by an arrow marked launch to a box, the frozen model, in production. It answers new records and learns nothing.">
  <style>.bmo-offline-run { fill: none; stroke: var(--muted); } .bmo-offline-kept { fill: var(--accent); stroke: var(--accent); }</style>
  <defs><marker id="bmo-offline-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="14">offline</text>
  <text class="fig-text" x="196" y="14">in production</text>
  <g data-count="20">
    <rect class="bmo-offline-run" x="8.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-run" x="15.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-run" x="22.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-run" x="29.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-run" x="36.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-run" x="43.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-run" x="50.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-run" x="57.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-run" x="64.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-run" x="71.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-run" x="78.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-run" x="85.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-run" x="92.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-run" x="99.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-run" x="106.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-run" x="113.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-run" x="120.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-run" x="127.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-run" x="134.5" y="28.5" width="4" height="23" data-item/>
    <rect class="bmo-offline-kept" x="141.5" y="28.5" width="4" height="23" data-item/>
  </g>
  <path class="fig-line" d="M8 60 H146 M8 57 V63 M146 57 V63"/>
  <text class="fig-note" x="77" y="74" text-anchor="middle">20 runs of 3 h = 60 h</text>
  <text class="fig-note" x="77" y="88" text-anchor="middle">each reads all 50 GB</text>
  <path class="fig-line" d="M149 40 H196" marker-end="url(#bmo-offline-arrow)" data-to="bmo-offline-model"/>
  <text class="fig-note" x="171" y="33" text-anchor="middle">launch</text>
  <rect class="fig-box" id="bmo-offline-model" x="196" y="28" width="96" height="24" rx="3"/>
  <text class="fig-text" x="244" y="44" text-anchor="middle">frozen model</text>
  <text class="fig-note" x="292" y="70" text-anchor="end">answers new records</text>
  <text class="fig-note" x="292" y="84" text-anchor="end">learns nothing</text>
</svg>
```

```html figure=bmo-reads
<svg viewBox="0 0 300 250" role="img" aria-label="Two panels on one time axis: historical data, then weeks 1 to 4. Each bar is the data one run reads. Batch, retrained weekly: after the first training on the historical data, each weekly run reads from the start up to that week, so the bars grow. Mini-batch, weekly: after the same first training, each update reads only its own week.">
  <style>.bmo-reads-all { fill: var(--muted); } .bmo-reads-new { fill: var(--accent); } .bmo-reads-first { fill: var(--surface); stroke: var(--muted); }</style>
  <!-- batch -->
  <text class="fig-text" x="8" y="12">batch</text>
  <text class="fig-note" x="292" y="12" text-anchor="end">retrained weekly, reads all</text>
  <rect class="bmo-reads-first" x="8.5" y="20.5" width="83" height="13" rx="2"/>
  <text class="fig-note" x="50" y="31" text-anchor="middle">train</text>
  <g data-count="4">
    <rect class="bmo-reads-all" x="8.5" y="38" width="133" height="14" rx="2" data-item/>
    <rect class="bmo-reads-all" x="8.5" y="56" width="183" height="14" rx="2" data-item/>
    <rect class="bmo-reads-all" x="8.5" y="74" width="233" height="14" rx="2" data-item/>
    <rect class="bmo-reads-all" x="8.5" y="92" width="283" height="14" rx="2" data-item/>
  </g>
  <!-- mini-batch -->
  <text class="fig-text" x="8" y="128">mini-batch</text>
  <text class="fig-note" x="292" y="128" text-anchor="end">weekly, reads one week</text>
  <rect class="bmo-reads-first" x="8.5" y="136.5" width="83" height="13" rx="2"/>
  <text class="fig-note" x="50" y="147" text-anchor="middle">train</text>
  <g data-count="4">
    <rect class="bmo-reads-new" x="92.5" y="154" width="49" height="14" rx="2" data-item/>
    <rect class="bmo-reads-new" x="142.5" y="172" width="49" height="14" rx="2" data-item/>
    <rect class="bmo-reads-new" x="192.5" y="190" width="49" height="14" rx="2" data-item/>
    <rect class="bmo-reads-new" x="242.5" y="208" width="49" height="14" rx="2" data-item/>
  </g>
  <path class="fig-line" d="M8 232 H292 M8 229 V235 M92 229 V235 M142 229 V235 M192 229 V235 M242 229 V235 M292 229 V235"/>
  <text class="fig-note" x="50" y="246" text-anchor="middle">historical</text>
  <text class="fig-note" x="117" y="246" text-anchor="middle">week 1</text>
  <text class="fig-note" x="167" y="246" text-anchor="middle">week 2</text>
  <text class="fig-note" x="217" y="246" text-anchor="middle">week 3</text>
  <text class="fig-note" x="267" y="246" text-anchor="middle">week 4</text>
</svg>
```

```html figure=bmo-pieces
<svg viewBox="0 0 300 176" role="img" aria-label="20 training records as dots, fed through one pass three ways. Whole batch: one box round all 20, one adjustment after it. Pieces of 4: five boxes of four, an adjustment after each, 5 in all. One at a time: an adjustment after every record, 20 in all.">
  <style>.bmo-pieces-rec { fill: var(--muted); } .bmo-pieces-box { fill: none; stroke: var(--muted); } .bmo-pieces-adj { fill: var(--accent); }</style>
  <!-- whole batch -->
  <text class="fig-text" x="8" y="14">whole batch</text>
  <text class="fig-note" x="292" y="14" text-anchor="end">1 adjustment</text>
  <rect class="bmo-pieces-box" x="9.25" y="28.5" width="270" height="19" rx="3"/>
  <g data-count="20">
    <circle class="bmo-pieces-rec" cx="16" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="29.5" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="43" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="56.5" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="70" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="83.5" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="97" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="110.5" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="124" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="137.5" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="151" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="164.5" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="178" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="191.5" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="205" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="218.5" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="232" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="245.5" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="259" cy="38" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="272.5" cy="38" r="2.5" data-item/>
  </g>
  <g data-count="1">
    <rect class="bmo-pieces-adj" x="278" y="27" width="2.5" height="22" data-item/>
  </g>
  <!-- pieces of 4 -->
  <text class="fig-text" x="8" y="74">pieces of 4</text>
  <text class="fig-note" x="292" y="74" text-anchor="end">5 adjustments</text>
  <rect class="bmo-pieces-box" x="9.25" y="88.5" width="54" height="19" rx="3"/>
  <rect class="bmo-pieces-box" x="63.25" y="88.5" width="54" height="19" rx="3"/>
  <rect class="bmo-pieces-box" x="117.25" y="88.5" width="54" height="19" rx="3"/>
  <rect class="bmo-pieces-box" x="171.25" y="88.5" width="54" height="19" rx="3"/>
  <rect class="bmo-pieces-box" x="225.25" y="88.5" width="54" height="19" rx="3"/>
  <g data-count="20">
    <circle class="bmo-pieces-rec" cx="16" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="29.5" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="43" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="56.5" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="70" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="83.5" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="97" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="110.5" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="124" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="137.5" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="151" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="164.5" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="178" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="191.5" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="205" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="218.5" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="232" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="245.5" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="259" cy="98" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="272.5" cy="98" r="2.5" data-item/>
  </g>
  <g data-count="5">
    <rect class="bmo-pieces-adj" x="62" y="87" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="116" y="87" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="170" y="87" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="224" y="87" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="278" y="87" width="2.5" height="22" data-item/>
  </g>
  <!-- one at a time -->
  <text class="fig-text" x="8" y="134">one at a time</text>
  <text class="fig-note" x="292" y="134" text-anchor="end">20 adjustments</text>
  <g data-count="20">
    <circle class="bmo-pieces-rec" cx="16" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="29.5" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="43" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="56.5" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="70" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="83.5" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="97" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="110.5" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="124" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="137.5" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="151" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="164.5" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="178" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="191.5" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="205" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="218.5" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="232" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="245.5" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="259" cy="158" r="2.5" data-item/>
    <circle class="bmo-pieces-rec" cx="272.5" cy="158" r="2.5" data-item/>
  </g>
  <g data-count="20">
    <rect class="bmo-pieces-adj" x="21.5" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="35" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="48.5" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="62" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="75.5" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="89" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="102.5" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="116" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="129.5" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="143" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="156.5" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="170" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="183.5" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="197" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="210.5" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="224" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="237.5" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="251" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="264.5" y="147" width="2.5" height="22" data-item/>
    <rect class="bmo-pieces-adj" x="278" y="147" width="2.5" height="22" data-item/>
  </g>
</svg>
```

```html figure=bmo-changes
<svg viewBox="0 0 300 222" role="img" aria-label="Three kinds of change. 1, same pattern: twelve new records on feature x, squares below the true cut-off at 40 and triangles above it, and the model cut-off at 40 too: keep the model. 2, pattern moves: the same records, but the true cut-off is now at 62, so the three records between 40 and 62 are squares that the model, still at 40, calls upper: three records wrong, update the model. 3, columns change: the columns are now x, device and class, with device new; the model has no input for it: build a new model.">
  <style>.bmo-changes-up { fill: var(--fg); } .bmo-changes-low { fill: var(--bg); stroke: var(--fg); } .bmo-changes-true { stroke: var(--fg); stroke-dasharray: 4 3; fill: none; } .bmo-changes-model { fill: var(--accent); } .bmo-changes-wrong { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .bmo-changes-new { fill: var(--surface); stroke: var(--accent); }</style>
  <!-- 1 same pattern -->
  <text class="fig-text" x="8" y="14">1 same pattern</text>
  <text class="fig-note" x="292" y="14" text-anchor="end">keep the model</text>
  <path class="fig-line" d="M16 44 H284"/>
  <g data-count="12">
    <rect class="bmo-changes-low" x="29.08" y="33" width="6" height="6" data-item/>
    <rect class="bmo-changes-low" x="50.52" y="33" width="6" height="6" data-item/>
    <rect class="bmo-changes-low" x="74.64" y="33" width="6" height="6" data-item/>
    <rect class="bmo-changes-low" x="96.08" y="33" width="6" height="6" data-item/>
    <rect class="bmo-changes-low" x="109.48" y="33" width="6" height="6" data-item/>
    <path class="bmo-changes-up" d="M139.28 32.95 L142.78 39.05 L135.78 39.05 Z" data-item/>
    <path class="bmo-changes-up" d="M158.04 32.95 L161.54 39.05 L154.54 39.05 Z" data-item/>
    <path class="bmo-changes-up" d="M171.44 32.95 L174.94 39.05 L167.94 39.05 Z" data-item/>
    <path class="bmo-changes-up" d="M195.56 32.95 L199.06 39.05 L192.06 39.05 Z" data-item/>
    <path class="bmo-changes-up" d="M214.32 32.95 L217.82 39.05 L210.82 39.05 Z" data-item/>
    <path class="bmo-changes-up" d="M243.8 32.95 L247.3 39.05 L240.3 39.05 Z" data-item/>
    <path class="bmo-changes-up" d="M265.24 32.95 L268.74 39.05 L261.74 39.05 Z" data-item/>
  </g>
  <path class="bmo-changes-true" d="M123.2 24 V44"/>
  <rect class="bmo-changes-model" x="121.7" y="46" width="3" height="12"/>
  <text class="fig-note" x="129.2" y="26">true cut-off</text>
  <text class="fig-note" x="129.2" y="56">model</text>
  <!-- 2 pattern moves -->
  <text class="fig-text" x="8" y="86">2 pattern moves</text>
  <text class="fig-note" x="292" y="86" text-anchor="end">update the model</text>
  <path class="fig-line" d="M16 116 H284"/>
  <g data-count="12">
    <rect class="bmo-changes-low" x="29.08" y="105" width="6" height="6" data-item/>
    <rect class="bmo-changes-low" x="50.52" y="105" width="6" height="6" data-item/>
    <rect class="bmo-changes-low" x="74.64" y="105" width="6" height="6" data-item/>
    <rect class="bmo-changes-low" x="96.08" y="105" width="6" height="6" data-item/>
    <rect class="bmo-changes-low" x="109.48" y="105" width="6" height="6" data-item/>
    <rect class="bmo-changes-wrong" x="136.28" y="105" width="6" height="6" data-item/>
    <rect class="bmo-changes-wrong" x="155.04" y="105" width="6" height="6" data-item/>
    <rect class="bmo-changes-wrong" x="168.44" y="105" width="6" height="6" data-item/>
    <path class="bmo-changes-up" d="M195.56 104.95 L199.06 111.05 L192.06 111.05 Z" data-item/>
    <path class="bmo-changes-up" d="M214.32 104.95 L217.82 111.05 L210.82 111.05 Z" data-item/>
    <path class="bmo-changes-up" d="M243.8 104.95 L247.3 111.05 L240.3 111.05 Z" data-item/>
    <path class="bmo-changes-up" d="M265.24 104.95 L268.74 111.05 L261.74 111.05 Z" data-item/>
  </g>
  <path class="bmo-changes-true" d="M182.16 96 V116"/>
  <rect class="bmo-changes-model" x="121.7" y="118" width="3" height="12"/>
  <path class="fig-line" d="M127.2 124 H182.16 M182.16 121 V127"/>
  <text class="fig-text" x="154.68" y="138" text-anchor="middle">3 records wrong</text>
  <!-- 3 columns change -->
  <text class="fig-text" x="8" y="168">3 columns change</text>
  <text class="fig-note" x="292" y="168" text-anchor="end">build a new model</text>
  <rect class="fig-box" x="16.5" y="178.5" width="31" height="21"/>
  <text class="fig-note" x="32" y="193" text-anchor="middle">x</text>
  <rect class="bmo-changes-new" x="48.5" y="178.5" width="55" height="21"/>
  <text class="fig-note" x="76" y="193" text-anchor="middle">device</text>
  <rect class="fig-box" x="104.5" y="178.5" width="47" height="21"/>
  <text class="fig-note" x="128" y="193" text-anchor="middle">class</text>
  <text class="fig-note" x="16" y="216">the model has no input for it</text>
</svg>
```

```html figure=bmo-run
<svg viewBox="0 0 300 252" role="img" aria-label="One run of 120 days with fast drift and an update every 14 days. Top, the cut-offs: the true cut-off climbs in a straight dashed line from 40 to 82; the batch model stays flat at 40; the mini-batch model climbs in steps, one every 14 days, ending at 76; the online model, which changes after every record, drawn as a ring every 12 days, stays on the true cut-off. Bottom, accuracy from 50 to 100 percent: online stays near 100, mini-batch between 90 and 100, and batch falls from 100 to about 60.">
  <style>.bmo-run-true { stroke: var(--fg); stroke-dasharray: 4 3; fill: none; } .bmo-run-batch { stroke: var(--muted); fill: none; } .bmo-run-mini { stroke: var(--accent); fill: none; stroke-width: 1.5; } .bmo-run-online { stroke: var(--fg); fill: none; } .bmo-run-ring { fill: var(--bg); stroke: var(--fg); }</style>
  <!-- top: the cut-offs -->
  <text class="fig-text" x="8" y="12">cut-off</text>
  <path class="fig-line" d="M36 18 V104 H288"/>
  <text class="fig-note" x="30" y="101.69" text-anchor="end">40</text>
  <path class="fig-line" d="M33 97.69 H36"/>
  <text class="fig-note" x="30" y="70.15" text-anchor="end">60</text>
  <path class="fig-line" d="M33 66.15 H36"/>
  <text class="fig-note" x="30" y="38.62" text-anchor="end">80</text>
  <path class="fig-line" d="M33 34.62 H36"/>
  <path class="bmo-run-true" d="M36 97.69 L38.1 97.69 L288 32.01"/>
  <path class="bmo-run-batch" d="M36 97.7 H288"/>
  <path class="bmo-run-mini" d="M36 97.7 H65.4 V94.5 H94.8 V87.67 H124.2 V79.03 H153.6 V70.61 H183 V63.52 H212.4 V55.51 H241.8 V47.87 H271.2 V40.42 H288"/>
  <g data-count="10">
    <circle class="bmo-run-ring" cx="61.2" cy="91.39" r="2.5" data-item/>
    <circle class="bmo-run-ring" cx="86.4" cy="84.3" r="2.5" data-item/>
    <circle class="bmo-run-ring" cx="111.6" cy="78.78" r="2.5" data-item/>
    <circle class="bmo-run-ring" cx="136.8" cy="71.68" r="2.5" data-item/>
    <circle class="bmo-run-ring" cx="162" cy="64.59" r="2.5" data-item/>
    <circle class="bmo-run-ring" cx="187.2" cy="59.07" r="2.5" data-item/>
    <circle class="bmo-run-ring" cx="212.4" cy="52.76" r="2.5" data-item/>
    <circle class="bmo-run-ring" cx="237.6" cy="44.87" r="2.5" data-item/>
    <circle class="bmo-run-ring" cx="262.8" cy="38.57" r="2.5" data-item/>
    <circle class="bmo-run-ring" cx="288" cy="32.26" r="2.5" data-item/>
  </g>
  <text class="fig-note" x="288" y="23.46" text-anchor="end">true cut-off</text>
  <text class="fig-note" x="156" y="58.59" text-anchor="end">online</text>
  <text class="fig-text" x="170.4" y="84.61">mini-batch</text>
  <text class="fig-note" x="288" y="92.7" text-anchor="end">batch</text>
  <!-- bottom: accuracy -->
  <text class="fig-text" x="8" y="132">accuracy</text>
  <path class="fig-line" d="M36 138 V222 H288"/>
  <text class="fig-note" x="30" y="146" text-anchor="end">100%</text>
  <path class="fig-line" d="M33 142 H36"/>
  <text class="fig-note" x="30" y="186" text-anchor="end">75%</text>
  <path class="fig-line" d="M33 182 H36"/>
  <text class="fig-note" x="30" y="226" text-anchor="end">50%</text>
  <path class="fig-line" d="M33 222 H36"/>
  <path class="bmo-run-batch" d="M36 142 L38.1 142.4 L40.2 143.2 L42.3 142.8 L44.4 144.8 L46.5 144.8 L48.6 145.2 L50.7 144.8 L52.8 145.6 L54.9 146.8 L57 148.8 L59.1 148.8 L61.2 146.4 L63.3 150.8 L65.4 149.6 L67.5 149.6 L69.6 148 L71.7 149.2 L73.8 153.2 L75.9 155.2 L78 154.4 L80.1 150.4 L82.2 152.4 L84.3 155.2 L86.4 153.2 L88.5 156.4 L90.6 162.8 L92.7 159.2 L94.8 159.2 L96.9 157.6 L99 158.8 L101.1 163.2 L103.2 161.6 L105.3 162.4 L107.4 159.2 L109.5 158 L111.6 164 L113.7 161.2 L115.8 160 L117.9 165.6 L120 160 L122.1 166 L124.2 164 L126.3 163.2 L128.4 165.6 L130.5 166 L132.6 176.4 L134.7 166 L136.8 169.6 L138.9 172 L141 164.8 L143.1 167.6 L145.2 171.2 L147.3 173.6 L149.4 176 L151.5 176.8 L153.6 171.6 L155.7 178.4 L157.8 178.4 L159.9 180 L162 177.2 L164.1 172.4 L166.2 174 L168.3 179.6 L170.4 174 L172.5 177.6 L174.6 176 L176.7 180.4 L178.8 181.2 L180.9 176 L183 180.8 L185.1 177.6 L187.2 181.6 L189.3 187.2 L191.4 183.6 L193.5 184 L195.6 186 L197.7 184.4 L199.8 190.4 L201.9 188.8 L204 180 L206.1 188.8 L208.2 189.6 L210.3 186.8 L212.4 183.6 L214.5 186.4 L216.6 190 L218.7 192.4 L220.8 193.6 L222.9 199.6 L225 186.8 L227.1 190.4 L229.2 195.2 L231.3 195.6 L233.4 195.6 L235.5 198 L237.6 196.4 L239.7 197.6 L241.8 190.4 L243.9 196.4 L246 194.4 L248.1 196 L250.2 199.6 L252.3 199.2 L254.4 202.4 L256.5 206.8 L258.6 202.4 L260.7 205.6 L262.8 200.4 L264.9 206 L267 208 L269.1 207.2 L271.2 202.8 L273.3 206.8 L275.4 197.6 L277.5 208.4 L279.6 213.6 L281.7 206.4 L283.8 210.4 L285.9 205.6"/>
  <path class="bmo-run-online" d="M36 142 L38.1 142.4 L40.2 142.8 L42.3 142 L44.4 142.4 L46.5 143.6 L48.6 142 L50.7 142.4 L52.8 142.4 L54.9 142.4 L57 142 L59.1 142.4 L61.2 142 L63.3 142.4 L65.4 142 L67.5 142.8 L69.6 142 L71.7 142 L73.8 142 L75.9 143.2 L78 142 L80.1 142.4 L82.2 142 L84.3 142.8 L86.4 142 L88.5 142.4 L90.6 142 L92.7 142.4 L94.8 142.8 L96.9 142.8 L99 142 L101.1 142.4 L103.2 142 L105.3 142.8 L107.4 142.8 L109.5 142 L111.6 142.4 L113.7 142.4 L115.8 142.4 L117.9 142.8 L120 142.4 L122.1 142.4 L124.2 142 L126.3 142.4 L128.4 142.4 L130.5 142 L132.6 142.4 L134.7 142.4 L136.8 142.8 L138.9 142.8 L141 142 L143.1 142.4 L145.2 142 L147.3 142.4 L149.4 142.4 L151.5 142.4 L153.6 142.4 L155.7 142 L157.8 142.4 L159.9 142.4 L162 142 L164.1 142.4 L166.2 142 L168.3 142.4 L170.4 142.4 L172.5 142 L174.6 142 L176.7 142.8 L178.8 142 L180.9 142.4 L183 142.4 L185.1 143.6 L187.2 143.6 L189.3 142 L191.4 142 L193.5 142.4 L195.6 142.4 L197.7 142.4 L199.8 142.4 L201.9 142 L204 142.4 L206.1 142 L208.2 142.4 L210.3 142 L212.4 142.8 L214.5 142.8 L216.6 142.4 L218.7 142.4 L220.8 142.4 L222.9 142.8 L225 142.4 L227.1 142 L229.2 142.4 L231.3 142.4 L233.4 142.4 L235.5 143.2 L237.6 142 L239.7 142.4 L241.8 142.4 L243.9 142.8 L246 142.4 L248.1 142.4 L250.2 142 L252.3 142.4 L254.4 142.4 L256.5 142.4 L258.6 142 L260.7 142.4 L262.8 142 L264.9 142.4 L267 142.4 L269.1 142.8 L271.2 142.4 L273.3 142.4 L275.4 142.4 L277.5 142 L279.6 142.4 L281.7 142.4 L283.8 143.6 L285.9 142.4"/>
  <path class="bmo-run-mini" d="M36 142 L38.1 142.4 L40.2 143.2 L42.3 142.8 L44.4 144.8 L46.5 144.8 L48.6 145.2 L50.7 144.8 L52.8 145.6 L54.9 146.8 L57 148.8 L59.1 148.8 L61.2 146.4 L63.3 150.8 L65.4 146.4 L67.5 146.8 L69.6 146.4 L71.7 146.4 L73.8 148.4 L75.9 150 L78 151.6 L80.1 148 L82.2 148.8 L84.3 152 L86.4 150 L88.5 151.6 L90.6 156.8 L92.7 157.2 L94.8 145.6 L96.9 147.2 L99 148.4 L101.1 150.8 L103.2 151.6 L105.3 151.2 L107.4 151.2 L109.5 151.2 L111.6 152.4 L113.7 153.2 L115.8 148 L117.9 158 L120 152.4 L122.1 156 L124.2 147.2 L126.3 146 L128.4 146 L130.5 147.2 L132.6 153.2 L134.7 151.6 L136.8 150 L138.9 148 L141 148 L143.1 148.8 L145.2 154 L147.3 152.8 L149.4 155.6 L151.5 155.2 L153.6 144.8 L155.7 149.2 L157.8 147.6 L159.9 146.8 L162 149.6 L164.1 148.4 L166.2 144.8 L168.3 149.2 L170.4 147.2 L172.5 151.2 L174.6 151.6 L176.7 152 L178.8 155.2 L180.9 151.2 L183 147.2 L185.1 145.6 L187.2 149.2 L189.3 147.2 L191.4 150.4 L193.5 148.4 L195.6 150.8 L197.7 150 L199.8 150.8 L201.9 152.4 L204 151.2 L206.1 152.8 L208.2 153.2 L210.3 152.8 L212.4 147.2 L214.5 148.8 L216.6 148 L218.7 150.8 L220.8 149.2 L222.9 150.8 L225 147.6 L227.1 148.4 L229.2 150.8 L231.3 151.6 L233.4 153.2 L235.5 150 L237.6 150 L239.7 152 L241.8 146.4 L243.9 146.8 L246 148.4 L248.1 148 L250.2 148.4 L252.3 147.6 L254.4 148.8 L256.5 152 L258.6 150.8 L260.7 152.8 L262.8 152.4 L264.9 154.4 L267 157.2 L269.1 152 L271.2 144.8 L273.3 148.8 L275.4 147.2 L277.5 146 L279.6 150.8 L281.7 148 L283.8 149.2 L285.9 151.2"/>
  <text class="fig-note" x="288" y="136" text-anchor="end">online</text>
  <text class="fig-text" x="288" y="170" text-anchor="end">mini-batch</text>
  <text class="fig-note" x="246" y="184.8" text-anchor="middle">batch</text>
  <text class="fig-note" x="36" y="236" text-anchor="middle">0</text>
  <path class="fig-line" d="M36 222 V225"/>
  <text class="fig-note" x="162" y="236" text-anchor="middle">60</text>
  <path class="fig-line" d="M162 222 V225"/>
  <text class="fig-note" x="288" y="236" text-anchor="end">120 days</text>
  <path class="fig-line" d="M288 222 V225"/>
</svg>
```

```html figure=bmo-labels
<svg viewBox="0 0 300 118" role="img" aria-label="Thirty-one columns, one per day from 30 days ago to today. The filled part of each column is the share of that day's payments whose right answer is known: nearly all for the oldest days, falling to none for today. The shape is made up.">
  <style>.bmo-labels-day { fill: none; stroke: var(--muted); } .bmo-labels-known { fill: var(--muted); }</style>
  <text class="fig-text" x="16" y="20">answer known</text>
  <text class="fig-text" x="284" y="20" text-anchor="end">not known yet</text>
  <g data-count="31">
    <rect class="bmo-labels-day" x="16.5" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="16" y="30.43" width="6" height="63.57"/>
    <rect class="bmo-labels-day" x="25.3" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="24.8" y="30.51" width="6" height="63.49"/>
    <rect class="bmo-labels-day" x="34.1" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="33.6" y="30.6" width="6" height="63.4"/>
    <rect class="bmo-labels-day" x="42.9" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="42.4" y="30.71" width="6" height="63.29"/>
    <rect class="bmo-labels-day" x="51.7" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="51.2" y="30.84" width="6" height="63.16"/>
    <rect class="bmo-labels-day" x="60.5" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="60" y="30.99" width="6" height="63.01"/>
    <rect class="bmo-labels-day" x="69.3" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="68.8" y="31.17" width="6" height="62.83"/>
    <rect class="bmo-labels-day" x="78.1" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="77.6" y="31.38" width="6" height="62.62"/>
    <rect class="bmo-labels-day" x="86.9" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="86.4" y="31.64" width="6" height="62.36"/>
    <rect class="bmo-labels-day" x="95.7" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="95.2" y="31.93" width="6" height="62.07"/>
    <rect class="bmo-labels-day" x="104.5" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="104" y="32.28" width="6" height="61.72"/>
    <rect class="bmo-labels-day" x="113.3" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="112.8" y="32.7" width="6" height="61.3"/>
    <rect class="bmo-labels-day" x="122.1" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="121.6" y="33.19" width="6" height="60.81"/>
    <rect class="bmo-labels-day" x="130.9" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="130.4" y="33.76" width="6" height="60.24"/>
    <rect class="bmo-labels-day" x="139.7" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="139.2" y="34.45" width="6" height="59.55"/>
    <rect class="bmo-labels-day" x="148.5" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="148" y="35.25" width="6" height="58.75"/>
    <rect class="bmo-labels-day" x="157.3" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="156.8" y="36.21" width="6" height="57.79"/>
    <rect class="bmo-labels-day" x="166.1" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="165.6" y="37.33" width="6" height="56.67"/>
    <rect class="bmo-labels-day" x="174.9" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="174.4" y="38.66" width="6" height="55.34"/>
    <rect class="bmo-labels-day" x="183.7" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="183.2" y="40.23" width="6" height="53.77"/>
    <rect class="bmo-labels-day" x="192.5" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="192" y="42.09" width="6" height="51.91"/>
    <rect class="bmo-labels-day" x="201.3" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="200.8" y="44.28" width="6" height="49.72"/>
    <rect class="bmo-labels-day" x="210.1" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="209.6" y="46.87" width="6" height="47.13"/>
    <rect class="bmo-labels-day" x="218.9" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="218.4" y="49.93" width="6" height="44.07"/>
    <rect class="bmo-labels-day" x="227.7" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="227.2" y="53.54" width="6" height="40.46"/>
    <rect class="bmo-labels-day" x="236.5" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="236" y="57.81" width="6" height="36.19"/>
    <rect class="bmo-labels-day" x="245.3" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="244.8" y="62.86" width="6" height="31.14"/>
    <rect class="bmo-labels-day" x="254.1" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="253.6" y="68.82" width="6" height="25.18"/>
    <rect class="bmo-labels-day" x="262.9" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="262.4" y="75.86" width="6" height="18.14"/>
    <rect class="bmo-labels-day" x="271.7" y="30.5" width="5" height="63" data-item/>
    <rect class="bmo-labels-known" x="271.2" y="84.17" width="6" height="9.83"/>
    <rect class="bmo-labels-day" x="280.5" y="30.5" width="5" height="63" data-item/>
  </g>
  <path class="fig-line" d="M16 98 H284"/>
  <text class="fig-note" x="16" y="112">30 days ago</text>
  <text class="fig-note" x="284" y="112" text-anchor="end">today</text>
</svg>
```

```html figure=bmo-newclass
<svg viewBox="0 0 300 262" role="img" aria-label="Two panels with the same payments on two features. Squares, class A, genuine, sit on the left; triangles, class B, fraud, on the right; four payments of a new kind of fraud sit in the middle. An update: the new payments are labelled B, and the boundary moves from its old place, dashed, to the left of them. A new class: the new payments are diamonds, class C, and a new model with three classes has two boundaries, A, then C, then B.">
  <style>.bmo-newclass-a { fill: var(--bg); stroke: var(--fg); } .bmo-newclass-b { fill: var(--fg); } .bmo-newclass-c { fill: var(--accent); } .bmo-newclass-old { stroke: var(--muted); stroke-dasharray: 4 3; fill: none; }</style>
  <!-- panel 1 -->
  <text class="fig-text" x="8" y="14">an update</text>
  <text class="fig-note" x="292" y="14" text-anchor="end">the boundary moves</text>
  <g data-count="6">
    <rect class="bmo-newclass-a" x="32.5" y="42.5" width="7" height="7" data-item/>
    <rect class="bmo-newclass-a" x="56.5" y="72.5" width="7" height="7" data-item/>
    <rect class="bmo-newclass-a" x="72.5" y="36.5" width="7" height="7" data-item/>
    <rect class="bmo-newclass-a" x="90.5" y="62.5" width="7" height="7" data-item/>
    <rect class="bmo-newclass-a" x="48.5" y="88.5" width="7" height="7" data-item/>
    <rect class="bmo-newclass-a" x="78.5" y="90.5" width="7" height="7" data-item/>
  </g>
  <g data-count="5">
    <path class="bmo-newclass-b" d="M222 40.09 L226.5 47.91 L217.5 47.91 Z" data-item/>
    <path class="bmo-newclass-b" d="M246 68.08 L250.5 75.92 L241.5 75.92 Z" data-item/>
    <path class="bmo-newclass-b" d="M266 42.09 L270.5 49.91 L261.5 49.91 Z" data-item/>
    <path class="bmo-newclass-b" d="M232 90.08 L236.5 97.92 L227.5 97.92 Z" data-item/>
    <path class="bmo-newclass-b" d="M272 86.08 L276.5 93.92 L267.5 93.92 Z" data-item/>
  </g>
  <g data-count="4">
    <path class="bmo-newclass-c" d="M140 44.09 L144.5 51.91 L135.5 51.91 Z" data-item/>
    <path class="bmo-newclass-c" d="M152 70.08 L156.5 77.92 L147.5 77.92 Z" data-item/>
    <path class="bmo-newclass-c" d="M136 82.08 L140.5 89.92 L131.5 89.92 Z" data-item/>
    <path class="bmo-newclass-c" d="M160 92.08 L164.5 99.92 L155.5 99.92 Z" data-item/>
  </g>
  <path class="bmo-newclass-old" d="M196 24 L176 108"/>
  <path class="fig-line fig-focus" d="M128 24 L108 108"/>
  <text class="fig-note" x="198" y="34">old</text>
  <text class="fig-note" x="110" y="34" text-anchor="end">moved</text>
  <text class="fig-note" x="8" y="122">A genuine</text>
  <text class="fig-note" x="292" y="122" text-anchor="end">B fraud</text>
  <text class="fig-text" x="150" y="122" text-anchor="middle">new fraud, as B</text>
  <!-- panel 2 -->
  <text class="fig-text" x="8" y="146">a new class</text>
  <text class="fig-note" x="292" y="146" text-anchor="end">a new model, 3 classes</text>
  <g data-count="6">
    <rect class="bmo-newclass-a" x="32.5" y="174.5" width="7" height="7" data-item/>
    <rect class="bmo-newclass-a" x="56.5" y="204.5" width="7" height="7" data-item/>
    <rect class="bmo-newclass-a" x="72.5" y="168.5" width="7" height="7" data-item/>
    <rect class="bmo-newclass-a" x="90.5" y="194.5" width="7" height="7" data-item/>
    <rect class="bmo-newclass-a" x="48.5" y="220.5" width="7" height="7" data-item/>
    <rect class="bmo-newclass-a" x="78.5" y="222.5" width="7" height="7" data-item/>
  </g>
  <g data-count="5">
    <path class="bmo-newclass-b" d="M222 172.09 L226.5 179.91 L217.5 179.91 Z" data-item/>
    <path class="bmo-newclass-b" d="M246 200.09 L250.5 207.91 L241.5 207.91 Z" data-item/>
    <path class="bmo-newclass-b" d="M266 174.09 L270.5 181.91 L261.5 181.91 Z" data-item/>
    <path class="bmo-newclass-b" d="M232 222.09 L236.5 229.91 L227.5 229.91 Z" data-item/>
    <path class="bmo-newclass-b" d="M272 218.09 L276.5 225.91 L267.5 225.91 Z" data-item/>
  </g>
  <g data-count="4">
    <path class="bmo-newclass-c" d="M140 175.8 L144.2 180 L140 184.2 L135.8 180 Z" data-item/>
    <path class="bmo-newclass-c" d="M152 201.8 L156.2 206 L152 210.2 L147.8 206 Z" data-item/>
    <path class="bmo-newclass-c" d="M136 213.8 L140.2 218 L136 222.2 L131.8 218 Z" data-item/>
    <path class="bmo-newclass-c" d="M160 223.8 L164.2 228 L160 232.2 L155.8 228 Z" data-item/>
  </g>
  <path class="fig-line" d="M128 156 L108 240"/>
  <path class="fig-line" d="M196 156 L176 240"/>
  <text class="fig-note" x="8" y="254">A genuine</text>
  <text class="fig-note" x="292" y="254" text-anchor="end">B fraud</text>
  <text class="fig-text" x="150" y="254" text-anchor="middle">C new kind</text>
</svg>
```
