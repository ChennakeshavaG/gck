---
title: "What a decision tree is"
date: 2026-12-12
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "How a decision tree classifies a row, what boundary it draws, why many trees fit one table, and why the one that fits exactly need not be the one you want."
---

You already know what [classification](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) is: given a row of features, name its class. A decision tree does that with a chain of questions, each about one feature. The answer to one question decides which question is asked next, and the end of the chain names the class.

That should feel familiar. It is the flow chart from school: "if this, go here, else go there." In code, it is a set of nested `if` / `else` blocks, which is how a decision tree was [first named](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) in this course. The difference from hand-written code is that the questions, their order, and their cut-offs are all learned from labelled rows.

This post answers four questions: what a tree looks like, how to read one, what boundary it draws, and why one table allows many trees and which one to want.

## A tree built by common sense

Here are 15 animals, each labelled mammal or not mammal. The original table has eight columns (name, body temperature, skin cover, gives birth, lives in water, flies, has legs, hibernates), but only two columns turn out to matter:

- **Warm-blooded, gives birth:** human, whale, bat, cat, porcupine. All mammals.
- **Warm-blooded, does not give birth:** pigeon, penguin. Not mammals.
- **Cold-blooded, gives birth:** leopard shark. Not a mammal.
- **Cold-blooded, does not give birth:** python, salmon, frog, komodo dragon, turtle, eel, salamander. None are mammals.

Before you look at the figure below, ask yourself: which of the two columns would you ask about first?

A good first question is "warm-blooded?" Every mammal in the table is warm-blooded, so a "no" answer settles things at once: 8 animals, none a mammal, finished. A "yes" answer leaves 7 animals (human, whale, bat, cat, porcupine, pigeon, penguin), and that group is still mixed: pigeon and penguin are birds. So warm-blooded alone is not enough, and one more question is needed on the yes side.

The second question, asked only when the animal is warm-blooded, is "gives birth?" Yes: human, whale, bat, cat, porcupine, all mammals. No: pigeon and penguin, neither a mammal. Both groups now contain a single class, so the tree stops.

```figure
mammals
Fifteen animals sorted by two questions into three groups, with the mammal group highlighted.
```

The tree fits all 15 rows. It asks two questions and uses only two of the eight columns.

Notice the leopard shark. It gives birth, but it is not a mammal. The tree still handles it correctly, because it left at the very first question: the shark is cold-blooded and lands in the "not mammal" leaf without ever being asked about birth.

A node where every row belongs to the same class is called a **pure** node. A node that is still mixed may need another question below it.

One thing to keep in mind: a tree is only as good as its rows. A platypus is warm-blooded, lays eggs, and is a mammal. It is not in the table. This tree would call it "not mammal," because it follows the warm-blooded, does-not-give-birth path and lands among the birds. Common sense picked these two questions; for a real table, a score computed from the rows picks them. That score is the subject of the next posts this week, starting with [entropy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/).

## The parts of a tree

A tree is built from a few named parts.

```figure
parts
A small tree with its parts labelled: root node, branch, internal node, leaf, and depth.
```

A node is a box. An edge (or branch) is the line between two nodes.

| Part | What it does |
| --- | --- |
| Root node | The first question |
| Internal node | A later question |
| Leaf node | Names the class |

The root node has no edges coming in and usually two or more going out. An internal node has one edge in and usually two or more out. A leaf has one edge in and none out.

A branch represents one result of a test. The number of branches equals the number of results: 2 for a yes-or-no question, 3 for a feature with three values if each gets its own branch. ("Usually" two or more: a feature that has only one value among the rows at a node gives one branch, but such a question separates nothing.)

As a special case, a tree of one single node is root and leaf at once: no edges and no question asked.

**Depth** is the most questions on any path from root to leaf. The mammal tree has depth 2, even though 8 animals are settled after just one question. Some books count levels of nodes instead, giving one more; here depth counts questions.

All rows start at the root. Each question divides the rows among its branches. Each row ends in exactly one leaf.

## Reading a tree: the tennis example

Here is a finished tree that decides whether to go outside and play tennis today. It was learned from 14 past days and gets all 14 right (how it was learned is the subject of [a later post this week](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/05-growing-the-whole-tree-with-id3/)). The four [features](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) are Outlook (Sunny, Overcast, Rain), Temperature (Hot, Mild, Cool), Humidity (High, Normal), and Wind (Strong, Weak). The [class](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) is Yes or No.

The tree works like this:

- Outlook is Sunny: ask Humidity. High leads to No. Normal leads to Yes.
- Outlook is Overcast: Yes, at once.
- Outlook is Rain: ask Wind. Strong leads to No. Weak leads to Yes.

The tree has 5 leaves (3 Yes, 2 No) and depth 2. Temperature is never asked. Notice that different branches may ask different features: Humidity appears under Sunny, while Wind appears under Rain.

