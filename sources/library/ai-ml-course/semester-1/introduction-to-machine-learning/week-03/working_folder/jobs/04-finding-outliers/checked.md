# Corrections to the draft of 04-finding-outliers

1. IQR rule "makes no assumption about the shape": too strong, since a skewed column troubles it. Now "does not assume a bell shape".
2. "Univariate analysis" was never named, and other pages link here for it. Now defined in bold.
3. Caption of `uni`: says that the table draws only the first four rows, and names column X1.
4. Three links to Statistical Methods posts called them "the earlier post". Now "the Statistical Methods post".
5. "1.5 x IQR" in a heading and a sentence: now "1.5 × IQR", as in the figures.
6. "no outliers at all, and when they do" contradicted itself. Now "When there are some".
7. The footballer's real pay was lost from the 200,000 salary example. Put back.
8. Violin plot: the outline as a smoothed histogram was lost. Put back.
9. The five salaries: moved into a closed "Deeper" note. Added that the 3 sigma rule cannot flag 200,000 either.
10. Answer 3: "about 0.3%, so about 27 people" did not follow. Now 0.27%.
11. The worked fences formula scrolled sideways at 320. Labels shortened to "lower" and "upper", with a sentence before it.
12. `fences-demo`: `touchcancel` added beside `touchend`.

All numbers recomputed with NumPy: they agree. Figures are byte for byte the old ones.

Open: at 320 the figure script reports small label overlaps in `box` (up to 4 px high) and `compare` (4 px), and "not in proportion" for `views`. These figures are unchanged from the old post.
