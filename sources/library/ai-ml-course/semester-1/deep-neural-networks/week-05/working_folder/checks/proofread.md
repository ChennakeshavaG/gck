# Proofread: DNN week 5 (2026-12-21)

Files read in full (prose, figure code, demo code, Answers asides):

- `src/content/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many.md`
- `.../week-05/02-softmax.md`
- `.../week-05/03-categorical-cross-entropy.md`
- `.../week-05/04-one-step-of-mini-batch-sgd-by-hand.md`
- `.../week-05/05-inference-and-generalising.md`
- `.../week-05/06-scoring-a-multi-class-model.md`
- `.../week-05/07-the-module-side-by-side-and-in-code.md`
- `.../week-05/index.md`

Also read: the brief, `ln` SKILL.md (the sections it names), `plain-writing` SKILL.md, both
CLAUDE.md files, and the week 5 topic map (posts and kept questions). Line 1140 to 1165 of
week 4's `slides.md` was read to confirm the index's note on the deck's gradient slip.

How the numbers were checked: every small calculation was redone with short arithmetic in
`python3` (softmax values, slopes, losses, the whole worked SGD step and the second
iteration, the 500-epoch training table, all metrics and averages, figure positions against
their scales). Every internal link was checked to point at a file that exists, and every
`#anchor` at a heading or figure that exists. No test, build, server or browser was run.

Nothing below was found wrong in the numbers of posts 02, 03, 05 and 06: every value in
prose, tables, figures, demos and answers agrees and is correct. All kept questions from the
topic map are present in their posts.

## 01-from-two-classes-to-many.md

- L204 "The labels are a vector of class numbers $y$, or for computing a one-hot matrix $Y$": the phrase "or for computing a one-hot matrix" does not parse. Fix: "The labels are a vector of class numbers $y$ or, for computation, a one-hot matrix $Y$, $N \times K$, ...". **certain**

## 02-softmax.md

- L89 "the loss in [the next post](...) post uses those": doubled "post". Fix: "the loss in [the next post](...) uses those". **certain**
- L141 "$-0.6590 \times 0.2424 = -0.160$": four decimals here against three in the line above (0.659 × 0.341) and everywhere else in the post. Fix: "$-0.659 \times 0.242 = -0.160$" (gives -0.1595, still -0.160). **check** (a consistency slip, not a wrong value)
- L555 (figure `shift`) "all x 2": the letter x stands for times, while the demo's button and the prose use "×2". Fix: "all × 2". **check** (small; the figure is otherwise right)

## 03-categorical-cross-entropy.md

- L7, 16, 38, 97, 156 to 158 (and the description, L4): the number of classes is written as a plain K in the prose ("the K scores", "K entries", "a sum of K terms") but as $K$ in a formula elsewhere in the same post (L44, 46, 115) and in every other post of the week. Fix: write $K$ throughout. **check** (it renders as two different-looking symbols for one thing)
- L176 "$J(W) = -\frac{1}{N}\sum_i \sum_k y_k^{(i)} \log \hat{y}_k^{(i)}$" inline inside a list item: a fraction with a double sum and stacked sub- and superscripts, which the site rules say goes on its own line. Fix: put it between `$$` lines, or write the item in words with a link to the boxed formula above. **check** (it may fit on a phone, but it is tall)

## 04-one-step-of-mini-batch-sgd-by-hand.md

