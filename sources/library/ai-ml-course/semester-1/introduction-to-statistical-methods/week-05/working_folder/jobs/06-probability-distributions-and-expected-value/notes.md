# Facts for "Discrete probability distributions, and the expected value"

Fragments on purpose: facts only, no wording to reuse. All numbers exact.

## Description (front matter), what it must cover
- when a list of probabilities or a formula is a valid distribution, finding a missing probability, the uniform distribution of a fair die, the expected value as each value times its probability, added: the balance point. plain text, no TeX

## Links (full addresses, use each once or more)
- random variable, its distribution, capital $X$ and small $x$, events $X = x$ share no outcome and cover the sample space, sum of two dice, numbering of 36 pairs, discrete and continuous: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/
- axioms of probability, addition rule, law of large numbers: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/
- Example 1 there: lists of probabilities checked the same way. Example 2: cells counted for the sum of two dice: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-probability-worked-examples/
- the mean, mean of a frequency table, ruler with weights that balances at the mean, population mean $\mu$, ten mornings with mean 39.6 minutes, coffee survey: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/
- probability estimation, one number per class adding to 1: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/08-the-words-of-the-textbook/
- fair die's distribution drawn; accuracy as an average of 1s and 0s: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/
- "expected value" in the testing sense: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/ and /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/
- rules for $E(aX + b)$, variance, more tables with an unknown $k$: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/
- cumulative distribution function, $P(X \le x)$: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/02-the-cumulative-distribution-function/
- continuous random variables; exponential and continuous uniform: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/
- Bernoulli and binomial: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/07-the-bernoulli-and-binomial-distributions/
- Poisson: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/01-the-poisson-distribution/
- normal: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/02-the-normal-distribution/
- Student's t: no post yet, name it without a link

## Heading other pages link to, keep it exactly
- The two conditions

## What problem this solves
- classifier with a probability per class (link): one number from 0 to 1 for each class, adding to 1. a small distribution
- accuracy on test rows (link): average of 1 for each row right, 0 for each wrong. estimates an expected value; closer to the model's true accuracy with more rows, when the rows are independent draws from one distribution
- two ideas under both: what makes a list of numbers a valid distribution; the expected value, the centre of a distribution
- reminder: random variable $X$ (link) gives each outcome one number. its distribution: probability of each value $x$, $P(X = x)$
- everything here: discrete random variables, values that can be listed

## The probability function. Figure `forms`
- **probability function** of a discrete $X$: for each value, the probability that $X$ takes it

$$
f(x) = P(X = x)
$$

- capital $X$ the random variable. small $x$ one of its values. $f(x)$ a number from 0 to 1
- $f(x)$ and $p(x)$: two short ways to write $P(X = x)$, same meaning. $f(x)$ from here on
- also **probability mass function**, **pmf**: each value carries a lump, or mass, of probability
- sometimes "probability distribution function" too. most books keep "distribution function" for $P(X \le x)$, the probability of $x$ or less (link cumulative)
- in the mean post, $f$ was a frequency, a count. here $f(x)$ a probability
- three ways to give a distribution: table, graph with a bar over each value, formula
- example, the driving test: a student passes at the first, second or third attempt. $X$ = number of attempts

$$
f(x) = \frac{4 - x}{6}, \qquad x = 1, 2, 3
$$

- question for the reader, before `forms`: $f(1)$, $f(2)$, $f(3)$?
- $f(1) = \frac36 = \frac12$, $f(2) = \frac26 = \frac13$, $f(3) = \frac16$
- `forms`: the test as formula, table, graph
- same information in all three. formula: shortest, says how each number is made. table: easiest for looking up. graph: shape at once, one attempt most likely, three least
- the formula is given with the problem. nothing in the problem derives it
- once the distribution is known, probabilities of other events follow: add $f(x)$ over the values in the event. passing within two attempts: $X = 1$ or $X = 2$, no shared outcome, so they add (addition rule, link)

$$
P(X \le 2) = \tfrac12 + \tfrac13 = \tfrac56
$$

- the end value counts or not: $P(X \le 2)$ includes 2, $P(X < 2) = f(1) = \frac12$ does not
- complement check: $1 - f(3) = 1 - \frac16 = \frac56$

## The two conditions. Figure `checks`
- question for the reader, before `checks`: which can be a probability function on $x = 1, 2, 3$: (a) $\frac{4 - x}{6}$, (b) $\frac{4 - x}{5}$, (c) $\frac{5 - 2x}{3}$?
- $f$ on the values of a discrete random variable is valid exactly when both hold

$$
\begin{aligned}
&f(x) \ge 0 \text{ for every } x \\
&\textstyle\sum_x f(x) = 1
\end{aligned}
$$

