# Transcript: ISM lecture 6 (Introduction to Statistical Methods, week 6, 2026-12-05)

The recording made readable, in the three parts the raw transcript was cut into. Two decks are on screen. Until about 01:42 it is the rest of "ISM_Session 5": expectation, variance, the cumulative distribution, continuous random variables, joint, marginal and conditional distributions. Only the last twenty minutes are "ISM_Session 6": the Bernoulli distribution, and the definition of the binomial distribution. Poisson, normal, t, F and chi-square are on the Session 6 agenda but are not taught in this lecture.

Slide numbers:

- **S5 page N** is page N of `week-05/slides-annotated.pdf`. The instructor shows his own copy of that deck, so the handwriting in this file is what he wrote in class, seen in the recording. It is not the ink in the PDF.
- **S6 slide N** is page N of `week-06/slides-annotated.pdf`. The same holds: the handwritten pages 3 to 17 of that PDF (the chip example, the binomial mean and variance worked out in full) were not shown in this lecture. Slides shown: 2, 18, 19, 20, 21, 22, 26, 27.

People appear as "the instructor" and "a student". Times for what is on screen come from the recording, sampled every 30 seconds.

## Part 1 of 3 (00:00:09 to 00:38:44)

This part recalls random variables and probability distributions, then covers expectation and its rules, the fair game example with two dice, variance and its rules, the drive-through cars example, and the cumulative distribution function. It ends at the start of the diabetic patients example.

### Recap: what a random variable is

[00:00:43] The class had just started random variables and the probability distribution function last time. [Instructor asks] What is a random variable?

[Class] [00:01:05] A variable whose value is determined by the output of a random experiment.

[00:01:11] The instructor says this is very close. The correct word is **function**: a random variable is a function defined on the sample space, whose values are real numbers. It takes each element of the sample space to some number. For example, throw two dice and let the random variable be the sum of the two outcomes: the values can be 2, 3, 4 and so on.

[00:02:12] [S5 page 9, then page 10 from about 00:02:30] A random variable assumes numerical values associated with the random outcome of an experiment, and the outcomes are the elements of the sample space. There are discrete and continuous random variables.

### Recap: the probability distribution function

[00:02:26] [S5 page 11 from about 00:03:00] The probability distribution function gives the probability for each value of the random variable. It must satisfy

$$f(x) \ge 0, \qquad \sum_x f(x) = 1.$$

It must also be true that $f(x) \le 1$, but this need not be listed: the sum being 1, with no negative terms, already ensures it. So $0 \le f(x) \le 1$ and $\sum f(x) = 1$.

[00:03:28] [S5 page 16] The discrete uniform probability distribution, $f(x) = \frac{1}{n}$, is one example. [S5 page 17 from about 00:04:00] The driving test function $f(x) = \frac{4 - x}{6}$ for $x = 1, 2, 3$ is another: each value is at least 0, and adding the values at $x = 1$, $x = 2$ and $x = 3$ gives 1. That is always the way to check whether a given function is a probability distribution function: every value at least 0, and the sum equal to 1.

### Expectation and its rules

[00:04:10] [S5 page 18 from about 00:04:30] Expectation was also defined last time. Expectation, average and mean are one and the same:

$$E(X) = \mu = \sum_x x\, f(x).$$

Multiply each value of the random variable by its probability, then add over all the values.

[00:05:00] The following rules are to be remembered.

**A constant multiplier comes out.** $E(aX) = a\,E(X)$. Each term of the sum is multiplied by $a$; $a$ does not depend on $x$, which is what the sum runs over, so it can be taken outside the summation.

**The expectation of a constant.** [Instructor asks] [00:05:36] What is the expectation of a constant, a random variable whose value is always one single number?

[Class] It will also be a constant.

[00:06:04] Exactly, and it is easily proved. [on screen: ink at the right of the slide] For every outcome the value is $b$, so

$$E(b) = \sum_{x \in X} b\, f(x) = b \sum_{x \in X} f(x) = b \times 1 = b.$$

[Instructor asks] What is the total sum of the probability distribution? [Class] 1. So the expectation of a constant is that constant. Please remember this.

**A sum splits.** [00:07:12] For two random variables, $E(X + Y) = E(X) + E(Y)$: they can be written separately.

**A quotient and a product do not split.** [00:07:40] In general

$$E\!\left(\frac{X}{Y}\right) \ne \frac{E(X)}{E(Y)}, \qquad E(XY) \ne E(X)\,E(Y).$$

The product rule $E(XY) = E(X)\,E(Y)$ holds when $X$ and $Y$ are independent. Unless they are independent, the two sides need not be equal.

