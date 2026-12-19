# Topic map: DNN lecture 1 (posts in week-01)

Drafted 2026-12-19. Approved by the owner on 2026-12-19, with every recommendation under "For the owner" taken: subject title "Deep Neural Networks", one week per class, post 01 as the sample, the CNN correction as one line, five posts.

Blog folder: `src/content/library/ai-ml-course/semester-1/deep-neural-networks/week-01/`
(not created yet; the subject folder `deep-neural-networks/` is new and needs a title from
the owner). Date for the posts: 2026-10-25, the day of the lecture.

Sources:

- `transcript.md`, the whole recording, 00:00:07 to 02:19:41, cleaned in seven parts.
  Parts 4 and 5 overlap from 01:17:39 to 01:19:43 (slide 12 and the start of the dataset
  talk appear in both); use either copy. Small gaps between parts fall inside one post's
  range each.
- `slides.md` (41 slides) and the pictures in `slides/`. The lecturer taught about 70% on
  a board, so several slides were only flicked past (13, 15, 19 to 26, 29 to 31, 34, 36,
  39, 40). Their content is used where it helps; it is the course's own material.
- No handwritten notes. The course handout is `../handout.docx` (the plan of all 15 or 16
  sessions).

The lecture is an introduction. The first hour is the course plan, told as a tour of the
networks the course will meet; then course logistics; then what deep learning is and
where it sits; what data and features are; a full worked example of how any model learns
from its error; why deep learning is needed at all; how a deep network trains backwards
from its output; and the four parts of every deep learning problem.

## What the Library already holds

Much of this lecture repeats machine learning basics that the ML posts teach in more
depth. Those parts are kept (nothing said is left out) but told briefly, with a link, and
the words go on what is new for a neural network. Paths: ml under
`introduction-to-machine-learning/`, mfml under `mathematical-foundation-to-machine-learning/`.

- `ml/week-01/01-what-machine-learning-is` (ML, AI and data science; rows, columns and the
  answer column), `ml/week-01/04-kinds-of-learning` (supervised, unsupervised,
  reinforcement), `ml/week-01/05-supervised-learning` (classification, regression,
  decision boundary).
- `ml/week-02/05-instance-based-and-model-based-learning` (parameter, weights and bias,
  weighted sum, overfitting), `ml/week-02/06-judging-a-model-and-the-workflow` (loss,
  hyperparameter, regularization named), `ml/week-02/09-what-real-data-looks-like` (token).
- `ml/week-03/09-linear-regression-the-setup` (the hypothesis $h_\theta(x)$, a line's
  slope and intercept), `ml/week-03/10-the-cost-function` (residuals, mean squared error,
  $J$ with its $\frac{1}{2n}$).
- `ml/week-04/03-gradient-descent` (the update rule, stopping), `ml/week-04/09-bias-variance-and-overfitting`,
  `ml/week-05/01-regularization-and-ridge-regression`.
- `mfml/week-01/02-linear-equations-lines-planes-hyperplanes` (what "linear" means; heading
  "A layer of neurons is a set of linear equations"; activation function named).
- The mid-sem revision post `mid-sem-revision/02-deep-neural-networks` (past papers); link
  from the week page only.

## Posts

Five posts, about 2,000 to 2,500 words each, picture first (the `visuals` skill). Sample
post: **01**.

### 01-what-deep-learning-is.md: "What deep learning is: layers, depth and where it sits"

- Time: 00:15:08 to 00:22:23 (what makes a network deep, why feedforward); 01:10:24 to
  01:17:39 (definitions, the Venn diagram, AI, ML and DL); the student question at
  00:40:12 only for its formula $h_2 = f(f(x))$.
