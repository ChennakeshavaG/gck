# Facts for "Convolution by hand: a kernel, its feature map, and why it needs so few weights"

Fragments on purpose: facts only, no wording to reuse. All numbers recomputed by script.

## Links (full addresses, use each once or more)
Earlier posts:
- first sketch of kernel (filter), feature map, stride, pooling: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/
- intensity, channels, locality, bounding box, object recognition, the 6 by 6 image with 576 weights, the 150,529,000 count: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network/
- backpropagation and one gradient descent update: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/
- hyperparameters: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- sparse data: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/
- cosine similarity: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/04-angles-and-orthogonality/
Later posts:
- the fully connected end of a CNN, pooling, small kernels early: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/
- a 3 by 3 kernel worked in full, with ReLU and pooling: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/
- filters across channels, stacks of maps: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/
- stride and padding, one formula for both: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/
- how kernel values are learned, step by step: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/07-how-a-cnn-learns-its-kernels/

Four headings to use exactly as written, other pages link to them:
- Where the saving in weights comes from
- Who chooses the kernel
- Kernels as patterns: finding a face
- Colour images and many kernels

## What problem this solves
- fully connected layer on an image (link, images as numbers): a separate weight for every pixel into every neuron, and neighbouring pixels treated as unrelated inputs
- convolution answers both: one small grid of weights, reads a few neighbouring pixels at a time, used again at every position
- this post: the arithmetic done in full on a 5 by 5 image, then the weights counted

## The terms (reminders, link the tour)
- **kernel**, also called a **filter**: a small grid of weights
- **stride**: the fixed step by which it moves
- at each position: each weight times the pixel under it (**element-wise multiplication**), products added into one number
- **feature map**: the grid of these numbers, in the same order as the positions
- **convolution**: the sliding, multiplying and adding

## Worked example: a 1 by 3 kernel on a 5 by 5 image. Figures `steps`, `edge`
- image: 5 by 5, one channel. number = intensity, how bright (link). here 10 = bright, 0 = dark
- every row: 10, 10, 10, 0, 0. left three columns bright, right two dark
- kernel: one row, three weights, $[0, 1, -1]$. stride 1
- pixels and rows counted from 1 here
- on a window $a, b, c$:

$$
0 \cdot a + 1 \cdot b + (-1) \cdot c = b - c
$$

- so output = middle pixel minus the pixel to its right
- ask BEFORE the figure `steps`: the kernel on the first window of row 1? then one pixel further right?
- row 1:

| Window | Pixels | Output |
| --- | --- | --- |
| 1 to 3 | 10, 10, 10 | $10 - 10 = 0$ |
| 2 to 4 | 10, 10, 0 | $10 - 0 = 10$ |
| 3 to 5 | 10, 0, 0 | $0 - 0 = 0$ |

- in full, as in the figure: $0 \times 10 + 1 \times 10 - 1 \times 10 = 0$. $0 \times 10 + 1 \times 10 - 1 \times 0 = 10$. $0 \times 10 + 1 \times 0 - 1 \times 0 = 0$
- `steps`: image and kernel at the top, then three panels, the kernel one pixel further right in each, the first row of the map filling to 0, 10, 0
- a row of five has room for three windows of three. the kernel is one row tall, so it also visits each of the five rows. all rows of the image alike, so every row gives 0, 10, 0
- result: 5 by 3 feature map (5 rows, 3 columns)
- `edge`: the image, and under it the whole map, each value drawn under the middle of the window that made it. column of 10s: under the last bright column, beside the line where bright meets dark

### What the numbers mean
- 0 where the middle pixel and its right neighbour are equal, $b - c = 0$: flat areas
- 10 only where the middle pixel is bright and the one to its right is dark: the boundary
- **edge**: a boundary between bright and dark. this one runs from top to bottom
- so $[0, 1, -1]$ = a **vertical edge detector**. on an image of flat areas its map is zero except where brightness changes from left to right
- reversed edge, dark left and bright right: $0 - 10 = -10$. the sign says which side is bright
- same three weights as one column, 3 by 1: finds horizontal edges

