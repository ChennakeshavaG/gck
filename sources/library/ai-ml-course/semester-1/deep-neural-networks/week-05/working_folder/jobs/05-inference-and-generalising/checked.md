# Checked: 05-inference-and-generalising

All numbers recomputed in Python: made-up W and its logits, softmax, the epoch table, distances 4.787 and 2.241, probabilities 0.954 and 0.999994, the second linear model, answers 1 and 5. All right.

- Said the model learns nothing new after epoch 10. Wrong: the class 2 point comes right later. Now: the point is closer to the boundary, so the whole rise comes from the larger weights.
- Said there are usually far more rows than weights, so no weights fit every row. Now conditional: when there are far more rows than weights, usually no set fits exactly.
- Said the rule with two features has the form w1x1 + w2x2. Now "take a rule of the form" (no intercept is a choice).
- Class 1's border after 500 epochs was "a line that rises". Now "a line that bends once and rises".
- Demo: added that it starts at 500, that regions carry their class number, and where the loss and count are.
- Links restored: post 01 #fig-regions, ML week 2 post 05 #fig-overfit.
- Accuracy table made two columns; logit and softmax sums split over more lines (both scrolled sideways).
- Rule above Symbols removed; questions and answers typed as ordinary numbered lists, as in the other posts.

Open: at 320 wide the page check notes near-touching axis zeros in `regions` and `points`, and the x1 label at the edge of `regions`. Figures kept as they were.