- Slides: 10, 11, 12, 13. Handout course description for the whole picture.
- Headings:
  1. Where deep learning sits (AI holds ML holds neural networks holds deep learning; data
     science overlaps them all and reaches outside; what data science adds: maths,
     statistics, programming, data structures, databases, optimisation). Figure: nested
     regions redrawn, with data science overlapping. Link to
     `ml/week-01/01-what-machine-learning-is` for ML, AI and data science.
  2. Three short definitions: AI makes machines do human tasks; ML learns them from
     experience; DL is a way to do ML that recognises patterns (slide 12).
  3. Layers: input, hidden, output. Figure: a small network, input layer, one hidden
     layer, output layer, every node joined to every node of the next layer. "Hidden"
     because the data never shows its values; also called the latent space (latent means
     hidden).
  4. What makes a network deep: more than one hidden layer. The minimum network has three
     layers (input, one hidden, output); add hidden layers and it becomes deep; no upper
     limit. Figure: the same input and output with 1, 3 and 6 hidden layers side by side
     (small multiples). ResNet-50 as a very deep example.
  5. Each layer learns from the one before: "progressively higher level features"
     (slides 10, 13). Depth = number of layers that model the data (slide 13). A short
     picture example: edges, then shapes, then a face (added: the usual illustration of
     slide 10's sentence).
  6. Why "feedforward": information goes one way. $h_1 = f(x)$, $h_2 = f(h_1)$, ...,
     $h_n = f(h_{n-1})$, $\hat{y} = f(h_n)$, so $h_2 = f(f(x))$: a deep network is a chain
     of functions. Figure: the chain drawn as boxes with arrows. Analogy: a pipeline of
     stages, each reading only the previous stage's output (Java streams, `map().map()`).
     No direct connection from input to output in this kind of network.
  7. What to remember; Test yourself.
- Kept questions: none of its own (the 00:40:12 formula is reused here; the question
  itself goes in post 02).
- Added beyond the lecture: the 50 in ResNet-50 counts layers with weights (convolution
  and fully connected), not hidden layers alone; edges, shapes, faces as the meaning of
  "higher level features"; the word "latent" explained.
- Links: mfml week 1 heading on a layer of neurons; post 05 for training.

### 02-a-tour-of-the-networks-in-this-course.md: "A tour of the networks this course covers"

- Time: 00:12:28 to 00:15:08 (the plan); 00:22:23 to 00:56:51 (CNN, RNN, LSTM, attention
  and transformers, and the questions, the maths question, regularization, the handout
  plan); 00:56:51 to 00:57:20 (optimisers); 02:09:22 to 02:13:16 (timeline,
  applications, the ChatGPT question).
- Slides: 4, 17, 19 to 26; handout learning plan.
- Headings:
  1. The course in one picture. Figure: the sessions as a strip, 1 introduction, 2
     artificial neuron and perceptron, 3 and 4 linear networks for regression and
     classification, 5 deep feedforward networks, 6 CNNs, 7 and 8 deep CNNs and transfer
     learning, a line marked "mid-sem", then RNNs, LSTMs and deep RNNs, attention,
     transformers, vision transformers, optimisation, regularisation. Which network suits
     which data: tables (feedforward), images (CNN), sequences (RNN, LSTM, transformer).
  2. CNNs: looking at an image a patch at a time. 224 by 224 image, a small filter
     (kernel) slides across it and picks out features from each part; pooling shrinks the
     result (max or average), keeping the strongest signals; convolution and pooling
     layers alternate. Figure: an image grid with a kernel moving across it, then a pooled
     smaller grid. Kept question 00:42:53 (pooling squeezes information into a smaller
     space).
  3. RNNs: reading a sequence in order. "I love to read ..." predicting the next word;
     30 days of closing prices predicting tomorrow's. Long-term dependency: the answer
     depends on values far back. Figure: the same cell unrolled over the words, each step
     passing its state to the next.
  4. LSTMs: adding a memory cell. Input gate, forget gate, output gate, in plain words.
     Kept questions 00:35:57 (how big is the memory cell) and 00:40:12 (does the memory
     grow as information is enriched): the lecture's answer (the forget gate discards,
     earlier layers are squeezed into later ones; the exams-in-final-year analogy) plus
     the precise answer added: the cell is a vector of a fixed length chosen before
     training (a hyperparameter), so it never grows; what changes is what it holds.
     Vanishing gradient named here, explained in post 05.
  5. Attention and transformers. Sequential processing is slow and one memory cell
     still forgets; the 2017 paper "Attention Is All You Need"; attention looks at all the
     earlier words at once, which also lets the work run in parallel. Figure: sequential
     chain against all-to-all connections. Kept question 00:44:10 (are transformers the
     best we have?): very many parameters, pre-trained models such as BERT, transfer
     learning and fine-tuning instead of training from scratch, research now on making
     transformers cheaper. Kept question 02:12:14 (is ChatGPT "deep learning"?): it is a
     transformer, which is a deep network. Added: GPT models use the decoder half of the
     transformer, not the encoder as said in class.
  6. The last two modules: optimisation (AdaGrad, RMSProp, AdaDelta, Adam, choosing
     activations, tuning hyperparameters) and regularisation (overfitting and
     underfitting, reducing overfitting). One line each, linking to
     `ml/week-04/09-bias-variance-and-overfitting` and
     `ml/week-05/01-regularization-and-ridge-regression`.
  7. Where these networks are used, and when. Timeline figure redrawn (1943 McCulloch
     Pitts neuron to 2022 ChatGPT, the ones this course meets marked). Applications table
     from slide 25 (input, output, kind of network). Slide 26's point: the inputs are
     unstructured data and the patterns change over time.
  8. What to remember; Test yourself.
