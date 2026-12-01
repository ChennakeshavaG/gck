# Lab: a basic model for machine learning (week 1)

Derived from `lab.ipynb` and `zoo.csv` in the week's sources folder. The notebook was read,
not run: scikit-learn is not installed on this machine, so every output below is the one
stored inside the notebook file. The facts about the data were counted from `zoo.csv`
directly.

## What the notebook is for

It walks through one complete, very small machine learning project from start to finish, in
five steps: load and look at the data, prepare it, build a model, draw the model, and measure
how good it is. The data is a table of 101 zoo animals described by simple traits, and the
task is to predict which of 7 animal groups each one belongs to (a classification task).
The model is a decision tree from the scikit-learn library. It ends with an exercise: repeat
the same steps with a different model and compare the two.

The notebook was last run in Google Colab (the stored outputs carry Colab markers). Its cell
run numbers go from 29 to 42, so it had been run more than once in the same session before it
was saved.

## The data: zoo.csv

- What it is: the "Zoo Animal Classification" dataset, which the notebook says was downloaded
  from Kaggle (https://www.kaggle.com/uciml/zoo-animal-classification). One row per animal.
- Size: 101 data rows plus one header row, 18 columns. No blank values anywhere.
- Line endings are Windows style (CRLF). pandas reads this without trouble.
- 100 distinct animal names: `frog` appears twice (rows 27 and 28 of the file). The two rows
  differ only in `venomous` (0 in one, 1 in the other).
- Target column (the thing to predict): `class_type`, a whole number from 1 to 7.

### Columns

All columns except `animal_name` are whole numbers. "Yes/no" means 1 for yes and 0 for no.

| # | Column | Type | Meaning | Values in the file |
|---|--------|------|---------|--------------------|
| 1 | animal_name | text | Name of the animal. An identifier, not a trait. | 100 distinct names |
| 2 | hair | yes/no | Has hair | 43 yes, 58 no |
| 3 | feathers | yes/no | Has feathers | 20 yes, 81 no |
| 4 | eggs | yes/no | Lays eggs | 59 yes, 42 no |
| 5 | milk | yes/no | Feeds its young with milk | 41 yes, 60 no |
| 6 | airborne | yes/no | Can fly | 24 yes, 77 no |
| 7 | aquatic | yes/no | Lives in water | 36 yes, 65 no |
| 8 | predator | yes/no | Hunts other animals | 56 yes, 45 no |
| 9 | toothed | yes/no | Has teeth | 61 yes, 40 no |
| 10 | backbone | yes/no | Has a backbone | 83 yes, 18 no |
| 11 | breathes | yes/no | Breathes air | 80 yes, 21 no |
| 12 | venomous | yes/no | Is venomous | 8 yes, 93 no |
| 13 | fins | yes/no | Has fins | 17 yes, 84 no |
| 14 | legs | count | Number of legs | 0 (23 rows), 2 (27), 4 (38), 5 (1), 6 (10), 8 (2) |
| 15 | tail | yes/no | Has a tail | 75 yes, 26 no |
| 16 | domestic | yes/no | Is kept by people | 13 yes, 88 no |
| 17 | catsize | yes/no | Is about the size of a cat or larger | 44 yes, 57 no |
| 18 | class_type | 1 to 7 | The animal group. This is the target. | see below |

The meanings of the yes/no columns are read from the column names; the notebook does not
define them. `catsize` in particular is the usual reading of this dataset, not something the
notebook states.

### The target and its classes

The file holds only the numbers 1 to 7. The class names are not in the file. The pairing
below is worked out from which animals carry each number, and it agrees with the seven names
the notebook lists.

| class_type | Name | Rows | Examples from the file |
|-----------|------|------|------------------------|
| 1 | Mammal | 41 | aardvark, antelope, bear, dolphin, elephant |
| 2 | Bird | 20 | chicken, crow, dove, duck, flamingo |
| 3 | Reptile | 5 | pitviper, seasnake, slowworm, tortoise, tuatara |
| 4 | Fish | 13 | bass, carp, catfish, chub, dogfish |
| 5 | Amphibian | 4 | frog, frog, newt, toad |
| 6 | Bug | 8 | flea, gnat, honeybee, housefly, ladybird |
| 7 | Invertebrate | 10 | clam, crab, crayfish, lobster, octopus |

Total 101. The classes are very uneven in size: 41 mammals against 4 amphibians.

### First five rows

| animal_name | hair | feathers | eggs | milk | airborne | aquatic | predator | toothed | backbone | breathes | venomous | fins | legs | tail | domestic | catsize | class_type |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| aardvark | 1 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 | 1 | 0 | 0 | 4 | 0 | 0 | 1 | 1 |
| antelope | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 0 | 0 | 4 | 1 | 0 | 1 | 1 |
| bass | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 4 |
| bear | 1 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 | 1 | 0 | 0 | 4 | 0 | 0 | 1 | 1 |
| boar | 1 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 | 1 | 0 | 0 | 4 | 1 | 0 | 1 | 1 |

## The cells, in order

22 cells: 8 markdown, 14 code. Markdown cells are shown inside a `text` block so that their
own headings do not mix with the headings of this file; the words, spelling mistakes
included, are exactly as in the notebook.

### Cell 1 (markdown)

```text
# A Basic Model for Machine Learning

## This exercise gives a brief overview of creating and using a machine learning model

The basic model has the follwoing steps:
    1. Import and understand the data that you are going to work with. Understand the problem at hand.
    2. Prepare the data for building the model.
    3. Create and build the machine learning model.
    4. Visualize the results
    5. Measure the performance of the model.
    
```

The title and the plan: the five steps every later cell belongs to.

### Cell 2 (markdown)

```text
### Step 1: Import and understand the data. Understand the problem.
```

Heading for step 1.

### Cell 3 (code)

```python
# Import appropriate machine learning library. This example uses Decision Tree Model.

from sklearn.tree import DecisionTreeClassifier

# Import pandas library

import pandas as pd
```

No output.

Loads the two tools the lab needs. Nothing is computed yet.

- `sklearn` (scikit-learn): the standard Python library of ready-made machine learning models.
- `DecisionTreeClassifier`: a model that learns a chain of yes/no questions about the
  features ("does it give milk?") and follows them to a class.
- `pandas` (as `pd`): a library for working with tables of data. Its table type is called a
  DataFrame.

### Cell 4 (code)

```python
# Import the dataset ( Zoo dataset downloaded from Kaggle)

dataset = pd.read_csv('zoo.csv')

# check the size of the dataset

dataset.shape
```

Stored output:

```text
(101, 18)
```

Reads the file into a table called `dataset` and asks for its size. The answer means 101 rows
(animals) and 18 columns.

- `pd.read_csv`: reads a comma separated file into a table, using the first line as column names.
- `.shape`: the size of a table, as (rows, columns).

### Cell 5 (markdown)

```text
The Zoo dataset (https://www.kaggle.com/uciml/zoo-animal-classification)

This dataset consists of 101 animals from a zoo.

There are 16 features or attributes with various traits to describe the animals: animal_name, hair, feathers, eggs, milk, airborne, aquatic, predator, toothed, backbone,     breathes, venomous, fins, legs, tail, domestic, catsize.

The 7 Class Types are: Mammal, Bird, Reptile, Fish, Amphibian, Bug and Invertebrate

The purpose for this dataset is to be able to predict the classification of the animals, based upon the variables.
```

Describes the data and states the problem: predict the animal group from the traits. A
"feature" (also "attribute" or "variable") is one input column the model may use. Note that
the list after "16 features" holds 17 names, because it includes `animal_name`, which is not
a feature (see the closing section). The seven class names are given here in number order,
1 to 7.

### Cell 6 (code)

```python
# view first few rows of the dataset

dataset.head()

```

Stored output: a table of the first five rows and all 18 columns. It is the same as the
"First five rows" table above, with one extra unnamed column on the left holding the row
numbers 0 to 4 (pandas calls this the index). Not repeated here.

Shows the top of the table so the reader can see what one animal looks like as data.

- `.head()`: the first five rows of a table.

### Cell 7 (markdown)

```text
### Step 2. Prepare the data
```

Heading for step 2.

### Cell 8 (code)

```python
# The first column which are names of the animals is not a fature that can used.
# Extract the column and save for later.

animal_names = dataset['animal_name'].tolist()

# Drop the first column which are the animal names

dataset=dataset.drop('animal_name',axis=1)
```

No output.

Saves the animal names in a separate list, then removes that column from the table, leaving
17 columns (16 features and the target). The name is a label for the row, not a trait, and a
model given it could only memorise names.

- `.tolist()`: turns a column into a plain Python list.
- `.drop('animal_name', axis=1)`: returns the table without that column. `axis=1` means
  "a column"; `axis=0` would mean "a row".

### Cell 9 (code)

```python
# Add a line here to view the modified dataset
# Hint: Refer to previous section.
```

No output.

A small exercise left empty for the student. The expected answer is `dataset.head()`, which
would show the table without the name column.

### Cell 10 (code)

```python
# A machine learning project uses a training set to train the model,
# and a testing set to test the model.
# Both training set and testing set are taken from the available dataset.
# The given dataset is split into two  parts - training and testing set, in a ratio.

# A machine learning project uses a training set to train the model,
# and a testing set to test the model.
# Both training set and testing set are taken from the available dataset.
# The given dataset is split into two  parts - training and testing set, in a ratio.

from sklearn.model_selection import train_test_split

# copy all columns excluding last column
X = dataset.loc[:, dataset.columns != 'class_type']

# copy the last column only
Y = dataset['class_type']

(X_train, X_test, Y_train, Y_test) = train_test_split(X, Y, stratify=Y, test_size= 0.3)

# The dataset is split into two - training data and testing data.
# The ratio of split is given by the parameter test_size.
# In this example test_size=0.3 says that 30 % of  observations are used for testing
# and rest 70 % observations are used for training.

# randam_state is the seed for the random number generator.
```

No output.

Separates the inputs from the answer, then splits the animals into a set to learn from and a
set to be tested on. `X` is the 16 feature columns; `Y` is the `class_type` column. After the
split there are 70 training animals and 31 testing animals (30 % of 101 is 30.3, and
scikit-learn rounds the test set up). These two numbers are confirmed by the later outputs:
the tree's root says 70 samples, and the confusion matrix adds up to 31.

- `train_test_split(X, Y, ...)`: shuffles the rows at random and cuts them into a training
  part and a testing part, keeping each row's features and answer together. It returns four
  pieces: training features, testing features, training answers, testing answers.
- `test_size=0.3`: the share of rows that go to the testing part.
- `stratify=Y`: keep the same mix of classes in both parts as in the whole table. Without it,
  a class with only 4 or 5 animals could land entirely in one part. With it, the test set
  gets 13, 6, 2, 4, 1, 2, 3 animals of classes 1 to 7.
- `.loc[:, condition]`: pick all rows (`:`) and only the columns where the condition is true.
- Why split at all: a model must be judged on animals it has not seen, otherwise a good score
  could only mean it memorised the answers.

### Cell 11 (markdown)

```text
# Step 3. Create and build the machine learning model
```

Heading for step 3. (It is written with one `#`, so it shows as large as the notebook title,
unlike the other step headings.)

### Cell 12 (code)

```python
# The model we are choosing is a Decision Tree model.

# Create the model
model = DecisionTreeClassifier()

```

No output.

Creates an empty decision tree with all settings left at their defaults. At this point it has
learned nothing.

### Cell 13 (code)

```python
# Train the model

model.fit(X_train, Y_train)

# This prints the summary of the model that has been used.
# The defualt parameter values are also listed.
```

Stored output:

```text
DecisionTreeClassifier()
```

Trains the model: the tree looks at the 70 training animals with their answers and works out
which questions separate the classes best. The output is only the model's name, shown because
`fit` returns the model itself.

- `fit(features, answers)`: "learn from these examples". Every scikit-learn model is trained
  with this same call.

### Cell 14 (code)

```python
# Predict the values for testing set

Y_predict = model.predict(X_test)
```

No output.

Asks the trained tree for the class of each of the 31 testing animals. It is given only their
features, not their answers. `Y_predict` is a list of 31 class numbers.

- `predict(features)`: "give me your answer for these rows". It does not change the model.

### Cell 15 (markdown)

```text
### Step 4. Visualize the results
```

Heading for step 4.

### Cell 16 (code)

```python
# To visualize this model, the feature names and class names are essential.

# extract the feature names
feature_names = list(dataset.columns.values)

# drop the last column name
feature_names = feature_names[:-1]

```

No output.

Builds the list of the 16 feature names (all column names except the last one, `class_type`)
so the picture of the tree can show names instead of column numbers.

### Cell 17 (code)

```python
# extact the class names
class_int = dataset['class_type'].unique().tolist()

class_names = ['Mammal', 'Fish', 'Bird', 'Invertebrate', 'Bug', 'Amphibian', 'Reptile']

# map the class names to the class number as specified in the dataset

dictionary = dict(zip(class_names, class_int))

```

No output.

Lists the class numbers in the order they first appear in the file, which is 1, 4, 2, 7, 6,
5, 3, and writes the class names in that same order. Pairing them gives a correct lookup:
Mammal 1, Fish 4, Bird 2, Invertebrate 7, Bug 6, Amphibian 5, Reptile 3. But `dictionary` is
never used again, and `class_names` in this order is what causes the wrong labels in the next
cell.

- `.unique()`: the distinct values of a column, in order of first appearance (not sorted).
- `dict(zip(a, b))`: pair the items of two lists into a lookup table.

### Cell 18 (code)

```python
# Visualize the tree

import graphviz
from sklearn.tree import export_graphviz

# Export decision tree to graphviz dot format
dot_data = export_graphviz(model, out_file=None,
                           filled=True, rounded=True,
                           feature_names=feature_names,
                           class_names=class_names,
                           proportion=False, precision=2,
                           special_characters=True)

# Render and display the graph directly using graphviz
graph = graphviz.Source(dot_data)
graph
```

Stored output: a picture of the tree (an SVG image, about 849 by 909 points, 17 boxes). The
image itself is not copied here. Its content, read from the image's text, is below. Each box
that asks a question sends animals left when the answer is "true" and right when it is
"false". Because the yes/no features are 0 or 1, `milk ≤ 0.5` simply means "does not give
milk". `value` lists how many training animals of classes 1 to 7 are in that box. `class` is
the label the picture prints, exactly as stored.

```text
milk ≤ 0.5   gini 0.76, samples 70, value [28, 14, 3, 9, 3, 6, 7], class = Mammal
|
+-- true (no milk): feathers ≤ 0.5   gini 0.78, samples 42, value [0, 14, 3, 9, 3, 6, 7], class = Fish
|   |
|   +-- true (no feathers): fins ≤ 0.5   gini 0.77, samples 28, value [0, 0, 3, 9, 3, 6, 7], class = Invertebrate
|   |   |
|   |   +-- true (no fins): backbone ≤ 0.5   gini 0.71, samples 19, value [0, 0, 3, 0, 3, 6, 7], class = Reptile
|   |   |   |
|   |   |   +-- true (no backbone): legs ≤ 5.5   gini 0.5, samples 13, value [0, 0, 0, 0, 0, 6, 7], class = Reptile
|   |   |   |   |
|   |   |   |   +-- true (5 legs or fewer): LEAF   gini 0.0, samples 5, value [0, 0, 0, 0, 0, 0, 5], class = Reptile
|   |   |   |   |
|   |   |   |   +-- false (6 or 8 legs): predator ≤ 0.5   gini 0.38, samples 8, value [0, 0, 0, 0, 0, 6, 2], class = Amphibian
|   |   |   |       |
|   |   |   |       +-- true (not a predator): LEAF   gini 0.0, samples 5, value [0, 0, 0, 0, 0, 5, 0], class = Amphibian
|   |   |   |       |
|   |   |   |       +-- false (predator): airborne ≤ 0.5   gini 0.44, samples 3, value [0, 0, 0, 0, 0, 1, 2], class = Reptile
|   |   |   |           |
|   |   |   |           +-- true (does not fly): LEAF   gini 0.0, samples 2, value [0, 0, 0, 0, 0, 0, 2], class = Reptile
|   |   |   |           +-- false (flies):       LEAF   gini 0.0, samples 1, value [0, 0, 0, 0, 0, 1, 0], class = Amphibian
|   |   |   |
|   |   |   +-- false (has a backbone): aquatic ≤ 0.5   gini 0.5, samples 6, value [0, 0, 3, 0, 3, 0, 0], class = Bird
|   |   |       |
|   |   |       +-- true (not aquatic): LEAF   gini 0.0, samples 3, value [0, 0, 3, 0, 0, 0, 0], class = Bird
|   |   |       +-- false (aquatic):    LEAF   gini 0.0, samples 3, value [0, 0, 0, 0, 3, 0, 0], class = Bug
|   |   |
|   |   +-- false (has fins): LEAF   gini 0.0, samples 9, value [0, 0, 0, 9, 0, 0, 0], class = Invertebrate
|   |
|   +-- false (has feathers): LEAF   gini 0.0, samples 14, value [0, 14, 0, 0, 0, 0, 0], class = Fish
|
+-- false (gives milk): LEAF   gini 0.0, samples 28, value [28, 0, 0, 0, 0, 0, 0], class = Mammal
```

(The stored output also has a one-line text form, `<graphviz.sources.Source at 0x7995f40f96d0>`,
which is just the name of the picture object.)

Draws the trained tree. Read with the right class names (see the warning below), the tree
says: gives milk, so mammal; else has feathers, so bird; else has fins, so fish; else has a
backbone, then aquatic means amphibian and not aquatic means reptile; else no backbone, then
5 legs or fewer means invertebrate, and for 6 or 8 legs it uses predator and airborne to tell
bugs from invertebrates. 8 questions and 9 leaves (end boxes).

**Warning: six of the seven class labels in this picture are wrong.** The picture names a
class by its position in sorted number order (1, 2, 3, ...), but `class_names` was written in
order of first appearance in the file (1, 4, 2, 7, 6, 5, 3). So the box holding the 14
feathered animals is labelled "Fish", the box holding the 9 finned animals is labelled
"Invertebrate", and so on. The `value` lists are right; only the printed names are wrong.

| Position in `value` | Real class | Label the picture prints |
|---|---|---|
| 1st | 1 Mammal | Mammal (correct) |
| 2nd | 2 Bird | Fish |
| 3rd | 3 Reptile | Bird |
| 4th | 4 Fish | Invertebrate |
| 5th | 5 Amphibian | Bug |
| 6th | 6 Bug | Amphibian |
| 7th | 7 Invertebrate | Reptile |

Terms and calls a newcomer needs:

- `export_graphviz`: writes the trained tree out as a description of a drawing (boxes and
  arrows) in a small text language called DOT.
- `graphviz.Source(...)`: turns that description into a picture. `graphviz` is a separate
  drawing library, not part of scikit-learn.
- `samples`: how many training animals reach the box.
- `gini`: how mixed the box is. 0 means every animal in it is the same class; higher means
  more mixed. The tree picks each question to make the boxes below it less mixed.
- `class` in a box: the most common class there, which is what the tree would answer if it
  stopped at that box.
- `filled=True`: colour each box by its main class, stronger colour for a purer box.

### Cell 19 (markdown)

```text
### Step 5. Measure the performance of the model
```

Heading for step 5.

### Cell 20 (code)

```python
# Accuracy of the machine learning model

from sklearn.metrics import accuracy_score

acc = accuracy_score(Y_test, Y_predict)
print(acc * 100 , "%")
```

Stored output:

```text
96.7741935483871 %
```

Compares the tree's 31 answers with the true classes and prints the share it got right.
96.77 % is 30 right out of 31: one testing animal was put in the wrong class.

- `accuracy_score(true, predicted)`: the fraction of predictions that match the truth, from
  0 to 1.

### Cell 21 (code)

```python
# Build the confusion matrix
# Confusion matrix is build from the actual test_targets to the predicted test_predict.

from sklearn.metrics import confusion_matrix

conf_matrix = confusion_matrix(Y_test, Y_predict)
print('Confusion Matrix :')
print(conf_matrix)
```

Stored output:

```text
Confusion Matrix :
[[13  0  0  0  0  0  0]
 [ 0  6  0  0  0  0  0]
 [ 0  0  1  0  1  0  0]
 [ 0  0  0  4  0  0  0]
 [ 0  0  0  0  1  0  0]
 [ 0  0  0  0  0  2  0]
 [ 0  0  0  0  0  0  3]]
```

Shows where the right and wrong answers fell, class by class. Rows are the true class and
columns are the predicted class, both in number order 1 to 7. Numbers on the diagonal are
correct answers; anything off it is a mistake. The same output with names:

| True class (down), predicted (across) | 1 Mammal | 2 Bird | 3 Reptile | 4 Fish | 5 Amphibian | 6 Bug | 7 Invertebrate |
|---|---|---|---|---|---|---|---|
| 1 Mammal | 13 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2 Bird | 0 | 6 | 0 | 0 | 0 | 0 | 0 |
| 3 Reptile | 0 | 0 | 1 | 0 | 1 | 0 | 0 |
| 4 Fish | 0 | 0 | 0 | 4 | 0 | 0 | 0 |
| 5 Amphibian | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| 6 Bug | 0 | 0 | 0 | 0 | 0 | 2 | 0 |
| 7 Invertebrate | 0 | 0 | 0 | 0 | 0 | 0 | 3 |

The one mistake: a reptile was predicted to be an amphibian. This fits the tree, which
separates the two with a single question, "is it aquatic?". In the file the only aquatic
reptile is `seasnake`, so the misjudged animal was almost certainly the seasnake (this is
worked out from the data and the tree, not printed by the notebook). The matrix adds up to
31, and its row totals (13, 6, 2, 4, 1, 2, 3) are the stratified test set.

- `confusion_matrix(true, predicted)`: a table counting, for each true class, how many rows
  were predicted as each class. It says which classes get confused with which, something a
  single accuracy number hides.

### Cell 22 (markdown)

```text
Exercise.

1. Identify another machine learning model from the sklearn library.
2. Apply the above steps to the identified model appropriately and measure its performance.
3. Compare the two models (model of this exercise and the identified model).
```

The homework: swap in a different scikit-learn model, keep the other steps, and compare the
scores. The notebook holds no solution.

## What this lab teaches

### The ideas, in order

1. **A machine learning project has a fixed shape.** Understand the data and the problem,
   prepare the data, build the model, look at the model, measure it (cell 1).
2. **Data as a table.** One row per example (an animal), one column per feature (a trait),
   plus one column holding the answer (cells 4 to 6).
3. **Classification.** The answer is one of a fixed set of groups (7 animal classes), not a
   number on a scale. Because the training data comes with the right answers, this is
   supervised learning; the notebook does not use that word.
4. **Features and target.** `X` is what the model is given, `Y` is what it must predict. A
   column that only identifies the row (the animal's name) is not a feature and is removed
   (cells 8 and 10).
5. **Training set and testing set.** Learn from 70 % of the rows, judge on the other 30 %
   the model has never seen (cell 10).
6. **Stratified splitting.** Keep the class mix the same in both parts, which matters when
   some classes have only 4 or 5 examples (cell 10, `stratify=Y`).
7. **Create, fit, predict.** The same three calls work for every scikit-learn model: make
   the model, `fit` it on training data, `predict` on new data (cells 12 to 14).
8. **A decision tree is a readable model.** It is a chain of yes/no questions that can be
   drawn and checked by eye, with `gini` measuring how mixed each box is (cell 18).
9. **Accuracy.** The share of correct predictions on the testing set (cell 20).
10. **Confusion matrix.** Which class was mistaken for which (cell 21).
11. **Comparing models.** The same steps can be rerun with another model and the scores
    compared (cell 22).

### Mistakes and oddities in the notebook

1. **Wrong class labels on the tree picture (cells 17 and 18).** The main error. `class_names`
   is in order of first appearance in the file, but `export_graphviz` expects the names in
   sorted class order (1 to 7). Six of seven labels are wrong: for example the pure box of
   14 feathered animals reads "Fish". The correct list would be Mammal, Bird, Reptile, Fish,
   Amphibian, Bug, Invertebrate. The accuracy and the confusion matrix are not affected,
   because they work on the numbers.
2. **`dictionary` is built and never used (cell 17).** So is `class_int` beyond building it,
   and so is `animal_names` from cell 8 ("save for later", but there is no later).
3. **"16 features" followed by 17 names (cell 5).** The list includes `animal_name`, which
   cell 8 then says is not a feature. The 16 real features are `hair` to `catsize`.
4. **No fixed random seed (cell 10).** The last comment mentions "randam_state" (a misspelling
   of `random_state`) as the seed, but the call does not pass one. Every run therefore splits
   the animals differently, and the tree, the accuracy and the confusion matrix stored in the
   file will not be reproduced exactly by running it again. The tree itself can also vary
   between runs for the same reason.
5. **The opening comment block in cell 10 is pasted twice.**
6. **A comment that does not match its output (cell 13).** It says the default parameter
   values are listed, but the stored output is only `DecisionTreeClassifier()`. Older
   versions of scikit-learn printed every setting; newer ones print only the settings that
   were changed. The comment also says "prints", while nothing is printed: the notebook just
   shows the value returned by `fit`.
7. **The test set is 31 animals, not 30.** "30 %" of 101 is rounded up, so the split is 70
   and 31. Not an error, but the comment's "30 % and 70 %" is approximate.
8. **A very small test set.** One wrong answer moves the accuracy by more than 3 points, and
   class 5 (Amphibian) is tested on a single animal. 96.77 % should not be read as a precise
   measure. The notebook does not say this.
9. **Prediction sits under the wrong step.** `predict` (cell 14) is under "Step 3: create and
   build the model", and "Step 4: Visualize the results" draws the model, not the results
   (the predictions are not drawn anywhere).
10. **`frog` is in the data twice**, with different `venomous` values. The notebook does not
    mention it. With stratified splitting, one frog can be in training and the other in
    testing, which is close to testing on a row the model has already seen.
11. **`legs` is a count, not yes/no**, unlike the other 15 features. The tree handles this
    without any change (`legs ≤ 5.5`), but the notebook describes all features together as
    "traits" without pointing it out.
12. **Fragile way of getting feature names (cell 16).** It takes "all columns but the last",
    which works only because `class_type` happens to be last. `X.columns` would say the same
    thing directly.
13. **Imports are spread through the notebook** (cells 3, 10, 18, 20, 21) instead of sitting
    at the top. Harmless, and arguably deliberate for teaching.
14. **Cell 9 is intentionally empty** (a fill-in exercise), and its run number shows it was
    run empty.
15. **Small things:** spelling mistakes kept above as written ("follwoing", "fature",
    "defualt", "extact", "randam_state"); the step 3 heading uses a larger heading level than
    the other steps; the file's metadata names Python 3.7.3 while the outputs come from a
    recent Colab session; run numbers start at 29, so the stored outputs come from a later
    rerun, not a clean first run.
