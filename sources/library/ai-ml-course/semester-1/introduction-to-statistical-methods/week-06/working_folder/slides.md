# Slides 1 to 90: ISM Session 6, Probability Distributions

Typed out from `slides-annotated.pdf` (90 pages, one slide per page), the lecturer's own deck
with the handwriting from class on it. Each page was looked at as a picture, alongside the
embedded text. The session date on slide 2 is 5 December 2026.

Notes on this copy:

- No page of this deck repeats a page in the `slides.md` of weeks 1 to 5. It starts at
  Bernoulli; random variables and expectation are in week 5, slides 28 to 34.
- 30 pages are blank slides filled by hand: 3 to 17, 30 to 33, 43 to 45 and 48 to 55 (titled
  "handwritten" below). They carry the derivations. The typed slides carry the
  definitions and the examples.
- `Ink:` is handwriting on a typed slide. `Checked:` is a recomputation, not on the slide.
- $F(z)$ is the deck's name for the area to the left of z, $P(Z \le z)$.
- $S(X)$ in the handwriting is the standard deviation of X.
- "nCx" is written here as $\binom{n}{x}$.
- The examples are numbered 1 to 15 (slides 24 to 69), then practice problems 1 to 10 and
  "Examples" 11 to 14 again (slides 75 to 89). So there are two Examples 11, 12, 13 and 14.
- Headers and footers (the "innovate, achieve, lead" graphic, "BITS Pilani") are left out.

## Mistakes found on the slides

| Slide | What it says | What it should be |
| --- | --- | --- |
| 3, 4 | success and failure are independent, so $p^x q^{1-x}$ is a product of independent events | in one trial they are mutually exclusive; the trials are what is independent |
| 14 | $E(X^2) = \sum x^2 p^x q^{n-x}$ | the factor $\binom{n}{x}$ is missing (it is back on slide 15) |
| 49 | "Growth or Gaussian curve" | a growth chart is a plot of weight against age, not a Gaussian curve |
| 51 | $\mu \pm 3\sigma$ holds 99.97% | 99.7%, as on slide 47; the tails of 0.15% each agree with 99.7% |
| 55 | $f(z) = \frac{1}{\sigma\sqrt{2\pi}} e^{-z^2/2}$ | no $\sigma$: $\frac{1}{\sqrt{2\pi}} e^{-z^2/2}$ |
| 58, 59 | table entry for 1.18 is 0.8804 | 0.8810 |
| 62 | picture label $P(x > 35)$ | $P(x > 38)$ |
| 72 | square root over the numerator of t; chi-square divided by $\frac{1}{n-1}$ | see the slide |
| 79 | $P(Z < 1.65) = 0.0495$ | $P(Z < -1.65) = 0.0495$ |
| 82 | hint uses mean 4 | the mean for 4 months is 1 |
| 88 | $1 - 00329$ | $1 - 0.0329$ |
| 89 | $F(-1.40) = 0.808$ | 0.0808 |

## Slide 1: Introduction to Statistical Methods (ISM)

Title slide. Picture: a drawing of a clock tower and the BITS Pilani crest.

## Slide 2: Session 6, Probability Distributions

Session 6 (5th December 2026), Probability Distributions.

Agenda. Probability Distributions:

- Bernoulli
- Binomial
- Poisson
- Normal distributions.
- Introduction to t-distribution
- Introduction to F-Distribution and
- Introduction to Chi Square distributions

Ink: a line beside Bernoulli, Binomial and Poisson with "Discrete"; a tick beside Normal with
"cont." (continuous).

## Slide 3: handwritten, one chip

- "A chip" (circled), a tree with two branches:
  - D (defective): $X = 1$, Success, probability $p$
  - N (non-defective): $X = 0$, Failure, probability $1 - p = q$
- "Success & Failure are independ[ent]"
- X = No. of defectives
- Let $p$ denote prob. of success (success is detecting defective chip) and $q = 1 - p$ as
  prob. of failure, such that $p + q = 1$.

Checked: success and failure of the same trial are mutually exclusive, not independent (if one
happens the other cannot).

## Slide 4: handwritten, the Bernoulli pmf

- If two events are independent their probabilities can be multiplied, i.e. $p \times q$.
- Consider $x = 0$ with prob. $q = 1 - p$ and $x = 1$ with prob. $p$, the pmf of X is

$$P(X = x) = \begin{cases} p^x \, q^{1-x}, & x = 0, 1 \\ 0, & \text{elsewhere} \end{cases}$$

Checked: the formula is right. The reason given is not: for one trial $p^x q^{1-x}$ is a short
way to write "p when x is 1, q when x is 0". Multiplying is needed only for several
independent trials (slide 9).

## Slide 5: handwritten, the name

The pmf given by

$$P(X = x) = \begin{cases} p^x \, q^{1-x}, & x = 0, 1 \\ 0, & \text{elsewhere} \end{cases}$$

is called BERNOULLI DISTN. (underlined)

## Slide 6: handwritten, Bernoulli mean

- $x = 0$: $P(X = 0) = p^0 q^{1-0} = q$, prob. of failure
- $x = 1$: $P(X = 1) = p^1 q^{1-1} = p$, prob. of success

$$E(X) = \sum_{x=0}^{1} x\, p(x) = 0 \cdot q + 1 \cdot p = p$$

## Slide 7: handwritten, Bernoulli variance

$$E(X^2) = \sum_{x=0}^{1} x^2 p(x) = 0^2 p(0) + 1^2 p(1) = 0 \times q + 1^2 p = p$$

$$V(X) = E(X^2) - (E(X))^2 = p - (p)^2 = p(1 - p) = pq$$

## Slide 8: handwritten, two chips

Chip 1 branches to N or D; Chip 2 branches to N or D.

| Outcomes | X | f |
| --- | --- | --- |
| NN | 0 | 1 |
| ND, DN | 1 | 2 |
| DD | 2 | 1 |
| Total | | 4 |

## Slide 9: handwritten, two chips with probabilities

X = # of defective. For chip 1: N, $X = 0$, probability q; D, $X = 1$, probability p. "Same for
chip 2".

| Outcome | Prob. |
| --- | --- |
| NN | $q \cdot q = q^2$ |
| ND | $q\,p = qp$ |
| DN | $p\,q = qp$ |
| DD | $p\,p = p^2$ |
| Sum | $q^2 + 2qp + p^2 = (q + p)^2$ |

## Slide 10: handwritten, from two chips to n chips

$$(q + p)^2 = q^2 + 2qp + p^2$$

If there are three chips, then

$$(q + p)^3 = q^3 + 3q^2p + 3qp^2 + p^3$$

For n chips,

$$(q + p)^n = q^n + \binom{n}{1} q^{n-1}p + \binom{n}{2} q^{n-2}p^2 + \cdots + \binom{n}{x} q^{n-x}p^x + \cdots + p^n$$

The term $\binom{n}{x} q^{n-x} p^x$ is circled.

## Slide 11: handwritten, the binomial pmf

If there are n chips of which x of them are defective and $(n - x)$ are non-defective, then the
pmf is

$$P(X = x) = p(x) = \begin{cases} \binom{n}{x} p^x q^{n-x}, & x = 0, 1, 2, \ldots, n \\ 0, & \text{elsewhere} \end{cases}$$

called as BINOMIAL DISTRIBUTION.

## Slide 12: handwritten, it is a valid pmf; the expected value set up

We have $p(x) \ge 0$ and $\sum_{x=0}^{n} p(x) = 1$.

Expected values:

$$E(X) = \sum_{x=0}^{n} x\, p(x) = \sum_{x=0}^{n} x \binom{n}{x} p^x q^{n-x}$$

## Slide 13: handwritten, binomial mean derived

Side note: $\binom{n}{x} = \frac{n!}{x!\,(n-x)!}$. A bar over $n-1$ and $x-1$ is used as a bracket.

$$\sum_{x=0}^{n} x \binom{n}{x} p^x q^{n-x} = \sum_{x=0}^{n} x \frac{n!}{x!\,(n-x)!} p^x q^{n-x}$$

