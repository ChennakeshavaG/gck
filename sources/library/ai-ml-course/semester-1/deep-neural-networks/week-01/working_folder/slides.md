# Slides 1 to 41: Deep Neural Networks, session 1: Introduction to Deep Learning

Typed out from `slides.pptx` ("Deep Neural Networks (AIMLCZG511)", 41 slides), the deck
of the first class (2026-10-25). The text was read from the slide XML, the speaker notes
from the notes pages, and every picture in the deck was looked at on its own. No rendering
of whole slides was made (no converter on this machine), so where a slide's picture sits
beside its text is not recorded.

Notes on this copy:

- Every slide carries a page number in the bottom corner and the BITS Pilani header band
  and faint crest. They are not repeated below.
- Many slides carry handwritten ink, added by the lecturer while teaching, mostly red and
  on slide 5 also light blue. In the file the ink is stored as a separate transparent
  picture. Where it can be read it is noted under `Ink:`; where it cannot, that is said.
- Slide 2 names the author of the deck. The name is left out; published authors cited on
  the slides are kept.
- The ink on slide 4 includes an email address and a phone number. They are left out.
- Four slides are pasted screenshots of news pages (19, 20, 23, 24). Reporters' bylines on
  them are left out.
- Six slides are section dividers with only a title: 3, 9, 14, 18, 27, 37.

## Slide 1: Deep Neural Networks (AIMLCZG511)

Deep Neural Networks (AIMLCZG511)

DNN Team

Picture: title slide. A sketch of the BITS Pilani clock tower with a blue sky, the BITS
Pilani crest and "BITS Pilani, Pilani | Dubai | Goa | Hyderabad". Not worth keeping.

## Slide 2: Acknowledgement

The author of this deck (name left out) gratefully acknowledges the authors who made their
course materials freely available online.

Picture: none.

## Slide 3: Course Logistics

Section divider. Only the title "Course Logistics".

Picture: none.

## Slide 4: What we Learn.... (Module Structure)

1. Deep learning - What, Why, where
2. Artificial Neuron and Perceptron
3. Linear Neural Network for Regression
4. Linear Neural Network for Classification
5. Deep Feedforward Neural Network
6. Convolutional Neural Network
7. Recurrent Neural Networks
8. Attention Mechanism
9. Transformer
10. Optimization of Deep models
11. Regularization for Deep models

Speaker notes: Talk about each topic in 1 or 2 sentences.

Ink (red, two layers; the slide is covered in handwriting):

- Ticks beside most of the module names.
- Top: "1) Development (?) ... -> -> -> 4) Deep Learning", and beside it "a) I will not go
  by [the slides] completely".
- "BERT" and "ResNet 50", near the later modules.
- A chain: $x_i \to h_1$, $h_1 = f(x_i)$, $h_2 = f(h_1)$, ..., $h_n = f(h_{n-1})$,
  $y_i = f(h_n)$: each layer is a function of the one before.
- "LSTM -> RNN + memory cell", with "forget gate" written near it, and "Transfer
  Learning" underlined.
- Top right, boxed: $\frac{\partial z}{\partial x} = \frac{\partial z}{\partial y} \cdot
  \frac{\partial y}{\partial x}$ (the chain rule; some letters are unclear).
- Right: "70%" over a line over "30%".
- "1. Msg me in Teams", followed by an email address and a phone number (left out).
- Bottom left: "I/P" on the left, a row of boxes $h_1, h_2, h_3, \ldots$ joined by arrows,
  and "O/P" on the right, with a double arrow over the whole row (the depth).
- Bottom right, numbered 3: "I/P -> [hidden] -> O/P", with "Latent space" pointing at the
  middle and a row of pulses drawn above.
- Second layer: a row of loops along the bottom with arrows back and forth, ending at a
  small stick figure, and a circle with a line at the top right. No words.

Picture: the lecturer's tour of the course in ink: layers as nested functions, the chain
rule, LSTM as an RNN with a memory cell, transfer learning and the latent space between
input and output. Not worth keeping as a picture (the readable parts are typed above, and
it carries contact details).

## Slide 5: Books

- Text book
  - Dive into Deep Learning by Aston Zhang, Zack C. Lipton, Mu Li, Alex J. Smola.
    https://d2l.ai/chapter_introduction/index.html
- Reference book
  - Deep Learning by Ian Goodfellow, Yoshua Bengio, Aaron Courville.
    https://www.deeplearningbook.org/

Speaker notes: The text book is freely available for download.

