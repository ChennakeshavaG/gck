# Checked: corrections to draft.md

1. "The batch rule adds the error over all rows": now adds error times input.
2. Several inputs: "its own input x_j in place of x_i" mixed up the example index; now "its own input beside the error".
3. Hidden step neuron: "no layer behind it can learn"; now neither it nor any layer before it can learn.
4. "The rest of this post is a Jupyter notebook ... printing": now "follows" one, "showing" its output.
5. "Each of the other six steps is one or two lines of code": false (scaling takes six), removed.
6. Safe rate "about 1 / mean of x^2": it is exactly that, "about" removed.
7. Printed losses: now introduced as the losses saved in the notebook.
8. NumPy loop from w = 0.0128: "within 0.000001" is false for the rounded weight (epoch 1 gives 1.020193, not 1.020252); now "rounded" and "within 0.0001". The notes have the same slip.
9. The 229 horsepower car (14 against 8 MPG) was told as part of the program's plot; it belongs to the made-up cars of the figure, and now says so.
10. The demo's predictions were answered in the same sentence; now the reader predicts and the answers stay below the demo. MSE about 0.63 at rate 0.001 added.
11. Demo at rate 1: MSE stuck "at about 1", now "at 1".
12. Caption of `rules`: "side by side", the boxes are one above the other. Caption of `loss`: the rings are named.
13. Epoch table headers: "Rows read", "Updates" now "Rows per update", "Updates per epoch".
14. Comparison table: shorter cells, so it does not scroll at 320.
15. Figure `outputs`: "slope 1" moved 6 units down, off the letter z. Figure `fit`: drawing 4 units taller, so "horsepower" is not cut.

Run: the NumPy code from the finished post, on synthetic data with the notebook's r. Not run: TensorFlow, the real car data.
