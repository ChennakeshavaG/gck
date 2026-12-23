# Checked: 06-judging-a-model-and-the-workflow

## Corrections

1. Random forest: "combined by a vote" was true for classes only. Now adds: an average, when the answer is a number.
2. Small tables: "the order changes" was stated as a fact. Now "on one data set the order can change".
3. "Any of the measures discussed later" could replace accuracy on the axis: too loose. Now names recall, precision and F1.
4. `random_state`: without it the scores "change from run to run". Now "can change".
5. Test set used for choosing: its score "overstates". Now "tends to overstate".
6. Caption `readable`: added what the arrow in the forest carries.
7. Caption `tradeoff`: added that the random forest comes closest to the corner.
8. Caption `wolves`: the last row's result was missing. Now says the model calls the husky on snow a wolf.
9. Caption `line`: added that the cars are not the four in the table.
10. Car price table: "split" now says into training and test sets.
11. Tools table: put back what dimensionality reduction means, "tools for choosing between models", and "then Facebook". Language moved into the first column, because three columns scrolled at 320.
12. Table of k: first column is now headed k and holds only the number, because it scrolled at 320.

## Checked

- The code, run from the finished post: output identical to the printed block (k = 7, validation 0.967, test 0.933).
- All eight figures are byte for byte the old ones. All other numbers recomputed.
- Wolves and huskies: confirmed. Ribeiro, Singh and Guestrin, "Why Should I Trust You?", KDD 2016, section 6.4 (https://ar5iv.labs.arxiv.org/html/1602.04938).
  20 training images chosen by hand: every wolf had snow behind it, no husky did. The classifier was bad on purpose, to see
  whether people would notice. It called a husky on snow a wolf, and the explanation showed the snow.
- No page links to a heading of this post.

## Open

Nothing.
