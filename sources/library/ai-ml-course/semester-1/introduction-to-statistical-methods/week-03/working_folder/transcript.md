# Transcript: ISM lecture 3 (Introduction to Statistical Methods, week 3, 2026-11-14)

The recording made readable, joined from six cleaned parts. One deck, "ISM_Session3", is on screen throughout: conditional probability and the reduced sample space, the multiplication rule, three worked examples, independent events with three more examples, then the law of total probability with the gas station and binary channel examples. Slide numbers are those of `slides.md`. People appear as "the instructor" and "a student".

## Part 1 of 6 (00:00:41 to 00:22:46)

This part opens lecture 3. The instructor sets out the day's three topics (conditional probability, independent events, total probability), motivates conditional probability with a disease and blood test example, and gives the notation $P(B \mid A)$ and the formula $P(B \mid A) = P(A \cap B)/P(A)$. From it he gets $P(A \cap B) = P(A)\,P(B \mid A)$, and shows why the definition of independent events from lecture 2, $P(A \cap B) = P(A)\,P(B)$, follows: for independent events $P(B \mid A) = P(B)$. He explains the reduced sample space with the Venn diagrams on slide 05, then states the multiplication rule for three events and for $n$ events, and, after a student asks how the three-event rule comes about, draws three overlapping circles and writes the two conditional probabilities that make it up. He then starts Example 1, the loan defaults table, and sets up part a. The part ends mid-sentence, while the instructor is writing down $P(A \cap B)$ for part a. The greeting is left out.

### The day's topics

[00:00:49] [slide 01 from 00:01:08] The instructor says a new topic starts today. [00:01:12] So far the class has dealt with probabilities that can be computed in a straightforward way: the number of favourable outcomes divided by the total number of outcomes. Sometimes, though, one event may affect the probability of another event, and that has to be taken into account. This is where the concept of **conditional probability** comes in. Together with it the class will see **independent events**, and finally **total probability**. These are the three things in probability theory for today (slide 01, Agenda).

### Conditional probability: the idea and the notation

[00:02:16] [slide 02 from 00:02:22] The instructor repeats that one event may affect another: the probabilities assigned to various events depend on the experimental situation when the assignment is made. [slide 03 from 00:02:40] The class will examine how the information that an event $A$ has occurred affects the probability assigned to $B$. He stresses the wording: he is not saying that event $A$ affects event $B$; it affects the *probability* of the other event, and the class has to be careful with these words. [Note for the writer: at this point the instructor says "so that we call it as independent events". From the context he means conditional probability, or dependence between events: the sentence is about one event changing the probability of another. Independent events are the opposite case, where it does not.]

[00:03:17] [slide 03] His example: $B$ might refer to an individual having a particular disease in the presence of certain symptoms. If a blood test is performed on the individual and the result is negative, the probability of having the disease will change. It depends on whether the person really has the disease or not, and the test result affects that probability. (The slide adds that the probability should decrease, but not usually to zero, since blood tests are not infallible; the instructor did not read this part out.)

[00:03:17] The notation is $P(B \mid A)$: "B", a straight vertical line, "A". The instructor reads it aloud as "B by A". [00:04:18] It means the probability of the event $B$ if the event $A$ has already occurred. This is what is called the **conditional probability**. [Note for the writer: the instructor reads $P(B \mid A)$ as "B by A" throughout the lecture, but slide 04 itself says to read it as "B given A", not "B by A". The posts should say "the probability of B given A".]

[Q] [00:04:57] A student who joined five minutes late asks the instructor to repeat this.

[A] [00:05:02] [slide 03; slide 04 from 00:05:44] The instructor repeats: today's topic is conditional probability, where one event may affect the probability of another event, and he will give many examples today. $P(B \mid A)$ means the probability of event $B$ if $A$ has already occurred.

### The formula for conditional probability

[00:05:02] [slide 04 from 00:05:44] The formula is simple. Since $A$ has already occurred, the total probability is taken to be $P(A)$, so

$$P(B \mid A) = \frac{P(A \cap B)}{P(A)}.$$

[00:06:05] [slide 04] How to remember it: the numerator is always $P(A \cap B)$, and the denominator is whatever comes after the vertical line. In the same way one can ask for the probability of $A$ given $B$, that is, if $B$ has already occurred, what is the probability that $A$ will occur. The numerator is again $P(A \cap B)$, and the denominator is now $P(B)$:

$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}.$$

(Slide 04 writes the numerator of the first formula as $P(A \text{ and } B)$; the instructor says "A and B" is the same as $A \cap B$.)

[00:06:05] From these one also gets a formula for $P(A \cap B)$. [00:07:08] [slide 04]

$$P(A \cap B) = P(A)\,P(B \mid A),$$

which needs the denominator to be nonzero, otherwise one cannot divide. Similarly

$$P(A \cap B) = P(B)\,P(A \mid B), \qquad P(B) \ne 0.$$

Both are the same, and both equal $P(A \cap B)$. [Note for the writer: for the first form the instructor says "probability of B not equal to 0". The condition there is $P(A) \ne 0$, since $P(B \mid A)$ divides by $P(A)$; slide 04 has it right. $P(B) \ne 0$ goes with the second form.]

### Why independent events satisfy $P(A \cap B) = P(A)\,P(B)$

[00:07:08] [slide 04] The class has already defined independent events (lecture 2).

[Instructor asks] [00:07:08] How are $A$ and $B$ defined to be independent? They are independent if $P(A \cap B)$ equals what?

[Class] [00:08:10] Probability of $A$ into probability of $B$.

[00:08:13] [slide 04] Good: $P(A \cap B) = P(A)\,P(B)$. The instructor says that last time he did not explain where that formula came from, and now the class can see why. Take the first form, $P(A \cap B) = P(A)\,P(B \mid A)$. If $A$ and $B$ are independent events, the occurrence of $A$ does not affect the probability of $B$.

[Instructor asks] [00:09:14] So what is $P(B \mid A)$?

[Class] [00:09:19] Probability of $B$.

[00:09:22] [slide 04] Yes: $P(B \mid A)$ is just $P(B)$, because $A$ is not affecting it. Whether $A$ occurs or does not occur does not matter if they are independent. Putting this into the formula gives straight away

$$P(A \cap B) = P(A)\,P(B),$$

and that is why the definition of independence was given that way. Similarly, from $P(A \cap B) = P(B)\,P(A \mid B)$: if the events are independent, $P(A \mid B)$ is simply $P(A)$, giving the same product. So the definition of independence is a valid one, and it agrees with the conditional probability formula.

### The reduced sample space (slide 05)

[00:09:26] [slide 04; slide 05 from 00:10:12] The instructor turns to the Venn diagram on slide 05. [00:10:28] [slide 05] Event $A$ is one circle and event $B$ is the other; the whole box is the set of all outcomes, the sample space. The overlap is $A \cap B$. In $P(A \mid B) = P(A \cap B)/P(B)$, $B$ is now taken as the entire thing, and the overlap $A \cap B$ is measured against it; that division gives the conditional probability. (Slide 05 states this in bullets: conditioning on an event $B$ means assuming $B$ has occurred; the original sample space $S$ or $\Omega$ is restricted to $B$; all outcomes outside $B$ are excluded; and, in red, $B$ becomes the new effective sample space, with probabilities recalculated relative to $B$. The left diagram shades only the overlap, labelled $\mathbb{P}[A \cap B]$; the right one shades all of $B$, labelled $\mathbb{P}[A \cap B]/\mathbb{P}[B]$.)

[Q] [00:11:04] [slide 05] A student asks whether one can say that independence depends on conditional probability: that is, when two events are independent, conditioning has no effect.

[A] [00:11:13] The instructor first starts to say that independent events do not ... ; the student restates: if independent events occur, then conditional probability "will not occur", can one say it like that? [00:11:32] The instructor agrees: if $A$ and $B$ are independent, then the conditional probability and the plain probability are one and the same ($P(B \mid A) = P(B)$). The student is "very much correct".

### The multiplication rule

[00:11:46] [slide 06 from 00:11:54] The formula $P(A \cap B) = P(A)\,P(B \mid A)$ can be generalised. [Note for the writer: the instructor says "probability of B by A into probability of B by A" here; it is a slip for $P(A)\,P(B \mid A)$.] For three events $A$, $B$, $C$:

$$P(A \cap B \cap C) = P(A)\,P(B \mid A)\,P(C \mid A \cap B).$$

The class will not derive this formula formally. In case all three are independent: $B$ is independent of $A$, so $P(B \mid A) = P(B)$; [00:12:46] $C$ is independent of both $A$ and $B$, so $P(C \mid A \cap B) = P(C)$. Then $P(A \cap B \cap C)$ is the product $P(A)\,P(B)\,P(C)$. But for general events, not necessarily independent, the formula above is the one to use. This is known as the **multiplication rule of probability**.

[00:12:46] [slide 06] It generalises to $n$ events. If $A_1, A_2, \dots, A_n$ are events, then

$$P(A_1 \cap A_2 \cap \cdots \cap A_n) = P(A_1)\,P(A_2 \mid A_1)\,P(A_3 \mid A_1 \cap A_2)\,P(A_4 \mid A_1 \cap A_2 \cap A_3) \cdots P(A_n \mid A_1 \cap A_2 \cap \cdots \cap A_{n-1}).$$

[00:13:48] The way to remember it: start with $P(A_1)$, and each next factor is the probability of the next event given all the earlier ones. [Note for the writer: at 00:12:46 the instructor says "probability of A1 A2 given A1"; he means $P(A_2 \mid A_1)$, as he then says and as the slide has.]

[Q] [00:14:05] A student asks how $P(C \mid A \cap B)$ comes into the formula, and whether it can be derived.

