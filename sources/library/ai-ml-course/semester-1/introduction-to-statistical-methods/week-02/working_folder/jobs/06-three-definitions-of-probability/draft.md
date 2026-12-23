---
title: "Three definitions of probability, and the addition rule"
date: 2026-10-31
description: "Three ways to assign a probability, the addition rule for A or B, the complement rule, and exactly one of two events."
---

Machine learning uses probability from the start. A test score of 92 percent is a probability measured from data. [IID](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/) (independent and identically distributed) data, the assumption behind most training, is defined with probabilities. So where does a probability come from?

The probability of an event is a number from 0 to 1 that says how likely the event is. There are three ways to get that number: count equally likely outcomes, count how often the event happened in trials, or set down three rules that any probability must obey. This post covers all three, then uses the rules to prove the addition rule for "A or B", the complement rule, and a formula for exactly one of two events.

A few reminders from the [previous post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/). A [sample space](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/) $S$ is the set of all outcomes of a [random experiment](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/). An [event](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/) is a subset of $S$. The [complement](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/) $A^c$ is the set of outcomes not in $A$. The [union](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/) $A \cup B$ is the set of outcomes in $A$ or $B$ or both. The [intersection](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/) $A \cap B$ is the set of outcomes in both. Two events are [mutually exclusive](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/) when they share no outcome.

## The classical definition

Roll a fair die. The sample space is $S = \{1, 2, 3, 4, 5, 6\}$, six equally likely outcomes. Before looking at the figure: what is the chance of an odd number? Of a number less than 5?

```figure
classical
Two events on the six faces of a fair die, with the count of favourable outcomes and the probability of each.
```

Odd numbers are 1, 3, and 5: three of six outcomes, so the probability is $\frac{3}{6} = \frac{1}{2}$. Numbers less than 5 are 1, 2, 3, and 4: four of six, so $\frac{4}{6} = \frac{2}{3}$.

The **classical definition** applies when $S$ has a finite number of outcomes and every outcome is equally likely:

$$
P(E) = \frac{\text{outcomes in } E}{\text{outcomes in } S}
$$

The outcomes in $E$ are called the favourable outcomes (favourable only means "belongs to the event", nobody has to want it). The outcomes in $S$ are the possible outcomes.

The chance of a 3 on a fair die, $\frac{1}{6}$, comes from the same count: one favourable outcome out of six. That value appeared in [week 1](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/) as a known fact. Now you can see where it comes from.

A fair die is a cube with its weight in the centre, no face favoured, so the six outcomes really are equally likely. No throw is needed. The number comes from counting alone.

But consider a loaded die, weighted so that 6 comes up more often than the other faces. It still has six faces, so the classical count still says $\frac{1}{6}$ for a 6, and that is wrong. The classical definition also has nothing to say about questions with no equally likely outcomes, such as the chance that a request to a server fails.

## The empirical definition

Take the loaded die and roll it many times. Count how many sixes come up. That fraction is the **empirical** probability, also called the **relative frequency**: the fraction of trials in which the event happened. A trial is one run of the experiment.

$$
\text{empirical} = \frac{\text{times } E \text{ occurred}}{\text{trials}}
$$

The word [empirical](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/) means taken from observation. Another way to say it: the fraction of the time similar events happened in the past.

Suppose you roll both dice 600 times each and count the sixes. With a fair die, a probability of $\frac{1}{6}$ would give exactly 100 sixes out of 600. Before looking at the figure: how far from 100 would you expect the count to be?

```figure
loaded
Bar charts of 600 rolls of a fair die and a loaded die, with a dashed line at 100 and the count of sixes highlighted.
```

The fair die's counts run from 89 to 114. None is exactly 100. The six came up 94 times, giving an empirical probability of $\frac{94}{600} \approx 0.157$, near the true $\frac{1}{6} \approx 0.167$. The loaded die's six came up 147 times: $\frac{147}{600} = 0.245$.

