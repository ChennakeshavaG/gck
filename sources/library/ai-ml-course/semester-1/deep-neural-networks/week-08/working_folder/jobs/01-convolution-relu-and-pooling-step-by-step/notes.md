# Facts for "Convolution, ReLU and pooling, one step at a time"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about".

## Description (front matter), what it must cover
- one 3 by 3 filter, 6 by 6 image to 4 by 4 feature map. ReLU: negatives to 0. pooling: one number per 2 by 2 block. every value by hand

## Links (full addresses, use each once or more)
- kernel of three weights by hand, positions rule, why few weights, unflipped kernel, who chooses the kernel: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/
- the block a CNN repeats, features built in layers, pooling and small shifts, why an activation follows each convolution: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/
- first sketch of kernels and pooling: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/
- ReLU first explained: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/
- choosing activation functions, vanishing gradient, dying ReLU: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/
- ReLU slope inside backpropagation, 0 used at exactly 0: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/
- regularization: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/
- several channels, stacks of maps; the next post: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/
- stride, padding, output size: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/
- how kernels are learned, gradient through pooling: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/07-how-a-cnn-learns-its-kernels/
- global average pooling: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/
- AlexNet: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/

## What this post does. Figure `path`
- known already (links, week 7): a kernel of three weights slid along a 5 by 5 image. a CNN repeats a block: convolution, activation, pooling
- here: that block with every number written out, 6 by 6 image, two 3 by 3 filters, each value checkable by hand
- filter = kernel: small grid of weights that slides over the image
- `path`: filter 2 through the block. image 6 by 6, feature map 4 by 4, after ReLU 4 by 4, pooled 2 by 2. in the image, 1s dark. in the maps, positive cells in the accent colour, negative grey, 0 empty
- image: one channel, only 0s and 1s, so small arithmetic
- filter moves one pixel at a time: stride 1. fits in $6 - 3 + 1 = 4$ positions across, 4 down (rule: link convolution by hand). so 4 by 4
- ReLU: each value separately, shape kept. pooling in 2 by 2 blocks: each side halved
- colour image, filter reaching through three channels: next post (link). same steps per filter

## The operation, written out
- value of the feature map at row $i$, column $j$:

$$
\begin{aligned}
&(I \star K)(i, j) = \\
&\quad \sum_{m} \sum_{n} I(i+m,\, j+n)\, K(m, n)
\end{aligned}
$$

- $I$: input, an image or the map of the layer before. $I(r, c)$: its value at row $r$, column $c$
- $K$: kernel. $K(m, n)$: its weight at row $m$, column $n$
- $\star$: the sign for this operation
- sums over every cell of the kernel. 3 by 3: $m$, $n$ each 0 to 2, nine products
- positions counted from 0 throughout this post. $(0, 0)$ is the top left
- kernel's top left corner at $(i, j)$: its cell $(m, n)$ lies over input cell $(i + m, j + n)$. multiply each weight by the value under it, add
- **feature map**, also **activation map**: all these values, the output of one filter over the whole input
- reading it: high value, the filter's pattern strongly present there. low or negative, weak or absent. (deeper: compare values within one map. on a grey image a brighter patch gives larger numbers too)
- real layer: each filter also adds its own bias $b_k$ to every value. filter $k$, with kernel $K_k$:

$$
\begin{aligned}
&\text{map}_k(i, j) = \\
&\quad \sum_{m} \sum_{n} I(i+m,\, j+n)\, K_k(m, n) + b_k
\end{aligned}
$$

- bias 0 in all examples here
- strict name: **cross-correlation**. mathematical convolution flips the kernel before sliding. deep learning libraries slide it unflipped, still say convolution. no loss, because the network learns its kernels: a learned kernel comes out flipped (link: convolution by hand)

