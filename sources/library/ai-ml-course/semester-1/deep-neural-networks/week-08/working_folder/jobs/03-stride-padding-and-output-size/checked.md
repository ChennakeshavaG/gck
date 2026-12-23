# Checked: Stride, padding and the output-size formula

Every output size, count, map value, cover count and answer was recomputed with Python. All were right.

## Corrections

1. "the size of any feature map, through a single formula": the formula gives no depth. Now "the height and width of a feature map".
2. Counting from 0 was said "with the 6 by 6 image as a reference". Now "As with the 6 by 6 image ...".
3. A 3 by 3 layer "removes 2 pixels from each side": could be read as 2 at each edge. Now 2 off the height and 2 off the width.
4. The libraries "leave out" default settings. It is the author who may leave them out: "let you leave out".
5. Shapes "print" as (8, 96, 128): the batch size comes first, and channels last is only the Keras default. Both said.
6. Keras blanks A, B, C, D are now [1], [2], [3], [4], since C means channels elsewhere.
7. "Each row uses a layer setting from a well-known network": rows 2, 5 and 6 do not. Now "a layer setting met in practice".
8. Answer 3, "the rest of the numerator-and-floor". Now "the rest of the formula".
9. Side results moved into closed "Deeper" boxes, wording kept: four questions about padding, one more input channel, a way with fewer parameters (1 by 1 filters and global average pooling).
10. New closed box on how Keras "same" places its zeros: for 224, kernel 7, stride 2 it adds 5 zeros (2 and 3), where PyTorch `padding=3` adds 6. Same output size.
11. Widths at 320 px: the five-layer table has columns height and width, depth, with the last shape in a sentence; two table headings shortened; answer 5's formula split.

## Code checked on the web, 2026-12-23

| Claim | Source | Result |
| --- | --- | --- |
| `nn.Conv2d(in, out, kernel)`, stride 1, padding 0, floor, bias on | docs.pytorch.org/docs/2.16/generated/torch.nn.Conv2d.html | right |
| PyTorch `padding="same"` only at stride 1 | same page | right, added |
| `nn.MaxPool2d`: stride = window, padding 0, `ceil_mode=False`, so floor | .../torch.nn.MaxPool2d.html | right |
| `nn.AvgPool2d`: the same defaults, floor | .../torch.nn.AvgPool2d.html | right |
| `nn.Linear(in, out)`, bias on | .../torch.nn.Linear.html | right |
| `Conv2D(filters, kernel_size)`, stride 1, "valid", channels last by default | keras.io/api/layers/convolution_layers/convolution2d/ | right |
| `MaxPooling2D`: stride = window, "valid", floor | keras.io/api/layers/pooling_layers/max_pooling2d/ | right |
| Keras "same" with a stride gives n/s rounded up | Keras source, `keras/src/ops/operation_utils.py`: floor((n - 1)/s) + 1; tensorflow.org `tf.nn.convolution`: ceil(n/s) | right. The Keras Conv2D page itself states only stride 1 |
| The extra zero goes at the bottom and on the right; total zeros | TensorFlow source, `python/ops/nn_ops.py`, notes on padding | right |

The code was read against these pages and not run.

## Open

- The closed "Deeper" boxes are typed as `<details class="answers">`, because the site closes only asides labelled Answers. They look like the Answers box. Other posts use an open `> **Deeper.**` aside.
