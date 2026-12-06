---
title: "[Draft] Why machine learning needs linear algebra"
date: 2026-10-25
description: "Why a machine learning course starts with linear algebra: a model learns from a table of examples, that table is a matrix, and each later topic answers a question about such tables."
---

Linear algebra is the mathematics of tables of numbers: how to solve the equations they hold, how to measure and compare their columns, and how to store them in less space. Machine learning needs it because a model learns from examples, and the examples arrive as a table with one row for each case ([What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/)).

## Rules written by hand, and patterns learned from data

An ordinary program follows rules that a person wrote. This one, in Python, says whether a number is even or odd:

```python
n = int(input("Enter a number: "))
if n % 2 == 0:
    print("Even number")
else:
    print("Odd number")
```

`input` reads what the user types as text, and `int` turns it into an integer. `n % 2` is the remainder after dividing by 2, as in Java, so `n % 2 == 0` means that 2 divides $n$ exactly. In Python the line that starts an `if` or an `else` ends with a colon. The programmer knows the rule and writes it down; the computer only follows it.

Machine learning starts from the other end: from examples and their answers, with no rule given. The examples are a table, as in a spreadsheet, with one column for the number and one for whether it is even. Before reading on, find the rule from the first six rows and fill in the last two.

```figure
evenodd
Six numbers with their answers, used for learning, and two whose answers are hidden, used for testing.
```

The rule is the form of the number. An even number can be written as $2m$, two times a whole number; an odd number as $2m + 1$. Here $m$, said "m", stands for an integer (a whole number, positive, negative or zero).

| Number | Written as | $m$ whole? | So |
| --- | --- | --- | --- |
| 16 | $2 \times 8$ | yes, 8 | even |
| 5 | $2 \times \tfrac{5}{2}$ | no | not $2m$ |
| 5 | $2 \times 2 + 1$ | yes, 2 | odd |

The second row shows why the rule says "whole number". Every number is 2 times something, so the condition that $m$ is whole is what makes the test say anything. Rows 7 and 8 of the table are $7 = 2 \times 3 + 1$, odd, so no, and $8 = 2 \times 4$, even, so yes.

A learning algorithm is given the rows with their answers and has to find a pattern like this one itself. The rows it learns from are the **training set**. The rows held back are the **test set**: the trained model labels them without seeing their answers, and its labels are compared with the true ones ([Judging a model, and the workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/)). From here on the starting point is a data set, not a list of instructions.

> **What the model is given.** Odd and even numbers alternate, so a model that sees only the number finds this pattern hard; given the last digit as a column of its own, it finds it easily. Choosing the columns a model sees is feature engineering ([Data pre-processing: the whole picture](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/)).

## A data set is a matrix

A **matrix** is a set of numbers arranged in rows and columns. Take the headings off the table, write each answer as 1 for yes and 0 for no, which a computer can calculate with, and a matrix is left.

```figure
matrix
The same eight rows as a matrix, with every answer filled in. One row is one case; the first column is the feature and the second the label. Rows 1 to 6 train the model and rows 7 and 8 test it.
```

This matrix has 8 rows and 2 columns, and is called an 8 by 2 matrix: rows are counted first. A column the model learns from is a **feature**, and the column of answers is the **label** ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)). Every data set a model learns from has this shape: one row for each case and one column for each thing recorded.

A timetable is a table of the same kind, and so is any list where each row stands for one thing. Each row is one session, and its columns hold the start time, the end time and the subject, such as 8:20, 10:20 and Mathematical Foundations for Machine Learning. Linear algebra calculates with numbers, so a column of words, such as the subject, becomes part of a matrix once each word is coded as a number, the way label encoding and one hot encoding do ([Feature engineering: binning and encoding](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/)).

In Java, a data set held in memory is often a `double[][] data`, where `data[i]` is the record for case `i` and `data[i][j]` is its feature `j`. A matrix is that array, together with the rules for calculating with it. The same grid of numbers also holds a system of equations: the table of what each furniture kit uses, in [the post on systems of equations](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/), is a matrix, and [post 05](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) writes every system this way.

## Where the course is going

Each part of the course answers a question that machine learning asks about matrices like this one.

```figure
map
Each part of the course, on the left, and what it does in machine learning, on the right. The first row, solving linear systems, is the subject of this week.
```

### Solving systems of linear equations

A system of linear equations is a set of equations that must all hold at once, and solving one is the first thing the course teaches. Many engineers met it, with matrices, in their degree; the course starts again from the basics. Solving a system needs what "linear" means ([post 02](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/)), what a vector is ([post 03](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/)), why a system has one solution, none or infinitely many ([post 04](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/)), and a method that finds them and counts them ([post 07](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/)).

