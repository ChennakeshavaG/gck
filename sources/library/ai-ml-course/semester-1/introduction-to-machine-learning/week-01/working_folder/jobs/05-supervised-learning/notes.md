# Facts for "Supervised learning"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about". The tumours, their ages, the three people with a BMI, the ice points in the figure, the predicted car prices: made-up.

## Links (full addresses, use each once or more)
- the three kinds of learning, labelled and unlabelled data: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/
- sample, feature, label, target, class label, model, training, learning algorithm. a few rows fit many rules. the T that means task: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/
- false positive, false negative, why the two are counted separately, a system set to flag more or fewer cases: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/
- samples that do not represent the cases the model will meet: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/
- clustering, for the last question: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/
- parameters, the equation of a boundary, overfitting. there $x_1$, $x_2$ are two features of one sample: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/
- checking a model on samples kept out of training: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- two features that rise and fall together: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/
- BMI put in the place of height and weight: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/
- linear regression in full: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/

## What problem this solves. Figure `kinds`
- a college: will this student be offered a job? a car dealer: what will this used car sell for?
- answers known for past students, past sales. wanted for new ones
- **supervised learning**: machine learning from rows whose answer is known. each training row = the features of one case + its right answer in the label column. training builds a model from these rows. the model gives the answer for a new row
- one of the three kinds of learning (link). much of this subject is about it
- reminder (link: what ML is): row = sample. column = feature. answer column = label, also called target. model = what training produces. learning algorithm = the procedure training runs
- two kinds of supervised problem, decided by the label: a category -> classification. a number -> regression
- `kinds`: Job offered? takes one of two values, Yes (triangle) or No (square). Price is a point on a scale, 3,50,000 rupees on a scale from 0 to 10,00,000
- both kinds: learn a function from a row's features to its answer. how well it does depends on the features given, so much of the work is choosing them

## A table with an answer column. Figure `cgpa`
- job offer table. CGPA = cumulative grade point average, a student's average grade over the whole degree, scale of 10
- type this table with all six columns (wide, allowed here: it scrolls inside itself):

| S.No. | CGPA | Communication skills | Aptitude | Programming skills | Job offered? |
| --- | --- | --- | --- | --- | --- |
| 1 | 9.1 | Average | Good | Excellent | Yes |
| 2 | 8.4 | Good | Good | Good | Yes |
| 3 | 8.3 | Poor | Average | Average | No |
| 4 | 7.1 | Average | Good | Average | No |
| 5 | 8.2 | Good | Excellent | Excellent | No |

- label: Job offered?, the answer wanted for a new student. values are categories, so also a class label
- features: the other four, CGPA and the three skills. also called attributes or predictors
- S.No. only numbers the rows. not a feature
- so four features, five samples
- five rows: far too few to learn from. a real data set: hundreds or thousands of past students
- question for the reader, before `cgpa`: which one column alone gives the right answer for all five rows? -> CGPA
- `cgpa`: five students sorted by CGPA, triangle = offer, square = none. offers at 8.4 and 9.1. no offer at 7.1, 8.2, 8.3. shaded band from 8.3 to 8.4: a cut-off anywhere in it fits all five. a new student at 8.35 falls inside the band
- rule "offer when CGPA is at least 8.4": right on all five rows
- in these five rows, once CGPA is known, the other features change nothing. student 5: excellent aptitude, excellent programming skills, no offer
- rule still not to be trusted:
  - rows do not say where between 8.3 and 8.4 the cut-off lies, so nothing about 8.35
  - other rules fit all five rows too, some without CGPA
  - a few rows fit many rules (link: what ML is). a rule read off them describes only those rows

## Classification and regression. Figure `question`
- **classification**: supervised learning, label is a category: one value from a small, fixed set. yes or no, spam or not spam, benign or malignant
- **class**: each of those values. **classifier**: a model that does classification
- examples: what an image shows, recognising a face, filtering spam, tagging a document with its topic, flagging a payment as fraud
- **regression**: supervised learning, label is a number on a scale. a price, a temperature, a distance. **regressor**: a model that does regression
- a price: a label, not a class label. "class" is kept for categories. label and target cover both
- regression sometimes called a "prediction problem". both kinds predict. usual name: regression
- software comparison: classifier = a permission check, returns allow or deny. regressor = an estimate of how long a request will take, judged by how close it comes
- which column is the label depends on the question. one table can serve more than one question
- `question`: one row of a used car table, two questions
  - row: Brand Honda City ZX, Year 2008, Engine 1100 cc, Mileage 10.5, Distance 45000 km, Cab? N, Price 3,50,000 rupees
  - asked for the price: Price is the label y, the rest features x. regression
  - asked for the brand: Brand is the label y, Price is now a feature x. classification
