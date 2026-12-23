## Figures

```html figure=stages
<svg viewBox="0 0 300 296" role="img" aria-label="A flow of six boxes from top to bottom: raw data, as collected, flows to data engineering (aggregate, clean, outliers, sample, scale), which gives prepared data of good quality, which flows to feature engineering (construct, select, bin, encode), which gives engineered features fit for the model, which flow to the model. The two jobs are tinted and outlined in the accent.">
  <style>.fig-box.stages-job { fill: var(--accent); fill-opacity: 0.12; }</style>
  <defs><marker id="stages-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" x="8" y="8" width="144" height="30" rx="3" id="stages-b0"/>
  <text class="fig-text" x="80" y="27" text-anchor="middle">Raw data</text>
  <text class="fig-note" x="164" y="27">as collected</text>
  <path class="fig-line" d="M80 38 V58" marker-end="url(#stages-arrow)" data-to="stages-b1"/>
  <rect class="fig-box fig-focus stages-job" x="8" y="58" width="144" height="30" rx="3" id="stages-b1"/>
  <text class="fig-text" x="80" y="77" text-anchor="middle">Data engineering</text>
  <text class="fig-note" x="164" y="63">aggregate, clean,</text>
  <text class="fig-note" x="164" y="77">outliers, sample,</text>
  <text class="fig-note" x="164" y="91">scale</text>
  <path class="fig-line" d="M80 88 V108" marker-end="url(#stages-arrow)" data-to="stages-b2"/>
  <rect class="fig-box" x="8" y="108" width="144" height="30" rx="3" id="stages-b2"/>
  <text class="fig-text" x="80" y="127" text-anchor="middle">Prepared data</text>
  <text class="fig-note" x="164" y="127">good quality</text>
  <path class="fig-line" d="M80 138 V158" marker-end="url(#stages-arrow)" data-to="stages-b3"/>
  <rect class="fig-box fig-focus stages-job" x="8" y="158" width="144" height="30" rx="3" id="stages-b3"/>
  <text class="fig-text" x="80" y="177" text-anchor="middle">Feature engineering</text>
  <text class="fig-note" x="164" y="170">construct, select,</text>
  <text class="fig-note" x="164" y="184">bin, encode</text>
  <path class="fig-line" d="M80 188 V208" marker-end="url(#stages-arrow)" data-to="stages-b4"/>
  <rect class="fig-box" x="8" y="208" width="144" height="30" rx="3" id="stages-b4"/>
  <text class="fig-text" x="80" y="227" text-anchor="middle">Engineered features</text>
  <text class="fig-note" x="164" y="227">fit for the model</text>
  <path class="fig-line" d="M80 238 V258" marker-end="url(#stages-arrow)" data-to="stages-b5"/>
  <rect class="fig-box" x="8" y="258" width="144" height="30" rx="3" id="stages-b5"/>
  <text class="fig-text" x="80" y="277" text-anchor="middle">Model</text>
</svg>
```

