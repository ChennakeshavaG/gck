# Map check: MFML lecture 7 (`week-07/working_folder/topic-map.md`)

Checked against `week-07/working_folder/transcript.md` from R7 01:43:26 to the end (02:05:38),
the raw `transcript-parts/part-7.txt` for the closing logistics, all of
`week-08/working_folder/transcript.md` up to 00:56:38, the lecture 6 map
(`week-06/working_folder/topic-map.md`), the lecture 8 map, and the Library posts the map
links to. Every number the map quotes was recomputed.

Summary: 3 wrong facts, 2 small gaps, 2 overlaps, 3 timestamp fixes, 2 corrections to add,
4 link fixes, 3 term-table fixes, 1 rule point. No missing questions. No split needed.

## 1. Wrong facts

1. **Post 01, visuals: the numeric check of identity 4 is wrong.** With $B = \begin{bmatrix}
   1 & 2 \\ 3 & 4 \end{bmatrix}$ and $x = (1, -1)$: $B + B^\top = \begin{bmatrix} 2 & 5 \\
   5 & 8 \end{bmatrix}$, so $x^\top(B + B^\top) = (2 - 5,\ 5 - 8) = (-3, -3)$, not $(-3,
   -5)$. A finite difference on $x^\top B x$ also gives $(-3, -3)$. Fix: write $(-3, -3)$.
   (Optional: pick an $x$ whose two entries come out different, such as $x = (1, 2)$,
   giving $(12, 21)$, so the reader sees two distinct numbers match.)
2. **Course notes, 4th bullet: the cancelled class.** The raw transcript at R7 02:03:39
   reads: the instructor is "out of station", starting to travel by car, "unable to take
   that class ... don't come to that class". Right before, the only class under discussion
   is the proposed extra class at 1:30 that day (01:50:46). The 20 Dec class did take
   place. So "the class after 13 Dec was cancelled" is most likely wrong. Fix: "The extra
   class proposed for 1:30 pm that day will not be held: the instructor is travelling (R7
   02:03:39). He will send the notebook pages when he reaches home (02:04:53 to 02:05:08)."
   (The cleaned transcript's own logistics bullet says "the next class"; the raw words say
   only "that class".)
3. **Course notes, last bullet: "Lecture 6 left two identities to this lecture".** The
   identities are lecture 7 material; it was the 13 Dec class that left the last two.
   Fix: "The 13 Dec class proved the first three identities; the last two were proved on
   20 Dec (R8 00:02:01)."

Everything else checked and correct: identities 1 to 5 and their shapes; identity 3's
$a_k b_l$ grid and $a b^\top$; identity 4 by components; identity 5 ($1 \times m$ times $m
\times n$ is $1 \times n$); the direct derivative of $f(x)$ and its factored form; the six
intermediate variables and eight local derivatives; the simplified $df/dx$; the values at
$x = 1$ ($a = 1$, $b = 2.7183$, $c = 3.7183$, $d = 1.9283$, $e = -0.8383$, $f = 1.0900$,
$\partial f/\partial c = 0.2593 + 0.5453 = 0.8045$ to 4 places (0.80455),
$\partial f/\partial a = 2.9915$, $df/dx = 5.9831$, finite difference 5.98308); the sigmoid
layer worked example ($Z = (0, 0)$, $\delta^{(Z)} = (-0.25, 0.25)$, $\partial L/\partial A$,
$\partial L/\partial b$, $\partial L/\partial x = (-0.25, 0.25, 0.25)$); deck page numbers;
notebook pages 9 to 13.

## 2. Gaps (taught, not in a heading)

1. **R8 00:13:27, deck page 8:** the slide says the gradient of $L$ is needed with respect
   to all parameters "and with respect to the inputs of each layer". Post 02 has only the
   parameters. Fix: one line in post 02's "chain rule from the loss back" heading, pointing
   to post 04's $\partial L/\partial x = A^\top \delta^{(Z)}$ as that input gradient.
2. **R7 01:51:49:** the instructor writes $\bar{x}$ to mark a column vector. Fix: half a
   line in post 01's convention heading (the reader will see $\bar{x}$ on the board
   photos if any are used). Small.

## 3. Overlaps

1. **Posts 02 and 03, both added:** post 02 has "Why backwards and not forwards" (a count
   for $K$ layers), and post 03 has "reverse mode ... forward mode named, with why reverse
   mode suits one loss and many parameters". That is the same argument twice. Fix: keep
   the count in post 02 (where the lecture shows the reuse) and in post 03 only name the
   two modes and link back; or the other way round, but in one place.
