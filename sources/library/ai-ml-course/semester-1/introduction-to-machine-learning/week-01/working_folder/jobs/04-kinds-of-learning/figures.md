## Figures

```html figure=kinds
<svg viewBox="0 0 300 254" role="img" aria-label="Three rows. Supervised: a table of three customers with columns visits, spent and label; the label column reads big, low, big and is outlined; the learner is told the right answer. Unsupervised: the same table without the label column; the learner is told nothing. Reinforcement: no table, three actions in a row and then a score, plus for good or minus for bad, in the place of the label column; the learner is told a score, maybe late.">
  <style>.fig-text.kinds-told, .fig-note.kinds-told { fill: var(--accent); }</style>
  <defs><marker id="kinds-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <!-- Row 1: supervised. A table with a label column. -->
  <text class="fig-text" x="8" y="16">supervised</text>
  <text class="fig-note" x="292" y="16" text-anchor="end">told: the right answer</text>
  <rect class="fig-box" x="8" y="26" width="208" height="64"/>
  <path class="fig-line" d="M8 42 H216 M8 58 H216 M8 74 H216 M72 26 V90 M152 26 V90"/>
  <text class="fig-note" x="40" y="38" text-anchor="middle">visits</text>
  <text class="fig-note" x="112" y="38" text-anchor="middle">spent</text>
  <text class="fig-text kinds-told" x="184" y="38" text-anchor="middle">label</text>
  <text class="fig-note" x="40" y="54" text-anchor="middle">4</text>
  <text class="fig-note" x="112" y="54" text-anchor="middle">8,000</text>
  <text class="fig-note kinds-told" x="184" y="54" text-anchor="middle">big</text>
  <text class="fig-note" x="40" y="70" text-anchor="middle">2</text>
  <text class="fig-note" x="112" y="70" text-anchor="middle">1,500</text>
  <text class="fig-note kinds-told" x="184" y="70" text-anchor="middle">low</text>
  <text class="fig-note" x="40" y="86" text-anchor="middle">9</text>
  <text class="fig-note" x="112" y="86" text-anchor="middle">11,000</text>
  <text class="fig-note kinds-told" x="184" y="86" text-anchor="middle">big</text>
  <rect class="fig-line fig-focus" x="152" y="26" width="64" height="64"/>
  <!-- Row 2: unsupervised. The same table, with no label column. -->
  <text class="fig-text" x="8" y="116">unsupervised</text>
  <text class="fig-note" x="292" y="116" text-anchor="end">told: nothing</text>
  <rect class="fig-box" x="8" y="126" width="144" height="48"/>
  <path class="fig-line" d="M8 142 H152 M8 158 H152 M72 126 V174"/>
  <text class="fig-note" x="40" y="138" text-anchor="middle">4</text>
  <text class="fig-note" x="112" y="138" text-anchor="middle">8,000</text>
  <text class="fig-note" x="40" y="154" text-anchor="middle">2</text>
  <text class="fig-note" x="112" y="154" text-anchor="middle">1,500</text>
  <text class="fig-note" x="40" y="170" text-anchor="middle">9</text>
  <text class="fig-note" x="112" y="170" text-anchor="middle">11,000</text>
  <text class="fig-note" x="184" y="154" text-anchor="middle">no label</text>
  <!-- Row 3: reinforcement. No table: actions, then a score. -->
  <text class="fig-text" x="8" y="200">reinforcement</text>
  <text class="fig-note" x="292" y="200" text-anchor="end">told: a score, maybe late</text>
  <rect class="fig-box" x="8" y="212" width="28" height="18" rx="2"/>
  <rect class="fig-box" x="56" y="212" width="28" height="18" rx="2"/>
  <rect class="fig-box" x="104" y="212" width="28" height="18" rx="2"/>
  <path class="fig-line" d="M36 221 H56" marker-end="url(#kinds-arrow)"/>
  <path class="fig-line" d="M84 221 H104" marker-end="url(#kinds-arrow)"/>
  <path class="fig-line" d="M132 221 H152" marker-end="url(#kinds-arrow)"/>
  <rect class="fig-line fig-focus" x="152" y="212" width="64" height="18" rx="2"/>
  <text class="fig-text kinds-told" x="184" y="225" text-anchor="middle">+ / -</text>
  <text class="fig-note" x="8" y="246">the learner acts</text>
</svg>
```

