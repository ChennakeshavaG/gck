---
title: "Bayes' theorem worked: managers, a rash and a spam filter"
date: 2026-11-21
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Five word problems solved with Bayes' theorem: which manager given a bonus, flu or measles given a rash, a flagged email that is not spam, which machine made a defective bolt, and a positive test for a rare disease. Each goes from the wording to notation, then to the answer."
---

A spam filter learns from past mail how often each word turns up in spam, and how often in ham (genuine mail; see [where machine learning is used](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/)). But when a new email arrives, the question runs the other way: given the words in this email, what is the chance that it is spam? The filter knows a conditional probability in one direction and needs it in the other.

[Bayes' theorem](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/) is the tool that turns one conditional probability into the other. This post works five problems from start to finish, each with its own trap in the wording. The goal is to get comfortable reading a word problem into notation, drawing a tree, counting imagined cases, and filling in the formula.

## The theorem, briefly

Suppose events $E_1, \dots, E_n$ are [mutually exclusive](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/) (no two happen together), each with $P(E_i) > 0$, and together they cover the observed event $A$, with $P(A) > 0$. Then

$$
P(E_i \mid A) =
  \frac{P(A \mid E_i)\,P(E_i)}
       {P(A)}
$$

where $P(A)$ comes from the [law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/):

$$
P(A) = \sum_{j=1}^{n}
  P(A \mid E_j)\,P(E_j)
$$

Here $E_i$ is the one event asked about and $A$ is the event observed. $P(A \mid E_i)$ is the chance of $A$ once $E_i$ is known to have happened, a [conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/). The top of the fraction is $P(A \cap E_i)$, by the [multiplication rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/). The bottom is $P(A)$, by the law of total probability. The index $j$ runs over all $n$ events in the sum; $i$ stays on the event asked about.

(The week 3 posts on conditional probability use other letters for the same events, $A_1, \dots, A_k$ and $B$. The shape of the formula is the same.)

## Reading a word problem

The [steps for a question with "given"](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/03-conditional-probability-on-a-table-of-counts/) apply here, plus one extra check that Bayes' theorem needs:

1. **Find the condition.** The words "if" and "given" mark it. The event after "if" goes after the bar.
2. **Name each event** in words, then give it a letter.
3. **Write every given number in notation.** Problems seldom say $P(A \mid B)$ outright. "The probability of a rash for measles" is $P(R \mid M)$, the chance of a rash among children with measles.
4. **Check:** are the $E_i$ mutually exclusive, and do they together cover $A$? This is the added step.
5. **Fill in** the bottom once, then the top for each event asked about.

One test for any percentage: the group it is a share of goes after the bar. "5 percent of machine J's bolts are defective" is a share of J's bolts, so $P(\text{defective} \mid J)$.

In every problem below, a given $P(A \mid E_i)$ stands beside the asked $P(E_i \mid A)$, with different numbers each time. Besides percentages, the data can also come as a [table of counts](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/).

## Example 1: which manager, given a bonus

Three candidates, X, Y and Z, compete for the position of manager. Their chances of being appointed are $\frac{4}{9}$, $\frac{2}{9}$ and $\frac{1}{3}$. If X becomes manager a bonus scheme is introduced with probability $\frac{3}{10}$; if Y, $\frac{1}{2}$; if Z, $\frac{4}{5}$.

(i) What is the chance that the bonus scheme is introduced?

(ii) The bonus scheme has been introduced. What is the chance that X was appointed?

Before working it out: if you learn that a bonus has been introduced, who do you think is the most likely manager?

| Words | Notation |
| --- | --- |
| X becomes manager | $E_1$ |
| Y becomes manager | $E_2$ |
| Z becomes manager | $E_3$ |
| bonus introduced | $A$ |
| X appointed, chance 4/9 | $P(E_1) = \frac49$ |
| bonus "if X becomes manager" | $P(A \mid E_1) = \frac{3}{10}$ |
| bonus introduced, X? | $P(E_1 \mid A)$ |

The remaining numbers: $P(E_2) = \frac{2}{9}$, $P(E_3) = \frac{1}{3}$, $P(A \mid E_2) = \frac{1}{2}$, $P(A \mid E_3) = \frac{4}{5}$.

**Mutually exclusive?** Only one person is appointed, so no two of $E_1, E_2, E_3$ happen together. The bonus sentence plays no part in that check; a rule such as "a bonus whoever is appointed" would change only the numbers $P(A \mid E_i)$.

**Cover $A$?** The probabilities add up: $\frac{4}{9} + \frac{2}{9} + \frac{1}{3} = 1$, so one of the three is always appointed, and every case is covered.

```figure
managers
Probability tree for the three managers. Multiply along a path to get its probability. The three bonus paths are set end to end in a bar of 23/45.
```

The tree shows that you multiply along each path. For example, X and a bonus gives $\frac{4}{9} \times \frac{3}{10} = \frac{6}{45}$. The three bonus paths (the filled squares) are set end to end in a bar whose total length is $\frac{23}{45}$. X's path takes 6 of those 23 parts. As a check: the branches from any one point add to 1 (for instance $\frac{3}{10} + \frac{7}{10}$), and all six paths add to $\frac{45}{45}$.

### Part (i)

A bonus can come along three paths, one per manager. The paths are mutually exclusive, so their probabilities add. Each path is a product, by the multiplication rule. Together they give $P(A)$ by the law of total probability, in the same way as the [three kinds of fuel at the gas station](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/).

$$
\begin{aligned}
P(A) &= P(E_1 \cap A) \\
&\quad + P(E_2 \cap A) \\
&\quad + P(E_3 \cap A) \\
&= \tfrac49 \cdot \tfrac{3}{10}
  + \tfrac29 \cdot \tfrac12 \\
&\quad + \tfrac13 \cdot \tfrac45 \\
&= \tfrac{6}{45} + \tfrac{5}{45}
  + \tfrac{12}{45} \\
&= \tfrac{23}{45} \approx 0.511
\end{aligned}
$$

Part (i) asks for the bottom of Bayes' theorem on its own.

### Part (ii)

The given numbers run from manager to bonus. The question runs from bonus back to manager.

An easy misreading: "the chance of a bonus if X becomes manager." That would be $P(A \mid E_1) = \frac{3}{10}$, which is already given. What is asked is $P(E_1 \mid A)$, where the bonus is the condition.

$$
\begin{aligned}
P(E_1 \mid A)
  &= \frac{P(A \mid E_1)\,P(E_1)}
          {P(A)} \\
&= \frac{6/45}{23/45} \\
&= \frac{6}{23} \approx 0.261
\end{aligned}
$$

The bottom can be written as $P(A)$ or expanded as the sum of three products: they give the same number. Writing $P(A)$ says what it is; the sum says how to compute it.

The same bottom serves for every manager; only the top changes. For Y the top is $\frac{5}{45}$, giving $P(E_2 \mid A) = \frac{5}{23} \approx 0.217$. For Z the top is $\frac{12}{45}$, giving $P(E_3 \mid A) = \frac{12}{23} \approx 0.522$.

Check: $\frac{6 + 5 + 12}{23} = 1$, because one of the three was appointed.

The most likely manager after a bonus is Z, even though X was the most likely to be appointed. Z brings a bonus four times in five. To pick the most probable cause, compare only the tops (6, 5, 12), because the bottom is the same for all three.

### The same problem by counting

Imagine 90 appointments at the same chances. X is appointed 40 times; of those, $\frac{3}{10}$ bring a bonus, so 12. Y is appointed 20 times, bonus in 10 of them. Z is appointed 30 times, bonus in 24. In all, $12 + 10 + 24 = 46$ appointments come with a bonus.

```figure
appoint
Ninety imagined appointments as squares, ten to a row. Filled squares brought a bonus: 12 under X, 10 under Y, 24 under Z, 46 in all. X accounts for 12 of the 46.
```

$\frac{12}{46} = \frac{6}{23}$. Counting only the filled squares is exactly what a condition does: it shrinks the [sample space](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/) to the cases where the bonus was introduced, the reduced sample space.

## Example 2: flu or measles, given a rash

Among children who fall sick in a neighbourhood, 90 percent have flu and 10 percent have measles; no other disease occurs. A rash appears with probability 0.95 for measles, but only 0.08 for flu. A child develops a rash. What is the chance this child has flu?

Before computing: is the answer near 0.9, near 0.5, or near 0.1?

Let $F$ be flu, $M$ measles, and $R$ a rash. Then $P(F) = 0.9$, $P(M) = 0.1$, $P(R \mid F) = 0.08$, and $P(R \mid M) = 0.95$. The question asks for $P(F \mid R)$.

Watch the wording. "Probability of a rash for flu" means the chance of a rash among children with flu: the illness is the condition, so $P(R \mid F)$. "If a child develops a rash" puts $R$ after the bar.

The sample space is the sick children. $F$ and $M$ are mutually exclusive because each child is counted under one illness. No other disease means $F$ and $M$ cover every sick child, and therefore cover $R$.

```figure
rash
Probability tree for a sick child. The two rash paths, 0.072 through flu and 0.095 through measles, are close in size even though flu is nine times as common. Flu's share of the bar is about 0.431.
```

$$
\begin{aligned}
P(R) &= P(R \mid F)\,P(F) \\
&\quad + P(R \mid M)\,P(M) \\
&= 0.08 \times 0.9 \\
&\quad + 0.95 \times 0.1 \\
&= 0.072 + 0.095 \\
&= 0.167
\end{aligned}
$$

$$
\begin{aligned}
P(F \mid R)
  &= \frac{P(R \mid F)\,P(F)}
          {P(R)} \\
&= \frac{0.072}{0.167}
  \approx 0.431
\end{aligned}
$$

The number 0.167 is the chance that a sick child shows a rash. If that were the question, it would be the answer; here it is the denominator the top is divided by.

Why so far below 0.9? A rash is about twelve times as likely with measles as with flu (0.95 against 0.08). Why not near 0? Because there are so many flu children that their small rash rate still produces 0.072, close to the 0.095 from measles.

Imagine 1,000 sick children. Of the 900 with flu, 8 percent (72) have a rash. Of the 100 with measles, 95 have a rash. That is 167 children with a rash in all.

```figure
children
One thousand imagined sick children. The bottom two rows of the flu block and nearly all of the measles block are filled: 167 children with a rash. Of those, 72 have flu.
```

$\frac{72}{167} \approx 0.431$, the same answer.

## Example 3: a spam filter

Half of all emails are spam. A filter claims to detect 99 percent of spam emails. Its false positive rate (the chance that an email that is not spam is flagged as spam; see [false positive](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/)) is 5 percent. An email is flagged. What is the chance it is not spam?

Take a guess before reading on.

Let $A$ be "flagged as spam," $B$ be "is spam," and $B^c$ be "is not spam," the [complement](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/) of $B$ (every outcome not in $B$). Note that $A$ and $B$ are different things: $A$ is what the filter says, $B$ is what the email is. A flagged email may be genuine, and a spam email may get through.

Not spam is called ham. A false positive is a genuine email flagged as spam.

| Words | Notation |
| --- | --- |
| half are spam | $P(B) = P(B^c) = 0.5$ |
| detects 99% of spam | $P(A \mid B) = 0.99$ |
| not spam but flagged | $P(A \mid B^c) = 0.05$ |
| flagged, not spam? | $P(B^c \mid A)$ |

An email is spam or not, with no third kind, so $P(B) + P(B^c) = 1$.

A worry: are the two given numbers the wrong way round? Is 99 percent the chance that a flagged email is spam? No. "99 percent of spam emails are caught" is a share of the spam emails, so spam is the condition: $P(A \mid B)$.

$P(A \mid B)$, the share of spam emails the filter catches, is its **detection rate**, called [recall](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/) in machine learning.

```figure
spam
Probability tree for an email. The flagged path through spam is 0.495, and through not spam a thin 0.025.
```

$$
\begin{aligned}
P(A) &= P(A \mid B)\,P(B) \\
&\quad + P(A \mid B^c)\,P(B^c) \\
&= 0.99 \times 0.5 \\
&\quad + 0.05 \times 0.5 \\
&= 0.495 + 0.025 \\
&= 0.52
\end{aligned}
$$

$$
\begin{aligned}
P(B^c \mid A)
  &= \frac{P(A \mid B^c)\,P(B^c)}
          {P(A)} \\
&= \frac{0.025}{0.52}
  = \frac{5}{104} \\
&\approx 0.048
\end{aligned}
$$

Only because $P(B) = P(B^c)$ does the 0.5 cancel, giving $\frac{0.05}{0.05 + 0.99} = \frac{5}{104}$. About 1 flagged email in 21 is genuine.

Imagine 1,000 emails. Of the 500 spam, the filter flags 495. Of the 500 not spam, it flags 25, a thin strip.

```figure
emails
One thousand imagined emails. Of the 520 flagged, 25 are not spam: a share of 25 over 520, which is 5/104.
```

$\frac{25}{520} = \frac{5}{104}$.

The rest of the flagged emails, the spam among them, give the filter's [precision](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/). That question is left for "Test yourself" below.

Detection rate and precision are one conditional probability and its reverse, the same kind of pair that appeared in the [noisy binary channel](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/08-the-binary-channel/).

## Example 4: which machine made the defective bolt

A factory's bolts come from three machines. Machine J makes 25 percent, K makes 35 percent, and L makes 40 percent. Of J's bolts 5 percent are defective, of K's 4 percent, of L's 2 percent. A bolt is picked at random.

(i) What percentage of all bolts is defective?

(ii) The bolt is defective. What is the chance that J made it?

(iii) What is the chance that J did not make this defective bolt?

(iv) Which machine most likely made it?

The traps: "not made by" in part (iii), and percentages of two kinds. 25 percent is a share of all bolts, so $P(J)$. 5 percent is a share of J's bolts, so $P(D \mid J)$.

Let $J$, $K$, $L$ stand for "made by that machine" and $D$ for "defective." Each bolt comes from one machine, so the events are mutually exclusive. The shares add to 100 percent, so all bolts are covered.

| Machine | Share times rate | Given $D$ |
| --- | --- | --- |
| J | 0.0125 | $\frac{25}{69}$, 0.362 |
| K | 0.0140 | $\frac{28}{69}$, 0.406 |
| L | 0.0080 | $\frac{16}{69}$, 0.232 |

$$
\begin{aligned}
P(D) &= 0.25 \times 0.05 \\
&\quad + 0.35 \times 0.04 \\
&\quad + 0.40 \times 0.02 \\
&= 0.0125 + 0.0140 \\
&\quad + 0.0080 \\
&= 0.0345
\end{aligned}
$$

**(i)** 3.45 percent. This lies between the smallest rate (2) and the largest (5), as a weighted average must.

**(ii)** $P(J \mid D) = \frac{0.0125}{0.0345} = \frac{25}{69} \approx 0.362$.

**(iii)** "Not J" given $D$: $1 - P(J \mid D) = \frac{44}{69} \approx 0.638$. The condition $D$ stays the same on both sides: $P(J^c \mid D) = 1 - P(J \mid D)$. The same number comes from adding K and L, $\frac{28 + 16}{69}$, which is allowed because the machines are mutually exclusive.

A common slip: writing $1 - P(D \mid J) = 0.95$. That is the share of J's bolts that are good, a different question.

**(iv)** K, because it has the largest product (0.0140). It is neither the machine with the worst defect rate (J) nor the one with the largest share of output (L).

By counting: imagine 2,000 bolts. J makes 500, of which 25 are defective. K makes 700, with 28 defective. L makes 800, with 16 defective. That is 69 defective bolts in all, and 25 of them are J's: $\frac{25}{69}$ again.

**What if one share changes?** Suppose J makes 45 percent, K still 35, and L now 20, with the same defect rates. The products become 0.0225, 0.0140, 0.0040, with a new total of 0.0405. Then $P(J \mid D) = \frac{0.0225}{0.0405} = \frac{5}{9} \approx 0.556$. The bottom must be worked out again: every term is in it.

## Example 5: a positive test for a rare disease

A disease affects 0.5 percent of people (1 in 200). A test has **sensitivity** 90 percent and **specificity** 96 percent. One person picked at random from everyone tests positive. What is the chance this person is ill?

Before computing: is it near 0.9, near 0.5, or near 0.1?

Sensitivity is the chance of a positive test for someone who is ill: $P(+ \mid D)$. It is the same idea as the detection rate, and [another name for recall](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/). Specificity is the chance of a negative test for someone who is well: $P(- \mid D^c)$.

Let $D$ be ill, $D^c$ well, $+$ positive, and $-$ negative. Then $P(D) = 0.005$, $P(D^c) = 0.995$, $P(+ \mid D) = 0.90$, and $P(- \mid D^c) = 0.96$. The question asks for $P(D \mid +)$.

The number that is not given directly is the false positive rate, $P(+ \mid D^c)$. A well person tests positive or negative, so these two add to 1: $P(+ \mid D^c) = 1 - 0.96 = 0.04$.

A trap: $1 - 0.90 = 0.10$ is $P(- \mid D)$, the fraction of ill people the test misses. That does not belong in this sum. The "one minus" applies inside one group: the event after the bar stays the same. Using it by mistake gives about 0.043 instead of the correct answer.

```figure
test
Ten thousand people. The 50 who are ill are a thin sliver. Below: one square per positive, 45 ill and 398 well. Of the 443 positives, 45 are ill.
```

Imagine 10,000 people. Of the 50 who are ill, 90 percent test positive, so 45. Of the 9,950 who are well, 4 percent test positive, so 398. That is 443 positives, and $\frac{45}{443} \approx 0.102$. The formula gives the same:

$$
\begin{aligned}
P(+) &= 0.90 \times 0.005 \\
&\quad + 0.04 \times 0.995 \\
&= 0.0045 + 0.0398 \\
&= 0.0443
\end{aligned}
$$

$$
P(D \mid +) =
  \frac{0.0045}{0.0443}
  \approx 0.102
$$

About 1 positive result in 10 belongs to someone who is ill, even though the test catches 90 percent of ill people. There are so many well people that their 4 percent false positive rate produces nearly nine times the 45 true positives.

It is still a large move: from 0.005 before the test to 0.102 after, about twenty times as large.

What about a negative result? Of the 10,000 people, 5 ill ones are missed and 9,552 well ones correctly test negative. So $P(D \mid -) = \frac{5}{9557} \approx 0.0005$.

Now run the same test on a group where 10 percent are ill, such as people with symptoms (assuming the same sensitivity and specificity there): $\frac{0.09}{0.09 + 0.036} = \frac{5}{7} \approx 0.714$. Same test, another starting share, another answer.

### The same shape with a tiny starting share: a fingerprint

A partial print is found at a crime scene. The chance that a random innocent person matches the print is 1 in 100,000. The culprit surely matches. The culprit is one of 400,000 residents; before the match, each is equally likely. One resident is found to match. On the match alone, what is the chance this resident is the culprit?

Let $G$ be "culprit" and $M$ be "match." From "one of 400,000," $P(G) = \frac{1}{400{,}000}$. The culprit surely matches: $P(M \mid G) = 1$. A random innocent person matches with probability $P(M \mid G^c) = \frac{1}{100{,}000}$.

By counting: 1 culprit who matches. Of the 399,999 others, about 4 match by chance. So about 1 in 5: $P(G \mid M) \approx \frac{1}{1 + 4} = 0.2$.

The trap: "1 in 100,000" is $P(M \mid G^c)$, the chance of a match given innocence. It is not the chance of innocence given a match, which is about 0.8.

## The five problems side by side

Every problem has the same parts: mutually exclusive events with chances $P(E_i)$, an observed event with a chance under each, the total $P(A)$, and one $P(E_i \mid A)$ asked.

The table below shows how the chance of the asked event changes once the evidence arrives.

| Asked | Before | After |
| --- | --- | --- |
| X, given bonus | 0.444 | 0.261 |
| flu, given rash | 0.9 | 0.431 |
| not spam, flagged | 0.5 | 0.048 |
| J, given defective | 0.25 | 0.362 |
| ill, given positive | 0.005 | 0.102 |

```figure
shift
Three pairs of bars for the first three problems: before the evidence on top, after on the bottom. The asked part shrinks in all three. In the bolt and test problems the asked part grows instead.
```

When the asked part grows, the observed event is more likely under $E_i$ than overall: $P(A \mid E_i) > P(A)$. When it shrinks, the observed event is less likely: $P(A \mid E_i) < P(A)$. This follows from dividing both sides of the theorem by $P(E_i)$:

$$
\frac{P(E_i \mid A)}{P(E_i)} = \frac{P(A \mid E_i)}{P(A)}
$$

For X, $0.3 < 0.511$, so the share falls. For machine J, $0.05 > 0.0345$, so it rises.

Two things decide each answer: how common each $E_i$ is to begin with ($P(E_i)$), and how likely the observed event is under each ($P(A \mid E_i)$). The first can matter as much as the second. A rash points hard at measles, but flu is so common that it still keeps 43 percent.

What if spam were only 1 percent of email, with the same filter? In 10,000 emails, 99 of the 100 spam are flagged, but 495 of the 9,900 genuine emails are also flagged. Five of every six flagged emails are genuine.

The starting share is called the [prior](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/); its post has a demo that lets you move it. A small starting share for one class is [class imbalance](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/), seen from the side of the data.

<details class="answers">
<summary>Deeper: why only the ratios matter</summary>

Only the ratios of the products matter. Multiply every $P(E_i)$ by the same positive number and it cancels out: the values of $P(E_i \mid A)$ stay the same. This is why the 0.5 cancelled in the spam filter. So counts, percentages, or shares can go in the place of $P(E_i)$ as long as all are on the same scale. Computing $P(A)$ itself does need true probabilities.

</details>

## Symbols

| Symbol | How to say it, what it means |
| --- | --- |
| $E_i$ | "E i," one of the possible causes, the one asked about |
| $A$ | "A," the event observed (in the spam filter, "flagged") |
| $P(E_i)$ | "probability of E i," its chance before anything is observed |
| $P(A \mid E_i)$ | "probability of A given E i," chance of what was observed when that cause holds |
| $P(E_i \mid A)$ | "probability of E i given A," chance of that cause once $A$ is seen |
| $B^c$ | "B complement," $B$ does not happen |
| $A \cap E_i$ | "A and E i," both happen |
| $\sum_{j=1}^{n}$ | "sum over j from 1 to n" |
| $+$, $-$ | "positive," "negative," the two test results |

## What to remember

- Name the events. Write every given number in notation. After the bar: the event after "if" or "given," and the group a percentage is a share of.
- Check: the $E_i$ must be mutually exclusive and together cover $A$.
- Bottom: $P(A)$, in a tree the sum of the paths ending in $A$. Same for every $E_i$.
- Top: for $P(E_i \mid A)$ it is $P(A \mid E_i)\,P(E_i)$.
- A given $P(A \mid E_1)$ such as $\frac{3}{10}$ is not the answer to $P(E_1 \mid A)$.
- Answers over all the $E_i$ add to 1, so "not from $E_i$" is $1 - P(E_i \mid A)$.
- Most probable cause: the largest top.
- For a test, the false positive rate is $1 -$ specificity, not $1 -$ sensitivity.
- Counts of imagined cases give whole numbers you can check.
- How common each $E_i$ is to begin with can matter as much as the evidence.

## Test yourself

1. Example 1, but the bonus scheme was not introduced. What is the chance that X was appointed?

2. Example 2: (a) What is the chance that a child with a rash has measles? (b) What is the chance that a child with no rash has flu?

3. Example 3: What is the chance that a flagged email really is spam? What is the name of this number for a classifier, and what is the name of the 0.99?

4. Find the error: "The filter catches 99 percent of spam, so a flagged email is spam with probability 0.99." Then compute the chance a flagged email is spam if 10 percent of email were spam, with the same filter.

5. The [gas station](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/): 40 percent of customers buy regular, 35 percent plus, 25 percent premium. Of these, 30, 60, and 50 percent fill the tank. A customer filled the tank. What is the chance they bought regular? The chance they did not?

6. Draw the tree for example 2 from memory, with a number on every branch and at the end of every path. Mark the rash paths. Check that the four paths add to 1.

> **Answers.**
>
> 1. If X is manager, the bonus is not introduced with probability $P(A^c \mid E_1) = \frac{7}{10}$. $P(A^c) = 1 - \frac{23}{45} = \frac{22}{45}$. Top: $\frac{4}{9} \times \frac{7}{10} = \frac{14}{45}$. Answer: $\frac{14}{22} = \frac{7}{11} \approx 0.636$. In the 90 appointments: 44 without a bonus, 28 of them under X.
>
> 2. (a) $\frac{0.095}{0.167} \approx 0.569$, also $1 - 0.431$. (b) No-rash paths: 0.828 and 0.005. $P(R^c) = 0.833$. $\frac{0.828}{0.833} \approx 0.994$.
>
> 3. $\frac{0.495}{0.52} = \frac{99}{104} \approx 0.952$, also $1 - \frac{5}{104}$. This is the [precision](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/). The 0.99, $P(A \mid B)$, is the detection rate, or [recall](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/).
>
> 4. 0.99 is $P(A \mid B)$, a share of spam. The sentence uses it as $P(B \mid A)$, a share of flagged emails. With 10 percent spam: flagged paths $0.99 \times 0.1 = 0.099$ and $0.05 \times 0.9 = 0.045$. $P(A) = 0.144$. $\frac{0.099}{0.144} = 0.6875$. In 1,000 emails: 99 spam and 45 genuine flagged.
>
> 5. Products: $0.12 + 0.21 + 0.125 = 0.455$. Regular: $\frac{0.12}{0.455} \approx 0.264$. Not regular: $1 - 0.264 = 0.736$.
>
> 6. First branches: flu 0.9, measles 0.1. Under flu: rash 0.08, no rash 0.92. Under measles: rash 0.95, no rash 0.05. Paths: 0.072, 0.828 (adding to 0.9), 0.095, 0.005 (adding to 0.1). Rash paths: 0.072 and 0.095.

## More problems

1. Two groups compete for the seats on a company's board. The first wins with probability 0.6, the second with probability 0.4. A new product is introduced with probability 0.8 if the first wins, 0.3 if the second. What is the chance that the product is introduced?

2. A fire in a tall building has one of two causes: a short circuit (probability 0.8) or a gas cylinder explosion (probability 0.2). The chance of a fire is 0.30 given a short circuit and 0.95 given an explosion. What is the most probable cause of the fire, and why? (Take the two as mutually exclusive, with no other cause.)

3. An academician, a businessman, or a politician becomes vice chancellor with chances 0.5, 0.3, and 0.2. Research is promoted with probability 0.8, 0.6, and 0.4 under each. Research has been promoted. What is the chance that the academician was appointed?

4. Four technicians handle 20, 60, 15, and 5 percent of breakdowns. Their repairs are incomplete 1 time in 20, 1 in 10, 1 in 10, and 1 in 20. A repair was incomplete. What is the chance that the first technician did it?

5. 70 percent of light aircraft that disappear in flight are later discovered. Of the discovered, 60 percent have an emergency locator. Of those not discovered, 90 percent do not have one. An aircraft has disappeared. (a) It has a locator: what is the chance it will not be discovered? (b) It has no locator: what is the chance it will be discovered?

6. Firms V and W may bid for a road job. V has bid. W bids with probability $\frac{3}{4}$. V gets the job with probability $\frac{3}{4}$ if W does not bid, and $\frac{1}{3}$ if W does. (a) What is the chance V gets the job? (b) V got it: what is the chance W did not bid?

7. Run the test from example 5 on a group where 2 percent are ill. What is the chance that a person with a positive test is ill?

> **Answers.**
>
> 1. Total probability only: $0.6 \times 0.8 = 0.48$ and $0.4 \times 0.3 = 0.12$, which add to 0.60.
>
> 2. Products: $0.8 \times 0.30 = 0.24$ and $0.2 \times 0.95 = 0.19$. Total: 0.43. Short circuit: $\frac{24}{43} \approx 0.558$. Explosion: $\frac{19}{43} \approx 0.442$. Most probable cause: short circuit, although an explosion is much more likely to start a fire, because a short circuit is four times as common.
>
> 3. Products: $0.40 + 0.18 + 0.08 = 0.66$. Academician: $\frac{0.40}{0.66} = \frac{20}{33} \approx 0.606$.
>
> 4. Products: 0.01, 0.06, 0.015 and 0.0025, which add to 0.0875. First technician: $\frac{0.01}{0.0875} = \frac{4}{35} \approx 0.114$. Above the 5 percent error rate, below the 20 percent share.
>
> 5. Not discovered and with a locator: $0.3 \times 0.1 = 0.03$ (because 90 percent of the not-discovered have no locator). The chance of a locator is $0.42 + 0.03 = 0.45$. (a) $\frac{0.03}{0.45} = \frac{1}{15} \approx 0.067$. (b) The chance of no locator is $0.28 + 0.27 = 0.55$, so $\frac{0.28}{0.55} = \frac{28}{55} \approx 0.509$.
>
> 6. $P(\text{W does not bid}) = \frac{1}{4}$. (a) $\frac{1}{4} \cdot \frac{3}{4} = \frac{3}{16}$ and $\frac{3}{4} \cdot \frac{1}{3} = \frac{4}{16}$, which add to $\frac{7}{16}$. (b) $\frac{3/16}{7/16} = \frac{3}{7} \approx 0.429$.
>
> 7. $0.9 \times 0.02 = 0.018$, $0.04 \times 0.98 = 0.0392$, total $0.0572$. $\frac{0.018}{0.0572} \approx 0.315$.

## Figures

```html figure=managers
<svg viewBox="0 0 300 250" role="img" aria-label="A probability tree. First branches: X becomes manager 4/9, Y 2/9, Z 1/3. Second branches: bonus or no bonus, with 3/10 and 7/10 under X, 1/2 and 1/2 under Y, 4/5 and 1/5 under Z. The six paths have probabilities 6/45, 14/45, 5/45, 5/45, 12/45 and 3/45, adding to 1. The three bonus paths, 6/45, 5/45 and 12/45, are set end to end in a bar of 23/45; X takes 6/23 of it, Y 5/23 and Z 12/23.">
  <style>.managers-on { fill: var(--muted); } .managers-acc { fill: var(--accent); } .managers-off { fill: none; stroke: var(--muted); } .managers-seg { fill: none; stroke: var(--muted); } .managers-hi { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); stroke-width: 1.5; } .managers-at { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">manager</text>
  <text class="fig-note" x="92" y="14">bonus?</text>
  <text class="fig-note" x="238" y="14">path</text>
  <path class="fig-line" d="M8 51 V155"/>
  <path class="fig-line" d="M8 51 H74"/>
  <text class="fig-note" x="41" y="47" text-anchor="middle">4/9</text>
  <text class="fig-text" x="78" y="55">X</text>
  <path class="fig-line" d="M87.6 51 H92 M92 40 V62"/>
  <path class="fig-line" d="M92 40 H162"/>
  <text class="fig-note" x="127" y="36" text-anchor="middle">3/10</text>
  <text class="fig-text" x="166" y="44">bonus</text>
  <rect class="managers-acc" x="226" y="36.5" width="7" height="7"/>
  <text class="fig-text" x="238" y="44">6/45</text>
  <path class="fig-line" d="M92 62 H162"/>
  <text class="fig-note" x="127" y="58" text-anchor="middle">7/10</text>
  <text class="fig-note" x="166" y="66">no bonus</text>
  <rect class="managers-off" x="226.5" y="59" width="6" height="6"/>
  <text class="fig-note" x="238" y="66">14/45</text>
  <path class="fig-line" d="M8 103 H74"/>
  <text class="fig-note" x="41" y="99" text-anchor="middle">2/9</text>
  <text class="fig-text" x="78" y="107">Y</text>
  <path class="fig-line" d="M87.6 103 H92 M92 92 V114"/>
  <path class="fig-line" d="M92 92 H162"/>
  <text class="fig-note" x="127" y="88" text-anchor="middle">1/2</text>
  <text class="fig-text" x="166" y="96">bonus</text>
  <rect class="managers-on" x="226" y="88.5" width="7" height="7"/>
  <text class="fig-text" x="238" y="96">5/45</text>
  <path class="fig-line" d="M92 114 H162"/>
  <text class="fig-note" x="127" y="110" text-anchor="middle">1/2</text>
  <text class="fig-note" x="166" y="118">no bonus</text>
  <rect class="managers-off" x="226.5" y="111" width="6" height="6"/>
  <text class="fig-note" x="238" y="118">5/45</text>
  <path class="fig-line" d="M8 155 H74"/>
  <text class="fig-note" x="41" y="151" text-anchor="middle">1/3</text>
  <text class="fig-text" x="78" y="159">Z</text>
  <path class="fig-line" d="M87.6 155 H92 M92 144 V166"/>
  <path class="fig-line" d="M92 144 H162"/>
  <text class="fig-note" x="127" y="140" text-anchor="middle">4/5</text>
  <text class="fig-text" x="166" y="148">bonus</text>
  <rect class="managers-on" x="226" y="140.5" width="7" height="7"/>
  <text class="fig-text" x="238" y="148">12/45</text>
  <path class="fig-line" d="M92 166 H162"/>
  <text class="fig-note" x="127" y="162" text-anchor="middle">1/5</text>
  <text class="fig-note" x="166" y="170">no bonus</text>
  <rect class="managers-off" x="226.5" y="163" width="6" height="6"/>
  <text class="fig-note" x="238" y="170">3/45</text>
  <text class="fig-note" x="8" y="196">bonus paths: 23/45 in all</text>
  <rect class="managers-hi" x="8" y="204" width="74.1" height="22"/>
  <text class="fig-text" x="45" y="219" text-anchor="middle">X 6/45</text>
  <text class="fig-text" x="45" y="240" text-anchor="middle">6/23</text>
  <rect class="managers-seg" x="82.1" y="204" width="61.7" height="22"/>
  <text class="fig-note" x="113" y="219" text-anchor="middle">Y 5/45</text>
  <text class="fig-note" x="113" y="240" text-anchor="middle">5/23</text>
  <rect class="managers-seg" x="143.8" y="204" width="148.2" height="22"/>
  <text class="fig-note" x="217.9" y="219" text-anchor="middle">Z 12/45</text>
  <text class="fig-note" x="217.9" y="240" text-anchor="middle">12/23</text>
</svg>
```

```html figure=appoint
<svg viewBox="0 0 300 204" role="img" aria-label="90 imagined appointments drawn as squares, ten to a row: 40 under X, 20 under Y, 30 under Z. Filled squares are appointments with a bonus: 12 under X, 10 under Y, 24 under Z, 46 in all. Of the 46 with a bonus, 12 are under X, so the share is 12/46 = 6/23.">
  <style>.appoint-on { fill: var(--muted); } .appoint-acc { fill: var(--accent); } .appoint-off { fill: none; stroke: var(--muted); } .appoint-seg { fill: none; stroke: var(--muted); } .appoint-hi { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); stroke-width: 1.5; } .appoint-at { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="21">X: 40</text>
  <text class="fig-text" x="197" y="21">12 bonus</text>
  <g data-count="40">
  <rect data-item class="appoint-acc" x="52" y="12" width="11" height="11"/>
  <rect data-item class="appoint-acc" x="66" y="12" width="11" height="11"/>
  <rect data-item class="appoint-acc" x="80" y="12" width="11" height="11"/>
  <rect data-item class="appoint-acc" x="94" y="12" width="11" height="11"/>
  <rect data-item class="appoint-acc" x="108" y="12" width="11" height="11"/>
  <rect data-item class="appoint-acc" x="122" y="12" width="11" height="11"/>
  <rect data-item class="appoint-acc" x="136" y="12" width="11" height="11"/>
  <rect data-item class="appoint-acc" x="150" y="12" width="11" height="11"/>
  <rect data-item class="appoint-acc" x="164" y="12" width="11" height="11"/>
  <rect data-item class="appoint-acc" x="178" y="12" width="11" height="11"/>
  <rect data-item class="appoint-acc" x="52" y="26" width="11" height="11"/>
  <rect data-item class="appoint-acc" x="66" y="26" width="11" height="11"/>
  <rect data-item class="appoint-off" x="80.5" y="26.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="94.5" y="26.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="108.5" y="26.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="122.5" y="26.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="136.5" y="26.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="150.5" y="26.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="164.5" y="26.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="178.5" y="26.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="52.5" y="40.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="66.5" y="40.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="80.5" y="40.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="94.5" y="40.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="108.5" y="40.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="122.5" y="40.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="136.5" y="40.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="150.5" y="40.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="164.5" y="40.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="178.5" y="40.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="52.5" y="54.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="66.5" y="54.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="80.5" y="54.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="94.5" y="54.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="108.5" y="54.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="122.5" y="54.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="136.5" y="54.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="150.5" y="54.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="164.5" y="54.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="178.5" y="54.5" width="10" height="10"/>
  </g>
  <text class="fig-text" x="8" y="85">Y: 20</text>
  <text class="fig-note" x="197" y="85">10 bonus</text>
  <g data-count="20">
  <rect data-item class="appoint-on" x="52" y="76" width="11" height="11"/>
  <rect data-item class="appoint-on" x="66" y="76" width="11" height="11"/>
  <rect data-item class="appoint-on" x="80" y="76" width="11" height="11"/>
  <rect data-item class="appoint-on" x="94" y="76" width="11" height="11"/>
  <rect data-item class="appoint-on" x="108" y="76" width="11" height="11"/>
  <rect data-item class="appoint-on" x="122" y="76" width="11" height="11"/>
  <rect data-item class="appoint-on" x="136" y="76" width="11" height="11"/>
  <rect data-item class="appoint-on" x="150" y="76" width="11" height="11"/>
  <rect data-item class="appoint-on" x="164" y="76" width="11" height="11"/>
  <rect data-item class="appoint-on" x="178" y="76" width="11" height="11"/>
  <rect data-item class="appoint-off" x="52.5" y="90.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="66.5" y="90.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="80.5" y="90.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="94.5" y="90.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="108.5" y="90.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="122.5" y="90.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="136.5" y="90.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="150.5" y="90.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="164.5" y="90.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="178.5" y="90.5" width="10" height="10"/>
  </g>
  <text class="fig-text" x="8" y="121">Z: 30</text>
  <text class="fig-note" x="197" y="121">24 bonus</text>
  <g data-count="30">
  <rect data-item class="appoint-on" x="52" y="112" width="11" height="11"/>
  <rect data-item class="appoint-on" x="66" y="112" width="11" height="11"/>
  <rect data-item class="appoint-on" x="80" y="112" width="11" height="11"/>
  <rect data-item class="appoint-on" x="94" y="112" width="11" height="11"/>
  <rect data-item class="appoint-on" x="108" y="112" width="11" height="11"/>
  <rect data-item class="appoint-on" x="122" y="112" width="11" height="11"/>
  <rect data-item class="appoint-on" x="136" y="112" width="11" height="11"/>
  <rect data-item class="appoint-on" x="150" y="112" width="11" height="11"/>
  <rect data-item class="appoint-on" x="164" y="112" width="11" height="11"/>
  <rect data-item class="appoint-on" x="178" y="112" width="11" height="11"/>
  <rect data-item class="appoint-on" x="52" y="126" width="11" height="11"/>
  <rect data-item class="appoint-on" x="66" y="126" width="11" height="11"/>
  <rect data-item class="appoint-on" x="80" y="126" width="11" height="11"/>
  <rect data-item class="appoint-on" x="94" y="126" width="11" height="11"/>
  <rect data-item class="appoint-on" x="108" y="126" width="11" height="11"/>
  <rect data-item class="appoint-on" x="122" y="126" width="11" height="11"/>
  <rect data-item class="appoint-on" x="136" y="126" width="11" height="11"/>
  <rect data-item class="appoint-on" x="150" y="126" width="11" height="11"/>
  <rect data-item class="appoint-on" x="164" y="126" width="11" height="11"/>
  <rect data-item class="appoint-on" x="178" y="126" width="11" height="11"/>
  <rect data-item class="appoint-on" x="52" y="140" width="11" height="11"/>
  <rect data-item class="appoint-on" x="66" y="140" width="11" height="11"/>
  <rect data-item class="appoint-on" x="80" y="140" width="11" height="11"/>
  <rect data-item class="appoint-on" x="94" y="140" width="11" height="11"/>
  <rect data-item class="appoint-off" x="108.5" y="140.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="122.5" y="140.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="136.5" y="140.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="150.5" y="140.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="164.5" y="140.5" width="10" height="10"/>
  <rect data-item class="appoint-off" x="178.5" y="140.5" width="10" height="10"/>
  </g>
  <text class="fig-note" x="8" y="176">bonus in all: 12 + 10 + 24 = 46</text>
  <text class="fig-text" x="8" y="194">under X: 12 of 46 = 6/23</text>
</svg>
```

```html figure=rash
<svg viewBox="0 0 300 198" role="img" aria-label="A probability tree for a sick child. First branches: flu 0.9, measles 0.1. Second branches: rash or no rash, with 0.08 and 0.92 under flu, 0.95 and 0.05 under measles. The four paths have probabilities 0.072, 0.828, 0.095 and 0.005, adding to 1. The two rash paths, 0.072 and 0.095, are set end to end in a bar of 0.167; flu takes 0.072 over 0.167, about 0.431, of it.">
  <style>.rash-on { fill: var(--muted); } .rash-acc { fill: var(--accent); } .rash-off { fill: none; stroke: var(--muted); } .rash-seg { fill: none; stroke: var(--muted); } .rash-hi { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); stroke-width: 1.5; } .rash-at { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">illness</text>
  <text class="fig-note" x="120" y="14">rash?</text>
  <text class="fig-note" x="248" y="14">path</text>
  <path class="fig-line" d="M8 51 V103"/>
  <path class="fig-line" d="M8 51 H63"/>
  <text class="fig-note" x="35.5" y="47" text-anchor="middle">0.9</text>
  <text class="fig-text" x="67" y="55">flu</text>
  <path class="fig-line" d="M89.8 51 H120 M120 40 V62"/>
  <path class="fig-line" d="M120 40 H179"/>
  <text class="fig-note" x="149.5" y="36" text-anchor="middle">0.08</text>
  <text class="fig-text" x="183" y="44">rash</text>
  <rect class="rash-acc" x="236" y="36.5" width="7" height="7"/>
  <text class="fig-text" x="248" y="44">0.072</text>
  <path class="fig-line" d="M120 62 H179"/>
  <text class="fig-note" x="149.5" y="58" text-anchor="middle">0.92</text>
  <text class="fig-note" x="183" y="66">no rash</text>
  <rect class="rash-off" x="236.5" y="59" width="6" height="6"/>
  <text class="fig-note" x="248" y="66">0.828</text>
  <path class="fig-line" d="M8 103 H63"/>
  <text class="fig-note" x="35.5" y="99" text-anchor="middle">0.1</text>
  <text class="fig-text" x="67" y="107">measles</text>
  <path class="fig-line" d="M116.2 103 H120 M120 92 V114"/>
  <path class="fig-line" d="M120 92 H179"/>
  <text class="fig-note" x="149.5" y="88" text-anchor="middle">0.95</text>
  <text class="fig-text" x="183" y="96">rash</text>
  <rect class="rash-on" x="236" y="88.5" width="7" height="7"/>
  <text class="fig-text" x="248" y="96">0.095</text>
  <path class="fig-line" d="M120 114 H179"/>
  <text class="fig-note" x="149.5" y="110" text-anchor="middle">0.05</text>
  <text class="fig-note" x="183" y="118">no rash</text>
  <rect class="rash-off" x="236.5" y="111" width="6" height="6"/>
  <text class="fig-note" x="248" y="118">0.005</text>
  <text class="fig-note" x="8" y="144">rash paths: 0.167 in all</text>
  <rect class="rash-hi" x="8" y="152" width="122.4" height="22"/>
  <text class="fig-text" x="69.2" y="167" text-anchor="middle">flu 0.072</text>
  <text class="fig-text" x="69.2" y="188" text-anchor="middle">0.431</text>
  <rect class="rash-seg" x="130.4" y="152" width="161.6" height="22"/>
  <text class="fig-note" x="211.2" y="167" text-anchor="middle">measles 0.095</text>
</svg>
```

```html figure=children
<svg viewBox="0 0 300 241" role="img" aria-label="1,000 imagined sick children as a grid of small squares: 900 with flu on the left, 100 with measles on the right. Filled squares are children with a rash: the bottom two rows of the flu block, 72 children, and 95 of the 100 measles squares. Of the 167 children with a rash, 72 have flu, a share of 72/167.">
  <style>.children-on { fill: var(--muted); } .children-acc { fill: var(--accent); } .children-off { fill: none; stroke: var(--muted); } .children-seg { fill: none; stroke: var(--muted); } .children-hi { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); stroke-width: 1.5; } .children-at { fill: var(--accent); }</style>
  <defs><pattern id="children-foff" x="7" y="22" width="7" height="7" patternUnits="userSpaceOnUse"><rect class="children-off" x="0.5" y="0.5" width="5" height="5"/></pattern><pattern id="children-facc" x="7" y="22" width="7" height="7" patternUnits="userSpaceOnUse"><rect class="children-acc" x="0" y="0" width="6" height="6"/></pattern><pattern id="children-moff" x="265" y="22" width="7" height="7" patternUnits="userSpaceOnUse"><rect class="children-off" x="0.5" y="0.5" width="5" height="5"/></pattern><pattern id="children-mon" x="265" y="22" width="7" height="7" patternUnits="userSpaceOnUse"><rect class="children-on" x="0" y="0" width="6" height="6"/></pattern></defs>
  <text class="fig-text" x="7" y="14">flu: 900</text>
  <text class="fig-text" x="293" y="14" text-anchor="end">measles: 100</text>
  <rect x="7" y="22" width="252" height="161" fill="url(#children-foff)"/>
  <rect x="7" y="183" width="252" height="14" fill="url(#children-facc)"/>
  <rect x="265" y="22" width="28" height="7" fill="url(#children-moff)"/>
  <rect x="265" y="29" width="7" height="7" fill="url(#children-moff)"/>
  <rect x="272" y="29" width="21" height="7" fill="url(#children-mon)"/>
  <rect x="265" y="36" width="28" height="161" fill="url(#children-mon)"/>
  <text class="fig-text children-at" x="7" y="213">72 with a rash</text>
  <text class="fig-note" x="293" y="213" text-anchor="end">95 with a rash</text>
  <text class="fig-text" x="7" y="231">flu among the 167 with a rash: 72/167</text>
</svg>
```

```html figure=spam
<svg viewBox="0 0 300 198" role="img" aria-label="A probability tree for an email. First branches: spam 0.5, not spam 0.5. Second branches: flagged or not flagged, with 0.99 and 0.01 under spam, 0.05 and 0.95 under not spam. The four paths have probabilities 0.495, 0.005, 0.025 and 0.475, adding to 1. The two flagged paths are set end to end in a bar of 0.52: spam takes 0.495 of it and not spam a thin sliver of 0.025, which is 0.025 over 0.52, about 0.048, of the flagged emails.">
  <style>.spam-on { fill: var(--muted); } .spam-acc { fill: var(--accent); } .spam-off { fill: none; stroke: var(--muted); } .spam-seg { fill: none; stroke: var(--muted); } .spam-hi { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); stroke-width: 1.5; } .spam-at { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">email</text>
  <text class="fig-note" x="112" y="14">flagged?</text>
  <text class="fig-note" x="250" y="14">path</text>
  <path class="fig-line" d="M8 51 V103"/>
  <path class="fig-line" d="M8 51 H47"/>
  <text class="fig-note" x="27.5" y="47" text-anchor="middle">0.5</text>
  <text class="fig-text" x="51" y="55">spam</text>
  <path class="fig-line" d="M80.4 51 H112 M112 40 V62"/>
  <path class="fig-line" d="M112 40 H155"/>
  <text class="fig-note" x="133.5" y="36" text-anchor="middle">0.99</text>
  <text class="fig-text" x="159" y="44">flagged</text>
  <rect class="spam-on" x="238" y="36.5" width="7" height="7"/>
  <text class="fig-text" x="250" y="44">0.495</text>
  <path class="fig-line" d="M112 62 H155"/>
  <text class="fig-note" x="133.5" y="58" text-anchor="middle">0.01</text>
  <text class="fig-note" x="159" y="66">not flagged</text>
  <rect class="spam-off" x="238.5" y="59" width="6" height="6"/>
  <text class="fig-note" x="250" y="66">0.005</text>
  <path class="fig-line" d="M8 103 H47"/>
  <text class="fig-note" x="27.5" y="99" text-anchor="middle">0.5</text>
  <text class="fig-text" x="51" y="107">not spam</text>
  <path class="fig-line" d="M106.8 103 H112 M112 92 V114"/>
  <path class="fig-line" d="M112 92 H155"/>
  <text class="fig-note" x="133.5" y="88" text-anchor="middle">0.05</text>
  <text class="fig-text" x="159" y="96">flagged</text>
  <rect class="spam-acc" x="238" y="88.5" width="7" height="7"/>
  <text class="fig-text" x="250" y="96">0.025</text>
  <path class="fig-line" d="M112 114 H155"/>
  <text class="fig-note" x="133.5" y="110" text-anchor="middle">0.95</text>
  <text class="fig-note" x="159" y="118">not flagged</text>
  <rect class="spam-off" x="238.5" y="111" width="6" height="6"/>
  <text class="fig-note" x="250" y="118">0.475</text>
  <text class="fig-note" x="8" y="144">flagged paths: 0.52 in all</text>
  <rect class="spam-seg" x="8" y="152" width="270.3" height="22"/>
  <text class="fig-note" x="143.2" y="167" text-anchor="middle">spam 0.495</text>
  <rect class="spam-hi" x="278.3" y="152" width="13.7" height="22"/>
  <text class="fig-text" x="292" y="188" text-anchor="end">not spam: 0.025/0.52</text>
</svg>
```

```html figure=emails
<svg viewBox="0 0 300 241" role="img" aria-label="1,000 imagined emails as a grid of small squares: 500 spam on the left, 500 not spam on the right. Filled squares are emails the filter flagged: all but 5 of the spam, 495, and 25 of the emails that are not spam, in the bottom rows. Of the 520 flagged emails, 25 are not spam, a share of 25/520 = 5/104.">
  <style>.emails-on { fill: var(--muted); } .emails-acc { fill: var(--accent); } .emails-off { fill: none; stroke: var(--muted); } .emails-seg { fill: none; stroke: var(--muted); } .emails-hi { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); stroke-width: 1.5; } .emails-at { fill: var(--accent); }</style>
  <defs><pattern id="emails-soff" x="7" y="22" width="7" height="7" patternUnits="userSpaceOnUse"><rect class="emails-off" x="0.5" y="0.5" width="5" height="5"/></pattern><pattern id="emails-son" x="7" y="22" width="7" height="7" patternUnits="userSpaceOnUse"><rect class="emails-on" x="0" y="0" width="6" height="6"/></pattern><pattern id="emails-noff" x="153" y="22" width="7" height="7" patternUnits="userSpaceOnUse"><rect class="emails-off" x="0.5" y="0.5" width="5" height="5"/></pattern><pattern id="emails-nacc" x="153" y="22" width="7" height="7" patternUnits="userSpaceOnUse"><rect class="emails-acc" x="0" y="0" width="6" height="6"/></pattern></defs>
  <text class="fig-text" x="7" y="14">spam: 500</text>
  <text class="fig-text" x="153" y="14">not spam: 500</text>
  <rect x="7" y="22" width="35" height="7" fill="url(#emails-soff)"/>
  <rect x="42" y="22" width="105" height="7" fill="url(#emails-son)"/>
  <rect x="7" y="29" width="140" height="168" fill="url(#emails-son)"/>
  <rect x="153" y="22" width="140" height="161" fill="url(#emails-noff)"/>
  <rect x="153" y="183" width="35" height="7" fill="url(#emails-nacc)"/>
  <rect x="188" y="183" width="105" height="7" fill="url(#emails-noff)"/>
  <rect x="153" y="190" width="140" height="7" fill="url(#emails-nacc)"/>
  <text class="fig-note" x="7" y="213">495 flagged</text>
  <text class="fig-text emails-at" x="153" y="213">25 flagged</text>
  <text class="fig-text" x="7" y="231">not spam among the 520 flagged: 25/520</text>
</svg>
```

```html figure=shift
<svg viewBox="0 0 300 196" role="img" aria-label="Three pairs of bars, each the whole of 1; in each pair the top bar is before the evidence and the bottom bar after. Managers: X falls from 4/9 to 6/23 once the bonus is known, and Z grows from 1/3 to 12/23. Illness: flu falls from 0.9 to 0.431 once a rash is seen. Email: not spam falls from 0.5 to 0.048 once the filter flags it.">
  <style>.shift-on { fill: var(--muted); } .shift-acc { fill: var(--accent); } .shift-off { fill: none; stroke: var(--muted); } .shift-seg { fill: none; stroke: var(--muted); } .shift-hi { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); stroke-width: 1.5; } .shift-at { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="21">before</text>
  <rect class="shift-hi" x="56" y="8" width="104.9" height="18"/>
  <text class="fig-text" x="108.4" y="21" text-anchor="middle">X 4/9</text>
  <rect class="shift-seg" x="160.9" y="8" width="52.4" height="18"/>
  <text class="fig-note" x="187.1" y="21" text-anchor="middle">Y</text>
  <rect class="shift-seg" x="213.3" y="8" width="78.7" height="18"/>
  <text class="fig-note" x="252.7" y="21" text-anchor="middle">Z</text>
  <text class="fig-note" x="8" y="45">after</text>
  <rect class="shift-hi" x="56" y="32" width="61.6" height="18"/>
  <text class="fig-text" x="86.8" y="45" text-anchor="middle">X 6/23</text>
  <rect class="shift-seg" x="117.6" y="32" width="51.3" height="18"/>
  <text class="fig-note" x="143.2" y="45" text-anchor="middle">Y</text>
  <rect class="shift-seg" x="168.9" y="32" width="123.1" height="18"/>
  <text class="fig-note" x="230.4" y="45" text-anchor="middle">Z</text>
  <text class="fig-note" x="8" y="83">before</text>
  <rect class="shift-hi" x="56" y="70" width="212.4" height="18"/>
  <text class="fig-text" x="162.2" y="83" text-anchor="middle">flu 0.9</text>
  <rect class="shift-seg" x="268.4" y="70" width="23.6" height="18"/>
  <text class="fig-note" x="8" y="107">after</text>
  <rect class="shift-hi" x="56" y="94" width="101.7" height="18"/>
  <text class="fig-text" x="106.9" y="107" text-anchor="middle">flu 0.431</text>
  <rect class="shift-seg" x="157.7" y="94" width="134.3" height="18"/>
  <text class="fig-note" x="224.9" y="107" text-anchor="middle">measles</text>
  <text class="fig-note" x="8" y="145">before</text>
  <rect class="shift-seg" x="56" y="132" width="118" height="18"/>
  <text class="fig-note" x="115" y="145" text-anchor="middle">spam</text>
  <rect class="shift-hi" x="174" y="132" width="118" height="18"/>
  <text class="fig-text" x="233" y="145" text-anchor="middle">not spam 0.5</text>
  <text class="fig-note" x="8" y="169">after</text>
  <rect class="shift-seg" x="56" y="156" width="224.7" height="18"/>
  <rect class="shift-hi" x="280.7" y="156" width="11.3" height="18"/>
  <text class="fig-text" x="292" y="188" text-anchor="end">not spam 0.048</text>
</svg>
```

```html figure=test
<svg viewBox="0 0 300 261" role="img" aria-label="Top: a bar for 10,000 people. The 50 who are ill are a thin sliver at its left end, the other 9,950 are well. Bottom: the 443 people who test positive, one square each: 45 ill and 398 well. Of the 443 positives, 45 are ill, a share of 45/443, about 0.102.">
  <style>.test-acc { fill: var(--accent); } .test-off { fill: none; stroke: var(--muted); } .test-on { fill: var(--muted); }</style>
  <text class="fig-text" x="8" y="14">ill: 50</text>
  <text class="fig-note" x="292" y="14" text-anchor="end">well: 9,950</text>
  <rect class="test-off" x="8" y="20" width="284" height="18"/>
  <rect class="test-acc" data-value="50" data-dim="w" x="8" y="20" width="1.4" height="18"/>
  <text class="fig-note" x="8" y="62">positives, one square each</text>
  <text class="fig-text" x="8" y="79">45 ill</text>
  <text class="fig-note" x="57" y="79">398 well</text>
  <g data-count="45">
  <rect data-item class="test-acc" x="8" y="86" width="7" height="7"/>
  <rect data-item class="test-acc" x="8" y="95" width="7" height="7"/>
  <rect data-item class="test-acc" x="8" y="104" width="7" height="7"/>
  <rect data-item class="test-acc" x="8" y="113" width="7" height="7"/>
  <rect data-item class="test-acc" x="8" y="122" width="7" height="7"/>
  <rect data-item class="test-acc" x="8" y="131" width="7" height="7"/>
  <rect data-item class="test-acc" x="8" y="140" width="7" height="7"/>
  <rect data-item class="test-acc" x="8" y="149" width="7" height="7"/>
  <rect data-item class="test-acc" x="8" y="158" width="7" height="7"/>
  <rect data-item class="test-acc" x="8" y="167" width="7" height="7"/>
  <rect data-item class="test-acc" x="8" y="176" width="7" height="7"/>
  <rect data-item class="test-acc" x="8" y="185" width="7" height="7"/>
  <rect data-item class="test-acc" x="8" y="194" width="7" height="7"/>
  <rect data-item class="test-acc" x="8" y="203" width="7" height="7"/>
  <rect data-item class="test-acc" x="8" y="212" width="7" height="7"/>
  <rect data-item class="test-acc" x="17" y="86" width="7" height="7"/>
  <rect data-item class="test-acc" x="17" y="95" width="7" height="7"/>
  <rect data-item class="test-acc" x="17" y="104" width="7" height="7"/>
  <rect data-item class="test-acc" x="17" y="113" width="7" height="7"/>
  <rect data-item class="test-acc" x="17" y="122" width="7" height="7"/>
  <rect data-item class="test-acc" x="17" y="131" width="7" height="7"/>
  <rect data-item class="test-acc" x="17" y="140" width="7" height="7"/>
  <rect data-item class="test-acc" x="17" y="149" width="7" height="7"/>
  <rect data-item class="test-acc" x="17" y="158" width="7" height="7"/>
  <rect data-item class="test-acc" x="17" y="167" width="7" height="7"/>
  <rect data-item class="test-acc" x="17" y="176" width="7" height="7"/>
  <rect data-item class="test-acc" x="17" y="185" width="7" height="7"/>
  <rect data-item class="test-acc" x="17" y="194" width="7" height="7"/>
  <rect data-item class="test-acc" x="17" y="203" width="7" height="7"/>
  <rect data-item class="test-acc" x="17" y="212" width="7" height="7"/>
  <rect data-item class="test-acc" x="26" y="86" width="7" height="7"/>
  <rect data-item class="test-acc" x="26" y="95" width="7" height="7"/>
  <rect data-item class="test-acc" x="26" y="104" width="7" height="7"/>
  <rect data-item class="test-acc" x="26" y="113" width="7" height="7"/>
  <rect data-item class="test-acc" x="26" y="122" width="7" height="7"/>
  <rect data-item class="test-acc" x="26" y="131" width="7" height="7"/>
  <rect data-item class="test-acc" x="26" y="140" width="7" height="7"/>
  <rect data-item class="test-acc" x="26" y="149" width="7" height="7"/>
  <rect data-item class="test-acc" x="26" y="158" width="7" height="7"/>
  <rect data-item class="test-acc" x="26" y="167" width="7" height="7"/>
  <rect data-item class="test-acc" x="26" y="176" width="7" height="7"/>
  <rect data-item class="test-acc" x="26" y="185" width="7" height="7"/>
  <rect data-item class="test-acc" x="26" y="194" width="7" height="7"/>
  <rect data-item class="test-acc" x="26" y="203" width="7" height="7"/>
  <rect data-item class="test-acc" x="26" y="212" width="7" height="7"/>
  </g>
  <g data-count="398">
  <rect data-item class="test-on" x="49" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="49" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="49" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="49" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="49" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="49" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="49" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="49" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="49" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="49" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="49" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="49" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="49" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="49" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="49" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="58" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="58" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="58" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="58" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="58" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="58" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="58" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="58" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="58" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="58" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="58" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="58" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="58" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="58" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="58" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="67" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="67" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="67" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="67" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="67" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="67" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="67" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="67" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="67" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="67" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="67" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="67" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="67" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="67" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="67" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="76" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="76" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="76" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="76" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="76" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="76" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="76" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="76" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="76" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="76" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="76" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="76" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="76" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="76" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="76" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="85" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="85" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="85" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="85" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="85" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="85" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="85" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="85" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="85" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="85" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="85" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="85" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="85" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="85" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="85" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="94" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="94" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="94" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="94" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="94" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="94" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="94" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="94" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="94" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="94" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="94" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="94" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="94" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="94" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="94" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="103" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="103" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="103" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="103" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="103" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="103" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="103" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="103" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="103" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="103" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="103" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="103" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="103" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="103" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="103" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="112" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="112" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="112" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="112" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="112" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="112" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="112" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="112" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="112" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="112" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="112" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="112" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="112" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="112" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="112" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="121" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="121" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="121" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="121" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="121" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="121" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="121" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="121" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="121" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="121" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="121" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="121" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="121" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="121" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="121" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="130" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="130" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="130" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="130" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="130" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="130" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="130" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="130" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="130" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="130" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="130" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="130" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="130" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="130" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="130" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="139" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="139" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="139" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="139" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="139" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="139" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="139" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="139" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="139" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="139" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="139" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="139" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="139" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="139" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="139" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="148" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="148" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="148" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="148" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="148" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="148" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="148" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="148" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="148" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="148" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="148" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="148" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="148" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="148" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="148" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="157" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="157" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="157" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="157" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="157" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="157" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="157" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="157" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="157" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="157" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="157" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="157" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="157" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="157" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="157" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="166" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="166" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="166" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="166" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="166" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="166" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="166" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="166" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="166" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="166" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="166" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="166" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="166" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="166" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="166" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="175" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="175" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="175" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="175" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="175" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="175" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="175" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="175" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="175" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="175" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="175" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="175" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="175" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="175" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="175" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="184" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="184" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="184" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="184" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="184" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="184" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="184" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="184" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="184" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="184" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="184" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="184" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="184" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="184" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="184" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="193" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="193" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="193" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="193" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="193" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="193" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="193" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="193" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="193" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="193" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="193" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="193" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="193" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="193" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="193" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="202" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="202" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="202" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="202" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="202" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="202" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="202" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="202" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="202" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="202" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="202" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="202" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="202" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="202" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="202" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="211" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="211" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="211" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="211" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="211" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="211" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="211" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="211" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="211" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="211" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="211" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="211" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="211" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="211" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="211" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="220" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="220" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="220" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="220" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="220" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="220" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="220" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="220" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="220" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="220" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="220" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="220" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="220" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="220" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="220" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="229" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="229" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="229" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="229" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="229" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="229" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="229" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="229" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="229" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="229" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="229" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="229" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="229" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="229" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="229" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="238" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="238" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="238" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="238" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="238" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="238" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="238" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="238" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="238" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="238" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="238" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="238" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="238" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="238" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="238" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="247" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="247" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="247" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="247" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="247" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="247" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="247" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="247" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="247" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="247" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="247" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="247" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="247" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="247" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="247" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="256" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="256" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="256" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="256" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="256" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="256" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="256" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="256" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="256" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="256" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="256" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="256" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="256" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="256" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="256" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="265" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="265" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="265" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="265" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="265" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="265" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="265" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="265" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="265" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="265" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="265" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="265" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="265" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="265" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="265" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="274" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="274" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="274" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="274" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="274" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="274" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="274" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="274" y="149" width="7" height="7"/>
  <rect data-item class="test-on" x="274" y="158" width="7" height="7"/>
  <rect data-item class="test-on" x="274" y="167" width="7" height="7"/>
  <rect data-item class="test-on" x="274" y="176" width="7" height="7"/>
  <rect data-item class="test-on" x="274" y="185" width="7" height="7"/>
  <rect data-item class="test-on" x="274" y="194" width="7" height="7"/>
  <rect data-item class="test-on" x="274" y="203" width="7" height="7"/>
  <rect data-item class="test-on" x="274" y="212" width="7" height="7"/>
  <rect data-item class="test-on" x="283" y="86" width="7" height="7"/>
  <rect data-item class="test-on" x="283" y="95" width="7" height="7"/>
  <rect data-item class="test-on" x="283" y="104" width="7" height="7"/>
  <rect data-item class="test-on" x="283" y="113" width="7" height="7"/>
  <rect data-item class="test-on" x="283" y="122" width="7" height="7"/>
  <rect data-item class="test-on" x="283" y="131" width="7" height="7"/>
  <rect data-item class="test-on" x="283" y="140" width="7" height="7"/>
  <rect data-item class="test-on" x="283" y="149" width="7" height="7"/>
  </g>
  <text class="fig-text" x="8" y="241">ill among positives: 45/443</text>
</svg>
```
