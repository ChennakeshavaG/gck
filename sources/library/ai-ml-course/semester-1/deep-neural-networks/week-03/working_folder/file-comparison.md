# Files compared with the posts: DNN week 3

Compared with posts 01 to 06 as they stood on 2026-12-23.

## Files read

- `slides.pptx`, 10 slides: the board, handwritten, through `slides.md`.
- `module3-linear-nn-regression.pdf`, 46 pages: the prepared deck, through `materials.md`.
- `lr-solution-gradient-descent.docx`: one batch step on three patients with two features.
- `module3_auto_mpg_regression.ipynb`, 9 cells: one neuron trained in TensorFlow.

## Missing

**must, from the past papers, not from a file of this week:** the batch loop in NumPy (post 03 or
05). Both 2025-26 mid-sems give linear regression with batch gradient descent as code with blanks
or planted errors, and the marks sit on `X.T`, the $\frac{1}{N}$ and the update sign. Post 05's
NumPy loop is for one feature, so it has no `X.T`, and post 03's loop is Java. The code, with
three houses as the check (cost 7.5, then 1.510):

```python
w = np.zeros(X.shape[1])
for epoch in range(epochs):
    y_hat = X @ w                      # (N,)
    J = np.mean((y_hat - y) ** 2) / 2
    grad = X.T @ (y_hat - y) / N       # (d+1,), same shape as w
    w = w - eta * grad
```

Nothing in the files themselves is a `must`. Every definition, derivation, formula, algorithm and worked numerical is
taught: the chain rule steps, the one-point step (4.5 to 1.125), the three-house step in matrix
form (7.5 to 1.51), the five-row design matrix, the four scores, both scalings, the four
stopping rules and the debugging table. The three-patient problem is worked in week 4, post 01.

Small:

- Page 18 (post 04): squared error is the "maximum likelihood" loss under Gaussian noise. The
  post says it in plain words without the term. Add the term once, since a question may use it.
- Page 24 and slide 7: already drawn. Nothing to add.
- Page 40 (post 06): feature selection is "remove irrelevant or redundant features". The post
  has the idea in half a sentence, without the name.
- Notebook cell 3 (post 05): `na_values="?"` is why missing horsepower values are found, and
  `dropna()` removes those rows. One line at most.

## Differs

- Slide 9 writes batch gradient descent without $\frac{1}{N}$. Post 05 has it and explains that
  a fixed factor can be folded into the rate. The post is right.
- Page 27 writes the predictions as the row $\mathbf{w}^T \mathbf{X}^T$ while naming them
  $\mathbf{X}\mathbf{w}$. Post 03 uses the column and says why. Right.
- Page 40: large starting weights "can cause divergence". Post 06 says they cannot for one
  linear neuron, because each step multiplies the gap by the same factor. The post is right.
  Overflow from very large numbers is still possible, as the deck says.
- Page 41: "loss oscillating" from too large a rate. Post 06 keeps the row and adds that batch
  descent on one linear neuron does not show it. Right; the deck's answer is the one a question
  would want.
- Page 33 calls the plain mean of squares $J_{train}$, while page 17 uses $J$ with the half.
  Post 06 names the scores MSE. Right.
- The notebook's loss has no half, so its gradient is doubled. Post 05 says so.
- The docx prints $w_0 = 5.00$ before 5.0016. Rechecked: predictions 1.55, 1.85, 1.10; errors
  $-0.26, 0.63, -0.61$; gradient $-0.08, -3.883, -10.467$; new weights 5.0016, 0.0477, 0.1793.

## Settled questions

- Sign of the error: the deck and the docx write $\hat{y} - y$ with a minus in the update; the
  board writes $y - \hat{y}$ with a plus. Both give the same step, as post 02 shows.
- Direction of the notebook: horsepower in, MPG out (cell 4). Post 05 is right.
- The flat loss at 0.388 is convergence. The saved output is 0.387881 from epoch 80 to 200.

## Still open

- Slide 8's three-row table is a reading of partly unreadable ink. No other file repeats it. Its
  sums (18 and 22) agree with it.
- The week page's course note says the exam has no coding. The two newest past mid-sems do have
  NumPy parts (`past-papers/working_folder/recurring-topics.md`). The note should say so.

## Extra practice

- Finish slide 10: all five values are scaled in post 06 already (0, 0.398, 1, 0.016, 0.096).
