# Checked: 06-counting-parameters-in-a-cnn

- Opening: 235,146 was given to one layer; now to the whole network of three layers.
- Matrix form: "each row ... belong to one output"; now one row and one bias per output neuron.
- Ten filters: said all three wrong answers drop a term; now two do, the third is a wrong output depth.
- Small CNN: the workings of 1,216 and 15,690 were missing. Added.
- Four-layer CNN: its filters and outputs were only in the table; now named in the text.
- VGG-16: "holds in real networks too" was too wide; now one well-known network.
- That many later networks shrink the fully connected end was missing. Added.
- Three changes: called changes to the input, but one is a change to the layer; now changes to a network.
- Block: "all four layers" is now "the other four"; the workings of 12,012 and 3,612 added; says both side by side readings are in use.
- Answer 10: 100,028 was "one too many"; it is 28 too many.
- Summary: C_in "is 3 only for" the first layer; now "is the image's 3 only for".
- Anchors added to the shape calculator, the five-layer shapes and the slope of softmax.
- Width at 320: seven tables split, narrowed or turned into lists; long sums broken at the equals signs.

Notes and figures.md, before the draft: K is k; layout with closed asides added; Keras and PyTorch counts said to come from the formula.
Post 09: its link to "a deeper CNN" now goes to #where-the-parameters-live.
Every number recomputed with Python. PyTorch and Keras are not installed, so the code was not run.

Open: figures `flat` and `layer` (unchanged): the checker reports "flatten" past the edge of its box, and "64 x 64 x 3" outside the drawing at 320.