$$= \sum_{x=0}^{n} x \frac{n\,(n-1)!}{x\,(x-1)!\,((n-1)-(x-1))!}\; p \cdot p^{x-1} q^{(n-1)-(x-1)}$$

(the x cancels; n and p are circled, to be taken out)

$$= np \sum_{x=1}^{n} \frac{(n-1)!}{(x-1)!\,(n-x)!}\, p^{x-1} q^{(n-1)-(x-1)}$$

The sum is circled and marked "1": it adds up all the probabilities of a binomial with $n - 1$
trials.

## Slide 14: handwritten, $E(X)$ boxed; $E(X^2)$ started

$$\boxed{E(X) = np}$$

$$E(X^2) = \sum_{x=0}^{n} x^2 p^x q^{n-x} = \sum_{x=0}^{n} \left(x(x-1) + x\right) p^x q^{n-x}$$

Checked: the factor $\binom{n}{x}$ is missing from both sums. It is there on the next slide.

## Slide 15: handwritten, $E(X^2)$ derived

$$= \sum_{x=0}^{n} x(x-1) \frac{n!}{x!\,(n-x)!} p^x q^{n-x} + \sum_{x=0}^{n} x \frac{n!}{x!\,(n-x)!} p^x q^{n-x}$$

(the second sum is circled: it is np)

$$= \sum_{x=0}^{n} x(x-1) \frac{n(n-1)\,(n-2)!}{x(x-1)\,(x-2)!\,((n-2)-(x-2))!}\, p^2 p^{x-2} q^{(n-2)-(x-2)} + np$$

$$= n(n-1)p^2 \sum_{x=2}^{n} \frac{(n-2)!}{(x-2)!\,((n-2)-(x-2))!}\, p^{x-2} q^{(n-2)-(x-2)} + np$$

The sum is circled and marked "= 1".

## Slide 16: handwritten, binomial variance

$$E(X^2) = n(n-1)p^2 + np$$

$$V(X) = E(X^2) - (E(X))^2 = n(n-1)p^2 + np - (np)^2$$

$$= n^2p^2 - np^2 + np - n^2p^2 = np - np^2 = np(1 - p) = npq$$

Checked: right.

## Slide 17: handwritten, the three results

$$E(X) = np, \qquad V(X) = npq, \qquad S(X) = \sqrt{npq}$$

A brace beside them: "Very important for future use".

## Slide 18: Bernoulli Distribution

- A random experiment that can only have an outcome of either 1 or 0 is known as a Bernoulli
  trial.
- In other words, the random variable can be 1 with a probability p or it can be 0 with a
  probability (1 - p). Such an experiment is called a **Bernoulli trial**.
- A discrete probability distribution wherein the random variable can only have 2 possible
  outcomes is known as a **Bernoulli Distribution**.

## Slide 19: Bernoulli Distribution (definition)

Definition: a random variable 'X' is said to have Bernoulli distribution if its probability mass
function is given by

$$p(x) = \begin{cases} p^x \, q^{1-x}, & x = 0, 1 \\ 0, & \text{elsewhere} \end{cases}$$

This represents a single trial with two possible outcomes (usually labeled as success/failure or
1/0) where success has a probability p and failure has a probability q = 1 - p.

## Slide 20: Mean & Variance of Bernoulli distribution

The expected value of a Bernoulli random variable X is $E[X] = p$. Proof:

$$E[X] = \sum_{x=0,1} x\,p(x) = 0 \cdot p(0) + 1 \cdot p(1) = 0 + 1 \cdot p = p$$

The variance of a Bernoulli random variable X is $\mathrm{Var}[X] = pq$. Proof:

$$E[X^2] = \sum_{x=0,1} x^2 p(x) = 0^2 \cdot p(0) + 1^2 \cdot p(1) = 0 + 1 \cdot p = p$$

$$\mathrm{Var}[X] = E[X^2] - E[X]^2 = p - p^2 = p(1 - p) = pq$$

## Slide 21: Bernoulli distribution: Applications

1. **Quality Control:** In manufacturing, every product undergoes quality checks. Bernoulli
   Distribution helps assess whether a product passes (success) or fails (failure) the quality
   standards.
2. **Market Research:** useful in surveys and market research when dealing with yes/no
   questions.
3. **Risk Assessment:** can be applied to model events with binary outcomes, such as a financial
   investment succeeding (success) or failing (failure).
4. **Marketing Campaigns:** Businesses use Bernoulli Distribution to measure the effectiveness of
   marketing campaigns.

## Slide 22: Binomial Distribution

- Binomial distribution is a discrete probability distribution.
- Binomial distribution will be applied under the following experimental conditions:
  - The number of trials (n) is finite
  - The trials are independent of each other
  - The probability of success p is constant for each trial.
  - Each trial results in two mutually exclusive events known as success and failure.

Definition: a random variable 'X' is said to have Binomial distribution if its probability mass
function is given by

$$p(x) = \begin{cases} \binom{n}{x} p^x q^{n-x}, & x = 0, 1, 2, 3, \ldots, n \\ 0, & \text{elsewhere} \end{cases}$$

## Slide 23: Mean & Variance (binomial, the short proof)

The expected value of a Binomial random variable X is $E[X] = np$. Proof:

- $E(X) = E\left[\sum_{i=1}^{n} Y_i\right]$ (representation as a sum of n independent Bernoulli r.v.)
- $= \sum_{i=1}^{n} E[Y_i]$ (linearity of the expected value)
- $= \sum_{i=1}^{n} p$ (expected value of a Bernoulli r.v.)
- $= np$

The variance of a Binomial random variable X is $\mathrm{Var}[X] = npq$. Proof:

- $\mathrm{Var}(X) = \mathrm{Var}\left[\sum_{i=1}^{n} Y_i\right]$ (representation as a sum of n independent Bernoulli r.v.)
- $= \sum_{i=1}^{n} \mathrm{Var}[Y_i]$ (linearity of variance of independent variables)
- $= \sum_{i=1}^{n} pq$ (variance of a Bernoulli r.v.)
- $= npq$

## Slide 24: Example 1 (water with the meal)

In a particular restaurant, an average of 3 out of every 5 customers ask for water with their
meal. A random sample of 10 customers is selected. Find the probability that

- (i) Exactly 6 ask for water with their meal,
- (ii) Less than 9 ask for water with their meal.
- (iii) No one asks for water with their meal?
- (iv) At most 2 ask for water with their meal?
- (v) At least 3 ask for water with their meal?

Ink: "Here $n = 10$, $p = \frac{3}{5} = 0.6$, $q = 1 - p = 0.4$". The key words "Exactly 6",
"Less than 9", "No one", "At most 2", "At least 3" are underlined, and each is turned into a
statement about X:

- (i) $P(X = 6)$
- (ii) $P(X < 9) = 1 - \sum_{x=9}^{10} P(X = x)$
- (iii) $P(X = 0)$
- (iv) $P(X \le 2) = P(X=0) + P(X=1) + P(X=2)$
- (v) $P(X \ge 3) = 1 - P(X \le 2)$

## Slide 25: Solution (Example 1)

$n = 10$, $p = 3/5 = 0.6$, $q = 1 - p = 0.4$

- (i) $p(6) = 0.251$
- (ii) p(less than 9) $= 1 - [p(9) + p(10)] = 0.954$
- (iii) $p(0) = 0.0001$
- (iv) p(at most 2) $= p(0) + p(1) + p(2) = 0.0001 + 0.0016 + 0.0106 = 0.0123$
- (v) p(at least 3) $= p(3) + \ldots + p(10) = 1 - [p(0) + p(1) + p(2)] = 0.9877$

Ink:

- (i) $= \binom{10}{6}(0.6)^6(0.4)^4$
- (ii) $= 1 - \left[\binom{10}{9}(0.6)^9(0.4)^1 + \binom{10}{10}(0.6)^{10}(0.4)^0\right]$
- (iii) $= P(X = 0) = \binom{n}{0} p^0 q^{n-0} = \binom{10}{0}(0.6)^0(0.4)^{10-0} = (0.4)^{10}$

