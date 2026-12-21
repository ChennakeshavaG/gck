---
title: "[Draft] Transfer learning, and what CNNs are used for"
date: 2026-12-20
description: "A CNN trained on a million photos already knows edges, textures and parts, so a new image task can reuse it and train only the layers it needs. How much to retrain depends on how much data the new task has and how much it looks like the old one."
---

The CNNs in use today are large: ResNet-50 has about 25 million weights, ResNet-152 about 60 million and VGG-16 about 138 million ([Residual connections, and the CNNs everyone builds on](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/)). Most projects have a few hundred or a few thousand labelled images and one machine. Transfer learning is how such projects still use a large CNN: they start from one that someone else has already trained.

## Why not train from scratch

Training from scratch means starting every weight at random and learning all of them from the new data. Data is the first problem. A network with 25 million parameters fitted to 500 images can learn each image by heart, so it overfits: it scores well on its training images and badly on new ones ([Fitting too little and too much: bias, variance and overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/)). Time and computing power are the second: every training step runs the forward and backward pass over every weight, and training takes many passes over the data. Networks designed for phones, such as MobileNet and EfficientNet-B0 (about 5 million parameters), are still too large for a small data set. A pre-trained start also often reaches higher accuracy than training from scratch, even when there is enough data.

The large networks were first trained on ImageNet. **ImageNet** is a public collection of photos, each labelled with the main object it shows. The version used for the ImageNet challenge, and for training most of these networks, has about 1.2 million training images in 1,000 classes, among them more than a hundred breeds of dog, and results on it are given as top-5 accuracy ([Scoring a multi-class model: per-class metrics, averages and top-K](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/06-scoring-a-multi-class-model/)).

