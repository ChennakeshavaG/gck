# Topic map: MFML lecture 6 (posts in week-06)

Blog folder: `src/content/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/`
Date for the posts: 2026-12-06 (the day lecture 6 began).

Sources (see `../../lecture-plan.md`):

- The 6 Dec recording (R6 below): `week-06/working_folder/parts/clean-part-6.md` from
  01:50:17 to its end, and `week-06/working_folder/parts/clean-part-7.md` (01:55:33 to
  02:09:01), now joined in `week-06/working_folder/transcript.md` with the same times.
  Lecture 5 ends at R6 01:47:39 ("With this, lecture 5 is complete" closes the 01:46:37
  paragraph). The roadmap R6 01:47:39 to 01:50:17 goes to this week's course notes.
  Lecture 6 starts at R6 01:50:17 (the Lecture 6 title page, deck page 2), five minutes
  before the 01:55:33 the plan named; post 01 starts there.
- The 13 Dec recording (R7 below): `week-07/working_folder/transcript.md` from 00:00:04 to
  01:47:42. Lecture 7 starts at 01:47:42 ("This completes Lecture 6", then the Lecture 7
  deck and the useful gradient identities): that is mapped in
  `week-07/working_folder/topic-map.md`.
- Videos for frames: `week-06/video.mp4`, `week-07/video.mp4`.
- The Lecture 6 deck (Lecture_6.pdf), the Session 6 notebook, the differentiation formula
  sheet and "Gradient of Matrices.pdf" are not in the sources. The map is written from the
  recordings, with the screen read from video frames by the transcript agents.

Revised 2026-12-20 after the map check (`checks/map-check.md`): the roadmap settled into
course notes, order of terms (Jacobian, arrow notation), one kept question, the "Left
out" list folded in here, the steepest-ascent label, and the two explanations kept as one
line each.

Ranges join without holes. The break R7 01:15:54 to 01:23:00 and the greeting and
attendance R7 00:00:04 to 00:01:53 go to no post. The composite example R7 01:43:26 to
01:47:42 moves to post 06, where the chain rule it uses is taught. Inside post ranges, with
no teaching and so given no space: the instructor opening the lecture 6 notes (R6 01:54:26
to 01:55:33, a gap between transcript parts), the fan pause (R7 00:16:56 to 00:18:25), the
pen problem (00:53:12 to 00:54:34), a "following?" check (00:47, a student says yes), and
the other gaps between transcript parts (00:36:24 to 00:37:25, 01:12:47 to 01:13:41,
01:34:45 to 01:35:03), where the lecture runs straight on. R7 01:47:42 onwards is lecture
7, in `week-07/working_folder/topic-map.md`.

## 01-the-derivative-and-its-rules.md: "[Draft] The derivative, the power rule and the rules for combining functions"

- R6 01:50:17 to 02:05:55; R7 00:01:53 to 00:10:12.
- Headings: why differentiation in this course (many learning methods tune parameters to
  make an objective function as good as possible; linear regression, curve fitting,
  auto-encoders; this needs slopes, then gradients, then gradient descent; one line from
  the roadmap in course notes may be reused here); the deck's definition page (R6
  01:51:18) also says the derivative points in the direction of steepest ascent: stated
  here in one line, explained in 05; the slope of
  the chord through $(x, f(x))$ and $(x+h, f(x+h))$, $\frac{f(x+h)-f(x)}{h}$; shrinking $h$
  (1, then $\tfrac12$) turns the chord into the tangent, so the derivative is the limit as
  $h \to 0$, the slope of the tangent (notation $\frac{df}{dx}$, $\frac{d}{dx}f$, $f'(x)$
  read "f dash"); the power rule from the definition for natural $n$: the pattern $a^2 -
  b^2$, $a^3 - b^3$, $a^4 - b^4$, the reader writes $a^5 - b^5$ (powers of $a$ fall by one,
  powers of $b$ rise by one), the general factorisation with $n$ terms, $a = x+h$, $b = x$,
  the $h$ cancels so $h = 0$ can be put in, $n$ copies of $x^{n-1}$, so $n x^{n-1}$; the
  rule in use: $x^3$, $x^5 \to 5x^4$, $x^{-2} \to -2/x^3$, $\sqrt{x} = x^{1/2} \to
  \frac{1}{2\sqrt x}$; the constant rule ($\frac{d}{dx}c = 0$); constant multiple ($2f =
  f + f$, so $2f'$); sum and difference; product rule (first times derivative of second,
  plus second times derivative of first); quotient rule (denominator first, minus sign,
  over the denominator squared); the table of standard derivatives ($\sin$, $\cos$,
  $\tan$, $\cot$, $\sec$, $\csc$, $e^x$, $a^x$, $\ln|x|$, $\sin^{-1}x$), with the memory
  aid that the "co" functions get a minus sign and that the minus really comes from the
  limit; $e^x$ is its own derivative and its own integral; worked example $\frac{d}{dx}(x^2
  e^x) = x^2 e^x + 2x e^x = e^x(x^2 + 2x)$. The chain rule (item 6 of the sheet) is named
  here and taught in 04.
