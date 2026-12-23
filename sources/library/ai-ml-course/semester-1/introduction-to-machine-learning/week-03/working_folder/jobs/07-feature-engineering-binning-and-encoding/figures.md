## Figures

```html figure=kinds
<svg viewBox="0 0 300 248" role="img" aria-label="Four panels. Extraction: a table of six columns becomes two new filled columns. Selection: of six columns, three are struck out and three kept unchanged. Construction: weight and height lead to one new column, BMI. Transformation: 412 marks becomes a GPA of 8.2, which becomes pass.">
  <style>.kinds-new { fill: var(--accent); fill-opacity: 0.25; stroke: var(--accent); } .kinds-grid { fill: none; stroke: var(--muted); stroke-opacity: 0.6; } .kinds-gone { fill: none; stroke: var(--muted); stroke-opacity: 0.25; }</style>
  <defs><marker id="kinds-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" x="8.5" y="8.5" width="137" height="111" rx="4"/>
  <text class="fig-text" x="16" y="24">Extraction</text>
  <text class="fig-note" x="16" y="110">2 new from all 6</text>
  <rect class="fig-box" x="154.5" y="8.5" width="137" height="111" rx="4"/>
  <text class="fig-text" x="162" y="24">Selection</text>
  <text class="fig-note" x="162" y="110">keeps 3 of 6</text>
  <rect class="fig-box" x="8.5" y="128.5" width="137" height="111" rx="4"/>
  <text class="fig-text" x="16" y="144">Construction</text>
  <text class="fig-note" x="16" y="230">one built from two</text>
  <rect class="fig-box" x="154.5" y="128.5" width="137" height="111" rx="4"/>
  <text class="fig-text" x="162" y="144">Transformation</text>
  <text class="fig-note" x="162" y="230">changes the form</text>
  <rect class="kinds-grid" x="18" y="42" width="48" height="40"/>
  <path class="kinds-grid" d="M26 42 V82 M34 42 V82 M42 42 V82 M50 42 V82 M58 42 V82 M18 52 H66 M18 62 H66 M18 72 H66"/>
  <path class="fig-line" d="M70 62 H91" marker-end="url(#kinds-arrow)" data-to="kinds-pc"/>
  <rect class="kinds-new" x="92" y="42" width="24" height="40" id="kinds-pc"/>
  <path class="kinds-new" d="M104 42 V82 M92 52 H116 M92 62 H116 M92 72 H116"/>
  <rect class="fig-line fig-focus" x="164" y="42" width="12" height="40"/>
  <path class="kinds-grid" d="M164 52 H176 M164 62 H176 M164 72 H176"/>
  <rect class="kinds-gone" x="176" y="42" width="12" height="40"/>
  <path class="fig-line" d="M176 42 L188 82"/>
  <rect class="fig-line fig-focus" x="188" y="42" width="12" height="40"/>
  <path class="kinds-grid" d="M188 52 H200 M188 62 H200 M188 72 H200"/>
  <rect class="kinds-gone" x="200" y="42" width="12" height="40"/>
  <path class="fig-line" d="M200 42 L212 82"/>
  <rect class="kinds-gone" x="212" y="42" width="12" height="40"/>
  <path class="fig-line" d="M212 42 L224 82"/>
  <rect class="fig-line fig-focus" x="224" y="42" width="12" height="40"/>
  <path class="kinds-grid" d="M224 52 H236 M224 62 H236 M224 72 H236"/>
  <text class="fig-note" x="18" y="166">weight</text>
  <text class="fig-note" x="78" y="166">height</text>
  <path class="fig-line" d="M38 172 L56 193" marker-end="url(#kinds-arrow)" data-to="kinds-bmi"/>
  <path class="fig-line" d="M98 172 L80 193" marker-end="url(#kinds-arrow)" data-to="kinds-bmi"/>
  <rect class="kinds-new" x="50" y="194" width="36" height="18" rx="4" id="kinds-bmi"/>
  <text class="fig-text" x="68" y="207" text-anchor="middle">BMI</text>
  <text class="fig-note" x="164" y="160">412 marks</text>
  <path class="fig-line" d="M176 165 V175" marker-end="url(#kinds-arrow)"/>
  <text class="fig-note" x="164" y="187">GPA 8.2</text>
  <path class="fig-line" d="M176 192 V201" marker-end="url(#kinds-arrow)" data-to="kinds-pass"/>
  <rect class="kinds-new" x="162" y="202" width="42" height="17" rx="4" id="kinds-pass"/>
  <text class="fig-text" x="183" y="214" text-anchor="middle">pass</text>
</svg>
```

