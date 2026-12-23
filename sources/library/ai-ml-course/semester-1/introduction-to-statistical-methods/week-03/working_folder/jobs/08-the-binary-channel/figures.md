## Figures

```html figure=channel
<svg viewBox="0 0 300 180" role="img" aria-label="The channel. On the left the signal sent: 1, the event A, 0.4 of all signals, and 0, not A, 0.6. On the right the signal received: 1, the event B, and 0, not B. Four arrows: a sent 1 arrives as 1 with probability 0.95 and as 0 with 0.05; a sent 0 arrives as 1 with 0.1 and as 0 with 0.9. The two crossing arrows, 0.05 and 0.1, are the flips.">
  <defs><marker id="channel-ar" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="channel-af" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="channel-afp" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <style>.channel-flip { fill: none; stroke: var(--accent); stroke-dasharray: 5 3; } .channel-afp { fill: var(--accent); } .channel-acc { fill: var(--accent); }</style>
  <text class="fig-note" x="88" y="14" text-anchor="middle">sent</text>
  <text class="fig-note" x="252" y="14" text-anchor="middle">received</text>
  <rect id="channel-a" class="fig-box" x="48" y="26" width="80" height="36" rx="3"/>
  <text class="fig-text" x="88" y="41" text-anchor="middle">1 sent</text>
  <text class="fig-note" x="88" y="55" text-anchor="middle">A</text>
  <rect id="channel-na" class="fig-box" x="48" y="136" width="80" height="36" rx="3"/>
  <text class="fig-text" x="88" y="151" text-anchor="middle">0 sent</text>
  <text class="fig-note" x="88" y="165" text-anchor="middle">not A</text>
  <rect id="channel-b" class="fig-box" x="212" y="26" width="80" height="36" rx="3"/>
  <text class="fig-text" x="252" y="41" text-anchor="middle">1 received</text>
  <text class="fig-note" x="252" y="55" text-anchor="middle">B</text>
  <rect id="channel-nb" class="fig-box" x="212" y="136" width="80" height="36" rx="3"/>
  <text class="fig-text" x="252" y="151" text-anchor="middle">0 received</text>
  <text class="fig-note" x="252" y="165" text-anchor="middle">not B</text>
  <text class="fig-text" x="8" y="48">0.4</text>
  <path class="fig-line" d="M30 44 H48" marker-end="url(#channel-ar)" data-to="channel-a"/>
  <text class="fig-text" x="8" y="158">0.6</text>
  <path class="fig-line" d="M30 154 H48" marker-end="url(#channel-ar)" data-to="channel-na"/>
  <path class="fig-line" d="M128 44 H212" marker-end="url(#channel-ar)" data-to="channel-b"/>
  <text class="fig-text" x="170" y="38" text-anchor="middle">0.95</text>
  <path class="fig-line" d="M128 154 H212" marker-end="url(#channel-ar)" data-to="channel-nb"/>
  <text class="fig-text" x="170" y="170" text-anchor="middle">0.9</text>
  <path class="channel-flip" d="M128 62 L212 136" marker-end="url(#channel-af)" data-to="channel-nb"/>
  <path class="channel-flip" d="M128 136 L212 62" marker-end="url(#channel-af)" data-to="channel-b"/>
  <text class="fig-text channel-acc" x="150" y="66">0.05</text>
  <text class="fig-text channel-acc" x="150" y="142">0.1</text>
  <text class="fig-note channel-acc" x="184" y="103">flips</text>
</svg>
```

