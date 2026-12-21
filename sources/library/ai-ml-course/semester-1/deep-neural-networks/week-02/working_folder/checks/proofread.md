# Proofread: DNN week 2 (2026-12-21)

Files read in full (prose, figure code, captions, aria-labels, demo code and text, Answers):

- `01-from-brain-cell-to-artificial-neuron.md`
- `02-the-perceptron-a-neuron-that-draws-a-line.md`
- `03-how-a-perceptron-learns.md`
- `04-xor-and-the-activation-function.md`
- `05-hidden-layers-bend-the-boundary.md`
- `index.md`

Also read: the brief, the ln skill sections it names, the plain-writing skill, both site
CLAUDE.md files, `topic-map.md`, and the parts of `materials.md` that the posts quote (deck
page 6, the notebook's `train_perceptron` and its saved output).

Every number in the prose, tables, figures, demos and answers was recomputed. They all agree:
the weighted-sum example (6), the no-bias demo (best slope 1.6, error 0.90), the candidate-line
errors (6, 4, 2, 0, 1 and 3 wrong of 12), the AND, OR, NAND, NOR and NOT sums, the NOT and OR
runs, AND from zero (6 epochs, w = (2, 1), b = -3), the one-step example (9 to 2.25, 9 to
32.49), the learning-rate figure (factors 0.9, 0.4, -1.1), the activation values, the XOR
proof, the 6x - 1 collapse and the ReLU bend, the XOR network and its threshold ranges, the
step-free hidden points, and all the figure coordinates checked. Every internal link points at
an existing post. No em or en dashes, no stray dollar signs, all titles carry `[Draft] `, and
the front matter has only the allowed fields.

## 01-from-brain-cell-to-artificial-neuron.md

- L316 "analog: they vary continuously": American spelling; British is the house style. Fix: "analogue: they vary continuously". **certain**
- L309 "[Matrices and row operations](...)": the linked post is titled "Writing a system as a matrix, and the three row operations". Fix: use that title, or a shortened form of it. **check** (other links shorten titles too, but this one names words the title does not have)

## 02-the-perceptron-a-neuron-that-draws-a-line.md

- L453 "can compute AND with the rule $z \ge 0$ gives 1": reads as a broken sentence. Fix: "can compute AND with the rule "1 when $z \ge 0$"". **check** (grammar)
- L115 caption "0.75, 0.75 and -1", and the figures androw (L676 "b = -1.5", L682 "1×(-1.5)"), step (L646 to 647 "-2", "-1") and cut (L736 to 737 "-1.5", "-0.5") use the hyphen "-" as a minus sign, while the prose and other figures in the week (post 01 weights, post 03 gates) use the real minus "−". Fix: "−" throughout. **check** (consistency only)

## 03-how-a-perceptron-learns.md

- L31 "Multiplying all three numbers by $-1$ turns every $z$ into $-z$, so every output flips", and L460 "Multiplying all of them by $-1$ flips every output": not true for a row that sits on the line. A row with $z = 0$ gives 1, and after the change it still has $z = 0$ and still gives 1. Example: the OR weights the algorithm itself finds, (1, 1) and $-1$, become (-1, -1) and 1, which compute NAND, not NOR. Fix L31: "so every output flips, as long as no row sits exactly on the line ($z = 0$ stays 0 and still gives 1)". Fix L460: "flips every output that is not exactly on the line". **certain**
- L61 "After the last row, if any weight changed, go through all the rows again": updates 3 and 5 of the OR run change only the bias. Read literally, epoch 3 would count as "no weight changed" and the run would stop one epoch early. Fix: "if any weight or the bias changed". **check** (the previous section calls the bias a weight, so a careful reader may manage, but the step is the definition of the algorithm)
- L362 "The demo notebook for this topic runs the algorithm in Python": first mention of a notebook, with no word on what or whose it is. Fix: say once what it is, for example "A short Python notebook that comes with the course material runs...". **check** (also borderline as a mention of course material inside a post; the brief lists lecture, instructor, class, slides and exam, not notebooks)
- L399 "$w_j + \eta\,\frac{\partial E}{\partial w_j}\,x_j$" and L403 "$E = \frac{1}{N}\sum_i (\hat{y}_i - y_i)^2$": fractions inside a sentence. `src/content/CLAUDE.md` says a fraction goes on its own line. Fix: write them as `\partial E/\partial w_j` inline (as L465 does), or move them to `$$` blocks. **check**
- L463 "$\eta(y - \hat{y})(x_1^2 + \dots + x_n^2 + 1)$": about 29 rendered characters, at the limit for a phone line. Fix: move to its own `$$` line or write "by $d$ times the bracket" with $d$ as defined at L85. **check**

## 04-xor-and-the-activation-function.md

- L44 "XOR is the smallest logic gate a single perceptron cannot compute, with two inputs and four rows": XNOR (its opposite, 1 when the inputs are equal) is the same size and also cannot be computed. Fix: "XOR and its opposite, XNOR, are the smallest logic gates a single perceptron cannot compute, with two inputs and four rows." **check**
- Figures stack (L483 "b2 = -4", L493 "3h - 4", L498 "6x - 1"), curves (L544, L552, L560, L568 "-1", L562 "-1 to 1") and bend (L590 "flat at -4", L592 "x = -0.5") use the hyphen as a minus sign, while the captions and prose use "−". Fix: "−" throughout. **check** (consistency only)

## 05-hidden-layers-bend-the-boundary.md

- L343 Test yourself 5(a) "logistic regression on 5 features": the term is not explained in this post or earlier in the course; `terms.md` gives DNN week 4 post 03 as its first explanation. Fix: "(a) logistic regression on 5 features (one neuron whose weighted sum goes through a sigmoid, week 4)", or swap in "linear regression on 5 features", which the answer fits equally (6 numbers). **certain**
- L22 "and more computed features add more coordinates, up to a space of $n$ dimensions for $n$ features": $n$ is not defined here, and with $n$ read as the number of input features the phrase says the space does not grow. Fix: "and each further computed feature adds one more coordinate, so $n$ computed features give a space of $n$ dimensions". **check**
- L351 answer 4 "a straightened copy of the input square": the image of the square under a weighted sum is a stretched, tilted or flattened copy (a parallelogram, or a segment), not a straightened one. Fix: "a flattened copy of the input square". **check**
- L33 "[The other route: transform the data](...)": the link text names a section but the link goes to the top of the post. Fix: add the anchor `#the-other-route-transform-the-data`, as post 01 does for "Writing the rules, or learning them". **check**
- L302 "[Judging a model, and the workflow](...)": the post is titled "Judging a model, and the machine learning workflow". Fix: use the full title. **check**

## index.md

- L30 "each joined to 10^4 to 10^5 others, from the deck (class said 10^6 to 10^7)": written with a caret, so it shows as "10^4" on the page. Fix: "$10^4$ to $10^5$" and "$10^6$ to $10^7$". **certain**

## Count

| File | Findings | certain | check |
| --- | --- | --- | --- |
| 01 | 2 | 1 | 1 |
| 02 | 2 | 0 | 2 |
| 03 | 6 | 1 | 5 |
| 04 | 2 | 0 | 2 |
| 05 | 5 | 1 | 4 |
| index | 1 | 1 | 0 |
| Total | 18 | 4 | 14 |

## Could not decide

- Post 02 L422 says "week 4 builds networks for classification"; week 4's posts train one neuron (logistic regression) rather than networks. Left out as a finding because "networks" may be meant loosely.
- Post 01 L298 uses 0.1 s for recognising a face (100 steps); deck page 6 says scene recognition takes 1 s but still says 100 steps. The index already records the choice, so not reported.
- The minus-sign consistency findings (posts 02 and 04) may be a known figure convention; if the week's figures deliberately use "-", drop them.
