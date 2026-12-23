# Topic map: DNN lecture 2 (posts in week-02)

Drafted 2026-12-19 by a helper agent, reviewed by the main session, and approved by the owner on 2026-12-19 with all its recommendations.

Blog folder: `src/content/library/ai-ml-course/semester-1/deep-neural-networks/week-02/`
(not created yet). Date for the posts: 2026-11-01, the day of the lecture.

Sources:

- `transcript.md`, the whole recording, 00:00:08 to 02:10:05, cleaned in six parts. Parts 4
  and 5 overlap from 01:24:47 to 01:26:53 (the start of "projecting to a higher dimension"
  is in both); use either copy. Gaps between parts (00:21:10 to 00:22:08, 00:40:54 to
  00:42:00, 01:02:54 to 01:03:57) are pauses and fall inside one post each.
- `slides.md`, the 7 whiteboard slides (handwriting only, drawn while teaching), with
  rebuilt pictures of slides 1, 2, 3, 4 and 7 in `slides/`.
- `materials.md`: the module 2 deck `edited-dt.pdf` (52 pages, "M page N" below) and the
  demo notebook `module2_perceptron_xor.ipynb` (a perceptron from scratch on AND, OR, XOR).
- Handout, session 2: biological against artificial neuron; connectionism; perceptron;
  perceptron learning algorithm for NOT, AND, OR; perceptron for linearly separable data;
  the XOR problem; demo of AND, OR, XOR with a perceptron from scratch. The class skipped the
  perceptron learning algorithm ("not essential at this point", 01:54:14) but the handout
  and the deck (M pages 33 to 39, 50, 51) hold it, so post 03 teaches it from the deck.
- No handwritten notes.

The lecture in order: a recap of week 1 and study advice; the biological neuron; the
artificial neuron with weights and a bias, the bias explained as the intercept of a line;
data points as coordinates and learning as choosing the best of many lines; the perceptron
and the AND gate worked by hand; questions on the AND working; OR left as an exercise; XOR,
which no line can split; why stacking linear layers stays linear; the activation function;
projecting to a higher dimension; a long exchange on whether a network "turns non-linear
into linear", parametric and non-parametric models; regression against classification;
why networks rather than ordinary machine learning; a walk back through the deck; a first
look at the weight update rule and gradient descent; course notes.

## What the Library already holds

Paths: ml under `introduction-to-machine-learning/`, mfml under
`mathematical-foundation-to-machine-learning/`, dnn under `deep-neural-networks/`.

- `dnn/week-01/05-why-deep-learning-and-how-a-network-trains`: one neuron
  $w_1x_1 + w_2x_2 + b$ (and $b$ as $w_0$ on $x_0 = 1$), the linear neuron, "Why a neuron
  needs a bend" (a stack of linear layers is still a line, with a test question that
  collapses $-(2x + 3) + 1$), the activation function named with $\max(0, s)$,
  backpropagation and the chain rule worked by hand with a gradient descent step
  ($\alpha = 0.05$), linearly separable named. Week 2 teaches the activation function and
  the linear collapse in full and links back.
- `dnn/week-01/04-how-a-model-learns-from-its-error`: family of models, the form stays and
  the numbers change, MSE worked, BCE introduced, the four core components, sigmoid named.
- `dnn/week-01/03-data-features-and-labels`: features, labels, examples; 224 by 224 by 3 =
  150,528 numbers in a colour image; regression against classification.
- `dnn/week-01/01-what-deep-learning-is`: layers, hidden layer, feedforward as a chain
  $h_1 = f(x)$, $h_2 = f(h_1)$.
- `ml/week-01/05-supervised-learning`: classification and regression, one feature and a
  threshold, the decision boundary, the intercept.
