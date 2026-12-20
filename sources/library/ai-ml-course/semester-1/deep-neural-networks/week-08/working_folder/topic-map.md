# Topic map: DNN lecture 8 (posts in week-08)

Drafted 2026-12-20 by the main session. Approved by the owner on 2026-12-20 as ten posts, with all its corrections and recommendations ("we must cover content properly").

Blog folder: `src/content/library/ai-ml-course/semester-1/deep-neural-networks/week-08/`
(not created yet). Date for the posts: 2026-12-20, the day of the lecture.

## Sources

- `transcript.md`, the whole recording, 00:00:23 to 02:07:02, cleaned in seven parts. The
  parts were cleaned before the course files arrived, so the transcript names problems by
  what they ask. The class's "problem 1" to "problem 6" are set A problems 1 to 6 of the
  numerical deck.
- `slides.md`: `module6-cnn.pdf`, the CNN deck, 199 slides ("slide N" below). The class
  went through slides 39 to 125 and 168 to 185 at speed; sections 1 to 3 (slides 1 to 37)
  are what week 7 taught.
- `materials.md`: `module6-cnn-numerical.pdf` (set A problems 1 to 15, pages 2 to 32; set B
  problems 1 to 6, pages 33 to 44; "A5" and "B3" below), the formula cheat sheet (eight
  tables), and the four interactive HTML pages the instructor made (`cnn-animations.html`
  with 13 tabs, `cnn-dimension-map.html`, `cnn-full-walkthrough.html`,
  `cnn-numericals-stepwise.html`). The class played the animations; the posts redraw what
  they show as site figures and demos and never embed or copy the HTML.
- Handout, CNN module: convolution, feature maps, padding, stride, pooling; design of a
  CNN; LeNet; deep CNN architectures (VGG, ResNet); transfer learning and fine-tuning.
  Week 8 finishes the module.

The lecture: how the session runs and what was posted; the convolution, ReLU and pooling
animation; where filter values come from; the multi-channel animation; set A problem 1,
paused to explain stride and padding by hand drawings, with many questions; the
receptive field; two filters for two tasks; 64 filters giving 64 feature maps; how many
filters to use; the receptive field formula with and without pooling; set A problems 1 to
6; whether the exam has numericals, and the course's balance; the formula slides
(parameters, the kernel update, exam priorities, padding, output size, slide 74's drill,
pooling 28 to 14); dilated convolution; strided against dilated; multi-channel formula;
resolution, channels and memory; slide 100's full parameter count; a board example of
flatten and fully connected; average pooling; 1 x 1 convolution; ReLU, fully connected,
softmax; the per-layer parameter formula; residual connections; famous architectures;
choosing a network; transfer learning; course notes.

## What the Library already holds

- Week 7 posts 04 to 06 teach images as grids, why fully connected layers fail on images,
  locality, parameter sharing, a 1 x 3 kernel by hand, $n - f + 1$, multi-channel filters
  (1,792 parameters for 64 filters of 3 x 3 x 3), hierarchical features, receptive field
  (defined), pooling, flattening, the [conv, activation, pool] x N pipeline and the
  32 x 32 x 3 to 14 x 14 x 6 walk-through. Week 8 builds on these with one-line reminders
  and links; it does not teach them again.
- Week 1 post 02 sketched kernels, stride and pooling. Week 5 teaches softmax and
  categorical cross-entropy. Week 6 teaches parameter counts for dense layers, backprop
  by three rules, ReLU and the vanishing gradient. Week 7 post 03 teaches gradient flow
  through many layers.
- ML weeks 3 to 5: gradient descent, overfitting, regularisation. MFML: matrices, the
  dot product.

## Corrections used in this map

Every number below was recomputed.

- **Slides 46 to 48 and 116 print wrong values.** Filter 1's map is
  $[[3,-1,-3,-1],[-3,1,0,-3],[-3,-3,0,1],[3,-2,-2,-1]]$; Filter 2's is
  $[[-1,-1,-1,-1],[-1,-1,-2,1],[-1,-1,-2,1],[-1,0,-4,3]]$. After ReLU and 2 x 2 max pooling
  Filter 2 gives $[[0,1],[0,3]]$, which is what the class's animation shows (slide 116
  prints $[[0,0],[0,3]]$). Posts use the corrected values.
