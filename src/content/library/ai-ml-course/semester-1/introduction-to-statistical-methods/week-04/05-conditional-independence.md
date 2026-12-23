---
title: "[Draft] Conditional independence, and the product rule for features given the class"
date: 2026-11-21
description: "When a third fact makes one variable say nothing more about another, and why assuming this of the features, given the class, lets a classifier multiply one probability per feature in place of counting every combination of features."
---

A classifier built on Bayes' theorem takes the class as the hypothesis and all the features of a row together as the evidence ([Prior, likelihood, posterior and evidence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/)). With one feature, the probabilities it needs can be counted from a table ([Bayes' theorem from a table of counts](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/)). With many features the table needs a cell for every combination of their values, and most cells stay empty. The **Naive Bayes classifier** gets round this with one assumption: the features are conditionally independent of one another, given the class. The probabilities it has to estimate then fall from one per combination of feature values to one small table per feature. It is a classifier, listed in the table of [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/), and it works well on text, where each word is a feature ([What real data looks like](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/)). One kind of it, Gaussian Naive Bayes, was named in [Data pre-processing: the whole picture](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/). The classifier itself and the reason for its name are in [Why Naive Bayes assumes conditional independence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/01-why-naive-bayes-assumes-conditional-independence/), and its steps are in [The Naive Bayes classifier](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/).

## Rain, thunder and lightning

The tables below are made-up counts for 100 days: whether it rained and whether there was thunder, first over all the days and then over the 20 days with lightning only. Before reading the notes under each table, work out from the counts whether knowing it rained changes the chance of thunder.

```figure
storm
All 100 days, made-up counts. Rain raises the chance of thunder from 0.15 over all days to 0.375 on rainy days.
```

The second table keeps only the 20 days with lightning, and asks the same question of them.

```figure
lightning
The 20 lightning days. Thunder comes on 12 of the 16 rainy ones, 0.75, the same share as over all 20.
```

Over all the days, rain and thunder are dependent: rainy days are more often stormy days, and storms bring lightning. Among the lightning days, rain changes nothing. Thunder follows three lightning days in four whether it rained or not: 12 of the 16 rainy ones, and 3 of the 4 dry ones. On the 80 days without lightning there is no thunder at all, rain or no rain (16 rainy days and 64 dry, none with thunder). So once it is known whether there was lightning, also knowing whether it rained does not change the chance of thunder. This is what it means for thunder to be conditionally independent of rain, given lightning.

## The definition

A conditional probability is a share of the condition: $P(B \mid A) = P(A \cap B)/P(A)$, the part of $A$ that is also in $B$ ([Conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/)). A comma on either side of the bar means "and", an intersection: $P(X \mid Y, Z)$ is $P(X \mid Y \cap Z)$, the chance of $X$ when both $Y$ and $Z$ are known, and $P(X, Y \mid Z)$ is $P(X \cap Y \mid Z)$, the chance of $X$ and $Y$ together, given $Z$.

$X$ is **conditionally independent** of $Y$ given $Z$ when

$$
\begin{aligned}
&P(X = x_i \mid Y = y_j, Z = z_k) \\
&\qquad = P(X = x_i \mid Z = z_k)
\end{aligned}
$$

for all $i$, $j$ and $k$. Here $X$, $Y$ and $Z$ are random variables: quantities whose value depends on the outcome, such as thunder, which is yes or no on each day. $X = x_i$ reads "$X$ takes the value $x_i$" (week 5 defines random variables properly). "For all $i$, $j$ and $k$" asks for the equation at every combination of values: rain and no rain, lightning and no lightning, thunder and no thunder. The storm counts pass at every one: with lightning, thunder is 0.75 on rainy and dry days alike, and without lightning it is 0 on both. In short,

$$
P(X \mid Y, Z) = P(X \mid Z)
$$

which says that once $Z$ is known, $Y$ adds nothing about $X$, whether $Y$ happens or not. Read as a lookup table of thunder chances keyed on (rain, lightning), the definition says that every pair of entries with the same lightning value holds the same chance, so the key can drop rain.

## Two examples, and why Y drops out

Two everyday cases fit the pattern, each with $Y$ dropped:

$$
\begin{aligned}
&P(\text{Thunder} \mid \text{Rain}, \text{Lightning}) \\
&\quad = P(\text{Thunder} \mid \text{Lightning}) \\[6pt]
&P(\text{Flu} \mid \text{Fever}, \text{Blood test}) \\
&\quad = P(\text{Flu} \mid \text{Blood test})
\end{aligned}
$$

Thunder comes from lightning, so once lightning is known, rain says nothing more about thunder. In the second, $X$ is having flu, $Y$ is a fever and $Z$ the result of a blood test for flu: the result tells whether there is flu, and the fever adds nothing once it is known. That holds if the test settles the question. A real test is sometimes wrong, and then a fever still adds a little.