```html figure=rowscols
<svg viewBox="0 0 300 266" role="img" aria-label="Two panels with the same patient table of id, age, weight and height. Data engineering: patient P2's missing weight is filled with 76, and a duplicate row for P3 is struck out. Feature engineering: the three remaining rows are unchanged and a new column, BMI, is added: 22.9, 29.0 and 25.3, built from weight and height, which are greyed.">
  <style>.fig-text.rowscols-new { fill: var(--accent); } .rowscols-cell, .rowscols-col { fill: var(--accent); fill-opacity: 0.1; }</style>
  <rect class="fig-box" x="0.5" y="0.5" width="299" height="124" rx="3"/>
  <path class="fig-line fig-focus" d="M20 112 H214" data-strike/>
  <rect class="fig-line fig-focus rowscols-cell" x="126" y="67" width="36" height="18" rx="3"/>
  <text class="fig-text" x="10" y="18">Data engineering: rows, cells</text>
  <text class="fig-note" x="40" y="40" text-anchor="middle">id</text>
  <text class="fig-note" x="92" y="40" text-anchor="middle">age</text>
  <text class="fig-note" x="144" y="40" text-anchor="middle">weight</text>
  <text class="fig-note" x="196" y="40" text-anchor="middle">height</text>
  <path class="fig-line" d="M16 46 H216"/>
  <text class="fig-text" x="40" y="62" text-anchor="middle">P1</text>
  <text class="fig-text" x="92" y="62" text-anchor="middle">34</text>
  <text class="fig-text" x="144" y="62" text-anchor="middle">70</text>
  <text class="fig-text" x="196" y="62" text-anchor="middle">1.75</text>
  <text class="fig-text" x="40" y="80" text-anchor="middle">P2</text>
  <text class="fig-text" x="92" y="80" text-anchor="middle">51</text>
  <text class="fig-text rowscols-new" x="144" y="80" text-anchor="middle">76</text>
  <text class="fig-text" x="196" y="80" text-anchor="middle">1.62</text>
  <text class="fig-text" x="40" y="98" text-anchor="middle">P3</text>
  <text class="fig-text" x="92" y="98" text-anchor="middle">28</text>
  <text class="fig-text" x="144" y="98" text-anchor="middle">82</text>
  <text class="fig-text" x="196" y="98" text-anchor="middle">1.80</text>
  <text class="fig-note" x="40" y="116" text-anchor="middle">P3</text>
  <text class="fig-note" x="92" y="116" text-anchor="middle">28</text>
  <text class="fig-note" x="144" y="116" text-anchor="middle">82</text>
  <text class="fig-note" x="196" y="116" text-anchor="middle">1.80</text>
  <text class="fig-note" x="226" y="80">gap filled</text>
  <text class="fig-note" x="226" y="116">duplicate</text>
  <rect class="fig-box" x="0.5" y="132.5" width="299" height="124" rx="3"/>
  <rect class="fig-line fig-focus rowscols-col" x="232" y="160" width="48" height="80" rx="3"/>
  <text class="fig-text" x="10" y="150">Feature engineering: columns</text>
  <text class="fig-note" x="40" y="172" text-anchor="middle">id</text>
  <text class="fig-note" x="92" y="172" text-anchor="middle">age</text>
  <text class="fig-note" x="144" y="172" text-anchor="middle">weight</text>
  <text class="fig-note" x="196" y="172" text-anchor="middle">height</text>
  <text class="fig-text rowscols-new" x="256" y="172" text-anchor="middle">BMI</text>
  <path class="fig-line" d="M16 178 H284"/>
  <text class="fig-text" x="40" y="194" text-anchor="middle">P1</text>
  <text class="fig-text" x="92" y="194" text-anchor="middle">34</text>
  <text class="fig-note" x="144" y="194" text-anchor="middle">70</text>
  <text class="fig-note" x="196" y="194" text-anchor="middle">1.75</text>
  <text class="fig-text rowscols-new" x="256" y="194" text-anchor="middle">22.9</text>
  <text class="fig-text" x="40" y="212" text-anchor="middle">P2</text>
  <text class="fig-text" x="92" y="212" text-anchor="middle">51</text>
  <text class="fig-note" x="144" y="212" text-anchor="middle">76</text>
  <text class="fig-note" x="196" y="212" text-anchor="middle">1.62</text>
  <text class="fig-text rowscols-new" x="256" y="212" text-anchor="middle">29.0</text>
  <text class="fig-text" x="40" y="230" text-anchor="middle">P3</text>
  <text class="fig-text" x="92" y="230" text-anchor="middle">28</text>
  <text class="fig-note" x="144" y="230" text-anchor="middle">82</text>
  <text class="fig-note" x="196" y="230" text-anchor="middle">1.80</text>
  <text class="fig-text rowscols-new" x="256" y="230" text-anchor="middle">25.3</text>
  <text class="fig-note" x="16" y="250">same rows, one more column</text>
</svg>
```