- Visuals: step panels on $y = x^2$ at $x = 1$ with chords for $h = 1, \tfrac12, 0.1$ and
  their slopes 3, 2.5, 2.1 written, closing on the tangent of slope 2; a demo: drag $h$
  towards 0 and watch the chord turn into the tangent while the slope readout settles; the
  power-rule proof as numbered panels, with the $a^n - b^n$ pattern as a small table
  (power of $a$ falling, power of $b$ rising); one card per rule with a tiny numeric check;
  the derivative table with the "co" rows marked; the worked example as two panels.
- Kept questions: the class exchanges at R6 01:53:17 (smaller $h$ makes the chord a
  tangent) and 01:58:55 ($a^5 - b^5$, with the slip $b^3 a^2$ corrected to $a b^3$), used
  as "work it before reading" prompts; $\frac{d}{dx}\sin x$ (02:01:52) and $x^5$
  (02:03:04) as quick checks.
- Corrections: the proof covers natural $n$ only; the rule holds for every real $n$ (for
  $x > 0$), so its use on $-2$ and $\tfrac12$ is right but needs another proof (named as
  added, not proved); the constant rule is best read straight from the definition,
  $\frac{c - c}{h} = 0$, since $0 \cdot x^{-1}$ is undefined at $x = 0$; every $c\,e^x$
  is its own derivative, not only $e^x$; "Bayes strike line" is the chord.
- Added: one line that the derivative of a function of one variable says which way is
  uphill (its sign), the idea the gradient carries to several variables in 05.
- Links: Introduction to Machine Learning week 3 post 09 (slope) and week 4 post 03
  (gradient descent, as where this leads).

## 02-the-taylor-polynomial.md: "[Draft] The Taylor polynomial: a function rebuilt from its derivatives at one point"

- R7 00:10:12 to 00:30:12.
- Headings: why (replace a complicated function by a simpler one near a chosen point
  $x_0$); the formula term by term, each power of $(x - x_0)$ with the matching factorial
  and derivative; the summation form $\sum_{k=0}^{n} \frac{(x-x_0)^k}{k!} f^{(k)}(x_0)$,
  with $0! = 1$ and $f^{(0)} = f$; degree 1 is the tangent line (linearisation), degree 2 a
  parabola, degree 3 a cubic; stopping at $n$ gives $T_n$, going on forever gives the
  Taylor series (taught in 03); worked example $T_6$ of $x^4$ at $x_0 = 1$: the table of
  $f^{(k)}(1) = 1, 4, 12, 24, 24, 0, 0$, giving $1 + 4(x-1) + 6(x-1)^2 + 4(x-1)^3 +
  (x-1)^4$; why $T_6$ is exact here (a polynomial of degree 4 has zero derivatives past
  the fourth, so $T_n$ is exact for every $n \ge 4$); expanding back, power by power
  (constants $1 - 4 + 6 - 4 + 1 = 0$, $x$: $4 - 12 + 12 - 4 = 0$, $x^2$: $6 - 12 + 6 = 0$,
  $x^3$: $4 - 4 = 0$), leaving $x^4$; the reverse case, $T_3$ of $x^4$ at 1, is only an
  approximation (added: $T_3 = 4x^3 - 6x^2 + 4x - 1$, off by exactly $(x-1)^4$, tiny near 1
  and large far from it).
