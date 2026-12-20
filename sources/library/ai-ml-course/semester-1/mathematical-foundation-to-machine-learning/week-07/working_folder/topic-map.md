# Topic map: MFML lecture 7 (posts in week-07)

Blog folder: `src/content/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/`
Date for the posts: 2026-12-13 (the day lecture 7 began; most of it was taught on 20 Dec).

Sources (see `../../lecture-plan.md`):

- `week-07/working_folder/transcript.md` from 01:47:42 to the end, 02:05:38 (R7 below).
  Everything before 01:47:42 is lecture 6 and belongs to `week-06/working_folder/topic-map.md`.
- `week-08/working_folder/transcript.md` from 00:02:01 to 00:49:33 (R8 below), where the
  instructor says lecture 7 is complete and calls the break.
- Videos for frames: `week-07/video.mp4`, `week-08/video.mp4`.
- The Lecture 7 deck (Lecture_7.pdf, 26 pages) and the session 6 notebook pages (9 to 13 of
  15) are not in the sources: the posts are written from the recording and the screen as
  the transcript reads it.

Boundaries set from the transcripts:

- Start: R7 01:47:42, "This completes Lecture 6", with Lecture_7.pdf page 3 on screen. The
  composite example $h = f \circ g$ just before it is lecture 6. The plan for lecture 7
  and the gradient identities that follow are lecture 7, as the deck's page 4 shows.
- End: R8 00:49:33, "With this, Lecture 7 is complete", after the sigmoid-layer gradients
  (deck page 24). The break runs to 00:56:38, where lecture 8 starts.
- The first-guess row in `lecture-plan.md` ("week-08 (20 Dec), taught together with lecture
  8") needs one change: lecture 7 also takes the last 18 minutes of the 13 Dec recording.

Ranges join without holes: R7 01:47:42 to 02:03:39 and R8 00:02:01 to 00:49:33 go to the
four posts; R7 02:03:39 to 02:05:38 goes to the course notes. Three stretches hold no
lecture content and go to no post: R8 00:00:00 to 00:02:01 (greetings before the lecture);
about R8 00:15:00 to 00:16:57, inside post 02's range (an interruption on the instructor's
side, microphone muted; the 00:14:30 line before it is taught and is in post 02); R8
00:18:52 to 00:19:20, inside post 02's range (the instructor asks the class to wait).

Revised 2026-12-20 after the map check (`checks/map-check.md`): one wrong number (the
identity 4 check), two course notes corrected, two gaps, two corrections, one overlap
removed, one timestamp, links filled in from the final lecture 6 map, terms table, and the
"Left out" list folded into the paragraph above.

## 01-useful-gradient-identities.md: "[Draft] Five gradient identities, proved by components"

- R7 01:47:42 to 02:03:39 (the logistics at 01:50:46 to 01:51:49 go to the course notes);
  R8 00:02:01 to 00:09:31.
