# Checked: 01-one-neuron-for-regression

Corrections to the draft:
- Slope of the step function: read as if the slope were 0 at the jump. Now: 0 on both sides of the jump, no slope at the jump.
- "Shallow requires at least one hidden layer": week 1 says a shallow network has one. Now "has one hidden layer".
- "All in three short steps" covered the sum and the loss too. Now the three steps belong to the slope for each weight.
- Added the straight boundary of the perceptron (opening).
- Added what "no bend" means, and the formula of the objective for one row, under the four-part table.
- Added when the step function gives 1 and when 0.
- Added the pointer to the fitted-line figure where noise is explained.
- Added the units (mm, kg, tonnes) to the caption of the table figure.

Recomputed: 4.5 (both forms), 3.5 and 1.5, the fitted line from the 16 drawn points (1.20, about 2.97 from
rounded pixels, consistent with the 2.96 in the text). Figures are byte for byte the old ones.
Links from other pages use #fig-neuron, #fig-fit, #fig-identity only; all three exist.

Layout only: the two column vectors are now a displayed formula; answers 1 and 2 are split into two
inline pieces so that they wrap on a phone; the table of tasks has two columns (three scrolled at 320).
