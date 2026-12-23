---
title: "Transfer learning, and what CNNs are used for"
date: 2026-12-20
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "A CNN trained on a million photos already knows edges, textures and parts. A new image task reuses that network and trains only the layers it needs. How much to retrain depends on data size and similarity."
---

You have a task: tell five dog breeds apart from photos. You have 500 labelled images and one machine. The well-known CNNs that do well on image tasks are large. ResNet-50 has 25.6 million parameters. ResNet-152 has about 60 million. VGG-16 has about 138 million. (These architectures, along with [LeNet, AlexNet and U-Net](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/), were covered in an earlier post.) Training any of them from scratch on 500 images is a bad idea, and the reason is worth understanding.

## Why not train from scratch

Training from scratch means every weight starts at a random value and all learning comes from the new data alone. With 25.6 million parameters and 500 images, the network has enough capacity to memorize every training image. It [overfits](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/): it scores well on the training images and badly on new ones, because it learned the images rather than the patterns that distinguish breeds.

There are smaller CNNs made for phones: MobileNetV2 has about 3.5 million parameters and EfficientNet-B0 about 5.3 million. Even those are far more parameters than a few hundred images can settle from a random start.

Time matters too. Each training step runs forward and backward through every layer, and training takes many passes over the data. On a large data set that needs a lot of computing. On a small one the passes are quick, but the accuracy usually stays poor.

The solution is to start from a network someone else has already trained.

## What a pre-trained network knows

### ImageNet

**ImageNet** is a public collection of photos, each labelled with the main object it shows. The version used in the ImageNet challenge from 2012, and for training most of the well-known CNNs, has about 1.2 million training images (1,281,167 to be exact), spread across 1,000 classes, 120 of them dog breeds.

Results on ImageNet are usually given as top-5 accuracy or top-5 error. Top-5 means the prediction counts as correct if the true class is among the five highest-scored classes. With 1,000 classes, many of them visually similar, that measure is fairer than plain accuracy. ([Top-K accuracy](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/06-scoring-a-multi-class-model/) was explained earlier.)

### Features learned on ImageNet

