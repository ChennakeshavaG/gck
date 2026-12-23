# Checked: 05-random-variables

1. Caption `maps`: did not explain the two filled pairs. Now says (1,2) and (2,1) are different outcomes with different numbers.
2. Caption `notrv`: did not explain the filled outcome. Now says it is the one that breaks the rule.
3. Caption `kinds`: did not explain the points, the stretch or the filled part. Now does, with 160 at probability 0 and 170 to 180 above 0.
4. Count table: had no lead-in and did not say the counts are out of 36. One sentence added.
5. Count table: the lists had no spaces after commas, so they could not wrap at 320. Spaces added.
6. Naive Bayes section: said "we counted the probability of every combination". That post counts how many probabilities are needed. Now says a full table needs a probability for every combination, and these are the joint distribution.
7. Answer 6: allowed any two numbers, then put the bars at 0 and 1. Now a bar at each of the two numbers.

Figures and demo are the same, byte for byte, as in the old post. All counts recomputed.

Left open: nothing. The page check's two figure warnings are false alarms: the bars of `sumgrid` are
exact in the code (the outline adds to the measured size), and the last label of `onecell` passes the
drawing's edge by 1 pixel at 320, with nothing cut off.
