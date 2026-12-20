# Week 7 posts 04 to 06 checked against the CNN deck (slides 1 to 37)

Checked 2026-12-20. Source: `../../week-08/working_folder/slides.md`, slides 1 to 37. Posts:
`04-why-images-need-a-different-network`, `05-convolution-by-hand`, `06-how-a-cnn-is-built`.
Read only; no post was changed.

Short version: no number in the three posts is wrong. The posts agree with the deck on
every count (3,072; 150,528; 150,529,000; 1,792; about 84,000 times; 2,500; about two
million pixels for HD; 456; 28 by 28 by 6 and 14 by 14 by 6), on which edge each kernel
finds, and on cross-correlation. What the deck adds is mostly framing the posts lack: the
four vision tasks, invariance against equivariance as a defined pair, the three key
principles by name, the hand-made-features pipeline, and the layer-by-layer table.

## 1. Facts the deck contradicts

Most serious first.

1. **Post 06 calls the 32 x 32 x 3 network "LeNet".** Post 06, "Shapes through a small
   CNN": "the full network, called LeNet, comes later in the course". Slide 34 calls this
   network only an "architecture pattern". The deck's real LeNet-5 (slides 148, 149)
   reads 32 by 32 *grayscale*, and week 8 post 09 traces it as $32 \times 32 \times 1$
   with 156 parameters in conv 1. Post 06 works 456 for the colour version, so a reader who
   follows the link finds a different first layer. The deck is right.
   Fix: "a network of LeNet's shape (LeNet itself reads 32 by 32 grayscale images, [link to
   week-08/09])".

2. **Post 06's layer table puts "parts" in the middle layers and "whole objects" in the
   deep ones.** Post 06, "Filter sizes and receptive fields", table: middle "textures,
   parts", deep "whole objects". Slides 35 and 36 (the layer-by-layer breakdown) give:
   early (1-2) edges, corners, lines; middle (3-4) shapes, textures, patterns; deep (5+)
   *object parts* such as wheels, faces, eyes, ears; and the fully connected layers make
   the decision. The deck itself is not consistent (slide 33 puts parts at layer 2,
   slide 32 has edges, textures, patterns, parts, objects in five steps), so neither is
   plainly wrong. Fix: follow slides 35 and 36, since they are the layer-by-layer
   breakdown, and add "colours" to the early row (slide 33).

