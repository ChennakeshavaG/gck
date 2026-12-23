---
title: "Week 2"
description: "How far a data set spreads from its centre, how quartiles, box plots and fences find outliers, and the first steps in probability: events, the three definitions, the addition rule and independence."
---

These notes assume you have read [week 1](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/): the mean, the median, the mode and the shape of a data set. Read the pages in order. The week holds lecture 2, taught on 31 October. It has two halves that do not depend on each other: pages 1 to 3 finish the description of data, and pages 4 to 7 begin probability.

By the end of the week you should be able to:

- find the range, the variance and the standard deviation of a small data set by hand, and say why the deviations are squared and why the square root is taken at the end
- say when to divide by $N$ and when by $n - 1$, and what goes wrong if a sample is treated as a population
- find the quartiles from their positions $\frac{k(n+1)}{4}$, including a position that falls between two values, and give the five point summary, the interquartile range and the quartile deviation
- draw a box and whisker plot from the five numbers, place the fences at 1.5 and 3 times the interquartile range, and say which values are outliers
- write the sample space of a random experiment, treat an event as a set of outcomes, and find a complement, a union and an intersection
- tell the classical, the empirical and the axiomatic definitions of probability apart, and say what the law of large numbers promises
- use the addition rule and the complement rule on a worked problem, and check whether a list of numbers can be probabilities
- test whether two events are independent, and explain why two mutually exclusive events with chances above zero are not

Six pages have demos:

- [Range, variance and standard deviation](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/): move the far value and watch the three measures respond.
- [Quartiles and the five point summary](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/03-quartiles-and-the-five-point-summary/): change how many values there are and watch the three positions move.
- [The box and whisker plot](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/04-box-plots-and-outliers/): push the largest value out until it crosses a fence.
- [Random experiments, sample spaces and events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/): tap the faces of a die to build two events.
- [Three definitions of probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/): toss a coin more and more times and watch the fraction of heads settle.
- [Independent events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/): choose two events on a die and see whether they are independent.

**Next:** independent events continue in week 3, then conditional probability and Bayes theorem.

## To check

Every page of this week is a draft until it is approved. The voice was approved on week 1's [Symmetric and skewed data](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/).

The lecturer shared no slides, so the slides were read off the recording, with the red ink written on them typed out.

Where the pages differ from what was said in class, on purpose:

- [Range, variance and standard deviation](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/): the square root is taken to get back to the units of the data. Class said it makes the measure more accurate. The check "a sample has less variability than a population" is given as true on average, as the slide has it; class called it not valid.
- [Quartiles](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/03-quartiles-and-the-five-point-summary/): at a position ending in .25 a quarter of the gap is added, and at .75 three quarters. Class divided the gap by 4 both times; the answers agreed only because the two neighbours were equal.
- [The box and whisker plot](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/04-box-plots-and-outliers/): a whisker stops at the furthest value inside the fences, as in the Machine Learning notes. The slide draws the whiskers to the minimum and maximum. The eight values of the outlier example have fences 5.125 and 24.125; the slide prints 5 and 25, which belong to the nine values of the slide before. A lower fence cannot lie above the first quartile, so the example of a fence at 59 for the noise data is replaced.
- [Random experiments](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/): a coin with two heads stands in for "a coin biased so that it always lands heads". A weighted coin still gives both results, so it is still a random experiment.
- [Three definitions of probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/): the classical and the empirical definitions are different methods. Class called them one and the same. The fraction of heads tends to one half; it is seldom exactly one half.
- [Five probability problems](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-probability-worked-examples/): the long sum for "neither 7 nor 11" includes a sum of 12, which the working in class left out. The chance of passing mathematics is $\frac{4}{9}$; $\frac{5}{9}$ was used at first in class.
- [Independent events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/): mutually exclusive events with chances above zero are never independent. Class said the two ideas have no connection. The slide's comparison table has a misprint in its independent column and draws its mutually exclusive events overlapping; both are put right.

Added beyond the class, to confirm you want them:

- why $n - 1$, shown on every pair of values drawn from a population of three (page 01)
- the same quartiles under two other rules, the one in the Machine Learning notes and NumPy's default (page 02)
- the second and fifth practice problems, worked under Answers (page 03)
- the Java view of a set and its operations (page 04)
- a loaded die, where counting faces gives the wrong probability (page 05)
- one pair of independent events, since every example in class came out dependent (page 07)

One answer is the writer's own reading, because class put the explanation off: why counting a word in a text is a random experiment (page 04). Say if it reads wrong to you.

Two questions cannot be made out in the recording, at 0:14:09 and 1:00:59, and are in no page.

Every demo needs to be tried with a finger on a phone.

## Course notes

- This subject and Mathematical Foundations teach the calculations by hand. In practice a library does them; the aim is to know what the library computes.
- Calculators in the exams: probably non-programmable ones only. The recording is unclear, so check.
- Two practice problems were shown and left to try: the fat in 20 chicken sandwiches, and waiting times at two bank branches. Both are worked on [the box and whisker plot](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/04-box-plots-and-outliers/).
- Set for the next class: find two events that are independent and mutually exclusive, and two that are independent and not mutually exclusive. The answers are on [Independent events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/).
- Still to come: the unbiased estimate in full, examples of the word-count kind, and independent events in more depth in the next class.
