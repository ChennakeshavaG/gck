# Files compared with the posts: DNN week 7

Compared with posts 01 to 06 as they stood on 2026-12-23.

## Files read

The week has no deck or notes of its own, only a recording. Its two halves come from other weeks:

- Posts 01 to 03: `week-06/module5-dfnn-numerical.pdf`, through week 6's `materials.md`.
- Posts 04 to 06: `week-08/module6-cnn.pdf`, slides 1 to 37, through week 8's `slides.md`. An earlier
  check, `checks/against-deck.md`, was read. Its two corrections and its main additions are in the
  posts.

Recomputed: the whole 2-3-2 step (loss 0.5603, output errors $-0.3543$ and 0.4950, hidden errors
$-0.0427$, 0 and $-0.3611$, loss after the update 0.5180) and the four-class softmax. The posts are
right.

## Missing

Nothing in the files is a `must`. Week 6's file lists which post works each numerical problem.

**must, from the past papers, not from a file:** the forward and backward pass of a two-layer network
in NumPy, with a ReLU hidden layer. It belongs in post 02, as the code for the network just worked.
Both 2025-26 mid-sems ask it, once with blanks and once with planted errors. Week 6 post 04 has a
loop, but for sigmoid neurons and squared error.

```python
# One example per row. W1 is (inputs, hidden), W2 is (hidden, outputs):
# the transposes of this post's matrices.
Z1 = X @ W1 + b1
A1 = np.maximum(0, Z1)
Z2 = A1 @ W2 + b2
A2 = 1 / (1 + np.exp(-Z2))              # sigmoid

m = X.shape[0]
dZ2 = A2 - Y                            # rule 1: sigmoid with BCE
dW2 = A1.T @ dZ2 / m                    # rule 3
db2 = dZ2.mean(axis=0)
dZ1 = (dZ2 @ W2.T) * (Z1 > 0)           # rule 2, with W2 before its update
dW1 = X.T @ dZ1 / m
db1 = dZ1.mean(axis=0)

W2 -= eta * dW2
b2 -= eta * db2
W1 -= eta * dW1
b1 -= eta * db1
```

Check, with `X = [[1.0, 0.5]]`, `Y = [[1, 0]]` and `eta = 0.1`: `A2` is (0.646, 0.495), `dZ2` is
($-0.354$, 0.495), `dZ1` is ($-0.043$, 0, $-0.361$), and the loss averaged over the two outputs goes
from 0.560 to 0.518. For a softmax output only the line for `A2` changes.

Say beside it: the errors the papers planted were `Z1 >= 0` for `Z1 > 0`, `A2 + Y` for `A2 - Y`, and a
plus sign in the update of `W1`. The rows here are examples, so the products are the other way round
from the post's columns.

Small:

- Slide 21: computing the convolutions in parallel is given as one reason for CNNs. Post 06 has it.
  Nothing to add.

## Differs

- Numerical p 28: one gradient is printed $-0.022$. Unrounded it is $-0.0214$. Post 02 is
  right, and the new weight is the same.
- Numerical p 8 calls hidden neuron 2 dead. It is off for this input only. Post 01 is right.
- Numerical p 58: 0.096 for 0.095, as in week 6's file. Post 03 is right.
- Slide 15's sentence on equivariance describes invariance. Its formula is right, and post 06 uses the
  formula.
- Slides 32, 33, 35 and 36 split the layers into levels in three different ways. Post 06 follows
  slides 35 and 36.
- Slide 18 rounds the ratio to 80,000. It is about 84,000, as in posts 04 and 05.

## Settled questions

- The two swapped rows of the first weight matrix: the numerical deck gives (0.5, 0.2), ($-0.3$, 0.8),
  (0.1, $-0.4$), as in post 01.
- The network has one hidden layer of three neurons.
- The "no CNN deck" doubt of the topic map is closed: slides 1 to 37 cover posts 04 to 06.
- Post 06's network has LeNet's shape and is not LeNet-5, which reads grayscale (slides 34, 148, 149).

## Still open

- The document-word table and the word pair in post 05 come from the class. No file holds them.
- `week-08/index.md` still says week 7's CNN pages "are to be checked" against the deck. That was done
  on 20 December, so the sentence is out of date.

## Extra practice

- Slide 13: a 50 by 50 grayscale image gives 2,500 inputs. Count the weights of a layer of 100 neurons
  on it (250,100 with biases).
