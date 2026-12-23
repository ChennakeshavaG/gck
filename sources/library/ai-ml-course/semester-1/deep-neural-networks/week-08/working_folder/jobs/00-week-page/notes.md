D = /library/ai-ml-course/semester-1/deep-neural-networks (write links in full)
R = /library/ai-ml-course/semester-1/mid-sem-revision (write links in full)

## Around the week
- Week before: D/week-07/ : started convolutional networks (CNNs). Images as grids of numbers, a kernel worked by hand, how a CNN is built.
- This week finishes CNNs, mostly through numbers: every numerical problem shared for the topic is worked in the post whose idea it tests.
- The order of the week: one block by hand (convolution, ReLU, pooling); many channels; sizes, the receptive field and dilation; parameter counts; how kernels are learned; then the designs built from these parts (1 by 1 convolutions, Inception, residual connections, the well-known CNNs) and reusing a trained network.
- Ideas from week 7 get a one-line reminder and a link. Read the pages in order.
- Leads to: week 9, recurrent networks, for data that comes as a sequence. (No page for it yet: name it, no link.)

## What the reader can do
- compute a feature map by hand, apply ReLU, and pool it with max or average pooling
- convolve one filter over an input with several channels, and say what sets the number of output channels
- find the output size of a convolution or pooling layer for any kernel size k, stride s and padding p, and choose the padding that keeps the size
- work backwards from the sizes to a missing kernel size or number of filters
- trace the receptive field through a stack of layers, with and without pooling, and say why small kernels are stacked
- say what a dilated convolution changes, compute its effective kernel size, and choose between it and a strided one
- count the parameters of every layer of a CNN, say where most of them sit, and work out the memory of a layer's output
- compute the gradient of a kernel, and send a gradient back through max and average pooling
- say what a 1 by 1 convolution does, and work out the saving of a bottleneck and of an Inception module
- explain how a residual connection helps a deep network train, and trace LeNet-5, AlexNet, VGG and ResNet
- choose between feature extraction, fine-tuning and training from scratch for a new image task

## Class notes differ
Post "Convolution, ReLU and pooling, one step at a time": D/week-08/01-convolution-relu-and-pooling-step-by-step/
- The kernel with rows -1, 0, 1 finds horizontal edges. Class called it a vertical edge detector.
- Three values in the slides' two feature maps are wrong, and so is one pooled result. For the vertical-line filter, max pooling after ReLU gives rows 0 1 and 0 3; the slides print 0 0 and 0 3.
Post "Convolution across colour channels, and stacks of feature maps": D/week-08/02-convolution-across-channels/
- When the side halves and the channels double, height times width times channels halves. A slide says it stays about constant. What stays constant is the number of multiplications per layer.
Post "Stride, padding and the output-size formula": D/week-08/03-stride-padding-and-output-size/
- Valid padding is no padding; same padding keeps the size at stride 1. Class first named them the other way round.
- The + 1 in the output size counts the kernel's first position. Class called it the bias. The bias is the + 1 in the parameter count.
- Pooling keeps the depth. Class said it doubles the filters; the convolution after it does that.
- An image that is not square does not need padding for that reason: work out height and width separately.
Post "The receptive field: how much of the image one value sees": D/week-08/04-the-receptive-field/
- Two 3 by 3 layers at stride 1 see 5 by 5. A slide draws 7 by 7. At stride 1 the field grows by the same amount each layer; it does not double.
Post "Dilated convolution: a wider view for the same weights": D/week-08/05-dilated-convolution/
- Networks usually keep ordinary convolutions first and dilate in later layers. Class gave dilating from the first layer as the rule for simple images; it is an option when the finest detail matters little.
Post "Counting the parameters of a CNN, layer by layer": D/week-08/06-counting-parameters-in-a-cnn/
- A fully connected layer has one bias per output, not per input. 63 inputs and 10 outputs give 640 parameters, not 693.
- The slope of softmax has two cases: a class's own score, and another class's score. Class gave only the first.
Post "How a CNN learns its kernels: backpropagation through convolution and pooling": D/week-08/07-how-a-cnn-learns-its-kernels/
- A 3 by 3 kernel of nine 0.25s gives 2.25 times the average. The shared walkthrough says it averages.
Post "The 1 x 1 convolution, bottlenecks and the Inception module": D/week-08/08-one-by-one-convolution-and-inception/
- A 1 by 1 convolution changes the number of channels, never the height and width (at stride 1). Class tied it to upsampling.
- The two costly Inception branches fall from 391.8 to 119.2 million multiplications. The slide says 118, from rounded parts.
- Inception v4 has no residual connections; Inception-ResNet has them. A slide gives them to v4.
Post "Residual connections, and the CNNs everyone builds on": D/week-08/09-residual-connections-and-famous-cnns/
- ResNet-152 has about 60 million parameters. Class said 120 million.
- ResNet-101's stages have 3, 4, 23 and 3 blocks. A slide prints other numbers.
- The bottleneck block has 16.9 times fewer parameters than the basic block on 256 channels. One solved problem prints 16.8.
- Parameters grow in proportion to depth. A slide says more slowly.
- A residual block with F = 0 passes its input on unchanged only when the input has no negative values, because a ReLU follows the addition. In a real ResNet that holds.
Post "Transfer learning, and what CNNs are used for": D/week-08/10-transfer-learning-and-what-cnns-are-used-for/
- The ImageNet benchmark has 1,000 classes. Class said ten thousand.
- Networks for phones, such as MobileNet, have a few million parameters. Class said a few thousand.
- Fine-tuning trains whatever share of the parameters the task needs. One tenth, said in class, is one example.
- Small data that differs from ImageNet: selective fine-tuning. One slide also offers training from scratch, which would very likely overfit.

