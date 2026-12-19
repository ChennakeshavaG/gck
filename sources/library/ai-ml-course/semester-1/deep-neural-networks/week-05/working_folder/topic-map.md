# Topic map: DNN lecture 5 (posts in week-05)

Drafted 2026-12-19 by a helper agent, reviewed by the main session, and approved by the owner on 2026-12-19 with all its recommendations.

Blog folder: `src/content/library/ai-ml-course/semester-1/deep-neural-networks/week-05/`
(not created yet). Date for the posts: 2026-11-29, the day of the lecture.

Sources:

- `transcript.md`, the whole recording, 00:00:19 to 02:08:44, cleaned in six parts. Parts 2
  and 3 overlap from 00:42:18 to 00:43:57 (the softmax example and the "do we memorise"
  question appear in both); use either copy.
- No deck of its own. The module 4 PDF is shared with week 4:
  `../../week-04/working_folder/slides.md` (pages 1 to 100; this week uses pages 44 to 99)
  and the page pictures in `../../week-04/working_folder/slides/` (pages 44, 49, 55 among
  them). The notebook is typed out in `../../week-04/working_folder/materials.md`.
- **The transcript's copy of the worked example has the wrong weight matrix.** Part 3 and
  part 4 of `transcript.md` write $W^{(0)}$ and $W^{(1)}$ with the first two rows swapped,
  and the cleaner's notes at 01:03:55 and 01:11:25 are worked from that wrong matrix. The
  page picture of M page 74 (checked for this map) shows
  $W^{(0)} = \begin{bmatrix} 0.1 & -0.1 & 0.2 \\ 0.2 & 0.1 & -0.1 \\ -0.1 & 0.2 & 0.1 \end{bmatrix}$,
  as `slides.md` has it. Writers use `slides.md` and the corrected numbers in post 04 below,
  never the transcript's matrices.
- Handout learning plan, session 4: "Multi-class classification ... linear model with
  multiple output neurons, softmax activation function, and cross-entropy loss ... Training
  using the mini-batch stochastic gradient descent algorithm and Prediction or inference";
  demo on Iris. This week finishes session 4.

The lecture finishes module 4. It recaps binary classification, then builds the
multi-class model piece by piece: K output neurons, one-hot labels, the weight matrix,
softmax, categorical cross-entropy (and why it is binary cross-entropy when K = 2), one
step of mini-batch SGD by hand, inference, a talk on generalising, underfitting and
overfitting, the multi-class metrics, the module's comparison tables, and the two notebooks.

## What the Library already holds

Paths: ml under `introduction-to-machine-learning/`, mfml under
`mathematical-foundation-to-machine-learning/`, ism under `introduction-to-statistical-methods/`,
dnn under `deep-neural-networks/`.

- **dnn week 1:** `dnn/week-01/04-how-a-model-learns-from-its-error` (MSE, BCE introduced
  with a two-row example, the four core components, the training loop),
  `dnn/week-01/05-why-deep-learning-and-how-a-network-trains` (one neuron
  $w_1x_1 + w_2x_2 + b$, activation function named, backpropagation and the chain rule),
  `dnn/week-01/03-data-features-and-labels` (data set, example, multi-label classification),
  `dnn/week-01/01-what-deep-learning-is` (fully connected layers).
- **dnn week 4 (map drafted in parallel; file names to be filled in from that map):** the
  sigmoid, binary cross-entropy in full, logistic regression as one neuron, batch,
  stochastic and mini-batch gradient descent, the worked SGD example (M pages 31 to 36),
  binary metrics (confusion matrix, accuracy, precision, recall, F1, M pages 38 to 43).
  Below these are written as `dnn/week-04/<sigmoid post>`, `<BCE post>`, `<gradient descent
  kinds post>`, `<SGD worked example post>`, `<binary metrics post>`.
- **ml:** `ml/week-01/05-supervised-learning` (binary and multi-class classification,
  decision boundary), `ml/week-01/03-when-the-data-is-wrong` (accuracy, confusion matrix,
  recall, class imbalance, stratified split), `ml/week-02/06-judging-a-model-and-the-workflow`
  (training and test set, precision, F1, majority-class baseline),
  `ml/week-02/04-batch-mini-batch-and-online-learning`, `ml/week-03/05-sampling-and-imbalanced-data`,
  `ml/week-03/06-feature-scaling` (z-score standardization),
  `ml/week-03/07-feature-engineering-binning-and-encoding` (one hot encoding, label
  encoding), `ml/week-04/03-gradient-descent`, `ml/week-04/06-batch-stochastic-and-mini-batch`,
  `ml/week-04/09-bias-variance-and-overfitting`, `ml/week-05/01-regularization-and-ridge-regression`,
  `ml/week-04/07-scoring-a-regression-model` (MSE, RMSE, R squared, for the comparison table).
- **ism:** `ism/week-05/06-probability-distributions-and-expected-value` (a probability
  function is valid when every value is at least 0 and they add to 1: exactly what softmax
  guarantees), `ism/week-05/04-naive-bayes-for-text` (underflow and log probabilities, the
  same family of trick as the stable softmax), `ism/week-05/02-the-naive-bayes-classifier`
  (pick the class with the highest probability, as argmax does here).
