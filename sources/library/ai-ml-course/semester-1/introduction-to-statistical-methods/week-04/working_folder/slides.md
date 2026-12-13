# Slides: ISM lecture 4 (2026-11-21), taken from the recording

The lecturer shared no deck, so these slides were read off the recording (`video.mp4`).
One picture per slide is in `slides/slide-NN.png`, cropped so that the list of participants
is not in it. Slides are numbered in the order they first appeared, not by their place in
the deck. Each picture shows the slide near the end of its time on screen, so it carries the
red handwriting the lecturer had added by then. Three extra pictures: `slide-16-clean.png`
and `slide-21-clean.png` are those slides before any handwriting, and `slide-21-early.png`
is slide 21 at 01:44:44, when the bottom line of handwriting was not yet covered by the
sharing bar.

One deck was used: "ISM_Session 4" (the file name in the editor is `ISM_Session 4.pptx`). When
first opened it had 71 slides ("Slide 4 of 71" on slide 01). During the lecture the lecturer
added slides: blank ones to write on (slides 03, 04, 05, 22 and 24 here) and one empty title
slide that was never used, so the count reads 76 by 00:18 and 78 at the end. Deck positions
that could be read: slide 01 is deck slide 4; slide 02 is deck slide 5 before the additions
and 7 after; slides 03, 04 and 05 are the added deck slides 8, 9 and 10 of 76; slide 21 is
33 of 78, slide 22 is 34 of 78, slide 25 is 37 of 78. The editor's thumbnails also show deck
slides that were not put on screen: a session title slide ("Bayes' theorem and Naive Bayes
theorem"), "Review", and "Proof:" and "Proof (Continuation)" right after the Bayes' theorem
slide. At the end the lecturer said the deck has about 73 slides, of which about 51 are
taught and the rest are practice problems.

How the split was made: the recording was compared frame by frame, and a stretch is a span
where the screen held still. Times are right to within about 5 seconds. A slide flipped past
in a few seconds may be missing from the table.

## What was on screen, in order

| Start | End | On screen |
| --- | --- | --- |
| 00:00:00 | 00:01:16 | Participants only (nothing shared) |
| 00:01:20 | 00:01:40 | The Teams window, as sharing starts |
| 00:01:40 | 00:02:20 | Slide 01, in the editor |
| 00:02:20 | 00:15:40 | Slide 02, written on (in the editor from about 00:11:40) |
| 00:15:40 | 00:17:52 | Participants only: PowerPoint was closed and reopened |
| 00:17:56 | 00:18:14 | The deck's title slide in the editor (reopened as a recovered file), then a new empty title slide being added |
| 00:18:14 | 00:22:42 | Slide 03, a blank slide added for writing: the total probability step (looks back at 02 of 26 and 36 seconds) |
| 00:22:42 | 00:27:34 | Slide 04, a second blank slide: working out $P(A)$ |
| 00:27:34 | 00:28:38 | Participants only (the share dropped) |
| 00:28:38 | 00:31:48 | Slide 04, then slide 05, a third blank slide: the formula put together |
| 00:31:48 | 00:45:20 | Slides 06 and 07 (Example 1 and its solution), back and forth; 07 written on from 00:35:56 to 00:39:50, 06 from 00:39:50 to 00:41:58 (a 6 second glance at 08) |
| 00:45:20 | 00:50:16 | Slides 08 and 09 (Example 2 and its solution), back and forth |
| 00:50:16 | 00:59:18 | Slides 10 and 11 (Example 3 and its solution), back and forth |
| 00:59:18 | 01:02:30 | Slide 12 |
| 01:02:30 | 01:06:04 | Slide 13 (Example 4), written on (an 18 second look back at 11) |
| 01:06:04 | 01:06:46 | Slide 14 |
| 01:06:46 | 01:11:32 | Slide 15 (Example 5), written on |
| 01:11:32 | 01:14:48 | Slides 16 and 15, back and forth (mostly 16) |
| 01:14:48 | 01:27:48 | Slide 17, written on (13 minutes) |
| 01:27:48 | 01:29:32 | Slide 16, then 17 |
| 01:29:32 | 01:30:16 | Slide 18 |
| 01:30:20 | 01:33:18 | Slide 16, written on |
| 01:33:22 | 01:34:28 | Slide 18 |
| 01:34:28 | 01:34:42 | Slide 19 (14 seconds) |
| 01:34:42 | 01:39:06 | Slide 20 (two short looks at 21) |
| 01:39:06 | 01:45:28 | Slide 21, written on (from 01:44:48 the slide show is ended and restarted: a "keep ink" dialog, the editor, the presenter view) |
| 01:45:28 | 01:50:16 | Slide 22, a blank slide added for writing: the two-feature case worked out (a 12 second look at 21) |
| 01:50:16 | 01:50:56 | Slide 21 |
| 01:50:56 | 01:51:28 | Slide 23 |
| 01:51:32 | 01:52:20 | Slide 22 |
| 01:52:20 | 01:54:54 | Slide 24, a blank slide: the real estate example |
| 01:54:54 | 02:01:08 | Slide 25 (questions and closing remarks over it) |
| 02:01:08 | 02:02:06 | A browser tab, then the Teams window |
| 02:02:06 | 02:02:32 | Slide 25 in the editor; a dialog asks whether to save the deck |
| 02:02:32 | 02:02:46 | The Teams window; the recording ends |

## The slides

### Slide 01: Contact Session 4

Shown 00:01:40 to 00:02:20, in the editor.

| Contact Session | List of Topic Title | Reference |
| --- | --- | --- |
| CS - 4 | Bayes theorem(with proof),Introduction to Naïve Bayes concept. | T1 & T2 |
| HW | Problems on Bayes theorem | T1 & T2 |

### Slide 02: BAYE'S THEOREM

Shown 00:02:20 to 00:15:40 (13 minutes, written on), and twice briefly around 00:19 and
00:22.

Suppose that $E_1, E_2, \ldots, E_n$ are mutually exclusive events of a sample space "S" such
that $P(E_i)) >)0$ for $i = 1, 2, 3, \ldots, n$, and $A$ is any arbitrary event of $S$ such
that $P(A) > 0$ and $A \subseteq \bigcup_{i=1}^{n} E_i$.

