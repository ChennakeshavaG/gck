# Checked: 01-convolution-relu-and-pooling-step-by-step

Every map, pooled result and answer was recomputed with NumPy: all right.

Corrections:
- Week 7 recap: "a row of five values"; now "a 5 by 5 image".
- Exact match at (3, 3): "all four outer cells"; now six.
- Unflipped kernel: "already flipped for whatever pattern it needs"; now flipped compared with the one true convolution would learn.
- High values: added that a brighter patch also gives larger values.
- Edge kernel: added that it is sometimes wrongly called a vertical edge detector (it was in the old post).
- Kernel values: said the kernel's learning was introduced in week 7 post 05; now names backpropagation and gradient descent, and links that post for who chooses the kernel's size.
- `path` caption: "dark cells" is wrong in the dark theme; now "cells filled in the text colour".
- `map2` caption: "that window" had nothing to refer to; now "the outlined window".
- Heading "The convolution formula"; now "The operation, written out", which posts 03 and 07 link to.
- Number grids: typographic minus signs; now ASCII hyphens, as the site rule asks.
- Bias formula: too wide at 320; now split over three lines.
- Removed a stray horizontal rule before Symbols.

Open: nothing in the text. In the unchanged `relupool` figure, 0.25 fills its cell edge to edge; still readable.
