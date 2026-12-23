# Facts for "Random variables: a number for every outcome"

Fragments on purpose: facts only, no wording to reuse. All numbers exact.

## Description (front matter), what it must cover
- what a random variable is, one number per outcome. a die, a coin, two dice. discrete and continuous. random variable against its distribution. plain text, no TeX

## Links (full addresses, use each once or more)
- outcome, sample space, event as a set of outcomes, three phone calls each voice or data with 8 outcomes: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/
- two dice, grid of 36 pairs, table and bars of the eleven sums (its Example 2), "at least one 6" (question 2 of its Test yourself): /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-probability-worked-examples/
- mean of a list of numbers: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/
- distribution, first met; rows of a table drawn from one distribution (IID): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/
- discrete and continuous columns of a table: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/
- $X = x_i$ read as "$X$ takes the value $x_i$", random variable named there without a full definition: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/
- features $X_1, \dots, X_n$ and class $Y$, each 0 or 1, joint distribution: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/01-why-naive-bayes-assumes-conditional-independence/
- next post, conditions on a distribution, expected value: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/
- continuous random variables in full: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/

## Headings other pages link to, keep these five exactly
- A number for every outcome (definition, capital $X$ and small $x$)
- A random variable and its distribution
- What X = 1 means
- Discrete and continuous
- The sum of two dice

## What problem this solves
- probability so far: given to events, sets of outcomes, such as "an even face", "a sum above 8" (link)
- a mean, a spread, a bar chart along an axis: need numbers (link mean)
- outcomes often not numbers: heads or tails, a pair of faces
- random variable = the join: a number for each outcome. probabilities of outcomes become probabilities of numbers, which can be drawn as bars, averaged, compared
- machine learning: pick a row at random, each numeric column is a random variable. "rows come from one distribution" (link IID) is a statement about random variables
- probability distributions, next post, start from here

## A number for every outcome. Figures `maps`, then `notrv`
- `maps`: three experiments, each outcome with an arrow to its number
  - one die, 6 outcomes: faces already numbers, simplest choice: face 1 gets 1, up to face 6 gets 6
  - a coin, 2 outcomes: not numbers, so numbers chosen: heads 0, tails 1
  - two dice, 36 outcomes: one choice is to number the pairs 1 to 36. (1,2) and (2,1) filled: different outcomes, given different numbers in this numbering
- question for the reader, before `notrv`: would every rule that hands out numbers do?
- no. every outcome must get a number, and only one
- `notrv`: two rules that fail. first: face 6 left without a number. second: heads gets both 0 and 1, so a toss that lands heads has no single value
- **random variable**: a variable that takes a number for each outcome of a random experiment, one and only one number per outcome
- outcome also called **sample point**: an element of the sample space $S$ (set of all outcomes, link)
- the same in mathematical language: a function, domain the sample space, values real numbers

$$
X : S \to \mathbb{R}
$$

- $X$ the random variable. $S$ sample space. $\mathbb{R}$ the real numbers. arrow: takes each element of $S$ to an element of $\mathbb{R}$
- a function gives each input exactly one output = "one and only one"
- two outcomes may share a number. one outcome may not have two
- not every real number has to be used: the die uses six of them
- notation: capital letter, usually $X$, for the random variable. small $x$ for a value it takes. $X = x$ reads "X takes the value x". die: $X = 3$ when face 3 comes up
- Java comparison: a method `double x(Outcome o)`. method fixed, nothing random in it, same outcome always gives the same number. random: which outcome is passed in. so the number is unknown until the experiment has run, the sense in which the variable is random

## Two dice: 36 outcomes
- question for the reader: two dice thrown, how many outcomes, so how many numbers does a numbering need?
- 6 faces of the first with each of 6 faces of the second: $6 \times 6 = 36$
- $2^n$ is for $n$ coins, two outcomes each. $n$ dice: $6^n$. two dice: $6^2 = 36$
- order matters: (1,2) = first die 1, second die 2. (2,1) = the other way round. two outcomes, as in the grid (link two dice)
- one numbering: by the sum, within one sum by the first die. (1,1) is 1, (1,2) is 2, (2,1) is 3, (1,3) is 4, (2,2) is 5, (3,1) is 6, ..., (6,6) is 36
- any order will do. need not start at 1: 100 to 135 works too. here, with outcomes that can be listed, any assignment of one number to each outcome is a random variable. such numbers are only names
- useful random variables: the number means something. on the same 36 outcomes:
  - sum of the two faces, 2 to 12
  - larger of the two faces, 1 to 6 (equal faces: that face)
  - number of sixes, 0, 1 or 2
  - face of the first die, 1 to 6
- each a different function on the same 36 outcomes. in each, several outcomes share a value: six pairs have the sum 7
- another: three phone calls, each voice or data (link), 8 outcomes. number of voice calls: values 0 to 3

