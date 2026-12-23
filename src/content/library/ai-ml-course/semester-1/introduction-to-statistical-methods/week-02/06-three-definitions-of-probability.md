---
title: "[Draft] Three definitions of probability, and the addition rule"
date: 2026-10-31
description: "What a probability is: a count of equally likely outcomes, a fraction of trials that settles as the trials grow, and three rules any probability obeys; then the addition rule for 'A or B', and the complement rule."
---

A probability is a number from 0 to 1 that says how likely an event is. Machine learning uses it from the start: a test score of 92 percent is a probability measured from data, and IID (independent and identically distributed) data is defined with probabilities ([Data, and what IID means](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/)). Three definitions give the number: count equally likely outcomes, count how often the event happened, or set down three rules that any probability must obey. The words come from [Random experiments, sample spaces and events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/): the sample space $S$ is the set of all outcomes of a random experiment, and an event is a subset of $S$. The complement $A^c$ holds the outcomes not in $A$, the union $A \cup B$ holds the outcomes in $A$ or $B$ or both, the intersection $A \cap B$ holds those in both, and two events are mutually exclusive when they share no outcome.

## The classical definition: count the outcomes

The six faces of a die are the sample space $S = \{1, 2, 3, 4, 5, 6\}$. Work out the chance of an odd number, and of a number less than 5, before reading the figure.

```figure
classical
Each event is a set of faces. Its probability is the number of faces in it over the 6 faces of S.
```

Both answers come from one count. When every outcome of the experiment is equally likely, the **classical definition** of probability is

$$
P(E) = \frac{\text{outcomes in } E}{\text{outcomes in } S}
$$

Here the top counts the outcomes in the event $E$ and the bottom the outcomes in the sample space $S$. The outcomes in $E$ are often called the favourable outcomes and those in $S$ the possible outcomes. Favourable means only that an outcome belongs to the event; nobody has to want it. The chance of a 3 on a fair die, $\frac{1}{6}$, given on the [week 1 page](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/), is the same count with one favourable outcome.

The count rests on that condition. A fair die is a cube with its weight in the middle, so no face is favoured and each has the same chance. Under that condition no die needs to be thrown: the number comes from counting alone. A loaded die, weighted so that 6 comes up more often, still has six faces, so the count still says $\frac{1}{6}$ for a 6, and the count is wrong. The classical definition has nothing to say about that die, or about any question whose outcomes are not equally likely cases, such as the chance that a request to a server fails.

## The empirical definition: count how often it happened

For the loaded die, the way to find the chance of a 6 is to roll it many times and count. Before reading the figure, guess how far from 100 the number of sixes in 600 rolls of a fair die is likely to be.

```figure
loaded
Two dice, each rolled 600 times. The fair die's six counts scatter around the dashed line at 100, the count a chance of 1/6 would give. The loaded die's 6 came up 147 times.
```

The **empirical**, or **relative frequency**, probability of an event is the fraction of trials in which it happened, where a trial is one run of the experiment. The top counts the trials in which $E$ occurred and the bottom counts all the trials:

$$
\text{empirical} = \frac{\text{times } E \text{ occurred}}{\text{trials}}
$$

"Empirical" means taken from observation, as in the empirical relationship between the mean, median and mode ([Symmetric and skewed data](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/)). Another wording is the fraction of the time that similar events happened in the past. The classical and the empirical definitions are the two kinds of **objective probability**: both come from counts that anyone can repeat and check, as against a subjective probability, one person's degree of belief.

The fair die gives $\frac{94}{600} \approx 0.157$ for a 6, close to the count's $\frac{1}{6} \approx 0.167$. The loaded die gives $\frac{147}{600} = 0.245$. The fair die's six counts lie between 89 and 114, none exactly 100: in 600 rolls of a fair die a face's count is within 9 of 100 in about 7 sets of rolls out of 10, and within 18 in about 19 out of 20. Another 600 rolls would give other counts: an empirical value is an estimate, and it changes from one set of trials to the next.

An error rate read from server logs is an empirical probability: 37 failed requests out of 10,000 gives 0.0037 as an estimate of the chance that a request fails. So is a model's test score: 184 rows right out of 200 gives 0.92 as an estimate of the chance that it gets a new row right.

## The law of large numbers

The formula is a plain fraction; what makes it useful is how the fraction behaves as the trials grow. The first few trials can mislead. Five tosses of a fair coin all come up heads in 1 run out of 32: of the 32 equally likely sequences of heads and tails, one is all heads. The empirical probability of heads after those five tosses is $\frac{5}{5} = 1$, far from $\frac{1}{2}$, and nothing is wrong with the coin: five tosses are too few to show its chance.

```figure
lln
The fraction of heads in three runs of 1,000 simulated tosses of a fair coin. Each run swings widely over the first ten tosses and closes in on 0.5 as the tosses grow; the highlighted run starts with five heads.
```

The **law of large numbers**: over a large number of independent trials, run the same way each time, the empirical probability of an event tends to its true probability, the event's actual chance (more on this below). The same law said in [Data, and what IID means](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/) that a score on many independent test rows comes close to the model's true accuracy.

The fraction tends to the true probability: it comes close, and it seldom lands on it exactly. After 1,000 tosses the fraction is close to 0.5, and it is exactly 0.5, with 500 heads, in only about 1 run in 40. The three runs in the figure end at 0.499, 0.533 and 0.473. As the tosses grow, the fraction lands near 0.5 more often: it lies between 0.45 and 0.55 in about 73 runs out of 100 after 100 tosses, and in more than 998 runs out of 1,000 after 1,000 tosses.

The law does not say the coin makes up for an early run of heads: after five heads the next toss is still heads with chance $\frac{1}{2}$. The fraction comes back toward 0.5 because the later tosses far outnumber the first five.

The demo starts after five heads in a row. Each tap tosses as many again as there are so far, so the count doubles. Before tapping, guess how many tosses it takes before the line stays between the two grey lines at 0.45 and 0.55.