Ink (red):

- Left: "1. Probab..." (? not clear), with a tick.
- "2. Stanford course, Andrew Ng" with an arrow to "200 to 120 pages" (? not clear).
- "3. Khan's academy".
- Top right, boxed: "Follow me: 1) BITS slides 2) [the professor's ?] notes 3) Lectures".

Ink (light blue, a second layer):

- Top left, a small box with "I/P", "Image" and "O/P" (?), an arrow to "Memory".
- Top right: a row of small boxes joined by arrows, ending at "Extracted Feature".
- Middle: a grid labelled "224" on two sides and "RGB", cut into squares; arrows from it
  to "Image patches", which are numbered 1, 2, 3, ... with the numbers "14" and "12"
  under them (?). "1 . . . . 5" and "Pooling" (?) on the left.
- $h_1 = f(x_i)$, $h_2 = f(h_1)$, $h_2 = f(f(x_i))$.

Picture: none apart from the ink. The ink sketches an image of 224 by 224 pixels cut into
patches, features extracted layer by layer, and the nesting $h_2 = f(f(x_i))$. Not worth
keeping (partly unreadable; the readable parts are typed above).

## Slide 6: Evaluation Components and Schedule

| Component | Name | Weightage | Type |
| --- | --- | --- | --- |
| EC 1 | Quiz I | 5 % | Pre-midsem |
| EC 1 | Quiz II | 5 % | Post-midsem |
| EC 1 | Practice Lab Assignment I | 10 % | Pre-midsem |
| EC 1 | Situated Learning Assignment II | 10 % | Post-midsem |
| EC 2 | Mid sem Exam | 30 % | Sessions 1-8 |
| EC 3 | Compre Exam | 40 % | Sessions 1-16 |

EC1 = Quiz I + Quiz II + Assignment I + Assignment II

(On the slide "EC 1" is written once, in the first of its four rows.)

Ink (red): "EC1, EC2, EC3" at the top, with EC1 circled. A tick beside each EC 1 row and
"30 marks" (underlined) beside them; "30 marks" beside the mid sem row; "40 marks" beside
the compre row, with what looks like "100" under it. "[closed book]" beside the mid sem
exam and "[open book]" beside the compre exam. Arrows at the Quiz rows in the Type column.

Picture: none apart from the ink.

## Slide 7: Course Logistics

- Refer Taxila for the following
  - Handout
  - Schedule for Webinar
  - Schedule of Quiz, and Assignments.
  - Session Slide Deck
  - Demo Lab Sheets
  - Quiz-I, Quiz-II
  - Assignment-I, Assignment-II
  - Sample QPs
- Virtual Lab
  - Practice lab sheets
- Lecture Recordings
  - Available on Microsoft teams

Speaker notes: Instruct the students to follow Taxila announcements for updates. Instruct
that the IC (instructor in charge) will be responsible for answering all queries regarding
the course.

Picture: none.

## Slide 8: Honour Code

All submissions for graded components must be the result of your original effort. It is
strictly prohibited to copy and paste verbatim from any sources, whether online or from
your peers. The use of unauthorized sources or materials, as well as collusion or
unauthorized collaboration to gain an unfair advantage, is also strictly prohibited.
Please note that we will not distinguish between the person sharing their resources and
the one receiving them for plagiarism, and the consequences will apply to both parties
equally.

In cases where suspicious circumstances arise, such as identical verbatim answers or a
significant overlap of unreasonable similarities in a set of submissions, will be
investigated, and severe punishments will be imposed on all those found guilty of
plagiarism.

Picture: none.

## Slide 9: What is Deep Learning?

Section divider. Only the title "What is Deep Learning?".

Picture: none.

## Slide 10: Definitions of Deep Learning

- Deep Learning is a type of machine learning based on artificial neural networks in which
  multiple layers of processing are used to extract progressively higher level features
  from data.
- Deep learning is a method in artificial intelligence (AI) that teaches computers to
  process data in a way that is inspired by the human brain.
- Deep learning is a machine learning technique that teaches computers to do what comes
  naturally to humans: learn by example.
- Deep learning is a subset of machine learning, which is essentially a neural network
  with three or more layers.
- Deep Learning gets its name from the fact that we add more "Layers" to learn from the
  data.

Ink (red): a few underlines and a tick, and a small sketch in the bottom right corner (a
shape like a boat or an eye). No words.

Picture: none apart from the ink.

## Slide 11: Where in AI sits DL?