- Headings, in order:
  - Where this sits: lecture 6 gave partial derivatives, gradients and gradients of
    vector-valued functions; this lecture uses them for backpropagation and automatic
    differentiation, and first needs a few identities that come up whenever a machine
    learning result is derived (R7 01:47:42, 01:48:43; R8 00:08:29).
  - The convention, stated once (added, because every identity depends on it): $x$ is a
    column vector, and the gradient of a scalar with respect to $x$ is a row vector, as in
    lecture 6. The gradient with respect to a matrix has the shape of the matrix. On the
    board a column vector is marked with a bar, $\bar{x}$ (R7 01:51:49); the post writes
    bold $\mathbf{x}$ or plain $x$ and says so once.
  - Identity 1: $\frac{\partial}{\partial x}(x^\top a) = a^\top$. Shapes ($n \times 1$, so
    $x^\top a$ is one number); written out as $x_1 a_1 + \cdots + x_n a_n$; differentiate
    by each $x_k$ in turn (the others are constants); the row $(a_1, \ldots, a_n)$ is
    $a^\top$. The point to remember: $x$ carries the transpose in the expression, $a$
    carries it in the answer.
  - Identity 2: $\frac{\partial}{\partial x}(a^\top x) = a^\top$, by the one-variable
    analogy $\frac{d}{dx}(2x) = 2$ and by the same steps; the two expressions are the same
    number, so they must have the same gradient.
  - Identity 3: $\frac{\partial}{\partial X}(a^\top X b) = a b^\top$ for $a \in
    \mathbb{R}^m$, $X$ of size $m \times n$, $b \in \mathbb{R}^n$: $a^\top(Xb) = \sum_i a_i
    (Xb)_i$, $(Xb)_i = \sum_j x_{ij} b_j$, so a double sum $\sum_i \sum_j a_i x_{ij} b_j$;
    differentiate by one general entry $x_{kl}$: only the term $i = k$, $j = l$ survives,
    giving $a_k b_l$; lay the $m \times n$ entries out in the shape of $X$; that grid is
    the outer product $a b^\top$ (column times row), checked row by row.
  - Identity 4: $\frac{\partial}{\partial x}(x^\top B x) = x^\top(B + B^\top)$ for $B$ of
    size $n \times n$ (why $B$ must be square). The lecture's route: the product rule with
    $u = x^\top$, $v = Bx$, using identity 1 on the first term, giving $(Bx)^\top + x^\top
    B = x^\top B^\top + x^\top B$. The same result by components (added, because the
    product rule with matrices hides which factor is transposed): $x^\top B x = \sum_i
    \sum_j x_i B_{ij} x_j$, and $\partial/\partial x_k$ gives $\sum_j B_{kj} x_j + \sum_i
    x_i B_{ik}$, entry $k$ of $(Bx)^\top + x^\top B$. For symmetric $B$ it is $2x^\top B$,
    the matrix form of $\frac{d}{dx}(bx^2) = 2bx$. The term $x^\top B x$ is a quadratic
    form and turns up often (R8 00:04:02); it returns in lecture 8 as the second-order
    part of a Taylor series.
  - Identity 5: $\frac{\partial}{\partial s}(x - As)^\top W (x - As) = -2(x - As)^\top W
    A$ for symmetric $W$: the chain rule $\frac{\partial}{\partial s} =
    \frac{\partial}{\partial(x - As)} \cdot \frac{\partial(x - As)}{\partial s}$ (recalled
    as $x \to y \to t$); $\frac{\partial(x - As)}{\partial s} = -A$; identity 4 with $x -
    As$ for $x$ and $W$ for $B$; symmetric means $W^\top = W$, so $W + W^\top = 2W$.
    Shapes checked: a $1 \times m$ row times $m \times n$ is $1 \times n$, one entry per
    entry of $s$. Where it is used (added, one line): this is the weighted least-squares
    loss, and setting it to zero gives the best $s$.
- Visuals: a shape strip for each identity (the boxes $1 \times n$, $n \times 1$, $m
  \times n$ drawn to scale beside the formula) so the reader checks the answer's shape
  before the algebra; step panels for identity 3, with the $m \times n$ grid of $a_k b_l$
  filling in and then shown as a column times a row; for identity 4, the two routes side
  by side meeting at $x^\top(B + B^\top)$; a small numeric check (added) of identity 4 with
  $B = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$, $x = (1, 2)$: $B + B^\top =
  \begin{bmatrix} 2 & 5 \\ 5 & 8 \end{bmatrix}$, the formula gives $x^\top(B + B^\top) =
  (12, 21)$, and nudging each $x_k$ in $x^\top B x = x_1^2 + 5x_1x_2 + 4x_2^2$ (27 at this
  $x$) gives the same two different numbers.
  The reader works identity 2 before reading it.
- Kept questions: none from students in this range. The instructor's question to the class
  on what symmetric means (R8 00:06:24, no reply recorded) is answered at identity 5.
- Corrections: at R7 02:02:38 the result was first called $a^\top b$ (a number) and then
  corrected to $a b^\top$ (a matrix); the post gives $a b^\top$ only. The notebook's last
  line of identity 5 reads $-2(x - As)^\top A$, leaving out $W$; correct is $-2(x -
  As)^\top W A$. The captions' "X transpose XB" means $a^\top X b$, and "BM" means $b_l$.
  The notebook heading writes $\frac{\partial}{\partial x}(a^\top x b)$ with a small $x$;
  it is the matrix $X$.