### Following one day down the tree

Consider a day that is Sunny, Hot, High humidity, and Strong wind. Before you look at the figure, decide: Yes or No, and after how many questions?

Outlook is Sunny, so the tree goes to the left branch. The Overcast and Rain sides no longer matter. Humidity is High, so the tree reaches a leaf: No. Two questions, and the answer is No.

Wind being Strong was never looked at, because Wind is only asked under the Rain branch. Temperature being Hot was never looked at either, because the tree has no node for Temperature at all.

```figure
tennis
The play tennis tree, with the path for a Sunny, High humidity day highlighted.
```

This is why prediction is fast: a row follows one path only, and that path has at most as many questions as the tree's depth.

### Turning the tree into rules

Each path from the root to a Yes leaf gives one rule: its answers joined by "and." All such rules are joined by "or," using $\wedge$ for "and" and $\vee$ for "or":

$$
\begin{aligned}
&(\text{Outlook} = \text{Sunny} \\
&\quad \wedge\ \text{Humidity} = \text{Normal}) \\
&\vee\ (\text{Outlook} = \text{Overcast}) \\
&\vee\ (\text{Outlook} = \text{Rain} \\
&\quad \wedge\ \text{Wind} = \text{Weak})
\end{aligned}
$$

The same method works for No: (Outlook = Sunny $\wedge$ Humidity = High) $\vee$ (Outlook = Rain $\wedge$ Wind = Strong).

The textbook wording is that a tree is a **disjunction of conjunctions**: an or of ands. The rules never overlap, because a row follows exactly one path.

This is why a decision tree is [easy for people to read](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/): the reason for an answer is the path the row took. That holds for small trees. A tree with hundreds of leaves is hard to read.

### The same tree in Java

For a reader who thinks in code, the tennis tree is nothing more than nested `if` / `else` blocks:

```java
static String play(String outlook,
                   String humidity,
                   String wind) {
  if (outlook.equals("Sunny")) {
    if (humidity.equals("Normal")) {
      return "Yes";
    } else {
      return "No";
    }
  } else if (outlook.equals("Overcast")) {
    return "Yes";
  } else {                 // Rain
    if (wind.equals("Weak")) {
      return "Yes";
    } else {
      return "No";
    }
  }
}
```

Calling `play("Sunny", "High", "Strong")` returns `"No"`. There is no temperature parameter, because the tree never asks about it. Each chain of `if` and `else` is one question: the outer one, with its three branches, is the root. Each `return` is a leaf.

## What shape of boundary a tree draws

A [decision boundary](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) is the border between the regions given to each class. [Logistic regression](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/) turns a weighted sum of the features into the chance of a class. With two features and a fixed cut-off, that boundary is one straight line, slanted any way. With more features it is a flat surface. This is true when the features are given as they are, with no squares or products added.

A tree on number features works differently. Each question compares one feature with a cut-off, such as "is $x_1$ below 0.45?" That draws a line at right angles to that feature's axis, so it runs parallel to the other axis. It is never slanted, because each question uses only one feature at a time.

A later question applies only to the rows on its branch, so its cut crosses only that region of the picture. The result is that the regions are rectangles, one per leaf.

```figure
cuts
Twenty-four points classified by a straight line on the left and by two axis-aligned cuts on the right.
```

The left side shows a fitted logistic regression line: 3 of the 24 points, drawn filled, end up on the wrong side. The right side shows a tree. The first cut, $x_1 = 0.45$, runs the whole height of the square. The second cut, $x_2 = 0.4$, applies only in the right-hand part. That gives three leaves: left side, all triangles; lower right, all triangles; upper right, all squares. Zero of 24 wrong.

These points were made to suit a tree. When two classes are divided by a slanted line, one straight line fits better: a tree then needs many small staircase steps ([shown later this week](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/06-using-and-judging-a-decision-tree/)).

For category features such as Outlook, there is no axis and no line to draw. The question simply splits rows by value.

A **nonlinear classifier** is one whose boundary need not be one straight line or flat surface. A decision tree is one. Others include support vector machines with a curved kernel, [random forests and boosting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/02-reinforcement-learning/) (many trees combined), and [neural networks](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/). When the classes are separable by a straight line, or nearly so, logistic regression is the simpler first choice.

## One data set, many trees

Here are ten past loans. The target is whether the borrower defaulted (did not pay back): 3 Yes, 7 No.

| Row | Features | Defaulted? |
| --- | --- | --- |
| 1 | owner, single, 125K | No |
| 2 | not owner, married, 100K | No |
| 3 | not owner, single, 70K | No |
| 4 | owner, married, 120K | No |
| 5 | not owner, divorced, 95K | Yes |
| 6 | not owner, single, 60K | No |
| 7 | owner, divorced, 220K | No |
| 8 | not owner, single, 85K | Yes |
| 9 | not owner, married, 75K | No |
| 10 | not owner, single, 90K | Yes |