```html figure=construct
<svg viewBox="0 0 300 124" role="img" aria-label="A table of three plots of land with length in metres, width in metres and a new column, area in square metres: 20 and 15 give 300, 30 and 20 give 600, 12 and 10 give 120. Below, the first row worked: 20 times 15 is 300.">
  <rect class="fig-line" x="8" y="8" width="284" height="84"/>
  <path class="fig-line" d="M8 32 H292 M8 52 H292 M8 72 H292 M108 8 V92 M200 8 V92"/>
  <text class="fig-note" x="58" y="24" text-anchor="middle">length m</text>
  <text class="fig-note" x="154" y="24" text-anchor="middle">width m</text>
  <text class="fig-text" x="246" y="24" text-anchor="middle">area m²</text>
  <text class="fig-note" x="58" y="46" text-anchor="middle">20</text>
  <text class="fig-note" x="154" y="46" text-anchor="middle">15</text>
  <text class="fig-text" x="246" y="46" text-anchor="middle">300</text>
  <text class="fig-note" x="58" y="66" text-anchor="middle">30</text>
  <text class="fig-note" x="154" y="66" text-anchor="middle">20</text>
  <text class="fig-text" x="246" y="66" text-anchor="middle">600</text>
  <text class="fig-note" x="58" y="86" text-anchor="middle">12</text>
  <text class="fig-note" x="154" y="86" text-anchor="middle">10</text>
  <text class="fig-text" x="246" y="86" text-anchor="middle">120</text>
  <rect class="fig-line fig-focus" x="204" y="35" width="84" height="54" rx="3"/>
  <text class="fig-note" x="8" y="114">20 × 15 = 300</text>
</svg>
```

```html figure=transform
<svg viewBox="0 0 300 128" role="img" aria-label="Three semesters as a table. Marks 412, 356 and 221 become GPAs 8.2, 7.1 and 4.4 by dividing by 50, and these become passed yes, yes and no with a pass mark of 5. The two yes cells are outlined: 412 and 356 marks end up the same.">
  <defs><marker id="transform-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="76" y="20" text-anchor="middle">marks</text>
  <text class="fig-note" x="166" y="20" text-anchor="middle">GPA</text>
  <text class="fig-note" x="256" y="20" text-anchor="middle">passed</text>
  <path class="fig-line" d="M98 16 H140" marker-end="url(#transform-arrow)"/>
  <path class="fig-line" d="M184 16 H230" marker-end="url(#transform-arrow)"/>
  <text class="fig-note" x="119" y="32" text-anchor="middle">/ 50</text>
  <text class="fig-note" x="207" y="32" text-anchor="middle">5 or more</text>
  <rect class="fig-line" x="28" y="40" width="264" height="60"/>
  <path class="fig-line" d="M28 60 H292 M28 80 H292 M121 40 V100 M211 40 V100"/>
  <text class="fig-note" x="8" y="54">S1</text>
  <text class="fig-text" x="76" y="54" text-anchor="middle">412</text>
  <text class="fig-text" x="166" y="54" text-anchor="middle">8.2</text>
  <text class="fig-text" x="256" y="54" text-anchor="middle">yes</text>
  <text class="fig-note" x="8" y="74">S2</text>
  <text class="fig-text" x="76" y="74" text-anchor="middle">356</text>
  <text class="fig-text" x="166" y="74" text-anchor="middle">7.1</text>
  <text class="fig-text" x="256" y="74" text-anchor="middle">yes</text>
  <text class="fig-note" x="8" y="94">S3</text>
  <text class="fig-text" x="76" y="94" text-anchor="middle">221</text>
  <text class="fig-text" x="166" y="94" text-anchor="middle">4.4</text>
  <text class="fig-text" x="256" y="94" text-anchor="middle">no</text>
  <rect class="fig-line fig-focus" x="236" y="43" width="40" height="34" rx="3"/>
  <text class="fig-note" x="76" y="118" text-anchor="middle">number</text>
  <text class="fig-note" x="166" y="118" text-anchor="middle">number</text>
  <text class="fig-note" x="256" y="118" text-anchor="middle">yes or no</text>
</svg>
```

