---
title: "[Draft] Lab: a first model, start to finish"
date: 2026-10-24
description: "A complete small project in Python: train a decision tree to sort 101 animals into seven classes, measure how often it is right, and find the one animal it gets wrong."
---

In this lab you build a complete small machine learning project in Python, from loading the data to measuring the result. The problem is small enough that every result can be checked by hand.

The task is to say which group an animal belongs to, such as mammal, bird or fish, from a few simple facts about it: whether it has feathers, whether it gives milk, how many legs it has. The data is a table of 101 zoo animals. The model is a decision tree, which sorts an animal by asking a chain of yes or no questions about it. The whole project is about twenty lines of Python. At the end you have a trained model, a picture of what it learned, and a number for how often it is right on animals it did not learn from.

## What the lab uses from earlier posts

The lab uses ideas from three earlier posts.

- It is [supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/04-supervised-learning/): every animal in the table comes with the right answer, and the model learns from those answers.
- It is **classification**: the answer is one of a fixed set of groups, and not a number on a scale. With seven groups it is **multi-class** classification, which means classification with more than two classes. Both terms are explained in the supervised learning post.
- It follows the workflow of [From data to a model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/07-from-data-to-a-model/), one step after another, in a shortened form. There is no choosing between models and no search for better settings.

Each step of that workflow, and the heading below that covers it:

| Step | What happens | Here |
| --- | --- | --- |
| 1 | Understand the data and the problem | The data |
| 2 | Prepare the data | The data; Splitting the data |
| 3 | Build the model | Fit and predict |
| 4 | Look at the model | Reading the tree |
| 5 | Measure it | Measuring the model |

The code is in Python because the two libraries used every day in machine learning are written for Python:

- **pandas** is a library for tables of data. Its table type is called a **DataFrame**: a table held in memory, with named columns, much like a database result set.
- **scikit-learn**, imported as `sklearn`, is the standard Python library of ready-made machine learning models.

## The data

```python
import pandas as pd

dataset = pd.read_csv('zoo.csv')
dataset.shape
```

```text
(101, 18)
```

`read_csv` reads a comma separated file into a table and takes the first line as the column names. `shape` is the size of the table as (rows, columns). This table has 101 rows and 18 columns.

As in [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/01-what-machine-learning-is/), a row is a sample (one example) and a column is a feature (one fact about each example). Here a sample is one animal. The 18 columns are of three kinds:

| Columns | How many | What they are |
| --- | --- | --- |
| `animal_name` | 1 | The name. It identifies the row and is not a trait |
| `hair` to `catsize` | 16 | The features. 15 are yes or no (1 or 0); `legs` is a count |
| `class_type` | 1 | The answer: a whole number from 1 to 7 |

The 16 features, in file order, are `hair`, `feathers`, `eggs`, `milk`, `airborne`, `aquatic`, `predator`, `toothed`, `backbone`, `breathes`, `venomous`, `fins`, `legs`, `tail`, `domestic` and `catsize`. Most of the names are clear. `airborne` means "can fly", `aquatic` means "lives in water", and `catsize` means "about the size of a cat or larger". There are no blank values anywhere in the file.

`dataset.head()` shows the first five rows. Eighteen columns are too wide for a phone screen, so the table below is turned on its side: each column of it is one row of the file, that is, one animal.

| Column | aardvark | antelope | bass | bear | boar |
| --- | --- | --- | --- | --- | --- |
| hair | 1 | 1 | 0 | 1 | 1 |
| feathers | 0 | 0 | 0 | 0 | 0 |
| eggs | 0 | 0 | 1 | 0 | 0 |
| milk | 1 | 1 | 0 | 1 | 1 |
| airborne | 0 | 0 | 0 | 0 | 0 |
| aquatic | 0 | 0 | 1 | 0 | 0 |
| predator | 1 | 0 | 1 | 1 | 1 |
| toothed | 1 | 1 | 1 | 1 | 1 |
| backbone | 1 | 1 | 1 | 1 | 1 |
| breathes | 1 | 1 | 0 | 1 | 1 |
| venomous | 0 | 0 | 0 | 0 | 0 |
| fins | 0 | 0 | 1 | 0 | 0 |
| legs | 4 | 4 | 0 | 4 | 4 |
| tail | 0 | 1 | 1 | 0 | 1 |
| domestic | 0 | 0 | 0 | 0 | 0 |
| catsize | 1 | 1 | 0 | 1 | 1 |
| class_type | 1 | 1 | 4 | 1 | 1 |