```html figure=outcomes
<svg viewBox="0 0 300 172" role="img" aria-label="The sample space S of the channel as four cells, the signal sent down the side and the signal received across the top. The top row is A, 1 sent, outlined. The left column is B, 1 received, filled. Its top cell, 1 sent and kept, is A and B together. The other two cells off the diagonal are the flips.">
  <style>.outcomes-cell { fill: var(--surface); stroke: var(--line); } .outcomes-b { fill: var(--muted); } .outcomes-both { fill: var(--accent); } .outcomes-on { fill: var(--bg); } .outcomes-a { fill: none; stroke: var(--fg); stroke-width: 2; } .outcomes-frame { fill: none; stroke: var(--muted); }</style>
  <rect class="outcomes-frame" x="4" y="4" width="288" height="164" rx="4"/>
  <text class="fig-note" x="12" y="158">S</text>
  <text class="fig-text" x="140" y="26" text-anchor="middle">1 received</text>
  <text class="fig-note" x="140" y="42" text-anchor="middle">B</text>
  <text class="fig-note" x="224" y="26" text-anchor="middle">0 received</text>
  <text class="fig-note" x="224" y="42" text-anchor="middle">not B</text>
  <text class="fig-text" x="92" y="69" text-anchor="end">1 sent</text>
  <text class="fig-note" x="92" y="84" text-anchor="end">A</text>
  <text class="fig-note" x="92" y="113" text-anchor="end">0 sent</text>
  <text class="fig-note" x="92" y="128" text-anchor="end">not A</text>
  <g data-count="4">
  <rect class="outcomes-both" x="100" y="52" width="80" height="40" data-item/>
  <rect class="outcomes-cell" x="184" y="52" width="80" height="40" data-item/>
  <rect class="outcomes-b" x="100" y="96" width="80" height="40" data-item/>
  <rect class="outcomes-cell" x="184" y="96" width="80" height="40" data-item/>
  </g>
  <text class="fig-text outcomes-on" x="140" y="76" text-anchor="middle">kept</text>
  <text class="fig-note" x="224" y="76" text-anchor="middle">flipped</text>
  <text class="fig-text outcomes-on" x="140" y="120" text-anchor="middle">flipped</text>
  <text class="fig-note" x="224" y="120" text-anchor="middle">kept</text>
  <rect class="outcomes-a" x="100" y="52" width="164" height="40"/>
</svg>
```

```html figure=tree
<svg viewBox="0 0 300 226" role="img" aria-label="The channel as a tree. From the start, A, 1 sent, with 0.4, and not A, 0 sent, with 0.6. From A, B, 1 received, 0.95, and not B 0.05; from not A, B 0.1 and not B 0.9. The leaves, each the product along its path, are 0.38, 0.02, 0.06 and 0.54, adding to 1. The two B leaves, 0.38 and 0.06, add to 0.44.">
  <style>.tree-dot { fill: var(--fg); } .tree-hit { fill: none; stroke: var(--accent); stroke-width: 1.5; } .tree-acc { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">multiply along a path</text>
  <text class="fig-note" x="292" y="14" text-anchor="end">leaf</text>
  <circle class="tree-dot" cx="12" cy="104" r="3"/>
  <path class="fig-line" d="M12 104 L48 52 H88"/>
  <text class="fig-note" x="68" y="47" text-anchor="middle">0.4</text>
  <text class="fig-text" x="92" y="56">1 sent</text>
  <text class="fig-note" x="92" y="70">A</text>
  <path class="fig-line" d="M140 52 L180 30 H204"/>
  <text class="fig-note" x="192" y="25" text-anchor="middle">0.95</text>
  <text class="fig-text tree-acc" x="210" y="34">B</text>
  <text class="fig-text tree-acc" x="288" y="34" text-anchor="end">0.38</text>
  <rect class="tree-hit" x="252" y="21" width="40" height="18" rx="3"/>
  <path class="fig-line" d="M140 52 L180 74 H204"/>
  <text class="fig-note" x="192" y="69" text-anchor="middle">0.05</text>
  <text class="fig-note" x="210" y="78">not B</text>
  <text class="fig-note" x="288" y="78" text-anchor="end">0.02</text>
  <path class="fig-line" d="M12 104 L48 156 H88"/>
  <text class="fig-note" x="68" y="151" text-anchor="middle">0.6</text>
  <text class="fig-text" x="92" y="160">0 sent</text>
  <text class="fig-note" x="92" y="174">not A</text>
  <path class="fig-line" d="M140 156 L180 134 H204"/>
  <text class="fig-note" x="192" y="129" text-anchor="middle">0.1</text>
  <text class="fig-text tree-acc" x="210" y="138">B</text>
  <text class="fig-text tree-acc" x="288" y="138" text-anchor="end">0.06</text>
  <rect class="tree-hit" x="252" y="125" width="40" height="18" rx="3"/>
  <path class="fig-line" d="M140 156 L180 178 H204"/>
  <text class="fig-note" x="192" y="173" text-anchor="middle">0.9</text>
  <text class="fig-note" x="210" y="182">not B</text>
  <text class="fig-note" x="288" y="182" text-anchor="end">0.54</text>
  <text class="fig-text tree-acc" x="292" y="206" text-anchor="end">B leaves: 0.38 + 0.06 = 0.44</text>
  <text class="fig-note" x="292" y="220" text-anchor="end">all four leaves: 1</text>
</svg>
```

