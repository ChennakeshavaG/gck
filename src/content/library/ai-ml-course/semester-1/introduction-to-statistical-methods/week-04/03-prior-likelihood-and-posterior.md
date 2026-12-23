---
title: "Prior, likelihood, posterior and evidence: Bayes' theorem for a hypothesis"
date: 2026-11-21
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "The names machine learning gives the parts of Bayes' theorem, what each measures, why posteriors add to 1, one word moving the chance of spam from 30 to 77 percent, and choosing a hypothesis with MAP or maximum likelihood."
---

A [classifier](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) gives a new case a [class](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/), such as spam or not spam, from what is observed about it. The observations are the [features](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/). The question is: given the features, which class is most probable?

[Bayes' theorem](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/) turns that question around. From the chance of the observation under each class, it gives the chance of each class given the observation. Machine learning names each part of the theorem. The [Naive Bayes classifier](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/) is written in those names. This post works through them, mainly with one example, an email containing the word "offer".

## The four names

Suppose you are building a spam filter. An email arrives containing the word "offer". Two explanations could be true: the email is spam, or it is not spam. You have data on how often each explanation produces an email like this one. Bayes' theorem tells you how probable each explanation is, now that you have seen the evidence.

A **hypothesis** $H$ is a statement that may be true or false, whose probability you want to find. "This email is spam" is a hypothesis. A statement already known to be true, like "the email contains offer", is not one: there is no probability left to find. The **evidence** $E$ is what was observed.

The theorem needs $P(H) > 0$ and $P(E) > 0$, the same [conditions as the general form](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/):

$$
P(H \mid E)
= \frac{P(E \mid H)\,P(H)}{P(E)}
$$

Each part has a name.

```figure
parts
The formula with each part boxed and named. The posterior, filled, is what the theorem computes.
```

**Prior**, $P(H)$: the probability of the hypothesis before the evidence is seen. In the spam example, the fraction of all emails that are spam, before you look at any words.

**Likelihood**, $P(E \mid H)$: the probability of the evidence if the hypothesis is true. It measures how well the hypothesis explains the evidence. If $E$ is common under $H$, then seeing $E$ is no surprise.

**Posterior**, $P(H \mid E)$: the probability of the hypothesis after the evidence is seen. This is what the theorem computes.

**Evidence probability**, $P(E)$, often called just "the evidence": the probability of the evidence over all hypotheses together. When the hypotheses $H_1, \dots, H_n$ do not overlap and together cover $E$, the [law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/) gives it:

$$
P(E) = \sum_{j=1}^{n}
  P(E \mid H_j)\,P(H_j)
$$

This is the same number whichever hypothesis is on top of the fraction. Dividing by it scales the tops so the posteriors add to 1. For that reason it is called a **normalising constant**.

An analogy: a weighted load balancer that sends traffic to two servers weighted 3 and 1 gives them $\frac{3}{4}$ and $\frac{1}{4}$ of the traffic, each weight over the total. The weights here are the tops $P(E \mid H_j)\,P(H_j)$, not the priors themselves. The priors over all cases already add to 1 on their own.

Notice the reversal. The posterior is $H$ given $E$: the probability of the hypothesis, given what was observed. The likelihood is $E$ given $H$: the probability of the observation, given the hypothesis. Same letters, opposite direction.

### Naming the parts of problems you have seen

The flu and rash problem and the spam filter from the [word problems post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/02-bayes-theorem-worked-examples/) are the same theorem under these names. As a reminder for the flu problem: 90 percent of sick children have flu, 10 percent have measles, with no other illness possible. A rash appears with probability 0.08 for flu and 0.95 for measles.

| Part | Flu | Filter |
| --- | --- | --- |
| hypothesis $H$ | flu | not spam |
| evidence $E$ | rash | flagged |
| prior $P(H)$ | 0.9 | 0.5 |
| likelihood | 0.08 | 0.05 |
| $P(E)$ | 0.167 | 0.52 |
| posterior | 0.431 | $\frac{5}{104}$ |

The prior is sometimes called the **base rate** when the hypothesis is a class. It is how common the class is in the population. In the flu problem, the base rate weighs nearly as much as the evidence: flu is 9 times as common as measles, while a rash is about 12 times as likely with measles. Those two forces partly cancel, leaving flu with a posterior of 0.431.

### Two senses of "hypothesis"

The word "hypothesis" has a different meaning [in the textbook sense](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/08-the-words-of-the-textbook/): a candidate function $h$ that maps an input to a prediction, one member of the hypothesis space. Here, $H$ is simply one statement, true or false. The same formula scores both. The training-data form below uses the function sense.

## Posterior or likelihood

Can $P(H \mid E)$ be read as the probability that the hypothesis is correct, given the evidence? Yes, and that is exactly what the posterior is. The likelihood, $P(E \mid H)$, is the reverse: the probability of the evidence if the hypothesis is true.

Because the same two letters appear in both, it is easy to swap them. A table of counts makes the difference concrete: likelihoods and posteriors are shares of different groups.

```figure
rowcol
One thousand sick children: likelihoods as shares of rows, posteriors as shares of the rash column.
```

The same two cells, 72 and 95, give both. Over their row totals, 900 and 100, they are the likelihoods 0.08 and 0.95. Over the rash column total, 167, they are the posteriors 0.431 and 0.569.

A likelihood is not a probability of the hypothesis. Likelihoods of different hypotheses are shares of different rows, and there is no reason they should add to 1. For flu and measles, $0.08 + 0.95 = 1.03$. In the "offer" filter below, $0.8 + 0.1 = 0.9$. What does add to 1 is one row: of the 900 flu children, 72 have a rash and 828 do not, so $0.08 + 0.92 = 1$.

A large likelihood means the hypothesis explains the evidence well. But whether the hypothesis is probable depends on the prior too. Flu has the smaller likelihood and still ends up with a posterior of 0.431, because its base rate is so high.

## The posteriors add to 1

When the hypotheses $H_1, \dots, H_n$ are [mutually exclusive](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/) (no two true at the same time), every outcome in $E$ belongs to exactly one of them, and $P(E) > 0$, the posteriors add to 1:

$$
\sum_{i=1}^{n} P(H_i \mid E) = 1
$$

The reason is that the denominator $P(E)$ is the sum of all the numerators:

$$
\begin{aligned}
&\textstyle\sum_i
  P(E \mid H_i)\,P(H_i) \\
&\quad= \textstyle\sum_i
  P(H_i \cap E) \\
&\quad= P(E)
\end{aligned}
$$

The first step applies the [multiplication rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/) to each term. The second step uses the fact that the pieces $H_i \cap E$ do not overlap and together make up $E$, so their probabilities add, [as shown in the proof](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/).

Each posterior is its numerator over the same $P(E)$, so the sum is $\frac{P(E)}{P(E)} = 1$. In the figure above, the rash column splits into 0.431 and 0.569, nothing left over.

This is often stated as "mutually exclusive and exhaustive": the hypotheses fill the whole [sample space](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/), with no overlap. That is enough, but it is more than needed: covering $E$ is enough.

What goes wrong otherwise? If the hypotheses cover $E$ but two of them overlap inside it, some cases are counted twice. The numerator products add to more than $P(E)$, and the sum of posteriors passes 1. If they do not overlap but part of $E$ is uncovered, say a third disease is left off the list, then with the true $P(E)$ in the denominator the sum falls short of 1.

For a classifier, the hypotheses are the classes $C_1, \dots, C_n$, and the evidence is the **feature vector** $X$: the features of one case, one row of the data. (The [maths post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/01-from-operations-to-groups/) uses the name "feature vector" for a column, one feature over every row. Here it is a row.) The classes are mutually exclusive and exhaustive, since every email is spam or not spam, never both. So $\sum_i P(C_i \mid X) = 1$, and $P(X)$ is the normalising constant.

## Worked example: a spam filter and "offer"

The numbers below are counted from a [training corpus](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/), past emails already labelled spam or not. Let $H_1$ be spam and $H_2$ be not spam, also called [ham](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/). Let $E$ be "contains the word offer".

- $P(H_1) = 0.3$: 30 percent of all emails are spam.
- $P(H_2) = 0.7$: the rest. Only two classes.
- $P(E \mid H_1) = 0.8$: 80 percent of spam contains "offer".
- $P(E \mid H_2) = 0.1$: 10 percent of other email does.

What is the chance that this email is spam, given that it contains "offer"? That is $P(H_1 \mid E)$, a posterior. Try working it out before reading on.

This is not the same as the [other "offer" problem](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/). In that problem, "offer" and "suspicious link" are two independent features across all email, with probabilities 0.6 and 0.4; the 0.24 there is an email that holds both. The 0.24 here is an email that is spam and holds "offer".

```figure
emails
One thousand emails, one square for every ten. Filled squares contain the word offer.
```

The figure shows the answer: 24 of the 31 filled squares are spam, so the posterior is 24 out of 31. Here is the calculation.

Start with the denominator, by total probability:

$$
\begin{aligned}
P(E) &= P(E \mid H_1)\,P(H_1) \\
&\quad+ P(E \mid H_2)\,P(H_2) \\
&= 0.8 \times 0.3 \\
&\quad+ 0.1 \times 0.7 \\
&= 0.24 + 0.07 \\
&= 0.31
\end{aligned}
$$

Then the posterior:

$$
\begin{aligned}
P(H_1 \mid E)
  &= \frac{P(E \mid H_1)\,P(H_1)}
          {P(E)} \\
  &= \frac{0.24}{0.31}
   = \frac{24}{31} \\
  &\approx 0.774
\end{aligned}
$$

The other posterior is $P(H_2 \mid E) = \frac{7}{31} \approx 0.226$. The two add to 1.

One word moved the probability of spam from 0.3 to about 0.774.

```figure
update
Three bars showing how the prior is updated. The first bar is the prior, the second is after multiplying by the likelihoods, and the third is after dividing by the evidence.
```

What drives the change is the ratio of the likelihoods: $0.8 / 0.1 = 8$. The word "offer" turns up eight times as often in spam as in other email. That is not the same as saying "eight times as likely to be spam".

The [**odds**](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/) of spam are its probability over the probability of not spam. Before the evidence, the odds are 0.3 to 0.7, written 3 to 7. After, they are 24 to 7: eight times as much. For two hypotheses, the odds after equal the odds before times the ratio of the likelihoods, because $P(E)$ cancels.

### Trying the numbers yourself

The demo below shows 1,000 emails, one small square each. Three sliders control the prior $P(\text{spam})$, the likelihood $P(\text{offer} \mid \text{spam})$, and $P(\text{offer} \mid \text{not spam})$, each from 0.01 to 0.99. Spam squares are blue, filling from the left; the rest are orange. Bright squares contain "offer", dim ones do not. The posterior is the share of blue among the bright squares. Because squares are rounded to whole emails, at very small settings the count can differ a little from the printed posterior.

Before moving anything, predict: with the prior pushed down to 1 percent and the likelihoods left at 0.8 and 0.1, is an email with "offer" more likely spam or not?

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
addListener(canvas, 'touchcancel', release);
//
draw();
```

At a prior of 1 percent the posterior is about 0.075. There are roughly 8 spam emails with "offer" against 99 others with it. Spam is so rare that false alarms among the many good emails outnumber the hits.

Now try moving $P(\text{offer} \mid \text{not spam})$ up to equal $P(\text{offer} \mid \text{spam})$. The word becomes worthless: the posterior equals the prior, because both hypotheses explain the evidence equally well.

One more setting to try: prior 0.5, likelihoods 0.99 and 0.05. This is the [flagged-email filter from the word problems](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/02-bayes-theorem-worked-examples/). A flagged email is spam with probability about 0.95.

## The training-data form

When the hypothesis is a candidate model and the evidence is the training data, the same theorem appears in a different notation:

$$
P(h \mid D)
= \frac{P(D \mid h)\,P(h)}{P(D)}
$$

Here $h$ is a [hypothesis in the function sense](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/08-the-words-of-the-textbook/), one candidate model. $D$ is the training data. $P(h)$ is the prior, the belief about $h$ before the data is seen. $P(D \mid h)$ is the likelihood, how probable this data would be if $h$ were right. $P(h \mid D)$ is the posterior. $P(D)$ is the evidence probability, also called the marginal probability of the data.

An example of $D$: the [table of past weather](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/) used to predict whether a player will play.

Two related terms come up here. The **joint probability** is the chance of two or more events together: $P(\text{spam} \cap \text{offer}) = 0.24$. The table-of-counts post writes it with a comma, as in $P(S, Y)$ for a sunny day on which they played. The **marginal probability** is the chance of one event over all cases of the others: $P(\text{offer}) = 0.24 + 0.07 = 0.31$, spam or not. On a table of counts, it is a row or column total divided by the grand total. The name comes from the totals written in the margins of such tables. In the email figure, the 31 filled squares out of 100 are the marginal probability of "offer".

Because $P(D)$ is the same for every $h$, it is often dropped:

$$
P(h \mid D) \propto
  P(D \mid h)\,P(h)
$$

The symbol $\propto$ means "is proportional to": equal up to one factor, here $\frac{1}{P(D)}$, that is the same for every $h$.

To find the most probable hypothesis, you only need to compare the numerators. In the spam filter, 0.24 against 0.07 picks spam without ever computing 0.31. Dividing both numbers by the same positive number does not change their order. This shortcut is [used on past data in the table-of-counts post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/).

## Choosing one hypothesis: MAP and maximum likelihood

Often one hypothesis must be picked from a set of candidates. Let $\mathcal{H}$ be a finite set of candidates (not to be confused with the single statement $H$). The notation $\arg\max$ returns the $h$ at which an expression is largest. It returns a hypothesis, not a probability.

The **maximum a posteriori (MAP)** hypothesis is the most probable one given the data. "A posteriori" means "after the evidence":

$$
\begin{aligned}
h_{MAP}
  &= \arg\max_{h \in \mathcal{H}}
     P(h \mid D) \\
  &= \arg\max_{h \in \mathcal{H}}
     \frac{P(D \mid h)\,P(h)}
          {P(D)} \\
  &= \arg\max_{h \in \mathcal{H}}
     P(D \mid h)\,P(h)
\end{aligned}
$$

The second line is Bayes' theorem. The third drops $P(D)$, which is the same positive number for every $h$ and so cannot change which one wins.

If every candidate has the same prior, $P(h_i) = P(h_j)$ for all $i, j$, then the prior is also one common factor and can be dropped. What remains is the **maximum likelihood (ML)** hypothesis:

$$
h_{ML} = \arg\max_{h \in \mathcal{H}}
  P(D \mid h)
$$

ML here stands for maximum likelihood, not machine learning. ML can be computed whatever the priors are: it ignores them. It asks which hypothesis explains the data best. MAP asks which hypothesis is most probable. When all priors are equal, the two rules always make the same choice. When priors are unequal, they can differ.

### Where they differ: what caused the fire

A building had a fire. One of exactly two causes is responsible: $h_1$, a short circuit (prior 0.8), or $h_2$, a gas explosion (prior 0.2). The probability of a fire is 0.30 given a short circuit and 0.95 given an explosion. $D$ is the observation that there was a fire.

Which cause does each rule pick? Work it out before reading on.

| | $h_1$ | $h_2$ |
| --- | --- | --- |
| prior | 0.8 | 0.2 |
| likelihood | 0.30 | 0.95 |
| product | 0.24 | 0.19 |

```figure
mapml
Two blocks, one for each cause. Width is the prior, height is the likelihood, area is likelihood times prior.
```

ML picks the explosion, because $0.95 > 0.30$: the explosion explains a fire better. MAP picks the short circuit, because $0.24 > 0.19$: once you account for how common each cause is, the short circuit is more probable overall.

The posteriors are $\frac{0.24}{0.43} \approx 0.558$ and $\frac{0.19}{0.43} \approx 0.442$ (from $0.24 + 0.19 = 0.43$).

Why does MAP disagree? A fire is about 3.2 times as likely with an explosion ($0.95 / 0.30$), but a short circuit is 4 times as common ($0.8 / 0.2$). Four beats 3.2.

With equal priors of 0.5, the products would be 0.15 and 0.475, and both rules would pick the explosion.

### Where they agree with unequal priors

They do not always disagree when priors are unequal. In the "offer" filter at a prior of 0.3: ML picks spam ($0.8 > 0.1$), and MAP picks spam too ($0.24 > 0.07$). The likelihood ratio, 8, is large enough to outweigh the prior, which favours not spam by 7 to 3.

At a prior of 1 percent, though, they split: ML still picks spam, but MAP picks not spam ($0.008 < 0.099$). That is the demo setting above.

In the rash problem: ML picks measles (likelihood 0.95), and so does MAP ($0.095 > 0.072$). The likelihood ratio is large enough to overcome the prior.

The [Naive Bayes classifier](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/) uses the MAP rule, with classes as the hypotheses. Maximum likelihood is also a way to [choose a model's weights](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/): those that make the observed labels most likely.

### What the Bayesian way of learning brings

The Bayesian approach combines prior knowledge with the data. Two things are needed: a prior for each hypothesis, and for each hypothesis a distribution over the data, which gives $P(D \mid h)$.

One benefit goes beyond picking a single winner. A new case can be classified by several hypotheses together, with each prediction weighted by its posterior.

<details class="answers">
<summary>Deeper: weighing all the hypotheses</summary>

Three candidate models, the only ones, have posteriors 0.4, 0.3, and 0.3. Each gives a definite class for a new email: the first says spam, the other two say not spam.

MAP alone picks the first model, so the answer is spam. But weighted by posteriors: spam gets 0.4, not spam gets $0.3 + 0.3 = 0.6$. So the weighted answer is not spam.

The most probable hypothesis need not give the most probable class.

</details>

## Where this leads

These are the words of the Naive Bayes classifier. Its uses include spam filtering, sentiment analysis (is a review positive or negative?), sorting documents into categories, and medical diagnosis. It is introduced with [conditional independence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/) and built in the [Naive Bayes post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/).

## One theorem, many letters

The posts write the same theorem in different letters. The table below collects them. In every case, the left side of the bar is the hypothesis and the right side is the evidence.

| Form | The posterior |
| --- | --- |
| week 3 | $P(A_i \mid B)$ |
| the proof, managers | $P(E_i \mid A)$ |
| flagged email | $P(B^c \mid A)$ |
| four names | $P(H \mid E)$ |
| training data | $P(h \mid D)$ |
| classes | $P(C_i \mid X)$ |
| features | $P(Y \mid X_1, \dots, X_n)$ |

Week 3 refers to the [law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/) and its letters. The proof refers to the [Bayes' theorem post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/). Managers and the flagged email are from the [word problems post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/02-bayes-theorem-worked-examples/).

Notice how letters change roles: $E$ is a hypothesis in the proof but the evidence here. $B$ is the evidence in week 3 but the hypothesis "spam" in the flagged email problem, with $A$ ("flagged") as the evidence. $D$ is "defective" or "ill" in the word problems but the training data here. The way to read any form is by role: before the bar, the hypothesis; after the bar, the evidence.

The last row is the form used for [conditional independence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/) and [Naive Bayes](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/). $Y$ is the class (one class written $Y = y_k$), and $X_1, \dots, X_n$ are the separate features making up $X$.

## Symbols

| Symbol | How to say it and what it means |
| --- | --- |
| $H$ | "H": the hypothesis; $H_1, \dots, H_n$ the competing ones |
| $E$ | "E": the evidence, what was observed |
| $P(H)$ | "probability of H": prior |
| $P(E \mid H)$ | "probability of E given H": likelihood |
| $P(H \mid E)$ | "probability of H given E": posterior |
| $P(E)$ | "probability of E": evidence probability, normalising constant |
| $h$, $D$ | "h", "D": one candidate model, the training data |
| $\propto$ | "is proportional to": equal up to one common factor |
| $\mathcal{H}$ | "script H": the set of candidate hypotheses |
| $\arg\max$ | "arg max": the candidate at which the expression is largest |
| $h_{MAP}$ | "h MAP": candidate with the largest posterior |
| $h_{ML}$ | "h ML": candidate with the largest likelihood |
| $C_i$, $X$ | "C i", "X": a class, the feature vector of one case |

## What to remember

- **Prior**: before the evidence. **Likelihood**: how probable the evidence is if the hypothesis is true. **Posterior**: after the evidence. **Evidence probability**: over all hypotheses, the same for each.
- The posterior is the probability that the hypothesis is right, given the evidence. The likelihood is the reverse conditional.
- Likelihoods of different hypotheses need not add to 1. Posteriors do, when the hypotheses are mutually exclusive and cover the evidence, because $P(E)$ is the sum of the numerators.
- Class as hypothesis: the prior is the base rate. A small one can keep the posterior small even when the evidence points strongly.
- "Offer": prior 0.3, posterior $\frac{24}{31} \approx 0.774$.
- $P(h \mid D) \propto P(D \mid h)\,P(h)$: compare the numerators.
- MAP: largest likelihood times prior. ML: largest likelihood. Same choice when all priors are equal, can differ otherwise.

## Test yourself

1. 20 percent of emails are spam, 50 percent of spam contains "free", and 5 percent of other emails do. What is the chance that an email containing "free" is spam?

2. The [managers example](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/02-bayes-theorem-worked-examples/): $H$ is "Z becomes manager", $E$ is "the bonus scheme is introduced". X, Y, Z are appointed with probabilities $\frac{4}{9}$, $\frac{2}{9}$, $\frac{1}{3}$. Each introduces the bonus with probability $\frac{3}{10}$, $\frac{1}{2}$, $\frac{4}{5}$ respectively. Name the prior, likelihood, evidence probability and posterior, and give each a value.

3. Find the error: "The likelihoods $P(\text{offer} \mid \text{spam}) = 0.8$ and $P(\text{offer} \mid \text{not spam}) = 0.1$ add to 0.9, not 1, so one of them is wrong."

4. Three classes have priors 0.5, 0.3, 0.2 and likelihoods 0.1, 0.4, 0.3. Which class is most probable, without computing $P(E)$? Then find its posterior.

5. In the [binary channel](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/08-the-binary-channel/), $P(\text{1 sent} \mid \text{1 received})$ equals $0.95 \times 0.4$ over $0.44$. Which quantity is the prior, which the likelihood, and which the evidence probability?

6. Three candidate hypotheses have priors 0.6, 0.3, 0.1 and likelihoods of the data 0.2, 0.5, 0.7. Which is the ML hypothesis and which the MAP? What if the priors were equal?

7. Draw from memory the three bars of the spam calculation for a prior of 0.5 and likelihoods 0.99 and 0.05, with numbers on each segment.

> **Answers.**
>
> 1. The numerator products are $0.5 \times 0.2 = 0.1$ (spam) and $0.05 \times 0.8 = 0.04$ (not spam). $P(\text{free}) = 0.14$. Posterior: $\frac{0.1}{0.14} = \frac{5}{7} \approx 0.714$.
>
> 2. Prior $P(H) = \frac{1}{3}$. Likelihood $P(E \mid H) = \frac{4}{5}$. Evidence probability: $\frac{3}{10} \times \frac{4}{9} = \frac{2}{15}$, $\frac{1}{2} \times \frac{2}{9} = \frac{1}{9}$ and $\frac{4}{5} \times \frac{1}{3} = \frac{4}{15}$ add to $P(E) = \frac{23}{45}$. Posterior $P(H \mid E) = \frac{12}{23} \approx 0.522$. In that post's letters: $P(E_3)$, $P(A \mid E_3)$, $P(A)$, $P(E_3 \mid A)$.
>
> 3. Neither likelihood is wrong. Likelihoods of different hypotheses are shares of different groups, so there is no reason they should add to 1. What adds to 1 is one group: of spam emails, 80 percent contain "offer" and 20 percent do not. The posteriors $\frac{24}{31}$ and $\frac{7}{31}$ add to 1 too.
>
> 4. The numerator products are 0.05, 0.12, 0.06. The second class has the largest product. $P(E) = 0.23$. Posterior: $\frac{0.12}{0.23} = \frac{12}{23} \approx 0.522$.
>
> 5. The hypothesis is "1 was sent", the evidence is "1 was received". Prior: $P(\text{1 sent}) = 0.4$. Likelihood: $P(\text{1 received} \mid \text{1 sent}) = 0.95$. Evidence probability: 0.44. Posterior: $\frac{0.38}{0.44} \approx 0.864$.
>
> 6. ML picks the third hypothesis (likelihood 0.7, the largest). The products are 0.12, 0.15, 0.07, so MAP picks the second (posterior $\frac{0.15}{0.34} \approx 0.441$). With equal priors, MAP would also pick the third.
>
> 7. Bar 1 (prior): spam 0.5, not spam 0.5. Bar 2 (times likelihoods 0.99 and 0.05): spam 0.495, not spam 0.025, together 0.52. Bar 3 (divide by 0.52): spam $\frac{99}{104} \approx 0.952$, not spam $\frac{5}{104} \approx 0.048$.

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

```html figure=mapml
<svg viewBox="0 0 300 194" role="img" aria-label="Two blocks side by side for the two causes of a fire. A block's width is the prior and its height is the likelihood, so its area is likelihood times prior. Short circuit: width 0.8, height 0.30, area 0.24, the largest area, the MAP choice. Gas explosion: width 0.2, height 0.95, area 0.19, the tallest block, the maximum likelihood choice.">
  <style>.mapml-on { fill: var(--accent); } .mapml-off { fill: var(--surface); stroke: var(--fg); } .mapml-onnum { fill: var(--bg); }</style>
  <text class="fig-text" x="125.6" y="96" text-anchor="middle">short circuit</text>
  <text class="fig-note" x="125.6" y="111" text-anchor="middle">largest area: MAP</text>
  <rect class="mapml-on" x="36" y="120" width="179.2" height="30" data-value="30" data-dim="h"/>
  <text class="fig-text mapml-onnum" x="125.6" y="139" text-anchor="middle">0.30 x 0.8 = 0.24</text>
  <text class="fig-note" x="31" y="139" text-anchor="end">0.30</text>
  <text class="fig-text" x="290" y="31" text-anchor="end">gas explosion</text>
  <text class="fig-note" x="290" y="46" text-anchor="end">tallest: ML</text>
  <rect class="mapml-off" x="215.2" y="55" width="44.8" height="95" data-value="95" data-dim="h"/>
  <text class="fig-text" x="237.6" y="106.5" text-anchor="middle">0.19</text>
  <text class="fig-note" x="265" y="106.5">0.95</text>
  <text class="fig-note" x="125.6" y="166" text-anchor="middle">prior 0.8</text>
  <text class="fig-note" x="237.6" y="166" text-anchor="middle">0.2</text>
  <text class="fig-note" x="36" y="186">width: prior, height: likelihood</text>
</svg>
```