To the model, an animal is a list of sixteen small numbers. The bass, for example, is `0, 0, 1, 0, 0, 1, 1, 1, 1, 0, 0, 1, 0, 1, 0, 0`, and its answer is 4.

### The seven classes

The file holds only the class numbers 1 to 7. The names of the classes are not in the file. They come from the description of the dataset, and they fit the animals that carry each number.

| class_type | Name | Animals | Examples |
| --- | --- | --- | --- |
| 1 | Mammal | 41 | aardvark, bear, dolphin |
| 2 | Bird | 20 | chicken, crow, duck |
| 3 | Reptile | 5 | pitviper, tortoise, tuatara |
| 4 | Fish | 13 | bass, carp, catfish |
| 5 | Amphibian | 4 | frog, newt, toad |
| 6 | Bug | 8 | flea, gnat, honeybee |
| 7 | Invertebrate | 10 | clam, crab, octopus |

The classes are very uneven in size: there are 41 mammals and only 4 amphibians. This affects how the data is split and how far the score can be trusted, both explained below.

### Dropping the name, and naming x and y

```python
animal_names = dataset['animal_name'].tolist()
dataset = dataset.drop('animal_name', axis=1)

X = dataset.loc[:, dataset.columns != 'class_type']
Y = dataset['class_type']
```

- `tolist()` copies the name column into a plain Python list, to keep it for later.
- `drop('animal_name', axis=1)` returns the table without that column. `axis=1` means "a column"; `axis=0` would mean "a row".
- `loc[:, condition]` picks all rows (the `:`) and only the columns where the condition is true, which here is every column except `class_type`.

In the terms of the supervised learning post, `X` is the input x (the 16 feature columns) and `Y` is the target y (the `class_type` column, the thing to predict). The model's job is to find a function that maps x to y.

The name is dropped because a feature has to be something that carries over to an animal the model has never seen, and a name does not. In this table the name is very nearly a primary key: there are 100 distinct names over 101 rows. A model given the names could only learn facts such as "aardvark is 1". That is a lookup table, and a lookup table gives no answer for a name it does not contain.

> **A mismatch in the dataset's description.** The dataset's own description says "16 features" and then lists 17 names, because it counts `animal_name` in the list. The count is right and the list is one too long: the features are `hair` to `catsize`.

## Splitting the data: 70 to train on, 31 to test

A model is judged on samples it has not seen. A high score on the samples it learned from could mean only that it memorised their answers. So the table is cut in two: the **training set**, which the model learns from, and the **test set**, which is kept aside and used only to measure the model. Both are introduced in [From data to a model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/07-from-data-to-a-model/).

```python
from sklearn.model_selection import train_test_split

(X_train, X_test, Y_train, Y_test) = train_test_split(
    X, Y, stratify=Y, test_size=0.3)
```

`train_test_split` shuffles the rows at random and cuts them into two parts, keeping each row's features and its answer together. It returns four pieces: the training features, the test features, the training answers and the test answers.

`test_size=0.3` asks for 30 percent of the rows in the test set. 30 percent of 101 is 30.3, and a test set must hold a whole number of rows, so the library rounds the size of the test set up:

$$
\begin{aligned}
\text{test} &= \lceil 0.3 \times 101 \rceil = \lceil 30.3 \rceil = 31 \\
\text{train} &= 101 - 31 = 70
\end{aligned}
$$

The brackets with a bar only at the top, as in $\lceil 30.3 \rceil$, mean "round up to the next whole number".