Then, the **conditional probability of $E_i$ given $A$** for $i = 1, 2, 3, \ldots, n$ is
given by

$$P(E_i \mid A) = \frac{P(E_i)\,P(A \mid E_i)}{\sum_{i=1}^{n} P(E_i)\,P(A \mid E_i)}$$

(The stray brackets in "$P(E_i)) >)0$" are on the slide; it means $P(E_i) > 0$. The title
is spelled "BAYE'S".)

Picture: a rectangle cut into vertical strips labelled $E_1, E_2, E_3, \ldots, E_n$, with an
oval labelled $A$ lying across several strips. The bottom of the picture is behind the Teams
sharing bar.

Written on the slide, in two rounds. First the lecturer recalled last week's proof of total
probability, with an event called $B$:

- Left: $\bigcup_{i=1}^{n} E_i = S$; then $B = B \cap S = B \cap [\bigcup_{i=1}^{n} E_i] = \bigcup_{i=1}^{n} (B \cap E_i)$, and $\sum P(B \cap E_i)$ beside it.
- Right: a large circle labelled $S$ with a small circle $B$ inside, and below it
  $P(B) = \sum_{i=1}^{n} P(B \mid E_i)\,P(E_i)$, ringed.

Then, to fit this theorem, the left side was changed: $S$ was struck out and $A \subseteq$
written in front, giving $A \subseteq \bigcup_{i=1}^{n} E_i$; "$B \cap S$" was struck out;
the line now reads $A = A \cap [\bigcup_{i=1}^{n} E_i]$ (the $A$s written over $B$s). The rest
of the left column still shows $B$.

The point made: total probability needs the $E_i$ to fill the whole sample space; here they
only need to cover $A$.

### Slide 03: blank slide, total probability for $A$

Added by the lecturer (deck slide 8). Shown 00:18:14 to 00:22:42, mostly in the presenter
view; the picture is from the presenter view.

Written on the slide:

- "Total Pr." underlined, then $A = A \cap S = A \cap [\bigcup_{i=1}^{n} E_i]$, with an arrow
  from the first $A$ to the bracket.
- $A \subseteq \bigcup_{i=1}^{n} E_i$
- $A = A \cap [\bigcup_{i=1}^{n} E_i] = \bigcup_{i=1}^{n} (A \cap E_i)$
- Beside it: $P(A \mid E_i) = \frac{P(A \cap E_i)}{P(E_i)}$ (letters written over other
  letters), and a stray "S".
- $P(A) = \sum_{i=1}^{n} P(A \cap E_i) = \sum_{i=1}^{n} P(A \mid E_i)\,P(E_i)$, the last part
  underlined.
- A drawing at the top right: a rectangle cut into strips $E_1, E_2, \ldots, E_n$ with an oval
  $A$ across them.

Checked: right. Because the $E_i$ do not overlap, the pieces $A \cap E_i$ do not overlap, so
their probabilities add.

### Slide 04: blank slide, the denominator $P(A)$

Added by the lecturer (deck slide 9). Shown 00:22:42 to 00:27:34 and again for about 50
seconds after the share came back.

Written on the slide:

- $P(E_i \mid A) = \frac{P(E_i \cap A)}{P(A)}$
- Beside it: $P(A \mid E_i) = \frac{P(A \cap E_i)}{P(E_i)}$
- Top right: $A \subseteq \bigcup_{i=1}^{n} E_i = D$ (the $= D$ written above, over a crossed
  out "B").
- $A = A \cap D = A \cap [\bigcup_{i=1}^{n} E_i] = \bigcup_{i=1}^{n} (A \cap E_i)$
- $P(A) = P[\bigcup_{i=1}^{n} (A \cap E_i)] = \sum_{i=1}^{n} P(A \cap E_i) = \sum_{i=1}^{n} P(A \mid E_i)\,P(E_i)$,
  with a long bracket joining this back to the $P(A)$ in the first line.
