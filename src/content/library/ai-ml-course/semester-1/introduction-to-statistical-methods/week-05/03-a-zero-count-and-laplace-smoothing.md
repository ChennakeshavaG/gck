---
title: "[Draft] A zero count, and Laplace smoothing"
date: 2026-11-28
description: "Why one word never seen in a class makes a Naive Bayes product 0 and outvotes every other word of a message, how adding one to every count fixes it, and how the corrected table decides that Lunch with four Moneys is spam."
---

A Naive Bayes classifier scores a message by multiplying probabilities that were counted from past, labelled emails ([The Naive Bayes classifier, worked on a spam filter](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/)). A spam filter learned from labelled mail is the usual first example of a classifier ([Where machine learning is used](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/)). Multiplying has a weak point. If one count in the table is 0, the probability made from it is 0, and so is every product it enters. This is the **zero count** problem, also called the zero-frequency problem, and **Laplace smoothing** is the usual fix.

## The new message: Lunch, and Money four times

The training data are the 24 one-word emails of the "Dear Friend" example, 17 normal and 7 spam, counted into a table of word by class. A new message holds the word Lunch once and the word Money four times. The method is the same as for "Dear Friend": work out how likely the message is to be normal and how likely it is to be spam, and pick the larger.

```figure
table
The new message, and the frequency table of the 24 training emails. No spam email held Lunch, so that cell is 0.
```

Money points strongly to spam: 4 of the 7 spam emails are Money, against 1 of the 17 normal ones. Lunch was seen only in normal mail. Before reading on, decide which class the message ought to get, with one Lunch against four Moneys.

The same question with three Moneys gives the same class; it is worked as the first question of Test yourself.

## What to compute

The two numbers to compare are the posteriors ([Prior, likelihood, posterior and evidence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/)) $P(N \mid L, M, M, M, M)$ and $P(S \mid L, M, M, M, M)$. Here $N$ is the class normal, $S$ is the class spam, $L$ stands for one Lunch in the message, each $M$ for one Money, and a comma means "and". For short they are written $P(N \mid L, M^4)$ and $P(S \mid L, M^4)$, where $M^4$ means Money four times; the next section shows why it also ends up as a power. Read as a sentence, the first is the question itself: the chance that an email holding Lunch once and Money four times is normal.

