# Checked: 05-joint-densities

Every double integral, marginal, mean and answer recomputed numerically: all right.

Corrections:

1. Independence test: said a region that is not a rectangle always means dependent. False for a region of several separate rectangles. Now stated for a region in one piece, with a note on the other case. The summary bullet has the same condition.
2. Refusing independence: "one point inside the region". The 8xy example uses a point outside it. Now one point where f and gh differ and the formulas have no jump.
3. Table marginal of X: "adding along the y column". Now along its row, over every y.
4. "Exponents add when bases are multiplied". Now when powers of the same base are multiplied.
5. "Stack all the slices" to get the marginal curve. Now the heights for every x trace it.
6. The pmf and density table was introduced as one variable to two. Now as joint pmf beside joint density.
7. A condition mixing x and y: region "is not" a rectangle. Now "is usually not".
8. 4xy as a server model: now called made-up, and "pairs near" the busy corner are likeliest.
9. P(X < 0.5) and P(Y > 0.5) were given as known. Now "from the marginals".
10. Grammar: "Working out E(XY) = 1/3" now "Working out E(XY) gives 1/3". "Not just at a few test points" reworded.
11. Figure `shade`, caption and aria-label: "darker", "palest", "darkest" now speak of a stronger or weaker colour, since dark mode reverses the shading (asked for by the coordinator). figures.md keeps the old aria-label.
12. Seven displayed formulas and five in the answers split so that nothing scrolls sideways at 320.

Open: nothing. look.cjs flags three `shade` labels as past their box: it takes the grid cells for boxes. They read well at 320 in light and dark.
