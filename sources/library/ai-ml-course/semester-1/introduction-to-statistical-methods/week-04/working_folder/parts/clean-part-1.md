## Part 1 of 6 (00:00:09 to 00:13:26)

This part opens lecture 4. After a short recap of lecture 3 (conditional probability, independent events, the law of total probability), the instructor shows the session plan (slide 01) and then the statement of Bayes' theorem (slide 02). He asks the class to read the formula: the numerator is $P(A \cap E_i)$, the denominator is $P(A)$, so the formula is the definition of $P(E_i \mid A)$. He then asks what is assumed here that was not assumed in the law of total probability, and the answer is that the events $E_i$ are no longer exhaustive: they only need to cover $A$. He writes last week's proof of total probability on slide 02 (for an event $B$) and starts to change it into a proof for $A$. Students ask about the denominator and about the picture on the slide. The part ends with the instructor leaving the slide show to fix his pen cursor. The greetings, a student's unmuted chatter and the screen sharing are left out.

### Recap of lecture 3

[00:00:20] [Instructor asks] What was discussed in the last class?

[00:00:36] [Class] Conditional probability, independent events and the law of total probability [heard: "low total probability"].

[00:00:42] The instructor agrees and says the important one is the law of total probability, together with conditional probability and independent events. Today's class continues from there with a new theorem, Bayes' theorem.

### The session plan

[00:01:42] [slide 01] [on screen: the session plan table. Contact session CS-4: "Bayes theorem (with proof), Introduction to Naïve Bayes concept", references T1 and T2. HW: "Problems on Bayes theorem", references T1 and T2.]

Course logistics: session 4 covers Bayes' theorem with its proof and an introduction to Naive Bayes; the homework is problems on Bayes' theorem, from the two course textbooks T1 and T2.

The instructor says the class will prove Bayes' theorem, and the proof is very simple, as the proof of the total probability theorem was. The applications of Bayes' theorem are very many: prediction and forecasting, where historical data is used to forecast something. The class will see some of this today.

### Statement of Bayes' theorem

[00:01:42] [slide 02] The instructor reads the statement. Suppose $E_1, E_2, \ldots, E_n$ are mutually exclusive events of a sample space $S$ such that

$$P(E_i) > 0 \quad \text{for } i = 1, 2, 3, \ldots, n,$$

that is, every one of them has positive probability and none has probability 0. Let $A$ be any arbitrary event of $S$ such that $P(A) > 0$, and one more condition, the additional condition here:

$$A \subseteq \bigcup_{i=1}^{n} E_i,$$

so $A$ is contained inside the union $E_1 \cup E_2 \cup \cdots \cup E_n$. Then the conditional probability of $E_i$ given $A$ (he stresses: $E_i$ given $A$, not $A$ given $E_i$) is

$$P(E_i \mid A) = \frac{P(E_i)\,P(A \mid E_i)}{\sum_{i=1}^{n} P(E_i)\,P(A \mid E_i)}.$$

[Note for the writer: the slide prints the condition as "$P(E_i)) >)0$", with stray brackets; it means $P(E_i) > 0$. The slide title is spelled "BAYE'S THEOREM".]

[00:03:30] He gives a way to remember the numerator: you reverse the conditional probability. On the left $E_i$ is before the bar and $A$ after it; in the numerator it is $P(A \mid E_i)$ times $P(E_i)$. The denominator is the total probability, here the probability of $A$.

[Instructor asks] What are we assuming more here, and what are we not assuming that we did assume in the total probability theorem?

[00:04:31] [Class] The denominator is the probability of $A$.

[00:04:35] The instructor says that is true and a very good observation. [Instructor asks] What is the numerator?

[00:04:50] [Class] The probability of $A \cap E_i$.

[00:04:52] He agrees. [Instructor asks] What is $P(A \cap E_i)$ divided by $P(A)$?

[00:05:17] [Class] The probability of $A$ given $E_i$.

[00:05:22] The instructor says no, the other way. The denominator is $P(A)$, so

$$\frac{P(E_i \cap A)}{P(A)} = P(E_i \mid A).$$

So the formula is very straightforward: by the definition of conditional probability the left side is $P(A \cap E_i) / P(A)$, and the right side writes the numerator and the denominator out. [Note for the writer: the numerator uses the multiplication rule, $P(A \cap E_i) = P(A \mid E_i)\,P(E_i)$, and the denominator is $P(A)$ written by total probability. The proof on the blank slides 03 to 05, in the next part, does exactly this.]

### What changes from the law of total probability

[00:05:29] The instructor repeats his question: what was assumed in total probability that is not assumed here, and what is assumed here in addition?

[00:06:19] [Class] The events are exclusive.

[00:06:22] The instructor says mutually exclusive is assumed in both: it is already assumed here.

[00:06:29] [Class] In the law of total probability the events are also exhaustive.

[00:06:33] The instructor agrees: that is the difference. Here he does not assume that the events are exhaustive. In total probability the sample space is the whole union,

$$S = \bigcup_{i=1}^{n} E_i,$$

but here he assumes only that $A$ is contained inside the union, $A \subseteq \bigcup_{i=1}^{n} E_i$. That is enough to give

$$P(A) = \sum_{i=1}^{n} P(A \cap E_i).$$

[Note for the writer: he said "summation of probability of $E_i$ in the probability of $A$ intersection $E_i$", which mixes the two forms. The two correct forms are $P(A) = \sum_{i=1}^{n} P(A \cap E_i) = \sum_{i=1}^{n} P(A \mid E_i)\,P(E_i)$, as written on slides 03 and 04.]

