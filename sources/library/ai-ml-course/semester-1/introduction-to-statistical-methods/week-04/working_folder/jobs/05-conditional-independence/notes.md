# Facts for "Conditional independence, and the product rule for features given the class"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about".

## Description (front matter), what it must cover
- when a third fact makes one variable say nothing more about another. why assuming this of the features, given the class, lets a classifier multiply one probability per feature, not count every combination of features

## Links (full addresses, use each once or more, never with a `#` part)
- hypothesis, evidence, likelihood: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/
- one feature counted from a table, and the mostly empty grid of 36 combinations: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/
- conditional probability: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/
- multiplication rule for two and for n events, the same rule inside a condition, two coins and pairwise independence: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/
- independent events: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/
- random variables, defined properly: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/
- why Naive Bayes makes the assumption, the reason for "naive", the count of parameters: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/01-why-naive-bayes-assumes-conditional-independence/
- the classifier step by step: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/
- classifiers, Naive Bayes in the table of classifiers, redundant feature: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- confounder: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/
- parameter: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/
- text as a table, one column per word: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/
- Gaussian Naive Bayes: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/
- dependent variable: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/
- linearly independent vectors: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence/

## Letters, names and numbers other pages rely on, keep them
- definition letters $X$, $Y$, $Z$ with $Y$ the variable dropped. feature letters $X_1, X_2, \dots, X_n$ with $Y$ the class, the condition kept
- "conditionally independent" in bold where defined. "Naive Bayes classifier" in bold where first named
- thunder, rain, lightning. house: area is length times breadth. 15 against 7
- a comma inside a probability means "and". the reading "$X$ takes the value $x_i$"
- the result for two features proved here, and the result for $n$ features with its condition "each conditionally independent of the others taken together"

## What problem this solves
- classifier from Bayes' theorem: the class is the hypothesis, all the features of a row together are the evidence (link: hypothesis)
- one feature: probabilities counted from a small table (link: table of counts)
- many features: a cell for every combination of values, most cells empty
- **Naive Bayes classifier**: Bayes' theorem used this way, plus one assumption: features conditionally independent of one another, given the class
- what has to be estimated, in each class: from one probability per combination down to one small table per feature
- a classifier: output is a class, not a number. used in text classification among others, each word a feature (link: text). one kind: Gaussian Naive Bayes (link)
- this post: the assumption and the formula it gives. reason for the name and the full count: week 5 (link). the steps of the classifier: week 5 (link)

## Rain, thunder and lightning. Figures `storm`, `lightning`
- made-up counts, 100 days: did it rain, was thunder heard. then the 20 days with lightning only
- for the reader first: from each table, does knowing it rained change the chance of thunder?

| All 100 days | Thunder | No thunder | Total |
| --- | --- | --- | --- |
| rain | 12 | 20 | 32 |
| no rain | 3 | 65 | 68 |
| total | 15 | 85 | 100 |

- given rain $\frac{12}{32} = 0.375$. all days $\frac{15}{100} = 0.15$. different, so dependent. figure `storm` shows this table, no need to print it twice

| 20 lightning days | Thunder | No thunder | Total |
| --- | --- | --- | --- |
| rain | 12 | 4 | 16 |
| no rain | 3 | 1 | 4 |
| total | 15 | 5 | 20 |

- given rain and lightning $\frac{12}{16} = 0.75$. given no rain and lightning $\frac34 = 0.75$. all lightning days $\frac{15}{20} = 0.75$. same, rain changes nothing. figure `lightning` shows this table
- the other 80 days, no lightning: 16 rainy, 64 dry, no thunder on any. chance 0 with rain or without
- so: over all days rain and thunder go together, because rainy days are more often stormy, and storms bring lightning. once lightning is known, yes or no, rain adds nothing about thunder
- name for this: thunder is conditionally independent of rain, given lightning

