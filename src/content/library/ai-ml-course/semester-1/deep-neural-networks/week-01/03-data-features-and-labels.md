---
title: "Data, features and labels"
date: 2026-10-25
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "What counts as one example, one feature and one label, from a table of houses to an image of 150,000 numbers."
---

Every model in this course learns from a data set. The shape of that data, how many numbers describe one example, explains much of why deep learning exists. A table of houses has a handful of columns. A photo has tens of thousands of pixels. A sentence has as many words as it happens to have. This post settles what counts as one example and one feature in each case, what the model must predict, and what kind of task that makes it.

## A data set is a table

If you have worked with a relational database, you already know the shape. A schema holds entities. Each entity is a table, its columns are attributes, and each row is one record, an instance of that entity. A student table might have columns ID, name, roll number and course; one row is one student.

The same shape appears in object-oriented code. An entity is like a class, its attributes are like its fields, and a row is like one object made from that class. Machine learning uses different words for the same structure:

| database | Java | ML |
|---|---|---|
| entity (table) | class | data set |
| attribute (column) | field | feature |
| record (row) | object | example |

An example is also called an instance, a sample or a data point. The match "attribute equals feature" is loose: not every column is a feature, as you will see shortly.

Here is a row in Java:

```java
record House(int bedrooms, String location, int sqFt, int price) {}

House h = new House(3, "Urban", 1500, 350_000);  // one example: one row
```

Every `House` object has all four fields, each of its declared type. A row in a database table keeps to its table's columns and constraints in the same way. A data set is many such rows about one theme, from hundreds to millions, and because every row has the same columns, a model can read every example the same way.

## Features and the target

Look at four houses. One column stands apart from the rest.

```figure
houses
Four houses. The top bracket marks the features, the tinted column is the target, and the side bracket counts the examples. The ID column sits outside both brackets.
```

An [**example**](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) is one row: here, one house. A **feature** is a column the model reads to make its prediction. Here the features are bedrooms, location and floor area in square feet. Features are also called attributes, and in statistics, **covariates**.

The [**label**](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/), also called the **target**, is the column the model must predict. Here it is the price.

In [supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/), each example holds both: a feature and label pair.

The ID column is neither a feature nor a label. It [only names the row](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/), like a primary key. If you gave the model the ID, it could at best memorise which ID went with which price, with no help for a new house that has a new ID. So the ID is left out of the features. This holds when the ID was handed out with no link to the price, as it is here.

### Writing the data set

A data set is written as a pair:

$$
\mathcal{D} = \{X, t\}
$$

$\mathcal{D}$ is the data set. $X$ is the features: $N$ rows, one per example, and $d$ columns, one per feature. $t$ is the targets: one value per example, a list of $N$ numbers when the target is a number. Once every feature is a number, $X$ is a [matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/01-why-linear-algebra/) of $N$ by $d$ values.

In the figure above, $N = 4$ and $d = 3$ (location is still a word, not yet a number).

Letters differ between books. The Machine Learning posts use $y$ for the label and $p$ for the number of columns, so $t$ and $y$ name the same thing, and $d$ and $p$ do too.

$d$ stands for the number of **dimensions**. The name makes sense once you think of each feature as one axis: each example becomes a point in a space with $d$ axes (once every feature is a number). When features are added, the **dimensionality** of the data grows. Many features bring problems of their own, such as [columns that match the target by chance](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/).

### Every feature must be a number

A model computes with numbers only, so every feature has to become one. Location is a word. One way to handle it: create [one column per kind of area, holding 1 or 0](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/). House 1 after encoding:

| column | house 1 |
|---|---|
| Bedrooms | 3 |
| Sq ft | 1500 |
| Urban | 1 |
| Suburban | 0 |
| Rural | 0 |

Encoding changes the count: one location column becomes three, so $d$ goes from 3 to 5. From here on, $d$ counts columns after encoding.

One thing to watch: a model learns whatever pattern its examples hold, including a [bias in how the data was collected](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/). If the houses were gathered mostly from one city, the model learns that city's prices and may be wrong elsewhere.

## Features when the data is not a table

Text and images are not tables. But they take the same shape, one row of features per example, once you pick the right unit as the feature.

```figure
features
A house becomes 3 features, a sentence becomes 6 tokens, a 4 by 4 image becomes 16 pixel values. The bright pixels are tinted.
```

### Text

A [**token**](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/) is the unit a sentence is cut into: a word, or a piece of a word. Each token of a sentence is one input. "I love to learn deep learning" gives 6 tokens when cut into words.

Another way to represent text is a [bag-of-words table](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/): each distinct word is a column, and a cell counts how often that word appears in the document.