```js canvas title="Toss a fair coin" size=340x320 hide-code
// A fair coin, tossed again and again. The line is the fraction of heads
// after each toss. The run starts with 5 heads in a row, which a fair coin
// does once in 32 runs, and each tap tosses as many again as there are
// so far, so the count doubles: 5, 10, 20, ... up to 10,240.
// The tosses axis steps by ten, so every doubling adds the same width.
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', CURVE = '#7895d8';
//
// Layout, in canvas units.
var PL = 44, PR = 320, YT = 70, YB = 220;   // plot area
var MAX = 10240;                            // 5 doubled 11 times
var BX = 20, BY = 266, BW = 300, BH = 44;   // the one button
function X(n) { return PL + Math.log(n) / Math.log(MAX) * (PR - PL); }
function Y(f) { return YB - f * (YB - YT); }
//
// The tosses so far: 1 for heads, 0 for tails, and the running fraction.
var heads, frac;
function start() {
  heads = 0; frac = [];
  for (var i = 0; i < 5; i++) add(1);
}
function add(coin) {
  heads += coin;
  frac.push(heads / (frac.length + 1));
}
function tossMore() {
  if (frac.length >= MAX) { start(); return; }
  var more = frac.length;
  for (var i = 0; i < more; i++) add(Math.random() < 0.5 ? 1 : 0);
}
//
function draw() {
  var n = frac.length, f = frac[n - 1], i;
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  // The counts so far.
  ctx.textAlign = 'left';
  ctx.font = '15px monospace';
  ctx.fillStyle = CURVE;
  ctx.fillText('fraction of heads ' + f.toFixed(3), 16, 24);
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText(heads + ' heads in ' + n + ' tosses', 16, 46);
  // Axes.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(PL, YT - 4); ctx.lineTo(PL, YB + 0.5); ctx.lineTo(PR + 4, YB + 0.5);
  ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  [1, 10, 100, 1000, 10000].forEach(function (m) {
    ctx.beginPath(); ctx.moveTo(X(m), YB); ctx.lineTo(X(m), YB + 4); ctx.stroke();
    ctx.fillText(m === 10000 ? '10k' : String(m), X(m), YB + 17);
  });
  ctx.fillText('tosses', (PL + PR) / 2, YB + 33);
  ctx.textAlign = 'right';
  [[0, '0'], [0.5, '0.5'], [1, '1']].forEach(function (t) {
    ctx.fillText(t[1], PL - 6, Y(t[0]) + 4);
  });
  // The true probability, dashed, and two grey lines 0.05 either side of it.
  ctx.setLineDash([5, 3]);
  ctx.strokeStyle = TEXT;
  ctx.beginPath(); ctx.moveTo(PL, Y(0.5)); ctx.lineTo(PR, Y(0.5)); ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = DIM;
  [0.45, 0.55].forEach(function (b) {
    ctx.beginPath(); ctx.moveTo(PL, Y(b)); ctx.lineTo(PR, Y(b)); ctx.stroke();
  });
  ctx.fillStyle = TEXT;
  ctx.textAlign = 'right';
  ctx.fillText('true 0.5', PR, Y(0.55) - 5);
  // The running fraction.
  ctx.strokeStyle = CURVE;
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (i = 0; i < n; i++) {
    var px = X(i + 1), py = Y(frac[i]);
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.fillStyle = CURVE;
  ctx.beginPath(); ctx.arc(X(n), Y(f), 4, 0, Math.PI * 2); ctx.fill();
  // The button, in the colour of the line it extends.
  ctx.strokeStyle = CURVE;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(BX + 0.5, BY + 0.5, BW, BH);
  ctx.fillStyle = CURVE;
  ctx.font = '15px monospace';
  ctx.textAlign = 'center';
  var label = n >= MAX ? 'start a new run' : 'toss ' + n + ' more';
  ctx.fillText(label, BX + BW / 2, BY + BH / 2 + 5);
}
//
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var p = e.touches ? e.touches[0] : e;
  return {
    x: (p.clientX - rect.left) * (w / rect.width),
    y: (p.clientY - rect.top) * (h / rect.height),
  };
}
function onButton(pos) {
  return pos.x > BX && pos.x < BX + BW && pos.y > BY - 4 && pos.y < BY + BH + 4;
}
var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  if (!onButton(getPos(e))) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  tossMore();
  draw();
}
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
//
start();
draw();
```

In most runs the line leaves the grey band now and then over the first hundred or two hundred tosses. In 9 runs out of 10 it stays inside from about 400 tosses on, and nearly always from 1,000 on. Each new run takes a different path and closes in on 0.5.

## Empirical and true probability

The empirical probability and the true probability are different numbers. The **true probability** of an event is its actual chance, a property of the coin or die and of the way it is thrown. It is usually unknown, and the empirical fraction from many trials estimates it. A value worked out from a model of the experiment, such as "the six faces are equally likely", is a theoretical probability; a value seen in trials is an experimental one.

The classical count is sure to give the true probability when the outcomes really are equally likely. When they are not, it can be wrong, as it is for a 6 on the loaded die. The counts of both dice were made up: the fair die's to look like real rolls of a fair die, the loaded die's to match a true chance of 0.25 for a 6. For a 6 on each die, the classical count, the 600 rolls and the true chance give:

| Die | Count | Rolls | True |
| --- | --- | --- | --- |
| fair | 1/6 | 0.157 | 1/6 |
| loaded | 1/6 | 0.245 | 0.25 |

For the fair die the three are close. For the loaded die only the rolls come near the truth. So the two definitions are different methods: the classical one counts outcomes, assumes they are equally likely and needs no trials; the empirical one counts results and needs trials.

## The axiomatic definition: three rules

Neither method says what a probability is in general: the classical one needs equally likely outcomes, and the empirical one gives a different estimate for every set of trials. The third definition starts from the fact that events are sets. If a probability is a number given to each set, obeying a few rules, then everything known about sets can be used to work with probabilities.

An **axiom** is a rule assumed without proof, from which the rest of a theory is derived. The axiomatic way writes the rules down first and derives everything from them. The axioms are picked with care: each holds for every count and every frequency, so what is derived from them is true of real chances.

A **probability** is a number $P(E)$ given to each event $E$ of a random experiment with sample space $S$, such that:

1. $P(S) = 1$.
2. $0 \le P(E) \le 1$ for every event $E$.
3. If $E_1 \cap E_2 = \varnothing$, then $P(E_1 \cup E_2) = P(E_1) + P(E_2)$.

Here $E_1$ and $E_2$ are any two mutually exclusive events, and $\varnothing$ is the empty set, the null event with no outcomes.

