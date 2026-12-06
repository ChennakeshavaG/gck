# Week 3 handwritten notebook, typed out

Mathematical Foundations for Machine Learning, semester 1, week 3. The lecturer's notebook,
15 pages, typed from the page images in `notes/` (`slide-01.png` to `slide-15.png`, taken
from `notes.pdf`).

The notebook is headed "Lecture 03" and dated 21/11/26. The session on 2026-11-21 spent its
first 90 minutes finishing the lecture 2 slides (subspaces, linear independence, basis,
dimension) without writing in this notebook. The notebook starts at about 01:31 in the
transcript, when the lecturer opens the lecture 3 notes (analytic geometry): norms, the dot
product, symmetric and positive definite matrices, and the Cauchy-Schwarz inequality. The
last lines of page 3, a heading "Metric Space" and the date 22/11/26, open the next day's
session. The week 4 transcript shows the lecturer wrote below it on 22 Nov (metric spaces,
angles, orthogonal matrices, Gram-Schmidt), but this copy of the PDF was saved on 21 Nov
and does not hold those pages.

| Page | What is on it | Lecture |
| --- | --- | --- |
| 1 | $p$-norm, $L_1$ and $L_2$ norms, dot product, start of symmetric and PSD matrices (coordinates of $(2, 1)$) | Lecture 3, 2026-11-21 |
| 2 | Coordinates of $(2, 1)$ in a new basis, a symmetric matrix, the positive definite test, start of the Cauchy-Schwarz proof | Lecture 3, 2026-11-21 |
| 3 | End of the Cauchy-Schwarz proof; heading "Metric Space" dated 22/11/26 | Lecture 3, 2026-11-21; the heading and date, lecture 4, 2026-11-22 |
| 4 to 15 | Blank | |

Inks: page 1 starts in green and changes to red at "Dot product"; page 2 is all red; page 3
is red for its first two lines, then black. Colour is noted below only where it marks
something.

## Page 1

Top right, underlined: "Lecture 03", and the date "21/11/26" in a box drawn as a table with
three cells.

Top left, a few letters crossed out [unclear: "Pa" or "Ra"], then:

$$\bar{x} = (x_1, x_2, \dots x_n)$$

and under it the same vector as a column:

$$\begin{bmatrix} x_1 \\ \vdots \\ x_n \end{bmatrix}$$

The $p$-norm:

$$\|\bar{x}\|_p = \left[ (x_1)^p + (x_2)^p + \dots (x_n)^p \right]^{1/p}$$

[check: the general formula needs absolute values, $|x_1|^p + |x_2|^p + \dots + |x_n|^p$,
or an odd $p$ would allow negative terms. The two cases below do use absolute values. A
"+" is also missing before $(x_n)^p$.]

$p = 1$:

$$\|x\|_1 = \left[ |x_1|^1 + |x_2|^1 + \dots + |x_n|^1 \right]^{1/1}$$

$$= |x_1| + |x_2| + \dots + |x_n|$$

(A short scribbled-out word sits to the left of this line.)

$p = 2$, with a brace on the left grouping the labels "Euclidean Norm" and "$L_2$-norm"
(the labels double underlined):

$$\|x\|_2 = \left( |x_1|^2 + |x_2|^2 + \dots + |x_n|^2 \right)^{1/2}$$

($\|x\|_2$ double underlined.)

$$= \sqrt{x_1^2 + x_2^2 + \dots + x_n^2}$$

The same thing seen as a distance from the origin:

$$O = (0, 0, \dots 0), \qquad \bar{x} = (x_1, x_2, \dots, x_n)$$

$$\sqrt{(x_1 - 0)^2 + (x_2 - 0)^2 + \dots + (x_n - 0)^2}$$

A green horizontal line across the page. From here on, red.

**Dot product:** (underlined) $\quad x^T y$

$$x = [x_1, x_2, \dots x_n]^T \qquad y = [y_1, y_2, \dots y_n]^T$$

($y$ is opened with a curly brace and closed with a square bracket.)

$$x^T y = [x_1, x_2, \dots x_n] \begin{bmatrix} y_1 \\ y_2 \\ \vdots \\ y_n \end{bmatrix}$$

$$= x_1 y_1 + x_2 y_2 + \dots + x_n y_n$$

$$= \sum_{i=1}^{n} x_i y_i$$

A red horizontal line across the page.

**Symmetric, PSD matrices:** (underlined)

[check: "PSD" usually stands for positive semi-definite ($x^T A x \geq 0$). What the
lecturer defines on page 2 is positive definite ($x^T A x > 0$), and the transcript says
"positive definite".]

