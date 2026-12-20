# Topic map: DNN lecture 7 (posts in week-07)

Drafted 2026-12-19 by a helper agent, reviewed by the main session, and approved by the owner on 2026-12-19 with all its recommendations.

Blog folder: `src/content/library/ai-ml-course/semester-1/deep-neural-networks/week-07/`
(not created yet). Date for the posts: 2026-12-13, the day of the lecture.

Sources:

- `transcript.md`, the whole recording, 00:00:03 to 02:20:33, cleaned in seven parts.
  Parts 1 and 2 overlap from 00:20:29 to 00:22:33, and parts 6 and 7 from 02:02:23 to
  02:02:41; use either copy. The gap from 00:58:32 to 00:59:23 falls inside post 03.
- Week 7 has no materials of its own. The first hour works the week 6 numerical deck,
  `../week-06/module5-dfnn-numerical.pdf`, typed out in
  `../week-06/working_folder/materials.md` ("slide N" below is a page of that deck). The
  rules the class calls rule 1, 2 and 3 are on page 5 of `../week-06/dfnn-class-notes.pdf`
  (same `materials.md`).
- **Use the deck's matrices, never the transcript's.** The transcript agents mistyped two
  matrices: part 1 swaps the first two rows of $W^{[1]}$ (with those rows $z^{[1]}$ would be
  $[0.2, 0.4, 0.2]$, not $[0.7, -0.1, 0.2]$), and part 2 swaps the first two columns of
  $W^{[2]}$. Parts 2 and 3 then copy $\delta^{[1]}$ and the new $W^{[1]}$ in the wrong order.
  The deck (`materials.md` pages 3 to 30) is right throughout; see "Corrected values".
- From 01:09:49 the class starts CNNs (module 6). No CNN deck was shared, so every CNN
  figure is drawn from what the transcript describes. The topic continues in week 8.
- Handout, session 6: image data; invariance, locality and channels; the convolution
  operation; learning a kernel; feature map and receptive field; padding and stride;
  1 x 1 convolution; pooling; multiple channels; LeNet. Week 7 reaches image data,
  locality, channels (in the parameter counts), convolution by hand, invariance (named),
  receptive field (named), pooling and the LeNet-shaped walk-through. Padding, 1 x 1
  convolution, learning a kernel and LeNet in full are left for week 8.

The lecture: the course notes; one full training step of a 2-3-2 network by hand (ReLU
hidden layer, sigmoid outputs, binary cross-entropy): the forward pass, the loss, the
backward pass with a dead ReLU neuron, and the update at learning rate 0.1; what the exam
may ask; gradient flow through four sigmoid layers; the derivative tables of the deck's
"Additional Reading"; a break; then CNNs: why a fully connected network fails on images,
locality and patches, a 1 x 3 kernel worked by hand on a 5 x 5 image, filters in text and
in faces, images as grids of intensities, the parameter counts of a fully connected and a
convolution layer, the definition of a CNN, hierarchical features with a second kernel,
pooling, flattening and the whole architecture, filter sizes and receptive fields.

## Corrected values used in this map

Every number below was recomputed (plain Python, unrounded, then rounded to three places).

- **The deck's forward and backward pass is right.** $z^{[1]} = [0.7, -0.1, 0.2]$,
  $a^{[1]} = [0.7, 0, 0.2]$, $z^{[2]} = [0.6, -0.02]$, $a^{[2]} = [0.646, 0.495]$ (unrounded
  0.6457, 0.4950), $L = 0.560$ (0.5603). $\delta^{[2]} = [-0.354, 0.495]$;
  $\partial L/\partial W^{[2]} = [[-0.248, 0, -0.071], [0.347, 0, 0.099]]$;
  $(W^{[2]})^\top\delta^{[2]} = [-0.043, 0.382, -0.361]$; $\delta^{[1]} = [-0.043, 0,
  -0.361]$; $\partial L/\partial W^{[1]} = [[-0.043, -0.022], [0, 0], [-0.361, -0.181]]$.
  New parameters as on slides 29 and 30: $W^{[2]} = [[0.425, -0.100, 0.607], [0.165, 0.700,
  -0.310]]$, $b^{[2]} = [0.235, -0.150]$, $W^{[1]} = [[0.504, 0.202], [-0.300, 0.800],
  [0.136, -0.382]]$, $b^{[1]} = [0.104, -0.200, 0.336]$.
- **Slide 23's order is fine.** The typist's doubt came from the transcript's misread
  $W^{[2]}$ (see Sources). Slide 21 gives $[-0.043, 0.382, -0.361]$ and slide 23 multiplies
  it by the ReLU slopes $[1, 0, 1]$ in the same order. Nothing to correct on the slides.
- **The $\frac{1}{2}$ in the loss.** Slide 15 averages the BCE over the two outputs
  ($-\frac{1}{2}\sum$), but slide 17 uses $\delta^{[2]} = a^{[2]} - y$, which is the gradient
  of the *summed* loss ($L_{sum} = 1.121$). For the averaged loss, every gradient is half:
  $\delta^{[2]} = [-0.177, 0.248]$, $\delta^{[1]} = [-0.021, 0, -0.181]$,
  $\partial L/\partial W^{[2]}_{11} = -0.124$ (confirmed by a finite-difference check).
  Halving every gradient is the same as halving the learning rate: the deck's step at
  $\eta = 0.1$ equals the averaged-loss step at $\eta = 0.2$. See "For the owner" 1.
- **Rule 1 and BCE.** The class notes' rule 1, "(predicted minus actual) times the slope of
  the output", is the MSE form. With BCE the factor $\frac{\partial L}{\partial a}$ is
  $\frac{a - y}{a(1-a)}$, and the sigmoid slope $a(1-a)$ cancels it, leaving $a - y$. In
  numbers: $[-1.549, 1.980] \odot [0.229, 0.250] = [-0.354, 0.495]$. Applying rule 1 as
  written would give $[-0.081, 0.124]$, which is wrong for this problem.
