---
title: "[Draft] Why machine learning needs linear algebra"
date: 2026-10-25
description: "From a hand-written rule to a learned pattern, and the maths that holds data, compresses images and trains models."
---

## Rules and patterns

Suppose you need a program that tells whether a number is even or odd. In Python you would write it directly:

```python
n = int(input("Enter a number: "))
if n % 2 == 0:
    print("Even number")
else:
    print("Odd number")
```

The program reads a line of text, converts it to an integer with `int()`, and checks the remainder when divided by 2. The `%` operator works the same way as in Java. If the remainder is zero the number is even; otherwise it is odd. You knew the rule before you wrote the code.

Now imagine you did not know the rule. Instead, someone hands you a table of examples: six numbers with their answers, and two more whose answers are hidden.

```figure
evenodd
Numbers with their answers. The first six rows are for learning; the last two are for testing.
```

This is [how machine learning works](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/): instead of writing the rule yourself, you give the computer examples and let it find a pattern. The rows the model learns from are called the **training set**. The rows held back, where the model's answers are compared with the true ones, are the **test set**. (More on [judging a model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/).)

The exact pattern here is straightforward once you see it. A number is even when it equals $2m$ for some whole number $m$, and odd when it equals $2m + 1$. So 16 is even because $16 = 2 \times 8$, and 5 is odd because $5 = 2 \times 2 + 1$. The condition "for some whole number $m$" matters: any number at all can be written as $2 \times \text{something}$ (for instance $5 = 2 \times 2.5$), but $2.5$ is not a whole number, so that does not make 5 even.

One thing to notice: the raw number alone is hard for a model to work with, because the answer alternates (no, yes, no, yes, ...). If you gave the model a second column holding just the last digit, the job becomes much easier. Choosing which columns to give the model is called **feature engineering**, and it is a large part of [preparing data](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/).

## Data as a matrix

Machine learning works with numbers, so the first step is to turn everything into numbers. "Yes" becomes 1 and "no" becomes 0. The table now looks like a grid of numbers arranged in rows and columns. That grid is called a **matrix**.

```figure
matrix
The same eight numbers, with yes/no replaced by 1/0. Each row is one case; the first column is the feature, the second is the label.
```

This matrix has 8 rows and 2 columns, so its size is "8 by 2" (rows first, then columns). The column the model learns from is a **feature**. The column it tries to predict is the **label**. These terms come up throughout [supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/).

If you have worked with Java, you can think of a matrix as a two-dimensional array: `double[][] data`, where `data[i]` is case $i$ and `data[i][j]` is feature $j$ of that case. The difference is that a matrix comes with calculation rules (adding, multiplying, transposing) that a bare array does not.

Real data sets have more columns than two. Consider a timetable: each row is a session, and the columns might be the start time (8:20), end time (10:20), and subject ("Mathematical Foundations for Machine Learning"). The subject column holds words, not numbers, so it needs to be converted. Two common ways are label encoding and one-hot encoding, covered in [feature engineering: binning and encoding](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/).

Matrices hold more than data sets. A system of linear equations, the kind where several conditions must all be true at the same time, can be written as a matrix too. The course covers this starting with a [furniture-kits example](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/) and then moves to the [matrix form of any system](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/).

## What the course covers, and why

The course is built around seven topics. Each one has a specific use in machine learning.

```figure
map
The seven topics and what each one is used for. This week covers linear systems, highlighted at the top.
```

Here is what each topic is about and where it leads.

**Linear systems.** A linear system is a set of equations that must all hold at the same time. "Linear" means each variable is only multiplied by a number, and the results are added. No variable is squared, put inside a function such as a sine, or multiplied by another variable. The course starts here, starting from the basics that many engineering graduates have already seen. It covers what ["linear" means](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/), what a [vector](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/) is, whether a system has [one solution, no solution, or infinitely many](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/), and a method that [finds and counts the solutions](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/).