Three things make text different from a table of houses. First, the number of tokens changes from one sentence to the next, so there is no fixed set of columns. Second, order carries meaning: "the dog bit the man" and "the man bit the dog" have the same tokens but mean very different things. Third, each token is text, so it must be turned into numbers before a network can read it (how is covered later). [Recurrent networks and transformers](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/) are built for data like this.

### Images

Each **pixel** is a feature. A pixel is one small square of the image. It holds a number for how bright it is, usually 0 for black to 255 for white. No single pixel says what the image shows; the information is in the pixels together. To feed an image to a model, lay its rows out end to end: one long row of numbers.

```figure
pixels
A grey 4 by 4 image with a number in each pixel, and a colour image drawn as three grids, one per channel. The heavy outline marks the same single pixel in both. The bright pixels, 225 and over in the grey image, are tinted and form a 7.
```

A colour pixel holds three numbers: how much red, how much green, how much blue. Each of the three grids is a **colour channel**. In the grey image, the top-left pixel is one number (250). In the colour image, the same pixel is three numbers, one in each channel.

### How fast the numbers grow

Take an image of 224 by 224 pixels, a common size for networks that recognise images. A grey version has $224 \times 224 = 50{,}176$ features. A colour version, with 3 numbers per pixel, has:

$$
224 \times 224 \times 3 = 150{,}528
$$

Compare that with a table:

| one example | features |
|---|---|
| a house (above) | 3 (before encoding) |
| a typical business table | tens to a few hundred |
| the sentence above | 6 |
| a grey 224 by 224 image | 50,176 |
| a colour 224 by 224 image | 150,528 |

A typical business table rarely has more than 500 columns (some tables are far wider, such as gene data, but 500 is a rough guide for business data). An image can have over a hundred thousand features, with the pattern spread across groups of them. Which pixels together make the tail of a cat, for example, is something [a network has to find for itself](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/). That scale is one reason [deep learning is needed](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/).

## What the data holds decides the kind of learning

The [kind of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/) follows from what each example holds. Write $x_i$ for the features of example $i$ (a whole row) and $y_i$ for its label (one of the values in $t$, written with the letter most books use here).

| kind, and what it is used for | each example holds |
|---|---|
| supervised: classification, regression | features and label, $(x_i, y_i)$ |
| unsupervised: clustering, synthetic data | features only, $x_i$ |
| reinforcement: learning by trial and error | no examples at the start |

**Supervised learning** has both features and labels, and learns to predict the label from the features.

**Unsupervised learning** has no labels. The model finds the pattern the data follows on its own. Clustering, for instance, groups similar examples. Generating new data that looks real, such as faces of people who do not exist, is usually unsupervised too. One network for it is the generative adversarial network (GAN), not covered in these posts.

**Reinforcement learning** has no data set at all at the start. An [agent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/02-reinforcement-learning/) acts in an [environment](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/02-reinforcement-learning/) over a series of steps, receives a [reward](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/02-reinforcement-learning/) or a penalty, and learns by trial and error. It is not covered in these deep learning posts.

### Supervised learning in two stages

These posts focus mostly on supervised learning. It works in two stages: training, then use.

```figure
supervised
Training inputs and labels go into supervised learning, producing a model. Then a new input goes into the model and an output comes out.
```

During training, the model sees both features and labels and learns the connection between them. In use, it receives an input with no label, and its output is its prediction of that label. The goal is to give the right label for any input, including ones never seen in training. That is an aim; no model is always right.

The name comes from the labels: whoever provides them acts as a supervisor who knows the right answer to every training example. How training uses the labels to improve the model is covered in a [later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/).

There is a deeper way to read a supervised classifier. When a classifier gives probabilities, it estimates $P(y \mid x)$: the chance of label $y$ once the features $x$ are known, a [conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/). A spam filter that says "spam, 0.9" is giving one value of $P(y \mid x)$. Some classifiers give only a class with no probability. A regression model trained on squared error estimates the average label for that input.

## Regression or classification

[Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) splits into two main kinds, depending on what the label is. Think about it before reading on: what does the output look like when predicting a house's price? What about the animal in a photo?

```figure
outputs
Regression places a value, the ring at 350K, anywhere on a number line. Binary classification picks one of two classes. Multi-class picks exactly one of several. Multi-label picks any number of them.
```

**Regression**: the label is a number on a continuous scale, such as a price. It answers "how much" or "how many."

**Classification**: the label is a category from a fixed set, a discrete value.

The difference shows up in the error. A predicted price can be close to the true one or far from it. A single predicted class is simply right or wrong.