The three features are home owner (yes or no), marital status (single, married, divorced), and annual income (a number, in thousands).

A leaf names the most common class among its [training](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) rows. That is the **majority rule**.

```figure
loans
Four trees for the same ten loans, from simplest to most detailed.
```

**(a)** No question at all. One leaf, labelled "no default" because that is the majority of ten. It gets 7 of 10 right, wrong on rows 5, 8, and 10.

**(b)** Ask "home owner?" Yes: rows 1, 4, 7, all No, a pure leaf. No: 7 rows (4 No, 3 Yes), so the majority is No. Both leaves say "no default." Still 7 of 10. The same answers as (a), but now one group is pure.

**(c)** Among the non-owners, ask "married?" Married: rows 2 and 9, both No. Single or divorced: rows 3, 5, 6, 8, 10, which are 3 Yes and 2 No, so the majority is Yes. That gives 8 of 10, wrong on rows 3 and 6. Here single and divorced share one branch; they could also get a branch each.

**(d)** Among the single-or-divorced non-owners, ask "income below 80K?" Yes: rows 3 (70K) and 6 (60K), both No. No: rows 5, 8, and 10, all Yes. That gives 10 of 10. The 80K cut-off works because in that group the No rows have at most 70K and the Yes rows have at least 85K, so any cut-off between them divides the two classes. How a cut-off is chosen in practice is covered in [week 8](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/01-splitting-on-categories-and-numbers/).

Tree (d) has four leaves holding 3, 2, 2, and 3 rows, all pure. But we could also have started with income or marital status and built other trees entirely. There is no single right tree for a table.

## Why not simply take the tree that fits exactly

Before reading on, ask yourself: is the tree that gets 10 of 10 necessarily the best of the four?

Being right on every training row says nothing, by itself, about new rows. Such exact trees are possible whenever no two rows have the same features and different classes; otherwise, no tree can be 100% right on the training data.

Consider an extreme case: 8 students, four yes-or-no features, all 8 rows different. A tree with one leaf per student gets 8 of 8 right. But with four yes-or-no features there are $2^4 = 16$ possible rows, and only 8 were seen. For the other 8, no training row had those features, so nothing in the data backs an answer. If the tree has branches only for the rows it saw, a ninth student may find no branch at all. A list of 8 rows drawn as a tree has learned no pattern.

This is [overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/): following the training rows so closely, noise included, that new rows go wrong. A deeper tree is a more complex model. As it grows, [training error falls, but error on new rows usually falls at first and then rises](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/).

What you want is a smaller tree where each leaf covers several rows, that is nearly right on the training rows and good on new ones. Is (c) or (d) better? Ten rows cannot tell. Tree (d) has two leaves of only two rows each, which is thin evidence. You need labelled rows kept out of training to compare them. How trees are kept small is covered in [week 8](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/03-pre-pruning-and-post-pruning/).

## How many trees there are

Call a yes-or-no feature a **Boolean attribute**. With $n$ Boolean attributes and a yes-or-no class, how many distinct decision trees are there? ("Distinct" means giving different answers on at least one possible row.)

Start with the number of possible rows. Each of $n$ attributes has two choices, so the total is $2^n$. With $n = 4$, that is $2^4 = 16$ rows.

A tree assigns each of those 16 rows a yes or a no. That is two choices made 16 times, giving $2^{16} = 65{,}536$ distinct trees. Every such labelling can be drawn as a tree: ask all four attributes on every path, one leaf per row. So none of the 65,536 is out of reach.

In general the count is $2^{2^n}$.

| $n$ | Distinct trees |
| --- | --- |
| 1 | 4 |
| 2 | 16 |
| 3 | 256 |
| 4 | 65,536 |
| 5 | 4,294,967,296 |

When $n = 1$ the four trees are: always yes, always no, same as the attribute, and its opposite. Counted as drawings rather than by distinct answers, there are even more: the same answers can come from trees with the questions in a different order.

So trying every tree is hopeless beyond a few features.

The practical solution is a **greedy** algorithm: one that takes the best choice at this moment and never goes back to change it. Trees are grown this way. Pick the best question for the rows at the root, then the best question for the rows in each branch, and so on downward.

The price is that a good first question can lead to a larger or worse tree than a different first question would have. The best tree overall is not guaranteed. But the algorithm is fast, and usually good enough.

What "best question" means is a score that measures how mixed the groups are after the split. That score is the subject of the [next post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/).

## When a value is missing

Suppose a new animal's body temperature is not known. Can the mammal tree decide?

