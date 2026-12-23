---
title: "Conditional probability on a table of counts: loan defaults by age"
date: 2026-11-14
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "How to turn a question with \"given\" in it into notation, and how one count, 27,368 people, gives three different probabilities: over everyone, over a row, over a column."
---

Counted data often comes as a table. A [confusion matrix](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/) counts a model's answers by true class and predicted class. The model's scores, such as [recall](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/) and [precision](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/), are shares of one row or one column of that matrix. Each such share is a conditional probability: the chance of one thing, given that another thing is already known.

This post works through example 1 of the week: a table of 46,687 loan borrowers, broken down by age group and by whether they defaulted. Two questions ask for the probability of one event given another. Same cell of the table, same count on top, but two different totals on the bottom, giving two different answers.

## The formula, briefly

Recall from the [conditional probability post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/): $P(B \mid A)$, read "B given A", is the chance of $B$ once $A$ is known to have happened, defined when $P(A) > 0$:

$$
P(B \mid A) = \frac{P(A \cap B)}{P(A)}
$$

On top is the chance of both: $A \cap B$ is the set of [outcomes that belong to both events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/). On the bottom is the chance of the event after the bar, the condition. Knowing the condition has happened means the [sample space](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/) $S$ shrinks to the outcomes inside it.

On a table of counts, most of the work is choosing the right total to divide by.

## Four steps for a question with "given"

Here is the method. It applies to any question where a word like "given" or "if" tells you that one event is already known, and you need the probability of another.

1. **Find the condition.** Words such as "given" or "if" mark it.
2. **Name each event in words, give it a letter.**
3. **Write the question in notation, the condition after the bar.**
4. **Use the formula.**

Step 3 is where most of the work is done. Once you have written $P(A \mid B)$, the formula tells you which two probabilities to find. The rest is reading the table.

The example asks two questions about people who took a loan. To default is to fail to repay the loan as agreed.

- (a) What is the probability that a person will not default on the loan, given he or she is middle-aged?
- (b) What is the probability that a person is middle-aged, given he or she has not defaulted on the loan?

To see the four steps in action, take part (a). Step 1: "given he or she is middle-aged" means "if the person is middle-aged", so the condition is being middle-aged. Step 2: let $A$ be "does not default" and $B$ be "is middle-aged". Step 3: the condition, $B$, goes after the bar, so the question asks for $P(A \mid B)$. Step 4: the formula gives $P(A \mid B) = P(A \cap B) / P(B)$, and each piece comes from the table below.

```figure
method
Part (a) turned into notation in four steps. The box follows the condition, from the words of the question to the bottom of the formula.
```

A common slip happens at step 3. Someone writes $P(A \cap B)$ for "not defaulting, given middle-aged". But $P(A \cap B)$ is the chance of being both middle-aged and not defaulting, taken among everyone. "Given" asks for a share of the middle-aged only. The two numbers are quite different: about 0.59 and 0.85, as the worked calculations below will show.

## The loan table

A table counts 46,687 people who took a loan, by age group and by whether they defaulted.

```figure
loans
The loan table, with age groups down the side and default status across.
```

Each cell counts the people with one age group and one default status. Of the 14,089 young borrowers, 10,503 did not default and 3,586 did.

This is a **contingency table**: a table of counts of two [categorical variables](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/01-types-of-data-and-levels-of-measurement/), one along the rows, one along the columns. Each cell counts the cases with one value of each. A categorical variable records a category, such as an age group or a yes-or-no answer.

The row totals by age group alone, 14,089 and 32,219 and 379, add to 46,687. That is a [frequency table of one variable](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/): it says how many people are middle-aged, but nothing about how many of them defaulted. The totals at the edges add up both ways:

$$
\begin{aligned}
10503 + 27368 + 259 &= 38130 \\
3586 + 4851 + 120 &= 8557 \\
38130 + 8557 &= 46687 \\
14089 + 32219 + 379 &= 46687
\end{aligned}
$$

If you think of the data as a database table, the body of the contingency table (without the totals) is what a grouped count gives you:

```sql
SELECT age_group, defaulted, COUNT(*)
FROM loans
GROUP BY age_group, defaulted;
```

A condition keeps the records of one row or one column, like a [`WHERE` clause](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/).

