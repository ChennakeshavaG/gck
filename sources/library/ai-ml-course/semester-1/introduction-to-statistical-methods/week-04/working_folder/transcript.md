# Transcript: ISM lecture 4 (Introduction to Statistical Methods, week 4, 2026-11-21)

The recording made readable, joined from six cleaned parts. One deck, "ISM_Session 4", is on screen throughout, with blank slides added for handwriting: Bayes' theorem and its proof, five worked examples, Bayes' theorem for hypotheses, Bayesian learning, conditional independence, the product rule for features given the class, and the Naive Bayes slide, shown but not yet taught. Slide numbers are those of `slides.md`. People appear as "the instructor" and "a student".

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

## Part 2 of 6 (00:18:38 to 00:40:58)

This part comes after PowerPoint was closed and reopened. The instructor proves Bayes' theorem by hand on three blank slides he adds to the deck (slides 03, 04 and 05). First he shows how the total probability step changes when the events $E_i$ only cover $A$ instead of the whole sample space; then, after a student asks him to go over it again, he redoes the proof slowly: the denominator $P(A)$ by total probability, the numerator by the multiplication rule, and the formula put together, with a way to remember it. He then starts Example 1 (managers X, Y, Z and a bonus scheme, slides 06 and 07): he fixes the notation, finds the probability that the bonus scheme is introduced ($23/45$), sets up the probability that X was the manager given the bonus, and adds a question of his own: the probability that Z was the manager given the bonus. The share drops for about a minute (00:27:34 to 00:28:38). The part ends mid-answer.

### What changes from the total probability proof

[00:18:50] [slide 02] The instructor goes back to the statement of Bayes' theorem: there are events $E_1, E_2, \ldots, E_n$ [heard: "E one. E, too. Ian"], mutually exclusive, and an event $A$ contained inside their union.

[00:19:22] [slide 03, a blank slide he has added] He compares this with the proof of total probability from last time. There, the union of the $E_i$ was the whole sample space $S$, so any event could be written as itself intersected with $S$, and $S$ replaced by the union:

$$A = A \cap S = A \cap \Big[\bigcup_{i=1}^{n} E_i\Big].$$

Here the $E_i$ need not fill $S$. What is given is only

$$A \subseteq \bigcup_{i=1}^{n} E_i,$$

so one can go straight to the same line: because $A$ sits inside the union, $A$ can be written as $A \cap \big[\bigcup_{i=1}^{n} E_i\big]$. He stresses that this is the only difference between the two proofs. [on screen: slide 03 shows "Total Pr." underlined over the line $A = A \cap S = A \cap [\bigcup E_i]$, then $A \subseteq \bigcup_{i=1}^n E_i$ below it, and at the top right a rectangle cut into strips $E_1, E_2, \ldots, E_n$ with an oval $A$ lying across them.]

[00:20:26] [slide 03] This intersection equals the union of the pieces:

$$A = A \cap \Big[\bigcup_{i=1}^{n} E_i\Big] = \bigcup_{i=1}^{n} (A \cap E_i).$$

Because the $E_i$ are mutually exclusive, the pieces $A \cap E_i$ are mutually exclusive too, so the probability of their union is the sum of their probabilities:

$$P(A) = \sum_{i=1}^{n} P(A \cap E_i) = \sum_{i=1}^{n} P(A \mid E_i)\,P(E_i).$$

The last step uses the definition of conditional probability, $P(A \mid E_i) = \dfrac{P(A \cap E_i)}{P(E_i)}$: multiplying across brings $P(E_i)$ over, so $P(A \cap E_i) = P(A \mid E_i)\,P(E_i)$. [on screen: these lines on slide 03, with $P(A \mid E_i) = \frac{P(A \cap E_i)}{P(E_i)}$ written beside the union, and the final sum underlined.]

[00:21:21] [slide 03, then slide 02 from 00:21:38] He points out that this sum is exactly the denominator in the formula on slide 02.

[Q] [00:21:49] A student says they could not follow and asks the instructor to explain the previous slide again. (A moment earlier, at 00:21:18, a student had said there was a query; it was not stated further.)
[A] The instructor goes back over it, first on slide 02 (the denominator of the formula is $P(A)$, and he wants to show that the sum is equal to $P(A)$), then on a new blank slide, slowly, step by step. The next section is that answer.

### The proof again, slowly: the denominator $P(A)$

[00:22:33] [slide 04, a second blank slide] The aim is $P(E_i \mid A)$. By the definition of conditional probability,

$$P(E_i \mid A) = \frac{P(E_i \cap A)}{P(A)}.$$

He checks that this is clear: it is only the definition. Now he wants to compute the denominator, $P(A)$.

[00:23:37] [slide 04] What is given is that $A$ is contained in $\bigcup_{i=1}^{n} E_i$. He calls that union $D$. Since $A$ sits inside $D$, $A \cap D$ is the same set as $A$, so

$$A = A \cap D = A \cap \Big[\bigcup_{i=1}^{n} E_i\Big].$$

[on screen: $A \subseteq \bigcup_{i=1}^{n} E_i = D$ at the top right (the $D$ written over a struck-out letter), and a circle $D$ drawn with a smaller circle $A$ inside it.] He asks whether everything up to here is clear. Then he uses the set result that union is distributive over intersection [Note for the writer: the law used is that intersection distributes over union, $A \cap (\bigcup_i E_i) = \bigcup_i (A \cap E_i)$; the spoken name has the two operations the wrong way round], which gives

$$A = \bigcup_{i=1}^{n} (A \cap E_i).$$

[00:24:38] [slide 04] The $E_i$ are mutually exclusive, as given in the theorem, and so (as the class saw last time) the sets $A \cap E_i$ are mutually exclusive too. [on screen: "$E_i$'s are mutually exclusive", and below it "$(A \cap E_i)$ m...", unfinished.] He recalls the rule for two events: if $A$ and $B$ are mutually exclusive, $P(A \cup B) = P(A) + P(B)$. Here there are $n$ mutually exclusive sets (call them $D_1, D_2, \ldots, D_n$ if that helps), so the probability of their union is the sum of their probabilities:

$$P(A) = P\Big[\bigcup_{i=1}^{n} (A \cap E_i)\Big] = \sum_{i=1}^{n} P(A \cap E_i).$$

[00:25:40] [slide 04] He checks that this step is clear, then asks for one more formula.

[Instructor asks] What is the formula for $P(A \mid E_i)$?
[Class] $P(A \mid E_i) = \dfrac{P(A \cap E_i)}{P(E_i)}$. [on screen: written at the top of slide 04, beside the first line.]

[Instructor asks] [00:26:52] So what is the formula for $P(A \cap E_i)$?
[Class] [00:27:04] $P(A \mid E_i)$ times $P(E_i)$. The instructor approves, and writes the last line:

$$P(A) = \sum_{i=1}^{n} P(A \mid E_i)\,P(E_i),$$

with a long bracket joining it back to the $P(A)$ in the denominator of the first line: this is what goes in the denominator.

### The numerator, and the formula put together

[00:27:23] [slide 04] For the numerator, $P(E_i \cap A)$, the same formula applies again. (Here the share drops; students say they cannot see the screen, and it comes back at 00:28:38.)

[00:29:10] [slide 04, then slide 05 from 00:29:14] The denominator has been found: $P(A) = \sum_{i=1}^{n} P(A \mid E_i)\,P(E_i)$. For the numerator he does the same thing as before, from the definition of conditional probability:

$$P(A \mid E_i) = \frac{P(A \cap E_i)}{P(E_i)},$$

and multiplying across,

$$P(A \cap E_i) = P(A \mid E_i)\,P(E_i).$$

[00:30:14] [slide 05, a third blank slide] Replacing $P(A \cap E_i)$ in the numerator by $P(A \mid E_i)\,P(E_i)$, and the denominator by the sum, gives

$$P(E_i \mid A) = \frac{P(A \cap E_i)}{P(A)} = \frac{P(A \mid E_i)\,P(E_i)}{\sum_{i=1}^{n} P(A \mid E_i)\,P(E_i)}.$$

This is Bayes' theorem. [on screen: slide 05 with this line, the final fraction underlined and closed with two strokes; top right, $P(A \mid E_i) = \frac{P(A \cap E_i)}{P(E_i)}$ and $P(A \cap E_i) = P(A \mid E_i)\,P(E_i)$.]

[00:30:14] [slide 05] How to remember it: if $E_1, E_2, \ldots, E_n$ are mutually exclusive and $A \subseteq \bigcup_{i=1}^{n} E_i$, then for $P(E_i \mid A)$ you reverse the condition. The numerator is $P(A \mid E_i)$ times $P(E_i)$. The denominator is $P(A)$, which is the sum of all such terms:

$$P(A) = \sum_{i=1}^{n} P(A \cap E_i) = \sum_{i=1}^{n} P(A \mid E_i)\,P(E_i).$$