2. **Across lectures:** the lecture 6 map's course notes end with "lead to gradient
   descent, after backpropagation and automatic differentiation in lecture 7 (R7 00:47:51,
   01:48:43)". R7 01:48:43 is in lecture 7's range and is already in this map's course
   notes and post 01. Fix in the week-06 map: cite only R7 00:47:51.
3. Minor, intentional or not: the mid-semester notice (26 Dec, lectures 1 to 8) is in the
   course notes of both week-07 (correct home, R7 02:05:08) and week-08 (quoted). Fine if
   meant; otherwise keep it on one week page.

No topic is in both lecture 6 and lecture 7. The composite example $h = f \circ g$ (R7
01:43:26 to 01:47:42) and its muddled tree are in week-06 post 06 only.

## 4. Boundaries and timestamps

All post ranges join without holes: R7 01:47:42 to 02:03:39 (post 01), 02:03:39 to
02:05:38 (course notes); R8 00:02:01 to 00:09:31 (post 01), 00:09:31 to 00:25:42 (02),
00:25:42 to 00:43:22 (03), 00:43:22 to 00:49:33 (04). Each starts and ends where its topic
does. Three timestamps to fix:

1. **Left out, "R8 00:14:30 to 00:16:57":** the 00:14:30 line is taught (the last layer
   gives the computed values, $y$ the labels, $\theta$ collects every layer's weight and
   bias; it is in post 02). The silence starts after it. Fix: "about 00:15:00 to
   00:16:57".
2. **Post 03 corrections, "At R8 00:41:21 ... the same activation function":** that phrase
   is in the 00:40:17 paragraph. Fix: R8 00:40:17.
3. **Course notes, travel remark:** R7 02:03:39, not 02:04:53 to 02:05:08 (see 1.2).

## 5. Questions

All present: the student's question at R7 02:04:04 (how much of lecture 7 is done) is in
the course notes; the instructor's questions at R7 01:50:46 (extra class) and 02:05:08
(exam date) are in the course notes; R8 00:06:24 (what symmetric means) is answered at
identity 5; R8 00:44:23 (the sigmoid's derivative) is kept in post 04. There are no other
`[Q]` lines in the ranges.

## 6. Corrections

Every correction the map lists was verified against the transcript and is right: $a^\top b$
corrected to $a b^\top$ (R7 02:02:38); the notebook's $-2(x - As)^\top A$ missing $W$
(R8 00:08:29); "X transpose XB" and "BM"; the small $x$ in the notebook heading; the slide's
index ranges for $\theta_j$; "bias matrix"; "lending parameter"; the board's
$\frac{\partial c}{\partial c}$; "$b$ is $e^x$"; $[e^{x^2} + 1]\,x$ for $2x$; "Z is equal to
x + 1"; the naming of automatic differentiation; $\frac{\partial \sigma(z)}{\partial x}$;
"W double transpose"; the Hadamard "8"; "Project"; "automatic multiplication". Every
`[Note for the writer]` in the ranges is covered. Two to add:

1. **R8 00:11:26, letter clash on the board:** the instructor writes $g = x^2 + e^{x^2}$,
   $f = \sqrt{g}$, $h = \cos g$ and calls the whole function "$f + h$", so $f$ names both
   the whole function and its first piece. The map silently writes $f = \sqrt{g} + \cos g$.
   Fix: add to post 02's corrections that the post keeps $f$ for the whole function.
2. **R8 00:12:26 to 00:13:27, notation:** deck page 7 writes $f_i(x_{i-1}) =
   \sigma(A_{i-1}x_{i-1} + b_{i-1})$ with $x_0 = x$; page 8 writes $f_i = \sigma_i(A_{i-1}
   f_{i-1} + b_{i-1})$; the instructor says $x_{i-1}$ can be replaced by $f_{i-1}$. The map
   uses $f_{i-1}$ and $\sigma_i$ without saying so. Fix: one line in post 02's corrections
   (the post uses $f_{i-1}$ throughout, as on page 8).

## 7. Links

Lecture 6 file names, from the week-06 map, for the links marked "lecture 6 posts in
`week-06/`":

- partial derivative, gradient as a row: `week-06/05-partial-derivatives-and-the-gradient.md`
- chain rule (one variable): `week-06/04-the-chain-rule.md`
- chain rule with several variables, paths added, row times column:
  `week-06/06-the-chain-rule-with-several-variables.md`
- gradient of a vector-valued function, Jacobian, $\frac{d}{dx}(Ax) = A$:
  `week-06/07-the-gradient-of-a-vector-valued-function.md`
- "gradients of matrices": **no lecture 6 post.** Lecture 6 opened "Gradient of
  Matrices.pdf" at R7 01:35:03 and abandoned it (week-06 map, post 07 corrections and
  Left out). Identity 3 in post 01 is the first gradient with respect to a matrix. Fix:
  drop that link; post 01's convention heading already defines the layout.

