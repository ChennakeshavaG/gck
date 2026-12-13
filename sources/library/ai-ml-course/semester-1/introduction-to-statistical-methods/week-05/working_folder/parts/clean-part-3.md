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