```html figure=area
<svg viewBox="0 0 300 276" role="img" aria-label="The sample space drawn twice as a rectangle of area 1. Two columns: 1 sent, 0.4 wide, and 0 sent, 0.6 wide. Each column is cut by the signal received, a received 1 at the bottom, so each piece's area is a chance of both: 1 sent and received 0.38, 1 sent but received as 0 0.02, 0 sent and received 0.54, 0 sent but received as 1 0.06. Left, given A: the whole is the 1-sent column, outlined, area 0.4, and the 0.38 piece in the accent colour is 0.95 of it. Right, given B: the whole is the two received-1 pieces inside a dashed frame, 0.38 in the accent colour and 0.06 grey, area 0.44, so the share is 0.38 over 0.44, about 0.864.">
  <style>.area-cell { fill: var(--surface); stroke: var(--line); } .area-hi { fill: var(--accent); } .area-mid { fill: var(--muted); } .area-on { fill: var(--bg); } .area-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .area-b { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 4 2; } .area-tick { fill: none; stroke: var(--muted); }</style>
  <text class="fig-text" x="14" y="14">given A: 1 sent</text>
  <text class="fig-note" x="38.8" y="33" text-anchor="middle">0.02</text>
  <rect class="area-cell" x="14" y="40" width="49.6" height="7.5"/>
  <rect class="area-hi" x="14" y="47.5" width="49.6" height="142.5"/>
  <rect class="area-cell" x="63.6" y="40" width="74.4" height="135"/>
  <rect class="area-cell" x="63.6" y="175" width="74.4" height="15"/>
  <text class="fig-text area-on" x="38.8" y="122.5" text-anchor="middle">0.38</text>
  <text class="fig-note" x="100.8" y="111.5" text-anchor="middle">0.54</text>
  <text class="fig-note" x="100.8" y="186.3" text-anchor="middle">0.06</text>
  <rect class="area-a" x="14" y="40" width="49.6" height="150"/>
  <path class="area-tick" d="M14 196 V204 M14 200 H63.6 M63.6 196 V204 M63.6 200 H138 M138 196 V204"/>
  <text class="fig-note" x="38.8" y="216" text-anchor="middle">0.4</text>
  <text class="fig-note" x="100.8" y="216" text-anchor="middle">0.6</text>
  <text class="fig-note" x="38.8" y="230" text-anchor="middle">1 sent</text>
  <text class="fig-note" x="100.8" y="230" text-anchor="middle">0 sent</text>
  <text class="fig-text" x="14" y="252">0.38 / 0.4 = 0.95</text>
  <text class="fig-note" x="14" y="268">P(B | A)</text>
  <text class="fig-text" x="162" y="14">given B: 1 received</text>
  <text class="fig-note" x="186.8" y="33" text-anchor="middle">0.02</text>
  <rect class="area-cell" x="162" y="40" width="49.6" height="7.5"/>
  <rect class="area-hi" x="162" y="47.5" width="49.6" height="142.5"/>
  <rect class="area-cell" x="211.6" y="40" width="74.4" height="135"/>
  <rect class="area-mid" x="211.6" y="175" width="74.4" height="15"/>
  <text class="fig-text area-on" x="186.8" y="122.5" text-anchor="middle">0.38</text>
  <text class="fig-note" x="248.8" y="111.5" text-anchor="middle">0.54</text>
  <text class="fig-text area-on" x="248.8" y="186.3" text-anchor="middle">0.06</text>
  <path class="area-b" d="M162 47.5 H211.6 V175 H286 V190 H162 Z"/>
  <path class="area-tick" d="M162 196 V204 M162 200 H211.6 M211.6 196 V204 M211.6 200 H286 M286 196 V204"/>
  <text class="fig-note" x="186.8" y="216" text-anchor="middle">0.4</text>
  <text class="fig-note" x="248.8" y="216" text-anchor="middle">0.6</text>
  <text class="fig-note" x="186.8" y="230" text-anchor="middle">1 sent</text>
  <text class="fig-note" x="248.8" y="230" text-anchor="middle">0 sent</text>
  <text class="fig-text" x="162" y="252">0.38 / 0.44 = 0.864</text>
  <text class="fig-note" x="162" y="268">P(A | B)</text>
</svg>
```

