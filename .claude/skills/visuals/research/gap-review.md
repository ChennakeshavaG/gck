# Second pass on the visuals skill and its research (2026-12-04)

I read SKILL.md and both research reports in full. I also checked the site's CSS (`.figure`, `.fig-text`, the type tokens), the knowledge-points and blind-test templates, the checker's constants, and sample post 09. I edited no project file. Where I could not open a full text, I say so ("abstract only" or "secondary source").

These numbers come from `global.css` and report 2's measurements and are used throughout: body text 17 px, captions 15 px (0.88 em), h3 20 px, h2 23.7 px. The figure box has 14 px padding and a 1 px border, so the drawing is 305 px wide on a 375 px phone, 250 px at 320, and 609 px on a 1280 px laptop.

## 1. Gaps: well-supported guidance the skill and reports do not have

### 1.1 Test yourself: retrieval, spacing, interleaving and hidden answers

What it says. Practice testing and spreading practice over time are the two study methods with the strongest evidence. Rereading and highlighting help little (Dunlosky and others, 2013). In real classrooms, quizzing raised achievement by about half a standard deviation (g = 0.50, 222 studies, 48,478 students; Yang and others, 2021). Retrieval works best when it is spaced out, after some forgetting (Carpenter, Pan and Butler, 2022). Interleaving means mixing questions on different ideas. Its overall effect was g = 0.42. It was strongest when the categories were similar and easy to confuse (paintings g = 0.67), small for maths tasks (g = 0.34), and harmful for word lists (g = -0.39) (Brunmair and Richter, 2019; read in the preprint).

Why it matters here. The posts end with "Test yourself", and the owner reads on a phone. In the sample post the answers sit in a blockquote directly under the questions. They are on screen while the reader tries, so the reader can read an answer instead of recalling it. The skill says nothing about how these questions should be built.

Proposed change. Add a section "Test yourself":

> End each post with 3 to 6 questions that make the reader write an answer (a number, a sentence, a sketch). Avoid multiple choice. Put the answers in a closed `<details>` block so the reader tries first. It works without script, but it changes every post, so it is the owner's call. Include one or two questions from earlier posts or weeks, so ideas come back after some days. Include at least one question that asks which idea or method fits a new case, mixing ideas that are easy to confuse. Include one question that asks the reader to draw or label a figure from memory.

Sources:
- "Improving Students' Learning With Effective Learning Techniques", John Dunlosky, Katherine Rawson, Elizabeth Marsh, Mitchell Nathan, Daniel Willingham, 2013, Psychological Science in the Public Interest 14(1), https://www.psychologicalscience.org/journals/pspi/1529100612453266/
- "Testing (Quizzing) Boosts Classroom Learning: A Systematic and Meta-Analytic Review", Chunliang Yang, Liang Luo, Miguel Vadillo, Rongjun Yu, David Shanks, 2021, Psychological Bulletin, https://doi.org/10.1037/bul0000309
- "The science of effective learning with spacing and retrieval practice", Shana Carpenter, Steven Pan, Andrew Butler, 2022, Nature Reviews Psychology 1, https://www.nature.com/articles/s44159-022-00089-1 (abstract and press summaries only)
- "Similarity matters: A meta-analysis of interleaved learning and its moderators", Matthias Brunmair and Tobias Richter, 2019, Psychological Bulletin, https://www.psychologie.uni-wuerzburg.de/fileadmin/06020400/2019/Brunmair_Richter_in_press__2019_META-ANALYSIS_OF_INTERLEAVED_LEARNING.pdf

### 1.2 Questions before the reveal

What it says. A reader who answers a question before studying the material learns that material better, even when the first answer is wrong, provided they then see the correct answer (Pan and Carpenter, 2023, a review of more than 60 articles). This agrees with Kim, Reinecke and Hullman (2017), which is already in report 1.

Why it matters here. The skill puts "one short question or prediction under a figure". Under a static figure the answer is already on screen, so the reader has nothing left to predict.

Proposed change. Replace the "Something to do" bullet with:

> **Something to do:** ask the question before the reader can see the answer. Put it above the figure, before the last panel of a step series, or under the figure with the answer in a `<details>` block. Then show or state the answer.

Source: "Prequestioning and Pretesting Effects: a Review of Empirical Research, Theoretical Perspectives, and Implications for Educational Practice", Steven Pan and Shana Carpenter, 2023, Educational Psychology Review 35, https://link.springer.com/doi/10.1007/s10648-023-09814-5 (abstract only)

### 1.3 Pictures make readers feel they learned more than they did

What it says. Students judge that a text with pictures teaches more than text alone. They do so even when the pictures are decorative photographs that add nothing (Serra and Dunlosky, 2010). Report 1 already notes that animation can give an illusion of understanding (Franconeri and others, 2021).

Why it matters here. A picture-first post will feel easier. The owner may trust that feeling and skip the questions, and the questions are the part that checks whether they learned.

Proposed change. Add to "The shape of a picture-first post":