- **Slide 173:** ResNet-101's block counts are 3, 4, 23, 3. **Slide 164:** about 119M,
  not 118M. **Set A problem 13:** both ratios round to 16.9x, not 16.8x.
- **Padding names.** At 00:22:16 the class named them the wrong way round (P = 1 "valid",
  P = 0 "same"); at 01:20:03 the class gave them correctly, as the deck does: valid means
  no padding; same means enough zeros that the output keeps the input's size,
  $p = (k-1)/2$ at stride 1.
- **The + 1 in the output size** counts the kernel's first position; it is not the bias
  (said at 00:55:22, 00:56:24 and 01:21:11). The + 1 in a parameter count is the bias.
- **The "vertical edge" kernel at 00:31:38**, $[[-1,-1,-1],[0,0,0],[1,1,1]]$ read by rows,
  responds to a change from top to bottom, so it finds horizontal edges. The deck's
  Filter 2 (slide 40) is the vertical-line detector.
- **Architecture numbers said in class** that the deck contradicts: ImageNet's benchmark
  has 1,000 classes (slide 181), not ten thousand; ResNet-152 has about 60 million
  parameters, not 120 million; MobileNet and EfficientNet-B0 have a few million, not
  "several thousand". Posts use the deck's figures (slides 148 to 175, 181).
- **Smaller slips**, corrected in place without fuss: pooling "doubles the filters"
  (01:01:56; pooling keeps the depth, the padded convolution doubles it); 22/4 for average
  pooling (01:47:27; the four values sum to 18, and 18/4 = 4.5); the bias "for each
  input" (01:09:24, 01:45:50; one per output, which the class itself corrected to 640);
  the softmax derivative "sigmoid x (1 - sigmoid)" (01:51:10; the diagonal term is
  $s_i(1 - s_i)$, link week 5); the 1 x 1 convolution tied to upsampling (01:48:50; its
  job is cutting channels cheaply, which is what the deck says).
- **The class's set A problem 4** says the receptive field goes "to 10 x 10 from 3 x 3";
  the deck's working (3, 4, 8, 10) is right.

## Posts

Ten posts. The week is large: the class rushed a 199-slide deck and a 45-page numerical
deck in two hours, and the instructor said the numericals will be in the mid-sem
(27 December). Each post is one topic, picture first, about 2,000 to 2,500 words. Every
numerical problem from the deck is worked in the post whose topic it tests, as a drawn
worked example with every number recomputed; problems the class worked keep the class's
explanation and questions. Every post ends with What to remember and Test yourself
(answers closed until tapped).

### 01-convolution-relu-and-pooling-step-by-step.md: "Convolution, ReLU and pooling, one step at a time"

- Time: 00:00:49 to 00:12:35 (the animation, ReLU, max pooling, one value worked
  through, where filter values come from, average pooling); 00:31:38 to 00:33:02 (two
  filters for two tasks); 01:47:27 to 01:48:17 (average against max pooling).
- Slides 39 to 50 (cross-correlation, the 6 x 6 example with two filters, Property 1 and
  2, the feature map exercise), 51 to 53 (feature maps), 102 to 106 (pooling, the max
  against average exercise), 113 to 116 (ReLU, conv + ReLU + pool). Set A problem 10
  (pooling, with overlapping windows). Animations tabs 1 and 13.