```html figure=supervise
<svg viewBox="0 0 300 152" role="img" aria-label="One row of the student table, S2 with marks 30, 45 and 38, goes into the model, which answers pass. Below the answer is the label from the table, fail. The two are compared, and an arrow from the label back to the model reads change the model.">
  <style>.fig-text.supervise-label { fill: var(--accent); } .supervise-head { fill: var(--accent); }</style>
  <defs><marker id="supervise-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="supervise-back" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="supervise-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" x="8" y="8" width="96" height="40" rx="4"/>
  <text class="fig-note" x="16" y="24">S2's marks</text>
  <text class="fig-text" x="16" y="40">30, 45, 38</text>
  <rect class="fig-box" x="128" y="8" width="60" height="40" rx="4" id="supervise-model"/>
  <text class="fig-text" x="158" y="32" text-anchor="middle">model</text>
  <rect class="fig-box" x="212" y="8" width="80" height="40" rx="4" id="supervise-answer"/>
  <text class="fig-note" x="220" y="24">answer</text>
  <text class="fig-text" x="220" y="40">pass</text>
  <path class="fig-line" d="M104 28 H128" marker-end="url(#supervise-arrow)" data-to="supervise-model"/>
  <path class="fig-line" d="M188 28 H212" marker-end="url(#supervise-arrow)" data-to="supervise-answer"/>
  <rect class="fig-box fig-focus" x="212" y="72" width="80" height="40" rx="4"/>
  <text class="fig-note" x="220" y="88">label</text>
  <text class="fig-text supervise-label" x="220" y="104">fail</text>
  <path class="fig-line" d="M252 48 V72"/>
  <text class="fig-note" x="244" y="64" text-anchor="end">compare</text>
  <path class="fig-line fig-focus" d="M252 112 V128 H158 V48" marker-end="url(#supervise-back)" data-to="supervise-model"/>
  <text class="fig-text" x="205" y="144" text-anchor="middle">change the model</text>
</svg>
```

```html figure=customers
<svg viewBox="0 0 300 200" role="img" aria-label="Two number lines with the four customers as numbered dots. Spent a month, 0 to 12,000 rupees: customers 2 and 4 at 1,500 and 3,000 are grouped as low spenders, customers 1 and 3 at 8,000 and 11,000 as big spenders. Visits a month, 0 to 10: customers 2 and 1 at 2 and 4 are grouped as seldom, customers 4 and 3 at 8 and 9 as often. Customer 4 is marked in both.">
  <style>.customers-dot { fill: var(--muted); } .customers-four { fill: var(--accent); } .fig-text.customers-four { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">spent a month, rupees</text>
  <path class="fig-line" d="M20 54 H280 M20 51 V57 M280 51 V57"/>
  <text class="fig-note" x="20" y="74" text-anchor="middle">0</text>
  <text class="fig-note" x="280" y="74" text-anchor="end">12,000</text>
  <rect class="fig-line" x="40.5" y="28" width="56.5" height="34" rx="10"/>
  <text class="fig-note" x="68.75" y="90" text-anchor="middle">low spenders</text>
  <rect class="fig-line" x="181.333" y="28" width="89" height="34" rx="10"/>
  <text class="fig-note" x="225.833" y="90" text-anchor="middle">big spenders</text>
  <g data-count="4">
    <circle class="customers-dot" cx="193.3" cy="54" r="4" data-item=""/>
    <text class="fig-text" x="193.3" y="44" text-anchor="middle">1</text>
    <circle class="customers-dot" cx="52.5" cy="54" r="4" data-item=""/>
    <text class="fig-text" x="52.5" y="44" text-anchor="middle">2</text>
    <circle class="customers-dot" cx="258.3" cy="54" r="4" data-item=""/>
    <text class="fig-text" x="258.3" y="44" text-anchor="middle">3</text>
    <circle class="customers-four" cx="85.0" cy="54" r="4" data-item=""/>
    <text class="fig-text customers-four" x="85" y="44" text-anchor="middle">4</text>
  </g>
  <text class="fig-note" x="8" y="116">visits a month</text>
  <path class="fig-line" d="M20 156 H280 M20 153 V159 M280 153 V159"/>
  <text class="fig-note" x="20" y="176" text-anchor="middle">0</text>
  <text class="fig-note" x="280" y="176" text-anchor="end">10</text>
  <rect class="fig-line" x="60" y="130" width="76" height="34" rx="10"/>
  <text class="fig-note" x="98" y="192" text-anchor="middle">seldom</text>
  <rect class="fig-line" x="216" y="130" width="50" height="34" rx="10"/>
  <text class="fig-note" x="241" y="192" text-anchor="middle">often</text>
  <g data-count="4">
    <circle class="customers-dot" cx="124.0" cy="156" r="4" data-item=""/>
    <text class="fig-text" x="124" y="146" text-anchor="middle">1</text>
    <circle class="customers-dot" cx="72.0" cy="156" r="4" data-item=""/>
    <text class="fig-text" x="72" y="146" text-anchor="middle">2</text>
    <circle class="customers-dot" cx="254.0" cy="156" r="4" data-item=""/>
    <text class="fig-text" x="254" y="146" text-anchor="middle">3</text>
    <circle class="customers-four" cx="228.0" cy="156" r="4" data-item=""/>
    <text class="fig-text customers-four" x="228" y="146" text-anchor="middle">4</text>
  </g>
  <text class="fig-note" x="292" y="116" text-anchor="end">4 now goes with 3</text>
</svg>
```