```figure
axioms
Axioms 1 and 3 on the die. S holds all six faces and always occurs. Two events with no face in common add: 2/6 and 1/6 make 3/6, the 3 faces of the union.
```

Axiom 1 holds because some outcome of $S$ occurs on every trial: a die shows one of its six faces. Axiom 2 includes its two ends because the null event and $S$ are events too. The null event gets 0: $S$ and $\varnothing$ share no outcome and their union is $S$, so axiom 3 gives $P(S) = P(S) + P(\varnothing)$, and so $P(\varnothing) = 0$.

Applied again, axiom 3 covers any finite number of mutually exclusive events. With three, $E_1 \cup E_2$ shares nothing with $E_3$, so

$$
\begin{aligned}
&P(E_1 \cup E_2 \cup E_3) \\
&= P(E_1 \cup E_2) + P(E_3) \\
&= P(E_1) + P(E_2) + P(E_3)
\end{aligned}
$$

The single outcomes of $S$ are mutually exclusive and together make up $S$, so their probabilities add to 1. For the fair die that is six times $\frac{1}{6}$. For the loaded die, with 0.15 for each of the other faces, it is $5 \times 0.15 + 0.25 = 1$: a valid probability by the axioms, which the classical count could not give. [Five probability problems, worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-probability-worked-examples/) checks assignments like this one.

Both earlier definitions obey the three rules: a count of $S$ over itself is 1, a count lies between none and all, and counts of sets with nothing in common add. The axioms work like the contract of a Java interface: any assignment of numbers to events that meets them is a probability, and the classical count and the empirical fraction are two implementations. The contract does not say which number a given event gets.

## Probability as a scale

Axiom 2 puts every probability on one line from 0 to 1.

```figure
scale
Events of one fair die on the scale from 0 to 1. A 7 cannot happen, so it sits at 0; a face from 1 to 6 is certain, at 1; an odd number, at 1/2, is as likely as not.
```

The further right, the more likely the event. A value close to 0 means a rare event, and 0.5 means the event is just as likely to happen as not.

## The addition rule

Work out the chance of a number that is odd or less than 5, by adding $P(\text{odd})$ and $P(\text{less than 5})$, and check the answer against axiom 2 before reading on.

```figure
addition
A is odd and B is less than 5, with each face written in its region. Adding P(B) to P(A) counts 1 and 3 twice and gives 7/6. Taking the overlap away once leaves 5/6.
```

The sum $\frac{3}{6} + \frac{4}{6} = \frac{7}{6}$ is more than 1, which axiom 2 rules out: the overlap has been counted twice. The **addition rule** takes the overlap away once:

$$
P(A \cup B) = P(A) + P(B) - P(A \cap B)
$$

Here $A$ and $B$ are any two events, $A \cup B$ is "$A$ or $B$ or both", and $A \cap B$ is "both". For the die, $\frac{3}{6} + \frac{4}{6} - \frac{2}{6} = \frac{5}{6}$, the five faces from 1 to 5.

The rule follows from axiom 3. Call the outcomes of $B$ that are not in $A$ "$B$ only", the event $B \cap A^c$. The union $A \cup B$ splits into $A$ and $B$ only, with nothing in common, and $B$ splits into $A \cap B$ and $B$ only. Axiom 3, used on each split, gives

$$
\begin{aligned}
P(A \cup B) &= P(A) + P(B \text{ only}) \\
P(B) &= P(A \cap B) + P(B \text{ only})
\end{aligned}
$$

and taking the second line from the first leaves

$$
P(A \cup B) - P(B) = P(A) - P(A \cap B)
$$

which is the rule with $P(B)$ moved across.

When $A$ and $B$ are mutually exclusive, $A \cap B = \varnothing$ and $P(A \cap B) = 0$, so the rule becomes axiom 3 again:

$$
P(A \cup B) = P(A) + P(B)
$$

For odd and even on one die that is $\frac{1}{2} + \frac{1}{2} = 1$.

## The complement rule

An event $A$ and its complement $A^c$ share no outcome, and together they make up $S$. Axiom 3 and then axiom 1 give

$$
\begin{aligned}
P(A) + P(A^c) &= P(A \cup A^c) \\
&= P(S) = 1
\end{aligned}
$$

```figure
complement
The event A, a 6, and its complement, the faces 1 to 5. Together they fill S, so their probabilities add to 1.
```

So the **complement rule**, read either way round:

$$
\begin{aligned}
P(A^c) &= 1 - P(A) \\
P(A) &= 1 - P(A^c)
\end{aligned}
$$

It helps when the complement is easier to count. Three tosses of a coin have 8 equally likely sequences, from HHH to TTT. "At least one head" holds in 7 of them, and its complement, "no heads", holds only in TTT, so the chance of at least one head is $1 - \frac{1}{8} = \frac{7}{8}$.

## The three definitions side by side

- **Classical** needs equally likely outcomes, and gives an exact value with no trials. It fails when the outcomes are not equally likely.
- **Empirical** needs trials or records, and gives an estimate that varies from one set of trials to the next. It is poor when the trials are few.
- **Axiomatic** needs only the three rules, and says what every probability obeys. It gives no number for a particular event.

True probability is none of the three: it is the value the empirical fraction tends to, and the value the classical count gives when its condition holds. The worked problems that follow rest on the axioms and the addition rule. Independent events, a different idea from mutually exclusive ones, are in [Independent events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/).

## What to remember

- Classical: outcomes in $E$ over outcomes in $S$, only when every outcome is equally likely. It needs no trials.
- Empirical: times $E$ occurred over the number of trials. It is an estimate that changes from one set of trials to the next.
- The law of large numbers: as the trials grow, the empirical fraction tends to the true probability. It gets close; it seldom lands exactly on it.
- The axioms: $P(S) = 1$, $0 \le P(E) \le 1$, and probabilities of mutually exclusive events add. The probabilities of all the single outcomes add to 1.
- Addition rule: $P(A \cup B)$ is $P(A) + P(B)$ minus $P(A \cap B)$, because the overlap is counted twice. With no overlap the minus term is 0.
- Complement rule: $P(A^c) = 1 - P(A)$.

## Test yourself

