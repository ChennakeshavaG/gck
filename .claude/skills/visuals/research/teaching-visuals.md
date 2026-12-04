# Research: designing visuals that teach (gathered 2026-12-04)

The evidence behind `../SKILL.md`. Kept as gathered; the skill holds the rules.

Corrections from the second pass (`gap-review.md`, section 2): Mayer's median effect sizes
come mostly from his own lab, and independent meta-analyses usually find effects about half
as large (signaling d = 0.38 against Mayer's 0.70; spatial contiguity g = 0.63 against
0.82). The direction holds. Noetel 2022's abstract also lists animation among the
principles with robust positive effects, so static panels are preferred for abstract
diagrams, not because animation never helps. The New York Times figure below came from
Gregor Aisch: about 15 percent of readers clicked a prominent button.

Research report: evidence-based design of visuals that teach technical ideas

How to read this. Each point gives the finding, how strong the evidence is, one line of practical guidance for the blog, and the source. "Strong" means several independent meta-analyses agree. "Moderate" means one meta-analysis or many studies from one lab. "Weak or mixed" means few studies or conflicting results. Effect sizes: d or g of 0.2 is small, 0.5 medium, 0.8 large. Mayer treats d above 0.40 as educationally important. No file was edited.

A general caution covers all of section 1. Mayer says most of the supporting studies are short lab lessons with immediate tests, mostly with novice students. The largest independent check is a meta-meta-analysis by Noetel et al. (2022). It pooled 29 reviews (1,189 studies, 78,177 participants) and found 11 principles with significant positive effects. The largest were temporal and spatial contiguity and signaling (plus captions on second-language videos). Good design mattered more for complex material, and more in system-paced settings such as lectures than in self-paced ones such as websites. So on a self-paced web page, expect smaller gains than Mayer's numbers suggest, except where the material is hard.
- Noetel, M. et al., 2022, "Multimedia Design for Learning: An Overview of Reviews With Meta-Meta-Analysis", Review of Educational Research 92(3). https://doi.org/10.3102/00346543211052329 (abstract: https://eric.ed.gov/?id=EJ1338120)

---

## 1. Multimedia learning, cognitive load theory, dual coding

### The model behind the principles

The cognitive theory of multimedia learning rests on three assumptions. People process words and pictures in two separate channels. Each channel holds very little at once. Learning happens when the learner selects the relevant words and images, organises them, and links them to what they already know. Mayer sorts design goals into three kinds. The first is to cut extraneous processing, meaning effort caused by poor design. The second is to manage essential processing, meaning effort caused by hard material. The third is to foster generative processing, meaning the learner's own effort to make sense of the material.
- Mayer, R. E., 2023, "Research-Based Principles for Designing Multimedia Instruction", in Overson et al. (eds), In Their Own Words, APA Division 2. Based on Mayer, Multimedia Learning, 3rd ed., 2021. https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf
- Mayer, R. E., 2024, "The Past, Present, and Future of the Cognitive Theory of Multimedia Learning", Educational Psychology Review 36:8 (15 principles). https://doi.org/10.1007/s10648-023-09842-1

The numbers below are from Mayer 2023: tests that favoured the principle, out of all tests, and the median d.

### Mayer's principles

**Multimedia** (13 comparisons, median d = 1.35). People learn more deeply from words and pictures together than from words alone. Strong. Pictures that only decorate help little; pictures that show structure, organisation or meaning help (Carney and Levin, 2002, "Pictorial illustrations still improve students' learning from text", Educational Psychology Review 14(1); I did not get its per-category numbers).
- For the blog: every idea that has a shape (a process, a structure, a relation) gets a figure. Never add a picture only to break up text.

