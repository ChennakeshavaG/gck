# Blind test: week 2 post 05, after the picture-first rewrite

Blind test report: `/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning.md`

I read only this post and edited nothing. In the table, F means figures and captions alone (pass 1), P means it needs the prose (pass 2), and N means not answerable.

**Tally:** 39 F, 55 P, 1 N. K47 counts as P, but where the cross starts is not answerable.

## Answers

| Q | Answer | From | Quote that carries it | Note |
|---|---|---|---|---|
| K1 | By what a method keeps from its training data, and when it does its work | F | ways: "keeps every sample" / "keeps only the line"; caption "The accent shows where the work is done." | The prose states it as the rule: "what it keeps from its training data, and when it does its work" |
| K2 | It stores them all, and works only when an answer is asked for | F | ways "only stores", "compares with all"; caption "does it when an answer is asked for, by comparing the new sample (the cross) with every stored sample" | |
| K3 | It finds a line in training, keeps only the line, and answers by checking the new sample's side | F | ways "finds the line", "keeps only the line", "checks its side" | |
| K4 | When the work is done (answering or training), and what is kept (every sample or only the model) | F | ways row notes and caption | |
| K5 | Whether the data carries answers; how new data reaches the model over time; instance-based or model-based. Yes, one method can be described on all three | P | "a third way of sorting learning methods, beside whether the data carries answers ... and how new data reaches the model over time ...; any method can be described on all three" | The names of the first two ways come only from the link titles |
| K6 | The model is what training produces; the learning algorithm is the procedure that training runs | P | "The model is the program that training produces, and the learning algorithm is the procedure that training runs" | The shapes caption only hints at it |
| K7 | Classification, with two classes: triangle and square | P | "The examples are classification problems with two classes, triangle and square." | The classes are visible in every figure; the word "classification" is only in the prose |
| K8 | It keeps the samples as they are, training is only storing them, and it answers from the most similar stored samples | F | ways "keeps every sample", "only stores" | The prose says the same |
| K9 | Another word for a sample: one row of the data | P | "An instance is another word for a sample: one row of the data." | |
| K10 | It compares the new sample with the stored ones and answers from those most like it | F | ways caption "comparing the new sample (the cross) with every stored sample" | |
| K11 | Only storing the samples | F | ways "only stores" | |
| K12 | It puts off all its work until an answer is asked for; the name echoes lazy evaluation | P | "puts off all its work until an answer is asked for, as lazy evaluation does in a program" | |
| K13 | k-nearest neighbours, shortened to k-NN | P | "The best-known instance-based method is k-nearest neighbours (k-NN)" | No caption names it |
| K14 | It finds the distance to every stored sample, takes the k nearest, and gives the majority label | F | neighbours caption "Step 1: the distance..."; vote caption "Step 2 takes the three nearest ... Step 3 counts their labels" | The figures only show k = 3 |
| K15 | A person chooses k; here it is 3 | P | "A person chooses k; here it is 3." | The figure "vote" shows "3 nearest" |
| K16 | As a point, with feature 1 across and feature 2 up | F | neighbours axes "feature 1", "feature 2", and "new (4, 4)" | |
| K17 | Here it counts features; in Supervised learning it counted samples | P | "Here the small number counts features, not samples as in the pairs $(x_i, y_i)$" | |
| K18 | A to F are labelled: triangles A, B, D and squares C, E, F. The new sample is at (4, 4) with no label | F | neighbours letters and "new (4, 4)"; vote caption "counts their labels: two triangles and a square" | Coordinates can be read off the grid; the prose lists them |
| K19 | Measure the distances; take the three nearest; count their labels | F | captions of neighbours and vote | |
| K20 | Square the difference in each feature, add the squares, take the square root | P | "square the difference in each feature, add the squares, and take the square root" | |
| K21 | √(4 + 9) = √13 ≈ 3.61 | P | the worked formula for A | The figure "neighbours" shows the result, 3.61, but not the working |
| K22 | A 3.61, B 1.41, C 2.83, D 2.24, E 4.00, F 5.39 | F | neighbours labels | All six checked: correct |
| K23 | B, D and C; triangle, by two votes to one | F | vote caption | |
| K24 | train only adds the samples to a list. predict sorts them by distance, takes k, counts the labels and returns the most common | P | code: "nothing else", "count the labels of the k nearest", "the label with the most votes" | |
| K25 | Each answer compares the new sample with every stored one, so answers get slower as more are stored | P | "so every sample must be kept, and in this plain form an answer takes longer as more samples are stored" | The first half can be inferred from the figure "ways" |
| K26 | Yes: its answers come from labelled examples, not from a rule a person wrote, and it answers samples it has never seen | P | "its answers come from labelled examples, not from a rule a person wrote, and it answers samples it has never seen" | |
| K27 | A training step that shrinks the samples into a model; it learns no parameters | P | "no training step that turns the samples into something smaller"; "learns no parameters at all" | |
| K28 | A setting chosen by a person, not learned from the data. Yes, k is one | P | "a setting chosen by a person, not learned from the data" | |
| K29 | Plain k-NN | P | "is plain k-NN when unlabelled points play no part" | |
| K30 | Both. "Instance-based" says what it keeps; "supervised" says its training samples carry labels | P | "instance-based says what a method keeps, and supervised says that its training samples carry labels" | |
| K31 | It builds a model from the training samples ahead of time, and answers from the model alone | F | ways model-based row; caption "does it in training, by finding a line, and afterwards keeps only the line" | |
| K32 | No | F | ways "keeps only the line"; the answering panel shows only the line and the cross | |
| K33 | It does its work as soon as the training data is there | P | "because it does its work as soon as the training data is there" | |
| K34 | Decision trees, SVMs, regression models, neural networks | P | the list in the "Model-based learning" paragraph | |
| K35 | A learned set of nested yes-or-no questions | P | "(learned sets of nested yes or no questions)" | |
| K36 | The boundary with the widest gap to the nearest samples on each side | P | "look for the boundary with the widest gap to the nearest samples on each side" | |
| K37 | The line or curve between the region labelled as one class and the region labelled as the other | F | boundary: "boundary", "triangle side", "square side" | The term "decision boundary" and the formal definition are in the prose |
| K38 | The triangle side, so it is labelled a triangle | F | boundary caption | |
| K39 | It checks which side of the line the sample is on. It measures no distances and looks at no neighbours | F | ways "checks its side" set against "compares with all" | The prose says the "not" part outright |
| K40 | Yes | F | boundary caption "as the vote did" | |
| K41 | The learning algorithm draws it; nobody draws it by hand. The samples do not come with one | P | "Nobody draws the boundary by hand, and the training samples do not come with one." | |
| K42 | The algorithm fixes the kind of boundary; the samples decide where it goes | P | "The learning algorithm fixes what kind of boundary it can draw, and the training samples decide where that boundary goes." | |
| K43 | Yes | F | shapes caption "they find different boundaries" | |
| K44 | Instance-based is cheap to train because it only stores. Model-based is quick to answer because answering is one check | F (inferred) | ways "only stores" / "checks its side" | Only the prose says it outright: "costs almost nothing to train", "a quick calculation" |
| K45 | Instance-based answers each request with a query over the stored rows. Model-based computes a function from the rows ahead of time and keeps only the function | P | the "In database terms" sentence | |
| K46 | From the code only: lines from the cross to its three nearest samples; a dashed circle halfway between the 3rd and 4th nearest; the diagonal is the boundary | N | The prose never describes them | Only the hidden code or running the demo shows this. The figure "disagree" shows the same diagonal as "the line" |
| K47 | It starts at (4, 4), but only the code says so. It is moved by tapping the plot or dragging the cross | P (the start is N) | "Tap the plot to move the cross, or drag it." | The start is only in hidden code: `q = { x: 4, y: 4 }` |
| K48 | In patches that all touch the line: around the two triangles among the squares, and near both ends of the line | F | disagree caption | |
| K49 | Both triangles are among the three nearest, so the vote says triangle, while the line puts the whole area on the square side | P | "both are among the three nearest, so the vote says triangle, while the line puts the whole area on the square side" | |
| K50 | The square's two triangle neighbours outvote it | P | "because its two triangle neighbours outvote it" | |
| K51 | It depends on whether the pair is a real pattern or an accident of this sample. The training data cannot tell | P | "depends on whether they show a real pattern or an accident of this sample, and the training data alone cannot tell" | |
| K52 | When some samples of one class sit among the other class | P | "When some samples of one class sit among the other's ... no straight line puts every training sample on its correct side" | The mixed caption suggests it, but no figure says that no line can do it |
| K53 | 3 (and 19 on the right side) | F (by counting) | disagree: two triangles lie below the line and one square above it | The marks are not highlighted, so it takes careful counting. The prose says "3 of the 22". Checked: correct |
| K54 | Go round a group, or bend round single samples | F | mixed "goes round a group"; overfit bottom panel | |
| K55 | Adding another feature; tumour size plus the patient's age | P | mixed "add a feature" covers the first half; the prose says "when the patient's age was added to the size of a tumour" | |
| K56 | No, it differs by method | P | "how many training mistakes it accepts, comes with each method in later weeks" | Implied, not said outright |
| K57 | It gets worse on new data | F (one example) | overfit "training 0 wrong, new 2 wrong" | "Usually" comes only from the prose |
| K58 | A model follows its training data so closely that it learns the noise as well as the pattern, and so does worse on new data | P | the definition in the Overfitting section | |
| K59 | The part of the data that does not come from the pattern, such as a wrongly entered label, an unusual case, or a measurement a little off. New data does not repeat it | P | "a label entered wrongly, an unusual case, a measurement that was a little off ... new data does not repeat it" | |
| K60 | Straight: 2 training mistakes, 0 new. Overfitted: 0 training mistakes, 2 new | F | overfit labels | Checked against the drawing: correct |
| K61 | Beside the strays: a new triangle next to the stray square, and a new square next to the stray triangle | F | overfit: dashed "new" marks drawn beside the filled strays | Visible from the positions; only the hidden aria-label puts it in words |
| K62 | The bends go round the strays, so new samples near them fall inside the bends, on the wrong side | F | overfit bottom panel: the new marks sit inside the bends and are filled | The prose adds why: the strays "may have been mistakes" |
| K63 | An overfitted model can score perfectly on its training data | F (inferred) | overfit "training 0 wrong, new 2 wrong" | The prose says it outright |
| K64 | Keep some labelled samples back from training and score the model on them. Much better on training than on held-back samples means overfitting | P | "some labelled samples are kept back from training..."; "much better on its training samples than on the held-back ones" | |
| K65 | A method that returns the expected value for each fixed unit-test input | P | the unit-test sentence | |
| K66 | A few rows fit many rules, and nothing in the rows shows the rule is right for new ones | P | "a few rows fit many rules ... nothing in the rows shows that it is right for new ones" | |
| K67 | It keeps the numbers in the boundary's equation (w1, w2, b). It keeps no labels, no samples and no picture of the boundary | P | "keeps no labels and no picture of its boundary. It keeps the numbers in the boundary's equation." | The figure "ways" ("keeps only the line") gives half |
| K68 | $w_1x_1 + w_2x_2 + b = 0$ | P | the equation | |
| K69 | They set how much each feature counts, and so the slope. They are called weights | P | "set how much each feature counts, and so which way the line slopes" | The figure "params" ("w1: turns") shows the effect |
| K70 | It moves the line without turning it. It is called the bias | P | "The bias $b$ moves the line without turning it." | The figure "params" ("b: moves") shows the effect |
| K71 | The points where the left side equals 0 | F | signs "0 on the line" | |
| K72 | A flat plane | P | "gives a flat plane" | |
| K73 | By the sign of the left side | F | signs "positive: triangle", "negative: square" | |
| K74 | $w_1=-1$, $w_2=1$, $b=1$ | P | "has $w_1 = -1$, $w_2 = 1$ and $b = 1$" | The figure "params" shows "-x1 + x2 + 1" but never says which number is $w_2$ |
| K75 | Positive | F | signs "positive: triangle" | |
| K76 | (4, 4) gives 1, a triangle. C gives −3, a square | F | signs "+1" at the cross, "-3" at (6, 2) | The prose works out both |
| K77 | The numbers a model learns in training. The straight boundary has three | P | "The numbers a model learns in training are its parameters. Here there are three" | |
| K78 | $s = w_1x_1 + w_2x_2 + b$; triangle if $s > 0$, otherwise square | P | `s > 0 ? "triangle" : "square"` | |
| K79 | k-NN keeps a list of every training sample; the model keeps three numbers | P | "keeps a list of every training sample ... This code keeps three numbers." | |
| K80 | More terms, each with a parameter of its own, such as $w_3x_1^2$ | P | "A curve needs more terms in its equation, each with a parameter of its own." | |
| K81 | Many terms, so many parameters | P | "Many bends need many terms, and so many parameters" | |
| K82 | None | P | "learns no parameters at all" | |
| TY1 | Square, by two votes to one | F | the rule in the vote caption | |
| TY2 | Distances: A 6.40, B 4.47, C 1.41, D 3.61, E 1.41, F 2.24. The nearest are C, E, F, so the label is square. The left side is −3, so it is on the square side | P | the distance rule, the coordinates and the answer key | Checked: correct. The brief says "in the table", but the post has no table, only a sentence listing A to F |
| TY3 | Model-based | P | "each answer is a quick calculation with the model" | Can be inferred from the figure "ways" |
| TY4 | Overfitting | F (by analogy) | overfit labels | The prose: "much better on its training samples than on the held-back ones is overfitting" |
| TY5 | w1, w2 and b, plus which sign means which class; no samples | P | the answer key, and "It keeps the numbers in the boundary's equation" | |
| TY6 | The straight boundary labels both new samples correctly | F | overfit figure | |
| X1 | No. It stores the samples and votes | F | ways: the instance-based row has no line, "compares with all"; the model row "finds the line" | The prose: "the stored samples and the voting rule are all it has" |
| X2 | No. This model only checks the sign: +1 is positive, so triangle | P | "it only checks which side of the line the new sample is on"; the code `s > 0` | The post never discusses certainty or margin, but the answer follows from it |
| X3 | Not by itself. The straight line on the six samples also makes no training mistakes. Overfitting shows as a gap between training and held-back scores | P | "much better on its training samples than on the held-back ones is overfitting"; signs caption "all six are on their correct side" | Risk: the figure "overfit" pairs 0 training mistakes with overfitting |
| X4 | No. k is a hyperparameter, and k-NN learns no parameters | P | the hyperparameter sentence; "learns no parameters at all" | |
| X5 | Instance-based (k-NN with k = 5), and supervised because the past emails carry labels | P | "gets its answer from the stored samples most like it"; "supervised says that its training samples carry labels" | |
| X6 | The first phone is instance-based; the second is model-based | F | ways "keeps every sample", "compares with all" against "keeps only the line" | The prose also lists neural networks as model-based |
| X7 | The line moves down and to the right and does not turn. (4, 4) gives −4 + 4 + 3 = 3, so triangle | F (inferred) | params "b: moves" (b from 1 to 4 shifts the line parallel, down and right); signs "positive: triangle" | The prose: "moves the line without turning it" |

