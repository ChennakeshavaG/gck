# Whole-week check: DNN week 6

Checked 2026-12-20 against `transcript.md`, `topic-map.md` (with its "Corrected values",
"Shared terms" and "Main session review"), `slides.md`, `materials.md`, the six posts in
`src/content/library/ai-ml-course/semester-1/deep-neural-networks/week-06/`, weeks 1 to 5
and week 7 of the same subject. Two decisions were taken as settled: depth counts the
layers that compute (week 1), and "dead" means a ReLU neuron that is off for every input.

Most serious first within each section.

## 1. Coverage

Every stretch of substance in the transcript is in a post or sent to the week page by the
map. Walk, in order:

| Time | What | Where |
| --- | --- | --- |
| 00:00:33 | materials on Teams | week page (map) |
| 00:01:34 to 00:03:43 | course so far | 01 "Where this week sits" |
| 00:03:43 to 00:04:43 | simple network, bias input fixed at 1 | 01 "The deep feedforward network" |
| 00:05:44 to 00:07:46 | depth; $f(f(f(x)))$ | 01 (depth as week 1) |
| 00:08:28 | stacking stays linear | 01 "Without a bend" |
| 00:09:33 to 00:11:36 | AND, OR, XOR; representational spaces; "projected back" | 01 "The representational space" |
| 00:11:36 to 00:12:37 | how the network learns, next | 01 last section |
| 00:13:19 to 00:21:56 | four questions; $(1, 2, 0)$; polynomial, Gaussian, kernels | 01 "The representational space", "Hand-made features" |
| 00:21:56 to 00:23:34 | neuron = linear regression + bend; networks for non-linear data | 01 "A neuron is linear regression plus a bend" |
| 00:23:38 to 00:51:59 | one neuron by hand, epoch, pass 2, threshold, questions | 02, all sections |
| 00:51:59 to 01:08:49 | 2-3-2-1 set-up, count, forward pass, "no shortcut" | 03 |
| 01:08:49 to 01:26:40 | three rules, backward pass, update, both methods, 01:26:21 | 04 |
| 01:18:14 to 01:18:41 | exam question | week page (map) |
| 01:26:40 to 01:29:09 | linear models, XOR, hidden or latent space | 01 |
| 01:29:09 to 01:38:44 | formulas, properties, vanishing gradient, cost, use, ReLU, sparsity | 05 |
| 01:38:44 to 01:43:53 | four components, mini-batches, layer-wise computation, counts, 01:43:50 | 03 |
| 01:43:53 to 01:49:10 | other losses, update rule, mini-batch SGD, 1,000 in 250s, chain rule | 04 |
| 01:49:10 to 01:50:11 | derivatives | 05 |
| 01:50:11 to 01:54:08 | cost of backpropagation, dynamic programming | 04 (see Contradictions 1) |
| 01:54:08 to 01:56:12 | predictions, batch prediction | 03 |
| 01:56:12 to 02:02:26 | depth and width, dog features, child analogy, too many layers, theorem | 06 |
| 02:02:26 to 02:03:27 | exploding gradient, degradation | 05 |
| 02:03:27 to 02:05:31 | design decisions, output layer, regularization, shapes | 06 |
| 02:05:31 to 02:07:38 | hidden-layer activations | 05 |
| 02:07:38 to 02:17:58 | regularization, initial weights, settings, features, early stopping, diagnosis, summary, SGD | 06 (and 04 for SGD) |
| 02:17:58 | closing logistics | week page (map) |

Small gaps (said in class, in no post):

1. **01:30:12 and 01:50:11, the exam tip on activations.** "Use the formula, and the
   derivative, of the activation the question names." The map put it in post 05 heading 2;
   post 05 does not say it. The same stretch holds the instructor's "ReLU is used when
   negative values are not wanted", also absent. Fix: one sentence in post 05 "The slopes
   backpropagation multiplies" (the exam tip), and optionally the ReLU remark with a
   correction (ReLU is chosen for its slope, not to avoid negative outputs).
