---
title: "Conditional independence, and the product rule for features given the class"
date: 2026-11-21
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "When a third variable makes one say nothing more about another, and how that assumption lets a classifier multiply one probability per feature instead of counting every combination."
---

A classifier built on Bayes' theorem treats the class as the [hypothesis and the features as the evidence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/). With one feature, the probabilities can be [counted straight from a small table](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/). With many features, every combination of values needs its own cell, and most cells end up empty. This post is about the assumption that fixes the problem, and the formula it gives.

A **Naive Bayes classifier** is Bayes' theorem used this way, plus one assumption: the features are conditionally independent of one another, given the class. That assumption turns what has to be estimated, in each class, from one probability per combination of feature values down to one small table per feature. It is called "naive" because the assumption is seldom true. The [reason for the name and the full count of parameters](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/01-why-naive-bayes-assumes-conditional-independence/) are covered in week 5, along with [the classifier step by step](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/).

Naive Bayes is a [classifier](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/): its output is a class, not a number. It is used in text classification among others, where [each word is a feature](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/) in a table with one column per word. One kind is [Gaussian Naive Bayes](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/).

This post covers the assumption itself and the product formula it gives. Everything starts with a weather example.

## Rain, thunder and lightning

Here are made-up counts for 100 days, recording whether it rained and whether thunder was heard.

Before reading on: does knowing it rained change the chance of thunder?

```figure
storm
All 100 days, made-up counts: did it rain, and was thunder heard?
```

The chance of thunder given rain is $\frac{12}{32} = 0.375$. Over all days it is $\frac{15}{100} = 0.15$. Those are different, so rain and thunder are dependent.

Now take only the 20 days with lightning.

```figure
lightning
The same layout for the 20 lightning days only.
```

Given rain and lightning, the chance of thunder is $\frac{12}{16} = 0.75$. Given no rain and lightning it is $\frac{3}{4} = 0.75$. Over all 20 lightning days it is $\frac{15}{20} = 0.75$. The same number everywhere. Rain changes nothing once lightning is known.

What about the other 80 days, those without lightning? Of those 80 days, 16 were rainy and 64 were dry, and none had thunder. The chance of thunder is 0 with rain and 0 without.

So over all days, rain and thunder go together, because rainy days are more often stormy, and storms bring lightning. But once lightning is known, yes or no, rain adds nothing about thunder.

The name for this: thunder is **conditionally independent** of rain, given lightning.

## The definition

Recall that [conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/) is defined as $P(B \mid A) = P(A \cap B) / P(A)$ for $P(A) > 0$, the share of $A$ that is also in $B$.

A comma on either side of the bar means "and" (an intersection). $P(X \mid Y, Z)$ is $P(X \mid Y \cap Z)$, the chance of $X$ when both $Y$ and $Z$ are known. $P(X, Y \mid Z)$ is $P(X \cap Y \mid Z)$, the chance of $X$ and $Y$ together, given $Z$.

$X$, $Y$ and $Z$ are [random variables](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/): quantities whose value depends on the outcome. Thunder on a day is yes or no, written 1 or 0. The notation $X = x_i$ is read "$X$ takes the value $x_i$".

$X$ is **conditionally independent** of $Y$ given $Z$ when

$$
\begin{aligned}
&P(X = x_i \mid Y = y_j, \\
&\qquad Z = z_k) \\
&\quad = P(X = x_i \mid Z = z_k)
\end{aligned}
$$

for all $i$, $j$, $k$ wherever the condition can happen ($P(Y = y_j, Z = z_k) > 0$).

"For all" means every combination of values. Thunder or none, rain or none, lightning or none. The storm counts pass at every one: with lightning, 0.75 on rainy and on dry days; without lightning, 0 on both. The chances of no thunder follow too, 0.25 and 1. One failing combination is enough to break conditional independence.

The short form is:

$$
P(X \mid Y, Z) = P(X \mid Z)
$$

Once $Z$ is known, $Y$ adds nothing about $X$, whatever value $Y$ takes.

For a programmer: think of a lookup table of thunder chances keyed on (rain, lightning). Entries with the same lightning value hold the same chance, so rain can leave the key.