- Headings:
  1. Where this sits: week 7 drew one kernel on a small image; this week works the
     whole convolution layer as the exam asks it. Link week 7 posts 05 and 06.
  2. The operation, written out: $(I \star K)(i,j) = \sum_m \sum_n I(i+m, j+n)K(m,n)$,
     each symbol explained; frameworks call it convolution though it is
     cross-correlation (one line, link week 7 post 05 which said this).
  3. Worked example: the 6 x 6 image and Filter 2 (the vertical line), stride 1. Step
     panels for the first windows, then the full 4 x 4 map (corrected values). One value
     worked in full as the class did (00:09:04 to 00:11:58).
  4. Two filters, two maps: Filter 1 (diagonal) and Filter 2 (vertical line); the same
     diagonal found in two places gives 3 both times (Property 2, slide 47). The
     class's 00:31:38 edge kernels, with the correction on which edge it finds. Kept
     question 00:32:53.
  5. ReLU on the map: $\max(0, z)$, row by row as the class read it (link week 2 or week
     6 where ReLU is taught).
  6. Pooling: 2 x 2 max pooling to $[[0,1],[0,3]]$; average pooling on the same map;
     the 01:47:27 cell (2, 4, 6, 6: max 6, average 4.5); slide 106's exercise; set A
     problem 10, including overlapping windows (stride smaller than the window). Pooling
     has no weights (link week 7 post 06).
  7. Where the filter values come from: kept question 00:10:30. In the exam they are
     given; in a trained network they are learned (link post 07).
  8. What to remember; Test yourself (slide 50's exercise is a good one to set).
- Demo (canvas): the 6 x 6 image; choose Filter 1 or Filter 2; step or drag the window;
  the map fills cell by cell with the multiply-and-add shown; then toggle ReLU and
  max or average pooling to see the 2 x 2 result. Must listen for touchcancel.
- Kept questions: 00:10:30, 00:32:53; the student's confirmation at 00:11:58.
- Added beyond the lecture: the corrected slide values; which edge the class's kernel
  finds; overlapping pooling explained.
- Links: week 7 posts 05, 06; week 1 post 02; post 02 (channels), post 07 (learning).

### 02-convolution-across-channels.md: "Convolution across colour channels, and stacks of feature maps"

- Time: 00:12:35 to 00:15:56 (the multi-channel animation, the parameter count, the
  ReLU and pooling question); 00:33:02 to 00:38:33 (64 filters give 64 maps, the RGB
  questions, how many filters, medical images against cats and dogs); 01:36:37 to
  01:40:07 (the multi-channel formula, the slide's problem, resolution, channels and
  memory).
- Slides 87 to 99 (multi-channel input, the formula, multiple output channels, the
  4 x 4 x 2 numerical, channel evolution, takeaways). Set A problems 7 (memory), 8
  (multi-channel numerical), 9 (multi-channel output). Animations tab 2.
- Headings:
  1. A filter has the depth of its input: a 3 x 3 filter on RGB is 3 x 3 x 3; each
     channel's slice multiplies its own channel, the results add, one bias is added,
     and the output is one map. Figure: the three slices summing into one map.
  2. The formula $Y(i,j) = \sum_c\sum_m\sum_n I(i+m, j+n, c)K(m,n,c) + b$, each symbol.
  3. Worked example: slide 91's 4 x 4 x 2 input and 3 x 3 x 2 filter (position (0,0):
     $-6 + 4 + 0 = -2$, then all four), as step panels. Then set A problem 8.
  4. Many filters, many maps: 32 x 32 x 3 with 64 filters of 3 x 3 gives 30 x 30 x 64
     (the 30 is explained in post 03; one line here). Kept questions 00:34:50,
     00:35:04, 00:36:15, 00:36:38. Set A problem 9. Kept question 00:15:39 (ReLU and
     pooling follow as before).
  5. How many filters: an architecture choice; a skin lesion or breast cancer image needs
     many, cat against dog fewer (00:37:29 to 00:38:33).
  6. Through the network: resolution falls and channels rise (slide 98, with its loose
     "about constant" noted: with these shapes $H \times W \times C$ halves at each
     step); memory is proportional to $H \times W \times C$. Set A problem 7 (memory for a
     batch of 32, 116.4 MB, with the note that training needs 2 to 3 times more).
  7. What to remember; Test yourself.
- Figure: a 3-channel block, three kernel slices, three partial maps, one sum, one map;
  then 64 such maps stacked.
- Kept questions: 00:15:39, 00:34:50, 00:35:04, 00:36:15, 00:36:38.
- Added beyond the lecture: slide 98's correction; why memory matters on a GPU (one
  line).
- Links: week 7 post 05 (1,792 parameters), post 01, post 03, post 06.

### 03-stride-padding-and-output-size.md: "Stride, padding and the output-size formula"

