# Checked: 03-trace-eigenvalues-and-eigenvectors

- Trace of a 2 by 3 matrix: the reason given was "its diagonal does not end in a corner"; now "it is not square".
- Sizes of AB and BA: the answer stood openly right under the question; removed, since the example below gives it.
- From the definition: added the missing "$I_2$ for a 2 by 2 matrix, $I_3$ for a 3 by 3".
- Eigenvalue 0: "try this yourself before looking at the figure" came before the written working; now "before reading on".
- Demo text: added the two opposite angles, 206.6 and 225 degrees.
- End of the demo section: the link back to PCA was missing; now "as PCA does".
- What to remember: "the most useful being tr(AB) = tr(BA)" is not in the notes; now "among them".
- Answers: label on its own line in all three asides, and one paragraph per answer in Test yourself (it was one block).
- Au and Av working: 302 px wide in a 280 px box at 320; split over more lines.
- Demo: added a `touchcancel` listener that calls `release`, as `touchend` does.
- Figure `line` (same fault in the old post): "stretched" and "this way" overlapped, and so did "2v" and "10v", "0" and "0.3v". Points moved closer together, same scale throughout.
- Figure `fork` (same fault in the old post): "eigenvectors" sat on the box edge; the box is now taller.
- Figure `uv` (same fault in the old post): the "Av" label crossed the axis; moved to its right.

Compared with the old post: no fact, figure, example, code or question lost. No other page links to a heading here.

Open: `figures.md` still has the old `line`, `fork` and `uv`; the fixes are in the post only. At 320 the figure script says "1 - lambda" in `eig` runs slightly past its box, same code as the old post.
