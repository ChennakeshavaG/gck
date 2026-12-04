# Research: figure text on phones, and checking equivalence (gathered 2026-12-04)

The evidence behind `../SKILL.md`. Kept as gathered; the skill holds the rules.


I edited no files. To measure the figures I served the built site (`dist/`, built today at 10:20) on a temporary local port and looked at it in the in-app browser. The server is stopped.

## What the figures do now (measured)

The brief assumed the SVG is drawn 335 px wide, but it is 305 px on a 375 px phone. The figure box has 14 px padding and a 1 px border inside the 335 px column (`.figure` in `src/styles/global.css`). Labels are `font-size: 11px` in a 360-unit viewBox, and SVG text scales with the viewBox:

| Screen width | SVG drawn width | Scale | An 11-unit label renders at |
| --- | --- | --- | --- |
| 320 | 250 px | 0.694 | 7.6 px |
| 375 | 305 px | 0.847 | 9.3 px |
| 1280 (laptop) | 609 px | 1.691 | 18.6 px |

Body text is 17 px and captions are 15 px.

- **On a phone**, the labels are already smaller than every published minimum listed below.
- **On a laptop**, they are bigger than the body text. If the reader looked at the post on a laptop or tablet, that alone explains "too big".
- **On a phone, the more likely cause** is how much of each drawing the text fills. Post 09 has 375 labels in 14 figures, about 27 per figure: 254 full-contrast `fig-text` and 121 muted `fig-note`.

This is my reading of the numbers. It is worth asking the reader which device they used.

From the font files: Recursive Mono has an x-height of 0.526 em, against 0.496 em for the body font (Atkinson Hyperlegible Next). Its letters are 0.60 em wide, against an average of 0.53 em. At the same pixel size, mono labels look about 6 percent taller and take about 13 percent more width than body text.

## 1. Text in figures on phones

### How SVG text scales with the viewBox

- **The scale.** The viewBox sets a scale of drawn width divided by viewBox width. One user unit is one CSS px before that scale. A px font-size on SVG text is in user units, so it scales with the drawing.
  - Rendered px = units x drawn width / viewBox width.
  - Units needed = target px x viewBox width / drawn width.
  - With the current box, 11 px needs 13.0 units and 12 px needs 14.2 units.
- **It follows the column.** The SVG is `width: 100%`, so every label and stroke grows and shrinks with the column. Capping the drawn width (for example `max-width: 360px`, so one unit is never more than one px) stops labels growing past their design size on wide screens.
- **Library defaults show the effect.** d3-axis sets tick labels to font-size 10, and Observable Plot uses 10 with system-ui. Both are meant for an unscaled chart about 640 px wide. In a 305 px phone figure, 10 units becomes about 4.8 px.
- **Same problem elsewhere.** The UK Government Analysis Function gives no minimum chart font size, because chart images are resized when published. It says to judge each image at its published size.

Sources:
- "Coordinate Systems, Transformations and Units", sections 8.2 and 8.4, SVG 2, W3C, https://www.w3.org/TR/SVG2/coords.html
- d3-axis 3.0.0 source, https://cdn.jsdelivr.net/npm/d3-axis@3.0.0/src/axis.js
- Observable Plot 0.6.16 source (src/plot.js), https://cdn.jsdelivr.net/npm/@observablehq/plot@0.6.16/src/plot.js
- "Data visualisation: charts", Government Analysis Function, 2022, https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts

### Label size relative to body text

| Source | Body | Small or label text | Ratio to a 17 px body (or as stated) |
| --- | --- | --- | --- |
| Apple HIG, iOS default size | Body 17 pt | Footnote 13, Caption 1 12, Caption 2 11; stated minimum 11 pt | 0.76, 0.71, 0.65 |
| Material Design 3 | bodyLarge 16 sp | bodySmall 12, labelMedium 12, labelSmall 11 | 0.75 and 0.69 of 16 |
| Datawrapper (Muth 2022) | not given | default annotation 14 px; below 12 px is likely too small | 0.82 and 0.71 |
| ONS service manual | not given | chart text at least 14 px; 12 px allowed in small multiples; title 20, subtitle and source 16 | 0.82 and 0.71 |
| World Bank style guide | not given | charts under 400 px wide: 12, 14, 16 px | 0.71 to 0.94 |
| Lighthouse legible-font audit | not given | flags pages where 40 percent or more of the text is under 12 px (audit removed in Lighthouse 13) | 0.71 |