1. Find the probability that one card drawn from a shuffled deck of 52 is red or a face card (jack, queen or king).
2. Say which definition gives each number, or whether it is a probability at all: (a) 37 of last month's 10,000 requests failed, so the chance that the next one fails is estimated at 0.0037; (b) a fair die shows a number above 4 with chance $\frac{1}{3}$; (c) a coin with $P(\text{heads}) = 0.6$ and $P(\text{tails}) = 0.5$.
3. Find the error: "By the law of large numbers, a fair coin tossed 1,000 times gives exactly 500 heads."
4. Two dice are rolled, giving 36 equally likely pairs. Use the complement rule to find the probability that the two dice show different numbers.
5. A model gets 184 of 200 test rows right. Which definition does 0.92 come from, and what does the law of large numbers say about a test set of 2,000 rows from the same source?
6. Draw the Venn diagram of $A$ = even and $B$ = more than 3 on one die, with the six faces in their regions. Find $P(A \cup B)$ by counting faces, and again by the addition rule.

> **Answers.**
>
> 1. 26 cards are red and 12 are face cards, and 6 are both, the red jacks, queens and kings. $P = \frac{26}{52} + \frac{12}{52} - \frac{6}{52}$, which is $\frac{32}{52} = \frac{8}{13} \approx 0.62$.
> 2. (a) Empirical: a count of what happened over the number of trials, an estimate of the true chance. (b) Classical: two faces, 5 and 6, out of six equally likely ones. (c) Not a probability: heads and tails are mutually exclusive and make up $S$, so by axioms 1 and 3 they must add to 1, and $0.6 + 0.5 = 1.1$.
> 3. The law says the fraction of heads tends to 0.5 as the tosses grow, so after 1,000 tosses it is close to 0.5. Exactly 500 heads happens in only about 1 run in 40.
> 4. The complement is "the same number on both": (1, 1) to (6, 6), 6 of the 36 pairs. $P = 1 - \frac{6}{36} = \frac{30}{36} = \frac{5}{6}$.
> 5. Empirical: 184 right out of 200 trials. With 2,000 independent rows the score tends to be closer to the model's true accuracy, so it is a better estimate, though still not exact.
> 6. $A = \{2, 4, 6\}$, $B = \{4, 5, 6\}$, $A \cap B = \{4, 6\}$; 2 is in $A$ only, 5 in $B$ only, and 1 and 3 outside both. $A \cup B = \{2, 4, 5, 6\}$, so $P = \frac{4}{6}$. By the rule, $\frac{3}{6} + \frac{3}{6} - \frac{2}{6} = \frac{4}{6}$.

## Figures

```html figure=classical
<svg viewBox="0 0 300 150" role="img" aria-label="Two step panels, each a sample space S of six die faces. Panel 1: the event odd number picks 1, 3 and 5, 3 of 6 outcomes, so P = 3/6 = 1/2. Panel 2: the event less than 5 picks 1, 2, 3 and 4, 4 of 6 outcomes, so P = 4/6 = 2/3.">
  <style>.classical-cell { fill: var(--surface); stroke: var(--line); } .classical-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .classical-frame { fill: none; stroke: var(--muted); }</style>
  <text class="fig-text" x="8" y="15">1  odd: 3 of 6</text>
  <text class="fig-text" x="292" y="15" text-anchor="end">P = 3/6 = 1/2</text>
  <rect class="classical-frame" x="8" y="24" width="284" height="44" rx="3"/>
  <text class="fig-note" x="284" y="50" text-anchor="end">S</text>
  <rect class="classical-pick" x="16" y="30" width="32" height="32" rx="3"/>
  <text class="fig-text" x="32" y="50" text-anchor="middle">1</text>
  <rect class="classical-cell" x="58" y="30" width="32" height="32" rx="3"/>
  <text class="fig-note" x="74" y="50" text-anchor="middle">2</text>
  <rect class="classical-pick" x="100" y="30" width="32" height="32" rx="3"/>
  <text class="fig-text" x="116" y="50" text-anchor="middle">3</text>
  <rect class="classical-cell" x="142" y="30" width="32" height="32" rx="3"/>
  <text class="fig-note" x="158" y="50" text-anchor="middle">4</text>
  <rect class="classical-pick" x="184" y="30" width="32" height="32" rx="3"/>
  <text class="fig-text" x="200" y="50" text-anchor="middle">5</text>
  <rect class="classical-cell" x="226" y="30" width="32" height="32" rx="3"/>
  <text class="fig-note" x="242" y="50" text-anchor="middle">6</text>
  <text class="fig-text" x="8" y="92">2  less than 5: 4 of 6</text>
  <text class="fig-text" x="292" y="92" text-anchor="end">P = 4/6 = 2/3</text>
  <rect class="classical-frame" x="8" y="101" width="284" height="44" rx="3"/>
  <text class="fig-note" x="284" y="127" text-anchor="end">S</text>
  <rect class="classical-pick" x="16" y="107" width="32" height="32" rx="3"/>
  <text class="fig-text" x="32" y="127" text-anchor="middle">1</text>
  <rect class="classical-pick" x="58" y="107" width="32" height="32" rx="3"/>
  <text class="fig-text" x="74" y="127" text-anchor="middle">2</text>
  <rect class="classical-pick" x="100" y="107" width="32" height="32" rx="3"/>
  <text class="fig-text" x="116" y="127" text-anchor="middle">3</text>
  <rect class="classical-pick" x="142" y="107" width="32" height="32" rx="3"/>
  <text class="fig-text" x="158" y="127" text-anchor="middle">4</text>
  <rect class="classical-cell" x="184" y="107" width="32" height="32" rx="3"/>
  <text class="fig-note" x="200" y="127" text-anchor="middle">5</text>
  <rect class="classical-cell" x="226" y="107" width="32" height="32" rx="3"/>
  <text class="fig-note" x="242" y="127" text-anchor="middle">6</text>
</svg>
```

