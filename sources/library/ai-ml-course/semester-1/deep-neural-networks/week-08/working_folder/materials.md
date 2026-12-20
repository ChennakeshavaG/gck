# Week 8 materials: the numerical deck, the cheat sheet and the four interactive pages

Typed out from the files shared under "Lecture 7 and 8" for convolutional neural networks
(module 6). Week 7 (2026-12-13) started CNNs and week 8 (2026-12-20) worked them
numerically. The main deck, `module6-cnn.pdf`, is in `slides.md`.

- `module6-cnn-numerical.pdf`: a LaTeX Beamer deck of 45 pages of worked problems, in two
  sets. Set A (pages 2 to 32) has Problems 1 to 15 on sizes, receptive fields, parameters,
  memory, multi-channel and 1x1 convolution, pooling, bottlenecks and backpropagation. Set
  B (pages 33 to 44) restarts its numbering at Problem 1 and covers strided and dilated
  convolution. Every page was rendered, its text extracted, and looked at as a picture.
- `cnn-cheat-sheet.pdf`: a two-page table of every CNN formula, with an example beside
  each. Both pages looked at.
- `cnn-dimension-map.html`, `cnn-full-walkthrough.html`, `cnn-numericals-stepwise.html`,
  `cnn-animations.html`: self-contained interactive pages (dark theme, buttons, sliders,
  hover). They were read as source text and not opened in a browser. Every number they
  compute at run time was recomputed here by re-implementing the same arithmetic in a
  separate Python script.

Notes on this copy:

- **Hidden overflow in the numerical deck.** On 20 pages (5, 9, 11, 13, 15, 16, 17, 21,
  22, 24, 26, 28, 30, 31, 34, 36, 39, 40, 42, 44) the content runs past the bottom of the
  slide, behind and below the footer bar, so the printed or projected page cuts it off.
  Often that is the final answer. The pages were re-rendered with a taller page box to
  read the hidden part, and it is typed below with the visible part, marked "(below the
  slide's edge)" where it matters.
- The numerical deck's footer reads "Deep Neural Network | N / 46" on every page, though
  the PDF has 45 pages. The footer, the coloured footer bar and the faint university crest
  behind each page are not repeated below. Page 1 credits a course team; no person is
  named in any of the files.
- Output-size answers in the deck write $\frac{n + 2p - k}{s} + 1$ without the floor
  brackets, and silently floor odd results (for example $223/2 \to 111$). The cheat sheet
  and the HTML pages write the floor.
- "MB" in Problem 7 means $2^{20}$ bytes (mebibytes): $19{,}267{,}584 / 2^{20} = 18.375$.
- Checks made while typing: every worked answer in all six files was recomputed. The few
  slips are flagged where they occur with `[check: ...]`. They are all small: a rounding
  in Problem 13, an "average" that is not one, a residual block called "exactly the
  identity" when its ReLU changes a value, and a tie in a max pool.

Pictures saved in `slides/` (rendered with the hidden overflow shown):
`numerical-p16-multichannel-input.png`, `numerical-p22-overlapping-maxpool.png`,
`numerical-p30-kernel-gradient.png`, `numerical-p39-dilated-input.png`.

# module6-cnn-numerical.pdf

## Page 1: Deep Neural Network, Module # 6: CNN Numerical

DEEP NEURAL NETWORK. MODULE # 6: CNN NUMERICAL. DNN Team, BITS Pilani WILP.

Picture: title page. Not worth keeping.

## Page 2: Problem 1: Feature Map Size, Basic

**Given:**

- Input image: $224 \times 224 \times 3$ (RGB)
- Convolutional layer: 64 filters, kernel size $7 \times 7$
- Stride: $s = 2$
- Padding: $p = 3$

**Questions:**

1. What is the output feature map size (height, width, depth)?
2. How many total activations (neurons) in the output?
3. What is the receptive field of each output neuron?

**Formula:**

$$O = \frac{n + 2p - k}{s} + 1$$

## Page 3: Problem 1: Solution

**Given:** $n = 224$, $k = 7$, $p = 3$, $s = 2$, filters $= 64$.

**1. Output size.** Height and width:

$$O = \frac{224 + 2(3) - 7}{2} + 1 = 112$$

Depth = number of filters = 64.

**Answer:** output size is $112 \times 112 \times 64$.

**2. Total activations:** $112 \times 112 \times 64 = 802{,}816$ neurons.

**3. Receptive field:** $7 \times 7$ (kernel size in first layer).

[check: correct. $223/2 = 111.5$, floored to 111, plus 1 gives 112; $12{,}544 \times 64 = 802{,}816$.]

## Page 4: Problem 2: Feature Map Size, Sequential Layers

**Given:** input $32 \times 32 \times 3$.

**Network:**

1. Conv: 32 filters, $3 \times 3$, stride = 1, padding = 1
2. MaxPool: $2 \times 2$, stride = 2
3. Conv: 64 filters, $3 \times 3$, stride = 1, padding = 1
4. MaxPool: $2 \times 2$, stride = 2
5. Conv: 128 filters, $3 \times 3$, stride = 1, padding = 1

**Question:** What is the output size after each layer?

## Page 5: Problem 2: Solution

Layer-by-layer calculation, set out as a two-column table:

| Step | Value |
|---|---|
| Input | $32 \times 32 \times 3$ |
| Layer 1, Conv1 | $k = 3, s = 1, p = 1$, filters $= 32$; $O = \frac{32 + 2(1) - 3}{1} + 1 = 32$ |
| Layer 1, Output (printed "Ouput") | $32 \times 32 \times 32$ |
| Layer 2, MaxPool1 | $k = 2, s = 2$; $O = \frac{32 - 2}{2} + 1 = 15 + 1 = 16$ |
| Layer 2, Output | $16 \times 16 \times 32$ |
| Layer 3, Conv2 | $k = 3, s = 1, p = 1$, filters $= 64$; $O = \frac{16 + 2(1) - 3}{1} + 1 = 16$ |
| Layer 3, Output (below the slide's edge from here) | $16 \times 16 \times 64$ |
| Layer 4, MaxPool2 | $k = 2, s = 2$; $O = \frac{16 - 2}{2} + 1 = 8$ |
| Layer 4, Output | $8 \times 8 \times 64$ |
| **Layer 5, Conv3** | $k = 3, s = 1, p = 1$, filters $= 128$; $O = \frac{8 + 2(1) - 3}{1} + 1 = 8$ |
| Final Output | $8 \times 8 \times 128$ |

[check: all correct.]

## Page 6: Problem 3: Receptive Field, Multiple Layers

**Given:** a stack of convolutional layers, all with stride = 1.

1. Layer 1: $3 \times 3$ conv
2. Layer 2: $3 \times 3$ conv
3. Layer 3: $3 \times 3$ conv
4. Layer 4: $5 \times 5$ conv

**Question:** What is the receptive field at the output of Layer 4?

**Formula:**

$$RF_l = RF_{l-1} + (k - 1) \times \prod_{i=1}^{l-1} s_i$$

Since all strides = 1: $RF_l = RF_{l-1} + (k - 1)$.

## Page 7: Problem 3: Solution

Layer-by-layer calculation:

- Layer 1: $k = 3$. $RF_1 = 3$
- Layer 2: $k = 3$. $RF_2 = RF_1 + (k - 1) = 3 + 2 = 5$
- Layer 3: $k = 3$. $RF_3 = RF_2 + (k - 1) = 5 + 2 = 7$
- Layer 4: $k = 5$. $RF_4 = RF_3 + (k - 1) = 7 + 4 = 11$

**Answer:** receptive field $= 11 \times 11$.

**Key Insight:** each layer adds $(k - 1)$ to the receptive field when stride = 1.

[check: correct.]

## Page 8: Problem 4: Receptive Field with Pooling

**Given:**

1. Conv1: $3 \times 3$, stride = 1
2. MaxPool1: $2 \times 2$, stride = 2
3. Conv2: $3 \times 3$, stride = 1
4. MaxPool2: $2 \times 2$, stride = 2

**Question:** What is the receptive field after MaxPool2?

**General Formula:**

$$RF_l = RF_{l-1} + (k - 1) \times \prod_{i=1}^{l-1} s_i$$

## Page 9: Problem 4: Solution

**Tracking stride product:**

- **Layer 1, Conv1:** $k = 3$, $s = 1$. $RF_1 = 3$, stride_product $= 1$
- **Layer 2, MaxPool1:** $k = 2$, $s = 2$. $RF_2 = 3 + (2 - 1) \times 1 = 3 + 1 = 4$;
  stride_product $= 1 \times 2 = 2$
- **Layer 3, Conv2:** $k = 3$, $s = 1$. $RF_3 = 4 + (3 - 1) \times 2 = 4 + 4 = 8$;
  stride_product $= 2 \times 1 = 2$
- **Layer 4, MaxPool2:** $k = 2$, $s = 2$. $RF_4 = 8 + (2 - 1) \times 2 = 8 + 2 = 10$;
  stride_product $= 2 \times 2 = 4$ (below the slide's edge from here)

**Answer:** receptive field $= 10 \times 10$.

**Note:** pooling layers with stride > 1 significantly increase the receptive field!
(Printed "stride¿1", a broken ">" character.)

[check: correct.]

## Page 10: Problem 5: Parameters in Convolutional Layer

**Given:**

- Input: $28 \times 28 \times 64$
- Convolutional layer: 128 filters, $5 \times 5$ kernel
- Bias: yes (one per filter)

**Questions:**

1. How many parameters (weights + biases)?
2. How many parameters in a fully connected layer mapping the same input to 128 outputs?
3. What is the parameter reduction ratio?

**Formula:**

$$\text{Conv params} = (k \times k \times C_{in} + 1) \times C_{out}$$
$$\text{FC params} = (H \times W \times C_{in} + 1) \times C_{out}$$

## Page 11: Problem 5: Solution

**Given:** $H = 28$, $W = 28$, $C_{in} = 64$, $k = 5$, $C_{out} = 128$.

**1. Convolutional layer parameters:**

- Weights per filter: $5 \times 5 \times 64 = 1{,}600$
- Bias per filter: 1
- Total per filter: 1,601
- Total for 128 filters: $1{,}601 \times 128 = 204{,}928$

**Answer: 204,928 parameters**

**2. Fully connected layer parameters:**

- Input size: $28 \times 28 \times 64 = 50{,}176$
- Weights: $50{,}176 \times 128 = 6{,}422{,}528$
- Biases: 128
- Total: 6,422,656

**3. Reduction ratio** (below the slide's edge):

$$\frac{6{,}422{,}656}{204{,}928} \approx 31.3\times$$

Conv layer has 31x fewer parameters!

[check: correct; the ratio is 31.34.]

## Page 12: Problem 6: Parameters in Complete CNN

**Given Network:**

1. Conv1: 32 filters, $3 \times 3$, input $32 \times 32 \times 3$
2. Conv2: 64 filters, $3 \times 3$, input $16 \times 16 \times 32$
3. FC1: 128 units, input $8 \times 8 \times 64$ (flattened)
4. FC2: 10 units (output), input 128

**Question:** Total parameters in the network?

(The inputs imply a $2 \times 2$ pool after each conv, which the problem does not list.)

## Page 13: Problem 6: Solution

Layer-by-layer calculation:

- **Conv1:** $k = 3$, $C_{in} = 3$, $C_{out} = 32$. Params $= (3 \times 3 \times 3 + 1) \times 32 = 28 \times 32 = 896$
- **Conv2:** $k = 3$, $C_{in} = 32$, $C_{out} = 64$. Params $= (3 \times 3 \times 32 + 1) \times 64 = 289 \times 64 = 18{,}496$
- **FC1:** Input $= 8 \times 8 \times 64 = 4{,}096$, Output $= 128$. Params $= 4{,}096 \times 128 + 128 = 524{,}288 + 128 = 524{,}416$
- **FC2:** Input $= 128$, Output $= 10$. Params $= 128 \times 10 + 10 = 1{,}280 + 10 = 1{,}290$

**Total** (below the slide's edge):

$$896 + 18{,}496 + 524{,}416 + 1{,}290 = 545{,}098 \text{ parameters}$$

[check: correct.]

## Page 14: Problem 7: Memory Requirements

**Given:**

- Input image: $224 \times 224 \times 3$
- Conv layer: 64 filters, $7 \times 7$, stride = 2, padding = 3
- Data type: 32-bit float (4 bytes per number)
- Batch size: 32

**Questions:**

1. Memory for input batch?
2. Memory for output feature maps?
3. Memory for layer parameters?
4. Total memory for forward pass (input + output + params)?

## Page 15: Problem 7: Solution

**Given:** batch size $B = 32$, 4 bytes per float.

**1. Input memory:** $224 \times 224 \times 3 \times 32 \times 4 = 19{,}267{,}584$ bytes $\approx 18.4$ MB

**2. Output memory:** output size: $\frac{224 + 6 - 7}{2} + 1 = 112$, so $112 \times 112 \times 64$.
$112 \times 112 \times 64 \times 32 \times 4 = 102{,}760{,}448$ bytes $\approx 98.0$ MB

**3. Parameter memory:** Params: $(7 \times 7 \times 3 + 1) \times 64 = 9{,}472$.
$9{,}472 \times 4 = 37{,}888$ bytes $\approx 0.036$ MB

**4. Total forward pass:** $18.4 + 98.0 + 0.036 \approx 116.4$ MB

**Note** (below the slide's edge): during training, need additional memory for gradients
(roughly 2-3x total)!

[check: correct, with MB $= 2^{20}$ bytes: 18.375, 98.0 and 0.0361.]

## Page 16: Problem 8: Multi-Channel Convolution, Numerical

**Given:** input with 2 channels ($4 \times 4$ each).

Channel 1:
$$I_1 = \begin{bmatrix} 1 & 2 & 3 & 0 \\ 4 & 5 & 6 & 1 \\ 7 & 8 & 9 & 2 \\ 0 & 1 & 2 & 3 \end{bmatrix}$$

Channel 2:
$$I_2 = \begin{bmatrix} 0 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 \end{bmatrix}$$

Filter (2 channels, $2 \times 2$):
$$K_1 = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}, \quad K_2 = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}, \quad b = 2$$

**Task** (below the slide's edge, and the filter's second rows are cut by the footer):
compute output at position (0,0), no padding, stride = 1.

Picture saved: `slides/numerical-p16-multichannel-input.png`.

## Page 17: Problem 8: Solution

**Multi-channel convolution:** sum across all channels.

**Channel 1 contribution:** region $\begin{bmatrix} 1 & 2 \\ 4 & 5 \end{bmatrix}$, filter
$\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$.

$$\text{Sum}_1 = 1(1) + 2(0) + 4(0) + 5(-1) = 1 - 5 = -4$$

**Channel 2 contribution:** region $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$, filter
$\begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$.

$$\text{Sum}_2 = 0(1) + 1(1) + 1(1) + 0(1) = 0 + 1 + 1 + 0 = 2$$

**Total output** (below the slide's edge):

$$O(0, 0) = \text{Sum}_1 + \text{Sum}_2 + b = -4 + 2 + 2 = 0$$

[check: correct. For reference (not in the deck), the full $3 \times 3$ output is
$\begin{bmatrix} 0 & 0 & 6 \\ 0 & 0 & 8 \\ 10 & 10 & 10 \end{bmatrix}$.]

## Page 18: Problem 9: Multi-Channel Output

**Given:**

- Input: $32 \times 32 \times 3$ (RGB image)
- We want 64 output channels
- Kernel size: $3 \times 3$
- Stride = 1, padding = 1

**Questions:**

1. How many filters do we need?
2. What is the shape of each filter?
3. Total parameters (including biases)?
4. Output shape?

## Page 19: Problem 9: Solution

**1. Number of filters:** we need 64 filters (one filter produces one output channel).

**2. Shape of each filter:** each filter must have depth = input depth.
Shape: $3 \times 3 \times 3$ (kernel height x kernel width x input channels).

**3. Total parameters:** per filter: $3 \times 3 \times 3 + 1 = 28$ (27 weights + 1 bias).
Total: $28 \times 64 = 1{,}792$ parameters.

**4. Output shape:** spatial size: $\frac{32 + 2(1) - 3}{1} + 1 = 32$. Depth: 64 (number of
filters). Output: $32 \times 32 \times 64$.

[check: correct.]

## Page 20: Problem 10: Pooling, Numerical

**Given:** input feature map ($4 \times 4$):

$$I = \begin{bmatrix} 1 & 3 & 2 & 4 \\ 5 & 6 & 8 & 7 \\ 9 & 2 & 1 & 3 \\ 4 & 7 & 5 & 6 \end{bmatrix}$$

**Task:** apply the following pooling operations:

1. Max pooling: $2 \times 2$, stride = 2
2. Average pooling: $2 \times 2$, stride = 2
3. Max pooling: $2 \times 2$, stride = 1 (overlapping)

## Page 21: Problem 10: Solution, Part 1

**1. Max Pooling ($2 \times 2$, stride = 2):**

| Region | Max Value |
|---|---|
| $\begin{bmatrix} 1 & 3 \\ 5 & 6 \end{bmatrix}$ | 6 |
| $\begin{bmatrix} 2 & 4 \\ 8 & 7 \end{bmatrix}$ | 8 |
| $\begin{bmatrix} 9 & 2 \\ 4 & 7 \end{bmatrix}$ | 9 |
| $\begin{bmatrix} 1 & 3 \\ 5 & 6 \end{bmatrix}$ | 6 |

Output: $\begin{bmatrix} 6 & 8 \\ 9 & 6 \end{bmatrix}$

**2. Average Pooling ($2 \times 2$, stride = 2)** (below the slide's edge):

| Region | Average |
|---|---|
| $\begin{bmatrix} 1 & 3 \\ 5 & 6 \end{bmatrix}$ | $(1 + 3 + 5 + 6)/4 = 3.75$ |
| $\begin{bmatrix} 2 & 4 \\ 8 & 7 \end{bmatrix}$ | $(2 + 4 + 8 + 7)/4 = 5.25$ |
| $\begin{bmatrix} 9 & 2 \\ 4 & 7 \end{bmatrix}$ | $(9 + 2 + 4 + 7)/4 = 5.5$ |
| $\begin{bmatrix} 1 & 3 \\ 5 & 6 \end{bmatrix}$ | $(1 + 3 + 5 + 6)/4 = 3.75$ |

Output: $\begin{bmatrix} 3.75 & 5.25 \\ 5.5 & 3.75 \end{bmatrix}$

[check: correct.]

## Page 22: Problem 10: Solution, Part 2

**3. Max Pooling ($2 \times 2$, stride = 1), overlapping windows:**

Output size: $\frac{4 - 2}{1} + 1 = 3$, so $3 \times 3$ output.

| Position | Region | Max |
|---|---|---|
| (0,0) | $\begin{bmatrix} 1 & 3 \\ 5 & 6 \end{bmatrix}$ | 6 |
| (0,1) | $\begin{bmatrix} 3 & 2 \\ 6 & 8 \end{bmatrix}$ | 8 |
| (0,2) | $\begin{bmatrix} 2 & 4 \\ 8 & 7 \end{bmatrix}$ | 8 |
| (1,0) | $\begin{bmatrix} 5 & 6 \\ 9 & 2 \end{bmatrix}$ | 9 |
| (1,1) | $\begin{bmatrix} 6 & 8 \\ 2 & 1 \end{bmatrix}$ | 8 |
| (1,2) | $\begin{bmatrix} 8 & 7 \\ 1 & 3 \end{bmatrix}$ | 8 |
| (2,0) | $\begin{bmatrix} 9 & 2 \\ 4 & 7 \end{bmatrix}$ | 9 |
| (2,1) | $\begin{bmatrix} 2 & 1 \\ 7 & 5 \end{bmatrix}$ | 7 |
| (2,2) | $\begin{bmatrix} 1 & 3 \\ 5 & 6 \end{bmatrix}$ | 6 |

(Rows (2,0) onwards and the output are below the slide's edge.)

Output: $\begin{bmatrix} 6 & 8 & 8 \\ 9 & 8 & 8 \\ 9 & 7 & 6 \end{bmatrix}$

[check: correct.]

Picture saved: `slides/numerical-p22-overlapping-maxpool.png` (the full table of nine
windows).

## Page 23: Problem 11: 1x1 Convolution, Numerical

**Given:** input with 3 channels ($2 \times 2$ spatial).

$$I = \begin{bmatrix} \text{Position (0,0)} & \text{Position (0,1)} \\ \text{Position (1,0)} & \text{Position (1,1)} \end{bmatrix}$$

- At position (0,0): $[2, 3, 1]$ (3 channels)
- At position (0,1): $[1, 4, 2]$
- At position (1,0): $[3, 2, 4]$
- At position (1,1): $[2, 1, 3]$

**Filter:** $1 \times 1$ conv with 2 output channels.

- Filter 1: $w_1 = [1, -1, 2]$, $b_1 = 1$
- Filter 2: $w_2 = [0, 2, -1]$, $b_2 = -1$

**Task:** compute output at all positions.

## Page 24: Problem 11: Solution

$1 \times 1$ conv: weighted sum across channels at each position.

**Position (0,0):** input $= [2, 3, 1]$.
Filter 1: $1(2) + (-1)(3) + 2(1) + 1 = 2 - 3 + 2 + 1 = 2$.
Filter 2: $0(2) + 2(3) + (-1)(1) + (-1) = 0 + 6 - 1 - 1 = 4$.
Output: $[2, 4]$.

**Position (0,1):** input $= [1, 4, 2]$.
Filter 1: $1(1) + (-1)(4) + 2(2) + 1 = 1 - 4 + 4 + 1 = 2$.
Filter 2: $0(1) + 2(4) + (-1)(2) + (-1) = 0 + 8 - 2 - 1 = 5$.
Output: $[2, 5]$.

**Position (1,0):** input $= [3, 2, 4]$.
Filter 1: $1(3) + (-1)(2) + 2(4) + 1 = 3 - 2 + 8 + 1 = 10$.
Filter 2: $0(3) + 2(2) + (-1)(4) + (-1) = 0 + 4 - 4 - 1 = -1$.
Output: $[10, -1]$.

**Position (1,1)** (below the slide's edge): input $= [2, 1, 3]$.
Filter 1: $1(2) + (-1)(1) + 2(3) + 1 = 2 - 1 + 6 + 1 = 8$.
Filter 2: $0(2) + 2(1) + (-1)(3) + (-1) = 0 + 2 - 3 - 1 = -2$.
Output: $[8, -2]$.

[check: all four correct.]

## Page 25: Problem 12: 1x1 Conv for Dimensionality Reduction

**Given:**

- Input: $56 \times 56 \times 256$
- Want to reduce to: $56 \times 56 \times 64$
- Then apply: $3 \times 3$ conv to get $56 \times 56 \times 256$ (with padding = 1)

**Questions:**

1. Parameters for direct $3 \times 3$ conv: $256 \to 256$?
2. Parameters with $1 \times 1$ bottleneck: $256 \to 64 \to 256$?
3. Parameter reduction ratio?

## Page 26: Problem 12: Solution

**Scenario A: Direct $3 \times 3$ convolution**

$$\text{Params} = (3 \times 3 \times 256 + 1) \times 256 = 2{,}305 \times 256 = 590{,}080$$

**Scenario B: Bottleneck with $1 \times 1$ convolutions**

- Step 1, Reduce: $1 \times 1$, $256 \to 64$. $\text{Params}_1 = (1 \times 1 \times 256 + 1) \times 64 = 257 \times 64 = 16{,}448$
- Step 2, Process: $3 \times 3$, $64 \to 64$. $\text{Params}_2 = (3 \times 3 \times 64 + 1) \times 64 = 577 \times 64 = 36{,}928$
- Step 3, Expand: $1 \times 1$, $64 \to 256$. $\text{Params}_3 = (1 \times 1 \times 64 + 1) \times 256 = 65 \times 256 = 16{,}640$

Total: $16{,}448 + 36{,}928 + 16{,}640 = 70{,}016$

**Reduction ratio** (below the slide's edge):

$$\frac{590{,}080}{70{,}016} \approx 8.4\times \text{ fewer parameters!}$$

[check: correct; 8.43.]

## Page 27: Problem 13: ResNet Bottleneck Analysis

**Given:** input/output both $56 \times 56 \times 256$.

**Basic Block:**

- Conv1: $3 \times 3 \times 256 \to 256$
- Conv2: $3 \times 3 \times 256 \to 256$

**Bottleneck Block:**

- Conv1: $1 \times 1 \times 256 \to 64$
- Conv2: $3 \times 3 \times 64 \to 64$
- Conv3: $1 \times 1 \times 64 \to 256$

**Questions:**

1. Parameters in Basic Block?
2. Parameters in Bottleneck Block?
3. FLOPs (multiply-adds) for each? (approximate)

## Page 28: Problem 13: Solution

**Basic Block Parameters:**

- Conv1: $(3 \times 3 \times 256 + 1) \times 256 = 590{,}080$
- Conv2: $(3 \times 3 \times 256 + 1) \times 256 = 590{,}080$
- Total: 1,180,160 parameters

**Bottleneck Block Parameters:**

- Conv1: $(1 \times 1 \times 256 + 1) \times 64 = 16{,}448$
- Conv2: $(3 \times 3 \times 64 + 1) \times 64 = 36{,}928$
- Conv3: $(1 \times 1 \times 64 + 1) \times 256 = 16{,}640$
- Total: 70,016 parameters

16.8x parameter reduction!

**FLOPs (approximate):**

- Basic: $56 \times 56 \times (9 \times 256 \times 256) \times 2 \approx 3.7$ GFLOPs
- Bottleneck: $56 \times 56 \times (256 \times 64 + 9 \times 64 \times 64 + 64 \times 256) \approx 0.22$ GFLOPs

16.8x computation reduction! (below the slide's edge)

[check: the parameter and FLOP counts are right. The ratios round to 16.9, not 16.8:
$1{,}180{,}160 / 70{,}016 = 16.86$ and $3{,}699{,}376{,}128 / 218{,}365{,}952 = 16.94$. The
"$\times 2$" in the basic line counts the block's two convolutions, and both lines count
multiply-adds (bias ignored), so "GFLOPs" here means billions of multiply-adds.]

## Page 29: Problem 14: Backpropagation Through Convolution

**Given:**

Input $I$ ($3 \times 3$):
$$I = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{bmatrix}$$

Kernel $K$ ($2 \times 2$):
$$K = \begin{bmatrix} w_{11} & w_{12} \\ w_{21} & w_{22} \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$$

Forward pass output $O$ ($2 \times 2$) with stride = 1, no padding.

Loss gradient with respect to output:
$$\frac{\partial L}{\partial O} = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$$

**Question:** compute $\frac{\partial L}{\partial w_{11}}$ (gradient with respect to the
first kernel weight). (The question line is half cut by the footer.)

## Page 30: Problem 14: Solution

**Formula for gradient with respect to kernel:**

$$\frac{\partial L}{\partial K(m, n)} = \sum_i \sum_j \frac{\partial L}{\partial O(i, j)} \cdot I(i + m, j + n)$$

**Computing $\frac{\partial L}{\partial w_{11}}$ (position (0,0) in kernel):** sum over all
output positions that used $w_{11}$:

- Position (0,0): uses $I(0, 0) = 1$, gradient = 1. Contribution $= 1 \times 1 = 1$
- Position (0,1): uses $I(0, 1) = 2$, gradient = 2. Contribution $= 2 \times 2 = 4$
- Position (1,0): uses $I(1, 0) = 4$, gradient = 3. Contribution $= 3 \times 4 = 12$
- Position (1,1) (below the slide's edge from here): uses $I(1, 1) = 5$, gradient = 4.
  Contribution $= 4 \times 5 = 20$

**Total gradient:**

$$\frac{\partial L}{\partial w_{11}} = 1 + 4 + 12 + 20 = 37$$

[check: correct. For reference, the forward output is $O = \begin{bmatrix} -4 & -4 \\ -4 & -4 \end{bmatrix}$
and the full kernel gradient is $\frac{\partial L}{\partial K} = \begin{bmatrix} 37 & 47 \\ 67 & 77 \end{bmatrix}$;
the stepwise HTML page gives these too.]

Picture saved: `slides/numerical-p30-kernel-gradient.png`.

## Page 31: Problem 15: Gradient Through MaxPooling

**Given:**

Forward pass input ($4 \times 4$):
$$I = \begin{bmatrix} 1 & 3 & 2 & 4 \\ 5 & 6 & 8 & 7 \\ 9 & 2 & 1 & 3 \\ 4 & 7 & 5 & 6 \end{bmatrix}$$

MaxPool ($2 \times 2$, stride = 2) output:
$$O = \begin{bmatrix} 6 & 8 \\ 9 & 6 \end{bmatrix}$$

Gradient with respect to output:
$$\frac{\partial L}{\partial O} = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$$

**Question:** compute $\frac{\partial L}{\partial I}$ (gradient with respect to input).

**Key Rule** (below the slide's edge): gradient flows only to positions that were
selected as max.

## Page 32: Problem 15: Solution

**MaxPool backward:** route gradient to position of maximum.

- Region 1 (top-left): max was at $I(1, 1) = 6$, gradient = 1
- Region 2 (top-right): max was at $I(1, 2) = 8$, gradient = 2
- Region 3 (bottom-left): max was at $I(2, 0) = 9$, gradient = 3
- Region 4 (bottom-right): max was at $I(3, 3) = 6$, gradient = 4

Gradient with respect to input:
$$\frac{\partial L}{\partial I} = \begin{bmatrix} 0 & 0 & 0 & 0 \\ 0 & 1 & 2 & 0 \\ 3 & 0 & 0 & 0 \\ 0 & 0 & 0 & 4 \end{bmatrix}$$

**Key Insight:** only the "winning" positions (where max came from) receive gradients.
All other positions get zero gradient!

[check: correct.]

## Page 33: Problem 1 (set B): Strided Convolution, Output Size

**Given:**

- Input: $32 \times 32$ grayscale image
- Kernel: $5 \times 5$
- Padding: $p = 2$
- Stride: $s = 2$

**Questions:**

1. What is the output feature map size?
2. How many positions does the kernel visit?
3. If we have 64 such filters, what is the output volume?

**Formula:**

$$O = \frac{n + 2p - k}{s} + 1$$

## Page 34: Problem 1 (set B): Solution

**Given:** $n = 32$, $k = 5$, $p = 2$, $s = 2$.

**1. Output size:**

$$O = \frac{32 + 2(2) - 5}{2} + 1 = \frac{32 + 4 - 5}{2} + 1 = \frac{31}{2} + 1 = 15 + 1 = 16$$

**Answer:** output is $16 \times 16$.

**2. Kernel positions:** $16 \times 16 = 256$ positions.

**3. With 64 filters** (below the slide's edge): output volume is $16 \times 16 \times 64$.

[check: correct; $31/2 = 15.5$, floored to 15.]

## Page 35: Problem 2 (set B): Strided Convolution, Numerical Computation

**Given:**

Input $I$ ($4 \times 4$):
$$I = \begin{bmatrix} 1 & 2 & 3 & 4 \\ 5 & 6 & 7 & 8 \\ 9 & 10 & 11 & 12 \\ 13 & 14 & 15 & 16 \end{bmatrix}$$

Kernel $K$ ($2 \times 2$):
$$K = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$$

**Task:** compute output with stride = 2, no padding.

**Hint:** output size $= \frac{4 - 2}{2} + 1 = 2$, so output is $2 \times 2$.

## Page 36: Problem 2 (set B): Solution

With stride = 2, kernel jumps 2 pixels each step. ($\odot$ is the element-wise product,
summed.)

- Position (0,0), top-left: $\begin{bmatrix} 1 & 2 \\ 5 & 6 \end{bmatrix} \odot \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix} = 1(1) + 2(0) + 5(0) + 6(-1) = 1 - 6 = -5$
- Position (0,2), top-right (skip column 1): $\begin{bmatrix} 3 & 4 \\ 7 & 8 \end{bmatrix} \odot K = 3(1) + 4(0) + 7(0) + 8(-1) = 3 - 8 = -5$
- Position (2,0), bottom-left (skip row 1): $\begin{bmatrix} 9 & 10 \\ 13 & 14 \end{bmatrix} \odot K = 9(1) + 10(0) + 13(0) + 14(-1) = 9 - 14 = -5$
- Position (2,2), bottom-right: $\begin{bmatrix} 11 & 12 \\ 15 & 16 \end{bmatrix} \odot K = 11(1) + 12(0) + 15(0) + 16(-1) = 11 - 16 = -5$

**Final Output** (below the slide's edge):
$$O = \begin{bmatrix} -5 & -5 \\ -5 & -5 \end{bmatrix}$$

[check: correct. The positions are input coordinates of each window's top-left cell.]

## Page 37: Problem 3 (set B): Dilated Convolution, Receptive Field

**Given:**

- Kernel size: $k = 3 \times 3$
- Dilation rates: $r = 1, 2, 3, 4$

**Questions:**

1. What is the effective receptive field for each dilation rate?
2. How many input pixels are actually used (non-zero in dilated kernel)?
3. Which dilation rate gives equivalent receptive field to a $5 \times 5$ kernel?

**Formula:**

$$k_{eff} = k + (k - 1)(r - 1)$$

where $k_{eff}$ = effective receptive field size.

## Page 38: Problem 3 (set B): Solution

**Formula:** $k_{eff} = k + (k - 1)(r - 1) = 3 + (3 - 1)(r - 1) = 3 + 2(r - 1)$

**1. Effective receptive fields:**

| Dilation $r$ | Calculation | Effective RF |
|---|---|---|
| $r = 1$ | $3 + 2(1 - 1) = 3 + 0$ | $3 \times 3$ |
| $r = 2$ | $3 + 2(2 - 1) = 3 + 2$ | $5 \times 5$ |
| $r = 3$ | $3 + 2(3 - 1) = 3 + 4$ | $7 \times 7$ |
| $r = 4$ | $3 + 2(4 - 1) = 3 + 6$ | $9 \times 9$ |

**2. Actual pixels used:** always $3 \times 3 = 9$ pixels (kernel size unchanged).

**3. Equivalent to $5 \times 5$:** $r = 2$ gives $5 \times 5$ receptive field with only 9
parameters instead of 25!

[check: correct.]

## Page 39: Problem 4 (set B): Dilated Convolution, Numerical Computation

**Given:**

Input $I$ ($7 \times 7$, showing only relevant region):
$$I = \begin{bmatrix} 1 & 0 & 2 & 0 & 3 & 0 & 4 \\ 0 & 0 & 0 & 0 & 0 & 0 & 0 \\ 5 & 0 & 6 & 0 & 7 & 0 & 8 \\ 0 & 0 & 0 & 0 & 0 & 0 & 0 \\ 9 & 0 & 10 & 0 & 11 & 0 & 12 \\ 0 & 0 & 0 & 0 & 0 & 0 & 0 \\ 13 & 0 & 14 & 0 & 15 & 0 & 16 \end{bmatrix}$$

Kernel $K$ ($3 \times 3$):
$$K = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{bmatrix}$$

**Task** (below the slide's edge): compute output at position (0,0) with **dilation
rate** $r = 2$.

Picture saved: `slides/numerical-p39-dilated-input.png`.

## Page 40: Problem 4 (set B): Solution

Dilation rate $r = 2$ means: skip 1 pixel between kernel elements.

**Dilated kernel positions (starting at 0,0):** the $3 \times 3$ kernel with dilation 2
samples at positions:

- $(0, 0), (0, 2), (0, 4)$ (row 0, every 2nd column)
- $(2, 0), (2, 2), (2, 4)$ (row 2, every 2nd column)
- $(4, 0), (4, 2), (4, 4)$ (row 4, every 2nd column)

**Computation:**

$$\begin{aligned} O(0, 0) &= I(0, 0) \cdot K(0, 0) + I(0, 2) \cdot K(0, 1) + I(0, 4) \cdot K(0, 2) \\ &\quad + I(2, 0) \cdot K(1, 0) + I(2, 2) \cdot K(1, 1) + I(2, 4) \cdot K(1, 2) \\ &\quad + I(4, 0) \cdot K(2, 0) + I(4, 2) \cdot K(2, 1) + I(4, 4) \cdot K(2, 2) \\ &= 1(1) + 2(1) + 3(1) + 5(1) + 6(1) + 7(1) + 9(1) + 10(1) + 11(1) \\ &= 1 + 2 + 3 + 5 + 6 + 7 + 9 + 10 + 11 = 54 \end{aligned}$$

**Answer** (below the slide's edge): $O(0, 0) = 54$.

[check: correct. For reference, the full $3 \times 3$ output (valid, stride 1) is
$\begin{bmatrix} 54 & 0 & 63 \\ 0 & 0 & 0 \\ 90 & 0 & 99 \end{bmatrix}$.]

## Page 41: Problem 5 (set B): Comparing Strided vs Dilated Convolution

**Given:** input size $64 \times 64$, kernel $3 \times 3$, 64 filters.

**Scenario A: Strided Convolution.** Stride = 2, padding = 1. Goal: reduce spatial size.

**Scenario B: Dilated Convolution.** Dilation = 2, stride = 1, padding = 2. Goal: increase
receptive field.

**Questions:**

1. What is the output size for each scenario?
2. What is the receptive field for each?
3. How many parameters in each case?

## Page 42: Problem 5 (set B): Solution

**Scenario A: Strided Convolution ($s = 2$, $p = 1$)**

1. Output size:
   $$O = \frac{64 + 2(1) - 3}{2} + 1 = \frac{63}{2} + 1 = 31 + 1 = 32$$
   Output: $32 \times 32 \times 64$ (spatial reduction, in red)
2. Receptive field: $3 \times 3$ (kernel size)
3. Parameters: $3 \times 3 \times 1 \times 64 = 576$ weights + 64 biases = **640 params**

**Scenario B: Dilated Convolution ($r = 2$, $s = 1$, $p = 2$)**

1. Output size:
   $$O = \frac{64 + 2(2) - 5}{1} + 1 = \frac{63}{1} + 1 = 64$$
   (Note: $k_{eff} = 3 + 2(2 - 1) = 5$.)
   Output: $64 \times 64 \times 64$ (same spatial size, in blue)
2. Receptive field: $5 \times 5$ (effective)
3. Parameters (below the slide's edge from here): $3 \times 3 \times 1 \times 64 = 576$
   weights + 64 biases = **640 params**

**Key Difference:** same parameters, but strided reduces size, dilated preserves size with
larger receptive field.

[check: correct, taking the input as one channel (the problem gives no depth);
$63/2 = 31.5$ is floored to 31.]

## Page 43: Problem 6 (set B): Multi-Step Dilated Convolution

**Given:** stack of 3 convolutional layers, all with $3 \times 3$ kernels.

**Configuration:**

- Layer 1: dilation = 1, stride = 1
- Layer 2: dilation = 2, stride = 1
- Layer 3: dilation = 4, stride = 1

**Question:** What is the total receptive field of the final layer?

**Hint:** use the formula

$$RF_l = RF_{l-1} + (k_{eff} - 1) \times \prod_{i=1}^{l-1} s_i$$

where $k_{eff} = k + (k - 1)(r - 1)$ and all strides = 1.

## Page 44: Problem 6 (set B): Solution

Step-by-step calculation:

- Layer 1: ($r = 1$, $k_{eff} = 3 + 2(0) = 3$). $RF_1 = 3$
- Layer 2: ($r = 2$, $k_{eff} = 3 + 2(1) = 5$). $RF_2 = RF_1 + (k_{eff} - 1) \times 1 = 3 + (5 - 1) = 3 + 4 = 7$
- Layer 3: ($r = 4$, $k_{eff} = 3 + 2(3) = 9$). $RF_3 = RF_2 + (k_{eff} - 1) \times 1 = 7 + (9 - 1) = 7 + 8 = 15$

**Answer:** total receptive field $= 15 \times 15$.

**Key Insight:** using exponentially increasing dilations (1, 2, 4, 8, ...) rapidly
expands the receptive field while maintaining spatial resolution. This is the strategy
used in WaveNet and other architectures! (The last line runs just past the slide's edge.)

[check: correct.]

## Page 45: Try

- Neural Network Playground: `playground.tensorflow.org`

"Thank You!" in large type at the bottom right.

Picture: closing page. Not worth keeping.

# cnn-cheat-sheet.pdf

Two A4 pages: a title line, seven three-column tables (Item, Formula, Example / note) and a
list of rules of thumb. Page 2 holds the table of section 7 and section 8. Typed in full
below, with each formula in TeX.

## CNN Cheat Sheet: all formulas

Based on DNN Module 6 (CNN). $n$ = input size, $k$ = kernel, $p$ = padding, $s$ = stride,
$C$ = channels, $r$ = dilation.

### 1. Output size and padding

| Item | Formula | Example / note |
|---|---|---|
| Output size | $O = \left\lfloor \frac{n + 2p - k}{s} \right\rfloor + 1$ | 32, k5, p0, s1 $\to$ 28 |
| "Same" padding ($s = 1$) | $p = \frac{k - 1}{2}$ | k3 $\to$ p1, size kept |
| "Valid" / "Full" | $p = 0$ / $p = k - 1$ | Valid shrinks by $k - 1$ |
| Common cases | 227, k11, s4 $\to$ 55 \| 224, k7, p3, s2 $\to$ 112 | AlexNet / ResNet conv1 |
| Pool $2 \times 2$, s2 | $O = \frac{n - 2}{2} + 1 = \frac{n}{2}$ | 28 $\to$ 14 |
| Floor effect | 32, k4, s3 $\to \lfloor 28/3 \rfloor + 1 = 10$ | Last columns skipped |

[check: all examples correct: $(32 - 5) + 1 = 28$; $(227 - 11)/4 + 1 = 55$;
$\lfloor 223/2 \rfloor + 1 = 112$; $\lfloor 9.33 \rfloor + 1 = 10$. The pool line holds
for even $n$.]

### 2. Convolution: values, parameters, cost

| Item | Formula | Example / note |
|---|---|---|
| One output value | $O(i,j) = \sum_m \sum_n I(i+m, j+n) \cdot K(m,n) + b$ | Multi-channel: also sum over channels |
| Filter shape | $k \times k \times C_{in}$ | One filter $\to$ one output channel |
| Output volume | $H' \times W' \times C_{out}$ | $C_{out}$ = number of filters |
| Parameters | $(k \cdot k \cdot C_{in} + 1) \cdot C_{out}$ | $3 \times 3$, $3 \to 64$: 1,792 |
| Multiplications | $H' \cdot W' \cdot C_{out} \cdot k^2 \cdot C_{in}$ | Independent of param sharing |
| Pooling parameters | 0 | Max, avg, GAP all have none |

[check: $(27 + 1) \times 64 = 1{,}792$.]

### 3. Fully connected layer vs conv

| Item | Formula | Example / note |
|---|---|---|
| FC parameters | $n \cdot m + m$ | $150{,}528 \to 1000$: 150,529,000 |
| VGG-16 FC ($7 \cdot 7 \cdot 512 \to 4096$) | $25{,}088 \cdot 4096 + 4096$ | 102,764,544 ($\approx 43\times$ the biggest conv) |
| Flatten size | $H \cdot W \cdot C$ | $7 \times 7 \times 32 = 1{,}568$ |
| GAP | average each $H \times W$ map $\to$ $C$ numbers | No parameters |

[check: $150{,}528 = 224 \times 224 \times 3$ and $150{,}528 \times 1000 + 1000 = 150{,}529{,}000$;
$25{,}088 \times 4096 + 4096 = 102{,}764{,}544$; VGG-16's biggest conv is
$3 \times 3 \times 512 \to 512$ with $2{,}359{,}808$ parameters, and the ratio is 43.5.]

### 4. Receptive field and dilation

| Item | Formula | Example / note |
|---|---|---|
| RF recurrence | $RF_l = RF_{l-1} + (K_l - 1) \cdot J_{l-1}$ | Start $RF = 1$, $J = 1$ |
| Jump | $J_l = J_{l-1} \cdot s_l$ | Product of strides |
| Example | Conv3(s1) $\to$ Pool2(s2) $\to$ Conv3 $\to$ Conv3 | RF 3, 4, 8, 12 |
| Stacked $3 \times 3$ | $n$ layers, $s = 1$ $\to$ $RF = 2n + 1$ | 3 layers $\to$ 7 |
| Dilated kernel | $k_{eff} = k + (k - 1)(r - 1)$ | k3, r2 $\to$ $5 \times 5$, 9 weights |
| Dilated output | $O = \left\lfloor \frac{n + 2p - k_{eff}}{s} \right\rfloor + 1$ | 32, p2 $\to$ 32 |

[check: RF $3$; $3 + 1 \cdot 1 = 4$; $4 + 2 \cdot 2 = 8$; $8 + 2 \cdot 2 = 12$. The dilated
output example assumes $k_{eff} = 5$ and $s = 1$: $32 + 4 - 5 + 1 = 32$.]

### 5. Cost-saving designs

| Item | Formula | Example / note |
|---|---|---|
| $1 \times 1$ conv params | $(1 \cdot 1 \cdot C_{in} + 1) \cdot C_{out}$ | $256 \to 64$ channels |
| Inception $5 \times 5$ branch | direct: $H \cdot W \cdot 32 \cdot 25 \cdot 192 = 120.4\text{M}$ | Reduce to 16: $2.4\text{M} + 10.0\text{M} = 12.4\text{M}$ |
| Inception module | $\approx 390\text{M} \to \approx 118\text{M}$ ops | $28 \times 28 \times 256$, with $1 \times 1$ reductions |
| Stacked $3 \times 3$ vs big kernel | $2 \times (3 \times 3)$: $18C^2$ vs $25C^2$ \| $3 \times (3 \times 3)$: $27C^2$ vs $49C^2$ | $C = 64$: 73,728 vs 102,400; 110,592 vs 200,704 |
| Bottleneck block | $256 \cdot 64 + 9 \cdot 64 \cdot 64 + 64 \cdot 256 = 69{,}632$ | Plain $3 \times 3$ $256 \to 256$: 589,824 |

[check: with $H = W = 28$: $784 \cdot 32 \cdot 25 \cdot 192 = 120{,}422{,}400$;
$784 \cdot 16 \cdot 192 = 2{,}408{,}448$ and $784 \cdot 32 \cdot 25 \cdot 16 = 10{,}035{,}200$,
total $12.44$M. The Inception row comes from the main deck's example (input
$28 \times 28 \times 256$, $3 \times 3$ branch of 128 with a 96-channel reduction, $5 \times 5$
branch of 32 with a 16-channel reduction): naive $231.2\text{M} + 160.6\text{M} = 391.8\text{M}$,
reduced $19.3 + 86.7 + 3.2 + 10.0 = 119.2\text{M}$, so "$\approx 118$M" is the deck's sum
of rounded parts. Both figures count only the $3 \times 3$ and $5 \times 5$ branches; the
animations page adds the $1 \times 1$ and pool branches and gets 138.5M. Stacked rows:
$18 \cdot 4096 = 73{,}728$, $25 \cdot 4096 = 102{,}400$, $27 \cdot 4096 = 110{,}592$,
$49 \cdot 4096 = 200{,}704$. Bottleneck and plain counts are weights only, no biases.]

### 6. Activation, output, loss

| Item | Formula | Example / note |
|---|---|---|
| ReLU | $f(x) = \max(0, x)$ | Dying-ReLU risk for negative inputs |
| Softmax | $\operatorname{softmax}(z_i) = \frac{e^{z_i}}{\sum_j e^{z_j}}$ | $[2, 1, 0.1] \to [0.659, 0.242, 0.099]$ |
| Shift invariance | $\operatorname{softmax}(z + c) = \operatorname{softmax}(z)$ | Subtract max for stability |
| Cross-entropy | $L = -\sum_i y_i \log p_i = -\log p_{true}$ | One-hot $y$ |
| Logit gradient | $\frac{\partial L}{\partial z_i} = p_i - y_i$ | Start of backprop |
| FC layer | $y = f(Wx + b)$ | |

[check: $e^2, e^1, e^{0.1} = 7.389, 2.718, 1.105$, sum 11.212, giving 0.659, 0.242, 0.099.]

### 7. Backprop and training rules

| Item | Formula | Example / note |
|---|---|---|
| Weight update | $w \leftarrow w - \eta \cdot \frac{\partial L}{\partial w}$ | $\eta$ = learning rate |
| Shared-weight gradient | $\frac{\partial L}{\partial K} = \sum$ over all positions | Each filter sums every location |
| Max pool backward | gradient $\to$ argmax cell, 0 elsewhere | Avg pool: gradient $\div$ window size |
| ReLU backward | gradient $\times \mathbb{1}[x > 0]$ | Blocks dead cells |
| Residual block | $y = F(x) + x$, $\frac{\partial y}{\partial x} = 1 + \frac{\partial F}{\partial x}$ | Plain: $0.5^{20} \approx 10^{-6}$ |
| Projection shortcut | $1 \times 1$ conv, stride 2 on skip path | Matches changed dimensions |

[check: $0.5^{20} = 9.54 \times 10^{-7}$.]

### 8. Rules of thumb and quick answers

- Pattern: halve $H$ and $W$, double channels
  ($224^2 \times 3 \to 112^2 \times 64 \to 56^2 \times 128 \to 28^2 \times 256 \to 14^2 \times 512$),
  so compute per layer stays roughly constant.
- Transfer learning: small + similar data $\to$ feature extraction; large + similar $\to$
  fine-tune all layers (small LR); small + different $\to$ selective fine-tuning; large +
  different $\to$ train from scratch.
- Exit-quiz values: $64 \times 64 \times 3$ input, ten $3 \times 3$ filters, no padding
  $\to 62 \times 62 \times 10$, 280 parameters. $2 \times 2$ max pool $\to$ 0 parameters.
- LeNet-style trace: $32 \times 32 \times 3 \to$ conv5 $\times 6 \to 28 \times 28 \times 6
  \to$ pool $\to 14 \times 14 \times 6 \to$ conv5 $\times 16 \to 10 \times 10 \times 16 \to$
  pool $\to 5 \times 5 \times 16$.
- Overfitting: high train, low validation accuracy. Underfitting: poor on both. Remedies:
  augmentation, dropout, batch norm, early stopping.

[check: $(27 + 1) \times 10 = 280$; $64 - 3 + 1 = 62$; the LeNet trace is right.]

# cnn-dimension-map.html

Title: "CNN Dimension Reduction Map". Heading "How CNNs reduce dimensions", subtitle "Conv
→ ReLU → MaxPool, with receptive field. Hover over any cell in the maps below." A dark
page of six numbered sections. Only section 3 is interactive (hover).

## 1. The size formulas

- Output size: $O = \lfloor (n + 2p - k)/s \rfloor + 1$ ($n$ input, $k$ kernel, $p$ padding, $s$ stride)
- Conv parameters: $(k \times k \times C_{in} + 1) \times C_{out}$; pooling parameters: 0
- Receptive field: $RF_l = RF_{l-1} + (K_l - 1) \times J_{l-1}$, jump $J$ = product of earlier strides

## 2. Pipeline for the worked example

A row of four boxes: Input $6 \times 6$ → Conv $3 \times 3$, $s = 1$, $p = 0$:
$(6 - 3)/1 + 1 = 4 \to 4 \times 4$ → ReLU $4 \times 4$ → MaxPool $2 \times 2$, $s = 2$:
$(4 - 2)/2 + 1 = 2 \to 2 \times 2$.

## 3. Interactive maps

Five grids in a row: Input $6 \times 6$ * Filter $3 \times 3$ = Conv map $4 \times 4$ →
After ReLU $4 \times 4$ → After MaxPool $2 \times 2$. The numbers are computed by the page
script from these data:

$$I = \begin{bmatrix} 1 & 0 & 0 & 0 & 0 & 1 \\ 0 & 1 & 0 & 0 & 1 & 0 \\ 0 & 0 & 1 & 1 & 0 & 0 \\ 1 & 0 & 0 & 0 & 1 & 0 \\ 0 & 1 & 0 & 0 & 1 & 0 \\ 0 & 0 & 1 & 0 & 1 & 0 \end{bmatrix}, \quad K = \begin{bmatrix} -1 & 1 & -1 \\ -1 & 1 & -1 \\ -1 & 1 & -1 \end{bmatrix}$$

The filter is labelled "Vertical-line detector (−1, 1, −1 in each row)". Recomputed
results:

$$\text{Conv} = \begin{bmatrix} -1 & -1 & -1 & -1 \\ -1 & -1 & -2 & 1 \\ -1 & -1 & -2 & 1 \\ -1 & 0 & -4 & 3 \end{bmatrix}, \quad \text{ReLU} = \begin{bmatrix} 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 3 \end{bmatrix}, \quad \text{MaxPool} = \begin{bmatrix} 0 & 1 \\ 0 & 3 \end{bmatrix}$$

Hovering a conv cell highlights its $3 \times 3$ input window and prints the nine products
and their sum, for example cell (3,3): $0 \times (-1) + 0 \times 1 + 0 \times (-1) + 0 \times (-1) + 1 \times 1 + 0 \times (-1) + 0 \times (-1) + 1 \times 1 + 0 \times (-1) = 3$, "RF = 3".
Hovering a pooled cell highlights its $2 \times 2$ block of the conv map and the $4 \times 4$
input region it depends on, and prints "RF = 3 + (2−1)×1 = 4". For example pooled cell
(1,1): max{0, 1, 0, 3} = 3.

## 4. Receptive field growth

| Layer | Kernel, stride | Jump after | RF |
|---|---|---|---|
| Conv1 | 3, 1 | 1 | 3 |
| MaxPool | 2, 2 | 2 | $3 + 1 \times 1 = 4$ |
| Conv2 | 3, 1 | 2 | $4 + 2 \times 2 = 8$ |
| Conv3 | 3, 1 | 2 | $8 + 2 \times 2 = 12$ |

Note under it: without the pool, three $3 \times 3$ convs give RF = 7. Pooling makes every
later layer grow the RF twice as fast. Dilation also enlarges it:
$k_{eff} = k + (k - 1)(r - 1)$, so a $3 \times 3$ kernel with $r = 2$ acts as $5 \times 5$
with the same 9 weights.

[check: correct.]

## 5. Typical network: shapes and parameters

| Layer | Output | Parameters |
|---|---|---|
| Input | $32 \times 32 \times 3$ | (none) |
| Conv $5 \times 5$, 16 filters, $p = 0$, $s = 1$ | $28 \times 28 \times 16$ | $(75 + 1) \times 16 = 1{,}216$ |
| MaxPool $2 \times 2$, $s = 2$ | $14 \times 14 \times 16$ | 0 |
| Conv $3 \times 3$, 32 filters, $p = 1$, $s = 1$ | $14 \times 14 \times 32$ | $(144 + 1) \times 32 = 4{,}640$ |
| MaxPool $2 \times 2$, $s = 2$ | $7 \times 7 \times 32$ | 0 |
| Flatten | 1,568 | 0 |
| FC $\to$ 10 | 10 | 15,690 |
| **Total** | | **21,546** |

[check: $75 = 5 \cdot 5 \cdot 3$; $144 = 3 \cdot 3 \cdot 16$; $1{,}568 \times 10 + 10 = 15{,}690$;
$1{,}216 + 4{,}640 + 15{,}690 = 21{,}546$.]

## 6. Ways to reduce size

| Tool | Reduces | Learnable? | Use |
|---|---|---|---|
| Conv, no padding | $H$, $W$ by $k - 1$ | Yes | Feature extraction |
| Stride > 1 | $H$, $W$ by factor $s$ | Yes | Learned downsampling |
| Max / avg pool | $H$, $W$ by factor $s$ | No | Downsample, shift tolerance |
| $1 \times 1$ conv | Channels $C$ | Yes | Bottleneck, saves compute |
| Global avg pool | $H \times W$ to $1 \times 1$ | No | Replaces FC layers |

Note: common pattern: halve $H$ and $W$ while doubling channels, for example
$224 \times 224 \times 3 \to 112 \times 112 \times 64 \to 56 \times 56 \times 128 \to 28 \times 28 \times 256 \to 14 \times 14 \times 512$.

# cnn-full-walkthrough.html

Title: "Complete CNN walkthrough". Heading "One image, one full CNN pass". Subtitle: "Image
→ Conv → ReLU → MaxPool → Conv → ReLU → Global avg pool → FC → Softmax → Loss → Backprop.
All numbers are computed live."

Controls: image (Vertical line / Horizontal line), padding of conv1 (p=1 "same" / p=0
"valid"), Play all, Next, Back, and eleven stage buttons (0 Input to 10 Backprop). Each
stage shows colour-shaded grids (blue for positive, red for negative), a message, and a
running ledger table.

## The network and its data

- Image: $8 \times 8$, all 0 except a line of six 1s. Vertical: column 3, rows 1 to 6.
  Horizontal: row 3, columns 1 to 6.
- Conv1: two $3 \times 3$ filters, no bias.
  $$F_A = \begin{bmatrix} -1 & 2 & -1 \\ -1 & 2 & -1 \\ -1 & 2 & -1 \end{bmatrix} \text{ (vertical-line detector)}, \quad F_B = \begin{bmatrix} -1 & -1 & -1 \\ 2 & 2 & 2 \\ -1 & -1 & -1 \end{bmatrix} \text{ (horizontal-line detector)}$$
- ReLU, then max pool $2 \times 2$, stride 2 (it records the argmax cell of each block; on
  ties it keeps the first cell in reading order).
- Conv2: each output channel convolves only its own input channel with a $3 \times 3$
  kernel of 0.25s, $p = 0$. ReLU.
- Global average pool, then FC with $W = \begin{bmatrix} 0.25 & -0.25 \\ -0.25 & 0.25 \end{bmatrix}$,
  $b = 0$, softmax, cross-entropy against the true class.

## Running ledger (for p = 1; with p = 0 the shapes become 6, 3 and 1)

| Layer | Output shape | Parameters | RF | Jump |
|---|---|---|---|---|
| Input | $8 \times 8 \times 1$ | (none) | 1 | 1 |
| Conv1 $3 \times 3$, 2 filters, $p = 1$ | $8 \times 8 \times 2$ | $(9 + 1) \times 2 = 20$ | 3 | 1 |
| ReLU | $8 \times 8 \times 2$ | 0 | 3 | 1 |
| MaxPool $2 \times 2$, $s = 2$ | $4 \times 4 \times 2$ | 0 | 4 | 2 |
| Conv2 $3 \times 3$, $2 \to 2$, $p = 0$ | $2 \times 2 \times 2$ | $(18 + 1) \times 2 = 38$ | $4 + 2 \times 2 = 8$ | 2 |
| ReLU | $2 \times 2 \times 2$ | 0 | 8 | 2 |
| Global avg pool | $1 \times 1 \times 2$ | 0 | 8 | (none) |
| FC $2 \to 2$ | 2 | $2 \times 2 + 2 = 6$ | (none) | (none) |
| Softmax | 2 | 0 | (none) | (none) |
| **Total** | | **20 + 38 + 6 = 64** | | |

## Stage messages and recomputed values (vertical image, p = 1)

**Stage 0, Input.** "A grayscale image is a grid of pixel intensities. A fully connected
layer on 64 pixels with 2 outputs needs 130 parameters; a conv filter needs 10 whatever the
image size." [check: $64 \times 2 + 2 = 130$.]

**Stage 1, Conv1.** "Output size = floor((8 + 2×1 − 3)/1) + 1 = 8. Each filter has 3×3×1
weights + 1 bias = 10, so 2 filters = 20 parameters. Filter A responds strongly (value up
to 6) along the vertical line; filter B is weaker ... With p=1 ("same") the size is
preserved." With p = 0: "the border is lost: the map shrinks by k−1 = 2."

$$\text{Conv1}_A = \begin{bmatrix} 0 & 0 & -1 & 2 & -1 & 0 & 0 & 0 \\ 0 & 0 & -2 & 4 & -2 & 0 & 0 & 0 \\ 0 & 0 & -3 & 6 & -3 & 0 & 0 & 0 \\ 0 & 0 & -3 & 6 & -3 & 0 & 0 & 0 \\ 0 & 0 & -3 & 6 & -3 & 0 & 0 & 0 \\ 0 & 0 & -3 & 6 & -3 & 0 & 0 & 0 \\ 0 & 0 & -2 & 4 & -2 & 0 & 0 & 0 \\ 0 & 0 & -1 & 2 & -1 & 0 & 0 & 0 \end{bmatrix}, \quad \text{Conv1}_B = \begin{bmatrix} 0 & 0 & -1 & -1 & -1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 1 & 1 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 1 & 1 & 1 & 0 & 0 & 0 \\ 0 & 0 & -1 & -1 & -1 & 0 & 0 & 0 \end{bmatrix}$$

[check: the maximum of filter A is 6, as stated; filter B peaks at 1, only at the line's
two ends.]

**Stage 2, ReLU.** "ReLU keeps positive values and sets negatives to 0, which adds
non-linearity and makes maps sparse. No parameters." Map A keeps only column 3
($2, 4, 6, 6, 6, 6, 4, 2$); map B keeps the two 1-rows of three (rows 1 and 6, columns 2
to 4).

**Stage 3, MaxPool.** "Size = (8 − 2)/2 + 1 = 4 ... Zero parameters. Receptive field:
3 + (2−1)×1 = 4, and the jump becomes 2."

$$\text{Pool}_A = \begin{bmatrix} 0 & 4 & 0 & 0 \\ 0 & 6 & 0 & 0 \\ 0 & 6 & 0 & 0 \\ 0 & 4 & 0 & 0 \end{bmatrix}, \quad \text{Pool}_B = \begin{bmatrix} 0 & 1 & 1 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 1 & 1 & 0 \end{bmatrix}$$

**Stage 4, Conv2.** "Conv2 filters are 3×3×2 (depth matches the 2 input channels). Here
each output channel averages its own channel over a 3×3 window. Size = (4 − 3)/1 + 1 = 2,
parameters (3·3·2 + 1)×2 = 38. RF = 4 + (3−1)×2 = 8, so each neuron now sees the whole
8×8 image."

$$\text{Conv2}_A = \begin{bmatrix} 4 & 4 \\ 4 & 4 \end{bmatrix}, \quad \text{Conv2}_B = \begin{bmatrix} 0.5 & 0.5 \\ 0.5 & 0.5 \end{bmatrix}$$

[check: the kernel's weights are 0.25 each over 9 cells, so each value is $0.25 \times$ the
window sum, which is $2.25$ times the window's average, not the average. The 38-parameter
count is for a full $3 \times 3 \times 2$ filter; the page's kernels ignore the other
channel, as if those weights were 0.]

**Stage 5, ReLU.** No change (all values positive). "Spatial size is now only 2×2."

**Stage 6, GAP.** "A = 4.000, B = 0.500. No parameters, and no huge Flatten→FC layer.
(Flatten would give 8 inputs instead of 2.)"

**Stage 7, FC.** $z_1 = 0.25 \times 4.000 - 0.25 \times 0.500 = 0.875$; $z_2 = -z_1 = -0.875$.
Parameters $2 \times 2 + 2 = 6$.

**Stage 8, Softmax.** Vertical: 0.852, Horizontal: 0.148. Prediction: Vertical, with
probability 0.852.

**Stage 9, Loss.** True class Vertical. $L = -\ln(0.852) = 0.1602$.

**Stage 10, Backprop.** $\frac{\partial L}{\partial z} = p - y = [-0.148, 0.148]$. The
message traces the chain: FC to the GAP outputs; GAP spreads the gradient equally over
every cell ($\div 4$ for p = 1, $\div 1$ for p = 0); ReLU blocks cells that were $\le 0$;
conv2 passes it through its kernel; max pool sends it only to the argmax cell of each
$2 \times 2$ block (red outlines on the ReLU maps), 0 to the other three; filters update by
$w \leftarrow w - \eta \cdot \partial L / \partial w$, summing over every position because
the weights are shared.

## The other three settings (recomputed)

| Image, padding | Map sizes (conv1, pool, conv2) | GAP $[A, B]$ | $z$ | $p$ | Loss |
|---|---|---|---|---|---|
| Vertical, p = 1 | 8, 4, 2 | $[4.0, 0.5]$ | $[0.875, -0.875]$ | $[0.852, 0.148]$ | 0.1602 |
| Vertical, p = 0 | 6, 3, 1 | $[4.5, 1.0]$ | $[0.875, -0.875]$ | $[0.852, 0.148]$ | 0.1602 |
| Horizontal, p = 1 | 8, 4, 2 | $[0.5, 4.0]$ | $[-0.875, 0.875]$ | $[0.148, 0.852]$ | 0.1602 |
| Horizontal, p = 0 | 6, 3, 1 | $[1.0, 4.5]$ | $[-0.875, 0.875]$ | $[0.148, 0.852]$ | 0.1602 |

The horizontal image gives the vertical image's maps transposed with A and B swapped, so
its numbers mirror the vertical case. With p = 0 the vertical case's maps are:
$\text{Pool}_A = \begin{bmatrix} 0 & 6 & 0 \\ 0 & 6 & 0 \\ 0 & 6 & 0 \end{bmatrix}$,
$\text{Pool}_B = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 0 & 0 \\ 1 & 1 & 0 \end{bmatrix}$,
$\text{Conv2} = [4.5]$ and $[1.0]$; "Flatten would give 2 inputs instead of 2".

# cnn-numericals-stepwise.html

Title: "CNN Numericals: step-by-step". A sidebar lists 21 problems in two groups, "Set A:
Problems 1 to 15" and "Set B: Strided & dilated 1 to 6"; these are the numerical deck's problems,
in the same order, with the same givens. The main panel shows the givens, step buttons
(Back, Next step, Play, Restart, Next problem), one dot per step, a picture for the step
(highlighted grids, shape boxes, bars, nested squares for receptive fields, tables) and a
log of all steps so far.

Every given and answer matches the deck pages above; only the extras are listed here.

| Problem | Steps | What the page adds to the deck |
|---|---|---|
| A1 Feature map size | 5 | Writes the floor: $223/2 = 111.5$, floor 111, +1 = 112; $112 \times 112 = 12{,}544$, $\times 64 = 802{,}816$ |
| A2 Sequential layers | 6 | Shape boxes $32^2 \times 3 \to 32^2 \times 32 \to 16^2 \times 32 \to 16^2 \times 64 \to 8^2 \times 64 \to 8^2 \times 128$; "spatial size halves, channels double" |
| A3 RF, stride-1 stack | 5 | Nested squares 3, 5, 7, 11; "a 5×5 kernel adds 4, a 3×3 adds 2" |
| A4 RF with pooling | 5 | Table with "Jump after" 1, 2, 2, 4; "the 3×3 kernel adds 4 instead of 2 because neighbours are now 2 pixels apart" |
| A5 Conv vs FC | 5 | Bars 204,928 vs 6,422,656; ratio 31.3x "because of local connectivity and weight sharing" |
| A6 Total parameters | 6 | Extra step: FC layers hold $524{,}416 + 1{,}290 = 525{,}706$, which is $525{,}706 / 545{,}098 = 96.4\%$ of the network |
| A7 Memory | 4 | Bars in MB 18.4, 98.0, 0.036, 116.4; "activations, not weights, dominate memory here" |
| A8 Multi-channel conv | 4 | Output is one of $3 \times 3$ values ("(4−2)/1+1 = 3"); O(0,0) = 0 |
| A9 Multi-channel output | 4 | Answer line "1) 64 filters 2) 3×3×3 3) 1,792 4) 32×32×64" |
| A10 Pooling | 10 | One step per max window (6, 8, 9, 6), average $[[3.75, 5.25], [5.5, 3.75]]$, overlapping rows $6, 8, 8$ / $9, 8, 8$ / $9, 7, 6$ |
| A11 $1 \times 1$ conv | 6 | Outputs $[2,4], [2,5], [10,-1], [8,-2]$; "Spatial size stays 2×2; channels change 3 → 2" |
| A12 Bottleneck saving | 5 | 590,080 vs 70,016, "8.4× fewer. The same 56×56×256 output is produced." |
| A13 Basic vs bottleneck | 5 | Gives the ratio as 16.9x "(the deck rounds to 16.8×)"; basic $3{,}136 \times 589{,}824 \times 2 \approx 3.70$ G multiply-adds, bottleneck $3{,}136 \times 69{,}632 \approx 0.22$ G, "about 17× less computation" |
| A14 Backprop through conv | 7 | Forward $O = [[-4, -4], [-4, -4]]$ (every output is $1 \cdot x - 1 \cdot y$); running sum 1, 5, 17, 37; also $\partial L / \partial w_{12} = 47$, $\partial L / \partial w_{21} = 67$, $\partial L / \partial w_{22} = 77$; "The kernel gradient is itself a convolution of the input with dL/dO" |
| A15 Max-pool gradient | 6 | One step per window; "only 4 of 16 cells carry gradient" |
| B1 Strided output size | 4 | $31/2 = 15.5 \to 15 \to 16$; 256 positions; $16 \times 16 \times 64 = 16{,}384$ activations |
| B2 Strided numbers | 6 | "All four values are −5 because ... (x) − (x + 5) = −5" |
| B3 Dilated RF | 6 | Draws the dilated kernel for $r = 1$ to 4 with the 9 used taps marked inside a $k_{eff} \times k_{eff}$ span |
| B4 Dilated numbers | 5 | Running sums by tap row: $1 + 2 + 3 = 6$, $5 + 6 + 7 = 18$ (total 24), $9 + 10 + 11 = 30$ (total 54) |
| B5 Strided vs dilated | 4 | "(The deck treats the input as 1 channel.)" A: $32 \times 32$, RF 3, 640; B: $64 \times 64$, RF 5, 640 |
| B6 Stacked dilated | 4 | $k_{eff} = 3, 5, 9$; RF 3, 7, 15; WaveNet note |

[check: every number on the page was recomputed and is correct, including the extras
($525{,}706 / 545{,}098 = 0.9644$; $\partial L / \partial K = [[37, 47], [67, 77]]$;
16.86 for the parameter ratio and 16.94 for the multiply-add ratio, both "about 17").]

# cnn-animations.html

Title and heading "CNN animations". Thirteen tabs, each a small animation with Step / Play
/ Reset buttons or sliders and a message line. Values below are the defaults, recomputed.

## Tab 1: Conv → ReLU → Pool

The same $6 \times 6$ input and vertical-line filter as `cnn-dimension-map.html` section 3,
with the same results (Conv, ReLU, MaxPool $[[0, 1], [0, 3]]$). Each Step slides the
filter one pixel (16 conv steps, printing the nine products and the sum), then one ReLU
step, then four pooling steps. Messages: "Output size = (6−3)/1+1 = 4", "every negative
value becomes 0", "Size = (4−2)/2+1 = 2. Zero parameters."

## Tab 2: Multi-channel conv

$$I_1 = \begin{bmatrix} 1 & 2 & 0 & 1 \\ 0 & 1 & 3 & 1 \\ 2 & 1 & 0 & 0 \\ 1 & 0 & 1 & 2 \end{bmatrix}, \quad I_2 = \begin{bmatrix} 0 & 1 & 1 & 0 \\ 1 & 0 & 2 & 1 \\ 0 & 2 & 1 & 1 \\ 1 & 1 & 0 & 0 \end{bmatrix}, \quad K_1 = \begin{bmatrix} 1 & 0 & -1 \\ 1 & 0 & -1 \\ 1 & 0 & -1 \end{bmatrix}, \quad K_2 = \begin{bmatrix} 0 & 1 & 0 \\ 1 & 1 & 1 \\ 0 & 1 & 0 \end{bmatrix}, \quad b = 1$$

Message: "Input depth 2 means the filter depth is 2. Output size (4−3)/1+1 = 2. Parameters
= (3×3×2+1)×1 = 19." Recomputed steps:

| Position | Channel 1 sum | Channel 2 sum | Total (+ bias 1) |
|---|---|---|---|
| (0,0) | 0 | 6 | 7 |
| (0,1) | 2 | 5 | 8 |
| (1,0) | −1 | 4 | 4 |
| (1,1) | −1 | 6 | 6 |

Output $\begin{bmatrix} 7 & 8 \\ 4 & 6 \end{bmatrix}$. "Each channel uses its own kernel
slice, the results add up, and one bias is added."

## Tab 3: Output size & params

Sliders $n$ (4 to 16, default 8), $k$ (1 to 7, default 3), $p$ (0 to 3, default 0), $s$
(1 to 4, default 1), $C_{in}$ (1 to 256, default 3), $C_{out}$ (1 to 256, default 16). A
row of padded input cells with the window sliding along it, and the output cells filling
in. Message: "Output = floor((n + 2×p − k)/s) + 1 = ... Parameters = (k×k×C_in + 1) × C_out
= ..., independent of image size." Defaults give output 6 and parameters
$(3 \times 3 \times 3 + 1) \times 16 = 448$. If the kernel is larger than the padded input:
"Kernel is larger than the padded input."

## Tab 4: Receptive field

Five rows of neurons, drawn top-down: Conv3 ($k = 3, s = 1$), Conv2 ($k = 3, s = 1$),
MaxPool ($k = 2, s = 2$), Conv1 ($k = 3, s = 1$), Input pixels (16). A slider picks a
Conv3 neuron (0 to 2); Play lights up, layer by layer, every neuron it depends on.

| Layer | Neurons | RF | Jump |
|---|---|---|---|
| Input pixels | 16 | 1 | 1 |
| Conv1 $k = 3, s = 1$ | 14 | 3 | 1 |
| MaxPool $k = 2, s = 2$ | 7 | 4 | 2 |
| Conv2 $k = 3, s = 1$ | 5 | 8 | 2 |
| Conv3 $k = 3, s = 1$ | 3 | 12 | 2 |

Traced ranges: Conv3 neuron 0 needs Conv2 0 to 2, MaxPool 0 to 4, Conv1 0 to 9, input 0
to 11 ("Final RF = 12 input pixels"). Neuron 1 reaches input 2 to 13; neuron 2 reaches
input 4 to 15. [check: all 12 wide, matching the formula.]

## Tab 5: Skip connection gradient

Sliders: layers (5 to 50, default 20) and local derivative (0.30 to 0.95, default 0.50).
Bars for "plain" ($d^q$ after $q$ layers back, on a log scale) beside "residual: ≥ 1 (the
'+1' path)". Default message: "Plain network: 20 layers × 0.50 each gives 9.54e-7 of the
gradient at layer 1 (vanishing). Residual block: y = x + F(x), so ∂y/∂x = 1 + ∂F/∂x. The 1
is a direct path, so the gradient cannot shrink to zero just because F is small. If
identity is best, F only needs to go to 0." [check: $0.5^{20} = 9.54 \times 10^{-7}$.]

## Tab 6: Softmax

Three logit sliders (−4.0 to 4.0 in steps of 0.1), defaults $z = [2.0, 1.0, 0.1]$, giving
$[0.659, 0.242, 0.099]$. Buttons: "Add +10 to all" (adds 1.0 to each logit, since the
sliders count tenths: $[3.0, 2.0, 1.1]$, probabilities unchanged), "Double all" ($[4.0,
2.0, 0.2]$, probabilities $[0.864, 0.117, 0.019]$, sharper), Reset. Message: "Try 'Add
+10': probabilities do not change. Try 'Double all': the distribution gets sharper."

## Tab 7: 1x1 bottleneck

"Input 28×28×192, 5×5 conv, 32 filters. Reduce to [slider 4 to 96, default 16] channels
with 1×1." Bars and message at the default:

- Direct $5 \times 5$: $28 \cdot 28 \cdot 32 \cdot 25 \cdot 192 = 120.4$M multiplications
- $1 \times 1$ reduce: $28 \times 28 \times 16 \times 192 = 2.4$M
- Then $5 \times 5$ conv: $28 \times 28 \times 32 \times 25 \times 16 = 10.0$M
- Total 12.4M, "about 9.7× cheaper, same 28×28×32 output. At 16 channels the deck gets
  120.4M vs 12.4M. Squeezing too far can lose information."

[check: 120.42M / 12.44M = 9.68. At 4 channels the total is 3.1M (38.7x); at 96 it is
74.7M (1.6x).]

## Tab 8: Residual block

Input $x = [4, -2, 3]$; a slider sets the size of $F(x)$ (0 to 100%, default 100%), and
$F(x) = f \cdot [1.5, 2, -1]$. Six stages light up: Input x → Conv 3×3 + BN + ReLU → Conv
3×3 + BN → Skip: identity copy of x → Add: F(x) + x → ReLU → y.

At 100%: $F(x) = [1.5, 2, -1]$, $F(x) + x = [5.5, 0, 2]$, $y = \operatorname{ReLU} = [5.5, 0, 2]$.
At 0%: $F(x) = [0, 0, 0]$ and the message adds "With F(x) = 0 the block is exactly the
identity, which is why learning identity is easy for a residual block."

[check: with $F(x) = 0$, $y = \operatorname{ReLU}(x) = [4, 0, 3]$, which is not $x$: the
final ReLU zeroes the $-2$. The block is the identity only for non-negative inputs.]

A card under it: "Bottleneck block (ResNet-50). 256 → 1×1,64 → 3×3,64 → 1×1,256:
256·64 + 9·64·64 + 64·256 = 69,632 (about 70K) vs plain 3×3, 256→256: 9·256·256 = 589,824
(about 590K). About 8.5× fewer. When dimensions change, a 1×1 conv with stride 2 on the
skip path (projection shortcut) matches the shapes." [check: $589{,}824 / 69{,}632 = 8.47$.]

## Tab 9: Transfer learning

Buttons for dataset size (Small / Large) and similarity to ImageNet (Similar / Different)
highlight one cell of a $2 \times 2$ decision grid:

| | Similar data | Different data |
|---|---|---|
| Small dataset | Feature extraction: freeze conv layers, train classifier only | Selective fine-tuning: freeze early layers, retrain later ones (or scratch) |
| Large dataset | Fine-tuning: all layers, small learning rate | Train from scratch: pre-trained weights only as initialisation |

"Try the deck's cases": 500 photos of 5 dog breeds (small, similar); 1 million product
photos (large, similar); 800 thermal-camera images of machine faults (small, different);
2 million multispectral satellite tiles (large, different).

## Tab 10: Inception module

"Input 28×28×256 → four parallel branches → concatenate". Play adds the branches one by
one:

| Branch | Ops | Output channels |
|---|---|---|
| $1 \times 1$ conv, 64 | $784 \cdot 256 \cdot 64 = 12.8$M | 64 |
| $1 \times 1$ reduce 96 → $3 \times 3$ conv, 128 | $784 \cdot 256 \cdot 96 + 784 \cdot 96 \cdot 128 \cdot 9 = 106.0$M | 128 |
| $1 \times 1$ reduce 16 → $5 \times 5$ conv, 32 | $784 \cdot 256 \cdot 16 + 784 \cdot 16 \cdot 32 \cdot 25 = 13.2$M | 32 |
| $3 \times 3$ pool → $1 \times 1$ conv, 32 | $784 \cdot 256 \cdot 32 = 6.4$M | 32 |

Running total with reductions: 138.5M ops, 256 channels (concatenated
$28 \times 28 \times 256$). A red bar: "Naive 3×3 (128) + 5×5 (32) directly on 256 channels:
392M ops". Final message: "The deck quotes about 390M without reduction and about 118M
with it (about 3.3× less); exact counts here are 392M and 138M." [check: the 392M counts
only the two big branches while the 138M counts all four, so the two are not like for
like; $392 / 138.5 = 2.8$.]

## Tab 11: Dilated conv

Sliders $k$ (2 to 5, default 3) and $r$ (1 to 4, default 2); an $11 \times 11$ grid with
the window sliding, the used taps in red and the span shaded. Default message: "Effective
kernel k_eff = k + (k−1)(r−1) = 3 + 2×1 = 5×5. Red cells are the 9 weights actually used.
Parameters stay at 9. Example from the deck: k=3, r=2 gives 5×5, and a 32×32 map with p=2,
s=1 stays 32×32 (32+4−5+1), so no resolution is lost. Strided conv would shrink the map
instead."

## Tab 12: Why stack 3x3

Slider $C$ (8 to 256, default 64). Parameters $k^2 C^2$, bias ignored.

- Same receptive field $5 \times 5$: one $5 \times 5$ (1 ReLU) $25C^2 = 102{,}400$; two
  $3 \times 3$ (2 ReLUs) $18C^2 = 73{,}728$.
- Same receptive field $7 \times 7$: one $7 \times 7$ $49C^2 = 200{,}704$; three
  $3 \times 3$ (3 ReLUs) $27C^2 = 110{,}592$.

Message: two $3 \times 3$ save 28% vs one $5 \times 5$, three save 45% vs one $7 \times 7$,
"and they add extra non-linearities ... This is VGG's key design rule." [check:
$1 - 18/25 = 0.28$, $1 - 27/49 = 0.449$; the percentages do not depend on $C$.]

## Tab 13: Max vs avg pool

$$X = \begin{bmatrix} 2 & 4 & 7 & 4 \\ 6 & 6 & 9 & 8 \\ 3 & 4 & 8 & 3 \\ 7 & 5 & 3 & 6 \end{bmatrix}$$

"Next window" pools block by block: max $\begin{bmatrix} 6 & 9 \\ 7 & 8 \end{bmatrix}$,
average $\begin{bmatrix} 4.5 & 7 \\ 4.75 & 5 \end{bmatrix}$. "Max asks 'did the feature
appear anywhere here?', average gives a smoother summary. Both have 0 parameters."

"Show backprop for max pool" replaces the input grid with the gradient (1 at each
window's maximum, 0 elsewhere): 1s at (1,0), (1,2), (3,0), (2,2).

[check: the top-left window $\{2, 4, 6, 6\}$ has a tie; the script keeps the first 6 it
meets, at (1,0), and gives the other 6 at (1,1) no gradient. Frameworks also pick one cell
on a tie, but the page does not mention it.]
