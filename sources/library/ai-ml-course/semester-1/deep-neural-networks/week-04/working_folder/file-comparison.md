# Files compared with the posts: DNN week 4

Compared with posts 01 to 06 as they stood on 2026-12-23. Weeks 4 and 5 share the same two files
(checked byte for byte). This file covers deck pages 1 to 45, the binary half, and notebook part A;
week 5's covers the rest.

## Files read

- `module4-linear-nn-classification.pdf`, 100 pages: the deck, through `slides.md`. Pages 1 to 45
  are this week's.
- `module4_classification_breast_cancer_iris.ipynb`, 15 cells: a sigmoid neuron on breast cancer
  data and a softmax layer on Iris, in TensorFlow. Taught in week 5, post 07.

## Missing

Nothing in the files is a `must`. Each definition, formula and algorithm on pages 4 to 45 is in a
post, and both worked numericals are: the four students (pages 31 to 35, post 05) and the eight
predictions with every score at 0.75 (page 43, post 06, question 1).

**must, from the past papers, not from a file of this week:** logistic regression in NumPy (post
05, beside the Java loop). Both 2025-26 mid-sems ask it as code with blanks or planted errors.
Planted errors seen: a missing half of the BCE, a missing `X.T`, a reversed update sign.

```python
def sigmoid(z):
    return 1 / (1 + np.exp(-z))

w = np.zeros(X.shape[1])
for epoch in range(epochs):
    y_hat = sigmoid(X @ w)                                             # (N,)
    J = -np.mean(y * np.log(y_hat) + (1 - y) * np.log(1 - y_hat))
    grad = X.T @ (y_hat - y) / N                                       # (d+1,)
    w = w - eta * grad
pred = (sigmoid(X @ w) >= 0.5).astype(int)
```

Check on the four students with $\eta = 0.5$: $J$ is 0.693, the first update gives
$w = (0, 0.25)$, and then $J$ is 0.625 (post 05, answer 6).

Small:

- Page 38 (post 06): the split into training, validation and test sets, with the validation set for
  tuning settings. Post 06 only says that scores are counted on unseen test rows. One sentence.
- Page 45 (post 05): feature scaling is needed for this neuron too. Week 5, post 07 gives the
  reason (large inputs saturate the sigmoid); one line and a link are enough here.

## Differs

- Page 35 says examples 1 and 2 are "moving toward 0" after two steps. They went from 0.5 to 0.724
  and 0.859. Post 05 says so and explains why. The post is right.
- Pages 23 and 62: the loss "increases exponentially". It is $-\log$, so it grows logarithmically.
  Post 04 is right.
- Page 21: "we cannot use squared error". Post 04 says it can be computed, and why it trains
  badly. The post is more exact.
- Pages 12 and 94 write the sigmoid's range as $[0, 1]$; page 14 writes $(0, 1)$. Post 03 uses
  $(0, 1)$. Right.
- Page 38's split figures (90 to 99, 10 to 15, 1 to 10 percent) cannot add to 100. Do not copy.
- Page 26 writes $\nabla_{\mathbf{w}} \ell = \partial \ell / \partial w_j$, a vector equal to a
  single slope. Post 04 keeps the two apart. Right.
- Page 10's arrows for "> 1" and "< 0" are at odd places. Post 02's own figure is right.

## Settled questions

- The rule on the output: page 20 gives $\hat{y} \ge 0.5$, the same as $w^T x \ge 0$. This settles
  "z ≥ 0.5" as a slip in class.
- Binary classification is the task and logistic regression a model for it: page 12 defines it so.
- SGD for this neuron is for learning (page 16): batch would also do.
- The three-patient step is settled by week 3's docx: 5.0016, 0.0477, 0.1793, as in post 01.

## Still open

- Nothing in the files. The class used a copy of the deck with handwriting on it, not shared.

## Extra practice

- None in the files beyond the two numericals.