### Vector spaces, independence and basis

In a large data set some columns can be worked out from the others. Such a column takes space and adds no information.

```figure
sales
Sales on four days. In every row the total is the sum of the other two columns, so the total column tells nothing new.
```

The total column is a **linear combination** of the other two: each of them multiplied by a number, then added (here both numbers are 1). A set of columns in which none is a linear combination of the others is **linearly independent**, and a **basis** is an independent set from which every column can be built. Finding a basis is how redundant columns are found. Understanding a basis needs linear independence, and that needs the idea of a vector space, the setting in which columns are added and scaled. Principal component analysis (PCA), named in the Machine Learning subject, builds on these ideas to turn many columns into a few new ones ([Feature engineering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/)).

The total column is like a stored computed column in a database table: it can always be recomputed from the columns it was made from.

### Length, distance and angle

To say how similar two features are, or how much they repeat each other, one needs the length of a column, the distance between two columns, and the angle between them. Once each column's average is subtracted from it, two columns that rise and fall together point in nearly the same direction when drawn as arrows, so the angle between them is small. How a column becomes an arrow is in [post 03](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/).

### Matrix decompositions

A decomposition writes a matrix as a product of simpler matrices, much as $12 = 2 \times 2 \times 3$ writes a number as a product of primes. The course covers two: the eigen decomposition and the singular value decomposition (SVD), which is among the most used in machine learning. Both are named here only.

### Matrix approximation

A large matrix can be replaced by a smaller description that is close to it. Pictures show this well, since a grey picture is a matrix: one number for each pixel, here from 0 (blank) to 9 (fully inked).

```figure
lowrank
A made-up 5 by 5 picture of a house, on the right, and two approximations of it. The rank 1 version is a blur. Rank 2 gets the walls and the door right and blurs the roof. Values above 9 are shown as 9.
```

The **rank** of a matrix is the largest number of its rows that are linearly independent, none a linear combination of the others; [post 07](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/) shows how to count it. A matrix of rank 1 is one column times one row: the entry in row $i$ and column $j$ is the $i$-th number of the column times the $j$-th number of the row. The rank 1 house is this product, rounded and capped at 9:

$$
\begin{aligned}
&\begin{pmatrix} 0.75 \\ 3 \\ 3.75 \\ 2.25 \\ 2.25 \end{pmatrix}
\begin{pmatrix} 1 & 3 & 2 & 3 & 1 \end{pmatrix} \\
&\approx
\begin{pmatrix}
1 & 2 & 2 & 2 & 1 \\
3 & 9 & 6 & 9 & 3 \\
4 & 9 & 8 & 9 & 4 \\
2 & 7 & 5 & 7 & 2 \\
2 & 7 & 5 & 7 & 2
\end{pmatrix}
\end{aligned}
$$

The whole picture is stored in those 10 numbers instead of 25.

An approximation of rank $k$ adds $k$ such layers, so it stores $k$ columns and $k$ rows. For a photograph of 1,000 by 1,000 pixels, rank 5 stores $5 \times (1{,}000 + 1{,}000) = 10{,}000$ numbers instead of 1,000,000, one hundredth of the space, and in a simple photograph the main objects can often be made out at rank 5. The SVD is what finds the best layers to keep.

### Vector calculus and optimization

Training a model means making its loss, one number for how wrong it is, as small as possible. Each step of training changes the weights and biases in the direction opposite to the gradient, the way the loss falls fastest ([Gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/)). In a neural network the weights are held in matrices, so the course covers the gradient of a function with respect to a vector, of a matrix with respect to a vector, and of a matrix with respect to a matrix. Then come backpropagation, which applies these layer by layer, automatic differentiation, which lets the computer work the gradients out, and continuous optimization, the general methods for finding a minimum: convex (a loss shaped like one bowl, [The cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/)) and nonlinear.

### PCA and support vector machines

The last part of the course puts the earlier parts together in two methods. PCA reduces the number of columns, using vector spaces and decompositions. Support vector machines (SVMs) are classifiers that separate two classes with the widest possible gap between them. They are set up as an optimization problem, with its primal and dual forms and the Karush-Kuhn-Tucker (KKT) conditions, and then extended to the nonlinear SVM with kernels. These terms are only named here; each is explained when its turn comes.

## Why the maths is worth knowing

The aim of the course is to teach linear algebra and the other maths as a base for machine learning, so that the reader sees where it is used. A library call such as "fit a model" runs an algorithm, and mathematics is the backbone of that algorithm; code is how it is run. An engineer who can also say what the mathematics does is easier to trust in an interview or with a client, and a bug explained in mathematical terms is one the client can follow.

