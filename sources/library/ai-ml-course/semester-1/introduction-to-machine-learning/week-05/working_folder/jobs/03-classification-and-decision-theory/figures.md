## Figures

```html figure=cutline
<svg viewBox="0 0 300 228" role="img" aria-label="Two copies of a CGPA axis from 4 to 10 with six candidates. Offered a job, triangles: 5.5, 8 and 9. Not offered, squares: 5, 6 and 7.5. With the cut at 7, everything to the right is called job, and two candidates are wrong: the triangle at 5.5 and the square at 7.5. With the cut at 7.75 only the triangle at 5.5 is wrong.">
  <style>.cutline-side { fill: var(--accent); fill-opacity: 0.12; } .cutline-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; } .cutline-ok { fill: var(--muted); } .cutline-wrong { fill: none; stroke: var(--accent); stroke-width: 1.8; }</style>
  <text class="fig-text" x="8.0" y="18.0">cut at 7: 2 wrong</text>
  <rect class="cutline-side" x="150.0" y="24" width="140.0" height="48"/>
  <path class="fig-line" d="M10 72.5 H290 M18.0 72 v4 M62.0 72 v4 M106.0 72 v4 M150.0 72 v4 M194.0 72 v4 M238.0 72 v4 M282.0 72 v4"/>
  <path class="cutline-cut" d="M150.0 24 V72"/>
  <path class="cutline-wrong" d="M84.0 42.5 L89.5 52.4 L78.5 52.4 Z"/>
  <rect class="cutline-ok" x="57.5" y="57.5" width="9.0" height="9.0"/>
  <path class="cutline-ok" d="M194.0 42.5 L199.5 52.4 L188.5 52.4 Z"/>
  <path class="cutline-ok" d="M238.0 42.5 L243.5 52.4 L232.5 52.4 Z"/>
  <rect class="cutline-ok" x="101.5" y="57.5" width="9.0" height="9.0"/>
  <rect class="cutline-wrong" x="167.5" y="57.5" width="9.0" height="9.0"/>
  <text class="fig-note" x="144.0" y="38.0" text-anchor="end">no job</text>
  <text class="fig-text" x="283.0" y="38.0" text-anchor="end">job</text>
  <text class="fig-note" x="18.0" y="88.0" text-anchor="middle">4</text>
  <text class="fig-note" x="62.0" y="88.0" text-anchor="middle">5</text>
  <text class="fig-note" x="106.0" y="88.0" text-anchor="middle">6</text>
  <text class="fig-note" x="150.0" y="88.0" text-anchor="middle">7</text>
  <text class="fig-note" x="194.0" y="88.0" text-anchor="middle">8</text>
  <text class="fig-note" x="238.0" y="88.0" text-anchor="middle">9</text>
  <text class="fig-note" x="282.0" y="88.0" text-anchor="middle">10</text>
  <text class="fig-text" x="8.0" y="130.0">cut at 7.75: 1 wrong</text>
  <rect class="cutline-side" x="183.0" y="136" width="107.0" height="48"/>
  <path class="fig-line" d="M10 184.5 H290 M18.0 184 v4 M62.0 184 v4 M106.0 184 v4 M150.0 184 v4 M194.0 184 v4 M238.0 184 v4 M282.0 184 v4"/>
  <path class="cutline-cut" d="M183.0 136 V184"/>
  <path class="cutline-wrong" d="M84.0 154.5 L89.5 164.4 L78.5 164.4 Z"/>
  <rect class="cutline-ok" x="57.5" y="169.5" width="9.0" height="9.0"/>
  <path class="cutline-ok" d="M194.0 154.5 L199.5 164.4 L188.5 164.4 Z"/>
  <path class="cutline-ok" d="M238.0 154.5 L243.5 164.4 L232.5 164.4 Z"/>
  <rect class="cutline-ok" x="101.5" y="169.5" width="9.0" height="9.0"/>
  <rect class="cutline-ok" x="167.5" y="169.5" width="9.0" height="9.0"/>
  <text class="fig-note" x="177.0" y="150.0" text-anchor="end">no job</text>
  <text class="fig-text" x="283.0" y="150.0" text-anchor="end">job</text>
  <text class="fig-note" x="18.0" y="200.0" text-anchor="middle">4</text>
  <text class="fig-note" x="62.0" y="200.0" text-anchor="middle">5</text>
  <text class="fig-note" x="106.0" y="200.0" text-anchor="middle">6</text>
  <text class="fig-note" x="150.0" y="200.0" text-anchor="middle">7</text>
  <text class="fig-note" x="194.0" y="200.0" text-anchor="middle">8</text>
  <text class="fig-note" x="238.0" y="200.0" text-anchor="middle">9</text>
  <text class="fig-note" x="282.0" y="200.0" text-anchor="middle">10</text>
  <text class="fig-note" x="290.0" y="220.0" text-anchor="end">CGPA</text>
  <path class="cutline-ok" d="M16.0 210.5 L21.5 220.4 L10.5 220.4 Z"/>
  <text class="fig-note" x="26.0" y="220.0">job</text>
  <rect class="cutline-ok" x="61.5" y="211.5" width="9.0" height="9.0"/>
  <text class="fig-note" x="76.0" y="220.0">no job</text>
  <rect class="cutline-wrong" x="129.5" y="211.5" width="9.0" height="9.0"/>
  <text class="fig-note" x="144.0" y="220.0">outline: wrong</text>
</svg>
```