### Aside: what deep learning calls convolution
- mathematics and signal processing: convolution flips the kernel before sliding. unflipped sliding = **cross-correlation**
- deep learning: unflipped, still called convolution
- no loss, because the kernel is learned: the learned kernel comes out flipped compared with the one true convolution would learn

## How big the feature map is. Figure `size`
- one direction, image $n$ pixels wide, kernel $k$ wide, stride 1, kernel wholly inside the image: $n - k + 1$ positions
- why: the kernel's left edge can start at pixel 1, 2, and so on up to $n - k + 1$. there its right edge is on the last pixel
- width and height separately
- worked example: $5 - 3 + 1 = 3$ columns, $5 - 1 + 1 = 5$ rows
- 3 by 3 kernel on 224 by 224: $224 - 3 + 1 = 222$, so 222 by 222
- stride $s$: the kernel jumps $s$ pixels at a time. positions:

$$
\left\lfloor \frac{n - k}{s} \right\rfloor + 1
$$

- $\lfloor \cdot \rfloor$, the floor: round down to a whole number
- $n = 8$, $k = 3$, $s = 2$:

$$
\left\lfloor \frac{8 - 3}{2} \right\rfloor + 1 = 2 + 1 = 3
$$

- why round down: a fourth position would start at pixel 7 and run past the edge
- $s = 1$ gives $n - k + 1$ again
- `size`: a row of 8 pixels, kernel 3 wide. stride 1: 6 positions. stride 2: 3 positions, starting at pixels 1, 3, 5. pixel 8 never covered
- condition for both formulas: kernel no larger than the image, stays inside it, no padding
- **padding**: a border of zeros around the image. the kernel can then sit over the edges, and the map can keep the image's size. stride and padding in full, one formula for both: link

### Live demo `slide`
- shows: a small image at the top, the feature map under it, each map value under the middle of its window. bottom line: the multiply-and-add for the current position
- images: the 5 by 5 one above, and an 8 by 8 one with a diagonal edge, bright at the lower left. kernels: $[0, 1, -1]$, a 3 by 3 vertical edge kernel (every row $1, 0, -1$), a 3 by 3 horizontal edge kernel (rows $1, 1, 1$ / $0, 0, 0$ / $-1, -1, -1$, top row minus bottom row)
- buttons: "image", "kernel", "back", "step", "all". tap a pixel or a map cell to jump there, or drag the outlined window
- to try, BEFORE the demo:
  - step through the worked example, compare with the panels
  - the 5 by 5 image with the horizontal kernel: what will the map hold?
  - the 8 by 8 image, each kernel in turn: which of them mark the diagonal?
- what to see, AFTER the demo:
  - 5 by 5 with the horizontal kernel: all zeros, nothing changes from one row to the next
  - 8 by 8: both vertical kernels mark the diagonal with positive values. the horizontal one marks it too, with negative values: the lower row of a window holds more bright pixels than the upper. a diagonal edge is partly vertical, partly horizontal
  - sizes on the 8 by 8 image: 1 by 3 kernel, $8 - 1 + 1 = 8$ rows and $8 - 3 + 1 = 6$ columns. 3 by 3 kernel, 6 by 6
- a 3 by 3 kernel worked in full, value by value: link, convolution, ReLU and pooling

## Where the saving in weights comes from. Figure `share`
- a common explanation: the kernel saves weights by squeezing the image, three pixels in, one number out, 5 by 5 to 5 by 3. the map is smaller, but the saving in this layer's weights does not come from there
- compare: one row of five pixels turned into three outputs, two ways
- `share`: fully connected, 15 lines, each with its own weight. convolution, each output joined only to the three pixels above it, 9 lines, all outputs using the same three weights w1, w2, w3
- **local connectivity**: each output connected only to a small patch of neighbouring pixels, here three. rests on locality, neighbouring pixels belong together (link)
- **parameter sharing**: every output uses the same weights, the kernel's. a kernel that finds an edge at the top left finds it anywhere else: no need to learn it again for each position
- whole 5 by 5 image, 15 outputs, weights only:

| Layer | Weights |
| --- | --- |
| fully connected | $25 \times 15 = 375$ |
| local connectivity only | $15 \times 3 = 45$ |
| local and shared | 3 |

- with one bias for the kernel: 4 parameters
- local connectivity cuts by about 8 here ($375 / 45 = 8.3$), sharing by 15 more
- sharing makes the count independent of the image's height and width (same kernel size, same channels, same number of kernels)
- proof that the smaller map is not the reason: pad with one column of zeros on the left and one on the right, the map is 5 by 5, same size as the image, still 3 weights
- in code: fully connected layer = a separate function with its own constants for every output. convolution = one small function called on every window
- the smaller map does help later, a second and smaller effect: a CNN usually ends with fully connected layers (link, how a CNN is built), fewer numbers reaching them = fewer weights there. most of that shrinking usually comes from **pooling**, a step that keeps one number per small block of the map (same link), not from the convolution

## Who chooses the kernel
- question: $[0, 1, -1]$ was chosen by hand here. who decides the filter in a real network?
- the shape: the person building the network. kernel size, number of kernels in a layer, stride. **hyperparameters**: settings fixed before training (link)
- rules of thumb exist, such as small kernels in the early layers (link, how a CNN is built)
- the values inside: weights, learned in training like any other. backpropagation computes how the loss changes with each, gradient descent adjusts them (link)
- nobody tells a network to look for vertical edges. networks trained on photos usually end up with many first-layer kernels that respond to edges, as $[0, 1, -1]$ does. edges help with most tasks on photos
- step by step: link, how a CNN learns its kernels

## Kernels as patterns: finding a face. Figure `faces`
- a kernel gives a large output where the patch under it looks like the kernel's own pattern: bright where its weights are positive, dark where they are negative. (compare patches of similar brightness and contrast: if the weights do not add to 0, a brighter patch alone also changes the output)
- a face has patterns in fixed places: eyes darker than the cheeks below them, and darker than the bridge of the nose between them
- filters made of dark and light rectangles. dark part = weights $-1$, pixels subtracted. light part = weights $+1$, pixels added. output large where the area under the light part is brighter than the area under the dark part
- `faces`: left, a face in a bounding box, a 2 by 1 filter laid over the eyes and cheeks. right, three filters: 2 by 1, $-1$ over $+1$, eyes over cheeks. 1 by 2, $-1$ beside $+1$, an edge. 1 by 3, $-1, +1, -1$, eyes on both sides of the nose bridge
- the 2 by 1 filter: across the eyes a large output, dark half on the darker eyes, light half on the brighter cheeks. on an evenly bright patch the two halves cancel, about 0
- deeper: the 1 by 3 filter has two dark parts and one light, so with equal widths an evenly bright patch gives a negative value, not 0. it is still largest where the middle is bright and the sides dark
- each filter covers a different part of the face. a face is found where many of them respond together. the detector then draws a **bounding box**, the rectangle around the object (link, images as numbers)
- **Haar-like features**: these rectangles, from the Viola-Jones face detector of 2001, an early detector fast enough to find faces in live video
- same kind of kernel as $[0, 1, -1]$: compares the brightness of neighbouring areas
- difference from a CNN: Haar-like features designed by hand, a CNN learns its own
- **face recognition**: whose face it is, by comparing it with the stored face of the owner. a phone's face lock does this, one step past finding a face. why it rejects another person's face
- not the same as object recognition (link, images as numbers): that says what kind of object is in each box, such as "person", not which person

