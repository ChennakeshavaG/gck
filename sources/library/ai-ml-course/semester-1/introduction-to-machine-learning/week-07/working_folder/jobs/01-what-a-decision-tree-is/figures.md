## Figures

```html figure=mammals
<svg viewBox="0 0 300 254" role="img" aria-label="A tree of two questions sorts 15 animals. Warm-blooded, no: not mammal, 8 animals. Warm-blooded, yes, then gives birth, no: not mammal, pigeon and penguin. Gives birth, yes: mammal, human, whale, bat, cat and porcupine.">
  <style>.mammals-yes { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); stroke-width: 1.5; }</style>
  <line class="fig-line" x1="150" y1="34" x2="52" y2="76"/>
  <line class="fig-line" x1="150" y1="34" x2="206" y2="76"/>
  <line class="fig-line" x1="206" y1="100" x2="150" y2="142"/>
  <line class="fig-line" x1="206" y1="100" x2="254" y2="142"/>
  <rect class="fig-box" x="100.1" y="10" width="99.8" height="24" rx="3"/>
  <text class="fig-text" x="150" y="26" text-anchor="middle">warm-blooded?</text>
  <rect class="fig-box" x="159.4" y="76" width="93.2" height="24" rx="3"/>
  <text class="fig-text" x="206" y="92" text-anchor="middle">gives birth?</text>
  <text class="fig-note" x="92" y="52" text-anchor="end">no</text>
  <text class="fig-note" x="188" y="52" text-anchor="start">yes</text>
  <text class="fig-note" x="170" y="120" text-anchor="end">no</text>
  <text class="fig-note" x="238" y="120" text-anchor="start">yes</text>
  <rect class="fig-box" x="8" y="76" width="88" height="24" rx="12"/>
  <text class="fig-note" x="52" y="92" text-anchor="middle">not mammal</text>
  <rect class="fig-box" x="106" y="142" width="88" height="24" rx="12"/>
  <text class="fig-note" x="150" y="158" text-anchor="middle">not mammal</text>
  <rect class="mammals-yes" x="214" y="142" width="72" height="24" rx="12"/>
  <text class="fig-text" x="250" y="158" text-anchor="middle">mammal</text>
  <text class="fig-note" x="52" y="118" text-anchor="middle">8 animals</text>
  <text class="fig-note" x="150" y="184" text-anchor="middle">pigeon</text>
  <text class="fig-note" x="150" y="199" text-anchor="middle">penguin</text>
  <text class="fig-note" x="250" y="184" text-anchor="middle">human</text>
  <text class="fig-note" x="250" y="199" text-anchor="middle">whale</text>
  <text class="fig-note" x="250" y="214" text-anchor="middle">bat</text>
  <text class="fig-note" x="250" y="229" text-anchor="middle">cat</text>
  <text class="fig-note" x="250" y="244" text-anchor="middle">porcupine</text>
</svg>
```