- The mid-sem revision post `mid-sem-revision/02-deep-neural-networks`: link from the week
  page only.

## Posts

Seven posts, about 2,000 to 2,500 words each, picture first (the `visuals` skill). Sample
post: the week 1 voice is approved; recommend **02** as this week's sample if the main
session wants one (it has the most figures and a demo).

### 01-from-two-classes-to-many.md: "From two classes to many: the multi-class model"

- Time: 00:06:22 to 00:15:30 (recap of binary classification, M pages 44 and 45);
  00:15:30 to 00:22:57 (what multi-class is, examples, decision boundaries, one output
  neuron per class); 00:22:57 to 00:33:24 (data in matrix form, integer and one-hot labels,
  the small four-row data set, the weight matrix and parameter count, the architecture,
  why it is still called linear).
- Pages: M 44, 45, 47, 48, 49 (picture), 51, 52, 53, 54, 55 (picture), 56.
- Headings:
  1. Where this sits: the binary model in one picture. Recap only, short, linking to week
     4: $z = wx + b$, sigmoid, BCE, SGD loop (M page 44's four-box cycle redrawn small:
     data, model, loss, update). The three kinds of gradient descent in two lines with a
     link (the class's "N = 1000, B = 4" example given correctly: 250 mini-batches of 4,
     one update after each; the average is over $B$, $\frac{1}{B}$, not "B by N"). Feature
     scaling in one line, link `ml/week-03/06-feature-scaling`. Metrics named, link to the
     week 4 metrics post. "This whole framework extends to K classes."
  2. What changes with K classes. Labels $1..K$ or $0..K-1$; each example in exactly one
     class (otherwise multi-label, link `dnn/week-01/03-data-features-and-labels`); the
     probabilities over all K add to 1, $\sum_k P(y = k \mid x) = 1$, the same rule as
     $\hat{y}$ and $1 - \hat{y}$ for two classes (60% and 40%). Figure: one bar chart of a
     digit's 10 probabilities, class 7 tallest (the class's 2%, 5%, 15%, 50% with the rest
     filled in so the bars add to 100%). Examples table (M page 48): MNIST, ImageNet 1000
     classes, news topics, speech (output a phoneme class; the class said "the language";
     the post follows the page).
  3. More classes, more boundaries. Figure: M page 49 redrawn, three clusters in the
     $x_1, x_2$ plane split by two lines. Binary needed one boundary; three classes need
     several; ImageNet's 1000 very many.
  4. One output neuron per class. Why one neuron cannot do it: each class needs its own
     score before any class can be chosen. Figure: inputs $1, x_1, \dots, x_d$ fully
     connected to $z_1..z_K$, into a softmax box, out to $\hat{y}_1..\hat{y}_K$ (M page 55
     redrawn). Softmax named here, taught in post 02.
  5. The data as matrices. $X \in \mathbb{R}^{N \times (d+1)}$ with the column of ones for
     the bias. Drawn worked example: the class's four-row set (best reading of the
     transcript: (1, 2, 3) class 1, (7, 8, 9) class 2, (10, 11, -1) class 3, (1, -1, 5)
     class 1), giving a 4 x 4 $X$ and $y = [1, 2, 3, 1]^T$.
  6. Labels as one-hot vectors. Integer (label) encoding $[3, 1, 2, 1, 3]^T$ against
     one-hot $Y \in \{0,1\}^{N \times K}$. Figure: the K = 4 one-hot rows as a grid of
     cells. Why one-hot (M page 53 plus the class): no false order between classes, same
     shape as the softmax output, so prediction and label can be compared entry by entry
     in matrix form. Link `ml/week-03/07-feature-engineering-binning-and-encoding`.
  7. The weight matrix: one column per class. $W \in \mathbb{R}^{(d+1) \times K}$, row 0 the
     biases, column $k$ the weights of class $k$'s own linear model. Figure: $W$ drawn with
     one column highlighted, joined to its neuron. Parameter count $(d+1) \times K$ (the
     class misspoke it as $d + 1 + K$); worked: $d = 2$, $K = 3$ gives 9; MNIST $d = 784$,
     $K = 10$ gives 7,850 (added).
  8. Logits: $z = W^T x$ for one example, $Z = XW \in \mathbb{R}^{N \times K}$ for a batch;
     $z_k = w_{0,k} + w_{1,k}x_1 + \dots + w_{d,k}x_d$; logits are any real number, not yet
     probabilities. Why the model is still called linear: $W^T x$ is a weighted sum, as in
     linear regression; softmax only turns scores into probabilities. Shape check figure:
     $(N \times (d+1))(( d+1) \times K) = N \times K$.
  9. What to remember; Test yourself (e.g. parameter count for $d = 4$, $K = 3$, the Iris
     model: 15).
- Kept questions: none of its own in this range (the 00:02:16 RNN remark goes on the week
  page).
- Added beyond the lecture: the corrected mini-batch arithmetic; MNIST parameter count;
  shape check figure; a line on what "linear" means here (the boundary between any two
  classes is where $z_i = z_j$, a straight line, added because the class only asserted it).
- Links: week 4 posts (recap), `ml/week-01/05-supervised-learning`, post 02 (softmax),
  post 04 (the same matrices with numbers).