- Visuals: small multiples of $x^4$ with $T_1$, $T_2$, $T_3$, $T_4$ at $x_0 = 1$, each
  hugging the curve over a wider stretch; the derivative table as a column the reader
  fills first; step panels of the expansion with the collected coefficients in a grid
  (rows = terms, columns = powers of $x$) whose column sums are 0, 0, 0, 0, 1.
- Kept question: R7 00:23:23, how $f'(1)$ comes to 4 and $f''(1)$ to 12 (put $x = 1$ into
  the derivative after differentiating, never before), placed at the derivative table.
- Corrections: the first board formula writes $f''(x)\big|_{x_0}$, which means
  $f''(x_0)$; the captions garble the coefficient sums at 00:29:11, the board's sums are
  right; "title for one", "Taylor Power Large" are Taylor polynomial.
- Added: the $T_3$ case worked out above, so "approximation" is seen, not only said.
- Links: 01 (the derivatives used); MFML lecture 8 returns to Taylor series (mean value
  theorem, two variables): forward link to the week-08 page once it exists.

## 03-taylor-series-and-the-maclaurin-series.md: "[Draft] The Taylor series, the Maclaurin series, and sin x + cos x"

- R7 00:30:12 to 00:39:30.
- Headings: the Taylor series $T_\infty$ about $x_0$; with $x_0 = 0$ it is the Maclaurin
  series, $\sum \frac{x^k}{k!} f^{(k)}(0)$; worked example $f(x) = \sin x + \cos x$: the
  derivatives cycle with period 4 ($f^{(4)} = f$), so the values at 0 repeat $1, 1, -1,
  -1$, and the reader predicts $f^{(5)}$; the series $1 + x - \frac{x^2}{2!} -
  \frac{x^3}{3!} + \frac{x^4}{4!} + \frac{x^5}{5!} - \frac{x^6}{6!} - \frac{x^7}{7!} +
  \cdots$ (signs two at a time); the series of $\sin x$ (odd powers) and $\cos x$ (even
  powers), signs alternating; regrouping even and odd powers gives back $\cos x + \sin x$;
  the same method works for other functions (added: $e^x = \sum x^k / k!$ in one line,
  since every derivative is $e^x$ and $e^0 = 1$).
- Visuals: the four derivatives drawn as a cycle of four boxes with arrows; the series
  written in two colours (even powers, odd powers) then pulled apart into two rows; a
  demo: a slider for the number of terms $n$, drawing the Maclaurin polynomial of $\sin x
  + \cos x$ over the true curve, with the stretch where they agree growing as $n$ grows.