Checked: right. 0.2508, 0.9536, 0.0001, 0.0123, 0.9877.

## Slide 26: Example 2 (ten coins)

Ten coins are thrown simultaneously. What is the probability of getting 3 or fewer heads?

$$P(x \le 3) = \sum p(x) = P(0) + P(1) + P(2) + P(3)$$

$$= \binom{10}{0}(0.5)^0(0.5)^{10} + \binom{10}{1}(0.5)^1(0.5)^9 + \binom{10}{2}(0.5)^2(0.5)^8 + \binom{10}{3}(0.5)^3(0.5)^7$$

$$= (0.5)^{10}[1 + 10 + 45 + 120] = 176/1024 = 0.1718$$

Ink: "$n = 10$, $p = \frac{1}{2} = 0.5$, $q = 1 - p = 0.5$" and
"$P(X \le 3) = P(X=0) + P(X=1) + P(X=2) + P(X=3)$". 0.1718 underlined twice.

Checked: $176/1024 = 0.171875$, which rounds to 0.1719 (the slide cut it off).

## Slide 27: Example 3 (product of two dice)

A pair of dice is rolled 5 times. If getting the product of 6 is considered as a success, find
the probability of getting at least 4 successes.

- $P(X = x) = \binom{n}{x} p^x q^{n-x}$. Here $n = 5$.
- p is the probability of getting product 6: $p = 4/36 = 1/9$, $q = 1 - p = 8/9$

$$P(X \ge 4) = P(X = 4) + P(X = 5) = \binom{5}{4}(1/9)^4(8/9)^{5-4} + \binom{5}{5}(1/9)^5(8/9)^{5-5}$$

$$= 5(1/9)^4(8/9) + (1/9)^5 = 0.000694335$$

Ink: the "5" and "6" underlined, a tick at $n = 5$. The four ways to a product of 6:
$1 \times 6$, $2 \times 3$, $3 \times 2$, $6 \times 1$. $p = \frac{4}{36} = \frac{1}{9}$,
$q = 1 - p = \frac{32}{36} = \frac{8}{9}$.

Checked: $41/59049 = 0.00069434$. Right.

## Slide 28: Example 4 (guessing a multiple-choice exam)

Each of five questions on a multiple-choice examination has four choices, only one of which is
correct. The student is attempting to guess the answers. The random variable X is the number of
questions answered correctly. What is the probability that the student will get

- a) exactly three correct answers?
- b) at most three correct answers?
- c) at least one correct answer?
- d) Find Mean and variance.

Ink: "$n = 5$, $p = \frac{1}{4}$, $q = \frac{3}{4}$"; a) $P(X = 3)$, b) $P(X \le 3)$,
c) $P(X \ge 1)$, d) $E(X)$ & $V(X)$.

## Slide 29: Solution (Example 4)

$p = 1/4$, $n = 5$, $q = 3/4$

- a) $P(X = 3) = 45/512 = 0.08789$
- b) $P(X \le 3) = 63/64$
- c) $P(X \ge 1) = 0.7627$
- d) Mean $= 5/4$, Variance $= 15/16$.

Ink:

- a) $= \binom{5}{3}(0.25)^3(0.75)^2$
- b) $= P(X=0) + P(X=1) + P(X=2) + P(X=3)$
- c) $P(X \ge 1) = 1 - P(X < 1) = 1 - P(X = 0)$
- d) $E(X) = \sum x\,p(x) = np = 5 \times \frac{1}{4} = 5 \times 0.25 = 1.25$;
  $V(X) = npq = 5 \times \frac{1}{4} \times \frac{3}{4} = 5 \times 0.25 \times 0.75 = 0.9375$

Checked: all right ($63/64 = 0.9844$, $15/16 = 0.9375$).

## Slide 30: handwritten, when the binomial stops being handy

- In Binomial distribution we expect n, the # of occurrences, finite ($n < \infty$), and p large
  (may [be] > 0.1).
- But, if $n \to \infty$ (approaching $\infty$) and $p \to 0$ (not reaching zero)

(continues on slide 31)

## Slide 31: handwritten, lambda

$np \ne 0$, but will be some constant, which we denote it as $\lambda$.

$\therefore \lambda = np$: rate of occurrences; average number of occurrences.

## Slide 32: handwritten, the Poisson as a limit

We can look for the Binomial distribution as limiting case, i.e.

$$\lim_{n \to \infty} \frac{n!}{x!\,(n-x)!}\, p^x q^{n-x} \longrightarrow \text{a new probability distribution called as "POISSON distribution"}$$

(The limit itself is not worked out.)

## Slide 33: handwritten, Poisson pmf, mean and variance

POISSON DISTRIBUTION (underlined). The pmf is

$$P(X = x) = p(x) = \begin{cases} e^{-\lambda} \dfrac{\lambda^x}{x!}, & x = 0, 1, 2, \ldots \\ 0, & \text{elsewhere} \end{cases}$$

Circled: $E(X) = \lambda$, $V(X) = \lambda$. (Not derived.)

## Slide 34: Poisson Distribution

- Poisson distribution is suitable for **rare events** for which the probability of occurrence
  'p' is very small and the number of trials 'n' is very large.
- Also, binomial distribution can be approximated by Poisson distribution when $n \to \infty$ and
  $p \to 0$ such that $\lambda = np$ = constant.
- In red: The approximation is more accurate if $n \ge 100$ and as long as $np \le 10$.

Definition: a random variable 'X' is said to have Poisson distribution if its probability mass
function is given by

$$p(x) = \begin{cases} e^{-\lambda} \dfrac{\lambda^x}{x!}, & x = 0, 1, 2, \ldots \\ 0, & \text{elsewhere} \end{cases}$$

## Slide 35: Example 5 (defective units)

If 3% of electronic units manufactured by a company are defective, find the probability that in a
sample of 200 units, less than 2 bulbs are defective.

- The probability of defective units $p = 3/100 = 0.03$. Given $n = 200$.
- We observe that p is small and n is large here. Thus, it is a Poisson distribution.
- Mean $\lambda = np = 200 \times 0.03 = 6$
- $P(X = x)$ is given by the Poisson Distribution Formula as $(e^{-\lambda}\lambda^x)/x!$

$$P(X < 2) = P(X = 0) + P(X = 1) = \frac{e^{-6}6^0}{0!} + \frac{e^{-6}6^1}{1!} = e^{-6} + e^{-6} \times 6$$

$$= 0.00247 + 0.0148 = 0.01727$$

Ink: "200" underlined; $\lambda = np = 200 \times 0.03 = 6$; $E(X) = \lambda = 6$,
$V(X) = \lambda = 6$; $P(X=0) = \frac{e^{-6}6^0}{0!} = e^{-6} = 0.00247$;
$P(X=1) = \frac{e^{-6}6^1}{1!} = 6 \times 0.00247$.

Checked: $7e^{-6} = 0.01735$; the slide's 0.01727 comes from cutting off the two parts. The
exact binomial value is 0.01625. The Poisson is an approximation here: the count itself is
binomial.

## Slide 36: Mean and Variance (Poisson)

- Mean: $\mu = \lambda$
- Variance and Standard Deviation: $\sigma^2 = \lambda$, $\sigma = \sqrt{\lambda}$
- where $\lambda$ = expected number of occurrences in a given experiment.
- In blue: For a Poisson random variable, the variance and mean are the same!

## Slide 37: Example 6 (book bindings, both ways)

It is known that 5% of the books bound at a certain bindery have defective bindings. Find the
probability that 2 of 100 books bound [will have defective bindings] by using (a) the formula for
the binomial distribution; (b) the Poisson approximation to the binomial distribution.

(a) Here $x = 2$, $n = 100$ and $p = 0.05$:

$$b(2; 100, 0.05) = \binom{100}{2}(0.05)^2(0.95)^{98} = 0.081$$

(b) Substituting $x = 2$ and $\lambda = np = 100(0.05) = 5$:

$$f(2; 5) = \frac{5^2 \cdot e^{-5}}{2!} = 0.084$$

Checked: 0.0812 and 0.0842. Right.

## Slide 38: Example 7 (calls at an office)