```html figure=case
<svg viewBox="0 0 300 267" role="img" aria-label="The student table's columns in three boxes. Not about marks, all struck out: Name, Gender, Organisation, JobTitle, NatureOfJob, EntranceScore, PreviousDegree, Batch, Section. Same fact twice, both struck out: Age and DateOfBirth. Kept, course marks: IDS, MFML, ACI, ML, NLP. An arrow leads from the marks to a new column, CGPA, built from them.">
  <style>.fig-box.case-new { fill: var(--accent); fill-opacity: 0.12; }</style>
  <defs><marker id="case-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" x="8" y="8" width="284" height="91" rx="3"/>
  <path class="fig-line" d="M17 85 H65.2" data-strike/>
  <path class="fig-line" d="M17 70 H104.8 M116 70 H210.4" data-strike/>
  <path class="fig-line" d="M17 55 H71.8 M83 55 H157.6 M168.8 55 H203.8" data-strike/>
  <path class="fig-line" d="M17 40 H45.4 M56.6 40 H98.2 M109.4 40 H190.6" data-strike/>
  <text class="fig-text" x="18" y="26">Not about marks</text>
  <text class="fig-note" x="18" y="44" xml:space="preserve">Name  Gender  Organisation</text>
  <text class="fig-note" x="18" y="59" xml:space="preserve">JobTitle  NatureOfJob  Batch</text>
  <text class="fig-note" x="18" y="74" xml:space="preserve">EntranceScore  PreviousDegree</text>
  <text class="fig-note" x="18" y="89" xml:space="preserve">Section</text>
  <rect class="fig-box" x="8" y="107" width="284" height="46" rx="3"/>
  <path class="fig-line" d="M17 139 H38.8 M50 139 H124.6" data-strike/>
  <text class="fig-text" x="18" y="125">Same fact twice</text>
  <text class="fig-note" x="18" y="143" xml:space="preserve">Age  DateOfBirth</text>
  <rect class="fig-box" x="8" y="161" width="284" height="46" rx="3" id="case-kept"/>
  <text class="fig-text" x="18" y="179">Kept: marks</text>
  <text class="fig-text" x="18" y="197" xml:space="preserve">IDS  MFML  ACI  ML  NLP</text>
  <path class="fig-line" d="M78 207 V229" marker-end="url(#case-arrow)" data-to="case-new"/>
  <rect class="fig-box fig-focus case-new" x="8" y="229" width="140" height="30" rx="3" id="case-new"/>
  <text class="fig-text" x="78" y="248" text-anchor="middle">CGPA</text>
  <text class="fig-note" x="160" y="248">built from marks</text>
</svg>
```

```html figure=construct
<svg viewBox="0 0 300 224" role="img" aria-label="Three rows of inputs, each becoming one new number. Weight 70 kg and height 1.75 m give BMI 22.9, since 70 divided by 1.75 times 1.75 is 22.9. HDL 50 and LDL 100 give a ratio of 0.5. Grade points 8, 7, 6, 9 and 5 in IDS, MFML, ACI, ML and NLP give a CGPA of 7.0, their average.">
  <style>.fig-box.construct-new { fill: var(--accent); fill-opacity: 0.12; } .fig-text.construct-name { fill: var(--accent); }</style>
  <defs><marker id="construct-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="41" y="18" text-anchor="middle">weight</text>
  <rect class="fig-box" x="8" y="24" width="66" height="22" rx="3"/>
  <text class="fig-text" x="41" y="39" text-anchor="middle">70</text>
  <text class="fig-note" x="111" y="18" text-anchor="middle">height</text>
  <rect class="fig-box" x="78" y="24" width="66" height="22" rx="3"/>
  <text class="fig-text" x="111" y="39" text-anchor="middle">1.75</text>
  <path class="fig-line" d="M148 35 H202" marker-end="url(#construct-arrow)" data-to="construct-r0"/>
  <text class="fig-text construct-name" x="248" y="18" text-anchor="middle">BMI</text>
  <rect class="fig-box fig-focus construct-new" x="202" y="24" width="90" height="22" rx="3" id="construct-r0"/>
  <text class="fig-text" x="247" y="39" text-anchor="middle">22.9</text>
  <text class="fig-note" x="8" y="64">70 kg / 1.75 m / 1.75 m = 22.9</text>
  <text class="fig-note" x="41" y="94" text-anchor="middle">HDL</text>
  <rect class="fig-box" x="8" y="100" width="66" height="22" rx="3"/>
  <text class="fig-text" x="41" y="115" text-anchor="middle">50</text>
  <text class="fig-note" x="111" y="94" text-anchor="middle">LDL</text>
  <rect class="fig-box" x="78" y="100" width="66" height="22" rx="3"/>
  <text class="fig-text" x="111" y="115" text-anchor="middle">100</text>
  <path class="fig-line" d="M148 111 H202" marker-end="url(#construct-arrow)" data-to="construct-r1"/>
  <text class="fig-text construct-name" x="248" y="94" text-anchor="middle">ratio</text>
  <rect class="fig-box fig-focus construct-new" x="202" y="100" width="90" height="22" rx="3" id="construct-r1"/>
  <text class="fig-text" x="247" y="115" text-anchor="middle">0.5</text>
  <text class="fig-note" x="24" y="170" text-anchor="middle">IDS</text>
  <rect class="fig-box" x="8" y="176" width="32" height="22" rx="3"/>
  <text class="fig-text" x="24" y="191" text-anchor="middle">8</text>
  <text class="fig-note" x="58" y="170" text-anchor="middle">MFML</text>
  <rect class="fig-box" x="42" y="176" width="32" height="22" rx="3"/>
  <text class="fig-text" x="58" y="191" text-anchor="middle">7</text>
  <text class="fig-note" x="92" y="170" text-anchor="middle">ACI</text>
  <rect class="fig-box" x="76" y="176" width="32" height="22" rx="3"/>
  <text class="fig-text" x="92" y="191" text-anchor="middle">6</text>
  <text class="fig-note" x="126" y="170" text-anchor="middle">ML</text>
  <rect class="fig-box" x="110" y="176" width="32" height="22" rx="3"/>
  <text class="fig-text" x="126" y="191" text-anchor="middle">9</text>
  <text class="fig-note" x="160" y="170" text-anchor="middle">NLP</text>
  <rect class="fig-box" x="144" y="176" width="32" height="22" rx="3"/>
  <text class="fig-text" x="160" y="191" text-anchor="middle">5</text>
  <path class="fig-line" d="M180 187 H202" marker-end="url(#construct-arrow)" data-to="construct-r2"/>
  <text class="fig-text construct-name" x="248" y="170" text-anchor="middle">CGPA</text>
  <rect class="fig-box fig-focus construct-new" x="202" y="176" width="90" height="22" rx="3" id="construct-r2"/>
  <text class="fig-text" x="247" y="191" text-anchor="middle">7.0</text>
  <text class="fig-note" x="8" y="216">(8 + 7 + 6 + 9 + 5) / 5 = 7.0</text>
</svg>
```