This raises the question why rain may be dropped at all, when thunder and rain plainly go together. Conditional independence does not say they are unrelated. They come together because both come with storms, which the first table shows. It says that once lightning is known, rain adds nothing about thunder. The figure changes how often lightning storms bring rain and keeps the thunder counts and the 80 days without lightning.

```figure
settings
The storm counts at three settings of how often lightning days are rainy; the 80 days without lightning stay as they were. Thunder given rain (filled bar) moves with the setting and stays above 0.15, its value over all days. Thunder given rain and lightning (outlined bar) is 0.75 every time.
```

How strongly rain and thunder go together depends on the weather; the conditional independence given lightning does not. This is the shape of the confounder of [Where machine learning is used](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/), a hidden common cause behind two things that go together. Rain and thunder are linked through the storm, and once the storm's lightning is known, rain tells nothing more about thunder.

## Independent and conditionally independent are different

Neither implies the other. Rain and thunder are dependent, yet conditionally independent given lightning. The reverse also happens. Toss two fair coins, and let $A$ be "the first is heads", $B$ "the second is heads" and $C$ "the two landed the same way". $A$ and $B$ are independent, $P(B \mid A) = \frac{1}{2} = P(B)$ ([Independent events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/)). Given $C$, the first coin fixes the second:

$$
\begin{aligned}
P(B \mid C) &= \frac{P(\text{HH})}{P(C)} \\
&= \frac{1/4}{1/2} = \frac{1}{2} \\[6pt]
P(B \mid A, C) &= \frac{P(\text{HH})}{P(\text{HH})} = 1
\end{aligned}
$$

So $A$ and $B$ are independent but not conditionally independent given $C$. The same three events showed, in [The multiplication rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/), that independence in pairs is not enough for three events.

```figure
twobytwo
A pair of variables can be independent or not, and conditionally independent given Z or not. Rain and thunder, and the two coins, sit in opposite corners; the other two combinations also occur.
```

The relation reads both ways. If $Y$ adds nothing about $X$ once $Z$ is known, then $X$ adds nothing about $Y$ once $Z$ is known: both statements come to the product form derived below, with $Z$ as the condition.

## The letters move to features and a class

In a classifier the variables are features $X_1, X_2$ and a class $Y$. Taking $X = X_1$, $Y = X_2$ and $Z = Y$, the definition becomes

$$
P(X_1 \mid X_2, Y) = P(X_1 \mid Y)
$$

which says that once the class is known, the feature $X_2$ adds nothing about the feature $X_1$. The letter $Y$ changes its part: in the definition it was the variable dropped, and here it is the condition kept.

```figure
letters
The same pattern in new letters. The class Y takes the place of Z, the condition kept, and the feature X2 is the one dropped.
```

## The multiplication rule, given the class

The two-event rule of [The multiplication rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/), $P(A \cap B) = P(A \mid B)\,P(B)$, still holds when every probability in it is also conditioned on one more event. With $Y$ as that event, the "and" now sits on the left of the bar: $P(X_1, X_2 \mid Y)$ is the chance of $X_1$ and $X_2$ together, given $Y$.

$$
\begin{aligned}
&P(X_1, X_2 \mid Y) \\
&\quad = P(X_1 \mid X_2, Y)\,P(X_2 \mid Y)
\end{aligned}
$$

This needs no assumption about the features, only $P(X_2 \cap Y) > 0$ so that every fraction is defined. The proof writes each conditional probability out by the definition $P(A \mid B) = P(A \cap B)/P(B)$, with different events as $A$ and $B$, and starts with the right side (RHS in the figures).

```figure
proof
Each factor of the right side written out by the definition, a comma meaning and. In the product the two P(X2, Y) cancel.
```

That leaves the left side (LHS). Before reading the next figure, write $P(X_1, X_2 \mid Y)$ with the same definition, taking $X_1 \cap X_2$ as $A$ and $Y$ as $B$.

```figure
proofend
What is left of the right side, and the left side by the definition: both are P(X1, X2, Y) over P(Y), so the rule holds.
```

## Adding the assumption

The rule holds for any features. The assumption changes only its first factor: if $X_1$ is conditionally independent of $X_2$ given $Y$, then $X_2$ drops out of that factor's condition.

$$
\begin{aligned}
&P(X_1, X_2 \mid Y) \\
&\quad = P(X_1 \mid X_2, Y)\,P(X_2 \mid Y) \\
&\quad = P(X_1 \mid Y)\,P(X_2 \mid Y)
\end{aligned}
$$

Within one class, the chance of two features together is the product of their separate chances within that class. This is the formula the Naive Bayes classifier uses throughout.

$X_2$ leaves the first factor because $X_1$ and $X_2$ are conditionally independent given $Y$, and for no other reason. The assumption is about the two features within a class. It does not make $X_2$ and $Y$ independent: the second factor, $P(X_2 \mid Y)$, stays, and a feature independent of the class would say nothing about the class, so a classifier would have no use for it.

