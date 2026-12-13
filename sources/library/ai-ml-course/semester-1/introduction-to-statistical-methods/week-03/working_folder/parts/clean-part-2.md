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
