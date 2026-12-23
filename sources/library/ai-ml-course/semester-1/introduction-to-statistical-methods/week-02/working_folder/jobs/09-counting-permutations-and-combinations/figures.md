## Figures

```html figure=tree
<svg viewBox="0 0 300 154" role="img" aria-label="A tree for filling two places from the letters A, B, C and D. The first place has 4 choices. Under each of them the second place has the 3 letters that are left. That makes 4 times 3, 12 ordered pairs.">
  <style>.tree-cell { fill: var(--surface); stroke: var(--line); } .tree-on { fill: var(--accent); } .tree-onnum { fill: var(--bg); }</style>
  <text class="fig-note" x="8" y="14">first place: 4 choices</text>
  <path class="fig-line" d="M42 48 L20 84"/>
  <path class="fig-line" d="M42 48 L42 84"/>
  <path class="fig-line" d="M42 48 L64 84"/>
  <path class="fig-line" d="M114 48 L92 84"/>
  <path class="fig-line" d="M114 48 L114 84"/>
  <path class="fig-line" d="M114 48 L136 84"/>
  <path class="fig-line" d="M186 48 L164 84"/>
  <path class="fig-line" d="M186 48 L186 84"/>
  <path class="fig-line" d="M186 48 L208 84"/>
  <path class="fig-line" d="M258 48 L236 84"/>
  <path class="fig-line" d="M258 48 L258 84"/>
  <path class="fig-line" d="M258 48 L280 84"/>
  <g data-count="4"><rect class="tree-on" x="29" y="24" width="26" height="24" rx="3" data-item/><rect class="tree-on" x="101" y="24" width="26" height="24" rx="3" data-item/><rect class="tree-on" x="173" y="24" width="26" height="24" rx="3" data-item/><rect class="tree-on" x="245" y="24" width="26" height="24" rx="3" data-item/></g>
  <text class="fig-text tree-onnum" x="42" y="40" text-anchor="middle">A</text>
  <rect class="tree-cell" x="11" y="84" width="18" height="22" rx="3"/>
  <text class="fig-text" x="20" y="99" text-anchor="middle">B</text>
  <rect class="tree-cell" x="33" y="84" width="18" height="22" rx="3"/>
  <text class="fig-text" x="42" y="99" text-anchor="middle">C</text>
  <rect class="tree-cell" x="55" y="84" width="18" height="22" rx="3"/>
  <text class="fig-text" x="64" y="99" text-anchor="middle">D</text>
  <text class="fig-text tree-onnum" x="114" y="40" text-anchor="middle">B</text>
  <rect class="tree-cell" x="83" y="84" width="18" height="22" rx="3"/>
  <text class="fig-text" x="92" y="99" text-anchor="middle">A</text>
  <rect class="tree-cell" x="105" y="84" width="18" height="22" rx="3"/>
  <text class="fig-text" x="114" y="99" text-anchor="middle">C</text>
  <rect class="tree-cell" x="127" y="84" width="18" height="22" rx="3"/>
  <text class="fig-text" x="136" y="99" text-anchor="middle">D</text>
  <text class="fig-text tree-onnum" x="186" y="40" text-anchor="middle">C</text>
  <rect class="tree-cell" x="155" y="84" width="18" height="22" rx="3"/>
  <text class="fig-text" x="164" y="99" text-anchor="middle">A</text>
  <rect class="tree-cell" x="177" y="84" width="18" height="22" rx="3"/>
  <text class="fig-text" x="186" y="99" text-anchor="middle">B</text>
  <rect class="tree-cell" x="199" y="84" width="18" height="22" rx="3"/>
  <text class="fig-text" x="208" y="99" text-anchor="middle">D</text>
  <text class="fig-text tree-onnum" x="258" y="40" text-anchor="middle">D</text>
  <rect class="tree-cell" x="227" y="84" width="18" height="22" rx="3"/>
  <text class="fig-text" x="236" y="99" text-anchor="middle">A</text>
  <rect class="tree-cell" x="249" y="84" width="18" height="22" rx="3"/>
  <text class="fig-text" x="258" y="99" text-anchor="middle">B</text>
  <rect class="tree-cell" x="271" y="84" width="18" height="22" rx="3"/>
  <text class="fig-text" x="280" y="99" text-anchor="middle">C</text>
  <text class="fig-note" x="8" y="126">second place: 3 letters left</text>
  <text class="fig-text" x="8" y="146">4 x 3 = 12 ordered pairs</text>
</svg>
```

