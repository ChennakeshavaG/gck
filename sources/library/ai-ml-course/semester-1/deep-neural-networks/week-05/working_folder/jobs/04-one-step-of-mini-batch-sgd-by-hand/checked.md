# Corrections to the draft

1. `ai` line removed (added at commit).
2. Heading put back to "Mini-batch, iterations and epochs": week 6 links to it.
3. Data table: separator row had 3 cells for 4 columns, so it was not a table. Fixed.
4. Iris code link went to week 3; now goes to week 5 post 7.
5. Links to "Starting weights" and "When to stop" in week 3 point at those sections again.
6. Batch-size table: now said to be a usual pattern, not computed here. Lost entries put back (updates per epoch, graphics card, 512 to 1024, new data).
7. "Rows examples, columns classes" was said of every matrix with B rows; false for X_B, whose columns are inputs.
8. Gradient entry: j and k were used without saying which entry; now "for input j and class k".
9. "Unrounded changes": they are changes to four decimals.
10. Update direction: weights of class k move towards examples of class k (was "the true class").
11. Loss after the step: logs of 0.3156 and 0.3718, which give the printed 1.153 (0.316 gives 1.152).
12. The letter t: said that it names a class in the derivation and does not count iterations.
13. "Cancellation holds only for these pairings" now "depends on the pairing".
14. Code and question 7: `E` for the exponentials renamed `exps`; the note in answer 7 changed to match.
15. Graph figure: eta and grad explained in the text. Helped figure: dashed line explained in the caption.
16. For 320 wide: three matrices split over lines; column head "Probabilities" is now "Softmax", explained above the table.

Every number recomputed. The program from the finished post prints exactly the lines shown.
Open: nothing.