[00:31:19] He asks the class to remember this formula, and says the proof is in the slides anyway. [Note for the writer: the deck has "Proof:" and "Proof (Continuation)" slides right after the Bayes' theorem slide; they were not put on screen.] Now he will show, slowly, the power of Bayes' theorem.

### Example 1: managers and a bonus scheme

[00:31:19] [slide 06] He reads the problem. The probabilities of X, Y and Z becoming managers are $\frac{4}{9}$, $\frac{2}{9}$ and $\frac{1}{3}$. The probabilities that the bonus scheme will be introduced if X, Y and Z become managers are $\frac{3}{10}$, $\frac{1}{2}$ and $\frac{4}{5}$ respectively. (i) What is the probability that the bonus scheme will be introduced? (ii) If the bonus scheme has been introduced, what is the probability that the manager appointed was X?

[00:32:22] [slides 06 and 07, back and forth] First, notation. Let $E_1, E_2, E_3$ be the events that X, Y and Z become manager. Then $P(E_1)$, $P(E_2)$, $P(E_3)$ are given: $P(E_1) = \frac{4}{9}$ (X becomes manager), $P(E_2) = \frac{2}{9}$ (Y), $P(E_3) = \frac{1}{3}$ (Z).

[00:33:23] [slides 06 and 07] Once the notation is fixed, the given numbers can be written down at once. In the theorem there were $E_1, \ldots, E_n$; here there are only three. He asks what the general event $A$ of the theorem is here.

[Instructor asks] What is the general event $A$?
[Class] [00:34:11] The bonus being introduced. (Another student answers something like "contained within $E_1$" [unclear: "Content within even"].)

[00:34:13] [slides 06 and 07] Exactly: $A$ is the event that the bonus scheme is introduced. With the notation fixed, one must know how to write the given probabilities. $P(E_1)$, $P(E_2)$, $P(E_3)$ are given. Then read the sentences carefully: "the probability that the bonus scheme will be introduced if X becomes manager" is a conditional probability, $P(A \mid E_1) = \frac{3}{10}$. [00:35:16] In the same way, if Y becomes manager, $P(A \mid E_2) = \frac{1}{2}$, and if Z becomes manager, $P(A \mid E_3) = \frac{4}{5}$. [on screen: on slide 07, a tick over each of the six given values.]

#### (i) The probability that the bonus scheme is introduced

[00:35:16] [Instructor asks] In this notation, what is being asked in (i)?
[Class] [00:35:51] $P(A)$.

[00:35:52] [slide 07, written on] Right: $A$ is the event that the bonus scheme is introduced, so the question asks for $P(A)$, which is exactly the denominator in Bayes' theorem. It is

$$P(A) = P(E_1)\,P(A \mid E_1) + P(E_2)\,P(A \mid E_2) + P(E_3)\,P(A \mid E_3).$$

If you want, you can also write the step before it: $A$ is contained in $E_1 \cup E_2 \cup E_3$, so

$$A = (E_1 \cap A) \cup (E_2 \cap A) \cup (E_3 \cap A),$$

[00:36:55] and since these pieces are mutually exclusive, their probabilities are added separately. Or use the result just proved directly: $A$ is contained in $\bigcup_{i=1}^{3} E_i$, with $n = 3$ here, so

$$P(A) = \sum_{i=1}^{3} P(A \mid E_i)\,P(E_i).$$

[on screen: top right of slide 07, $A \subseteq \bigcup_{i=1}^{3} E_i$ and $P(A) = \sum_{i=1}^{3} P(A \mid E_i)\,P(E_i)$, underlined.] Everything in it is known: $P(E_1)$, $P(E_2)$, $P(E_3)$, and $P(A \mid E_1)$, $P(A \mid E_2)$, $P(A \mid E_3)$.

[00:37:56] [slide 07] So multiply the numbers:

$$P(A) = \frac{4}{9} \times \frac{3}{10} + \frac{2}{9} \times \frac{1}{2} + \frac{1}{3} \times \frac{4}{5} = \frac{23}{45}.$$

This is the probability that the bonus scheme will be introduced. [heard: "23 by 4" the first time; he says "23 by 45" a moment later, and the slide has $\frac{23}{45}$.] [on screen: short underlines under the three products.] [Note for the writer: checked. $\frac{4}{9} \cdot \frac{3}{10} = \frac{12}{90} = \frac{6}{45}$, $\frac{2}{9} \cdot \frac{1}{2} = \frac{2}{18} = \frac{5}{45}$, $\frac{1}{3} \cdot \frac{4}{5} = \frac{4}{15} = \frac{12}{45}$; the sum is $\frac{23}{45} \approx 0.51$. The slide labels part (i) "Using Addition theorem of Probability"; the step is the theorem of total probability, which is how the instructor names it.]

#### (ii) The probability that X was the manager, given the bonus

[00:37:56] [slide 07] Now: if the bonus scheme has been introduced, what is the probability that X became manager? The word "if" marks the condition, so the event that comes after "if" goes after the bar: the question asks for $P(E_1 \mid A)$, where $E_1$ is X becoming manager. In Bayes' theorem $P(A)$ goes in the denominator, and that is the total probability already found, $\frac{23}{45}$. [00:39:02] For the numerator, remember to reverse the condition:

[Instructor asks] What goes in the numerator?
[Class] [00:39:06] (A student starts to answer.)

[00:39:10] [slide 07] The numerator is $P(A \mid E_1)$ times $P(E_1)$:

$$P(E_1 \mid A) = \frac{P(A \mid E_1)\,P(E_1)}{P(A)}.$$

If you do not remember that the denominator is $P(A)$, write it out the same way:

$$P(E_1 \mid A) = \frac{P(A \mid E_1)\,P(E_1)}{P(A \mid E_1)\,P(E_1) + P(A \mid E_2)\,P(E_2) + P(A \mid E_3)\,P(E_3)}.$$

[on screen: bottom right of slide 07, the denominator first written as $P(A) = \frac{23}{45}$, then struck out and replaced by the three-term sum.] The slide gives the answer $P(E_1 \mid A) = \frac{6}{23}$. [Note for the writer: checked. $\frac{6/45}{23/45} = \frac{6}{23} \approx 0.26$. The instructor does not read the number out in this part.]

#### A question added in class: the probability that Z was the manager, given the bonus

[00:39:10] [slide 07, then slide 06 from 00:39:50] The instructor asks one more question: if the bonus scheme has been introduced, what is the probability that the manager appointed was Z, instead of X? [on screen: on slide 06, "Z" written under "X?" in question (ii), with two lines under it.]

[Instructor asks] What is being asked here?
[Class] [00:40:15] $P(E_3 \mid A)$.

[00:40:19] [slide 06, written on] Yes, $E_3$ given $A$. He asks the class to change the formula. The denominator stays the same:

$$P(A \mid E_1)\,P(E_1) + P(A \mid E_2)\,P(E_2) + P(A \mid E_3)\,P(E_3).$$

For the numerator, reverse the condition as before: $P(A \mid E_3)$ ...

[Class] [00:40:58] "$P(A \mid E_3)$ times $P(E_3)$" [unclear: several students speak at once; one reply is captioned "P probability of E3 into"].

[on screen: on slide 06, $P(E_3 \mid A) = \dfrac{\ldots}{P(A \mid E_1)P(E_1) + \ldots}$, being written.] [Note for the writer: the answer is not worked out in this part. $P(E_3 \mid A) = \frac{P(A \mid E_3)\,P(E_3)}{P(A)} = \frac{(4/5)(1/3)}{23/45} = \frac{12/45}{23/45} = \frac{12}{23} \approx 0.52$. Check: $P(E_1 \mid A) + P(E_2 \mid A) + P(E_3 \mid A) = \frac{6 + 5 + 12}{23} = 1$.]

The part ends here, in the middle of the class's answer for the numerator of $P(E_3 \mid A)$.

## Part 3 of 6 (00:41:03 to 01:00:11)

This part finishes Example 1 (managers and the bonus scheme) with two student questions, one
on the denominator of Bayes' formula and one on why the three managers are mutually
exclusive. It then works Example 2 (flu, measles and rashes) and Example 3 (a spam filter
with a 99% detection rate and a 5% false positive rate), setting up the notation and the
formula for each; the final numbers are left for the class to simplify. It ends at the start
of the slide "Bayes' Theorem for Hypothesis", where the instructor introduces the words
posterior, prior, likelihood and evidence. Slides 06 to 12 are on screen.

### Example 1, continued: the other managers, and the reverse question

[00:41:03] [slide 06] The part opens mid-sentence, as the instructor finishes writing
$P(E_3 \mid A)$ on the slide (the new question: if the bonus scheme was introduced, what is
the probability that Z was the manager). He says that if the question asked about Y instead,
the formula changes in the same way: the numerator becomes $P(A \mid E_2)\,P(E_2)$ and the
denominator stays the same,

$$P(E_2 \mid A) = \frac{P(A \mid E_2)\,P(E_2)}{P(A \mid E_1)P(E_1) + P(A \mid E_2)P(E_2) + P(A \mid E_3)P(E_3)}.$$

[unclear: a word heard as "booking" at the end of the denominator; it is the last term,
$P(A \mid E_3)P(E_3)$.]

[00:41:27] He points out what the question really asks. The data give the probability in one
direction: if X becomes manager, what is the probability that the bonus is introduced. The
question asks the reverse: if the bonus is introduced, what is the probability that X was
the one appointed manager. Turning the question round like this is "the power of Bayes'
theorem". He says one more problem will be done.

[Note for the writer: the answer to the new question about Z is not worked out in class.
With $P(A) = \frac{23}{45}$ from slide 07,
$P(E_3 \mid A) = \frac{\frac{1}{3} \cdot \frac{4}{5}}{\frac{23}{45}} = \frac{\frac{12}{45}}{\frac{23}{45}} = \frac{12}{23} \approx 0.52$.
For Y, $P(E_2 \mid A) = \frac{\frac{2}{9} \cdot \frac{1}{2}}{\frac{23}{45}} = \frac{\frac{5}{45}}{\frac{23}{45}} = \frac{5}{23} \approx 0.22$.
With $P(E_1 \mid A) = \frac{6}{23}$, the three add to $\frac{6 + 5 + 12}{23} = 1$.]

[Q] [00:41:24] A student asks to go back to the solution slide. [slide 07, from 00:42:26]
The student reads the solution's line for part (ii), $P(E_1 \mid A)$ equals $P(E_1)$ times
$P(A \mid E_1)$ over $P(A)$.

[A] [00:42:38] The instructor says the denominator is the same for every $E_i$; only the
numerator changes. He restates the question of part (ii), first the wrong way round ("the
probability that the bonus will be introduced if X becomes manager"), and calls it
$P(E_1 \mid A)$. A student corrects him: it is the other way, the probability that X became
manager given that the bonus was introduced. The instructor agrees and thanks the student:
$P(E_1 \mid A)$ is the probability that X became manager if the bonus is introduced. The new
question he added on the previous slide asks the same about the third person, Z.

[Q] [00:43:42] The same student says the denominator of Bayes' formula is just $P(A)$, but on
the slide it is written out as $P(A \mid E_1)P(E_1) + P(A \mid E_2)P(E_2) + P(A \mid E_3)P(E_3)$.
Why the difference?

[A] [00:43:48] [slide 06, then 07] The instructor says the denominator is always $P(A)$. The
long sum is the same thing: it is the formula for $P(A)$ derived earlier in the lecture (total
probability over $E_1$, $E_2$, $E_3$), so writing either is the same. The student says it is
clear.

[Q] [00:44:14] [slide 06, from 00:44:24] Another student asks to see the problem statement
again. It says the bonus is introduced with given probabilities if X, Y and Z become manager.
The student reads this as showing that the three are mutually exclusive events, and asks what
would happen with an "or" condition: if the bonus is introduced when any of them becomes
manager, would the events still be mutually exclusive?

[A] [00:44:50] The instructor says the problem assumes that only one person can become the
manager. If X becomes manager, the others cannot. That implicit assumption is what makes
$E_1$, $E_2$ and $E_3$ mutually exclusive. The student says it is clear.

### Example 2: flu, measles and rashes

[00:45:26] [slide 08] The instructor reads the example: in a neighbourhood, 90% of the
children were falling sick from flu and 10% from measles, and from no other disease. The
probability of observing rashes is 0.95 for measles and 0.08 for flu, a very small
probability. If a child develops rashes, find the probability that the child has flu.

[00:46:02] [slide 09] He sets the notation first:

- $F$: the event that a child has flu;
- $M$: the event that a child has measles (the two types of disease);
- $R$: the event that a child shows the symptom of a rash.

[00:46:27] What is given:

- $P(F) = 90\% = 0.9$ and $P(M) = 10\% = 0.1$;
- the probability of rashes for measles: if the child has measles, the probability that the
  rash shows is $P(R \mid M) = 0.95$;
- for flu: if the child has flu, the probability that the rash shows is $P(R \mid F) = 0.08$.

Once the notation is fixed and the probabilities are written down, the formula of Bayes'
theorem applies at once and the problem is easy to solve.

[Instructor asks] [00:47:28] Which two events here are mutually exclusive?

[Class] $F$ and $M$.

[00:47:54] [slide 09] The instructor agrees: there are only two events, $F$ and $M$, because
the problem says there is no other disease. [slide 08 ink: "F & M" with a mark over each
letter; on slide 09, "F & M" ringed with ticks.] $P(F)$ and $P(M)$ are given. If it is flu, the
probability that the rash shows is given as "0.8" [Note for the writer: a slip; the slide and
the problem say $P(R \mid F) = 0.08$]. If it is measles, the probability of a rash is high,
0.95. What is asked is: if a child develops rashes, find the probability of flu, that is
$P(F \mid R)$.

[Instructor asks] [00:48:56] [slide 08, from 00:48:34] With only the two events $F$ and $M$,
what is the formula?

[Class] [00:49:07] A student gives it: $P(R \mid F)$ times $P(F)$, divided by ... ; the
instructor writes it and builds the denominator with the class:

$$P(F \mid R) = \frac{P(R \mid F)\,P(F)}{P(R \mid F)\,P(F) + P(R \mid M)\,P(M)}.$$

[00:49:44] The denominator is the total probability, and it is nothing but the probability of
showing a rash, $P(R)$ [on slide 08: an arrow from the denominator down to $P(R)$, underlined].
If a question asked for the probability that a child shows a rash, this sum would be the
answer. Here the question asks for $P(F \mid R)$, so that sum goes in the denominator. Now
only the numbers have to be substituted; all of them are available. [slide 09 shows the
substitution:]

$$P(F \mid R) = \frac{0.08 \times 0.9}{0.95 \times 0.1 + 0.08 \times 0.9} = 0.43.$$

[Note for the writer: the instructor does not work the numbers aloud. Checked:
$0.08 \times 0.9 = 0.072$, $0.95 \times 0.1 = 0.095$, $P(R) = 0.072 + 0.095 = 0.167$, and
$0.072 / 0.167 \approx 0.431$. So even though 90% of sick children have flu, a child with a
rash has flu with probability only about 0.43, because a rash is so much more likely with
measles.]

### Example 3: a spam filter

[00:50:16] [slide 10] The instructor reads the example: it is estimated that 50% of all
emails are spam. To keep them out of the inbox, a software program filters spam emails. A
particular brand of software claims that it can correctly detect 99% of spam emails.
However, the probability of a false positive, meaning a non-spam email being incorrectly
classified as spam, is 5%. If an email is detected as spam by the software, what is the
probability that it is actually a non-spam email?

[00:51:31] [slide 11, from 00:51:24] To understand the question, he sets out the notation. An
email can be either spam or non-spam.

- $A$: the event that an email is detected as spam;
- $B$: the event that an email is spam;
- $B^c$: the complement of $B$, the event that an email is not spam.

He stresses the difference between $A$ and $B$. $A$ is the event that an email is detected as
spam: it may in fact be a non-spam email. $B$ is the event that the email actually is spam.

[00:52:31] [slide 11] Since 50% of all emails are spam, $P(B)$ and $P(B^c)$ are both given:

$$P(B) = P(B^c) = 0.5$$

[underlined on slide 11]. [heard: "both are 0.55"; it is 0.5 and 0.5.] They add to 1 because
an email is either spam or not spam; there is no other category.

[00:52:31] Next, the false positive. A false positive is a non-spam email incorrectly
classified as spam. What the claim and the false positive rate give are $P(A \mid B)$ and
$P(A \mid B^c)$.

[00:53:33] [slide 11, from 00:53:40] He asks what $P(A \mid B)$ means here. In general,
$P(A \mid B)$ is the probability that $A$ occurs if $B$ occurs [on slide 11, written: "If B
the P(A | B)", unfinished]. [Note for the writer: he says "if B occurs, what is the
probability that B occurs"; he means that $A$ occurs.] Here it means: if the email is spam,
what is the probability that it is also detected as spam, so that the software has detected
it correctly. That is what the claim gives: the software correctly detects 99% of spam
emails, so

$$P(A \mid B) = 0.99.$$

[00:54:34] [slide 10, from 00:54:44] Then the false positive: if the email is non-spam, that
is $B^c$ happens, the probability that it is detected as spam is

$$P(A \mid B^c) = 5\% = 0.05.$$

[on slide 10: $P(A \mid B) = 0.99$ and $P(A \mid B^c) = 0.05$, joined by a brace with a "?".]

[Q] [00:55:54] A student says it looks the opposite way round: should these not be the other
conditional probabilities? Another student asks why it would be opposite.

[A] [00:56:05] The instructor rereads the claim ("correctly detect 99% of spam emails") and
says what is written is correct. The pattern is "if this happens, then what is the
probability of that": if the email actually is spam, the probability that it is also detected
as spam is $P(A \mid B)$, the correct detection. If it is not spam and still detected as spam,
that is the wrong detection, $P(A \mid B^c)$. Another student agrees it is correct, and the
student who asked says they have got it. The instructor adds that the words of the problem do
not say $P(A \mid B)$ or $P(A \mid B^c)$ explicitly: the reader has to bring the meaning out of
the words. Once those two are identified, the rest of the problem is simple.

[Instructor asks] [00:57:20] [slide 10, from 00:56:50] What is asked, in notation? "If an
email is detected as spam" is the condition, so $A$ goes after the bar. What goes before it?

[Class] [00:58:06] $B$ complement.

[00:58:07] [slide 10] So the question asks for $P(B^c \mid A)$ [written: $P(B^c \mid A) = ?$].
By Bayes' theorem, and "you know the formula now",

$$P(B^c \mid A) = \frac{P(A \mid B^c)\,P(B^c)}{P(A)} = \frac{P(A \mid B^c)\,P(B^c)}{P(A \mid B)\,P(B) + P(A \mid B^c)\,P(B^c)},$$

where the denominator $P(A)$ is again the total probability. [The ink on slide 10 stops at
$P(A \mid B)P(B) + P(A \mid B^c)\ldots$; slide 11 has the full formula.] [Note for the writer:
he says the last term is "$P(A \mid B^c)$ in the probability of $B$"; it is $P(B^c)$. Both are
0.5, so the number does not change.]

[00:58:58] [slide 11] All these numbers are known. Substituting,

$$P(B^c \mid A) = \frac{0.05 \times 0.5}{0.05 \times 0.5 + 0.99 \times 0.5},$$

and "now you have to simplify this". The slide gives the result as $\frac{5}{104}$.

[Note for the writer: not simplified aloud. Checked: $0.05 \times 0.5 = 0.025$,
$0.99 \times 0.5 = 0.495$, $P(A) = 0.52$, and $0.025 / 0.52 = \frac{25}{520} = \frac{5}{104} \approx 0.048$.
So about 4.8% of the emails flagged as spam are in fact not spam. Since $P(B) = P(B^c)$, the
0.5 cancels and the answer is also $\frac{0.05}{0.05 + 0.99} = \frac{5}{104}$.]

### Bayes' theorem for a hypothesis: the terms

[00:59:09] [slide 12, from 00:59:18] The instructor moves to Bayes' theorem written for a
hypothesis. He tells the class not to worry much about it yet: the hypothesis view, the
likelihood of the evidence and the other terms will be studied in detail later. For now he
goes through it briefly, to introduce some words.

The theorem is written

$$P(H \mid E) = \frac{P(E \mid H)\,P(H)}{P(E)}.$$

- $H$ is called the **hypothesis**, and $E$ the **evidence**.
- $P(H \mid E)$, which is what Bayes' theorem always computes, is called the **posterior
  probability** of the hypothesis $H$ given the evidence $E$.
- [01:00:11] $P(H)$ is the **prior probability** of the hypothesis.
- $P(E \mid H)$ is called the **likelihood** of the evidence $E$ given $H$.
- $P(E)$, in the denominator, is the probability of the evidence.

[heard: "probability of east" for "probability of E", several times.] (The slide also says
$P(E)$ acts as a normalisation constant, that the posteriors of mutually exclusive and
exhaustive hypotheses add to 1, and that this logic is the core of the Naive Bayes
classifier, used in spam filtering, sentiment analysis, document categorisation and medical
diagnosis; the instructor has not reached these lines when this part ends.)

[The part ends here, at 01:00:11, as the instructor finishes naming the terms ("this is just
in terms of this"). A student question about how to read $P(H \mid E)$ follows in part 4.]

## Part 4 of 6 (01:00:58 to 01:21:12)

This part opens on slide 12 (Bayes' theorem for hypotheses), whose terms were read out at the end of part 3, with a student's question on how to read $P(H \mid E)$. The instructor names the Naive Bayes classifier and where it is used, then sets up Example 4 (slide 13): the word "offer" in spam email, the same idea as last week's spam problem. He writes the Bayes formula for it aloud but leaves the numbers to the class. Slide 14 (terminology) is passed over in under a minute. Example 5 (slides 15, 16 and 17), the weather and play table, takes the rest of the part: the class builds the Bayes formula for $P(\text{Play} = \text{Yes} \mid \text{Weather} = \text{Sunny})$, the instructor turns the 14 rows into a frequency table, works out $P(\text{Yes}) = 9/14$, $P(\text{No}) = 5/14$, $P(\text{Sunny}) = 5/14$ and $P(\text{Sunny} \mid \text{Yes}) = 3/9$, and reaches 0.60 and 0.40. Two student questions ask why the answer is not read straight off the table. The part ends in the middle of the second of these.

### Reading $P(H \mid E)$: posterior and likelihood

[Q] [01:01:01] [slide 12] A student asks whether $P(H \mid E)$ can be read as the probability that the hypothesis is correct, given the evidence.

[A] [01:01:15] The instructor first answers that this is what is called the likelihood, the likelihood of evidence $E$ given $H$, and that these are some of the terminologies [heard: "technologies"]. The student restates the question: the evidence is already given, so what is the probability that the hypothesis is correct? [01:01:35] The instructor agrees: that is what is being computed, and it is called the posterior probability. The student checks that $P(H \mid E)$ can be interpreted that way, and the instructor says yes, exactly. [Note for the writer: the first reply mixes up the two terms. $P(H \mid E)$ is the posterior probability of the hypothesis given the evidence, which is the student's reading; the likelihood is $P(E \mid H)$, the probability of the evidence given the hypothesis. The instructor settles on the right term at 01:01:35.]

### The Naive Bayes classifier: where it is used

[01:01:43] [slide 12] The instructor says the class is going to study the Naive Bayes classifier [heard: "name based classifier"], which is used in many places: spam filtering, sentiment analysis, document categorization, medical diagnosis. The basis of the Naive Bayes classifier is Bayes' theorem [heard: "base ceremony"]. The slide introduces some terminology, but the basic formula is the one that comes from Bayes' theorem.

### Example 4: the word "offer" in spam email

[01:02:36] [slide 13] To explain the notation, a problem is given. [01:02:54] The instructor says that although this example appears all of a sudden, it is the problem solved in the previous class: how to identify an email as spam if it contains the word "offer". Here the problem is set slightly differently.

[Instructor asks] Could the class recall that problem? He says that last time he taught only total probability, not Bayes' theorem, but told the class it was the fundamental idea of Bayes' theorem. The problem was: detect whether an email is spam or not spam. [01:03:59] He decides it is spam if there is a word called "offer", or some kind of mischievous attachment. Then Bayes' theorem gives the probability that it is spam if it has "offer"; all of that was computed last time. [on screen: in red ink, "$P(\text{Spam} \mid \text{'offer'})$" in the middle of the slide; at the bottom right, "Spam" over "'offer'", with "not Spam" struck out beside it, and below that a word in quotes that cannot be read, probably "attachment" from what was said.] [Note for the writer: in the week 3 lecture, the spam example (week 3 slide 19) used two independent features, the word "offer" (probability 0.6) and a suspicious link (probability 0.4), and was worked as an example of independent events, just before the law of total probability was taught. It was not a Bayes problem and had no attachment; the instructor's memory of it here is loose.]

[01:03:59] [slide 13] What is given in this problem (an 18 second look back at slide 11 falls in this stretch):

- $P(\text{Spam}) = P(H_1) = 0.3$,
- $P(\text{Not spam}) = P(H_2) = 0.7$, since there are only two categories.

[01:05:02] [slide 13]

- $P(\text{"offer"} \mid \text{Spam}) = P(E \mid H_1) = 0.8$: if the mail is spam, the probability that the word "offer" occurs in it is 0.8.
- $P(\text{"offer"} \mid \text{Not spam}) = P(E \mid H_2) = 0.1$: if the email is not spam, the probability that "offer" occurs in it is 0.1, a very small probability (against 0.8, which is very high).

The task is to find the probability that an email is spam given that it contains the word "offer".

[Instructor asks] Notation-wise this is already given on the slide, but what is it the probability of?

[Class] [01:05:52] Students answer: $H_1$ given $E$ [heard: "Edge one by"].

[01:05:54] The instructor says it is the probability that the email is spam given that it contains "offer", and now Bayes' theorem is used, with the same idea as before: reverse the condition. He says the formula aloud:

$$P(\text{Spam} \mid \text{"offer"}) = \frac{P(\text{"offer"} \mid \text{Spam})\,P(\text{Spam})}{P(\text{"offer"} \mid \text{Spam})\,P(\text{Spam}) + P(\text{"offer"} \mid \text{Not spam})\,P(\text{Not spam})},$$

where the denominator is $P(\text{"offer"})$ expanded by total probability. He says it is the same idea only, and does not put the numbers in. [Note for the writer: the slide gives no answer. With the given numbers,
$P(H_1 \mid E) = \frac{0.8 \times 0.3}{0.8 \times 0.3 + 0.1 \times 0.7} = \frac{0.24}{0.24 + 0.07} = \frac{0.24}{0.31} = \frac{24}{31} \approx 0.774$.
So an email containing "offer" is spam with probability about 77%, up from the prior 30%.]

### Example 5: weather and play, the question

[01:06:04] [slide 14] The terminology slide (prior $P(h)$, evidence $P(D)$, posterior $P(h \mid D)$, likelihood $P(D \mid h)$, and $P(h \mid D) \propto P(D \mid h)\,P(h)$) is on screen for about 40 seconds. The instructor says it is not the important one for now and moves on: [01:06:46] [slide 15] this one is the important one.

Here the class is given historical data, and the aim is to predict something using the historical data. [01:06:58] The table gives, for each day, the weather and whether the player played: yes or no. It is a classifier problem. He warns against reading the table as a rule such as "if it is sunny, the answer must be no": on some sunny days the player did not go to play, and on other sunny days he did play. That is why it is historical data: it records what the player did. Based on it, given the weather, the question is the probability that he will play, or will not play.

[01:07:59] [slide 15] He reads the slide: the table represents the historical data showing the weather conditions and the corresponding decision of the player (play yes or no). Based on the historical data, if the weather is sunny, what is the probability that the player will play or not play? So two probabilities are to be found, using Bayes' theorem:

- $P(\text{Play} = \text{Yes} \mid \text{Weather} = \text{Sunny})$,
- $P(\text{Play} = \text{No} \mid \text{Weather} = \text{Sunny})$.

### Example 5: the class builds the formula

[Instructor asks] [01:09:05] [slide 15] Can the class give the formula, first for $P(\text{Play} = \text{Yes} \mid \text{Weather} = \text{Sunny})$?

[Class] [01:09:15] A student answers: the probability that weather is sunny given play equals yes. The instructor writes it, correcting himself to "weather equal to sunny given play equal to yes" [heard: "Play Quiz to Yes"], times the probability that play equals yes. [01:09:45] For the denominator, students give: sunny if yes and sunny if no. [01:09:58] The instructor writes the denominator: the probability that weather is sunny given play equals yes times the probability that play equals yes, plus the probability that weather is sunny given play equals no [Class: "No"] times the probability that play equals no.

[on screen, in red ink beside the first question on slide 15:

$$= \frac{P(W{=}S \mid Pl{=}Y)\,P(Pl{=}Y)}{W(W{=}S \mid Pl{=}Y)\,P(Pl{=}Y) + P(W{=}S \mid Pl{=}N)\,P(Pl{=}N)},$$

with $W$ for weather, $S$ for sunny, $Pl$ for play; a first try at the numerator is struck out and rewritten.]

[Note for the writer: the denominator in the ink begins with "$W($" where it should be "$P($". The intended formula is

$$P(Pl{=}Y \mid W{=}S) = \frac{P(W{=}S \mid Pl{=}Y)\,P(Pl{=}Y)}{P(W{=}S \mid Pl{=}Y)\,P(Pl{=}Y) + P(W{=}S \mid Pl{=}N)\,P(Pl{=}N)}.$$

]

[01:10:21] Once the formula is written, the instructor says, it tells you which things you must know: $P(\text{Weather} = \text{Sunny})$; the probability that the weather is sunny if the player plays, $P(W{=}S \mid Pl{=}Y)$; the probability that the player plays, $P(Pl{=}Y)$; the probability that the weather is sunny if the player does not play, $P(W{=}S \mid Pl{=}N)$; and the probability that the player does not play, $P(Pl{=}N)$. [He calls the expression he has just written "the numerator" at 01:10:21; it is the denominator.]

### Example 5: from the raw rows to a frequency table

[01:11:21] [slide 15, then slide 16 from 01:11:32] If these probabilities can be read straight from the table, well and good; otherwise, simplify the table first. There are three weathers [heard: "mothers"]: sunny, overcast, rainy. There are only two decisions, no and yes. He counts: sunny and no, one, two, so 2; sunny and yes, one, two, three, so 3. In the same way overcast and no, which is the intersection of overcast and no: [01:12:24] there is none, so 0; overcast and yes is 4; then rainy and no, rainy and yes. Written this way, the probabilities are easy to read off. [Slide 16, "Steps to Apply Bayes Theorem", shows the result: Step 1, view or collect the raw data; Step 2, convert the raw data into a frequency table; Step 3, calculate the row and column sums to obtain the probabilities.]

| Weather | No | Yes |
| --- | --- | --- |
| Sunny | 2 | 3 |
| Overcast | 0 | 4 |
| Rainy | 3 | 2 |

### Example 5: $P(\text{Yes})$ and $P(\text{No})$

[01:12:24] [slide 16] Both $P(\text{Play} = \text{Yes})$ and $P(\text{Play} = \text{No})$ are needed.

[Instructor asks] What is $P(\text{Play} = \text{Yes})$, the probability that the player will play?

[Class] [01:13:05] A student: 9 by 14.

[01:13:08] The instructor confirms 9/14 and shows where it comes from. The yes column is $3 + 4 + 2 = 9$. [01:13:31] The number of observations is $2 + 3 + 4 + 3 + 2 = 14$ (the overcast-no cell is 0), so

$$P(\text{Yes}) = \frac{9}{14}.$$

[01:13:44] Similarly the no column is $2 + 0 + 3 = 5$ [heard: "probability of five"], out of 14 data in all, so

$$P(\text{No}) = \frac{5}{14}.$$

So $P(\text{Play} = \text{No})$ and $P(\text{Play} = \text{Yes})$ are done. Next come the probabilities of sunny given yes and sunny given no. [Slide 15 is on screen again from 01:14:06 to 01:14:34, then slide 16, then slide 17 from 01:14:48.]

Checked: the 14 rows of slide 15 give these counts; $9 + 5 = 14$.

### Example 5: $P(\text{Sunny})$ and $P(\text{Sunny} \mid \text{Yes})$

[01:14:51] [slide 17] The next slide shows the same table with the row totals and column totals added, so $P(\text{No})$ and $P(\text{Yes})$ are as computed. Along the rows: sunny's total is $2 + 3 = 5$, so

$$P(\text{Sunny}) = \frac{5}{14}, \qquad P(\text{Overcast}) = \frac{4}{14}, \qquad P(\text{Rainy}) = \frac{5}{14}.$$

| Weather | No | Yes | Row total | |
| --- | --- | --- | --- | --- |
| Sunny | 2 | 3 | 5 | $P(\text{Sunny}) = 5/14$ |
| Overcast | 0 | 4 | 4 | $P(\text{Overcast}) = 4/14$ |
| Rainy | 3 | 2 | 5 | $P(\text{Rainy}) = 5/14$ |
| Column total | 5 | 9 | 14 | |
| | $P(\text{No}) = 5/14$ | $P(\text{Yes}) = 9/14$ | | |

What is still needed is $P(\text{Sunny} \mid \text{Yes})$ and $P(\text{Sunny} \mid \text{No})$.

[01:15:56] For sunny given yes (a student calls out "3 by 9"), he uses the definition of conditional probability:

$$P(\text{Sunny} \mid \text{Yes}) = \frac{P(\text{Sunny} \cap \text{Yes})}{P(\text{Yes})}.$$

The sunny-and-yes cell is 3, so $P(\text{Sunny} \cap \text{Yes}) = 3/14$, and $P(\text{Yes}) = 9/14$ was found already. [01:17:10] After a false start in which he writes a product in the denominator and strikes it out, he settles it:

$$P(\text{Sunny} \mid \text{Yes}) = \frac{3/14}{9/14} = \frac{3}{9}.$$

[01:17:50] A student repeats 3 by 9, and the instructor confirms.

[on screen, in red ink at the top right of slide 17: "$P(\text{sunny} \mid \text{yes}) =$" (later ringed), then $\frac{P(\text{Sunny} \cap \text{Yes})}{P(\text{Yes})}$, a struck-out line beneath it, and $= \frac{3/14}{9/14}$ after a messy first version struck out and rewritten.]

Checked: $\frac{3/14}{9/14} = \frac{3}{9} = \frac{1}{3}$. Right.

[Q] [01:17:53] A student asks whether such a long calculation is really needed, since the answer is clearly visible in the table.

[A] [01:18:00] The instructor says he wanted to go by the formula, which is why he did it this way. It can be taken directly from the table, as the student says: there are 9 yes in total, and of these, 3 are sunny, so the probability that the weather is sunny given that the player plays is 3/9. If there is any confusion, go by the formula: $\frac{3/14}{9/14} = \frac{3}{9}$.

### Example 5: the two answers, 0.60 and 0.40

[01:19:00] [slide 17] Back in Bayes' theorem: $\frac{3}{9}$ times $P(\text{Yes}) = \frac{9}{14}$, divided by $P(\text{Sunny})$, which is already in the table as $\frac{5}{14}$ [heard: "15 by 14"]. Simplifying gives 0.6:

$$P(\text{Yes} \mid \text{Sunny}) = \frac{P(\text{Sunny} \mid \text{Yes})\,P(\text{Yes})}{P(\text{Sunny})} = \frac{\frac{3}{9} \times \frac{9}{14}}{\frac{5}{14}} = 0.60.$$

[on screen: by the end of this part the red ink on slide 17 also shows $\frac{3}{9} \times \frac{9}{14}$ over a long fraction bar with $5/14$ under it (written below the slide's formulas), two lines under 0.60, ticks by the slide's $\frac{3}{9} \times \frac{9}{14}$, by 0.60, by 0.40, by the sunny-no count 2, by the column totals 5 and 9, and by $P(\text{sunny}) = 5/14$. The $\frac{a}{b} > \frac{c}{b}$ note on the slide picture comes after this part.]

In the same way, $P(\text{No} \mid \text{Sunny}) = 0.40$:

$$P(\text{No} \mid \text{Sunny}) = \frac{P(\text{Sunny} \mid \text{No})\,P(\text{No})}{P(\text{Sunny})}.$$

[01:19:39] The numerator is $\frac{2}{5}$ [heard: "32 by 5"] times $\frac{5}{14}$: the sunny-and-no cell is 2 out of 5 no, so $P(\text{Sunny} \mid \text{No}) = 2/5$, either read this way or computed the way he did for yes. So

$$\frac{\frac{2}{5} \times \frac{5}{14}}{\frac{5}{14}} = 0.40.$$

The two answers are 0.60 and 0.40.

Checked: $\frac{3}{9} \times \frac{9}{14} = \frac{3}{14}$, and $\frac{3/14}{5/14} = \frac{3}{5} = 0.60$. $\frac{2}{5} \times \frac{5}{14} = \frac{2}{14}$, and $\frac{2/14}{5/14} = \frac{2}{5} = 0.40$. They add to 1, as two posteriors over the only two outcomes must. The denominator $P(\text{Sunny}) = 5/14$ also equals the total-probability form written on slide 15: $\frac{3}{9} \cdot \frac{9}{14} + \frac{2}{5} \cdot \frac{5}{14} = \frac{3}{14} + \frac{2}{14} = \frac{5}{14}$.

### Question: why not read 3/5 and 2/5 from the sunny row?

[Q] [01:20:01] A student says that if only the sunny row of the table is considered, the probabilities come out as 3/5 and 2/5, which is exactly 0.6 and 0.4. The student understands that Bayes' theorem is being used, but the answer comes out of the table itself, and asks whether it can be done that way.

[A] [01:20:31] The instructor first says no: what the table gives is only sunny given yes, not the other way round, so Bayes' theorem has to be used. [01:20:39] A second student argues that it can be done: for the probability of playing when the weather is sunny, the total for sunny is 5 and yes is 3, so it is directly 3/5. [01:20:57] The instructor agrees ("3 by 4", a slip for 3 by 5). The second student adds that given sunny, the total is always 5, and for no it is simply 2/5. [01:21:10] The instructor confirms: 3/5 and 2/5. [Note for the writer: the students are right, and the instructor's first answer is not. A table of counts gives conditional probabilities in both directions. Within the sunny row, $P(\text{Yes} \mid \text{Sunny}) = \frac{n(\text{Sunny} \cap \text{Yes})}{n(\text{Sunny})} = \frac{3}{5}$ and $P(\text{No} \mid \text{Sunny}) = \frac{2}{5}$, the same as Bayes' theorem gives, because $\frac{P(\text{Sunny} \mid \text{Yes})\,P(\text{Yes})}{P(\text{Sunny})} = \frac{(3/9)(9/14)}{5/14} = \frac{3/14}{5/14} = \frac{3}{5}$. Bayes' theorem is needed when only $P(E \mid H)$ and $P(H)$ are known, as in Examples 1 to 4, not the joint counts. The instructor's "3 by 4" at 01:20:57 is a slip of the tongue; the value is 3/5.]

[The part is cut here, at 01:21:12, in the middle of this exchange. Part 5 carries on with it: at 01:21:19 a student says overcast and rainy can be left out of consideration, and at 01:21:44 the instructor restates the question.]

## Part 5 of 6 (01:21:19 to 01:41:24)

This part finishes Example 5 (weather and play) and starts the material that leads to the Naive Bayes classifier. It opens in the middle of a student discussion, begun at the end of part 4, about whether $P(\text{Yes} \mid \text{Sunny})$ can be read straight off the frequency table as $3/5$; the instructor agrees it can and says he will think about whether there is a catch. He then shows that to decide whether the player plays, only the two numerators of Bayes' formula need comparing, since the denominators are the same. Several student questions follow on which events play the role of $E_1, E_2, E_3$ and $A$, on mutual exclusivity, and on why Bayes' theorem is needed at all; the instructor answers the last one by writing Bayes' formula for $P(Y \mid S)$ on slide 16. He then introduces the Naive Bayes classifier (slide 18), glances at slide 19, defines conditional independence with the thunder and flu examples (slide 20), and begins on slide 21: the multiplication rule $P(X_1, X_2 \mid Y) = P(X_1 \mid X_2, Y)\,P(X_2 \mid Y)$, what conditional independence turns it into, and the start of a proof of the multiplication rule. The part ends in the middle of that proof.

### Example 5: can the answer be read straight from the table?

[01:21:19] [slide 17] [Q] (This continues a question from the end of part 4.) A student says that the question only asks about sunny weather, so overcast and rainy can be left out of consideration, and the probabilities come straight from the Sunny row of the table. Another student adds the same reading for the other rows: for Overcast, Yes is 100% and No is 0%; for Rainy, Yes is 40% and No is 60%. [Checked: Overcast has 4 Yes and 0 No, so 100% and 0%; Rainy has 2 Yes and 3 No out of 5, so 40% and 60%.]

[A] [01:21:44] The instructor restates the question: can one write directly that the answers are $3/5$ and $2/5$? The students say yes, and one adds that in a multiple-choice question this would save the lengthy calculation. The instructor first says there must be some catch, otherwise there would be no reason to go through all these calculations. A student explains the reasoning: the given event has already happened, the weather is sunny, so the choice is between Yes and No within the Sunny row, and for Sunny the total is always 5; it does not change. The instructor accepts this: once Sunny is fixed, it is fixed, and that is true.

[01:22:42] The student adds that the example is simple because the data are given as a table, which is why the answer can be counted; if the same problem were given in words, as a word problem, it could not be solved this way. Another student points out that the Sunny row total is taken over both Sunny-No and Sunny-Yes.

[01:23:07] The instructor agrees that what the students are saying is correct and that it seems straightforward. He suggests that the example may be worked the long way to show how Bayes' theorem is used. He says he will give it a little more thought and tell the class in the next session whether there is a case where the calculation is really needed.

[Note for the writer: there is no catch. With a table of counts, $P(\text{Yes} \mid \text{Sunny})$ is the share of Sunny days that are Yes, $3/5 = 0.6$, and $P(\text{No} \mid \text{Sunny}) = 2/5 = 0.4$, exactly the Bayes answers of slide 17. The two routes must agree, because Bayes' formula with counts reduces to the same ratio: $\frac{(3/9)(9/14)}{5/14} = \frac{3/14}{5/14} = \frac{3}{5}$. Bayes' theorem is needed when the joint counts are not available and only $P(\text{Sunny} \mid \text{Yes})$, $P(\text{Yes})$ and so on are given, as in the student's word-problem remark and in Examples 1 to 4.]

### Will the player play? Comparing only the numerators

[01:23:07] [Instructor asks] Sometimes the question is simply: if the weather is sunny, will the player play or not? Using the two numbers, what is the answer?

[01:24:14] [Class] A student starts on a different calculation: to check yes and no both, and for the probability that the weather is sunny given that the player plays, the sample space changes, because it is confirmed that the player plays, so the sample space is 9, "and for Sunny it will be 5". [Note for the writer: the student's idea is right but the count is off. Given Yes, the sample space is the 9 Yes days, and of those 3 are Sunny, so $P(\text{Sunny} \mid \text{Yes}) = 3/9$, as on slide 17. The 5 is the Sunny row total over both Yes and No.]

[01:25:01] The instructor says his question is simpler. The two probabilities $0.6$ and $0.4$ have been computed [heard: "Point 7.4"]. From these he wants the class to conclude whether the player will play when the weather is sunny.

[01:25:38] [Class] Since the probability of Yes is higher, the player will play. [A] The instructor agrees: the answer is yes, he will play.

[01:25:46] He then makes a point about such questions. If the question only asks whether the player plays, the denominator does not need to be computed; the numerator alone is enough. The two answers are $P(\text{Yes} \mid \text{Sunny})$ and $P(\text{No} \mid \text{Sunny})$, and both have the same denominator, $P(\text{Sunny})$. What is done in the end is to compare these two numbers. He writes [on screen, slide 17, bottom right]:

$$\frac{a}{b} > \frac{c}{b} \quad\Longrightarrow\quad a > c,$$

and explains that the common $b$ cancels, so comparing the numerators is enough. (While saying it he first says "A by B is greater than C by D", then corrects himself to "C by B".) [Note for the writer: the step needs $b > 0$, which holds here since $b = P(\text{Sunny}) = 5/14$.]

[01:26:47] If the question asks specifically for the probability, the full formula has to be used; otherwise the numerators are enough. The two numerators are

$$P(\text{Sunny} \mid \text{Yes})\,P(\text{Yes}) = \frac{3}{9} \times \frac{9}{14} = \frac{3}{14}, \qquad P(\text{Sunny} \mid \text{No})\,P(\text{No}) = \frac{2}{5} \times \frac{5}{14} = \frac{2}{14}.$$

Since $\frac{3}{14} > \frac{2}{14}$, the player will play. The denominator cancels out. [Checked: both products are right, and they add to $\frac{5}{14} = P(\text{Sunny})$. Each numerator is the joint probability, so the comparison is the comparison of the counts 3 and 2 in the Sunny row.] [Instructor asks] whether this is clear; [Class] yes.

### Questions on Example 5: which events are which

[01:27:30] [slide 17, then slide 16 from 01:27:48] [Q] A student asks how one knows, in an example like this, what the events $E_1, E_2, E_3$ are and what the probability being calculated is: how does one know that $E_1, E_2$ are the weather (sunny, overcast) and the probability is of yes or no?

[A] [01:27:49] The instructor says only three kinds of weather are assumed here: sunny, overcast and rainy. These three are mutually exclusive events, $E_1, E_2, E_3$. The other event is play: No is one event and Yes is another. That is how the theorem is used here.

[01:28:24] [Q] The student asks whether Yes and No are also mutually exclusive.

[A] [01:28:28] The instructor says yes, these are all mutually exclusive; what matters in the end is what is given in the problem.

[Note for the writer: the labelling in this answer does not match the formula used. In slide 02's statement, $P(E_i \mid A) = \frac{P(E_i)P(A \mid E_i)}{\sum_j P(E_j)P(A \mid E_j)}$, the $E_i$ are the mutually exclusive events summed over in the denominator, and $A$ is the event observed. In Example 5 the denominator sums over Play: $P(S \mid Y)P(Y) + P(S \mid N)P(N)$. So $E_1 = \text{Yes}$ and $E_2 = \text{No}$ (they are mutually exclusive and cover everything), and $A = \text{Sunny}$, the observed weather. The weather values are also mutually exclusive among themselves, but they are not the $E_i$ in this calculation.]

[01:28:43] [Q] A student says that in this example there is only one feature, the weather. If there were more than one feature and the question were the same (if the weather is sunny, what is the probability), what then?

[A] [01:28:51] The instructor says it is a good observation and true, and that the previous question was also very valid. He does not answer further here. [The slides that follow, on Naive Bayes and conditional independence, deal with more than one feature.]

[01:29:06] [slide 17] [Q] Another student asks how these events can be mutually exclusive, when the player decides whether to play based on the weather: the two are dependent, not exclusive.

[A] [01:29:12] The instructor repeats that $E_1, E_2, E_3$ are sunny, overcast and rainy, and that one event is Yes and another is No. A student puts it this way: the weathers are mutually exclusive among themselves (sunny or rainy), not with Yes or No. The instructor agrees: the weathers are mutually exclusive with each other, and play Yes and play No are taken separately, each as one event. The student accepts that play and weather are not exclusive of each other, but the weathers are exclusive among themselves.

### Why Bayes' theorem, if the conditional probability can be computed directly?

[01:30:11] [slide 18 briefly from 01:29:32, then slide 16 from 01:30:20, written on] [Q] A student asks to go back to the example. If $E_1, E_2, E_3$ are sunny, overcast and rainy, and the probability wanted is that of Yes (leaving No aside), then $P(\text{Yes} \mid \text{Sunny})$ is $P(A \mid E_1)$. That is a conditional probability, not Bayes' theorem; Bayes' theorem should go the other way round. For the first answer, could one simply write $P(Y \cap S)$ divided by the probability of the condition?

[A] [01:30:34] The instructor writes [on screen, slide 16]: $P(Y \mid S) = ?$, with "A" written over $Y$ and "$E_1$" over $S$, and $P(N \mid S) = ?$ below. He confirms that the question is $P(\text{Yes} \mid \text{Sunny})$, which is what has been computed. Another student says Bayes' theorem is used for conditional probabilities, so both are Bayes' theorem.

[01:31:28] The instructor says that writing $P(Y \cap S)$ over $P(S)$ is giving the proof of Bayes' theorem: it is how the class proceeded at the start of the lecture. He starts writing $\frac{P(Y \cap S)}{P(\ldots)}$ [on screen; later struck out] and says the probability of $Y \cap S$ is itself $P(S \mid Y)$ times $P(Y)$.

[01:32:13] A student says that $P(Y \cap S)$ cannot be calculated without Bayes' theorem, and that Bayes' theorem is what lets one calculate it. Another student suggests the first student is confusing conditional with dependent. [Note for the writer: the first claim is not right. From the table, $P(Y \cap S) = 3/14$ directly (3 of the 14 days are Sunny and Yes), and then $P(Y \mid S) = \frac{3/14}{5/14} = \frac{3}{5}$ by the definition of conditional probability, with no Bayes' theorem. The multiplication rule $P(Y \cap S) = P(S \mid Y)P(Y) = \frac{3}{9} \cdot \frac{9}{14} = \frac{3}{14}$ gives the same number.]

[01:32:32] The instructor agrees with the second student. Here Bayes' theorem is used because the conditional probability is reversed: $Y$ given $S$ is turned into $S$ given $Y$, times $P(Y)$, divided by the probability of the total event, which is $P(S)$, not $P(Y)$. He writes, over several struck-out attempts [on screen, slide 16]:

$$P(Y \mid S) = \frac{P(S \mid Y)\,P(Y)}{P(S \mid Y)\,P(Y) + P(S \mid N)\,P(N)}.$$

While writing the denominator he says "probability of $S$ intersection $Y$ into probability of $Y$ plus probability of $S$ intersection no into probability of no". [Note for the writer: a slip of the tongue. The denominator is $P(S) = P(S \mid Y)P(Y) + P(S \mid N)P(N) = \frac{3}{14} + \frac{2}{14} = \frac{5}{14}$, as written in the ink. $P(S \cap Y) \cdot P(Y)$ would be $\frac{3}{14} \cdot \frac{9}{14}$, which is not a term of the total probability sum.]

[01:33:19] The student says they are still confused and will explore it further; the instructor agrees.

### The Naive Bayes classifier

[01:33:25] [slide 18] The instructor says this concept is an interesting one. A Naive Bayes classifier is a set of simple and efficient machine learning algorithms used to solve various classification and regression problems. What it introduces is an assumption: conditional independence among the input features. The meaning of conditional independence will be studied in detail. Why assume it: once it is assumed, the computation becomes very simple, and the computational cost reduces a lot. That is the reason conditional independence is used. Naive Bayes is also used in text classification, and in many other places.

[01:34:28] [slide 19, 14 seconds; not discussed] [01:34:34] He says he will go straight to conditional independence.

### Conditional independence

[01:34:34] [slide 20] Naive Bayes assumes conditional independence among the input features, given the class label: the input features are assumed to be conditionally independent of one another, given the target class.

The definition: $X$ is said to be conditionally independent of $Y$ given $Z$ if the probability distribution of $X$ is independent of the value of $Y$, given the value of $Z$. Mathematically,

$$P(X = x_i \mid Y = y_j, Z = z_k) = P(X = x_i \mid Z = z_k) \quad \text{for all } i, j, k.$$

[01:35:38] He reads it: the comma in the condition means intersection, $Y = y_j$ and $Z = z_k$. $X = x_i$ means the random variable takes the value $x_i$. The probability that $X$ takes the value $x_i$, given the intersection of $Y = y_j$ and $Z = z_k$, does not depend on the event $Y = y_j$: it equals the probability that $X = x_i$ given $Z = z_k$ alone. Written simply,

$$P(X \mid Y \cap Z) = P(X \mid Z),$$

whether $Y$ occurs or not; one does not have to bother about $Y$.

[01:36:20] Day-to-day examples. First, the probability that thunder occurs given rain and lightning. Rain is $Y$, lightning is $Z$, thunder is $X$. If there is lightning, thunder follows: thunder depends directly on lightning, no matter whether it is raining or not. So

$$P(\text{Thunder} \mid \text{Rain} \cap \text{Lightning}) = P(\text{Thunder} \mid \text{Lightning}).$$

[01:37:10] Second, flu given fever and a blood test result. The blood test result tells whether there is flu, whether or not there is fever; the fever is secondary. Here fever is $Y$, the blood test result is $Z$, and $X$ is the person having flu, which depends on the blood test result. So

$$P(\text{Flu} \mid \text{Fever} \cap \text{Blood test}) = P(\text{Flu} \mid \text{Blood test}).$$

[01:37:44] He says the next step is to derive, mathematically, what conditional independence gives for a number of events.

[01:38:01] [slide 20, with a short look at slide 21 at 01:37:58] [Q] A student says the formula is understood, but asks why fever is removed in the second example, or rain in the first.

[A] [01:38:13] The instructor says that if lightning has happened, thunder will definitely happen; it does not depend on the rain. Of course thunder is related to rain, but it depends directly only on lightning, and that is how $Y$ is eliminated.

[Note for the writer: a useful way to put the answer: conditional independence does not say that $X$ and $Y$ are unrelated. Thunder and rain do go together, because both come with storms. It says that once $Z$ is known, knowing $Y$ as well changes nothing about $X$. Once it is known whether there was lightning, also knowing whether it rained does not change the chance of thunder.]

### Applying conditional independence: two features given the class

[01:38:41] [slides 20 and 21 in turn, slide 21 from 01:39:06, written on] The instructor points out a difference from the previous slide. There, the intersection was after the bar, in the condition: $P(X \mid Y \cap Z)$. Conditional independence in that form reads $P(X_1 \mid X_2 \cap Y) = P(X_1 \mid Y)$, which is the slide's example $P(X_1 \mid X_2, Y) = P(X_1 \mid Y)$. Now he wants a formula for $P(X_1 \cap X_2 \mid Y)$, where the intersection comes before the bar.

[01:39:43] The multiplication rule for this case [heard: "South" for "So"] is

$$P(X_1, X_2 \mid Y) = P(X_1 \mid X_2, Y)\,P(X_2 \mid Y).$$

If conditional independence holds, then

$$P(X_1 \cap X_2 \mid Y) = P(X_1 \mid Y)\,P(X_2 \mid Y),$$

which he writes at the bottom of the slide [on screen: $P(X_1, X_2 \mid Y) = P(X_1 \mid Y) \cdot P(X_2 \mid Y)$, in red]. The derivation is simple: look at the right-hand side of the multiplication rule. [Instructor asks] the class for the formula for $P(X_1 \mid X_2, Y)$. Because of the independence, $P(X_1 \mid X_2, Y)$ is the probability of $X_1$ "comma $Y$". [Note for the writer: a slip of the tongue. Under conditional independence $P(X_1 \mid X_2, Y) = P(X_1 \mid Y)$, "$X_1$ given $Y$", as on the slide; substituting this into the multiplication rule gives $P(X_1, X_2 \mid Y) = P(X_1 \mid Y)\,P(X_2 \mid Y)$.] So the result comes directly from the multiplication rule.

[01:40:47] But how is the multiplication rule itself proved, that $P(X_1, X_2 \mid Y)$ equals $P(X_1 \mid X_2, Y)\,P(X_2 \mid Y)$? [on screen, slide 21: ticks over the multiplication rule, its right-hand side underlined; at the top right, an arrow to "RHS", then $= P(X_1, X_2 \mid Y)$ and $= P(X_1 \mid X_2, Y)\,P(X_2 \mid Y)$, underlined.]

[01:41:24] He starts with the right-hand side [on screen: "RHS $= \frac{P(\ \ )}{P(\ \ )}$", filled in during the next minutes]. [Instructor asks] for the conditional probability formula for the first factor, $P(X_1 \mid X_2, Y)$; the second factor, $P(X_2 \mid Y)$, he keeps as it is for now. $X_2, Y$ means $X_2 \cap Y$, so the denominator of the first factor is $P(X_2 \cap Y)$:

$$\text{RHS} = \frac{P(X_1 \cap X_2 \cap Y)}{P(X_2 \cap Y)} \cdot P(X_2 \mid Y).$$

[The part ends here, in the middle of the proof; part 6 continues it from 01:42:35 with the formula $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$ and $B = X_2 \cap Y$. The completed ink on slide 21 and slide 22 shows the remaining steps: $P(X_2 \mid Y) = \frac{P(X_2 \cap Y)}{P(Y)}$, the two $P(X_2 \cap Y)$ cancel, and the right-hand side becomes $\frac{P(X_1 \cap X_2 \cap Y)}{P(Y)} = P(X_1 \cap X_2 \mid Y)$, the left-hand side.]

## Part 6 of 6 (01:42:35 to 02:02:22)

This part finishes the proof that, for two features that are conditionally independent given the class, $P(X_1 \cap X_2 \mid Y) = P(X_1 \mid Y)\,P(X_2 \mid Y)$. The instructor starts it in ink on slide 21, a student asks him to explain the last step again on a blank slide, and he writes the whole proof out a second time on slide 22. He states the general form for $n$ features, says that conditional independence lowers the cost of estimation, and leaves slide 23 (the number of parameters) for the class to read. A student asks for a real example, and the instructor gives one on slide 24, real estate data where price depends on the area in square feet and the area is worked out from length and breadth; the student objects that length and area are not independent. The instructor then puts up slide 25 (the Naive Bayes classifier) and stops: he will teach it next time, slowly, in 20 to 30 minutes. The rest is questions about practice problems, how to reach the instructor and the learning facilitator, the discussion forum, quizzes and assignments, and whether the slides will be shared.

### The two-feature product rule, worked on slide 21

[01:42:35] [slide 21] The instructor is proving the line on the slide

$$P(X_1, X_2 \mid Y) = P(X_1 \mid X_2, Y)\,P(X_2 \mid Y),$$

where a comma means "and" (intersection). He starts from the right-hand side and uses the conditional probability formula, which he has ringed on the left of the slide:

$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}.$$

Here, in the first factor, $B$ is replaced by $X_2 \cap Y$. [Instructor asks] He asks the class what the formula then gives. [Class] [01:43:19] Students answer with pieces of it ("X2 intersection", "probability of ..."). [unclear: the replies are fragments in the captions.]

[01:43:22] He spells it out: with $A = X_1$ and $B = X_2 \cap Y$,

$$P(X_1 \mid X_2 \cap Y) = \frac{P(X_1 \cap X_2 \cap Y)}{P(X_2 \cap Y)}.$$

The second factor $P(X_2 \mid Y)$ also gets the formula written out:

$$P(X_2 \mid Y) = \frac{P(X_2 \cap Y)}{P(Y)}.$$

So the right-hand side is

$$\text{RHS} = \frac{P(X_1 \cap X_2 \cap Y)}{P(X_2 \cap Y)} \cdot \frac{P(X_2 \cap Y)}{P(Y)},$$

and the two $P(X_2 \cap Y)$ cancel [on screen: in ink at the bottom right of slide 21, the two $P(X_2 \cap Y)$ struck out].

[01:44:24] For the left-hand side he writes the comma as an intersection, $P((X_1 \cap X_2) \mid Y)$ [on screen: written in ink at the left of slide 21, beside the second bullet], and asks the class to say what it equals.

[Q] [01:44:56] A student asks him to explain the last step again.

[A] [01:44:59] He agrees. [on screen: from 01:44:48 the slide show is ended and started again; a dialog asks whether to keep the ink, then the editor and the presenter view show briefly.]

[Q] [01:45:12] A student asks him to use a blank slide, so the class can follow it more easily.

[A] [01:45:15] He says he will.

### The same proof again, on a blank slide

[01:45:54] [slide 22] On a new blank slide he writes what he wants to prove (a comma means intersection):

$$P(X_1 \cap X_2 \mid Y) = P(X_1 \mid X_2 \cap Y) \cdot P(X_2 \mid Y).$$

[01:46:38] He starts with the right-hand side. He calls $X_1$ "A" and $X_2 \cap Y$ "B" [on screen: "A" and "B" written under the first line], so the first factor is $P(A \mid B)$, and he uses

$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}, \qquad A = X_1, \quad B = X_2 \cap Y$$

[on screen: written at the top right]. After the bar there is $X_2 \cap Y$. [Instructor asks] He asks the class for the numerator. [Class] [01:47:36] A student answers [unclear: the captions give "Bye", probably "Y", ending "$X_1$ intersection $X_2$ intersection $Y$"].

[01:47:37] He confirms, and divides by $P(B) = P(X_2 \cap Y)$. For $P(X_2 \mid Y)$ he writes the formula straight away, $\frac{P(X_2 \cap Y)}{P(Y)}$. So

$$\text{RHS} = \frac{P(X_1 \cap X_2 \cap Y)}{P(X_2 \cap Y)} \cdot \frac{P(X_2 \cap Y)}{P(Y)},$$

and [01:48:01] the two $P(X_2 \cap Y)$ cancel [on screen: both struck out], leaving $\frac{P(X_1 \cap X_2 \cap Y)}{P(Y)}$.

[01:48:09] Then the left-hand side. [01:48:35] Here $X_1 \cap X_2$ plays the part of $A$ and $Y$ the part of $B$, so by the same formula

$$\text{LHS} = P(X_1 \cap X_2 \mid Y) = \frac{P(X_1 \cap X_2 \cap Y)}{P(Y)}.$$

Both sides are the same [on screen: two vertical strokes between RHS and LHS, read as "equal"]. [Class] [01:48:56] A student says yes. So he has shown first that

$$P(X_1 \cap X_2 \mid Y) = P(X_1 \mid X_2 \cap Y)\,P(X_2 \mid Y).$$

[01:49:29] Now he uses the assumption: the features are independent given $Y$, so by the definition of conditional independence (slide 20) the $X_2$ in the first factor can be skipped, $P(X_1 \mid X_2 \cap Y) = P(X_1 \mid Y)$ [on screen: the $X_2$ in that factor struck out and ticked]. Therefore

$$P(X_1 \cap X_2 \mid Y) = P(X_1 \mid X_2 \cap Y)\,P(X_2 \mid Y) = P(X_1 \mid Y)\,P(X_2 \mid Y)$$

[on screen: this line ringed at the bottom of slide 22]. He says the features $X_1, X_2$ are independent features [Note for the writer: what is assumed is conditional independence of $X_1$ and $X_2$ given $Y$, that is $P(X_1 \mid X_2 \cap Y) = P(X_1 \mid Y)$. He also says "now $X_2$ and $Y$ are independent", which is a slip: $X_2$ and $Y$ are not assumed independent; if they were, the features would carry no information about the class.] This is what conditional independence means, and he stresses that this formula is very important and will be used frequently.

The proof was checked: both sides equal $\frac{P(X_1 \cap X_2 \cap Y)}{P(Y)}$, so the multiplication rule holds for any events with $P(X_2 \cap Y) > 0$, and the final product needs the conditional independence assumption.

### The general form for $n$ features

[01:49:29] Similarly, he says, one can derive it for $n$ features:

$$P(X_1 \cap X_2 \cap \cdots \cap X_n \mid Y) = \prod_{j=1}^{n} P(X_j \mid Y) = P(X_1 \mid Y)\,P(X_2 \mid Y) \cdots P(X_n \mid Y).$$

[01:50:33] [slide 21 from 01:50:16, where the product formula is on the slide, with the expanded product written under it in ink] He explains that the product symbol is the capital pi, and its meaning is $P(X_1 \mid Y)$ times $P(X_2 \mid Y)$, and so on, multiplied. This is what is called conditional independence. [Note for the writer: the $n$-feature form comes from applying the multiplication rule repeatedly, $P(X_1, \ldots, X_n \mid Y) = P(X_1 \mid X_2, \ldots, X_n, Y)\,P(X_2 \mid X_3, \ldots, X_n, Y) \cdots P(X_n \mid Y)$, and then dropping the other features from each condition by the assumption.]

### Why assume it: the cost of estimation

[01:50:33] He says he leaves one thing to the class: the reason conditional independence is assumed here is that it reduces the estimation cost a lot. He asks them to go through the slide, and says he will explain next time how conditional independence reduces the estimation cost, if they do not understand it.

[01:50:56] [slide 23] [on screen: slide 23, "Question: Number of Parameters", shown for about 30 seconds and not read out.] The slide says that to describe $P(X_1, \ldots, X_n \mid Y)$ and $P(Y)$ with all $X_i$ and $Y$ binary, $2(2^n - 1) + 1$ parameters are needed without the conditional independence assumption and $2n + 1$ with it. [Note for the writer: checked; for $n = 3$ this is $2(8 - 1) + 1 = 15$ against $2 \cdot 3 + 1 = 7$. The instructor did not go through this slide; it is to be explained next time.]

[Q] [01:51:38] [slide 22] A student checks: on the right side, in the first factor, $X_2$ was removed because the features are independent given $Y$?

[A] [01:51:41] The instructor says yes, exactly.

### A real example: real estate data

[Q] [01:51:48] The same student says the formula can be followed, but not how it makes sense; the student asks for a real example.

[A] [01:51:58] [slide 24] The instructor takes real estate data and writes a row of features on a blank slide [on screen: "Real Estate", then "House No.", "Length" (with "breadth" squeezed after it), "No. of Area Sq Feet" boxed, a struck-out "Pr", "Location" [unclear: the handwriting reads like "Locn"; he says "location"], and "Price"]. The columns are the house number, the length of the house, the area or number of square feet, the price, the location and so on. [01:53:04] The dependent variable would be the price [on screen: "Y" written over "Price"].

[01:53:09] The price depends directly on the number of square feet. The number of square feet can be calculated from the length and the breadth. So instead of using the length (and breadth), you can directly use the area: you can skip the length and use the area directly for the price [on screen: an arrow from Price back to Area, an arrow from Area back to Length, "X" ringed over Length, "Z" over Area, joined by an arc]. That, he says, is what he means here.

[Q] [01:53:50] The student objects: $X_1$ and $X_2$ are supposed to be independent, but here area depends on length, and the price is $Y$; so length and area are dependent features, not independent.

[A] [01:54:05] The instructor agrees that length and area are dependent. But what he ultimately wants is the price, $Y$, and the price depends directly on the area in square feet, which is calculated from length and breadth and in the end gives you the area. So without using the length you can go directly from the area to the price. If the area were not there, then you would require both (length and breadth), and you could not say they are independent. That is where conditional independence is. [Note for the writer: the example fits the pattern of slide 20 with Length as $X$, Price as $Y$ and Area as $Z$: once the area is known, the length tells nothing more about the price, $P(\text{Price} \mid \text{Length}, \text{Area}) = P(\text{Price} \mid \text{Area})$, or equally $P(\text{Length} \mid \text{Price}, \text{Area}) = P(\text{Length} \mid \text{Area})$. Here the conditioning variable is the area, a feature. The Naive Bayes assumption is a different statement: the features are independent of each other given the class (here, the price). Length and area are not independent given the price, since the area is computed from the length and breadth, so the student's objection is right for the Naive Bayes assumption. Use the example, if at all, only for the slide 20 idea.]

### The Naive Bayes classifier, left for next time

[01:54:52] [slide 25] The instructor puts up the Naive Bayes classifier slide and says he does not want to rush it, so he will stop for today. The Naive Bayes [heard: "name place", "name based"] classifier is a very important thing and he wants to go a little slowly. Next time he will take this left-out part first, which will take at least 20 to 30 minutes, and then go to the next topic.

[01:55:30] He asks the class to go through two things before then: this slide on the Naive Bayes classifier [heard: "is place fair"], and how conditional independence reduces the cost of estimation, which is why the assumption is made. He links it to Mathematical Foundations for Machine Learning (MFML): there the class has met linearly independent and linearly dependent vectors. What is computed there is also the dependency in the data, for example redundant data, and these ideas are all related to each other.

### Questions at the end

[01:56:40] He asks whether there are any questions today.

[Q] [01:56:41] A student asks for some questions to work on for practice.

[A] [01:56:55] The instructor says they are in the slides: many practice problems are at the end of the deck. The deck has 73 slides, of which only about 51 are covered in class; the rest are practice problems.

[Q] [01:57:23] A student asks how to reach the instructor, or someone else who can help, with doubts while solving problems.

[A] [01:57:35] Through email only; there is no other way. If some discussion is needed, the student can fix a time with the instructor or with the section's learning facilitator, and a one-to-one meeting can be arranged if needed.

[Q] [01:58:18] The student asks how to set up a one-to-one meeting.

[A] [01:58:19] First contact the instructor by email and get the explanation by email. A small doubt that can be cleared very quickly can be asked in class. Anything that takes longer should go by email, because the syllabus has to be covered in 16 lectures [unclear: he says "16 lecture hours ... each lecture hour is 22 hours ... 16 lectures"; perhaps 16 lectures of 2 hours each]. If further discussion is needed after that, a meeting can be fixed.

[Q] [01:59:13] The student checks: for the learning facilitator and the one-to-one meeting, should the student send an email to fix it?

[A] [01:59:19] Yes, send an email.

[Q] [01:59:22] The student asks whether the support email ID the institute has provided is the way to do it.

[A] [01:59:28] The instructor says that is another way, but it is not being followed. He mentions a discussion forum in the e-learning portal, where students can discuss among themselves as well as with the instructor and the learning facilitator. He will check whether it is enabled. On such a forum, a student who finds an easier way of doing something can tell the others, and if somebody gives a wrong explanation, others can point it out; that way everyone learns.

[02:00:22] The student remarks that the class does not use that portal for discussion. [02:00:26] The instructor says he will look into it; for now email is better, and the forum would be a very good way of learning.

[Q] [02:00:39] A student asks when the quizzes and assignments are.

[A] [02:00:40] Assignments will be posted very soon. The dates for quizzes and assignments still have to be fixed, and that will be done very soon. He then closes the class, saying he has another class.

[Q] [02:01:06] A student says some steps of the Bayes' theorem derivation at the start of the lecture were missed, and asks him to explain them.

[A] [02:01:15] The instructor says he has to go to another class, so he is stopping now. The learning facilitator can explain it, or the student can contact him by email: the names of the instructor and the learning facilitator are on the course page in Taxila [heard: "Taxila", "taxi"], the e-learning portal. If the student still cannot follow it, they will help. The student can also join the next class a little early, and it will be explained then.

[Q] [02:02:13] A student asks whether this deck, with the blank slides written on, will be shared, meaning the whole deck.

[A] [02:02:15] The instructor says the lecture slides are shared on the e-learning portal (Taxila). [on screen: slide 25 in the editor, deck slide 37 of 78, then a dialog asking whether to save the changes to the deck.]

[02:02:22] The student thanks him. The part, and the recording's speech, ends here.
