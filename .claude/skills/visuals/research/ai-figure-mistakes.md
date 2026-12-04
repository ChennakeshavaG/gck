# Research: mistakes AI agents make in hand-written SVG figures, and checks that catch them (gathered 2026-12-04)

The evidence behind the "Figure quality" rules in `../SKILL.md`. Kept as gathered.


Research from 2023 to 2026 keeps finding the same faults in figures that language models write as code:
- elements pushed off the canvas
- text overlapping other text or shapes
- text spilling out of its box
- arrows that stop short of their target or attach to the wrong box
- labels attached to the wrong element
- numbers in the figure that do not match the drawing

The main cause is that the model writes coordinates without seeing the result. Every published fix that works adds an outside check: render the figure, measure it in a browser, and send specific faults back for repair, for at most about three rounds. A vision model looking at a screenshot is a poor judge of overlap and counting. So a script should measure the geometry, and only judgement calls should be left to human eyes. No repository files were changed and no report file was written.

## 1. What goes wrong when language models write SVG, diagrams and charts as code

### Benchmarks and papers

- **SVG is the hardest format for models, and longer files make it worse.**
  - In VGBench, GPT-4 answered 54.9% of questions about SVG code correctly, against 81.0% for TikZ and 84.5% for Graphviz.
  - The authors explain this by SVG being "composed of low-level geometry primitives" that carry little meaning, and SVG accuracy "decreases steadily" as files get longer.
  - A vision model shown the rendered PNG did much better on the SVG questions (84.1%).
  - Source: Zou, Cai, Zhang, Lee (University of Wisconsin-Madison), "VGBench: Evaluating Large Language Models on Vector Graphics Understanding and Generation", EMNLP 2024, https://arxiv.org/abs/2407.10972
- **Accuracy falls with complexity.**
  - In SVGenius, on questions about what an SVG looks like, Claude 3.7 Sonnet dropped from 80.25% on easy files to 33.33% on hard ones. GPT-4o dropped from 82.72% to 42.22%.
  - Source: Chen et al. (Zhejiang University), "SVGenius: Benchmarking LLMs in SVG Understanding, Editing and Generation", 2025, https://arxiv.org/abs/2506.03139
- **Geometry diagrams from a teaching chatbot often overlap or leave the frame.**
  - Of 386 TikZ geometry diagrams, 23.1% had problem overlaps and 10.6% were not fully inside the frame.
  - The study also found labels attached to the wrong element, labelled angles that did not match the drawn angles, and labelled lengths that did not match the drawn proportions.
  - Source: Kumar, Mishra, Hao, Malik, Broman, Demszky (Stanford, KTH), "DiagramIR: An Automatic Pipeline for Educational Math Diagram Evaluation", 2025, https://arxiv.org/abs/2511.08283
- **A 2026 paper on SVG diagrams for documents names six kinds of visual fault**: "canvas clipping, content occlusion, text overflow, connector issues, misalignment, and cluttered layout".
  - Connector issues include arrows pointing the wrong way and broken or misaligned links.
  - It scores one more fault separately: the diagram contradicting the caption or leaving part of it out.
  - Only 49.1% of its base model's diagrams were acceptable before training and repair.
  - Source: Xu et al. (USTC, ByteDance, HFUT), "GVR-Coder: A Visual-Feedback Framework for Structured SVG Generation in Complex Document and Meeting Scenarios", 2026, https://arxiv.org/abs/2607.28073
- **Another 2026 paper names the same faults and measures them**: arrow ends that miss their anchor points, labels crossing box borders, and layouts running past the canvas.
  - An untuned code model put text fully inside its box 44.6% of the time.
  - It placed arrow ends within 12 px of the right anchor 31.7% of the time.
  - The best specialised systems it compares against reach about 82% and 77%.
  - Source: Li, Cai, Chen, Wang, "GeoSVG-RL: Geometry-Aware Reinforcement Learning for Layout-Constrained Text-to-SVG Diagram Generation", 2026, https://arxiv.org/abs/2605.25447