AI is a general field that encompasses machine learning and deep learning, but that also
includes many more approaches that don't involve any learning.

Picture: nested circles. Artificial Intelligence holds Machine Learning, which holds
Neural Networks, which holds Deep Learning. An orange circle, Data Science, overlaps
Machine Learning, Neural Networks and Deep Learning and reaches outside Artificial
Intelligence. Worth keeping.

Ink (red): the AI ring and the overlap with Data Science are shaded with strokes. Beside
it: "Data Sc -> ML + NN + DL + AI + <some other things>", with an arrow from "some other
things" to "Maths, Statistics, Programming, Data structures, DB, Optimization".

## Slide 12: AI - ML - DL

- AI: Artificial intelligence is the science of making things smart. The aim is to make
  machines perform human tasks. Eg: Robot cleaning a room.
- ML: Machine learning is an approach to AI. The machine learns or performs tasks through
  learning by experience.
- DL: Deep Learning is a technique for implementing machine learning to recognise
  patterns.

Ink (light blue): a circle, and "??" under it. No other words.

Picture: none apart from the ink.

## Slide 13: Deep (Machine) Learning

- Deep learning is a specific subfield of machine learning.
- Learning representations from data that puts an emphasis on learning successive layers
  of increasingly meaningful representations.
- The deep in deep learning stands for this idea of successive layers of representations.
- The number of layers that contribute to model the data is called the depth of the
  model.
- In deep learning, the layered representations are learned via models called neural
  networks, structured in literal layers stacked on top of each other.

Picture: none.

## Slide 14: Why Deep Learning?

Section divider. Only the title "Why Deep Learning?".

Picture: none.

## Slide 15: Why Deep Learning?

- Data and Storage
  - Large amounts of data
  - Lots and lots of unstructured data like images, text, audio, video
  - Cheap, high-quality sensors
  - Cheap data storage
- Computation
  - Cheap computation: CPU, GPU, distributed clusters
- Algorithms
  - Learn by examples
  - Automated feature generation
  - Better learning capabilities
  - Scalability
  - Advance analytics can be applied

Picture: none.

## Slide 16: Why deep learning?

Speaker notes: As the amount of data grows, traditional learning algorithms do not give
better performance. The larger (meaning deeper) the NN, the better the performance, as the
amount of data grows.

Picture: a hand-drawn chart titled "Scale drives deep learning progress", credited to
Andrew Ng. Vertical axis "Performance", horizontal axis "Amount of data (m)", with
"labeled" and "(x, y)" written under it. Four curves rise from the origin together while
data is small (a bracket marks "small training sets") and then part: "Traditional learning
algo (SVM, logistic regression, ...)" (red) flattens first and lowest, then "small NN"
(yellow), "medium NN" (blue), and "large NN" (green) keeps rising highest. Worth keeping.

Ink (red, a second layer, over the whole slide):

- "Linear Regression -> $h_\theta(x) = \theta_0 + \theta_1 x_1 + \theta_2 x_2 + \cdots +
  \theta_n x_n$", with the terms $\theta_1 x_1 + \theta_2 x_2$ boxed, and "y = mx + c"
  circled below.
- "Weights / bias" boxed; "weights -> randomly initialized".
- $\hat{y} = w x_1 + w x_2 + x_0$ (as written), then
  $\hat{y} = \sum_{i=0}^{n} w_i x_i + b$, with a circle marked "Activation function".
- A small network: inputs $x_1, x_2$ -> a hidden layer of three nodes -> $\hat{y}$.
- "x1, ..., xn" with an arrow into a circle; "Back" with an arrow up on the right, and a
  line looping back from the activation function to the start (the backward pass).

Picture (ink): the step from linear regression to an artificial neuron: weighted sum plus
bias, then an activation function, weights randomly initialized and adjusted going back.
Worth keeping.

## Slide 17: Deep Learning Timeline

Picture: a timeline from 1940 to 2030 with green labels above and below:

| Year (about) | Event | People or team |
| --- | --- | --- |
| 1943 | McCulloch-Pitts Neuron | W.S. McCulloch and W. Pitts |
| 1949 | Hebbian Learning Rule | D.O. Hebb |
| 1958 | Perceptron | Frank Rosenblatt |
| 1960 | ADALINE and MADALINE | Bernard Widrow and Ted Hoff |
| 1969 | XOR Problem | Minsky and Papert |
| 1974 | Backpropagation (Theory) | Paul Werbos |
| 1987 | TD-Gammon; Early RNNs | J. Schmidhuber and S. Hochreiter |
| 1990 | LeNet-5 CNN | Yann LeCun |
| 1997 | LSTM | S. Hochreiter and J. Schmidhuber |
| 2006 | Deep Belief Networks | Geoffrey Hinton |
| 2012 | AlexNet Wins ImageNet | Krizhevsky, Sutskever and Hinton |
| 2014 | GANs | Ian Goodfellow |
| 2017 | Transformer Architecture | Ashish Vaswani et al. |
| 2018 | BERT | Jacob Devlin et al. |
| 2020 | GPT-3 | OpenAI Team |
| 2022 | ChatGPT | OpenAI Team |
| 2024 | Sixth Gen TPU (V6) | Google |
| 2025 | Alpha Genome | DeepMind Team |

The years are read from where each label's line meets the axis, so they are close but not
exact. A red dot on the axis marks about 2026 (now). Worth keeping.

Ink (red): a row of arrows along the timeline, left to right. No words.

## Slide 18: Applications of Deep Learning

Section divider. Only the title "Applications of Deep Learning".

Picture: none.

## Slide 19: Breakthroughs with Neural Networks

Speaker notes: Speech recognition using DNN. Explain wake words like Alexa and Siri
recognition, where speech is the input and the app responds to the query.

Picture: a screenshot of a TechNewsWorld article, "Microsoft AI Beats Humans at Speech
Recognition" (Oct 20, 2016): Microsoft's speech recognition had surpassed the performance
of human transcriptionists. Not worth keeping.

## Slide 20: Breakthroughs with Neural Networks

Speaker notes: Translation of text from one natural language to another, where the input
is textual and (the note breaks off here).

Picture: a screenshot of a Google blog post, "Found in translation: More accurate, fluent
sentences in Google Translate" (Nov 15, 2016). Not worth keeping.

## Slide 21: Breakthroughs with Neural Networks

Speaker notes: Identifying and recognizing various objects in an image. The input is an
image. OBJECT RECOGNITION.

Picture: a city square with coloured boxes drawn round what a detector found, each with a
label: "Building" (three), "HUMAN" (many), "Bag" (several), "Pushcart", "Bicycle". Worth
keeping (one clear example of object detection).

## Slide 22: Breakthroughs with Neural Networks

Speaker notes: Multi object recognition, or an object within an object.

Picture: a highway with cars in boxes, each named by model: "Nissan Sentra", "Honda
Accord", "Honda Cr-V", "Chevrolet Cobalt". One box (the Chevrolet) sits inside a larger
box round a truck behind it. Not worth keeping (slide 21 shows the same idea).

## Slide 23: Breakthroughs with Neural Networks

Speaker notes: In gaming, DNNs outperform the champions. We started with Deep Blue for
chess and moved on to AlphaGo.

