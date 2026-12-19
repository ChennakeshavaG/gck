# Whole-week check: DNN week 2

Checked 2026-12-20 against `transcript.md`, `materials.md` (the module 2 deck, "M page N",
and the notebook), `slides.md`, `topic-map.md` and the five posts in
`src/content/library/ai-ml-course/semester-1/deep-neural-networks/week-02/`. Week 3's six
posts were read as well, for repeats and contradictions across the two weeks. Line numbers
are those of the post files.

Short version: coverage is complete apart from three small gaps. Every `[Q]` is answered or
sent to the week page. The serious findings are two contradictions between week 2 and week
3 (what an activation function is, and which error sign "this subject" uses), one claim in
week 3 that overstates week 2's careful wording, and a set of repeats where week 2 post 03
teaches at length what week 3 now teaches in full.

## 1. Contradictions (most serious first)

### 1.1 Is an activation function always nonlinear? (week 2 post 04 against week 3 post 01)

- W2/04 line 115 defines it: "The **activation function** is a fixed function applied to
  a neuron's weighted sum ... It is **nonlinear**: its graph is not a straight line."
  "What to remember" (line 349) repeats "a fixed nonlinear function".
- W3/01 lines 45 to 47 give the regression neuron the identity $f(z) = z$ as its activation
  function, "also gets the name linear activation".

A reader of both is told that an activation function is nonlinear by definition, then
meets a linear one. Fix: in w2/04, say an activation function is a fixed function applied
to $z$, and that the ones placed between layers must be nonlinear for the stack not to
collapse; add one line that an output neuron for regression uses the identity (link
w3/01).

### 1.2 Which error sign "this subject" uses (week 3 post 02 against week 2 posts 02 and 03)

- W3/02 line 142: "This subject's posts use target minus prediction throughout."
- W2/02 line 36 writes the MSE as $(\hat{y}_i - y_i)^2$; w2/03 lines 403 to 422 work the
  gradient as $\frac{2}{N}\sum(\hat{y}_i - y_i)x_{ij}$ and $2(\hat{y} - y)x$. Week 1 also
  uses $(\hat{y} - y)$, which w3/02's own Test 4 says ("Week 1's chain used the loss
  $E = (\hat{y} - y)^2$").

The week 3 map set the convention "for the whole week", not the subject. Fix: in w3/02
line 142, "This week's posts use target minus prediction; week 1 and week 2 write the loss
with prediction minus target, which gives the same number."

### 1.3 "No loss produces" the perceptron rule (week 3 post 05 against week 2 post 03)

- W2/03 line 440 is careful: the rule "does not come from the derivative of the squared
  error, and through the step it cannot."
- W3/05 line 41 ends "but no loss produces it", and its table (line 49) says the rule is
  "written as a rule that fixes mistakes" against gradient descent's "the slope of a loss".

The w3/05 claim is too strong. The perceptron rule is exactly stochastic (sub)gradient
descent on a different loss, the perceptron criterion $\max(0, -(2t - 1)z)$: when a row is
wrong its gradient is $-(2t - 1)x$, and $2t - 1 = t - \hat{y}$ on a wrong row. This is
standard textbook material (Bishop, section 4.1.7). Fix: in w3/05, "no squared-error loss
produces it", matching w2/03; optionally one sentence that it is gradient descent on the
perceptron criterion, a loss that counts only wrong rows.

### 1.4 What index $i$ means in the perceptron rule (week 2 post 03 against week 3 posts 02 and 05)

- W2/03 lines 67 and 72: $w_i \leftarrow w_i + \eta(y - \hat{y})x_i$, where "$x_i$ is input
  $i$ of that row" (a feature).
- W3/02 lines 14 to 17 quote the same rule from w2/03 as $w + \eta e_i x_i$, where "$x_i$ is
  that example's input" (an example). W3/05 lines 18 and 532 do the same.

