# Files compared with the posts: DNN week 8

Compared with posts 01 to 10 as they stood on 2026-12-23.

## Files read

- `module6-cnn.pdf`, 199 pages, through `slides.md`: the whole CNN deck. Slides 1 to 37 are week 7's.
- `module6-cnn-numerical.pdf`, 45 pages, through `materials.md`: 21 problems, set A (15) and set B (6).
- `cnn-cheat-sheet.pdf`, 2 pages, through `materials.md`: every formula with an example.
- `cnn-numericals-stepwise.html`: the same 21 problems, step by step.
- `cnn-dimension-map.html`: one convolution, ReLU and pooling example, and a table of shapes.
- `cnn-full-walkthrough.html`: one small CNN from the image to the loss and back.
- `cnn-animations.html`: thirteen small animations.

## Where each numerical is worked

All 21 problems and every class exercise are worked in a post.

| Problem | Post |
| --- | --- |
| A1 size, activations and receptive field of a 7 by 7 layer | 03 |
| A2 shapes through five layers | 03 |
| A3 receptive field at stride 1; A4 with pooling | 04 |
| A5 convolution against fully connected; A6 whole network, 545,098 | 06 |
| A7 memory of a batch; A8 two channels with a bias; A9 64 output channels | 02 |
| A10 max, average and overlapping pooling | 01 |
| A11 1 by 1 convolution; A12 bottleneck saving | 08 |
| A13 basic against bottleneck block | 09 |
| A14 kernel gradient, 37; A15 gradient through max pooling | 07 |
| B1 strided size; B2 strided values | 03 |
| B3 effective kernel size; B4 dilated value, 54; B5 strided against dilated; B6 rates 1, 2, 4 | 05 |
| Slides 40 to 48, 116: two filters, ReLU, pooling | 01 |
| Slides 49, 50, 106: feature map and pooling exercises | 01, questions 1 and 2 |
| Slides 57 to 63: receptive field 3, 4, 8, 12 | 04 |
| Slides 74 to 80: output-size drill | 03 |
| Slides 85, 86: dilated against strided | 05 |
| Slides 91 to 97: two-channel convolution | 02 |
| Slides 100, 101: shapes and parameters, 21,546 | 06 |
| Slide 112, 164: multiplications saved by 1 by 1 layers | 08 |
| Slide 119: fully connected layer; 123, 125: softmax; 129, 133: counts | 06 |
| Slide 155: stacked 3 by 3 | 04 |
| Slide 177: 0.5 to the power 20 | 09 |
| Slides 146, 185: choose a design, choose a strategy | 09, 10 |
| Slide 195: exit quiz | 06 (questions 1 to 3), 05 (4), 09 (5) |

Recomputed: the feature maps, the padded map, the two-channel outputs, the dilated map, the kernel
gradient, the small CNN of post 07, and the counts of A5, A6, A12, A13, LeNet-5 and AlexNet. The posts
are right.

## Missing

No `must`. The past papers read for the mid-sem page have no CNN question, so the files and the
instructor's own list set the bar here, and the posts meet both.

Small:

- `cnn-full-walkthrough.html`: its network ends its convolutions with global average pooling and sends
  the gradient back through it. Post 07 gives the rule for an average window and not for this case. One
  sentence would do: the window is the whole map, so each of its $H \times W$ cells gets the gradient
  divided by $H \times W$, which is 4 for a 2 by 2 map. Post 07.
- Cheat sheet, section 4: $n$ stacked 3 by 3 layers at stride 1 see $2n + 1$. Post 04 has it only in an
  answer; it could go in "What to remember".
- Slides 114, 115: ReLU has no slope at exactly 0, and code uses 0 there. Week 7 post 02 says so. A link
  from post 01 is enough.
- Slide 143: EfficientNet's rule. Depth, width and resolution are multiplied by $\alpha^\phi$,
  $\beta^\phi$ and $\gamma^\phi$ with $\alpha \beta^2 \gamma^2 \approx 2$, so each step of $\phi$ about
  doubles the work. The slide prints a looser form. Post 09 has it in words, which is enough.

## Differs

In each case the post is right.

- Slides 46 and 48: three printed values are wrong. Filter 1's map has 1 at (1, 1) and $-3$ at (2, 1);
  Filter 2's has 1 at (1, 3). Post 01.
- Slide 116: the same slip changes the pooled result. It is 0, 1 and 0, 3. Post 01.
- Slide 55: two 3 by 3 layers at stride 1 see 5 by 5, not 7 by 7, and the field does not double.
  Post 04.
- Slide 73: the working leaves out the floor. The answer 2 is right.
- Slides 98 and 135: height times width times channels halves at each step. The work per layer is what
  stays about constant. Post 02.
- Slide 142: parameters grow in proportion to depth, not more slowly. Post 09.
- Slide 164: 118 million is a sum of rounded parts. It is 119.2 million. Post 08.
- Slide 167: Inception v4 has no residual connections; Inception-ResNet has them. Post 08.
- Slide 173: ResNet-101's blocks are 3, 4, 23, 3. Post 09.
- Slide 183 says train from scratch or selective fine-tuning for small, different data. Slide 185 and
  the cheat sheet say selective fine-tuning, as post 10 does.
- Numerical p 28: 16.8 should be 16.9. Post 09.
- Animations, residual tab: a block with $F = 0$ is the identity only when the input has no negative
  value. Post 09.
- Animations, Inception tab: compares 392 million for two branches with 138 million for four. Post 08
  compares like with like.
- Walkthrough, stage 4: a kernel of nine 0.25s is said to average. It gives 2.25 times the average.
  Post 07.

## Settled questions

- Valid padding is none and same padding keeps the size (slide 68).
- The + 1 in the output size is the first position, and the bias is a separate + 1 (slides 70, 128).
- One bias per output of a fully connected layer (slide 118).
- A 1 by 1 convolution keeps the height and width (slides 107, 108).
- The kernel with rows $-1$, 0, 1 finds horizontal edges (slide 52).
- ImageNet has 1,000 classes and about 1.2 million images (slides 179, 181). ResNet-152 has about 60
  million parameters (slide 141).
- Week 7's CNN pages have been checked against the deck, so `index.md` can drop that line.

## Still open

- Whether the exam asks for the layers and parameter counts of the well-known networks. The class said
  no and then yes, and no file settles it. Post 09 has them.
- The top-5 error row of slide 173 matches no single source. Post 09 leaves it out. Right.

## Extra practice

- Walkthrough with padding 1: the maps are 8, 4 and 2 wide, global average pooling gives 4.0 and 0.5,
  and the logits, probabilities and loss come out as in post 07 (0.875, 0.852, 0.160). With biases the
  network has 20 + 38 + 6 = 64 parameters. A good question for post 06 or 07.
- A14, the other three weights: 47, 67 and 77. Post 07 has them.
- Animations, two-channel tab: output rows 7, 8 and 4, 6. It is the second example of post 02's demo.
