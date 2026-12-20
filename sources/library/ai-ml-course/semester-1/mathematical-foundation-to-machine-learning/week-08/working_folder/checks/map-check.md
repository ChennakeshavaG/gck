# Map check: MFML lecture 8 (`week-08/working_folder/topic-map.md`)

Checked against `week-08/working_folder/transcript.md` from 00:49:33 to the end (01:57:15),
the raw `transcript-parts/part-3.txt` and `part-4.txt` at the boundaries, two video frames
(R8 00:58:00, deck page 3; R8 01:43:10, notebook page 5), the lecture 6 and lecture 7 maps,
and the Library posts the map links to. Every number the map quotes was recomputed.

Summary: 1 wrong correction, no gaps, 1 boundary fix, 2 overlaps (both small), 3 term
fixes, 2 link fixes plus the lecture 6 file names, 1 correction to add, 1 rule point. No
missing questions. No split needed.

## 1. Wrong facts

1. **Post 01, corrections: "The deck's first bullet says Taylor and Maclaurin series came
   in the last lecture".** The frame at R8 00:58:00 shows deck page 3 reading "We
   introduced the Taylor/MacLaurin series, partial derivatives and gradients." It names no
   lecture. The instructor said "in the last class we have talked about the Taylor series"
   (raw 00:57:26), which is true: the 13 Dec class taught it. The words "Lecture 7
   introduced" come from the cleaned transcript's own paraphrase of the slide at 00:59:11,
   not from the deck. Fix: drop this correction. The post simply says the Taylor series
   was taught in lecture 6 and links it.

Everything else checked and correct:

- Mean value theorem example: $x^2$ on $[1, 3]$, chord slope 4, $c = 2$.
- Rolle example: $x^2 - 4x + 3$ on $[1, 3]$, $f(1) = f(3) = 0$, $c = 2$.
- Taylor remainder: $f(b) = \sum_{k=0}^{n-1} \frac{f^{(k)}(a)}{k!}(b - a)^k +
  \frac{f^{(n)}(c)}{n!}(b - a)^n$ as on deck page 11; $n = 1$ is the mean value theorem.
- $e^{0.5}$: $1.625$; remainder between $0.0208$ and $0.0344$; true error $0.0237$.
- Two-variable series, both brackets and the $h, k$ form; the worked example about $(1,
  2)$ ($13$, $6$, $14$, $2$, $2$, $12$, $f_{yyy} = 6$) and its expansion, which checks by
  substituting $u = x - 1$, $v = y - 2$.
- $e^x \cos y$ about $(0, 0)$: $1 + x + \frac{1}{2}(x^2 - y^2)$.
- Completing the square: $f_{xx}Q = (hf_{xx} + kf_{xy})^2 + k^2(f_{xx}f_{yy} - f_{xy}^2)$.
- Example 1: stationary point $(2, -5)$, $H = \begin{bmatrix} 12 & 2 \\ 2 & 0
  \end{bmatrix}$, $A_2 = -4$, saddle.
- Example 2: four points; $A_2 = 72, -72, -72, 72$; minimum $f(1, 2) = 2$, maximum $f(-1,
  -2) = 38$, saddles $f(1, -2) = 34$, $f(-1, 2) = 6$.
- The constant $+20$: the frame at R8 01:43:10 reads "$-12y + 20$", and $f_y = 3y^2 - 12$
  is on the board.
- Deck page numbers (3, 6, 11 of 21) and notebook pages 1 to 6.

## 2. Coverage

No gaps. Walking 00:56:38 to 01:57:15, every stretch of substance is in a post or the
course notes: the course aim (00:56:38), the Taylor recap (00:57:26, 01:02:37), the mean
value theorem (01:05:41 to 01:09:38), Rolle (01:09:38 to 01:11:42), the two conditions and
deck pages 6 and 11 (01:11:42), the one-variable and two-variable series (01:12:46 to
01:19:29), the sign test, the square, the conditions, saddle, Hessian, the three-variable
question and leading minors (01:20:44 to 01:34:38), both examples (01:34:38 to 01:46:39),
the expansion example (01:46:39 to 01:56:01), the close (01:56:01 to 01:57:15). The four
exam remarks are in the course notes.

## 3. Boundaries

The ranges join without holes and each post starts where its topic does. One fix:

1. **Posts 02 and 03 at 01:19:29.** The caption stamped 01:19:29 holds the $h, k$ form of
   the series (post 02) and, at its very end, "So, for maximization and minimization..."
   (post 03). The next caption is 01:20:44. Fix: "post 02 runs to the end of the $h, k$
   form in the 01:19:29 line; post 03 starts with its last sentence (about 01:20:30)". The
   simplest wording: post 02 to 01:20:30, post 03 from 01:20:30.

Left out timestamps are right (00:58:20 to 00:58:55, 00:59:11 to 01:02:30, 01:04:00 to
01:05:40, 01:51:00 to 01:52:26).

## 4. Questions

All present: the student's question at R8 01:31:13 (Hessian with three variables) is kept
in post 03; the unclear exchange at 01:32:14 is answered by the leading-minor heading; the
instructor's own "what if $f(a) = f(b)$?" (01:09:38) leads into Rolle; the doubts call at
01:56:01 is in the course notes. No other `[Q]` lines in the range.

