## Figures

```html figure=marks
<svg viewBox="0 0 300 168" role="img" aria-label="A table of five students with Maths, Physics and Chemistry marks. Result known, to learn from: S1 72, 65, 80, pass; S2 30, 45, 38, fail; S3 55, 60, 48, pass. Result unknown, to answer: S4 68, 33, 70; S5 41, 52, 47, each with a question mark.">
  <style>.marks-ask { fill: var(--accent); fill-opacity: 0.16; stroke: var(--accent); }</style>
  <text class="fig-note" x="34" y="21" text-anchor="middle">Student</text>
  <text class="fig-note" x="83" y="21" text-anchor="middle">Maths</text>
  <text class="fig-note" x="133" y="21" text-anchor="middle">Physics</text>
  <text class="fig-note" x="195" y="21" text-anchor="middle">Chemistry</text>
  <text class="fig-note" x="261" y="21" text-anchor="middle">Result</text>
  <path class="fig-line" d="M8 26 H292"/>
  <text class="fig-note" x="8" y="40">result known: learn from these</text>
  <text class="fig-text" x="34" y="57" text-anchor="middle">S1</text>
  <text class="fig-text" x="83" y="57" text-anchor="middle">72</text>
  <text class="fig-text" x="133" y="57" text-anchor="middle">65</text>
  <text class="fig-text" x="195" y="57" text-anchor="middle">80</text>
  <text class="fig-text" x="261" y="57" text-anchor="middle">pass</text>
  <text class="fig-text" x="34" y="75" text-anchor="middle">S2</text>
  <text class="fig-text" x="83" y="75" text-anchor="middle">30</text>
  <text class="fig-text" x="133" y="75" text-anchor="middle">45</text>
  <text class="fig-text" x="195" y="75" text-anchor="middle">38</text>
  <text class="fig-text" x="261" y="75" text-anchor="middle">fail</text>
  <text class="fig-text" x="34" y="93" text-anchor="middle">S3</text>
  <text class="fig-text" x="83" y="93" text-anchor="middle">55</text>
  <text class="fig-text" x="133" y="93" text-anchor="middle">60</text>
  <text class="fig-text" x="195" y="93" text-anchor="middle">48</text>
  <text class="fig-text" x="261" y="93" text-anchor="middle">pass</text>
  <path class="fig-line" d="M8 102 H292"/>
  <text class="fig-note" x="8" y="120">result unknown: answer these</text>
  <text class="fig-text" x="34" y="137" text-anchor="middle">S4</text>
  <text class="fig-text" x="83" y="137" text-anchor="middle">68</text>
  <text class="fig-text" x="133" y="137" text-anchor="middle">33</text>
  <text class="fig-text" x="195" y="137" text-anchor="middle">70</text>
  <rect class="marks-ask" x="242" y="126" width="38" height="14" rx="3"/>
  <text class="fig-text" x="261" y="137" text-anchor="middle">?</text>
  <text class="fig-text" x="34" y="155" text-anchor="middle">S5</text>
  <text class="fig-text" x="83" y="155" text-anchor="middle">41</text>
  <text class="fig-text" x="133" y="155" text-anchor="middle">52</text>
  <text class="fig-text" x="195" y="155" text-anchor="middle">47</text>
  <rect class="marks-ask" x="242" y="144" width="38" height="14" rx="3"/>
  <text class="fig-text" x="261" y="155" text-anchor="middle">?</text>
</svg>
```