Given that a switch board of a consultant's office receives on the average 0.6 calls per minute,
find the probabilities that

- (a) in a given minute there will be at least 1 call;
- (b) in a 4-minute interval there will be at least 3 calls.

## Slide 39: Solution (Example 7)

a) Here $\lambda = 0.6$ and $t = 1$, so

$$p(x, \lambda t) = \frac{e^{-\lambda t}(\lambda t)^x}{x!} = \frac{e^{-0.6}(0.6)^x}{x!}$$

$$P(X \ge 1) = 1 - P(X < 1) = 1 - P(0) = 1 - e^{-0.6} = 0.4512$$

b) $\lambda = 0.6$ and $t = 4$, so

$$p(x, \lambda t) = \frac{e^{-2.4}(2.4)^x}{x!}$$

$$P(X \ge 3) = 1 - P(X < 3) = 1 - [P(0) + P(1) + P(2)] = 0.4303$$

Ink: the label "b)".

Checked: right.

## Slide 40: Example 8 (calls at a college)

Telephone calls enter a college switchboard on the average of two for every three minutes. What
is the probability of 5 or more calls arriving in a 9-minute period?

$$\lambda = 2 \cdot 9/3 = 6, \qquad P(X \ge 5) = 1 - P(X \le 4) \doteq 0.715$$

Ink: "$= 1 - P(X < 5)$" above, with an arrow to the equals sign.

Checked: 0.7149. Right.

## Slide 41: Poisson Distribution: Applications

- Arrivals at queuing systems:
  - Airports: people, airplanes, automobiles, baggage
  - Banks: people, loan applications
  - computer file servers: read and write operations
- Defects in manufactured goods:
  - number of defects per 1,000 feet of extruded copper wire
  - number of blemishes per square foot of painted surface
  - number of errors per typed page

## Slide 42: Normal Distribution

- Normal distribution is a general distribution. Any information such as heights, weights,
  lengths, widths, sizes, profits, prices, wages, time etc. containing sufficiently large data
  (described by continuous RVs) with mean and variance follows normal distribution.
- The distribution of errors of repeated measurements follows normal distribution.
- A continuous random variable X which assumes all possible values in the entire real space, i.e.
  $-\infty < x < \infty$, is said to follow normal distribution with two parameters such as mean
  $\mu$ and variance $\sigma^2$ if it has the probability density function given by

$$f(x; \mu, \sigma^2) = \frac{1}{\sigma\sqrt{2\pi}}\, e^{-\frac{1}{2}\left(\frac{x-\mu}{\sigma}\right)^2}, \qquad -\infty < x < \infty$$

$\mu$ = mean, $\sigma$ = standard deviation, $\pi = 3.14159$, $e = 2.71828$.

Checked: the first bullet claims too much. A large amount of data does not become normal by being
large: wages and prices are usually skewed.

## Slide 43: handwritten, from histogram to normal curve

Top picture: a histogram of nine bars, rising to a peak left of centre and falling off slowly to
the right. A red cross marks the top of each bar, and a green curve joins the crosses:
"Frequency curve". Bottom picture: a smooth bell from $-\infty$ to $\infty$, "Normal curve", then
"Normal distribution". Labels: "Bell shape", "Symmetrical", a line at $\mu$ with 50% on each side,
and 100% across the whole width.

## Slide 44: handwritten, the density

Probability density function (underlined):

$$f(x; \mu, \sigma^2) = \frac{1}{\sigma\sqrt{2\pi}}\, e^{-\frac{1}{2}\left(\frac{x-\mu}{\sigma}\right)^2}, \qquad -\infty < x < \infty,\; -\infty < \mu < \infty,\; \sigma^2 > 0$$

$\mu$ = Mean, $\sigma^2$ = Variance, of Normal distn. "Normal distn → Population".

## Slide 45: handwritten, the areas

$$\int_{-\infty}^{\infty} \frac{1}{\sigma\sqrt{2\pi}}\, e^{-\frac{1}{2}\left(\frac{x-\mu}{\sigma}\right)^2} dx = 1 \;(100\%)$$

$$\int_{-\infty}^{\mu} f(x)\,dx = \int_{\mu}^{\infty} f(x)\,dx = 50\%$$

## Slide 46: Normal Distribution (properties)

Picture: a bell curve $f(X)$ with a line at the centre and $\sigma$ marked as a distance to one
side. "Changing $\mu$ shifts the distribution left or right." "Changing $\sigma$ increases or
decreases the spread."

Properties:

1. Normal curve is bell shaped and symmetric about the mean
2. Mean = Mode = Median
3. Total area under normal curve is equal to 1
4. Normal curve approaches but never touches the x axis as it extends farther and farther away
   from the mean

Ink: $\mu$ under the centre line; "(characterisation)" beside Properties;
$\int_{-\infty}^{\infty} f(x)\,dx = 1$.

## Slide 47: Area under normal curve

Picture: "Using the empirical rule in a normal distribution". A bell with mean 1150 and SD 150,
cut at each standard deviation:

| Between | Share |
| --- | --- |
| 700 (M - 3SD) and 850 (M - 2SD) | 2.35% |
| 850 and 1000 (M - 1SD) | 13.5% |
| 1000 and 1150 (M) | 34% |
| 1150 and 1300 (M + 1SD) | 34% |
| 1300 and 1450 (M + 2SD) | 13.5% |
| 1450 and 1600 (M + 3SD) | 2.35% |

68% within 1 SD, 95% within 2 SD, 99.7% within 3 SD.

No matter what $\mu$ and $\sigma$ are, the area between $\mu - \sigma$ and $\mu + \sigma$ is about
68%; the area between $\mu - 2\sigma$ and $\mu + 2\sigma$ is about 95%; and the area between
$\mu - 3\sigma$ and $\mu + 3\sigma$ is about 99.7%. Almost all values fall within 3 standard
deviations.

## Slide 48: handwritten, one standard deviation, with heights

$P(\mu \pm 1\sigma) = 68\%$. Picture: a bell with the part from $\mu - \sigma$ to $\mu + \sigma$
shaded, 34% on each side of $\mu$, and 16% in each tail.

Example: $N = 1000$ heights (cm), $\mu = 164$ cm, $\sigma = 6$ cm, so $\mu - \sigma = 158$ cm and
$\mu + \sigma = 170$ cm: 68% of the heights lie between 158 and 170.

Checked: right (about 680 of the 1000 people).

## Slide 49: handwritten, a child growth chart

Picture: weight (kgs) against age, the age axis split into W, M, Y (weeks, months, years). Three
rising curves: $\mu + \sigma$ on top, $\mu$ in the middle, $\mu - \sigma$ below. Between the
outer two: "Normal Growth". Above: "Over nourishment". Below: "Under nourishment". Caption:
"Growth or Gaussian curve."

Checked: the idea is that at each age the weights are normal and the band is $\mu \pm \sigma$. The
curves drawn are growth curves; the Gaussian curve is the bell.

## Slide 50: handwritten, two standard deviations

$P(\mu \pm 2\sigma) = 95\%$. Picture: a bell shaded from $\mu - 2\sigma$ to $\mu + 2\sigma$, 47.5%
on each side of $\mu$.

## Slide 51: handwritten, three standard deviations

$P(\mu \pm 3\sigma) = 99.97\%$ (written twice). Picture: a bell shaded from $\mu - 3\sigma$ to
$\mu + 3\sigma$, with 0.15% in each tail.

Checked: a slip. It is 99.7% (slide 47), and $100 - 2 \times 0.15 = 99.7$.

## Slide 52: handwritten, why the area is not worked out by hand

$f(x; \mu, \sigma^2)$ again, with the factor $e^{-\frac{1}{2}\left(\frac{x-\mu}{\sigma}\right)^2}$
circled. An easy integral for comparison:

$$\int_0^{\infty} e^{-x}\,dx = \left[\frac{e^{-x}}{-1}\right]_0^{\infty} = -\left(e^{-x}\right)_0^{\infty} = -e^{-\infty} + e^0 = 1$$

