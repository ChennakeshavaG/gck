## Figures

```html figure=gates
<svg viewBox="0 0 300 358" role="img" aria-label="Four small plots of the corners (0,0), (0,1), (1,0) and (1,1). Triangles are rows whose output should be 1, squares rows whose output should be 0, and the shaded side of each line is where the perceptron says 1. AND: the line x1 + x2 = 1.5 leaves only (1,1) on the shaded side. OR: the line x1 + x2 = 0.5 leaves only (0,0) unshaded. NAND: the same line as AND, with the other side shaded. NOR: the same line as OR, with only (0,0) shaded.">
  <style>.gates-yes { fill: var(--accent); fill-opacity: 0.10; } .gates-frame { fill: none; stroke: var(--line); } .gates-bound { stroke-width: 2; } .gates-one { fill: var(--fg); } .gates-zero { fill: var(--muted); }</style>
  <text class="fig-text" x="14" y="16">AND</text>
  <text class="fig-note" x="14" y="29">w = 1, 1; b = −1.5</text>
  <path class="gates-yes" d="M150.0 130.0 L150.0 34.0 L54.0 34.0 Z"/>
  <rect class="gates-frame" x="14.5" y="34.5" width="135" height="135"/>
  <path class="fig-line fig-focus gates-bound" d="M150.0 130.0 L54.0 34.0"/>
  <rect class="gates-zero" x="36.0" y="136.0" width="12" height="12"/>
  <rect class="gates-zero" x="36.0" y="56.0" width="12" height="12"/>
  <rect class="gates-zero" x="116.0" y="136.0" width="12" height="12"/>
  <path class="gates-one" d="M122.0 55.5 L129.0 68.0 L115.0 68.0 Z"/>
  <text class="fig-text" x="162" y="16">OR</text>
  <text class="fig-note" x="162" y="29">w = 1, 1; b = −0.5</text>
  <path class="gates-yes" d="M258.0 170.0 L298.0 170.0 L298.0 34.0 L162.0 34.0 L162.0 74.0 Z"/>
  <rect class="gates-frame" x="162.5" y="34.5" width="135" height="135"/>
  <path class="fig-line fig-focus gates-bound" d="M162.0 74.0 L258.0 170.0"/>
  <rect class="gates-zero" x="184.0" y="136.0" width="12" height="12"/>
  <path class="gates-one" d="M190.0 55.5 L197.0 68.0 L183.0 68.0 Z"/>
  <path class="gates-one" d="M270.0 135.5 L277.0 148.0 L263.0 148.0 Z"/>
  <path class="gates-one" d="M270.0 55.5 L277.0 68.0 L263.0 68.0 Z"/>
  <text class="fig-text" x="14" y="196">NAND</text>
  <text class="fig-note" x="14" y="209">w = −1, −1; b = 1.5</text>
  <path class="gates-yes" d="M14.0 350.0 L150.0 350.0 L150.0 310.0 L54.0 214.0 L14.0 214.0 Z"/>
  <rect class="gates-frame" x="14.5" y="214.5" width="135" height="135"/>
  <path class="fig-line fig-focus gates-bound" d="M150.0 310.0 L54.0 214.0"/>
  <path class="gates-one" d="M42.0 315.5 L49.0 328.0 L35.0 328.0 Z"/>
  <path class="gates-one" d="M42.0 235.5 L49.0 248.0 L35.0 248.0 Z"/>
  <path class="gates-one" d="M122.0 315.5 L129.0 328.0 L115.0 328.0 Z"/>
  <rect class="gates-zero" x="116.0" y="236.0" width="12" height="12"/>
  <text class="fig-text" x="162" y="196">NOR</text>
  <text class="fig-note" x="162" y="209">w = −1, −1; b = 0.5</text>
  <path class="gates-yes" d="M162.0 350.0 L258.0 350.0 L162.0 254.0 Z"/>
  <rect class="gates-frame" x="162.5" y="214.5" width="135" height="135"/>
  <path class="fig-line fig-focus gates-bound" d="M162.0 254.0 L258.0 350.0"/>
  <path class="gates-one" d="M190.0 315.5 L197.0 328.0 L183.0 328.0 Z"/>
  <rect class="gates-zero" x="184.0" y="236.0" width="12" height="12"/>
  <rect class="gates-zero" x="264.0" y="316.0" width="12" height="12"/>
  <rect class="gates-zero" x="264.0" y="236.0" width="12" height="12"/>
</svg>
```