- Links: lecture 6 posts `week-06/05-partial-derivatives-and-the-gradient.md` (partial
  derivative, gradient as a row), `week-06/04-the-chain-rule.md` (the chain rule, for
  identity 5), `week-06/07-the-gradient-of-a-vector-valued-function.md` (Jacobian, and
  $\frac{d}{dx}(Ax) = A$, which gives $\frac{\partial(x - As)}{\partial s} = -A$ in identity
  5); no lecture 6 post covers the gradient with respect to a matrix (lecture 6 opened that
  page and abandoned it), so identity 3 is the first one and the convention heading
  defines the layout; week 4 post 05 (`week-04/05-symmetric-matrices-and-the-spectral-theorem.md`:
  symmetric and positive definite matrices, $x^\top A x$, the quadratic form); week 3 post
  02 only for symmetric as a word; week 1 post 03 (vectors as columns); week 1 post 05
  (`week-01/05-matrices-and-row-operations.md`, the transpose, optional); Deep Neural
  Networks week 7 post 02 (the outer product $\delta a^\top$ as a weight gradient, the
  same shape fact as identity 3).

## 02-why-backpropagation.md: "[Draft] Backpropagation: the chain rule run backwards through the layers"

- R8 00:09:31 to 00:25:42.
- Headings, in order:
  - A function that is hard to differentiate by rules: $f(x) = \sqrt{x^2 + e^{x^2}} +
    \cos(x^2 + e^{x^2})$; its derivative by the memorised rules, $f'(x) =
    \frac{1}{2\sqrt{x^2 + e^{x^2}}}(2x + 2xe^{x^2}) - \sin(x^2 + e^{x^2})(2x + 2xe^{x^2})$;
    correct, but found by pattern matching with no procedure a program could follow, and
    the inner derivative is worked out twice.
  - Break it into simpler pieces: $x^2 + e^{x^2}$ appears everywhere, so call it $g$; then
    $f = \sqrt{g} + \cos g$. Each piece is simple and its derivative is known. (The full
    computation graph is post 03.)
  - A network with many layers is the same kind of chain: input $x = f_0$, layer $i$
    computes $f_i = \sigma_i(A_{i-1} f_{i-1} + b_{i-1})$, with weight matrix $A_{i-1}$,
    bias vector $b_{i-1}$ and activation $\sigma$, up to the output $f_K$ and the loss
    $L$. One-line reminder of the notation in Deep Neural Networks ($W$ for $A$, $a^{[i]}$
    for $f_i$).
  - The loss over all the parameters: $\theta = \{A_0, b_0, \ldots, A_{K-1}, b_{K-1}\}$,
    $\theta_j = (A_j, b_j)$; $L(\theta) = \lVert y - f_K(\theta, x) \rVert^2$, the squared
    L2 norm between the label $y$ and the network's output; training means finding the
    $\theta$ that makes it smallest.
  - Why each gradient is needed: the update $A^{\text{new}} = A^{\text{old}} - \alpha
    \frac{\partial L}{\partial A}$, with $\alpha$ the learning rate (R8 00:23:38).
  - The chain rule from the loss back: read the dependencies off the diagram ($L$ depends
    on $f_K$, $f_K$ on $\theta_{K-1}$ and $f_{K-1}$, and so on); $\frac{\partial
    L}{\partial \theta_{K-1}}$, then $\frac{\partial L}{\partial \theta_{K-2}}$, then
    $\frac{\partial L}{\partial \theta_{K-3}}$, then the general $\frac{\partial
    L}{\partial \theta_i} = \frac{\partial L}{\partial f_K} \frac{\partial f_K}{\partial
    f_{K-1}} \cdots \frac{\partial f_{i+1}}{\partial \theta_i}$. The slide (deck page 8, R8
    00:13:27) also asks for the gradient with respect to the inputs of each layer: one
    line pointing to post 04's $\partial L/\partial x = A^\top \delta^{(Z)}$, which is that
    input gradient.
  - Reuse is the whole point: the factor $\frac{\partial L}{\partial f_K}$ found for
    $\theta_{K-1}$ is reused for $\theta_{K-2}$; the first two factors are reused for
    $\theta_{K-3}$, the first three for $\theta_{K-4}$. Working from the last layer back,
    each new gradient costs one more factor. That backward, step-by-step procedure is
    backpropagation (R8 00:24:41).
  - Why backwards and not forwards (added, because the lecture names the reuse but not
    the alternative): starting at the input would rebuild the long product for every
    parameter; starting at the loss shares the prefix. A count for $K$ layers ($K$ chains
    of length up to $K$ against $K$ multiplications) makes the saving concrete. One line
    that these factors are matrices (Jacobians), so the order of the product matters.
