---
title: "[Draft] Why machine learning needs linear algebra"
date: 2026-10-25
description: "A model learns from a table of examples, and that table is a matrix. This is why the maths for machine learning starts with linear algebra, and what each later topic is for."
---

Machine learning starts with a table of examples, one row for each case ([What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/)). Take away the headings and that table is a grid of numbers, which mathematicians call a matrix. Linear algebra is the maths of working with such grids, and that is why a course on the maths behind machine learning begins with it.

## Rules written by hand, and patterns learned from data

Think about how you would write a program that tells whether a number is even or odd. You already know the rule, so you write it down:

```python
n = int(input("Enter a number: "))
if n % 2 == 0:
    print("Even number")
else:
    print("Odd number")
```

If you have not used Python before, this reads much like Java. `input` takes what the user types as text, `int` turns it into an integer, and `n % 2` is the remainder after dividing by 2. When the remainder is 0, the number is even. All the thinking was done by the person who wrote the rule, and the computer only follows it.

Now suppose nobody tells you the rule. You are given a table of numbers instead, along with the answer for some of them. Try to work out the rule from the first six rows, and use it to fill in the last two.

```figure
evenodd
Six numbers with their answers, used for learning, and two whose answers are hidden, used for testing.
```

You probably filled those in without any trouble. The answers are "no" for 7 and "yes" for 8, and the pattern behind them can be written down exactly. Every even number has the form $2m$ and every odd number has the form $2m + 1$, where $m$ is an integer.

| Number | Written as | $m$ whole? | So |
| --- | --- | --- | --- |
| 16 | $2 \times 8$ | yes, 8 | even |
| 5 | $2 \times \tfrac{5}{2}$ | no | not $2m$ |
| 5 | $2 \times 2 + 1$ | yes, 2 | odd |

The second row shows why $m$ has to be a whole number. Any number at all can be written as 2 times something, so without that condition everything would count as even. For the two hidden rows, $7 = 2 \times 3 + 1$ is odd and $8 = 2 \times 4$ is even.

What you just did by eye is what a learning algorithm has to do by calculation. It is given rows with their answers and must find the pattern itself. The rows it learns from are called the **training set**. A few rows are held back, and these are the **test set**. Once the model is trained, it labels the test rows without seeing their answers, and we compare its labels with the true ones to see how well it learned ([Judging a model, and the workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/)).

So in machine learning, the starting point is a data set, where in ordinary programming it was a list of instructions.

> **What the model is given.** This example is easy for you and surprisingly hard for a model that sees only the number, because the answer flips back and forth with every step. Give it the last digit as a separate column and the problem becomes easy. Choosing which columns a model gets to see is called feature engineering ([Data pre-processing: the whole picture](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/)).

## A data set is a matrix

A **matrix** is a set of numbers arranged in rows and columns. Our table is almost one already. We only need to remove the headings and write each answer as a number, 1 for yes and 0 for no, so that a computer can calculate with it.

```figure
matrix
The same eight rows as a matrix, with every answer filled in. One row is one case; the first column is the feature and the second the label. Rows 1 to 6 train the model and rows 7 and 8 test it.
```

It has 8 rows and 2 columns, so we call it an 8 by 2 matrix. Rows are always counted first. A column that the model learns from is a **feature**, and the column of answers is the **label** ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)).

Other tables of data follow the same layout, with one row for each case and one column for each thing we recorded about it. A timetable works this way too. Each row is a session, and the columns hold its start time, end time and subject: 8:20, 10:20, Mathematical Foundations for Machine Learning.

The subject is a word, though, and linear algebra only calculates with numbers. A column like that has to be coded as numbers before it can be part of a matrix. Label encoding and one hot encoding are two ways to do it ([Feature engineering: binning and encoding](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/)).

If you think in Java, picture a `double[][] data`. Then `data[i]` is the record for case `i`, and `data[i][j]` is the value of its feature `j`. A matrix is that same array, together with rules for calculating with it.

A matrix can hold more than a data set. It can also hold a system of equations. When we work out how many of each furniture kit to make, the table of what each kit uses is a matrix ([Systems of equations](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/)), and every system can be written this way ([Matrices and row operations](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/)).

## Where the course is going

Once you see data as a matrix, there are natural questions to ask about it. Are some of its columns redundant? Which columns are alike? Can it be stored in less space? Each part of the course answers one of these.

```figure
map
Each part of the course, on the left, and what it does in machine learning, on the right. The first row, solving linear systems, is the subject of this week.
```

You do not need to understand all of these yet. The rest of this section gives a first look at each one, so that when a topic arrives you know what it is for.

### Solving systems of linear equations

A system of linear equations is a set of equations that must all be true at the same time. You may have solved these with matrices in your engineering degree, but the course starts again from the basics.

There are four steps to it. First we need to know [what "linear" means](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/) and [what a vector is](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/). Then we see [why a system can have one solution, none, or infinitely many](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/). Finally we learn [a method that finds the solutions and counts them](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/).

### Vector spaces, independence and basis

In a large data set, some columns can often be worked out from the others. Here is a small example.

```figure
sales
Sales on four days. In every row the total is the sum of the other two columns, so the total column tells nothing new.
```

If the total column were lost, you could rebuild it from the other two. It is like a computed column stored in a database table: it takes up space but adds no information.

There is a name for this relationship. The total is a **linear combination** of the online and store columns, which means each of them is multiplied by a number and the results are added. Here both numbers happen to be 1. When no column in a set is a linear combination of the others, the set is **linearly independent**. If every column can also be built from that set, it is a **basis**.

