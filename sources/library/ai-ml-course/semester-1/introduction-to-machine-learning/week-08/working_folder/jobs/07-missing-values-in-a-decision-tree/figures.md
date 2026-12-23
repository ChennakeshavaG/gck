## Figures

```html figure=parts
<svg viewBox="0 0 300 232" role="img" aria-label="D12, a Yes row with no Outlook, goes down all three branches in parts. Sunny gets 5/13 of it, so 2.385 Yes and 3 No, weight 5.385. Overcast gets 3/13, so 3.231 Yes and 0 No, weight 3.231. Rain gets 5/13, so 3.385 Yes and 2 No, weight 5.385. The weights add to 14.">
  <style>.parts-yes { fill: var(--accent); stroke: var(--accent); } .parts-no { fill: var(--bg); stroke: var(--fg); } .parts-frame { fill: none; stroke: var(--muted); } .parts-part { fill: var(--accent); }</style>
  <g transform="translate(0 -20)">
  <line class="fig-line" x1="150" y1="56" x2="52" y2="104"/>
  <line class="fig-line" x1="150" y1="56" x2="150" y2="104"/>
  <line class="fig-line" x1="150" y1="56" x2="248" y2="104"/>
  <rect class="fig-box" x="117.9" y="32" width="64.2" height="24" rx="3"/>
  <text class="fig-text" x="150" y="48" text-anchor="middle">Outlook</text>
  <text class="fig-text" x="294" y="48" text-anchor="end">D12: value ?</text>
  <text class="fig-note" x="86" y="78" text-anchor="end">Sunny</text>
  <text class="fig-note" x="156" y="98" text-anchor="start">Overcast</text>
  <text class="fig-note" x="220" y="78" text-anchor="start">Rain</text>
  <rect class="fig-box" x="8" y="104" width="88" height="84" rx="3"/>
  <path class="parts-yes" d="M22 117 l5 9 h-10 z"/>
  <path class="parts-yes" d="M37 117 l5 9 h-10 z"/>
  <rect class="parts-no" x="48" y="118" width="8" height="8"/>
  <rect class="parts-no" x="63" y="118" width="8" height="8"/>
  <rect class="parts-no" x="78" y="118" width="8" height="8"/>
  <rect class="parts-frame" x="20" y="138" width="64" height="12"/>
  <rect class="parts-part" x="20" y="138" width="24.6" height="12" rx="0" data-value="0.3846" data-dim="w"/>
  <text class="fig-text" x="52" y="170" text-anchor="middle">5/13 of D12</text>
  <text class="fig-note" x="52" y="206" text-anchor="middle">2.385 Yes</text>
  <text class="fig-note" x="52" y="222" text-anchor="middle">3 No</text>
  <text class="fig-note" x="52" y="242" text-anchor="middle">5.385</text>
  <rect class="fig-box" x="106" y="104" width="88" height="84" rx="3"/>
  <path class="parts-yes" d="M135 117 l5 9 h-10 z"/>
  <path class="parts-yes" d="M150 117 l5 9 h-10 z"/>
  <path class="parts-yes" d="M165 117 l5 9 h-10 z"/>
  <rect class="parts-frame" x="118" y="138" width="64" height="12"/>
  <rect class="parts-part" x="118" y="138" width="14.8" height="12" rx="0" data-value="0.2308" data-dim="w"/>
  <text class="fig-text" x="150" y="170" text-anchor="middle">3/13 of D12</text>
  <text class="fig-note" x="150" y="206" text-anchor="middle">3.231 Yes</text>
  <text class="fig-note" x="150" y="222" text-anchor="middle">0 No</text>
  <text class="fig-note" x="150" y="242" text-anchor="middle">3.231</text>
  <rect class="fig-box" x="204" y="104" width="88" height="84" rx="3"/>
  <path class="parts-yes" d="M218 117 l5 9 h-10 z"/>
  <path class="parts-yes" d="M233 117 l5 9 h-10 z"/>
  <path class="parts-yes" d="M248 117 l5 9 h-10 z"/>
  <rect class="parts-no" x="259" y="118" width="8" height="8"/>
  <rect class="parts-no" x="274" y="118" width="8" height="8"/>
  <rect class="parts-frame" x="216" y="138" width="64" height="12"/>
  <rect class="parts-part" x="216" y="138" width="24.6" height="12" rx="0" data-value="0.3846" data-dim="w"/>
  <text class="fig-text" x="248" y="170" text-anchor="middle">5/13 of D12</text>
  <text class="fig-note" x="248" y="206" text-anchor="middle">3.385 Yes</text>
  <text class="fig-note" x="248" y="222" text-anchor="middle">2 No</text>
  <text class="fig-note" x="248" y="242" text-anchor="middle">5.385</text>
  </g>
</svg>
```

