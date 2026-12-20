# Whole-week check: DNN week 8

Checked 2026-12-20, about 20:30, read only. Sources: transcript.md, topic-map.md, slides.md
(slides 38 to 198), materials.md (set A 1 to 15, set B 1 to 6), the ten posts and the draft
index.md. Two posts changed while I read (03 and 10 at 20:31 to 20:33: post 03 now writes
$k$ for the kernel size, post 10 no longer bolds "Image classification"); findings use the
newer text. Week 7 posts 04 to 06 were also being edited (now $k$, not $f$).

Most serious first within each section.

## 1. Coverage

Every stretch of substance in the transcript is in a post or sent to the week page:

| Time | Content | Where |
| --- | --- | --- |
| 00:00:49 to 00:02:54 | how the session runs, files posted | week page |
| 00:03:54 to 00:12:35 | animation, ReLU, max pooling, one value, filter values, average pooling | 01 (magnifying glass in 03) |
| 00:12:35 to 00:15:56 | multi-channel animation, count, ReLU and pooling question | 02 (count also 06) |
| 00:15:56 to 00:29:52 | set A 1 begun, stride and padding drawings, padding questions | 03 |
| 00:29:52 to 00:30:53 | receptive field introduced | 04 |
| 00:31:38 to 00:33:02 | two filters, edge kernel, "applied one after another?" | 01 |
| 00:33:02 to 00:38:33 | 64 filters, RGB questions, how many filters | 02 |
| 00:39:37 to 00:52:22 | receptive field growth, formula, pooling example | 04 |
| 00:54:20 to 01:04:16 | set A 1 and 2 | 03 |
| 01:04:16 to 01:07:17 | set A 3 and 4 | 04 |
| 01:07:17 to 01:11:47 | set A 5 and 6 | 06 |
| 01:11:47 to 01:16:37 | exam, course balance, PDFs, cheat sheet | week page |
| 01:17:24 to 01:18:34 | parameter formula, kernel update, Q on $K$ | 06, 07 |
| 01:18:34 to 01:19:43 | exam priorities (stride 1 RF rule also in 04) | week page, 04 |
| 01:20:03 to 01:26:17 | valid and same, output formula, stride 3, slide 74 drill, 28 to 14 | 03 |
| 01:26:17 to 01:36:37 | dilated convolution, strided against dilated, road scene | 05 |
| 01:36:37 to 01:40:07 | multi-channel formula, channels and memory | 02 |
| 01:40:07 to 01:47:27 | slide 100, FC question, flatten board example | 06 |
| 01:47:27 to 01:48:17 | average against max pooling (18/4 corrected) | 01 |
| 01:48:17 to 01:51:10 | 1 x 1 convolution, bottleneck, factor of 12 | 08 |
| 01:51:10 to 01:52:53 | ReLU, FC, softmax, per-layer formula | 01, 06 |
| 01:53:46 to 01:58:07 | skip connection, famous networks, choosing a network | 09 |
| 01:58:07 to 02:03:18 | transfer learning | 10 |
| 02:03:18 to 02:06:52 | exam, extra class, Teams | week page |

No stretch of substance is missing from the posts. Week page gaps are in section 11.

Deck and problem sets: every slide from 39 to 198 that carries content, and every set A
and set B problem, is in the post the map assigns. Details in section 8.

## 2. Questions

All 30 `[Q]`s are answered: 00:10:30 and 00:32:53 (01); 00:15:39, 00:34:50, 00:35:04,
00:36:15, 00:36:38 (02); 00:21:39, 00:24:04, 00:24:23, 00:26:35, 00:27:58, 00:29:15,
00:29:39, 00:56:16, 00:59:13, 01:03:08, 01:24:31 (03); 00:46:07, 00:47:40, 00:48:05,
00:48:47 (04); 01:28:13, 01:28:44, 01:29:13, 01:29:47, 01:30:04 (05); 01:44:15 (06);
01:18:01 (07). Week page: 01:11:47 is answered; 01:15:29 (are the problems in the PDF or
the slides?) is only implied. Fix: add "the problems are in both the numerical PDF and the
animations; follow the PDF" to Course notes.

