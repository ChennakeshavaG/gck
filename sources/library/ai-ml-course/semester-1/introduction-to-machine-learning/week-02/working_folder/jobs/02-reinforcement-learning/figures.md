## Figures

```html figure=rl-loop
<svg viewBox="0 0 300 246" role="img" aria-label="A loop between two boxes, the agent on the left and the environment on the right. Step 1: an arrow over the top carries the action from the agent to the environment. Step 2: the environment changes. Step 3: two arrows come back underneath, what the agent sees now, and the reward, a number that is positive or negative. Step 4, inside the agent box: it adjusts how it chooses.">
  <style>.rl-loop-head { fill: var(--accent); } .fig-text.rl-loop-reward { fill: var(--accent); }</style>
  <defs><marker id="rl-loop-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="rl-loop-back" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="rl-loop-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <!-- Step 1: the action goes from the agent to the environment, over the top. -->
  <text class="fig-text" x="150" y="28" text-anchor="middle">1 action</text>
  <path class="fig-line" d="M60 72 V40 H240 V72" marker-end="url(#rl-loop-arrow)" data-to="rl-loop-env"/>
  <rect class="fig-box" x="8" y="72" width="104" height="64" rx="4" id="rl-loop-agent"/>
  <text class="fig-text" x="60" y="94" text-anchor="middle">Agent</text>
  <text class="fig-note" x="60" y="112" text-anchor="middle">4 adjusts how</text>
  <text class="fig-note" x="60" y="126" text-anchor="middle">it chooses</text>
  <rect class="fig-box" x="188" y="72" width="104" height="64" rx="4" id="rl-loop-env"/>
  <text class="fig-text" x="240" y="94" text-anchor="middle">Environment</text>
  <text class="fig-note" x="240" y="112" text-anchor="middle">2 changes</text>
  <!-- Step 3: two things come back, underneath. -->
  <text class="fig-note" x="150" y="157" text-anchor="middle">3 what it sees now</text>
  <path class="fig-line" d="M220 136 V166 H80 V136" marker-end="url(#rl-loop-arrow)" data-to="rl-loop-agent"/>
  <path class="fig-line fig-focus" d="M272 136 V202 H28 V136" marker-end="url(#rl-loop-back)" data-to="rl-loop-agent"/>
  <text class="fig-text rl-loop-reward" x="150" y="222" text-anchor="middle">3 reward</text>
  <text class="fig-note" x="150" y="236" text-anchor="middle">a number, + or -</text>
</svg>
```
```html figure=rl-drives
<svg viewBox="0 0 300 148" role="img" aria-label="Two rows of five signals. Drive A: plus 20 at every signal; the total so far goes 20, 40, 60, 80, 100, and the total is 100. Drive B: plus 20, plus 20, then minus 100 at signal 3, where the car ran a red light, then plus 20, plus 20; the total so far goes 20, 40, minus 60, minus 40, minus 20, and the total is minus 20.">
  <style>.rl-drives-pen { stroke: var(--accent); } .fig-text.rl-drives-num, .fig-note.rl-drives-num { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="18">signal</text>
  <text class="fig-note" x="81" y="18" text-anchor="middle">1</text>
  <text class="fig-note" x="119" y="18" text-anchor="middle">2</text>
  <text class="fig-note" x="157" y="18" text-anchor="middle">3</text>
  <text class="fig-note" x="195" y="18" text-anchor="middle">4</text>
  <text class="fig-note" x="233" y="18" text-anchor="middle">5</text>
  <text class="fig-note" x="274" y="18" text-anchor="middle">total</text>
  <!-- drive A: the reward at each signal, and the running total under it. -->
  <text class="fig-text" x="8" y="43">drive A</text>
  <rect class="fig-box" x="64" y="28" width="34" height="22" rx="3"/>
  <text class="fig-text" x="81" y="43" text-anchor="middle">+20</text>
  <rect class="fig-box" x="102" y="28" width="34" height="22" rx="3"/>
  <text class="fig-text" x="119" y="43" text-anchor="middle">+20</text>
  <rect class="fig-box" x="140" y="28" width="34" height="22" rx="3"/>
  <text class="fig-text" x="157" y="43" text-anchor="middle">+20</text>
  <rect class="fig-box" x="178" y="28" width="34" height="22" rx="3"/>
  <text class="fig-text" x="195" y="43" text-anchor="middle">+20</text>
  <rect class="fig-box" x="216" y="28" width="34" height="22" rx="3"/>
  <text class="fig-text" x="233" y="43" text-anchor="middle">+20</text>
  <text class="fig-note" x="81" y="64" text-anchor="middle">20</text>
  <text class="fig-note" x="119" y="64" text-anchor="middle">40</text>
  <text class="fig-note" x="157" y="64" text-anchor="middle">60</text>
  <text class="fig-note" x="195" y="64" text-anchor="middle">80</text>
  <text class="fig-note" x="233" y="64" text-anchor="middle">100</text>
  <text class="fig-note" x="8" y="64">so far</text>
  <rect class="fig-box" x="256" y="28" width="36" height="22" rx="3"/>
  <text class="fig-text" x="274" y="43" text-anchor="middle">100</text>
  <!-- drive B: the reward at each signal, and the running total under it. -->
  <text class="fig-text" x="8" y="99">drive B</text>
  <rect class="fig-box" x="64" y="84" width="34" height="22" rx="3"/>
  <text class="fig-text" x="81" y="99" text-anchor="middle">+20</text>
  <rect class="fig-box" x="102" y="84" width="34" height="22" rx="3"/>
  <text class="fig-text" x="119" y="99" text-anchor="middle">+20</text>
  <rect class="fig-box rl-drives-pen" x="140" y="84" width="34" height="22" rx="3"/>
  <text class="fig-text rl-drives-num" x="157" y="99" text-anchor="middle">-100</text>
  <rect class="fig-box" x="178" y="84" width="34" height="22" rx="3"/>
  <text class="fig-text" x="195" y="99" text-anchor="middle">+20</text>
  <rect class="fig-box" x="216" y="84" width="34" height="22" rx="3"/>
  <text class="fig-text" x="233" y="99" text-anchor="middle">+20</text>
  <text class="fig-note" x="81" y="120" text-anchor="middle">20</text>
  <text class="fig-note" x="119" y="120" text-anchor="middle">40</text>
  <text class="fig-note rl-drives-num" x="157" y="120" text-anchor="middle">-60</text>
  <text class="fig-note" x="195" y="120" text-anchor="middle">-40</text>
  <text class="fig-note" x="233" y="120" text-anchor="middle">-20</text>
  <text class="fig-note" x="8" y="120">so far</text>
  <rect class="fig-box" x="256" y="84" width="36" height="22" rx="3"/>
  <text class="fig-text" x="274" y="99" text-anchor="middle">-20</text>
  <text class="fig-note" x="157" y="138" text-anchor="middle">ran a red light</text>
</svg>
```
```html figure=rl-two-ways
<svg viewBox="0 0 300 178" role="img" aria-label="Two rows, both at a red light. From recordings, supervised: a camera image of a red light, with an arrow to what the driver did, the driver stops, which is the right answer. By driving, reinforcement: the car runs the red light, with an arrow to minus 100, a score with no answer.">
  <style>.fig-text.rl-two-ways-given { fill: var(--accent); }</style>
  <defs><marker id="rl-two-ways-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <!-- from recordings: what the learner is given. -->
  <text class="fig-text" x="8" y="18">from recordings</text>
  <text class="fig-note" x="292" y="18" text-anchor="end">supervised</text>
  <rect class="fig-box" x="8" y="28" width="128" height="32" rx="4"/>
  <text class="fig-note" x="72" y="48" text-anchor="middle">image: red light</text>
  <path class="fig-line" d="M136 44 H172" marker-end="url(#rl-two-ways-arrow)" data-to="rl-two-ways-ans"/>
  <rect class="fig-box fig-focus" x="172" y="28" width="120" height="32" rx="4" id="rl-two-ways-ans"/>
  <text class="fig-text rl-two-ways-given" x="232" y="48" text-anchor="middle">driver stops</text>
  <text class="fig-note" x="232" y="76" text-anchor="middle">the right answer</text>
  <!-- by driving: what the learner is given. -->
  <text class="fig-text" x="8" y="110">by driving</text>
  <text class="fig-note" x="292" y="110" text-anchor="end">reinforcement</text>
  <rect class="fig-box" x="8" y="120" width="128" height="32" rx="4"/>
  <text class="fig-note" x="72" y="140" text-anchor="middle">runs a red light</text>
  <path class="fig-line" d="M136 136 H172" marker-end="url(#rl-two-ways-arrow)" data-to="rl-two-ways-score"/>
  <rect class="fig-box fig-focus" x="172" y="120" width="120" height="32" rx="4" id="rl-two-ways-score"/>
  <text class="fig-text rl-two-ways-given" x="232" y="140" text-anchor="middle">-100</text>
  <text class="fig-note" x="232" y="168" text-anchor="middle">a score, no answer</text>
</svg>
```
```html figure=rl-robot
<svg viewBox="0 0 300 140" role="img" aria-label="Two rows, each with fire on the left, the robot in the middle and water on the right. Try 1: an arrow takes the robot into the fire, a guess, for minus 50. Try 2: the fire is avoided and an arrow takes the robot to the water, for plus 50.">
  <style>.rl-robot-head { fill: var(--accent); } .fig-text.rl-robot-num { fill: var(--accent); }</style>
  <defs><marker id="rl-robot-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="rl-robot-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <!-- Try 1. -->
  <text class="fig-note" x="8" y="31">try 1</text>
  <rect class="fig-box" x="56" y="12" width="64" height="30" rx="4" id="rl-robot-fire1"/>
  <text class="fig-note" x="88" y="31" text-anchor="middle">fire</text>
  <rect class="fig-box fig-focus" x="148" y="12" width="56" height="30" rx="4"/>
  <text class="fig-text" x="176" y="31" text-anchor="middle">robot</text>
  <rect class="fig-box" x="232" y="12" width="60" height="30" rx="4" id="rl-robot-water1"/>
  <text class="fig-note" x="262" y="31" text-anchor="middle">water</text>
  <path class="fig-line fig-focus" d="M148 27 H120" marker-end="url(#rl-robot-arrow)" data-to="rl-robot-fire1"/>
  <text class="fig-text rl-robot-num" x="88" y="58" text-anchor="middle">-50</text>
  <text class="fig-note" x="176" y="58" text-anchor="middle">a guess</text>
  <!-- Try 2. -->
  <text class="fig-note" x="8" y="103">try 2</text>
  <rect class="fig-box" x="56" y="84" width="64" height="30" rx="4" id="rl-robot-fire2"/>
  <text class="fig-note" x="88" y="103" text-anchor="middle">fire</text>
  <rect class="fig-box fig-focus" x="148" y="84" width="56" height="30" rx="4"/>
  <text class="fig-text" x="176" y="103" text-anchor="middle">robot</text>
  <rect class="fig-box" x="232" y="84" width="60" height="30" rx="4" id="rl-robot-water2"/>
  <text class="fig-note" x="262" y="103" text-anchor="middle">water</text>
  <path class="fig-line fig-focus" d="M204 99 H232" marker-end="url(#rl-robot-arrow)" data-to="rl-robot-water2"/>
  <text class="fig-text rl-robot-num" x="262" y="130" text-anchor="middle">+50</text>
  <text class="fig-note" x="88" y="130" text-anchor="middle">avoided</text>
</svg>
```
```html figure=rl-choices
<svg viewBox="0 0 300 136" role="img" aria-label="Two rows of small upright boxes, one box per place to go, drawn at the same size. Two choices: the first box is filled, tried for minus 50; one ruled out, one left. Twenty choices: the first box is filled, tried for minus 50; one ruled out, nineteen left.">
  <style>.rl-choices-tried { fill: var(--accent); } .rl-choices-cell { fill: none; stroke: var(--muted); } .fig-text.rl-choices-num { fill: var(--accent); }</style>
  <!-- two choices: the first was tried and scored -50. -->
  <text class="fig-text" x="8" y="16">two choices</text>
  <g data-count="2">
    <rect class="rl-choices-tried" x="8" y="26" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="22.42" y="26" width="10" height="16" rx="2" data-item=""/>
  </g>
  <text class="fig-text rl-choices-num" x="8" y="58">-50</text>
  <text class="fig-note" x="292" y="58" text-anchor="end">1 ruled out, 1 left</text>
  <!-- twenty choices: the first was tried and scored -50. -->
  <text class="fig-text" x="8" y="84">twenty choices</text>
  <g data-count="20">
    <rect class="rl-choices-tried" x="8" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="22.42" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="36.84" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="51.26" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="65.68" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="80.11" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="94.53" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="108.95" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="123.37" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="137.79" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="152.21" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="166.63" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="181.05" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="195.47" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="209.89" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="224.32" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="238.74" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="253.16" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="267.58" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="282" y="94" width="10" height="16" rx="2" data-item=""/>
  </g>
  <text class="fig-text rl-choices-num" x="8" y="126">-50</text>
  <text class="fig-note" x="292" y="126" text-anchor="end">1 ruled out, 19 left</text>
</svg>
```
```html figure=rl-who-writes
<svg viewBox="0 0 300 218" role="img" aria-label="Two columns. Ordinary code: a person writes the behaviour, if red, stop, and an arrow leads to the computer running it. Reinforcement: a person writes the score, plus 20 or minus 100; an arrow leads to the agent trying moves and getting scores, and another arrow to the behaviour, found.">
  <style>.fig-text.rl-who-writes-score { fill: var(--accent); }</style>
  <defs><marker id="rl-who-writes-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="76" y="16" text-anchor="middle">ordinary code</text>
  <text class="fig-text" x="224" y="16" text-anchor="middle">reinforcement</text>
  <!-- What the person writes: the first box in each column. -->
  <rect class="fig-box" x="8" y="26" width="136" height="58" rx="4"/>
  <text class="fig-note" x="76" y="44" text-anchor="middle">a person writes</text>
  <text class="fig-text" x="76" y="60" text-anchor="middle">the behaviour</text>
  <text class="fig-note" x="76" y="75" text-anchor="middle">if red, stop</text>
  <rect class="fig-box fig-focus" x="156" y="26" width="136" height="58" rx="4"/>
  <text class="fig-note" x="224" y="44" text-anchor="middle">a person writes</text>
  <text class="fig-text rl-who-writes-score" x="224" y="60" text-anchor="middle">the score</text>
  <text class="fig-note" x="224" y="75" text-anchor="middle">+20 or -100</text>
  <path class="fig-line" d="M76 84 V108" marker-end="url(#rl-who-writes-arrow)" data-to="rl-who-writes-run"/>
  <rect class="fig-box" x="8" y="108" width="136" height="32" rx="4" id="rl-who-writes-run"/>
  <text class="fig-note" x="76" y="128" text-anchor="middle">computer runs it</text>
  <path class="fig-line" d="M224 84 V108" marker-end="url(#rl-who-writes-arrow)" data-to="rl-who-writes-try"/>
  <rect class="fig-box" x="156" y="108" width="136" height="46" rx="4" id="rl-who-writes-try"/>
  <text class="fig-note" x="224" y="127" text-anchor="middle">agent tries moves</text>
  <text class="fig-note" x="224" y="142" text-anchor="middle">and gets scores</text>
  <path class="fig-line" d="M224 154 V178" marker-end="url(#rl-who-writes-arrow)" data-to="rl-who-writes-found"/>
  <rect class="fig-box" x="156" y="178" width="136" height="32" rx="4" id="rl-who-writes-found"/>
  <text class="fig-note" x="224" y="198" text-anchor="middle">behaviour found</text>
</svg>
```
```html figure=rl-route
<svg viewBox="0 0 300 184" role="img" aria-label="A map. A road runs from start to the destination past three signals: plus 60 in all, then the car arrives. Above the road is a block, a loop of road with four signals, which the car can turn off to before the first road signal: plus 80 every lap, so the total keeps growing, and it never arrives.">
  <style>.rl-route-signal { fill: var(--fg); } .fig-text.rl-route-lap { fill: var(--accent); }</style>
  <rect class="fig-box" x="8" y="136" width="48" height="24" rx="4"/>
  <text class="fig-note" x="32" y="152" text-anchor="middle">start</text>
  <rect class="fig-box" x="204" y="136" width="88" height="24" rx="4"/>
  <text class="fig-note" x="248" y="152" text-anchor="middle">destination</text>
  <!-- The road to the destination, with three signals: +60 in all. -->
  <path class="fig-line" d="M56 148 H204"/>
  <!-- The block, with four signals: +80 a lap. The car turns off to it before any road signal. -->
  <path class="fig-line fig-focus" d="M72 148 V100 M40 32 H140 V100 H40 Z"/>
  <g data-count="7">
    <rect class="rl-route-signal" x="98" y="142" width="4" height="12" data-item=""/>
    <rect class="rl-route-signal" x="138" y="142" width="4" height="12" data-item=""/>
    <rect class="rl-route-signal" x="178" y="142" width="4" height="12" data-item=""/>
    <rect class="rl-route-signal" x="88" y="26" width="4" height="12" data-item=""/>
    <rect class="rl-route-signal" x="134" y="64" width="12" height="4" data-item=""/>
    <rect class="rl-route-signal" x="34" y="64" width="12" height="4" data-item=""/>
    <rect class="rl-route-signal" x="108" y="94" width="4" height="12" data-item=""/>
  </g>
  <text class="fig-note" x="180" y="132" text-anchor="middle">signal</text>
  <text class="fig-text rl-route-lap" x="154" y="54">+80 every lap</text>
  <text class="fig-note" x="154" y="70">total keeps growing</text>
  <text class="fig-note" x="154" y="86">never arrives</text>
  <text class="fig-note" x="130" y="176" text-anchor="middle">+60 in all, then it arrives</text>
</svg>
```
```html figure=rl-rlhf
<svg viewBox="0 0 300 206" role="img" aria-label="Two columns. People write: a question with its answer, and an arrow, the right answers, leads to supervised learning. People rank: the ranked answers train a preference model, and an arrow, rewards, leads from it to reinforcement learning.">
  <style>.rl-rlhf-head { fill: var(--accent); } .fig-text.rl-rlhf-reward { fill: var(--accent); }</style>
  <defs><marker id="rl-rlhf-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="rl-rlhf-back" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="rl-rlhf-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="76" y="16" text-anchor="middle">people write</text>
  <text class="fig-note" x="224" y="16" text-anchor="middle">people rank</text>
  <rect class="fig-box" x="8" y="26" width="136" height="28" rx="4"/>
  <text class="fig-note" x="76" y="44" text-anchor="middle">question + answer</text>
  <rect class="fig-box" x="156" y="26" width="136" height="28" rx="4"/>
  <text class="fig-note" x="224" y="44" text-anchor="middle">ranked answers</text>
  <!-- Written answers are right answers, for supervised learning. -->
  <path class="fig-line" d="M76 54 V170" marker-end="url(#rl-rlhf-arrow)" data-to="rl-rlhf-sup"/>
  <text class="fig-note" x="84" y="108">the right</text>
  <text class="fig-note" x="84" y="122">answers</text>
  <rect class="fig-box" x="8" y="170" width="136" height="28" rx="4" id="rl-rlhf-sup"/>
  <text class="fig-text" x="76" y="188" text-anchor="middle">supervised</text>
  <!-- Rankings train a preference model, which gives the rewards. -->
  <path class="fig-line" d="M224 54 V98" marker-end="url(#rl-rlhf-arrow)" data-to="rl-rlhf-pref"/>
  <text class="fig-note" x="232" y="80">train</text>
  <rect class="fig-box" x="156" y="98" width="136" height="28" rx="4" id="rl-rlhf-pref"/>
  <text class="fig-note" x="224" y="116" text-anchor="middle">preference model</text>
  <path class="fig-line fig-focus" d="M224 126 V170" marker-end="url(#rl-rlhf-back)" data-to="rl-rlhf-rl"/>
  <text class="fig-text rl-rlhf-reward" x="232" y="152">rewards</text>
  <rect class="fig-box" x="156" y="170" width="136" height="28" rx="4" id="rl-rlhf-rl"/>
  <text class="fig-text" x="224" y="188" text-anchor="middle">reinforcement</text>
</svg>
```
```html figure=rl-ensemble
<svg viewBox="0 0 300 222" role="img" aria-label="Two panels. Bagging: arrows from the training data to three models side by side, each trained on a random sample, and arrows from the three models to a vote. Boosting: model 1, model 2 and model 3 in a row, joined by arrows, each trained on the earlier ones' mistakes, and an arrow from each model down to a weighted vote.">
  <defs><marker id="rl-ensemble-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <!-- Bagging: models side by side, each on its own random sample, then a vote. -->
  <text class="fig-text" x="8" y="16">bagging</text>
  <text class="fig-note" x="292" y="16" text-anchor="end">each on a random sample</text>
  <rect class="fig-box" x="8" y="24" width="72" height="80" rx="4" id="rl-ensemble-data"/>
  <text class="fig-note" x="44" y="61" text-anchor="middle">training</text>
  <text class="fig-note" x="44" y="75" text-anchor="middle">data</text>
  <rect class="fig-box" x="124" y="24" width="60" height="20" rx="4" id="rl-ensemble-m1"/>
  <text class="fig-note" x="154" y="38" text-anchor="middle">model</text>
  <path class="fig-line" d="M80 34 H124" marker-end="url(#rl-ensemble-arrow)" data-to="rl-ensemble-m1"/>
  <path class="fig-line" d="M184 34 H228" marker-end="url(#rl-ensemble-arrow)" data-to="rl-ensemble-vote"/>
  <rect class="fig-box" x="124" y="54" width="60" height="20" rx="4" id="rl-ensemble-m2"/>
  <text class="fig-note" x="154" y="68" text-anchor="middle">model</text>
  <path class="fig-line" d="M80 64 H124" marker-end="url(#rl-ensemble-arrow)" data-to="rl-ensemble-m2"/>
  <path class="fig-line" d="M184 64 H228" marker-end="url(#rl-ensemble-arrow)" data-to="rl-ensemble-vote"/>
  <rect class="fig-box" x="124" y="84" width="60" height="20" rx="4" id="rl-ensemble-m3"/>
  <text class="fig-note" x="154" y="98" text-anchor="middle">model</text>
  <path class="fig-line" d="M80 94 H124" marker-end="url(#rl-ensemble-arrow)" data-to="rl-ensemble-m3"/>
  <path class="fig-line" d="M184 94 H228" marker-end="url(#rl-ensemble-arrow)" data-to="rl-ensemble-vote"/>
  <rect class="fig-box" x="228" y="24" width="64" height="80" rx="4" id="rl-ensemble-vote"/>
  <text class="fig-text" x="260" y="68" text-anchor="middle">vote</text>
  <!-- Boosting: models one after another, then all of them combined. -->
  <text class="fig-text" x="8" y="132">boosting</text>
  <text class="fig-note" x="292" y="132" text-anchor="end">each on earlier mistakes</text>
  <rect class="fig-box" x="8" y="142" width="72" height="24" rx="4" id="rl-ensemble-b1"/>
  <text class="fig-note" x="44" y="158" text-anchor="middle">model 1</text>
  <path class="fig-line" d="M44 166 V190" marker-end="url(#rl-ensemble-arrow)" data-to="rl-ensemble-wvote"/>
  <rect class="fig-box" x="114" y="142" width="72" height="24" rx="4" id="rl-ensemble-b2"/>
  <text class="fig-note" x="150" y="158" text-anchor="middle">model 2</text>
  <path class="fig-line" d="M80 154 H114" marker-end="url(#rl-ensemble-arrow)" data-to="rl-ensemble-b2"/>
  <path class="fig-line" d="M150 166 V190" marker-end="url(#rl-ensemble-arrow)" data-to="rl-ensemble-wvote"/>
  <rect class="fig-box" x="220" y="142" width="72" height="24" rx="4" id="rl-ensemble-b3"/>
  <text class="fig-note" x="256" y="158" text-anchor="middle">model 3</text>
  <path class="fig-line" d="M186 154 H220" marker-end="url(#rl-ensemble-arrow)" data-to="rl-ensemble-b3"/>
  <path class="fig-line" d="M256 166 V190" marker-end="url(#rl-ensemble-arrow)" data-to="rl-ensemble-wvote"/>
  <rect class="fig-box" x="8" y="190" width="284" height="24" rx="4" id="rl-ensemble-wvote"/>
  <text class="fig-text" x="150" y="206" text-anchor="middle">weighted vote</text>
</svg>
```
