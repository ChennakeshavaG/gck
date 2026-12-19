# Check: 04-how-a-model-learns-from-its-error.md

Post: `src/content/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error.md`
Checked 2026-12-19 against topic-map.md (section 04), transcript.md (01:26:54 to 01:47:43,
01:55:49 to 01:58:30, 02:01:28 to 02:05:21, 02:13:16 to 02:16:24) and slides 28, 31 to 36.
Prose by figure-check: 3,432 words, of which about 630 are "What to remember" and "Test
yourself". 7 figures, no demo.

## Numbers redone

All correct unless marked.

| Where | Claim | Redone |
| --- | --- | --- |
| L95 to 98, figure mse | squares 0.04, 0.01, 0.09; MSE 0.14 / 3 = 0.047 | 0.046667, rounds to 0.047. Correct |
| L103 | "$\sqrt{0.047} \approx 0.216$" | $\sqrt{0.14/3} = 0.21602$, correct. But $\sqrt{0.047}$ as written is 0.2168, which rounds to 0.217. See A5 |
| figure mse | squares 40, 20, 60 units for errors 0.2, 0.1, 0.3; mean square side 43.2 | 200 units per unit of error; $0.21602 \times 200 = 43.2$. Correct; areas match the prose |
| L166 | $-\ln 0.9 = 0.105$, $-\ln 0.8 = 0.223$, mean 0.164 | 0.10536, 0.22314, mean 0.16425. Correct |
| L168 | $-\ln 0.1 = 2.303$, "about 22 times" | 2.30259; 2.303 / 0.105 = 21.9. Correct |
| figure bce | marks at ($\hat y$ 0.9, 0.11), (0.2 on the no curve, 0.22), (0.1, 2.30) | x scale 240 per unit from 44, y scale 52 per unit from 188: points at (260, 182.5), (92, 176.4), (68, 68.3) all match. Spot checks of both curves (for example $\hat y = 0.367$: loss 1.003, y = 135.8) match $-\ln$ |
| figure holdout | 1200 and 1500 on a scale, gap 300 | 48 units per 100 rupees; 88 and 232 are 144 apart = 300. Correct |
| Q1 | errors 1, 0, $-2$; MSE 1.667; RMSE 1.291 | 5 / 3 = 1.6667; $\sqrt{1.6667} = 1.29099$. Correct |
| Q2 | 2.303 and 0.693; BCE 1.498 | (2.30259 + 0.69315) / 2 = 1.49787. Correct |
| L43 with L54 | the equation $\hat y = 2x_1 + 3x_2 + 1$ is what predicted 1200 for Jadavpur | Jadavpur's size is 1100, so $3x_2$ alone is 3300: the equation cannot give 1200 for any locality value at or above $-1050$. See A2 |

## A. Facts

1. **L116 (and L57, L43 to L47): the held-back row is used for training.** L43 to L47 and
   Q4's answer say the held-back Jadavpur row is the honest test, "a test the code was not
   written from". L116 then moves the parameters to raise the Jadavpur prediction and checks
   it again "until it comes close to 1500", and L57 says "after the error of 300, training
   changes 2, 3 and 1". Tuning on the test row's error makes it training data, so it is no
   longer a test. The lecture did this (01:36:05 to 01:39:17), but the post must be right.
   Fix: say the updates are driven by the error on the training rows, and the held-back row
   is scored once at the end; or say plainly that using the 300 to tune makes Jadavpur part
   of training, and a fresh row is then needed to test.
2. **L54 with L43: the example equation cannot give the prediction.** With size 1100,
   $2x_1 + 3x_2 + 1$ is above 3300 for any sensible locality number, not 1200. A reader who
   substitutes (and this reader will) finds the numbers do not agree. Fix: say "an equation
   of this form, for example" and that its numbers are only for illustration, or choose
   coefficients that give 1200 (for instance with size in hundreds of square feet and a
   stated locality code).
3. **L74 and Q3(c) answer: the fix for a curve.** The post says that when no straight line
   fits, "the fix is a different algorithm with a different form", and links to the ML
   section "A straight line is not always the right shape". That linked section fixes it
   by adding terms ($\theta_2 x^2$, polynomial regression), which it says "is fitted in the
   same way as a straight line": a different form, the same algorithm. Fix: "the fix is a
   different form: more terms, such as $x^2$, or a different algorithm", and the same in
   the Q3(c) answer.
4. **L57: "The form is linear because each feature appears only to the power one."** True
   of this equation, but it also needs no products of features, and the "linear" in linear
   regression means linear in the parameters (polynomial regression above is still linear
   regression). Fix: "linear because it is a sum of features each times a number, with no
   powers or products of features."
