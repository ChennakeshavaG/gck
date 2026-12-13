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
