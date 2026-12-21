---
title: "[Draft] Data, features and labels"
date: 2026-10-25
description: "A data set is a table of examples, each a row of features with a label to predict. Text and images fit the same shape once each word or pixel counts as a feature, which gives an image tens or hundreds of thousands of features. What the labels hold decides the kind of learning and the kind of task."
---

Every model in this course learns from a data set, and the shape of that data explains much of why deep learning is needed. A table of houses has a few columns, a photo has tens of thousands of pixels, and a sentence has as many words as it happens to have.

## A data set is a table you already know

A data set has the same shape as a database table. A schema holds entities, each entity is a table, its attributes are the columns, and each row is one record, an instance of the entity: one student in a student table, with an ID, a name, a roll number and a course. The same shape appears in object-oriented code, where an entity is like a class, its attributes like the class's fields, and a row like one object made from the class.

| Database | Java | Machine learning |
| --- | --- | --- |
| entity (a table) | class | data set |
| attribute (a column) | field | feature |
| record (a row) | object, an instance of the class | example, also called an instance, sample or data point |

A house in Java, and one row of a table of houses:

```java
record House(int bedrooms, String location, int sqFt, int price) {}

House h = new House(3, "Urban", 1500, 350_000);  // one example: one row
```

Every `House` object has all four fields, each of its declared type, and a row keeps to its table's columns and constraints in the same way. A data set is many such rows about one theme, hundreds to millions of them, and because every row has the same columns, a model can read every example the same way.

## Features and the target

```figure
houses
The parts of a data set. The top bracket marks the features, the tinted column is the target, and the side bracket counts the examples. The ID column sits outside both brackets.
```

Each **example** is one row, here one house. A **feature** is a column the model reads to make its prediction: bedrooms, location and floor area in square feet. Features are also called attributes, and in statistics **covariates**. The **label**, also called the **target**, is the column the model must predict, here the price ([What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/)). In supervised learning an example is a feature and label pair, since it holds both.

The ID column is neither. It only names the row, as a primary key does, and says nothing about the price. A model given the ID could at best learn which ID went with which price, no help for a new house with a new ID, so it is left out of the features.

A data set is written as a pair:

$$
\mathcal{D} = \{X, t\}
$$

$\mathcal{D}$ is the data set. $X$ holds the features: $N$ rows, one per example, and $d$ columns, one per feature, so it is a matrix of $N$ by $d$ numbers ([Why machine learning needs linear algebra](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/01-why-linear-algebra/)). $t$ holds the targets, one per example, so it is a list of $N$ numbers. For the houses in the figure, $N = 4$ and $d = 3$. Books differ in their letters: the Machine Learning subject writes the label as $y$ and counts columns with $p$, so $t$ and $y$ name the same thing, and so do $d$ and $p$.

The number of features $d$ is also called the number of **dimensions**, because each feature is one axis and each example is a point in a space with $d$ axes. As features are added, the **dimensionality** of the data grows. Many features bring problems of their own, such as columns that match the target by chance ([What real data looks like](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/)).

A model can only use numbers, so every feature has to become one. Location is a word, so it is encoded first, for example as one column per kind of area holding 1 or 0 ([Feature engineering: binning and encoding](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/)). Encoding changes the count: the three locations turn one column into three, so the $X$ a model reads has 5 columns, and from here on $d$ counts the columns after encoding. A model also learns whatever pattern its examples hold, including a bias in how they were collected, such as houses gathered mostly from one city ([When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/)).

## Features when the data is not a table

Text and images are not tables, but both take the same shape, one row of features per example, once the right unit is taken as the feature.

```figure
features
Three kinds of example as rows of features: a house gives 3 columns, a sentence 6 tokens, and an image 16 pixels, row after row. Bright pixels are tinted.
```

In text, the units a sentence is cut into are called **tokens**, words or pieces of words, and each token of a sentence is one input: "I love to learn deep learning" is six tokens. In a bag-of-words table each distinct word becomes a column instead, and a cell counts how often it appears ([What real data looks like](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/)). Text differs from a table in three ways. The number of tokens changes from one sentence to the next. The order carries meaning: "the dog bit the man" and "the man bit the dog" have the same tokens. And a token is text, so it is turned into numbers before a network reads it, in ways that come later in the course. The recurrent networks and transformers in [A tour of the networks this course covers](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/) are built for such data.

In an image, each **pixel** is a feature. A pixel is one small square of the image, holding a number for how bright it is, usually from 0 for black to 255 for white. No single pixel says what the image shows; the information is in the pixels together. Laid out row after row, as in the figure, an image becomes one long row of numbers.

