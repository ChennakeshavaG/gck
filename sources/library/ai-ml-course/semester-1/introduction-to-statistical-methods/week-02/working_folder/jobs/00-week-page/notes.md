S = /library/ai-ml-course/semester-1/introduction-to-statistical-methods (write links in full)

## Around the week
- Week before: S/week-01/ : types of data; mean, median, mode; skew. It ended with two data sets whose mean, median and mode are equal but that differ, so spread has to be measured. This week starts there.
- Two halves that do not depend on each other. First half: finishing the description of a data set: spread (range, variance, standard deviation), two coefficients, quartiles, box plots, outliers. Second half: the start of probability: events, three definitions of probability, addition rule, independent events, counting.
- Inside each half the pages build on each other: read in order.
- Why it matters for machine learning: scaling a column uses the standard deviation; fences find outliers before training; a classifier often gives a probability for each class; most methods assume independent rows.
- Week after: S/week-03/ : conditional probability, more independent events, total probability. Bayes' theorem follows in week 4. Counting comes back in the binomial distribution.

## What the reader can do
- find range, variance and standard deviation of a small data set by hand; say why deviations are squared and why the square root is taken at the end
- say when to divide by N and when by n - 1, and why a sample's sum of squares over n comes out too small on average
- compare spreads with the coefficient of variation; get the direction of skew from the coefficient of skewness, and name a case where it misleads
- find quartiles from the positions k(n + 1)/4, also when a position falls between two values; give the five point summary, interquartile range, quartile deviation; do the same by the median of each half
- draw a box plot, place the fences at 1.5 and 3 times the interquartile range, name the outliers and the whisker ends
- write the sample space of a random experiment; treat an event as a set of outcomes; find complement, union, intersection; say if events are mutually exclusive, and if they are exhaustive
- tell the classical, empirical and axiomatic definitions apart; say what the law of large numbers promises and what it does not
- use the addition rule and the complement rule; find "only A", "exactly one", "neither" and "not both" for two events
- check if a list of numbers can be probabilities
- test if two events are independent; explain why two mutually exclusive events with chances above zero never are
- count with the product rule, permutations (order matters) and combinations (order does not), and turn counts into probabilities

## Class notes differ
- Square root of the variance: taken to get back to the units of the data. Class said it makes the measure more accurate. Post "Range, variance and standard deviation": S/week-02/01-range-variance-and-standard-deviation/
- "A sample has less variability than a population": true on average, as the slide says. One particular sample can spread more. Class called the statement not valid. Post "Why a sample divides by n - 1, and two coefficients": S/week-02/02-dividing-by-n-minus-1-and-two-coefficients/
- Quartile position ending in .25: add a quarter of the gap to the lower neighbour. Ending in .75: add three quarters. Class divided the gap by 4 both times; its answers were right only because the two neighbours were equal. Post "Quartiles, the five point summary and the interquartile range": S/week-02/03-quartiles-and-the-five-point-summary/
- Whiskers stop at the furthest value inside the fences. Some slides draw them to the minimum and maximum. Post "The box and whisker plot, fences and outliers": S/week-02/04-box-plots-and-outliers/
- The eight values 11, 12, 13, 16, 16, 17, 17, 18 have fences 5.125 and 24.125. The slide prints 5 and 25, which belong to the nine values that include 21. Same post, "The box and whisker plot, fences and outliers".
- Latency example (12 response times, one of them 65): the upper fence is 42.25; a handwritten note has 42.5. Same post, "The box and whisker plot, fences and outliers".
- A weighted coin still gives both results, so tossing it is a random experiment. Only a coin that cannot give one side, such as one with two heads, is not. Class used a coin so biased that it always lands heads as the example. Post "Random experiments, sample spaces and events": S/week-02/05-experiments-sample-spaces-and-events/
- An event is a set of outcomes; one slide calls it an outcome. The complement of A is the set of outcomes not in A; a handwritten note says "all events other than A". Same post, "Random experiments, sample spaces and events".
- Classical and empirical definitions are two different methods: one counts equally likely outcomes, the other counts results of trials. Class called them the same. Post "Three definitions of probability, and the addition rule": S/week-02/06-three-definitions-of-probability/
- Law of large numbers: the fraction of heads comes close to one half; it is seldom exactly one half. Same post, "Three definitions of probability, and the addition rule".
- Two dice, "neither 7 nor 11": 28/36 = 7/9. The long sum includes the sum 12, which class left out. Post "Five probability problems, worked": S/week-02/07-probability-worked-examples/
- Passing at least one exam: the chance of passing mathematics is 4/9. The given 5/9 is the chance of not passing. Class first used 5/9. Same post, "Five probability problems, worked".
- Mutually exclusive events with chances above zero are always dependent. Class said the two ideas have no connection. The slide's comparison table has a misprint in the independent column (it says "mutually exclusive" there) and draws its mutually exclusive events overlapping. Post "Independent events, and how they differ from mutually exclusive ones": S/week-02/08-independent-and-dependent-events/

