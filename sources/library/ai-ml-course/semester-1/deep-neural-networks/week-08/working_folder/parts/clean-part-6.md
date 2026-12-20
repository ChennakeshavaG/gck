## Part 6 of 7 (01:33:21 to 01:52:53)

The instructor keeps walking through the CNN slides (the formula cheat sheet material). This part finishes dilated convolution: how it differs from strided convolution, the formula for the effective kernel size with a worked example for dilation 2 and 4, and a conceptual exam question on when to choose it. It then covers convolution over multi-channel inputs and its formula, how resolution, channels and memory change with depth, and a full parameter count for a small 10-class CNN (the slide the instructor calls slide number 100), with a board example of counting a flatten and fully connected layer. It ends with average pooling against max pooling, the 1 x 1 convolution as a bottleneck, a quick pass over ReLU, fully connected, softmax, and the per-layer parameter formula K x K x C_in plus bias, times C_out. One student question.

### Strided convolution against dilated convolution

[01:33:21] On a slide comparing the two, the instructor sums up the difference. Strided convolution is used in classification; dilated convolution can be used in segmentation. The important point is that dilated convolution has no downsampling and no loss of resolution. Its one drawback is that some fine-grained features may be lost.

[01:33:59] Both are alternatives to pooling.

### Effective kernel size under dilation

[01:33:59] The instructor calls the next formula very important. For a 3 x 3 kernel [heard: cart] with dilation rate r, the effective kernel size is

k_eff = k + (k - 1)(r - 1)

where k is the kernel size and r is the amount of dilation.

- With r = 2: k_eff = 3 + (3 - 1)(2 - 1) = 3 + 2 x 1 = 5.
- With r = 4: k_eff = 3 + (3 - 1)(4 - 1) = 3 + 2 x 3 = 9. (The captions are garbled through this arithmetic; the result read out is 9.)

[01:35:00] So dilation changes the effective size of the kernel from 3 to 5, and from 3 to 9. The receptive field grows even without padding [heard: pudding]. Only the spacing between the kernel's taps changes. The class must remember the formula k + (k - 1)(r - 1), where r is the dilation and k is the kernel size [heard: number of kana].

### A conceptual exam question: strided or dilated

[01:35:49] The instructor gives one theoretical, conceptual question. Every pixel of a road scene must be labelled, but each pixel needs wide [heard: white] context. Which should be chosen, strided or dilated convolution [heard: dilated or dilated]? The answer is dilated, because it gives a large receptive field without losing resolution. Likewise, if a question asks how to replace the pooling layer without compromising resolution and without adding parameters, the answer is dilated convolution [heard: dilated composition].

### Convolution with multi-channel inputs

[01:36:37] The instructor says the class can now answer the slide's questions: how convolution works with multi-channel inputs, how multi-channel inputs arise, and how many parameters are needed. These were part of the problems already worked. The slide gives a formula; doing the calculation step by step or putting numbers straight into the formula gives the same result.

[01:37:25] Reading the formula: i and j are the indices of the output position; m and n run over the rows and columns of the kernel (the instructor calls them the total number of rows and columns); c is the channel; b is the bias; I is the input and K is the kernel or filter. The dot means element-wise multiplication, followed by a sum, and the sum is also taken across channels: for three channels the multiply-and-add happens three times and the three results are added. Written out:

Y(i, j) = sum over c of sum over m of sum over n of I(i + m, j + n, c) x K(m, n, c) + b

The class did exactly this earlier, step by step rather than with the formula.

[01:38:26] There is a problem on this slide, which the class already did: channel 1, channel 2 (and channel 3), with kernel slices K1, K2 (and K3). Channel 1 gives one value, channel 2 gives one value, channel 3 gives one value, and together they give the output at position (0, 0). Doing this for all four positions gives the full output map.

[01:38:59] So each input channel is convolved with its own kernel slice, the results are summed, and one bias is added.

### Resolution, channels and memory through the network

[01:38:59] Early layers have high resolution and few channels; deep layers have low resolution and many channels. The class saw that the number of channels doubled after each convolution layer while the spatial dimension was reduced [heard: released].

[01:39:39] If the dimension is reduced, the resolution automatically falls. So early [heard: idle] layers have high resolution, and later, deeper layers have lower resolution.

[01:40:07] Channels increase with depth [heard: Shannon increase with debt]; the class saw them doubling. The memory needed depends on the height, width and number of channels: memory is proportional to H x W x C. High-resolution images with many channels need more memory, because there are more values to compute for more channels. Height and width set the resolution, so higher resolution and greater depth both need more memory.

### Total parameter count for a small CNN (slide 100)

[01:40:07] The instructor calls this slide, slide number 100, very important, because it counts the total number of parameters the network learns for a given architecture. The architecture:

- Input: 32 x 32 x 3.
- Convolution: 16 filters of 5 x 5, no padding, stride 1.
- Max pool 2 x 2, stride 2.
- Convolution: 32 filters of 3 x 3, padding 1, stride 1.
- Max pool (2 x 2, stride 2).
- Flatten.
- Fully connected layer to 10 classes.

So it is a 10-class classification problem, and the question is how many parameters the network must learn.

[01:42:14] The slide gives each layer's input shape, output shape and parameter count:

- Conv 1: output 28 x 28 x 16. The 28 comes from the output size formula (n + 2p - k)/s + 1 = (32 + 0 - 5)/1 + 1 = 28, and there are 16 filters. Parameters: (75 + 1) x 16, where 75 = 5 x 5 x 3 and the 1 is the bias. (This is 1,216; the instructor says only that doing the calculation gives the number on the slide.)
- Max pool 1: output 14 x 14 x 16. Pooling learns no parameters, because it has nothing learnable, so its parameter count is 0.
- Conv 2: output 14 x 14 x 32. The instructor says this preserves the spatial dimension but increases the number of channels (the captions attribute this to pooling, but it is the 3 x 3 convolution with padding 1 that keeps 14 x 14 and raises the channels to 32).

[01:43:14] Conv 2 parameters: (144 + 1) x 32, where 144 = 3 x 3 x 16, the 1 is the bias, and the product is taken over the 32 filters. (This is 4,640.)

- Max pool 2: output 7 x 7 x 32, no parameters.
- Flatten: no parameters either. The flatten layer learns nothing; it only lays the values out as a 1 x n array. 7 x 7 x 32 = 1,568, so the flatten layer has 1,568 values.
- Fully connected: as before, 1,568 x 10 weights, plus 10, because each of the 10 outputs has one bias. This is the same as the parameter count of a multilayer perceptron. (This is 15,690.)

Adding these together gives the total number of parameters. (The total is not read out; 1,216 + 0 + 4,640 + 0 + 0 + 15,690 = 21,546.)

[Q] [01:44:15] A student asks what FC is.
[A] It is the fully connected layer.

[01:44:23] The fully connected layer takes its input from the flatten layer, because the flatten layer holds the final feature maps produced after the last max pool, laid out as an array.

### Board example: flatten and fully connected

[01:44:49] The instructor draws an example. Suppose the final feature map, after valid convolution and pooling, is 3 x 3 x 7 (7 feature maps). It must be flattened into one array: 3 x 3 x 7 = 63 positions. That is the flattening. The 63 values then pass through a fully connected layer with 10 outputs, for a 10-class classification.

[01:45:50] The instructor first writes the fully connected parameter count as 63 x 10 + 63 = 630 + 63, saying each input has a bias.

[01:46:29] Then the instructor corrects this: the second term is 10, not 63, because there is one bias per output. So the count is 63 x 10 + 10 = 630 + 10 = 640. This is the same calculation as the fully connected layer on slide 100.

[01:47:00] That is how the total number of parameters is counted: the sizes come from the output size formula, and the plus one in each convolution count comes from the bias.

[01:47:27] The class must remember the parameter formula with C_in and C_out (see the end of this part).

### Average pooling against max pooling

[01:47:27] On the pooling slide, the instructor works the blue cell for average pooling: (2 + 4 + 6 + 6)/4, read out as 22/4 = 4.5. (The four values as read sum to 18, and 18/4 = 4.5, so "22" is a slip or a mis-hearing.) Max pooling gives 6 for this cell; average pooling gives 4.5.

[01:48:15] A student remarks that it is just averaging, and the instructor agrees.

### The 1 x 1 convolution: a bottleneck

[01:48:17] A 1 x 1 convolution is a fully connected layer across channels, applied independently at every pixel [heard: fixed cell]. To mix channels at every single pixel, a 1 x 1 filter is used.

[01:48:50] It preserves the spatial dimension while reducing the number of channels, the width of the network. The instructor links it to the later part of a network: downsampling was done with filters other than 1 x 1, such as 3 x 3 or 5 x 5, and in the later stages, after the features are learned, the network has to move back towards the original image (upsampling), where only a reduction in the number of channels is needed. [unclear: the instructor says 1 x 1 is used "when we are more interested in upsampling"; the link between upsampling and 1 x 1 convolution is loose as spoken.]

[01:49:51] Using 3 x 3 or 5 x 5 convolutions just to cut channels would be wasteful; 1 x 1 filters do it far more cheaply. This channel reduction is used in the Inception network and ResNet [heard: inception and net and release net] architectures. The 1 x 1 filter used this way is called the bottleneck [heard: bottle leak]. It reduces the number of parameters.

[01:50:41] In the slide's example, with 256 input channels the parameter count is large; with the 1 x 1 convolution first it falls by a factor of about 12. (The exact numbers on the slide are not read out.) The instructor says these problems are in both the slides and the animations, showing how the reduction happens.

### Quick pass: ReLU, fully connected layer, softmax

[01:51:10] ReLU: the class already saw it, max(0, z).

Fully connected layer: already seen; its parameter count is n_in x n_out + n_out [heard: North into North plus North]. This was done in the problems and in the animation.

Softmax: softmax(z_i) = e^(z_i) / sum over j = 1 to K of e^(z_j). Its derivative was also covered; the instructor describes it as having the form sigmoid x (1 - sigmoid) [unclear: presumably the diagonal term s_i(1 - s_i) of the softmax derivative].

### Parameter formula per layer

[01:52:13] The typical layout is known: convolution, pooling, convolution, pooling, then fully connected, then output. The formula to remember for the parameters each layer learns, given its input and output channels, is

parameters = (K x K x C_in + 1) x C_out

that is, K x K x C_in weights plus one bias, for each of the C_out filters.

[01:52:53] This formula is important, and the slides have new examples of it. A pooling layer has zero parameters, which the class must remember. Flatten has no parameters either, but the fully connected layer has parameters. (The part ends here; the next turn, on skip connections, begins part 7.)