A count, such as the number of items a shop will sell tomorrow, is usually treated as regression. The values are whole numbers, but they are amounts: predicting 98 when the answer is 100 is nearly right.

Classification comes in three kinds:

- **Binary**: two classes. Dog or not dog.
- **Multi-class**: more than two classes, and each example belongs to exactly one. Which of four animals a photo shows.
- **Multi-label**: any number of labels at once, or none. Everything a photo shows: a dog, a ball, grass. The model answers yes or no for each label, like one binary classifier per label, all reading the same input.

### Beyond one number or one category

Some tasks produce output that is neither a single number nor a single category:

| task | from input to output |
|---|---|
| [recommender](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/) | what a person and others chose, to items this person may want |
| tagging | a sentence, to a label per word: noun, verb, "name of a place" |
| parsing | a sentence, to its grammar: which words belong together |
| speech recognition | recorded speech, to the words as text |
| text to speech | text, to a recording of it spoken |
| translation | a sentence, to the same sentence in another language |

The last five are **sequence learning**: input, output or both are sequences, such as words in order or sound over time, and the length changes from one example to the next. [Recurrent networks and transformers](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/) are built for these. A [recommender](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/) usually predicts how much a person will like each item and shows the highest.

## Symbols

| Symbol | How to say it, and what it means |
|---|---|
| $\mathcal{D}$ | "D": the data set |
| $X$ | "capital X": features of all examples, $N$ rows by $d$ columns |
| $t$ | "t": the targets, one per example |
| $N$ | "N": the number of examples |
| $d$ | "d": the number of features, or dimensions |
| $x_i$ | "x i": the features of example $i$ |
| $y_i$ | "y i": the label of example $i$ |
| $P(y \mid x)$ | "P of y given x": the chance of label $y$ once features $x$ are known |

## What to remember

- A data set is a table. A row is an example, a column is a feature, and one column is the label (target). A column that only names the row, such as an ID, is not a feature.
- $\mathcal{D} = \{X, t\}$: $X$ is $N$ examples by $d$ features, $t$ is the $N$ targets. $d$ is the number of dimensions.
- Features must become numbers. Encoding a word can turn one column into several.
- Text: each token is a feature. Image: each pixel. A grey pixel is one number, usually 0 to 255. A colour pixel is three, one per channel.
- A colour image of 224 by 224 has 150,528 features. A typical business table has tens to a few hundred, rarely more than 500.
- Supervised: $(x_i, y_i)$ pairs. Unsupervised: only $x_i$. Reinforcement: rewards for actions.
- Regression predicts an amount. Classification predicts a category: binary, multi-class (exactly one of many) or multi-label (any number of many). Sequence learning takes a sequence as input, output or both.

## Test yourself

1. A bank data set has 12,000 rows. The columns are application ID, age, income, loan amount, city and repaid (yes or no). The task is to predict repaid. Give $N$, the number of features before encoding, the target, the column that is not a feature, the feature that must be turned into numbers first, and the kind of task.

2. How many numbers describe one colour image of 32 by 32 pixels? One grey image of 28 by 28?

3. Regression, binary, multi-class or multi-label? (a) Which digit, 0 to 9, a handwritten mark is. (b) The genres a film is tagged with, from comedy, drama, crime, romance. (c) Tomorrow's highest temperature. (d) Whether a payment is fraud. (e) How many people will visit a site tomorrow.

4. Give three ways a set of sentences differs from a table of houses, as data for a model.

5. Draw from memory the two stages of supervised learning: what goes into training, what comes out, and how the model is then used.

6. From the Machine Learning subject: how does a document-term matrix turn a set of documents into a table, and what does it lose?

> **Answers.**
>
> 1. $N = 12{,}000$. Features: age, income, loan amount, city, so 4 before encoding. Target: repaid. Application ID only names the row, so it is not a feature. City is a word and must be encoded, for example one column per city holding 1 or 0. After encoding, $d$ = 3 plus the number of distinct cities. The task is binary classification.
>
> 2. $32 \times 32 \times 3 = 3{,}072$. $28 \times 28 = 784$.
>
> 3. (a) Multi-class: ten classes, exactly one per mark. (b) Multi-label: a film can be both comedy and romance. (c) Regression. (d) Binary. (e) Regression: a count is an amount, and a guess close to the true number is nearly right.
>
> 4. Sentences differ in length, so there is no fixed set of columns. The order of the words carries meaning. Tokens are text and must be turned into numbers first.
>
> 5. Training inputs and training labels both go into supervised learning, and a model comes out. Then a new input goes into the model and an output comes out.
>
> 6. One row per document, one column per distinct term, and each cell counts how often the term appears in the document ([What real data looks like](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/)). It loses the order of the words.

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