- Time: 00:15:56 to 00:29:52 (set A problem 1 begun, stride and padding by hand
  drawings, the padding questions); 00:54:20 to 01:04:16 (set A problems 1 and 2, with
  their questions); 01:20:03 to 01:26:17 (valid and same padding, $p = (k-1)/2$, the
  output formula, stride 3, slide 74's drill, pooling 28 to 14).
- Slides 68 to 80 (padding, stride, strided convolution, the output size drill). Set A
  problems 1 and 2; set B problems 1 and 2 (strided convolution). Animations tab 3;
  `cnn-dimension-map.html` (size formulas, ways to reduce size).
- Headings:
  1. Stride: how far the kernel moves. The magnifying-glass picture (00:04:57), the 5 x 5
     drawing with stride 1 and 2, spatial coherence as the reason skipping is safe.
     Kept question 00:21:39 (the vertical step is the stride too, added clearly).
  2. Padding: a border of zeros. Why: edge pixels are seen fewer times, and the map
     shrinks at every layer. The class's reason, leftover pixels when the kernel does
     not fit, kept with its questions 00:24:04, 00:24:23, 00:26:35, 00:27:58, 00:29:15,
     00:29:39: padding goes all round, and can be 1, 2 or more. Valid and same, with the
     naming correction stated once, plainly.
  3. The formula $O = \lfloor (n + 2p - k)/s \rfloor + 1$, each symbol; why the floor and
     why the + 1 (figure: counting kernel positions along one row); same padding
     $p = (k-1)/2$.
  4. Set A problem 1: 224 x 224 x 3, 64 filters of 7 x 7, stride 2, padding 3, giving
     112 x 112 x 64, 802,816 activations, receptive field 7 x 7. Kept questions 00:56:16,
     00:59:13.
  5. Set A problem 2: the shape through six layers, 32 x 32 x 3 to 8 x 8 x 128, as a
     figure of shrinking, deepening blocks. Kept question 01:03:08.
  6. Slide 74's drill as a table (LeNet 32 to 28, same padding, AlexNet 227 to 55,
     ResNet 224 to 112, pooling 28 to 14, the uneven row with its floor). Kept question
     01:24:31. Pooling 28 to 14 through the same formula.
  7. Stride 3 (slide 71) and set B problems 1 and 2.
  8. What to remember; Test yourself.
- Demo (canvas): sliders for $n$, $k$, $p$, $s$; a row of input cells with the kernel
  positions drawn, and the formula filled in live, showing when the floor drops a
  leftover column.
- Kept questions: 00:21:39, 00:24:04, 00:24:23, 00:26:35, 00:27:58, 00:29:15, 00:29:39,
  00:56:16, 00:59:13, 01:03:08, 01:24:31.
- Added beyond the lecture: the usual reason for padding (edges and shrinking); the
  meaning of the + 1; the corrections above.
- Links: week 7 post 05 ($n - f + 1$), posts 01, 02, 04.

### 04-the-receptive-field.md: "The receptive field: how much of the image one value sees"

- Time: 00:29:52 to 00:30:53 (introduced); 00:39:37 to 00:52:22 (growth with depth, the
  formula, 3, 5, 7, 9, small kernels stacked, the pooling example 12 against 7, three
  questions); 01:04:16 to 01:07:17 (set A problems 3 and 4); 01:18:34 (the stride 1 rule
  among exam priorities).
- Slides 54 to 63 (definition, growth, calculation, the class exercise), 154 and 155
  (why stack 3 x 3 filters: parameters of one 7 x 7 against three 3 x 3). Set A
  problems 3 and 4. Animations tabs 4 and 12; `cnn-dimension-map.html` section 4.
- Headings:
  1. What it is: the patch of the input one value depends on. Early layers small (edges),
     deep layers large (context). Link week 7 post 06, which defined it.
  2. Figure: a 10 x 10 input, one value of layer 1 seeing 3 x 3, one of layer 2 seeing
     5 x 5 (slide 55's figure shows 7 x 7 after two 3 x 3 layers; two stride 1 layers
     give 5 x 5: say so once).
  3. The formula with the jump: $RF_l = RF_{l-1} + (k_l - 1)J_{l-1}$, $J_l = J_{l-1}s_l$,
     each symbol; at stride 1 every layer adds $k - 1$. Worked: three 3 x 3 layers, 3, 5,
     7 (and 9). Kept questions 00:47:40, 00:48:47.
  4. Pooling makes it grow faster: slide 57's table (3, 4, 8, 12), against 7 without
     pooling. Set A problem 4 (3, 4, 8, 10).
  5. Set A problem 3 (3, 5, 7, 11).
  6. Why stack small kernels: kept question 00:46:07; slide 155's count (three 3 x 3
     layers against one 7 x 7, same receptive field, fewer weights, more ReLUs). Link
     post 09 (VGG).
  7. What to remember; Test yourself.
