# Facts for "Instance-based and model-based learning"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about". All samples are made-up. Classification, decision boundary, distance, the learning algorithm, hyperparameters are already known to the reader: a short reminder each.

## Links (full addresses, use each once or more)
- model, learning algorithm; many rules fitting a few rows of student marks; hyperparameters, first mention: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/
- supervised, unsupervised, reinforcement: sorting by what the data holds: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/
- classification, regression, decision boundary, the threshold T on tumour size, age added as a second feature: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- straight-line (Euclidean) distance: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/
- a vote of three nearest labelled points, unlabelled points: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/03-semi-supervised-learning/
- sorting by how new data reaches the model: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/04-batch-mini-batch-and-online-learning/
- choosing k on held-back rows, the training, validation and test sets: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- decision trees in full: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/
- overfitting and what to do about it, in full: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/

## What problem this solves. Figure `ways`
- two questions for any learning method: what does it keep from its training data? when does it do its work?
- instance-based: keeps every training sample. works only when a new sample needs an answer
- model-based: works ahead of time, builds a model, keeps only the model
- `ways`: two rows, training on the left, answering on the right. accent = where the work is done. instance-based: training only stores, answering compares the new sample (hollow dot, "new") with all stored samples. model-based: training finds a line, answering checks which side of it the new sample is on. after training only the line is left
- cost, plain form of each:
  - instance-based: almost nothing to train. every answer means comparing with the stored samples
  - model-based: training can take long. each answer is then a quick calculation
- database comparison: instance-based = a query over the stored rows for each request. model-based = a function computed from the rows ahead of time, only the function kept
- a third way of sorting methods. first: whether the data carries answers (link). second: how new data reaches the model over time (link). any method can be described on all three
- reminder: learning algorithm = the procedure training runs. model = the program it produces (link)
- examples here: classification, two classes, triangle and square

## Instance-based learning: k-nearest neighbours. Figures `neighbours`, `vote`
- **instance** = another word for a sample, one row of the data
- **instance-based learning**: training samples kept as they are. training = storing them. a new sample gets its answer from the stored samples most like it
- also **lazy learning**: all work put off until an answer is asked for. like lazy evaluation in a program
- best-known method: **k-nearest neighbours** (k-NN). a new sample gets the label that most of its k nearest stored samples have
- k chosen by a person. here 3
- each sample: two features, drawn as coordinates. $x_1$ across, $x_2$ up. the small number counts features here. in the pairs $(x_i, y_i)$ of the supervised learning post (link) it counted samples
- stored, with labels: triangles A (2, 7), B (3, 5), D (5, 6). squares C (6, 2), E (8, 4), F (9, 2)
- new sample: (4, 4), hollow dot, no label
- step 1: distance from the new sample to every stored sample. figure `neighbours`: the distance written beside each sample
- straight-line (Euclidean) distance (link): difference in each feature, squared, added, square root. for A:

$$
\begin{aligned}
d &= \sqrt{(2 - 4)^2 + (7 - 4)^2} \\
&= \sqrt{4 + 9} = \sqrt{13} \approx 3.61
\end{aligned}
$$

- all six: A 3.61, B 1.41, C 2.83, D 2.24, E 4.00, F 5.39
- question for the reader, before `vote`: which three are nearest, and what label do they give?
- `vote`: samples placed along a line by distance. step 2: take the three nearest: B 1.41, D 2.24, C 2.83. step 3: count labels: two triangles, one square. label: triangle, two votes to one. A, E, F: no vote
- three votes between two classes: no tie possible. an even k, or more than two classes, can tie, and then some rule for ties is needed
- code. training only stores, all the work is in `predict`:

```java
// Instance-based: training only stores the samples.
// All the work happens when an answer is asked for.
record Sample(double x1, double x2, String label) {}

List<Sample> stored = new ArrayList<>();

void train(List<Sample> samples) {
  stored.addAll(samples);  // nothing else
}

String predict(double x1, double x2, int k) {
  return stored.stream()
      // nearest first, by straight-line distance
      .sorted(comparingDouble(s ->
          Math.hypot(s.x1() - x1, s.x2() - x2)))
      .limit(k)
      // count the labels of the k nearest
      .collect(groupingBy(
          Sample::label, counting()))
      .entrySet().stream()
      // the label with the most votes
      .max(Map.Entry.comparingByValue())
      .orElseThrow().getKey();
}
```

- each answer: the new sample compared with every stored sample. so every sample must be kept. in this plain form, answers get slower as more samples are stored
- k-NN is machine learning: answers come from labelled examples, not from a rule a person wrote, and it answers samples it has never seen
- what it lacks: a training step that turns the samples into something smaller. all it has: the stored samples and the voting rule
- k-NN is also supervised. "instance-based" = what a method keeps. "supervised" = its training samples carry labels
- the vote of the nearest labelled points in the semi-supervised post (link): plain k-NN, when unlabelled points play no part
- k = a **hyperparameter**: a setting chosen by a person, not learned from the data. chosen by scoring a few values on held-back samples (link)

