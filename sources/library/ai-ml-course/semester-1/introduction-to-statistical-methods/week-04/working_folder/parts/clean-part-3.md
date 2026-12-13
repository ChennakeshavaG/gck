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
