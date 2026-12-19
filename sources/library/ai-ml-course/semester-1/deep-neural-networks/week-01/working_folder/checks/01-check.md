# Check: 01-what-deep-learning-is.md

Post: `src/content/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is.md`
Checked 2026-12-19 against topic-map.md (section 01), transcript.md 00:15:08 to 00:22:23,
01:10:24 to 01:17:39 and 00:40:12, slides.md 10 to 13, the slide 11 picture, and the
handout's course description. `figure-check.py` was also run on the post.

Line numbers are the post's.

## A. Facts

1. **Line 62: "The smallest network has three layers (input, one hidden, output)".** This
   repeats the lecture (00:16:11, 00:17:15) but is wrong as a general statement. A network
   with no hidden layer exists and is used: the perceptron that line 83 itself names, and
   the linear neural networks for regression and classification that the handout's course
   description lists as the second topic of the subject. Those have only an input and an
   output layer. As written, the post contradicts its own line 83 and the next weeks.
   Fix: "The smallest network with a hidden layer has three layers ... A network with no
   hidden layer, such as a single perceptron, has only two."

2. **Line 98: "A shorter notation writes one letter for all of them, as in $h_2 = f(f(x))$;
   it means the same chain."** Read literally, $f(f(x))$ applies one and the same function
   twice, which would need every layer to have the same weights. It is loose shorthand
   (the lecture's, 00:20:21 and 00:40:22), and it does not mean exactly the same thing.
   Fix: "is a loose shorthand for the same chain: each $f$ is really a different function,
   because each layer has its own weights."

3. **Line 111: shortcuts "that skip over a layer or two".** In ResNet-50, the network
   named here, each shortcut skips a block of three layers (1x1, 3x3, 1x1 convolutions);
   two is true only of the smaller ResNet-18 and ResNet-34. Fix: "skip over a few layers".

4. Checked and correct, no change needed:
   - Test yourself 3: $h_1 = 5$, $h_2 = 15$, $\hat{y} = 11$, $\hat{y} = 6x - 1$, check $6 \times 2 - 1 = 11$.
   - Test yourself 5: $2 \times 3 + 3 \times 3 + 3 \times 1 = 18$.
   - Test yourself 1: six layers, depth 5, deep. Consistent with the depth rule on line 64.
   - ResNet-50 (line 66): published 2015; 49 convolution layers (1 + 16 blocks x 3) plus 1
     fully connected = 50 layers with weights. This corrects the lecture's "50 hidden
     layers" (00:18:17), as the topic map asked.
   - Line 64 reconciles slide 10's "three or more layers" with the lecture's own rule
     correctly: not counting the input layer, three or more means at least two hidden.
   - Line 79 ("Nothing is added to the input on the way") correctly replaces the lecture's
     "get more, additional information about the features" (01:10:24): a layer can only
     keep or lose information about its input.
   - Java snippet (lines 103 to 104): compiles as written if `layer1`, `layer2`, `output`
     are `Function<double[], double[]>`; the comment's nesting order is right.
   - Figure `layers`: 3 inputs, 4 hidden, 1 output; 16 wires (12 + 4), every pair joined,
     ends trimmed to the circle edges; labels clear of each other and of the edge.
   - Figure `depth`: rows have 1, 2 and 6 hidden columns and are labelled 3, 4 and 8
     layers, which matches; wire counts 12, 21 and 57 are right for fully connected 3-wide
     layers.
   - Figure `fields`: nesting and the dashed data science box match slide 11 (it overlaps
     ML, NN and DL, crosses the AI ring, and reaches outside AI). Text widths fit their boxes.
   - Figure `chain`: boxes, subscripts and the bottom line match the formula on line 95
     and the prose on line 98.
   - All eight links to earlier posts resolve to files that exist, and the linked posts
     teach what the post says they do (feature construction with BMI, a row as a point
     with one axis per feature, $\theta_0$ as the intercept, the layer-of-neurons heading).

## B. Missing

1. **Line 20: the list of what data science adds leaves out probability**, which the
   transcript names (01:13:28: "mathematics, statistics, probability, data structures,
   databases and optimisation"). Programming comes from the slide's ink, so both lists
   together give seven. Fix: add "probability" to the list.

Nothing else of substance from the ranges or slides 10 to 13 is missing. The topic map
lists no kept questions for this post; the 00:40:12 formula is used (lines 85, 98 and
the `chain` figure).

## C. Order of terms

1. **"Feature" is used on lines 32 and 45 and only reminded on line 75.** Fix: move the
   one-line reminder ("a feature is a column of the data", with the link) to line 45,
   where "one node per feature" first needs it.
2. **Line 18 names training, the loss, gradient descent and overfitting with no links.**
   The topic map asks for a one-line reminder and a link for terms taught elsewhere. Fix:
   link at least gradient descent (`introduction-to-machine-learning/week-04/03-gradient-descent`)
   and overfitting (`introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting`).

## D. The reader

1. **Line 98 carries five ideas in one paragraph**: what $f_k$ means, that $x$ and $h_k$
   are vectors, why the functions are numbered, that $n+1$ is the depth, and the
   shorthand. Combined with A2, this is the paragraph most likely to lose the reader. Fix:
   split it after "that is why the functions are numbered" and put the depth count and the
   shorthand (with the A2 fix) in their own short paragraph.
2. **Lines 72 and 77: edges, then parts, then faces** is presented as what "is found" in
   trained image networks. That is true of convolutional networks trained on images, and
   much less clean in a fully connected network like the one in the `layers` figure just
   above. Fix: say "in trained image networks (mostly convolutional ones, from the next
   post)" so the reader does not expect the house price network to do the same.

No analogy misleads; the Java pipeline (line 100) fits and its limit is stated (line 107).
Nothing talks down about software.

## E. Site rules

Clean: three front matter fields, no character drawing, no `text` blocks, tokens only in
the figures (`fill-opacity` and `stroke-width` are not colours or fonts), no formula
taller than a line inside a sentence, no mention of the lecture, instructor, slides or
exam, no names, and every link uses a real file name.

## G. Visuals

1. **Figure `depth`: wires are drawn at stroke width 0.75 with opacity 0.55.** At 320
   wide the figure is about 250 px, so lines are about 0.6 px and faint, and in dark mode
   the many crossings may read as grey haze. Fix: stroke width 1 and opacity 0.7, as in
   the `layers` figure, and check at 320 in both themes.
2. **Figure `chain` uses two text levels without a reason**: the equations for $h_1$ and
   $h_2$ are `fig-text` (strong) and those for $h_n$ and $\hat{y}$ are `fig-note`
   (muted), so the figure suggests the first two matter more. Fix: one class for all four
   equations, keeping the strong level for the bottom line only.
3. **Figure `features` says "layer 3" for faces; caption and line 77 say "a later one".**
   Small, but the figure implies exactly three hidden layers. Fix: label the last panel
   "later layer", or say "layer 3" in the caption.
4. `figure-check.py`: label "1 hidden: shallow" is 17 characters (aim 16). It fits, so
   this can stay.
5. Line 55 asks the reader to decide which network is deep "before reading the labels",
   but the labels sit right above each drawing and are read at once. Fix: drop the
   prompt, or move "shallow" and "deep" out of the figure and into the caption.

Each idea has its picture before its text, and no figure carries more than one idea. All
labels render at 11.2 px at 375 and 9.2 px at 320, the site's floor.

## F. Overlap

Clean. Only this post exists so far; the brief mentions of backpropagation (line 109) and
recurrent networks (line 111) point forward to posts 05 and 02 without teaching them.

## What I was unsure of

- Line 64: slide 10's "three or more layers" comes from a common online definition whose
  source counts the input and output layers ("more than three layers, inclusive of input
  and output"). The post's reading (input not counted) is consistent with its own rule,
  but the original wording is ambiguous; the post does not claim a source, so it may stand.
- Line 66: "The same family goes up to 152 layers" is right for the ImageNet models; the
  original paper also trained a 1,202-layer version on a small data set. Probably not worth
  adding.
- Line 47: the lecture calls the hidden layer itself the latent space (00:15:08); the post
  calls it the space of the hidden layer's values. The post's version is the usual meaning
  and I think it is right, but it differs from the lecture's wording.
- G1 is judged from the numbers only; I did not render the page.
