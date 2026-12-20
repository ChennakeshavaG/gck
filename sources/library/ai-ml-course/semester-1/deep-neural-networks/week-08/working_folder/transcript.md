# Transcript: Deep Neural Networks, week 8

Lecture held 2026-12-20, about 00:00:23 to 02:07:02. The class continues convolutional neural networks (module 6) numerically: the convolution and pooling animations, stride, padding, the receptive field, the output-size and parameter-count formulas, a run of exam-style numerical problems, dilated (atrous) convolution, multi-channel convolution, 1 x 1 convolution, a full parameter count for a small CNN, residual connections, well-known architectures and transfer learning. Made readable from `../transcript.vtt` in seven parts, each cleaned by its own agent, and joined in order. The parts were cleaned before the course files arrived, so slides and problems are described by what they show; the files are typed out in `slides.md` and `materials.md`. Marks: `[Q]` / `[A]` a student question and its answer, `[Instructor asks]` / `[Class]` a question put to the class, `[heard: ...]` a corrected mis-hearing, `[unclear: ...]` a best guess. People are not named, and the instructor is not given a pronoun.

## Part 1 of 7 (00:00:23 to 00:18:04)

This part opens week 8, which finishes convolutional neural networks (CNNs) through numerical problems. The instructor says how the session will run and what has been posted on the course site for the exam: a formula cheat sheet, animations of the slide numericals, and two problem sets (set A and set B). The instructor then plays an animation of one convolution on a single-channel 6 x 6 input with a 3 x 3 filter and stride 1, followed by ReLU and 2 x 2 max pooling, answers a question on where the filter values come from, and plays a second animation of a convolution over two channels with one kernel per channel and a bias. The part ends as the first problem of the problem set begins: the feature map size for a 224 x 224 x 3 input with 64 filters of size 7 x 7 and stride 2. The screen check at the start is left out. None of the files shown on screen were shared, so they are described from what is said.

### How the session will run

[00:00:49] The instructor wants to finish CNNs in this session. It is a very large topic, started in the last class (week 7). To be able to finish the syllabus, the class will do it numerically, which is what matters for the exam, rather than going into too much theory. The instructor will go through the slides quickly and give reference problems to work on; doing those reference problems is enough to be ready for the exam. Along the way the instructor will point out where to concentrate and which particular problems matter for the exam.

[00:00:49] The CNN architecture extends to several other architectures used in transfer learning, such as LeNet [heard: alienate] and AlexNet [heard: Alexnate]. That much detail is not needed for the exam, the instructor says, but an overview will be given, and the class should go through those slides anyway.

### Course notes

- [00:01:50] The instructor has uploaded several files under the shared "lecture 7 and 8" topic on the course site.
- [00:01:50] One is a cheat sheet with all the formulas to remember, since the exam is closed book: how to calculate the receptive field, and how to calculate the next layer's dimensions from the padding and the strides. The class should go through it well and keep it handy while solving problems.
- [00:02:54] The numericals in the slides have been made into animations that show step by step how each calculation happens, for quick reference. The calculations in the animations match the formulas in the cheat sheet.
- [00:02:54] There are several problems in set A and set B (the CNN numerical problems file, already uploaded). The class will solve some of them, the ones that matter most for the exam.
- [00:16:00] The instructor stresses that questions of this kind will come in the exam, and that marks can be expected from what is discussed on CNNs today, so the class should be extra careful with these problems.

### Animation: single-channel convolution, 6 x 6 input, 3 x 3 filter, stride 1

[00:03:54] The concepts are documented with animations, and the instructor starts with the one on how the convolution operation happens. On screen is a 6 x 6 input: the input layer. Only one channel is considered, which is why it is written 6 x 6. With several channels, for example all three of RGB, it would have to be multiplied by three (6 x 6 x 3). Multi-channel convolution comes later; for now there is a single channel and one filter of size 3 x 3.

[00:04:57] With stride 1 the filter moves one step at a time. The stride says how far the filter moves across the input image each time. The instructor gives an analogy: the convolution kernel is like a magnifying glass over the input. Looking at one portion through it, that portion seems enlarged; as the glass moves, the next portion looks bigger. If instead one jumps, not looking at every portion of the image but moving two steps at a time, that jump is the stride. Here the stride is 1, so the 3 x 3 kernel moves one position at a time.