### What stratify does

A plain random cut of 101 rows could easily put all four amphibians in the training set. The test set would then contain no amphibians, and the model would never be tested on them. The cut could also put all four in the test set, and the model would be tested on a class it never saw in training.

`stratify=Y` prevents this. A **stratified split** keeps the mix of classes the same in both parts as in the whole table. Each class is cut 70 to 30 on its own, as nearly as whole animals allow.

| Class | All | Train | Test |
| --- | --- | --- | --- |
| 1 Mammal | 41 | 28 | 13 |
| 2 Bird | 20 | 14 | 6 |
| 3 Reptile | 5 | 3 | 2 |
| 4 Fish | 13 | 9 | 4 |
| 5 Amphibian | 4 | 3 | 1 |
| 6 Bug | 8 | 6 | 2 |
| 7 Invertebrate | 10 | 7 | 3 |
| Total | 101 | 70 | 31 |

Every class is in both parts.

### The split is random, so results change between runs

The call above passes no seed (the starting number for the random number generator), so every run shuffles the animals differently. The model then learns from a different 70 animals each time, and the tree, the score and the table of mistakes all come out a little different. The results below come from one particular run, so if you run the same code, your numbers will not match exactly.

To get the same split every time, fix the seed with the `random_state` argument. Any whole number will do, as long as it stays the same from run to run.

```python
(X_train, X_test, Y_train, Y_test) = train_test_split(
    X, Y, stratify=Y, test_size=0.3, random_state=42)
```

The tree also has some randomness of its own: when two questions separate the animals equally well, the one it picks can differ between runs. For a fully repeatable result, give the model the same argument: `DecisionTreeClassifier(random_state=42)`. Fix both seeds whenever you need to reproduce a result exactly or compare two models on the same split.

This is the same reason a test that uses random data fixes its seed: a result that cannot be repeated cannot be debugged.

## Fit and predict

```python
from sklearn.tree import DecisionTreeClassifier

model = DecisionTreeClassifier()
model.fit(X_train, Y_train)
Y_predict = model.predict(X_test)
```

These three lines create the model, train it and use it. Line by line:

1. `DecisionTreeClassifier()` creates an empty model with every setting left at its default. It has learned nothing yet. A **decision tree** is a model that asks a chain of yes or no questions about the features ("does it give milk?") and follows the answers to a class.
2. `fit(X_train, Y_train)` means "learn from these examples". The tree looks at the 70 training animals with their answers and works out which questions separate the classes. This is the **training**.
3. `predict(X_test)` means "give me your answer for these rows". The model is given the features of the 31 test animals, without their answers, and it returns 31 class numbers. Predicting does not change the model.

Every model in scikit-learn, for classification or for regression, is used through the same two calls, `fit` and `predict`. In Java terms they all implement one interface, so changing to another model means changing one line. The first of the things to try, at the end, does exactly that.

### The learned tree as Java code

Training produced, in effect, a set of nested if / else statements that nobody typed. Here is the tree from this run, written as Java:

```java
static String classify(Animal a) {
    if (a.milk) {
        return "Mammal";
    } else if (a.feathers) {
        return "Bird";
    } else if (a.fins) {
        return "Fish";
    } else if (a.backbone) {
        if (a.aquatic) {
            return "Amphibian";
        } else {
            return "Reptile";
        }
    } else {
        // No backbone: three more
        // questions, on legs, predator
        // and airborne, tell a Bug
        // from an Invertebrate.
        return noBackbone(a);
    }
}
```

In [Rules, or learning from examples](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/02-rules-or-learning/), the choice was between writing rules like these by hand and learning them from examples. These rules were learned. Nobody told the model that giving milk is what makes a mammal; it found that question in the 70 training rows.

The learned rules are an estimate based on the examples the tree happened to get. A different 70 animals can give a different set of questions, and nothing guarantees that the rules are right for an animal outside the table. So after training, the next step is to measure the model on animals it has not seen.