## The image and the two filters
- image, rows 0 to 5: 1 0 0 0 0 1 / 0 1 0 0 1 0 / 0 0 1 1 0 0 / 1 0 0 0 1 0 / 0 1 0 0 1 0 / 0 0 1 0 1 0
- filter 1, diagonal: 1 −1 −1 / −1 1 −1 / −1 −1 1
- filter 2, vertical line: every row −1 1 −1

## Filter 2, worked. Figures `steps`, `onevalue`, `map2`
- $+1$ down the middle column, $-1$ in both outer columns
- on an image of 0s and 1s, best match: vertical line of three 1s, 0s on both sides: $1 + 1 + 1 = 3$. every 1 in an outer column takes 1 away
- question for the reader, before `steps`: value at $(0, 0)$, window 1 0 0 / 0 1 0 / 0 0 1 ?
- `steps`: filter 2 at the first three positions of the top row. three row sums and one value each. all three give $-1$
- $(0, 0)$: row sums $-1$, $1$, $-1$. total $-1$. the 1 in the middle of row 1 is added, the 1s at the ends of rows 0 and 2 are subtracted
- order of the slide: one pixel right each time until the right edge reaches the last column, at $(0, 3)$. then back to the left, one row down, $(1, 0)$
- window always wholly on the image. letting it hang over onto a border of zeros: padding (link)
- `onevalue`: $(0, 2)$ with all nine products. window 0 0 0 / 0 0 1 / 1 1 0
  - row 0: all 0s, so 0 whatever the weights
  - row 1: only the 1 under the right weight counts: $0 \times (-1) + 0 \times 1 + 1 \times (-1) = -1$
  - row 2: 1 under the left weight gives $-1$, 1 under the middle gives $+1$, they cancel: $1 \times (-1) + 1 \times 1 + 0 \times (-1) = 0$
  - total $0 - 1 + 0 = -1$. the formula with $i = 0$, $j = 2$
- `map2`: full map, rows: −1 −1 −1 −1 / −1 −1 −2 1 / −1 −1 −2 1 / −1 0 −4 3
- 3 at $(3, 3)$: window rows 3 to 5, columns 3 to 5. middle column holds the vertical line of three 1s, outer columns all 0
- 12 of 16 values negative: windows with more 1s in the outer columns than in the middle
- 1 at $(1, 3)$ and at $(2, 3)$: partial matches
- easy to get wrong: $(1, 3)$. window 0 1 0 / 1 0 0 / 0 1 0. row sums $1, -1, 1$. value $1$, not $-1$. matters later: ReLU keeps a 1, removes a $-1$

## Two filters, two maps. Figures `diagonal`, `edges`
- filter 1: $+1$ on the diagonal from top left to bottom right, $-1$ elsewhere. 3 only on a window holding exactly that diagonal (image of 0s and 1s)
- `diagonal`: filter 1's map, rows: 3 −1 −3 −1 / −3 1 0 −3 / −3 −3 0 1 / 3 −2 −2 −1. the two 3s at $(0, 0)$ and $(3, 0)$
- a filter looks for a small pattern, 3 by 3, smaller than the image. a whole object is not needed for a response
- same filter finds its pattern wherever it is: diagonal in rows 0 to 2 and in rows 3 to 5, same nine weights, both 3. **parameter sharing**: one filter, learned once, used at every position (link: convolution by hand)
- easy to get wrong:
  - $(1, 1)$: window 1 0 0 / 0 1 1 / 0 0 0: $1 + 1 - 1 = 1$
  - $(2, 1)$: window 0 1 1 / 0 0 0 / 1 0 0: $-1 - 1 - 1 = -3$
