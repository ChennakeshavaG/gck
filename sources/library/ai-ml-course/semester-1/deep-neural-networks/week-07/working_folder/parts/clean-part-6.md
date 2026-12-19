## Part 6 of 7 (01:40:41 to 02:02:41)

This part continues the introduction to convolutional neural networks (CNNs) through example images on the instructor's slides. It covers object recognition with confidence scores, the shape of a CNN that squeezes an image with convolution and pooling, pixel intensities in grayscale and RGB images, the semantic gap, a parameter count that shows why a fully connected layer does not suit images (about 150 million parameters for one layer against 1,792 for a convolution layer with 64 filters), a student's question on what 64 filters means, the formal definition of a CNN, and hierarchical features (low, mid and high level), shown with a hand-drawn second convolution. The week had no deck of its own and the CNN slides are not among the week 6 files, so slide numbers cannot be given; the slides are described by what is on them. The part starts at the end of a student's reply to the face detection example.

### Object recognition and confidence scores

[01:40:41] A student says the idea is now roughly clear. The instructor says it will become very clear as the class goes on.

[01:40:43] The slide shows object recognition: several objects detected within one image (a person, a dog, an umbrella), each in a box with a small number beside it, such as 0.910. The dog is found because of locality of reference: within the whole image, one area has pixels with similar features, and those features resemble a dog. That is how the model tells which portion of the image is the dog. The numbers are the confidence of the model's prediction, produced by softmax: how confident the model is that a box holds a person, a dog or an umbrella.

[01:41:47] Because this is detection of several objects, the instructor says, the model has to use the softmax activation function, and the amount of confidence the model has is displayed on the image. (Note: this is what was said. In common practice a detector gives a softmax score per box over the classes; the instructor did not go further.)

### The shape of a CNN: squeeze, then connect

[01:42:05] The next slide shows a network drawn as blocks. The input is a 3-channel image, drawn as three layers, because it is an RGB image: one block for R (red), one for G (green), one for B (blue). After the first convolution layer the size is smaller than the input image. Another convolution can follow, succeeded by a pooling layer, which reduces the dimensions of the image further. The drawing shows the image shrinking step by step.

[01:43:06] When the image has been reduced, the instructor says, it is scaled up again, because the predictions must be made at the original image size. So first the network squeezes the image with repeated convolution and pooling, then connects the result to a fully connected layer, then makes predictions. The reason for squeezing is that the model then has fewer and fewer parameters to learn. With the original dimensions the model would have to learn a great many parameters, and there would be no locality of reference. Once the image is squeezed and the model has learned all the essential features, it is connected to a fully connected layer.

[01:44:09] If the input was 224 x 224 x 3, the instructor says, the output should also be 224 x 224 x 3: the fully connected output layer should match the input dimensions, so a 32 x 32 input gives a 32 x 32 output. The output cannot be left in squeezed form; it is squeezed to keep the parameters few, then scaled up after the fully connected layers. That, the instructor says, is the architecture. (Note: this is what was said. It fits networks that output an image, such as segmentation; a classifier's output is a set of class scores, not an image of the input's size.)

### Pixel intensities: grayscale and RGB

[01:44:09] The next slide shows a handwritten digit 8 as a grid of pixel intensities. Where the image is white the numbers are high, close to the top of the range; where it is black they are close to 0. By the intensities alone one can tell the shape, and that the image is an 8. The instructor says this works this way only in a grayscale image, which has only black and white (the instructor says "two filters" here), not RGB.

[01:45:14] In a grayscale image the amount of white decides the shape. The instructor first says the values run from 0 to 256, then gives the exact range: with an 8-bit representation there are 2^8 = 256 values, from 0 to 255. The closer a value is to 255, the more white there is at that pixel. In the white part of the digit the numbers are close to 255.