## Reading the tree

scikit-learn can draw the trained tree. The notebook's code for that is shown below, under "What is wrong in the notebook". The figure redraws the top of the tree.

```figure
tree
The top of the tree learned from the 70 training animals. The number in each box is how many training animals reach it. A box with a coloured border is an answer.
```

How to read it:

- Start at the top box, called the **root**. All 70 training animals start there.
- Each box asks one question about one feature. Follow "yes" or "no" to the next box.
- A box with no question is a **leaf**, which is an answer. An animal that lands there is given that class.
- The number in a box is how many training animals reach it. The numbers add up: the 70 animals at the root are 28 that give milk and 42 that do not.

Take the bass from the table above. It does not give milk, it has no feathers, and it has fins, so the tree answers Fish after three questions. The other thirteen features are never looked at.

The whole tree has 8 questions and 9 leaves. The part not drawn handles the 13 training animals without a backbone. An animal with 5 legs or fewer is an Invertebrate. Among animals with 6 or 8 legs, one that does not hunt is a Bug, a hunter that does not fly is an Invertebrate, and a hunter that flies is a Bug.

The tree shows three things:

1. Every leaf holds training animals of a single class. Such a leaf is called **pure**. The tree kept asking questions until it had separated the 70 training animals perfectly. Whether that carries over to new animals is a separate matter, and the test set is there to measure it.
2. Some questions separate one whole class from the rest. All 28 training mammals, and nothing else, give milk. All 14 birds, and nothing else, have feathers. The classes that a single question can separate are split off first.
3. The tree uses the same kind of question for the yes or no features and for the count feature, `legs`. In the library's own drawing, the root question is written `milk <= 0.5`, which means "milk is at most 0.5". For a feature that is only 0 or 1, that is the same as "milk is 0", that is, "does not give milk". For `legs` the same form of question gives `legs <= 5.5`, a real cut-off on a count.

> **How the figure differs from the library's drawing.** In the library's drawing, each question has the form "feature at most some value", the "true" branch goes to the left, and each box also shows a number called `gini`, which measures how mixed the classes in the box are (0 means all one class). The figure above writes each question the other way round, in plain words, and leaves out `gini`.

How the tree chooses its questions, and how `gini` is used to choose them, comes later in the course with decision trees.

## Measuring the model

### Accuracy

```python
from sklearn.metrics import accuracy_score

acc = accuracy_score(Y_test, Y_predict)
print(acc * 100, "%")
```

```text
96.7741935483871 %
```

**Accuracy** is the share of predictions that are right. `accuracy_score` compares the 31 true classes with the 31 predicted ones and returns that share as a number from 0 to 1, which the code multiplies by 100 to print a percentage. The long decimal is 30 divided by 31:

$$
\begin{aligned}
\text{accuracy} &= \frac{\text{right answers}}{\text{all answers}} \\
&= \frac{30}{31} = 0.9677\ldots \\
&= 96.77 \text{ percent}
\end{aligned}
$$

The tree got 30 of the 31 test animals right and one wrong. In the terms of the first post of the week, this is the performance measure P, for the task T of classifying animals, after the experience E of 70 examples.

### The confusion matrix

Accuracy counts the wrong answers but does not say which class was mistaken for which. The **confusion matrix** does. It is a table that counts, for each true class, how many animals were predicted as each class.

```python
from sklearn.metrics import confusion_matrix

conf_matrix = confusion_matrix(Y_test, Y_predict)
print(conf_matrix)
```

```text
[[13  0  0  0  0  0  0]
 [ 0  6  0  0  0  0  0]
 [ 0  0  1  0  1  0  0]
 [ 0  0  0  4  0  0  0]
 [ 0  0  0  0  1  0  0]
 [ 0  0  0  0  0  2  0]
 [ 0  0  0  0  0  0  3]]
```

Here is the same output with headings added. Each row is a true class and each column is a predicted class, both in number order from 1 to 7.