- **Charts often show the wrong data.**
  - In VisEval, 21.44% of GPT-4's matplotlib charts had the wrong data, the wrong chart type or the wrong sort order.
  - The authors' examples include a model putting the wrong quantity on the y-axis and leaving out the legend, and GPT-4 producing text that overflowed the chart.
  - Source: Chen et al. (Microsoft Research), "VisEval: A Benchmark for Data Visualization in the Era of Large Language Models", IEEE VIS 2024, https://arxiv.org/abs/2407.00981
- **Coordinates are imprecise, and shapes cover each other.**
  - Models produce "imprecise coordinates and color representations".
  - They do not model the order in which SVG paints shapes, so later shapes can cover earlier ones.
  - Source: Xing et al., "Empowering LLMs to Understand and Generate Complex Vector Graphics" (LLM4SVG), 2024, https://arxiv.org/abs/2412.11102
- **Models are poor at editing figure code to reach a visual goal.**
  - They "struggle to reliably modify code in alignment with visual intent".
  - The owner's "needs refinement" round is an editing task, so this result applies to it directly.
  - Source: Reux, Acher, Khelladi, Barais, Quinton, "LLM Code Customization with Visual Results: A Benchmark on TikZ" (vTikZ), EASE 2025, https://arxiv.org/abs/2505.04670

### Practitioners who had Claude draw diagrams

- **Missing glyphs and overflowing text.**
  - A Classmethod engineer building a Claude Code skill for SVG diagrams found that Japanese text and symbols (a tick mark, "greater than or equal") came out as empty boxes until the font was set on the root `<svg>`.
  - The skill then banned such symbols and used drawn shapes instead.
  - Excalidraw diagrams from the same model had text overflowing its boxes.
  - Source: lin-yuchen, "Claude Code Skills: Optimizing Diagram Generation: SVG vs Mermaid vs Excalidraw", Classmethod DevelopersIO, 2026, https://dev.classmethod.jp/en/articles/build-svg-diagram-skill-for-claude-code/
- **Arrows crossing labels.**
  - In a follow-up on architecture diagrams, arrows crossed labels and made them unreadable.
  - Checking overlap by hand was impractical, because the coordinates of elements inside a container are relative to that container.
  - The author says models "cannot 'see' and judge the coordinate relationships between elements".
  - Source: lin-yuchen, "Improving the GCP architecture diagram skill: automating coordinate validation", Classmethod DevelopersIO, 2026, https://dev.classmethod.jp/en/articles/gcp-architecture-diagram-skill-visual-qa-and-design-patterns/
- **An informal public record.** Since October 2024, Simon Willison has asked each new model for an SVG of a pelican riding a bicycle. The drawings form a public record of how well models place parts in a scene they cannot see. Source: Simon Willison, "Pelicans on a bicycle", 2024, https://simonwillison.net/2024/Oct/25/pelicans-on-a-bicycle/

### Not covered by any model-specific study

For these failures from the brief, I found no study of language models: inconsistent scales between panels, wrong counts of repeated elements, low contrast, colours that break in one theme, too much decoration, and missing accessibility markup. Sections 2 to 4 cover them from general sources (counting research, data-visualisation texts, WCAG).

## 2. Why these happen

- **The model cannot see what it draws.**
  - GVR-Coder names "the lack of fine-grained visual feedback to validate rendered outputs" as one of three root causes.
  - It adds that models have no built-in sense of layout, which "leads to chaotic spatial arrangements".
  - VGBench points the same way: a vision model reading the PNG beat a language model reading the SVG code.
- **Text size is not in the code.**
  - GeoSVG-RL: "the actual dimensions of a text region depend on font rendering rather than raw coordinate attributes alone".
  - The model guesses how wide a label will be. If the font is missing or still loading, the real width is different again.
- **Numbers are split into tokens, so coordinate arithmetic is fragile.**
  - Most models "treat numbers as individual characters, making it difficult for them to understand continuous numerical data" (LLM4SVG).
  - How digits are split into tokens changes arithmetic accuracy. On one addition task, GPT-3.5 went from 75.6% to 97.8% when digits were grouped from the right.
  - Source: Singh and Strouse, "Tokenization counts: the impact of tokenization on arithmetic in frontier LLMs", 2024, https://arxiv.org/abs/2402.14903
