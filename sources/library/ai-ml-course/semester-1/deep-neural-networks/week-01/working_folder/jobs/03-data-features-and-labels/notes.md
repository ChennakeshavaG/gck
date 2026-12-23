# Facts for "Data, features and labels"

Fragments on purpose: facts only, no wording to reuse. All numbers exact.

## Links (full addresses, use each once or more)
- feature, label, example, a column that only names the row: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/
- where machine learning is used, recommenders: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/
- bias in how data was collected: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/
- supervised, unsupervised, reinforcement compared: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/
- regression and classification: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- agent, environment, reward: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/02-reinforcement-learning/
- many columns matching the target by chance, bag-of-words (document-term) table, token: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/
- encoding a word as columns of 1 and 0: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/
- data as a matrix: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/01-why-linear-algebra/
- conditional probability: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/
- recurrent networks, transformers, convolutional networks: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/
- how training uses the labels: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/
- why many features call for deep learning: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/
- order of reading: the tour, the machine learning posts and the mathematics post = earlier. the last two deep learning posts in this list = later, to be named as coming later. conditional probability = from the statistics subject, no order implied

## What problem this solves
- every model here learns from a data set. shape of the data explains much of why deep learning is needed
- table of houses: a few columns. photo: tens of thousands of pixels. sentence: as many words as it happens to have
- to settle: what counts as one example and one feature in each. what the model must predict. what kind of task that makes it

## A data set is a table. No figure
- database: schema holds entities. entity = a table. attributes = its columns. row = one record, an instance of the entity
  - example: student table, columns ID, name, roll number, course. one row = one student
- same shape in object-oriented code: entity like a class, attributes like its fields, row like one object made from the class
- table, three columns:
| database | Java | machine learning |
| --- | --- | --- |
| entity (a table) | class | data set |
| attribute (a column) | field | feature |
| record (a row) | object, an instance of the class | example, also called instance, sample or data point |
- the match "attribute = feature" is loose: not every column is a feature (ID, target, below)
- code, copy exactly:

```java
record House(int bedrooms, String location, int sqFt, int price) {}

House h = new House(3, "Urban", 1500, 350_000);  // one example: one row
```

- every `House` object has all four fields, each of its declared type. a row keeps to its table's columns and constraints in the same way
- data set: many such rows about one theme, hundreds to millions
- same columns in every row -> a model can read every example the same way

## Features and the target. Figure `houses`
- `houses`: table of four houses. columns ID, Bedrooms, Location, Sq ft, Price. bracket on top over the three features, tinted column = target, bracket at the side = 4 examples. ID outside both brackets
  - rows: 1, 3, Urban, 1500, 350K. 2, 2, Suburban, 1200, 280K. 3, 4, Urban, 2000, 520K. 4, 3, Rural, 1800, 310K
- **example**: one row, here one house
- **feature**: column the model reads to make its prediction. here bedrooms, location, floor area in square feet. also called attributes, in statistics **covariates**
- **label**, also called **target**: column the model must predict. here price (link: What machine learning is)
- supervised learning: an example = a feature and label pair, holds both
- ID: neither feature nor label. only names the row, like a primary key. says nothing about the price
  - model given the ID: could at best learn which ID went with which price. no help for a new house with a new ID. so left out of the features
  - condition: ID handed out with no link to the price, as here
- data set written as a pair:

$$
\mathcal{D} = \{X, t\}
$$

- $\mathcal{D}$: the data set. $X$: the features, $N$ rows, one per example, $d$ columns, one per feature. $t$: the targets, one per example, a list of $N$ numbers when the target is a number
- once every feature is a number: $X$ = a matrix of $N$ by $d$ numbers (link: data as a matrix)
- in the figure: $N = 4$, $d = 3$, location still a word
- letters differ between books. Machine Learning posts: label $y$, number of columns $p$. so $t$ and $y$ name the same thing, $d$ and $p$ too
- $d$ = number of **dimensions**. why: each feature is one axis, each example a point in a space with $d$ axes (once features are numbers)
- features added -> **dimensionality** of the data grows
- many features bring problems of their own, such as columns that match the target by chance (link)
- a model computes with numbers only -> every feature has to become a number
  - location is a word: encoded first. one way: one column per kind of area, holding 1 or 0 (link: encoding)
  - house 1 after encoding, columns bedrooms, sq ft, Urban, Suburban, Rural: 3, 1500, 1, 0, 0
  - encoding changes the count: one location column becomes three, so $d$ goes from 3 to 5. from here on $d$ counts columns after encoding
