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