```html figure=rules
<svg viewBox="0 0 300 390" role="img" aria-label="The average rule and the school's rule. Two plots of students by average mark across, from 30, and lowest mark up, from 25, with a line at average 50 and, to its right, a line at lowest mark 35. Both rules fail everyone left of 50 and pass everyone above 35 on the right; in the strip below 35 on the right only the average rule passes, so the rules disagree. Top: S1 and S3 passed and S2 failed, so both rules fit them; S4, result unknown, sits in the strip. Bottom: S6, average 65 and lowest mark 30, failed and sits in the strip, so the average rule is wrong on S6.">
  <style>.rules-strip { fill: var(--muted); fill-opacity: 0.1; } .rules-mark { fill: var(--muted); } .rules-dot { fill: var(--muted); } .rules-focus { fill: var(--accent); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">average rule and school's rule</text>
  <text class="fig-note" x="8" y="34">lowest mark</text>
  <text class="fig-note" x="292" y="34" text-anchor="end">S1 to S3 known</text>
  <rect class="rules-strip" x="140" y="150.9" width="150" height="31.1"/>
  <path class="fig-line" d="M40 42 V182 H290"/>
  <path class="fig-line" d="M140 42 V182 M140 150.9 H290"/>
  <text class="fig-note" x="36" y="154.9" text-anchor="end">35</text>
  <text class="fig-note" x="140" y="196" text-anchor="middle">50</text>
  <text class="fig-note" x="36" y="186" text-anchor="end">25</text>
  <text class="fig-note" x="42" y="196">30</text>
  <text class="fig-note" x="292" y="196" text-anchor="end">average mark</text>
  <text class="fig-note" x="48" y="56">both fail</text>
  <text class="fig-note" x="148" y="56">both pass</text>
  <text class="fig-text" x="286" y="173" text-anchor="end">rules disagree</text>
  <path class="rules-mark" d="M251.7 53.1 L256.2 61.1 L247.2 61.1 z"/>
  <text class="fig-note" x="259.7" y="61.6">S1</text>
  <rect class="rules-mark" x="74.3" y="162.4" width="8" height="8"/>
  <text class="fig-note" x="86.3" y="170.4">S2</text>
  <path class="rules-mark" d="M161.7 105.9 L166.2 113.9 L157.2 113.9 z"/>
  <text class="fig-note" x="169.7" y="114.4">S3</text>
  <circle class="rules-dot rules-focus" cx="175" cy="157.1" r="3.5"/>
  <text class="fig-text" x="169" y="173" text-anchor="end">S4</text>
  <text class="fig-note" x="8" y="222">lowest mark</text>
  <text class="fig-note" x="292" y="222" text-anchor="end">S6 added</text>
  <rect class="rules-strip" x="140" y="338.9" width="150" height="31.1"/>
  <path class="fig-line" d="M40 230 V370 H290"/>
  <path class="fig-line" d="M140 230 V370 M140 338.9 H290"/>
  <text class="fig-note" x="36" y="342.9" text-anchor="end">35</text>
  <text class="fig-note" x="140" y="384" text-anchor="middle">50</text>
  <text class="fig-note" x="36" y="374" text-anchor="end">25</text>
  <text class="fig-note" x="42" y="384">30</text>
  <text class="fig-note" x="292" y="384" text-anchor="end">average mark</text>
  <path class="rules-mark" d="M251.7 241.1 L256.2 249.1 L247.2 249.1 z"/>
  <text class="fig-note" x="259.7" y="249.6">S1</text>
  <rect class="rules-mark" x="74.3" y="350.4" width="8" height="8"/>
  <text class="fig-note" x="86.3" y="358.4">S2</text>
  <path class="rules-mark" d="M161.7 293.9 L166.2 301.9 L157.2 301.9 z"/>
  <text class="fig-note" x="169.7" y="302.4">S3</text>
  <circle class="rules-dot" cx="175" cy="345.1" r="3.5"/>
  <text class="fig-text" x="169" y="361" text-anchor="end">S4</text>
  <rect class="rules-mark rules-focus" x="211" y="350.4" width="8" height="8"/>
  <text class="fig-text" x="223" y="358.4">S6</text>
</svg>
```