```html figure=neuron0
<svg viewBox="0 0 300 166" role="img" aria-label="A perceptron with three inputs drawn left to right. The top input, highlighted, is x0 = 1, a constant, joined to the neuron by the weight w0 = b. Below it are x1 and x2 with weights w1 and w2. The neuron forms the sum z and applies the step, and gives the output y-hat. An arrow under it points forward.">
  <style>.neuron0-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .neuron0-one { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .neuron0-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; }</style>
  <defs><marker id="neuron0-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="neuron0-wire" d="M73.5 37.2 L165.0 67.7 M74.0 74.0 L164.0 74.0 M73.5 110.8 L165.0 80.3"/>
  <path class="neuron0-wire" d="M204 74 H240"/>
  <circle class="neuron0-one" cx="64" cy="34" r="10"/>
  <circle class="neuron0-node" cx="64" cy="74" r="10"/>
  <circle class="neuron0-node" cx="64" cy="114" r="10"/>
  <circle class="neuron0-node" cx="184" cy="74" r="20"/>
  <text class="fig-text" x="46" y="38" text-anchor="end">x<tspan dy="3">0</tspan><tspan dy="-3"> = 1</tspan></text>
  <text class="fig-note" x="46" y="78" text-anchor="end">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="46" y="118" text-anchor="end">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="92" y="40">w<tspan dy="3">0</tspan><tspan dy="-3"> = b</tspan></text>
  <text class="fig-note" x="104" y="68">w<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="96" y="120">w<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="184" y="78" text-anchor="middle">z</text>
  <text class="fig-note" x="184" y="110" text-anchor="middle">sum, then step</text>
  <text class="fig-note" x="246" y="78">ŷ</text>
  <path class="fig-line" d="M64 140 H252" marker-end="url(#neuron0-arrow)"/>
  <text class="fig-note" x="158" y="158" text-anchor="middle">forward</text>
</svg>
```

```html figure=push
<svg viewBox="0 0 300 168" role="img" aria-label="Two number lines of z for one row, with z = 0 marked and the side z at least 0, where the perceptron says 1, shaded. Top: row (1, 0) said 0 but should say 1; its z moves from -1 to +1, up by 2, across 0 into the shaded side. Bottom: row (0, 0) said 1 but should say 0; its z moves from 0 to -1, down by 1, out of the shaded side.">
  <style>.push-yes { fill: var(--accent); fill-opacity: 0.10; } .push-zero { stroke-width: 1.5; } .push-before { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .push-after { fill: var(--accent); stroke: var(--accent); }</style>
  <defs><marker id="push-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="24" y="16">row (1, 0): said 0, should be 1</text>
  <rect class="push-yes" x="150.0" y="46" width="126.0" height="20"/>
  <path class="fig-line" d="M24.0 56 H276.0"/>
  <path class="fig-line" d="M45.0 66 V70"/>
  <path class="fig-line" d="M97.5 66 V70"/>
  <path class="fig-line" d="M150.0 66 V70"/>
  <path class="fig-line" d="M202.5 66 V70"/>
  <path class="fig-line" d="M255.0 66 V70"/>
  <path class="fig-line fig-focus push-zero" d="M150.0 44 V68"/>
  <path class="fig-line" d="M97.5 34 H201.5" marker-end="url(#push-arrow)"/>
  <text class="fig-note" x="150.0" y="29" text-anchor="middle">z +2</text>
  <circle class="push-before" cx="97.5" cy="56" r="4"/>
  <circle class="push-after" cx="202.5" cy="56" r="4"/>
  <text class="fig-text" x="24" y="94">row (0, 0): said 1, should be 0</text>
  <rect class="push-yes" x="150.0" y="124" width="126.0" height="20"/>
  <path class="fig-line" d="M24.0 134 H276.0"/>
  <path class="fig-line" d="M45.0 144 V148"/>
  <path class="fig-line" d="M97.5 144 V148"/>
  <path class="fig-line" d="M150.0 144 V148"/>
  <path class="fig-line" d="M202.5 144 V148"/>
  <path class="fig-line" d="M255.0 144 V148"/>
  <path class="fig-line fig-focus push-zero" d="M150.0 122 V146"/>
  <path class="fig-line" d="M150.0 112 H98.5" marker-end="url(#push-arrow)"/>
  <text class="fig-note" x="123.8" y="107" text-anchor="middle">z −1</text>
  <circle class="push-before" cx="150.0" cy="134" r="4"/>
  <circle class="push-after" cx="97.5" cy="134" r="4"/>
  <text class="fig-note" x="45.0" y="161" text-anchor="middle">−2</text>
  <text class="fig-note" x="97.5" y="161" text-anchor="middle">−1</text>
  <text class="fig-note" x="150.0" y="161" text-anchor="middle">0</text>
  <text class="fig-note" x="202.5" y="161" text-anchor="middle">1</text>
  <text class="fig-note" x="255.0" y="161" text-anchor="middle">2</text>
  <text class="fig-note" x="276" y="161" text-anchor="end">z</text>
</svg>
```

