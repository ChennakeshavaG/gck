# Files compared with the posts: DNN week 5

Compared with posts 01 to 07 as they stood on 2026-12-23.

## Files read

- `module4-linear-nn-classification.pdf`, 100 pages, the same file as week 4's (byte for byte),
  through week 4's `slides.md`. Pages 46 to 99 are this week's.
- `module4_classification_breast_cancer_iris.ipynb`, 15 cells, also the same as week 4's, through
  week 4's `materials.md`.

## Missing

Nothing in the files is a `must`. All four worked numericals are in a post: softmax of
(2.0, 1.0, 0.1) (page 59, post 02), the mini-batch step (pages 73 to 78, post 04), inference on
(1.2, 2.5, 0.8) (page 82, post 05) and the 3 by 3 confusion matrix (page 85, post 06). The
469 updates per epoch (page 67) and the four loss values (page 62) are in posts 04 and 03.

**must, from the past papers, not from a file of this week:** softmax regression in NumPy (post 04
or 07). Posts 04 and 02 have Java, and post 07 has TensorFlow, where the tape hides the gradient.
Both 2025-26 mid-sems ask it as code with blanks or planted errors; `argmin` in place of `argmax`
was one of them.

```python
def softmax(Z):
    Z = Z - np.max(Z, axis=1, keepdims=True)
    E = np.exp(Z)
    return E / np.sum(E, axis=1, keepdims=True)      # each row adds to 1

for epoch in range(epochs):
    Y_hat = softmax(X @ W)                           # (N, K)
    J = -np.mean(np.sum(Y * np.log(Y_hat), axis=1))
    grad = X.T @ (Y_hat - Y) / N                     # (d+1, K), same shape as W
    W = W - eta * grad
pred = np.argmax(softmax(X @ W), axis=1)
```

Check: with post 04's first batch as `X` and `Y`, $J$ is 1.173 and then 1.071.

Small:

- Page 84: recall and F1 average the same way as precision. Post 06 has it. Nothing to add.
- Notebook cells 8 and 14 (plots): not shown in post 07. No need.

## Differs

- Page 75: row 2 of the logits is printed (0.4, 0.2, 0.1). It is (0.4, 0.3, 0.1).
- Page 76: row 2 of softmax is printed (0.387, 0.315, 0.298). It is (0.378, 0.342, 0.280).
- Page 77: a gradient entry is printed $-0.024$; with the deck's own numbers it is $+0.027$, and
  with the right logits 0.018.
- Page 78: the new weights follow from these. The right ones have rows (0.117, $-0.086$, 0.169),
  (0.198, 0.147, $-0.145$), ($-0.047$, 0.195, 0.052). Post 04 has all of this right.
- Page 49 draws three regions meeting in a T. A linear model cannot give an exact T; post 01 says
  why. Right.
- Page 91: "avoid zeros". True once there are hidden layers. For these one-layer models zeros
  work, as posts 04 and 07 say. An exam answer should name the hidden-layer reason.
- Page 92 sends a wrong softmax sum to "use stable softmax" and says shuffling "improves results".
  Post 07 words both more carefully. Right.
- Page 95's MSE has no half. Post 07 says the clean gradient needs the half. Right.
- Page 51 lists five parts under the title "four components". Post 01 puts the activation in the
  model. Right.

## Settled questions

- Precision and recall of class 1: 45/52 = 0.865 and 45/50 = 0.90 (page 86's formulas on page 85's
  table). Post 06 is right; class had them swapped.
- Parameters are $(d + 1) \times K$ (page 54). Post 01 is right.
- The starting weights are page 74's, as post 04 uses them.
- The notebook's bias starts at 0 (cells 5 and 11).
- Speech recognition outputs a phoneme (page 48).
- $\hat{Y} - Y$ is the gradient of the loss, not the loss (pages 61 and 68).

## Still open

- Post 01's four-row data set, from an unclear stretch of the recording. The files do not hold it.
- The cat, dog and tiger counts of post 06 were given in class only.
- Page 71's last line is cut off. It seems to say: start with $B$ = 128 or 256. Post 04 says the
  medium size is the usual start, which agrees.

## Extra practice

- Page 82's input with a full $W$ made up to give its logits would let the reader do step 1 too.
