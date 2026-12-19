## Part 7 of 7 (02:02:23 to 02:20:33)

This last part finishes the class's first look at convolutional neural networks (CNNs). A student checks the idea of breaking an image into patches. The instructor then lays out the whole CNN architecture: convolution and max pooling repeated several times, the trade-off between fewer parameters and lost information, flattening, and the fully connected network with a softmax or sigmoid output. The instructor goes through three properties of images that make a CNN work, explains max and average pooling, answers a question on filter sizes with examples from a human face and a cat, covers hierarchical feature learning, walks through a worked architecture (32 x 32 x 3 input, then 28 x 28 x 6 after the first convolution), answers a question on how convolution differs from pooling, and describes receptive fields and the fully connected layer. The class ends 20 minutes late and the topic continues next lecture. No deck for this material is among the week's files, so slide numbers cannot be given; the instructor is sharing a CNN deck and drawing by hand on screen.

### Breaking the image into patches

[Q] [02:02:23] A student checks the idea in simple terms: instead of taking the whole image at once for whatever the objective is, the network breaks it into smaller and smaller tasks and does those.

[A] [02:02:41] The instructor agrees. The whole image is broken into patches, and a convolution filter learns from those patches. In this way the network does a sub-sampling: it learns separately from the different detectors and then joins what they found together.

### The whole CNN architecture: repeat convolution and pooling, then flatten

[02:02:57] The instructor describes the whole architecture. A convolution is followed by max pooling, then another convolution and another max pooling, and this pair is repeated many times. How many times depends on the designer: on how much compression is wanted, that is, how few parameters are to be learned while keeping the integrity of the actual image.

[02:03:58] There is a bottleneck here. Each round of convolution and pooling shrinks the image, and with it there is a chance of losing information. Whether the image was 5 x 5 at the start or 224 x 224, and however effective the convolution filters are, the image is broken into smaller patches and its dimension is reduced. Dimensionality reduction always comes with information loss. The instructor points to principal component analysis (PCA), which the class will meet in the machine learning course: there too, reducing the dimension loses some information.

[02:04:58] So the designer has to make a trade-off between how much information is lost and still being able to recognise what is in the image. Convolution and pooling can be repeated many times, but only up to a limit; past it, too much information is gone and the system can no longer identify the object. If the image is very simple and convolution and pooling are still repeated many times, information can be lost. How many convolution and max pooling operations to use is therefore an architectural decision.

[02:04:58] Once the designer is satisfied, the result is flattened and passed to a fully connected layer. Everything after flattening is what the class has already been doing: a fully connected feedforward network, every neuron connected to the next hidden layer, then the output layer. The only new part is reducing the dimension of the image beforehand.

[02:06:00] The instructor draws what flattening means. After several convolutions and max poolings, the result is a small grid of numbers. Flattening turns it into a single row, a 1 x n vector [heard: one cross line], for example 0.5, 0.75, 0.1 and so on. These values become the input features. The hidden layers follow, as many as the designer chooses, and then the output layer: softmax for multi-class classification, sigmoid for binary classification. Before this traditional feedforward part come the convolution, pooling, convolution, pooling stages [heard: cooling], repeated perhaps two or three times; then the result is flattened, and after flattening the familiar rules hold, with each input connected to the next layer and so on. Flattening plus the fully connected part gives the full architecture.

### Three properties of images that a CNN relies on

[02:09:13] The instructor reads three properties from the screen.

1. Some patterns are much smaller than the whole image. This is clear because the network is already reducing the size.
2. The same patterns appear in different regions of the image.
3. The most important one: sub-sampling the pixels does not change the object. It is called sub-sampling because the network takes only a portion of the image at a time, one grid or patch, rather than the whole image. Since this does not change the object, a CNN can be used without any problem.

[02:10:08] The first two properties are tied to convolution: the patterns are smaller than the image because the network scales the image down, and the same pattern appearing in different regions is what the instructor calls the spatial relationship (or temporal relationship). The third property, that sub-sampling does not change the object, is the basic idea behind max pooling.

### Max pooling and average pooling

[02:10:08] The instructor explains how pooling is used. Suppose the convolution gave some result [unclear: values read out as "1000 - 1 zero"]. Pooling looks at these values in one of two or three ways: take the maximum of the values, or take the average of the values, of whatever came from the convolution layer. Either way the size shrinks again. Pooling reduces the size further by a fixed rule, the max or the mean of the values. Max pooling means taking the maximum. Taking the maximum does not change anything that matters, because it is just a sub-sampling and does not change the object as such.

