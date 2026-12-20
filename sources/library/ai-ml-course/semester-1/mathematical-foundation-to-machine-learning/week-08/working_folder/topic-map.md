# Topic map: MFML lecture 8 (posts in week-08)

Blog folder: `src/content/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/`
Date for the posts: 2026-12-20 (the day lecture 8 was taught, in full).

Sources (see `../../lecture-plan.md`):

- `week-08/working_folder/transcript.md` from 00:56:38 to the end, 01:57:15 (R8 below).
  Everything before 00:49:33 is lecture 7 and belongs to `week-07/working_folder/topic-map.md`;
  00:49:33 to 00:56:38 is the break.
- Video for frames: `week-08/video.mp4`.
- The Lecture 8 deck (Lecture_8.pdf, 21 pages; pages 3, 6 and 11 were on screen) and the
  session 8 notebook (pages 1 to 6 of 15) are not in the sources: the posts are written
  from the recording and the screen as the transcript reads it.

Boundary set from the transcript: lecture 7 ends at R8 00:49:33 ("With this, Lecture 7 is
complete", a two-minute break called); the class resumes at 00:56:38 with the Lecture 8
title slide, and that is where this map starts. The first-guess row in `lecture-plan.md`
holds.

Ranges join without holes: R8 00:56:38 to 01:56:01 goes to the four posts; 01:56:01 to
01:57:15 goes to the course notes. The caption stamped 01:19:29 holds the end of the $h, k$
form (post 02) and, in its last sentence, the turn to maxima and minima (post 03); the next
caption is 01:20:44, so the split is put at about 01:20:30. Stretches with no lecture
content go to no post: R8 00:49:33 to 00:56:38 (the break between lectures 7 and 8); inside
post 01's range, 00:58:20 to 00:58:55 (a side conversation unrelated to the lecture),
00:59:11 to 01:02:30 (caption noise while the instructor is busy; the screen stays on deck
page 3) and 01:04:00 to 01:05:40 (setting up the new notebook file); inside post 02's
range, 01:51:00 to 01:52:26 (screen dark, laptop battery low).

Revised 2026-12-20 after the map check (`checks/map-check.md`): one wrong correction
dropped, the 02/03 boundary, one correction added, the post 02 recap marked as a reminder,
the Hessian left unnamed in post 02, links filled in from the final lecture 6 and lecture 7
maps, terms table, and the "Left out" list folded into the paragraph above.

## 01-mean-value-theorem-and-rolles-theorem.md: "[Draft] The mean value theorem, Rolle's theorem and the Taylor remainder"

- R8 00:56:38 to 01:12:46.
- Headings, in order:
  - Where this sits: everything from lecture 1 to 8 is groundwork for support vector
    machines (R8 00:56:38); this lecture goes back to the Taylor series to say how good a
    truncated series is, extends it to two variables, and uses it to find maxima and
    minima with the Hessian, which matters for minimising a network's cost (deck page 3).
  - The Taylor series recalled (one-line reminder, taught in lecture 6): $f(x) \approx
    f(a) + (x - a)f'(a) + \frac{(x - a)^2}{2!}f''(a) + \cdots$ about $x = a$; about $x = 0$
    it is the Maclaurin series. Stopping after the first-derivative term gives a straight
    line (the tangent), after the second a parabola, after the third a cubic.
  - The mean value theorem: if $f$ is continuous on $[a, b]$ and differentiable on $(a,
    b)$, there is a $c$ between $a$ and $b$ with $f'(c) = \frac{f(b) - f(a)}{b - a}$. The
    picture: the chord from $(a, f(a))$ to $(b, f(b))$, and a tangent parallel to it at
    $c$. The lecture's way to remember it: the tangent-line approximation $f(x) = f(a) +
    (x - a)f'(c)$ with the slope taken at $c$, then $x = b$.
  - Worked example (added, because the lecture has none): $f(x) = x^2$ on $[1, 3]$: chord
    slope $\frac{9 - 1}{2} = 4$, $f'(c) = 2c = 4$, so $c = 2$. The reader finds $c$ before
    reading it.
  - Rolle's theorem: the special case $f(a) = f(b)$, so $f'(c) = 0$: a horizontal tangent
    somewhere between. Pictures of a hump and a dip. Why maxima and minima are found by
    setting the first derivative to zero, and the limit of that (corrected): $f' = 0$
    gives candidates, the stationary points, and $x^3$ at 0 shows a stationary point that
    is neither. Worked example (added): $x^2 - 4x + 3$ on $[1, 3]$, $c = 2$.
  - Why both conditions matter: the tent function on $[a, b]$ is continuous but has a
    sharp corner at the top, so it is not differentiable there and no tangent is parallel
    to the chord (deck page 6). Differentiable means smooth, no sharp corners. A second
    failure (added, one line): a jump, which breaks continuity.
  - Proving the mean value theorem from Rolle's theorem (added, because the lecture gives
    the order but not the step): subtract the chord from $f$; the difference is equal at
    both ends, so Rolle applies. Drawn as tilting the picture until the chord is level.
  - The Taylor series with a remainder: applying Rolle's theorem again and again to $F =
    f - P$ (deck page 11, on screen but not read out) gives $f(b) = \sum_{k=0}^{n-1}
    \frac{f^{(k)}(a)}{k!}(b - a)^k + \frac{f^{(n)}(c)}{n!}(b - a)^n$; the last term is the
    remainder, the error when the series is cut after $n$ terms. The mean value theorem is
    the case $n = 1$. The derivation is shown in steps for the curious; the course says
    the derivation is not needed for the exam (R8 01:02:37), the result is.
  - Using the remainder (added, because this is what it is for): $e^{0.5}$ from $1 + 0.5 +
    \frac{0.5^2}{2} = 1.625$; the remainder $\frac{e^c}{3!}(0.5)^3$ with $0 < c < 0.5$ lies
    between $0.0208$ and $0.0344$; the true error is $1.6487 - 1.625 = 0.0237$.