| True class | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 Mammal | 13 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2 Bird | 0 | 6 | 0 | 0 | 0 | 0 | 0 |
| 3 Reptile | 0 | 0 | 1 | 0 | **1** | 0 | 0 |
| 4 Fish | 0 | 0 | 0 | 4 | 0 | 0 | 0 |
| 5 Amphibian | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| 6 Bug | 0 | 0 | 0 | 0 | 0 | 2 | 0 |
| 7 Invertebrate | 0 | 0 | 0 | 0 | 0 | 0 | 3 |

How to read it:

- The diagonal, from top left to bottom right, holds the right answers. Row 1, column 1 is 13: thirteen animals that are mammals and were predicted to be mammals. The diagonal adds up to 13 + 6 + 1 + 4 + 1 + 2 + 3 = 30, the number of right answers in the accuracy fraction.
- Every number off the diagonal is a mistake, and its position says what kind of mistake. The bold 1 is in row 3, column 5: one animal that is truly a Reptile was predicted to be an Amphibian.
- Each row adds up to the number of animals of that class in the test set: 13, 6, 2, 4, 1, 2, 3. These are the test column of the stratified split above, and they total 31.

In database terms, the confusion matrix is a count grouped by the pair (true class, predicted class).

### The one mistake

The one mistake was a reptile predicted to be an amphibian, and the tree shows why it happened. In the figure, reptiles and amphibians are told apart by a single question. For an animal that has a backbone but no milk, feathers or fins, the tree asks whether it lives in water. The three training reptiles all lived on land and the three training amphibians all lived in water, so "lives in water" was a perfect rule for the 70 animals the tree saw.

The rule is wrong for some animals outside the training set. In the file exactly one reptile lives in water: the sea snake. It was not among the three training reptiles, because they all went down the "no" branch. So it must have been in the test set, where the tree's rule sends it to Amphibian. The animal that was misjudged was therefore almost certainly the sea snake. This is worked out from the data and the tree; the code never prints which animal it was. The second of the things to try, below, prints it.

The mistake shows what the test set is for. The tree made no mistakes at all on its training animals, and the rule it learned was still wrong for a kind of animal its training data did not contain. How well a model does on data it has not seen is called **generalization** (see [From data to a model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/07-from-data-to-a-model/)), and the test set is how it is measured.

### How far to trust 96.77 percent

The score of 96.77 percent is much less precise than its decimals suggest. With 31 test animals, each animal is worth 1 / 31 of the score, about 3.2 percentage points, so the only possible scores near the top are 100, 96.77, 93.55 and so on. One more mistake would turn it into a 93.55 percent model. Also, the Amphibian class was tested on a single animal, and Reptile and Bug on two each, so the test says almost nothing about how well the model handles those classes. A different random split would give a different test set, and a different score. The fair reading of the score is that the tree gets nearly all the animals right on this small table, and nothing more precise than that.

## What is wrong in the notebook

The notebook that comes with the lab draws the tree with the code below, shortened but with the same behaviour:

```python
class_int = dataset['class_type'].unique().tolist()

class_names = ['Mammal', 'Fish', 'Bird', 'Invertebrate',
               'Bug', 'Amphibian', 'Reptile']

dictionary = dict(zip(class_names, class_int))

import graphviz
from sklearn.tree import export_graphviz

feature_names = list(dataset.columns.values)[:-1]

dot_data = export_graphviz(model, out_file=None,
                           filled=True, rounded=True,
                           feature_names=feature_names,
                           class_names=class_names,
                           proportion=False, precision=2,
                           special_characters=True)

graph = graphviz.Source(dot_data)
graph
```

`export_graphviz` writes the tree out as a description of a drawing (boxes and arrows), and `graphviz`, a separate drawing library, turns that description into a picture. The picture has the right shape and the right numbers, but six of its seven class labels are wrong.

### The symptom

The leaf that holds the 14 animals with feathers is labelled "Fish". The leaf that holds the 9 animals with fins is labelled "Invertebrate". Reading the questions on the path down to a leaf shows the problem: an animal with feathers is not a fish.