2. **00:09:33, AND and OR need only one line.** Post 01 names only XOR. Fix: half a
   sentence in post 01 "The representational space" ("AND and OR need one line; XOR
   does not"), linking week 2 post 04.
3. **02:03:27, "ResNet and transfer learning".** Post 05 names ResNet only. Fix: add "and
   transfer learning" to the last sentence of "When gradients grow instead", or leave it
   (it is a forward pointer).
4. **02:12:47, "this slide comes again next class before CNNs".** Logistics, not
   assigned by the map. Fix: one line under "Course notes" on the week page.

Deck and notes pages the map assigns: all are covered (M pages 4 to 8, 10 to 13, 15 to 26,
28 to 39, 41, 42, 44 to 47, 49 to 53, 55 to 61, 63 to 66; notes pages 1 to 14; numerical deck
pages 36 to 41 in post 06). One exception: **notes page 5's speed-up of "about 100,000" for
$P = 200{,}000$** and the practice answer "(About 100,000)" are replaced in post 04 by
67,000, with no word that the notes say otherwise. See Contradictions 1.

## 2. Questions

Every `[Q]` is answered in a post or sent to the week page:

- 00:13:19, 00:16:30, 00:16:50, 00:20:16: post 01.
- 00:46:10, 00:46:21, 00:46:47, 00:47:09: post 02 ("The update, and one epoch", "A formula
  without the calculus").
- 00:48:48: post 02 (last paragraph of "A formula without the calculus") and post 06
  ("Watching training").
- 01:18:14: week page, by the map (the week page is not written yet).
- 01:26:21: post 04 ("The gradients and the update").
- 01:43:50: post 03 ("Counting parameters in general").

Instructor's questions: 00:31:16, 00:34:27, 00:35:28 (post 02), 00:59:44, 01:00:50 (post
03), 01:52:06 (post 04) are all answered. 00:51:15 ("has the class understood?") has no
content to answer.

None missing.

## 3. Repeats

### Within week 6

1. **The 1,000 examples in batches of 250, four updates per epoch.** Post 02 "The update,
   and one epoch" (text and test question 5) and post 04 "The training loop" both work it.
   The map put the example (01:47:01) in post 04 and the corrected epoch in post 02. Keep it
   in **post 02**, where the epoch is corrected and the example is the point; in post 04
   cut to one clause with a link to post 02.
2. **The sigmoid's slope read off the forward pass, so no new exponential.** Said in post
   02 ("The three links, worked"), post 04 ("The error term d", the slope of a neuron) and
   post 05 ("The slopes backpropagation multiplies"). Shared terms give "slope of a neuron"
   to **post 04**. Post 02 can keep its one line; post 05 should keep only what is new
   there (tanh's $1 - \text{out}^2$, ReLU's sign, mixed layers) and drop the restatement of
   $o(1 - o)$.
3. **The output layer by task.** A table in post 03 ("Using the trained network": how to
   read the output), a paragraph in post 05 ("Different layers, different functions") and
   the full table with losses in post 06 ("The decisions, and the output layer"). Keep
   the full table in **post 06** (M page 50). Post 03's table is about reading a
   prediction and can stay; post 05 already points to post 06. Low priority.

### Week 6 against weeks 1 to 5

4. **Representational space, number of dimensions, nothing projected back.** Post 01 "The
   representational space" retells in a paragraph what week 2 post 05 "The bend matters,
   not the number of dimensions" settles (more, as many or fewer dimensions; without a
   bend no number of neurons helps; the network runs forward only). Keep the full
   treatment in **week 2 post 05**; post 01 links it already and could trim to two
   sentences. Low priority.
