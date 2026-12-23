S = /library/ai-ml-course/semester-1/introduction-to-statistical-methods (write links in full)

## Around the week
- Week before: S/week-05/ : finished Naive Bayes, then began random variables: a number for every outcome, the probability of each value, the expected value.
- This week goes on from there. Three steps: (1) one variable: rules for the expected value, variance, running total of probability (cumulative distribution function, CDF), variables that fill an interval (density). (2) two variables at once: joint, marginal, conditional, independence, first for tables and then for densities. (3) the first named distributions: Bernoulli (one yes-or-no trial) and binomial (successes in a fixed number of trials).
- Read in order. The binomial part needs only the rules for expected value and variance, and counting from week 2: S/week-02/09-counting-permutations-and-combinations/ ("Counting: permutations and combinations").
- Maths needed: two integrals, both explained where they first come up.
- Why it matters for machine learning: features and the class are random variables on the same row; a classifier that gives probabilities gives the conditional distribution of the class when the features are known; the label of a yes-or-no classifier is a Bernoulli variable.
- Week after: S/week-07/ : the Poisson distribution, for counts with no fixed number of trials, and the normal distribution.

## What the reader can do
- find the expected gain of a game and say if the game is fair
- use the rules for expected value and variance of aX + b, X + Y and X - Y, and say which of them need independence
- find a variance as E(X^2) minus the square of the mean; say why 2X spreads more than the sum of two separate dice
- build a CDF from a table, read ranges off it with care for < and <=, and get the table back from it
- check that a function is a density; find an unknown constant; integrate for a probability, a mean and a variance; split the integral where the formula changes
- go from a density to its CDF and back
- say when no constant makes a function a density
- read a joint table; find marginals, the probability of a region, E(XY); find the constant in a joint formula; build a joint table from an experiment
- decide if two variables are independent, from a table or a density: one failing cell is enough for no, every cell must match for yes
- do a double integral; draw the region first and set the limits from it
- find a conditional distribution from a joint one, given one value or a range; say when it is undefined
- say if a situation is binomial by checking four conditions; use the formula, the complement, the mean np and the variance npq; find n and p from a mean and a variance

## Class notes differ
- E(X/Y) is not E(X)/E(Y), even when X and Y are independent. The slide's words "unless they are independent" belong to the product E(XY). In class X/Y was read aloud as "X given Y"; here it is an ordinary division. Post "Expectation rules, and the variance of a random variable": S/week-06/01-expectation-rules-and-variance/
- The rule for the variance of aX + bY needs X and Y independent. The slide says so; it was not said aloud. Same post.
- P(X = x) = kx for x = 1 to 5: the chance that X is prime is 10/15 = 2/3. The slide prints 11/15; 1 is not a prime. Same post.
- Probabilities k, 2k, 3k, 2k, k at 0 to 4: the slide's table of F leaves out x = 2. F(2) = 6/9. Post "The cumulative distribution function": S/week-06/02-the-cumulative-distribution-function/
- Density 2e^(-2x): P(X at most 1) = 1 - e^(-2), about 0.8647, and P(1 < X < 3) = e^(-2) - e^(-6), about 0.1329. The printed answers have e^(-3) in place of e^(-2). Post "Continuous random variables and the density function": S/week-06/03-continuous-random-variables-and-density/
- K(2x + 3y) for x = 0, 1, 2 and y = 1, 2, 3: the practice problem says to show that X and Y are independent. They are not: the cell (0, 1) is 4/96, the product of its marginals is 5/96. Post "Joint and marginal distributions": S/week-06/04-joint-and-marginal-distributions/
- Independent has nothing to do with whether two curves cross. The test is that the joint density is the product of the marginals. Post "Joint densities: two continuous variables": S/week-06/05-joint-densities/
- Conditional rule: the top of the fraction is the joint probability P(X = x, Y = y). The slide prints a conditional probability there. Post "Conditional distributions: one variable given the other": S/week-06/06-conditional-distributions/
- In one trial, success and failure are mutually exclusive, not independent. A handwritten slide says independent. It is the separate trials that are independent. Post "The Bernoulli and binomial distributions": S/week-06/07-the-bernoulli-and-binomial-distributions/
- A fixed number of trials is only the first of four conditions for a binomial. Trains on time out of 100 also need independence and the same chance for each; one late train often delays the next. Same post, "The Bernoulli and binomial distributions".
- The slides' long derivation of the binomial mean and variance drops the number of strings, n choose x, on one slide and has it again on the next. Same post, "The Bernoulli and binomial distributions", gets the same results by adding n Bernoulli variables.