```html figure=notrun
<svg viewBox="0 0 300 212" role="img" aria-label="Three number lines for the input x1 of the NOT gate, one per state of the run. The triangle at x1 = 0 should give 1, the square at x1 = 1 should give 0. The shaded part is where the perceptron says 1. At the start, w1 = 0 and b = 0, the whole line is shaded, so the square is wrong and drawn as an accent outline. After update 1, w1 = -1 and b = -1, only x1 up to -1 is shaded, so the triangle is wrong and drawn as an accent outline. After update 2, w1 = -1 and b = 0, the threshold sits at x1 = 0: the triangle is on the shaded side and the square is not, so both are right.">
  <style>.notrun-yes { fill: var(--accent); fill-opacity: 0.10; } .notrun-thr { stroke-width: 2; } .notrun-one { fill: var(--fg); } .notrun-zero { fill: var(--muted); } .notrun-wrong { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="24" y="16">start: w<tspan dy="3">1</tspan><tspan dy="-3"> = 0, b = 0</tspan></text>
  <rect class="notrun-yes" x="24.0" y="32" width="252.0" height="24"/>
  <path class="fig-line" d="M24.0 44 H276.0"/>
  <path class="fig-line" d="M71.2 56 V60"/>
  <path class="fig-line" d="M150.0 56 V60"/>
  <path class="fig-line" d="M228.8 56 V60"/>
  <path class="notrun-one" d="M150.0 37.5 L157.0 50 L143.0 50 Z"/>
  <rect class="notrun-wrong" x="222.8" y="38" width="12" height="12"/>
  <text class="fig-note" x="24" y="82">update 1: w<tspan dy="3">1</tspan><tspan dy="-3"> = −1, b = −1</tspan></text>
  <rect class="notrun-yes" x="24.0" y="98" width="47.2" height="24"/>
  <path class="fig-line" d="M24.0 110 H276.0"/>
  <path class="fig-line" d="M71.2 122 V126"/>
  <path class="fig-line" d="M150.0 122 V126"/>
  <path class="fig-line" d="M228.8 122 V126"/>
  <path class="fig-line fig-focus notrun-thr" d="M71.2 96 V124"/>
  <path class="notrun-wrong" d="M150.0 103.5 L157.0 116 L143.0 116 Z"/>
  <rect class="notrun-zero" x="222.8" y="104" width="12" height="12"/>
  <text class="fig-text" x="24" y="148">update 2: w<tspan dy="3">1</tspan><tspan dy="-3"> = −1, b = 0</tspan></text>
  <rect class="notrun-yes" x="24.0" y="164" width="126.0" height="24"/>
  <path class="fig-line" d="M24.0 176 H276.0"/>
  <path class="fig-line" d="M71.2 188 V192"/>
  <path class="fig-line" d="M150.0 188 V192"/>
  <path class="fig-line" d="M228.8 188 V192"/>
  <path class="fig-line fig-focus notrun-thr" d="M150.0 162 V190"/>
  <path class="notrun-one" d="M150.0 169.5 L157.0 182 L143.0 182 Z"/>
  <rect class="notrun-zero" x="222.8" y="170" width="12" height="12"/>
  <text class="fig-note" x="71.2" y="204" text-anchor="middle">−1</text>
  <text class="fig-note" x="150.0" y="204" text-anchor="middle">0</text>
  <text class="fig-note" x="228.8" y="204" text-anchor="middle">1</text>
  <text class="fig-note" x="276" y="204" text-anchor="end">x<tspan dy="3">1</tspan></text>
</svg>
```