- **Spatial reasoning from text is weak.** In SpatialEval, some strong models scored below random on questions about positions and relations. Source: Wang et al., "Is A Picture Worth A Thousand Words? Delving Into Spatial Reasoning for Vision Language Models", NeurIPS 2024, https://arxiv.org/abs/2406.14852
- **Counting is unreliable.**
  - The counting accuracy of GPT-4o mini and Claude 3.5 Sonnet varied by up to 80% depending on tokenization.
  - A model writing out 20 grid cells by hand can easily write 19.
  - Source: Zhang, Cao, You, "Counting Ability of Large Language Models and Impact of Tokenization", 2024, https://arxiv.org/abs/2410.19730
- **SVG paints in document order.**
  - A box written after a label covers the label, whatever the coordinates say.
  - A related Draw.io finding: arrows are always drawn above labels, so giving labels a background does not help, and arrows must be routed around labels.
  - Sources: LLM4SVG and the Classmethod architecture article, both above.
- **Re-reading its own code does not fix it.**
  - Models "struggle to self-correct their responses without external feedback, and at times, their performance even degrades after self-correction".
  - The fix needs something outside the model: a renderer, a measurement or a test.
  - Source: Huang et al. (Google DeepMind, UIUC), "Large Language Models Cannot Self-Correct Reasoning Yet", ICLR 2024, https://arxiv.org/abs/2310.01798
- **A vision model is also a poor judge of geometry.**
  - In BlindTest, vision models (Claude 3.5 Sonnet among them) failed simple tasks: counting where lines cross, telling whether two circles overlap or only touch, and counting overlapping or nested shapes. The best model scored 74% on tasks people get 100% right.
  - VisEval's authors found GPT-4V's accuracy on overflow and overlap "not sufficiently high", so they measured those in a simulated browser instead.
  - Sources: Rahmanzadehgervi, Bolton, Taesiri, Nguyen, "Vision language models are blind", ACCV 2024, https://arxiv.org/abs/2407.06581; VisEval, above.

## 3. How people avoid or fix these faults

### Render, look, repair, and stop after about three rounds

- **Visual feedback adds several points.** MatPlotAgent renders each chart and has a vision model suggest fixes to the model writing the code. Without that visual feedback, GPT-4's score fell by about 7.7 points (61.16 to 53.44). Source: Yang et al. (Tsinghua), "MatPlotAgent: Method and Evaluation for LLM-Based Agentic Scientific Data Visualization", Findings of ACL 2024, https://arxiv.org/abs/2402.11453
- **Repair rounds help, up to about three.**
  - GVR-Coder's checker reads the caption, the SVG and the rendered image, and names each fault by category.
  - A repair step turns the named faults into code edits: moving coordinates, recalculating spacing, fixing the viewBox.
  - Acceptable diagrams rose from 66.6% to 82.8%, 93.4% and 95.9% over three repair rounds. A fourth round added almost nothing, so the loop stops at three.
  - The checker is told to "focus only on severe issues that affect readability".
  - Source: GVR-Coder, above.
- **Correct the rough layout first.** Chat2SVG renders a draft, has the model inspect it, and corrects it in a loop before any detail is added. Source: Wu, Su, Liao, "Chat2SVG: Vector Graphics Generation with Large Language Models and Image Diffusion Models", CVPR 2025, https://arxiv.org/abs/2411.16602
- **Check the plan before drawing.** DiagrammerGPT has one model plan the parts and their boxes, and a second model check the plan before anything is drawn. Source: Zala, Lin, Cho, Bansal, "DiagrammerGPT: Generating Open-Domain, Open-Platform Diagrams via LLM Planning", 2023, https://arxiv.org/abs/2310.12128
- **Split the review.** PlotGen uses three reviewers: one checks the data values, one the text labels, one the rendered look. It reports results 4 to 6% better. Source: Goswami, Mathur, Rossi, Dernoncourt, "PlotGen: Multi-Agent LLM-based Scientific Data Visualization via Multimodal Feedback", 2025, https://arxiv.org/abs/2502.00988
- **Give the agent a check that returns pass or fail.** Anthropic's Claude Code guide says to give Claude "something it can run that comes back pass or fail" and lists a browser screenshot beside the mockup as one such check. It also says to ask for the evidence: the command and its output, or the screenshot. Source: Anthropic, "Best practices for Claude Code", https://code.claude.com/docs/en/best-practices
- **Look at a PNG, fix, repeat.** The Classmethod skill converts each SVG to PNG, has Claude look at the PNG, fixes it and converts again. The author found that "concrete templates and rules are more effective than vague instructions". Source: Classmethod SVG article, above.