- A circle $D$ with a smaller circle $A$ inside.
- "$E_i$'s are mutually exclusive", then "$(A \cap E_i)$ are m...", unfinished (said:
  mutually exclusive too).

Checked: right.

### Slide 05: blank slide, Bayes' formula put together

Added by the lecturer (deck slide 10). Shown 00:29:14 to 00:31:48.

Written on the slide:

$$P(E_i \mid A) = \frac{P(A \cap E_i)}{P(A)} = \frac{P(A \mid E_i)\,P(E_i)}{\sum_{i=1}^{n} P(A \mid E_i)\,P(E_i)}$$

with the final fraction underlined and two closing strokes after it. Top right:
$P(A \mid E_i) = \frac{P(A \cap E_i)}{P(E_i)}$, and so
$P(A \cap E_i) = P(A \mid E_i)\,P(E_i)$. Small question marks over the first fraction.

Checked: right; this is the formula on slide 02.

### Slide 06: Example:1

Shown 00:31:48 to 00:45:20, in turns with slide 07 (about 6.5 minutes in all); written on
from 00:39:50.

The Probabilities of $X, Y$ and $Z$ becoming managers are $\frac{4}{9}, \frac{2}{9}$, and
$\frac{1}{3}$ respectively. The probabilities that the bonus schemes will be introduced if X,
Y and Z becomes managers are $\frac{3}{10}, \frac{1}{2}$ and $\frac{4}{5}$ respectively.

(i) What is the probability that bonus scheme will be introduced ?

(ii) If the bonus scheme has been introduced, What is the probability that the manager
appointed was X?

Written on the slide: "Z" with two lines under it, below "X?", and

$$P(E_3 \mid A) = \frac{P(A \mid E_3)\,P(E_3)}{P(A \mid E_1)P(E_1) + P(A \mid E_2)P(E_2) + P(A \mid E_3)P(E_3)}$$

The lecturer added a new question: if the bonus scheme was introduced, what is the
probability that Z was the manager? Asked in class, the lecturer also said that only one
person can become manager, so the three events are mutually exclusive.

Checked: the set-up is right. [Note for the writer: the answer is not written. With
$P(A) = 23/45$ (slide 07), $P(E_3 \mid A) = \frac{(1/3)(4/5)}{23/45} = \frac{12/45}{23/45} = \frac{12}{23} \approx 0.52$.
As a check, $P(E_1 \mid A) + P(E_2 \mid A) + P(E_3 \mid A) = \frac{6 + 5 + 12}{23} = 1$.]

### Slide 07: Solution: (Example 1)

Shown in turns with slide 06 between 00:32:54 and 00:44:24 (about 7 minutes in all); written
on from 00:35:56 to 00:39:50.

Let $E_1, E_2, E_3$ denote the events that X, Y and Z become Managers respectively and A
denote the event that Bonus scheme is introduced.

$P(E_1) = \frac{4}{9}, P(E_2) = \frac{2}{9}, P(E_3) = \frac{1}{3}, P(A \mid E_1) = \frac{3}{10}, P(A \mid E_2) = \frac{1}{2}, P(A \mid E_3) = \frac{4}{5}$

(i) Using Addition theorem of Probability

$$P(A) = P(E_1 \cap A) + P(E_2 \cap A) + P(E_3 \cap A)$$

$$= P(E_1)P(A \mid E_1) + P(E_2)P(A \mid E_2) + P(E_3)P(A \mid E_3) = \frac{4}{9} \times \frac{3}{10} + \frac{2}{9} \times \frac{1}{2} + \frac{1}{3} \times \frac{4}{5} = \frac{23}{45}$$

(ii) Using Baye's Theorem,

$$P(E_1 \mid A) = \frac{P(E_1)P(A \mid E_1)}{P(A)} = \frac{6}{23}$$

Written on the slide:

- A tick over each of the six given values.
- Top right: $A \subseteq \bigcup_{i=1}^{3} E_i$, and
  $P(A) = \sum_{i=1}^{3} P(A \mid E_i)\,P(E_i)$, underlined.
- Short underlines under the three products in the $P(A)$ line.
- Bottom right: $P(E_1 \mid A) = \frac{P(A \mid E_1)\,P(E_1)}{\ldots}$. The denominator was
  first written as $P(A) = \frac{23}{45}$, then struck out and replaced by
  $P(A \mid E_1)P(E_1) + P(A \mid E_2)P(E_2) + P(A \mid E_3)P(E_3)$.

Checked: right. $\frac{4}{9} \cdot \frac{3}{10} = \frac{12}{90} = \frac{6}{45}$,
$\frac{2}{9} \cdot \frac{1}{2} = \frac{5}{45}$, $\frac{1}{3} \cdot \frac{4}{5} = \frac{12}{45}$;
they add to $\frac{23}{45}$. Then $P(E_1 \mid A) = \frac{6/45}{23/45} = \frac{6}{23} \approx 0.26$.

### Slide 08: Example:2