```html figure=covid
<svg viewBox="0 0 300 172" role="img" aria-label="Made-up patients on an age line from 0 to 90, triangles for those who did not need intensive care and squares for those who did, cut by dashed lines at 13, 20 and 60. Below, one row per group with a bar for the share who needed intensive care: kids 0 of 4, teens 0 of 3, adults 2 of 10, seniors 5 of 7.">
  <style>.covid-icu { fill: var(--accent); } .covid-bar { fill: var(--muted); fill-opacity: 0.5; } .covid-bar-hi { fill: var(--accent); }</style>
  <path class="fig-line" d="M16 52 H286"/>
  <path class="fig-line" stroke-dasharray="3 3" d="M53.5 18 V56"/>
  <path class="fig-line" stroke-dasharray="3 3" d="M74.5 18 V56"/>
  <path class="fig-line" stroke-dasharray="3 3" d="M194.5 18 V56"/>
  <text class="fig-note" x="16" y="66" text-anchor="middle">0</text>
  <text class="fig-note" x="53.5" y="66" text-anchor="middle">13</text>
  <text class="fig-note" x="74.5" y="66" text-anchor="middle">20</text>
  <text class="fig-note" x="194.5" y="66" text-anchor="middle">60</text>
  <text class="fig-note" x="286" y="66" text-anchor="middle">90</text>
  <path class="fig-line" d="M25 38 L29 45 L21 45 Z" data-age="3"/>
  <path class="fig-line" d="M37 24 L41 31 L33 31 Z" data-age="7"/>
  <path class="fig-line" d="M43 38 L47 45 L39 45 Z" data-age="9"/>
  <path class="fig-line" d="M49 24 L53 31 L45 31 Z" data-age="11"/>
  <path class="fig-line" d="M58 38 L62 45 L54 45 Z" data-age="14"/>
  <path class="fig-line" d="M64 24 L68 31 L60 31 Z" data-age="16"/>
  <path class="fig-line" d="M70 38 L74 45 L66 45 Z" data-age="18"/>
  <path class="fig-line" d="M82 24 L86 31 L78 31 Z" data-age="22"/>
  <path class="fig-line" d="M97 38 L101 45 L93 45 Z" data-age="27"/>
  <path class="fig-line" d="M109 24 L113 31 L105 31 Z" data-age="31"/>
  <path class="fig-line" d="M121 38 L125 45 L117 45 Z" data-age="35"/>
  <path class="fig-line" d="M130 24 L134 31 L126 31 Z" data-age="38"/>
  <path class="fig-line" d="M142 38 L146 45 L138 45 Z" data-age="42"/>
  <rect class="covid-icu" x="153.5" y="24.5" width="7" height="7" data-age="47"/>
  <path class="fig-line" d="M169 38 L173 45 L165 45 Z" data-age="51"/>
  <path class="fig-line" d="M178 24 L182 31 L174 31 Z" data-age="54"/>
  <rect class="covid-icu" x="183.5" y="38.5" width="7" height="7" data-age="57"/>
  <path class="fig-line" d="M199 24 L203 31 L195 31 Z" data-age="61"/>
  <rect class="covid-icu" x="204.5" y="38.5" width="7" height="7" data-age="64"/>
  <rect class="covid-icu" x="216.5" y="24.5" width="7" height="7" data-age="68"/>
  <path class="fig-line" d="M232 38 L236 45 L228 45 Z" data-age="72"/>
  <rect class="covid-icu" x="237.5" y="24.5" width="7" height="7" data-age="75"/>
  <rect class="covid-icu" x="255.5" y="38.5" width="7" height="7" data-age="81"/>
  <rect class="covid-icu" x="270.5" y="24.5" width="7" height="7" data-age="86"/>
  <path class="fig-line" d="M37 15 V22"/>
  <text class="fig-note" x="31" y="12">no ICU</text>
  <path class="fig-line" d="M274 15 V23"/>
  <text class="fig-note" x="282" y="12" text-anchor="end">ICU</text>
  <text class="fig-note" x="112" y="86">share who needed ICU</text>
  <text class="fig-note" x="8" y="104">kids</text>
  <text class="fig-note" x="64" y="104">0-12</text>
  <path class="fig-line" d="M112 93 V108"/>
  <text class="fig-note" x="224" y="104">0 of 4</text>
  <text class="fig-note" x="8" y="124">teens</text>
  <text class="fig-note" x="64" y="124">13-19</text>
  <path class="fig-line" d="M112 113 V128"/>
  <text class="fig-note" x="224" y="124">0 of 3</text>
  <text class="fig-note" x="8" y="144">adults</text>
  <text class="fig-note" x="64" y="144">20-59</text>
  <rect class="covid-bar" x="112" y="135" width="20" height="11" data-value="20" data-dim="w"/>
  <path class="fig-line" d="M112 133 V148"/>
  <text class="fig-note" x="224" y="144">2 of 10</text>
  <text class="fig-text" x="8" y="164">seniors</text>
  <text class="fig-note" x="64" y="164">60+</text>
  <rect class="covid-bar-hi" x="112" y="155" width="71.43" height="11" data-value="71.43" data-dim="w"/>
  <path class="fig-line" d="M112 153 V168"/>
  <text class="fig-note" x="224" y="164">5 of 7</text>
</svg>
```

