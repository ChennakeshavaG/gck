# Checked: 05-convolution-by-hand

All numbers, maps and answers recomputed. Figures and demo are byte for byte as in the old post.

## Corrections

1. Counting from 1: now also says that code, and week 8's post on a 3 by 3 kernel, count from 0 (with a link).
2. "Stride and padding together, with one formula for both." was not a sentence: now "A later post works through ...".
3. "The 1 by 3 vertical kernel": the kernel is one row, so now "the 1 by 3 kernel" and "the 3 by 3 vertical edge kernel". "Horizontal kernel" after the demo is "horizontal edge kernel".
4. Diagonal image: "the lower row of each window holds more bright pixels" is true only on the diagonal: now "in a window on the diagonal".
5. The 3 by 3 worked example was called "the next post": now "the later post" (the next one is 06).
6. "Cuts by about 8, and by 15 more" read as subtraction: now "divides by about 8" and "by another 15". The same in answer 7 (4, then another 16).
7. Large output where the patch looks like the kernel: the condition was missing, now "when the patches compared have similar brightness and contrast".
8. Face recognition was defined by "the stored face of the owner": now stored faces in general, and the owner's for a phone's face lock.

## Other pages

The four headings other pages link to are kept. No other file changed.

## Open

- The figure script reports tight labels in `steps` (the small 10s) and, at 320, `faces` ("eyes, nose bridge"). Both read well in the pictures, so the figures are unchanged.