[00:05:58] The instructor plays the animation. Each output value is an element-wise multiplication of the filter with the 3 x 3 patch of input under it, summed. The first terms read out are of the form (-1)(1) + (0)(1) + (0)(-1), and so on through the patch [unclear: the full filter values are not read out in one place; the products read out include -1, 1 and -1 as filter entries]. The kernel produces output position (0,0), then (0,1), (0,2), then the next row (1,1), (1,2) and so on, moving to the right and then down.

[00:07:00] The result of this element-wise operation of the 6 x 6 input with the 3 x 3 filter is a 4 x 4 convolution output (6 - 3 + 1 = 4 in each direction).

### Animation: ReLU on the convolution output

[00:07:00] Once the 4 x 4 convolution output is there, ReLU is easy: every negative value becomes zero and every positive value passes as it is. Going through the 4 x 4 output row by row as read out:

- Row 1: all four values are negative or zero (values such as -1 and 0), so all become 0.
- Row 2: the first three values (-1, -1, -2) become 0; the last value, 1, passes as it is.
- Row 3: the first three values are 0; the fourth is 1.
- Row 4: the values -1, 0 and -4 become 0, and 3 passes as it is.

[00:08:01] That is the ReLU operation: it takes max(0, z). When z is negative it passes 0; when z is greater than 0 it passes z.

### Animation: 2 x 2 max pooling

[00:08:01] Next comes max pooling. On the highlighted 2 x 2 block of the ReLU output there are four elements, 0, 1, 0, 3, and the maximum, 3, is taken. That is why it is called max pooling. Taking the four 2 x 2 blocks in turn:

- first block 0, 0, 0, 0: max 0;
- next block 0, 0, 0, 1: max 1;
- next block all zeros: max 0;
- last block 0, 1, 0, 3: max 3.

[00:09:04] So the 6 x 6 input goes through these steps with the 3 x 3 filter: convolution to 4 x 4, ReLU to 4 x 4, max pooling to 2 x 2 (values 0, 1, 0, 3).

### One convolution value worked through

[00:09:04] The instructor pauses the animation to repeat how the filter works. The patch values read out as 0 0 0 0 1 0 1 0 [unclear: one value missing from the nine] are multiplied element-wise with the filter to give the third element of the first output row, because with stride 1 the filter has moved one step to the right twice.

[00:10:06] The products are 0 x (-1), 0 x (-1), 0 x (-1), which are added; then 0 x (-1), 0 x 1, 1 x (-1); and so on. This is how each element is calculated.

[00:11:58] Since the first row of the patch is all zeros, multiplying by -1 or 1 gives 0, so 0 comes from the first row. The second row gives -1: 0 x (-1) + 0 x 1 + 1 x (-1) = -1. Adding the rows together, a -1 and a 1 cancel out and the remaining row gives 0 [unclear: which rows give the -1 and the 1 that cancel], so the resulting value is -1, which is marked in red [heard: rate] on screen. A student confirms the calculation is understood.

### Where the filter values come from

[Q] [00:10:30] A student asks about the values inside the filter: can they be chosen freely, and how is the filter chosen?

[A] [00:10:48] The instructor says that in the exam the filter will be given. The filter changes depending on the job. If the 6 x 6 is an image, a horizontal filter can be used to find the horizontal edges of the image and a vertical filter to find the vertical edges. So the filter may change for the technical reason of what is to be detected. For this example the filter is as shown, but for numerical problems the filter will be given.

### Average pooling

[00:12:35] After convolution, ReLU converts each value to max(0, z), and max pooling takes the maximum of each block. If this were average pooling, the average of the four values would be taken instead of their maximum.

### Animation: multi-channel convolution

[00:12:35] The next animation shows a convolution with two channels. Suppose one is the red channel and the other the green channel. There are two kernels: a kernel for channel 1 and a kernel for channel 2.

[00:13:37] In the convolution, the first kernel works on channel 1 and the second kernel on channel 2. The results are summed, so the output feature map has one channel. On screen the channel 1 sum, the channel 2 sum and a bias of 1 are added to give each output value: each channel uses its own kernel, the results add up, and one bias is added. With three input channels there would be three kernels (the instructor says "3 filters"), one per channel. (The instructor also says this "will give the total number of output channels"; in the animation the per-channel results are summed into one output channel, so the number of output channels comes from the number of such filters, not from the number of input channels.)

[00:14:39] This is also how the total number of parameters is found: count the parameters of the kernels over all the channels, then add 1 for the bias. The convolution operation itself is the same as before; the only difference is that each input channel has its own kernel. If asked for the total number of parameters, find the number of parameters for each channel's kernel, add them together, and add one for the bias. The instructor then moves on to output size and parameters.

