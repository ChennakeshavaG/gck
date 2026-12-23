## Figures

```html figure=groupings
<svg viewBox="0 0 300 246" role="img" aria-label="Three ways to make two groups from Marital Status, ten loans, counts are default, no default. Married (0, 3) against Single, Divorced (3, 4): weighted entropy 0.690, the lowest. Single (2, 3) against Married, Divorced (1, 4): 0.846. Divorced (1, 1) against Single, Married (2, 6): 0.849.">
  <style>.groupings-yes { fill: var(--accent); stroke: var(--accent); } .groupings-no { fill: var(--bg); stroke: var(--fg); } .groupings-best { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <path class="groupings-yes" d="M20 11 L25 20 L15 20 z"/>
  <text class="fig-note" x="30" y="20" text-anchor="start">default</text>
  <rect class="groupings-no" x="94" y="12" width="8" height="8"/>
  <text class="fig-note" x="108" y="20" text-anchor="start">no default</text>
  <text class="fig-note" x="292" y="20" text-anchor="end">weighted</text>
  <text class="fig-text" x="12" y="48" text-anchor="start">Married</text>
  <rect class="groupings-best" x="12" y="55" width="50" height="24" rx="3"/>
  <rect class="groupings-no" x="19" y="63" width="8" height="8"/>
  <rect class="groupings-no" x="33" y="63" width="8" height="8"/>
  <rect class="groupings-no" x="47" y="63" width="8" height="8"/>
  <text class="fig-note" x="12" y="93" text-anchor="start">(0, 3)</text>
  <text class="fig-text" x="100" y="48" text-anchor="start">Single, Divorced</text>
  <rect class="groupings-best" x="100" y="55" width="106" height="24" rx="3"/>
  <path class="groupings-yes" d="M111 62 L116 71 L106 71 z"/>
  <path class="groupings-yes" d="M125 62 L130 71 L120 71 z"/>
  <path class="groupings-yes" d="M139 62 L144 71 L134 71 z"/>
  <rect class="groupings-no" x="149" y="63" width="8" height="8"/>
  <rect class="groupings-no" x="163" y="63" width="8" height="8"/>
  <rect class="groupings-no" x="177" y="63" width="8" height="8"/>
  <rect class="groupings-no" x="191" y="63" width="8" height="8"/>
  <text class="fig-note" x="100" y="93" text-anchor="start">(3, 4)</text>
  <text class="fig-text" x="292" y="71" text-anchor="end">0.690</text>
  <text class="fig-note" x="12" y="116" text-anchor="start">Single</text>
  <rect class="fig-box" x="12" y="123" width="78" height="24" rx="3"/>
  <path class="groupings-yes" d="M23 130 L28 139 L18 139 z"/>
  <path class="groupings-yes" d="M37 130 L42 139 L32 139 z"/>
  <rect class="groupings-no" x="47" y="131" width="8" height="8"/>
  <rect class="groupings-no" x="61" y="131" width="8" height="8"/>
  <rect class="groupings-no" x="75" y="131" width="8" height="8"/>
  <text class="fig-note" x="12" y="161" text-anchor="start">(2, 3)</text>
  <text class="fig-note" x="100" y="116" text-anchor="start">Married, Divorced</text>
  <rect class="fig-box" x="100" y="123" width="78" height="24" rx="3"/>
  <path class="groupings-yes" d="M111 130 L116 139 L106 139 z"/>
  <rect class="groupings-no" x="121" y="131" width="8" height="8"/>
  <rect class="groupings-no" x="135" y="131" width="8" height="8"/>
  <rect class="groupings-no" x="149" y="131" width="8" height="8"/>
  <rect class="groupings-no" x="163" y="131" width="8" height="8"/>
  <text class="fig-note" x="100" y="161" text-anchor="start">(1, 4)</text>
  <text class="fig-note" x="292" y="139" text-anchor="end">0.846</text>
  <text class="fig-note" x="12" y="184" text-anchor="start">Divorced</text>
  <rect class="fig-box" x="12" y="191" width="36" height="24" rx="3"/>
  <path class="groupings-yes" d="M23 198 L28 207 L18 207 z"/>
  <rect class="groupings-no" x="33" y="199" width="8" height="8"/>
  <text class="fig-note" x="12" y="229" text-anchor="start">(1, 1)</text>
  <text class="fig-note" x="100" y="184" text-anchor="start">Single, Married</text>
  <rect class="fig-box" x="100" y="191" width="120" height="24" rx="3"/>
  <path class="groupings-yes" d="M111 198 L116 207 L106 207 z"/>
  <path class="groupings-yes" d="M125 198 L130 207 L120 207 z"/>
  <rect class="groupings-no" x="135" y="199" width="8" height="8"/>
  <rect class="groupings-no" x="149" y="199" width="8" height="8"/>
  <rect class="groupings-no" x="163" y="199" width="8" height="8"/>
  <rect class="groupings-no" x="177" y="199" width="8" height="8"/>
  <rect class="groupings-no" x="191" y="199" width="8" height="8"/>
  <rect class="groupings-no" x="205" y="199" width="8" height="8"/>
  <text class="fig-note" x="100" y="229" text-anchor="start">(2, 6)</text>
  <text class="fig-note" x="292" y="207" text-anchor="end">0.849</text>
</svg>
```