**Guidance.** Feedback must name the element and the fault, for example "label 'Training set' overflows its box by 14 units on the right". "Make it look better" does not work. A 2026 paper on plot code argues that refinement works only when each fault is located and the model can turn it into a correct edit. Its method finds and locates errors before fixing them. Source: Guo et al., "Simple Test-Time Refinement for Plot-to-Code Generation via Visual-Code Diagnostics", 2026, https://arxiv.org/abs/2611.10840

### Measure geometry in a browser instead of judging it by eye

- **VisEval** measures canvas size and element positions in a simulated browser to find text overflow and overlap. It leaves only judgement calls, such as tick choice and overall readability, to a vision model. Source: VisEval, above.
- **GeoSVG-RL's checker** renders in a browser and measures with `getBBox()` and `getBoundingClientRect()`. Its tests can be copied as rules:
  - the combined box of all visible elements lies inside the canvas;
  - each label lies inside its assigned box with at least 6 px clear on every side;
  - each arrow end is within 12 px of its anchor point, with ends read from the path after transforms;
  - a figure that does not render within 5 seconds fails.
  - Source: GeoSVG-RL, above.
- **A community Claude skill, "svg-check"**, makes a Playwright script that measures bounding boxes the test a figure must pass ("eyeballing is not sufficient"). It flags text whose box runs more than 2 px past its rectangle, and takes light and dark screenshots for what the script cannot check. I could read it only through search snippets. Source: sordi-ai, "svg-check", https://claude-plugins.dev/skills/@sordi-ai/skill-everything/svg-check
- **The Classmethod diagram validator**:
  - converts relative coordinates to absolute ones;
  - estimates label boxes from font size and character count;
  - flags four kinds of overlap: arrow on label, container on container, icons closer than 10 px, and label on label;
  - keeps an ignore list for overlaps that are intended.
  - Source: Classmethod architecture article, above.
- **The open-source "diagram-design" skill** includes a geometry checker. It reports each fault with the overlap in pixels and a suggested move. Source: Cathryn Lavery, "diagram-design", GitHub, https://github.com/cathrynlavery/diagram-design
- **Rule checks did better than a model judge on spatial faults.**
  - DiagramIR has a model translate TikZ into a fixed schema, then runs plain rule checks on the result.
  - This agreed with human raters better than GPT-5 judging from the code and the image, at about a tenth of the cost. The model judge did better only on angle labels.
  - Hand-written SVG does not need the translation step: mark the structure in the SVG itself. VisEval does this, reading chart structure from `id` attributes in the SVG.
  - Sources: DiagramIR and VisEval, above.

**How to measure.**
- Wait for `document.fonts.ready` before measuring text. It resolves only once fonts have loaded and layout is done. Source: MDN, "FontFaceSet: ready", https://developer.mozilla.org/en-US/docs/Web/API/FontFaceSet/ready
- `getBBox()` returns a box in the element's own coordinates. It ignores the element's transforms and its parents' transforms, and it leaves out the stroke unless asked. Source: MDN, "SVGGraphicsElement: getBBox()", https://developer.mozilla.org/en-US/docs/Web/API/SVGGraphicsElement/getBBox
- To compare elements in different groups, use `getBoundingClientRect()`, which reports screen pixels with all transforms applied.
- `getComputedTextLength()` gives the width a run of text takes up. Source: MDN, https://developer.mozilla.org/en-US/docs/Web/API/SVGTextContentElement/getComputedTextLength

### Compute coordinates with code, and reuse tested parts

- **Plan the layout before drawing.**
  - GeoSVG-RL has the model first write a layout plan as a "geometric contract", then the SVG.
  - LayoutGPT found that models plan layouts better when the layout is written in a CSS-like form (left, top, width, height).
  - Sources: GeoSVG-RL, above; Feng et al., "LayoutGPT: Compositional Visual Planning and Generation with Large Language Models", NeurIPS 2023, https://arxiv.org/abs/2305.15393