- **Check after the update (added, not in the deck).** With the deck's rounded new
  weights: $z^{[1]} = [0.709, -0.1, 0.281]$, $a^{[2]} = [0.670, 0.470]$, $L = 0.518$, down
  from 0.560. Neuron 2 is still dead ($z = -0.1$, its weights did not change). Under the
  averaged-loss gradients the new loss would be 0.539.
- **Gradient flow (slides 33, 34)** is right: 1, 0.2, 0.04, 0.008. For 50 layers the
  class's "almost 0" is $0.2^{49} \approx 5.6 \times 10^{-35}$.
- **Additional reading slips.** Slide 55: $\tanh'(2) = 1 - 0.964^2 = 0.071$, not 0.070.
  Slides 59 and 61: the third softmax value is 0.095 (unrounded 0.0954; the slide's 0.096
  comes from rounded intermediates). Slide 60: $-\ln(0.2347) = 1.449$, not 1.447. All other
  values on slides 44 to 76 check out ($\sigma'$ column 0.105, 0.149, 0.214, 0.244 (the deck rounds to 0.245); tanh
  0.964, $-0.905$, 0.664, $-0.291$; softmax of $[1, 2, 3]$ is 0.090, 0.245, 0.665).
- **CNN numbers.** $32 \times 32 \times 3 = 3{,}072$; $224 \times 224 \times 3 = 150{,}528$;
  one fully connected layer of 1,000 neurons on it: $150{,}528 \times 1{,}000 + 1{,}000 =
  150{,}529{,}000$; $50 \times 50 = 2{,}500$, $\times 3 = 7{,}500$; $1920 \times 1080 =
  2{,}073{,}600$ per channel ($6{,}220{,}800$ with three); $800 \times 600 \times 3 =
  1{,}440{,}000$. A conv layer of 64 filters of $3 \times 3 \times 3$:
  $(27 + 1) \times 64 = 1{,}792$. The 1 x 3 kernel $[0, 1, -1]$ on rows $10, 10, 10, 0, 0$
  gives $0, 10, 0$ on every row, a 5 x 3 map. The 2 x 2 kernel $[[1, 0], [0, 1]]$ on that
  map gives a 4 x 2 map of 10s. $32 \to 28$ needs a 5 x 5 filter at stride 1 with no
  padding ($32 - 5 + 1 = 28$); six such filters on 3 channels have
  $(5 \cdot 5 \cdot 3 + 1) \times 6 = 456$ parameters; 2 x 2 max pooling gives
  $14 \times 14 \times 6$.

## What the Library already holds

Paths: ml under `introduction-to-machine-learning/`, mfml under
`mathematical-foundation-to-machine-learning/`, dnn under `deep-neural-networks/`.

- DNN week 1: `dnn/week-01/02-a-tour-of-the-networks-in-this-course` already defines the
  kernel (filter), feature map, convolution, stride and pooling, with a 3 x 3 kernel on an
  8 x 8 image, the 150 million weights of a 1,000-node layer, and the correction that a
  kernel visits every position. Posts 04 to 06 remind in one line and link, and teach what
  is new. `dnn/week-01/03-data-features-and-labels` (pixel features, colour channels,
  150,528 numbers); `dnn/week-01/05-why-deep-learning-and-how-a-network-trains`
  (backpropagation, chain rule, vanishing gradient in one paragraph).
- DNN weeks 2 to 6 (being mapped in parallel; link by the file names in their maps):
  week 2 `04-xor-and-the-activation-function` (sigmoid, tanh, ReLU shapes and formulas);
  week 3 `02-the-update-rule-by-the-chain-rule`, `03-the-matrix-form` (computational
  graph); week 4 `03-the-sigmoid-and-logistic-regression` ($\sigma' = \sigma(1-\sigma)$
  derived), `04-binary-cross-entropy` (the one-neuron BCE gradient and the cancellation:
  decided, week 7 links back and does not redo it); week 5 `02-softmax`,
  `03-categorical-cross-entropy`, `04-one-step-of-mini-batch-sgd-by-hand` (softmax with
  CCE gradient $\hat{y} - y$: decided, week 7 links back), `05-inference-and-generalising`
  (confidence score). Week 6 holds the one-neuron example, the 2-3-2-1 class-notes network
  with the three rules, activation functions and their derivatives, the vanishing gradient
  in words, ReLU's properties, and parameter counts. Its file names are not yet known: the
  main session fills them in where this map says "week 6 post on ...".
- ML: `ml/week-04/03-gradient-descent`, `ml/week-04/04-the-gradient-and-the-full-algorithm`
  (the $\theta_0$ update multiplied by $x_0 = 1$, which the class used to explain the bias
  gradient), `ml/week-04/09-bias-variance-and-overfitting`,
  `ml/week-02/09-what-real-data-looks-like` (sparse data),
  `ml/week-03/07-feature-engineering-binning-and-encoding` (PCA named).
- MFML: `mfml/week-01/05-matrices-and-row-operations` (matrix product, transpose);
  `mfml/week-03/01-norms` (norm); `mfml/week-03/04-angles-and-orthogonality` (cosine
  similarity); `mfml/week-04/03-trace-eigenvalues-and-eigenvectors` and
  `mfml/week-04/05-symmetric-matrices-and-the-spectral-theorem` (for the spectral norm).
- `mid-sem-revision/02-deep-neural-networks`: link from the week page.

## Posts

Six posts, about 2,000 to 2,500 words each, picture first (the `visuals` skill). No new
sample post: the subject's voice was approved on week 1 post 01. Three posts finish the
feedforward numericals (00:03 to 01:00), three start CNNs (01:10 to 02:20).

Conventions for posts 01 to 03, said once in post 01: the deck's column vectors,
$z^{[l]} = W^{[l]} a^{[l-1]} + b^{[l]}$, with $W^{[l]}$ of shape (neurons in layer $l$) by
(neurons in layer $l - 1$); week 6's main deck writes row vectors and $z = hW + b$, the same
numbers transposed. Layer index in square brackets, $a^{[0]} = x$. Learning rate $\eta$, as
in weeks 3 to 5 (slides 28 and 29 write $\alpha$, slide 31 writes $\eta$). Natural logs.
The class notes' rule numbers: rule 1 output error, rule 2 hidden error, rule 3 weight
gradient (the instructor numbered them differently while talking; one line in post 02).