### 02-softmax.md: "Softmax: turning K scores into probabilities"

- Time: 00:33:24 to 00:43:28 (definition, properties, the "what is Z" questions, the
  worked example); 02:04:29 to 02:05:46 for the notebook's stable softmax, shown here
  briefly and again in post 07.
- Pages: M 57, 58, 59, 60, 91 (stable softmax), 94 (activation table).
- Headings:
  1. What softmax does, in one picture: three logits in, three bars out that add to 1.
     Figure: step panels, logits, then $e^{z}$, then divided by the sum.
  2. The formula. $\text{softmax}(z)_k = e^{z_k} / \sum_j e^{z_j}$, every symbol explained;
     written out for three logits. Refresher on $e^x$ (always positive, grows fast), added.
     Why exponentials and not simply $z_k / \sum z_j$ (added: logits can be negative or sum
     to zero; $e^x$ makes every score positive and keeps the order).
  3. Worked example (M page 59): $z = [2.0, 1.0, 0.1]$; $e^z \approx 7.39, 2.72, 1.11$; sum
     11.22; $\hat{y} \approx 0.659, 0.242, 0.099$ (checked: 0.6590, 0.2424, 0.0986); argmax
     class 1. Drawn worked example. The class's "which class is highest?" (00:42:18) is the
     last step.
  4. The six properties, each with a tiny picture or number: in (0, 1); adds to 1 (link
     `ism/week-05/06-probability-distributions-and-expected-value`: a valid probability
     function); keeps order; adding the same $c$ to every logit changes nothing (worked:
     $[7.0, 6.0, 5.1]$ gives the same 0.659, 0.242, 0.099; one line of algebra, $e^{c}$
     cancels); differentiable; for K = 2 it is the sigmoid. "The exponential amplifies
     differences" (M page 58).
  5. Softmax with two classes is the sigmoid. Short derivation, added (the class only
     stated it): $e^{z_1}/(e^{z_1}+e^{z_2}) = 1/(1 + e^{-(z_1 - z_2)}) = \sigma(z_1 - z_2)$.
     Worked: $z = (1.5, 0.3)$ gives 0.7685, and $\sigma(1.2) = 0.7685$. Link week 4 sigmoid
     post.
  6. Several scores, one decision. Kept questions 00:38:40 (Z is $W^T x$, M page 56) and
     00:39:38 (several z values, softmax on all of them, pick the largest): the student's
     summary is the correct whole picture; put it as the closing diagram of the model.
     The forward pass for a batch (M page 60): $Z = XW$, softmax on each row, argmax per
     row.
  7. Live demo (canvas): three sliders for $z_1, z_2, z_3$, bars for $\hat{y}$ that always
     add to 1, plus a "shift all by +1" button that leaves the bars unchanged, and a
     "sharpen" control that doubles all logits to show the amplifying effect. The page
     reads correctly without the script (the step panels carry the same numbers).
  8. Computing it safely. $e^{1000}$ overflows; subtract the largest logit first (allowed
     by property 4): $(1000, 999)$ becomes $(0, -1)$, giving 0.731, 0.269. This is what
     the notebook's `z - tf.reduce_max(z, ...)` does (M page 91, "stable softmax"). Link
     `ism/week-05/04-naive-bayes-for-text` for the same kind of problem with tiny numbers.
  9. What to remember; Test yourself.
- Kept questions: 00:38:40, 00:39:38; instructor's question 00:42:18.
- Added beyond the lecture: why exponentials; the K = 2 derivation; the shift example; the
  overflow example. At 00:41:56 the instructor said the loss compares $y_1 - \hat{y}_1$;
  the post says the comparison is made by the loss in post 03 (and that $\hat{y} - y$ does
  appear, as the gradient, in post 04).
- Links: post 01, post 03, week 4 sigmoid post, the ism links above.

### 03-categorical-cross-entropy.md: "Categorical cross-entropy: the loss for K classes"

