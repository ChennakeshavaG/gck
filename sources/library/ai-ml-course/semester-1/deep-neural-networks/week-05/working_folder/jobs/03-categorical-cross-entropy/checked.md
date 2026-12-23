# Corrections to "Categorical cross-entropy: the loss for K classes"

- Front matter: the writer's `ai` line taken out (added at commit).
- The link "binary cross-entropy post" went to week 1's post; now to week 4's.
- "Does this require one-hot labels? Yes": too strong. Now: the step needs only that the two entries add to 1, which one-hot entries always do.
- "The gradient never blows up": true of the slope in the logits only. Now "this slope never blows up".
- $XW$ was not explained; added "the K weighted sums of the inputs, one score per class".
- Binary and categorical table: the conditions "that y = 1" and "adding to 1" put back; words shortened to fit 320.
- Symbols: the row for the double sum was missing; added.
- Six links to other posts now go to the exact section or figure, as the old post did.
- Binary loss formula, four-predictions table (three columns now), and answer 4: too wide at 375 or 320; reshaped, same numbers.
- Figure `curve`: the 0 under the p axis moved 4 units right; it touched the 0 of the loss axis at 320.

Kept as asked: the heading "A landmark: the loss of a blind guess"; no single best W; a loss below log K is no proof of a good model; answer 6 says 1.419 is from the three-decimal probabilities.

All numbers recomputed with Python. Nothing left open.