```figure
pixels
The square with the heavy outline is one pixel. In a grey image it holds one number; in a colour image it holds three, one in each of the red, green and blue grids.
```

In both figures, bright cells (high values) are drawn tinted, so in the grey image the pixels of 225 and over draw a 7. A colour pixel holds three numbers, for how much red, green and blue it has. Each of the three grids is a **colour channel**.

That gives images far more features than tables. An image of 224 by 224 pixels, a common size for networks that recognise images, has $224 \times 224 = 50{,}176$ pixels. In grey that is 50,176 features, and in colour three times as many, $224 \times 224 \times 3 = 150{,}528$.

| One example | Features |
| --- | --- |
| a house in the table above | 3 |
| a row of a typical business table | tens to a few hundred, rarely more than 500 |
| the sentence above | 6 |
| a grey image, 224 by 224 | 50,176 |
| a colour image, 224 by 224 | 150,528 |

So many features, with the pattern spread across groups of them, is one of the reasons deep learning is needed: which pixels together make the tail of a cat is something a network has to find for itself. [Why deep learning, and how a deep network trains](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/) takes this up.

## What the data holds decides the kind of learning

The kind of learning follows from what each example holds ([Three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/)). Here $x_i$ stands for the features of example $i$, and $y_i$ for its label.

| Kind | Each example holds | Used for |
| --- | --- | --- |
| Supervised | features and label, $(x_i, y_i)$ | classification, regression |
| Unsupervised | features only, $x_i$ | clustering, making synthetic data |
| Reinforcement | no examples at the start: an agent acts and is scored | learning by trial and error |

In supervised learning the model learns to give the label from the features. In unsupervised learning no labels are given, and the model finds the pattern the data follows, such as groups of similar examples, which is clustering. Making new data that looks real, such as faces of nobody, is also unsupervised; one network for it is the generative adversarial network (GAN), which this subject does not cover. In reinforcement learning an agent acts in an environment over a series of steps and receives a reward or a penalty, so it learns by trial and error ([Reinforcement learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/02-reinforcement-learning/)). It has a subject of its own next semester. This course is mostly about supervised learning, which runs in two stages.

```figure
supervised
Training inputs and their labels go into training, which produces a model. In use, the model turns a new input into an output.
```

In use, the model is given an input with no label, and its output is its prediction of the label. The goal is a model that gives the right label for any input, including ones it never saw in training. The name comes from the labels: whoever provides them acts as a supervisor who knows the right answer to every training example. [How a model learns from its error](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/) shows how training uses them.

In terms of probability, a classifier that gives probabilities estimates the chance of each label once the features are known, $P(y \mid x)$, a conditional probability ([Conditional probability: the chance of B once A is known](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/)). A spam filter that says "spam, 0.9" is giving one value of it. A regression model usually predicts the average label for that input.

## Regression or classification

Supervised learning splits into two main kinds by what the label is ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)). Before looking at the figure, decide what the output looks like for a house price, and for the animal in a photo.

```figure
outputs
A regression output, the ring, here a predicted price of 350K, can land anywhere on a scale. A classification output picks from separate boxes: binary picks one of two, multi-class exactly one of many, and multi-label any number of many.
```

In **regression** the label is a number on a continuous scale, such as a price, and the model answers a "how much" or "how many" question. In **classification** the label is a category from a fixed set, a discrete value. A predicted price can be close to the true one or far from it, while a predicted class is right or wrong. A count, such as how many items a shop will sell tomorrow, is also regression: its values are whole numbers, but they are amounts, so 98 for 100 is nearly right.

Classification comes in three kinds:

- **Binary classification** has two classes, such as dog or not dog.
- **Multi-class classification** has more than two classes, and each example belongs to exactly one of them, such as which of four animals a photo shows.
- **Multi-label classification** gives each example any number of labels at once, such as everything a photo shows: a dog, a ball and grass. The model answers yes or no for each label, like one binary classifier per label, all reading the same input.

Supervised learning also covers tasks whose output is neither a single number nor a single category:

| Task | Input | Output |
| --- | --- | --- |
| Recommender system | what a person and others have chosen | the items this person is most likely to want |
| Tagging | a sentence | a label for each word, such as noun or verb, or "name of a place" |
| Parsing | a sentence | its grammatical structure: which words belong together |
| Speech recognition | a recording of speech | the words, as text |
| Text to speech | text | a recording of it spoken |
| Machine translation | a sentence in one language | the same sentence in another |