$$\frac{1}{\sigma\sqrt{2\pi}} \int_{-\infty}^{\infty} e^{-\frac{1}{2}\left(\frac{x-\mu}{\sigma}\right)^2} dx \quad \text{is very difficult.}$$

## Slide 53: handwritten, the new variable Z

Define a new variable $Z = \frac{X - \mu}{\sigma}$.

Advantage: If X follows a normal distribution with mean $\mu$ & variance $\sigma^2$, written as
$X \sim N(\mu, \sigma^2)$ (continues)

## Slide 54: handwritten, Z is standard normal

then $Z = \frac{X - \mu}{\sigma}$ follows Normal distribution mean '0' and variance '1', written as

$$Z = \frac{X - \mu}{\sigma} \sim N(0, 1)$$

Imp: Z → Standard Normal Variable. Reason: from the variable X subtracting by $\mu$ & dividing by
$\sigma$ is called Standardisation.

## Slide 55: handwritten, the Z-score and its density

$Z = \frac{X - \mu}{\sigma}$ is also referred as Z-score. The pdf of Z is

$$f(z) = \frac{1}{\sigma\sqrt{2\pi}}\, e^{-\frac{z^2}{2}}, \qquad -\infty < z < \infty$$

Checked: a slip. Z has standard deviation 1, so there is no $\sigma$:
$f(z) = \frac{1}{\sqrt{2\pi}} e^{-z^2/2}$ (as in the formula on slide 57).

## Slide 56: Why Standard Normal Distribution?

$$Z = \frac{X - \mu}{\sigma}$$

$$\text{Mean of } z = E(z) = E\left(\frac{x-\mu}{\sigma}\right) = \frac{1}{\sigma}[E(x) - E(\mu)] = \frac{1}{\sigma}[\mu - \mu] = 0$$

$$V(z) = E[z - E(z)]^2 = E(z^2) \quad (\text{as } E(z) = 0)$$

$$= E\left(\frac{x-\mu}{\sigma}\right)^2 = \frac{1}{\sigma^2} E(x - \mu)^2 = \frac{1}{\sigma^2}\sigma^2 = 1 \quad (\text{as } v(ax) = a^2 v(x))$$

$X \sim N(\mu, \sigma^2) \to Z \sim N(0, 1)$. This is true for any data size.

In general, $X \sim N(\mu, \sigma^2)$ then $Y = aX + b \sim N(a\mu + b, a^2\sigma^2)$ as a linear
transformation of a normally distributed variable is *still normal*.

## Slide 57: Standard Normal Distribution

The **standard normal distribution** is a normal distribution with a mean of 0 and a standard
deviation of 1.

$$F(z) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{z} e^{-\frac{t^2}{2}} dt = P(Z \le z), \qquad Z = \frac{X - \mu}{\sigma}$$

All normal distributions can be converted into the standard normal curve by subtracting the mean
and dividing by the standard deviation.

Picture: an orange bell curve.

Ink: $F(z) = P(Z \le z)$; $F(z) = \int_{-\infty}^{z} f(t)\,dt$; "where"; a small bell shaded from
$-\infty$ to z.

## Slide 58: the z-table (Standard Statistical Tables)

A scanned page: "1. Areas under the Normal Distribution. The table gives the cumulative probability
up to the standardised normal value z, i.e. $P[Z < z] = \int_{-\infty}^{z} \frac{1}{\sqrt{2\pi}} \exp(-\frac{1}{2}Z^2)\,dZ$".
A bell shaded to the left of z.

| z | 0.00 | 0.01 | 0.02 | 0.03 | 0.04 | 0.05 | 0.06 | 0.07 | 0.08 | 0.09 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0.0 | 0.5000 | 0.5040 | 0.5080 | 0.5120 | 0.5159 | 0.5199 | 0.5239 | 0.5279 | 0.5319 | 0.5359 |
| 0.1 | 0.5398 | 0.5438 | 0.5478 | 0.5517 | 0.5557 | 0.5596 | 0.5636 | 0.5675 | 0.5714 | 0.5753 |
| 0.2 | 0.5793 | 0.5832 | 0.5871 | 0.5910 | 0.5948 | 0.5987 | 0.6026 | 0.6064 | 0.6103 | 0.6141 |
| 0.3 | 0.6179 | 0.6217 | 0.6255 | 0.6293 | 0.6331 | 0.6368 | 0.6406 | 0.6443 | 0.6480 | 0.6517 |
| 0.4 | 0.6554 | 0.6591 | 0.6628 | 0.6664 | 0.6700 | 0.6736 | 0.6772 | 0.6808 | 0.6844 | 0.6879 |
| 0.5 | 0.6915 | 0.6950 | 0.6985 | 0.7019 | 0.7054 | 0.7088 | 0.7123 | 0.7157 | 0.7190 | 0.7224 |
| 0.6 | 0.7257 | 0.7291 | 0.7324 | 0.7357 | 0.7389 | 0.7422 | 0.7454 | 0.7486 | 0.7517 | 0.7549 |
| 0.7 | 0.7580 | 0.7611 | 0.7642 | 0.7673 | 0.7704 | 0.7734 | 0.7764 | 0.7794 | 0.7823 | 0.7854 |
| 0.8 | 0.7881 | 0.7910 | 0.7939 | 0.7967 | 0.7995 | 0.8023 | 0.8051 | 0.8078 | 0.8106 | 0.8133 |
| 0.9 | 0.8159 | 0.8186 | 0.8212 | 0.8238 | 0.8264 | 0.8289 | 0.8315 | 0.8340 | 0.8365 | 0.8389 |
| 1.0 | 0.8413 | 0.8438 | 0.8461 | 0.8485 | 0.8508 | 0.8531 | 0.8554 | 0.8577 | 0.8599 | 0.8621 |
| 1.1 | 0.8643 | 0.8665 | 0.8686 | 0.8708 | 0.8729 | 0.8749 | 0.8770 | 0.8790 | 0.8804 | 0.8830 |
| 1.2 | 0.8849 | 0.8869 | 0.8888 | 0.8907 | 0.8925 | 0.8944 | 0.8962 | 0.8980 | 0.8997 | 0.9015 |
| 1.3 | 0.9032 | 0.9049 | 0.9066 | 0.9082 | 0.9099 | 0.9115 | 0.9131 | 0.9147 | 0.9162 | 0.9177 |
| 1.4 | 0.9192 | 0.9207 | 0.9222 | 0.9236 | 0.9251 | 0.9265 | 0.9279 | 0.9292 | 0.9306 | 0.9319 |
| 1.5 | 0.9332 | 0.9345 | 0.9357 | 0.9370 | 0.9382 | 0.9394 | 0.9406 | 0.9418 | 0.9429 | 0.9441 |
| 1.6 | 0.9452 | 0.9463 | 0.9474 | 0.9484 | 0.9495 | 0.9505 | 0.9515 | 0.9525 | 0.9535 | 0.9545 |
| 1.7 | 0.9554 | 0.9564 | 0.9573 | 0.9582 | 0.9591 | 0.9599 | 0.9608 | 0.9616 | 0.9625 | 0.9633 |
| 1.8 | 0.9641 | 0.9649 | 0.9656 | 0.9664 | 0.9671 | 0.9678 | 0.9686 | 0.9693 | 0.9699 | 0.9706 |
| 1.9 | 0.9713 | 0.9719 | 0.9726 | 0.9732 | 0.9738 | 0.9744 | 0.9750 | 0.9756 | 0.9761 | 0.9767 |
| 2.0 | 0.9773 | 0.9778 | 0.9783 | 0.9788 | 0.9793 | 0.9798 | 0.9803 | 0.9808 | 0.9812 | 0.9817 |
| 2.1 | 0.9821 | 0.9826 | 0.9830 | 0.9834 | 0.9838 | 0.9842 | 0.9846 | 0.9850 | 0.9854 | 0.9857 |
| 2.2 | 0.9861 | 0.9865 | 0.9868 | 0.9871 | 0.9874 | 0.9878 | 0.9881 | 0.9884 | 0.9887 | 0.9890 |
| 2.3 | 0.9893 | 0.9896 | 0.9898 | 0.9901 | 0.9904 | 0.9906 | 0.9909 | 0.9911 | 0.9913 | 0.9916 |
| 2.4 | 0.9918 | 0.9920 | 0.9922 | 0.9924 | 0.9927 | 0.9929 | 0.9931 | 0.9932 | 0.9934 | 0.9936 |
| 2.5 | 0.9938 | 0.9940 | 0.9941 | 0.9943 | 0.9945 | 0.9946 | 0.9948 | 0.9949 | 0.9951 | 0.9952 |
| 2.6 | 0.9953 | 0.9955 | 0.9956 | 0.9957 | 0.9959 | 0.9960 | 0.9961 | 0.9962 | 0.9963 | 0.9964 |
| 2.7 | 0.9965 | 0.9966 | 0.9967 | 0.9968 | 0.9969 | 0.9970 | 0.9971 | 0.9972 | 0.9973 | 0.9974 |
| 2.8 | 0.9974 | 0.9975 | 0.9976 | 0.9977 | 0.9977 | 0.9978 | 0.9979 | 0.9980 | 0.9980 | 0.9981 |
| 2.9 | 0.9981 | 0.9982 | 0.9982 | 0.9983 | 0.9984 | 0.9984 | 0.9985 | 0.9985 | 0.9986 | 0.9986 |

