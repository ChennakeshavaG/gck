# Checked: What a decision tree is

Corrections to `draft.md` (12):

1. Description: the exact tree "is not the one you want" -> "need not be the one you want".
2. Tennis tree: missing fact added, it gets all 14 past days right.
3. Java: "each `if` is a node" was wrong (4 ifs, 3 question nodes) -> each chain of `if` and `else` is one question.
4. Boundary: the text now says the 3 wrong points are the ones drawn filled.
5. "A tree that is right on every training row says nothing about new rows" -> being right on them says nothing, by itself.
6. Eight students: "no training row ever reached such a leaf" had no leaf to refer to -> no training row had those features.
7. Loan tree (d) "also has leaves of two rows" -> has two leaves of only two rows each (tree (c) has one).
8. Table of counts: the row n = 4, 65,536, added.
9. The count of 1,079,779,602 drawings taken out. It is right (T(n) = 2 + n T(n-1)^2, T(0) = 2) but does not help the reader. The sentence that there are more drawings than distinct trees stays.
10. What to remember: rectangles are for two features.
11. What to remember: exact tree "overfits" -> "may have overfitted".
12. Answer 2: a formula too long for a line -> words with the two signs, as in the text.

Kept: the platypus caveat (true, and it shows the limit of a tree learned from few rows).

Recomputed: mammal groups 8, 2, 5; loan trees 7, 7, 8, 10 of 10; counts for n = 1 to 5; `cuts`
(14 triangles, 10 squares, line 3 wrong, tree 0 wrong; the line is a logistic regression fit).

Figures looked at, at 375 and 320, light and dark: all readable, nothing overlaps.

Open: `figure-check.py` marks `mammals`, `tennis` and `loans` for many labels (17, 15, 32).
Labels are about 9.2 px at 320.