One such bug comes from the sales table. Fit a linear regression to the sales table with all three columns as features, using the closed form solution ([The closed form solution](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/)). The formula needs the inverse of the matrix $X^TX$, built from the data matrix $X$; $X^T$, said "X transpose", is $X$ with its rows and columns swapped. The inverse undoes a matrix the way $\tfrac{1}{2}$ undoes 2, and a matrix with no inverse is called singular. Because the total column is a linear combination of the other two, $X^TX$ is singular, and the library stops with an error about a singular matrix, returns very large weights that swing with small changes in the data, or picks one of infinitely many sets of weights without a warning. In mathematical terms the columns are linearly dependent, and the fix is to drop the total column.

## Symbols

| Symbol | Said | Means |
| --- | --- | --- |
| $n$ | "n" | the number the program reads |
| $m$ | "m" | a whole number, in $2m$ and $2m + 1$ |
| $k$ | "k" | the rank of an approximation |
| $X$, $X^T X$ | "X", "X transpose X" | the data matrix, and the matrix the closed form inverts |

## What to remember

- A program written by hand follows rules a person wrote; a learning algorithm finds a pattern from examples and their answers.
- The examples are a table: one row for each case, one column for each feature, and a column for the label. Rows it learns from are the training set; rows held back are the test set.
- A matrix is numbers arranged in rows and columns, so a data set of numbers is a matrix, described as rows by columns.
- A column that is a linear combination of others adds no information; vector spaces, independence and basis are the tools that find it.
- A matrix of rank $k$ can be stored as $k$ columns and $k$ rows, which is why low rank approximations save space.
- Training uses gradients, which come from vector calculus; PCA and SVMs are built from all of these parts.

## Test yourself

1. Say whether each is a rule written by hand or a pattern learned from data: (a) a tax calculator that applies the published tax rates; (b) a spam filter trained on emails that people marked as spam.
2. A data set has 500 houses. For each it records the number of bedrooms, the number of toilets, the distance to the city centre and the price, and the price is to be predicted. As a matrix, how many rows and columns does it have, and which column is the label?
3. Find the error: "$21 = 2 \times 10.5$, so 21 has the form $2m$ and is even."
4. A table has three columns: length in metres, length in centimetres, and width in metres. (a) Which column is redundant, and as which linear combination of another column? (b) Build a three-column table of two rows in which the third column is a linear combination of the first two, with multipliers other than 1.
5. A grey photograph has 600 rows and 800 columns of pixels. How many numbers does a rank 10 approximation store, and how many does the full picture have?
6. From the Machine Learning subject: gradient descent changes the weights step by step. Which part of this course explains the gradients it follows, and what does each step try to make smaller?

> **Answers.**
>
> 1. (a) A rule written by hand: the rates are known and coded directly. (b) A pattern learned from data: no one writes down what makes an email spam; the filter finds it from the marked examples.
> 2. 500 rows, one for each house, and 4 columns: three features (bedrooms, toilets, distance) and the label, price. It is a 500 by 4 matrix.
> 3. In $2m$ the number $m$ must be whole, and 10.5 is not. Every number is 2 times something. $21 = 2 \times 10 + 1$, so 21 has the form $2m + 1$ and is odd.
> 4. (a) Length in centimetres is 100 times length in metres, a linear combination with one term, so one of the two length columns is redundant. (b) For example, third = 2 times first + 3 times second: rows (1, 2, 8) and (4, 1, 11).
> 5. $10 \times (600 + 800) = 14{,}000$ numbers, against $600 \times 800 = 480{,}000$ for the full picture, about 3 percent.
> 6. Vector calculus, which covers gradients with respect to vectors and matrices. Each step tries to make the loss smaller.

## Figures

