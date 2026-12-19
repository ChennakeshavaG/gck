---
title: "[Draft] Prior, likelihood, posterior and evidence: Bayes' theorem for a hypothesis"
date: 2026-11-21
description: "The four names machine learning gives the parts of Bayes' theorem, what each one measures, why the posteriors of competing hypotheses add to 1, and how one word in an email moves the chance that it is spam from 30% to 77%."
---

A classifier gives each new case a class, such as spam or not spam for an email, from what is observed about it ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)). [Bayes' theorem](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/) is one way to make that choice: it turns the chance of the observation under each class into the chance of each class given the observation. Machine learning has a name for each part of the theorem, and the Naive Bayes classifier of week 5 is written in these names.

## The same theorem with new names

Bayes' theorem answers one kind of question: several explanations could be true, something has been observed, and the question is how probable each explanation is now. An email arrives that contains the word "offer". One explanation is "this email is spam", the other is "this email is not spam". Each is a **hypothesis** $H$: a statement that may be true or false, whose probability is wanted. A statement already known to be true, such as "the email contains offer", has no probability left to find, so it does not count as a hypothesis. What was observed is called the **evidence** $E$.

For one hypothesis $H$ and the evidence $E$, the theorem reads

$$
P(H \mid E) = \frac{P(E \mid H)\,P(H)}{P(E)}
$$

This is the formula of [Bayes' theorem: turning a conditional probability round](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/), $P(E_i \mid A)$, with the hypothesis $E_i$ renamed $H$ and the observed event $A$ renamed $E$. The letter $E$ changes role: there it named a hypothesis, here it names the evidence.

```figure
parts
Bayes' theorem for a hypothesis H and evidence E. The posterior, filled, is what the theorem computes; the other three parts are what it is computed from.
```

The **prior** $P(H)$ is the probability of the hypothesis before the evidence is seen. The **likelihood** $P(E \mid H)$ is the probability of the evidence if the hypothesis is true; it measures how well the hypothesis explains the evidence, since a hypothesis under which $E$ is common explains seeing $E$ well. The **posterior** $P(H \mid E)$ is the probability of the hypothesis after the evidence is seen, and it is what Bayes' theorem computes. The numerator still reverses the condition: the posterior has $H$ given $E$, the likelihood $E$ given $H$.

The **evidence probability** $P(E)$, often called simply the evidence, is the probability of the evidence over all the hypotheses together. With hypotheses $H_1, \dots, H_n$ that do not overlap and together cover $E$, it comes from [total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/), $P(E) = \sum_j P(E \mid H_j)\,P(H_j)$, so it does not depend on which hypothesis sits in the numerator: it is the same number for every one of them. Dividing by it scales the numerators so that the posteriors add to 1, and for that reason it is called a **normalising constant**. A weighted load balancer does the same with its weights: servers weighted 3 and 1 get $\frac{3}{4}$ and $\frac{1}{4}$ of the traffic, each weight divided by the total. The weights here are the numerators $P(E \mid H_j)\,P(H_j)$; the priors already add to 1 and need no dividing.

Two of the problems of [Bayes' theorem worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/02-bayes-theorem-worked-examples/), in these names:

| Part | Flu | Filter |
| --- | --- | --- |
| hypothesis $H$ | flu | not spam |
| evidence $E$ | rash | flagged |
| prior $P(H)$ | 0.9 | 0.5 |
| likelihood | 0.08 | 0.05 |
| $P(E)$ | 0.167 | 0.52 |
| posterior | 0.431 | $\frac{5}{104}$ |

When the hypothesis is a class, its prior is how common the class is, which is also called the **base rate**. In the rash example of [Bayes' theorem worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/02-bayes-theorem-worked-examples/) the base rate weighs nearly as much as the evidence, which is why flu keeps a posterior of 0.431.

The word "hypothesis" has a second sense in machine learning. In [The words of the textbook](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/08-the-words-of-the-textbook/) a hypothesis $h$ is a candidate function from input to prediction, one member of the hypothesis space. Here $H$ is a single statement that is true or false. The same formula scores both, and the training-data form further down uses the function sense.

## Posterior or likelihood

$P(H \mid E)$ can be read as the probability that the hypothesis is correct, given the evidence. That reading is right, and it is the posterior. The likelihood is the reverse conditional, $P(E \mid H)$: the probability of the evidence, given the hypothesis. The two hold the same letters, so they are easy to swap. On a table of counts they are shares of different groups.

```figure
rowcol
1,000 sick children, 900 with flu and 100 with measles. The same two cells, 72 and 95, give the likelihoods when divided by their row totals and the posteriors when divided by their column total. The likelihoods add to 1.03; the posteriors add to 1.
```

A likelihood is not a probability of the hypothesis. The likelihoods of the two hypotheses are shares of two different rows, so nothing makes them add to 1: for flu and measles they add to 1.03, and for the spam filter further down they add to 0.9. What does add to 1 is one row: of the 900 children with flu, 72 have a rash and 828 do not, and $0.08 + 0.92 = 1$. A large likelihood says that a hypothesis explains the evidence well. Whether the hypothesis is probable depends on its prior as well, which is why flu, with the small likelihood, still has a posterior of 0.431.

## The posteriors add to 1

For hypotheses $H_1, \dots, H_n$ that are [mutually exclusive](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/04-experiments-sample-spaces-and-events/), so that no two can be true together, and cover the evidence, so that every outcome in $E$ lies in exactly one of them, the posteriors add to 1:

$$
\sum_{i=1}^{n} P(H_i \mid E) = 1
$$

The reason is that the denominator is the sum of all the numerators:

$$
\begin{aligned}
&\textstyle\sum_i P(E \mid H_i)\,P(H_i) \\
&\quad = \textstyle\sum_i P(H_i \cap E) \\
&\quad = P(E)
\end{aligned}
$$

The first step is the [multiplication rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/) on each term. The second holds because the pieces $H_i \cap E$ do not overlap and together make up $E$, so their probabilities add to $P(E)$; [the proof of Bayes' theorem](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/) takes this step in full. Every posterior is its numerator divided by this same $P(E)$, so the posteriors add to $\frac{P(E)}{P(E)} = 1$. In the lower panel of the figure the rash column is cut into two shares, 0.431 and 0.569, and nothing is left over.

The condition is usually stated as "mutually exclusive and exhaustive": the hypotheses fill the whole sample space, the set of all possible outcomes, with no overlap. That is enough, and covering $E$ is enough too, as in the proof. If two hypotheses overlap, a case in both is counted twice and the sum can pass 1. If they leave part of $E$ uncovered, such as a third disease left off the list, the sum falls short of 1.

A classifier fits this exactly. Its hypotheses are the classes $C_1, \dots, C_n$, and its evidence is the feature vector $X$, the features of one case, one row of the data, written as a vector. [From operations to groups](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/01-from-operations-to-groups/) uses the same name for a column, one feature over every row; here it means a row. The classes are mutually exclusive and exhaustive, since every email is spam or not spam and never both, so

$$
\sum_{i=1}^{n} P(C_i \mid X) = 1
$$

with $P(X)$ as the normalising constant.

## A spam filter and the word "offer"

A spam filter's numbers are counted from a training corpus, a collection of past emails already labelled spam or not spam ([What real data looks like](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/)). Call spam $H_1$, not spam (also called [ham](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/)) $H_2$, and "contains the word offer" $E$. The corpus gives:

- $P(H_1) = 0.3$: 30% of all emails are spam.
- $P(H_2) = 0.7$: the rest, since there are only two classes.
- $P(E \mid H_1) = 0.8$: 80% of spam emails contain "offer".
- $P(E \mid H_2) = 0.1$: 10% of other emails contain it.

The question is the probability that an email is spam given that it contains "offer", which is $P(H_1 \mid E)$, a posterior. Work it out before reading on.

[Independent events, worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/) also had a spam problem with the word "offer", but a different one: two features, "offer" with probability 0.6 and a suspicious link with 0.4, independent over all mail, used to practise independent events. The two problems share only the word. That post also has a 0.24, the chance that an email holds both "offer" and a link; the 0.24 below is a different number, the chance that an email is spam and holds "offer".

```figure
emails
1,000 emails at the filter's numbers, one square for every 10. Filled squares contain "offer": 24 of the 30 spam squares and 7 of the 70 others. Of the 31 filled squares, 24 are spam.
```

The denominator is $P(E)$, by total probability:

$$
\begin{aligned}
P(E) &= P(E \mid H_1)\,P(H_1) \\
&\quad + P(E \mid H_2)\,P(H_2) \\
&= 0.8 \times 0.3 + 0.1 \times 0.7 \\
&= 0.24 + 0.07 = 0.31
\end{aligned}
$$

and the posterior is

$$
\begin{aligned}
P(H_1 \mid E) &= \frac{P(E \mid H_1)\,P(H_1)}{P(E)} \\
&= \frac{0.24}{0.31} = \frac{24}{31} \\
&\approx 0.774
\end{aligned}
$$

The other posterior is $P(H_2 \mid E) = \frac{7}{31} \approx 0.226$, and the two add to 1.

```figure
update
The calculation drawn on one bar whose whole length is 1. Each part is multiplied by its likelihood, which leaves 0.31 of the bar, then divided by 0.31 so the parts fill the bar again. Spam grows from 0.3 to 0.774.
```

The prior of 30% becomes a posterior of 77%. What moves it is the ratio of the two likelihoods, $0.8 / 0.1 = 8$: the word "offer" turns up eight times as often in spam as in other email. The odds of spam are its probability over the probability of not spam: 0.3 to 0.7 before the evidence, written 3 to 7, and 24 to 7 after it, eight times as much.

The demo draws the 1,000 emails at these numbers, and its three sliders set the prior and the two likelihoods. Spam squares are blue and fill the grid from the left; the others are orange. Bright squares contain "offer" and dim ones do not. The posterior is the share of blue among the bright squares. The squares are rounded to whole emails, so at very small settings their count can differ a little from the posterior printed above them. Before moving anything, predict: with the prior pushed down to 1% and the likelihoods left at 0.8 and 0.1, is an email with "offer" more likely spam or not?

```js canvas title="Prior and likelihoods on 1,000 emails" size=340x420 hide-code
// 1,000 emails, one small square each. The three sliders set the prior
// P(spam), the likelihood P(offer | spam) and the likelihood
// P(offer | not spam). Bright squares contain the word "offer", dim ones
// do not. Spam is blue and fills the grid from the left, column by
// column; not spam is orange. The posterior P(spam | offer) is the share
// of the bright squares that are blue.
var vals = [0.30, 0.80, 0.10];     // start at the filter's numbers
var NAMES = ['P(spam)', 'P(offer | spam)', 'P(offer | not spam)'];
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', OFF = '#4a4e5c';
var SPAM = '#7895d8', SPAM_DIM = '#33405f', HAM = '#f2a65a', HAM_DIM = '#54483c';
var KNOB = [SPAM, SPAM, HAM];      // each slider in the colour of what it changes
//
// Layout, in canvas units. The grid is 40 columns by 25 rows of 8-unit cells.
var COLS = 40, ROWS = 25, CELL = 8, SQ = 6.5, GX = 10, GY = 56;
var TRACKS = [306, 354, 402], TL = 24, TR = 316;
//
// Probabilities run from 0.01 to 0.99 in steps of 0.01.
function knobX(v) { return TL + (v - 0.01) / 0.98 * (TR - TL); }
function valueAt(x) {
  var v = Math.round(((x - TL) / (TR - TL)) * 98 + 1) / 100;
  return Math.max(0.01, Math.min(0.99, v));
}
//
function draw() {
  var p = vals[0], l1 = vals[1], l2 = vals[2];
  // Whole emails for the picture.
  var spam = Math.round(1000 * p);
  var spamOffer = Math.round(spam * l1);
  var hamOffer = Math.round((1000 - spam) * l2);
  // The posterior itself, from the probabilities, not the rounded counts.
  var post = p * l1 / (p * l1 + (1 - p) * l2);
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.font = '15px monospace';
  ctx.fillStyle = TEXT;
  // The posterior is never exactly 0 or 1 here, so the ends are not
  // printed as 0.000 or 1.000, which would read as certainty.
  var shown = post > 0.9995 ? '> 0.999' : post < 0.0005 ? '< 0.001' : '= ' + post.toFixed(3);
  ctx.fillText('P(spam | offer) ' + shown, 10, 22);
  ctx.font = '13px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('offer: ' + spamOffer + ' spam of ' + (spamOffer + hamOffer) + ' emails', 10, 42);
  // The grid: spam with offer, spam without, not spam with, not spam without.
  for (var k = 0; k < 1000; k++) {
    var c = Math.floor(k / ROWS), r = k % ROWS;
    if (k < spamOffer) ctx.fillStyle = SPAM;
    else if (k < spam) ctx.fillStyle = SPAM_DIM;
    else if (k < spam + hamOffer) ctx.fillStyle = HAM;
    else ctx.fillStyle = HAM_DIM;
    ctx.fillRect(GX + c * CELL, GY + r * CELL, SQ, SQ);
  }
  ctx.font = '12px monospace';
  ctx.fillStyle = SPAM;
  ctx.fillText('spam from the left', 10, GY + ROWS * CELL + 14);
  ctx.textAlign = 'right';
  ctx.fillStyle = HAM;
  ctx.fillText('not spam', 330, GY + ROWS * CELL + 14);
  // The three sliders, each with its name and value above the track.
  for (var i = 0; i < 3; i++) {
    var y = TRACKS[i];
    ctx.textAlign = 'left';
    ctx.font = '13px monospace';
    ctx.fillStyle = KNOB[i];
    ctx.fillText(NAMES[i] + ' = ' + vals[i].toFixed(2), TL - 14, y - 14);
    ctx.strokeStyle = OFF;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(TL, y); ctx.lineTo(TR, y); ctx.stroke();
    ctx.fillStyle = KNOB[i];
    ctx.beginPath(); ctx.arc(knobX(vals[i]), y, 9, 0, Math.PI * 2); ctx.fill();
  }
}
//
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var pt = e.touches ? e.touches[0] : e;
  return {
    x: (pt.clientX - rect.left) * (w / rect.width),
    y: (pt.clientY - rect.top) * (h / rect.height),
  };
}
// Each slider takes touches in a band 48 units tall around its track.
function sliderAt(pos) {
  for (var i = 0; i < 3; i++) if (Math.abs(pos.y - TRACKS[i]) < 24) return i;
  return -1;
}
//
var active = -1, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  active = sliderAt(pos);
  if (active < 0) return;    // a touch elsewhere still scrolls the page
  e.preventDefault();
  vals[active] = valueAt(pos.x);
  draw();
}
function move(e) {
  if (active < 0) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  vals[active] = valueAt(getPos(e).x);
  draw();
}
function release() { active = -1; }
//
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
// On the window, so a mouse drag past the canvas edge still moves the knob.
addListener(window, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);
//
draw();
```

At a prior of 1% the posterior falls to about 0.075: of 1,000 emails, 8 spam emails contain "offer" against 99 others. Spam is so rare that the few false alarms among the many good emails outnumber the hits, even with a strong word. Moving $P(\text{offer} \mid \text{not spam})$ up to equal $P(\text{offer} \mid \text{spam})$ makes the word worthless: both kinds of email contain it equally often, and the posterior falls back to the prior. A prior of 0.5 with likelihoods 0.99 and 0.05 gives the numbers of the filter in [Bayes' theorem worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/02-bayes-theorem-worked-examples/), where an email flagged as spam is spam with probability about 0.95.

## The training-data form

Machine learning often writes the theorem with $h$ and $D$:

$$
P(h \mid D) = \frac{P(D \mid h)\,P(h)}{P(D)}
$$

Here $h$ is a hypothesis in the function sense, one candidate model, and $D$ is the training data. $P(h)$ is the prior of $h$, its probability before the training data is seen. $P(D \mid h)$ is the likelihood of the training data: how probable this data would be if $h$ were the right hypothesis. $P(h \mid D)$ is the posterior of $h$ given the training data. $P(D)$ is the evidence, also called the marginal probability of the data. The table of past weather in [Bayes' theorem from a table of counts](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/) is such a $D$.

A **joint probability** is the chance of two or more events together, such as $P(\text{spam} \cap \text{offer}) = 0.24$; that post writes one with a comma, as $P(\text{Sunny}, \text{Yes})$. A **marginal probability** is the chance of one event over all cases of the others: $P(\text{offer}) = 0.24 + 0.07 = 0.31$ counts the emails with "offer", spam or not. On a table of counts a marginal probability is a row or column total over the grand total, and the name comes from those totals, written in the margins of the table. In the emails figure it is the 31 filled squares of 100.

Since $P(D)$ is the same for every $h$, it is often dropped:

$$
P(h \mid D) \propto P(D \mid h)\,P(h)
$$

The sign $\propto$ reads "is proportional to": the two sides are equal up to one factor, here $\frac{1}{P(D)}$, that is the same for every $h$. So to find the most probable hypothesis, only the numerators need comparing. For the spam filter, 0.24 for spam against 0.07 for not spam picks spam without working out 0.31, and dividing both by 0.31 would not change which is larger. [Bayes' theorem from a table of counts](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/) uses this on a table of past data.

## Where this leads

These four names are the words of the Naive Bayes classifier, used in spam filtering, sentiment analysis (deciding whether a review is positive or negative), sorting documents into categories and medical diagnosis. [Conditional independence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/) introduces it, and [The Naive Bayes classifier](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/) of week 5 builds it.

## One theorem, many letters

Each form of the theorem uses its own letters for the same two roles, the hypothesis and the evidence. Each row writes the posterior of one form:

| Form | The posterior |
| --- | --- |
| week 3 | $P(A_i \mid B)$ |
| post 01, managers in 02 | $P(E_i \mid A)$ |
| spam filter in 02 | $P(B^c \mid A)$ |
| four names | $P(H \mid E)$ |
| training data | $P(h \mid D)$ |
| classes | $P(C_i \mid X)$ |
| features | $P(Y \mid X_1, \dots, X_n)$ |

Two letters change role. $E$ is a hypothesis in post 01 and the evidence in this form. $B$ is the evidence in week 3, but in the spam filter of post 02 it is the hypothesis "spam", with $A$, "flagged", as the evidence. Read a formula by role: in the posterior, the letter before the bar is the hypothesis and the letter after it is the evidence. The last row is the form of [Conditional independence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/) and week 5: $Y$ is the class (one class is written $Y = y_k$), and $X_1, \dots, X_n$ are the separate features that make up the feature vector $X$.

## What to remember

- Prior $P(H)$: belief in the hypothesis before the evidence. Likelihood $P(E \mid H)$: how probable the evidence is if the hypothesis is true. Posterior $P(H \mid E)$: belief after the evidence. Evidence $P(E)$: the probability of the evidence over all hypotheses, the same for each.
- The posterior is the probability that the hypothesis is right, given the evidence. The likelihood is the reverse conditional.
- Likelihoods of different hypotheses need not add to 1. Posteriors of mutually exclusive hypotheses that cover the evidence do, because $P(E)$ is the sum of the numerators.
- When the hypothesis is a class, the prior is the base rate. A small base rate can keep the posterior small even when the evidence points strongly.
- "Offer": a prior of 0.3 becomes a posterior of $\frac{24}{31} \approx 0.774$.
- $P(h \mid D) \propto P(D \mid h)\,P(h)$: to pick the most probable hypothesis, compare the numerators.

## Test yourself

1. A filter learns from its corpus that 20% of emails are spam, that 50% of spam contains the word "free", and that 5% of other emails do. Find the probability that an email containing "free" is spam.
2. In the managers example, take $H$ as "Z becomes manager" and $E$ as "the bonus scheme is introduced". Name the prior, the likelihood, the evidence probability and the posterior, with their values.
3. Find the error: "The likelihoods $P(\text{offer} \mid \text{spam}) = 0.8$ and $P(\text{offer} \mid \text{not spam}) = 0.1$ add to 0.9, not 1, so one of them is wrong."
4. Three classes have priors 0.5, 0.3 and 0.2, and the evidence has likelihoods 0.1, 0.4 and 0.3 under them. Which class is most probable? Answer without working out $P(E)$, then find its posterior.
5. In the binary channel of [week 3](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/08-the-binary-channel/), $P(\text{1 sent} \mid \text{1 received})$ is $0.95 \times 0.4$ divided by $0.44$. Which number is the prior, which the likelihood, and which the evidence probability?
6. Draw the three bars of the spam calculation from memory for a prior of 0.5 and likelihoods 0.99 and 0.05, with the numbers on each.

> **Answers.**
>
> 1. The numerators are $0.5 \times 0.2 = 0.1$ for spam and $0.05 \times 0.8 = 0.04$ for the rest, so $P(\text{free}) = 0.14$ and the posterior is $\frac{0.1}{0.14} = \frac{5}{7} \approx 0.714$.
> 2. Prior $P(E_3) = \frac{1}{3}$, likelihood $P(A \mid E_3) = \frac{4}{5}$, evidence probability $P(A) = \frac{23}{45}$, posterior $P(E_3 \mid A) = \frac{12}{23} \approx 0.522$.
> 3. Nothing is wrong. The two likelihoods are shares of different groups, spam and not spam, so they have no reason to add to 1. What adds to 1 is one group: of the spam emails, 80% contain "offer" and 20% do not, and $0.8 + 0.2 = 1$. The posteriors, $\frac{24}{31}$ and $\frac{7}{31}$, add to 1 as well.
> 4. The numerators are $0.05$, $0.12$ and $0.06$, so the second class is the most probable. $P(E) = 0.23$, and its posterior is $\frac{0.12}{0.23} = \frac{12}{23} \approx 0.522$.
> 5. The hypothesis is "1 sent" and the evidence "1 received". The prior is $P(\text{1 sent}) = 0.4$, the likelihood $P(\text{1 received} \mid \text{1 sent}) = 0.95$, and the evidence probability $P(\text{1 received}) = 0.44$. The posterior is $\frac{0.38}{0.44} \approx 0.864$.
> 6. Prior: spam 0.5 and not spam 0.5, half the bar each. Times the likelihoods: spam 0.495, not spam 0.025, together 0.52 of the bar. Divided by 0.52: spam $\frac{99}{104} \approx 0.952$, not spam $\frac{5}{104} \approx 0.048$.

## Figures

```html figure=parts
<svg viewBox="0 0 300 160" role="img" aria-label="The formula P of H given E equals P of E given H times P of H, over P of E, with each part boxed and named. The posterior, P of H given E, is the belief after E; the likelihood, P of E given H, is the chance of E if H is true; the prior, P of H, is the belief before E; the evidence, P of E, is the same for every H.">
  <style>.parts-on { fill: var(--accent); } .parts-onnum { fill: var(--bg); } .parts-bar { stroke: var(--fg); stroke-width: 1.5; fill: none; }</style>
  <text class="fig-text" x="176" y="28" text-anchor="end">likelihood</text>
  <text class="fig-note" x="176" y="42" text-anchor="end">E if H is true</text>
  <text class="fig-text" x="188" y="28">prior</text>
  <text class="fig-note" x="188" y="42">before E</text>
  <rect class="fig-box" x="112" y="50" width="64" height="24" rx="3"/>
  <text class="fig-text" x="144" y="66" text-anchor="middle">P(E | H)</text>
  <rect class="fig-box" x="188" y="50" width="44" height="24" rx="3"/>
  <text class="fig-text" x="210" y="66" text-anchor="middle">P(H)</text>
  <path class="parts-bar" d="M108 86 H236"/>
  <rect class="parts-on" x="16" y="74" width="64" height="24" rx="3"/>
  <text class="fig-text parts-onnum" x="48" y="90" text-anchor="middle">P(H | E)</text>
  <text class="fig-text" x="94" y="90" text-anchor="middle">=</text>
  <rect class="fig-box" x="150" y="98" width="44" height="24" rx="3"/>
  <text class="fig-text" x="172" y="114" text-anchor="middle">P(E)</text>
  <text class="fig-text" x="48" y="114" text-anchor="middle">posterior</text>
  <text class="fig-note" x="48" y="128" text-anchor="middle">after E</text>
  <text class="fig-text" x="172" y="138" text-anchor="middle">evidence</text>
  <text class="fig-note" x="172" y="152" text-anchor="middle">same for every H</text>
</svg>
```

```html figure=rowcol
<svg viewBox="0 0 300 270" role="img" aria-label="A table of 1,000 sick children drawn twice. Flu: 72 with a rash, 900 in all. Measles: 95 with a rash, 100 in all. In all, 167 have a rash. Top, the likelihoods as shares of rows: 72 of 900 is 0.08 and 95 of 100 is 0.95. Bottom, the posteriors as shares of the rash column: 72 of 167 is 0.431 and 95 of 167 is 0.569.">
  <style>.rowcol-on { fill: var(--accent); } .rowcol-onnum { fill: var(--bg); } .rowcol-out { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="14">likelihood: a share of a row</text>
  <text class="fig-note" x="122" y="38" text-anchor="middle">rash</text>
  <text class="fig-note" x="192" y="38" text-anchor="middle">total</text>
  <path class="fig-line" d="M8 44 H228"/>
  <rect class="rowcol-on" x="94" y="47" width="56" height="15" rx="3"/>
  <rect class="rowcol-on" x="94" y="67" width="56" height="15" rx="3"/>
  <rect class="rowcol-out" x="4" y="45" width="224" height="18" rx="3"/>
  <rect class="rowcol-out" x="4" y="66" width="224" height="18" rx="3"/>
  <text class="fig-note" x="12" y="58">flu</text>
  <text class="fig-text rowcol-onnum" x="122" y="58" text-anchor="middle">72</text>
  <text class="fig-text" x="192" y="58" text-anchor="middle">900</text>
  <text class="fig-note" x="12" y="79">measles</text>
  <text class="fig-text rowcol-onnum" x="122" y="79" text-anchor="middle">95</text>
  <text class="fig-text" x="192" y="79" text-anchor="middle">100</text>
  <path class="fig-line" d="M8 88 H228"/>
  <text class="fig-note" x="122" y="102" text-anchor="middle">167</text>
  <text class="fig-note" x="192" y="102" text-anchor="middle">1,000</text>
  <text class="fig-text" x="8" y="124">72/900 = 0.08</text>
  <text class="fig-text" x="150" y="124">95/100 = 0.95</text>
  <text class="fig-text" x="8" y="150">posterior: a share of a column</text>
  <text class="fig-note" x="122" y="174" text-anchor="middle">rash</text>
  <text class="fig-note" x="192" y="174" text-anchor="middle">total</text>
  <path class="fig-line" d="M8 180 H228"/>
  <rect class="rowcol-on" x="94" y="183" width="56" height="15" rx="3"/>
  <rect class="rowcol-on" x="94" y="203" width="56" height="15" rx="3"/>
  <text class="fig-note" x="12" y="194">flu</text>
  <text class="fig-text rowcol-onnum" x="122" y="194" text-anchor="middle">72</text>
  <text class="fig-note" x="192" y="194" text-anchor="middle">900</text>
  <text class="fig-note" x="12" y="215">measles</text>
  <text class="fig-text rowcol-onnum" x="122" y="215" text-anchor="middle">95</text>
  <text class="fig-note" x="192" y="215" text-anchor="middle">100</text>
  <path class="fig-line" d="M8 224 H228"/>
  <text class="fig-text" x="122" y="238" text-anchor="middle">167</text>
  <text class="fig-note" x="192" y="238" text-anchor="middle">1,000</text>
  <rect class="rowcol-out" x="91" y="181" width="62" height="63" rx="3"/>
  <text class="fig-text" x="8" y="264">72/167 = 0.431</text>
  <text class="fig-text" x="150" y="264">95/167 = 0.569</text>
</svg>
```

```html figure=emails
<svg viewBox="0 0 300 166" role="img" aria-label="100 squares, each standing for 10 emails. 30 squares are spam, and 24 of them are filled because those emails contain offer. 70 squares are not spam, and 7 of them are filled. Of the 31 filled squares, 24 are spam, so P(spam given offer) is 24 of 31.">
  <style>.emails-on { fill: var(--accent); } .emails-off { fill: var(--surface); stroke: var(--muted); }</style>
  <text class="fig-note" x="8" y="12">filled: contains offer</text>
  <text class="fig-text" x="53" y="28" text-anchor="middle">spam 30</text>
  <text class="fig-text" x="193" y="28" text-anchor="middle">not spam 70</text>
  <g data-count="100"><rect class="emails-on" x="15" y="36" width="11" height="11" data-item/><rect class="emails-on" x="15" y="49" width="11" height="11" data-item/><rect class="emails-on" x="15" y="62" width="11" height="11" data-item/><rect class="emails-on" x="15" y="75" width="11" height="11" data-item/><rect class="emails-on" x="15" y="88" width="11" height="11" data-item/><rect class="emails-on" x="28" y="36" width="11" height="11" data-item/><rect class="emails-on" x="28" y="49" width="11" height="11" data-item/><rect class="emails-on" x="28" y="62" width="11" height="11" data-item/><rect class="emails-on" x="28" y="75" width="11" height="11" data-item/><rect class="emails-on" x="28" y="88" width="11" height="11" data-item/><rect class="emails-on" x="41" y="36" width="11" height="11" data-item/><rect class="emails-on" x="41" y="49" width="11" height="11" data-item/><rect class="emails-on" x="41" y="62" width="11" height="11" data-item/><rect class="emails-on" x="41" y="75" width="11" height="11" data-item/><rect class="emails-on" x="41" y="88" width="11" height="11" data-item/><rect class="emails-on" x="54" y="36" width="11" height="11" data-item/><rect class="emails-on" x="54" y="49" width="11" height="11" data-item/><rect class="emails-on" x="54" y="62" width="11" height="11" data-item/><rect class="emails-on" x="54" y="75" width="11" height="11" data-item/><rect class="emails-on" x="54" y="88" width="11" height="11" data-item/><rect class="emails-on" x="67" y="36" width="11" height="11" data-item/><rect class="emails-on" x="67" y="49" width="11" height="11" data-item/><rect class="emails-on" x="67" y="62" width="11" height="11" data-item/><rect class="emails-on" x="67" y="75" width="11" height="11" data-item/><rect class="emails-off" x="67" y="88" width="11" height="11" data-item/><rect class="emails-off" x="80" y="36" width="11" height="11" data-item/><rect class="emails-off" x="80" y="49" width="11" height="11" data-item/><rect class="emails-off" x="80" y="62" width="11" height="11" data-item/><rect class="emails-off" x="80" y="75" width="11" height="11" data-item/><rect class="emails-off" x="80" y="88" width="11" height="11" data-item/><rect class="emails-on" x="103" y="36" width="11" height="11" data-item/><rect class="emails-on" x="103" y="49" width="11" height="11" data-item/><rect class="emails-on" x="103" y="62" width="11" height="11" data-item/><rect class="emails-on" x="103" y="75" width="11" height="11" data-item/><rect class="emails-on" x="103" y="88" width="11" height="11" data-item/><rect class="emails-on" x="116" y="36" width="11" height="11" data-item/><rect class="emails-on" x="116" y="49" width="11" height="11" data-item/><rect class="emails-off" x="116" y="62" width="11" height="11" data-item/><rect class="emails-off" x="116" y="75" width="11" height="11" data-item/><rect class="emails-off" x="116" y="88" width="11" height="11" data-item/><rect class="emails-off" x="129" y="36" width="11" height="11" data-item/><rect class="emails-off" x="129" y="49" width="11" height="11" data-item/><rect class="emails-off" x="129" y="62" width="11" height="11" data-item/><rect class="emails-off" x="129" y="75" width="11" height="11" data-item/><rect class="emails-off" x="129" y="88" width="11" height="11" data-item/><rect class="emails-off" x="142" y="36" width="11" height="11" data-item/><rect class="emails-off" x="142" y="49" width="11" height="11" data-item/><rect class="emails-off" x="142" y="62" width="11" height="11" data-item/><rect class="emails-off" x="142" y="75" width="11" height="11" data-item/><rect class="emails-off" x="142" y="88" width="11" height="11" data-item/><rect class="emails-off" x="155" y="36" width="11" height="11" data-item/><rect class="emails-off" x="155" y="49" width="11" height="11" data-item/><rect class="emails-off" x="155" y="62" width="11" height="11" data-item/><rect class="emails-off" x="155" y="75" width="11" height="11" data-item/><rect class="emails-off" x="155" y="88" width="11" height="11" data-item/><rect class="emails-off" x="168" y="36" width="11" height="11" data-item/><rect class="emails-off" x="168" y="49" width="11" height="11" data-item/><rect class="emails-off" x="168" y="62" width="11" height="11" data-item/><rect class="emails-off" x="168" y="75" width="11" height="11" data-item/><rect class="emails-off" x="168" y="88" width="11" height="11" data-item/><rect class="emails-off" x="181" y="36" width="11" height="11" data-item/><rect class="emails-off" x="181" y="49" width="11" height="11" data-item/><rect class="emails-off" x="181" y="62" width="11" height="11" data-item/><rect class="emails-off" x="181" y="75" width="11" height="11" data-item/><rect class="emails-off" x="181" y="88" width="11" height="11" data-item/><rect class="emails-off" x="194" y="36" width="11" height="11" data-item/><rect class="emails-off" x="194" y="49" width="11" height="11" data-item/><rect class="emails-off" x="194" y="62" width="11" height="11" data-item/><rect class="emails-off" x="194" y="75" width="11" height="11" data-item/><rect class="emails-off" x="194" y="88" width="11" height="11" data-item/><rect class="emails-off" x="207" y="36" width="11" height="11" data-item/><rect class="emails-off" x="207" y="49" width="11" height="11" data-item/><rect class="emails-off" x="207" y="62" width="11" height="11" data-item/><rect class="emails-off" x="207" y="75" width="11" height="11" data-item/><rect class="emails-off" x="207" y="88" width="11" height="11" data-item/><rect class="emails-off" x="220" y="36" width="11" height="11" data-item/><rect class="emails-off" x="220" y="49" width="11" height="11" data-item/><rect class="emails-off" x="220" y="62" width="11" height="11" data-item/><rect class="emails-off" x="220" y="75" width="11" height="11" data-item/><rect class="emails-off" x="220" y="88" width="11" height="11" data-item/><rect class="emails-off" x="233" y="36" width="11" height="11" data-item/><rect class="emails-off" x="233" y="49" width="11" height="11" data-item/><rect class="emails-off" x="233" y="62" width="11" height="11" data-item/><rect class="emails-off" x="233" y="75" width="11" height="11" data-item/><rect class="emails-off" x="233" y="88" width="11" height="11" data-item/><rect class="emails-off" x="246" y="36" width="11" height="11" data-item/><rect class="emails-off" x="246" y="49" width="11" height="11" data-item/><rect class="emails-off" x="246" y="62" width="11" height="11" data-item/><rect class="emails-off" x="246" y="75" width="11" height="11" data-item/><rect class="emails-off" x="246" y="88" width="11" height="11" data-item/><rect class="emails-off" x="259" y="36" width="11" height="11" data-item/><rect class="emails-off" x="259" y="49" width="11" height="11" data-item/><rect class="emails-off" x="259" y="62" width="11" height="11" data-item/><rect class="emails-off" x="259" y="75" width="11" height="11" data-item/><rect class="emails-off" x="259" y="88" width="11" height="11" data-item/><rect class="emails-off" x="272" y="36" width="11" height="11" data-item/><rect class="emails-off" x="272" y="49" width="11" height="11" data-item/><rect class="emails-off" x="272" y="62" width="11" height="11" data-item/><rect class="emails-off" x="272" y="75" width="11" height="11" data-item/><rect class="emails-off" x="272" y="88" width="11" height="11" data-item/></g>
  <text class="fig-note" x="53" y="116" text-anchor="middle">24 of 30</text>
  <text class="fig-note" x="193" y="116" text-anchor="middle">7 of 70</text>
  <text class="fig-text" x="8" y="140">with offer: 24 + 7 = 31</text>
  <text class="fig-text" x="8" y="158">spam among them: 24 of 31</text>
</svg>
```

```html figure=update
<svg viewBox="0 0 300 198" role="img" aria-label="Three bars, each of whole length 1. Prior: spam 0.3, not spam 0.7. Times the likelihoods 0.8 and 0.1: spam 0.24, not spam 0.07, together 0.31 of the bar. Divided by 0.31: spam 0.774, not spam 0.226, which fill the bar again.">
  <style>.update-frame { fill: none; stroke: var(--muted); stroke-dasharray: 3 3; } .update-spam { fill: var(--accent); } .update-ns { fill: var(--surface); stroke: var(--fg); } .update-onnum { fill: var(--bg); }</style>
  <text class="fig-text" x="8" y="14">1  prior</text>
  <rect class="update-frame" x="20" y="22" width="260" height="22"/>
  <rect class="update-spam" x="20" y="22" width="78" height="22" data-value="30" data-dim="w"/>
  <rect class="update-ns" x="98" y="22" width="182" height="22" data-value="70" data-dim="w"/>
  <text class="fig-text update-onnum" x="59" y="37" text-anchor="middle">spam 0.3</text>
  <text class="fig-note" x="189" y="37" text-anchor="middle">not spam 0.7</text>
  <text class="fig-text" x="8" y="66">2  times likelihood 0.8 and 0.1</text>
  <rect class="update-frame" x="20" y="74" width="260" height="22"/>
  <rect class="update-spam" x="20" y="74" width="62.4" height="22" data-value="24" data-dim="w"/>
  <rect class="update-ns" x="82.4" y="74" width="18.2" height="22" data-value="7" data-dim="w"/>
  <text class="fig-text update-onnum" x="51.2" y="89" text-anchor="middle">0.24</text>
  <text class="fig-note" x="107" y="89">0.07</text>
  <text class="fig-note" x="8" y="114">0.24 + 0.07 = 0.31 = P(offer)</text>
  <text class="fig-text" x="8" y="144">3  divide by 0.31</text>
  <rect class="update-frame" x="20" y="152" width="260" height="22"/>
  <rect class="update-spam" x="20" y="152" width="201.3" height="22" data-value="77.4" data-dim="w"/>
  <rect class="update-ns" x="221.3" y="152" width="58.7" height="22" data-value="22.6" data-dim="w"/>
  <text class="fig-text update-onnum" x="120.65" y="167" text-anchor="middle">spam 0.774</text>
  <text class="fig-note" x="250.65" y="167" text-anchor="middle">0.226</text>
  <text class="fig-note" x="8" y="192">0.774 + 0.226 = 1</text>
</svg>
```