So finding a basis is how we find the redundant columns. To get there we first need vector spaces, which are the setting where columns can be added and scaled. Principal component analysis (PCA) later uses the same ideas to turn many columns into a few new ones ([Feature engineering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/)).

### Length, distance and angle

Some columns are not exact copies of each other but still tell nearly the same story. To say how similar two of them are, we draw each column as an arrow ([What a vector is](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/)) and then measure: how long each arrow is, how far apart they are, and what angle lies between them.

The angle is especially useful. Subtract each column's average from it first. After that, two columns that rise and fall together point in nearly the same direction, so the angle between them is small.

### Matrix decompositions

You can write 12 as $2 \times 2 \times 3$, and the smaller numbers tell you something about how 12 is built. A decomposition does the same for a matrix, writing it as a product of simpler matrices.

The course covers two of them, the eigen decomposition and the singular value decomposition (SVD). The SVD is among the most used in machine learning. For now it is enough to recognise the names.

### Matrix approximation

Sometimes a matrix is very large and we are happy with a smaller version that is close enough. Pictures are a good way to see this, because a grey picture is a matrix with one number for each pixel. In the small picture below, 0 is blank and 9 is fully inked.

```figure
lowrank
A made-up 5 by 5 picture of a house, on the right, and two approximations of it. The rank 1 version is a blur. Rank 2 gets the walls and the door right and blurs the roof. Values above 9 are shown as 9.
```

The **rank** of a matrix is the largest number of its rows that are linearly independent, and a later post shows [how to count it](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/). What matters here is that a matrix of low rank can be stored in very little space.

Take rank 1. Such a matrix is one column multiplied by one row. To get the entry in row $i$ and column $j$, you multiply the $i$-th number of the column by the $j$-th number of the row. This is the product that gives the blurred house, after rounding and capping at 9:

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

We stored 10 numbers and got back a rough version of all 25.

To get closer to the original, we add more layers of this kind. An approximation of rank $k$ is $k$ layers added together, so it stores $k$ columns and $k$ rows. The saving is small for our house, but it grows with the picture. A photograph of 1,000 by 1,000 pixels has 1,000,000 numbers. At rank 5 we store only $5 \times (1{,}000 + 1{,}000) = 10{,}000$, which is one hundredth of the space, and in a simple photograph you can often still make out the main objects. The SVD is what finds the best layers to keep.

### Vector calculus and optimization

A model's loss is one number that says how wrong it is, and training means making that number as small as possible. At each step, the weights and biases move in the direction opposite to the gradient, because that is the way the loss falls fastest ([Gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/)).

In a neural network the weights sit in matrices, so ordinary derivatives are not enough. We need the gradient of a function with respect to a vector, of a matrix with respect to a vector, and of a matrix with respect to a matrix. Backpropagation then applies these gradients layer by layer, and automatic differentiation lets the computer work them out for us.

After that comes continuous optimization, the general methods for finding a minimum. It covers the convex case, where the loss is shaped like a single bowl ([The cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/)), and the nonlinear case.

### PCA and support vector machines

The course ends with two methods that bring the earlier parts together.

The first is PCA, which reduces the number of columns using vector spaces and decompositions. The second is the support vector machine (SVM), a classifier that separates two classes with the widest possible gap between them. Finding that gap is an optimization problem. It brings in primal and dual forms, the Karush-Kuhn-Tucker (KKT) conditions, and kernels for the nonlinear version. Each of these terms will be explained when its turn comes.

## Why the maths is worth knowing

You can train a model with one library call and never look at the maths underneath. That works until something goes wrong, and the sales table shows how it can.

Suppose we fit a linear regression to that table with all three columns as features, using the closed form solution ([The closed form solution](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/)). If $X$ is the data matrix, the formula needs the inverse of $X^TX$, where $X^T$, said "X transpose", is $X$ with its rows and columns swapped. An inverse undoes a matrix, just as multiplying by $\tfrac{1}{2}$ undoes multiplying by 2.

But some square matrices have no inverse. They are called singular, and $X^TX$ is one of them here, because the total column is a linear combination of the other two. What you see on the screen depends on the library:

- It may stop with an error about a singular matrix.
- It may return very large weights that swing with small changes in the data.
- It may quietly pick one of infinitely many sets of weights, with no warning at all.

Someone who only knows the library call sees three unrelated problems. With the maths, you see one cause: the columns are linearly dependent. The fix is to drop the total column.

This is what the course is for. The algorithm is built on mathematics, and code is how we run it. If you can explain what the mathematics is doing, you can explain a bug clearly to a client, and you are easier to trust in an interview as well.

## Symbols

| Symbol | Said | Means |
| --- | --- | --- |
| $n$ | "n" | the number the program reads |
| $m$ | "m" | a whole number, in $2m$ and $2m + 1$ |
| $k$ | "k" | the rank of an approximation |
| $X$, $X^T X$ | "X", "X transpose X" | the data matrix, and the matrix the closed form inverts |

## What to remember

- In an ordinary program, a person writes the rule. In machine learning, the algorithm finds the pattern from examples and their answers.
- The examples form a table, with one row for each case, one column for each feature, and a column for the label. The model learns from the training set and is checked on the test set.
- A matrix is numbers arranged in rows and columns, so a data set of numbers is a matrix. Its size is given as rows by columns.
- A column that is a linear combination of others adds no information. Vector spaces, independence and basis are the tools for finding such columns.
- A matrix of rank $k$ can be stored as $k$ columns and $k$ rows, which is why low rank approximations save space.
- Training follows gradients, which come from vector calculus. PCA and SVMs are built from all of these parts.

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
