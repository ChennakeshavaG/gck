# Proofread: DNN week 6 (2026-12-21)

Files read in full (prose, every figure's code, labels and aria-labels, demo code, every Answers aside):

- `src/content/library/ai-ml-course/semester-1/deep-neural-networks/week-06/01-what-a-hidden-layer-adds.md`
- `.../week-06/02-one-neuron-trained-by-hand.md`
- `.../week-06/03-a-2-3-2-1-network-forward.md`
- `.../week-06/04-backpropagation-by-three-rules.md`
- `.../week-06/05-activation-functions-and-the-vanishing-gradient.md`
- `.../week-06/06-depth-width-and-training-in-practice.md`
- `.../week-06/index.md`

Also read: the brief, the ln skill sections it names, the plain-writing skill, the site rules, and the week's `topic-map.md` (all of it). Spot-checked `transcript.md` (the 80/20 split, 00:51:15).

How the numbers were checked: every value in prose, tables, figures, captions, demos and answers was recomputed. This covers the one-neuron chain and pass 2, the run to 81 updates and the rates 0.5, 1, 2 and 5, the 2-3-2-1 forward pass, all 20 gradients and new values, the updates at η = 0.5 and 0.1, the outputs after 10, 50, 100 and 500 updates, the nudge check, the batch predictions, the all-zero start (steps 1 to 3 and 1,000), every parameter count and sizing example, the activation slopes, the powers of 0.25, 0.197^10, 0.42^10 and 1.5^20, and the figure coordinates against their axes. **All of them agree.** Every link in the week resolves, and every anchor exists.

## 01-what-a-hidden-layer-adds.md

No findings. Numbers checked: σ(2), σ(1) + σ(1) and the 0.581 gap, with the ring's position in the figure; the Gaussian and standardised table, μ = 2.5, s = 1.118; the OR and NAND lines and the corner positions in the `spaces` figure; Q3 (−9.999, 0.00005); the ReLU corners in Q4; Q6.

## 02-one-neuron-trained-by-hand.md

No findings. Checked: the rounded and full-precision chains, pass 2 (0.751137, 0.001194), the table rows 0, 1, 2, 10 and 81, the update counts for rates 0.5, 1, 2 and 5, the overshoot from about 6.2, the swing at a rate of 20, and Q1 to Q4.

## 03-a-2-3-2-1-network-forward.md

- Line 102: link text `[Matrix times a column](.../week-01/05-matrices-and-row-operations/)`. The text names a section, "Matrix times a column: a refresher", but the link goes to the top of a post titled "Writing a system as a matrix, and the three row operations". Fix: add the anchor, `.../05-matrices-and-row-operations/#matrix-times-a-column-a-refresher`. **check** (the reader lands at the right post, only not at the right place).
- Line 18: "the learning rate is $\eta = 0.5$, which the backward pass uses". The backward pass finds the gradients; the update is what uses η (post 04 line 119 applies it in the update). Fix: "which the update uses". **check** (small wording point).

## 04-backpropagation-by-three-rules.md

- Line 471 (Test yourself Q4): "Does $d_b$ for $b_1$ change too?" The symbol is muddled; the answer and the rest of the post write $d_{b_1}$. Fix: "Does $d_{b_1}$ change too?" **certain**
- Lines 381 to 401: the batch size is written $B$, while the same post names the worked network's second hidden layer "layer B" (lines 16, 98, 105, 113, and the tables). One letter has two meanings in one post, and post 03 (line 228) deliberately writes the batch size $m$ for exactly this reason. Fix: write the batch size as $m$ here as in post 03 ($\frac{1}{m}$, "a batch of $m$ examples", "$m$ rows"), or say once that $B$ here is the batch size, not layer B. **check**: the index's "To check" already lists this as an open choice, so it waits on the owner.
- Lines 381 and 399: link text "One step of mini-batch SGD by hand" leaves out the comma in the post's title, "One step of mini-batch SGD, by hand" (posts 02 and 03 have the comma). Fix: "One step of mini-batch SGD, by hand". **certain** (trivial)
- Line 453: "Storing each result once so that later steps reuse it is called **memoisation**; backpropagation fills its stored values in a fixed order, from the last layer back, which is the table form of it." In dynamic programming, memoisation is the top-down form (cache a result on its first call). Filling a table in a fixed order from the smallest subproblem up is usually called tabulation. Backpropagation is the second kind, so "the table form of memoisation" mixes the two names. Fix, if wanted: "...is called **memoisation**. Backpropagation fills its stored values in a fixed order, from the last layer back, which is the bottom-up form called tabulation." **check** (the topic map chose the word memoisation; the HashMap analogy fits memoisation, so the owner may prefer to keep it).

## 05-activation-functions-and-the-vanishing-gradient.md

- Lines 7 and 16: link text "XOR and the activation function"; lines 52 and 346: "The sigmoid and logistic regression". These are shortened forms of "XOR, the limit of one line, and the activation function" and "The sigmoid, and logistic regression as one neuron". Post 01 and the other posts of the week use the full titles. Fix: use the full titles, or at least keep the comma ("The sigmoid, and logistic regression"). **check** (they point at the right posts; this is only a matter of consistency).

## 06-depth-width-and-training-in-practice.md

- Line 140: link text "[Why images need a different network](.../week-07/04-why-images-need-a-different-network/)". The target post's title is "Images as numbers, and why a fully connected network fails on them". Fix: use that title as the link text. **certain**
- Line 192: "Batch size $B$". The same post refers to the 2-3-2-1 network's "layer B" (line 171), and post 03 writes the batch size $m$ to avoid that clash. This is the same open choice as in post 04. Fix: "Batch size $m$", or leave as is if the owner settles on $B$ outside post 03. **check**

## index.md

No findings. Its corrected values (20 parameters, −0.3, −0.05, 0.683 / 0.823 / 0.864 / 0.899, and the sizing counts 109,386, 52,650, 12,730 and 677,381) all match the posts.

## Count

| File | Findings |
| --- | --- |
| 01 | 0 |
| 02 | 0 |
| 03 | 2 |
| 04 | 4 |
| 05 | 1 |
| 06 | 2 |
| index | 0 |
| Total | 9 (3 certain, 6 check) |

## Could not decide

- **Batch-size letter.** Post 03 writes $m$; posts 04 and 06 write $B$ next to a "layer B". The index already lists this for the owner. One choice for the whole week would settle it.
- **Spelling of -ise and -ize.** Post 06 writes "regularization", "regularize", "regularized" and "normalization" with z, but "initialisation", "generalise", "memorise", "optimisers" and "standardise" with s. Post 05 has "normalization" next to "optimise". `terms.md` spells regularization and normalization with z (as the ML posts' titles do), so this looks like a course-wide choice for those two terms, not a slip. If the house style is to be -ise throughout, they would change everywhere at once.
- **Long inline formulas.** The longest are post 04 line 478, $0.6682 \times (-0.1195) = -0.0799$, and post 06 line 148, $[1000, 5000, 2000, 1000, 5]$. Both are about 27 or 28 rendered characters, right at the limit. They are not listed as findings; a check at 320 wide would settle them.
