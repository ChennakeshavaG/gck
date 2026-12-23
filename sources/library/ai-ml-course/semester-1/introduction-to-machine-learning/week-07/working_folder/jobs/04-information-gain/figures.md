## Figures

```html figure=drop
<svg viewBox="0 0 300 156" role="img" aria-label="Two bars on one scale. Entropy before the question is 0.811. Weighted entropy after asking Forecast is 0.5. The missing piece, 0.311, is the information gain.">
  <style>.drop-bar { fill: var(--surface); stroke: var(--muted); } .drop-gap { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); stroke-dasharray: 4 3; } .drop-tick { stroke: var(--accent); stroke-width: 2; }</style>
  <text class="fig-note" x="24" y="20" text-anchor="start">before the question</text>
  <rect class="drop-bar" x="24" y="28" width="202.8" height="26" data-value="0.8113" data-dim="w"/>
  <text class="fig-text" x="32" y="45" text-anchor="start">0.811</text>
  <text class="fig-note" x="24" y="80" text-anchor="start">after asking Forecast</text>
  <rect class="drop-bar" x="24" y="88" width="125" height="26" data-value="0.5000" data-dim="w"/>
  <text class="fig-text" x="32" y="105" text-anchor="start">0.5</text>
  <rect class="drop-gap" x="149" y="88" width="77.8" height="26" data-value="0.3113" data-dim="w"/>
  <line class="drop-tick" x1="149" y1="124" x2="226.8" y2="124"/>
  <line class="drop-tick" x1="149" y1="119" x2="149" y2="129"/>
  <line class="drop-tick" x1="226.8" y1="119" x2="226.8" y2="129"/>
  <text class="fig-text" x="187.9" y="146" text-anchor="middle">gain 0.311</text>
</svg>
```

