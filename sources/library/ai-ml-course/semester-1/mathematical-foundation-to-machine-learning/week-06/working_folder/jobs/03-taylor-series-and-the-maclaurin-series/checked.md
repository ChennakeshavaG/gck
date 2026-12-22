# Checked: 03-taylor-series-and-the-maclaurin-series

Corrections:

1. Errors at x = 1: said the true value is above, then below, then above. The order was reversed and the sign does not flip at every step. Now: below at n = 1 and 2, above at 3 and 4, below again at 5. The column is also said to be rounded.
2. x = 3: "about 13 terms to reach two correct decimal places" was wrong. Now: T_10 is the first to agree with the true value when both are rounded to two places.
3. Error bound: did not say that T_n is taken about 0, or which derivative M bounds. Now both are stated, also in the symbols table.
4. The bound "is Taylor's theorem". Now it comes from Taylor's theorem.
5. A polynomial "grows without bound": it can go to minus infinity. Now "in size".
6. Slips: "the sign of a term" depends on x too. Now "the sign in front of a term".
7. Recipe "in every case": a pattern does not always show. Now "for each example below".
8. Answer 1: a Taylor series "can be centred at any x_0". Now: any x_0 where f has derivatives of every order.
9. Captions: `split` names solid and dashed boxes, `shrink` names grey and blue bars, `grow` says "thin line" for f, since it is not dark in the dark theme.
10. Width at 320: the derivative table's last column holds only the values, with the arithmetic in a sentence below; three long number lists are plain text so they can wrap. The two arrow chains of derivatives are now words, the sum of the value lists is split into three, and the series in answer 3 is on its own lines. Answer 4 lists its terms instead of one long sum.

All numbers, table values, bar ends, series and answers recomputed with Python: right, except items 1 and 2.

Open: nothing.
