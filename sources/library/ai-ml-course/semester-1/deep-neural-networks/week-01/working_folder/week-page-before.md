---
title: "Week 1"
description: "What deep learning is and where it sits, the networks this subject covers, data and features, how any model learns from its error, why deep learning is needed, and how a deep network trains backwards from its output."
---

These notes assume the Machine Learning subject up to its week 5 (supervised learning, linear regression, the cost function, gradient descent, overfitting) and the first weeks of Mathematical Foundations. Ideas taught there get a one-line reminder and a link. Read the pages in order. The week holds the subject's first lecture, taught on 25 October.

By the end of the week you should be able to:

- place deep learning inside AI, machine learning and neural networks, and say how data science overlaps them
- name the input, hidden and output layers of a network, say why a hidden layer is called hidden, and say when a network counts as deep and how its depth is counted
- write a feedforward network as a chain of functions, one per layer, and say why each layer has its own function
- say what a CNN, an RNN, an LSTM and a transformer are each built for, and why pooling, a memory cell and attention were introduced
- tell features, labels and examples apart in a table, in text and in an image, and count the features of a colour image
- tell supervised, unsupervised and reinforcement learning apart by what the data holds, and regression from classification by what the output is
- follow one learning step by hand: predict, measure the error, change the parameters while the form of the model stays fixed
- compute a mean squared error and a binary cross-entropy for a few rows, and say which loss suits which task
- name the four parts of every deep learning problem: data, model, objective function and learning algorithm
- give three reasons deep learning is needed, and say why a neuron needs an activation function
- describe backpropagation: the error is measured at the output, the slopes are worked out backwards with the chain rule, and gradient descent changes the weights
- say what the vanishing gradient is and why it shows up in deep networks

**Next:** week 2 starts the artificial neuron and the perceptron.

## To check

Every page of this week is a draft until you approve it. The voice was approved on [What deep learning is](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/).

No handwritten notes were shared. Much of the class was drawn on a board the transcript cannot show, so those stretches are rebuilt from what was said.

Where the pages differ from what was said in class, on purpose:

- [What deep learning is](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/): the 50 in ResNet-50 counts layers with weights (49 convolution and 1 fully connected), not hidden layers. The smallest network *with a hidden layer* has three layers; a perceptron has none. "Latent space" is the space a hidden layer's values live in, not the layer itself. Each layer has its own function, so the chain is written $f_2(f_1(x))$, and $f(f(x))$ is called a loose shorthand. ResNet's shortcuts are noted as still feedforward.
- [A tour of the networks this course covers](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/): a real kernel is small (often 3 by 3) and visits every position at its stride; the picture of 16 large tiles is kept and tied to vision transformers, which do cut images into patches. ChatGPT is a transformer decoder (class said encoders). An LSTM carries its memory cell from time step to time step, not from layer to layer. The memory never grows because it is a vector of fixed length chosen before training; the class's answer (earlier layers squeezed into later ones, the final-year exams) is kept beside it. Long-term dependency is the problem and the vanishing gradient its training cause (class treated them as one). The session plan follows the handout (16 sessions, the 16th a review).
- [Data, features and labels](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/): an ID column is not a feature (the slide counts it as one). A count is still regression, because it is an amount. Encoding a location turns one column into several.
- [How a model learns from its error](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/): once the parameters are tuned to the held-back row's error, that row is being trained on and is no longer a test; the page says how a test row is kept honest. The coefficients of $\hat{y} = 2x_1 + 3x_2 + 1$ only illustrate the form (the two boards wrote them in different orders, and with real sizes they would not give 1200). The learned function takes only $x$, $\hat{y} = f(x)$; the board wrote $f(x_i, y_i)$. MSE has no square root (it was once read out with one). The board's binary cross-entropy lost its minus sign; the page writes it correctly. If no member of a model's family fits, the family can be widened, as polynomial regression does, or the model changed.
- [Why deep learning, and how a deep network trains](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/): backpropagation works out every weight's slope from the output backwards, and gradient descent then changes all the weights at once (class described changing the last layer first). PyTorch and TensorFlow are named as the libraries (class said scikit-learn, which has only a small network). On the data-against-performance chart a small network beats a traditional algorithm only once there is plenty of labelled data. $\frac{dx}{dz} = \frac{dx}{dy}\frac{dy}{dz}$ is the chain rule (class called it the partial derivative). Biases usually start at 0, weights at small random values.

