# Checked: 02-the-mean

Corrections to the draft:

1. SQL: PostgreSQL was listed among the databases that return 1 without `* 1.0`. Not true for the query shown: there COUNT(*) is bigint, SUM of a bigint is numeric, so the division keeps its decimals (PostgreSQL docs, aggregate functions). Now "some databases (SQLite and SQL Server among them)". The error came from notes.md. SQLite was run: 1 without, 1.98 with.
2. SQL: `tv_grouped` was never explained. The comment now says it is the frequency table, saved. The long line is split in two.
3. "One extreme value can move the mean too far" was a misreading of the notes. Now "moves the mean as well".
4. `1.98 x 332 = about 658` was wrong: it is 657.36. Now 658 / 332 times 332, which is 658.
5. Caption of `tv`: says again that a block is as wide as its children and as tall as the hours each watched.
6. The unit of 1.98 (hours, the unit of the values) added back.
7. Demo `mark`: `touchcancel` added, same action as `touchend`.

All other numbers recomputed with Python and right. No page links to a heading here.

Left open, both in figures kept as they were: in `ready`, "=" sits very close to 396; in `tv`, the label "children, 332 in all" sits close to the heading of step 3, and the script flags it at 320 as outside the drawing.