```html figure=parts
<svg viewBox="0 0 300 228" role="img" aria-label="A small tree with its parts named. The root node, question 1, is at the top. A branch leads from it to an internal node, question 2, and another to a leaf. Two more leaves hang below question 2. Each leaf holds a class. The depth is 2.">
  <style>.parts-root { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); stroke-width: 1.5; } .parts-link { stroke: var(--muted); stroke-dasharray: 2 2; }</style>
  <line class="fig-line" x1="100" y1="36" x2="46" y2="90"/>
  <line class="fig-line" x1="100" y1="36" x2="146" y2="90"/>
  <line class="fig-line" x1="146" y1="114" x2="100" y2="168"/>
  <line class="fig-line" x1="146" y1="114" x2="192" y2="168"/>
  <rect class="parts-root" x="58" y="12" width="84" height="24" rx="3"/>
  <text class="fig-text" x="100" y="28" text-anchor="middle">question 1</text>
  <rect class="fig-box" x="104" y="90" width="84" height="24" rx="3"/>
  <text class="fig-text" x="146" y="106" text-anchor="middle">question 2</text>
  <rect class="fig-box" x="14" y="90" width="64" height="24" rx="12"/>
  <text class="fig-note" x="46" y="106" text-anchor="middle">class A</text>
  <rect class="fig-box" x="68" y="168" width="64" height="24" rx="12"/>
  <text class="fig-note" x="100" y="184" text-anchor="middle">class B</text>
  <rect class="fig-box" x="160" y="168" width="64" height="24" rx="12"/>
  <text class="fig-note" x="192" y="184" text-anchor="middle">class A</text>
  <text class="fig-note" x="68" y="58" text-anchor="end">no</text>
  <text class="fig-note" x="130" y="58" text-anchor="start">yes</text>
  <text class="fig-note" x="116" y="140" text-anchor="end">no</text>
  <text class="fig-note" x="176" y="140" text-anchor="start">yes</text>
  <line class="parts-link" x1="146" y1="24" x2="204" y2="24"/>
  <text class="fig-text" x="208" y="28" text-anchor="start">root node</text>
  <line class="parts-link" x1="156" y1="54" x2="204" y2="54"/>
  <text class="fig-text" x="208" y="58" text-anchor="start">branch</text>
  <line class="parts-link" x1="192" y1="102" x2="204" y2="102"/>
  <text class="fig-text" x="208" y="106" text-anchor="start">internal node</text>
  <line class="parts-link" x1="228" y1="180" x2="236" y2="180"/>
  <text class="fig-text" x="240" y="184" text-anchor="start">leaf</text>
  <text class="fig-text" x="150" y="216" text-anchor="middle">depth 2: at most two questions</text>
</svg>
```

```html figure=tennis
<svg viewBox="0 0 300 184" role="img" aria-label="The play tennis tree. Outlook Sunny leads to Humidity: High is No, Normal is Yes. Outlook Overcast is Yes. Outlook Rain leads to Wind: Strong is No, Weak is Yes. The path Outlook Sunny, Humidity High, No is highlighted.">
  <style>.tennis-on { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); stroke-width: 1.5; } .tennis-lit { stroke: var(--accent); stroke-width: 2.5; }</style>
  <line class="tennis-lit" x1="150" y1="34" x2="58" y2="80"/>
  <line class="fig-line" x1="150" y1="34" x2="150" y2="80"/>
  <line class="fig-line" x1="150" y1="34" x2="242" y2="80"/>
  <line class="tennis-lit" x1="58" y1="104" x2="30" y2="150"/>
  <line class="fig-line" x1="58" y1="104" x2="90" y2="150"/>
  <line class="fig-line" x1="242" y1="104" x2="212" y2="150"/>
  <line class="fig-line" x1="242" y1="104" x2="272" y2="150"/>
  <rect class="tennis-on" x="114" y="10" width="72" height="24" rx="3"/>
  <text class="fig-text" x="150" y="26" text-anchor="middle">Outlook</text>
  <rect class="tennis-on" x="22" y="80" width="72" height="24" rx="3"/>
  <text class="fig-text" x="58" y="96" text-anchor="middle">Humidity</text>
  <rect class="fig-box" x="217" y="80" width="50" height="24" rx="3"/>
  <text class="fig-note" x="242" y="96" text-anchor="middle">Wind</text>
  <rect class="fig-box" x="130" y="80" width="40" height="24" rx="12"/>
  <text class="fig-note" x="150" y="96" text-anchor="middle">Yes</text>
  <rect class="tennis-on" x="10" y="150" width="40" height="24" rx="12"/>
  <text class="fig-text" x="30" y="166" text-anchor="middle">No</text>
  <rect class="fig-box" x="70" y="150" width="40" height="24" rx="12"/>
  <text class="fig-note" x="90" y="166" text-anchor="middle">Yes</text>
  <rect class="fig-box" x="192" y="150" width="40" height="24" rx="12"/>
  <text class="fig-note" x="212" y="166" text-anchor="middle">No</text>
  <rect class="fig-box" x="252" y="150" width="40" height="24" rx="12"/>
  <text class="fig-note" x="272" y="166" text-anchor="middle">Yes</text>
  <text class="fig-text" x="92" y="54" text-anchor="end">Sunny</text>
  <text class="fig-note" x="154" y="74" text-anchor="start">Overcast</text>
  <text class="fig-note" x="212" y="54" text-anchor="start">Rain</text>
  <text class="fig-text" x="36" y="130" text-anchor="end">High</text>
  <text class="fig-note" x="82" y="130" text-anchor="start">Normal</text>
  <text class="fig-note" x="222" y="130" text-anchor="end">Strong</text>
  <text class="fig-note" x="262" y="130" text-anchor="start">Weak</text>
</svg>
```