```html figure=tempcuts
<svg viewBox="0 0 300 262" role="img" aria-label="Six temperatures on a line: 40 No, 48 No, 60 Yes, 72 Yes, 80 Yes, 90 No, shown three times. Cut at 54 and 85, three pure groups, weighted entropy 0. Cut at 54 only, groups (0, 2) and (3, 1), 0.541. Cut at 85 only, groups (3, 2) and (0, 1), 0.809.">
  <style>.tempcuts-yes { fill: var(--accent); stroke: var(--accent); } .tempcuts-no { fill: var(--bg); stroke: var(--fg); } .tempcuts-cut { stroke: var(--accent); stroke-width: 2; stroke-dasharray: 5 3; }</style>
  <path class="tempcuts-yes" d="M20 9 L25 18 L15 18 z"/>
  <text class="fig-note" x="30" y="18" text-anchor="start">played</text>
  <rect class="tempcuts-no" x="88" y="10" width="8" height="8"/>
  <text class="fig-note" x="102" y="18" text-anchor="start">did not</text>
  <text class="fig-note" x="292" y="18" text-anchor="end">weighted</text>
  <text class="fig-text" x="12" y="40" text-anchor="start">cuts at 54 and 85</text>
  <text class="fig-text" x="292" y="40" text-anchor="end">0</text>
  <line class="fig-line" x1="12" y1="66" x2="288" y2="66"/>
  <rect class="tempcuts-no" x="20" y="57" width="8" height="8"/>
  <text class="fig-note" x="24" y="81" text-anchor="middle">40</text>
  <rect class="tempcuts-no" x="60.3" y="57" width="8" height="8"/>
  <text class="fig-note" x="64.3" y="81" text-anchor="middle">48</text>
  <path class="tempcuts-yes" d="M124.8 55.5 L129.8 64.5 L119.8 64.5 z"/>
  <text class="fig-note" x="124.8" y="81" text-anchor="middle">60</text>
  <path class="tempcuts-yes" d="M185.3 55.5 L190.3 64.5 L180.3 64.5 z"/>
  <text class="fig-note" x="185.3" y="81" text-anchor="middle">72</text>
  <path class="tempcuts-yes" d="M225.6 55.5 L230.6 64.5 L220.6 64.5 z"/>
  <text class="fig-note" x="225.6" y="81" text-anchor="middle">80</text>
  <rect class="tempcuts-no" x="272" y="57" width="8" height="8"/>
  <text class="fig-note" x="276" y="81" text-anchor="middle">90</text>
  <line class="tempcuts-cut" x1="94.6" y1="48" x2="94.6" y2="86"/>
  <line class="tempcuts-cut" x1="250.8" y1="48" x2="250.8" y2="86"/>
  <text class="fig-note" x="53.3" y="96" text-anchor="middle">(0, 2)</text>
  <text class="fig-note" x="172.7" y="96" text-anchor="middle">(3, 0)</text>
  <text class="fig-note" x="269.4" y="96" text-anchor="middle">(0, 1)</text>
  <text class="fig-text" x="12" y="116" text-anchor="start">cut at 54 only</text>
  <text class="fig-text" x="292" y="116" text-anchor="end">0.541</text>
  <line class="fig-line" x1="12" y1="142" x2="288" y2="142"/>
  <rect class="tempcuts-no" x="20" y="133" width="8" height="8"/>
  <text class="fig-note" x="24" y="157" text-anchor="middle">40</text>
  <rect class="tempcuts-no" x="60.3" y="133" width="8" height="8"/>
  <text class="fig-note" x="64.3" y="157" text-anchor="middle">48</text>
  <path class="tempcuts-yes" d="M124.8 131.5 L129.8 140.5 L119.8 140.5 z"/>
  <text class="fig-note" x="124.8" y="157" text-anchor="middle">60</text>
  <path class="tempcuts-yes" d="M185.3 131.5 L190.3 140.5 L180.3 140.5 z"/>
  <text class="fig-note" x="185.3" y="157" text-anchor="middle">72</text>
  <path class="tempcuts-yes" d="M225.6 131.5 L230.6 140.5 L220.6 140.5 z"/>
  <text class="fig-note" x="225.6" y="157" text-anchor="middle">80</text>
  <rect class="tempcuts-no" x="272" y="133" width="8" height="8"/>
  <text class="fig-note" x="276" y="157" text-anchor="middle">90</text>
  <line class="tempcuts-cut" x1="94.6" y1="124" x2="94.6" y2="162"/>
  <text class="fig-note" x="53.3" y="172" text-anchor="middle">(0, 2)</text>
  <text class="fig-note" x="191.3" y="172" text-anchor="middle">(3, 1)</text>
  <text class="fig-text" x="12" y="192" text-anchor="start">cut at 85 only</text>
  <text class="fig-text" x="292" y="192" text-anchor="end">0.809</text>
  <line class="fig-line" x1="12" y1="218" x2="288" y2="218"/>
  <rect class="tempcuts-no" x="20" y="209" width="8" height="8"/>
  <text class="fig-note" x="24" y="233" text-anchor="middle">40</text>
  <rect class="tempcuts-no" x="60.3" y="209" width="8" height="8"/>
  <text class="fig-note" x="64.3" y="233" text-anchor="middle">48</text>
  <path class="tempcuts-yes" d="M124.8 207.5 L129.8 216.5 L119.8 216.5 z"/>
  <text class="fig-note" x="124.8" y="233" text-anchor="middle">60</text>
  <path class="tempcuts-yes" d="M185.3 207.5 L190.3 216.5 L180.3 216.5 z"/>
  <text class="fig-note" x="185.3" y="233" text-anchor="middle">72</text>
  <path class="tempcuts-yes" d="M225.6 207.5 L230.6 216.5 L220.6 216.5 z"/>
  <text class="fig-note" x="225.6" y="233" text-anchor="middle">80</text>
  <rect class="tempcuts-no" x="272" y="209" width="8" height="8"/>
  <text class="fig-note" x="276" y="233" text-anchor="middle">90</text>
  <line class="tempcuts-cut" x1="250.8" y1="200" x2="250.8" y2="238"/>
  <text class="fig-note" x="131.4" y="248" text-anchor="middle">(3, 2)</text>
  <text class="fig-note" x="269.4" y="248" text-anchor="middle">(0, 1)</text>
</svg>
```