**Vector spaces, independence, and basis.** This is about spotting redundant columns. Consider four days of sales data:

```figure
sales
Sales on four days. The total column is highlighted because it equals online plus store in every row.
```

The total column adds nothing new: it is always online + store. If you know the first two columns, you can calculate the third. In linear algebra, a column made by multiplying other columns by numbers and adding the results is called a **linear combination** of them. Here the total equals $1 \times \text{online} + 1 \times \text{store}$: a linear combination with both multipliers equal to 1.

Columns are **linearly independent** when none of them can be written as a combination of the others. A **basis** is a set of independent columns that is large enough to build every other column from. The setting where you add and scale columns this way is called a **vector space**.

If you work with databases, the analogy is a stored computed column: it takes up space but carries no information that the other columns did not already have. In machine learning, a technique called PCA (principal component analysis) uses this idea to replace many columns with a smaller set of new ones, keeping most of the information. (PCA is a form of [feature engineering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/).)

**Length, distance, and angle.** These let you measure how similar two columns are. If you treat each column as an arrow (the [vector](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/) idea again), the angle between two arrows tells you whether the columns rise and fall together. Before measuring that angle, you subtract each column's average so the comparison is fair.

**Decompositions.** A decomposition breaks a matrix into a product of simpler matrices, the same way you break 12 into $2 \times 2 \times 3$. Two decompositions come up often in machine learning: eigen decomposition and singular value decomposition (SVD). SVD is among the most widely used tools in the field. The names are enough for now; the course builds up to them.

**Approximation.** This is about making a smaller, close-enough version of something. Think of a greyscale picture as a matrix: one number per pixel, where 0 is blank and 9 is full ink.

```figure
lowrank
A 5-by-5 house picture at three levels of detail. Rank 1 is a blur, stored with 10 numbers. Rank 2 gets the walls and door right but blurs the roof, stored with 20. The full picture needs rank 3 and all 25 numbers.
```

The word **rank** here means the largest number of linearly independent rows in the matrix. (Counting it is what [this later post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/) is about.) A rank-1 matrix is one column times one row. Each entry at position $(i, j)$ is just the $i$-th value of the column multiplied by the $j$-th value of the row. For the house picture, the rank-1 approximation looks like this:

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

(The results are rounded, and values above 9 are shown as 9.) That is a blur, but it took only 10 numbers to store (5 in the column plus 5 in the row) instead of 25.

A rank-$k$ approximation adds $k$ such layers, so it stores $k$ columns and $k$ rows. For a photo that is 1,000 pixels by 1,000 pixels, a rank-5 approximation needs $5 \times (1{,}000 + 1{,}000) = 10{,}000$ numbers instead of $1{,}000{,}000$. That is 1% of the original, and for a simple photo the main objects are often still visible. SVD is the tool that finds the best layers.

**Vector calculus and optimization.** When a model makes predictions, its errors are summed up into a single number called the **loss**. Training means adjusting the model's settings to make the loss as small as possible. The adjustments use the **gradient**, which is the direction in which the loss rises fastest. Each step moves the settings the opposite way, because that is where the loss drops fastest. (More on [gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/).)

In a neural network, the settings (called weights and biases) are stored in matrices. Computing the gradient means taking derivatives with respect to vectors and matrices, not single numbers. Backpropagation works out these gradients layer by layer. Automatic differentiation lets a computer handle the work. The course then covers two kinds of optimization: convex, where the loss is shaped like [a single bowl](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/), and general nonlinear, where the shape can be more complicated.

**PCA and SVMs.** These come at the end of the course and combine everything before them. PCA reduces columns using vector spaces and decompositions. SVMs (support vector machines) classify data by finding the widest gap between two classes. SVMs involve an optimization problem with primal and dual forms, Karush-Kuhn-Tucker (KKT) conditions, and kernels for nonlinear boundaries. These are names to file away for now.

## Why understand the maths when a library does the work

