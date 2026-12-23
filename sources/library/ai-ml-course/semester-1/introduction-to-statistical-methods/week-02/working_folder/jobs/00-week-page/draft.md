---
title: "Week 2"
description: "Spread, quartiles and outliers; then events, probability and counting."
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
---

[Week 1](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/) ended with two data sets whose mean, median and mode are identical but that look nothing alike. Something else is needed: a measure of spread. This week starts there, with range, variance and standard deviation, then quartiles, box plots and outliers. The second half is a fresh start. It opens with random experiments and events, works through three definitions of probability and the addition rule, and closes with independent events and counting.

The two halves do not depend on each other, but inside each half the pages build on the previous one, so read them in order. Everything here feeds forward: scaling a column before training uses the standard deviation; fences find outliers before the data reaches a model; a classifier often returns a probability for each class; and most methods assume the rows are independent. [Week 3](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/) picks up with conditional probability and more on independence. Bayes' theorem follows in week 4, and counting comes back in the binomial distribution.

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

- The square root of the variance is taken to get back to the units of the data, not to make the measure more accurate. [Range, variance and standard deviation](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/)
- "A sample has less variability than a population" is true on average, as the slide says, but one particular sample can spread more. [Why a sample divides by n - 1, and two coefficients](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/02-dividing-by-n-minus-1-and-two-coefficients/)
- When a quartile position ends in .25, add a quarter of the gap to the lower neighbour; when it ends in .75, add three quarters. Dividing the gap by 4 both times only gave the right answer because the two neighbours were equal. [Quartiles, the five point summary and the interquartile range](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/03-quartiles-and-the-five-point-summary/)
- Whiskers stop at the furthest value inside the fences, not at the minimum and maximum. [The box and whisker plot, fences and outliers](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/04-box-plots-and-outliers/)
- The eight values 11, 12, 13, 16, 16, 17, 17, 18 have fences 5.125 and 24.125. The slide prints 5 and 25, which belong to the nine values that include 21. [The box and whisker plot, fences and outliers](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/04-box-plots-and-outliers/)
- In the latency example (12 response times, one of them 65) the upper fence is 42.25; a handwritten note has 42.5. [The box and whisker plot, fences and outliers](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/04-box-plots-and-outliers/)
- A weighted coin still gives both results, so tossing it is a random experiment. Only a coin that cannot give one side (such as one with two heads) is not. [Random experiments, sample spaces and events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/)
- An event is a set of outcomes, not a single outcome. The complement of A is the set of outcomes not in A, not "all events other than A". [Random experiments, sample spaces and events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/)
- The classical and empirical definitions are two different methods: one counts equally likely outcomes, the other counts results of trials. [Three definitions of probability, and the addition rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/)
- The law of large numbers says the fraction of heads comes close to one half; it is seldom exactly one half. [Three definitions of probability, and the addition rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/)
- Two dice, "neither 7 nor 11": the answer is 28/36 = 7/9. The long sum must include the sum 12, which was left out in class. [Five probability problems, worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-probability-worked-examples/)
- Passing at least one exam: the chance of passing mathematics is 4/9. The given 5/9 is the chance of not passing. [Five probability problems, worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-probability-worked-examples/)
- Mutually exclusive events with chances above zero are always dependent. The slide's comparison table has a misprint in the independent column (it says "mutually exclusive" there) and draws its mutually exclusive events overlapping. [Independent events, and how they differ from mutually exclusive ones](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/)

## For the exam

Counts below are from 13 past mid-sem papers, 30 marks each. The mid-sem is closed book. Any calculator except a programmable one is allowed. Show every step: they carry marks.

**Quartiles and outliers** (6 of 13, all six papers since January 2025, usually 3 marks). You are given 10 to 15 raw values and asked for the five point summary or the quartiles and interquartile range, then outliers by the 1.5 rule. The mean and sample standard deviation (dividing by $n - 1$) are often asked too. One key gives half a mark each for: sorted data, quartiles, interquartile range, lower fence, upper fence, conclusion. None of the 13 asked to draw a box plot. Two quartile rules are in use and past keys use both: positions $k(n+1)/4$, and the median of each half. Write which one you use. The rule can change the answer: for 4, 7, 19, 20, 23, 25, 30, 30, 40, 56 (December 2025 paper) the median of each half makes 56 an outlier (upper fence 46.5) and the position rule does not (upper fence 57.25). That key shows both. Two marks more in the two latest papers for a comment in words: centre, spread, outlier, and what they mean for the situation. An older form gives a summary table and asks for three or four remarks; the coefficient of variation is one of them (the smallest is the most consistent).

**Unions, complements, Venn regions** (8 of 13, three of the newest four, 2 to 5 marks). Forms: "only A", "only B", "neither" for two events; a table of set probabilities to fill in and check; three events (at least one, exactly two, exactly one, none). Two-event problems are covered in [Three definitions of probability, and the addition rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/). Three-event problems are in week 3: [Conditional probability with Venn regions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/04-conditional-probability-with-venn-regions/) and [Conditional probability explorer](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/05-conditional-probability-explorer/).

**Independent against mutually exclusive** (5 of 13, none of the newest four, 3 or 4 marks). Forms: true or false with a reason (such as "mutually exclusive events are independent"); both, one and neither of two independent events. If a question multiplies chances without saying the events are independent, write that you assume it.

**Counting** (1 of 13, 2 marks): the number of defective items in a draw without replacement. The combination is needed again for the binomial distribution. See [Counting: permutations and combinations](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/09-counting-permutations-and-combinations/).

**Practise by hand:** five point summary, fences and sample standard deviation of 10 to 15 unsorted values, with two sentences on what they say. The table: $P(A \cup B) = 0.40$, only A is 0.15, only B is 0.10; find both, $P(A)$ and $P(B)$ (answers: 0.15, 0.30, 0.25). A one-line proof that mutually exclusive events with chances above zero are not independent. The chance of 0, 1, 2, 3 defectives when 4 items are drawn from 10 with 3 defective.

A ranking of all topics with practice questions is in [Statistical Methods: mid-sem revision](/library/ai-ml-course/semester-1/mid-sem-revision/03-statistical-methods/).