5. **The XOR network in the hidden space.** Post 01's "spaces" figure and its paragraph
   show an OR and NAND hidden layer sending the corners to new positions. The main session
   review says XOR by a hand-set network is week 2 post 05 and is not repeated. The post
   uses different weights (the docx's) and links week 2; the figure stands in for M page 8,
   which the map asked for. Keep the full hand-set network in **week 2 post 05**; post 01's
   figure is acceptable as M page 8, but its paragraph should not explain the boundary
   further.
6. **Epoch, bolded as a new definition.** Post 02 bolds **epoch**; week 5 post 04 ("Mini-batch,
   iterations and epochs") already defines it with the $\lceil N/B \rceil$ formula, and week
   3 post 05 first counted epochs. The correction of the class's slip is needed. Keep the
   definition in **week 5 post 04**; in post 02 make it a reminder (no bold) with the
   existing link.
7. **"Saturates", bolded as new.** Post 05 bolds **saturates**; week 5 post 07 ("Tips and a
   checklist for classifiers") already defines it in bold. Keep the definition in **week 5
   post 07**; post 05 keeps its one-line reminder and link, unbolded. (Shared terms lists
   saturation under post 05; the shared-terms table should name week 5 post 07.)
8. **Regularization, named.** Post 06 "Regularization, named" and week 5 post 05
   "Regularization, named" have the same heading and the same four methods. Post 06 is four
   lines and links week 5. Keep the table in **week 5 post 05**. No change needed, though a
   different heading in post 06 would avoid the look of a copy.
9. **Diagnosis table.** Post 06 "Diagnosing training" repeats rows of week 3 post 06 ("The
   debugging checklist") and week 5 post 07. The map asked for all eight rows of M page 59,
   and post 06 says which rows are new. Keep **post 06** as the full table for networks with
   hidden layers. No change.

### Week 6 against week 7

10. **The three rules.** Week 7 post 02 "The three rules" gives them again as a table in
    $\delta$ form. Keep the full treatment, with the derivation, in **week 6 post 04**; week 7
    links back and states it does. No change, apart from Contradictions 2.
11. **Activation properties table.** Week 7 post 03 "The derivatives of the activations"
    has a table with range, zero-centred, derivative, largest slope and use, which repeats
    week 6 post 05's properties table and slope formulas. Keep the properties in **week 6
    post 05**; week 7 should keep only what is its own (softmax column, the tanh
    derivation, the worked values) and link post 05 for range, zero-centred and use.
12. **Exploding gradient, factor 1.5.** Post 05 ($1.5^{20} \approx 3{,}325$) and week 7
    post 03 ($1.5^3 = 3.375$) both show it; week 7 links post 05. Keep the definition in
    **post 05** (shared term). No change.
13. **Dying ReLU.** Week 7 post 01 and post 02 each restate it in two or three sentences
    with a link. Both use the agreed meaning (off for every input). Keep the full treatment
    in **post 05**. No change needed; week 7 post 02's last paragraph could shorten.
14. **Hadamard product.** Post 04 defines $\odot$ in bold with an example; week 7 post 02
    explains it again ("The symbol $\odot$ is this entry-by-entry product"). Keep it in
    **post 04**; week 7 can link it.
15. **Loss and output pairing table.** Post 04 "Any loss: only Rule 1 changes" sends the
    table to week 7 post 03 instead of repeating it. This departs from the map (which put
    the table in post 04) but avoids a repeat. Fine as written.

## 4. Contradictions

1. **The cost of the backward pass, and the speed-up (serious, exam).** Post 04 "Why
   backpropagation is fast" says the backward pass costs about two forward passes, a step
   about three, and the speed-up about $P/3$ (67,000 for $P = 200{,}000$; about 78,000 in
   its test answer 5). The deck (M page 38: "backward has the same complexity as forward",
   total about twice the forward cost), the class (01:51:14), the notes (page 5: speed-up
   about $P/2$, "roughly 100,000", and the practice answer "About 100,000") and the map
   all say twice and $P/2$. Week 7 post 02 ("The three rules") says "the backward pass
   costs about as much as the forward pass". Post 04's count is the more careful one, but
   it gives a different exam answer from the notes with no word that they differ, and it
   disagrees with week 7. Fix: in post 04, give the class's figure as the expected answer
   (about twice a forward pass, speed-up about $P/2$, about 100,000), then one line that
   counting both matrix products of the backward pass makes it nearer three; change week 7
   post 02's sentence to match whichever the owner picks.
2. **Rule 1 stated as if it held for every loss.** Post 04 "The error term d, and three
   rules" and "What to remember" give Rule 1 as "the output minus the target, times the
   slope of the output", with $d_o = (o - t) f'(z_o)$, and only later says Rule 1 changes
   with the loss. Week 7 post 02 says that exact wording "is the form for squared error"
   and is wrong for BCE with a sigmoid. A reader of both sees one post state a rule the
   other calls wrong. Fix: in post 04 write Rule 1 as "$\partial L/\partial o$ times the
   slope of the output; for half the squared error that is $(o - t)$ times the slope", and
   say "for this network's loss" in What to remember.
3. **$M$ means two things, and the layer count has two letters.** Post 03 writes $L$ for
   the number of layers with weights and calls the loss "Loss" to keep $L$ free. Post 04
   writes $L$ for the loss and $M$ for the number of layers with weights. Post 06 writes
   $L$ for the depth (layers with weights) and $M$ for the number of training examples,
   where post 03 used $N$. Fix: post 06 uses $N$ for training examples (as post 03, week 4
   post 05 and week 5 post 04 do); post 04 keeps $M$ for the layer count only if it says
   once that post 03 writes it $L$, or uses $L$ and writes the loss $J$ as it already does
   for the batch.
4. **The batch size: $m$ in post 03, $B$ in posts 04 and 06.** Post 03 "Many examples at
   once" writes $m$ and says "$B$ already names a layer". Post 04 ("The same rules for a
   whole batch") and post 06 (settings table) write $B$, in post 04 beside layer B's
   neurons $b_1, b_2$. Weeks 4 and 5 write $B$. Fix: pick one. Recommendation: $B$ in all
   three, as weeks 4 and 5 do, and replace post 03's sentence with "$B$ for the batch size,
   as in week 4; layer B is always written with its neurons $b_1, b_2$". Or $m$ in posts 04
   and 06 if the owner prefers post 03's reasoning.
5. **$y$ is the output in post 02 and the target everywhere else.** Post 02 (and post 01's
   linear regression) follows the docx: $y$ is the neuron's output and $t$ the target.
   Weeks 1, 3, 4, 5 and 7 write $\hat{y}$ for the output and $y$ for the target (week 7
   post 03's MSE is $(\hat{y} - y)^2/2$). Post 03 and 04 use $o$ and $t$, which clash with
   nothing. Fix: one line in post 02 "The problem": "here $y$ is the output and $t$ the
   target, as in the class's document; elsewhere the output is $\hat{y}$ and the target $y$".
6. **The weight index in post 04's code.** The code comment says `W[l]` is
   `(n_l, n_{l+1})`, counting layers from 0, while post 03 and the rest of post 04 write
   $W^{(\ell)}$ as $n_{\ell-1} \times n_\ell$, counting from 1. Same matrices, two numberings,
   unexplained. Fix: add "(counted from 0, so `W[0]` is $W^{(1)}$)" to the comment.
7. **Classes as $K$, $C$ and $c$.** Post 03 uses $K$ for the number of outputs and $C$ for
   classes in one sentence; post 06 uses $C$ in the output table and $c$ in the sizing
   rules; week 5 uses $K$. Fix: post 06's sizing rules use $C$ (matching its own table), and
   post 03 says $K = C$ for classification. Low.
8. **"MSE" with a half (week 7, touches post 04's link).** Week 1 post 04 defines MSE as
   the plain mean of squared errors. Week 7 post 03's loss table, which post 04 now links
   for the pairing table, writes MSE as $(\hat{y} - y)^2/2$ and says MSE "has the 1/2". Week
   6 itself is consistent ("half the squared error"). Fix (in week 7): call that row "half
   squared error" or note that the half is a convenience, as week 1 says.
9. **Degradation and the vanishing gradient.** The class (02:03:27) said degradation comes
   from the vanishing gradient; post 05 says it "is not caused by vanishing gradients". Post
   05 is right, but it changes what the class said without the one-line note the map uses
   for other corrections. Fix: add "(the class linked it to the vanishing gradient; it
   happens even when gradients are kept healthy)". Low.

Settled and consistent everywhere: depth (posts 01, 03, 06 and week 1 post 01, week 1 post
02, week 7 post 03 all count the layers that compute); "dead" (post 05, week 7 posts 01 and
02); $d$ against $\delta$, $\beta$ against $b$, rows against columns (each post that differs
says so); the epoch (post 02, post 04, week 5 post 04); the batch-size division (post 04
and week 5 post 04 both divide by $B$ once); 235,146 and 20 parameters.

## 5. Links

1. Post 03 "The network", last paragraph: "the learning algorithm is backpropagation with
   gradient descent, the subject of the next post". Not linked. Fix: link
   [Backpropagation through the network](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/).

No other week 6 post is named in plain words without a link.