First a 6 second glance at 00:41:58; shown 00:45:20 to 00:50:02 in turns with slide 09;
written on.

In a neighborhood, 90% children were falling sick due to flu and 10% due to measles and no
other disease. The probability of observing rashes for measles is 0.95 and for flu is 0.08.
If a child develops rashes, Find the child's probability of having flu.

Written on the slide:

$$P(F \mid R) = \frac{P(R \mid F) \cdot P(F)}{P(R \mid F) \cdot P(F) + P(R \mid M)\,P(M)}$$

with an arrow from the denominator down to $P(R)$, underlined. At the left: "F & M", with a
small mark over each letter: the only two causes, mutually exclusive.

### Slide 09: Solution: (Example 2)

Shown in turns with slide 08 between 00:46:02 and 00:50:16 (about 2.5 minutes in all).

Let, F: children with flu M: children with measles

R: children showing the symptom of rash

P(F) = 90% = 0.9, P(M) = 10% = 0.1

P(R|F) = 0.08, P(R|M) = 0.95

$$P(F \mid R) = \frac{P(R \mid F)P(F)}{P(R \mid M)P(M) + P(R \mid F)P(F)}$$

$$P(F \mid R) = \frac{0.08 \times 0.9}{0.95 \times 0.1 + 0.08 \times 0.9} = 0.43$$

Written on the slide: "F & M" ringed at the top right, with ticks; ticks under 0.08 and
0.95; a "?" in the middle.

Checked: $0.08 \times 0.9 = 0.072$, $0.95 \times 0.1 = 0.095$, and
$0.072 / 0.167 = 0.431$. Right.

### Slide 10: Example:3

Shown 00:50:16 to 00:58:58 in turns with slide 11 (about 5.5 minutes in all); written on.

It is estimated that 50% of all emails are spam. To prevent these emails from reaching your
inbox, a software program is used to filter spam emails. A particular brand of software
claims that it can correctly detect 99% of spam emails. However, the probability of a false
positive (i.e., a non-spam email being incorrectly classified as spam) is 5%.

If an email is detected as spam by the software, what is the probability that it is
actually a non-spam email?

Written on the slide:

- $P(B^c \mid A) = ?$
- $= \frac{P(A \mid B^c)\,P(B^c)}{P(A \mid B)P(B) + P(A \mid B^c)\ldots}$ (the last term
  unfinished).
- Right: $P(A \mid B) = 0.99$ and $P(A \mid B^c) = 0.05$, joined by a brace with a "?".

### Slide 11: Solution: (Example 3)

Shown in turns with slide 10 between 00:51:24 and 00:59:18, and 18 seconds at 01:03:34
(about 4 minutes in all).

Let A = event that an email is detected as spam, B = event that an email is spam,

$B^c$ = event that an email is not spam.

We know $P(B) = P(B^c) = .5$,

$P(A \mid B) = 0.99$, $P(A \mid B^c) = 0.05$.

Hence by the Bayes's formula

$$\text{we have } P(B^c \mid A) = \frac{P(A \mid B^c)P(B^c)}{P(A \mid B)P(B) + P(A \mid B^c)P(B^c)}$$

$$= (0.05 \times 0.5) / (0.05 \times 0.5 + 0.99 \times 0.5) = \frac{5}{104}$$

Written on the slide: "$P(B) = P(B^c) = .5$" underlined; at the right, "If B the P(" with
"$A \mid B)$" under it, unfinished (said: if the email is spam, the probability it is
detected is $P(A \mid B)$).

Checked: $0.025 / (0.025 + 0.495) = 0.025 / 0.52 = 5/104 \approx 0.048$. Right.

### Slide 12: Bayes' Theorem for Hypothesis

Shown 00:59:18 to 01:02:30.

Bayes' theorem is given by

$$P(H \mid E) = \frac{P(E \mid H)\,P(H)}{P(E)},$$

where

- $P(H \mid E)$ : Posterior probability of hypothesis $H$ given evidence $E$.
- $P(H)$ : Prior probability of hypothesis $H$.
- $P(E \mid H)$ : Likelihood of evidence $E$ given $H$.
- $P(E)$ : Evidence probability, which acts as a normalization constant.

If $H_1, H_2, \ldots, H_n$ are **mutually exclusive and exhaustive hypotheses**, then the sum
of their posterior probabilities is always equal to 1. i.e.,
$\sum_{i=1}^{n} P(H_i \mid E) = 1$

This holds because of the total probability of E accounts for all possible hypotheses.

This logic forms the core of the **Naive Bayes classifier**, which is widely used in:

- Spam filtering
- Sentiment analysis
- Document categorization
- Medical diagnosis prediction

### Slide 13: Example 4 (Email Spam Classification using Bayes' Theorem)

Shown 01:02:30 to 01:06:04 (an 18 second look back at 11); written on.

**Email Spam Classification using Bayes' Theorem** (blue subheading)

**Given Data (from the training corpus):**