No. The walk stops at the root, because neither branch of "warm-blooded?" can be taken. No leaf is reached. In the Java version of the tennis tree, passing `null` as `outlook` would throw a `NullPointerException`. A library may report an error, or it may have its own rule for missing values.

Now suppose some other column is missing, such as skin cover. That is fine: the tree asks only two of the eight columns. Skin cover is never needed. The same thing happens in the tennis tree: Temperature is never used, and Wind is only needed when Outlook is Rain. Calling `play("Sunny", "High", null)` still returns `"No"`, because Wind is never examined on the Sunny branch.

The cure for a missing value that the tree does need is to [fill the gap before predicting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/), using the same procedure and the same fill values as for the training rows, not values computed from the new data. Some tree algorithms handle missing values on their own; that is covered in [week 8](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/07-missing-values-in-a-decision-tree/).

## Symbols

| Symbol | How to say it |
| --- | --- |
| $\wedge$ | "and": both sides must hold |
| $\vee$ | "or": at least one side holds |
| $x_1$, $x_2$ | "x one," "x two": first and second feature |
| $n$ | "n": number of Boolean attributes |
| $2^{2^n}$ | "two to the two to the n": distinct trees for $n$ Boolean attributes, two classes |

## What to remember

A decision tree is a set of learned questions, each about one feature, ending in a class. The parts are root, internal node, leaf, branch, and depth. A pure node has only one class. The tree can be read as an or of ands: one rule per leaf of that class. On number features, cuts run parallel to the axes and carve the picture of two features into rectangles. Many trees fit one table, and the one that is exactly right on the training rows is not the aim, because it may have overfitted. Trees are grown greedily, because there are far too many to try.

## Test yourself

1. Tennis tree. The day is Rain, Cool, Normal, Strong. What is the answer, and which features were looked at?
2. Write as one formula the days on which the tennis tree says No.
3. A new loan applicant: not a home owner, divorced, 72K. What do trees (b), (c), and (d) say?
4. With 3 Boolean attributes and two classes, how many distinct trees are there, and why?
5. A tree is right on all 500 training rows and has 480 leaves. Good?
6. Two classes are divided by a slanted line in two number features. Logistic regression or a small tree?
7. Draw from memory the mammal tree. Label the root, internal node, leaves, depth, and place the leopard shark.

> **Answers.**
> 1. No. Outlook is Rain, so the tree asks Wind. Wind is Strong, so the leaf is No. Two features were looked at: Outlook and Wind. Humidity and Temperature were not used.
> 2. (Outlook = Sunny $\wedge$ Humidity = High) $\vee$ (Outlook = Rain $\wedge$ Wind = Strong).
> 3. (b) Not a home owner, so the "no" branch: No (no default). (c) Not a home owner, not married (divorced): Yes (default). (d) Not a home owner, not married, income 72K which is below 80K: No (no default).
> 4. $2^3 = 8$ possible rows. Each can be labelled yes or no, so $2^8 = 256$ distinct trees.
> 5. Probably overfitted: roughly one training row per leaf. Score it on rows it has not seen.
> 6. Logistic regression. One straight line fits a slanted boundary. A tree would need many small axis-aligned steps to approximate it.
> 7. "Warm-blooded?" is the root node. "Gives birth?" is the internal node under the yes branch. There are three leaves: not mammal (8 animals) under no, not mammal (pigeon, penguin) under gives-birth no, and mammal (5 animals) under gives-birth yes. Depth is 2. The leopard shark is cold-blooded, so it goes left at the root and lands in the first "not mammal" leaf.

## Figures

