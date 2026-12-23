---
title: "Week 2"
description: "How far a data set spreads, quartiles, box plots and outliers; then the start of probability: events, the addition rule, independence and counting."
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
---

[Week 1](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/) ended with two data sets whose mean, median and mode are equal, but that still differ. What was missing is a measure of spread. This week starts there, with range, variance and standard deviation, then quartiles, box plots and outliers. The second half is a fresh start. It opens with random experiments and events, works through three definitions of probability and the addition rule, and closes with independent events and counting.

The two halves do not depend on each other, but inside each half the pages build on the previous one, so read them in order. Everything here feeds forward: scaling a column before training uses the standard deviation; fences find outliers before the data reaches a model; a classifier often returns a probability for each class; and most methods assume the rows are independent. [Week 3](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/) picks up with conditional probability and more on independence. Bayes' theorem follows in [week 4](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/), and counting comes back in the [binomial distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/07-the-bernoulli-and-binomial-distributions/).

## By the end of this week

- Find range, variance and standard deviation of a small data set by hand; say why deviations are squared and why the square root is taken at the end.
- Say when to divide by $N$ and when by $n - 1$, and why dividing a sample's sum of squares by $n$ comes out too small on average.
- Compare spreads with the coefficient of variation; get the direction of skew from the coefficient of skewness, and name a case where it misleads.
- Find quartiles from the positions $k(n+1)/4$, including when a position falls between two values; give the five point summary, interquartile range and quartile deviation; do the same by the median of each half.
- Draw a box plot, place the fences at 1.5 and 3 times the interquartile range, name the outliers and the whisker ends.
- Write the sample space of a random experiment; treat an event as a set of outcomes; find complement, union and intersection; say whether events are mutually exclusive, and whether they are exhaustive.
- Tell the classical, empirical and axiomatic definitions of probability apart; say what the law of large numbers promises and what it does not.
- Use the addition rule and the complement rule; find "only A", "exactly one", "neither" and "not both" for two events.
- Check whether a list of numbers can be probabilities.
- Test whether two events are independent; explain why two mutually exclusive events with chances above zero never are.
- Count with the product rule, permutations (order matters) and combinations (order does not), and turn counts into probabilities.

## If your class notes say something else

- The square root of the variance is taken to get back to the units of the data. Class said it makes the measure more accurate. See [Range, variance and standard deviation](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/).
- "A sample has less variability than a population" is true on average, as the slide says. One particular sample can spread more. Class called the statement not valid. See [Why a sample divides by n - 1, and two coefficients](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/02-dividing-by-n-minus-1-and-two-coefficients/).
- When a quartile position ends in .25, add a quarter of the gap to the lower neighbour; when it ends in .75, add three quarters. Class divided the gap by 4 both times. Its answers were right only because the two neighbours were equal. See [Quartiles, the five point summary and the interquartile range](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/03-quartiles-and-the-five-point-summary/).
- Whiskers stop at the furthest value inside the fences. Some slides draw them to the minimum and maximum. See [The box and whisker plot, fences and outliers](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/04-box-plots-and-outliers/).
- The eight values 11, 12, 13, 16, 16, 17, 17, 18 have fences 5.125 and 24.125. The slide prints 5 and 25, which belong to the nine values that include 21. See [The box and whisker plot, fences and outliers](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/04-box-plots-and-outliers/).
- In the latency example (12 response times, one of them 65) the upper fence is 42.25. A handwritten note has 42.5. See [The box and whisker plot, fences and outliers](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/04-box-plots-and-outliers/).
- A weighted coin still gives both results, so tossing it is a random experiment. Only a coin that cannot give one side, such as one with two heads, is not. Class used a coin so biased that it always lands heads. See [Random experiments, sample spaces and events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/).
- An event is a set of outcomes; one slide calls it an outcome. The complement of $A$ is the set of outcomes not in $A$; a handwritten note says "all events other than A". See [Random experiments, sample spaces and events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/).
- The classical and empirical definitions are two different methods: one counts equally likely outcomes, the other counts results of trials. Class called them the same. See [Three definitions of probability, and the addition rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/).
- The law of large numbers says the fraction of heads comes close to one half. It is seldom exactly one half. See [Three definitions of probability, and the addition rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/).
- Two dice, "neither 7 nor 11": the answer is 28/36 = 7/9. The long sum includes the sum 12, which class left out. See [Five probability problems, worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-probability-worked-examples/).
- Passing at least one exam: the chance of passing mathematics is 4/9. The given 5/9 is the chance of not passing, and class first used it as the chance of passing. See [Five probability problems, worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-probability-worked-examples/).
- Mutually exclusive events with chances above zero are always dependent. Class said the two ideas have no connection. The slide's comparison table has a misprint in the independent column (it says "mutually exclusive" there) and draws its mutually exclusive events overlapping. See [Independent events, and how they differ from mutually exclusive ones](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/).