```html figure=steps
<svg viewBox="0 0 300 310" role="img" aria-label="Part b in three steps on the table of the four joint probabilities, sent down the side and received across the top: 1 sent, 0.38 and 0.02, total 0.4; 0 sent, 0.06 and 0.54, total 0.6; column totals 0.44 and 0.56, and 1 in all. Step 1: the top of the fraction is the 1 sent and 1 received cell, 0.95 times 0.4, 0.38. Step 2: the bottom is the 1 received column, 0.38 plus 0.06, 0.44. Step 3: the share is 0.38 over 0.44, about 0.864.">
  <style>.steps-cell { fill: var(--surface); stroke: var(--line); } .steps-hi { fill: var(--accent); } .steps-on { fill: var(--bg); } .steps-col { fill: none; stroke: var(--fg); stroke-width: 2; }</style>
  <text class="fig-note" x="150" y="12" text-anchor="middle">received</text>
  <text class="fig-note" x="112" y="27" text-anchor="middle">1</text>
  <text class="fig-note" x="188" y="27" text-anchor="middle">0</text>
  <text class="fig-note" x="260" y="27" text-anchor="middle">total</text>
  <text class="fig-text" x="8" y="50">Step 1. Top: 0.95 x 0.4 = 0.38</text>
  <text class="fig-note" x="8" y="71">1 sent</text>
  <rect class="steps-hi" x="76" y="58" width="72" height="18"/>
  <text class="fig-text steps-on" x="112" y="71" text-anchor="middle">0.38</text>
  <rect class="steps-cell" x="152" y="58" width="72" height="18"/>
  <text class="fig-note" x="188" y="71" text-anchor="middle">0.02</text>
  <rect class="steps-cell" x="228" y="58" width="64" height="18"/>
  <text class="fig-note" x="260" y="71" text-anchor="middle">0.4</text>
  <text class="fig-note" x="8" y="89">0 sent</text>
  <rect class="steps-cell" x="76" y="76" width="72" height="18"/>
  <text class="fig-note" x="112" y="89" text-anchor="middle">0.06</text>
  <rect class="steps-cell" x="152" y="76" width="72" height="18"/>
  <text class="fig-note" x="188" y="89" text-anchor="middle">0.54</text>
  <rect class="steps-cell" x="228" y="76" width="64" height="18"/>
  <text class="fig-note" x="260" y="89" text-anchor="middle">0.6</text>
  <text class="fig-note" x="8" y="107">total</text>
  <rect class="steps-cell" x="76" y="94" width="72" height="18"/>
  <text class="fig-note" x="112" y="107" text-anchor="middle">0.44</text>
  <rect class="steps-cell" x="152" y="94" width="72" height="18"/>
  <text class="fig-note" x="188" y="107" text-anchor="middle">0.56</text>
  <rect class="steps-cell" x="228" y="94" width="64" height="18"/>
  <text class="fig-note" x="260" y="107" text-anchor="middle">1</text>
  <text class="fig-text" x="8" y="140">Step 2. Bottom: 0.38 + 0.06 = 0.44</text>
  <text class="fig-note" x="8" y="161">1 sent</text>
  <rect class="steps-cell" x="76" y="148" width="72" height="18"/>
  <text class="fig-note" x="112" y="161" text-anchor="middle">0.38</text>
  <rect class="steps-cell" x="152" y="148" width="72" height="18"/>
  <text class="fig-note" x="188" y="161" text-anchor="middle">0.02</text>
  <rect class="steps-cell" x="228" y="148" width="64" height="18"/>
  <text class="fig-note" x="260" y="161" text-anchor="middle">0.4</text>
  <text class="fig-note" x="8" y="179">0 sent</text>
  <rect class="steps-cell" x="76" y="166" width="72" height="18"/>
  <text class="fig-note" x="112" y="179" text-anchor="middle">0.06</text>
  <rect class="steps-cell" x="152" y="166" width="72" height="18"/>
  <text class="fig-note" x="188" y="179" text-anchor="middle">0.54</text>
  <rect class="steps-cell" x="228" y="166" width="64" height="18"/>
  <text class="fig-note" x="260" y="179" text-anchor="middle">0.6</text>
  <text class="fig-note" x="8" y="197">total</text>
  <rect class="steps-hi" x="76" y="184" width="72" height="18"/>
  <text class="fig-text steps-on" x="112" y="197" text-anchor="middle">0.44</text>
  <rect class="steps-cell" x="152" y="184" width="72" height="18"/>
  <text class="fig-note" x="188" y="197" text-anchor="middle">0.56</text>
  <rect class="steps-cell" x="228" y="184" width="64" height="18"/>
  <text class="fig-note" x="260" y="197" text-anchor="middle">1</text>
  <rect class="steps-col" x="76" y="148" width="72" height="54"/>
  <text class="fig-text" x="8" y="230">Step 3. Share: 0.38 / 0.44 = 0.864</text>
  <text class="fig-note" x="8" y="251">1 sent</text>
  <rect class="steps-hi" x="76" y="238" width="72" height="18"/>
  <text class="fig-text steps-on" x="112" y="251" text-anchor="middle">0.38</text>
  <rect class="steps-cell" x="152" y="238" width="72" height="18"/>
  <text class="fig-note" x="188" y="251" text-anchor="middle">0.02</text>
  <rect class="steps-cell" x="228" y="238" width="64" height="18"/>
  <text class="fig-note" x="260" y="251" text-anchor="middle">0.4</text>
  <text class="fig-note" x="8" y="269">0 sent</text>
  <rect class="steps-cell" x="76" y="256" width="72" height="18"/>
  <text class="fig-note" x="112" y="269" text-anchor="middle">0.06</text>
  <rect class="steps-cell" x="152" y="256" width="72" height="18"/>
  <text class="fig-note" x="188" y="269" text-anchor="middle">0.54</text>
  <rect class="steps-cell" x="228" y="256" width="64" height="18"/>
  <text class="fig-note" x="260" y="269" text-anchor="middle">0.6</text>
  <text class="fig-note" x="8" y="287">total</text>
  <rect class="steps-hi" x="76" y="274" width="72" height="18"/>
  <text class="fig-text steps-on" x="112" y="287" text-anchor="middle">0.44</text>
  <rect class="steps-cell" x="152" y="274" width="72" height="18"/>
  <text class="fig-note" x="188" y="287" text-anchor="middle">0.56</text>
  <rect class="steps-cell" x="228" y="274" width="64" height="18"/>
  <text class="fig-note" x="260" y="287" text-anchor="middle">1</text>
  <rect class="steps-col" x="76" y="238" width="72" height="54"/>
</svg>
```