## The definition
- reminder: $P(B \mid A) = \frac{P(A \cap B)}{P(A)}$ for $P(A) > 0$, the share of $A$ that is also in $B$ (link)
- a comma on either side of the bar: "and", an intersection. $P(X \mid Y, Z)$ is $P(X \mid Y \cap Z)$, chance of $X$ when both $Y$ and $Z$ are known. $P(X, Y \mid Z)$ is $P(X \cap Y \mid Z)$, chance of $X$ and $Y$ together, given $Z$
- $X$ **conditionally independent** of $Y$ given $Z$ when

$$
\begin{aligned}
&P(X = x_i \mid Y = y_j, Z = z_k) \\
&\qquad = P(X = x_i \mid Z = z_k)
\end{aligned}
$$

- for all $i$, $j$, $k$, wherever the condition can happen, $P(Y = y_j, Z = z_k) > 0$
- $X$, $Y$, $Z$: random variables, quantities whose value depends on the outcome. thunder on a day: yes or no, written 1 or 0. $X = x_i$ read "$X$ takes the value $x_i$" (link: random variables, week 5)
- "for all": every combination of values. thunder or none, rain or none, lightning or none. storm counts pass at every one: with lightning 0.75 on rainy and on dry days, without lightning 0 on both. chances of no thunder follow, 0.25 and 1
- one failing combination is enough to break it
- short form:

$$
P(X \mid Y, Z) = P(X \mid Z)
$$

- meaning: once $Z$ is known, $Y$ adds nothing about $X$, whatever value $Y$ takes
- for a programmer: a lookup table of thunder chances keyed on (rain, lightning). entries with the same lightning value hold the same chance, so rain can leave the key

## Two everyday examples, and why Y drops out. Figure `settings`

$$
\begin{aligned}
&P(\text{Thunder} \mid \\
&\qquad \text{Rain}, \text{Lightning}) \\
&\quad = P(\text{Thunder} \mid \text{Lightning})
\end{aligned}
$$

$$
\begin{aligned}
&P(\text{Flu} \mid \\
&\qquad \text{Fever}, \text{Blood test}) \\
&\quad = P(\text{Flu} \mid \text{Blood test})
\end{aligned}
$$

- first: $X$ thunder, $Y$ rain, $Z$ lightning. thunder comes from lightning
- second: $X$ having flu, $Y$ a fever, $Z$ the result of a blood test for flu. condition: the test settles the question. a real test is sometimes wrong, then a fever still adds a little
- question a reader asks: why may rain be dropped, when thunder and rain plainly go together?
- answer: conditional independence does not say they are unrelated. they go together because both come with storms. it says that once lightning is known, rain adds nothing about thunder
- `settings`: three versions of the counts, 8, 12 and 16 of the 20 lightning days rainy. kept the same: 15 days with thunder, all lightning days, and the 80 days without lightning

| Rainy lightning days | Thunder given rain | Thunder given rain and lightning |
| --- | --- | --- |
| 8 of 20 | $\frac{6}{24} = 0.25$ | $\frac{6}{8} = 0.75$ |
| 12 of 20 | $\frac{9}{28} \approx 0.321$ | $\frac{9}{12} = 0.75$ |
| 16 of 20 | $\frac{12}{32} = 0.375$ | $\frac{12}{16} = 0.75$ |

- the figure holds these numbers, no need to print the table too
- first column of chances moves, above 0.15 in all three. second stays at 0.75. how strongly rain and thunder go together depends on the weather. the conditional independence does not
- same shape as a confounder (link): a hidden common cause behind two things that go together. here the storm. once its lightning is known, rain tells nothing more about thunder

## Independent and conditionally independent are different. Figure `twobytwo`
- neither implies the other
- one way: rain and thunder, dependent, conditionally independent given lightning
- other way: two fair coins. $A$ first is heads, $B$ second is heads, $C$ the two landed the same way (HH or TT). $P(B \mid A) = \frac12 = P(B)$, independent (link: independent events). given $C$ the first coin fixes the second:

$$
\begin{aligned}
P(B \mid C) &= \frac{P(\text{HH})}{P(C)} \\
&= \frac{1/4}{1/2} = \frac12 \\[6pt]
P(B \mid A, C) &= \frac{P(\text{HH})}{P(\text{HH})} = 1
\end{aligned}
$$

- $\frac12 \ne 1$: independent, not conditionally independent given $C$
- same three events in the multiplication rule post (link): independence in pairs is not enough for three events
- `twobytwo`: these two in opposite corners, the other two combinations also occur
- examples for those two: three separate fair coins, first and second given the third: independent both ways. height in centimetres and in inches, given a coin toss: dependent both ways

## The relation reads both ways
- $X$ conditionally independent of $Y$ given $Z$: then $Y$ is conditionally independent of $X$ given $Z$, wherever both conditions can happen
- reason: both are the same as the product form, $P(X, Y \mid Z) = P(X \mid Z)\,P(Y \mid Z)$, which does not change when $X$ and $Y$ swap. the product form is derived further down for features, with $Z$ as the condition here
- check on the 20 lightning days: rain and thunder together $\frac{12}{20} = 0.6$. thunder $0.75$, rain $\frac{16}{20} = 0.8$, product 0.6. reversed: rain given thunder and lightning $\frac{12}{15} = 0.8$, same as rain given lightning

## The letters move to features and a class. Figure `letters`
- classifier: features $X_1$, $X_2$, class $Y$. definition's $X$ becomes $X_1$, its $Y$ becomes $X_2$, its $Z$ becomes $Y$

$$
P(X_1 \mid X_2, Y) = P(X_1 \mid Y)
$$

- meaning: once the class is known, feature $X_2$ adds nothing about feature $X_1$
- $Y$ changes its part: in the definition the variable dropped, here the condition kept

## The multiplication rule, given the class. Figures `proof`, `proofend`
- two events (link): $P(A \cap B) = P(A \mid B)\,P(B)$. still true with every probability also conditioned on one more event, here $Y$ (short for one value of the class)
- the "and" now on the left of the bar: $P(X_1, X_2 \mid Y)$, chance of $X_1$ and $X_2$ together, given $Y$

$$
\begin{aligned}
&P(X_1, X_2 \mid Y) \\
&\quad = P(X_1 \mid X_2, Y)\,P(X_2 \mid Y)
\end{aligned}
$$

- no assumption about the features. only $P(X_2 \cap Y) > 0$, so that every fraction is defined ($P(Y) > 0$ follows)
- proof: right side first (RHS in the figures). each factor by $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$, with different events as $A$ and $B$
1. first factor, $A = X_1$, $B = X_2 \cap Y$: $\frac{P(X_1, X_2, Y)}{P(X_2, Y)}$
2. second factor, $A = X_2$, $B = Y$: $\frac{P(X_2, Y)}{P(Y)}$
3. multiply: the two $P(X_2, Y)$ cancel
4. left: $\frac{P(X_1, X_2, Y)}{P(Y)}$
- `proof` shows 1 to 3. then the reader writes the left side (LHS) by the same definition, before `proofend`
5. left side, $A = X_1 \cap X_2$, $B = Y$: $\frac{P(X_1, X_2, Y)}{P(Y)}$. same as 4, so the rule holds. `proofend` shows 4 and 5

## Adding the assumption
- rule holds for any features. the assumption changes only its first factor: if $X_1$ conditionally independent of $X_2$ given $Y$, then $X_2$ leaves that factor's condition

$$
\begin{aligned}
&P(X_1, X_2 \mid Y) \\
&\quad = P(X_1 \mid X_2, Y)\,P(X_2 \mid Y) \\
&\quad = P(X_1 \mid Y)\,P(X_2 \mid Y)
\end{aligned}
$$

- within one class: chance of two features together is the product of their separate chances within that class. the formula Naive Bayes uses throughout
- question a reader asks: $X_2$ was removed because the features are independent given $Y$? yes, for that reason and no other
- not assumed: $X_2$ and $Y$ independent. the factor $P(X_2 \mid Y)$ stays. a feature independent of the class would have the same factor for every class, no help in choosing one, so Naive Bayes would have no use for it
- not assumed either: $X_1$ and $X_2$ independent over all rows. only within each class