```html figure=width
<svg viewBox="0 0 300 170" role="img" aria-label="The 24 values sorted, from 53 to 81, and the width W = (81 - 53) / 3 = 9.33. Below, the values as stacked dots on a line from 53 to 81, cut at 62.33 and 71.67 into three bins of width 9.33 each. The bins hold 3, 11 and 10 values.">
  <style>.width-odd { fill: var(--muted); } .width-even { fill: var(--fg); }</style>
  <text class="fig-note" x="8" y="16">53 56 57 63 66 67 67 67 68 69 70 70</text>
  <text class="fig-note" x="8" y="30">70 70 72 73 75 75 76 76 78 79 80 81</text>
  <text class="fig-text" x="8" y="52">W = (81 - 53) / 3 = 9.33</text>
  <path class="fig-line fig-focus" d="M25 76 H107 M25 72 V80 M107 72 V80" data-value="82" data-dim="w"/>
  <text class="fig-note" x="66" y="69" text-anchor="middle">9.33</text>
  <text class="fig-text" x="66" y="96" text-anchor="middle">3 values</text>
  <path class="fig-line fig-focus" d="M109 76 H191 M109 72 V80 M191 72 V80" data-value="82" data-dim="w"/>
  <text class="fig-note" x="150" y="69" text-anchor="middle">9.33</text>
  <text class="fig-text" x="150" y="96" text-anchor="middle">11 values</text>
  <path class="fig-line fig-focus" d="M193 76 H275 M193 72 V80 M275 72 V80" data-value="82" data-dim="w"/>
  <text class="fig-note" x="234" y="69" text-anchor="middle">9.33</text>
  <text class="fig-text" x="234" y="96" text-anchor="middle">10 values</text>
  <path class="fig-line" stroke-dasharray="2 2" d="M24 82 V102 M24 140 V150"/>
  <path class="fig-line" stroke-dasharray="2 2" d="M108 82 V102 M108 140 V150"/>
  <path class="fig-line" stroke-dasharray="2 2" d="M192 82 V102 M192 140 V150"/>
  <path class="fig-line" stroke-dasharray="2 2" d="M276 82 V102 M276 140 V150"/>
  <path class="fig-line" d="M20 144 H280"/>
  <g class="width-odd" data-count="3">
    <circle cx="24" cy="136" r="3.5" data-item/>
    <circle cx="51" cy="136" r="3.5" data-item/>
    <circle cx="60" cy="136" r="3.5" data-item/>
  </g>
  <g class="width-even" data-count="11">
    <circle cx="114" cy="136" r="3.5" data-item/>
    <circle cx="141" cy="136" r="3.5" data-item/>
    <circle cx="150" cy="136" r="3.5" data-item/>
    <circle cx="150" cy="128" r="3.5" data-item/>
    <circle cx="150" cy="120" r="3.5" data-item/>
    <circle cx="159" cy="136" r="3.5" data-item/>
    <circle cx="168" cy="136" r="3.5" data-item/>
    <circle cx="177" cy="136" r="3.5" data-item/>
    <circle cx="177" cy="128" r="3.5" data-item/>
    <circle cx="177" cy="120" r="3.5" data-item/>
    <circle cx="177" cy="112" r="3.5" data-item/>
  </g>
  <g class="width-odd" data-count="10">
    <circle cx="195" cy="136" r="3.5" data-item/>
    <circle cx="204" cy="136" r="3.5" data-item/>
    <circle cx="222" cy="136" r="3.5" data-item/>
    <circle cx="222" cy="128" r="3.5" data-item/>
    <circle cx="231" cy="136" r="3.5" data-item/>
    <circle cx="231" cy="128" r="3.5" data-item/>
    <circle cx="249" cy="136" r="3.5" data-item/>
    <circle cx="258" cy="136" r="3.5" data-item/>
    <circle cx="267" cy="136" r="3.5" data-item/>
    <circle cx="276" cy="136" r="3.5" data-item/>
  </g>
  <text class="fig-note" x="24" y="162" text-anchor="middle">53</text>
  <text class="fig-note" x="108" y="162" text-anchor="middle">62.33</text>
  <text class="fig-note" x="192" y="162" text-anchor="middle">71.67</text>
  <text class="fig-note" x="276" y="162" text-anchor="middle">81</text>
</svg>
```

