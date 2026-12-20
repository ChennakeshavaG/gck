# Whole-week check: Deep Neural Networks, week 5

Checked 2026-12-20 against `transcript.md`, the module 4 deck (`../../week-04/working_folder/slides.md`,
M pages 44 to 99), `topic-map.md`, the seven posts in
`src/content/library/.../deep-neural-networks/week-05/`, and, for repeats and contradictions
across weeks, the posts of weeks 3 and 4. Figures were read by their captions and the text
around them; SVG and demo code were not read line by line.

Week 4's whole-week report (`../../week-04/working_folder/checks/whole-week.md`) already
lists these week 4 against week 5 issues, which are not repeated here: convexity in post 07
and post 03 "as binary cross-entropy has for one neuron" (its item 2); the three kinds of
gradient descent repeated in post 07 (item 8); data leakage not named in post 07 (item 9);
building BCE and maximum likelihood repeated in post 03 (item 12). Those fixes are still
open in the posts.

## Findings, most serious first

1. **Contradiction, post 07 against week 3 post 06 (debugging checklist).** Post 07's
   symptom table (from M page 92) says, for "Loss goes up and down": "$\eta$ too large; use
   mini-batches". Week 3 post 06, "The debugging checklist", says the opposite: on one
   neuron trained on all rows a too-large rate does not make the loss rise and fall in
   turn, and a loss that does "is seen with mini-batches". Post 07 also gives "sign of the
   gradient" under "Loss does not fall", where week 3 puts a wrong sign under "Loss rises
   every epoch". Post 07 says its table "repeats week 3's checklist", so a reader will set
   the two side by side. Fix: "Loss goes up and down: $\eta$ too large, or the noise of
   small batches; lower $\eta$, or use a larger batch"; move the sign check to a row "Loss
   rises every epoch" or say "a wrong sign makes the loss climb (week 3)".
2. **Symbols: the example index in post 03.** "The binary loss, rebuilt from its idea"
   writes BCE with subscripts for the example ($y_i$, $\hat{y}_i$), and the next section
   writes CCE with a subscript for the class and a superscript for the example
   ($y_k^{(i)}$). In one post the subscript first means "example", then "class". Post 07
   and M page 95 write BCE as $y^{(i)}$, $\hat{y}^{(i)}$. (Week 4's report item 4 asks week
   4 post 04 for the same change.) Fix: write the BCE line in post 03 with $y^{(i)}$ and
   $\hat{y}^{(i)}$.
3. **Symbols: $\hat{y}$ as a class in post 06.** Posts 02 to 05 use $\hat{y}$ for the
   vector of probabilities and $\hat{k}$ for the predicted class (post 02 defines $\hat{k}$,
   post 05 uses it). Post 06's accuracy formula writes $\hat{y}^{(i)}$ for the predicted
   class and has to warn "here $\hat{y}^{(i)}$ is a single class", then switches to a bold
   $\hat{\mathbf{y}}^{(i)}$ for the vector in the top-K formula, the only bold vector in
   the week. Fix: write $\mathbf{1}[\hat{k}^{(i)} = y^{(i)}]$ in the accuracy formula, drop
   the warning, and use plain $\hat{y}^{(i)}$ in top-K.
4. **Contradiction in wording, posts 04 and 07 against week 3: what "the error" is.**
   Post 04, end of "Why no log appears", says squared error in week 3 post 02 and BCE in
   week 4 "both gave error times input ... the error, prediction minus label". Post 07
   ("Three points the table does not show") says the same, "the error times the input,
   $(\hat{y} - y)\,x$". Week 3 defines the error as $e = y - \hat{y}$ and its rule as
   $w \leftarrow w + \eta e x$ (week 3 post 06 repeats this in its sign row). Week 4 post 01
   bridges the two signs; week 5 never does. Fix: in post 04 add "(week 3 wrote the error
   the other way round, $y - \hat{y}$, with a plus in the update)"; post 07 can then link
   post 04.