## 3. Repeats

1. **Bottleneck counts on 56 x 56 x 256** (16,448 + 36,928 + 16,640 = 70,016) are worked
   in full in both 08 (against one 3 x 3 layer) and 09 (against a basic block, set A 13).
   The map gives "bottleneck" to 08 and "bottleneck block" to 09. Fix: in 09, take the three
   counts from 08 with a link and work only the basic block and the ratio.
2. **Conv layer parameter rule** $(k \times k \times C_{in} + 1) \times C_{out}$ is set
   out in 02 ("Many filters" section) as well as 06, which owns it. 02 already links 06.
   Fix: optional; keep 02's per-filter count and leave the layer rule to 06.
3. **Two 3 x 3 against one 5 x 5** is worked in 04 (owner) and again in 08 (factorized
   convolutions, $18n^2$ against $25n^2$, 28%) with a link. Short; acceptable.
4. **Batch normalization** is explained in 08 (no link) and 09 (links week 5 post 05,
   which introduces it). Fix: 08 should link week 5 post 05 and shorten.

## 4. Contradictions

1. **Kernel-size symbol.** Week 7 now writes $n - k + 1$ and $1 + L(k - 1)$, and 03 and 04
   use $k$. Post 07 still writes "$n - f + 1$ ... for a kernel $f$ wide" (Why the gradients
   add / kernel gradient section, the sentence on sizes), and post 05 Test yourself 5 says
   "Use the rule $1 + L(f - 1)$ from How a CNN is built". Fix: change both to $k$.
2. **Bottleneck saving "8.5".** 09 says "the saving of about 8.5 times also quoted for this
   block compares it with a single 3 by 3 layer". With biases, as 09 counts elsewhere and
   as set A 12 prints, that ratio is 8.4 (08 gives 8.4 with biases, 8.5 without). Fix: say
   8.4 in 09.
3. **Weights against parameters.** 06 separates weights from biases ("a parameter is a
   weight or a bias"). 10 calls every parameter a weight: "trains 10,245 weights" (2,048 x 5
   + 5 includes 5 biases), "15,690 of the 21,546 weights", "ResNet-50 has about 25 million
   weights". Fix: "parameters" in 10.
4. **Counting positions from 0 or 1.** 01 and 07 say positions count from 0. 03 counts
   from 1: "columns 1, 2 and 3", and "the values at rows 1 and 4 and columns 1 and 4 of the
   stride 1 map in [01]", which in 01's own numbering are rows 0 and 3, columns 0 and 3.
   Fix: in the stride 3 paragraph of 03, use 01's numbering (rows 0 and 3, columns 0 and 3).
5. **What counts as a layer.** 09 defines depth as layers with weights. 06 says the FC layer
   is "one layer of seven" in a list that counts the input, the pools and flatten. Minor.
   Fix: "one of the network's seven stages", or "one of three layers with weights".

## 5. Links

No week 8 post is named in plain words without a link. Small gaps nearby:

- 07, "the gradient follows rule 3 of week 7" (gradient of one kernel weight section): the
  link sits two paragraphs up. Optional link to week 7 post 02 #the-three-rules.
- 08, "same padding" in the Inception and 28 x 28 x 192 sections has no link to 03.
  Optional.

## 6. Terms bolded in more than one place

- Within week 8: no term is bolded in two posts. Every bolded term sits in the post the
  "Shared terms" table names, apart from new terms the table does not list (spatial
  coherence, tap, dense prediction, upstream gradient, cross-channel pooling, filter
  concatenation, auxiliary classifiers, MLPconv, projection shortcut, basic block, frozen,
  head, backbone), each bolded once.
- **Top-5 (known decision: remind and link week 5).** 09 and 10 explain it and link week 5
  "Scoring a multi-class model". **08 breaks it**: "GoogLeNet's top-5 error was 6.67%: for
  6.67% of the test images the true class was not among the five classes..." with no link.
  Fix: add the week 5 link in 08.
