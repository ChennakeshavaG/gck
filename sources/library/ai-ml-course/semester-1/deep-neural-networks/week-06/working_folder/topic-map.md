# Topic map: DNN lecture 6 (posts in week-06)

Drafted 2026-12-19 by a helper agent, reviewed by the main session, and approved by the owner on 2026-12-19 with all its recommendations.

Blog folder: `src/content/library/ai-ml-course/semester-1/deep-neural-networks/week-06/`
(not created yet). Date for the posts: 2026-12-06, the day of the lecture.

Sources:

- `transcript.md`, the whole recording, 00:00:06 to 02:19:22, cleaned in seven parts.
  Parts 6 and 7 overlap from 01:56:12 to 01:58:15 (batch prediction, depth and width, the
  start of the overfitting analogy appear in both); use either copy. Small gaps between
  parts (00:22:15 to 00:22:20, 00:38:30 to 00:39:32, 00:57:30 to 00:58:38, 01:17:05 to
  01:18:14, 01:37:36 to 01:38:44) each fall inside one post's range.
- `slides.md`: the 67-page module 5 deck (`module5-dfnn.pdf`, "M page N"). Pictures worth
  keeping in `slides/`: pages 5, 6, 8, 11, 18, 58. No handwriting in the PDF.
- `materials.md`, three files:
  - the class notes (`dfnn-class-notes.pdf`, 15 pages, "notes page N"). Section 6 (pages 6
    to 9) is the 2-3-2-1 sigmoid network the class worked from 00:51:59 to 01:26:40.
  - `neural-modelling.docx` ("the docx"): its "Simplified Math Example: One Neuron" is what
    the class worked from 00:23:38 to 00:51:59. Its XOR network (OR and NAND sigmoid
    neurons, weights of plus or minus 20) and its analogy sections were not opened in class.
  - the numerical deck (`module5-dfnn-numerical.pdf`, 81 pages). **Not used this week.**
    The week 7 class works it (the 2-3-2 ReLU and sigmoid network, BCE, the dead ReLU, the
    update, gradient flow through four sigmoid layers, the sizing examples, the derivative
    tables); the week 7 map takes it. Week 6 only mentions, at 01:44:57, that those
    numericals use BCE and CCE.
- Handout, session 5: "MLP as a solution for XOR; hidden layers and non-linearity; forward
  propagation (vectorization and algorithm); define loss functions and compute the error;
  backward propagation; weight updation using gradients; impact of depth and width". The
  handout's demo (MLP from scratch, XOR, depth and width on the decision boundary) was not
  run in class.

The lecture: a recap of hidden layers, depth and the representational space, with
questions on how a hidden layer differs from the feature transformations of polynomial
regression; one sigmoid neuron trained by hand for one step (forward pass, loss, the chain
rule link by link, the update, a second pass); the 2-3-2-1 network of the class notes, its
forward pass layer by layer, the three rules for backpropagation, and the update of its 20
parameters; then the module deck: activation functions and their properties, the vanishing
gradient and why ReLU helps, the four components and the layer-wise computation, parameter
counts, the training algorithm, backpropagation as dynamic programming, predictions, depth
and width, the universal approximation theorem, design decisions, and practice (initial
weights, hyperparameters, preprocessing, early stopping, diagnosing training).

## Corrected values used in this map

Every number below was recomputed (a short Python script, sigmoid in full precision, and a
finite-difference check of one gradient). Where the class or a source is wrong, the map
gives the right value and the post says so in one line.

- **The one-neuron example (the docx and the class).** The docx rounds
  $\sigma(1.1) = 0.750260$ to 0.75 and carries the rounded value through. Its chain is
  right for that rounding: $L = 0.00125$, $\partial L/\partial y = -0.05$,
  $\partial y/\partial z = 0.1875$, $\partial L/\partial w = -0.01875$,
  $\partial L/\partial b = -0.009375$, $w = 0.501875$, $b = 0.1009375$. In full precision:
  $L = 0.001237$, $\partial L/\partial y = -0.04974$, $\partial y/\partial z = 0.18737$,
  $\partial L/\partial w = -0.018640$, $\partial L/\partial b = -0.009320$,
  $w = 0.501864$, $b = 0.100932$. The posts use the class's rounded chain (it is what the
  class and an exam answer would write) and give $\sigma(1.1) = 0.7503$ and the exact
  gradients in one line.
- **Pass 2 of the one-neuron example** (00:49:06, not finished in class): from the docx's
  weights, $z_2 = 0.501875 \times 2 + 0.1009375 = 1.1046875$, $y_2 = 0.751137$,
  $L_2 = 0.001194$, down from 0.00125 (0.001237 exact). Continuing with $\eta = 0.1$, the
  loss first falls below the class's threshold 0.0001 after 81 updates, with
  $y \approx 0.786$. Each step is small because the sigmoid's slope and the error are both
  small.
- **The 2-3-2-1 network (notes pages 6 to 9).** Every number in the notes is right: $z$ of
  layer A 0.6, $-0.22$, 0.19; outputs 0.645656, 0.445221, 0.547358; layer B $z$ 0.014540,
  0.108429, outputs 0.503635, 0.527081; output $z = 0.244057$, $o = 0.560713$;
  $L = 0.057558$; $d_o = -0.083571$; layer B $d$ $-0.012535$, 0.006249; layer A $d$
  $-0.001146$, 0.000308, 0.001862; every gradient and new value in the tables on notes
  pages 8 and 9; after the update $o = 0.576979$ and $L = 0.052171$. A finite-difference
  check of the gradient of the weight from $x_1$ to $a_1$ gives $-0.000573$, the same as
  Rule 3. Added for the posts: with $\eta = 0.1$ instead of 0.5 (the notes' practice
  question) the new output is 0.563977 and the loss 0.056456, a smaller drop; repeating the
  $\eta = 0.5$ step gives $o$ = 0.683 after 10 steps, 0.823 after 50, 0.864 after 100 and
  0.899 after 500.
- **Spoken slips in the 2-3-2-1 set-up:** the output weight from $b_2$ is $-0.3$ (heard as
  $-0.6$ and later 0.3); layer B's second bias is $-0.05$ (heard as $-0.65$); the carried
  error into $b_2$ uses $-0.3$.
- **The parameter count of the class network is 20, not 35.** At 00:58:38 the layer sizes
  were spoken as 3, 4, 3, 1, and at 01:41:51 the count was given as
  $3 \times 4 + 4 + 4 \times 3 + 3 + 3 \times 1 + 1 = 35$. Those sizes are the real sizes
  2, 3, 2, 1 with a bias node added to each layer before the output. Counting the bias as a
  node and then adding $n_\ell$ biases again counts every bias twice and invents weights
  into bias nodes. The right count is $(2 \cdot 3 + 3) + (3 \cdot 2 + 2) + (2 \cdot 1 + 1)
  = 9 + 8 + 3 = 20$, as the class itself counted at 01:23:36 and as notes page 3 has it.
- **M page 21:** $784 \to 256 \to 128 \to 10$ gives 200,960, 32,896, 1,290, total 235,146:
  right. The notes' practice network $10 \to 20 \to 5 \to 1$ gives 220, 105, 6, total 331:
  right. "3-layer architecture" on M page 21 counts the three layers that have weights
  (two hidden and the output), as M page 18's notation does; the network has two hidden
  layers.
