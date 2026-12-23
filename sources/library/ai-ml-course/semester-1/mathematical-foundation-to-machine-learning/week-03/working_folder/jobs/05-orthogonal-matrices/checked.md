# Checked: 05-orthogonal-matrices

1. Opening: "central to machine learning and to later theory" was overstated. Now "useful in machine learning and in later theory".
2. A wrong angle: "one vector has to be replaced" is true of a pair, not of every set. Now "at least one vector".
3. "The inverse of a general matrix requires a full Gauss-Jordan row reduction": there are other methods. Now "Finding the inverse of a general matrix by Gauss-Jordan takes a full row reduction."
4. "The angle between them is cos θ = 4/5": a cosine is not the angle. Now "has cos θ = 4/5, so it is about 36.87 degrees".
5. Unitary: "These matrices" came right after the sentence on measurement and could point to the wrong ones. Now "The matrices that keep these lengths".
6. cos 45° = sin 45°: the form √2/2 was missing. Added.
7. Demo: nothing said what the grey, orange and blue drawings are, though the answer speaks of "the turned arrow". One sentence added.
8. Two summary bullets (inverse, lengths and angles) had lost "for an orthogonal Q", and the angle bullet "non-zero x and y". Added.
9. Answer 2: the formula made the page scroll sideways at 375 and 320. Split, same values.
10. Demo: `touchcancel` listener added, doing what `touchend` does. Nothing else in the demo changed.
11. Figure `products`: subscripts ran into the numbers below, and "= I" left the drawing at 320. Cells made taller.
12. Figures `leftright` and `keep`: highlight boxes cut through the next letter. Boxes narrowed.
13. Figure `turn`: the label y touched its arrow. Moved left.

All numbers recomputed with Python: no errors. Compared with the old post: nothing right is lost. No page links to a heading of this post.

Open: the fixes to the demo and the figures (10 to 13) are in the post only. demos.md and figures.md still have the old code.
