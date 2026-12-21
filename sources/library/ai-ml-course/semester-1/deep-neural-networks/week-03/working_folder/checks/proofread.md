# Proofread: DNN week 3 (2026-12-21)

Files read in full (prose, figure code, captions, aria-labels, demo code, Answers):

- `01-one-neuron-for-regression.md`
- `02-the-update-rule-by-the-chain-rule.md`
- `03-the-matrix-form.md`
- `04-the-loss-bowl-and-the-learning-rate.md`
- `05-perceptron-rule-and-the-auto-mpg-notebook.md`
- `06-scoring-the-model-and-practical-tips.md`
- `index.md`

Also read: the brief, the ln skill (reader, questions, Step 3), plain-writing SKILL.md, both
CLAUDE.md files, and the week's `topic-map.md` (post sections, kept questions).

Every number was redone: all hand steps, tables, Answers, figure coordinates against their
labels, the 6-point walk in post 02 (J 9.92, 4.64, 1.06, 0.03), the houses walk in post 03
(costs 7.5, 1.510, 0.322, 0.086, 0.039, 0.030, 0.028; stop after 12 and 167 updates), the
rate table and three-row curves in post 04 (113, 3584; 0.104 at epoch 20; about 450 more
epochs), the notebook's loss and floor in post 05 (extra loss 0.632, 0.0115, 0.0002; demo
floor 0.33), and the stopping epochs 36 and 93 in post 06. All agree except where listed.
No em or en dashes, no stray `$`, no space inside a dollar sign, every post title has
`[Draft] `, front matter has only allowed fields, every in-week anchor link resolves
(`#fig-fans`, `#fig-outputs`, `#fig-minus`, `#fig-fit`, `#fig-neuron`, `#when-to-stop`,
`#data-leakage`, and the three week-2 anchors).

## 01-one-neuron-for-regression.md

- L383 / L399 (figure `hidden`): the label reads "week 6" but the aria-label says "Right, a later week:". Fix: "Right, week 6:". **certain**
- L213 (figure `parts`): "one neuron, no bend": "bend" is not explained in this post (it comes from week 1 post 05 and week 2 post 05). Fix: "one neuron, identity f" or explain in the caption. **check** (term known from earlier weeks, so may be fine)

## 02-the-update-rule-by-the-chain-rule.md