## Discrete and continuous. Figure `kinds`
- **discrete random variable**: countable number of values = can be listed one after another, even if the list never ends
- examples: steps to the top of a tower; heads in two tosses, 0, 1 or 2
- values often whole numbers, but need not be: marks in halves, 0, 0.5, 1, ..., 5, can be listed, so discrete. listing is the test, not whole numbers
- all of the variables above (die, coin, two dice, calls) discrete
- **continuous random variable**: can take any value in an interval of the number line: weight, height, temperature, a length of time
- height, say anywhere from 150 cm to 200 cm: fills the whole stretch, no gaps, values cannot be listed
- `kinds`: three number lines. heads in two tosses, 3 separate points. marks in halves, 11 separate points. height, a whole stretch from 150 to 200, with 170 to 180 filled (probability above 0) and exactly 160 marked (probability 0)
- what changes: for a continuous variable one exact value, height exactly 160 cm, has probability 0. probabilities belong to intervals, such as 170 cm to 180 cm. for a discrete variable single values carry the probability
- continuous ones need more tools, own post (link). until then every random variable here is discrete
- same words, same sense, for the columns of a table (link). a column holds the values one random variable took, one per row

## A random variable and its distribution. Figure `rvdist`
- one fair die, $X$ = the face. question for the reader: $P(X = 1)$?
- one of six equally likely faces: $P(X = 1) = \frac16$. same for every face up to $P(X = 6) = \frac16$
- two tempting wrong answers. $\frac{1}{36}$: probability of one pair with two dice, only one die here. 1: the value $X$ takes, not its probability
- **probability distribution** of a discrete $X$: each value $X$ can take, with its probability. written $P(X = x)$, also $p(x)$ or $f(x)$; the next posts use $f(x)$
- distribution met before (link IID): values a random quantity can take and how likely each is. random variable = that random quantity, defined exactly
- `rvdist`: the coin in two rows. top, the random variable: H to 0, T to 1. bottom, its distribution: a bar of $\frac12$ at 0, a bar of $\frac12$ at 1
- two different questions. random variable: which number does each outcome get? (heads 0, tails 1). distribution: how likely is each number? fair coin: $P(X = 0) = \frac12$, $P(X = 1) = \frac12$
- give the sides other numbers: random variable changes. weight the coin towards heads: distribution changes, random variable stays as it was
- deeper: two different random variables can have the same distribution. two fair dice, face of the first and face of the second: each value 1 to 6 with $\frac16$, yet on (1,2) they give 1 and 2

## What X = 1 means
- $X = 1$ is an event: the set of outcomes that $X$ takes to 1

$$
\begin{aligned}
&P(X = x) \\
&= P(\{\, s \in S : X(s) = x \,\})
\end{aligned}
$$

- $s$ an outcome. $X(s)$ the number $X$ gives it. braces: every outcome whose number is $x$
- so "probability that $X$ is 1" = probability of the outcomes labelled 1
- one die: $X = 1$ is face 1. says nothing about a second die
- two dice, pairs numbered 1 to 36: $X = 1$ is the single pair (1,1). $P(X = 1)$ is another way of asking for the probability of (1,1)
- several outcomes share a value: the event holds all of them. sum of two dice, $X = 7$: six pairs
- each outcome has exactly one number: events $X = 1$, $X = 2$, ... share no outcome, and between them hold every outcome. that is why the probabilities of a discrete distribution add to 1, one of the two conditions in the next post (link)

## Two dice and a coin, worked. Figure `onecell`
- pairs numbered by their sum, as above. $X = 1$ is (1,1). both dice fair, all 36 pairs equally likely
- question for the reader, before `onecell`: is $P(X = 1)$ equal to $\frac{1}{36}$ or $\frac{6}{36}$?

$$
P(X = 1) = P(\{(1, 1)\}) = \tfrac{1}{36}
$$

- $\frac{6}{36}$: a different event, first die shows 1. six of the 36 pairs start with 1
- $X = 1$ does not count ones. it is the name given to the outcome (1,1), first die 1 and second die 1, so one cell
- `onecell`: two grids. left, one cell filled, (1,1), 1 of 36. right, a column of six cells filled, first die shows 1, 6 of 36
- the coin the same way: tails 1, heads 0. $P(X = 1)$ = probability of tails, $P(X = 0)$ = probability of heads. $\frac12$ each for a fair coin

## The sum of two dice. Figure `sumgrid`, then demo `choose`
- sum of two dice was a random variable already in Example 2 (link two dice): $X$ stood for the sum, $P(X = 2) = \frac{1}{36}$ found by counting cells. its eleven probabilities, a table and bars there, were the distribution of $X$
- `sumgrid`: same grid and bars redrawn. top, the sum in each of 36 cells, six cells of $X = 7$ filled. bottom, bars for 2 to 12, each as tall as its number of cells
- $X = 7$: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1). $P(X = 7) = \frac{6}{36} = \frac16$
- each bar = one event $X = x$. height = number of cells in it, out of 36
- other rules on the same 36 cells give other distributions
- demo `choose`: buttons for five rules: sum, larger face, sixes, first die, pair number. grid shows each cell's number, shaded by it. bars of $P(X = x)$ below, one fixed scale for all rules, so heights compare from rule to rule. starts on the sum
- question for the reader, before the demo: which rule puts the most probability on a single value? the table comes after the demo, so that it does not give the answer away
- counts, each out of 36:

| $X$ | Values | Cells per value |
| --- | --- | --- |
| pair number | 1 to 36 | 1 each |
| sum | 2 to 12 | 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1 |
| larger face | 1 to 6 | 1, 3, 5, 7, 9, 11 |
| number of sixes | 0, 1, 2 | 25, 10, 1 |
| first die | 1 to 6 | 6 each |

- answer: number of sixes, $\frac{25}{36}$ on the value 0. 25 pairs have no six, $5 \times 5$
- the 36 outcomes and their probabilities never change. the bars follow from the rule
- pair number, first die: probability spread evenly over the values. sum: piled up in the middle. larger face: piled up towards the top

## The features were random variables
- features $X_1, \dots, X_n$ and class $Y$ of the Naive Bayes post (link): random variables, each 0 or 1. experiment: pick a row at random
- counted there for each class, a probability for every combination of the features' values: the joint distribution of the features in that class (defined in that post)
- conditional independence post (link) already read $X = x_i$ as "X takes the value $x_i$", same notation

## Figures and demo, in order
- `maps`: three random variables as arrows from outcomes to numbers
- `notrv`: two rules that are not random variables
- `kinds`: possible values on three number lines
- `rvdist`: coin, random variable above, distribution below
- `onecell`: one cell against a column of six
- `sumgrid`: grid of sums and its bars
- demo `choose`: five rules on one grid

## Symbols
- $S$: "S", the sample space, all outcomes
- $s$: "s", one outcome
- $\mathbb{R}$: "R", the real numbers
- $X$: "X", a random variable (capital)
- $x$: "x", a value it takes (small)
- $X : S \to \mathbb{R}$: "X from S to R", a function giving each outcome a real number
- $X(s)$: "X of s", the number given to outcome $s$
- $X = x$: "X takes the value x", an event
- $P(X = x)$: "probability that X takes the value x"

## To remember
- random variable: one and only one number for each outcome. a function from the sample space to the real numbers
- capital $X$ the random variable, small $x$ a value. $X = x$ is the event of every outcome that gets $x$
- outcomes that are not numbers are given numbers. any numbering of listed outcomes will do, useful ones mean something, such as the sum
- $n$ dice: $6^n$ outcomes. (1,2) and (2,1) are different
- discrete: values can be listed. continuous: any value in an interval, one exact value has probability 0
- random variable: which number each outcome gets. distribution $P(X = x)$: how likely each number is

## Test yourself
1. three fair coins, $X$ = number of heads. list the 8 outcomes with their $X$, then $P(X = x)$ for every value -> HHH 3. HHT, HTH, THH 2. HTT, THT, TTH 1. TTT 0. $P(X = 0) = \frac18$, $P(X = 1) = \frac38$, $P(X = 2) = \frac38$, $P(X = 3) = \frac18$, total 1
2. find the error: "The sum of two dice takes 11 values, so $P(X = 4) = \frac{1}{11}$." -> the 11 sums are not equally likely, the 36 pairs are. sum 4: (1,3), (2,2), (3,1). $\frac{3}{36} = \frac{1}{12}$
3. discrete or continuous: (a) failed sign-ins to an account in an hour (b) time a server takes to answer one request (c) a film's rating in half stars, 0.5 to 5 -> (a) discrete: 0, 1, 2, ... (b) continuous: any time in an interval (c) discrete: ten values that can be listed, not all whole numbers
4. two fair dice, $X$ = larger face. list the pairs with $X = 3$, give $P(X = 3)$, then $P(X = 6)$ -> (1,3), (2,3), (3,3), (3,2), (3,1): $\frac{5}{36}$. for 6: the column and the row of 6 hold $6 + 6 - 1 = 11$ cells, (6,6) shared: $\frac{11}{36}$
5. two fair dice, $Y$ = number of sixes. write "at least one die shows 6" as an event about $Y$, find its probability, compare with question 2 of the Test yourself in the two dice post (link) -> $Y \ge 1$, that is $Y = 1$ or $Y = 2$: $\frac{10 + 1}{36} = \frac{11}{36}$. complement: $1 - P(Y = 0) = 1 - \frac{25}{36} = \frac{11}{36}$. same answer as there, reached through a random variable
6. from memory: sketch a fair coin's random variable and its distribution as two rows, every number written in -> top: H to 0, T to 1 (or any two different numbers). bottom: a bar at each of the two numbers, each $\frac12$