Nothing else contradicts. Checked and agreeing: pixel range 0 to 255 (slide 12); 50 x 50 =
2,500 inputs and HD about 2 million (slide 13); 150,528 and 150,529,000 and 1,792 and the
ratio (slide 18, which rounds to 80,000; the post's 84,000 is the exact figure);
$[0, 1, -1]$ and columns of $1, 0, -1$ find vertical edges, rows find horizontal ones
(slides 50, 52); the demo's 3 x 3 kernels match slide 52 up to sign; cross-correlation
(slide 39); Viola and Jones 2001 with Haar-like features (slide 5); pooling gives
translation invariance, convolution gives equivariance (slides 30, 31); receptive fields 3,
5, 7 for stacked 3 x 3 (slide 56); 32 x 32 x 3 to 28 x 28 x 6 to 14 x 14 x 6 (slide 34).

## 2. Deck content the posts lack

Ordered by how much understanding each adds.

1. **Invariance against equivariance, as a defined pair (slides 14, 15, 30).** Post 06
   mentions equivariance in one bracket. The deck gives both a slide each: invariance, the
   label "cat" whatever the cat's position; equivariance, shifting the image then
   extracting features equals extracting then shifting, $f(\pi[I]) = \psi[f(I)]$. Post 06,
   "What a CNN is": state both in one sentence each, under the `anywhere` figure (map
   shifts with the edge = equivariance; the class stays "cat" = invariance), and name
   the formula with each symbol explained. Do not copy slide 15's sentence ("Changes to
   the input predictably should not affect the output"): it describes invariance, not
   equivariance.

2. **The three key principles by name (slide 30).** Local connectivity (sparse
   interactions), parameter sharing, equivariant representations. Posts 05 and 06 teach
   all three but never group them. Post 06, after the "Three properties" list or in "What
   to remember": one list naming the three, each linked to where it is taught.

3. **Hand-made features against learned features (slide 16).** Two pipelines: image to
   hand-made features to an SVM or shallow network, trained only at the classifier; image
   to one CNN that learns both. Post 05 makes the point for Haar features only. Post 04,
   at the end of "The fix", or post 06 near the top: a two-row figure of the two pipelines
   with one sentence. This is the clearest statement of why a CNN is different.

4. **The four vision tasks (slides 4 to 7).** Post 04 has classification and object
   recognition. Missing: face detection (slide 5) and image captioning (slide 7, a CNN
   feeding a recurrent network that writes "straw hat"). Post 04, "What a network is asked
   to do": one line for face detection, linking to post 05's Haar section, and one line
   for captioning ("a CNN reads the image and a second network, met later in the course,
   writes the words"). Add a row to the `tasks` figure only if it stays readable at 335
   wide.

5. **The layer-by-layer breakdown (slides 35, 36).** Post 06's table has three columns.
   The deck adds the layer numbers (1-2, 3-4, 5+), the filter sizes of the early layers
   (3 x 3, 5 x 5) and a fourth row for the fully connected layers (purpose: the final
   decision; input: the feature vector; output: class scores). Post 06: widen the table to
   these four rows, keeping it to what fits at 375 wide.

6. **The full shape row of slide 34.** Post 06 stops at 14 x 14 x 6 (topic map, For the
   owner 7). The deck's figure continues: conv 2 10 x 10 x 16, pool 2 5 x 5 x 16, FC 120,
   output 10. Post 06: give the shapes in the caption or one sentence, and leave the
   parameter counts to week 8 post 06, which already asks for them.

7. **Scale invariance as a term (slide 25).** Post 06 has the property ("subsampling the
   pixels does not change the object") but not its name. Post 06, under the properties
   table: "this is called scale invariance".

8. **The two remaining reasons of slide 21.** Parameter efficiency and computational
   efficiency (convolutions run in parallel). Post 06 lists the first three reasons only.
   One line each, or leave out: post 04 already makes the parameter point and post 05 the
   parallel point.

9. **Pixel values scaled to 0 to 1 (slide 10).** The deck's colour example stores values
   from 0 to 1. Post 04: one sentence that images are often scaled from 0-255 to 0-1
   before training. Low priority.

Already present, no change needed: the "why not a plain MLP" numbers and the two ideas
behind the saving (post 04), the semantic gap (post 04), the definition and visual cortex
(post 06), the three properties mapped to convolution and pooling (post 06, matching slides
27 to 29), the pipeline INPUT, [CONV, ACTIVATION, POOL] x N, FC, OUTPUT (post 06), and the
five-step classification process ending in softmax (post 06).

## 3. Terms and symbols that differ from the deck

1. **Kernel size: posts write $f$, the deck and week 8 write $k$** (slides 68, 70, 72; $K$
   on 65 and 128). Posts 05 ($n - f + 1$, $\lfloor (n - f)/s \rfloor + 1$) and 06
   ($1 + L(f - 1)$, and the demo). Week 8 post 03 carries a note explaining the switch,
   and week 8 post 04 already writes the closed form with $k$. Recommend: change to $k$
   in posts 05 and 06, and then drop the note in week 8 post 03 (its lines 7 and 79).

2. **"Locality of reference" (post 04).** The deck says "locality" (slides 22, 23) and
   "local connectivity (sparse interactions)" (slide 30), "sparse connectivity" (slide
   31). Recommend: lead with "locality", give "sparse interactions" or "sparse
   connectivity" as the textbook name, and keep or cut the computer-systems aside as the
   owner prefers. "Locality of reference" is a computing term and is not used for images.

3. **Pixel position.** The deck writes intensity as $I(x, y)$ (slide 9); post 04 writes
   (row, column) and a flat index; week 8 post 01 uses $I(i + m, j + n)$, row then column.
   Recommend: in post 04, add once that the value at row $r$ and column $c$ is written
   $I(r, c)$, so week 8's formula reads as familiar. Keep row-column order, not $x, y$.

4. **"Object recognition, also called object detection" (post 04).** The deck uses both
   names (slides 6, 188). No change.

5. **Image size order.** Slide 12 writes "800 x 600 x 3", width first; post 04 writes
   $600 \times 800 \times 3$ and explains the order. No change.

6. **Activation map.** The deck gives it as another name for feature map (slide 51, week
   8). Week 8 post 01 introduces it. No change.

## 4. Repetition of week 8

None of the three posts repeats a week 8 post at length. Four places come close; in each
the week 7 version is short and week 8 links back to it. Owner's call on each:

1. **Post 05, "How big the feature map is"**: the stride formula
   $\lfloor (n - f)/s \rfloor + 1$, the `size` figure and the stride part of Test
   yourself 2. The deck teaches stride on slides 43 and 70 to 80, which is week 8 post 03
   ("Stride, padding and the output-size formula", which opens on this rule). Fix: keep
   $n - f + 1$, and cut stride to one sentence with a link to week 8 post 03, or keep it as
   is since the lecture taught it.

2. **Post 05, "Colour images and many kernels"**: depth of a filter, 1,792, one map per
   filter, the next layer's 3 x 3 x 64 filters, and Test yourself 3 (577 x 128 = 73,856).
   Week 8 post 02 covers filter depth and many filters in full, and week 8 post 06 the
   parameter formula. The 1,792 is slide 18 and belongs here; the next-layer count and Test
   yourself 3's second half are week 8 material. Fix: keep the section, trim the last
   sentence on the next layer and the 577 part of Test yourself 3, or leave as is.

3. **Post 06's demo "Shapes through a small CNN"**: steps stride and counts parameters per
   stage, which week 8 posts 03 and 06 do with worked tables. Fix: none needed; if
   trimmed, drop the stride boxes, since stride is not taught in the week 7 slides.

4. **Post 06, "Pooling"** and week 8 post 01, "Pooling the map": week 8 works the numbers
   and links back for the shift argument. No overlap at length. No change.

Links that now have a target (each a one-line fix):

- Post 05, "Who chooses the kernel": "How a kernel is learned is in week 8" -> link to
  week-08/07-how-a-cnn-learns-its-kernels.
- Post 06: "the full network, called LeNet, comes later in the course" and "VGG, met later
  in the course" -> link to week-08/09-residual-connections-and-famous-cnns.
- Post 06: "segmentation networks ... Those come later" -> week 8 post 10 covers CNN
  applications; link if it mentions segmentation (not checked).

## What I was unsure of

- Which layer-by-layer split to follow (item 1.2): the deck gives three different ones
  (slides 32, 33, 35-36). I chose 35-36 because it is the slide titled as the breakdown.
- Whether the week 7 lecture itself taught stride and the 64-channel next layer. If it
  did, items 4.1 and 4.2 are the lecture's content and should stay; I judged only against
  the deck.
- I did not read week 8 post 10, so I do not know whether it covers segmentation or
  captioning, which would decide the link in section 4 and how much item 2.4 should say.
- The deck's equivariance slide is garbled in its text; the formula and picture are clear,
  and item 2.1 follows those.
