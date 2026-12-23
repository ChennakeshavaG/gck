# Corrections to draft.md

- `ai` line: removed (added at commit).
- Three rules: added that the chain rule done directly for one weight gives the same number (was missing).
- Three rules: the notation differences with week 6 post 04 said w_ij from i to j and layers as (l). Out of date after that post's rewrite, so taken out. d, t, f and "carried error" stay.
- Step 1: "the slopes cancel" now says the sigmoid's slope cancels.
- Step 1: squared error's slope "is also a - y" lost its "also": the slope of BCE at the output is not a - y.
- Step 4: said hidden neuron 2's weights are zero. Now says their gradients are zero.
- Step 5: the update rule is a display formula, not a line of mixed text and maths.
- Four mistakes: `A2 + Y` was said to flip the sign of the error. It changes the size too: now "makes output 1's error 1.646 instead of -0.354. The sign is wrong".
- "Switched off" links to post 01, which defines it, not to week 6 post 05.
- Answers 1 and 3: formulas moved inside their list items.
- Width at 320: update table header "Parameter" is now "Symbol"; formula of answer 3 split over more lines.
- Code: shorter lines in the Java loop and the NumPy code; `dW2` and `dW1` print as grids. The output shown is from a run of the finished post.

# Checked

Every number recomputed. Both programs run from the finished post give the output shown. Two-row and softmax gradient checks repeated: they agree. Figures equal figures.md byte for byte.

# Open

Nothing.