Same formula, same link, different meaning of the subscript. Fix: in w3/02 line 17, add
"(week 2 wrote $i$ for the feature; with one feature, $i$ here counts examples)", or quote
the rule with $x^{(i)}$.

### 1.5 $n$ for features and for points inside week 2 (posts 01 and 02)

- W2/01 lines 283 to 286: $n$ is the number of features.
- W2/02 line 39: in the MSE, "$n$ is the number of points". W2/03 then uses $N$ for rows
  (line 403), and week 3 uses $d$ for features and $N$ for examples.

Fix: in w2/02 write the MSE with $N$, as w2/03 does. Optionally one line in w3/01 (line 39
or 74) that week 2 wrote $n$ for the number of features.

### 1.6 Which runs post 03 does (week 2 post 02 against post 03)

W2/02 line 107: the next post "runs that search for AND and OR". W2/03 runs NOT and OR by
hand; AND appears only as Test yourself 3 and in the notebook table. Fix: "runs that search
for NOT and OR".

### 1.7 Which weeks teach backpropagation (week 2 post 05 against week 3 posts 01 and 02)

W2/05 line 65 says "weeks 6 and 7 of this subject work through" backpropagation; w3/01 line
175 and w3/02 line 179 say week 6. Fix: pick one, from the handout; the map's "For the
owner" 6 and the week 2 map say weeks 6 and 7.

## 2. Repeats

The week 2 map's "Shared terms" decides inside week 2. Across the two weeks, the week 2
map (owner note 7) says week 3 teaches gradient descent in full and post 03 stays brief, so
week 3 keeps the full treatment of gradient descent, the bowl and the learning rate, and
week 2 keeps the bias, the perceptron and its rule.

### 2.1 Week 2 post 03 against week 3 posts 02, 04 and 05 (largest overlap)

Post 03's last four sections were planned before week 3 existed. Now each has a fuller
twin in week 3:

| W2/03 section (lines) | Week 3 twin | Keep the full treatment in | Suggested fix for w2/03 |
| --- | --- | --- | --- |
| "Where the input belongs" (401 to 412): the gradient derived by the chain rule | w3/02, the whole post | w3/02 | Keep the result in one line and the sentence "a plus sign and an $x_j$ belong next to the error"; drop the two-line derivation, link w3/02 (already linked at line 412) |
| "One step both ways" (414 to 436): $x = 2$, $y = 5$, $w = 1$, $b = 0$ | w3/02 lines 106 to 113 and 136; w3/04 lines 104 to 128 and its `step` figure | w3/04 for the step itself | Keep in w2/03: the two-row table and the `fix` figure, because they show the board's sign makes the error grow (owner decision 1 in the map). This is a deliberate, linked repeat; no change needed beyond keeping it short |
| "Why the perceptron rule is not gradient descent" (438 to 447), with the `stepslope` figure | w3/05 "What really differs" (22 to 54), with the `outputs` figure and a comparison table; w3/01 line 57 also says it | w3/05 | Cut to two or three sentences (step slope 0, no target for a hidden neuron, week 4 uses the sigmoid) and the existing link to w3/05; drop `stepslope`, since w2/02's `step` figure already shows the flat step and w3/05 draws it beside the identity |
| "Down the bowl" (449 to 456), with the `rates` figure (three learning rates) | w3/04 "The loss is a bowl" and "The learning rate sets the size of each step", with its own `rates` figure (four rates) | w3/04 | Keep the paragraph (it carries the lecture's 02:04:44 to 02:07:52 content, and the map assigned it here) but drop the `rates` figure and point to w3/04's. Note: the approved week 2 map asked for this figure, so this is the owner's call |

The same algebra also appears twice in different dress: w2/03 lines 85 to 91 show
$z_{\text{new}} = z + d(x_1^2 + \dots + x_n^2 + 1)$ for the perceptron, and w3/04 lines 132
to 142 show $\hat{y}_{\text{new}} = \hat{y} + \eta e(x^2 + 1)$ for the linear neuron. Both
belong where they are; a one-line cross-link from w3/04 to w2/03's "Why the change goes the
right way" would show the reader it is the same step.

### 2.2 The bias as an intercept: week 2 post 01 against week 3 post 01 ("A neuron with one input is a line")

- W2/01 "The bias: a line that need not pass through the origin" (lines 83 to 271) is the
  full treatment: the `fans` figure of $y = mx$ against $y = mx + c$, the live demo with
  "bias: off", the bias as the intercept, and the two kept questions. The map's Shared
  terms give "bias as the intercept of the neuron's equation" to w2/01.
- W3/01 lines 61 to 70 explain it again with its own `oneinput` figure (grey lines with the
  same $b$ and other weights): weight as slope, bias as intercept, $w$ turns the line, $b$
  lifts it. It links the ML post, not w2/01.
- W3/02 lines 155 to 164 draw the idea a third time, in the `move` figure (tilt against
  lift).

No contradiction between them: all three say the weight turns the line and the bias moves
it without turning it. W2/01 should keep the full treatment. Fix: cut w3/01's section to two
sentences ($\hat{y} = wx + b$ is $y = mx + c$, with $w$ the slope and $b$ the intercept),
link w2/01's bias section, and drop `oneinput` (keep the $\theta$ against $w$ paragraph,
which is new). W3/02's `move` figure can stay, since it shows what one update does, but it
should link w2/01's demo rather than w3/01's figure.