- Visuals: the layer chain $x \to f_1 \to \cdots \to f_K \to L$ drawn once, with the
    $\theta$'s hanging below each layer; step panels for $\theta_{K-1}$, $\theta_{K-2}$,
    $\theta_{K-3}$, $\theta_{K-4}$, where the shared prefix of factors is shaded the same
    colour each time and only the new factor is drawn fresh (this replaces the red and
    green boxes of the notebook); the direct derivative of $f(x)$ beside the split into
    $g$, $\sqrt{g}$, $\cos g$, with the repeated inner part highlighted.
- Kept questions: none in this range.
- Corrections: the slide's index ranges disagree ($\theta_j$ for $j = 1, \ldots, K$ in one
  line, $j = 1, \ldots, K - 1$ in the next, while $\theta$ runs from $A_0, b_0$ to
  $A_{K-1}, b_{K-1}$); the post uses $j = 0, \ldots, K - 1$. "Bias matrix" for $b$ is a
  bias vector. "Lending parameter" in the captions is the learning rate. The factored form
  $f'(x) = 2x(1 + e^{x^2})\left(\frac{1}{2\sqrt{x^2 + e^{x^2}}} - \sin(x^2 +
  e^{x^2})\right)$ is given beside the long one. At R8 00:11:26 the board writes $g = x^2 +
  e^{x^2}$, $f = \sqrt{g}$, $h = \cos g$ and calls the whole function $f + h$, so $f$
  names both the whole function and its first piece; the post keeps $f$ for the whole
  function. Deck page 7 writes $f_i(x_{i-1}) = \sigma(A_{i-1}x_{i-1} + b_{i-1})$ with $x_0
  = x$, page 8 writes $f_i = \sigma_i(A_{i-1} f_{i-1} + b_{i-1})$, and the instructor says
  $x_{i-1}$ can be replaced by $f_{i-1}$ (R8 00:13:27); the post uses $f_{i-1}$ and
  $\sigma_i$ throughout, as on page 8, and says so once.
- Links: Deep Neural Networks week 1 post 05 (backpropagation, chain rule refresher),
  week 3 post 02 (the chain rule for one neuron), week 6 post 04 (backpropagation by three
  rules, memoisation, why it is fast), week 7 post 02 (backpropagation by hand); Machine
  Learning or DNN posts on gradient descent and the learning rate (DNN week 2 post 03,
  week 3 post 04), and Introduction to Machine Learning `week-04/03-gradient-descent.md`
  for gradient descent itself; post 03 next.

## 03-computation-graphs-and-automatic-differentiation.md: "[Draft] Computation graphs and automatic differentiation"

- R8 00:25:42 to 00:43:22.
- Headings, in order:
  - The computation graph (the lecture's word is "computational table"; Deep Neural
    Networks calls it a "computational graph", one line): variables in
    circles, elementary functions (sine, exponential, square root) and elementary
    operations (addition) in boxes. Example $z = x + y$: $x$ and $y$ into a $+$ box.
  - Second example $z = x + \sin x + e^y$: $x$ through $\sin$, $y$ through $\exp$, and $x$
    also straight into the $+$ box, so one variable can feed two places.
  - Reading dependencies off the graph, as was done for the network in post 02.
  - Worked example, the function of post 02: $a = x^2$, $b = e^a$, $c = a + b$, $d =
    \sqrt{c}$, $e = \cos c$, $f = d + e$; the graph drawn.
  - The paths from $f$ back to $x$: four of them ($f \to d \to c \to a \to x$, $f \to d \to
    c \to b \to a \to x$, and the same two through $e$); where paths split, their
    contributions add (why they add is in `week-06/06-the-chain-rule-with-several-variables.md`:
    link, do not explain again); the formula with the shared bracket from $c$ down to $x$.
  - The local derivatives, each one line: $\partial f/\partial d = \partial f/\partial e =
    1$, $\partial e/\partial c = -\sin c$, $\partial d/\partial c = 1/(2\sqrt{c})$,
    $\partial c/\partial a = \partial c/\partial b = 1$, $\partial b/\partial a = e^a$,
    $\partial a/\partial x = 2x$.
  - Substituting and simplifying to $\frac{df}{dx} = 2x\left[-\sin(x^2 + e^{x^2}) +
    \frac{1}{2\sqrt{x^2 + e^{x^2}}}\right](e^{x^2} + 1)$, the same as the direct
    derivative of post 02. Longer by hand, but every step is mechanical.
  - The same at a number (added, because a program works with values, not formulas): at
    $x = 1$ the forward pass gives $a = 1$, $b = e \approx 2.7183$, $c \approx 3.7183$, $d
    \approx 1.9283$, $e \approx -0.8383$, $f \approx 1.0900$; the backward pass gives
    $\partial f/\partial c \approx 0.2593 + 0.5453 = 0.8045$, $\partial f/\partial a
    \approx 0.8045 \times (1 + 2.7183) = 2.9915$, $df/dx \approx 5.9831$; checked against
    the formula and a finite difference.
  - The general rule: inputs $x_1, \ldots, x_d$, intermediate variables $x_{d+1}, \ldots,
    x_{D-1}$, output $x_D$; each $x_i = g_i(x_{\mathrm{Pa}(x_i)})$, with $g_i$ an
    elementary (forward propagation) function and $\mathrm{Pa}(x_i)$ the parent nodes
    ($z = x + y$: $x$ and $y$ are the parents of $z$; in the example, $c$ is the parent of
    $d$ and $e$). Matching the network: $x$ is the input, the layer outputs $f_1, f_2,
    \ldots$ are the intermediate variables, $f_K$ is $x_D$.
  - Backward from the output: $\partial f/\partial x_D = 1$, then $\frac{\partial
    f}{\partial x_i} = \sum_{x_j : x_i \in \mathrm{Pa}(x_j)} \frac{\partial f}{\partial
    x_j} \frac{\partial g_j}{\partial x_i}$, summing over the children of $x_i$. This is
    backpropagation of the gradient through the graph; in training, the error of the
    prediction against the label is what is propagated back.
  - Why "automatic" (corrected and added): a program can apply this rule to any graph of
    elementary operations without a person deriving anything, which is what deep learning
    libraries do. Storing each node's value and gradient once and reusing it is what makes
    it cheap. The method shown, from the output back, is reverse mode; forward mode
    (carrying derivatives from the input forward) is named in one line, with a link back
    to post 02's "Why backwards and not forwards" for the reason (the count is there
    only).
