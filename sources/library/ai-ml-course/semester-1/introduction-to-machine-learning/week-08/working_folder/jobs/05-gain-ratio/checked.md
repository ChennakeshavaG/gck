# Checked: 05-gain-ratio

Corrections (draft, then what the post says now):

- `ai` line: removed; it is added at commit.
- Description: "always favours columns with many values" is too strong. Now "favours".
- First heading: "wins every time" is too strong (another column can tie). Now "A column that wins and teaches nothing", as in the map.
- Why gain is fooled: "more distinct values means more branches, which can only keep the weighted entropy the same or push it lower" is true only when the same groups are cut further. Now says that.
- C4.5's rule: called "two-step" above a list of four steps. Now "a rule in four steps".
- Table of measures: "Gini index" is now "Weighted Gini index", the value that picks the split.
- Missing from the draft: the three closed blocks (how large a table before an ID loses; C4.5's minimum group size; the shapes table with an Object ID). Added under "Deeper".
- Added in the minimum-size block: Customer ID, Day and column P all fail that rule in C4.5, so its default settings would not use them.
- Four result tables scrolled sideways at 320 (one at 375): gain and split information now share a column, "Gain / split info". The groups of P and Q moved to a list.
- Two formulas split over lines for 320; a long sum in answer 2 and the Java call broken up, because one of them made the page scroll sideways.
- Note added that the P and Q ratios come from unrounded values (0.010 / 0.081 by hand gives 0.123).

Sources for the two C4.5 facts:

- Average gain: confirmed. Quinlan, "Improved use of continuous attributes in C4.5" (1996, arXiv cs/9603103), and Weka's `C45ModelSelection.java`. Weka leaves nominal columns with very many values out of the average; the post does not go into that.
- At least two branches with 2 rows or more, by default: confirmed. C4.5 release 8 manual page, option `-m` (read through a search summary), and Weka's `C45Split.java` and `J48.java` (default 2).

Every number was recomputed in Python; the Java code was run and returns 0.407587322891391.

Other files changed: the link in `04-the-gini-index-and-cart.md`; its row taken out of `links-to-add.md`, which is now empty.

Open: nothing.
