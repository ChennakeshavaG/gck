# Corrections to the draft

1. Opening: the 2-3-2-1 network was "from the previous weeks"; now "from earlier this week".
2. Depth and width: how each adds capacity was missing; two sentences added, and "edges, shapes, objects" in the table.
3. Figure `levels`, caption: "bottom-level features" is now "low-level features".
4. Output layer table: regression had "1 neuron"; now "one neuron per value, identity (none)".
5. Rule 2: the neuron's own slope was left out; added.
6. Equal starting weights: the condition was garbled ("equal across all layers"); now: in every layer, all the weights are equal to one another, and so are all the biases.
7. Zero start with ReLU or tanh: dropped a misplaced aside on ReLU's slope at 0. The result does not depend on it.
8. Settings table: the settings are named beside their symbols; the smaller-batch side is added.
9. Figure `curves`, caption: says the curves are made up.
10. Early stopping code: says the four functions stand for the reader's own.
11. Diagnosis table: "mini-batches" is now "mini-batches instead of single examples".
12. To remember: too much depth or width "risks overfitting" (it said "means"); the one-hidden-layer bullet names the suitable activation.
13. Answer 6: the funnel is judged on the hidden layers, 64 > 32, without the output.
14. Figure `budget`, caption: networks written in brackets, as in the text.
15. Three tables were wider than a 320 screen: deeper against wider and diagnosis are now two columns; "Parameter count" heads the third, whose last row says "no hidden layer".
16. Six links point at their sections again, as in the old post.

All numbers recomputed with Python: no number was wrong.