## Two everyday examples

$$
\begin{aligned}
&P(\text{Thunder} \mid \\
&\qquad \text{Rain}, \text{Lightning}) \\
&\quad = P(\text{Thunder} \mid \\
&\qquad \text{Lightning})
\end{aligned}
$$

Here $X$ is thunder, $Y$ is rain, $Z$ is lightning. Thunder comes from lightning, so once lightning is known, rain adds nothing.

$$
\begin{aligned}
&P(\text{Flu} \mid \\
&\qquad \text{Fever}, \text{Blood test}) \\
&\quad = P(\text{Flu} \mid \text{Blood test})
\end{aligned}
$$

Here $X$ is having flu, $Y$ is a fever, $Z$ is the result of a blood test for flu. The condition: the test settles the question. A real test is sometimes wrong, in which case a fever still adds a little.

## Why can rain be dropped?

A fair question: thunder and rain plainly go together, so why may rain be dropped from the condition?

Conditional independence does not say they are unrelated. They go together because both come with storms. It says that once lightning is known, rain adds nothing about thunder.

```figure
settings
Three versions of the counts. The filled bar, the chance of thunder given rain, changes; the outlined bar, given rain and lightning, does not. The dashed line at 0.15 is the chance of thunder over all days.
```

The figure holds three versions of the 20 lightning days, with 8, 12 and 16 of them rainy. In all three versions, 15 of the 20 lightning days had thunder, and the 80 days without lightning stay the same. The chance of thunder given rain moves from version to version, always above $0.15$. But the chance of thunder given rain and lightning stays at 0.75 every time. How strongly rain and thunder go together depends on the weather. The conditional independence does not.

This has the same shape as a [confounder](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/): a hidden common cause behind two things that go together. Here the storm is the common cause. Once its lightning is known, rain tells nothing more about thunder.

## Independent and conditionally independent are different

Neither implies the other.

One direction you have already seen: rain and thunder are dependent, but conditionally independent given lightning.

The other direction: two fair coins. Let $A$ be "first is heads", $B$ be "second is heads", and $C$ be "the two landed the same way" (HH or TT). Since $P(B \mid A) = \frac{1}{2} = P(B)$, the coins are [independent](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/). But given $C$, the first coin fixes the second:

$$
\begin{aligned}
P(B \mid C)
  &= \frac{P(\text{HH})}{P(C)} \\
  &= \frac{1/4}{1/2} = \frac{1}{2}
\end{aligned}
$$

$$
\begin{aligned}
P(B \mid A, C)
  &= \frac{P(\text{HH})}{P(\text{HH})} \\
  &= 1
\end{aligned}
$$

$\frac{1}{2} \ne 1$, so $A$ and $B$ are independent but not conditionally independent given $C$.

These same three events appear in the [multiplication rule post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/), where independence in pairs is not enough for three events.

```figure
twobytwo
Four cells showing that independence and conditional independence can hold in any combination.
```

Examples for the other two cells: three separate fair coins, where the first and second given the third are independent both ways. Height in centimetres and in inches, given a coin toss, are dependent both ways.

## The relation reads both ways

If $X$ is conditionally independent of $Y$ given $Z$, then $Y$ is conditionally independent of $X$ given $Z$ (wherever both conditions can happen). The reason is that both are equivalent to the product form $P(X, Y \mid Z) = P(X \mid Z)\,P(Y \mid Z)$, which does not change when $X$ and $Y$ swap. The product form is derived further down when it appears for features.

A quick check on the 20 lightning days: rain and thunder together, $\frac{12}{20} = 0.6$. Thunder alone, $0.75$. Rain alone, $\frac{16}{20} = 0.8$. Product: $0.75 \times 0.8 = 0.6$. Reversed: rain given thunder and lightning is $\frac{12}{15} = 0.8$, the same as rain given lightning alone.

## From the definition to features and a class

In a classifier the letters are features $X_1$, $X_2$ and class $Y$. The definition's $X$ becomes $X_1$, its $Y$ becomes $X_2$, and its $Z$ becomes the class $Y$.

```figure
letters
How the letters in the definition map to the letters used for features. The feature X2 is the one dropped, and the class Y is the condition kept.
```

