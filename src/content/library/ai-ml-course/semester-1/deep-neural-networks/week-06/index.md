---
title: "Week 6"
description: "Deep feedforward networks: what a hidden layer adds, one neuron trained by hand, a network with two hidden layers worked forward, backpropagation by three rules, activation functions and the vanishing gradient, and how to size and train a network."
---

These notes build on weeks 1 to 5 of this subject: the neuron, gradient descent derived with the chain rule, the sigmoid, and the losses for each kind of task. Ideas taught there get a one-line reminder and a link. Read the pages in order. The week holds the subject's sixth lecture, taught on 6 December.

By the end of the week you should be able to:

- say why layers without a bend collapse into one, and what a hidden layer's learned features add over hand-made ones
- train one sigmoid neuron by hand: the forward pass, the three local slopes of the chain rule, and the update
- run the forward pass of a 2-3-2-1 network, count its parameters, and write each layer as one matrix product
- apply the three rules of backpropagation, compute every gradient and update every weight, and check a gradient by nudging
- say why backpropagation is fast compared with nudging each weight
- compare sigmoid, tanh, ReLU and leaky ReLU by their slopes, and explain the vanishing gradient and the dying ReLU
- choose depth, width and the output layer for a problem, size a network to its data, and say why all-zero starting weights fail
- read training and validation curves, stop early, and work through a checklist when training goes wrong

**Next:** week 7 works a full training step of another network by hand, then starts convolutional networks.

## To check

Every page of this week is a draft until you approve it.

No handwritten notes were shared. The class worked from its class notes and the neural modelling document; none of the deck's pictures is copied.

Where the pages differ from what was said in class or printed in the deck, on purpose:

- [What a hidden layer adds](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/01-what-a-hidden-layer-adds/): the definition of a linear function is given with its quantifier the right way round. Polynomial features are nonlinear in the input and linear in the weights (class said they do not introduce nonlinearity). A hidden layer maps to as many dimensions as it has neurons, which may be fewer, and nothing is projected back. Depth follows week 1 (the layers that compute); the page notes that spoken usage counts only the hidden layers.
- [One neuron trained by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/02-one-neuron-trained-by-hand/): an epoch is one pass over all the training examples (class said one forward and one backward pass). A slip that the error goes up is written as down.
- [A network with two hidden layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/): the network has 20 parameters, not the 35 counted in class. The output weight from the second neuron of layer B is −0.3, and that layer's second bias is −0.05. "Class 2" is class 0. A test set is held out before training, not taken from a batch. The near-equal predictions come from small starting weights and two sigmoid layers.
- [Backpropagation through the network](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/): the third rule gives the gradient of every weight in the network (class described it as a rule for the input end). Divide by the batch size once: the deck divides twice, which makes every gradient that many times too small. The class notes put the speed-up of backpropagation at about P/2; the page gives that figure and adds that counting matrix products gives about P/3. The values after repeated updates are 0.683, 0.823, 0.864 and 0.899 after 10, 50, 100 and 500 updates (the map had them one update early).
- [Choosing activation functions](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/): ReLU avoids the vanishing gradient because its slope is 1, not because it is cheap. A dying ReLU is a neuron with a negative sum for every input. The exploding gradient comes from multiplying many factors above 1. Degradation (training error rising with depth) is not caused by vanishing gradients. Leaky ReLU is closer to zero-centred than ReLU, not zero-centred as the deck marks it.
- [Depth, width and designing a network that trains well](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/): a multi-class output uses softmax, not sigmoid. The universal approximation theorem is about one hidden layer; "depth needs fewer parameters" comes from practice. Adaptive methods set a step for each parameter. Underfitting is cured by a bigger network or longer training, not more data. A train and test split needs a third, validation set. The deck's sizing counts are corrected (109,386, 52,650, 12,730 and 677,381).

Added beyond the class, to confirm you want them:

- the corrected linearity check worked with numbers, hand-made against learned features, and a change-of-basis picture (page 01)
- the full-precision values, pass 2, the run to the stopping threshold, and a demo that trains one neuron (page 02)
- the batch prediction, the cost of a forward pass for the digit network, and general parameter counts (page 03)
- the derivation of the three rules, the gradient check, memoisation, a training loop sketch, and a demo that steps the network (page 04)
- leaky ReLU, PReLU and ELU, the exploding gradient with clipping, and a demo of slopes over depth (page 05)
- the three "design a network" sizing examples from the numerical deck, which no class worked; past mid-sem papers ask for exactly this. Page 06 runs about 4,300 words because of them; they could become their own page if you prefer. Also the worked all-zero start and early stopping in code (page 06)

Things a writer or checker was unsure of:

- The batch size is written $m$ on every page of this week, because B already names a layer of the worked network. The owner can still choose $B$ instead.
- The two sizing rules (depth from the data size, parameters at most a fifth of the examples) come only from the numerical deck; page 06 calls them rough guides.
- The demos have been checked in a browser at phone width but not yet on a phone by touch.

## Course notes

- The week's materials are on Teams: the class notes, the module 5 deck, the numericals and the neural modelling document. More numericals may follow.
- A network this large will not be set in the exam. A smaller one, or part of one, can be: only the forward pass, only the backward pass with the forward values given, or up to layer two. See [Deep Neural Networks: what the mid-sem asks](/library/ai-ml-course/semester-1/mid-sem-revision/02-deep-neural-networks/), whose small feedforward network question is this week's material.
- In a question, use the formula and the derivative of the activation function the question names.
- The slide on the network's backward pass comes up again next class.
- Lectures 7 and 8 are on CNNs. Raise problems by email, on Teams or in class.
