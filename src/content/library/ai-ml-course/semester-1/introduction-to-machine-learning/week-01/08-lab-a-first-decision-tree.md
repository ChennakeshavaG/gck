---
title: "[Draft] Lab: a first model, start to finish"
date: 2026-10-24
description: "One whole machine learning project in about twenty lines of Python: 101 zoo animals, a decision tree, a score, and a bug in the picture of the tree."
---

Everything so far has been ideas. This post runs them once, for real, on a problem small enough to check by hand.

The problem: given a few simple facts about an animal (does it have feathers, does it give milk, how many legs), say which group it belongs to: mammal, bird, fish and so on. The data is a table of 101 zoo animals. The whole project is about twenty lines of Python, and by the end there is a trained model, a picture of what it learned, and a number for how good it is.

## Where this sits

Three earlier posts meet here.

- It is [supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-supervised-learning/): every animal in the table comes with the right answer, and the model learns from those answers.
- It is **classification**: the answer is one of a fixed set of groups, not a number on a scale. With seven groups it is **multi-class** classification (more than two classes). Both terms are from the same post.
- It follows the workflow of [From data to a model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/07-from-data-to-a-model/), one step after another, in a shortened form: there is no choosing between models here and no search for better settings.

The steps, and the heading that covers each:

| Step | What happens | Here |
| --- | --- | --- |
| 1 | Understand the data and the problem | The data |
| 2 | Prepare the data | The data, Split |
| 3 | Build the model | Fit and predict |
| 4 | Look at the model | Reading the tree |
| 5 | Measure it | How good is it |

The tools are the two that the field uses every day, which is why the code here is Python and not Java:

- **pandas**: a library for tables of data. Its table type is called a **DataFrame**: think of a result set held in memory, with named columns.
- **scikit-learn** (imported as `sklearn`): the standard Python library of ready-made machine learning models.

## The data

```python
import pandas as pd

dataset = pd.read_csv('zoo.csv')
dataset.shape
```

```text
(101, 18)
```

`read_csv` reads a comma separated file into a table, taking the first line as the column names. `shape` is the size of the table as (rows, columns): 101 rows and 18 columns.

A reminder from [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/): a row is a **sample** (one example) and a column is a **feature** (one fact about each example). Here a sample is one animal. The 18 columns are of three kinds:

| Columns | How many | What they are |
| --- | --- | --- |
| `animal_name` | 1 | The name. It identifies the row and is not a trait |
| `hair` to `catsize` | 16 | The features. 15 are yes or no (1 or 0); `legs` is a count |
| `class_type` | 1 | The answer: a whole number from 1 to 7 |

The 16 features, in file order: `hair`, `feathers`, `eggs`, `milk`, `airborne`, `aquatic`, `predator`, `toothed`, `backbone`, `breathes`, `venomous`, `fins`, `legs`, `tail`, `domestic`, `catsize`. Most say what they mean. `airborne` is "can fly", `aquatic` is "lives in water", and `catsize` is "about the size of a cat or larger". There are no blank values anywhere in the file.

`dataset.head()` shows the first five rows. Eighteen columns do not fit on a phone, so the table below is turned on its side: ==each column here is one row of the file==, one animal.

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

So an animal, as far as the model is concerned, is sixteen small numbers. The bass is `0, 0, 1, 0, 0, 1, 1, 1, 1, 0, 0, 1, 0, 1, 0, 0` and its answer is 4.

### The seven classes

The file holds only the numbers 1 to 7. The names are not in it; they come from the description of the dataset, and they match the animals that carry each number.

| class_type | Name | Animals | Examples |
| --- | --- | --- | --- |
| 1 | Mammal | 41 | aardvark, bear, dolphin |
| 2 | Bird | 20 | chicken, crow, duck |
| 3 | Reptile | 5 | pitviper, tortoise, tuatara |
| 4 | Fish | 13 | bass, carp, catfish |
| 5 | Amphibian | 4 | frog, newt, toad |
| 6 | Bug | 8 | flea, gnat, honeybee |
| 7 | Invertebrate | 10 | clam, crab, octopus |

The classes are very uneven: 41 mammals against 4 amphibians. That matters twice below, in the split and in how far the score can be trusted.