- Visuals: a demo (added): drag $a$ and $b$ along a curve and watch the chord and the
  tangent at $c$ stay parallel, with a switch to the tent function where no $c$ exists;
  the hump and dip pictures for Rolle; the tilt picture for the proof; a figure of $e^x$
  with its first-, second- and third-order Taylor polynomials, the gap at $x = 0.5$ marked
  as the remainder.
- Kept questions: none in this range. The instructor's own question "what if $f(a) =
  f(b)$?" (R8 01:09:38) leads into Rolle's theorem.
- Corrections: the derivation from a Taylor series with $f'(c)$ is a way to remember the
  theorem and cannot prove it (it assumes it); the post proves it from Rolle. A horizontal
  tangent does not only occur at a maximum or minimum ($x^3$). The full conditions are
  continuous on the closed interval, differentiable on the open one. The tent's peak is a
  corner (the lecture says "cusp"). "Lecture 18" in the captions is lecture 8. The post
  says the Taylor series was taught in lecture 6 and links it (the deck's page 3 names no
  lecture; "in the last class" at R8 00:57:26 means the 13 Dec class, which is right).
- Links: `week-06/01-the-derivative-and-its-rules.md` (derivative, chord, tangent),
  `week-06/02-the-taylor-polynomial.md` (tangent line, parabola, cubic: the recap is a
  two-line reminder with this link, not taught afresh),
  `week-06/03-taylor-series-and-the-maclaurin-series.md` (Taylor and Maclaurin series);
  Deep Neural Networks week 3 post 04 (differentiable, the loss bowl).

## 02-taylor-series-in-two-variables.md: "[Draft] The Taylor series in two variables"

- R8 01:12:46 to about 01:20:30 (the end of the $h, k$ form in the 01:19:29 caption), and
  01:46:39 to 01:56:01 (the worked example).