```html figure=orrun
<svg viewBox="0 0 300 415" role="img" aria-label="Six small plots of the four OR corners, one per state of the run, shaded where the perceptron says 1. A row on the wrong side is drawn as an accent outline. Start, w = (0,0), b = 0: everything shaded, so (0,0) is wrong. After update 1, b = -1: nothing shaded, three rows wrong. After update 2, w = (0,1), b = 0: the line x2 = 0, with (0,0) and (1,0) on it, so (0,0) is wrong. After update 3, b = -1: the line x2 = 1, so (1,0) is wrong. After update 4, w = (1,1), b = 0: the line x1 + x2 = 0 through (0,0), so (0,0) is wrong. After update 5, b = -1: the line x1 + x2 = 1, which passes through (0,1) and (1,0) and leaves (0,0) alone on the unshaded side. Every row is now right.">
  <style>.orrun-yes { fill: var(--accent); fill-opacity: 0.10; } .orrun-frame { fill: none; stroke: var(--line); } .orrun-bound { stroke-width: 2; } .orrun-one { fill: var(--fg); } .orrun-zero { fill: var(--muted); } .orrun-wrong { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="14" y="16.0">start</text>
  <text class="fig-note" x="14" y="29.0">w = (0, 0), b = 0</text>
  <path class="orrun-yes" d="M14.0 129.2 L109.2 129.2 L109.2 34.0 L14.0 34.0 Z"/>
  <rect class="orrun-frame" x="14.5" y="34.5" width="94" height="94"/>
  <rect class="orrun-wrong" x="27.6" y="103.6" width="12" height="12"/>
  <path class="orrun-one" d="M33.6 47.1 L40.6 59.6 L26.6 59.6 Z"/>
  <path class="orrun-one" d="M89.6 103.1 L96.6 115.6 L82.6 115.6 Z"/>
  <path class="orrun-one" d="M89.6 47.1 L96.6 59.6 L82.6 59.6 Z"/>
  <text class="fig-note" x="162" y="16.0">1: row (0, 0)</text>
  <text class="fig-note" x="162" y="29.0">w = (0, 0), b = −1</text>
  <rect class="orrun-frame" x="162.5" y="34.5" width="94" height="94"/>
  <rect class="orrun-zero" x="175.6" y="103.6" width="12" height="12"/>
  <path class="orrun-wrong" d="M181.6 47.1 L188.6 59.6 L174.6 59.6 Z"/>
  <path class="orrun-wrong" d="M237.6 103.1 L244.6 115.6 L230.6 115.6 Z"/>
  <path class="orrun-wrong" d="M237.6 47.1 L244.6 59.6 L230.6 59.6 Z"/>
  <text class="fig-note" x="14" y="155.2">2: row (0, 1)</text>
  <text class="fig-note" x="14" y="168.2">w = (0, 1), b = 0</text>
  <path class="orrun-yes" d="M109.2 248.8 L109.2 173.2 L14.0 173.2 L14.0 248.8 Z"/>
  <rect class="orrun-frame" x="14.5" y="173.7" width="94" height="94"/>
  <path class="fig-line fig-focus orrun-bound" d="M14.0 248.8 L109.2 248.8"/>
  <rect class="orrun-wrong" x="27.6" y="242.8" width="12" height="12"/>
  <path class="orrun-one" d="M33.6 186.3 L40.6 198.8 L26.6 198.8 Z"/>
  <path class="orrun-one" d="M89.6 242.3 L96.6 254.8 L82.6 254.8 Z"/>
  <path class="orrun-one" d="M89.6 186.3 L96.6 198.8 L82.6 198.8 Z"/>
  <text class="fig-note" x="162" y="155.2">3: row (0, 0)</text>
  <text class="fig-note" x="162" y="168.2">w = (0, 1), b = −1</text>
  <path class="orrun-yes" d="M257.2 192.8 L257.2 173.2 L162.0 173.2 L162.0 192.8 Z"/>
  <rect class="orrun-frame" x="162.5" y="173.7" width="94" height="94"/>
  <path class="fig-line fig-focus orrun-bound" d="M162.0 192.8 L257.2 192.8"/>
  <rect class="orrun-zero" x="175.6" y="242.8" width="12" height="12"/>
  <path class="orrun-one" d="M181.6 186.3 L188.6 198.8 L174.6 198.8 Z"/>
  <path class="orrun-wrong" d="M237.6 242.3 L244.6 254.8 L230.6 254.8 Z"/>
  <path class="orrun-one" d="M237.6 186.3 L244.6 198.8 L230.6 198.8 Z"/>
  <text class="fig-note" x="14" y="294.4">4: row (1, 0)</text>
  <text class="fig-note" x="14" y="307.4">w = (1, 1), b = 0</text>
  <path class="orrun-yes" d="M53.2 407.6 L109.2 407.6 L109.2 312.4 L14.0 312.4 L14.0 368.4 Z"/>
  <rect class="orrun-frame" x="14.5" y="312.9" width="94" height="94"/>
  <path class="fig-line fig-focus orrun-bound" d="M14.0 368.4 L53.2 407.6"/>
  <rect class="orrun-wrong" x="27.6" y="382.0" width="12" height="12"/>
  <path class="orrun-one" d="M33.6 325.5 L40.6 338.0 L26.6 338.0 Z"/>
  <path class="orrun-one" d="M89.6 381.5 L96.6 394.0 L82.6 394.0 Z"/>
  <path class="orrun-one" d="M89.6 325.5 L96.6 338.0 L82.6 338.0 Z"/>
  <text class="fig-text" x="162" y="294.4">5: row (0, 0)</text>
  <text class="fig-note" x="162" y="307.4">w = (1, 1), b = −1</text>
  <path class="orrun-yes" d="M257.2 407.6 L257.2 407.6 L257.2 312.4 L162.0 312.4 L162.0 312.4 Z"/>
  <rect class="orrun-frame" x="162.5" y="312.9" width="94" height="94"/>
  <path class="fig-line fig-focus orrun-bound" d="M162.0 312.4 L257.2 407.6"/>
  <rect class="orrun-zero" x="175.6" y="382.0" width="12" height="12"/>
  <path class="orrun-one" d="M181.6 325.5 L188.6 338.0 L174.6 338.0 Z"/>
  <path class="orrun-one" d="M237.6 381.5 L244.6 394.0 L230.6 394.0 Z"/>
  <path class="orrun-one" d="M237.6 325.5 L244.6 338.0 L230.6 338.0 Z"/>
</svg>
```

