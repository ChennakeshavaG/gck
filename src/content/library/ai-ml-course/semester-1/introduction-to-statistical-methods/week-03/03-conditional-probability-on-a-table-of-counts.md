---
title: "[Draft] Conditional probability on a table of counts: loan defaults by age"
date: 2026-11-14
description: "How to turn a question with \"given\" in it into notation, and why one count of 27,368 people gives three different probabilities, depending on whether it is divided by everyone, by a row or by a column of the table."
---

Data that has been counted often ends up as a table. A confusion matrix counts a model's answers by true class and by predicted class ([When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/)), and a model's scores are read off it as shares of one row or one column. Each of those shares is a conditional probability. [Conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/) defined it: $P(B \mid A)$ is the probability of $B$ once $A$ is known to have happened,

$$
P(B \mid A) = \frac{P(A \cap B)}{P(A)}
$$

defined when $P(A) > 0$. The numerator is the probability of the intersection $A \cap B$, the outcomes in both events ([Random experiments, sample spaces and events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/)). The denominator is the probability of the event after the bar, the condition. Knowing the condition shrinks the sample space $S$ to the outcomes inside it. On a table of counts, most of the work is choosing which total to divide by.

## Four steps for a question with "given"

A table counts 46,687 people who took a loan, by age group and by whether they defaulted, that is, failed to repay the loan as agreed. Two questions are asked of it:

- (a) What is the probability that a person will not default on the loan, given he or she is middle-aged?
- (b) What is the probability that a person is middle-aged, given he or she has not defaulted on the loan?

A conditional probability question can be solved in four steps:

1. Find the condition. Words such as "given" or "if" mark it: "given he or she is middle-aged" means "if the person is middle-aged".
2. Name each event in words, and give it a letter.
3. Write the question in notation, with the condition after the bar.
4. Use the formula.

```figure
method
Part (a) in the four steps. The box follows the condition: from the words of the question, to its event, to the place after the bar, to the denominator of the formula.
```

Step 3 is where most of the work is done. Once $P(A \mid B)$ is on paper, the formula says which two probabilities to find, and the rest is reading a table. With $A$ for not defaulting and $B$ for middle-aged, as in the figure, a natural slip at this step is to write $P(A \cap B)$ for "not defaulting, given middle-aged". The intersection is the chance that a person is both middle-aged and did not default, counted among everyone. "Given" asks for a share of the middle-aged only. The two numbers come out as 0.59 and 0.85.

## The loan table, a contingency table

```figure
loans
The 46,687 people counted by age group and by whether they defaulted. The totals, in full contrast, sit at the edges: a row total for each age group, a column total for no and for yes, and the grand total in the corner.
```

Each cell counts the people with one age group and one answer to "defaulted?": of the 14,089 young people, 10,503 did not default and 3,586 did. The table shows how the people are spread over two groupings at once. Counts by age group alone, three numbers adding to 46,687, would be a one-way frequency table ([The mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/)): they say how many people are middle-aged, and nothing about how many of them defaulted.

A **contingency table** is a table of counts of two categorical variables, one along the rows and one along the columns; each cell counts the cases with one value of each. A categorical variable records a category, such as an age group or a yes or no answer ([Types of data](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/01-types-of-data-and-levels-of-measurement/)). The row totals, the column totals and the grand total, everyone, sit at the edges, and they add up both ways:

$$
\begin{aligned}
10503 + 27368 + 259 &= 38130 \\
3586 + 4851 + 120 &= 8557 \\
38130 + 8557 &= 46687 \\
14089 + 32219 + 379 &= 46687
\end{aligned}
$$

In database terms the table is the result of `SELECT age_group, defaulted, COUNT(*) FROM loans GROUP BY age_group, defaulted`, with the totals added at the edges. A condition then keeps the records of one group only, one row or one column of the table, the `WHERE` clause of [Conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/).

The questions need conditional probability because age and default are linked: the share of people who defaulted differs from one age group to another, so learning a person's age changes the chance that they defaulted. The two are dependent, in the sense of [Independent events, and how they differ from mutually exclusive ones](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/).

## Naming the events

The letters used from here on are

- $A$: the person does not default on the loan;
- $B$: the person is middle-aged.