```html figure=inout
<svg viewBox="0 0 300 222" role="img" aria-label="Two diagrams. Ordinary programming: data and a program, rules a person wrote, go into the computer, and output comes out. Machine learning: data and the output, the known answers, go into the computer, which trains, and a program, the model, comes out.">
  <defs>
    <marker id="inout-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <text class="fig-note" x="8" y="14">Ordinary programming</text>
  <rect class="fig-box" x="8" y="24" width="76" height="26" rx="4"/>
  <text class="fig-note" x="46" y="41" text-anchor="middle">Data</text>
  <rect class="fig-box" x="8" y="60" width="76" height="26" rx="4"/>
  <text class="fig-note" x="46" y="77" text-anchor="middle">Program</text>
  <rect class="fig-box" x="112" y="37" width="76" height="36" rx="4"/>
  <text class="fig-note" x="150" y="59" text-anchor="middle">Computer</text>
  <rect class="fig-box" x="216" y="42" width="76" height="26" rx="4"/>
  <text class="fig-note" x="254" y="59" text-anchor="middle">Output</text>
  <text class="fig-note" x="8" y="100">rules a person wrote</text>
  <path class="fig-line" d="M84 37 L111 48" marker-end="url(#inout-arrow)"/>
  <path class="fig-line" d="M84 73 L111 62" marker-end="url(#inout-arrow)"/>
  <path class="fig-line" d="M188 55 H215" marker-end="url(#inout-arrow)"/>
  <text class="fig-note" x="8" y="130">Machine learning</text>
  <rect class="fig-box" x="8" y="140" width="76" height="26" rx="4"/>
  <text class="fig-text" x="46" y="157" text-anchor="middle">Data</text>
  <rect class="fig-box" x="8" y="176" width="76" height="26" rx="4"/>
  <text class="fig-text" x="46" y="193" text-anchor="middle">Output</text>
  <rect class="fig-box" x="112" y="153" width="76" height="36" rx="4"/>
  <text class="fig-text" x="150" y="175" text-anchor="middle">Computer</text>
  <rect class="fig-box fig-focus" x="216" y="158" width="76" height="26" rx="4"/>
  <text class="fig-text" x="254" y="175" text-anchor="middle">Program</text>
  <text class="fig-note" x="254" y="200" text-anchor="middle">the model</text>
  <text class="fig-note" x="8" y="216">known answers</text>
  <text class="fig-note" x="150" y="204" text-anchor="middle">training</text>
  <path class="fig-line" d="M84 153 L111 164" marker-end="url(#inout-arrow)"/>
  <path class="fig-line" d="M84 189 L111 178" marker-end="url(#inout-arrow)"/>
  <path class="fig-line fig-focus" d="M188 171 H215" marker-end="url(#inout-arrow)"/>
</svg>
```

```html figure=work
<svg viewBox="0 0 300 218" role="img" aria-label="Seven steps of a machine learning project, top to bottom: 1 decide the task, 2 collect and label data, 3 prepare the data, 4 choose a model, 5 find the rule, 6 check the results, 7 review flagged cases. A bracket marks step 5 as the computer's; the others are done by people. Steps 3 and 6 are marked code.">
  <style>.fig-box.work-on { fill: var(--accent); fill-opacity: 0.14; }</style>
  <rect class="fig-box" x="8" y="8" width="172" height="22" rx="4"/>
  <text class="fig-note" x="16" y="23">1 decide the task</text>
  <rect class="fig-box" x="8" y="38" width="172" height="22" rx="4"/>
  <text class="fig-note" x="16" y="53">2 collect, label data</text>
  <rect class="fig-box" x="8" y="68" width="172" height="22" rx="4"/>
  <text class="fig-note" x="16" y="83">3 prepare the data</text>
  <text class="fig-note" x="188" y="83">code</text>
  <rect class="fig-box" x="8" y="98" width="172" height="22" rx="4"/>
  <text class="fig-note" x="16" y="113">4 choose a model</text>
  <rect class="fig-box fig-focus work-on" x="8" y="128" width="172" height="22" rx="4"/>
  <text class="fig-text" x="16" y="143">5 find the rule</text>
  <rect class="fig-box" x="8" y="158" width="172" height="22" rx="4"/>
  <text class="fig-note" x="16" y="173">6 check the results</text>
  <text class="fig-note" x="188" y="173">code</text>
  <rect class="fig-box" x="8" y="188" width="172" height="22" rx="4"/>
  <text class="fig-note" x="16" y="203">7 review flagged cases</text>
  <path class="fig-line" d="M222 10 H226 V118 H222"/>
  <text class="fig-note" x="232" y="68">people</text>
  <path class="fig-line fig-focus" d="M222 130 H226 V148 H222"/>
  <text class="fig-text" x="232" y="143">computer</text>
  <path class="fig-line" d="M222 160 H226 V208 H222"/>
  <text class="fig-note" x="232" y="188">people</text>
</svg>
```

