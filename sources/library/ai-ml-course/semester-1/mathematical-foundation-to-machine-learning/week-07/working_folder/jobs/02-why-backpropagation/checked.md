# Checked: 02-why-backpropagation

All numbers, gradients, the update steps and the multiplication counts (2K - 1 with reuse,
K(K+1)/2 without) were recomputed in Python and match the draft.

Corrections:

1. First example: the reason given was that the root is defined; what matters is that the root in the denominator is not 0. Now "the fraction is always defined".
2. "Branch off" rule: said "the gradient for layer i". theta_i belongs to layer i + 1. Now says so.
3. Said the backpropagation idea appeared earlier for a single neuron. That post only applies the chain rule. Now says that.
4. dL/dx "falls out of the procedure for free": it costs one more carry back, not in the 2K - 1 count. Now says so.
5. Learning rate too large: "the loss jumps up". Now "can jump up".
6. "there are 1 factor multiplication": now "there is 1 multiplication of factors".
7. "every intermediate result is a row": the gradients by A are matrices. Now "the product carried back is always a row".
8. "In the rare case of" few inputs and many outputs: nothing supports "rare". Removed.
9. Wide layers: "gradient ... are" now "gradients ... are"; added that the row e is turned into a column before it is subtracted from b_i.
10. Wide layers, closing sentences: wrongly said these formulas plus the two rules are the three rules, first introduced for one neuron. Now: the same procedure written with e, the slope by each weighted sum, is the three rules; the week 1 post is a shorter account.
11. Three formulas (f'(x), df/dx, dL/df_3) scrolled sideways at 320. Split over more lines.

Open: nothing.
