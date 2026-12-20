## Part 3 of 7 (00:36:48 to 00:53:46)

This part finishes the feature map slide (a 32 x 32 x 3 input convolved with 64 filters of 3 x 3, giving 30 x 30 x 64) and explains how the number of filters is chosen, with medical images against cat and dog images as the example. It then covers the receptive field: what it is, how it grows with depth (the diagram of a 10 x 10 input with 3 x 3 and then 7 x 7 views), the formula for computing it layer by layer, a worked example with three stacked 3 x 3 convolutions (3, 5, 7, 9), why stacking small kernels beats one large kernel, and a second worked example with a pooling layer, where the receptive field reaches 12 instead of 7. Three student questions are answered. The part ends as the instructor downloads the problem set file to start the numerical problems.

### The feature map slide: 64 filters give 64 feature maps

[00:36:48] (Continuing from part 2, on the slide showing the feature map for a 32 x 32 x 3 input and 64 filters of 3 x 3.) The outputs of the convolution form the feature maps. With a 3 x 3 kernel and 64 filters, 64 feature maps are stacked one after another, as the slide shows: 30 x 30 x 64 [heard: 30 cross 30 cross 60].

[00:37:11] The instructor points to the diagram: because there are three input channels, each 3 x 3 filter has three layers, one for each channel, which is why the slide shows a depth of three. For each filter the result is one feature map (drawn in green), and with 64 filters there are 64 feature maps.

[00:37:29] So the more filters used, the more feature maps are taken from the input. For complex images more filters are used, because the features must be understood better; for simple images fewer filters are needed, because the image is not that complex. How many filters to use is an architecture decision, and it depends on the task.

[00:37:29] The instructor's example: detecting cancer in images, such as skin lesion [heard: skin lesson] classification or breast cancer classification. There the image must be understood very well: which part of the image points to cancer and which part points against it. So many filters are needed, because the feature maps must be studied carefully: nobody knows in advance which part of the image decides whether the person has a malignancy. The amount of features required is large. [00:38:33] If the task is only to tell a cat from a dog, which is a very simple image, that many filters are not needed. With medical images, a lot of filters are used to make the feature maps rich with features from the image.

### The receptive field grows with depth

[00:39:37] The instructor moves to the receptive field slide, which was mentioned earlier. The receptive field grows with network depth; early layers have small receptive fields. As said before, the receptive field is how much of the image each neuron sees. Early layers find local patterns only: vertical edges and horizontal edges. So a small receptive field is right there, because each neuron should look at a very small portion of the image. Deep layers deal with global context. The early layers [heard: ideal layers] have already given spatial coherence and clarity; the deep layers look at the global context, [00:40:38] meaning what surrounds things in the image, for example whether there is something behind the dog. That is why a large receptive field is needed there: each neuron should see a greater part of the image. The amount a neuron sees is its receptive field.

[00:40:38] The diagram on the slide: the input image is 10 x 10. In layer 1, each neuron sees 3 x 3; that is its receptive field. In layer 2, each neuron sees 7 x 7, a bigger portion. [00:41:39] The pattern is that, going layer by layer, the receptive field roughly doubles. In the first layer a neuron looks at a tiny part of the image at a time (3 x 3); in layer 2 it looks at 7 x 7; perhaps in layer 3 it looks at 11 x 11. It grows this way because the higher layers do not need to see such specific portions: the intricate features are already known from the lower layers, and the later layers are more interested in context. So the receptive field grows in the higher layers, by about double per layer. The exact formula comes next.

### The receptive field formula, and three stacked 3 x 3 convolutions

[00:42:42] The slide gives the formula and an example. The formula, as the instructor reads it for this example:

$$RF_L = RF_{L-1} + (K_L - 1) \times S$$

where $RF_L$ is the receptive field at layer $L$, $RF_{L-1}$ the receptive field of the layer before it (the layer that feeds layer $L$), $K_L$ the kernel size at layer $L$, and $S$ the stride (here 1). (In the second example below the slide uses the jump $J$ in place of the stride; see that section.)

[00:42:42] Example: sequential 3 x 3 convolutions with stride 1.

- Layer 1 sees 3, because there is no layer before it: $RF_1 = 3$.
- [00:43:44] Layer 2 takes its input from layer 1, so it starts from 3. The kernel size is 3 (a 3 x 3 convolution) and the stride is 1: $RF_2 = 3 + (3 - 1) \times 1 = 5$.
- Layer 3 takes its input from layer 2, so it starts from 5. The kernel size is still 3: $RF_3 = 5 + (3 - 1) \times 1 = 7$.
- And so on: the receptive field goes 3, 5, 7, 9 as the layers progress [heard: deceptive field].