- first: no probability is negative. second: the probabilities of all the values add to 1. $\sum_x$: sum over every value $x$ that $X$ can take
- (a) $\frac12, \frac13, \frac16$: none below 0, total 1. valid
- (b) $\frac35, \frac25, \frac15$: total $\frac65$. fails the second
- (c) $1, \frac13, -\frac13$: total exactly 1, but $f(3) = -\frac13$. fails the first. checking only the total would let it through
- `checks`: each function's three values laid end to end from 0 against a dashed line at 1. (a) ends on the line. (b) runs past it. (c) runs past, then the negative third value steps back to the line
- why these two: axioms of probability (link) applied to the events $X = 1$, $X = 2$, $X = 3$. they share no outcome and together cover the sample space (link random variables). axiom 2: each at least 0. axiom 3: their probabilities add to that of the whole sample space. axiom 1: that is 1
- often written $0 \le f(x) \le 1$. upper limit true, and it follows from the two: all at least 0 and adding to 1, so none above 1. checking it does no harm, rules out nothing more
- steps for a formula: put in each value, check each result is at least 0, check the total is 1
- values of $X$ may be negative, probabilities may not. a game's gain: $-1$, 0, 2 dollars with 0.3, 0.2, 0.5: valid

## A missing probability. Figure `missing`
- the total of 1 finds one unknown
- umbrellas a small shop sells in a day, $X$, made-up numbers:

| $x$ | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| $f(x)$ | 0.1 | 0.3 | ? | 0.2 |

- question for the reader, before `missing`: $f(2)$?

$$
\begin{aligned}
f(2) &= 1 - (0.1 + 0.3 + 0.2) \\
&= 0.4
\end{aligned}
$$

- `missing`: the four values end to end from 0 to 1; the gap left for $f(2)$ is 0.4
- 0.4 is at least 0, so the table is valid
- then $P(X \ge 2) = 0.4 + 0.2 = 0.6$, but $P(X > 2) = 0.2$, the value 2 left out
- unknown constant, same idea. driving test with $k$ in place of $\frac16$: $f(x) = k(4 - x)$ for $x = 1, 2, 3$

$$
\begin{aligned}
3k + 2k + k &= 1 \\
6k &= 1, \quad k = \tfrac16
\end{aligned}
$$

- so the 6 under $4 - x$ is the total $3 + 2 + 1$: dividing by the total makes the values add to 1
- after finding $k$, put it back and check the first condition too. $f(x) = k(5 - 2x)$ for $x = 1, 2, 3$: $3k + k - k = 3k = 1$, $k = \frac13$, which is function (c), $f(3) = -\frac13$. no other $k$ gives total 1, so no $k$ makes it valid
- more such tables, with mean and variance: link expectation rules

## The discrete uniform distribution
- $X$ with a finite number $n$ of values, all equally likely: each has probability $\frac1n$

$$
f(x) = \frac{1}{n}
$$

- $n$: how many values $X$ can take. name: **discrete uniform distribution**
- valid: $\frac1n > 0$, and $n$ values of $\frac1n$ add to 1
- fair die: $n = 6$, $f(x) = \frac16$ for $x = 1, \dots, 6$. six bars of one height (link IID post)
- the 36 pairs of two fair dice numbered 1 to 36 (link random variables): uniform, $n = 36$, each $\frac{1}{36}$
- sum of two fair dice: not uniform. 7 comes from 6 of the 36 pairs, 2 from only 1 (link random variables, Example 2)
- fair coin, tail 0, head 1: uniform, $n = 2$
- that coin also a case of the **Bernoulli distribution** (link): values 0 and 1, 1 with probability $p$, 0 with probability $1 - p$, for any $p$ from 0 to 1. uniform only when $p = \frac12$

## Where a distribution comes from
- depends on the situation. die: symmetry, six faces nothing tells apart, equal shares. driving test: given. counting equally likely outcomes: the sum of two dice
- most real quantities: hard to build from nothing. so standard families, each suited to one kind of situation
- discrete:
  - Bernoulli: one try with two outcomes (link)
  - binomial: number of successes in a fixed number of independent tries, same chance each time (link)
  - Poisson: number of events in a stretch of time or space, at a steady average rate (link)
- continuous (link):
  - normal: measurements that cluster round an average, symmetric (link)
  - continuous uniform: every equal stretch of an interval equally likely
  - exponential: waiting time until the next event, at a steady rate
  - Student's t: used for a mean estimated from a small sample of normal data when the population's spread is not known
- the skill: choosing the family that fits. Java comparison: picking the standard collection that fits an access pattern, not writing a new one

## The expected value. Figure `die`
- a distribution has a centre, as a data set does. mean of a random variable: the point where the distribution balances. a measure of central tendency (link mean)
- names: **expected value**, **expectation**, mean of $X$

$$
E(X) = \mu = \sum_x x \, f(x)
$$