The last five are **sequence learning**: the input, the output or both are sequences, such as words in order or sound over time, whose length changes from one example to the next. The recurrent networks and transformers of the course are built for these. A recommender usually predicts how much a person will like each item and shows the highest ([Where machine learning is used, and when to use it](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/)).

## What to remember

- A data set is a table: each row is an example, each column a feature, and one column is the label (target) to predict. A column that only names the row, such as an ID, is not a feature.
- $\mathcal{D} = \{X, t\}$: $X$ is $N$ examples by $d$ features, and $t$ holds the $N$ targets. $d$ is the number of dimensions.
- Features must be numbers. In text each token is a feature, in an image each pixel. A grey pixel is one number from 0 to 255, a colour pixel three, one per channel.
- A colour image of 224 by 224 pixels has 150,528 features, against tens to a few hundred, rarely more than 500, in a typical table.
- Supervised data holds $(x_i, y_i)$ pairs and unsupervised data only $x_i$; reinforcement learning learns from rewards for its actions.
- Regression predicts an amount and classification a category: binary, multi-class (exactly one of many) or multi-label (any number of many). Sequence learning has a sequence as its input, its output or both.

## Test yourself

1. A bank's data set has 12,000 rows with the columns application ID, age, income, loan amount, city and repaid (yes or no). To predict repaid, give $N$ and the number of features before encoding, and say which column is the target, which column is not a feature, and which feature must be turned into numbers first. What kind of task is it?
2. How many numbers does a colour image of 32 by 32 pixels hold? And a grey image of 28 by 28?
3. Which fits each case, regression, binary, multi-class or multi-label classification? (a) Which digit, 0 to 9, a handwritten mark is. (b) The genres a film is tagged with, from comedy, drama, crime and romance. (c) Tomorrow's highest temperature. (d) Whether a payment is fraud. (e) How many people will visit a site tomorrow.
4. Give three ways in which a set of sentences differs from a table of houses, as data for a model.
5. Draw from memory the two stages of supervised learning: what goes into training, what comes out, and how it is then used.
6. From the Machine Learning subject: how does a document-term matrix turn a set of documents into a table, and what does it lose?

> **Answers.**
>
> 1. $N = 12{,}000$. The features are age, income, loan amount and city: 4 before encoding. The target is repaid. The application ID only names the row, so it is not a feature. City is a word and must be encoded, for example as one column per city holding 1 or 0, so $d$ after encoding is 3 plus the number of cities. It is binary classification.
> 2. $32 \times 32 \times 3 = 3{,}072$ numbers. $28 \times 28 = 784$.
> 3. (a) Multi-class: ten classes, exactly one per mark. (b) Multi-label: a film can be both a comedy and a romance. (c) Regression. (d) Binary classification. (e) Regression: a count is an amount, so a guess close to the true number is nearly right.
> 4. Sentences differ in length, so there is no fixed set of columns. The order of the words carries meaning. The tokens are text, so they must be turned into numbers before a model can use them.
> 5. Two stacks, training inputs and training labels, both go into supervised learning, which produces a model. Then a new input goes into the model and an output comes out.
> 6. It has one row per document and one column per distinct term, and each cell counts how often the term appears in the document ([What real data looks like](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/)). It loses the order of the words.

## Figures