- Demo (canvas): a stack of layers you build (conv k, pool), with the input grid
  highlighting the patch one top value sees, and the RF and jump in a running table.
- Kept questions: 00:46:07, 00:47:40, 00:48:47.
- Added beyond the lecture: the jump written out (the class read the formula with $S$);
  slide 55's figure correction.
- Links: week 7 post 06; posts 03, 05, 09.

### 05-dilated-convolution.md: "Dilated convolution: a wider view for the same weights"

- Time: 01:26:17 to 01:35:49 (dilation rates, the questions, why and where, the
  trade-off, strided against dilated, the effective kernel size, the road-scene
  question).
- Slides 81 to 86. Set B problems 3 to 6. Animations tab 11.
- Headings:
  1. The idea: spread the kernel's taps apart; rate $r$. Figure: a 3 x 3 kernel at
     $r = 1, 2, 3$ covering 3 x 3, 5 x 5, 7 x 7, still 9 weights.
  2. $k_{eff} = k + (k - 1)(r - 1)$, each symbol; $r = 2$ gives 5, $r = 4$ gives 9.
  3. Kept questions 01:28:13, 01:28:44, 01:29:13, 01:30:04, with the class's answers:
     same parameters, larger view, not a way to shrink the image, and different from the
     receptive field growing layer by layer.
  4. Why and where: semantic segmentation, dense prediction, audio; the trade-off (fine
     detail can be lost; gaps between taps). Strided against dilated (slide 84): both
     replace pooling; strided shrinks the map (classification), dilated keeps resolution
     (segmentation).
  5. The road-scene question and the "replace pooling without losing resolution or adding
     parameters" question (01:35:49): dilated.
  6. Set B problems 3, 4, 5, 6 (receptive field, a numerical computation, the comparison,
     a stack of dilated layers).
  7. What to remember; Test yourself.
- Demo (canvas): a 9 x 9 grid; a rate slider; the kernel's taps light up, with
  $k_{eff}$ and the parameter count beside.
- Kept questions: 01:28:13, 01:28:44, 01:29:13, 01:29:47, 01:30:04.
- Added beyond the lecture: the gridding effect named in one line.
- Links: posts 03, 04; post 10 (segmentation).

### 06-counting-parameters-in-a-cnn.md: "Counting the parameters of a CNN, layer by layer"

- Time: 00:14:39 (count over channels, plus one bias); 01:07:17 to 01:11:47 (set A
  problems 5 and 6); 01:17:24 (the parameter formula on the formula slide); 01:18:34 to
  01:19:43 (exam priorities: counting first); 01:40:07 to 01:47:27 (slide 100, FC
  question, the flatten board example); 01:51:10 to 01:52:53 (ReLU, FC, softmax
  quick pass, the per-layer formula, pooling and flatten have none).
