# Checked: 03-a-2-3-2-1-network-forward

All numbers recomputed with NumPy; all right in the draft.

Corrections
- `net` caption: did not say what the numbers on the lines and in the boxes are; it does now.
- Bias nodes, right count: "real inputs (including the bias node)" is now "each layer's inputs plus 1 (the bias node)".
- `forward` caption: the sums are under each output, not under each neuron; "rounded to three decimals" added.
- $K$: its values for regression, two classes and many classes added.
- $m$: the remark that week 5 wrote $B$ added.
- $Z = XW$: the link went to the mini-batch post; it is in week 5 post 01.
- General count: the sentence named n_in and n_out while the formula used n_l and n_{l-1}; both now use n_l and n_{l-1}.
- 2,35,146 (Indian grouping) added. "(From week 4.)" put back on question 6.
- "one neuron, none" in the table of tasks is now "one neuron, no activation"; the 0.5 rule names both classes.
- Three tables made two columns, and two long inline formulas put on their own lines: they scrolled at 320.
- Figure `net`: the labels -0.2 (a1 to b2) and -0.3 (b2 to o) moved away from the bias boxes.

Other file changed
- week-08/08-one-by-one-convolution-and-inception.md: the C_in x C_out matrix is the transpose of the column layout's.

Open
- Week 6 post 04 still writes beta for a bias, W with one row per neuron the weights come from, and (l) for the layer, and says "as in that post". Its rewrite must bring it in step.