```html figure=order
<svg viewBox="0 0 300 174" role="img" aria-label="Two orders for a table of ten columns, drawn as ten small boxes. Select, then clean: two columns are picked, and only those two are cleaned, shown filled. Clean, then select: all ten columns are cleaned, shown filled, and then two are kept. Both end with the same two clean columns.">
  <style>.fig-box.order-clean { fill: var(--accent); fill-opacity: 0.45; }</style>
  <text class="fig-text" x="8" y="16">Select, then clean</text>
  <g data-count="10">
    <rect class="fig-box" x="8" y="26" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box" x="26" y="26" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box" x="44" y="26" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box" x="62" y="26" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box" x="80" y="26" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box" x="98" y="26" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box fig-focus" x="116" y="26" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box fig-focus" x="134" y="26" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box" x="152" y="26" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box" x="170" y="26" width="14" height="20" rx="2" data-item/>
  </g>
  <text class="fig-note" x="196" y="40">1. pick 2</text>
  <g data-count="2">
    <rect class="fig-box fig-focus order-clean" x="116" y="54" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box fig-focus order-clean" x="134" y="54" width="14" height="20" rx="2" data-item/>
  </g>
  <text class="fig-note" x="196" y="68">2. clean 2</text>
  <text class="fig-text" x="8" y="108">Clean, then select</text>
  <g data-count="10">
    <rect class="fig-box fig-focus order-clean" x="8" y="118" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box fig-focus order-clean" x="26" y="118" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box fig-focus order-clean" x="44" y="118" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box fig-focus order-clean" x="62" y="118" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box fig-focus order-clean" x="80" y="118" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box fig-focus order-clean" x="98" y="118" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box fig-focus order-clean" x="116" y="118" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box fig-focus order-clean" x="134" y="118" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box fig-focus order-clean" x="152" y="118" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box fig-focus order-clean" x="170" y="118" width="14" height="20" rx="2" data-item/>
  </g>
  <text class="fig-note" x="196" y="132">1. clean 10</text>
  <g data-count="2">
    <rect class="fig-box fig-focus order-clean" x="116" y="146" width="14" height="20" rx="2" data-item/>
    <rect class="fig-box fig-focus order-clean" x="134" y="146" width="14" height="20" rx="2" data-item/>
  </g>
  <text class="fig-note" x="196" y="160">2. keep 2</text>
</svg>
```