- P(Spam) = P(H₁) = 0.3 → 30% of all emails are spam.
- P(Not Spam) = P(H₂) = 0.7 → 70% of all emails are not spam.
- P("offer"|Spam) = P(E|H₁) = 0.8 → 80% of spam emails contain the word "offer".
- P("offer"|Not Spam) = P(E|H₂) = 0.1 → 10% of non-spam emails contain the word "offer".

**Find:** The probability that an email is spam, given that it contains the word "offer",
i.e., find P(H₁|E).

Written on the slide: $P(\text{Spam} \mid \text{'offer'})$ in the middle. Bottom right:
"Spam", then "not Spam" struck out, over "'offer'", and below it a word in quotes
[unclear: probably "attachment"; the lecturer said spam may also be spotted by an odd
attachment].

The lecturer said this is the problem from the previous lecture, set slightly differently.

Checked: the slide gives no answer. [Note for the writer: the answer is
$P(H_1 \mid E) = \frac{0.8 \times 0.3}{0.8 \times 0.3 + 0.1 \times 0.7} = \frac{0.24}{0.31} \approx 0.774$.]

### Slide 14: Baye's Theorem: Terminology

Shown 01:06:04 to 01:06:46.

- $P(h)$: Prior probability of hypothesis $h$, before observing the training data.
- $P(D)$: Evidence (marginal probability) of the observed training data $D$.
- $P(h \mid D)$: Posterior probability of hypothesis $h$, given the training data $D$.
- $P(D \mid h)$: Likelihood of observing the training data $D$, given hypothesis $h$.

$$P(h \mid D) = \frac{P(D \mid h)\,P(h)}{P(D)}$$

$$\Longrightarrow P(h \mid D) \propto P(D \mid h)\,P(h)$$

### Slide 15: Bayes Theorem: Example : 5

Shown 01:06:46 to 01:11:32, and twice briefly up to 01:14:34; written on.

**Given Data:** The following table represents the historical data showing the weather
conditions and the corresponding decision of a player (Play: Yes/No).

**Question:** Based on the given historical data, if the weather is Sunny, what is the
probability that the player will play (Yes) or not play (No)?

That is, determine:

- P(Play = Yes | Weather = Sunny)
- P(Play = No | Weather = Sunny)

**Note:** We use Bayes' theorem to calculate these probabilities based on the given prior
data.

| Weather | Play |
| --- | --- |
| Sunny | No |
| Overcast | Yes |
| Rainy | Yes |
| Sunny | Yes |
| Sunny | Yes |
| Overcast | Yes |
| Rainy | No |
| Rainy | No |
| Sunny | Yes |
| Rainy | Yes |
| Sunny | No |
| Overcast | Yes |
| Overcast | Yes |
| Rainy | No |

Written on the slide, beside the first question:

$$= \frac{P(W{=}S \mid Pl{=}Y)\,P(Pl{=}Y)}{W(W{=}S \mid Pl{=}Y)\,P(Pl{=}Y) + P(W{=}S \mid Pl{=}N)\,P(Pl{=}N)}$$

($W$ for weather, $S$ for sunny, $Pl$ for play; the first attempt at the numerator is struck
out and rewritten.)

Checked: the 14 rows give Sunny 2 No and 3 Yes, Overcast 0 No and 4 Yes, Rainy 3 No and 2
Yes, as slide 16 says. [Note for the writer: the denominator in the ink begins with
"$W($" where it should be "$P($": it is
$P(W{=}S \mid Pl{=}Y)P(Pl{=}Y) + P(W{=}S \mid Pl{=}N)P(Pl{=}N)$.]

### Slide 16: Steps to Apply Bayes Theorem

Shown 01:11:32 to 01:14:48 in turns with 15, 01:27:48 to 01:29:06, and 01:30:20 to 01:33:18
when it was written on (about 7 minutes in all).

- **Step 1:** View or collect the raw data.
- **Step 2:** Convert the raw data into a frequency table.

| Weather | No | Yes |
| --- | --- | --- |
| Sunny | 2 | 3 |
| Overcast | 0 | 4 |
| Rainy | 3 | 2 |

- **Step 3:** Calculate the row and column sums to obtain the probabilities.

**Weather Probabilities:**

- ✓ P(Sunny) = 5/14
- ✓ P(Rainy) = 5/14
- ✓ P(Overcast) = 4/14

**Play Probabilities:**

- ✓ P(No) = 5/14
- ✓ P(Yes) = 9/14

On the right, the same 14-row Weather and Play table as slide 15.

Written on the slide (`slide-16.png`; `slide-16-clean.png` is without it), in answer to a
student who asked why the answer is not simply a conditional probability:

- $P(Y \mid S) = ? =$ , with "A" written over $Y$ and "$E_1$" over $S$ (matching the letters
  of slide 02), and a struck-out start "$\frac{P(Y \cap S)}{P(\ldots)}$".
- $P(N \mid S) = ?$
- $= \frac{P(S \mid Y)\,P(Y)}{P(S \mid Y)\,P(Y) + P(S \mid N)\,P(N)}$, written over several
  struck-out attempts.