```html figure=tpe
<svg viewBox="0 0 300 218" role="img" aria-label="The student problem in three parts. T, task, what the system must do: a new student goes into the model and pass or fail comes out. P, performance, how results are scored: a bar of 200 kept-apart students with 184 right and 16 wrong, 92 percent. E, experience, the data it learns from: the model is learned from a table of past students.">
  <style>.tpe-right { fill: var(--accent); }</style>
  <defs>
    <marker id="tpe-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <text class="fig-text" x="8" y="14">T: task</text>
  <text class="fig-note" x="110" y="14">what the system must do</text>
  <rect class="fig-box" x="8" y="24" width="85" height="28" rx="4"/>
  <text class="fig-note" x="50.5" y="42" text-anchor="middle">new student</text>
  <rect class="fig-box" x="119" y="24" width="56" height="28" rx="4"/>
  <text class="fig-note" x="147" y="42" text-anchor="middle">model</text>
  <rect class="fig-box" x="201" y="24" width="91" height="28" rx="4"/>
  <text class="fig-note" x="246.5" y="42" text-anchor="middle">pass or fail</text>
  <path class="fig-line" d="M93 38 H118" marker-end="url(#tpe-arrow)"/>
  <path class="fig-line" d="M175 38 H200" marker-end="url(#tpe-arrow)"/>
  <text class="fig-text" x="8" y="80">P: performance</text>
  <text class="fig-note" x="110" y="80">how results are scored</text>
  <rect class="tpe-right" x="8" y="90" width="184" height="16" data-value="184" data-dim="w"/>
  <rect class="fig-line" x="8" y="90" width="200" height="16" data-value="200" data-dim="w"/>
  <text class="fig-text" x="216" y="102">92 percent</text>
  <text class="fig-note" x="8" y="122">184 right</text>
  <text class="fig-note" x="208" y="122" text-anchor="end">16 wrong</text>
  <text class="fig-text" x="8" y="150">E: experience</text>
  <text class="fig-note" x="110" y="150">the data it learns from</text>
  <rect class="fig-box" x="8" y="160" width="85" height="36" rx="4"/>
  <path class="fig-line" d="M29.2 160 V196 M50.5 160 V196 M71.8 160 V196 M8 172 H93 M8 184 H93"/>
  <text class="fig-note" x="8" y="210">past students</text>
  <rect class="fig-box" x="119" y="164" width="56" height="28" rx="4"/>
  <text class="fig-note" x="147" y="182" text-anchor="middle">model</text>
  <path class="fig-line" d="M93 178 H118" marker-end="url(#tpe-arrow)"/>
</svg>
```