## Not answerable

- **K46: what the demo's lines, circle and diagonal show.** The prose says nothing about them. Only the hidden code shows that the lines go from the cross to its three nearest samples, the dashed circle sits halfway between the 3rd and 4th nearest (so it encloses the three that vote), and the dashed diagonal is the boundary. The figure "disagree" covers the diagonal in part.
- **K47 (first half): where the cross starts.** (4, 4) appears only in the hidden code.

These two are also the only gaps I could answer from my own knowledge but not from the post. One smaller gap: X2 is answerable, but the post never discusses how sure a label is near the boundary.

## Number check

**All numbers agree.** What I checked:
- **neighbours:** the six distances are correct, and the points are drawn to scale at 22 px per unit.
- **vote:** the marks sit at their distances (44 px per unit), and the dashed cut falls between C (2.83) and A (3.61).
- **boundary and signs:** the line runs through (1, 0) and (9, 8), which is $x_2 = x_1 - 1$. The values +6, +3, +2, +1, −3, −3, −6 are correct.
- **ways and shapes:** they use the same six points (at 10 and 12 px per unit) and the same line. Both shapes boundaries put all six samples on their own side.
- **params:** the b = 4 line is shifted 3 units at the panel's 8 px per unit. The $w_1 = -2$ line has slope 2.
- **disagree:** the 22 samples match the demo code (12 triangles, 10 squares). I recomputed the shading on a 0.1 grid: 957 computed cells against 971 shaded. The only differences are cells lying exactly on the line, or at exact distance ties, such as the row at $x_2 = 4.85$, where (8, 5.7) and (8, 4) are equally far.
- **Prose and answers:** "3 wrong, 19 right" is correct. √13 ≈ 3.61, −4 + 4 + 1 = 1 and −6 + 2 + 1 = −3 are correct. The six distances in the TY2 answer are correct.
- **overfit:** there are 21 training samples and 2 new ones. The drawing gives exactly "2 wrong / 0 wrong" and "0 wrong / 2 wrong".

