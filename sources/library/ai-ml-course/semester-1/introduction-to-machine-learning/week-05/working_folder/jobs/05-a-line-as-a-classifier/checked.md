# Checked: A line as a classifier, and why it fails

Every number recomputed with NumPy and scikit-learn; compared with notes.md, the topic map and the transcript (01:17:08 to 01:33:11).

1. Description: said all three methods break on far rows; the sign rule does not. Now "how one far row moves the cut".
2. Threshold: "not something the data forces". Now chosen to suit the problem and the data; 0.5 is only the default.
3. "Only a flat line stays inside 0 to 1": now "can stay inside" (its height must be in the range too).
4. The far row is now called an outlier (a true value, not an error), as in the lecture; "sensitive to outliers, not robust" added.
5. Old line's squared error at x = 30: 13.47 came from a rounded number and did not add up to 13.78. Now 13.444 + 0.333 = 13.78.
6. The line with the ninth row at 20 was missing: added in words, so the table stays three columns.
7. A far row "sitting on the boundary" is a different case: now "on the old line".
8. The two-feature rows are now said to be made up.
9. Reason 2: a far row "can turn" right rows wrong (at 20 it does not).
10. A step along w: "pushing it positive" is true only from the boundary. Now "so f grows".
11. Nearest mean "fails when": now "can fail when".
12. Garbled sentence about the six candidates and the cut: rewritten, linked to post 03 #what-if-the-cut-changes.
13. A stray horizontal rule before Symbols: removed.
14. Figure `cluster`: one of the two "wrong" triangles lay on the boundary (output 0.4999), so nobody could see it was wrong. Moved from (6.8, 8.3) to (6.6, 8.6) in both panels (output now 0.470), and all four boundaries computed again. Logistic: penalty 0.01, 0 wrong in both panels. The post has the new figure; figures.md still has the old one.

Open: nothing.