### Dropping the name, and naming x and y

```python
animal_names = dataset['animal_name'].tolist()
dataset = dataset.drop('animal_name', axis=1)

X = dataset.loc[:, dataset.columns != 'class_type']
Y = dataset['class_type']
```

- `tolist()` copies the name column into a plain Python list, to keep it for later.
- `drop('animal_name', axis=1)` returns the table without that column. `axis=1` means "a column"; `axis=0` would mean "a row".
- `loc[:, condition]` picks all rows (the `:`) and only the columns where the condition is true: every column except `class_type`.

In the words of the supervised learning post, `X` is the **input x** (the 16 feature columns) and `Y` is the **target y** (the `class_type` column, the thing to predict). The model's job is to find a function from x to y.

Why drop the name? A feature has to be something that carries over to an animal the model has never met. A name does not. In this table a name is very nearly a primary key: 100 distinct names over 101 rows. A model given the key can only learn "aardvark is 1", which is a lookup table, and a lookup table has nothing to say about a new key.

> **A small trap in the wording.** The dataset's own description says "16 features" and then lists 17 names, because it counts `animal_name` in the list. The count is right and the list is one too long: the features are `hair` to `catsize`.

## Split: 70 to learn from, 31 to be tested on

A model is judged on samples it has not seen. Otherwise a perfect score could only mean it memorised the answers. So the table is cut in two: the **training set**, which the model learns from, and the **test set**, which is kept aside as the exam. (Both are introduced in [From data to a model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/07-from-data-to-a-model/).)

```python
from sklearn.model_selection import train_test_split

(X_train, X_test, Y_train, Y_test) = train_test_split(
    X, Y, stratify=Y, test_size=0.3)
```

`train_test_split` shuffles the rows at random and cuts them into two parts, keeping each row's features and its answer together. It hands back four pieces: training features, test features, training answers, test answers.

`test_size=0.3` asks for 30 percent of the rows in the test set. 30 percent of 101 is 30.3, and a third of an animal cannot be tested, so the library rounds the test set up:

$$
\begin{aligned}
\text{test} &= \lceil 0.3 \times 101 \rceil = \lceil 30.3 \rceil = 31 \\
\text{train} &= 101 - 31 = 70
\end{aligned}
$$

The brackets with feet only at the top mean "round up to the next whole number".

### What stratify buys

A plain random cut of 101 rows could easily put all four amphibians in the training set. Then the exam never asks about amphibians. Or it could put all four in the test set, and the model is examined on a class it never saw.

`stratify=Y` prevents this. A **stratified split** keeps the mix of classes the same in both parts as in the whole table: each class is cut 70 to 30 on its own, as nearly as whole animals allow.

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

Every class is in both parts. If you have ever load tested a service with traffic that had the same mix of request types as production, and not a random hour that happened to be all health checks, this is the same care.

### The split is random, so the numbers move

The call above passes no seed for the random shuffle. Every run therefore cuts the animals differently, the model learns from a different 70, and the tree, the score and the table of mistakes all come out a little different. ==The numbers in this post are from one particular run==: run the same code and yours will not match exactly.

To get the same split every time, fix the seed with `random_state`. Any whole number will do; what matters is that it stays the same. The tree has some randomness of its own (when two questions separate the animals equally well, the pick can differ between runs), so for a fully repeatable result the model takes the same argument: `DecisionTreeClassifier(random_state=42)`.

```python
(X_train, X_test, Y_train, Y_test) = train_test_split(
    X, Y, stratify=Y, test_size=0.3, random_state=42)
```

It is the same reason a test that uses random data pins its seed: a result you cannot reproduce is one you cannot debug.

## Fit and predict: three lines

```python
from sklearn.tree import DecisionTreeClassifier

model = DecisionTreeClassifier()
model.fit(X_train, Y_train)
Y_predict = model.predict(X_test)
```

That is the whole of the machine learning. Line by line:

1. `DecisionTreeClassifier()` creates an empty model with every setting left at its default. It has learned nothing yet. A **decision tree** is a model that asks a chain of yes or no questions about the features ("does it give milk?") and follows the answers to a class.
2. `fit(X_train, Y_train)` means "learn from these examples". The tree looks at the 70 training animals with their answers and works out which questions separate the classes. This is the **training**.
3. `predict(X_test)` means "give me your answer for these rows". The model is handed the features of the 31 test animals and not their answers. It returns 31 class numbers. Predicting does not change the model.

Every classifier and regressor in scikit-learn is used through these same two calls, `fit` and `predict`. In Java terms they all implement one interface, so swapping the model is a change to one line. That is what makes the exercise at the end so cheap.

### Build, then run

For an engineer, the cleanest way to hold this: ==`fit` is the build and `predict` is the run==. The training data plays the part of the source, the fitted model is the artifact that the build produces, and predicting executes that artifact on new input.

And what the build produces here is something very familiar: a nested if / else that nobody typed. This is the tree that came out of this run, written as Java:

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

In [Rules, or learning from examples](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-rules-or-learning/) the choice was between writing such rules by hand and learning them. This is the learned version of exactly that kind of code. Nobody told the model that milk is what makes a mammal. It was given 70 rows and found that question itself.

Where the analogy stops: a compiler is exact, and its output does what the source says. `fit` is an estimate from the examples it happened to get. Seventy different animals can give a different set of questions, and nothing guarantees the result is right for an animal outside the table. That is why the next step after a build here is not "ship it" but "measure it".

## Reading the tree