Part (a) has the condition "middle-aged", so it asks for $P(A \mid B)$. Part (b) has the condition "has not defaulted", so it asks for $P(B \mid A)$.

The letters carry no meaning of their own. With the other choice, $A$ for middle-aged and $B$ for not defaulting, part (a) becomes $P(B \mid A)$ and part (b) becomes $P(A \mid B)$. That is just as correct and gives the same two numbers, because the condition of each question is the same event whatever letter it has.

Trouble comes from mixing the two namings: the question written with one, and a value such as $P(A)$ taken from working that used the other. With the letters above, $P(A)$ is the chance of not defaulting, the 38,130 people who did not default over everyone, and part (b) needs it. That total includes the young and the senior citizens as well as the middle-aged, as it should: not defaulting is an event about the loan, whatever the person's age. With the swapped letters, $P(A)$ would be 32,219 over everyone, the chance of being middle-aged. Each value is right for its own naming, so name the events in words first and keep one naming to the end.

## The chance of both: divide by everyone

$P(A \cap B)$ is the chance that a person chosen at random from all 46,687, each equally likely to be chosen, is both middle-aged and did not default. The table gives the count of such people directly: the cell where the middle-aged row meets the no column holds 27,368. A count is not yet a probability, so it is divided by a total. Before looking at the figure, decide which of three totals 27,368 belongs over: the grand total, 46,687, the middle-aged total, 32,219, or the no-default total, 38,130.

```figure
totals
The same count, 27,368, in three boxed groups. Each box is the group the share is taken of, and its total is the denominator: everyone, the middle-aged row, the no column.
```

The chance of both is a share of everyone, because neither event is known to have happened: the person is picked from the whole table. With all 46,687 people equally likely to be picked, the share is a classical probability ([Three definitions of probability, and the addition rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/)), favourable outcomes over all outcomes. Read as a rate from past data, the same fraction is an empirical probability, an estimate of the chance for the next borrower. The arithmetic is the same either way:

$$
\begin{aligned}
P(A \cap B) &= \frac{27368}{46687} \\
&= 0.5862 \approx 0.59
\end{aligned}
$$

Dividing by 32,219 counts only the middle-aged, so it gives the share of the middle-aged who did not default, which is part (a). Dividing by 38,130 counts only the people who did not default, and gives part (b).

A check before dividing catches a wrong total early. A probability lies between 0 and 1, and here the count is less than the total it is divided by, so expect zero point something. More closely, 27,368 is a little over half of 46,687, so the answer should be a little over 0.5.

## Part (a): not defaulting, given middle-aged

Part (a) asks for $P(A \mid B)$, so the denominator is $P(B)$, the chance of being middle-aged:

$$
\begin{aligned}
P(B) &= \frac{32219}{46687} = 0.6901 \\
P(A \mid B) &= \frac{P(A \cap B)}{P(B)} \\
&= \frac{27368/46687}{32219/46687} \\
&= \frac{27368}{32219} \\
&= 0.8494 \approx 0.85
\end{aligned}
$$

The two 46,687s cancel, which leaves a count over a count: of the 32,219 middle-aged people, 27,368 did not default. This is the reduced sample space of [Conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/) read off a table. Once the person is known to be middle-aged, the middle-aged row is the whole sample space, and the answer is the share of that row in the no column, panel 2 of the figure.

Dividing the counts also keeps rounding out of the answer. With the probabilities rounded first, $0.59 / 0.69 = 0.855$, which rounds to 0.86. The counts give 0.8494, which rounds to 0.85. Round once, at the end.

## Part (b): middle-aged, given not defaulting

Part (b) turns the question round. The condition is now "has not defaulted", so it asks for $P(B \mid A)$, and the denominator is $P(A)$:

$$
\begin{aligned}
P(A) &= \frac{38130}{46687} \\
&= 0.8167 \approx 0.82 \\
P(B \mid A) &= \frac{P(A \cap B)}{P(A)} \\
&= \frac{27368}{38130} \\
&= 0.7178 \approx 0.72
\end{aligned}
$$

Of the 38,130 people who did not default, 27,368 are middle-aged. The reduced sample space is now the no column, panel 3 of the figure. This fraction, $\frac{27368}{38130}$, is easily written by mistake for the chance of both; it is the answer to part (b).

