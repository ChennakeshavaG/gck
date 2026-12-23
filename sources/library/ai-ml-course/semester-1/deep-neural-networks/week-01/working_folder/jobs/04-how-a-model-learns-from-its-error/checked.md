# Corrections to draft.md

1. Description: "every model follows" the loop is false (some models are fitted without one). Now "behind both a straight line and a deep network".
2. Opening: "wake word" was used before it is explained. Now "miss the word "Alexa"".
3. MSE: "exactly what squaring is designed to do" overclaimed. Now "because squaring makes large errors count for more".
4. Figure `wake`: the caption read as if the clip carries a label in use. Now "An audio clip, drawn as a sound wave".
5. Four parts: what each part does was missing. Added as a list of four.
6. Four parts: slopes from backpropagation, and where BCE is explained, were missing. Added after the table.
7. BCE: "needs a different loss" contradicted "possible but a poor choice" below. Now "usually uses".
8. "Loss surface" was not explained. Added "(the loss plotted against the parameters)".
9. Stray horizontal rule before Symbols removed.
10. Layout at 320 and 375: BCE formula split again; house table has shorter headings and cells, with the unit, $y_1$ to $y_3$ and the new home now in the text; MSE table lost its row number column; the model cell says "the linear equation above"; answer 2 split into two formulas.

All numbers recomputed: right. Figures are byte for byte those of the old post. Links to
`#fig-bce` and the two loss headings still work; no other page changed.

# Open

- look.cjs reports two tiny label overlaps in `bce` at 320 wide. The figure is unchanged from the old post and reads correctly in the picture.
- The MSE example appears as a table and again in the figure. Left as the writer had it.