**Two text slips:**
- The demo code's comments say "A, B, D in the table" and "C, E, F in the table", but the post has no table. The code is hidden, so only someone who opens it (Edit) sees this.
- "gives both answers for the cross at the top" can be read as the cross being at the top. It means the answers are shown at the top.

## Figures that could mislead

1. **overfit.** The one example pairs "training 0 wrong" with overfitting, so it can be read as a rule (X3). The prose's "usually" and the six-sample figures soften this, but no sentence says that a perfect training score can be fine.
2. **disagree.** The three wrong-side samples are not marked, so K53 depends on careful counting. The shading also looks like one band along the whole line (it breaks only at one-cell gaps), so the caption's "patches" may not match what the eye sees. "Every patch touches the line" is correct.
3. **signs.** The label "0 on the line" floats in the negative (square) region with no pointer. The letters A to F are dropped, so readers must match the values to samples by position.
4. **ways.** The arrows between the panels have no stated meaning. They read as "then" from the column headings.
5. **mixed, "add a feature".** After feature 2 is added, a horizontal line separates the classes, so feature 2 alone does the job. A reader may take it that the new feature replaces the old one.
6. **params.** The panel labels show only the left side ("-x1 + x2 + 1"), with no "= 0", and there are no axes.
7. **Accent colour.** The accent means something different in each figure: where the work is done, the distances, the three nearest, where the answers differ, and the wrong side. Each figure labels its own use, so the risk is low.