```html figure=mammals
<svg viewBox="0 0 300 254" role="img" aria-label="A tree of two questions sorts 15 animals. Warm-blooded, no: not mammal, 8 animals. Warm-blooded, yes, then gives birth, no: not mammal, pigeon and penguin. Gives birth, yes: mammal, human, whale, bat, cat and porcupine.">
  <style>.mammals-yes { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); stroke-width: 1.5; }</style>
  <line class="fig-line" x1="150" y1="34" x2="52" y2="76"/>
  <line class="fig-line" x1="150" y1="34" x2="206" y2="76"/>
  <line class="fig-line" x1="206" y1="100" x2="150" y2="142"/>
  <line class="fig-line" x1="206" y1="100" x2="254" y2="142"/>
  <rect class="fig-box" x="100.1" y="10" width="99.8" height="24" rx="3"/>
  <text class="fig-text" x="150" y="26" text-anchor="middle">warm-blooded?</text>
  <rect class="fig-box" x="159.4" y="76" width="93.2" height="24" rx="3"/>
  <text class="fig-text" x="206" y="92" text-anchor="middle">gives birth?</text>
  <text class="fig-note" x="92" y="52" text-anchor="end">no</text>
  <text class="fig-note" x="188" y="52" text-anchor="start">yes</text>
  <text class="fig-note" x="170" y="120" text-anchor="end">no</text>
  <text class="fig-note" x="238" y="120" text-anchor="start">yes</text>
  <rect class="fig-box" x="8" y="76" width="88" height="24" rx="12"/>
  <text class="fig-note" x="52" y="92" text-anchor="middle">not mammal</text>
  <rect class="fig-box" x="106" y="142" width="88" height="24" rx="12"/>
  <text class="fig-note" x="150" y="158" text-anchor="middle">not mammal</text>
  <rect class="mammals-yes" x="214" y="142" width="72" height="24" rx="12"/>
  <text class="fig-text" x="250" y="158" text-anchor="middle">mammal</text>
  <text class="fig-note" x="52" y="118" text-anchor="middle">8 animals</text>
  <text class="fig-note" x="150" y="184" text-anchor="middle">pigeon</text>
  <text class="fig-note" x="150" y="199" text-anchor="middle">penguin</text>
  <text class="fig-note" x="250" y="184" text-anchor="middle">human</text>
  <text class="fig-note" x="250" y="199" text-anchor="middle">whale</text>
  <text class="fig-note" x="250" y="214" text-anchor="middle">bat</text>
  <text class="fig-note" x="250" y="229" text-anchor="middle">cat</text>
  <text class="fig-note" x="250" y="244" text-anchor="middle">porcupine</text>
</svg>
```

```html figure=parts
<svg viewBox="0 0 300 228" role="img" aria-label="A small tree with its parts named. The root node, question 1, is at the top. A branch leads from it to an internal node, question 2, and another to a leaf. Two more leaves hang below question 2. Each leaf holds a class. The depth is 2.">
  <style>.parts-root { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); stroke-width: 1.5; } .parts-link { stroke: var(--muted); stroke-dasharray: 2 2; }</style>
  <line class="fig-line" x1="100" y1="36" x2="46" y2="90"/>
  <line class="fig-line" x1="100" y1="36" x2="146" y2="90"/>
  <line class="fig-line" x1="146" y1="114" x2="100" y2="168"/>
  <line class="fig-line" x1="146" y1="114" x2="192" y2="168"/>
  <rect class="parts-root" x="58" y="12" width="84" height="24" rx="3"/>
  <text class="fig-text" x="100" y="28" text-anchor="middle">question 1</text>
  <rect class="fig-box" x="104" y="90" width="84" height="24" rx="3"/>
  <text class="fig-text" x="146" y="106" text-anchor="middle">question 2</text>
  <rect class="fig-box" x="14" y="90" width="64" height="24" rx="12"/>
  <text class="fig-note" x="46" y="106" text-anchor="middle">class A</text>
  <rect class="fig-box" x="68" y="168" width="64" height="24" rx="12"/>
  <text class="fig-note" x="100" y="184" text-anchor="middle">class B</text>
  <rect class="fig-box" x="160" y="168" width="64" height="24" rx="12"/>
  <text class="fig-note" x="192" y="184" text-anchor="middle">class A</text>
  <text class="fig-note" x="68" y="58" text-anchor="end">no</text>
  <text class="fig-note" x="130" y="58" text-anchor="start">yes</text>
  <text class="fig-note" x="116" y="140" text-anchor="end">no</text>
  <text class="fig-note" x="176" y="140" text-anchor="start">yes</text>
  <line class="parts-link" x1="146" y1="24" x2="204" y2="24"/>
  <text class="fig-text" x="208" y="28" text-anchor="start">root node</text>
  <line class="parts-link" x1="156" y1="54" x2="204" y2="54"/>
  <text class="fig-text" x="208" y="58" text-anchor="start">branch</text>
  <line class="parts-link" x1="192" y1="102" x2="204" y2="102"/>
  <text class="fig-text" x="208" y="106" text-anchor="start">internal node</text>
  <line class="parts-link" x1="228" y1="180" x2="236" y2="180"/>
  <text class="fig-text" x="240" y="184" text-anchor="start">leaf</text>
  <text class="fig-text" x="150" y="216" text-anchor="middle">depth 2: at most two questions</text>
</svg>
```