- Slides 65, 100 and 101 (track the shapes and parameters), 117 to 125 (fully connected,
  its numerical, softmax and its numerical and quick check), 127 to 133 (typical
  architecture, conv and pooling counts, where VGG's parameters live), 195 (exit quiz).
  Set A problems 5 and 6. Cheat sheet tables 2 and 3.
- Headings:
  1. The rule: $(K \cdot K \cdot C_{in} + 1) \cdot C_{out}$ for a convolution layer;
     $n_{in} n_{out} + n_{out}$ for fully connected; 0 for pooling and flatten. Each term
     explained. Link week 6 (dense counts) and week 7 post 05.
  2. Set A problem 5: 128 filters of 5 x 5 on 28 x 28 x 64 gives 204,928, against
     6,422,656 for a fully connected layer: about 31 times fewer. Figure: the two
     numbers as bars.
  3. Slide 100 in full as a table: 32 x 32 x 3, conv 16 of 5 x 5, pool, conv 32 of 3 x 3
     with padding 1, pool, flatten 1,568, FC 10: 1,216 + 4,640 + 15,690 = 21,546. Kept
     question 01:44:15.
  4. The board example: 3 x 3 x 7 flattened to 63, FC to 10: 640 (the class's own
     correction from 693 kept as the lesson: one bias per output).
  5. Set A problem 6: 896 + 18,496 + 524,416 + 1,290 = 545,098; where the parameters
     live (slides 132 and 133: VGG-16's first FC layer against a conv layer). The lesson:
     the fully connected end holds most of the weights.
  6. The softmax at the end: slide 123's example $[2.0, 1.0, 0.1] \to [0.659, 0.242,
     0.099]$ as a one-line reminder with a link to week 5 (taught there); slide 125's
     quick check in Test yourself.
  7. The exit quiz (slide 195): 64 x 64 x 3, ten 3 x 3 filters: 62 x 62 x 10, 280.
  8. What to remember; Test yourself.
- No new demo: week 7 post 06 already has a shape and parameter calculator; link it.
  Slide 100's network is a drawn table with the formula and numbers in each row.
- Kept questions: 01:44:15.
- Added beyond the lecture: the bias correction made explicit; VGG's split.
- Links: week 5 (softmax), week 6 (dense counts), week 7 posts 05 and 06; posts 02, 03,
  08.

### 07-how-a-cnn-learns-its-kernels.md: "How a CNN learns its kernels: backpropagation through convolution and pooling"

- Time: 01:17:24 to 01:18:34 (the kernel update, kept question 01:18:01); 01:18:34 (a
  gradient descent problem is less likely; still go through it).
- Slides 64 to 67 (learning a kernel, kernels as parameters, what learned kernels look
  like, backpropagation through convolution). Set A problems 14 (backprop through
  convolution) and 15 (gradient through max pooling). Cheat sheet table 7.
  `cnn-full-walkthrough.html` (one full pass on a small image).
- Headings:
  1. The kernel values are weights, learned like any other: $K \leftarrow K - \eta\,
     \partial L/\partial K$. Kept question 01:18:01 (here $K$ is the kernel's values, not
     its size). Link week 6 post 04 and week 7 post 02.
  2. What learned kernels look like (slide 66): edges first, textures, parts.
  3. The gradient for a kernel: each weight is used at every position, so its gradient
     is the sum over positions of (upstream gradient times the input it touched); this
     is itself a convolution of the input with the upstream gradient. Set A problem 14
     worked as step panels.
  4. Through max pooling: the gradient goes only to the position that was the maximum;
     the others get 0. Average pooling shares it equally. Set A problem 15.
  5. The whole loop once: the walkthrough page's small image through conv, ReLU, pool,
     FC, loss, and back (recomputed; its 0.25 kernel is 2.25 times an average, not an
     average).
  6. What to remember; Test yourself.
- Kept questions: 01:18:01.
- Added beyond the lecture: why the kernel gradient is a sum (parameter sharing,
  link week 7 post 05); average pooling's gradient.
- Links: week 6 post 04, week 7 posts 02 and 05; posts 01, 06.

### 08-one-by-one-convolution-and-inception.md: "The 1 x 1 convolution, bottlenecks and the Inception module"

- Time: 01:48:17 to 01:51:10 (1 x 1 convolution, bottleneck, Inception and ResNet, the
  factor of 12).
- Slides 107 to 112 (1 x 1 convolution, applications, the bottleneck with 256 channels,
  the Inception saving exercise), 138 (pattern 4, bottlenecks), 156 to 167 (Network in
  Network, global average pooling, GoogLeNet and Inception, its savings, variants). Set A
  problems 11 and 12. Animations tabs 7 and 10.
- Headings:
  1. A 1 x 1 convolution is a small fully connected layer across channels at each pixel:
     spatial size kept, channels changed. Figure: a pixel's column of channels mapped to
     a shorter column.
  2. Set A problem 11 (numerical); set A problem 12 (reducing channels).
  3. The bottleneck: slide 110's 256-channel example and the factor of about 12, worked.
  4. Network in Network: the MLPconv idea and global average pooling in place of large
     fully connected layers (slides 156 to 160).
  5. Inception: parallel 1 x 1, 3 x 3, 5 x 5 and pooling branches; the naive module's
     cost against the reduced one (slides 162 to 164, with 119M); slide 112's exercise
     ($28 \times 28 \times 192$ to 32 channels with a 5 x 5). GoogLeNet's 22 layers.
  6. What to remember; Test yourself.
- Kept questions: none.
- Added beyond the lecture: the corrected 119M; the HTML tab's unequal comparison is not
  used.
- Links: posts 02, 06, 09.

### 09-residual-connections-and-famous-cnns.md: "Residual connections, and the CNNs everyone builds on"

- Time: 01:53:46 to 01:58:07 (the skip connection, famous architectures, which network
  for which case).
- Slides 134 to 146 (design patterns, depth against width, the design framework, the
  design discussion), 148 to 155 (LeNet-5, AlexNet, VGG), 168 to 177 (ResNet: the depth
  problem, residual learning, basic and bottleneck blocks, dimension mismatch, the
  family, why it works, the skip-connection exercise). Set A problem 13 (ResNet
  bottleneck). Animations tabs 5 and 8.
- Headings:
  1. A timeline figure: LeNet-5 (1998), AlexNet (2012), VGG (2014), GoogLeNet (2014),
     ResNet (2015), each with depth and parameter count from the deck.
  2. LeNet-5 traced through with the formulas of posts 03 and 06 (continues week 7
     post 06's 14 x 14 x 6). AlexNet's changes (ReLU, dropout, GPUs; conv1 227 to 55).
     VGG: only 3 x 3 filters (link post 04).
  3. The depth problem: a deeper plain network has higher training error (not
     overfitting). Residual block $y = F(x) + x$: the identity shortcut. Why it helps the
     gradient: slide 177's exercise (20 local derivatives multiplied, with and without the
     shortcut), linked to week 7 post 03 (gradient flow). Dimension mismatch (slide 172).
  4. The bottleneck block and set A problem 13 (16.9x).
  5. Design patterns (slides 134 to 144): shrink space and grow channels, repeated
     blocks, skips, bottlenecks, multi-scale; depth against width.
  6. Choosing a network (01:57:05 and slide 146): 2,000 chest X-rays, a phone app in
     real time, road segmentation in satellite images, training error rising with
     depth. The class's answers, kept.
  7. What to remember; Test yourself.
- Kept questions: none.
- Added beyond the lecture: the corrected parameter counts; DenseNet and U-Net named
  with one line each.
- Links: week 7 posts 03 and 06; posts 04, 06, 08, 10.

### 10-transfer-learning-and-what-cnns-are-used-for.md: "Transfer learning, and what CNNs are used for"

- Time: 01:58:07 to 02:03:18 (transfer learning).
- Slides 179 to 185 (the concept, ImageNet, strategies, the size against similarity grid,
  the discussion), 187 to 193 (classification, detection, segmentation, other uses,
  practical tips, common pitfalls), 197 and 198 (key takeaways, practical guidelines).
  Animations tab 9. Cheat sheet table 8.
- Headings:
  1. Why: training ResNet from scratch needs data, time and compute most projects do
     not have. A model trained on ImageNet (1.2 million images, 1,000 classes) already
     knows edges, textures and parts.
  2. How: keep the trained layers, replace the output layer, train only what is needed.
     Feature extraction against fine-tuning. Figure: a network with frozen layers greyed
     and the new head in accent.
  3. Which strategy: the size against similarity grid, and slide 185's four cases.
  4. What CNNs do: classification, detection (boxes), segmentation (a label per pixel,
     link post 05), and the others on slide 190.
  5. Practical tips and pitfalls (slides 192 and 193): augmentation, normalisation,
     overfitting signs, with links to the ML posts on overfitting.
  6. What to remember; Test yourself.
- Kept questions: none.
- Added beyond the lecture: the class's "one-tenth of the parameters" given as an
  example, not a rule.
- Links: posts 05, 09; ML overfitting and regularisation posts.

### Week page (index.md)

Outcomes, then Course notes: the session is numerical because of time (00:00:49); the
files posted (cheat sheet, animations, sets A and B, the 199-page deck and the 45-page
numerical deck) and to print the cheat sheet (00:01:50, 01:15:34, 01:16:37); numericals
like these will be in the exam (00:16:00, 01:11:47); the exam priorities: parameter
counts, pooling sizes and the output-size formula first, then gradient descent, then the
receptive field (01:18:34 to 01:19:43); the instructor's view that the early lectures
overlapped the ML course and CNNs had to be rushed (01:12:48); teaching will change after
the mid-sem (01:15:09); slides 74 and 100 marked important; an extra one-hour evening
class on request before the exam (02:04:25); everything is on Teams (02:05:59). Link
`mid-sem-revision/02-deep-neural-networks`. To check lists what stays open.

## Questions from the lecture

All are kept.

- Post 01: 00:10:30, 00:32:53.
- Post 02: 00:15:39, 00:34:50, 00:35:04, 00:36:15, 00:36:38.
- Post 03: 00:21:39, 00:24:04, 00:24:23, 00:26:35, 00:27:58, 00:29:15, 00:29:39,
  00:56:16, 00:59:13, 01:03:08, 01:24:31.
- Post 04: 00:46:07, 00:47:40, 00:48:47.
- Post 05: 01:28:13, 01:28:44, 01:29:13, 01:29:47, 01:30:04.
- Post 06: 01:44:15.
- Post 07: 01:18:01.
- Week page: 01:11:47, 01:15:29.

## Shared terms (each defined once, in the post named)

| Term | Post |
| --- | --- |
| cross-correlation (formula); feature map (activation map) in full | 01 |
| max pooling, average pooling, overlapping pooling | 01 |
| multi-channel convolution (formula); filter depth; output channels | 02 |
| channel evolution; activation memory $\propto H \times W \times C$ | 02 |
| stride, padding (zero padding), valid and same padding | 03 |
| output size $\lfloor (n + 2p - k)/s \rfloor + 1$; activations of a layer | 03 |
| receptive field formula, jump | 04 |
| dilated (atrous) convolution, dilation rate, effective kernel size | 05 |
| parameter count of conv, pooling, flatten and FC layers | 06 |
| kernel gradient; gradient through max and average pooling | 07 |
| 1 x 1 convolution, bottleneck, Network in Network, global average pooling, Inception module | 08 |
| residual (skip) connection, identity shortcut, residual block, bottleneck block | 09 |
| LeNet-5, AlexNet, VGG, GoogLeNet, ResNet (as architectures) | 09 |
| transfer learning, pre-trained model, feature extraction, fine-tuning, ImageNet | 10 |
| object detection, semantic segmentation, data augmentation | 10 |

Taught elsewhere, one-line reminder and link: kernel, convolution, locality, parameter
sharing, receptive field (defined), pooling, flattening, $n - f + 1$ (week 7 posts 04 to
06; week 1 post 02); ReLU (week 2, week 6 post 05); softmax and cross-entropy (week 5);
dense parameter counts and backprop (week 6); gradient flow and vanishing gradient
(week 7 post 03); overfitting (ML).

## For the owner

1. **Ten posts.** The deck and the numerical set are large and the mid-sem tests them.
   Recommendation: ten posts as above, with every set A and set B problem worked in its
   topic post. The alternative, six posts with the architectures and transfer learning
   in brief, would leave slides 127 to 185 thin.
2. **The corrections above** (slide values, padding names, the + 1, the edge kernel,
   architecture numbers, small slips). Recommendation: correct each one in place, in one
   plain sentence, as in earlier weeks.
3. **Week 7 against the deck.** Week 7 posts 04 to 06 were written without the deck.
   Recommendation: after week 8 is written, one checker reads week 7 posts 04 to 06
   against slides 1 to 37 and a fixer brings them in line (figures, numbers, terms).
4. **The mid-sem revision page.** It has no CNN section, and the instructor says CNN
   numericals will come. Recommendation: after week 8, add a short CNN section to
   `mid-sem-revision/02-deep-neural-networks` (the formulas of the cheat sheet, the
   problem types in the instructor's order, links to these posts).
5. **Slide and HTML pictures.** Thirteen deck pages and four numerical pages were saved
   as worth redrawing. Recommendation: redraw as site figures; copy none. The HTML
   animations are redrawn as canvas demos, not embedded.