$P(L \mid N)$, the share of normal emails that are Lunch, is a tempting first answer. It is one piece of the calculation, the likelihood of one word, but it gives a word for a known class, and the question asks for a class for known words. [Bayes' theorem](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/) turns the condition round:

$$
\begin{aligned}
&P(N \mid L, M^4) \\
&= \frac{P(L, M^4 \mid N)\,P(N)}{P(L, M^4)}
\end{aligned}
$$

The denominator is the probability of the message, split by the [law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/) over the two classes:

$$
\begin{aligned}
&P(L, M^4) \\
&= P(L, M^4 \mid N)\,P(N) \\
&\quad + P(L, M^4 \mid S)\,P(S)
\end{aligned}
$$

Both terms hold the same message, $L, M, M, M, M$, because the message is fixed and only the class changes: normal in the first term, spam in the second. $P(S \mid L, M^4)$ has the same denominator, with the spam term as its numerator.

## Four Moneys make a fourth power

No training email looks like this message, so $P(L, M^4 \mid N)$ cannot be counted directly. [Conditional independence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/) of the words given the class splits it into one factor for each word of the message:

$$
\begin{aligned}
&P(L, M^4 \mid N) \\
&= P(L \mid N) \cdot P(M \mid N) \\
&\quad \cdot P(M \mid N) \cdot P(M \mid N) \\
&\quad \cdot P(M \mid N) \\
&= P(L \mid N)\,[P(M \mid N)]^4
\end{aligned}
$$

The power 4 is the number of times Money occurs in the message. Each occurrence is one more piece of evidence and gets its own factor, and four equal factors make a fourth power. A word that is not in the message gets no factor, so Dear and Friend play no part here. The spam likelihood splits the same way, with $S$ in place of $N$.

Call the numerator, $P(N)\,P(L \mid N)\,[P(M \mid N)]^4$, the **normal term**, and $P(S)\,P(L \mid S)\,[P(M \mid S)]^4$ the **spam term**. The denominator is their sum. The prior is written first here; the order of the factors makes no difference to a product.

## The numbers, and the zero

Every factor is a count over a total from the table ([Bayes' theorem from a table of counts](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/)): $P(L \mid N) = \frac{3}{17}$, $P(M \mid N) = \frac{1}{17}$ and $P(N) = \frac{17}{24}$, and for spam $P(L \mid S) = \frac{0}{7}$, $P(M \mid S) = \frac{4}{7}$ and $P(S) = \frac{7}{24}$.

Money four times on its own, with no Lunch, gives the spam term 0.0311 against 0.0000085 for normal: a spam posterior of 0.9997. Before looking at the figure, predict what one Lunch added to that message does to it.

```figure
before
The two terms as rows of factors to multiply. The spam row holds one factor of 0, from Lunch, and its product is 0 although its four Money factors are the largest word factors in the figure.
```

$$
\begin{aligned}
\text{normal} &= \tfrac{17}{24} \cdot \tfrac{3}{17} \cdot \left(\tfrac{1}{17}\right)^4 \\
&= \tfrac{1}{668168} \approx 1.50 \times 10^{-6} \\
\text{spam} &= \tfrac{7}{24} \cdot \tfrac{0}{7} \cdot \left(\tfrac{4}{7}\right)^4 = 0
\end{aligned}
$$

A product with one factor of 0 is 0, whatever the other factors are. The posteriors are

$$
\begin{aligned}
&P(N \mid L, M^4) \\
&= \frac{1.50 \times 10^{-6}}{1.50 \times 10^{-6} + 0} = 1 \\
&P(S \mid L, M^4) = 0
\end{aligned}
$$

The denominator is $1.50 \times 10^{-6}$, not 0, so the classifier does reach a decision: normal, with certainty. The fault is in how it gets there. Any message that holds Lunch is called normal, however many times Money appears, because one word never seen in spam outvotes all the other words. And Lunch may be missing from spam only because 7 spam emails are a small sample; they say little about whether spam ever mentions lunch.

In access-control terms, a zero factor acts like a deny rule under a deny-overrides policy, where one deny beats any number of allows. Smoothing makes sure that no single word can be an absolute deny.

In [Naive Bayes for text](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/04-naive-bayes-for-text/) a message gets a zero in both classes, both terms are 0, and there no decision can be made at all.

## Laplace smoothing: add one to every count

Smoothing keeps a count that happens to be 0 from wiping out a product, while changing the table as little, and as evenly, as possible. **Laplace smoothing**, also called add-one smoothing, adds 1 to every cell of the frequency table before any probability is worked out. Each count of 0 becomes 1, so every probability is above 0, and no single factor can make a product 0.

Adding 1 to the zero cell alone is not Laplace smoothing. Lunch in spam would become 1, the same as Friend in spam, which was actually seen once, so a word never seen in spam would count as much as a word seen once. Adding 1 to every cell keeps the order of the counts: never seen becomes 1, and seen once becomes 2.

In a table built from thousands of emails, adding 1 changes a large count very little: 800 becomes 801. With only 24 emails the shifts are larger. Dear in normal moves from $\frac{8}{17} \approx 0.47$ to $\frac{9}{21} \approx 0.43$.

**Additive smoothing** is the general form: it adds a constant $\alpha$ (alpha), any number above 0, to every count. $\alpha = 1$ is Laplace smoothing and the usual choice; a smaller $\alpha$, such as 0.5, moves the table less. Smoothing is used when a problem asks for it, and when a zero count would otherwise wipe out a product, as it does here.

## The smoothed table

```figure
smoothed
Every cell with 1 added. The boxed totals change too: each row grows by 2, each column by 4, and the grand total by 8.
```

Adding 1 to the cells changes the totals as well: Dear's row goes from 10 to 12, the normal column from 17 to 21, spam from 7 to 11, and the grand total, with 1 added to eight cells, from 24 to 32. From here on the smoothed table is used exactly as the original was.

Each column total grows by 4, the number of different words, and that keeps each column's probabilities adding to 1:

$$
\begin{aligned}
\tfrac{9}{21} + \tfrac{6}{21} + \tfrac{4}{21} + \tfrac{2}{21} &= 1 \\
\tfrac{3}{11} + \tfrac{2}{11} + \tfrac{1}{11} + \tfrac{5}{11} &= 1
\end{aligned}
$$

The first line is the normal column and the second the spam column. In general, the smoothed probability of word $i$ in class $c$ is

$$
P(\text{word } i \mid c) = \frac{N_{ic} + 1}{N_c + T}
$$

where $N_{ic}$ is the count of word $i$ in class $c$, $N_c$ is the total count of class $c$, and $T$ is the number of different words, 4 here. With $\alpha$ in place of 1 it is $\frac{N_{ic} + \alpha}{N_c + \alpha T}$. [Naive Bayes for text](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/04-naive-bayes-for-text/) builds this formula in full.

## The smoothed products

Both terms are now worked from the smoothed table. Here the priors are also taken from its totals, $P(N) = \frac{21}{32}$ and $P(S) = \frac{11}{32}$. Before reading the figure, work out which factor of the spam row has changed the most.

```figure
after
The same rows from the smoothed table. Lunch's factor in spam is now 1/11, and the spam product is about 130 times the normal one.
```

$$
\begin{aligned}
\text{normal} &= \tfrac{21}{32} \cdot \tfrac{4}{21} \cdot \left(\tfrac{2}{21}\right)^4 \\
&= \tfrac{2}{194481} \approx 1.03 \times 10^{-5} \\
\text{spam} &= \tfrac{11}{32} \cdot \tfrac{1}{11} \cdot \left(\tfrac{5}{11}\right)^4 \\
&= \tfrac{625}{468512} \approx 0.001334
\end{aligned}
$$

The spam term is the larger, so the message is spam. The denominator was not needed for the decision. Both posteriors are divided by the same positive number, so the larger numerator gives the larger posterior ([comparing the numerators](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/)). It is needed only when the probabilities themselves are asked for.

Taking the priors from the smoothed table is one choice. The more common one smooths only the word counts and keeps the priors from the emails, $\frac{17}{24}$ and $\frac{7}{24}$: the class of every email is known, and neither class has a count of 0. The word probabilities are the same either way, since $\frac{3 + 1}{17 + 4} = \frac{4}{21}$. With those priors the terms are $1.11 \times 10^{-5}$ and $0.00113$, and the message is spam again.

## The real posteriors

A spam term of 0.001334 looks small, but it is not yet a probability. Each posterior is its term divided by the sum of the two terms. The answers sit almost on a rounding boundary, so the terms are written to ten decimal places.

$$
\begin{aligned}
&\text{sum} = 0.0000102838 \\
&\qquad + 0.0013340107 \\
&\quad = 0.0013442945 \\[4pt]
&P(N \mid L, M^4) \\
&= \frac{0.0000102838}{0.0013442945} \approx 0.0076 \\[4pt]
&P(S \mid L, M^4) \\
&= \frac{0.0013340107}{0.0013442945} \approx 0.9924
\end{aligned}
$$

The denominator is a small number too, and dividing by it scales both terms up until they add to 1. With the two products first rounded to 0.00001 and 0.00133, the same division gives 0.0075 and 0.9925.

```figure
bars
The two posteriors before and after smoothing, on one scale: normal bars in the accent colour, spam bars in grey, as in the Naive Bayes classifier post. Before, the single zero gives normal everything; after, spam has 0.9924.
```

## Score a message

The demo scores any message made of the four words. Tap minus and plus to set how many times each word appears, and pick $\alpha$, the number added to every count; $\alpha = 0$ is no smoothing. The priors stay at $\frac{17}{24}$ and $\frac{7}{24}$, from the emails, so at $\alpha = 1$ Lunch with four Moneys gives $1.11 \times 10^{-5}$ and $0.00113$, the second pair of numbers above. Normal is drawn in the accent colour and spam in grey, each with its name beside it. Before touching it, predict how many Moneys it takes, at $\alpha = 0$ and with one Lunch, to make the message spam. Then set $\alpha$ to 1 and remove Moneys one at a time.

```js canvas title="Score a message" size=340x420 hide-code
// Score a message made of the four words of the email table. Tap - and +
// to set how often each word appears, and tap a value of alpha, the number
// added to every count (alpha 0 is no smoothing). The demo multiplies the
// prior by one factor per word of the message, for each class, and shows
// the two products and the two posteriors (each product over their sum).
//
// The counts of the 24 training emails: normal, spam.
var WORDS = ['Dear', 'Friend', 'Lunch', 'Money'];
var COUNT = { normal: [8, 5, 3, 1], spam: [2, 1, 0, 4] };
var TOTAL = { normal: 17, spam: 7 };
// Priors from the emails, 17 of 24 normal and 7 of 24 spam. They are not smoothed.
var PRIOR = { normal: 17 / 24, spam: 7 / 24 };
var ALPHAS = [0, 0.5, 1, 2];
//
// Start with Lunch once, Money four times, and no smoothing.
var msg = [0, 0, 1, 4];
var ai = 0;
//
// Colours and the font come from the page's tokens, read again on every
// draw, so the demo follows the light or dark theme. Normal is the accent
// colour and spam grey (muted), as in the figures; every mark is also labelled.
var BG, SURF, TEXT, DIM, OFF, MONO, CLS;
function readTokens() {
  var cs = getComputedStyle(document.documentElement);
  function tok(name) { return cs.getPropertyValue(name).trim(); }
  BG = tok('--bg'); SURF = tok('--surface'); TEXT = tok('--fg');
  DIM = tok('--muted'); OFF = tok('--line'); MONO = tok('--font-mono');
  CLS = { normal: tok('--accent'), spam: DIM };
}
function font(px) { return px + 'px ' + MONO; }
//
// Layout, in canvas units.
var BX0 = 98, BX1 = 254;          // posterior bars: 0 to 1
var ROW0 = 176, ROWH = 46;        // first word row, and the row pitch
var BTN = 38;                     // drawn button size; each hit area is 54 by 46
var MINUS_X = 150, PLUS_X = 270;  // centres of the - and + buttons
var AROW = ROW0 + 4 * ROWH + 10;  // the alpha row
var AX = [126, 180, 234, 288];    // centres of the alpha buttons
//
// The product for one class: prior times (count + alpha) / (total + 4 alpha),
// once for every time a word appears in the message.
function term(c) {
  var a = ALPHAS[ai], p = PRIOR[c];
  for (var i = 0; i < 4; i++) {
    p *= Math.pow((COUNT[c][i] + a) / (TOTAL[c] + 4 * a), msg[i]);
  }
  return p;
}
//
// A number as text: plain when it is 0.001 or more, otherwise as m x 10 to a power.
function drawNum(v, x, y, colour) {
  ctx.fillStyle = colour;
  ctx.textAlign = 'left';
  ctx.font = font(13);
  if (v === 0) { ctx.fillText('0', x, y); return; }
  if (v >= 0.001) { ctx.fillText(v.toPrecision(3), x, y); return; }
  var e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e);
  if (m >= 9.995) { m = 1; e += 1; }
  var base = m.toFixed(2) + ' \u00d7 10';
  ctx.fillText(base, x, y);
  var bw = ctx.measureText(base).width;   // measured in the 13px font it was drawn in
  ctx.font = font(12);
  ctx.fillText('\u2212' + String(-e), x + bw + 2, y - 6);
}
//
// A square button: filled with the text colour when chosen, otherwise outlined.
function button(cx, cy, label, on) {
  ctx.fillStyle = on ? TEXT : SURF;
  ctx.strokeStyle = on ? TEXT : DIM;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.rect(cx - BTN / 2, cy - BTN / 2, BTN, BTN);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = on ? BG : TEXT;
  ctx.font = font(15);
  ctx.textAlign = 'center';
  ctx.fillText(label, cx, cy + 5);
}
//
function draw() {
  var n = term('normal'), s = term('spam'), sum = n + s;
  readTokens();
  ctx.fillStyle = BG;
  ctx.fillRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  // The message, as words and counts.
  var parts = [];
  for (var i = 0; i < 4; i++) if (msg[i] > 0) parts.push(WORDS[i] + (msg[i] > 1 ? ' x' + msg[i] : ''));
  ctx.font = font(13);
  ctx.fillStyle = TEXT;
  ctx.textAlign = 'left';
  ctx.fillText(parts.length ? parts.join(', ') : 'no words', 12, 22);
  // The two products.
  ctx.fillStyle = DIM;
  ctx.fillText('normal term', 12, 46);
  ctx.fillText('spam term', 12, 66);
  drawNum(n, 120, 46, CLS.normal);
  drawNum(s, 120, 66, CLS.spam);
  // The two posteriors as bars on one scale from 0 to 1.
  var list = [['normal', n], ['spam', s]];
  for (var k = 0; k < 2; k++) {
    var c = list[k][0], y = 88 + k * 26;
    var p = sum > 0 ? list[k][1] / sum : 0;
    ctx.fillStyle = DIM;
    ctx.font = font(13);
    ctx.textAlign = 'left';
    ctx.fillText('P(' + c + ')', 12, y + 13);
    // The track from 0 to 1 is an outline; the posterior fills it.
    ctx.strokeStyle = OFF;
    ctx.lineWidth = 1;
    ctx.strokeRect(BX0 + 0.5, y + 0.5, BX1 - BX0 - 1, 17);
    ctx.fillStyle = CLS[c];
    ctx.fillRect(BX0, y, p * (BX1 - BX0), 18);
    ctx.fillStyle = TEXT;
    ctx.fillText(sum > 0 ? p.toFixed(4) : '-', BX1 + 8, y + 13);
  }
  // The verdict, and where the priors come from.
  ctx.font = font(13);
  ctx.textAlign = 'left';
  if (sum === 0) { ctx.fillStyle = TEXT; ctx.fillText('both terms are 0: no decision', 12, 160); }
  else {
    var win = n >= s ? 'normal' : 'spam';
    ctx.fillStyle = CLS[win];
    ctx.fillText(win + ' wins', 12, 160);
  }
  ctx.fillStyle = DIM;
  ctx.font = font(12);
  ctx.textAlign = 'right';
  ctx.fillText('priors 17/24, 7/24', w - 12, 160);
  // One row per word: its name, - , the count, + .
  for (i = 0; i < 4; i++) {
    var cy = ROW0 + i * ROWH + ROWH / 2;
    ctx.fillStyle = TEXT;
    ctx.font = font(14);
    ctx.textAlign = 'left';
    ctx.fillText(WORDS[i], 16, cy + 5);
    button(MINUS_X, cy, '\u2212', false);
    button(PLUS_X, cy, '+', false);
    ctx.fillStyle = TEXT;
    ctx.font = font(15);
    ctx.textAlign = 'center';
    ctx.fillText(String(msg[i]), (MINUS_X + PLUS_X) / 2, cy + 5);
  }
  // The alpha row.
  var acy = AROW + ROWH / 2;
  ctx.fillStyle = TEXT;
  ctx.font = font(14);
  ctx.textAlign = 'left';
  ctx.fillText('alpha', 16, acy + 5);
  for (i = 0; i < 4; i++) button(AX[i], acy, String(ALPHAS[i]), i === ai);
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
// Which control a point is on, if any. Each hit area is at least 46 units square.
function hit(pos) {
  for (var i = 0; i < 4; i++) {
    var top = ROW0 + i * ROWH;
    if (pos.y >= top && pos.y < top + ROWH) {
      if (Math.abs(pos.x - MINUS_X) <= 27) return { word: i, step: -1 };
      if (Math.abs(pos.x - PLUS_X) <= 27) return { word: i, step: 1 };
    }
  }
  if (pos.y >= AROW && pos.y < AROW + ROWH) {
    for (i = 0; i < 4; i++) if (Math.abs(pos.x - AX[i]) <= 27) return { alpha: i };
  }
  return null;
}
var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var c = hit(getPos(e));
  if (!c) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  if (c.alpha !== undefined) ai = c.alpha;
  else msg[c.word] = Math.max(0, Math.min(5, msg[c.word] + c.step));
  draw();
}
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
// Draw again when the theme changes: after a tap on the theme switch (any
// click on the page), and when the device switches between light and dark.
addListener(document, 'click', draw);
addListener(window.matchMedia('(prefers-color-scheme: dark)'), 'change', draw);
//
draw();
```

At $\alpha = 0$ the spam bar stays at 0 whatever the number of Moneys: no number of them is enough. At $\alpha = 1$, Lunch alone is normal (spam 0.16), Lunch with one Money is close to even (spam 0.48), and from two Moneys on the message is spam (0.82, then 0.96, then 0.99). Dear once and Friend once at $\alpha = 0$ give the "Dear Friend" answer, 0.892 normal.

## When smoothing is needed

A zero somewhere in the table does not by itself call for smoothing. What matters is whether a word of the message has a count of 0 in some class. "Dear Friend" used only Dear and Friend, whose counts are all above 0, so no factor was 0 and its answer stood without smoothing, although Lunch's zero was in the same table.

A working filter builds the smoothed table once, for every word, before any message arrives, and scores every message from it, as [Naive Bayes for text](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/04-naive-bayes-for-text/) does. "Dear Friend" is then scored from the smoothed table as well, and its normal posterior moves from 0.892 to 0.857 with the priors from the emails: still normal. For a message with no zero in play, smoothing shifts the numbers a little and usually leaves the class as it was. It can change which class wins, and the same post shows a small case where it does.

## A zero count is not a missing value

Data cleaning has its own way of handling gaps: a missing cell is filled with an estimate such as the column's median or mode, which is called imputation ([Cleaning data, and missing values](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/)). A missing value is a cell with nothing in it, a fact that was never recorded. A zero count is a value that was recorded: all 7 spam emails were looked at, and none of them was Lunch. The count is 0 most likely because the sample is small, not because data are absent, so there is nothing to fill in. Smoothing adjusts a count that is known but too extreme to trust.

The same fix applies wherever probabilities counted from data are multiplied and one of them can be 0. Naive Bayes, whose score is a product of many such probabilities, is where it is met most.

## What to remember

- A Naive Bayes term is the prior times one factor per word of the message; a word that occurs four times gives a factor to the fourth power.
- One count of 0 makes its factor 0 and the whole term 0, whatever the other words say. The classifier still decides, but one unseen word outvotes all the rest.
- Laplace smoothing adds 1 to every cell of the table, never to some cells only. Each column total grows by the number of words, so each column still adds to 1. Additive smoothing adds $\alpha$ in place of 1.
- After smoothing, Lunch with four Moneys is spam: terms $1.03 \times 10^{-5}$ and $0.001334$, posteriors 0.0076 and 0.9924. Priors taken from the emails give the same class.
- To decide, compare the terms; the shared denominator is needed only for the probabilities. A small term is not a small probability.
- Smoothing is needed when a word of the message has a zero count. A zero count is an observed value, not a missing one, so imputation does not apply.

## Test yourself

1. Score "Lunch Money Money Money", with three Moneys: first from the original table, then from the smoothed table with the priors $\frac{21}{32}$ and $\frac{11}{32}$. Give both terms and the class each time.
2. Find the error: "Lunch has a count of 0 in spam, so the spam term is 0, the denominator is 0, and the classifier cannot classify the message."
3. In a customer table, one row has an empty income cell. In the email table, no spam email held Lunch. Which of the two calls for imputation and which for smoothing, and why?
4. With $\alpha = 2$, find $P(\text{Lunch} \mid \text{spam})$ and $P(\text{Money} \mid \text{spam})$, and check that the spam column still adds to 1.
5. From week 4: after smoothing, which two numbers decide the class of Lunch with four Moneys, and why can the denominator be left out?
6. Draw the smoothed table from memory, with its row and column totals, and circle the cell that was 0.

> **Answers.**
>
> 1. Original table: the spam term is $\frac{7}{24} \cdot 0 \cdot \left(\frac{4}{7}\right)^3 = 0$ and the normal term is $\frac{17}{24} \cdot \frac{3}{17} \cdot \left(\frac{1}{17}\right)^3$, about $2.54 \times 10^{-5}$, so the message is normal with posterior 1, the same fault as before. Smoothed: normal $\frac{21}{32} \cdot \frac{4}{21} \cdot \left(\frac{2}{21}\right)^3$, which is $\frac{1}{9261} \approx 1.08 \times 10^{-4}$, and spam $\frac{11}{32} \cdot \frac{1}{11} \cdot \left(\frac{5}{11}\right)^3$, which is $\frac{125}{42592} \approx 2.93 \times 10^{-3}$. Spam, with posterior about 0.965.
> 2. The denominator is the normal term plus the spam term, $1.50 \times 10^{-6} + 0$, which is not 0. The posteriors are 1 for normal and 0 for spam, so the message is classified, as normal. The real fault is that one zero count overrules four Moneys.
> 3. The empty income cell is a missing value: nothing was recorded, so it is imputed (or the row is left out). The Lunch and spam cell holds a recorded count of 0 from a small sample; there is nothing to fill in, and smoothing adjusts it so that it cannot make a product 0.
> 4. The spam total grows by $\alpha T = 2 \times 4 = 8$, to 15. Lunch is $\frac{0 + 2}{15} = \frac{2}{15}$ and Money $\frac{4 + 2}{15} = \frac{6}{15}$. With Dear $\frac{4}{15}$ and Friend $\frac{3}{15}$ the column adds to $\frac{15}{15} = 1$.
> 5. The two terms, about 0.0000103 for normal and 0.001334 for spam. Both posteriors are a term divided by the same positive denominator, so the larger term gives the larger posterior.
> 6. Dear 9 and 3, total 12; Friend 6 and 2, total 8; Lunch 4 and 1, total 5; Money 2 and 5, total 7; columns 21 and 11; grand total 32. The circled cell is Lunch in spam, now 1.

## Figures

```html figure=table
<svg viewBox="0 0 300 190" role="img" aria-label="The new message as five word tiles: Lunch, then Money four times. Below, the frequency table of the 24 training emails: Dear 8 normal and 2 spam, total 10; Friend 5 and 1, total 6; Lunch 3 and 0, total 3; Money 1 and 4, total 5; columns 17 normal, 7 spam, 24 in all. The Lunch tile and the 0 in the Lunch and spam cell are circled.">
  <style>.table-tile { fill: var(--surface); stroke: var(--line); } .table-hit { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .table-ring { fill: none; stroke: var(--accent); stroke-width: 1.5; } .table-acc { fill: var(--accent); }</style>
  <rect class="table-hit" x="8" y="8" width="52" height="22" rx="3"/>
  <text class="fig-text" x="34" y="23" text-anchor="middle">Lunch</text>
  <rect class="table-tile" x="64" y="8" width="52" height="22" rx="3"/>
  <text class="fig-note" x="90" y="23" text-anchor="middle">Money</text>
  <rect class="table-tile" x="120" y="8" width="52" height="22" rx="3"/>
  <text class="fig-note" x="146" y="23" text-anchor="middle">Money</text>
  <rect class="table-tile" x="176" y="8" width="52" height="22" rx="3"/>
  <text class="fig-note" x="202" y="23" text-anchor="middle">Money</text>
  <rect class="table-tile" x="232" y="8" width="52" height="22" rx="3"/>
  <text class="fig-note" x="258" y="23" text-anchor="middle">Money</text>
  <text class="fig-note" x="130" y="58" text-anchor="middle">normal</text><text class="fig-note" x="198" y="58" text-anchor="middle">spam</text><text class="fig-note" x="262" y="58" text-anchor="middle">total</text>
  <text class="fig-note" x="8" y="78">Dear</text><text class="fig-note" x="130" y="78" text-anchor="middle">8</text><text class="fig-note" x="198" y="78" text-anchor="middle">2</text><text class="fig-note" x="262" y="78" text-anchor="middle">10</text>
  <text class="fig-note" x="8" y="96">Friend</text><text class="fig-note" x="130" y="96" text-anchor="middle">5</text><text class="fig-note" x="198" y="96" text-anchor="middle">1</text><text class="fig-note" x="262" y="96" text-anchor="middle">6</text>
  <text class="fig-text" x="8" y="114">Lunch</text><text class="fig-text" x="130" y="114" text-anchor="middle">3</text><text class="fig-text" x="198" y="114" text-anchor="middle">0</text><text class="fig-note" x="262" y="114" text-anchor="middle">3</text>
  <circle class="table-ring" cx="198" cy="110" r="9"/>
  <text class="fig-text" x="8" y="132">Money</text><text class="fig-text" x="130" y="132" text-anchor="middle">1</text><text class="fig-text" x="198" y="132" text-anchor="middle">4</text><text class="fig-note" x="262" y="132" text-anchor="middle">5</text>
  <path class="fig-line" d="M8 138 H292"/>
  <text class="fig-note" x="8" y="153">total</text><text class="fig-note" x="130" y="153" text-anchor="middle">17</text><text class="fig-note" x="198" y="153" text-anchor="middle">7</text><text class="fig-note" x="262" y="153" text-anchor="middle">24</text>
  <text class="fig-note table-acc" x="8" y="179">no spam email held Lunch</text>
</svg>
```

```html figure=before
<svg viewBox="0 0 300 172" role="img" aria-label="Two rows of six factors, multiplied, from the table before smoothing. Normal: prior 17/24, Lunch 3/17, then 1/17 four times for Money; product 0.0000015. Spam: prior 7/24, Lunch 0/7, then 4/7 four times; product 0. The 0/7 factor is outlined.">
  <style>.before-box { fill: var(--surface); stroke: var(--line); } .before-hit { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .before-acc { fill: var(--accent); }</style>
  <text class="fig-note" x="30" y="14" text-anchor="middle">prior</text>
  <text class="fig-note" x="78" y="14" text-anchor="middle">Lunch</text>
  <text class="fig-note" x="198" y="14" text-anchor="middle">Money, four times</text>
  <path class="fig-line" d="M104 24 V20 H292 V24"/>
  <text class="fig-text" x="8" y="42">normal</text>
  <rect class="before-box" x="8" y="48" width="44" height="24" rx="3"/>
  <text class="fig-note" x="30" y="64" text-anchor="middle">17/24</text>
  <rect class="before-box" x="56" y="48" width="44" height="24" rx="3"/>
  <text class="fig-note" x="78" y="64" text-anchor="middle">3/17</text>
  <rect class="before-box" x="104" y="48" width="44" height="24" rx="3"/>
  <text class="fig-note" x="126" y="64" text-anchor="middle">1/17</text>
  <rect class="before-box" x="152" y="48" width="44" height="24" rx="3"/>
  <text class="fig-note" x="174" y="64" text-anchor="middle">1/17</text>
  <rect class="before-box" x="200" y="48" width="44" height="24" rx="3"/>
  <text class="fig-note" x="222" y="64" text-anchor="middle">1/17</text>
  <rect class="before-box" x="248" y="48" width="44" height="24" rx="3"/>
  <text class="fig-note" x="270" y="64" text-anchor="middle">1/17</text>
  <text class="fig-note" x="292" y="92" text-anchor="end">product 0.0000015</text>
  <text class="fig-text" x="8" y="110">spam</text>
  <rect class="before-box" x="8" y="116" width="44" height="24" rx="3"/>
  <text class="fig-note" x="30" y="132" text-anchor="middle">7/24</text>
  <rect class="before-hit" x="56" y="116" width="44" height="24" rx="3"/>
  <text class="fig-text" x="78" y="132" text-anchor="middle">0/7</text>
  <rect class="before-box" x="104" y="116" width="44" height="24" rx="3"/>
  <text class="fig-note" x="126" y="132" text-anchor="middle">4/7</text>
  <rect class="before-box" x="152" y="116" width="44" height="24" rx="3"/>
  <text class="fig-note" x="174" y="132" text-anchor="middle">4/7</text>
  <rect class="before-box" x="200" y="116" width="44" height="24" rx="3"/>
  <text class="fig-note" x="222" y="132" text-anchor="middle">4/7</text>
  <rect class="before-box" x="248" y="116" width="44" height="24" rx="3"/>
  <text class="fig-note" x="270" y="132" text-anchor="middle">4/7</text>
  <text class="fig-text before-acc" x="292" y="160" text-anchor="end">product 0</text>
</svg>
```

```html figure=smoothed
<svg viewBox="0 0 300 168" role="img" aria-label="The frequency table with 1 added to every cell. Dear 8+1 and 2+1, row total 12; Friend 5+1 and 1+1, total 8; Lunch 3+1 and 0+1, total 5; Money 1+1 and 4+1, total 7. Column totals 21 normal and 11 spam, 32 in all. The totals are boxed: each row grew by 2, each column by 4, the grand total by 8.">
  <style>.smoothed-box { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="smoothed-box" x="240" y="24" width="44" height="74" rx="3"/>
  <rect class="smoothed-box" x="4" y="102" width="292" height="20" rx="3"/>
  <text class="fig-note" x="130" y="16" text-anchor="middle">normal</text><text class="fig-note" x="198" y="16" text-anchor="middle">spam</text><text class="fig-note" x="262" y="16" text-anchor="middle">total</text>
  <text class="fig-note" x="8" y="36">Dear</text><text class="fig-note" x="130" y="36" text-anchor="middle">8+1</text><text class="fig-note" x="198" y="36" text-anchor="middle">2+1</text><text class="fig-text" x="262" y="36" text-anchor="middle">12</text>
  <text class="fig-note" x="8" y="54">Friend</text><text class="fig-note" x="130" y="54" text-anchor="middle">5+1</text><text class="fig-note" x="198" y="54" text-anchor="middle">1+1</text><text class="fig-text" x="262" y="54" text-anchor="middle">8</text>
  <text class="fig-note" x="8" y="72">Lunch</text><text class="fig-note" x="130" y="72" text-anchor="middle">3+1</text><text class="fig-note" x="198" y="72" text-anchor="middle">0+1</text><text class="fig-text" x="262" y="72" text-anchor="middle">5</text>
  <text class="fig-note" x="8" y="90">Money</text><text class="fig-note" x="130" y="90" text-anchor="middle">1+1</text><text class="fig-note" x="198" y="90" text-anchor="middle">4+1</text><text class="fig-text" x="262" y="90" text-anchor="middle">7</text>
  <text class="fig-text" x="10" y="116">total</text><text class="fig-text" x="130" y="116" text-anchor="middle">21</text><text class="fig-text" x="198" y="116" text-anchor="middle">11</text><text class="fig-text" x="262" y="116" text-anchor="middle">32</text>
  <text class="fig-note" x="8" y="142">normal: 17 + 4 = 21</text>
  <text class="fig-note" x="8" y="160">spam: 7 + 4 = 11</text>
</svg>
```

```html figure=after
<svg viewBox="0 0 300 172" role="img" aria-label="The same two rows of six factors from the smoothed table. Normal: prior 21/32, Lunch 4/21, then 2/21 four times for Money; product 0.0000103. Spam: prior 11/32, Lunch 1/11, then 5/11 four times; product 0.001334. The 1/11 factor, which was 0/7, is outlined.">
  <style>.after-box { fill: var(--surface); stroke: var(--line); } .after-hit { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .after-acc { fill: var(--accent); }</style>
  <text class="fig-note" x="30" y="14" text-anchor="middle">prior</text>
  <text class="fig-note" x="78" y="14" text-anchor="middle">Lunch</text>
  <text class="fig-note" x="198" y="14" text-anchor="middle">Money, four times</text>
  <path class="fig-line" d="M104 24 V20 H292 V24"/>
  <text class="fig-text" x="8" y="42">normal</text>
  <rect class="after-box" x="8" y="48" width="44" height="24" rx="3"/>
  <text class="fig-note" x="30" y="64" text-anchor="middle">21/32</text>
  <rect class="after-box" x="56" y="48" width="44" height="24" rx="3"/>
  <text class="fig-note" x="78" y="64" text-anchor="middle">4/21</text>
  <rect class="after-box" x="104" y="48" width="44" height="24" rx="3"/>
  <text class="fig-note" x="126" y="64" text-anchor="middle">2/21</text>
  <rect class="after-box" x="152" y="48" width="44" height="24" rx="3"/>
  <text class="fig-note" x="174" y="64" text-anchor="middle">2/21</text>
  <rect class="after-box" x="200" y="48" width="44" height="24" rx="3"/>
  <text class="fig-note" x="222" y="64" text-anchor="middle">2/21</text>
  <rect class="after-box" x="248" y="48" width="44" height="24" rx="3"/>
  <text class="fig-note" x="270" y="64" text-anchor="middle">2/21</text>
  <text class="fig-note" x="292" y="92" text-anchor="end">product 0.0000103</text>
  <text class="fig-text" x="8" y="110">spam</text>
  <rect class="after-box" x="8" y="116" width="44" height="24" rx="3"/>
  <text class="fig-note" x="30" y="132" text-anchor="middle">11/32</text>
  <rect class="after-hit" x="56" y="116" width="44" height="24" rx="3"/>
  <text class="fig-text" x="78" y="132" text-anchor="middle">1/11</text>
  <rect class="after-box" x="104" y="116" width="44" height="24" rx="3"/>
  <text class="fig-note" x="126" y="132" text-anchor="middle">5/11</text>
  <rect class="after-box" x="152" y="116" width="44" height="24" rx="3"/>
  <text class="fig-note" x="174" y="132" text-anchor="middle">5/11</text>
  <rect class="after-box" x="200" y="116" width="44" height="24" rx="3"/>
  <text class="fig-note" x="222" y="132" text-anchor="middle">5/11</text>
  <rect class="after-box" x="248" y="116" width="44" height="24" rx="3"/>
  <text class="fig-note" x="270" y="132" text-anchor="middle">5/11</text>
  <text class="fig-text after-acc" x="292" y="160" text-anchor="end">product 0.001334</text>
</svg>
```

```html figure=bars
<svg viewBox="0 0 300 190" role="img" aria-label="Posterior bars on one scale from 0 to 1, normal filled in the accent colour and spam in grey, each labelled. Before smoothing: normal 1, a full bar, and spam 0, no bar. After smoothing: normal 0.0076, a sliver, and spam 0.9924, almost a full bar.">
  <style>.bars-n { fill: var(--accent); } .bars-s { fill: var(--muted); }</style>
  <text class="fig-text" x="8" y="16">before smoothing</text>
  <text class="fig-note" x="8" y="38">normal</text>
  <rect class="bars-n" x="64" y="26" width="172.00" height="16" data-value="1.0" data-dim="w"/>
  <text class="fig-note" x="242" y="38">1</text>
  <text class="fig-note" x="8" y="60">spam</text>
  <text class="fig-note" x="70" y="60">0</text>
  <path class="fig-line" d="M64 72 H236 M64 72 V76 M150 72 V76 M236 72 V76"/>
  <text class="fig-note" x="64" y="87" text-anchor="middle">0</text><text class="fig-note" x="150" y="87" text-anchor="middle">0.5</text><text class="fig-note" x="236" y="87" text-anchor="middle">1</text>
  <text class="fig-text" x="8" y="106">after smoothing</text>
  <text class="fig-note" x="8" y="128">normal</text>
  <rect class="bars-n" x="64" y="116" width="1.31" height="16" data-value="0.0076" data-dim="w"/>
  <text class="fig-note" x="71.3072" y="128">0.0076</text>
  <text class="fig-note" x="8" y="150">spam</text>
  <rect class="bars-s" x="64" y="138" width="170.69" height="16" data-value="0.9924" data-dim="w"/>
  <text class="fig-text" x="240.693" y="150">0.9924</text>
  <path class="fig-line" d="M64 162 H236 M64 162 V166 M150 162 V166 M236 162 V166"/>
  <text class="fig-note" x="64" y="177" text-anchor="middle">0</text><text class="fig-note" x="150" y="177" text-anchor="middle">0.5</text><text class="fig-note" x="236" y="177" text-anchor="middle">1</text>
</svg>
```