5. **L103: $\sqrt{0.047} \approx 0.216$.** Written this way it is 0.217. Fix: write
   $\sqrt{0.14 / 3} \approx 0.216$.
6. **L174: "how the functions of a network's hidden layers ... get changed. Gradient descent
   changes them too".** This contradicts the post's own point that the form stays and only
   the numbers change. Fix: "how the weights inside $f_1$ and the other hidden-layer
   functions get changed".
7. **L176: "a bias ... for each node".** Input nodes have no bias. Fix: "for each node
   after the input layer".
8. **L147 and L174, minor: "gradient descent, through backpropagation".** Backpropagation
   works out how much each weight contributed to the error (its gradient); gradient descent
   then makes the update. "Each layer's numbers are corrected on the way" blurs the two.
   Post 05 teaches this, so one clause is enough. Fix: "backpropagation works out each
   weight's share of the output error, and gradient descent uses it to change the weight."

Checked and correct: the BCE formula with its minus sign (slide 32 lost it), the role of the
minus sign (L159), dropping one term per row (L157), MSE without a root (the lecture once
said "root over"), $\frac{1}{2n}$ giving the same minimiser (L103), flipping the sign of a
higher-is-better score (slide 32), $\hat y = f(x)$ against the board's $f(x_i, y_i)$ (L45),
the $x_0 = 1$ bias trick (L176), and the loop figure against slide 35 (the post's order,
check before update, follows the transcript at 02:15:22 and is sound).

## B. Missing

All eight kept questions for this post (01:28:41, 01:55:49, 02:01:28, 02:02:06, 02:02:43,
02:03:19, 02:03:56, 02:04:41) are answered, woven into the text. The topic map's additions
(finished MSE, a BCE example, the note on $f(x)$, the corrected BCE sign, no root in MSE)
are all present. Small gaps:

1. **Why not MSE for yes or no (L151).** The post says MSE suits numbers and BCE suits yes or
   no, but gives the reason only indirectly at L168. This reader asks "why". Fix: one
   sentence: with labels 0 and 1, the squared error of a row can never exceed 1, so a
   confident wrong answer costs at most 1, while BCE grows without limit.
2. **Slide 32's first line, "learning means improving at some task over time",** is absent.
   Minor; one clause in L109 would carry it.

## C. Order of terms

1. **$n$ means two things.** L30 and L72 use $n$ for the number of features ($n = 2$,
   $\theta_1$ to $\theta_n$). L103 says $J$ "divides by $2n$", where $n$ is the number of rows
   (as in the ML posts). Post 03 also counts features with $d$, not $n$. Fix at L103:
   "divides by twice the number of rows, $2N$".
2. **L147, the table:** "gradient descent" and "backpropagation" appear before their
   reminders at L172 and L174. Gradient descent is linked in L7, so only backpropagation is
   new. Fix: move the table below L176, or add "(below)" after backpropagation.
3. **L30 and L34: $x^{(i)}$ with $y_i$.** The row number is a superscript on $x$ and a
   subscript on $y$, and $x^{(i)}$ is never used again after L34. The ML posts write
   $y^{(i)}$. Fix: drop $x^{(i)}$ and say "the features of row $i$ with its label $y_i$".

## D. The reader

1. **The two mistakes in A1 and A2 are what would lose this reader most:** both are places
   where someone who checks the numbers or the logic finds the post contradicting itself.
2. **L174: "This also says how ..." starts with a vague "This"** that points at nothing
   clear, then asks about $h_1 = f_1(x)$, which comes from post 01 with no reminder here.
   Fix: "In a network, the weights inside each hidden layer's function ($h_1 = f_1(x)$ and
   so on, from post 01) are changed by the same algorithm."
3. **Analogies: four in the post** (test the code was not written from, L47; two teachers'
   styles, L72; Java configuration, L76; the letter A, L120). The Java one is the best fit
   for this reader. The teachers' styles sentence adds nothing the Java one does not, and
   can go. The letter A is from the topic map, so keep it.

### What could be shortened without losing a fact

The owner wants about 2,000 to 2,500 words. These cuts save roughly 650 to 750 words and
lose nothing:

- **L16 to L18 (about 90 words):** repeat the pipeline caption. Keep one sentence ("the
  learning stage is called training") and the arrow meaning.
- **L30 (about 50 words):** cut the $x^{(i)}$ sentence (C3). Better: put the notation on the
  table as a small labelled figure ($x_1$, $x_2$, $y_1$ to $y_3$, $\hat y$ for the new row),
  which turns a dense paragraph into a picture.
- **L32 and L34 (about 90 words):** encoding and supervised learning are both taught in post
  03 (its L50 says the same about encoding locality). One sentence with two links.
- **L64 (about 40 words):** the first two sentences restate the family caption.
- **L72 (about 30 words):** cut the two teachers analogy.
- **L95 to L98 (about 30 words):** the displayed sum 0.04 + 0.01 + 0.09 over 3 repeats the
  mse figure exactly. Keep the figure, drop the formula and its lead-in.
- **L116 (about 40 words):** the first sentence repeats the loop caption.
- **L118 (about 20 words):** the batch and mini-batch sentence is a side note already
  linked from the ML posts.
- **L124 to L129 with L142 to L147 (about 60 words):** the numbered list of four parts and
  the table say the same thing. Put each part's one-line definition in the table's first
  column and drop the list. The pipeline figure at the top already shows three of the four
  parts (it is slide 28's picture); a one-line pointer back to it would tie the two
  together.
- **L172 to L176 (about 120 words):** backpropagation, weights, biases and the $x_0 = 1$
  trick are all taught in post 05 (its "One neuron" section has the same $h_\theta$
  renaming and the same bias trick). Keep two sentences: gradient descent is the usual
  algorithm (link), and in a network the parameters are called weights and biases and are
  changed through backpropagation (link to 05).
- **"What to remember" (about 150 words):** seven bullets; the first and fifth restate the
  pipeline and loop captions and could each be half as long.

Keep "Test yourself" at full strength (the visuals skill asks for this), but fix Q6 (G4).

## E. Site rules

1. **L183: a tall formula inside a sentence.** $\frac{1}{N}\sum(\hat{y}_i - y_i)^2$ in a list
   item is a fraction with a sum. Fix: write it in words ("the mean of the squared errors")
   or put it in its own `$$` block.
2. Otherwise clean: three front matter fields; no lecture, instructor, slide or exam
   mentions; no names of people (Dum Dum, Garia, Jadavpur are places; Alexa and Hey Siri
   are products); every link resolves to an existing file; no `text` block; no colour or
   font size written in a figure (only tokens, opacities and geometry).

## G. Visuals

1. **Two sections open with no visual** (figure-check): "The example: price per square
   foot" has a table, which is right for the data, but the notation paragraph L30 under it
   would teach faster as labels on that table (see D). "The learning algorithm and the
   parameters" has none; shortened as in D it needs none.
2. **The mse figure and the formula at L98 carry the same thing twice** (see D). The
   figure is the better carrier: keep it.
3. **holdout:** seven full-contrast labels (figure-check). Only "1. train", "2. predict",
   "3. compare", "ŷ = 1200" and "300 too low" carry the point; the Dum Dum and Garia rows
   can be `fig-note` inside their tinted box. Labels "learning algorithm" (pipeline) and
   "loss small enough?" (loop) are 18 characters, two over the aim; both fit their boxes
   (about 119 units in boxes of 136 and 160), so this is a note, not a fault.
4. **Q6 and its answer say the loop has "five boxes"; the figure has six** (design, predict,
   measure, check, update, stop). Fix: "its six boxes".
5. **bce labels round to two places (0.11, 0.22, 2.30) while the prose gives three (0.105,
   0.223, 2.303).** Not wrong; using the same numbers in both would let the reader match
   them at once.
6. All seven figures are 300 wide, so labels are 11.2 px at 375 and 9.2 px at 320, as the
   skill expects. Coordinates checked by hand for holdout, family (no circle overlaps,
   everything inside its panel), mse, loop, wake and bce: nothing outside the viewBox, no
   label on a line. I did not render the page.

## F. Overlap

1. **With post 05:** L172 to L176 repeat post 05's definitions of weight and bias, the
   $x_0 = 1$ bias trick and the $h_\theta$ renaming (post 05, "One neuron", its L70 to L78),
   and preview backpropagation. Cut as in D.
2. **With post 03:** L28 to L34 repeat features, labels, supervised pairs and encoding
   locality (post 03, "Features and the target", its L50). Cut to one sentence with links.
   Post 03 counts features with $d$, this post with $n$ (C1); pick one across the week.

## Unsure

- Whether the owner wants A1 fixed in the text or kept as the lecture told it with a
  correcting sentence. Either way the post must not call Jadavpur both the test and the
  thing being tuned on.
- Whether "taught in full later in this subject" (L168) counts as course plan talk under
  the site rules. I judged it fine.
- I did not render the figures in a browser, so collisions under real font metrics were
  judged from coordinates only.