```html figure=fields
<svg viewBox="0 0 300 200" role="img" aria-label="Three boxes. Artificial intelligence is a large box holding a route search. Machine learning is a box inside it holding a spam filter. Data science is a dashed box that overlaps machine learning, where a model of who cancels a subscription sits, and reaches outside artificial intelligence, where a sales report sits.">
  <style>.fields-ds { stroke-dasharray: 5 3; }</style>
  <rect class="fig-line" x="8" y="8" width="188" height="184" rx="6"/>
  <rect class="fig-line fig-focus" x="36" y="76" width="154" height="112" rx="6"/>
  <rect class="fig-line fields-ds" x="100" y="88" width="192" height="80" rx="6"/>
  <text class="fig-text" x="16" y="26">Artificial</text>
  <text class="fig-text" x="16" y="40">intelligence</text>
  <text class="fig-note" x="16" y="62">route search</text>
  <text class="fig-text" x="204" y="104">Data science</text>
  <text class="fig-note" x="204" y="140">sales report</text>
  <text class="fig-note" x="108" y="132">who cancels</text>
  <text class="fig-note" x="44" y="112">spam</text>
  <text class="fig-note" x="44" y="126">filter</text>
  <text class="fig-text" x="44" y="182">Machine learning</text>
</svg>
```

```html figure=dataset
<svg viewBox="0 0 300 182" role="img" aria-label="The student table with columns Student, Maths, Physics, Chemistry and Result, and rows S1 to S5; S4 and S5 have a question mark as their result. A bracket over the three mark columns reads features, X. A bracket over the Result column reads label, Y. The last row is outlined and marked sample, one row. A note says the Student column only names the row.">
  <style>.dataset-label { fill: var(--accent); fill-opacity: 0.12; }</style>
  <text class="fig-text" x="145" y="14" text-anchor="middle">features (X)</text>
  <text class="fig-text" x="261" y="14" text-anchor="middle">label (Y)</text>
  <path class="fig-line" d="M62 28 V21 H228 V28"/>
  <path class="fig-line fig-focus" d="M232 28 V21 H290 V28"/>
  <rect class="fig-box" x="8" y="32" width="284" height="108"/>
  <path class="fig-line" d="M8 50 H292 M8 68 H292 M8 86 H292 M8 104 H292 M8 122 H292 M60 32 V140 M106 32 V140 M160 32 V140 M230 32 V140"/>
  <rect class="dataset-label" x="231" y="33" width="60" height="106"/>
  <text class="fig-note" x="34" y="45" text-anchor="middle">Student</text>
  <text class="fig-note" x="83" y="45" text-anchor="middle">Maths</text>
  <text class="fig-note" x="133" y="45" text-anchor="middle">Physics</text>
  <text class="fig-note" x="195" y="45" text-anchor="middle">Chemistry</text>
  <text class="fig-text" x="261" y="45" text-anchor="middle">Result</text>
  <text class="fig-note" x="34" y="63" text-anchor="middle">S1</text>
  <text class="fig-text" x="83" y="63" text-anchor="middle">72</text>
  <text class="fig-text" x="133" y="63" text-anchor="middle">65</text>
  <text class="fig-text" x="195" y="63" text-anchor="middle">80</text>
  <text class="fig-text" x="261" y="63" text-anchor="middle">pass</text>
  <text class="fig-note" x="34" y="81" text-anchor="middle">S2</text>
  <text class="fig-text" x="83" y="81" text-anchor="middle">30</text>
  <text class="fig-text" x="133" y="81" text-anchor="middle">45</text>
  <text class="fig-text" x="195" y="81" text-anchor="middle">38</text>
  <text class="fig-text" x="261" y="81" text-anchor="middle">fail</text>
  <text class="fig-note" x="34" y="99" text-anchor="middle">S3</text>
  <text class="fig-text" x="83" y="99" text-anchor="middle">55</text>
  <text class="fig-text" x="133" y="99" text-anchor="middle">60</text>
  <text class="fig-text" x="195" y="99" text-anchor="middle">48</text>
  <text class="fig-text" x="261" y="99" text-anchor="middle">pass</text>
  <text class="fig-note" x="34" y="117" text-anchor="middle">S4</text>
  <text class="fig-text" x="83" y="117" text-anchor="middle">68</text>
  <text class="fig-text" x="133" y="117" text-anchor="middle">33</text>
  <text class="fig-text" x="195" y="117" text-anchor="middle">70</text>
  <text class="fig-text" x="261" y="117" text-anchor="middle">?</text>
  <text class="fig-note" x="34" y="135" text-anchor="middle">S5</text>
  <text class="fig-text" x="83" y="135" text-anchor="middle">41</text>
  <text class="fig-text" x="133" y="135" text-anchor="middle">52</text>
  <text class="fig-text" x="195" y="135" text-anchor="middle">47</text>
  <text class="fig-text" x="261" y="135" text-anchor="middle">?</text>
  <rect class="fig-line" x="6" y="120" width="288" height="22" rx="3"/>
  <text class="fig-text" x="8" y="158">sample: one row</text>
  <text class="fig-note" x="8" y="174">Student only names the row</text>
</svg>
```