Notice that $Y$ changes its part: in the definition it was the variable dropped, but with features it is the condition kept.

$$
P(X_1 \mid X_2, Y) = P(X_1 \mid Y)
$$

Once the class is known, feature $X_2$ adds nothing about feature $X_1$.

## The multiplication rule, given the class

The [multiplication rule for two events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/) says $P(A \cap B) = P(A \mid B)\,P(B)$. The same rule holds when every probability is also conditioned on one more event, here $Y$ (standing for one value of the class). The "and" now sits on the left of the bar: $P(X_1, X_2 \mid Y)$, the chance of $X_1$ and $X_2$ together, given $Y$.

$$
\begin{aligned}
&P(X_1, X_2 \mid Y) \\
&\quad = P(X_1 \mid X_2, Y) \\
&\qquad \times P(X_2 \mid Y)
\end{aligned}
$$

This requires no assumption about the features. It only needs $P(X_2 \cap Y) > 0$ so that every fraction is defined ($P(Y) > 0$ follows).

### Proof

Start from the right side (RHS in the figures; the left side is LHS). Expand each factor using the definition of conditional probability, $P(A \mid B) = P(A \cap B) / P(B)$, with different events standing in for $A$ and $B$ each time.

**Step 1.** The first factor, with $A = X_1$ and $B = X_2 \cap Y$:

$$
\begin{aligned}
&P(X_1 \mid X_2, Y) \\
&\qquad = \frac{P(X_1, X_2, Y)}
  {P(X_2, Y)}
\end{aligned}
$$

**Step 2.** The second factor, with $A = X_2$ and $B = Y$:

$$
P(X_2 \mid Y) = \frac{P(X_2, Y)}{P(Y)}
$$

**Step 3.** Multiply the two fractions. The $P(X_2, Y)$ below the first cancels with the $P(X_2, Y)$ above the second.

```figure
proof
Steps 1 to 3, showing each factor expanded and the cancellation.
```

**Step 4.** What is left on the right side is:

$$
\text{RHS} = \frac{P(X_1, X_2, Y)}{P(Y)}
$$

Now try the left side yourself before reading on.

**Step 5.** The left side, with $A = X_1 \cap X_2$ and $B = Y$:

$$
\begin{aligned}
\text{LHS}
  &= P(X_1, X_2 \mid Y) \\
  &= \frac{P(X_1, X_2, Y)}{P(Y)}
\end{aligned}
$$

That is the same fraction as in step 4, so the rule holds.

```figure
proofend
Steps 4 and 5, showing the left and right sides are equal.
```

## Adding the assumption

The multiplication rule holds for any features. The assumption changes only its first factor. If $X_1$ is conditionally independent of $X_2$ given $Y$, then $X_2$ leaves that factor's condition:

$$
\begin{aligned}
&P(X_1, X_2 \mid Y) \\
&\quad = P(X_1 \mid X_2, Y) \\
&\qquad \times P(X_2 \mid Y) \\
&\quad = P(X_1 \mid Y) \\
&\qquad \times P(X_2 \mid Y)
\end{aligned}
$$

Within one class, the chance of two features together is the product of their separate chances within that class. This is the formula Naive Bayes uses throughout.

Was $X_2$ removed because the features are independent given $Y$? Yes, for that reason and no other.

Two things are not assumed here. First, $X_2$ and $Y$ are not assumed independent. The factor $P(X_2 \mid Y)$ stays. A feature that was independent of the class would have the same value of that factor for every class, which is no help in choosing one, so Naive Bayes would have no use for it. Second, $X_1$ and $X_2$ are not assumed independent over all rows. Only within each class.

## Any number of features

The condition is: given $Y$, each feature is conditionally independent of the others taken together. (In pairs is not enough.)

Then:

$$
\begin{aligned}
&P(X_1, \dots, X_n \mid Y) \\
&\qquad = \prod_{j=1}^{n} P(X_j \mid Y)
\end{aligned}
$$

$\prod$ is the capital pi, the product sign. It multiplies, as $\sum$ adds. The factors run from $j = 1$ to $n$: $P(X_1 \mid Y)$ times $P(X_2 \mid Y)$, up to $P(X_n \mid Y)$. One factor per feature.

