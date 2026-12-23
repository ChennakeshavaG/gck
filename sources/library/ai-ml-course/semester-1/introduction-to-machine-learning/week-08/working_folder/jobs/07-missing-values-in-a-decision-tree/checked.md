# Checked: 07-missing-values-in-a-decision-tree

Corrections (what was wrong, then what the post says now):

- Opening: "a gap only matters if the tree asks that column on the row's path" was given for growing too, where a gap also changes the column's score. Now limited to predicting. The odd "or one asked at a different node" is gone.
- Thirteenths and fourteenths: the switch was not explained. Now said at the prediction (a different tree, D12's Outlook known again) and in both summary bullets.
- Most common value: now says plainly that a tie has to be broken either way.
- "A confidence below 1": true only when the branches disagree. Now says so.
- "The gap itself carries information": now "may carry".
- "Unknown values are spread like the known ones": filling with one value does not assume a spread. Now "are like the known ones", twice.
- scikit-learn: added the split it also tries, rows with a gap against all the others.
- CART: the name "surrogate splits" is now defined in the text.
- The three extras were open asides. Now closed "Deeper" blocks. "The branches below" is closed too, with its result kept on the main path.
- The prediction table scrolled sideways at 320. Now three columns.

Sources for the claims that had none:

- C4.5 split information counts unknown rows as one more group: confirmed, Weka `GainRatioSplitCrit.java` (`splitEnt`).
- scikit-learn tries the rows with a gap on both sides at each threshold; with no gap in training, the larger child: confirmed, scikit-learn user guide, section on missing values (1.10 page), and prediction behaviour run in 1.9.1.
- CART surrogate splits: confirmed through a search summary of rpart's documents and papers, not read in the CART book.

Recomputed in Python: every gain, entropy, share, count and ratio, including 0.199, 9/14 and 1.809. The Java method was run and returns the three printed values.

Open: nothing. Minimum description length (post 06) is not mentioned, so nothing was added to `links-to-add.md`.