## Any number of features

For $n$ features the product has one factor per feature:

$$
\begin{aligned}
&P(X_1, \dots, X_n \mid Y) \\
&\qquad = \prod_{j=1}^{n} P(X_j \mid Y)
\end{aligned}
$$

The sign $\prod$ is a capital pi, the product sign. It multiplies, as $\sum$ adds: here the factors for $j = 1$ to $n$, so $\prod_{j=1}^{n} P(X_j \mid Y)$ is $P(X_1 \mid Y)$ times $P(X_2 \mid Y)$, and so on up to $P(X_n \mid Y)$. It follows in two steps. The multiplication rule for $n$ events, with every probability also conditioned on $Y$, gives the first line below, each feature given all the features after it and the class. The assumption for $n$ features is that, given $Y$, each feature is conditionally independent of the others taken together, so each condition shrinks to $Y$ alone:

$$
\begin{aligned}
&P(X_1, \dots, X_n \mid Y) \\
&\quad = P(X_1 \mid X_2, \dots, X_n, Y) \\
&\qquad \times P(X_2 \mid X_3, \dots, X_n, Y) \\
&\qquad \times \cdots \times P(X_n \mid Y) \\
&\quad = P(X_1 \mid Y) \cdots P(X_n \mid Y)
\end{aligned}
$$

## Why assume it: fewer numbers to estimate

Each probability a model has to estimate from the data is a parameter, a number learned in training ([Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/)). Without the assumption, $P(X_1, \dots, X_n \mid Y)$ needs a probability for every combination of feature values in each class: the grid of [Bayes' theorem from a table of counts](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/), with one cell per combination, where 14 days left most of the 36 cells empty, and each class needs its own probability for all 36. With the assumption, one small table per feature and class is enough, and each is filled from all the rows of its class. For three yes-or-no features and a yes-or-no class, describing $P(X_1, X_2, X_3 \mid Y)$ and $P(Y)$ takes 15 numbers without the assumption and 7 with it, and the gap widens quickly as features are added. How those counts come out is worked in [Why Naive Bayes assumes conditional independence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/01-why-naive-bayes-assumes-conditional-independence/).

## A real example: house prices

Data on houses sold has columns such as the house number, the length, the breadth, the area in square feet, the location and the price. The price is the value to predict, the dependent variable of [Linear regression: the line, the hypothesis and its parameters](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/). The price depends on the area, and the area is the length times the breadth. If the size of a house affects its price only through the area, then once the area is known, the length tells nothing more about the price. Without an area column, the price would need both the length and the breadth. With Length as $X$, Price as $Y$ and Area as $Z$, the definition reads

$$
\begin{aligned}
&P(\text{Length} \mid \text{Price}, \text{Area}) \\
&\qquad = P(\text{Length} \mid \text{Area})
\end{aligned}
$$

and, read the other way round,

$$
\begin{aligned}
&P(\text{Price} \mid \text{Length}, \text{Area}) \\
&\qquad = P(\text{Price} \mid \text{Area})
\end{aligned}
$$

In the figure an arrow runs from a value to what depends on it.

```figure
estate
Top: with Area known, Length adds nothing about Price, and the conditional independence holds. Bottom: with Price known, Length and Area still go together, since Area is computed from Length, so the kind Naive Bayes needs fails.
```

The obvious objection is that length and area are dependent, so they are not independent features. For the Naive Bayes assumption the objection is right. Naive Bayes conditions on the class, and its class has to be a category, so the price would first be put into bands such as cheap, middle and dear. Within one band a longer house still tends to have a larger area, so length and area are not conditionally independent given the price. Both readings are correct; they condition on different things, the area in the first and the price in the second.

A redundant feature, one that can be worked out from others ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)), is the extreme case. With length and breadth in the table, the area is redundant, and Naive Bayes, which multiplies one factor per feature, counts the same evidence about size twice.

## Three kinds of independence

Three ideas in these notes are called independence.

| Kind, and of what | Holds when |
| --- | --- |
| Independent: two events | one says nothing about the other |
| Conditionally independent: two variables, given a third | one says nothing more about the other once the third is known |
| Linearly independent: vectors | no vector is a linear combination of the others |

The third is from [Linear combinations and linear independence](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence/). All three ask whether something adds anything beyond what is already there, and a redundant column can break more than one: height in centimetres and height in inches are linearly dependent columns and also break the Naive Bayes assumption. They differ in what they apply to. Linear independence is about vectors and exact linear combinations, while area, length times breadth, is a product, not a linear combination. Columns of length, breadth and area can therefore be linearly independent while the area is still redundant.

## What to remember

