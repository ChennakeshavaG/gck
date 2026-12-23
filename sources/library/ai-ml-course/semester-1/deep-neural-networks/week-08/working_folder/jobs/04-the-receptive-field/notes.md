# Facts for "The receptive field: how much of the image one value sees"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about".

## Description (front matter), what it must cover
- how large a patch of the image one value of a CNN depends on. at stride 1: kernel size minus 1 added per layer. after pooling or a stride: more per layer, counted by the jump

## Links (full addresses, use each once or more)
- receptive field defined, drawn in one dimension, closed form for equal kernels, early and deep layers, why pooling saves work: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/
- 2 by 2 max pooling worked by hand: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/
- filters over several channels: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/
- stride, padding, sizes of the maps; the post before: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/
- dilated convolution; the next post: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/05-dilated-convolution/
- weights of a convolution layer, with biases: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/
- VGG: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/
- ReLU, why an activation is needed between layers: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/

## Headings
- one section heading must stay exactly as here (another page links to it): `Why stack small kernels`

## What the receptive field is. Figure `grow`
- problem: a value finding a short edge needs a few pixels. a value telling a dog on a beach from a dog on a sofa needs a large part of the image. how many pixels does a value of a given layer see?
- **receptive field** of a value in a CNN: the patch of the original image the value depends on (link how a CNN is built)
- test for it: change a pixel inside, the value can change. change a pixel outside, the value stays the same, whatever the pixel holds. (holds for convolution, ReLU and pooling layers)
- size worked out exactly from the kernel size and stride of the layers up to that one. pooling counts as such a layer
- early layers: small receptive fields, edges. deep layers: large ones, context, such as sand or a sofa behind the dog
- trade-off:
  - receptive field smaller than an object: no value of that layer sees the whole object, so none can recognise it as a whole
  - larger: more context. cost: more layers, more weights, or less resolution (stride and pooling shrink the map)
- `grow`: two 3 by 3 convolutions, stride 1, no padding. input 10 by 10, layer 1 is 8 by 8, layer 2 is 6 by 6. highlighted value of layer 2 reads a 3 by 3 window of layer 1. that window covers 5 by 5 of the input. the darker value of the window covers 3 by 3 only
  - layer 1 value: 3 by 3 pixels times the kernel, so sees 3 by 3
  - layer 2 value: reads nine neighbouring layer 1 values. their patches start one pixel apart, overlap heavily, together 5 by 5
- easy to get wrong: two 3 by 3 layers at stride 1 see 5 by 5, not 7 by 7. 7 by 7 needs, for example, stride 2 in the first layer (worked after the jump)
- easy to get wrong: the receptive field does not double per layer. with every stride 1 and equal kernels it grows by the same amount each layer. grows faster only above a stride larger than 1, pooling included

## Every stride 1: each layer adds the kernel size minus 1. Figure `why`
- condition: every stride so far is 1

$$
RF_l = RF_{l-1} + (k_l - 1)
$$

- $RF_l$: receptive field of a value of layer $l$, a width in input pixels. patch is $RF_l$ by $RF_l$ when kernels and strides are the same both ways. $RF_{l-1}$: of the layer below. $k_l$: kernel size of layer $l$
- start: a pixel sees only itself, $RF_0 = 1$. so first layer: $1 + (k_1 - 1) = k_1$
- why minus 1: overlap. layer $l$ reads $k_l$ neighbours in a row, each sees $RF_{l-1}$ pixels, patches start 1 pixel apart. last starts $k_l - 1$ pixels after the first. total $RF_{l-1} + (k_l - 1)$
- `why`: one dimension. three values, each sees 3 inputs, 1 apart, together $3 + 2 \times 1 = 5$
- worked, four 3 by 3 layers, stride 1:

$$
\begin{aligned}
RF_1 &= 3 \\
RF_2 &= 3 + (3 - 1) = 5 \\
RF_3 &= 5 + (3 - 1) = 7 \\
RF_4 &= 7 + (3 - 1) = 9
\end{aligned}
$$