## 5. Corrections

All other listed corrections verified and right: the mean value theorem "derivation"
assumes the theorem; $x^3$ at 0; closed and open intervals; corner, not cusp; "Lecture 18";
the garbled third-order terms and $h, k$ line; $f_x(1, 2)$ said as 5 then 6; $f_{yy}(1, 2)$
captioned "two"; the three zeros named; "Terra series"; "for maximization" over the bowl;
the direction of the argument; "something is fishing"; "SN matrices"; "positive value"
meaning not negative; $-2y$ read then corrected to $-4y$; "$3y^2 - 2$"; the "$A_2$ positive
every time" rule completed. Every `[Note for the writer]` in the range is covered except:

1. **R8 01:37:03:** the captions give the discarded point as $y = \frac{1}{2}$; $1 + 2y = 0$
   gives $-\frac{1}{2}$, as the notebook shows. The post drops the attempt, so this only
   needs a word if the attempt is mentioned. Fix: add it to post 04's corrections in half a
   line.

## 6. Overlaps

1. **With lecture 6:** post 01's Taylor recap ("straight line, parabola, cubic") and post
   02's "one-variable series once more" repeat what `week-06/02-the-taylor-polynomial.md`
   teaches (degree 1 tangent line, degree 2 parabola, degree 3 cubic). The lecture says it
   again, so it belongs in a post, but as a two-line reminder with a link, not taught
   afresh. The map already marks post 01's recap as a reminder; mark post 02's the same
   way. No topic is taught in full in both lectures.
2. **With lecture 7:** the mid-semester notice is in both course notes (R7 02:05:08). Fine
   if meant; otherwise keep it on the week-07 page, where it was said.

## 7. Order and terms

1. **$f_x$ notation** is defined in lecture 6 (`week-06/05-partial-derivatives-and-the-gradient.md`,
   Shared terms row 05: "partial derivative, $f_x$"). Post 02's row claims "$f_x, f_{xx},
   f_{xy}$ notation". Fix: post 02 defines $f_{xx}$, $f_{xy}$ and the mixed partial
   derivative; $f_x$ goes to the reminders.
2. **The Hessian appears in post 02 before post 03 defines it.** Post 02's added heading
   writes the second-order part as $\frac{1}{2}[h\ k]\begin{bmatrix} f_{xx} & f_{xy} \\
   f_{xy} & f_{yy} \end{bmatrix}[h\ k]^\top$. Fix: either leave that matrix unnamed in post
   02 with "post 03 names this matrix", or move the matrix form to post 03's Hessian
   heading. The first keeps post 02's link to lecture 7's quadratic form.
3. **Reminders missing from the table:** chord and tangent (`week-06/01-the-derivative-and-its-rules.md`)
   and Taylor polynomial (`week-06/02-the-taylor-polynomial.md`) are used in post 01. Fix:
   add them to the "linked" row.

## 8. Links

Lecture 6 file names, from the week-06 map, for the links marked "lecture 6 posts in
`week-06/`":

- differentiation, chord, tangent: `week-06/01-the-derivative-and-its-rules.md`
- Taylor polynomial, tangent line, parabola, cubic: `week-06/02-the-taylor-polynomial.md`
- Taylor series and the Maclaurin series: `week-06/03-taylor-series-and-the-maclaurin-series.md`
- partial derivatives, $f_x$, gradient: `week-06/05-partial-derivatives-and-the-gradient.md`

Other link fixes:

1. **Post 03, positive definite and positive eigenvalues:** the map links week 3 post 02
   and week 4 post 03. Week 3 post 02 (`week-03/02-inner-products.md`) defines positive
   definite for inner products, with no $x^\top A x$; week 4 post 03 has no positive
   definite. The post that says "positive definite adds that the eigenvalues are positive"
   and defines $x^\top A x > 0$ is `week-04/05-symmetric-matrices-and-the-spectral-theorem.md`.
   Fix: link week 4 post 05 for the Sylvester and eigenvalue lines; keep week 4 post 01
   for the determinant.
2. **Week-07 post 01** (the quadratic form), linked from posts 02 and 03: the name
   `01-useful-gradient-identities.md` is settled in the week-07 map. Note that the week-07
   check asks that post to link week 4 post 05 too, so both lectures point to the same
   place.

DNN link named in the map: `deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate.md`
exists and mentions differentiable and the loss bowl.

## 9. Rule point

The map has a "Left out" section; the ln skill says a topic map has no "Left out" list. It
holds only the break, a side conversation, caption noise, the file dialog and a dark screen,
so nothing taught is lost. Fix: rename it "Not lecture content" (the same fix as the week-06
and week-07 maps).

## 10. Splits

No change. Post 01 has about 10 minutes of teaching once the pauses are taken out, plus the
added remainder example: enough to stand alone. Post 02 about 15 minutes, post 03 about 15,
post 04 about 12. The map's recommendation to keep 03 and 04 apart is sound: together they
would be about 27 minutes of dense working.