5. **Repeat inside week 5, and with week 3: starting weights.** Post 04 ("The setup")
   explains small random weights, why large ones make softmax confidently wrong, that zeros
   work for a model with no hidden layer, and why hidden layers need random starts. Post 07
   ("Tips and a checklist") explains again that zeros work for one-layer models and that
   the advice against zeros is for hidden layers. Week 3 post 06, "Starting weights", has
   the full argument about zeros and hidden layers. Full treatment: week 3 post 06 for the
   zero and hidden-layer argument; post 04 for this week (it answers the kept question
   01:01:15). Fix: in post 04 shorten the zeros and hidden-layer sentences to one with a
   link to week 3 post 06 `#starting-weights`; in post 07 keep the table row and replace
   the paragraph's sentence with a link to post 04 (one clause is enough to correct M page
   91's "avoid zeros").
6. **Repeat inside week 5: the log-sum-exp trick.** Post 02 ("Computing it safely") defines
   the **log-sum-exp trick** in bold; post 07 defines it again in bold with its formula.
   The map gives stable softmax and overflow to post 02. Fix: in post 07 drop the bold and
   the formula and link post 02 `#computing-it-safely`.
7. **Repeats with weeks 3 and 4: terms defined again as new.** Each is a bold definition
   or a fresh explanation of something an earlier week already defined.
   - Nabla: week 3 post 03 defines $\nabla J$ ("read nabla J"). Post 04, step 3, explains
     $\nabla$ from scratch. Keep the $\nabla$ against $\Delta$ contrast in post 04 (kept
     question 01:14:17), but open it with "as in week 3" and a link to week 3 post 03.
   - Automatic differentiation: week 3 post 05 defines it in bold. Post 07 bolds it again
     in Part A (the map lists it as post 07's term, but week 3 got there first). Fix: drop
     the bold in post 07 and link week 3 post 05 `#fig-tape`, already linked a section
     earlier.
   - Early stopping: week 3 post 06 ("When to stop", rule 4) defines it in bold. Post 04
     bolds it again in "What happens next", and post 05's table names it a third time. The
     map gives it to post 05 as a reminder. Fix: drop the bold in post 04, since it already
     links week 3 `#when-to-stop`.
   - Decision boundary: week 4 post 02 defines it. Post 01 ("More classes, more
     boundaries") bolds and defines it again, linking only the ML post. Fix: drop the bold
     and link week 4 post 02 beside the ML link.
8. **Repeat inside week 5: softmax with two classes.** Post 02 ("Two classes: softmax is
   the sigmoid") shows that a sigmoid neuron is softmax with two neurons and that only the
   difference of the two weight vectors matters. Post 03 ("With two classes it is binary
   cross-entropy", the paragraph "The model side matches too") says it again, including
   the difference of the two columns of $W$. Full treatment: post 02. Fix: cut post 03's
   paragraph to one sentence that names $\hat{y}_2 = \sigma(z_2 - z_1)$ and links post 02.
9. **Symbols: $d$ in post 02.** "What to remember" says "a gap of $d$ makes one probability
   $e^d$ times the other". Everywhere else in the subject $d$ is the number of features.
   Fix: "a gap of $g$ ... $e^g$ times", or give the gap in words.
10. **Symbols: $j$ in post 04.** In "Why no log appears", $j$ is the index of the sum over
    classes ($\sum_j e^{z_j}$, following post 02) and, a few lines later, the input index
    ($w_{j,k}$, $x_j$, following post 01). Fix: write the sum over classes with another
    letter there, for example $\sum_{c=1}^{K} e^{z_c}$.
11. **Links: week 5 posts named without a link.**
    - Post 02, end of "Working one example": "the loss in the next post uses those"; link
      post 03.
    - Post 03, Test yourself 6: "From the softmax post"; link post 02.
    - Post 05, "Generalising, on the four points": "The tiny data set of the worked
      mini-batch step" and "starting from $W^{(0)}$ of the worked step"; link post 04 at
      the first.
    - Post 07, "Three points the table does not show": "mini-batch in the multi-class
      example"; link post 04 (the other two items in that list are linked).
12. **Coverage gap, small: 01:18:42.** The instructor's remark that the module goes concept
    by concept and the pieces join up later. The map puts it in one line at the end of post
    04; post 04 has no such line. Fix: one sentence at the end of "What happens next", or
    leave out as course talk.
13. **Coverage gap, small: 01:52:35.** The binary SGD problem and the regression batch
    problem from earlier classes are uploaded on Teams. Post 07 covers the point about
    which method each worked example used; the upload itself is logistics that the map's
    week page list does not name. Fix: one line in the week page's Course notes.
14. **Symbols, low: the loss of one example.** Post 01's recap writes it $L$ (as week 3
    does); posts 03, 04 and 07 and week 4 post 04 write $\ell$, with $J$ for the average.
    Fix (optional): $\ell$ in post 01.
15. **Small difference: early stopping.** Post 04 says stop "when it stops falling"; post 05
    and week 3 post 06 say when the validation loss starts to rise. Compatible, but worded
    differently. Fix (optional): use post 05's wording in post 04.

## 1. Coverage

Every stretch of substance is in a post or sent to the week page by the map, except items
12 and 13.

| Time | What | Where |
| --- | --- | --- |
| 00:00:19 to 00:06:22 | mid-sem topics, RNNs later, plan, attend live, assignment, submission window, early check | week page (map) |
| 00:06:22 to 00:15:30 | recap of binary: model, BCE and its minus sign, SGD loop, three kinds of GD with N = 1000, B = 4, scaling, metrics, M pages 44, 45 | post 01 (the minus sign is in post 03) |
| 00:15:30 to 00:21:56 | K classes, labels 1..K or 0..K-1, multi-label, probabilities add to 1, digit, examples, boundaries, one neuron per class, M pages 47 to 49 | post 01 |
| 00:22:57 to 00:33:24 | X with ones column, integer labels, four-row set, one-hot and why, W and parameter count, architecture, nonlinear output, why still linear, M pages 51 to 56 | post 01 |
| 00:33:24 to 00:43:28 | softmax formula, three logits, six properties, what Z is, several z, worked example, M pages 57 to 60 | post 02 |
| 00:43:28 to 00:56:16 | memorising, BCE from the idea, CCE and its two sums, K = 2 gives BCE, how it penalises, M pages 61 to 63 | post 03 |
| 00:56:16 to 01:18:32 | architecture, data, X, Y, W(0), initialisation, mini-batch, logits, softmax per row, entire batch, error, gradient, nabla, update, next batch, why no log, graph, when to stop, M pages 65 to 79 | post 04 |
| 01:18:42 | the module goes concept by concept | missing (item 12) |
| 01:18:42 to 01:20:49 | inference, 68.7%, are the features "part of" class 2, M pages 81, 82 | post 05 |
| 01:21:52 to 01:32:25 | exam analogy, the point (5, 10), underfitting and overfitting, regularization, equations solved graphically | post 05 |
| 01:32:25 to 01:48:26 | accuracy, K by K matrix, one-vs-all, per-class P, R, F1, macro, the 0.33 question, weighted, top-K and close logits, M pages 84 to 88 | post 06 |
| 01:48:26 to 01:54:41 | summary, tips and checklist left for self-study, activation, loss, GD and linear-model tables, M pages 89, 91, 92, 94 to 97 | post 07 |
| 01:52:35 | earlier problems uploaded on Teams | missing (item 13) |
| 01:54:41 to 02:07:57 | notebook parts A and B, batch GD note, no questions, MLP next | post 07 |
| 02:07:57 | early end | week page (map) |

Deck pages: M 44, 45, 47 to 49, 51 to 63, 65 to 71, 73 to 79, 81, 82, 84 to 89, 91, 92,
94 to 99 are all covered. Pages 46, 50, 64, 72, 80, 83, 90 and 93 are tables of contents.
Page 66 ("Why mini-batch SGD?") is covered by post 04's batch-size table and post 07's GD
table; page 70's algorithm is post 04's Java loop; pages 98 and 99 are covered by post 07's
side-by-side table. The week page (`index.md`) is still a stub, written after this check.

## 2. Questions

Every `[Q]` is answered in the post the map names, or sent to the week page: 00:02:16,
00:05:28, 00:05:44 (week page); 00:38:40, 00:39:38 (post 02, "Several scores, one
decision"); 00:43:57 (post 03, opening of "The binary loss, rebuilt from its idea"),
00:53:24 (post 03, the one-hot step in "With two classes"), 00:55:52 (post 03, "The curve
shows how the loss penalises in practice"); 00:57:00, 01:01:15, 01:07:28, 01:08:32,
01:09:22, 01:14:17, 01:14:58, 01:17:03 (post 04); 01:20:25 (post 05); 01:40:42 (post 06, "A
model that cannot tell the classes apart"). The instructor's questions are answered where
the map puts them (00:42:18 in post 02; 00:53:54 in post 03; 01:03:55 and 01:16:12 in post
04; 01:36:41 to 01:38:59 as the "Before looking at the next figure" prompt in post 06). The
corrections the map asked for are made plainly: post 04's numbers, post 06's precision and
recall for class 1, post 05's account of overfitting and of batch normalization, post 07's
bias at zero.

## 3. Repeats

Inside week 5: items 5 (starting weights, post 04 keeps it), 6 (log-sum-exp, post 02) and
8 (softmax with two classes, post 02). Small and acceptable, each with a link: the loss of
a blind guess, $\log K$ (full in post 03; reminders in posts 06 and 07); the gradient
$\hat{y} - y$ (derived in post 04; stated in posts 02, 03 and 07); the four-point table
(posts 04 and 05); straight boundaries (full in post 01; posts 05 and 07 link it); epoch
(post 04; post 05 recalls it in brackets); clipping (used in post 03's Java, defined in
post 07: post 03 could link post 07, optional).

Week 5 against weeks 3 and 4, beyond week 4's report:

- Starting weights: week 3 post 06 (item 5).
- Debugging checklist: week 3 post 06 holds the general rows; post 07 has the classifier
  version from M page 92. Keeping both is fine once item 1 is fixed.
- Nabla, automatic differentiation, early stopping, decision boundary: weeks 3 and 4 keep
  the definitions (item 7).
- Stopping rules: week 3 post 06 holds them; post 04 lists three in brief with a link. Fine.
- Computational graph: week 3 post 03; post 04 links it. Fine.
- Logits: week 4 post 03; post 01 recalls the name with that link. Fine.

## 4. Contradictions

Items 1 and 4 (with weeks 3); items 2, 3, 9, 10 and 14 are symbols used differently; item
15 is a small difference in wording. Checked and consistent: the parameter count (15 for
Iris in posts 01 and 07), the worked numbers carried between posts (1.173 and 1.071, the
full-data losses 1.272, 1.263, 1.138 in posts 04 and 05, the inference probabilities in
posts 05 and 06), argmax on a tie picking the first class (posts 02 and 06), softmax and
sigmoid never reaching 0 or 1 (posts 02 and 07), zeros working for one-layer models (posts
04 and 07, week 3 post 06), the confusion-matrix layout (post 06, week 4 post 06), $\log$
as the natural log (posts 03, 06, 07, week 4 post 04), $\eta$ for the learning rate and
$N$ for the number of examples throughout. Post 01's four-component table gives binary as
"SGD, one example per update" and post 07's table "SGD or mini-batch"; both follow a slide
(M pages 51 and 97) and do not clash. $W^{(t)}$ for the iteration and $z^{(i)}$ for the
example both use a bracketed superscript in post 04; each is explained where it appears,
so no change is needed. The $K$ of top-K and the $K$ classes, and `B` for the biases
against $B$ for the batch size, are both explained in their posts.

## 5. Links

Item 11.

## What I was unsure of

- Figures were checked through captions and nearby text only; the numbers inside SVGs and
  demo code were not read.
- Item 1 depends on post 07's table being read against week 3's; the deck's row says "use
  mini-batches" for an oscillating loss, which is the source of the clash, so the owner may
  prefer to keep the slide's wording and add week 3's caveat.
- Item 4 is partly a wording point: week 4 already uses $\hat{y} - y$, and the issue is
  only that post 04 cites week 3 for "prediction minus label".
- The map asked post 04 for a short aside naming the slide's slips; the writer brief bans
  mentioning the slides, so its absence was not counted as a gap.
