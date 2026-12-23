# Checked: Regularization, and ridge regression

Wrong or loose, corrected:
- "when lambda is tuned on the two training plants": lambda is not tuned on training rows. Now "What do different values of lambda do".
- "theta_0 is updated with no change": read as if theta_0 stays put. Now its update is the same as with no penalty.
- factor above 1 gives "the weight changes sign every step": only the shrink part flips the sign. Said so.
- training error rises "because" it starts lowest: now also says a stronger penalty gives up more of the fit.
- the effect of the constant factors "shows up when the strength is very large or very small": now points to that section.
- summary "do not reach" zero: now "in general do not reach it".
- summary: overfitting named by large weights only. Now low training error beside high test error, often with large weights.
- noise table: "Best alpha" is now "Best alpha, about".

Missing, added:
- 15 rows against 100; noisy or unrelated features as the cause of overfitting; how to use the degree demo.
- alpha on these pages is the learning rate; the sign of the miss (y minus y hat) in the table.
- training errors at lambda 0, 0.001 and 0.1; the update comes from differentiating this cost.

Layout and code:
- the inline sum for g_1 pushed the page sideways: now a formula of its own.
- figures `two`, `lambda` ("litres") and `zoom` ("flatter, slope 1"): labels moved a few units, nothing else.
- `touchcancel` added to both demos.

Recomputed in Python: both demos' tables, the plant lines and their SSE, Ridge(alpha=2), the two steps, the answers.
Not run again: the noise experiment (0.00002, 0.001, 0.02), taken from file-comparison.md.

Open: nothing.
