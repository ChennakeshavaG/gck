S = /library/ai-ml-course/semester-1/introduction-to-statistical-methods (write links in full)

## Around the week
- Week before: S/week-04/ : Bayes' theorem, the names prior, likelihood, posterior and evidence, and conditional independence. The first half of this week needs all of it.
- The week has two halves.
- First half, posts 1 to 4: the Naive Bayes classifier. It is last week's theorem, with the class as the hypothesis and the features as the evidence, plus last week's assumption. First why the assumption is made (without it there are far too many probabilities to learn), then the classifier worked by counting, then what to do about a count of zero, then sorting sentences.
- Second half, posts 5 and 6: random variables, which turn outcomes into numbers, then their distributions and the expected value. This half does not need the first.
- Why random variables now: a mean, a spread or a bar chart needs numbers, and outcomes such as heads or a pair of dice are often not numbers. Features and the class were random variables all along.
- Week after: S/week-06/ : rules for the expected value, variance, continuous variables, two variables at once, and the binomial.
- Read in order.

## What the reader can do
- define the Naive Bayes classifier and say what is naive about it
- count the probabilities to learn for n yes-or-no features and a yes-or-no class: 2(2^n - 1) + 1 without the assumption, 2n + 1 with it, and say where each part comes from
- say why the assumption matters (the full table has far more cells than there is data) and what it costs (features that go together are counted more than once, so the probabilities are often too confident)
- train the classifier by counting labelled rows, for one word per email or for a table with several features
- classify a new row with the MAP (maximum a posteriori) rule, and say why the denominator can be left out when only the class is wanted
- say why arg max gives a class and not a number
- say why one count of 0 makes a whole product 0, and fix it with Laplace smoothing, with the right number added to the denominator
- tell a zero count, which is a recorded value, from a missing value
- classify a sentence with the smoothed formula, with N_ic, N_c and T counted correctly
- show with a small case that smoothing can change which class wins
- say why programs add logarithms in place of multiplying probabilities
- define a random variable as a function that gives each outcome one number; tell X from x; read X = x as an event
- tell discrete from continuous, and a random variable from its distribution
- check whether a formula or table is a valid probability function, and find a missing probability or an unknown constant
- find the expected value, and say why it is usually not the plain average of the values

## Class notes differ
Each: what is right, what class or the slides said, the post.

Post "Why Naive Bayes assumes conditional independence": S/week-05/01-why-naive-bayes-assumes-conditional-independence/
- The prior adds one number to the count, P(Y = 1), because P(Y = 0) is 1 minus it. "Y can take two values, so count it" sounded like two.
- The last factor of the product is P(X_n | Y). The handwriting on the slide has P(X_n | X).

Post "The Naive Bayes classifier": S/week-05/02-the-naive-bayes-classifier/
- Dear Friend: the posteriors are 0.892 and 0.108. The slide has 0.891 and 0.109, because it rounds before dividing.
- Two species of animal: in S1 the share of tall is 1/4 and of short 3/4. The slide's table has them the other way round. Its final working uses the right 1/4.

Post "A zero count, and Laplace smoothing": S/week-05/03-a-zero-count-and-laplace-smoothing/
- Lunch and four Moneys, before smoothing: the classifier does decide. It says normal, with posterior 1, because the denominator is small but not 0. Class said that the total probability becomes 0, and the slide says that it cannot classify. It fails to decide only when every class scores 0 (or on an exact tie).
- Priors: usually the share of the training emails, 17/24 and 7/24, not smoothed. Class took them from the smoothed table, 21/32 and 11/32. The message is spam both ways.

Post "Naive Bayes for text": S/week-05/04-naive-bayes-for-text/
- Smoothing can change which class wins. Class said it is proved that it never does.
- T counts the different words of all the training sentences, both classes together. Class first said "in that category", then corrected it.
- The prior of Sports is 3/5, the share of sentences, as on the slide. Class agreed to 11/20, the share of words. Both give Sports.
- The Sports score is 0.0000276. Class said 0.000276.
- Choosing the largest score is a decision rule, the MAP rule. Class called it an activation function, which belongs inside a neural network.

Post "Random variables": S/week-05/05-random-variables/
- n dice have 6^n outcomes. "2 to the power n" was said; that is for coins.
- Discrete means that the values can be listed. They need not be whole numbers: marks in halves are discrete.
- For a continuous variable, one exact value has probability 0. Class used the probability of one exact height as an example.

Post "Discrete probability distributions, and the expected value": S/week-05/06-probability-distributions-and-expected-value/
- The expected value equals the plain average of the values only in special cases, such as equally likely values. Class said that expectation, mean and average are all the same.
- f(x) = P(X = x) is the probability function, or probability mass function (pmf). The slide's handwriting calls it the probability distribution function; most books keep "distribution function" for P(X <= x).

## Exam
Make a `###` part for each kind, with short lists.
- Counts are from 13 past mid-semester papers of 30 marks. Closed book.