## Any number of features
- condition: given $Y$, each feature is conditionally independent of the others taken together. in pairs is not enough. then

$$
\begin{aligned}
&P(X_1, \dots, X_n \mid Y) \\
&\qquad = \prod_{j=1}^{n} P(X_j \mid Y)
\end{aligned}
$$

- $\prod$: capital pi, the product sign. multiplies, as $\sum$ adds. factors for $j = 1$ to $n$: $P(X_1 \mid Y)$ times $P(X_2 \mid Y)$, up to $P(X_n \mid Y)$. one factor per feature
- why, two steps. first the multiplication rule for $n$ events (link), all conditioned on $Y$: each feature given the features after it and the class. needs $P(X_2, \dots, X_n, Y) > 0$. then the assumption cuts each condition down to $Y$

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
- parameter: a number learned in training (link). here each probability estimated from the data
- without: $P(X_1, \dots, X_n \mid Y)$ needs a probability for every combination of feature values, in each class. the weather grid (link: table of counts): 36 combinations, 14 days, 22 cells empty, and each class needs its own probability for all 36
- with: one small table per feature and class, each filled from all the rows of its class
- three yes-or-no features and a yes-or-no class, to describe $P(X_1, X_2, X_3 \mid Y)$ and $P(Y)$: 15 numbers without, 7 with. gap widens quickly as features are added. only the two numbers here, the count itself is in week 5 (link)
- computation becomes simpler and cheaper too

## A real example: house prices. Figure `estate`
- houses sold. columns: house number, length, breadth, area in square feet, location, price. price: the value to predict, the dependent variable (link)
- price depends on area. area is length times breadth
- condition: length and breadth affect the price only through the area. then once the area is known, the length tells nothing more about the price. no area column: price needs both length and breadth
- $X$ Length, $Y$ Price, $Z$ Area:

$$
\begin{aligned}
&P(\text{Length} \mid \text{Price}, \text{Area}) \\
&\qquad = P(\text{Length} \mid \text{Area})
\end{aligned}
$$

- read the other way round:

$$
\begin{aligned}
&P(\text{Price} \mid \text{Length}, \text{Area}) \\
&\qquad = P(\text{Price} \mid \text{Area})
\end{aligned}
$$

- `estate`: arrow from a value to what depends on it. top, Area known: holds. bottom, Price known: fails
- the objection: length and area are dependent, so they are not independent features. right, for the Naive Bayes assumption
- Naive Bayes conditions on the class, and a class is a category. so price first put into bands: cheap, middle, dear. within one band a longer house still tends to have a larger area. length and area not conditionally independent given the price
- both readings correct. they condition on different things: the area, the price
- redundant feature (link): one that can be worked out from others. with length and breadth in the table, area is redundant. extreme case: Naive Bayes multiplies one factor per feature, so evidence about size is counted twice

## Three kinds of independence

| Kind, and of what | Holds when |
| --- | --- |
| Independent: two events | one says nothing about the other |
| Conditionally independent: two variables, given a third | one says nothing more about the other once the third is known |
| Linearly independent: vectors | no vector is a linear combination of the others |

- third: link, linearly independent
- alike: each asks whether something adds anything beyond what is already there. a redundant column can break more than one: height in centimetres and in inches, linearly dependent columns, and they break the Naive Bayes assumption (heights vary within a class)
- unlike: linear independence is about vectors and exact linear combinations. area is a product, not a linear combination. so columns length, breadth, area can be linearly independent while area is still redundant
- small case: three houses, 30 by 20, 40 by 30, 50 by 20 feet. areas 600, 1,200, 1,000. columns $(30, 40, 50)$, $(20, 30, 20)$, $(600, 1200, 1000)$ linearly independent (deeper)