- Kept questions: the class answer at R7 00:36:23 ($f^{(5)} = f'$), as a predict-first
  prompt.
- Corrections: the term after $x^0$ is $x f'(0)$, not "$x f'(1)$" (00:36:24); the
  notebook's seventh term $-\frac{x^7}{7!}(-1)$ should be $\frac{x^7}{7!}(-1) =
  -\frac{x^7}{7!}$.
- Added: a short note that the series equals the function only where it converges; for
  $\sin$, $\cos$, $e^x$ and polynomials that is every $x$ (one line, no proof).
- Links: 02.

## 04-the-chain-rule.md: "[Draft] The chain rule: differentiating a function inside a function"

- R7 00:39:30 to 00:47:51.
- Headings: composition $f \circ g$, $f(g(x))$, with $\sin(e^x)$ as the first case where
  no single table entry applies; the rule as the slide gives it, $(g \circ f)'(x) =
  g'(f(x)) f'(x)$; the layers picture: $x$ inside $g$ inside $f$, peeled from the outside
  in, so $\frac{df}{dx} = \frac{df}{dg}\frac{dg}{dx}$ (the last factor $\frac{dx}{dx} =
  1$); why it matters: backpropagation in neural networks is this rule applied many times;
  worked example $\sin(e^x)$: name the inner function $g = e^x$ first, $f = \sin g$, giving
  $\cos(e^x)\,e^x$, and why this is not $\cos(e^{2x})$ or $\cos$ of anything squared (the
  cosine acts only on its argument); worked example $(2x+1)^4$ with the letters the other
  way round ($f = 2x + 1$, $g = f^4$): $4f^3 \cdot 2 = 8(2x+1)^3$; the habit: decide which
  function sits inside which before choosing letters.
- Visuals: nested circles $x \subset g \subset f$ beside the same thing as nested function
  calls, `f(g(x))`, which a programmer reads from the inside out and differentiates from
  the outside in; a pipeline $x \to g \to f$ with each link's local slope written on its
  arrow and the product at the end; the two examples as step panels; a numeric check
  (added): at $x = 0$ the slope of $(2x+1)^4$ is $8$, matching $\frac{(0.001\cdot2+1)^4 -
  1}{0.001} \approx 8.02$.
- Kept questions: none from students.
- Corrections: the nested-layers picture leads; the instructor's "hero and heroine" story
  (R7 00:40:31: the operator $\frac{d}{dx}$ must get through the walls $f$ and $g$ to
  reach $x$) is named in one line as his picture of the same nested walls; the slide names the inner function $f$ and the outer $g$,
  the notebook does the opposite in the first example, and the post keeps one naming per
  example and says so; "288 F cube" is $8f^3$.
- Links: Deep Neural Networks week 1 post 05 (chain rule refresher, backpropagation) and
  week 3 post 02 (the update rule by the chain rule, local derivatives); terms.md notes
  this is not the chain rule of probability (Statistical Methods week 3 post 02).

## 05-partial-derivatives-and-the-gradient.md: "[Draft] Partial derivatives and the gradient"

- R7 00:47:51 to 01:05:10.
- Headings: functions of two or more variables, $z = f(x, y)$; the partial derivative:
  change one variable, hold the others fixed; the limit definitions of $f_x =
  \frac{\partial f}{\partial x}$ (increment $h$ in $x$) and $f_y$ (increment $k$ in $y$);
  for $f : \mathbb{R}^n \to \mathbb{R}$ (the arrow explained in one line: the input is a
  vector of $n$ numbers, the output one number; the words domain and codomain wait for
  07), $\frac{\partial f}{\partial x_i}$ moves only
  $x_i$ ($(x, y)$ is just $(x_1, x_2)$); example $f = \sin x + \cos y$: $f_x = \cos x$,
  $f_y = -\sin y$ (the reader tries $f_y$ first); example $g = x^3 + y^3 + 3x^2y + 3xy^2 +
  x + y + 6$ term by term: $g_x = 3x^2 + 6xy + 3y^2 + 1$, $g_y = 3x^2 + 6xy + 3y^2 + 1$;
  the gradient: the partial derivatives side by side as a $1 \times n$ row, $\nabla f =
  \nabla_{\mathbf x} f$ (read "del"); in one variable a tangent line, in two a tangent
  plane; example $(x + 2y^3)^2$ with the chain rule from 04: $\nabla f = [\,2(x + 2y^3),\
  12y^2(x + 2y^3)\,]$; example $x_1^2 x_2 + x_1 x_2^3$: $[\,2x_1x_2 + x_2^3,\ x_1^2 +
  3x_1x_2^2\,] \in \mathbb{R}^{1\times 2}$.
- Visuals: a surface $z = f(x, y)$ cut by the plane $y = \text{const}$, the cut curve's
  tangent slope labelled $f_x$, and the same for $x = \text{const}$ and $f_y$, from two
  fixed views; a table for $g$ with one row per term and columns $\partial/\partial x$,
  $\partial/\partial y$, so the reader sees each constant drop to 0; a demo (added): a
  contour map of a smooth bowl-like $f$, drag a point and see the gradient arrow, always
  across the contour lines and pointing uphill, with its length showing steepness;
  numeric value of $\nabla f$ at one point for $(x + 2y^3)^2$ (at $(0.4, 0.9)$: $3.716$,
  $18.06$, added, checked).
- Kept question: R7 00:57:17, whether the derivative of $y$ is 0 when differentiating
  with respect to $x$ (yes, it is held fixed, like the 6); with it the class slips on
  $f_y$ ($-\sin y$, not of $x$) and on the 6 in $g_y$ (a constant gives 0).
- Corrections: the board drops the $+1$ in $g_x$; the right result is $3x^2 + 6xy + 3y^2 +
  1$ (the symmetry with $g_y$ is a check); the board's first $g_y$, $3y^2 + 3x^2 + 6$, was
  corrected to $3y^2 + 3x^2 + 6xy + 1$.
- From the deck, explained here: the gradient points in the direction of steepest ascent
  (deck page 4, R6 01:51:18, says it of the derivative; named in 01, explained here with
  the demo). Added: it is perpendicular to the contour lines; one line that this course writes the gradient as a row, while
  some books use a column, and the row form is what makes the chain rule a matrix product
  in 06.
- Links: Introduction to Machine Learning week 4 post 04 (the gradient and the full
  algorithm); Deep Neural Networks week 1 post 05 (partial derivative refresher); MFML
  week 2 post 02 (row vector).

## 06-the-chain-rule-with-several-variables.md: "[Draft] The chain rule with several variables, as a row times a column"

- R7 01:05:10 to 01:15:54, and 01:43:26 to 01:47:42 (the composite example).
- Headings: the rules of partial differentiation are those of 01 (product, sum, chain,
  with $\partial$), and with vectors and matrices the order of factors matters because
  matrix multiplication does not commute; $f(x_1, x_2)$ with $x_1(t)$, $x_2(t)$: the path
  diagram $f \to x_1 \to t$, $f \to x_2 \to t$, one product per path, the paths added:
  $\frac{df}{dt} = \frac{\partial f}{\partial x_1}\frac{dx_1}{dt} + \frac{\partial
  f}{\partial x_2}\frac{dx_2}{dt}$; why $\partial$ for $f$ but $d$ for $x_1(t)$; why the
  paths add (each path's small change in $f$ adds to the others, to first order: added
  reason); the same sum as the gradient row times the column of $\frac{dx_i}{dt}$; worked
  example $f = x_1^2 + 2x_2$, $x_1 = \sin t$, $x_2 = \cos t$: $2\sin t\cos t - 2\sin t =
  2\sin t(\cos t - 1)$, checked by substituting first ($\sin^2 t + 2\cos t$); the
  extension $x_1(t, s)$, $x_2(t, s)$: now $\frac{\partial f}{\partial t}$ and
  $\frac{\partial f}{\partial s}$, two paths each, and both at once as $[\,f_{x_1}\
  f_{x_2}\,]$ times the $2 \times 2$ matrix of $\frac{\partial x_i}{\partial s}$,
  $\frac{\partial x_i}{\partial t}$ (the reader multiplies it out; the writer calls it
  "the matrix of the derivatives of $x_1, x_2$" and does not use the word Jacobian, which
  07 defines); the composite example
  $h(t) = f(g(t))$, $f(\mathbf x) = e^{x_1 x_2^2}$, $g(t) = (t\cos t, t\sin t)$: shapes
  $1 \times 2$ times $2 \times 1$ (the $2 \times 1$ factor called "the column of the
  derivatives of $x_1, x_2$", again without the word Jacobian), and the full answer $e^{x_1x_2^2}[\,x_2^2(\cos t - t\sin
  t) + 2x_1x_2(\sin t + t\cos t)\,]$ (worked in full: added, the lecture left it to the
  class).
