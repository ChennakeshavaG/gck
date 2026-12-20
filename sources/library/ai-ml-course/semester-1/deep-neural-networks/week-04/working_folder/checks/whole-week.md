# Whole-week check: Deep Neural Networks, week 4

Checked 2026-12-20 against `transcript.md`, `slides.md` (M pages 4 to 43), `topic-map.md`,
the six posts in `src/content/library/.../deep-neural-networks/week-04/`, and, for repeats
and contradictions across weeks, the posts of weeks 3 and 5. Figures were read by their
captions and the text around them; the SVG code was not read line by line.

The numbers that carry the week were recomputed and all match the posts: the three-patient
step (cost 0.1394 to 209.2, new weights 5.0016, 0.0477, 0.1793), the SGD steps (cost 0.693,
0.919, 0.836; epoch 1 ends at 0.969; epochs 5, 11, 50 as tabled; batch after 50 epochs
$[-2.544, 1.180]$, cost 0.314), and the BCE bowl with the bias at $-5$ (lowest near 2.135,
cost 0.174; 0.877, 0.181, 0.365 at weights 1, 2, 3).

## Findings, most serious first

1. **Contradiction with week 3 (post 05).** Post 05, "Three kinds, one difference", says
   "Everything so far in this subject was batch." Week 3 post 05 ("Epochs: one pass over
   the data") shows the perceptron and LMS rules updating after every row, 313 updates per
   epoch; week 3 post 02 derives the rule from one example's loss $L_i$; week 2's
   perceptron updates per example. Fix: "Every worked gradient descent run so far (week 3
   and post 01) was batch; the perceptron rule of week 2 already updated after each
   example, as SGD does."
2. **Contradiction, week 5 against week 4 (convexity).** Week 5 post 07 says each loss is
   "a single bowl in the weights of these one-layer models, so any start reaches the same
   bottom". Week 4 post 04 ("One bowl in the weights", last paragraph) and post 05 show that
   on data that can be split perfectly there is no lowest point and the weights grow
   without end. Fix in week 5 post 07: "no false bottom; on data that can be split
   perfectly the bottom lies at infinity (week 4 post 05)". Also week 5 post 03, "Why this
   loss": "there are no smaller dips ... as binary cross-entropy has for one neuron" can be
   read as saying BCE has smaller dips. Fix: "just as binary cross-entropy has none for one
   neuron".
3. **Repeat inside week 4: perfect separation.** Post 04 ("One bowl in the weights", last
   paragraph) and post 05 ("Checking progress after two steps", last paragraph) each explain
   at length that separable data makes the weights grow and training is stopped early. The
   map gives this to post 05. Fix: cut post 04's paragraph to one sentence with the link.
4. **Symbols: example index.** Post 04 writes examples with subscripts ($x_i$, $y_i$,
   $\hat{y}_i = \sigma(w^\top x_i)$, $x_{ij}$) and features with subscripts too ($x_j$), in
   the same post. Post 02 and week 3 use a superscript for the example and a subscript for
   the feature, $x_j^{(i)}$, and week 3 post 02 says that notation takes over. Post 05 also
   uses subscripts for students ($x_i$, $x_k$). Fix: in post 04 write $x^{(i)}$, $y^{(i)}$,
   $x_j^{(i)}$ (post 05 can keep $x_i$, $x_k$ with one line saying $i$ and $k$ number
   students).
5. **Symbols: the sign of the error, $\hat{y} - y$ against $y - \hat{y}$.** Week 3 defines
   $e = y - \hat{y}$. Week 4 uses $\hat{y} - y$ throughout, and week 5 keeps it. Post 01
   bridges this at first use (with the link to week 3 post 02's "The same rule with the
   error the other way round"), and post 04 Test yourself 6 shows the two agree. Post 05
   introduces $e = \hat{y} - y$ in its Java loop and step 1 without a word, and only says
   "week 3 wrote the error as $y - \hat{y}$" near the end, in the computational graph
   section. Fix: move that clause to post 05's first use of $e$.
6. **Symbols: $\alpha$ against $\eta$.** Post 01 uses $\alpha$ (the problem's symbol) and
   says it is week 3's $\eta$; posts 04 and 05, week 3 and week 5 use $\eta$. Not wrong,
   only the one place in the subject's own posts with $\alpha$. Fix (owner's call): keep
   the bridge as it is, or write $\eta$ in post 01 and mention $\alpha$ once.
7. **Symbols: $m$ against $N$.** Post 01 counts rows with $m$ (from the problem's
   $\frac{1}{2m}$); posts 02 to 06, week 3 and week 5 use $N$. Fix: write $N$ in post 01, or
   add "$m$, the $N$ of the other posts".
8. **Repeat, week 5 post 07 against week 4 post 05: the three kinds of gradient descent.**
   Week 5 post 07's comparison table (smooth or noisy path, memory, online learning) and its
   sentence on SGD's noise escaping small dips "and not the one-bowl models of this module"
   repeat week 4 post 05's table and its paragraph "Escaping a narrow dip does not apply to
   this neuron". Full treatment: week 4 post 05 (taught in the week 4 lecture; the week 5
   map also says "link post 04"). Fix: week 5 keeps its compact table (M page 96 is in its
   lecture) but drops the repeated sentence and links week 4 post 05.