- On iPhones one point equals one CSS px, so Apple's sizes apply directly.
- Across these sources, label text sits at about 0.7 to 0.8 of body size and never below 0.65.
- For a 17 px body that means 12 to 13 px, with 11 px as the floor.

Sources:
- "Typography", Apple Human Interface Guidelines (read from its data file), https://developer.apple.com/design/human-interface-guidelines/typography
- "Typography", Material Components for Android docs, https://github.com/material-components/material-components-android/blob/master/docs/theming/Typography.md
- "Which fonts to use for your charts and tables", Lisa Charlotte Muth, Datawrapper, 2022, https://www.datawrapper.de/blog/fonts-for-data-visualization
- "Typography" (build specifications), ONS Service Manual, https://service-manual.ons.gov.uk/data-visualisation/build-specifications/typography
- "Typography", World Bank Data Visualization Style Guide, https://worldbank.github.io/data-visualization-style-guide/typography
- "Document doesn't use legible font sizes", Chrome for Developers, https://developer.chrome.com/docs/lighthouse/seo/font-size

### Minimum legible size on a phone, from vision research

- **Critical print size.** Reading slows sharply below a "critical print size". For normal vision the agreed value across studies is an x-height of 0.2 degrees of visual angle. Individuals range from about 0.15 to 0.3 degrees. The size where letters can just be made out with unlimited time is at least two times smaller.
- **Reading distance.** People hold phones closer than print: a mean of 32.2 cm for web pages and 36.2 cm for text messages, against the usual 40 cm for print.
- **Worked through for this site.** Assumptions: Recursive Mono at 32 cm, and about 0.166 mm per CSS px on a 375-wide iPhone (458 to 476 ppi at 3x). The x-heights come out as:
  - 9.3 px: 0.14 degrees
  - 11 px: 0.17 degrees
  - 12 px: 0.19 degrees
  - 13 px: 0.20 degrees
  - For comparison, the 17 px body text is 0.25 degrees and the 15 px caption is 0.22.
- **What that means.** Labels are glanced at, so a little under 0.2 degrees is workable. 9.3 px is well under it, and so is 7.6 px at 320 wide.

Sources:
- "Does print size matter for reading? A review of findings from vision science and typography", Gordon E. Legge and Charles A. Bigelow, Journal of Vision 11(5):8, 2011, https://legge.dl8.umn.edu/sites/legge.psych.umn.edu/files/2020-08/Legge%20Bigelow%202011%20Does%20size%20matter%20for%20reading%3F%20A%20review%20of%20findings%20from%20vision%20science%20and%20typography.pdf
- "Font size and viewing distance of handheld smart phones", Yuliya Bababekova, Mark Rosenfield and others, Optometry and Vision Science 88(7), 2011, https://pubmed.ncbi.nlm.nih.gov/21499163/

### WCAG: size and contrast

- **No minimum size.** WCAG sets no minimum font size. "Large text" is 18 pt (24 px), or 14 pt bold (about 18.5 px). Every figure label here is smaller than that, so all of it needs 4.5:1 contrast (SC 1.4.3).
- **Lines and shapes.** Text inside a chart is judged under 1.4.3. The lines and shapes needed to read the chart need 3:1 against what is next to them (SC 1.4.11), unless labels or a text description carry the same information.
- **The site's colours (computed):**
  - `--fg` on `--bg`: 16.3:1 light, 8.8:1 dark.
  - `--muted` on `--bg`: 5.8 and 5.1.
  - `--muted` on `--surface`: 5.4 light, 4.6 dark (just passes).
  - `--line` on `--bg`: 1.3:1. A box edge drawn in `--line` must never be the only thing that carries meaning.