```html figure=cuts
<svg viewBox="0 0 300 184" role="img" aria-label="The same 24 points twice, triangles and squares. On the left, the straight line of a logistic regression leaves 3 points on the wrong side, shown filled. On the right a tree makes a vertical cut across the whole square, then a horizontal cut in the right-hand part only, and every point is on the right side.">
  <style>.cuts-mark { fill: var(--bg); stroke: var(--fg); } .cuts-wrong { fill: var(--accent); stroke: var(--accent); } .cuts-edge { stroke: var(--accent); stroke-width: 2; }</style>
  <text class="fig-text" x="76" y="18" text-anchor="middle">one straight line</text>
  <rect class="fig-box" x="12" y="28" width="128" height="128" rx="0"/>
  <line class="cuts-edge" x1="140" y1="138.6" x2="37.6" y2="28"/>
  <path class="cuts-mark" d="M22.2 136.1 L26.7 144.1 L17.7 144.1 z"/>
  <path class="cuts-mark" d="M40.2 113.1 L44.7 121.1 L35.7 121.1 z"/>
  <path class="cuts-mark" d="M58.1 138.7 L62.6 146.7 L53.6 146.7 z"/>
  <path class="cuts-mark" d="M82.4 123.3 L86.9 131.3 L77.9 131.3 z"/>
  <path class="cuts-mark" d="M104.2 138.7 L108.7 146.7 L99.7 146.7 z"/>
  <path class="cuts-wrong" d="M127.2 115.7 L131.7 123.7 L122.7 123.7 z"/>
  <path class="cuts-mark" d="M96.5 110.5 L101 118.5 L92 118.5 z"/>
  <path class="cuts-mark" d="M24.8 84.9 L29.3 92.9 L20.3 92.9 z"/>
  <path class="cuts-mark" d="M50.4 72.1 L54.9 80.1 L45.9 80.1 z"/>
  <path class="cuts-mark" d="M35 51.7 L39.5 59.7 L30.5 59.7 z"/>
  <path class="cuts-wrong" d="M55.5 36.3 L60 44.3 L51 44.3 z"/>
  <path class="cuts-mark" d="M22.2 31.2 L26.7 39.2 L17.7 39.2 z"/>
  <path class="cuts-mark" d="M60.6 92.6 L65.1 100.6 L56.1 100.6 z"/>
  <path class="cuts-mark" d="M122.1 136.1 L126.6 144.1 L117.6 144.1 z"/>
  <rect class="cuts-wrong" x="77.6" y="88.5" width="7" height="7"/>
  <rect class="cuts-mark" x="90.4" y="65.5" width="7" height="7"/>
  <rect class="cuts-mark" x="110.9" y="85.9" width="7" height="7"/>
  <rect class="cuts-mark" x="126.3" y="62.9" width="7" height="7"/>
  <rect class="cuts-mark" x="80.2" y="39.9" width="7" height="7"/>
  <rect class="cuts-mark" x="103.2" y="39.9" width="7" height="7"/>
  <rect class="cuts-mark" x="123.7" y="34.7" width="7" height="7"/>
  <rect class="cuts-mark" x="98.1" y="80.8" width="7" height="7"/>
  <rect class="cuts-mark" x="116" y="50.1" width="7" height="7"/>
  <rect class="cuts-mark" x="76.3" y="62.9" width="7" height="7"/>
  <text class="fig-text" x="224" y="18" text-anchor="middle">two cuts</text>
  <rect class="fig-box" x="160" y="28" width="128" height="128" rx="0"/>
  <line class="cuts-edge" x1="217.6" y1="156" x2="217.6" y2="28"/>
  <line class="cuts-edge" x1="217.6" y1="104.8" x2="288" y2="104.8"/>
  <path class="cuts-mark" d="M170.2 136.1 L174.7 144.1 L165.7 144.1 z"/>
  <path class="cuts-mark" d="M188.2 113.1 L192.7 121.1 L183.7 121.1 z"/>
  <path class="cuts-mark" d="M206.1 138.7 L210.6 146.7 L201.6 146.7 z"/>
  <path class="cuts-mark" d="M230.4 123.3 L234.9 131.3 L225.9 131.3 z"/>
  <path class="cuts-mark" d="M252.2 138.7 L256.7 146.7 L247.7 146.7 z"/>
  <path class="cuts-mark" d="M275.2 115.7 L279.7 123.7 L270.7 123.7 z"/>
  <path class="cuts-mark" d="M244.5 110.5 L249 118.5 L240 118.5 z"/>
  <path class="cuts-mark" d="M172.8 84.9 L177.3 92.9 L168.3 92.9 z"/>
  <path class="cuts-mark" d="M198.4 72.1 L202.9 80.1 L193.9 80.1 z"/>
  <path class="cuts-mark" d="M183 51.7 L187.5 59.7 L178.5 59.7 z"/>
  <path class="cuts-mark" d="M203.5 36.3 L208 44.3 L199 44.3 z"/>
  <path class="cuts-mark" d="M170.2 31.2 L174.7 39.2 L165.7 39.2 z"/>
  <path class="cuts-mark" d="M208.6 92.6 L213.1 100.6 L204.1 100.6 z"/>
  <path class="cuts-mark" d="M270.1 136.1 L274.6 144.1 L265.6 144.1 z"/>
  <rect class="cuts-mark" x="225.6" y="88.5" width="7" height="7"/>
  <rect class="cuts-mark" x="238.4" y="65.5" width="7" height="7"/>
  <rect class="cuts-mark" x="258.9" y="85.9" width="7" height="7"/>
  <rect class="cuts-mark" x="274.3" y="62.9" width="7" height="7"/>
  <rect class="cuts-mark" x="228.2" y="39.9" width="7" height="7"/>
  <rect class="cuts-mark" x="251.2" y="39.9" width="7" height="7"/>
  <rect class="cuts-mark" x="271.7" y="34.7" width="7" height="7"/>
  <rect class="cuts-mark" x="246.1" y="80.8" width="7" height="7"/>
  <rect class="cuts-mark" x="264" y="50.1" width="7" height="7"/>
  <rect class="cuts-mark" x="224.3" y="62.9" width="7" height="7"/>
  <text class="fig-note" x="76" y="174" text-anchor="middle">3 of 24 wrong</text>
  <text class="fig-note" x="224" y="174" text-anchor="middle">0 of 24 wrong</text>
</svg>
```