```html figure=stages
<svg viewBox="0 0 300 234" role="img" aria-label="Two stages. Stage 1, inference: six training rows, each with x and the job label y, go into a model. Stage 2, decision: one candidate, x = (5, 7), goes into the same model, which gives P(job | x) = 0.4. That is cut at 0.5, and the label is 0, no job.">
  <style>.stages-split { fill: none; stroke: var(--line); }</style>
  <defs><marker id="stages-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 Z"/></marker></defs>
  <text class="fig-text" x="8.0" y="18.0">1. inference: learn</text>
  <rect id="stages-rows-box" class="fig-box" x="8.5" y="28.5" width="132" height="40" rx="4"/>
  <text class="fig-note" x="74.0" y="45.0" text-anchor="middle">6 training rows</text>
  <text class="fig-note" x="74.0" y="60.0" text-anchor="middle">x and job y</text>
  <rect id="stages-model-box" class="fig-box" x="188.5" y="28.5" width="104" height="40" rx="4"/>
  <text class="fig-text" x="240.0" y="52.0" text-anchor="middle">model</text>
  <path class="fig-line" d="M140.5 48.5 H188" marker-end="url(#stages-arrow)" data-to="stages-model-box"/>
  <path class="stages-split" d="M8 84.5 H292"/>
  <text class="fig-text" x="8.0" y="104.0">2. decision: apply and cut</text>
  <rect id="stages-x-box" class="fig-box" x="8.5" y="114.5" width="132" height="40" rx="4"/>
  <text class="fig-note" x="74.0" y="131.0" text-anchor="middle">one candidate</text>
  <text class="fig-note" x="74.0" y="146.0" text-anchor="middle">x = (5, 7)</text>
  <rect id="stages-same-box" class="fig-box" x="188.5" y="114.5" width="104" height="40" rx="4"/>
  <text class="fig-note" x="240.0" y="138.0" text-anchor="middle">same model</text>
  <path class="fig-line" d="M140.5 134.5 H188" marker-end="url(#stages-arrow)" data-to="stages-same-box"/>
  <rect id="stages-prob-box" class="fig-box" x="188.5" y="184.5" width="104" height="40" rx="4"/>
  <text class="fig-note" x="240.0" y="201.0" text-anchor="middle">P(job | x)</text>
  <text class="fig-text" x="240.0" y="216.0" text-anchor="middle">0.4</text>
  <path class="fig-line" d="M240.5 154.5 V184" marker-end="url(#stages-arrow)" data-to="stages-prob-box"/>
  <rect id="stages-label-box" class="fig-box fig-focus" x="8.5" y="184.5" width="104" height="40" rx="4"/>
  <text class="fig-note" x="60.0" y="201.0" text-anchor="middle">label</text>
  <text class="fig-text" x="60.0" y="216.0" text-anchor="middle">0, no job</text>
  <path class="fig-line" d="M188.5 204.5 H113" marker-end="url(#stages-arrow)" data-to="stages-label-box"/>
  <text class="fig-note" x="150.0" y="197.0" text-anchor="middle">cut at</text>
  <text class="fig-note" x="150.0" y="219.0" text-anchor="middle">0.5</text>
</svg>
```

