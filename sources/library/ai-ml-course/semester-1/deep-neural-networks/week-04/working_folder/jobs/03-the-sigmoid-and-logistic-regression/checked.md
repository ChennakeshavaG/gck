# Checked: 03-the-sigmoid-and-logistic-regression

Every number recomputed with Python: all right. 1/(1 + e^-z) is exactly 1.0 in float64 from z = 36.74, so "about 37" holds. Both check points of `plane` are right. The odds link opens the right post.

## Corrections
1. Description: said one neuron is "enough for binary classification". Now "a binary classifier with a straight boundary".
2. Removed the `ai` line (added at commit).
3. Opening: credited the previous post with a score of 50 and clipping, which it does not have. Now its own numbers, -0.39 and 1.46.
4. "Given": the same link twice in one sentence. Now once.
5. Vanishing gradient: "at every layer". Now "at every sigmoid layer".
6. Headings: "The properties, and the slope in four lines" kept, so links from weeks 6/02 and 7/03 still work; the slope working is a sub-heading under it.
7. Four parts: the table had three rows. Learning row added.
8. "That post also shows this neuron in code" had lost its subject. Now "A later post".
9. Hyperplane bullet: condition added (at least one feature weight not 0).
10. Answer 6: comparison with the neuron figure added.
11. "The slider below": there are two. "worked through the table": "worked through in the table".
12. Stray horizontal rule before Symbols removed.
13. Phone width: two long inline formulas split, the symmetry and matrix workings put on three lines, D used for 1 + e^-z in the logits table, the label table turned to two columns.
14. Figures `squeeze` and `flip`: the text after an exponent stayed raised, so w^T x read as w^(Tx). Now back on the line. `figures.md` still has the old code.
15. Caption of `shape`: said the shared scale is why the bell stays under 0.25. Now two separate statements.

## Open
- The figure script reports "z = 0" touching "class 0" in `plane`. Only the bounding boxes of slanted text overlap; the picture is clear. Figure unchanged.