- **Let helpers write the numbers.**
  - Models handle higher-level descriptions better than raw coordinates (VGBench), and layout engines such as Mermaid place elements reliably (Classmethod).
  - This site's rules forbid a diagram library, so the lesson for it is a small set of its own helpers:
    - a scale function that turns a data value into a coordinate;
    - a loop that draws n cells from the number n;
    - a row or grid helper that spaces boxes evenly;
    - a label helper that sizes a box from measured text.
  - The agent writes the data and the structure; the helpers write the coordinates.
- **Keep proportional ink.** "The sizes of shaded areas in a visualization need to be proportional to the data values they represent", so bars on a linear axis start at zero. Source: Claus Wilke, "Fundamentals of Data Visualization", chapter "The principle of proportional ink", 2019, https://clauswilke.com/dataviz/proportional-ink.html
- **Make panels comparable.** Panels meant to be compared need "the same axis ranges and scalings", aligned axes, and the same colours and symbols for the same things. Source: Wilke, chapter "Multi-panel figures", https://clauswilke.com/dataviz/multi-panel-figures.html
- **Give the agent templates and hard limits.**
  - The Classmethod skill keeps:
    - a shared `<defs>` block (arrowheads, filters);
    - named parts (card, badge, decision node);
    - colours named by meaning;
    - limits: at most 12 nodes, split the diagram if 2 or more arrows cross, nesting no deeper than 3 levels.
  - The diagram-design skill:
    - puts every coordinate, width and gap on a 4 px grid;
    - uses 1 px hairlines, a corner radius of at most 10 px, and one accent colour;
    - says "every node earns its place".
  - Sources: Classmethod SVG article and diagram-design, above.

### Lint, test data against marks, and keep visual baselines

- **Visualisation linting** checks a chart or its code against rules and explains each failure. McNutt and Kindlmann built a linter for matplotlib, and VizLinter added automatic fixes for Vega-Lite charts. Source: Chen et al., "VizLinter: A Linter and Fixer Framework for Data Visualization", IEEE VIS 2021, https://arxiv.org/abs/2108.10299
- **Metamorphic testing** changes the data and checks that the chart changes as it should. This finds charts that look right but do not follow their data. Source: McNutt, Kindlmann, Correll, "Surfacing Visualization Mirages", CHI 2020, https://arxiv.org/abs/2001.02316. For this site, a simple version: put each mark's value in a `data-value` attribute and test that length divided by value is the same for every mark.
- **Screenshot comparison.**
  - Playwright's `toHaveScreenshot` saves a reference image on the first run and compares later runs against it. It has a per-pixel `threshold` (default 0.2) and an optional `maxDiffPixels`.
  - Rendering "can vary based on the host OS, version, settings, hardware", so references must be made and compared on the same machine setup.
  - Source: Playwright, "Visual comparisons", https://playwright.dev/docs/test-snapshots
  - A reference image only catches change. It cannot tell a good figure from a bad one, so take it after the owner has approved the figure.

## 4. Presentation quality for diagrams on the web

### Crisp lines

- **The half-pixel rule.** A 1 px stroke is centred on its path. At a whole-number coordinate it covers half of each of two pixels and looks grey and blurred. At a half coordinate such as 10.5 it fills one pixel and looks sharp. Sources: Kilian Valkhof, "The problem with SVG and Canvas", 2010, https://kilianvalkhof.com/2010/design/the-problem-with-svg-and-canvas; MDN, "Applying styles and colors" (canvas), https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Applying_styles_and_colors
- **The rule breaks when the figure scales.**
  - The half-pixel rule works only when one SVG unit is exactly one device pixel.
  - These figures scale with the column width through the `viewBox`, so on a phone one unit is a fraction of a pixel and half-pixel positions no longer fall on pixel centres.
  - On 2x and 3x phone screens the blur is small anyway.
  - This is my reasoning from how the `viewBox` scales (MDN, "viewBox", https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/viewBox), not a sourced finding.
