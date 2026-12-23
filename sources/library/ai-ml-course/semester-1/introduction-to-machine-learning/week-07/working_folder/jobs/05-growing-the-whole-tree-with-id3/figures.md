## Figures

```html figure=branches
<svg viewBox="0 0 300 234" role="img" aria-label="The 14 days split by Outlook. Sunny: D1, D2, D8 No and D9, D11 Yes, entropy 0.971, ask again. Overcast: D3, D7, D12, D13, all Yes, entropy 0, a leaf. Rain: D4, D5, D10 Yes and D6, D14 No, entropy 0.971, ask again.">
  <style>.branches-yes { fill: var(--accent); stroke: var(--accent); } .branches-no { fill: var(--bg); stroke: var(--fg); } .branches-done { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <path class="branches-yes" d="M104 9 L109 18 L99 18 z"/>
  <text class="fig-note" x="114" y="18" text-anchor="start">Yes</text>
  <rect class="branches-no" x="162" y="10" width="8" height="8"/>
  <text class="fig-note" x="176" y="18" text-anchor="start">No</text>
  <line class="fig-line" x1="150" y1="54" x2="52" y2="94"/>
  <line class="fig-line" x1="150" y1="54" x2="150" y2="94"/>
  <line class="fig-line" x1="150" y1="54" x2="248" y2="94"/>
  <rect class="fig-box" x="110" y="30" width="80" height="24" rx="3"/>
  <text class="fig-text" x="150" y="46" text-anchor="middle">Outlook</text>
  <rect class="fig-box" x="12" y="94" width="80" height="96" rx="3"/>
  <g data-count="5">
    <rect class="branches-no" x="34" y="104" width="8" height="8" data-item=""/>
    <rect class="branches-no" x="34" y="121" width="8" height="8" data-item=""/>
    <rect class="branches-no" x="34" y="138" width="8" height="8" data-item=""/>
    <path class="branches-yes" d="M38 154 L43 163 L33 163 z" data-item=""/>
    <path class="branches-yes" d="M38 171 L43 180 L33 180 z" data-item=""/>
  </g>
  <text class="fig-note" x="48" y="112" text-anchor="start">D1</text>
  <text class="fig-note" x="48" y="129" text-anchor="start">D2</text>
  <text class="fig-note" x="48" y="146" text-anchor="start">D8</text>
  <text class="fig-note" x="48" y="163" text-anchor="start">D9</text>
  <text class="fig-note" x="48" y="180" text-anchor="start">D11</text>
  <text class="fig-text" x="52" y="208" text-anchor="middle">H = 0.971</text>
  <text class="fig-note" x="52" y="224" text-anchor="middle">ask again</text>
  <rect class="branches-done" x="110" y="94" width="80" height="96" rx="3"/>
  <g data-count="4">
    <path class="branches-yes" d="M136 103 L141 112 L131 112 z" data-item=""/>
    <path class="branches-yes" d="M136 120 L141 129 L131 129 z" data-item=""/>
    <path class="branches-yes" d="M136 137 L141 146 L131 146 z" data-item=""/>
    <path class="branches-yes" d="M136 154 L141 163 L131 163 z" data-item=""/>
  </g>
  <text class="fig-text" x="146" y="112" text-anchor="start">D3</text>
  <text class="fig-text" x="146" y="129" text-anchor="start">D7</text>
  <text class="fig-text" x="146" y="146" text-anchor="start">D12</text>
  <text class="fig-text" x="146" y="163" text-anchor="start">D13</text>
  <text class="fig-text" x="150" y="208" text-anchor="middle">H = 0</text>
  <text class="fig-text" x="150" y="224" text-anchor="middle">leaf: Yes</text>
  <rect class="fig-box" x="208" y="94" width="80" height="96" rx="3"/>
  <g data-count="5">
    <path class="branches-yes" d="M234 103 L239 112 L229 112 z" data-item=""/>
    <path class="branches-yes" d="M234 120 L239 129 L229 129 z" data-item=""/>
    <rect class="branches-no" x="230" y="138" width="8" height="8" data-item=""/>
    <path class="branches-yes" d="M234 154 L239 163 L229 163 z" data-item=""/>
    <rect class="branches-no" x="230" y="172" width="8" height="8" data-item=""/>
  </g>
  <text class="fig-note" x="244" y="112" text-anchor="start">D4</text>
  <text class="fig-note" x="244" y="129" text-anchor="start">D5</text>
  <text class="fig-note" x="244" y="146" text-anchor="start">D6</text>
  <text class="fig-note" x="244" y="163" text-anchor="start">D10</text>
  <text class="fig-note" x="244" y="180" text-anchor="start">D14</text>
  <text class="fig-text" x="248" y="208" text-anchor="middle">H = 0.971</text>
  <text class="fig-note" x="248" y="224" text-anchor="middle">ask again</text>
  <text class="fig-note" x="88" y="72" text-anchor="end">Sunny</text>
  <text class="fig-note" x="154" y="90" text-anchor="start">Overcast</text>
  <text class="fig-note" x="216" y="68" text-anchor="start">Rain</text>
</svg>
```