- one map per filter. two filters: two 4 by 4 maps, stacked, 4 by 4 by 2. 64 filters: 64 maps (link: next post)
- question worth asking: are a layer's filters applied one after another? no. each slides over the same input on its own, none reads another's output. maps sit side by side as channels of the layer's output. one after another happens across layers: each filter of the next layer reads the whole stack (link: how a CNN is built)
- which filter: depends on what it must find. edge filters show it
- kernel with rows −1 −1 −1 / 0 0 0 / 1 1 1: bottom row of the window minus the top row
- question for the reader, before `edges`: which kind of edge does it find, vertical or horizontal?
- `edges`: that kernel on two 5 by 5 images
  - vertical edge, every row 3 3 3 0 0: bottom row equals top row in every window, map all 0
  - horizontal edge, rows 0 to 2 all 3, rows 3 and 4 all 0: map rows 0 0 0 / −9 −9 −9 / −9 −9 −9
- so: responds to a change from top to bottom, finds **horizontal** edges. gives 0 on a purely vertical edge. sometimes called a vertical edge detector, which is the wrong way round
- **vertical** edge detector: same kernel turned on its side, columns $-1, 0, 1$ (right column minus left) or $1, 0, -1$ (left minus right)
- sign says which side is bright. for this kernel: $-9$, bright above and dark below. dark above: $+9$
- a layer that should find both kinds: one filter for each

## ReLU on the map
- **ReLU**, rectified linear unit (link: XOR and the activation function):

$$
\text{ReLU}(z) = \max(0, z)
$$

- $z$: here one value of the feature map. positive passes unchanged, negative becomes 0
- applied to every value of the map on its own
- filter 2's map:
  - row 0: $-1, -1, -1, -1$ all become 0
  - row 1: $-1, -1, -2$ become 0, 1 passes
  - row 2: same, 0 0 0 1
  - row 3: $-1$ and $-4$ become 0, 0 stays 0, 3 passes
- three positive values survive: places where the pattern is at least partly present
- no weights. shape kept
- why after a convolution: a convolution is a weighted sum (plus a bias). two in a row with nothing between are again one weighted sum (plus a bias). without an activation, a stack of convolutions is one linear step (link: how a CNN is built)
- default in CNNs (link: choosing activation functions):
  - cheap, one comparison
  - many outputs exactly 0
  - slope 1 for positive $z$, so it does not shrink the gradient there
- drawbacks:
  - **dying ReLU**: input negative for every example, output 0, slope 0, so its weights get no update from its own gradient and it normally stays that way
  - outputs never negative, so not centred on 0
  - no slope at exactly $z = 0$. code uses 0 there (link: ReLU slope inside backpropagation)
- deeper: scales. for $a > 0$: $\text{ReLU}(a z) = a\,\text{ReLU}(z)$

## Pooling the map. Figure `relupool`
- **pooling**: replaces each block of a map with one number (links: tour of networks, how a CNN is built)
- **max pooling**: the largest. **average pooling**: the mean
- 2 by 2 blocks, stride 2: no overlap. 4 by 4 becomes 2 by 2
- `relupool`: filter 2's map, after ReLU, then both poolings
- after ReLU, blocks:
  - top left: all 0. max 0, average 0
  - top right: 0, 0, 0, 1. max 1, average $1/4 = 0.25$
  - bottom left: all 0. max 0, average 0
  - bottom right: 0, 1, 0, 3. max 3, average $4/4 = 1$
- max pooled rows: 0 1 / 0 3. average pooled rows: 0 0.25 / 0 1
- what pooling does:
  - reduces height and width. number of maps unchanged
  - less sensitive to small shifts: a largest value that moves but stays inside its block, and stays the largest there, gives the same output (link: how a CNN is built)
  - less computation after it: with 2 by 2 at stride 2, a quarter of the numbers go on
  - mild regularization: fewer numbers go on, so the fully connected end needs fewer weights (link: regularization, methods that hold back overfitting)
- no parameters. rule fixed, training cannot change it
- deeper: **global average pooling**, each whole map averaged to one number. replaces large fully connected layers in some networks (link: 1 x 1 convolution)

## Max against average
- map with larger values, rows: 2 4 7 4 / 6 6 9 8 / 3 4 8 3 / 7 5 3 6. 2 by 2, stride 2
- top left block 2, 4, 6, 6: max 6. average $\frac{2 + 4 + 6 + 6}{4} = \frac{18}{4} = 4.5$
- all four blocks:

| block | max | average |
| --- | --- | --- |
| 2, 4, 6, 6 | 6 | 4.5 |
| 7, 4, 9, 8 | 9 | 7 |
| 3, 4, 7, 5 | 7 | 4.75 |
| 8, 3, 3, 6 | 8 | 5 |

- max pooled rows: 6 9 / 7 8. average pooled rows: 4.5 7 / 4.75 5
- max: did the pattern appear anywhere in this block? one strong value enough, weak ones ignored
- average: smoother summary. one strong value diluted by weak neighbours
- usual choice: max after convolutions in early and middle layers. average more in the final layers
- training: max passes the gradient back only to the cell that held the largest value. average shares it equally among the four (link: how kernels are learned)

## Overlapping windows. Figure `overlap`
- **overlapping pooling**: stride smaller than the window, so neighbouring windows share cells
- map, rows: 1 3 2 4 / 5 6 8 7 / 9 2 1 3 / 4 7 5 6. pooled three ways: max and average, 2 by 2 at stride 2. max, 2 by 2 at stride 1
- `overlap`: the two max poolings. 2 by 2 output at stride 2, 3 by 3 at stride 1
- stride 2, blocks:

| block | max | average |
| --- | --- | --- |
| 1, 3, 5, 6 | 6 | 15/4 = 3.75 |
| 2, 4, 8, 7 | 8 | 21/4 = 5.25 |
| 9, 2, 4, 7 | 9 | 22/4 = 5.5 |
| 1, 3, 5, 6 | 6 | 15/4 = 3.75 |

- max rows: 6 8 / 9 6. average rows: 3.75 5.25 / 5.5 3.75
- question for the reader, before `overlap`: how many windows fit at stride 1, and what does max pooling give?
- stride 1: $(4 - 2)/1 + 1 = 3$ positions across, 3 down (size rule: link stride and padding). output 3 by 3
- largest values, rows: 6 8 8 / 9 8 8 / 9 7 6
- the 8 at row 1, column 2 lies in four windows, so it appears four times
- effect: map shrinks less, a strong value can count in several places
- AlexNet (link): 3 by 3 windows at stride 2

## The whole block, live. Demo `block`
- `block`: the 6 by 6 image, filter 1 or 2, map filled position by position with the multiply-and-add shown. ReLU on or off. pooling off, max, average
- starts with filter 2. buttons: "filter", "back", "step", "all", "ReLU", "pool". tap a pixel or a map cell to jump there, or drag the window
- to try, in this order:
  - step through filter 2, compare with the panels
  - tap map cell $(1, 3)$, see its multiply-and-add
  - ReLU on, pooling max, then average, compare with the figure
  - filter 1, ReLU on, max: work out the pooled result by hand first, then "all"
  - back to filter 2, ReLU off, max, "all": which block changes?
- answers, after the demo:
  - filter 1, ReLU, max: rows 3 0 / 3 1. the two diagonals survive as the two 3s
  - filter 2, ReLU off, max: top left block gives $-1$, all four values there negative. with ReLU on: 0. other three blocks same either way

## Where the filter values come from
- can the values be chosen freely, and how? in an exercise, they are given as part of the problem
- they depend on the job: rows $-1$, 0, 1 for horizontal edges. columns $-1$, 0, 1 for vertical edges. $+1$ diagonal among $-1$s for diagonals
- in a trained CNN nobody chooses them: weights, learned like any other (links: convolution by hand, how kernels are learned)

## Symbols
- $I$, $I(r, c)$: input, its value at row $r$, column $c$
- $K$, $K(m, n)$: kernel, its weight at row $m$, column $n$
- $I \star K$, "I star K": the kernel slid over the input, unflipped
- $(i, j)$: row and column of the map, and where the kernel's top left corner sits
- $m$, $n$: row and column inside the kernel
- $K_k$, $b_k$, "K sub k", "b sub k": kernel and bias of filter $k$
- $\sum$, "sum over": add up over all the values of the index under it
- $z$: the value given to ReLU
- $\max(0, z)$: the larger of 0 and $z$