- closed form, $L$ layers of the same kernel $k$, every stride 1 (link how a CNN is built): $1 + L(k - 1)$. here $1 + 4 \times 2 = 9$. for 3 by 3 kernels: $2L + 1$
- question worth asking: does the receptive field grow because the kernel grows? no. every kernel stays 3 by 3. a layer reads values that already cover patches
- question worth asking: two 3s in $RF_2 = 3 + (3 - 1)$, same thing? no. first 3 is $RF_1$, receptive field of the layer below. second is $k_2$, kernel size of layer 2. next step: first number is 5 ($RF_2$), kernel term still $3 - 1$ because layer 3 also has a 3 by 3 kernel
- question worth asking: must every layer have the same kernel size? no. then $k_l - 1$ changes from layer to layer
- padding not in the formula: zeros at the border change how many values a layer has, not how far a value sees. near the border, part of the patch then lies on the padding zeros
- ReLU acts on one value at a time: adds nothing. same for a 1 by 1 convolution at stride 1: $k - 1 = 0$

### Three 3 by 3 layers, then a 5 by 5
- worked, all stride 1, kernels 3, 3, 3, 5. what does a value of layer 4 see?

$$
\begin{aligned}
RF_1 &= 3 \\
RF_2 &= 3 + (3 - 1) = 5 \\
RF_3 &= 5 + (3 - 1) = 7 \\
RF_4 &= 7 + (5 - 1) = 11
\end{aligned}
$$

- 11 by 11 pixels. 5 by 5 layer adds 4, twice what a 3 by 3 adds
- top half of figure `bars` shows this one (`bars` goes after the second worked problem below)

## Strides and pooling: the jump. Figure `jump`
- 2 by 2 pooling, stride 2: one value kept per 2 by 2 block (link). neighbouring pooled values sit 2 input pixels apart
- 3 by 3 convolution on that map: three neighbours, patches start 2 pixels apart, last starts $2 \times 2 = 4$ after the first. adds 4, where at stride 1 it added 2
- **jump** of a layer, $J_l$: distance in input pixels between the patches of two neighbouring values of that layer. input: $J_0 = 1$. each layer multiplies it by its own stride, so jump = product of all strides so far
- `jump`: one dimension, three neighbours after one 3 by 3 convolution and one pooling, jump 2. each sees 4 inputs, 2 apart, together $4 + 2 \times 2 = 8$
- general rule, any kernels and strides:

$$
\begin{aligned}
RF_l &= RF_{l-1} + (k_l - 1) \times J_{l-1} \\
J_l &= J_{l-1} \times s_l
\end{aligned}
$$

- $s_l$: stride of layer $l$. start $RF_0 = 1$, $J_0 = 1$
- first line uses the jump of the layer below, $J_{l-1}$: spacing of the values layer $l$ reads. a layer's own stride spaces its own outputs, so it matters only to layers above
- easy to get wrong: using a layer's own stride in its own receptive field
- every stride 1: every jump 1, back to the rule before
- also written with $s_1 \times s_2 \times \cdots \times s_{l-1}$ in place of $J_{l-1}$. same number
- pooling is a layer with its own $k$ and $s$: 2 and 2 for 2 by 2 at stride 2. a convolution with stride 2 counts the same way
- small case: 3 by 3 at stride 2, then 3 by 3: $3$, then $3 + (3 - 1) \times 2 = 7$. how a second layer can see 7 by 7
- deeper: a stride larger than its kernel leaves pixels inside the patch unread. the rule then gives the span from first to last pixel

### Convolution, pooling, convolution, convolution. Figure `trace`
- worked. 3 by 3 conv (stride 1), 2 by 2 max pool (stride 2), 3 by 3 conv, 3 by 3 conv (stride 1 both)