In 600 rolls of a fair die, one given face's count is within 9 of 100 in about 7 sets of rolls out of 10, and within 18 in about 19 out of 20. Run another 600 rolls and you get other counts. An empirical value is an estimate: it changes from one set of trials to the next.

The classical and empirical definitions are the two kinds of **objective probability**, counts anyone can repeat and check. They stand apart from subjective probability, which is one person's degree of belief.

The empirical definition works where the classical one cannot. Server logs: 37 failed requests out of 10,000, giving an estimated 0.0037 for the chance that a request fails. A test score: 184 of 200 rows right, giving an estimated 0.92 for the chance that the model gets a new row right.

## The law of large numbers

The first few trials can mislead. Five tosses of a fair coin have $2^5 = 32$ equally likely sequences, only one of which is all heads. So all heads happens in about 1 run out of 32. After that run, the empirical probability of heads is $\frac{5}{5} = 1$, far from $\frac{1}{2}$. Nothing is wrong with the coin. Five tosses are too few.

```figure
lln
Three runs of 1000 simulated tosses of a fair coin, showing the fraction of heads after each toss. The highlighted run starts with five heads in a row.
```

All three runs swing widely over the first ten tosses, then close in on 0.5. The highlighted run starts at a fraction of 1 (five heads in a row) and ends at 0.473. The other two end at 0.499 and 0.533.

The **law of large numbers** says: over a large number of independent trials, run the same way each time, the empirical probability of an event tends to its true probability, the event's actual chance. The same law appears in [IID data](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/), where a score on many independent test rows comes close to the model's true accuracy.

"Tends to" means comes close, not lands exactly on. Exactly 500 heads in 1,000 tosses happens in only about 1 run in 40. But more tosses make the fraction land near 0.5 more often. After 100 tosses, the fraction falls between 0.45 and 0.55 in about 73 runs out of 100. After 1,000 tosses, more than 998 in 1,000.

The coin does not make up for an early run of heads. After five heads in a row, the next toss is still heads with chance $\frac{1}{2}$. The fraction drifts back toward 0.5 because later tosses far outnumber the first five.

How many tosses before the running fraction stays between 0.45 and 0.55? Try the demo below. It starts after five heads in a row. Each tap tosses as many again as there are so far, so the count doubles: 5, 10, 20, and so on up to 10,240. The line shows the running fraction of heads, with two grey lines at 0.45 and 0.55 and the true value 0.5 as a dashed line.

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

In most runs the line leaves the band now and then over the first hundred or two hundred tosses. In 9 runs out of 10, it stays inside from about 400 on, and nearly always from 1,000 on. Each new run takes a different path, closing in on 0.5.

## Empirical and true probability

There are two different numbers to keep apart.

The **true probability** is the event's actual chance: a property of the coin or die and of the way it is thrown. It is usually unknown. The fraction from many trials estimates it.

Two related pairs of words are common. Theoretical probability is worked out from a model of the experiment, such as "the six faces are equally likely". Experimental probability is seen in trials.

The classical count is sure to give the true probability when the outcomes really are equally likely. When they are not, it can be wrong, as with a 6 on the loaded die. The numbers from the two dice, side by side:

| | Fair | Loaded |
| --- | --- | --- |
| Count | 1/6 | 1/6 |
| Rolls | 0.157 | 0.245 |
| True | 1/6 | 0.25 |