The two parts share their numerator, $P(A \cap B)$, and differ in the denominator. Before looking at the bars, say which group the 27,368 people make the largest share of: everyone, the middle-aged, or those with no default.

```figure
shares
The 27,368 middle-aged people with no default, outlined, as a share of three groups on one scale. The outlined part is the same length in each bar; the smaller the whole, the larger the share.
```

So $P(A \mid B) \ne P(B \mid A)$ in general. The two are equal only when $P(A) = P(B)$, or when $P(A \cap B) = 0$, which makes both of them 0. Recall and precision in machine learning are a pair of this kind. Recall is the share of the truly positive cases that a model calls positive ([When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/)); precision is the share of the cases called positive that really are positive ([Judging a model, and the machine learning workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/)). Both divide the same cell of the confusion matrix, the true positives, by a different total.

Both parts in one place, with the probabilities rounded to two places:

| Probability | From the counts | Value |
| --- | --- | --- |
| $P(A \cap B)$ | $\dfrac{27368}{46687}$ | 0.59 |
| $P(B)$ | $\dfrac{32219}{46687}$ | 0.69 |
| (a) $P(A \mid B)$ | $\dfrac{27368}{32219}$ | 0.85 |
| $P(A)$ | $\dfrac{38130}{46687}$ | 0.82 |
| (b) $P(B \mid A)$ | $\dfrac{27368}{38130}$ | 0.72 |

Part (a) divides the chance of both by $P(B)$, part (b) by $P(A)$.

## Other questions the same table answers

Any number of questions can be set on a table like this, and each goes through the same four steps. Two more, to try before opening the answers: the probability that a person defaults on the loan, given he or she is middle-aged; and the probability that a person does not default, given he or she is a senior citizen.

> **Answers.**
>
> 1. The condition is "middle-aged", so the middle-aged row is the sample space. Of its 32,219 people, 4,851 defaulted: $\frac{4851}{32219} = 0.1506$.
> 2. The condition is "senior citizen", so the senior citizens' row is the sample space. Of its 379 people, 259 did not default: $\frac{259}{379} = 0.6834$.

The first answer and part (a) add to 1: $0.1506 = 1 - 0.8494$. Inside the middle-aged row every person either defaulted or did not, so the complement rule of [Three definitions of probability, and the addition rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/) holds inside the condition, with $A^c$, "defaults", the complement of $A$:

$$
P(A^c \mid B) = 1 - P(A \mid B)
$$

A conditional probability is an ordinary probability on the smaller sample space, so the rules of probability apply to it.

In the demo, tap an age group's row, or the no or yes heading, to make it the condition; tap it again, or the total row, to go back to everyone. Under the table each cell that is left is divided twice: by the condition's total, and by all 46,687 for the chance of both. It starts on the middle-aged row, where the no cell shows 0.8494. Predict what the same cell shows with the no heading as the condition, then tap it.