- columns: Brand = maker and model (Honda, City ZX). Year = when made. Engine = engine capacity in cubic centimetres. Mileage = fuel economy in kilometres per litre. Distance = how far driven, in kilometres. Cab? = whether it was a taxi
- real table: one such row for every car sold
- brand question: each brand and model is a class, such as Honda City or Volkswagen Polo
- rows stay the same. the question picks the answer column, and with it the kind of problem

## Improving a classifier. Figure `bmi`
- usually helps: more samples, more features that carry information about the answer, fewer redundant features
- more samples: rule out more wrong rules, as with the CGPA rule. condition: labels right, samples like the cases the model will meet (link: when the data is wrong)
- new feature: worth adding when it tells something about the answer that the others do not
- unrelated feature: does not help. with few rows it can mislead: by chance it may seem to separate the classes
- **redundant feature**: can be worked out from the other features, so adds no information
- body mass index (BMI), from weight and height. formula on its own line:

$$
\text{BMI} = \frac{\text{weight in kg}}{(\text{height in m})^2}
$$

- `bmi`: three people. A: 1.75 m, 70 kg. B: 1.90 m, 82.5 kg. C: 1.55 m, 55 kg. BMI 22.9 for all three. A worked: $70 / 1.75^2 \approx 22.9$
- height and weight in the table: BMI adds nothing
- the reverse too: height follows from BMI and weight, weight from BMI and height. any one of the three can be dropped without losing information
- keeping only BMI does lose information: A, B, C can no longer be told apart. fine only when the question depends on BMI alone. someone who knows the field decides that (link: BMI in place of height and weight)
- cost of a redundant feature: larger table, slower training. in learning algorithms that treat each feature as a separate piece of evidence, the same evidence counted twice
- deeper: "adds no information" is about the table. a method of a simple form, such as one that only adds up weighted features, may still do better when handed BMI, because it cannot work out weight divided by height squared by itself
- real features: seldom exactly redundant. more often two rise and fall together, one can be dropped with little loss (link: data and IID)
- job table: the three skill features add nothing once CGPA is known, in these five rows. not redundant all the same: none can be worked out from CGPA. five rows show little

## One feature and a threshold. Figures `cutoff`, `mistakes`, `whytwo`. Demo `threshold`
- heading wanted, word for word, another post links to it: "One feature and a threshold"
- **benign** tumour: not cancer. **malignant**: cancer
- only feature: size in mm. each sample = one number + one of two classes
- eleven made-up tumours. benign: 4, 7, 9, 12, 18, 23. malignant: 16, 21, 27, 31, 34
- small mostly benign, large mostly malignant -> suggests a cut-off. smallest malignant is 16 mm, so cut at 15.5: larger than 15.5 mm = malignant. every malignant one is then called malignant
- `cutoff`: triangles malignant, squares benign. the filled squares, benign 18 and 23 mm, are past the cut-off, so called malignant
- result: all five malignant right. two benign called malignant, in patients who do not have cancer
- a tumour can be large and benign. size alone cannot decide the class
- in general, training data = a list of $n$ pairs. on its own line:

$$
(x_1, y_1), (x_2, y_2), \ldots, (x_n, y_n)
$$

- $x_i$: features of the $i$-th sample, here a size. $y_i$: its label. $n$: number of samples, here 11
- supervised learning assumes $y$ depends on $x$ in some regular way. looks for that dependence as a function, the **function to learn**: $y = f(x)$
- given the features $x$ of any sample, $f$ returns its predicted label
- nobody writes $f$ by hand. the learning algorithm works it out from the pairs. the $f$ it finds = the model
- aim: right $y$ as often as possible (category), or as close as possible (number), on samples outside the pairs
- classification and regression differ only in whether $y$ is a category or a number
- one feature: simplest function is a cut-off. its value: the **threshold**, $T$

$$
f(x) = \begin{cases} \text{malignant} & \text{if } x > T \\ \text{benign} & \text{otherwise} \end{cases}
$$

