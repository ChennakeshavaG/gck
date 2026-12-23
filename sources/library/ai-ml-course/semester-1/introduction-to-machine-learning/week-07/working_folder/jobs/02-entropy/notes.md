# Facts for "Entropy: how mixed a group is"

Fragments on purpose: facts only, no wording to reuse. All numbers exact. Log base 2 unless said otherwise.

## Links (full addresses, use each once or more)
- pure node, tree grown greedily one question at a time, the ten loans, the tennis tree (post before this one, same week): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/
- expected value, each value times its probability, added: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/
- independent events, chance of both = product: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/
- binary cross-entropy, a loss that also uses minus a log: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/

Later, not on the site yet, so named in words with no link:
- comparing questions by the entropy of the groups they make: next post of this week

## What problem this solves. Figure `groups`
- a tree is grown greedily: at each node, the best question for the rows there (link: post before)
- a good question leaves groups that are nearly all one class. an earlier example picked its questions by common sense. a computer needs a number
- wanted: a number for one group of rows, from its class counts only. 0 for a **pure** group (all one class). largest for an even mix. in between otherwise
- pure group: could be a leaf, class certain. even mix of two classes: naming the class of a row is like calling a coin toss
- ask the reader before the figure: three groups of 14 rows: 14 and 0; 9 and 5; 7 and 7. put in order from least to most mixed. is 9 and 5 nearer to pure or to even?
- figure `groups`: these three, triangles one class, squares the other. entropy beside each: 0, 0.940, 1. $H$ = entropy. 9 and 5 scores close to the even mix
- **entropy**: the name of this number. in a tree it measures **impurity**, how mixed the classes are. other words in books for the same idea: disorder, uncertainty, unpredictability
- built in two steps: surprise of one event, then the average surprise

## Surprise: how much one event tells you. Figure `surprise`
- everyday: "the sun rose today", certain, tells nothing. "it snowed in Chennai", very unlikely, tells a lot
- **information**, also called **surprise**, of an event with probability $p$:

$$
I = \log_2 \frac{1}{p} = -\log_2 p
$$

- unit: **bit**. one bit = surprise of a fair coin landing heads
- condition: $p$ above 0, at most 1. an event with $p = 0$ never happens, no surprise defined
- the two forms are equal because $\log \frac{1}{p} = -\log p$. log of a number between 0 and 1 is negative, so the minus makes the result 0 or more
- refresher, log base 2: $\log_2 x$ = the power to which 2 is raised to give $x$. $2^3 = 8$ so $\log_2 8 = 3$. $2^0 = 1$ so $\log_2 1 = 0$. $2^{-1} = \frac12$ so $\log_2 \frac12 = -1$. $2^{-2} = \frac14$ so $\log_2 \frac14 = -2$
- calculator with only $\ln$ or $\log_{10}$: $\log_2 x = \frac{\ln x}{\ln 2}$, with $\ln 2 = 0.693$. or $\frac{\log_{10} x}{\log_{10} 2}$, with $\log_{10} 2 = 0.301$
- table:

| $p$ | $-\log_2 p$ in bits |
| --- | --- |
| 1 | 0 |
| 0.8 | 0.32 |
| 0.5 | 1 |
| 0.25 | 2 |
| 0.2 | 2.32 |

- worked question, ask before figure `surprise`: event A has probability 0.2, event B 0.8. which carries more information?
  - A: $-\log_2 0.2 = 2.32$ bits. B: $-\log_2 0.8 = 0.32$ bits. A, the rarer one
- figure `surprise`: curve falling from very high near $p = 0$ to 0 at $p = 1$. three points marked
- each halving of $p$ adds exactly 1 bit: 0.5, 0.25, 0.125 give 1, 2, 3
- so surprise rises as $p$ falls, but it is not in proportion to $\frac{1}{p}$: halving $p$ doubles $\frac{1}{p}$ and only adds 1 to the surprise