```html figure=groups
<svg viewBox="0 0 300 186" role="img" aria-label="All 24 ordered picks of three letters from A, B, C and D, in four rows of six. Each row holds the six orders of one set: ABC, ABD, ACD and BCD. 24 orders divided by 6 leaves 4 sets.">
  <style>.groups-cell { fill: var(--surface); stroke: var(--line); } .groups-on { fill: var(--accent); } .groups-onnum { fill: var(--bg); }</style>
  <text class="fig-note" x="8" y="14">chosen</text>
  <text class="fig-note" x="70" y="14">its 3! = 6 orders</text>
  <rect class="groups-on" x="8" y="24" width="46" height="26" rx="3"/>
  <text class="fig-text groups-onnum" x="31" y="41" text-anchor="middle">ABC</text>
  <g data-count="6"><rect class="groups-cell" x="70" y="24" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="107" y="24" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="144" y="24" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="181" y="24" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="218" y="24" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="255" y="24" width="33" height="26" rx="3" data-item/></g>
  <text class="fig-note" x="86.5" y="41" text-anchor="middle">ABC</text>
  <text class="fig-note" x="123.5" y="41" text-anchor="middle">ACB</text>
  <text class="fig-note" x="160.5" y="41" text-anchor="middle">BAC</text>
  <text class="fig-note" x="197.5" y="41" text-anchor="middle">BCA</text>
  <text class="fig-note" x="234.5" y="41" text-anchor="middle">CAB</text>
  <text class="fig-note" x="271.5" y="41" text-anchor="middle">CBA</text>
  <rect class="groups-on" x="8" y="58" width="46" height="26" rx="3"/>
  <text class="fig-text groups-onnum" x="31" y="75" text-anchor="middle">ABD</text>
  <g data-count="6"><rect class="groups-cell" x="70" y="58" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="107" y="58" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="144" y="58" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="181" y="58" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="218" y="58" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="255" y="58" width="33" height="26" rx="3" data-item/></g>
  <text class="fig-note" x="86.5" y="75" text-anchor="middle">ABD</text>
  <text class="fig-note" x="123.5" y="75" text-anchor="middle">ADB</text>
  <text class="fig-note" x="160.5" y="75" text-anchor="middle">BAD</text>
  <text class="fig-note" x="197.5" y="75" text-anchor="middle">BDA</text>
  <text class="fig-note" x="234.5" y="75" text-anchor="middle">DAB</text>
  <text class="fig-note" x="271.5" y="75" text-anchor="middle">DBA</text>
  <rect class="groups-on" x="8" y="92" width="46" height="26" rx="3"/>
  <text class="fig-text groups-onnum" x="31" y="109" text-anchor="middle">ACD</text>
  <g data-count="6"><rect class="groups-cell" x="70" y="92" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="107" y="92" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="144" y="92" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="181" y="92" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="218" y="92" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="255" y="92" width="33" height="26" rx="3" data-item/></g>
  <text class="fig-note" x="86.5" y="109" text-anchor="middle">ACD</text>
  <text class="fig-note" x="123.5" y="109" text-anchor="middle">ADC</text>
  <text class="fig-note" x="160.5" y="109" text-anchor="middle">CAD</text>
  <text class="fig-note" x="197.5" y="109" text-anchor="middle">CDA</text>
  <text class="fig-note" x="234.5" y="109" text-anchor="middle">DAC</text>
  <text class="fig-note" x="271.5" y="109" text-anchor="middle">DCA</text>
  <rect class="groups-on" x="8" y="126" width="46" height="26" rx="3"/>
  <text class="fig-text groups-onnum" x="31" y="143" text-anchor="middle">BCD</text>
  <g data-count="6"><rect class="groups-cell" x="70" y="126" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="107" y="126" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="144" y="126" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="181" y="126" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="218" y="126" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="255" y="126" width="33" height="26" rx="3" data-item/></g>
  <text class="fig-note" x="86.5" y="143" text-anchor="middle">BCD</text>
  <text class="fig-note" x="123.5" y="143" text-anchor="middle">BDC</text>
  <text class="fig-note" x="160.5" y="143" text-anchor="middle">CBD</text>
  <text class="fig-note" x="197.5" y="143" text-anchor="middle">CDB</text>
  <text class="fig-note" x="234.5" y="143" text-anchor="middle">DBC</text>
  <text class="fig-note" x="271.5" y="143" text-anchor="middle">DCB</text>
  <text class="fig-text" x="8" y="178">24 orders / 6 = 4 sets</text>
</svg>
```