Checked: the table and the five probabilities are right (14 rows; 5 + 4 + 5 = 14 and
5 + 9 = 14).

### Slide 17: continuation (Example 5)

Shown 01:14:48 to 01:27:48 (13 minutes, written on), and 26 seconds at 01:29:06.

| Weather | No | Yes | Row Total | |
| --- | --- | --- | --- | --- |
| Sunny | 2 | 3 | 5 | P(sunny)= 5/14 |
| Overcast | 0 | 4 | 4 | P(overcast)=4/14 |
| Rainy | 3 | 2 | 5 | P(Rainy)= 5/14 |
| Column Total | 5 | 9 | 14 | |
| | P(no)=5/14 | P(yes)=9/14 | | |

(The totals are in red, the probabilities on orange highlight.)

- **Step 4:** Apply Probabilities from frequency table to Bayes Theorem

$$P(\text{Yes} \mid \text{Sunny}) = \frac{P(\text{Sunny} \mid \text{yes})\,P(\text{yes})}{P(\text{Sunny})} = \frac{\frac{3}{9} \times \frac{9}{14}}{\frac{5}{14}} = 0.60,$$

$$P(\text{No} \mid \text{Sunny}) = \frac{P(\text{Sunny} \mid \text{No})\,P(\text{No})}{P(\text{Sunny})} = \frac{\frac{2}{5} \times \frac{5}{14}}{\frac{5}{14}} = 0.40$$

**Conclusion:**
Since, P(Yes | Sunny) > P(No | Sunny)

Hence, the player is more likely to **play the game when the weather is Sunny**.

Written on the slide:

- Ticks by the Sunny 2 and 3, the column totals 5 and 9, and P(sunny) = 5/14.
- Top right: "$P(\text{sunny} \mid \text{yes}) = $" ringed and ticked, then
  $= \frac{P(\text{Sunny} \cap \text{Yes})}{P(\text{Yes})}$ (a first try struck out), then
  $= \frac{3/14}{9/14}$ (a messy first version struck out and rewritten), ticked.
- Under the first formula: $\frac{\frac{3}{9} \times \frac{9}{14}}{5/14}$, and two lines under
  0.60.
- Bottom right: $\frac{a}{b} > \frac{c}{b}$, so $a > c$, underlined: the two answers share
  the denominator $P(\text{Sunny})$, so only the numerators need comparing.
- Ticks by 0.40 and by the conclusion.

Checked: right. $P(\text{Sunny} \mid \text{yes}) = 3/9$ and
$\frac{3}{9} \times \frac{9}{14} = \frac{3}{14}$; divided by $\frac{5}{14}$ this is
$\frac{3}{5} = 0.60$. $P(\text{Sunny} \mid \text{No}) = 2/5$ and
$\frac{2}{5} \times \frac{5}{14} = \frac{2}{14}$; divided by $\frac{5}{14}$ this is
$\frac{2}{5} = 0.40$. They add to 1. The ink $\frac{3/14}{9/14} = \frac{3}{9}$ is right too.

### Slide 18: Bayesian Learning

Shown 01:29:32 to 01:30:16 and 01:33:22 to 01:34:28.

- **Naive Bayes Classifier:**

Naive Bayes is a set of simple and efficient machine learning algorithms used to solve
various classification and regression problems.

- **Naive Bayes assumes conditional independence among the input features.**

This means that the input features are assumed to be conditionally independent of one
another, given the class label.

Bayesian learning algorithms that calculate explicit probabilities for hypotheses, such as
the Naive Bayes classifier, are among the most practical approaches for certain types of
learning problems.

- **Application: Text Classification**

One important application is the problem of classifying text documents, such as electronic
news articles.

For such learning tasks, the Naive Bayes classifier is among the most effective algorithms
available.

### Slide 19: Naive Bayes Classifier (posterior sums to 1)

Shown 01:34:28 to 01:34:42, 14 seconds only.

- In Naive Bayes, we classify data based on conditional probabilities using Bayes' theorem:

$$P(C \mid X) = \frac{P(X \mid C)\,P(C)}{P(X)}$$

where

- C: Class label (hypothesis)
- X: Feature vector (evidence).

- The sum of the posterior probabilities over all possible classes $C_1, C_2, \ldots, C_n$ is
  **always equal to 1**, i.e., $\sum_{i=1}^{n} P(C_i \mid X) = 1$

- This is because the Naive Bayes classifier considers a set of mutually exclusive and
  exhaustive classes. The denominator P(X) acts as a normalization constant, ensuring that
  the posterior probabilities sum to 1.

### Slide 20: Conditional Independence

Shown 01:34:42 to 01:39:06 (two short looks at 21).

- **Naive Bayes assumes conditional independence among the input features, given the class
  label.**

This means that the input features are assumed to be conditionally independent of one
another, given the target class.

**Definition:** X is said to be conditionally independent of Y given Z if the probability
distribution of X is independent of the value of Y, given the value of Z.

- Mathematically,

$$P(X = x_i \mid Y = y_j, Z = z_k) = P(X = x_i \mid Z = z_k) \qquad \text{for all i, j and k.}$$