## Colour images and many kernels. Figure `filters`
- colour image: three channels, red, green, blue, each a grid of the same size (link)
- a kernel on a colour image covers all three: a 3 by 3 filter is really 3 by 3 by 3
- $3 \times 3 \times 3 = 27$ weights, nine per channel
- at each position: 27 products, added, plus the filter's bias = one number
- so one filter gives one feature map, however many channels the input has
- `filters`: top, a 3 by 3 by 3 filter reaching through the R, G, B grids, summed to one value of one map. bottom, 64 filters, 64 maps, the count 1,792
- a layer of 64 such filters:

$$
\begin{aligned}
&(3 \times 3 \times 3 + 1) \times 64 \\
&= 28 \times 64 = 1{,}792
\end{aligned}
$$

- 3 by 3 = kernel size. third 3 = channels. 1 = each filter's bias. 64 = number of filters
- one fully connected layer of 1,000 neurons on a 224 by 224 colour image: 150,529,000 parameters (link), about 84,000 times as many
- 1,792 does not depend on the image's height and width
- question: one filter already slides over the whole image, so what are 64 for?
  - each of the 64 slides over the whole image, not over a part of it
  - each has its own 27 weights and bias, so each can learn a different pattern: vertical edges, horizontal edges, a patch of a certain colour
  - each gives its own map: 64 feature maps
  - output on $224 \times 224 \times 3$, stride 1, no padding: $222 \times 222 \times 64$
  - a GPU can compute the 64 maps at the same time. a bonus for speed, not the reason: 64 filters for 64 patterns
- the next convolution layer reads the 64 maps as 64 channels: each of its 3 by 3 filters has $3 \times 3 \times 64 = 576$ weights
- worked number by number: link, convolution across channels

## Neighbours in other kinds of data. Figure `sentence`
- question: does convolution suit other data, such as text?
- it works on images because neighbouring pixels are related
- **document-word matrix**: one row per document, one column per word, 1 where the word appears. five documents, four words, made up for illustration:

```text
     cricket film movie soccer
D1      1      0     0     0
D2      0      0     0     0
D3      0      1     1     1
D4      0      0     0     1
D5      0      1     1     0
```

- real collections: tens of thousands of words, each document uses few, almost every cell 0. **sparse** (link). usually has to be made smaller
- **TF-IDF**, term frequency and inverse document frequency: common variant, weights in place of the 1s. high for a word frequent in one document and rare in the others
- convolution: the wrong tool for this matrix. columns side by side are not related, they could be sorted in any order and the data would say the same. a kernel along them would add up words that only happen to sit together. making it smaller = a different problem, reducing the number of dimensions
- **embedding**: each word becomes a list of numbers, a vector. related words get similar vectors. how natural language processing (NLP) captures relations between words
- **distributional hypothesis**, the idea behind them: words that appear in similar contexts tend to have similar meanings. "film" and "movie" get close vectors, "see" and "watch" too
- closeness: often measured with cosine similarity (link). embeddings are taught later, in the NLP subject
- once each word is a vector, a sentence has neighbours in a fixed order: convolution fits
- `sentence`: "the film was not very good", six words, one column of four numbers each. a kernel three words wide over "not very good", one number out. it fits in $6 - 3 + 1 = 4$ places, so 4 outputs. the kernel spans all four numbers of each word
- a kernel three words wide can learn to respond to a negation followed by praise, which no single word shows
- sound: a recording = a row of measurements over time, a kernel slides along it
- condition: convolution suits data where neighbours, in an order that means something, belong together

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $a, b, c$ | "a, b, c": the three pixels under the kernel, left to right |
| $n$ | "n": the image's size in pixels along one direction |
| $k$ | "k": the kernel's size along the same direction |
| $s$ | "s": the stride, how many pixels the kernel moves each time |
| $\lfloor x \rfloor$ | "floor of x": $x$ rounded down to a whole number |