### Why conditional probability is needed here

Age and default are linked. The share who defaulted differs by age group: young 0.2545, middle-aged 0.1506, senior citizens 0.3166. Learning a person's age changes the chance of default. These events are [dependent](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/).

## Naming the events

Throughout this post, let $A$ be "the person does not default on the loan" and $B$ be "the person is middle-aged".

The two questions, in this notation:

- (a) the probability that a person will not default, given he or she is middle-aged. The condition is "middle-aged", which is $B$, so this asks for $P(A \mid B)$.
- (b) the probability that a person is middle-aged, given he or she has not defaulted. The condition is "has not defaulted", which is $A$, so this asks for $P(B \mid A)$.

The letters $A$ and $B$ are a free choice. You could just as well let $A$ stand for "middle-aged" and $B$ for "not defaulting". Then part (a) would be $P(B \mid A)$ and part (b) would be $P(A \mid B)$. The two numbers come out the same, because each question's condition is the same event under any letter.

The trouble comes from mixing two namings: writing the question with one set of letters, then plugging in a value like $P(A)$ that belongs to the other. With the letters used here, $P(A)$ is the chance of not defaulting: 38,130 out of everyone. With the letters swapped, $P(A)$ is the chance of being middle-aged: 32,219 out of everyone. Each is right for its own naming.

Notice that $P(A) = 38{,}130 / 46{,}687$ includes the young and the senior citizens too, as it should: not defaulting is an event about the loan, whatever the age.

The safe rule: name events in words first, pick one naming, and stick with it to the end.

## The chance of both: divide by everyone

A person is picked at random from all 46,687, each equally likely. What is $P(A \cap B)$, the chance that this person is both middle-aged and did not default?

The count of such people is the cell where the middle-aged row meets the "no" column: 27,368. A count becomes a probability only when you divide it by a total. Which total goes under 27,368 for the chance of both: the grand total 46,687, the middle-aged total 32,219, or the no-default total 38,130?

```figure
totals
The same cell, 27368, divided by three different totals. Each box is the group the share is taken of, and its total is the bottom of the fraction.
```

The answer is 46,687. Neither event is known to have happened. The person is picked from the whole table, so the chance of both is a share of everyone:

$$
\begin{aligned}
P(A \cap B) &= \frac{27368}{46687} \\
&= 0.5862 \approx 0.59
\end{aligned}
$$

With all 46,687 people equally likely to be picked, this is a [classical probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/): favourable outcomes over all outcomes. Read as a rate from past data, the same fraction is a **relative frequency**: the number of times something was seen, divided by the number of cases looked at. That is an [empirical probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/), an estimate for the next borrower. The arithmetic is the same either way.

Dividing by 32,219 would count only the middle-aged, giving the share of them who did not default. That answers part (a). Dividing by 38,130 would count only those who did not default. That answers part (b). Each is a conditional probability, not the chance of both.

A quick check before dividing: a probability is between 0 and 1. Here the count is smaller than its total, so the result will be zero point something. More closely, 27,368 is a little over half of 46,687, so a little over 0.5.

## Part (a): not defaulting, given middle-aged

The question asks for $P(A \mid B)$. The formula's bottom is $P(B)$, the chance of being middle-aged:

$$
\begin{aligned}
P(B) &= \frac{32219}{46687} = 0.6901 \\
P(A \mid B) &= \frac{P(A \cap B)}{P(B)} \\
&= \frac{27368/46687}{32219/46687} \\
&= \frac{27368}{32219} \\
&= 0.8494 \approx 0.85
\end{aligned}
$$

The two 46,687s cancel, and what is left is a count over a count: of 32,219 middle-aged people, 27,368 did not default.

This is the [reduced sample space](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/) read straight off the table: the middle-aged row is the whole, and the answer is the share of that row in the "no" column. That is panel 2 of the figure above.

A note on rounding: with the probabilities rounded first, $0.59 / 0.69 = 0.855$, which rounds to 0.86. From the counts, $27{,}368 / 32{,}219 = 0.8494$, which rounds to 0.85, the right value. Divide the counts, and round only once, at the end.

## Part (b): middle-aged, given not defaulting

The question is turned round. The condition is now "has not defaulted", so the question asks for $P(B \mid A)$, and the formula's bottom is $P(A)$:

$$
\begin{aligned}
P(A) &= \frac{38130}{46687} \\
&= 0.8167 \approx 0.82 \\
P(B \mid A) &= \frac{P(A \cap B)}{P(A)} \\
&= \frac{27368}{38130} \\
&= 0.7178 \approx 0.72
\end{aligned}
$$

Of 38,130 people with no default, 27,368 are middle-aged. The reduced sample space is the "no" column, panel 3 of the figure above.

Watch the fraction $27{,}368 / 38{,}130$: it could easily be written by mistake for the chance of both. It is not. It is the answer to part (b).

Both parts have the same numerator, $P(A \cap B)$, but a different denominator. That is the entire difference between them.

Of which group are the 27,368 the largest share: everyone (46,687), the middle-aged (32,219), or those with no default (38,130)?

```figure
shares
The same 27368 people, outlined, as a share of three different groups.
```

The answer is the middle-aged, because that is the smallest whole. The same count divided by a smaller total gives a larger fraction.

In general, $P(A \mid B) \ne P(B \mid A)$. When both are defined, they are equal only when $P(A) = P(B)$, or when $P(A \cap B) = 0$ (both then zero).

[Recall](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/) and [precision](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) are exactly such a pair, for one class called positive. Recall is the share of the truly positive cases that the model calls positive. Precision is the share of the cases called positive that really are positive. Same cell of the [confusion matrix](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/), the true positives, over two different totals.

Here are both parts side by side:

| Probability | From the counts | Value |
|---|---|---|
| $P(A \cap B)$ | 27368 / 46687 | 0.59 |
| $P(B)$ | 32219 / 46687 | 0.69 |
| (a) $P(A \mid B)$ | 27368 / 32219 | 0.85 |
| $P(A)$ | 38130 / 46687 | 0.82 |
| (b) $P(B \mid A)$ | 27368 / 38130 | 0.72 |

Part (a) is the chance of both divided by $P(B)$. Part (b) is the chance of both divided by $P(A)$.

## Other questions the same table answers

Any number of questions can be set on a contingency table, using the same four steps. Try these two before looking at the answers:

1. What is the probability that a person defaults, given he or she is middle-aged?
2. What is the probability that a person does not default, given he or she is a senior citizen?

> **Answers.**
>
> 1. The condition is middle-aged, so the middle-aged row is the sample space. Of 32,219 middle-aged people, 4,851 defaulted: $4{,}851 / 32{,}219 = 0.1506$.
> 2. The condition is senior citizen, so the senior citizen row is the sample space. Of 379 senior citizens, 259 did not default: $259 / 379 = 0.6834$.

The first answer and part (a) add to 1: $0.1506 = 1 - 0.8494$. Inside the middle-aged row, every person either defaulted or did not. Defaulting is $A^c$, the [complement](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/) of $A$ (not $A$). The [complement rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/) works inside a condition too, as long as $P(B) > 0$:

$$
P(A^c \mid B) = 1 - P(A \mid B)
$$

The same condition appears on both sides. A conditional probability is an ordinary probability on the smaller sample space, so the [usual rules of probability apply to it](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/).

The interactive table below lets you pick any row or column as the condition. Tap an age group's row, or the "no" or "yes" heading, to make it the condition. Tap it again, or tap the total row, to go back to everyone. Under the table, each remaining cell is divided twice: by the condition's total (giving the conditional probability), and by all 46,687 (giving the chance of both).

It starts with the middle-aged row selected. The "no" cell shows 0.8494, part (a). Before you tap: predict what that same cell will show when you tap the "no" heading as the condition instead.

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

The cell keeps its count of 27,368. Only the bottom changes: 0.8494 when the condition is middle-aged, 0.7178 when the condition is no default. The right-hand numbers, the chance of both, never change for a cell. They are always over 46,687.

## Next

The same four steps work when a problem gives probabilities on a [Venn diagram instead of counts, with no table: examples 2 and 3](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/04-conditional-probability-with-venn-regions/).

## Symbols

| Symbol | How to read it |
|---|---|
| $A \cap B$ | "A and B": both happen. Here, middle-aged and no default |
| $P(A \mid B)$ | "probability of A given B": chance of $A$ once $B$ is known. Here, no default given middle-aged |
| $P(B \mid A)$ | "probability of B given A": here, middle-aged given no default |
| $A^c$ | "A complement" or "not A": here, the person defaults |