- Equivalently, $P(X \mid Y, Z) = P(X \mid Z)$

**Examples:**

1. Thunder given Rain and Lightning:
   $P(\text{Thunder} \mid \text{Rain}, \text{Lightning}) = P(\text{Thunder} \mid \text{Lightning})$
2. Flu given Fever and Blood Test Result:
   $P(\text{Flu} \mid \text{Fever}, \text{Blood Test}) = P(\text{Flu} \mid \text{Blood Test})$

The lecturer's reading of example 1: once there is lightning, thunder follows, whether or
not it rains.

### Slide 21: Applying Conditional Independence

Shown 01:39:06 to 01:45:28 (written on), and 40 seconds at 01:50:16.

- **Naive Bayes assumes that the features $X_1, X_2, \ldots, X_n$ are conditionally
  independent given the class label Y.**

For example, $P(X_1 \mid X_2, Y) = P(X_1 \mid Y)$

Using the multiplication rule,

$$P(X_1, X_2 \mid Y) = P(X_1 \mid X_2, Y)\,P(X_2 \mid Y)$$

- Using the conditional independence assumption, we obtain

$$P(X_1, X_2 \mid Y) = P(X_1 \mid Y)\,P(X_2 \mid Y)$$

- **General Form:** For n conditionally independent features,

$$P(X_1, X_2, \ldots, X_n \mid Y) = \prod_{j=1}^{n} P(X_j \mid Y)$$

Written on the slide (`slide-21.png`; `slide-21-early.png` shows the bottom line clear of the
sharing bar; `slide-21-clean.png` is without ink):

- Ticks over the multiplication rule; "$X_2 \cap Y$" written above "$X_2, Y$" in
  $P(X_1 \mid X_2, Y)$: the comma means "and".
- Top right: an arrow to "R.H.S.", then $= P(X_1, X_2 \mid Y) = P(X_1 \mid X_2, Y)\,P(X_2 \mid Y)$,
  underlined.
- $\text{RHS} = \frac{P(X_1 \cap X_2 \cap Y)}{P(X_2 \cap Y)} \cdot P(X_2 \mid Y)$.
- Bottom right: $= \frac{P(X_1 \cap X_2 \cap Y)}{P(X_2 \cap Y)} \cdot \frac{P(X_2 \cap Y)}{P(Y)}$,
  with the two $P(X_2 \cap Y)$ struck out to cancel.
- Left, ringed: $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$, with "$X_1$" above $A$ and
  "$X_2 \cap Y$" above $B$.
- Left, beside the second bullet: $P((X_1 \cap X_2) \mid Y)$.
- Bottom: $P(X_1, X_2 \mid Y) = P(X_1 \mid Y) \cdot P(X_2 \mid Y)$.
- Under the product formula (added last, partly behind the sharing bar):
  $= P(X_1 \mid Y)\,P(X_2 \mid Y) \cdots P(X_n \mid Y)$.

The same proof was then written out again, larger, on slide 22.

### Slide 22: blank slide, the multiplication rule proved

Added by the lecturer (deck slide 34 of 78). Shown 01:45:28 to 01:50:16 and 01:51:32 to
01:52:20.

Written on the slide:

- $P(X_1 \cap X_2 \mid Y) = P(X_1 \mid X_2 \cap Y) \cdot P(X_2 \mid Y)$, underlined, with "A"
  under $X_1$ and "B" under the condition.
- Top right: $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$, with $A = X_1$ and $B = X_2 \cap Y$.
- $\text{RHS} = \frac{P(X_1 \cap X_2 \cap Y)}{P(X_2 \cap Y)} \cdot \frac{P(X_2 \cap Y)}{P(Y)}$,
  the two $P(X_2 \cap Y)$ struck out.
- Two vertical strokes (said: equal), then
  $\text{LHS} = \frac{P(X_1 \cap X_2 \cap Y)}{P(Y)}$.
- Ringed at the bottom:
  $P(X_1 \cap X_2 \mid Y) = P(X_1 \mid X_2 \cap Y)\,P(X_2 \mid Y) = P(X_1 \mid Y)\,P(X_2 \mid Y)$,
  with the $X_2$ in the first factor struck out and ticked: under conditional independence
  it drops out.
- The word "Real" at the top right, the start of slide 24's example (in the frame at
  01:52:16; the picture is from just before).

Checked: right. Both sides equal $\frac{P(X_1 \cap X_2 \cap Y)}{P(Y)}$.

### Slide 23: untitled (Question: Number of Parameters)

Shown 01:50:56 to 01:51:28. The title bar is empty.

**Question: Number of Parameters**
How many parameters are required to describe the following?

1. $P(X_1, \ldots, X_n \mid Y)$, $\qquad P(Y)$ ?

☐ **Without the conditional independence assumption:**
If all $X_i$ and Y are binary, the number of parameters required is $2(2^n - 1) + 1$.

☐ **With the conditional independence assumption:**
The number of parameters required is $2n + 1$.

(in red) [Here, the additional 1 accounts for the prior probability P(Y). ]