Picture: three parts. A screenshot of the DeepMind AlphaGo page ("Explore the AlphaGo
Games"); a photo of a Go player at the board with his hand on his head; and Figure 1 of
the AlphaZero paper: three charts of Elo rating against thousands of training steps (0 to
700). In chess AlphaZero passes Stockfish within about 100 thousand steps; in shogi it
passes Elmo; in Go it passes AlphaGo Lee and comes level with AlphaGo Zero. Caption:
training AlphaZero for 700,000 steps, Elo computed from games at one second per move.
Worth keeping (the Elo charts).

## Slide 24: Breakthroughs with Neural Networks

Speaker notes: Recently ChatGPT is making waves using its language models for dialogues.

Picture: the OpenAI page "Introducing ChatGPT": "We've trained a model called ChatGPT which
interacts in a conversational way. The dialogue format makes it possible for ChatGPT to
answer followup questions, admit its mistakes, challenge incorrect premises, and reject
inappropriate requests." Not worth keeping.

## Slide 25: Applications of Deep Learning

| Application | Input | Output | Neural Network |
| --- | --- | --- | --- |
| Real Estate | House features | House Price | Std NN |
| Photo Tagging | Image | Text | CNN |
| Object detection | Image | Bounding box | CNN |
| Speech Recognition | Audio | Text transcript | RNN |
| Translation | English Text | French Text | RNN |
| Autonomous driving | Image, Sensors, Radars | Position of other cars, objects, signals | Hybrid NN |

(The table is a picture on the slide.)

Ink (red): a tick beside each row on the left, and a short line beside each row on the
right, with ticks at the top and bottom.

## Slide 26: Many more applications....

- Predict tomorrow's weather given geographic information, satellite images, and a
  trailing window of past weather.
- Take in a question, expressed in free-form text, and answer it correctly. (Q&A)
- Take in an image and identify all the people it contains, drawing outlines around each.
  (Object detection)
- Present users with products that they are likely to enjoy but unlikely, in the natural
  course of browsing, to encounter. (Recommendation systems)

Speaker notes: Highlight that the input for each of the above is unstructured data like
images, text, and web stream clicks. It also involves looking for a pattern that changes
over time, and we need our programs to adapt. The relationship (say between pixels and
abstract categories) may be too complicated, (the note breaks off here).

Picture: none.

## Slide 27: Key components of DL problem

Section divider. Only the title "Key components of DL problem".

Picture: none.

## Slide 28: Core components of DL problem

1. The data that we can learn from.
2. A model of how to transform the data.
3. An objective function that quantifies how well (or badly) the model is doing.
4. An algorithm to adjust the model's parameters to optimize the objective function.

Speaker notes: Refer to section 1.2 (of the text book). Each point is elaborated in the
next slides.

Picture: "Data" -> a large circle "Learning Algorithm", with a smaller circle "Loss
Function" inside it -> "Model". Worth keeping.

## Slide 29: Data

- Collection of examples.
- Data has to be converted to a useful and suitable numerical representation.
- Each example (or data point, data instance, sample) typically consists of a set of
  attributes called features (or covariates), from which the model must make its
  predictions.
- In supervised learning problems, the attribute to be predicted is designated as the
  label (or target).

$\text{Data} = \mathcal{D} = \{X, t\}$ (a picture on the slide)

Speaker notes: We need the right data. The data they handle might include bias (from
multiple sources) which the model can capture; this can result in undesired consequences.

## Slide 30: Data

- Data = $\mathcal{D} = \{X, t\}$
- Number of features = Number of Dimensions = $d$
- Number of examples = $N$
- As the number of features increases, we say the dimensionality increases.

Speaker notes: the same as slide 29.

Picture: a table of houses. A bracket over the columns is labelled "Features", "(Target)"
is written over the Price column, and a bracket down the rows is labelled "Examples".

| ID | Bedrooms | Location | Sq Ft | Price |
| --- | --- | --- | --- | --- |
| 1 | 3 | Urban | 1500 | 350K |
| 2 | 2 | Suburban | 1200 | 280K |
| 3 | 4 | Urban | 2000 | 520K |
| 4 | 3 | Rural | 1800 | 310K |
| 5 | 2 | Suburban | 1100 | 245K |
| 6 | 5 | Urban | 2500 | 680K |
| 7 | 3 | Rural | 1600 | 275K |
| 8 | 4 | Suburban | 1900 | 425K |

Not worth keeping as a picture (fully typed here).

## Slide 31: 2. Model

- Model denotes the computational machinery for ingesting data of one type, and spitting
  out predictions of a possibly different type.
- Deep learning models consist of many successive transformations of the data that are
  chained together top to bottom, thus the name deep learning.

Speaker notes: Wake words are Alexa, Hey Siri, Hey Google. Another example is face
recognition, where the input is an image and the output is again yes/no. Fingerprint
recognition.

Picture: Fig. 1.1.1 of the text book, "Identify a wake word": a person's face and sound
waves -> a microphone -> a box "Wake word model" -> "{yes, no}". Worth keeping.

## Slide 32: 3. Objective Function

- Learning means improving at some task over time.
- Objective functions are formal measures to denote how good (or bad) a mathematical
  model is.
- By convention, objective functions are defined so that lower is better.
- Because lower is better, these functions are sometimes called loss functions.

Speaker notes: You can take any function for which higher is better, and turn it into a
new function that is qualitatively identical but for which lower is better by flipping the
sign. Squared error is the square of the difference between the prediction and the ground
truth.

Ink (red):

- "Regression: MSE" $= \frac{1}{n} \sum_{i=1}^{n} (\hat{y}_i - y_i)^2$
- "Classification: CE" $= \frac{1}{n} \sum \left[ \log(\hat{y}_i)\, y_i + \log(1 -
  \hat{y}_i)\,(1 - y_i) \right]$ (as written: the usual minus sign in front is missing).

Picture: none apart from the ink (the two formulas are typed above).

## Slide 33: 4. Learning Algorithms

- A learning algorithm is an algorithm capable of searching for the best possible
  parameters for minimizing the loss function.
- Popular algorithm for deep learning: gradient descent.

Ink (red): a double arrow (forward and back), with a crossed mark under it and an arrow to
"Backpropagation", underlined.

Picture: none apart from the ink.

## Slide 34: Example of the Framework

- We have to tell a computer explicitly how to map from inputs to outputs.
- We have to define the problem precisely, pinning down the exact nature of the inputs and
  outputs, and choosing an appropriate model family.
- Collect a huge dataset containing examples of audio and label those that do and that do
  not contain the wake word.

Picture: the wake word figure again (as on slide 31).

## Slide 35: How to Create a Model?

- Start with a program whose behavior is determined by a number of parameters.
- How to determine the best possible set of parameters? Use data or examples.
- Parameters improve the performance of the program with respect to the loss function.

Picture: Fig. 1.1.2 of the text book, "A typical training process": "Design a model" ->
"Grab new data" -> "Update the model" -> "Check if good enough" -> back to "Grab new data"
(a loop). Worth keeping.

## Slide 36: Train the Model

- Train the program with data to find the best set of parameters that improves the
  performance of the program with respect to the loss function.
- Once the parameters are finalised, we call the program a model.
  - Eg: The model receives a snippet of audio as input, and the model generates a
    selection among yes / no as output.
- The set of all distinct programs (input-output mappings) that we can produce just by
  manipulating the parameters is called a family of models.
  - Eg: The same model family should be suitable for "Alexa" recognition and "Hey Siri"
    recognition because they seem, intuitively, to be similar tasks.

Picture: none.

## Slide 37: Kinds of Deep Learning Problems

Section divider. Only the title "Kinds of Deep Learning Problems".

Picture: none.

## Slide 38: Learning Problems

- Supervised Learning
  - Training by examples
  - The model is given a dataset which has the data and its labels
  - Eg: Classification, Regression
  - You will learn this in this course and the Machine Learning course
- Unsupervised Learning
  - Situations where we feed the model a giant dataset containing only the features
  - Eg: Clustering, generating synthetic data (uses GAN)
  - You will learn this in the Advanced Deep Learning course and the Machine Learning
    course
- Reinforcement Learning
  - Develop an agent that interacts with an environment and takes actions over a series
    of time steps.
  - You will learn this in the Deep Reinforcement Learning course

Speaker notes: GAN: generative adversarial networks. Supervised learning is explained in
the subsequent slides. Reinforcement learning is out of scope of this course.

Ink (red): beside supervised learning, $(x_i, y_i)$ circled together, with an arrow.
Beside unsupervised learning, $x_i$ circled heavily, an arrow to $y_i$, and $y_i$ crossed
out (no labels). A curly bracket joins the two. Beside reinforcement learning: a long
double arrow and "Trial and Error. Reward-punishment".

Picture: none apart from the ink.

## Slide 39: Supervised Learning

- Each feature-label pair is called an example.
- The goal is to produce a model that maps any input to a label prediction.
- The supervision comes into play because for choosing the parameters, we (the
  supervisors) provide the model with a dataset consisting of labeled examples, where each
  example is matched with the conditional probability of a label given input features.

Picture: "Training inputs" and "Training labels" (each a stack of pages) both feed
"Supervised learning", which points down to "Model"; below, "Input" -> "Model" ->
"Output". Worth keeping.

## Slide 40: Supervised Learning Tasks

- Regression
  - "how much" or "how many" questions
- Classification
  - Binary classification
  - Multi-class classification
  - Multi-label classification
- Recommender systems
- Sequence Learning
  - Tagging and Parsing
  - Automatic speech recognition
  - Text to speech
  - Machine translation

Ink (red): arrows from Regression to "Continuous values" and from Classification to
"Discrete values", both underlined.

Picture: none apart from the ink.

## Slide 41: Further Reading

- Dive into Deep Learning (T1)
  - Chapter 1

Picture: the closing background, with "Thank You!" in the bottom right corner. Not worth
keeping.

**Pictures worth keeping:** 11 (AI, ML, NN, DL as nested circles, Data Science
overlapping), 16 (Andrew Ng's chart: performance against amount of data for traditional
algorithms and small, medium, large networks; and the ink from linear regression to a
neuron with an activation function), 17 (deep learning timeline, 1943 to 2025), 21
(object detection boxes on a street scene), 23 (AlphaZero Elo against training steps in
chess, shogi and Go), 28 (data -> learning algorithm with loss function inside -> model),
31 (wake word model, audio in, yes or no out), 35 (the training loop), 39 (supervised
learning: training inputs and labels make a model).
