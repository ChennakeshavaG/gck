## Figures

```html figure=strips
<svg viewBox="0 0 300 197" role="img" aria-label="A rectangle 4 by 3 with area 12. Making it 1 wider adds a strip of area 3. Making it 0.5 taller adds a strip of area 2. In the corner, where both changes meet, a small piece of area 0.5 is added. The total is 17.5.">
  <style>.strips-old { fill: none; stroke: var(--muted); stroke-width: 1.5; } .strips-new { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .strips-both { fill: var(--bg); stroke: var(--accent); stroke-width: 2.5; }</style>
  <rect class="strips-old" x="54.0" y="33.0" width="184.0" height="138.0"/>
  <rect class="strips-new" x="238.0" y="33.0" width="46.0" height="138.0"/>
  <rect class="strips-new" x="54.0" y="10.0" width="184.0" height="23.0"/>
  <rect class="strips-both" x="238.0" y="10.0" width="46.0" height="23.0"/>
  <text class="fig-text" x="122.9" y="106.0" xml:space="preserve">ab = 12</text>
  <text class="fig-text" x="254.4" y="99.0" xml:space="preserve">bh</text>
  <text class="fig-text" x="251.1" y="113.0" xml:space="preserve">= 3</text>
  <text class="fig-text" x="126.2" y="25.5" xml:space="preserve">ak = 2</text>
  <text class="fig-text" x="254.4" y="25.5" xml:space="preserve">hk</text>
  <text class="fig-note" x="129.5" y="187.0" xml:space="preserve">a = 4</text>
  <text class="fig-note" x="244.5" y="187.0" xml:space="preserve">h = 1</text>
  <text class="fig-note" x="15.0" y="106.0" xml:space="preserve">b = 3</text>
  <text class="fig-note" x="8.4" y="25.5" xml:space="preserve">k = .5</text>
</svg>
```

```html figure=gaps
<svg viewBox="0 0 300 202" role="img" aria-label="The point (a, b) and a second point (x, y) up and to the right of it. The horizontal gap between them is h, so x is a + h. The vertical gap is k, so y is b + k.">
  <style>.gaps-hot { fill: none; stroke: var(--accent); stroke-width: 1.5; } .gaps-dot { fill: var(--fg); } .gaps-ring { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M44.0 176.0 L286.0 176.0"/>
  <path class="fig-line" d="M44.0 176.0 L44.0 14.0"/>
  <path class="fig-line" d="M100.0 126.0 L100.0 176.0" stroke-dasharray="2 3"/>
  <path class="fig-line" d="M222.0 126.0 L222.0 176.0" stroke-dasharray="2 3"/>
  <path class="fig-line" d="M44.0 126.0 L100.0 126.0" stroke-dasharray="2 3"/>
  <path class="fig-line" d="M44.0 46.0 L222.0 46.0" stroke-dasharray="2 3"/>
  <path class="gaps-hot" d="M100.0 126.0 L222.0 126.0"/>
  <path class="gaps-hot" d="M222.0 126.0 L222.0 46.0"/>
  <text class="fig-note" x="96.7" y="192.0" xml:space="preserve">a</text>
  <text class="fig-note" x="192.3" y="192.0" xml:space="preserve">x = a + h</text>
  <text class="fig-note" x="29.4" y="130.0" xml:space="preserve">b</text>
  <text class="fig-note" x="29.4" y="50.0" xml:space="preserve">y</text>
  <text class="fig-text" x="157.7" y="143.0" xml:space="preserve">h</text>
  <text class="fig-text" x="231.0" y="90.0" xml:space="preserve">k</text>
  <circle class="gaps-dot" cx="100" cy="126" r="4"/>
  <circle class="gaps-ring" cx="222" cy="46" r="4"/>
  <text class="fig-note" x="80.2" y="114.0" xml:space="preserve">(a, b)</text>
  <text class="fig-note" x="202.2" y="34.0" xml:space="preserve">(x, y)</text>
</svg>
```