```html figure=basket
<svg viewBox="0 0 300 198" role="img" aria-label="Top: three baskets as the till records them, lists of different lengths: T1 bread, eggs; T2 milk; T3 eggs, butter. An arrow leads down to a table with one row per basket and one column per item, Bread, Milk, Eggs and Butter: T1 is 1, 0, 1, 0; T2 is 0, 1, 0, 0; T3 is 0, 0, 1, 1. The header row of item columns is outlined: the same columns in every row.">
  <defs>
    <marker id="basket-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <text class="fig-note" x="8" y="14">as the till records them</text>
  <text class="fig-note" x="8" y="32">T1</text>
  <text class="fig-note" x="32" y="32">bread, eggs</text>
  <text class="fig-note" x="8" y="48">T2</text>
  <text class="fig-note" x="32" y="48">milk</text>
  <text class="fig-note" x="8" y="64">T3</text>
  <text class="fig-note" x="32" y="64">eggs, butter</text>
  <path class="fig-line" d="M30 74 V97" marker-end="url(#basket-arrow)"/>
  <rect class="fig-box" x="8" y="100" width="284" height="72"/>
  <path class="fig-line" d="M8 118 H292 M8 136 H292 M8 154 H292 M52 100 V172 M112 100 V172 M172 100 V172 M232 100 V172"/>
  <rect class="fig-line fig-focus" x="53" y="101" width="238" height="16" rx="2"/>
  <text class="fig-text" x="82" y="113" text-anchor="middle">Bread</text>
  <text class="fig-text" x="142" y="113" text-anchor="middle">Milk</text>
  <text class="fig-text" x="202" y="113" text-anchor="middle">Eggs</text>
  <text class="fig-text" x="262" y="113" text-anchor="middle">Butter</text>
  <text class="fig-note" x="30" y="131" text-anchor="middle">T1</text>
  <text class="fig-text" x="82" y="131" text-anchor="middle">1</text>
  <text class="fig-note" x="142" y="131" text-anchor="middle">0</text>
  <text class="fig-text" x="202" y="131" text-anchor="middle">1</text>
  <text class="fig-note" x="262" y="131" text-anchor="middle">0</text>
  <text class="fig-note" x="30" y="149" text-anchor="middle">T2</text>
  <text class="fig-note" x="82" y="149" text-anchor="middle">0</text>
  <text class="fig-text" x="142" y="149" text-anchor="middle">1</text>
  <text class="fig-note" x="202" y="149" text-anchor="middle">0</text>
  <text class="fig-note" x="262" y="149" text-anchor="middle">0</text>
  <text class="fig-note" x="30" y="167" text-anchor="middle">T3</text>
  <text class="fig-note" x="82" y="167" text-anchor="middle">0</text>
  <text class="fig-note" x="142" y="167" text-anchor="middle">0</text>
  <text class="fig-text" x="202" y="167" text-anchor="middle">1</text>
  <text class="fig-text" x="262" y="167" text-anchor="middle">1</text>
  <text class="fig-note" x="8" y="190">the same columns in every row</text>
</svg>
```