- $X$ is conditionally independent of $Y$ given $Z$ when $P(X \mid Y, Z) = P(X \mid Z)$ for every value of each: once $Z$ is known, $Y$ adds nothing about $X$.
- Conditional independence does not mean unrelated. Rain and thunder go together, and given lightning, rain adds nothing about thunder.
- Independence and conditional independence are different, and neither implies the other.
- The multiplication rule given the class holds for any features. Conditional independence given the class turns its factor $P(X_1 \mid X_2, Y)$ into $P(X_1 \mid Y)$, so within a class the chance of the features together is the product of their separate chances: $\prod_{j} P(X_j \mid Y)$ for $n$ features.
- The assumption is about the features within a class. A feature is not assumed independent of the class.
- The Naive Bayes classifier makes this assumption so that it estimates one small table per feature, not one probability per combination of features: 15 numbers against 7 for three yes-or-no features.

## Test yourself

1. In another town there were 10 days with lightning. It rained on 6 of them, with thunder on 3; on the 4 dry ones there was thunder on 2. Is thunder conditionally independent of rain on these lightning days?
2. Over all emails, those that contain "offer" contain "free" more often than the rest. Within spam alone, and within ham (genuine mail) alone, whether an email contains "offer" says nothing about "free". Are the two words independent? Are they conditionally independent given the class? Which of the two does Naive Bayes need?
3. Find the error: "In $P(X_1 \mid X_2, Y) = P(X_1 \mid Y)$, $X_2$ can be dropped because $X_2$ and $Y$ are independent."
4. Write $P(X_1, X_2, X_3 \mid Y)$ by the multiplication rule for three events, every probability also conditioned on $Y$. Then apply the assumption, and find its value when $P(X_1 \mid Y) = 0.6$, $P(X_2 \mid Y) = 0.4$ and $P(X_3 \mid Y) = 0.5$.
5. Two fair coins are tossed. Let $A$ be "the first is heads" and $B$ "the second is heads", and let $D$ be "at least one is heads". Are $A$ and $B$ conditionally independent given $D$?
6. Sketch the house example from memory: length, breadth, area and price, with arrows. Mark the conditional independence that holds, and the one Naive Bayes would need, and say why the second fails.

> **Answers.**
>
> 1. Thunder given rain is $\frac{3}{6} = 0.5$, given no rain $\frac{2}{4} = 0.5$, and over all 10 days $\frac{5}{10} = 0.5$. Rain changes nothing, so on these days it is. The definition also asks the same of the days without lightning, which the question does not give.
> 2. They are dependent, since "offer" raises the chance of "free" over all emails. They are conditionally independent given the class. Naive Bayes needs the second.
> 3. $X_2$ drops out because $X_1$ and $X_2$ are conditionally independent given $Y$. $X_2$ and $Y$ are not assumed independent: if they were, $P(X_2 \mid Y)$ would equal $P(X_2)$, and the feature would say nothing about the class.
> 4. The rule gives $P(X_1 \mid X_2, X_3, Y)$ times $P(X_2 \mid X_3, Y)$ times $P(X_3 \mid Y)$. With the assumption the first two factors become $P(X_1 \mid Y)$ and $P(X_2 \mid Y)$, so the value is $0.6 \times 0.4 \times 0.5 = 0.12$.
> 5. No. $D$ holds HH, HT and TH, so $P(B \mid D) = \frac{2/4}{3/4} = \frac{2}{3}$. Given $A$ as well, the outcomes are HH and HT, so $P(B \mid A, D) = \frac{1/4}{2/4} = \frac{1}{2}$. The two differ.
> 6. Length and breadth each have an arrow to area, and area has an arrow to price. Given the area, length adds nothing about the price: that holds. Naive Bayes would need length and area to be conditionally independent given the price (in bands), and they are not, because the area is computed from the length.

## Figures