### 2.3 The bias as $w_0$ on $x_0 = 1$ (week 2 posts 01 and 03, week 3 post 01)

- W2/01 lines 288 and Test 6 (line 347), w2/03 "The bias as one more weight" (lines 39 to
  52, figure `neuron0`), w3/01 lines 39 to 45 and 130 to 136.
- The week 2 map gives it to w2/03 (as a reminder of week 1 post 05); the week 3 map gives
  it to w3/01. Both maps were drafted in parallel.

Keep it in w2/03, which comes first. Fix: w3/01 line 45 links w2/03 (as well as week 1 post
05). W2/01's short paragraph at line 288 is fine as a forward note.

### 2.4 Epoch (week 2 post 03 against week 3 posts 04 and 05)

- W2/03 line 63 defines **epoch** (the week 2 map gives it to post 03).
- W3/05 line 172 defines **epoch** again in bold; w3/04 line 93 says w3/05 "explains
  epochs". The week 3 map also gives "epoch" to its post 05.

Keep the definition in w2/03. Fix: w3/05 drops the bold and links w2/03 for the term,
keeping its new part (one update per epoch in batch descent, one per row for the
perceptron and LMS rules); w3/04 line 93 links w2/03.

### 2.5 Small repeats inside week 2

- **Logic gate, truth table, decision boundary re-bolded.** W2/02 defines them (lines 76,
  126). W2/03 line 11 bolds **logic gate** and **truth table** again (while saying they
  were introduced earlier), and line 29 bolds **decision boundary**. Keep in w2/02; un-bold
  in w2/03.
- **Linearly separable re-bolded.** W2/04 line 18 owns it. W2/05 line 31 bolds it again.
  Un-bold in w2/05.
- **Scaling every weight by a positive number.** W2/02 line 105 explains it with
  $w = 10$, $b = -15$ and Test 3; w2/03 line 31 explains it again before adding the new
  $-1$ flip. Keep it in w2/02; in w2/03 say "as in the perceptron post" and keep only the
  flip.
- Applications (stock price, image class) appear in w2/02 line 420 and w2/05 line 324. Both
  are one line; no change needed.

## 3. Coverage

Walked from 00:00:08 to 02:10:05.