```html figure=houses
<svg viewBox="0 0 300 146" role="img" aria-label="A table of four houses with columns ID, bedrooms, location, square feet and price. A bracket over bedrooms, location and square feet marks them as the features X, d = 3. The price column is highlighted as the target t. A bracket down the four rows marks them as N = 4 examples. The ID column is outside both brackets.">
  <style>.houses-t { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="houses-t" x="240.5" y="38.5" width="49" height="99" rx="3"/>
  <rect class="fig-line" x="36.5" y="38.5" width="253" height="99" rx="3"/>
  <path class="fig-line" d="M36 58.5 H290"/>
  <text class="fig-note" x="50" y="52" text-anchor="middle">ID</text>
  <text class="fig-note" x="94" y="52" text-anchor="middle">Bedrooms</text>
  <text class="fig-note" x="157" y="52" text-anchor="middle">Location</text>
  <text class="fig-note" x="215" y="52" text-anchor="middle">Sq ft</text>
  <text class="fig-text" x="265" y="52" text-anchor="middle">Price</text>
  <text class="fig-note" x="50" y="72" text-anchor="middle">1</text>
  <text class="fig-note" x="94" y="72" text-anchor="middle">3</text>
  <text class="fig-note" x="157" y="72" text-anchor="middle">Urban</text>
  <text class="fig-note" x="215" y="72" text-anchor="middle">1500</text>
  <text class="fig-text" x="265" y="72" text-anchor="middle">350K</text>
  <text class="fig-note" x="50" y="92" text-anchor="middle">2</text>
  <text class="fig-note" x="94" y="92" text-anchor="middle">2</text>
  <text class="fig-note" x="157" y="92" text-anchor="middle">Suburban</text>
  <text class="fig-note" x="215" y="92" text-anchor="middle">1200</text>
  <text class="fig-text" x="265" y="92" text-anchor="middle">280K</text>
  <text class="fig-note" x="50" y="112" text-anchor="middle">3</text>
  <text class="fig-note" x="94" y="112" text-anchor="middle">4</text>
  <text class="fig-note" x="157" y="112" text-anchor="middle">Urban</text>
  <text class="fig-note" x="215" y="112" text-anchor="middle">2000</text>
  <text class="fig-text" x="265" y="112" text-anchor="middle">520K</text>
  <text class="fig-note" x="50" y="132" text-anchor="middle">4</text>
  <text class="fig-note" x="94" y="132" text-anchor="middle">3</text>
  <text class="fig-note" x="157" y="132" text-anchor="middle">Rural</text>
  <text class="fig-note" x="215" y="132" text-anchor="middle">1800</text>
  <text class="fig-text" x="265" y="132" text-anchor="middle">310K</text>
  <path class="fig-line" d="M67 34 V28 H237 V34"/>
  <text class="fig-text" x="152" y="20" text-anchor="middle">features, d = 3</text>
  <path class="fig-line" d="M243 34 V28 H287 V34"/>
  <text class="fig-text" x="265" y="20" text-anchor="middle">target t</text>
  <path class="fig-line" d="M32 61 H26 V135 H32"/>
  <text class="fig-text" x="18" y="98" text-anchor="middle" transform="rotate(-90 18 98)">4 examples</text>
</svg>
```