## Model-based learning: a boundary. Figures `boundary`, `shapes`
- **model-based learning**: training samples used ahead of time. the learning algorithm records a pattern in them as a model. each new sample answered from the model alone
- also **eager learning**: work done as soon as the training data is there
- learn this way: decision trees (learned sets of nested yes or no questions, link), support vector machines (SVMs: look for the boundary with the widest gap to the nearest samples on each side), regression models, neural networks
- for classification the model is often a **decision boundary** (link): the line or curve between the region labelled one class and the region labelled the other
- question for the reader, before `boundary`: which side is the new sample on?
- `boundary`: straight boundary learned from the same six samples, running up from (1, 0). triangle side above and to the left, square side below and to the right. new sample at (4, 4): triangle side, so triangle. same answer as the vote
- the model measures no distances, looks at no neighbours. only checks the side. same answer however close to the line the sample is
- nobody draws the boundary by hand. training samples do not come with one
- `shapes`: the same six samples, two learning algorithms. one draws only straight lines, the other curves. different boundaries, both with every sample on its own side
- the learning algorithm fixes the kind of boundary it can draw. the training samples decide where it goes
- how each method finds its boundary: later weeks

## What the model keeps: its parameters. Figures `params`, `signs`
- after training: no labels kept, no picture of the boundary. only the numbers in the boundary's equation
- straight boundary, two features:

$$
w_1 x_1 + w_2 x_2 + b = 0
$$

- $x_1$, $x_2$: a sample's two features
- **weights** $w_1$, $w_2$: how much each feature counts, and so which way the line slopes. **bias** $b$: moves the line without turning it
- $w_1 x_1 + w_2 x_2$ = a **weighted sum**: each feature times its own number, added up. (name used in later posts)
- the line = the points where the left side equals 0
- third feature with a third weight: same kind of equation, a flat plane
- boundary in the figures: $w_1 = -1$, $w_2 = 1$, $b = 1$:

$$
-x_1 + x_2 + 1 = 0
$$

- same line as $x_2 = x_1 - 1$
- `params`: three small plots. the boundary as learned. then only b changed, 1 to 4: moves down and to the right, same slope. then only w1 changed, -1 to -2: turns, steeper. dashed = the first line
- off the line: left side positive on one side, negative on the other. so its sign gives the class
- here positive = triangle. new sample (4, 4): $-4 + 4 + 1 = 1$. C (6, 2): $-6 + 2 + 1 = -3$
- `signs`: the left side at each sample. A +6, B +3, D +2, new +1. C -3, E -3, F -6. every triangle positive, every square negative: all six on their correct side
- **parameters** = the numbers a model learns in training. three here: $w_1$, $w_2$, $b$. they are the whole model. learning the boundary = finding values for them
- once known: any new sample labelled without the training samples:

```java
// Model-based: training found three numbers.
// Answering needs only those numbers.
double w1 = -1, w2 = 1, b = 1;

String predict(double x1, double x2) {
  double s = w1 * x1 + w2 * x2 + b;
  return s > 0 ? "triangle" : "square";
}
```

- a sample exactly on the line, left side 0: this code says square. a choice, not something learned
- comparison: k-NN code keeps a list of every training sample, learns no parameters. this code keeps three numbers

## Both methods on the same points. Demo `knnline`, then figure `disagree`
- demo `knnline`: 22 labelled samples, 12 triangles and 10 squares, the six above included. new sample = hollow dot, starts at (4, 4). lines join it to its three nearest. dashed circle encloses those three and no other sample. dashed diagonal = the straight boundary. above the plot: the vote, the side of the line, and "they differ" when they do. tap the plot to move the new sample, or drag it
- before tapping: guess where the two answers differ. then try next to the two triangles among the squares, near (7.7, 5.4). then next to the one square among the triangles, near (1.8, 6.6)
- after the demo, `disagree`: the same 22 samples. shaded = where the answers differ: only in a strip along the line, broken in places. widest around the two triangles among the squares, and near the two ends of the line. three filled samples = on the wrong side of the line
- next to the two triangles: both among the three nearest, so the vote says triangle. the line puts that whole area on the square side
- next to the one square: answers agree. its two triangle neighbours outvote it
- elsewhere along the line: a point's nearest samples can be on the other side of the line
- which answer is right near the pair of triangles? depends on whether they show a real pattern or an accident of this sample. the training data alone cannot tell

## When the classes are mixed. Figure `mixed`
- real data seldom splits as cleanly as the six samples
- in the demo's data, some samples of one class sit among the other's: no straight line puts all 22 on their correct side
- three choices for a model-based method. `mixed` shows them:
  1. accept a few training mistakes. figure: one triangle left on the wrong side. the demo's line: 3 of 22 on the wrong side, 19 on the right one
  2. a curved boundary. figure: a closed curve round a group of triangles surrounded by squares
  3. add a feature. figure: classes overlap on either feature alone. a sloping line that uses both separates them. as when the patient's age was added to tumour size (link)