[01:46:18] In the black portions the values are close to 0, or 0 themselves. Going through the white positions, one can easily detect the digit. This grid is the feature map of the image, holding only intensities, and it helps predict the shape: here, the digit eight [heard: numerical age]. The slide beside it shows the same thing for an RGB image.

[01:47:10] For RGB the model again works from intensities; in that picture the red [heard: rate] portions have higher intensities (in the red channel).

### Image classification and the semantic gap

[01:47:24] That, the instructor says, is the image classification task in computer vision. The next slide is on the semantic gap [heard: semantic GAAP]. An example image is 800 x 600 x 3: the resolution is 800 by 600, and the x 3 comes from the three channels, RGB. A grayscale image has intensities between 0 and 255. In an RGB image there are three intensity matrices, one for the red channel, one for the green and one for the blue, stacked one on another as a NumPy array [heard: numpy area].

[01:48:29] That, the instructor says, is how it is in practice. The semantic gap is that the relationship between two nearby pixels is not clear from the numbers: the raw matrix does not say whether two pixels belong together. That is why CNNs are needed. If the intensities of two nearby pixels are mostly the same, the network infers that they are part of the same portion of the image. As discussed earlier, a 50 x 50 image needs 2,500 input dimensions, and 7,500 counting the three channels. HD images are far larger: at 1920 x 1080 resolution,

[01:49:34] even without the channels, that is about two megapixels, about two million inputs. So the number of parameters to learn is huge, and that is why CNNs are needed. The instructor says the slide's detail will not be gone into, but the next example is important.

### Worked example: parameters of one fully connected layer

[01:49:34] The slide asks: a 224 x 224 x 3 colour image is flattened and fed to a fully connected layer with 1,000 neurons (the slide says "1000 inputs"; the working treats them as neurons). How many parameters does this one layer have?

The input size is 224 x 224 x 3 = 150,528. This is the example the instructor used earlier when speaking of about 150,000 parameters: that many weights for one neuron alone. There are 1,000 neurons,

[01:50:35] so the total is 150,528 x 1,000 weights, plus 1,000 for the biases, since each of the 1,000 neurons has its own bias:

    150,528 x 1,000 + 1,000 = 150,529,000, about 150 million parameters

for one single layer. So a fully connected layer is not feasible for this kind of problem.

[Q] [01:51:10] A student asks whether 1,000 means the first layer has 1,000 neurons, with each input connected to all 1,000 neurons through that many different weights.

[A] The instructor agrees. And, as in the numerical problem worked earlier, a bias goes to every one of the 1,000 neurons, which is where the plus 1,000 comes from.

[01:51:47] That is for one layer only; other layers have parameters to learn too. So image classification with fully connected layers is not feasible.

### Worked example: parameters of one convolution layer

[01:51:47] Now take a 3 x 3 convolution [heard: C cross C convolution] with 64 filters, each filter 3 x 3. Each filter covers the three channels, so it has 3 x 3 x 3 = 27 weights,

[01:52:47] plus 1 for its bias, and there are 64 filters:

    (3 x 3 x 3 + 1) x 64 = 28 x 64 = 1,792 parameters

The count drops from about 150,000 (per neuron in the fully connected layer) to as low as 1,792, even with 64 filters. That, the instructor says, is the power of a CNN [heard: TN]. It is possible because of local connectivity and parameter sharing.

[Q] [01:53:26] A student says that, from the earlier explanation, one filter is like a window that slides slowly over the whole image and drastically cuts the number of parameters, and that with 3 channels one filter over each channel would cut it. But what do 64 filters mean?

[A] The instructor says it is about how filters are chosen, and about speed. With only one filter the process is slow: it computes one position, then moves to the next, then the next, which takes a long time. With several filters the work happens at the same time and is faster.

[Q] [01:54:19] The student asks whether that means each filter takes a certain portion of the image and the other filters do not go over that portion.