```html figure=features
<svg viewBox="0 0 300 200" role="img" aria-label="Three kinds of example, each turned into a row of features. A house: three features, 3, Urban and 1500. A sentence, I love to learn deep learning: six tokens, one per word. An image of 4 by 4 pixels: its four rows laid end to end give a row of 16 pixel values.">
  <style>.features-cell { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); } .features-hi { fill: var(--accent); fill-opacity: 0.45; stroke: var(--accent); } .features-lo { fill: var(--surface); stroke: var(--line); } .features-grid { fill: none; stroke: var(--muted); }</style>
  <defs><marker id="features-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="20">house: 3</text>
  <rect class="features-cell" x="8.5" y="28.5" width="20" height="23" rx="3"/>
  <text class="fig-text" x="18.5" y="44" text-anchor="middle">3</text>
  <rect class="features-cell" x="34.5" y="28.5" width="46" height="23" rx="3"/>
  <text class="fig-text" x="57.5" y="44" text-anchor="middle">Urban</text>
  <rect class="features-cell" x="86.5" y="28.5" width="39" height="23" rx="3"/>
  <text class="fig-text" x="106" y="44" text-anchor="middle">1500</text>
  <text class="fig-text" x="8" y="76">sentence: 6</text>
  <rect class="features-cell" x="8.5" y="84.5" width="20" height="23" rx="3"/>
  <text class="fig-text" x="18.5" y="100" text-anchor="middle">I</text>
  <rect class="features-cell" x="34.5" y="84.5" width="39" height="23" rx="3"/>
  <text class="fig-text" x="54" y="100" text-anchor="middle">love</text>
  <rect class="features-cell" x="79.5" y="84.5" width="26" height="23" rx="3"/>
  <text class="fig-text" x="92.5" y="100" text-anchor="middle">to</text>
  <rect class="features-cell" x="111.5" y="84.5" width="46" height="23" rx="3"/>
  <text class="fig-text" x="134.5" y="100" text-anchor="middle">learn</text>
  <rect class="features-cell" x="163.5" y="84.5" width="39" height="23" rx="3"/>
  <text class="fig-text" x="183" y="100" text-anchor="middle">deep</text>
  <rect class="features-cell" x="208.5" y="84.5" width="66" height="23" rx="3"/>
  <text class="fig-text" x="241.5" y="100" text-anchor="middle">learning</text>
  <text class="fig-text" x="8" y="132">image: 16 pixels</text>
  <rect class="features-hi" x="8" y="140" width="11" height="11"/>
  <rect class="features-hi" x="20" y="140" width="11" height="11"/>
  <rect class="features-hi" x="32" y="140" width="11" height="11"/>
  <rect class="features-lo" x="44" y="140" width="11" height="11"/>
  <rect class="features-lo" x="8" y="152" width="11" height="11"/>
  <rect class="features-lo" x="20" y="152" width="11" height="11"/>
  <rect class="features-hi" x="32" y="152" width="11" height="11"/>
  <rect class="features-lo" x="44" y="152" width="11" height="11"/>
  <rect class="features-lo" x="8" y="164" width="11" height="11"/>
  <rect class="features-hi" x="20" y="164" width="11" height="11"/>
  <rect class="features-lo" x="32" y="164" width="11" height="11"/>
  <rect class="features-lo" x="44" y="164" width="11" height="11"/>
  <rect class="features-lo" x="8" y="176" width="11" height="11"/>
  <rect class="features-hi" x="20" y="176" width="11" height="11"/>
  <rect class="features-lo" x="32" y="176" width="11" height="11"/>
  <rect class="features-lo" x="44" y="176" width="11" height="11"/>
  <path class="fig-line" d="M62 164 H78" marker-end="url(#features-arrow)"/>
  <rect class="features-hi" x="82" y="158" width="11" height="11"/>
  <rect class="features-hi" x="94" y="158" width="11" height="11"/>
  <rect class="features-hi" x="106" y="158" width="11" height="11"/>
  <rect class="features-lo" x="118" y="158" width="11" height="11"/>
  <rect class="features-lo" x="130" y="158" width="11" height="11"/>
  <rect class="features-lo" x="142" y="158" width="11" height="11"/>
  <rect class="features-hi" x="154" y="158" width="11" height="11"/>
  <rect class="features-lo" x="166" y="158" width="11" height="11"/>
  <rect class="features-lo" x="178" y="158" width="11" height="11"/>
  <rect class="features-hi" x="190" y="158" width="11" height="11"/>
  <rect class="features-lo" x="202" y="158" width="11" height="11"/>
  <rect class="features-lo" x="214" y="158" width="11" height="11"/>
  <rect class="features-lo" x="226" y="158" width="11" height="11"/>
  <rect class="features-hi" x="238" y="158" width="11" height="11"/>
  <rect class="features-lo" x="250" y="158" width="11" height="11"/>
  <rect class="features-lo" x="262" y="158" width="11" height="11"/>
  <rect class="features-cell" x="79.5" y="155.5" width="196" height="16" rx="3" fill-opacity="0"/>
  <text class="fig-note" x="82" y="190">the 4 rows, end to end</text>
</svg>
```