[Note for the writer: he reads $X/Y$ aloud as "X given Y" and $X \cdot Y$ as "X intersection Y". On the slide these are the ordinary quotient and product of two random variables, not conditional probability and not intersection. The word "unless they are independent" belongs to the product only: for a quotient of independent variables, $E(X/Y) = E(X)\,E(1/Y)$, which is still not $E(X)/E(Y)$ in general. The product can also split for some dependent variables. The slide's open question "$E(aX + b) = ?$" is not answered in class; it is $a\,E(X) + b$.]

### Example: is this a fair game?

[00:08:14] [S5 page 19 from about 00:08:30] A game is played by two persons, A and B. A throws two dice. If the sum is 7, A wins 3 dollars from B. If the sum is 8, A loses 2 dollars. If the sum is 3, A loses 4 dollars. Otherwise no money changes hands. Is this a fair game?

[Instructor asks] [00:08:45] When do you say a game is fair, and what is the random variable here? It has to be chosen properly. It is not the sum of the dice, although a sum is there, running from 2 (that is, 1 and 1) to 12 (6 and 6). The random variable is the bet: the money A gains or loses, because that is what decides whether the game is fair.

[00:09:50] Going through the sums, with $X$ as A's gain in dollars:

- Sum 2: no money changes hands, so $X = 0$.
- Sum 3: A loses 4, so $X = -4$.
- Sums 4, 5, 6: $X = 0$.
- Sum 7: A wins 3, so $X = 3$.
- Sum 8: A loses 2, so $X = -2$.
- Sums 9 to 12: $X = 0$.

[00:11:18] Next, the probability of each sum, which is attached to the value of $X$ that goes with it. [Instructor asks] How many outcomes are there in total? [Class] 36.

[00:12:05] Counting the outcomes for each sum [on screen: the pairs written in ink around the slide]:

- Sum 2: only (1, 1), so $\frac{1}{36}$.
- Sum 3: (1, 2) and (2, 1), so $\frac{2}{36}$. This is the probability of losing 4.
- Sum 4: (1, 3), (2, 2), (3, 1), so $\frac{3}{36}$.
- Sum 5: (1, 4), (2, 3), (3, 2), (4, 1), so $\frac{4}{36}$.
- Sum 6: (1, 5), (2, 4), (3, 3), (4, 2), (5, 1), so $\frac{5}{36}$. The class helps to list these.
- Sum 7: counted the same way, $\frac{6}{36}$. This is the largest.
- After that it decreases: sum 8 is $\frac{5}{36}$, and so on, down to sum 11, (5, 6) and (6, 5), which is $\frac{2}{36}$, and sum 12, only (6, 6), which is $\frac{1}{36}$.

[heard: "11 also only one possibility"; he then lists 5, 6 and 6, 5 himself, and the slide has $\frac{2}{36}$.]

[00:14:35] [Instructor asks] So when is the game fair? When the average gain and the average loss are the same, so that each player has an equal chance. The average is the expectation, so the game is fair if $E(X) = 0$.

| Sum | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| $x$ (dollars) | 0 | -4 | 0 | 0 | 0 | 3 | -2 | 0 | 0 | 0 | 0 |
| $f(x)$ | 1/36 | 2/36 | 3/36 | 4/36 | 5/36 | 6/36 | 5/36 | 4/36 | 3/36 | 2/36 | 1/36 |
| $x f(x)$ | 0 | -8/36 | 0 | 0 | 0 | 18/36 | -10/36 | 0 | 0 | 0 | 0 |

$$E(X) = \frac{-8 + 18 - 10}{36} = 0.$$

[00:15:50] The average is 0, so the game is fair. [Note for the writer: checked, correct. As a distribution of $X$ itself, the zeros gather into one value: $P(X = 0) = \frac{23}{36}$, $P(X = -4) = \frac{2}{36}$, $P(X = 3) = \frac{6}{36}$, $P(X = -2) = \frac{5}{36}$.]

[Q] [00:16:12] A student asks about the sum 11: does it have two possibilities?

[A] Yes: (5, 6) and (6, 5), nothing else, since the sum must be 11.

[Q] [00:16:31] The student asks whether there are two in the other case as well.

[A] For 12 there is only one possibility, (6, 6), so $\frac{1}{36}$.

[Q] [00:16:51] A student asks why the sum should be 0 for the game to be fair.

[A] Expectation is the average. Suppose the instructor plays a game with the student. Both must have an equal chance of winning, 50 and 50. That happens when what one is gaining and what one is losing average out to 0. In a single play someone may get more, but on average, if one player gets 20 and the other gets nothing, it is not a fair game. So the check is whether the average, the expectation of the random variable, is 0. The random variable must be chosen properly: if a problem depended on the sum of the dice, the sum would be the random variable. Here what matters is the money lost or gained.

[Q] [00:18:49] A student puts it another way: whatever one person gains must equal what the other person loses, and no gain or loss should be brought in from outside.

[A] Exactly: whatever he is gaining is what I am losing.

[Note for the writer: what the student describes is true of this game whether it is fair or not (the money only moves between A and B). Fair is the further condition that A's average gain is 0.]

[Q] [00:19:14] A student asks whether, in the examination, the values of $f(x)$ will be given for calculating the mean and variance.

[A] In a simple problem like this one, you have to work the probabilities out yourself. If it is a complicated problem, the distribution will be given. The class will study several probability distribution functions, and the question will say, for example, that this follows a Poisson distribution.

### Variance and standard deviation

[00:19:59] [S5 page 20] The variance of a discrete random variable. The mean is $\sum x f(x)$. The variance measures how the data values differ from the mean, as before, so it is defined as

$$\operatorname{var}(X) = \sigma^2 = E\big[(X - \mu)^2\big] = \sum_x (x - \mu)^2 f(x), \qquad \mu = E(X).$$

This is the basic definition.

[00:21:01] A second formula is derived from it [on screen: written out in ink], using $(a - b)^2$:

$$E\big[(X - \mu)^2\big] = E\big[X^2 - 2\mu X + \mu^2\big] = E(X^2) - 2\mu\,E(X) + \mu^2.$$

Here $2\mu$ is a constant and comes outside. [Instructor asks] What is $E(X)$? [Class] $\mu$. So

$$= E(X^2) - 2\mu^2 + \mu^2 = E(X^2) - \mu^2 = E(X^2) - \big(E(X)\big)^2.$$

[00:22:28] Please remember this formula. It is derived, not the definition. Written as a sum, $E(X^2) = \sum x^2 f(x)$, so

$$\operatorname{var}(X) = \sum_x x^2 f(x) - \mu^2.$$

The square root of the variance is the **standard deviation**, $\sigma$.

### Rules for variance

[00:23:10] **The variance of a constant is 0.** [on an empty page from about 00:24:30; he opens a blank slide to write on] The expectation of a constant $b$ is $b$, just proved, so $\mu = b$ and

$$V(b) = E\big[(b - b)^2\big] = E(0) = 0.$$

Remember both: the expectation of a constant is the constant, the variance of a constant is always 0.

[00:25:20] [S5 page 20 again] **A constant multiplier comes out squared.** $V(aX) = a^2\, V(X)$. In the expectation just $a$ comes out; here, because of the square in the definition, it comes out as $a^2$.

[00:25:45] **Adding a constant changes nothing.** $V(aX + b) = V(aX) + V(b)$, and $V(b) = 0$, so $V(aX + b) = a^2\, V(X)$. This answers the slide's question.

[00:26:00] **Two variables.** One can prove in the same way that $V(aX + bY) = a^2\, V(X) + b^2\, V(Y)$. Whenever a constant is taken outside a variance, it must be squared.

[Note for the writer: the slide adds "whenever $X$ and $Y$ are independent", which he does not say aloud. It is needed. The last line of the slide, $\sigma_{aX} = |a|\,\sigma_X$, is not discussed.]

### Example: cars in line at the drive-through

[00:26:20] [S5 page 21] A fast-food restaurant manager analyses how many cars are typically in line at the drive-through at lunch hour. Let the random variable $X$ be the number of cars in line when a customer arrives. Find the mean, the standard deviation and the variance. Historical data shows:

| Number of cars $x$ | 0 (no wait) | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| $P(X = x)$ | 0.10 | 0.30 | 0.40 | 0.15 | 0.05 |

[00:27:00] The probability that there is no car, so that the customer does not wait, is small: 0.10. In the other cases the customer has to wait. In this problem the random variable and the probability distribution are both given, ready made, so it is a very simple problem. This is the kind a student asked about earlier.

[Instructor asks] [00:27:50] How do you find the mean? [Class] $\sum x f(x)$.

[00:28:15] [S5 page 22 from about 00:28:30] Multiply each value by its probability and add:

$$E(X) = 0(0.10) + 1(0.30) + 2(0.40) + 3(0.15) + 4(0.05) = 0 + 0.30 + 0.80 + 0.45 + 0.20 = 1.75.$$

[Q] [00:29:01] A student asks whether, in the exam, they are expected to make a table like this, or can write the answer directly after some rough calculation.

[A] The answer can be written directly; there is no compulsion to make a table. But the table is easier and is advisable. These are all computations and there are many chances to make a mistake, especially when people work along one or two lines. In the table, $x\,P(x)$ and the sum are clearly laid out.

[Q] [00:29:46] A student asks what this 1.75 is called, and whether there is a term for it.

[A] Expectation [another student also says so]. It is the average number of cars waiting when a customer arrives.

[00:30:06] The variance is also asked. The slide uses the definition, $(x - \mu)^2$ times the probability:

| $x$ | $P(X = x)$ | $x\,P(x)$ | $(x - 1.75)^2\,P(x)$ |
|---|---|---|---|
| 0 | 0.10 | 0.00 | 3.0625 × 0.10 = 0.30625 |
| 1 | 0.30 | 0.30 | 0.5625 × 0.30 = 0.16875 |
| 2 | 0.40 | 0.80 | 0.0625 × 0.40 = 0.025 |
| 3 | 0.15 | 0.45 | 1.5625 × 0.15 = 0.234375 |
| 4 | 0.05 | 0.20 | 5.0625 × 0.05 = 0.253125 |
| Total | 1.00 | 1.75 | 0.9875 |

So the variance is 0.9875 and the standard deviation is $\sqrt{0.9875} \approx 0.9937$.

[Q] [00:30:16] A student asks whether the variance can also be found with the other formula, $\sum x^2 f(x)$.

[A] Yes. Add a column for $x^2$ and one for $x^2 f(x)$, add up the last column, then subtract $\mu^2$ [on screen: this sketched in ink beside the table]. The slide used the definition straight away, for example $(0 - 1.75)^2 \times 0.10$; the other formula may be easier.

[Note for the writer: the check, not done in class: $E(X^2) = 0 + 0.30 + 1.60 + 1.35 + 0.80 = 4.05$ and $4.05 - 1.75^2 = 4.05 - 3.0625 = 0.9875$, the same.]

[Q] [00:31:38] A student asks whether the variance is always less than or equal to 1.

[A] No, that is not necessary.

[Q] [00:31:52] A student understands the significance of expectation, the mean, but asks what the variance and standard deviation signify.

[A] This was seen in the first or second class. The mean alone is not sufficient, because the data may deviate a lot from the mean. One should also know how the data values vary around that central value. That is what variance and standard deviation capture.

[Q] [00:32:55] A student asks whether the other formula, $\sum x^2 f(x) - \mu^2$, could give a negative value.

[A] No, never, for variance or standard deviation. The definition has a square times a probability, and probabilities are never negative. The other formula is derived from the definition, so both are the same and there is no chance of a negative value.

### The cumulative distribution function

[00:32:53, continued at 00:33:40] [S5 page 23] Let $X$ be a discrete random variable with values $x_1, x_2, \ldots, x_n$ and probabilities $f_1, f_2, \ldots, f_n$. The cumulative distribution function gives the probability that the random variable takes a value less than or equal to $x$: $F(x) = P(X \le x)$.

- $F(x_1) = P(X \le x_1) = f_1$, only the first one.
- $F(x_2) = P(X \le x_2) = P(X = x_1) + P(X = x_2) = f_1 + f_2$.
- $F(x_3)$ adds three probability values, $f_1 + f_2 + f_3$.

[Instructor asks] [00:34:43] Without looking at the last line, what is $F(x_n)$?

[Class] 1, because it is the total of all the probabilities.

### Example: cumulative distribution for the sum of two dice

[00:34:58] [S5 page 24] Two dice are rolled. Find the probability distribution and the cumulative probability distribution, and represent them in a graph. Here the random variable is the sum of the numbers on the first die and the second die.

[00:36:04] A sum of 1 cannot occur. The probabilities are the ones worked out in the fair game problem.

| $x$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| $P(x)$ | 0 | 1/36 | 2/36 | 3/36 | 4/36 | 5/36 | 6/36 | 5/36 | 4/36 | 3/36 | 2/36 | 1/36 |
| $F(x)$ | 0 | 1/36 | 3/36 | 6/36 | 10/36 | 15/36 | 21/36 | 26/36 | 30/36 | 33/36 | 35/36 | 1 |

$P(X \le 2)$ is just the probability of 2, $\frac{1}{36}$. $P(X \le 3) = \frac{1}{36} + \frac{2}{36} = \frac{3}{36}$. $P(X \le 4) = \frac{1 + 2 + 3}{36} = \frac{6}{36}$. One keeps on adding. [Note for the writer: table checked. The graph the question asks for is not drawn in class.]

### Example: diabetic patients (start)

[00:37:20] [S5 page 25] One more problem of the same kind. A hospital has four patients: A is diabetic, B non-diabetic, C diabetic, D non-diabetic, so two diabetic and two non-diabetic. Two of the four are chosen at random for a screening study. Define the probability distribution function and the cumulative distribution function.

[00:38:05] The random variable $X$ is the number of diabetic patients in the selected group of two. [Instructor asks] What are the possible selections? [Class] $^4C_2$, which is 6.

[00:38:43] That is one way; they can also be listed directly. (Part 1 is cut here, in the middle of the example.)

## Part 2 of 3 (00:38:49 to 01:19:08)

This part finishes the diabetic patients example, finds an unknown $k$ in a discrete distribution, and moves to continuous random variables: the density function, why a single point has probability 0, mean and variance by integration, and three worked densities ($2e^{-2x}$, the two-piece $x$ and $2 - x$, and $kxe^{-4x^2}$). It ends with a long exchange on splitting an integral at 0.

### Example: diabetic patients (continued)

[00:38:49] [S5 page 25] The six possible selections are AB, AC, AD, BC, BD, CD. Since two patients are taken, $X$ can be 0, 1 or 2.

- $X = 0$: both patients must be non-diabetic. Only BD, so $P(X = 0) = \frac{1}{6}$.
- $X = 1$: exactly one patient is diabetic: AB, AD, BC, CD, so $P(X = 1) = \frac{4}{6}$.
- $X = 2$: both are diabetic. Only AC, so $P(X = 2) = \frac{1}{6}$.

[He first marks AC for $X = 0$ and, at 00:40:33, corrects himself: AC is the case where both are diabetic, and BD is the one for $X = 0$. The class suggests CD and BD while the list for $X = 1$ is made; BD is refused because both are non-diabetic.]

[00:41:00] The cumulative probabilities:

$$F(0) = P(X \le 0) = \tfrac{1}{6}, \qquad F(1) = P(X = 0) + P(X = 1) = \tfrac{5}{6}, \qquad F(2) = P(X \le 2) = 1.$$

The last one is always 1.

[00:41:53] [S5 page 26] Once the distribution is known, the expected value and variance follow easily with $\sum x P(x)$ and $E(X^2) - \mu^2$. He skips the working. The slide has $E(X) = 0 \cdot \frac{1}{6} + 1 \cdot \frac{4}{6} + 2 \cdot \frac{1}{6} = 1$, $E(X^2) = \frac{4}{6} + \frac{4}{6} = \frac{4}{3}$, and $\operatorname{Var}(X) = \frac{4}{3} - 1 = \frac{1}{3}$. [Note for the writer: checked, correct.]

### Example: find $k$ in a discrete distribution

[00:42:20] [S5 page 27 from about 00:42:30] A random variable $X$ has this probability function. What it stands for is not said; only the values and their probabilities are given, in terms of $k$.

| $x$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| $P(X = x)$ | $k$ | $2k$ | $3k$ | $2k$ | $k$ |

[Instructor asks] [00:42:55] How do you find $k$? [Class] The total of the probabilities must be 1. So

$$k + 2k + 3k + 2k + k = 9k = 1, \qquad k = \tfrac{1}{9}.$$

[00:43:33] With $k$ known, the distribution is known, and anything can be found. [Instructor asks] What is $P(X < 3)$?

$$P(X < 3) = P(X = 0) + P(X = 1) + P(X = 2) = \tfrac{1}{9} + \tfrac{2}{9} + \tfrac{3}{9} = \tfrac{6}{9} = \tfrac{2}{3}.$$

Be careful with the notation: 3 is not included. If it were $P(X \le 3)$, $P(X = 3)$ would be added as well.

[00:44:23] [S5 pages 28 and 29, and page 29 again for a moment at about 00:46:30] The variance and the cumulative probability are also computed on the slides; he does not go through them. [Note for the writer: from S5 pages 28 to 30, checked: $P(0 < X < 4) = 7k = \frac{7}{9}$; $E(X) = 18k = 2$; $E(X^2) = 48k = \frac{16}{3}$; $\operatorname{Var}(X) = \frac{16}{3} - 4 = \frac{4}{3}$. The table on page 29 leaves out the row $x = 2$: $F(2) = 6k = \frac{6}{9}$. The full list is $\frac{1}{9}, \frac{3}{9}, \frac{6}{9}, \frac{8}{9}, 1$.]

### Continuous random variables and the density function

[00:44:23] [S5 page 31 from about 00:44:30] Continuous random variables also come up many times. A discrete random variable takes separate values, such as integers. A continuous random variable can assume any value in an interval on the real line.

[Note for the writer: he says a discrete random variable takes "integer values". The usual condition is that its values can be counted; they are often integers but need not be.]

[00:45:05] For a continuous variable, integration takes the place of summation. In the discrete case the function is called the distribution function; here it is called the **probability density function**. The same conditions are imposed [on screen: both written side by side in ink]:

| Discrete | Continuous |
|---|---|
| $f(x) \ge 0$ | $f(x) \ge 0$ |
| $\sum_x f(x) = 1$ | $\int_{-\infty}^{\infty} f(x)\,dx = 1$ |

[00:46:10] One big difference to remember. In the discrete case one can speak of the probability that $X$ takes the single value 5, or 6. In the continuous case one cannot talk about the probability of a single value like that. One can only talk about the probability that the random variable lies between two numbers, and it is an integral:

$$P(a \le X \le b) = \int_a^b f(x)\,dx.$$

[00:47:29] What is this precisely? Suppose the curve is the density function [on screen: a curve drawn in ink, with the region between $a$ and $b$ shaded]. Integration always gives the area under the curve, so the probability that $X$ lies between $a$ and $b$ is the area under the curve from $a$ to $b$.

[00:48:10] [S5 page 32 from about 00:48:30] Expectation and variance work the same way, with integration instead of summation:

$$\mu = E(X) = \int_{-\infty}^{\infty} x f(x)\,dx, \qquad \sigma^2 = V(X) = \int_{-\infty}^{\infty} (x - \mu)^2 f(x)\,dx.$$

[00:48:50] A noise interrupts; the class is muted for a while, and he says he will unmute after covering a small portion so that they can ask.

[00:50:13] [S5 page 31, then page 32 from about 00:51:00] A typical question gives a function and asks to prove that it is a probability density function. Then the first two conditions have to be verified: $f(x) \ge 0$ and total integral 1. The third line on the slide is not a condition to check; it is the formula for computing the probability that $X$ lies between $a$ and $b$. The derived variance formula also holds here; expand $(x - \mu)^2$ and derive it the same way:

$$\sigma^2 = \int_{-\infty}^{\infty} x^2 f(x)\,dx - \mu^2,$$

and $\sigma$, its square root, is the standard deviation.

[Q] [00:51:36] A student asks whether the other formula for variance, $E(X^2) - (E(X))^2$, is not valid here.

[A] It is valid; it is the one on the slide. $\int x^2 f(x)\,dx$ is $E(X^2)$, and $\mu^2$ is $(E(X))^2$.

[Q] [00:52:12] A student says that $\mu^2$ was missing from the formula on the previous slide. Another student thinks it was there. [unclear: the instructor says something there is wrong, and does not say what; the formula on S5 page 32, as seen in the recording, is correct.]

### Example 1: the density $2e^{-2x}$

[00:52:35] [S5 page 33] A random variable has the density

$$f(x) = \begin{cases} 2e^{-2x} & x > 0 \\ 0 & x \le 0. \end{cases}$$

Find the probability that it takes a value (a) between 1 and 3, (b) greater than 0.5. First he proves that this is a density function.

**Condition 1.** [00:53:00] Is $f(x) \ge 0$ always? [on screen: the graph of $e^x$ sketched in ink, passing through 1 at $x = 0$] Recall the exponential function: $e^0 = 1$; towards minus infinity it goes down to 0, and to the right it grows very fast. Whether the power is plus or minus, the exponential is never negative; it only reaches 0 in the limit. So the first condition holds.

[Note for the writer: the sketch is of $e^x$. The density here uses $e^{-2x}$, which falls from 1 at $x = 0$ towards 0 as $x$ grows, so the limit is on the right side.]

**Condition 2.** [00:54:41] [Instructor asks] What must $\int_{-\infty}^{\infty} f(x)\,dx$ equal? [Class] 1. Look at the nature of the function. It is defined in one way for $x \le 0$ and in another way for $x > 0$, so the integral is split into two at 0:

$$\int_{-\infty}^{\infty} f(x)\,dx = \int_{-\infty}^{0} 0\,dx + \int_0^{\infty} 2e^{-2x}\,dx = 0 + 2\int_0^{\infty} e^{-2x}\,dx.$$

[00:56:20] [on an empty page from about 00:56:30] [Instructor asks] How do you integrate $e^{ax}$? [Class] $e^{ax}$ divided by $a$. So

$$\int_0^{\infty} e^{-2x}\,dx = \left[\frac{e^{-2x}}{-2}\right]_0^{\infty} = -\frac{1}{2}\big[e^{-\infty} - e^{0}\big] = -\frac{1}{2}[0 - 1] = \frac{1}{2}.$$

[00:57:41] [S5 page 33 again from about 00:58:00] Put back in, $0 + 2 \times \frac{1}{2} = 1$. So this is a probability density function. (A student thinks the factor 2 was missed; it is there, outside the integral.)

**A probability on the zero side.** [00:58:20] [Instructor asks] What is the probability that $X$ lies between $-5$ and $-3$?

[Class] Zero.

[00:59:00] Yes: that interval lies where $x \le 0$ and the function is 0, so $\int_{-5}^{-3} 0\,dx = 0$.

**(a) Between 1 and 3.** [00:59:20] Both 1 and 3 are greater than 0, so the formula $2e^{-2x}$ is used. Its integral is $\frac{2e^{-2x}}{-2} = -e^{-2x}$, and with the limits

$$P(1 \le X \le 3) = \int_1^3 2e^{-2x}\,dx = -\big[e^{-6} - e^{-2}\big] = e^{-2} - e^{-6} \approx 0.133.$$

A calculator gives the final value.

**(b) Greater than 0.5.** [01:00:20] The same way, $e^{-\infty}$ is 0 and

$$P(X > 0.5) = \int_{0.5}^{\infty} 2e^{-2x}\,dx = e^{-1} \approx 0.368.$$

[Note for the writer: both checked: 0.1329 and 0.3679.] The important thing is how the integral is split.

### Example 2: a density in three pieces

[01:00:40] [S5 page 35, from about 01:00:30] The previous density had two pieces; this one has three:

$$f(x) = \begin{cases} x & 0 < x < 1 \\ 2 - x & 1 \le x < 2 \\ 0 & \text{elsewhere.} \end{cases}$$

Determine the mean, variance and standard deviation, and some probabilities. That it is a density can be checked in the same way, $f(x) \ge 0$ and total integral 1; this is left to the class.

[01:01:40] The mean first. [Instructor asks] Into how many intervals must $\int_{-\infty}^{\infty} x f(x)\,dx$ be split? [Class] Three. [on screen: he writes four integrals]

$$E(X) = \int_{-\infty}^{0} x f(x)\,dx + \int_0^1 x f(x)\,dx + \int_1^2 x f(x)\,dx + \int_2^{\infty} x f(x)\,dx.$$

[Instructor asks] [01:02:40] What are the first and last integrals? [Class] Zero. "Zero elsewhere" means $f(x) = 0$ from minus infinity to 0 and from 2 to infinity. It is $f(x)$ that is 0 there, not $x$. Only the middle two remain, with $f(x) = x$ in the first and $f(x) = 2 - x$ in the second:

$$E(X) = \int_0^1 x \cdot x\,dx + \int_1^2 x(2 - x)\,dx.$$

[01:04:04] The integration is easy; only one formula is needed:

$$\int x^n\,dx = \frac{x^{n+1}}{n+1}.$$

So

$$E(X) = \int_0^1 x^2\,dx + 2\int_1^2 x\,dx - \int_1^2 x^2\,dx = \left[\frac{x^3}{3}\right]_0^1 + 2\left[\frac{x^2}{2}\right]_1^2 - \left[\frac{x^3}{3}\right]_1^2 = \frac{1}{3} + 3 - \frac{7}{3} = 1.$$

Do not combine the two $x^2$ terms. The function is the same but the intervals are different, 0 to 1 and 1 to 2, so each is computed separately with its own limits.

[01:05:10] The variance goes the same way: compute $E(X^2) = \int x^2 f(x)\,dx$ first, then subtract $\mu^2$. From the slide,

$$E(X^2) = \int_0^1 x^3\,dx + 2\int_1^2 x^2\,dx - \int_1^2 x^3\,dx = \frac{1}{4} + \frac{14}{3} - \frac{15}{4} = \frac{7}{6}, \qquad \sigma^2 = \frac{7}{6} - 1^2 = \frac{1}{6},$$

and $\sigma = \frac{1}{\sqrt{6}} \approx 0.4082$. [Note for the writer: checked, correct. The formula $\int x^n\,dx$ holds for $n \ne -1$. The two probabilities asked, not done in class, are on S5 page 36: $P(0.2 < X < 0.8) = 0.3$ and $P(0.6 < X < 1.2) = 0.32 + 0.18 = 0.5$; both checked.]

### How much integration is needed

[01:05:32] Once you know integration this is easy. Sometimes it is a little tricky. Differentiation is easy, but integration in general is a hard subject: there are many formulas, for trigonometric, algebraic and exponential functions, and many different methods. Two formulas must be known: $\int e^{ax}\,dx = \frac{e^{ax}}{a}$ and $\int x^n\,dx = \frac{x^{n+1}}{n+1}$. The next example shows a small trick.

### Example 3: find $k$ in a density, by substitution

[01:06:35] [S5 page 37] This is the continuous version of the earlier question on $k$. Find $k$ so that this can serve as a probability density:

$$f(x) = \begin{cases} 0 & x \le 0 \\ kxe^{-4x^2} & x > 0. \end{cases}$$

The total integral must be 1; that gives $k$. Split at 0. The first part vanishes because $f(x) = 0$ for $x \le 0$, leaving

$$\int_0^{\infty} kxe^{-4x^2}\,dx = 1.$$

[01:07:50] This does not look like a simple integral. [Instructor asks] What is the derivative of $x^2$? It is $2x$. This is the trick: $x^2$ is in the exponent, and its derivative, apart from the constant 2, is sitting beside it as $x$. The constant can be adjusted. Because the derivative is there, put $u = x^2$, so $du = 2x\,dx$.

[01:10:01] [on screen: he hides the printed solution and writes the working on the slide] A 2 is needed, so multiply by 2 and divide by 2:

$$\int_0^{\infty} kxe^{-4x^2}\,dx = \frac{1}{2}\int_0^{\infty} k\,e^{-4x^2}\,(2x\,dx) = \frac{k}{2}\int_0^{\infty} e^{-4u}\,du.$$

[01:11:08] The limits also change with a substitution, and this has to be watched. Here $u = x^2$: when $x = 0$, $u = 0^2 = 0$; when $x$ is infinity, $u$ is infinity. So in this case they stay the same. With finite limits they will sometimes change.

[Q] [01:12:04] A student points out that the exponent should be $-4u$, since the function has $4x^2$. (He had written $e^{-x^2}$ and $e^{-u}$.)

[A] He thanks the student and corrects it to $e^{-4u}$.

[01:12:13] Integrating,

$$\frac{k}{2}\left[\frac{e^{-4u}}{-4}\right]_0^{\infty} = \frac{k}{2}\left[0 + \frac{1}{4}\right] = \frac{k}{8}.$$

At infinity the term is 0; at 0, $e^0 = 1$ and minus of $-\frac{1}{4}$ is $+\frac{1}{4}$. [Instructor asks] What must this equal? [Class] 1. So $\frac{k}{8} = 1$ and $k = 8$.

[Note for the writer: checked, correct. The printed solution uses $u = 4x^2$, $du = 8x\,dx$, which gives $\frac{k}{8}\int_0^{\infty} e^{-u}\,du$ directly. Same answer.]

[01:13:18] Such problems will sometimes be a little tricky, but no very hard integral will be given, because this is not a calculus class. The one thing to notice here is that the derivative of $x^2$ is sitting in the integral, which needs $2x$, so multiply by 2 and by $\frac{1}{2}$.

### Questions: why the split is at 0, and why one point does not matter

[Q] [01:13:54] A student asks about the split into minus infinity to 0 and then $x$ greater than 0: why are the limits of the second part 0 to infinity, and not 1 to infinity?

[A] The splitting is done first, before integrating anything, from the nature of the function: it is 0 for $x \le 0$ and something else for $x > 0$. After that the function values are put in, and only then comes the question of how to integrate, step by step. The change happens at 0, not at 1. Another student adds that starting from 1 would miss a value such as 0.1.

[Q] [01:15:24] A student explains the doubt: 0 seems to be counted twice, once in each part.

[A] With a continuous random variable a single point does not matter. Integration is about area, and the area over a single point is 0 [on screen: a single point marked on a small pair of axes]. So it makes no difference whether 0 is put in the first part, the second part or both, or whether the problem says $x < 0$ and $x \ge 0$ instead. But starting at 1 does matter: the whole interval from 0 to 1 would be lost, and the method would be wrong. The confusion comes from discrete random variables, where the next value after 0 is 1. Here it is not so.

[Q] [01:17:54] A student asks: if it does not matter, why not start from 1? [unclear: the student seems to say that starting at 0 makes the calculation harder.]

[A] Only a single point can be ignored. Starting from 1 leaves out an entire interval, 0 to 1, and that area matters. Other students say the same.

[Q] [01:18:32] A student asks whether the function need not be continuous; can it be discrete too?

[A] Yes, it is possible; $f(x)$ can also be equal to some constant, for example. [Note for the writer: the question is about $f$ having a jump. A density need not be a continuous function. Example 1 jumps from 0 to 2 at $x = 0$. The random variable is still continuous.]

[Q] [01:18:46] The same student suggests that the split should be written with $0^-$ and $0^+$ and a limit tending to 0, which might clear up the confusion.

[A] No, the idea of a limit is different. Here the exact value of the function at 0 is 0.

(End of part 2.)

## Part 3 of 3 (01:19:13 to 02:04:27)

This part covers two random variables together: the joint distribution with the age and education table, marginal probabilities, independent random variables, and conditional probability with the flu and fever example. Then Session 6 begins: the Bernoulli distribution with its mean and variance, the meaning of $^nC_x$, and the binomial distribution, defined with its four conditions. The lecture stops before the binomial mean and variance and before any binomial problem is worked.

### Practice problems left for home

[01:19:13] [S5 page 38, at about 01:19:00] Some practice problems are there; the class can do them at home.

[Note for the writer: page 38 is $f(x) = kx^2$ on $0 \le x \le 2$, with $k = \frac{3}{8}$ and $P(1 \le X \le 2) = \frac{7}{8}$; correct. Pages 39 and 40 hold problems 2 to 5. Page 39, problem 3, has a wrong printed answer: for $f(x) = \lambda e^{-\lambda x}$ with $\lambda = 2$, the answers are (a) $P(X \le 1) = 1 - e^{-2} \approx 0.8647$ and (b) $P(1 < X < 3) = e^{-2} - e^{-6} \approx 0.1329$, not $1 - e^{-3}$ and $e^{-3} - e^{-6}$.]

### Joint probability distribution of two discrete variables

[01:19:20] [S5 page 41 from about 01:19:30] So far there was only one random variable $X$. Two discrete random variables $X$ and $Y$ can be combined. The joint function gives the probability that $X = x_1$ and $Y = y_1$, that $X = x_1$ and $Y = y_2$, and so on, then $X = x_2$ and $Y = y_1$, and so on: every value of $X$ combined with every value of $Y$. With $m$ values of $X$ and $n$ values of $Y$ there are $m \times n$ probability values. They add up to 1, now with a double summation:

$$J_{ij} \ge 0, \qquad \sum_{i=1}^{m}\sum_{j=1}^{n} J_{ij} = 1.$$

This is the **joint probability distribution function**. [heard: "FIJ"; the slide writes $J_{ij}$.]

[Q] [01:20:31] A student asks whether this is like combining the probabilities of two independent random experiments.

[A] No, they need not be independent; they can be dependent. When two random variables can be called independent will come later.

### Example: age and education

[01:21:02] [S5 page 43 from about 01:21:00] $X$ is education: none (0), primary (1), secondary (2), college (3). $Y$ is age: 30, 45, 70. Take one person arbitrarily.

| Education $X$ | $Y = 30$ | $Y = 45$ | $Y = 70$ |
|---|---|---|---|
| None, 0 | 0.01 | 0.02 | 0.05 |
| Primary, 1 | 0.03 | 0.06 | 0.10 |
| Secondary, 2 | 0.18 | 0.21 | 0.15 |
| College, 3 | 0.07 | 0.08 | 0.04 |

He reads the ages as categories: up to 30 is young, then middle age, then seniors. If that is confusing, take them as exactly 30, 45 and 70. So $Y$ takes three values and $X$ takes four.

[01:22:02] Combining means looking at both together: a person who is in the age 30 group and has no education.

[Class] [01:22:35] A student says this is $P(0, 30) = 0.01$. The instructor agrees that this is what it means.

[01:22:45] [S5 page 44 from about 01:23:00] What is the probability of a 30 year old college graduate? Look at age 30 and college: 0.07 [heard: "0.7"].

[01:23:10] [Instructor asks] What is $P(X = 1)$? It is the probability that a randomly chosen person has only primary education. The age does not matter here, so add along the row:

$$P(X = 1) = 0.03 + 0.06 + 0.10 = 0.19.$$

[Instructor asks] [01:24:00] What is the probability that an arbitrarily chosen person has age 45? Add down the column:

$$P(Y = 45) = 0.02 + 0.06 + 0.21 + 0.08 = 0.37.$$

[Class] 0.37.

### Marginal probability

[01:24:40] [S5 page 45 from about 01:25:00] Probabilities found by adding across a row or down a column are called **marginal** probabilities. A single cell, such as the 30 year old college graduate, is not marginal. The row sums give the marginal distribution of $X$ and the column sums give the marginal distribution of $Y$. From the slide:

| Education $X$ | 30 | 45 | 70 | $p(x)$ |
|---|---|---|---|---|
| None, 0 | 0.01 | 0.02 | 0.05 | 0.08 |
| Primary, 1 | 0.03 | 0.06 | 0.10 | 0.19 |
| Secondary, 2 | 0.18 | 0.21 | 0.15 | 0.54 |
| College, 3 | 0.07 | 0.08 | 0.04 | 0.19 |
| $p(y)$ | 0.29 | 0.37 | 0.34 | 1 |

[Note for the writer: all sums checked.]

[01:25:30] [S5 page 46] The joint density function for continuous random variables is defined the same way, with a double integral in place of the double summation:

$$f(x, y) \ge 0, \qquad \int_{-\infty}^{\infty}\int_{-\infty}^{\infty} f(x, y)\,dx\,dy = 1, \qquad P[(X, Y) \in A] = \iint_A f(x, y)\,dx\,dy.$$

A single integral runs over an interval from $a$ to $b$; the double integral runs over an area $A$. That is the difference. [Note for the writer: the slide also gives the marginals, which are used below without being read out: $g(x) = \sum_y f(x, y)$ and $h(y) = \sum_x f(x, y)$ in the discrete case, $g(x) = \int f(x, y)\,dy$ and $h(y) = \int f(x, y)\,dx$ in the continuous case.]

### Independent random variables

[01:26:20] [S5 page 47 from about 01:26:30] $X$ and $Y$ need not be independent, as asked before. Now independence is defined. The word was already defined for events; this is the first time for random variables, and it uses the marginal distributions just introduced. Two random variables $X$ and $Y$ with joint probability function $f(x, y)$ are **independent** if

$$f(x, y) = g(x)\,h(y) \quad \text{for all } x \text{ and } y,$$

where $g(x)$ is the marginal distribution of $X$ and $h(y)$ is the marginal distribution of $Y$. Independence depends on the joint distribution given.

[Q] [01:28:08] A student asks how to verify that $g(x)$ is a marginal probability function; which property should it satisfy?

[A] He goes back to the previous table to show it, and asks whether $X$ and $Y$ there are independent. (He shows the check for independence; $g$ is simply the row sum.)

### Are age and education independent?

[01:28:30] [S5 page 45] [on screen: the check written in ink to the right of the table] Take $X = 0$ and $Y = 30$:

- $P(X = 0, Y = 30) = 0.01$, from the cell.
- $g(0) = P(X = 0) = 0.08$, the row sum.
- $h(30) = P(Y = 30) = 0.29$, the column sum.

[Instructor asks] What is $0.08 \times 0.29$? Definitely not equal to the cell.

[check: he writes and says 0.1 for the cell; the table has 0.01. $0.08 \times 0.29 = 0.0232$, which is not 0.01, so the conclusion stands.]

[01:30:15] For independence the two must be equal for every pair of values, not just for one; the next would be $X = 0$, $Y = 45$.

[Q] [01:30:40] A student asks: if they are equal, are the variables called independent?

[A] Yes [if they are equal for every pair]. Here one can stop already: once a single pair violates the rule, there is no need to check the others. They are not independent random variables.

### Example: independent continuous variables

[01:31:10] [S5 page 47 from about 01:31:30] The joint density is $f(x, y) = e^{-(x + y)}$ for $x \ge 0$, $y \ge 0$. This is an example of independent random variables.

[01:32:07] [on screen: worked in ink] To get the marginal $g(x)$, integrate over $y$. Since $y \ge 0$, the integral runs from 0 to infinity; from minus infinity to 0 the value is 0. To get $g(x)$ one integrates with respect to $y$, and to get $h(y)$ with respect to $x$.

$$g(x) = \int_0^{\infty} e^{-x-y}\,dy = e^{-x}\int_0^{\infty} e^{-y}\,dy = e^{-x} \times 1 = e^{-x}.$$

Similarly $h(y) = e^{-y}$. Then

$$g(x)\,h(y) = e^{-x}\,e^{-y} = e^{-(x + y)} = f(x, y),$$

so $X$ and $Y$ are independent. This is the continuous case.

[Q] [01:33:37] A student asks whether this means the graphs of the distribution functions will never intersect.

[A] The joint function is a function of two variables, so one cannot talk about it in that way. The two one-variable functions here are the same function, $e^{-x}$ and $e^{-y}$, so their graphs coincide. [Note for the writer: independence has nothing to do with whether graphs cross. It says the joint function is the product of the marginals.]

[Q] [01:34:27] A student asks to go back over the step where $g(x)$ is written with $e^{-x-y}$.

[A] That expression is inside the integral, and the integration is with respect to $y$ only. Write it as $e^{-x}\,e^{-y}$. Since $x$ is constant here, $e^{-x}$ comes outside the integral, and $\int_0^{\infty} e^{-y}\,dy = 1$, as seen before. So $g(x) = e^{-x}$. In the same way the other one is $e^{-y}$, and the product gives back $e^{-(x+y)}$. That is why they are independent.

### Conditional probability for two random variables

[01:35:50] [S5 page 48 from about 01:36:00] With two random variables one can also talk about conditional probability: the probability that $X = x_i$ given $Y = y_j$. The slide's formula has a mistake. [Instructor asks] What is the correct formula?

[Class] [01:36:34] It should be an intersection. (Another student offers a Bayes form of the numerator, "$P(Y = y_j)$ given $X = x_i$ into $P(Y = y_j)$"; the instructor says that is what is to be derived later, Bayes' theorem.)

[Note for the writer: the Bayes form of the numerator would be $P(Y = y_j \mid X = x_i)\,P(X = x_i)$, with $P(X = x_i)$, not $P(Y = y_j)$, as the second factor.]

[01:36:51] [on screen: the slide's numerator $P[X = x_i / Y = y_j]$ struck out and "and" written in; $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$ circled at the right] This is the usual conditional probability of events, $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$, with $Y = y_j$ as the second event:

$$P(X = x_i \mid Y = y_j) = \frac{P(X = x_i,\, Y = y_j)}{P(Y = y_j)}.$$

The numerator is the joint probability. The denominator is a marginal probability; please remember that.

[01:37:40] It can be reversed:

$$P(Y = y_i \mid X = x_j) = \frac{P(X = x_j,\, Y = y_i)}{P(X = x_j)}.$$

The same can be defined for the continuous case. [Note for the writer: S5 page 49, not shown in the samples: $f(y \mid x) = \frac{f(x, y)}{f_X(x)}$.]

### Example: flu given fever

[01:38:36] [S5 page 50 from about 01:38:30] Compute the probability that a patient has flu, given that they have a fever. $D$ is the disease, with values flu and no flu. $S$ is the symptom, with values fever and no fever. Remember two names, as they may be used later: $D$ is the **target variable**, and $S$ is the **observed variable**. The symptom is what is observed, and from it the disease is what one wants to find.

[01:39:41] The joint probabilities are given:

| Disease | Symptom | $P(D = d, S = s)$ |
|---|---|---|
| Flu | Fever | 0.30 |
| Flu | No fever | 0.10 |
| No flu | Fever | 0.10 |
| No flu | No fever | 0.50 |

Compute the conditional distribution $P(D \mid S = \text{fever})$.

[01:40:29] [S5 page 51 from about 01:40:30] First the marginal probability of fever, with flu or without it:

$$P(S = \text{fever}) = 0.30 + 0.10 = 0.40.$$

Then $P(D = d \mid S = \text{fever}) = \frac{P(D = d,\, S = \text{fever})}{P(S = \text{fever})}$, where $d$ takes two values:

$$P(\text{flu} \mid \text{fever}) = \frac{0.30}{0.40} = 0.75, \qquad P(\text{no flu} \mid \text{fever}) = 1 - 0.75 = 0.25.$$

[heard: "0.03" once for the flu and fever cell; he then says 0.3.] [Note for the writer: checked; directly, $\frac{0.10}{0.40} = 0.25$.]

### What to go through at home

[01:42:00] [S5 page 60, Example 6, at about 01:42:00] The class should go through the rest: what a marginal distribution function is, what the probabilities are and how to compute them. Sometimes a constant $c$ is in the function, and it has to be found from the total being 1; the nature of the problems is the same. Only simple problems will be given.

[Note for the writer: Example 6 is $f(x, y) = c(x^2 + y^2)$ for $x = -1, 0, 1, 3$ and $y = -1, 2, 3$; the total is $89c$, so $c = \frac{1}{89}$. It is shown but not worked. Pages 52 to 64 of S5 hold more worked examples and practice problems not discussed.]

### Session 6: named probability distributions

[01:42:37] [S6 slide 2 from about 01:43:00] Now the session meant for today, session 6. It has started late, but there is a buffer class, so he is not rushing. [on screen: the agenda: Bernoulli, Binomial, Poisson, Normal, introductions to the t, F and chi-square distributions.]

[01:43:06] The class will now study specific probability distribution functions. Why these? It goes back to the question a student asked: how do we identify the distribution, and will it be given in the examination? Working one out for a problem is sometimes very tedious. So the class studies certain distributions and the circumstances each one fits: in this situation Poisson is good, in that situation Bernoulli, and so on.

### The Bernoulli distribution

[01:43:50] [S6 slide 18 from about 01:44:00] The simplest one is Bernoulli. A random experiment that can have only two outcomes, 1 or 0, follows the Bernoulli distribution. The outcomes can also be called success and failure. [Instructor asks] If the random variable is 1 with probability $p$, what is the probability that it is 0?

[Class] $1 - p$.

[01:44:55] Such an experiment is called a **Bernoulli trial**, and this distribution the **Bernoulli distribution**.

[Q] [01:45:15] A student offers tossing a coin as an example.

[A] Yes, tossing a coin.

[Q] [01:45:25] A student offers identifying an email as spam or not spam.

[A] Yes, that one too: any yes or no.

[01:45:35] [S6 slide 19 from about 01:45:30] A random variable has a Bernoulli distribution if its probability mass function is

$$p(x) = \begin{cases} p^x\, q^{1 - x} & x = 0, 1 \\ 0 & \text{elsewhere,} \end{cases} \qquad q = 1 - p.$$

This is the same statement written as one mathematical expression. Check it:

- $P(X = 0) = p^0\, q^{1 - 0} = 1 \cdot q = q = 1 - p$.
- $P(X = 1) = p^1\, q^{1 - 1} = p \cdot q^0 = p$.

[Instructor asks] What should come out at $X = 1$? [Class] $p$. So the formula fits.

### Mean and variance of the Bernoulli distribution

[01:47:20] [S6 slide 20 from about 01:47:30] For each distribution the class studies, the next step is always its expectation and its variance. There are only two values, $x = 0$ and $x = 1$:

$$E(X) = 0 \cdot p(0) + 1 \cdot p(1) = 0 \cdot q + 1 \cdot p = p.$$

So the expectation is $p$, the probability of 1.

[01:48:35] For the variance, use $\operatorname{Var}(X) = E(X^2) - \mu^2$, which is valid everywhere. In $E(X^2)$ the values are squared, and $0^2 = 0$, $1^2 = 1$, so nothing changes:

$$E(X^2) = 0^2 \cdot p(0) + 1^2 \cdot p(1) = p.$$

And $\mu^2 = (E(X))^2 = p^2$. So

$$\operatorname{Var}(X) = p - p^2 = p(1 - p) = pq.$$

[01:50:03] Please remember these two formulas: for a Bernoulli random variable the expectation is $p$ and the variance is $pq$, where $p$ is the probability of 1 and $q$ the probability of 0. [heard: "expectation of X square is PQ"; it is the variance that is $pq$, and $E(X^2) = p$.]

[on screen: S6 slide 21, "Bernoulli distribution: Applications" (quality control, market research, risk assessment, marketing campaigns), passes at about 01:50:30 without comment.]

### What $^nC_x$ means

[01:50:35] [S6 slide 22 from about 01:51:00] Next is the binomial distribution. Its probability mass function is

$$p(x) = \begin{cases} \binom{n}{x}\, p^x\, q^{n - x} & x = 0, 1, 2, \ldots, n \\ 0 & \text{elsewhere.} \end{cases}$$

Before going into the formula he explains the notation $\binom{n}{x}$, also written $^nC_x$.

[01:51:31] [on screen: a row of small boxes drawn for the $n$ objects] There are $n$ objects, and $x$ of them are to be chosen, with $x \le n$. In how many different ways can this be done? That number is $^nC_x$. The C is for combination, that is, choosing. A permutation is something different.

[01:52:10] For one object: this one, or this one, or this one, so $n$ ways. For two objects it is slightly more complicated: these two, or these two, and so on. There is a formula:

$$^nC_2 = \frac{n!}{(n - 2)!\,2!}, \qquad ^nC_x = \frac{n!}{(n - x)!\,x!}.$$

[He says and writes "$^nC_1 = 1$" here; he corrects it to $n$ at 01:55:03.]

**Check with $x = n$.** [Instructor asks] [01:53:36] In how many ways can $n$ objects be chosen from $n$ objects? [Class] 1: all of them have to be taken. The formula agrees:

$$^nC_n = \frac{n!}{(n - n)!\,n!} = \frac{n!}{0!\,n!} = 1, \qquad \text{because } 0! = 1 \text{ always.}$$

**Check with $x = 1$.** [01:54:50] $^nC_1$ is not 1; it is $n$. One object is taken, and there are $n$ ways to take it. [Class] A student gives the formula, and another points out that $n! = n \times (n - 1)!$, so it cancels. [01:56:03] [on a clean copy of the slide] $n!$ means $n(n - 1)(n - 2) \cdots 3 \cdot 2 \cdot 1$, so

$$^nC_1 = \frac{n!}{(n - 1)!\,1!} = \frac{n}{1} = n.$$

### When the binomial distribution applies

[01:56:50] The binomial distribution is a discrete distribution. The number of trials must be finite. [Instructor asks] How many trials are there in the Bernoulli distribution?

[01:57:19] [S6 slide 18 for a moment, then slide 22 again] Not two; two is the number of outcomes, 0 and 1. There is only one trial, such as tossing a coin once. With two, three or more trials it comes under the binomial. The conditions are:

1. **The number of trials $n$ is finite.**
2. **The trials are independent of each other.** Take the trials as a first random variable, a second random variable and so on: they are independent, in the sense defined earlier today.
3. **The probability of success $p$ is constant for each trial.** Each single trial is a Bernoulli trial, with success and failure; the probability of success is the same $p$ in the first, the second and every later trial.
4. **Each trial results in one of two mutually exclusive events, success or failure.** [the slide: "two mutually exclusive events known as success and failure"]

[heard: "the probability of X equal to 0 is P" for each trial; it is success, $X = 1$, that has probability $p$.]

[01:59:25] A single trial is Bernoulli. Here there are $n$ trials, and the question is the probability of exactly $x$ successes among them. The $x$ successes are chosen out of the $n$ trials, which is why $^nC_x$ comes in. Each trial is a Bernoulli trial, which gives $p^x\, q^{n - x}$. The number of successes can be 0, 1, 2, 3 and so on, up to all $n$.

[02:00:27] The next class continues with the binomial distribution: some problems, and its expectation and variance. He does not want to rush it now.

### Questions at the end

[Q] [02:00:47] A student asks for a real-life example of the binomial distribution.

[A] [S6 slide 26, then slide 27 from about 02:01:30] The deck has problems. Ten coins are thrown simultaneously: what is the probability of three or fewer heads? A pair of dice is rolled five times. Whenever there is a finite number of trials, one can conclude that it is binomial.

[Note for the writer: neither is worked aloud; both solutions are on the slides. Slide 26: $P(X \le 3) = \frac{1 + 10 + 45 + 120}{1024} = \frac{176}{1024} = 0.171875$; the slide prints 0.1718, which rounds to 0.1719. Slide 27, success is a product of 6, with $p = \frac{4}{36} = \frac{1}{9}$: $P(X \ge 4) = 5\left(\frac{1}{9}\right)^4\frac{8}{9} + \left(\frac{1}{9}\right)^5 = \frac{41}{59049} \approx 0.000694$; correct. "Finite number of trials" is only the first condition; the other three are needed too.]

[Q] [02:01:30] A student asks whether trains coming on time to a particular platform in a day also fits, as the number is finite.

[A] If it is known that, say, 100 trains come to a station, it comes under the binomial. But for cars arriving at a fuel station, you do not know how many there will be; the number cannot be fixed. When the exact number is not known, another distribution is used, the Poisson distribution, which will be studied in the next class.

[Q] [02:02:38] The student says that the number of trains at a platform in a day is known.

[A] Then it can be used, but each trial must have only two outcomes. He first takes the outcomes to be two platforms, this one or that one.

[Q] [02:03:07] The student explains that the outcome meant is whether the train comes on time or not, which is also two outcomes.

[A] Then it is fine.

[Note for the writer: the trains also have to be on time independently of each other, with the same probability; one late train often delays the next, so this is an assumption.]

[Q] [02:03:21] A student asks the instructor to upload the annotated slides, as not even one is there.

[A] Usually only the plain deck is uploaded. He has deleted the earlier annotations, because he had to share the deck with the other instructors. From this one onwards he may keep them and share them.

[Q] [02:04:03] A student asks whether the Bernoulli distribution is a special case of the binomial distribution, with $n = 1$.

[A] Yes, exactly: Bernoulli is a single trial; the binomial has $n$ of them.

[02:04:27] The instructor thanks the class and the lecture ends. (End of the transcript.)

## About the course and the exam

- [00:19:14] Asked whether $f(x)$ is given in the examination: in a simple problem (such as the dice game) you work out the probabilities yourself; in a complicated one the distribution is given, for example "this follows a Poisson distribution".
- [00:29:01] Asked whether a table is expected in the exam: no compulsion, the answer can be written directly, but a table is advisable because it avoids arithmetic mistakes.
- [00:50:13] A typical question: given a function, prove that it is a probability density function (check $f(x) \ge 0$ and total integral 1).
- [01:05:32] Two integrals "must" be known: $\int e^{ax}\,dx$ and $\int x^n\,dx$.
- [01:13:18] No very hard integrals will be given, because this is not a calculus class. A small trick, such as the substitution $u = x^2$, can appear.
- [01:19:13] The practice problems on continuous random variables are for home.
- [01:42:00] On joint, marginal and conditional distributions, "simple problems only" will be given; finding a constant $c$ from the total being 1 is one kind. The class is to go through the remaining examples.
- [01:43:06] Which distribution fits which situation is what the coming lectures teach, so that it can be recognised in a question.
- Formulas he asks the class to remember: $E(b) = b$ and $V(b) = 0$ [00:07:12, 00:24:35]; $V(X) = E(X^2) - \mu^2$ [00:22:28]; Bernoulli mean $p$ and variance $pq$ [01:50:03]; $0! = 1$ [01:54:01].
- [01:42:37] Session 6 started late in this lecture. There is a buffer class, so he is not rushing.
- [02:00:27] Next class: binomial problems, binomial expectation and variance, and [02:02:23] the Poisson distribution.
- [02:03:30] Annotated slides: the earlier ones were deleted; he may share them from this lecture onwards.
- No marks, dates or syllabus limits for the mid-sem are mentioned.