```html figure=strings
<svg viewBox="0 0 300 168" role="img" aria-label="The ten sequences of five tosses that hold exactly two heads. Beside each is the pair of positions where the heads fall: 1 and 2, 1 and 3, 1 and 4, 1 and 5, 2 and 3, 2 and 4, 2 and 5, 3 and 4, 3 and 5, 4 and 5.">
  <style>.strings-cell { fill: var(--surface); stroke: var(--line); } .strings-on { fill: var(--accent); } .strings-onnum { fill: var(--bg); }</style>
  <text class="fig-note" x="8" y="14">5 tosses, 2 heads: 10 sequences</text>
  <rect class="strings-on" x="8" y="24" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="17" y="38" text-anchor="middle">H</text>
  <rect class="strings-on" x="28" y="24" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="37" y="38" text-anchor="middle">H</text>
  <rect class="strings-cell" x="48" y="24" width="18" height="20" rx="3"/>
  <text class="fig-note" x="57" y="38" text-anchor="middle">T</text>
  <rect class="strings-cell" x="68" y="24" width="18" height="20" rx="3"/>
  <text class="fig-note" x="77" y="38" text-anchor="middle">T</text>
  <rect class="strings-cell" x="88" y="24" width="18" height="20" rx="3"/>
  <text class="fig-note" x="97" y="38" text-anchor="middle">T</text>
  <text class="fig-note" x="114" y="38">1, 2</text>
  <rect class="strings-on" x="8" y="52" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="17" y="66" text-anchor="middle">H</text>
  <rect class="strings-cell" x="28" y="52" width="18" height="20" rx="3"/>
  <text class="fig-note" x="37" y="66" text-anchor="middle">T</text>
  <rect class="strings-on" x="48" y="52" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="57" y="66" text-anchor="middle">H</text>
  <rect class="strings-cell" x="68" y="52" width="18" height="20" rx="3"/>
  <text class="fig-note" x="77" y="66" text-anchor="middle">T</text>
  <rect class="strings-cell" x="88" y="52" width="18" height="20" rx="3"/>
  <text class="fig-note" x="97" y="66" text-anchor="middle">T</text>
  <text class="fig-note" x="114" y="66">1, 3</text>
  <rect class="strings-on" x="8" y="80" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="17" y="94" text-anchor="middle">H</text>
  <rect class="strings-cell" x="28" y="80" width="18" height="20" rx="3"/>
  <text class="fig-note" x="37" y="94" text-anchor="middle">T</text>
  <rect class="strings-cell" x="48" y="80" width="18" height="20" rx="3"/>
  <text class="fig-note" x="57" y="94" text-anchor="middle">T</text>
  <rect class="strings-on" x="68" y="80" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="77" y="94" text-anchor="middle">H</text>
  <rect class="strings-cell" x="88" y="80" width="18" height="20" rx="3"/>
  <text class="fig-note" x="97" y="94" text-anchor="middle">T</text>
  <text class="fig-note" x="114" y="94">1, 4</text>
  <rect class="strings-on" x="8" y="108" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="17" y="122" text-anchor="middle">H</text>
  <rect class="strings-cell" x="28" y="108" width="18" height="20" rx="3"/>
  <text class="fig-note" x="37" y="122" text-anchor="middle">T</text>
  <rect class="strings-cell" x="48" y="108" width="18" height="20" rx="3"/>
  <text class="fig-note" x="57" y="122" text-anchor="middle">T</text>
  <rect class="strings-cell" x="68" y="108" width="18" height="20" rx="3"/>
  <text class="fig-note" x="77" y="122" text-anchor="middle">T</text>
  <rect class="strings-on" x="88" y="108" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="97" y="122" text-anchor="middle">H</text>
  <text class="fig-note" x="114" y="122">1, 5</text>
  <rect class="strings-cell" x="8" y="136" width="18" height="20" rx="3"/>
  <text class="fig-note" x="17" y="150" text-anchor="middle">T</text>
  <rect class="strings-on" x="28" y="136" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="37" y="150" text-anchor="middle">H</text>
  <rect class="strings-on" x="48" y="136" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="57" y="150" text-anchor="middle">H</text>
  <rect class="strings-cell" x="68" y="136" width="18" height="20" rx="3"/>
  <text class="fig-note" x="77" y="150" text-anchor="middle">T</text>
  <rect class="strings-cell" x="88" y="136" width="18" height="20" rx="3"/>
  <text class="fig-note" x="97" y="150" text-anchor="middle">T</text>
  <text class="fig-note" x="114" y="150">2, 3</text>
  <rect class="strings-cell" x="156" y="24" width="18" height="20" rx="3"/>
  <text class="fig-note" x="165" y="38" text-anchor="middle">T</text>
  <rect class="strings-on" x="176" y="24" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="185" y="38" text-anchor="middle">H</text>
  <rect class="strings-cell" x="196" y="24" width="18" height="20" rx="3"/>
  <text class="fig-note" x="205" y="38" text-anchor="middle">T</text>
  <rect class="strings-on" x="216" y="24" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="225" y="38" text-anchor="middle">H</text>
  <rect class="strings-cell" x="236" y="24" width="18" height="20" rx="3"/>
  <text class="fig-note" x="245" y="38" text-anchor="middle">T</text>
  <text class="fig-note" x="262" y="38">2, 4</text>
  <rect class="strings-cell" x="156" y="52" width="18" height="20" rx="3"/>
  <text class="fig-note" x="165" y="66" text-anchor="middle">T</text>
  <rect class="strings-on" x="176" y="52" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="185" y="66" text-anchor="middle">H</text>
  <rect class="strings-cell" x="196" y="52" width="18" height="20" rx="3"/>
  <text class="fig-note" x="205" y="66" text-anchor="middle">T</text>
  <rect class="strings-cell" x="216" y="52" width="18" height="20" rx="3"/>
  <text class="fig-note" x="225" y="66" text-anchor="middle">T</text>
  <rect class="strings-on" x="236" y="52" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="245" y="66" text-anchor="middle">H</text>
  <text class="fig-note" x="262" y="66">2, 5</text>
  <rect class="strings-cell" x="156" y="80" width="18" height="20" rx="3"/>
  <text class="fig-note" x="165" y="94" text-anchor="middle">T</text>
  <rect class="strings-cell" x="176" y="80" width="18" height="20" rx="3"/>
  <text class="fig-note" x="185" y="94" text-anchor="middle">T</text>
  <rect class="strings-on" x="196" y="80" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="205" y="94" text-anchor="middle">H</text>
  <rect class="strings-on" x="216" y="80" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="225" y="94" text-anchor="middle">H</text>
  <rect class="strings-cell" x="236" y="80" width="18" height="20" rx="3"/>
  <text class="fig-note" x="245" y="94" text-anchor="middle">T</text>
  <text class="fig-note" x="262" y="94">3, 4</text>
  <rect class="strings-cell" x="156" y="108" width="18" height="20" rx="3"/>
  <text class="fig-note" x="165" y="122" text-anchor="middle">T</text>
  <rect class="strings-cell" x="176" y="108" width="18" height="20" rx="3"/>
  <text class="fig-note" x="185" y="122" text-anchor="middle">T</text>
  <rect class="strings-on" x="196" y="108" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="205" y="122" text-anchor="middle">H</text>
  <rect class="strings-cell" x="216" y="108" width="18" height="20" rx="3"/>
  <text class="fig-note" x="225" y="122" text-anchor="middle">T</text>
  <rect class="strings-on" x="236" y="108" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="245" y="122" text-anchor="middle">H</text>
  <text class="fig-note" x="262" y="122">3, 5</text>
  <rect class="strings-cell" x="156" y="136" width="18" height="20" rx="3"/>
  <text class="fig-note" x="165" y="150" text-anchor="middle">T</text>
  <rect class="strings-cell" x="176" y="136" width="18" height="20" rx="3"/>
  <text class="fig-note" x="185" y="150" text-anchor="middle">T</text>
  <rect class="strings-cell" x="196" y="136" width="18" height="20" rx="3"/>
  <text class="fig-note" x="205" y="150" text-anchor="middle">T</text>
  <rect class="strings-on" x="216" y="136" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="225" y="150" text-anchor="middle">H</text>
  <rect class="strings-on" x="236" y="136" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="245" y="150" text-anchor="middle">H</text>
  <text class="fig-note" x="262" y="150">4, 5</text>
</svg>
```