- **`shape-rendering="crispEdges"`** turns off anti-aliasing and may move lines onto device pixels. It suits axis lines and grid rules, not curves or diagonals. Source: MDN, "shape-rendering", https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/shape-rendering. A Firefox bug report says `<line>` is drawn crisp whatever the setting.

### Stroke widths that scale

- **Strokes shrink with the figure.**
  - In a scaled SVG, `stroke-width` scales with the figure. A 1-unit line in a 640-wide figure shown 343 px wide is about half a pixel and looks faint.
  - `vector-effect="non-scaling-stroke"` keeps the width fixed in screen pixels. It has worked in all major browsers since July 2020. No browser implements the other `vector-effect` values.
  - Source: MDN, "vector-effect", https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/vector-effect
- **Arrowheads.**
  - Arrowheads scale with the stroke width by default (`markerUnits="strokeWidth"`).
  - `refX` and `refY` set which point of the marker sits on the end of the line.
  - `orient="auto-start-reverse"` turns a marker at the start of a line to point backwards.
  - Put `refX` at the arrow tip and end the line at the target's edge, so the tip touches the box without running into it.
  - Source: MDN, "<marker>", https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/marker

### Text

- **Text shrinks with a scaled SVG.** Rendered size = font-size × (rendered width ÷ viewBox width). A 14-unit label in a 640-wide figure renders at about 7.5 px in a 343 px phone column. Check the rendered size, not the number in the code.
- **Fonts.** Inline SVG uses the page's fonts. An SVG used through `<img>` or as a CSS background cannot load outside resources, so its text falls back to another font unless the font is embedded as a data URL. Source: MDN, "SVG as an image", https://developer.mozilla.org/en-US/docs/Web/SVG/Guides/SVG_as_an_image
- **Vertical centring.** d3's axis does not use `dominant-baseline`. It shifts text with `dy="0.32em"` to centre it on a tick, or `dy="0.71em"` to hang it below a tick. Source: d3-axis source, https://github.com/d3/d3-axis/blob/main/src/axis.js
- **Labels on top of lines.** Where a label must sit over lines or shapes, give it an outline in the background colour. `paint-order="stroke"` paints the outline under the letters. Sources: MDN, "paint-order", https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/paint-order; Muth (below) recommends the outline.
- **Datawrapper's rules for chart text:**
  - label elements directly, as close to them as possible;
  - use at least 12 px, regular weight, sentence case;
  - use only two clearly different text levels, for example 12 px grey and 14 px black;
  - do not rotate labels;
  - left-align text longer than about ten words;
  - do not shrink text to make it fit: move it, or make the chart bigger.
  - Source: Lisa Charlotte Muth, "What to consider when using text in data visualizations", Datawrapper, 2022, https://www.datawrapper.de/blog/text-in-data-visualizations

### Canvas demos

- **Sharpness.** Set the canvas's pixel size to its CSS size times `devicePixelRatio`, then call `ctx.scale(dpr, dpr)`. Otherwise it looks blurred on phone screens. Source: MDN, "Window: devicePixelRatio", https://developer.mozilla.org/en-US/docs/Web/API/Window/devicePixelRatio
- **Themes, fallback and motion.** This guidance is mine, from how canvas works:
  - Canvas pixels do not follow CSS. A demo that reads colour tokens once keeps the old theme's colours after a theme switch, so it must read the tokens again and redraw whenever the theme changes or the canvas resizes.
  - Put fallback content inside `<canvas>` so the page makes sense without script.
  - Respect `prefers-reduced-motion` for anything animated.

### Consistency, white space and grid

- **One style per figure.** Use one stroke width for lines (plus at most one heavier width for emphasis), one corner radius, one arrowhead, and two text sizes. The same thing should look the same in every figure. Sources: Wilke, "Multi-panel figures", above; diagram-design rules, above.
- **Grid and spacing.**
  - Put coordinates on a grid (diagram-design uses 4 px) and keep gaps between neighbouring elements equal, so rows line up and spacing looks even.
  - Leave clear space inside boxes. GeoSVG-RL fails a label closer than 6 px to its box edge.
  - Leave a margin inside the `viewBox` so strokes and arrowheads are not cut off at the edge.

### Contrast, themes and accessibility