```js canvas title="Condition the table" size=340x400 hide-code
// The loan table on a canvas. Tap an age group's row, or the "no" or
// "yes" heading, to make it the condition; tap it again, or the total
// row, to go back to everyone. Everything outside the condition greys
// out. Underneath, each cell that is left is shown twice: its count over
// the condition's total (a conditional probability) and its count over
// all 46687 people (the chance of both).
var AGES = ['young', 'middle-aged', 'senior citizens'];
var SHORT = ['young', 'middle', 'senior'];
var COLS = ['no', 'yes'];
var COUNT = [[10503, 3586], [27368, 4851], [259, 120]];   // [age][default]
var ALL = 46687;
// The condition: { kind: 'row' or 'col', i: index }, or null for everyone.
var cond = { kind: 'row', i: 1 };   // start on the middle-aged row
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', ACC = '#7895d8', OFF = '#4a4e5c';
//
// Layout, in canvas units. Rows are 44 tall, one finger wide.
var LX = 8, CX = [166, 234, 302];       // label left edge; centres of no, yes, total
var HEAD = 36, ROWH = 44;               // top of the heading row; row height
function rowTop(r) { return HEAD + ROWH * (r + 1); }   // r = 0, 1, 2 ages; 3 total
var TOTAL_H = 38;
var OUT = rowTop(3) + TOTAL_H + 26;     // first line of the readout
//
function rowTotal(r) { return COUNT[r][0] + COUNT[r][1]; }
function colTotal(c) { return COUNT[0][c] + COUNT[1][c] + COUNT[2][c]; }
function inCond(r, c) {
  if (!cond) return true;
  return cond.kind === 'row' ? cond.i === r : cond.i === c;
}
function condTotal() {
  if (!cond) return ALL;
  return cond.kind === 'row' ? rowTotal(cond.i) : colTotal(cond.i);
}
function condName() {
  if (!cond) return 'no condition: everyone';
  if (cond.kind === 'row') return 'given ' + AGES[cond.i];
  return cond.i === 0 ? 'given no default' : 'given defaulted';
}
function four(p) { return p.toFixed(4); }
//
function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  // What is chosen, and its total.
  ctx.textAlign = 'left';
  ctx.font = '14px monospace';
  ctx.fillStyle = ACC;
  ctx.fillText(condName(), LX, 22);
  // The outline round the condition: a row, a column or the whole table.
  ctx.strokeStyle = ACC;
  ctx.lineWidth = 2;
  if (!cond) ctx.strokeRect(2, HEAD + 4, w - 4, rowTop(3) + TOTAL_H - HEAD - 4);
  else if (cond.kind === 'row') ctx.strokeRect(2, rowTop(cond.i) + 3, w - 4, ROWH - 6);
  else ctx.strokeRect(CX[cond.i] - 32, HEAD + 4, 64, rowTop(3) + TOTAL_H - HEAD - 4);
  // The headings no and yes are buttons: drawn with a frame.
  ctx.font = '13px monospace';
  ctx.textAlign = 'center';
  for (var c = 0; c < 2; c++) {
    var on = cond && cond.kind === 'col' && cond.i === c;
    ctx.strokeStyle = on ? ACC : DIM;
    ctx.lineWidth = 1;
    ctx.strokeRect(CX[c] - 26, HEAD + 10, 52, ROWH - 18);
    ctx.fillStyle = on ? ACC : TEXT;
    ctx.fillText(COLS[c], CX[c], HEAD + 31);
  }
  ctx.fillStyle = DIM;
  ctx.fillText('total', CX[2], HEAD + 31);
  ctx.textAlign = 'left';
  ctx.fillText('default:', LX, HEAD + 31);
  // The three age rows, then the total row.
  for (var r = 0; r < 3; r++) {
    var y = rowTop(r) + 27;
    var rowOn = cond && cond.kind === 'row' && cond.i === r;
    ctx.textAlign = 'left';
    ctx.font = '13px monospace';
    ctx.fillStyle = rowOn ? ACC : TEXT;
    ctx.fillText(AGES[r], LX, y);
    ctx.textAlign = 'center';
    for (c = 0; c < 2; c++) {
      ctx.fillStyle = inCond(r, c) ? TEXT : OFF;
      ctx.fillText(String(COUNT[r][c]), CX[c], y);
    }
    ctx.fillStyle = rowOn || !cond ? TEXT : OFF;
    ctx.fillText(String(rowTotal(r)), CX[2], y);
  }
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(LX, rowTop(3) + 0.5); ctx.lineTo(w - 8, rowTop(3) + 0.5); ctx.stroke();
  var ty = rowTop(3) + 25;
  ctx.textAlign = 'left';
  ctx.fillStyle = DIM;
  ctx.fillText('total', LX, ty);
  ctx.textAlign = 'center';
  for (c = 0; c < 2; c++) {
    var colOn = cond && cond.kind === 'col' && cond.i === c;
    ctx.fillStyle = colOn || !cond ? TEXT : OFF;
    ctx.fillText(String(colTotal(c)), CX[c], ty);
  }
  ctx.fillStyle = cond ? OFF : TEXT;
  ctx.fillText(String(ALL), CX[2], ty);
  // The readout: each cell left, over the condition's total and over all.
  var tot = condTotal();
  ctx.font = '12px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = DIM;
  ctx.fillText('cell', LX, OUT);
  ctx.fillText('over ' + tot, 110, OUT);
  ctx.textAlign = 'right';
  ctx.fillText('over ' + ALL, w - 8, OUT);
  var line = 0;
  for (r = 0; r < 3; r++) {
    for (c = 0; c < 2; c++) {
      if (!inCond(r, c)) continue;
      var yy = OUT + 20 + line * 18;
      var name = !cond ? SHORT[r] + ', ' + COLS[c]
        : cond.kind === 'row' ? (c === 0 ? 'no default' : 'defaulted') : AGES[r].replace(' citizens', '');
      ctx.textAlign = 'left';
      ctx.fillStyle = TEXT;
      ctx.fillText(name, LX, yy);
      ctx.fillStyle = ACC;
      ctx.fillText(COUNT[r][c] + '/' + tot + ' = ' + four(COUNT[r][c] / tot), 110, yy);
      ctx.textAlign = 'right';
      ctx.fillStyle = DIM;
      ctx.fillText(four(COUNT[r][c] / ALL), w - 8, yy);
      line++;
    }
  }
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
// What a point is on: a heading, an age row, the total row, or nothing.
function hit(pos) {
  if (pos.y >= HEAD && pos.y < rowTop(0)) {
    for (var c = 0; c < 2; c++) if (Math.abs(pos.x - CX[c]) <= 34) return { kind: 'col', i: c };
    return null;
  }
  for (var r = 0; r < 3; r++) {
    if (pos.y >= rowTop(r) && pos.y < rowTop(r) + ROWH) return { kind: 'row', i: r };
  }
  if (pos.y >= rowTop(3) && pos.y < rowTop(3) + TOTAL_H + 6) return { kind: 'all' };
  return null;
}
var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var t = hit(getPos(e));
  if (!t) return;            // a touch elsewhere still scrolls the page
  e.preventDefault();
  if (t.kind === 'all' || (cond && cond.kind === t.kind && cond.i === t.i)) cond = null;
  else cond = t;
  draw();
}
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
//
draw();
```