A point and its coordinates in the standard basis, written in small pieces across the
width:

- Far left: $(a, b)$, with $(2, 1)$ written above it. Two small arrows run down from it,
  one to the left and one to the right, towards a circled $(2, 1)$ below (a small scribble
  to the left of the circle, and a double underline in it).
- $\begin{bmatrix} a \\ b \end{bmatrix}$, ticked, double underlined: the point written as a
  column.
- $\left\{ \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 1 \end{bmatrix} \right\}$,
  double underlined: the standard basis.
- $2 \begin{bmatrix} 1 \\ 0 \end{bmatrix} + 1 \begin{bmatrix} 0 \\ 1 \end{bmatrix}$,
  underlined, with the 2 and the 1 each circled [unclear: the 2 appears written over an
  $a$ and the 1 over a $b$]. To its right, $(2, 1)$, underlined.

Below, a new basis, underlined:

$$\left\{ \begin{bmatrix} 1 \\ 1 \end{bmatrix}, \begin{bmatrix} 1 \\ -1 \end{bmatrix} \right\}$$

and along the bottom of the page:

$$(2, 1) \; \begin{bmatrix} 2 \\ 1 \end{bmatrix} \qquad \lambda_1 \begin{bmatrix} 1 \\ 1 \end{bmatrix} + \lambda_2 \begin{bmatrix} 1 \\ -1 \end{bmatrix} = \begin{bmatrix} \lambda_1 + \lambda_2 \\ \lambda_1 - \lambda_2 \end{bmatrix}$$

(the 1 in $(2, 1)$ underlined; the 1 in the column has a mark under it.) Continued on
page 2.

## Page 2

All in red. Solving for the coordinates of $(2, 1)$ in the basis from page 1:

$$\lambda_1 + \lambda_2 = 2$$
$$\lambda_1 - \lambda_2 = +1$$

A vertical stroke runs down through the $\lambda_2$ terms (they cancel when the two lines
are added), and a line is drawn under the pair.

$$2\lambda_1 = 3$$
$$\lambda_1 = 3/2$$ (underlined)

To the right: $\lambda_2 = 2 - 3/2 = 1/2$.

$$\therefore \; \begin{bmatrix} 2 \\ 1 \end{bmatrix} = \frac{3}{2} \begin{bmatrix} 1 \\ 1 \end{bmatrix} + \frac{1}{2} \begin{bmatrix} 1 \\ -1 \end{bmatrix}$$

(A "$(2, 1)$" before the column is crossed out; the $\tfrac{3}{2}$ is double underlined.)

Check: $\tfrac{3}{2} + \tfrac{1}{2} = 2$ and $\tfrac{3}{2} - \tfrac{1}{2} = 1$. Correct.

A curved stroke leads down from the $\tfrac{3}{2}$ to:

$$\left( \frac{3}{2}, \frac{1}{2} \right) \text{ coordinates of } (2, 1) \text{ w.r.t } \left\{ \begin{bmatrix} 1 \\ 1 \end{bmatrix}, \begin{bmatrix} 1 \\ -1 \end{bmatrix} \right\}$$

($\left( \tfrac{3}{2}, \tfrac{1}{2} \right)$ double underlined; the basis underlined.)

**Symmetric** (underlined)

$$A = \begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix} \qquad A^T = \begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix} = A$$

$A$ is symmetric (underlined). The columns of $A$ are the two basis vectors.

**Positive Definite** (underlined)

$$\bar{a}^T A a > 0$$

Top right, underlined: $x^T A x > 0$ [unclear: the 0 has a hook on it and may be
"0?"]. Below it, underlined: "$A$ - PSD".

A circled "$A$" in the left margin.

$$a = [a_1, a_2]^T$$

$$[a_1, a_2] \begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix} \begin{bmatrix} a_1 \\ a_2 \end{bmatrix}$$

$$= [a_1, a_2] \begin{bmatrix} a_1 + a_2 \\ a_1 - a_2 \end{bmatrix}$$

(Short horizontal dashes sit to the right of these two lines and of the line after next.)

$$a_1 (a_1 + a_2) + a_2 (a_1 - a_2)$$

[unclear: the second subscript in $(a_1 + a_2)$ looks like a 3; read as $a_2$.]

$$= a_1^2 + a_1 a_2 + a_1 a_2 - a_2^2$$

$$= a_1^2 + 2 a_1 a_2 + a_2^2 - 2 a_2^2$$

