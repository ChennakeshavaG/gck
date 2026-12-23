# Checked: 02-convolution-across-channels

- `ai` line: the writer added one; taken out (added at commit).
- Missing fact: channels of a grayscale image (1) and of deep layers (64 to 512). Added after the filter depth.
- Demo: said all negative values are orange, positive blue; only the output map is tinted. Now says so.
- Demo, second example: read as a new filter only; it is also a different input. Now says so.
- Activations: "counted the same way as the output size" was wrong; now links to the post that counts them.
- Floor: "the same post explains why" was missing. Added.
- Training needs 2 to 3 times more memory: now called a rule of thumb, in the text and in the summary (which said "costs").
- Summary: a layer has C_out times the parameters of one filter; that was missing. Added.
- Answer 5: "8 times larger" is now "8 times as large".
- Slice 1 grid: a minus sign outside ASCII in a text block; now a plain hyphen.
- Width at 375 and 320: three formulas and the long sums in answers 1, 2, 4 and 5 split over lines; stage table narrowed (last column "Values", explained under it).

Every number recomputed with Python, 231,211,008 included. Figures and demo identical to the old post.

Open: figure `many` (unchanged): the checker reports the text boxes of "3×3×3" and "filter 2" overlapping by 4 px at 320. The letters do not touch.