## To remember
- kernel (filter) = small grid of weights. at each position multiply by the pixels under it, add. the grid of results = the feature map
- $[0, 1, -1]$ = middle pixel minus its right neighbour. 0 on flat areas, large at a vertical edge. the sign says which side is bright
- no padding: $n - k + 1$ positions per direction at stride 1, $\lfloor (n - k)/s \rfloor + 1$ at stride $s$
- the saving in weights: local connectivity (a small patch per output) and parameter sharing (the same kernel for every output), not the smaller map
- the designer chooses kernel size, number of kernels, stride. training learns the values
- colour image: a 3 by 3 filter is 3 by 3 by 3, one map per filter. 64 filters: $(27 + 1) \times 64 = 1{,}792$ parameters, 64 maps, each filter free to learn its own pattern
- convolution fits data whose neighbours, in a meaningful order, belong together: images, sentences as word vectors, sound. not columns without an order

## Test yourself
1. kernel $[0, 1, -1]$, stride 1, on the row 0, 0, 10, 10, 10. three outputs? what does the sign of the non-zero one say? -> windows 0, 0, 10. 0, 10, 10. 10, 10, 10. outputs $0 - 10 = -10$, $10 - 10 = 0$, $10 - 10 = 0$. $-10$: dark on the left, bright on the right. the worked example, bright on the left, gave $+10$
2. 28 by 28 grayscale image, 5 by 5 kernel, stride 1, no padding: size of the map? 9 by 9 image, 3 by 3 kernel, stride 2, no padding? -> $28 - 5 + 1 = 24$, 24 by 24. $\lfloor (9 - 3)/2 \rfloor + 1 = 3 + 1 = 4$, 4 by 4 (this one on its own formula line)
3. parameters, biases included: 32 filters of 5 by 5 on a colour image? 128 filters of 3 by 3 reading the 64 maps of the 1,792-parameter layer? -> $5 \times 5 \times 3 = 75$ weights and a bias, $(75 + 1) \times 32 = 2{,}432$. each filter spans all 64 maps: $3 \times 3 \times 64 + 1 = 577$, $577 \times 128 = 73{,}856$
4. which suit convolution, and why: (a) a year of hourly temperatures. (b) a table of customers with columns age, income, city. (c) a document-word matrix? -> (a) yes: neighbouring hours are related, in a fixed order, the kernel slides along time. (b) no: the columns have no order, and each row is one customer, not a sequence. (c) no: columns can be in any order, a kernel would add up unrelated words. its problem is sparseness, which needs fewer dimensions
5. what is wrong: "A layer has 64 filters so that each filter can cover one sixty-fourth of the image, which makes it 64 times faster." -> every filter slides over the whole image. each has its own weights, can learn a different pattern, gives its own map, so 64 maps. a GPU can compute them at the same time, but speed is not the reason for 64
6. draw from memory the two ways of joining five pixels to three outputs, fully connected and by convolution. count the weights, mark which lines share a weight -> fully connected: 15 lines, 15 weights. convolution: 9 lines, 3 weights. the left line of every output shares one weight, the middle lines another, the right lines a third
7. the 6 by 6 image of the images-as-numbers post (link), 3 by 3 kernel, stride 1, no padding. size of the map? weights with local connectivity only? with sharing as well? compare with the 576 weights of the fully connected layer there -> $6 - 3 + 1 = 4$, 4 by 4, 16 outputs. local only: 9 weights each, $16 \times 9 = 144$. shared: 9 weights, plus 1 bias. fully connected: $16 \times 36 = 576$. local connectivity cuts by 4, sharing by 16 more

## Figures and demo, where they help
- `steps`: after the question on the first window. `edge`: the whole map. `size`: with the size rule. demo `slide`: after the size rule. `share`: before the two ideas. `faces`: with the rectangle filters. `filters`: with the 27 weights. `sentence`: after embeddings