```html figure=fix
<svg viewBox="0 0 300 204" role="img" aria-label="Two number lines of the prediction y-hat, with the target y = 5 marked. Both start at y-hat = 2, an error E of 9. Top, the rule with a minus sign: y-hat moves to 3.5, a gap of 1.5 from 5, and the error falls to 2.25. Bottom, the rule with a plus sign and an extra x: y-hat moves to -0.7, a gap of 5.7 from 5, and the error grows to 32.49.">
  <style>.fix-target { stroke-width: 1.5; } .fix-start { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .fix-new { fill: var(--accent); stroke: var(--accent); }</style>
  <defs><marker id="fix-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="20" y="16">minus sign: error falls</text>
  <path class="fig-line" d="M20.0 48 H280.0"/>
  <path class="fig-line" d="M73.3 44 V52"/>
  <path class="fig-line" d="M140.0 44 V52"/>
  <path class="fig-line" d="M240.0 44 V52"/>
  <path class="fig-line fig-focus fix-target" d="M240.0 38 V58"/>
  <text class="fig-note" x="240.0" y="34" text-anchor="middle">y = 5</text>
  <path class="fig-line" d="M140.0 38 Q165.0 22 190.0 38" marker-end="url(#fix-arrow)"/>
  <circle class="fix-start" cx="140.0" cy="48" r="4"/>
  <circle class="fix-new" cx="190.0" cy="48" r="4"/>
  <text class="fig-note" x="190.0" y="66" text-anchor="middle">3.5</text>
  <text class="fig-note" x="140.0" y="66" text-anchor="middle">start 2</text>
  <text class="fig-note" x="73.3" y="66" text-anchor="middle">0</text>
  <path class="fig-line fix-err" d="M190.0 74 V82 M190.0 78 H240.0 M240.0 74 V82"/>
  <text class="fig-note" x="215.0" y="93" text-anchor="middle">gap 1.5, E = 2.25</text>
  <text class="fig-text" x="20" y="116">plus sign, extra x: grows</text>
  <path class="fig-line" d="M20.0 148 H280.0"/>
  <path class="fig-line" d="M73.3 144 V152"/>
  <path class="fig-line" d="M140.0 144 V152"/>
  <path class="fig-line" d="M240.0 144 V152"/>
  <path class="fig-line fig-focus fix-target" d="M240.0 138 V158"/>
  <text class="fig-note" x="240.0" y="134" text-anchor="middle">y = 5</text>
  <path class="fig-line" d="M140.0 138 Q95.0 122 50.0 138" marker-end="url(#fix-arrow)"/>
  <circle class="fix-start" cx="140.0" cy="148" r="4"/>
  <circle class="fix-new" cx="50.0" cy="148" r="4"/>
  <text class="fig-note" x="50.0" y="166" text-anchor="middle">−0.7</text>
  <text class="fig-note" x="73.3" y="166" text-anchor="middle">0</text>
  <text class="fig-note" x="140.0" y="166" text-anchor="middle">start 2</text>
  <path class="fig-line fix-err" d="M50.0 174 V182 M50.0 178 H240.0 M240.0 174 V182"/>
  <text class="fig-note" x="145.0" y="193" text-anchor="middle">gap 5.7, E = 32.49</text>
</svg>
```