## Exam
- Mid-semester exam: closed book, sessions 1 to 8. This is the last of them. The syllabus runs up to convolutional neural networks.
- No past mid-sem paper asked about CNNs (seven looked at). All seven end-sem papers did. So prepare them: the question forms below come from the end-sems.
- Said in class: numerical problems like the ones worked this week will be in the exam. The architecture, meaning where each convolution and pooling sits, will be given.
- The order to study in, said in class: first parameter counts, pooling sizes and the output size; then the gradient of a kernel (less likely, but go through one worked example); then the receptive field.
- Three formulas marked as important in class. Know them by heart, with the parameter count:
  - output size: \lfloor (n + 2p - k)/s \rfloor + 1
  - receptive field: RF_l = RF_{l-1} + (k_l - 1) J_{l-1}, with jump J_l = J_{l-1} s_l
  - effective kernel size at dilation rate r: k + (k - 1)(r - 1)
  - parameters of a convolution layer: (k \cdot k \cdot C_{in} + 1) \cdot C_{out}
  (put each on its own line as a displayed formula, or keep it short)
- Asked most in the end-sems, sizes and parameters:
  - output size after each layer (3 to 4 of 40, three papers; also part of a larger question in March 2026)
  - a full table of sizes, weights and biases (8 of 30)
  - the parameters of one convolution layer; the flattened length; the first fully connected layer
  - missing kernel sizes and filter counts in Keras code, from the output sizes (8 of 30)
  - an extra input channel: the new count, and which layers change
  Worked in D/week-08/03-stride-padding-and-output-size/ and D/week-08/06-counting-parameters-in-a-cnn/
- Convolution and pooling by hand: a 3 by 3 matrix with a 2 by 2 filter (2 of 40); max against average pooling (1 of 40).
- Parameters of a Network in Network block, a convolution followed by 1 by 1 convolutions (5 and 6 of 30).
- Transfer learning or training from scratch, with reasons, and the parameters of the new last layers (5 of 120).
- In words: why a CNN suits images; stride against pooling; the receptive field, and why a smaller image hurts; replacing flatten and the fully connected layer by a convolution.
- Mistakes that cost marks: leaving out the input channels; using the image's 3 channels in a later layer; not rounding the output size down; giving pooling parameters; one bias per input in a fully connected layer.
- If a question does not say what each layer of a block reads, state your reading beside the count.
- The well-known networks: class first said their details are not needed, and later asked to remember their layers and parameter counts. A sensible middle: know each one's main idea, its depth and its rough parameter count, and be able to trace LeNet-5 with the formulas. The table is in D/week-08/09-residual-connections-and-famous-cnns/#six-networks-1998-to-2015
- Practise:
  - the shapes, weights and biases of a small CNN, in separate columns: D/week-08/06-counting-parameters-in-a-cnn/#weights-and-biases-in-separate-columns
  - the six output sizes in D/week-08/03-stride-padding-and-output-size/#output-sizes-in-well-known-networks
  - the missing settings in D/week-08/03-stride-padding-and-output-size/#working-backwards-from-the-sizes
  - one receptive field through a pooling layer: 3, 4, 8, 12
  - one kernel gradient: D/week-08/07-how-a-cnn-learns-its-kernels/#the-gradient-of-one-kernel-weight
- Then: R/02-deep-neural-networks/#block-7-convolutional-networks is block 7 of "Deep Neural Networks: mid-sem revision", with a practice question on each of the three CNN topics. R/06-deep-neural-networks-practice-paper/ is "Deep Neural Networks: practice paper for the mid-sem", a full paper on the other topics; it has no CNN question, like the past mid-sems.
