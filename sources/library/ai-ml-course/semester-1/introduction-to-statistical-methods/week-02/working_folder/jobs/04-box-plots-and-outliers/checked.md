# Checked: 04-box-plots-and-outliers

Every number was worked out again in Python, the 77 noise levels from the figure included.

## Corrections
- Step 4: fences were "defined in the next section", which is another topic; now "defined further down".
- Fences: "The inner fences" was used before the name was given; now "One fence sits ... and one ...".
- Major outlier "hardly ever chance" was said of all data; now only of normal data.
- "Fewer than about 20 values": now called a rule of thumb.
- Strong skew: long-tail values "get flagged"; now "can get flagged".
- Noise (b) and (c): testing only the minimum and maximum shows whether there are any outliers, not which; reworded.
- Question 3 asked which way the distribution leans; the box shows only the middle half, so it asks that.
- Answer 5: commercial list had 5.55 twice (16 values); now 15.
- Caption `latency`: said all outer fences are drawn; now only the upper, with why the lower are not.
- Caption `noisepos`: the three boxed rows are explained again.
- Caption `noise`: a dot can sit up to half a dBA from its value, added back.
- Demo `push`: `touchcancel` listener added.
- Two sets of fence formulas split over more lines, and the IQR formula in step 2 split in two: too wide at 320.

## Tukey history, looked up on the web
- Sources: https://en.wikipedia.org/wiki/Box_plot and https://arxiv.org/pdf/2510.20259v1 (search extract only).
- Box plot introduced by John Tukey in 1970, book Exploratory Data Analysis in 1977: supports "in the 1970s". The same Wikipedia page also says he popularized it in 1969, so the exact year is not settled.
- Mary Eleanor Spear's range bar (1952, 1969) came before it. Not in the post.
- 1.5 and 3 IQR as Tukey's own limits ("outside", "far out"): supported by the arXiv paper.
- His reason for choosing 1.5: no source found. The post calls 1.5 a middle ground, without giving that as his reason.

## Open
- The figure script reports small label overlaps in `zones`, `eight` and `noise`, and "IQR 5" past its box in `build`, at 320. These figures are unchanged from the old post.
