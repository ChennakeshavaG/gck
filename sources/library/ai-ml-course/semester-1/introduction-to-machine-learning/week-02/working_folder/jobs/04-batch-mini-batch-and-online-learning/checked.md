# Corrections to draft.md

1. "They differ only in when the updates happen": the condition was dropped. Now "Here they differ only in when".
2. First training run: the fact that the three names describe what comes after it was missing. Added.
3. Table of the two senses: the row "The model changes" was missing. Added.
4. Caption of bmo-changes: did not say what triangles, squares, the dashed line and the coloured mark are. Added.
5. The online model "changes after every record": its rule moves the cut-off only after a wrong answer. Now "can change after any record, whenever it gets one wrong". Same correction in the aria-label of bmo-run, the only change to a figure's code.
6. Choosing: "depends on four things" had lost "what the system is for". Added.
7. Cost of a stale model was not explained. One sentence added: the fraud or spam it misses.
8. Caption of bmo-labels: now says none for today (was "almost none for the most recent") and that the shape is made up.
9. Caption of bmo-newclass: "a new kind of fraud needs a new model" was too general. Now only a class of its own does.

Recomputed by running the demo's own code: lowest mini-batch accuracy, fast drift, 94.75, 90 and 79.75 percent for 7, 14 and 30 days; online never below 99; end cut-offs 81.65 true, 39.99 batch, 76.32 mini-batch; batch 60.25 percent on the last day. The text agrees.

# Left open

- At 320 wide the figure check reports small overlaps of text boxes in figures carried over unchanged: "keep the model" and "true cut-off" in bmo-changes (4 px high), "50%" and "0" in bmo-run, week labels at the lower edge of bmo-reads. At 375 they read clearly.