```html figure=twocurves
<svg viewBox="0 0 300 244" role="img" aria-label="Two bell curves over CGPA with area 0.5 each: no job, centred at 6, and job, centred at 8. They cross at 7, where the cut stands. The tail of the job curve left of 7, area 0.079, is jobs missed. The tail of the no-job curve right of 7, area 0.079, is jobs wrongly offered.">
  <style>.twocurves-err { fill: var(--accent); fill-opacity: 0.35; } .twocurves-job { fill: none; stroke: var(--fg); stroke-width: 1.5; } .twocurves-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; } .twocurves-lead { fill: none; stroke: var(--muted); }</style>
  <path class="twocurves-err" d="M12.0 160.0 L15.5 160.0 L18.9 160.0 L22.3 160.0 L25.8 160.0 L29.2 160.0 L32.7 160.0 L36.2 160.0 L39.6 160.0 L43.0 160.0 L46.5 160.0 L49.9 160.0 L53.4 159.9 L56.8 159.9 L60.3 159.9 L63.8 159.8 L67.2 159.7 L70.7 159.6 L74.1 159.4 L77.6 159.2 L81.0 158.9 L84.4 158.6 L87.9 158.1 L91.3 157.5 L94.8 156.7 L98.2 155.8 L101.7 154.6 L105.2 153.2 L108.6 151.5 L112.1 149.4 L115.5 147.0 L118.9 144.3 L122.4 141.1 L125.8 137.4 L129.3 133.4 L132.8 128.9 L136.2 124.1 L139.7 118.9 L143.1 113.4 L146.6 107.7 L150.0 101.9 L150.0 160.0 L146.6 160.0 L143.1 160.0 L139.7 160.0 L136.2 160.0 L132.8 160.0 L129.3 160.0 L125.8 160.0 L122.4 160.0 L118.9 160.0 L115.5 160.0 L112.1 160.0 L108.6 160.0 L105.2 160.0 L101.7 160.0 L98.2 160.0 L94.8 160.0 L91.3 160.0 L87.9 160.0 L84.4 160.0 L81.0 160.0 L77.6 160.0 L74.1 160.0 L70.7 160.0 L67.2 160.0 L63.8 160.0 L60.3 160.0 L56.8 160.0 L53.4 160.0 L49.9 160.0 L46.5 160.0 L43.0 160.0 L39.6 160.0 L36.2 160.0 L32.7 160.0 L29.2 160.0 L25.8 160.0 L22.3 160.0 L18.9 160.0 L15.5 160.0 L12.0 160.0 Z"/>
  <path class="twocurves-err" d="M150.0 101.9 L153.4 107.7 L156.9 113.4 L160.3 118.9 L163.8 124.1 L167.2 128.9 L170.7 133.4 L174.2 137.4 L177.6 141.1 L181.1 144.3 L184.5 147.0 L187.9 149.4 L191.4 151.5 L194.9 153.2 L198.3 154.6 L201.8 155.8 L205.2 156.7 L208.6 157.5 L212.1 158.1 L215.6 158.6 L219.0 158.9 L222.4 159.2 L225.9 159.4 L229.4 159.6 L232.8 159.7 L236.2 159.8 L239.7 159.9 L243.1 159.9 L246.6 159.9 L250.1 160.0 L253.5 160.0 L256.9 160.0 L260.4 160.0 L263.9 160.0 L267.3 160.0 L270.8 160.0 L274.2 160.0 L277.6 160.0 L281.1 160.0 L284.6 160.0 L288.0 160.0 L288.0 160.0 L284.6 160.0 L281.1 160.0 L277.6 160.0 L274.2 160.0 L270.8 160.0 L267.3 160.0 L263.9 160.0 L260.4 160.0 L256.9 160.0 L253.5 160.0 L250.1 160.0 L246.6 160.0 L243.1 160.0 L239.7 160.0 L236.2 160.0 L232.8 160.0 L229.4 160.0 L225.9 160.0 L222.4 160.0 L219.0 160.0 L215.6 160.0 L212.1 160.0 L208.6 160.0 L205.2 160.0 L201.8 160.0 L198.3 160.0 L194.9 160.0 L191.4 160.0 L187.9 160.0 L184.5 160.0 L181.1 160.0 L177.6 160.0 L174.2 160.0 L170.7 160.0 L167.2 160.0 L163.8 160.0 L160.3 160.0 L156.9 160.0 L153.4 160.0 L150.0 160.0 Z"/>
  <path class="fig-line" d="M10 160.5 H290 M46.5 160 v4 M81.0 160 v4 M115.5 160 v4 M150.0 160 v4 M184.5 160 v4 M219.0 160 v4 M253.5 160 v4"/>
  <path class="fig-line" d="M12.0 158.9 L15.5 158.6 L18.9 158.1 L22.3 157.5 L25.8 156.7 L29.2 155.8 L32.7 154.6 L36.2 153.2 L39.6 151.5 L43.0 149.4 L46.5 147.0 L49.9 144.3 L53.4 141.1 L56.8 137.4 L60.3 133.4 L63.8 128.9 L67.2 124.1 L70.7 118.9 L74.1 113.4 L77.6 107.7 L81.0 101.9 L84.4 96.1 L87.9 90.5 L91.3 85.1 L94.8 80.0 L98.2 75.5 L101.7 71.6 L105.2 68.5 L108.6 66.1 L112.1 64.7 L115.5 64.3 L118.9 64.7 L122.4 66.1 L125.8 68.5 L129.3 71.6 L132.8 75.5 L136.2 80.0 L139.7 85.1 L143.1 90.5 L146.6 96.1 L150.0 101.9 L153.4 107.7 L156.9 113.4 L160.3 118.9 L163.8 124.1 L167.2 128.9 L170.7 133.4 L174.2 137.4 L177.6 141.1 L181.1 144.3 L184.5 147.0 L187.9 149.4 L191.4 151.5 L194.9 153.2 L198.3 154.6 L201.8 155.8 L205.2 156.7 L208.6 157.5 L212.1 158.1 L215.6 158.6 L219.0 158.9 L222.4 159.2 L225.9 159.4 L229.4 159.6 L232.8 159.7 L236.2 159.8 L239.7 159.9 L243.1 159.9 L246.6 159.9 L250.1 160.0 L253.5 160.0 L256.9 160.0 L260.4 160.0 L263.9 160.0 L267.3 160.0 L270.8 160.0 L274.2 160.0 L277.6 160.0 L281.1 160.0 L284.6 160.0 L288.0 160.0"/>
  <path class="twocurves-job" d="M12.0 160.0 L15.5 160.0 L18.9 160.0 L22.3 160.0 L25.8 160.0 L29.2 160.0 L32.7 160.0 L36.2 160.0 L39.6 160.0 L43.0 160.0 L46.5 160.0 L49.9 160.0 L53.4 159.9 L56.8 159.9 L60.3 159.9 L63.8 159.8 L67.2 159.7 L70.7 159.6 L74.1 159.4 L77.6 159.2 L81.0 158.9 L84.4 158.6 L87.9 158.1 L91.3 157.5 L94.8 156.7 L98.2 155.8 L101.7 154.6 L105.2 153.2 L108.6 151.5 L112.1 149.4 L115.5 147.0 L118.9 144.3 L122.4 141.1 L125.8 137.4 L129.3 133.4 L132.8 128.9 L136.2 124.1 L139.7 118.9 L143.1 113.4 L146.6 107.7 L150.0 101.9 L153.4 96.1 L156.9 90.5 L160.3 85.1 L163.8 80.0 L167.2 75.5 L170.7 71.6 L174.2 68.5 L177.6 66.1 L181.1 64.7 L184.5 64.3 L187.9 64.7 L191.4 66.1 L194.9 68.5 L198.3 71.6 L201.8 75.5 L205.2 80.0 L208.6 85.1 L212.1 90.5 L215.6 96.1 L219.0 101.9 L222.4 107.7 L225.9 113.4 L229.4 118.9 L232.8 124.1 L236.2 128.9 L239.7 133.4 L243.1 137.4 L246.6 141.1 L250.1 144.3 L253.5 147.0 L256.9 149.4 L260.4 151.5 L263.9 153.2 L267.3 154.6 L270.8 155.8 L274.2 156.7 L277.6 157.5 L281.1 158.1 L284.6 158.6 L288.0 158.9"/>
  <path class="twocurves-cut" d="M150.0 24 V160"/>
  <text class="fig-text" x="150.0" y="18.0" text-anchor="middle">cut at 7</text>
  <text class="fig-note" x="10.0" y="36.0">R<tspan dy="3">2</tspan><tspan dy="-3">: say no job</tspan></text>
  <text class="fig-note" x="290.0" y="36.0" text-anchor="end">R<tspan dy="3">1</tspan><tspan dy="-3">: say job</tspan></text>
  <text class="fig-note" x="113.5" y="58.0" text-anchor="middle">no job</text>
  <text class="fig-text" x="186.5" y="58.0" text-anchor="middle">job</text>
  <text class="fig-note" x="46.5" y="176.0" text-anchor="middle">4</text>
  <text class="fig-note" x="81.0" y="176.0" text-anchor="middle">5</text>
  <text class="fig-note" x="115.5" y="176.0" text-anchor="middle">6</text>
  <text class="fig-note" x="150.0" y="176.0" text-anchor="middle">7</text>
  <text class="fig-note" x="184.5" y="176.0" text-anchor="middle">8</text>
  <text class="fig-note" x="219.0" y="176.0" text-anchor="middle">9</text>
  <text class="fig-note" x="253.5" y="176.0" text-anchor="middle">10</text>
  <path class="twocurves-lead" d="M136.2 150 V188 M163.8 150 V188"/>
  <text class="fig-text" x="142.2" y="202.0" text-anchor="end">job missed</text>
  <text class="fig-text" x="142.2" y="217.0" text-anchor="end">0.079</text>
  <text class="fig-text" x="157.8" y="202.0">wrongly offered</text>
  <text class="fig-text" x="157.8" y="217.0">0.079</text>
  <text class="fig-note" x="10.0" y="236.0">across: CGPA</text>
</svg>
```