## Symbols (table of two columns: the symbol, then how to say it and what it means)
- $P(X \mid Y, Z)$, "probability of X given Y and Z": chance of $X$ when both are known
- $P(X, Y \mid Z)$, "probability of X and Y given Z": chance of both together, once $Z$ is known
- $X = x_i$, "X takes the value x i"
- $X_1, \dots, X_n$, "X 1 to X n": the features
- $Y$, "Y": in the definition the variable dropped, with features the class
- $\prod_{j=1}^{n}$, "product over j from 1 to n": multiply the $n$ factors

## To remember
- $X$ conditionally independent of $Y$ given $Z$: $P(X \mid Y, Z) = P(X \mid Z)$ for every value of each. once $Z$ is known, $Y$ adds nothing about $X$
- not the same as unrelated. rain and thunder go together. given lightning, rain adds nothing about thunder
- independence and conditional independence: neither implies the other
- multiplication rule given the class: any features. conditional independence given the class turns $P(X_1 \mid X_2, Y)$ into $P(X_1 \mid Y)$. features together: product of separate chances within the class, $\prod_j P(X_j \mid Y)$ for $n$ features
- assumption is about features within a class. a feature is not assumed independent of the class
- why: one small table per feature and class, not one probability per combination. 15 against 7 for three yes-or-no features and a yes-or-no class

## Test yourself
1. another town, 10 days with lightning. rain on 6, thunder on 3 of those. 4 dry, thunder on 2. thunder conditionally independent of rain on these lightning days? -> $\frac36 = 0.5$, $\frac24 = 0.5$, all $\frac{5}{10} = 0.5$. rain changes nothing, yes on these days. the definition also asks it of days without lightning, not given
2. over all emails, those with "offer" contain "free" more often than the rest. within spam alone and within ham (genuine mail) alone, "offer" says nothing about "free". independent? conditionally independent given the class? which does Naive Bayes need? -> dependent, "offer" raises the chance of "free" over all emails. conditionally independent given the class. the second
3. find the error: "In $P(X_1 \mid X_2, Y) = P(X_1 \mid Y)$, $X_2$ can be dropped because $X_2$ and $Y$ are independent." -> dropped because $X_1$ and $X_2$ are conditionally independent given $Y$. $X_2$ and $Y$ not assumed independent: if they were, $P(X_2 \mid Y) = P(X_2)$, the same for every class, no help in choosing
4. $P(X_1, X_2, X_3 \mid Y)$ by the multiplication rule for three events, all conditioned on $Y$. then the assumption. value when $P(X_1 \mid Y) = 0.6$, $P(X_2 \mid Y) = 0.4$, $P(X_3 \mid Y) = 0.5$? -> $P(X_1 \mid X_2, X_3, Y)$ times $P(X_2 \mid X_3, Y)$ times $P(X_3 \mid Y)$. first two become $P(X_1 \mid Y)$, $P(X_2 \mid Y)$. $0.6 \times 0.4 \times 0.5 = 0.12$
5. two fair coins. $A$ first is heads, $B$ second is heads, $D$ at least one is heads. $A$ and $B$ conditionally independent given $D$? -> no. $D$: HH, HT, TH. $P(B \mid D) = \frac{2/4}{3/4} = \frac23$. with $A$ too: HH, HT, $P(B \mid A, D) = \frac{1/4}{2/4} = \frac12$. different
6. house example sketched from memory: length, breadth, area, price, arrows. mark the conditional independence that holds and the one Naive Bayes would need, and why the second fails -> length and breadth each an arrow to area, area an arrow to price. given area, length adds nothing about price: holds. Naive Bayes needs length and area conditionally independent given the price (in bands). fails, area is computed from length

## Figures, where they help
- `storm`: after the reader's question, first table. `lightning`: right after it. `settings`: after the question why rain may be dropped. `twobytwo`: after the coins. `letters`: when features come in. `proof`: with steps 1 to 3. `proofend`: after the reader tries the left side. `estate`: before the objection about length and area