```html figure=evenodd
<svg viewBox="0 0 300 200" role="img" aria-label="A table of the numbers 1 to 8 and whether each is even. Rows 1 to 6 are marked train: 1 no, 2 yes, 3 no, 4 yes, 5 no, 6 yes. Rows 7 and 8 are marked test and their answers are question marks.">
  <style>.evenodd-hide { fill: var(--surface); stroke: var(--accent); }</style>
  <rect class="evenodd-hide" x="172" y="151" width="76" height="40" rx="4" pointer-events="none"/>
  <text class="fig-note" x="130" y="18" text-anchor="middle">number</text>
  <text class="fig-note" x="210" y="18" text-anchor="middle">even?</text>
  <path class="fig-line" d="M70 26 H260"/>
  <g data-item><text class="fig-note" x="130" y="44" text-anchor="middle">1</text><text class="fig-note" x="210" y="44" text-anchor="middle">no</text></g>
  <g data-item><text class="fig-note" x="130" y="64" text-anchor="middle">2</text><text class="fig-note" x="210" y="64" text-anchor="middle">yes</text></g>
  <g data-item><text class="fig-note" x="130" y="84" text-anchor="middle">3</text><text class="fig-note" x="210" y="84" text-anchor="middle">no</text></g>
  <g data-item><text class="fig-note" x="130" y="104" text-anchor="middle">4</text><text class="fig-note" x="210" y="104" text-anchor="middle">yes</text></g>
  <g data-item><text class="fig-note" x="130" y="124" text-anchor="middle">5</text><text class="fig-note" x="210" y="124" text-anchor="middle">no</text></g>
  <g data-item><text class="fig-note" x="130" y="144" text-anchor="middle">6</text><text class="fig-note" x="210" y="144" text-anchor="middle">yes</text></g>
  <g data-item><text class="fig-note" x="130" y="164" text-anchor="middle">7</text><text class="fig-text" x="210" y="164" text-anchor="middle">?</text></g>
  <g data-item><text class="fig-note" x="130" y="184" text-anchor="middle">8</text><text class="fig-text" x="210" y="184" text-anchor="middle">?</text></g>
  <path class="fig-line" d="M66 33 H60 V147 H66"/>
  <text class="fig-note" x="54" y="94" text-anchor="end">train</text>
  <path class="fig-line" d="M66 153 H60 V189 H66"/>
  <text class="fig-note" x="54" y="175" text-anchor="end">test</text>
</svg>
```

```html figure=matrix
<svg viewBox="0 0 300 182" role="img" aria-label="The numbers 1 to 8 and their labels 0, 1, 0, 1, 0, 1, 0, 1 as a matrix of 8 rows and 2 columns. The first column is the feature, the second the label. Row 3 is marked as one case. Rows 1 to 6 are marked train and rows 7 and 8 test.">
  <style>.matrix-row { fill: var(--surface); stroke: var(--accent); } .matrix-split { fill: none; stroke: var(--muted); stroke-dasharray: 3 3; }</style>
  <rect class="matrix-row" x="112" y="64" width="80" height="17" rx="4" pointer-events="none"/>
  <text class="fig-note" x="128" y="16" text-anchor="middle">feature</text>
  <text class="fig-note" x="178" y="16" text-anchor="middle">label</text>
  <path class="fig-line" d="M110 26 H104 V174 H110"/>
  <path class="fig-line" d="M196 26 H202 V174 H196"/>
  <g data-item><text class="fig-note" x="128" y="40" text-anchor="middle">1</text><text class="fig-note" x="178" y="40" text-anchor="middle">0</text></g>
  <g data-item><text class="fig-note" x="128" y="58" text-anchor="middle">2</text><text class="fig-note" x="178" y="58" text-anchor="middle">1</text></g>
  <g data-item><text class="fig-text" x="128" y="76" text-anchor="middle">3</text><text class="fig-text" x="178" y="76" text-anchor="middle">0</text></g>
  <g data-item><text class="fig-note" x="128" y="94" text-anchor="middle">4</text><text class="fig-note" x="178" y="94" text-anchor="middle">1</text></g>
  <g data-item><text class="fig-note" x="128" y="112" text-anchor="middle">5</text><text class="fig-note" x="178" y="112" text-anchor="middle">0</text></g>
  <g data-item><text class="fig-note" x="128" y="130" text-anchor="middle">6</text><text class="fig-note" x="178" y="130" text-anchor="middle">1</text></g>
  <g data-item><text class="fig-note" x="128" y="148" text-anchor="middle">7</text><text class="fig-note" x="178" y="148" text-anchor="middle">0</text></g>
  <g data-item><text class="fig-note" x="128" y="166" text-anchor="middle">8</text><text class="fig-note" x="178" y="166" text-anchor="middle">1</text></g>
  <path class="matrix-split" d="M110 139 H196"/>
  <text class="fig-text" x="212" y="77">one case</text>
  <path class="fig-line" d="M94 29 H90 V134 H94"/>
  <text class="fig-note" x="84" y="85" text-anchor="end">train</text>
  <path class="fig-line" d="M94 141 H90 V170 H94"/>
  <text class="fig-note" x="84" y="160" text-anchor="end">test</text>
</svg>
```