- Time: 00:43:28 to 00:56:16.
- Pages: M 61, 62, 63, 95 (loss table).
- Headings:
  1. Whole picture: the loss scores a probability vector against a one-hot label. Figure:
     a predicted bar chart beside the one-hot label; only the true class's bar matters.
  2. BCE written from the idea, not memorised (the class's own method, and kept question
     00:43:57 on memorising: the instructor's answer is this section). $y$ and $1 - y$ for
     the two true labels, $\hat{y}$ and $1 - \hat{y}$ for the predictions, a log for each,
     the minus sign because logs of numbers below 1 are negative, average over N. Reminder
     with link to the week 4 BCE post and `dnn/week-01/04-how-a-model-learns-from-its-error`.
  3. The categorical form. $J(W) = -\frac{1}{N}\sum_i \sum_k y^{(i)}_k \log \hat{y}^{(i)}_k$;
     what the two sums are (k over classes, i over examples); subscript and superscript.
     Figure: the double sum as a grid, rows examples, columns classes, with the one-hot
     mask leaving one cell per row.
  4. Only the true class counts. Because $y$ is one-hot, each example's loss is
     $-\log \hat{y}_{\text{true}}$. Table from M page 62 (true class 2: 0.8 gives 0.22, 0.5
     gives 0.69, 0.2 gives 1.61, 0.05 gives 3.00; checked) and a figure of $-\log p$ from 0
     to 1. Answers kept question 00:55:52 (how it penalises in reality). Correct the slide's
     "increases exponentially": the loss grows like $-\log p$, without limit as $p \to 0$
     (added).
  5. One example worked: example 1 of post 04's batch, $\hat{y} = (0.280, 0.378, 0.342)$,
     true class 1, loss $-\ln 0.280 = 1.273$; example 2 (corrected), true class 2,
     $-\ln 0.342 = 1.073$; batch mean 1.173 (added, from the corrected numbers).
  6. A useful landmark (added): a model that gives every class $1/K$ has loss $\ln K$;
     for Iris, $\ln 3 = 1.099$, and the notebook's first epoch prints 1.103 (post 07).
  7. CCE with K = 2 is BCE (M page 63). Step panels: expand the sum to
     $-[y_1 \log \hat{y}_1 + y_2 \log \hat{y}_2]$, then $y_2 = y$, $y_1 = 1 - y$,
     $\hat{y}_2 = \hat{y}$, $\hat{y}_1 = 1 - \hat{y}$ (the class said the pairing the other
     way round once; the post follows the slide). Kept: instructor's check 00:53:54.
     Kept question 00:53:24 (only after one-hot?): answer added: yes, $y_1, y_2$ are the
     two entries of the one-hot label, which is why $y_1 = 1 - y_2$.
  8. Why this loss (M page 63, briefly): probabilistic reading (added in one line: it is
     the negative log of the probability the model gave the right answer, so minimising
     it is maximum likelihood); heavy penalty for confident mistakes; convex for this
     linear model; pairs with softmax to give a simple gradient (post 04).
  9. What to remember; Test yourself.
- Kept questions: 00:43:57, 00:53:24, 00:55:52; instructor's check 00:53:54.
- Added beyond the lecture: as noted in the headings.
- Links: post 02, post 04, week 4 BCE post, `ml/week-03/10-the-cost-function`.

### 04-one-step-of-mini-batch-sgd-by-hand.md: "One step of mini-batch SGD, by hand"

- Time: 00:56:16 to 01:18:42.
- Pages: M 65 to 71 (mini-batch concepts, the formula, the algorithm, batch size; not
  shown in class, which jumped from page 63 to 73, but they hold the formula the class
  used at 01:10:21), 73 to 79.
- Headings:
  1. Whole picture: one iteration is forward pass, error, gradient, update. Figure: the
     computational graph of M page 79 redrawn ($W$ and $X_B$ to $Z_B$, softmax to
     $\hat{Y}_B$, minus $Y_B$ to $E$, $\frac{1}{B} X_B^T E$ to $\nabla J$, minus $\eta$ to the
     new $W$).
  2. Mini-batch in one paragraph. Batch, SGD, mini-batch recalled (link the week 4 post and
     `ml/week-04/06-batch-stochastic-and-mini-batch`); iteration and epoch; iterations per
     epoch $\lceil N/B \rceil$ (M page 67: $60000/128 \to 469$); here $N = 4$, $B = 2$, so 2
     iterations per epoch. The update $W \leftarrow W - \frac{\eta}{B} X_B^T(\hat{Y}_B - Y_B)$
     and the algorithm box (M page 70) as a short code listing. Batch size table (M page
     71) in brief.
  3. The setup (M pages 73, 74). Data table, $X$ (4 x 3), one-hot $Y$, $W^{(0)}$ as on the
     page picture (rows bias, $x_1$, $x_2$; columns classes 1, 2, 3), $\eta = 0.1$, $B = 2$.
     Network figure: $1, x_1, x_2$ to $z_1, z_2, z_3$, softmax. Kept question 00:57:00
     (are the classes the labels? yes). Kept question 01:01:15 (should initial weights be
     between 0 and 1?): small values of either sign, the deck's $\mathcal{N}(0, 0.01)$ and
     the notebook's `stddev=0.01`; added why not large values (softmax saturates, gradients
     tiny) and a note that the shape is 3 x 3 because rows are bias plus two features and
     columns are the three classes (the class gave only the rows).
  4. Step 1, logits. Drawn matrix product, every entry shown:
     $Z_B = X_B W^{(0)} = \begin{bmatrix} 0.1 & 0.4 & 0.3 \\ 0.4 & 0.3 & 0.1 \end{bmatrix}$.
     **The slide's second row (0.4, 0.2, 0.1) is wrong**; $[1, 2, 1]W^{(0)}$ gives
     $0.1 + 0.4 - 0.1 = 0.4$, $-0.1 + 0.2 + 0.2 = 0.3$, $0.2 - 0.2 + 0.1 = 0.1$. Kept
     instructor's question 01:03:55 (is $Z_B$ clear?) and the point that the ones column
     carries the bias.
  5. Step 2, softmax on each row.
     $\hat{Y}_B = \begin{bmatrix} 0.280 & 0.378 & 0.342 \\ 0.378 & 0.342 & 0.280 \end{bmatrix}$
     (row 2 is row 1's numbers reordered, because its logits are the same three values).
     The slide's row 2 (0.387, 0.315, 0.298) matches neither its own logits (which give
     0.391, 0.320, 0.289) nor the correct ones. Kept questions 01:07:28 (softmax per row),
     01:08:32 (rows are examples, not classes), 01:09:22 ("entire batch" means these two
     rows; batch GD would have four rows, SGD one).
  6. Step 3, error and gradient.
     $E = \hat{Y}_B - Y_B = \begin{bmatrix} -0.720 & 0.378 & 0.342 \\ 0.378 & -0.658 & 0.280 \end{bmatrix}$;
     $X_B^T$ (3 x 2); $\nabla J = \frac{1}{2} X_B^T E = \begin{bmatrix} -0.171 & -0.140 & 0.311 \\ 0.018 & -0.469 & 0.451 \\ -0.531 & 0.049 & 0.482 \end{bmatrix}$
     (rows bias, $x_1$, $x_2$). Drawn worked example with one entry traced in full, e.g.
     row $x_1$, column 1: $\frac{1}{2}(1 \cdot (-0.720) + 2 \cdot 0.378) = 0.018$. Shape
     check (3 x 2)(2 x 3) = 3 x 3, the same shape as $W$, as it must be. Kept question
     01:14:17 ($\nabla$, nabla, is the gradient; $\Delta$ is something else).
     Note in a short aside for the reader: the slide's gradient has one more slip of its
     own (middle-left $-0.024$ should be $+0.027$ even from its own numbers); the post
     uses the fully corrected chain.
  7. Step 4, the update.
     $W^{(1)} = W^{(0)} - 0.1\,\nabla J = \begin{bmatrix} 0.117 & -0.086 & 0.169 \\ 0.198 & 0.147 & -0.145 \\ -0.047 & 0.195 & 0.052 \end{bmatrix}$
     (slide: 0.117, -0.085, 0.168 / 0.202, 0.150, -0.147 / -0.047, 0.196, 0.051, which
     follows from its slipped gradient). Figure: $W^{(0)}$ and $W^{(1)}$ side by side, each
     cell's change shown with an arrow up or down. Read one column in the text: class 1's
     column moves bias +0.017, $x_1$ -0.002, $x_2$ +0.053, so example 1, with its large
     $x_2 = 2$, now scores higher for class 1, its true class.
  8. Did it help? (added) The batch's loss before the step is 1.173 and after it 1.071
     (computed with $W^{(1)}$ on the same two rows): the step lowered the loss on the
     examples it used. This answers kept question 01:14:58 (why no log?) and 01:17:03
     (is the loss used differently?): the log is in the loss; the gradient of
     categorical cross-entropy through softmax with respect to the logits is simply
     $\hat{y} - y$, so the log disappears when the loss is differentiated. Short
     derivation for one example (added, about six lines, chain rule from
     `dnn/week-01/05-why-deep-learning-and-how-a-network-trains`): for the true class $t$,
     $\ell = -\log \hat{y}_t$, $\partial \ell/\partial z_k = \hat{y}_k - y_k$; then
     $\partial z_k/\partial w_{j,k} = x_j$, giving $X^T(\hat{Y} - Y)$. The instructor said
     categorical cross-entropy "was not used as such" in this example; the post corrects
     this gently: it was used, through its gradient. (See "For the owner" on overlap with
     week 7.)
  9. What happens next. The next mini-batch is examples 3 and 4 with $W^{(1)}$ (the slide;
     the class said "a random two", which is also how shuffling works each epoch). When to
     stop, the instructor's question at 01:16:12 left open in class, answered (added): a
     fixed number of epochs, or when the loss stops falling by more than a small amount,
     or early stopping on a validation set (M page 91). Optional in Test yourself, with
     answer: the second mini-batch, worked from $W^{(1)}$ (logits for example 3
     (0.373, 0.793, 0.034), example 4 (0.618, 0.745, -0.163); $W^{(2)}$ rows
     (0.132, -0.131, 0.199), (0.210, 0.034, -0.044), (0.018, 0.081, 0.101); full-data loss
     1.272, then 1.263, then 1.138 after the epoch).
  10. How the module is built (01:18:42, one line in the closing: concepts first, joined
      later). What to remember; Test yourself.