```html figure=second
<svg viewBox="0 0 300 236" role="img" aria-label="Gains inside two branches, on one scale. Sunny rows: Humidity 0.971, Temperature 0.571, Wind 0.020. Rain rows: Wind 0.971, Temperature 0.020, Humidity 0.020.">
  <style>.second-top { fill: var(--accent); } .second-part { fill: var(--muted); }</style>
  <text class="fig-text" x="10" y="18" text-anchor="start">Sunny rows: gain</text>
  <text class="fig-text" x="88" y="44" text-anchor="end">Humidity</text>
  <rect class="second-top" x="96" y="30" width="150" height="20" data-value="0.9710" data-dim="w"/>
  <text class="fig-text" x="254" y="44" text-anchor="start">0.971</text>
  <text class="fig-note" x="88" y="72" text-anchor="end">Temperature</text>
  <rect class="second-part" x="96" y="58" width="88.2" height="20" data-value="0.5710" data-dim="w"/>
  <text class="fig-note" x="192.2" y="72" text-anchor="start">0.571</text>
  <text class="fig-note" x="88" y="100" text-anchor="end">Wind</text>
  <rect class="second-part" x="96" y="86" width="3.1" height="20" data-value="0.0200" data-dim="w"/>
  <text class="fig-note" x="107.1" y="100" text-anchor="start">0.020</text>
  <line class="fig-line" x1="96" y1="26" x2="96" y2="110"/>
  <text class="fig-text" x="10" y="134" text-anchor="start">Rain rows: gain</text>
  <text class="fig-text" x="88" y="160" text-anchor="end">Wind</text>
  <rect class="second-top" x="96" y="146" width="150" height="20" data-value="0.9710" data-dim="w"/>
  <text class="fig-text" x="254" y="160" text-anchor="start">0.971</text>
  <text class="fig-note" x="88" y="188" text-anchor="end">Temperature</text>
  <rect class="second-part" x="96" y="174" width="3.1" height="20" data-value="0.0200" data-dim="w"/>
  <text class="fig-note" x="107.1" y="188" text-anchor="start">0.020</text>
  <text class="fig-note" x="88" y="216" text-anchor="end">Humidity</text>
  <rect class="second-part" x="96" y="202" width="3.1" height="20" data-value="0.0200" data-dim="w"/>
  <text class="fig-note" x="107.1" y="216" text-anchor="start">0.020</text>
  <line class="fig-line" x1="96" y1="142" x2="96" y2="226"/>
</svg>
```