- **Browser text size.** SVG text in px does not follow the reader's browser text-size setting. Datawrapper lets themes use rem or em so chart text grows with that setting. I have this from a search summary only.

Sources:
- "Understanding SC 1.4.3: Contrast (Minimum)", W3C WAI, https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- "Understanding SC 1.4.11: Non-text Contrast", W3C WAI, https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
- "How to let readers increase the font size in visualizations", Datawrapper Academy, https://www.datawrapper.de/academy/dynamic-font-scaling

### Make text quieter, not smaller

- **Two levels at most.** Use no more than two clearly different levels for labels and annotations, for example 12 px grey and 14 px black.
- **Start quiet.** Start with all text small, thin and grey, then emphasise only what readers must not miss.
- **Do not shrink text to fit.** Shorten it, hide the least important labels, move them below the figure, or make the figure bigger.
- **The site already has the two levels:** `fig-text` and `fig-note`. In post 09 two thirds of the labels are full contrast. Moving most of them to `fig-note` would make the figures quieter without smaller type. Full contrast would stay for the one or two labels that carry the point.

Source: "What to consider when using text in data visualizations", Lisa Charlotte Muth, Datawrapper, 2022, https://www.datawrapper.de/blog/text-in-data-visualizations

### Words per label, and line length

- **ONS:**
  - Keep an annotation to about 50 characters (10 to 12 words) and one sentence, placed as close as possible to what it describes.
  - Chart titles have at most 15 words.
  - Alt text is 100 to 200 characters.
- **Datawrapper:** rephrase long axis labels. Left-align any annotation longer than about 10 words.
- **EU data visualisation guide:** smaller charts get fewer labels. When space is short, annotations can move below the chart.
- **Knaflic:** label selected points. Labelling every point clutters the chart.
- **Line length.** I found no characters-per-line rule for text inside a figure beyond the ONS 50 characters. The usual 45 to 75 characters for paragraphs is for continuous reading, and labels are not read that way.
- **What fits in this setup.** At 14 units a mono character is 8.4 units wide, so:
  - the full 360-unit width holds about 42 characters, and a half-width column about 20;
  - a label beside a mark: 1 to 3 words, up to about 16 characters;
  - a note: one line of up to about 40 characters, two lines at most;
  - anything longer goes in the caption.

Sources:
- "Annotations", ONS Service Manual, https://service-manual.ons.gov.uk/data-visualisation/guidance/annotations
- "Chart text", ONS Service Manual, https://service-manual.ons.gov.uk/data-visualisation/guidance/chart-text
- Muth 2022 (above)
- "Size and aspect ratio", data.europa.eu Data Visualisation Guide, 2023, https://data.europa.eu/apps/data-visualisation-guide/scaling-charts
- "Drawing attention with data labels", Cole Nussbaumer Knaflic, Storytelling with Data, 2012, https://www.storytellingwithdata.com/blog/2012/06/drawing-attention-with-data-labels

### Labels on the drawing, or a legend

- **All the sources here say to label directly.** Put the name next to the thing, and avoid legends and letter keys.
  - Tufte calls a letter-coded key an obstacle compared with direct labels, and says text about a local detail belongs on the image.
  - Knaflic labels series directly, so readers do not look back and forth.
  - The Analysis Function says to avoid legends unless necessary, to label lines at their right-hand end, and never to use a key for a pie chart.
  - The EU guide gives the limit: labels overlap when elements sit close together.
- **Learning studies agree.** In Mayer's spatial contiguity tests, putting printed words near the part of the graphic they describe helped in 9 of 9 tests, with a median effect size of d = 0.82. Ginns's meta-analysis of 50 studies found the gain is largest for complex material.
- **Readers prefer annotated charts.** In a study of 302 people, the charts with the most text annotations were preferred over charts with fewer annotations, and over text alone. Some kinds of text worked best in the title, others next to the data.