(Both dice's roll counts are made up: the fair die's to look like real rolls, the loaded die's to match a true chance of 0.25 for a 6.)

For the fair die, all three values are close. For the loaded die, only the rolls come near the truth. The classical count says $\frac{1}{6}$, which is wrong, because the faces are not equally likely.

Two different methods, then. The classical definition counts outcomes, assumes they are equally likely, and needs no trials. The empirical definition counts results and needs trials.

## The axiomatic definition

Neither definition says what a probability is in general. The classical one needs equally likely outcomes. The empirical one gives a new estimate for every set of trials.

Events are sets. A probability is a number assigned to each set, obeying a few rules. When those rules hold, everything known about sets can be used on probabilities.

An **axiom** is a rule assumed without proof, from which the rest of a theory is derived. The axioms of probability are chosen with care, not at will: each one holds for every classical count and every empirical frequency, so whatever follows from them is true of real chances.

A **probability** is a number $P(E)$ assigned to each event $E$ of a random experiment with sample space $S$, such that:

1. $P(S) = 1$
2. $0 \le P(E) \le 1$ for every event $E$
3. If $E_1 \cap E_2 = \varnothing$, then $P(E_1 \cup E_2) = P(E_1) + P(E_2)$

Here $E_1$ and $E_2$ are any two mutually exclusive events, and $\varnothing$ is the empty set, the null event (no outcomes). Later posts refer to these as axiom 1, axiom 2, and axiom 3.

```figure
axioms
Axiom 1 and axiom 3 shown on the six faces of a die.
```

Axiom 1 on the die: $S$ holds all six faces, 6 of 6, so $P(S) = 1$. This is because some outcome of $S$ occurs on every trial. Axiom 3: $E_1 = \{1, 2\}$ and $E_2 = \{5\}$ share no face, so $P(E_1 \cup E_2) = \frac{2}{6} + \frac{1}{6} = \frac{3}{6}$, the same as counting the 3 faces of the union.

Axiom 2 includes both endpoints because $\varnothing$ and $S$ are themselves events. And $P(\varnothing) = 0$ follows from the axioms: $S$ and $\varnothing$ share no outcome and their union is $S$, so axiom 3 gives $P(S) = P(S) + P(\varnothing)$, which forces $P(\varnothing) = 0$.

Axiom 3 extends to any finite number of events, as long as every pair is mutually exclusive. For three events where $E_1 \cup E_2$ shares nothing with $E_3$:

$$
\begin{aligned}
&P(E_1 \cup E_2 \cup E_3) \\
&= P(E_1 \cup E_2) + P(E_3) \\
&= P(E_1) + P(E_2) + P(E_3)
\end{aligned}
$$

The single outcomes of a finite $S$ are mutually exclusive and together make up $S$, so their probabilities add to 1. For a fair die: six times $\frac{1}{6}$ is 1. For the loaded die: 0.15 for each of faces 1 to 5 and 0.25 for a 6, giving $5 \times 0.15 + 0.25 = 1$. That is a valid probability assignment, one that the classical count could never give. More lists of numbers are checked in the [worked problems](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-probability-worked-examples/).

Both earlier definitions obey the three rules. A classical count of $S$ over itself is 1. A count is between none and all. Counts of sets with nothing in common add. The same holds for empirical fractions.

If you work with Java interfaces, think of the axioms as the contract of an interface. Any assignment of numbers to events that meets the contract is a probability. The classical count and the empirical fraction are two implementations. The contract says what every probability must satisfy, but it does not say which number a particular event gets.

## Probability as a scale

Axiom 2 puts every probability on one line from 0 to 1.

```figure
scale
Events of one fair die placed on a scale from 0 (impossible) to 1 (certain).
```

A 7 on one die sits at 0: impossible. A 6 at $\frac{1}{6}$. An odd number at $\frac{1}{2}$: as likely as not. A number less than 5 at $\frac{2}{3}$. A face from 1 to 6 at 1: certain. Further right means more likely. Near 0, rare. At 0.5, just as likely to happen as not.

## The addition rule

Let $A$ be the event "odd" ($\{1, 3, 5\}$) and $B$ the event "less than 5" ($\{1, 2, 3, 4\}$). What is the chance of a number that is odd or less than 5? Try adding the two separate chances. Then check whether the answer satisfies axiom 2.

$\frac{3}{6} + \frac{4}{6} = \frac{7}{6}$. That is more than 1, which axiom 2 rules out. The overlap $\{1, 3\}$ has been counted twice: once inside $A$ and once inside $B$.

```figure
addition
Three steps on one Venn diagram, showing why the overlap must be subtracted to get the probability of A or B.
```

Subtracting the overlap $\frac{2}{6}$ gives $\frac{5}{6}$, with each of the five faces 1 through 5 counted exactly once.

The **addition rule** holds for any two events:

$$
P(A \cup B) = P(A) + P(B) - P(A \cap B)
$$

For the die: $\frac{3}{6} + \frac{4}{6} - \frac{2}{6} = \frac{5}{6}$.

Here is why, from axiom 3. Call "$B$ only" the outcomes of $B$ not in $A$, the event $B \cap A^c$. The union $A \cup B$ splits into $A$ and "$B$ only", which share no outcome. And $B$ itself splits into $A \cap B$ and "$B$ only", again with nothing shared. Applying axiom 3 to each split:

$$
\begin{aligned}
P(A \cup B) &= P(A) + P(B \text{ only}) \\
P(B) &= P(A \cap B) + P(B \text{ only})
\end{aligned}
$$

Subtract the second equation from the first to remove the "$B$ only" term:

$$
\begin{aligned}
&P(A \cup B) - P(B) \\
&= P(A) - P(A \cap B)
\end{aligned}
$$

Move $P(B)$ to the right side and you have the addition rule.

When $A$ and $B$ are mutually exclusive, $A \cap B = \varnothing$ and $P(A \cap B) = 0$, so the rule becomes axiom 3 itself: $P(A \cup B) = P(A) + P(B)$. For odd and even on one die: $\frac{1}{2} + \frac{1}{2} = 1$.

## The complement rule

$A$ and $A^c$ share no outcome and together make up $S$. Apply axiom 3, then axiom 1:

$$
\begin{aligned}
P(A) + P(A^c) &= P(A \cup A^c) \\
&= P(S) = 1
\end{aligned}
$$

The **complement rule** follows, for any event and in either direction: $P(A^c) = 1 - P(A)$ and $P(A) = 1 - P(A^c)$.

```figure
complement
The event A (a 6) and its complement (the faces 1 to 5) on a Venn diagram.
```

The complement rule is useful when the complement is easier to count. Three tosses of a fair coin give $2^3 = 8$ equally likely sequences, from HHH to TTT. The event "at least one head" covers 7 of them. Its complement "no heads" is only TTT, one sequence. So $1 - \frac{1}{8} = \frac{7}{8}$.

## Exactly one of two events

A [Venn diagram](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/) of two circles divides $S$ into four regions: $A$ only, both, $B$ only, and neither. No two regions share an outcome, and together they make up $S$, so their probabilities add to 1.

"$A$ only" means $A$ happens and $B$ does not: the event $A \cap B^c$. Since $A$ splits into $A \cap B$ and "$A$ only" with nothing shared, axiom 3 gives, for any two events:

$$
\begin{aligned}
&P(A \cap B^c) \\
&= P(A) - P(A \cap B)
\end{aligned}
$$

"Exactly one of the two" means $A$ only or $B$ only. These two regions share no outcome, so their probabilities add. That gives $P(A) - P(A \cap B)$ for the first and $P(B) - P(A \cap B)$ for the second. For any two events:

$$
\begin{aligned}
&P(\text{exactly one}) \\
&= P(A) + P(B) - 2P(A \cap B)
\end{aligned}
$$

The difference between this and the addition rule is the coefficient in front of $P(A \cap B)$. "At least one" (the union) keeps the overlap, counted once. "Exactly one" leaves the overlap out altogether, and since $P(A) + P(B)$ includes the overlap twice, it must be subtracted twice.

An equivalent form: exactly one is $P(A \cup B) - P(A \cap B)$.

Two more events that come up often, both found through the complement rule:

- **Neither**: outside both circles, the complement of the union. $P(\text{neither}) = 1 - P(A \cup B)$.
- **Not both**: everything except the overlap, the complement of the intersection. $P(\text{not both}) = 1 - P(A \cap B)$. This includes the neither, $A$ only, and $B$ only regions.

The set identities behind these two are **De Morgan's laws**:

$$
\begin{aligned}
A^c \cap B^c &= (A \cup B)^c \\
A^c \cup B^c &= (A \cap B)^c
\end{aligned}
$$

If you have written Java, you have used them: `!a && !b` is the same test as `!(a || b)`, and `!a || !b` is the same test as `!(a && b)`.

The same four regions, with conditions placed on them, appear in the post on [Venn regions and conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/04-conditional-probability-with-venn-regions/).

### Worked example: two services from one company

Households in a suburb: 60 percent get internet from the cable company, 80 percent get television from it, and 50 percent get both. One household is picked at random. What is the chance of at least one of the two services? Of exactly one?

Let $A$ be internet, so $P(A) = 0.6$. Let $B$ be television, so $P(B) = 0.8$. And $P(A \cap B) = 0.5$.

At least one is the union. By the addition rule:

$$
0.6 + 0.8 - 0.5 = 0.9
$$

Before looking at the figure: what probability goes in each of the four Venn regions?

```figure
exactlyone
The four regions of the two-service Venn diagram, with the two only-regions shaded.
```

Internet only is $0.6 - 0.5 = 0.1$. Television only is $0.8 - 0.5 = 0.3$. So exactly one of the two is $0.1 + 0.3 = 0.4$. The formula confirms it: $0.6 + 0.8 - 2 \times 0.5 = 0.4$.

Neither service: $1 - 0.9 = 0.1$. Not both: $1 - 0.5 = 0.5$.

Check: $0.1 + 0.5 + 0.3 + 0.1 = 1$. The four regions add to 1, as they must.

### Worked example: two events from their union and overlap

Given $P(A \cup B) = \frac{7}{8}$, $P(A \cap B) = \frac{1}{4}$, and $P(A^c) = \frac{5}{8}$. Find $P(A)$, $P(B)$, and $P(A \cap B^c)$.

Start with the complement rule: $P(A) = 1 - \frac{5}{8} = \frac{3}{8}$.

Rearrange the addition rule to solve for $P(B)$:

$$
\begin{aligned}
P(B) &= P(A \cup B) - P(A) \\
&\quad + P(A \cap B) \\
&= \tfrac{7}{8} - \tfrac{3}{8} + \tfrac{2}{8} = \tfrac{3}{4}
\end{aligned}
$$

$A$ only: $\frac{3}{8} - \frac{2}{8} = \frac{1}{8}$.

### Worked example: the largest product

$A$ and $B$ are mutually exclusive, and $A \cup B = S$ ([exhaustive](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/)). What is the largest possible value of $P(A)\,P(B)$?

Since $A$ and $B$ are mutually exclusive, axiom 3 applies. Since they are exhaustive, their union is $S$, so axiom 1 gives $P(A) + P(B) = P(S) = 1$. With $p = P(A)$, that makes $P(B) = 1 - p$, and $B = A^c$.

The product is $p(1 - p)$, where $p$ is between 0 and 1. Complete the square:

$$
p(1 - p) = \frac{1}{4} - \left(p - \frac{1}{2}\right)^2
$$

The squared term is never below 0, and equals 0 only when $p = \frac{1}{2}$. So the largest product is $\frac{1}{4}$, reached when both chances are $\frac{1}{2}$, as for odd and even on a fair die.

Some values: $p = 0.1$ gives 0.09, $p = 0.3$ gives 0.21, $p = 0.5$ gives 0.25, $p = 0.7$ gives 0.21.

Note that $P(A)\,P(B)$ is not $P(A \cap B)$, which is 0 here because $A$ and $B$ are mutually exclusive. The product equals the intersection only when the two events are [independent](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/), a different idea from mutually exclusive.

## The three definitions side by side

- **Classical.** Needs equally likely outcomes. Gives an exact value with no trials. Fails when outcomes are not equally likely.
- **Empirical.** Needs trials or records. Gives an estimate that varies between sets of trials. Poor when trials are few.
- **Axiomatic.** Needs only the three rules. Says what every probability must obey. Gives no number for a particular event on its own.

The true probability is none of the three. It is the value the empirical fraction tends to, and the value the classical count gives when its "equally likely" condition holds.

Next: [worked problems](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-probability-worked-examples/) on the axioms and the addition rule, among them which lists of numbers can be probabilities. Then [independent events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/), a different idea from mutually exclusive ones.

## Symbols

| Symbol | How to read it |
| --- | --- |
| $S$ | "S", the sample space, all possible outcomes |
| $P(E)$ | "P of E", the probability of event $E$ |
| $\varnothing$ | "the empty set", the null event, probability 0 |
| $A^c$ | "A complement" or "not A", outcomes of $S$ not in $A$ |
| $A \cup B$ | "A union B" or "A or B", in $A$ or $B$ or both |
| $A \cap B$ | "A intersection B" or "A and B", in both |
| $A \cap B^c$ | "A and not B", $A$ only |

## What to remember

- **Classical:** outcomes in $E$ over outcomes in $S$, only when all outcomes are equally likely. No trials needed.
- **Empirical:** times $E$ occurred over trials. An estimate that changes between sets of trials.
- **Law of large numbers:** independent trials run the same way. As they grow, the fraction tends to the true probability. Close, seldom exact.
- **Axioms:** $P(S) = 1$. $0 \le P(E) \le 1$. Mutually exclusive events add. Single outcomes of a finite $S$ add to 1.
- **Addition rule:** $P(A) + P(B) - P(A \cap B)$. The overlap is counted twice, so subtract it once.
- **Complement rule:** $P(A^c) = 1 - P(A)$.
- **$A$ only:** $P(A) - P(A \cap B)$. **Exactly one:** $P(A) + P(B) - 2P(A \cap B)$.
- **Neither:** $1 - P(A \cup B)$. **Not both:** $1 - P(A \cap B)$.

## Test yourself

1. One card is drawn from a shuffled deck of 52. What is the probability of drawing a red card or a face card (jack, queen, king)?

2. Which definition gives each number, or is it not a probability at all? (a) 37 of last month's 10,000 requests failed, so the chance that the next one fails is estimated at 0.0037. (b) A fair die shows a number above 4 with chance $\frac{1}{3}$. (c) A coin with $P(\text{heads}) = 0.6$ and $P(\text{tails}) = 0.5$.

3. Find the error: "By the law of large numbers, a fair coin tossed 1,000 times gives exactly 500 heads."

4. Two dice are rolled together, giving 36 equally likely pairs. Use the complement rule to find the probability that the two numbers are different.

5. A model gets 184 of 200 test rows right. Which definition gives 0.92? What does the law of large numbers say about 2,000 rows from the same source?

6. On one fair die, let $A$ be "even" and $B$ be "more than 3". List the six faces in their Venn regions. Find $P(A \cup B)$ by counting, then by the addition rule.

7. $P(A) = P(B)$. The chance that both happen is $\frac{1}{6}$, and the chance that neither happens is also $\frac{1}{6}$. Find $P(A \cup B)$, $P(A)$, the chance of "not both", and the chance of exactly one.

> **Answers.**
>
> 1. There are 26 red cards, 12 face cards, and 6 that are both (the red jacks, queens, and kings). By the addition rule: $\frac{26}{52} + \frac{12}{52} - \frac{6}{52} = \frac{32}{52} = \frac{8}{13} \approx 0.62$.
>
> 2. (a) Empirical: an estimate of the true chance from observed trials. (b) Classical: faces 5 and 6 out of six equally likely faces, $\frac{2}{6} = \frac{1}{3}$. (c) Not a probability. Heads and tails are mutually exclusive and together make up $S$, so by axioms 1 and 3 their probabilities must add to 1. But $0.6 + 0.5 = 1.1$.
>
> 3. The law says the fraction tends to 0.5, meaning it is close to 0.5 after many tosses. It does not promise exactly 500 heads. Exactly 500 heads in 1,000 tosses happens in only about 1 run in 40.
>
> 4. The complement is "same number on both": the pairs $(1,1)$ through $(6,6)$, which is 6 pairs. So $1 - \frac{6}{36} = \frac{30}{36} = \frac{5}{6}$.
>
> 5. Empirical: 184 of 200 trials. With 2,000 independent rows from the same source, the law of large numbers says the score tends to be closer to the model's true accuracy, giving a better estimate, though still not exact.
>
> 6. $A = \{2, 4, 6\}$, $B = \{4, 5, 6\}$, $A \cap B = \{4, 6\}$. Face 2 is in $A$ only. Face 5 is in $B$ only. Faces 1 and 3 are outside both. $A \cup B = \{2, 4, 5, 6\}$, so $P(A \cup B) = \frac{4}{6}$. By the addition rule: $\frac{3}{6} + \frac{3}{6} - \frac{2}{6} = \frac{4}{6}$.
>
> 7. Neither has probability $\frac{1}{6}$, so $P(A \cup B) = 1 - \frac{1}{6} = \frac{5}{6}$. By the addition rule, $\frac{5}{6} = P(A) + P(B) - \frac{1}{6}$. Since $P(A) = P(B)$, this gives $\frac{5}{6} = 2P(A) - \frac{1}{6}$, so $2P(A) = 1$ and $P(A) = \frac{1}{2}$. Not both: $1 - \frac{1}{6} = \frac{5}{6}$. Exactly one: $\frac{1}{2} + \frac{1}{2} - \frac{2}{6} = \frac{2}{3}$. Check: $\frac{2}{3} + \frac{1}{6} + \frac{1}{6} = 1$.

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

```html figure=exactlyone
<svg viewBox="0 0 300 160" role="img" aria-label="A Venn diagram of two services with a probability in each of its four regions: internet only 0.1, both 0.5, television only 0.3, neither 0.1. The two only regions are shaded: exactly one service, 0.1 + 0.3 = 0.4.">
  <style>.exactlyone-frame { fill: none; stroke: var(--muted); } .exactlyone-circle { fill: none; stroke: var(--fg); stroke-width: 1.5; } .exactlyone-shade { fill: var(--accent); fill-opacity: 0.16; fill-rule: evenodd; } .exactlyone-acc { fill: var(--accent); }</style>
  <text class="fig-text exactlyone-acc" x="8" y="15">exactly one: 0.1 + 0.3 = 0.4</text>
  <path class="exactlyone-shade" d="M68 88 A50 50 0 1 1 168 88 A50 50 0 1 1 68 88 Z M132 88 A50 50 0 1 1 232 88 A50 50 0 1 1 132 88 Z"/>
  <rect class="exactlyone-frame" x="8" y="24" width="284" height="128" rx="3"/>
  <circle class="exactlyone-circle" cx="118" cy="88" r="50"/>
  <circle class="exactlyone-circle" cx="182" cy="88" r="50"/>
  <text class="fig-note" x="76" y="46" text-anchor="end">internet</text>
  <text class="fig-note" x="284" y="46" text-anchor="end">television</text>
  <text class="fig-text" x="100" y="92" text-anchor="middle">0.1</text>
  <text class="fig-note" x="150" y="82" text-anchor="middle">both</text>
  <text class="fig-text" x="150" y="98" text-anchor="middle">0.5</text>
  <text class="fig-text" x="200" y="92" text-anchor="middle">0.3</text>
  <text class="fig-note" x="16" y="144">neither 0.1</text>
  <text class="fig-note" x="284" y="144" text-anchor="end">S</text>
</svg>
```