```html figure=finished
<svg viewBox="0 0 300 230" role="img" aria-label="The finished tennis tree. Sunny, then Humidity: High is No, days D1, D2, D8; Normal is Yes, D9, D11. Overcast is Yes, D3, D7, D12, D13. Rain, then Wind: Strong is No, D6, D14; Weak is Yes, D4, D5, D10.">
  <style>.finished-leaf { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <line class="fig-line" x1="150" y1="34" x2="64" y2="76"/>
  <line class="fig-line" x1="150" y1="34" x2="150" y2="76"/>
  <line class="fig-line" x1="150" y1="34" x2="236" y2="76"/>
  <line class="fig-line" x1="64" y1="100" x2="36" y2="150"/>
  <line class="fig-line" x1="64" y1="100" x2="93" y2="150"/>
  <line class="fig-line" x1="236" y1="100" x2="207" y2="150"/>
  <line class="fig-line" x1="236" y1="100" x2="264" y2="150"/>
  <rect class="fig-box" x="114" y="10" width="72" height="24" rx="3"/>
  <text class="fig-text" x="150" y="26" text-anchor="middle">Outlook</text>
  <rect class="fig-box" x="28" y="76" width="72" height="24" rx="3"/>
  <text class="fig-text" x="64" y="92" text-anchor="middle">Humidity</text>
  <rect class="fig-box" x="211" y="76" width="50" height="24" rx="3"/>
  <text class="fig-text" x="236" y="92" text-anchor="middle">Wind</text>
  <rect class="finished-leaf" x="130" y="76" width="40" height="24" rx="12"/>
  <text class="fig-text" x="150" y="92" text-anchor="middle">Yes</text>
  <text class="fig-note" x="150" y="116" text-anchor="middle">D3</text>
  <text class="fig-note" x="150" y="131" text-anchor="middle">D7</text>
  <text class="fig-note" x="150" y="146" text-anchor="middle">D12</text>
  <text class="fig-note" x="150" y="161" text-anchor="middle">D13</text>
  <rect class="fig-box" x="16" y="150" width="40" height="24" rx="12"/>
  <text class="fig-text" x="36" y="166" text-anchor="middle">No</text>
  <text class="fig-note" x="36" y="190" text-anchor="middle">D1</text>
  <text class="fig-note" x="36" y="205" text-anchor="middle">D2</text>
  <text class="fig-note" x="36" y="220" text-anchor="middle">D8</text>
  <rect class="finished-leaf" x="73" y="150" width="40" height="24" rx="12"/>
  <text class="fig-text" x="93" y="166" text-anchor="middle">Yes</text>
  <text class="fig-note" x="93" y="190" text-anchor="middle">D9</text>
  <text class="fig-note" x="93" y="205" text-anchor="middle">D11</text>
  <rect class="fig-box" x="187" y="150" width="40" height="24" rx="12"/>
  <text class="fig-text" x="207" y="166" text-anchor="middle">No</text>
  <text class="fig-note" x="207" y="190" text-anchor="middle">D6</text>
  <text class="fig-note" x="207" y="205" text-anchor="middle">D14</text>
  <rect class="finished-leaf" x="244" y="150" width="40" height="24" rx="12"/>
  <text class="fig-text" x="264" y="166" text-anchor="middle">Yes</text>
  <text class="fig-note" x="264" y="190" text-anchor="middle">D4</text>
  <text class="fig-note" x="264" y="205" text-anchor="middle">D5</text>
  <text class="fig-note" x="264" y="220" text-anchor="middle">D10</text>
  <text class="fig-note" x="96" y="56" text-anchor="end">Sunny</text>
  <text class="fig-note" x="154" y="73" text-anchor="start">Overcast</text>
  <text class="fig-note" x="204" y="56" text-anchor="start">Rain</text>
  <text class="fig-note" x="42" y="128" text-anchor="end">High</text>
  <text class="fig-note" x="84" y="122" text-anchor="start">Normal</text>
  <text class="fig-note" x="214" y="128" text-anchor="end">Strong</text>
  <text class="fig-note" x="256" y="128" text-anchor="start">Weak</text>
</svg>
```