[Q] [00:15:39] A student asks whether, in the multi-channel case, ReLU and max pooling come again as well.

[A] [00:15:46] The instructor says yes, they obviously come; this animation is only to show how the multi-channel convolution works, and in any case the same rules apply. In the exam the architecture will be given: at what point there is a convolution, at what point pooling, then convolution again, then pooling again. There is no need to worry about that.

### First numerical problem: feature map size, 224 x 224 x 3 input, 64 filters of 7 x 7, stride 2

[00:15:56] The instructor moves to the CNN numerical problems, starting with a few basic ones that follow the slides.

[00:17:00] The first problem is on feature map size [unclear: the problem's set and number are not said; it is the first problem shown]. The input is 224 x 224 x 3: a 224 x 224 image with three channels (the instructor says "three filters"; the x 3 is the three colour channels). The convolution layer has 64 filters, each of size 7 x 7 (the kernel size), with stride 2.

[00:18:04] As said before, with stride 1 the filter skips no pixel and moves continuously, one step at a time. The part ends here, as the instructor begins to show what a larger stride does; part 2 continues with stride and padding.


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


## Part 4 of 7 (00:53:56 to 01:11:27)

The instructor downloads the CNN numerical problems file and works through the first problems on screen: the output size of one convolution layer and its total activations and receptive field (the feature map basic problem), how sizes change through a sequence of convolution and pooling layers, the receptive field of a stack of stride 1 layers, the receptive field with pooling, the parameter count of a convolution layer against a fully connected layer, and the start of a total parameter count across layers. The problems file was not shared, so the problems are named by what they ask. A student question on whether the exam will have numericals like these falls just after this part ends.

### Opening the problems file

[00:53:56] The file is somewhere on the instructor's machine; the instructor downloads it again to show it on screen.

### Problem 1: feature map basics (output size, activations, receptive field)

[00:54:20] The instructor shows the first problem, called the feature map basic problem, and the formula used for it:

    O = (N + 2P - K) / S + 1

N is the input dimension, P the padding, K the kernel size and S the stride [heard: "North", "paddy", "South"]. The problem gives an input of 224 x 224 x 3, 64 filters of size 7 x 7, stride 2 and padding 3. So N = 224, K = 7, P = 3, S = 2, and the number of filters is 64.

[00:55:22] Putting in the values: (224 + 2 x 3 - 7) / 2 = 223 / 2 = 111.5. The floor of this is taken, giving 111, and then 1 is added, which the instructor says is because of the bias. So the result is 112. The 224 x 224 x 3 input becomes 112 x 112 after this convolution. The depth depends on how many filters are used; with 64 filters the output is 112 x 112 x 64.

[Q] [00:56:16] A student asks what the 112 is.

[A] [00:56:24] It is the size after doing the convolution, obtained from the formula. The student checks that this is for the first layer; the instructor confirms it is after the first convolution. The formula to remember is O = (N + 2P - K) / S + 1. N is the input 224, P is the padding 3, K is the kernel size 7 (7 x 7), S is the stride 2, all given in the problem. The instructor says the formula should really show a floor: 111.5 becomes 111, and then 1 is added (again said to be because of the bias), giving 112. The instructor asks the class to check the calculation themselves. 112 is the height and width, and since the question gives 64 filters, the depth is 64.

[00:57:52] Total activations: 112 x 112 x 64 = 802,816, about 8,00,000 as the instructor says it (eight lakh). This simple product tells how many neurons are activated at this stage.

[00:57:52] Receptive field: this is the first layer, so each neuron sees just the 7 x 7 kernel, and the receptive field is 7 x 7. How the receptive field changes from layer to layer comes in another problem. In this problem there is only one layer, using a 7 x 7 kernel, so the receptive field is 7 x 7. The instructor adds that the receptive field grows by K - 1 with each layer.

[Q] [00:59:13] A student asks whether total activations means the number of neurons in layer 1.

[A] [00:59:23] It is the total number of neurons being activated. The instructor reminds the class that ReLU is applied after these activations: for this many neurons, ReLU is applied to cap the values [unclear: "between 0 and Z"; ReLU gives max(0, z), so negatives become 0 and positive values pass through]. The student agrees.

### Problem 2: how sizes change through sequential layers

[00:59:57] The next problem traces the shape through a sequence of layers. The input is 32 x 32 x 3 [heard: "32 cross 32 cross 32"; the later steps fit 3 channels]. Then a convolution with 32 filters of 3 x 3, stride 1 and padding 1, written on screen as "S1 P1". Then a 2 x 2 max pool. Then a convolution with 64 filters of 3 x 3, and so on: a series of steps to follow.

[01:00:59] Working through it with the same formula as before:

1. Input: 32 x 32 x 3.
2. Convolution, 32 filters of 3 x 3, S = 1, P = 1: (32 + 2 x 1 - 3) / 1 + 1 = 32, so the output is 32 x 32 x 32. The depth is 32 because there are 32 filters; the height and width stay 32 because the padding is 1, so the shape is preserved [heard: "blizzard"].
3. 2 x 2 max pool: 16 x 16 x 32. Pooling does not change the depth, because the number of channels does not change.
4. Convolution, 64 filters of 3 x 3, padding 1: 16 x 16 x 64. The height and width are kept and the number of filters doubles.
5. Pooling again: 8 x 8 x 64. The number of filters is kept and the height and width halve.
6. Convolution with padding 1 and 128 filters: the 8 x 8 shape is preserved and the number of filters doubles again, 8 x 8 x 128.

[01:01:56] (At one point the instructor says that after pooling the dimensions are not lost but the number of filters doubles. The steps on screen show the reverse: pooling halves the height and width and keeps the depth, and the padded convolution keeps the height and width and doubles the depth.) All six steps use the same formula.

[Q] [01:03:08] A student asks what formula makes the depth double, from 32 to 64.

[A] [01:03:16] The instructor checks the student has followed the first formula, (N + 2P - K) / S + 1. The student says yes: there were 32 filters, so the last depth was 32. The instructor points to the pooling formula on screen and asks the class to download the file and check it; pooling divides the size by two. In summary [the instructor says "pooling after a convolution" here, but means the convolution]: a convolution with padding 1 keeps the same height and width, and the number of channels doubles because the number of filters doubles. Pooling reduces the size by half and keeps the number of filters. Convolution increases the number of filters. That is the basic idea behind the problem. (The depth after a convolution is simply the number of filters in that layer.)

### Problem 3: receptive field of stacked stride 1 layers

[01:04:16] This problem is on the receptive field. The rule to remember, even if the full formula is forgotten: when all strides are 1, the product of the strides is 1, so every layer adds K - 1 to the receptive field. This works only when the stride is 1; otherwise the receptive field changes as the full formula says [the formula is on screen and not read out; the usual form is RF_l = RF_(l-1) + (K_l - 1) x (product of the strides of the earlier layers)].

[01:05:20] The layers, all with stride 1, are 3 x 3, 3 x 3, 3 x 3 and 5 x 5: four layers, the first three 3 x 3 and the fourth 5 x 5. The question asks for the receptive field at the output of layer 4.

- Layer 1 (3 x 3): the receptive field is 3, since this is the layer to start with.
- Layer 2 (3 x 3): 3 + (3 - 1) = 5.
- Layer 3 (3 x 3): 5 + (3 - 1) = 7.
- Layer 4 (5 x 5): 7 + (5 - 1) = 11.

[unclear: the instructor reads one step as "P + 3 - 1 into 5"; the results said are 5, then 7, then 11.]

### Problem 4: receptive field with pooling

[01:06:37] The class saw earlier that pooling makes the receptive field grow, almost doubling it. In this problem the receptive field changes to 10 x 10 from 3 x 3 because of the pooling [unclear: the layer sequence and the steps are on screen and not read out]. The layers here go convolution, pooling, then another convolution, then another, one after the other.

### Problem 5: parameters of a convolution layer against a fully connected layer

[01:07:17] The input is 28 x 28 x 64. A convolution layer has 128 filters, each 5 x 5, with a bias. The problem has two parts: (1) find the total number of convolution parameters; (2) find the parameters of a fully connected layer mapping the same input to 128 outputs, and the reduction ratio.

Part 1. Each filter has 5 x 5 x 64 = 1,600 weights [heard: "5 plus 5 plus 64"], plus 1 for the bias, so 1,601 parameters. For 128 filters:

    1,601 x 128 = 204,928 parameters

[01:08:21] Part 2. The flattened input is 28 x 28 x 64 = 50,176, because the input is 28 x 28 x 64 and all of it is passed in. The fully connected weights are 50,176 x 128, the 128 being the number of outputs (the instructor says "filters"). Adding 128 biases:

    50,176 x 128 + 128 = 6,422,528 + 128 = 6,422,656 parameters

[01:09:24] There is one bias for each of the 128 outputs [the instructor says "for each of the inputs"]. The reduction: with only fully connected layers there would be 6,422,656 parameters, and the convolution brings this down to 204,928 [heard: "2049 to 8"]. The ratio is 6,422,656 / 204,928, about 31.3, so the convolution layer uses about 31 times fewer parameters. The fully connected layer uses all of them.

### Problem 6: total parameters across layers (begun)

[01:10:24] The instructor calls these very simple problems. This one has a convolution with 32 filters of 3 x 3, a convolution with 64 filters of 3 x 3 [unclear: "on 16 cross 16 cross 32", possibly the shape after the first convolution and a pooling], and a dense layer of 128 units on the flattened output. The total is found by counting the parameters of each layer from the first one on and adding them across the layers.

Step 1, convolution 1: each filter is 3 x 3 over 3 channels, so 3 x 3 x 3 weights, plus 1 for the bias, times 32 filters:

    (3 x 3 x 3 + 1) x 32 = 28 x 32 = 896 parameters

[01:11:27] Step 2, convolution 2: the question gives 64 filters, so the count is (3 x 3 x 32 + 1) x 64 [this is 289 x 64 = 18,496; the result is not read out before the part ends].

The part ends here, partway through problem 6, at the convolution 2 step; part 5 opens with a student asking whether the exam will have numericals like these.


## Part 5 of 7 (01:11:47 to 01:32:56)

This part opens with a student question on whether the exam will have numerical problems like these, and the instructor's view that the course spent too long on machine learning topics before reaching CNNs. The instructor then names the two PDFs and the formula cheat sheet to study from, and goes through the formula slides of the animated CNN deck: parameter count, the gradient descent update for a kernel, which problem types matter most for the exam, padding (valid and same, and padding = (k - 1)/2), the output size formula with stride 1 and stride 3, the slide (number 74) that tabulates input and output sizes for LeNet, AlexNet and ResNet, a worked check that pooling turns 28 into 14, and finally dilated (atrous) convolution: how it widens the receptive field with the same number of parameters, why that helps, where it is used, and its trade-off.

### Course notes

- [01:11:47] Numerical problems like the ones shown in class are expected in the exam; students should go through all of them.
- [01:15:34] Two PDFs are on the course site: a theory PDF of about 199 pages, and a CNN numerical PDF of 45 pages with about 20 problems. The animated slides cover those problems (about 21, with perhaps some extra). Either the animation or the PDF will do, but the CNN numerical PDF is the one to follow.
- [01:16:37] A formula cheat sheet is also uploaded. The instructor asks students to print it and keep it in front of them while working the problems.
- [01:15:09] After the mid-sem the instructor will teach differently, to make things easier.

### Will the exam have problems like these?

[Q] [01:11:47] A student asks whether the exam will also set numerical problems of this kind.

[A] [01:11:55] Yes; that is why the class is doing them. The instructor is showing these problems so the class can see what kind of problems to expect. The formulas are already given: download them, keep them handy, and work through the problems with the slides or the animations.

[01:12:38] The student says it feels complex on first sight, and will make more sense after going through the formulas and the animation.

[01:12:48] The instructor agrees, and explains why. The first part of this course overlaps with the machine learning course: basic classification and regression, which a deep learning course does not need. The instructor has told the course authorities that the first four lectures put too much stress on machine learning; that portion could have been curtailed [heard: carteled] and the time given to CNNs and the other deep learning portions. Classification and regression are covered in the machine learning course anyway. The new material here starts with the multi-layer perceptron and continues with CNNs, and those parts should have had more weight. Because so much time went on classification and regression in the earlier classes [unclear: "IBR classes"], the class is now rushing through CNNs, and jumping straight to problems for the sake of the examination, when each topic deserved more detail. The instructor admits this is not good and is a real limitation the class has to deal with.

[01:14:05] The student agrees that the two courses seemed to be covering the same things.

[Q] [01:15:29] A second student asks whether all these numerical problems are in the PDF or in the presentation slides.

[A] [01:15:34] See the course notes above: both. The 45-page CNN numerical PDF holds the problems, and the animated slides cover the same problems.

[01:16:37] The instructor adds that the problems are not hard. The only thing is to remember the formulas. Without the cheat sheet in front of them, students will be scratching their heads over where each number in a calculation comes from.

### Parameter count and the gradient descent update (formula slides)

[01:17:24] On the formula slide, the number of parameters of a convolution filter is K x K x C_in + 1: the kernel size multiplied by the number of input channels, plus one for the bias term. The gradient descent update for a kernel is the one the class already knows:

K_new = K_old - eta * dL/dK

where eta [heard: meta] is the learning rate and L is the loss.

[Q] [01:18:01] A student asks what is being done in this gradient descent, since K is the size of the filter.

[A] [01:18:06] Here K stands for the kernel (its weights). There is one problem in the set on gradient descent, and these are formulas to remember: how the output is computed, and how the derivatives for the weights and the biases are obtained. These formulas are also on the cheat sheet [heard: "never delays in the cheat sheet"].

### Which problem types matter most for the exam

[01:18:34] A gradient descent problem is less likely to come, but students should still go through it. The instructor sets priorities:

1. First priority: counting the total number of parameters; how pooling changes the dimensions; and the output size formula (n + 2p - k)/s + 1, that is, how the size changes. These are the three or four kinds of problem already discussed in class.
2. Then gradient descent: look at the solved problem and remember the formula.
3. Then the arithmetic of the receptive field, how it grows layer by layer. With stride 1, each layer adds k - 1 to the receptive field of the previous layer: r_l = r_(l-1) + (k - 1).

[01:19:43] The problems on size and parameters discussed in class so far are very important. The gradient descent formula should also be remembered, but students need not stress over it as much.

### Padding: valid, same, and padding = (k - 1)/2

[01:20:03] The next slide gives the same-padding formula: for kernel size k and stride s = 1, padding p = (k - 1)/2. This answers a question a student asked earlier, about how to choose between padding 1 and padding 2: the padding is decided by how much is left over, and from the kernel size and the stride this formula gives the padding needed. (For a 3 x 3 kernel, p = 1; for 5 x 5, p = 2.)

[01:20:03] The instructor recalls valid and same padding. Valid padding means no padding, p = 0. Same padding means padding is added (p = 1, 2, 3 and so on, depending on the kernel) [the instructor says "increasing the pad size"; from the earlier slide and the table that follows, same padding is the padding that keeps the output the same size as the input].

[01:21:11] The slide shows the padded input drawn in green, with all the added border values 0, as explained a few minutes earlier.

### The output size formula, and stride 3

[01:21:11] The output size is

output = (n + 2p - k)/s + 1

where n is the input size, p the padding, k the kernel size and s the stride [heard: strike]. The instructor calls this a very important formula for the exam; the class did two problems with it. (The instructor says here that the + 1 comes from the bias. That is a slip: the + 1 counts the first position of the kernel, before any stride is taken. The + 1 for the bias belongs to the parameter count K x K x C_in + 1.)

[01:21:11] The slide then shows stride 3: the kernel jumps by three each time. The input is marked in four colours, and each coloured region gives one output value, so the result is a 2 x 2 feature map [heard: "2 + 2"]. The same formula gives this size, and the slide shows the calculation, which the instructor has already discussed.

### Slide 74: input and output sizes in real networks

[01:22:38] The instructor asks the class to mark slide number 74 [heard: "Market slide"] as very important for the exam. It is a table of different values of n, k, p and s, the output each gives, and the network where that setting is used:

- 32 to 28: input 32, output 28, as in LeNet [heard: alienate].
- Same padding: the output size does not change.
- 227 to 55: a large reduction of the input dimension, as in AlexNet.
- 224 to 112: as in ResNet.
- 28 to 14 [heard: "Twenty-eight to 40"]: from pooling, which halves the size, as discussed.
- A row where the division does not come out even: 28/3 = 9.33, and the floor is taken, giving 9. The last column is skipped (the kernel does not fit there).

Every output in the table comes from the formula: put in the given n, p, k and s.

[Q] [01:24:31] A student checks the reading: for different values of k, p and s the table gives the output, and where each is used.

[A] [01:24:38] Yes. If someone asks what happens in AlexNet, LeNet or ResNet, the answer is the input dimension, the k, p and s used, and the output they give.

### Worked check: pooling turns 28 into 14

[01:25:09] Earlier a student asked how 28 becomes 14 with pooling. Putting the values in the formula: n = 28, p = 0 (pooling uses no padding), k = 2, s = 2.

(28 + 2 x 0 - 2)/2 + 1 = 26/2 + 1 = 13 + 1 = 14

So an input of 28 gives 14 after pooling. (The instructor first says s = 1, then corrects it to s = 2.)

### Dilated (atrous) convolution

[01:26:17] The instructor introduces dilated convolution as an important concept, sometimes called atrous convolution [heard: atross]. The slide compares a standard convolution with dilated ones.

[01:26:17] In a standard convolution there is no dilation, dilation rate r = 1: the kernel looks at neighbouring pixels in sequence.

[01:27:19] With dilation r = 2, one pixel is skipped between each kernel position, and the receptive field of a 3 x 3 kernel changes from 3 x 3 to 5 x 5. With r = 3 there are two gaps between taps, and the receptive field becomes 7 x 7. The more pixels skipped, the larger the receptive field. (In general, a k x k kernel with rate r covers k + (k - 1)(r - 1) pixels a side: 3, 5, 7 for r = 1, 2, 3.)

[Q] [01:28:13] A student checks: the filter is the same size, but instead of using every pixel it skips one in between and takes the next.

[A] [01:28:23] Yes. The receptive field is larger but the number of parameters is the same. That is the advantage of dilation.

[Q] [01:28:44] A second student says this is to be expected with dilation, given what the class learned before.

[A] [01:28:49] The instructor points to the slide: in the standard case the nine activations marked in red use a 3 x 3 kernel, 9 parameters [heard: "339 parameters"]; in the dilated case the nine marked in blue (the instructor counts one to nine) also use 9. The parameter count is still 9.

[Q] [01:29:13] The second student suggests that the first picture is one layer and the second is the next layer, so the network has already learned the details by then.

[A] [01:29:25] No. What the student describes is the receptive field growing from layer to layer, which is a different thing. The student's idea about dilation is right, but this is a new discussion: dilated convolution.

[01:29:47] The student restates: with dilation the receptive field is made larger already at the first stage. The instructor agrees: the effective receptive field is increased, which is why the slide moves from standard to dilated convolution.

[Q] [01:30:04] The student asks whether this is again to reduce the size.

[A] [01:30:09] No, not the size. The parameters are the same; the aim is to increase the receptive field directly.

### Why dilation helps, where it is used, and its trade-off

[01:30:09] Normally the receptive field grows step by step as layers are added, because the lower layers learn intricate features and the higher layers learn the wider context. For a very simple image, the network does not need a small receptive field in the lower layers. Dilated convolution is used when the images are expected to be simpler: the network starts with a large receptive field from the first layers, instead of building it up layer by layer.

[01:31:32] The next slide visualises dilation. With r = 3 the number of parameters is still 9, but the receptive field is 7 x 7.

[01:32:12] The slide lists when to use dilated convolution: semantic segmentation, dense prediction tasks, and audio processing, wherever a larger receptive field is wanted without pooling or striding. Pooling was one way to grow the receptive field, as seen earlier; dilation already gives a larger receptive field, so it can let the network skip the pooling layer.

[01:32:56] The trade-off: dilation may lose fine-grained local information. That is accepted because the input is known to be simple and does not need much fine-grained local detail.

(The part ends here, at the end of the dilated convolution slides.)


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


## Part 7 of 7 (01:53:46 to 02:07:01)

This last part closes the overview of CNN architectures. The instructor explains the residual (skip) connection, y = F(x) + x, and why it helps against the vanishing gradient problem; goes through a slide listing well-known CNN architectures (LeNet, AlexNet, VGG, ResNet-50, ResNet-152, EfficientNet-B0) with their layers, parameters and use cases; goes through a slide of cases asking which network to choose; and then explains transfer learning: using a network already trained on ImageNet and fine-tuning it for one's own task. The class ends with a note that everything covered today matters for the mid-semester examination, and an offer of an extra one-hour class before the exam. The slides were not shared, so slides are named by what they show.

### The residual (skip) connection

[01:53:46] The instructor adds a short note on the skip connection, also called the residual connection. In the normal structure, the input x goes through the layers and the output y is a function of the input: y = F(x). In a residual connection the input itself is also passed straight to the output, through an identity shortcut, so that

y = F(x) + x

That is the residual connection, and the instructor says it helps solve the vanishing gradient problem [heard: gradient descent problem].

[01:54:48] The instructor explains why. If y = F(x) is used through many deeper layers, this gives rise to the vanishing gradient problem, because the gradient does not grow as it flows back. If the input x itself is added, the vanishing gradient is solved. This is what is called the skip connection: an identity shortcut is added.

[01:55:25] Networks that use this kind of connection, where the input is passed along with the function, include ResNet, DenseNet [heard: dense net] and U-Net [heard: unit]. The instructor also mentions the bottleneck design with 1 x 1 convolutions [heard: 1 + 1 contribution] as important.

### Well-known CNN architectures (slide: layers, parameters and use cases)

[01:55:25] The instructor asks the class to remember the different transfer learning architectures built from convolutional networks: LeNet [heard: Ali, Net / AliNet / Alienate], AlexNet, VGG, ResNet-50 and ResNet-152, and how many layers and how many parameters each has. LeNet was the first of these architectures.

[01:56:28] From LeNet the field went to AlexNet, then VGGNet, then ResNet-50, ResNet-152, and EfficientNet-B0 [heard: efficient at B0]. The slide shows how many layers each network uses, how many parameters it learns, and its typical use cases. (The numbers on the slide are not read out.)

### Which network to choose for a given case (slide of cases)

[01:57:05] The instructor calls this another important slide: given a case, which network should be chosen?

- A hospital has 2,000 labelled [heard: level] chest X-rays. Use ResNet or EfficientNet, because very high-level features are needed. This is a critical case, so the fine-grained features have to be captured.
- A phone app must classify in real time. A lightweight network is needed, such as MobileNet [heard: mobile data] or EfficientNet-B0 [heard: efficient net P0], because a phone cannot hold very heavy networks with a great many parameters to learn.
- Road segmentation in satellite images. Use dilated convolution, or an encoder-decoder with skip connections such as U-Net [heard: unit].
- [01:58:07] Training error rises as layers are added. Add residual connections: y = F(x) + x, so the input is passed along with F(x). This reduces the error and also helps avoid the vanishing gradient problem [heard: finishing gradient problem].

### Transfer learning

[01:58:07] Before concluding, the instructor explains transfer learning. As seen so far, training a deep learning model from scratch means learning a great many parameters.

[01:59:08] Training these networks from scratch is sometimes not feasible: there may not be enough time or enough computing resources for a model to learn 50, 60 or 120 million parameters. The instructor says ResNet-152 has 152 layers, so around 120 million parameters have to be learned, which may not be possible. Even lightweight networks such as MobileNet and EfficientNet-B0 have a large number of parameters (the instructor says "several thousands"), so training them from scratch is not practical either. So one turns to transfer learning.

[02:00:11] What transfer learning is: architectures such as ResNet and LeNet are already trained on the ImageNet dataset. The instructor describes ImageNet as having around ten thousand output classes and covering all different types of objects. Because a network like ResNet has been trained on such an extensive dataset, that trained model can be taken and fine-tuned for one's own classification task, and the problem of training ResNet from scratch goes out of the equation.

[02:01:13] The model already trained on ImageNet is used as a pre-trained model, and it is fine-tuned for the new classification task. Since it has already learned enough from the variety of objects in ImageNet, there is no need to train ResNet, LeNet, AlexNet or EfficientNet-B0 from scratch. The pre-trained model can be downloaded, only the output layers are fine-tuned, and it is then used for the new task. That is transfer learning.

[02:02:16] The instructor sums up: transfer learning means using pre-trained deep neural network models, or pre-trained convolutional neural networks, already trained on the extensive ImageNet dataset, and fine-tuning them for one's own classification task. The advantage is that these huge networks need not be trained from scratch. Fine-tuning means not all 120 million parameters have to be learned; only about one-tenth of the total are learned, because the rest of the weights already hold enough information, and only that portion of the weights and biases is trained.

[02:03:18] This considerably reduces the training time and the computing resources needed. ResNet, LeNet and AlexNet are several of the pre-trained transfer learning approaches, and they are typical CNNs. One could follow their architecture and train them from scratch, but that is a very large computational problem because of the number of parameters. So for one's own classification task, the pre-trained model is fine-tuned. That is the advantage of transfer learning.

### Course notes

- [02:03:18] Everything discussed today is very important for the mid-semester examination.
- [02:04:25] Covered so far for CNNs, all of it important for the exam: the overview of CNNs, and problems on calculating parameters, dilation, output size, padding, stride, dilated convolution and the receptive field.
- [02:04:25] If students want another one-hour class on leftover topics or particular problems, they can tell the instructor by e-mail or on Teams, and an extra class will be held before the examination, possibly in the evening (7 or 8 PM). The instructor says CNNs had to be rushed, while the other topics were covered in detail.
- [02:05:59] All the problems, slides, materials and animations are on the Teams platform, and students should go through them.

[02:06:52] The lecture ends with goodbyes. This is the end of the transcript, with no cut mid-sentence.