- `ml/week-02/05-instance-based-and-model-based-learning`: weights and bias, weighted sum.
- `ml/week-03/09-linear-regression-the-setup`: slope and intercept, $h_\theta(x)$.
- `ml/week-03/10-the-cost-function`: MSE, convex.
- `ml/week-04/03-gradient-descent`: the update rule with its minus sign ("Why the minus sign
  does the right thing on both sides"), the learning rate too small and too large;
  `ml/week-04/05-one-step-by-hand`.
- `ml/week-04/08-polynomial-regression-and-basis-functions`: "The other route: transform the
  data", basis functions (polynomial, Gaussian, sigmoid), "Why it is still linear
  regression". This is the hand-made version of what a hidden layer does; post 05 links it.
- `mfml/week-01/02-linear-equations-lines-planes-hyperplanes`: linear and nonlinear
  equations, plane and hyperplane $w^\top x + b = 0$, the activation function named.

Terms already in `terms.md` that this week leans on (one-line reminder and link): weights
and bias, weighted sum, intercept, slope, threshold, decision boundary, classification and
regression, loss and objective function, MSE, convex, gradient descent, hyperparameter,
linear and nonlinear equation, hyperplane, activation function (named), sigmoid (named),
linear neuron, linearly separable (named), feedforward network, hidden layer, colour
channel, partial derivative.

## Posts

Five posts, about 2,000 to 2,500 words each, picture first (the `visuals` skill). The
week's voice reference is the approved week 1 sample, `dnn/week-01/01-what-deep-learning-is`.

### 01-from-brain-cell-to-artificial-neuron.md: "From a brain cell to an artificial neuron: weights and the bias"

- Time: 00:00:16 to 00:02:00 (recap, briefly, linking week 1); 00:10:42 to 00:21:10 (ML
  and DL restated, the perceptron named, the biological neuron, reflexes, the four
  abilities, why "neural network"); 00:22:08 to 00:41:00 (the artificial neuron mapped on
  the biological one, weights, the bias as an intercept, the questions on the bias, the
  general form); 01:46:54 to 01:48:57 (deck recap: comparison table, parallel computation);
  01:51:03 (connectionist model).
- Slides: 1, and the top of 2 (the general form, "parameters"). M pages 5 to 8, 10 to 13,
  15, 16, 19, 20.
- Headings:
  1. Where this sits. One paragraph: week 1 said a network is built from neurons; this
     post builds one. Recap of week 1 in two sentences with a link to
     `dnn/week-01/04-how-a-model-learns-from-its-error` (supervised setting, ground truth,
     loss). ML against DL restated in one line (same ideas, different architecture; DL
     for many features and complex data), link to `dnn/week-01/05-why-deep-learning-and-how-a-network-trains`.
  2. The biological neuron. Figure: a neuron redrawn (M page 8): dendrites, cell body
     (soma), axon, synapses, with the signal flowing left to right. The hot object
     example as a step strip: palm neurons, brain, hand moves away. The output of one
     neuron is the input of the next (block diagram: block, block, block). Scale: about
     $10^{10}$ neurons and $10^4$ to $10^5$ connections each (M page 6; see "For the
     owner" 2). Reflexes as everyday examples, one line.
  3. Four things a computing copy must do: receive, process, store what it learned,
     pass it on. Small table: ability, brain, network.
  4. The artificial neuron. Figure: side by side, biological neuron and artificial neuron,
     with matching labels (inputs $x_1 \dots x_n$ as what the dendrites carry, the node as
     the soma, the output edge as the axon, the activation function as the synapse in the
     lecture's mapping). Each input is one feature. M page 10's definition: a processing
     element; knowledge is stored in the connections as parameters.
  5. Weights. Each input has its own weight; the neuron computes
     $z = w_1x_1 + w_2x_2 + \dots + w_nx_n$. The inputs are known; the weights are what is
     unknown. Worked example: three inputs with small numbers (added; for instance
     $x = (2, 1, 3)$, $w = (0.5, -1, 2)$, $z = 1 - 1 + 6 = 6$). Link to
     `ml/week-02/05-instance-based-and-model-based-learning` for the weighted sum.
  6. The bias, through two straight lines. Figure: slide 1 redrawn as two panels: a fan of
     lines $y = mx$ all through the origin, and a fan of lines $y = mx + c$ that cross the
     $y$ axis anywhere. Live demo: one line with sliders for $m$ and $c$, and a switch
     "bias off" that pins $c = 0$; the class asked which line passes through the origin
     (00:27:28, class answer 00:28:43). The neuron's version:
     $\hat{y} = w_1x_1 + \dots + w_nx_n + 1 \cdot b$; $b$ is the intercept, the input on
     it is always 1. Kept questions 00:34:39 (does the bias balance data that leans one
     way? No: that is the job of the weights, later) and 00:35:52 to 00:39:08 (what is
     wrong with passing through the origin?): woven in as "the general form contains the
     special one". With $b$ free, training can still pick $b = 0$; without it, it never
     can. Link to `ml/week-01/05-supervised-learning` for the intercept.
  7. The general form. $\hat{y} = \sum_{i=1}^{n} w_ix_i + b$, $n$ features; the weights and
     the bias are the parameters; the $x_i$ are fixed by the data, so learning can only
     change the $w_i$ and $b$ (slide 2's "How to modify these $w_i$'s and $b$?"). This
     question leads into post 02.
  8. Many neurons at once. Parallel computation (01:47:57; M pages 6, 13, 16): the
     products $w_ix_i$ of one neuron, and the neurons of one layer, do not depend on each
     other, so they can be computed at the same time; the next layer waits for the whole
     sum. M page 6's argument: a neuron switches in about 1 ms and a scene is recognised in
     about 1 s, so the brain cannot be working one step at a time. Analogy for this
     reader: a fork-join, or a batch of independent tasks on a thread pool, with a barrier
     before the next layer. The comparison table of biological and artificial neurons (M
     page 13) as a table. Connectionism (M pages 19, 20; 01:51:03): knowledge lives in the
     connection weights, learning changes them; connections can go forward, back, or loop
     to the same neuron (M pages 15, 19); feedforward is the first kind (link
     `dnn/week-01/01-what-deep-learning-is`).
  9. What to remember; Test yourself (one bias question with numbers, one "which parts are
     fixed, which are learned").
- Kept questions: 00:21:10 (instructor asks: is the analogy clear), 00:27:28 with the class
  answer 00:28:43, 00:34:23 (instructor asks), 00:34:39, 00:35:52 with its follow-ups to
  00:39:08.
- Added beyond the lecture: the small weighted-sum example; the precise parallel
  computation point (a layer is one matrix product; independent sums run at once on a GPU)
  in place of "all nodes learn at the same time"; the brain counts as discussed under "For
  the owner" 2.
- Links: `dnn/week-01/05` (one neuron, reminder), `ml/week-02/05`, `ml/week-01/05`, post 02.

### 02-the-perceptron-a-neuron-that-draws-a-line.md: "The perceptron: a neuron that draws a line"

- Time: 00:42:00 to 00:51:24 (data points in a feature space, six candidate lines, the
  error, the objective of training); 00:51:24 to 01:08:54 (the perceptron, the step rule,
  the AND gate by hand, its decision boundary, the questions on the working); 01:36:40 to
  01:44:13 (regression against classification, the threshold on $z$); 01:50:01 to 01:51:03
  (applications: stock price as regression, image class as classification); 01:58:27 to
  01:59:29 (what has to be learned, M pages 47 and 48).
- Slides: 2, 3, 6. M pages 17, 22, 23, 25 to 28, 47.
- Headings:
  1. Records are points. Slide 2's table ($x_1, x_2$ = (2, 3), (5, 3), (7, 3)) plotted as
     points; 100 rows are 100 points; three features need three axes, $n$ features an
     $n$-dimensional feature space. Figure: the table beside the plot, one row picked out.
  2. Learning is picking a line. Figure: slide 2 redrawn with made-up points of two
     colours and six numbered candidate lines in the order found (1 random and far off, 2
     and 3 closer, 4 best, 5 and 6 worse again), as small multiples or one plot with the
     error of each written beside it. The error $\frac{1}{n}\sum(\hat{y}_i - y_i)^2$ is
     smallest for line 4 (reminder, link `dnn/week-01/04-how-a-model-learns-from-its-error`).
     Training starts from random weights and changes them; the objective of training a
     network is to minimise the loss by changing the parameters (00:50:19). Class question
     00:45:13 (which line separates best?).
  3. The perceptron. Rosenblatt, 1958, the simplest artificial neuron (M page 22). The step
     rule: $z = w_1x_1 + w_2x_2 + b$; $\hat{y} = 1$ if $z \ge 0$, else 0. Figure: the step
     function drawn (a jump at 0). M page 23 uses 1 and $-1$; M page 25 says both are
     valid; the posts use 0 and 1. This step is the perceptron's activation function (a
     link forward to post 04).
  4. The AND gate by hand. Truth table, classes $C_0$ (three rows) and $C_1$ (one row).
     Drawn worked example: $w_1 = 1$, $w_2 = 1$, $b = -1.5$; rows give $z = -1.5, -0.5,
     -0.5, 0.5$, so $\hat{y} = 0, 0, 0, 1$, every row matches (checked). The weights were
     chosen, not trained (00:58:45). M page 27's other solution, $w_0 = -1$,
     $w_1 = w_2 = 0.75$, gives $z = -1, -0.25, -0.25, 0.5$ (checked): many weight sets
     work. Kept questions 01:03:58 (how were $z_1$ to $z_4$ found), 01:05:23 and 01:05:28
     (were the weights random; is training the search for weights that satisfy the rule),
     01:06:51 (how do we know there is no error), 01:07:52 (is the threshold chosen for the
     problem), 01:08:10 (the whole setup as a hypothesis).
  5. The line it draws. Figure: the four corners with the boundary $z = 0$, that is
     $x_1 + x_2 = 1.5$, through (1.5, 0) and (0, 1.5), with $(1, 1)$ alone on the
     $z \ge 0$ side (added: the line's equation; the board drew the line by eye). A
     decision boundary is where $z = 0$; on one side the neuron says 1, on the other 0
     (link `ml/week-01/05-supervised-learning`). Live demo: three sliders $w_1$, $w_2$, $b$
     over the four corners, the line moving, and the truth table with $z$ and $\hat{y}$
     per row turning green or red; a gate picker (AND, OR, NAND, NOR, XOR). The demo is
     reused by post 04, where no setting makes XOR all green; one demo, built once.
  6. A threshold turns a number into a class. Regression gives a continuous number,
     classification one of a fixed set (2, 3, 4 classes as on slide 6). House price per
     square foot (520, 3,500, 5,000) and the rule "below 3,000 is 0, at or above is 1" as
     a figure: a number line cut at the threshold. The perceptron does the same to $z$:
     output $z$ itself and it is regression; put the step on it and it is classification.
     Kept question 01:36:40 (does a network only classify?). Applications from M page 17
     and 01:50:01: tomorrow's stock price is regression, dog, cat or tiger is
     classification; both get their own weeks (3 and 4).
  7. The four parts again, for the perceptron (M page 47): data (truth tables), model
     (perceptron), objective (deviation of $\hat{y}$ from the target $t$), learning
     algorithm (post 03). The deck writes the target $t$; these posts write $y$ and
     mention $t$ once.
  8. What to remember; Test yourself (check a given weight set against the AND table; find
     the boundary line of $w_1 = 2$, $w_2 = 1$, $b = -3$).
- Kept questions: 00:45:13 with 00:45:41, 00:50:15, 01:03:58, 01:05:23, 01:05:28, 01:06:51,
  01:07:52, 01:08:10, 01:36:40.
- Added beyond the lecture: the boundary's equation; the M page 27 check; the note that
  thresholding a raw $z$ is the perceptron's way, and that week 4 uses a sigmoid and a
  probability before the threshold. Slide 6 writes the price threshold as 340, not 3,000
  (see "For the owner" 4).
- Links: `dnn/week-01/04`, `ml/week-01/05`, posts 01, 03, 04.

### 03-how-a-perceptron-learns.md: "Logic gates, and how a perceptron learns its weights"

- Time: 01:08:56 to 01:10:00 (OR left as an exercise); 01:51:03 to 01:55:16 (deck recap: the
  deck's weights, $w_0$ against $b$, OR, NOT, "How does a perceptron learn?"); 01:59:29 to
  02:08:53 (the update rule on slide 7, gradient descent down a bowl, the learning rate,
  the loss written out).
- Slides: 3 (OR column), 7. M pages 29 to 39, 43, 48, 50, 51; the notebook.
- Headings:
  1. OR, NOT, NAND and NOR need only new numbers. Class question 01:08:56 (the OR table,
     class answer 01:09:39). Drawn worked examples, every number checked: OR with
     $w_1 = w_2 = 1$, $b = -0.5$ gives $z = -0.5, 0.5, 0.5, 1.5$; M page 30's
     $w_0 = -1$, $w_1 = w_2 = 2$ gives $-1, 1, 1, 3$. NOT with $w_1 = -1$, $b = 0$ gives
     $z = 0, -1$ so $\hat{y} = 1, 0$ (M page 34: one input, the boundary is a point on a
     line). Added from M page 51's practice problems: NAND $w = (-1, -1)$, $b = 1.5$ gives
     $1.5, 0.5, 0.5, -0.5$; NOR $w = (-1, -1)$, $b = 0.5$ gives $0.5, -0.5, -0.5, -1.5$.
     Figure: small multiples of the four corners for AND, OR, NAND, NOR, each with its
     line. OR's points mirror AND's (01:53:11).
  2. The bias as one more weight. $b = w_0$ on an input $x_0 = 1$, so
     $z = w_0x_0 + w_1x_1 + \dots + w_nx_n = \mathbf{w}^\top\tilde{x}$ (M page 48). The
     deck mixes the two notations (01:52:04); the posts say so once and then use one.
     Reminder and link to `dnn/week-01/05` (which already wrote $b$ as $w_0$).
  3. The perceptron learning algorithm (M page 33). Not taught in class (01:54:14: left
     for later), but in the handout's session 2 and the deck; taught here in full.
     Steps: start with random (or zero) weights; for each row compute $\hat{y}$; if it is
     wrong, change each weight by $\eta(t - \hat{y})x_i$ and the bias by $\eta(t - \hat{y})$;
     repeat until a whole pass makes no change. Why it moves the right way: if the
     neuron said 0 and should have said 1, $t - \hat{y} = 1$ and each weight grows by its
     input, which raises $z$ for this row; the other way round lowers it; an input of 0
     leaves its weight alone. One pass over the data is an **epoch**.
  4. NOT learned by hand. M pages 35 to 39, recomputed: $\eta = 1$, start $w_0 = w_1 = 0$;
     epoch 1 row 2 is wrong, giving $w_1 = -1$, $w_0 = -1$; epoch 2 row 1 is wrong,
     giving $w_0 = 0$; epoch 3 has no errors; final $w_1 = -1$, $w_0 = 0$. Figure: the
     deck's summary table as step panels, the threshold point moving.
  5. OR learned by hand (added; M page 51 practice problem 1). Recomputed: $\eta = 1$,
     start at 0, rows in table order; epoch 1 ends at $w = (0, 1)$, $b = 0$; epoch 2 ends
     at $w = (1, 1)$, $b = 0$; epoch 3 makes one change at row 1, giving $b = -1$; epoch 4
     makes none. Final $w = (1, 1)$, $b = -1$, $z = -1, 0, 0, 1$. Live demo: a "next row"
     button that steps through this run, showing the line move after each update. (AND by
     the same rule takes 6 epochs from zero, ending at $w = (2, 1)$, $b = -3$; give it as
     a Test yourself answer.)
  6. Will it always stop? The convergence theorem (M page 33): on linearly separable data
     the algorithm stops after a finite number of updates. On XOR it never stops (link
     post 04). The notebook as evidence: a short Python excerpt of `train_perceptron` with
     its saved output, AND converged after 7 epochs, OR after 5, XOR ran all 100 epochs and
     scored 0.25 (step size $\eta = 0.1$, small random start, so the epoch counts differ
     from the hand runs). Python is right here: it is the course's own demo.
  7. The update rule from the board, written correctly. Slide 7 and 02:00:31 to 02:04:44
     wrote $w_j^{\text{new}} = w_j^{\text{old}} + \eta\,\frac{\partial E}{\partial w_j}\,x_j$.
     The correct gradient descent rule is
     $w_j^{\text{new}} = w_j^{\text{old}} - \eta\,\frac{\partial E}{\partial w_j}$: a minus
     sign, because the step goes against the slope, and no extra $x_j$, because the input
     is already inside the derivative. Derivation, one line at a time, for
     $E = \frac{1}{n}\sum(\hat{y}_i - y_i)^2$ with $\hat{y}_i = \sum_j w_jx_{ij}$:
     $\frac{\partial E}{\partial w_j} = \frac{2}{n}\sum(\hat{y}_i - y_i)x_{ij}$, so the
     rule becomes $w_j + \eta\frac{2}{n}\sum(y_i - \hat{y}_i)x_{ij}$. That is where a
     plus sign and an $x_j$ do belong: next to the error $(y - \hat{y})$, as in the
     perceptron rule's $\eta(t - \hat{y})x_j$, not next to the derivative. Drawn worked
     example (added, checked): one row $x = 2$, $y = 5$, start $w_0 = 0$, $w_1 = 1$,
     $\eta = 0.05$, $E = (\hat{y} - y)^2$. $\hat{y} = 2$, $E = 9$,
     $\partial E/\partial w_0 = -6$, $\partial E/\partial w_1 = -12$. Correct rule:
     $w_0 = 0.3$, $w_1 = 1.6$, $\hat{y} = 3.5$, $E = 2.25$, the error falls. The board's
     rule: $w_0 = -0.3$, $w_1 = -0.2$, $\hat{y} = -0.7$, $E = 32.49$, the error rises.
     Figure: the two results side by side. The perceptron rule is not gradient descent
     (the notebook's docstring says so): the step function is flat, with slope 0
     everywhere except the jump, so there is no useful derivative; week 4 replaces the
     step with the sigmoid so gradient descent can work.
  8. Down the bowl: gradient descent and the learning rate (02:04:44 to 02:08:53). Figure:
     slide 7's bowl redrawn with a ball stepping down to the minimum; three small panels
     for a learning rate too small (crawls), about right, too large (jumps from side to
     side). The partial derivative is the slope; the learning rate is the step size and a
     hyperparameter; the slide's $\eta = 0.01$ and the spoken 0.001 are both typical
     values. Every $\partial E/\partial w_j$ can be computed because $\hat{y}$ is written
     in the weights and $y$ is known (02:07:52). Brief, with links to
     `ml/week-04/03-gradient-descent` (its learning rate demo) and
     `ml/week-04/05-one-step-by-hand`; week 3 of this subject teaches gradient descent for
     one neuron in full.
  9. What to remember; Test yourself (one perceptron update by hand; which sign is right
     and why; AND by the rule from zero, answer $w = (2, 1)$, $b = -3$).
- Kept questions: 01:08:56 with 01:09:39.
- Added beyond the lecture: the whole perceptron learning algorithm with the NOT run (from
  the deck) and the OR run (worked here); NAND and NOR weights; the corrected update rule
  with its derivation and the two-way worked example; why the step function blocks
  gradient descent.
- Links: posts 02, 04; `dnn/week-01/05`; `ml/week-04/03`, `ml/week-04/05`.

### 04-xor-and-the-activation-function.md: "XOR, the limit of one line, and the activation function"

- Time: 01:09:44 to 01:23:31 (one perceptron is enough for linearly separable data; XOR; no
  line separates; stacking linear layers stays linear; the activation function; sigmoid,
  tanh, ReLU); 01:55:16 to 01:56:20 (deck recap: XOR, linearly separable data, M pages 41,
  42, 45, 46).
- Slides: 4, the top of 5. M pages 12, 41, 42, 45, 46; the notebook's XOR result.
- Headings:
  1. One line is enough when the data allows it (01:09:44): AND, OR, NAND, NOR, NOT are
     linearly separable. Definition from M page 45: two sets in $n$ dimensions are
     linearly separable if an $(n - 1)$-dimensional hyperplane splits them (a line in 2D,
     a plane in 3D), and then infinitely many such lines exist. Link
     `mfml/week-01/02-linear-equations-lines-planes-hyperplanes` for hyperplanes.
     Figure: M page 46 redrawn with made-up points, a separable pair of clusters beside
     two interleaved moons.
  2. XOR. Class questions 01:10:59 (the XOR output, class answer 01:11:13) and 01:12:21
     (can a line separate them? class split, 01:13:04). Figure: the four corners with
     (0, 0) and (1, 1) in one class and (0, 1), (1, 0) in the other, with three failed
     lines (M page 42). The post 02 demo set to XOR: no slider setting gets four greens.
  3. Why no line can work (added, a short proof in four inequalities): the rows need
     $b < 0$, $w_2 + b \ge 0$, $w_1 + b \ge 0$, $w_1 + w_2 + b < 0$; adding the middle two
     gives $w_1 + w_2 + 2b \ge 0$, so $w_1 + w_2 + b \ge -b > 0$, which contradicts the
     last. The notebook's run (XOR accuracy 0.25 after 100 epochs) as the experiment that
     agrees. Minsky and Papert (1969, M page 52) as the history, one sentence.
  4. Stacking linear layers does not help. Figure: slide 4's chain, input, hidden,
     output, with $h = f(x)$, $y = f(h)$, $y = f(f(x))$. The algebra:
     $\hat{y} = w_2(w_1x_1 + b_1) + b_2 = (w_2w_1)x_1 + (w_2b_1 + b_2)$, still one line;
     with numbers (added: $w_1 = 2$, $b_1 = 1$, $w_2 = 3$, $b_2 = -4$ gives
     $\hat{y} = 6x_1 - 1$). Class check 01:17:13. Full treatment of what
     `dnn/week-01/05` ("Why a neuron needs a bend") only sketched; link back.
  5. The activation function. $z = \sum w_ix_i + b$, then $\hat{y} = f(z)$ (M page 12).
     Figure: the neuron with the $f(\cdot)$ box between the sum and the output. The
     perceptron's step was already one such $f$, chosen for the problem (01:21:23).
  6. Three common choices. Figure: small multiples of sigmoid (0 to 1, read as a
     probability), tanh ($-1$ to 1) and ReLU ($\max(0, z)$), each on the same axes, with
     the step beside them for comparison. Live demo: one slider for $z$, a dot moving on
     all four curves at once with the output value printed. Formulas given (added: the
     lecture gave only ranges): $\sigma(z) = \frac{1}{1 + e^{-z}}$,
     $\tanh z = \frac{e^z - e^{-z}}{e^z + e^{-z}}$, $\max(0, z)$, with two or three values
     of each worked ($\sigma(0) = 0.5$, $\sigma(2) \approx 0.881$, $\tanh(1) \approx 0.762$).
     The lecture's ReLU slip ("between $-1$ and $+1$", then "max of the value and one") is
     settled as $\max(0, z)$ without comment in the post. Sigmoid is taught in full in
     week 4; here its shape and range only.
  7. With a bend, the stack no longer collapses (added: the same two-layer example with a
     ReLU between, $\hat{y} = 3\max(0, 2x_1 + 1) - 4$, which is flat for
     $x_1 < -0.5$ and a line of slope 6 after it: a bent line, which no single line
     equals). Leads into post 05: why that bend lets a network split XOR.
  8. What to remember; Test yourself (collapse a given two-layer linear stack; compute a
     few activation values; show one of the four XOR inequalities fails for given weights).
- Kept questions: 01:10:59 with 01:11:13, 01:12:21 with 01:13:04, 01:17:13.
- Added beyond the lecture: the proof that no line splits XOR; numbers for the linear
  collapse and for the ReLU bend; the activation formulas and values.
- Links: posts 02 (demo), 03 (convergence theorem), 05; `dnn/week-01/05`; `mfml/week-01/02`.

### 05-hidden-layers-bend-the-boundary.md: "How hidden layers bend the boundary"

- Time: 01:23:31 to 01:31:00 (why the activation function solves non-linearity: projecting
  a point to a higher dimension, the word "hope", curved boundaries, a network as stacked
  linear models with bends); 01:31:24 to 01:36:09 (the exchange on non-linear to linear;
  parametric and non-parametric models; decision trees); 01:44:39 to 01:46:50 (why neural
  networks rather than ordinary ML: many features, images); 01:48:57 to 01:50:01 (deck
  recap: hidden layers, $H_1 = f(x)$ and so on); 01:56:20 to 01:58:27 (the point "forgotten
  earlier": projected back, the line becomes a curve).
- Slides: 5, the top of 6 ($3 \times 224 \times 224$). M pages 15, 17, 42 ("need multiple
  layers"), 46, 50.
- Headings:
  1. The question (01:23:31): adding layers and capping values, why should that split
     data no line can? Whole picture first: a hidden layer moves every point to new
     coordinates; if the new coordinates can be split by a line, the network is done.
  2. Moving the points: projecting to another space. Slide 5's example, the point
     (2, 3) given new engineered coordinates such as (4, 9, ...). The inputs do not
     change; their representation does. "Hope": there is no guarantee the new space is
     separable. Figure: a ring of one class inside another in 2D, lifted into 3D by
     adding $x_1^2 + x_2^2$ as a third coordinate, where a flat plane splits them (added:
     the classic picture for slide 5's idea). Link to
     `ml/week-04/08-polynomial-regression-and-basis-functions` ("The other route: transform
     the data"): there a person chose the new columns; a hidden layer learns them.
  3. XOR solved by hand (added; M page 42 says "need multiple layers" and the class did
     not show one). Two hidden step neurons: $h_1 = \text{step}(x_1 + x_2 - 0.5)$ (OR),
     $h_2 = \text{step}(x_1 + x_2 - 1.5)$ (AND), output
     $\hat{y} = \text{step}(h_1 - h_2 - 0.5)$. Checked: (0, 0) gives $h = (0, 0)$, output
     0; (0, 1) and (1, 0) give $h = (1, 0)$, output 1; (1, 1) gives $h = (1, 1)$, output 0.
     Figure: two panels, input space (no line works) and hidden space (three distinct
     points, one line splits them), with arrows showing where each corner goes. Live demo
     (optional): a toggle that animates the corners from input space to hidden space.
     Weights are set by hand here; training them is weeks 6 and 7 (backpropagation).
  4. Back in the input space the boundary is curved (01:56:20 to 01:58:27; 01:28:55). The
     straight line in the hidden space corresponds to a bent boundary in the original
     space. Figure: the XOR network's regions drawn in the input square (a band between
     two parallel lines), and a sketch of a curved boundary around two moons (M page 46).
     More hidden layers, more bends, more complex boundaries (01:27:54). A network is
     linear models stacked, with a bend after each (01:29:59).
  5. Two precise points (added; see "For the owner" 5): a hidden layer's new space has as
     many dimensions as the layer has nodes, which can be more or fewer than the inputs
     (the XOR network keeps 2); what makes the difference is the bend, not the count.
     And nothing is "projected back": every input point has one output, and the boundary
     in the input space is simply the set of inputs the network puts on the line in the
     hidden space.
  6. Does a network turn non-linear data into linear? Kept exchange 01:31:24 to 01:33:43:
     for a neural network, yes as a picture (linear model, bend, separable in the new
     space); for machine learning in general, no, since some models start non-linear.
     Every model ends up as an equation fitted by minimising the error (01:33:43).
  7. Parametric and non-parametric models (01:34:08 to 01:36:09). A parametric model has a
     fixed set of parameters that training adjusts (a neuron, linear regression). A
     non-parametric model has no fixed set: its size grows with the data, and the person
     sets only hyperparameters (a decision tree, whose splits are learned, and whose depth
     is chosen). Table: model, parametric or not, what training sets, what the person
     sets. Added: the lecture's "parameters chosen by the system itself" is sharpened to
     this definition; decision trees and k-nearest neighbours as examples; link
     `ml/week-02/05-instance-based-and-model-based-learning` (instance-based learning is
     the non-parametric kind).
  8. When a network is worth it (Q 01:44:39; M page 17). Ordinary ML can also threshold a
     regression into classes; the difference is that networks handle non-linear patterns
     in data with very many features. A $224 \times 224$ colour image is 150,528 numbers
     (slide 6; link `dnn/week-01/03-data-features-and-labels`). M page 17's list: high
     dimensional input, noisy data, unknown form of the target function, explainability
     not needed.
  9. What to remember; Test yourself (trace a corner through the XOR network; say whether
     a model is parametric).
- Kept questions: 01:31:24, 01:31:47, 01:32:26, 01:32:45, 01:33:29 (one exchange), 01:44:39.
- Added beyond the lecture: the ring lifted into 3D; the XOR network by hand; the precise
  points on dimension and "projecting back"; the definition of non-parametric.
- Links: posts 04, 02; `dnn/week-01/01` (hidden layers, chain of functions),
  `dnn/week-01/03`; `ml/week-04/08`; `ml/week-02/05`.

### Week page

`index.md` as in week 1: who the notes are for, outcomes, "To check", and "Course notes":

- 00:03:16 stay with one lecturer for at least three or four classes before switching.
- 00:05:32 (question) how to study: lectures and slides first; after three or four
  lectures the Goodfellow book *Deep Learning*; then Stanford Online or Andrew Ng videos;
  email the instructor with doubts. Some classes will include coding demonstrations.
- 00:08:01 taking ML and DL in the same semester needs extra effort; relate the two.
- 00:10:10 the course handout was not on Taxila; to be uploaded to Teams.
- 01:23:31 the instructor checked the pace; the class said it was fine.
- 02:08:53 next class: gradient descent, then regression and classification; annotations to
  be uploaded.
- 02:09:34 (question) why last week's notes were missing in Teams: to be shared.
- The demo notebook is linked from M page 43 and opens only with a BITS email id.

## Questions from the lecture

All are kept:

- Post 01: 00:21:10 (instructor asks), 00:27:28 with 00:28:43, 00:34:23 (instructor asks),
  00:34:39, 00:35:52 (with 00:36:15 to 00:39:08).
- Post 02: 00:45:13 with 00:45:41, 00:50:15, 01:03:58, 01:05:23, 01:05:28, 01:06:51,
  01:07:52, 01:08:10, 01:36:40 (the student's suggestion at 01:42:03 included).
- Post 03: 01:08:56 with 01:09:39.
- Post 04: 01:10:59 with 01:11:13, 01:12:21 with 01:13:04, 01:17:13.
- Post 05: 01:31:24, 01:31:47, 01:32:26, 01:32:45, 01:33:29, 01:44:39.
- Week page: 00:03:16 (invitation, no question asked), 00:05:32, 00:10:10, 01:23:31,
  02:09:34.

## Shared terms (each defined once, in the post named)

| Term | Post |
| --- | --- |
| biological neuron: dendrite, cell body (soma), axon, synapse | 01 |
| artificial neuron, weighted sum $z$ (weights and bias as reminders) | 01 |
| bias as the intercept of the neuron's equation | 01 |
| parallel computation (in a layer) | 01 |
| connectionism, connectionist machine | 01 |
| feature space, record as a point | 02 |
| perceptron, step (threshold) activation | 02 |
| logic gate, truth table, classes $C_0$ and $C_1$ | 02 |
| decision boundary as $z = 0$ (reminder of the ML term) | 02 |
| target $t$ (the deck's name for $y$) | 02 |
| thresholding a regression output into classes | 02 |
| bias as $w_0$ on $x_0 = 1$, $\mathbf{w}^\top\tilde{x}$ (reminder) | 03 |
| perceptron learning algorithm, epoch, convergence theorem | 03 |
| NOT, NAND, NOR gates | 03 |
| learning rate $\eta$ (reminder of ML's $\alpha$), gradient descent update (reminder) | 03 |
| linearly separable, in full with the hyperplane definition | 04 |
| XOR problem | 04 |
| nonlinearity, activation function in full | 04 |
| sigmoid (shape and range), tanh, ReLU | 04 |
| hidden layer as a transformation, projecting to a new space, representation (reminder) | 05 |
| curved (nonlinear) decision boundary | 05 |
| multilayer perceptron (MLP) | 05 |
| parametric and non-parametric model, decision tree (named) | 05 |

## For the owner

1. **The update rule on slide 7.** The board wrote
   $w_j^{\text{new}} = w_j^{\text{old}} + \eta\,\frac{\partial E}{\partial w_j}\,x_j$, and
   the transcript confirms this is what was said (02:00:31 to 02:04:44). The instructor's
   "this should be opposite" at 02:01:36 corrects the wording "derivative of the weight
   with respect to the error" to "of the error with respect to the weight"; it is not
   about the sign (checked in the raw part 6). The correct rule is
   $w_j^{\text{new}} = w_j^{\text{old}} - \eta\,\frac{\partial E}{\partial w_j}$, with the
   input already inside the derivative. The plus sign and the $x_j$ come from the
   perceptron rule $w_j + \eta(t - \hat{y})x_j$ (M page 33), where they are right because
   the error $(t - \hat{y})$ stands in place of the derivative. Recommendation: post 03
   writes the correct rule, says in one line that the board wrote it with a plus and an
   extra $x_j$, and shows with one worked step that the board's version makes the error
   grow (9 to 32.49) while the correct one shrinks it (9 to 2.25).
2. **Brain numbers.** The lecture said each neuron connects to $10^6$ or $10^7$ others;
   M page 6 says $10^4$ to $10^5$, and $10^{10}$ neurons. The figure usually quoted today
   is about 86 billion neurons (nearer $10^{11}$) with thousands of connections each.
   Recommendation: use the deck's $10^4$ to $10^5$ connections, and say "about 86 billion
   neurons" with the deck's $10^{10}$ as a round older figure; or simply say "tens of
   billions of neurons, each joined to thousands of others".
3. **Perceptron learning algorithm.** The class skipped it, but the handout lists it for
   session 2 and the deck works the NOT gate. Recommendation: teach it in post 03 from the
   deck, with the NOT run and an OR run worked here, marked as added.
4. **Slide 6's numbers.** The spoken price threshold is 3,000; slide 6 writes 340 (with
   examples 320.50 and 720.8). The slide's column of $z$ values (1.5, 0, 0.5, 1.5) and the
   spoken "1.50, -0.5, -1.5" do not match the AND working ($-1.5, -0.5, -0.5, 0.5$).
   Recommendation: use 3,000 as spoken and the correct $z$ values, with no note in the
   post.
5. **"The hidden layer projects to a higher dimension, then back."** This is the lecture's
   picture and the deck has no other. A hidden layer maps to as many dimensions as it has
   nodes (more or fewer than the inputs), the bend is what matters, and nothing is
   projected back. Recommendation: keep the lecture's picture (it teaches the idea), then
   the two precise points in a short section of post 05, with the XOR network as the
   example that keeps 2 dimensions.
6. **XOR solved by hand in post 05.** Week 6 (deep feedforward networks) may solve XOR with
   training. Recommendation: keep the hand-set network here, since it is the clearest
   answer to "why does a hidden layer help", and let week 6 link back to it.
7. **Gradient descent depth.** Week 3 teaches gradient descent for one neuron in full.
   Recommendation: post 03 keeps the class's bowl and learning rate brief, with links to
   `ml/week-04/03-gradient-descent` and week 3.
8. **Slide pictures.** None proposed for copying: every board drawing redraws cleanly
   (slides 1, 2, 3, 4, 7 are the useful ones, and each is planned as a figure).
9. **Five posts.** Posts 02 and 03 cover the most ground. Recommendation: keep five posts
   plus the week page; the sample is already approved for the subject, so all five can be
   written at once.

## Main session review (2026-12-19)

Read against the other weeks' maps. Decisions taken here, binding on writers:

- No new sample post: the subject's voice was approved on week 1 post 01.
- Post 05's XOR network set by hand stays here; week 6 links back to it.

## Added 2026-12-23: post 06

### 06-building-a-network-by-hand.md: "Building a small network by hand"

Date 2026-11-01, as post 05. Not taught in class: no transcript range and no slide. Added because
5 of 7 past mid-sem papers ask it (`past-papers/working_folder/revision/skills.md`, topic 1) and no
post teaches the method. The post says nothing of papers or class. It uses its own examples, never
a paper's. Every number below was checked by script on every row, or on a grid of points for the
regions.

Kept in step with posts 01 to 05: step gives 1 when $z \ge 0$ (exactly 0 gives 1), the bias $b$ is
added, inputs are $x_1 \dots x_d$ ($d$ inputs), outputs of hidden neurons are $h$, "fires" means
gives 1, depth counts the hidden layers and the output layer (week 1 post 01).

- Headings:
  1. What problem this solves. Post 04: some tables need more than one line. Post 05: one hidden
     layer solves XOR, with weights that were simply given. Here: how to find such weights.
  2. One neuron as a gate. Everyday start: a car's seat belt buzzer (engine on AND belt not
     fastened). Method: weight 1 for a plain input, $-1$ for a negated one, 0 for one that does not
     matter; list the sums; put the cut halfway across the gap; bias = minus the cut. General
     biases for AND and OR with NOTs, for any number of inputs. NAND and NOR by turning the signs.
     Figure `cuts`.
  3. Inputs $-1$ and $1$. Same weights, new sums, so a new bias. Table of both biases. Figure `cuts`,
     third line.
  4. Any truth table. One hidden neuron per row that gives 1, then an OR. Worked on three inputs,
     rows 001, 100, 110. First a check that one neuron cannot do it. Figure `rownet`. Depth, width.
  5. Fewer neurons. Rows that differ in one input combine (100 and 110). Few zeros: one neuron per
     0 row, then an AND. "At least k" in one neuron (majority of three).
  6. A logical expression, layer by layer. $(x_1 \text{ OR } x_2)$ AND NOT $(x_2 \text{ AND } x_3)$,
     then one with three levels, where an input has to wait a layer.
  7. A region of the plane. An edge is a neuron; the side is settled by one inside point; a convex
     region is an AND. Triangle (1, 1), (5, 1), (3, 5). Figure `edges`. Then an L shape: two
     rectangles, two ANDs, an OR. Figure `union`.
  8. XOR of $n$ inputs. A hall light with $n$ switches. One hidden layer, one neuron per row:
     $2^{n-1} + 1$. Two-input XORs joined: $3(n-1)$, layers $2\lceil \log_2 n \rceil$ in pairs,
     $2(n-1)$ in a row. Figure `xortree`. Deeper: the two smaller networks, and why each count
     belongs to its construction.
  9. Checking the network; common mistakes.
  10. Symbols; what to remember; Test yourself.
- Figures: `cuts`, `rownet`, `edges`, `union`, `xortree`.
- Links: posts 02, 03, 04, 05; `dnn/week-01/01` (depth).

Shared terms added: convex region (06), XOR of $n$ inputs or odd parity (06). Width is defined in
`dnn/week-06/06-depth-width-and-training-in-practice`; this post gives it in one line.
