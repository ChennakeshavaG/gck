## Part 5 of 7 (01:18:22 to 01:40:33)

This part moves from the limits of fully connected layers to the idea behind convolutional neural networks (CNNs). The instructor restates the two limits (too many parameters, and no use of the spatial relationship between nearby pixels), explains locality and patches, and works a small example: a 1 cross 3 kernel sliding over a 5 cross 5 image. Two student questions follow, on who chooses the filter and where else the idea applies (the answer uses a document and word matrix from text processing). The instructor then turns to the deck on CNNs: image classification, face detection with black and white filters, and the start of object recognition. No deck for this module is in the week's folder, so slides are described by what is on them rather than by number. A short break in screen sharing is left out.

### The two limits of a fully connected layer

[01:18:22] The instructor sums up the two important limits of a fully connected layer covered just before. First, it has to learn a huge number of parameters, even when the input image grows only modestly, to 224 cross 224 cross 3. A resolution of 224 cross 224 is already very small for an image, so even for a very low resolution image the number of parameters the network learns is huge. For this reason a plain fully connected layer, the normal multilayer perceptron, is inadequate for images.

[01:18:26] Second, it completely ignores the spatial relationship between two adjacent pixels in an image. Two adjacent pixels are mostly the same: they do not differ widely in intensity or in features.

[01:19:30] For example, when predicting the ear of a dog in an image of a dog, the pixel map shows that adjacent pixels all point to the ear of the dog. This spatial relationship, or locality of reference, can be used to see that both pixels contribute to finding the ear of the dog [heard: "the ER of the dog", "the year of the talk"]. This is the main reason a convolutional neural network is needed: it addresses both issues. It learns far fewer parameters than fully connected layers, and it takes care of the spatial relationship.

[01:20:33] Both problems of the traditional fully connected network are solved by the convolutional neural network. That is the main intuition for why a CNN is needed and where the fully connected layer falls short [unclear: "Pornshot", probably "falls short"].

### Locality and patches

[01:21:06] In one line, a CNN rests on two important ideas. The first is locality: nearby pixels are strongly related, so each neuron looks only at a small patch. The instructor draws an image broken down into smaller patches, in the form of grids: the 224 cross 224 image is broken into smaller grids, and the network looks at one whole grid at a time instead of at individual pixels.

[01:22:09] This idea comes from the fact that nearby pixels have similar properties, known as the locality of reference or the spatial relationship: pixels close in space share similar features. So instead of looking at individual pixels, the original image is broken into patches and the network looks at patches. With a very big image, 224 cross 224, the number of features drops sharply once the network works on patches instead of individual pixels.

[01:23:11] That lowers the total number of parameters (the class will see that it does), and it also takes care of local pixels. Reducing the parameters means some parameters are shared. As said before, the pixels at positions (10, 10) and (10, 11) can be squeezed into one: all the pixels within a patch give rise to a common feature map. Earlier each individual pixel gave a feature; now the whole patch gives one feature map, so the number of parameters falls.

[01:24:14] For example, the 224 cross 224 image might be broken into patches of 32 cross 32, and the number of parameters falls accordingly. How this works in detail will come from the slides, but first the instructor works a small example.

### Worked example: a 1 cross 3 kernel on a 5 cross 5 image

[01:25:38] Take a 5 cross 5 input. Breaking the image into small patches means using a small grid of numbers called a filter, or a kernel [heard: "carnel"]. The instructor stresses this term: filter, or kernel.

[01:26:42] The instructor writes a 5 cross 5 image whose rows are 10, 10, 10, 0, 0 [heard: "Dean, Dean, Dean. 00", "Dnn, Dnn, Dnn. 00"]:

```text
10 10 10  0  0
10 10 10  0  0
10 10 10  0  0
10 10 10  0  0
10 10 10  0  0
```

One kernel will move across this image.

[01:27:56] The kernel takes three pixels at a time, so its size is 1 cross 3 [heard: "One plus three"]. Its values are 0, 1, -1. It moves along a row: first over the first three pixels, and an element-wise multiplication of those pixels with the kernel, summed, gives one single value.

- Window 10, 10, 10: 0 times 10 + 1 times 10 + (-1) times 10 = 0 + 10 - 10 = 0.
- Slide one step to 10, 10, 0: 0 + 10 - 0 = 10.
- Slide one more step to 10, 0, 0: 0 + 0 - 0 = 0.

[01:28:58] So each row of five values gives three values, 0, 10, 0. Doing this across all the rows reduces the 5 cross 5 image to 5 cross 3. [Instructor asks] Is that not right? [Class] A student agrees.