```html figure=students
<svg viewBox="0 0 300 190" role="img" aria-label="Tree of depth 1 for 15 students. Preparation time Low: 1 Excellent and 5 Poor, leaf Poor, entropy 0.650. Medium: 5 Good, leaf Good. High: 4 Excellent, leaf Excellent.">
  <style>.students-yes { fill: var(--accent); stroke: var(--accent); } .students-no { fill: var(--bg); stroke: var(--fg); } .students-dia { fill: var(--muted); stroke: var(--muted); } .students-leaf { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <line class="fig-line" x1="150" y1="34" x2="56" y2="78"/>
  <line class="fig-line" x1="150" y1="34" x2="150" y2="78"/>
  <line class="fig-line" x1="150" y1="34" x2="244" y2="78"/>
  <rect class="fig-box" x="86" y="10" width="128" height="24" rx="3"/>
  <text class="fig-text" x="150" y="26" text-anchor="middle">Preparation time</text>
  <rect class="students-leaf" x="16" y="78" width="80" height="24" rx="12"/>
  <text class="fig-text" x="56" y="94" text-anchor="middle">Poor</text>
  <g data-count="6">
    <path class="students-yes" d="M42 113 L47 122 L37 122 z" data-item=""/>
    <path class="students-dia" d="M56 112.5 L61.5 118 L56 123.5 L50.5 118 z" data-item=""/>
    <path class="students-dia" d="M70 112.5 L75.5 118 L70 123.5 L64.5 118 z" data-item=""/>
    <path class="students-dia" d="M42 127.5 L47.5 133 L42 138.5 L36.5 133 z" data-item=""/>
    <path class="students-dia" d="M56 127.5 L61.5 133 L56 138.5 L50.5 133 z" data-item=""/>
    <path class="students-dia" d="M70 127.5 L75.5 133 L70 138.5 L64.5 133 z" data-item=""/>
  </g>
  <text class="fig-note" x="56" y="156" text-anchor="middle">H = 0.650</text>
  <rect class="students-leaf" x="110" y="78" width="80" height="24" rx="12"/>
  <text class="fig-text" x="150" y="94" text-anchor="middle">Good</text>
  <g data-count="5">
    <rect class="students-no" x="132" y="114" width="8" height="8" data-item=""/>
    <rect class="students-no" x="146" y="114" width="8" height="8" data-item=""/>
    <rect class="students-no" x="160" y="114" width="8" height="8" data-item=""/>
    <rect class="students-no" x="132" y="129" width="8" height="8" data-item=""/>
    <rect class="students-no" x="146" y="129" width="8" height="8" data-item=""/>
  </g>
  <text class="fig-note" x="150" y="156" text-anchor="middle">H = 0</text>
  <rect class="students-leaf" x="204" y="78" width="80" height="24" rx="12"/>
  <text class="fig-text" x="244" y="94" text-anchor="middle">Excellent</text>
  <g data-count="4">
    <path class="students-yes" d="M230 113 L235 122 L225 122 z" data-item=""/>
    <path class="students-yes" d="M244 113 L249 122 L239 122 z" data-item=""/>
    <path class="students-yes" d="M258 113 L263 122 L253 122 z" data-item=""/>
    <path class="students-yes" d="M230 128 L235 137 L225 137 z" data-item=""/>
  </g>
  <text class="fig-note" x="244" y="156" text-anchor="middle">H = 0</text>
  <text class="fig-note" x="92" y="58" text-anchor="end">Low</text>
  <text class="fig-note" x="154" y="72" text-anchor="start">Medium</text>
  <text class="fig-note" x="210" y="58" text-anchor="start">High</text>
  <path class="students-yes" d="M22 171 L27 180 L17 180 z"/>
  <text class="fig-note" x="32" y="180" text-anchor="start">Excellent</text>
  <rect class="students-no" x="122" y="172" width="8" height="8"/>
  <text class="fig-note" x="136" y="180" text-anchor="start">Good</text>
  <path class="students-dia" d="M206 170.5 L211.5 176 L206 181.5 L200.5 176 z"/>
  <text class="fig-note" x="216" y="180" text-anchor="start">Poor</text>
</svg>
```