```html figure=storm
<svg viewBox="0 0 300 144" role="img" aria-label="A table of made-up counts for 100 days. Rain and thunder 12, rain and no thunder 20, rain total 32. No rain and thunder 3, no rain and no thunder 65, total 68. Thunder 15, no thunder 85, 100 days. Thunder given rain is 12 of 32, 0.375, against 15 of 100, 0.15, over all days.">
  <style>.storm-hi { fill: none; stroke: var(--accent); stroke-width: 1.5; } .storm-base { fill: none; stroke: var(--fg); stroke-dasharray: 3 2; } .storm-acc { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="12">all 100 days</text>
  <text class="fig-note" x="100" y="32" text-anchor="middle">thunder</text>
  <text class="fig-note" x="176" y="32" text-anchor="middle">no thunder</text>
  <text class="fig-note" x="252" y="32" text-anchor="middle">total</text>
  <path class="fig-line" d="M8 38 H292"/>
  <text class="fig-note" x="8" y="54">rain</text>
  <rect class="storm-hi" x="76" y="41" width="48" height="18" rx="3"/>
  <text class="fig-text" x="100" y="54" text-anchor="middle">12</text>
  <text class="fig-note" x="176" y="54" text-anchor="middle">20</text>
  <rect class="storm-hi" x="228" y="41" width="48" height="18" rx="3"/>
  <text class="fig-text" x="252" y="54" text-anchor="middle">32</text>
  <text class="fig-note" x="8" y="74">no rain</text>
  <text class="fig-note" x="100" y="74" text-anchor="middle">3</text>
  <text class="fig-note" x="176" y="74" text-anchor="middle">65</text>
  <text class="fig-note" x="252" y="74" text-anchor="middle">68</text>
  <path class="fig-line" d="M8 80 H292"/>
  <text class="fig-note" x="8" y="94">total</text>
  <rect class="storm-base" x="76" y="81" width="48" height="18" rx="3"/>
  <text class="fig-text" x="100" y="94" text-anchor="middle">15</text>
  <text class="fig-note" x="176" y="94" text-anchor="middle">85</text>
  <rect class="storm-base" x="228" y="81" width="48" height="18" rx="3"/>
  <text class="fig-text" x="252" y="94" text-anchor="middle">100</text>
  <text class="fig-text storm-acc" x="8" y="120">given rain: 12/32 = 0.375</text>
  <text class="fig-text" x="8" y="136">all days: 15/100 = 0.15</text>
</svg>
```

```html figure=lightning
<svg viewBox="0 0 300 144" role="img" aria-label="The same counts for the 20 lightning days only. Rain and thunder 12, rain and no thunder 4, total 16. No rain and thunder 3, no rain and no thunder 1, total 4. Thunder 15, no thunder 5, 20 days. Thunder given rain is 12 of 16, 0.75, the same as 15 of 20 over all lightning days.">
  <style>.lightning-hi { fill: none; stroke: var(--accent); stroke-width: 1.5; } .lightning-base { fill: none; stroke: var(--fg); stroke-dasharray: 3 2; } .lightning-acc { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="12">lightning days</text>
  <text class="fig-note" x="100" y="32" text-anchor="middle">thunder</text>
  <text class="fig-note" x="176" y="32" text-anchor="middle">no thunder</text>
  <text class="fig-note" x="252" y="32" text-anchor="middle">total</text>
  <path class="fig-line" d="M8 38 H292"/>
  <text class="fig-note" x="8" y="54">rain</text>
  <rect class="lightning-hi" x="76" y="41" width="48" height="18" rx="3"/>
  <text class="fig-text" x="100" y="54" text-anchor="middle">12</text>
  <text class="fig-note" x="176" y="54" text-anchor="middle">4</text>
  <rect class="lightning-hi" x="228" y="41" width="48" height="18" rx="3"/>
  <text class="fig-text" x="252" y="54" text-anchor="middle">16</text>
  <text class="fig-note" x="8" y="74">no rain</text>
  <text class="fig-note" x="100" y="74" text-anchor="middle">3</text>
  <text class="fig-note" x="176" y="74" text-anchor="middle">1</text>
  <text class="fig-note" x="252" y="74" text-anchor="middle">4</text>
  <path class="fig-line" d="M8 80 H292"/>
  <text class="fig-note" x="8" y="94">total</text>
  <rect class="lightning-base" x="76" y="81" width="48" height="18" rx="3"/>
  <text class="fig-text" x="100" y="94" text-anchor="middle">15</text>
  <text class="fig-note" x="176" y="94" text-anchor="middle">5</text>
  <rect class="lightning-base" x="228" y="81" width="48" height="18" rx="3"/>
  <text class="fig-text" x="252" y="94" text-anchor="middle">20</text>
  <text class="fig-text lightning-acc" x="8" y="120">given rain: 12/16 = 0.75</text>
  <text class="fig-text" x="8" y="136">all 20 days: 15/20 = 0.75</text>
</svg>
```