```html figure=loaded
<svg viewBox="0 0 300 260" role="img" aria-label="Bar charts of 600 rolls of two dice. A fair die: faces 1 to 6 came up 108, 91, 104, 89, 114 and 94 times, scattered around the dashed line at 100, the count a chance of 1/6 gives; a 6 came up 94 times, 94/600 = 0.157. A loaded die: 97, 81, 92, 99, 84 and 147 times; a 6 came up 147 times, 147/600 = 0.245.">
  <style>.loaded-bar { fill: var(--muted); } .loaded-hi { fill: var(--accent); } .loaded-exp { stroke: var(--fg); stroke-dasharray: 5 3; fill: none; }</style>
  <text class="fig-text" x="8" y="15">fair die</text>
  <text class="fig-text" x="292" y="15" text-anchor="end">6: 94/600 = 0.157</text>
  <text class="fig-note" x="8" y="105">face</text>
  <text class="fig-note" x="8" y="119">rolls</text>
  <rect class="loaded-bar" x="52" y="43.4" width="26" height="48.6" data-value="108" data-dim="h"/>
  <text class="fig-note" x="65" y="105" text-anchor="middle">1</text>
  <text class="fig-note" x="65" y="119" text-anchor="middle">108</text>
  <rect class="loaded-bar" x="92" y="51.05" width="26" height="40.95" data-value="91" data-dim="h"/>
  <text class="fig-note" x="105" y="105" text-anchor="middle">2</text>
  <text class="fig-note" x="105" y="119" text-anchor="middle">91</text>
  <rect class="loaded-bar" x="132" y="45.2" width="26" height="46.8" data-value="104" data-dim="h"/>
  <text class="fig-note" x="145" y="105" text-anchor="middle">3</text>
  <text class="fig-note" x="145" y="119" text-anchor="middle">104</text>
  <rect class="loaded-bar" x="172" y="51.95" width="26" height="40.05" data-value="89" data-dim="h"/>
  <text class="fig-note" x="185" y="105" text-anchor="middle">4</text>
  <text class="fig-note" x="185" y="119" text-anchor="middle">89</text>
  <rect class="loaded-bar" x="212" y="40.7" width="26" height="51.3" data-value="114" data-dim="h"/>
  <text class="fig-note" x="225" y="105" text-anchor="middle">5</text>
  <text class="fig-note" x="225" y="119" text-anchor="middle">114</text>
  <rect class="loaded-hi" x="252" y="49.7" width="26" height="42.3" data-value="94" data-dim="h"/>
  <text class="fig-note" x="265" y="105" text-anchor="middle">6</text>
  <text class="fig-text" x="265" y="119" text-anchor="middle">94</text>
  <path class="fig-line" d="M44 92 H292"/>
  <path class="loaded-exp" d="M44 47 H292"/>
  <text class="fig-note" x="40" y="51" text-anchor="end">100</text>
  <text class="fig-text" x="8" y="147">loaded die</text>
  <text class="fig-text" x="292" y="147" text-anchor="end">6: 147/600 = 0.245</text>
  <text class="fig-note" x="8" y="237">face</text>
  <text class="fig-note" x="8" y="251">rolls</text>
  <rect class="loaded-bar" x="52" y="180.35" width="26" height="43.65" data-value="97" data-dim="h"/>
  <text class="fig-note" x="65" y="237" text-anchor="middle">1</text>
  <text class="fig-note" x="65" y="251" text-anchor="middle">97</text>
  <rect class="loaded-bar" x="92" y="187.55" width="26" height="36.45" data-value="81" data-dim="h"/>
  <text class="fig-note" x="105" y="237" text-anchor="middle">2</text>
  <text class="fig-note" x="105" y="251" text-anchor="middle">81</text>
  <rect class="loaded-bar" x="132" y="182.6" width="26" height="41.4" data-value="92" data-dim="h"/>
  <text class="fig-note" x="145" y="237" text-anchor="middle">3</text>
  <text class="fig-note" x="145" y="251" text-anchor="middle">92</text>
  <rect class="loaded-bar" x="172" y="179.45" width="26" height="44.55" data-value="99" data-dim="h"/>
  <text class="fig-note" x="185" y="237" text-anchor="middle">4</text>
  <text class="fig-note" x="185" y="251" text-anchor="middle">99</text>
  <rect class="loaded-bar" x="212" y="186.2" width="26" height="37.8" data-value="84" data-dim="h"/>
  <text class="fig-note" x="225" y="237" text-anchor="middle">5</text>
  <text class="fig-note" x="225" y="251" text-anchor="middle">84</text>
  <rect class="loaded-hi" x="252" y="157.85" width="26" height="66.15" data-value="147" data-dim="h"/>
  <text class="fig-note" x="265" y="237" text-anchor="middle">6</text>
  <text class="fig-text" x="265" y="251" text-anchor="middle">147</text>
  <path class="fig-line" d="M44 224 H292"/>
  <path class="loaded-exp" d="M44 179 H292"/>
  <text class="fig-note" x="40" y="183" text-anchor="end">100</text>
</svg>
```

