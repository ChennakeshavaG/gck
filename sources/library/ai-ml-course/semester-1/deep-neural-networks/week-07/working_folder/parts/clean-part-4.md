## Part 4 of 7 (00:59:23 to 01:18:26)

This part finishes the week 6 numerical deck (`../../week-06/module5-dfnn-numerical.pdf`, its slide numbers are the page numbers of that PDF). The instructor gives the ready-made derivatives of the BCE and cross-entropy losses to remember for the closed-book mid-semester exam, points to the comparison tables at the end of the deck, and takes a short break. After the break there is a talk about low attendance, then the instructor starts convolutional neural networks (CNNs) with the motivation: why a fully connected network is a poor fit for images. Two limitations are given: the number of weights explodes with image size, and a fully connected layer ignores the spatial relationship between neighbouring pixels. No slide is named for the CNN material; it seems to be explained by talking and writing before the CNN slides are opened.

### Loss derivatives to remember for the exam (slides 72, 75, 79)

[00:59:23] The instructor shows the derivative of the binary cross-entropy (BCE) loss [heard: Bsc loss] with respect to the prediction (slide 72, and the loss table on slide 79). For

$$\ell = -[\,y \log \hat{y} + (1-y)\log(1-\hat{y})\,]$$

the derivative is

$$\frac{\partial \ell}{\partial \hat{y}} = \frac{\hat{y} - y}{\hat{y}(1-\hat{y})}$$

that is, y predicted minus y actual, divided by y predicted times (1 minus y predicted). With a BCE loss in a problem, the derivative can be written down straight from this formula. There is no time in the exam to derive it, so the final value has to be remembered and used directly.

[01:00:11] In the same way, for the cross-entropy loss over C classes, $\ell = -\sum_c y_c \log \hat{y}_c$, the final derivative is

$$\frac{\partial \ell}{\partial \hat{y}_j} = -\frac{y_j}{\hat{y}_j}$$

(slide 75), and it is simply substituted into the formula for the gradient. Remembering these derivative values saves many computations in the exam. (The earlier part of the lecture gave the MSE derivative, $\hat{y} - y$, in the same way.)

### Activation and loss comparison tables (slides 78 and 79)

[01:00:11] The instructor says the deck then compares the three activation functions (slide 78: sigmoid, tanh and softmax, with formula, range, whether zero-centred, derivative, maximum derivative, output sum and use case), which the class has already discussed. That ends the deck. CNNs start after a break of two or three minutes; the class is asked to think of questions in the meantime.

### Course notes

- [01:00:11] The mid-semester exam is closed book: these derivative results must be remembered, and notes cannot be taken into the hall. The comprehensive (final) exam is open book, so notes can be taken then.
- [01:05:12] After the break the instructor remarks that attendance is low (only five to ten people) and asks the class to say if there is a problem. A student says people are busy; students add that all sections' lectures are open to everyone and many join the lead instructor's section, thinking that instructor sets the paper. The instructor answers that all the instructors of the course contribute to the question papers, so the lead instructor does not set it alone; choosing a section for the teaching style is fine.

### Motivation for CNNs: the parameter count of a fully connected network

[01:09:49] The instructor starts convolutional neural networks and says the motivation must be understood clearly before going into the slides.

[01:10:32] Take a small colour image of 32 by 32. Besides its 32 by 32 size, an image has a number of channels. [Instructor asks] How many channels does a colour image have? [Class] RGB, so three. So the image's dimension is written 32 x 32 x 3, where the x 3 is the channel count, and 32 x 32 x 3 = 3072 values.

[01:12:00] Now imagine a single neuron in the first layer of a fully connected network (leaving CNNs aside). [Instructor asks] How many weights does it need? 3072, one per input. Here the inputs are no longer a few numbers $x_1, x_2, \dots, x_n$: the whole 32 x 32 x 3 image is the input, and each of the 3072 pixel values is one feature, each contributing something to the characteristics of the image. With that many features, each node of a fully connected layer needs 3072 weights, and that is for a single neuron.

[01:14:13] Increase the image modestly to a 224 by 224 colour image. The number of inputs becomes 224 x 224 x 3, about 1,50,000 (150,000) features. So one neuron needs about 150,000 parameters to be learned. A model this large becomes slow, because all these parameters must be updated for every input image. Earlier in the course only a few weights and biases were updated, and even that was a bottleneck. And this is one neuron in one fully connected layer: with more hidden layers the total number of parameters becomes enormous. The instructor stresses that 224 x 224 is already a low resolution for an image.

### Motivation for CNNs: the spatial relationship between pixels

[01:16:14] The second problem. Take a pixel at position (10, 10) in the 32 by 32 or 224 by 224 image. The next pixel is at (10, 11); think of them as neighbouring points in a plane. A fully connected layer treats them as completely different features, even though they are very close. In reality, pixels close to each other have similar features. This is called the spatial relationship. A fully connected layer ignores it, because it treats each pixel independently: it does not see that the pixels at (10, 10) and (10, 11) are mostly alike. There is no need to learn separate parameters for position (10, 10) and position (10, 11); they share common features and common parameters, and can be squeezed into one feature map.

### Summary of the two limitations

[01:18:26] The instructor restates the two important limitations of a fully connected layer (a normal multilayer perceptron), which make it inadequate for images. First, it must learn a huge number of parameters even when the input grows only modestly to 224 x 224 x 3, already a small resolution. Second, it completely ignores the spatial relationship between adjacent pixels in an image, even though two adjacent pixels are mostly the same.

(The part ends mid-sentence here, at 01:18:26, as the instructor goes on about adjacent pixels.)
