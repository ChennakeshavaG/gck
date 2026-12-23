# Files compared with the posts: MFML week 6

Compared with posts 01 to 07 as they stood on 2026-12-23. A typed copy is in `notes.md`.

## Files read

- `notes.pdf`, 15 pages: 1 and 2 written, 3 to 15 blank. Page 1: the derivative as a limit and the
  proof of the power rule. Page 2: the result, and four derivatives.

## Missing

Nothing from the file. Post 01 has the limit, the chord and tangent picture, the $a^n - b^n$
pattern, the same proof, and all four derivatives ($\cos x$, $5x^4$, $-2/x^3$,
$\tfrac{1}{2\sqrt x}$).

Three `small` gaps come from the reading sheet, not from this file or the expectations list:

1. `small`, post 05, after "Which way is uphill?". **The directional derivative** (Thomas 14.5).
   The post has the dot product and the steepest slope, but not the name or the formula. For a
   unit vector $u$, where the tangent plane exists: $D_u f = \nabla f \cdot u$, the slope of $f$ in
   the direction $u$. Divide the direction by its length first. The largest value is
   $\|\nabla f\|$, along the gradient; the smallest is $-\|\nabla f\|$. Example: $f = x^2 + 2y^2$ at
   $(1, 1)$, $\nabla f = [2, 4]$, direction $(3, 4)$, so $u = (0.6, 0.8)$ and $D_u f = 1.2 + 3.2 =
   4.4$, just under the largest, $\sqrt{20} \approx 4.47$.

2. `small`, post 07 or week 7 post 01. **The gradient by a matrix, when the output is a vector**
   (Deisenroth 5.4). Post 07 says it is not covered. Week 7 post 01 has only the case with one
   number out, $\mathbf{a}^\top X \mathbf{b}$. For $f = A\mathbf{x}$, $A$ being $m \times n$:
   $\frac{\partial f_i}{\partial A_{kl}} = x_l$ if $i = k$, and 0 otherwise. There are
   $m \times (m \times n)$ numbers, a block with three indices, called a tensor.

3. `small`, post 05. **The word linearization for two variables** (Thomas 14.6, listed after the
   lecture 8 topics). The post has the formula as the tangent plane, $3 + 2(x - 1) + 4(y - 1)$.
   One sentence can say that it is also called the linearization of $f$ at the point.

## Differs

- Page 2 uses the rule for $-2$ and $\tfrac12$, though the proof covers $n = 1, 2, 3, \dots$. The
  results are right. Post 01 says that those cases need another proof.

No wrong number or false statement was found in posts 01 to 07.

## Settled questions

- `index.md` says the notebook pages are not in the sources. The pages of 6 December are now. The
  pages of 13 December, the slides, the formula sheet and the file on gradients of matrices are
  still missing.

## Still open

- The three demos, the two walls picture on post 04, and "or becomes plus" on post 06. The file
  does not touch them. Suggested: keep both sentences. Each is short, and the second is corrected.

## Extra practice

- None in the file.