```html figure=buttons
<svg viewBox="0 0 300 236" role="img" aria-label="Two panels. Supervised: two cups marked by colour, one with a filled stripe and one with a hollow stripe; a filled round button and a filled square button both have arrows into the filled cup. Unsupervised: no cups; a heap of four buttons, filled and hollow, round and square, is split two ways: by colour, filled against hollow, and by shape, round against square.">
  <style>.buttons-on { fill: var(--muted); } .buttons-head { fill: var(--accent); }</style>
  <defs><marker id="buttons-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="buttons-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <!-- Panel 1: supervised. Marked cups; a button goes to its cup. -->
  <text class="fig-text" x="8" y="16">supervised</text>
  <text class="fig-note" x="292" y="16" text-anchor="end">cups marked by colour</text>
  <path class="fig-line fig-focus" d="M60 72 V108 H132 V72" id="buttons-cup"/>
  <rect class="buttons-on" x="74" y="96" width="44" height="7"/>
  <path class="fig-line" d="M168 72 V108 H240 V72"/>
  <rect class="fig-line" x="182" y="96" width="44" height="7"/>
  <circle class="buttons-on" cx="84" cy="34" r="6"/>
  <path class="fig-line fig-focus" d="M84 44 V70" marker-end="url(#buttons-arrow)"/>
  <rect class="buttons-on" x="102" y="28" width="12" height="12"/>
  <path class="fig-line fig-focus" d="M108 44 V70" marker-end="url(#buttons-arrow)"/>
  <text class="fig-note" x="122" y="38">right cup known</text>
  <!-- Panel 2: unsupervised. No cups; the heap can be split two ways. -->
  <text class="fig-text" x="8" y="140">unsupervised</text>
  <text class="fig-note" x="292" y="140" text-anchor="end">no cups</text>
  <circle class="buttons-on" cx="30" cy="170" r="6"/>
  <rect class="fig-line" x="56" y="160" width="12" height="12"/>
  <rect class="buttons-on" x="36" y="190" width="12" height="12"/>
  <circle class="fig-line" cx="72" cy="192" r="6"/>
  <ellipse class="fig-line fig-focus" cx="132" cy="181" rx="16" ry="27" stroke-dasharray="3 3"/>
  <circle class="buttons-on" cx="132" cy="169" r="6"/>
  <rect class="buttons-on" x="126" y="187" width="12" height="12"/>
  <ellipse class="fig-line fig-focus" cx="172" cy="181" rx="16" ry="27" stroke-dasharray="3 3"/>
  <circle class="fig-line" cx="172" cy="169" r="6"/>
  <rect class="fig-line" x="166" y="187" width="12" height="12"/>
  <ellipse class="fig-line fig-focus" cx="230" cy="181" rx="16" ry="27" stroke-dasharray="3 3"/>
  <circle class="buttons-on" cx="230" cy="169" r="6"/>
  <circle class="fig-line" cx="230" cy="193" r="6"/>
  <ellipse class="fig-line fig-focus" cx="270" cy="181" rx="16" ry="27" stroke-dasharray="3 3"/>
  <rect class="buttons-on" x="264" y="163" width="12" height="12"/>
  <rect class="fig-line" x="264" y="187" width="12" height="12"/>
  <text class="fig-note" x="51" y="228" text-anchor="middle">a heap</text>
  <text class="fig-note" x="152" y="228" text-anchor="middle">by colour</text>
  <text class="fig-note" x="250" y="228" text-anchor="middle">by shape</text>
</svg>
```