The proof is exactly the same as the one done for total probability, with one change: there the events were exhaustive; here the proof uses only that $A$ is contained in $\bigcup_{i=1}^{n} E_i$.

[Instructor asks] Do you remember how the proof of total probability started?

[00:07:37] [Class] With $B \cap S = B$.

[00:07:45] The instructor agrees. There the proof started from the sample space: $B = B \cap S$, because $S$ is the whole sample space, and then $S$ was written as $\bigcup_{i=1}^{n} E_i$. Here the proof will start from $P(A)$, which is the denominator. He opens his tablet to write. [unclear: "at a store", while he sets up the pen]

### [Q] Is the denominator the total probability?

[Q] [00:08:54] A student asks whether, in Bayes' theorem, the total probability is in the denominator.

[A] [00:09:00] Not the total probability in general: it is the total probability for this particular event $A$. $A$ is an arbitrary event, and the denominator is $P(A)$ for that particular event. He says he will write it out and explain, and then it will be clear at once.

### Last week's proof of total probability, rewritten for $A$

[00:09:42] [slide 02] The instructor writes the proof of total probability on the left of slide 02, in red ink, as it was done last week with an event $B$ [on screen: the ink is written between about 00:09:40 and 00:10:40]. In total probability the events fill the sample space:

$$\bigcup_{i=1}^{n} E_i = S.$$

For any event $B$, since $B$ is contained inside $S$, start from $B = B \cap S$. [on screen: on the right he draws a large circle labelled $S$ with a small circle $B$ inside it.] Then replace $S$ by the union:

$$B = B \cap S = B \cap \left[\bigcup_{i=1}^{n} E_i\right] = \bigcup_{i=1}^{n} (B \cap E_i),$$

and so

$$P(B) = \sum_{i=1}^{n} P(B \cap E_i).$$

[00:10:45] He first says this "is equal to probability of $B$ given $E$ divided by, sorry, $E$ given $B$ divided by probability of $B$", then corrects himself to the result of total probability:

$$P(B) = \sum_{i=1}^{n} P(B \mid E_i)\,P(E_i).$$

[on screen: on the right, under the circles, $P(B) = \sum_{i=1}^{n} P(B \mid E_i)\,P(E_i)$, ringed.] [Note for the writer: the false start mixes up a conditional probability with the sum. The step that gives the final line is the multiplication rule for each term, $P(B \cap E_i) = P(B \mid E_i)\,P(E_i)$, which follows from $P(B \mid E_i) = P(B \cap E_i)/P(E_i)$. The handwriting at the bottom of the left column, under $\sum P(B \cap E_i)$, is too cramped to read in full.]

That is how total probability was calculated. Here, instead of $S$, what is given is that $A$ is contained inside the union. So the same proof works with a little modification ("just a literary modification", he says): because $A \subseteq \bigcup_{i=1}^{n} E_i$, start straight away from

$$A = A \cap \left[\bigcup_{i=1}^{n} E_i\right].$$

[on screen: he changes the ink on the left. He strikes out "$= S$" in the first line and writes "$A \subseteq$" in front, so it reads $A \subseteq \bigcup_{i=1}^{n} E_i$; he strikes out "$B \cap S$"; he writes $A$ over the $B$s of the next line so that it reads $A = A \cap [\bigcup_{i=1}^{n} E_i]$. The rest of the left column still shows $B$.] [Note for the writer: he said "$A$ can be written as $A$ union $\bigcup E_i$"; it is $A$ intersect the union, $A = A \cap [\bigcup_{i=1}^{n} E_i]$, as he wrote. This holds because $A$ is a subset of the union.]

He says he will open one more page to write the proof in full [heard: "beach"; the proof continues on the blank slide 03 in the next part].

### [Q] Does the picture show the events filling the sample space?

[Q] [00:12:00] A student asks: the picture on the slide (a rectangle cut into strips $E_1, E_2, \ldots, E_n$ with an oval $A$ across them) also seems to show that the union of all the $E_i$ is the sample space, right?

[A] [00:12:07] The instructor says that here it is not exactly the sample space: the proof uses only the fact that $A$ is contained inside the union $\bigcup_{i=1}^{n} E_i$.

[Q] [00:12:30] The student asks again: so $E_1$ to $E_n$ are not the whole sample space?

[A] [00:12:37] The instructor says no: the sample space does not come into the picture here.

[Q] [00:12:55] Another student asks whether the events are a subset of the sample space. The first student adds that the confusion comes from the first line of the statement, which says the $E_i$ are mutually exclusive events of the sample space.

[A] [00:13:04] The instructor says they are mutually exclusive events of the sample space, but not exhaustive. He is not assuming that they are exhaustive here. [Note for the writer: so the $E_i$ are subsets of $S$, but their union need not be all of $S$; it only has to contain $A$. The rectangle in the picture can be read as the union $\bigcup E_i$, with the sample space possibly larger.]

[Q] [00:13:14] The student asks whether he can draw another box outside the rectangle (for the sample space).

[A] [00:13:17] The instructor says yes, definitely, and that he is going to show this.

[00:13:26] [on screen: the instructor has left the slide show; the editor shows slide 02 with its ink kept, and at about 00:13:25 a notification and calendar panel opens at the right.] He says his pen cursor is not working and he will close PowerPoint and open it again. (The part ends here; the share drops from 00:15:40 while PowerPoint is reopened.)