A CNN [builds features in layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/#features-built-in-layers). The first layer learns edges and colours. AlexNet's first layer, for example, has 96 kernels, each $11 \times 11 \times 3$. When drawn as pictures they look like short stripes at many angles and blobs of colour. Nobody designed them; training found them. Middle layers combine edges into textures and parts. The last layers combine those into the specific objects ImageNet asks about.

The important point is that these features are useful well beyond the 1,000 ImageNet classes. An edge in a dog photo is the same kind of edge as in a photo of a machine part, the same kind of edge used to [find a face from light and dark patterns](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/#kernels-as-patterns-finding-a-face). Early layers are therefore reusable for most image tasks. Later layers are more specific to the task they were trained on. The change is gradual from layer to layer, with no sharp boundary.

## Transfer learning

**Transfer learning** means taking a model trained on one task (the source task) and using it as the starting point for a related one (the target task). The trained model is called a **pre-trained model**. Here the source task is ImageNet classification and the target task is, for example, telling five dog breeds apart.

Transfer learning works when the two tasks share low-level features. That is true of most tasks on ordinary colour photos. The less alike the tasks, the less the later layers help. The [tour of the networks in this course](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/) met the same idea for language models.

```figure
reuse
Top, a CNN trained on ImageNet, with four blocks that find edges, textures, parts and objects, and a head for 1,000 classes, now removed. Bottom, the same blocks with their weights copied into a new network whose head outputs 5 dog breeds.
```

The recipe has two steps:

1. Keep every layer except the output layer. That output layer is called the **head**: it picks one of 1,000 ImageNet classes, which is no use for five breeds.
2. Add a new head with one output per new class (here 5), followed by softmax. This head starts from random weights and is trained on the new data.

Whether the kept layers also train is the choice described in the next section.

A **frozen** layer is one whose weights are not updated during training. They stay exactly as they came from the pre-trained model.

### The recipe in PyTorch

PyTorch is a common Python library for building and training networks. The code below loads ResNet-50 pre-trained on ImageNet and replaces the head, freezing every kept layer:

```python
import torch.nn as nn
from torchvision import models

model = models.resnet50(weights="IMAGENET1K_V2")   # pre-trained on ImageNet
for p in model.parameters():
    p.requires_grad = False                         # freeze every kept layer
model.fc = nn.Linear(model.fc.in_features, 5)       # new head, 2048 -> 5, trainable
```

`model.fc` is ResNet-50's head. Setting `requires_grad = False` on a parameter means no gradient is computed for it, so it is never updated. The order matters: the new `nn.Linear` layer is created after the loop, so its weights have the default `requires_grad = True` and will train.

There is no softmax in the code. PyTorch's [cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/) loss applies softmax itself, so the head ends at the linear layer.

One subtlety: [batch normalization](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/) layers keep running averages of mean and spread. In training mode these averages still update even in a frozen layer, since they are not weights. To keep the frozen part truly fixed, put it in evaluation mode with `eval()`.

## Three strategies for reusing a pre-trained network

```figure
strategies
Four rows, each showing conv 1 through conv 4 and a head. Plain boxes are frozen, filled boxes train. Feature extraction trains the head only. Selective fine-tuning trains conv 3, conv 4 and the head. Fine-tuning trains all layers with small steps. Train every layer is shown for comparison.
```

### Feature extraction

All pre-trained layers are frozen. Only the new head trains. The kept layers turn each image into a list of features, and the head learns to classify that list, much like a small network working on a table of columns.

Because the frozen part (with batch normalization fixed too) gives the same output for the same image every time, you can compute the features once per training image, store them, and then train only the head on the stored features. Think of it as a cached query result: the expensive part runs once and is read many times. This shortcut does not work with random data augmentation (covered below), since every randomly changed copy of an image produces new features.

### Fine-tuning

Every layer starts from its pre-trained weights and all of them train, but with a small learning rate. The weights are already good, and the aim is a small adjustment. A [large learning rate takes large steps](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/) that can wipe out what was learned on ImageNet.

A common practice is to first train the new head with the rest frozen, then switch to fine-tuning all layers. The reason is that a random head produces large errors at the start, which send large gradients back through the network and would disturb the trained layers before the head has settled.

### Selective fine-tuning

This sits between the other two. Early layers stay frozen, since they hold general features such as edges. Later layers and the head train, since their features are more specific to ImageNet's classes and may not suit the new task.

In the PyTorch example above, one more loop after the freeze unfreezes the last stage:

```python
for p in model.layer4.parameters():
    p.requires_grad = True
```

This lets ResNet-50's last stage of blocks train alongside the new head, while everything before it stays frozen.

A note on wording: in everyday use, "fine-tuning" covers all three approaches. In the strict sense used here, training only a new head is feature extraction, not fine-tuning.

## How many parameters actually train

The share of the network that trains depends on where the network keeps its parameters.

ResNet-50's last stage produces 2,048 feature maps. [Global average pooling](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/) turns each feature map into a single number, so the head reads 2,048 numbers. A [fully connected layer has $n_{in} \times n_{out}$ weights and $n_{out}$ biases](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/), where $n_{in}$ is the number of input features and $n_{out}$ is the number of outputs.

For ImageNet's 1,000 classes, the old head has:

$$
\begin{aligned}
&\text{old head:} \\
&\quad 2048 \times 1000 + 1000 \\
&\quad = 2{,}049{,}000
\end{aligned}
$$

For the five-breed task, the new head has:

$$
\begin{aligned}
&\text{new head:} \\
&\quad 2048 \times 5 + 5 = 10{,}245
\end{aligned}
$$

ResNet-50 has 25.6 million parameters. Removing the old head leaves about 23.5 million that are kept and frozen. Feature extraction trains 10,245 parameters, under 0.05 percent of the new network.

If you unfreeze the last stage too (selective fine-tuning), about 15 million parameters train, roughly 64 percent of the network. That is one stage out of four, but it holds most of the parameters.

Compare this with the [small CNN counted in an earlier post](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/) (21,546 parameters total): its fully connected end holds 15,690 of those, about 73 percent. So there is no fixed share. Saying "about a tenth of the parameters train" is only true of a network that happens to keep a tenth of its parameters in the layers being trained.

## Which strategy fits

Two questions decide the starting point:

1. **How much labelled data do you have?** With little data, train few weights, since many weights on few images will overfit. With a lot, more of the network can train safely.
2. **How similar are the new images to ImageNet's ordinary colour photos of everyday objects?** If they are similar, the later, specific features still fit, and the head alone can learn the new classes. If they are different, those later features fit poorly and must be retrained. The earliest features, edges and blobs, usually still help.

Before looking at the grid, place these four tasks yourself:

- 500 photos of 5 dog breeds
- 1 million product photos for an online shop
- 800 thermal-camera images of machine faults
- 2 million multispectral satellite tiles

```figure
grid
A two-by-two grid. Across: small data set, large data set. Down: similar to ImageNet, different from ImageNet. The four cells: feature extraction, fine-tune all layers, selective fine-tuning, train every layer.
```

**500 dog photos: small, similar.** Feature extraction. ImageNet has 120 dog breeds, so its frozen features already separate breeds well. Only the head's 10,245 parameters train. That is still more than 500 images, so watch the [validation](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) score.

**1 million shop photos: large, similar.** Fine-tune all layers with a small learning rate. There is enough data to adjust every layer with little risk of overfitting. The pre-trained start shortens training compared to random initialization.

**800 thermal images: small, different.** Selective fine-tuning. These images show heat, not visible light, so the later features trained on colour photos fit badly and need retraining. Early features that detect edges still help. Training from scratch on only 800 images would very likely overfit.

**2 million satellite tiles: large, different.** Train every layer. There is enough data to learn all layers, either from random weights (from scratch) or from pre-trained weights as a starting point wherever they fit. The difference from fine-tuning is how far the weights may move: fine-tuning uses a small learning rate to keep weights close to their pre-trained values, while here 2 million very different images can carry every layer a long way.

One extra wrinkle with satellite data: multispectral images have more bands of light than the usual red, green and blue. A [filter's depth must equal its input's number of channels](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/), so the pre-trained first layer does not fit. A common fix is to widen that one layer and keep the rest of the pre-trained weights.

There are no fixed numbers on the grid's edges. Whether 800 counts as "small" depends on how many classes there are and how hard they are to tell apart. Between the small and large ends, the more data you have, the more layers you can safely unfreeze. The grid is a guide for a first try. The validation score decides.

With a small or medium data set, a pre-trained start often scores higher than a random one. With a lot of data and long enough training, a random start can catch up (this has been shown for object detection). What remains in that case is that the pre-trained start reaches the same accuracy in fewer training steps.

## What CNNs are used for

The first task below puts a single label on an image. The others go well beyond that, and all of them use convolution layers.

```figure
tasks
One scene with a dog and a ball, shown three ways. Classification gives one label for the whole image. Object detection draws a box and a label around each object. Semantic segmentation assigns a class to every pixel.
```

### Image classification

[Image classification](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network/) assigns one label to a whole image. The network is convolution layers followed by [global average pooling](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/) or a fully connected end, then softmax. The loss is [cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/). The score is accuracy or [top-$K$ accuracy](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/06-scoring-a-multi-class-model/).

Examples: ImageNet. CIFAR-10 (60,000 colour images of $32 \times 32 \times 3$, 10 classes). Diagnosis from a medical image.

### Object detection

[Object detection](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network/) finds every object in an image, outputting a bounding box and a class label for each.

**Two-stage detectors** (the R-CNN family: R-CNN, Fast R-CNN, Faster R-CNN) first propose regions likely to hold an object, then classify each region and adjust its box. **One-stage detectors** (YOLO, SSD) predict all boxes and classes in one pass over the image. They are faster than two-stage designs of their time and suit real-time use such as video. The first version of YOLO processed 45 images a second.

The hard parts are objects of very different sizes in one image, and speed.

### Semantic segmentation

**Semantic segmentation** assigns a class to every pixel. The output is a grid as high and wide as the input.

A **fully convolutional network (FCN)** replaces the fully connected end with convolutions, so nothing is flattened, the output stays as a grid, and is then scaled up to the input's size.

**U-Net** shrinks the image into features in its first half and scales them back up in its second half, with [skip connections](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/) carrying fine detail across.

**DeepLab** uses [dilated convolution](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/05-dilated-convolution/) in the later layers, giving a wide view without shrinking the grid further. The output is still scaled up at the end.

Uses: medical imaging (which pixels are a tumour), self-driving cars (which pixels are road), satellite images (which pixels are buildings or fields).

### The backbone

Detection and segmentation networks are usually built on a classification CNN such as ResNet, often pre-trained on ImageNet. That part is called the **backbone**: it turns the image into feature maps, and layers for bounding boxes or pixel labels are added on top. So transfer learning is part of these tasks too.

### Other uses of CNNs

| Use | From input to output |
| --- | --- |
| face detection and recognition | from a photo to where a [face](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/#kernels-as-patterns-finding-a-face) is, and whose |
| style transfer | from a photo and a painting to the photo in that style |
| image generation | from random numbers to a new image |
| super-resolution | from a small or blurred image to a larger, sharper one |
| text classification | from a sentence as word vectors to a class, such as positive or negative |
| speech and music | from sound as a time-by-frequency grid to words, or a genre |
| time series | from a sequence of readings to a forecast or a class |
| graphs | from nodes and their links to a class per node |

Two kinds of network that do image generation are GANs (generative adversarial networks) and VAEs (variational autoencoders). Both learn to generate new images like those they were trained on.

Time series uses 1D convolution, where the kernel slides along one axis (time), compared with the two spatial axes of an image. Graph convolution combines each node's values with its neighbours', just as an image convolution combines a pixel with those around it.

## Training a CNN well in practice

### Data augmentation

```figure
augment
One drawing of a house and four changed copies: flipped, rotated, cropped and dimmer. All five keep the label house.
```

**Data augmentation** creates more training examples from the ones you have, by applying changes that keep the label: flipping, rotating, cropping, shifting, changing brightness, contrast or colour (called colour jittering).

A network trained on houses at slight angles and in dim light copes better with those variations later. Augmentation reduces [overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/) and is most useful when data is small. The changes are usually applied at random as images load, so each [epoch](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/#generalising-on-the-four-points) (one pass through all training images) sees slightly different copies. Random changes are applied to the training set only, so [validation and test](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) scores stay comparable.

The changes must keep the label. A cat flipped left to right is still a cat. A handwritten 6 turned half a circle becomes a 9.

### The rest of the checklist

Most of the following appeared in earlier posts:

- [Scale](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/) pixels to 0 to 1, or standardize each channel to mean 0, spread 1. When using a pre-trained model, apply exactly the scaling it was trained with, otherwise its first layer sees numbers unlike those it learned from.
- Keep [separate training, validation and test sets](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/). Watch for [classes of very different sizes](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/05-sampling-and-imbalanced-data/).
- Start simple, or from a pre-trained model when possible. Add layers only while the [validation score improves](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/).
- Lower the [learning rate](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/) as training goes on. [Stop early](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/) when the validation loss turns upward.

### Diagnosing problems

| Fault and its sign | Remedies |
| --- | --- |
| overfitting: high training accuracy, much lower validation accuracy | more data, augmentation, [dropout](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/), [L2 regularization](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/) |
| [underfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/): poor accuracy on both | larger model, longer training, less regularization |
| [vanishing gradients](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/): early layers barely change | careful starting weights, [batch norm](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/), [residual connections](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/) |
| [exploding gradients](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/): loss jumps or overflows | careful starting weights, batch norm, clipping, lower learning rate |
| cost: slow or out of memory | batch size that fits, mixed precision, model compression |

[Dropout](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/) switches off random nodes at each training step. [Batch normalization](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/) rescales values inside the network for each mini-batch to a steady mean and spread. Mixed precision does most of the arithmetic in 16-bit numbers instead of 32-bit, halving the memory those numbers take and running faster on GPUs built for it. Model compression makes a trained network smaller, for example by using fewer bits per weight or removing weights near zero.

### Where to go from here

A good way to practise: build a small CNN from scratch on CIFAR-10. Try a few architectures. Then adapt a pre-trained network to a new task and see how much augmentation helps each approach.

## Symbols

| Symbol | How to say it and what it means |
| --- | --- |
| $n_{in}$ | "n in", number of features a fully connected layer reads |
| $n_{out}$ | "n out", number of its outputs (one per class in a head) |
| $K$ | in top-K accuracy, how many of the highest-scored classes count |

## What to remember

- Transfer learning starts a new task from a network trained on another, usually ImageNet (about 1.2 million photos, 1,000 classes).
- It works because early layers learn general features (edges, colours, textures) while later ones are more specific to the source task.
- The recipe: keep pre-trained layers, replace the head with one output per new class, train. Frozen layers keep their weights.
- Feature extraction trains the head only. Selective fine-tuning unfreezes later layers too. Fine-tuning trains every layer with a small learning rate.
- Small and similar data: feature extraction. Large and similar: fine-tune all. Small and different: selective fine-tuning. Large and different: train every layer.
- The share that trains depends on the network: 10,245 out of about 23.5 million for a 5-class head on ResNet-50, versus 73 percent for the small CNN's fully connected end.
- Classification gives one label per image. Detection gives a box and a label per object. Segmentation gives a class per pixel. The last two usually sit on a pre-trained backbone.
- Augmentation creates new training images by changes that keep the label, reducing overfitting.

## Test yourself

1. What strategy would you pick for each, and why? (a) 1,500 photos of 10 kinds of garden bird. (b) 400 grayscale ultrasound scans, normal or abnormal. (c) 5 million street photos labelled with 50 kinds of road sign.

2. You use ResNet-50 for feature extraction with 12 classes. How many parameters does the new head have? What share of the network trains?

3. Classification, detection or segmentation? (a) Count the cars in a car-park photo and show where each one is. (b) Mark every pixel of a brain scan that belongs to a tumour. (c) Say whether a leaf in a photo is diseased.

4. For handwritten digits, you consider four augmentations: small rotations, small shifts, flips left to right, and half turns. Which two are wrong, and why?

5. After fine-tuning, you see 99 percent accuracy on training images and 70 percent on validation. What is the fault? Name two remedies. Would a higher learning rate help?

6. ImageNet results are given as top-5 accuracy. What does it count, and why does it suit ImageNet better than plain accuracy?

7. Draw the strategies figure from memory: four convolution blocks and a head, with frozen and training parts for feature extraction, selective fine-tuning, and fine-tuning.

> **Answers.**
>
> 1. (a) Feature extraction. Ordinary photos, similar to ImageNet, and only 1,500 of them. The small trained head is enough. (b) Selective fine-tuning. Only 400 images, and ultrasound looks unlike ImageNet's colour photos, so later layers need retraining. Early edge detectors still help. A single grey channel can be copied into three to fit the first layer. (c) Fine-tune all layers with a small learning rate. 5 million images is plenty of data, and street photos are close to ImageNet, so a pre-trained start with full fine-tuning works well.
>
> 2. $2048 \times 12 + 12 = 24{,}588$ parameters. The rest of the network, about 23.5 million parameters, is frozen. About 0.1 percent of the network trains.
>
> 3. (a) Detection: a bounding box and a label per car; the count is the number of boxes. (b) Segmentation: a class for every pixel. (c) Classification: one label for the whole image.
>
> 4. Flips left to right and half turns are wrong. A flipped 2 or 3 is not a valid digit. A 6 turned half a circle becomes a 9. Small rotations and small shifts keep the digit.
>
> 5. Overfitting: the network has learned the training data too closely. Remedies include more data, augmentation, dropout, L2 regularization, or freezing more layers so fewer weights train. A higher learning rate would not help: large steps disturb the pre-trained weights and do nothing to close the gap between training and validation accuracy.
>
> 6. A prediction counts as correct when the true class is among the five rated most likely. ImageNet has 1,000 classes, many of them visually similar (120 dog breeds), and many photos show more than one object. A reasonable second or third guess should not count as a plain miss.
>
> 7. Five boxes per row. Feature extraction: four frozen, head trains. Selective fine-tuning: first two (or three) frozen, the rest train. Fine-tuning: all five train, with a small learning rate.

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