```html figure=pascal
<svg viewBox="0 0 300 140" role="img" aria-label="The terms of second order: h squared times f xx, 2 h k times f xy, k squared times f yy. Below them the terms of third order: h cubed times f xxx, 3 h squared k times f xxy, 3 h k squared times f xyy, k cubed times f yyy. Lines join each term to the two terms below that it feeds, so 3 is 1 plus 2.">
  <style>.pascal-hot { fill: var(--accent); }</style>
  <path class="fig-line" d="M78.0 50.0 L42.0 90.0"/>
  <path class="fig-line" d="M78.0 50.0 L114.0 90.0"/>
  <path class="fig-line" d="M150.0 50.0 L114.0 90.0"/>
  <path class="fig-line" d="M150.0 50.0 L186.0 90.0"/>
  <path class="fig-line" d="M222.0 50.0 L186.0 90.0"/>
  <path class="fig-line" d="M222.0 50.0 L258.0 90.0"/>
  <rect class="fig-box" x="46.0" y="8.0" width="64.0" height="42.0" rx="4"/>
  <text class="fig-note" x="71.4" y="25.0" xml:space="preserve">h²</text>
  <text class="fig-note" x="68.1" y="40" xml:space="preserve">f<tspan dy="3">xx</tspan></text>
  <rect class="fig-box fig-focus" x="118.0" y="8.0" width="64.0" height="42.0" rx="4"/>
  <text class="fig-text" x="140.1" y="25" xml:space="preserve"><tspan class="pascal-hot">2</tspan>hk</text>
  <text class="fig-note" x="140.1" y="40" xml:space="preserve">f<tspan dy="3">xy</tspan></text>
  <rect class="fig-box" x="190.0" y="8.0" width="64.0" height="42.0" rx="4"/>
  <text class="fig-note" x="215.4" y="25.0" xml:space="preserve">k²</text>
  <text class="fig-note" x="212.1" y="40" xml:space="preserve">f<tspan dy="3">yy</tspan></text>
  <rect class="fig-box" x="10.0" y="90.0" width="64.0" height="42.0" rx="4"/>
  <text class="fig-note" x="35.4" y="107.0" xml:space="preserve">h³</text>
  <text class="fig-note" x="28.8" y="122" xml:space="preserve">f<tspan dy="3">xxx</tspan></text>
  <rect class="fig-box fig-focus" x="82.0" y="90.0" width="64.0" height="42.0" rx="4"/>
  <text class="fig-text" x="100.8" y="107" xml:space="preserve"><tspan class="pascal-hot">3</tspan>h²k</text>
  <text class="fig-note" x="100.8" y="122" xml:space="preserve">f<tspan dy="3">xxy</tspan></text>
  <rect class="fig-box fig-focus" x="154.0" y="90.0" width="64.0" height="42.0" rx="4"/>
  <text class="fig-text" x="172.8" y="107" xml:space="preserve"><tspan class="pascal-hot">3</tspan>hk²</text>
  <text class="fig-note" x="172.8" y="122" xml:space="preserve">f<tspan dy="3">xyy</tspan></text>
  <rect class="fig-box" x="226.0" y="90.0" width="64.0" height="42.0" rx="4"/>
  <text class="fig-note" x="251.4" y="107.0" xml:space="preserve">k³</text>
  <text class="fig-note" x="244.8" y="122" xml:space="preserve">f<tspan dy="3">yyy</tspan></text>
</svg>
```

```html figure=steps
<svg viewBox="0 0 300 152" role="img" aria-label="Four bars, the values at (2, 3) as terms are added. Order 0 gives 13, order 1 gives 33, order 2 gives 42, order 3 gives 43, which is the true value of f at (2, 3).">
  <style>.steps-old { fill: var(--line); } .steps-new { fill: var(--accent); }</style>
  <path class="fig-line" d="M259.8 20.0 L259.8 142.0" stroke-dasharray="2 3"/>
  <text class="fig-note" x="200.6" y="14.0" xml:space="preserve">f(2, 3) = 43</text>
  <text class="fig-note" x="8.0" y="43.0" xml:space="preserve">order 0</text>
  <rect class="steps-new" x="62.0" y="30.0" width="59.8" height="18.0" data-value="13" data-dim="w"/>
  <text class="fig-text" x="129.8" y="43.0" xml:space="preserve">13</text>
  <text class="fig-note" x="8.0" y="73.0" xml:space="preserve">order 1</text>
  <rect class="steps-old" x="62.0" y="60.0" width="59.8" height="18.0"/>
  <rect class="steps-new" x="121.8" y="60.0" width="92.0" height="18.0" data-value="20" data-dim="w"/>
  <text class="fig-text" x="221.8" y="73.0" xml:space="preserve">33</text>
  <text class="fig-note" x="8.0" y="103.0" xml:space="preserve">order 2</text>
  <rect class="steps-old" x="62.0" y="90.0" width="151.8" height="18.0"/>
  <rect class="steps-new" x="213.8" y="90.0" width="41.4" height="18.0" data-value="9" data-dim="w"/>
  <text class="fig-text" x="263.2" y="103.0" xml:space="preserve">42</text>
  <text class="fig-note" x="8.0" y="133.0" xml:space="preserve">order 3</text>
  <rect class="steps-old" x="62.0" y="120.0" width="193.2" height="18.0"/>
  <rect class="steps-new" x="255.2" y="120.0" width="4.6" height="18.0" data-value="1" data-dim="w"/>
  <text class="fig-text" x="267.8" y="133.0" xml:space="preserve">43</text>
</svg>
```