Other link fixes:

1. **"week 3 post 02 (symmetric, positive definite: the quadratic form)":** week 3 post 02
   (`week-03/02-inner-products.md`) defines positive definite
   for inner products and never writes $x^\top A x$. The quadratic form, symmetric and
   positive definite matrices appear in `week-04/05-symmetric-matrices-and-the-spectral-theorem.md`
   ("Symmetric and positive definite, recalled", $x^\top A x > 0$). Fix: link week 4 post
   05 for the quadratic form; keep week 3 post 02 only for symmetric as a word.
2. **Post 03, paths add:** link `week-06/06-the-chain-rule-with-several-variables.md`, which
   already explains why contributions along paths add; post 03 should not explain it again.
3. **Post 03, computation graph:** the DNN posts that define the computational graph are
   `deep-neural-networks/week-06/02-one-neuron-trained-by-hand.md` and
   `deep-neural-networks/week-07/01-a-2-3-2-network-forward-pass-and-loss.md` ("The forward
   pass as a computational graph"). Add one of them; DNN uses the name "computational
   graph", worth one line next to the lecture's "computational table".
4. **Post 01 identity 5 and post 04 ($\partial Z/\partial x$):** link week-06 post 07 for
   $\frac{d}{dx}(Ax) = A$, which is what gives $\frac{\partial(x - As)}{\partial s} = -A$.
   Optional: MFML `week-01/05-matrices-and-row-operations.md` for the transpose.

DNN links named in the map: all exist and hold what the map says.

- week 1 post 05 `05-why-deep-learning-and-how-a-network-trains.md`: backpropagation, chain
  rule refresher (yes)
- week 2 post 03 `03-how-a-perceptron-learns.md`: learning rate (yes; it points on to
  Introduction to Machine Learning `week-04/03-gradient-descent.md`, the better link for
  gradient descent)
- week 3 post 02 `02-the-update-rule-by-the-chain-rule.md`: chain rule for one neuron (yes)
- week 3 post 04 `04-the-loss-bowl-and-the-learning-rate.md`: gradient descent, learning
  rate (yes)
- week 3 post 05 `05-perceptron-rule-and-the-auto-mpg-notebook.md`: GradientTape,
  automatic differentiation (yes, two mentions)
- week 4 post 03 `03-the-sigmoid-and-logistic-regression.md`: sigmoid, its slope derived,
  pre-activation (yes)
- week 6 post 04 `04-backpropagation-by-three-rules.md`: error term, Hadamard product,
  gradient checking, "why it is fast" (dynamic programming, stored answers) (yes; note it
  keeps errors as rows, $\delta^{(\ell+1)} W^{(\ell+1)T}$, so post 04's layout note
  matters)
- week 7 post 02 `02-backpropagation-through-the-2-3-2-network.md`: outer product
  $\delta^{[l]}(a^{[l-1]})^\top$, the backward pass as a computational graph (yes)
- week 7 post 03 `03-gradient-flow-and-the-derivatives-to-remember.md`: derivatives of
  activations (yes)
- MFML week 1 post 03 `03-what-a-vector-is.md` (vectors as columns): exists.
- ISM week 3 post 02 `02-the-multiplication-rule.md`: exists.

## 8. Order and terms

1. **Hadamard product:** post 04 teaches it with the lecture's example, but the Shared terms
   table lists it only as a DNN reminder. Fix: put "Hadamard product" in the 04 row (with
   the DNN link as a "see also").
2. **Backpropagation:** post 02 states it as the lecture does (R8 00:24:41) but the table
   lists it only as a DNN reminder. Fix: add "backpropagation (as the lecture defines it)"
   to the 02 row.
3. **Jacobian:** listed both as a lecture 6 reminder and in the 04 row ("Jacobian (as used
   here)"). Fix: keep only "diagonal Jacobian" in the 04 row.

No term is used before the post that defines it.

## 9. Rule point

The map has a "Left out" section; the ln skill's "What we have learned" says a topic map has
no "Left out" list. What it holds (greetings, the muted interruption, the wait) is not
lecture content, so nothing taught is lost. Fix: rename it "Not lecture content" or fold
the three lines into the opening "Ranges join" paragraph. The week-06 and week-08 maps do
the same.

## 10. Splits

No change. Post 01 is about 22 minutes of proof (15 on 13 Dec, 7.5 on 20 Dec); post 02 about
13 minutes of teaching once the interruptions are taken out; post 03 about 18 minutes; post
04 about 6 minutes, short but dense, and the added worked layer gives it enough to stand
alone.