```html figure=committee
<svg viewBox="0 0 300 196" role="img" aria-label="The two kinds of committee of five with more women than men. Three of the 4 women and two of the 8 men: 4 times 28, 112 committees. All 4 women and one of the 8 men: 1 times 8, 8 committees.">
  <style>.committee-on { fill: var(--accent); stroke: var(--accent); } .committee-off { fill: none; stroke: var(--muted); }</style>
  <text class="fig-text" x="8" y="14">3 women, 2 men</text>
  <text class="fig-note" x="8" y="40">women</text>
  <g data-count="4"><circle class="committee-on" cx="60" cy="36" r="6" data-item/><circle class="committee-on" cx="78" cy="36" r="6" data-item/><circle class="committee-on" cx="96" cy="36" r="6" data-item/><circle class="committee-off" cx="114" cy="36" r="6" data-item/></g>
  <text class="fig-note" x="208" y="40">4 ways</text>
  <text class="fig-note" x="8" y="66">men</text>
  <g data-count="8"><circle class="committee-on" cx="60" cy="62" r="6" data-item/><circle class="committee-on" cx="78" cy="62" r="6" data-item/><circle class="committee-off" cx="96" cy="62" r="6" data-item/><circle class="committee-off" cx="114" cy="62" r="6" data-item/><circle class="committee-off" cx="132" cy="62" r="6" data-item/><circle class="committee-off" cx="150" cy="62" r="6" data-item/><circle class="committee-off" cx="168" cy="62" r="6" data-item/><circle class="committee-off" cx="186" cy="62" r="6" data-item/></g>
  <text class="fig-note" x="208" y="66">28 ways</text>
  <text class="fig-text" x="208" y="86">4 x 28 = 112</text>
  <text class="fig-text" x="8" y="114">4 women, 1 man</text>
  <text class="fig-note" x="8" y="140">women</text>
  <g data-count="4"><circle class="committee-on" cx="60" cy="136" r="6" data-item/><circle class="committee-on" cx="78" cy="136" r="6" data-item/><circle class="committee-on" cx="96" cy="136" r="6" data-item/><circle class="committee-on" cx="114" cy="136" r="6" data-item/></g>
  <text class="fig-note" x="208" y="140">1 way</text>
  <text class="fig-note" x="8" y="166">men</text>
  <g data-count="8"><circle class="committee-on" cx="60" cy="162" r="6" data-item/><circle class="committee-off" cx="78" cy="162" r="6" data-item/><circle class="committee-off" cx="96" cy="162" r="6" data-item/><circle class="committee-off" cx="114" cy="162" r="6" data-item/><circle class="committee-off" cx="132" cy="162" r="6" data-item/><circle class="committee-off" cx="150" cy="162" r="6" data-item/><circle class="committee-off" cx="168" cy="162" r="6" data-item/><circle class="committee-off" cx="186" cy="162" r="6" data-item/></g>
  <text class="fig-note" x="208" y="166">8 ways</text>
  <text class="fig-text" x="208" y="186">1 x 8 = 8</text>
</svg>
```