- Visuals: the path tree for one parameter and for two, each path traced in its own colour
  with its product beside it; the row-times-column and row-times-matrix pictures with
  shapes written under each factor ($1\times2$, $2\times1$, $2\times2$); step panels for
  both worked examples; a numeric check of each at one $t$ (at $t = 0.8$: $-0.4351$ and
  $1.0284$, checked against a finite difference).
- Kept questions: the class exchange at 01:08:28 (how many paths from $f$ to $t$: two),
  as a prompt; the question at 01:12:47 (answered at 01:13:48) for the two-parameter
  case, how many paths from $f$ to $t$ (two, through $x_1$ and $x_2$), with the point that
  it is now $\frac{\partial f}{\partial t}$, not $\frac{df}{dt}$, because there are two
  variables at the end, as a second prompt.
- Corrections: the first-order reason leads; the instructor's "or becomes plus, as in
  probability" memory aid (01:09:36) stays as one sentence, corrected: $P(A \cup B) = P(A)
  + P(B)$ holds only for mutually exclusive events (the addition rule subtracts $P(A \cap
  B)$); the deck writes
  $\frac{\partial x_1}{\partial t}$ where $x_1$ depends on $t$ alone, so $\frac{dx_1}{dt}$;
  the deck orders the columns $s$ then $t$ and the notebook $t$ then $s$: either works if
  kept; the composite example's tree with $h$ depending on both $f$ and $g$ is wrong: there
  is one chain $t \to (x_1, x_2) \to f$, no $\frac{\partial h}{\partial g}$ terms.