```html figure=lln
<svg viewBox="0 0 300 196" role="img" aria-label="Three runs of 1000 simulated tosses of a fair coin, the fraction of heads after each toss, with tosses on a scale that steps by ten. The highlighted run starts with 5 heads in a row, a fraction of 1. All three runs swing widely over the first 10 tosses, then close in on the dashed line at the true probability 0.5, ending at 0.499, 0.533 and 0.473.">
  <style>.lln-run { fill: none; stroke: var(--muted); stroke-width: 1; } .lln-hi { fill: none; stroke: var(--accent); stroke-width: 1.5; } .lln-true { stroke: var(--fg); stroke-dasharray: 5 3; fill: none; }</style>
  <path class="fig-line" d="M44.0 150 H284.0"/>
  <path class="fig-line" d="M44.0 150 V30"/>
  <path class="fig-line" d="M44.0 150 V153"/>
  <text class="fig-note" x="44.0" y="164" text-anchor="middle">1</text>
  <path class="fig-line" d="M124.0 150 V153"/>
  <text class="fig-note" x="124.0" y="164" text-anchor="middle">10</text>
  <path class="fig-line" d="M204.0 150 V153"/>
  <text class="fig-note" x="204.0" y="164" text-anchor="middle">100</text>
  <path class="fig-line" d="M284.0 150 V153"/>
  <text class="fig-note" x="284.0" y="164" text-anchor="middle">1000</text>
  <text class="fig-note" x="164.0" y="180" text-anchor="middle">tosses</text>
  <text class="fig-note" x="38.0" y="154" text-anchor="end">0</text>
  <text class="fig-note" x="38.0" y="94.0" text-anchor="end">0.5</text>
  <text class="fig-note" x="38.0" y="34" text-anchor="end">1</text>
  <path class="lln-true" d="M44.0 90.0 H284.0"/>
  <path class="lln-run" d="M44.0 150.0 L68.1 150.0 L82.2 150.0 L92.2 150.0 L99.9 126.0 L106.3 130.0 L111.6 132.9 L116.2 135.0 L120.3 136.7 L124.0 138.0 L127.3 128.2 L130.3 120.0 L133.1 122.3 L135.7 124.3 L138.1 126.0 L140.3 120.0 L142.4 121.8 L144.4 116.7 L146.3 118.4 L148.1 114.0 L149.8 110.0 L151.4 111.8 L152.9 108.3 L155.8 102.0 L158.5 96.7 L161.0 96.2 L163.3 91.9 L165.5 91.8 L167.5 95.1 L169.5 94.9 L171.3 91.5 L173.0 91.5 L174.7 94.2 L176.3 96.7 L177.8 98.9 L179.9 97.2 L181.9 97.9 L183.9 96.4 L185.7 97.1 L187.4 97.7 L189.0 96.5 L190.6 95.3 L192.6 95.0 L194.5 91.6 L196.2 93.0 L197.9 92.9 L199.6 92.7 L201.1 92.6 L202.9 94.3 L204.7 92.4 L206.4 91.7 L207.9 92.1 L209.5 92.6 L211.2 94.4 L212.8 93.3 L214.4 92.2 L215.9 92.1 L217.6 91.6 L219.2 91.2 L220.8 90.7 L222.4 89.3 L224.0 88.7 L225.6 87.4 L227.2 86.0 L228.8 84.7 L230.4 83.8 L232.0 84.6 L233.5 84.9 L235.1 82.9 L236.7 83.9 L238.3 83.7 L239.8 83.6 L241.3 82.8 L242.9 84.1 L244.4 85.5 L246.0 85.9 L247.5 86.9 L249.1 87.0 L250.7 87.0 L252.2 87.6 L253.7 87.7 L255.2 87.7 L256.8 88.0 L258.4 88.5 L259.9 87.1 L261.5 87.8 L263.0 87.5 L264.6 87.7 L266.1 88.8 L267.7 88.6 L269.2 88.3 L270.7 87.9 L272.2 87.9 L273.8 87.7 L275.3 86.8 L276.8 86.1 L278.3 86.4 L279.8 86.0 L281.4 85.8 L282.9 85.9 L284.0 86.0"/>
  <path class="lln-run" d="M44.0 150.0 L68.1 150.0 L82.2 150.0 L92.2 120.0 L99.9 102.0 L106.3 110.0 L111.6 98.6 L116.2 90.0 L120.3 96.7 L124.0 90.0 L127.3 95.5 L130.3 90.0 L133.1 85.4 L135.7 90.0 L138.1 94.0 L140.3 90.0 L142.4 93.5 L144.4 96.7 L146.3 99.5 L148.1 102.0 L149.8 104.3 L151.4 100.9 L152.9 103.0 L155.8 102.0 L158.5 101.1 L161.0 104.5 L163.3 103.5 L165.5 99.1 L167.5 102.0 L169.5 104.6 L171.3 103.8 L173.0 103.2 L174.7 102.6 L176.3 102.0 L177.8 101.5 L179.9 97.2 L181.9 95.7 L183.9 94.3 L185.7 95.1 L187.4 93.9 L189.0 90.9 L190.6 90.0 L192.6 90.0 L194.5 91.6 L196.2 93.0 L197.9 92.9 L199.6 91.4 L201.1 92.6 L202.9 91.9 L204.7 91.2 L206.4 90.6 L207.9 90.0 L209.5 88.5 L211.2 89.5 L212.8 89.5 L214.4 87.8 L215.9 89.6 L217.6 90.8 L219.2 91.2 L220.8 91.5 L222.4 92.8 L224.0 94.0 L225.6 93.9 L227.2 94.6 L228.8 92.4 L230.4 92.2 L232.0 93.2 L233.5 94.1 L235.1 92.7 L236.7 92.8 L238.3 91.3 L239.8 90.9 L241.3 91.0 L242.9 91.2 L244.4 91.5 L246.0 91.6 L247.5 91.7 L249.1 92.0 L250.7 92.3 L252.2 93.6 L253.7 94.0 L255.2 93.4 L256.8 93.8 L258.4 93.8 L259.9 93.4 L261.5 94.0 L263.0 94.1 L264.6 94.2 L266.1 94.0 L267.7 93.7 L269.2 94.3 L270.7 93.9 L272.2 94.0 L273.8 94.1 L275.3 94.8 L276.8 94.1 L278.3 93.7 L279.8 93.6 L281.4 93.2 L282.9 93.5 L284.0 93.2"/>
  <path class="lln-hi" d="M44.0 30.0 L68.1 30.0 L82.2 30.0 L92.2 30.0 L99.9 30.0 L106.3 50.0 L111.6 64.3 L116.2 60.0 L120.3 56.7 L124.0 66.0 L127.3 73.6 L130.3 80.0 L133.1 76.2 L135.7 81.4 L138.1 86.0 L140.3 90.0 L142.4 86.5 L144.4 83.3 L146.3 80.5 L148.1 84.0 L149.8 87.1 L151.4 90.0 L152.9 92.6 L155.8 87.6 L158.5 83.3 L161.0 79.7 L163.3 80.3 L165.5 84.5 L167.5 81.4 L169.5 78.6 L171.3 82.3 L173.0 82.7 L174.7 85.8 L176.3 88.7 L177.8 91.3 L179.9 92.4 L181.9 93.4 L183.9 92.1 L185.7 95.1 L187.4 95.8 L189.0 96.5 L190.6 95.3 L192.6 95.0 L194.5 94.7 L196.2 97.5 L197.9 97.1 L199.6 98.2 L201.1 99.1 L202.9 98.0 L204.7 97.1 L206.4 96.2 L207.9 95.4 L209.5 94.6 L211.2 93.4 L212.8 92.3 L214.4 93.1 L215.9 93.0 L217.6 92.4 L219.2 91.9 L220.8 90.7 L222.4 91.4 L224.0 90.7 L225.6 89.4 L227.2 89.7 L228.8 89.4 L230.4 89.4 L232.0 87.9 L233.5 87.4 L235.1 88.3 L236.7 88.6 L238.3 88.2 L239.8 87.9 L241.3 88.6 L242.9 88.8 L244.4 90.0 L246.0 91.3 L247.5 91.0 L249.1 91.0 L250.7 90.5 L252.2 90.9 L253.7 89.7 L255.2 89.6 L256.8 90.7 L258.4 90.3 L259.9 89.0 L261.5 89.7 L263.0 89.2 L264.6 89.2 L266.1 89.4 L267.7 89.7 L269.2 89.2 L270.7 88.9 L272.2 88.9 L273.8 89.1 L275.3 89.8 L276.8 89.6 L278.3 89.9 L279.8 90.7 L281.4 90.6 L282.9 90.4 L284.0 90.1"/>
  <text class="fig-text" x="105.9" y="26">5 heads in a row: 5/5</text>
  <text class="fig-text" x="284.0" y="80.0" text-anchor="end">true 0.5</text>
</svg>
```