```html figure=sixtyfive
<svg viewBox="0 0 300 236" role="img" aria-label="Ten loans sorted by income, 3 defaults and 7 not, entropy 0.881. Asked whether income is below 65: yes takes one row, 60, no default, entropy 0. No takes nine rows, 3 defaults and 6 not, entropy 0.918. The weighted entropy is 0.826.">
  <style>.sixtyfive-yes { fill: var(--accent); stroke: var(--accent); } .sixtyfive-no { fill: var(--bg); stroke: var(--fg); } </style>
  <path class="sixtyfive-yes" d="M20 9 L25 18 L15 18 z"/>
  <text class="fig-note" x="30" y="18" text-anchor="start">default</text>
  <rect class="sixtyfive-no" x="94" y="10" width="8" height="8"/>
  <text class="fig-note" x="108" y="18" text-anchor="start">no default</text>
  <text class="fig-text" x="290" y="18" text-anchor="end">H = 0.881</text>
  <rect class="fig-box" x="10" y="28" width="280" height="42" rx="3"/>
  <text class="fig-note" x="26" y="43" text-anchor="middle">60</text>
  <rect class="sixtyfive-no" x="22" y="54" width="8" height="8"/>
  <text class="fig-note" x="53.5" y="43" text-anchor="middle">70</text>
  <rect class="sixtyfive-no" x="49.5" y="54" width="8" height="8"/>
  <text class="fig-note" x="81" y="43" text-anchor="middle">75</text>
  <rect class="sixtyfive-no" x="77" y="54" width="8" height="8"/>
  <text class="fig-note" x="108.5" y="43" text-anchor="middle">85</text>
  <path class="sixtyfive-yes" d="M108.5 53 L113.5 62 L103.5 62 z"/>
  <text class="fig-note" x="136" y="43" text-anchor="middle">90</text>
  <path class="sixtyfive-yes" d="M136 53 L141 62 L131 62 z"/>
  <text class="fig-note" x="163.5" y="43" text-anchor="middle">95</text>
  <path class="sixtyfive-yes" d="M163.5 53 L168.5 62 L158.5 62 z"/>
  <text class="fig-note" x="191" y="43" text-anchor="middle">100</text>
  <rect class="sixtyfive-no" x="187" y="54" width="8" height="8"/>
  <text class="fig-note" x="218.5" y="43" text-anchor="middle">120</text>
  <rect class="sixtyfive-no" x="214.5" y="54" width="8" height="8"/>
  <text class="fig-note" x="246" y="43" text-anchor="middle">125</text>
  <rect class="sixtyfive-no" x="242" y="54" width="8" height="8"/>
  <text class="fig-note" x="273.5" y="43" text-anchor="middle">220</text>
  <rect class="sixtyfive-no" x="269.5" y="54" width="8" height="8"/>
  <line class="fig-line" x1="150" y1="70" x2="150" y2="84"/>
  <line class="fig-line" x1="150" y1="108" x2="22" y2="150"/>
  <line class="fig-line" x1="150" y1="108" x2="168" y2="150"/>
  <rect class="fig-box" x="92" y="84" width="116" height="24" rx="3"/>
  <text class="fig-text" x="150" y="100" text-anchor="middle">Income &lt; 65?</text>
  <text class="fig-note" x="72" y="126" text-anchor="end">yes</text>
  <text class="fig-note" x="174" y="132" text-anchor="start">no</text>
  <rect class="fig-box" x="8" y="150" width="28" height="42" rx="3"/>
  <rect class="fig-box" x="44" y="150" width="248" height="42" rx="3"/>
  <text class="fig-note" x="22" y="165" text-anchor="middle">60</text>
  <rect class="sixtyfive-no" x="18" y="176" width="8" height="8"/>
  <text class="fig-note" x="58" y="165" text-anchor="middle">70</text>
  <rect class="sixtyfive-no" x="54" y="176" width="8" height="8"/>
  <text class="fig-note" x="85.5" y="165" text-anchor="middle">75</text>
  <rect class="sixtyfive-no" x="81.5" y="176" width="8" height="8"/>
  <text class="fig-note" x="113" y="165" text-anchor="middle">85</text>
  <path class="sixtyfive-yes" d="M113 175 L118 184 L108 184 z"/>
  <text class="fig-note" x="140.5" y="165" text-anchor="middle">90</text>
  <path class="sixtyfive-yes" d="M140.5 175 L145.5 184 L135.5 184 z"/>
  <text class="fig-note" x="168" y="165" text-anchor="middle">95</text>
  <path class="sixtyfive-yes" d="M168 175 L173 184 L163 184 z"/>
  <text class="fig-note" x="195.5" y="165" text-anchor="middle">100</text>
  <rect class="sixtyfive-no" x="191.5" y="176" width="8" height="8"/>
  <text class="fig-note" x="223" y="165" text-anchor="middle">120</text>
  <rect class="sixtyfive-no" x="219" y="176" width="8" height="8"/>
  <text class="fig-note" x="250.5" y="165" text-anchor="middle">125</text>
  <rect class="sixtyfive-no" x="246.5" y="176" width="8" height="8"/>
  <text class="fig-note" x="278" y="165" text-anchor="middle">220</text>
  <rect class="sixtyfive-no" x="274" y="176" width="8" height="8"/>
  <text class="fig-text" x="12" y="210" text-anchor="start">H = 0</text>
  <text class="fig-text" x="168" y="210" text-anchor="middle">H = 0.918</text>
  <text class="fig-note" x="12" y="226" text-anchor="start">1 of 10</text>
  <text class="fig-note" x="168" y="226" text-anchor="middle">9 of 10</text>
</svg>
```