```html figure=settings
<svg viewBox="0 0 300 308" role="img" aria-label="Three panels on one scale from 0 to 1, with 8, 12 and 16 of the 20 lightning days rainy. The chance of thunder given rain is 6/24 = 0.25, 9/28 = 0.321 and 12/32 = 0.375, and moves from panel to panel; a tick marks 0.15, thunder over all days. The chance of thunder given rain and lightning is 6/8, 9/12 and 12/16, which is 0.75 in all three.">
  <style>.settings-move { fill: var(--accent); } .settings-stay { fill: none; stroke: var(--fg); stroke-width: 1.5; } .settings-ref { stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 2 2; } .settings-acc { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">chance of thunder, given ...</text>
  <text class="fig-text" x="8" y="36">8 of 20 rainy</text>
  <text class="fig-note settings-acc" x="16" y="54">rain: 6/24 = 0.25</text>
  <rect class="settings-move" x="16" y="58" width="67" height="12" data-value="0.2500" data-dim="w"/>
  <path class="settings-ref" d="M56.2 56 V72"/>
  <text class="fig-note" x="16" y="84">rain and lightning: 6/8 = 0.75</text>
  <rect class="settings-stay" x="16" y="88" width="201" height="12" data-value="0.7500" data-dim="w"/>
  <path class="fig-line" d="M8 106 H292"/>
  <text class="fig-text" x="8" y="122">12 of 20 rainy</text>
  <text class="fig-note settings-acc" x="16" y="140">rain: 9/28 = 0.321</text>
  <rect class="settings-move" x="16" y="144" width="86.1" height="12" data-value="0.3214" data-dim="w"/>
  <path class="settings-ref" d="M56.2 142 V158"/>
  <text class="fig-note" x="16" y="170">rain and lightning: 9/12 = 0.75</text>
  <rect class="settings-stay" x="16" y="174" width="201" height="12" data-value="0.7500" data-dim="w"/>
  <path class="fig-line" d="M8 192 H292"/>
  <text class="fig-text" x="8" y="208">16 of 20 rainy</text>
  <text class="fig-note settings-acc" x="16" y="226">rain: 12/32 = 0.375</text>
  <rect class="settings-move" x="16" y="230" width="100.5" height="12" data-value="0.3750" data-dim="w"/>
  <path class="settings-ref" d="M56.2 228 V244"/>
  <text class="fig-note" x="16" y="256">rain and lightning: 12/16 = 0.75</text>
  <rect class="settings-stay" x="16" y="260" width="201" height="12" data-value="0.7500" data-dim="w"/>
  <path class="fig-line" d="M16 284 H284"/>
  <path class="fig-line" d="M16 284 V288"/>
  <text class="fig-note" x="16" y="300" text-anchor="middle">0</text>
  <path class="fig-line" d="M150 284 V288"/>
  <text class="fig-note" x="150" y="300" text-anchor="middle">0.5</text>
  <path class="fig-line" d="M284 284 V288"/>
  <text class="fig-note" x="284" y="300" text-anchor="middle">1</text>
  <text class="fig-note" x="56.2" y="300" text-anchor="middle">0.15</text>
  <path class="fig-line" d="M217 284 V288"/>
  <text class="fig-note" x="217" y="300" text-anchor="middle">0.75</text>
</svg>
```

```html figure=twobytwo
<svg viewBox="0 0 300 168" role="img" aria-label="A two by two grid. Rows: independent, dependent. Columns: conditionally independent given Z, yes or no. Independent but not conditionally independent: two coin tosses, given that they landed the same way. Dependent but conditionally independent: rain and thunder, given lightning. The other two cells say also possible.">
  <style>.twobytwo-hi { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="194" y="14" text-anchor="middle">conditionally independent</text>
  <text class="fig-note" x="194" y="28" text-anchor="middle">given Z?</text>
  <text class="fig-note" x="145" y="40" text-anchor="middle">yes</text>
  <text class="fig-note" x="245" y="40" text-anchor="middle">no</text>
  <text class="fig-text" x="8" y="76">independent</text>
  <text class="fig-text" x="8" y="136">dependent</text>
  <rect class="fig-box" x="96" y="44" width="98" height="56" rx="3"/>
  <text class="fig-note" x="145" y="76" text-anchor="middle">also possible</text>
  <rect class="twobytwo-hi" x="198" y="44" width="94" height="56" rx="3"/>
  <text class="fig-text" x="245" y="69" text-anchor="middle">two coins</text>
  <text class="fig-text" x="245" y="83" text-anchor="middle">Z: same face</text>
  <rect class="twobytwo-hi" x="96" y="104" width="98" height="56" rx="3"/>
  <text class="fig-text" x="145" y="129" text-anchor="middle">rain, thunder</text>
  <text class="fig-text" x="145" y="143" text-anchor="middle">Z: lightning</text>
  <rect class="fig-box" x="198" y="104" width="94" height="56" rx="3"/>
  <text class="fig-note" x="245" y="136" text-anchor="middle">also possible</text>
</svg>
```