```html figure=twoways
<svg viewBox="0 0 300 310" role="img" aria-label="Two panels. Supervised: an alumni table of marks and known CGPA, 8.1, 5.2 and 8.7, feeds a model, which gives current students a predicted CGPA, 7.4, 4.9 and 8.6. Unsupervised: current students as dots on axes of IDS mark and ML mark fall into two groups, low marks and high marks; the high marks group is outlined in the accent.">
  <style>.twoways-dot { fill: var(--fg); } .fig-text.twoways-label { fill: var(--accent); } .twoways-col, .twoways-group { fill: var(--accent); fill-opacity: 0.1; }</style>
  <defs><marker id="twoways-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" x="0.5" y="0.5" width="299" height="122" rx="3"/>
  <rect class="fig-line fig-focus twoways-col" x="62" y="67" width="32" height="44" rx="3"/>
  <rect class="fig-line" x="204" y="44" width="88" height="70" rx="3"/>
  <rect class="fig-line" x="10" y="44" width="88" height="70" rx="3"/>
  <text class="fig-text" x="10" y="18">Supervised</text>
  <text class="fig-note" x="58" y="38" text-anchor="middle">alumni</text>
  <text class="fig-note" x="248" y="38" text-anchor="middle">current</text>
  <text class="fig-note" x="36" y="58" text-anchor="middle">marks</text>
  <text class="fig-note" x="78" y="58" text-anchor="middle">CGPA</text>
  <path class="fig-line" d="M10 64 H98"/>
  <text class="fig-note" x="230" y="58" text-anchor="middle">marks</text>
  <text class="fig-note" x="272" y="58" text-anchor="middle">CGPA</text>
  <path class="fig-line" d="M204 64 H292"/>
  <text class="fig-note" x="36" y="80" text-anchor="middle">8 7 9</text>
  <text class="fig-text twoways-label" x="78" y="80" text-anchor="middle">8.1</text>
  <text class="fig-note" x="230" y="80" text-anchor="middle">7 8 7</text>
  <text class="fig-text" x="272" y="80" text-anchor="middle">7.4</text>
  <text class="fig-note" x="36" y="94" text-anchor="middle">5 6 4</text>
  <text class="fig-text twoways-label" x="78" y="94" text-anchor="middle">5.2</text>
  <text class="fig-note" x="230" y="94" text-anchor="middle">4 5 5</text>
  <text class="fig-text" x="272" y="94" text-anchor="middle">4.9</text>
  <text class="fig-note" x="36" y="108" text-anchor="middle">9 8 9</text>
  <text class="fig-text twoways-label" x="78" y="108" text-anchor="middle">8.7</text>
  <text class="fig-note" x="230" y="108" text-anchor="middle">9 9 8</text>
  <text class="fig-text" x="272" y="108" text-anchor="middle">8.6</text>
  <path class="fig-line" d="M100 80 H132" marker-end="url(#twoways-arrow)" data-to="twoways-model"/>
  <rect class="fig-box" x="132" y="66" width="48" height="28" rx="3" id="twoways-model"/>
  <text class="fig-text" x="156" y="84" text-anchor="middle">model</text>
  <path class="fig-line" d="M180 80 H204" marker-end="url(#twoways-arrow)"/>
  <rect class="fig-box" x="0.5" y="130.5" width="299" height="172" rx="3"/>
  <text class="fig-text" x="10" y="148">Unsupervised</text>
  <path class="fig-line" d="M40 171.4 V288 H284.8"/>
  <text class="fig-note" x="284.8" y="300" text-anchor="end">IDS mark</text>
  <text class="fig-note" x="46" y="175.4">ML mark</text>
  <ellipse class="fig-line" cx="138.4" cy="240.7" rx="40.4" ry="24.1"/>
  <ellipse class="fig-line fig-focus twoways-group" cx="234.4" cy="197.8" rx="35.6" ry="23.0"/>
  <g data-count="6">
    <circle class="twoways-dot" cx="124.0" cy="244.0" r="3" data-item/>
    <circle class="twoways-dot" cx="140.8" cy="252.8" r="3" data-item/>
    <circle class="twoways-dot" cx="155.2" cy="237.4" r="3" data-item/>
    <circle class="twoways-dot" cx="112.0" cy="233.0" r="3" data-item/>
    <circle class="twoways-dot" cx="164.8" cy="246.2" r="3" data-item/>
    <circle class="twoways-dot" cx="136.0" cy="228.6" r="3" data-item/>
  </g>
  <g data-count="6">
    <circle class="twoways-dot" cx="222.4" cy="200.0" r="3" data-item/>
    <circle class="twoways-dot" cx="241.6" cy="208.8" r="3" data-item/>
    <circle class="twoways-dot" cx="251.2" cy="193.4" r="3" data-item/>
    <circle class="twoways-dot" cx="212.8" cy="191.2" r="3" data-item/>
    <circle class="twoways-dot" cx="256.0" cy="202.2" r="3" data-item/>
    <circle class="twoways-dot" cx="232.0" cy="186.8" r="3" data-item/>
  </g>
  <text class="fig-text twoways-label" x="192.8" y="201.8" text-anchor="end">high marks</text>
  <text class="fig-note" x="184.8" y="244.7">low marks</text>
</svg>
```