```html figure=map
<svg viewBox="0 0 300 228" role="img" aria-label="The parts of the course and their use. Linear systems: find unknowns (this week, highlighted). Vector spaces and basis: redundant columns. Length and angle: similar columns. Decompositions and SVD: find structure. Approximation: compress data. Vector calculus and optimization: train by gradients. PCA and SVMs: fewer columns, and classify.">
  <style>.map-now { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="map-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="map-now" x="4" y="9" width="292" height="22" rx="4" pointer-events="none"/>
  <g data-item><text class="fig-text" x="8" y="24">linear systems</text><path class="fig-line" d="M146 20 H162" marker-end="url(#map-arrow)"/><text class="fig-text" x="168" y="24">find unknowns</text></g>
  <g data-item><text class="fig-note" x="8" y="52">vector spaces, basis</text><path class="fig-line" d="M146 48 H162" marker-end="url(#map-arrow)"/><text class="fig-note" x="168" y="52">redundant columns</text></g>
  <g data-item><text class="fig-note" x="8" y="80">length and angle</text><path class="fig-line" d="M146 76 H162" marker-end="url(#map-arrow)"/><text class="fig-note" x="168" y="80">similar columns</text></g>
  <g data-item><text class="fig-note" x="8" y="108">decompositions, SVD</text><path class="fig-line" d="M146 104 H162" marker-end="url(#map-arrow)"/><text class="fig-note" x="168" y="108">find structure</text></g>
  <g data-item><text class="fig-note" x="8" y="136">approximation</text><path class="fig-line" d="M146 132 H162" marker-end="url(#map-arrow)"/><text class="fig-note" x="168" y="136">compress data</text></g>
  <g data-item><text class="fig-note" x="8" y="164">vector calculus,<tspan x="8" y="177">optimization</tspan></text><path class="fig-line" d="M146 160 H162" marker-end="url(#map-arrow)"/><text class="fig-note" x="168" y="164">train by gradients</text></g>
  <g data-item><text class="fig-note" x="8" y="205">PCA, SVMs</text><path class="fig-line" d="M146 201 H162" marker-end="url(#map-arrow)"/><text class="fig-note" x="168" y="205">fewer columns,<tspan x="168" y="218">classify</tspan></text></g>
</svg>
```

```html figure=sales
<svg viewBox="0 0 300 134" role="img" aria-label="Sales on four days. Online, store and total: 12 plus 30 equals 42, 8 plus 25 equals 33, 20 plus 14 equals 34, 5 plus 40 equals 45. The total column is highlighted: it is online plus store in every row.">
  <style>.sales-sum { fill: var(--surface); stroke: var(--accent); }</style>
  <rect class="sales-sum" x="226" y="5" width="48" height="104" rx="4" pointer-events="none"/>
  <text class="fig-note" x="90" y="18" text-anchor="middle">online</text>
  <text class="fig-note" x="160" y="18" text-anchor="middle">store</text>
  <text class="fig-text" x="250" y="18" text-anchor="middle">total</text>
  <path class="fig-line" d="M8 26 H220"/>
  <g data-item><text class="fig-note" x="8" y="44">day 1</text><text class="fig-note" x="90" y="44" text-anchor="middle">12</text><text class="fig-note" x="125" y="44" text-anchor="middle">+</text><text class="fig-note" x="160" y="44" text-anchor="middle">30</text><text class="fig-note" x="205" y="44" text-anchor="middle">=</text><text class="fig-text" x="250" y="44" text-anchor="middle">42</text></g>
  <g data-item><text class="fig-note" x="8" y="64">day 2</text><text class="fig-note" x="90" y="64" text-anchor="middle">8</text><text class="fig-note" x="125" y="64" text-anchor="middle">+</text><text class="fig-note" x="160" y="64" text-anchor="middle">25</text><text class="fig-note" x="205" y="64" text-anchor="middle">=</text><text class="fig-text" x="250" y="64" text-anchor="middle">33</text></g>
  <g data-item><text class="fig-note" x="8" y="84">day 3</text><text class="fig-note" x="90" y="84" text-anchor="middle">20</text><text class="fig-note" x="125" y="84" text-anchor="middle">+</text><text class="fig-note" x="160" y="84" text-anchor="middle">14</text><text class="fig-note" x="205" y="84" text-anchor="middle">=</text><text class="fig-text" x="250" y="84" text-anchor="middle">34</text></g>
  <g data-item><text class="fig-note" x="8" y="104">day 4</text><text class="fig-note" x="90" y="104" text-anchor="middle">5</text><text class="fig-note" x="125" y="104" text-anchor="middle">+</text><text class="fig-note" x="160" y="104" text-anchor="middle">40</text><text class="fig-note" x="205" y="104" text-anchor="middle">=</text><text class="fig-text" x="250" y="104" text-anchor="middle">45</text></g>
  <text class="fig-note" x="292" y="128" text-anchor="end">total = online + store</text>
</svg>
```

