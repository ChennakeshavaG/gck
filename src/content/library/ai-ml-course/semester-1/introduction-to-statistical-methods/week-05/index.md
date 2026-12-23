---
title: "Week 5"
description: "The Naive Bayes classifier: why it assumes the features conditionally independent, how it learns by counting and picks a class, how Laplace smoothing deals with a count of zero, and how it sorts text. Then random variables, their distributions and the expected value."
---

These notes assume you have read [week 4](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/): Bayes' theorem, the names prior, likelihood, posterior and evidence, and conditional independence. Read the pages in order. The week holds lecture 5, taught on 28 November. Pages 1 to 4 finish the Naive Bayes classifier. Pages 5 and 6 begin random variables, and do not depend on pages 1 to 4.

By the end of the week you should be able to:

- define the Naive Bayes classifier as Bayes' theorem with the class as the hypothesis and the features as the evidence, the features taken as conditionally independent given the class, and say why it is called naive
- count the probabilities a classifier with $n$ yes-or-no features and a yes-or-no class must learn, $2(2^n - 1) + 1$ without the assumption and $2n + 1$ with it, and say why one is taken off each table and why the prior adds only one
- explain why the assumption matters more for learning than for speed, since the full table has far more cells than there is data, and what it costs: a feature that copies another is counted twice, so the printed probabilities are too confident
- train the classifier by counting labelled examples into a frequency table, read each likelihood and prior off it, and classify a new example with the maximum a posteriori (MAP) rule
- say why $\arg\max$ returns a class and not a number, and why the shared denominator can be left out when only the class is wanted
- explain why one count of 0 makes a whole product 0, fix it with Laplace smoothing by adding 1 to every cell, and say why each column total grows by the number of different words
- tell a zero count, a value recorded as 0, from a missing value, which imputation fills
- classify a sentence by counting $N_{ic}$, $N_c$ and the vocabulary size $T$ and using the smoothed formula, say which prior is usual, and show with a small case that smoothing can change which class wins
- say why real text classifiers add logarithms in place of multiplying probabilities
- define a random variable as a function that gives each outcome one number, tell $X$ from $x$, and read $X = x$ as the event made of every outcome that gets the number $x$
- tell a discrete random variable from a continuous one, and a random variable from its probability distribution
- check whether a function is a valid probability function with its two conditions, and give the discrete uniform distribution
- find the expected value as each value times its probability, added, and say why it equals the plain average of the values only in special cases, such as values that are equally likely

Three pages have demos:

- [A zero count, and Laplace smoothing](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/03-a-zero-count-and-laplace-smoothing/): set how many times each of the four words appears and the number added to every count, and watch the two posteriors. With one Lunch and nothing added, no number of Moneys makes the message spam.
- [Random variables: a number for every outcome](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/): choose a rule, such as the sum or the number of sixes, and see the number it gives each of the 36 outcomes of two dice and the distribution that follows.
- [Discrete probability distributions, and the expected value](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/): drag a bar of the driving test or the die and watch the expected value, the point where the bars balance, move.

**Next:** [week 6](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/) continues random variables, with the rules for the expected value, and the variance.

## To check

Every page of this week is a draft until it is approved. The voice was approved on week 1's [Symmetric and skewed data](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/).

The lecturer shared no slides, so the slides were read off the recording, with the red ink written on them typed out.

Where the pages differ from what was said in class, on purpose:

- [Why Naive Bayes assumes conditional independence: counting the parameters](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/01-why-naive-bayes-assumes-conditional-independence/): Bayes' theorem is stated with one list of events, $E_1$ to $E_n$, and with the conditions $P(E_i) > 0$ and $P(A) > 0$; class named the events up to $E_k$ and summed to $n$. The prior adds one number, $P(Y = 1)$, as the slide's ink says; "$Y$ can take two values, so count it" sounded like two. The ink's last factor $P(X_n \mid X)$ is written $P(X_n \mid Y)$. $2^n$ is the number of combinations, before one is taken off. Class gave computing time as the reason for the assumption; the page agrees and adds the larger reason, that the probabilities can be learned at all.
- [The Naive Bayes classifier, worked on a spam filter](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/): the posteriors are 0.892 and 0.108, exactly $\frac{140}{157}$ and $\frac{17}{157}$; the slide's 0.891 and 0.109 come from rounding before dividing, and the page says so. The worked example gives a factor only to the words the email holds, as in class. Page 01's count is for yes-or-no features, which would also give a factor to each absent word; the page says that with those factors the email is still normal, with posterior 0.937 in place of 0.892. The slide writes "/" for "given" and spells the name "Navie"; the page writes $\mid$ and "Naive".
- [A zero count, and Laplace smoothing](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/03-a-zero-count-and-laplace-smoothing/): the slide's question has three Moneys, while the lecturer and the later slides use four. The page works four, and works three as the first question of Test yourself: the class is the same. Before smoothing the classifier does decide, normal with posterior 1, because the denominator is $1.50 \times 10^{-6}$ and not 0; class said the total probability becomes 0, and the slide's ink says it cannot classify. The fault is that one zero outvotes four Moneys. The page takes the priors from the smoothed table, $\frac{21}{32}$ and $\frac{11}{32}$, as the slide does, and gives the more common priors from the emails, $\frac{17}{24}$ and $\frac{7}{24}$, beside them: spam both ways. Class said the new values must be used; the page calls it a choice. The denominator is $0.00001 + 0.00133$, read in class as "0.001 plus 0.00133". The condition is Lunch and four Moneys, $L, M^4$, where the ink writes $L, M$. Smoothing is needed when a word of the message has a count of 0, which narrows "it has to be used" whenever the table holds a zero.
- [Naive Bayes for text: is a sentence about sports?](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/04-naive-bayes-for-text/): smoothing can change which class wins. Class said it is proved that adding 1 never changes the decision; the page gives a small case where it does. $T$ counts the different words of the whole training set, all classes together, as class settled after first saying "in that category". $2.76 \times 10^{-5}$ is $0.0000276$; "0.000276" was said. The prior is $\frac{3}{5}$, the share of sentences, as on the slide; the class's $\frac{11}{20}$, the share of words, is worked beside it, and both give Sports. The rule that picks the class is the $\arg\max$, the MAP rule; class called it an activation function, which belongs to neural networks. The slide titled "Apply Laplace smoothing" shows the table before smoothing. Text classifiers usually smooth every count, zero or not; class said this and also that smoothing is used only when a zero appears.
- [Random variables: a number for every outcome](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/): $n$ dice have $6^n$ outcomes; "2 to the power $n$" was said, which is for coins. A discrete random variable takes a countable number of values, values that can be listed, as the slide says; class described them as whole numbers. One exact height has probability 0, and probabilities belong to intervals; class used the probability of one exact height as an example. The two dice pairs are numbered as on the later slide; the ink and the spoken order numbered them differently, which changes only the labels.
- [Discrete probability distributions, and the expected value](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/): the expected value equals the plain average of the values only in special cases, such as equally likely values; class said expectation, mean and average are all the same thing. $f(x)$ is the probability function, or probability mass function; the slide's ink calls it the probability distribution function, a name most books keep for $P(X \le x)$. The ink's upper limit, $f(x) \le 1$, follows from the two conditions and is not a third.

Added beyond the class, to confirm you want them:

- the check $2(2^n - 1) + 1 = 2^{n+1} - 1$, the small cases of one and two features, and the counts for 10 and 30 features (page 01)
- the larger gain, that with the assumption every email helps fill every number, and the cost, a feature counted twice taking the posterior from 0.80 to 0.94 (page 01)
- $\arg\max$ explained as the key of a map's largest entry, the exact fractions, the `GROUP BY` that builds the frequency table, and why the product can score an email no training email matches (page 02)
- the line that email counts and word counts agree only because each email is one word, and the 0.937 for yes-or-no features (page 02)
- the "Dear Money" question, and the play-tennis example worked under Answers (posterior about 0.82), with the line that today's weather is a combination none of the 14 days had (page 02)
- the exact posteriors 0.0076 and 0.9924, the check with three Moneys, the deny-overrides comparison from access control, why each column total grows by the number of words, the general constant $\alpha$, "Dear Friend" scored from the smoothed table (0.857), and a zero count set against a missing value (page 03)
- why $+T$ is in the denominator, the posterior 0.83, leaving out words no training sentence holds, the case where smoothing changes the winner, underflow with a short Java method that adds logarithms, the movie reviews example worked under Answers, and a short answer to the question on Naive Bayes and today's AI agents, which class left unanswered (page 04)
- the sum, the larger face and the number of sixes as random variables on two dice, with the demo and its table; that the features of page 01 were random variables; a random variable as a Java method whose input is the random part (page 05)
- the values 3.5 and $\frac{5}{3}$, the expected value set against the plain average with twelve made-up students, the link from the two conditions to the axioms, the Bernoulli distribution, the 36 numbered pairs as a uniform distribution, the testing sense of "expected value", and the standard families compared to choosing a Java collection (page 06)