At the right:

- $(2^n - 1)$: For each value of Y, there are $2^n$ possible combinations of the n binary
  features. Since the probabilities must sum to 1, only $(2^n - 1)$ probabilities are
  independent.
- Outer 2: Since Y is binary, it can take two possible values (0 and 1). Therefore, we need
  2 such sets of probabilities, one for each value of Y.
- 2n: Each of the n binary features requires one independent probability for each value of
  Y. Since Y is binary, it can take two possible values (0 and 1). Therefore, we need 2 sets
  of n probabilities, giving a total of 2n parameters.

**Key takeaway:** The conditional independence assumption significantly reduces the number
of parameters required to estimate [hidden behind the sharing bar: a few words] making the
Naive Bayes classifier computationally efficient.

Written on the slide: a small red tick or "?" after "probabilities" in the "Outer 2" note.

The lecturer left this slide for the class to read and said it would be explained next time.

Checked: right. For example, with $n = 3$ binary features: $2(2^3 - 1) + 1 = 15$ without
the assumption, $2 \times 3 + 1 = 7$ with it.

### Slide 24: blank slide, the real estate example

Added by the lecturer. Shown 01:52:20 to 01:54:54, in answer to a student who asked for a
real example of conditional independence.

Written on the slide:

- "Real Estate."
- A row of features: "House No.", "Length" (with "breadth" squeezed after it), "No of"
  above "Area Sq Feet" (boxed), a struck-out "Pr", "Locn" [unclear: read as location; the
  lecturer said "location"], "Price".
- "Y" at the top right, over Price; an arrow from Price back to Area; an arrow from Area
  back to Length; a ringed "X" over Length and "Z" over Area, joined by an arc.

Said: price depends directly on the area in square feet; area is worked out from length and
breadth; so once the area is known, length adds nothing about price.

[Note for the writer: there is no arithmetic here. The student pointed out that length and
area are not independent of each other, and the lecturer agreed. The example fits
"$P(\text{Price} \mid \text{Length}, \text{Area}) = P(\text{Price} \mid \text{Area})$", the
pattern of slide 20, rather than features that are independent given the price. Read the
transcript before using it.]

### Slide 25: Naive Bayes Classifier (four steps)

Shown 01:54:54 to 02:01:08 (the lecturer stopped the teaching here and took questions), and
in the editor at 02:02:06.

**1. Bayes' Rule:** The posterior probability of a class $Y = y_k$, given the observed
features $X_1, \ldots, X_n$, is given by

$$P(Y = y_k \mid X_1, \ldots, X_n) = \frac{P(Y = y_k)\,P(X_1, \ldots, X_n \mid Y = y_k)}{\sum_j P(Y = y_j)\,P(X_1, \ldots, X_n \mid Y = y_j)}$$

**2. Assume Conditional Independence Among the Features $X_i$:**

- Under the conditional independence assumption,

$$P(X_1, \ldots, X_n \mid Y = y_k) = \prod_{i=1}^{n} P(X_i \mid Y = y_k)$$

- Therefore, Bayes' rule becomes

$$P(Y = y_k \mid X_1, \ldots, X_n) = \frac{P(Y = y_k) \prod_{i=1}^{n} P(X_i \mid Y = y_k)}{\sum_j P(Y = y_j) \prod_{i=1}^{n} P(X_i \mid Y = y_j)}$$

**3. Pick the Most Probable Class (Maximum A Posteriori - MAP):**
The predicted class is the one that maximizes the posterior probability.

$$\hat{Y} = \underset{y_k}{\operatorname{argmax}}\; P(Y = y_k) \prod_{i=1}^{n} P(X_i \mid Y = y_k)$$

**4. Classification of a New Data Point:**
A new data point is classified into class $Y = y_k$ if
$P(Y = y_k) \prod_{i=1}^{n} P(X_i \mid Y = y_k)$ is maximum among all possible classes.

(The words "$= y_k$ if" sit behind the sharing bar in the slide show; they were read from the
editor frame at 02:02:06.)

The lecturer said this slide was not taught yet and would take 20 to 30 minutes next time.

## Unsure

- Slide 02: the bottom of the left column of handwriting ("(∪...)" and a few marks under
  $\sum P(B \cap E_i)$) is too cramped to read in full.
- Slide 13: the word in quotes under "'offer'" is read as "attachment" from what was said;
  the handwriting itself is not legible.
- Slide 16: the handwriting is layered over struck-out attempts; only the final form is
  given.
- Slide 23: a few words of the key takeaway are behind the sharing bar in every frame.
- Slide 24: "Locn" is a guess at the word after the struck-out "Pr"; the second word after
  "Length" may be "breadth".
- The deck count: 71 slides when first opened, 76 after the first blank slides, 78 at the
  end. Not every added slide was seen being added (one empty title slide was added at
  00:18:02 and never shown).
- The recording has two gaps in the share: 00:15:40 to 00:17:52 (PowerPoint closed and
  reopened) and 00:27:34 to 00:28:38 (the share dropped; students said they could not see
  the screen).