- $x$ and $T$ both in mm. this $T$ has nothing to do with the T for task (link: what ML is)
- a person chose the form of the function, one comparison. training finds the value of $T$
- **parameter**: a number in the model that training chooses (link: instance-based and model-based)
- learning algorithm here: try every threshold from 0 to 40 mm in steps of 0.5, keep the one with the fewest mistakes on the known tumours. Java, in full:

```java
// The learning algorithm: try each threshold, keep the one with the fewest mistakes.
static double train(double[] sizes, boolean[] malignant) {
  double bestT = 0;
  int fewest = Integer.MAX_VALUE;
  for (double t = 0; t <= 40; t += 0.5) {
    int mistakes = 0;
    for (int i = 0; i < sizes.length; i++) {
      boolean saysMalignant = sizes[i] > t; // the model's answer with this threshold
      if (saysMalignant != malignant[i]) {
        mistakes++;
      }
    }
    if (mistakes < fewest) { // only a strictly better threshold replaces the best so far
      fewest = mistakes;
      bestT = t;
    }
  }
  return bestT;
}

// The model: one comparison with the learned threshold.
static String classify(double size, double t) {
  return size > t ? "malignant" : "benign";
}
```

- question for the reader, before `mistakes`: what is the fewest mistakes any threshold can make? -> 2
- `mistakes`: number of mistakes at every threshold from 0 to 40 mm. never below 2. 2 in three ranges, drawn in colour. ring at 12
  - far left, T below 4: every tumour called malignant, the 6 benign ones wrong
  - far right, T at 34 or more: every tumour called benign, the 5 malignant ones wrong
  - 2 mistakes: from 12 to just under 16, from 18 to just under 21, from 23 to just under 27
  - every threshold in the first range makes the same two mistakes (benign 18 and 23), 15.5 among them
  - `train` returns 12: first threshold it reaches with 2 mistakes. only a strictly better one replaces the best so far. at T = 12 the 12 mm tumour is not larger than T, so called benign, right
- real learning algorithms search far more cleverly. same idea: a model of a fixed form, numbers chosen to fit the known examples
- demo `threshold`: the same eleven tumours, a vertical line for $T$. counts of wrong, benign flagged, malignant missed written above
  - drag the line, or tap under the axis to put it there, or reach the canvas with the Tab key and use the arrow keys
  - red ring = a tumour on the wrong side
  - starts at 10 mm: three benign tumours called malignant (12, 18, 23)
  - to try: find the three ranges where the count is 2, and which tumours are wrong in each
- why two is the least, for a rule of this form (larger than $T$ = malignant). `whytwo`: one threshold from each range. dashed lines join two pairs: malignant 16 with benign 18, malignant 21 with benign 23. wherever T goes, at least one of each pair is wrong (filled)

| $T$ | Wrong | Kind |
| --- | --- | --- |
| 14 mm | benign 18, 23 | 2 false alarms |
| 19.5 mm | malignant 16, benign 23 | 1 of each |
| 25 mm | malignant 16, 21 | 2 missed cancers |

- (the figure already shows this table: no need to type it)
  - first pair: calling 16 benign = a mistake. calling 16 malignant means $T$ is below 16, so 18 is called malignant too = a mistake
  - 21 and 23: same argument. two separate pairs, at least one mistake in each, so at least 2
- cause is in the data: tumours of nearly the same size can belong to different classes. moving the threshold cannot add information that size does not hold
- usual remedy: more information, a second feature
- for a patient, a missed cancer and a false alarm: very different. benign called malignant = false positive. missed cancer = false negative (link: where ML is used). moving $T$ is how a system is set to flag more cases or fewer. lower $T$ flags more

## A second feature: the decision boundary. Figures `twofeatures`, `boundaries`
- heading wanted, word for word, another post links to it: "A second feature: the decision boundary"
- $x$ need not be one number. patient's age recorded as well: $x$ = the pair (size, age). each tumour = a point on a plane. $x$ has two dimensions, one for each feature
- `twofeatures`: the same eleven tumours, size across, age up. squares benign, triangles malignant. a straight line with all the benign on one side, all the malignant on the other
  - ages made up so that a straight line works. real data may not allow it
  - 16 mm malignant: patient of 70. 18 mm benign: patient of 28. no single threshold on size got both right