The cell keeps its count, 27,368, and only the denominator changes: 0.8494 given middle-aged, 0.7178 given no default. The right-hand figures under the table, the chance of both, do not change, because they are always over 46,687.

The same four steps work when a problem gives probabilities on a Venn diagram in place of counts, which is the subject of [Conditional probability with Venn regions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/04-conditional-probability-with-venn-regions/).

## What to remember

- Find the condition first, from words such as "given" or "if". Name the events in words, write the question in notation with the condition after the bar, then use the formula.
- On a table of counts, a cell over the grand total is the chance of both. A cell over its row total or its column total is a conditional probability, with that row or column as the condition.
- "Given" is not "and". On the table, $P(A \mid B)$ and $P(A \cap B)$ take the same count, 27,368, and divide it by different totals.
- $P(A \mid B)$ and $P(B \mid A)$ share the numerator $P(A \cap B)$ and divide by different probabilities, so they usually differ: here 0.85 and 0.72.
- The letters are a free choice. Keep one naming through a problem.
- Divide counts, and round only at the end.
- Inside a condition the complement rule still holds: $P(A^c \mid B) = 1 - P(A \mid B)$.

## Test yourself

1. From the loan table, find the probability that a person who defaulted is young, and the probability that a young person defaulted. Which total does each divide by?
2. Find the error: "The probability that a person is middle-aged and did not default is $\frac{27368}{32219} = 0.85$, because the question is about the middle-aged."
3. For each question, say whether it asks for the chance of both or for a conditional probability, name the total it divides by, and work it out. (i) Of the senior citizens, what share defaulted? (ii) A person is drawn from everyone; how likely is it that they are a senior citizen who defaulted? (iii) If a person defaulted, how likely is it that they are a senior citizen?
4. From week 2: are "does not default" and "is middle-aged" independent events? Compare $P(A \cap B)$ with $P(A)\,P(B)$.
5. Build a contingency table of 100 loans, young or not young by defaulted or not, in which knowing whether a person is young does not change the chance that they defaulted.
6. Draw the loan table from memory with its totals. Box the group that is the sample space for part (b), and write the fraction for part (b) beside it.