```html figure=rat
<svg viewBox="0 0 300 226" role="img" aria-label="A loop between two boxes. The agent, the rat, sends an action to the environment, the cage with its wheel and light: run, or not. The environment sends back two things: the light, green or not, and a reward, sugar water. Below, the goal: the most sugar water.">
  <style>.rat-head { fill: var(--accent); } .fig-text.rat-reward { fill: var(--accent); }</style>
  <defs><marker id="rat-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="rat-back" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="rat-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <!-- The action goes from the agent to the environment, over the top. -->
  <text class="fig-text" x="150" y="22" text-anchor="middle">action</text>
  <path class="fig-line" d="M56 64 V30 H244 V64" marker-end="url(#rat-arrow)" data-to="rat-env"/>
  <text class="fig-note" x="150" y="48" text-anchor="middle">run, or not</text>
  <rect class="fig-box" x="8" y="64" width="96" height="56" rx="4" id="rat-agent"/>
  <text class="fig-text" x="56" y="88" text-anchor="middle">Agent</text>
  <text class="fig-note" x="56" y="104" text-anchor="middle">the rat</text>
  <rect class="fig-box" x="196" y="64" width="96" height="56" rx="4" id="rat-env"/>
  <text class="fig-text" x="244" y="82" text-anchor="middle">Environment</text>
  <text class="fig-note" x="244" y="98" text-anchor="middle">cage, wheel</text>
  <text class="fig-note" x="244" y="112" text-anchor="middle">and light</text>
  <!-- Two things come back underneath: what the rat sees, and the reward. -->
  <path class="fig-line" d="M234 120 V144 H66 V120" marker-end="url(#rat-arrow)" data-to="rat-agent"/>
  <text class="fig-note" x="150" y="138" text-anchor="middle">light: green or not</text>
  <path class="fig-line fig-focus" d="M262 120 V176 H38 V120" marker-end="url(#rat-back)" data-to="rat-agent"/>
  <text class="fig-text rat-reward" x="150" y="166" text-anchor="middle">reward</text>
  <text class="fig-note" x="150" y="192" text-anchor="middle">sugar water</text>
  <text class="fig-note" x="150" y="216" text-anchor="middle">goal: the most sugar water</text>
</svg>
```

