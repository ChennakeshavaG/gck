# Checked: 03-cauchy-schwarz-and-distance

1. The inequality: said it "does not apply" with the L1 norm. For the dot product it still holds with L1, so the example was wrong (also in notes.md). Now: with some other norm it can fail, shown with the L-infinity norm and x = y = (1, 1), length 1 but product 2.
2. Description: "the distance it gives" made the bound give the distance. Now "the distance a norm gives".
3. What the proof used: positive definite was given only as "≥ 0". Now also "0 only for a = 0", which steps 3 and 6 need.
4. Close features carry the same information: true only when the distance is small compared with how much the features vary. Condition added in the text and in "What to remember" (also missing in notes.md).
5. Table, rule 2: "between two hilltop places" loses the uphill and downhill difference. Now "foot to top of a hill".
6. Table, rule 3: "on a line" was missing. Added; the cell is also shorter, as the table scrolled inside itself at 320.
7. Metric space: "In this course we will always use" now "Here it is always".
8. Caption `cs-four`: "It never passes 25" now "Its size never passes 25"; says v lies on top of u in the top row (from the old post); "negative 25" now −25.
9. Caption `cs-dist`: "negative 0.96" now −0.96.
10. The matrix A of the second distance example moved from the sentence to its own line.
11. Four long inline formulas (second pair answer, rule 2, answers 1 and 2) made the page scroll sideways. Split, same values.
12. Figure `cs-tri` (fault also in figures.md): the triangle was filled solid black, invisible in part in dark. Now no fill.
13. Figure `cs-grid` (also in figures.md): the last line of text was cut off at the bottom. Drawing made 4 units taller.

All numbers recomputed with Python: no errors. Compared with the old post: nothing lost. No page links to a heading of this post.

Open: nothing.