> **Answers.**
>
> 1. A person who defaulted is young: the condition is "defaulted", so divide by the yes column total, $\frac{3586}{8557} = 0.4191$. A young person defaulted: the condition is "young", so divide by the young row total, $\frac{3586}{14089} = 0.2545$. Same cell, different totals.
> 2. "Middle-aged and did not default" is the chance of both, an intersection, so it is a share of everyone: $\frac{27368}{46687} = 0.59$. Dividing by 32,219 answers a different question, not defaulting given middle-aged.
> 3. (i) Conditional, given senior citizen: the row total, $\frac{120}{379} = 0.3166$. (ii) The chance of both: the grand total, $\frac{120}{46687} = 0.0026$. (iii) Conditional, given defaulted: the yes column total, $\frac{120}{8557} = 0.0140$.
> 4. $P(A)\,P(B) = 0.8167 \times 0.6901 = 0.5636$, while $P(A \cap B) = 0.5862$. They differ, so the events are dependent. Equally, $P(A \mid B) = 0.8494$ is above $P(A) = 0.8167$: being middle-aged raises the chance of not defaulting.
> 5. One answer: young 40, of whom 10 defaulted and 30 did not; not young 60, of whom 15 defaulted and 45 did not. Then $\frac{25}{100} = 0.25$ of all defaulted, and $\frac{10}{40} = 0.25$ of the young. Any table whose two rows have the same share of defaults works.
> 6. Rows young 10503, 3586 (14089); middle-aged 27368, 4851 (32219); senior citizens 259, 120 (379); column totals 38130 and 8557; grand total 46687. The box goes round the no column, 38,130 people, and part (b) is $\frac{27368}{38130} = 0.7178$.

## Figures

```html figure=method
<svg viewBox="0 0 300 236" role="img" aria-label="Part a turned into a formula in four steps. 1, find the condition: in the question, not defaulting on the loan, given he or she is middle-aged, the words from given on are boxed. 2, name the events in words: A, does not default; B, is middle-aged, boxed. 3, write the question: P(A | B), with B, the condition, boxed after the bar. 4, use the formula: P(A | B) equals P(A and B) over P(B), with P(B) boxed.">
  <style>.method-box { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="8" y="16">1  find the condition</text>
  <text class="fig-note" x="20" y="38">not defaulting on the loan,</text>
  <rect class="method-box" x="14" y="44" width="210" height="20" rx="3"/>
  <text class="fig-text" x="20" y="58">given he or she is middle-aged</text>
  <text class="fig-note" x="8" y="88">2  name the events in words</text>
  <text class="fig-note" x="20" y="110">A: does not default</text>
  <rect class="method-box" x="14" y="116" width="124" height="20" rx="3"/>
  <text class="fig-text" x="20" y="130">B: is middle-aged</text>
  <text class="fig-note" x="8" y="160">3  write the question</text>
  <rect class="method-box" x="57.0" y="168" width="14.6" height="20" rx="3"/>
  <text class="fig-text" x="20" y="182">P(A |</text>
  <text class="fig-text" x="61.0" y="182">B</text>
  <text class="fig-text" x="75.6" y="182">)</text>
  <text class="fig-note" x="94" y="182">condition after the bar</text>
  <text class="fig-note" x="8" y="212">4  use the formula</text>
  <rect class="method-box" x="177.8" y="216" width="34.4" height="18" rx="3"/>
  <text class="fig-text" x="20" y="229">P(A | B) = P(A and B) /</text>
  <text class="fig-text" x="181.8" y="229">P(B)</text>
</svg>
```