### Filter sizes across the network

[Q] [02:11:33] A student asks whether the filter size changes between two different convolutions.

[A] [02:11:40] The instructor says it depends on the architecture. For simple images the same filter size can be kept; there is no problem. For complex problems, different filter sizes can be used, because using the same filter throughout can sometimes make the model overfit. The instructor says that normally bigger filters are used at the beginning and the filters get smaller further up, because the later layers look for more intricate features and so use smaller filters; when the designer is sure the image is not that complex, a bigger filter will do. (Later in this part, at 02:17:21, the instructor says the opposite about the early layers: small filters there, to catch edges and corners precisely, and larger receptive fields in the deeper layers.)

[02:12:38] Examples. To detect the eyebrow in a picture of a human face, very small filters are needed, because the eyebrow is only a very small part of the whole face. The same goes for detecting a single nostril, or the black part of the eye, the pupil: these are intricate, so the filter must be small and precise, or the black part of the eye cannot be detected within the image.

[02:13:41] With the cat image on screen: if the goal is to check for the whole cat, the filter can be bigger. But to pick out only the small red part on the cat's nose, the filter has to be more precise, or the convolution will tend to miss that small region. The same holds for detecting the cat's eye.

### Hierarchical feature learning

[02:14:34] The instructor returns to hierarchical feature learning. Low-level features are edges [heard: ages]; mid-level features are textures and patterns; high-level features are the objects themselves. In a convolutional network the lower layers at first detect only edges. Then they detect textures, by combining edges. Then, combining textures, patterns and edges, the network detects the whole object. As one student said earlier, the image is broken into smaller parts and these are put together to understand the bigger picture. So layer one gives low-level features, layer two mid-level features, and the later layers high-level features.

### A worked architecture: 32 x 32 x 3 to 28 x 28 x 6

[02:15:37] The instructor walks through the architecture on screen: input, convolution 1, pooling, convolution 2, pooling, fully connected layer, output. The input is 32 x 32 with three channels (32 x 32 x 3). After the first convolution it becomes 28 x 28 x 6. The pooling layer reduces it further: with max pooling it is possible the network takes the maximum of two (a 2 x 2 window), so the whole thing is halved (to 14 x 14 x 6). Another convolution reduces it further, then another pooling, and then the result is passed to the fully connected layer.

### How convolution differs from pooling

[Q] [02:16:47] A student asks what pooling means exactly, and how it differs from convolution.

[A] [02:16:52] The instructor says convolution means moving the kernel over the input. Pooling means taking the values that came out of the convolution (convolution 1) and keeping the maximum of them, a simple operation to reduce the dimension further. The class will see examples later that make this clear.

[02:17:21] The instructor adds that pooling does no mathematical operation as such (meaning no learned multiplication like convolution's); it only reduces the dimension using the maximum value or the average value of what the previous convolution layer produced. The idea is to reduce the dimension even further.

[02:17:21] On screen the pattern is written in square brackets [heard: second bracket] and multiplied by N, because the block of convolution, activation and pooling can be repeated N times. Written out, this is input, then [convolution, activation, pooling] x N, then the fully connected network [heard: FP]. Once the designer is satisfied with the reduction, the result goes to the fully connected network.

### Receptive fields and the fully connected layer

[02:17:21] The instructor reads the table on screen. Filters in the early layers are small, because edges, corners and lines are very precise features: to find the edges of an image, small filters are needed. In the middle layers the filters can be a little bigger, which the slide describes as a larger receptive field. In the early layers [heard: ID layers] the receptive field is very small, because the corners and edges of the image must be found precisely, so small filters are used. In the deep layers the receptive field is a large region of the image, because the low-level features are already learned and the network can use larger receptive fields [heard: deceptive fields].

[02:18:26] The fully connected layer's purpose is the final classification decision. Its input is the feature vector from the convolution layers: the output of the convolution layers is flattened into the full feature vector. Its output is the class probability scores, as shown earlier in the deck.

[02:19:28] Spatial reduction is done by the pooling layers [unclear: the instructor calls this part of the slide "CVP"]. Pooling layers reduce the spatial dimensions while keeping the important information. That is what pooling does.

### Course notes

- [02:19:28] The class ran about 20 minutes over time; the instructor stops here because of another class at 1:30. The CNN material continues in the next lecture, with an extra class if needed, though the aim is to finish it in the next lecture.

[02:20:28] The lecture ends here with goodbyes; this is the end of the transcript, with no cut mid-sentence.
