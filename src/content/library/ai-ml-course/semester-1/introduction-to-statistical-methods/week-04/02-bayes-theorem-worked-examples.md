---
title: "[Draft] Bayes' theorem worked: managers, a rash and a spam filter"
date: 2026-11-21
description: "Three problems where the given numbers run from a cause to what it produces and the question runs back: which manager was appointed given a bonus, flu or measles given a rash, and how many flagged emails are not spam. Each is solved as a tree, as counts of imagined cases, and with the formula."
---

A spam filter learns from past mail how often a word turns up in spam and how often in genuine mail, the ham of [Where machine learning is used](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/). For a new email it needs the reverse: given the words, how likely is spam. Bayes' theorem turns one conditional probability into the other. Below it is used on three problems from start to finish, and each problem has its own trap in the wording.

The theorem is the one of [Bayes' theorem: turning a conditional probability round](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/). The events $E_1, \dots, E_n$ are [mutually exclusive](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/), so no two of them can happen together; each has $P(E_i) > 0$, and between them they cover an event $A$ with $P(A) > 0$. Then

$$
P(E_i \mid A) = \frac{P(A \mid E_i)\,P(E_i)}{P(A)}
$$

$$
P(A) = \sum_{j=1}^{n} P(A \mid E_j)\,P(E_j)
$$

$E_i$ is the one event asked about, and $A$ is the event that was observed. $P(A \mid E_i)$ is the chance of $A$ once $E_i$ is known to have happened ([Conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/)). The numerator is $P(A \cap E_i)$ by the [multiplication rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/). The denominator is $P(A)$, written out in the second formula by the [law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/); its index $j$ runs over all $n$ events, while $i$ stays fixed on the event asked about. The posts of week 3 call the same events $A_1, \dots, A_k$ and $B$.

## Reading a word problem

The method is the one of [Conditional probability on a table of counts](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/03-conditional-probability-on-a-table-of-counts/), with one step added for Bayes' theorem:

1. Find the condition. The words "if" and "given" mark it, and the event that comes after "if" goes after the bar.
2. Name each event in words and give it a letter.
3. Write every given number in notation. The words of a problem do not usually say $P(A \mid B)$ outright: "the probability of a rash for measles" has to be read as $P(R \mid M)$, the chance of a rash among children with measles.
4. Check that the events $E_i$ are mutually exclusive and that between them they cover $A$. This is the step Bayes' theorem adds.
5. Fill in the formula: the denominator once, and the numerator for the event asked about.

In each problem below, a given number $P(A \mid E_i)$ and the asked $P(E_i \mid A)$ sit side by side, and they are different numbers.

## Example 1: which manager, given a bonus

X, Y and Z are the candidates for manager, with chances $\frac49$, $\frac29$ and $\frac13$ of being appointed. If X becomes manager, a bonus scheme is introduced with probability $\frac{3}{10}$; if Y, with probability $\frac12$; if Z, with probability $\frac45$. (i) What is the probability that the bonus scheme is introduced? (ii) If it has been introduced, what is the probability that X was appointed? Before reading on, guess which of the three is the most likely manager once a bonus is known.

| Words | Notation |
| --- | --- |
| X, Y, Z becomes manager | $E_1$, $E_2$, $E_3$ |
| the bonus scheme is introduced | $A$ |
| X is appointed with chance $\frac49$ | $P(E_1) = \frac49$ |
| a bonus "if X becomes manager" | $P(A \mid E_1) = \frac{3}{10}$ |
| (ii) "if the bonus has been introduced", X | $P(E_1 \mid A)$ |

In the same way $P(E_2) = \frac29$, $P(E_3) = \frac13$, $P(A \mid E_2) = \frac12$ and $P(A \mid E_3) = \frac45$.

The three events are mutually exclusive because only one person is appointed manager: if X is, Y and Z are not. The bonus sentence plays no part in this. It says what happens in each case, so a bonus "when any of them is appointed" would change the numbers $P(A \mid E_i)$ and leave $E_1$, $E_2$, $E_3$ as mutually exclusive as before. The three also cover $A$, and in fact the whole sample space, since $\frac49 + \frac29 + \frac13 = 1$: one of them is always appointed.

```figure
managers
Each path from the left multiplies the numbers on its two branches: X and a bonus is 4/9 times 3/10, which is 6/45. The three bonus paths, with filled squares, come to 23/45, and X's path is 6 of those 23 parts.
```

The branches from each point add to 1, such as $\frac{3}{10} + \frac{7}{10}$, and the six paths add to $\frac{45}{45} = 1$.

### (i) The chance of a bonus

A bonus comes along three paths, one for each manager. The paths are mutually exclusive, so their probabilities add, and each path is a product by the multiplication rule. Together this is the [law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/), used here as that post uses it on the three kinds of fuel at a gas station:

$$
\begin{aligned}
P(A) &= P(E_1 \cap A) \\
&\quad + P(E_2 \cap A) \\
&\quad + P(E_3 \cap A) \\
&= \tfrac49 \cdot \tfrac{3}{10} + \tfrac29 \cdot \tfrac12 \\
&\quad + \tfrac13 \cdot \tfrac45 \\
&= \tfrac{6}{45} + \tfrac{5}{45} + \tfrac{12}{45} \\
&= \tfrac{23}{45} \approx 0.511
\end{aligned}
$$

Part (i) asks for the denominator of Bayes' theorem on its own.

### (ii) The question turned round

The given numbers run from manager to bonus, and question (ii) runs from bonus back to manager. It is easy to read it the wrong way round, as "the chance of a bonus if X becomes manager". That is $P(A \mid E_1) = \frac{3}{10}$, one of the given numbers. In (ii) the bonus is the condition, so $A$ goes after the bar, and the question is $P(E_1 \mid A)$:

$$
\begin{aligned}
P(E_1 \mid A) &= \frac{P(A \mid E_1)\,P(E_1)}{P(A)} \\
&= \frac{6/45}{23/45} \\
&= \frac{6}{23} \approx 0.261
\end{aligned}
$$

The denominator can be written as $P(A)$ or as the sum of the three products of part (i). The two are the same number: $P(A)$ says what it is, and the sum says how to compute it from the given numbers.

The denominator is the same for every manager, and only the numerator changes. For Z it is $P(A \mid E_3)\,P(E_3) = \frac{12}{45}$, so $P(E_3 \mid A) = \frac{12}{23} \approx 0.522$; for Y it is $\frac{5}{45}$, so $P(E_2 \mid A) = \frac{5}{23} \approx 0.217$. The three add to $\frac{6 + 5 + 12}{23} = 1$, as they must, since one of the three was appointed. Z is the most likely manager once a bonus is known, although X was the most likely to be appointed: Z brings in a bonus four times in five. Bayes' theorem is what turns the data, a chance of a bonus for each manager, into the answer, the chance of each manager given a bonus.

### The same answer, counted

The arithmetic becomes whole numbers when the chances are turned into counts of imagined cases. Picture 90 appointments made with the same chances. Then 40 go to X, and $\frac{3}{10}$ of those, 12, bring a bonus; 20 go to Y, with 10 bonuses; 30 go to Z, with 24.

```figure
appoint
Ninety imagined appointments, ten squares to a row. A filled square is an appointment that brought a bonus: 46 in all, and 12 of them under X.
```

Inside the 46 filled squares, the share under X is $\frac{12}{46} = \frac{6}{23}$, the answer of (ii). Counting only the filled squares is what the condition does: the cases with a bonus become the whole sample space, the reduced sample space of [Conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/).

## Example 2: flu or measles, given a rash

In a neighbourhood, 90 percent of the children who fall sick have flu and 10 percent have measles, and no other disease occurs. A rash appears with probability 0.95 with measles and 0.08 with flu. A child develops a rash. What is the probability that the child has flu? Before working it out, guess whether the answer is near 0.9, near 0.5 or near 0.1.

The events are:

- $F$: the child has flu;
- $M$: the child has measles;
- $R$: the child shows a rash.

So $P(F) = 0.9$ and $P(M) = 0.1$. "The probability of a rash for flu" is the chance of a rash among children with flu, so the illness is the condition: $P(R \mid F) = 0.08$ and $P(R \mid M) = 0.95$. The question says "if a child develops a rash", so $R$ goes after the bar, and the question is $P(F \mid R)$.

$F$ and $M$ are mutually exclusive, since each sick child is counted under one illness. Because there is no other disease, they cover every sick child, and so they cover $R$. The sample space is the sick children.

```figure
rash
The two rash paths, 0.072 through flu and 0.095 through measles, are close in size, although flu, at 0.9, is nine times as common as measles. Flu's share of the rash paths is about 0.431.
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
P(F \mid R) &= \frac{P(R \mid F)\,P(F)}{P(R)} \\
&= \frac{0.072}{0.167} \approx 0.431
\end{aligned}
$$

The denominator is $P(R)$, the chance that a sick child shows a rash. A question that asked for that chance would have 0.167 as its answer; here it is what the numerator is divided by.

Ninety percent of the sick children have flu, yet a child with a rash has flu with probability only 0.431. A rash is about twelve times as likely with measles as with flu, 0.95 against 0.08, and that pulls the answer down. It does not pull it close to 0, because the flu children are so many that even their small rash rate gives 0.072, near measles' 0.095.

```figure
children
One thousand imagined sick children. The filled squares are the 167 with a rash: two thin rows of the large flu block, 72 children, and nearly all of the small measles block, 95.
```

Of the 1,000 children, 900 have flu and 8 percent of them, 72, have a rash; 100 have measles and 95 of them have a rash. Among the 167 with a rash, 72 have flu: $\frac{72}{167} \approx 0.431$.

## Example 3: a spam filter

Half of all emails are spam. A filter claims to detect 99 percent of spam emails correctly. Its false positive rate, the chance that an email which is not spam is wrongly flagged as spam, is 5 percent. An email is flagged. What is the probability that it is not spam? Make a guess first.

The events are:

- $A$: the email is flagged as spam;
- $B$: the email is spam;
- $B^c$: the email is not spam, the complement of $B$, which holds every outcome not in $B$ ([Random experiments, sample spaces and events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/)).

$A$ and $B$ are different events. $A$ is what the filter says, and $B$ is what the email is: a flagged email may be genuine, and a spam email may get through. An email that is not spam is ham, and a false positive is a genuine email flagged as spam ([Where machine learning is used](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/)).

| Words | Notation |
| --- | --- |
| half of all emails are spam | $P(B) = P(B^c) = 0.5$ |
| detects 99 percent of spam emails | $P(A \mid B) = 0.99$ |
| an email that is not spam is flagged, 5 percent | $P(A \mid B^c) = 0.05$ |
| flagged; the chance it is not spam | $P(B^c \mid A)$ |

$P(B)$ and $P(B^c)$ add to 1 because an email is either spam or not; there is no third kind.

The two given numbers can look the wrong way round, as if 99 percent were the chance that a flagged email is spam. The sentence says that 99 percent of spam emails are caught: the 99 percent is a share of the spam emails, so spam is the condition, and the number is $P(A \mid B)$. The same check works on any such sentence: the group a percentage is a share of goes after the bar. $P(A \mid B)$, the share of spam emails that the filter catches, is its **detection rate**, the recall of [When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/).

```figure
spam
The flagged paths: 0.495 through spam and a thin 0.025 through not spam. The thin part's share of the two is the chance that a flagged email is not spam.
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
P(B^c \mid A) &= \frac{P(A \mid B^c)\,P(B^c)}{P(A)} \\
&= \frac{0.025}{0.52} = \frac{5}{104} \\
&\approx 0.048
\end{aligned}
$$

Since $P(B) = P(B^c)$, the 0.5 cancels, and the answer is also $\frac{0.05}{0.05 + 0.99} = \frac{5}{104}$. About 1 flagged email in 21 is genuine.

```figure
emails
One thousand imagined emails. The filter flags 495 of the 500 spam and 25 of the 500 that are not spam, a thin strip at the bottom of the right block.
```

Of the 520 flagged emails, 25 are not spam: $\frac{25}{520} = \frac{5}{104}$. The other share of the flagged emails, the spam among them, is the filter's precision ([Judging a model, and the machine learning workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/)); working it out is a question in Test yourself. The detection rate and the precision are the same kind of pair, one conditional probability and its reverse, that [A noisy binary channel](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/08-the-binary-channel/) shows.

## The three side by side

Each problem had the same parts: mutually exclusive events $E_i$ with their chances $P(E_i)$, an observed event $A$ with its chance $P(A \mid E_i)$ under each, the denominator $P(A)$, and one $P(E_i \mid A)$ asked for. The table sets the asked event's chance before the evidence beside its chance after.

| Asked | Before | After |
| --- | --- | --- |
| X, given a bonus | $\frac49$, 0.444 | $\frac{6}{23}$, 0.261 |
| flu, given a rash | 0.9 | 0.431 |
| not spam, given flagged | 0.5 | $\frac{5}{104}$, 0.048 |

The conditional numbers $P(A \mid E_i)$ behind each answer were $\frac{3}{10}$, $\frac12$ and $\frac45$ for X, Y and Z; 0.08 for flu and 0.95 for measles; 0.05 for not spam and 0.99 for spam.

```figure
shift
Three pairs of bars: managers, illness, email. In each pair the top bar gives the shares before the evidence and the bottom bar the shares after it. The highlighted part is the one each question asked about, and in all three it shrinks.
```

Each answer moved a long way from where it started. X was the most likely to be appointed, and given a bonus Z is. Flu covers 90 percent of the sick children, and given a rash it covers less than half. A flagged email is genuine with a chance of about 5 percent, down from one half: the filter flags 99 percent of spam and only 5 percent of genuine email, and here the two are equally common.

In each problem the answer depends on two things: how common each $E_i$ is to begin with, $P(E_i)$, and how strongly the evidence points to it, $P(A \mid E_i)$. The first can matter as much as the second. In the rash problem the evidence points hard at measles, but flu is so common that it keeps 43 percent. If spam were 1 percent of all email, the same filter on 10,000 emails would flag 99 of the 100 spam and 495 of the 9,900 genuine emails, so five of every six flagged emails would be genuine. [Prior, likelihood, posterior and evidence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/) gives this starting share its name, the prior, and has a demo that moves it. A small starting share for one class is the class imbalance of [When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/), seen from the side of the data.

## What to remember

- Name the events, then write every given number in notation. The event after "if" or "given" goes after the bar, and so does the group a percentage is a share of.
- Check that the $E_i$ are mutually exclusive and that they cover $A$.
- The denominator is $P(A)$, found by the law of total probability: in a tree, the sum of the paths that end in $A$. It is the same for every $E_i$.
- The numerator reverses the condition of the question: for $P(E_i \mid A)$ it is $P(A \mid E_i)\,P(E_i)$.
- A given $P(A \mid E_1)$, such as $\frac{3}{10}$, is not the answer to $P(E_1 \mid A)$.
- The answers $P(E_i \mid A)$ over all the $E_i$ add to 1.
- Counts of imagined cases turn the calculation into whole numbers: the answer is a share of the cases in which $A$ happened.
- How common each $E_i$ is to begin with can matter as much as how strongly the evidence points to it.

## Test yourself

1. In example 1, suppose the bonus scheme was not introduced. What is the probability that X was appointed?
2. In example 2, find (a) the probability that a child with a rash has measles, and (b) the probability that a child with no rash has flu.
3. In example 3, find the probability that a flagged email really is spam. What is this number called for a classifier, and what is the 0.99 called?
4. Find the error: "The filter catches 99 percent of spam, so a flagged email is spam with probability 0.99." Then work out the chance that a flagged email is spam if only 10 percent of all emails were spam, with the same filter.
5. At the gas station of [The law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/), 40 percent of customers buy regular, 35 percent plus and 25 percent premium, and of these 30, 60 and 50 percent fill their tanks. A customer filled the tank. What is the probability that they bought regular?
6. Draw the tree of example 2 from memory, with a number on every branch and at the end of every path. Mark the rash paths, and check that the four paths add to 1.

> **Answers.**
>
> 1. $P(A^c \mid E_1) = 1 - \frac{3}{10} = \frac{7}{10}$ and $P(A^c) = 1 - \frac{23}{45} = \frac{22}{45}$. The numerator is $\frac49 \times \frac{7}{10} = \frac{14}{45}$, so $P(E_1 \mid A^c)$ is $\frac{14}{22} = \frac{7}{11}$, about 0.636. In the 90 appointments, 44 brought no bonus, and 28 of those are X's.
> 2. (a) $P(M \mid R) = \frac{0.095}{0.167} \approx 0.569$, which is $1 - 0.431$, since a child with a rash has flu or measles. (b) The two no-rash paths, 0.828 and 0.005, give $P(R^c) = 0.833$, so $P(F \mid R^c) = \frac{0.828}{0.833} \approx 0.994$.
> 3. $P(B \mid A) = \frac{0.495}{0.52}$, which is $\frac{99}{104} \approx 0.952$, or $1 - \frac{5}{104}$. It is the filter's precision. The 0.99, $P(A \mid B)$, is the detection rate, or recall.
> 4. The 0.99 is $P(A \mid B)$, the share of spam that is flagged; the sentence uses it as $P(B \mid A)$, the share of flagged emails that are spam. With 10 percent spam the two flagged paths are $0.99 \times 0.1 = 0.099$ and $0.05 \times 0.9 = 0.045$, so $P(A) = 0.144$ and $P(B \mid A) = \frac{0.099}{0.144}$, which is 0.6875, about 0.688. In 1,000 emails, 99 spam and 45 genuine ones are flagged.
> 5. The paths that end in a full tank are $0.4 \times 0.3 = 0.12$, $0.35 \times 0.6 = 0.21$ and $0.25 \times 0.5 = 0.125$, which add to 0.455. So the chance of regular, given a full tank, is $\frac{0.12}{0.455} \approx 0.264$.
> 6. Flu 0.9 and measles 0.1; under flu, rash 0.08 and no rash 0.92; under measles, rash 0.95 and no rash 0.05. The paths are 0.072 and 0.828 under flu, which add to 0.9, and 0.095 and 0.005 under measles, which add to 0.1; together they make 1. The rash paths are 0.072 and 0.095.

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
