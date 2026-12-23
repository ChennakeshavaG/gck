# Checked: 03-a-zero-count-and-laplace-smoothing

Every number, answer and demo value recomputed with Python: all right. Figures and demo are the same as in the old post.

1. New message: the text said the message's words came from the frequency table. Now: the table was counted from the training emails.
2. Symbols: the comma was not explained. Added: a comma means "and".
3. Zeros in both classes: "a zero for the same word" was too narrow (post 04's zeros are for different words). Now: each class has a zero for some word of the message, not necessarily the same word.
4. Laplace smoothing: "every probability stays above zero" is now "is above zero" (one was 0 before).
5. Caption of `smoothed`: said only the column totals are boxed. Now: all the new totals are boxed.
6. Demo: "the starting message" was never named. Now: one Lunch and four Moneys, at alpha 0.
7. Added one sentence on the animals example in post 02, which has the same fault (posterior exactly 1).
8. The six probabilities were two to a line and scrolled sideways at 320. Now one to a line.

Left open: nothing. `look.cjs` warns that the marks of `fig-bars` are out of proportion. The widths in the code are right (172 times each posterior); the figure is unchanged from the old post.