```html figure=stepslope
<svg viewBox="0 0 300 140" role="img" aria-label="The step function: y-hat is 0 for every z below 0 and 1 for z at least 0. Both flat parts are marked slope 0. At z = 0 the output jumps from 0 to 1, where there is no slope at all.">
  <style>.stepslope-step { stroke-width: 2; } .stepslope-open { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .stepslope-shut { fill: var(--accent); }</style>
  <path class="fig-line" d="M40 116 H276"/>
  <path class="fig-line" d="M158.0 24 V120"/>
  <path class="fig-line fig-focus stepslope-step" d="M40 104 H154.0 M162.0 44 H276"/>
  <circle class="stepslope-open" cx="158.0" cy="104" r="3.5"/>
  <circle class="stepslope-shut" cx="158.0" cy="44" r="3.5"/>
  <text class="fig-note" x="150.0" y="48" text-anchor="end">1</text>
  <text class="fig-note" x="166.0" y="108">0</text>
  <text class="fig-note" x="166.0" y="30">ŷ</text>
  <text class="fig-note" x="276" y="132" text-anchor="end">z</text>
  <text class="fig-text" x="99.0" y="94" text-anchor="middle">slope 0</text>
  <text class="fig-text" x="217.0" y="34" text-anchor="middle">slope 0</text>
  <text class="fig-note" x="168.0" y="78">jump: no slope</text>
</svg>
```