- Added beyond the lecture: the precise memory-cell answer; GPT is decoder-only; the
  classroom description of a CNN (one 4 x 4 kernel visiting 16 grid cells) is a
  simplification: a real kernel is small (often 3 x 3) and slides over every position in
  steps (the stride); the post says so in one line. Owner to confirm this correction.
- Links: post 01 (layers, feedforward), post 05 (vanishing gradient).

### 03-data-features-and-labels.md: "Data, features and labels"

- Time: 01:17:39 to 01:27:57 (why DL is needed: starting from a data set; tables, OOP,
  instances, features of tables, text and images); about 02:13:16 (slides 29 and
  30, features and target); 02:16:24 to 02:18:28 (kinds of learning, regression and
  classification).
- Slides: 29, 30, 38, 39, 40.
- Headings:
  1. A data set is a table you already know: schema, entity = table, attribute = column,
     instance = one row. The Java view: entity = class, attribute = field, instance =
     object; an object cannot break its class's shape, a row cannot break the table's
     constraints. (The owner's home ground: short.)
  2. Features and the label. Figure: slide 30's house table redrawn with brackets for
     features, target and examples. $\mathcal{D} = \{X, t\}$, $d$ features (dimensions),
     $N$ examples. Link to `ml/week-01/01-what-machine-learning-is`.
  3. Features when the data is not a table. Text: each word (token) is a feature. Image:
     each pixel is a feature. Figure: a sentence split into tokens; a tiny image as a grid
     of numbers. A 224 by 224 image has 50,176 pixels per colour channel, 150,528 numbers
     in colour (added: the three channels). Compare with a typical table of tens to
     hundreds of columns.
  4. The kinds of learning by what the data holds: supervised has $(x_i, y_i)$ pairs;
     unsupervised has only $x_i$; reinforcement learns by trial and error with rewards
     (next semester). Brief, linking to `ml/week-01/04-kinds-of-learning`. Slide 39
     figure redrawn small.
  5. Regression or classification: continuous or discrete output; slide 40's list of
     supervised tasks (binary, multi-class, multi-label classification; recommender
     systems; sequence learning: tagging, speech recognition, text to speech,
     translation), one line each.
  6. What to remember; Test yourself.
- Kept questions: the class's answer at 01:28:41 belongs to post 04.
- Added: three colour channels; multi-label classification explained in one line.

### 04-how-a-model-learns-from-its-error.md: "How a model learns from its error"

- Time: 01:26:54 to 01:47:43 (inputs, training, output; the house price example;
  notation; supervised; holding a record back; error of 300; fixed form, changing
  parameters; teaching a child the letter A; MSE worked example; objective; epsilon);
  01:55:49 to 01:58:30 (question on the fixed form, $h_\theta$, the line and the circle);
  02:01:28 to 02:05:21 (what a model is, what training means, parameters as coefficients or
  weights and biases, ML as optimisation); 02:13:16 to 02:16:24 (four core components, MSE
  and BCE, gradient descent, the training loop).
- Slides: 28, 31, 32, 33, 34, 35, 36.
- Headings:
  1. Inputs, training, output. Figure: data in, learning box, model out (slide 28 redrawn:
     data, learning algorithm with the loss inside, model).
  2. The example: price per square foot in three Kolkata localities (Dum Dum 800 sq ft at
     800, Garia 750 at 1200, Jadavpur 1100 at 1500). Notation $x_1, x_2$ features,
     $y_1, y_2, y_3$ labels, $\hat{y}$ the prediction. Kept: the class's answer at
     01:28:41 (size, location, price as features).
  3. Hold one row back and test: train on two rows, predict the third, get 1200, the real
     value is 1500, error 300. Figure: step panels (train on two, predict one, compare).
     Added note: the learned function takes only $x$, $\hat{y} = f(x)$; the labels are used
     in training (the board wrote $f(x_i, y_i)$).
  4. The form stays, the numbers change. $\hat{y} = 2x_1 + 3x_2 + 1$ (the two boards wrote
     the coefficients in different orders; one version is used). Like $y = mx + c$: change
     $m$ and $c$ and it is still a straight line; a circle stays a circle. The model is
     the equation; training tunes its parameters; if the form cannot fit, change the
     algorithm. Kept questions 01:55:49, 02:01:28, 02:02:06, 02:03:19, 02:03:56, 02:04:41.
     Figure: the same line family with different $m$ and $c$ (slide 36's "family of
     models").
  5. The teacher and the letter A: compare with the ideal, correct, repeat, stop when
     close enough. (The lecture's analogy, in two sentences.)
  6. Measuring the error: mean squared error. Worked example: actual 3, 2, 5; predicted
     3.2, 1.9, 4.7; squared errors 0.04, 0.01, 0.09; MSE $= 0.14/3 \approx 0.047$ (added:
     the class did not finish the number). Figure: drawn worked example. Link to
     `ml/week-03/10-the-cost-function` for the $\frac{1}{2n}$ version.
  7. The objective: make the loss small. Loss, objective and error function used as one
     idea here; lower is better (slide 32). Stop when the error is within a small
     $\epsilon$ such as 0.001. Learning is an optimisation problem.
  8. The four parts of every deep learning problem (slide 28): data, model, objective,
     learning algorithm. For classification the loss is binary cross-entropy:
     $\text{BCE} = -\frac{1}{N}\sum [y_i \log \hat{y}_i + (1 - y_i)\log(1 - \hat{y}_i)]$,
     told briefly with one two-row example (added), full treatment in week 4. The
     learning algorithm is gradient descent (link `ml/week-04/03-gradient-descent`); in a
     network it works through backpropagation (post 05). The training loop figure (slide
     35 redrawn). Wake word model (slides 31, 34) as the running example of a model
     that turns one kind of data into another.
  9. Parameters: coefficients in ML, weights and biases in a neural network (next week).
  10. What to remember; Test yourself.
- Added: the finished MSE number; a BCE example; the note on $f(x)$; on slide 32 the
  board's BCE had lost its minus sign, and the post writes it correctly. Also: the class
  wrote MSE once as "one by N root over", which would be the root mean squared error; the
  post uses MSE without a root.

### 05-why-deep-learning-and-how-a-network-trains.md: "Why deep learning, and how a deep network trains"

- Time: 01:47:43 to 01:55:49 (why DL: patterns, many features, nonlinearity; training a
  network: backpropagation, vanishing gradient); 01:58:30 to 02:01:15 (error only at the
  output; the black box); 02:05:21 to 02:09:22 (a sketch of a network, the linear
  neuron, why nonlinearity, the activation function); 02:09:22 (slide 16); 00:48:58 to
  00:52:48 (how much maths: partial derivatives, the chain rule, matrices).
- Slides: 14, 15, 16 (chart and ink), 33.
- Headings:
  1. Why deep learning: three reasons from the lecture, each with a picture.
     (a) Too many features to handle one by one: pixels and words against a few hundred
     columns. (b) Patterns: which pixels make a cat's tail or a dog's eye; the network
     learns which features matter. (c) Nonlinearity: data that no straight line can split.
     Figure: two classes split by a line, and a ring of one class around the other that
     needs a curve.
  2. More data helps a bigger network. Figure: slide 16's chart redrawn with made-up
     curves (traditional algorithm levels off; small, medium, large networks keep
     rising). Slide 15's why-now: lots of unstructured data, cheap storage and sensors,
     cheap computing (GPUs), better algorithms.
  3. One neuron: $\hat{y} = w_1 x_1 + w_2 x_2 + b$, in general $\sum_{i=1}^{n} w_i x_i + b$
     (or $b$ as the weight on $x_0 = 1$). Same shape as linear regression's
     $h_\theta(x)$, link `ml/week-03/09-linear-regression-the-setup`. Weights start
     random and training changes them. Figure: two inputs, weights on the arrows, a sum,
     the output.
  4. Why a neuron needs a bend: the activation function. A stack of linear neurons is
     still a straight-line model (added: a composition of linear functions is linear, one
     line of algebra); the activation function adds the bend; taught next week. Kept
     question 02:07:59. Link `mfml/week-01/02-linear-equations-lines-planes-hyperplanes`.
  5. Training backwards: the error is measured only at the output (the data holds only
     $x$ and $y$); change the last hidden layer's weights first, then the one before, back
     to the first; then run forward again and measure again. This is backpropagation.
     Figure: forward arrows in one colour, backward arrows in another, over the same
     network. Kept questions 01:58:30 (does a correct hidden layer get changed?) and the
     black box answer (02:00:14).
  6. The maths it needs: partial derivatives and the chain rule. Refresher: if $x$
     depends on $y$ and $y$ on $z$, $\frac{dx}{dz} = \frac{dx}{dy}\frac{dy}{dz}$, with a
     small number example (added). Added: this is the chain rule; partial derivatives are
     derivatives with respect to one variable while the others are held fixed, and the
     chain rule is what carries the error back through the layers. Matrix products and
     dot products for whole layers. Kept questions 00:48:58, 00:49:55, 00:52:10.
  7. The vanishing gradient, in one paragraph: in a very deep network the correction
     shrinks as it is passed back through many layers, so the early layers barely learn
     (added: why it shrinks, a product of many numbers smaller than one, e.g. $0.5^{10}
     \approx 0.001$). Named in class; taught later.
  8. In practice libraries do this (added: deep learning libraries such as PyTorch and
     TensorFlow, rather than scikit-learn as said in class); by hand in class and in exams.
  9. What to remember; Test yourself.
- Added: as listed above.

### 06 not needed

Course logistics (evaluation, contact order, where material is shared, books and
resources, exam format, proctoring and false positives, teaching method, attendance) go
on the week page under "Course notes", as in the other subjects. Questions 00:57:20,
01:00:31, 01:08:43 are logistics and go there with their answers in one line each.

## Questions from the lecture

All 23 are kept (from week 3 on, nothing said is left out):

- Post 02: 00:35:57, 00:40:12, 00:44:10, 02:12:14 (and the remark at 00:38:10).
- Post 04: 01:28:41 (class answer), 01:55:49, 02:01:28, 02:02:06, 02:02:43, 02:03:19,
  02:03:56, 02:04:41.
- Post 05: 00:48:58, 00:49:17 (instructor asks the class), 00:49:55, 00:52:10, 01:58:30,
  02:07:59.
- Week page: 00:57:20, 00:59:49 (instructor asks), 01:00:31, 01:08:43.

## Shared terms (each defined once, in the post named)

| Term | Post |
| --- | --- |
| deep learning, artificial neural network | 01 |
| layer: input, hidden, output; latent space | 01 |
| deep neural network, depth | 01 |
| feedforward network | 01 |
| convolutional neural network (CNN), kernel (filter), pooling | 02 |
| recurrent neural network (RNN), long-term dependency | 02 |
| LSTM, memory cell, input, forget and output gates | 02 |
| attention, transformer, pre-trained model, transfer learning, fine-tuning, BERT, vision transformer | 02 |
| optimiser names (AdaGrad, RMSProp, AdaDelta, Adam): named only | 02 |
| data set $\mathcal{D}$, example (instance), dimensionality | 03 |
| feature in text (token) and in images (pixel), colour channel | 03 |
| multi-label classification, sequence learning | 03 |
| prediction $\hat{y}$, holding a row back to test | 04 |
| model (the equation), family of models, training (tuning the parameters) | 04 |
| loss / objective function (reminder), mean squared error (reminder), $\epsilon$ stopping | 04 |
| binary cross-entropy | 04 |
| learning algorithm, the four core components | 04 |
| neuron, linear neuron, weight, bias (for a network) | 05 |
| activation function (reminder; taught week 2), nonlinearity | 05 |
| backpropagation, black box | 05 |
| chain rule, partial derivative (refresher) | 05 |
| vanishing gradient | 05 |

Terms already taught elsewhere get a one-line reminder and a link: supervised and
unsupervised learning, label, feature, parameter, regression, classification, decision
boundary, overfitting, regularization, hyperparameter, token, gradient descent.

## For the owner

1. **Subject title.** The new subject folder `deep-neural-networks/` needs a title.
   Recommendation: "Deep Neural Networks" (the course's own name).
2. **Week numbering.** One week folder per class: week 1 is 25 October, week 7 is
   13 December (there was no class on 8 November). Recommendation: keep it so.
3. **Post 01 as the sample.** Recommendation: yes; it has the most figures and sets the
   subject's voice.
4. **The CNN correction in post 02** (a kernel slides over every position, not once per
   grid cell): recommendation: keep the lecture's picture of patches and add one line on
   how it really moves.
5. **Length.** Posts 04 and 05 cover the most ground. Recommendation: keep five topic
   posts (01 to 05) plus the week page; "06 not needed" above means no separate logistics
   post.