```html figure=depth
<svg viewBox="0 0 300 202" role="img" aria-label="Depth = 24 / 3 = 8. The sorted values in three rows of eight cells: bin 1 is 53 to 67, bin 2 is 68 to 73, bin 3 is 75 to 81. Below, the same values as stacked dots on the line from 53 to 81, with the three spans marked: 14, 5 and 6 long.">
  <style>.depth-odd { fill: var(--muted); } .depth-even { fill: var(--fg); }</style>
  <text class="fig-text" x="8" y="14">depth = 24 / 3 = 8</text>
  <text class="fig-note" x="8" y="37">bin 1</text>
  <rect class="fig-line" x="52" y="24" width="224" height="18"/>
  <path class="fig-line" d="M80 24 V42 M108 24 V42 M136 24 V42 M164 24 V42 M192 24 V42 M220 24 V42 M248 24 V42"/>
  <text class="fig-note" x="66" y="37" text-anchor="middle">53</text>
  <text class="fig-note" x="94" y="37" text-anchor="middle">56</text>
  <text class="fig-note" x="122" y="37" text-anchor="middle">57</text>
  <text class="fig-note" x="150" y="37" text-anchor="middle">63</text>
  <text class="fig-note" x="178" y="37" text-anchor="middle">66</text>
  <text class="fig-note" x="206" y="37" text-anchor="middle">67</text>
  <text class="fig-note" x="234" y="37" text-anchor="middle">67</text>
  <text class="fig-note" x="262" y="37" text-anchor="middle">67</text>
  <text class="fig-note" x="8" y="59">bin 2</text>
  <rect class="fig-line" x="52" y="46" width="224" height="18"/>
  <path class="fig-line" d="M80 46 V64 M108 46 V64 M136 46 V64 M164 46 V64 M192 46 V64 M220 46 V64 M248 46 V64"/>
  <text class="fig-note" x="66" y="59" text-anchor="middle">68</text>
  <text class="fig-note" x="94" y="59" text-anchor="middle">69</text>
  <text class="fig-note" x="122" y="59" text-anchor="middle">70</text>
  <text class="fig-note" x="150" y="59" text-anchor="middle">70</text>
  <text class="fig-note" x="178" y="59" text-anchor="middle">70</text>
  <text class="fig-note" x="206" y="59" text-anchor="middle">70</text>
  <text class="fig-note" x="234" y="59" text-anchor="middle">72</text>
  <text class="fig-note" x="262" y="59" text-anchor="middle">73</text>
  <text class="fig-note" x="8" y="81">bin 3</text>
  <rect class="fig-line" x="52" y="68" width="224" height="18"/>
  <path class="fig-line" d="M80 68 V86 M108 68 V86 M136 68 V86 M164 68 V86 M192 68 V86 M220 68 V86 M248 68 V86"/>
  <text class="fig-note" x="66" y="81" text-anchor="middle">75</text>
  <text class="fig-note" x="94" y="81" text-anchor="middle">75</text>
  <text class="fig-note" x="122" y="81" text-anchor="middle">76</text>
  <text class="fig-note" x="150" y="81" text-anchor="middle">76</text>
  <text class="fig-note" x="178" y="81" text-anchor="middle">78</text>
  <text class="fig-note" x="206" y="81" text-anchor="middle">79</text>
  <text class="fig-note" x="234" y="81" text-anchor="middle">80</text>
  <text class="fig-note" x="262" y="81" text-anchor="middle">81</text>
  <path class="fig-line fig-focus" d="M24 116 H150 M24 112 V120 M150 112 V120" data-value="126" data-dim="w"/>
  <text class="fig-note" x="87" y="108" text-anchor="middle">53 to 67</text>
  <path class="fig-line fig-focus" d="M159 116 H204 M159 112 V120 M204 112 V120" data-value="45" data-dim="w"/>
  <text class="fig-note" x="181.5" y="108" text-anchor="middle">68 to 73</text>
  <path class="fig-line fig-focus" d="M222 116 H276 M222 112 V120 M276 112 V120" data-value="54" data-dim="w"/>
  <text class="fig-note" x="249" y="108" text-anchor="middle">75 to 81</text>
  <path class="fig-line" stroke-dasharray="2 2" d="M154.5 122 V134 M154.5 172 V182"/>
  <path class="fig-line" stroke-dasharray="2 2" d="M213 122 V134 M213 172 V182"/>
  <path class="fig-line" d="M20 176 H280"/>
  <g class="depth-odd" data-count="8">
    <circle cx="24" cy="168" r="3.5" data-item/>
    <circle cx="51" cy="168" r="3.5" data-item/>
    <circle cx="60" cy="168" r="3.5" data-item/>
    <circle cx="114" cy="168" r="3.5" data-item/>
    <circle cx="141" cy="168" r="3.5" data-item/>
    <circle cx="150" cy="168" r="3.5" data-item/>
    <circle cx="150" cy="160" r="3.5" data-item/>
    <circle cx="150" cy="152" r="3.5" data-item/>
  </g>
  <g class="depth-even" data-count="8">
    <circle cx="159" cy="168" r="3.5" data-item/>
    <circle cx="168" cy="168" r="3.5" data-item/>
    <circle cx="177" cy="168" r="3.5" data-item/>
    <circle cx="177" cy="160" r="3.5" data-item/>
    <circle cx="177" cy="152" r="3.5" data-item/>
    <circle cx="177" cy="144" r="3.5" data-item/>
    <circle cx="195" cy="168" r="3.5" data-item/>
    <circle cx="204" cy="168" r="3.5" data-item/>
  </g>
  <g class="depth-odd" data-count="8">
    <circle cx="222" cy="168" r="3.5" data-item/>
    <circle cx="222" cy="160" r="3.5" data-item/>
    <circle cx="231" cy="168" r="3.5" data-item/>
    <circle cx="231" cy="160" r="3.5" data-item/>
    <circle cx="249" cy="168" r="3.5" data-item/>
    <circle cx="258" cy="168" r="3.5" data-item/>
    <circle cx="267" cy="168" r="3.5" data-item/>
    <circle cx="276" cy="168" r="3.5" data-item/>
  </g>
  <text class="fig-note" x="24" y="194" text-anchor="middle">53</text>
  <text class="fig-note" x="276" y="194" text-anchor="middle">81</text>
</svg>
```