| Layer | $k$, $s$ | Jump below | Receptive field | Jump after |
| --- | --- | --- | --- | --- |
| conv 1 | 3, 1 | 1 | $1 + 2 \times 1 = 3$ | 1 |
| pool | 2, 2 | 1 | $3 + 1 \times 1 = 4$ | 2 |
| conv 2 | 3, 1 | 2 | $4 + 2 \times 2 = 8$ | 2 |
| conv 3 | 3, 1 | 2 | $8 + 2 \times 2 = 12$ | 2 |

- `trace`: same stack in one dimension, 16 inputs, rows of 16, 14, 7, 5, 3 values. middle value of conv 3 depends on 3 values of conv 2, 5 of the pool, 10 of conv 1, 12 inputs. count matches the formula
- without the pool, three convolutions: 3, 5, 7. with it: 12
- pool itself adds only 1 here. what it changes is the jump: each 3 by 3 after it adds 4, not 2. every later layer grows twice as fast as it would without the pool
- one more reason for alternating convolution and pooling: halved map saves work (link how a CNN is built), and wider view for every layer above
- how many poolings? depends on how far a value must see, and how far the map can shrink before too little is left (link sizes)

### Two convolutions, two poolings. Figure `bars`
- worked. 3 by 3 conv (stride 1), 2 by 2 max pool (stride 2), 3 by 3 conv (stride 1), 2 by 2 max pool (stride 2). receptive field after the second pool?

$$
\begin{aligned}
RF_1 &= 3, & J_1 &= 1 \\
RF_2 &= 3 + (2 - 1) \times 1 = 4, & J_2 &= 1 \times 2 = 2 \\
RF_3 &= 4 + (3 - 1) \times 2 = 8, & J_3 &= 2 \times 1 = 2 \\
RF_4 &= 8 + (2 - 1) \times 2 = 10, & J_4 &= 2 \times 2 = 4
\end{aligned}
$$

- 10 by 10, against 3 by 3 after the first convolution. jump now 4: a further 3 by 3 convolution would add $(3 - 1) \times 4 = 8$
- `bars`: to scale, part added by each layer highlighted. top: kernels 3, 3, 3, 5 at stride 1: 3, 5, 7, 11. bottom: this stack: 3, 4, 8, 10
  - top: each addition depends only on the layer's own kernel
  - bottom: second pool adds 2, first added 1, both 2 by 2. second sits above a jump of 2

## Build a stack. Demo `stack-builder`
- `stack-builder`: buttons conv 3x3, conv 5x5 (stride 1), pool 2x2 (stride 2), undo, clear, example. up to 6 layers. orange square: patch of a 40 by 40 input that one value of the last layer sees. grey outlines: patches of the layers below. table: $k$, $s$, jump after, RF of each layer. last step written out under the table
- starts from the stack of the table: conv, pool, conv, conv, 12
- to try, prediction first: one more 3 by 3 convolution? then tap conv 3x3. after the demo: $12 + 2 \times 2 = 16$
- then clear, three 3 by 3 convolutions: 7. clear, pool first, then the same three: 2, 6, 10, 14

## Why stack small kernels. Figure `cost`
- same receptive field two ways, every stride 1: one 7 by 7 layer, or three 3 by 3 layers (3, 5, 7). one 5 by 5, or two 3 by 3. one 9 by 9, or four 3 by 3
- true: a large kernel gets there in fewer layers. most CNNs still stack 3 by 3, for two reasons: fewer weights, more ReLUs
- weights of a convolution layer, $C$ channels in, $C$ filters, biases left out: $k \times k \times C$ per filter, times $C$ filters, $k^2 C^2$ (link counting parameters, with biases)
- $C = 64$, $C^2 = 4{,}096$, every layer 64 in and 64 out:

$$
\begin{aligned}
\text{one } 5 \times 5 &= 25 \times 4{,}096 = 102{,}400 \\
\text{two } 3 \times 3 &= 2 \times 9 \times 4{,}096 = 73{,}728 \\
\text{one } 7 \times 7 &= 49 \times 4{,}096 = 200{,}704 \\
\text{three } 3 \times 3 &= 3 \times 9 \times 4{,}096 = 110{,}592
\end{aligned}
$$