**Coherence** (18 of 19, d = 0.86). People learn better when interesting but irrelevant words, pictures and sounds are left out. Strong. An independent meta-analysis of 58 studies with more than 7,500 students found that "seductive details" lower learning, with a small to moderate effect (Sundararajan and Adesope, 2020, "Keep it Coherent: A Meta-Analysis of the Seductive Details Effect", Educational Psychology Review 32(3), https://doi.org/10.1007/s10648-020-09522-4; also Rey, 2012, Educational Research Review). The effect is largest when the extra material is highly interesting and the lesson is system-paced.
- For the blog: cut gridlines, ornaments, extra data series and fun asides that do not serve the one idea of the figure.

**Signaling** (26 of 28, d = 0.70; verbal cues d = 0.69, visual cues d = 0.71). Cues that show what matters and how it is organised help learning. Visual cues are arrows, highlighting and spotlighting. Verbal cues are headings and words such as "first, second". Strong but smaller in independent work. A meta-analysis of 27 studies (2,464 participants) found r = 0.17, a small to medium effect, and the effect is mainly for low prior knowledge learners (Richter, Scheiter and Eitel, 2016, "Signaling text-picture relations in multimedia learning", Educational Research Review 17, https://doi.org/10.1016/j.edurev.2015.12.003). Mayer adds that cues work best when used sparingly.
- For the blog: one accent colour or arrow per figure, pointing at the thing the sentence is about. Number the steps.

**Redundancy** (8 of 12, d = 0.10). Adding on-screen text that repeats narration does not help. Weak: the effect is near zero and reverses when the text is short, reworded, learner-paced, or when there is no graphic. Spoken plus written text beat spoken-only text in a meta-analysis (Adesope and Nesbit, 2012, "Verbal redundancy in multimedia learning environments: A meta-analysis", Journal of Educational Psychology 104(1), https://doi.org/10.1037/a0026147). The blog has no narration, so the version that applies here comes from cognitive load theory: the same information shown again in another form is a cost (see below).
- For the blog: label, caption and body text each carry different information. Never write the same sentence in all three.

**Spatial contiguity** (9 of 9, d = 0.82). Printed words placed next to the part of the picture they describe work better than words placed far away, such as a caption block or a separate paragraph. Strong: confirmed by meta-analyses (Ginns, 2006, Learning and Instruction 16(6), https://doi.org/10.1016/j.learninstruc.2006.10.001; Schroeder and Cenkci, 2018, Educational Psychology Review, https://doi.org/10.1007/s10648-018-9435-9), and among the largest effects in Noetel 2022. The effect is strongest for low prior knowledge, complex lessons and interactive formats.
- For the blog: put labels and short annotations on the drawing. Keep the explaining sentence directly above or below the figure, not two paragraphs away.

**Temporal contiguity** (8 of 8, d = 1.31). Words and the matching picture should be presented at the same time, not one after the other. Strong (Ginns 2006; Noetel 2022). It mainly concerns narration.
- For the blog: in a demo, the line of text that explains a change appears when the change happens. In a static post, the figure sits next to the text that explains it.

**Segmenting** (7 of 7, d = 0.67). A lesson broken into learner-paced parts beats one continuous unit. Strong. A meta-analysis of 56 investigations found small to medium effects on retention and transfer (Rey et al., 2019, "A meta-analysis of the segmenting effect", Educational Psychology Review 31, https://doi.org/10.1007/s10648-018-9456-4). Unexpectedly, that analysis found high prior knowledge learners gained more on retention, which differs from Mayer's boundary conditions.
- For the blog: show a process as a numbered series of panels, one step each. In demos, use a Next button, not autoplay.

**Pre-training** (10 of 10, d = 0.78). People learn a process better when they already know the names and characteristics of its parts. Moderate (mostly Mayer's lab). It does not help high prior knowledge learners or simple material. Mayer's own worked example: start with a slide that shows the parts, each with a label connected by a line.
- For the blog: before a process figure (for example backpropagation), show a labelled "parts" figure (layer, weight, activation, loss).

**Modality** (18 of 19, d = 1.00). Spoken words beat printed words alongside graphics. This is the most studied principle and the one with the most boundary conditions (Ginns, 2005, Learning and Instruction 15(4), https://doi.org/10.1016/j.learninstruc.2005.07.001). Printed words can be the better choice when the material has technical terms or is learner-paced, which describes this blog exactly.
- For the blog: printed words are fine. Keep them short and on or next to the figure.

**Personalization** (13 of 15, d = 1.00). A conversational style ("you", "your lungs") beats a formal one ("the lungs"). Moderate; supported by a meta-analysis (Ginns, Martin and Marsh, 2013, Educational Psychology Review 25). It may not apply to experienced learners or long lessons.
- For the blog: captions and annotations can address the reader ("your model", "drag the point").

**Generative activity** (37 of 44, d = 0.71). Learning improves when learners are prompted and guided to summarise, map, draw, imagine, self-test, self-explain or teach. Fiorella and Mayer (2015) report d from 0.40 (drawing) to 0.77 (teaching). Strong. It works best when guided and kept light.
- For the blog: one short question or prediction under a figure ("Which point will move most?") gives the reader something to do.

Mayer's remaining principles (voice, embodiment, image) concern narrators and on-screen agents and do not apply to this blog.

### Cognitive load theory

**Three kinds of load.** Intrinsic load comes from the complexity of the material relative to what the learner already knows. Extraneous load comes from poor design. Germane load was the effort spent building understanding. Since Sweller (2010) and Kalyuga (2011), germane load is no longer treated as a separate additive load. It is now the share of working memory spent on intrinsic load. Critics point out that the load types are hard to separate and are rarely measured directly. Most studies infer load from test scores, and most use short lessons.
- For the blog: remove extraneous load (clutter, legends, search). Manage intrinsic load by order: parts first, simple case first, one step at a time. Do not try to "add germane load".
- Source: CESE (NSW Department of Education), 2017, "Cognitive load theory: Research that teachers really need to understand". https://education.nsw.gov.au/about-us/education-data-and-research/cese/publications/literature-reviews/cognitive-load-theory.html
- Background, not readable to me (blocked): Sweller, van Merriënboer and Paas, 2019, "Cognitive Architecture and Instructional Design: 20 Years Later", Educational Psychology Review 31. https://doi.org/10.1007/s10648-019-09465-5

**Worked-example effect.** Novices who study fully worked solutions learn more than novices who solve the same problems themselves. Strong: first shown by Sweller and Cooper (1985), replicated in many randomised trials, with a meta-analytic d = 0.52 (Crissman 2006, as cited by CESE). Two refinements help. Fading turns studying into solving: drop worked steps one at a time, and dropping the last steps first worked better than dropping the first steps first (Renkl and Atkinson, 2003, Educational Psychologist 38). Subgoal labels give each group of steps a label naming its purpose, which improved performance and transfer in programming and statistics (Margulieux, Guzdial and Catrambone, 2012, ICER; I saw only the abstract).
- For the blog: teach a calculation (MSE on four points, one gradient step) as a fully worked visual example. Label each step with what it is for ("measure the error", "average it"). Follow it with a partly worked example for the reader to finish.

**Split-attention effect.** When a diagram can only be understood together with separate text, the reader must hold both in working memory and integrate them mentally. Strong. Sweller, van Merriënboer and Paas (1998) write that "the evidence suggests overwhelmingly" it harms learning, based on dozens of experiments (as quoted in CESE 2017). The fix is to physically integrate the text with the picture. Colour coding that links text to picture parts improved retention and transfer, because readers found the matching parts faster (Ozcelik et al., 2009, "An eye-tracking study of how color coding affects multimedia learning", Computers and Education 53(2), https://doi.org/10.1016/j.compedu.2009.03.002).
- For the blog: no legends where a direct label fits. When text must refer to a part of a figure, give the word the colour of that part.

**Redundancy effect (cognitive load version).** Information the learner does not need, or the same information in several forms, overloads working memory. Moderate to strong. "Redundancy is anything but harmless" (Sweller, 2016, quoted in CESE 2017).
- For the blog: if the figure already shows it, the paragraph does not describe it again. Use the paragraph for what the figure cannot show: why, and what it means.

**Expertise reversal effect.** Designs that help novices can hurt more experienced learners. Strong (Kalyuga, Ayres, Chandler and Sweller, 2003, Educational Psychologist 38(1)). Kalyuga's 2007 review reports three relevant findings:
- In Kalyuga et al. (1998), novices learned best from text embedded in wiring diagrams. After training, diagram-only material was better, because the text had become redundant.
- In Kalyuga (2007), low-knowledge learners did better with static diagrams of all stages on one screen; high-knowledge learners did better with animation.
- In Schnotz and Rasch (2005), low-prerequisite learners did better with a non-interactive simulation picture; high-prerequisite learners did better with a picture they could manipulate.
- For the blog: early in the series, label everything and use static figures. Later posts can drop labels for ideas already taught and add more open controls. A collapsible "details" block lets the reader choose.
- Source: Kalyuga, S., 2007, "Expertise Reversal Effect and Its Implications for Learner-Tailored Instruction", Educational Psychology Review 19. https://doi.org/10.1007/s10648-007-9054-3

**Transient information effect.** Learning is lost when information disappears before the learner can process it, as in animation and audio (Sweller, Ayres and Kalyuga, 2011, as cited in Franconeri et al. 2021).
- For the blog: anything that moves should also exist as a still state the reader can study.

### Dual coding and multiple representations

**Dual coding.** People have a verbal system and an imagery system, and material coded in both is remembered better, especially when the words and images are explicitly linked. Strong as a memory finding; it is one of the roots of Mayer's theory (Paivio, 1986; Clark and Paivio, 1991, "Dual coding theory and education", Educational Psychology Review 3(3)).
- For the blog: pair each abstract term with a concrete image, and each image with the words that name its parts.

**Learning styles are a separate idea.** "Visual learners learn best from visuals" is the meshing hypothesis. A major review found almost no evidence for it (Pashler, McDaniel, Rohrer and Bjork, 2008, "Learning Styles: Concepts and Evidence", Psychological Science in the Public Interest 9(3), https://pubmed.ncbi.nlm.nih.gov/26162104/). The multimedia benefit applies to all learners.
- For the blog: the reader's wish for visuals is a good reason to draw more. The evidence supports words and pictures together, so the aim is to put the words onto and beside the pictures, not to drop them.

**Multiple representations.** Representations help by complementing each other, by constraining how the other is read, and by building deeper understanding. Translating between representations is hard for learners and needs support (Ainsworth, 2006, "DeFT: A conceptual framework for considering learning with multiple representations", Learning and Instruction 16(3), https://nottingham-repository.worktribe.com/output/23577631/deft-a-conceptual-framework-for-considering-learning-with-multiple-representations). Diagrams also save effort by placing related information together, so it can be found by position and not by search (Larkin and Simon, 1987, "Why a diagram is (sometimes) worth ten thousand words", Cognitive Science 11).
- For the blog: when a post shows an equation, a plot and a table of the same thing, link them visibly: the same colours, the same order, and the same names.

---

## 2. Choosing the kind of visual for the kind of idea

### Frameworks

**Munzner: what, why, how.** Describe what the data is (items, attributes, networks, positions), why the reader looks at it (the task: compare, find trends, look up, present), and how it is drawn (marks, channels, arrangement). Two principles follow. The expressiveness principle: use magnitude channels for ordered data and identity channels (hue, shape, region) for categories. The effectiveness principle: put the most important attribute on the most accurate channel. For magnitudes, position on a common scale ranks first, then position on unaligned scales, length, angle, area, and colour luminance or saturation last.
- Munzner, T., 2014, Visualization Analysis and Design, CRC Press; slides https://www.cs.ubc.ca/~tmm/talks/vad/VAD-marks.pdf
- Brehmer and Munzner, 2013, "A Multi-Level Typology of Abstract Visualization Tasks", IEEE TVCG. https://www.cs.ubc.ca/labs/imager/tr/2013/MultiLevelTaskTypology/
- Cleveland and McGill, 1984, "Graphical Perception", Journal of the American Statistical Association 79.
- For the blog: show the quantity that matters as position along an axis. Use colour for categories and for highlighting, not for exact amounts.

**FT Visual Vocabulary.** Nine kinds of message, each with suitable charts:
- Deviation: diverging bar.
- Correlation: scatterplot, connected scatterplot. The FT notes that readers assume a relationship is causal unless told otherwise.
- Ranking: ordered bar, dot strip, slope.
- Distribution: histogram, dot plot, boxplot, strip plot.
- Change over time: line, column, slope.
- Magnitude: bar, paired bar.
- Part-to-whole: stacked bar, waterfall, treemap.
- Spatial: maps.
- Flow: Sankey, network.
- Financial Times Visual Journalism Team, "Visual Vocabulary", inspired by Schwabish and Ribecca's Graphic Continuum. https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary
- For the blog: name the message first ("this is a comparison"), then pick from that row.

**Tversky: graphics should match the idea's structure.** The congruence principle says the structure of a graphic should match the structure of the idea it shows. The apprehension principle says the graphic must be easy to perceive, and events are understood as sequences of discrete steps. Marks carry meaning: dots are individuals, lines connect, boxes contain or group, arrows show direction, sequence or cause. Arrows are ambiguous, so each use needs to be clear.
- Tversky, Morrison and Bétrancourt, 2002, "Animation: can it facilitate?", International Journal of Human-Computer Studies 57. https://hci.stanford.edu/courses/cs448b/papers/Tversky_AnimationFacilitate_IJHCS02.pdf
- Tversky, 2011, "Visualizing Thought", Topics in Cognitive Science 3. https://www.tc.columbia.edu/faculty/bt2158/faculty-profile/files/2011_Tversky_VisualizingThoughts.pdf

**Arrows turn structure into process.** People described a diagram without arrows as structure and the same diagram with arrows as a process or mechanism. People also add arrows spontaneously when drawing a process (Heiser and Tversky, 2006, "Arrows in Comprehending and Producing Mechanical Diagrams", Cognitive Science 30(3), https://doi.org/10.1207/s15516709cog0000_70).
- For the blog: use arrows only for "flows to" or "causes". Draw structure without them.

**Bars and lines carry different messages.** Bars suggest discrete comparisons ("A is more than B"); lines suggest a trend along a continuum. What matters is the message you want, more than the data type (Zacks and Tversky, 1999, as reviewed in Franconeri et al., 2021).

**Graphic organizers and concept maps.**
- Studying a matrix or graphic organizer beat studying an outline, when students had enough time (Robinson and Kiewra, 1995, "Visual argument: Graphic organizers are superior to outlines in improving learning from text", Journal of Educational Psychology 87(3)).
- Concept maps: moderate effect overall, g = 0.58 over 142 effect sizes. Building a map (g = 0.72) helped more than studying one (g = 0.43) (Schroeder, Nesbit, Anguiano and Adesope, 2018, "Studying and constructing concept maps: a meta-analysis", Educational Psychology Review, https://doi.org/10.1007/s10648-017-9403-9; updating Nesbit and Adesope, 2006, Review of Educational Research 76, https://www.sfu.ca/~jcnesbit/research/nesbitadesope2006.htm).
- For the blog: a small map of how this week's ideas connect, at the start or end of a week, is well supported.

**Narrative visualization genres.** Segel and Heer list seven: magazine style, annotated chart, partitioned poster, flow chart, comic strip, slide show and video. Each sits between author-driven (fixed order, heavy messaging) and reader-driven (free exploration). The "martini glass" structure starts author-driven and then opens up for exploration (Segel and Heer, 2010, "Narrative Visualization: Telling Stories with Data", IEEE TVCG, https://idl.uw.edu/papers/narrative).

### Mapping: kind of idea to kind of visual

| Kind of idea | Suitable forms | Why (source) | ML example |
|---|---|---|---|
| Process or algorithm | Numbered step panels (comic strip) showing the state after each step; flow diagram with arrows; a trace table; code with the current line highlighted next to the panel | Events are understood as discrete steps (Tversky 2002); segmenting (Mayer); arrows signal process (Heiser and Tversky 2006) | k-means iterations, one gradient-descent step, a forward pass |
| Structure or hierarchy | Labelled "parts" diagram; tree; nested boxes; concept map | Boxes contain, lines connect (Tversky 2011); pre-training (Mayer); concept maps (Schroeder 2018) | Network layers, a decision tree, the types of learning |
| Comparison | Side-by-side panels with the same layout and scale; small multiples; a table with the deciding cells highlighted; plot the difference directly | "Compared to what?" (Tufte 1990); comparisons are slow, so show the delta (Franconeri 2021); one meaning per colour (Qu and Hullman 2018) | Underfit, good fit, overfit; L1 against L2; training against test error |
| Quantity or distribution | Dot or strip plot, histogram; boxplot only once taught; icon array for counts and probabilities | Position is most accurate (Cleveland and McGill); frequencies such as "3 out of 10" read better than percentages (Franconeri 2021); FT distribution row | Class imbalance, a confusion matrix as counts |
| Change over time or iterations | Line chart; small multiples of chosen moments; a scrubber demo as an extra | Small multiples beat animation for accuracy (Robertson 2008) and speed on phones (Brehmer 2019) | Loss against epochs, weights over training |
| Relationship or cause | Scatterplot with annotation; causal diagram with arrows; residuals drawn as lines | FT correlation row warns readers assume cause; arrows mean cause (Heiser and Tversky 2006) | Feature against target, a regression line with residuals |
| Calculation | Worked example as step panels; the numbers written on the drawing; equation terms coloured like the parts they measure | Worked-example effect; subgoal labels; split attention; colour coding (Ozcelik 2009) | Mean squared error on 4 points, softmax, one weight update |
| Definition | A labelled picture of one concrete case, next to a non-example; one plain sentence | Pre-training; dual coding; multimedia principle | "Feature", "label", "overfitting" |
| Parameter whose effect matters | Small multiples at 3 to 5 telling values (static), plus an optional slider demo | Ladder of abstraction: one concrete case, then a sweep (Victor 2011); expertise reversal for open controls (Kalyuga 2007) | Learning rate, k in k-NN, regularisation strength, polynomial degree |
| Randomness or uncertainty | Many sampled outcomes drawn at once, or animated draws | Animation helps here, since the order of samples does not matter (Franconeri 2021) | Random initialisation, different train/test splits, noise in stochastic gradient descent |

---

## 3. Interactive explanations

### What the main sources say

**Hohman et al. (2020) on interactive articles.** The review names five things interaction can do:
- connect people and data;
- make systems playful (simulations build intuition);
- prompt self-reflection (prediction, self-explanation, quizzes);
- personalise reading;
- reduce cognitive load (details on demand).

It also lists the costs. An interactive article takes about as much work to build as a website. Interactions may go undiscovered: the New York Times rule of thumb is that only "a fraction" of readers interact (Tse, 2016; no number is given). Mobile layouts and accessibility are open problems, and interactives break as web technology changes. The authors say that "not everything needs to be interactive", that interaction "may be distracting", and that there is "limited empirical evaluation" of interactive articles.
- Hohman, Conlen, Heer and Chau, 2020, "Communicating with Interactive Articles", Distill. https://distill.pub/2020/communicating-with-interactive-articles/
- For the blog: treat each demo as costly. Assume many readers will not touch it, so the surrounding figure and text must teach without it.

**Victor (2011), "Explorable Explanations."** Victor names three tools:
- reactive documents: change an assumption and the numbers in the text update;
- explorable examples: concrete instances the reader can vary;
- contextual information: details on the page, without leaving it.

He also gives design advice. Build the interaction into the explanation, not as a separate sandbox. Keep the author guiding. Make interaction nearly effortless (drag). Show several representations of the same system. A 2024 postscript says he meant arguments built on models the reader can edit, not any article with interactive pictures.
- Victor, B., 2011, "Explorable Explanations". http://worrydream.com/ExplorableExplanations/

**Victor (2011), "Up and Down the Ladder of Abstraction."** Start with one concrete case under the reader's control. Step up by showing all time at once, then by sweeping a parameter (overlays or small multiples). Step back down to explain what the pattern means. Link the views so pointing at the overview shows the concrete case.
- Victor, B., 2011, "Up and Down the Ladder of Abstraction". http://worrydream.com/LadderOfAbstraction/
- For the blog: one concrete run of the algorithm, then a strip of small multiples across a parameter, then a sentence that explains the pattern.

**Nicky Case (2017).** Start with a question the reader cares about. Start concrete. Climb the ladder step by step, linking steps with "but" and "therefore", not "and then". End with a sandbox for open exploration.
- Case, N., 2017, "How I make an explorable explanation". https://blog.ncase.me/how-i-make-an-explorable-explanation/

**Setosa, "Explained Visually" (2014 to 2015).** Ten short pages, each explaining one hard idea with linked interactive visuals. Topics include PCA, least-squares regression, eigenvectors, Markov chains and conditional probability, so they are good ML-adjacent models of scope. The project was made by Victor Powell and Lewis Lehe (names from memory).
- https://setosa.io/ev/

### What research says about when interaction helps

**What the learner does matters more than what is shown.** A meta-study of 24 experiments on algorithm visualisations found that how learners engage predicts learning better than how polished the visual is (Hundhausen, Douglas and Stasko, 2002, "A Meta-Study of Algorithm Visualization Effectiveness", Journal of Visual Languages and Computing 13, https://doi.org/10.1006/jvlc.2002.0237). Naps et al. (2002, ITiCSE working group report) turned this into a scale of engagement: no viewing, viewing, responding, changing, constructing, presenting. Moderate.
- For the blog: give each demo a task, such as "predict the next centroid, then press Step" or "find a learning rate that diverges". Watching alone sits at the bottom of the scale.

**Predicting first improves recall.** Readers who predicted the data before seeing it, or explained the gap afterwards, recalled and understood it better, including readers with little prior knowledge (Kim, Reinecke and Hullman, 2017, "Explaining the Gap", CHI, https://mucollective.northwestern.edu/files/2017-ExplainingTheGap-CHI.pdf). Moderate.
- For the blog: "Where do you think the line will end up?" before the reveal.

**Doing is associated with more learning than reading or watching.** In one MOOC, each interactive activity was associated with about six times the learning of each page read or video watched. The data is correlational and from one course (Koedinger et al., 2015, "Learning is Not a Spectator Sport", Learning at Scale; summary https://www.cmu.edu/dietrich/news/news-stories/2015/september/cmu-vs-moocs.html). Weak to moderate.

**Unguided exploration is hard for novices.** Learners in discovery simulations struggle to form hypotheses, design experiments, interpret results and pace themselves (de Jong and van Joolingen, 1998, Review of Educational Research 68(2), https://hal.archives-ouvertes.fr/hal-00190680). Minimal guidance works poorly for novices (Kirschner, Sweller and Clark, 2006, Educational Psychologist 41; not re-read this session). PhET builds guidance into the controls themselves ("implicit scaffolding"): few controls, sensible defaults, and visible feedback (Podolefsky, Moore and Perkins, 2013, https://arxiv.org/abs/1306.6544). Moreno and Mayer give five principles for interactive environments: guided activity, reflection, feedback, control of pacing, and pre-training (2007, "Interactive multimodal learning environments", Educational Psychology Review 19, https://doi.org/10.1007/s10648-007-9047-2).
- For the blog: one or two controls, defaults set to the interesting case, a Reset button, and a sentence that says what to look for.

**Interaction can hurt novices.** Low-prerequisite learners did better with a simulation they watched; high-prerequisite learners did better with one they manipulated (Schnotz and Rasch, 2005, in Kalyuga 2007). Moderate.
- For the blog: put the static, guided version first and the open demo after it.

### Animation versus static figures

- **Overall benefit of animation is small.** One meta-analysis found d = 0.37 (Höffler and Leutner, 2007, Learning and Instruction 17(6), https://doi.org/10.1016/j.learninstruc.2007.09.013). A larger update (61 studies, about 7,000 people) found g = 0.23. Animations of abstract representations (charts, diagrams, graphs, notation) gained less than animations of realistic or schematic objects. Unexpectedly, system-paced animations did better than learner-paced ones (Berney and Bétrancourt, 2016, Computers and Education 101; conference version https://tecfa.unige.ch/perso/sandra/pdf/Earli2016_berney_betrancourt_FINAL.pdf).
- **Animation is often no better than an equivalent static figure.** A review of about 100 studies found animations were often no better than labelled static diagrams; where they won, they usually showed more information (Tversky et al., 2002).
- **Motion overloads attention.** People track only one or two moving objects at a time. Animation can create an illusion of understanding: learners reported less difficulty and more engagement while learning less (Franconeri et al., 2021).
- **The exception is randomness.** Showing many random draws, one after another or all at once, conveys uncertainty well (Franconeri et al., 2021).
- **Small multiples usually beat animation for comparing trends.** Static views were faster and small multiples more accurate than animation (Robertson et al., 2008, "Effectiveness of Animation in Trend Visualization", IEEE TVCG, https://faculty.cc.gatech.edu/~stasko/papers/infovis08-anim.pdf). On phones, small multiples were faster, accuracy depended on the task, and animation users felt slightly more confident (Brehmer, Lee, Isenberg and Choe, 2019, IEEE TVCG, https://arxiv.org/abs/1907.03919).
- For the blog: default to static panels. When motion is needed, give Step and Back buttons, not continuous playback.

### Layout of text and visuals in a story

A slideshow ("stepper") layout gave better comprehension than one long vertical page. Linking text and figure, so that touching a phrase highlights the matching part, raised engagement and reduced confusion in the vertical layout (Zhi, Ottley and Metoyer, 2019, "Linking and Layout", Computer Graphics Forum, https://diglib.eg.org/handle/10.1111/cgf13719). Visuals and navigation feedback affected engagement; continuous versus discrete control may not (McKenna et al., 2017, "Visual Narrative Flow", https://users.cs.utah.edu/~miriah/publications/narrative-flow.pdf). Both are moderate and taken from abstracts.

### When to use a demo instead of a static figure

Use a demo when the idea is "how does the output change as this input changes" and several values matter. Use one when the reader should test a prediction, when randomness is the point, or when the reader needs to handle one concrete case to build intuition.

Use static figures for a process with discrete steps (panels), for a comparison (side by side), for a single takeaway, for an idea the reader meets for the first time, and whenever motion would be the only way to see the point.

In every case:
- the first frame teaches on its own without script (this is also a site rule);
- the demo has one job and one question to answer;
- it has one or two controls, a useful default, immediate feedback and a reset;
- the text names what changed;
- nothing plays automatically.

---

## 4. Designing explanatory diagrams

### Labels and how much text

**Direct labels beat legends.** Matching legend colours to marks taxes working memory. People answered faster and more accurately with direct labels than with a legend (Lohse, 1993, as reviewed in Franconeri et al., 2021). Strong, and it agrees with spatial contiguity and split attention.
- Franconeri, Padilla, Shah, Zacks and Hullman, 2021, "The Science of Visual Data Communication: What Works", Psychological Science in the Public Interest 22(3). https://doi.org/10.1177/15291006211051956
- For the blog: label lines and regions where they are. Use a legend only for something labels cannot do.

**Readers prefer more annotation, not less.** In a study of 302 people, the most heavily annotated charts were preferred over sparse ones and over text alone; heavy annotation was not penalised. What the text says shapes the takeaway: text about statistics or relations ("rises twice as fast") produced takeaways about those. Placement matters: some content belongs in the title, some next to the data (Stokes, Setlur, Cogley, Satyanarayan and Hearst, 2022, "Striking a Balance", IEEE TVCG, https://vis.mit.edu/pubs/vis-text-balance/). Moderate.

**The chart's most visible feature wins over the caption.** When the caption describes the chart's most visible feature, readers take that as the message. When the caption describes a less visible feature, readers report the visible one instead (Kim, Setlur and Agrawala, 2021, "Towards Understanding How Readers Integrate Charts and Captions", CHI, https://hci.stanford.edu/publications/paper.php?id=429). Moderate.
- For the blog: make the thing the caption talks about the most visible thing in the figure.

**Decluttering and focus.** Declutter (removing extra gridlines, value labels and colour variety) raised ratings of professionalism. Focus (a headline stating the pattern, one highlight colour, an annotation attached to it) raised clarity ratings and memory for the highlighted pattern. A few readers found focused charts pushy (Ajani et al., 2021, "Declutter and Focus", IEEE TVCG, https://visualcognition.psych.northwestern.edu/publications/Ajani_Declutter_2021.pdf). Franconeri et al. note that the evidence that decluttering alone improves accuracy is mixed. Embellishments related to the content can help memory; unrelated ones distract.

Practical split for the blog, drawn from the sources above:
- the title is a sentence that states the point;
- labels are names of one to four words, on the drawing;
- annotations are short phrases next to the thing they describe;
- the caption is one or two sentences saying what to notice and why;
- the body text carries reasons and links, not a description of the figure.

### Emphasis and grouping

**Guide the reader to one comparison.** Statistics across a whole image are seen almost instantly. Comparisons between subsets are slow, about two or three per second. Use grouping, highlighting and annotation to narrow the reader to the single comparison that matters. Grouping cues in order of strength: connecting lines, then nearness, then similar colour, then similar shape. Highlighting matters most for low-knowledge readers (Franconeri et al., 2021, citing Canham and Hegarty, 2010). Strong.
- For the blog: draw context in grey and the subject in one accent colour. Place things that should be compared next to each other, or connect them.

**Keep the background quiet.** Use soft colours for most information and strong colours only for what needs attention. Non-data elements should be just visible enough to do their job (Few, 2008, rules 5 and 7).

### Progressive build-up and small multiples

**Build complex figures in steps.** Data journalists show one pattern at a time and let the reader step or scroll through the sequence, highlighting the values the text is describing (Franconeri et al., 2021). Mayer's practical example builds each illustration in parts. This fits segmenting and the apprehension principle.
- For the blog: a complex figure becomes three to five panels, each adding one element, with the new element highlighted and the old ones greyed.

**Small multiples.** Repeat the same small chart with one thing varied, on the same scales, so the eye compares by position (Tufte, 1990, Envisioning Information, chapter "Small Multiples"). Small multiples beat animation for comparing trends (Robertson 2008; Brehmer 2019).
- For the blog: on a 375 px screen, stack small multiples vertically or in a 2-by-2 grid. Keep the panels to be compared within one screen height.

### A consistent visual vocabulary across the series

**Keep encodings consistent.** In a set of views, the same field should keep the same colour scale everywhere, different fields should use different hues, and category palettes should not reuse colours that mean something else (Qu and Hullman, 2018, "Keeping Multiple Views Consistent", IEEE TVCG, https://idl.uw.edu/papers/consistency).

**Reuse formats readers already know.** Every new chart form needs a learned "schema". Even scatterplots are misread by 37% of US adults (as cited in Franconeri et al., 2021). Prefer familiar forms and respect common mappings: up means more, darker means more.

- For the blog: fix a small vocabulary in Atelier and use it in every post. For example, one colour each for input, prediction, true value, error and the parameter being varied, and one arrow style for "flows to". Introduce any new chart type once, with a labelled example, before relying on it. Arrows have many readings (Tversky 2011), so give each mark one meaning across the series.

### Colour

Few's nine rules (2008, "Practical Rules for Using Color in Charts", Perceptual Edge, https://www.perceptualedge.com/articles/visual_business_intelligence/rules_for_using_color.pdf):
1. Keep backgrounds consistent so equal colours look equal.
2. Make sure marks contrast with the background.
3. Use colour only for a communication goal.
4. Use different colours only for differences in meaning.
5. Use soft colours for most data and bright or dark colours to highlight.
6. Show a sequential range with one hue, from pale (low) to dark (high).
7. Make non-data elements just visible enough.
8. Avoid red with green.
9. Avoid visual effects such as 3D and shadows.

Franconeri et al. (2021) add three points. Rainbow scales exaggerate differences at hue boundaries. Intensity should not be plotted on top of intensity. Pair red with blue, not green, for colour-blind readers.
- For the blog: two or three meaningful colours plus grey. Use a colour-blind-safe set (the Okabe and Ito palette is a common choice; from memory). Always pair colour with a label, line style or shape.

### Accessibility

WCAG 2.2 (W3C, https://www.w3.org/TR/WCAG22/; criteria quoted from memory):
- 1.1.1: every figure has a text alternative.
- 1.4.1: colour is not the only way information is shown.
- 1.4.3: text contrast at least 4.5:1.
- 1.4.11: contrast of graphical parts needed to understand the figure at least 3:1.
- 1.4.10: content reflows at 320 CSS px, with an exception for content that needs two-dimensional layout.
- 2.5.8: touch targets at least 24 by 24 CSS px.
- 2.2.2: anything that moves for more than 5 seconds can be paused.
- 2.3.3: motion triggered by interaction can be turned off; honour prefers-reduced-motion.

**Inline SVG.** Use role="img" with a title and a desc, referenced by aria-labelledby. Support for title and desc varies between screen readers, so test (Smashing Magazine, 2021, "Accessible SVGs: Perfect Patterns For Screen Reader Users", https://www.smashingmagazine.com/2021/05/accessible-svg-patterns-comparison/; W3C ACT rule, https://www.w3.org/WAI/standards-guidelines/act/rules/7d6734/).

**Long descriptions.** Complex images such as charts and flow charts need a long description: in a figure with figcaption, or linked with aria-describedby. Alt text stays short and says what the image is for (W3C WAI, "Complex Images", https://www.w3.org/WAI/tutorials/images/complex/).

**What to write.** In a study with 30 blind and 90 sighted readers, both groups preferred descriptions of trends, statistics and relations over descriptions of the marks and encodings alone (Lundgard and Satyanarayan, 2022, "Accessible Visualization via Natural Language Descriptions", IEEE TVCG, https://vis.mit.edu/pubs/vis-text-model).
- For the blog: the desc says what the figure shows and the numbers that matter ("Error falls from 9 to 1 over five steps, fastest at first"), not "a line chart with a blue line".

### Phone width (375 px)

Common small-screen changes are stacking panels, turning charts sideways, shortening labels, removing annotations, and disabling hover. The main risk is losing the message: removing the annotation or data that carried the point, or splitting things to be compared across screens. Practitioners ranked "keep the takeaway" first. The advice is to decide the takeaway before adapting the figure, then check that each change keeps it (Kim, Moritz and Hullman, 2021, "Design Patterns and Trade-Offs in Responsive Visualization for Communication", EuroVis, https://arxiv.org/abs/2104.07724).
- For the blog: design at 375 px first. Never put information only in a hover tooltip. Keep the annotation that carries the point even when space is short.

---

## Ten rules for this blog

1. Every figure carries words: names on the drawing, a title sentence that states the point, and a one- or two-sentence caption that says what to notice. Use direct labels, not legends. The body text explains why and does not repeat the figure. (Spatial contiguity, split attention, Franconeri 2021, Stokes 2022.)
2. One figure, one idea, one highlight: context in grey, the subject in one accent colour, and the caption about that highlighted thing. (Signaling, Ajani 2021, Kim et al. 2021, Few 2008.)
3. Cut anything that does not serve the idea: decoration, extra series, side facts. (Coherence, seductive details meta-analysis.)
4. Choose the form by the kind of idea, using the mapping table: processes as numbered step panels, comparisons side by side on the same scale, parameters as small multiples, calculations as worked examples.
5. Name the parts before showing the process: a labelled "parts" figure comes first. (Pre-training.)
6. Teach each calculation as a worked example drawn step by step, with the numbers on the figure and each step labelled with its purpose. Then give a partly worked one for the reader. (Worked examples, subgoal labels, fading.)
7. Prefer static panels to animation. If something moves, the reader steps through it with Step and Back, and nothing autoplays. Animation is the right choice mainly for randomness. (Tversky 2002, Berney and Bétrancourt 2016, Robertson 2008, Brehmer 2019, Franconeri 2021.)
8. A demo must earn its place: the point is "what happens when this changes" or "what happens next". Give it one job, one or two controls, an interesting default, and a prediction question to answer first. Its first frame must teach without script, and it comes after the static version. (Hohman 2020, Victor 2011, Kim et al. 2017, Hundhausen 2002, Schnotz and Rasch 2005.)
9. Keep one visual vocabulary across the series: the same colour, shape and arrow mean the same thing in every post, and familiar chart types are reused. Drop labels for ideas already taught as the series advances. (Qu and Hullman 2018, Franconeri 2021, expertise reversal.)
10. Design at 375 px for every reader: stack panels, no hover-only information, targets at least 24 px, colour never the only cue, contrast 4.5:1 for text and 3:1 for marks, and an SVG title and desc that state the finding. (WCAG 2.2, Kim, Moritz and Hullman 2021, Lundgard and Satyanarayan 2022.)

---

## What I could not verify

- Mayer's numbers differ between editions. The 2014 handbook chapter gives signaling d = 0.41 (24 of 28) and redundancy d = 0.86 (16 of 16). The 2023 chapter (based on Mayer 2021) gives 0.70 and 0.10. I used the 2023 figures, which I read in full.
- I did not get per-principle pooled effect sizes from Noetel et al. 2022, or the exact pooled values in Sundararajan and Adesope 2020, Schroeder and Cenkci 2018, Rey et al. 2019, Ginns 2005 and 2006, Ginns et al. 2013, Nesbit and Adesope 2006, or Carney and Levin 2002. I also did not get the moderator results of Höffler and Leutner 2007. Where a number appears above, I read it in a primary source or abstract.
- Sweller, van Merriënboer and Paas 2019 was behind a bot check, so the cognitive load points come from the CESE 2017 review (read in full) and Kalyuga's 2007 review (read in full). Crissman's d = 0.52 for worked examples is as cited by CESE.
- I did not retrieve the four guidelines in Stokes et al. 2022, only the abstract-level findings.
- Hohman et al. give no number for how many readers interact. The often-quoted New York Times figure from Archie Tse's 2016 talk is not in the article, and I did not confirm it.
- Zhi et al. 2019, McKenna et al. 2017, Conlen et al. 2019, Margulieux et al. 2012, Renkl and Atkinson 2003, Heiser and Tversky 2006, Robinson and Kiewra 1995 and Moreno and Mayer 2007 come from abstracts or summaries, not full texts.
- These come from my own knowledge and were not re-read this session: Kirschner, Sweller and Clark 2006; Paivio and Clark 1991; Larkin and Simon 1987; Cleveland and McGill 1984; Tufte's books; the Okabe and Ito palette; the Setosa authors' names; the exact wording of the WCAG 2.2 criteria. The Zacks and Tversky (1999) finding comes from Franconeri et al.'s review.
- Research on learning from interactive visuals on phones specifically is thin. Apart from Brehmer et al. 2019 and Kim, Moritz and Hullman 2021, the phone guidance above is drawn from general principles.