```html figure=outlier
<svg viewBox="0 0 300 170" role="img" aria-label="The 24 values as ticks between 53 and 81, and one wrong value, 150, far to the right. Equal width bins over 53 to 150 are 32.33 wide and hold 24, 0 and 1 values. Equal depth bins hold 8, 8 and 9 values: 53 to 67, 68 to 73, and 75 to 150.">
  <style>.outlier-hi { fill: var(--accent); fill-opacity: 0.25; stroke: var(--accent); } .outlier-dot { fill: var(--accent); }</style>
  <path class="fig-line" d="M24 18 V30 M31.79 18 V30 M34.39 18 V30 M49.98 18 V30 M57.77 18 V30 M60.37 18 V30 M62.97 18 V30 M65.57 18 V30 M68.16 18 V30 M73.36 18 V30 M75.96 18 V30 M81.15 18 V30 M83.75 18 V30 M88.95 18 V30 M91.55 18 V30 M94.14 18 V30 M96.74 18 V30"/>
  <circle class="outlier-dot" cx="276" cy="24" r="4"/>
  <text class="fig-text" x="268" y="28" text-anchor="end">150</text>
  <text class="fig-note" x="8" y="12">24 values and one wrong one</text>
  <text class="fig-text" x="8" y="52">equal width</text>
  <rect class="outlier-hi" x="24" y="58" width="84" height="22"/>
  <text class="fig-text" x="66" y="73" text-anchor="middle">24</text>
  <rect class="fig-box" x="108" y="58" width="84" height="22"/>
  <text class="fig-note" x="150" y="73" text-anchor="middle">0</text>
  <rect class="fig-box" x="192" y="58" width="84" height="22"/>
  <text class="fig-note" x="234" y="73" text-anchor="middle">1</text>
  <text class="fig-text" x="8" y="104">equal depth</text>
  <rect class="fig-box" x="24" y="110" width="36.37" height="22"/>
  <text class="fig-note" x="42.19" y="125" text-anchor="middle">8</text>
  <rect class="fig-box" x="62.97" y="110" width="12.99" height="22"/>
  <text class="fig-note" x="69.46" y="125" text-anchor="middle">8</text>
  <rect class="fig-box" x="81.15" y="110" width="194.85" height="22"/>
  <text class="fig-note" x="178.58" y="125" text-anchor="middle">9</text>
  <path class="fig-line" d="M20 146 H280"/>
  <path class="fig-line" d="M24 142 V150"/>
  <text class="fig-note" x="24" y="162" text-anchor="middle">53</text>
  <path class="fig-line" d="M108 142 V150"/>
  <text class="fig-note" x="108" y="162" text-anchor="middle">85.33</text>
  <path class="fig-line" d="M192 142 V150"/>
  <text class="fig-note" x="192" y="162" text-anchor="middle">117.67</text>
  <path class="fig-line" d="M276 142 V150"/>
  <text class="fig-note" x="276" y="162" text-anchor="middle">150</text>
</svg>
```

