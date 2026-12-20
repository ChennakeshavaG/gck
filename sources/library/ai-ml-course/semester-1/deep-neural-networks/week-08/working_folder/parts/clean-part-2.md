## Part 2 of 7 (00:18:52 to 00:36:44)

This part sits inside set A problem 1 of the CNN numericals (the feature map size for a 224 x 224 x 3 input, 64 filters of 7 x 7, stride 2), which the instructor pauses to lay the groundwork for. The instructor draws by hand what stride 1 and stride 2 mean, then what padding is, and answers several student questions on why padding is needed and how much to add. The instructor then introduces the receptive field, goes to the convolution slides in the CNN deck to show two filters (a vertical and a horizontal edge detector), and explains the slide where a 32 x 32 x 3 input and 64 filters of 3 x 3 give 30 x 30 x 64 feature maps, with a student question on how the three RGB channels are handled. The CNN deck and the numericals file are not among the week's files, so slides are named by what they show.

### Stride: how far the kernel moves (hand drawing)

[00:18:52] Still on set A problem 1, the instructor stops to explain stride and padding with a drawing. The drawing is a 5 x 5 input [heard: five plus five] and a 3 x 3 filter.

[00:19:51] The instructor shades the 3 x 3 portion of the image where the kernel sits at the start. With stride equal to 1, at the next step the kernel moves one pixel to the right, and at the step after that one more pixel to the right. With stride equal to 2, the kernel does not move to the next position one pixel over: it starts two pixels over, so the pixels in between are skipped as a starting position. The kernel is jumping, not looking at every pixel position.

[00:20:54] This works because convolutional neural networks rely on spatial coherence. Neighbouring pixels have the same features, so even if some pixels are skipped and the kernel moves to the next pixel in line, the feature map it produces is not much different. That is why a stride larger than 1 can be used. With stride 2 the kernel moves two steps each time: from its first position it moves two steps to the next.

[Q] [00:21:39] A student asks whether, when the kernel goes down vertically, it moves one step.

[A] [00:21:47] The instructor says yes, vertically too. (The answer is short; the instructor seems to agree with the student without spelling out that the vertical step equals the stride.) [unclear: whether the instructor meant the vertical step is always 1, or the same as the horizontal stride]

### Padding (hand drawing)

[00:21:52] For padding the instructor draws a 4 x 4 input [heard: 4 + 4]. First the convolution with padding equal to 0. Then, with padding equal to 1, a border of pixels around the image is marked as zero. That is padding: the edges of the image are surrounded by pixels set to zero.

[00:22:19] Padding is needed when the image is not a perfect square, or when the kernel leaves some pixels over at the edge. Real images are not always square, so padding is used: some pixels are added around the image and set to zero.