- the line is the classifier: place a new tumour at its size and age, the side of the line gives its class
- **decision boundary**: the border between the region a classifier calls one class and the region it calls the other
- learning algorithm places it, as it chose $T$. a straight line here = an equation with three numbers. training looks for numbers that put the classes on opposite sides (link: instance-based and model-based)
- deeper, the line drawn: malignant when age + 2 x size is above 95. three numbers: 1 (for age), 2 (for size), 95. the 16 mm tumour: 70 + 32 = 102, malignant. the 18 mm one: 28 + 36 = 64, benign
- `boundaries`: a straight boundary. 1 feature: a point. 2 features: a line. 3 features: a flat sheet. the threshold = the first kind, a point on the line of sizes
- more than three features: cannot be drawn, same idea
- real tumour data: many features, such as thickness of the clumps the cells form, how even the cells are in size, how even in shape. each adds a dimension to $x$. nobody can see where the boundary goes, so the learning algorithm has to find it
- straight is not always enough: classes may be divided by a curve. some learning algorithms can learn curves
- where the classes overlap, as the tumour sizes did: a boundary may get every training sample right only by bending round single points. it then usually does badly on new data: overfitting (link: instance-based and model-based)

## The supervised methods in this subject
- each gets its own weeks later. here only to place the name. type this table:

| Method | Predicts | In one line |
| --- | --- | --- |
| Linear regression | a number | A straight line through the points, or the same idea with many features |
| Logistic regression | a class | Combines the features into one score, turns the score into a class |
| Naive Bayes classifiers | a class | Uses how often each feature value appears with each class |
| Support vector machines (SVMs) | mostly a class | Looks for the boundary with the widest gap between the classes |
| Decision trees and random forests | either | A tree: a learned chain of yes or no questions. A forest: many trees that vote, or average for a number |
| Neural networks | either | Many simple, connected units in layers |

- all except neural networks: taught in this subject. neural networks, and the deep learning built on them: later subjects
- logistic regression: a classifier despite its name. name comes from the score, the same kind linear regression computes
- classifier or regressor? look at what the method predicts, not at its name

## Training, then predicting. Figures `workflow`, `units`
- every supervised model is built, then used. the step that turns raw data into features is the same both times
- `workflow`: arrows = what goes into what. dashed lines join the parts that are the same
  - training: images -> features -> training, labels y also go into training -> model
  - predicting: new image -> the same features step -> the same model -> apple
- example: images of apples, pears, tomatoes, cows, dogs, horses. an image is not a row of a table. someone decides what to measure in each, then measures it
- **feature extraction**: turning raw data, such as images, recordings, documents, into feature values. a person picks the features, guided by the question
- fruit or animal? useful: colour, shape (round, oval or neither), height, weight, number of legs, shape of the tail. an apple usually weighs about 200 g or less, each of these animals far more. a fruit has no legs, no tail
- some of the features, three of the images. type both tables:

| Image | Colour | Shape | Weight (kg) | Legs |
| --- | --- | --- | --- | --- |
| 1 | red | round | 0.2 | 0 |
| 2 | red | round | 0.1 | 0 |
| 3 | brown | neither | 20 | 4 |

| Image | Label, 2 classes | Label, 6 classes |
| --- | --- | --- |
| 1 | fruit | apple |
| 2 | fruit | tomato |
| 3 | animal | dog |

- the label is chosen too. two classes, fruit and animal: tells fruit from animals. six classes: names each image
- **binary classification**: two classes. **multi-class classification**: more than two
- the label decides which features are enough. images 1 and 2, apple and tomato: both red, round, light, no legs. six-class model needs more features, such as a stalk or the look of the skin
- the category is the label, so cannot also be a feature: for a new image it is exactly what is not known
- features $x$ and categories $y$ go to the learning algorithm, which produces the model
- subscript on $x$: counts samples in this post, as in the pairs. in the week 2 post on instance-based and model-based learning, $x_1$ and $x_2$ are the first and second features of one sample (link)
- before use: model checked on labelled images kept out of training, predictions compared with the known answers (link: judging a model)
- new image, no label: same feature extraction, same features, measured the same way, same units. model returns apple, or fruit with two classes
- `units`: weight scale, each tick ten times the last. training rows: fruit (triangles) at 0.1 and 0.2 kg, animals (squares) at 20, 350, 700 kg. one new apple, 0.15 kg = 150 g, sent two ways. in kilograms, 0.15: among the fruit. in grams, 150: read as 150 kg, among the animals
- model knows only what its training features look like. so the feature step must not change. given grams it still returns answers, and they can be badly wrong
- software comparison: a producer starts sending a field in grams, its readers still assume kilograms. nothing fails, the numbers are wrong