- L124 "The first term of every sum is the bias, row 1 of $W^{(0)}$": post 01 numbers the bias row as row 0 ($w_{0,k}$, "Row 0 holds the biases"), and this post itself uses $w_{0,k}$ and $x_0 = 1$ at L243 to L246. Fix: "the bias, the top row of $W^{(0)}$ (row 0)". **check** (the setup figure says "top row: biases", which is fine)
- L309 Answer 7 "$E$ gives the loss $J$" and figure `graph` (arrow from the E box to the loss J box): the loss is computed from $\hat{Y}_B$ and $Y_B$ ($-\log$ of the true class's chance); $E$ is what the gradient uses. Drawing J downstream of E suggests J is computed from E. Fix: draw the loss arrow from the softmax box (with $Y_B$), or say "softmax with $Y_B$ gives the loss $J$". **check** (J can be recovered from E, since $\hat{y}_t = 1 + E_t$, so this is a question of how the graph should read)

## 05-inference-and-generalising.md

- Spelling mixes -ise and -ize in one post: "generalise, generalises, generalisation, generalising, memorise" against "regularization" (6 times), "regularizing", "normalization". The brief asks for one spelling within a post. Fix: either "regularisation, regularising, normalisation" or "generalize, ...". **check** (the owner's choice which way; the week's other posts use -ise)
- L384 "it also has a mild regularizing effect as a side effect": "effect as a side effect" repeats itself. Fix: "it also has a mild regularizing effect." **certain**

## 06-scoring-a-multi-class-model.md

- L192 to L199: the prose takes post 05's probabilities (0.187, 0.687, 0.126) for top-K, but that worked inference had no true label. Only the figure caption (L196) and its aria-label say "The true class is class 1". The text never says so, so a reader without the figure cannot tell why top-1 is a miss. Fix: end L192 with "Suppose its true class is class 1." **certain**

## 07-the-module-side-by-side-and-in-code.md

- L255 "the last batch would be smaller if 16 did not divide 120": 16 does not divide 120 (120/16 = 7.5). The last batch holds 8 rows, which is why the epoch has ⌈7.5⌉ = 8 batches (L244, L255). Fix: "16 does not divide 120, so the eighth batch holds only 8 rows, and the mean over it still gives an average, as in the loop of [One step of mini-batch SGD, by hand](...)". Also "The loss is now a mean over the 16 rows of a batch" becomes "over the rows of a batch (16, or 8 in the last)". **certain**
- L68 "Each of the three losses is also convex in the weights of these one-layer models, so there are no false dips to get stuck in; on data that can be split perfectly, the bottom lies at infinity and the weights keep growing": the second half holds for BCE and CCE only. MSE regression has a finite bottom whatever the data. Fix: "...; for the two classification losses, on data that can be split perfectly, the bottom lies at infinity ...". **check** (it reads as covering all three)
- Spelling mixes -ise and -ize: "generalising" (in the table) against "regularize", "standardize", "standardizing". Fix: pick one form for the post. **check**

## index.md

- L18 "read the breast cancer and Iris notebooks": post 07 says there is one notebook in two parts ("The notebook trains two models", "Part A", "Part B"). Fix: "read the notebook's breast cancer and Iris models". **check**

## Count

| File | Findings |
| --- | --- |
| 01-from-two-classes-to-many.md | 1 |
| 02-softmax.md | 3 |
| 03-categorical-cross-entropy.md | 2 |
| 04-one-step-of-mini-batch-sgd-by-hand.md | 2 |
| 05-inference-and-generalising.md | 2 |
| 06-scoring-a-multi-class-model.md | 1 |
| 07-the-module-side-by-side-and-in-code.md | 3 |
| index.md | 1 |
| Total | 15 (5 certain, 10 check) |

## Could not decide

- Post 05, L52, heading "Training is preparing for an exam" and the student analogy: the brief bars mentions of the course's exam inside a post. This is a general analogy (a student marked on unseen questions), not the course's exam, so I left it out of the findings. The owner may still prefer another word.
- Post 01, L184 "When the classes lie in a row, the boundaries are two parallel lines instead": for a three-class linear model on the whole plane this happens only when $w_1 - w_2$ and $w_2 - w_3$ point the same way, a special case. The sentence is true as stated, so I did not count it. It could add "a special case" if the owner wants that.
- The -ise / -ize mix in posts 05 and 07 is listed as a finding per the brief. Which spelling to keep is the owner's choice.