- Kept questions: 00:57:00, 01:01:15, 01:07:28, 01:08:32, 01:09:22, 01:14:17, 01:14:58,
  01:17:03; instructor's questions 01:03:55, 01:16:12, 01:18:32.
- Added beyond the lecture: corrected numbers throughout; loss before and after; the
  gradient derivation; when to stop; the second mini-batch as an exercise.
- Links: post 01 (matrices), post 02, post 03, week 4 SGD worked example post (the same
  four-step loop for one sigmoid neuron), `ml/week-04/05-one-step-by-hand`.

### 05-inference-and-generalising.md: "Using the trained model, and learning that generalises"

- Time: 01:18:42 to 01:32:25.
- Pages: M 81, 82; 73 and 74 again; 92 (the "high train, low test accuracy" row).
- Headings:
  1. Inference in three steps (M page 81): $z = W^T x_{new}$, softmax, argmax; report the
     probabilities as confidence. Figure: the three steps as a flow.
  2. Worked inference (M page 82): $x = [1, 2.5, 1.8]^T$, logits $(1.2, 2.5, 0.8)$ given
     (the trained $W$ is not on the page), $e^z \approx 3.32, 12.18, 2.23$, sum 17.73,
     $\hat{y} \approx (0.187, 0.687, 0.126)$ (checked), class 2 at 68.7%. Drawn worked
     example. Kept question 01:20:25 (does this mean every feature is "part of" class 2?
     No: the model has learned a rule from labelled examples and applies it to a new one).
  3. Training is preparing for an exam: taught the principles, tested on new problems; the
     result shows how well the training went (the class's analogy, two or three sentences).
  4. What generalising means, on the tiny data set. The four training points; a new point
     $(5, 10)$ the model never saw. Demo (canvas, added): the plane coloured by the class a
     linear softmax model picks, trained on the four points with $B = 2$, $\eta = 0.1$, in
     order; a slider for epochs (1, 10, 50, 100, 500) shows the regions settle. Checked
     numbers: after epoch 1 all four points are predicted class 1 (loss 1.138); by epoch
     100 all four are right (loss 0.301); at 500 the loss is 0.089 and $(5, 10)$ falls in
     class 1's region. A static figure of the epoch 500 regions carries the idea without
     the script.
  5. Underfitting and overfitting. The class's story of a child made to memorise a class 3
     book, then failing on a slightly different paper (overfitting), and a child taught too
     little (underfitting). Figure: the usual three panels, too simple, about right, too
     wiggly, on made-up 2D points. **Correction, to confirm with the owner:** the class
     said too many training examples cause overfitting; the usual account (and the ML
     posts) is that overfitting comes from a model too flexible for its data or trained
     too long, and more data usually reduces it; underfitting comes from a model too
     simple to capture the pattern (or too little training). The post states the usual
     account and keeps the analogy. Link `ml/week-04/09-bias-variance-and-overfitting`.
     The symptom to look for: high training accuracy, low test accuracy (M page 92).
  6. Regularization, named. Penalising the weights to curb overfitting, to come later in
     the course; link `ml/week-05/01-regularization-and-ridge-regression`. The class named
     batch normalization and early stopping; the post names early stopping, weight decay
     and dropout as the usual ones (added) and says batch normalization is mainly a way to
     make training stable that has a mild regularizing side effect (added, to confirm).
  7. Learning from known points. The class's school example of solving equations by
     drawing their graphs. As spoken it does not quite work (two equations in
     $X_1, X_2, Y$); the post keeps its point in a cleaner form (added): two known points
     fix the slope and intercept of a line, then the line predicts $y$ for a new $x$.
     Figure: two points, the line through them, a new $x$ read off. Training does the same
     with many points and many weights.
  8. What to remember; Test yourself.
- Kept questions: 01:20:25.
- Added beyond the lecture: the decision-region demo and its numbers; the corrected
  over/underfitting account; regularization methods; the cleaned-up graph example.
- Links: post 04, `dnn/week-01/04-how-a-model-learns-from-its-error` (holding a row back),
  `ml/week-02/06-judging-a-model-and-the-workflow` (training and test set).

### 06-scoring-a-multi-class-model.md: "Scoring a multi-class model: per-class metrics, averages and top-K"

- Time: 01:32:25 to 01:48:26.
- Pages: M 84 to 88.
- Headings:
  1. Whole picture: the binary metrics carry over, with two additions: compute them per
     class (one-vs-all), then average. Reminder of accuracy, precision, recall, F1 with a
     link to the week 4 metrics post and `ml/week-01/03-when-the-data-is-wrong`.
  2. The K x K confusion matrix (M page 85). Figure: the 3 x 3 table, rows actual, columns
     predicted, diagonal shaded; row sums 50, 50, 50; column sums 52, 45, 53 (added; not
     printed on the slide). Accuracy $127/150 = 0.847$.
  3. One class against the rest. Figure: the same matrix three times (small multiples),
     each time folded around one class into TP, FN (rest of its row), FP (rest of its
     column), TN (everything else). For class 1: TP 45, FN 5, FP 7, TN 93.
  4. Per-class precision, recall, F1. **Correction:** in class the precision for class 1
     was worked as 45/50 = 0.9 and the recall as 45/52; with rows as the actual class it
     is the other way round: precision $45/52 = 0.865$ (column), recall $45/50 = 0.90$
     (row), as one student answered (5 + 2 = 7 false positives). Full table, all checked:
     precision 0.865, 0.844, 0.830; recall 0.90, 0.76, 0.88; F1 0.882, 0.800, 0.854. Kept
     instructor's questions 01:36:41 to 01:39:28. A memory aid (added): precision reads
     down a column, recall along a row.
  5. Macro average (M page 87): simple mean; macro precision 0.847, macro recall 0.847,
     macro F1 0.846. Note (added): with equal class sizes, macro recall equals accuracy.
     Kept question 01:40:42 (what if the model gives every class 0.33?): the instructor's
     point kept (the metrics only report what the model did; fix the model, not the
     numbers); the post adds what really happens: with a tie, argmax picks one class
     (the first, in NumPy), so every example is called that class: its recall is 1, the
     others' 0, the others' precision cannot be computed (0/0), and the loss is
     $\ln 3 = 1.099$ (link post 03).
  6. Weighted average and class imbalance. $w_k = N_k/N$. The class's cat, dog, tiger
     numbers changed during the example and its weights did not add to 1; the post uses
     the first set (10 cats, 40 dogs, 30 tigers, $N = 80$, weights 0.125, 0.5, 0.375) with a
     made-up confusion matrix (added, all checked): rows actual cat (6, 3, 1), dog
     (2, 36, 2), tiger (2, 4, 24); precision 0.600, 0.837, 0.889; macro 0.775, weighted
     0.827; accuracy 0.825. Side-by-side figure of the two averages. When to use which:
     macro when every class matters equally (it exposes the weak rare class), weighted to
     reflect the data's mix. Link `ml/week-01/03-when-the-data-is-wrong` (class imbalance).
  7. Top-K accuracy (M page 88). Definition; the inference example of post 05 (class 2
     0.687, class 1 0.187, class 3 0.126) as top-1, top-2, top-3. When probabilities are
     close (logits 0.50, 0.58, 0.52 give 0.322, 0.349, 0.329, added numbers for the class's
     on-screen example) top-1 hides that the model is unsure. ImageNet reports top-5.
     Figure: ranked bars with the top-K cut moving.
  8. What to remember; Test yourself (e.g. precision and recall for class 3 from the
     matrix).
- Kept questions: 01:40:42; instructor's questions 01:36:41, 01:38:21, 01:38:35, 01:38:59.
- Added beyond the lecture: the corrected class 1 values and full table; the folded
  matrices; the imbalanced example; the tie case; close-probability numbers.
- Links: week 4 metrics post, `ml/week-02/06-judging-a-model-and-the-workflow`, post 05.

### 07-the-module-side-by-side-and-in-code.md: "Regression, binary and multi-class side by side, and in code"

- Time: 01:48:26 to 01:54:41 (summary, the comparison tables); 01:54:41 to 02:07:57 (the
  notebook, both parts, and what comes next).
- Pages: M 89, 91, 92 (left for self-study in class; given briefly), 94, 95, 96, 97, 98,
  99; notebook cells 1 to 15 (`materials.md`).
- Headings:
  1. The multi-class loop in one picture (M page 89 redrawn: data, K neurons with softmax,
     cross-entropy, mini-batch SGD, iterate). The only new piece against binary is one-hot
     labels and softmax.
  2. Three linear models in one table. Merge M pages 94, 95 and 97 into one table:
     regression, binary, multi-class: output, activation (identity, sigmoid, softmax),
     loss (MSE, BCE, CCE), output neurons, weights (vector or matrix), evaluation (MSE,
     RMSE, $R^2$; accuracy, precision, recall, F1; confusion matrix, top-K, macro and
     weighted), usual learning method, examples. Links `ml/week-04/07-scoring-a-regression-model`,
     week 3 posts (regression), week 4 posts.
  3. Gradient descent variants (M page 96) as a compact table (examples per update,
     iterations per epoch, noise, memory, best for). Link post 04.
  4. Practical tips and a debugging checklist (M pages 91, 92), as a short table: learning
     rate, initialisation, batch size, shuffle, scaling, stable softmax; symptoms and what
     to check.
  5. Notebook part A: one sigmoid neuron on Breast Cancer Wisconsin. Walk the cells: load,
     80/20 stratified split (link `ml/week-01/03-when-the-data-is-wrong`), standard scaler
     fitted on training rows only (why: the test rows must not leak into training; the
     class's explanation), 30 features, 455 and 114 rows; weights `stddev=0.01`, bias
     zeros (the class said ones; the code says zeros); BCE with clipping so $\log 0$ never
     happens; `reshape(-1, 1)` makes the labels a column to match the output (the class's
     reason was unclear); 300 epochs at 0.05; `GradientTape` gives the gradients (one line
     on automatic differentiation, added). Loss 0.703 to 0.087 (epoch 1 near $\ln 2$),
     test accuracy 0.9737 (111 of 114). Figure: the loss curve redrawn from the printed
     values (epochs 1, 50, ..., 300).
  6. Notebook part B: softmax on Iris. Three classes, 4 features, 120 and 30 rows; $W$ 4 x 3
     and a separate bias $B$ (instead of the ones column); stable softmax; `tf.one_hot`
     inside the loss; 300 epochs at 0.1; loss 1.103 to 0.212 (epoch 1 near $\ln 3$),
     accuracy 0.90 (27 of 30). Loss curve figure from the printed values. Both use full
     batch gradient descent, every row each epoch, although the deck recommends mini-batch
     (one line; added: how the loop would change for mini-batches).
  7. What the notebooks show: both are linear networks with no hidden layer (notebook
     cell 15); module 5 adds hidden layers and nonlinear activations (next week, link to
     week 6 once written).
  8. What to remember; Test yourself.
- Kept questions: none from students in this range (the instructor's "any questions?" at
  02:06:52 had no answer).
- Added beyond the lecture: the merged table; the corrected bias remark; automatic
  differentiation in one line; mini-batch version of the loop.
- Links: posts 01 to 06; week 4 posts; `ml/week-03/06-feature-scaling`.

### Week page (index.md)

"Course notes" (each in one line): mid-sem solved problems to come for each topic
(00:01:06); RNNs are after the mid-sem, which runs up to CNNs (00:02:27, with kept question
00:02:16); plan for the remaining classes (00:02:50); attend live and stay with one
section (00:03:52); assignment on the portal (00:05:28); submission window of 10 days to two
weeks (00:05:44); the instructor's check on whether the class had worked the problems
(00:00:32); the class ended early (02:07:57). Link the mid-sem revision post.

## Questions from the lecture

All kept (nothing said is left out):

- Post 02: 00:38:40, 00:39:38; instructor asks 00:42:18.
- Post 03: 00:43:57, 00:53:24, 00:55:52; instructor asks 00:53:54.
- Post 04: 00:57:00, 01:01:15, 01:07:28, 01:08:32, 01:09:22, 01:14:17, 01:14:58, 01:17:03;
  instructor asks 01:03:55, 01:16:12, 01:18:32.
- Post 05: 01:20:25.
- Post 06: 01:40:42; instructor asks 01:36:41, 01:38:21, 01:38:35, 01:38:59.
- Post 07: instructor asks 02:06:52 (no questions).
- Week page: 00:02:16, 00:05:28, 00:05:44; instructor asks 00:00:32, 00:03:52.

## Shared terms (each defined once, in the post named)

| Term | Post |
| --- | --- |
| multi-class classification (reminder, link ml), K, one output neuron per class | 01 |
| design matrix with a ones column (reminder from week 3/4) | 01 |
| integer (label) encoding, one-hot encoding (reminders, link ml) | 01 |
| weight matrix $W$, parameter count $(d+1) \times K$ | 01 |
| logit, $Z = XW$ | 01 |
| softmax, argmax, translation invariance | 02 |
| stable softmax (subtract the largest logit), overflow | 02 |
| categorical cross-entropy | 03 |
| maximum likelihood (one line) | 03 |
| iteration, epoch, iterations per epoch | 04 |
| mini-batch $X_B$, $Y_B$, batch size $B$ (reminder) | 04 |
| nabla $\nabla$, gradient of CCE through softmax ($\hat{y} - y$) | 04 |
| computational graph | 04 |
| inference, confidence score | 05 |
| generalisation, underfitting, overfitting (reminder, link ml) | 05 |
| regularization (reminder), early stopping, batch normalization (named) | 05 |
| one-vs-all (one-vs-rest), per-class metrics | 06 |
| macro average, weighted average | 06 |
| top-K accuracy | 06 |
| identity activation | 07 |
| automatic differentiation (`GradientTape`), clipping | 07 |

Terms taught elsewhere get a one-line reminder and a link: sigmoid, binary cross-entropy,
logistic regression, batch, stochastic and mini-batch gradient descent, learning rate,
feature scaling and standardization, confusion matrix, accuracy, precision, recall, F1,
class imbalance, stratified split, training and test set, probability distribution,
chain rule.

## For the owner

1. **Corrected numbers in the worked mini-batch example (M pages 75 to 78).** The slide's
   logits row 2 is wrong, its softmax row 2 matches nothing, and one gradient entry is
   wrong even from its own numbers. Recommendation: the post shows the fully corrected
   chain (all numbers in post 04 above, recomputed for this map) and one aside naming the
   slide's slips, so the owner can match the post to the PDF. Page 35 (week 4's binary
   example, also flagged by the typist) is outside this week; the recap does not use it.
2. **The transcript's copy of $W^{(0)}$ has two rows swapped** (checked against the page
   picture). Recommendation: writers are told to take matrices only from `slides.md` and
   this map.