## What to remember

- Condition first, from "given" or "if". Events named in words. Question in notation, condition after the bar. Then the formula.
- A cell over the grand total is the chance of both, a relative frequency. A cell over its row total or column total is a conditional probability, with that row or column as the condition.
- "Given" is not "and": $P(A \mid B)$ and $P(A \cap B)$ take the same count 27,368 over different totals.
- $P(A \mid B)$ and $P(B \mid A)$: same numerator $P(A \cap B)$, different denominators, usually different values. Here 0.85 and 0.72.
- Letters are a free choice, but pick one naming and keep it through the whole problem.
- Divide counts, round only at the end.
- Complement rule inside a condition: $P(A^c \mid B) = 1 - P(A \mid B)$.

## Test yourself

1. From the loan table: the probability that a person who defaulted is young, and the probability that a young person defaulted. Which total does each divide by?

2. Find the error: "The probability that a person is middle-aged and did not default is $27{,}368 / 32{,}219 = 0.85$, because the question is about the middle-aged."

3. Chance of both, or conditional? Which total? Work it out. (i) Of the senior citizens, what share defaulted? (ii) A person is drawn from everyone: how likely a senior citizen who defaulted? (iii) If a person defaulted, how likely a senior citizen?

4. Are "does not default" and "is middle-aged" [independent](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/)? Compare $P(A \cap B)$ with $P(A)\,P(B)$.

5. Build a contingency table of 100 loans, young or not young by defaulted or not, where knowing whether a person is young does not change the chance of default.

6. From memory, draw the loan table with its totals. Box the sample space for part (b), and write its fraction beside it.

7. A sample of 500 people were asked whether they enjoy shopping for clothing. The totals are left for you to add:

   | Enjoys it | Male | Female |
   |---|---|---|
   | Yes | 136 | 224 |
   | No | 104 | 36 |

   (i) The person chosen is female. What is the probability that she does not enjoy shopping for clothing? (ii) The person chosen enjoys shopping for clothing. What is the probability that the person is male?

> **Answers.**
>
> 1. First: the condition is "defaulted", so divide by the yes-column total. $3{,}586 / 8{,}557 = 0.4191$. Second: the condition is "young", so divide by the young row total. $3{,}586 / 14{,}089 = 0.2545$. Same cell, different totals.
> 2. "And" means the chance of both, a share of everyone: $27{,}368 / 46{,}687 = 0.59$. The fraction $27{,}368 / 32{,}219 = 0.85$ answers a different question: not defaulting given middle-aged.
> 3. (i) Conditional, given senior citizen, row total: $120 / 379 = 0.3166$. (ii) Chance of both, grand total: $120 / 46{,}687 = 0.0026$. (iii) Conditional, given defaulted, yes-column total: $120 / 8{,}557 = 0.0140$.
> 4. $P(A)\,P(B) = 0.8167 \times 0.6901$, which is $0.5636$. $P(A \cap B) = 0.5862$. These differ, so the events are dependent. Also $P(A \mid B) = 0.8494$ is above $P(A) = 0.8167$: being middle-aged raises the chance of not defaulting.
> 5. One answer: young 40 (10 defaulted, 30 did not), not young 60 (15 defaulted, 45 did not). Of all 100, $25/100 = 0.25$ defaulted. Of the young, $10/40 = 0.25$. Of the rest, $15/60 = 0.25$. Any table whose two rows have the same share of defaults works.
> 6. Young: 10503, 3586, total 14089. Middle-aged: 27368, 4851, total 32219. Senior citizens: 259, 120, total 379. Column totals: 38130 and 8557. Grand total: 46687. Box round the "no" column, 38,130 people. Part (b): $27{,}368 / 38{,}130 = 0.7178$.
> 7. (i) The condition is "female", so divide by the female column total, $224 + 36 = 260$: $36 / 260 = 0.1385$. (ii) The condition is "enjoys shopping", so divide by the yes row total, $136 + 224 = 360$: $136 / 360 = 0.3778$. Dividing 136 by the male total, $136 + 104 = 240$, gives 0.5667, which answers the reverse question: enjoys shopping, given male.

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