```html figure=contours
<svg viewBox="0 0 300 136" role="img" aria-label="Three contour maps on the square from -1 to 1. The contour of height 1 passes through the centre in each. For the true function it bends to the right above and below the centre. For order 1 it is a straight vertical line. For order 2 it bends to the right too, nearly as much close to the centre and less far from it.">
  <style>.contours-frame { fill: none; stroke: var(--line); } .contours-hot { fill: none; stroke: var(--accent); stroke-width: 2.5; } .contours-dot { fill: var(--fg); }</style>
  <text class="fig-text" x="34.2" y="14.0" xml:space="preserve">true f</text>
  <rect class="contours-frame" x="10.0" y="24.0" width="88.0" height="88.0"/>
  <path class="fig-line" d="M50.6 112.0 L47.3 109.8 L44.4 107.6 L41.8 105.4 L39.4 103.2 L37.2 101.0 L35.3 98.8 L33.5 96.6 L31.9 94.4 L30.5 92.2 L29.2 90.0 L28.1 87.8 L27.1 85.6 L26.3 83.4 L25.5 81.2 L24.9 79.0 L24.4 76.8 L24.0 74.6 L23.7 72.4 L23.6 70.2 L23.5 68.0 L23.6 65.8 L23.7 63.6 L24.0 61.4 L24.4 59.2 L24.9 57.0 L25.5 54.8 L26.3 52.6 L27.1 50.4 L28.1 48.2 L29.2 46.0 L30.5 43.8 L31.9 41.6 L33.5 39.4 L35.3 37.2 L37.2 35.0 L39.4 32.8 L41.8 30.6 L44.4 28.4 L47.3 26.2 L50.6 24.0"/>
  <path class="contours-hot" d="M81.1 112.0 L77.8 109.8 L74.9 107.6 L72.3 105.4 L69.9 103.2 L67.7 101.0 L65.8 98.8 L64.0 96.6 L62.4 94.4 L61.0 92.2 L59.7 90.0 L58.6 87.8 L57.6 85.6 L56.8 83.4 L56.0 81.2 L55.4 79.0 L54.9 76.8 L54.5 74.6 L54.2 72.4 L54.1 70.2 L54.0 68.0 L54.1 65.8 L54.2 63.6 L54.5 61.4 L54.9 59.2 L55.4 57.0 L56.0 54.8 L56.8 52.6 L57.6 50.4 L58.6 48.2 L59.7 46.0 L61.0 43.8 L62.4 41.6 L64.0 39.4 L65.8 37.2 L67.7 35.0 L69.9 32.8 L72.3 30.6 L74.9 28.4 L77.8 26.2 L81.1 24.0"/>
  <path class="fig-line" d="M97.6 111.1 L94.5 108.9 L91.7 106.7 L89.1 104.5 L86.9 102.3 L84.8 100.1 L82.9 97.9 L81.2 95.7 L79.7 93.5 L78.3 91.3 L77.1 89.1 L76.0 86.9 L75.1 84.7 L74.3 82.5 L73.6 80.3 L73.0 78.1 L72.6 75.9 L72.2 73.7 L72.0 71.5 L71.9 69.3 L71.8 67.1 L71.9 64.9 L72.2 62.7 L72.5 60.5 L72.9 58.3 L73.5 56.1 L74.1 53.9 L74.9 51.7 L75.8 49.5 L76.9 47.3 L78.1 45.1 L79.4 42.9 L80.9 40.7 L82.6 38.5 L84.4 36.3 L86.4 34.1 L88.7 31.9 L91.1 29.7 L93.9 27.5 L96.9 25.3 L97.6 24.9"/>
  <path class="fig-line" d="M97.8 100.6 L95.9 98.4 L94.2 96.2 L92.6 94.0 L91.3 91.8 L90.0 89.6 L88.9 87.4 L87.9 85.2 L87.1 83.0 L86.4 80.8 L85.8 78.6 L85.3 76.4 L84.9 74.2 L84.7 72.0 L84.5 69.8 L84.5 67.6 L84.6 65.4 L84.8 63.2 L85.1 61.0 L85.5 58.8 L86.0 56.6 L86.6 54.4 L87.4 52.2 L88.3 50.0 L89.3 47.8 L90.5 45.6 L91.8 43.4 L93.2 41.2 L94.9 39.0 L96.7 36.8 L97.8 35.4"/>
  <circle class="contours-dot" cx="54.0" cy="68.0" r="3"/>
  <text class="fig-note" x="10.0" y="127.0" xml:space="preserve">-1</text>
  <text class="fig-note" x="50.7" y="127.0" xml:space="preserve">x</text>
  <text class="fig-note" x="91.4" y="127.0" xml:space="preserve">1</text>
  <text class="fig-text" x="126.9" y="14.0" xml:space="preserve">order 1</text>
  <rect class="contours-frame" x="106.0" y="24.0" width="88.0" height="88.0"/>
  <path class="fig-line" d="M128.0 112.0 L128.0 24.0"/>
  <path class="contours-hot" d="M150.0 112.0 L150.0 24.0"/>
  <path class="fig-line" d="M172.0 112.0 L172.0 24.0"/>
  <circle class="contours-dot" cx="150.0" cy="68.0" r="3"/>
  <text class="fig-note" x="106.0" y="127.0" xml:space="preserve">-1</text>
  <text class="fig-note" x="146.7" y="127.0" xml:space="preserve">x</text>
  <text class="fig-note" x="187.4" y="127.0" xml:space="preserve">1</text>
  <text class="fig-text" x="222.9" y="14.0" xml:space="preserve">order 2</text>
  <rect class="contours-frame" x="202.0" y="24.0" width="88.0" height="88.0"/>
  <path class="fig-line" d="M246.0 112.0 L202.0 68.0 L246.0 24.0"/>
  <path class="contours-hot" d="M264.2 112.0 L262.7 109.8 L261.2 107.6 L259.7 105.4 L258.3 103.2 L257.0 101.0 L255.7 98.8 L254.5 96.6 L253.3 94.4 L252.2 92.2 L251.2 90.0 L250.2 87.8 L249.4 85.6 L248.6 83.4 L247.9 81.2 L247.4 79.0 L246.9 76.8 L246.5 74.6 L246.2 72.4 L246.1 70.2 L246.0 68.0 L246.1 65.8 L246.2 63.6 L246.5 61.4 L246.9 59.2 L247.4 57.0 L247.9 54.8 L248.6 52.6 L249.4 50.4 L250.2 48.2 L251.2 46.0 L252.2 43.8 L253.3 41.6 L254.5 39.4 L255.7 37.2 L257.0 35.0 L258.3 32.8 L259.7 30.6 L261.2 28.4 L262.7 26.2 L264.2 24.0"/>
  <path class="fig-line" d="M278.2 112.0 L277.0 109.8 L275.8 107.6 L274.6 105.4 L273.5 103.2 L272.4 101.0 L271.4 98.8 L270.5 96.6 L269.6 94.4 L268.8 92.2 L268.0 90.0 L267.3 87.8 L266.7 85.6 L266.1 83.4 L265.6 81.2 L265.2 79.0 L264.8 76.8 L264.6 74.6 L264.4 72.4 L264.3 70.2 L264.2 68.0 L264.3 65.8 L264.4 63.6 L264.6 61.4 L264.8 59.2 L265.2 57.0 L265.6 54.8 L266.1 52.6 L266.7 50.4 L267.3 48.2 L268.0 46.0 L268.8 43.8 L269.6 41.6 L270.5 39.4 L271.4 37.2 L272.4 35.0 L273.5 32.8 L274.6 30.6 L275.8 28.4 L277.0 26.2 L278.2 24.0"/>
  <path class="fig-line" d="M290.0 112.0 L288.9 109.8 L287.9 107.6 L286.9 105.4 L285.9 103.2 L285.0 101.0 L284.2 98.8 L283.4 96.6 L282.7 94.4 L282.0 92.2 L281.3 90.0 L280.7 87.8 L280.2 85.6 L279.8 83.4 L279.3 81.2 L279.0 79.0 L278.7 76.8 L278.5 74.6 L278.3 72.4 L278.2 70.2 L278.2 68.0 L278.2 65.8 L278.3 63.6 L278.5 61.4 L278.7 59.2 L279.0 57.0 L279.3 54.8 L279.8 52.6 L280.2 50.4 L280.7 48.2 L281.3 46.0 L282.0 43.8 L282.7 41.6 L283.4 39.4 L284.2 37.2 L285.0 35.0 L285.9 32.8 L286.9 30.6 L287.9 28.4 L288.9 26.2 L290.0 24.0"/>
  <circle class="contours-dot" cx="246.0" cy="68.0" r="3"/>
  <text class="fig-note" x="202.0" y="127.0" xml:space="preserve">-1</text>
  <text class="fig-note" x="242.7" y="127.0" xml:space="preserve">x</text>
  <text class="fig-note" x="283.4" y="127.0" xml:space="preserve">1</text>
</svg>
```