```html figure=tennis
<svg viewBox="0 0 300 184" role="img" aria-label="The play tennis tree. Outlook Sunny leads to Humidity: High is No, Normal is Yes. Outlook Overcast is Yes. Outlook Rain leads to Wind: Strong is No, Weak is Yes. The path Outlook Sunny, Humidity High, No is highlighted.">
  <style>.tennis-on { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); stroke-width: 1.5; } .tennis-lit { stroke: var(--accent); stroke-width: 2.5; }</style>
  <line class="tennis-lit" x1="150" y1="34" x2="58" y2="80"/>
  <line class="fig-line" x1="150" y1="34" x2="150" y2="80"/>
  <line class="fig-line" x1="150" y1="34" x2="242" y2="80"/>
  <line class="tennis-lit" x1="58" y1="104" x2="30" y2="150"/>
  <line class="fig-line" x1="58" y1="104" x2="90" y2="150"/>
  <line class="fig-line" x1="242" y1="104" x2="212" y2="150"/>
  <line class="fig-line" x1="242" y1="104" x2="272" y2="150"/>
  <rect class="tennis-on" x="114" y="10" width="72" height="24" rx="3"/>
  <text class="fig-text" x="150" y="26" text-anchor="middle">Outlook</text>
  <rect class="tennis-on" x="22" y="80" width="72" height="24" rx="3"/>
  <text class="fig-text" x="58" y="96" text-anchor="middle">Humidity</text>
  <rect class="fig-box" x="217" y="80" width="50" height="24" rx="3"/>
  <text class="fig-note" x="242" y="96" text-anchor="middle">Wind</text>
  <rect class="fig-box" x="130" y="80" width="40" height="24" rx="12"/>
  <text class="fig-note" x="150" y="96" text-anchor="middle">Yes</text>
  <rect class="tennis-on" x="10" y="150" width="40" height="24" rx="12"/>
  <text class="fig-text" x="30" y="166" text-anchor="middle">No</text>
  <rect class="fig-box" x="70" y="150" width="40" height="24" rx="12"/>
  <text class="fig-note" x="90" y="166" text-anchor="middle">Yes</text>
  <rect class="fig-box" x="192" y="150" width="40" height="24" rx="12"/>
  <text class="fig-note" x="212" y="166" text-anchor="middle">No</text>
  <rect class="fig-box" x="252" y="150" width="40" height="24" rx="12"/>
  <text class="fig-note" x="272" y="166" text-anchor="middle">Yes</text>
  <text class="fig-text" x="92" y="54" text-anchor="end">Sunny</text>
  <text class="fig-note" x="154" y="74" text-anchor="start">Overcast</text>
  <text class="fig-note" x="212" y="54" text-anchor="start">Rain</text>
  <text class="fig-text" x="36" y="130" text-anchor="end">High</text>
  <text class="fig-note" x="82" y="130" text-anchor="start">Normal</text>
  <text class="fig-note" x="222" y="130" text-anchor="end">Strong</text>
  <text class="fig-note" x="262" y="130" text-anchor="start">Weak</text>
</svg>
```