```html figure=feedback
<svg viewBox="0 0 300 214" role="img" aria-label="Two panels, each with three mats in a row marked circle, triangle and square, and a circle placed by mistake on the square mat. The answer, supervised feedback: an arrow moves the circle to the circle mat. A score, reinforcement feedback: minus 1, wrong, under the square mat, and question marks on the other two mats, since the right mat is still unknown.">
  <style>.feedback-piece { fill: var(--accent); } .feedback-head { fill: var(--accent); } .fig-text.feedback-score { fill: var(--accent); }</style>
  <defs><marker id="feedback-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="feedback-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <!-- Panel 1: the teacher moves the circle to its mat. -->
  <text class="fig-text" x="8" y="16">the answer</text>
  <text class="fig-note" x="292" y="16" text-anchor="end">supervised feedback</text>
  <rect class="fig-box" x="8" y="28" width="84" height="44" rx="3" id="feedback-circle-mat"/>
  <circle class="fig-line" cx="50" cy="50" r="10"/>
  <rect class="fig-box" x="108" y="28" width="84" height="44" rx="3"/>
<path class="fig-line" d="M150 40.1 L161 59.9 H139 z"/>
  <rect class="fig-box" x="208" y="28" width="84" height="44" rx="3"/>
<rect class="fig-line" x="240" y="40" width="20" height="20"/>
  <circle class="feedback-piece" cx="276" cy="50" r="7"/>
  <path class="fig-line fig-focus" d="M276 72 V86 H50 V73" marker-end="url(#feedback-arrow)" data-to="feedback-circle-mat"/>
  <text class="fig-note" x="150" y="102" text-anchor="middle">moved to the right mat</text>
  <!-- Panel 2: the teacher only says it is wrong. -->
  <text class="fig-text" x="8" y="132">a score</text>
  <text class="fig-note" x="292" y="132" text-anchor="end">reinforcement feedback</text>
  <rect class="fig-box" x="8" y="144" width="84" height="44" rx="3"/>
  <circle class="fig-line" cx="50" cy="166" r="10"/>
  <rect class="fig-box" x="108" y="144" width="84" height="44" rx="3"/>
<path class="fig-line" d="M150 156.1 L161 175.9 H139 z"/>
  <rect class="fig-box" x="208" y="144" width="84" height="44" rx="3"/>
<rect class="fig-line" x="240" y="156" width="20" height="20"/>
  <circle class="feedback-piece" cx="276" cy="166" r="7"/>
  <text class="fig-note" x="80" y="170" text-anchor="middle">?</text>
  <text class="fig-note" x="180" y="170" text-anchor="middle">?</text>
  <text class="fig-note" x="100" y="206" text-anchor="middle">right mat still unknown</text>
  <text class="fig-text feedback-score" x="250" y="206" text-anchor="middle">-1: wrong</text>
</svg>
```

```html figure=delayed
<svg viewBox="0 0 300 178" role="img" aria-label="Two timelines that start at the same place. The rat: one action, run, and the reward, sugar water, straight after it. Checkers: twelve moves in a row; the third is marked as the deciding move; the reward, a win, comes only after the twelfth, and a measured line from the deciding move to the win reads many moves later.">
  <style>.fig-text.delayed-reward { fill: var(--accent); }</style>
  <!-- The rat: the reward comes straight after the action. -->
  <text class="fig-text" x="8" y="14">rat</text>
  <path class="fig-line fig-focus" d="M52 20 V48"/>
  <text class="fig-note" x="52" y="60" text-anchor="middle">run</text>
  <rect class="fig-box fig-focus" x="60" y="24" width="88" height="20" rx="3"/>
  <text class="fig-note" x="104" y="38" text-anchor="middle">sugar water</text>
  <!-- Checkers: twelve moves, the third decides, the result comes after the last. -->
  <text class="fig-text" x="8" y="88">checkers</text>
  <g data-count="12">
    <path class="fig-line" d="M16 98 V118" data-item=""/>
    <path class="fig-line" d="M34 98 V118" data-item=""/>
    <path class="fig-line fig-focus" d="M52 94 V122" data-item=""/>
    <path class="fig-line" d="M70 98 V118" data-item=""/>
    <path class="fig-line" d="M88 98 V118" data-item=""/>
    <path class="fig-line" d="M106 98 V118" data-item=""/>
    <path class="fig-line" d="M124 98 V118" data-item=""/>
    <path class="fig-line" d="M142 98 V118" data-item=""/>
    <path class="fig-line" d="M160 98 V118" data-item=""/>
    <path class="fig-line" d="M178 98 V118" data-item=""/>
    <path class="fig-line" d="M196 98 V118" data-item=""/>
    <path class="fig-line" d="M214 98 V118" data-item=""/>
  </g>
  <text class="fig-note" x="52" y="136" text-anchor="middle">deciding move</text>
  <rect class="fig-box fig-focus" x="226" y="98" width="66" height="20" rx="3"/>
  <text class="fig-note" x="259" y="112" text-anchor="middle">win</text>
  <path class="fig-line" d="M52 154 H226 M52 150 V158 M226 150 V158"/>
  <text class="fig-text delayed-reward" x="139" y="170" text-anchor="middle">many moves later</text>
</svg>
```

