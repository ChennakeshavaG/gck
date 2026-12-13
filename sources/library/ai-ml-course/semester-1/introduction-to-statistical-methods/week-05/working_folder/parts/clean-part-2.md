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
