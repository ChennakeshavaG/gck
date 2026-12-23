# Checked: 03-the-matrix-form

Corrections to the draft:
- Front matter: removed the `ai` line (added at commit).
- Short gradient: said it means close to the bottom in cost, whatever the shape. On a very flat bowl the cost can still be some way off. Now: how near, in cost and weights, depends on how flat the bowl is.
- "computes all the columns at once": now "all the slopes at once".
- Why X^T: removed "not just a size fix"; the reason (each feature laid out as a row) stays.
- `gradient` caption: the text counts rows from 0, the figure from 1. The caption now says the figure calls it row 2.
- Step 1: added that the sums of columns e and e.x are the two entries of X^T e.
- NumPy section: now says the rest of the post uses target minus prediction.
- One lowest point: "the sizes" had no owner. Now the houses, with the general condition on the columns of X.
- `walk` caption: added that the rate is large enough for the zigzag, and the right angle at each ring.
- Graph section: x_i explained as the input of example i when there is one feature.
- `graph` caption: added the update written below.
- "earlier Machine Learning post": it is dated later. Now "a Machine Learning post".
- Restored two exact links: `#fig-neuron` and `#how-matrix-times-column-works`.
- Answer 1: the gradient formula was too wide at 320; split into two pieces.

Recomputed with NumPy: every number in the post and answers. The Python block, run from the post,
prints exactly the lines shown. Figures are byte for byte the old ones. Both linked headings and
`#fig-graph` exist.

Open: nothing.