```html figure=cuts
<svg viewBox="0 0 300 184" role="img" aria-label="The same 24 points twice, triangles and squares. On the left, the straight line of a logistic regression leaves 3 points on the wrong side, shown filled. On the right a tree makes a vertical cut across the whole square, then a horizontal cut in the right-hand part only, and every point is on the right side.">
  <style>.cuts-mark { fill: var(--bg); stroke: var(--fg); } .cuts-wrong { fill: var(--accent); stroke: var(--accent); } .cuts-edge { stroke: var(--accent); stroke-width: 2; }</style>
  <text class="fig-text" x="76" y="18" text-anchor="middle">one straight line</text>
  <rect class="fig-box" x="12" y="28" width="128" height="128" rx="0"/>
  <line class="cuts-edge" x1="140" y1="138.6" x2="37.6" y2="28"/>
  <path class="cuts-mark" d="M22.2 136.1 L26.7 144.1 L17.7 144.1 z"/>
  <path class="cuts-mark" d="M40.2 113.1 L44.7 121.1 L35.7 121.1 z"/>
  <path class="cuts-mark" d="M58.1 138.7 L62.6 146.7 L53.6 146.7 z"/>
  <path class="cuts-mark" d="M82.4 123.3 L86.9 131.3 L77.9 131.3 z"/>
  <path class="cuts-mark" d="M104.2 138.7 L108.7 146.7 L99.7 146.7 z"/>
  <path class="cuts-wrong" d="M127.2 115.7 L131.7 123.7 L122.7 123.7 z"/>
  <path class="cuts-mark" d="M96.5 110.5 L101 118.5 L92 118.5 z"/>
  <path class="cuts-mark" d="M24.8 84.9 L29.3 92.9 L20.3 92.9 z"/>
  <path class="cuts-mark" d="M50.4 72.1 L54.9 80.1 L45.9 80.1 z"/>
  <path class="cuts-mark" d="M35 51.7 L39.5 59.7 L30.5 59.7 z"/>
  <path class="cuts-wrong" d="M55.5 36.3 L60 44.3 L51 44.3 z"/>
  <path class="cuts-mark" d="M22.2 31.2 L26.7 39.2 L17.7 39.2 z"/>
  <path class="cuts-mark" d="M60.6 92.6 L65.1 100.6 L56.1 100.6 z"/>
  <path class="cuts-mark" d="M122.1 136.1 L126.6 144.1 L117.6 144.1 z"/>
  <rect class="cuts-wrong" x="77.6" y="88.5" width="7" height="7"/>
  <rect class="cuts-mark" x="90.4" y="65.5" width="7" height="7"/>
  <rect class="cuts-mark" x="110.9" y="85.9" width="7" height="7"/>
  <rect class="cuts-mark" x="126.3" y="62.9" width="7" height="7"/>
  <rect class="cuts-mark" x="80.2" y="39.9" width="7" height="7"/>
  <rect class="cuts-mark" x="103.2" y="39.9" width="7" height="7"/>
  <rect class="cuts-mark" x="123.7" y="34.7" width="7" height="7"/>
  <rect class="cuts-mark" x="98.1" y="80.8" width="7" height="7"/>
  <rect class="cuts-mark" x="116" y="50.1" width="7" height="7"/>
  <rect class="cuts-mark" x="76.3" y="62.9" width="7" height="7"/>
  <text class="fig-text" x="224" y="18" text-anchor="middle">two cuts</text>
  <rect class="fig-box" x="160" y="28" width="128" height="128" rx="0"/>
  <line class="cuts-edge" x1="217.6" y1="156" x2="217.6" y2="28"/>
  <line class="cuts-edge" x1="217.6" y1="104.8" x2="288" y2="104.8"/>
  <path class="cuts-mark" d="M170.2 136.1 L174.7 144.1 L165.7 144.1 z"/>
  <path class="cuts-mark" d="M188.2 113.1 L192.7 121.1 L183.7 121.1 z"/>
  <path class="cuts-mark" d="M206.1 138.7 L210.6 146.7 L201.6 146.7 z"/>
  <path class="cuts-mark" d="M230.4 123.3 L234.9 131.3 L225.9 131.3 z"/>
  <path class="cuts-mark" d="M252.2 138.7 L256.7 146.7 L247.7 146.7 z"/>
  <path class="cuts-mark" d="M275.2 115.7 L279.7 123.7 L270.7 123.7 z"/>
  <path class="cuts-mark" d="M244.5 110.5 L249 118.5 L240 118.5 z"/>
  <path class="cuts-mark" d="M172.8 84.9 L177.3 92.9 L168.3 92.9 z"/>
  <path class="cuts-mark" d="M198.4 72.1 L202.9 80.1 L193.9 80.1 z"/>
  <path class="cuts-mark" d="M183 51.7 L187.5 59.7 L178.5 59.7 z"/>
  <path class="cuts-mark" d="M203.5 36.3 L208 44.3 L199 44.3 z"/>
  <path class="cuts-mark" d="M170.2 31.2 L174.7 39.2 L165.7 39.2 z"/>
  <path class="cuts-mark" d="M208.6 92.6 L213.1 100.6 L204.1 100.6 z"/>
  <path class="cuts-mark" d="M270.1 136.1 L274.6 144.1 L265.6 144.1 z"/>
  <rect class="cuts-mark" x="225.6" y="88.5" width="7" height="7"/>
  <rect class="cuts-mark" x="238.4" y="65.5" width="7" height="7"/>
  <rect class="cuts-mark" x="258.9" y="85.9" width="7" height="7"/>
  <rect class="cuts-mark" x="274.3" y="62.9" width="7" height="7"/>
  <rect class="cuts-mark" x="228.2" y="39.9" width="7" height="7"/>
  <rect class="cuts-mark" x="251.2" y="39.9" width="7" height="7"/>
  <rect class="cuts-mark" x="271.7" y="34.7" width="7" height="7"/>
  <rect class="cuts-mark" x="246.1" y="80.8" width="7" height="7"/>
  <rect class="cuts-mark" x="264" y="50.1" width="7" height="7"/>
  <rect class="cuts-mark" x="224.3" y="62.9" width="7" height="7"/>
  <text class="fig-note" x="76" y="174" text-anchor="middle">3 of 24 wrong</text>
  <text class="fig-note" x="224" y="174" text-anchor="middle">0 of 24 wrong</text>
</svg>
```