- Visuals: the two small graphs ($z = x + y$, $z = x + \sin x + e^y$); the worked graph
  drawn once and used for three step panels: the forward pass with the value written in
  each node at $x = 1$, the local derivative written on each edge, and the backward pass
  with $\partial f/\partial(\text{node})$ filling in from $f$ to $x$, adding where two edges
  meet at $c$ and at $a$; a demo (added): the same graph live, with a slider for $x$,
  showing the forward values and backward gradients update, and the result against the
  slope of $f$ drawn beside it. A short Python snippet (added) of a ten-line reverse-mode
  differentiator for this graph, since the point is that a program does it.
- Kept questions: none in this range.
- Corrections: on the board the first term reads $\frac{\partial f}{\partial e} \cdot
  \frac{\partial c}{\partial c}$; the second factor is $\frac{\partial e}{\partial c}$. At
  one point "$b$ is $e^x$" is said; $b = e^{x^2}$. The board's third line has $[e^{x^2} +
  1]\,x$ in the first term; it is $[e^{x^2} + 1]\,2x$. "Z is equal to x + 1" in the
  captions is $z = x + y$. The lecture says the reuse is why the method is called
  automatic differentiation; the post says what the name means (a program applies the
  chain rule mechanically) and puts the reuse where it belongs, as what makes it efficient.
  At R8 00:40:17 the general graph is described with "the same activation function"
  applied in hidden layers; the $g_i$ can be any elementary functions.
