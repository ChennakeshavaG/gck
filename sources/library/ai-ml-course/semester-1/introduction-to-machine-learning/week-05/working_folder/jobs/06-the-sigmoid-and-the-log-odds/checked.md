# Checked: 06-the-sigmoid-and-the-log-odds

Corrections, draft to post:

1. "a predicted salary can be any positive number" beside a sum that can be negative: now the target is itself a number, and the sum is the prediction.
2. The numbers -14 and 2 "came from fitting two bell curves": post 04 gives the curves, it does not fit them. Now "came from two bell curves of equal spread, one for each class, with both classes equally common" (the condition the numbers need).
3. "What makes them meaningful is proper training": training alone is not enough. Now a model that suits the data and is trained well.
4. 0.881/0.119 = 7.39 was wrong: it is 7.40 (the slip is in notes.md too). 7.389 comes from the unrounded p.
5. "The entry marked 1.000": there are two. Now "entries".
6. Answer 3: 0.731/0.269 is 2.717, not 2.718. Now odds = e^1 = 2.718.
7. Summary bullet on larger weights: now says positive or negative.
8. The `ai` line taken out (added at commit).
9. Too wide at 320: the w table turned round (three columns); g(1) by hand split into two formulas; line 3 of the five-line answer split into two.

Checked and right: the CGPA example z = -14 + 2x against post 04 (boundary at 7, 0.731 at 7.5), every other table and answer (Python), the four figures against their numbers, all links.

Open: nothing.