```html figure=binarize
<svg viewBox="0 0 300 146" role="img" aria-label="Petal widths of five flowers, 0.2, 1.3, 1.4, 1.5 and 2.3 cm, as dots on a line from 0 to 2.5 with a threshold at 1.4. Each dot leads to its cell in a table below. The first three, 0.2, 1.3 and 1.4, become 0. The last two, 1.5 and 2.3, become 1.">
  <style>.binarize-on { fill: var(--accent); } .binarize-off { fill: var(--muted); } .fig-text.binarize-one { fill: var(--accent); }</style>
  <text class="fig-text" x="188" y="14" text-anchor="middle">threshold 1.4</text>
  <path class="fig-line" stroke-dasharray="3 3" d="M188 20 V36"/>
  <path class="fig-line" d="M90 44 H265 M90 40 v8 M265 40 v8"/>
  <text class="fig-note" x="84" y="48" text-anchor="end">0</text>
  <text class="fig-note" x="271" y="48">2.5</text>
  <path class="fig-line" stroke-opacity="0.6" d="M104 49 L110 86"/>
  <circle class="binarize-off" cx="104" cy="44" r="2.8"/>
  <path class="fig-line" stroke-opacity="0.6" d="M181 49 L150 86"/>
  <circle class="binarize-off" cx="181" cy="44" r="2.8"/>
  <path class="fig-line" stroke-opacity="0.6" d="M188 49 L190 86"/>
  <circle class="binarize-off" cx="188" cy="44" r="2.8"/>
  <path class="fig-line" stroke-opacity="0.6" d="M195 49 L230 86"/>
  <circle class="binarize-on" cx="195" cy="44" r="2.8"/>
  <path class="fig-line" stroke-opacity="0.6" d="M251 49 L270 86"/>
  <circle class="binarize-on" cx="251" cy="44" r="2.8"/>
  <rect class="fig-line" x="90" y="88" width="200" height="48"/>
  <path class="fig-line" d="M90 112 H290 M130 88 V136 M170 88 V136 M210 88 V136 M250 88 V136"/>
  <text class="fig-note" x="8" y="104">width, cm</text>
  <text class="fig-note" x="8" y="128">above 1.4</text>
  <text class="fig-note" x="110" y="104" text-anchor="middle">0.2</text>
  <text class="fig-text" x="110" y="128" text-anchor="middle">0</text>
  <text class="fig-note" x="150" y="104" text-anchor="middle">1.3</text>
  <text class="fig-text" x="150" y="128" text-anchor="middle">0</text>
  <text class="fig-note" x="190" y="104" text-anchor="middle">1.4</text>
  <text class="fig-text" x="190" y="128" text-anchor="middle">0</text>
  <text class="fig-note" x="230" y="104" text-anchor="middle">1.5</text>
  <text class="fig-text binarize-one" x="230" y="128" text-anchor="middle">1</text>
  <text class="fig-note" x="270" y="104" text-anchor="middle">2.3</text>
  <text class="fig-text binarize-one" x="270" y="128" text-anchor="middle">1</text>
</svg>
```