```html figure=pixels
<svg viewBox="0 0 300 186" role="img" aria-label="Left, a grey image of 4 by 4 pixels with a number from 0 to 255 in each pixel; the bright pixels, 225 and over, are tinted and form a 7. Right, a colour image drawn as three grids, red, green and blue. One pixel, the top left one, has a heavy outline in every grid: in the grey image it is one number, 250, and in the colour image it is three numbers, one in each grid.">
  <style>.pixels-one { fill: none; stroke: var(--fg); stroke-width: 2.5; } .pixels-hi { fill: var(--accent); fill-opacity: 0.35; stroke: var(--line); } .pixels-cell { fill: var(--surface); stroke: var(--line); }</style>
  <text class="fig-text" x="8" y="20">grey image</text>
  <rect class="pixels-hi" x="8.5" y="28.5" width="32" height="32"/>
  <rect class="pixels-hi" x="40.5" y="28.5" width="32" height="32"/>
  <rect class="pixels-hi" x="72.5" y="28.5" width="32" height="32"/>
  <rect class="pixels-cell" x="104.5" y="28.5" width="32" height="32"/>
  <rect class="pixels-cell" x="8.5" y="60.5" width="32" height="32"/>
  <rect class="pixels-cell" x="40.5" y="60.5" width="32" height="32"/>
  <rect class="pixels-hi" x="72.5" y="60.5" width="32" height="32"/>
  <rect class="pixels-cell" x="104.5" y="60.5" width="32" height="32"/>
  <rect class="pixels-cell" x="8.5" y="92.5" width="32" height="32"/>
  <rect class="pixels-hi" x="40.5" y="92.5" width="32" height="32"/>
  <rect class="pixels-cell" x="72.5" y="92.5" width="32" height="32"/>
  <rect class="pixels-cell" x="104.5" y="92.5" width="32" height="32"/>
  <rect class="pixels-cell" x="8.5" y="124.5" width="32" height="32"/>
  <rect class="pixels-hi" x="40.5" y="124.5" width="32" height="32"/>
  <rect class="pixels-cell" x="72.5" y="124.5" width="32" height="32"/>
  <rect class="pixels-cell" x="104.5" y="124.5" width="32" height="32"/>
  <rect class="pixels-one" x="8.5" y="28.5" width="32" height="32"/>
  <text class="fig-text" x="24" y="49" text-anchor="middle">250</text>
  <text class="fig-text" x="56" y="49" text-anchor="middle">245</text>
  <text class="fig-text" x="88" y="49" text-anchor="middle">240</text>
  <text class="fig-note" x="120" y="49" text-anchor="middle">20</text>
  <text class="fig-note" x="24" y="81" text-anchor="middle">15</text>
  <text class="fig-note" x="56" y="81" text-anchor="middle">10</text>
  <text class="fig-text" x="88" y="81" text-anchor="middle">235</text>
  <text class="fig-note" x="120" y="81" text-anchor="middle">25</text>
  <text class="fig-note" x="24" y="113" text-anchor="middle">20</text>
  <text class="fig-text" x="56" y="113" text-anchor="middle">230</text>
  <text class="fig-note" x="88" y="113" text-anchor="middle">15</text>
  <text class="fig-note" x="120" y="113" text-anchor="middle">10</text>
  <text class="fig-note" x="24" y="145" text-anchor="middle">10</text>
  <text class="fig-text" x="56" y="145" text-anchor="middle">225</text>
  <text class="fig-note" x="88" y="145" text-anchor="middle">20</text>
  <text class="fig-note" x="120" y="145" text-anchor="middle">15</text>
  <text class="fig-text" x="156" y="20">colour image</text>
  <rect class="pixels-cell" x="156.5" y="64.5" width="9" height="9"/>
  <rect class="pixels-one" x="156.5" y="64.5" width="9" height="9"/>
  <rect class="pixels-cell" x="166.5" y="64.5" width="9" height="9"/>
  <rect class="pixels-cell" x="176.5" y="64.5" width="9" height="9"/>
  <rect class="pixels-cell" x="186.5" y="64.5" width="9" height="9"/>
  <rect class="pixels-cell" x="156.5" y="74.5" width="9" height="9"/>
  <rect class="pixels-cell" x="166.5" y="74.5" width="9" height="9"/>
  <rect class="pixels-cell" x="176.5" y="74.5" width="9" height="9"/>
  <rect class="pixels-cell" x="186.5" y="74.5" width="9" height="9"/>
  <rect class="pixels-cell" x="156.5" y="84.5" width="9" height="9"/>
  <rect class="pixels-cell" x="166.5" y="84.5" width="9" height="9"/>
  <rect class="pixels-cell" x="176.5" y="84.5" width="9" height="9"/>
  <rect class="pixels-cell" x="186.5" y="84.5" width="9" height="9"/>
  <rect class="pixels-cell" x="156.5" y="94.5" width="9" height="9"/>
  <rect class="pixels-cell" x="166.5" y="94.5" width="9" height="9"/>
  <rect class="pixels-cell" x="176.5" y="94.5" width="9" height="9"/>
  <rect class="pixels-cell" x="186.5" y="94.5" width="9" height="9"/>
  <text class="fig-note" x="176" y="120" text-anchor="middle">red</text>
  <rect class="pixels-cell" x="204.5" y="64.5" width="9" height="9"/>
  <rect class="pixels-one" x="204.5" y="64.5" width="9" height="9"/>
  <rect class="pixels-cell" x="214.5" y="64.5" width="9" height="9"/>
  <rect class="pixels-cell" x="224.5" y="64.5" width="9" height="9"/>
  <rect class="pixels-cell" x="234.5" y="64.5" width="9" height="9"/>
  <rect class="pixels-cell" x="204.5" y="74.5" width="9" height="9"/>
  <rect class="pixels-cell" x="214.5" y="74.5" width="9" height="9"/>
  <rect class="pixels-cell" x="224.5" y="74.5" width="9" height="9"/>
  <rect class="pixels-cell" x="234.5" y="74.5" width="9" height="9"/>
  <rect class="pixels-cell" x="204.5" y="84.5" width="9" height="9"/>
  <rect class="pixels-cell" x="214.5" y="84.5" width="9" height="9"/>
  <rect class="pixels-cell" x="224.5" y="84.5" width="9" height="9"/>
  <rect class="pixels-cell" x="234.5" y="84.5" width="9" height="9"/>
  <rect class="pixels-cell" x="204.5" y="94.5" width="9" height="9"/>
  <rect class="pixels-cell" x="214.5" y="94.5" width="9" height="9"/>
  <rect class="pixels-cell" x="224.5" y="94.5" width="9" height="9"/>
  <rect class="pixels-cell" x="234.5" y="94.5" width="9" height="9"/>
  <text class="fig-note" x="224" y="120" text-anchor="middle">green</text>
  <rect class="pixels-cell" x="252.5" y="64.5" width="9" height="9"/>
  <rect class="pixels-one" x="252.5" y="64.5" width="9" height="9"/>
  <rect class="pixels-cell" x="262.5" y="64.5" width="9" height="9"/>
  <rect class="pixels-cell" x="272.5" y="64.5" width="9" height="9"/>
  <rect class="pixels-cell" x="282.5" y="64.5" width="9" height="9"/>
  <rect class="pixels-cell" x="252.5" y="74.5" width="9" height="9"/>
  <rect class="pixels-cell" x="262.5" y="74.5" width="9" height="9"/>
  <rect class="pixels-cell" x="272.5" y="74.5" width="9" height="9"/>
  <rect class="pixels-cell" x="282.5" y="74.5" width="9" height="9"/>
  <rect class="pixels-cell" x="252.5" y="84.5" width="9" height="9"/>
  <rect class="pixels-cell" x="262.5" y="84.5" width="9" height="9"/>
  <rect class="pixels-cell" x="272.5" y="84.5" width="9" height="9"/>
  <rect class="pixels-cell" x="282.5" y="84.5" width="9" height="9"/>
  <rect class="pixels-cell" x="252.5" y="94.5" width="9" height="9"/>
  <rect class="pixels-cell" x="262.5" y="94.5" width="9" height="9"/>
  <rect class="pixels-cell" x="272.5" y="94.5" width="9" height="9"/>
  <rect class="pixels-cell" x="282.5" y="94.5" width="9" height="9"/>
  <text class="fig-note" x="272" y="120" text-anchor="middle">blue</text>
  <text class="fig-note" x="8" y="178">1 number a pixel</text>
  <text class="fig-note" x="156" y="178">3 numbers a pixel</text>
</svg>
```