```html figure=guesses
<svg viewBox="0 0 300 200" role="img" aria-label="How much of D12 each branch receives, and the gain of Outlook. Filled with Sunny: all in Sunny, gain 0.165. Filled with Overcast: all in Overcast, 0.247. Filled with Rain: all in Rain, 0.200. In parts: 0.385, 0.231 and 0.385, gain 0.199.">
  <style>.guesses-frame { fill: none; stroke: var(--muted); } .guesses-part { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="18" text-anchor="start">D12 filled</text>
  <text class="fig-note" x="104" y="18" text-anchor="middle">Sunny</text>
  <text class="fig-note" x="162" y="18" text-anchor="middle">Overcast</text>
  <text class="fig-note" x="220" y="18" text-anchor="middle">Rain</text>
  <text class="fig-note" x="292" y="18" text-anchor="end">gain</text>
  <text class="fig-note" x="8" y="51" text-anchor="start">Sunny</text>
  <rect class="guesses-frame" x="79" y="50" width="50" height="10"/>
  <text class="fig-note" x="104" y="44" text-anchor="middle">1</text>
  <rect class="guesses-part" x="79" y="50" width="50" height="10" rx="0" data-value="1.0000" data-dim="w"/>
  <rect class="guesses-frame" x="137" y="50" width="50" height="10"/>
  <text class="fig-note" x="162" y="44" text-anchor="middle">0</text>
  <rect class="guesses-frame" x="195" y="50" width="50" height="10"/>
  <text class="fig-note" x="220" y="44" text-anchor="middle">0</text>
  <text class="fig-note" x="292" y="51" text-anchor="end">0.165</text>
  <text class="fig-note" x="8" y="93" text-anchor="start">Overcast</text>
  <rect class="guesses-frame" x="79" y="92" width="50" height="10"/>
  <text class="fig-note" x="104" y="86" text-anchor="middle">0</text>
  <rect class="guesses-frame" x="137" y="92" width="50" height="10"/>
  <text class="fig-note" x="162" y="86" text-anchor="middle">1</text>
  <rect class="guesses-part" x="137" y="92" width="50" height="10" rx="0" data-value="1.0000" data-dim="w"/>
  <rect class="guesses-frame" x="195" y="92" width="50" height="10"/>
  <text class="fig-note" x="220" y="86" text-anchor="middle">0</text>
  <text class="fig-note" x="292" y="93" text-anchor="end">0.247</text>
  <text class="fig-note" x="8" y="135" text-anchor="start">Rain</text>
  <rect class="guesses-frame" x="79" y="134" width="50" height="10"/>
  <text class="fig-note" x="104" y="128" text-anchor="middle">0</text>
  <rect class="guesses-frame" x="137" y="134" width="50" height="10"/>
  <text class="fig-note" x="162" y="128" text-anchor="middle">0</text>
  <rect class="guesses-frame" x="195" y="134" width="50" height="10"/>
  <text class="fig-note" x="220" y="128" text-anchor="middle">1</text>
  <rect class="guesses-part" x="195" y="134" width="50" height="10" rx="0" data-value="1.0000" data-dim="w"/>
  <text class="fig-note" x="292" y="135" text-anchor="end">0.200</text>
  <text class="fig-text" x="8" y="177" text-anchor="start">in parts</text>
  <rect class="guesses-frame" x="79" y="176" width="50" height="10"/>
  <text class="fig-text" x="104" y="170" text-anchor="middle">0.385</text>
  <rect class="guesses-part" x="79" y="176" width="19.2" height="10" rx="0" data-value="0.3846" data-dim="w"/>
  <rect class="guesses-frame" x="137" y="176" width="50" height="10"/>
  <text class="fig-text" x="162" y="170" text-anchor="middle">0.231</text>
  <rect class="guesses-part" x="137" y="176" width="11.5" height="10" rx="0" data-value="0.2308" data-dim="w"/>
  <rect class="guesses-frame" x="195" y="176" width="50" height="10"/>
  <text class="fig-text" x="220" y="170" text-anchor="middle">0.385</text>
  <rect class="guesses-part" x="195" y="176" width="19.2" height="10" rx="0" data-value="0.3846" data-dim="w"/>
  <text class="fig-text" x="292" y="177" text-anchor="end">0.199</text>
</svg>
```