```html figure=totals
<svg viewBox="0 0 300 381" role="img" aria-label="The loan table drawn three times, age groups down the side and default no, yes and total across. In each, 27368, the middle-aged people who did not default, is divided by the total of the boxed group. Top: the whole table boxed, 27368 over 46687 is 0.5862, the chance of both. Middle: the middle-aged row boxed, 27368 over 32219 is 0.8494, no default given middle-aged. Bottom: the no column boxed, 27368 over 38130 is 0.7178, middle-aged given no default. The row and column names are written in the top panel; the middle panel names only its boxed row, the bottom panel only its boxed column, and both keep the same positions.">
  <style>.totals-box { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">1  over everyone: 0.5862</text>
  <rect class="totals-box" x="4" y="24" width="292" height="96" rx="3"/>
  <text class="fig-note" x="150" y="38" text-anchor="middle">no</text>
  <text class="fig-note" x="206" y="38" text-anchor="middle">yes</text>
  <text class="fig-note" x="262" y="38" text-anchor="middle">total</text>
  <text class="fig-note" x="8" y="57">young</text>
  <text class="fig-note" x="150" y="57" text-anchor="middle">10503</text>
  <text class="fig-note" x="206" y="57" text-anchor="middle">3586</text>
  <text class="fig-note" x="262" y="57" text-anchor="middle">14089</text>
  <text class="fig-note" x="8" y="74">middle-aged</text>
  <text class="fig-text" x="150" y="74" text-anchor="middle">27368</text>
  <text class="fig-note" x="206" y="74" text-anchor="middle">4851</text>
  <text class="fig-note" x="262" y="74" text-anchor="middle">32219</text>
  <text class="fig-note" x="8" y="91">senior citizens</text>
  <text class="fig-note" x="150" y="91" text-anchor="middle">259</text>
  <text class="fig-note" x="206" y="91" text-anchor="middle">120</text>
  <text class="fig-note" x="262" y="91" text-anchor="middle">379</text>
  <path class="fig-line" d="M8 98 H292"/>
  <text class="fig-note" x="8" y="114">total</text>
  <text class="fig-note" x="150" y="114" text-anchor="middle">38130</text>
  <text class="fig-note" x="206" y="114" text-anchor="middle">8557</text>
  <text class="fig-text" x="262" y="114" text-anchor="middle">46687</text>
  <text class="fig-text" x="8" y="152">2  over the middle-aged: 0.8494</text>
  <rect class="totals-box" x="4" y="180" width="292" height="18" rx="3"/>
  <text class="fig-note" x="150" y="176" text-anchor="middle">10503</text>
  <text class="fig-note" x="206" y="176" text-anchor="middle">3586</text>
  <text class="fig-note" x="262" y="176" text-anchor="middle">14089</text>
  <text class="fig-text" x="8" y="193">middle-aged</text>
  <text class="fig-text" x="150" y="193" text-anchor="middle">27368</text>
  <text class="fig-note" x="206" y="193" text-anchor="middle">4851</text>
  <text class="fig-text" x="262" y="193" text-anchor="middle">32219</text>
  <text class="fig-note" x="150" y="210" text-anchor="middle">259</text>
  <text class="fig-note" x="206" y="210" text-anchor="middle">120</text>
  <text class="fig-note" x="262" y="210" text-anchor="middle">379</text>
  <path class="fig-line" d="M8 217 H292"/>
  <text class="fig-note" x="150" y="233" text-anchor="middle">38130</text>
  <text class="fig-note" x="206" y="233" text-anchor="middle">8557</text>
  <text class="fig-note" x="262" y="233" text-anchor="middle">46687</text>
  <text class="fig-text" x="8" y="271">3  over the no column: 0.7178</text>
  <rect class="totals-box" x="124" y="279" width="52" height="96" rx="3"/>
  <text class="fig-text" x="150" y="293" text-anchor="middle">no</text>
  <text class="fig-note" x="150" y="312" text-anchor="middle">10503</text>
  <text class="fig-note" x="206" y="312" text-anchor="middle">3586</text>
  <text class="fig-note" x="262" y="312" text-anchor="middle">14089</text>
  <text class="fig-text" x="150" y="329" text-anchor="middle">27368</text>
  <text class="fig-note" x="206" y="329" text-anchor="middle">4851</text>
  <text class="fig-note" x="262" y="329" text-anchor="middle">32219</text>
  <text class="fig-note" x="150" y="346" text-anchor="middle">259</text>
  <text class="fig-note" x="206" y="346" text-anchor="middle">120</text>
  <text class="fig-note" x="262" y="346" text-anchor="middle">379</text>
  <path class="fig-line" d="M8 353 H292"/>
  <text class="fig-text" x="150" y="369" text-anchor="middle">38130</text>
  <text class="fig-note" x="206" y="369" text-anchor="middle">8557</text>
  <text class="fig-note" x="262" y="369" text-anchor="middle">46687</text>
</svg>
```