### Why a log
- two independent events (link): chances multiply. surprises should add: news of one plus news of the other
- log turns a product into a sum: $\log(ab) = \log a + \log b$
- two fair coins, both heads: $p = \frac12 \times \frac12 = \frac14$. surprise 2 bits = 1 + 1
- $\frac{1}{p}$ alone fails twice: a certain event would get 1, not 0. and an event of $\frac12$ with an independent one of $\frac14$ has $p = \frac18$, so 8, while 2 + 4 = 6. with logs: 1 + 2 = 3, right

### Why base 2
- bits: one bit = one yes or no answer when both answers are equally likely
- one of 4 equally likely things: 2 yes or no questions find it, $\log_2 4 = 2$. one of 8: 3
- question: is the base 2 because there are two classes, yes and no? no. from information theory, counted in bits. stays 2 with three classes or ten

## Entropy: the average surprise. Figure `average`
- group $S$ of rows. draw one row at random: its class is an event, class $i$ with probability $p_i$
- $p_i$ = share of class $i$ in the group = rows of class $i$ divided by all rows in the group. shares add to 1
- average the surprise over the classes, each weighted by how often it happens:

$$
H(S) = -\sum_{i=1}^{c} p_i \log_2 p_i
$$

- $c$ = number of classes. $H(S)$ said "the entropy of S". some books write $I(X)$ for it
- same as an expected value (link): value = surprise $-\log_2 p_i$, probability = $p_i$. the minus is moved to the front of the sum
- two classes, positive and negative, shares $p_+$ and $p_-$ with $p_- = 1 - p_+$:

$$
H(S) = -p_+ \log_2 p_+ - p_- \log_2 p_-
$$

- how to remember: one term per class, minus share times log of share
- short form for counts: $[9+, 5-]$ = 9 positive rows, 5 negative rows
- **an empty class**: share 0. $\log_2 0$ does not exist. by agreement $0 \log_2 0$ counts as 0. fits, since $p \log_2 p$ comes ever closer to 0 as $p$ falls to 0. meaning: a class with no rows adds nothing

### Why the share stands in front of the log
- question: surprise was only $-\log_2 p$. why the extra factor $p_i$?
- surprise is for one event. entropy is for the whole group, so it is an average, and $p_i$ is the weight
- 9 rows in 10 of one class: that class's surprise is met 9 times in 10, so weight 0.9. the rare class: weight 0.1
- (0.9, 0.1): surprises 0.152 and 3.322. weighted: $0.9 \times 0.152 + 0.1 \times 3.322 = 0.469$. plain mean would be 1.737, far too high, as if the rare class came up half the time

### 9 and 5, term by term
- $[9+, 5-]$, 14 rows. steps:
  - shares: $\frac{9}{14} = 0.643$, $\frac{5}{14} = 0.357$
  - surprises: $-\log_2 \frac{9}{14} = 0.637$, $-\log_2 \frac{5}{14} = 1.485$
  - share times surprise: 0.4098 and 0.5305
  - sum: 0.9403, so 0.940
- (rounded to three places the parts are 0.410 and 0.531, which add to 0.941. round only at the end)
- figure `average`: each class a bar. width = share, height = surprise, area = its term: 0.410 and 0.531. dashed line = average height, 0.940. total width is 1, so total area = average height = entropy

## Worked groups
- ask the reader to guess each before working it: near 0, near 1, or between?
- all one class, $[14+, 0-]$:

$$
-\tfrac{14}{14} \log_2 \tfrac{14}{14} - 0 = 0
$$

  because $\log_2 1 = 0$, and the empty class adds 0
- even, $[7+, 7-]$:

$$
-\tfrac12 \log_2 \tfrac12 - \tfrac12 \log_2 \tfrac12 = \tfrac12 + \tfrac12 = 1
$$

  because $\log_2 \frac12 = -1$