- Headings, in order:
  - The one-variable series once more, up to the third-order term: a two-line reminder
    with a link to `week-06/02-the-taylor-polynomial.md`, not taught afresh.
  - Two variables: approximate $f(x, y)$ near the point $(a, b)$. Term by term: $f(a, b)$;
    $(x - a)f_x$ and $(y - b)f_y$, at $(a, b)$; the second-order bracket $\frac{1}{2!}\{(x
    - a)^2 f_{xx} + 2(x - a)(y - b)f_{xy} + (y - b)^2 f_{yy}\}$, now with all second-order
    partial derivatives, including the mixed one.
  - Where the coefficients come from: $(x + y)^2 = x^2 + 2xy + y^2$ and $(x + y)^3 = x^3 +
    3x^2y + 3xy^2 + y^3$; the third-order bracket $\frac{1}{3!}\{(x - a)^3 f_{xxx} + 3(x -
    a)^2(y - b)f_{xxy} + 3(x - a)(y - b)^2 f_{xyy} + (y - b)^3 f_{yyy}\}$. Why one mixed
    term carries a 2 (added): $f_{xy} = f_{yx}$ for smooth functions, so the two mixed
    terms join. The general bracket $\frac{1}{n!}((x - a)\partial_x + (y - b)\partial_y)^n
    f$ (added, one line).
  - The other form: $x = a + h$, $y = b + k$, from the sketch of the two points; $f(a + h,
    b + k) = f(a, b) + hf_x + kf_y + \frac{1}{2!}\{h^2 f_{xx} + 2hk f_{xy} + k^2 f_{yy}\} +
    \cdots$, with the notation $f_x, f_{xx}, f_{xy}$.
  - The second-order part as a matrix product (added, because post 03 and lecture 7's
    quadratic form both rest on it): $\frac{1}{2}\begin{bmatrix} h & k \end{bmatrix}
    \begin{bmatrix} f_{xx} & f_{xy} \\ f_{xy} & f_{yy} \end{bmatrix} \begin{bmatrix} h \\
    k \end{bmatrix}$, and the first-order part as the gradient times $(h, k)$. The matrix
    is left unnamed here, with "post 03 names this matrix".
  - Worked example: $f(x, y) = x^2 + 2xy + y^3$ about $(1, 2)$. $f(1, 2) = 13$; $f_x = 2x +
    2y = 6$, $f_y = 2x + 3y^2 = 14$; $f_{xx} = 2$, $f_{xy} = 2$, $f_{yy} = 6y = 12$;
    $f_{yyy} = 6$, every other third-order derivative 0, and all fourth-order ones 0.
    Substituting and cancelling: $13 + 6(x - 1) + 14(y - 2) + (x - 1)^2 + 2(x - 1)(y - 2) +
    6(y - 2)^2 + (y - 2)^3$. Checked by expanding with $u = x - 1$, $v = y - 2$; because
    $f$ is a cubic polynomial the series stops and is exact (added: why).
  - A second example in the exam's usual form (added, because the exam will set one
    problem on this and the lecture's example is a polynomial whose series ends): $e^x
    \cos y$ about $(0, 0)$ up to the second order, $1 + x + \frac{1}{2}(x^2 - y^2)$, with
    a check at one nearby point.
  - The fastest method for an exam question: a table of every partial derivative and its
    value at the point, filled first, then one substitution (owner's standing decision on
    fastest methods: lead with the shortest route and a one-line check, such as checking
    $f$ at one point).
- Visuals: the sketch of $(a, b)$ and $(x, y)$ with $h$ and $k$ marked; the coefficient
  pattern drawn beside Pascal's triangle rows 2 and 3; the worked example as a derivative
  table then step panels; a figure (added) of the surface of $e^x \cos y$ near the origin
  with its first-order plane and second-order surface, from two fixed views, or as contour
  maps side by side.
