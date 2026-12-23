# Checked: 06-scoring-a-multi-class-model

All numbers recomputed. The figures are the same, byte for byte, as in the old post.

## Corrections

1. Top-K "only makes sense with many classes": now "is most useful when there are many classes" (the post itself uses it with three).
2. The post did not say its numbers are made up: now said at the start, and again at the film reviews and the chest scans.
3. Film shop example: "every buyer who rated below good" is now "every buyer whose review the model puts below good", and the 30 are the "fair" reviews called good (5 more were called excellent).
4. "about half" of 110 mistakes: now "exactly half" (55).
5. Weighted average "gives a weight proportional to the share": now multiplies by the share, then adds.
6. Equal logits "when all weights are zero": now "all weights and biases".
7. $7/950 = 0.7\%$ and $58/950 = 6.1\%$: now "about".
8. The fractions behind TB recall and precision were missing: added in one sentence.
9. TP, FP and FN are back in the per-class table, as in the old post.
10. Links go to the exact section again: F1, which mistake costs more, thresholds, the loss of a blind guess.
11. A comma was missing in the caption of `overview`.
12. Questions and answers are numbered lists, as in the week's other posts. The rule before "Next" is gone and the line now ends "What to remember".
13. For 320 wide: the per-class table is turned, one column per class, with P and R as labels; three formulas are split over lines; the macro precision sum in answer 1 is in words.

## Other pages

The heading "Top-K accuracy" is kept, so the links from week 8 posts 08 and 09 work. No other file changed.

## Open

Nothing.