## For the exam

The counts are from 13 past mid-semester papers of 30 marks each. The exam is closed book, and any calculator except a programmable one is allowed. Show your steps: they carry marks.

### Quartiles and outliers

In 6 of the 13, all six papers since January 2025, usually for 3 marks.

- You get 10 to 15 raw values. Give the five point summary, or the quartiles and the interquartile range, then often the outliers by the 1.5 rule.
- The mean and the standard deviation are often asked too. Use the sample one, dividing by $n - 1$.
- One key gives half a mark each for the sorted data, the quartiles, the interquartile range, the lower fence, the upper fence and the conclusion.
- The two latest papers add 2 marks for a comment in words: centre, spread, outlier, and what they mean for the situation.
- An older form gives a summary table and asks for three or four remarks. The coefficient of variation is one of them: the smallest is the most consistent.
- Two papers ask what the five numbers say about the shape. Find the side with the long tail yourself: one key calls a set right-skewed although its median (4.50) is above its mean (4.29) and its long side is the low one.
- None of the 13 asked for a box plot to be drawn.

Past keys use two quartile rules: the positions $k(n+1)/4$, and the median of each half. Write down which one you use, because the rule can change the answer. The December 2025 paper had 4, 7, 19, 20, 23, 25, 30, 30, 40, 56. By the median of each half the upper fence is 46.5 and 56 is an outlier. By the position rule the upper fence is 57.25 and it is not. That key shows both.

### Unions, complements and Venn regions

In 8 of the 13, three of the newest four among them, for 2 to 5 marks.

- Two events: "only A", "only B", "neither". See [Three definitions of probability, and the addition rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/).
- A table of set probabilities to fill in and check, in two papers. Both is the union minus the two "only" parts. Each event is its "only" part plus both. Give the symbol, the number and the reason.
- Three events: at least one, exactly two, exactly one, none. In four papers. The chance of $A$ and $B$ includes the cases where all three happen, so it is not "exactly two". These are in week 3: [Conditional probability with Venn regions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/04-conditional-probability-with-venn-regions/) and [Conditional probability explorer](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/05-conditional-probability-explorer/).

### Independent against mutually exclusive

In 5 of the 13, none of the newest four, for 3 or 4 marks.

- True or false with a reason, such as "mutually exclusive events are independent". In three papers. Give an example of each kind, such as odd and even on one die, and heads on each of two coins.
- The chance of both, one and neither of two independent events. If you multiply chances and the question does not say the events are independent, write that you assume it.

### Counting

In 1 of the 13, for 2 marks: the number of defective items in a draw without replacement. The combination is needed again for the [binomial distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/07-the-bernoulli-and-binomial-distributions/). See [Counting: permutations and combinations](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/09-counting-permutations-and-combinations/).

### Practise by hand

- The five point summary, fences and sample standard deviation of 10 to 15 unsorted values, with two sentences on what they say.
- $A$ or $B$ has chance 0.40, only $A$ 0.15, only $B$ 0.10. Find the chance of both, of $A$ and of $B$. (Answers: 0.15, 0.30, 0.25.)
- A short proof that mutually exclusive events with chances above zero are not independent.
- The chances of 0, 1, 2 and 3 defectives when 4 items are drawn from 10, of which 3 are defective. (Answers: 1/6, 1/2, 3/10, 1/30.)

All topics, ranked, with practice questions: [Statistical Methods: mid-sem revision](/library/ai-ml-course/semester-1/mid-sem-revision/03-statistical-methods/).