| z | 3.00 | 3.10 | 3.20 | 3.30 | 3.40 | 3.50 | 3.60 | 3.70 | 3.80 | 3.90 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| P | 0.9986 | 0.9990 | 0.9993 | 0.9995 | 0.9997 | 0.9998 | 0.9998 | 0.9999 | 0.9999 | 1.0000 |

Checked against computed values: 0.8804 (at 1.18) should be 0.8810, and 0.7854 (at 0.79) should be
0.7852. Six entries differ by 1 in the last place (0.04, 2.00, 2.21, 2.24, 2.43, 2.87), and so does
3.00 (0.9987). The examples below use this table's 0.9773 for 2.00 and 0.9986 for 3.00.

Ink: "Z - table" circled. Reading $Z = 1.89$ (circled): an arrow at row 1.8, an arrow down at
column 0.09, a tick at 0.9706. On the bell: 97.06% shaded, 2.94% to the right, marked
$P(Z \ge z)$.

## Slide 59: the z-table again

The same page as slide 58. Ink: an arrow at column 0.05 and row 1.7, a tick at 0.9599 (for 1.75);
an arrow at row 2.5 and a mark beside 0.9938 (for 2.50); a black stroke across the entry for 1.34.

## Slide 60: Example 9 (reading the table)

If a random variable has the standard normal distribution, find the probability that it will take
on a value

- a) less than 1.75: $P(Z < 1.75) = F(1.75) = 0.9599$
- b) less than -1.25: $P(Z < -1.25) = F(-1.25) = 1 - F(1.25) = 0.1056$
- c) greater than 2.06: $P(Z > 2.06) = 1 - F(2.06) = 1 - 0.9803 = 0.0197$
- d) greater than -1.82: $P(Z > -1.82) = 1 - F(-1.82) = 1 - 0.0344 = 0.9656$

Ink: $F(-x) = P(X \le -x) = 1 - P(X \le x) = 1 - F(x)$. "Table values are given upto the point z.
To find for -z, consider $F(-z) = 1 - F(z)$". Two bells: the left tail up to $z = -x = -1.25$
shaded, and the matching right tail beyond $z = x$.

Checked: right.

## Slide 61: Example 10 (scores below 40)

Scores on a particular test are normally distributed with a mean of 30 and standard deviation of
4. What is the probability of anyone scoring less than 40?

$$z = \frac{x - \mu}{\sigma} = \frac{40 - 30}{4} = 2.5, \qquad P(x < 40) = P(z < 2.5) = 0.9938$$

The probability that a student receives a test score less than 40 is **0.9938**.

Picture: a bell shaded left of 40, with an x axis (30, 40) and a z axis (0, 2.5) below it.

Ink: the same working by hand, $Z = \frac{X - 30}{4}$, then $\frac{10}{4} = 2.5$.

Checked: right.

## Slide 62: Example 11 (scores above 38)

Scores on a particular test are normally distributed with a mean of 30 and standard deviation of
4. What is the probability of anyone scoring greater than 38?

$$z = \frac{38 - 30}{4} = 2, \qquad P(x > 38) = P(z > 2) = 1 - P(z < 2) = 1 - 0.9773 = 0.0227$$

Picture: a bell shaded right of 38; its label says $P(x > 35)$, a typing slip for 38.

Checked: 0.0228 to four places; 0.0227 comes from the table's 0.9773.

## Slide 63: Example 12 (scores between 70 and 80)

The average on a statistics test was 75 with a standard deviation of 4. If the test scores are
normally distributed, find the probability that a student receives a test score between 70 and 80.

$$z_1 = \frac{70 - 75}{4} = -1.25, \qquad z_2 = \frac{80 - 75}{4} = 1.25$$

$$P(70 < x < 80) = P(-1.25 < z < 1.25) = F(1.25) - F(-1.25) = 0.8944 - 0.1056 = 0.7888$$

Ink: 70 and 80 underlined, ticks at both z values, a bell with lines at $-1.25$, 0 and 1.25, and
$\int_a^b f(z)\,dz = F(b) - F(a) = P(Z \le b) - P(Z \le a)$.

Checked: 0.7887. Right to rounding.

## Slide 64: Example 13 (mean 30, SD 5)

If X is a normal variate with mean 30 and SD 5, find the probabilities that (i)
$26 \le X \le 40$ (ii) $X > 45$.

- (i) When $X = 26$, $Z = (26 - 30)/5 = -0.8$; when $X = 40$, $Z = (40 - 30)/5 = 2$.
  $P(26 \le X \le 40) = F(2) - F(-0.8) = F(2) - (1 - F(0.8)) = 0.9773 - 1 + 0.7881 = 0.7654$
- (ii) $P(X \ge 45) = P(Z \ge 3) = 1 - F(3) = 1 - 0.9986 = 0.0014$

Checked: right (0.7654; 0.00135).

## Slide 65: Normal Approximation to a Binomial Distribution

The normal distribution is used to approximate the binomial distribution **when it would be
impractical to use the binomial distribution** to find a probability.

If $np \ge 15$ and $nq \ge 15$, then the binomial random variable x is approximately normally
distributed with mean $\mu = np$ and standard deviation $\sigma = \sqrt{npq}$.

Ink: Binomial $X \sim b(n, p) \to E(X) = np$, $V(X) = npq$, $S(X) = \sqrt{npq}$;

$$Z = \frac{X - E(X)}{S(X)} = \frac{X - np}{\sqrt{npq}} \longrightarrow N(0, 1)$$

## Slide 66: Normal Approximation (correction for continuity)

**Correction for Continuity:** Since the binomial distribution is discrete and the normal
distribution is continuous, a continuity correction is applied. This involves adjusting the
discrete binomial probability by 0.5 in either direction to account for the continuous nature of
the normal distribution.

- When approximating $P(X \le k)$, use $P(X \le k + 0.5)$
- When approximating $P(X < k)$, use $P(X < k - 0.5)$
- When approximating $P(X \ge k)$, use $P(X \ge k - 0.5)$
- When approximating $P(X > k)$, use $P(X > k + 0.5)$

| Discrete | Continuous |
| --- | --- |
| $x = 6$ | $5.5 < x < 6.5$ |
| $x > 6$ | $x > 6.5$ |
| $x \le 6$ | $x < 6.5$ |
| $x < 6$ | $x < 5.5$ |
| $x \ge 6$ | $x > 5.5$ |

Ink: a red line beside the four rules.

## Slide 67: Example 14 (may the normal be used? part 1)

Decide whether the normal distribution to approximate x may be used in the following examples:

1. In a survey of 8 to 18-year-old heavy media users in the United States, 47% said they get fair
   or poor grades (C's or below). You randomly select forty-five 8 to 18-year-old heavy media users
   in the United States and ask them whether they get fair or poor grades.

$np = 45(0.47) = 21.15$, $nq = 45(0.53) = 23.85$. Since both $np > 15$ and $nq > 15$, normal
approximation may be used.

## Slide 68: Example 14, part 2 (no title)

2. Thirty-six percent of people in the United States own a dog. You randomly select 25 people in the
   United States and ask them if they own a dog.

$np = (25)(0.36) = 9$, $nq = (25)(0.64) = 16$. Because np is not greater than 15 (though
$nq > 15$), the normal distribution may NOT be used.

## Slide 69: Example 15 (college plans)

Thirty-one percent of the seniors in a certain high school plan to attend college. If 50 students
are randomly selected, find the probability that less than 14 students plan to attend college by
normal approximation.

- $np = (50)(0.31) = 15.5$, $nq = (50)(0.69) = 34.5$
- The variable x is approximately normally distributed with $\mu = np = 15.5$ and
  $\sigma = \sqrt{npq} = \sqrt{(50)(0.31)(0.69)} = 3.27$.
- Correction for continuity: $P(x < 13.5)$,
  $z = \frac{x - \mu}{\sigma} = \frac{13.5 - 15.5}{3.27} = -0.61$
- $P(x < 13.5) = P(z < -0.61) = 0.2709$

The probability that less than 14 plan to attend college is 0.2709.

Picture: a bell centred at 15.5, shaded left of 13.5.

Checked: right. The exact binomial value is 0.2747.

## Slide 70: Introduction to Chi-Square distribution

If $z_1, z_2, \ldots, z_k$ are $N(0, 1)$ and $y = z_1^2 + z_2^2 + \cdots + z_k^2$ then y follows
$\chi^2$ with k dof.

Chi-Square distribution pdf is given by

$$f(x) = \begin{cases} \dfrac{1}{2^{k/2}\,\Gamma\left(\frac{k}{2}\right)}\, x^{\frac{k}{2}-1} e^{-\frac{x}{2}}, & x > 0 \\ 0, & \text{otherwise} \end{cases}$$

where k is the parameter of distribution, also known as degrees of freedom.

Picture: $\chi^2_k$ curves for k = 1, 2, 3, 4, 6, 9. Small k falls from a high start; larger k has
a hump that moves right and flattens.

Checked: the $z_i$ must also be independent, which the slide does not say. The slide's Gamma sign
is drawn like a corner bracket.

## Slide 71: Introduction to Chi-Square distribution (properties)

- Chi-Square distribution curve is not symmetrical, and hence not a normal curve.
- Chi-Square varies from 0 to $\infty$ (Curve lies entirely in first quadrant).
- It depends only on degrees of freedom k.
- It is very important in estimation and hypothesis testing.
- It is used in sampling distributions of the sample variance, analysis of variance.
- It is also used as a measure of goodness of fit.

Picture: a right-skewed curve with the area right of a point $\chi^2$ shaded,
$p = \Pr[X \ge \chi^2]$.

## Slide 72: Introduction to t-distribution

Use when come across the variable of the form "normal by square root of chi-square upon dof".

$$t = \frac{\bar{x} - \mu}{s/\sqrt{n}} = \frac{\sqrt{n}(x - \mu)}{\sqrt{s^2}}, \qquad t = \frac{\sqrt{(\bar{x} - \mu)/\sqrt{\sigma^2/n}}}{\sqrt{\frac{(n-1)s^2}{\sigma^2} \Big/ \frac{1}{(n-1)}}}$$

Where Numerator follows Z distribution and denominator follows chi-Square with n-1 dof.

$$t = \frac{z}{\sqrt{\chi^2_{n-1}/(n-1)}}, \qquad t_k = \frac{z}{\sqrt{\chi^2_k/k}}$$

Checked: the second formula is mistyped. There is no square root over the numerator, and the
chi-square is divided by $(n - 1)$, not by $\frac{1}{n-1}$:

$$t = \frac{(\bar{x} - \mu)/\sqrt{\sigma^2/n}}{\sqrt{\frac{(n-1)s^2}{\sigma^2} \cdot \frac{1}{n-1}}} = \frac{\bar{x} - \mu}{s/\sqrt{n}}$$

The x in $\sqrt{n}(x - \mu)$ should be $\bar{x}$. The slide's third and fourth formulas print
"n-1" without brackets and "x" for $\chi$.

## Slide 73: Introduction to t-distribution (Sampling distribution of mean when $\sigma$ unknown)

- The t-distribution, also known as the **Student's t-distribution**, is a type of probability
  distribution that is similar to the normal distribution with its bell shape but has heavier
  tails.
- It is used for estimating population parameters for **small sample sizes**: t-Distribution when
  $\sigma$ is unknown and $n < 30$.

$$t = \frac{\bar{x} - \mu}{s/\sqrt{n}} \text{ with } (n-1) \text{ d.o.f.}, \qquad S^2 = \frac{1}{n-1}\sum_{i=1}^{n}(x_i - \bar{x})^2$$

- Where sample S.D. is calculated by the above formula.

## Slide 74: Introduction to F-distribution

- The F-distribution was **developed by Fisher to study the behavior of two variances from random
  samples taken from two independent normal populations**.
- In applied problems we may be interested in knowing whether the population variances are equal or
  not, based on the response of the random samples.
- If $S_1^2$ and $S_2^2$ are variances of independent random samples of size $n_1$ and $n_2$ from
  normal populations with variances $\sigma_1^2$ and $\sigma_2^2$, then

$$F = \frac{S_1^2/\sigma_1^2}{S_2^2/\sigma_2^2}$$

- which follows F-distribution with $\vartheta_1 = n_1 - 1$ and $\vartheta_2 = n_2 - 1$ d.o.f.
- If variances of the population are not known, then $F = S_1^2/S_2^2$ when $S_1^2 > S_2^2$; or
  $F = S_2^2/S_1^2$ whenever $S_2^2 > S_1^2$.

## Slide 75: Practice Problem 1 (machines breaking down)

In a factory, 8% of all machines break down at least once a year. Use the Poisson approximation to
the binomial distribution to determine the probabilities that among 25 machines (randomly chosen in
the factory):

- (a) 5 will break down at least once a year;
- (b) at least 4 will break down once a year:
- (c) anywhere from 3 to 8, inclusive, will break down at least once a year.

## Slide 76: Solution (Practice Problem 1)

Hint: $\lambda = np = 25 \times 0.08 = 2$. Apply Poisson distribution.

- a) $P(X = 5)$
- b) $P(X \ge 4) = 1 - P(X < 4)$
- [c)] $P(3 \le x \le 8) = P(3) + P(4) + P(5) + P(6) + P(7) + P(8)$

Checked (no numbers on the slide): a) 0.0361, b) 0.1429, c) 0.3231.

## Slide 77: Practice Problem 2 (trucks)

The average number of trucks arriving on any one day at a truck depot in a certain city is known to
be 12. What is the probability that on a given day fewer than nine trucks will arrive at this depot?

Hint: $\lambda = 12$. Apply Poisson distribution. $P(x < 9) = P(x \le 8) = P(0) + P(1) + \cdots + P(8)$

Checked (no number on the slide): 0.1550.

## Slide 78: Practice Problem 3 (sheet metal)

A certain kind of sheet metal has on the average, five defects per 10 square feet. If we assume a
Poisson distribution, what is the probability that a 15-square-foot sheet of the metal will have at
least six defects?

Hint: $\lambda = (15)5/10 = 7.5$. $P(X \ge 6) = 1 - P(X < 6)$

Checked (no number on the slide): 0.7586.

## Slide 79: Practice Problem 4 (standard normal areas)

What is the probability that a standard normal variate Z will be (i) greater than 1.09 (ii) less
than -1.65 (iii) lying between -1.00 and 1.96 (iv) lying between 1.25 and 2.75.

This solution uses the other kind of table, which gives the area between 0 and z.

- (i) The total area under the curve is equal to 1, so that the total area to the right of Z = 0 is
  0.5 (since the curve is symmetrical). The area between Z = 0 and 1.09 (from tables) is 0.3621.
  $P(Z > 1.09) = 0.5000 - 0.3621 = 0.1379$. The shaded area to the right of Z = 1.09 is the
  probability that Z will be greater than 1.09.