- a model learns whatever pattern its examples hold, including a bias in how they were collected. example: houses gathered mostly from one city (link)

## Features when the data is not a table. Figures `features`, then `pixels`
- text and images: not tables. same shape, one row of features per example, once the right unit is taken as the feature
- `features`: three rows. a house, 3 features (3, Urban, 1500). a sentence, 6 tokens. a 4 by 4 image, 16 pixels, its four rows laid end to end. tinted = bright pixels, together they draw a 7
- text
  - **token**: unit a sentence is cut into, a word or a piece of a word
  - each token of a sentence = one input. "I love to learn deep learning" = 6 tokens when cut into words
  - other way, bag-of-words table: each distinct word is a column, a cell counts how often it appears in the text (link)
  - three differences from a table: number of tokens changes from one sentence to the next. order carries meaning: "the dog bit the man", "the man bit the dog" have the same tokens. a token is text, so it is turned into numbers before a network reads it (how: later)
  - recurrent networks and transformers: built for such data (link: tour)
- image
  - each **pixel** = a feature. pixel: one small square of the image, holds a number for how bright it is, usually 0 for black to 255 for white
  - no single pixel says what the image shows. information is in the pixels together
  - laid out row after row: one long row of numbers
- `pixels`: left, grey image of 4 by 4, a number in each pixel. right, a colour image as three 4 by 4 grids, red, green, blue. heavy outline = the same single pixel: one number (250) in the grey image, three in the colour one
  - grey values, row by row: 250 245 240 20, 15 10 235 25, 20 230 15 10, 10 225 20 15. pixels of 225 and over are tinted and draw a 7
- colour pixel: three numbers, how much red, green, blue. each of the three grids = a **colour channel**
- count: image of 224 by 224, a common size for networks that recognise images
  - $224 \times 224 = 50{,}176$ pixels. grey: 50,176 features
  - colour, 3 numbers per pixel: $224 \times 224 \times 3 = 150{,}528$
- table, two columns:
| one example | features |
| --- | --- |
| a house in the table above | 3 (before encoding) |
| a row of a typical business table | tens to a few hundred, rarely more than 500 |
| the sentence above | 6 |
| a grey image, 224 by 224 | 50,176 |
| a colour image, 224 by 224 | 150,528 |
- some tables are far wider, such as gene data. the 500 is a rough guide for business tables only
- so many features, pattern spread across groups of them: one reason deep learning is needed. example: which pixels together make the tail of a cat, a network has to find for itself (link: later post)

## What the data holds decides the kind of learning. Figure `supervised`
- kind of learning follows from what each example holds (link: three kinds)
- $x_i$: the features of example $i$ (a whole row). $y_i$: its label. same label as $t$ above, the letter most books use here
- table, three columns:
| kind | each example holds | used for |
| --- | --- | --- |
| supervised | features and label, $(x_i, y_i)$ | classification, regression |
| unsupervised | features only, $x_i$ | clustering, making synthetic data |
| reinforcement | no examples at the start: an agent acts and is scored | learning by trial and error |
- supervised: learns to give the label from the features
- unsupervised: no labels given. model finds the pattern the data follows. clustering = finding groups of similar examples
  - making new data that looks real, such as faces of nobody: usually unsupervised too. one network for it: generative adversarial network (GAN), not covered in these posts
- reinforcement: an agent acts in an environment over a series of steps, receives a reward or a penalty, learns by trial and error (link). not covered in these deep learning posts
- these posts: mostly supervised learning. two stages, training then use
- `supervised`: top row, training inputs and training labels both go into supervised learning, a model comes out. bottom row, a new input goes into the model, an output comes out
- in use: input with no label. output = the model's prediction of the label
- goal: right label for any input, including ones never seen in training. an aim, no model is always right
- why the name: whoever provides the labels acts as a supervisor who knows the right answer to every training example
- how training uses the labels: link, later post
- deeper, in terms of probability: a classifier that gives probabilities estimates the chance of each label once the features are known, $P(y \mid x)$, said "P of y given x", a conditional probability (link)
  - spam filter saying "spam, 0.9": one value of it
  - some classifiers give only a class, no probability
  - regression model trained on squared error: estimates the average label for that input