```html figure=splits
<svg viewBox="0 0 300 270" role="img" aria-label="The same 14 days, 9 Yes and 5 No, entropy 0.940, split two ways. Humidity: High 3 Yes 4 No, entropy 0.985, Normal 6 Yes 1 No, entropy 0.592, gain 0.152. Wind: Weak 6 Yes 2 No, entropy 0.811, Strong 3 Yes 3 No, entropy 1, gain 0.048.">
  <style>.splits-yes { fill: var(--accent); stroke: var(--accent); } .splits-no { fill: var(--bg); stroke: var(--fg); } .splits-hot { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <path class="splits-yes" d="M100 9 L105 18 L95 18 z"/>
  <text class="fig-note" x="110" y="18" text-anchor="start">Yes</text>
  <rect class="splits-no" x="162" y="10" width="8" height="8"/>
  <text class="fig-note" x="176" y="18" text-anchor="start">No</text>
  <rect class="fig-box" x="97" y="30" width="106" height="38" rx="3"/>
  <g data-count="14">
    <path class="splits-yes" d="M108 37 L113 46 L103 46 z" data-item=""/>
    <path class="splits-yes" d="M122 37 L127 46 L117 46 z" data-item=""/>
    <path class="splits-yes" d="M136 37 L141 46 L131 46 z" data-item=""/>
    <path class="splits-yes" d="M150 37 L155 46 L145 46 z" data-item=""/>
    <path class="splits-yes" d="M164 37 L169 46 L159 46 z" data-item=""/>
    <path class="splits-yes" d="M178 37 L183 46 L173 46 z" data-item=""/>
    <path class="splits-yes" d="M192 37 L197 46 L187 46 z" data-item=""/>
    <path class="splits-yes" d="M108 51 L113 60 L103 60 z" data-item=""/>
    <path class="splits-yes" d="M122 51 L127 60 L117 60 z" data-item=""/>
    <rect class="splits-no" x="132" y="52" width="8" height="8" data-item=""/>
    <rect class="splits-no" x="146" y="52" width="8" height="8" data-item=""/>
    <rect class="splits-no" x="160" y="52" width="8" height="8" data-item=""/>
    <rect class="splits-no" x="174" y="52" width="8" height="8" data-item=""/>
    <rect class="splits-no" x="188" y="52" width="8" height="8" data-item=""/>
  </g>
  <text class="fig-text" x="211" y="53" text-anchor="start">H = 0.940</text>
  <line class="fig-line" x1="150" y1="68" x2="76" y2="92"/>
  <rect class="fig-box" x="38.3" y="92" width="75.4" height="24" rx="3"/>
  <text class="fig-text" x="76" y="108" text-anchor="middle">Humidity?</text>
  <line class="fig-line" x1="76" y1="116" x2="40" y2="152"/>
  <rect class="fig-box" x="8" y="152" width="64" height="38" rx="3"/>
  <g data-count="7">
    <path class="splits-yes" d="M19 159 L24 168 L14 168 z" data-item=""/>
    <path class="splits-yes" d="M33 159 L38 168 L28 168 z" data-item=""/>
    <path class="splits-yes" d="M47 159 L52 168 L42 168 z" data-item=""/>
    <rect class="splits-no" x="57" y="160" width="8" height="8" data-item=""/>
    <rect class="splits-no" x="15" y="174" width="8" height="8" data-item=""/>
    <rect class="splits-no" x="29" y="174" width="8" height="8" data-item=""/>
    <rect class="splits-no" x="43" y="174" width="8" height="8" data-item=""/>
  </g>
  <text class="fig-note" x="40" y="206" text-anchor="middle">High</text>
  <text class="fig-text" x="40" y="222" text-anchor="middle">0.985</text>
  <line class="fig-line" x1="76" y1="116" x2="112" y2="152"/>
  <rect class="fig-box" x="80" y="152" width="64" height="38" rx="3"/>
  <g data-count="7">
    <path class="splits-yes" d="M91 159 L96 168 L86 168 z" data-item=""/>
    <path class="splits-yes" d="M105 159 L110 168 L100 168 z" data-item=""/>
    <path class="splits-yes" d="M119 159 L124 168 L114 168 z" data-item=""/>
    <path class="splits-yes" d="M133 159 L138 168 L128 168 z" data-item=""/>
    <path class="splits-yes" d="M91 173 L96 182 L86 182 z" data-item=""/>
    <path class="splits-yes" d="M105 173 L110 182 L100 182 z" data-item=""/>
    <rect class="splits-no" x="115" y="174" width="8" height="8" data-item=""/>
  </g>
  <text class="fig-note" x="112" y="206" text-anchor="middle">Normal</text>
  <text class="fig-text" x="112" y="222" text-anchor="middle">0.592</text>
  <rect class="splits-hot" x="34" y="236" width="84" height="24" rx="3"/>
  <text class="fig-text" x="76" y="252" text-anchor="middle">gain 0.152</text>
  <line class="fig-line" x1="150" y1="68" x2="224" y2="92"/>
  <rect class="fig-box" x="199.5" y="92" width="49" height="24" rx="3"/>
  <text class="fig-text" x="224" y="108" text-anchor="middle">Wind?</text>
  <line class="fig-line" x1="224" y1="116" x2="188" y2="152"/>
  <rect class="fig-box" x="156" y="152" width="64" height="38" rx="3"/>
  <g data-count="8">
    <path class="splits-yes" d="M167 159 L172 168 L162 168 z" data-item=""/>
    <path class="splits-yes" d="M181 159 L186 168 L176 168 z" data-item=""/>
    <path class="splits-yes" d="M195 159 L200 168 L190 168 z" data-item=""/>
    <path class="splits-yes" d="M209 159 L214 168 L204 168 z" data-item=""/>
    <path class="splits-yes" d="M167 173 L172 182 L162 182 z" data-item=""/>
    <path class="splits-yes" d="M181 173 L186 182 L176 182 z" data-item=""/>
    <rect class="splits-no" x="191" y="174" width="8" height="8" data-item=""/>
    <rect class="splits-no" x="205" y="174" width="8" height="8" data-item=""/>
  </g>
  <text class="fig-note" x="188" y="206" text-anchor="middle">Weak</text>
  <text class="fig-text" x="188" y="222" text-anchor="middle">0.811</text>
  <line class="fig-line" x1="224" y1="116" x2="260" y2="152"/>
  <rect class="fig-box" x="228" y="152" width="64" height="38" rx="3"/>
  <g data-count="6">
    <path class="splits-yes" d="M239 159 L244 168 L234 168 z" data-item=""/>
    <path class="splits-yes" d="M253 159 L258 168 L248 168 z" data-item=""/>
    <path class="splits-yes" d="M267 159 L272 168 L262 168 z" data-item=""/>
    <rect class="splits-no" x="277" y="160" width="8" height="8" data-item=""/>
    <rect class="splits-no" x="235" y="174" width="8" height="8" data-item=""/>
    <rect class="splits-no" x="249" y="174" width="8" height="8" data-item=""/>
  </g>
  <text class="fig-note" x="260" y="206" text-anchor="middle">Strong</text>
  <text class="fig-text" x="260" y="222" text-anchor="middle">1</text>
  <rect class="fig-box" x="182" y="236" width="84" height="24" rx="3"/>
  <text class="fig-text" x="224" y="252" text-anchor="middle">gain 0.048</text>
</svg>
```