- two 3 by 3 save $1 - 18/25$, 28 percent. three save $1 - 27/49$, about 45 percent
- $C^2$ cancels in each ratio: same saving for any $C$, as long as every layer has $C$ channels in and out
- four 3 by 3 against one 9 by 9: $4 \times 9 = 36$ weights per pair of channels against 81
- `cost`: the four counts as bars to scale, with ReLUs per stack: 1, 2, 1, 3
- second reason: one ReLU after each stacked layer. three layers bend the function three times, one layer once (link ReLU)
- a 7 by 7 kernel can also learn a small pattern: outer weights near zero. it still pays 49 weights per pair of channels
- VGG: 3 by 3 kernels throughout, for these reasons (link)
- third way to widen the view: dilated convolution, weights of a kernel spread apart. same rule, effective kernel size as $k$ (link)

## Symbols
- $RF_l$, "R F sub l": receptive field of layer $l$, width in input pixels
- $J_l$, "J sub l": jump of layer $l$, input pixels between neighbouring values
- $k_l$: kernel size (or pooling window) of layer $l$
- $s_l$: stride of layer $l$
- $L$: number of layers
- $C$: number of channels

## To remember
- receptive field: patch of the input a value depends on. early small (edges), deep large (context)
- every stride 1: each layer adds $k - 1$. $L$ stacked 3 by 3 layers see $2L + 1$: 3, 5, 7, 9
- general: $RF_l = RF_{l-1} + (k_l - 1) J_{l-1}$, $J_l = J_{l-1} \times s_l$, from $RF_0 = 1$, $J_0 = 1$. jump = product of strides so far. use the jump of the layer below
- 2 by 2 pooling at stride 2 is a layer, $k = 2$, $s = 2$. adds little itself, doubles the jump: 3, 4, 8, 12 with a pool, 3, 5, 7 for the same convolutions without
- two 3 by 3 see what one 5 by 5 sees, three what one 7 by 7 sees, at stride 1. 28 and about 45 percent fewer weights, one ReLU per layer

## Test yourself
1. 5 by 5 conv (stride 1), 3 by 3 conv (stride 1), 2 by 2 max pool (stride 2), 3 by 3 conv (stride 1). receptive field and jump after each? -> $RF = 5$, $J = 1$. $5 + 2 \times 1 = 7$, $J = 1$. $7 + 1 \times 1 = 8$, $J = 2$. $8 + 2 \times 2 = 12$, $J = 2$
2. the stack of two convolutions and two poolings, then a 3 by 3 convolution at stride 1. receptive field? -> was 10, jump 4. $10 + (3 - 1) \times 4 = 18$, so 18 by 18
3. how many 3 by 3 layers at stride 1 see 11 by 11? weights at 64 channels in and out, no biases, against one 11 by 11 layer? -> $1 + 2L = 11$, $L = 5$. $5 \times 9 \times 4{,}096 = 184{,}320$ against $121 \times 4{,}096 = 495{,}616$. $45/121$, about 37 percent of the weights
4. "Deep layers see more of the image because their kernels are larger." what is wrong? -> kernels need not grow. all 3 by 3, each layer still sees more than the one below: reads values that already cover patches. strides and pooling speed it up
5. is a bird in water or in a tree? depends on the surroundings. small or large receptive field, early or deep layer? -> large, so deep. an early layer with a small receptive field cannot see the surroundings
6. draw from memory: three neighbouring values at jump 1 and at jump 2, and the patch a 3 by 3 kernel above them covers, as in figures `why` and `jump` -> jump 1: three bars of 3 cells, each starting one cell later, 5 cells together. jump 2, after a convolution and a pooling: three bars of 4 cells, each starting two later, $4 + 2 \times 2 = 8$