```html figure=supervised
<svg viewBox="0 0 300 116" role="img" aria-label="Top row: a stack of training inputs and a stack of training labels both point into supervised learning, in the middle. An arrow goes down from supervised learning to the model, highlighted. Bottom row: an input goes into the model, and the model gives an output.">
  <style>.supervised-m { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); stroke-width: 1.5; } .supervised-back { fill: var(--surface); stroke: var(--muted); }</style>
  <defs><marker id="supervised-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="supervised-back" x="14.5" y="8.5" width="71" height="39" rx="3"/>
  <rect class="supervised-back" x="11.5" y="11.5" width="71" height="39" rx="3"/>
  <rect class="fig-box" id="supervised-in" x="8.5" y="14.5" width="71" height="39" rx="3"/>
  <text class="fig-note" x="44" y="29" text-anchor="middle">training</text>
  <text class="fig-note" x="44" y="42" text-anchor="middle">inputs</text>
  <rect class="supervised-back" x="220.5" y="8.5" width="71" height="39" rx="3"/>
  <rect class="supervised-back" x="217.5" y="11.5" width="71" height="39" rx="3"/>
  <rect class="fig-box" id="supervised-lab" x="214.5" y="14.5" width="71" height="39" rx="3"/>
  <text class="fig-note" x="250" y="29" text-anchor="middle">training</text>
  <text class="fig-note" x="250" y="42" text-anchor="middle">labels</text>
  <rect class="fig-box" id="supervised-sl" x="110.5" y="14.5" width="79" height="39" rx="3"/>
  <text class="fig-note" x="150" y="29" text-anchor="middle">supervised</text>
  <text class="fig-note" x="150" y="42" text-anchor="middle">learning</text>
  <path class="fig-line" d="M87 34 H110" marker-end="url(#supervised-arrow)" data-to="supervised-sl"/>
  <path class="fig-line" d="M214 34 H190" marker-end="url(#supervised-arrow)" data-to="supervised-sl"/>
  <path class="fig-line" d="M150 54 V80" marker-end="url(#supervised-arrow)" data-to="supervised-model"/>
  <rect class="fig-box" id="supervised-input" x="8.5" y="80.5" width="71" height="27" rx="3"/>
  <text class="fig-note" x="44" y="98" text-anchor="middle">input</text>
  <rect class="supervised-m" id="supervised-model" x="110.5" y="80.5" width="79" height="27" rx="3"/>
  <text class="fig-text" x="150" y="98" text-anchor="middle">model</text>
  <rect class="fig-box" id="supervised-output" x="214.5" y="80.5" width="71" height="27" rx="3"/>
  <text class="fig-note" x="250" y="98" text-anchor="middle">output</text>
  <path class="fig-line" d="M80 94 H110" marker-end="url(#supervised-arrow)" data-to="supervised-model"/>
  <path class="fig-line" d="M190 94 H214" marker-end="url(#supervised-arrow)" data-to="supervised-output"/>
</svg>
```

