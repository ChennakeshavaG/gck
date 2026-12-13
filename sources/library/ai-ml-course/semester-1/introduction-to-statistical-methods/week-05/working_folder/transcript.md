# Transcript: ISM lecture 5 (Introduction to Statistical Methods, week 5, 2026-11-28)

The recording made readable, joined from six cleaned parts. Two decks are on screen. Until about 01:33 the rest of "ISM_Session 4": a recap of Bayes' theorem, conditional independence and the parameter count, the Naive Bayes classifier with the "Dear Friend" example, the "Lunch Money" zero count and Laplace smoothing, and Naive Bayes for text with the Sports / Not Sports example. Then "Session 5": random variables, discrete and uniform distributions, the driving test example and expectation. Slide numbers are those of `slides.md`. People appear as "the instructor" and "a student".

## Part 1 of 6 (00:00:11 to 00:17:53)

This part looks back over lecture 4 before Naive Bayes is taught. The instructor asks the class to recall the statement of Bayes' theorem, with its hypotheses, and reads the formula off the slides. He flips through the lecture 4 slides (the proof, the manager and weather examples, the terminology, the flu example, Naive Bayes) and stops at conditional independence: its definition, the thunder and lightning example, and the product formula $P(X_1, \ldots, X_n \mid Y) = \prod_j P(X_j \mid Y)$. He then explains why Naive Bayes assumes conditional independence: it cuts the number of parameters from $2(2^n - 1) + 1$ to $2n + 1$. A student asks him to go over the count again, and he writes it out on slide 10. The part ends with two student questions, on where past data enters the formula and on what use Bayes' theorem has now that agents built on large language models exist. The greeting and an audio drop are left out. Slides 01 to 10 here are the same deck as week 4: 01 is the "Proof (Continuation)" slide, which week 4 did not put on screen; 02 is week 4 slide 06; 03 is week 4 slide 15; 04 is week 4 slide 16; 05 is week 4 slide 14; 06 is week 4 slide 09; 07 is week 4 slide 19; 08 is week 4 slide 20; 09 is week 4 slide 21; 10 is week 4 slide 23.

### Recalling the statement of Bayes' theorem

[00:00:22] [Instructor asks] What has been covered so far? [Class] A student answers that last week was Bayes' theorem [heard: "best theorem"]. [Instructor asks] What is the statement of Bayes' theorem?

[Q] [00:01:13] A student asks whether he means the formula.

[A] The formula is fine, but stating it means giving the hypotheses too. The instructor builds the statement with the class (nothing is shared yet; at 00:01:00 a file window is on screen while the deck is opened). There are $k$ events $E_1, E_2, E_3, \ldots, E_k$ that are mutually disjoint [Class: "exclusive"]. $A$ is any event, and the hypothesis on it is that $A$ is contained in their union,

$$A \subseteq E_1 \cup E_2 \cup \cdots \cup E_n.$$

[heard: "union equal to one ... A1 union, E2 union, EMF".] [Instructor asks] What is being computed? [Class] The probability of $E_i$ given $A$. It equals the probability of $A$ given $E_i$ times the probability of $E_i$, divided by a sum over $i = 1$ to $n$ [heard: "1 tree N"]; the total probability comes in the denominator:

$$P(E_i \mid A) = \frac{P(A \mid E_i)\,P(E_i)}{\sum_{i=1}^{n} P(A \mid E_i)\,P(E_i)}.$$

[Note for the writer: he says "mutually disjoint" events $E_1$ to $E_k$, then writes the union and the sum up to $n$. It is one list of events; use $n$ throughout, as the slide does (week 4 slide 02). The statement on that slide also asks $P(E_i) > 0$ and $P(A) > 0$.]

[00:02:26] [slide 01, then slide 02 from 00:02:30] He checks the slides are visible and reads the formula again. To remember how $P(A \mid E_i)$ is turned round into $P(E_i \mid A)$: the numerator $P(E_i)\,P(A \mid E_i)$ is just $P(A \cap E_i)$. The denominator, the sum over $i = 1$ to $n$ [heard: "I equal 20 N"] of $P(E_i)\,P(A \mid E_i)$, is the total probability of $A$:

$$P(E_i \mid A) = \frac{P(A \cap E_i)}{P(A)}, \qquad P(A) = \sum_{i=1}^{n} P(E_i)\,P(A \mid E_i).$$

### Where the class stopped: Naive Bayes and conditional independence

[00:03:08] [slides 02, 03, 04, 05, 06, 04, 03 in quick turns] Many problems were done last time. The class stopped at Naive Bayes [heard: "Nabis"], which is a very important one and is the topic for today. To use it, the events are assumed to be conditionally independent. Last time, for events $E_1, E_2, \ldots, E_n$ conditionally independent given $Y$, the class derived a formula that is different from the definition; he will show what was already done.

[00:04:20] In passing he says text classification will come later.

[00:04:50] [slide 07, then slide 08 from 00:05:02] Naive Bayes [heard: "Name-based classifier", "Navies"] assumes conditional independence among the input features. [Instructor asks] Can anyone recall the definition of conditional independence? Some examples were seen last time, and the definition is on the slide.

[Class] [00:05:41] A student recalls the rain and lightning example, and the example of flu, fever and a blood test: if lightning happens then thunder may happen, whether rain is there or not. The instructor agrees: independent of whether there is rain, if there is lightning there will be thunder. So

$$P(X \mid Y \cap Z) = P(X \mid Z),$$

and in the slide's notation $P(X \mid Y, Z)$, where a comma inside a probability means "and", that is, intersection. $X$ is independent of $Y$ once $Z$ is given, and that is what is called conditional independence. [Note for the writer: in the slide's thunder example, $X$ is thunder, $Y$ is rain and $Z$ is lightning: $P(\text{Thunder} \mid \text{Rain}, \text{Lightning}) = P(\text{Thunder} \mid \text{Lightning})$.]

### The product formula

[00:06:37] [slide 08; slide 09 from 00:06:54] From this definition the class derived a result last time. Suppose $X_1, X_2, \ldots, X_n$ are $n$ features that are conditionally independent given $Y$. For two of them, $X_1$ and $X_2$ before the bar mean $X_1 \cap X_2$:

$$P(X_1, X_2 \mid Y) = P(X_1 \mid Y)\,P(X_2 \mid Y).$$

For $n$ events, the probability that $X_1$ and $X_2$ and ... and $X_n$ all happen together given $Y$ is a product, where $\prod$ means product:

$$P(X_1, X_2, \ldots, X_n \mid Y) = \prod_{j=1}^{n} P(X_j \mid Y) = P(X_1 \mid Y)\,P(X_2 \mid Y) \cdots P(X_n \mid Y).$$

He stresses that this is the formula that will be used: in practice "conditional independence" means this, and only this formula is needed. (The proof was done in week 4 on slides 21 and 22.)

### Why conditional independence is assumed: counting parameters

[00:08:00] [Instructor asks] Last time he gave the reason for imposing conditional independence. Can anyone recall it? [Class] [00:08:35] A student says it reduces the complexity [heard: "Use the complexity"]. [00:08:37] Exactly: it reduces the time complexity, and the computational time becomes very small.

[00:08:42] [slide 10] He explains with the slide's question: how many parameters are needed to describe $P(X_1, \ldots, X_n \mid Y)$ and $P(Y)$? Assume each feature takes the value 0 or 1, and $Y$ also takes 0 or 1. Without conditional independence the count is

$$2(2^n - 1) + 1.$$

The $2^n$: $X_1$ can take 0 or 1, $X_2$ can take 0 or 1, and so on to $X_n$, so together the features take $2^n$ values. Because the total probability is 1, the last probability can be computed from all the others, so only $2^n - 1$ are needed. The factor 2 comes from $Y$, which also takes 0 or 1: there is one such set for each value of $Y$. And the plus 1 is for $Y$ itself.

[00:09:46] With the conditional independence assumption the count is only

$$2n + 1.$$

Because of the product, each factor $P(X_j \mid Y)$ needs only one number: if $P(X_1 = 0 \mid Y)$ is known, then $P(X_1 = 1 \mid Y)$ is immediately $1$ minus it. So there are $n$ numbers for $Y = 0$ and $n$ for $Y = 1$, which is $2n$, and one for $Y$, giving $2n + 1$. [00:10:52] The big number is reduced a lot. This is why conditional independence is used: the number of parameters is reduced, and so the computation and the time are reduced.

[Q] [00:11:35] A student says they did not understand the $2(2^n - 1) + 1$ and asks him to go over it.

[A] [00:12:35] [slide 10; all the ink on this slide is written from here on] He writes on the slide [on screen: beside the question, "$X_1$ 0, 1", "$X_2$ 0, 1", "$X_n$ 0, 1"; "(0, 1)" circled beside $P(Y)$; $P(X_1, \ldots, X_n \mid Y)$ underlined]. If the features are binary, $X_1$ takes two values, $X_2$ takes 0 or 1, and $X_n$ takes 0 or 1. So in total they take $2 \times 2 \times \cdots \times 2$, $n$ times, that is $2^n$ values. But one of these probabilities can be computed from the rest, because the total probability is 1: it is 1 minus the others [on screen: "$1 - [\;]$" under a boxed "$2(2^n - 1) + 1$"]. So there are $2^n - 1$, not $2^n$.

[00:13:35] For $Y = 0$ there are $2^n - 1$, and for $Y = 1$ there are also $2^n - 1$, so he multiplies by 2. He adds 1 because $Y$ also takes two values, 0 and 1, and that has to be counted too [on screen: a circled note in the top corner, "Y: 0, 1"; a tick after the printed $2(2^n - 1) + 1$].

With conditional independence the joint probability becomes $P(X_1 \mid Y)\,P(X_2 \mid Y) \cdots P(X_n \mid Y)$ [on screen: "$= P(X_1 \mid Y)\,P(X_2 \mid Y) \cdots P(X_n \mid X)$", with $P(X_1 \mid Y)$ circled; the last factor is written with $X$ after the bar where $Y$ is meant]. [00:14:38] Take one factor: if $X_1$ takes 0 given $Y$, the probability that $X_1$ is 1 given $Y$ follows at once:

$$1 - P(X = 0 \mid Y) = P(X = 1 \mid Y),$$

and the same the other way [on screen: "0 1" under $P(X_1 \mid Y)$, and this line]. So for each feature only one value is calculated, and with $n$ features that is $n$. This is for one value of $Y$; for $Y = 0$ and $Y = 1$ it is $2n$; and again one for $Y$, so $2n + 1$ [on screen: "$2n + 1$" written large beside the printed $2n + 1$, which is underlined twice]. He points out the big difference in the computations, and says this is why conditional independence is assumed.

