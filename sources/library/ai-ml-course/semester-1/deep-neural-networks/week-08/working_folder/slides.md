# Slides 1 to 199: Deep Neural Networks, module 6: Convolutional Neural Networks

Typed out from `module6-cnn.pdf` ("Deep Neural Network, Module # 6: CNN", 199 pages, the
"Interactive Final" deck). The instructor posted it under "Lecture 7 and 8":
it serves the week 7 class (2026-12-13, which started CNNs) and the week 8 class
(2026-12-20). The deck is a LaTeX Beamer
PDF. Each page was rendered to a picture and its text extracted; every page with a diagram,
a table, a matrix or a formula was looked at as a picture, and the formulas below were
rebuilt from the pictures.

Notes on this copy:

- Every page carries a footer band in yellow, light blue and red with "Deep Neural
  Network" and "N / 199", and a faint BITS crest behind the text. They are not repeated
  below. The title page also carries the BITS Pilani logo and a drawing of the clock tower.
- Page 2 names the author of the deck. The name is left out; published researchers and
  sources cited on the slides (Fei-Fei Li, Justin Johnson and Serena Yeung's course
  slides; Akka Zemmari's slides; Viola and Jones; Andrej Karpathy) are kept.
- There is no handwritten ink anywhere in these pages.
- Pages 3, 8, 19 and 38 are the table of contents, used as section dividers with the
  current section highlighted. The full list is typed out once, on page 3.
- Many pages are "builds": the same slide shown again with one more step revealed (the
  "Quick Check" and "Class Exercise" pages, and the step-by-step convolution on pages 41
  to 47). Each build page has its own heading below, with only what it adds.
- Convolution in this deck is cross-correlation (no kernel flip), as page 39 says. All
  worked maps below were recomputed that way.
- Three printed values in the feature maps of pages 46 to 48 are wrong (see the
  `[check: ...]` notes on pages 46 and 48). Everything else that is worked out in these
  pages checks out, apart from small notes on pages 55, 73 and 98.

## Slide 1: Deep Neural Network, Module # 6: CNN

DEEP NEURAL NETWORK
MODULE # 6: CNN

DNN Team, BITS Pilani WILP

Picture: title page. Not worth keeping.

## Slide 2: Acknowledgement

With grateful acknowledgement to the authors who have generously made their course
materials freely available online. (The line naming the deck's author is left out.)

Picture: none.

## Slide 3: Table of Contents

1. Computer Vision Tasks
2. Image Basics and Image Classification Challenges
3. Introduction to Convolutional Networks
4. CNN Components
5. CNN Architecture Design
6. Popular CNN Architectures
7. Transfer Learning
8. CNN Applications
9. Implementation Considerations
10. Summary

Picture: none. (The same list returns as a section divider on pages 8, 19 and 38 within
this part, with the current section highlighted.)

## Slide 4: Image Classification

Picture: two cat photos, one labelled "64x64 x3", each with an arrow to "Cat? (0/1)"
(binary classification). Beside them, photos of an elephant, a blue jay and a sunflower,
with lines to "Classify into 3 classes" (multi-class classification).

## Slide 5: Face Detection

Picture: a group photo with a green box around each face, labelled "Face Detection, Viola
& Jones, 2001", with small inset Haar-like features (black and white rectangles) laid over
a face. Credit: Fei-Fei Li, Justin Johnson and Serena Yeung.

## Slide 6: Object Recognition

Picture: a street scene with coloured boxes and labels with scores (person 0.998, umbrella
0.910, motorcycle, handbag, chair, bench, dog). A small print under the photo cites He,
Zhang, Ren and Sun, "Deep Residual Learning for Image Recognition", and Ren, He, Girshick
and Sun, "Faster R-CNN". Source label: "Derin-Renme-Nedir-Akademik-Biliim-2016".

## Slide 7: Image Captioning

Picture: a photo of a man in a straw hat feeds a CNN; the CNN's output feeds a recurrent
network that reads START, "straw", "hat" and writes "straw", "hat", END. Weights marked
$W_{hi}$, $W_{hh}$, $W_{oh}$. Credit: Andrej Karpathy, Fei-Fei Li.

## Slide 8: Table of Contents

Section divider: 2, Image Basics and Image Classification Challenges.

## Slide 9: Digital Grayscale Image

Pixel intensities $= I(x, y)$

Picture: a low-resolution handwritten "8" in grey levels, the same picture with each
pixel's value (0 to 255) printed on it, and the bare grid of numbers. Source:
https://mozanunal.com/2019/11/img2sh/

## Slide 10: Digital Color Image

Picture: a colour painting of trees, with a zoomed-in patch showing three stacked grids of
values between 0 and 1, labelled Red, Green and Blue (one grid per channel). Source:
https://www.mathworks.com/help/matlab/creating_plots/image-types.html

## Slide 11: Image Classification - Challenges

**Image Classification**: A core task in Computer Vision

(assume given set of discrete labels) {dog, cat, truck, plane, ...}

Picture: a photo of a cat, an arrow, "cat". Credit: Fei-Fei Li, Justin Johnson and Serena
Yeung.

## Slide 12: Image Classification - Challenges

**The Problem**: Semantic Gap

What the computer sees: an image is just a big grid of numbers between [0, 255]:
e.g. 800 x 600 x 3 (3 channels RGB)

Picture: the same cat photo, with a small square zoomed into a grid of numbers. Credit:
Fei-Fei Li, Justin Johnson and Serena Yeung.

## Slide 13: Image Classification - Challenges

Pixelated Images / Larger Images

- A 50x50 Image requires 2500 input dimensions.
- A HD image 1920x1080 is about 2 million inputs. (2 Mega Pixels)

Picture: the Mona Lisa twice, once heavily pixelated and once at full resolution.

## Slide 14: Image Invariance - Challenges

Object can appear anywhere in the image.

Picture: two boxes, Image A with a black cat silhouette at the bottom right and Image B
with the cat at the top left. "Model predicts "cat" for both images!" Source:
https://penkovsky.com/neural-networks/day5/

## Slide 15: Image Equivariance - Challenges

Changes to the input predictably (equivalently) should not affect the output.

Picture: a commuting square. Top left, an image $I(x)$ of a figure in a yoga pose; an arrow
$\pi$ shifts it to $\pi[I]$ (the figure moved right). Down arrows $f$ map each image to a
set of red dots (features), $f(I)$ and $f(\pi[I])$; an arrow $\psi$ shifts the dots the same
way: $f(\pi[I]) = \psi[f(I)]$. Source:
https://towardsdatascience.com/translational-invariance-vs-translational-equivariance-f9fbc8fca63a

## Slide 16: Image Classification - Solution

Picture: two pipelines. Top: cat photo $\to$ "Feature Extraction" (a small histogram) $\to f
\to$ "Classifier: SVM / Shallow NN" $\to$ Cat? (0/1), with a blue "training" arrow going
back only from the classifier. Bottom: cat photo $\to$ "Deep Convolutional Neural Network"
$\to$ Cat? (0/1). (Hand-made features plus a trained classifier, against one network that
learns both.)

## Slide 17: Quick Check: Why Not a Plain MLP?

**Question.** A $224 \times 224 \times 3$ colour image is flattened and fed to a fully
connected layer with 1000 neurons. How many parameters does this one layer have?

Picture: none.

## Slide 18: Quick Check: Why Not a Plain MLP? (answer)

Same question as slide 17, plus:

- Inputs: $224 \times 224 \times 3 = 150{,}528$
- Parameters: $150{,}528 \times 1000 + 1000 = 150{,}529{,}000$ (about 150 million, for one
  layer)
- Compare: a $3 \times 3$ convolution with 64 filters needs
  $(3 \cdot 3 \cdot 3 + 1) \times 64 = 1{,}792$ parameters, *whatever the image size*.

**Discuss.** Which two ideas make this $80{,}000\times$ difference possible? **Local
connectivity** and **parameter sharing**.

Picture: none. (Checked: 150,529,000 and 1,792 are right; the ratio is about 84,000, so
"80,000x" is a fair round figure.)

## Slide 19: Table of Contents

Section divider: 3, Introduction to Convolutional Networks.

## Slide 20: What is a Convolutional Neural Network?

**Definition.** A Convolutional Neural Network (CNN) is a specialized type of deep neural
network designed to process data with a grid-like topology, such as images, where spatial
relationships between data points are important.

**Core Insight.** CNNs mimic the visual cortex by detecting simple patterns (edges,
corners) in early layers and combining them into complex objects (faces, cars) in deeper
layers.

Picture: none.

## Slide 21: Why Convolutional Networks?

**Why CNNs for Images?**

- **Translation Invariance:** Object recognition regardless of position
- **Local Patterns:** Detect edges, textures, and shapes locally
- **Hierarchical Features:** Low-level $\to$ Mid-level $\to$ High-level features
- **Parameter Efficiency:** Fewer parameters than fully connected networks
- **Computational Efficiency:** Parallel processing of convolutions

Picture: none.

## Slide 22: Why CNN for Images - Locality

- Some patterns are much smaller than the whole image.

Picture: a bird photo with a small red box on its beak; the boxed patch is fed to a single
neuron (a sum and an S-shaped activation), labelled "beak" detector, under the banner
"Connecting to small region with less parameters". Courtesy: Akka Zemmari.

## Slide 23: Why CNN for Images - Locality

Same as slide 22, plus: "A neuron does not have to see the whole image to discover the
pattern."

## Slide 24: Why CNN for Images - Translation Invariance

- Same pattern may appear in different regions.

Picture: two bird photos, one with the beak at the upper left and one with the beak in the
middle, each feeding its own neuron: an "upper-left beak" detector and a "middle beak"
detector. A red double arrow between them: "Do almost the same thing. They can use the same
set of parameters." Courtesy: Akka Zemmari.

## Slide 25: Why CNN for Images - Scale Invariance

- Sub-sampling the pixels will not change the object.
- We can sub-sample the image to make it smaller.
- Less parameters for the network to process the image.

Picture: a large photo of a bluebird labelled "bird", an arrow marked "subsampling", and a
smaller copy, still "bird". Courtesy: Akka Zemmari.

## Slide 26: The Whole CNN

Picture: a kitten photo flows down through Convolution $\to$ Max Pooling $\to$ Convolution
$\to$ Max Pooling (bracketed "Can repeat many times"), then Flatten, then a "Fully
Connected Feedforward network" whose outputs read "cat dog ......". Courtesy: Akka Zemmari.

## Slide 27: The Whole CNN

Same diagram as slide 26, with three labels added beside it:

- Property 1: Some patterns are much smaller than the whole image
- Property 2: The same patterns appear in different regions.
- Property 3: Subsampling the pixels will not change the object

## Slide 28: The Whole CNN

Same as slide 27, with Properties 1 and 2 shaded together and blue lines from them to the
two Convolution boxes (convolution answers properties 1 and 2).

## Slide 29: The Whole CNN

Same as slide 28, plus orange lines from Property 3 to the two Max Pooling boxes (pooling
answers property 3). Heading in the picture: "The whole CNN".

## Slide 30: Key Principles of CNNs

**Three Key Principles**

1. Local Connectivity (Sparse Interactions)
   - Each neuron connects only to a local region of the input
   - Receptive field concept
2. Parameter Sharing
   - Same filter/kernel used across entire input
   - Dramatically reduces parameters
3. Equivariant Representations
   - If input shifts, output shifts correspondingly
   - Built-in translation equivariance

Picture: none.

## Slide 31: CNN Key Characteristics

- Convolutional Layers: Apply learnable filters to detect local features
- Pooling Layers: Reduce spatial dimensions and provide translation invariance
- Hierarchical Learning: Build complex features from simple ones
- Parameter Sharing: Same filter applied across entire input
- Sparse Connectivity: Each neuron connects to local region only

Picture: none.

## Slide 32: How CNN Achieves Image Classification

**Hierarchical Feature Learning Process.** CNNs achieve image classification through a
hierarchical feature extraction process, where each layer builds increasingly complex
representations from simpler ones.

Picture: five columns of feature-visualisation images from a trained network (GoogLeNet,
as in the "Feature Visualization" article by Olah and others): Edges (layer conv2d0),
Textures (layer mixed3a), Patterns (layer mixed4a), Parts (layers mixed4b and mixed4c),
Objects (layers mixed4d and mixed4e). Each column looks more like real object parts than
the one before.

## Slide 33: Hierarchical Feature Learning

Deep networks learn increasingly complex features:

Layer 1 (Edges, Corners, Colors; low-level features) $\to$ Layer 2 (Textures, Patterns,
Parts; mid-level features) $\to$ Layer 3 (Objects, Faces, Scenes; high-level features)

Example: Face Detection

- Layer 1: Detects edges at various orientations
- Layer 2: Combines edges into facial features (eyes, nose, mouth)
- Layer 3: Combines features into complete face

Picture: three coloured boxes, Layer 1 to Layer 3, joined by arrows with the feature
words beside them.

## Slide 34: CNN Architecture

**Architecture Pattern**

INPUT $\to$ [CONV $\to$ ACTIVATION $\to$ POOL] $\times$ N $\to$ FC $\to$ OUTPUT

Picture: a row of blocks shrinking left to right, with their shapes: Input $32\times32\times3$
$\to$ Conv1 $28\times28\times6$ $\to$ Pool1 $14\times14\times6$ $\to$ Conv2 $10\times10\times16$
$\to$ Pool2 $5\times5\times16$ $\to$ FC 120 $\to$ Output 10. (A LeNet-style network; the
shapes fit $5\times5$ convolutions with no padding and $2\times2$ pooling with stride 2.)
Saved as `slides/slide-34-cnn-shapes.png`.

## Slide 35: CNN - Layer-by-Layer Breakdown

**Early Layers (1-2)**

- Purpose: Detect low-level features
- Features: Edges, corners, lines
- Filters: Small ($3\times3$, $5\times5$)
- Receptive Field: Local, small regions

**Middle Layers (3-4)**

- Purpose: Combine low-level features
- Features: Shapes, textures, patterns
- Complexity: Medium-level abstractions
- Receptive Field: Larger regions

Picture: none.

## Slide 36: CNN - Layer-by-Layer Breakdown

**Deep Layers (5+)**

- Purpose: Detect object parts
- Features: Wheels, faces, eyes, ears
- Complexity: High-level semantics
- Receptive Field: Large image regions

**Fully Connected Layers**

- Purpose: Final classification decision
- Input: Feature vector from conv layers
- Output: Class probability scores
- Function: Combine all learned features

Picture: none.

## Slide 37: The Classification Process

1. Feature Extraction: Convolutional layers progressively extract features of increasing
   complexity
2. Spatial Reduction: Pooling layers reduce spatial dimensions while preserving important
   information
3. Feature Combination: Deeper layers combine simpler features to recognise complex
   patterns
4. Decision Making: Fully connected layers use the extracted features to make the final
   decision
5. Output: Softmax produces a probability distribution over classes

**Key Insight.** Each layer acts as a feature detector that becomes increasingly
sophisticated: early layers detect simple patterns, later layers detect objects by
combining them.

Picture: none.

## Slide 38: Table of Contents

Section divider: 4, CNN Components.

## Slide 39: 2D Convolution Operation

**Cross-Correlation (Used in Deep Learning)**

$$(I \star K)(i, j) = \sum_m \sum_n I(i+m, j+n) \cdot K(m, n)$$

In practice, deep learning frameworks implement cross-correlation but call it
"convolution".

- Input: Feature map/image $I$
- Kernel/Filter: Learnable parameters $K$
- Output: Feature map showing detected patterns

Picture: none.

## Slide 40: 2D Convolution Operation

Input Image $6 \times 6$ (the 1s are printed in blue):

$$X = \begin{bmatrix}
1&0&0&0&0&1\\
0&1&0&0&1&0\\
0&0&1&1&0&0\\
1&0&0&0&1&0\\
0&1&0&0&1&0\\
0&0&1&0&1&0
\end{bmatrix}$$

Kernel / Filter 1 and Kernel / Filter 2:

$$F_1 = \begin{bmatrix} 1&-1&-1\\ -1&1&-1\\ -1&-1&1 \end{bmatrix} \qquad
F_2 = \begin{bmatrix} -1&1&-1\\ -1&1&-1\\ -1&1&-1 \end{bmatrix}$$

"These values inside the matrix are to be learned by the network. We call these as
parameters or weights."

Property 1: Each filter detects a small pattern ($3 \times 3$).

Picture: the input grid and the two filters as coloured tables (Filter 1 pink, a diagonal
pattern; Filter 2 blue, a vertical line pattern).

## Slide 41: Convolution Operation

Same input and Filter 1 as slide 40. "Start at top left corner. Perform element wise
product and add all the values."

Output so far: 3

Picture: the top-left $3\times3$ window of the input shaded grey; one pink output circle,
3.

## Slide 42: Convolution Operation

"Slide by one pixel towards right. Perform element wise product and add all the values."

Output so far: 3, $-1$

Picture: the window moved one column right.

## Slide 43: Convolution Operation

stride $s = 1$. "Slide by one pixel towards right."

Output so far: 3, $-1$, $-3$

## Slide 44: Convolution Operation

stride $s = 1$. "Slide by one pixel towards right."

Output so far: 3, $-1$, $-3$, $-1$ (the first row is done)

## Slide 45: Convolution Operation

stride $s = 1$. "Jump to next row, left most pixel. The filter has to completely
superimpose the pixels of input. NOT PARTIALLY."

Output so far: first row 3, $-1$, $-3$, $-1$; second row starts $-3$.

Picture: the window at rows 2 to 4, columns 1 to 3.

## Slide 46: Convolution Operation

stride $s = 1$. "After sliding through the entire image."

Output Feature Map (Filter 1), as printed:

$$\begin{bmatrix}
3&-1&-3&-1\\
-3&-1&0&-3\\
-3&-2&0&1\\
3&-2&-2&-1
\end{bmatrix}$$

[check: two entries are wrong. Row 2, column 2 should be $1$, not $-1$: the window (rows 2
to 4, columns 2 to 4) is $\begin{bmatrix}1&0&0\\0&1&1\\0&0&0\end{bmatrix}$, giving
$1 + 1 - 1 = 1$. Row 3, column 2 should be $-3$, not $-2$: the window (rows 3 to 5,
columns 2 to 4) is $\begin{bmatrix}0&1&1\\0&0&0\\1&0&0\end{bmatrix}$, giving
$-1 - 1 - 1 = -3$. The correct map is
$\begin{bmatrix}3&-1&-3&-1\\-3&1&0&-3\\-3&-3&0&1\\3&-2&-2&-1\end{bmatrix}$, which is
also the map in the well-known original of this example. Every other entry checks out.]

Picture: the input with the last (bottom-right) window shaded, Filter 1, and the 16
output values as pink circles. Saved as `slides/slide-46-feature-map.png` (redraw with the
corrected values).

## Slide 47: Convolution Operation

Same map as slide 46. Two input stretches are marked with red diagonal lines: the
diagonal 1, 1, 1 at the top left (rows 1 to 3) and the diagonal at rows 4 to 6. The two
output cells that see them, top-left (3) and bottom-left (3), are boxed in blue.

"Property 2 is satisfied." (The same pattern in two places gives the same high value:
one filter finds it anywhere.)

## Slide 48: Convolution Operation

stride $s = 1$. Same input; both filters applied.

Filter 1 map, as on slide 46 (same two errors):
$\begin{bmatrix}3&-1&-3&-1\\-3&-1&0&-3\\-3&-2&0&1\\3&-2&-2&-1\end{bmatrix}$

Filter 2 map, as printed:

$$\begin{bmatrix}
-1&-1&-1&-1\\
-1&-1&-2&-1\\
-1&-1&-2&1\\
-1&0&-4&3
\end{bmatrix}$$

"Feature Maps": two filters give two feature maps, stacked.

[check: in the Filter 2 map, row 2, column 4 should be $1$, not $-1$: the window (rows 2
to 4, columns 4 to 6) is $\begin{bmatrix}0&1&0\\1&0&0\\0&1&0\end{bmatrix}$; against
$F_2$'s columns $(-1, 1, -1)$ the rows give $1$, $-1$, $1$, total $1$. The correct map is
$\begin{bmatrix}-1&-1&-1&-1\\-1&-1&-2&1\\-1&-1&-2&1\\-1&0&-4&3\end{bmatrix}$. The other
entries check out.]

Picture: the two maps drawn as overlapping pink (Filter 1) and blue (Filter 2) circles,
showing the two maps stacked as a depth of 2.

## Slide 49: Class Exercise: Compute a Feature Map

Input $X$ ($5 \times 5$) and kernel $K$ ($3 \times 3$), stride 1, no padding:

$$X = \begin{bmatrix}
3&3&3&0&0\\
3&3&3&0&0\\
3&3&3&0&0\\
3&3&3&0&0\\
3&3&3&0&0
\end{bmatrix} \qquad
K = \begin{bmatrix} 1&0&-1\\ 1&0&-1\\ 1&0&-1 \end{bmatrix}$$

1. Output size?
2. Position (0,0)?
3. Position (0,1)?
4. Full map?

Picture: none.

## Slide 50: Class Exercise: Compute a Feature Map (answer)

Same question as slide 49, with answers in red:

1. Output size? $(5-3)/1 + 1 = 3$, so $3 \times 3$
2. Position (0,0)? each row $3 - 3 = 0$, so 0
3. Position (0,1)? each row $3 - 0 = 3$, so 9
4. Full map?
   $$\begin{bmatrix} 0&9&9\\ 0&9&9\\ 0&9&9 \end{bmatrix}$$

**Interpret:** the large values sit exactly where brightness drops from left to right.
This kernel is a **vertical edge detector**.

Picture: none. (Checked: the map is right.)

## Slide 51: What is a Feature Map?

**Definition.** A feature map (or activation map) is the output produced when a
convolutional filter is applied to an input image or previous layer's output.

Key Concepts:

- Each filter detects a specific pattern (edges, textures, shapes)
- Output of convolution = feature map showing *where* pattern was detected
- High values in feature map = strong pattern presence
- Low values = weak or absent pattern

Mathematical Form:

$$\text{Feature Map}_k(i, j) = \sum_m \sum_n I(i+m, j+n) \cdot K_k(m, n) + b_k$$

where $K_k$ is the $k$-th filter and $b_k$ is its bias.

Picture: none.

## Slide 52: Feature Maps: Visual Example

Different Filters $\to$ Different Feature Maps

Input Image:

$$\begin{bmatrix}
1&0&0&0&0&0\\
0&1&0&1&1&1\\
0&0&1&0&0&0\\
1&0&0&0&1&0\\
0&1&0&0&1&0\\
0&0&1&0&1&0
\end{bmatrix}$$

Filter 1: Vertical Edge Detector
$\begin{bmatrix}-1&0&1\\-1&0&1\\-1&0&1\end{bmatrix}$ $\Rightarrow$ Vertical edges
highlighted

Filter 2: Horizontal Edge Detector
$\begin{bmatrix}-1&-1&-1\\0&0&0\\1&1&1\end{bmatrix}$ $\Rightarrow$ Horizontal edges
highlighted

Key Insight: Different filters create different feature maps, each capturing different
aspects of the input.

Picture: the input grid and the two filters as small tables; no output maps are shown.
(The input differs from slide 40's in its first two rows.)

## Slide 53: Multiple Feature Maps in CNNs

Single Convolutional Layer with Multiple Filters:

Input $32 \times 32 \times 3$ $\to$ 64 Filters $3 \times 3$ $\to$ 64 Feature Maps
$30 \times 30 \times 64$

Important:

- Number of filters = Number of output feature maps
- Each feature map = One filter's response across entire input
- Stack of feature maps = 3D volume (height $\times$ width $\times$ channels)

Picture: a blue input block, a small stack of pink filters, a stack of green feature
maps. (Checked: $32 - 3 + 1 = 30$.)

## Slide 54: Receptive Field: Definition

**Definition.** The receptive field of a neuron is the region in the input image that
affects that neuron's activation value.

Key Concepts:

- Receptive field grows with network depth
- Early layers: small receptive fields (local patterns)
- Deep layers: large receptive fields (global context)
- Determined by kernel size, stride, and pooling

Importance:

- Small receptive field: Cannot capture large objects
- Large receptive field: Better context understanding
- Trade-off: Computational cost vs. context

Picture: none.

## Slide 55: Receptive Field: Visual Example

How Receptive Field Grows Through Layers

Input Image $10 \times 10$ $\to$ Layer 1 ("Each neuron sees $3 \times 3$", "$3 \times 3$ RF")
$\to$ Layer 2 ("Each neuron sees $7 \times 7$", "$7 \times 7$ RF")

Pattern: Receptive field size approximately doubles with each layer (depends on
architecture).

Picture: a $10\times10$ grid with a pink $3\times3$ patch, a red arrow to one cell of a
Layer 1 grid, a blue arrow from a patch of Layer 1 to a green Layer 2 square.

[check: the figure does not say what kernel or stride Layer 2 uses. With two $3\times3$
convolutions at stride 1 (the case on slide 56) a Layer 2 neuron sees $5 \times 5$, not
$7 \times 7$; at stride 1 the receptive field grows by 2 per layer (linearly), it does not
double. Reaching $7\times7$ in two layers needs a stride or pooling in between, for
example $3\times3$ stride 2 then $3\times3$: $3 + 2 \times 2 = 7$.]

## Slide 56: Receptive Field: Calculation

Formula for receptive field in layer $l$:

$$RF_l = RF_{l-1} + (K_l - 1) \times \prod_{i=1}^{l-1} S_i$$

- $RF_l$ = Receptive field at layer $l$
- $K_l$ = Kernel size at layer $l$
- $S_i$ = Stride at layer $i$

Example: Sequential $3\times3$ convolutions with stride 1

- Layer 1: $RF_1 = 3$
- Layer 2: $RF_2 = 3 + (3-1) \times 1 = 5$
- Layer 3: $RF_3 = 5 + (3-1) \times 1 = 7$
- Layer 4: $RF_4 = 7 + (3-1) \times 1 = 9$

Key Insight: Stacking small kernels ($3\times3$) is more efficient than using large
kernels ($9\times9$) while achieving the same receptive field!

Picture: none. (Checked.)

## Slide 57: Class Exercise: Receptive Field

Network: Conv $3 \times 3$ (s=1) $\to$ MaxPool $2 \times 2$ (s=2) $\to$ Conv $3 \times 3$
(s=1) $\to$ Conv $3 \times 3$ (s=1)

Use $RF_l = RF_{l-1} + (K_l - 1) \times J_{l-1}$, where the jump $J$ is the product of
earlier strides.

| Layer | $K$, $s$ | Jump $J$ (after) | RF |
|---|---|---|---|
| Conv1 | 3, 1 | | |
| Pool | 2, 2 | | |
| Conv2 | 3, 1 | | |
| Conv3 | 3, 1 | | |

Picture: none.

## Slide 58: Class Exercise: Receptive Field

Same as slide 57, with the Conv1 row filled: jump 1, RF 3.

## Slide 59: Class Exercise: Receptive Field

Adds the Pool row: jump 2, RF $3 + 1 \times 1 = 4$.

## Slide 60: Class Exercise: Receptive Field

Adds the Conv2 row: jump 2, RF $4 + 2 \times 2 = 8$.

## Slide 61: Class Exercise: Receptive Field

Adds the Conv3 row: jump 2, RF $8 + 2 \times 2 = 12$. The full table:

| Layer | $K$, $s$ | Jump $J$ (after) | RF |
|---|---|---|---|
| Conv1 | 3, 1 | 1 | 3 |
| Pool | 2, 2 | 2 | $3 + 1 \times 1 = 4$ |
| Conv2 | 3, 1 | 2 | $4 + 2 \times 2 = 8$ |
| Conv3 | 3, 1 | 2 | $8 + 2 \times 2 = 12$ |

(Checked.)

## Slide 62: Class Exercise: Receptive Field

Same table, plus: "Think: remove the pooling layer. What is the RF after three convs?"

## Slide 63: Class Exercise: Receptive Field

Same, plus the answer: "7. Pooling makes every later layer grow the RF twice as fast."
(Checked: $3, 5, 7$.)

## Slide 64: Learning a Kernel: Overview

**Key Question.** How does the network learn what values to put in the convolutional
kernels/filters?

Answer: Through Gradient Descent!

- Kernel weights are learnable parameters (like weights in fully connected layers)
- Initialized randomly (or with specific strategies)
- Updated via backpropagation and gradient descent
- Network learns kernels that minimize the loss function

Process: Random kernels $\xrightarrow{\text{Training}}$ Meaningful edge/texture/pattern
detectors

Picture: none.

## Slide 65: Kernels as Parameters

Convolutional layer parameters: for a filter of size $K \times K$ with $C_{in}$ input
channels:

$$\text{Parameters per filter} = K \times K \times C_{in} + 1$$

(The $+1$ is for the bias term)

Example: $3\times3$ filter, 64 input channels

- Weights: $3 \times 3 \times 64 = 576$
- Bias: 1
- Total: 577 learnable parameters per filter

Gradient Descent Update:

$$K_{new} = K_{old} - \eta \frac{\partial \mathcal{L}}{\partial K}$$

where $\mathcal{L}$ is the loss function and $\eta$ is the learning rate.

Picture: none.

## Slide 66: What Do Learned Kernels Look Like?

Layer 1: Low-level feature detectors

Vertical Edge $\begin{bmatrix}-1&0&1\\-1&0&1\\-1&0&1\end{bmatrix}$, Horizontal Edge
$\begin{bmatrix}-1&-1&-1\\0&0&0\\1&1&1\end{bmatrix}$, Diagonal Edge
$\begin{bmatrix}0&-1&-1\\1&0&-1\\1&1&0\end{bmatrix}$

Characteristics of learned kernels:

- First layers: Edge detectors at various orientations and scales
- Middle layers: Texture and pattern detectors (blob detectors, corner detectors)
- Deep layers: Complex pattern detectors (harder to visualize)

Important: The network discovers these patterns automatically from data!

Picture: none. (The extracted text garbles the diagonal kernel; the values above are from
the picture.)

## Slide 67: Learning Kernels: Backpropagation Through Convolution

Forward Pass:

$$\text{Output}(i, j) = \sum_m \sum_n \text{Input}(i+m, j+n) \cdot K(m, n) + b$$

Backward Pass (Gradient Calculation):

Gradient w.r.t. kernel weights:

$$\frac{\partial \mathcal{L}}{\partial K(m, n)} = \sum_i \sum_j
\frac{\partial \mathcal{L}}{\partial \text{Output}(i, j)} \cdot \text{Input}(i+m, j+n)$$

Gradient w.r.t. bias:

$$\frac{\partial \mathcal{L}}{\partial b} = \sum_i \sum_j
\frac{\partial \mathcal{L}}{\partial \text{Output}(i, j)}$$

Key Insight: Gradient computation is also a convolution-like operation!

Picture: none.

## Slide 68: Padding

**Why Padding?**

- Without padding: Output size = Input size - Kernel size + 1
- Information at borders gets less attention
- Deep networks would shrink feature maps rapidly

**Types of Padding**

- Valid Padding: No padding (output smaller than input)
- Same Padding: Pad to keep output size = input size
- Full Padding: Maximum padding

**Same Padding Calculation.** For kernel size $k$ and stride $s = 1$:
Padding $= (k-1)/2$

Picture: none.

## Slide 69: Convolution with Padding

Input Image with padding $8 \times 8$ (slide 40's input with a border of zeros, shown in
green), $*$ Filter1:

$$\begin{bmatrix}
0&0&0&0&0&0&0&0\\
0&1&0&0&0&0&1&0\\
0&0&1&0&0&1&0&0\\
0&0&0&1&1&0&0&0\\
0&1&0&0&0&1&0&0\\
0&0&1&0&0&1&0&0\\
0&0&0&1&0&1&0&0\\
0&0&0&0&0&0&0&0
\end{bmatrix} * \begin{bmatrix} 1&-1&-1\\ -1&1&-1\\ -1&-1&1 \end{bmatrix}$$

Picture: the padded grid and the filter. No output is shown. [check: the slide stops here.
With padding 1 the output is $6 \times 6$, the same size as the input:
$\begin{bmatrix}2&-2&-1&1&-2&0\\-2&3&-1&-3&-1&-2\\-2&-3&1&0&-3&0\\2&-3&-3&0&1&-2\\-2&3&-2&-2&-1&-1\\-1&-2&2&-3&0&0\end{bmatrix}$;
the inner $4\times4$ is the corrected slide 46 map.]

## Slide 70: Stride

Stride determines how much the kernel moves at each step.

- Stride = 1: Move kernel one pixel at a time (standard)
- Stride = 2: Move kernel two pixels at a time (downsampling)
- Stride > 1: Reduces output size, acts as downsampling

**Output Size Calculation.** For input size $n$, kernel size $k$, padding $p$, stride $s$:

$$\text{Output size} = \frac{n + 2p - k}{s} + 1$$

Result must be an integer for valid convolution. So take floor of the result.

Picture: none.

## Slide 71: Convolution Operation with Stride

stride $s = 3$. Slide 40's input and Filter1.

Feature Map $2\times2$:

$$\begin{bmatrix} 3&-1\\ 3&-1 \end{bmatrix}$$

Picture: the $6\times6$ input split into four $3\times3$ blocks (two shades of blue on the
left, two of green on the right), each block giving one output circle in the same colour.
(Checked: $(6-3)/3 + 1 = 2$, and the four values are right.) Saved as
`slides/slide-71-stride-3.png`.

## Slide 72: Strided Convolution

- Standard Stride ($s = 1$): Move filter one pixel at a time
- Strided Convolution ($s > 1$): Skip pixels to downsample
- Output size formula:

$$O = \left\lfloor \frac{n + 2p - k}{s} \right\rfloor + 1$$

where $n$ = input size, $p$ = padding, $k$ = kernel size, $s$ = stride

Purpose of Strided Convolutions:

- Spatial downsampling: Reduce feature map size
- Replace pooling: Learn downsampling instead of fixed operation
- Computational efficiency: Fewer computations in subsequent layers
- Increase receptive field: Larger context per neuron

Picture: none.

## Slide 73: Strided Convolution: Example

Stride = 2 Example:

Input: $6 \times 6$ (cells numbered 1 to 36, with 1 to 6 on the bottom row and 31 to 36 on
the top row), $3 \times 3$ kernel, Output: $2 \times 2$ (stride=2), cells numbered 1 to 4.

With stride = 2: Output size $= \frac{6-3}{2} + 1 = 2$

Trade-off: Lose spatial resolution but gain computational efficiency

Picture: a red $3\times3$ window over cells 31-33, 25-27, 19-21 and a blue window two
columns over (33-35, 27-29, 21-23), with arrows to output cells 1 and 2.

[check: the printed working leaves out the floor: $\frac{6-3}{2} + 1 = 2.5$. With the
floor from slide 72, $\lfloor 1.5 \rfloor + 1 = 2$, so the answer 2 is right. The last
column and row (cells 6, 12, ..., 36 and 1 to 6) are never fully covered.]

Saved as `slides/slide-73-stride-2.png`.

## Slide 74: Class Exercise: Output Size Drill

$$\text{Output} = \left\lfloor \frac{n + 2p - k}{s} \right\rfloor + 1$$

Work out each row before the reveal.

| $n$ | $k$ | $p$ | $s$ | Output | Where you meet it |
|---|---|---|---|---|---|
| 32 | 5 | 0 | 1 | | |
| 32 | 3 | 1 | 1 | | |
| 227 | 11 | 0 | 4 | | |
| 224 | 7 | 3 | 2 | | |
| 28 | 2 | 0 | 2 | | |
| 32 | 4 | 0 | 3 | | |

Picture: none.

## Slide 75: Class Exercise: Output Size Drill

Adds row 1: 28, LeNet-style conv.

## Slide 76: Class Exercise: Output Size Drill

Adds row 2: 32, "Same" padding.

## Slide 77: Class Exercise: Output Size Drill

Adds row 3: 55, AlexNet conv1.

## Slide 78: Class Exercise: Output Size Drill

Adds row 4: 112, ResNet conv1.

## Slide 79: Class Exercise: Output Size Drill

Adds row 5: 14, $2 \times 2$ max pooling.

## Slide 80: Class Exercise: Output Size Drill

Adds row 6. The full table:

| $n$ | $k$ | $p$ | $s$ | Output | Where you meet it |
|---|---|---|---|---|---|
| 32 | 5 | 0 | 1 | 28 | LeNet-style conv |
| 32 | 3 | 1 | 1 | 32 | "Same" padding |
| 227 | 11 | 0 | 4 | 55 | AlexNet conv1 |
| 224 | 7 | 3 | 2 | 112 | ResNet conv1 |
| 28 | 2 | 0 | 2 | 14 | $2 \times 2$ max pooling |
| 32 | 4 | 0 | 3 | 10 | $28/3 = 9.33$, floor $\Rightarrow$ the last column is skipped |

(Checked, all six: $27+1$; $31+1$; $216/4 + 1$; $\lfloor 223/2 \rfloor + 1 = 111 + 1$;
$26/2 + 1$; $\lfloor 9.33 \rfloor + 1$.)

## Slide 81: Dilated (Atrous) Convolution

**Definition.** Dilated convolution (also called atrous convolution) inserts spaces
(holes) between kernel elements to increase receptive field without increasing
parameters.

Dilation rate $r$: Number of pixels between kernel elements

- $r = 1$: Standard convolution (no dilation)
- $r = 2$: One pixel gap between kernel elements
- $r = 3$: Two pixel gaps between elements

Effective receptive field:

$$k_{eff} = k + (k-1)(r-1)$$

where $k$ = kernel size, $r$ = dilation rate

Example: $3 \times 3$ kernel with $r = 2$ $\to$ effective $5 \times 5$ receptive field

Picture: none.

## Slide 82: Dilated Convolution: Visual Example

Standard vs. Dilated Convolution

Standard ($r = 1$), Receptive field: $3 \times 3$; Dilated ($r = 2$), Receptive field:
$5 \times 5$

Key Advantage: Same number of parameters (9), but larger receptive field!

Picture: two grids. Left, nine red dots packed in a $3\times3$ red box. Right, nine blue
dots spread with one-cell gaps inside a $5\times5$ blue box. Saved as
`slides/slide-82-dilated.png`.

## Slide 83: Dilated Convolution: Applications and Benefits

When to Use Dilated Convolutions:

- Semantic segmentation: Need large receptive field while maintaining resolution
- Dense prediction tasks: Object detection, depth estimation
- Audio processing: WaveNet uses dilated convolutions for sequence modeling

Benefits:

1. Larger receptive field without pooling or striding
2. Preserve spatial resolution (no downsampling)
3. Same parameter count as standard convolution
4. Multi-scale context by using different dilation rates

Trade-offs:

- May lose fine-grained local information
- Gridding artifacts possible (mitigated with varying dilation rates)
- Slightly more memory usage during forward pass

Picture: none.

## Slide 84: Strided vs. Dilated Convolution: Comparison

| Property | Strided Conv | Dilated Conv |
|---|---|---|
| Output size | Reduced | Same as input |
| Receptive field | Increased | Increased |
| Parameters | Same | Same |
| Downsampling | Yes | No |
| Resolution loss | Yes | No |
| Typical use | Classification | Segmentation |

Summary:

- Strided convolution: Reduce spatial dimensions, typically for classification
- Dilated convolution: Increase receptive field while maintaining resolution, for dense
  predictions
- Both are alternatives to pooling for different purposes

Picture: none. (The extracted text scrambles the table; it is typed from the picture.
"Same as input" assumes enough padding, as on slide 86.)

## Slide 85: Quick Check: Dilated vs. Strided

1. Effective size of a $3 \times 3$ kernel with dilation $r = 2$? With $r = 4$?
2. A $32 \times 32$ map, $3 \times 3$ kernel, $r = 2$, padding 2, stride 1. Output size?
3. Same parameter count for both kernels in Q1?

Picture: none.

## Slide 86: Quick Check: Dilated vs. Strided (answers)

1. $k_{eff} = k + (k-1)(r-1)$: 5 and 9
2. $(32 + 4 - 5)/1 + 1 = 32$: resolution is kept
3. Yes, 9 weights each. Only the spacing changes.

**Discuss.** You must label every pixel of a road scene, but each pixel needs wide
context. Strided or dilated? **Dilated**: large receptive field without losing
resolution.

Picture: none. (Checked: $3 + 2 \cdot 1 = 5$, $3 + 2 \cdot 3 = 9$; $31 + 1 = 32$.)

## Slide 87: Multiple Channels: Introduction

Reality Check. Real images have multiple channels:

- RGB images: 3 channels (Red, Green, Blue)
- Grayscale: 1 channel
- Feature maps in CNNs: Typically 64, 128, 256, or 512 channels

Questions:

1. How does convolution work with multi-channel inputs?
2. How do we get multi-channel outputs?
3. How many parameters do we need?

Picture: none.

## Slide 88: Multi-Channel Input: Single Filter

Convolution with 3-channel input (e.g., RGB image):

Input Image $H \times W \times 3$ $*$ Filter $k \times k \times 3$ $=$ Output
$H' \times W' \times 1$

Key Point: Filter has same depth as input!

$$\text{Output}(i, j) = \sum_{c=1}^{3} \sum_m \sum_n I(i+m, j+n, c) \cdot K(m, n, c) + b$$

Picture: three stacked coloured sheets (R, G, B), a small filter of three stacked
slices, and one flat yellow output sheet. Saved as `slides/slide-88-multichannel.png`.

## Slide 89: Multi-Channel Convolution: Mathematical Detail

For input $I \in \mathbb{R}^{H \times W \times C_{in}}$ and kernel
$K \in \mathbb{R}^{k \times k \times C_{in}}$:

Step 1: For each channel $c$, compute 2D convolution:

$$O_c(i, j) = \sum_m \sum_n I(i+m, j+n, c) \cdot K(m, n, c)$$

Step 2: Sum across all input channels:

$$O(i, j) = \sum_{c=1}^{C_{in}} O_c(i, j) + b
= \sum_{c=1}^{C_{in}} \sum_m \sum_n I(i+m, j+n, c) \cdot K(m, n, c) + b$$

- Result: One filter produces one output channel (feature map)
- Parameters per filter: $k \times k \times C_{in} + 1$ (bias)
- Example: $3 \times 3$ filter, 64 input channels $= 3 \times 3 \times 64 + 1 = 577$
  parameters

Picture: none.

## Slide 90: Multi-Channel Input and Output

To get multiple output channels: Use multiple filters!

Input $H \times W \times C_{in}$ $\to$ Filter 1, Filter 2, Filter 3 ($C_{out}$ filters,
each $k \times k \times C_{in}$) $\to$ Output $H' \times W' \times C_{out}$

General Rule:

- Input: $H \times W \times C_{in}$
- Filters: $C_{out}$ filters of size $k \times k \times C_{in}$
- Output: $H' \times W' \times C_{out}$
- Total parameters: $(k \times k \times C_{in} + 1) \times C_{out}$

Picture: a blue input stack, three small pink filter stacks, a green output stack.

## Slide 91: Multi-Channel Example: Numerical

Setup: input $4 \times 4 \times 2$, filter $3 \times 3 \times 2$, stride 1, no padding
$\Rightarrow$ output $2 \times 2 \times 1$

$$\text{Ch1} = \begin{bmatrix} 1&2&3&0\\ 4&5&6&1\\ 7&8&9&2\\ 0&1&2&3 \end{bmatrix} \qquad
\text{Ch2} = \begin{bmatrix} 0&1&0&1\\ 1&0&1&0\\ 0&1&0&1\\ 1&0&1&0 \end{bmatrix}$$

$$K_1 = \begin{bmatrix} 1&0&-1\\ 1&0&-1\\ 1&0&-1 \end{bmatrix} \qquad
K_2 = \begin{bmatrix} 0&1&0\\ 1&0&1\\ 0&1&0 \end{bmatrix}$$

Your turn: compute output position $(0, 0)$ before the reveal.

Picture: none. (The extracted text garbles $K_1$ and $K_2$; the values above are from the
picture.)

## Slide 92: Multi-Channel Example: Solution

"Position (0,0):" and nothing else yet.

## Slide 93: Multi-Channel Example: Solution

Adds: From Ch1: $1 - 3 + 4 - 6 + 7 - 9 = -6$

## Slide 94: Multi-Channel Example: Solution

Adds: From Ch2: $1 + 1 + 1 + 1 = 4$ (only the four "plus" positions hold 1s)

## Slide 95: Multi-Channel Example: Solution

Adds: Output $= -6 + 4 + b = -2$ (with $b = 0$)

## Slide 96: Multi-Channel Example: Solution

Adds: All four positions:

$$\begin{bmatrix} -6&12\\ -6&8 \end{bmatrix} + \begin{bmatrix} 4&0\\ 0&4 \end{bmatrix}
= \begin{bmatrix} -2&12\\ -6&12 \end{bmatrix}$$

## Slide 97: Multi-Channel Example: Solution

The full solution:

Position (0,0):

- From Ch1: $1 - 3 + 4 - 6 + 7 - 9 = -6$
- From Ch2: $1 + 1 + 1 + 1 = 4$ (only the four "plus" positions hold 1s)
- Output $= -6 + 4 + b = -2$ (with $b = 0$)

All four positions:
$\begin{bmatrix} -6&12\\ -6&8 \end{bmatrix} + \begin{bmatrix} 4&0\\ 0&4 \end{bmatrix}
= \begin{bmatrix} -2&12\\ -6&12 \end{bmatrix}$

**Remember.** Each channel is convolved with its own kernel slice, the results are
**summed**, and one bias is added: one filter gives one output channel.

Picture: none. (Checked: the Ch1 map is $\begin{bmatrix}-6&12\\-6&8\end{bmatrix}$, the Ch2
map is $\begin{bmatrix}4&0\\0&4\end{bmatrix}$, and the sum is right.)

## Slide 98: Channel Evolution in Deep CNNs

Typical pattern: Increase channels while decreasing spatial dimensions

Input $224 \times 224 \times 3$ $\to$ Conv1 $112 \times 112 \times 64$ $\to$ Conv2
$56 \times 56 \times 128$ $\to$ Conv3 $28 \times 28 \times 256$ $\to$ Conv4
$14 \times 14 \times 512$

Why this pattern?

- Early layers: High resolution, few channels (local patterns)
- Deep layers: Low resolution, many channels (semantic features)
- Maintains roughly constant computational cost per layer
- Total information capacity: $H \times W \times C$ approximately constant

Picture: a row of five blocks, each smaller and deeper blue than the one before.

[check: with these shapes $H \times W \times C$ is not constant. It is 150,528 for the
input, then 802,816, 401,408, 200,704 and 100,352: after Conv1 it halves at each step,
because halving height and width divides by 4 while doubling channels multiplies by 2.
What stays roughly constant is the computation per layer (the multiply count scales with
$H \times W \times C_{in} \times C_{out}$, which is the same at each step from Conv2 on),
the line above it.]

Saved as `slides/slide-98-channel-evolution.png`.

## Slide 99: Multi-Channel Convolution: Key Takeaways

1. Input channels: Filter depth = Input depth (must match)
2. Output channels: Number of filters = Number of output channels
3. Parameters: $(k \times k \times C_{in} + 1) \times C_{out}$
4. Computation: Each filter operates on all input channels simultaneously

Important Relationships:

- One filter $\to$ One output channel (feature map)
- More filters $\to$ More output channels $\to$ Network can learn more diverse features
- Typical progression: Channels increase with depth ($3 \to 64 \to 128 \to 256 \to 512$)

Memory consideration: Deep networks trade spatial resolution for channel depth.

$$\text{Memory} \propto H \times W \times C$$

Picture: none.

## Slide 100: Class Exercise: Track the Shapes and Parameters

| Layer | Output shape | Parameters |
|---|---|---|
| Input | $32 \times 32 \times 3$ | none |
| Conv $5 \times 5$, 16 filters, $p = 0$, $s = 1$ | | |
| MaxPool $2 \times 2$, $s = 2$ | | |
| Conv $3 \times 3$, 32 filters, $p = 1$, $s = 1$ | | |
| MaxPool $2 \times 2$, $s = 2$ | | |
| Flatten | | |
| FC $\to$ 10 classes | | |
| **Total** | | |

Picture: none. The answers are revealed after page 100, in the other part. [check, my own
working for the join: Conv $28\times28\times16$, $(5 \cdot 5 \cdot 3 + 1) \times 16 = 1{,}216$;
MaxPool $14\times14\times16$, 0; Conv $14\times14\times32$,
$(3 \cdot 3 \cdot 16 + 1) \times 32 = 4{,}640$; MaxPool $7\times7\times32$, 0; Flatten 1,568,
0; FC 10, $1{,}568 \times 10 + 10 = 15{,}690$; Total 21,546.]

## Slide 101: Class Exercise: Track the Shapes and Parameters

| Layer | Output shape | Parameters |
| --- | --- | --- |
| Input | $32 \times 32 \times 3$ | none |
| Conv $5 \times 5$, 16 filters, $p = 0$, $s = 1$ | $28 \times 28 \times 16$ | $(75 + 1) \times 16 = 1{,}216$ |
| MaxPool $2 \times 2$, $s = 2$ | $14 \times 14 \times 16$ | 0 |
| Conv $3 \times 3$, 32 filters, $p = 1$, $s = 1$ | $14 \times 14 \times 32$ | $(144 + 1) \times 32 = 4{,}640$ |
| MaxPool $2 \times 2$, $s = 2$ | $7 \times 7 \times 32$ | 0 |
| Flatten | 1,568 | 0 |
| FC $\to$ 10 classes | 10 | $1568 \times 10 + 10 = 15{,}690$ |
| **Total** | | **21,546** |

Think: which single layer holds most of the parameters? The FC layer, about 73%.

(The answers, every output shape and parameter count, are printed in red.)

Picture: none beyond the table. Checked: $5 \cdot 5 \cdot 3 = 75$; $3 \cdot 3 \cdot 16 = 144$;
$7 \cdot 7 \cdot 32 = 1568$; total $1216 + 4640 + 15690 = 21546$; $15690 / 21546 = 72.8\%$.
All correct.

## Slide 102: Pooling Operations

What Pooling Layers Do

- Spatial Downsampling: Reduce height and width dimensions but preserve channel depth.
- Translation Invariance: Make features less sensitive to small shifts.
- Computational Efficiency: Reduce number of computations in subsequent layers.
- Overfitting Reduction: Act as a form of regularization.

Pooling layers are parameter-free but still important for network performance.
Global Average Pooling (GAP) is used to replace fully connected layers.

Two types

1. Max pooling
2. Average pooling

Picture: none.

## Slide 103: Max Pooling

- Takes maximum value in each region
- Most common pooling operation
- Preserves strongest activations

$$\text{output} = \max(\text{inputs in window})$$

Input $4 \times 4$:

$$\begin{bmatrix} 2 & 4 & 7 & 4 \\ 6 & 6 & 9 & 8 \\ 3 & 4 & 8 & 3 \\ 7 & 5 & 3 & 6 \end{bmatrix}
\xrightarrow{\text{Max pooling},\ k = 2,\ s = 2}
\begin{bmatrix} 6 & 9 \\ 7 & 8 \end{bmatrix} \ (\text{output } 2 \times 2)$$

Picture: the input grid is coloured in four $2 \times 2$ quadrants (blue top left, pink top
right, peach bottom left, green bottom right) and each output cell takes the colour of the
quadrant it came from. Checked: max of each quadrant is 6, 9, 7, 8. Correct.

## Slide 104: Average Pooling

- Takes average of values in region
- Smoother downsampling
- Used in final layers sometimes

$$\text{output} = \frac{1}{k^2}(\text{inputs in window})$$

(The slide writes it this way, meaning the sum of the inputs in the window divided by $k^2$.)

Same input as slide 103:

$$\begin{bmatrix} 2 & 4 & 7 & 4 \\ 6 & 6 & 9 & 8 \\ 3 & 4 & 8 & 3 \\ 7 & 5 & 3 & 6 \end{bmatrix}
\xrightarrow{\text{Average pooling},\ k = 2,\ s = 2}
\begin{bmatrix} 4.5 & 7 \\ 4.75 & 5 \end{bmatrix}$$

Picture: same colour-coded quadrants as slide 103. Checked: $18/4 = 4.5$, $28/4 = 7$,
$19/4 = 4.75$, $20/4 = 5$. Correct.

## Slide 105: Class Exercise: Max vs. Average Pooling (question)

The question page of slide 106, with the answer matrices and the two follow-up questions
not yet shown. Typed out in full on slide 106.

## Slide 106: Class Exercise: Max vs. Average Pooling

$2 \times 2$ window, stride 2:

$$\begin{bmatrix} 1 & 3 & 2 & 1 \\ 4 & 6 & 5 & 0 \\ 7 & 2 & 1 & 8 \\ 3 & 1 & 0 & 4 \end{bmatrix}$$

- Max pooling: $\begin{bmatrix} 6 & 5 \\ 7 & 8 \end{bmatrix}$
- Average pooling: $\begin{bmatrix} 3.5 & 2.0 \\ 3.25 & 3.25 \end{bmatrix}$

1. You want to know *whether* an edge appears anywhere in the window. Which pooling? Max.
2. During backprop, which inputs of a max-pool window receive gradient? Only the maximum;
   the other three get 0.

Picture: none. Checked: windows $\{1,3,4,6\}$, $\{2,1,5,0\}$, $\{7,2,3,1\}$, $\{1,8,0,4\}$
give max 6, 5, 7, 8 and means $14/4 = 3.5$, $8/4 = 2.0$, $13/4 = 3.25$, $13/4 = 3.25$.
Correct.

## Slide 107: 1x1 Convolution: Introduction

Definition: A $1 \times 1$ convolution uses a kernel of size $1 \times 1 \times C_{in}$ to
perform a weighted sum across channels at each spatial location.

At First Glance:

- Seems pointless: No spatial information, just a single pixel!
- But actually very powerful: "Network in Network"

What it does:

- Combines information across channels
- Acts as a learned linear combination
- Does NOT look at neighboring pixels
- Applied independently at each spatial position

Picture: none.

## Slide 108: 1x1 Convolution: How It Works

- Input: $H \times W \times C_{in}$
- Kernel: $1 \times 1 \times C_{in}$
- Output: $H \times W \times 1$ (one filter)

At each spatial position $(i, j)$:

$$\text{Output}(i, j) = \sum_{c=1}^{C_{in}} \text{Input}(i, j, c) \cdot w_c + b$$

Key Idea: A $1 \times 1$ convolution is a fully connected layer across channels, applied
independently at every pixel.

Picture: a stack of feature maps labelled "Input $H \times W \times 64$" with one small red
pixel marked, an arrow labelled "filter $1 \times 1 \times 64$", and a single green map
"Output $H \times W \times 1$" with the matching pixel marked.

## Slide 109: 1x1 Convolution: Key Applications

1. Dimensionality Reduction (Channel Reduction)

   $28 \times 28 \times 256$ $\to$ Filters $1 \times 1 \times 64$ $\to$ $28 \times 28 \times 64$

   Reduces channels from $256 \to 64$ while preserving spatial dimensions.

2. Adding Non-linearity

   $$\text{Input} \xrightarrow{1 \times 1\ \text{Conv}} \text{Linear combination} \xrightarrow{\text{ReLU}} \text{Non-linear features}$$

3. Computational Efficiency

   - Reduce channels before expensive $3 \times 3$ or $5 \times 5$ convolutions
   - Used extensively in Inception and ResNet architectures

Picture: three boxes in a row (blue input, pink filters, green output) for item 1.

## Slide 110: 1x1 Convolution: Bottleneck Architecture

Example: a 256-channel feature map, output also 256 channels (bias ignored).

Without $1 \times 1$: 256 ch $\to$ $5 \times 5$ conv, 256 $\to$ 256 ch

$$5 \times 5 \times 256 \times 256 = 1{,}638{,}400$$

With $1 \times 1$ (bottleneck): $1 \times 1$ conv, 64 $\to$ $5 \times 5$ conv, 64 $\to$
$1 \times 1$ conv, 256

$$256 \cdot 64 + 25 \cdot 64 \cdot 64 + 64 \cdot 256 = 16{,}384 + 102{,}400 + 16{,}384 = 135{,}168$$

About $12\times$ fewer parameters. This is the "bottleneck" design pattern.

Picture: the two stacks of boxes side by side. Checked: $1{,}638{,}400 / 135{,}168 = 12.1$.
Correct.

## Slide 111: Class Exercise: The 1x1 Saving in Inception (question)

The question page of slide 112, before the working is shown. Typed out in full on
slide 112.

## Slide 112: Class Exercise: The 1x1 Saving in Inception

Problem: Input $28 \times 28 \times 192$. Apply a $5 \times 5$ convolution with 32 filters
("same" padding). Count the multiplications.

- Direct: $28 \cdot 28 \cdot 32 \times (5 \cdot 5 \cdot 192) = 120.4$ million
- First reduce to 16 channels with a $1 \times 1$ conv:
  - $1 \times 1$: $28 \cdot 28 \cdot 16 \times 192 = 2.4$ million
  - $5 \times 5$: $28 \cdot 28 \cdot 32 \times (5 \cdot 5 \cdot 16) = 10.0$ million
- Total 12.4 million, roughly $10\times$ cheaper, with the same output shape
  $28 \times 28 \times 32$.

Discuss: what could we lose by squeezing to 16 channels? Some information; too narrow a
bottleneck hurts accuracy.

Picture: none. Checked: $784 \cdot 32 \cdot 4800 = 120{,}422{,}400$;
$784 \cdot 16 \cdot 192 = 2{,}408{,}448$; $784 \cdot 32 \cdot 400 = 10{,}035{,}200$; total
$12{,}443{,}648$; ratio $9.7$. Correct.

## Slide 113: ReLU Activation Function

Definition: ReLU (Rectified Linear Unit) is a simple and powerful activation function that
outputs the input directly if positive, otherwise outputs zero.

Key Properties

- Non-linear: Enables learning complex patterns
- Sparse: Many outputs are exactly zero
- Computationally efficient: Simple max operation
- Non-saturating: No upper bound on positive values

Usage in CNNs: ReLU is the default choice for activation functions in CNNs and is typically
applied after each convolutional layer:

Conv Layer Output $\to$ ReLU $\to$ Next Layer

Picture: none.

## Slide 114: ReLU Activation Function

ReLU Function Graph:

$$\text{ReLU}(x) = \max(0, x) = \begin{cases} x & \text{if } x > 0 \\ 0 & \text{if } x \le 0 \end{cases}$$

ReLU Derivative Graph:

$$\frac{d}{dx}\text{ReLU}(x) = \begin{cases} 1 & \text{if } x > 0 \\ 0 & \text{if } x < 0 \\ \text{undefined} & \text{if } x = 0 \end{cases}$$

Picture: left, the ReLU graph from $-2$ to $2$ (flat at 0, then the line $y = x$); right,
the derivative as a red step: 0 for $x < 0$ (filled dot at the origin), 1 for $x > 0$ (open
circle at $(0, 1)$).

## Slide 115: ReLU Activation Function

Advantages of ReLU

- Solves Vanishing Gradient Problem: Gradient is either 0 or 1 (no saturation for positive
  values)
- Computational Efficiency: No expensive operations (exp, log, etc.)
- Sparse Representation: Naturally produces sparse networks
- Biological Plausibility: Similar to neuron firing patterns
- Scale Invariant: $\text{ReLU}(\alpha x) = \alpha \cdot \text{ReLU}(x)$ for $\alpha > 0$

Disadvantages of ReLU

- Dying ReLU Problem: Neurons can become permanently inactive (output always 0)
- Not Zero-Centered: Output is always non-negative
- Non-Differentiable at Zero: Can cause issues in some optimization scenarios

Picture: none.

## Slide 116: Convolution + ReLu + Max Pooling

Input Image $6 \times 6$:

$$\begin{bmatrix}
1 & 0 & 0 & 0 & 0 & 1 \\
0 & 1 & 0 & 0 & 1 & 0 \\
0 & 0 & 1 & 1 & 0 & 0 \\
1 & 0 & 0 & 0 & 1 & 0 \\
0 & 1 & 0 & 0 & 1 & 0 \\
0 & 0 & 1 & 0 & 1 & 0
\end{bmatrix}$$

Filter:

$$\begin{bmatrix} -1 & 1 & -1 \\ -1 & 1 & -1 \\ -1 & 1 & -1 \end{bmatrix}$$

Convolve, $s = 1$:

$$\begin{bmatrix}
-1 & -1 & -1 & -1 \\
-1 & -1 & -2 & -1 \\
-1 & -1 & -2 & 1 \\
-1 & 0 & -4 & 3
\end{bmatrix}$$

Apply ReLU:

$$\begin{bmatrix}
0 & 0 & 0 & 0 \\
0 & 0 & 0 & 0 \\
0 & 0 & 0 & 1 \\
0 & 0 & 0 & 3
\end{bmatrix}$$

Maxpool $k = 2$, $s = 2$:

$$\begin{bmatrix} 0 & 0 \\ 0 & 3 \end{bmatrix}$$

[check: the convolution entry in row 2, column 4 should be $1$, not $-1$. Its window is rows
2 to 4, columns 4 to 6: $\begin{bmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}$;
the middle column gives $+1 + 0 + 1 = 2$ and the outer columns $-(0 + 1 + 0) - (0 + 0 + 0) = -1$,
so the sum is $1$. Every other entry checks out. With that fix the ReLU map's row 2 is
$[0, 0, 0, 1]$ and the pooled top-right cell is $\max(0, 0, 0, 1) = 1$, so the correct pooled
output is $\begin{bmatrix} 0 & 1 \\ 0 & 3 \end{bmatrix}$.]

Picture: the input grid with its 1s in blue, the filter, and the three result grids
(convolved, after ReLU, after pooling) laid out left to right. Saved as
`slides/slide-116-conv-relu-pool.png` (it shows the wrong entry, so redraw with the fix).

## Slide 117: Fully Connected (Dense) Layer

Definition: A Fully Connected (FC) Layer or Dense Layer is a layer where every neuron is
connected to every neuron in the previous layer, performing a linear transformation
followed by an activation function.

Role in CNN Architecture

- Feature Flattening: Convert spatial features to vector: $(H \times W \times C) \to (H \cdot W \cdot C)$
- Classification Head: Map features to class scores
- Dimensionality Control: Adjust feature vector size
- Non-linear Mapping: Learn complex decision boundaries

Typical CNN Flow: Conv Layers $\to$ Flatten $\to$ FC Layer(s) $\to$ Output

Picture: none.

## Slide 118: Fully Connected (Dense) Layer

$$\mathbf{y} = f(\mathbf{W}\mathbf{x} + \mathbf{b})$$

- $\mathbf{x} \in \mathbb{R}^n$: Input Vector
- $\mathbf{W} \in \mathbb{R}^{m \times n}$: Weight matrix
- $\mathbf{b} \in \mathbb{R}^m$: Bias vector
- $f(\cdot)$: Activation function
- $\mathbf{y} \in \mathbb{R}^m$: Output vector

Parameter Count

- Weights: $n \times m$ parameters
- Biases: $m$ parameters
- Total: $n \times m + m = m(n + 1)$

Picture: "FC Layer Architecture": four input nodes $x_1$ to $x_4$ (Input Layer, $n = 4$)
each joined to three output nodes $y_1$ to $y_3$ (Output Layer, $m = 3$); the weights are
labelled $\mathbf{W}$, with $w_{11}$ and $w_{31}$ marked, and biases $b_1, b_2, b_3$ in green
at the outputs.

## Slide 119: FC Layer - Numerical Example

Given: Input $\mathbf{x} = [2, -1, 3]$, weights and biases for 2 output neurons.

$$\mathbf{W} = \begin{bmatrix} 0.5 & -0.2 & 0.1 \\ -0.3 & 0.4 & 0.2 \end{bmatrix}, \quad
\mathbf{b} = \begin{bmatrix} 0.1 \\ -0.2 \end{bmatrix}$$

Step 1: Linear transformation

$$z_1 = 0.5(2) + (-0.2)(-1) + 0.1(3) + 0.1 = 1.0 + 0.2 + 0.3 + 0.1 = 1.6$$
$$z_2 = (-0.3)(2) + 0.4(-1) + 0.2(3) + (-0.2) = -0.6 - 0.4 + 0.6 - 0.2 = -0.6$$

Step 2: Apply activation (ReLU)

$$y_1 = \text{ReLU}(1.6) = 1.6 \qquad y_2 = \text{ReLU}(-0.6) = 0.0$$

Result: $\mathbf{y} = [1.6, 0.0]$

Parameters: $3 \times 2 + 2 = 8$ total parameters

Picture: none. Checked: correct.

## Slide 120: FC - Advantages and Disadvantages

Advantages:

- Universal Approximation: Can learn any function
- Flexible Output Size: Any input $\to$ any output dimension
- Non-linear Transformations: Complex mappings
- Feature Integration: Combines all spatial information

Disadvantages:

- Parameter Heavy: Many parameters $\to$ overfitting risk
- Spatial Information Loss: No spatial structure preservation
- Fixed Input Size: Requires consistent input dimensions
- Computational Cost: Matrix multiplication overhead

Modern Alternatives

- Global Average Pooling (GAP): Replace FC with average pooling
- $1 \times 1$ Convolutions: Maintain spatial structure while reducing channels

Picture: none.

## Slide 121: Softmax Activation Function

Definition: Softmax is an activation function that converts a vector of real numbers into
a probability distribution, commonly used in the output layer for multi-class
classification.

Usage in CNNs: Softmax is typically used in the final layer for multi-class
classification:

Final Conv/FC Layer $\to$ Softmax $\to$ Class Probabilities

Picture: none.

## Slide 122: Softmax Activation Function

For input vector $\mathbf{z} = [z_1, z_2, \ldots, z_K]$:

$$\text{Softmax}(z_i) = \frac{e^{z_i}}{\sum_{j=1}^{K} e^{z_j}}$$

Where:

- $z_i$ is the $i$-th element of input vector
- $K$ is the number of classes
- Output: $\sigma(\mathbf{z}) = [\sigma_1, \sigma_2, \ldots, \sigma_K]$

Derivative

$$\frac{\partial \sigma_i}{\partial z_j} = \begin{cases} \sigma_i(1 - \sigma_i) & \text{if } i = j \\ -\sigma_i \sigma_j & \text{if } i \ne j \end{cases}$$

Picture: "Softmax Visualization (3 Classes)": a shaded triangle with corners $(1,0,0)$,
$(0,1,0)$, $(0,0,1)$ on axes $z_1, z_2, z_3$, labelled "2-Simplex (Valid outputs)", with a
red dot $\sigma(\mathbf{z})$ inside it.

## Slide 123: Softmax - Numerical Example

Given logits: $\mathbf{z} = [2.0, 1.0, 0.1]$ for 3 classes.

Step 1: Calculate exponentials

$$\begin{bmatrix} e^{z_1} \\ e^{z_2} \\ e^{z_3} \end{bmatrix} =
\begin{bmatrix} e^{2.0} \\ e^{1.0} \\ e^{0.1} \end{bmatrix} =
\begin{bmatrix} 7.389 \\ 2.718 \\ 1.105 \end{bmatrix}$$

Step 2: Calculate sum

$$\sum_{j=1}^{3} e^{z_j} = 7.389 + 2.718 + 1.105 = 11.212$$

Step 3: Calculate softmax probabilities

$$\begin{bmatrix} \sigma_1 \\ \sigma_2 \\ \sigma_3 \end{bmatrix} =
\begin{bmatrix} 7.389 / 11.212 \\ 2.718 / 11.212 \\ 1.105 / 11.212 \end{bmatrix} =
\begin{bmatrix} 0.659 \\ 0.242 \\ 0.099 \end{bmatrix}$$

Picture: none. Checked: $0.6590$, $0.2424$, $0.0986$. Correct to three places.

## Slide 124: Quick Check: Softmax Properties (question)

The question page of slide 125, showing only the base case and question 1. Typed out in
full on slide 125.

## Slide 125: Quick Check: Softmax Properties

Base case: $\mathbf{z} = [2.0, 1.0, 0.1] \Rightarrow \sigma = [0.659, 0.242, 0.099]$

1. Add 100 to every logit: $[102, 101, 100.1]$. New probabilities?
   Unchanged: $[0.659, 0.242, 0.099]$, because $e^{z_i + c} / \sum_j e^{z_j + c}$, and $e^c$
   cancels. This is why implementations subtract $\max(\mathbf{z})$ for numerical stability.
2. Double every logit: $[4, 2, 0.2]$. New probabilities?
   $[0.864, 0.117, 0.019]$: the distribution becomes sharper (more confident).
3. Can a softmax output ever be exactly 0? No, since $e^z > 0$ for every finite $z$.

Picture: none. Checked item 2: $e^4 = 54.598$, $e^2 = 7.389$, $e^{0.2} = 1.221$, sum
$63.209$, giving $0.864$, $0.117$, $0.019$. Correct.

## Slide 126: Table of Contents (section divider)

The table of contents again, as the divider before section 5, CNN Architecture Design.
(The same list, typed out once in part A, returns on pages 147, 178, 186, 191 and 196.)

## Slide 127: Typical CNN Architecture

Input $32 \times 32 \times 3$ $\to$ Conv1 $28 \times 28 \times 6$ $\to$ Pool1
$14 \times 14 \times 6$ $\to$ Conv2 $10 \times 10 \times 16$ $\to$ Pool2 $5 \times 5 \times 16$
$\to$ FC 120 $\to$ Output 10

Pattern: CONV $\to$ POOL $\to$ CONV $\to$ POOL $\to$ FC $\to$ OUTPUT

- Early layers: Detect low-level features (edges, corners)
- Middle layers: Combine features (shapes, textures)
- Later layers: High-level concepts (objects, faces)
- Spatial size decreases, depth increases

Picture: seven coloured boxes in a row, shrinking from left to right, each labelled with its
shape above and its name below. (The shapes fit $5 \times 5$ convolutions with no padding
and $2 \times 2$ pooling, as in LeNet-5.)

## Slide 128: Number of Parameters in Convolutional Layer

For a convolutional layer with:

- Kernel size: $K \times K$
- Input channels: $C_{in}$
- Output channels (number of filters): $C_{out}$
- Bias: Yes/No, where bias = 1 if bias is used, 0 otherwise

$$\text{Total Parameters} = (K \times K \times C_{in} + \text{bias}) \times C_{out}$$

- Parameters are independent of input spatial dimensions (height, width)
- Each filter has the same depth as input channels
- Number of parameters grows quadratically with kernel size
- Adding more filters increases parameters linearly

Picture: none.

## Slide 129: Number of Parameters in Convolutional Layer

Example 1: First Convolutional Layer

- Input: RGB image ($224 \times 224 \times 3$)
- Kernel size: $5 \times 5$
- Number of filters: 64
- Bias: Yes
- Parameters per filter $= 5 \times 5 \times 3 + 1 = 76$
- Total parameters $= 76 \times 64 = 4{,}864$

Example 2: Deeper Convolutional Layer

- Input: Feature map ($56 \times 56 \times 128$)
- Kernel size: $3 \times 3$
- Number of filters: 256
- Bias: Yes
- Parameters per filter $= 3 \times 3 \times 128 + 1 = 1{,}153$
- Total parameters $= 1{,}153 \times 256 = 295{,}168$

Picture: none. Checked: both correct.

## Slide 130: Number of Parameters in Pooling Layers

Key Insight: Pooling layers have ZERO learnable parameters!

Why Zero Parameters?

- Pooling operations are fixed mathematical functions: max or average
- No weights or biases to learn
- Only hyperparameters: pool size $k$ and stride $s$

Picture: none.

## Slide 131: Number of Parameters in Pooling Layers

Max Pooling Example: Input $(56 \times 56 \times 128)$, Pool size $2 \times 2$, Stride 2,
Output $(28 \times 28 \times 128)$, Parameters: 0

Average Pooling Example: Input $(56 \times 56 \times 128)$, Pool size $2 \times 2$, Stride 2,
Output $(28 \times 28 \times 128)$, Parameters: 0

Picture: none.

## Slide 132: Quick Check: Where Do the Parameters Live? (question)

The question page of slide 133, before the counts are shown. Typed out in full on
slide 133.

## Slide 133: Quick Check: Where Do the Parameters Live?

In VGG-16, compare two layers (with bias):

- A conv layer, $3 \times 3$, $512 \to 512$ channels: $3 \cdot 3 \cdot 512 \cdot 512 + 512 = 2{,}359{,}808$
- The first FC layer, $7 \times 7 \times 512 \to 4096$: $25{,}088 \cdot 4096 + 4096 = 102{,}764{,}544$

Observation: One FC layer holds about $43\times$ more parameters than the largest conv
layer. Most of VGG's 138M parameters sit in its FC head.

Discuss: how did NiN, GoogLeNet and ResNet avoid this? Global average pooling before a
small classifier.

Picture: none. Checked: both counts correct; ratio $43.5$.

## Slide 134: Design Patterns for Deep Networks

How do we design effective deep CNN architectures?

Key Design Patterns (Common to successful architectures):

1. Spatial reduction + Channel expansion
2. Repetitive building blocks
3. Skip/residual connections
4. Bottleneck designs
5. Multi-scale feature extraction

Goal: Balance between:

- Model capacity (expressiveness)
- Computational efficiency
- Memory requirements
- Training stability

Picture: none.

## Slide 135: Pattern 1: Spatial Reduction + Channel Expansion

Core Principle: As we go deeper, reduce spatial dimensions and increase channels

$H \times W, C$ $\to$ $\frac{H}{2} \times \frac{W}{2}, 2C$ $\to$ $\frac{H}{4} \times \frac{W}{4}, 4C$ $\to$ $\frac{H}{8} \times \frac{W}{8}, 8C$

Rationale:

- Early: High resolution for capturing fine details
- Later: More channels for complex semantic features
- Maintains computational balance: $H \times W \times C \approx$ constant

Implementation:

- Pooling layers (max/average)
- Strided convolutions (learnable downsampling)
- Typically double channels when halving spatial dimensions

Picture: four blue squares, each smaller and darker than the last, labelled with the
shapes above.

[check: halving $H$ and $W$ while doubling $C$ halves $H \times W \times C$ at each stage, so
that product is not constant. What stays roughly constant is the computation per layer,
which goes as $H \cdot W \cdot C_{in} \cdot C_{out}$: $\tfrac14 \cdot 2 \cdot 2 = 1$.]

## Slide 136: Pattern 2: Repetitive Building Blocks

Instead of arbitrary layers, use repeated modular blocks

- VGG Block: Multiple $3 \times 3$ convs + pooling
- ResNet Block: Convs + skip connection

Benefits: Modularity, easier to scale, proven designs

Picture: left, a VGG block (Conv $3 \times 3$ $\to$ Conv $3 \times 3$ $\to$ MaxPool); right,
a ResNet block (Conv $3 \times 3$ $\to$ Conv $3 \times 3$ $\to$ a green "+" node), with a red
dashed line for the skip path running down to the "+".

## Slide 137: Pattern 3: Skip/Residual Connections

Problem: Deep networks suffer from vanishing gradients
Solution: Add identity shortcuts (skip connections)

$$\mathbf{y} = F(\mathbf{x}) + \mathbf{x}$$

Key Benefits:

- Easier gradient flow during backpropagation
- Network can learn identity mapping if needed
- Enables training of very deep networks (100+ layers)
- Used in ResNet, DenseNet, U-Net

Picture: $\mathbf{x} \to$ Weight $\to$ Weight $\to$ "+" $\to \mathbf{y}$, the two Weight boxes
labelled $F(\mathbf{x})$, and a red dashed arc labelled "identity" from $\mathbf{x}$ to the
"+".

## Slide 138: Pattern 4: Bottleneck Designs

Goal: Reduce computational cost without sacrificing performance
Strategy: Use $1 \times 1$ convolutions to reduce dimensions before expensive operations
$8\times$ parameter reduction! Used in ResNet-50/101/152, Inception, MobileNet

- Standard: 256 ch $\to$ Conv $3 \times 3$ $\to$ 256 ch (590K params)
- Bottleneck: 256 ch $\to$ $1 \times 1$ Conv $\to$ 64 ch $\to$ Conv $3 \times 3$ $\to$ 64 ch
  $\to$ $1 \times 1$ Conv $\to$ 256 ch (70K params)

Picture: the two stacks side by side, with the parameter counts beside them. Checked:
$256 \cdot 256 \cdot 9 = 589{,}824$; $256 \cdot 64 + 64 \cdot 64 \cdot 9 + 64 \cdot 256 = 69{,}632$;
ratio $8.5$. Correct ("$8\times$" here, "$8.4\times$" on slide 171).

## Slide 139: Pattern 5: Multi-Scale Feature Extraction

Idea: Process input at multiple scales simultaneously

Inception Module Example: Input feeds four parallel branches ($1 \times 1$, $3 \times 3$,
$5 \times 5$, Pool), whose outputs go to Concatenate.

Benefits:

- Capture features at different scales
- More robust to object size variations
- Network decides which scale is important

Picture: the four branches fanning out from a blue Input box and back into a green
Concatenate box.

## Slide 140: How to Choose Architecture Depth

Key Considerations:

1. Task complexity
   - Simple: MNIST $\to$ 5-10 layers sufficient
   - Complex: ImageNet $\to$ 50-152 layers
   - Very complex: Medical imaging $\to$ 100+ layers
2. Dataset size
   - Small dataset (< 10K): Shallow network (avoid overfitting)
   - Medium (10K-100K): Moderate depth (20-50 layers)
   - Large (> 1M): Very deep (50-200 layers)
3. Computational budget
   - Mobile/edge: MobileNet, EfficientNet (10-20 layers)
   - Desktop/server: ResNet-50, VGG-16 (16-50 layers)
   - Data center: ResNet-152, EfficientNet-B7 (100+ layers)

Start shallow, add depth if underfitting and you have enough data.

Picture: none.

## Slide 141: Architecture Depth: Practical Guidelines

Empirical observations:

| Network | Layers | Params | Use Case |
| --- | --- | --- | --- |
| LeNet-5 | 5 | 60K | MNIST, simple tasks |
| AlexNet | 8 | 60M | ImageNet (2012) |
| VGG-16 | 16 | 138M | High accuracy, features |
| ResNet-50 | 50 | 25M | General purpose |
| ResNet-152 | 152 | 60M | State-of-art accuracy |
| EfficientNet-B0 | 18 | 5M | Mobile, efficient |

Trends:

- Modern architectures: 50-200 layers with skip connections
- Efficient architectures: 10-30 layers with smart design
- Depth alone is not enough: Need proper training techniques

Warning: Very deep networks require:

- Batch normalization
- Residual connections

Picture: none. (The last two bullets run under the footer bar; the second is half hidden
and read as "Residual connections".)

## Slide 142: Trade-offs: Depth vs. Width

Depth: Number of layers (vertical stacking)
Width: Number of channels per layer (horizontal expansion)

| Aspect | Deeper (More Layers) | Wider (More Channels) |
| --- | --- | --- |
| Feature complexity | Higher | Moderate |
| Receptive field | Larger | Same |
| Parameters | Sub-linear growth | Quadratic growth |
| Training difficulty | Harder (vanishing grad) | Easier |
| Overfitting risk | Lower (if regularized) | Higher |
| Inference speed | Slower (sequential) | Faster (parallel) |

Example:

- ResNet-50: Deep (50 layers), moderate width (256-2048 channels)
- Wide ResNet: Fewer layers (16-28), very wide (up to $10\times$ channels)

Current consensus: Depth + Width both matter; optimal ratio depends on task

Picture: none.

[check: adding layers of a fixed width adds parameters linearly (each layer adds the same
count), so "Sub-linear growth" for depth is loose; "Quadratic growth" for width is right,
since a conv layer has $K^2 C_{in} C_{out}$ weights.]

## Slide 143: Depth vs. Width: Practical Recommendations

- When to go deeper:
  - Large, diverse datasets (ImageNet, COCO)
  - Complex tasks requiring hierarchical features
  - When you can use skip connections
  - Sufficient computational resources
- When to go wider:
  - Smaller, more homogeneous datasets
  - Need faster training/inference
  - Limited to shallow networks (no residual connections)
  - Ensemble-like behavior (different filters learn different patterns)
- Hybrid approach (EfficientNet):
  - Scale depth, width, AND resolution together
  - Use compound scaling: $\text{depth}^d \times \text{width}^w \times \text{resolution}^r = 2$
  - Achieves better accuracy-efficiency trade-off

Picture: none.

[check: the slide's formula is a loose version. In the EfficientNet paper (Tan and Le,
2019) depth, width and resolution are scaled by $\alpha^\phi$, $\beta^\phi$, $\gamma^\phi$
with the constraint $\alpha \cdot \beta^2 \cdot \gamma^2 \approx 2$, so each step of $\phi$
roughly doubles the computation.]

## Slide 144: Design Decision Framework

1. Start with baseline
   - Use proven architecture (ResNet, EfficientNet)
   - Transfer learning if possible
2. Estimate requirements
   - Dataset size $\to$ depth constraint
   - Computational budget $\to$ width/depth trade-off
   - Input resolution $\to$ receptive field needs
3. Iterate systematically
   - Underfitting? Add depth or width
   - Overfitting? Regularize (dropout, data aug) before reducing capacity
   - Too slow? Reduce width or use efficient blocks
4. Apply design patterns
   - Always: Spatial reduction + channel expansion
   - Deep networks: Skip connections mandatory
   - Tight budget: Bottleneck designs

Picture: none.

## Slide 145: Discussion: Choose the Design (question)

The question page of slide 146, with the right-hand column empty. Typed out in full on
slide 146.

## Slide 146: Discussion: Choose the Design

For each case, pick an architecture strategy and justify it.

| Case | Reasonable choice |
| --- | --- |
| A hospital has 2,000 labelled chest X-rays | Pre-trained ResNet/EfficientNet, fine-tune, heavy augmentation |
| A phone app must classify in real time | Lightweight network (MobileNet, EfficientNet-B0), $1 \times 1$ bottlenecks |
| Road segmentation in satellite images | Dilated convolutions or an encoder-decoder with skips (U-Net) |
| Training error rises as layers are added | Add residual connections and batch norm |

Picture: none.

## Slide 147: Table of Contents (section divider)

Divider before section 6, Popular CNN Architectures.

## Slide 148: LeNet-5 (1998)

Architecture: INPUT $\to$ CONV $\to$ POOL $\to$ CONV $\to$ POOL $\to$ FC $\to$ FC $\to$ OUTPUT

- Purpose: Handwritten digit recognition (MNIST)
- Key Features:
  - First successful CNN architecture
  - Used sigmoid/tanh activations
  - Subsampling layers (average pooling)
- Parameters: 60K
- Input: $32 \times 32$ grayscale images

Picture: none.

## Slide 149: LeNet-5 Architecture

No text of the slide's own; the whole page is Fig. 2 of LeCun et al. (1998): "Architecture
of LeNet-5, a Convolutional Neural Network, here for digits recognition. Each plane is a
feature map, i.e. a set of units whose weights are constrained to be identical."

Picture: INPUT $32 \times 32$ (a handwritten "A") $\to$ Convolutions $\to$ C1: feature maps
6@$28 \times 28$ $\to$ Subsampling $\to$ S2: f. maps 6@$14 \times 14$ $\to$ Convolutions $\to$
C3: f. maps 16@$10 \times 10$ $\to$ Subsampling $\to$ S4: f. maps 16@$5 \times 5$ $\to$ Full
connection $\to$ C5: layer 120 $\to$ Full connection $\to$ F6: layer 84 $\to$ Gaussian
connections $\to$ OUTPUT 10. Saved as `slides/slide-149-lenet5.png`.

## Slide 150: AlexNet (2012)

Key Innovations

- Used ReLU activations (instead of sigmoid/tanh)
- Dropout for regularization
- Data augmentation
- GPU acceleration
- Local Response Normalization (LRN)

- Architecture: 8 layers (5 CONV + 3 FC)
- Parameters: 60M
- Input: $224 \times 224 \times 3$
- Achievement: Won ImageNet 2012 (Top-5 error: 15.3
- Impact: Sparked the deep learning revolution

Picture: none. (The error line is cut off after "15.3" on the slide; the published figure is
15.3%.)

## Slide 151: AlexNet Architecture

No text of the slide's own; a diagram credited to Andrew Ng, citing Krizhevsky et al., 2012,
"ImageNet classification with deep convolutional neural networks".

Picture: $227 \times 227 \times 3$ $\xrightarrow{11 \times 11,\ s = 4}$ $55 \times 55 \times 96$
$\xrightarrow{\text{MAX-POOL } 3 \times 3,\ s = 2}$ $27 \times 27 \times 96$
$\xrightarrow{5 \times 5,\ \text{same}}$ $27 \times 27 \times 256$
$\xrightarrow{\text{MAX-POOL } 3 \times 3,\ s = 2}$ $13 \times 13 \times 256$
$\xrightarrow{3 \times 3,\ \text{same}}$ $13 \times 13 \times 384$ $\xrightarrow{3 \times 3}$
$13 \times 13 \times 384$ $\xrightarrow{3 \times 3}$ $13 \times 13 \times 256$
$\xrightarrow{\text{MAX-POOL } 3 \times 3,\ s = 2}$ $6 \times 6 \times 256$ $=$ 9216 $\to$
4096 $\to$ 4096 $\to$ Softmax 1000.

(The figure's input is $227 \times 227$ while slide 150 says $224 \times 224$; $227$ is the
size that makes $(227 - 11)/4 + 1 = 55$ come out whole. The shapes all check:
$(55 - 3)/2 + 1 = 27$, $(27 - 3)/2 + 1 = 13$, $(13 - 3)/2 + 1 = 6$, $6 \cdot 6 \cdot 256 = 9216$.)

## Slide 152: VGGNet (2014)

Key Principles

- Very small ($3 \times 3$) convolution filters
- Deep networks (16-19 layers)
- Simple and uniform architecture
- Only $3 \times 3$ conv and $2 \times 2$ pooling throughout

VGG-16 Configuration:

- 13 CONV layers + 3 FC layers
- All CONV layers: $3 \times 3$ filters, stride 1, pad 1
- All pooling: $2 \times 2$ max pool, stride 2

Advantages:

- Simple, homogeneous architecture
- Two $3 \times 3$ conv $\approx$ one $5 \times 5$ conv (fewer parameters)
- More non-linearities

Picture: none.

## Slide 153: VGGNet Architecture

No text of the slide's own; a diagram credited to Andrew Ng, citing Simonyan and Zisserman
2015, "Very deep convolutional networks for large-scale image recognition". Key: CONV =
$3 \times 3$ filter, $s = 1$, same; MAX-POOL = $2 \times 2$, $s = 2$.

Picture: $224 \times 224 \times 3$ $\xrightarrow{[\text{CONV } 64] \times 2}$
$224 \times 224 \times 64$ $\xrightarrow{\text{POOL}}$ $112 \times 112 \times 64$
$\xrightarrow{[\text{CONV } 128] \times 2}$ $112 \times 112 \times 128$ $\xrightarrow{\text{POOL}}$
$56 \times 56 \times 128$ $\xrightarrow{[\text{CONV } 256] \times 3}$ $56 \times 56 \times 256$
$\xrightarrow{\text{POOL}}$ $28 \times 28 \times 256$ $\xrightarrow{[\text{CONV } 512] \times 3}$
$28 \times 28 \times 512$ $\xrightarrow{\text{POOL}}$ $14 \times 14 \times 512$
$\xrightarrow{[\text{CONV } 512] \times 3}$ $14 \times 14 \times 512$ $\xrightarrow{\text{POOL}}$
$7 \times 7 \times 512$ $\to$ FC 4096 $\to$ FC 4096 $\to$ Softmax 1000.

## Slide 154: Quick Check: Why Stack 3x3 Filters? (question)

The question page of slide 155, with the empty cells still blank. Typed out in full on
slide 155.

## Slide 155: Quick Check: Why Stack 3x3 Filters?

$C = 64$ input and output channels, bias ignored.

| Option | Receptive field | Parameters | Non-linearities |
| --- | --- | --- | --- |
| One $5 \times 5$ | 5 | $25 \cdot 64^2 = 102{,}400$ | 1 |
| Two $3 \times 3$ | 5 | $2 \cdot 9 \cdot 64^2 = 73{,}728$ | 2 |
| One $7 \times 7$ | 7 | 200,704 | 1 |
| Three $3 \times 3$ | 7 | 110,592 | 3 |

Conclusion: the same receptive field with 28 to 45% fewer parameters and more ReLUs, so the
network is both cheaper and more expressive. This is VGG's key design rule.

Picture: none. Checked: $49 \cdot 4096 = 200{,}704$, $27 \cdot 4096 = 110{,}592$; savings
$1 - 73728/102400 = 28\%$ and $1 - 110592/200704 = 44.9\%$. Correct.

## Slide 156: Network in Network (NiN) - 2013

Core Innovation: Replace linear convolution filters with "micro neural networks"
(MLPconv layers) to increase model discriminability with fewer parameters.

Key Ideas:

- MLPconv: Mini multi-layer perceptron instead of linear filter
- $1 \times 1$ Convolutions: Add non-linearity and cross-channel pooling
- Global Average Pooling: Replace fully connected layers
- Reduces overfitting: Fewer parameters than traditional CNNs

Impact:

- Introduced $1 \times 1$ convolutions to deep learning
- Inspired Inception and other modern architectures
- Global average pooling became standard practice

Picture: none.

## Slide 157: NiN: MLPconv Layer

Traditional Convolution: Linear filter + ReLU

$$y = \max(0, w^T x + b)$$

MLPconv (NiN): Multi-layer perceptron applied to local patch

$$h_1 = \max(0, w_1^T x + b_1)$$
$$h_2 = \max(0, w_2^T h_1 + b_2)$$
$$y = \max(0, w_3^T h_2 + b_3)$$

Picture: two flow charts. Traditional Conv: Input patch $\to$ Linear filter $\to$ ReLU $\to$
Output. MLPconv (NiN): Input patch $\to$ $1 \times 1$ Conv + ReLU, three times $\to$ Output.
(In NiN itself the first of the three is the ordinary spatial convolution; slide 158 draws
it that way.)

## Slide 158: NiN: Architecture Structure

NiN Block = Conv layer + two $1 \times 1$ conv layers

Complete NiN Architecture:

| Layer | Configuration | Output Size |
| --- | --- | --- |
| Input | RGB image | $224 \times 224 \times 3$ |
| NiN Block 1 | $11 \times 11$ conv, 96 filters | $54 \times 54 \times 96$ |
| MaxPool | $3 \times 3$, stride 2 | $26 \times 26 \times 96$ |
| NiN Block 2 | $5 \times 5$ conv, 256 filters | $26 \times 26 \times 256$ |
| MaxPool | $3 \times 3$, stride 2 | $12 \times 12 \times 256$ |
| NiN Block 3 | $3 \times 3$ conv, 384 filters | $12 \times 12 \times 384$ |
| MaxPool | $3 \times 3$, stride 2 | $5 \times 5 \times 384$ |
| NiN Block 4 | $3 \times 3$ conv, 1000 filters | $5 \times 5 \times 1000$ |
| Global Avg Pool | Average each channel | $1 \times 1 \times 1000$ |
| Softmax | Classification | 1000 classes |

Picture: "NiN Block" in a dashed box: Conv $5 \times 5$ or $3 \times 3$ (labelled Spatial)
$\to$ $1 \times 1$ Conv + ReLU (Channel) $\to$ $1 \times 1$ Conv + ReLU (Channel). The Global
Avg Pool row is in red.

(Shapes check if block 1 uses stride 4 and no padding, $\lfloor (224 - 11)/4 \rfloor + 1 = 54$,
blocks 2 to 4 use "same" padding, and each pool floors: $\lfloor (54 - 3)/2 \rfloor + 1 = 26$,
$\lfloor (26 - 3)/2 \rfloor + 1 = 12$, $\lfloor (12 - 3)/2 \rfloor + 1 = 5$. The slide states
neither the stride 4 nor the padding.)

## Slide 159: NiN: Global Average Pooling

- Problem with FC layers:
  - Millions of parameters (prone to overfitting)
  - Fixed input size requirement
  - No spatial correspondence
- For each channel $c$:

$$\text{Output}_c = \frac{1}{H \times W} \sum_{i=1}^{H} \sum_{j=1}^{W} \text{FeatureMap}_c(i, j)$$

- Benefits: No parameters! More robust, no overfitting from FC layers

Picture: "Global Average Pooling (GAP)": a stack of feature maps $H \times W \times C$, an
arrow "Average each map", and a tall thin bar "Output Vector $1 \times 1 \times C$" labelled
"C values".

## Slide 160: NiN: Key Takeaways

Contributions

1. $1 \times 1$ Convolutions: First to extensively use for adding non-linearity
2. MLPconv: More expressive local models
3. Global Average Pooling: Eliminates FC layers, reduces overfitting
4. Fewer Parameters: Despite deeper, fewer params than AlexNet

Impact on Later Architectures:

- GoogLeNet: Adopted $1 \times 1$ convs in Inception modules
- ResNet: Uses $1 \times 1$ convs in bottleneck blocks
- MobileNet: Core building block is $1 \times 1$ convolutions
- Modern CNNs: GAP is now standard instead of FC layers

Picture: none.

## Slide 161: GoogLeNet/Inception (2014) - Overview

Key Innovation: Inception Module. Use multiple filter sizes in parallel to capture features
at different scales, then concatenate results.

Motivation:

- Objects appear at different scales in images
- Hard to choose optimal filter size ($1 \times 1$? $3 \times 3$? $5 \times 5$?)
- Solution: Use all of them!

Key Achievements:

- Winner: ImageNet ILSVRC 2014 (6.67% top-5 error)
- Depth: 22 layers (very deep for 2014)
- Parameters: 5M ($12\times$ fewer than AlexNet!)
- Architecture: Stack of inception modules

Picture: none.

## Slide 162: Naive Inception Module

Initial Idea: Parallel paths with different receptive fields

Previous Layer feeds $1 \times 1$ Conv, $3 \times 3$ Conv, $5 \times 5$ Conv and
$3 \times 3$ MaxPool in parallel; their outputs go to Filter Concatenation, then Next Layer.

Problem: Computational cost explodes!
Example: Input 256 channels, output 256 channels each path $\to$ Millions of operations

Picture: the four branches between a blue "Previous Layer" box and a green "Filter
Concatenation" box, topped by a pink "Next Layer" box.

## Slide 163: Inception Module with Dimensionality Reduction

Solution: Add $1 \times 1$ convolutions before expensive operations

Input: $28 \times 28 \times 256$, four branches:

- Direct: $1 \times 1$, 64
- Reduce: $1 \times 1$, 96 $\to$ $3 \times 3$, 128
- Reduce: $1 \times 1$, 16 $\to$ $5 \times 5$, 32
- Pool: $3 \times 3$ Pool $\to$ $1 \times 1$, 32

Concatenate: $28 \times 28 \times 256$ ($64 + 128 + 32 + 32 = 256$ channels)

Key Insight: $1 \times 1$ convs reduce channels before expensive $3 \times 3$ and
$5 \times 5$ operations

Picture: the module drawn as above, with the reduce convs in teal, the main convs in peach
and the pool in pink. These are the channel counts of GoogLeNet's Inception (3a), though
3a's real input has 192 channels. Saved as `slides/slide-163-inception-module.png`.

## Slide 164: Inception Module: Computational Savings

Without $1 \times 1$ reduction (naive):

- $3 \times 3$ conv: $28 \times 28 \times 256 \times 128 \times 3 \times 3 \approx 230M$ ops
- $5 \times 5$ conv: $28 \times 28 \times 256 \times 32 \times 5 \times 5 \approx 160M$ ops
- Total: $\sim$390M operations

With $1 \times 1$ reduction:

- $1 \times 1$ reduce: $28 \times 28 \times 256 \times 96 \times 1 \times 1 \approx 19M$ ops
- $3 \times 3$ conv: $28 \times 28 \times 96 \times 128 \times 3 \times 3 \approx 86M$ ops
- $1 \times 1$ reduce: $28 \times 28 \times 256 \times 16 \times 1 \times 1 \approx 3M$ ops
- $5 \times 5$ conv: $28 \times 28 \times 16 \times 32 \times 5 \times 5 \approx 10M$ ops
- Total: $\sim$118M operations

Result: $3.3\times$ reduction in computation! This is the bottleneck principle that became
standard in deep networks.

Picture: none. Checked: $231.2M$, $160.6M$ (sum $391.8M$); $19.3M$, $86.7M$, $3.2M$, $10.0M$.
[check: the exact with-reduction total is about $119.2M$; $118M$ is the sum of the rounded
terms. The ratio $391.8 / 119.2 = 3.3$ is right. Both totals count only the $3 \times 3$ and
$5 \times 5$ branches and leave out the direct $1 \times 1$ and pool branches.]

## Slide 165: GoogLeNet Architecture

Overall Structure: 22 layers deep

| Layer Type | Output Size | Details |
| --- | --- | --- |
| Conv $7 \times 7$, stride 2 | $112 \times 112 \times 64$ | |
| MaxPool $3 \times 3$, stride 2 | $56 \times 56 \times 64$ | |
| Conv $3 \times 3$, stride 1 | $56 \times 56 \times 192$ | |
| MaxPool $3 \times 3$, stride 2 | $28 \times 28 \times 192$ | |
| Inception (3a) | $28 \times 28 \times 256$ | 1st block |
| Inception (3b) | $28 \times 28 \times 480$ | |
| MaxPool $3 \times 3$, stride 2 | $14 \times 14 \times 480$ | |
| Inception (4a-4e) | $14 \times 14 \times 512$ to $832$ | 5 blocks |
| MaxPool $3 \times 3$, stride 2 | $7 \times 7 \times 832$ | |
| Inception (5a-5b) | $7 \times 7 \times 832$ to $1024$ | 2 blocks |
| Global AvgPool | $1 \times 1 \times 1024$ | NiN style |
| Dropout (40%) | $1 \times 1 \times 1024$ | Regularization |
| FC + Softmax | 1000 classes | Output |

Total: 9 Inception modules stacked with strategic pooling for downsampling

Picture: none. (The Inception rows are in blue.)

## Slide 166: Inception Module: Design Philosophy

Why does Inception work so well?

1. Multi-scale feature extraction
   - Different filters capture different scales
   - Network learns which scale is important per layer
2. Sparse connections
   - Not all inputs connected to all outputs
   - Mimics biological neural networks
3. Efficient computation
   - $1 \times 1$ bottlenecks reduce dimensions
   - Much fewer parameters than VGG
4. Increased network depth and width
   - Can go deeper without computational explosion
   - Multiple paths increase model capacity

Auxiliary Classifiers: GoogLeNet added intermediate classifiers during training to combat
vanishing gradients (removed at test time)

Picture: none.

## Slide 167: Inception Variants

Evolution of Inception Architecture:

| Version | Year | Key Innovation |
| --- | --- | --- |
| Inception v1 (GoogLeNet) | 2014 | Original inception module |
| Inception v2 | 2015 | Batch normalization |
| Inception v3 | 2015 | Factorized convolutions ($3 \times 3 \to 3 \times 1 + 1 \times 3$) |
| Inception v4 | 2016 | Combined with residual connections |
| Inception-ResNet | 2016 | Hybrid: Inception + skip connections |

Factorization Example (v3):

- Replace expensive $5 \times 5$ with two $3 \times 3$:
  - $5 \times 5$ conv: $25n^2$ operations
  - Two $3 \times 3$ convs: $9n^2 + 9n^2 = 18n^2$ operations
  - Savings: 28% fewer operations, same receptive field
- Further: Replace $3 \times 3$ with $3 \times 1 + 1 \times 3$:
  - $3 \times 3$ conv: $9n^2$ operations
  - $3 \times 1 + 1 \times 3$: $3n^2 + 3n^2 = 6n^2$ operations
  - Savings: 33% fewer operations

Picture: none. (The last two lines sit partly under the footer bar; read from the
extracted text.) Checked: $1 - 18/25 = 28\%$, $1 - 6/9 = 33\%$. Correct. Here $n$ is the
number of channels in and out, and the counts are per output position.

[check: in the Inception-v4 paper (Szegedy et al., 2016) "Inception-v4" itself has no
residual connections; the residual versions are Inception-ResNet-v1 and v2. The table's
v4 row describes Inception-ResNet.]

## Slide 168: ResNet (2015) - The Depth Problem

Surprising Discovery: Deeper networks performed worse than shallow networks on training
set!

Problem: Not overfitting (training error is higher!), but optimization difficulty
Hypothesis: Deeper networks struggle to learn even identity mappings

Picture: a line chart of Training Error (15 to 35) against Training Iterations (0 to 100).
Both start at 32. The 18-layer line (blue) falls to about 18; the 56-layer line (red)
falls more slowly to about 23, staying above the blue one throughout. The numbers are
illustrative, drawn for the slide.

## Slide 169: ResNet: The Residual Learning Idea

Key Insight: Instead of learning $H(\mathbf{x})$ directly, learn the residual
$F(\mathbf{x}) = H(\mathbf{x}) - \mathbf{x}$

- Traditional Block: Learn target mapping directly: $H(\mathbf{x}) = \text{layers}(\mathbf{x})$
- Residual Block: Learn the difference (residual): $H(\mathbf{x}) = F(\mathbf{x}) + \mathbf{x}$

Why easier? If identity is optimal, network just needs to learn $F(\mathbf{x}) = 0$ (push
weights to zero), which is easier than learning identity explicitly!

Picture: left, $\mathbf{x} \to$ Conv $\to$ Conv $\to H(\mathbf{x})$; right, $\mathbf{x} \to$
Conv $\to$ Conv $\to F(\mathbf{x}) \to$ "+" $\to H(\mathbf{x})$, with a red dashed "identity"
arc from $\mathbf{x}$ to the "+".

## Slide 170: Basic Residual Block

$$\mathbf{y} = F(\mathbf{x}) + \mathbf{x}$$

- Building Block for ResNet-18 and ResNet-34:
- Key Components:
  - Two $3 \times 3$ convolutions
  - Batch normalization after each conv
  - ReLU activation (one in middle, one at end)
  - Identity skip connection (red dashed)

Picture: bottom to top, $\mathbf{x} \to$ $3 \times 3$ Conv, 64 $\to$ Batch Norm $\to$ ReLU
$\to$ $3 \times 3$ Conv, 64 $\to$ Batch Norm $\to$ "+" $\to$ ReLU $\to \mathbf{y}$; the convs
and norms are bracketed as $F(\mathbf{x})$, and a red dashed "identity" line runs from
$\mathbf{x}$ to the "+".

## Slide 171: Bottleneck Residual Block

- Used in ResNet-50, ResNet-101, ResNet-152 for efficiency:
- Bottleneck Strategy: $1 \times 1$ reduce $\to$ $3 \times 3$ process $\to$ $1 \times 1$ expand
- Parameter savings: $256 \times 64 + 64 \times 64 \times 9 + 64 \times 256 = 70K$ vs.
  $256 \times 256 \times 9 = 590K$ ($8.4\times$ reduction!)

Picture: bottom to top, $\mathbf{x}$ (256 ch) $\to$ $1 \times 1$ Conv, 64 (Reduce) $\to$
BN + ReLU $\to$ $3 \times 3$ Conv, 64 (Process) $\to$ BN + ReLU $\to$ $1 \times 1$ Conv, 256
(Expand) $\to$ BN $\to$ "+" $\to$ ReLU $\to \mathbf{y}$ (256 ch), with a red dashed skip line
from $\mathbf{x}$ to the "+". Saved as `slides/slide-171-bottleneck-residual-block.png`.
Checked: $69{,}632$ vs. $589{,}824$, ratio $8.47$; "$8.4\times$" is that ratio cut, not
rounded ($8.5\times$ rounded).

## Slide 172: ResNet: Handling Dimension Mismatch

- Problem: What if input and output dimensions don't match?
- Solution: Projection Shortcut. When dimensions change (spatial or channel):
- Projection:
  - $1 \times 1$ convolution with stride=2 (downsample spatially)
  - Adjusts number of channels
  - Enables skip connection even when dimensions change

Picture: $\mathbf{x}$ ($56 \times 56 \times 64$) $\to$ Conv + BN $\to$ Conv + BN $\to$ "+"
$\to \mathbf{y}$ ($28 \times 28 \times 128$); the shortcut, drawn as a solid red line, passes
through a pink "$1 \times 1$ Conv, stride=2" box labelled "Match dimensions". Saved as
`slides/slide-172-projection-shortcut.png`.

## Slide 173: ResNet Architecture Family

| Layer | ResNet-18 | ResNet-34 | ResNet-50 | ResNet-101 |
| --- | --- | --- | --- | --- |
| Conv1 | $7 \times 7$, 64, stride 2 | (same) | (same) | (same) |
| Conv2_x | $[3 \times 3, 64] \times 2$ | $\times 3$ | $[1 \times 1, 64;\ 3 \times 3, 64;\ 1 \times 1, 256] \times 3$ | $\times 3$ |
| Conv3_x | $[3 \times 3, 128] \times 2$ | $\times 4$ | $[1 \times 1, 128;\ 3 \times 3, 128;\ 1 \times 1, 512] \times 4$ | $\times 23$ |
| Conv4_x | $[3 \times 3, 256] \times 2$ | $\times 6$ | $[1 \times 1, 256;\ 3 \times 3, 256;\ 1 \times 1, 1024] \times 6$ | $\times 6$ |
| Conv5_x | $[3 \times 3, 512] \times 2$ | $\times 3$ | $[1 \times 1, 512;\ 3 \times 3, 512;\ 1 \times 1, 2048] \times 3$ | $\times 3$ |
| Total Layers | 18 | 34 | 50 | 101 |
| Parameters | 11.7M | 21.8M | 25.6M | 44.5M |
| Top-5 Error | 10.2% | 9.6% | 7.7% | 7.1% |

(The slide writes each row's block once across two columns, for example
"$[3 \times 3, 64] \times 2/3$" over ResNet-18 and ResNet-34 and
"$[\ldots] \times 4/23$" over ResNet-50 and ResNet-101, with the per-network repeat counts
in a second line underneath. The table above spreads them out.)

Picture: none.

[check: ResNet-101's repeat counts are 3, 4, 23, 3 (He et al., 2016), not 3, 23, 6, 3 as
printed: the 23 blocks sit in Conv4_x, and Conv3_x has 4. The printed counts give
$(3 + 23 + 6 + 3) \cdot 3 + 2 = 107$ layers, not 101; the correct ones give
$(3 + 4 + 23 + 3) \cdot 3 + 2 = 101$. Also, a basic block for ResNet-18 and 34 holds two
$3 \times 3$ convs, $[3 \times 3, 64;\ 3 \times 3, 64]$, as slide 170 shows, though this
table lists one; with two per block, ResNet-18 is $(2+2+2+2) \cdot 2 + 2 = 18$ layers.
The top-5 error figures could not be matched to one source.]

## Slide 174: Why Do Residual Connections Work?

Multiple explanations:

1. Gradient Flow
   - Skip connections create "gradient highways"
   - Backprop: $\dfrac{\partial \mathcal{L}}{\partial \mathbf{x}} = \dfrac{\partial \mathcal{L}}{\partial \mathbf{y}} \cdot \left(1 + \dfrac{\partial F}{\partial \mathbf{x}}\right)$
   - Gradient always has direct path (the "1" term)
2. Ensemble Behavior
   - Network behaves like ensemble of shallow networks
   - Each path through skip connections = different network
   - $2^n$ implicit paths in $n$-block network
3. Feature Reuse
   - Earlier features directly accessible to later layers
   - No information bottleneck
   - Layers can refine features instead of recreating them

Picture: none.

## Slide 175: ResNet: Key Takeaways

Revolutionary Impact: ResNet enabled training of networks with 100+ layers, winning
ImageNet 2015 with 3.6% error (superhuman performance on ImageNet!)

Core Contributions:

1. Residual Learning: Learn $F(\mathbf{x}) = H(\mathbf{x}) - \mathbf{x}$ instead of $H(\mathbf{x})$
2. Skip Connections: Identity shortcuts for gradient flow
3. Very Deep Networks: 50-152 layers trainable (even 1000+ demonstrated)
4. Bottleneck Design: Efficient deep networks using $1 \times 1$ convolutions

Impact on Field:

- Skip connections now standard in almost all architectures
- DenseNet, U-Net, EfficientNet all use residual-style connections
- Transfer learning: ResNet features widely used as backbones
- Enabled modern very deep networks (Transformers also use residuals!)

Picture: none.

## Slide 176: Class Exercise: Why Skip Connections Help (question)

The question page of slide 177, before the working is shown. Typed out in full on
slide 177.

## Slide 177: Class Exercise: Why Skip Connections Help

Question: A plain network has 20 layers, and backprop multiplies 20 local derivatives, each
about 0.5. How much of the gradient reaches layer 1?

- $0.5^{20} \approx 9.5 \times 10^{-7}$: early layers barely learn (vanishing gradient).
- Residual block: $\mathbf{y} = \mathbf{x} + F(\mathbf{x}) \Rightarrow \dfrac{\partial \mathbf{y}}{\partial \mathbf{x}} = 1 + \dfrac{\partial F}{\partial \mathbf{x}}$
- The "1" gives the gradient a direct path through every block, so it cannot shrink to zero
  just because $F'$ is small.

Think: if the best mapping for a block is the identity, what must $F$ learn?
$F(\mathbf{x}) = 0$: just drive the weights towards zero, which is much easier than
learning an identity through stacked non-linear layers.

Picture: none. Checked: $0.5^{20} = 1/1{,}048{,}576 = 9.54 \times 10^{-7}$. Correct.

## Slide 178: Table of Contents (section divider)

Divider before section 7, Transfer Learning.

## Slide 179: Transfer Learning Concept

Definition: Using a pre-trained model on one task as the starting point for a related task

Why Transfer Learning?

- Limited Data: Small datasets benefit from pre-trained features
- Computational Efficiency: Avoid training from scratch
- Better Performance: Often achieves better results
- Feature Reusability: Low-level features are transferable

Common Scenario

- Source Task: ImageNet classification (1.2M images, 1000 classes)
- Target Task: Your specific classification problem
- Assumption: Similar low-level visual features

Picture: none.

## Slide 180: ImageNet Data

No text of the slide's own; two figures from the AlexNet paper (Krizhevsky et al., 2012),
with their captions.

- Figure 3: 96 convolutional kernels of size $11 \times 11 \times 3$ learned by the first
  convolutional layer on the $224 \times 224 \times 3$ input images. The top 48 kernels were
  learned on GPU 1 while the bottom 48 kernels were learned on GPU 2. (The slide's caption
  stops at "on GPU".)
- Figure 4: (Left) Eight ILSVRC-2010 test images and the five labels considered most
  probable by the model, the correct label under each image and its probability shown with
  a red bar if it is in the top 5. (Right) Five ILSVRC-2010 test images in the first column;
  the other columns show the six training images whose last-hidden-layer feature vectors are
  closest to the test image's.

Picture: left, a grid of 96 small filter images (the top half mostly grey edge and stripe
patterns at various angles, the bottom half coloured blobs); right, the eight labelled
photos (mite, container ship, motor scooter, leopard, grille, mushroom, cherry, Madagascar
cat) and five rows of similar-image matches (flowers, elephants, ships, pumpkins, dogs).

## Slide 181: ImageNet Data

The ImageNet set that was used has ~1.2 million images and 1000 classes.

Accuracy is measured as top-5 performance: Correct prediction if the true label matches one
of the top 5 predictions of the model.

Picture: a larger copy of the eight test photos from Figure 4, each with its five top
labels and bars (for example "mite" ranked first for the mite; "convertible" ranked above
the true label "grille" for the car; "dalmatian" above "cherry").

## Slide 182: Transfer Learning Strategies

Strategy 1: Feature Extraction

- Freeze pre-trained layers
- Train only classifier (final layer)
- Use when: Small dataset, similar to pre-trained data

Strategy 2: Fine-tuning

- Initialize with pre-trained weights
- Train entire network with low learning rate
- Use when: Medium dataset, somewhat similar data

Strategy 3: Selective Fine-tuning

- Freeze early layers, fine-tune later layers
- Balance between feature extraction and fine-tuning
- Use when: Medium dataset, different but related data

Picture: none.

## Slide 183: Transfer Learning Guidelines

A two-by-two grid: Data Similarity (Similar, Different) up the side, Dataset Size (Small,
Large) along the bottom.

| | Small dataset | Large dataset |
| --- | --- | --- |
| Similar data | **Feature Extraction**: Freeze conv layers, Train classifier only | **Fine-tuning**: Small learning rate, All layers |
| Different data | **Train from scratch** or selective Fine-tuning | **Train from scratch**: Large dataset, Different domain |

Picture: the grid drawn with dashed dividers and axis arrows. Saved as
`slides/slide-183-transfer-grid.png`.

## Slide 184: Discussion: Which Transfer Learning Strategy? (question)

The question page of slide 185, with the Strategy column empty. Typed out in full on
slide 185.

## Slide 185: Discussion: Which Transfer Learning Strategy?

Use the size/similarity grid from the previous slide (source model: ImageNet).

| Target task | Strategy |
| --- | --- |
| 500 photos of 5 dog breeds | Feature extraction: freeze the network, train the classifier |
| 1 million product photos for an online shop | Fine-tune all layers with a small learning rate |
| 800 thermal-camera images of machine faults | Selective fine-tuning: keep early layers, retrain later ones |
| 2 million multispectral satellite tiles | Train from scratch (pre-trained weights only as initialisation) |

Picture: none.

## Slide 186: Table of Contents (section divider)

Divider before section 8, CNN Applications.

## Slide 187: Image Classification

Task: Assign a single label to an entire image

- Examples: CIFAR-10, ImageNet, medical image diagnosis
- Architecture: Standard CNN $\to$ Global Average Pooling/FC $\to$ Softmax
- Loss Function: Cross-entropy loss
- Metrics: Accuracy, Top-k accuracy

Key Considerations

- Data augmentation crucial for generalization
- Class imbalance handling
- Proper train/validation/test splits

Picture: none.

## Slide 188: Object Detection

Task: Locate and classify multiple objects in an image

- Output: Bounding boxes + class labels
- Approaches:
  - Two-stage: R-CNN, Fast R-CNN, Faster R-CNN
  - One-stage: YOLO, SSD
- Challenges: Multiple scales, varying object sizes, real-time requirements

Picture: none.

## Slide 189: Semantic Segmentation

Task: Classify every pixel in the image

- Output: Dense pixel-wise predictions
- Architectures:
  - FCN: Fully Convolutional Networks
  - U-Net: Encoder-decoder with skip connections
  - DeepLab: Atrous convolutions, multi-scale features
- Applications: Medical imaging, autonomous driving, satellite imagery

Picture: none.

## Slide 190: Other CNN Applications

Computer Vision Tasks

- Face Recognition: Identity verification, face detection
- Style Transfer: Artistic style application
- Image Generation: GANs, VAEs
- Super-Resolution: Enhance image quality

Beyond Computer Vision

- Natural Language Processing: Text classification, sentiment analysis
- Audio Processing: Speech recognition, music analysis
- Time Series: 1D convolutions for sequential data
- Graph Neural Networks: Graph convolutions

Picture: none.

## Slide 191: Table of Contents (section divider)

Divider before section 9, Implementation Considerations.

## Slide 192: Practical Implementation Tips

Data Preprocessing

- Normalize pixel values (0-1 or standardize)
- Data augmentation: rotation, flipping, cropping, color jittering
- Proper train/validation/test splits

Architecture Design

- Start simple, add complexity gradually
- Use batch normalization for faster training
- Apply dropout for regularization
- Monitor validation performance

Training Strategy

- Use appropriate learning rate scheduling
- Early stopping to prevent overfitting
- Gradient clipping for stability
- Use pre-trained models when possible

Picture: none.

## Slide 193: Common Pitfalls and Solutions

Overfitting

- Symptoms: High training accuracy, poor validation accuracy
- Solutions: More data, data augmentation, dropout, L2 regularization

Underfitting

- Symptoms: Poor performance on both training and validation
- Solutions: Larger model, more training time, lower regularization

Vanishing/Exploding Gradients

- Solutions: Proper initialization, batch normalization, residual connections

Computational Efficiency

- Use appropriate batch sizes
- Mixed precision training
- Model compression techniques

Picture: none.

## Slide 194: Exit Quiz (question)

The question page of slide 195, without the answer line. Typed out in full on slide 195.

## Slide 195: Exit Quiz

1. A $64 \times 64 \times 3$ input, 10 filters of $3 \times 3$, no padding, stride 1.
   Output shape?
   (a) $62 \times 62 \times 3$ (b) $62 \times 62 \times 10$ (c) $64 \times 64 \times 10$
   (d) $21 \times 21 \times 10$
2. Parameters in that layer (with bias)? (a) 280 (b) 270 (c) 90 (d) 2,800
3. Learnable parameters in a $2 \times 2$ max-pooling layer? (a) 4 (b) 1 (c) 0
   (d) depends on channels
4. Which grows the receptive field without reducing resolution? (a) strided conv
   (b) max pooling (c) dilated conv (d) $1 \times 1$ conv
5. Very deep plain networks had higher training error mainly because of: (a) overfitting
   (b) optimisation difficulty (c) too few parameters (d) softmax

Answers: 1 (b); 2 (a): $(27 + 1) \times 10$; 3 (c); 4 (c); 5 (b), fixed by residual
connections.

Picture: none. Checked: $64 - 3 + 1 = 62$; $(3 \cdot 3 \cdot 3 + 1) \cdot 10 = 280$. All
answers correct.

## Slide 196: Table of Contents (section divider)

Divider before section 10, Summary.

## Slide 197: Key Takeaways

Core Concepts

- CNNs exploit spatial structure through local connectivity and parameter sharing
- Convolution, pooling, and non-linear activations are building blocks
- Hierarchical feature learning: edges $\to$ shapes $\to$ objects

Architecture Evolution

- LeNet $\to$ AlexNet $\to$ VGG $\to$ GoogLeNet $\to$ ResNet $\to$ Modern architectures
- Key innovations: ReLU, dropout, batch normalization, residual connections
- Trend: Deeper networks with better optimization techniques

Picture: none.

## Slide 198: Practical Guidelines

- Start with transfer learning when possible
- Data augmentation is crucial for generalization
- Monitor both training and validation metrics
- Use appropriate regularization techniques
- Implement a simple CNN from scratch
- Experiment with different architectures on CIFAR-10
- Try transfer learning with pre-trained models
- Explore data augmentation techniques

Picture: none.

## Slide 199: References

- Zhang, A., Lipton, Z. C., Li, M., & Smola, A. J. (2023). Dive into deep learning.
  Cambridge University Press. Chapters 6 and 7.
- Goodfellow, I., Bengio, Y., Courville, A. (2016). Deep Learning. MIT Press.
- LeCun, Y., Bottou, L., Bengio, Y., & Haffner, P. (1998). Gradient-based learning applied
  to document recognition. Proceedings of the IEEE, 86(11), 2278-2324.
- Krizhevsky, A., Sutskever, I., & Hinton, G. E. (2012). ImageNet classification with deep
  convolutional neural networks. Advances in NIPS.
- Simonyan, K., & Zisserman, A. (2014). Very deep convolutional networks for large-scale
  image recognition. arXiv preprint arXiv:1409.1556.
- Szegedy, C., et al. (2015). Going deeper with convolutions. Proceedings of the IEEE CVPR.
- He, K., Zhang, X., Ren, S., & Sun, J. (2016). Deep residual learning for image
  recognition. Proceedings of the IEEE CVPR.

Picture: none.

## Notes from part B (pages 101 to 199): what I was unsure of

- Footer, same on every page: a three-colour bar (yellow, blue, red) reading "Deep Neural
  Network" and "N / 199", with a faint BITS crest behind the text. From about page 180 the
  page number moves into a red bar at the top right, and the extracted text carries a
  second, stale counter ("74 / 1", "141 / 1") left over from an older build of the deck.
  None of it is typed above.
- Slide 116: the printed convolution has one wrong entry (row 2, column 4), which also
  changes the pooled output. Worth a second pair of eyes, since the post will likely redraw
  this example.
- Slide 173: the ResNet-101 repeat counts look wrong (printed 3, 23, 6, 3; should be
  3, 4, 23, 3), and the top-5 error row could not be matched to one published source.
- Slides 135, 142, 143, 167: conceptual slips flagged with `[check: ...]` (the
  $H \times W \times C$ "constant", depth's "sub-linear" parameter growth, the loose
  EfficientNet formula, Inception-v4 described as residual). These are statements, not
  worked answers; the main session may want to drop or keep those notes.
- Slides 141 and 167: the last line or two sit under the footer bar and were read from the
  extracted text ("Residual connections"; "Savings: 33% fewer operations").
- Slide 150's error figure is cut off on the slide after "15.3".
