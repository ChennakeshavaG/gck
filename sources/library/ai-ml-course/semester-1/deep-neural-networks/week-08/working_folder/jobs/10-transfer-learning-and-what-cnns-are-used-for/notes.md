# Facts for "Transfer learning, and what CNNs are used for"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about".

## Description (front matter), what it must cover
- CNN trained on a million photos already knows edges, textures, parts. new image task reuses it, trains only the layers it needs. how much to retrain: depends on data size and similarity

## Links (full addresses, use each once or more)
- LeNet, AlexNet, VGG, ResNet, U-Net, residual (skip) connections: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/
- 1 by 1 convolution, global average pooling: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/
- counting parameters, the small CNN with 21,546: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/
- dilated convolution: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/05-dilated-convolution/
- filter depth equals input channels: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/
- features built in layers, the CNN pipeline: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/
- finding a face with light and dark patterns: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/
- image classification, object detection, bounding box, confidence score: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network/
- top-K accuracy: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/06-scoring-a-multi-class-model/
- categorical cross-entropy: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/
- dropout, batch normalization: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/
- vanishing and exploding gradients, gradient clipping, careful starting weights: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/
- early stopping, learning rate, sizing a network, reading loss curves: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/
- what a too large learning rate does: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/
- transfer learning named first, for language models: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/
- overfitting, underfitting: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/
- L2 regularization (ridge, weight decay): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/
- feature scaling: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/
- training, validation and test sets: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- imbalanced classes: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/05-sampling-and-imbalanced-data/

## The problem
- well-known CNNs are large: ResNet-50 25.6 million parameters, ResNet-152 about 60 million, VGG-16 about 138 million (link)
- typical project: a few hundred or few thousand labelled images, one machine
- solution: start from a network someone else has already trained

## Why not train from scratch
- from scratch: every weight starts random, all learned from the new data
- data: 25 million parameters, 500 images. can learn each image by heart. overfits: good score on training images, bad on new ones (link)
- time and computing: each training step runs forward and backward through every layer, many passes over the data
- small networks made for phones too: MobileNetV2 about 3.5 million, EfficientNet-B0 about 5.3 million. still far more parameters than a few hundred images can settle from a random start
- accuracy: with a small or medium data set, a pre-trained start often scores higher than a random one. with a lot of data and long enough training, a random start can catch up (shown for object detection). what remains then: the pre-trained start gets there in fewer steps

### ImageNet
- **ImageNet**: public collection of photos, each labelled with the main object it shows
- version used in the ImageNet challenge from 2012, and for training most of these networks: about 1.2 million training images (1,281,167), 1,000 classes, 120 of them dog breeds
- results usually given as top-5 accuracy, or top-5 error (link). top-5: correct if the true class is among the five highest scores

### What such a network has learned
- features useful well beyond the 1,000 classes
- first layer: edges and colours. example, AlexNet: 96 kernels, each $11 \times 11 \times 3$. drawn as pictures: short stripes at many angles, blobs of colour. nobody designed them, training found them
- middle layers: textures, parts. last layers: combine these into ImageNet's classes (link, features in layers)
- an edge in a dog photo is the same kind of edge as in a photo of a machine part. so early layers are reusable for most image tasks. later layers: more specific to the task they were trained on
- change is gradual from layer to layer, no sharp line

## Reusing a trained network. Figure `reuse`
- `reuse`: top, CNN trained on ImageNet, four blocks finding edges, textures, parts, objects, head with 1,000 classes, removed. bottom, network for 5 dog breeds, same blocks with copied weights, new head
- **transfer learning**: a model trained on one task (source task) used as the starting point for a related one (target task). **pre-trained model**: that trained model
- here: source ImageNet classification. target, for example, telling five dog breeds apart
- works when the two tasks share low-level features. true of most tasks on ordinary photos. the less alike the tasks, the less the later layers help
- same idea met before for language models (link)
- recipe, two steps:
  1. keep every layer except the output layer. **head**: that output layer, picks one of 1,000 ImageNet classes. no use for five breeds
  2. add a new head, one output per new class, here 5, then softmax. starts from random weights, trained on the new data
- whether the kept layers also train: the choice in the next part
- **frozen** layer: its weights are not updated in training, stay as they came
- PyTorch, a common Python library for networks. whole recipe for ResNet-50, every kept layer frozen:

```python
import torch.nn as nn
from torchvision import models

model = models.resnet50(weights="IMAGENET1K_V2")   # pre-trained on ImageNet
for p in model.parameters():
    p.requires_grad = False                         # freeze every kept layer
model.fc = nn.Linear(model.fc.in_features, 5)       # new head, 2048 -> 5, trainable
```

- `model.fc`: ResNet-50's head. `requires_grad = False`: no gradient computed for that weight, so it is not updated
- order matters: new `nn.Linear` made after the loop, so its weights are trainable (the default for a new layer)
- no softmax in the code: PyTorch's cross-entropy loss applies it itself, so the head ends at the linear layer
- deeper: batch normalization keeps running averages of mean and spread, and in training mode these still update in a frozen layer, since they are not weights. to keep the frozen part truly fixed, put it in evaluation mode, `eval()`

## Three ways to reuse it. Figure `strategies`
- `strategies`: four rows, each conv 1 to conv 4 and a head. plain means frozen, filled means trains. feature extraction: head only. selective fine-tuning: conv 3, conv 4, head. fine-tuning: all, small steps. train every layer: all, from random or pre-trained weights, there for comparison
- **feature extraction**: all pre-trained layers frozen, only the new head trains
  - kept layers turn each image into a list of features, head learns to classify that list, like a small network on a table of columns
  - frozen part (batch normalization fixed too) gives the same output for the same image every time. so compute once per training image, store, train only the head on the stored features. like a cached query result: expensive part once, read many times
  - does not go with random augmentation (explained later): every changed copy gives new features
- **fine-tuning**: every layer starts from its pre-trained weights, all train, small learning rate
  - weights already good, aim is a small adjustment. large learning rate takes large steps, can wipe out what was learned on ImageNet (link)
  - common practice: first train the new head with the rest frozen, then fine-tune. reason: a random head makes large errors, which would send large gradients into the trained layers