```html figure=onehot
<svg viewBox="0 0 300 126" role="img" aria-label="Four cars, A to D, with fuel Gas, Diesel, Gas, Gas. One hot encoding gives two columns, Gas and Diesel: rows 1 0, 0 1, 1 0, 1 0. Label encoding keeps one Fuel column with codes 1, 2, 1, 1.">
  <style>.fig-text.onehot-one { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="12">original</text>
  <text class="fig-note" x="164" y="12" text-anchor="middle">one hot</text>
  <text class="fig-note" x="260" y="12" text-anchor="middle">label</text>
  <rect class="fig-line" x="8" y="20" width="92" height="98"/>
  <rect class="fig-line" x="120" y="20" width="88" height="98"/>
  <rect class="fig-line" x="228" y="20" width="64" height="98"/>
  <path class="fig-line" d="M8 38 H100 M120 38 H208 M228 38 H292 M40 20 V118 M164 20 V118"/>
  <path class="fig-line" stroke-opacity="0.4" d="M8 58 H100 M8 78 H100 M8 98 H100 M120 58 H208 M120 78 H208 M120 98 H208 M228 58 H292 M228 78 H292 M228 98 H292"/>
  <text class="fig-note" x="24" y="33" text-anchor="middle">Car</text>
  <text class="fig-note" x="70" y="33" text-anchor="middle">Fuel</text>
  <text class="fig-note" x="142" y="33" text-anchor="middle">Gas</text>
  <text class="fig-note" x="186" y="33" text-anchor="middle">Diesel</text>
  <text class="fig-note" x="260" y="33" text-anchor="middle">Fuel</text>
  <text class="fig-note" x="24" y="52" text-anchor="middle">A</text>
  <text class="fig-note" x="70" y="52" text-anchor="middle">Gas</text>
  <text class="fig-text onehot-one" x="142" y="52" text-anchor="middle">1</text>
  <text class="fig-note" x="186" y="52" text-anchor="middle">0</text>
  <text class="fig-text" x="260" y="52" text-anchor="middle">1</text>
  <text class="fig-note" x="24" y="72" text-anchor="middle">B</text>
  <text class="fig-note" x="70" y="72" text-anchor="middle">Diesel</text>
  <text class="fig-note" x="142" y="72" text-anchor="middle">0</text>
  <text class="fig-text onehot-one" x="186" y="72" text-anchor="middle">1</text>
  <text class="fig-text" x="260" y="72" text-anchor="middle">2</text>
  <text class="fig-note" x="24" y="92" text-anchor="middle">C</text>
  <text class="fig-note" x="70" y="92" text-anchor="middle">Gas</text>
  <text class="fig-text onehot-one" x="142" y="92" text-anchor="middle">1</text>
  <text class="fig-note" x="186" y="92" text-anchor="middle">0</text>
  <text class="fig-text" x="260" y="92" text-anchor="middle">1</text>
  <text class="fig-note" x="24" y="112" text-anchor="middle">D</text>
  <text class="fig-note" x="70" y="112" text-anchor="middle">Gas</text>
  <text class="fig-text onehot-one" x="142" y="112" text-anchor="middle">1</text>
  <text class="fig-note" x="186" y="112" text-anchor="middle">0</text>
  <text class="fig-text" x="260" y="112" text-anchor="middle">1</text>
</svg>
```

```html figure=distance
<svg viewBox="0 0 300 302" role="img" aria-label="Top: Gas, Diesel and Electric coded 1, 2 and 3 on a line. Gas to Diesel and Diesel to Electric are 1 apart; Gas to Electric, highlighted, is 2. Bottom: the same fuels one hot encoded as 1 0 0, 0 1 0 and 0 0 1, drawn as a triangle whose three sides are all 1.41.">
  <style>.distance-pt { fill: var(--fg); }</style>
  <text class="fig-note" x="8" y="14">label codes</text>
  <path class="fig-line" d="M40 50 H260"/>
  <circle class="distance-pt" cx="60" cy="50" r="4"/>
  <text class="fig-note" x="60" y="38" text-anchor="middle">Gas</text>
  <text class="fig-note" x="60" y="66" text-anchor="middle">1</text>
  <circle class="distance-pt" cx="150" cy="50" r="4"/>
  <text class="fig-note" x="150" y="38" text-anchor="middle">Diesel</text>
  <text class="fig-note" x="150" y="66" text-anchor="middle">2</text>
  <circle class="distance-pt" cx="240" cy="50" r="4"/>
  <text class="fig-note" x="240" y="38" text-anchor="middle">Electric</text>
  <text class="fig-note" x="240" y="66" text-anchor="middle">3</text>
  <path class="fig-line" d="M62 78 H148 M62 74 V82 M148 74 V82"/>
  <text class="fig-text" x="105" y="94" text-anchor="middle">1</text>
  <path class="fig-line" d="M152 78 H238 M152 74 V82 M238 74 V82"/>
  <text class="fig-text" x="195" y="94" text-anchor="middle">1</text>
  <path class="fig-line fig-focus" d="M60 104 H240 M60 100 V108 M240 100 V108"/>
  <text class="fig-text" x="150" y="120" text-anchor="middle">2</text>
  <text class="fig-note" x="8" y="142">one hot</text>
  <path class="fig-line" d="M150 172 L90 276 L210 276 Z"/>
  <circle class="distance-pt" cx="150" cy="172" r="4"/>
  <circle class="distance-pt" cx="90" cy="276" r="4"/>
  <circle class="distance-pt" cx="210" cy="276" r="4"/>
  <text class="fig-note" x="150" y="162" text-anchor="middle">Gas 1 0 0</text>
  <text class="fig-note" x="90" y="294" text-anchor="middle">Diesel 0 1 0</text>
  <text class="fig-note" x="210" y="294" text-anchor="middle">Electric 0 0 1</text>
  <text class="fig-text" x="112" y="228" text-anchor="end">1.41</text>
  <text class="fig-text" x="188" y="228">1.41</text>
  <text class="fig-text" x="150" y="268" text-anchor="middle">1.41</text>
</svg>
```