```html figure=gains
<svg viewBox="0 0 300 188" role="img" aria-label="Four bars of the same length, 0.940. Each is cut into weighted entropy and gain. Outlook 0.694 and 0.247, Humidity 0.788 and 0.152, Wind 0.892 and 0.048, Temperature 0.911 and 0.029.">
  <style>.gains-rest { fill: var(--surface); } .gains-edge { fill: none; stroke: var(--muted); } .gains-part { fill: var(--muted); } .gains-top { fill: var(--accent); }</style>
  <text class="fig-note" x="86" y="18" text-anchor="start">still mixed</text>
  <text class="fig-text" x="254" y="18" text-anchor="end">gain</text>
  <text class="fig-text" x="78" y="45" text-anchor="end">Outlook</text>
  <rect class="gains-rest" x="86" y="30" width="123.9" height="22" data-value="0.6935" data-dim="w"/>
  <rect class="gains-top" x="209.9" y="30" width="44.1" height="22" data-value="0.2467" data-dim="w"/>
  <rect class="gains-edge" x="86" y="30" width="168" height="22"/>
  <text class="fig-note" x="94" y="45" text-anchor="start">0.694</text>
  <text class="fig-text" x="260" y="45" text-anchor="start">0.247</text>
  <text class="fig-text" x="78" y="77" text-anchor="end">Humidity</text>
  <rect class="gains-rest" x="86" y="62" width="140.9" height="22" data-value="0.7885" data-dim="w"/>
  <rect class="gains-part" x="226.9" y="62" width="27.1" height="22" data-value="0.1518" data-dim="w"/>
  <rect class="gains-edge" x="86" y="62" width="168" height="22"/>
  <text class="fig-note" x="94" y="77" text-anchor="start">0.788</text>
  <text class="fig-text" x="260" y="77" text-anchor="start">0.152</text>
  <text class="fig-text" x="78" y="109" text-anchor="end">Wind</text>
  <rect class="gains-rest" x="86" y="94" width="159.4" height="22" data-value="0.8922" data-dim="w"/>
  <rect class="gains-part" x="245.4" y="94" width="8.6" height="22" data-value="0.0481" data-dim="w"/>
  <rect class="gains-edge" x="86" y="94" width="168" height="22"/>
  <text class="fig-note" x="94" y="109" text-anchor="start">0.892</text>
  <text class="fig-text" x="260" y="109" text-anchor="start">0.048</text>
  <text class="fig-text" x="78" y="141" text-anchor="end">Temperature</text>
  <rect class="gains-rest" x="86" y="126" width="162.8" height="22" data-value="0.9111" data-dim="w"/>
  <rect class="gains-part" x="248.8" y="126" width="5.2" height="22" data-value="0.0292" data-dim="w"/>
  <rect class="gains-edge" x="86" y="126" width="168" height="22"/>
  <text class="fig-note" x="94" y="141" text-anchor="start">0.911</text>
  <text class="fig-text" x="260" y="141" text-anchor="start">0.029</text>
  <line class="fig-line" x1="86" y1="160" x2="254" y2="160"/>
  <line class="fig-line" x1="86" y1="155" x2="86" y2="165"/>
  <line class="fig-line" x1="254" y1="155" x2="254" y2="165"/>
  <text class="fig-note" x="170" y="178" text-anchor="middle">0.940 for every column</text>
</svg>
```