scikit-learn can draw the trained tree (the notebook's code for it is in the section on what is wrong, below). The top of it, redrawn:

```figure
tree
The tree learned from the 70 training animals. Each question box shows how many training animals reach it. A box with an accent border is an answer.
```

How to read it:

- Start at the top box, the **root**. All 70 training animals start there.
- Each box asks one question about one feature. Follow "yes" or "no" to the next box.
- A box with no question is a **leaf**: an answer. An animal that lands there is given that class.
- The number in a box is how many training animals reach it. The numbers add up: 70 animals at the root are 28 that give milk and 42 that do not.

Follow the bass from the table above. Milk: no. Feathers: no. Fins: yes. Fish, in three questions, and the other thirteen features were never looked at.

The whole tree has 8 questions and 9 leaves. The part not drawn handles the 13 training animals without a backbone: 5 legs or fewer means Invertebrate; with 6 or 8 legs, an animal that does not hunt is a Bug, a hunter that does not fly is an Invertebrate, and a hunter that flies is a Bug.

Three things worth noticing:

1. **Every leaf is pure.** Each one holds training animals of a single class. The tree kept asking questions until it had separated the 70 training animals perfectly. Whether that carries over to new animals is a separate matter, and it is what the test set is for.
2. **One question peels off one whole class.** All 28 training mammals, and nothing else, give milk. All 14 birds, and nothing else, have feathers. Easy classes go first.
3. **The count feature needed no special handling.** In the library's own picture the root question is written `milk <= 0.5`. For a feature that is only 0 or 1, "at most 0.5" simply means "is 0", so it is a roundabout way of writing "does not give milk". For `legs` the same form gives `legs <= 5.5`, a real threshold on a count. One kind of question covers both kinds of feature.

> **Two differences from the library's picture.** There, each question is of the form "feature at most some value", the "true" branch goes left, and each box also carries a number called `gini`, which measures how mixed the classes in the box are: 0 means all one class. The figure above turns each question round into plain words and leaves `gini` out.

How the tree chooses its questions, and what `gini` has to do with it, belongs to a later post on decision trees. Here the tree is only read, not grown.

## How good is it

### Accuracy

```python
from sklearn.metrics import accuracy_score

acc = accuracy_score(Y_test, Y_predict)
print(acc * 100, "%")
```

```text
96.7741935483871 %
```

**Accuracy** is the share of predictions that are right. `accuracy_score` compares the 31 true classes with the 31 predicted ones and returns that share as a number from 0 to 1. The long decimal is nothing mysterious:

$$
\begin{aligned}
\text{accuracy} &= \frac{\text{right answers}}{\text{all answers}} \\
&= \frac{30}{31} = 0.9677\ldots \\
&= 96.77 \text{ percent}
\end{aligned}
$$

The tree got 30 of the 31 test animals right and one wrong. In the terms of the first post, this is the performance measure P, for the task T of classifying animals, after the experience E of 70 examples.

### The confusion matrix

Accuracy says one answer was wrong. It does not say which. The **confusion matrix** does: it is a table that counts, for each true class, how many animals were predicted as each class.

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

The same output with its headings. ==Each row is a true class; each column is a predicted class==, both in number order 1 to 7.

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

- **The diagonal is the right answers.** Row 1, column 1: 13 animals that are mammals and were called mammals. Add the diagonal and you get 13 + 6 + 1 + 4 + 1 + 2 + 3 = 30, the top of the accuracy fraction.
- **Anything off the diagonal is a mistake**, and its position says what kind. The bold 1 sits in row 3, column 5: one animal that is truly a Reptile was predicted to be an Amphibian.
- **Each row adds up to how many of that class were in the test set**: 13, 6, 2, 4, 1, 2, 3. These are the test column of the stratified split above, and they total 31.

It is a group-by on the pair (true class, predicted class), with a count. If accuracy is the overall error rate of a service, the confusion matrix is the breakdown by endpoint: it tells you where to look.

### The one mistake

A reptile was called an amphibian. The tree explains why. In the figure, reptiles and amphibians are told apart by a single question: among animals with a backbone and without milk, feathers or fins, does it live in water? The three training reptiles all lived on land and the three training amphibians all lived in water, so "water" was a perfect rule for the 70 animals the tree saw.

It is not a perfect rule for the world. In the file exactly one reptile lives in water: the sea snake. It was not among the three training reptiles (they all went down the "no" branch), so it must have been in the test set, and the tree's rule sends it to Amphibian. ==The misjudged animal was almost certainly the sea snake.== This is worked out from the data and the tree; the code never prints which animal it was (one of the things to try below does).

It is a small, complete picture of what the test set is for. The tree made no mistake at all on its training animals, and the rule it learned was still wrong for a case its training data did not contain. The gap between "right on what I saw" and "right on what comes next" is **generalization**, from the workflow post, and here it is one sea snake wide.

### How far to trust 96.77 percent

Not to the second decimal, and not really to the first digit either. Thirty-one animals is a short exam: each question is worth 1 / 31, about 3.2 points, so the only scores possible near the top are 100, 96.77, 93.55 and so on. One more slip and the model is a "93 percent model". On top of that, the Amphibian class was tested on a single animal and Reptile and Bug on two each, so for those classes the exam says almost nothing. And a different random split would give a different exam. Read the figure as "it gets nearly all of them right on this small table", and no finer.

## What is wrong in the notebook

The lab's notebook draws the tree like this (trimmed, with the same behaviour):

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

`export_graphviz` writes the tree out as a description of a drawing (boxes and arrows), and `graphviz`, a separate drawing library, turns that into a picture. The picture it produces has the right shape and the right numbers, and ==six of its seven class labels are wrong==.

### The symptom

The leaf that holds the 14 animals with feathers is labelled "Fish". The leaf that holds the 9 animals with fins is labelled "Invertebrate". Anyone who reads the questions on the way down can see something is off: feathers do not make a fish.

### The cause

`unique()` returns the distinct values of a column in the order they first appear in the file. The first rows are aardvark (1), antelope (1), bass (4), and so on, so `class_int` comes out as 1, 4, 2, 7, 6, 5, 3. The list of names was written to line up with that: Mammal for 1, Fish for 4, Bird for 2. Zipped together they make a correct lookup table.

But that lookup table, `dictionary`, is never used. What is passed to the drawing is the bare list `class_names`, and the library does not match names to class numbers by any lookup. It matches by position: the model keeps its classes in sorted order (1, 2, 3, 4, 5, 6, 7), and it takes the first name for the first of those, the second name for the second, and so on.

So the list is in file order, and it is read in sorted order:

| Position | Real class | Label printed |
| --- | --- | --- |
| 1st | 1 Mammal | Mammal (right, by luck) |
| 2nd | 2 Bird | Fish |
| 3rd | 3 Reptile | Bird |
| 4th | 4 Fish | Invertebrate |
| 5th | 5 Amphibian | Bug |
| 6th | 6 Bug | Amphibian |
| 7th | 7 Invertebrate | Reptile |

Only Mammal survives, because class 1 happens to be first in both orders. It is the bug you get from passing two parallel arrays that were sorted differently: nothing fails, every value is a valid name, and the output is quietly wrong.

### Why the score is untouched

The accuracy and the confusion matrix never see a name. They compare class numbers with class numbers: `Y_test` against `Y_predict`. The model itself was trained on numbers too. The names exist only in the drawing, so only the drawing is wrong. The 96.77 percent stands.

### The fix

Write the names in sorted order of the class number:

```python
class_names = ['Mammal', 'Bird', 'Reptile', 'Fish',
               'Amphibian', 'Bug', 'Invertebrate']
```

The figure in this post uses these names.

The lesson reaches past this notebook. A wrong label on a picture gives no error and no warning. The only check is the one that caught it here: read the model and ask whether it makes sense. A tree can be read, which is a large part of why it is the first model to meet.

### Smaller things that teach something

- **Three values are built and never used**: `dictionary`, `class_int` (beyond building the dictionary) and `animal_names`, which was saved "for later" with no later. The unused dictionary is the telling one: the correct pairing was sitting right there.
- **The feature names are taken as "every column but the last"**, which works only because `class_type` happens to be the last column. `list(X.columns)` says the same thing without leaning on the order.
- **The frog is in the file twice**, as two rows that differ only in `venomous`. A split can put one frog in training and the other in the test set, and then one exam question is very nearly one the model has already seen the answer to. Duplicates across the two sets make a score look better than it is. Worth checking for in any real table.
- **"30 percent" is 31 animals**, as worked out above. The notebook's comment says 70 and 30 percent; that is approximate.

## Things to try

1. **Another model, same steps.** Pick another model from scikit-learn, run the same steps, and compare the two. Only the line that creates the model changes (and its import). A natural first choice is k-nearest neighbours, the instance-based learner from [From data to a model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/07-from-data-to-a-model/): it answers by finding the stored animals most like the new one.

   ```python
   from sklearn.neighbors import KNeighborsClassifier

   model = KNeighborsClassifier()
   ```

   Keep the split the same for both models (fix `random_state`), or you are comparing two different exams. And remember how coarse the exam is: on 31 animals, a difference of one answer between two models is not evidence that either is better.

2. **Name the animal that was missed.** The saved list of names finally earns its keep. The test rows keep their original row numbers, which index straight into it.

   ```python
   rows = zip(X_test.index, Y_test, Y_predict)
   for i, truth, guess in rows:
       if truth != guess:
           print(animal_names[i], truth, guess)
   ```

   With an unfixed seed your split will differ, so you may see another animal, several, or none.

3. **See how much the score moves.** Run the split, fit and score for `random_state` 0 to 19 and write down the twenty accuracies. The spread you see is the honest width of "96.77 percent".

4. **Print the tree as text.** No drawing library needed, and no class names to get wrong:

   ```python
   from sklearn.tree import export_text

   print(export_text(model, feature_names=feature_names))
   ```

5. **Limit the tree.** Create it as `DecisionTreeClassifier(max_depth=3)`, which allows at most three questions in a row. Which classes can it no longer tell apart, and what happens to the confusion matrix?

## What to remember

- A whole project is: load the table, separate x from y, split, fit, predict, measure. Here that is about twenty lines.
- A column that only identifies a row is not a feature. Drop it.
- Split before training, and judge only on the test set. With small classes, stratify, so that every class is in both parts.
- A random split gives numbers that move from run to run. Fix `random_state` when you want to reproduce or compare.
- `fit` is the build, `predict` is the run, and for a decision tree the built thing is an if / else that can be read.
- Accuracy is right answers over all answers. The confusion matrix says which class was taken for which: rows are the truth, columns are the prediction, the diagonal is correct.
- A score from 31 samples is a rough figure.
- Read the model. The wrong labels on the tree gave no error; they were caught by a leaf of feathered animals called Fish.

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
> 4. All four could land in the training set, so the exam never asks about them, or all four in the test set, so the model is examined on a class it never saw.
> 5. Very little. This tree was perfect on its 70 training animals and still missed one of 31 new ones. Only the test set speaks about new animals.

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