```html figure=young
<svg viewBox="0 0 300 182" role="img" aria-label="The four Young rows split two ways. Income: Low is row 1, did not buy; Medium is rows 3 and 8, bought; High is row 5, bought. All pure. Occupation: Student is row 1, did not buy, and row 3, bought, entropy 1; Professional is rows 5 and 8, bought.">
  <style>.young-yes { fill: var(--accent); stroke: var(--accent); } .young-no { fill: var(--bg); stroke: var(--fg); } .young-pure { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <path class="young-yes" d="M96 9 L101 18 L91 18 z"/>
  <text class="fig-note" x="106" y="18" text-anchor="start">bought</text>
  <rect class="young-no" x="166" y="10" width="8" height="8"/>
  <text class="fig-note" x="180" y="18" text-anchor="start">did not</text>
  <line class="fig-line" x1="76" y1="58" x2="28" y2="92"/>
  <line class="fig-line" x1="76" y1="58" x2="76" y2="92"/>
  <line class="fig-line" x1="76" y1="58" x2="124" y2="92"/>
  <rect class="fig-box" x="44.9" y="34" width="62.2" height="24" rx="3"/>
  <text class="fig-text" x="76" y="50" text-anchor="middle">Income?</text>
  <text class="fig-note" x="28" y="106" text-anchor="middle">Low</text>
  <rect class="young-pure" x="8" y="114" width="40" height="40" rx="3"/>
  <g data-count="1">
    <rect class="young-no" x="17" y="130" width="8" height="8" data-item=""/>
  </g>
  <text class="fig-text" x="31" y="138" text-anchor="start">1</text>
  <text class="fig-text" x="28" y="172" text-anchor="middle">H = 0</text>
  <text class="fig-note" x="76" y="106" text-anchor="middle">Medium</text>
  <rect class="young-pure" x="56" y="114" width="40" height="40" rx="3"/>
  <g data-count="2">
    <path class="young-yes" d="M69 121 L74 130 L64 130 z" data-item=""/>
    <path class="young-yes" d="M69 138 L74 147 L64 147 z" data-item=""/>
  </g>
  <text class="fig-text" x="79" y="130" text-anchor="start">3</text>
  <text class="fig-text" x="79" y="147" text-anchor="start">8</text>
  <text class="fig-text" x="76" y="172" text-anchor="middle">H = 0</text>
  <text class="fig-note" x="124" y="106" text-anchor="middle">High</text>
  <rect class="young-pure" x="104" y="114" width="40" height="40" rx="3"/>
  <g data-count="1">
    <path class="young-yes" d="M117 129 L122 138 L112 138 z" data-item=""/>
  </g>
  <text class="fig-text" x="127" y="138" text-anchor="start">5</text>
  <text class="fig-text" x="124" y="172" text-anchor="middle">H = 0</text>
  <line class="fig-line" x1="217" y1="58" x2="180" y2="92"/>
  <line class="fig-line" x1="217" y1="58" x2="253" y2="92"/>
  <rect class="fig-box" x="172.7" y="34" width="88.6" height="24" rx="3"/>
  <text class="fig-text" x="217" y="50" text-anchor="middle">Occupation?</text>
  <text class="fig-note" x="180" y="106" text-anchor="middle">Student</text>
  <rect class="fig-box" x="160" y="114" width="40" height="40" rx="3"/>
  <g data-count="2">
    <rect class="young-no" x="169" y="122" width="8" height="8" data-item=""/>
    <path class="young-yes" d="M173 138 L178 147 L168 147 z" data-item=""/>
  </g>
  <text class="fig-text" x="183" y="130" text-anchor="start">1</text>
  <text class="fig-text" x="183" y="147" text-anchor="start">3</text>
  <text class="fig-text" x="180" y="172" text-anchor="middle">H = 1</text>
  <text class="fig-note" x="253" y="106" text-anchor="middle">Professional</text>
  <rect class="young-pure" x="233" y="114" width="40" height="40" rx="3"/>
  <g data-count="2">
    <path class="young-yes" d="M246 121 L251 130 L241 130 z" data-item=""/>
    <path class="young-yes" d="M246 138 L251 147 L241 147 z" data-item=""/>
  </g>
  <text class="fig-text" x="256" y="130" text-anchor="start">5</text>
  <text class="fig-text" x="256" y="147" text-anchor="start">8</text>
  <text class="fig-text" x="253" y="172" text-anchor="middle">H = 0</text>
</svg>
```