```html figure=scan
<svg viewBox="0 0 300 258" role="img" aria-label="Weighted entropy for each of the eleven cuts between the sorted incomes: 55 gives 0.881, 65 gives 0.826, 72.5 gives 0.764, 80 gives 0.690, 87.5 gives 0.875, 92.5 gives 0.846, 97.5 gives 0.600, 110 gives 0.690, 122.5 gives 0.764, 172.5 gives 0.826, 230 gives 0.881. The lowest is at 97.5.">
  <style>.scan-yes { fill: var(--accent); stroke: var(--accent); } .scan-no { fill: var(--bg); stroke: var(--fg); } .scan-dot { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .scan-change { fill: var(--accent); stroke: var(--accent); } .scan-cut { stroke: var(--accent); stroke-width: 2; stroke-dasharray: 5 3; }</style>
  <text class="fig-note" x="12" y="18" text-anchor="start">weighted entropy after the cut</text>
  <text class="fig-note" x="32" y="44" text-anchor="end">0.9</text>
  <text class="fig-note" x="32" y="108" text-anchor="end">0.7</text>
  <text class="fig-note" x="32" y="172" text-anchor="end">0.5</text>
  <line class="fig-line" x1="38" y1="36" x2="38" y2="168"/>
  <line class="fig-line" x1="38" y1="168" x2="290" y2="168"/>
  <polyline class="fig-line" fill="none" points="40,46 64,63.5 88,83.7 112,107.3 136,47.8 160,57.1 184,136 208,107.3 232,83.7 256,63.5 280,46"/>
  <line class="scan-cut" x1="112" y1="114.3" x2="112" y2="191"/>
  <line class="scan-cut" x1="184" y1="143" x2="184" y2="191"/>
  <circle class="scan-dot" cx="40" cy="46" r="4"/>
  <circle class="scan-dot" cx="64" cy="63.5" r="4"/>
  <circle class="scan-dot" cx="88" cy="83.7" r="4"/>
  <circle class="scan-change" cx="112" cy="107.3" r="5"/>
  <circle class="scan-dot" cx="136" cy="47.8" r="4"/>
  <circle class="scan-dot" cx="160" cy="57.1" r="4"/>
  <circle class="scan-change" cx="184" cy="136" r="5"/>
  <circle class="scan-dot" cx="208" cy="107.3" r="4"/>
  <circle class="scan-dot" cx="232" cy="83.7" r="4"/>
  <circle class="scan-dot" cx="256" cy="63.5" r="4"/>
  <circle class="scan-dot" cx="280" cy="46" r="4"/>
  <text class="fig-text" x="104" y="125.3" text-anchor="end">80</text>
  <text class="fig-text" x="194" y="148" text-anchor="start">97.5: 0.600</text>
  <rect class="scan-no" x="48" y="180" width="8" height="8"/>
  <text class="fig-note" x="52" y="204" text-anchor="middle">60</text>
  <rect class="scan-no" x="72" y="180" width="8" height="8"/>
  <text class="fig-note" x="76" y="217" text-anchor="middle">70</text>
  <rect class="scan-no" x="96" y="180" width="8" height="8"/>
  <text class="fig-note" x="100" y="204" text-anchor="middle">75</text>
  <path class="scan-yes" d="M124 179 L129 188 L119 188 z"/>
  <text class="fig-note" x="124" y="217" text-anchor="middle">85</text>
  <path class="scan-yes" d="M148 179 L153 188 L143 188 z"/>
  <text class="fig-note" x="148" y="204" text-anchor="middle">90</text>
  <path class="scan-yes" d="M172 179 L177 188 L167 188 z"/>
  <text class="fig-note" x="172" y="217" text-anchor="middle">95</text>
  <rect class="scan-no" x="192" y="180" width="8" height="8"/>
  <text class="fig-note" x="196" y="204" text-anchor="middle">100</text>
  <rect class="scan-no" x="216" y="180" width="8" height="8"/>
  <text class="fig-note" x="220" y="217" text-anchor="middle">120</text>
  <rect class="scan-no" x="240" y="180" width="8" height="8"/>
  <text class="fig-note" x="244" y="204" text-anchor="middle">125</text>
  <rect class="scan-no" x="264" y="180" width="8" height="8"/>
  <text class="fig-note" x="268" y="217" text-anchor="middle">220</text>
  <path class="scan-yes" d="M60 235 L65 244 L55 244 z"/>
  <text class="fig-note" x="70" y="244" text-anchor="start">default</text>
  <rect class="scan-no" x="134" y="236" width="8" height="8"/>
  <text class="fig-note" x="148" y="244" text-anchor="start">no default</text>
</svg>
```