## Exam
- Counts are from 13 past mid-sem papers, 30 marks each. The mid-sem is closed book. Any calculator except a programmable one is allowed. Show the steps: they carry marks.
- Quartiles and outliers: in 6 of the 13, all six papers since January 2025, usually 3 marks. Form: 10 to 15 raw values; give the five point summary or the quartiles and interquartile range, then outliers by the 1.5 rule. Often the mean and the standard deviation are asked too; use the sample one, dividing by n - 1. One key gives half a mark each for: sorted data, quartiles, interquartile range, lower fence, upper fence, conclusion. None of the 13 asked to draw a box plot.
- Two quartile rules are in use, and past keys use both: positions k(n + 1)/4, and the median of each half. Write which one you use. The rule can change the answer: for 4, 7, 19, 20, 23, 25, 30, 30, 40, 56 (December 2025 paper) the median of each half makes 56 an outlier (upper fence 46.5) and the position rule does not (upper fence 57.25). That key shows both.
- Two marks more in the two latest papers for a comment in words: centre, spread, outlier, what they mean for the situation. An older form gives a summary table and asks for three or four remarks; the coefficient of variation is one of them: the smallest is the most consistent.
- Unions, complements, Venn regions: in 8 of the 13, three of the newest four, 2 to 5 marks. Forms: "only A", "only B", "neither" for two events; a table of set probabilities to fill in and check; three events (at least one, exactly two, exactly one, none). Two events are in "Three definitions of probability, and the addition rule". Three events are in week 3: S/week-03/04-conditional-probability-with-venn-regions/ ("Conditional probability with Venn regions") and S/week-03/05-conditional-probability-explorer/ ("Conditional probability explorer").
- Independent against mutually exclusive: in 5 of the 13, none of the newest four, 3 or 4 marks. Forms: true or false with a reason, such as "mutually exclusive events are independent"; both, one and neither of two independent events. If a question multiplies chances without saying the events are independent, write that you assume it.
- Counting: in 1 of the 13, for 2 marks: the number of defective items in a draw without replacement. The combination is needed again for the binomial distribution. Post "Counting: permutations and combinations": S/week-02/09-counting-permutations-and-combinations/
- Practise by hand: five point summary, fences and sample standard deviation of 10 to 15 unsorted values, with two sentences on what they say; the table: A or B 0.40, only A 0.15, only B 0.10, find both, A and B (answers 0.15, 0.30, 0.25); a one-line proof that mutually exclusive events with chances above zero are not independent; the chance of 0, 1, 2, 3 defectives when 4 items are drawn from 10 with 3 defective.
- Ranking of all topics, with practice questions: "Statistical Methods: mid-sem revision", /library/ai-ml-course/semester-1/mid-sem-revision/03-statistical-methods/