- **selective fine-tuning**: between the two. early layers frozen (general features such as edges), later layers and head train (features specific to ImageNet's classes)
  - in the PyTorch example, one more loop after the freeze: `for p in model.layer4.parameters(): p.requires_grad = True`. unfreezes ResNet-50's last stage of blocks
- wording: in everyday use "fine-tuning" covers all three. in the strict sense here, training only a new head is feature extraction

### How many parameters train
- depends on where the network keeps its parameters
- ResNet-50: last stage gives 2,048 feature maps, global average pooling makes one number of each (link). head reads 2,048 numbers
- fully connected layer: $n_{in} \times n_{out}$ weights, $n_{out}$ biases (link). $n_{in}$: features read, 2,048. $n_{out}$: classes, 1,000 for ImageNet, 5 for the breeds

$$
\begin{aligned}
&\text{old head:} \\
&\quad 2048 \times 1000 + 1000 \\
&\quad = 2{,}049{,}000 \\
&\text{new head:} \\
&\quad 2048 \times 5 + 5 = 10{,}245
\end{aligned}
$$

- ResNet-50 25.6 million, minus the old head: about 23.5 million kept and frozen. feature extraction trains 10,245, under 0.05 percent of the new network
- same network, last stage unfrozen too: about 15 million train, about 64 percent. one stage of four, but it holds most of the parameters
- small CNN counted earlier (link): fully connected end holds 15,690 of 21,546, about 73 percent
- so no fixed share. "about a tenth of the parameters": only true of a network that keeps a tenth of them in the layers being trained

## Which strategy fits. Figure `grid`
- two questions:
  - how much labelled data? little: train few weights, since many weights on few images overfit. a lot: more of the network can train safely
  - how much do the new images look like ImageNet's, ordinary colour photos of everyday objects? similar: later, specific features still fit, head alone can learn the new classes. different: later features fit poorly, must be retrained. earliest ones, edges and blobs, usually still help
- question for the reader, before the figure and the answers: place four tasks by size and similarity
  - 500 photos of 5 dog breeds
  - 1 million product photos for an online shop
  - 800 thermal-camera images of machine faults
  - 2 million multispectral satellite tiles
- `grid`: two by two, size across, similarity down. small and similar: feature extraction. large and similar: fine-tune all layers. small and different: selective fine-tuning. large and different: train every layer
- 500 dog photos: small, similar. feature extraction. ImageNet has 120 breeds, so frozen features already separate breeds well. only the head's 10,245 parameters train. still more than 500 images, so watch the validation score
- 1 million shop photos: large, similar. fine-tune all, small learning rate. enough data to adjust every layer with little risk of overfitting. pre-trained start shortens training
- 800 thermal images: small, different. selective fine-tuning. show heat, not visible light: later features fit badly, retrain. early ones still find edges. from scratch on 800 images: would very likely overfit
- 2 million satellite tiles: large, different. train every layer. enough data to learn them all, from random weights (from scratch) or from pre-trained weights as a start where they fit
  - difference from fine-tuning: how far weights may move. fine-tuning: small learning rate keeps them close. here 2 million different images can carry every layer a long way
  - multispectral: more bands of light than red, green, blue. a filter's depth must equal its input's channels (link), so the pre-trained first layer does not fit. common fix: widen that one layer, keep the rest pre-trained
- no fixed numbers on the grid's edges. whether 800 is small depends on number of classes and how hard they are to tell apart
- between small and large: the more data, the more layers unfrozen
- a guide for a first try. validation score decides

## What CNNs are used for. Figure `tasks`
- `tasks`: one scene, a dog and a ball, three ways. classification: one label for the image, dog. detection: a box and a label per object. segmentation: a class per pixel, dog, ball or neither

### Image classification
- one label for a whole image (link)
- network: convolution layers, then global average pooling or a fully connected end, softmax. loss: cross-entropy (link). score: accuracy or top-$K$ accuracy
- examples: ImageNet. CIFAR-10, 60,000 colour images of $32 \times 32 \times 3$, 10 classes. diagnosis from a medical image

### Object detection
- every object in the image: a bounding box and a class label (link)
- two-stage detectors, R-CNN family (R-CNN, Fast R-CNN, Faster R-CNN): first propose regions likely to hold an object, then classify each and adjust its box
- one-stage detectors, YOLO and SSD: all boxes and classes in one pass over the image. faster than two-stage designs of their time, suits real-time use such as video. first YOLO: 45 images a second
- hard parts: objects of very different sizes in one image, speed

### Semantic segmentation
- **semantic segmentation**: a class for every pixel. output: a grid as high and wide as the input
- fully convolutional network (FCN): fully connected end replaced by convolutions, so nothing is flattened, output stays a grid, then scaled up to the input's size
- U-Net: first half shrinks the image into features, second half scales them back up, skip connections carry fine detail across (link)
- DeepLab: dilated convolution in the later layers, wide view without shrinking the grid further (link). output still scaled up at the end
- uses: medical imaging (which pixels are a tumour), self-driving cars (which are road), satellite images (which are buildings or fields)

### The backbone
- detection and segmentation networks: usually built on a classification CNN such as ResNet, often pre-trained on ImageNet
- **backbone**: that part, turns the image into feature maps. layers for boxes or pixel labels added on top
- so transfer learning is part of these tasks too

### Other uses

| Use | Input | Output |
| --- | --- | --- |
| face detection and recognition | a photo | where a face is (link), and whose |
| style transfer | a photo and a painting | the photo in the painting's style |
| image generation (GANs, VAEs) | random numbers | a new image |
| super-resolution | a small or blurred image | a larger, sharper one |
| text classification | a sentence as word vectors | a class, such as positive or negative |
| speech and music | sound as a grid, time by frequency | words, or a kind of music |
| time series | a sequence of readings | a forecast or a class |
| graphs | nodes and their links | a class per node |

- GAN, generative adversarial network. VAE, variational autoencoder. both learn to generate new images like those they were trained on
- time series: 1D convolution, kernel slides along one axis, time, where an image has two
- graphs: graph convolution, combines each node's values with its neighbours', as an image convolution combines a pixel with those around it

## Training a CNN well in practice. Figure `augment`
- `augment`: one drawing of a house and four changed copies: flipped, rotated, cropped, dimmer. label "house" on all five
- **data augmentation**: more training examples from the ones there are, by changes that keep the label. flipping, rotating, cropping, shifting, changing brightness, contrast or colour (colour jittering)
- why: a network trained on houses at slight angles and in dim light copes better with them later. reduces overfitting. most useful when data is small
- usually applied at random as images load, so each epoch (one pass through all training images) sees slightly different copies. random changes on the training set only, so validation and test scores stay comparable
- must keep the label. cat flipped left to right: still a cat. handwritten 6 turned half a circle: a 9
- rest of the practice, mostly known from earlier (links):
  - scale pixels to 0 to 1, or standardize each channel to mean 0, spread 1. with a pre-trained model: exactly the scaling it was trained with, else its first layer sees numbers unlike those it learned from
  - separate training, validation, test sets. watch for classes of very different sizes
  - start simple, or from a pre-trained model when possible. add layers only while the validation score improves
  - lower the learning rate as training goes on. stop early when the validation loss turns up

| Sign | Fault | Remedies |
| --- | --- | --- |
| high training accuracy, much lower validation accuracy | overfitting | more data, augmentation, dropout, L2 regularization |
| poor accuracy on both | underfitting | larger model, longer training, less regularization |
| early layers barely change | vanishing gradients | careful starting weights, batch normalization, residual connections |
| loss jumps, or overflows | exploding gradients | careful starting weights, batch normalization, clipping, lower learning rate |
| slow, or runs out of memory | cost | batch size that fits memory, mixed precision, compressed model |

- dropout: random nodes switched off at each training step. batch normalization: rescales values inside the network for each mini-batch to a steady mean and spread (one link for both)
- mixed precision: most of the arithmetic in 16-bit numbers in place of 32-bit. those numbers take half the memory. faster on GPUs built for it
- model compression: makes a trained network smaller. for example fewer bits per weight, or removing weights near zero
- to practise: small CNN from scratch on CIFAR-10. a few architectures on it. then adapt a pre-trained network to a new task. see how much augmentation helps each

## Symbols
- $n_{in}$, "n in": number of features a fully connected layer reads
- $n_{out}$, "n out": number of its outputs, one per class in a head
- $K$: in top-$K$ accuracy, how many of the highest-scored classes count

## To remember
- transfer learning: new task starts from a network trained on another, usually ImageNet, about 1.2 million photos, 1,000 classes
- works because early layers learn general features (edges, colours, textures). later ones more specific to the source task
- recipe: keep pre-trained layers, replace the head with one output per new class, train. frozen layers keep their weights
- feature extraction: head only. selective fine-tuning: later layers too. fine-tuning: every layer, small learning rate
- small and similar: feature extraction. large and similar: fine-tune all. small and different: selective fine-tuning. large and different: train every layer
- share that trains depends on the network: 10,245 of about 23.5 million for a 5-class head on ResNet-50. 73 percent for the small CNN's fully connected end
- classification: one label per image. detection: a box and a label per object. segmentation: a class per pixel. last two usually on a pre-trained backbone
- augmentation: new training images by changes that keep the label, reduces overfitting

## Test yourself
1. strategy for each, and why: (a) 1,500 photos of 10 kinds of garden bird. (b) 400 grayscale ultrasound scans, normal or abnormal. (c) 5 million street photos labelled with 50 kinds of road sign -> (a) feature extraction: ordinary photos like ImageNet's, small data, small trained head. (b) selective fine-tuning: few images, ultrasound unlike ImageNet's photos, later layers need retraining, early edge detectors still help. single grey channel can be copied into three to fit the first layer. (c) fine-tune all, small learning rate: plenty of data, street photos close to ImageNet
2. ResNet-50, feature extraction, 12 classes: parameters of the new head? share that trains? -> $2048 \times 12 + 12 = 24{,}588$. rest, about 23.5 million, frozen. about 0.1 percent
3. classification, detection or segmentation? (a) count the cars in a car-park photo and show where each is. (b) mark every pixel of a brain scan that belongs to a tumour. (c) say whether a leaf in a photo is diseased -> (a) detection, box and label per car, count is the number of boxes. (b) segmentation. (c) classification, one label for the image
4. handwritten digits, augmentations: small rotations, small shifts, flips left to right, half turns. which are wrong, why? -> flips and half turns, they can change the label or leave no digit. flipped 2 or 3 is not a digit. 6 after a half turn is a 9. small rotations and shifts keep the digit
5. after fine-tuning: 99 percent on training images, 70 on validation. fault? two remedies? would a higher learning rate help? -> overfitting. more data, augmentation, dropout, L2 regularization, or freeze more layers so fewer weights train. higher rate no remedy: large steps disturb the pre-trained weights, and do not address the gap
6. from earlier: ImageNet results given as top-5 accuracy. what does it count, why does it suit ImageNet better than plain accuracy? -> correct when the true class is among the five rated most likely. 1,000 classes, many alike (120 dog breeds), many photos show more than one object. reasonable second or third guess should not count as a plain miss
7. draw the strategies picture from memory: four convolution blocks and a head, frozen and training parts for feature extraction, selective fine-tuning, fine-tuning -> five boxes per row. feature extraction: four frozen, head trains. selective: first two (or three) frozen, rest train. fine-tuning: all five train, small learning rate