The reason is the same as for two features: the multiplication rule, then the assumption applied to each factor.

<details class="answers">
<summary>Deeper: the proof for n features</summary>

The reasoning has two steps. First, the [multiplication rule for $n$ events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/), all conditioned on $Y$: each feature given the features after it and the class. This needs $P(X_2, \dots, X_n, Y) > 0$.

$$
\begin{aligned}
&P(X_1, \dots, X_n \mid Y) \\
&\; = P(X_1 \mid X_2, \dots, X_n, Y) \\
&\;\; \times P(X_2 \mid X_3, \dots, X_n, Y) \\
&\;\; \times \cdots \times P(X_n \mid Y)
\end{aligned}
$$

Then the assumption cuts each condition down to $Y$:

$$
\begin{aligned}
&P(X_1, \dots, X_n \mid Y) \\
&= P(X_1 \mid Y) \cdots P(X_n \mid Y)
\end{aligned}
$$

</details>

## Why assume it: fewer numbers to estimate

A [parameter](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/) is a number learned in training. Here, each probability is a parameter estimated from the data.

Without the assumption, $P(X_1, \dots, X_n \mid Y)$ needs a probability for every combination of feature values, in each class. Think of the [weather grid](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/): 36 combinations, 14 days, 22 cells empty, and each class needs its own probability for all 36.

With the assumption, you need one small table per feature and class, each filled from all the rows of its class.

For three yes-or-no features and a yes-or-no class, to describe $P(X_1, X_2, X_3 \mid Y)$ and $P(Y)$: 15 numbers without the assumption, 7 with it. The gap widens quickly as features are added. (The count itself is worked through in [week 5](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/01-why-naive-bayes-assumes-conditional-independence/).)

Computation becomes simpler and cheaper too.

## A real example: house prices

Consider a table of houses sold. The columns are house number, length, breadth, area in square feet, location and price. Price is the value to predict, the [dependent variable](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/).

Price depends on area. Area is length times breadth.

Suppose that length and breadth affect the price only through the area. Then once the area is known, the length tells nothing more about the price. (Without an area column, price needs both length and breadth.)

With $X$ as Length, $Y$ as Price and $Z$ as Area:

$$
\begin{aligned}
&P(\text{Length} \mid \\
&\qquad \text{Price}, \text{Area}) \\
&\quad = P(\text{Length} \mid \text{Area})
\end{aligned}
$$

Read the other way round:

$$
\begin{aligned}
&P(\text{Price} \mid \\
&\qquad \text{Length}, \text{Area}) \\
&\quad = P(\text{Price} \mid \text{Area})
\end{aligned}
$$

```figure
estate
Each arrow runs from a value to what depends on it, and the filled box is the value that is known. With Area known, Length and Price are conditionally independent. With Price known, Length and Area are not.
```

An objection: length and area are dependent, so they are not independent features. That is right, and it matters for the Naive Bayes assumption.

Naive Bayes conditions on the class, and a class is a category, so price would first be put into bands: cheap, middle, dear. Within one band, a longer house still tends to have a larger area. Length and area are not conditionally independent given the price.

Both readings above are correct. They condition on different things: the area in one case, the price in the other.

A [redundant feature](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) is one that can be worked out from others. With length and breadth in the table, area is redundant. This is the extreme case of features that depend on each other: Naive Bayes multiplies one factor per feature, so evidence about size is counted twice.

## Three kinds of independence

| Kind | Holds when |
| --- | --- |
| Independent: two events | one says nothing about the other |
| Conditionally independent: two variables, given a third | one says nothing more about the other once the third is known |
| [Linearly independent](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence/): vectors | no vector is a linear combination of the others |

All three ask whether something adds anything beyond what is already there. A redundant column can break more than one kind: height in centimetres and in inches gives linearly dependent columns, and they also break the Naive Bayes assumption (the heights vary together within a class).

But the three are not the same. Linear independence is about vectors and exact linear combinations. Area is a product, not a linear combination of length and breadth, so the columns length, breadth and area can be linearly independent while area is still redundant for a classifier.