[A] [00:14:17] The instructor says it can be visualised for three events and goes to draw it. [00:15:02] His tablet is not connected at first, so there is a short pause before he can write. [00:15:24] [slide 06] He draws three events [on screen: in red ink on slide 06, a box labelled S holding three overlapping circles A, B and C, with the part where all three overlap filled in]. The box is the sample space $S$; the region common to all three circles is $A \cap B \cap C$. $P(A)$ is the whole circle $A$ [on screen: circle A hatched]. Then he writes [on screen: $P(B \mid A)$ underlined in the slide's blue formula, and below it, $P(B \mid A) = \frac{P(A \cap B)}{P(A)}$]:

$$P(B \mid A) = \frac{P(A \cap B)}{P(A)}.$$

[00:16:31] [Instructor asks] The probability of $A \cap B$ divided by what? [00:16:58] [Class] Probability of $A$.

[00:16:57] Similarly, $P(C \mid A \cap B)$ is $P(A \cap B \cap C)$ divided by something. [Instructor asks] Divided by what? [00:17:19] [Class] $A \cap B$. He writes [on screen: $P(C \mid A \cap B) = \frac{P(A \cap B \cap C)}{P(A \cap B)}$]:

$$P(C \mid A \cap B) = \frac{P(A \cap B \cap C)}{P(A \cap B)}.$$

[00:17:26] [slide 06] He says that is what the formula means: this is the Venn diagram for three events. For four events one has to draw one more circle in the same way and visualise it; the region common to all of them is what the product gives. [Note for the writer: the instructor does not say the last step aloud. Putting the two definitions into the right side of the rule, $P(A)$ and $P(A \cap B)$ cancel: $P(A) \cdot \frac{P(A \cap B)}{P(A)} \cdot \frac{P(A \cap B \cap C)}{P(A \cap B)} = P(A \cap B \cap C)$. That is the derivation the student asked for. A student's name spoken at 00:17:04 is left out.]

### Example 1: loan defaults by age, setting up part a

[00:17:26] [slide 07 from 00:17:48] The instructor says: let us see some examples of how one event affects the other. [Note for the writer: he says "examples of the independent events" here; the examples that follow are conditional probability examples.] The table gives people in different age groups who have and have not defaulted on loans. The age groups are three: young, middle-aged and senior citizens. [00:18:29] Each group is split into two: no loan default, and yes, they have defaulted on a loan.

| Loan default | Young | Middle-aged | Senior citizens | Total |
| --- | --- | --- | --- | --- |
| No | 10503 | 27368 | 259 | 38130 |
| Yes | 3586 | 4851 | 120 | 8557 |
| Total | 14089 | 32219 | 379 | 46687 |

He reads off that the total number of young people is 14,089, and says that among them the number with no loan default is 3,586. [Note for the writer: this is a slip. Among the young, 10,503 did not default and 3,586 did default; $10503 + 3586 = 14089$. The table itself adds up: rows $10503 + 27368 + 259 = 38130$ and $3586 + 4851 + 120 = 8557$; columns $10503 + 3586 = 14089$, $27368 + 4851 = 32219$, $259 + 120 = 379$; grand total $38130 + 8557 = 14089 + 32219 + 379 = 46687$.]

[00:18:29] [slide 07; a glance at slide 08 from 00:20:14 to 00:20:32] Here age and default are linked: one event affects the other. Part a asks: what is the probability that a person will not default on the loan, given he or she is middle-aged? [00:19:31] "Given" means "if": if the person is middle-aged, what is the probability that the person will not default on the loan? This is where conditional probability comes in. How to recognise a conditional probability question: look for words like "if" or "given". "Given" marks the condition; here the condition is that the person is middle-aged [on screen: "given he/she is middle-aged" underlined in part a].

[00:19:31] He first starts to name the events as $A$ = the person will not default on the loan, $B$ = the person is middle-aged, then [00:20:35] [slide 07 from 00:20:32] changes them round and writes [on screen: "A → a person is middle age", "B → not default on loan"]:

- $A$: the person is middle-aged;
- $B$: the person does not default on the loan.

[Instructor asks] [00:20:35] With this notation, what is asked?

[Class] [00:21:30] Probability of $B$ given $A$. (One student says "A intersection B".)

[00:21:39] [slide 07] The instructor confirms: $P(B \mid A)$, not $P(A \mid B)$, because the condition is that the person is middle-aged. [00:21:44] $P(B \mid A)$ asks: if $A$ occurs, that is, if the person is already middle-aged, what is the probability that the person does not default on the loan? This is how conditional probability comes into the picture. The formula is the simple one [on screen: $P(B \mid A) = \frac{P(A \cap B)}{P(A)}$ written at the right]:

$$P(B \mid A) = \frac{P(A \cap B)}{P(A)}.$$

$A \cap B$ means both must hold: the person is middle-aged and has not defaulted on the loan.

[Instructor asks] [00:21:44] Can you tell me that number?

[Class] [00:22:42] 27,368.

[00:22:44] [slide 07] The instructor says "Good, 27,368" [on screen: a tick beside 27368 in the table] and begins to write "this is equal to 27,368 ...". [Note for the writer: as a probability, $P(A \cap B) = \frac{27368}{46687} = 0.5862 \approx 0.59$, and $P(A) = \frac{32219}{46687} = 0.6901 \approx 0.69$, so part a is $P(B \mid A) = \frac{27368}{32219} = 0.8494 \approx 0.85$. Part 2 shows the lecturer and the class going back and forth over which total to divide by; see the notes on slides 07 and 08 in `slides.md`.]

[The part ends here, mid-sentence, at 00:22:46, while the instructor is writing down $P(A \cap B)$ for part a.]

## Part 2 of 6 (00:22:54 to 00:40:09)

This part finishes Example 1 (loan defaults by age, slides 07 and 08) and starts Example 2 (audio components, slide 09). The instructor had begun Example 1 with his own notation, A for "the person is middle-aged" and B for "the person does not default", and asked for $P(B \mid A)$. Here he and the class work out $P(A \cap B) = 27368/46687 = 0.59$, after some back and forth over which total to divide by. On the deck's solution slide (08) the letters are the other way round, which causes confusion and several student questions; the instructor then rewrites the notation on slide 07 to match the deck (A: does not default, B: middle-aged) and goes through both parts: (a) $P(A \mid B) = 0.59/0.69 = 0.85$ and (b) $P(B \mid A) = 0.59/0.82 = 0.72$. He closes the example with other questions the same table can answer and the advice that writing the notation correctly solves most of the problem. Then he reads out Example 2, where the event B (a compact disc player) is contained in A (an audio component), and starts to explain what that containment means. The part ends in the middle of that explanation.

### Example 1: the probability of both events

[00:22:54] [slide 07] The table on the slide (deck slide 9 of 52) gives counts of people by age group and whether they defaulted on a loan:

| Loan default | Young | Middle-aged | Senior citizens | Total |
| --- | --- | --- | --- | --- |
| No | 10503 | 27368 | 259 | 38130 |
| Yes | 3586 | 4851 | 120 | 8557 |
| Total | 14089 | 32219 | 379 | 46687 |

The instructor's notation at this point (written on the slide in part 1): A is the event that a person is middle-aged, B the event that the person does not default on the loan, and the question in part (a) is $P(B \mid A) = \frac{P(A \cap B)}{P(A)}$. He has already written the count 27368 for $A \cap B$ [on screen: "27368" underlined, beside $P(B \mid A) = \frac{P(A \cap B)}{P(A)}$]. He says he next needs the probability of A, the probability that a person is middle-aged, then stops himself: first $P(A \cap B)$ itself has to be a probability, not a count.

[00:23:21] [Instructor asks] He asks how $P(A \cap B)$ is calculated: 27368 divided by what?

[Class] [00:23:27] Students call out different answers: "divided by forty-six [thousand]", "32,219".

[00:23:32] The instructor says 38,130, the number of people who do not default [on screen: he writes 38130 under the 27368 as a denominator].

[Q] [00:23:54] A student asks why it should be 38,000. Other students say it should be the total; one says it should be 32,000.

[A] [00:23:57] The instructor agrees it must be the total, because the probability is taken over the total number of people. He first reads the middle-aged column: there are 32,219 middle-aged people among the 46,687 people in all [on screen: 32219 and 46687 circled]. [00:24:51] Then he settles what $A \cap B$ is: he wants both events together, middle-aged and not defaulting. So the favourable number of outcomes is 27,368, and since both must occur among all the people, it is divided by the total number of people, 46,687 [on screen: the 38130 under 27368 struck out]:

$$P(A \cap B) = \frac{27368}{46687}.$$

### Computing P(A ∩ B) with the class

[00:25:54] [slide 08] [Instructor asks] He asks someone with a calculator to work out $27368 / 46687$, and says it must come out as zero point something, not one point something, and "0.5 something".

[Class] [00:26:13] Students answer 0.5862, that is 0.586, or 0.59.

[00:26:57] The instructor confirms this is what is calculated on the slide [on screen: slide 08, the deck's solution; at its top right he writes $P(A \cap B) = \frac{27368}{46687} = 0.59$, and ticks the slide's "$P(A \cap B) = 0.59$"].

[Note for the writer: $27368 / 46687 = 0.5862$, so 0.59 is right.]

[Q] [00:27:00] A student asks him to explain A and B ($A \cap B$) again.

[A] [00:27:07] The favourable number of outcomes is the people who have no loan default and are middle-aged, the intersection: 27,368. This is divided by the total number of people, 46,687, because the probability is for both events together among everyone; 32,219 would be only the middle-aged people, and the total is wanted. So $P(A \cap B) = 0.59$.

### Which letter is which: the deck's notation is the reverse

[Q] [00:27:47] A student asks how the 38,130 was arrived at, the denominator used for the probability of A.

[A] [00:27:59] The instructor says he will explain. Having found $P(A \cap B)$, he next needs the probability of A, which in his notation is the probability that a person is middle-aged. Looking at slide 08, where the deck has $P(A) = \frac{38130}{46687}$, he says something is wrong there, a typo [on screen: he starts writing "P(A" at the right of slide 08]. A student says it should be 32,000 by 46,000, and another says the slide has taken the events in the reverse order. The instructor agrees there is some error, then reads the deck's definition on slide 08: "Let A denote the event that a person will not default on the loan, and B be the event that he/she is middle aged." With A as not defaulting, the total number of people who do not default on the loan is 38,130, divided by the total number of people, 46,687. So the deck's $P(A) = 38130/46687$ is correct, and there is no error on the slide.

[Q] [00:29:45] A student objects that the 38,130 includes young, middle-aged and senior citizens, while the question is about the middle-aged.

[A] [00:30:14] Another student points out that the middle-aged probability is $P(B)$. The instructor explains that A denotes the event that a person does not default on the loan, so the number of all people who do not default, divided by the total number of people, gives the probability that a person does not default: that is $P(A)$.

[Q] [00:30:40] A student asks about the previous slide: the instructor had written the condition there as $P(B \mid A)$; was it mistaken?

[A] [00:30:54] [slide 07] The instructor goes back to slide 07 and reads his own notation: A is the person in middle age, B is not defaulting. He then sees that he took the letters the other way round from the deck, and another student agrees the notation used is the reverse. He thanks the student and rewrites the definitions to match the deck [on screen: the earlier A and B lines rubbed out and rewritten as "A → A person not default on loan", "B → A person in middle age"; a cross put before the struck-out 27368/38130].

### Part (a) in the deck's notation: P(A | B)

[00:31:30] With the new notation, part (a) is no longer $P(B \mid A)$. The question asks for the probability that a person will not default on the loan if he or she is middle-aged. "If your person is middle-aged" means B has occurred, so the question asks for

$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}.$$

[on screen: $P(B \mid A)$ struck through, and $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$ written at the right of part (b), with a tick.] He stresses that with his original notation the earlier $P(B \mid A)$ was correct; he changed the notation only so that it lines up with the slide. If the notation is written correctly, most of the problem is solved. So part (a) is not $P(A \cap B)$ divided by $P(A)$: that is the other question.

[00:33:45] $P(A \cap B)$ is already found, 0.59, so $P(B)$ is still needed. B is the event that the person is middle-aged.

[Class] [00:34:02] A student answers: 32,219 divided by the total.

[00:34:04] [slide 08] The instructor writes it on slide 08 [on screen: "P(A) =" struck out at the right, and $P(B) = \frac{32219}{46687}$ written under it, with a tick by the slide's 0.69]. He reads the deck's figure, already calculated there: [heard: "divided by 46,608" and "466 ... 6.69"]

$$P(B) = \frac{32219}{46687} = 0.69.$$

So

$$P(A \mid B) = \frac{P(A \cap B)}{P(B)} = \frac{0.59}{0.69} = 0.85.$$

[on screen: part (a) on slide 08 underlined.]

[Note for the writer: dividing the rounded figures gives $0.59 / 0.69 = 0.855$, which would round to 0.86. From the counts, $P(A \mid B) = \frac{27368}{32219} = 0.8494$, which is 0.85, so the slide's answer is right. Dividing the counts directly avoids the rounding: among the 32,219 middle-aged people, 27,368 did not default.]

### Part (b): P(B | A)

[00:35:28] [slide 07] The second part asks for the probability that a person is middle-aged, given he or she has not defaulted on the loan. He repeats the notation: A is a person who does not default on the loan, B a person who is middle-aged.

[00:36:17] [A student says the wrong window is being shared: the presenter view, with the next slide beside it, is on screen. The instructor closes and restarts the slide show; the ink on slide 07 is lost, and he writes the two definitions again from the start: "A → A person not default on the loan", "B → A person in middle age".]

[00:36:56] [slide 07] [Instructor asks] He asks what the second question asks for.

[Class] [00:37:14] A student answers: the probability of B given A.

[00:37:16] The instructor confirms: the previous part was $P(A \mid B)$, this one is $P(B \mid A)$ [on screen: a tick after part (b), and $P(B \mid A) = ? = \frac{P(A \cap B)}{P(A)}$]:

$$P(B \mid A) = \frac{P(A \cap B)}{P(A)}.$$

$P(A \cap B)$ is already calculated. $P(A)$ is the probability that a person will not default on the loan: the total number of people who do not default, 38,130, divided by the total number of people [slide 08]:

$$P(A) = \frac{38130}{46687} = 0.82.$$

[00:38:02] He divides 0.59 by 0.82, and that is the answer; the slide gives

$$P(B \mid A) = \frac{0.59}{0.82} = 0.72.$$

[Note for the writer: $38130 / 46687 = 0.8167$, so 0.82 is right. $0.59 / 0.82 = 0.7195$, and from the counts $\frac{27368}{38130} = 0.7178$: 0.72 either way. Among the 38,130 people who did not default, 27,368 are middle-aged. Note that this count ratio, 27368/38130, is exactly what the instructor first wrote on slide 07 at 00:23:32 and struck out: it is the answer to part (b), not to part (a).]

### Other questions the same table answers

[00:38:02] [slide 07] The instructor says any number of questions can be set on such a table; this is just a sample. For example: the probability that a person will default on the loan given he or she is middle-aged; the probability that a person is middle-aged given he or she has not defaulted; and similarly for senior citizens, the probability that a person will not default on the loan given he or she is a senior citizen. The method is always the same: remember the formula, convert the question into notation, and use the formula. Once that is known, such problems can be solved immediately.

[Note for the writer: these were not worked in class. From the table, $P(\text{default} \mid \text{middle-aged}) = \frac{4851}{32219} = 0.1506$ (and $1 - 0.8494 = 0.1506$, a check), and $P(\text{not default} \mid \text{senior citizen}) = \frac{259}{379} = 0.6834$.]

### Example 2: audio components, B contained in A

[00:39:07] [slide 09] One more problem of this kind. A certain shop repairs both audio and video components. Let A be the event that the next component brought in for repair is an audio component, and B the event that the next component is a compact disc player [heard: "compact displayer", later "combat display"]. So the event B is contained in A. Suppose $P(A) = 0.6$ and $P(B) = 0.05$ [heard: "0. Zero 5"]. The question is to find $P(B \mid A)$: if A occurs, what is the probability of B?

[00:40:09] [Instructor asks] He asks how this problem is done. The assumption is given very clearly: a compact disc player is an audio component, so the set of audio components contains the compact disc players. The audio components form the big set, with B inside it [on screen: a circle labelled A drawn at the right of the question].

[The part ends here, mid-explanation of Example 2; part 3 continues at 00:41:00 with B drawn inside A.]

## Part 3 of 6 (00:41:00 to 01:02:13)

This part finishes Example 2 (audio components, where one event is contained in the other), goes back over Example 1 (loan defaults by age) and Example 2 for students who missed them, and then works Example 3 (Visa and MasterCard) in full: $P(B \mid A)$, $P(B' \mid A)$, $P(A' \mid B)$ and the probability of a Visa card given at least one card, with Venn diagrams for $A \cap B'$, $A' \cap B$ and $A \cup B$. A student questions the sign in the addition rule and is answered. The part ends with the instructor recalling the definition of independent events (slide 14) before the next set of examples. Slides 07 to 15 are on screen; the slide show is restarted once (at 00:56:58), which wipes the ink from slide 11.

### Example 2: the compact disc player inside the audio components

[00:41:00] [slide 09] The instructor recalls the set-up: $A$ is the event that the next component brought in for repair is an audio component, and $B$ is the event that it is a compact disc player [heard: "Bomb back"]. $B$ is inside $A$: every compact disc player is an audio component [on screen: the ink on slide 09, "A: Audio Comp." over a circle with a smaller circle B inside it]. $P(A)$ and $P(B)$ are given, and $P(B \mid A)$ is asked.

[Instructor asks] [00:41:00] He asks the class for the formula: $P(B \mid A)$ is $P(A \cap B)$ divided by what?

[Class] [00:41:46] A student answers: by $P(A)$. [unclear: a second reply, "Probably dfc"]. The instructor confirms:

$$P(B \mid A) = \frac{P(A \cap B)}{P(A)}.$$

[Instructor asks] [00:41:54] Since $B$ is contained in $A$, what is $A \cap B$?

[Class] [00:42:04] A student answers: $B$ (the student says "probability of B").

[00:42:07] [slide 10] The instructor confirms with the picture: $A$ is the big circle and $B$ sits inside it, so the part common to both is $B$ itself [on screen: slide 10, with "$A \cap B = B$" written at the right over a circle A holding a small shaded circle B]. So

$$A \cap B = B, \qquad P(A \cap B) = P(B) = 0.05,$$

$$P(B \mid A) = \frac{P(A \cap B)}{P(A)} = \frac{0.05}{0.6} = 0.0833.$$

[00:42:21] He stresses why $P(A \cap B)$ is not given in this problem: one event is contained in the other, so it can be found from $P(B)$, because $A \cap B$ is the same set as $B$.

[Note for the writer: checked, $0.05/0.6 = 0.08333$. The instructor does not say the value aloud; slide 10 gives 0.0833.]

### Example 1 again: loan defaults by age

[Q] [00:43:14] A student says their internet dropped during the explanation of $P(A \mid B)$ in the last example and asks for it again. The instructor first takes this to mean example 2; the student says example 1.

[Q] [00:43:39] Meanwhile another student asks whether they can take a screenshot of the next example that is being shown.

[A] [00:43:46] The instructor goes on (implicitly yes) and re-explains Example 1 [slide 08]. $A$ is the event that a person will not default on the loan, and $B$ the event that the person is middle-aged. The formula is

$$P(A \mid B) = \frac{P(A \cap B)}{P(B)},$$

so first $P(A \cap B)$ is needed. $A \cap B$ is the event that a person is both middle-aged and does not default on the loan. That count is 27,368 in the table, and the total number of people is 46,687, so

$$P(A \cap B) = \frac{27368}{46687} = 0.59.$$

[00:43:46] $B$ is the event that the person is middle-aged. The total number of middle-aged people is 32,219, so

$$P(B) = \frac{32219}{46687} = 0.69,$$

and that gives the first answer [on screen: slide 08, part a, $P(A/B) = \frac{0.59}{0.69} = 0.85$, underlined in red].

[00:44:47] The second question asks it the other way round: the probability that a person is middle-aged given that he or she [heard: "he or C"] has not defaulted on the loan [heard: "road"], that is $P(B \mid A)$. Here $P(A)$ is needed: the number of people who do not default on the loan, 38,130 [heard: "38 or 30"], over the total:

$$P(A) = \frac{38130}{46687} = 0.82, \qquad P(B \mid A) = \frac{P(A \cap B)}{P(A)} = \frac{0.59}{0.82} = 0.72.$$

He says to use the formula [heard: "VARMA"] and compute it. He then says one more problem will be done before the next topic.

[Note for the writer: the instructor says "this probability of 80" for $P(A)$; slide 08 has 0.82, and $38130/46687 = 0.8167$, which is 0.82. Checked: $27368/46687 = 0.5862$ (0.59), $32219/46687 = 0.6901$ (0.69). Part a: $0.59/0.69 = 0.855$ from the rounded figures, but $27368/32219 = 0.8494$ from the counts, so the slide's 0.85 is right when the counts are divided directly. Part b: $27368/38130 = 0.7178$, 0.72.]

### Example 2 again: why $P(A \cap B)$ is 0.05

[Q] [00:45:49] A student asks to go back to Example 2 and then to its solution slide [slide 09, then slide 10 from 00:46:04]: only $P(B) = 0.05$ is given, yet $P(A \cap B)$ is taken as 0.05. How?

[A] [00:46:30] [slide 09] The instructor points to the statement of the problem: every compact disc player is also an audio component, so $B$ is contained in $A$, which is what the diagram shows (the small circle of compact disc players inside the circle of audio components). The intersection $A \cap B$ is the set of elements common to both $A$ and $B$, and when $B$ sits inside $A$ that set is $B$. So $P(A \cap B) = P(B) = 0.05$. The student says it is now clear.

### Example 3: Visa and MasterCard, the problem

[00:47:29] [slide 11] The instructor reads Example 3. A student at a certain university is selected at random. $A$ is the event that the selected student has a Visa credit card, and $B$ the analogous event for a MasterCard. Suppose

$$P(A) = 0.5, \qquad P(B) = 0.5, \qquad P(A \cap B) = 0.25.$$

The task is to calculate and interpret each of: (a) $P(B \mid A)$, (b) $P(B' \mid A)$, (c) $P(A' \mid B)$, and (d) given that the selected student has at least one card, the probability that he or she has a Visa card.

He points out that here the questions are given in notation, so the notation has to be turned into sentences (interpreted) as well as calculated.

### Part a: $P(B \mid A)$

[Instructor asks] [00:48:30] How is $P(B \mid A)$ interpreted? It is the probability that the student has a MasterCard, given that...

[Class] [00:49:10] A student completes it: given that he already has a Visa card. The instructor agrees.

[00:49:16] The formula is the same as before:

$$P(B \mid A) = \frac{P(B \cap A)}{P(A)} = \frac{P(A \cap B)}{P(A)}$$

[on screen: on slide 11, beside part a, "$= P(A \cap B) / P(A)$"]. $P(A \cap B)$ is given as 0.25 and $P(A)$ as 0.5, so

$$P(B \mid A) = \frac{0.25}{0.5}$$

[on screen: "$= \frac{0.25}{0.5}$" written at the right, with a tick]. [Note for the writer: the instructor does not say the value here; it is $0.25/0.5 = 0.5$. Slide 12 also stops at $\frac{0.25}{0.5}$.]

[Note for the writer: not said in the lecture, but worth knowing for the next topic: here $P(A \cap B) = 0.25 = 0.5 \times 0.5 = P(A)\,P(B)$, so $A$ and $B$ are independent, and indeed $P(B \mid A) = 0.5 = P(B)$.]

### Part b: $P(B' \mid A)$ and the set $A \cap B'$

[00:49:41] $B'$ ("B dash") means the complement of $B$. So part b asks for the probability that the student does not have a MasterCard, given that he or she has a Visa card [the sentence is not said; the instructor only writes the formula]. The formula:

$$P(B' \mid A) = \frac{P(A \cap B')}{P(A)}$$

[on screen: "$= P(A \cap B') / P(A)$" beside part b]. [The instructor says "divided by probability of B" once at 00:50:41; the denominator is $P(A)$, as he wrote and said just before.]

[Q] [00:50:39] A student asks how $P(A \cap B')$ is to be calculated.

[A] [00:50:41] The instructor says a little set theory is needed, and draws the sample space as a box S with circles A and B in it [on screen: slide 11, a box labelled S].

[Class] [00:51:00] A student offers the answer: $P(A) - P(A \cap B)$. The instructor says that is what he is about to explain.

[00:51:18] He marks $B'$ by hatching: $B'$ is all the elements that are not in $B$, so he hatches everything in the box outside $B$ [on screen: the box hatched with upright lines]. Then he intersects with $A$ [on screen: the part of A outside B cross-hatched]. What is left is $A$ with the common part taken away.

[Instructor asks] [00:51:18] So what is the formula for $P(A \cap B')$: from $P(A)$, what has to be subtracted?

[Class] [00:52:20] Students answer: $A \cap B$.

[00:52:27] The instructor writes

$$A \cap B' = A - (A \cap B),$$

$$P(A \cap B') = P(A) - P(A \cap B) = 0.5 - 0.25 = 0.25,$$

and so

$$P(B' \mid A) = \frac{P(A \cap B')}{P(A)} = \frac{0.25}{0.5}.$$

[on screen: the two lines for $A \cap B'$ written at the bottom left of slide 11, the last 0.25 underlined.] [The instructor says "therefore it is 0.5" and then corrects himself to 0.25 for the numerator.] [Note for the writer: checked, $0.25/0.5 = 0.5$, which matches slide 12's $P(B'/A) = \frac{P(A) - P(A \cap B)}{P(A)} = \frac{0.5 - 0.25}{0.5} = 0.5$.]

### Part c: $P(A' \mid B)$ and the set $A' \cap B$

[00:53:00] For $A'$ given $B$, the same kind of formula is used:

$$P(A' \mid B) = \frac{P(A' \cap B)}{P(B)}, \qquad P(A' \cap B) = P(B) - P(A \cap B).$$

[on screen: "$= P(A' \cap B) / P(B)$" beside part c on slide 11.]

[00:53:39] [slide 12] He shows it with the same picture, drawn again on the solution slide [on screen: slide 12, a box S with circles A and B]. $A'$ is all the elements not in $A$, which he marks with lines across the box outside $A$ [he says "horizontal line"; on the slide the box is hatched with upright lines]. Then $A' \cap B$ is the part of $B$ that lies outside $A$ [on screen: that part of B cross-hatched with horizontal lines]. So $P(A' \cap B) = P(B) - P(A \cap B)$ [on screen: "$P(A' \cap B) = P(B) - P(A \cap B)$" written under part b of slide 12].

[00:54:44] [unclear: he says "probability of B minus probability of A, that is probability of A"; from the slide, he means $P(B) - P(A \cap B)$.] He says it is the same formula as in part b with the roles of $A$ and $B$ swapped, and that it can be remembered that way.

[Q] [00:55:21] A student asks whether it will be "minus 0.5" [unclear: the student seems to be reading the subtraction $0.5 - 0.25$].

[A] [00:55:27] [slide 13] The instructor says that is part c: the student says "minus 0.25", and the instructor agrees and says he has not written it yet [on screen: "$= 0.5 - 0.25$" added under the line on slide 12]. So the numerator is 0.25 and the denominator 0.5:

$$P(A' \mid B) = \frac{P(B) - P(A \cap B)}{P(B)} = \frac{0.5 - 0.25}{0.5} = \frac{0.25}{0.5} = 0.5.$$

[Q] [00:56:15] The student then asks whether $P(A' \cap B)$ comes out as "minus 25".

[A] [00:56:22] The instructor says no: $P(B)$ is 0.5, and $0.5 - 0.25 = 0.25$, not $-0.25$ [on screen: "$= 0.25$" with two strokes after it, on slide 12; slide 13 shows part c, $P(A'/B) = \frac{P(A' \cap B)}{P(B)} = \frac{P(B) - P(A \cap B)}{P(B)} = \frac{0.5 - 0.25}{0.5} = 0.5$].

[Note for the writer: checked, all right. In words, part c is the probability that the student has no Visa card given that he or she has a MasterCard; the instructor does not say this sentence.]

[00:56:58] [The slide show is closed and restarted here; PowerPoint asks whether to keep the ink annotations, and slide 11 comes back clean.]

### Part d: Visa given at least one card

[00:57:42] [slide 11] The last part: given that the selected student has at least one card, what is the probability that he or she has a Visa card?

[Instructor asks] What is the notation for "has at least one card"?

[Class] [00:58:03] A student answers: $A$ union [heard: a garbled word after "A"] $B$.

[00:58:07] The instructor agrees: at least one card means the student has only $A$, only $B$, or both, which is $A \cup B$. That is the condition, the part after the bar. What is asked is the probability that he or she has a Visa card [heard: "visit call"], which is $A$. So the question asks for

$$P(A \mid A \cup B)$$

[on screen: "the selected individual has at least one card" underlined, an arrow down to "$P(A \mid A \cup B)$"; two sketches of circles A and B with both circles shaded, showing $A \cup B$].

[Instructor asks] [00:58:47] What is the formula for $P(A \cup B)$?

[Class] [00:58:58] Students answer: $P(A) + P(B) - P(A \cap B)$.

[00:58:59] The instructor writes

$$P(A \cup B) = P(A) + P(B) - P(A \cap B) = 0.5 + 0.5 - 0.25 = 1 - 0.25 = 0.75.$$

(A student calls out "0.75" before he finishes.)

[Instructor asks] [00:59:17] Next, what is $A \cap (A \cup B)$?

[Class] [00:59:38] A student answers [unclear: "PAPA. BA.", perhaps "P of A"]; the instructor thanks the student.

[Q] [00:59:47] A student objects that for the union it should be plus, not minus: $P(A \cup B)$ should be $P(A) + P(B) + P(A \cap B)$, since a union means everything combined, as in the Venn diagram.

[A] [01:00:04] The instructor says no, and points the student to the formula: when $P(A)$ and $P(B)$ are added, the common part $A \cap B$ is added twice, so it has to be subtracted [heard: "supplying"] once. The student accepts this.

[01:00:32] The instructor explains with the diagram: $A$ is one circle, $B$ the other, and $A \cup B$ is the whole of both. Intersecting that with $A$ leaves only $A$:

$$A \cap (A \cup B) = A$$

[on screen: "$A \cap (A \cup B) = A$", underlined, at the bottom left of slide 11]. So

$$P(A \mid A \cup B) = \frac{P(A \cap (A \cup B))}{P(A \cup B)} = \frac{P(A)}{P(A \cup B)} = \frac{0.5}{0.75} = 0.67.$$

[01:01:18] [slide 13] He shows this is already worked on the solution slide [on screen: slide 13, part d, $P(A/A \cup B) = \frac{P[A \cap (A \cup B)]}{P(A \cup B)} = \frac{P[A]}{P(A) + P(B) - P(A \cap B)} = \frac{0.5}{0.5 + 0.5 - 0.25} = 0.67$].

[Note for the writer: checked, $0.5/0.75 = 2/3 = 0.667$. The fraction $\frac{P(A \cap (A \cup B))}{P(A \cup B)} = \frac{P(A)}{P(A \cup B)}$ was not yet written on slide 11 at this point (a frame at 01:01:00 shows only "$P(A \mid A \cup B) = P$"); it appears in the second round of ink near the end of the lecture, in `slide-11-ink2.png`. Slide 13's numerator has an unmatched bracket.]

### Independent events (recalled)

[01:01:35] [slide 14] The instructor says independent events have already been defined [in lecture 2]. $A$ and $B$ are independent if

$$P(A \mid B) = P(A), \quad \text{and similarly} \quad P(B \mid A) = P(B).$$

In that case the probability of the intersection is just the product of the probabilities of the two events:

$$P(A \cap B) = P(A)\,P(B).$$

This generalises to $n$ events [heard: "north events"], which has also been seen already. Some problems based on it come next [on screen: slide 14, which also gives the definition in words (the occurrence of one event does not affect the probability of the other) and derives the product rule: $P(A \mid B) = P(A \cap B)/P(B)$, so $P(A) = P(A \cap B)/P(B)$, so $P(A \cap B) = P(A) \times P(B)$].

[Q] [01:02:10] [slide 15 is briefly on screen] A student asks to go back to the previous slide.

[A] [01:02:13] The instructor says yes. [The part ends here, as the instructor goes back to slide 14; the answer continues in part 4.]

## Part 4 of 6 (01:02:24 to 01:20:17)

This part works two examples of independent events, right after the definition on slide 14 ($A$ and $B$ are independent when $P(A \mid B) = P(A)$, so that $P(A \cap B) = P(A)\,P(B)$). Example 4 (slide 15) draws one letter card from each of two bags: J and R, both L, both vowels. A student asks whether a second L card in a bag would change the answer. Example 5 (slide 16) picks three adults from a group of 300, of whom 272 are right-handed, with replacement. The instructor explains what "with replacement" means and why it makes the picks independent, works all three parts, and then starts on the case without replacement, where the second pick depends on the first. He begins to read Example 6 (spam features, slide 19) but turns back to slide 16 when a student asks about the case without replacement. The part ends in the middle of that exchange.

### End of a question about slide 14

[01:02:24] [slide 14] [Q] A student had asked at the end of part 3 to go back to the previous slide. The instructor asks what the question is, and the student says it was only the second sentence (of slide 14) they had been thinking about. [A] No further answer is given; the instructor moves on to Example 4.

### Example 4: letter cards from two bags

[01:02:38] [slide 15] The instructor reads the problem. Two sets of cards, with a letter on each card, are placed into separate bags. Bag 1 holds the cards I, L, J, A, U (five cards). Bag 2 holds L, R, H, E, C, A (six cards). A person (named on the slide) picks one card at random from each bag. Find the probability that (a) he picked the letters J and R, (b) both letters are L, (c) both letters are vowels. He asks the class how to do it.

[01:03:21] [Class] Students call out $\frac{1}{6}$, $\frac{1}{5}$ and $\frac{1}{7}$, and settle on $\frac{1}{5}$ times $\frac{1}{6}$. The instructor confirms: $\frac{1}{5} \times \frac{1}{6}$.

[01:03:37] **Part (a).** The probability that the card J is picked from the first bag is $\frac{1}{5}$, because bag 1 has only one J among five cards [heard: "chord" for card, and "bank" and "back" for bag, throughout]. The probability that R is picked from the second bag is $\frac{1}{6}$, one R among six cards. [on screen: written in red beside the questions, $P(J) = \frac{1}{5}$ with an arrow to "1st Bag", and below it $P(R) = \frac{1}{6}$.] What is asked is that he picked J from the first bag and R from the second, that is, the intersection $J \cap R$:

$$P(J \cap R) = P(J) \cdot P(R) = \frac{1}{5} \times \frac{1}{6} = \frac{1}{30}.$$

[on screen: this line written along the bottom of the slide, with a tick over J and over R.]

[01:04:39] [Instructor asks] Why is he allowed to multiply these two probabilities? [Class] A student answers that the events are independent.

[01:04:53] The instructor explains: whatever card he takes from bag 1 does not affect the probability of what he takes from bag 2, because they are two separate bags. One card comes from bag 1 and another from bag 2, and neither draw is affected by the other. So the two events are independent, and the probability of both is the product.

**Part (b).** Both letters are L. He points out that there is an L in bag 1 and also an L in bag 2. It is still the same calculation: each bag has only one L, so the probability is $\frac{1}{5} \times \frac{1}{6}$. The events are again independent, because one L is taken from bag 1 and the other from bag 2:

$$P(L \text{ and } L) = \frac{1}{5} \times \frac{1}{6} = \frac{1}{30}.$$

[01:05:55] **Part (c).** Both letters are vowels [heard: "verbals"]. [Class] A student answers $\frac{3}{5} \times \frac{2}{6}$. [01:06:04] The instructor repeats it: $\frac{3}{5}$ times $\frac{2}{6}$. Bag 1 has three vowels (I, A, U) among five cards; bag 2 has two vowels, A and E [heard: "A&E"], among six cards. [on screen: $\frac{3}{5} \times \frac{2}{6}$ written at the top right of the slide.] So

$$P(\text{both vowels}) = \frac{3}{5} \times \frac{2}{6} = \frac{6}{30} = \frac{1}{5}.$$

[unclear: the end of the sentence, which seems to give the result as 6 over 30.] He says they will do one more problem on independent events.

[Note for the writer: all three answers check. (a) and (b) are $\frac{1}{30}$; (c) is $\frac{6}{30} = \frac{1}{5}$. Slide 17, the deck's solution to this example, gives the same three answers; it was on screen for only 8 seconds at 01:06:42.]

### Question: what if a bag held two L cards?

[01:06:40] [Q] A student asks the instructor to go back to the previous slide [on screen: slide 16, then slide 17 for a few seconds, then slide 15 again from 01:06:50]. The student asks whether part (b) would change if bag 1 also had two L cards. Their thinking was that "both letters are L" could then be met from bag 1 alone, not from bag 2, since bag 1 would hold both letters.

[01:07:17] [A] The instructor says no. However many L cards there are, he picks one card from bag 1 and one card from bag 2, and what is picked from one bag does not affect the other: each probability is worked out on its own. [01:07:53] The student explains that they first read "both letters are L" as both L cards coming from the same bag. [01:08:00] The instructor clarifies: one L card is in bag 1 and the other L card is in bag 2; they are different cards, one from each bag. The student says this is clear now.

[Note for the writer: the instructor's point (the two draws stay independent) is right. The number would change, though: with two L cards in bag 1, the chance of an L from bag 1 is 2 over the number of cards in that bag, and that new value is still multiplied by $\frac{1}{6}$.]

### Example 5: right-handed adults, with replacement

[01:08:15] [slide 16] The instructor reads the problem. A group consists of 300 adults, of whom 272 are right-handed. Three adults are selected at random, with replacement. Find the probability that (a) all three adults are right-handed, (b) all three are left-handed, (c) at least one adult is right-handed. [on screen: 272 circled, and "with replacement" underlined and later boxed.]

He says he chose this problem because of the words "with replacement". When a problem says "with replacement", the events are independent. When it says "without replacement", they are not independent, because the adults are chosen one after another from the same group.

[01:09:18] He explains with a picture [on screen: a large circle drawn on the right of the slide, labelled "300" and "Group", with one person marked inside it, drawn out and drawn back in; the sketch is heavily scribbled over]. The group has 300 adults, 272 of them right-handed. He first says he picks three adults and replaces them, then corrects himself: the adults are not picked together. He picks one, then puts that person back; then picks a second one and puts that person back; then picks a third and puts that person back. That is what replacement means: after choosing one, he replaces that person.

[01:10:14] [Q] A student asks what replacement means here: that the same person cannot be chosen again, or something else? [A] The instructor says the person can be chosen again. With replacement means that the person picked is put back into the group. If the word "replacement" is not there, the selection is without replacement, and then the events become dependent.

[01:11:04] [Q] A student asks why, without replacement, the events are dependent. [A] The instructor explains: there are 300 people. He takes one and computes the probability of some event. Without replacement, 299 people are left, so the second choice is made from a different set [on screen: "299" written on the right of the slide, struck out, then "300" written below it with an arrow; slide 18 shows for a few seconds at 01:11:38]. With replacement, even though he picks from the same group, the group is the same each time, so he can treat the second pick like a draw from a second bag, as in Example 4. The first pick affects the second only when the person is not put back: for example, if the first person chosen is right-handed and is not replaced, the probability that the next person is right-handed changes. If the person is put back, it does not change, because the same people are being considered. So, picking from the same group with replacement, the picks are independent.

[01:12:33] A student sums it up: the total number of people stays the same, and that is why the picks are independent. The instructor agrees: the total stays the same. Without replacement it changes to 299 after the first pick and to 298 after the second.

[01:12:58] **Part (a).** First he works out the probability that one person is right-handed. There are 272 right-handed people out of 300, so

$$P(\text{one right-handed}) = \frac{272}{300} = 0.907 \quad [\text{heard: "5907"}].$$

(This line and the left-handed one are printed on the slide under "Solution".) All three being right-handed means three events: $A$, the first selection is right-handed; $B$, the second is right-handed; $C$, the third is right-handed [on screen: "A B C" written under the questions].

[01:13:58] [Class] A student says 0.9 times 0.9 times 0.9. [01:14:00] The instructor gives it as $0.907 \times 0.907 \times 0.907$ [heard: "0.9907" and "0.97" for some of the factors], because the events are independent: the three adults are chosen one after another with replacement, so the probability is the same each time [on screen: $.907 \times .907 \times .907$ written under "A B C", each factor underlined].

$$P(A \cap B \cap C) = P(A)\,P(B)\,P(C) = 0.907 \times 0.907 \times 0.907.$$

He does not say the product aloud. [Note for the writer: $0.907^3 = 0.746$; with the exact value, $\left(\frac{272}{300}\right)^3 = 0.7453$, which slide 18 gives as 0.745.]

He asks what the formula would be without replacement [heard: "Cipla", unclear], and answers that then one has to use conditional probability: it depends on what came before, for example the probability that the next adult is right-handed given that the person already chosen was right-handed.

[01:15:08] **Part (b).** All three adults are left-handed. First the probability that one person is left-handed. He starts to say "1 minus 0.90..." and then uses the count instead: $300 - 272$ out of 300.

[01:15:38] [Class] A student says: total minus right-handed. [01:15:42] The instructor agrees:

$$P(\text{one left-handed}) = \frac{300 - 272}{300} = \frac{28}{300} = 0.093,$$

or, equally, $1 - P(\text{right-handed})$, since one minus the probability of right-handed gives the probability of left-handed. Then all three left-handed is

$$0.093 \times 0.093 \times 0.093.$$

[01:16:00] **Part (c).** [Instructor asks] At least one adult is right-handed: how do you calculate this? [01:16:40] [Class] Students answer: one minus all left-handed.

[01:16:48] The instructor agrees. All three left-handed has already been found, so

$$P(\text{at least one right-handed}) = 1 - P(\text{all three left-handed}) = 1 - 0.008 \quad [\text{heard: "0.008"}].$$

[Note for the writer: $0.093^3 = 0.000804$ and $\left(\frac{28}{300}\right)^3 = 0.000813$, so the value to subtract is 0.0008, not 0.008 (either a slip or a caption error). The answer is $1 - 0.0008 = 0.9992$, as slide 18 gives. Slide 18 was on screen from 01:16:54 to 01:17:16 with all three answers: (a) $\left(\frac{272}{300}\right)^3 = 0.745$, (b) $\left(\frac{28}{300}\right)^3 = 0.0008$, (c) $1 - 0.0008 = 0.9992$.]

He says there are many problems of this kind and the class can go through these examples on their own.

### Start of Example 6: spam features

[01:17:16] [slide 19] He says they will do one more problem before moving to the next topic, and starts reading: a data science team is working on a model to predict whether an email is spam or not. [The reading stops here for a student's question; it resumes in part 5. Slide 20, the solution, flashes on screen for 16 seconds at 01:17:50 and slide 18 for 12 seconds at 01:18:06.]

### Question: Example 5 without replacement

[01:17:46] [Q] A student asks the instructor to explain the previous example with and without replacement: without replacement, do we multiply by the same number, or just reduce the denominator and calculate?

[01:18:05] [A] [slide 16, from 01:18:18] The instructor says that without replacement the question has to be asked through conditional probability: the next probability depends on whether the person already selected is right-handed or left-handed. Suppose the question asks, without replacement, for all three adults to be right-handed. The first pick is $\frac{272}{300}$ [on screen: $\frac{272}{300}$ written at the bottom of the slide, with "without replacement" written above]. For the second pick the total is 299. He cannot simply put 272 on top, because the second pick depends on the first. He has to look at two cases: if the first person chosen was right-handed, the second pick is $\frac{271}{299}$; if not, it is $\frac{272}{299}$ [on screen: $\frac{271}{299}$ and $\frac{272}{299}$, each circled, side by side]. So he has to see both cases.

[01:20:10] The student objects that the question asks for right-handed adults only, so once the first adult selected is right-handed ... [The part ends here, mid-sentence; the exchange continues in part 5.]

[Note for the writer: the student is right for part (a). "All three right-handed" needs the first pick to be right-handed, so only the $\frac{271}{299}$ branch counts: $P = \frac{272}{300} \cdot \frac{271}{299} \cdot \frac{270}{298} = 0.7445$, a little below the 0.7453 with replacement. Both branches matter only for questions such as "the second adult is right-handed", where the first may be either.]

## Part 5 of 6 (01:20:34 to 01:41:54)

This part closes the independent-events examples and starts the law of total probability. It opens on the last words about example 5 drawn without replacement, which the instructor leaves as a harder exercise. He then works example 6 (two independent spam features) aloud with the class, points to a slide of practice problems, and moves to the law of total probability: mutually exclusive and exhaustive events, the statement of the law, and its proof through $S \cap B = B$ and the distributive law, with a glance at the tree diagram. Five student questions on the proof follow. The part ends as the gas station example is set up and a student begins to say the formula; the numbers are worked in part 6.

### Example 5 without replacement, left as an exercise

[01:20:34] [slide 16] [Q] A student asks whether the instructor is going on with the case without replacement.

[01:20:36] [A] The instructor says that without replacement one cannot simply write $\frac{271}{299}$ for the second pick, because there are two cases: the first adult chosen was right-handed, or the first adult chosen was left-handed [on screen: slide 16, with $\frac{272}{300}$ and the two circled choices $\frac{271}{299}$ and $\frac{272}{299}$ written at the bottom under "without replacement"]. The condition comes in. The third pick is the same: it depends on whether the first two were right-handed or left-handed, and in which combination. This is a slightly more complicated question; the class will come back to it later, and he leaves it to them. The case with replacement is the simple one.

[Note for the writer: for part (a) without replacement the cases do not branch, because "all three right-handed" fixes every earlier pick: $\frac{272}{300} \cdot \frac{271}{299} \cdot \frac{270}{298} \approx 0.7445$. The branching he describes matters for events such as "at least one right-handed". See the note under slide 16 in `slides.md`.]

### Example 6: two independent spam features

[01:20:36] [slide 19] The instructor says this example is a little bit of data science, and he will explain it and hand it over, because total probability must also be covered in this class. A data science team is building a model to predict whether an email is spam or not. They use two independent features: the presence of the word "offer" (feature $A$) and the presence of a suspicious link (feature $B$) [heard: "suspiciously"]. [01:21:37] If "offer" is there, or the suspicious link is there, the team will decide that the email is spam. The probability that an email contains the word "offer" is 0.6, and the probability that it contains a suspicious link is 0.4 [on screen: "independent features" underlined, ticks beside 0.6 and 0.4].

He stresses that the problem says plainly that the two features are independent, so they can be used as independent events. A problem will always say this clearly.

**(a) Both.** [Instructor asks] What is the probability that an email contains both the word "offer" and a suspicious link? He says the class can tell at a glance.

[01:22:45] [Class] Students answer "0.6 into 0.4", "multiplication, right?", and a few other numbers ("point 76", "2.4", "0.2") [unclear: some of these were called out for later parts or were slips].

[01:22:55] The instructor confirms: multiply, because the events are independent.

$$P(A \cap B) = P(A)\,P(B) = 0.6 \times 0.4 = 0.24.$$

**(b) Either or both.** The probability that an email contains either the word "offer" or a suspicious link or both is $P(A \cup B)$. He starts it as $P(A) + P(B)$;

[01:23:33] [Class] a student adds "minus";

[01:23:34] the instructor finishes it: minus $P(A \cap B)$, which was just computed [on screen: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$ written at the bottom of slide 19, with ticks over $P(A)$ and $P(B)$].

$$P(A \cup B) = P(A) + P(B) - P(A \cap B) = 0.6 + 0.4 - 0.24 = 0.76.$$

[The captions here give a garbled "0. 64"; a student had called out 0.76 a moment before, and 0.76 is the answer on slide 20.]

**(c) Neither.** [Instructor asks] What is the probability that an email contains neither the word "offer" nor a suspicious link?

[01:23:48] [Class] A student answers "one [minus] 0.76"; others say "one minus".

[01:23:52] The instructor: it is 1 minus the probability of $A \cup B$.

$$P\big(\overline{A \cup B}\big) = 1 - P(A \cup B) = 1 - 0.76 = 0.24.$$

[Note for the writer: checked. A second way gives the same: since $A$ and $B$ are independent, so are their complements, and $P(\bar A)\,P(\bar B) = 0.4 \times 0.6 = 0.24$. The solution slide (slide 20, shown briefly in part 4) writes the bar over the whole of $P(A \cup B)$; it belongs over the event, as above.]

### Practice problems

[01:24:02] [slide 21] The instructor shows a slide of practice problems and asks the class to go through them in their free time. The slide holds three problems: two marbles drawn from a jar of 5 red, 6 blue and 2 white, both red, with and without replacement; 12 bulbs drawn without replacement from a batch of 6400 with 80 defective, all good; and 100 surveyed flights from two airports (20 late; 45 from airport A with 9 late; 55 from airport B with 11 late), asking whether "departs from airport A" and "departed late" are independent. No answers were given in class. [Reference answers are under slide 21 in `slides.md`.]

### The law of total probability: the conditions

[01:24:21] [slide 22] The instructor turns to the law of total probability, to be covered today. Take $k$ mutually exclusive events $A_1, A_2, \dots, A_k$. Mutually exclusive means that the intersection of every two of them is empty: $A_1 \cap A_2 = \varnothing$, $A_1 \cap A_3 = \varnothing$, and so on, $A_2 \cap A_3 = \varnothing$, that is

$$A_i \cap A_j = \varnothing \quad \text{for } i \ne j.$$

[on screen: "exhaustive events" underlined on slide 22, with an arrow to $A_i \cap A_j = \varnothing$, $i \ne j$.]

[Instructor asks] What is the meaning of exhaustive [heard: "exhausting viewers"]?

[01:25:16] [Class] A student answers: the union is equal to the sample space.

[01:25:18] The instructor agrees: the union of all of them, from 1 to $k$, is the sample space,

$$S = \bigcup_{i=1}^{k} A_i = A_1 \cup A_2 \cup \dots \cup A_k.$$

[on screen: this written at the top right of slide 22.] That is the meaning of exhaustive.

### The statement

[01:25:18] Then for any event $B$,

$$P(B) = P(B \mid A_1)\,P(A_1) + P(B \mid A_2)\,P(A_2) + \dots + P(B \mid A_k)\,P(A_k) = \sum_{i=1}^{k} P(B \mid A_i)\,P(A_i).$$

[on screen: the first formula ringed in red and its terms underlined.] He says the proof is very simple. To remember the formula: the $A_1, A_2, \dots, A_k$ are mutually exclusive and exhaustive; [01:26:21] take any event $B$; then $P(B)$ is "$B$ given $A_1$ times $A_1$", plus "$B$ given $A_2$ times $A_2$", and so on up to "$B$ given $A_k$ times $A_k$". [Note for the writer: while saying it he ends with "probability of $B_k$"; the last factor is $P(A_k)$, as on the slide.]

### The proof

[01:26:21] [slide 22] The formula can also be derived easily. He draws the sample space as a box with the event $B$ inside it [on screen: a box labelled $S$ with a circle $B$ inside, at the right of slide 22]. $B$ is any event, and it sits inside $S$.

[Instructor asks] What is $S \cap B$?

[01:27:26] [Class] $B$.

[01:27:27] The instructor agrees: $S \cap B = B$ [on screen: $S \cap B = B$ under the box]. So

$$P(B) = P(S \cap B).$$

Now he uses the fact that $S = A_1 \cup A_2 \cup \dots \cup A_k$, because the $A_i$ are exhaustive:

$$P(B) = P\big[(A_1 \cup A_2 \cup \dots \cup A_k) \cap B\big].$$

By the distributive law this becomes

$$P(B) = P\big[(A_1 \cap B) \cup (A_2 \cap B) \cup \dots \cup (A_k \cap B)\big].$$

[Note for the writer: at this step he says "union is distributive over intersection"; the law used is the other one, intersection distributes over union, $(A \cup B) \cap C = (A \cap C) \cup (B \cap C)$. He states it the right way round at 01:36:55.]

[01:28:27] Next he uses that $A_1, A_2, \dots, A_k$ are mutually exclusive. Then $A_1 \cap B$, $A_2 \cap B$, ..., $A_k \cap B$ are also mutually exclusive. [Instructor asks] If they are mutually exclusive, what is the probability of their union? It is the sum. Just as for two events, if $A$ and $B$ are mutually exclusive then $P(A \cup B) = P(A) + P(B)$; here there are $k$ mutually exclusive sets, so

$$P(B) = P(A_1 \cap B) + P(A_2 \cap B) + \dots + P(A_k \cap B).$$

[on screen: these four lines written at the bottom of slide 22.]

[01:29:30] Each term is then written with a conditional probability. [Instructor asks] What is $P(B \mid A_1)$?

[01:30:01] [Class] A student answers: the intersection divided by the probability of $A_1$.

[01:30:06] The instructor:

$$P(B \mid A_1) = \frac{P(A_1 \cap B)}{P(A_1)}, \qquad \text{so} \qquad P(A_1 \cap B) = P(B \mid A_1)\,P(A_1).$$

[on screen: $P(B \mid A_1)P(A_1)$ written at the left, with an arrow to $P(A_1 \cap B)$.] That gives the first term. In the same way $P(A_2 \cap B) = P(B \mid A_2)\,P(A_2)$, and so on, up to $P(A_k \cap B) = P(B \mid A_k)\,P(A_k)$. Adding them gives the law.

He says the proof is very simple, which is why he gave it, but the formula is what to remember. And it is very important to remember the conditions: $B$ is any event, and $A_1, A_2, \dots, A_k$ are mutually exclusive and exhaustive. Otherwise the proof is not valid.

### The tree diagram

[01:30:06] He says the same proof is given as a diagram too [on screen: slide 23 for a moment, then slide 24, the tree diagram, at 01:31:04]. [01:31:11] Reading the tree: $P(B)$ is $P(A_1)$ times $P(B \mid A_1)$, plus $P(A_2)$ times $P(B \mid A_2)$, and so on, up to $P(A_k)$ times $P(B \mid A_k)$. [Slide 25, the gas station example, flashes by at 01:31:20.]

[Note for the writer: on slide 24 the top circle is labelled $B$, but it stands for the start, the whole sample space; $B$ is reached only at the bottom, as $B \cap A_1, \dots$. The last branch mixes the labels $n$ and $k$. Redraw it with the start unlabelled or labelled $S$.]

### Questions on the proof

[01:31:26] [Q] A student asks: if $A_1, A_2, \dots, A_k$ are mutually exclusive, how does it follow that $A_1 \cap B$, $A_2 \cap B$, ... are also mutually exclusive?

[01:31:43] [slide 23] [A] The instructor draws a small diagram with only two sets [on screen: at the top right of slide 23, two circles $A_1$ and $A_2$ side by side and a circle $B$ lying across both; the part of $B$ inside $A_1$ is shaded and labelled $A_1 \cap B$, the part inside $A_2$ shaded and labelled $A_2 \cap B$]. $A_1$ and $A_2$ are mutually exclusive. $B$ is here, across both. $A_1 \cap B$ sits in one place and $A_2 \cap B$ in another. Is there anything in common between them? No: even though $B$ reaches into both sets, the two intersections have nothing in common, because $A_1$ and $A_2$ have nothing in common. The student says this is understood.

[Note for the writer: in the hand drawing the circles $A_1$ and $A_2$ touch or slightly overlap near $B$; in a redrawn figure keep them apart. The one-line reason: $(A_1 \cap B) \cap (A_2 \cap B) = (A_1 \cap A_2) \cap B = \varnothing \cap B = \varnothing$.]

[01:32:51] [Q] Another student asks whether $A_1$, $A_2$ and $B$, all three, would then be exhaustive as well. [on screen: slide 26, the typed proof, for a moment at 01:32:52, then slide 22 and slide 23.]

[01:33:06] [A] The instructor first answers about exclusiveness: no, only the $A_i$ are mutually exclusive; $B$ is any event and is not necessarily exclusive of them. When the student says the question is about exhaustive events, he answers: not necessarily. But since $A_1, A_2, \dots, A_k$ together make up the whole sample space, $B$ must meet at least one of them. If $B$ did not intersect any of the sets, it would lie outside the sample space, and it would be the null event. So $B$ intersects at least one set.

[Note for the writer: to be precise, $B$ itself plays no part in the exhaustive condition, which is about the $A_i$ only. Any non-empty $B$ meets at least one $A_i$, and some of the pieces $A_i \cap B$ may be empty; those terms are simply zero in the sum.]

[01:34:00] [slide 22] [Q] A student asks: the $A_1, A_2, A_3, \dots$ are exclusive events, and $A$ and $B$ are in a conditional relation; does that mean they depend on each other?

[01:34:08] [A] The instructor says no: in the last line he is only using the formula, nothing else. The student is asking how he got $P(B \mid A_1)P(A_1)$. [Instructor asks] What is $P(B \mid A_1)$? It is $P(B \cap A_1)$

[01:34:35] [Class] a student adds: divided by the probability of the event [$A_1$].

[01:34:36] [A, continued] The instructor: bring $P(A_1)$ across to the other side, and that is it. It comes straight from the conditional probability formula [on screen: $P(B \mid A_1) = \frac{P(A \cap A_1)}{P(A_1)}$ written at the left of slide 22]. The student says okay.

[Note for the writer: the handwritten numerator reads $P(A \cap A_1)$; it should be $P(B \cap A_1)$, as he said aloud.]

[01:34:51] [Q] Another student follows up: the conditional probability formula is used when one event depends on another, so how can we say that $B$ depends on $A$, which is why this formula is being used?

[01:35:01] [A] The instructor says he is not saying that $B$ is independent of $A$, nor that it is dependent. What he uses is that the events are mutually exclusive, which is different from independent: $A_1 \cap B$, $A_2 \cap B$, ... are all mutually exclusive, and that is what the plus (the addition rule) needs. [01:35:42] Whether $B$ is dependent or independent does not matter here. $B$ is any event, and nothing is assumed about it. For any event $B$, $P(B)$ is given by this formula. The only things used are that $A_1, \dots, A_k$ are mutually exclusive [heard: "mutually explosive"] and exhaustive.

[Note for the writer: the point to carry into the post: $P(A_i \cap B) = P(B \mid A_i)\,P(A_i)$ is the multiplication rule and holds for any two events, dependent or not (it needs only $P(A_i) > 0$ so that the conditional probability is defined). Independence would only make $P(B \mid A_i) = P(B)$, a special case.]

[01:36:15] [Q] A student asks why the proof starts by writing $P(B)$ as $P(S \cap B)$.

[01:36:23] [A] Because he wants to use that the $A_1, A_2, \dots, A_k$ are exhaustive; only then can he get the formula. Writing $S$ lets him replace it by $A_1 \cup A_2 \cup \dots \cup A_k$. The student sums it up: you wanted to start with the exhaustive events. The instructor agrees: that is why $S$ is brought in.

[01:36:51] [Q] The same student asks how the third line, with $A_1 \cap B$, was obtained.

[01:36:55] [slide 23] [A] The instructor writes the set-theory result [on screen: at the bottom of slide 23, $(A \cup B) \cap C = (A \cap C) \cup (B \cap C)$, with a stray $B$ struck out in the middle, and an arrow to "Set theoric" (set theory)]:

$$(A \cup B) \cap C = (A \cap C) \cup (B \cap C).$$

This extends to any $n$ sets. It is called the distributive law: intersection is distributive over union, so the intersection with $B$ can be distributed across the union. One can prove it with a Venn diagram, or algebraically.

### Example 1: the gas station (set-up)

[01:37:34] [slide 25] The instructor turns to a problem. At a certain gas station, 40% of the customers use regular gas, 35% use plus gas, and 25% use premium gas. Of those customers using regular gas, only 30% fill their tanks. Of those using plus, 60% fill their tanks, whereas of those using premium, 50% fill their tanks. [01:38:36] What is the probability that the next customer fills the tank?

$A_1$, $A_2$, $A_3$ are the events "the customer uses regular gas", "uses plus gas" and "uses premium gas". It is assumed that a customer who uses regular gas cannot use plus gas: only one type of gas is taken. So the events are mutually exclusive.

[Instructor asks] Are they exhaustive [he says "mutually exhaustive"]?

[01:39:36] [Class] Yes.

[01:39:38] The instructor: yes, because the percentages add to 100%,

$$40\% + 35\% + 25\% = 100\%,$$

[01:39:43] so everybody uses some gas. The sample space $S$ is all the people who use the station, which is 100%.

Let $B$ be the event that the customer fills the tank. He warns that the sentences may mislead: "of those using regular gas, only 30% fill their tanks" does not mean those customers either always or never fill. It means: when someone using regular gas comes, the probability that he or she fills the tank is 30%. [01:40:44] So the question asks for $P(B)$, where $B$ is the event that the next customer fills the tank. $B$ is the "any event" of the law. Since $A_1$, $A_2$, $A_3$ are mutually exclusive and exhaustive, the total probability formula can be used. [01:41:45] [Instructor asks] What is it? $P(B) = $ [on screen: "$P(B) = P$" begun under the question on slide 25].

[01:41:52] [Class] A student begins: $P(B \mid A_1)$ times $P(A_1)$ plus ...

[01:41:54] The instructor: yes, exactly. [The part ends here, mid-example. The full set-up written on slide 25 is $P(B) = P(B \mid A_1)P(A_1) + P(B \mid A_2)P(A_2) + P(B \mid A_3)P(A_3)$; finished, it gives $0.3 \times 0.4 + 0.6 \times 0.35 + 0.5 \times 0.25 = 0.12 + 0.21 + 0.125 = 0.455$, worked in part 6.]

## Part 6 of 6 (01:42:22 to 02:02:52)

This part finishes the gas station example of the law of total probability (slides 25 and 27), then works the binary communication channel example (slides 28 to 30): the events, the given and derived conditional probabilities, the probability that a 1 is received by total probability, and the probability that a 1 was sent given that a 1 is received, which the instructor points to as Bayes' theorem, next lecture's topic. He sums up the three ideas of the lecture (conditional probability, independent events, total probability). The rest is questions about the exams (closed and open book, calculators, writing steps, syllabus), real applications, where to get help, and the annotated slides. Slides 12, 11, 12 and 10 are on screen during the questions with no new teaching. The part starts mid-calculation: the set-up of the gas station formula is at the end of part 5.

### Gas station example: finishing the total probability sum

[01:42:22] [slide 25] [Instructor asks] What is $P(B \mid A_1)$? [Class] Thirty percent.

[01:42:33] [slide 25] The instructor confirms: 30%, because only 30% of the customers using regular gas fill the tank. So if a person uses regular gas, the probability that the person fills the tank is $\frac{30}{100}$. The probability of $A_1$ is already given as $\frac{40}{100}$. For $A_2$, 60% fill the tank, so $\frac{60}{100}$, multiplied by the probability of $A_2$, $\frac{35}{100}$. For $A_3$ it is 50%, multiplied by $\frac{25}{100}$. [on screen: the ink on slide 25, $P(B) = P(B \mid A_1)P(A_1) + P(B \mid A_2)P(A_2) + P(B \mid A_3)P(A_3) = \left(\frac{30}{100} \times \frac{40}{100}\right) + \left(\frac{60}{100} \times \frac{35}{100}\right) + \left(\frac{50}{\;}\right.$, the last bracket left unfinished.]

[01:43:39] [slide 25, then slide 27 from 01:43:48] He goes through it on the solution slide: the probability of $A_1$ times the probability of $B$ given $A_1$, and the same for $A_2$ and $A_3$:

$$P(B) = P(A_1)P(B \mid A_1) + P(A_2)P(B \mid A_2) + P(A_3)P(B \mid A_3)$$
$$= (0.4 \times 0.3) + (0.35 \times 0.6) + (0.25 \times 0.5) = 0.455.$$

So the probability that the next customer fills the tank is 0.455. [Checked: $0.12 + 0.21 + 0.125 = 0.455$. Right.] He says one or two more problems can be done.

### Binary communication channel: the problem

[01:43:39] [slide 28 from 01:44:10] The instructor reads the next problem. A simple binary communication channel carries messages using only two signals, 0 and 1. For a given binary channel, 40% of the time a 1 is transmitted. The probability that a transmitted 0 is correctly received is 0.90, and the probability that a transmitted 1 is correctly received is 0.95. Determine (a) the probability of a 1 being received, and (b) given that a 1 is received, the probability that a 1 was transmitted. He asks the class to read the problem carefully, and reads it a second time.

[01:46:07] [slide 28] [Instructor asks] Is the problem statement understood? [Class] One student says not exactly.

[01:46:20] [slide 28] He goes through it statement by statement. The channel carries messages using only the two signals 0 and 1. 40% of the time a 1 is transmitted. [Instructor asks] What is the probability that a 1 is transmitted? [Class] Forty percent (one student says 60%). He confirms 40%, that is 0.4. [Instructor asks] What is the probability that 0 is transmitted? [Class] Sixty percent (one student says 50%). He confirms 60%, because only 0 and 1 are sent.

[01:47:12] [slide 28] Next, what does "a transmitted 0 is correctly received" mean? If 0 is transmitted, it is the probability that 0 is received. There can be an error in the channel: a 0 sent can arrive wrongly. The probability that a sent 0 arrives as 0 is given as 0.9. In the same way, if 1 is transmitted, the probability that 1 is received is given as 0.95.

[01:47:41] [slide 28] What is asked is the probability that a 1 is received at the other end. When a 1 is received, there are two possibilities on the transmitting side: a 0 might have been transmitted and wrongly received as 1, or a 1 might have been transmitted and correctly received. The receiver gets a 1, but it is not certain that what was sent was received correctly, so the transmitted signal may be 0 or 1.

### Binary channel: the events and the given probabilities

[01:48:44] [slide 28, then slide 29 from 01:48:52] He names the events:

- $A$: the event that 1 is transmitted, so $\bar{A}$ is the event that 0 is transmitted;
- $B$: the event that 1 is received [heard: "P"], so $\bar{B}$ is the event that 0 is received [heard: "P bar"].

Already seen: $P(A) = 0.4$ and $P(\bar{A}) = 0.6$; these two are given. [on screen: ticks beside the lines for $A$ and $B$; 0.4, 0.6 and 0.95 underlined.]

[01:49:46] [slide 29, with slide 28 from 01:49:38 and slide 29 again from 01:50:00] Going back to the problem statement: the probability that a transmitted 1 is correctly received is 0.95. $A$ is the event that 1 is transmitted and $B$ the event that 1 is received, so "if 1 is transmitted, 1 is received" is $B$ given $A$:

$$P(B \mid A) = 0.95.$$

[on screen: top right, "$A \; (B \mid A)$" with two ticks.] He asks whether it is clear why $P(B \mid A)$ is 0.95. [Class] Yes.

[01:50:58] [slide 29] If 1 is transmitted but 0 is received, that is $\bar{B}$ given $A$ (wrongly received), and it is the complement:

$$P(\bar{B} \mid A) = 1 - 0.95 = 0.05.$$

Similarly, "0 is correctly received" is also given, 0.90. That is $\bar{B}$ given $\bar{A}$, where $\bar{A}$ is that 0 is transmitted (he first says "0 is received" and corrects himself): if 0 is transmitted, the probability that 0 is received is

$$P(\bar{B} \mid \bar{A}) = 0.90.$$

[01:51:58] [slide 29] And if 0 is transmitted but 1 is received:

$$P(B \mid \bar{A}) = 1 - 0.9 = 0.1.$$

[Checked: right, and these are the four values on slide 29. The captions trail off at "that is point"; the value is 0.1, as on the slide.]

### Binary channel, part (a): the probability that a 1 is received

[01:51:58] [slide 29] To find $P(B)$, the instructor uses the total probability formula. $A \cup \bar{A}$ covers everything: either 1 is transmitted or 0 is transmitted, since only these two signals are used. So $A$ and $\bar{A}$ are exhaustive and mutually exclusive [heard: "mutually exhaustive"], and

$$P(B) = P(B \mid A)P(A) + P(B \mid \bar{A})P(\bar{A}).$$

[on screen: the ink on slide 29 under "a) $P(B)$": $= P(B \mid A)P(A) + P(B \mid \bar{A})\,P(\bar{A})$.]

[Q] [01:53:26] [slide 28 from 01:53:30] A student asks to go back to the previous slide: it says the probability that a transmitted 0 is correctly received is 0.90, so there is a probability that it is not correctly received, and then it could be what?
[A] The instructor asks what "not correctly received" means. The student answers that it can only be 0 or 1, so it means a 1 is received, and says it is clear. The instructor agrees.

[01:54:05] [slide 29 from 01:54:04] Now it is simple. $P(B \mid A)$ is given [unclear: he reads it as 0.9 here], times $P(A) = 0.4$, plus $P(B \mid \bar{A}) = 0.1$ times $P(\bar{A}) = 0.6$. He leaves the class to simplify it. [on screen: the ink on slide 29, $= 0.95 \times 0.4 + 0.1 \times 0.6 =$, not finished.] [Note for the writer: $P(B \mid A) = 0.95$, as the slide and the ink have it. $P(B) = 0.95 \times 0.4 + 0.1 \times 0.6 = 0.38 + 0.06 = 0.44$, the value on slide 30. The instructor did not say the final number aloud.]

### Binary channel, part (b): the probability that a 1 was sent, given a 1 is received

[01:54:05] [slide 29] So $P(B)$ comes from total probability. For $P(A \mid B)$, by the conditional probability formula [heard: "Five conditional probability formula"],

$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}.$$

[on screen: ink under "b) $P(A \mid B)$": $= \frac{P(A \cap B)}{P(B)}$; at the right, $P(B)$ double underlined.]

[01:55:17] [slide 30 from 01:55:18] But $P(A \cap B)$ is not given in the problem. [on screen: the ink on slide 30, $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$ with the numerator boxed.] What is known is $B$ given $A$. [Instructor asks] What is the formula? [Class] A student answers with $P(B \mid A)$ times $P(A)$ [unclear: the captions read "PA intersection P on CA"].

[01:56:10] [slide 30, then slide 31 from 01:56:16] He explains: $P(A \cap B)$ can be computed because $P(B \mid A)$ is known and $P(A)$ is known, so

$$P(A \cap B) = P(B \mid A)P(A), \qquad P(A \mid B) = \frac{P(B \mid A)P(A)}{P(B)}.$$

[on screen: at the right of slide 30, $P(A \mid B) = \dots$ and $P(B \mid A) = \frac{P(A \cap B)}{P(A)}$, showing where $P(A \cap B) = P(B \mid A)P(A)$ comes from. Slide 30 prints the answer: $P(A \mid B) = \frac{0.95(0.4)}{0.44} = 0.863$, and shows the channel as a diagram: $A$ (in with 0.4) and $\bar{A}$ (in with 0.6) on the left, $B$ and $\bar{B}$ on the right, arrows $A \to B$ 0.95, $A \to \bar{B}$ 0.05, $\bar{A} \to B$ 0.1, $\bar{A} \to \bar{B}$ 0.9.] [Checked: $0.38 / 0.44 = 0.8636$. Right; the instructor did not say the number aloud.]

This, he says, is what the class will study in detail next time: it is called Bayes' theorem [heard: "base"]. With it you can reverse the probability: you go one way, then reverse it, so from $B$ given $A$ you can find $A$ given $B$. How to do this will be seen next class. He asks the class to go through the other examples and the exercise problems.

### Summary of the lecture and what comes next

[01:57:16] [slide 31, then slide 32 from 01:57:18] In this class three things were covered: first, conditional probability; second, independent events; [Class] total probability. Next class is Bayes' theorem [heard: "base"], which he calls a very important theorem in probability theory.

### Questions about the exams and the course

Slides on screen during the questions: slide 12 for a moment at 01:57:26, slide 11 from 01:57:32 (with the ink for parts a to d already on it), slide 12 from 02:00:12, slide 10 in the editor at 02:02:26, then from 02:02:40 the file window, with an error dialog about an expired display driver [on screen: the file window; nothing taught].

[Q] [01:57:56] A student asks whether printouts of these slides are allowed in the exam.
[A] No: the EC-2 [heard: "EC to"] exam is closed book, so nothing is allowed. The comprehensive exam will be open book; for that, these slides will be given out as watermarked slides by the operations team [heard: "by the operation"], and students take a printout and bring it to the exam.

[Q] [01:58:31] The student asks which calculator is allowed.
[A] Only programmable calculators are not allowed; any other calculator is allowed.

[Q] [01:58:49] Another student asks whether scientific calculators are allowed.
[A] Yes, only programmable calculators are not allowed.

[Q] [01:59:01] A student asks whether, in the exam, it is enough to put the values in and write the answer, or whether each step must be written out to get the marks.
[A] Write one or two more steps: the steps also carry marks. Sometimes people skip the steps and get fewer marks, so it is better to write one or two steps that show how the answer was reached.

[Q] [01:59:46] The same student says that in the last question (the binary channel) he named the events A, B, C and D instead of $A$ and $\bar{A}$, and asks whether that is fine if the events are defined correctly in the statement.
[A] Yes.

[Q] [02:00:11] A student asks what the syllabus is for the EC-2 exam: four chapters or about eight?
[A] The EC-2 exam covers the first eight lectures; the EC-3 exam covers the entire course, all 16 lectures [heard: "the entire first two 16"].

[Q] [02:00:29] A student says the session was mostly theory and asks whether there is a real application of conditional and total probability.
[A] Of course, there are many. He has another class to go to, so this can be discussed some time when there is time. He adds that the problems themselves show it: the nature of the problems shows that probability theory has real-world applications.

[Q] [02:01:09] A student explains that the course is new to everyone, the class discusses it in a messaging group, and some people are sharing question papers [unclear: "on cost and all that"], which confuses them; that is why they are asking here.
[A] The instructor says to discuss among themselves, and if there is a problem, to write to him or to the section's learning facilitator, who can also help. He stresses practising the problems: when a concept is new, it can seem understood, but without practice it is easily forgotten, so practising is important. He closes the session.

[Q] [02:02:35] A student asks him to upload the slides.
[A] The slides are already uploaded on Taxila (the course site). The student means the copy with the handwriting on it [heard: "some idiots"]. The instructor says he has not saved the annotations, and from next time on he will save them and upload them. The recording ends here.
