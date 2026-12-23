# Checked: 06-how-a-cnn-is-built

Corrections (draft.md is left as the writer wrote it):

- Opening: a kernel has few weights because it is small AND the same at every position; the second reason was missing.
- "whole objects, faces, or cars" -> "whole objects, such as faces or cars".
- Larger stride: equivariance "holds exactly only" for whole multiples of the stride ("exactly" was missing).
- Week 1 picture: called "a network trained on photographs" -> "the figure of an earlier post".
- Receptive field: each layer adds k - 1 "to each side" -> "in each direction (rows and columns)".
- Depth table: lines, patterns, faces and ears put back; the receptive-field column, dropped by the writer, is now a sentence.
- Image properties table: "patterns smaller than the image" -> "some patterns are much smaller than the image".
- Spatial and temporal relation: both terms put back, with their meaning.
- Pipeline caption: H x W x C explained.
- Flattening: "reads each map channel by channel" -> channel by channel, row by row inside each channel.
- "A common mistake: a network ... does not scale back up" read as if the truth were the mistake -> "This is easy to get wrong".
- Small CNN: the side arithmetic for pool 1, conv 2, pool 2 and the 400 put back in prose.
- Demo text: "reset" -> the box's own name, "start again"; what the bottom lines show added.
- "Stride changes the output size, not the number of weights" -> limited to the convolution (the fully connected layer does change).
- Convolution against pooling table scrolled at 320 -> two columns.
- Figure `flatten`: map boxes widened, label shortened, drawing 8 units taller, because text touched or left its box on a phone.

The A/B pooling table is prose, so nothing to measure. All numbers agree with the notes; 48,120 and 52,202 agree with week 8 post 06.
Headings and `fig-field` that week 8 links to are kept. No other file changed. Nothing open.
