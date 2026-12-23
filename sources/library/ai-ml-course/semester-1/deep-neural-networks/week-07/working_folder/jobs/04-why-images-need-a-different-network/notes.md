# Facts for "Images as numbers, and why a fully connected network fails on them"

Fragments on purpose: facts only, no wording to reuse. All numbers recomputed by script.

## Links (full addresses, use each once or more)
Earlier posts:
- fully connected layers defined: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/
- first sketch of a CNN, kernel (filter), feature map; a kernel visits every position, not tiles: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/
- pixel, brightness 0 to 255, colour channels, rows laid end to end, 224 by 224 by 3 counted: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/
- one output neuron with a sigmoid, for two classes: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/
- softmax, for several classes: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/
- confidence score: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/
- counting parameters, the 2-3-2-1 network with 20: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/
- overfitting in a network, designing its size: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/
- overfitting explained: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/
Later posts:
- a kernel worked by hand, feature map, the saving in weights with numbers, the count 1,792, the hand-designed face filters: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/
- the whole CNN, layer by layer: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/

## What problem this solves
- networks so far: a short list of inputs (two features, a few table columns), every node joined to every node of the next layer = fully connected (link)
- give such a network an image: two failures
  - far too many weights
  - no use of which pixels are next to each other
- **convolutional neural network (CNN)** (first sketch: link): built to avoid both. each part of a CNN answers one of the two failures, so the failures come first, here. mechanism in the next post (link), whole architecture in the one after (link)

## An image is a grid of numbers. Figures `digit`, `image-shape`
- reminder (link): one number per pixel, 0 = black, 255 = white. colour pixel: three numbers, one per channel
- why 255: values usually stored in 8 bits, $2^8 = 256$ possible values, 0 to 255
- **grayscale** image: only shades of grey. the number = the pixel's **intensity**, how bright it is
- $I(r, c)$ = intensity at row $r$, column $c$. $I$ for the image. row first
- before training: values often divided by 255, so 0 to 1. every input on the same small scale
- `digit`: made-up handwritten 8, grayscale, 7 rows by 5 columns, a number in each cell, cells shaded by it. high = pen stroke (170 to 250), 0 to 60 = background. white stroke on black
- shape readable from the numbers alone: high values form two loops, one above the other
- this raw grid = the image itself, what the network receives. sometimes loosely called the image's feature map. here "feature map" is kept for the output of a kernel (link, convolution by hand)
- grayscale: one channel, one grid. colour: three grids of the same size stacked, red, green, blue. in a program: an array with three indices
- which grid is high shows the colour: a red area = high in the red channel, low in green and blue
- `image-shape`: left, 7 by 5 grayscale, one grid. right, colour image of the same size, three grids, R in front, then G, then B. one pixel outlined in all three: red 230, green 30, blue 20, so a red pixel
- **shape** of an image = height by width by channels. number of values = the product of the three

| Image | Shape | Numbers |
| --- | --- | --- |
| a small colour image | $32 \times 32 \times 3$ | 3,072 |
| the grayscale 8 | $7 \times 5 \times 1$ | 35 |
| a colour photo, 800 by 600 | $600 \times 800 \times 3$ | 1,440,000 |

- care: a resolution such as 800 by 600 is usually quoted width first. shape: height first. same count

## What a network is asked to do with an image. Figure `tasks`
- use this heading as it is: another page links to it
- **image classification**: the commonest task. one image in, one label for the whole image out
  - "is this a cat?": two classes. one output neuron with a sigmoid = the chance of "cat" (link)
  - "a bird, a flower or an elephant?": three classes, exactly one true. three outputs and a softmax (link)
  - only the input is new: the features are pixel values
- **object recognition**, also called object detection: several objects in one image (a person, a dog, an umbrella), each to be found. for each object:
  - a **bounding box**: the rectangle that encloses it
  - a label
  - a confidence score (link)
  - in the simple form: a softmax over the classes for each box separately, score = the probability of the chosen class. 0.91 beside "person" = 91% of that box's probability on "person". some detectors use a sigmoid per class in place of the softmax
- `tasks`: top, a cat drawing into a network, output "1: cat". bottom, one image with three boxes: person 0.91, umbrella 0.79, dog 0.88. scores made up. they do not add to 1, each belongs to its own box
- **face detection**: the same task with one class. every face in a photo found, a box around each. an early detector from hand-designed patterns: link, convolution by hand
- **image captioning**: a short description of the image, "straw hat" for a photo of a man in one. a CNN reads the image, a second network writes the words (met later in the course)

## Limit 1: far too many weights. Figure `count`
- **flattened**: the grid's rows laid end to end into one long list, each value = one input. needed before a fully connected layer
- a neuron joined to every input: one weight per input value
- ask BEFORE the answer: weights of ONE neuron in the first layer, colour image $32 \times 32 \times 3$? -> 3,072 inputs, so 3,072 weights. compare: the whole 2-3-2-1 network (link) learns 20 numbers
- $224 \times 224 \times 3$: a common size for networks that classify images, a small low-resolution image. 150,528 values (counted: link). one neuron = 150,528 weights
- a first layer of 1,000 neurons:

$$
\begin{aligned}
&150{,}528 \times 1{,}000 + 1{,}000 \\
&= 150{,}529{,}000
\end{aligned}
$$

  - first term: each of the 1,000 neurons joined to all 150,528 inputs by its own weights. second: one bias per neuron
  - the rule "neurons times (inputs + 1)" (link, parameter counts)
  - about 150 million parameters in one layer, before any other layer
- $50 \times 50$: 2,500 values in grayscale, 7,500 in colour
- high-definition, 1920 by 1080: 2,073,600 pixels, about two million in each channel. 6,220,800 values in colour
- `count`: bars on a log scale, each tick = 1,000 times the one before (thousand, million, billion). weights of one neuron: 2,500, 3,072, 7,500, 150,528, 6,220,800. highlighted: one layer of 1,000 neurons on $224 \times 224 \times 3$, 150,529,000

### Why so many weights hurt
- slow: backpropagation computes a gradient for every weight, every update changes every weight, for every image or batch of images
- memory: 4 bytes per number (usual) gives about 600 MB for this one layer (602 million bytes)
- overfits easily: enough parameters to fit the training images closely, noise and all, then badly on new ones (both overfitting links)

### Live demo `parameters`
- shows: two bars, log scale. top: fully connected layer of 1,000 neurons. bottom: convolution layer of 64 filters, 3 by 3. count under each bar, ratio of the two below
- controls: slider = side of a square image, 28 to 1,024, starts at 224. button = colour on or off (3 channels or 1)
- say BEFORE the demo: convolution layer = slides a small grid of weights, a **kernel**, also called a filter, over the image (link, tour. worked: link, next post). 64 kernels of 3 by 3 on a colour image: 1,792 parameters (count worked in the next post, link)
- try: drag the slider from 28 to 1,024, which bar moves? then turn colour off
- what to see, AFTER the demo:
  - fully connected count: grows with the square of the side, about three times larger in colour. (log scale: the bar's length does not grow like that, the count does)
  - convolution bar: does not move with the side. weights belong to a 3 by 3 kernel, same size whatever the image. only the channels change it: 640 in grayscale, 1,792 in colour
  - at $224 \times 224 \times 3$: fully connected has about 84,000 times as many

## Limit 2: neighbouring pixels are treated as unrelated. Figures `neighbours`, `shuffle`
- neighbouring pixels: nearly always alike (exception: across an edge between two things). (10, 10) = row 10, column 10, and (10, 11) usually belong to the same thing, the same patch of sky, the same ear. intensities differ a little
- many neighbouring pixels together = a part of an object. photo of a dog: many pixels close together make an ear
- **locality**, or the **spatial relationship**: the link between pixels close in the image. a pixel tells a lot about the pixels around it
- aside: locality of reference, a similar term in computer systems. a program that reads one memory address soon reads the ones next to it. why a cache loads a whole line at once. in an image the closeness is in space, term = locality
- fully connected layer: makes no use of locality
- flattening, grayscale image 224 wide. like a 2D Java array `pixels[r][c]` kept in a flat array, `flat[r * 224 + c]`, r and c from 0. counting rows, columns and inputs from 1, as here: pixel $(r, c)$ = input $(r - 1) \times 224 + c$

| Pixel | Input |
| --- | --- |
| (10, 10) | 2,026 |
| (10, 11), to its right | 2,027 |
| (11, 10), below it | 2,250 |

- working: $9 \times 224 + 10 = 2{,}026$. $10 \times 224 + 10 = 2{,}250$. one row down = 224 places on
- `neighbours`: top, rows 9 to 12 and columns 9 to 12 of the image, three pixels highlighted: (10, 10) = 186, (10, 11) = 188, (11, 10) = 184. bottom, the flattened list with 2,026, 2,027 and 2,250 highlighted, 224 places apart
- to the layer: three separate inputs, each with its own weight, no record of which are neighbours. how they relate: learned from the training images, if at all, and again at every place. weights that recognise an ear at the top left: no use for an ear at the bottom right
- **semantic gap**: the gap between what the numbers are and what the image means. a person sees a dog, the network gets 150,528 numbers, nothing in them says which belong together. using the closeness of pixels = the first step in closing it

### A thought experiment: shuffle the pixels
- every image, training and test alike: pixels moved to new places by one fixed rule, the same rule for every image
- a person: recognises nothing. a fully connected network: learns as well as before
- `shuffle`: 6 by 6 image of a T, 20 bright pixels of 36. the same 36 pixels after one fixed shuffle, looks like noise
- why: each neuron = a weighted sum. inputs and weights shuffled by the same rule: same sum

$$
\sum_{i=1}^{n} w_i x_i = \sum_{i=1}^{n} w_{\pi(i)} \, x_{\pi(i)}
$$

- $x_i$ = input $i$. $w_i$ = its weight. $n$ = number of inputs. $\pi$ = the shuffle: place $i$ to place $\pi(i)$ (here a rule, not the number 3.14). both sides: the same $n$ products in another order
- so for every network trained on the plain images there is one, first-layer weights shuffled, equally good on the shuffled images
- training finds it just as easily. condition: starting weights drawn at random in the same way for every input, as is usual. single runs still differ by chance
- fails if: a different shuffle for each image, or training images shuffled and test images not
- so "ignores the spatial relationship" = nothing in the layer's design depends on where a pixel is

## The fix: small patches, the same weights everywhere. Figures `patch`, `handmade`
- one fix for both limits, two ideas
  - **local connectivity**, also called **sparse connections**: each output joined only to a small patch, such as 3 by 3 pixels, not the whole image. uses locality: nearby pixels are the strongly related ones
  - **parameter sharing**: the same few weights at every position
- both worked with numbers in the next post (link). keep it short here
- `patch`: 6 by 6 image, 16 outputs, two ways. left, fully connected: each neuron sees 36, $16 \times 36 = 576$ weights. right, 3 by 3 patches: each output sees 9, all 16 use the same 9 weights. dashed square = the next position of the same window, one pixel to the right. (weights only, no biases)
- why 16: a 3 by 3 window fits in 4 positions across and 4 down
- not a set of large tiles: not a $224 \times 224$ image cut into $32 \times 32$ blocks, each visited once. the kernel is small, a few pixels across, moves to every position, usually one pixel at a time, so neighbouring positions overlap (link, tour)
- outputs still grow with the image, one per position. the weights of the convolution layer do not

### Who designs the features
- before CNNs: an image classifier usually in two parts
  - features designed by hand: a histogram of the colours, or light and dark rectangles (link, convolution by hand)
  - a classifier trained on them: a support vector machine (SVM), or a shallow network
  - training could improve only the classifier
- a CNN: kernel values are weights, trained with the rest. one network learns the features and the decision
- `handmade`: top, image, features designed by hand, classifier (highlighted, the only trained part), "cat?". bottom, image, one CNN (highlighted, all trained), "cat?"

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $I(r, c)$ | "I of r, c": the intensity at row $r$, column $c$ |
| $x_i$, $w_i$ | "x i", "w i": input $i$ and its weight |
| $n$ | "n": the number of inputs |
| $\sum$ | "sum of": add the terms for every $i$ from 1 to $n$ |
| $\pi(i)$ | "pi of i": the place that the shuffle sends place $i$ to |

## To remember
- image = grid of numbers, shape height by width by channels. grayscale 1 channel, colour 3 (red, green, blue). 8 bits: 0 black to 255 white, often scaled to 0 to 1. $I(r, c)$. the shape in a simple grayscale image, such as a handwritten 8, can be read from the numbers. the raw grid is the image, not a feature map
- classification: one label per image. object recognition: a box, a label and a confidence score per object
- fully connected: one weight per input value per neuron. $224 \times 224 \times 3$: 150,528 for one neuron, 150,529,000 parameters for a layer of 1,000. slow, large, overfits easily
- fully connected ignores locality. neighbours = separate inputs. one fixed shuffle of every image's pixels: learns as well as before
- semantic gap: between the raw numbers and what the image shows
- the fix: local connectivity (sparse connections) and parameter sharing. weights of a convolution layer then do not depend on the image's height and width. a CNN also learns its features, older classifiers used hand-designed ones

## Test yourself
1. grayscale image 28 by 28. input values? parameters of a fully connected layer of 100 neurons on it? the same for a 50 by 50 grayscale image -> 784 values, $784 \times 100 + 100 = 78{,}500$: 78,400 weights, 100 biases. 2,500 values, $2{,}500 \times 100 + 100 = 250{,}100$
2. shape of a colour image 64 tall, 64 wide, how many numbers? range of each in 8 bits? -> $64 \times 64 \times 3$, 12,288. 0 to 255, $2^8 = 256$ values
3. which task, and what does the output give? (a) does this chest X-ray show a fracture? (b) mark every car in a street photo. (c) a bird, a flower or an elephant? -> (a) classification, two classes: one sigmoid output, the chance of a fracture. (b) object recognition: a box per car, label "car", a confidence score. (c) classification, three classes: three outputs, softmax
4. grayscale image 100 wide, flattened row by row, counting from 1. input number of pixel (5, 7)? of the pixel directly below? what does it say about how the layer sees them? -> $(5 - 1) \times 100 + 7 = 407$. (6, 7): 507, 100 places on. two unrelated inputs, two weights, nothing says they touch
5. every image, training and test, shuffled by the same fixed rule. the accuracy a fully connected network can reach? a person's? -> network: unchanged, inputs and weights shuffled by the same rule give the same sums. person: far worse, the shapes are gone
6. network for $32 \times 32 \times 3$ images, layer sizes $3{,}072 \to 500 \to 10$. parameters? (link, parameter counts) -> first layer $3{,}072 \times 500 + 500$ = 1,536,500. output $500 \times 10 + 10$ = 5,010. total 1,541,510, over 99% in the first layer. in the answer put the two layer counts on their own formula lines
7. draw from memory a 6 by 6 image read by fully connected neurons and by 3 by 3 patches, the two weight counts under it -> fully connected: 16 neurons, each joined to all 36, 576. patches: a 3 by 3 window at each of the 16 positions, the same 9 weights