Sources:
- "Mapped pictures: image annotation", Edward Tufte, forum thread, 2004 to 2007, https://www.edwardtufte.com/?p=294
- Knaflic 2012 (above); Analysis Function 2022 (above)
- "Direct labelling", data.europa.eu Data Visualisation Guide, 2023, https://data.europa.eu/apps/data-visualisation-guide/direct-labelling
- "Research-based principles for designing multimedia instruction", Richard E. Mayer, 2023, https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf
- "Integrating information: A meta-analysis of the spatial contiguity and temporal contiguity effects", Paul Ginns, Learning and Instruction 16(6), 2006, https://doi.org/10.1016/j.learninstruc.2006.10.001
- "Striking a Balance: Reader Takeaways and Preferences when Integrating Text and Charts", Chase Stokes, Vidya Setlur, Bridget Cogley, Arvind Satyanarayan and Marti A. Hearst, IEEE TVCG, 2022, https://vis.mit.edu/pubs/vis-text-balance.pdf

## 2. Checking that a visual explanation teaches what the text taught

### What "equivalent" means here

Larkin and Simon separate two kinds of equivalence:
- **Informationally equivalent:** everything in one representation can be worked out from the other.
- **Computationally equivalent:** on top of that, every inference is equally easy in both.

A picture-first rewrite should be informationally equivalent to the old text, while making some inferences easier on purpose.

- **Why diagrams help.** They group information by location, so the reader searches less. They need fewer explicit labels. And the eye makes some inferences directly.
- **The "sometimes" in the title.** A diagram helps only when the information is about places and relations, and when the reader knows how to read that kind of diagram.
- **Check in both directions.** A drawing can also suggest things the text never said: spacing, sizes, order or colour that look meaningful but were accidental.

Source: "Why a diagram is (sometimes) worth ten thousand words", Jill H. Larkin and Herbert A. Simon, Cognitive Science 11(1), 65 to 99, 1987, https://mechanism.ucsd.edu/bill/teaching/F12/cs200/Readings/larkin.whyadiagramissometimesworth.1987.pdf. The PDF is a scan; I checked the definitions through https://www.jimdavies.org/summaries/larkin1987.html

### Write the outcomes and the questions before the drawing

- **Constructive alignment (Biggs).** Write each intended outcome with one verb, two at most, and use the same verb in the teaching and in the assessment. If the old text taught the reader to "calculate" or "explain why", the new version must still make them do that, and the questions must ask for it.
- **Backward design (Wiggins and McTighe).** Stage 1 sets the results wanted. Stage 2 decides what counts as evidence (the questions or tasks). Only stage 3 plans the teaching. For a rewrite, the old text is stage 1, and the questions are written from it before any figure is drawn.

Sources:
- "Enhancing teaching through constructive alignment", John Biggs, Higher Education 32, 347 to 364, 1996, https://link.springer.com/content/pdf/10.1007/BF00138871.pdf (the verb method is from Biggs's later summaries, as quoted at https://www.qmul.ac.uk/queenmaryacademy/educators/resources/curriculum-design/constructive-alignment/index.html)
- Understanding by Design, Grant Wiggins and Jay McTighe, ASCD, 1998 and 2005, summarised in "The fundamentals of backward planning", Jay McTighe, ASCD, 2019, https://ascd.org/el/articles/the-fundamentals-of-backward-planning, and in "Backward Design", University of Toronto, https://ocw.utoronto.ca/backward-design/

### Name each knowledge point and its kind

- **Revised Bloom (Krathwohl).** Classify each point on two axes:
  - type of knowledge: factual, conceptual, procedural or metacognitive;
  - thinking asked for: remember, understand, apply, analyse, evaluate or create.

  The new version must reach the level the old text reached.
- **Knowledge components (KLI framework).** A knowledge component is a unit of knowledge gained by learning. It cannot be seen directly, only inferred from how the learner does on related tasks.
  - Write each one as a condition and a response: when this holds, conclude or do that.
  - The authors note that learning when a rule applies may be harder than learning what to do.
  - They also sort components by whether they have a rationale, a reason that can be argued.