- sum over every value $x$ that $X$ can take. $f(x)$ its probability. $\mu$ (mu) the same number under the letter for a mean
- with the event in full: $E(X) = \sum_x x \, P(X = x)$. same formula. $x\,f(x)$ is each value times its probability
- question for the reader, before the working and `die`: $E(X)$ for one fair die?

$$
\begin{aligned}
E(X) &= \textstyle\sum_x x \cdot \tfrac16 \\
&= (1 + 2 + \dots + 6) \times \tfrac16 \\
&= \tfrac{21}{6} = 3.5
\end{aligned}
$$

- `die`: six equal bars balance at 3.5, halfway between faces 3 and 4
- no face shows 3.5. an expected value need not be a value $X$ can take. like the mean of ten mornings, 39.6 minutes, every time a whole minute (link mean)
- "expected": the average weighted by probability, not the value to expect on one roll
- different meaning in software testing: "expected value" = the answer a test asserts beside the actual one, as in the Machine Learning posts (two links)
- unit: that of $X$, such as attempts or umbrellas
- deeper: with a finite list of values $E(X)$ always exists. with an endless list the sum has to settle to a finite number, and for some distributions it does not

## The expected value and the plain average. Figures `drive`, `twelve`
- expectation, mean, average: often used as one word. for the die, one number. not always
- question for the reader, before `drive`: $E(X)$ for the driving test, against the plain average of 1, 2, 3, which is 2?

$$
\begin{aligned}
E(X) &= 1 \cdot \tfrac12 + 2 \cdot \tfrac13 + 3 \cdot \tfrac16 \\
&= \tfrac36 + \tfrac46 + \tfrac36 \\
&= \tfrac{10}{6} = \tfrac53 \approx 1.67
\end{aligned}
$$

- `drive`: step 1 multiply each value by its probability, step 2 add
- $\frac53$ attempts, below 2. plain average: weight $\frac13$ for each value. expected value: each value weighted by its probability. half the weight on one attempt, so the centre moves towards 1
- equally likely values: every $f(x) = \frac1n$, $\sum x\,f(x) = \frac1n \sum x$ = plain average. so the die agrees
- unequal probabilities: usually different, not always. exception: a distribution symmetric about its middle value, as in question 2 of Test yourself
- twelve made-up students that match the test exactly: 6 at the first attempt, 4 at the second, 2 at the third
- `twelve`: students as dots above, distribution below, one axis. shares $\frac{6}{12}, \frac{4}{12}, \frac{2}{12}$ = $\frac12, \frac13, \frac16$. both centres $\frac53$. ring at the plain average, 2
- total attempts $6 \cdot 1 + 4 \cdot 2 + 2 \cdot 3 = 20$. mean $\frac{20}{12} = \frac53$. mean of a frequency table, $\sum fx / N$ in the mean post (link)
- here the count of value $x$ is $n_x$, to keep $f$ for probabilities. $N$ = number of observations

| | Data | pmf |
| --- | --- | --- |
| Weight of $x$ | $n_x / N$ | $f(x)$ |
| Weights add to | 1 | 1 |
| Centre, driving test | $20/12$ | $5/3$ |

- one formula with two kinds of weight:

$$
\begin{aligned}
\text{data: } & \textstyle\sum_x x \, n_x / N \\
\text{distribution: } & \textstyle\sum_x x \, f(x)
\end{aligned}
$$

- real data: shares only come close to the probabilities. law of large numbers (link): with independent trials run the same way, each share $n_x / N$ tends to $f(x)$ as $N$ grows. so the average tends to $\sum x\,f(x)$
- expected value = long-run average. thousands of students taking this test: average attempts close to 1.67
- balance picture: ruler with weights (link mean). each bar a weight as heavy as its probability. pivot at $\frac53$. tall bar at 1 pulls it left of 2
- why the letter $\mu$: one member picked at random from a population, every member equally likely, $X$ = its value. $f(x)$ = share of the population with value $x$. $E(X)$ = population mean $\mu$ (link mean)

## Drag the probabilities. Demo `drag`
- demo `drag`: starts at the driving test. drag a bar to change its probability; other bars grow or shrink in proportion. total stays 1, none below 0: every position a valid distribution. line and triangle under the axis mark $E(X)$. two buttons: driving test, die
- question for the reader, before the demo: bar at 3 grows, which way does the balance point move?
- it moves right. the balance point follows the weight, towards the value that gains
- always between the smallest and the largest value. all the weight on one value: sits on that value. six equal bars: 3.5
- bar labels rounded to two decimals, so they may not add to exactly 1

## X, x and E(X), three different things
- $X$: the random variable. $x$: one value it takes, such as 2 attempts (link random variables). $E(X)$: one number, belongs to the whole distribution
- so small $x$ is not the random variable, capital $X$ is not the expected value