$$= (a_1 + a_2)^2 - 2 a_2^2 > 0$$

(A small mark above the $>$ [unclear: possibly a question mark]; the line is double
underlined.)

[check: the algebra is right, but $(a_1 + a_2)^2 - 2a_2^2$ is not always positive. For
$a = (0, 1)$ it is $1 - 2 = -1$; directly, $a^T A a = a_1^2 + 2a_1a_2 - a_2^2 = -1$. So
$A = \begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$ is symmetric but not positive definite
(its determinant is $-2$, so one eigenvalue is negative). In the transcript the lecturer
pauses here ("somewhere it is...") and then works the slides' example
$A = \begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}$, for which
$a^T A a = (a_1 + a_2)^2 + a_1^2 + 2a_2^2 > 0$ for every non-zero $a$; that example is not
written in the notebook.]

A red horizontal line across the page.

**Cauchy-Schwarz Inequality:** (underlined)

$$u, v, \qquad u - \alpha v$$ (each underlined)

To the right, double underlined: $\|a\|^2 = a^T a$.

$$\text{length of } u - \alpha v = \|u - \alpha v\| \geq 0$$

(ticked)

$$\|u - \alpha v\|^2 = (u - \alpha v)^T (u - \alpha v)$$

$$= (u^T - \alpha v^T)(u - \alpha v)$$

$$= u^T u - \alpha u^T v - \alpha v^T u + \alpha^2 v^T v \geq 0$$

(the second minus sign underlined.)

$$\alpha = \frac{u^T v}{\|v\|^2}$$

Continued on page 3.

## Page 3

In red, substituting $\alpha$:

$$\Rightarrow \|u - \alpha v\|^2 = \|u\|^2 - \frac{u^T v}{\|v\|^2} u^T v - \frac{u^T v}{\|v\|^2} v^T u + \left( \frac{u^T v}{\|v\|^2} \right)^2 \|v\|^2 \geq 0$$

(a crossed-out mark before the last $\|v\|^2$.)

$$\Rightarrow \|u\|^2 - \frac{(u^T v)^2}{\|v\|^2} - \frac{(u^T v)(v^T u)}{\|v\|^2} + \frac{(u^T v)^2}{\|v\|^2} \geq 0$$

In black: the first fraction, $\frac{(u^T v)^2}{\|v\|^2}$, and the last one are each struck
through with a long stroke ending in an arrow; one arrow points to a small "0", the other
to a small circle (they cancel).

From here on, black:

$$\Rightarrow \|u\|^2 - \frac{(u^T v)(v^T u)}{\|v\|^2} \geq 0$$

(a crossed-out mark after $\|u\|^2$; the fraction bar is drawn over twice.)

$$\Rightarrow \|u\|^2 \|v\|^2 - (u^T v)(u^T v)^T \geq 0$$

($(u^T v)^T$ underlined: it replaces $v^T u$.)

[check: multiplying through by $\|v\|^2$ needs $v \neq 0$, which is also needed to define
$\alpha$. When $v = 0$ both sides of the final inequality are 0, so it still holds. The
page does not say this.]

$$\|u\|^2 \|v\|^2 - |u^T v|^2 \geq 0$$

$$|u^T v|^2 \leq \|u\|^2 \|v\|^2$$

$$\Rightarrow |u^T v| \leq \|u\| \|v\|$$

(the $u$ in $u^T v$ underlined.) To the left, in an oval: $a^T b = \langle a, b \rangle$,
with an arrow to this line.

Boxed, with a line under the box:

$$|\langle u, v \rangle| \leq \|u\| \|v\|$$

Two notes on the right, separated from the proof by a vertical line:

- In a box: $(ab)^T = b^T a^T$, and under it $a^T b = (b^T a)^T$. (The transcript has a
  student asking why $v^T u$ became $(u^T v)^T$; this is the answer.)
- $a - b \geq 0$, $a \geq b$, $b \leq a$: how the step from "$\dots \geq 0$" to "$\leq$" is
  made.

A horizontal line across the page. Then, the start of the next session:

Right: the date "22/11/26".

Left, underlined: **Metric Space**

Nothing is written under it. The rest of the page is empty.

## Page 4

Blank.

## Page 5

Blank.

## Page 6

Blank.

## Page 7

Blank.

## Page 8

Blank.

## Page 9

Blank.

## Page 10

Blank.

## Page 11

Blank.

## Page 12

Blank.

## Page 13

Blank.

## Page 14

Blank.

## Page 15

Blank.