- Links: 04, 05; Statistical Methods week 2 post 05 (addition rule, for the corrected
  memory aid); 07 (where the matrix here is named a Jacobian); Deep Neural Networks week 3 post 03
  (computational graph: the path tree is one).

## 07-the-gradient-of-a-vector-valued-function.md: "[Draft] The gradient of a vector-valued function: the Jacobian"

- R7 01:23:00 to 01:43:26.
- Headings: real-valued against vector-valued: $f(x_1, x_2) = x_1^2 + x_1x_2$ gives one
  number ($f(1, 2) = 3$), while $f = (f_1, f_2)^\top$ gives a column; $f : \mathbb{R}^n
  \to \mathbb{R}^m$, domain and codomain, each output a column of $m$ functions; the
  gradient built by the same pattern as 05: differentiate the whole column by $x_1$ (a
  column), then by $x_2$ (the reader gives this one), up to $x_n$, and lay the columns
  side by side; the $m \times n$ Jacobian, row $i$ the gradient of $f_i$, column $j$ the
  derivatives by $x_j$; $1 \times n$ for real-valued, $m \times n$ for vector-valued;
  worked example $f(\mathbf x) = A\mathbf x$ with $A$ $m \times n$: $f$ is $m \times 1$,
  $f_i = \sum_j A_{ij}x_j$, $\frac{\partial f_i}{\partial x_j} = A_{ij}$ (all other terms
  are constants), so $\frac{d}{d\mathbf x}(A\mathbf x) = A$; the one-variable echo
  $\frac{d}{dx}(ax) = a$ (added); a look back (added): the matrix of the derivatives of
  $x_1, x_2$ in 06 was a Jacobian, and the chain rule there was the gradient of $f$ times
  the Jacobian of $g$.
- Visuals: the two kinds of function side by side (inputs, arrow, one number against a
  column); the Jacobian as a grid with rows labelled $f_1 \dots f_m$ and columns $x_1
  \dots x_n$, shapes marked; a small concrete case (added): $A = \begin{bmatrix} 1 & 2 & 0
  \\ 3 & -1 & 4 \end{bmatrix}$, $f = A\mathbf x$ written out as two rows, its six partial
  derivatives filled into the grid, giving $A$ back; the general proof as step panels.