> A picture-first post feels easier than it is. Keep "Test yourself" at full strength. Never drop a question because a figure seems to show the answer.

Source: "Metacomprehension judgements reflect the belief that diagrams improve learning from text", Michael Serra and John Dunlosky, 2010, Memory 18(7), 698 to 711 (secondary sources only, for example https://link.springer.com/article/10.1007/s11409-023-09343-0)

### 1.4 Picture first has conditions

What it says. A review of studies on whether to show the picture or the text first concluded that the order alone does not decide the result. Whichever of the two is less complex should come first, and the benefit depends on what kind of knowledge is tested. Secondary summaries add two points: picture first helps learners with little prior knowledge, and a few seconds of looking at a picture gives a gist that helps the reader understand the text that follows.

Why it matters here. The owner chose picture first, and for a novice the evidence mostly supports it. It fails when the picture cannot be read without words the reader does not know yet. Pre-training, already in the skill, is the fix for that case.

Proposed change. Replace "Each section opens with a visual," with:

> **Each section opens with a visual when its idea has a shape** (a process, a structure, a comparison, a quantity). If the picture can only be read with names the reader has not met, give those names first, in one sentence or a labelled parts figure. A section about a condition, a reason or a definition may open with a sentence and a labelled example.

Source: "Picture or Text First? Explaining Sequence Effects when Learning with Pictures and Text", Alexander Eitel and Katharina Scheiter, 2015, Educational Psychology Review 27(1), 153 to 180, https://ub01.uni-tuebingen.de/xmlui/handle/10900/62682 (abstract and secondary summaries only)

### 1.5 Line up the parts that are compared

What it says. Two visuals are compared faster and more accurately when their matching parts line up. If the structure runs left to right (a time axis, a row of bars), put the two visuals one above the other, so matching parts share an x position. If the structure runs top to bottom, put them side by side. Four experiments supported this, and the authors spell out what it means for teaching material (Matlen, Gentner and Franconeri, 2020; I read the full text). A meta-analysis of 57 experiments found that learning by comparing cases has a medium effect overall (Alfieri, Nokes-Malach and Schunn, 2013; I did not see the exact effect size).

Why it matters here. Phones stack panels vertically. Stacking helps comparisons whose structure runs left to right. It hurts comparisons whose structure runs top to bottom, such as a tall tree or a stack of network layers.

Proposed change. Add to the small multiples bullet:

> Place compared panels so that matching parts line up. Stack panels whose structure runs left to right (a number line, a time axis, a row of boxes), using the same x positions and the same scale. Put panels whose structure runs top to bottom (a tree, a stack of layers) side by side. Phones stack panels, so where you can, draw comparisons with left-to-right structure.

Sources:
- "Spatial Alignment Facilitates Visual Comparison", Bryan Matlen, Dedre Gentner, Steven Franconeri, 2020, Journal of Experimental Psychology: Human Perception and Performance 46(5), 443 to 457, https://groups.psych.northwestern.edu/gentner/papers/MatlenEtAl_2020-SpatialAlign.pdf
- "Learning Through Case Comparisons: A Meta-Analytic Review", Louis Alfieri, Timothy Nokes-Malach, Christian Schunn, 2013, Educational Psychologist 48(2), https://doi.org/10.1080/00461520.2013.775712 (abstract only)

### 1.6 Step panels: what comics research adds

What it says.
- In comics, readers fill in what must have happened between two panels. McCloud calls this "closure". The kind of jump between panels (one moment to the next, one action to the next, one subject to another) sets how much the reader must fill in.
- Reading a sequence of pictures is a learned skill. Readers who know the conventions understand sequences better (Cohn, 2020).
- Data comics improved understanding and recall compared with infographics, in a lab study and a study in the wild (Wang and others, 2019).
- Bostock says the same about algorithms. Pick key frames and show them like a comic strip, because a static display of every step can be scanned faster than an animation can be replayed. He also warns that one run of a random algorithm can mislead.
- A 2023 meta-analysis of educational comics reports g = 0.71 on achievement. It appeared in a small journal, and a registered review by Cohn's group is still in progress, so treat that number as weak.

Why it matters here. The skill's "Small steps" rule is right, but it does not say how to make panels readable as a sequence.

Proposed change. Replace the "Small steps" bullet with:

> **Small steps:** a process becomes numbered panels, one change per panel. Keep the frame fixed (same scale, same positions, same parts), so the step is the only difference between two panels. Make each change small enough that the reader can see how one panel leads to the next. If they would have to guess, add the missing panel. Label each panel with the change it shows ("assign", "move centroids"). Highlight what is new, grey what came before, and keep one reading order (top to bottom on a phone). If the process starts at random, show two or three runs.

Sources:
- Understanding Comics, Scott McCloud, 1993 (closure and the six kinds of panel transition, from secondary summaries such as https://www.supersummary.com/understanding-comics/chapters-3-6-summary)
- "Visual narrative comprehension: Universal or not?", Neil Cohn, 2020, Psychonomic Bulletin and Review 27, 266 to 285, https://pmc.ncbi.nlm.nih.gov/articles/PMC7093370
- "Comparing Effectiveness and Engagement of Data Comics and Infographics", Zezhong Wang, Shunming Wang, Matteo Farinella, Dave Murray-Rust, Nathalie Henry Riche, Benjamin Bach, 2019, CHI, https://repository.tudelft.nl/record/uuid:05d1d9c0-302e-42f0-af79-b30da4c9b787 (abstract only)
- "Design Patterns for Data Comics", Benjamin Bach and others, 2018, CHI, https://www.research.ed.ac.uk/en/publications/design-patterns-for-data-comics/ (abstract only)
- "Visualizing Algorithms", Mike Bostock, 2014, https://bost.ocks.org/mike/algorithms/
- "The Effectiveness of Using Comics in Education: A Meta-analytic and Meta-thematic Analysis Study", Topkaya, Batdı, Durmuş and Özkaya, 2023, https://doaj.org/article/962077127c1448549248e0aa9d09b30b (abstract only)

### 1.7 Practical rules for demos from Red Blob Games

What it says. Amit Patel adds interaction to a static diagram one step at a time, and writes that "not everything benefits from being interactive". His design notes give concrete rules:
- Use bright, saturated colour only for small, important things. A large bright area makes everything else look unimportant.
- Give one concept the same colour in the diagram, the text and the code.
- Colour a slider like the line it controls.
- Put sliders and buttons below the diagram, so the finger does not cover it.
- Put a larger, invisible hit area under a small draggable handle.
- Use drag instead of hover on touch screens.
- Make the first section useful on its own, because web readers leave at any point.

Why it matters here. The skill's "Demos" section is missing these details, and they cost little to follow.

Proposed change. Add to "Demos":

> Controls sit below the canvas, so a finger on them does not hide the picture. A control is coloured like the thing it changes. A small handle gets an invisible hit area at least 44 px across. Use bright colour for small important marks only, never for large areas. Build the static figure first, then add one control at a time, and stop when the demo answers its one question.

Sources:
- "Little things", Amit Patel, Red Blob Games, https://redblobgames.com/making-of/little-things
- "Making of: circle drawing", Amit Patel, Red Blob Games, https://www.redblobgames.com/making-of/circle-drawing/
- Talk notes on interactive tutorials, Amit Patel, 2023, https://www.redblobgames.com/x/2306-educ432/

### 1.8 Dragging needs a second way, and touch targets need to be larger

What it says. WCAG 2.2 success criterion 2.5.7, Dragging Movements (level AA), requires that anything done by dragging can also be done with a single pointer and no dragging, unless dragging is essential. A range slider counts as dragging. Tapping the track, or a number field beside it, is an accepted alternative. Neither report mentions 2.5.7. For target size:
- 24 by 24 CSS px is the AA minimum (2.5.8).
- 44 by 44 CSS px is the AAA level (2.5.5).
- Apple recommends 44 by 44 pt, and Google 48 by 48 dp.

Why it matters here. The skill's demos invite dragging ("drag the point"). It sets controls at 24 px, and the course uses 34 px. On a 375 px iPhone, 34 px is about 5.6 mm, below Apple's roughly 7 mm.

Proposed change. Replace the "Touch" bullet with:

> **Touch:** every control has a hit area of at least 44 by 44 px. The visible part can be smaller. Anything the reader can drag can also be done by tapping (tap to place a point) or with buttons (WCAG 2.5.7). A touch blocks page scrolling only when it starts on a control or a handle. Use native `<input type="range">` for sliders, since tapping its track moves it.

Sources:
- Web Content Accessibility Guidelines 2.2, W3C, 2023, https://www.w3.org/TR/WCAG22/ (2.5.5, 2.5.7 and 2.5.8 read directly)
- "Understanding Success Criterion 2.5.7: Dragging Movements", W3C WAI, https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html
- "Touch target size", Google Accessibility help, https://support.google.com/accessibility/android/answer/7101858

### 1.9 Colour in two themes

What it says.
- Okabe and Ito advise against pairs of colours that are equally bright and differ only in hue, because colour-blind readers cannot tell them apart. They also advise thick lines and direct labels.
- A colour ramp that means "more" reads differently on a dark background. On a light background, "darker means more" and "stands out more means more" agree. On a dark background they conflict, and the second can win (Schloss and others, 2019).
- Palettes designed on white lose contrast or look harsh on dark backgrounds. A highlight should keep its contrast with its neighbours in both modes (Karunathilaka and others, 2025, citing Apple and Material guidance).

Why it matters here. I computed the site's tokens. In light mode, `--accent` (#2b59c3) and `--muted` (#5f6368) have a luminance contrast of 1.05 to 1. In dark mode (#7895d8 against #858990) it is 1.19 to 1. So the "grey context, one accent" rule separates the subject from its context by hue alone. For most readers a saturated blue among greys stands out. In greyscale, for a reader with a blue-yellow deficiency, or in glare on a phone, the two look the same. That breaks the skill's own rule that colour is never the only cue.

Proposed change. Add to "Marks, colour and arrows":

> **The highlight differs from the context in two ways.** `--accent` and `--muted` are almost equally bright (1.05 to 1 in light mode, 1.19 to 1 in dark), so colour alone does not separate them. Also make the subject heavier (strokes about twice as thick as context strokes, or filled where the context is outlined), or label it. If a shade means "more" (a heat map, a confusion matrix), the shade with the most contrast against the background means more, so the ramp runs the other way in dark mode. Write the values in the cells as well.

Sources:
- "Color Universal Design (CUD): How to make figures and presentations that are friendly to Colorblind people", Masataka Okabe and Kei Ito, 2002, updated 2008, https://jfly.uni-koeln.de/color/
- "Mapping Color to Meaning in Colormap Data Visualizations", Karen Schloss, Connor Gramazio, Allison Silverman, Madeline Parker, Audrey Wang, 2019, IEEE TVCG, https://schlosslab.discovery.wisc.edu/new-publication-mapping-color-to-meaning-in-colormap-data-visualizations (secondary summaries)
- "Chameleon: Automated Color Palette Adaptation for Dark Mode Data Visualizations", Karunathilaka and others, 2025, https://arxiv.org/html/2512.00516

### 1.10 Analogies drawn as pictures

What it says. Video studies of maths lessons compared several countries. Teachers in the higher-scoring countries gave their analogies more support: they kept the familiar case visible next to the new one, and used layout and gestures to show which part matches which (Richland, Zur and Holyoak, 2007). The spatial alignment result in 1.5 makes the same point about layout.

Why it matters here. The owner likes a good analogy (the plain-writing guide says so). Some ML ideas come with a picture analogy, such as a ball rolling downhill for gradient descent.

Proposed change. Add to "Choose the visual by the kind of idea":

> **An analogy drawn as a figure:** draw the familiar case and the new idea side by side, with matching parts aligned and labelled with the same words. If the match could mislead (a real ball has momentum; plain gradient descent does not), say so in one sentence.

Source: "Cognitive supports for analogies in the mathematics classroom", Lindsey Richland, Osnat Zur, Keith Holyoak, 2007, Science 316(5828), 1128 to 1129, https://pubmed.ncbi.nlm.nih.gov/17525320 (abstract and secondary summaries only)

### 1.11 Worked examples: what newer studies add

What it says.
- A 2023 meta-analysis of worked examples in mathematics (55 studies) found g = 0.48.
- Correct examples alone gave larger effects than incorrect examples or a mix of both.
- Adding self-explanation prompts to worked examples lowered the effect. The authors write that such prompts "may not be a fruitful design modification".
- Some students studied examples that kept the same story but changed the statistical method. They learned to choose the right method for new problems (Quilici and Mayer, 1996).
- Karpathy's micrograd draws a computation graph with the value and the gradient written on each node. That is a drawn worked example of backpropagation.

Why it matters here. The skill already covers worked examples, subgoal labels and fading. It does not say which examples to pair, or whether to add "explain why" prompts.

Proposed change. Add to the "A calculation" row, or below the table:

> Use correct worked examples. To teach which method fits, solve the same data two ways (for example, the same table treated as classification and as regression) and say what decided it. Keep "explain why" prompts few and optional. A partly worked example for the reader to finish does that job better. For a calculation through a network or a graph, write each node's value on the node, and for backpropagation its gradient too.

Sources:
- "A Meta-analysis of the Worked Examples Effect on Mathematics Performance", Christina Barbieri, Dana Clerjuste, Kreshnik Chawla, 2023, Educational Psychology Review 35, https://oaks.kent.edu/hcri/meta-analysis-worked-examples-effect-mathematics-performance (abstract only)
- "Role of examples in how students learn to categorize statistics word problems", Jill Quilici and Richard Mayer, 1996, Journal of Educational Psychology 88, 144 to 161, https://doi.org/10.1037/0022-0663.88.1.144 (abstract only)
- micrograd README, Andrej Karpathy, https://github.com/karpathy/micrograd

### 1.12 Explainers worth copying: Sanderson, Olah and Carter, Alammar

What it says.
- Grant Sanderson's advice for explainers: concrete before abstract, examples before general frameworks, never start with definitions, open with the key exercise, always ask what picture could explain a topic, and make every movement on screen deliberate.
- Olah and Carter argue that a clear explanation saves effort for every reader, so it is worth a lot of work, and that notation is part of how readers think.
- Distill warns that "rambling is an easy failure mode".
- Jay Alammar's paper on his illustrated ML articles names three things at the core of his method: empathy for the reader, intuition first, and building a visual language step by step. This comes from his own summary thread; the paper itself was behind a bot check.

Why it matters here. These sources confirm the skill's order rule and add two things it lacks. A post should start with the question the idea answers. The series should keep one fixed visual language for ML objects (a vector, a row, a weight). Report 1 recommends that vocabulary ("fix a small vocabulary in Atelier"), but the skill never says where it lives.

Proposed change. Add to "The shape of a picture-first post":

> Start a post with the question or puzzle the idea answers, not with a definition. Keep the series' visual language in one table, in the skill or in Atelier: which mark means a row, a feature, a weight, a centroid or an error, and which colour means what. Add a row the first time a new kind of object is drawn.

Sources:
- 3Blue1Brown FAQ, Grant Sanderson, https://www.3blue1brown.com/faq/
- "Research Debt", Chris Olah and Shan Carter, 2017, Distill, https://distill.pub/2017/research-debt/
- "Publishing in the Distill Research Journal", Distill, https://distill.pub/journal/
- "Machine learning research communication via illustrated and interactive web articles", Jay Alammar, 2021, ICLR workshop "Rethinking ML Papers", https://openreview.net/forum?id=WUrcJoyHud, with his summary thread at https://threadreaderapp.com/thread/1386952976925958145.html

### 1.13 Items the reports recommend that the skill dropped

Three well-supported points from report 1 did not reach the skill:
- **Colour-linked words.** When text names a part of a figure, showing the word in that part's colour helped readers find the match, and improved retention and transfer (Ozcelik and others, 2009). Patel does the same. Add: "When a sentence or formula names the highlighted part, show the word or term in the same colour." This needs a site class for coloured words and formula terms, so it is the owner's call.
- **Fading labels across the series** (expertise reversal). Add: "Later posts may drop labels for parts taught in earlier weeks, with a link back to where they were taught."
- **A map of the week's ideas** (concept maps, g = 0.58 in Schroeder and others, 2018). Add: "A small map of how the week's ideas connect, at the start or end of a week."

### 1.14 Responsive figures

Heading 4 covers this, since it answers the owner's question.

I searched for these and found nothing usable: written guidance from Bartosz Ciechanowski or Karpathy on how they design visuals, and the questions in the Distill reviewer worksheet (the PDF would not extract).

## 2. Checks of claims the reports could not verify

- **Noetel 2022: holds.** The abstract confirms 29 reviews, 1,189 studies, 78,177 participants, and 11 principles with significant positive effects. The largest were captions on second-language videos, temporal and spatial contiguity, and signaling. Design mattered more for complex material and for lessons that run at a fixed pace. One detail the report left out: the abstract lists **animation** among the principles with robust positive effects. "Prefer static panels" is still right for abstract diagrams, which gained least from animation in Berney and Bétrancourt 2016, but the skill should not say that animation does not help. I could not get the value for each principle (the publisher returned 403). Source: https://eric.ed.gov/?id=EJ1338120
- **Mayer's effect size for each principle: the direction holds, the size is about half.** Independent meta-analyses give smaller numbers than Mayer's medians:
  - Signaling: Mayer d = 0.70. Alpizar, Adesope and Wong 2020 found d = 0.38 (Educational Technology Research and Development 68(5), https://doi.org/10.1007/s11423-020-09748-7). Schneider and others 2018 found g = 0.53 for retention and 0.33 for transfer (secondary source, https://inspire.acu.edu.au/articles/signalling). Richter and others 2016 found r = 0.17.
  - Spatial contiguity: Mayer d = 0.82. Schroeder and Cenkci 2018 found g = 0.63 over 58 comparisons and 2,426 participants (https://doi.org/10.1007/s10648-018-9435-9).
  - Worked examples: d = 0.52, as cited by CESE, agrees with Barbieri 2023 (g = 0.48).
  - Not obtained: Ginns 2006's pooled values, and a number for Sundararajan and Adesope 2020, who describe the effect as small to moderate.

  Proposed change to report 1's opening note: "Mayer's medians come mostly from his own lab. Independent meta-analyses usually find effects about half as large."
- **The New York Times figure: resolved.** The number came from Gregor Aisch, not Archie Tse. In two 2015 graphics, Aisch measured that about 15 percent of readers clicked a prominent button. He wrote that the other 85 percent "didn't ignore the graphic, they just didn't click the button". Tse's 2016 Malofiej talk was titled "Why We Are Doing Fewer Interactives". A tweet from the talk quotes his advice to redesign a graphic two or three times to make it work on both desktop and mobile. Sources: "In Defense of Interactive Graphics", Gregor Aisch, 2017, http://www.vis4.net/blog/in-defense-of-interactive-graphics/; Nieman Lab, 2016, https://www.niemanlab.org/2016/03/at-the-malofiej-infographics-world-summit-the-best-form-of-storytelling-is-often-static/. Proposed wording for the skill's Demos section: "Assume most readers will not touch a demo. At the New York Times, about 15 percent clicked a prominent button."
- **Okabe and Ito palette: holds.** The jfly page (2002, updated 2008) names the colours and gives the advice in 1.9. The hex values are #E69F00, #56B4E9, #009E73, #F0E442, #0072B2, #D55E00, #CC79A7 and black, as popularised by Bang Wong, "Points of view: Color blindness", Nature Methods 8, 441, 2011 (secondary sources). The palette was designed for white backgrounds, so check its contrast against `--bg` in dark mode before using it.
- **WCAG 2.2 wording: mostly right, with three corrections.** I read these directly:
  - 1.4.1 (A): colour is not the only visual means of conveying information.
  - 1.4.3 (AA): text contrast of at least 4.5 to 1.
  - 1.4.4 (AA): text can be resized to 200 percent.
  - 1.4.10 (AA): content reflows at 320 CSS px, except content that needs a two-dimensional layout.
  - 1.4.11 (AA): graphical parts have 3 to 1 contrast against adjacent colours.
  - 2.2.2 (A): moving content that lasts more than five seconds can be paused.
  - 2.5.8 (AA): targets of 24 by 24 CSS px, with exceptions for spacing, an equivalent control, inline targets, controls drawn by the browser, and essential presentation.

  Corrections: 2.3.3 Animation from Interactions is level AAA, so honouring reduced motion is the site's own rule, not an AA duty. 2.5.5 (44 by 44) is also AAA. And 2.5.7 Dragging Movements (AA) is missing from both reports.
- **Phone reading distance: holds.** Bababekova 2011 (32 cm for web pages) agrees with a 2023 study of 114 office workers, who held phones at 30 to 35 cm and sat 56 to 62 cm from computers. Source: Ramteke and Satgunam, 2023, Eye, https://doi.org/10.1038/s41433-023-02781-9 (via the summary at https://2020mag.com/article/the-right-viewing-distance-for-digital-devices)
- Not rechecked, because they matter little to the skill: the Setosa authors' names, concept maps g = 0.58, and Robinson and Kiewra 1995.

## 3. Problems in the skill itself

**3.1 The laptop numbers are wrong for the new 300-wide figures.** The skill says an uncapped figure's labels reach 18.6 px on a laptop, which is the old 360-wide case. A 300-wide drawing shown 609 px wide gives 11 x 609 / 300 = 22.3 px. That is larger than h3 (20 px), close to h2 (23.7 px), and 1.3 times the body text. So "draw new figures 300 wide" makes the laptop problem worse until the cap is in place. Replace the "On a laptop" bullet with:

> **On a laptop** the drawing grows with the column. Without a cap, an 11-unit label in a 300-wide drawing renders at 22 px on a 1280 px laptop, larger than an h3 heading. The 300-unit width is only correct together with the width cap in "Site settings". Until the owner approves the cap, new figures look larger on a laptop than the old ones.

**3.2 At 320 px the labels fall below the skill's own floor.** At 320 px a 300-wide drawing is 250 px wide, so labels are 9.2 px. The skill calls 11 px the minimum. It does not mention this case, although the project requires 320. Add: "At 320 wide, labels are 9.2 px. To keep them at 10 px or more, the figure padding must shrink on narrow screens: 6 px padding gives 9.8 px, and no padding or border gives 10.2 px. Owner's call."

**3.3 "11 to 13 px on a laptop" gives a range where there is one number.** With a 360 px cap, every figure on a laptop is drawn at the cap, so every label is 13.2 px. Write "about 13 px", or move the cap to 380 px for 13.9 px (see heading 4).

**3.4 The highlight differs from the context by hue alone.** Section 1.9 has the numbers and the wording.

**3.5 A class has two colours.** In demos, triangles are blue and squares orange. In figures, the class being discussed takes the accent colour. So the same class can be blue in one place and orange in another, and in light mode the figure accent is a different blue from the demo blue. Report 1 says the same field should keep one colour everywhere (Qu and Hullman 2018), and Patel says the same. Replace the bullet with: "Each class keeps one shape and one colour in every figure and demo. In figures the accent marks the focus, not a class; show a class by its shape." Giving figures the class colours needs new tokens, which is the owner's call.

**3.6 The prediction prompt sits under the figure.** See 1.2.

**3.7 "One visual per 100 to 200 words" is a quota with no source.** Neither report gives this number. A quota invites figures added only to reach it, which the coherence principle and report 1 ("never add a picture only to break up text") warn against. Replace with: "Most sections need one figure; some need two, some none. Every idea with a shape gets a figure, and every figure has one job that its caption can name."

**3.8 "Each section opens with a visual" is too absolute.** See 1.4. The checker should report a section without a figure as "?" (worth a look), not "!".

**3.9 Two numbers are given without reasons.** "No more than about 14 word labels" has no source in either report. It is a house limit, set after the sample post averaged 27 labels per figure and the owner found the text too much. "32 characters" for a note is about two thirds of the drawing's width at 11 units: a mono character is 6.6 units wide, so 300 units hold about 45 characters. The skill should say both, so an agent knows when a limit can bend.

**3.10 "Label, caption and body each carry different words" can be misread.** An agent may give the same thing different names in the label and in the text. To link a figure to the text, the reader needs the same name in both (Ainsworth 2006; Richter and others 2016, on signaling text-picture relations). Replace with: "Label, caption and body use the same names for the same things, and each says something different: the label names, the caption says what to notice, and the body gives the reason, condition or consequence."

**3.11 The arrow rule leaves out two common needs.** ML figures need marks for distances (a distance, a margin, a residual) and lines from a label to its mark. Patel uses labelled measure lines for distances. Replace with: "An arrow with one head means 'flows to' or 'causes'. A distance is a line with end ticks (or two heads), with the quantity written on it. A label is joined to its mark by a plain line with no head. Say what each kind means the first time it appears in a post."

**3.12 "Dots are rows (samples)" leaves no mark for computed points.** Centroids, prototypes and means are not rows. Add: "A point the method computes (a centroid, a mean) is a cross or a ring, never a dot."

**3.13 Touch targets are too small, and dragging has no alternative.** See 1.8.

**3.14 The blind test can pass on the reader's own knowledge.** The blind reader is a language model that already knows machine learning. It can answer from memory and so mark the post as teaching something it does not. Add to `templates/blind-test-brief.md`:

> Answer only from the post. For each answer, quote what carries it: the figure name and the element (label or panel), the caption, or the sentence. An answer with no quote counts as "not answerable", even if you know it is right. List separately the questions you could answer from your own knowledge but not from the post.

Also have the blind reader answer once from the figures and captions alone, with the prose hidden, before reading the prose. Then "figures and captions alone" is measured instead of guessed.

**3.15 Canvas demo text has no size rule.** The size rules cover SVG only. Add: "Text drawn on a canvas is at least 12 CSS px and is drawn at the device pixel ratio, so it is sharp on a phone."

**3.16 The cap leaves a wide empty frame.** `.figure svg { max-width: 360px; margin-inline: auto }` keeps the bordered `.figure` box at full column width, so on a laptop a 640 px frame holds a 360 px drawing. The owner should decide whether the box shrinks too. A figure that needs width, such as two panels compared side by side, should be built as two SVGs in a grid: side by side on wide screens, stacked on phones, each capped, so its text stays the same size. That would be a new building block, so it needs an Atelier entry and a test.

**3.17 The answers to Test yourself are on screen with the questions.** See 1.1.

**3.18 The aria-label rule should require `role="img"`.** The sample post already uses it. The skill should require it, because some screen readers ignore `aria-label` on an `svg` that has no role. The caption and the text around the figure serve as the long description that W3C asks for on complex images.

## 4. The owner's question: if the text is balanced with the drawing, why not let the SVG scale?

**What is right in that view.**

1. Inside the figure, everything keeps its proportions. A label stays the same size relative to its marks, the gaps stay the same, nothing reflows, and nothing new collides. That is why one SVG can serve every screen, and why the site can use simple scaling at all.
2. A bigger figure seen from further away does deserve somewhat bigger letters. The EU data visualisation guide says "bigger charts need thicker lines, larger dots and bigger letters". People hold phones at 30 to 35 cm and sit 56 to 62 cm from computers. One CSS px is about 0.166 mm on a 375 px iPhone and about 0.2 mm on a 13 to 14 inch laptop. So to look as large to the eye as on a phone, a label needs roughly 1.5 times as many px on a laptop.
3. Large text is not hard to read. Reading speed stays flat above the critical print size (Legge and Bigelow 2011, in report 2). So "too big" describes how the page looks and what it emphasises; the labels are legible at either size.

**What it misses.**

1. **The figure sits in a page whose other text does not scale.** Body text is 17 px, captions 15 px and headings 20 to 28 px on every screen. CSS already gives devices viewed from further away physically larger pixels (the "reference pixel" in CSS Values 4), and the site's type sizes were set once on that basis. Readers judge rank by size. Without a cap, the same 300-wide figure has labels at 0.66 of body size on a phone and at 1.3 times body size on a laptop. The figure reads as quiet notes on the phone and as headline-sized text on the laptop. Every published scale in report 2 keeps chart labels at 0.65 to 0.8 of body size and below titles and subtitles (the ONS uses 14 px labels, 16 px subtitles and 20 px titles). Lisa Charlotte Muth's advice to use at most two levels assumes labels smaller than the text around them.
2. **The height doubles too.** The aspect ratio is fixed, so a 300 by 340 unit figure is 346 px tall on a phone and 690 px tall on a laptop. With its caption and padding, that is almost all of an 800 px laptop window. The skill puts the explaining sentence directly above or below the figure, and on a laptop that sentence is now off screen, which works against spatial contiguity. Small multiples meant to fit on one screen no longer do. Kim, Moritz and Hullman list loss of "concurrency", meaning things are no longer visible together, as one way a responsive change loses the message.
3. **Lines and dots double as well.** A 1.5-unit stroke is 1.5 px on a phone and 3 px on a laptop, so the drawing looks heavier than the text beside it. Nadieh Bremer: "Some things don't need to be scaled linearly, such as line thickness or font size". She clamps font size between a minimum and a maximum. The EU guide also suggests scaling text and the other parts of a chart by different amounts.
4. **The figure gets emptier.** A figure drawn for 305 px with six labels carries a quarter as much information per square centimetre at 609 px. Kim, Moritz and Hullman call the balance between how much a chart shows per pixel and keeping its message the central problem of responsive design.
5. **The same logic fails in the other direction.** Scaled down to 250 px at 320, the labels are 9.2 px, below every published floor. Plain proportional scaling is wrong at both ends; it is right only within a range.
6. **It does not affect line length.** Inside a figure, the number of characters per line is fixed by the drawing, so scaling does not change it, and the 58-character text column is not affected. Line length is no reason for the cap.

The two goals cannot both be met exactly. Labels at 0.7 of body size on a laptop would be about 12 px. Labels that look as large to the eye as on a phone would be about 17 px, the size of the body text. Using the assumptions above, here is the x-height (the height of a lower-case letter) as an angle at the eye:
- phone: labels 0.17 degrees, body text 0.25 degrees;
- laptop: body text 0.16 degrees; labels 0.13 degrees at 13.2 px, 0.14 degrees at 13.9 px, and 0.22 degrees at 22.3 px, which is larger than the body text.

A middle value of 13 to 14 px keeps labels below the 15 px caption, and still gives part of the extra size that the longer distance calls for. Published tools work this way. Datawrapper charts keep fixed font sizes at every width. The New York Times' ai2html renders text as HTML, so the text keeps its size while the artwork scales. Newsrooms redraw graphics separately for mobile and desktop.

**Proposed change.** Replace "Site settings: Cap the drawn width of figures" with:

> **Bound the scaling of figures.** Figures scale with the column between about 250 and 380 px wide, and no further. With 300-unit drawings and 11-unit text, labels are 11.2 px on a 375 px phone and 13.9 px on a laptop: about 0.65 and 0.8 of body text, and below the 15 px caption on every screen. CSS: `.figure svg { max-width: 380px; margin-inline: auto }`. The owner chooses between 360 px (13.2 px labels) and 380 px (13.9 px). A figure that needs more width is built as separate panels that sit side by side on wide screens. Check every figure at 320, 375 and 1280 wide: at each width, the figure and its explaining sentence should fit on one screen.

Sources:
- "Mobile vs Desktop dataviz", Nadieh Bremer, 2019, https://visualcinnamon.com/2019/04/mobile-vs-desktop-dataviz
- "Responsiveness: scaling visualisations" and "Size and aspect ratio", data.europa.eu Data Visualisation Guide, 2023, https://data.europa.eu/apps/data-visualisation-guide/responsiveness-scaling-visualisations and https://data.europa.eu/apps/data-visualisation-guide/scaling-charts
- "Design Patterns and Trade-Offs in Responsive Visualization for Communication", Hyeok Kim, Dominik Moritz, Jessica Hullman, 2021, Computer Graphics Forum 40(3), https://ar5iv.labs.arxiv.org/html/2104.07724
- "How to resize your visualizations" and "How to let readers increase the font size in visualizations", Datawrapper Academy, https://www.datawrapper.de/docs/how-to-change-the-size-of-your-visualizations and https://www.datawrapper.de/academy/dynamic-font-scaling
- "Responsive Data Visualizations in Illustrator with ai2html", Columbia Journalism School, https://data.journalism.columbia.edu/content/responsive-data-visualizations-illustrator-ai2html
- "Keeping text size sticky while making an SVG responsive with viewBox", Noah Veltman, https://gist.github.com/veltman/5cd1ba0b3c623e7b5146
- CSS Values and Units Module Level 4, "reference pixel", W3C, https://www.w3.org/TR/css-values-4/#reference-pixel
- Ramteke and Satgunam 2023 (computer and phone distances, above); Bababekova and others 2011, and Legge and Bigelow 2011 (both in report 2)
- "Typography" (chart text sizes), ONS Service Manual, https://service-manual.ons.gov.uk/data-visualisation/build-specifications/typography

## The ten changes I would make first

1. Fix the laptop numbers (3.1). Present the 300-unit rule and the width cap to the owner as one decision, with the cap at 360 or 380 px and the reasons from heading 4.
2. Make the highlight differ from the context by stroke weight or a label as well as by colour, giving the measured ratios of 1.05 and 1.19 to 1 as the reason (1.9, 3.4).
3. Add the "Test yourself" section: the reader writes an answer, the answers sit in a closed `<details>`, there are questions from earlier weeks, one "which method fits" question and one "draw it" question (1.1).
4. Move prediction prompts before the reveal (1.2).
5. Tighten the blind test. Quote what carries every answer, count unquoted answers as not answerable, and run a pass with only the figures and captions first (3.14).
6. Give every control a 44 px hit area, and give every drag a tap or button alternative (1.8).
7. Give each class one shape and one colour in both figures and demos (3.5).
8. Rewrite the step-panel rule: a fixed frame, one change per panel, panel labels, and several runs for random processes (1.6).
9. Add the spatial alignment rule for compared panels and small multiples (1.5).
10. Replace the visuals-per-words quota. Change "every section opens with a visual" to "when its idea has a shape", with names given first when the picture needs them (3.7, 1.4).