```html figure=merge
<svg viewBox="0 0 300 194" role="img" aria-label="Top: three sales rows. Transaction 101123, watch, 25.99 dollars; transaction 101123, battery, 5.99 dollars; transaction 101124, shoes, 75 dollars. The two rows of 101123 are outlined together. An arrow leads to two rows, one per transaction: 101123 with 2 items totalling 31.98 dollars, and 101124 with 1 item, 75 dollars.">
  <style>.fig-text.merge-new { fill: var(--accent); } .merge-pair { fill: var(--accent); fill-opacity: 0.08; }</style>
  <defs><marker id="merge-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-line fig-focus merge-pair" x="8" y="28" width="260" height="34" rx="3"/>
  <text class="fig-note" x="14" y="18">ID</text>
  <text class="fig-note" x="96" y="18">item</text>
  <text class="fig-note" x="250" y="18" text-anchor="end">price</text>
  <path class="fig-line" d="M8 24 H292"/>
  <text class="fig-text" x="14" y="40">101123</text>
  <text class="fig-text" x="96" y="40">Watch</text>
  <text class="fig-text" x="250" y="40" text-anchor="end">25.99</text>
  <text class="fig-text" x="14" y="56">101123</text>
  <text class="fig-text" x="96" y="56">Battery</text>
  <text class="fig-text" x="250" y="56" text-anchor="end">5.99</text>
  <text class="fig-note" x="14" y="72">101124</text>
  <text class="fig-note" x="96" y="72">Shoes</text>
  <text class="fig-note" x="250" y="72" text-anchor="end">75.00</text>
  <path class="fig-line" d="M150 82 V108" marker-end="url(#merge-arrow)"/>
  <text class="fig-note" x="160" y="99">one row per ID</text>
  <text class="fig-note" x="14" y="124">ID</text>
  <text class="fig-note" x="96" y="124">items</text>
  <text class="fig-note" x="250" y="124" text-anchor="end">total</text>
  <path class="fig-line" d="M8 130 H292" id="merge-out"/>
  <text class="fig-text merge-new" x="14" y="146">101123</text>
  <text class="fig-text merge-new" x="96" y="146">2</text>
  <text class="fig-text merge-new" x="250" y="146" text-anchor="end">31.98</text>
  <text class="fig-note" x="14" y="162">101124</text>
  <text class="fig-note" x="96" y="162">1</text>
  <text class="fig-note" x="250" y="162" text-anchor="end">75.00</text>
  <text class="fig-note" x="14" y="186">25.99 + 5.99 = 31.98</text>
</svg>
```