```html figure=outputs
<svg viewBox="0 0 300 228" role="img" aria-label="Four rows show what a model can output. Regression: a ring on a number line from 200K to 700K, at 350K; the answer can fall anywhere on the line. Binary classification: two boxes, dog and not dog, with dog chosen. Multi-class classification: four boxes, dog, cat, bird and fish, with exactly one, dog, chosen. Multi-label classification: four boxes, dog, ball, grass and car, with three chosen, dog, ball and grass.">
  <style>.outputs-on { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); stroke-width: 1.5; } .outputs-off { fill: none; stroke: var(--muted); } .outputs-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 2; }</style>
  <text class="fig-text" x="8" y="20">regression</text>
  <path class="fig-line" d="M20 40 H280"/>
  <path class="fig-line" d="M20 37 V43"/>
  <path class="fig-line" d="M46 37 V43"/>
  <path class="fig-line" d="M72 37 V43"/>
  <path class="fig-line" d="M98 37 V43"/>
  <path class="fig-line" d="M124 37 V43"/>
  <path class="fig-line" d="M150 37 V43"/>
  <path class="fig-line" d="M176 37 V43"/>
  <path class="fig-line" d="M202 37 V43"/>
  <path class="fig-line" d="M228 37 V43"/>
  <path class="fig-line" d="M254 37 V43"/>
  <path class="fig-line" d="M280 37 V43"/>
  <text class="fig-note" x="20" y="58" text-anchor="middle">200K</text>
  <text class="fig-note" x="280" y="58" text-anchor="middle">700K</text>
  <circle class="outputs-ring" cx="98" cy="40" r="5"/>
  <text class="fig-text" x="98" y="58" text-anchor="middle">350K</text>
  <text class="fig-text" x="8" y="84">binary</text>
  <rect class="outputs-on" x="8.5" y="92.5" width="95" height="23" rx="3"/>
  <text class="fig-text" x="56" y="108" text-anchor="middle">dog</text>
  <rect class="outputs-off" x="112.5" y="92.5" width="95" height="23" rx="3"/>
  <text class="fig-note" x="160" y="108" text-anchor="middle">not dog</text>
  <text class="fig-text" x="8" y="140">multi-class</text>
  <rect class="outputs-on" x="8.5" y="148.5" width="63" height="23" rx="3"/>
  <text class="fig-text" x="40" y="164" text-anchor="middle">dog</text>
  <rect class="outputs-off" x="80.5" y="148.5" width="63" height="23" rx="3"/>
  <text class="fig-note" x="112" y="164" text-anchor="middle">cat</text>
  <rect class="outputs-off" x="152.5" y="148.5" width="63" height="23" rx="3"/>
  <text class="fig-note" x="184" y="164" text-anchor="middle">bird</text>
  <rect class="outputs-off" x="224.5" y="148.5" width="63" height="23" rx="3"/>
  <text class="fig-note" x="256" y="164" text-anchor="middle">fish</text>
  <text class="fig-text" x="8" y="196">multi-label</text>
  <rect class="outputs-on" x="8.5" y="204.5" width="63" height="23" rx="3"/>
  <text class="fig-text" x="40" y="220" text-anchor="middle">dog</text>
  <rect class="outputs-on" x="80.5" y="204.5" width="63" height="23" rx="3"/>
  <text class="fig-text" x="112" y="220" text-anchor="middle">ball</text>
  <rect class="outputs-on" x="152.5" y="204.5" width="63" height="23" rx="3"/>
  <text class="fig-text" x="184" y="220" text-anchor="middle">grass</text>
  <rect class="outputs-off" x="224.5" y="204.5" width="63" height="23" rx="3"/>
  <text class="fig-note" x="256" y="220" text-anchor="middle">car</text>
</svg>
```
