## Part 7 of 7 (01:53:46 to 02:07:01)

This last part closes the overview of CNN architectures. The instructor explains the residual (skip) connection, y = F(x) + x, and why it helps against the vanishing gradient problem; goes through a slide listing well-known CNN architectures (LeNet, AlexNet, VGG, ResNet-50, ResNet-152, EfficientNet-B0) with their layers, parameters and use cases; goes through a slide of cases asking which network to choose; and then explains transfer learning: using a network already trained on ImageNet and fine-tuning it for one's own task. The class ends with a note that everything covered today matters for the mid-semester examination, and an offer of an extra one-hour class before the exam. The slides were not shared, so slides are named by what they show.

### The residual (skip) connection

[01:53:46] The instructor adds a short note on the skip connection, also called the residual connection. In the normal structure, the input x goes through the layers and the output y is a function of the input: y = F(x). In a residual connection the input itself is also passed straight to the output, through an identity shortcut, so that

y = F(x) + x

That is the residual connection, and the instructor says it helps solve the vanishing gradient problem [heard: gradient descent problem].

[01:54:48] The instructor explains why. If y = F(x) is used through many deeper layers, this gives rise to the vanishing gradient problem, because the gradient does not grow as it flows back. If the input x itself is added, the vanishing gradient is solved. This is what is called the skip connection: an identity shortcut is added.

[01:55:25] Networks that use this kind of connection, where the input is passed along with the function, include ResNet, DenseNet [heard: dense net] and U-Net [heard: unit]. The instructor also mentions the bottleneck design with 1 x 1 convolutions [heard: 1 + 1 contribution] as important.

### Well-known CNN architectures (slide: layers, parameters and use cases)

[01:55:25] The instructor asks the class to remember the different transfer learning architectures built from convolutional networks: LeNet [heard: Ali, Net / AliNet / Alienate], AlexNet, VGG, ResNet-50 and ResNet-152, and how many layers and how many parameters each has. LeNet was the first of these architectures.

[01:56:28] From LeNet the field went to AlexNet, then VGGNet, then ResNet-50, ResNet-152, and EfficientNet-B0 [heard: efficient at B0]. The slide shows how many layers each network uses, how many parameters it learns, and its typical use cases. (The numbers on the slide are not read out.)

### Which network to choose for a given case (slide of cases)

[01:57:05] The instructor calls this another important slide: given a case, which network should be chosen?

- A hospital has 2,000 labelled [heard: level] chest X-rays. Use ResNet or EfficientNet, because very high-level features are needed. This is a critical case, so the fine-grained features have to be captured.
- A phone app must classify in real time. A lightweight network is needed, such as MobileNet [heard: mobile data] or EfficientNet-B0 [heard: efficient net P0], because a phone cannot hold very heavy networks with a great many parameters to learn.
- Road segmentation in satellite images. Use dilated convolution, or an encoder-decoder with skip connections such as U-Net [heard: unit].
- [01:58:07] Training error rises as layers are added. Add residual connections: y = F(x) + x, so the input is passed along with F(x). This reduces the error and also helps avoid the vanishing gradient problem [heard: finishing gradient problem].

### Transfer learning

[01:58:07] Before concluding, the instructor explains transfer learning. As seen so far, training a deep learning model from scratch means learning a great many parameters.

[01:59:08] Training these networks from scratch is sometimes not feasible: there may not be enough time or enough computing resources for a model to learn 50, 60 or 120 million parameters. The instructor says ResNet-152 has 152 layers, so around 120 million parameters have to be learned, which may not be possible. Even lightweight networks such as MobileNet and EfficientNet-B0 have a large number of parameters (the instructor says "several thousands"), so training them from scratch is not practical either. So one turns to transfer learning.

[02:00:11] What transfer learning is: architectures such as ResNet and LeNet are already trained on the ImageNet dataset. The instructor describes ImageNet as having around ten thousand output classes and covering all different types of objects. Because a network like ResNet has been trained on such an extensive dataset, that trained model can be taken and fine-tuned for one's own classification task, and the problem of training ResNet from scratch goes out of the equation.

[02:01:13] The model already trained on ImageNet is used as a pre-trained model, and it is fine-tuned for the new classification task. Since it has already learned enough from the variety of objects in ImageNet, there is no need to train ResNet, LeNet, AlexNet or EfficientNet-B0 from scratch. The pre-trained model can be downloaded, only the output layers are fine-tuned, and it is then used for the new task. That is transfer learning.

[02:02:16] The instructor sums up: transfer learning means using pre-trained deep neural network models, or pre-trained convolutional neural networks, already trained on the extensive ImageNet dataset, and fine-tuning them for one's own classification task. The advantage is that these huge networks need not be trained from scratch. Fine-tuning means not all 120 million parameters have to be learned; only about one-tenth of the total are learned, because the rest of the weights already hold enough information, and only that portion of the weights and biases is trained.

[02:03:18] This considerably reduces the training time and the computing resources needed. ResNet, LeNet and AlexNet are several of the pre-trained transfer learning approaches, and they are typical CNNs. One could follow their architecture and train them from scratch, but that is a very large computational problem because of the number of parameters. So for one's own classification task, the pre-trained model is fine-tuned. That is the advantage of transfer learning.

### Course notes

- [02:03:18] Everything discussed today is very important for the mid-semester examination.
- [02:04:25] Covered so far for CNNs, all of it important for the exam: the overview of CNNs, and problems on calculating parameters, dilation, output size, padding, stride, dilated convolution and the receptive field.
- [02:04:25] If students want another one-hour class on leftover topics or particular problems, they can tell the instructor by e-mail or on Teams, and an extra class will be held before the examination, possibly in the evening (7 or 8 PM). The instructor says CNNs had to be rushed, while the other topics were covered in detail.
- [02:05:59] All the problems, slides, materials and animations are on the Teams platform, and students should go through them.

[02:06:52] The lecture ends with goodbyes. This is the end of the transcript, with no cut mid-sentence.
