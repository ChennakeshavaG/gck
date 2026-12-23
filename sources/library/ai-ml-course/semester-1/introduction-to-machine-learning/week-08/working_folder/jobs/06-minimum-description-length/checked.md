# Checked: 06-minimum-description-length

Corrections (draft, then what the post says now):

- Description: "the bits it takes to send one" tree. Now the bits for each tree and its mistakes.
- Opening: "a full tree makes no training errors" and "training error always favours the bigger tree" were too wide. Now "usually", and only between a full tree and its pruned version.
- "The receiver flips the labels": true for two classes only. Now "corrects".
- Worked table: the n = 8 row is gone, because tree (a) cannot make 7 errors on 8 rows. n = 12 takes its place (39.1 against 40.3), with log2 n unrounded. The text says (a) wins from 11 to 15 rows in practice.
- The loose note about 8 rows after the answers is now a closed "Deeper" block, which also gives the n = 8 arithmetic (35 and 38).
- Caption of `lines`: the axis starts at 20, and left of 11 rows the lines show only the formula.
- MAP and MDL: "the same only when" is now "sure to be the same only when"; "-log2 P(h) is the length" now has "with the best code".
- Occam: "says exactly how much simpler" now has "once the code is fixed".
- Limits: added that this is why data scientists rarely choose a tree this way by hand, and that they compare on held-back rows.
- Extra bit for the right class: added that (b) is then shorter for every table that could give the two trees (equal at 8, and (a) needs 11).
- Java: "equal only when m, k and n are powers of 2" was wrong, k is rounded up in both. Now m and n.
- Summary bullet: "few rows favour the small tree" now has "with the error counts fixed".
- Missing from the draft: the gain ratio link, and why fewer bits are better. Added.
- "The prices the question gives" is now "if an exercise gives the prices".
- For 320 wide: three tables made narrower, three formulas split or moved to their own line, answers 1 and 3 split up, the Java signature wrapped.

Every number was recomputed in Python. The Java was run: 2, 4, 4, 30 for `bits`, 10 and 11 for `cost`.

Other files changed: none. Posts 03, 05 and 07 do not name this topic.

Open: nothing.
