# Checked: 06-orthonormal-basis-and-gram-schmidt

1. Opening: projections were said to show why the matrix method works, with no condition. Now "shows, for two vectors, why".
2. "In R^n it is the dot product" was too wide: R^n has other inner products. Now "Everything below takes place in R^n with the dot product as the inner product."
3. Standard basis: "it is the same for every R^n" was wrong as worded. Now "every R^n has one, built in the same way".
4. More than two vectors: the shadow was called a dot product, but a shadow is a vector. Now "the signed length of the shadow".
5. Code: nothing said that the numbered comments match the panels of the figure. One sentence added.
6. "One of the test questions" could be read as an exam hint. Now "Question 4 of "Test yourself"".
7. The question on the bottom right entry said "Before looking at the figure", but the text answers it first. Now "Before reading on".
8. Projections, panel 2: the formula for w made the page scroll sideways at 375 and 320. Now a formula of its own on three lines.
9. Demo: `touchcancel` listener added, doing what `touchend` does. Nothing else in the demo changed.
10. Figure `gs`: the labels R1 and R2 ran into the bracket and the box. Moved left.
11. Figure `proj`: the unit circle was cut off at the bottom. Drawing made taller.
12. Figure `onb`: "45°" sat on the circle and the arrow. Moved right.
13. Figure `coords`: a line crossed the label x·q2. Label moved right.

All numbers recomputed with Python: no errors. Compared with the old post: nothing right is lost. No page links to a heading of this post.
The old post's lines on the lecture and the exam are covered by the course notes in the week's index.md: nothing added.

Open:
- index.md, "Added beyond the class", still says this page marks the projection form as added and says to use the matrix method in the exam. The page no longer says either.
- The fixes to the demo and the figures (9 to 13) are in the post only. demos.md and figures.md still have the old code.
