# Files compared with the posts: DNN week 2

Compared with posts 01 to 05 as they stood on 2026-12-23. The runs below were recomputed
with a short script.

## Files read

- `slides.pptx`, 7 slides: the board, handwritten, through `slides.md`.
- `edited-dt.pdf`, 52 pages: the prepared module 2 deck, through `materials.md`.
- `module2_perceptron_xor.ipynb`, 5 cells: one perceptron on AND, OR and XOR.

## Missing

1. `must`, post 03 (post 02 may use it for AND). **Weights for a gate from its truth table,
   by inequalities** (pages 27 and 30). The deck's method for "find the parameters": write one
   condition per row, then pick numbers that meet all of them. The posts do this only for XOR,
   to show that it fails. For a rule of 1 when the sum is at least 0:

   | Row | AND needs | OR needs |
   | --- | --- | --- |
   | (0, 0) | $w_0 < 0$ | $w_0 < 0$ |
   | (0, 1) | $w_0 + w_2 < 0$ | $w_0 + w_2 \ge 0$ |
   | (1, 0) | $w_0 + w_1 < 0$ | $w_0 + w_1 \ge 0$ |
   | (1, 1) | $w_0 + w_1 + w_2 \ge 0$ | $w_0 + w_1 + w_2 \ge 0$ |

   Deck's answers: AND $w_0 = -1$, $w_1 = w_2 = 0.75$ (sums $-1, -0.25, -0.25, 0.5$); OR
   $w_0 = -1$, $w_1 = w_2 = 2$ (sums $-1, 1, 1, 3$). Both checked.

2. `must`, post 03. **The perceptron with outputs and targets $-1$ and $+1$, worked**
   (pages 23, 25, 33, 50: $\hat{y} = \operatorname{sign}(\mathbf{w}^\top \mathbf{x})$, 1 when
   the sum is at least 0 and $-1$ otherwise). Post 02 mentions the form in one sentence; no
   post runs it, and a past mid-sem asked one epoch of a bipolar gate. The rule is the same,
   but $t - \hat{y}$ is now $+2$, $-2$ or 0, so each change is $2\eta$ times the input. OR
   with inputs 0 and 1, targets $-1, 1, 1, 1$, $\eta = 1$, start at 0:

   | Epoch, row | sum | $\hat{y}$ | $t$ | $w$, $b$ after |
   | --- | --- | --- | --- | --- |
   | 1, (0, 0) | 0 | 1 | $-1$ | (0, 0), $-2$ |
   | 1, (0, 1) | $-2$ | $-1$ | 1 | (0, 2), 0 |
   | 2, (0, 0) | 0 | 1 | $-1$ | (0, 2), $-2$ |
   | 2, (1, 0) | $-2$ | $-1$ | 1 | (2, 2), 0 |
   | 3, (0, 0) | 0 | 1 | $-1$ | (2, 2), $-2$ |

   Epoch 4 changes nothing (sums $-2, 0, 0, 2$). Every number is twice the 0 and 1 run. Some
   questions also give the inputs as $-1$ and $+1$; then an input of $-1$ does move its weight.

3. `must`, post 03. **The notebook's whole function** (cell 2). The post prints only the loop.
   A code question can blank any line, so show these too: `np.where(z >= 0, 1, 0)` for the
   step, `rng.normal(0, 0.01, size=X.shape[1])` for the start weights, `b = 0.0`, and
   `step(X @ w + b)` with `np.mean(y_hat == y)` for predictions and accuracy.

4. `small`, post 03. Both NOT and OR runs count $z = 0$ as 1, as the deck does. Say once that a
   question which uses "greater than 0" gives other steps, so the rule given must be followed.

5. `small`, post 05 or 03. Notebook cell 4: the boundary is drawn from
   $x_2 = -(w_1 x_1 + b)/w_2$, and as a vertical line at $-b/w_1$ when $w_2 = 0$. Post 02 has
   the formula for $w_2 \ne 0$ only.

## Differs

- Slide 7: updates with a plus sign and an extra $x_j$ after the derivative. Post 03 has the
  minus sign and no extra input, and shows why. The post is right.
- Page 33 prints "if $\hat{y} = t$, update"; the not-equal sign was lost in the PDF. Post is
  right.
- Page 6: scene recognition takes 1 second, and 100 steps. With a switching time of 0.001 s,
  1 second allows 1,000 steps; 100 steps needs 0.1 s, which post 01 uses. Post is right.
- Page 6: about $10^{10}$ neurons. Post 01 gives 86 billion, close to $10^{11}$, and mentions
  the older figure. Post is right.
- Slide 6: threshold 340, with "above 340 gives 1" and nothing said for exactly 340. Post 02
  uses 3,000, as spoken, and covers the equal case.
- Page 13 says an artificial neuron does "digital computation" and is deterministic. Agrees.

## Settled questions

- The perceptron rule against gradient descent: the notebook states in its own comment that
  its rule "is NOT gradient descent". Post 03 agrees.
- The $y$ column of the board's table reads 3, 4, 5 in the typed copy as well. Nothing depends
  on it.

## Still open

- Slide 5's vector (4, 9, 0, 0, ...) next to the point (2, 3): squares are the likely reading,
  and no file confirms it.

## Extra practice

Page 51 sets OR, AND, NOR and NAND by the learning algorithm. OR is worked in post 03 and AND
is a question there. The other two are not run anywhere. With $\eta = 1$, start 0, rows in
table order, targets 0 and 1:

- NOR: 4 updates, stops in epoch 4 at $w = (-1, -1)$, $b = 0$; final sums $0, -1, -1, -2$.
  Updates: (0, 1) gives (0, $-1$), $-1$; (0, 0) gives (0, $-1$), 0; (1, 0) gives
  ($-1$, $-1$), $-1$; (0, 0) gives ($-1$, $-1$), 0.
- NAND: 10 updates over five epochs, stops in epoch 6 at $w = (-2, -1)$, $b = 2$; final sums
  $2, 1, 0, -1$. After each epoch: ($-1$, $-1$), $-1$; ($-2$, $-1$), 0; ($-2$, $-1$), 1;
  ($-2$, $-2$), 1; ($-2$, $-1$), 2.
- AND, the full trace for the answer in post 03: after each epoch (1, 1), 0; (2, 1), $-1$;
  (2, 1), $-2$; (2, 2), $-2$; (2, 1), $-3$; no change in epoch 6. It takes 11 updates where OR
  takes 5.