- a curve: more terms in the equation, each with a parameter of its own. adding $x_1^2$ with a parameter $w_3$ (not 0) turns the line into a parabola, as long as $w_2$ is not 0:

$$
\begin{aligned}
&w_1 x_1 + w_2 x_2 \\
&\quad + w_3 x_1^2 + b = 0
\end{aligned}
$$

- how a method places its boundary, how many training mistakes it accepts: differs by method, later weeks
- bending the boundary until it makes no training mistakes at all: usually makes the model worse on new data, when the data holds noise. leads to the next section

## Overfitting. Figure `overfit`
- **overfitting**: a model follows its training data so closely that it learns the noise along with the pattern, and so gives worse answers on new data
- **noise** = the part of the data that does not come from the pattern, random error in it. a label entered wrongly, an unusual case, a measurement a little off. in the training data, not repeated by new data
- question for the reader, before `overfit` (before reading the scores in it): which boundary labels the two new samples correctly?
- `overfit`: the same 21 training samples twice, two of them strays: a square among the triangles, a triangle among the squares. two new samples, dashed outlines, not seen in training: a triangle beside the stray square, a square beside the stray triangle. filled mark = on the wrong side
  - straight boundary: 2 training samples wrong (the strays), 0 new wrong
  - bent boundary: 0 training wrong, 2 new wrong
- why: the bends go round single samples that may be mistakes. new samples near them fall inside the bends, get the wrong label
- many bends need many terms, so many parameters. they give a model the freedom to bend round single samples
- a training score cannot show how a model does on new data: an overfitted model can score perfectly there
- so: some labelled samples kept back from training, the model scored on them. how the data is split (link)
- a perfect training score is not overfitting by itself: the straight line gets all six of the first samples right
- the sign: the gap. a much better score on the training samples than on the held-back ones
- software comparison: a method written to pass a fixed set of unit tests by returning the expected value for each test input. every test passes, wrong for other inputs
- student marks in the first post (link): a few rows fit many rules. a boundary bent round every training sample is one more such rule. nothing in the rows shows it is right for new ones
- treated in full, with remedies, in a later post (link: week 4)

## Symbols
- $x_1$, $x_2$: "x one", "x two": a sample's first and second feature
- $w_1$, $w_2$: "w one", "w two": the weights of the two features
- $b$: the bias
- $w_3$: "w three": the parameter of the added term $x_1^2$
- $d$: the straight-line distance between two samples
- $k$: how many nearest samples vote

## To remember
- instance-based (lazy): keeps the training samples, works on every answer, cheap to train. k-NN: a vote of the k nearest stored samples, no learned parameters
- model-based (eager): builds a model in training, answers quickly from the model alone. decision trees, SVMs, regression models, neural networks
- a classifier's model is often a decision boundary. the learning algorithm sets its kind, the training samples decide where it goes, a new sample gets the class of its side
- straight boundary, two features, $w_1 x_1 + w_2 x_2 + b = 0$: three parameters. the sign of the left side gives the class
- mixed classes: accept some training mistakes, use a curve, or add a better feature
- overfitted: fitted the noise, does worse on new data. much better on training samples than on held-back ones

## Test yourself
1. three nearest neighbours are two squares and a triangle. label from k-NN with k = 3? -> square, two votes to one
2. samples A to F, new sample at (7, 3). its three nearest, its k-NN label (k = 3)? which side of $-x_1 + x_2 + 1 = 0$? -> distances A 6.40, B 4.47, C 1.41, D 3.61, E 1.41, F 2.24. nearest C, E, F, all squares: square. left side $-7 + 3 + 1 = -3$, negative: square side as well
3. a payment service labels every transaction within a few milliseconds, millions a day, retrains once a month. which kind suits it better? -> model-based. each answer a quick calculation, the slow part, training, once a month. a plain instance-based method would compare every transaction with all stored samples while the customer waits
4. a model gets 100 percent of its training samples right, 70 percent of held-back samples. likely problem? -> overfitting. fitted its training samples, noise included, does worse on samples it has not seen
5. a trained classifier, two features, straight boundary, saved to a file. what must the file hold? and for the rule "malignant if the size is above $T$" (link: supervised learning)? -> three numbers $w_1$, $w_2$, $b$, and which sign means which class. no training samples. threshold rule: one number, $T$, its only parameter, and which side means malignant
6. draw from memory: a few triangles and squares, one stray of each class, a straight and an overfitted boundary, a new sample beside each stray, of the class that surrounds the stray. which boundary labels the new samples correctly? -> the straight one: both strays on the wrong side, both new samples right. the overfitted one bends round each stray, new samples fall inside the bends, wrong label