- **Contrast.**
  - Parts of a graphic needed to understand it must have at least 3:1 contrast with the colours next to them. For example, the lines in a line chart need 3:1 against the background.
  - Text in a graphic must meet WCAG 1.4.3: 4.5:1, or 3:1 for large text.
  - Exempt: a graphic whose text gives the same information, and a graphic that is only decorative.
  - Source: W3C, "Understanding SC 1.4.11 Non-text Contrast", WCAG 2.2, https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html. Check both themes.
- **Accessible names.** For an inline SVG that carries meaning, the pattern that worked best across screen readers was `role="img"`, with `aria-labelledby` pointing at a `<title>` and a `<desc>`. Source: Carie Fisher, "Creating Accessible SVGs", Deque, 2019, https://www.deque.com/blog/creating-accessible-svgs/
- **Descriptions.**
  - A chart or diagram needs a short description that names it, and a long description that gives its information in text.
  - The long description is best placed in the main content, for example in a `<figcaption>`.
  - Source: W3C WAI, "Complex Images" tutorial, https://www.w3.org/WAI/tutorials/images/complex/
  - In study notes the surrounding prose often serves as the long description, so the figure should not hold facts the text lacks.

### Decoration

- **What the study found.**
  - Embellished charts did not lower accuracy, and people remembered them better two to three weeks later.
  - Background images made charts harder to read, and the result depended on where the extra ink went.
  - Source: Bateman et al., "Useful Junk? The Effects of Visual Embellishment on Comprehension and Memorability of Charts", CHI 2010, https://vis.csail.mit.edu/classes/6.859/readings/pdfs/Bateman-UsefulJunk.pdf
- **For teaching figures**, this supports cutting decoration that carries no meaning, and keeping marks that help a reader remember the idea.

## Checklist

Each check is marked automatable, with how, or needs eyes. "Browser script" means a Playwright script that:
- opens the built page at 375 and 320 wide, in light and dark;
- waits for `document.fonts.ready`;
- measures with `getBoundingClientRect()`.

1. **Everything is inside the figure.** Automatable: the combined box of all visible elements, including strokes and markers, lies inside the `<svg>` element's box with a margin of a few pixels.
2. **Every label fits inside its box, with at least 6 units clear on each side.** Automatable once each label and its box share a group or a `data-box` reference: a browser script tests containment.
3. **No two text elements overlap.** Automatable: test every pair of `<text>` boxes for intersection, with 1 px tolerance.
4. **No shape painted later covers a label.** Automatable, either way:
   - sample points inside each text box with `document.elementFromPoint()` and check that the topmost element is that text (it skips elements with `pointer-events: none`);
   - or test text boxes against the boxes of filled shapes that come later in the document.
5. **No line or arrow crosses a label.** Automatable: sample points along each path with `getPointAtLength()` and test them against text boxes plus padding.
6. **Each arrow touches its target and points the right way.** Automatable when arrows carry `data-from` and `data-to`:
   - the end point (from `getTotalLength()`, mapped with `getScreenCTM()`) is within about 2 px of the target's edge and not inside it;
   - the arrowhead is on the target end.
7. **Rendered text meets the site's minimum size at 375 and 320 wide.** Automatable: font-size × `getScreenCTM().a`, or the height of the rendered box.
8. **Lines render at least about 1 CSS px wide on a phone.** Automatable: stroke-width × scale factor, or check that `vector-effect="non-scaling-stroke"` is set.
9. **Counts match.** Automatable: the number of cells, steps or marks (`querySelectorAll`) equals a `data-count` on the figure and the number given in the text. Better still, have a helper draw n items from the number n.
10. **Marks match the data.** Automatable, when each mark carries `data-value`:
    - bar length divided by value is the same for every bar, within 0.5 units;
    - bars start at the zero line;
    - points sit at the coordinate the scale gives.
