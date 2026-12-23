# Checked: 09-bias-variance-and-overfitting

Put right in `notes.md` and `figures.md` before the second writer run:
- typical distance of the degree 5 curve at 100 houses: was 0.8 (a coarse grid), is 0.7. Figure `more`, its aria-label and the text
- bias and typical miss of the line over sizes 1 to 6: were 4.2 and 5.5, are 4.1 and 5.4
- placement added: small errors, problem, change table early; two closed "Deeper" notes; the second meanings of "learning curve" and "early stopping" said once

Corrected in the post (`draft.md` is as the writer left it):
- "the higher the degree, the more bends": now "the more bends it can have"
- lookup table "unreliable for any key in between": now "any other key"
- "a mean of squared errors": now "(or half of it)", since the cost has 1/2n
- trade-off, "the two together are smallest": now "bias squared and variance together"
- decomposition: "expected error squared" is now "miss squared"; the noise term is said to be the mean squared noise
- bias and spread "over those inputs": now over the whole range from 1 to 6
- degree 300 "on this data" (six houses): now "fitted to quadratic data"
- "larger weights always lower the log loss": now scaling all the weights up by the same factor
- demo: `touchcancel` added
- widths at 320: house table, errors table, bias table, models table and changes table made narrower; one formula split

Recomputed: every error, the degree table, the refit with a seventh house, the doubled and cheaper-town sets, gradient descent (194, 2,000, 100,000), learning curves, the noisy wave, distances in `resample` and `more`, answer 5.

Open: nothing. The page check says three labels in `more` and `learning` pass the edge of the drawing by a few pixels; they are not cut off in the pictures (as in the old post).