- Kept questions: the class answer at 01:43:25 ($\frac{\partial f_1}{\partial x_1} =
  A_{11}$), as a prompt; the unanswered call at 01:30:03 becomes the "your turn" for the
  second column.
- Corrections: the deck's equation (21) sums over $i$; it should be $\sum_{j=1}^{N}
  A_{ij}x_j$; the first page shown (01:35:03 to 01:36:45, "Gradient of Matrices.pdf") was
  for $\frac{df}{dA}$, not $\frac{df}{d\mathbf x}$, and was abandoned: the post covers only
  $\frac{df}{d\mathbf x}$.
- Links: 05; 06 (the look back at its matrix and its chain rule); MFML week 1 post 05 (matrices, transpose), week 3 post 02 (dot product,
  since $f_i$ is row $i$ of $A$ dotted with $\mathbf x$); forward link to the week-07 page
  (lecture 7: gradient identities and backpropagation).

## Course notes (week page)

- Where the course goes from here (R6 01:47:39 to 01:50:17): differentiation in one and
  two variables, then vectors and the gradient, gradient descent and its improved forms
  (RMSProp, Adam), duality and Lagrange multipliers, and the support vector machine as the
  aim of the course. On the way he asks the class whether they know the advanced forms of
  gradient descent (01:48:59); a student says no, and he names RMSProp and Adam, which
  the course will reach from gradient descent. His example for the SVM: sorting data
  into two classes, such as whether a cell is benign or malignant; he adds that the SVM
  is not the SVD of lecture 5. Lecture 5 is closed before this stretch, and he writes
  the same roadmap on the lecture 6 title page (01:50:17), so it belongs here.
- An extra class next Saturday (no weekday classes, as students work); the notebook pages
  for lectures 4 and 5, the matrix approximation and spectral norm files and the
  differentiation formula sheet shared on Teams (R6 02:05:55 to 02:09:01, with the two
  students' questions there, 02:06:40 and 02:06:47).
- Taylor polynomials and series are likely in the mid-sem and end-sem exams: a function
  given, its Taylor polynomial or series asked (R7 00:14:53); one problem like $T_6$ of
  $x^4$ will certainly be in the mid-sem (00:30:12); expanding back is not needed in the
  exam but helps when asked to justify (00:25:59).
- The last two lecture 6 topics (partial derivatives, gradients) lead to gradient descent,
  after backpropagation and automatic differentiation in lecture 7 (R7 00:47:51, 01:48:43).

## Shared terms

| Term | Defined in |
| --- | --- |
| derivative, limit, chord, tangent, power rule, constant multiple rule, sum rule, product rule, quotient rule | 01 |
| Taylor polynomial $T_n$, degree (order), linearisation, $k$-th derivative $f^{(k)}$, factorial | 02 |
| Taylor series, Maclaurin series | 03 |
| composition $f \circ g$, chain rule (of calculus) | 04 |
| function of several variables, partial derivative, $f_x$, gradient, nabla $\nabla$, tangent plane | 05 |
| multivariable chain rule, path diagram | 06 |
| real-valued function, vector-valued function, domain, codomain, Jacobian | 07 |
| reminders: slope (ML week 3 post 09); gradient descent (ML week 4 post 03); transpose (MFML week 1 post 05); row vector (MFML week 2 post 02); dot product (MFML week 3 post 02); chain rule and partial derivative refresher, backpropagation (DNN week 1 post 05); local derivative (DNN week 3 post 02); computational graph (DNN week 3 post 03); addition rule, mutually exclusive (ISM week 2 posts 05 and 04) | linked |

## Needs the owner

- Recommendation for 06: lead with the first-order reason for adding the paths, and keep
  the instructor's "or becomes plus, as in probability" aid as one corrected sentence
  (it holds only for mutually exclusive events). The other choice is to drop it.
- Recommendation for 04: lead with nested layers and nested function calls, and name the
  hero and heroine story in one line as the instructor's picture of the same walls. The
  other choice is to drop it.