- **ImageNet (known decision: defined in 10 only).** 10 bolds and defines it. 08 has a
  short gloss with a link to 10, which is fine. 09 gives a fuller definition ("a collection
  of about 1.2 million labelled photos in 1,000 classes, used as the common test for image
  classifiers") with a link to 10. Not bolded, but more than a reminder. Fix: cut 09's to
  "ImageNet, the large labelled photo collection of [10]".
- **Multiply-adds (known decision: 08 only).** 08 names it, unbolded ("this is also the
  number of multiply-add operations"); 09 reminds and links 08's section. Holds.
- **Against earlier weeks:** "average pooling" is bolded in week 1 post 02 and again in 01
  (with max pooling); the map gives it to 01, so this is a known overlap; 01 links week 1.
  "Image classification" (week 7 post 04) is no longer bolded in 10 (fixed during the
  check). "Object detection": week 7 post 04 bolds it ("also called object detection"); 10
  does not bold it and links week 7, which is right, though the map's table still lists it
  under 10. "Receptive field", "flattened", "fully connected", "degradation",
  "hyperparameter", "vertical edge detector" are bolded only in earlier weeks and reminded
  in week 8. Dropout: 08 links week 1 post 02, while 09 and 10 link week 5 post 05, which
  introduces it. Fix: 08 links week 5 post 05 too.

## 7. Numbers that appear in two posts

All agree, except the 8.5 in item 4.2:

| Number | Posts |
| --- | --- |
| VGG-16 138 million (138,357,544), FC end about 89 or "almost 90" percent | 06, 08, 09, 10 |
| ResNet-152 about 60 million; ResNet-50 25.6 million (10 says "about 25") | 09, 10 |
| AlexNet about 60 million; GoogLeNet about 5 million, 22 layers, "12 times fewer" | 08, 09 |
| EfficientNet-B0 and MobileNet a few million (about 5) | 09, 10 |
| bottleneck 70,016; against one layer 8.4 (08) or 8.5 (09); against basic block 16.9 | 08, 09 |
| 5 x 5 bottleneck about 12 (12.1) | 08 only |
| Inception 391.8 against 119.2 million | 08 and index |
| 1,792 | 02, 05, 06 |
| 577 | 02, 07, 08 |
| 802,816 activations | 02, 03 |
| 28% and 45% savings for stacked 3 x 3 | 04, 08 |
| ImageNet 1.2 million, 1,000 classes | 09, 10 |
| CIFAR-10 60,000 images, 32 x 32, 10 classes | 09, 10 |
| small CNN 21,546 with FC 73% | 06, 10 |

## 8. Deck slides 38 to 198 that no post covers

Everything with content is covered. Pages with no content: 38, 126, 147, 178, 186, 191, 196
(contents dividers). Parts of slides not used, none of which this reader needs:

- Slide 52's second 6 x 6 input (the two edge filters on it are in 01).
- Slide 120's list of FC advantages (universal approximation, flexible output size); 06
  covers the disadvantages, which are what matter.
- Slides 114 and 115: ReLU's derivative undefined at 0, and "biological plausibility".
  The slope rule is in 07; week 6 covers ReLU.
- Slide 180's right-hand figure (nearest training images by last-layer features).
- Slide 175's "superhuman performance" remark.

Set A 1 to 15 and set B 1 to 6 are all worked (A1, A2, B1, B2 in 03; A3, A4 in 04; A5,
A6 in 06; A7, A8, A9 in 02; A10 in 01; A11, A12 in 08; A13 in 09; A14, A15 in 07; B3 to B6
in 05).

## 9. Posts that name the deck, a slide, a problem set or the lecture

None. Grep over all ten posts, figure code included, finds no "deck", "slide N", "set A/B",
"lecture", "instructor", "in class", "cheat sheet", "exam", "mid-sem" or "animation". No em
or en dashes either.

## 10. Link text that is not the linked post's title

Short forms used as link text (all anchors resolve):

- 02: "Convolution by hand" (#colour-images-and-many-kernels), "How a CNN is built"
  (#the-whole-pipeline, in Answers 6), "Backpropagation through the network" (week 6
  post 04).
- 03: "Convolution by hand" (3 times), "The receptive field" (2), "XOR and the activation
  function".
- 04: "How a CNN is built" (4, one with #fig-field), "XOR and the activation function",
  "Dilated convolution".
- 05: "The receptive field" (4), "How a CNN is built" (Test yourself 5), "Object detection"
  (links post 10; the text is a topic, not a title).
- 06: "A network with two hidden layers" (3), "Convolution by hand" (2), "How a CNN is
  built" (2), "Softmax" (2), "Fitting too little and too much", "How a CNN learns its
  kernels".
- 07: "Backpropagation by hand" (3), "Backpropagation through the network", "Categorical
  cross-entropy", "Choosing activation functions", "Convolution across colour channels"
  (2), "Convolution by hand" (2), "How gradients shrink with depth", "One step of
  mini-batch SGD by hand" (title has a comma: "One step of mini-batch SGD, by hand").
- index.md: "The receptive field", and "The 1 by 1 convolution, bottlenecks and the
  Inception module" (title says "1 x 1").

Posts 01, 08, 09 and 10 use full titles throughout.

## 11. The week page (index.md)

**"Where the pages differ"** matches what the posts say for every item listed. Missing
items, each a place where a post now says something other than the class did:

- 03: the class said padding is needed when the image is not square (00:22:19), and that a
  smaller filter means more parameters (00:27:00). 03 says a non-square image needs no
  padding for that reason, and that a smaller kernel has fewer weights.
- 05 (no entry): the class said dilation suits simpler images from the first layer
  (01:30:09); 05 says networks usually keep ordinary convolutions first and dilate later,
  with the class's case as the exception.
- 10: the class said fine-tuning learns about one-tenth of the parameters (02:02:16); 10
  says the share depends on the network (0.05% for a ResNet-50 head, 73% for the small
  CNN). The map lists this as a change. Also the class named LeNet among networks trained on
  ImageNet; LeNet was not (10 does not repeat it).
- 04: the class said a large early kernel misses fine features (00:46:43); 04 says a large
  kernel can learn a small pattern but pays more weights. Optional.
- 09: "the bottleneck saving is 16.9 times (the slides print other values)": the 16.8 is
  printed in the numerical set (set A 13), not the slides. Fix: "the problem set prints
  16.8".

**"Added beyond the class"** is accurate for what it lists, but its criterion is unclear.
It lists things from the deck that the class skipped (full padding, gridding, VGG-16's
split) yet leaves out larger deck sections the class never reached: slides 126 to 167
(parameter rules, design patterns, LeNet to VGG, NiN, GoogLeNet) and 186 to 198
(applications, practical tips). The class covered slides 39 to 125 and 168 to 185 only.
Fix: add one line, for example "pages 06, 08, 09 and 10 also cover deck sections the class
skipped: design patterns, LeNet to VGG, Network in Network and GoogLeNet, applications and
training tips". Smaller omissions: overlapping pooling and why ReLU follows every
convolution (01); why the work per layer stays about constant (02); WaveNet and the output
size with $k_{eff}$ (05); auxiliary classifiers and Inception versions (08); Wide ResNet
and the depth guide (09).

**Course notes** cover most logistics. Missing:

- The exam is closed book, which is why the cheat sheet matters (00:01:50).
- The numerical PDF is the one to follow; the problems are in both the PDF and the
  animations (01:15:34, answering Q 01:15:29).
- In the exam the architecture will be given (00:15:46).
- The class was asked to remember each well-known network's layers and parameter counts
  (01:55:25), although at 00:00:49 the lecturer said that detail is not needed for the
  exam. Worth stating both.
- Also called important: the receptive field formula (00:45:48), the output-size formula
  (01:21:11), the effective kernel size $k + (k-1)(r-1)$ (01:33:59), and the
  choose-a-network cases (01:57:05). The notes name only the output-size drill and the
  small CNN count.
- Optional detail: the extra class would be at 7 or 8 PM (02:04:25).

## Unsure

- Whether the short link texts are an accepted house style for repeat links; earlier weeks
  may do the same. I report them all.
- Whether "Added beyond the class" means beyond the lecture or beyond lecture and deck.
- "Next: week 9 moves on to recurrent networks" is not in the transcript; I did not check
  the handout.
- Posts were changing while I read; anything edited after about 20:33 is not checked.