| Stretch | Holds | Where |
| --- | --- | --- |
| 00:00:16 to 00:02:00 | recap of week 1 | w2/01 opening |
| 00:03:16 to 00:10:10 | lecturer advice, how to study, ML with DL, handout | week page (map) |
| 00:10:42 | ML against DL restated; traditional programming against ML | w2/01 opening, **in part** (see gap 1) |
| 00:11:46 to 00:17:59 | perceptron named, biological neuron, hot object, synapses, blocks, counts, reflexes | w2/01 "The biological neuron" |
| 00:17:59 to 00:21:10 | four abilities, why "neural network", nodes in tandem | w2/01 "What a computing copy has to do" |
| 00:22:08 to 00:25:12 | artificial neuron mapped on the biological one, intermediate layers | w2/01 "The artificial neuron" |
| 00:25:12 to 00:26:16 | weights | w2/01 "Weights" |
| 00:26:16 to 00:39:08 | the bias through two lines, both questions | w2/01 bias section |
| 00:39:49 to 00:40:54 | general form, parameters | w2/01 "The general form" |
| 00:42:00 to 00:51:24 | records as points, six lines, MSE, objective of training | w2/02 first two sections |
| 00:51:24 to 01:02:54 | perceptron, step rule, AND by hand, boundary | w2/02 |
| 01:03:58 to 01:08:54 | questions on the AND working | w2/02 lines 87 to 109 |
| 01:08:56 to 01:09:44 | OR left as an exercise | w2/03 first section |
| 01:09:44 to 01:13:05 | one line enough; XOR | w2/04 |
| 01:14:06 to 01:18:14 | stacking linear layers stays linear | w2/04 |
| 01:19:18 to 01:22:28 | activation function, sigmoid, tanh, ReLU | w2/04 |
| 01:23:31 | pace check | week page (map) |
| 01:23:31 to 01:30:59 | the objection; projecting to a higher dimension; "hope"; curved boundaries | w2/05 |
| 01:31:24 to 01:36:09 | non-linear to linear exchange; parametric and non-parametric | w2/05 |
| 01:36:40 to 01:44:13 | regression against classification, price threshold, "premium" | w2/02 "A threshold turns a number into a class" |
| 01:44:39 to 01:46:50 | why networks: many features, images | w2/05 "When a network is worth it" |
| 01:46:54 to 01:48:57 | deck recap, comparison table, parallel computation | w2/01 "Many neurons at once" |
| 01:48:57 to 01:50:01 | hidden layers $H_1 = f(x)$ | w2/05 line 270 |
| 01:50:01 to 01:51:03 | applications | w2/02 line 420 |
| 01:51:03 | connectionist model | w2/01 last section |
| 01:52:04 to 01:55:16 | deck weights, $w_0$ against $b$, OR mirror, NOT, $h$ = $z$ | w2/02 line 105, w2/03 |
| 01:55:16 to 01:58:27 | XOR, separable data, "projected back" | w2/04, w2/05 (corrected) |
| 01:58:27 to 01:59:29 | what has to be learned, target $t$ | w2/02 "The four parts" |
| 01:59:29 to 02:04:44 | update rule on the board | w2/03 (corrected) |
| 02:04:44 to 02:07:52 | gradient descent down a bowl, learning rate | w2/03 "Down the bowl" |
| 02:07:52 to 02:08:53 | loss written out; every derivative computable | w2/03 line 403 |
| 02:08:53 to 02:10:05 | next class, annotations, notes question | week page (map) |

Gaps, all small:

1. **00:10:42, traditional programming against ML.** "In traditional programming the system
   is given the input and the rules and produces the output; in machine learning it is
   given the outputs and learns the mapping." W2/01's opening restates ML against DL but
   not this. Fix: one clause in w2/01's opening, linking
   `introduction-to-machine-learning/week-01/01-what-machine-learning-is` ("Writing the
   rules, or learning them").
2. **M page 5** ("Humans learn through association"), assigned to w2/01 by the map, is not
   in the post. Fix: one sentence before "The biological neuron", or record it as left out.
3. **M page 13, last row** (biological: fault tolerant; artificial: deterministic behaviour)
   is missing from w2/01's comparison table (lines 309 to 315). Fix: add the row.

Not gaps, but changes from the map or the lecture that the owner may want to know about:

- W2/01 maps the weights to the synapse strengths (lines 44 and 58). The lecture (00:23:08)
  and the map's heading 4 likened the activation function to the synapse. The post's
  version is the usual one and reads better; it is a departure from the approved map.
- W2/01 line 294 says a face is recognised in about 0.1 s, so about a hundred serial steps.
  The deck (M page 6) and the map say 1 s, which does not give 100 steps. The post's 0.1 s
  matches the usual source of this argument and makes the arithmetic work; the map's figure
  was not used.
- W2/01 does not keep the instructor's answer at 00:36:15 ("x = 0 means the features carry
  nothing"). The post gives a better answer instead (the general form contains the special
  one; the bias moves every prediction). This follows the skill's rule for a weak answer.

Deck pages assigned to this week (5 to 8, 10 to 13, 15 to 17, 19, 20, 22, 23, 25 to 31, 33
to 39, 41 to 43, 45 to 48, 50 to 52) are otherwise all in a post: the NOT run (35 to 39) in
w2/03, practice problems (51) as the NAND, NOR and OR work in w2/03, M page 52's Minsky and
Papert in w2/04, M page 15's "approximating complex functions" as the universal
approximation paragraph in w2/05.

## 4. Questions

Every `[Q]` and every `[Instructor asks]` is covered:

- Post 01: 00:21:10 (no reply in class), 00:27:28 with 00:28:43 (the prompt before the
  `fans` figure), 00:34:23 and 00:34:39 (line 267), 00:35:52 to 00:39:08 (lines 269 to 271).
- Post 02: 00:45:13 (prompt before `candidates`), 00:50:15 (a "yes", nothing to answer),
  01:03:58 (line 87), 01:05:23 and 01:05:28 (lines 87 and 107), 01:06:51 (line 103),
  01:07:52 and 01:08:10 (line 109), 01:36:40 with the 01:42:03 suggestion (lines 416 to
  420).
- Post 03: 01:08:56 with 01:09:39 (line 11 prompt, line 13 answer).
- Post 04: 01:10:59 with 01:11:13 (prompt before the XOR table), 01:12:21 with 01:13:04
  (prompt before the `xor` figure), 01:17:13 (prompt before the substitution).
- Post 05: 01:31:24 to 01:33:43 ("Turning nonlinear data into linear data" and the next
  section), 01:44:39 ("When a network is worth it").
- Week page (map): 00:05:32, 00:10:10, 01:23:31, 02:09:34. The week page is still a stub,
  as expected at this step.

## 5. Links

Inside week 2, one place names another week 2 post in plain words without a link:

- W2/01 line 56: "The simplest neuron of this kind is called the **perceptron**, and it is
  the subject of the next post." Fix: link "the next post" to
  `02-the-perceptron-a-neuron-that-draws-a-line` (it is linked later, at line 290, but not
  here).

From week 3 to week 2 (outside this brief's strict scope, found while reading):

- W3/02 line 19, "Week 2 reached the same gradient in one line": no link, and w2/03 does it
  in two lines. Fix: "Week 2 reached the same gradient in two lines" with a link to w2/03's
  "Where the input belongs".
- W3/02 line 136, "week 2 and post 05 explain the difference": link "week 2" to w2/03's
  "Why the perceptron rule is not gradient descent".
- W3/02 line 181, "the perceptron rule of week 2": link w2/03.
- W3/05 line 7, "the perceptron's rule from week 2": link w2/03 (the post links it only
  further down).
- W3/01 lines 61 to 70: the bias as intercept, with no link to w2/01 (see 2.2).
- W3/02 line 11 and w3/04 line 106 use the link text "How a perceptron learns"; the post's
  title is "Logic gates, and how a perceptron learns its weights".