[A] The instructor says the filters work simultaneously, which speeds up the process. The parameter count is already low, so the next aim is speed; even with 64 filters the parameters do not grow much and stay very few. (Note: this is the answer as given. In the usual account each of the 64 filters slides over the whole image and learns to detect a different pattern, giving 64 output feature maps; the instructor touches on different patterns at 01:56:15 below.)

[01:55:14] This reduction is possible, the instructor repeats, because of local connectivity (nearby pixels share similar features) and parameter sharing: the same filter is applied everywhere, taking element-wise products and summing them to one value, as shown earlier and to be seen again.

### Definition of a CNN

[01:55:14] The formal definition on the slide: a CNN is a specialised type of deep neural network designed to process data with a grid-like topology, such as images, where the spatial relationships between data points are important. CNNs mimic the visual cortex: they detect simple patterns, such as edges and corners, in early layers, and combine them into complex objects, such as faces and cars, in deeper layers.

[01:56:15] This will be covered in more detail later. Detecting an edge or a corner needs one filter; detecting eyes needs a different one. So the 64 filters are not necessarily the same filter replicated; sometimes different filters are needed. For a grayscale image a simple filter of zeros and ones is used, but for RGB images different filters can detect different kinds of patterns. Which types of filters detect which features in an image will be learned gradually.

### Why CNNs: invariance, local patterns, hierarchical features

[01:56:15] The slide lists why CNNs are needed, gone through quickly:

- Translation invariance: an object is recognised regardless of its position.
- Local patterns: these matter.
- Hierarchical features:

[01:57:15] the network first learns low-level features, then mid-level features, and finally high-level features. This is intuitive. The layers close to the input learn the low-level features; then come mid-level features, and when the high-level features are understood the whole object is detected. The whole image cannot be learned at once. The kernel moves over a small portion at a time, so the first layer learns only low-level features. A second convolution layer combines what was learned from the first kernel's computations with new kernel computations, joining them into mid-level features. Joining mid-level features gives high-level features.

### Hand-drawn example: a second convolution on the first one's output

[01:58:19] The instructor tries to change the pen colour in the drawing tool and cannot; the class confirms the screen is visible.

[01:58:34] The instructor writes a made-up output of the first convolution layer, with values such as 0, 10, 0 (hypothetical, not calculated) [unclear: "5 + 3 something", possibly the size of that output]. A second 2 x 2 kernel is passed over it, with filter values 1 0 / 0 1. Again each step is an element-wise multiplication and a sum, squeezing four values into one. For one 2 x 2 patch the instructor writes a sum of the form 0 x 1 + 10 x 0 + 10 x 0 + 0 x 1, which gives one value.

[01:59:37] Each group of four gives one value. With stride 1 the kernel moves one step right, then one step lower, and each position gives one value, so the matrix shrinks again. The features learned before are combined to give more advanced features, and the matrix is smaller after the second filter. The first filter was 0 1 -1 (from the earlier example); now the filter has been changed to 1 0 0 1. Step by step the input size is reduced and more and more features are put together.

[02:00:39] At the first level, perhaps, the low-level features were learned; at the second, mid-level features; then high-level features, reducing further. After all the features are learned, the instructor says, the result is scaled up again: passed to the fully connected layer and brought back to the original image dimension, which here was 5 x 5 [heard: 5 + 5].

[02:01:09] Hence low level, mid level and high level. The main advantage is learning far fewer parameters than a fully connected network. And, as said before, more filters means the convolutions run in parallel, which also gives computational efficiency. On the bird example (from an earlier slide), the network takes only a small patch, the portion with the beak, applies its activations, and detects where exactly the beak is. It learns the beak, learns the tail, and joins them to understand the whole image.

[Q] [02:02:23] A student puts it simply: instead of taking the whole image at once for whatever the objective is, the network breaks it into smaller and smaller tasks and does those.

[A] The instructor agrees: the network breaks the whole image into [the part ends here, mid-sentence; part 7 continues the answer].