- **Coverage matrix.** A table of specifications puts the content down the side and the thinking level across the top. It shows two things: the questions cover the content taught, and they ask for the same level of thinking the lesson asked for.

Sources:
- "A revision of Bloom's taxonomy: An overview", David R. Krathwohl, Theory Into Practice 41(4), 212 to 218, 2002 (summary at https://www.celt.iastate.edu/teaching/effective-practice/revised-blooms-taxonomy/)
- "The Knowledge-Learning-Instruction framework", Kenneth R. Koedinger, Albert T. Corbett and Charles Perfetti, Cognitive Science 36(5), 757 to 798, 2012, https://home.cs.colorado.edu/~mozer/Teaching/syllabi/TopicsInCognitiveScienceFall2011/KLI-paper-v5.00.pdf
- "Classroom test construction: The power of a table of specifications", Helenrose Fives and Nicole DiDonato-Barnes, Practical Assessment, Research and Evaluation 18, 2013, https://openpublishing.library.umass.edu/pare/article/id/1430

### Add misconception questions, as concept inventories do

A concept inventory is a multiple-choice test whose wrong answers are mistakes students really make. The mistakes are found in interviews, and the test is then checked in further interviews.

For a rewrite, add one or two questions per post whose wrong answers are conclusions a figure might plant. Two examples: a general rule read off a single drawn example, or meaning read into an accidental size or position.

Source: "Development and validation of instruments to measure learning of expert-like thinking", Wendy K. Adams and Carl E. Wieman, International Journal of Science Education 33(9), 1289 to 1312, 2011, https://doi.org/10.1080/09500693.2010.512369

### What the text-versus-picture studies show

- **Mayer.** People learn more from words with pictures than from words alone. In 13 comparisons, the median effect on transfer tests (using the idea on a new problem) was d = 1.35.
  - Related results: cutting extra material, d = 0.86 (18 of 19 tests); highlighting the essential material, d = 0.70; words placed near the picture, d = 0.82.
  - Mayer reports the last two may help most when the learner knows little about the subject yet.
  - Limit: the studies compare words plus pictures with words alone. They support adding pictures to words, not replacing words with pictures.
  - Mayer tested transfer as well as recall, so an equivalence test should include at least one question that uses the idea on a new case.
- **Ainsworth's DeFT framework.** Several representations used together can do three things:
  - complement each other (each shows different information);
  - constrain each other (one limits how the other is read);
  - help build deeper understanding.

  The cost is that the learner must learn how each representation works and how they map onto each other.
- **Stokes and others (above).** The kind of text in a chart changed what readers took from it.

Sources:
- Mayer 2023 (above)
- "DeFT: A conceptual framework for considering learning with multiple representations", Shaaron Ainsworth, Learning and Instruction 16(3), 183 to 198, 2006, https://doi.org/10.1016/j.learninstruc.2006.03.001 (full text not read; the three functions are confirmed through secondary sources)

### What diagrams are bad at: keep these in words

- **Abstract ideas, negation and counterfactuals.** Tversky writes that "abstract or invisible concepts like forces, traits, counterfactuals, and negations are not easily conveyed" in pictures. Conventions exist for some of them, such as road signs and maths notation, but they are symbols the reader must learn.
- **Negation.** Worth's essay "Pictures can't say ain't" argues that a picture cannot assert that something is not so. Later work shows pictures can negate through conventions such as a cross through an object, but only for a reader who knows the convention. Write "not" in words.
- **General rules.** A drawing must commit to details that a general statement leaves open. Stenning and Oberlander call this specificity, and Shimojima calls the cost over-specificity. One drawn example cannot say "for any number of features". State the rule in words, or show two or more varied examples.
- **Conditions.** "When", "only if" and "unless" need words. The KLI paper finds that knowing when a rule applies is the harder part to learn, and a single picture usually shows just one case where it applies.
- **Exact quantities.** People judge position on a shared scale most accurately, then length, then angle, then area, with shading and colour worst. Tables beat graphs when exact values are needed; graphs beat tables for trends. Numbers the reader must remember go in labels, a table or the text.
- **Arrows.** Tversky lists many meanings for an arrow (sequence, cause, motion, force, pointing) and notes that this ambiguity causes misconceptions. Say what each kind of arrow means.
- **Reasons.** A figure shows what happens. Explaining why it happens needs sentences or maths. This last point is my inference from the sources above; none of them states it.

Sources:
- "Visualizing thought", Barbara Tversky, Topics in Cognitive Science 3, 499 to 535, 2011, https://www.tc.columbia.edu/faculty/bt2158/faculty-profile/files/2011_Tversky_VisualizingThoughts.pdf
- "Pictures can't say ain't", Sol Worth, 1981, cited in "Can pictures say no or not? Negation and denial in the visual mode", Ellen Oversteegen and Joost Schilperoord, Journal of Pragmatics, 2014, https://research.tilburguniversity.edu/en/publications/can-pictures-say-no-or-not-negation-and-denial-in-the-visual-mode/
- "A cognitive theory of graphical and linguistic reasoning: Logic and implementation", Keith Stenning and Jon Oberlander, Cognitive Science 19(1), 97 to 140, 1995, https://doi.org/10.1207/s15516709cog1901_3
- Semantic Properties of Diagrams and Their Cognitive Potentials, Atsushi Shimojima, CSLI, 2015, https://web.stanford.edu/group/cslipublications/cslipublications/site/1575868490.shtml
- "Graphical perception", William S. Cleveland and Robert McGill, Journal of the American Statistical Association 79(387), 531 to 544, 1984, https://doi.org/10.1080/01621459.1984.10478080
- "Cognitive fit: A theory-based analysis of the graphs versus tables literature", Iris Vessey, Decision Sciences 22(2), 1991, https://doi.org/10.1111/j.1540-5915.1991.tb00344.x

### The old text as the reference

W3C's guidance for complex images asks for a short description and a long description that gives the same essential information in text. The old text version, trimmed, can serve as that long description. The checklist below measures the figures against it.

Source: "Complex Images", W3C WAI Images Tutorial, https://www.w3.org/WAI/tutorials/images/complex/

## Recommended label size rule for this setup

These numbers assume 17 px body text and a 360-unit viewBox.

1. **Rendered size on a 375 px phone:** primary labels 12 px (0.7 of body), muted notes 11 px (0.65 of body, Apple's minimum). On any screen, no label goes above 14 px, so labels always read smaller than the 15 px caption and the 17 px body.
2. **In viewBox units, with the current figure box** (SVG 305 px wide at 375): primary labels 14 units, notes 13 units. Units = target px x 360 / drawn SVG width.
3. **Cap the drawn SVG width at 360 px** (`max-width: 360px` on `.figure svg`), so one unit is never more than one px. Then 14 and 13 units render at:
   - 11.9 and 11.0 px at 375 wide;
   - 9.7 and 9.0 px at 320 wide;
   - 14 and 13 px on a laptop, where labels are 18.6 px today.
4. **If 320 px phones matter more,** reduce the figure padding on narrow screens. Going from 14 px to 8 px makes the SVG 317 px wide at 375 and 262 px at 320.
5. **Use fewer words to make room for the larger type.**
   - Labels on a mark: 1 to 3 words, up to about 16 characters.
   - Notes: one line of up to about 40 characters, two lines at most.
   - Anything longer goes in the caption.
   - Most labels in the muted colour; full contrast only for what carries the point.

These are design choices for the owner. The research supports the floor (11 to 12 px rendered) more firmly than any exact top size.

## Equivalence check for one post, step by step

Example: post 09, "What real data looks like", section "The curse of dimensionality". Keep the result as a table in the week's working_folder.

1. **List the knowledge points of the old version** (`git show HEAD~1:<path>`), one row each, written as "when ..., then ...". For this section:
   - K1 (definition): the curse of dimensionality is a group of problems that grow as columns are added.
   - K2 (distinction): "small n, large p" describes one table's shape; the curse affects any data as columns grow, even with many rows.
   - K3 (counting rule): 10 parts per feature gives 10^p boxes. The old numbers: 200 rows, 20 then 2 per box, and at least 800 of 1,000 boxes empty.
   - K4 (consequence): a new row lands where no training row has been, so a model has to guess.
   - K5 (scope): methods that compare rows by distance, such as k-nearest neighbours and clustering, are affected.
   - K6 (reason): each squared difference averages 1/6, and a sum of many of them varies little relative to its size (like an average of dice rolls). So every distance is close to the square root of p/6.
   - K7 (numbers): the nearest/farthest ratio is 0.00 at 1 feature and 0.90 at 1,000.
   - K8 (implication): being nearest says little about being alike.
   - K9 (reading rule for the demo): the height of a dot means nothing.
2. **Tag each row with its kind and level** (Krathwohl, KLI). For example: K1 conceptual, understand. K3 procedural, apply. K6 a principle with a reason, explain. K9 a negation.
3. **Write the questions before judging the figures** (stage 2 of backward design). Reuse the post's "Test yourself" items and add one question for each row that has none.
   - Already in the post, for K3: 5 features with 10 parts each and 1,000 rows. How many boxes, and at most what share holds a row?
   - For K6: why do the nearest and farthest distances become alike as features are added?
   - A misconception item: "With 1,000 features, the nearest row is still a good guide to similar rows. True or false?"
4. **Fill a carrier column:** which figure element, caption, sentence or formula carries each row in the new version.
   - K3 and K7 can sit in the figure and its labels.
   - K1, K2, K4, K5, K6, K8 and K9 need words: a definition, a distinction, a consequence, a scope condition, a reason, an implication and a negation.
   - Flag any row carried only by an `aria-label`, which sighted readers never see.
   - Flag any row carried only by a demo, since the page must make sense before scripts run.
5. **Check general rules.** Where a figure shows one example (20 rows, one random row), the general rule must be stated in words or shown with two or more varied cases.
6. **Check the other direction.** Does any size, gap, order or colour in a figure suggest something the text never said? Is each kind of arrow's meaning stated?
7. **Run a blind test.** Give a separate reader only the new section and the questions; a sub-agent with no access to the old text works. Mark each answer as: answerable from figures and captions alone, needs the prose, or not answerable. Each "not answerable" is a gap: fix it and test again. Include at least one question on a new case, since that is what Mayer's studies tested.
8. **Record the outcome:** rows dropped on purpose (with the reason), rows moved, rows still open.

**A spot check of this one section** shows what the method finds. I searched the text for each row; this is not a full audit.
- K6, the reason, is cut down to one sentence in the new version: "Each feature adds one more squared difference to every distance, so with many features all distances grow alike." The 1/6 average and the argument that explains why the distances become alike are gone.
- The "so a model has to guess" part of K4 is gone.
- The other rows are still there.

## What I could not verify

- **The Economist and the FT.** The Economist chart style guide (PDF, May 2017) no longer loads and has no archived copy, so I have no Economist font sizes. I found no public Financial Times chart typography specification.
- **Stephen Few.** I did not read his books, and nothing above relies on him.
- **Full texts I could not open:** Ainsworth 2006 (403 error), Stenning and Oberlander 1995, Ginns 2006 (I did not see the pooled effect sizes), and Biggs 1996 beyond the abstract. Their points come from abstracts and secondary sources, as marked.
- **Larkin and Simon:** the PDF is a scan, so the definitions come from a summary.
- **Books not read here:** Tufte's Beautiful Evidence and Bringhurst's line-length range come from their well-known content.
- **Material 3:** the values come from the Material Components for Android docs; the m3.material.io page did not render.
- **Datawrapper rem/em scaling:** from a search summary of the Academy page, not the page itself.
- **Angular sizes** assume about 0.166 mm per CSS px and a 32 cm reading distance. Real phones and habits vary.
- **Measurements** were taken on the built site in the in-app browser at 320, 375 and 1280 px wide, not on a real phone.
