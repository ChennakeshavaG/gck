# File comparison: Machine Learning, week 4 (with the webinar)

Checked 2026-12-23. No new file came for this week. The deck is `week-03/slides.pdf`, read as its typed copy. Its slides were matched to the posts by their headings, their questions and by search. The twelve posts were not all read in full.

## Files read

- `week-03/slides.pdf`, slides 19 to 79, 95 pages in all. The lowest point, the closed form, gradient descent, its three kinds, scoring, basis functions, bias and variance.
- `week-05/lab/`, for its part on overfitting.

## Missing

No `must` item. Each slide has a home:

| Slides | Topic | Post |
| --- | --- | --- |
| 19 to 21 | maxima, minima, convex cost, contours | `01` |
| 22 to 32 | vectors, matrices, closed form, pseudo inverse | `02`, `11` |
| 33 to 48 | gradient descent, learning rate, when to stop | `03` |
| 49 to 52 | the derivative, simultaneous update, scaling | `04`, `12` |
| 53 to 57 | one iteration by hand, three patients | `05` |
| 58 to 64 | closed form against gradient descent, three kinds | `06` |
| 65 to 67 | MAE, MSE, RMSE, R-squared | `07` |
| 68 to 72 | polynomial, Gaussian and sigmoid basis functions | `08` |
| 73 to 79 | bias, variance, more data, simpler model, early stopping | `09` |

`small`: the week 5 notebook gives numbers for "more data cures overfitting" that post `09` could quote. A degree 15 polynomial with no penalty has a test RMSE of 0.99 with 20 points, 0.30 with 30, 0.28 with 40 and 0.25 with 60. The noise itself is 0.25, so 60 points are enough here.

The webinar posts are numbered 01 and 03 to 06. Post `02` (gradient descent in code) is planned and not written. No new file changes its plan.

## Differs

The posts are right in both cases.

- Slide 58 says the closed form is slow when n is large, because the inverse takes about n cubed steps. The matrix being inverted has d + 1 rows, where d is the number of features, so the inverse takes about d cubed steps. Many features make it slow. Posts `02` and `06` say this. A reader who meets n cubed on the slide would be helped by one sentence.
- Slide 56 writes 0.68 x 80 in the last line. The error is 0.63. The printed answer 0.1793 is right for 0.63.

## Settled questions

The week page lists none.

## Still open

`unlinked.md` lists links waiting for week 5 posts `05` and `06` and for webinar post `02`.

## Extra practice

- A learning curve question like slide 77: two charts of RMSE against training size, one for a simple model and one for a complex model. Say which is which, and which gains from more data.