```html figure=lowrank
<svg viewBox="0 0 300 136" role="img" aria-label="Three 5 by 5 grids of numbers from 0 to 9, each cell shaded by its number. Rank 1 is a blur and stores 10 numbers. Rank 2 has the walls and door right and the roof blurred, and stores 20. The full picture, a house, has rank 3 and 25 numbers.">
  <style>.lowrank-cell { stroke: var(--line); fill: var(--fg); } .lowrank-on { fill: var(--bg); }</style>
  <text class="fig-text" x="48" y="16" text-anchor="middle">rank 1</text>
  <g data-count="25"><rect data-item class="lowrank-cell" x="8" y="26" width="16" height="16" fill-opacity="0.11"/><rect data-item class="lowrank-cell" x="24" y="26" width="16" height="16" fill-opacity="0.22"/><rect data-item class="lowrank-cell" x="40" y="26" width="16" height="16" fill-opacity="0.22"/><rect data-item class="lowrank-cell" x="56" y="26" width="16" height="16" fill-opacity="0.22"/><rect data-item class="lowrank-cell" x="72" y="26" width="16" height="16" fill-opacity="0.11"/><rect data-item class="lowrank-cell" x="8" y="42" width="16" height="16" fill-opacity="0.33"/><rect data-item class="lowrank-cell" x="24" y="42" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="40" y="42" width="16" height="16" fill-opacity="0.67"/><rect data-item class="lowrank-cell" x="56" y="42" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="72" y="42" width="16" height="16" fill-opacity="0.33"/><rect data-item class="lowrank-cell" x="8" y="58" width="16" height="16" fill-opacity="0.44"/><rect data-item class="lowrank-cell" x="24" y="58" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="40" y="58" width="16" height="16" fill-opacity="0.89"/><rect data-item class="lowrank-cell" x="56" y="58" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="72" y="58" width="16" height="16" fill-opacity="0.44"/><rect data-item class="lowrank-cell" x="8" y="74" width="16" height="16" fill-opacity="0.22"/><rect data-item class="lowrank-cell" x="24" y="74" width="16" height="16" fill-opacity="0.78"/><rect data-item class="lowrank-cell" x="40" y="74" width="16" height="16" fill-opacity="0.56"/><rect data-item class="lowrank-cell" x="56" y="74" width="16" height="16" fill-opacity="0.78"/><rect data-item class="lowrank-cell" x="72" y="74" width="16" height="16" fill-opacity="0.22"/><rect data-item class="lowrank-cell" x="8" y="90" width="16" height="16" fill-opacity="0.22"/><rect data-item class="lowrank-cell" x="24" y="90" width="16" height="16" fill-opacity="0.78"/><rect data-item class="lowrank-cell" x="40" y="90" width="16" height="16" fill-opacity="0.56"/><rect data-item class="lowrank-cell" x="56" y="90" width="16" height="16" fill-opacity="0.78"/><rect data-item class="lowrank-cell" x="72" y="90" width="16" height="16" fill-opacity="0.22"/></g>
  <text class="fig-note" x="16" y="38" text-anchor="middle">1</text>
  <text class="fig-note" x="32" y="38" text-anchor="middle">2</text>
  <text class="fig-note" x="48" y="38" text-anchor="middle">2</text>
  <text class="fig-note" x="64" y="38" text-anchor="middle">2</text>
  <text class="fig-note" x="80" y="38" text-anchor="middle">1</text>
  <text class="fig-text" x="16" y="54" text-anchor="middle">3</text>
  <text class="fig-note lowrank-on" x="32" y="54" text-anchor="middle">9</text>
  <text class="fig-note lowrank-on" x="48" y="54" text-anchor="middle">6</text>
  <text class="fig-note lowrank-on" x="64" y="54" text-anchor="middle">9</text>
  <text class="fig-text" x="80" y="54" text-anchor="middle">3</text>
  <text class="fig-text" x="16" y="70" text-anchor="middle">4</text>
  <text class="fig-note lowrank-on" x="32" y="70" text-anchor="middle">9</text>
  <text class="fig-note lowrank-on" x="48" y="70" text-anchor="middle">8</text>
  <text class="fig-note lowrank-on" x="64" y="70" text-anchor="middle">9</text>
  <text class="fig-text" x="80" y="70" text-anchor="middle">4</text>
  <text class="fig-note" x="16" y="86" text-anchor="middle">2</text>
  <text class="fig-note lowrank-on" x="32" y="86" text-anchor="middle">7</text>
  <text class="fig-note lowrank-on" x="48" y="86" text-anchor="middle">5</text>
  <text class="fig-note lowrank-on" x="64" y="86" text-anchor="middle">7</text>
  <text class="fig-note" x="80" y="86" text-anchor="middle">2</text>
  <text class="fig-note" x="16" y="102" text-anchor="middle">2</text>
  <text class="fig-note lowrank-on" x="32" y="102" text-anchor="middle">7</text>
  <text class="fig-note lowrank-on" x="48" y="102" text-anchor="middle">5</text>
  <text class="fig-note lowrank-on" x="64" y="102" text-anchor="middle">7</text>
  <text class="fig-note" x="80" y="102" text-anchor="middle">2</text>
  <text class="fig-note" x="48" y="126" text-anchor="middle">10 numbers</text>
  <text class="fig-text" x="150" y="16" text-anchor="middle">rank 2</text>
  <g data-count="25"><rect data-item class="lowrank-cell" x="110" y="26" width="16" height="16" fill-opacity="0.33"/><rect data-item class="lowrank-cell" x="126" y="26" width="16" height="16" fill-opacity="0.00"/><rect data-item class="lowrank-cell" x="142" y="26" width="16" height="16" fill-opacity="0.67"/><rect data-item class="lowrank-cell" x="158" y="26" width="16" height="16" fill-opacity="0.00"/><rect data-item class="lowrank-cell" x="174" y="26" width="16" height="16" fill-opacity="0.33"/><rect data-item class="lowrank-cell" x="110" y="42" width="16" height="16" fill-opacity="0.33"/><rect data-item class="lowrank-cell" x="126" y="42" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="142" y="42" width="16" height="16" fill-opacity="0.67"/><rect data-item class="lowrank-cell" x="158" y="42" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="174" y="42" width="16" height="16" fill-opacity="0.33"/><rect data-item class="lowrank-cell" x="110" y="58" width="16" height="16" fill-opacity="0.67"/><rect data-item class="lowrank-cell" x="126" y="58" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="142" y="58" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="158" y="58" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="174" y="58" width="16" height="16" fill-opacity="0.67"/><rect data-item class="lowrank-cell" x="110" y="74" width="16" height="16" fill-opacity="0.00"/><rect data-item class="lowrank-cell" x="126" y="74" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="142" y="74" width="16" height="16" fill-opacity="0.00"/><rect data-item class="lowrank-cell" x="158" y="74" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="174" y="74" width="16" height="16" fill-opacity="0.00"/><rect data-item class="lowrank-cell" x="110" y="90" width="16" height="16" fill-opacity="0.00"/><rect data-item class="lowrank-cell" x="126" y="90" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="142" y="90" width="16" height="16" fill-opacity="0.00"/><rect data-item class="lowrank-cell" x="158" y="90" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="174" y="90" width="16" height="16" fill-opacity="0.00"/></g>
  <text class="fig-text" x="118" y="38" text-anchor="middle">3</text>
  <text class="fig-note" x="134" y="38" text-anchor="middle">0</text>
  <text class="fig-note lowrank-on" x="150" y="38" text-anchor="middle">6</text>
  <text class="fig-note" x="166" y="38" text-anchor="middle">0</text>
  <text class="fig-text" x="182" y="38" text-anchor="middle">3</text>
  <text class="fig-text" x="118" y="54" text-anchor="middle">3</text>
  <text class="fig-note lowrank-on" x="134" y="54" text-anchor="middle">9</text>
  <text class="fig-note lowrank-on" x="150" y="54" text-anchor="middle">6</text>
  <text class="fig-note lowrank-on" x="166" y="54" text-anchor="middle">9</text>
  <text class="fig-text" x="182" y="54" text-anchor="middle">3</text>
  <text class="fig-note lowrank-on" x="118" y="70" text-anchor="middle">6</text>
  <text class="fig-note lowrank-on" x="134" y="70" text-anchor="middle">9</text>
  <text class="fig-note lowrank-on" x="150" y="70" text-anchor="middle">9</text>
  <text class="fig-note lowrank-on" x="166" y="70" text-anchor="middle">9</text>
  <text class="fig-note lowrank-on" x="182" y="70" text-anchor="middle">6</text>
  <text class="fig-note" x="118" y="86" text-anchor="middle">0</text>
  <text class="fig-note lowrank-on" x="134" y="86" text-anchor="middle">9</text>
  <text class="fig-note" x="150" y="86" text-anchor="middle">0</text>
  <text class="fig-note lowrank-on" x="166" y="86" text-anchor="middle">9</text>
  <text class="fig-note" x="182" y="86" text-anchor="middle">0</text>
  <text class="fig-note" x="118" y="102" text-anchor="middle">0</text>
  <text class="fig-note lowrank-on" x="134" y="102" text-anchor="middle">9</text>
  <text class="fig-note" x="150" y="102" text-anchor="middle">0</text>
  <text class="fig-note lowrank-on" x="166" y="102" text-anchor="middle">9</text>
  <text class="fig-note" x="182" y="102" text-anchor="middle">0</text>
  <text class="fig-note" x="150" y="126" text-anchor="middle">20 numbers</text>
  <text class="fig-text" x="252" y="16" text-anchor="middle">full: rank 3</text>
  <g data-count="25"><rect data-item class="lowrank-cell" x="212" y="26" width="16" height="16" fill-opacity="0.00"/><rect data-item class="lowrank-cell" x="228" y="26" width="16" height="16" fill-opacity="0.00"/><rect data-item class="lowrank-cell" x="244" y="26" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="260" y="26" width="16" height="16" fill-opacity="0.00"/><rect data-item class="lowrank-cell" x="276" y="26" width="16" height="16" fill-opacity="0.00"/><rect data-item class="lowrank-cell" x="212" y="42" width="16" height="16" fill-opacity="0.00"/><rect data-item class="lowrank-cell" x="228" y="42" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="244" y="42" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="260" y="42" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="276" y="42" width="16" height="16" fill-opacity="0.00"/><rect data-item class="lowrank-cell" x="212" y="58" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="228" y="58" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="244" y="58" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="260" y="58" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="276" y="58" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="212" y="74" width="16" height="16" fill-opacity="0.00"/><rect data-item class="lowrank-cell" x="228" y="74" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="244" y="74" width="16" height="16" fill-opacity="0.00"/><rect data-item class="lowrank-cell" x="260" y="74" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="276" y="74" width="16" height="16" fill-opacity="0.00"/><rect data-item class="lowrank-cell" x="212" y="90" width="16" height="16" fill-opacity="0.00"/><rect data-item class="lowrank-cell" x="228" y="90" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="244" y="90" width="16" height="16" fill-opacity="0.00"/><rect data-item class="lowrank-cell" x="260" y="90" width="16" height="16" fill-opacity="1.00"/><rect data-item class="lowrank-cell" x="276" y="90" width="16" height="16" fill-opacity="0.00"/></g>
  <text class="fig-note" x="220" y="38" text-anchor="middle">0</text>
  <text class="fig-note" x="236" y="38" text-anchor="middle">0</text>
  <text class="fig-note lowrank-on" x="252" y="38" text-anchor="middle">9</text>
  <text class="fig-note" x="268" y="38" text-anchor="middle">0</text>
  <text class="fig-note" x="284" y="38" text-anchor="middle">0</text>
  <text class="fig-note" x="220" y="54" text-anchor="middle">0</text>
  <text class="fig-note lowrank-on" x="236" y="54" text-anchor="middle">9</text>
  <text class="fig-note lowrank-on" x="252" y="54" text-anchor="middle">9</text>
  <text class="fig-note lowrank-on" x="268" y="54" text-anchor="middle">9</text>
  <text class="fig-note" x="284" y="54" text-anchor="middle">0</text>
  <text class="fig-note lowrank-on" x="220" y="70" text-anchor="middle">9</text>
  <text class="fig-note lowrank-on" x="236" y="70" text-anchor="middle">9</text>
  <text class="fig-note lowrank-on" x="252" y="70" text-anchor="middle">9</text>
  <text class="fig-note lowrank-on" x="268" y="70" text-anchor="middle">9</text>
  <text class="fig-note lowrank-on" x="284" y="70" text-anchor="middle">9</text>
  <text class="fig-note" x="220" y="86" text-anchor="middle">0</text>
  <text class="fig-note lowrank-on" x="236" y="86" text-anchor="middle">9</text>
  <text class="fig-note" x="252" y="86" text-anchor="middle">0</text>
  <text class="fig-note lowrank-on" x="268" y="86" text-anchor="middle">9</text>
  <text class="fig-note" x="284" y="86" text-anchor="middle">0</text>
  <text class="fig-note" x="220" y="102" text-anchor="middle">0</text>
  <text class="fig-note lowrank-on" x="236" y="102" text-anchor="middle">9</text>
  <text class="fig-note" x="252" y="102" text-anchor="middle">0</text>
  <text class="fig-note lowrank-on" x="268" y="102" text-anchor="middle">9</text>
  <text class="fig-note" x="284" y="102" text-anchor="middle">0</text>
  <text class="fig-note" x="252" y="126" text-anchor="middle">25 numbers</text>
</svg>
```