```html figure=groupby
<svg viewBox="0 0 300 192" role="img" aria-label="Group by in three steps. Start: a table of colour and value: white 12, white 8, red 20, red 14, black 6, black 10. Split by colour into three groups: white 12 and 8, red 20 and 14, black 6 and 10. Apply the mean to each: 10, 17 and 8. Combine into one table: white 10, red 17, black 8.">
  <style>.fig-box.groupby-mean { fill: var(--accent); fill-opacity: 0.12; } .fig-text.groupby-val { fill: var(--accent); }</style>
  <defs><marker id="groupby-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="40" y="20" text-anchor="middle">start</text>
  <text class="fig-note" x="112" y="20" text-anchor="middle">split</text>
  <text class="fig-note" x="170" y="20" text-anchor="middle">apply</text>
  <text class="fig-note" x="260" y="20" text-anchor="middle">combine</text>
  <rect class="fig-box" x="8" y="36" width="64" height="100" rx="3"/>
  <text class="fig-note" x="14" y="48">white</text>
  <text class="fig-text" x="66" y="48" text-anchor="end">12</text>
  <text class="fig-note" x="14" y="64">white</text>
  <text class="fig-text" x="66" y="64" text-anchor="end">8</text>
  <text class="fig-note" x="14" y="80">red</text>
  <text class="fig-text" x="66" y="80" text-anchor="end">20</text>
  <text class="fig-note" x="14" y="96">red</text>
  <text class="fig-text" x="66" y="96" text-anchor="end">14</text>
  <text class="fig-note" x="14" y="112">black</text>
  <text class="fig-text" x="66" y="112" text-anchor="end">6</text>
  <text class="fig-note" x="14" y="128">black</text>
  <text class="fig-text" x="66" y="128" text-anchor="end">10</text>
  <rect class="fig-box" x="92" y="36" width="40" height="36" rx="3" id="groupby-g0"/>
  <text class="fig-text" x="112" y="48" text-anchor="middle">12</text>
  <text class="fig-text" x="112" y="64" text-anchor="middle">8</text>
  <rect class="fig-box" x="92" y="80" width="40" height="36" rx="3" id="groupby-g1"/>
  <text class="fig-text" x="112" y="92" text-anchor="middle">20</text>
  <text class="fig-text" x="112" y="108" text-anchor="middle">14</text>
  <rect class="fig-box" x="92" y="124" width="40" height="36" rx="3" id="groupby-g2"/>
  <text class="fig-text" x="112" y="136" text-anchor="middle">6</text>
  <text class="fig-text" x="112" y="152" text-anchor="middle">10</text>
  <path class="fig-line" d="M72 44 L92 44 M72 60 L92 60 M72 76 L92 88 M72 92 L92 104 M72 108 L92 132 M72 124 L92 148"/>
  <path class="fig-line" d="M132 54 H152" marker-end="url(#groupby-arrow)" data-to="groupby-a0"/>
  <rect class="fig-box fig-focus groupby-mean" x="152" y="42" width="36" height="24" rx="3" id="groupby-a0"/>
  <text class="fig-text groupby-val" x="170" y="58" text-anchor="middle">10</text>
  <path class="fig-line" d="M132 98 H152" marker-end="url(#groupby-arrow)" data-to="groupby-a1"/>
  <rect class="fig-box fig-focus groupby-mean" x="152" y="86" width="36" height="24" rx="3" id="groupby-a1"/>
  <text class="fig-text groupby-val" x="170" y="102" text-anchor="middle">17</text>
  <path class="fig-line" d="M132 142 H152" marker-end="url(#groupby-arrow)" data-to="groupby-a2"/>
  <rect class="fig-box fig-focus groupby-mean" x="152" y="130" width="36" height="24" rx="3" id="groupby-a2"/>
  <text class="fig-text groupby-val" x="170" y="146" text-anchor="middle">8</text>
  <rect class="fig-box" x="228" y="70" width="64" height="52" rx="3"/>
  <text class="fig-note" x="234" y="84">white</text>
  <text class="fig-text groupby-val" x="286" y="84" text-anchor="end">10</text>
  <text class="fig-note" x="234" y="100">red</text>
  <text class="fig-text groupby-val" x="286" y="100" text-anchor="end">17</text>
  <text class="fig-note" x="234" y="116">black</text>
  <text class="fig-text groupby-val" x="286" y="116" text-anchor="end">8</text>
  <path class="fig-line" d="M188 54 L228 80 M188 98 L228 96 M188 142 L228 112"/>
  <text class="fig-note" x="112" y="180" text-anchor="middle">12 + 8 = 20, 20 / 2 = 10</text>
</svg>
```