- (ii) The area between -1.65 and 0 is the same as area between 0 and 1.65. In the table the area
  between zero and 1.65 is 0.4505. Since the area to the left of zero is 0.5,
  $P(Z < 1.65) = 0.5000 - 0.4505 = 0.0495$

Pictures: a bell shaded right of 1.09; a bell shaded left of -1.65.

Checked: the values are right. The last line should read $P(Z < -1.65)$.

## Slide 80: Solution (Practice Problem 4, continued)

- (iii) Area between -1.00 and 1.96 = area between (-1.00 and 0) + area between (0 and 1.96).
  $P(-1.00 < Z < 1.96) = P(-1.00 < Z < 0) + P(0 < Z < 1.96) = 0.8163$
- (iv) Area between Z = 1.25 and 2.75 = area between (z = 0 and z = 2.75) - area between (z = 0 and
  z = 1.25). $P(1.25 < Z < 2.75) = P(0 < Z < 2.75) - P(0 < Z < 1.25) = 0.1026$

Picture: a bell shaded between 1.25 and 2.75.

Checked: right ($0.3413 + 0.4750$ and $0.4970 - 0.3944$).

## Slide 81: Practice Problem 5 (life of an instrument)

The length of life of an instrument produced by a machine has a normal distribution with a mean of
12 months and a standard deviation of 2 months. Find the probability that an instrument produced by
this machine will last a) less than 7 months. b) between 7 and 12 months.

Hint: a) $P(x < 7) = P(z < -2.5) = 0.0062$ b) $P(7 < x < 12) = P(-2.5 < z < 0) = 0.4938$

Checked: right.

## Slide 82: Practice Problem 6 (computer crashes)

A computer crashes on average once every 4 months;

- a) What is the probability that it will not crash in a period of 4 months?
- b) that it will crash once in a period of 4 months?
- c) that it will crash twice in a period of 4 months?
- d) that it will crash three times in a period of 4 months?

Hint: $P(x) = \frac{(4)^x e^{-4}}{x!}$

Checked: the hint is wrong. One crash every 4 months means the mean for a 4-month period is
$\lambda = 1$, so $P(x) = \frac{1^x e^{-1}}{x!}$: a) 0.3679, b) 0.3679, c) 0.1839, d) 0.0613. (With
the slide's mean of 4 they would be 0.0183, 0.0733, 0.1465, 0.1954.)

## Slide 83: Practice Problems 7, 8, 9

7. If mean of the binomial distribution is 20 and the number of observations is 30. Find the
   variance and standard deviation. Hint: $n = 30$, $np = 20$.
8. The probability of a boy hitting a target is 0.2. How many times must he fire so that the
   probability of his hitting the target at least once is greater than 2/3. Hint: $p = 0.2$;
   $P(X \ge 1) = 2/3$, find n.
9. A box of candies has many different colors in it. There is a 15% chance of getting a pink candy.
   What is the probability that exactly 4 candies in a box are pink out of 10? Hint: $n = 10$,
   $p = 0.15$, $q = 0.85$, $x = 4$. Solution: $P(x = 4) = 0.04$

Checked: 7) $p = 2/3$, variance $20/3 = 6.667$, SD 2.582. 8) $1 - 0.8^n > 2/3$ gives $n > 4.92$, so 5
shots ($1 - 0.8^5 = 0.6723$). 9) 0.0401, right.

## Slide 84: Problem 10 (find the binomial)

Find the binomial distribution if the mean is 6 and variance is 4.

Solution: $n = 18$, $p = 1/3$ (since $npq = 4$ and $np = 6$, $q = 4/6 = 2/3$). Therefore, the
required Binomial Distribution is $P(X = x) = \binom{n}{x} p^x q^{n-x}$

Ink: the formula written over the typed one, then "$x = 0, 1, 2, \ldots, 18$; $p = \frac{1}{3}$ &
$q = \frac{2}{3}$".

Checked: right.

## Slide 85: Example 11, second one (defective parts)

In a large number of parts manufactured by a machine, the mean number of defectives in a sample of
20 is 2. Out of 1000 such samples, how many would be expected to contain at least 3 defective parts.

- Given $n = 20$; mean $\mu = 2$, but $\mu = np \Rightarrow 2 = 20p$, so $p = 0.1$ and
  $P(x) = \binom{20}{x}(0.1)^x(0.9)^{20-x}$
- $P(X \ge 3) = 1 - P(X < 3) = 1 - [P(0) + P(1) + P(2)] = 0.323$
- Hence out of 1000 samples we get $0.323 \times 1000 = 323$ samples

Checked: right (0.3231).

## Slide 86: Example 12, second one (customers at a cafeteria)

The number of customers arriving at a cafeteria at an average rate of 0.3 per minute.

- (a) Find the probability that exactly 2 customers arrive in a 10-minute span.
- (b) Find the probability that 2 or more customers arrive in a 10-minute span.
- (c) Find the probability that exactly one customer arrives in a 5-minute span and one customer
  arrives in the next 5-minute span.

Ink: in (c), the second "5" is overwritten with "1" and "span" is crossed out: "one customer arrives
in the next 1-minute".

## Slide 87: Solution (Example 12, second one)

We use a Poisson process with a parameter $\lambda t$, $\lambda t = 0.3 \times 10 = 3$ in items a)
and b).

- a) P(2 customers in 10 minute span) $= \frac{e^{-0.3(10)}(0.3 \times 10)^2}{2!} = 0.224$
- b) P(2 or more in 10 minute span) $= 1 - P(0) - P(1) = 1 - \frac{e^{-0.3(10)}(0.3 \times 10)^0}{0!} - \frac{e^{-0.3(10)}(0.3 \times 10)^1}{1!} = 0.8$
- c) P(one customer in 5 minute and one customer in the next minute)
  $= \frac{e^{-0.3(5)}(0.3 \times 5)^1}{1!} \cdot \frac{e^{-0.3(1)}(0.3 \times 1)^1}{1!} = 0.074$

Ink: brackets and multiplication signs added to make the products clear.

Checked: 0.2240, 0.8009, 0.0744. Right for the corrected question. As first typed (5 minutes, then
another 5) the answer to c) would be 0.1120.

## Slide 88: Example 13, second one (butterfly valves)

Butterfly-style valves used in heating and ventilating industries have a high flow coefficient. Flow
coefficient can be modeled by a normal distribution with mean 496 $C_v$ and standard deviation 25
$C_v$. Find the probability that a valve will have a flow coefficient of

- [a)] at least 450 $C_v$: $P(X > 450) = P[(450 - 496)/25] = P(Z > -1.84) = 1 - F(-1.84) = 1 - 00329 = .9671$
- b) between 445.5 and 522 $C_v$:
  $P(445.5 < X < 522) = P(-2.02 < Z < 1.04) = F(1.04) - F(-2.02) = 0.8508 - 0.0217 = 0.8291$

Checked: right, apart from the lost decimal point in 0.0329.

## Slide 89: Example 14, second one (cloud seeding)

If 62% of all clouds seeded with silver iodide show spectacular growth, what is the probability that
among 40 clouds seeded with silver iodide at most 20 will show spectacular growth by normal
approximation?

- Here $n = 40$, $p = 0.62$, $q = 0.38$, $\mu = np = 24.8$, $\sigma^2 = npq = 9.424$,
  $\sigma = 3.0699$
- $np \ge 15$ and $nq \ge 15$. Therefore, we will use normal approximation to binomial distribution.
- $P(x \le 20.5) = ?$ When $x = 20.5$,
  $Z = \frac{x - \mu}{\sigma} = \frac{20.5 - 24.8}{3.0699} = -1.40$
- $P(x \le 20.5) = P(Z \le -1.40) = F(-1.40) = 0.808$

Checked: a slip in the last line. $F(-1.40) = 1 - 0.9192 = 0.0808$. ($nq = 15.2$, so the rule is just
met. The exact binomial value is 0.0820.)

## Slide 90: Thank You!

Closing slide.