```html figure=cuts
<svg viewBox="0 0 300 342" role="img" aria-label="The same two bell curves three times, with the cut at 6, 7 and 8. The grey area under both curves, 0.159, is the same each time. With the cut at 6 or at 8 there is an extra highlighted area of 0.103 between the curves, so the chance of a mistake is 0.261. With the cut at 7 there is no extra area, and it is 0.159.">
  <style>.cuts-both { fill: var(--muted); fill-opacity: 0.3; } .cuts-extra { fill: var(--accent); fill-opacity: 0.75; } .cuts-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; }</style>
  <text class="fig-text" x="8.0" y="18.0">cut at 6</text>
  <text class="fig-text" x="292.0" y="18.0" text-anchor="end">mistakes 0.261</text>
  <path class="cuts-both" d="M12.0 92.0 L18.9 92.0 L25.8 92.0 L32.7 92.0 L39.6 92.0 L46.5 92.0 L53.4 92.0 L60.3 91.9 L67.2 91.8 L74.1 91.6 L81.0 91.3 L87.9 90.8 L94.8 89.9 L101.7 88.5 L108.6 86.5 L115.5 83.6 L122.4 79.8 L129.3 74.8 L136.2 68.8 L143.1 61.9 L150.0 54.5 L156.9 61.9 L163.8 68.8 L170.7 74.8 L177.6 79.8 L184.5 83.6 L191.4 86.5 L198.3 88.5 L205.2 89.9 L212.1 90.8 L219.0 91.3 L225.9 91.6 L232.8 91.8 L239.7 91.9 L246.6 92.0 L253.5 92.0 L260.4 92.0 L267.3 92.0 L274.2 92.0 L281.1 92.0 L288.0 92.0 L288.0 92.0 L281.1 92.0 L274.2 92.0 L267.3 92.0 L260.4 92.0 L253.5 92.0 L246.6 92.0 L239.7 92.0 L232.8 92.0 L225.9 92.0 L219.0 92.0 L212.1 92.0 L205.2 92.0 L198.3 92.0 L191.4 92.0 L184.5 92.0 L177.6 92.0 L170.7 92.0 L163.8 92.0 L156.9 92.0 L150.0 92.0 L143.1 92.0 L136.2 92.0 L129.3 92.0 L122.4 92.0 L115.5 92.0 L108.6 92.0 L101.7 92.0 L94.8 92.0 L87.9 92.0 L81.0 92.0 L74.1 92.0 L67.2 92.0 L60.3 92.0 L53.4 92.0 L46.5 92.0 L39.6 92.0 L32.7 92.0 L25.8 92.0 L18.9 92.0 L12.0 92.0 Z"/>
  <path class="cuts-extra" d="M115.5 30.2 L117.2 30.2 L118.9 30.5 L120.7 30.9 L122.4 31.4 L124.1 32.1 L125.8 32.9 L127.6 33.8 L129.3 34.9 L131.0 36.1 L132.8 37.4 L134.5 38.8 L136.2 40.4 L137.9 41.9 L139.7 43.6 L141.4 45.3 L143.1 47.1 L144.8 48.9 L146.6 50.8 L148.3 52.6 L150.0 54.5 L150.0 54.5 L148.3 56.4 L146.6 58.2 L144.8 60.1 L143.1 61.9 L141.4 63.7 L139.7 65.4 L137.9 67.1 L136.2 68.8 L134.5 70.4 L132.8 71.9 L131.0 73.4 L129.3 74.8 L127.6 76.1 L125.8 77.4 L124.1 78.6 L122.4 79.8 L120.7 80.8 L118.9 81.8 L117.2 82.8 L115.5 83.6 Z"/>
  <path class="fig-line" d="M10 92.5 H290 M46.5 92 v4 M81.0 92 v4 M115.5 92 v4 M150.0 92 v4 M184.5 92 v4 M219.0 92 v4 M253.5 92 v4"/>
  <path class="fig-line" d="M12.0 91.3 L15.5 91.1 L18.9 90.8 L22.3 90.4 L25.8 89.9 L29.2 89.3 L32.7 88.5 L36.2 87.6 L39.6 86.5 L43.0 85.2 L46.5 83.6 L49.9 81.8 L53.4 79.8 L56.8 77.4 L60.3 74.8 L63.8 71.9 L67.2 68.8 L70.7 65.4 L74.1 61.9 L77.6 58.2 L81.0 54.5 L84.4 50.8 L87.9 47.1 L91.3 43.6 L94.8 40.4 L98.2 37.4 L101.7 34.9 L105.2 32.9 L108.6 31.4 L112.1 30.5 L115.5 30.2 L118.9 30.5 L122.4 31.4 L125.8 32.9 L129.3 34.9 L132.8 37.4 L136.2 40.4 L139.7 43.6 L143.1 47.1 L146.6 50.8 L150.0 54.5 L153.4 58.2 L156.9 61.9 L160.3 65.4 L163.8 68.8 L167.2 71.9 L170.7 74.8 L174.2 77.4 L177.6 79.8 L181.1 81.8 L184.5 83.6 L187.9 85.2 L191.4 86.5 L194.9 87.6 L198.3 88.5 L201.8 89.3 L205.2 89.9 L208.6 90.4 L212.1 90.8 L215.6 91.1 L219.0 91.3 L222.4 91.5 L225.9 91.6 L229.4 91.7 L232.8 91.8 L236.2 91.9 L239.7 91.9 L243.1 91.9 L246.6 92.0 L250.1 92.0 L253.5 92.0 L256.9 92.0 L260.4 92.0 L263.9 92.0 L267.3 92.0 L270.8 92.0 L274.2 92.0 L277.6 92.0 L281.1 92.0 L284.6 92.0 L288.0 92.0"/>
  <path class="fig-line" d="M12.0 92.0 L15.5 92.0 L18.9 92.0 L22.3 92.0 L25.8 92.0 L29.2 92.0 L32.7 92.0 L36.2 92.0 L39.6 92.0 L43.0 92.0 L46.5 92.0 L49.9 92.0 L53.4 92.0 L56.8 91.9 L60.3 91.9 L63.8 91.9 L67.2 91.8 L70.7 91.7 L74.1 91.6 L77.6 91.5 L81.0 91.3 L84.4 91.1 L87.9 90.8 L91.3 90.4 L94.8 89.9 L98.2 89.3 L101.7 88.5 L105.2 87.6 L108.6 86.5 L112.1 85.2 L115.5 83.6 L118.9 81.8 L122.4 79.8 L125.8 77.4 L129.3 74.8 L132.8 71.9 L136.2 68.8 L139.7 65.4 L143.1 61.9 L146.6 58.2 L150.0 54.5 L153.4 50.8 L156.9 47.1 L160.3 43.6 L163.8 40.4 L167.2 37.4 L170.7 34.9 L174.2 32.9 L177.6 31.4 L181.1 30.5 L184.5 30.2 L187.9 30.5 L191.4 31.4 L194.9 32.9 L198.3 34.9 L201.8 37.4 L205.2 40.4 L208.6 43.6 L212.1 47.1 L215.6 50.8 L219.0 54.5 L222.4 58.2 L225.9 61.9 L229.4 65.4 L232.8 68.8 L236.2 71.9 L239.7 74.8 L243.1 77.4 L246.6 79.8 L250.1 81.8 L253.5 83.6 L256.9 85.2 L260.4 86.5 L263.9 87.6 L267.3 88.5 L270.8 89.3 L274.2 89.9 L277.6 90.4 L281.1 90.8 L284.6 91.1 L288.0 91.3"/>
  <path class="cuts-cut" d="M115.5 22 V92"/>
  <text class="fig-note" x="292.0" y="52.0" text-anchor="end">extra 0.103</text>
  <path class="fig-line" d="M132.8 48 H214"/>
  <text class="fig-text" x="8.0" y="122.0">cut at 7</text>
  <text class="fig-text" x="292.0" y="122.0" text-anchor="end">mistakes 0.159</text>
  <path class="cuts-both" d="M12.0 196.0 L18.9 196.0 L25.8 196.0 L32.7 196.0 L39.6 196.0 L46.5 196.0 L53.4 196.0 L60.3 195.9 L67.2 195.8 L74.1 195.6 L81.0 195.3 L87.9 194.8 L94.8 193.9 L101.7 192.5 L108.6 190.5 L115.5 187.6 L122.4 183.8 L129.3 178.8 L136.2 172.8 L143.1 165.9 L150.0 158.5 L156.9 165.9 L163.8 172.8 L170.7 178.8 L177.6 183.8 L184.5 187.6 L191.4 190.5 L198.3 192.5 L205.2 193.9 L212.1 194.8 L219.0 195.3 L225.9 195.6 L232.8 195.8 L239.7 195.9 L246.6 196.0 L253.5 196.0 L260.4 196.0 L267.3 196.0 L274.2 196.0 L281.1 196.0 L288.0 196.0 L288.0 196.0 L281.1 196.0 L274.2 196.0 L267.3 196.0 L260.4 196.0 L253.5 196.0 L246.6 196.0 L239.7 196.0 L232.8 196.0 L225.9 196.0 L219.0 196.0 L212.1 196.0 L205.2 196.0 L198.3 196.0 L191.4 196.0 L184.5 196.0 L177.6 196.0 L170.7 196.0 L163.8 196.0 L156.9 196.0 L150.0 196.0 L143.1 196.0 L136.2 196.0 L129.3 196.0 L122.4 196.0 L115.5 196.0 L108.6 196.0 L101.7 196.0 L94.8 196.0 L87.9 196.0 L81.0 196.0 L74.1 196.0 L67.2 196.0 L60.3 196.0 L53.4 196.0 L46.5 196.0 L39.6 196.0 L32.7 196.0 L25.8 196.0 L18.9 196.0 L12.0 196.0 Z"/>
  <path class="fig-line" d="M10 196.5 H290 M46.5 196 v4 M81.0 196 v4 M115.5 196 v4 M150.0 196 v4 M184.5 196 v4 M219.0 196 v4 M253.5 196 v4"/>
  <path class="fig-line" d="M12.0 195.3 L15.5 195.1 L18.9 194.8 L22.3 194.4 L25.8 193.9 L29.2 193.3 L32.7 192.5 L36.2 191.6 L39.6 190.5 L43.0 189.2 L46.5 187.6 L49.9 185.8 L53.4 183.8 L56.8 181.4 L60.3 178.8 L63.8 175.9 L67.2 172.8 L70.7 169.4 L74.1 165.9 L77.6 162.2 L81.0 158.5 L84.4 154.8 L87.9 151.1 L91.3 147.6 L94.8 144.4 L98.2 141.4 L101.7 138.9 L105.2 136.9 L108.6 135.4 L112.1 134.5 L115.5 134.2 L118.9 134.5 L122.4 135.4 L125.8 136.9 L129.3 138.9 L132.8 141.4 L136.2 144.4 L139.7 147.6 L143.1 151.1 L146.6 154.8 L150.0 158.5 L153.4 162.2 L156.9 165.9 L160.3 169.4 L163.8 172.8 L167.2 175.9 L170.7 178.8 L174.2 181.4 L177.6 183.8 L181.1 185.8 L184.5 187.6 L187.9 189.2 L191.4 190.5 L194.9 191.6 L198.3 192.5 L201.8 193.3 L205.2 193.9 L208.6 194.4 L212.1 194.8 L215.6 195.1 L219.0 195.3 L222.4 195.5 L225.9 195.6 L229.4 195.7 L232.8 195.8 L236.2 195.9 L239.7 195.9 L243.1 195.9 L246.6 196.0 L250.1 196.0 L253.5 196.0 L256.9 196.0 L260.4 196.0 L263.9 196.0 L267.3 196.0 L270.8 196.0 L274.2 196.0 L277.6 196.0 L281.1 196.0 L284.6 196.0 L288.0 196.0"/>
  <path class="fig-line" d="M12.0 196.0 L15.5 196.0 L18.9 196.0 L22.3 196.0 L25.8 196.0 L29.2 196.0 L32.7 196.0 L36.2 196.0 L39.6 196.0 L43.0 196.0 L46.5 196.0 L49.9 196.0 L53.4 196.0 L56.8 195.9 L60.3 195.9 L63.8 195.9 L67.2 195.8 L70.7 195.7 L74.1 195.6 L77.6 195.5 L81.0 195.3 L84.4 195.1 L87.9 194.8 L91.3 194.4 L94.8 193.9 L98.2 193.3 L101.7 192.5 L105.2 191.6 L108.6 190.5 L112.1 189.2 L115.5 187.6 L118.9 185.8 L122.4 183.8 L125.8 181.4 L129.3 178.8 L132.8 175.9 L136.2 172.8 L139.7 169.4 L143.1 165.9 L146.6 162.2 L150.0 158.5 L153.4 154.8 L156.9 151.1 L160.3 147.6 L163.8 144.4 L167.2 141.4 L170.7 138.9 L174.2 136.9 L177.6 135.4 L181.1 134.5 L184.5 134.2 L187.9 134.5 L191.4 135.4 L194.9 136.9 L198.3 138.9 L201.8 141.4 L205.2 144.4 L208.6 147.6 L212.1 151.1 L215.6 154.8 L219.0 158.5 L222.4 162.2 L225.9 165.9 L229.4 169.4 L232.8 172.8 L236.2 175.9 L239.7 178.8 L243.1 181.4 L246.6 183.8 L250.1 185.8 L253.5 187.6 L256.9 189.2 L260.4 190.5 L263.9 191.6 L267.3 192.5 L270.8 193.3 L274.2 193.9 L277.6 194.4 L281.1 194.8 L284.6 195.1 L288.0 195.3"/>
  <path class="cuts-cut" d="M150.0 126 V196"/>
  <text class="fig-text" x="8.0" y="226.0">cut at 8</text>
  <text class="fig-text" x="292.0" y="226.0" text-anchor="end">mistakes 0.261</text>
  <path class="cuts-both" d="M12.0 300.0 L18.9 300.0 L25.8 300.0 L32.7 300.0 L39.6 300.0 L46.5 300.0 L53.4 300.0 L60.3 299.9 L67.2 299.8 L74.1 299.6 L81.0 299.3 L87.9 298.8 L94.8 297.9 L101.7 296.5 L108.6 294.5 L115.5 291.6 L122.4 287.8 L129.3 282.8 L136.2 276.8 L143.1 269.9 L150.0 262.5 L156.9 269.9 L163.8 276.8 L170.7 282.8 L177.6 287.8 L184.5 291.6 L191.4 294.5 L198.3 296.5 L205.2 297.9 L212.1 298.8 L219.0 299.3 L225.9 299.6 L232.8 299.8 L239.7 299.9 L246.6 300.0 L253.5 300.0 L260.4 300.0 L267.3 300.0 L274.2 300.0 L281.1 300.0 L288.0 300.0 L288.0 300.0 L281.1 300.0 L274.2 300.0 L267.3 300.0 L260.4 300.0 L253.5 300.0 L246.6 300.0 L239.7 300.0 L232.8 300.0 L225.9 300.0 L219.0 300.0 L212.1 300.0 L205.2 300.0 L198.3 300.0 L191.4 300.0 L184.5 300.0 L177.6 300.0 L170.7 300.0 L163.8 300.0 L156.9 300.0 L150.0 300.0 L143.1 300.0 L136.2 300.0 L129.3 300.0 L122.4 300.0 L115.5 300.0 L108.6 300.0 L101.7 300.0 L94.8 300.0 L87.9 300.0 L81.0 300.0 L74.1 300.0 L67.2 300.0 L60.3 300.0 L53.4 300.0 L46.5 300.0 L39.6 300.0 L32.7 300.0 L25.8 300.0 L18.9 300.0 L12.0 300.0 Z"/>
  <path class="cuts-extra" d="M150.0 262.5 L151.7 260.6 L153.4 258.8 L155.2 256.9 L156.9 255.1 L158.6 253.3 L160.3 251.6 L162.1 249.9 L163.8 248.4 L165.5 246.8 L167.2 245.4 L169.0 244.1 L170.7 242.9 L172.4 241.8 L174.2 240.9 L175.9 240.1 L177.6 239.4 L179.3 238.9 L181.1 238.5 L182.8 238.2 L184.5 238.2 L184.5 291.6 L182.8 290.8 L181.1 289.8 L179.3 288.8 L177.6 287.8 L175.9 286.6 L174.2 285.4 L172.4 284.1 L170.7 282.8 L169.0 281.4 L167.2 279.9 L165.5 278.4 L163.8 276.8 L162.1 275.1 L160.3 273.4 L158.6 271.7 L156.9 269.9 L155.2 268.1 L153.4 266.2 L151.7 264.4 L150.0 262.5 Z"/>
  <path class="fig-line" d="M10 300.5 H290 M46.5 300 v4 M81.0 300 v4 M115.5 300 v4 M150.0 300 v4 M184.5 300 v4 M219.0 300 v4 M253.5 300 v4"/>
  <path class="fig-line" d="M12.0 299.3 L15.5 299.1 L18.9 298.8 L22.3 298.4 L25.8 297.9 L29.2 297.3 L32.7 296.5 L36.2 295.6 L39.6 294.5 L43.0 293.2 L46.5 291.6 L49.9 289.8 L53.4 287.8 L56.8 285.4 L60.3 282.8 L63.8 279.9 L67.2 276.8 L70.7 273.4 L74.1 269.9 L77.6 266.2 L81.0 262.5 L84.4 258.8 L87.9 255.1 L91.3 251.6 L94.8 248.4 L98.2 245.4 L101.7 242.9 L105.2 240.9 L108.6 239.4 L112.1 238.5 L115.5 238.2 L118.9 238.5 L122.4 239.4 L125.8 240.9 L129.3 242.9 L132.8 245.4 L136.2 248.4 L139.7 251.6 L143.1 255.1 L146.6 258.8 L150.0 262.5 L153.4 266.2 L156.9 269.9 L160.3 273.4 L163.8 276.8 L167.2 279.9 L170.7 282.8 L174.2 285.4 L177.6 287.8 L181.1 289.8 L184.5 291.6 L187.9 293.2 L191.4 294.5 L194.9 295.6 L198.3 296.5 L201.8 297.3 L205.2 297.9 L208.6 298.4 L212.1 298.8 L215.6 299.1 L219.0 299.3 L222.4 299.5 L225.9 299.6 L229.4 299.7 L232.8 299.8 L236.2 299.9 L239.7 299.9 L243.1 299.9 L246.6 300.0 L250.1 300.0 L253.5 300.0 L256.9 300.0 L260.4 300.0 L263.9 300.0 L267.3 300.0 L270.8 300.0 L274.2 300.0 L277.6 300.0 L281.1 300.0 L284.6 300.0 L288.0 300.0"/>
  <path class="fig-line" d="M12.0 300.0 L15.5 300.0 L18.9 300.0 L22.3 300.0 L25.8 300.0 L29.2 300.0 L32.7 300.0 L36.2 300.0 L39.6 300.0 L43.0 300.0 L46.5 300.0 L49.9 300.0 L53.4 300.0 L56.8 299.9 L60.3 299.9 L63.8 299.9 L67.2 299.8 L70.7 299.7 L74.1 299.6 L77.6 299.5 L81.0 299.3 L84.4 299.1 L87.9 298.8 L91.3 298.4 L94.8 297.9 L98.2 297.3 L101.7 296.5 L105.2 295.6 L108.6 294.5 L112.1 293.2 L115.5 291.6 L118.9 289.8 L122.4 287.8 L125.8 285.4 L129.3 282.8 L132.8 279.9 L136.2 276.8 L139.7 273.4 L143.1 269.9 L146.6 266.2 L150.0 262.5 L153.4 258.8 L156.9 255.1 L160.3 251.6 L163.8 248.4 L167.2 245.4 L170.7 242.9 L174.2 240.9 L177.6 239.4 L181.1 238.5 L184.5 238.2 L187.9 238.5 L191.4 239.4 L194.9 240.9 L198.3 242.9 L201.8 245.4 L205.2 248.4 L208.6 251.6 L212.1 255.1 L215.6 258.8 L219.0 262.5 L222.4 266.2 L225.9 269.9 L229.4 273.4 L232.8 276.8 L236.2 279.9 L239.7 282.8 L243.1 285.4 L246.6 287.8 L250.1 289.8 L253.5 291.6 L256.9 293.2 L260.4 294.5 L263.9 295.6 L267.3 296.5 L270.8 297.3 L274.2 297.9 L277.6 298.4 L281.1 298.8 L284.6 299.1 L288.0 299.3"/>
  <path class="cuts-cut" d="M184.5 230 V300"/>
  <text class="fig-note" x="8.0" y="260.0">extra 0.103</text>
  <path class="fig-line" d="M86 256 H167.2"/>
  <text class="fig-note" x="46.5" y="316.0" text-anchor="middle">4</text>
  <text class="fig-note" x="81.0" y="316.0" text-anchor="middle">5</text>
  <text class="fig-note" x="115.5" y="316.0" text-anchor="middle">6</text>
  <text class="fig-note" x="150.0" y="316.0" text-anchor="middle">7</text>
  <text class="fig-note" x="184.5" y="316.0" text-anchor="middle">8</text>
  <text class="fig-note" x="219.0" y="316.0" text-anchor="middle">9</text>
  <text class="fig-note" x="253.5" y="316.0" text-anchor="middle">10</text>
  <text class="fig-note" x="150.0" y="334.0" text-anchor="middle">CGPA</text>
</svg>
```