Added beyond the class, to confirm you want them:

- the edges, parts and faces picture, feature construction as the link to hidden features, and the Java `andThen` pipeline (page 01)
- why a fully connected network suits images badly (about 150 million first-layer weights), a kernel's 9 products, $h_t = f(h_{t-1}, x_t)$ with a Java loop, BERT and GPT sizes, the GRU, dropout and weight decay in a line each, and the timeline drawn to scale (page 02)
- pixel values 0 to 255, three colour channels and 150,528 numbers, multi-label classification and sequence learning explained, $P(y \mid x)$ for classifiers (page 03)
- the finished MSE (about 0.047), RMSE, a two-row binary cross-entropy example and the confident wrong answer, why MSE is not used for yes or no (page 04)
- the algebra of stacked linear layers, a worked backpropagation example by hand with a 7-line PyTorch check, why weights start random, why the gradient vanishes ($0.5^{10} \approx 0.001$) (page 05)

Things a writer or checker was unsure of:

- Page 03's figure of supervised learning (slide 39) and page 04's figure of data, learning algorithm and model (slide 28) show a similar picture. Both are kept; say if one should go.
- The PyTorch snippet on page 05 was worked out by hand, not run (PyTorch is not installed on this machine).
- The handout puts the sigmoid in session 4 and nonlinearity in session 5, while class said activation functions come next week; page 05 says "later weeks".
- Pages 02, 04 and 05 run a little over the 2,500 words aimed for (2,550 to 2,800 words of prose); the fixers stopped where cutting more would drop facts.
- The analogy of lecturers teaching the same content in their own styles, used in class for why each algorithm has a fixed form, is left out of page 04, which keeps the Java and letter A analogies.

## Course notes

- The subject has three evaluation components. EC 1 (30%): two quizzes of 5% each, a practice lab assignment of 10% and a situated learning assignment of 10%; their dates and weights are tentative and are published in Taxila. EC 2 (30%): the mid-semester exam, closed book, covering sessions 1 to 8. EC 3 (40%): the comprehensive exam, open book, covering the whole subject. How open book works is to be explained later.
- The handout lists 16 sessions; the 16th reviews sessions 1 to 15. The mid-semester portion ends with transfer learning and fine-tuning in the deep CNN sessions.
- Teaching is about 70% pen and paper and 30% slides, kept in line with the slides and the handout. Notes are handed out for some modules, because the slides are not always deep enough. Anyone who finds the method hard to follow can say so. Other sections of the subject are taught by other lecturers in their own styles, and a student may join another section.
- Regular attendance is asked for: recordings exist, but questions are answered in class.
- To reach the lecturer: a Teams message first; if there is no reply in 24 hours, an email to the official address; only in an extremely urgent case after that, WhatsApp.
- Material is shared in the lecturer's Teams channel under Shared (folders such as Lecture 1 PPT, Lecture 1 notes, Course handout), and the recording of each class appears there automatically. The learning facilitators post the slides and handout on Taxila. A broken handout link on Taxila was reported in class; the handout is in Teams.
- Books and resources: *Deep Learning* by Goodfellow, Bengio and Courville is the reference for clearing concepts; Stanford Online and Andrew Ng's lectures go further; Khan Academy for the maths. For the exams, the lectures, the slides and the lecturer's notes are enough.
- Exams are written on paper. Students in India sit them at exam centres; students abroad sit them online. Everyone photographs the answer scripts and uploads them to the exam portal, where they are evaluated; students at a centre also hand the scripts to the invigilator.
- Online exams are proctored automatically and strictly. If unfair means are found, the paper is cancelled and the decision is final. Such systems give false positives (a student flagged who did nothing wrong), so be careful. A student described a noise outside stopping an exam until a human proctor heard the explanation: tell the proctor beforehand about any noise you expect, and explain to the proctor if the system flags you.
- The maths this subject needs (partial derivatives, the chain rule, matrix and vector operations) comes from the Mathematical Foundations subject and the Machine Learning posts on gradient descent, and is refreshed where it is used, as in [Why deep learning, and how a deep network trains](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/).
- Reinforcement learning is a separate subject in the next semester.
- Each topic will come with code demonstrations, where the applications of deep learning are shown.
- Between the overview and the definitions, the lecturer checked that the first hour (course plan, modules, evaluation) had been followed.