9. **Data leakage is named in one place only.** Week 4 post 06 defines it (map: shared term,
   post 06). Week 3 post 06 (scaler fitted on training rows, "would let test data shape the
   model") and week 5 post 07 Part A (`fit_transform` then `transform`, "nothing about the
   test rows shapes the model") explain the same thing without the term or a link. The week
   5 map asks for "the test rows must not leak into training". Fix: in both, name data
   leakage and link week 4 post 06, section "Data leakage".
10. **Coverage gap, small (post 05).** 01:35:31: with well-chosen starting weights SGD may
    get near the minimum in fewer iterations. Not in post 05. Fix: one clause in "Why batch
    is slow and SGD is noisy", or leave out as a minor aside.
11. **Coverage gap, small (post 01).** 00:00:46: why this problem was brought: week 3's hand
    example had one row, so dividing by $m$ never showed. Post 01 opens with the library
    point only. Week 3 post 04 ("More than one row: where 1/N comes from") now teaches the
    $1/N$, so this is low. Fix: half a sentence in post 01's opening, with that link.
12. **Repeat, week 5 post 03 against week 4 post 04: building BCE.** Week 5's "The binary
    loss, rebuilt from its idea" lists the same five parts as week 4's "Building the formula
    from two penalties", and week 5's maximum likelihood paragraph parallels week 4's aside.
    Both link back. Full treatment: week 4 post 04. Fix (optional): shorten week 5's list to
    two lines, since it only sets up the categorical form.
13. **Repeat, week 4 post 01 against week 3 post 03.** Both work a batch step by hand in
    matrix form, $X^T(Xw - y)/N$, with forward and backward panels (three houses; three
    patients). This is the main session's decision (post 01 short, cost check added), and
    post 01 links week 3. Full method: week 3 post 03. No change needed.
14. **Links inside week 4.** No post names another week 4 post in plain words without a
    link. One small case: post 04, Test yourself 5, "In the four-student example" has no
    link (the body links post 05 several times). Fix (optional): link it.
15. **Links into week 4 from week 3 (outside this check's scope, now possible).** Week 3
    post 03, "The batch algorithm": "stochastic and mini-batch gradient descent, which come
    in week 4" links only the ML post; add week 4 post 05. Week 3 post 04, end of "More than
    one row": "week 4 of this subject returns to it" has no link; add week 4 post 01.

## 1. Coverage

Every stretch of the transcript is in a post or sent to the week page by the map, except
items 10 and 11 above.

| Time | What | Where |
| --- | --- | --- |
| 00:00:03 to 00:00:46 | recording, late joiner | week page (map) |
| 00:00:46 to 00:11:03 | three-patient batch step, epochs | post 01 (motivation partly missing: item 11) |
| 00:10:01 | can come in the exam | week page (map) |
| 00:11:03 to 00:19:26 | continuous vs discrete, $f: \mathbb{R}^d \to \{1..K\}$, CGPA, threshold 2.5, M pages 4 and 5 | post 02 |
| 00:19:26 to 00:24:39 | binary, multi-class, multi-label, class labels, M page 6 | post 02 |
| 00:24:39 to 00:27:47 | 0.5 rule, probabilities, decision boundary, linear regression's range, M pages 8 to 10 | post 02 |
| 00:27:47 to 00:44:05 | sigmoid, logits, matrix form, derivative, minus sign, worked logits, M pages 12 to 14, 17 | post 03 |
| 00:44:28 to 00:57:50 | why training is needed, properties, label tables, single neuron, M pages 14, 16, 18 to 20 | post 03 |
| 00:57:50 to 01:18:49 | loss per problem, BCE terms, pass example, why not MSE, penalties, average, bowl, update, M pages 21 to 24 | post 04 |
| 01:19:51 to 01:20:10 | class check, listen again | week page (map) |
| 01:21:16 to 01:37:36 | three kinds, million records, batch sizes, paths, M pages 24, 25, 27 to 29 | post 05 (item 10) |
| 01:37:36 | PDF cleaner than PPT | week page (map) |
| 01:37:36 to 01:46:50 | four-student SGD example, M pages 31 to 36 | post 05 |
| 01:46:50 to 02:03:03 | metrics, ten points, matrix, P, R, F1, trade-off, three cases, M pages 38 to 43 | post 06 |
| 02:03:03 to 02:05:17 | plan to the mid-sem, early end | week page (map) |
| 02:05:17 to 02:06:03 | data leakage | post 06 |
| 02:06:03 to 02:07:33 | what to read before week 5 | week page (map) |

Deck pages: M pages 4 to 6, 8 to 10, 12 to 14, 16 to 29, 31 to 36, 38 to 43 are all
covered. M page 38's data split is left out by the owner's decision (map, For the owner 7);
week 3 post 06 already gives the 90 to 99 percent split. M page 24's "redundant
computations when examples are similar" and M page 25's "noise helps escape local minima"
are in post 05. The week page (`index.md`) is still a stub; it is written after this check.
It should also carry 02:05:27's list of what the next class takes up (validation and test
sets, regularization, the train/test split), which no post holds.

## 2. Questions

Every `[Q]` is answered in the post the map names, or sent to the week page:
00:00:28 (week page); 00:30:58, 00:33:13, 00:36:11, 00:41:57, 00:42:39, 00:44:28,
00:45:17, 00:45:57, 00:50:17 (post 03); 01:04:08 (post 04); 01:31:14, 01:31:37, 01:40:40,
01:44:04 (post 05); 01:55:52, 02:02:43, 02:05:17 (post 06); 02:06:03 (week page). The
instructor's questions to the class are also answered where the map puts them. The
corrected answers (minus sign in $e^{-z}$, why not MSE, the bowl, batch sizes as powers of
2, the M page 35 progress claim) are given plainly, without mentioning the lecture, as the
writer brief requires.

## 3. Repeats

Inside week 4: item 3 (perfect separation, keep in post 05). Small and acceptable: the
update rule is stated in both post 04 and post 05; post 04's chain figure and post 05's
computational graph both show one step (step 1 and step 2), and post 05 links post 04's.

Week 4 against week 3, each with the post that keeps the full treatment:

- Gradient descent and the update rule: week 3 post 02. Week 4 posts 01, 04, 05 restate it
  briefly with links. Fine.
- The matrix form: week 3 post 03. Week 4 post 01 (item 13) and post 03 ("All examples in
  one product", short) link it. Fine.
- Epochs: week 3 post 05. Week 4 post 01 and post 05 give reminders with links; post 05's
  strip figure extends week 3's to mini-batch. Fine.
- Divergence and the learning rate: week 3 post 04. Post 01 links it. (The map's shared
  terms table names post 01 for divergence; the post rightly treats it as a reminder.)
- Feature scaling and regression scores: week 3 post 06. Post 01 and post 06 link it. Fine.
- Computational graph: week 3 post 03. Post 05 keeps only the new sigmoid box. Fine.

Week 4 against week 5:

- Binary recap: week 5 post 01's recap is short and links week 4 posts 03, 04, 05, 06.
  Fine.
- Building BCE and maximum likelihood: week 4 post 04 (item 12).
- The three kinds of gradient descent and mini-batch: week 4 post 05 (item 8). Week 5
  post 04's batch-size trade-off table and $\lceil N/B \rceil$ add to week 4's rules (fixed
  $B$, powers of 2, shuffling) without repeating them. Fine.
- Metrics: week 4 post 06; week 5 post 06 extends them per class and uses the same matrix
  layout. The class-imbalance point appears in both from different angles. Fine.
- The gradient $(\hat{y} - y)x$: derived in week 4 post 04; week 5 posts 04 and 07 restate
  it with links. Fine.
- Data leakage: week 4 post 06 (item 9).

## 4. Contradictions

Items 1 and 2 are real contradictions. Items 4 to 7 are symbols used differently. Checked
and consistent: how $\hat{y}$ changes meaning (post 02 says it is the class there and the
probability from post 03 on), the 0.5 rule with 0.5 going to class 1 (posts 02, 03, 06),
the sigmoid's range as strictly $(0, 1)$ (post 03, week 5 post 07), the matrix layout
(actual rows; post 06 and week 5 post 06), MSE with and without the half (week 3, post 01,
post 04, week 5 post 07), the last mini-batch (post 05 "smaller, or dropped"; week 5 "gets
its own update", compatible), starting weights at zero (post 05; week 5 post 07 says zeros
work for one-layer models).

## 5. Links

Item 14 (one optional link) and item 15 (from week 3 into week 4).

## What I was unsure of

- Figures were checked through captions and surrounding text only. A grep confirms post
  03's label figure uses the corrected $z$ column ($-1.4$ appears), but other figure
  values were not read from the SVG.
- Item 1 depends on reading "so far in this subject" as including week 2 and week 3's
  per-row rules; if it was meant as "every gradient descent worked in this subject", it
  still reads wrong next to week 3 post 05's strip figure.
- Item 4 is partly a style point. It matters most in post 04, which uses both indices
  ($x_{ij}$) next to $x_j$ and $x_i$.