```html figure=loans
<svg viewBox="0 0 300 464" role="img" aria-label="Four trees for the same ten loans, each one question longer than the last. (a) No question, answer no default, 7 of 10 right. (b) Home owner, both leaves no default, 7 of 10. (c) Home owner, then married, the last leaf default, 8 of 10. (d) Home owner, married, then income below 80K, 10 of 10.">
  <style>.loans-def { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="10" y="19" text-anchor="start">(a) 7 of 10 right</text>
  <rect class="fig-box" x="16" y="28" width="80" height="24" rx="12"/>
  <text class="fig-note" x="56" y="44" text-anchor="middle">no default</text>
  <text class="fig-text" x="10" y="81" text-anchor="start">(b) 7 of 10 right</text>
  <line class="fig-line" x1="102" y1="102" x2="132" y2="102"/>
  <text class="fig-note" x="117" y="98" text-anchor="middle">yes</text>
  <line class="fig-line" x1="56" y1="114" x2="56" y2="126"/>
  <text class="fig-note" x="62" y="124" text-anchor="start">no</text>
  <rect class="fig-box" x="10" y="90" width="92" height="24" rx="3"/>
  <text class="fig-note" x="56" y="106" text-anchor="middle">Home owner?</text>
  <rect class="fig-box" x="132" y="90" width="80" height="24" rx="12"/>
  <text class="fig-note" x="172" y="106" text-anchor="middle">no default</text>
  <rect class="fig-box" x="16" y="126" width="80" height="24" rx="12"/>
  <text class="fig-note" x="56" y="142" text-anchor="middle">no default</text>
  <text class="fig-text" x="10" y="179" text-anchor="start">(c) 8 of 10 right</text>
  <line class="fig-line" x1="102" y1="200" x2="132" y2="200"/>
  <text class="fig-note" x="117" y="196" text-anchor="middle">yes</text>
  <line class="fig-line" x1="56" y1="212" x2="56" y2="224"/>
  <text class="fig-note" x="62" y="222" text-anchor="start">no</text>
  <rect class="fig-box" x="10" y="188" width="92" height="24" rx="3"/>
  <text class="fig-note" x="56" y="204" text-anchor="middle">Home owner?</text>
  <rect class="fig-box" x="132" y="188" width="80" height="24" rx="12"/>
  <text class="fig-note" x="172" y="204" text-anchor="middle">no default</text>
  <line class="fig-line" x1="102" y1="236" x2="132" y2="236"/>
  <text class="fig-note" x="117" y="232" text-anchor="middle">yes</text>
  <line class="fig-line" x1="56" y1="248" x2="56" y2="260"/>
  <text class="fig-note" x="62" y="258" text-anchor="start">no</text>
  <rect class="fig-box" x="10" y="224" width="92" height="24" rx="3"/>
  <text class="fig-note" x="56" y="240" text-anchor="middle">Married?</text>
  <rect class="fig-box" x="132" y="224" width="80" height="24" rx="12"/>
  <text class="fig-note" x="172" y="240" text-anchor="middle">no default</text>
  <rect class="loans-def" x="16" y="260" width="80" height="24" rx="12"/>
  <text class="fig-text" x="56" y="276" text-anchor="middle">default</text>
  <text class="fig-text" x="10" y="313" text-anchor="start">(d) 10 of 10 right</text>
  <line class="fig-line" x1="102" y1="334" x2="132" y2="334"/>
  <text class="fig-note" x="117" y="330" text-anchor="middle">yes</text>
  <line class="fig-line" x1="56" y1="346" x2="56" y2="358"/>
  <text class="fig-note" x="62" y="356" text-anchor="start">no</text>
  <rect class="fig-box" x="10" y="322" width="92" height="24" rx="3"/>
  <text class="fig-note" x="56" y="338" text-anchor="middle">Home owner?</text>
  <rect class="fig-box" x="132" y="322" width="80" height="24" rx="12"/>
  <text class="fig-note" x="172" y="338" text-anchor="middle">no default</text>
  <line class="fig-line" x1="102" y1="370" x2="132" y2="370"/>
  <text class="fig-note" x="117" y="366" text-anchor="middle">yes</text>
  <line class="fig-line" x1="56" y1="382" x2="56" y2="394"/>
  <text class="fig-note" x="62" y="392" text-anchor="start">no</text>
  <rect class="fig-box" x="10" y="358" width="92" height="24" rx="3"/>
  <text class="fig-note" x="56" y="374" text-anchor="middle">Married?</text>
  <rect class="fig-box" x="132" y="358" width="80" height="24" rx="12"/>
  <text class="fig-note" x="172" y="374" text-anchor="middle">no default</text>
  <line class="fig-line" x1="102" y1="406" x2="132" y2="406"/>
  <text class="fig-note" x="117" y="402" text-anchor="middle">yes</text>
  <line class="fig-line" x1="56" y1="418" x2="56" y2="430"/>
  <text class="fig-note" x="62" y="428" text-anchor="start">no</text>
  <rect class="fig-box" x="10" y="394" width="92" height="24" rx="3"/>
  <text class="fig-note" x="56" y="410" text-anchor="middle">Below 80K?</text>
  <rect class="fig-box" x="132" y="394" width="80" height="24" rx="12"/>
  <text class="fig-note" x="172" y="410" text-anchor="middle">no default</text>
  <rect class="loans-def" x="16" y="430" width="80" height="24" rx="12"/>
  <text class="fig-text" x="56" y="446" text-anchor="middle">default</text>
</svg>
```