## What comes next
- next (link expectation rules): $E(aX) = a\,E(X)$ and $E(X + b) = E(X) + b$ for constants $a$, $b$
- two cautions for $X$ and $Y$, same link: $E(X/Y)$ is not in general $E(X)/E(Y)$. $E(XY)$ is not in general $E(X)\,E(Y)$; it is when $X$ and $Y$ are independent
- variance, the spread of a distribution, same link

## Figures and demo, in order
- `forms`: driving test as formula, table, graph
- `checks`: three functions against the line at 1
- `missing`: the gap that $f(2)$ fills
- `die`: six equal bars balancing at 3.5
- `drive`: expected value in two steps
- `twelve`: twelve students and the distribution on one axis
- demo `drag`: bars to drag, balance point follows

## Symbols
- $X$: "X", a random variable (capital)
- $x$: "x", one value it takes (small)
- $P(X = x)$: "probability that X equals x"
- $f(x)$, $p(x)$: "f of x", "p of x", both short for $P(X = x)$
- $\sum_x$: "sum over x", over every value $X$ can take
- $n$: "n", how many values $X$ can take, in the uniform distribution
- $k$: "k", a constant to be found
- $E(X)$: "E of X", expected value of $X$
- $\mu$: "mu", the same number, the mean
- $n_x$: "n sub x", how many observations have the value $x$
- $N$: "N", number of observations

## To remember
- $f(x) = P(X = x)$, the probability function or pmf. table, graph or formula
- valid when every $f(x) \ge 0$ and $\sum f(x) = 1$. both checks needed. none above 1 follows
- missing probability: 1 minus the rest. unknown $k$: set the total to 1, solve, then check no probability is negative
- discrete uniform: $n$ equally likely values, $f(x) = \frac1n$
- $E(X) = \sum x\,f(x)$: each value times its probability, added. the balance point. need not be a value $X$ can take: 3.5 for a die
- equals the plain average when the values are equally likely; otherwise usually not: $\frac53$ against 2 for the driving test
- long-run average of many independent observations

## Test yourself
1. is $f(x) = \frac{x}{10}$, $x = 1, 2, 3, 4$, a probability function? if so, $E(X)$ -> $\frac{1}{10}, \frac{2}{10}, \frac{3}{10}, \frac{4}{10}$: none below 0, total 1, valid. $E(X) = \frac{1 + 4 + 9 + 16}{10} = 3$
2. fair coin tossed twice, $X$ = number of heads. table, sketch as bars, $E(X)$, compare with the plain average of the values -> HH, HT, TH, TT equally likely. $P(X = 0) = \frac14$, $P(X = 1) = \frac12$, $P(X = 2) = \frac14$, middle bar twice as tall. $E(X) = 0 + \frac12 + \frac24 = 1$. plain average also 1, though values not equally likely: bars symmetric about 1
3. find the error: "A spinner lands on 1, 2 or 10 with probabilities 0.5, 0.3 and 0.2, so its expected value is $(1 + 2 + 10)/3 \approx 4.33$." -> dividing by 3 treats the values as equally likely, they are not. $1 \times 0.5 + 2 \times 0.3 + 10 \times 0.2 = 0.5 + 0.6 + 2 = 3.1$
4. coffee survey (link mean): 20 people, cups a day: 4 said 0, 7 said 1, 6 said 2, 3 said 3. one of the 20 picked at random, $X$ = their cups. distribution, check, $E(X)$ -> $0.2, 0.35, 0.3, 0.15$ for 0, 1, 2, 3. none negative, total 1. $0 + 0.35 + 0.6 + 0.45 = 1.4$ cups = mean of the 20 answers, $\frac{28}{20}$, the population mean $\mu$ of these 20
5. $X$ takes 1, 2, 3, 4 with $f(x) = k(5 - x)$. find $k$, $P(X > 2)$, $E(X)$ -> $4k + 3k + 2k + k = 10k = 1$, $k = 0.1$. $0.4, 0.3, 0.2, 0.1$, none negative. $P(X > 2) = 0.2 + 0.1 = 0.3$, the 2 left out. $E(X) = 0.4 + 0.6 + 0.6 + 0.4 = 2$
6. probabilities for 1, 2, 3 that make a valid distribution with $E(X) = 2.5$ -> one answer: $0, \frac12, \frac12$, $1 + 1.5 = 2.5$. another: $\frac16, \frac16, \frac46$, $\frac{1 + 2 + 12}{6} = \frac{15}{6} = 2.5$
7. from memory: sketch the driving test's three bars, mark the balance point, why left of 2? -> $\frac12, \frac13, \frac16$ over 1, 2, 3, balance at $\frac53 \approx 1.67$. half the probability on 1, only $\frac16$ on 3