- L17, L19, L125, L136 (twice: "post 05", "Post 04"), L171, L177: "post 01", "post 04", "post 05", "post 03" as bare text, no link. Fix: link the titles, as L7 and L29 already do (for example "[The loss bowl, the learning rate, and one step by hand](...)"). **certain**
- L29: "$L_i = f(e_i)$": $f$ is the activation function in post 01 (and in this week's figures, `f(z) = z`). Fix: "the loss is a function of $e_i$ alone" with no symbol, or use $g$. **check**
- L7: "with nothing bent on the way out": figurative, and "bent" is not explained here. Fix: "with the identity activation, which passes the sum out unchanged". **check**

## 03-the-matrix-form.md

- L49 "as in post 01", L71 "post 01 shows", L105 "of post 02", L115 "post 02 found", L235 "(post 04)", L246 "of post 02": bare post numbers, no link. Fix: link the titles. **certain**
- L166: link text "Batch, stochastic and mini-batch gradient descent" names a post that does not exist; the linked post is "Closed form or gradient descent, and three ways to descend" (post 05 of this week links it by that title). Fix: use the real title. **certain**
- L81: link text "[Matrix times a column]" names a section, but the link goes to the top of "Writing a system as a matrix, and the three row operations". Fix: add `#matrix-times-a-column-a-refresher` to the URL. **check**
- L81: inline "$w_0 \cdot 1 + w_1 x_1^{(i)} + \cdots + w_d x_d^{(i)}$" renders at about 28 to 30 characters, too long for a phone line. Fix: set it on its own between `$$`. **check**
- L221 (caption `lines`): "The error of each house is the line with end ticks from the dot to the line", but the step-2 panel draws no error for house 1 and the best panel none for houses 1 and 3 (they are too small to draw). Fix: "...from the dot to the line, where it is large enough to draw." **check**

## 04-the-loss-bowl-and-the-learning-rate.md

- L15: "Two parts of that rule have not been explained yet: why the loss is half the squared error, and what $\eta$ does." Post 02 already explains why the error is squared and why the half is there (its L31 and L64). Fix: "Two parts of that rule get a closer look here: ...". **check**
- L142: inline "$e_{\text{new}} = y - \hat{y}_{\text{new}} = e\,(1 - \eta\,(x^2 + 1))$" renders at about 32 characters, too long for a phone line. Fix: set it on its own between `$$`. **certain**
- Test yourself: the topic map asks for the instructor's exam-style questions, including "what goes wrong without a learning rate"; no question asks it (the prose has the answer at L91). Fix: add a question, for example "What does leaving out $\eta$ amount to, and what does it do on the one-point example?" with the answer "$\eta = 1$; the prediction jumps from 2 to 17 and the loss from 4.5 to 72." **check** (a gap against the map, small)

## 05-perceptron-rule-and-the-auto-mpg-notebook.md

- L557 (Answer 5): "the distance is $0.013 + 0.78 = 0.795$": as written the sum is 0.793. The 0.795 comes from the unrounded 0.0128 + 0.7823. Fix: "$0.0128 + 0.782 = 0.795$". **certain**
- L24 "the rule of post 02", L41 "the way post 02 derived", L58 "(post 01)", L128 "as in post 03", L146 "the chain rule of post 02", L153 "what post 02 derived", L181 "the grid search of post 04", L183 "the first set that post 04 gives", L218 "part of post 06": bare post numbers, no link. Fix: link the titles. (The comments in the NumPy block at L162 and L163 can stay.) **certain**

## 06-scoring-the-model-and-practical-tips.md

- L159: "Overfitting is the next topic." Week 4 does not cover overfitting; it is taught in week 5, [Using the trained model, and learning that generalises](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/), and already in the Machine Learning post linked at L26. Fix: "Overfitting is covered in [Using the trained model, and learning that generalises](...)." **certain**
- L16 to L24: $J_{train}$ and $J_{test}$ are defined with no half, while $J$ in posts 02 to 04 is $\frac{1}{2N}\sum e_i^2$. L16 also says "The loss that training lowers ... Computed the same way on the test rows", and L24 then says neither has the half of the training loss. One symbol, two meanings, and two sentences that disagree. Fix: name them $\text{MSE}_{train}$ and $\text{MSE}_{test}$, and change L16 to "The training error is the mean squared error on the training rows; the same formula on the test rows gives the test error." **check**
- L121: "$\sigma = 187.87$" is the population standard deviation (divide by $N$); the sample one (divide by $N - 1$) is 210.05, and the post does not say which. Fix: "...its standard deviation (dividing by $N$, as `StandardScaler` does); for the five values, ...". **check**
- L55: inline "$R^2 = 1 - \text{MSE} / \text{variance of } y$" renders at about 28 characters, at the limit for a phone line. Fix: put it on its own between `$$`, or write it in words. **check**
- L24, L30, L55, L59, L63 ("posts 02 to 04", no link), L79, L85, L141, L155, L159 ("post 02's nudge check", no link), L168, L185, L186: references written as "post 02" / "post 05" (most are linked, but the link text is a post number). Fix: use the post titles as link text, and link the two bare ones. **certain**

## index.md

- L26: "worked in week 4, where class worked it": an article is missing. Fix: "where the class worked it". **certain**

## Count

| File | Findings |
| --- | --- |
| 01 | 2 |
| 02 | 3 |
| 03 | 5 |
| 04 | 3 |
| 05 | 2 |
| 06 | 5 |
| index | 1 |
| Total | 21 |

## Could not decide

- Spelling across the week: post 03 has "vectorised" and posts 05 and 06 use -ize throughout ("standardized", "Regularization"). Each post is consistent within itself, so this was not counted.
- Post 02 L171 gives the best line as $0.909x + 0.987$. Read back from the figure's dot positions the data give $0.908x + 0.988$, which is within the error of reading pixels; the exact data are not in the post, so this cannot be settled.
- Post 06 L53, "a common rule of thumb calls $0.7 < R^2 < 0.9$ a good fit", comes from the deck. It reads oddly, since it leaves out values above 0.9, but the post already says to treat it as a starting point.
