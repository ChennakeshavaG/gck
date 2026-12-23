# File comparison: Machine Learning, week 3

Checked 2026-12-23. No new file came for this week. The deck was read as its typed copy (`slides.md`), and its topics were matched to the posts by their headings, by search and by reading posts `03`, `06` and `07`.

## Files read

- `slides.pdf`, 95 pages. Linear regression, the cost function, the closed form, gradient descent, scoring, basis functions, bias and variance, regularization. The same file as before. Slides 1 to 28 are split between weeks 3 and 4, 29 to 74 are week 4, and 75 to 92 are used by `week-04/09` and the week 5 posts.
- The week 2 deck, slides 19 to 65, which were taught this week.
- The week 2 notebook, because its topics are taught here. Details are in `week-02/working_folder/file-comparison.md`.

## Missing

From the week 2 notebook and deck, with the full content in the week 2 file:

- **Simple feature scaling (divide by the largest value)**, post `06`. `must`.
- **Binarization (a threshold turns a number into 0 or 1)**, post `07`. `must`, short.
- Row normalization L1 and L2, post `06`. `small`.
- The dummy variable trap: one sentence and a link in post `07`. `small`.
- Effect, hash and target encoding, post `07`. `small`.
- The library calls for scaling and encoding, posts `06` and `07`. `small`.

From this week's deck: nothing. Slides 5 to 18 are covered by posts `09` and `10`, including the sea ice chart, the six tips, the line 0.1462x - 0.8188, and the costs 0, 0.58 and 2.33.

## Differs

- Slide 13 prints a predicted tip of 4.1505 for a bill of 34. The printed line gives 0.1462 x 34 - 0.8188 = 4.152. The gap comes from rounded coefficients.
- Slide 11 has a handwritten label "Variance" on the distance from one tip to the mean. That distance is a residual (a deviation).

## Settled questions

- "Fit the scaler on the training rows only" is supported by the week 6 notebook, which keeps the scaler inside a pipeline so that each round of cross-validation fits it on its own training rows.

## Still open

The other questions on the week page: choices of the writer (99.7%, the naming of stratified samples, the made-up score column) that no file speaks to.

## Extra practice

The scaling exercises in the week 2 file.
