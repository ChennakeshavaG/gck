---
title: "Week 2"
description: "The artificial neuron and its parts, the perceptron and the line it draws, how a perceptron learns its weights, why XOR needs more than one line, activation functions, and how hidden layers bend the boundary."
---

These notes build on week 1 of this subject and on the Machine Learning posts on lines, the cost function and gradient descent. Ideas taught there get a one-line reminder and a link. Read the pages in order. The week holds the subject's second lecture, taught on 1 November.

By the end of the week you should be able to:

- name the parts of a brain cell and the part of an artificial neuron each one became, and say where a network keeps what it has learned
- compute a neuron's weighted sum and say what the weights and the bias each do to its line
- say what a perceptron adds to a neuron, set its weights by hand for AND, OR, NAND, NOR and NOT, and draw the line it draws
- run the perceptron learning algorithm by hand on a small gate, and say when it is sure to stop
- write the gradient descent update with the right sign, and say why the perceptron's own rule is not gradient descent on the squared error
- show that no single line can compute XOR, and why stacking layers without a bend stays a single line
- say what an activation function is, and compute the step, sigmoid, tanh and ReLU at a few values
- solve XOR with one hidden layer set by hand, and say what a hidden layer does to the points
- tell parametric from non-parametric models, and say when a network is worth its cost

**Next:** week 3 trains one neuron for regression by gradient descent, derived with the chain rule.

## To check

Every page of this week is a draft until you approve it. The subject's voice was approved on [What deep learning is](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/) in week 1, so no new sample was written.

No handwritten notes were shared. The seven board slides are redrawn as figures; none is copied.

Where the pages differ from what was said in class, on purpose:

- [From a brain cell to an artificial neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/01-from-brain-cell-to-artificial-neuron/): a synapse's strength maps to a weight, as in the deck (class likened the synapse to the activation function). The bias shifts the line and the weights turn it (class said the bias changes its orientation). All the neurons of a layer compute at the same time (class said "learn"). Brain numbers: about 86 billion neurons, each joined to $10^4$ to $10^5$ others, from the deck (class said $10^6$ to $10^7$). The step count uses recognition in about 0.1 s, which gives the deck's 100 steps. The answer to "what is wrong with the origin" is replaced by a better one: the bias moves the whole line, so it affects every prediction.
- [The perceptron: a neuron that draws a line](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/): the AND weights were picked by hand to test the perceptron, not at random. The price threshold is 3,000, as spoken (the board wrote 340), and the $z$ values are the right ones for the AND weights.
- [Logic gates, and how a perceptron learns its weights](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/): the gradient descent update has a minus sign and no extra input on the end. The board wrote it with a plus and an extra $x_j$; the page shows that version makes the error grow (9 to 32.49) while the right one shrinks it (9 to 2.25). The perceptron learning algorithm, skipped in class, is taught from the deck, with NOT and OR run by hand.
- [XOR, the limit of one line, and the activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/): ReLU is $\max(0, z)$ and has no upper limit (class said "between -1 and +1" and "max of the value and one"). "The data is non-linear" is written as "not linearly separable".
- [How hidden layers bend the boundary](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/): a hidden layer maps the points into as many dimensions as it has neurons, which may be fewer, and nothing is projected back; the bend is what matters. The exact word for the class's "projecting" is mapping. Not every model turns nonlinear data into linear data (k-nearest neighbours fits nothing), and a decision tree is model-based yet non-parametric.

Added beyond the class, to confirm you want them:

- the fork-join analogy for a layer computing at once, and a demo of a line with and without an intercept (page 01)
- the line's equation for AND, scaling all the weights, and a demo that moves a perceptron's line over the four corners (page 02)
- the whole learning algorithm with NOT and OR worked, NAND and NOR weights, the convergence theorem, the one-step example both ways, and a demo that steps through OR (page 03)
- a proof that no line computes XOR, the matrix form of the collapse, the activation formulas with worked values, and a demo of four activation functions (page 04)
- the XOR network set by hand, the ring lifted into 3D, a version of XOR with the bend removed, the universal approximation theorem with its limits, and a demo that moves the hidden thresholds (page 05)

Things a writer or checker was unsure of:

- Slide 5's new coordinates "(4, 9, 0, 0, ...)" are read as the squares of (2, 3). Page 05 uses squaring only as an example.
- The y column of the board's first table (3, 4, 5) is read from the ink; the transcript marks it unclear. Nothing else on page 02 depends on it.
- The demos have been checked in a browser at phone width but not yet on a phone by touch.
- Most pages run over the 2,500 words aimed for, counting What to remember and Test yourself; the fixers stopped where cutting more would drop facts.

## Course notes

- Stay with one lecturer for at least three or four classes before deciding to switch section.
- How to study the subject: the lectures and slides first; after three or four lectures, the book *Deep Learning* by Goodfellow, Bengio and Courville; then Stanford Online or Andrew Ng's videos. Send doubts by email. Some classes will include coding demonstrations.
- Taking Machine Learning and Deep Neural Networks in the same semester needs extra effort; relate the two as you go.
- The course handout was missing from Taxila; it is to be uploaded to Teams. Last week's notes were also missing from Teams and are to be shared.
- The lecturer checked the pace partway through; the class said it was fine.
- The demo notebook is linked from the module 2 deck and opens only with the institute email account.
- Next class: gradient descent, then regression and classification. The board annotations are to be uploaded.
