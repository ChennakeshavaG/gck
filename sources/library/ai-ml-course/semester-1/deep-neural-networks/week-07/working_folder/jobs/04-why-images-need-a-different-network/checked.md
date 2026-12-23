# Checked: 04-why-images-need-a-different-network

Every number was recomputed. All eight figures and the demo match the old post byte for byte.

## Corrections

1. Pixel reminder: a colour pixel holding three numbers was missing. Added.
2. Digit 8: "brighter cells have higher numbers" is wrong on the light theme. Now: the stronger the tint, the higher the number.
3. Digit 8: "loops of bright cells" now "loops of high numbers"; added that it is a white stroke on black.
4. Object recognition: "probability mass" (never explained) now "probability".
5. `tasks`: the text did not say the scores are made up. Added.
6. `count` caption: now says each tick is 1,000 times the one before, and that the highlighted bar is the whole layer.
7. Overfitting: many parameters "performs badly" on new images; now "can then perform badly".
8. `neighbours` caption said all three pixels are 224 places apart. Only (11, 10) is; (10, 11) is next to (10, 10).
9. `handmade` caption: now says the highlighted boxes are what training changes.
10. Question 6: the link to the parameter rule was missing. Added.
11. Answer 5: the network "reaches" the same accuracy; now "can reach" (single runs differ).
12. Links to post 05 and to week 1's pixel figure: the old post's `#` addresses put back (five links).
13. Shape table was 333 wide in 280 at 320. Now two columns.
14. Answer 6: the two formulas split over two lines, to fit at 320.

## Open

- `image-shape`: at 320 the check reports the letters R, G and B overlapping by 1.5 by 4 px. The figure is unchanged from the old post.