Most machine learning code looks like a library call: you pass in data and get a result. The library runs an algorithm, the algorithm is built on maths, and the code is how that maths is executed. So why learn what happens inside?

Consider running linear regression on the sales table, using all three columns (online, store, total) as features. The [closed-form solution](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/) needs the inverse of $X^T X$, where $X$ is the data matrix and $X^T$ is $X$ transposed (rows and columns swapped). An inverse undoes a matrix the way $1/2$ undoes multiplication by 2. A square matrix that has no inverse is called **singular**.

Here is the problem: the total column is a linear combination of the other two. That makes $X^T X$ singular. A library that hits this might stop with a "singular matrix" error. Or it might give very large weights that swing wildly with small changes in the data. Or it might silently pick one of infinitely many weight sets and return it without warning.

If you understand the maths, the cause is clear: the columns are linearly dependent. The fix is to drop the total column. Without that understanding, you are left guessing at an error message.

An engineer who can explain the maths behind a result is trusted more in interviews and by clients. When something goes wrong, they can find the reason instead of trying things at random.

## Symbols used in this post

| Symbol | Meaning |
| --- | --- |
| $n$ | the number the program reads |
| $m$ | a whole number used to define even ($2m$) and odd ($2m + 1$) |
| $k$ | rank of the approximation |
| $X$ | a data matrix |
| $X^T X$ | $X$ transposed, multiplied by $X$; appears in the closed-form solution |

## What to remember

- Machine learning finds patterns from examples instead of using rules written by hand.
- A data set is a matrix: rows are cases, columns are features, and one column is the label.
- A column that can be built from other columns adds no information and can cause errors.
- A matrix can be approximated by a few layers, each one a column times a row. The rank tells you how many layers the full matrix needs.
- Training a model means stepping in the direction opposite to the gradient, to lower the loss. The gradient is a derivative with respect to vectors and matrices, not single numbers.
- Understanding the maths lets you explain what a library does, spot why it fails, and fix the cause.

## Test yourself

1. A hand-written rule and a learned model both classify numbers as even or odd. What is the difference in how they arrive at the answer?

2. A data set has 500 rows and 7 columns, where the last column is the label. What is the size of the matrix, and how many features does it have?

3. Someone claims that 21 is even because $21 = 2 \times 10.5$. What is wrong with this argument?

4. A table has four columns: width in metres, width in centimetres, height in metres, and area in square metres. Which column is redundant, and why? Can you build a dependent column using multipliers other than 1?

5. A photo is 600 pixels wide and 800 pixels tall. How many numbers does a rank-10 approximation store, and how does that compare to the full picture?

6. What are gradients used for in training a model?

> **Answers.**
>
> 1. The hand-written rule is coded directly by the programmer (check the remainder when divided by 2). The learned model is given examples (the training set) and finds the pattern on its own. The programmer never writes the classification logic.
>
> 2. The matrix is 500 by 7. It has 6 features (the first 6 columns); the 7th column is the label.
>
> 3. The definition requires $m$ to be a whole number. Since $10.5$ is not a whole number, writing $21 = 2 \times 10.5$ does not satisfy the form $2m$. In fact $21 = 2 \times 10 + 1$, so 21 is odd.
>
> 4. One of the two width columns is redundant: width in centimetres equals width in metres times 100. It is a linear combination of another column, with multiplier 100 instead of 1. Another dependent column would be $2 \times \text{width} + 3 \times \text{height}$, both in metres. Area ($\text{width} \times \text{height}$) is in general not a linear combination, because it multiplies two columns together, so it is not redundant in the linear algebra sense.
>
> 5. A rank-10 approximation stores $10 \times (600 + 800) = 14{,}000$ numbers. The full picture has $600 \times 800 = 480{,}000$ numbers. That is about 2.9%, roughly 3% of the original.
>
> 6. The gradient gives the direction in which the loss rises fastest. Each training step moves the weights and biases the opposite way, to make the loss as small as possible.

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
