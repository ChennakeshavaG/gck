# Checked: 04-the-loss-bowl-and-the-learning-rate

Corrections to the draft:
- Front matter: the `ai` line is out (added at commit).
- Opening called the chain rule post "the previous post"; post 03 comes between. Now "the chain rule post".
- "A loss function needs two things from an error": the two things are properties of the loss. Now "needs two things".
- Negative factor was given only for rates 0.25 to 0.5. It is negative for every rate above 0.25: closing zigzag below 0.5, growing jumps above.
- "That is almost never what you want" (a rate of 1): unsupported, removed.
- "The loss is the square of the error": now "half the square".
- "With rate 0.1, the slope of J is the average of the per-row slopes": the slope does not depend on the rate. Now two sentences.
- Added: the other view, loss after a fixed number of epochs against the rate.
- Added: the three examples and the start behind the cost-against-epochs figure, and its values 113, 0.51, 0.34, 2.83.
- Stopping rules link goes to the section `#when-to-stop` again, as in the old post.

Recomputed by script: every walk on the bowl, the one-point step, the table of five rates, the three-row
step (18, 22, 4.5, 3.667, 0.511), all four cost curves, the best line 1.5x + 1.5 with cost 0.083, and
the 453 further epochs ("about 450"). All agree.
Figures are the old ones, except: `errors`, `rates` and `curves` are 6 units taller, so their last line is not cut at 320;
one label for screen readers: 2.84 is now 2.83 (exact value 2.8347).
Both headings that other pages link to are kept word for word.

Open: the three-row table is a reading of partly unreadable ink; its sums agree with it.