### Naive Bayes
- In 4 of the 13, two of the newest four. 5 marks in three papers, 8 in one. It first appeared in July 2024, and 4 of the 8 papers since then ask it.
- The kind asked 3 times: a few short messages with their class, for example spam or not. Classify a new message with Laplace smoothing.
- Steps, all to be shown: the priors; the vocabulary size V (the posts write T); the words in each class; (count + 1) / (words in the class + V) for each word of the new message; multiply with the prior; compare; name the class.
- Slips that cost marks: counting repeats in V (each different word counts once); leaving repeats out of the words in the class (there every repeat counts); leaving V out of the denominator; leaving the prior out.
- The kind asked once, for 8 marks: a table of 8 rows with 3 features, where one count is 0. The key gives 2 for setting up Bayes' theorem, 2 for the counts, 1 for the priors, 3 for the zero and the conclusion.
- That key treats the three features together and concludes that it cannot decide. With the naive assumption, one class scores 0 and the other does not, so there is a winner. Write the assumption down, then show the smoothed version too.
- For a table of features, smoothing adds 1 to the count and the number of values which that feature can take to the denominator.
- When to smooth, as class said: when the question asks for it, or when a zero count would wipe out a product.
- The raw rows are given, not the counts, so count first.
- If only the class is asked, leave the denominator out. If a probability is asked, divide each score by the sum of the scores.
- "Use Naive Bayes" with one feature is Bayes from a table of counts: S/week-04/04-bayes-from-a-table-of-counts/

### One discrete random variable
- In 6 of the 13, two of the newest four, usually 3 to 5 marks.
- Find the constant k: 4 papers. Set the total to 1. Once the table had k^2 terms, so a quadratic: keep the root that makes no probability negative.
- Mean and variance: 4 papers. The variance is week 6: S/week-06/01-expectation-rules-and-variance/ . One paper also asked what the mean says: it is the long-run average.
- Probabilities of ranges: 4 papers. Look at < and <= : they decide which values count.
- Is it valid: 1 paper. The values of X may be negative. A probability may not.
- A pmf built by counting, for defective items drawn without replacement: 1 paper, 2 marks. Counting is in S/week-02/09-counting-permutations-and-combinations/
- To show that a function is valid, put in each value, check that none is below 0, check that they add to 1. Class also checks that none is above 1; that follows from the other two, and writing it does no harm.
- (A paper can have more than one of these.)

### Practise by hand
A numbered list, then one set of answers in a quote block that starts with **Answers.** Put the tables outside the list items. Keep all the working given.
1. Four training messages, as a table. Offer: "book flight now", "cheap flight offer", "cheap hotel". Update: "flight delayed today". Classify "cheap flight today" with Laplace smoothing, and give the posterior of the winner.
   Answer: priors 3/4 and 1/4. V = 8 (book, flight, now, cheap, offer, hotel, delayed, today). Offer has 8 words, Update has 3, so the denominators are 16 and 11. Offer: 3/4 x 3/16 x 3/16 x 1/16 = 0.00165. Update: 1/4 x 1/11 x 2/11 x 2/11 = 0.000751. Offer wins, with posterior 0.687.
2. Eight support tickets, as a table with columns: Priority, channel, repeat (one column, values joined by commas) and Escalated.
   high, phone, yes: yes. high, web, yes: yes. high, phone, no: yes. low, phone, yes: yes. low, web, no: no. low, web, yes: no. high, web, no: no. low, web, no: no.
   A new ticket has high priority, came by phone, and is not a repeat. Classify it without smoothing, then with it. What is wrong with the first answer?
   Answer: priors 1/2 each. Without: escalated 1/2 x 3/4 x 3/4 x 1/4 = 9/128 = 0.070; not escalated 1/2 x 1/4 x 0/4 x 3/4 = 0. Escalated, with posterior 1: certainty that comes from 4 rows, none of them by phone. With smoothing each feature has 2 values, so the denominators are 6: escalated 1/2 x 4/6 x 4/6 x 2/6 = 2/27 = 0.0741; not escalated 1/2 x 2/6 x 1/6 x 4/6 = 1/54 = 0.0185. Escalated, with posterior 0.8.
3. A table: x = 0, 1, 2, 3 with f(x) = k, 3k, 2k^2, 10k^2. Find k, then P(0 < X < 3), P(X <= 1) and E(X). After week 6, find the variance too.
   Answer: 12k^2 + 4k - 1 = 0, which is (6k - 1)(2k + 1) = 0, so k = 1/6; k = -1/2 would make probabilities negative. The probabilities are 6/36, 18/36, 2/36, 10/36. P(0 < X < 3) = 20/36 = 5/9. P(X <= 1) = 24/36 = 2/3. E(X) = (18 + 4 + 30)/36 = 52/36 = 13/9 = 1.44. E(X^2) = (18 + 8 + 90)/36 = 29/9, so the variance is 29/9 - 169/81 = 92/81 = 1.14.
- All topics, ranked, with a worked question each: "Statistical Methods: mid-sem revision", /library/ai-ml-course/semester-1/mid-sem-revision/03-statistical-methods/
- A full paper to try: "Statistical Methods: practice paper for the mid-sem", /library/ai-ml-course/semester-1/mid-sem-revision/07-statistical-methods-practice-paper/