```html figure=twenty
<svg viewBox="0 0 300 212" role="img" aria-label="Twenty rows, 12 of class A and 8 of class B, entropy 0.971, split into two groups of ten: 9 and 1, entropy 0.469, and 3 and 7, entropy 0.881. Weighted entropy 0.675, gain 0.296.">
  <style>.twenty-yes { fill: var(--accent); stroke: var(--accent); } .twenty-no { fill: var(--bg); stroke: var(--fg); }</style>
  <path class="twenty-yes" d="M86 9 L91 18 L81 18 z"/>
  <text class="fig-note" x="96" y="18" text-anchor="start">class A</text>
  <rect class="twenty-no" x="162" y="10" width="8" height="8"/>
  <text class="fig-note" x="176" y="18" text-anchor="start">class B</text>
  <line class="fig-line" x1="130" y1="68" x2="76" y2="104"/>
  <line class="fig-line" x1="130" y1="68" x2="204" y2="104"/>
  <rect class="fig-box" x="56" y="30" width="148" height="38" rx="3"/>
  <g data-count="20">
    <path class="twenty-yes" d="M67 37 L72 46 L62 46 z" data-item=""/>
    <path class="twenty-yes" d="M81 37 L86 46 L76 46 z" data-item=""/>
    <path class="twenty-yes" d="M95 37 L100 46 L90 46 z" data-item=""/>
    <path class="twenty-yes" d="M109 37 L114 46 L104 46 z" data-item=""/>
    <path class="twenty-yes" d="M123 37 L128 46 L118 46 z" data-item=""/>
    <path class="twenty-yes" d="M137 37 L142 46 L132 46 z" data-item=""/>
    <path class="twenty-yes" d="M151 37 L156 46 L146 46 z" data-item=""/>
    <path class="twenty-yes" d="M165 37 L170 46 L160 46 z" data-item=""/>
    <path class="twenty-yes" d="M179 37 L184 46 L174 46 z" data-item=""/>
    <path class="twenty-yes" d="M193 37 L198 46 L188 46 z" data-item=""/>
    <path class="twenty-yes" d="M67 51 L72 60 L62 60 z" data-item=""/>
    <path class="twenty-yes" d="M81 51 L86 60 L76 60 z" data-item=""/>
    <rect class="twenty-no" x="91" y="52" width="8" height="8" data-item=""/>
    <rect class="twenty-no" x="105" y="52" width="8" height="8" data-item=""/>
    <rect class="twenty-no" x="119" y="52" width="8" height="8" data-item=""/>
    <rect class="twenty-no" x="133" y="52" width="8" height="8" data-item=""/>
    <rect class="twenty-no" x="147" y="52" width="8" height="8" data-item=""/>
    <rect class="twenty-no" x="161" y="52" width="8" height="8" data-item=""/>
    <rect class="twenty-no" x="175" y="52" width="8" height="8" data-item=""/>
    <rect class="twenty-no" x="189" y="52" width="8" height="8" data-item=""/>
  </g>
  <text class="fig-text" x="212" y="53" text-anchor="start">H = 0.971</text>
  <rect class="fig-box" x="37" y="104" width="78" height="38" rx="3"/>
  <g data-count="10">
    <path class="twenty-yes" d="M48 111 L53 120 L43 120 z" data-item=""/>
    <path class="twenty-yes" d="M62 111 L67 120 L57 120 z" data-item=""/>
    <path class="twenty-yes" d="M76 111 L81 120 L71 120 z" data-item=""/>
    <path class="twenty-yes" d="M90 111 L95 120 L85 120 z" data-item=""/>
    <path class="twenty-yes" d="M104 111 L109 120 L99 120 z" data-item=""/>
    <path class="twenty-yes" d="M48 125 L53 134 L43 134 z" data-item=""/>
    <path class="twenty-yes" d="M62 125 L67 134 L57 134 z" data-item=""/>
    <path class="twenty-yes" d="M76 125 L81 134 L71 134 z" data-item=""/>
    <path class="twenty-yes" d="M90 125 L95 134 L85 134 z" data-item=""/>
    <rect class="twenty-no" x="100" y="126" width="8" height="8" data-item=""/>
  </g>
  <text class="fig-text" x="76" y="160" text-anchor="middle">H = 0.469</text>
  <text class="fig-note" x="76" y="176" text-anchor="middle">10 of 20 rows</text>
  <rect class="fig-box" x="165" y="104" width="78" height="38" rx="3"/>
  <g data-count="10">
    <path class="twenty-yes" d="M176 111 L181 120 L171 120 z" data-item=""/>
    <path class="twenty-yes" d="M190 111 L195 120 L185 120 z" data-item=""/>
    <path class="twenty-yes" d="M204 111 L209 120 L199 120 z" data-item=""/>
    <rect class="twenty-no" x="214" y="112" width="8" height="8" data-item=""/>
    <rect class="twenty-no" x="228" y="112" width="8" height="8" data-item=""/>
    <rect class="twenty-no" x="172" y="126" width="8" height="8" data-item=""/>
    <rect class="twenty-no" x="186" y="126" width="8" height="8" data-item=""/>
    <rect class="twenty-no" x="200" y="126" width="8" height="8" data-item=""/>
    <rect class="twenty-no" x="214" y="126" width="8" height="8" data-item=""/>
    <rect class="twenty-no" x="228" y="126" width="8" height="8" data-item=""/>
  </g>
  <text class="fig-text" x="204" y="160" text-anchor="middle">H = 0.881</text>
  <text class="fig-note" x="204" y="176" text-anchor="middle">10 of 20 rows</text>
  <text class="fig-text" x="140" y="202" text-anchor="middle">weighted 0.675, gain 0.296</text>
</svg>
```