A network trained on that many varied photos has learned features that are useful well beyond those 1,000 classes. Its first layer finds edges and colours: the 96 kernels of AlexNet's first layer, each $11 \times 11 \times 3$, look like short stripes at many angles and blobs of colour, and nobody designed them. Its middle layers find textures and parts, and its last layers combine them into ImageNet's classes ([How a CNN is built: layers of features, pooling, and the fully connected end](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/#features-built-in-layers) shows this build-up). An edge in a photo of a dog is the same kind of edge as in a photo of a machine part, so the early layers can be reused for almost any image task.

## Reusing a trained network

```figure
reuse
Top: a CNN trained on ImageNet, whose layers find edges, textures, parts and objects, and whose head picks one of 1,000 classes. Bottom: the network for a new task. Its layers start as copies of the trained ones, and only the head is new.
```

**Transfer learning** is using a model trained on one task, the source task, as the starting point for a related task, the target task. The trained model is called a **pre-trained model**. Here the source task is ImageNet classification, and the target task is the problem at hand, such as telling five dog breeds apart. Transfer learning works when the two tasks share low-level features, which is true of most tasks on ordinary photos. [A tour of the networks this course covers](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/) met the same idea for language models.

The recipe has two steps. First, keep every layer of the pre-trained network except its output layer, called the **head**, which picks one of ImageNet's 1,000 classes and is no use for five dog breeds. Second, add a new head with one output per new class, here five, followed by a softmax, and train it on the new data from random starting weights. Whether the kept layers train as well is the choice made in the next section.

A **frozen** layer is one whose weights are not updated during training: the gradient step skips it, so its weights stay as they came. In PyTorch, a common Python library for networks, the whole recipe for a ResNet-50 with every kept layer frozen is a few lines:

```python
import torch.nn as nn
from torchvision import models

model = models.resnet50(weights="IMAGENET1K_V2")   # pre-trained on ImageNet
for p in model.parameters():
    p.requires_grad = False                         # freeze every kept layer
model.fc = nn.Linear(model.fc.in_features, 5)       # new head, 2048 -> 5, trainable
```

`model.fc` is ResNet-50's head, and `requires_grad = False` is what freezes a layer. The new `nn.Linear` layer is created after the loop, so its weights are trainable. The head ends at the linear layer because PyTorch's cross-entropy loss applies the softmax itself.

## Three ways to reuse it

```figure
strategies
Three ways to reuse the network, and training every layer for comparison. Plain layers are frozen and keep their ImageNet weights; filled layers train. Feature extraction trains only the head, selective fine-tuning also the later layers, fine-tuning every layer with small steps, and the last row trains every layer, from a random start or from pre-trained weights.
```

**Feature extraction** freezes all the pre-trained layers and trains only the new head. The kept layers turn each image into a list of features, and the head learns to classify those features, the way a small network is trained on a table of columns. Frozen layers give the same output for the same image every time, so their output for each training image can be computed once and stored, and training then only runs the head over the stored features. This rules out random augmentation (described under practice below), since each changed copy of an image gives new features. That is the same trade as a cached query result: compute the expensive part once and read it many times.

**Fine-tuning** starts every layer from its pre-trained weights and trains all of them on the new data with a small learning rate. The pre-trained weights are already good, and the aim is to adjust them a little. A large learning rate takes large steps, which can wipe out what the layers learned on ImageNet ([The loss bowl, the learning rate, and one step by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/) shows what large steps do). A common practice is to train the new head first with the rest frozen, and only then fine-tune, so that the large errors of a random head do not send large gradients into the trained layers.

**Selective fine-tuning** sits between the two: freeze the early layers, which hold general features such as edges, and fine-tune the later layers, which hold features specific to ImageNet's classes. In the PyTorch example it is one more loop after the freeze, `for p in model.layer4.parameters(): p.requires_grad = True`, which unfreezes ResNet-50's last block of layers.

In everyday speech "fine-tuning" is used for all three. In the strict sense used here, training only a new head is feature extraction.

The number of parameters that train depends on where the network keeps its parameters. ResNet-50's last block gives 2,048 feature maps, and global average pooling turns each map into one number ([The 1 x 1 convolution, bottlenecks and the Inception module](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/)), so the head reads 2,048 numbers. A fully connected layer has $n_{in} \times n_{out}$ weights and $n_{out}$ biases ([Counting the parameters of a CNN, layer by layer](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/)):

$$
\begin{aligned}
\text{old head} &= 2048 \times 1000 + 1000 = 2{,}049{,}000 \\
\text{new head} &= 2048 \times 5 + 5 = 10{,}245
\end{aligned}
$$

Here $n_{in} = 2048$ is the number of features the head reads, and $n_{out}$ is its number of classes, 1,000 for ImageNet and 5 for the dog breeds. Of ResNet-50's 25 million parameters, about 23 million are kept and frozen, so feature extraction trains 10,245 parameters, under 0.05% of the network. In the small CNN of [Counting the parameters of a CNN, layer by layer](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/), the fully connected head holds 15,690 of the 21,546 parameters, about 73%. So there is no fixed share. Training "about a tenth of the parameters" is one possible case, for a network that keeps a tenth of its parameters in the layers being retrained.

## Which strategy fits

Two questions decide the strategy. The first is how much labelled data the new task has. With little data, few weights should train, because many weights fitted to few images overfit. With a lot of data, more of the network can be retrained safely. The second is how much the new images look like ImageNet's, which are ordinary colour photos of everyday objects. When they are similar, even the later, more specific features still fit, and the head alone can learn the new classes. When they differ, the later features fit the task poorly and must be retrained, while the earliest ones, edges and blobs, usually still help.

Before looking at the grid below, place these four tasks in it, by size and by similarity to ImageNet: 500 photos of 5 dog breeds; 1 million product photos for an online shop; 800 thermal-camera images of machine faults; 2 million multispectral satellite tiles.

```figure
grid
How much to retrain, by the size of the data set (across) and its similarity to ImageNet (down). Each cell holds the strategy that suits it.
```

- The 500 dog photos are small and similar: feature extraction. ImageNet holds more than a hundred dog breeds, so the frozen features already separate them, and 500 images are enough for a head of about ten thousand weights.
- The million shop photos are large and similar: fine-tune all layers with a small learning rate. That much data can adjust every layer without overfitting, and the pre-trained start shortens training.
- The 800 thermal images are small and different: selective fine-tuning. They show heat, not visible light, so the later features fit badly and need retraining, while the early ones still find edges. Training a whole network from scratch on 800 images would overfit them.
- The 2 million satellite tiles are large and different: train every layer. With 2 million images there is enough data to learn every layer, either from random weights (from scratch) or from pre-trained weights as a starting point, if they fit. Started from pre-trained weights, this differs from fine-tuning in how far the weights may move: fine-tuning keeps them close with a small learning rate, while 2 million different images can carry every layer a long way from where it started. Multispectral tiles record more bands of light than red, green and blue, so the pre-trained first layer, whose filters must have the depth of their input ([Convolution across colour channels, and stacks of feature maps](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/)), does not fit them; a common fix widens that one layer and keeps the rest pre-trained.

The grid has no fixed numbers on its edges: whether 800 images is "small" depends on how many classes there are and how hard they are to tell apart. A data set between small and large moves the choice towards the middle: the more data, the more layers are unfrozen.

## What CNNs are used for

```figure
tasks
The same scene of a dog and a ball, three ways. Classification gives one label for the whole image. Detection gives a box and a label for each object. Segmentation gives a class to every pixel, the dog's cells and the ball's cells.
```

Image classification gives one label to a whole image ([Images as numbers, and why a fully connected network fails on them](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network/)). The network is a stack of convolution layers, then global average pooling or a fully connected end, then a softmax over the classes, trained with cross-entropy ([Categorical cross-entropy: the loss for K classes](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/)) and scored by accuracy or top-$K$ accuracy. Examples are ImageNet, CIFAR-10 (60,000 colour images of $32 \times 32 \times 3$ in 10 classes) and diagnosis from a medical image.

Object detection, met in [Images as numbers, and why a fully connected network fails on them](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network/), finds every object in an image and gives each a bounding box and a class label. Detectors come in two kinds. Two-stage detectors, the R-CNN family (R-CNN, Fast R-CNN, Faster R-CNN), first propose regions likely to hold an object and then classify each region. One-stage detectors, such as YOLO and SSD, predict all the boxes and classes in one pass over the image, which is faster and suits real-time use such as video. The hard parts are objects of very different sizes in one image, and speed.

**Semantic segmentation** gives a class to every pixel of the image, so its output is a grid the size of the input. Fully convolutional networks (FCN) do this with convolution layers only, so the output stays a grid and is never flattened. U-Net shrinks the image into features and scales them back up, with skip connections carrying fine detail across ([Residual connections, and the CNNs everyone builds on](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/)). DeepLab uses dilated convolution to see a wide area without shrinking the grid ([Dilated convolution: a wider view for the same weights](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/05-dilated-convolution/)). Segmentation is used in medical imaging (which pixels are a tumour), self-driving cars (which pixels are road) and satellite images (which pixels are buildings or fields).

Detection and segmentation networks are usually built on a classification CNN such as ResNet, pre-trained on ImageNet and used as the **backbone**: the part that turns the image into feature maps, with layers for boxes or pixel labels added on top. So transfer learning is part of these tasks too.

CNNs are used for much more:

| Use | Input | Output |
| --- | --- | --- |
| face recognition | a face | whose face it is ([Convolution by hand: a kernel, its feature map, and why it needs so few weights](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/#kernels-as-patterns-finding-a-face)) |
| style transfer | a photo and a painting | the photo in the painting's style |
| image generation (GANs, VAEs) | random numbers | a new image |
| super-resolution | a small or blurred image | a sharper, larger one |
| text classification | a sentence as word vectors | a class, such as positive or negative |
| speech and music | sound as a grid of time by frequency | words, or a kind of music |
| time series | a sequence of readings | a forecast or a class, with 1D convolution |
| graphs | nodes and their links | a class per node, with graph convolution |

GANs (generative adversarial networks) and VAEs (variational autoencoders) are networks that learn to generate new images like the ones they were trained on. A 1D convolution slides a kernel along one axis only, time, in place of the two axes of an image. A graph convolution combines each node's values with its neighbours' values, the way an image convolution combines each pixel with the pixels around it.

## Training a CNN well in practice

```figure
augment
One training image and four changed copies: flipped, rotated, cropped and dimmer. Each copy keeps the label "house", so the network sees five examples where there was one.
```

**Data augmentation** makes more training examples from the ones there are, by changes that keep the label: flipping, rotating, cropping, shifting, and changing brightness, contrast or colour (colour jittering). A network that has seen houses at slight angles and in dim light recognises them that way at test time, so augmentation reduces overfitting. It is usually applied at random as images are loaded, so each epoch (one pass through all the training images, as in [Using the trained model, and learning that generalises](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/#generalising-on-the-four-points)) sees slightly different copies, and only to the training set. A change must keep the label: a photo of a cat flipped left to right is still a cat, but a handwritten 6 turned upside down is a 9.

The rest of the practice is mostly what earlier weeks taught, applied to images:

- Scale pixel values to 0 to 1, or standardise each channel to mean 0 and spread 1 ([Feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/)). With a pre-trained model, use exactly the scaling it was trained with, or its first layer sees numbers unlike any it learned from.
- Keep separate training, validation and test sets ([Judging a model, and the machine learning workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/)), and watch for classes of very different sizes ([Sampling, and imbalanced data](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/05-sampling-and-imbalanced-data/)).
- Start with a simple network and add layers only while the validation score improves. Lower the learning rate as training goes on, and stop early when the validation loss turns up ([Depth, width and designing a network that trains well](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/)).

The common faults have known signs and known remedies:

| Sign | Fault | Remedies |
| --- | --- | --- |
| high training accuracy, much lower validation accuracy | overfitting | more data, augmentation, dropout, L2 regularization ([Regularization, and ridge regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/)) |
| poor accuracy on both | underfitting | a larger model, longer training, less regularization |
| early layers barely change, or the loss jumps to infinity | vanishing or exploding gradients ([Choosing activation functions: slopes, the vanishing gradient and ReLU](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/)) | careful starting weights, batch normalization, residual connections, clipping gradients that grow too large |
| training is slow or runs out of memory | cost | a batch size that fits memory, mixed precision, a compressed model |

Dropout and batch normalization are explained in [Using the trained model, and learning that generalises](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/). Mixed precision does most of the arithmetic with 16-bit numbers in place of 32-bit ones, which halves the memory they take and runs faster on GPUs built for it. Model compression makes a trained network smaller, for example by storing its weights with fewer bits or removing weights near zero.

To practise, build a small CNN from scratch on CIFAR-10, try a few architectures on it, then adapt a pre-trained network to a new task, and see how much augmentation helps each.

## What to remember

- Transfer learning starts a new task from a network trained on another, usually ImageNet: about 1.2 million photos in 1,000 classes, scored by top-5 accuracy.
- It works because early layers learn general features (edges, colours, textures) that suit almost any image task; later layers are more specific to the source task.
- The recipe: keep the pre-trained layers, replace the head with one that has an output per new class, and train. Frozen layers keep their weights.
- Feature extraction trains only the head; selective fine-tuning also the later layers; fine-tuning every layer with a small learning rate, so the trained weights are adjusted and not wiped out.
- Small and similar data: feature extraction. Large and similar: fine-tune all. Small and different: selective fine-tuning. Large and different: train every layer.
- How many parameters train depends on the network: 10,245 of about 25 million for a 5-class head on ResNet-50, but 73% for a small CNN whose fully connected end holds most of its parameters.
- Classification gives one label per image, detection a box and a label per object, segmentation a class per pixel. Detection and segmentation usually sit on a pre-trained backbone.
- Data augmentation makes new training images by changes that keep the label, and reduces overfitting.

## Test yourself

1. Choose a strategy for each, and say why: (a) 1,500 photos of 10 kinds of garden bird; (b) 400 grayscale ultrasound scans sorted into normal and abnormal; (c) 5 million street photos labelled with 50 kinds of road sign.
2. A ResNet-50 is used for feature extraction on a task with 12 classes. How many parameters does the new head have, and roughly what share of the network trains?
3. Say whether each is classification, detection or segmentation: (a) count the cars in a car-park photo and show where each is; (b) mark every pixel of a brain scan that belongs to a tumour; (c) say whether a leaf in a photo is diseased.
4. A model that reads handwritten digits is trained with these augmentations: small rotations, small shifts, flips left to right, and turning upside down. Which ones are wrong, and why?
5. After fine-tuning, a network scores 99% on its training images and 70% on its validation images. Name the fault and give two remedies. Would raising the learning rate help?
6. From earlier weeks: ImageNet results are given as top-5 accuracy. Say what top-5 accuracy counts, and why it suits ImageNet better than plain accuracy.
7. Draw the strategies figure from memory for a network of four convolution blocks and a head: mark the frozen and the training parts for feature extraction, selective fine-tuning and fine-tuning.

> **Answers.**
>
> 1. (a) Feature extraction: birds are ordinary photos of the kind ImageNet holds, and 1,500 images suit a small trained head. (b) Selective fine-tuning: few images, and ultrasound looks nothing like ImageNet's photos, so the later layers need retraining while the early edge detectors still help; the single grey channel can be copied into three to fit the first layer. (c) Fine-tune all layers with a small learning rate: there is plenty of data, and street photos are close to ImageNet.
> 2. $2048 \times 12 + 12 = 24{,}588$ parameters. The rest of the network, about 23 million parameters, is frozen, so about 0.1% trains.
> 3. (a) Detection: a box and a label per car, and the count is the number of boxes. (b) Segmentation: a class for every pixel. (c) Classification: one label for the whole image.
> 4. Flipping and turning upside down are wrong: they change the label. A flipped 2 or 3 is not a digit at all, and an upside-down 6 is a 9. Small rotations and small shifts keep the digit the same and are fine.
> 5. Overfitting. Remedies: more data, augmentation, dropout, L2 regularization, or freezing more layers so fewer weights train. Raising the learning rate would not help: large steps disturb the pre-trained weights and do nothing about the gap between training and validation.
> 6. A prediction counts as correct when the true class is among the five classes the network rates most likely. ImageNet has 1,000 classes, many alike (over a hundred dog breeds), and many photos show more than one object, so a reasonable second or third guess should not count as a plain miss.
> 7. Each row is five boxes: conv 1 to conv 4 and the head. Feature extraction: four frozen boxes and a training head. Selective fine-tuning: the first two (or three) frozen, the rest training. Fine-tuning: all five training, with a small learning rate.

## Figures

```html figure=reuse
<svg viewBox="0 0 300 186" role="img" aria-label="Two networks, one above the other, each a chain of four convolution blocks and a head. Top, trained on ImageNet: the blocks find edges, textures, parts and objects, and the head, drawn dashed and marked removed, picks one of 1,000 classes. Arrows run down from each top block to the block below, marked copied weights. Bottom, the new task of 5 dog breeds: the same four blocks and a new, highlighted head with 5 outputs.">
  <style>.reuse-new { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .reuse-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; }</style>
  <defs><marker id="reuse-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="16">pre-trained</text>
  <rect class="fig-box" id="reuse-a1" x="8.5" y="26.5" width="42" height="36" rx="4"/>
  <rect class="fig-box" id="reuse-a2" x="64.5" y="26.5" width="42" height="36" rx="4"/>
  <rect class="fig-box" id="reuse-a3" x="120.5" y="26.5" width="42" height="36" rx="4"/>
  <rect class="fig-box" id="reuse-a4" x="176.5" y="26.5" width="42" height="36" rx="4"/>
  <rect class="reuse-old" id="reuse-a5" x="232.5" y="26.5" width="60" height="36" rx="4"/>
  <path class="fig-line" d="M50.5 44.5 H64.5" marker-end="url(#reuse-arrow)" data-to="reuse-a2"/>
  <path class="fig-line" d="M106.5 44.5 H120.5" marker-end="url(#reuse-arrow)" data-to="reuse-a3"/>
  <path class="fig-line" d="M162.5 44.5 H176.5" marker-end="url(#reuse-arrow)" data-to="reuse-a4"/>
  <path class="fig-line" d="M218.5 44.5 H232.5" marker-end="url(#reuse-arrow)" data-to="reuse-a5"/>
  <text class="fig-note" x="262.5" y="41" text-anchor="middle">1,000</text>
  <text class="fig-note" x="262.5" y="55" text-anchor="middle">classes</text>
  <text class="fig-note" x="29.5" y="78" text-anchor="middle">edges</text>
  <text class="fig-note" x="85.5" y="78" text-anchor="middle">textures</text>
  <text class="fig-note" x="141.5" y="78" text-anchor="middle">parts</text>
  <text class="fig-note" x="197.5" y="78" text-anchor="middle">objects</text>
  <text class="fig-note" x="262.5" y="78" text-anchor="middle">removed</text>
  <path class="fig-line" d="M29.5 84 V100.5" marker-end="url(#reuse-arrow)" data-to="reuse-b1"/>
  <path class="fig-line" d="M85.5 84 V100.5" marker-end="url(#reuse-arrow)" data-to="reuse-b2"/>
  <path class="fig-line" d="M141.5 84 V100.5" marker-end="url(#reuse-arrow)" data-to="reuse-b3"/>
  <path class="fig-line" d="M197.5 84 V100.5" marker-end="url(#reuse-arrow)" data-to="reuse-b4"/>
  <rect class="fig-box" id="reuse-b1" x="8.5" y="100.5" width="42" height="36" rx="4"/>
  <rect class="fig-box" id="reuse-b2" x="64.5" y="100.5" width="42" height="36" rx="4"/>
  <rect class="fig-box" id="reuse-b3" x="120.5" y="100.5" width="42" height="36" rx="4"/>
  <rect class="fig-box" id="reuse-b4" x="176.5" y="100.5" width="42" height="36" rx="4"/>
  <rect class="reuse-new" id="reuse-b5" x="232.5" y="100.5" width="60" height="36" rx="4"/>
  <path class="fig-line" d="M50.5 118.5 H64.5" marker-end="url(#reuse-arrow)" data-to="reuse-b2"/>
  <path class="fig-line" d="M106.5 118.5 H120.5" marker-end="url(#reuse-arrow)" data-to="reuse-b3"/>
  <path class="fig-line" d="M162.5 118.5 H176.5" marker-end="url(#reuse-arrow)" data-to="reuse-b4"/>
  <path class="fig-line" d="M218.5 118.5 H232.5" marker-end="url(#reuse-arrow)" data-to="reuse-b5"/>
  <text class="fig-text" x="262.5" y="115" text-anchor="middle">5</text>
  <text class="fig-text" x="262.5" y="129" text-anchor="middle">breeds</text>
  <text class="fig-note" x="113.5" y="152" text-anchor="middle">copied weights</text>
  <text class="fig-text" x="262.5" y="152" text-anchor="middle">new head</text>
  <text class="fig-text" x="8" y="176">new task</text>
</svg>
```

```html figure=strategies
<svg viewBox="0 0 300 264" role="img" aria-label="Four rows, each the same network of conv 1 to conv 4 and a head, drawn as five segments, with a key under the column names: plain means frozen, filled means trains. Feature extraction: four frozen segments and a training head. Selective fine-tuning: conv 1 and conv 2 frozen, conv 3, conv 4 and the head training. Fine-tuning: all five training, with small steps. Train every layer: all five training, from a random start or from pre-trained weights.">
  <style>.strategies-on { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="38" y="16" text-anchor="middle">conv 1</text>
  <text class="fig-note" x="94" y="16" text-anchor="middle">conv 2</text>
  <text class="fig-note" x="150" y="16" text-anchor="middle">conv 3</text>
  <text class="fig-note" x="206" y="16" text-anchor="middle">conv 4</text>
  <text class="fig-note" x="262" y="16" text-anchor="middle">head</text>
  <rect class="fig-box" x="12.5" y="27.5" width="16" height="10" rx="2"/>
  <text class="fig-note" x="34" y="36">frozen</text>
  <rect class="strategies-on" x="80.5" y="27.5" width="16" height="10" rx="2"/>
  <text class="fig-note" x="102" y="36">trains</text>
  <g transform="translate(0 18)">
  <text class="fig-text" x="12" y="38">feature extraction</text>
  <rect class="fig-box" x="12.5" y="46.5" width="51" height="24" rx="3"/>
  <rect class="fig-box" x="68.5" y="46.5" width="51" height="24" rx="3"/>
  <rect class="fig-box" x="124.5" y="46.5" width="51" height="24" rx="3"/>
  <rect class="fig-box" x="180.5" y="46.5" width="51" height="24" rx="3"/>
  <rect class="strategies-on" x="236.5" y="46.5" width="51" height="24" rx="3"/>
  <text class="fig-text" x="12" y="94">selective fine-tuning</text>
  <rect class="fig-box" x="12.5" y="102.5" width="51" height="24" rx="3"/>
  <rect class="fig-box" x="68.5" y="102.5" width="51" height="24" rx="3"/>
  <rect class="strategies-on" x="124.5" y="102.5" width="51" height="24" rx="3"/>
  <rect class="strategies-on" x="180.5" y="102.5" width="51" height="24" rx="3"/>
  <rect class="strategies-on" x="236.5" y="102.5" width="51" height="24" rx="3"/>
  <text class="fig-text" x="12" y="150">fine-tuning</text>
  <text class="fig-note" x="288" y="150" text-anchor="end">small steps</text>
  <rect class="strategies-on" x="12.5" y="158.5" width="51" height="24" rx="3"/>
  <rect class="strategies-on" x="68.5" y="158.5" width="51" height="24" rx="3"/>
  <rect class="strategies-on" x="124.5" y="158.5" width="51" height="24" rx="3"/>
  <rect class="strategies-on" x="180.5" y="158.5" width="51" height="24" rx="3"/>
  <rect class="strategies-on" x="236.5" y="158.5" width="51" height="24" rx="3"/>
  <text class="fig-text" x="12" y="206">train every layer</text>
  <text class="fig-note" x="288" y="206" text-anchor="end">random or pre-trained</text>
  <rect class="strategies-on" x="12.5" y="214.5" width="51" height="24" rx="3"/>
  <rect class="strategies-on" x="68.5" y="214.5" width="51" height="24" rx="3"/>
  <rect class="strategies-on" x="124.5" y="214.5" width="51" height="24" rx="3"/>
  <rect class="strategies-on" x="180.5" y="214.5" width="51" height="24" rx="3"/>
  <rect class="strategies-on" x="236.5" y="214.5" width="51" height="24" rx="3"/>
  </g>
</svg>
```

```html figure=grid
<svg viewBox="0 0 300 136" role="img" aria-label="A two by two grid. Across: small data set, large data set. Down: similar to ImageNet, different. Small and similar: feature extraction. Large and similar: fine-tune all layers. Small and different: selective fine-tuning. Large and different: train every layer.">
  <text class="fig-text" x="98" y="16" text-anchor="middle">small data set</text>
  <text class="fig-text" x="230" y="16" text-anchor="middle">large data set</text>
  <text class="fig-text" x="20" y="50" text-anchor="middle" transform="rotate(-90 20 50)">similar</text>
  <text class="fig-text" x="20" y="102" text-anchor="middle" transform="rotate(-90 20 102)">different</text>
  <rect class="fig-box" x="32.5" y="24.5" width="132" height="52"/>
  <rect class="fig-box" x="164.5" y="24.5" width="132" height="52"/>
  <rect class="fig-box" x="32.5" y="76.5" width="132" height="52"/>
  <rect class="fig-box" x="164.5" y="76.5" width="132" height="52"/>
  <text class="fig-text" x="42" y="46">feature</text>
  <text class="fig-text" x="42" y="60">extraction</text>
  <text class="fig-text" x="174" y="46">fine-tune</text>
  <text class="fig-text" x="174" y="60">all layers</text>
  <text class="fig-text" x="42" y="98">selective</text>
  <text class="fig-text" x="42" y="112">fine-tuning</text>
  <text class="fig-text" x="174" y="98">train every</text>
  <text class="fig-text" x="174" y="112">layer</text>
</svg>
```

```html figure=tasks
<svg viewBox="0 0 300 228" role="img" aria-label="Three copies of the same small scene, a dog on the left and a ball on the right, one above the other. Classification: the scene, with one label for the whole image, dog. Object detection: the same scene with a highlighted box around the dog labelled dog and a box around the ball labelled ball. Semantic segmentation: the scene as a grid of cells, the cells covered by the dog highlighted and the cells covered by the ball shaded, so every pixel has a class.">
  <style>.tasks-ink { fill: none; stroke: var(--muted); stroke-width: 1.5; } .tasks-box { fill: none; stroke: var(--accent); stroke-width: 1.5; } .tasks-dog { fill: var(--accent); fill-opacity: 0.35; } .tasks-ball { fill: var(--fg); fill-opacity: 0.3; } .tasks-grid { fill: none; stroke: var(--line); stroke-width: 0.5; }</style>
  <rect class="fig-box" x="8.5" y="8.5" width="96" height="60"/>
  <ellipse class="tasks-ink" cx="36" cy="48" rx="18" ry="9"/>
  <circle class="tasks-ink" cx="58" cy="38" r="7"/>
  <path class="tasks-ink" d="M23 54 h6 v10 h-6 z M43 54 h6 v10 h-6 z M54 33 L56 27 L60 32 M18 46 L11 39"/>
  <circle class="tasks-ink" cx="86" cy="58" r="6"/>
  <text class="fig-text" x="116" y="22">classification</text>
  <text class="fig-note" x="116" y="40">one label for the</text>
  <text class="fig-note" x="116" y="54">whole image: dog</text>
  <rect class="fig-box" x="8.5" y="84.5" width="96" height="60"/>
  <ellipse class="tasks-ink" cx="36" cy="124" rx="18" ry="9"/>
  <circle class="tasks-ink" cx="58" cy="114" r="7"/>
  <path class="tasks-ink" d="M23 130 h6 v10 h-6 z M43 130 h6 v10 h-6 z M54 109 L56 103 L60 108 M18 122 L11 115"/>
  <circle class="tasks-ink" cx="86" cy="134" r="6"/>
  <rect class="tasks-box" x="10.5" y="100.5" width="56" height="42"/>
  <rect class="tasks-box" x="78.5" y="126.5" width="16" height="16"/>
  <text class="fig-text" x="12" y="97">dog</text>
  <text class="fig-text" x="100" y="122" text-anchor="end">ball</text>
  <text class="fig-text" x="116" y="98">object detection</text>
  <text class="fig-note" x="116" y="116">a box and a label</text>
  <text class="fig-note" x="116" y="130">for each object</text>
  <rect class="fig-box" x="8.5" y="160.5" width="96" height="60"/>
  <path class="tasks-dog" d="M50 184h6v6h-6z M56 184h6v6h-6z M26 190h6v6h-6z M32 190h6v6h-6z M38 190h6v6h-6z M44 190h6v6h-6z M50 190h6v6h-6z M56 190h6v6h-6z M20 196h6v6h-6z M26 196h6v6h-6z M32 196h6v6h-6z M38 196h6v6h-6z M44 196h6v6h-6z M50 196h6v6h-6z M20 202h6v6h-6z M26 202h6v6h-6z M32 202h6v6h-6z M38 202h6v6h-6z M44 202h6v6h-6z M20 208h6v6h-6z M26 208h6v6h-6z M44 208h6v6h-6z"/>
  <path class="tasks-ball" d="M80 202h6v6h-6z M86 202h6v6h-6z M80 208h6v6h-6z M86 208h6v6h-6z"/>
  <path class="tasks-grid" d="M14 160 V220 M20 160 V220 M26 160 V220 M32 160 V220 M38 160 V220 M44 160 V220 M50 160 V220 M56 160 V220 M62 160 V220 M68 160 V220 M74 160 V220 M80 160 V220 M86 160 V220 M92 160 V220 M98 160 V220 M8 166 H104 M8 172 H104 M8 178 H104 M8 184 H104 M8 190 H104 M8 196 H104 M8 202 H104 M8 208 H104 M8 214 H104"/>
  <ellipse class="tasks-ink" cx="36" cy="200" rx="18" ry="9"/>
  <circle class="tasks-ink" cx="58" cy="190" r="7"/>
  <path class="tasks-ink" d="M23 206 h6 v10 h-6 z M43 206 h6 v10 h-6 z M54 185 L56 179 L60 184 M18 198 L11 191"/>
  <circle class="tasks-ink" cx="86" cy="210" r="6"/>
  <text class="fig-text" x="116" y="174">semantic segmentation</text>
  <text class="fig-note" x="116" y="192">a class for each pixel:</text>
  <text class="fig-note" x="116" y="206">dog, ball or neither</text>
</svg>
```

```html figure=augment
<svg viewBox="0 0 300 104" role="img" aria-label="Five small squares in a row, each holding a simple drawing of a house with a door on one side and a window on the other. Original. Flipped: the door and window swap sides. Rotated: the house tilted. Cropped: a closer view, cut off at the edges. Dimmer: the same house, fainter. Below: every copy keeps the label house.">
  <style>.augment-ink { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-linejoin: round; }</style>
  <defs><clipPath id="augment-clip"><rect x="188" y="8" width="48" height="48"/></clipPath></defs>
  <rect class="fig-box" x="8.5" y="8.5" width="48" height="48"/>
  <rect class="fig-box" x="68.5" y="8.5" width="48" height="48"/>
  <rect class="fig-box" x="128.5" y="8.5" width="48" height="48"/>
  <rect class="fig-box" x="188.5" y="8.5" width="48" height="48"/>
  <rect class="fig-box" x="248.5" y="8.5" width="48" height="48"/>
  <path class="augment-ink" d="M17 30 L32 16 L47 30 Z M20 30 h24 v18 h-24 z M23 38 h6 v10 h-6 z M35 34 h6 v6 h-6 z"/>
  <path class="augment-ink" d="M77 30 L92 16 L107 30 Z M80 30 h24 v18 h-24 z M95 38 h6 v10 h-6 z M83 34 h6 v6 h-6 z"/>
  <path class="augment-ink" transform="rotate(20 152 32)" d="M137 30 L152 16 L167 30 Z M140 30 h24 v18 h-24 z M143 38 h6 v10 h-6 z M155 34 h6 v6 h-6 z"/>
  <g clip-path="url(#augment-clip)"><path class="augment-ink" transform="translate(212 32) scale(1.6) translate(-212 -32)" d="M197 30 L212 16 L227 30 Z M200 30 h24 v18 h-24 z M203 38 h6 v10 h-6 z M215 34 h6 v6 h-6 z"/></g>
  <path class="augment-ink" opacity="0.4" d="M257 30 L272 16 L287 30 Z M260 30 h24 v18 h-24 z M263 38 h6 v10 h-6 z M275 34 h6 v6 h-6 z"/>
  <text class="fig-note" x="32" y="72" text-anchor="middle">original</text>
  <text class="fig-note" x="92" y="72" text-anchor="middle">flipped</text>
  <text class="fig-note" x="152" y="72" text-anchor="middle">rotated</text>
  <text class="fig-note" x="212" y="72" text-anchor="middle">cropped</text>
  <text class="fig-note" x="272" y="72" text-anchor="middle">dimmer</text>
  <text class="fig-text" x="150" y="94" text-anchor="middle">same label: house</text>
</svg>
```