Things a writer or checker was unsure of:

- The play-tennis table on page 02 follows the well known data set with sunny and rainy swapped. Day 13 is hidden on the slide and is taken from that data set: overcast, hot, normal humidity, calm, played. Week 4's grid of 36 combinations reads it the same way, and the practice answer depends on it. Week 4's first figure on that page lists the 14 outlooks in a different order from the days here; the counts agree.
- The 24 training emails are read as 24 emails of one word each. If the slide meant 24 words from fewer emails, pages 01 and 02 say more than the data shows about which emails hold both words.
- Normal is drawn in the accent colour and spam in grey on pages 02 and 03, with triangles for normal and squares for spam. Page 04 gives Sports the square, as the class paired with spam, but colours it with the accent, because it wins. Say whether the marks should follow the class or the winner.
- Page 04 reads the class's answer of 4 for $N_c$ as counting the words of the new sentence. That is a likely reading of the slip; the recording does not say.
- Page 01's two reminders of week 4, Bayes' theorem and conditional independence, run longer than the few lines the map asked for.
- The solution slide of an example with two species described by colour, height, legs and smell was on screen for 6 seconds, and its question was never shown. Page 04 names it in one sentence and works nothing from it.
- Pages 02, 04 and 05 run a little long: about 2,870, 2,620 and 2,800 words, against the 2,000 to 2,500 aimed for.
- Where this week links to week 3 (conditional probability, the multiplication rule, the law of total probability), the links were first made from week 3's topic map, as its pages were not yet written. Each has since been checked against week 3's finished pages, and they agree.
- Two questions are in no page. One, asked while the parameter count was on screen, was not taken up in class; page 01 derives the count in full. The other was announced and never asked.

The demo on page 03 reads the site's colour tokens each time it draws, so it follows the theme, light or dark. No other demo on the site does this yet: the demos on pages 05 and 06 use their own colours on a dark canvas. Look at page 03's demo in both themes.

Every demo needs to be tried with a finger on a phone. On page 06 the touch code was read but not run.

## Course notes

- The first seconds of the recording, before the recap, hold nothing taught. For about a minute and a half later on, only the meeting window was on screen; the talk in that stretch is in pages 01, 02 and 04.
- Remarks about the exam: the raw table of examples is given, not the frequency table, so count it yourself; use Laplace smoothing when the question asks for it or when a zero would wipe out a product; the question will say whether to smooth; when a question asks only which class wins, the denominator need not be worked out; a probability function will be given to check.
- With about 20 minutes left, the Session 5 deck was opened. There is a reserve class. The 8th class is the last before the mid-semester exam, and the lecturer will try to finish the material by then. The recording is partly unclear here, so check.
- Past papers have questions on permutations and combinations. They are worked in [Counting: permutations and combinations](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/09-counting-permutations-and-combinations/).
- The Session 5 deck is not uploaded yet; the lecturer will upload it.
- A request to go over the parameter count again: the lecturer will start the next class with it, or explain it by email. [Why Naive Bayes assumes conditional independence: counting the parameters](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/01-why-naive-bayes-assumes-conditional-independence/) derives it in full.
- At the close the lecturer had another class to go to.
- Two examples were left to the class: play tennis, worked under Answers on [The Naive Bayes classifier, worked on a spam filter](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/), and the movie reviews, worked under Answers on [Naive Bayes for text: is a sentence about sports?](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/04-naive-bayes-for-text/).
- Still to come: discrete and continuous random variables in depth, with only discrete ones taught so far; the binomial, Poisson, normal and t distributions; the rest of the expected value slide, and the variance, in the next class. Text classification, promised at the start for later, came the same day.