### The cause

`unique()` returns the distinct values of a column in the order they first appear in the file. The first rows are aardvark (1), antelope (1), bass (4), and so on, so `class_int` comes out as 1, 4, 2, 7, 6, 5, 3. The list of names was written to line up with that order: Mammal for 1, Fish for 4, Bird for 2. `zip` pairs the two lists item by item, and `dict` turns the pairs into a lookup table, so `dictionary` is correct.

The lookup table `dictionary` is never used, though. The drawing is given the plain list `class_names`, and the library matches names to classes by position. The model keeps its classes in sorted order (1, 2, 3, 4, 5, 6, 7), and the library gives the first name to the first of those, the second name to the second, and so on.

So the names are written in file order but read in sorted order:

| Position | Real class | Label printed |
| --- | --- | --- |
| 1st | 1 Mammal | Mammal (right, by luck) |
| 2nd | 2 Bird | Fish |
| 3rd | 3 Reptile | Bird |
| 4th | 4 Fish | Invertebrate |
| 5th | 5 Amphibian | Bug |
| 6th | 6 Bug | Amphibian |
| 7th | 7 Invertebrate | Reptile |

Only Mammal is right, because class 1 happens to come first in both orders. Nothing in the code fails and every label is a real class name, so nothing on the screen warns that the labels are wrong.

### Why the score is still right

The accuracy and the confusion matrix never use a name. They compare class numbers with class numbers: `Y_test` against `Y_predict`. The model itself was trained on numbers too. The names exist only in the drawing, so only the drawing is wrong, and the score of 96.77 percent stands.

### The fix

Write the names in sorted order of the class number:

```python
class_names = ['Mammal', 'Bird', 'Reptile', 'Fish',
               'Amphibian', 'Bug', 'Invertebrate']
```

The tree figure above uses these names.

A wrong label on a picture gives no error and no warning, in this notebook or anywhere else. The only way to catch it is the way it was caught here: read the model and check that it makes sense. A decision tree can be read by a person, and that is a large part of why it is a good first model.

### Other problems in the notebook

- Three values are built and never used: `dictionary`, `class_int` (except to build the dictionary) and `animal_names`, which was saved "for later" and not used again. The unused dictionary matters most, because it held the correct pairing of names and numbers.
- The feature names are taken as "every column but the last". That works only because `class_type` happens to be the last column. `list(X.columns)` gives the same names without depending on the order of the columns.
- The frog is in the file twice, as two rows that differ only in `venomous`. A split can put one frog in the training set and the other in the test set. One test animal is then nearly identical to an animal whose answer the model has already learned. Duplicates across the two sets make a score look better than it is, so check for them in any real table.
- The notebook's comment says the split is 70 and 30 percent. That is approximate: as worked out above, the test set is 31 animals.

## Things to try

1. Try another model with the same steps. Pick another model from scikit-learn, run the same steps, and compare the two. Only the line that creates the model changes, along with its import. A good first choice is k-nearest neighbours, the instance-based learner from [From data to a model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/07-from-data-to-a-model/), which answers by finding the stored animals most like the new one.

   ```python
   from sklearn.neighbors import KNeighborsClassifier

   model = KNeighborsClassifier()
   ```

   Use the same split for both models by fixing `random_state`; otherwise the two models are tested on different animals. With only 31 test animals, a difference of one answer between two models is no evidence that either is better.

2. Print the name of the animal that was missed, using the saved list `animal_names`. The test rows keep their row numbers from the original table, and those numbers index directly into the list.

   ```python
   rows = zip(X_test.index, Y_test, Y_predict)
   for i, truth, guess in rows:
       if truth != guess:
           print(animal_names[i], truth, guess)
   ```

   Without a fixed seed your split will be different, so you may see another animal, several animals, or none.

3. Measure how much the score varies. Run the split, the fit and the scoring for each `random_state` from 0 to 19, and write down the twenty accuracies. Their spread shows how much a single figure such as 96.77 percent can be trusted.