```html figure=priors
<svg viewBox="0 0 300 276" role="img" aria-label="Two panels over the same CGPA axis. Top: half of the candidates get a job, the two curves are equally tall and cross at 7. Bottom: 1 in 5 gets a job, the no-job curve is four times as tall as the job curve, and they cross at 7.69. A dashed line marks the old crossing at 7.">
  <style>.priors-job { fill: none; stroke: var(--fg); stroke-width: 1.5; } .priors-cut { fill: none; stroke: var(--accent); stroke-width: 1.8; } .priors-old { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; } .priors-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 1.8; }</style>
  <text class="fig-text" x="8.0" y="18.0">half get a job</text>
  <text class="fig-text" x="292.0" y="18.0" text-anchor="end">crossing at 7</text>
  <path class="fig-line" d="M10 104.5 H290 M46.5 104 v4 M81.0 104 v4 M115.5 104 v4 M150.0 104 v4 M184.5 104 v4 M219.0 104 v4 M253.5 104 v4"/>
  <path class="fig-line" d="M12.0 103.4 L15.5 103.3 L18.9 103.0 L22.3 102.7 L25.8 102.3 L29.2 101.8 L32.7 101.2 L36.2 100.5 L39.6 99.6 L43.0 98.5 L46.5 97.3 L49.9 95.8 L53.4 94.1 L56.8 92.2 L60.3 90.1 L63.8 87.8 L67.2 85.3 L70.7 82.6 L74.1 79.7 L77.6 76.8 L81.0 73.8 L84.4 70.7 L87.9 67.8 L91.3 65.0 L94.8 62.3 L98.2 60.0 L101.7 58.0 L105.2 56.3 L108.6 55.1 L112.1 54.4 L115.5 54.1 L118.9 54.4 L122.4 55.1 L125.8 56.3 L129.3 58.0 L132.8 60.0 L136.2 62.3 L139.7 65.0 L143.1 67.8 L146.6 70.7 L150.0 73.8 L153.4 76.8 L156.9 79.7 L160.3 82.6 L163.8 85.3 L167.2 87.8 L170.7 90.1 L174.2 92.2 L177.6 94.1 L181.1 95.8 L184.5 97.3 L187.9 98.5 L191.4 99.6 L194.9 100.5 L198.3 101.2 L201.8 101.8 L205.2 102.3 L208.6 102.7 L212.1 103.0 L215.6 103.3 L219.0 103.4 L222.4 103.6 L225.9 103.7 L229.4 103.8 L232.8 103.8 L236.2 103.9 L239.7 103.9 L243.1 103.9 L246.6 104.0 L250.1 104.0 L253.5 104.0 L256.9 104.0 L260.4 104.0 L263.9 104.0 L267.3 104.0 L270.8 104.0 L274.2 104.0 L277.6 104.0 L281.1 104.0 L284.6 104.0 L288.0 104.0"/>
  <path class="priors-job" d="M12.0 104.0 L15.5 104.0 L18.9 104.0 L22.3 104.0 L25.8 104.0 L29.2 104.0 L32.7 104.0 L36.2 104.0 L39.6 104.0 L43.0 104.0 L46.5 104.0 L49.9 104.0 L53.4 104.0 L56.8 103.9 L60.3 103.9 L63.8 103.9 L67.2 103.8 L70.7 103.8 L74.1 103.7 L77.6 103.6 L81.0 103.4 L84.4 103.3 L87.9 103.0 L91.3 102.7 L94.8 102.3 L98.2 101.8 L101.7 101.2 L105.2 100.5 L108.6 99.6 L112.1 98.5 L115.5 97.3 L118.9 95.8 L122.4 94.1 L125.8 92.2 L129.3 90.1 L132.8 87.8 L136.2 85.3 L139.7 82.6 L143.1 79.7 L146.6 76.8 L150.0 73.8 L153.4 70.7 L156.9 67.8 L160.3 65.0 L163.8 62.3 L167.2 60.0 L170.7 58.0 L174.2 56.3 L177.6 55.1 L181.1 54.4 L184.5 54.1 L187.9 54.4 L191.4 55.1 L194.9 56.3 L198.3 58.0 L201.8 60.0 L205.2 62.3 L208.6 65.0 L212.1 67.8 L215.6 70.7 L219.0 73.8 L222.4 76.8 L225.9 79.7 L229.4 82.6 L232.8 85.3 L236.2 87.8 L239.7 90.1 L243.1 92.2 L246.6 94.1 L250.1 95.8 L253.5 97.3 L256.9 98.5 L260.4 99.6 L263.9 100.5 L267.3 101.2 L270.8 101.8 L274.2 102.3 L277.6 102.7 L281.1 103.0 L284.6 103.3 L288.0 103.4"/>
  <path class="priors-cut" d="M150.0 34 V104"/>
  <circle class="priors-ring" cx="150.0" cy="73.8" r="5"/>
  <text class="fig-note" x="81.5" y="58.0" text-anchor="end">no job</text>
  <text class="fig-text" x="210.5" y="58.0">job</text>
  <text class="fig-note" x="46.5" y="120.0" text-anchor="middle">4</text>
  <text class="fig-note" x="81.0" y="120.0" text-anchor="middle">5</text>
  <text class="fig-note" x="115.5" y="120.0" text-anchor="middle">6</text>
  <text class="fig-note" x="150.0" y="120.0" text-anchor="middle">7</text>
  <text class="fig-note" x="184.5" y="120.0" text-anchor="middle">8</text>
  <text class="fig-note" x="219.0" y="120.0" text-anchor="middle">9</text>
  <text class="fig-note" x="253.5" y="120.0" text-anchor="middle">10</text>
  <text class="fig-text" x="8.0" y="148.0">1 in 5 gets a job</text>
  <text class="fig-text" x="292.0" y="148.0" text-anchor="end">crossing at 7.69</text>
  <path class="fig-line" d="M10 234.5 H290 M46.5 234 v4 M81.0 234 v4 M115.5 234 v4 M150.0 234 v4 M184.5 234 v4 M219.0 234 v4 M253.5 234 v4"/>
  <path class="fig-line" d="M12.0 233.1 L15.5 232.8 L18.9 232.4 L22.3 231.9 L25.8 231.3 L29.2 230.5 L32.7 229.5 L36.2 228.3 L39.6 226.9 L43.0 225.2 L46.5 223.2 L49.9 220.9 L53.4 218.2 L56.8 215.2 L60.3 211.8 L63.8 208.1 L67.2 204.1 L70.7 199.7 L74.1 195.2 L77.6 190.4 L81.0 185.6 L84.4 180.8 L87.9 176.1 L91.3 171.5 L94.8 167.4 L98.2 163.6 L101.7 160.3 L105.2 157.7 L108.6 155.8 L112.1 154.6 L115.5 154.2 L118.9 154.6 L122.4 155.8 L125.8 157.7 L129.3 160.3 L132.8 163.6 L136.2 167.4 L139.7 171.5 L143.1 176.1 L146.6 180.8 L150.0 185.6 L153.4 190.4 L156.9 195.2 L160.3 199.7 L163.8 204.1 L167.2 208.1 L170.7 211.8 L174.2 215.2 L177.6 218.2 L181.1 220.9 L184.5 223.2 L187.9 225.2 L191.4 226.9 L194.9 228.3 L198.3 229.5 L201.8 230.5 L205.2 231.3 L208.6 231.9 L212.1 232.4 L215.6 232.8 L219.0 233.1 L222.4 233.3 L225.9 233.5 L229.4 233.7 L232.8 233.8 L236.2 233.8 L239.7 233.9 L243.1 233.9 L246.6 233.9 L250.1 234.0 L253.5 234.0 L256.9 234.0 L260.4 234.0 L263.9 234.0 L267.3 234.0 L270.8 234.0 L274.2 234.0 L277.6 234.0 L281.1 234.0 L284.6 234.0 L288.0 234.0"/>
  <path class="priors-job" d="M12.0 234.0 L15.5 234.0 L18.9 234.0 L22.3 234.0 L25.8 234.0 L29.2 234.0 L32.7 234.0 L36.2 234.0 L39.6 234.0 L43.0 234.0 L46.5 234.0 L49.9 234.0 L53.4 234.0 L56.8 234.0 L60.3 234.0 L63.8 234.0 L67.2 233.9 L70.7 233.9 L74.1 233.9 L77.6 233.8 L81.0 233.8 L84.4 233.7 L87.9 233.6 L91.3 233.5 L94.8 233.3 L98.2 233.1 L101.7 232.9 L105.2 232.6 L108.6 232.2 L112.1 231.8 L115.5 231.3 L118.9 230.7 L122.4 230.1 L125.8 229.3 L129.3 228.5 L132.8 227.5 L136.2 226.5 L139.7 225.4 L143.1 224.3 L146.6 223.1 L150.0 221.9 L153.4 220.7 L156.9 219.5 L160.3 218.4 L163.8 217.3 L167.2 216.4 L170.7 215.6 L174.2 214.9 L177.6 214.4 L181.1 214.2 L184.5 214.1 L187.9 214.2 L191.4 214.4 L194.9 214.9 L198.3 215.6 L201.8 216.4 L205.2 217.3 L208.6 218.4 L212.1 219.5 L215.6 220.7 L219.0 221.9 L222.4 223.1 L225.9 224.3 L229.4 225.4 L232.8 226.5 L236.2 227.5 L239.7 228.5 L243.1 229.3 L246.6 230.1 L250.1 230.7 L253.5 231.3 L256.9 231.8 L260.4 232.2 L263.9 232.6 L267.3 232.9 L270.8 233.1 L274.2 233.3 L277.6 233.5 L281.1 233.6 L284.6 233.7 L288.0 233.8"/>
  <path class="priors-old" d="M150.0 164 V234"/>
  <path class="priors-cut" d="M173.9 164 V234"/>
  <circle class="priors-ring" cx="173.9" cy="215.0" r="5"/>
  <text class="fig-note" x="67.5" y="188.0" text-anchor="end">no job</text>
  <text class="fig-text" x="210.5" y="210.0">job</text>
  <text class="fig-note" x="46.5" y="250.0" text-anchor="middle">4</text>
  <text class="fig-note" x="81.0" y="250.0" text-anchor="middle">5</text>
  <text class="fig-note" x="115.5" y="250.0" text-anchor="middle">6</text>
  <text class="fig-note" x="150.0" y="250.0" text-anchor="middle">7</text>
  <text class="fig-note" x="184.5" y="250.0" text-anchor="middle">8</text>
  <text class="fig-note" x="219.0" y="250.0" text-anchor="middle">9</text>
  <text class="fig-note" x="253.5" y="250.0" text-anchor="middle">10</text>
  <text class="fig-note" x="150.0" y="268.0" text-anchor="middle">CGPA</text>
</svg>
```

