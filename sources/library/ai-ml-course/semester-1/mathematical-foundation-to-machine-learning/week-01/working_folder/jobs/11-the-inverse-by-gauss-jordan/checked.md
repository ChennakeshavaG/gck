# Checked: 11-the-inverse-by-gauss-jordan

Corrections in the post (draft.md is as the writer left it):

1. 2 by 2 rule used "determinant" before it was defined and had no condition: now "divide every entry by ad - bc, as long as that number is not 0".
2. Definition: added that both products are defined and n by n (in the old post, lost in the draft).
3. Figure path: caption now says it shows the left half only, for the second order.
4. Step 3: "multiplying by -1 is one of the three operations" is now "by a non-zero number, such as -1".
5. Step 3 question: its answer stood in the open just before the closed answers. Removed the open copy.
6. Matrix B question: "at which step does a changed row first appear" (that is step 1) is now "first differ from the run on A". "Before looking at the figure" is now "Before reading on", as the text answers first.
7. 0 = -3: the row reads that way only with the first column of the right half kept. Said so.
8. A and B table: put back the row "every column a pivot column".
9. Determinant section: removed the added claim that no similarly compact formula exists for large matrices.
10. Code: "returns null when no inverse exists" was contradicted by the rounding example below it. Now "when a column has no pivot, which means that no inverse exists". Added that a matrix is an array of rows.
11. Test yourself 3: "it fails for non-diagonal matrices" is false for some, such as rows (0, 1), (1, 0). Now "does not hold for square matrices in general".
12. Six wide formulas split or moved to their own lines: the page scrolled sideways at 375 and 320.
13. The writer had also written the Figures section, so every figure was there twice and the build stopped. Kept the code from figures.md.
14. Figure cols: the two boxes in panel 1 stopped above the third entry. Made taller, and the second one wider for its -3.
15. Figure gjc: the last -1 touched its box. Boxes, shading and brackets made 3 units wider.

Nothing left open. figures.md still has the old boxes of cols and gjc.