```html figure=rates
<svg viewBox="0 0 300 304" role="img" aria-label="Three copies of the same bowl-shaped error curve, each with the same start high on the left side and the first few steps of gradient descent. Learning rate 0.05, too small: five short steps, still high on the left. Learning rate 0.3, about right: the steps reach the bottom of the bowl, the minimum, in a few moves. Learning rate 1.05, too large: each step jumps across the bowl and lands higher than the last.">
  <style>.rates-ball { fill: var(--accent); } .rates-start { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; }</style>
  <text class="fig-note" x="24" y="16">too small: 0.05</text>
  <path class="fig-line" d="M24.0 25.3 L28.5 29.7 L33.0 33.9 L37.5 38.0 L42.0 41.9 L46.5 45.7 L51.0 49.3 L55.5 52.7 L60.0 56.0 L64.5 59.1 L69.0 62.1 L73.5 64.9 L78.0 67.5 L82.5 70.0 L87.0 72.3 L91.5 74.5 L96.0 76.5 L100.5 78.3 L105.0 80.0 L109.5 81.5 L114.0 82.9 L118.5 84.1 L123.0 85.1 L127.5 86.0 L132.0 86.7 L136.5 87.3 L141.0 87.7 L145.5 87.9 L150.0 88.0 L154.5 87.9 L159.0 87.7 L163.5 87.3 L168.0 86.7 L172.5 86.0 L177.0 85.1 L181.5 84.1 L186.0 82.9 L190.5 81.5 L195.0 80.0 L199.5 78.3 L204.0 76.5 L208.5 74.5 L213.0 72.3 L217.5 70.0 L222.0 67.5 L226.5 64.9 L231.0 62.1 L235.5 59.1 L240.0 56.0 L244.5 52.7 L249.0 49.3 L253.5 45.7 L258.0 41.9 L262.5 38.0 L267.0 33.9 L271.5 29.7 L276.0 25.3"/>
  <path class="fig-line fig-focus" d="M60.0 56.0 L69.0 62.1 L77.1 67.0 L84.4 71.0 L91.0 74.2 L96.9 76.8"/>
  <circle class="rates-start" cx="60.0" cy="56.0" r="3.5"/>
  <circle class="rates-ball" cx="69.0" cy="62.1" r="3.5"/>
  <circle class="rates-ball" cx="77.1" cy="67.0" r="3.5"/>
  <circle class="rates-ball" cx="84.4" cy="71.0" r="3.5"/>
  <circle class="rates-ball" cx="91.0" cy="74.2" r="3.5"/>
  <circle class="rates-ball" cx="96.9" cy="76.8" r="3.5"/>
  <text class="fig-text" x="24" y="116">about right: 0.3</text>
  <path class="fig-line" d="M24.0 125.3 L28.5 129.7 L33.0 133.9 L37.5 138.0 L42.0 141.9 L46.5 145.7 L51.0 149.3 L55.5 152.7 L60.0 156.0 L64.5 159.1 L69.0 162.1 L73.5 164.9 L78.0 167.5 L82.5 170.0 L87.0 172.3 L91.5 174.5 L96.0 176.5 L100.5 178.3 L105.0 180.0 L109.5 181.5 L114.0 182.9 L118.5 184.1 L123.0 185.1 L127.5 186.0 L132.0 186.7 L136.5 187.3 L141.0 187.7 L145.5 187.9 L150.0 188.0 L154.5 187.9 L159.0 187.7 L163.5 187.3 L168.0 186.7 L172.5 186.0 L177.0 185.1 L181.5 184.1 L186.0 182.9 L190.5 181.5 L195.0 180.0 L199.5 178.3 L204.0 176.5 L208.5 174.5 L213.0 172.3 L217.5 170.0 L222.0 167.5 L226.5 164.9 L231.0 162.1 L235.5 159.1 L240.0 156.0 L244.5 152.7 L249.0 149.3 L253.5 145.7 L258.0 141.9 L262.5 138.0 L267.0 133.9 L271.5 129.7 L276.0 125.3"/>
  <path class="fig-line fig-focus" d="M60.0 156.0 L114.0 182.9 L135.6 187.2 L144.2 187.9 L147.7 188.0"/>
  <circle class="rates-start" cx="60.0" cy="156.0" r="3.5"/>
  <circle class="rates-ball" cx="114.0" cy="182.9" r="3.5"/>
  <circle class="rates-ball" cx="135.6" cy="187.2" r="3.5"/>
  <circle class="rates-ball" cx="144.2" cy="187.9" r="3.5"/>
  <circle class="rates-ball" cx="147.7" cy="188.0" r="3.5"/>
  <text class="fig-note" x="150.0" y="204" text-anchor="middle">minimum</text>
  <text class="fig-note" x="24" y="216">too large: 1.05</text>
  <path class="fig-line" d="M24.0 225.3 L28.5 229.7 L33.0 233.9 L37.5 238.0 L42.0 241.9 L46.5 245.7 L51.0 249.3 L55.5 252.7 L60.0 256.0 L64.5 259.1 L69.0 262.1 L73.5 264.9 L78.0 267.5 L82.5 270.0 L87.0 272.3 L91.5 274.5 L96.0 276.5 L100.5 278.3 L105.0 280.0 L109.5 281.5 L114.0 282.9 L118.5 284.1 L123.0 285.1 L127.5 286.0 L132.0 286.7 L136.5 287.3 L141.0 287.7 L145.5 287.9 L150.0 288.0 L154.5 287.9 L159.0 287.7 L163.5 287.3 L168.0 286.7 L172.5 286.0 L177.0 285.1 L181.5 284.1 L186.0 282.9 L190.5 281.5 L195.0 280.0 L199.5 278.3 L204.0 276.5 L208.5 274.5 L213.0 272.3 L217.5 270.0 L222.0 267.5 L226.5 264.9 L231.0 262.1 L235.5 259.1 L240.0 256.0 L244.5 252.7 L249.0 249.3 L253.5 245.7 L258.0 241.9 L262.5 238.0 L267.0 233.9 L271.5 229.7 L276.0 225.3"/>
  <path class="fig-line fig-focus" d="M60.0 256.0 L249.0 249.3 L41.1 241.1 L269.8 231.3"/>
  <circle class="rates-start" cx="60.0" cy="256.0" r="3.5"/>
  <circle class="rates-ball" cx="249.0" cy="249.3" r="3.5"/>
  <circle class="rates-ball" cx="41.1" cy="241.1" r="3.5"/>
  <circle class="rates-ball" cx="269.8" cy="231.3" r="3.5"/>
</svg>
```