[01:29:26] This kernel is also known as the convolution filter. It is moved across the image. The reason: the three pixels it covers are assumed to be neighbouring pixels with similar properties, so why not take them as a single unit [unclear: "a single link"]? In this way the kernel squeezes the image, and the number of parameters is reduced before the result is passed through the fully connected layer. First the kernel reduces the number of parameters, then the result is connected to the fully connected layer.

[01:30:28] So the spatial relationship, the locality of reference, is taken care of, and the number of parameters the network learns goes down. Both are achieved through the convolution kernel [heard: "convolution card"].

### Who chooses the filter

[Q] [01:30:48] A student asks how the filter is decided, and who decides it.

[A] [01:30:57] The instructor says the person building the network decides the filter size and what kind of filter to use. There are several rules of thumb for choosing filters, which the class will learn step by step: which filter to use in which case. Filters fall into special categories, and the different types will come at a later stage. For now, remember that there is a filter, and its purpose is to reduce the number of parameters from the original image, based on the fact that similar pixels sit near each other.

### Where else the idea applies: text processing

[Q] [01:31:47] The same student asks what other application areas this has. Images are clear, but the student cannot think of another case where features can be squeezed or clubbed together to reduce the number of parameters.

[A] [01:32:05] The instructor says it can be done in text processing too, and mentions TF-IDF [heard: "TFIDF"] in passing. The example: a matrix with five documents, D1 to D5, as rows, and some words as columns: cricket, film [heard: "Fleam", "flim"], movie, soccer. Each entry records whether that word appears in that document.

[01:33:08] Suppose D1 contains only the word cricket, and not film, movie or soccer. D2 might contain none of the words, D3 three of them, D4 only one, and D5 two. Extend this to a very large corpus [heard: "or pass"]. A real document collection is not limited to four words: there are very many different words, and it is very unlikely that all of them, or even many of them, appear in many of the documents. So the matrix is very sparse: most of its values are 0.

[01:34:11] When most of the values are zero, the matrix has a needlessly high dimension while giving no useful feature information. In this case the size of the matrix may have to be squeezed.

[Q] [01:34:38] The student objects that there is no relationship here like the one in images: if a dog sits at pixels (10, 10) and (10, 11), the two pixels are related.

[A] [01:34:52] The instructor says text has relationships too, and they are found by what is known as embedding [heard: "embeddics"]. This is an NLP (natural language processing) concept, so the class will not go into detail. Embeddings capture how one word connects to another, or how any two words in the vocabulary space are connected. Just as images have the locality of reference, NLP has the distributional hypothesis: similar words tend to have similar vectors. Words are represented as vectors because text has to be converted into a mathematical form for machine learning algorithms to work.

[01:35:54] The word "cricket" cannot be kept as the string "cricket", since there is no mathematics in that; it has to be represented as a vector. The word "film" also has its own vector. If the two vectors are very similar, which can be measured with cosine similarity or a similar measure, then cricket and film are in some way related. As another example, "see" and "watch" are very similar words, so their vectors are likely to be similar, and the two words are related. In this way some relation can be established.

[01:36:58] As similar pixels share similar features in images, in NLP the distributional hypothesis says words with similar vector representations tend to be similar in nature. The instructor does not go further, since it is a different subject: the class will learn it next semester in NLP.

### Image classification (deck on CNNs)

[01:37:28] Having built the first intuition, the instructor returns to the course deck. The first slide shows input images. One is a cat: the task is whether the image is a cat or not, a binary classification with output 0 or 1. If the model is shown an image of a cat and it is indeed a cat, it outputs 1; otherwise it outputs 0. For multi-class classification there are three distinct types of image: a bird, a flower and an elephant, a three-class classification problem. This is how image classification works.

[01:38:30] It is much like what the class did before, where the inputs were zeros, ones and random values; now the inputs are actual images.

### Face detection and black and white filters

[01:38:30] The next slide, face detection, shows how the locality of reference works, since face detection depends mostly on convolutional filters. Facial features of one person are closely related: the instructor's left eye is closely related to the instructor's own right eye, but it will not match another person's right eye. Within one person's face, nearby facial features tend to be similar. The bounding box [heard: "bounded box"] on the slide marks the recognised face.

[01:39:32] This is why the biometric face lock on a phone works: if someone else tries to open your phone, it fails because their face does not match yours. The slide then shows different kinds of filters: rectangles of black and white, split horizontally, or alternating vertically. These filters set how much area of the face is covered at a time. The blacks can be read as zeros and the whites as ones, so one filter is like a 0, 1 filter: a 2 cross 1 filter (the instructor first said "1 + 2", then corrected it to 2 cross 1). Each of the other shapes is another filter, and depending on the filter, a different part of the face is covered.

[01:40:33] The part ends mid-sentence, as the instructor points out which part of the face each filter covers.