```html figure=faulty
<svg viewBox="0 0 300 192" role="img" aria-label="Bars for the number of faulty chips among 3 drawn from 12 chips of which 4 are faulty. Of the 220 sets, 56 have none, 112 have one, 48 have two and 4 have three.">
  <style>.faulty-bar { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">sets of 3 chips, out of 220</text>
  <rect class="faulty-bar" x="34" y="94" width="34" height="56" data-value="56" data-dim="h"/>
  <text class="fig-text" x="51" y="88" text-anchor="middle">56</text>
  <text class="fig-note" x="51" y="166" text-anchor="middle">0</text>
  <rect class="faulty-bar" x="100" y="38" width="34" height="112" data-value="112" data-dim="h"/>
  <text class="fig-text" x="117" y="32" text-anchor="middle">112</text>
  <text class="fig-note" x="117" y="166" text-anchor="middle">1</text>
  <rect class="faulty-bar" x="166" y="102" width="34" height="48" data-value="48" data-dim="h"/>
  <text class="fig-text" x="183" y="96" text-anchor="middle">48</text>
  <text class="fig-note" x="183" y="166" text-anchor="middle">2</text>
  <rect class="faulty-bar" x="232" y="146" width="34" height="4" data-value="4" data-dim="h"/>
  <text class="fig-text" x="249" y="140" text-anchor="middle">4</text>
  <text class="fig-note" x="249" y="166" text-anchor="middle">3</text>
  <path class="fig-line" d="M16 150 H284"/>
  <text class="fig-note" x="150" y="184" text-anchor="middle">faulty chips among the 3</text>
</svg>
```