```html figure=shape
<svg viewBox="0 0 300 232" role="img" aria-label="Two curves of how often each value comes up. Top, normal, bell-shaped: highest at the average in the middle, falling evenly to few values at both ends. Bottom, lopsided, like incomes: highest near the low end, with a long tail of few large values to the right.">
  <style>.shape-mean { stroke-dasharray: 4 3; } .shape-other { stroke-width: 1.5; }</style>
  <text class="fig-note" x="8" y="14">normal: bell-shaped</text>
  <text class="fig-note" x="292" y="14" text-anchor="end">height: how often</text>
  <path class="fig-line fig-focus" d="M20 92 L25 91.9 L30 91.9 L35 91.8 L40 91.7 L45 91.5 L50 91.2 L55 90.7 L60 90.1 L65 89.3 L70 88.1 L75 86.6 L80 84.6 L85 82 L90 78.9 L95 75.2 L100 71 L105 66.2 L110 61 L115 55.5 L120 50 L125 44.7 L130 39.9 L135 35.7 L140 32.6 L145 30.7 L150 30 L155 30.7 L160 32.6 L165 35.7 L170 39.9 L175 44.7 L180 50 L185 55.5 L190 61 L195 66.2 L200 71 L205 75.2 L210 78.9 L215 82 L220 84.6 L225 86.6 L230 88.1 L235 89.3 L240 90.1 L245 90.7 L250 91.2 L255 91.5 L260 91.7 L265 91.8 L270 91.9 L275 91.9 L280 92"/>
  <path class="fig-line" d="M20 92 H280"/>
  <path class="fig-line shape-mean" d="M150 92 V30"/>
  <text class="fig-text" x="150" y="106" text-anchor="middle">average</text>
  <text class="fig-note" x="36" y="84">few</text>
  <text class="fig-note" x="264" y="84" text-anchor="end">few</text>
  <text class="fig-note" x="280" y="106" text-anchor="end">value</text>
  <text class="fig-note" x="8" y="132">lopsided, like incomes</text>
  <path class="fig-line shape-other" d="M20 210 L25 209.9 L30 207.5 L35 198.8 L40 185.3 L45 171.2 L50 159.7 L55 152.2 L60 148.5 L65 148 L70 149.8 L75 153.2 L80 157.5 L85 162.2 L90 166.9 L95 171.5 L100 175.9 L105 179.9 L110 183.6 L115 186.8 L120 189.7 L125 192.3 L130 194.6 L135 196.5 L140 198.3 L145 199.8 L150 201.1 L155 202.2 L160 203.2 L165 204.1 L170 204.8 L175 205.5 L180 206 L185 206.5 L190 206.9 L195 207.3 L200 207.6 L205 207.9 L210 208.2 L215 208.4 L220 208.6 L225 208.7 L230 208.9 L235 209 L240 209.1 L245 209.2 L250 209.3 L255 209.4 L260 209.5 L265 209.5 L270 209.6 L275 209.6 L280 209.7"/>
  <path class="fig-line" d="M20 210 H280"/>
  <text class="fig-note" x="280" y="224" text-anchor="end">value</text>
</svg>
```

```html figure=order
<svg viewBox="0 0 300 84" role="img" aria-label="A bar for the whole time of a machine learning project. Preparing the data fills 60 to 70 percent of it: solid to 60 percent and fainter from 60 to 70, because the edge is not exact. A bracket spans the preparing part. The rest of the bar is the rest of the project.">
  <style>.order-data { fill: var(--accent); } .order-maybe { fill: var(--accent); fill-opacity: 0.35; }</style>
  <text class="fig-note" x="192.6" y="14" text-anchor="middle">the edge is not exact</text>
  <rect class="order-data" x="8" y="22" width="170.4" height="18"/>
  <rect class="order-maybe" x="178.4" y="22" width="28.4" height="18"/>
  <rect class="fig-line" x="8" y="22" width="284" height="18"/>
  <path class="fig-line" d="M8 44 V48 H192.6 V44"/>
  <text class="fig-text" x="8" y="62">preparing data</text>
  <text class="fig-note" x="292" y="62" text-anchor="end">the rest</text>
  <text class="fig-note" x="8" y="76">60 to 70 percent of the time</text>
</svg>
```