```html figure=levels
<svg viewBox="0 0 300 160" role="img" aria-label="The same ten rows drawn three times. Supervised: all ten are labelled, shown as triangles and squares. Semi-supervised: only two are labelled, a triangle and a square, and the other eight are dots. Unsupervised: all ten are dots, with no labels.">
  <style>.levels-dot { fill: var(--muted); }</style>
  <text class="fig-note" x="8" y="16">supervised</text>
  <text class="fig-note" x="292" y="16" text-anchor="end">10 of 10 labelled</text>
  <g data-count="10">
    <path class="fig-line" data-item="" d="M20 30.15 L26.5 41.85 H13.5 z"/>
    <rect class="fig-line" data-item="" x="43.5" y="30.5" width="11" height="11"/>
    <path class="fig-line" data-item="" d="M78 30.15 L84.5 41.85 H71.5 z"/>
    <path class="fig-line" data-item="" d="M107 30.15 L113.5 41.85 H100.5 z"/>
    <rect class="fig-line" data-item="" x="130.5" y="30.5" width="11" height="11"/>
    <rect class="fig-line" data-item="" x="159.5" y="30.5" width="11" height="11"/>
    <path class="fig-line" data-item="" d="M194 30.15 L200.5 41.85 H187.5 z"/>
    <rect class="fig-line" data-item="" x="217.5" y="30.5" width="11" height="11"/>
    <path class="fig-line" data-item="" d="M252 30.15 L258.5 41.85 H245.5 z"/>
    <rect class="fig-line" data-item="" x="275.5" y="30.5" width="11" height="11"/>
  </g>
  <text class="fig-text" x="8" y="70">semi-supervised</text>
  <text class="fig-note" x="292" y="70" text-anchor="end">2 of 10 labelled</text>
  <g data-count="10">
    <circle class="levels-dot" cx="20" cy="90" r="4" data-item=""/>
    <circle class="levels-dot" cx="49" cy="90" r="4" data-item=""/>
    <path class="fig-line" data-item="" d="M78 84.15 L84.5 95.85 H71.5 z"/>
    <circle class="levels-dot" cx="107" cy="90" r="4" data-item=""/>
    <circle class="levels-dot" cx="136" cy="90" r="4" data-item=""/>
    <circle class="levels-dot" cx="165" cy="90" r="4" data-item=""/>
    <circle class="levels-dot" cx="194" cy="90" r="4" data-item=""/>
    <rect class="fig-line" data-item="" x="217.5" y="84.5" width="11" height="11"/>
    <circle class="levels-dot" cx="252" cy="90" r="4" data-item=""/>
    <circle class="levels-dot" cx="281" cy="90" r="4" data-item=""/>
  </g>
  <text class="fig-note" x="8" y="124">unsupervised</text>
  <text class="fig-note" x="292" y="124" text-anchor="end">0 of 10 labelled</text>
  <g data-count="10">
    <circle class="levels-dot" cx="20" cy="144" r="4" data-item=""/>
    <circle class="levels-dot" cx="49" cy="144" r="4" data-item=""/>
    <circle class="levels-dot" cx="78" cy="144" r="4" data-item=""/>
    <circle class="levels-dot" cx="107" cy="144" r="4" data-item=""/>
    <circle class="levels-dot" cx="136" cy="144" r="4" data-item=""/>
    <circle class="levels-dot" cx="165" cy="144" r="4" data-item=""/>
    <circle class="levels-dot" cx="194" cy="144" r="4" data-item=""/>
    <circle class="levels-dot" cx="223" cy="144" r="4" data-item=""/>
    <circle class="levels-dot" cx="252" cy="144" r="4" data-item=""/>
    <circle class="levels-dot" cx="281" cy="144" r="4" data-item=""/>
  </g>
</svg>
```