## Regression: fitting a line. Figures `through`, `fit`, `error`
- same set-up: pairs $(x_i, y_i)$, a function $f$ to learn. $y$ is a number, so an answer can be any value on a scale, also one that no example had
- `through`: two panels. classification: boundary runs between the two groups, to keep them apart. regression: line runs through the points, to follow them
- example: one feature, the year. label: extent of Arctic sea ice each September, after the summer melt
  - extent, usual measure: area of sea where ice covers at least 15 percent of the surface
  - 1979 to 2012: fell unevenly, from about 7 or 8 million square kilometres to under 4 million
  - question: the extent in a later year
- `fit`: 13 made-up points of the same shape as the ice record, nearly level at first, then falling faster. a dashed straight fit, a curved fit. both pass close to the points. at a later year far apart, coloured line marks the gap
- **fitting**: choosing the numbers in a function so that it passes as close to the points as possible
- straight line: two numbers. slope, and intercept (where it crosses the vertical axis, year counted from the start of the axis). **regression line**: a straight line fitted this way (link: linear regression)
- each fit = a candidate for $f$. gives an extent for any year
  - straight line: ice shrinks by the same amount every year. curve: shrinking speeds up. so they disagree about a year after the record, such as 2025
- prediction outside the range of the training data: less safe. nothing in the data shows how the quantity behaves there
- closer fit: not always the better model, because of overfitting
- `error`: a car that sold for 3,50,000 rupees, dashed line. two predictions, rings. 3,40,000: off by 10,000. 5,00,000: off by 1,50,000
- a regressor is judged by how far its predictions are from the true values. right or wrong does not fit a number
- house price from area and location, car price from the car table: same kind, more features

## Symbols (two columns: the symbol, then how to say it and what it means)

| symbol | how to say it, and what it means |
| --- | --- |
| $x$ | "x": the features of one sample |
| $y$ | "y": its label, the answer |
| $x_i$, $y_i$ | "x i", "y i": the features and the label of the i-th sample |
| $n$ | "n": the number of samples |
| $f$ | "f": the function to learn, from features to label |
| $f(x)$ | "f of x": the predicted label for features x |
| $T$ | "T": the threshold, a size in mm |

## To remember
- supervised learning: a function $y = f(x)$ learned from pairs, features and known answer. judged on samples it has not seen
- classification: a class from a fixed set. regression: a number. the question decides which column is the label, and so which kind
- usually better: more samples, more informative features. redundant feature: can be worked out from the others, adds no information. a rule read off a few rows describes only those rows
- decision boundary separates the classes. straight one: a point, a line, a flat sheet for one, two, three features. can also be a curve. when samples of different classes overlap in the features, a simple boundary leaves some of them wrong
- a new item: exactly the same feature extraction as the training data
- a fit can agree with the data and still be wrong outside its range

## Test yourself
1. classification or regression? (a) whether a sign-in attempt comes from the account's owner or an attacker -> classification, binary. (b) how many minutes a food delivery will take -> regression, a duration. (c) which of the ten digits, 0 to 9, is written in an image -> classification, multi-class, ten classes. digits are names here: guessing 7 for a written 1 is no closer than guessing 5. (d) what rent a flat will fetch -> regression, an amount of money
2. table of patients: patient ID, height in cm, height in inches, weight, smoker (yes or no), whether the patient later had heart disease. model predicts heart disease. which column is the label, which is not a feature at all, which feature is redundant? -> label: heart disease. not a feature: patient ID, only names the row. redundant: one of the two heights, inches = centimetres divided by 2.54. keep one
3. tumour example, threshold at 17 mm. how many mistakes, of which kind? -> three. benign 18 and 23 called malignant, two false positives. malignant 16 called benign, one false negative
4. spam classifier trained with the feature "number of links in the mail", counted by code that also counted links inside images. code for the deployed model counts only links in the text. what goes wrong? -> deployed model sees lower counts than it learned from. spam with many links in its images looks like ordinary mail. nothing fails, more spam gets through. feature extraction must be the same in training and in use
5. draw from memory the two phases, training and predicting, mark what must be the same -> training: images, feature extraction, features with their labels into training, model. predicting: new image, same feature extraction, same model, answer. same in both: the feature step and the model
6. job table loses its Job offered? column. which kind of learning can still use it (link: kinds of learning), what could it find? -> unsupervised. the table is now unlabelled. clustering (link: unsupervised) could find groups of similar students. a person then decides what they mean