[Note for the writer: the counts are right. The slip in the ink: the last factor should be $P(X_n \mid Y)$. On the "plus 1": $Y$ takes two values, but only one number is needed, $P(Y = 1)$, since $P(Y = 0) = 1 - P(Y = 1)$; the instructor says "Y can take two values, so that also I have to count it", which makes it sound like two. The slide's red line says the extra 1 is the prior $P(Y)$. Check: $2(2^n - 1) + 1 = 2^{n+1} - 1$, which is the number of free probabilities in the full joint distribution of $n + 1$ binary variables, as it should be. Examples: $n = 3$ gives 15 against 7; $n = 10$ gives 2047 against 21. Earlier, at 00:08:42, he says "it is 2 to the power N actually" while counting; that is the number of combinations of the features, before the 1 is taken off.]

### Questions: past data, and Bayes' theorem in the age of agents

[Q] [00:15:37] A student asks: Bayes' theorem is used in machine learning for predicting, so where is the past historical data defined in the formula?

[A] Exactly, that is what comes next: he will show examples right now. (The next slides, from 00:17:58, are the Naive Bayes steps and the spam example, where the probabilities are counted from a table of past emails.)

[Q] [00:16:37] Another student asks "can you explain this?" while the first student's audio has dropped; the question is not taken up.

[Q] [00:16:45] The first student, audible again, asks: there are already agents and agent tools used for prediction and modelling, built on OpenAI models and other large language models (LLMs). In the current situation, how important is the Bayes algorithm, and what is its use?

[A] The instructor says he cannot answer this: he knows of agentic systems but is not familiar enough with them. He will show sample use cases at an elementary level, and says it is a very good question. The student thanks him.

[00:17:53] The part ends here, as the instructor moves on to the Naive Bayes classifier slide (slide 11 from 00:17:58).

## Part 2 of 6 (00:18:09 to 00:37:18)

This part works the first Naive Bayes example: the spam filter with the "Dear Friend" email. After a brief look at slide 11 (the four steps of the Naive Bayes classifier, week 4 slide 25), the instructor puts up the training data of 24 one-word emails (slide 12). A student first goes back to slide 10 (week 4 slide 23) to ask why the count of parameters is $2^n - 1$ and not $2^n$. The instructor then sets up the question as a comparison of $P(\text{Normal} \mid \text{Dear}, \text{Friend})$ and $P(\text{Spam} \mid \text{Dear}, \text{Friend})$, writes Bayes' theorem for it in ink on slide 13, splits the numerator by conditional independence and the denominator by total probability, and answers a student's question about where the second term of the denominator comes from. He counts the frequency table from the raw data (slide 14), fills in every probability, and gets 0.891 for Normal and 0.109 for Spam, so the email is Normal. The part ends as he poses the second question, "Lunch Money Money Money" (slide 15), shows slide 16 and starts opening the editor to work it by hand.

### The examples begin

[00:18:09] [slide 11] With slide 11 (the Naive Bayes classifier, its four steps; week 4 slide 25) on screen for a few seconds, the instructor says that the class will now take some examples.

[00:18:23] [slide 12] He shows the historical data, the training data of the example. Only two columns are in this data: the email word and whether the email was spam. The table on the slide is printed in two halves side by side, and he explains how to read it: the right half is the continuation of the left half. After the last row of the left half (Money) the list carries on at the top of the right half. So "Dear, Yes" beside "Friend, No" is not one row with four entries; each pair (word, spam) is one email. [on screen: while he speaks he writes "P(D|N)" at the top right of slide 12, partly; the student's question below interrupts it.]

### Question: why $2^n - 1$ and not $2^n$

[Q] [00:19:11] A student asks about the previous slide (slide 10, the number of parameters; week 4 slide 23), which said $2^n - 1$: what is the $-1$ for, the variable $Y$ or only the $X$'s? The student says $2^n$ is clear, but not why one is taken away.

[A] [00:19:38] The instructor explains: if he knows $2^n - 1$ of the probabilities, he can easily calculate the last one from them. In all there are $2^n$ values, one for each combination of values that $X_1, X_2, \ldots, X_n$ can take (each is 0 or 1). The last value can be computed from the remaining $2^n - 1$: add all those probabilities and subtract the sum from 1. So the last one does not have to be specified; it comes automatically by calculation, and only $2^n - 1$ are needed. [on screen: at the top right of slide 12 he writes $2^n$, boxed and circled, and below it $2^n$, a 1 and a double underline.]

[00:20:25] The student checks: so the 1 is the overall (total) probability? [A] The instructor says yes in effect: there are $2^n$ values in all; the total probability is 1, and the last probability is 1 minus the sum of the remaining $2^n - 1$. Because it comes by calculation, it is not needed as a separate parameter.

### The "Dear Friend" question

[00:21:14] [slide 12] The instructor returns to the email problem and reads the data. In one email "Dear" is there and the spam column says Yes: it is spam. "Friend": No, not spam. Then Dear, No; Dear, No; Dear, No; Friend, No: not spam. No means not spam, Yes means spam. He points out that the same word can go either way: in one email containing "Money" the spam column is Yes, in another it is No. That is the given data, observed from some emails.

[00:21:50] The question: a new email message contains the words "Dear" and "Friend". Based on the given data, should the new email be classified as spam or normal?

[00:22:21] What he wants to find is two probabilities:

$$P(\text{Normal} \mid \text{Dear}, \text{Friend}) \quad\text{and}\quad P(\text{Spam} \mid \text{Dear}, \text{Friend}).$$

The comma means "and": both words occur in the email.

[Instructor asks] [00:22:50] If the first probability is greater than the second, what will you conclude about the email?

[Class] [00:23:11] A student answers: normal.

[00:23:12] The instructor confirms: normal. Similarly, if the second is greater than the first, the conclusion is that the email is spam. This comparison is what the classifier is interested in.

### Bayes' theorem for $P(N \mid D, F)$

[00:23:38] [slide 13] He writes $D$ for Dear, $F$ for Friend, $N$ for Normal [heard: "North"] and $S$ for Spam [heard: "South"]. By Bayes' theorem, reversing the condition:

$$P(N \mid D, F) = \frac{P(D, F \mid N)\,P(N)}{P(D, F)}.$$

He reminds the class that the denominator is a total probability, $P(D, F)$. [on screen: in red at the top right of slide 13, $\frac{P(D, F \mid N)\,P(N)}{P(D, F)}$, with $P(D, F \mid N)$ boxed and "//" beside it.] The same is done for $P(S \mid D, F)$.

[00:24:14] Now he uses conditional independence in the numerator: given the class, the two words are independent, so

$$P(D, F \mid N) = P(D \mid N)\,P(F \mid N),$$

where $P(D, F)$ means $P(D \cap F)$ [heard: "B intersection F"].

[00:25:15] For the denominator he first writes one more step, the total probability over the two classes, not spam and spam:

$$P(D, F) = P(D, F \mid N)\,P(N) + P(D, F \mid S)\,P(S).$$

The numerator has already been split by conditional independence; the denominator still has to be. Splitting both terms of the denominator the same way gives

$$P(N \mid D, F) = \frac{P(D \mid N)\,P(F \mid N)\,P(N)}{P(D \mid N)\,P(F \mid N)\,P(N) + P(D \mid S)\,P(F \mid S)\,P(S)}.$$

[00:26:18] While writing the spam term he first says "$P(D \mid S)$ times $P(N \mid S)$" and corrects himself: it is $P(D \mid S)\,P(F \mid S)$, Dear and Friend, times $P(S)$. [on screen: the ink on slide 13 shows a first try "P(D|N)" crossed out in the denominator, the line $= \frac{P(D \mid N)\,F(F \mid N)\,P(N)}{P(D, F \mid N)\,P(N) + P(D, F \mid S)\,P(S)}$ (the $P$ of $P(F \mid N)$ written like an F), $P(D, F)$ of the printed line underlined twice with ticks, and under it the fully split fraction, with the F of $P(F \mid S)$ written over an N and the D and F of the spam term underlined.] He explains why he derives this beforehand: the formula shows which probabilities have to be calculated first.

### Question: where the second term of the denominator comes from

[Q] [00:27:01] A student asks about the denominator. In the first step it is written $P(D, F)$, which means $P(D \cap F)$, and from the multiplication rule they get $P(D \mid N)\,P(F \mid N)\,P(N)$. That part is fine, but why is a second term added?

[A] [00:27:42] The instructor asks whether the student remembers Bayes' theorem: the numerator is fine, and the denominator is the total probability. When taking the total probability of $D \cap F$, both cases have to be taken, not spam and spam. So the second term comes from the theorem of total probability. The student says it is clear now.

### Counting the table (Steps 1 to 3)

[00:28:23] Once the formula is there, the values of the probabilities are needed, starting with the numerator, $P(D \mid N)$ and $P(F \mid N)$. To get them, count how many times each word occurs in each class. He stresses that in the examination the frequency table will not be given: only the raw table of emails will be given, and the students have to count it themselves.

[00:28:48] [slide 14] He counts the Dears in the normal emails (spam column No) aloud, one by one: there are 8. So the word Dear occurs eight times in normal emails. In the same way Friend occurs five times in normal emails and Lunch three times. In the spam emails Dear occurs two times. Counting all the words like this gives the frequency table of slide 14 (Step 2, convert long data to a frequency table; Step 3, row and column sums give the probabilities):

| Word | Normal | Spam | Row total |
| --- | --- | --- | --- |
| Dear | 8 | 2 | 10 |
| Friend | 5 | 1 | 6 |
| Lunch | 3 | 0 | 3 |
| Money | 1 | 4 | 5 |
| Column total | 17 | 7 | 24 |

[00:30:24] The row total says how many times a word occurs in all, in normal and spam together. The column totals say how many normal and how many spam emails there are: 17 normal and 7 spam, 24 emails in all.

[Note for the writer: the counts are right. From the email table: Dear 8 No and 2 Yes, Friend 5 No and 1 Yes, Lunch 3 No and 0 Yes, Money 1 No and 4 Yes; $17 + 7 = 24$.]

### Filling in the probabilities

[00:31:10] [slide 13] $P(D \mid N)$: if the email is normal, what is the probability that Dear occurs? Dear occurs in 8 of the 17 normal emails, so

$$P(D \mid N) = \frac{8}{17}.$$

[Instructor asks] [00:31:50] In the same way, what is $P(F \mid N)$?

[Class] [00:32:02] A student answers [unclear: "five by seventeen"; the captions have "Hi, by cementing"].

[00:32:03] The instructor confirms: $P(F \mid N) = \frac{5}{17}$. Then $P(N)$, the probability that an email is normal: out of 24 emails 17 are normal, so

$$P(N) = \frac{17}{24}.$$

The first term of the denominator is the same as the numerator. The second term: $P(D \mid S)$, if the email is spam, how many times does Dear occur? Two times out of the seven spam emails, so $P(D \mid S) = \frac{2}{7}$. Next $P(F \mid S) = \frac{1}{7}$. And the probability that an email is spam is $P(S) = \frac{7}{24}$, since 7 of the 24 emails are spam. So

$$P(N \mid D, F) = \frac{\frac{8}{17}\cdot\frac{5}{17}\cdot\frac{17}{24}}{\frac{8}{17}\cdot\frac{5}{17}\cdot\frac{17}{24} + \frac{2}{7}\cdot\frac{1}{7}\cdot\frac{7}{24}} = \frac{0.098}{0.11} = 0.891.$$

[00:33:06] The simplification can be done with a calculator. This is the probability that the email is normal. [on screen: at about 00:33:50 he erases the ink on slide 13 and the slide builds its second printed line.]

[00:34:21] In the same way he computes $P(S \mid D, F)$: if Dear and Friend occur, the probability that the email is spam. The denominator is the same; only the numerator differs, $P(D, F \mid S)\,P(S) = P(D \mid S)\,P(F \mid S)\,P(S)$, because now the calculation is for spam:

$$P(S \mid D, F) = \frac{\frac{2}{7}\cdot\frac{1}{7}\cdot\frac{7}{24}}{\frac{8}{17}\cdot\frac{5}{17}\cdot\frac{17}{24} + \frac{2}{7}\cdot\frac{1}{7}\cdot\frac{7}{24}} = \frac{0.012}{0.11} = 0.109.$$

[Note for the writer: $\frac{8}{17}\cdot\frac{5}{17}\cdot\frac{17}{24} = \frac{40}{408} = 0.0980$ and $\frac{2}{7}\cdot\frac{1}{7}\cdot\frac{7}{24} = \frac{2}{168} = 0.0119$; their sum is $0.1099$. Unrounded, $P(N \mid D, F) = 0.0980 / 0.1099 = 0.892$ and $P(S \mid D, F) = 0.0119 / 0.1099 = 0.108$. The slide's 0.891 and 0.109 come from rounding to $0.098/0.11$ and $0.012/0.11$ first. Either way the two add to 1 and Normal wins. The slide also writes "/" for "given": $P(N/D, F)$ means $P(N \mid D, F)$.]

[Instructor asks] [00:35:00] So if a new email contains the words Dear and Friend, is it spam or not? What is the conclusion?

[Class] [00:35:22] A student answers: it is not spam.

[00:35:24] The instructor confirms: the email is normal, since $P(N \mid D, F) > P(S \mid D, F)$. This is how the classifier is used to predict for a new email.

### A catch: "Lunch Money"

[00:35:40] He asks whether there is any catch in using Naive Bayes. For Dear Friend everything went smoothly. Now he changes the question.

[00:35:58] [slide 15] Suppose a new email contains the words Lunch and Money, with Money four times: Lunch once, and Money, Money, Money, so that Money occurs four times in the new email. Using the same historical data, decide whether this new message is normal or spam. The calculation is the same as before; instead of $D$ and $F$ there are Lunch and Money [heard: "B&F" for D and F], and Money counts four times.

[Note for the writer: slide 15 says "Lunch Money Money Money", three Moneys, but the instructor says four, and the worked solution on slides 16 to 18 uses $P(M \mid \cdot)^4$. The worked answer is for Lunch plus four Moneys.]

[00:36:54] [slide 16] He puts up slide 16 (the frequency table, Step 4 with the two products $P(N)\,P(L \mid N)\,P(M \mid N)^4$ and $P(S)\,P(L \mid S)\,P(M \mid S)^4$, and the note on the problem) and starts to write the probability out.

[00:37:18] He says he will open something new [on screen: from 00:37:20 the editor, where he adds blank slides after slide 16]. The part ends here, mid-sentence, as he begins to work the Lunch Money calculation by hand.

## Part 3 of 6 (00:37:50 to 00:54:28)

This part works the second spam question, the message "Lunch Money Money Money Money", by hand. The instructor copies the frequency table onto a blank slide he has just added (slide 17), writes Bayes' theorem for $P(N \mid L, M, M, M, M)$, splits it with conditional independence so that the four Moneys become one factor to the power 4, and puts in the numbers. The spam term contains $P(L \mid S) = 0/7 = 0$, so the whole spam term is zero however large the other factors are. That is the problem Laplace smoothing solves: add 1 to every count in the table, which also changes the row and column totals. Students ask why the power is 4, whether a zero anywhere in the table calls for smoothing, whether it applies outside Naive Bayes, and whether smoothing is needed when the message does not contain the word with the zero count. The part ends with the start of the smoothed calculation on slide 18 (Normal side only). Slides 16, 17 and 18 are on screen.

### Setting up the Lunch Money question on an added slide

[00:37:50] [slide 16] The instructor says the frequency table has already been counted and filled in on the earlier slides, so he will copy it onto an empty slide. [on screen: the deck in the editor; three blank slides have been added after deck slide 35 (the count goes to 74), and the table of slide 16 is pasted onto the first of them, at first as plain text, then as the table. This added slide is slide 17.]

[00:38:32] [slide 17] With the table on the new slide, he says he will apply the same method as for "Dear Friend". He asks what has to be computed.

[Instructor asks] [00:39:02] What probability should be computed here?

[Class] [00:39:07] A student suggests the probability of Lunch given Normal.

[00:39:07] The instructor says no: what is wanted is the probability that the message is Normal given Lunch and Money, with Money not once but four times. Similarly, the probability that it is Spam given Lunch and Money four times. These are the two things to calculate; whichever is greater decides the class, the same way the conclusion was reached for "Dear Friend". [on screen: written at the top of slide 17, $P(N \mid L, M, M, M, M)$ with "M, M, M, M" circled, and $P(S \mid L, M, M, M, M)$, ticked.]

[Note for the writer: the question on slide 15 says "Lunch Money Money Money" (three Moneys), but here the instructor, slide 16 and slide 18 all use four Moneys, $P(M \mid \cdot)^4$. The worked answer is for Lunch plus four Moneys.]

### Bayes' theorem for $P(N \mid L, M, M, M, M)$

[00:39:24] He computes the first one. By Bayes' theorem, with the total probability rule in the denominator:

$$P(N \mid L, M, M, M, M) = \frac{P(L, M, M, M, M \mid N)\,P(N)}{P(L, M, M, M, M \mid N)\,P(N) + P(L, M, M, M, M \mid S)\,P(S)}.$$

[heard: a garbled word in place of "L, M"; "L, Yum, Yum, Yum" for "L, M, M, M"; "FN" for "of N".] He writes the numerator and the first term of the denominator and asks the class to complete the second term.

[Class] [00:40:59] A student answers with $S$: $P(L, M, M, M, M \mid S)\,P(S)$.

[00:41:00] The instructor agrees.

[Q] [00:41:04] A student asks whether the second term is $L, M, M, M, M$ again, or something with $S$.

[A] [00:41:10] The instructor says the second term also has $L, M, M, M, M$, because the message is the same (Lunch, Money, Money, Money, Money). One term is for Normal and the other for Spam: that is the total probability idea.

### Splitting the terms with conditional independence: the power 4

[00:41:25] Now he uses conditional independence. The term $P(L, M, M, M, M \mid N)$ becomes $P(L \mid N)$ times $P(M \mid N)$ times $P(M \mid N)$ and so on, four times, so it is written $[P(M \mid N)]^4$, "because I am multiplying four times". The same is done for the Spam term:

$$P(N \mid L, M, M, M, M) = \frac{P(L \mid N)\,[P(M \mid N)]^4\,P(N)}{P(L \mid N)\,[P(M \mid N)]^4\,P(N) + P(L \mid S)\,[P(M \mid S)]^4\,P(S)}.$$

[on screen: above this line on slide 17, "$P(M \mid N)\,P(M \mid N)\,P(M \mid N)\,P(M \mid N)$" with a "4", and $P(N)$ circled.] [heard: "North" and "South" for $N$ and $S$; "span" for spam; "whole powerful" for "whole power four".] He corrects himself while writing: the first factor is $L$ given $N$, and in the Spam term it is $L$ given $S$ times $P(M \mid S)$ to the whole power four.

[Q] [00:43:12] A student asks why there is a power 4.

[A] [00:43:15] The instructor says that using conditional probability gives $P(L \mid N)$ times $P(M \mid N)$ times again $P(M \mid N)$, one factor for each $M$, multiplied four times.

[Q] [00:43:35] Another student says the question is rather why Money is taken four times.

[A] [00:43:40] Because the word Money occurs four times in that email: that is given. Lunch occurs once and Money occurs four times. The student says they see it now: it comes from writing $M$ four times at the start. The instructor agrees: from conditional probability, $P(M \mid N)$ is multiplied by itself four times.

[Q] [00:44:13] The same student asks where the very first expression, $P(N \mid L, M, M, M, M)$, comes from: is it the question itself?

[A] [00:44:24] Yes. Read as a sentence it means: if an email contains the word Lunch once and the word Money four times, what is the probability that the email is Normal? That is what has to be computed. Similarly for the probability that it is Spam given $L, M, M, M, M$. Bayes' theorem is then used to reverse the conditioning, and so on.

### Putting in the numbers: the zero in the Spam term

[00:45:25] Reading from the table: Lunch occurs 3 times in Normal emails, so $P(L \mid N) = \frac{3}{17}$. Money occurs once in Normal emails, so $P(M \mid N) = \frac{1}{17}$. $P(N) = \frac{17}{24}$, the same value as before. These values are put into the formula.

[00:45:25] On the Spam side: $P(L \mid S) = \frac{0}{7} = 0$. $P(M \mid S) = \frac{4}{7}$, raised to the power four, and $P(S) = \frac{7}{24}$, because 7 of the 24 emails are spam. [on screen: bottom right of slide 17, $0 \times \left(\frac{4}{7}\right)^4 \cdot \frac{7}{24}$.]

$$P(L \mid S)\,[P(M \mid S)]^4\,P(S) = 0 \times \left(\frac{4}{7}\right)^4 \times \frac{7}{24} = 0.$$

[00:46:25] [slide 17] [on screen: the instructor boxes the Spam term $P(L, M, M, M, M \mid S)$ in the denominator, then circles $[P(M \mid S)]^4\,P(S)$.] Even though the other factors have considerable values, "because of this fellow", the zero, the entire term becomes zero. When $P(S \mid L, M, M, M, M)$ is computed, this term moves to the numerator (the denominator stays the same), and then the whole probability becomes zero, even though the other numbers are quite good probabilities. The reason is the multiplication: multiplying by zero makes the entire number zero. [Note for the writer: from the table, the Normal term is $\frac{3}{17}\cdot\left(\frac{1}{17}\right)^4\cdot\frac{17}{24} = \frac{3}{24}\cdot\frac{1}{83521} = 1.50 \times 10^{-6}$, matching slide 16's 0.0000015. So $P(N \mid L, M^4) = \frac{1.5 \times 10^{-6}}{1.5 \times 10^{-6} + 0} = 1$ and $P(S \mid L, M^4) = 0$. Where the instructor says "the total probability itself will become zero", he means the Spam posterior; the denominator is $1.5 \times 10^{-6}$, not zero.]

[Note for the writer: the brief's timing table lists slide 15 from 00:46:34 to 00:48:44, but frames at 00:46:40, 00:47:42 and 00:48:30 show slide 17, with the box and circle being added (ink not in `slide-17.png`). Slide 16 comes back at about 00:48:48.]

### Laplace smoothing: add one to every count

[00:47:28] [slide 17] This zero is not wanted in statistics. The solution statisticians give: add 1 to each value in the table, every cell. Adding just 1 does not much affect the values. Some number has to be added uniformly, to every cell; most of the time people add 1. [Note for the writer: adding a general constant $\alpha$ is additive smoothing; $\alpha = 1$ is Laplace smoothing, the usual choice.]

[00:48:10] This is called **Laplace smoothing** [heard: "Laplace smoothie" later]. The reason for adding one is to avoid the zero: because the probabilities are multiplied, one zero makes the entire probability zero, and that situation is to be avoided. So 1 is added everywhere.

[00:48:10] Exam remark: if a question asks for Laplace smoothing, use it. Otherwise, if there is no zero problem, there is no use for it; here it is needed because the Spam probability came out zero because of the zero count.

[Q] [00:49:09] [slide 16] A student asks whether it is safe to assume that whenever there is a zero in the data table, Laplace smoothing should be used.

[A] [00:49:14] The instructor says yes, exactly, it has to be used. [Note for the writer: this answer is narrowed at 00:51:57 below: smoothing is needed when a word in the message has a zero count. In practice the smoothed table is usually built once for all words, whatever the message.]

[Q] [00:49:21] A student asks whether this applies only where the Naive Bayes model is used, and not everywhere: in machine learning generally, a zero or a null is handled differently, by checking whether the data are skewed and then filling it with the median or the mode, or something like that. So is adding one to every element valid only for the Naive Bayes classifier and not in other situations?

[A] [00:50:16] The instructor says that in other situations too, if the same kind of problem comes up, it applies. But, as the student says, it is mostly in the Naive Bayes situation that a product of probabilities is taken, and the problem comes from the product: one zero in the product makes the entire thing zero. That is what adding one avoids, so most of the time it happens here. [Note for the writer: a zero count is not a missing value. It is an observed count of zero, so imputing a median or mode (for missing data) is a different problem from smoothing a count that is zero only because the sample is small.] [heard: "navies", "nav-based" for Naive Bayes.]

[Q] [00:50:53] A student asks two questions about the previous slide. First: when 1 is added to each row for Laplace smoothing, do the row totals and the column totals change too? [on screen: a blank added slide for about 6 seconds at 00:50:54, then slide 16 again.]

[A] [00:51:18] [slide 16] Yes, they change. Adding 1 to Dear's two cells makes its row total 12 instead of 10. The Normal column total becomes 21: $9 + 6 + 4 + 2 = 21$, since 1 is added to each of its four cells, so 17 becomes 21. The Spam total 7 becomes 11.

[Q] [00:51:41] Second question: suppose one entry is 0, for example Lunch in Spam, but the question does not ask anything about Lunch; it asks about "Dear Friend" [heard: "P and Lf"]. Is smoothing needed then?

[A] [00:51:57] No, there is no need to add in that situation. That was the first example, "Dear Friend": no zero came up there. The student checks: Laplace smoothing is needed only if the question involves that particular entry. The instructor agrees. [heard: "only union", probably "only then".]

### The smoothed table and the new Normal term

[00:52:23] [slide 18] Now 1 is added to each count, so the row totals and column totals change too: Dear was 10 and is now 12, and so on. [on screen: slide 18's table, with every cell written as count + 1: Dear $8+1$, $2+1$, total 12; Friend $5+1$, $1+1$, total 8; Lunch $3+1$, $0+1$, total 5; Money $1+1$, $4+1$, total 7; column totals 21, 11, 32.] Once the smoothed table is made, it is treated as the original table, and the problem is done from it.

[00:52:23] $P(L \mid N)$ is now 4, not 3, over 21: $\frac{4}{21}$. Then $P(M \mid N)$ to the power 4: Money in Normal was 1, now $1 + 1 = 2$, so $\frac{2}{21}$, multiplied four times, $\left(\frac{2}{21}\right)^4$.

[00:53:27] Then $P(N)$: he says it is usually written last, but on this slide it is written first. The new values must be used, never the old ones: 1 was added to 8 cells, so the grand total, originally 24, is now 32, and $P(N) = \frac{21}{32}$.

$$P(N)\,P(L \mid N)\,[P(M \mid N)]^4 = \frac{21}{32}\cdot\frac{4}{21}\cdot\left(\frac{2}{21}\right)^4 = 0.00001.$$

The same is done everywhere with 1 added. Do not add 1 only in some places: 1 has to be added to every cell; only then is the result uniform. Otherwise there will be a problem.

[00:54:28] If 1 is added in some places and not in others, that is a mistake. He then turns to what has not yet been computed on the slide. [The part ends here; the Spam term on slide 18 follows in part 4.]

[Note for the writer: checked. $\frac{21}{32}\cdot\frac{4}{21} = \frac{4}{32} = \frac{1}{8}$, and $\left(\frac{2}{21}\right)^4 = \frac{16}{194481} = 8.23 \times 10^{-5}$, so the product is $1.03 \times 10^{-5} \approx 0.00001$. The new totals are right: $24 + 8 = 32$, $17 + 4 = 21$, $7 + 4 = 11$. One point the posts should handle: here the prior is taken from the smoothed table, $\frac{21}{32}$. The usual way smooths only the word counts and keeps the prior from the emails, $\frac{17}{24}$; the word probabilities $\frac{4}{21}$ and $\frac{2}{21}$ come out the same either way, since $\frac{3 + 1}{17 + 4} = \frac{4}{21}$. With $\frac{17}{24}$ the Normal term is $1.11 \times 10^{-5}$, and Spam still wins (see slide 18 in `slides.md`).]

## Part 4 of 6 (00:54:53 to 01:15:17)

This part finishes the "Lunch Money" spam example after Laplace smoothing (slide 18): why the denominator of Bayes' theorem need not be computed when two classes are only compared, the two posteriors written as fractions, and why the small number 0.00133 still means Spam. The instructor passes over the play tennis example (slide 19) as one of the same kind, then starts Naive Bayes for text classification (slide 20): the document as $k$ terms, the proportional form of Bayes' rule, conditional independence of the words, and the smoothed word probability $P(t_i \mid c) = \frac{N_{ic} + 1}{N_c + T}$ with each symbol explained. He sets up Example 4, Sports or Not Sports (slides 21 and 22): the five training sentences, the new sentence "A very close game", $k = 4$ and its four terms, Bayes' theorem for $P(Sports \mid d)$, and the denominator $P(d)$ by the total probability rule, which he writes out on slides 22 and 24. Students ask to have the denominator explained again, where the fractions $2/11$ and $1/11$ come from (he has not reached them yet), and for a trick to remember the formula; he answers that remembering Bayes' theorem itself is enough. None of these slides appeared in the week 4 lecture, so there are no week 4 slide numbers to match.

### Lunch Money after smoothing: the denominator is not needed

[00:54:53] [slide 18] The part begins in the middle of a question to the class: the instructor has asked what has not been computed on the slide.

[Class] [00:54:55] A student answers that the denominator is not computed.

[00:54:57] The instructor agrees: the denominator is not computed. He reminds the class that the denominator is the probability of the message itself, the joint probability $P(L, M)$ of Lunch and Money [heard: "probability of L intersection N ... L comma N"; from the example it is Lunch and Money, L and M], and that the same $P(L, M)$ is the denominator of both posteriors. Because the two posteriors are only being compared, and their denominators are the same, it is enough to compare the numerators. That is why the denominators are not worked out, and he says that in the examination too, if a question only asks which class wins, there is no need to compute the denominator.

[Note for the writer: strictly the message is Lunch followed by four Moneys, so the denominator is $P(L, M, M, M, M)$, written $P(L, M^4)$ on the slide; the ink writes the condition as "L, M" for short.]

[Instructor asks] [00:54:57] To show the exact values anyway, he asks the class for the exact value of the posterior "not spam given Lunch Money", and the same for spam. They need not calculate it: writing it as a division is enough.

[00:56:07] Using the two printed products on slide 18, he says the numerator of the first is 0.00001 [heard: "numerator will be same"; he means it is the first product], and asks what the denominator is.

[Class] [00:56:21] A student answers that it is the sum of both.

[00:56:23] The instructor agrees, and writes the two posteriors on the slide [on screen, red ink on slide 18]:

$$P(N \mid L, M) = \frac{0.00001}{0.00001 + 0.00133}, \qquad P(S \mid L, M) = \frac{0.00133}{0.00001 + 0.00133},$$

with the second denominator struck through, since it is the same as the first. While writing he reads the first denominator as "0.001 plus 0.00133". [Note for the writer: a slip. The denominator is $0.00001 + 0.00133 = 0.00134$, as the ink shows.] He then says that because "the numerators are same" only the two numbers need be compared. [Note for the writer: a slip. The denominators are the same; the numerators 0.00001 and 0.00133 are what is compared.] Since 0.00133 is much greater than 0.00001, the message is classified as Spam: $P(S \mid L, M)$ is the larger. This matches the printed conclusion: since $P(S \mid L, M^4) > P(N \mid L, M^4)$, "Lunch Money Money Money Money" is a Spam message.

[00:56:23] He warns the class not to think that the probability of Spam is small because 0.00133 is a small number. [00:57:24] The real posterior is this number divided by the denominator, and the denominator is a small fraction, so dividing by it makes the result much larger. The original probability is "something else": the numerator divided by the denominator. Here only the two numerators are being compared.

[Note for the writer: the exact posteriors are $P(N \mid \cdot) = \frac{0.00001}{0.00134} \approx 0.0075$ and $P(S \mid \cdot) = \frac{0.00133}{0.00134} \approx 0.9925$. With the unrounded first product, $\frac{21}{32}\cdot\frac{4}{21}\cdot\left(\frac{2}{21}\right)^4 = \frac{1}{8}\cdot\frac{16}{194481} = 1.03 \times 10^{-5}$, and the second, $\frac{11}{32}\cdot\frac{1}{11}\cdot\left(\frac{5}{11}\right)^4 = \frac{1}{32}\cdot\frac{625}{14641} = 0.001334$, they are 0.0076 and 0.9924 (0.00765 and 0.99235 before rounding). Spam either way. See also the note under slide 18 in `slides.md` on the priors $21/32$ and $11/32$, taken from the smoothed table.]

[00:57:24] He sums up: this is what is called Laplace smoothing [heard: "Laplace movie"]. If one of the counts is 0, Laplace smoothing has to be used to handle it.

### Example 2 (play tennis) left for the class

[00:57:24] [slide 19, a 6 second glance at 00:57:58] The second example (play tennis) is of the same kind, so the class can look at it on their own. It is not worked in class.

### Naive Bayes for text classification

[00:57:24] [slide 20 from 00:58:04] Now the last topic of this deck: the Naive Bayes text classifier. Naive Bayes is commonly used for text classification, for a document with $k$ terms $t_1, t_2, \ldots, t_k$:

$$d = (t_1, \ldots, t_k).$$

[00:58:29] $c$ stands for a class, some particular classification. Only binary classification is considered here: yes or no, spam or not spam, and so on. The probability of class $c$ given the document $d$ is found by reversing the condition with Bayes' theorem:

$$P(c \mid d) = \frac{P(d \mid c)\,P(c)}{P(d)},$$

where the denominator $P(d)$ is the total probability of the document. Since $P(d)$ comes in for every class, it can be left out when classifying [heard: "proportional to the denominator wave"], and $P(c \mid d)$ is proportional to the numerator:

$$P(c \mid d) \propto P(c) \prod_{i=1}^{k} P(t_i \mid c).$$

[00:59:31] The instructor explains where the product comes from. The document $d$ contains $k$ terms, and terms means words: $t_1, t_2, \ldots, t_k$. The document means that $t_1$ occurs, $t_2$ occurs, ..., $t_k$ occurs, and the words are taken to be independent given the class. Using this conditional independence,

$$P(d \mid c) = P(t_1 \mid c)\,P(t_2 \mid c) \cdots P(t_k \mid c).$$

So what is needed is a way to compute each $P(t_i \mid c)$, and the slide gives the formula:

$$P(t_i \mid c) = \frac{N_{ic} + 1}{N_c + T}.$$

In text classification the zero situation (a word that never appears with a class) comes up very, very often. [01:00:35] So for text classification Laplace smoothing is generally used whether or not a zero actually occurs: that is the $+1$ in the numerator.

The symbols:

- $N_{ic}$ is the number of times the term $t_i$ appears in the documents of class $c$. The instructor stresses that this is counted in the whole set of documents given for training, not in the document $d$ that is to be classified: "please remember this is your entire thing".
- $N_c$ is the total number of terms in the documents of class $c$: in class $c$, how many terms there are in all.
- $T$ is the number of unique words appearing there, [01:01:39] the vocabulary size.

[Note for the writer: $T$ is the vocabulary of the whole training set, all classes together (14 words in Example 4, slide 25), and it is the same for every class. Adding $T$ to the denominator balances adding 1 to each of the $T$ word counts, so the smoothed probabilities of a class still add to 1.]

The slide also says the method is easy to implement and works relatively well, and gives a limitation: it is hard to bring in features beyond the words, such as the number of adjectives used. These lines are not discussed in this part.

### Example 4: Sports or Not Sports, the set-up

[01:01:39] [slide 21 from 01:01:48] To show how to use the formula, the instructor takes an example. Sentences have to be classified as Sports or Not Sports. The training data given:

| Text | Tag |
| --- | --- |
| A great game | Sports |
| The election was over | Not Sports |
| Very clean match | Sports |
| A clean but forgettable game | Sports |
| It was a close election | Not Sports |

A new sentence is given: "A very close game" [heard: "you are very close game"]. [01:02:42] Using the Naive Bayes text classifier, it has to be decided which category it belongs to. There are two categories: the first is Sports [he first says "game", then corrects himself], and the second is everything apart from that, Not Sports. In the formula's notation, the document $d$ is "A very close game" and $c$ is the category.

[Instructor asks] [01:02:42] What is the value of $k$ here, and what are $t_1, t_2, t_3, \ldots$?

[Class] [01:04:00] A student answers "five" [unclear: captions have "Live"].

[01:04:03] The instructor counts the words, one, two, three, four, and says $k$ is 4 only:

$$k = 4, \quad t_1 = \text{a}, \quad t_2 = \text{very}, \quad t_3 = \text{close}, \quad t_4 = \text{game}$$

[heard: "T4 is a"; the fourth word is "game"]. The first job is to identify what each symbol of the formula means in the problem at hand. [Then a few words to himself, "one minute", while he changes slides; unclear.]

### Example 4: Bayes' theorem and the denominator $P(d)$

[01:04:03] [slide 22 from 01:04:40] What is wanted is, given the document $d$, the probability that it belongs to the Sports category, [01:05:04] and likewise the probability that the category is Not Sports given $d$:

$$P(Sports \mid d) \quad \text{and} \quad P(Not\ Sports \mid d).$$

Both have to be calculated; whichever is greater decides the tag. By Bayes' theorem,

$$P(Sports \mid d) = \frac{P(d \mid Sports)\,P(Sports)}{P(d)},$$

where $P(d)$ is the total probability of $d$. For $P(d \mid Sports)$ he uses the product from the formula, $P(t_1 \mid c)\,P(t_2 \mid c) \cdots$, which here is (slide 22, Step 3, the conditional independence assumption: the words of a sentence are taken to be conditionally independent given the class label)

$$P(d \mid Sports) = P(a \mid Sports)\,P(very \mid Sports)\,P(close \mid Sports)\,P(game \mid Sports).$$

[01:06:04] This product times $P(Sports)$, divided by $P(d)$, gives $P(Sports \mid d)$. [on screen, red ink on slide 22: $P(d \mid Sports)$ and the product underlined, and "$\times P(Sports)$" written after the product, so the full numerator is the product times the prior.]

[Instructor asks] [01:06:04] The numerator is given by the formula: $P(d \mid Sports)$ times $P(Sports)$. What is the denominator, $P(d)$?

[Class] [01:06:57] A student answers: the Sports and Not Sports terms together.

[01:06:59] The instructor agrees:

$$P(d) = P(d \mid Sports)\,P(Sports) + P(d \mid Not\ Sports)\,P(Not\ Sports).$$

[on screen, red ink on slide 22, to the right: "$P(d) = P(d \mid Sports)\,P(Sports) + P(d \mid NS)\,P(NS)$", the second term boxed (NS: Not Sports); the printed $P(d)$ under the fraction struck through, with a long arrow from the "$\times P(Sports)$" at the bottom up to the fraction.] The second term is what he will compute next, for Not Sports. For now he is calculating only the first part: first $P(a \mid Sports)$ and the other word probabilities, then multiplying by $P(Sports)$. That is the numerator, and it is all he computes for the Sports side.

[Q] [01:08:01] A student asks him to explain the Sports example again.
[A] [01:08:07] The instructor asks whether it is the denominator or something before it; the student says the denominator. He explains that $P(d)$ is the total probability: $P(d \mid Sports)\,P(Sports)$, plus one more term, $P(d \mid Not\ Sports)\,P(Not\ Sports)$. Together they give $P(d)$. It is just the total probability rule.

[Q] [01:08:53] A student asks him to write it out.
[A] [01:08:59] He looks for space and writes it on the next page [slide 23 flashes past for 6 seconds, then slide 24 from 01:09:08; on screen, red ink on slide 24: "$P(d) = P(d \mid S)\,P(S) + P(d \mid NS)\,P(NS)$", both terms underlined, and a tick]. For the first posterior, $P(Sports \mid d)$, the numerator is the first term and the denominator is the whole sum; for the second, $P(Not\ Sports \mid d)$, the numerator is the second term over the same sum. Because the denominator is the same, he usually calculates only the numerators and compares the numbers.

[Note for the writer: slide 24 is the next slide of the deck, "Step 4: Identify the Problem of Zero Probability" ("close" never appears in a Sports sentence, so $P(close \mid Sports) = 0$ and $P(d \mid Sports) = 0$). It is on screen only as space to write in; its content is not discussed in this part.]

### Questions: where the fractions come from, and a trick for the formula

[Q] [01:09:57] A student says the formula seems lengthy and asks whether there is a trick to remember it. In the same turn [01:10:14] the student asks him to go to the next slide, [slide 20 at 01:09:58, back to 24 at 01:10:24, then 22 at 01:10:40] the one with the second table, and asks where the $2/11$, $1/11$ and the other fractions in the table on the right come from. Another student starts to say they come from the counts.
[A] [01:10:47] The instructor says he has not come to that yet: it still has to be calculated, and he will do it next.

[Q] [01:11:12] The student comes back to the trick. In a webinar, the presenter explained one: to write $P(Sports \mid d)$, the denominator is always $P(d)$, and then the numerator is filled in. A trick of that kind would make the numericals easy; otherwise the class will be lost.
[A] [01:11:49] The instructor says it depends on the problem, but the basic idea is the same each time: the denominator is usually the total probability. There is no blind rule to follow here. Start from what is asked. Here a document $d$, "A very close game", is given, and the question is the probability of tagging it Sports: [01:12:52] $P(Sports \mid d)$. That comes from the question, and so does $P(Not\ Sports \mid d)$. Once these are written, remember that Bayes' theorem is being used and reverse the condition: $P(d \mid Sports)\,P(Sports)$ divided by the total probability of $d$. This can be written just by looking at what is asked, without remembering anything blindly. [01:13:54] If there is a rule worth remembering for some problem, he will tell the class: sometimes a rule does help, and then he will say "these are the rules you can follow". Here there is none, and it is not necessary to remember all these formulas. Look at what is asked, write it, then use Bayes' theorem: reverse it, $P(d \mid Sports)\,P(Sports)$, and similarly $P(d \mid Not\ Sports)\,P(Not\ Sports)$. [01:14:57] It all comes from Bayes' theorem, so the class need not worry about the formula being lengthy: remembering Bayes' theorem in general is enough. He asks whether the point is clear.

[Class] [01:15:17] The student says yes.

The part ends here, just before the instructor goes back to slide 20 to show how $P(t_i \mid c)$ is counted (01:15:22, in part 5).

## Part 5 of 6 (01:15:22 to 01:34:41)

This part finishes Example 4 (Sports or Not Sports) of Naive Bayes for text classification. The instructor goes back and forth between the formula slide (slide 20), the word table (slide 22) and the smoothed numbers (slide 26), and shows how each piece of the Laplace-smoothed formula $P(t_i \mid c) = \frac{N_{ic} + 1}{N_c + T}$ is read off the data: $N_{ic}$ by counting one word in one class, $N_c$ by counting all the words of the class (11 for Sports), and $T$ by counting the different words in all the training sentences (14). He compares the two final numbers and puts the sentence in Sports. Students ask whether smoothing is needed when no count is zero, how the vocabulary size is counted, what the prior $P(\text{Sports})$ is, and whether picking the larger posterior is a "max function". Example 5 (movie reviews, slide 27) is skipped as the same kind of problem. After a question about permutations and combinations in past papers, the second deck "Session 5" is opened and random variables begin (slide 28). Week 4's slides stop at the Naive Bayes four steps (week 4 slide 25), so the slides in this part (20 to 28) have no week 4 match.

### How to use the text-classification formula: counting $N_{ic}$ and $N_c$

[01:15:22] [slide 20] The instructor says the important thing now is how to use the formula. The first part, $P(c \mid d) = \frac{P(c)\,P(d \mid c)}{P(d)}$, comes straight from Bayes' theorem, and it leads to $P(c \mid d) \propto P(c) \prod_{i=1}^{k} P(t_i \mid c)$. The question is how to compute $P(t_i \mid c)$ [heard: "probability of TYAGI given C"]. In the numerator, $N_{ic}$ [heard: "NIC"] is the number of times the word $t_i$ appears in the documents of class $c$; "documents" here means all the training sentences of that class.

[01:16:02] [slide 22] He takes the first category, Sports, and the word "a". In "A great game" it occurs once; in "Very clean match" not at all; and in "A clean but forgettable game" once more.

[Instructor asks] How many times does "a" occur in the Sports sentences?
[Class] Two times.

So $N_{ic} = 2$ for "a" in Sports, which is the 2 in the table entry $2/11$.

[01:16:20] [slide 20, then slide 22 from 01:17:04] Next, where does the 11 come from? $N_c$ is the total number of words (terms) in the documents of class $c$.

[Instructor asks] How many words are there in the Sports category?
[Class] One student says four.

The instructor counts the words of the three Sports sentences one by one, up to 11: "A great game" (3), "Very clean match" (3), "A clean but forgettable game" (5). So $N_{\text{Sports}} = 11$ and, without smoothing, $P(a \mid \text{Sports}) = \frac{2}{11}$.

[01:17:13] [slide 20 from 01:17:42] But $\frac{2}{11}$ is not what the formula asks for: the table on slide 22 has not taken Laplace smoothing into account. Laplace smoothing means adding 1 to each count in the numerator, and adding $T$ to the denominator. Here he first says $T$ is the number of unique words "in that category", then corrects himself a minute later (see below): $T$ is the number of unique words in the whole training data.

### Applying the smoothing: add 1 to every count

[01:18:12] [slide 24 on screen at about 01:18:10, then slide 25 at 01:18:22 and slide 26 from 01:18:30] Before smoothing the product is not usable, because one count is zero ($P(\text{close} \mid \text{Sports}) = 0/11$). Whether a zero appears in one place or not in others, he says, just use the formula $\frac{N_{ic} + 1}{N_c + T}$. With Laplace smoothing one adds 1, or in general a constant $k$, to every count. So in the numerators: for "a" in Sports $2 + 1$, and everywhere else likewise, $0 + 1$, $1 + 1$, $2 + 1$. The denominator's $N_c$ has already been found (11 for Sports, 9 for Not Sports).

[01:18:50] [slide 20 from 01:19:06] What about $T$? He says capital $T$ [heard: "capital D"] is the number of unique words in the entire vocabulary, that is, in all the training sentences together. [Note for the writer: this is the right reading, and it agrees with slide 25 (the list of 14 words) and slide 26 ($11 + 14$ and $9 + 14$). His first phrasing at 01:17:13, "unique words in that category", was a slip: $T$ is the same for both classes.]

### [Q] Is smoothing needed when no count is zero?

[Q] [01:19:25] [slide 21 from 01:19:18] A student asks whether Laplace smoothing has to be added even when there is no zero, or only when a zero is there.
[A] The instructor says that in the examination the question will say clearly whether to use Laplace smoothing or not. In practice, in real-life use, it is used whenever a zero is there; if there is no zero there is no need to trouble yourself with it. The formula on the slide includes it as a general formula because, with documents, it is very likely that some word does not occur in some class. But if no zero is there, there is no need to add 1.

[Q] [01:20:26] [slide 22 from 01:20:10] The same student asks whether the end result would be any different if there is no zero and smoothing is added anyway.
[A] The instructor says it is theoretically proved that adding 1 to each count, even when smoothing is not needed, does not affect the final result, that is, the final decision (which class wins). The class does not go into that depth, but that is why smoothing is used with confidence. [Note for the writer: this is not true in general. Add-one smoothing pulls every estimate towards the uniform value $1/T$, and it pulls a class with few words further than a class with many, so the decision can change even when no count is zero. A small example: one test word $w$, equal priors, vocabulary $T = 10$. Class A has $N_A = 2$ words with $w$ once, class B has $N_B = 100$ words with $w$ 49 times. Without smoothing A wins, $\frac{1}{2} = 0.5 > \frac{49}{100} = 0.49$. With smoothing B wins, $\frac{1+1}{2+10} \approx 0.167 < \frac{49+1}{100+10} \approx 0.455$. The decision usually stays the same when the counts are large, which may be what the instructor meant.]

[Q] [01:21:23] Another student checks: when Naive Bayes is used for text classification, if 1 is added whether or not the table has a zero, there will be no effect on the final result?
[A] The instructor says no effect; there is no need to worry, the formula can be used either way. [Note for the writer: see the note above.]

### Counting $T$, the number of unique words

[01:21:42] [slide 22] Now the instructor counts $T$ on the sentence table and asks the class to catch him if he repeats a word. He goes through the five sentences in order and counts each word only the first time it appears: "A great game" gives 1 to 3; "The election was over" gives 4 to 7; "Very clean match" gives 8 to 10; in "A clean but forgettable game" he leaves out "a" and "clean" (already counted) and adds "but" and "forgettable" (11, 12), "game" is already counted; in "It was a close election" he adds "it" (13), leaves "was", "a" and "election", and adds "close" (14). So there are 14 unique words: $T = 14$.

Checked: the 14 words are a, great, game, the, election, was, over, very, clean, match, but, forgettable, it, close, the same 14 as the list on slide 25.

[01:22:53] So $T$ is the total number of unique words in the given data, and it is what is added to the denominator. Putting it together: the numerator is the number of times the word occurs in that class plus 1; in the denominator, 11 is the number of words that occur in that class (all words, not unique words), and 14 is the number of unique words in the entire data, which he calls the "data document", since $d$ is already the document being classified. For example

$$P(a \mid \text{Sports}) = \frac{2 + 1}{11 + 14} = \frac{3}{25}, \qquad P(a \mid \text{Not Sports}) = \frac{1 + 1}{9 + 14} = \frac{2}{23}.$$

### Comparing the two numbers

[01:23:06] [slide 26] (The time table names slide 25 here, but frames at 01:23:10, 01:23:40 and 01:24:40 show slide 26, the smoothed table.) Only the numerators are computed here, not the denominator $P(d)$. $P(a \mid \text{Sports})$, $P(\text{very} \mid \text{Sports})$ and the others are multiplied (with the prior), and the slide gives $2.76 \times 10^{-5} = 0.0000276$ for Sports and $0.572 \times 10^{-5} = 0.00000572$ for Not Sports. He reads the first as "0.000276". [Note for the writer: a slip in reading; the slide has $0.0000276$, four zeros after the point.]

The full working, with the slide's priors $P(\text{Sports}) = \frac{3}{5}$ and $P(\text{Not Sports}) = \frac{2}{5}$ (sentences):

$$\text{Sports: } \frac{3}{25}\cdot\frac{2}{25}\cdot\frac{1}{25}\cdot\frac{3}{25}\cdot\frac{3}{5} = \frac{18}{390625}\cdot\frac{3}{5} = 4.608 \times 10^{-5} \times 0.6 \approx 2.76 \times 10^{-5}$$

$$\text{Not Sports: } \frac{2}{23}\cdot\frac{1}{23}\cdot\frac{2}{23}\cdot\frac{1}{23}\cdot\frac{2}{5} = \frac{4}{279841}\cdot\frac{2}{5} = 1.429 \times 10^{-5} \times 0.4 \approx 0.572 \times 10^{-5}$$

Checked: both slide numbers are right.

[Instructor asks] Which is bigger?
[Class] The Sports one, the first one.

The first one is bigger: it has only four zeros after the point, the second has five. So "A very close game" is put in the Sports category.

### How to remember the formula

[01:24:24] [slide 20 from 01:24:54] The main thing, the instructor says, is how to use the formula. It is easy to remember: $P(c \mid d) = \frac{P(d \mid c)\,P(c)}{P(d)}$, and $P(d)$ need not be calculated, because for the given document $d$ it is the same for every category. The other category uses the same formula. Because $d$ is made of $k$ words $t_1, t_2, \ldots, t_k$, each $P(t_i \mid c)$ has to be calculated separately and the results multiplied. For each one, Laplace smoothing is used, and the formula to remember is

$$P(t_i \mid c) = \frac{N_{ic} + 1}{N_c + T},$$

where $N_{ic}$ is the number of times the particular word $t_i$ occurs in category $c$; $N_c$ is the total number of words in that category (11 for Sports); the $+1$ is for Laplace smoothing [heard: "Laplace Multi", and earlier "Laplace smoothie"]; and $T$ is the number of unique words in the whole data.

### [Q] How is the vocabulary size counted?

[Q] [01:26:25] [slide 21 from 01:26:32] A student asks how to identify the unique words for $T$.
[A] The instructor says "unique" means a word is counted the first time it is seen and not again. For example "a" is in the first sentence, so it is counted once, and when "a" appears again later it is not counted. He counts along the sentences once more: one, two, three, ..., ten, and at the next "a" he does not go to 11 because "a" is already counted; "clean" too is already counted and is not counted again.

[Q] [01:27:18] The same student asks why one occurrence of a word is counted and not the other.
[A] Another student says they are counting words. The instructor agrees: either occurrence can be the one counted, and the total is the same.

[Q] [01:27:50] Another student asks: "a" appears twice, so it is not distinct; is "a" removed from the count completely, or counted once?
[A] The instructor says it is counted once; it is not removed completely. The student adds that "a" is one word, "great" another and "game" another, so the first sentence gives a count of 3. The instructor then restates the first student's question as he understands it: in Laplace smoothing 1 is added to every count in the numerator, so why is something else added in the denominator? He says the derivation of the formula is not being given in this course.

[Q] [01:28:48] The first student asks to go back to the formula slide [slide 20 from 01:28:52], and asks what "vocabulary size" means for $T$ and how it is computed.
[A] The instructor says vocabulary size is simply the number of unique words, sometimes shortened to [unclear: "vocab"; heard: "this word bad"]. In a dictionary no word is repeated: a vocabulary means the unique words.

[Q] [01:29:47] A student checks: so basically duplicates are removed?
[A] Exactly.

[Q] [01:29:52] Another student restates: remove all duplicates and count how many words are left, and that is $T$; and the count is taken only from the examples given.
[A] The instructor agrees: everything is concluded from the given data only.

[Q] [01:30:13] The student asks: if a word appears that is outside the vocabulary, is it counted as zero?
[A] The instructor says no: such a word is not considered. Only the given data is considered. [Note for the writer: dropping words that never appear in the training data is the usual practice. Note that smoothing as written would otherwise give such a word $\frac{1}{N_c + T}$ in every class.]

### [Q] What is the prior $P(\text{Sports})$?

[Q] [01:30:28] [slide 27 at 01:29:46, then slide 22 from 01:29:58] A student asks to scroll back to the problem, and asks what $P(\text{Sports})$ would be here [heard: "P of yes", "P of SS", "PF Yes"]: is it the count of Sports words divided by the total number of words?
[A] The instructor says yes, exactly. A student says $\frac{11}{20}$, and the instructor agrees: $\frac{11}{20}$. [Note for the writer: the slide's $2.76 \times 10^{-5}$ uses $P(\text{Sports}) = \frac{3}{5}$, the share of sentences (3 of the 5 training sentences are Sports), which is the usual prior in Naive Bayes text classification: the fraction of documents in the class. The instructor's $\frac{11}{20}$ is the share of words (11 of the 20 training words). With $\frac{11}{20}$ and $\frac{9}{20}$ the two numbers become $4.608 \times 10^{-5} \times 0.55 \approx 2.53 \times 10^{-5}$ for Sports and $1.429 \times 10^{-5} \times 0.45 \approx 0.643 \times 10^{-5}$ for Not Sports, so the answer is still Sports.]

### [Q] Without a zero, is the plain formula enough?

[Q] [01:31:19] [slide 27 from 01:31:18] A student asks: if the data table has no zero value, is there any need to add 1 to the numerator and the number of unique words to the denominator?
[A] The instructor says no need; the first (unsmoothed) formula is enough. As someone asked earlier, even if Laplace smoothing is applied when it is not required, he says it creates no problem: the same conclusion comes out. [Note for the writer: see the note at 01:20:26; the decision can change in some cases.]

[Q] [01:32:00] Another student checks: in that case the denominator does not need the added $T$ either?
[A] No, nothing is added.

### [Q] Is the decision rule a "max function"?

[Q] [01:32:07] A student asks whether for this type of model the "activation function" is simply a max function: two values are calculated (spam or not spam), and whichever is higher is taken.
[A] The instructor agrees: whichever value is higher decides the category; it is a max function. Once the class becomes familiar with these problems, they will see that all of them rest on two things: Bayes' theorem, and this max function. [Note for the writer: in Naive Bayes this is called the decision rule: choose the class with the largest posterior, $\hat{c} = \arg\max_c P(c) \prod_{i} P(t_i \mid c)$ (the maximum a posteriori, or MAP, class). "Activation function" is a neural-network term and does not belong here.]

### Logistics and what is skipped

[01:32:55] [the meeting window, then a file window from 01:32:14] The instructor says he will now go on to today's topic. Only about 20 minutes are left in today's class, and he will cover what he can.

- Logistics: there is a reserve class; the 8th class is the last class before the mid-semester exam, and he will try to finish the material before then. [unclear: the exact wording about "the last class" and the reserve class]

[Q] [01:33:29] A student says Example 5 was not discussed.
[A] The instructor says it is the same kind of problem as Example 4, so he left it out; many problems are of the same type and students can work them on their own. (Example 5 is the movie-review table on slide 27.)

[Q] [01:33:53] A student asks a question outside Bayes and Naive Bayes: past question papers have some questions on permutations and combinations; are those coming later?
[A] The instructor says yes, sometimes such questions come, and permutations and combinations will come into the picture. He will do and explain those problems in class.

### Random variables: the definition

[01:34:35] [slide 28, from 01:33:26] The new concept today is the **random variable**. A random variable is a variable that takes numerical values associated with the random outcome of an experiment (a random experiment), where one numerical value is assigned to each sample point. He begins to show how a random variable is defined, "for example ...".

(The part ends here, mid-sentence, as the instructor starts an example of a random variable.)

## Part 6 of 6 (01:35:22 to 02:00:09)

This part is the second half of the new deck, "Session 5". The instructor finishes the idea of a random variable with three examples (one die, two dice, a coin), names the two types of random variable (discrete and continuous), and separates a random variable from its probability distribution, working out $P(X = 1)$ for one die, for two dice and for a coin on a blank slide he added. Students ask several questions on what $X = 1$ means. He then gives the two conditions a discrete probability function must meet, the discrete uniform distribution, and the driving test example, which he checks is a valid probability function. He ends with mathematical expectation, writing out $E(X)$ for one die, and stops there because he has another class. The slides on screen are 28 to 34. The part opens mid-explanation of slide 28, carried on from part 5.

### A random variable: one die, two dice, a coin

[01:35:22] [slide 28] The instructor throws a die. The sample space contains the values that can come up: 1, 2, 3, 4, 5 or 6, any one of the numbers [on screen: ink on slide 28, "Throw a die" and $S = \{1, 2, 3, 4, 5, 6\}$]. He reads the definition again: a random variable is a variable that assumes numerical values associated with the random outcome of an experiment. He calls the random variable $X$ and writes $X = 1$, $X = 2$, $X = 3$, $X = 4$, $X = 5$, $X = 6$ down the slide [on screen: the six values joined by a brace, "Random var." underlined]. Here he associates each outcome directly with the same number, since the outcomes of a die are already numbers.

[01:36:30] Then he throws two dice.

[Instructor asks] How many values will the random variable take, when a die is thrown two times?

[Class] Students call out "two", "six", "zero", "two power n", and then "thirty-six".

[01:36:52] The instructor first says "2 to the power N, no", then works it out: each of the six faces of the first die, 1, 2, 3, 4, 5, 6, can be combined with each of the six faces of the second [on screen: two rows "1 2 3 4 5 6" joined by lines, and "36" circled], so there are 36 outcomes and $X$ can take 36 values. The outcomes are pairs such as $(1, 1)$, $(1, 2)$ and $(2, 1)$ [on screen: "2 dice", $(1, 1)$ circled with an arrow to 1, "36" circled, and a short list $(1, 2) - 3$, $(2, 1) - 4$ under a brace].

[Note for the writer: two dice give $6 \times 6 = 6^2 = 36$ outcomes; in general $n$ dice give $6^n$. $2^n$ is the count for $n$ coins (two outcomes each), so the "2 to the power N" called out here does not fit dice. The instructor drops it and settles on 36.]

[01:37:27] He stresses that a pair like $(1, 1)$ is an outcome and is not itself the random variable. The random variable assigns a number to each outcome: he calls $(1, 1)$ "1", the next "2", the next "3", "4" and so on. A random variable is a variable that assumes numerical values, so a number has to be assigned. For one die the outcomes were already numbers, so he assigned the same numbers; for two dice he assigns 36 numerical values, one per outcome. $(1, 2)$ and $(2, 1)$ are different outcomes and get different numbers: in $(1, 2)$ the first die shows 1 and the second shows 2, and in $(2, 1)$ the other way round.

One more example: throwing a coin. The outcomes are head or tail, which are not numbers, so numerical values must be assigned: 1 to one side and 0 to the other [on screen: "Head, Tail" and "X: 0 1" at the bottom left, "Coin" underlined at the bottom right]. So the coin gets two numerical values and two dice get 36.

[01:38:30] To sum up: for each outcome of a random experiment, a numerical value is associated with it, and that is a random variable.

### Two types: discrete and continuous

[01:38:30] [slide 28, then slide 29 from 01:39:00] There are two types of random variable: discrete and continuous. The instructor describes a discrete random variable as taking integer values, countable ones such as 5, 6 and so on. All the examples so far (one die, two dice, a coin) are discrete, because they are just numbers.

[Note for the writer: the slide's definition is the precise one: a discrete random variable takes a countable number of values. They are often integers, but need not be; what matters is that they can be listed. The slide's examples are the number of steps to the top of a tower and the number of heads when two coins are tossed together.]

[01:39:30] [slide 29] A continuous random variable takes real numbers, not just integers: weight, height, temperature and so on. For example, the probability that a person has a height of 130.6 centimetres [unclear: "130. 6 centimetre"; possibly 136 cm, and "the fireman" is probably "a person"]: such values are real numbers. The class will study discrete and continuous random variables in depth later; both are very important. Today the class concentrates only on discrete probability distributions.

### A random variable and its probability distribution are different

[01:39:30] [slide 29, then slide 30 from 01:40:12, slide 28 from 01:40:50] The instructor says a random variable and a probability distribution are two different things. [01:40:32] A random variable comes from the outcomes of a random experiment, the elements of the sample space: for one die, 1, 2, 3, 4, 5, 6. Each outcome is associated with a numerical value; the same is done for two dice or any other random experiment. That is the random variable. Then, for each value of the random variable, $X = 1$, $X = 2$, $X = 3$, $X = 4$, $X = 5$, a probability can be associated.

[Instructor asks] Throwing one die, what is $P(X = 1)$, the probability that the outcome is 1?

[Class] One student says one by thirty-six, another says 1, and several say one by 6.

[01:41:38] The instructor answers $\frac{1}{6}$. In the same way all of them are $\frac{1}{6}$: $P(X = 2) = \frac{1}{6}$, $P(X = 3) = \frac{1}{6}$, and so on.

[Q] [01:41:50] A student asks whether, with two dice, this is the probability of getting one on both.

[A] No: this question is only for one die. The same can be asked for two dice too.

[01:41:59] The instructor adds that a random variable need not be defined only by numbering the outcomes one by one. For example, throwing two dice, $X$ can be the sum: the probability that the sum you get is $k$ [on screen: later written on slide 29 as "$P(X = \text{Sum})$"].

[Q] [01:42:31] [slide 29 from 01:42:14] A student says they are a little confused: one die gives 1, 2, 3, 4, 5, 6, and each event should be associated with the random variable, so the probability of getting one is the random variable being 1. For two dice, each event in the sample space would have to be associated with one value of the random variable. Is that right?

[A] Yes: each one is associated with one number. The random variable is a function, and you give it values.

[Q] [01:43:25] The same student asks: rather than asking "what is the probability of getting $(1, 1)$ when two dice are thrown", can we simply ask "what is the probability that the random variable $X$ is 1"? Is it another way of saying the same thing?

[A] Exactly.

### Worked on a blank slide: two dice and a coin

[01:43:41] [slide 31] The instructor writes the outcomes of two dice on a blank slide he added: $(1, 1)$; then $(1, 2)$, $(2, 1)$; then $(1, 3)$, $(3, 1)$, $(2, 2)$; then, for a total of 5, $(1, 4)$, $(2, 3)$, $(3, 2)$, $(4, 1)$; and so on. One could write $X = 11$ for $(1, 1)$, but a random variable is always taken to be a numerical value, so he associates 1 with $(1, 1)$, 2 with the next, 3 with the next, 4, 5 and so on [on screen: "Two dice." and a list $(1, 1) - 1$, $(1, 2) - 2$, $(2, 1) - 3$, $(1, 3) - 4$, $(2, 2) - 5$, $(3, 1) - 6$, then $(1, 4)$, $(2, 3)$, $(3, 2)$, $(4, 1)$ without numbers yet, each "$= X$", and "36" circled at the bottom]. So $X = 1$ is the outcome $(1, 1)$, $X = 2$ is the next outcome, and so on. This is a function defined on the outcomes of the random experiment, and its values are all numbers.

[Note for the writer: on the slide the order is $(1, 1)$, $(1, 2)$, $(2, 1)$, $(1, 3)$, $(2, 2)$, $(3, 1)$, a slightly different order from the one he says aloud, but both go through the outcomes by their sum (2, then 3, then 4, then 5). The order is only a labelling and changes nothing.]

[Instructor asks] [01:44:45] What is $P(X = 1)$ here, where 1 is the number associated with $(1, 1)$?

[Class] One by thirty-six.

[01:45:17] There are 36 outcomes, so $P(X = 1) = \frac{1}{36}$ [on screen: $P(X = 1) = \frac{1}{36}$, underlined]. This is the probability distribution. The random variable is a function; the probability is then defined on the values the random variable takes: the probability that it takes 1, that it takes 2, and so on.

The coin again: call tail 1 and head 0 [on screen: "Tail 1", "Head 0"]. Then $P(X = 1)$, the probability that a tail occurs, is $\frac{1}{2}$, and $P(X = 0)$ is also $\frac{1}{2}$ [on screen: $P(X = 1) = \frac{1}{2}$, $P(X = 0) = \frac{1}{2}$]. [01:46:04] The assignment of numbers is the random variable; these probabilities are the probability distribution. The two must not be confused.

Checked: $P(X = 1) = \frac{1}{36}$ for one of 36 equally likely outcomes, and $\frac{1}{2}$ for each side of a fair coin.

[Q] [01:46:20] A student asks whether $P(X = 1)$ is $\frac{6}{36}$.

[A] No. The instructor is not counting how many ones occur. He assigns one number to one outcome: $P(X = 1)$ is the probability that this one outcome occurs, which means both dice show 1, the first die shows 1 and the second die shows 1. It is not about how many ones there are. These numbers are being assigned; that assignment is the function.

[Note for the writer: $\frac{6}{36}$ would be the probability that the first die (or the second) shows a one, since 6 of the 36 pairs start with 1. That is a different event. With the labelling used here, $X = 1$ names the single outcome $(1, 1)$, so its probability is $\frac{1}{36}$.]

[Q] [01:47:18] A student asks whether the numbers could just as well be 100, 101, 102, so it is not necessary to start from 1.

[A] Anything can be assigned; this is only a notation, because the random variable is a function.

### Discrete probability distributions: the two conditions

[01:47:38] [slide 30 from 01:47:30] The instructor turns to the probability distribution: a probability for a random variable. He reads the slide: the probability distribution for a random variable describes how probabilities are distributed over the values of the random variable. To check that a function given on a random variable is a probability distribution, check two conditions:

$$f(x) \ge 0,$$

$$\sum f(x) = 1,$$

that is, each value of the function is at least 0, and all the probabilities added together give 1. These are the two things to check. (Later, at 01:51:30, he writes "$1 \ge$" in front of the first condition on this slide, making it $1 \ge f(x) \ge 0$.)

### The discrete uniform distribution

[01:48:00] [slide 30, then slide 32 from 01:48:26] Suppose there are $n$ outcomes [heard: "N things", "N events"], and the probability of each is $\frac{1}{n}$. That is called the uniform probability. For example, throwing a die: $X = 1$, $X = 2$, $X = 3$, $X = 4$, and so on, each with probability $\frac{1}{6}$, because there are 6 outcomes. This is the uniform probability distribution: $f(x) = \frac{1}{n}$, where $n$ is the number of values the random variable can take, and here $f(x) = \frac{1}{6}$ for $x = 1, 2, 3, 4, 5, 6$.

### Example: a driving test

[01:48:45] [slide 33 from 01:49:08] A student takes one, two or three attempts to pass a driving test, with probability function

$$f(x) = \frac{4 - x}{6}, \qquad x = 1, 2, 3.$$

The question is whether this is a probability function, a probability distribution. The random experiment is a student being tested for driving, and it has three outcomes: the student passes at the first attempt, at the second, or at the third. The random variable takes 3 values: $X = 1$ means the student passes at the first attempt itself, and so on.

[01:50:08] [slide 34 flashed on screen for a few seconds at 01:49:52, then slide 33 again] He works out each value:

$$P(X = 1) = \frac{4 - 1}{6} = \frac{3}{6} = \frac{1}{2},$$

$$P(X = 2) = \frac{4 - 2}{6} = \frac{2}{6} = \frac{1}{3}.$$

[Q] [01:50:41] A student asks where the formula came from.

[A] It is given in the problem: $\frac{4 - x}{6}$ is given.

[01:50:54] The three outcomes are given too: the student can pass at the first, second or third attempt. So for the third attempt,

$$P(X = 3) = \frac{4 - 3}{6} = \frac{1}{6}.$$

How do we know this is a probability distribution? First condition: every value is greater than or equal to 0 and less than or equal to 1 [on screen: "$\le 1$" beside each of the three values on slide 33; and at 01:51:30 a short switch to slide 30, where he writes "$1 \ge$" before $f(x) \ge 0$]. Second condition: adding all the probabilities must give 1:

$$\frac{1}{2} + \frac{1}{3} + \frac{1}{6} = \frac{3 + 2 + 1}{6} = \frac{6}{6} = 1.$$

[heard: "6-3. Plus 2 + 1", for the common denominator 6 and the numerators 3 + 2 + 1.] So adding all the probabilities gives 1, and this is a valid probability distribution.

Checked: right. $\frac{1}{2} + \frac{1}{3} + \frac{1}{6} = \frac{3}{6} + \frac{2}{6} + \frac{1}{6} = 1$, and each value lies between 0 and 1.

[01:51:55] In the exam too, a function like this will be given. Put each value of the random variable ($X = 1$, $X = 2$, $X = 3$) into it, check that each result is at least 0 and at most 1, and check that all the probabilities add to 1. That is why it is a probability distribution.

[Q] [01:52:57] [slide 34 from 01:52:44, slide 33 again from 01:53:04] A student asks how to get the probability distribution function in the first place. The student adds that since this is about a probability distribution function it must be for discrete values, not a continuous random variable, and they do not know how to get this function for any event.

[A] It depends on the situation: throwing a die, for example, gives the uniform distribution. Continuous ones are not being discussed here. How to choose the probability distribution function for a given situation is an in-depth study the class will do later. There are many distributions, and the class will study them all: binomial, Poisson, the normal distribution (a continuous distribution), Student's t distribution. Building a probability distribution from scratch is difficult, so ready-made probability distribution functions exist (binomial, Poisson and many more), and one has to see which one fits the problem. The student says it has to be looked at case by case; the instructor agrees, and says this is something to practise.

### Mathematical expectation

[01:55:01] [slide 34 from 01:54:56] Next, mathematical expectation. Expectation means average, or mean: all the same thing.

[01:55:07] A student says "Sir, I have a question", but does not go on, and the instructor continues.

[01:55:12] Given a random variable $X$, its expectation is the sum, over all values $x$ of the random variable $X$, of $x$ times $f(x)$, where $f(x)$ is the probability distribution function:

$$E(X) = \mu = \sum_{x} x\, f(x)$$

[on screen: ink beside the slide's formula, $\sum x\, f(x)$, then at the top right $\sum_{x \in X} x\, f(x)$ with an arrow from $f(x)$ to "Prob dist fn"].

The example is throwing one die [on screen: "One die" underlined]. The random variable can take six values here. So

$$E(X) = 1 \cdot P(X = 1) + 2 \cdot P(X = 2) + 3 \cdot P(X = 3) + 4 \cdot P(X = 4) + 5 \cdot P(X = 5) + 6 \cdot P(X = 6),$$

where $P(X = 1)$ is $f(1)$, and so on: these are the values the random variable can take, each times its probability.

[Instructor asks] [01:56:19] Throwing a die, what is $P(X = 1)$?

[Class] One by 6.

[01:57:03] Each probability is $\frac{1}{6}$, a uniform probability. Taking $\frac{1}{6}$ out as a common factor:

$$E(X) = (1 + 2 + 3 + 4 + 5 + 6) \times \frac{1}{6}$$

[on screen: this line, underlined, at the bottom left of slide 34]. This is the expectation of $X$, and it can be simplified. Now one can see why average, mean and expectation are one and the same: this is taking the average of the six numbers [heard: "the five or six numbers"], adding them and dividing by 6.

[Note for the writer: the instructor stops before the number. $E(X) = \frac{21}{6} = 3.5$. Note that 3.5 is not a face of the die: the expected value need not be a value the random variable can take. For the driving test on slide 33, not computed in class, $E(X) = 1 \cdot \frac{1}{2} + 2 \cdot \frac{1}{3} + 3 \cdot \frac{1}{6} = \frac{3 + 4 + 3}{6} = \frac{5}{3} \approx 1.67$ attempts.]

[01:57:14] He stops here and will continue with mathematical expectation and variance in the next class; he has another class now. The rest of slide 34 is not discussed in this lecture: $E(aX) = aE(X)$, $E(X + b) = E(X) + b$, the open question "Therefore, $E(aX + b) = ?$", $E(X/Y) \ne \frac{E(X)}{E(Y)}$, and $E(X \cdot Y) \ne E(X) \cdot E(Y)$ unless $X$ and $Y$ are independent. [Note for the writer: the answer to the slide's question is $E(aX + b) = aE(X) + b$.]

### Questions at the end, and logistics

[Q] [01:58:03] A student asks the instructor to upload this deck (the PPT); it has not been uploaded yet.

[A] He will upload this fifth deck.

Logistics: the Session 5 slides are not yet uploaded; the instructor says he will upload them. Expectation and variance continue next class.

[Q] [01:58:34] A student asks what small $x$ stands for: is it a value?

[A] It is a value, the value the random variable takes. He can also write it as $X = x$: the sum is $x$ times $P(X = x)$ [on screen: "$X = x$" and "$P(X = x)$" added above the circled formula at the top right of slide 34]. If the notation $x f(x)$ is confusing, write it this way; $x f(x)$ is the notation people usually prefer.

$$E(X) = \sum_{x} x\, P(X = x)$$

[Q] [01:59:05] The student checks: so small $x$ is the random variable and capital $X$ is the expected value?

[A] No: capital $X$ is the random variable, and $E(X)$ is the expectation of the random variable $X$ that is being calculated. Small $x$ is a value it takes.

[Q] [01:59:24] The student asks the instructor to repeat the example from the start of the lecture, the $2(2^n - 1) + 1$ count of parameters (slide 10).

[A] He has another class now. He will start the next class with it; or the student can send him an email, and he will explain it neatly and send it back.

[02:00:00] The instructor thanks the class and the lecture ends. (End of the transcript.)