- $[3+, 1-]$: $0.75 \times 0.415 + 0.25 \times 2 = 0.311 + 0.5 = 0.811$
- $[2+, 1-]$: $\frac23 \times 0.585 + \frac13 \times 1.585 = 0.390 + 0.528 = 0.918$
- summary table:

| Group | Entropy in bits |
| --- | --- |
| $[14+, 0-]$ | 0 |
| $[3+, 1-]$ | 0.811 |
| $[2+, 1-]$ | 0.918 |
| $[9+, 5-]$ | 0.940 |
| $[7+, 7-]$ | 1 |

- question: are counts such as 14 and 0 special? no, only examples. any counts work
- only the shares matter, not the size: $[3+, 1-]$, $[6+, 2-]$ and $[75+, 25-]$ all 0.811
- which class is which does not matter: $[9+, 5-]$ and $[5+, 9-]$ both 0.940. entropy says how mixed, not which class is common

### In Java. Copy exactly

```java
static double entropy(int... counts) {
  int total = 0;
  for (int n : counts) total += n;
  double h = 0;
  for (int n : counts) {
    if (n == 0) continue;  // 0 log 0 = 0
    double p = (double) n / total;
    h -= p * Math.log(p) / Math.log(2);
  }
  return h;
}
```

- `entropy(9, 5)` returns 0.9402859586706311. `entropy(14, 0)` returns 0.0
- `Math.log` is the natural log, so divide by `Math.log(2)`
- without the `n == 0` line: `0 * Math.log(0)` is NaN in Java, and the whole sum becomes NaN
- needs at least one row in the group

## The whole curve for two classes. Figure `curve`
- one number, $p_+$, fixes a two-class group, so entropy can be drawn against it
- figure `curve`: arch. 0 at both ends, top 1 at $p_+ = 0.5$, same on both sides. worked groups marked by their counts
- values:

| Shares | Entropy |
| --- | --- |
| 0.1 and 0.9 | 0.469 |
| 0.2 and 0.8 | 0.722 |
| 0.3 and 0.7 | 0.881 |
| 0.4 and 0.6 | 0.971 |
| 0.5 and 0.5 | 1 |

- steep near the ends, flat at the top. share 0 to 0.1: entropy up 0.469. share 0.4 to 0.5: up only 0.029
- consequence: a few rows of another class in a pure group raise entropy a lot. an uneven group such as 9 and 5 still scores near 1
- for exactly two classes entropy is never below 0 and never above 1. more classes: can pass 1

## More than two classes. Figure `four`
- same formula, one term per class. lowest 0, when all rows are one class. highest $\log_2 k$, when $k$ classes have equal shares: 1 for two, 1.585 for three, 2 for four, 3 for eight
- why $\log_2 k$: each share $\frac1k$, each surprise $\log_2 k$, average of equal numbers is that number
- five rows of each of three classes: $3 \times \frac13 \times 1.585 = 1.585$
- worked question, four classes:
  - fewest bits to give each of 4 classes its own code of the same length? $\log_2 4 = 2$: 00, 01, 10, 11. when the log is not whole, round up: 5 classes, $\log_2 5 = 2.32$, so 3 bits
  - entropy with equal shares: $-4 \times \frac14 \log_2 \frac14 = 2$ bits
  - shares become uneven: up or down? ask before figure `four`. down. example (0.7, 0.1, 0.1, 0.1):

$$
\begin{aligned}
H &= 0.7 \times 0.5146 \\
  &\quad + 3 \times 0.1 \times 3.3219 \\
  &= 0.3602 + 0.9966 \\
  &= 1.357
\end{aligned}
$$

  - reason: one class is now the likely one, so its draw surprises little, and that happens most often
- condition: equal shares give the most for a fixed number of classes. any uneven shares over the same classes give less
- figure `four`: bars of the shares, even 2 bits, uneven 1.357 bits
- deeper: codes of different lengths can use this. A = 0, B = 10, C = 110, D = 111 with those uneven shares: average $0.7 \times 1 + 0.1 \times 2 + 0.1 \times 3 + 0.1 \times 3 = 1.5$ bits, less than 2. no code that can be read back without doubt has an average length per class below the entropy, 1.357