3. **Precision and recall for class 1 were swapped in class.** Recommendation: give the
   correct values (precision 0.865, recall 0.90) and say in one line that the live working
   swapped them.
4. **Overfitting "from too many examples".** Recommendation: state the usual account
   (model too flexible or trained too long; more data helps) and keep the class's
   memorising-child analogy, which fits the usual account.
5. **Batch normalization named as regularization.** Recommendation: name early stopping,
   weight decay and dropout as regularization, and batch normalization as a training aid
   with a mild regularizing effect.
6. **Overlap with week 7.** Week 7 finishes the deep feedforward numericals, including the
   cross-entropy derivative. Post 04 here derives $\partial \ell / \partial z = \hat{y} - y$
   for softmax with CCE in about six lines, because a student asked why no log appears.
   Recommendation: keep the short derivation here; week 7 links back to it.
7. **Seven posts.** More than the usual four to six, because the week has two long worked
   stretches (softmax plus loss, and the mini-batch step) and two separate wrap-ups
   (metrics, and the tables plus notebook). Recommendation: keep seven. If fewer are
   wanted, post 05 could fold into post 04 and post 06, but post 04 is already long.
8. **No new slide pictures proposed.** Every figure in the deck is simple enough to redraw.

## Main session review (2026-12-19)

Read against the other weeks' maps. Decisions taken here, binding on writers:

- No new sample post: the subject's voice was approved on week 1 post 01.
- Week 4's file names, for links: 01-one-gradient-descent-step-on-three-patients, 02-from-regression-to-classification, 03-the-sigmoid-and-logistic-regression, 04-binary-cross-entropy, 05-stochastic-gradient-descent-by-hand, 06-judging-a-classifier.
- Post 04 keeps the short softmax with CCE derivation; week 7 links back.