```html figure=shares
<svg viewBox="0 0 300 226" role="img" aria-label="Three bars on one scale, each a group of people, and in each the same 27368 people, middle-aged with no default, outlined in the accent. Everyone, 46687: the 27368 are 0.5862 of it. The middle-aged, 32219: 0.8494. Those with no default, 38130: 0.7178. The outlined part is the same length in all three; only the whole changes.">
  <style>.shares-part { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .shares-rest { fill: none; stroke: var(--muted); }</style>
  <text class="fig-note" x="8" y="20">everyone, 46687</text>
  <text class="fig-text" x="292" y="20" text-anchor="end">0.5862</text>
  <rect class="shares-rest" x="8" y="28" width="284.0" height="20" data-value="46687" data-dim="w"/>
  <rect class="shares-part" x="8" y="28" width="166.48" height="20" data-value="27368" data-dim="w"/>
  <text class="fig-note" x="91.24" y="42" text-anchor="middle">27368</text>
  <text class="fig-note" x="8" y="82">middle-aged, 32219</text>
  <text class="fig-text" x="292" y="82" text-anchor="end">0.8494</text>
  <rect class="shares-rest" x="8" y="90" width="195.99" height="20" data-value="32219" data-dim="w"/>
  <rect class="shares-part" x="8" y="90" width="166.48" height="20" data-value="27368" data-dim="w"/>
  <text class="fig-note" x="91.24" y="104" text-anchor="middle">27368</text>
  <text class="fig-note" x="8" y="144">no default, 38130</text>
  <text class="fig-text" x="292" y="144" text-anchor="end">0.7178</text>
  <rect class="shares-rest" x="8" y="152" width="231.95" height="20" data-value="38130" data-dim="w"/>
  <rect class="shares-part" x="8" y="152" width="166.48" height="20" data-value="27368" data-dim="w"/>
  <text class="fig-note" x="91.24" y="166" text-anchor="middle">27368</text>
  <path class="fig-line" d="M8 198 H292 M8 198 V202 M292 198 V202"/>
  <text class="fig-note" x="8" y="214">0</text>
  <text class="fig-note" x="292" y="214" text-anchor="end">46687 people</text>
</svg>
```

```html figure=loans
<svg viewBox="0 0 300 132" role="img" aria-label="The loan table. Age groups down the side, the answer to defaulted on the loan, no or yes, across, with totals. Young: 10503 no, 3586 yes, 14089 in all. Middle-aged: 27368 no, 4851 yes, 32219. Senior citizens: 259 no, 120 yes, 379. Totals: 38130 no, 8557 yes, 46687 people in all.">
  <text class="fig-note" x="178" y="16" text-anchor="middle">defaulted on the loan?</text>
  <path class="fig-line" d="M124 22 H232"/>
  <text class="fig-note" x="8" y="38">age group</text>
  <text class="fig-note" x="150" y="38" text-anchor="middle">no</text>
  <text class="fig-note" x="206" y="38" text-anchor="middle">yes</text>
  <text class="fig-note" x="262" y="38" text-anchor="middle">total</text>
  <text class="fig-note" x="8" y="59">young</text>
  <text class="fig-note" x="150" y="59" text-anchor="middle">10503</text>
  <text class="fig-note" x="206" y="59" text-anchor="middle">3586</text>
  <text class="fig-text" x="262" y="59" text-anchor="middle">14089</text>
  <text class="fig-note" x="8" y="78">middle-aged</text>
  <text class="fig-note" x="150" y="78" text-anchor="middle">27368</text>
  <text class="fig-note" x="206" y="78" text-anchor="middle">4851</text>
  <text class="fig-text" x="262" y="78" text-anchor="middle">32219</text>
  <text class="fig-note" x="8" y="97">senior citizens</text>
  <text class="fig-note" x="150" y="97" text-anchor="middle">259</text>
  <text class="fig-note" x="206" y="97" text-anchor="middle">120</text>
  <text class="fig-text" x="262" y="97" text-anchor="middle">379</text>
  <path class="fig-line" d="M8 105 H292"/>
  <text class="fig-note" x="8" y="122">total</text>
  <text class="fig-text" x="150" y="122" text-anchor="middle">38130</text>
  <text class="fig-text" x="206" y="122" text-anchor="middle">8557</text>
  <text class="fig-text" x="262" y="122" text-anchor="middle">46687</text>
  <path class="fig-line" d="M234 26 V128"/>
</svg>
```