```html figure=vote
<svg viewBox="0 0 300 244" role="img" aria-label="A row with Outlook unknown, Humidity High, Wind Weak goes down all three branches. Sunny, weight 5/14, then High: No. Overcast, weight 4/14: Yes. Rain, weight 5/14, then Weak: Yes. No gets 5/14; Yes gets 9/14, which is 0.643.">
  <style>.vote-leaf { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); } .vote-frame { fill: none; stroke: var(--muted); } .vote-path { stroke: var(--fg); stroke-width: 2; }</style>
  <line class="vote-path" x1="150" y1="36" x2="64" y2="78"/>
  <line class="vote-path" x1="150" y1="36" x2="150" y2="78"/>
  <line class="vote-path" x1="150" y1="36" x2="236" y2="78"/>
  <line class="vote-path" x1="64" y1="102" x2="64" y2="146"/>
  <line class="vote-path" x1="236" y1="102" x2="236" y2="146"/>
  <rect class="fig-box" x="111.3" y="12" width="77.4" height="24" rx="3"/>
  <text class="fig-text" x="150" y="28" text-anchor="middle">Outlook ?</text>
  <rect class="fig-box" x="8.8" y="78" width="110.4" height="24" rx="3"/>
  <text class="fig-text" x="64" y="94" text-anchor="middle">Humidity: High</text>
  <rect class="fig-box" x="194" y="78" width="84" height="24" rx="3"/>
  <text class="fig-text" x="236" y="94" text-anchor="middle">Wind: Weak</text>
  <rect class="vote-leaf" x="130" y="78" width="40" height="24" rx="12"/>
  <text class="fig-text" x="150" y="94" text-anchor="middle">Yes</text>
  <rect class="fig-box" x="44" y="146" width="40" height="24" rx="12"/>
  <text class="fig-text" x="64" y="162" text-anchor="middle">No</text>
  <rect class="vote-leaf" x="216" y="146" width="40" height="24" rx="12"/>
  <text class="fig-text" x="236" y="162" text-anchor="middle">Yes</text>
  <text class="fig-note" x="92" y="50" text-anchor="end">Sunny 5/14</text>
  <text class="fig-note" x="150" y="118" text-anchor="middle">Overcast 4/14</text>
  <text class="fig-note" x="208" y="50" text-anchor="start">Rain 5/14</text>
  <text class="fig-text" x="10" y="200" text-anchor="start">No 5/14</text>
  <text class="fig-text" x="290" y="200" text-anchor="end">Yes 9/14 = 0.643</text>
  <rect class="vote-frame" x="10" y="208" width="100" height="24" rx="0" data-value="5" data-dim="w"/>
  <text class="fig-text" x="60" y="224" text-anchor="middle">Sunny</text>
  <rect class="vote-leaf" x="110" y="208" width="80" height="24" rx="0" data-value="4" data-dim="w"/>
  <text class="fig-text" x="150" y="224" text-anchor="middle">Overcast</text>
  <rect class="vote-leaf" x="190" y="208" width="100" height="24" rx="0" data-value="5" data-dim="w"/>
  <text class="fig-text" x="240" y="224" text-anchor="middle">Rain</text>
</svg>
```