[00:44:46] This example assumes no pooling layer. With a pooling layer in between, the receptive field grows even faster. That is another advantage of pooling, and one reason a convolution layer is followed by a pooling layer, then another convolution, then another pooling layer: it increases the receptive field.

[00:44:46] The key insight on the slide: stacking small kernels is more efficient than using large kernels while reaching the same receptive field. A large kernel would miss the important features in the lower layers. It is advisable to use small kernels and move through the layers, because the receptive field increases anyway as the layers stack. [00:45:48] The instructor calls this an important formula.

[Q] [00:46:07] A student asks about the claim that stacking small kernels is more efficient. With a large kernel, the network reaches a given receptive field in fewer layers; with stacked small kernels it takes more layers to get there. Is that understanding correct?

[A] [00:46:43] The instructor says it is roughly correct, but the main point is that a large kernel at a very early stage will not capture the intricate features, so important features may be missed. That is why a 9 x 9 [heard: 9 + 9] kernel is not used at the start; instead 3 x 3 kernels are stacked. That gives the growth in receptive field and does not miss the important features in the lower layers. The student says it is clear.

[Q] [00:47:40] A student asks whether the receptive field is being increased by increasing the kernel.

[A] [00:47:46] The instructor says no, the kernel is not increased here. Layer 2 gets its input from layer 1, so the receptive field increases anyway; the calculation on the slide shows this. [00:48:05] The student asks whether every layer uses the same filter. The instructor says that is given in this example (sequential 3 x 3 convolutions with stride 1), but every layer can use a different kernel shape, and then the kernel term changes from 3 to that layer's value. Here the stride is 1 and every kernel is 3 x 3, which is why the term $(3 - 1)$ stays the same.

[Q] [00:48:47] The same student says it is clear that the first 3 comes from layer 1, but asks how the rest works.

[A] [00:48:52] The instructor explains the two 3s in $RF_2 = 3 + (3 - 1) \times 1$. The first 3 is the receptive field of layer 1, $RF_1 = 3$. The second 3 is the kernel size at layer $L$. So in $RF_3$ the starting value is 5, because the receptive field of layer 2 has already been calculated, and that goes into layer 3. The first value changes from layer to layer; the kernel term does not change because the same kernel is used. [00:49:51] If a different kernel is used, that value changes too.

### Second example: a pooling layer in the stack

[00:49:51] The next example on the slide includes a pooling layer. The kernel sizes of the four layers are 3, 2, 3, 3 and the strides are 1, 2, 1, 1 (a 3 x 3 convolution, a 2 x 2 pooling layer with stride 2, then two 3 x 3 convolutions). The slide also tracks the jump $J$, which starts at 1. The receptive field of the first layer is 3, with no doubt, because there is no layer before it. For the second layer (the pooling layer) it is $3 + (2 - 1) \times 1 = 4$ [the instructor reads it as "3 + 1 into one"].

[00:50:56] Because of the pooling layer, the receptive field now increases by 4 per layer, where before it increased by 2 with no pooling.

(The instructor does not read out every intermediate value. Applying the standard form of the formula, $RF_L = RF_{L-1} + (K_L - 1) \times J_{L-1}$ with jump $J_L = J_{L-1} \times S_L$, the steps are: layer 1, $RF = 3$, $J = 1$; layer 2 (pool), $RF = 3 + 1 \times 1 = 4$, $J = 1 \times 2 = 2$; layer 3, $RF = 4 + 2 \times 2 = 8$, $J = 2$; layer 4, $RF = 8 + 2 \times 2 = 12$. This matches the increase of 4 per layer and the final value of 12 the instructor gives.)

[00:51:44] The slide then asks: remove the pooling layer; what is the receptive field after three convolutions? With no pooling it is like the previous problem, layer 1, layer 2, layer 3: 3, 5, 7.

[00:52:22] So without the pooling layer, the receptive field after three convolutions is only 7; with the pooling layer it grows to 12. That is another reason pooling layers are used: to increase the receptive field. In practice, a convolution is followed by a pooling layer, then another convolution and another pooling layer. How many pooling layers to use depends on how much of the image each neuron should see, that is, how far the receptive field should grow.

### Moving to the numerical problems

[00:52:22] The instructor returns to the problems. [00:53:39] The file cannot be shown from where it is, so the instructor starts to download it. The part ends here, while the file is being downloaded; part 4 opens with the first problem on the feature map formula.