```html figure=letters
<svg viewBox="0 0 300 138" role="img" aria-label="Two columns of letters joined by lines. Definition X becomes X1 for features, the variable asked about. Definition Y becomes X2, the variable dropped from the condition, outlined in the accent. Definition Z becomes Y, the condition that is kept: the class.">
  <style>.letters-hi { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 2; } .letters-acc { fill: var(--accent); }</style>
  <text class="fig-note" x="48" y="14" text-anchor="middle">definition</text>
  <text class="fig-note" x="140" y="14" text-anchor="middle">features</text>
  <rect class="fig-box" x="28" y="24" width="40" height="26" rx="3"/>
  <text class="fig-text" x="48" y="41" text-anchor="middle">X</text>
  <path class="fig-line" d="M68 37.0 H120"/>
  <rect class="fig-box" x="120" y="24" width="40" height="26" rx="3"/>
  <text class="fig-text" x="140" y="41" text-anchor="middle">X<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="172" y="41">asked about</text>
  <rect class="letters-hi" x="28" y="64" width="40" height="26" rx="3"/>
  <text class="fig-text" x="48" y="81" text-anchor="middle">Y</text>
  <path class="fig-line" d="M68 77.0 H120"/>
  <rect class="letters-hi" x="120" y="64" width="40" height="26" rx="3"/>
  <text class="fig-text" x="140" y="81" text-anchor="middle">X<tspan dy="3">2</tspan></text>
  <text class="fig-text letters-acc" x="172" y="81">dropped</text>
  <rect class="fig-box" x="28" y="104" width="40" height="26" rx="3"/>
  <text class="fig-text" x="48" y="121" text-anchor="middle">Z</text>
  <path class="fig-line" d="M68 117.0 H120"/>
  <rect class="fig-box" x="120" y="104" width="40" height="26" rx="3"/>
  <text class="fig-text" x="140" y="121" text-anchor="middle">Y</text>
  <text class="fig-note" x="172" y="121">kept: the class</text>
</svg>
```

```html figure=proof
<svg viewBox="0 0 300 182" role="img" aria-label="Three steps, a comma meaning and. 1: the first factor, P(X1 | X2, Y), is P(X1, X2, Y) over P(X2, Y). 2: the second factor, P(X2 | Y), is P(X2, Y) over P(Y). 3: the right side is their product, and the P(X2, Y) below the first fraction and above the second are struck through.">
  <style>.proof-bar { stroke: var(--fg); stroke-width: 1; } .proof-cut { fill: var(--accent); text-decoration: line-through; } .proof-dot { fill: var(--fg); }</style>
  <text class="fig-note" x="8" y="18">1  first: A = X<tspan dy="3">1</tspan><tspan dy="-3">; B = X</tspan><tspan dy="3">2</tspan><tspan dy="-3">, Y</tspan></text>
  <text class="fig-note" x="12" y="46">P(X<tspan dy="3">1</tspan><tspan dy="-3"> | X</tspan><tspan dy="3">2</tspan><tspan dy="-3">, Y) = </tspan></text>
  <text class="fig-text" x="157.2" y="36" text-anchor="middle">P(X<tspan dy="3">1</tspan><tspan dy="-3">, X</tspan><tspan dy="3">2</tspan><tspan dy="-3">, Y)</tspan></text>
  <path class="proof-bar" d="M117.6 42 H196.8"/>
  <text class="fig-text" x="157.2" y="56" text-anchor="middle">P(X<tspan dy="3">2</tspan><tspan dy="-3">, Y)</tspan></text>
  <path class="fig-line" d="M8 64 H292"/>
  <text class="fig-note" x="8" y="78">2  second: A = X<tspan dy="3">2</tspan><tspan dy="-3">; B = Y</tspan></text>
  <text class="fig-note" x="12" y="106">P(X<tspan dy="3">2</tspan><tspan dy="-3"> | Y) = </tspan></text>
  <text class="fig-text" x="117.6" y="96" text-anchor="middle">P(X<tspan dy="3">2</tspan><tspan dy="-3">, Y)</tspan></text>
  <path class="proof-bar" d="M91.2 102 H144"/>
  <text class="fig-text" x="117.6" y="116" text-anchor="middle">P(Y)</text>
  <path class="fig-line" d="M8 124 H292"/>
  <text class="fig-note" x="8" y="138">3  multiply: P(X<tspan dy="3">2</tspan><tspan dy="-3">, Y) cancels</tspan></text>
  <text class="fig-note" x="12" y="166">RHS = </text>
  <text class="fig-text" x="91.2" y="156" text-anchor="middle">P(X<tspan dy="3">1</tspan><tspan dy="-3">, X</tspan><tspan dy="3">2</tspan><tspan dy="-3">, Y)</tspan></text>
  <path class="proof-bar" d="M51.6 162 H130.8"/>
  <text class="fig-text proof-cut" x="91.2" y="176" text-anchor="middle">P(X<tspan dy="3">2</tspan><tspan dy="-3">, Y)</tspan></text>
  <circle class="proof-dot" cx="140.8" cy="162" r="1.6"/>
  <text class="fig-text proof-cut" x="177.2" y="156" text-anchor="middle">P(X<tspan dy="3">2</tspan><tspan dy="-3">, Y)</tspan></text>
  <path class="proof-bar" d="M150.8 162 H203.6"/>
  <text class="fig-text" x="177.2" y="176" text-anchor="middle">P(Y)</text>
</svg>
```