```html figure=axioms
<svg viewBox="0 0 300 174" role="img" aria-label="Two step panels on the six faces of a die. Axiom 1: the event S holds all six faces, 6 of 6, so P(S) = 1. Axiom 3: E1 = 1, 2 and E2 = 5 share no face, so P(E1 or E2) = 2/6 + 1/6 = 3/6, the same as counting the 3 faces 1, 2 and 5.">
  <style>.axioms-cell { fill: var(--surface); stroke: var(--line); } .axioms-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .axioms-frame { fill: none; stroke: var(--muted); }</style>
  <text class="fig-text" x="8" y="15">axiom 1: S, 6 of 6</text>
  <text class="fig-text" x="292" y="15" text-anchor="end">P(S) = 1</text>
  <rect class="axioms-frame" x="8" y="24" width="284" height="44" rx="3"/>
  <text class="fig-note" x="284" y="50" text-anchor="end">S</text>
  <rect class="axioms-pick" x="16" y="30" width="32" height="32" rx="3"/>
  <text class="fig-text" x="32" y="50" text-anchor="middle">1</text>
  <rect class="axioms-pick" x="58" y="30" width="32" height="32" rx="3"/>
  <text class="fig-text" x="74" y="50" text-anchor="middle">2</text>
  <rect class="axioms-pick" x="100" y="30" width="32" height="32" rx="3"/>
  <text class="fig-text" x="116" y="50" text-anchor="middle">3</text>
  <rect class="axioms-pick" x="142" y="30" width="32" height="32" rx="3"/>
  <text class="fig-text" x="158" y="50" text-anchor="middle">4</text>
  <rect class="axioms-pick" x="184" y="30" width="32" height="32" rx="3"/>
  <text class="fig-text" x="200" y="50" text-anchor="middle">5</text>
  <rect class="axioms-pick" x="226" y="30" width="32" height="32" rx="3"/>
  <text class="fig-text" x="242" y="50" text-anchor="middle">6</text>
  <text class="fig-text" x="8" y="92">axiom 3: no face shared</text>
  <text class="fig-text" x="292" y="92" text-anchor="end">2/6 + 1/6 = 3/6</text>
  <rect class="axioms-frame" x="8" y="101" width="284" height="44" rx="3"/>
  <text class="fig-note" x="284" y="127" text-anchor="end">S</text>
  <rect class="axioms-pick" x="16" y="107" width="32" height="32" rx="3"/>
  <text class="fig-text" x="32" y="127" text-anchor="middle">1</text>
  <rect class="axioms-pick" x="58" y="107" width="32" height="32" rx="3"/>
  <text class="fig-text" x="74" y="127" text-anchor="middle">2</text>
  <rect class="axioms-cell" x="100" y="107" width="32" height="32" rx="3"/>
  <text class="fig-note" x="116" y="127" text-anchor="middle">3</text>
  <rect class="axioms-cell" x="142" y="107" width="32" height="32" rx="3"/>
  <text class="fig-note" x="158" y="127" text-anchor="middle">4</text>
  <rect class="axioms-pick" x="184" y="107" width="32" height="32" rx="3"/>
  <text class="fig-text" x="200" y="127" text-anchor="middle">5</text>
  <rect class="axioms-cell" x="226" y="107" width="32" height="32" rx="3"/>
  <text class="fig-note" x="242" y="127" text-anchor="middle">6</text>
  <path class="fig-line" d="M16 153 H90 M16 149 V153 M90 149 V153"/>
  <text class="fig-note" x="53" y="166" text-anchor="middle">E1</text>
  <path class="fig-line" d="M184 153 H216 M184 149 V153 M216 149 V153"/>
  <text class="fig-note" x="200" y="166" text-anchor="middle">E2</text>
</svg>
```

```html figure=scale
<svg viewBox="0 0 300 128" role="img" aria-label="A line from 0 to 1. At 0, a 7 on one die: impossible. At 1/6, a 6. At 1/2, an odd number: as likely as not. At 2/3, less than 5. At 1, a face from 1 to 6: certain.">
  <style>.scale-ev { stroke: var(--accent); stroke-width: 1.5; } .scale-axis { stroke: var(--fg); }</style>
  <text class="fig-note" x="16" y="18">impossible</text>
  <text class="fig-note" x="150" y="18" text-anchor="middle">as likely as not</text>
  <text class="fig-note" x="284" y="18" text-anchor="end">certain</text>
  <path class="scale-axis" d="M24 46 H276"/>
  <path class="scale-ev" d="M24.0 38 V54"/>
  <text class="fig-text" x="24.0" y="68" text-anchor="middle">0</text>
  <path class="scale-ev" d="M66.0 38 V54"/>
  <text class="fig-text" x="66.0" y="68" text-anchor="middle">1/6</text>
  <path class="scale-ev" d="M150.0 38 V54"/>
  <text class="fig-text" x="150.0" y="68" text-anchor="middle">1/2</text>
  <path class="scale-ev" d="M192.0 38 V54"/>
  <text class="fig-text" x="192.0" y="68" text-anchor="middle">2/3</text>
  <path class="scale-ev" d="M276.0 38 V54"/>
  <text class="fig-text" x="276.0" y="68" text-anchor="middle">1</text>
  <text class="fig-note" x="24.0" y="84" text-anchor="middle">a 7</text>
  <text class="fig-note" x="66.0" y="84" text-anchor="middle">a 6</text>
  <text class="fig-note" x="150.0" y="84" text-anchor="middle">odd</text>
  <text class="fig-note" x="192.0" y="100" text-anchor="middle">less than 5</text>
  <text class="fig-note" x="284.0" y="84" text-anchor="end">1 to 6</text>
  <text class="fig-note" x="150" y="122" text-anchor="middle">further right: more likely</text>
</svg>
```