## If the log has another base
- every entropy is multiplied by one and the same positive number (any base above 1). natural log: times $\ln 2 = 0.693$, unit then called nat
- $[9+, 5-]$: 0.940 bits = 0.652 nats. $[7+, 7-]$: 1 bit = 0.693 nats. $[3+, 1-]$: 0.811 bits = 0.562 nats. same order either way
- so the choice of question never depends on the base, as long as one base is used throughout. here: always 2

## Low is good when growing a tree
- goal of a question: groups of low entropy. 0 is best. on real data often small but not 0, such as 0.1 or 0.2, and the common class is still a good answer
- question: would high entropy not give the model more varied data to learn from?
  - two different things. varied training rows as a whole: useful. entropy here: scores one group of rows after a question, to see how well the question sorted them. low wanted
- entropy of a group is not the error of a model. it is a score for picking questions
- a question makes several groups, so several entropies. how to join them into one number: next post
- deeper: relation to cross-entropy (link). cross-entropy: average of $-\log q_i$ weighted by the true shares $p_i$, $-\sum_i p_i \log q_i$, with $q_i$ the predicted chance. when the prediction equals the true shares, $q_i = p_i$ for every class, it is the entropy (same log base). any other prediction gives more

## Symbols

| Symbol | Say it, and what it means |
| --- | --- |
| $p$ | "p": the probability of an event |
| $I$ | "I": information, or surprise, in bits |
| $\log_2$ | "log base two": the power of 2 that gives the number |
| $S$ | "S": the group of rows being scored |
| $H(S)$ | "H of S": the entropy of the group |
| $p_i$ | "p i": the share of class $i$ in the group |
| $p_+$, $p_-$ | "p plus", "p minus": shares of the positive and negative class |
| $c$ | "c": how many classes there are |
| $k$ | "k": how many classes have equal shares |
| $[9+, 5-]$ | "nine plus, five minus": class counts in a group |

## Remember
- surprise of an event: $-\log_2 p$. rare = large, certain = 0
- entropy: average surprise, share times surprise added over classes
- pure 0. two classes even 1. $k$ classes even $\log_2 k$
- depends on shares only, not on size or on which class
- base 2 for bits, whatever the number of classes
- in a tree: low is good

## Test yourself (answers in the closed aside)
1. Entropy of $[6+, 2-]$. can it be written down without a calculation? Answer: 0.811, same shares as $[3+, 1-]$
2. Ten loans, 3 defaulted and 7 did not (from the post before). entropy? Answer: $0.3 \times 1.737 + 0.7 \times 0.515 = 0.521 + 0.360 = 0.881$
3. Which tells more: an event of probability 0.125 or two independent coin tosses both heads? Answer: 0.125, 3 bits. two heads 2 bits
4. Four classes with shares 0.5, 0.25, 0.125, 0.125. entropy, and why below 2? Answer: $0.5 + 0.5 + 0.375 + 0.375 = 1.75$. shares not equal, only equal shares reach $\log_2 4 = 2$
5. Someone reports an entropy of 1.3 bits for a group with two classes. possible? and with three? Answer: two: no, at most 1. three: yes, at most 1.585
6. One question leaves a group $[9+, 1-]$, another a group of the same size $[5+, 5-]$. which group is better for a tree, and why? Answer: $[9+, 1-]$, 0.469 against 1. nearly pure
7. Draw from memory entropy against the share of the positive class. mark both ends, the top, and where 3 and 1 sits. Answer: arch, 0 at shares 0 and 1, top 1 at 0.5. 3 and 1 at share 0.75, height 0.811

## Figures, once each
- `groups`: three groups with their entropy. `surprise`: surprise against probability. `average`: 9 and 5 as two bars, width share, height surprise. `curve`: entropy against share. `four`: even and uneven shares of four classes