11. **Panels meant to be compared use the same scale.** Automatable if each panel declares its domain: compare domains and pixels per unit. Otherwise needs eyes.
12. **No colour is written directly in a figure.** Automatable: lint the source for hex, `rgb()` and named colours in SVG attributes and canvas code. All colours come from tokens or `currentColor`.
13. **Contrast passes in both themes.** Automatable: resolve the computed `fill` and `stroke` in each theme and compute the WCAG ratio against the background. Text needs 4.5:1 (3:1 for large text); lines and shapes needed to read the figure need 3:1.
14. **Every character has a glyph in the site's cut-down fonts.** Automatable: collect the characters in all figure text and compare them with each font file's character map, for example with fontTools. Flag symbols such as ticks and arrows typed as text.
15. **No sideways scroll.** Automatable: `scrollWidth <= clientWidth` for the page and for each figure, at 320 and 375.
16. **Coordinates sit on the grid and gaps are even.** Automatable:
    - parse `x`, `y`, `width` and `height` and check they are multiples of the grid step;
    - in each row or column, the gaps between neighbouring boxes are equal within 0.5 units.
17. **One style per figure.** Automatable: collect the computed stroke widths, corner radii (`rx`) and font sizes, and flag any figure that uses more than the allowed set, for example two text sizes, two stroke widths and one radius.
18. **Clutter stays within limits.** Partly automatable: count nodes, colours and arrow crossings against limits such as 12 nodes and fewer than 2 crossings. Whether every element earns its place needs eyes.
19. **Accessible name and description.** Automatable:
    - each meaningful `<svg>` has `role="img"` and `aria-labelledby` pointing at a non-empty `<title>` (and a `<desc>`), or sits in a `<figure>` with a `<figcaption>`;
    - decorative SVGs have `aria-hidden="true"`;
    - axe-core's `svg-img-alt` rule covers part of this.
20. **The page makes sense without script.** Automatable: load the page with JavaScript disabled, and check that each SVG is in the built HTML and each `<canvas>` has fallback content.
21. **Canvas demos are sharp, follow the theme and respect reduced motion.** Automatable:
    - `canvas.width` equals the CSS width × `devicePixelRatio`;
    - switching the theme changes the pixels;
    - with `prefers-reduced-motion` emulated, nothing animates.
22. **The figure agrees with the text.** Partly automatable: extract the figure's labels and numbers and check each one appears in the post or its data. Whether the picture shows what the prose says needs eyes.
23. **The figure teaches one idea, and the eye goes to it first.** Needs eyes: the owner, or a fresh reviewer, at phone width in both themes.
24. **Labels are short enough and worded like the prose.** Needs eyes, helped by a script that lists labels longer than a set number of characters.
25. **A reference screenshot exists once the owner approves.** Automatable: Playwright `toHaveScreenshot` at 375 and 320 in both themes, made and compared on the same machine setup.

## What I could not verify

- **Unconfirmed claim about refinement.** A search snippet said self-debugging and multi-agent refinement can make plot code worse (Guo et al., arXiv 2611.10840). The abstract I could read describes their locate-then-fix method but not that finding.
- **A figure left out.** A search snippet said vision models found only 14 to 30% of layout bugs in canvas apps (Macklon and Bezemer, "Exploring the Capabilities of Vision-Language Models to Detect Visual Bugs in HTML5 <canvas> Applications", 2025, https://arxiv.org/abs/2501.09236). The abstract gives no per-type numbers, so I left this out of the findings.
- **Two pages would not load.** The "svg-check" skill page returned 402 and the Towards AI article "Stop fixing your AI SVGs" returned 403. What I report about svg-check comes from search snippets.
- **No direct measurement for this kind of figure.** I found no study of how often Claude gets hand-written SVG figures like this site's wrong. The closest are SVGenius (Claude 3.7 Sonnet on understanding SVG) and BlindTest (Claude 3.5 Sonnet on seeing simple geometry).
- **Gaps in the model studies.** I found no study of language models on inconsistent panel scales, colours that break in one theme, or missing accessibility markup. That guidance comes from general sources.
- **My own reasoning, not sourced:**
  - that the half-pixel rule stops working once the `viewBox` scales the figure;
  - that `crispEdges` at a fractional scale can give lines of uneven width.
- **Unchecked details:**
  - whether `non-scaling-stroke` changes arrowhead size;
  - whether the Firefox bug about `<line>` always drawing crisp is still open (it was open when last reported).
- **Text sizes.** The 12 px minimum is Datawrapper's rule for charts. The site's visuals skill may set its own sizes.
