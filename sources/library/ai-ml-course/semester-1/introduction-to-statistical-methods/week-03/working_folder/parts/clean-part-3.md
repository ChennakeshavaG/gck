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