## To remember
- convolution in deep learning is cross-correlation plus one bias per filter. at each position: multiply each weight by the value under it, add
- feature map (activation map): one filter's output over the whole input. high values mark its pattern. 3 by 3 at stride 1, no padding: 6 by 6 to 4 by 4
- one filter finds its small pattern anywhere. one map per filter. a layer's filters work side by side
- rows $-1$, 0, 1: horizontal edges. columns: vertical edges
- ReLU, $\max(0, z)$: negatives to 0, shape kept, no weights
- max pooling: largest of each block. average: mean. 2 by 2 at stride 2 halves each side (even sides). stride smaller than the window: overlapping. no weights, number of maps kept

## Test yourself
1. 5 by 5 image, every row 3, 3, 3, 0, 0. 3 by 3 kernel, every row 1, 0, $-1$. stride 1, no padding. size of the map, values at $(0, 0)$ and $(0, 1)$, full map? what does the kernel detect? -> $(5 - 3)/1 + 1 = 3$, 3 by 3. $(0, 0)$: each row $3 \times 1 + 3 \times 0 + 3 \times (-1) = 0$, value 0. $(0, 1)$: each row $3 + 0 - 0 = 3$, value 9. every row of the map 0, 9, 9. large where brightness drops from left to right: vertical edge detector
2. pool with 2 by 2 at stride 2, max then average. rows 1 3 2 1 / 4 6 5 0 / 7 2 1 8 / 3 1 0 4 -> blocks 1, 3, 4, 6. 2, 1, 5, 0. 7, 2, 3, 1. 1, 8, 0, 4. max rows 6 5 / 7 8. averages $14/4 = 3.5$, $8/4 = 2$, $13/4 = 3.25$, $13/4 = 3.25$, rows 3.5 2 / 3.25 3.25
3. filter 2's feature map. max pooling then ReLU: same as ReLU then max pooling? and average pooling? why the difference? -> max: same. pooling first gives $-1, 1$ / $0, 3$, ReLU then 0 1 / 0 3. average: not the same. pooling first gives $-1, -0.75$ / $-0.75, -0.5$, ReLU turns all into 0. ReLU first gives 0 0.25 / 0 1. ReLU never puts a smaller value above a larger one, so the maximum of the block stays the maximum, before or after. a mean mixes positive and negative values. ReLU first removes the negatives before they pull the mean down
4. which pooling? (a) does an edge appear anywhere in each block. (b) each output should reflect every value of its block. in training, which cells of a max pooling window receive a gradient? -> (a) max, one strong value is enough. (b) average. only the cell that held the maximum, the other three get 0
5. what is wrong: "Pooling learns weights in training, and a pooling layer doubles the number of feature maps." -> no weights: fixed rule, maximum or mean. shrinks height and width, keeps the number of maps. a convolution layer sets the number of maps, one per filter
6. from convolution by hand (link): parameters of one 3 by 3 filter on a one-channel image, bias included? different for a 600 by 600 image? -> 9 weights + 1 bias = 10. no: same filter at every position
7. draw from memory the path of one filter, 6 by 6 image, 3 by 3 filter: stages, size after each, which stages have weights -> image 6 by 6. convolution 4 by 4. ReLU 4 by 4. 2 by 2 max pooling at stride 2, 2 by 2. only the convolution has weights: nine, plus a bias

## Figures and demo, where they help
- `path`: opening overview. `steps`, `onevalue`, `map2`: filter 2 worked. `diagonal`: filter 1. `edges`: which edge a kernel finds. `relupool`: ReLU and pooling. `overlap`: overlapping windows. demo `block`: after pooling