A small case: three houses, 30 by 20, 40 by 30 and 50 by 20 feet. Areas: 600, 1,200 and 1,000. The columns $(30, 40, 50)$, $(20, 30, 20)$ and $(600, 1200, 1000)$ are linearly independent (no column is a sum of multiples of the other two), yet area is computed from length and breadth.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $P(X \mid Y, Z)$ | "probability of X given Y and Z": chance of $X$ when both are known |
| $P(X, Y \mid Z)$ | "probability of X and Y given Z": chance of both together, once $Z$ is known |
| $X = x_i$ | "X takes the value x i" |
| $X_1, \dots, X_n$ | "X 1 to X n": the features |
| $Y$ | "Y": in the definition, the variable dropped; with features, the class |
| $\prod_{j=1}^{n}$ | "product over j from 1 to n": multiply the $n$ factors |

## What to remember

- $X$ conditionally independent of $Y$ given $Z$: $P(X \mid Y, Z) = P(X \mid Z)$ for every value of each. Once $Z$ is known, $Y$ adds nothing about $X$.
- Not the same as unrelated. Rain and thunder go together. Given lightning, rain adds nothing about thunder.
- Independence and conditional independence: neither implies the other.
- The multiplication rule given the class holds for any features. Conditional independence given the class turns $P(X_1 \mid X_2, Y)$ into $P(X_1 \mid Y)$. Features together: $\prod_j P(X_j \mid Y)$, one factor per feature.
- The assumption is about features within a class. A feature is not assumed independent of the class.
- Why: one small table per feature and class, not one probability per combination. 15 against 7 for three yes-or-no features and a yes-or-no class.

## Test yourself

1. Another town, 10 days with lightning. Rain on 6 of them, thunder on 3 of those 6. Of the 4 dry days, thunder on 2. Is thunder conditionally independent of rain on these lightning days?

2. Over all emails, those with "offer" contain "free" more often than the rest. Within spam alone and within ham (genuine mail) alone, "offer" says nothing about "free". Are "offer" and "free" independent? Conditionally independent given the class? Which does Naive Bayes need?

3. Find the error: "In $P(X_1 \mid X_2, Y) = P(X_1 \mid Y)$, $X_2$ can be dropped because $X_2$ and $Y$ are independent."

4. Write $P(X_1, X_2, X_3 \mid Y)$ using the multiplication rule for three events, all conditioned on $Y$. Then apply the assumption. What is the value when $P(X_1 \mid Y) = 0.6$, $P(X_2 \mid Y) = 0.4$, $P(X_3 \mid Y) = 0.5$?

5. Two fair coins. $A$: first is heads. $B$: second is heads. $D$: at least one is heads. Are $A$ and $B$ conditionally independent given $D$?

6. Sketch the house example from memory: length, breadth, area, price, with arrows. Mark the conditional independence that holds and the one Naive Bayes would need, and explain why the second fails.

> **Answers.**
>
> 1. $\frac{3}{6} = 0.5$, $\frac{2}{4} = 0.5$, all lightning days $\frac{5}{10} = 0.5$. Rain changes nothing, so yes on these days. The definition also asks it of days without lightning, which is not given here.
>
> 2. Dependent: "offer" raises the chance of "free" over all emails. Conditionally independent given the class. Naive Bayes needs the second.
>
> 3. $X_2$ is dropped because $X_1$ and $X_2$ are conditionally independent given $Y$, not because $X_2$ and $Y$ are independent. If $X_2$ and $Y$ were independent, $P(X_2 \mid Y) = P(X_2)$, the same for every class, which is no help in choosing one.
>
> 4. $P(X_1 \mid X_2, X_3, Y)$ times $P(X_2 \mid X_3, Y)$ times $P(X_3 \mid Y)$. The assumption turns the first two factors into $P(X_1 \mid Y)$ and $P(X_2 \mid Y)$. The value is $0.6 \times 0.4 \times 0.5 = 0.12$.
>
> 5. No. $D$ covers HH, HT, TH. $P(B \mid D) = \frac{2/4}{3/4} = \frac{2}{3}$. With $A$ as well: HH and HT, so $P(B \mid A, D) = \frac{1/4}{2/4} = \frac{1}{2}$. Those are different.
>
> 6. Length and Breadth each have an arrow to Area, and Area has an arrow to Price. Given Area, Length adds nothing about Price: this holds. Naive Bayes needs Length and Area conditionally independent given Price (put into bands). It fails because Area is computed from Length, so within a price band a longer house still tends to have a larger area.