```html figure=tenniscuts
<svg viewBox="0 0 300 192" role="img" aria-label="The tennis tree with number columns. Outlook Sunny: humidity above 75 percent gives No, 75 or less gives Yes. Overcast gives Yes. Rain: wind above 20 gives No, 20 or less gives Yes.">
  <style>.tenniscuts-yes { fill: var(--accent); stroke: var(--accent); } .tenniscuts-no { fill: var(--bg); stroke: var(--fg); } .tenniscuts-best { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <line class="fig-line" x1="150" y1="34" x2="64" y2="90"/>
  <line class="fig-line" x1="150" y1="34" x2="150" y2="90"/>
  <line class="fig-line" x1="150" y1="34" x2="236" y2="90"/>
  <line class="fig-line" x1="64" y1="114" x2="36" y2="158"/>
  <line class="fig-line" x1="64" y1="114" x2="93" y2="158"/>
  <line class="fig-line" x1="236" y1="114" x2="207" y2="158"/>
  <line class="fig-line" x1="236" y1="114" x2="264" y2="158"/>
  <rect class="fig-box" x="114" y="10" width="72" height="24" rx="3"/>
  <text class="fig-text" x="150" y="26" text-anchor="middle">Outlook</text>
  <rect class="fig-box" x="12" y="90" width="104" height="24" rx="3"/>
  <text class="fig-text" x="64" y="106" text-anchor="middle">Humidity &gt; 75%</text>
  <rect class="fig-box" x="195" y="90" width="82" height="24" rx="3"/>
  <text class="fig-text" x="236" y="106" text-anchor="middle">Wind &gt; 20</text>
  <rect class="tenniscuts-best" x="130" y="90" width="40" height="24" rx="12"/>
  <text class="fig-text" x="150" y="106" text-anchor="middle">Yes</text>
  <rect class="fig-box" x="16" y="158" width="40" height="24" rx="12"/>
  <text class="fig-text" x="36" y="174" text-anchor="middle">No</text>
  <rect class="tenniscuts-best" x="73" y="158" width="40" height="24" rx="12"/>
  <text class="fig-text" x="93" y="174" text-anchor="middle">Yes</text>
  <rect class="fig-box" x="187" y="158" width="40" height="24" rx="12"/>
  <text class="fig-text" x="207" y="174" text-anchor="middle">No</text>
  <rect class="tenniscuts-best" x="244" y="158" width="40" height="24" rx="12"/>
  <text class="fig-text" x="264" y="174" text-anchor="middle">Yes</text>
  <text class="fig-note" x="92" y="60" text-anchor="end">Sunny</text>
  <text class="fig-note" x="154" y="84" text-anchor="start">Overcast</text>
  <text class="fig-note" x="208" y="60" text-anchor="start">Rain</text>
  <text class="fig-note" x="44" y="134" text-anchor="end">yes</text>
  <text class="fig-note" x="86" y="134" text-anchor="start">no</text>
  <text class="fig-note" x="215" y="134" text-anchor="end">yes</text>
  <text class="fig-note" x="257" y="134" text-anchor="start">no</text>
</svg>
```