- Kept questions: none in this range.
- Corrections: the captions garble the third-order terms ("by Y square") and the $h, k$
  form ("F double dash of X to HK into FXY"); the board gives the forms above. In the
  example $f_x(1, 2)$ was first said as 5, then corrected to 6; the captions give
  $f_{yy}(1, 2)$ as "two", the board shows 12. The board writes the first three third-order
  terms simply as zeros; the post names them ($f_{xxx}$, $f_{xxy}$, $f_{xyy}$, all 0).
  "Terra series" in the captions is the Taylor series.
- Links: post 01; `week-06/05-partial-derivatives-and-the-gradient.md` (partial
  derivatives, $f_x$, gradient), `week-06/02-the-taylor-polynomial.md` and
  `week-06/03-taylor-series-and-the-maclaurin-series.md` (the one-variable series);
  `week-07/01-useful-gradient-identities.md` (the quadratic form $x^\top B x$); post 03
  next.

## 03-maxima-minima-and-the-hessian.md: "[Draft] Maxima, minima and saddle points with the Hessian"

- R8 about 01:20:30 (the last sentence of the 01:19:29 caption, "for maximization and
  minimization") to 01:34:38.
- Headings, in order:
  - At a maximum or minimum the first-order partial derivatives vanish, so in the $h, k$
    series of post 02 the first-order terms drop; keep up to the second order (why that is
    fair for small $h$ and $k$: added, one line).
  - The sign test: at a minimum, nearby values are larger, so $f(a + h, b + k) - f(a, b) >
    0$; at a maximum, $< 0$. The bowl and cap pictures. So everything rests on the sign of
    $Q = h^2 f_{xx} + 2hk f_{xy} + k^2 f_{yy}$ for every small $(h, k)$.
  - Completing the square: multiply by $f_{xx}$, add and subtract $(kf_{xy})^2$, giving
    $f_{xx}Q = (hf_{xx} + kf_{xy})^2 + k^2(f_{xx}f_{yy} - f_{xy}^2)$. The square and $k^2$
    are never negative, so the bracket decides.
  - The conditions: minimum if $f_{xx} > 0$ and $f_{xx}f_{yy} - f_{xy}^2 > 0$; maximum if
    $f_{xx} < 0$ and $f_{xx}f_{yy} - f_{xy}^2 > 0$. The argument run in the right direction
    (corrected): the conditions make the right side positive for every $(h, k) \ne (0, 0)$,
    so $Q$ has the sign of $f_{xx}$. When the bracket is positive, $f_{xx}$ cannot be 0
    (added note, since the step divides by it).
  - The other two cases: bracket $< 0$, a saddle point, which rises one way and falls
    another (picture of $x^2 - y^2$, added); bracket $= 0$, the test decides nothing and
    another test is needed ($x^4 + y^4$ against $x^4 - y^4$ as the reason, added). The
    four cases as one table.
  - The Hessian matrix: $f_{xx}f_{yy} - f_{xy}^2 = \det \begin{bmatrix} f_{xx} & f_{xy} \\
    f_{xy} & f_{yy} \end{bmatrix}$; the Hessian is the matrix of all second-order partial
    derivatives, filled by labelling rows and columns with the variables; symmetric
    because $f_{xy} = f_{yx}$.
  - Three variables: the $3 \times 3$ Hessian with rows and columns $x, y, z$ (the kept
    question).
  - Any number of variables, by leading principal minors $A_1, A_2, A_3, \ldots$ (the
    determinants of the top-left $1 \times 1$, $2 \times 2$, $3 \times 3$ blocks, always
    from $a_{11}$, never any other submatrix): all positive, a minimum; signs alternating
    $-, +, -, \ldots$, a maximum. Added: if $\det H \ne 0$ and neither pattern holds, a
    saddle; if a leading minor is 0, the test may fail. Named as added: Sylvester's
    criterion, and the link to lecture 3 and 4 ideas: all minors positive means $H$ is
    positive definite, which means all its eigenvalues are positive (the bowl curves up in
    every direction).
  - Why a network's training cares (added, two lines, from deck page 3): gradient descent
    stops where the gradient is zero; the Hessian says whether that place is a minimum or
    a saddle.
- Visuals: three surfaces from fixed views (bowl, cap, saddle) with the sign of $f(a + h, b
  + k) - f(a, b)$ marked around the centre; the completing-the-square steps as panels with
  the reason on each; the Hessian grid with row and column labels; the leading-minor
  nesting drawn as growing top-left squares; a demo (added): sliders for $f_{xx}$,
  $f_{xy}$, $f_{yy}$ redraw the quadratic surface $Q$ and show its type and the two
  numbers $A_1$, $A_2$, with a strip marking where $A_2 = 0$.
- Kept questions: R8 01:31:13, what the Hessian is with three variables, placed after the
  $2 \times 2$ Hessian. The unclear exchange at 01:32:14 (possibly whether the Hessian is
  used for this) is answered by the leading-minor heading.
- Corrections: describing the bowl picture the instructor says "for maximization"; it is
  the minimum case, as he then writes. The lecture argues from "$Q > 0$" to the
  conditions; the post runs it from the conditions to the sign of $Q$. "Something is
  fishing" in the captions is "something is wrong"; "SN matrices" is Hessian matrices.
  "Positive value" for the square means not negative (it is 0 when $hf_{xx} + kf_{xy} =
  0$, and then the $k^2$ term carries the sign).
- Links: post 02; week 4 post 01 (determinant); week 4 post 05
  (`week-04/05-symmetric-matrices-and-the-spectral-theorem.md`: positive definite as $x^\top
  A x > 0$, and positive definite means positive eigenvalues, for the Sylvester and
  eigenvalue lines); week 4 post 03 (eigenvalues); `week-07/01-useful-gradient-identities.md`
  (quadratic form); Deep Neural Networks week 3 post 04 (the loss bowl).

## 04-finding-extreme-values-worked.md: "[Draft] Finding maxima, minima and saddle points: two worked examples"

- R8 01:34:38 to 01:46:39.
- Headings, in order:
  - The procedure in four steps: first partial derivatives set to 0 and solved for the
    stationary points; second partial derivatives; the Hessian at each point; $A_1$ and
    $A_2$ decide. Maximum and minimum values are called extreme values (R8 01:41:40).
  - Example 1: $f(x, y) = x^3 + 2xy - 2x - 4y$. $f_x = 3x^2 + 2y - 2 = 0$, $f_y = 2x - 4 =
    0$, so $x = 2$, $y = -5$, one stationary point. $f_{xx} = 6x = 12$, $f_{xy} = 2$,
    $f_{yy} = 0$; $H = \begin{bmatrix} 12 & 2 \\ 2 & 0 \end{bmatrix}$, $A_1 = 12 > 0$,
    $A_2 = -4 < 0$: a saddle point, neither maximum nor minimum.
  - Example 2: $f(x, y) = x^3 + y^3 - 3x - 12y + 20$. $f_x = 3x^2 - 3 = 0$ gives $x = \pm
    1$; $f_y = 3y^2 - 12 = 0$ gives $y = \pm 2$; four stationary points. $f_{xx} = 6x$,
    $f_{xy} = 0$, $f_{yy} = 6y$. At $(1, 2)$: $H = \operatorname{diag}(6, 12)$, $A_1 = 6$,
    $A_2 = 72$, a minimum. At $(1, -2)$: $\operatorname{diag}(6, -12)$, $A_2 = -72$, a
    saddle. The two points the lecture leaves to the reader, worked (added): $(-1, 2)$,
    $A_2 = -72$, a saddle; $(-1, -2)$, $A_1 = -6$, $A_2 = 72$, a maximum. The extreme
    values (added): minimum $f(1, 2) = 2$, maximum $f(-1, -2) = 38$; the saddles have
    $f(1, -2) = 34$, $f(-1, 2) = 6$.
  - Local, not global (added, because the reader will wonder): a cubic runs off to plus
    and minus infinity, so these are the lowest and highest values nearby only; $f$ has no
    overall maximum or minimum.
  - Exam shortcut (added, for the fastest method): when $f_{xy} = 0$ the Hessian is
    diagonal and the type is read from the signs of $f_{xx}$ and $f_{yy}$ (same sign: a
    minimum or maximum; opposite signs: a saddle), with the determinant as the one-line
    check.
  - One practice problem in three variables (added, because the leading-minor test for $n
    = 3$ is stated but not worked): $f = x^2 + y^2 + z^2 - xy + yz - 2x$ or similar, chosen
    and checked at writing time, answer hidden until tapped.
- Visuals: each example as step panels (stationary points, derivative table, Hessian,
  verdict), with the reader solving the stationary points first; a contour map (added) of
  example 2 with the four points marked and labelled by type, the rings closing around the
  minimum and maximum and crossing at the saddles.
- Kept questions: none from students. The instructor's request to check the two remaining
  points is answered in the post.
- Corrections: example 1's last term was first read as $-2y$, giving the discarded point
  $(1, -\frac{1}{2})$, then corrected to $-4y$; the post uses $-4y$ only (if the attempt is
  mentioned: the captions give $y = \frac{1}{2}$ at R8 01:37:03, but $1 + 2y = 0$ gives
  $-\frac{1}{2}$, as the notebook shows). In example 2 the
  captions say "$3y^2 - 2$" (and "3 by square minus student"); it is $3y^2 - 12$. The
  constant $+20$ was confirmed from a video frame at R8 01:42:20. The rule "$A_2$ must be
  positive every time" applies to a maximum or minimum; the full two-variable rule is
  given once.
- Links: post 03; post 02.

## Course notes (week page)

- Aim of the lecture series: lectures 1 to 8 are the groundwork for support vector machines
  (R8 00:56:38).
- The derivation of the Taylor series is not needed; its definition and use are (R8
  01:02:37).
- Remember the two conditions of the mean value theorem, continuity and differentiability
  (R8 01:11:42).
- The Taylor series in two variables is very important; the exam will have one problem on
  it (R8 01:13:49, 01:17:23).
- The exam most often asks for the maximum and minimum of a function using the Hessian
  matrix (R8 01:34:38).
- Questions on Taylor series and Hessian matrices will certainly come in the exam (R8
  01:56:01). The instructor asked for doubts; none were raised (to 01:57:15).
- The mid-semester exam (26 Dec, lectures 1 to 8) was announced on 13 Dec and is on the
  week-07 page (R7 02:05:08); this page links there rather than repeating it.

## Shared terms

| Term | Defined in |
| --- | --- |
| Maclaurin series (reminder), mean value theorem, Rolle's theorem, stationary point, corner (non-differentiable point), remainder term (Lagrange form) | 01 |
| Taylor series in two variables, mixed partial derivative, $f_{xx}, f_{xy}, f_{yy}$ notation, the $h, k$ form | 02 |
| saddle point, Hessian matrix, leading principal minor, Sylvester's criterion (named), negative definite (one line) | 03 |
| extreme values, local against global extremum | 04 |
| reminders: chord, tangent (week-06 post 01); Taylor polynomial (week-06 post 02); Taylor series (week-06 post 03); partial derivative, $f_x$ notation, gradient (week-06 post 05); quadratic form (week-07 post 01); positive definite (week 4 post 05); determinant (week 4 post 01); eigenvalue (week 4 post 03); differentiable (DNN week 3 post 04) | linked |

## Needs the owner

- The Lecture 8 deck and the session 8 notebook are not in the sources; deck pages 4 to 21
  were mostly scrolled past (page 11's Taylor remainder derivation is read from the screen).
  No action needed unless the deck is shared.
- Recommendation: keep the two worked examples (post 04) apart from the theory (post 03),
  since the exam asks for exactly this; merging them gives one post of about 27 minutes.