[00:22:19] The instructor then names the two types: P equal to 1 is called valid padding [heard: Betty], and the other type, same padding, is P equal to 0, where the kernel uses all the pixels of the image as they are. (This is the reverse of the usual names: valid padding normally means no padding, P = 0, and same padding means adding enough zeros that the output keeps the input's size. The later problems in the class should settle which way the instructor uses the terms.)

[00:23:19] When padding is used, the outer edges of the image are marked as zeros, layer by layer around the outside. This is particularly useful when the dimension of the kernel does not fit the dimension of the image exactly [heard: does not match exactly with the dimension of the kernel].

[Q] [00:24:04] A student asks whether this means that if a padded pixel would have been a one, it is taken as a zero.

[A] [00:24:14] The instructor says yes: the padded pixels are only there to pad the image, so they are set to zero.

[Q] [00:24:23] The same student asks why this is done.

[A] [00:24:26] The instructor explains with the drawing. Suppose the image has one dimension and the kernel another. In the drawn example the kernel covers every pixel exactly. But sometimes the kernel does not cover all the pixels, and some are left over. The operation is very regular: the kernel is laid over one portion of the image, then moved one step at a time across and then down, down-sampling the image into a smaller size, because each placement of the 3 x 3 filter gives one value. Moving across gives one value per placement; moving one step down vertically gives one value per placement again. When the image fits the kernel and stride exactly (the instructor calls this a symmetrical image) no problem arises. When it does not fit, there are leftover pixels, and those leftovers are handled with padding [heard: adding].

[Q] [00:26:35] Another student says they follow the general idea, but asks: if the input image's dimensions do not fit, and the filter is small enough and the stride is 1, then padding would not be needed, would it?

[A] [00:27:00] The instructor says that with a very small filter there are many more parameters to learn [unclear: the instructor says parameters; the point is that a small filter gives many more output values, so the image is not reduced as much]. A small filter gives more values, so the down-sampling is not what is wanted, and the process slows down. The whole purpose of a CNN is to reduce the number of parameters the model learns during training. Using a very small filter just to cover every pixel of the input makes the network slow, because the number of parameters goes up. The student's idea is correct in itself, but it would not reduce the number of parameters as much as intended.

[Q] [00:27:58] The same student checks how padding works: say the filter moves left to right, the image does not fit, the filter is 5 pixels wide, and at the end only 2 pixels are left. Then the extra 3 are padded so that the filter can go on.

[A] [00:28:28] The instructor says that is the basic idea and the reason for padding. But padding cannot be added in one direction only, or just for the last three pixels. It has to be done all round the image, on every side. The student has understood it correctly apart from that.

[Q] [00:29:15] Another student asks whether padding is always just the last row and column, or whether two rows can be added if needed.

[A] [00:29:21] The instructor says two rows and columns can be added too, but then the padding is 2. Just as the stride can be 1, 2 or 3, the amount of padding P can be changed to what is needed.

[Q] [00:29:39] The student adds: so if the image fits worse and the filter is bigger, the padding has to be increased?

[A] [00:29:48] The instructor says yes, it can be increased to two or more.

### The receptive field

[00:29:52] The instructor says padding and stride are one important concept in CNNs; another is the receptive field. The basics are being covered first so that the problems make sense afterwards. The receptive field is how much of the image, which portion of it, a neuron is looking at.

[00:30:53] The instructor goes to the receptive field part of the CNN deck, which shows it with a good diagram, and first passes through the convolution slides on the way.

### Two filters for two tasks (convolution slide)

[00:31:38] On screen is the slide on the convolution operation done earlier. With a vertical edge detector the kernel is -1 -1 -1, 0 0 0, 1 1 1, that is

```text
-1  -1  -1
 0   0   0
 1   1   1
```

[heard: minus 1 minus 1 minus 1000111]. (Read row by row like this, the kernel changes from top to bottom, which is the usual horizontal edge kernel; the slide may show it in columns. The instructor calls it the vertical edge detector.) The slide uses two filters: filter 1 does vertical edge detection and filter 2 does horizontal edge detection. The two filters are different because they do two different tasks.

[00:32:36] So the filter changes depending on its purpose. In the numerical shown earlier the instructor used only one filter to give the idea, but in practice different filters are used to do different kinds of work.

[Q] [00:32:53] A student asks whether these filters are applied one after another.

[A] [00:33:02] The instructor moves on to the next slide, which answers it: each filter gives its own feature map, and the maps are stacked.

### 64 filters give 64 feature maps (feature map slide)

[00:33:02] The slide shows an input of size 32 x 32 x 3 [heard: 32 plus 32 plus 32] with 64 filters of 3 x 3 each. A feature map is the result of a convolution: the matrix obtained after the convolution operation. Each filter gives one output from the input image, as in the multi-channel case shown earlier, so 64 filters give 64 feature maps, stacked one after another.

[00:34:04] The dimension changes from 32 x 32 x 3 to 30 x 30 x 64. The x 3 comes from the three RGB channels, and the x 64 from the 64 filters. How 32 becomes 30 follows from a formula the class will look at shortly. (With a 3 x 3 filter, stride 1 and no padding, (32 - 3)/1 + 1 = 30.) The idea is that each 3 x 3 filter gives one output, as in the animation shown earlier, so 64 filters give 64 feature maps, and each feature map is the result of one convolution.

[Q] [00:34:50] A student asks whether the input also has three layers.

[A] [00:34:58] The instructor says the three comes from the RGB channels.

[Q] [00:35:04] The student asks whether these channels are stacked one over the other.

[A] [00:35:17] The instructor goes back to the multi-channel convolution example worked earlier. That calculation was done with one channel, so one filter was used. In multi-channel convolution there is one kernel for the first channel and another kernel for the second channel; with three input channels there are three kernels, and the operation is done separately on each channel.

[Q] [00:36:15] The student asks: there are three channels but one image, so the image is the three channels combined?

[A] [00:36:21] The instructor says yes. The image is 4 x 4 in the earlier example and 32 x 32 in the slide's example; that is the image dimension. The x 3 comes from the channels, and the x 64 from the number of filters used.

[Q] [00:36:38] The student says that each channel then filters one of the three RGB colours separately.

[A] [00:36:38] The instructor says yes, and from each of the three channels... (the part ends here, mid-sentence; the answer continues at the start of part 3).