- Links: post 02; `week-06/06-the-chain-rule-with-several-variables.md` (paths add); Deep
  Neural Networks `week-07/01-a-2-3-2-network-forward-pass-and-loss.md` ("The forward pass
  as a computational graph") or `week-06/02-one-neuron-trained-by-hand.md`, for the
  graph; Deep Neural Networks week 3 post 05 (automatic differentiation,
  GradientTape), week 6 post 04 (memoisation, gradient checking), week 7 post 02 (the
  whole backward pass as a graph); ISM week 3 post 02 only if needed to say this chain rule
  is not the multiplication rule of probability (terms.md flags the clash).

## 04-backpropagation-through-a-sigmoid-layer.md: "[Draft] Backpropagation through one sigmoid layer, in full"

- R8 00:43:22 to 00:49:33.
- Headings, in order:
  - The layer: $Z = Ax + b$, $a = \sigma(Z)$, with $x \in \mathbb{R}^n$, $A \in
    \mathbb{R}^{m \times n}$, $b, Z, a \in \mathbb{R}^m$; pre-activation $Z$, activation
    $a$; $\sigma(z) = \frac{1}{1 + e^{-z}}$. Sketch: three inputs feeding a hidden layer.
  - The sigmoid's slope: $\sigma'(z) = \sigma(z)(1 - \sigma(z))$, so $\partial a_i /
    \partial Z_i = a_i(1 - a_i)$. The lecture states it; the four-line derivation is added
    (via $1 - \sigma(z) = \frac{e^{-z}}{1 + e^{-z}}$), with a link to where DNN derived it.
  - Error signals: $\delta^{(a)} = \partial \mathrm{Loss}/\partial a$, $\delta^{(Z)} =
    \partial \mathrm{Loss}/\partial Z$, the loss a scalar.
  - The Jacobian $\partial a / \partial Z$ is diagonal: $\sigma$ acts entry by entry, so
    $a_i$ does not depend on $Z_j$ for $j \ne i$; the full $m \times m$ grid with zeros
    off the diagonal and $a_i(1 - a_i)$ on it; the Jacobian as the collection of all
    first-order partial derivatives (reminder from lecture 6); compact form
    $\operatorname{diag}(a \odot (1 - a))$.
  - The Hadamard product $\odot$: entry by entry, defined for two vectors of the same
    size; $(1, 2) \odot (3, 4) = (3, 8)$, where the ordinary product of two $2 \times 1$
    columns is not defined.
  - From the loss to $Z$: the chain $L \to a \to Z \to (A, b)$; $\partial
    \mathrm{Loss}/\partial Z_i = (\partial \mathrm{Loss}/\partial a_i)(\partial a_i /
    \partial Z_i)$; stacked, $\delta^{(Z)} = \delta^{(a)} \odot a \odot (1 - a)$.
    Multiplying by a diagonal matrix is the same as a Hadamard product with its diagonal
    (added, one line, because it is why the diag form becomes $\odot$).
  - To the weights: $Z_i = \sum_j A_{ij} x_j + b_i$, so $\partial Z_i / \partial A_{ij} =
    x_j$ and $\partial \mathrm{Loss}/\partial A_{ij} = \delta^{(Z)}_i x_j$; in matrix form
    $\partial \mathrm{Loss}/\partial A = \delta^{(Z)} x^\top$, an outer product of shape
    $m \times n$, the shape of $A$ (link to identity 3 in post 01).
  - To the bias and the input: $\partial \mathrm{Loss}/\partial b = \delta^{(Z)}$
    (because $\partial Z_i/\partial b_i = 1$); $\partial \mathrm{Loss}/\partial x =
    A^\top \delta^{(Z)}$ (because $\partial Z_i / \partial x_j = A_{ij}$), which is what
    the layer before receives, so the same steps repeat layer by layer (post 02).
  - A worked layer (added, because the lecture's derivation has no numbers): $x = (1, 2,
    -1)$, $A = \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 2 \end{bmatrix}$, $b = 0$, so $Z = (0,
    0)$, $a = (0.5, 0.5)$, $a \odot (1 - a) = (0.25, 0.25)$; loss $\lVert y - a \rVert^2$
    with $y = (1, 0)$, so $\delta^{(a)} = -2(y - a) = (-1, 1)$, $\delta^{(Z)} = (-0.25,
    0.25)$, $\partial \mathrm{Loss}/\partial A = \begin{bmatrix} -0.25 & -0.5 & 0.25 \\
    0.25 & 0.5 & -0.25 \end{bmatrix}$, $\partial \mathrm{Loss}/\partial b = (-0.25,
    0.25)$, $\partial \mathrm{Loss}/\partial x = (-0.25, 0.25, 0.25)$; one entry checked by
    nudging.
  - A note on layout (added): post 01 writes a gradient with respect to a column vector as
    a row; this derivation, like most code, keeps $\delta^{(Z)}$ and $\partial
    \mathrm{Loss}/\partial x$ as columns. Same numbers, transposed; the shape strip shows
    both.
- Visuals: the layer drawn ($x$, $A$, $+b$, $Z$, $\sigma$, $a$, Loss) with the backward
  arrows labelled $\delta^{(a)}$, $\delta^{(Z)}$, and the three gradients; the $m \times m$
  Jacobian grid with the off-diagonal cells greyed out; shape strip for $\delta^{(Z)}
  x^\top$ and $A^\top \delta^{(Z)}$; the worked layer as step panels, the reader filling in
  $\delta^{(Z)}$ before reading it.
- Kept questions: the instructor's question to the class, what the sigmoid's derivative is
  (R8 00:44:23, answered by himself), placed at the sigmoid's slope.
- Corrections: the board writes $\frac{\partial \sigma(z)}{\partial x}$; it is
  $\frac{d\sigma}{dz}$. "W double transpose" (unclear) is the weights times the input,
  $Ax$ here ($W^\top x$ in another common notation). Of the Hadamard example only "8" is
  said; the full result is $(3, 8)$. "Project" in the captions is backpropagation;
  "automatic multiplication" is the Hadamard product.
- Links: Deep Neural Networks week 4 post 03 (the sigmoid and its slope), week 6 post 04
  (error term $\delta$, Hadamard product, the three rules: this post is the same result in
  matrix calculus), week 7 post 02 (outer product as weight gradient), week 7 post 03
  (derivatives of activations to remember); posts 01 and 02 here;
  `week-06/07-the-gradient-of-a-vector-valued-function.md` (Jacobian, and $\frac{d}{dx}(Ax)
  = A$, behind $\partial Z/\partial x$).

## Course notes (week page)

- Lecture 7 builds on lecture 6 (partial derivatives, gradients) and leads to gradient
  descent; first come backpropagation, forward propagation and automatic differentiation
  (R7 01:47:42 to 01:48:43). The identities are used most of the time when deriving
  results for machine learning (R8 00:08:29); students will implement backpropagation in
  their machine learning course (R8 00:49:33).
- An extra class on 13 Dec at 1:30 pm was proposed; students had assignment submissions
  due that day, and the timetable office had not allowed a same-day class (R7 01:50:46 to
  01:51:49).
- Where the class reached on 13 Dec: the first three identities (deck page 4), about a
  third of lecture 7; the rest of the deck, from page 7, is one topic, the computation
  graph for backpropagation, expected to take 25 to 30 minutes; a student suggested an
  extra half hour, and the instructor agreed (R7 02:03:39 to 02:04:53, with the student's
  question at 02:04:04).
- The extra class proposed for 1:30 pm that day will not be held: the instructor is
  travelling (R7 02:03:39). He will send the notebook pages when he reaches home (02:04:53
  to 02:05:08).
- The mid-semester exam starts on 26 Dec and covers lectures 1 to 8; lecture 8 would be
  finished before then (R7 02:05:08 to 02:05:38).
- 20 Dec opened as "Lecture Seven and Eight" (R8 00:02:01); lecture 7 ended at 00:49:33
  with a short break.
- The 13 Dec class proved the first three identities; the last two were proved on 20 Dec
  (R8 00:02:01).

## Shared terms

| Term | Defined in |
| --- | --- |
| gradient layout (gradient of a scalar by a column vector as a row; by a matrix in the matrix's shape), quadratic form, weighted least squares (one line) | 01 |
| computation chain of a network ($f_i = \sigma(A_{i-1} f_{i-1} + b_{i-1})$), parameter set $\theta$, squared L2 loss, backpropagation (as the lecture defines it) | 02 |
| computation graph (computational table), elementary function, elementary operation, intermediate variable, parent node, forward propagation function, automatic differentiation (formal), reverse mode, forward mode (named) | 03 |
| pre-activation and activation vectors in matrix form, error signal $\delta^{(a)}, \delta^{(Z)}$, diagonal Jacobian, Hadamard product (see also DNN week 6 post 04) | 04 |
| reminders: partial derivative, gradient (week-06 post 05); chain rule (week-06 posts 04, 06); Jacobian (week-06 post 07); symmetric, positive definite, quadratic form $x^\top A x$ (week 4 post 05); outer product (DNN week 7 post 02); error term (DNN week 6 post 04); backpropagation (DNN week 1 post 05); automatic differentiation (DNN week 3 post 05); sigmoid, pre-activation (DNN week 4 post 03); learning rate (DNN week 2 post 03) | linked |

## Needs the owner

- The Lecture 7 deck and the session 6 notebook are not in the sources; the screen was read
  from video frames. No action needed unless the deck is shared.
- `lecture-plan.md` row for week-07 should read: lecture 7, from R7 01:47:42 to the end and
  R8 00:02:01 to 00:49:33.
- Posts are dated 13 Dec as instructed, though about three quarters of lecture 7 was
  taught on 20 Dec.