```html figure=loans
<svg viewBox="0 0 300 464" role="img" aria-label="Four trees for the same ten loans, each one question longer than the last. (a) No question, answer no default, 7 of 10 right. (b) Home owner, both leaves no default, 7 of 10. (c) Home owner, then married, the last leaf default, 8 of 10. (d) Home owner, married, then income below 80K, 10 of 10.">
  <style>.loans-def { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="10" y="19" text-anchor="start">(a) 7 of 10 right</text>
  <rect class="fig-box" x="16" y="28" width="80" height="24" rx="12"/>
  <text class="fig-note" x="56" y="44" text-anchor="middle">no default</text>
  <text class="fig-text" x="10" y="81" text-anchor="start">(b) 7 of 10 right</text>
  <line class="fig-line" x1="102" y1="102" x2="132" y2="102"/>
  <text class="fig-note" x="117" y="98" text-anchor="middle">yes</text>
  <line class="fig-line" x1="56" y1="114" x2="56" y2="126"/>
  <text class="fig-note" x="62" y="124" text-anchor="start">no</text>
  <rect class="fig-box" x="10" y="90" width="92" height="24" rx="3"/>
  <text class="fig-note" x="56" y="106" text-anchor="middle">Home owner?</text>
  <rect class="fig-box" x="132" y="90" width="80" height="24" rx="12"/>
  <text class="fig-note" x="172" y="106" text-anchor="middle">no default</text>
  <rect class="fig-box" x="16" y="126" width="80" height="24" rx="12"/>
  <text class="fig-note" x="56" y="142" text-anchor="middle">no default</text>
  <text class="fig-text" x="10" y="179" text-anchor="start">(c) 8 of 10 right</text>
  <line class="fig-line" x1="102" y1="200" x2="132" y2="200"/>
  <text class="fig-note" x="117" y="196" text-anchor="middle">yes</text>
  <line class="fig-line" x1="56" y1="212" x2="56" y2="224"/>
  <text class="fig-note" x="62" y="222" text-anchor="start">no</text>
  <rect class="fig-box" x="10" y="188" width="92" height="24" rx="3"/>
  <text class="fig-note" x="56" y="204" text-anchor="middle">Home owner?</text>
  <rect class="fig-box" x="132" y="188" width="80" height="24" rx="12"/>
  <text class="fig-note" x="172" y="204" text-anchor="middle">no default</text>
  <line class="fig-line" x1="102" y1="236" x2="132" y2="236"/>
  <text class="fig-note" x="117" y="232" text-anchor="middle">yes</text>
  <line class="fig-line" x1="56" y1="248" x2="56" y2="260"/>
  <text class="fig-note" x="62" y="258" text-anchor="start">no</text>
  <rect class="fig-box" x="10" y="224" width="92" height="24" rx="3"/>
  <text class="fig-note" x="56" y="240" text-anchor="middle">Married?</text>
  <rect class="fig-box" x="132" y="224" width="80" height="24" rx="12"/>
  <text class="fig-note" x="172" y="240" text-anchor="middle">no default</text>
  <rect class="loans-def" x="16" y="260" width="80" height="24" rx="12"/>
  <text class="fig-text" x="56" y="276" text-anchor="middle">default</text>
  <text class="fig-text" x="10" y="313" text-anchor="start">(d) 10 of 10 right</text>
  <line class="fig-line" x1="102" y1="334" x2="132" y2="334"/>
  <text class="fig-note" x="117" y="330" text-anchor="middle">yes</text>
  <line class="fig-line" x1="56" y1="346" x2="56" y2="358"/>
  <text class="fig-note" x="62" y="356" text-anchor="start">no</text>
  <rect class="fig-box" x="10" y="322" width="92" height="24" rx="3"/>
  <text class="fig-note" x="56" y="338" text-anchor="middle">Home owner?</text>
  <rect class="fig-box" x="132" y="322" width="80" height="24" rx="12"/>
  <text class="fig-note" x="172" y="338" text-anchor="middle">no default</text>
  <line class="fig-line" x1="102" y1="370" x2="132" y2="370"/>
  <text class="fig-note" x="117" y="366" text-anchor="middle">yes</text>
  <line class="fig-line" x1="56" y1="382" x2="56" y2="394"/>
  <text class="fig-note" x="62" y="392" text-anchor="start">no</text>
  <rect class="fig-box" x="10" y="358" width="92" height="24" rx="3"/>
  <text class="fig-note" x="56" y="374" text-anchor="middle">Married?</text>
  <rect class="fig-box" x="132" y="358" width="80" height="24" rx="12"/>
  <text class="fig-note" x="172" y="374" text-anchor="middle">no default</text>
  <line class="fig-line" x1="102" y1="406" x2="132" y2="406"/>
  <text class="fig-note" x="117" y="402" text-anchor="middle">yes</text>
  <line class="fig-line" x1="56" y1="418" x2="56" y2="430"/>
  <text class="fig-note" x="62" y="428" text-anchor="start">no</text>
  <rect class="fig-box" x="10" y="394" width="92" height="24" rx="3"/>
  <text class="fig-note" x="56" y="410" text-anchor="middle">Below 80K?</text>
  <rect class="fig-box" x="132" y="394" width="80" height="24" rx="12"/>
  <text class="fig-note" x="172" y="410" text-anchor="middle">no default</text>
  <rect class="loans-def" x="16" y="430" width="80" height="24" rx="12"/>
  <text class="fig-text" x="56" y="446" text-anchor="middle">default</text>
</svg>
```
