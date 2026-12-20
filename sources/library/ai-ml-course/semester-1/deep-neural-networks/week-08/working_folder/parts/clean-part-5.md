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