4. Print the tree as text. This needs no drawing library and no list of class names, so there are no labels to get wrong:

   ```python
   from sklearn.tree import export_text

   print(export_text(model, feature_names=feature_names))
   ```

5. Limit the tree. Create it as `DecisionTreeClassifier(max_depth=3)`, which allows at most three questions in a row. Find which classes it can no longer tell apart, and look at what happens to the confusion matrix.

## What to remember

- A complete project has six steps: load the table, separate the features x from the target y, split the rows, fit, predict and measure. Here that took about twenty lines of Python.
- A column that only identifies a row, such as a name, is not a feature. Drop it before training.
- Split the data before training, and judge the model only on the test set. When some classes are small, use a stratified split so that every class is in both parts.
- A random split gives different results on every run. Fix `random_state` when you need to reproduce a result or compare two models.
- `fit` learns from the training rows and `predict` gives answers for new rows. For a decision tree, what `fit` produces is a set of if / else rules that a person can read.
- Accuracy is the number of right answers divided by the number of all answers. The confusion matrix shows which class was taken for which: rows are the true classes, columns are the predicted classes, and the diagonal holds the right answers.
- A score measured on 31 samples is only a rough figure.
- Read the model to check that it makes sense. The wrong labels on the tree gave no error; they were noticed because a leaf of animals with feathers was labelled Fish.

## Check yourself

1. The test set has 31 animals. What accuracy would two mistakes give?
2. In the confusion matrix, what would a 2 in row 6, column 7 mean?
3. Why does the Mammal label come out right in the notebook's picture when six others do not?
4. Without `stratify`, what could happen to the amphibians?
5. A tree scores 100 percent on its own training animals. What does that tell you about new animals?

> **Answers.**
> 1. 29 / 31, which is 93.55 percent.
> 2. Two animals that are truly Bugs (class 6) were predicted to be Invertebrates (class 7).
> 3. Class 1 is first in sorted order, and it is also the first class to appear in the file, so the first name in the list is right in both orders.
> 4. All four could land in the training set, so that the test set has no amphibians to check. Or all four could land in the test set, so that the model is tested on a class it never saw in training.
> 5. Very little. This tree was perfect on its 70 training animals and still missed one of 31 new ones. Only the test set measures how the model does on new animals.

## Figures

