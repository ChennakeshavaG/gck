# Checked: 04 The gradient, worked out, and the full algorithm

All numbers recomputed with Python; none was wrong. Figures and code are the same as in the old post.

1. "Two slopes: one for each direction it can change" was wrong (there are endless directions). Now: one for each parameter.
2. "The best direction to step" had no condition. Now: the best direction for a small step.
3. "Exact circles appear only because there is one feature" was too strong (uncorrelated scaled features give them too). Now: the circles are exact here because there is only one feature.
4. Answer 4 said the second slope "is not the gradient at any single point". Now: the two slopes together are not.
5. The demo's maps were called "side by side". Now: one above the other. Dragging along the rate track is mentioned again.
6. Caption of `scale`: added what runs across and up, and the ring costs.
7. Demo: added `touchcancel`, doing the same as `touchend`.
8. Four displayed formulas in three boxes, and one formula in answer 2, were too wide at 320. Split.

Open: nothing.