```html figure=addition
<svg viewBox="0 0 300 380" role="img" aria-label="Three step panels of one Venn diagram of a die. A, odd, holds 1, 3 and 5; B, less than 5, holds 1, 2, 3 and 4; they overlap in 1 and 3; 6 lies outside both. Step 1: P(A) = 3/6. Step 2: adding P(B) = 4/6 gives 7/6, because 1 and 3 are counted twice. Step 3: taking away the overlap, 2/6, gives 5/6, each of the five faces 1 to 5 counted once.">
  <style>.addition-frame { fill: none; stroke: var(--muted); } .addition-off { fill: none; stroke: var(--muted); } .addition-on { fill: none; stroke: var(--accent); stroke-width: 1.5; } .addition-acc { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="15">1  P(A) = 3/6</text>
  <text class="fig-note" x="292" y="15" text-anchor="end">A odd, B less than 5</text>
  <rect class="addition-frame" x="8" y="24" width="284" height="92" rx="3"/>
  <text class="fig-note" x="284" y="40" text-anchor="end">S</text>
  <circle class="addition-on" cx="126" cy="66" r="34"/>
  <circle class="addition-off" cx="174" cy="66" r="34"/>
  <text class="fig-note" x="91" y="40" text-anchor="end">A</text>
  <text class="fig-note" x="209" y="40">B</text>
  <text class="fig-text" x="106" y="70" text-anchor="middle">5</text>
  <text class="fig-text" x="150" y="62" text-anchor="middle">1</text>
  <text class="fig-text" x="150" y="80" text-anchor="middle">3</text>
  <text class="fig-note" x="192" y="62" text-anchor="middle">2</text>
  <text class="fig-note" x="192" y="80" text-anchor="middle">4</text>
  <text class="fig-note" x="44" y="70" text-anchor="middle">6</text>
  <text class="fig-text" x="8" y="143">2  add P(B) = 4/6: 7/6</text>
  <text class="fig-note" x="292" y="143" text-anchor="end">more than 1</text>
  <rect class="addition-frame" x="8" y="152" width="284" height="92" rx="3"/>
  <text class="fig-note" x="284" y="168" text-anchor="end">S</text>
  <circle class="addition-on" cx="126" cy="194" r="34"/>
  <circle class="addition-on" cx="174" cy="194" r="34"/>
  <text class="fig-note" x="91" y="168" text-anchor="end">A</text>
  <text class="fig-note" x="209" y="168">B</text>
  <text class="fig-text" x="106" y="198" text-anchor="middle">5</text>
  <text class="fig-text addition-acc" x="150" y="190" text-anchor="middle">1</text>
  <text class="fig-text addition-acc" x="150" y="208" text-anchor="middle">3</text>
  <text class="fig-text" x="192" y="190" text-anchor="middle">2</text>
  <text class="fig-text" x="192" y="208" text-anchor="middle">4</text>
  <text class="fig-note" x="44" y="198" text-anchor="middle">6</text>
  <text class="fig-text addition-acc" x="150" y="238" text-anchor="middle">counted twice</text>
  <text class="fig-text" x="8" y="271">3  minus overlap 2/6: 5/6</text>
  <text class="fig-note" x="292" y="271" text-anchor="end">5 of 6</text>
  <rect class="addition-frame" x="8" y="280" width="284" height="92" rx="3"/>
  <text class="fig-note" x="284" y="296" text-anchor="end">S</text>
  <circle class="addition-on" cx="126" cy="322" r="34"/>
  <circle class="addition-on" cx="174" cy="322" r="34"/>
  <text class="fig-note" x="91" y="296" text-anchor="end">A</text>
  <text class="fig-note" x="209" y="296">B</text>
  <text class="fig-text" x="106" y="326" text-anchor="middle">5</text>
  <text class="fig-text" x="150" y="318" text-anchor="middle">1</text>
  <text class="fig-text" x="150" y="336" text-anchor="middle">3</text>
  <text class="fig-text" x="192" y="318" text-anchor="middle">2</text>
  <text class="fig-text" x="192" y="336" text-anchor="middle">4</text>
  <text class="fig-note" x="44" y="326" text-anchor="middle">6</text>
  <text class="fig-note addition-acc" x="150" y="366" text-anchor="middle">counted once</text>
</svg>
```

```html figure=complement
<svg viewBox="0 0 300 124" role="img" aria-label="A Venn diagram of a die. The event A, a 6, is a circle holding 6. The faces 1 to 5 lie outside it: the complement of A. P(A) = 1/6, so the complement has probability 1 − 1/6 = 5/6.">
  <style>.complement-frame { fill: none; stroke: var(--muted); } .complement-on { fill: none; stroke: var(--accent); stroke-width: 1.5; } .complement-brace { fill: none; stroke: var(--fg); }</style>
  <text class="fig-text" x="8" y="15">not a 6: 1 − 1/6 = 5/6</text>
  <rect class="complement-frame" x="8" y="24" width="284" height="92" rx="3"/>
  <text class="fig-note" x="284" y="40" text-anchor="end">S</text>
  <circle class="complement-on" cx="236" cy="70" r="26"/>
  <text class="fig-text" x="236" y="74" text-anchor="middle">6</text>
  <text class="fig-note" x="204" y="48" text-anchor="end">A</text>
  <text class="fig-text" x="40" y="64" text-anchor="middle">1</text>
  <text class="fig-text" x="72" y="64" text-anchor="middle">2</text>
  <text class="fig-text" x="104" y="64" text-anchor="middle">3</text>
  <text class="fig-text" x="136" y="64" text-anchor="middle">4</text>
  <text class="fig-text" x="168" y="64" text-anchor="middle">5</text>
  <path class="complement-brace" d="M34 74 V78 H174 V74"/>
  <text class="fig-note" x="104.0" y="94" text-anchor="middle">complement of A</text>
</svg>
```
