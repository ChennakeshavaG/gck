# Checked: 02-one-neuron-trained-by-hand

All numbers recomputed with Python. Figures and demo identical to the old post.

## Corrections
1. "can only be found by training" was too strong (week 2 sets hidden weights by hand): now "are found by training".
2. The second forward pass was said to come after the backward pass: it comes after the update.
3. The weight and bias in the example table: now "at the start".
4. "The neuron without activation had two links": the week 3 post has three, counting the error as its own. Now says so, and that the error is inside the first link here.
5. "A negative x would reverse the weight's sign": it is the sign of the weight's slope.
6. "The slopes differ by about 0.6 percent": true of the slopes for w and b, now named.
7. "side by side" for two tables that follow each other: now "the rounded values, then the unrounded ones".
8. Epochs moved up under "The update, and one epoch" (post 04 links to that heading), before Pass 2.
9. Missing fact added: with one example, 300 epochs are 300 updates.
10. Second-pass values written with the subscript "new" in place of 2, in the text and the symbols table. z2 is now only the second neuron, in figure `longer`.
11. "it reports how many updates" pointed at the dashed line: now "the demo reports".
12. Width at 320: the column "Updates" is "Step" in the two training tables (explained in the sentence above them); answer 3's last formula shortened.

## Open
Nothing.