## Regression or classification. Figure `outputs`
- supervised learning: two main kinds, by what the label is (link: supervised learning)
- ask the reader before the figure: what does the output look like for a house price, and for the animal in a photo?
- `outputs`: four rows. regression: ring at 350K on a scale from 200K to 700K, can land anywhere. binary: dog or not dog, one chosen. multi-class: dog, cat, bird, fish, exactly one chosen. multi-label: dog, ball, grass, car, three chosen (dog, ball, grass)
- **regression**: label is a number on a scale, such as a price. a continuous value. answers "how much" or "how many"
- **classification**: label is a category from a fixed set, a discrete value
- difference in the error: a predicted price can be close to the true one or far from it. a single predicted class is right or wrong
- a count, such as items a shop will sell tomorrow: usually treated as regression. whole numbers, but amounts, so 98 for 100 is nearly right
- three kinds of classification:
  - **binary**: two classes. dog or not dog
  - **multi-class**: more than two classes, each example belongs to exactly one. which of four animals a photo shows
  - **multi-label**: any number of labels at once, none included. everything a photo shows: a dog, a ball, grass. model answers yes or no for each label, like one binary classifier per label, all reading the same input
- tasks whose output is neither one number nor one category. table, three columns:
| task | input | output |
| --- | --- | --- |
| recommender system | what a person and others have chosen | items this person is most likely to want |
| tagging | a sentence | a label for each word: noun, verb, "name of a place" |
| parsing | a sentence | its grammar: which words belong together |
| speech recognition | recorded speech | the words, as text |
| text to speech | text | a recording of it spoken |
| machine translation | a sentence | the same sentence in another language |
- last five = **sequence learning**: input, output or both are sequences, such as words in order or sound over time. length changes from one example to the next
- recurrent networks and transformers: built for these (link: tour)
- recommender: usually predicts how much a person will like each item, shows the highest (link: where machine learning is used)

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $\mathcal{D}$ | "D": the data set |
| $X$ | "capital X": the features of all examples, $N$ rows by $d$ columns |
| $t$ | "t": the targets, one per example |
| $N$ | "N": the number of examples |
| $d$ | "d": the number of features, or dimensions |
| $x_i$ | "x i": the features of example $i$ |
| $y_i$ | "y i": the label of example $i$ |
| $P(y \mid x)$ | "P of y given x": the chance of label $y$ once the features $x$ are known |

## To remember
- data set = table. row = example, column = feature, one column = label (target). a column that only names the row, such as an ID, is not a feature
- $\mathcal{D} = \{X, t\}$: $X$ is $N$ examples by $d$ features, $t$ the $N$ targets. $d$ = number of dimensions
- features must become numbers. encoding a word can turn one column into several
- text: each token a feature. image: each pixel. grey pixel one number, usually 0 to 255. colour pixel three, one per channel
- colour image of 224 by 224: 150,528 features. typical business table: tens to a few hundred, rarely more than 500
- supervised: $(x_i, y_i)$ pairs. unsupervised: only $x_i$. reinforcement: rewards for actions
- regression predicts an amount, classification a category: binary, multi-class (exactly one of many), multi-label (any number of many). sequence learning: a sequence as input, output or both

## Test yourself
1. bank data set, 12,000 rows, columns application ID, age, income, loan amount, city, repaid (yes or no). predict repaid. give $N$, number of features before encoding, the target, the column that is not a feature, the feature that must be turned into numbers first, the kind of task -> $N = 12{,}000$. features: age, income, loan amount, city, 4 before encoding. target: repaid. application ID only names the row, not a feature. city is a word, must be encoded, for example one column per city holding 1 or 0, then $d$ = 3 plus the number of cities. binary classification
2. how many numbers in a colour image of 32 by 32 pixels? in a grey image of 28 by 28? -> $32 \times 32 \times 3 = 3{,}072$. $28 \times 28 = 784$
3. regression, binary, multi-class or multi-label? (a) which digit, 0 to 9, a handwritten mark is. (b) genres a film is tagged with, from comedy, drama, crime, romance. (c) tomorrow's highest temperature. (d) whether a payment is fraud. (e) how many people will visit a site tomorrow -> (a) multi-class: ten classes, exactly one per mark. (b) multi-label: a film can be both comedy and romance. (c) regression. (d) binary. (e) regression: a count is an amount, a guess close to the true number is nearly right
4. three ways a set of sentences differs from a table of houses, as data for a model -> sentences differ in length, so no fixed set of columns. order of the words carries meaning. tokens are text, must be turned into numbers first
5. draw from memory the two stages of supervised learning: what goes into training, what comes out, how it is then used -> training inputs and training labels both go into supervised learning, a model comes out. then a new input goes into the model, an output comes out
6. from the Machine Learning subject: how does a document-term matrix turn a set of documents into a table, and what does it lose? -> one row per document, one column per distinct term, each cell counts how often the term appears in the document (link: what real data looks like). loses the order of the words