## Figures

```html figure=storm
<svg viewBox="0 0 300 144" role="img" aria-label="A table of made-up counts for 100 days: whether it rained, and whether thunder was heard. Rain and thunder 12, rain and no thunder 20, rain total 32. No rain and thunder 3, no rain and no thunder 65, total 68. Thunder 15, no thunder 85, 100 days. Thunder given rain is 12 of 32, 0.375, against 15 of 100, 0.15, over all days.">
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
<svg viewBox="0 0 300 186" role="img" aria-label="Three steps, a comma meaning and. 1: the first factor, P(X1 | X2, Y), is P(X1, X2, Y) over P(X2, Y). 2: the second factor, P(X2 | Y), is P(X2, Y) over P(Y). 3: the right side is their product, and the P(X2, Y) below the first fraction and above the second are struck through.">
  <style>.proof-bar { stroke: var(--fg); stroke-width: 1; } .proof-cut { fill: var(--accent); text-decoration: line-through; } .proof-dot { fill: var(--fg); }</style>
  <text class="fig-note" x="8" y="18">1  first: A = X<tspan dy="3">1</tspan><tspan dy="-3">; B = X</tspan><tspan dy="3">2</tspan><tspan dy="-3">, Y</tspan></text>
  <text class="fig-note" x="12" y="46">P(X<tspan dy="3">1</tspan><tspan dy="-3"> | X</tspan><tspan dy="3">2</tspan><tspan dy="-3">, Y) =</tspan></text>
  <text class="fig-text" x="157.2" y="36" text-anchor="middle">P(X<tspan dy="3">1</tspan><tspan dy="-3">, X</tspan><tspan dy="3">2</tspan><tspan dy="-3">, Y)</tspan></text>
  <path class="proof-bar" d="M117.6 42 H196.8"/>
  <text class="fig-text" x="157.2" y="56" text-anchor="middle">P(X<tspan dy="3">2</tspan><tspan dy="-3">, Y)</tspan></text>
  <path class="fig-line" d="M8 64 H292"/>
  <text class="fig-note" x="8" y="78">2  second: A = X<tspan dy="3">2</tspan><tspan dy="-3">; B = Y</tspan></text>
  <text class="fig-note" x="12" y="106">P(X<tspan dy="3">2</tspan><tspan dy="-3"> | Y) =</tspan></text>
  <text class="fig-text" x="117.6" y="96" text-anchor="middle">P(X<tspan dy="3">2</tspan><tspan dy="-3">, Y)</tspan></text>
  <path class="proof-bar" d="M91.2 102 H144"/>
  <text class="fig-text" x="117.6" y="116" text-anchor="middle">P(Y)</text>
  <path class="fig-line" d="M8 124 H292"/>
  <text class="fig-note" x="8" y="138">3  multiply: P(X<tspan dy="3">2</tspan><tspan dy="-3">, Y) cancels</tspan></text>
  <text class="fig-note" x="12" y="166">RHS =</text>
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
  <text class="fig-note" x="12" y="46">RHS =</text>
  <text class="fig-text" x="91.2" y="36" text-anchor="middle">P(X<tspan dy="3">1</tspan><tspan dy="-3">, X</tspan><tspan dy="3">2</tspan><tspan dy="-3">, Y)</tspan></text>
  <path class="proofend-bar" d="M51.6 42 H130.8"/>
  <text class="fig-text" x="91.2" y="56" text-anchor="middle">P(Y)</text>
  <path class="fig-line" d="M8 64 H292"/>
  <text class="fig-note" x="8" y="78">5  left side: A = X<tspan dy="3">1</tspan><tspan dy="-3">, X</tspan><tspan dy="3">2</tspan><tspan dy="-3">; B = Y</tspan></text>
  <text class="fig-note" x="12" y="106">LHS =</text>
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