### 01-a-2-3-2-network-forward-pass-and-loss.md: "A 2-3-2 network by hand: the forward pass and the loss"

- Time: 00:03:12 to 00:21:30 (what differs from last week, the matrices and the drawing,
  four questions, the forward pass, the computational graph, the BCE loss).
- Slides: 3 to 16.
- Headings:
  1. Where this sits. Week 6 trained a network with sigmoid everywhere and mean squared
     error (link week 6 post on the 2-3-2-1 network). This problem changes two things:
     ReLU in the hidden layer with sigmoid at the output, and BCE because the task is
     classification (MSE for regression, BCE for binary, categorical cross-entropy for
     multi-class; links week 4 `04-binary-cross-entropy`, week 5
     `03-categorical-cross-entropy`). A two-column table: last week, this week.
  2. The network and its matrices. Figure: slide 4 redrawn, $x_1 = 1.0$, $x_2 = 0.5$, three
     hidden nodes, two outputs, target $[1, 0]$, a bias node $x_0 = 1$ above each layer.
     Why $W^{[1]}$ is 3 x 2 (one row per hidden neuron, one column per input) and
     $W^{[2]}$ is 2 x 3; $b^{[1]}$ has three entries because the bias node feeds three
     neurons, $b^{[2]}$ two. The shape rule, and the conventions above. One line: the
     class says "three hidden layers" and "two output layers" meaning three and two
     neurons in one layer each. Kept questions 00:09:06 and 00:09:46 (how the bias is a
     weight on an input fixed at 1, one bias node per layer), 00:10:19 (the given weights
     are the random starting values that training changes), 00:11:02 (1.0 and 0.5 are the
     two feature values).
  3. Layer 1: $z^{[1]} = W^{[1]}x + b^{[1]}$. Drawn worked example: each row of $W^{[1]}$ as
     a dot product with $x$, then the bias: $[0.6, 0.1, -0.1] + [0.1, -0.2, 0.3] = [0.7,
     -0.1, 0.2]$. Matrix product reminder and link `mfml/week-01/05-matrices-and-row-operations`.
  4. ReLU, and a dead neuron. $a^{[1]} = \max(0, z^{[1]}) = [0.7, 0, 0.2]$. Figure: slide 8
     redrawn, neuron 2 greyed with its outgoing lines faded. What "dead" means here: for
     this input it outputs 0, so it passes nothing forward, and (post 02) it gets no
     gradient back. ReLU reminder, link week 2 `04-xor-and-the-activation-function`.
  5. Layer 2 and the sigmoid. $z^{[2]} = W^{[2]}a^{[1]} + b^{[2]} = [0.4, 0.08] + [0.2,
     -0.1] = [0.6, -0.02]$; $\sigma(0.6) = 1/(1 + 0.549) = 0.646$, $\sigma(-0.02) =
     1/(1 + 1.020) = 0.495$. Drawn worked example.
  6. The forward pass as a computational graph. Figure: slide 13 redrawn, with the numbers
     under each node. Reminder of what a computational graph is, link week 3
     `03-the-matrix-form`.
  7. The loss. $L = -\frac{1}{n}\sum_i [y_i \ln a_i + (1 - y_i)\ln(1 - a_i)]$ with $n = 2$.
     Figure: the two outputs, each with the one term its target keeps ($-\ln 0.646 =
     0.437$ for the output whose target is 1, $-\ln 0.505 = 0.683$ for the one whose target
     is 0); mean 0.560. One line on the $\frac{1}{2}$ as decided by the owner (see "For the
     owner" 1). Added: two sigmoid outputs make two separate yes-or-no answers; a problem
     with exactly one of two classes would usually have one sigmoid output, or a softmax
     over two (link week 5 `02-softmax`).
  8. What to remember; Test yourself (writer's own variations, every number recomputed).
- Demo (canvas): this network with sliders for $x_1$ and $x_2$ (say $-1$ to 2). It shows
  $z^{[1]}$, $a^{[1]}$ with any dead neuron greyed, $a^{[2]}$ and the loss, live. Moving
  the inputs switches neurons on and off, which shows that "dead" depends on the input.
- Kept questions: 00:09:06, 00:09:46, 00:10:19, 00:11:02.
- Added beyond the lecture: the shape rule stated in general; two sigmoid outputs versus
  one; the note on the $\frac{1}{2}$.
- Links: post 02; week 6 post on the 2-3-2-1 network; week 2 `04-xor-and-the-activation-function`;
  week 3 `03-the-matrix-form`; week 4 `04-binary-cross-entropy`; week 5 `02-softmax`.

### 02-backpropagation-through-the-2-3-2-network.md: "Backpropagation by hand: errors, gradients and one update"

- Time: 00:21:30 to 00:52:09 (the goal, the output error, the "who made the error"
  analogy, the output gradients and the bias question, the three rules, the hidden error,
  the hidden gradients, the backward graph, the update, what the exam asks).
- Slides: 17 to 31; class notes page 5 (the three rules).
- Headings:
  1. Sharing out the blame. The total error of 0.560 is known; backpropagation works out
     each layer's share and changes each layer's weights to match (the class's analogy: an
     error of 10 units made by three people together). Figure: a strip of the five steps,
     output error, output gradients, hidden error, hidden gradients, update. Kept question
     00:23:58.
  2. The three rules. Table: rule 1 (output neuron), rule 2 (hidden neuron), rule 3 (any
     weight), each in words and as a formula. Reminder: they are the chain rule worked out
     once (link week 6 post on the three rules; `dnn/week-01/05-why-deep-learning-and-how-a-network-trains`).
     Kept question 00:26:15 (the chain rule in theory, the rules as the shortcut; why the
     loss has no direct line to $W^{[1]}$). One line on the instructor's spoken numbering.
  3. The output error $\delta^{[2]} = a^{[2]} - y = [-0.354, 0.495]$. Why it is so simple:
     $\delta^{[2]} = \frac{\partial L}{\partial a} \odot \sigma'(z)$, and in numbers
     $[-1.549, 1.980] \odot [0.229, 0.250] = [-0.354, 0.495]$. Drawn as two factors and
     their product. The algebra is in week 4 `04-binary-cross-entropy`: one line and the
     link, no rederivation. Rule 1 as written in the notes is the MSE form; with BCE the
     slope cancels (see "Corrected values"). Kept question 00:23:18 (what the $[2]$ means).
  4. The output gradients. $\frac{\partial L}{\partial W^{[2]}} = \delta^{[2]}(a^{[1]})^\top$
     drawn as a grid: rows labelled with $\delta$, columns with $a^{[1]}$, each cell their
     product (rule 3). Added: a one-line refresher on this "outer product". The middle
     column is 0: the dead neuron sent nothing forward, so the weights leaving it get no
     gradient. $\frac{\partial L}{\partial b^{[2]}} = \delta^{[2]}$. Kept question 00:30:45:
     the bias is a weight on an input that is always 1, so nothing multiplies its gradient,
     the same as $\theta_0$ in linear regression (link
     `ml/week-04/04-the-gradient-and-the-full-algorithm`).
  5. The hidden error (rule 2). $\delta^{[1]} = (W^{[2]})^\top\delta^{[2]} \odot
     \text{ReLU}'(z^{[1]})$. Figure: slides 22 and 24 redrawn as two panels: the output
     errors flowing back along the weights to give $[-0.043, 0.382, -0.361]$, then the
     ReLU slopes $[1, 0, 1]$ wiping out the dead neuron's 0.382. Why the transpose: each
     hidden neuron collects the errors of the outputs it feeds, each weighted by the
     connecting weight; row $j$ of $W^{[2]\top}$ lists those weights. $\odot$ explained
     (entry by entry). One-line correction: ReLU's slope is 1 for a positive input and 0
     otherwise whatever the task; it has nothing to do with this being binary
     classification. Instructor's question 00:40:13.
  6. The hidden gradients (rule 3). $\frac{\partial L}{\partial W^{[1]}} = \delta^{[1]}x^\top
     = [[-0.043, -0.022], [0, 0], [-0.361, -0.181]]$, drawn as a grid like heading 4;
     $\frac{\partial L}{\partial b^{[1]}} = \delta^{[1]}$.
  7. The whole backward pass as a graph. Figure: slide 27 redrawn, with the values at
     $\delta^{[2]}$ and $\delta^{[1]}$. The class read it from the loss end; the figure runs
     right to left so it does not look like a forward pass.
  8. One update at $\eta = 0.1$. Table per parameter: old, gradient, new (the deck's
     values). The dead neuron's row of $W^{[1]}$ and $b^{[1]}$, and its column of
     $W^{[2]}$, do not change. Added check: run forward again and the loss falls from
     0.560 to 0.518, outputs $[0.670, 0.470]$, both nearer their targets. Added: neuron 2
     is still dead ($z = -0.1$), and with this input it can never get a gradient to change
     that; a neuron dead for every input is the "dying ReLU" problem, which leaky ReLU
     avoids (link week 6 post on activation functions).
  9. What an exam asks (00:45:53 to 00:49:59). Concentrate on rules 2 and 3 (slides 21 and
     25). A problem this size will not come; expect one or two neurons, or one parameter:
     $W^{[2]}$ or $b^{[2]}$ need only the output error, $W^{[1]}$ or $b^{[1]}$ need one more
     step back. Conceptual questions: explain each rule with an example; why the gradient
     is needed; why the chain rule; why $\partial L/\partial W^{[1]}$ cannot be found
     directly. The remark that understanding, more than code, is what matters, in one line.
  10. What to remember; Test yourself (for example: update only $b^{[2]}$; which entries of
      $\partial L/\partial W^{[1]}$ are zero and why). Every number recomputed by the writer.
- Demo (optional): a learning-rate slider for this one step, showing the loss after the
  update for $\eta$ from 0 to 3. Recompute the curve in the demo's own code; do not quote
  values from this map beyond $\eta = 0.1$.
- Kept questions: 00:23:18, 00:23:58, 00:26:15, 00:30:45; instructor's questions 00:40:13
  and 00:52:01 (no questions came).
- Added beyond the lecture: the numeric factors of $\delta^{[2]}$; rule 1 with BCE; the
  outer product refresher; why the transpose; the check after the update; dying ReLU.
- Links: post 01; post 03; week 4 `04-binary-cross-entropy`; week 6 posts on the three
  rules and on activation functions; `ml/week-04/04-the-gradient-and-the-full-algorithm`;
  `mfml/week-01/05-matrices-and-row-operations` (transpose).

### 03-gradient-flow-and-the-derivatives-to-remember.md: "How gradients shrink with depth, and the derivatives to remember"

- Time: 00:52:18 to 01:00:11 (gradient flow through four sigmoid layers; the "Additional
  Reading" tour: activation derivatives, the softmax and cross-entropy problem, the loss
  derivatives, the two comparison tables; closed-book advice).
- Slides: 33, 34, 44 to 61, 63 to 76, 78, 79.
- Headings:
  1. The gradient-flow problem (slide 33). Four layers with weights, sigmoid activations,
     every weight matrix of spectral norm 0.8, every sigmoid slope 0.25, output error 1.
     Spectral norm explained in two lines (the most the matrix can stretch any vector;
     for a symmetric matrix, its largest eigenvalue in size; links `mfml/week-03/01-norms`,
     `mfml/week-04/05-symmetric-matrices-and-the-spectral-theorem`). The formula
     $|\delta^{[l-1]}| = |\delta^{[l]}| \cdot \|W^{[l]}\| \cdot |g'^{[l-1]}|$ is rule 2
     measured in sizes; added: it is an upper bound, since a matrix stretches most vectors
     by less than its norm. One-line correction: the four layers are the four with weights
     (three hidden and the output); layer 1 is the first hidden layer, and the input layer
     has no $\delta$ (the class counted it as "one input layer").
  2. The numbers. Table 1, 0.2, 0.04, 0.008, a factor of $0.8 \times 0.25 = 0.2$ per layer,
     0.8% after three steps. Figure: bars per layer on a log scale. With 50 layers,
     $0.2^{49} \approx 5.6 \times 10^{-35}$: the first layers get almost no signal, the
     vanishing gradient (reminder, link `dnn/week-01/05-why-deep-learning-and-how-a-network-trains`
     and week 6 post on the vanishing gradient).
  3. Why sigmoid, and what tanh and ReLU change (added). Sigmoid's slope is at most 0.25
     (link week 4 `03-the-sigmoid-and-logistic-regression`), tanh's at most 1, ReLU's
     exactly 1 for an active neuron. Small multiples: the same four layers with factor
     0.2, 0.8 and 0.8, ending at 0.008, 0.512, 0.512. The weights matter too: a norm
     below 1 still shrinks the signal, above 1 it grows (exploding gradient, named only).
  4. Derivatives of the activations (slides 44 to 56). Table: sigmoid, tanh, ReLU, with
     formula, range and derivative in terms of the output. The class said derivations
     will not be examined; give the sigmoid one as a link (week 4 post 03) and the tanh one
     as a short aside (quotient rule, the numerator simplifies to 4). Worked table from
     slides 53 to 56, $z = [2.0, -1.5, 0.8, -0.3]$, with $\tanh'(2) = 0.071$ (slide says
     0.070, one line).
  5. Derivatives of the losses (slides 63 to 76, 79). Table: MSE $\frac{1}{2}(\hat{y}-y)^2
     \to \hat{y} - y$; MAE $\to \text{sign}(\hat{y} - y)$; BCE $\to
     \frac{\hat{y} - y}{\hat{y}(1-\hat{y})}$; cross-entropy $\to -\frac{y_j}{\hat{y}_j}$.
     The examples of slides 66, 69 and 73 as one small drawn table. The class's advice:
     the mid-semester exam is closed book, so learn these four.
  6. Output layer and loss together (added; the most useful table for the exam). The
     error at the output, $\delta = \partial L/\partial z$, for each pairing: MSE with no
     activation $\hat{y} - y$; MSE with sigmoid $(\hat{y} - y)\hat{y}(1-\hat{y})$ (week 6's
     class example); BCE with sigmoid $\hat{y} - y$ (post 02, week 4 post 04); cross-entropy
     with softmax $\hat{y} - y$ (week 5 post 04). The three clean cases are why those
     pairings are the standard ones.
  7. The softmax problem (slides 57 to 61), short, as practice: $z = [2.0, 1.0, 0.1,
     -1.0]$, true class 2. Subtract the largest logit, softmax $[0.638, 0.235, 0.095,
     0.032]$, loss $-\ln 0.235 = 1.449$, gradient $[0.638, -0.765, 0.095, 0.032]$. One line
     on the slide's 0.096 and 1.447. Links week 5 `02-softmax`, `03-categorical-cross-entropy`,
     `04-one-step-of-mini-batch-sgd-by-hand`.
  8. The comparison tables (slides 78, 79) as one table, with a ReLU column added (the deck
     compares sigmoid, tanh and softmax only).
  9. What to remember; Test yourself.
- Demo (canvas): gradient flow. Sliders for the number of layers (1 to 50) and the weight
  norm (0.5 to 1.5), and a choice of sigmoid, tanh or ReLU (slope taken at its maximum).
  Bars on a log scale show $|\delta|$ at each layer.
- Kept questions: none were asked in this range.
- Added beyond the lecture: spectral norm; the upper-bound note; tanh and ReLU compared;
  the output-error table; the ReLU column; exploding gradient named.
- Links: post 02; week 4 posts 03 and 04; week 5 posts 02, 03, 04; week 6 posts on
  activation functions and the vanishing gradient; mfml norms and spectral theorem.

### 04-why-images-need-a-different-network.md: "Images as numbers, and why a fully connected network fails on them"

- Time: 01:09:49 to 01:24:14 (the two limits, locality, patches); 01:37:28 to 01:38:30
  (image classification); 01:40:41 to 01:41:47 (object recognition and confidence);
  01:44:09 to 01:51:47 (pixel intensities, grayscale and RGB, the semantic gap, image
  sizes, the 150 million parameter example). Reordered a little so the post starts from
  what an image is.
- Slides: none shared; the CNN slides the class saw are described in the transcript
  (cat or not; bird, flower, elephant; a person, a dog and an umbrella in boxes; a digit 8
  as intensities; an RGB picture; the semantic gap; the 224 x 224 x 3 question).
- Headings:
  1. Where this sits: module 6, convolutional networks. Week 1 post 02 gave a first sketch
     (link); this post and the next two teach them properly; the topic continues in week 8.
  2. An image is a grid of numbers. Figure: a small made-up grayscale digit 8 as
     intensities (high where white, near 0 where black), then an RGB image as three
     stacked grids. 8 bits give $2^8 = 256$ values, 0 to 255 (the class said "0 to 256"
     first and corrected it). Shape height x width x channels: $32 \times 32 \times 3$,
     $800 \times 600 \times 3$. One-line correction: a grayscale image has one channel
     (the class said "two"). Instructor's question 01:10:32 (how many channels: three).
     Link `dnn/week-01/03-data-features-and-labels`.
  3. What we ask of images. Classification: cat or not (binary, sigmoid), bird, flower or
     elephant (three classes, softmax). Object recognition: several boxes, each with a
     label and a confidence such as 0.910. Added, one line: each box gets its own softmax
     over the classes (the class tied softmax to "several objects"). Confidence reminder,
     link week 5 `05-inference-and-generalising`.
  4. Limit 1: too many weights. One neuron on a $32 \times 32 \times 3$ image needs 3,072
     weights (instructor's question 01:12:00); on $224 \times 224 \times 3$, 150,528; a
     layer of 1,000 neurons, $150{,}528 \times 1{,}000 + 1{,}000 = 150{,}529{,}000$ (kept
     question 01:51:10 on why 1,000 neurons and the plus 1,000). $50 \times 50$ is 2,500
     (7,500 in colour); $1920 \times 1080$ is about 2 million per channel. Figure: bars on
     a log scale. Why it hurts: every weight is updated for every image (slow), and
     (added) so many weights overfit easily (link `ml/week-04/09-bias-variance-and-overfitting`).
     Link week 6 post on counting parameters.
  5. Limit 2: neighbours are ignored. Pixels (10, 10) and (10, 11) are nearly the same,
     yet a fully connected layer treats them as unrelated inputs; the dog's ear covers many
     neighbouring pixels. Spatial relationship, locality of reference. The semantic gap:
     the raw grid does not say which pixels belong together. Added figure: an image and
     the same pixels shuffled by one fixed rule; to a fully connected network they are the
     same problem, since it would learn exactly as well on either. That is what "ignores
     position" means.
  6. The fix: look at small patches, with the same weights everywhere. Locality: each
     output looks at a small patch. The same small set of weights is used for every patch
     (parameter sharing, named here, taught in post 05). One line: the class's picture of
     a 224 x 224 image cut into 32 x 32 tiles is loose; a kernel is small and slides over
     every position (link week 1 post 02, which made the same correction).
  7. What to remember; Test yourself.
- Demo (canvas): an image-size slider (side from 28 to 1024, colour on or off). It shows
  the parameter count of one fully connected layer of 1,000 neurons next to that of a
  conv layer of 64 filters of 3 x 3 (1,792 in colour, 640 in grayscale), on a log scale.
  The conv count does not move: it does not depend on the image size.
- Kept questions: instructor's questions 01:10:32 and 01:12:00; 01:51:10. The student's
  remark at 01:40:41 (the idea is roughly clear) needs no answer.
- Added beyond the lecture: one channel for grayscale; one softmax per box; overfitting as
  a second cost; the shuffled-pixels figure; the demo's point that conv parameters do not
  grow with the image.
- Links: posts 05 and 06; week 1 posts 02 and 03; week 5 post 05; week 6 post on parameter
  counts; ml bias and variance.

### 05-convolution-by-hand.md: "Convolution by hand: a kernel, its feature map, and why it needs so few weights"

- Time: 01:24:14 to 01:37:28 (the 1 x 3 kernel on a 5 x 5 image, who chooses the filter,
  the text questions); 01:38:30 to 01:40:41 (face detection and black and white filters);
  01:51:47 to 01:55:14 (the conv layer's 1,792 parameters, the 64 filters questions,
  local connectivity and parameter sharing).
- Slides: none shared (face detection with a bounding box and black and white rectangle
  filters; the 3 x 3 x 3 with 64 filters question).
- Headings:
  1. A kernel slides. One-line reminders of kernel (filter), feature map, stride and
     convolution, linking week 1 post 02.
  2. Worked example. The 5 x 5 image (three columns of 10, two of 0), the 1 x 3 kernel
     $[0, 1, -1]$, stride 1. Step panels: windows $10, 10, 10 \to 0$; $10, 10, 0 \to 10$;
     $10, 0, 0 \to 0$; every row gives $0, 10, 0$, so a 5 x 3 feature map. Instructor's
     question 01:28:58. Added: the 10 marks where bright meets dark, so this kernel is a
     vertical edge detector. Added: the output size, $n - f + 1$ along each direction at
     stride 1 with no padding ($5 - 3 + 1 = 3$ columns, $5 - 1 + 1 = 5$ rows), and
     $\lfloor (n - f)/s \rfloor + 1$ with stride $s$; padding comes in week 8. Added, one
     line: what deep learning calls convolution does not flip the kernel (strictly it is
     cross-correlation); this does not change anything learned.
  3. Where the saving really comes from. The class said the kernel "squeezes" the image
     and so cuts the parameters. Correct it gently: the map is smaller (5 x 5 to 5 x 3),
     but the saving in weights comes from the kernel's 3 weights being reused at every
     position. Figure: one fully connected neuron with 25 lines to the image, against conv
     outputs each with 3 lines, the same three colours repeated. Local connectivity and
     parameter sharing (01:55:14).
  4. Who chooses the filter. Kept question 01:30:48: the designer chooses the size and how
     many; added: the values are learned in training like any weights (the handout's
     "learning a kernel", week 8); the hand-set kernel shows the kind of thing a learned
     one becomes.
  5. Filters as patterns: faces. Black and white rectangles, read as 0 and 1, a 2 x 1
     filter among others, each covering a different part of the face; the bounding box;
     why a face lock rejects another face. Added: these rectangles are the hand-designed
     Haar-like features of the Viola-Jones face detector (2001); a CNN learns its own
     filters instead.
  6. Colour and many filters. A 3 x 3 filter on a colour image spans all three channels:
     $3 \times 3 \times 3 = 27$ weights and one bias, so one feature map. 64 filters:
     $(27 + 1) \times 64 = 1{,}792$. Figure: a 3 x 3 x 3 block over the RGB stack giving
     one map, then 64 maps stacked. Against 150,529,000 for the fully connected layer.
     Kept questions 01:53:26 and 01:54:19, with the right answer: each of the 64 filters
     slides over the whole image and learns a different pattern, giving 64 feature maps;
     running them side by side on a GPU is a speed bonus, not the reason for having 64
     (the class answered "for speed", then at 01:56:15 said different filters detect
     different patterns). Added: on a 224 x 224 x 3 image at stride 1 with no padding the
     output is $222 \times 222 \times 64$.
  7. The same idea outside images. Kept questions 01:31:47 and 01:34:38: the class's
     answer, a document-word matrix (D1 to D5; cricket, film, movie, soccer) that is
     sparse (link `ml/week-02/09-what-real-data-looks-like`), embeddings, the distributional
     hypothesis, cosine similarity (link `mfml/week-03/04-angles-and-orthogonality`), all
     next semester in NLP. Added, the precise answer: convolution suits any data where
     neighbours matter in a fixed order: a sentence as a row of word vectors (a kernel
     over three words at a time), sound over time. The columns of a document-word matrix
     have no order, so its sparseness is a different problem (reducing dimensions), not
     one convolution solves. TF-IDF named only.
  8. What to remember; Test yourself.
- Demo (canvas): a kernel sliding over a small image (the 5 x 5 example, and an 8 x 8 one
  with a diagonal edge). Choose the kernel (the class's $[0, 1, -1]$, a 3 x 3 vertical
  edge, a 3 x 3 horizontal edge), step or drag it; the feature map fills cell by cell, with
  the multiply-and-add shown for the current position.
- Kept questions: instructor's question 01:28:58; 01:30:48, 01:31:47, 01:34:38, 01:53:26,
  01:54:19.
- Added beyond the lecture: edge detector; output size formula; no flip; where the saving
  comes from; learned kernels; Haar-like features; the right answer on 64 filters; the
  222 x 222 x 64 output; convolution on sequences.
- Links: posts 04 and 06; week 1 post 02; ml sparse data; mfml cosine similarity.

### 06-how-a-cnn-is-built.md: "How a CNN is built: layers of features, pooling, and the fully connected end"

- Time: 01:42:05 to 01:44:09 (the shape of a CNN, squeeze then connect); 01:55:14 to
  02:19:28 (definition, why CNNs, hierarchical features and the second kernel, the whole
  architecture, flattening, three properties of images, pooling, filter sizes,
  hierarchical learning again, the 32 x 32 x 3 walk-through, convolution against pooling,
  receptive fields, the fully connected layer).
- Slides: none shared (a network drawn as shrinking blocks; the definition; the "why
  CNNs" list; three properties; a receptive-field table; input, conv 1, pool, conv 2, pool,
  FC, output with 32 x 32 x 3 and 28 x 28 x 6).
- Headings:
  1. What a CNN is. The definition: a deep network for grid-like data where neighbours
     matter; it finds simple patterns (edges, corners) early and combines them into
     objects (faces, cars) later, loosely like the visual cortex. The "why CNNs" list:
     translation invariance, local patterns, hierarchical features. Added: convolution
     finds a pattern wherever it sits (the same kernel everywhere), and pooling adds a
     little tolerance to small shifts. One line: this "translation invariance" is not the
     softmax property of the same name in week 5 `02-softmax`.
  2. Features built in layers. Low level (edges), mid level (textures, patterns), high
     level (objects); the bird's beak and tail. Worked example: a second kernel
     $[[1, 0], [0, 1]]$ at stride 1 on the 5 x 3 map from post 05 gives a 4 x 2 map of 10s
     (the class used made-up values; its one window $0 \cdot 1 + 10 \cdot 0 + 10 \cdot 0 +
     0 \cdot 1$ can be shown as a single step). Figure: two stages, image to map to
     smaller map. Added: receptive field defined with this example: one value of the
     second map depends on a 2 x 4 patch of the original image. Kept question 02:02:23.
  3. Filter sizes and receptive fields. Kept question 02:11:33. The class gave both "big
     filters first, smaller later" (02:11:40) and "small filters early, larger receptive
     fields deeper" (02:17:21). Give the consistent account: early layers use small
     filters for precise edges and corners; the receptive field grows with depth even when
     every filter is small; many modern networks use 3 x 3 throughout (VGG, week 8, named
     only). The eyebrow, nostril, pupil and cat's-nose examples stay, as small details
     that need fine filters. The class's remark that one filter size throughout can
     overfit is not the usual reason; leave it out of the main line, one line at most.
  4. Pooling. Max and average pooling (02:10:08); a 2 x 2 window at stride 2 halves each
     side. A new small worked example (made up, recomputed; week 1 post 02 has one, so
     link it and use different numbers). Pooling learns nothing: it has no weights (what
     the class meant by "no mathematical operation"). Kept question 02:16:47 (convolution
     against pooling). The three properties of images (02:09:13), each tied to its part:
     small patterns (small kernels), the same pattern in many places (one kernel used
     everywhere), subsampling keeps the object (pooling). One line: "temporal
     relationship" belongs to sequences, not images.
  5. The whole pipeline. Input, then [convolution, activation, pooling] x N, then
     flatten, then fully connected layers, then the output (softmax for several classes,
     sigmoid for two). Figure: the shrinking blocks (01:42:05) ending in a flatten step (a
     small grid unrolled into one row) and a small fully connected network. Added: the
     activation (usually ReLU) after each convolution keeps the stack from collapsing
     into one linear step (link week 2 `04-xor-and-the-activation-function`). The
     trade-off: each round loses some information (PCA as the comparison, link
     `ml/week-03/07-feature-engineering-binning-and-encoding`), so the designer picks N.
     The fully connected end makes the final decision, feature vector in, class
     probabilities out. Correction in one short paragraph: the class said the result is
     "scaled up again" to the input's size (01:43:06, 01:44:09, 02:00:39). For
     classification the output is a set of class scores; networks that output a whole
     image (segmentation) do scale back up, with a separate decoder half (named only).
  6. Shapes through a small CNN. Input $32 \times 32 \times 3$, conv 1 gives
     $28 \times 28 \times 6$, 2 x 2 max pooling gives $14 \times 14 \times 6$, then conv 2,
     pool, fully connected, output (02:15:37). Added: what makes 28 (six 5 x 5 filters,
     stride 1, no padding: $32 - 5 + 1$) and the 456 parameters of conv 1. Figure: the
     blocks with their shapes. The rest of this network (LeNet) is week 8.
  7. What to remember; Test yourself.
- Demo (canvas): a shape calculator. Choose the input side and channels, then for each
  stage the filter size, number of filters, stride and pooling; it shows each stage's
  output shape and parameter count, and the length of the flattened vector.
- Kept questions: 02:02:23, 02:11:33, 02:16:47.
- Added beyond the lecture: what convolution and pooling each give towards invariance;
  receptive field with numbers; the consistent account of filter sizes; activation inside
  the block; the correction on "scaling up"; the 5 x 5 filters and 456 parameters.
- Links: posts 04 and 05; week 1 post 02; week 2 post 04; week 5 post 02; ml PCA.

### Week page (index.md)

Outcomes, then "Course notes": many practice questions shared, numericals to be covered
over the next days (00:00:03); CNNs will get the time they need, with an extra one-hour
class if required (00:01:23); the backpropagation "rule book" PDF to read (00:03:12);
problems this big are not likely in the exam (00:03:12, also in post 02); the instructor's
question on prior deep learning experience (00:00:59); the request to speak up, the topic
matters beyond the exam (00:22:33); mid-semester closed book, comprehensive exam open book
(01:00:11); the break and the remark on low attendance, all instructors set the papers
(01:05:12); the class ran 20 minutes over and CNNs continue next lecture (02:19:28). Link
`mid-sem-revision/02-deep-neural-networks`. "To check" lists whatever stays open from "For
the owner".

## Questions from the lecture

All are kept (nothing said is left out):

- Post 01: 00:09:06, 00:09:46, 00:10:19, 00:11:02.
- Post 02: 00:23:18, 00:23:58, 00:26:15, 00:30:45; instructor asks 00:40:13 and 00:52:01.
- Post 03: none.
- Post 04: instructor asks 01:10:32 and 01:12:00; 01:51:10; remark 01:40:41.
- Post 05: instructor asks 01:28:58; 01:30:48, 01:31:47, 01:34:38, 01:53:26, 01:54:19.
- Post 06: 02:02:23, 02:11:33, 02:16:47.
- Week page: instructor asks 00:00:59; 00:22:33 (class says it is following); 01:05:12.

## Shared terms (each defined once, in the post named)

| Term | Post |
| --- | --- |
| layer index $[l]$, $W^{[l]}$, $b^{[l]}$, $z^{[l]}$, $a^{[l]}$; the shape rule | 01 |
| switched off (a ReLU outputting 0 for one input) and dead (off for every input; see week 6 post 05) | 01 |
| ReLU, sigmoid, BCE, computational graph (reminders) | 01 |
| error of a layer $\delta^{[l]}$; the three backpropagation rules (reminder, link week 6) | 02 |
| outer product, element-wise product $\odot$ | 02 |
| dying ReLU, leaky ReLU (reminder) | 02 |
| spectral norm (matrix norm) | 03 |
| gradient flow; exploding gradient (named) | 03 |
| MAE derivative, sign function | 03 |
| output error for each loss and output pairing | 03 |
| grayscale and RGB image, intensity, 8-bit range, image shape H x W x C | 04 |
| image classification, object recognition (detection), bounding box | 04 |
| spatial relationship (locality of reference), semantic gap | 04 |
| local connectivity, parameter sharing | 05 |
| output size $n - f + 1$; padding (named, week 8) | 05 |
| multi-channel filter; number of filters = number of feature maps | 05 |
| Haar-like features (named); embedding, distributional hypothesis (named) | 05 |
| CNN (formal definition), translation invariance | 06 |
| hierarchical features (low, mid, high level), receptive field | 06 |
| flattening; the [conv, activation, pool] x N block | 06 |

Terms taught elsewhere get a one-line reminder and a link: kernel (filter), feature map,
convolution, stride, pooling (week 1 post 02); colour channel, pixel feature (week 1
post 03); vanishing gradient, chain rule (week 1 post 05); softmax, categorical
cross-entropy, confidence score (week 5); fully connected (week 1 post 01); parameter
count, activation derivatives (week 6); sparse data, PCA, overfitting (ml); norm,
eigenvalue, cosine similarity, transpose (mfml).

## For the owner

1. **The $\frac{1}{2}$ in the BCE loss.** The deck averages the loss over the two outputs
   (0.560) but uses $\delta^{[2]} = a - y$, which belongs to the summed loss (1.121); the
   averaged loss would halve every gradient. Recommendation: keep the deck's numbers (they
   are what the class worked and what an answer key will follow), and add a short aside:
   "$a - y$ is exact for the summed loss; averaging over outputs halves every gradient,
   which is the same as halving $\eta$", with the halved $\delta^{[2]} = [-0.177, 0.248]$.
2. **Rule 1 with BCE.** The class notes' rule 1 (predicted minus actual, times the slope)
   is the MSE form; with BCE and a sigmoid the slope cancels. Recommendation: say so in
   post 02 with the numbers, since applying rule 1 literally gives the wrong answer here.
3. **Rule numbers and the learning-rate symbol.** Recommendation: the class notes'
   numbering (1 output error, 2 hidden error, 3 weight gradient), and $\eta$ as in weeks 3
   to 5, each noted once.
4. **CNN corrections**, each one line with the right account: the output is not "scaled
   up" to the input size for classification; 64 filters are for 64 patterns, not for
   speed; the two opposite statements on filter sizes; grayscale has one channel; softmax
   per box. Recommendation: correct all five as described in posts 04 to 06.
5. **Slide pictures.** The typist marked numerical deck pages 8, 24 and 27 as worth
   keeping. Recommendation: redraw all three as site figures; copy none. No CNN deck was
   shared: if it comes with week 8, check posts 04 to 06 against it then.
6. **Deck pages 36 to 41** (designing a network with $L \le \log_2(M/(dc)) + 1$ and
   parameters $\le M/5$) were not worked in week 7. Recommendation: the week 6 map decides
   (they fit its design post); if week 6 did not cover them either, add them to week 6's
   design post rather than to week 7.
7. **Post 06 stops at $14 \times 14 \times 6$.** Recommendation: yes; LeNet in full belongs
   to week 8, which the handout gives to it.
8. **Week 6 file names.** This map writes "week 6 post on ..." where a week 6 link goes;
   the main session fills in the names from the week 6 map.

## Main session review (2026-12-19)

Read against the other weeks' maps. Decisions taken here, binding on writers:

- No new sample post: the subject's voice was approved on week 1 post 01.
- Week 6's file names, for links: 01-what-a-hidden-layer-adds, 02-one-neuron-trained-by-hand, 03-a-2-3-2-1-network-forward, 04-backpropagation-by-three-rules, 05-activation-functions-and-the-vanishing-gradient, 06-depth-width-and-training-in-practice.
- The "design a network" sizing examples (deck pages 36 to 41) go in week 6 post 06, not here.
- Matrices come from week 6's materials.md only (the transcript mistypes W1 and W2).