```html figure=tree
<svg viewBox="0 0 360 336" role="img" aria-label="The top of the learned decision tree. Gives milk? Yes: Mammal, 28 animals. No: has feathers? Yes: Bird, 14. No: has fins? Yes: Fish, 9. No: has a backbone? Yes: lives in water? Yes: Amphibian, 3. No: Reptile, 3. No backbone: 13 animals, split by three more questions into Bug and Invertebrate.">
  <defs>
    <marker id="tree-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <!-- Row 1: the root question, and the leaf it peels off -->
  <rect class="fig-box" x="10" y="8" width="150" height="40" rx="4"/>
  <text class="fig-text" x="85" y="25" text-anchor="middle">gives milk?</text>
  <text class="fig-note" x="85" y="40" text-anchor="middle">70 animals</text>
  <path class="fig-line" d="M160 28 H228" marker-end="url(#tree-arrow)"/>
  <text class="fig-note" x="194" y="22" text-anchor="middle">yes</text>
  <rect class="fig-box fig-focus" x="230" y="8" width="120" height="40" rx="4"/>
  <text class="fig-text" x="290" y="25" text-anchor="middle">Mammal</text>
  <text class="fig-note" x="290" y="40" text-anchor="middle">28</text>
  <path class="fig-line" d="M85 48 V68" marker-end="url(#tree-arrow)"/>
  <text class="fig-note" x="93" y="62">no</text>
  <!-- Row 2 -->
  <rect class="fig-box" x="10" y="70" width="150" height="40" rx="4"/>
  <text class="fig-text" x="85" y="87" text-anchor="middle">has feathers?</text>
  <text class="fig-note" x="85" y="102" text-anchor="middle">42</text>
  <path class="fig-line" d="M160 90 H228" marker-end="url(#tree-arrow)"/>
  <text class="fig-note" x="194" y="84" text-anchor="middle">yes</text>
  <rect class="fig-box fig-focus" x="230" y="70" width="120" height="40" rx="4"/>
  <text class="fig-text" x="290" y="87" text-anchor="middle">Bird</text>
  <text class="fig-note" x="290" y="102" text-anchor="middle">14</text>
  <path class="fig-line" d="M85 110 V130" marker-end="url(#tree-arrow)"/>
  <text class="fig-note" x="93" y="124">no</text>
  <!-- Row 3 -->
  <rect class="fig-box" x="10" y="132" width="150" height="40" rx="4"/>
  <text class="fig-text" x="85" y="149" text-anchor="middle">has fins?</text>
  <text class="fig-note" x="85" y="164" text-anchor="middle">28</text>
  <path class="fig-line" d="M160 152 H228" marker-end="url(#tree-arrow)"/>
  <text class="fig-note" x="194" y="146" text-anchor="middle">yes</text>
  <rect class="fig-box fig-focus" x="230" y="132" width="120" height="40" rx="4"/>
  <text class="fig-text" x="290" y="149" text-anchor="middle">Fish</text>
  <text class="fig-note" x="290" y="164" text-anchor="middle">9</text>
  <path class="fig-line" d="M85 172 V192" marker-end="url(#tree-arrow)"/>
  <text class="fig-note" x="93" y="186">no</text>
  <!-- Row 4: backbone, whose "yes" side asks one more question -->
  <rect class="fig-box" x="10" y="194" width="150" height="40" rx="4"/>
  <text class="fig-text" x="85" y="211" text-anchor="middle">has a backbone?</text>
  <text class="fig-note" x="85" y="226" text-anchor="middle">19</text>
  <path class="fig-line" d="M160 214 H228" marker-end="url(#tree-arrow)"/>
  <text class="fig-note" x="194" y="208" text-anchor="middle">yes</text>
  <rect class="fig-box" x="230" y="194" width="120" height="40" rx="4"/>
  <text class="fig-text" x="290" y="211" text-anchor="middle">lives in water?</text>
  <text class="fig-note" x="290" y="226" text-anchor="middle">6</text>
  <path class="fig-line" d="M85 234 V254" marker-end="url(#tree-arrow)"/>
  <text class="fig-note" x="93" y="248">no</text>
  <!-- Row 5: the two leaves under "lives in water?", and the part not drawn -->
  <path class="fig-line" d="M262 234 L222 254" marker-end="url(#tree-arrow)"/>
  <text class="fig-note" x="218" y="244" text-anchor="middle">yes</text>
  <path class="fig-line" d="M306 234 V254" marker-end="url(#tree-arrow)"/>
  <text class="fig-note" x="314" y="248">no</text>
  <rect class="fig-box fig-focus" x="170" y="256" width="86" height="40" rx="4"/>
  <text class="fig-text" x="213" y="273" text-anchor="middle">Amphibian</text>
  <text class="fig-note" x="213" y="288" text-anchor="middle">3</text>
  <rect class="fig-box fig-focus" x="264" y="256" width="86" height="40" rx="4"/>
  <text class="fig-text" x="307" y="273" text-anchor="middle">Reptile</text>
  <text class="fig-note" x="307" y="288" text-anchor="middle">3</text>
  <rect class="fig-box" x="10" y="256" width="150" height="40" rx="4"/>
  <text class="fig-text" x="85" y="273" text-anchor="middle">no backbone</text>
  <text class="fig-note" x="85" y="288" text-anchor="middle">13</text>
  <text class="fig-note" x="10" y="316">3 more questions (legs, predator,</text>
  <text class="fig-note" x="10" y="330">flies): 6 Bug, 7 Invertebrate</text>
</svg>
```