```html figure=proofend
<svg viewBox="0 0 300 122" role="img" aria-label="Two steps. 4: what is left of the right side is P(X1, X2, Y) over P(Y). 5: the left side, P(X1, X2 | Y), by the definition with A = X1 and X2 and B = Y, is P(X1, X2, Y) over P(Y), so it equals the right side.">
  <style>.proofend-bar { stroke: var(--fg); stroke-width: 1; } .proofend-hi { fill: none; stroke: var(--accent); stroke-width: 1.5; } .proofend-acc { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="18">4  what is left</text>
  <text class="fig-note" x="12" y="46">RHS = </text>
  <text class="fig-text" x="91.2" y="36" text-anchor="middle">P(X<tspan dy="3">1</tspan><tspan dy="-3">, X</tspan><tspan dy="3">2</tspan><tspan dy="-3">, Y)</tspan></text>
  <path class="proofend-bar" d="M51.6 42 H130.8"/>
  <text class="fig-text" x="91.2" y="56" text-anchor="middle">P(Y)</text>
  <path class="fig-line" d="M8 64 H292"/>
  <text class="fig-note" x="8" y="78">5  left side: A = X<tspan dy="3">1</tspan><tspan dy="-3">, X</tspan><tspan dy="3">2</tspan><tspan dy="-3">; B = Y</tspan></text>
  <text class="fig-note" x="12" y="106">LHS = </text>
  <text class="fig-text" x="91.2" y="96" text-anchor="middle">P(X<tspan dy="3">1</tspan><tspan dy="-3">, X</tspan><tspan dy="3">2</tspan><tspan dy="-3">, Y)</tspan></text>
  <path class="proofend-bar" d="M51.6 102 H130.8"/>
  <text class="fig-text" x="91.2" y="116" text-anchor="middle">P(Y)</text>
  <rect class="proofend-hi" x="138.8" y="92" width="45" height="20" rx="3"/>
  <text class="fig-text proofend-acc" x="144.8" y="106">= RHS</text>
</svg>
```

```html figure=estate
<svg viewBox="0 0 300 232" role="img" aria-label="The same chain twice: Length and Breadth each with an arrow to Area, and Area with an arrow to Price. Top, Area filled as the condition: given Area, Length adds nothing about Price, which holds. Bottom, Price filled as the condition, as Naive Bayes needs: Area is Length times Breadth, so Length still tells about Area, and it fails.">
  <style>.estate-on { fill: var(--accent); stroke: var(--accent); } .estate-onnum { fill: var(--bg); } .estate-acc { fill: var(--accent); }</style>
  <defs><marker id="estate-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="8" markerHeight="8" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="12">given Area: holds</text>
  <rect class="fig-box" x="8" y="22" width="64" height="22" rx="3"/>
  <text class="fig-note" x="40" y="37" text-anchor="middle">Length</text>
  <rect class="fig-box" x="8" y="52" width="64" height="22" rx="3"/>
  <text class="fig-note" x="40" y="67" text-anchor="middle">Breadth</text>
  <rect class="estate-on" x="120" y="37" width="56" height="22" rx="3"/>
  <text class="fig-text estate-onnum" x="148" y="52" text-anchor="middle">Area</text>
  <rect class="fig-box" x="228" y="37" width="60" height="22" rx="3"/>
  <text class="fig-note" x="258" y="52" text-anchor="middle">Price</text>
  <path class="fig-line" d="M72 33.0 L120 48" marker-end="url(#estate-head)"/>
  <path class="fig-line" d="M72 63.0 L120 48" marker-end="url(#estate-head)"/>
  <path class="fig-line" d="M176 48.0 L228 48.0" marker-end="url(#estate-head)"/>
  <text class="fig-note" x="8" y="92">Length adds nothing about Price</text>
  <path class="fig-line" d="M8 112 H292"/>
  <text class="fig-text estate-acc" x="8" y="130">given Price: fails</text>
  <rect class="fig-box" x="8" y="140" width="64" height="22" rx="3"/>
  <text class="fig-note" x="40" y="155" text-anchor="middle">Length</text>
  <rect class="fig-box" x="8" y="170" width="64" height="22" rx="3"/>
  <text class="fig-note" x="40" y="185" text-anchor="middle">Breadth</text>
  <rect class="fig-box" x="120" y="155" width="56" height="22" rx="3"/>
  <text class="fig-note" x="148" y="170" text-anchor="middle">Area</text>
  <rect class="estate-on" x="228" y="155" width="60" height="22" rx="3"/>
  <text class="fig-text estate-onnum" x="258" y="170" text-anchor="middle">Price</text>
  <path class="fig-line" d="M72 151.0 L120 166" marker-end="url(#estate-head)"/>
  <path class="fig-line" d="M72 181.0 L120 166" marker-end="url(#estate-head)"/>
  <path class="fig-line" d="M176 166.0 L228 166.0" marker-end="url(#estate-head)"/>
  <text class="fig-note" x="8" y="210">Area = Length x Breadth, so</text>
  <text class="fig-note" x="8" y="224">Length still tells about Area</text>
</svg>
```