## Exam
- Counts are from 13 past mid-sem papers, 30 marks each. The mid-sem is closed book. Steps carry marks. This week holds the topic with the most marks: two variables together.
- Said in class: only simple problems on joint, marginal and conditional distributions, finding a constant c among them. "Show that this is a density" is a typical question. Two integrals must be known by heart: x^n gives x^(n+1)/(n+1), for n not -1; e^(ax) gives e^(ax)/a, for a not 0. A small substitution can come up.
- Two variables: in 12 of the 13, about 4.2 marks a paper. A table or a formula for a table in 9; a joint density in 4 (one paper had both).
- Joint table, 3 to 6 marks. Forms: the table is given, sometimes with an unknown k; a formula such as c(x^2 + y + 1) or cxy; or build the table, from two independent marginals or from three coin tosses. Then marginals, one probability, independence, a conditional (in 6 papers, some over a range such as X < 2 given Y < 2), sometimes the mean and variance of a marginal.
- Method: write every cell as a table first. Total 1 gives the constant. Row sums and column sums. For independence: one failing cell says no; to say yes, show every cell. For a conditional: add the cells of the condition, add those that also fit the question, divide once.
- One key, January 2026, 5 marks: constant 1, a joint probability 1, independence 1, conditional 2.
- Slips that cost marks: dividing by the wrong marginal; reading rows as X when the table has X along the top; testing one cell that happens to match and saying independent.
- Joint density, 3 to 5 marks: find or check the constant (all 4 papers), marginals, independence, a probability over a rectangle, once a triangle X + Y < 3, once E(X), E(Y), E(XY). December 2025: 6x^2y on the unit square, all of these but the triangle. Write the range beside every marginal. A key gives 1 mark each for the constant, each marginal, and independence.
- Density of one variable: in 7 of the 13, three of the newest four, 3 to 5 marks. Every one asks for a constant; most then ask a probability; three ask the mean, two of them the variance too. Also asked: a density in two pieces, a CDF in two pieces (use F = 1 at the right end to find k, subtract F for a probability, differentiate for the density), and a function that no constant makes a density. Check that the density is never negative.
- One discrete variable: in 6 of the 13, two of the newest four, 3 to 5 marks: find k, mean, E(X^2), variance, a range. E(X^2) is not the variance: subtract the square of the mean. In V(2X + 3) the 3 drops out and the 2 is squared.
- December 2025 question with k^2: the printed table has one column missing. As printed, 8k^2 + 9k = 1 and k is about 0.102. The key uses the full table, 10k^2 + 9k = 1 and k = 0.1. If a table looks wrong, write down which reading you use. Keep the positive root.
- Binomial: in 5 of the 13, one of the newest four, 3 or 4 marks. Forms: the binomial value beside its Poisson approximation (3 papers; week 7: "The Poisson distribution", S/week-07/01-the-poisson-distribution/); n and p from the mean and the variance or standard deviation (2 papers; square a standard deviation first; an asked range above n has probability 0); expected families out of 1000 (1 paper). Bernoulli alone has not been asked.
- Practise by hand, with answers:
  - f(x, y) = c(x + 2y) for x = 0, 1, 2 and y = 0, 1. Find c, both marginals, whether independent, P(Y = 1 given X >= 1). Answers: c = 1/12; X: 2/12, 4/12, 6/12; Y: 3/12, 9/12; not independent, since the cell (0, 0) is 0 and its marginals are not; 7/10.
  - Joint density 6xy^2 on the unit square. Marginals, independence, P(X < 0.5, Y > 0.5). Answers: 2x and 3y^2, each on 0 to 1; independent; 7/32.
  - Density kx(2 - x) on 0 to 2. k, mean, variance, P(X < 0.5). Answers: 3/4; 1; 1/5; 5/32.
  - Probabilities k, 3k, 4k, 2k at 0, 1, 2, 3. k, mean, variance, V(3X - 1). Answers: 0.1; 1.7; 0.81; 7.29.
  - Binomial with mean 3 and variance 2.1. n, p, P(at least 1). Answers: 10; 0.3; 0.9718.
- All topics ranked, with a worked question each: "Statistical Methods: mid-sem revision", /library/ai-ml-course/semester-1/mid-sem-revision/03-statistical-methods/
- A full paper to sit: "Statistical Methods: practice paper for the mid-sem", /library/ai-ml-course/semester-1/mid-sem-revision/07-statistical-methods-practice-paper/