- **M pages 26, 32, 35, 36: the batch size is divided twice.** M page 32 defines the output
  error signal as $\delta^{(L)} = \partial J/\partial Z^{(L)} = \frac{1}{B}(\hat{Y} - Y)$,
  with the $\frac{1}{B}$ of the average already inside. The backward step (M page 34,
  $\delta^{(\ell)} = (\delta^{(\ell+1)} W^{(\ell+1)T}) \odot \sigma'$) is linear, so every
  $\delta^{(\ell)}$ carries that $\frac{1}{B}$. Then M pages 26, 35 and 36 divide by $B$
  again: $\frac{\partial J}{\partial W^{(\ell)}} = \frac{1}{B} H^{(\ell-1)T}\delta^{(\ell)}$.
  The gradients come out $B$ times too small (32 times for $B = 32$). Either convention is
  correct on its own: keep $\delta^{(L)} = \hat{Y} - Y$ (one row per example, no
  $\frac{1}{B}$) and divide once in the gradient, or keep the $\frac{1}{B}$ in
  $\delta^{(L)}$ and drop it from the gradient. The posts use the first, which matches the
  class's three rules for one example, M page 39's single-example update, and notes
  page 4 ("divided by batch size for a batch").
- **M page 10's definition of non-linearity** says $f$ is non-linear if
  $f(ax_1 + bx_2) \neq af(x_1) + bf(x_2)$ "for all" $a, b, x_1, x_2$. The quantifier is the
  wrong way round: $f$ is linear when the equality holds for all choices, and non-linear
  when it fails for at least one. (For the sigmoid it even holds by accident at some
  points.) Checks for the post: $\sigma(1 + 1) = 0.881$ but $\sigma(1) + \sigma(1) = 1.462$;
  $\text{ReLU}(-1 + 1) = 0$ but $\text{ReLU}(-1) + \text{ReLU}(1) = 1$.
- **An epoch** was defined at 00:47:32 as "one forward pass and one backward pass". That is
  true here only because the data set has one example. An epoch is one pass over all the
  training examples; with $N$ examples and batch size $B$ it holds $\lceil N/B \rceil$
  updates (week 5 post 04 has the formula).
- **Other statements corrected in the posts** (each in one line, details under the post):
  multi-class output is softmax, not sigmoid (02:04:29; M page 50); the universal
  approximation theorem says one wide enough hidden layer can approximate any continuous
  function, and the practical point is that depth reaches the same with far fewer units
  (02:01:23); the exploding gradient comes from multiplying many factors larger than 1
  (02:02:26); ReLU avoids the vanishing gradient because its slope is exactly 1 for
  positive $z$, not because the slope is cheap to compute (02:05:31); the dying ReLU is a
  neuron whose $z$ is negative for every input, so its output and its gradient are always
  0 (02:06:35); adaptive learning-rate methods (AdaGrad, RMSProp, Adam) set a step for each
  parameter from its past gradients, not one rate per layer (02:08:39); underfitting is
  cured by a bigger model or longer training, not more data (02:14:50; M page 59); the
  zeros of ReLU's sparse activation are in the activations, not in a weight vector
  (01:37:36); the validation set and the test set are separate (02:11:45); batch
  prediction runs a whole held-out test set through one matrix pass, and the test set is
  not taken from a training batch (01:55:10).

## What the Library already holds

Paths: ml under `introduction-to-machine-learning/`, mfml under
`mathematical-foundation-to-machine-learning/`, dnn under `deep-neural-networks/`.

Much of this lecture's first half and its last half hour recap earlier weeks. The recaps
are kept (nothing said is left out) but told briefly with a link; the words go on what is
new: training a network with hidden layers.

- dnn week 1: `01-what-deep-learning-is` (layers, depth as "more than one hidden layer",
  the chain $h_2 = f(f(x))$, edges then shapes then faces); `04-how-a-model-learns-from-its-error`
  (four core components, MSE, BCE introduced); `05-why-deep-learning-and-how-a-network-trains`
  (backpropagation, the chain rule refresher, the vanishing gradient in one paragraph).
- dnn week 2 (map approved by the main session): `04-xor-and-the-activation-function`
  (XOR, stacking linear layers stays linear with numbers, sigmoid, tanh and ReLU with
  formulas and a demo); `05-hidden-layers-bend-the-boundary` (projecting to a new space,
  the XOR network set by hand, "nothing is projected back", the link to polynomial
  regression). Week 6 links back for XOR and the representational space.
- dnn week 3: `02-the-update-rule-by-the-chain-rule` (the chain rule for one linear neuron
  with MSE, "the loss holds no $w$", the chain of boxes), `03-the-matrix-form`,
  `06-scoring-the-model-and-practical-tips` (early stopping on a curve, "zeros fail with
  hidden layers, taught in week 6", a debugging checklist).
- dnn week 4: `03-the-sigmoid-and-logistic-regression` (the sigmoid's derivative derived,
  peak 0.25), `04-binary-cross-entropy` (the one-neuron BCE gradient, $(\hat{y} - y)x$),
  `05-stochastic-gradient-descent-by-hand` (batch, SGD, mini-batch).
- dnn week 5: `02-softmax`, `03-categorical-cross-entropy`,
  `04-one-step-of-mini-batch-sgd-by-hand` (the softmax with CCE gradient, iterations per
  epoch), `05-inference-and-generalising` (argmax inference, the memorising-child analogy,
  overfitting and underfitting, regularization named).
- ML: `ml/week-04/08-polynomial-regression-and-basis-functions` (powers of $x$ as columns),
  `ml/week-03/06-feature-scaling` (min-max, z-score), `ml/week-03/03-cleaning-data-and-missing-values`
  (imputation), `ml/week-03/07-feature-engineering-binning-and-encoding` (one-hot, label
  encoding), `ml/week-04/03-gradient-descent`, `ml/week-04/06-batch-stochastic-and-mini-batch`,
  `ml/week-04/09-bias-variance-and-overfitting` (early stopping, the gap between curves),
  `ml/week-05/01-regularization-and-ridge-regression` (weight decay is the ridge penalty),
  `ml/week-02/06-judging-a-model-and-the-workflow` (validation set).
- mfml: `mfml/week-01/05-matrices-and-row-operations` (matrix product, transpose),
  `mfml/week-03/02-inner-products` (dot product).
- `mid-sem-revision/02-deep-neural-networks`: past papers set "a small deep feedforward
  network" every year (forward pass, parameter counts, vanishing gradient, the NumPy forward
  and backward pass). Link from the week page.
- Week 7 (mapped in parallel) works the numerical deck: link to its posts by the file names
  in its map for BCE with sigmoid through a network, the dead ReLU worked in numbers,
  gradient flow through four sigmoid layers, the network-sizing rules, and the derivations
  of the tanh, softmax and loss derivatives.

Terms already taught and only reminded here: forward pass, backpropagation, chain rule,
vanishing gradient (week 1); MLP, activation function, sigmoid, tanh, ReLU, XOR,
representation (week 2); epoch, learning rate (week 2 post 03); pre-activation,
logistic regression (week 4); softmax, CCE, argmax, mini-batch (weeks 4, 5); overfitting,
underfitting, early stopping, validation set, feature scaling, imputation, one-hot encoding,
polynomial regression (ML).

## Posts

Six posts, picture first (the `visuals` skill), about 2,000 to 2,500 words each (post 01
shorter, post 04 longer). No new sample post: the subject's voice was approved on week 1
post 01. The core of the week is posts 02 to 04: training a network by hand, which is what
the mid-sem asks.

### 01-what-a-hidden-layer-adds.md: "What a hidden layer adds: learned features and the bend"

- Time: 00:01:34 to 00:23:34 (the recap of the course so far; the MLP and hidden layers;
  depth; each layer a function of the one before; stacking stays linear; XOR and the
  representational space; the questions on representational space, polynomial regression,
  Gaussian transformation and kernels; a neuron is linear regression plus an activation,
  and with a sigmoid it is logistic regression); 00:11:36 to 00:12:37 (what comes next:
  how such a network learns); 01:26:40 to 01:29:09 (back to the deck: linear models, XOR,
  input space and hidden space).
- Slides: M pages 4, 5, 6, 7, 8, 10, 15 (the DFNN definition). Notes pages 1 and 2.
- Headings:
  1. Where this week sits (00:01:34 to 00:03:43): perceptron, XOR, regression and
     classification with one neuron are done; this week trains networks with hidden
     layers. Figure: the course strip from week 1 post 02 with weeks 1 to 5 ticked and
     week 6 highlighted (small).
  2. The deep feedforward network (M page 15, 00:03:43 to 00:07:46). A brief recap with
     links: hidden layers between input and output; depth is the number of hidden layers
     (link `dnn/week-01/01-what-deep-learning-is`); one hidden layer is usually not called
     deep, though M page 15 defines a DFNN with "one or more" (one line on the two uses);
     $h_1 = f(x)$, $h_2 = f(h_1)$, $\hat{y} = f(h_2) = f(f(f(x)))$. Figure: slide 18's
     network redrawn small, input, hidden 1, hidden 2, output, with the chain written under
     it. One line on the bias input with weight fixed to 1 (00:04:43; the captions are
     unclear: the post says the bias is a weight on an input fixed at 1, as week 2 taught).
  3. Without a bend, layers collapse (00:08:28; M page 10). One-line reminder of week 2
     post 04's numbers and link. Then M page 10's definition, stated correctly (see
     "Corrected values"), with the two checks ($\sigma(2) = 0.881$ against
     $\sigma(1) + \sigma(1) = 1.462$; ReLU at $-1$ and 1). Figure: a two-panel check, a
     straight line where $f(1 + 1) = f(1) + f(1)$ holds and the sigmoid where it fails.
  4. The representational space (00:09:33 to 00:16:36; M pages 5, 6, 8; 01:27:07 to
     01:29:09). Each hidden layer gives every input new coordinates; the hope is that in
     some layer's coordinates one line splits the classes. Figure: M page 8 redrawn
     (input space, hidden space, the line marked "separable"). The names: hidden space,
     representational space, latent space (01:28:08). The point $(1, 2)$ written as
     $(1, 2, 0)$ in three dimensions (00:14:36): the point is the same, only its
     description changes. Kept questions 00:13:19, 00:16:30 (the instructor preferred
     "space" to "dimension"; added one line: a layer's space has as many dimensions as the
     layer has neurons, which can be more or fewer than the inputs). For XOR set by hand,
     link `dnn/week-02/05-hidden-layers-bend-the-boundary` and do not repeat it. One line
     on 00:11:36: the input and output spaces are not "the same" and nothing is projected
     back; link week 2 post 05, which settles this.
  5. Hand-made features against learned ones (kept questions 00:16:50 and 00:20:16, with
     00:17:04 to 00:21:56). Polynomial regression: $x = 1, 2, 3, 4$ becomes $x^2 = 1, 4, 9,
     16$ and $x^3 = 1, 8, 27, 64$. The Gaussian transformation:
     $e^{-(x - \mu)^2 / (2\sigma^2)}$, each point placed by its distance from a centre $\mu$
     (one-line reminders of mean and standard deviation, link `ml/week-03/06-feature-scaling`).
     Then the precise answer, added (the class's answer was muddled; see "For the owner"):
     both are non-linear in $x$, so the fitted curve bends; both are linear in the
     weights, so they are still fitted as linear regression; and a person chooses them
     before training. A hidden layer also makes non-linear features, but its features have
     weights inside the bend and are learned from the data. $(x - \mu)/\sigma$ on its own is
     standardisation, a straight-line rescaling that adds no bend. The question "is it a
     change of basis?" answered in one added line: the weights do a linear map (a change
     of coordinates, as in mfml); the activation then bends it, which no change of basis
     can. Table: transformation, bends the curve in $x$?, linear in the weights?, who
     chooses it (polynomial, Gaussian basis, standardisation, a hidden layer). Link
     `ml/week-04/08-polynomial-regression-and-basis-functions`. RBF and Laplace kernels
     named in one line as more hand-chosen transformations of the same kind.
  6. A neuron is linear regression plus a bend (00:21:56 to 00:23:34): $y = w_1x_1 + w_2x_2
     + b$, then $y = \frac{1}{1 + e^{-(w_1x_1 + w_2x_2 + b)}}$, which is logistic
     regression (link `dnn/week-04/03-the-sigmoid-and-logistic-regression`). A network is
     many of these, layer on layer. Leads to post 02: how such a network learns its
     weights (00:11:36 to 00:12:37).
  7. What to remember; Test yourself (check linearity of $f(x) = 3x$ and $f(x) = x^2$ with
     numbers; say which of four transformations is linear in the weights; trace input
     $(1, 1)$ through the docx's XOR network: OR neuron $z = 20 + 20 - 10 = 30$, NAND
     neuron $z = -20 - 20 + 30 = -10$, output $z = 20 \cdot 1 + 20 \cdot 0 - 30 = -10$, so
     about 0; one line that this is a different hand-set XOR network from week 2's).
- Kept questions: 00:13:19, 00:16:30, 00:16:50, 00:20:16.
- Added beyond the lecture: the corrected definition of non-linearity with checks; the
  precise answer on hand-made against learned features; the change-of-basis answer; the
  docx XOR trace as an exercise.
- Links: `dnn/week-01/01`, `dnn/week-02/04`, `dnn/week-02/05`, `dnn/week-04/03`,
  `ml/week-04/08`, `ml/week-03/06`; post 02.

### 02-one-neuron-trained-by-hand.md: "One neuron trained by hand: the forward pass, the chain rule and the update"

- Time: 00:23:38 to 00:51:59.
- Sources: the docx, "Simplified Math Example: One Neuron". No slides were shown.
- Headings:
  1. Training is two passes (00:26:06 to 00:28:13): the forward pass predicts and measures
     the loss; the backward pass (backpropagation) finds how to change each parameter, and
     gradient descent changes it. Figure: one neuron as a computational graph, $x$ and $w$
     into $\times$, $+ b$ gives $z$, $\sigma$ gives $y$, with $t$ into the loss box; forward
     arrows above in one colour, backward arrows below in another. Reminder and link to
     `dnn/week-01/05-why-deep-learning-and-how-a-network-trains`.
  2. The problem: $x = 2$, $w = 0.5$, $b = 0.1$, sigmoid, $t = 0.8$,
     $L = \frac{1}{2}(y - t)^2$ (00:25:03). Why the half (it cancels when differentiated;
     link `dnn/week-03/02-the-update-rule-by-the-chain-rule`). One line: this pairs a
     sigmoid with squared error, as the class did; week 4 post 04 explains why BCE is the
     usual partner for a sigmoid output, and the method below is the same for either.
  3. The forward pass, drawn (00:29:15 to 00:31:16): $z = 1.1$, $y = \sigma(1.1) \approx
     0.75$ (0.7503), $L = 0.00125$. Step panels.
  4. The only thing that can change is the parameters (instructor's question 00:31:16): the
     input and target are data. The update rule $w_{new} = w_{old} - \eta\,\partial
     L/\partial w$ and the same for $b$ (00:32:20 to 00:33:26). The class's slip "so the
     error goes up" is written as "goes down" without comment.
  5. The loss holds no $w$ (instructor's question 00:34:27): $L$ is written in $y$; $y$ in
     $z$; only $z$ holds $w$ and $b$. So the derivative is found one link at a time
     (00:35:28, 00:38:30). Figure: the chain $w \to z \to y \to L$ with each link's local
     slope under its arrow (the same picture as week 3 post 02, now with a $\sigma$ box).
  6. The three links, worked (00:39:32 to 00:42:38): $\partial L/\partial y = y - t =
     -0.05$ (the 2 from the square cancels the half; the derivative of the constant $t$ is
     0; instructor's question 00:35:28); $\partial y/\partial z = \sigma(z)(1 - \sigma(z)) =
     0.1875$ (one-line reminder and link to week 4 post 03, where it is derived; here it is
     used); $\partial z/\partial w = x = 2$; $\partial z/\partial b = 1$. Multiply:
     $\partial L/\partial w = -0.01875$, $\partial L/\partial b = -0.009375$, set as aligned
     `$$` lines. The cancelling $dy$ and $dz$ (00:41:33) explained as notation, not
     algebra: it is the chain rule's product. One line with the exact values (see
     "Corrected values"). Added: what the signs mean: both gradients are negative, so the
     update raises $w$ and $b$, which raises $y$ towards 0.8.
  7. Why this is backpropagation (00:43:43 to 00:45:44): each quantity is a function of the
     one before, so the derivatives are found backwards and multiplied; a network with many
     layers is the same chain, longer. This is the bridge to post 04.
  8. The update and one epoch (00:47:32 to 00:48:34): $w = 0.501875$, $b = 0.1009375$
     with $\eta = 0.1$. Drawn worked example: old value, gradient, $\eta \times$ gradient,
     new value, for both. Epoch: one pass over the training data, which here is one
     example, so one forward and one backward pass (corrected definition, see "Corrected
     values"); 300 epochs runs the loop 300 times. Kept questions 00:46:10 and 00:46:21
     (the passes repeat until the loss is small).
  9. Pass 2 and when to stop (00:49:06 to 00:51:15): $z_2 = 1.1046875$, $y_2 = 0.751137$,
     $L_2 = 0.001194$ (added: the class did not finish it); repeat until the loss is below
     a threshold such as 0.0001 (added: 81 updates here). **Demo:** a one-neuron trainer
     on this problem: buttons "one step" and "ten steps", a learning-rate slider (0.1 to
     5), showing $w$, $b$, $y$ and $L$ after each step and a small loss-against-step
     curve; with a large rate the loss falls much faster. Before any script, a static
     table of steps 0, 1, 2, 10, 81.
  10. Is there a formula without the calculus? (kept questions 00:46:47 and 00:47:09): the
      update is the same rule as linear regression's in ML (link
      `ml/week-04/03-gradient-descent`); the shortcut for big networks is the three rules
      of post 04, which are this chain rule worked out once in general. Kept question
      00:48:48 (overfitting in deep learning: yes, post 06).
  11. What to remember; Test yourself (the same neuron with $x = 1$, $w = 0$, $b = 0$,
      $t = 1$, $\eta = 1$: $y = 0.5$, $L = 0.125$, $\partial L/\partial w = -0.125$,
      $w = 0.125$, $b = 0.125$; the exam shapes from 01:18:19: forward pass only, or the
      backward pass with the forward values given).
- Kept questions: 00:46:10, 00:46:21, 00:46:47, 00:47:09, 00:48:48; instructor's questions
  00:31:16, 00:34:27, 00:35:28, 00:51:15.
- Added beyond the lecture: the exact values; the meaning of the signs; pass 2 finished and
  the number of updates to the threshold; the corrected epoch; the demo.
- Links: `dnn/week-01/05`, `dnn/week-03/02`, `dnn/week-04/03`, `dnn/week-04/04`,
  `ml/week-04/03`; posts 04, 06.

### 03-a-2-3-2-1-network-forward.md: "A network with two hidden layers: the forward pass, the parameters, and predictions"

- Time: 00:51:59 to 01:08:49 (the 2-3-2-1 set-up, the parameter question, the forward
  pass layer by layer, the loss, "no shortcut for the forward pass"); 01:38:44 to 01:43:53
  (four components, mini-batches, layer-wise computation, parameter counts, the question
  on updating all parameters); 01:54:08 to 01:56:12 and its repeat in part 7 (predictions
  for one example and for a batch).
- Slides: M pages 15 to 21, 28 to 30, 41, 42. Notes pages 3, 6, 7, 10.
- Headings:
  1. The network (00:52:39 to 00:58:38). Figure: notes page 6's network redrawn with every
     weight on its arrow and every bias beside its neuron (inputs $x_1 = 0.5$,
     $x_2 = 0.8$; layer A $a_1, a_2, a_3$; layer B $b_1, b_2$; output $o$; target 0.9,
     $\eta = 0.5$). The weights as matrices $W_A$ (2 x 3), $W_B$ (3 x 2), $W_o$ (2 x 1),
     rows "from", columns "to". Note on symbols: the notes use $b$ both for a bias and
     for layer B's outputs; the post names layer B's neurons $b_1, b_2$ as the notes do
     and writes biases with a layer subscript ($\beta$ or "bias") to avoid the clash
     (writer's choice, stated once). The weights are random starting values (00:57:30).
  2. How many numbers does it learn? (instructor's question 00:59:44; 01:23:36). Each layer
     has (inputs x neurons) weights and one bias per neuron: $9 + 8 + 3 = 20$. Figure: the
     three blocks of parameters coloured by layer, with the count under each. The spoken
     3, 4, 3, 1 and 35 corrected in two lines (bias counted twice; see "Corrected
     values").
  3. One layer is one matrix product (M pages 18, 19, 01:38:44): $z^{(\ell)} =
     h^{(\ell-1)}W^{(\ell)} + b^{(\ell)}$, $h^{(\ell)} = \sigma(z^{(\ell)})$, $h^{(0)} = x$,
     $\hat{y} = h^{(L)}$; $n_\ell$ units in layer $\ell$, $W^{(\ell)}$ of shape
     $n_{\ell-1} \times n_\ell$; $L$ counts layers with weights. One-line reminder of the
     matrix product (link mfml). Note: the deck uses row vectors ($hW$); the docx and the
     week 7 numerical deck use column vectors ($Wa$, shape outputs x inputs); same numbers,
     transposed; say so once so week 7 reads easily.
  4. The forward pass, worked (01:00:50 to 01:06:47; notes page 7). Drawn worked example in
     three step panels, one per layer, each with its $z$ sums and sigmoid outputs (the
     tables of notes page 7), then the loss $\frac{1}{2}(0.5607 - 0.9)^2 = 0.057558$.
     Instructor's question 01:00:50 (layer one's calculation) and the $a_1$ line read out
     ($0.5 \cdot 0.2 + 0.8 \cdot 0.5 + 0.1 = 0.6$). The one principle: each layer's outputs
     are the next layer's inputs (01:06:47 to 01:08:49); there is no shortcut for the
     forward pass. The same layer A step written as one matrix product,
     $[0.5, 0.8]\,W_A + b_A = [0.6, -0.22, 0.19]$, to tie the table to heading 3.
  5. Many examples at once (M pages 16, 17, 20, 01:38:44): the design matrix $X$ ($N$ x
     $d$), mini-batches of $B$ rows (32, 64, 128 by GPU memory), $Z^{(\ell)} =
     H^{(\ell-1)}W^{(\ell)} + \mathbf{1}_B b^{(\ell)T}$, the bias added to every row
     (broadcasting, compared with adding one vector to every row of a table). Cost of one
     forward pass $O(B\sum_\ell n_{\ell-1}n_\ell)$ (M page 30). Link
     `dnn/week-03/03-the-matrix-form` and `dnn/week-05/04-one-step-of-mini-batch-sgd-by-hand`.
  6. Counting parameters in general (M page 21, 01:39:46 to 01:43:11): $n_\ell(n_{\ell-1}
     + 1)$ per layer; the MNIST network $784 \to 256 \to 128 \to 10$ with 235,146
     parameters (the instructor's "2,35,146" is Indian digit grouping, one line). Table of
     the three layers. Kept question 01:43:50 (all of them change on every update).
     Mid-sem note: this is a regular past-paper question; link the mid-sem revision post
     from the week page, not here.
  7. Using the trained network (M pages 41, 42; 01:54:08 to 01:56:12): prediction is the
     forward pass alone; regression reads the number; binary classification thresholds at
     0.5 (class 1 above, class 0 otherwise; the instructor's "class 2" is the deck's class
     0); multi-class takes the argmax (link `dnn/week-05/05-inference-and-generalising`).
     Example from notes page 10: after one update the network gives 0.577 for $(0.5, 0.8)$,
     so class 1. Batch prediction: stack the test examples as rows and run one forward
     pass. The class's example (a test set as 20% of a 250-row batch) corrected in one
     line: the test set is held out from the whole data before training; batch prediction
     just runs all of it at once.
  8. What to remember; Test yourself (count the parameters of $10 \to 20 \to 5 \to 1$:
     331; of a network with and without biases; the forward pass of a given 2-2-1 network;
     shapes of each $W$ for $784 \to 256 \to 128 \to 10$).
- Kept questions: 01:43:50; instructor's questions 00:59:44, 01:00:50.
- Added beyond the lecture: the corrected count and why 35 is wrong; the layer A step as
  one matrix product; the note on row and column vectors; the batch-prediction correction.
- Links: post 04 (the same network backwards), `dnn/week-03/03`, `dnn/week-05/04`,
  `dnn/week-05/05`, mfml matrices; week 7 (the numerical deck's 2-3-2 forward pass in
  column form).

### 04-backpropagation-by-three-rules.md: "Backpropagation through the network: three rules, the update, and why it is fast"

- Time: 01:08:49 to 01:26:40 (the three rules; the backward pass on the output, layer B and
  layer A; Rule 3 and the gradients; the update of all 20 parameters; the two methods; the
  question on errors and biases everywhere); 01:43:53 to 01:49:10 (other losses, the update
  rule, the mini-batch SGD algorithm, why the chain rule is needed); 01:50:11 to 01:54:08
  (the cost of backpropagation, dynamic programming); 02:15:55 to 02:16:55 (the example
  was SGD because it used one example).
- Slides: M pages 22 to 26, 31 to 36, 38, 39. Notes pages 4, 5, 8, 9.
- Headings:
  1. Why rules (01:08:49 to 01:09:52): taking every derivative by hand does not scale; the
     chain rule has a pattern, written once as three rules. Whole picture first. Figure:
     the 2-3-2-1 network with forward values in one colour and, flowing back, the $d$
     values in another.
  2. The error term $d$: how much the loss changes when a neuron's $z$ changes
     ($d = \partial L/\partial z$, notes page 1 "how much it should change"). The three
     rules (notes page 5; 01:09:52 to 01:12:55) in a boxed block, plain and in TeX. The
     slope of a sigmoid neuron is out(1 - out), read off the forward pass, so no
     derivative is recomputed (01:19:25 to 01:20:27).
  3. Where the rules come from (added; the class gave them as a recipe). Rule 1 is the
     one-neuron chain of post 02 stopped at $z$: $(o - t) \cdot o(1 - o)$. Rule 2 for
     $b_1$: $z_o$ depends on $b_1$'s output through the weight 0.6, so
     $\partial L/\partial z_{b_1} = d_o \cdot 0.6 \cdot b_1(1 - b_1)$; a neuron feeding
     several neurons adds one such term for each (the sum). Rule 3: $\partial z_j/\partial
     w_{ij}$ is the input that weight multiplies, $\text{out}_i$; for the bias it is 1.
     Figure: one hidden neuron with its outgoing arrows, the $d$ values coming back along
     them, weighted, summed, times the slope.
  4. The backward pass, worked (01:12:55 to 01:22:33; notes page 8). Drawn worked example:
     $d_o = -0.083571$; layer B table (carried error, slope, $d$); layer A table. Kept the
     instructor's explanation of the weighted error for $a_1$ (01:21:29). Which rule where:
     Rule 1 at the output, Rule 2 in each hidden layer, Rule 3 for every weight, output
     and layer B weights included (01:22:33; the instructor said "at the input end"; the
     notes apply it to all, which is right). Answers the notes' practice question "why is
     $d_o$ negative": the output is below the target.
  5. The gradients and the update (notes pages 8, 9; 01:23:36). Table of all 20 gradients
     and old and new values. Figure: the network with each weight's change shown as an
     arrow up or down, small multiples by layer. Step 6, the check: a second forward pass
     gives $o = 0.576979$, $L = 0.052171$ (was 0.560713 and 0.057558). Kept question
     01:26:21 (every neuron has an error and every bias is updated). With $\eta = 0.1$ the
     loss only drops to 0.056456 (added, the notes' practice question). **Demo:** a
     network stepper for this example: "forward", "backward", "update" buttons light up
     each layer in turn and write its values on the nodes; "repeat" runs more steps and
     plots $o$ against step (0.683 after 10, 0.823 after 50, 0.899 after 500). Without
     script the page shows the static figure with all numbers. This is a new building
     block if built as a reusable network diagram; see "For the owner".
  6. Checking a gradient by nudging (added; M page 66 names gradient checking): raise the
     weight from $x_1$ to $a_1$ by a tiny amount, rerun the forward pass, and the loss
     changes by $-0.000573$ times the nudge, which is what Rule 3 gave. For the reader:
     this is the unit test for a backpropagation implementation.
  7. The same rules for a whole batch, in matrix form (M pages 32 to 36, 39; 01:47:46 to
     01:49:10). Rule 2 for a layer is $\delta^{(\ell)} = (\delta^{(\ell+1)}W^{(\ell+1)T})
     \odot \sigma'(Z^{(\ell)})$; Rule 3 is $H^{(\ell-1)T}\delta^{(\ell)}$; $\odot$ (the
     Hadamard product, element by element, new term) explained with a two-number example.
     The batch-size correction (see "Corrected values") stated plainly: divide by $B$
     once. Shape check: the gradient has the shape of $W$. Link
     `dnn/week-05/04-one-step-of-mini-batch-sgd-by-hand`.
  8. Any loss, the same process (01:43:53 to 01:44:57, 01:49:10; M pages 22, 23, 32): MSE
     for regression, BCE for binary, CCE for multi-class; only Rule 1 changes. M page 32's
     pairing: with BCE and a sigmoid output, or CCE and softmax, or MSE and no activation,
     $d_o = o - t$ with no slope factor (one line each, linking
     `dnn/week-04/04-binary-cross-entropy` and `dnn/week-05/04`). Table: loss, output
     activation, $d_o$. Week 7 works a BCE network in full; link it.
  9. The training loop (M pages 24 to 26, 01:44:57 to 01:47:46): the instructor's plain
     version first (forward: compute the output and the loss; backward: adjust the
     weights to reduce it), then the algorithm as a short code block (initialise; each
     epoch shuffle; each mini-batch forward, loss, backward, update). The class example
     was SGD because it used one example; a batch makes it mini-batch, all the data makes
     it batch gradient descent (02:15:55 to 02:16:55; link
     `dnn/week-04/05-stochastic-gradient-descent-by-hand`). Example from 01:47:01: 1,000
     examples in batches of 250 gives 4 updates per epoch.
  10. Why backpropagation is fast (M page 38; 01:50:11 to 01:54:08). The naive way: nudge
      each of $P$ parameters and rerun the forward pass, $P$ forward passes (235,146 for
      the MNIST network). Backpropagation: one forward and one backward pass, about twice
      a forward pass, because each $\delta$ is computed once and reused by every weight
      below it. Instructor's question 01:52:06 (why is it dynamic programming?): the
      factorial example, then the precise version, added: it is memoisation; each layer's
      $\delta$ is a stored subresult that the layer before it reuses. For the reader:
      like caching a computed value in a hash map instead of recomputing it on every
      call. Speed-up about $P/2$, roughly 100,000 for $P = 200{,}000$ (notes page 5).
  11. What to remember; Test yourself (the backward pass of a small 2-2-1 sigmoid network
      with forward values given, as the exam may set it, 01:18:19; one weight's gradient
      by Rule 3; the speed-up for a given $P$).
- Kept questions: 01:26:21; instructor's question 01:52:06; the exam question 01:18:14 is
  listed under the week page, and its answer shapes the Test yourself.
- Added beyond the lecture: the rules derived; the gradient check; the batch-size
  correction; the loss-activation pairing table; memoisation as the precise meaning of
  "dynamic programming"; the $\eta = 0.1$ comparison; the demo.
- Links: posts 02, 03, 05; `dnn/week-01/05`, `dnn/week-04/04`, `dnn/week-04/05`,
  `dnn/week-05/04`; week 7.

### 05-activation-functions-and-the-vanishing-gradient.md: "Choosing activation functions: slopes, the vanishing gradient and ReLU"

- Time: 01:29:09 to 01:38:44 (the formulas, the properties table, the vanishing gradient
  from the worked example, cost, typical use, different activations in different layers,
  why ReLU works, sparse activation); 01:49:10 to 01:50:11 (the derivatives, M page 37);
  02:02:26 to 02:03:27 (vanishing and exploding gradients, degradation, M page 47);
  02:05:31 to 02:07:38 (hidden-layer activations, M page 52).
- Slides: M pages 11, 12, 13, 37, 47, 52. Notes pages 2, 9 (the observation that errors
  shrink backwards).
- Headings:
  1. Four functions, one table (M pages 11, 12; 01:29:09 to 01:32:18). One-line reminder
     of sigmoid, tanh and ReLU with link to `dnn/week-02/04-xor-and-the-activation-function`;
     new here: leaky ReLU ($z$ for $z > 0$, a small slope such as $0.01z$ otherwise;
     added: the deck names it without a formula). Figure: small multiples of the four
     curves, each with its derivative drawn beneath it on the same $z$ axis. The
     properties table of M page 12 (range, zero-centred, differentiable, vanishing
     gradient, cost, typical use), with "zero-centred" explained (outputs spread around 0
     rather than all positive) and one note: the deck marks leaky ReLU zero-centred; its
     outputs are mostly positive with a small negative side, so "closer to zero-centred
     than ReLU" is the fair reading (see "For the owner").
  2. The slopes backpropagation multiplies (M page 37; 01:49:10 to 01:50:11):
     $\sigma'(z) = \sigma(z)(1 - \sigma(z))$ (link week 4 post 03 for its derivation),
     $\tanh'(z) = 1 - \tanh^2(z)$, $\text{ReLU}'(z) = 1$ if $z > 0$, else 0 (the value at
     exactly 0 is a convention, which is why the table says "not differentiable at 0").
     Peaks: 0.25, 1, 1. A few values: $\sigma'(0) = 0.25$, $\sigma'(2) = 0.105$,
     $\tanh'(0) = 1$, $\tanh'(2) = 0.071$. The full derivations of tanh are in the week 7
     material; link it. Exam use (01:30:12, 01:50:11): use the formula of the activation
     the question names.
  3. The vanishing gradient, seen in the worked network (01:32:18 to 01:34:23; notes page
     9's observation): $|d|$ went 0.0836 at the output, about 0.01 in layer B, about 0.001
     in layer A. Each layer back multiplies by a weight and a sigmoid slope of at most
     0.25. Figure: the three layers' $|d|$ as bars on a log scale. With 40 or 50 layers the
     early layers' updates are almost zero and they stop learning; the loss stops falling.
     Full treatment of what `dnn/week-01/05` sketched; link back. **Demo:** a depth
     slider (1 to 20 layers) and a choice of sigmoid, tanh or ReLU: bars show how big the
     signal is at each layer going back, using each function's peak slope and a weight of
     1 (sigmoid: $0.25^{10} \approx 10^{-6}$ after 10 layers; ReLU on its active side: 1).
     Static figure of the three cases at 10 layers without script. Week 7 works the
     4-layer numbers (0.2 per layer); link it.
  4. Why ReLU helps (M page 13; 01:36:32 to 01:37:36): slope exactly 1 for $z > 0$, so the
     signal passes unchanged on the active side (the correction of 02:05:31 in one line:
     the reason is the slope of 1, not that it is cheap); no exponential, so fast; sparse
     activation: a negative $z$ gives exactly 0, so many neurons output 0 for a given input
     (the zeros are in the activations; one line). Cost row of the table (01:34:23).
  5. The dying ReLU and leaky ReLU (M pages 13, 52; 02:06:35). Added, precise: a neuron
     whose $z$ is negative for every input outputs 0 and has slope 0, so no gradient ever
     reaches its weights and it never recovers. Leaky ReLU keeps a small slope for
     negative $z$, so the neuron can come back. PReLU and ELU named. Week 7 shows a dead
     neuron in numbers; link it.
  6. Different layers, different functions (01:35:23, M page 52 table, 02:05:31 to
     02:07:38): hidden layers ReLU by default (leaky ReLU in deep networks, tanh in small
     ones); output layer by the task (identity, sigmoid, softmax; post 06 has the output
     design). Table: M page 52 (when to use, avoid when), with the deck's "ReLU: avoid in
     very deep networks (dying ReLU)" explained: the risk there is dying, not vanishing.
     Sigmoid in hidden layers saturates (added: "saturates" means the curve is flat at
     both ends, so the slope is near 0).
  7. When gradients grow instead: exploding gradients and degradation (M page 47; 02:02:26
     to 02:03:27). Added, precise: the same product of many factors, each larger than 1
     (large weights), grows exponentially, steps become huge and the loss turns NaN or
     infinite; fix by gradient clipping (cap the gradient's size) and careful initial
     weights. The class's description ("error direction opposite, weights increase then
     decrease") is replaced by this. Degradation: very deep plain networks can have higher
     training error than shallower ones; residual (skip) connections fix it, taught with
     ResNet after the mid-sem (one line).
  8. What to remember; Test yourself (compute $\sigma$, $\sigma'$, $\tanh'$, ReLU and
     ReLU' at given $z$; the signal after 5 sigmoid layers at peak slope, $0.25^5 \approx
     0.001$; which activation for the output of a 3-class problem).
- Kept questions: none from students in this range.
- Added beyond the lecture: the leaky ReLU formula; derivative values; the precise
  dying-ReLU and exploding-gradient explanations; "saturates"; the demo.
- Links: `dnn/week-01/05`, `dnn/week-02/04`, `dnn/week-04/03`; posts 04, 06; week 7.

### 06-depth-width-and-training-in-practice.md: "Depth, width and designing a network that trains well"

- Time: 01:56:12 to 02:02:26 (depth and width, hierarchical features, the overfitting and
  underfitting analogy, too many layers, the universal approximation theorem); 02:03:27 to
  02:05:31 (design decisions, output layer, regularization named, architecture shapes);
  02:07:38 to 02:17:58 (regularization techniques, initial weights, hyperparameters,
  feature preprocessing, monitoring and early stopping, diagnosing training, the summary).
- Slides: M pages 44 to 46, 49 to 51, 53, 55 to 61, 63 to 66. Notes pages 10 to 14.
- Headings:
  1. Depth and width (M page 44; 01:56:12): depth is the number of hidden layers, width the
     number of neurons in a layer. Figure: three small networks with the same input and
     output: shallow and narrow, deep, wide. Table from notes page 10 (learns, strength,
     risk).
  2. What depth buys: features built on features (M page 45; 01:56:12 to 02:00:21). The
     dog image: edges, corners and colours; then tail and eyes; then face and body. The
     deck's ladder: low-level (edges, textures), mid-level (parts, shapes), high-level
     (objects). Figure: a column of four boxes, each with a tiny drawn example. Link
     `dnn/week-01/01` (same idea, first sketch).
  3. Too wide or too deep for the data overfits (01:58:15 to 02:01:23): a very wide first
     layer can memorise; a deep network on a simple data set memorises, and every layer
     adds many parameters to update (link post 03's count). The child analogy: one-line
     reminder and link to `dnn/week-05/05-inference-and-generalising`, which tells it in
     full. Choose the size from the data, not by habit (02:01:23).
  4. One hidden layer is enough in principle (M page 46; 02:01:23 to 02:02:26). The
     universal approximation theorem stated plainly (Cybenko 1989, Hornik et al. 1989):
     one hidden layer with enough neurons can approximate any continuous function on a
     bounded region. The catch: "enough" can be exponentially many. Depth reaches the same
     with far fewer parameters and generalises better in practice. Correction in one line:
     the theorem itself is about one hidden layer; the "fewer parameters" point is the
     practical lesson, not the theorem. Figure (added): a bumpy curve approximated by a
     sum of a few and then many sigmoid steps, one hidden layer each.
  5. The design decisions (M pages 49 to 51; 02:03:27 to 02:05:31): how many layers, how
     wide, which activations, the output layer, regularization. Output layer table (M page
     50): regression, identity, MSE; binary, sigmoid, BCE; $C$ classes, softmax, CCE (the
     instructor's "sigmoid" for multi-class corrected in one line). Start simple: 2 to 3
     hidden layers, 10 to 100 units. Shapes: funnel, constant width, hourglass; figure of
     the three as outlines.
  6. Starting weights (M page 55; 02:07:38 to 02:08:39): random weights, biases may be
     zero; never all weights zero. Why, added (week 3 post 06 promised it here): with all
     weights zero in the 2-3-2-1 network every hidden neuron outputs 0.5, $d_o = (0.5 -
     0.9)(0.25) = -0.1$, the output weights both get gradient $-0.05$ and the hidden $d$
     values are all 0; after the step the two output weights are equal (0.025), and from
     then on every neuron in a layer gets the same update, so the layer behaves like one
     neuron. Random starts break the tie (symmetry breaking). Xavier and He initialisation
     named (modules 10 and 11).
  7. Regularization, named (M page 53; 02:04:29, 02:07:38): weight decay (L2, link
     `ml/week-05/01-regularization-and-ridge-regression`), dropout, early stopping, batch
     normalisation; taught in modules 10 and 11. One line each.
  8. The settings to tune (M page 56; 02:08:39 to 02:09:40): learning rate (try 0.001,
     0.01, 0.1); adaptive methods named, with the correction (per parameter, from past
     gradients; Adam with 0.001); batch size by GPU memory, larger is faster but may
     generalise worse; epochs, typically 50 to 200, with early stopping. A learning-rate
     schedule (02:13:50): large first, smaller later.
  9. Preparing the features (M page 57; 02:09:40 to 02:10:44): scale (standardise or
     min-max, the same rule on validation and test data), fill missing values (mean,
     median, mode), encode categories (one-hot for unordered, label or ordinal for
     ordered). One line each with links to the ML posts.
  10. Watching training and stopping early (M page 58; 02:10:44 to 02:12:47). Figure: M
      page 58 redrawn (training loss falling, validation loss falling then rising, "stop
      here"), with made-up curves. The class's example: planned 200 epochs, validation loss
      rises after 100, stop and keep epoch 100's weights; stop after three or four rising
      rounds in a row (patience, named). Link `ml/week-04/09-bias-variance-and-overfitting`.
      The 80/20 split corrected in one line: training, validation and test are three
      separate sets (link `ml/week-02/06`).
  11. Diagnosing training (M pages 59, 60; 02:12:47 to 02:14:50). Table: symptom,
      diagnosis, fix (all eight rows of M page 59). The class's "underfitting: more data"
      corrected to "bigger model or train longer". One line: week 3 post 06 had a shorter
      checklist for one neuron; the new rows are the ones that need depth (vanishing,
      exploding, overfitting). The debugging checklist of M page 60 as a short list,
      including "try to overfit a small batch" (added why: if the network cannot drive
      the loss to near 0 on 10 examples, there is a bug).
  12. The module on one page (M page 63; 02:15:55 to 02:17:58): non-linearity, the four
      components, backpropagation with SGD, depth and width, initialisation and
      normalisation, ReLU as the hidden default. Figure: the four components as a loop.
      The practice and implementation pages (M pages 61, 64 to 66, skipped in class) in
      two lines: vectorise, keep the passes in separate functions, set random seeds;
      frameworks do backpropagation for you, and knowing the maths makes debugging easier.
  13. What to remember; Test yourself (pick the output layer and loss for three tasks;
      read a pair of loss curves and say what is wrong; why zero weights fail, in one
      sentence).
- Kept questions: none from students in this range (the 00:48:48 overfitting question is
  answered here as well as noted in post 02).
- Added beyond the lecture: the zero-weights example worked; the theorem's figure and the
  correction; the corrected adaptive learning rate, underfitting fix and data split;
  "overfit a small batch" explained; patience named.
- Optional demo (added; the handout's session 5 demo, not run in class): a small network
  trained in the page on two-moons data, with sliders for depth (1 to 3 hidden layers)
  and width (2 to 16), showing the decision boundary. Recommendation: leave it out unless
  the owner wants it; the figures carry the idea.
- Links: `dnn/week-01/01`, `dnn/week-03/06`, `dnn/week-05/05`, post 03, post 05; ML posts
  above.

### Week page

`index.md` as in week 1: who the notes are for, outcomes, "To check", and "Course notes":

- 00:00:33 the week's materials on Teams: class notes, the module 5 deck, the numericals,
  the neural modelling document; more numericals may follow.
- 01:18:14 (question) will the exam set this kind of calculation? A network this large
  will not be set; a smaller one, or part of one (only the forward pass, only the backward
  pass with forward values given, or up to layer two) can be. (Its answer also shapes the
  Test yourself of posts 02 and 04.)
- 02:17:58 all materials and numericals are on Teams; lectures 7 and 8 are on CNNs; raise
  problems by email, on Teams or in class.
- Link the mid-sem revision post (`mid-sem-revision/02-deep-neural-networks`): its
  "small deep feedforward network" question is this week.

## Questions from the lecture

All kept (nothing said is left out):

- Post 01: 00:13:19, 00:16:30, 00:16:50, 00:20:16.
- Post 02: 00:46:10, 00:46:21, 00:46:47, 00:47:09, 00:48:48; instructor's questions
  00:31:16, 00:34:27, 00:35:28, 00:51:15 (class answered yes).
- Post 03: 01:43:50; instructor's questions 00:59:44, 01:00:50.
- Post 04: 01:26:21; instructor's question 01:52:06 (no answer from the class).
- Week page: 01:18:14.

## Shared terms (each defined once, in the post named)

| Term | Post |
| --- | --- |
| deep feedforward network (DFNN), as the deck defines it (reminder of feedforward and MLP) | 01 |
| linear and non-linear function (the formal definition) | 01 |
| representational space, hidden space (reminder of latent space) | 01 |
| feature transformation, Gaussian basis function, kernel (named) | 01 |
| computational graph (reminder from week 3) | 02 |
| forward pass and backward pass as the two halves of training | 02 |
| epoch (corrected: one pass over all training examples) | 02 |
| threshold for stopping | 02 |
| weight matrix shape $n_{\ell-1} \times n_\ell$, bias vector, layer-wise computation, $n_\ell$, $L$ | 03 |
| parameter count $n_\ell(n_{\ell-1} + 1)$ | 03 |
| broadcasting the bias over a batch | 03 |
| batch prediction | 03 |
| error term $d$ (error signal $\delta$), carried error, slope of a neuron | 04 |
| the three rules of backpropagation | 04 |
| Hadamard product $\odot$ | 04 |
| gradient checking | 04 |
| backpropagation as dynamic programming (memoisation) | 04 |
| leaky ReLU, PReLU and ELU (named) | 05 |
| zero-centred, saturation | 05 |
| sparse activation, dying ReLU | 05 |
| exploding gradient, gradient clipping, degradation problem, residual connection (named) | 05 |
| depth and width, hierarchical features | 06 |
| universal approximation theorem | 06 |
| funnel, constant width, hourglass architectures | 06 |
| symmetry breaking, Xavier and He initialisation (named) | 06 |
| adaptive learning rate (named), learning-rate schedule | 06 |
| patience (early stopping), numerical instability (NaN) | 06 |

Terms already taught elsewhere get a one-line reminder and a link: backpropagation, chain
rule, vanishing gradient (week 1 post 05); MLP, activation function, sigmoid, tanh, ReLU,
XOR (week 2); pre-activation, sigmoid derivative, BCE gradient (week 4); softmax, CCE,
mini-batch, argmax, overfitting and underfitting (weeks 4 and 5, ML); early stopping,
validation set, feature scaling, imputation, one-hot encoding, polynomial regression,
regularization, weight decay (ML).

## For the owner

1. **The batch size divided twice on M pages 26, 32, 35, 36.** The deck's gradients come
   out $B$ times too small. Recommendation: post 04 uses $\delta^{(L)} = \hat{Y} - Y$ and
   divides by $B$ once, and says in two lines what the deck does and why it is off.
2. **The 35-parameter count and the spoken layer sizes 3, 4, 3, 1.** These come from
   counting a bias node in each layer and then counting the biases again. Recommendation:
   post 03 gives 20, with a two-line note on the double count, since it is an easy exam
   mistake.
3. **The one-neuron numbers.** The class carried $\sigma(1.1) \approx 0.75$; exact values
   differ in the third significant figure. Recommendation: use the class's rounded chain
   in the post (it matches the document and an exam answer) and give the exact values in
   one line.
4. **The answer on polynomial and Gaussian features (00:16:50 to 00:21:56).** The class
   said polynomial regression "does not introduce non-linearity" and that a kernel
   transformation "has to be inherently linear to qualify as regression". The precise
   version: these features are non-linear in $x$ but the model is linear in its weights,
   and a person picks them; a hidden layer learns its own. Recommendation: post 01 gives
   the precise version, keeping the class's examples (squares, cubes, the Gaussian).
5. **Other corrections** (epoch, softmax for multi-class, the universal approximation
   theorem, exploding gradient, why ReLU avoids vanishing gradients, dying ReLU, adaptive
   learning rates, underfitting fix, validation against test, batch prediction, M page
   10's "for all"). Recommendation: one plain line each in the post, as listed under
   "Corrected values", without dwelling on them.
6. **Leaky ReLU "zero-centred".** M page 12 and the class say yes; strictly its outputs are
   mostly positive. Recommendation: the table keeps the deck's mark with a short note
   ("closer to zero-centred than ReLU").
7. **The network stepper in post 04** (forward, backward, update over the 2-3-2-1 network).
   It would also serve week 7's 2-3-2 network and later posts, so it is worth building as
   a site building block with an Atelier entry. Recommendation: build it; if time is
   short, the static figure with every number carries the post.
8. **Overlap with week 7.** Week 6 teaches the rules, the vanishing gradient as an idea,
   and the activation derivatives as results; week 7 works the numerical deck (BCE through
   a network, a dead ReLU in numbers, gradient flow over four layers, sizing rules, the
   derivations). Recommendation: keep this split; week 6 links forward by the file names in
   week 7's map, and week 7 links back to post 04 for the rules and post 05 for the demo.
9. **Not in the transcript, so not planned:** the docx's analogies (brain, committee,
   assembly line, translators, pizza delivery), its section on why bias is needed, and its
   XOR network beyond one exercise line. Recommendation: leave them out; at most one of
   the docx analogies (the "blame" for backpropagation, which the notes also use) as a
   one-sentence aside in post 04.
10. **Slide pictures.** None proposed for copying: M pages 5, 6, 8, 11, 18 and 58 all
    redraw cleanly as figures, and notes page 6's network is redrawn with its numbers.
11. **Six posts.** Post 04 is the longest (the rules, the worked backward pass, the matrix
    form, the training loop, the cost); post 01 the shortest, as most of it recaps week 2.
    Recommendation: keep six posts plus the week page; all can be written at once.

## Main session review (2026-12-19)

Read against the other weeks' maps. Decisions taken here, binding on writers:

- No new sample post: the subject's voice was approved on week 1 post 01.
- Post 06 also takes the numerical deck's three "design a network" sizing examples (deck pages 36 to 41, typed out in materials.md), which no class worked: past mid-sem papers ask for exactly this (sizing a network under a parameter limit). Mark them as added, recompute every count, and correct the deck's slips.
- Week 6 states the vanishing gradient, the dead ReLU and the activation slopes as results; week 7 works the numbers and links back.
- XOR by a hand-set network is week 2 post 05; link back, do not repeat.
