# Checked: 01-from-two-classes-to-many

- Opening: "one output neuron per class, and keep everything else" was false (activation and loss change too). Now: train it with the same loop.
- "If the classes line up, the boundaries are two parallel lines": now "can be". Classes in a row do not force exactly parallel boundaries.
- `tf.one_hot` "converts between the two": it goes one way, class numbers to one-hot rows.
- Side by side: the activation "is what changes most" contradicted "the model box changes most". Reason dropped.
- Lost examples put back: the ImageNet classes and the five news topics, in the text under the task table.
- Side-by-side table: abbreviation CE (never explained) written out; "one neuron", "K neurons", "labels 1 to K", "one example per update" and "Learning algorithm" put back.
- Links put back: week 4's two-class boundary; `#fig-kinds` on the multi-label link.
- Both tables were wider than 320 px: MNIST and ImageNet moved from the task table to the text; "categorical cross-entropy" named in the text under the side-by-side table.

Checked and right: every number by Python; all 8 figures identical to the old version; `#fig-columns`, `#fig-regions`, `#fig-cycle` still exist; every link of the notes is used.

Left as is: the figure script reports two label faults in `regions` (rotated label boxes, and x1 at the edge). In the picture nothing overlaps or is cut off.

- "Small data set" now says it is made up, as the notes ask.

Open: nothing.
