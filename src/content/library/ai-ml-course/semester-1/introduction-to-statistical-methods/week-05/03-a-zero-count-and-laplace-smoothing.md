---
title: "A zero count, and Laplace smoothing"
date: 2026-11-28
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "One word never seen in a class makes a Naive Bayes product zero, whatever the other words say. Adding one to every count fixes it. With the corrected table, a message of Lunch and four Moneys is spam."
---

The [Naive Bayes classifier](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/) scores a class by multiplying a prior times one factor per word, where each factor is counted from [labelled emails](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/). That multiplication has a weak point: if any one of those counts is zero, the factor is zero, and the entire product is zero, no matter what the other factors say. This is called a **zero count** (also the zero-frequency problem). The usual fix is **Laplace smoothing**, and working through it is the subject of this post.

## A new message

We will use the same training data as the classifier post: 24 emails, each one word long, 17 normal and 7 spam. The new message holds the word Lunch once and the word Money four times. Here are the five words of the message, and the frequency table counted from the training emails.

```figure
table
The five word tiles of the message and the frequency table from the 24 training emails, with the zero in the Lunch and spam cell circled.
```

Money points strongly to spam: 4 of the 7 spam emails are Money, against only 1 of the 17 normal emails. Lunch, on the other hand, was seen only in normal mail: 3 times out of 17, and never in spam. That zero in the Lunch-spam cell is the problem we are going to solve.

Before we start the calculation, ask yourself: which class should this message get? One Lunch pulling toward normal, four Moneys pulling toward spam.

## Setting up the posteriors

We need a [posterior](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/) for each class. Let $N$ stand for the class normal, $S$ for spam, $L$ for one Lunch, and $M$ for one Money. The shorthand $M^4$ means Money four times: $M, M, M, M$. A comma means "and".

The two posteriors are $P(N \mid L, M^4)$ and $P(S \mid L, M^4)$. The first one, in words: an email holds Lunch once and Money four times; what is the chance that it is normal? That is the question itself, written in symbols.

A tempting wrong start is $P(L \mid N)$: the chance of a word given a known class, which is one factor of the likelihood. What we want is the class given known words. [Bayes' theorem](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/) turns the condition round:

$$
\begin{aligned}
&P(N \mid L, M^4) \\
&= \frac{P(L, M^4 \mid N)\,P(N)}
        {P(L, M^4)}
\end{aligned}
$$

The denominator is the chance of the message itself, expanded by the [law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/) over the two classes:

$$
\begin{aligned}
&P(L, M^4) \\
&= P(L, M^4 \mid N)\,P(N) \\
&\quad + P(L, M^4 \mid S)\,P(S)
\end{aligned}
$$

A question that comes up often: does the second part hold the same $L, M, M, M, M$? Yes. The message is fixed; only the class changes.

For $P(S \mid L, M^4)$ the formula is the same except that the spam part goes on top and the denominator stays the same.

## Four Moneys make a fourth power

No training email looks like this five-word message, so $P(L, M^4 \mid N)$ cannot be counted directly from the data. We assume the words are [conditionally independent](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/) given the class, so the likelihood splits into one factor per word of the message:

$$
\begin{aligned}
&P(L, M^4 \mid N) \\
&= P(L \mid N) \cdot P(M \mid N) \\
&\quad \cdot P(M \mid N) \cdot P(M \mid N) \\
&\quad \cdot P(M \mid N) \\
&= P(L \mid N)\,[P(M \mid N)]^4
\end{aligned}
$$

The power of 4 is there because Money occurs four times in the message. Each occurrence contributes its own factor, and the four factors are equal, so they collapse into a fourth power. Dear and Friend do not appear in the message, so they contribute no factor.

The spam likelihood splits the same way, with $S$ in place of $N$.

This gives us the two numerators. The **normal term** is $P(N)\,P(L \mid N)\,[P(M \mid N)]^4$. The **spam term** is $P(S)\,P(L \mid S)\,[P(M \mid S)]^4$. The denominator is their sum. The order of the factors makes no difference.

## The numbers, and the zero

Each factor is a [count over its column total](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/):

$$
\begin{aligned}
&P(L \mid N) = \tfrac{3}{17} \\
&P(M \mid N) = \tfrac{1}{17} \\
&P(N) = \tfrac{17}{24} \\[4pt]
&P(L \mid S) = \tfrac{0}{7} \\
&P(M \mid S) = \tfrac{4}{7} \\
&P(S) = \tfrac{7}{24}
\end{aligned}
$$

To see why the zero matters, consider the message without Lunch first: Money four times only. The spam term is about 0.0311, the normal term about 0.0000085, and the spam posterior is about 0.9997. Four Moneys are almost certainly spam.

Now, what does adding one Lunch to that message do?

```figure
before
Each term as a row of six factors from the original table: the prior, Lunch, and four Moneys. The zero over seven factor in the spam row is outlined.
```

$$
\begin{aligned}
\text{normal} &= \tfrac{17}{24}
  \cdot \tfrac{3}{17}
  \cdot \left(\tfrac{1}{17}\right)^4 \\
&= \tfrac{1}{668168}
  \approx 1.50 \times 10^{-6} \\[4pt]
\text{spam} &= \tfrac{7}{24}
  \cdot \tfrac{0}{7}
  \cdot \left(\tfrac{4}{7}\right)^4
  = 0
\end{aligned}
$$

One factor of zero makes the whole product zero, whatever the others are. The four $\frac{4}{7}$ factors are the largest word factors in the figure, but they never get a chance to matter. The posteriors follow:

$$
\begin{aligned}
&P(N \mid L, M^4) \\
&= \frac{1.50 \times 10^{-6}}
        {1.50 \times 10^{-6} + 0}
  = 1 \\[4pt]
&P(S \mid L, M^4) = 0
\end{aligned}
$$

The denominator is $1.50 \times 10^{-6}$, small but not zero, so the classifier does reach a decision: normal, with certainty.

Here is the fault. With this table, every message that contains Lunch is called normal, however many Moneys it holds. The normal counts are all above zero, so the normal term is always positive, while the spam term is always zero. One word never seen in spam overrules everything else. The [animals example](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/) in the classifier post has the same fault: one zero gives a species a posterior of exactly 1.

Lunch may be missing from spam only because seven spam emails are few. That small sample says little about whether spam ever mentions lunch. Think of it as access control under a deny-overrides policy: a zero factor acts like one deny rule that beats any number of allows. After smoothing, no single word is an absolute deny.

It can get worse. If each class has a zero for some word of the message, not necessarily the same word, both terms are zero, the denominator is zero, and the classifier cannot decide at all. That situation comes up in the [text classification post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/04-naive-bayes-for-text/).

## Laplace smoothing: add 1 to every count

**Laplace smoothing**, also called add-one smoothing, adds 1 to every cell of the frequency table before any probability is worked out. A zero becomes 1, every probability is above zero, and no factor can make a product zero.

The rule is every cell, never some cells only. If only the zero cell got a 1, Lunch in spam would be 1, the same as Friend in spam, which really was seen once. By adding 1 everywhere, a word never seen gets 1 and a word seen once gets 2, so the ordering of counts within a column is preserved.

The effect on large counts is small: 800 becomes 801. With only 24 emails the shift is larger. Dear in normal goes from $\frac{8}{17} \approx 0.47$ to $\frac{9}{21} \approx 0.43$.

**Additive smoothing** is the general form: add a constant $\alpha$ (alpha), any number above zero. Setting $\alpha = 1$ gives Laplace smoothing, the most common choice. A smaller value such as 0.5 moves the table less.

## The smoothed table

A question that comes up often: do the totals change too? Yes, all of them.

```figure
smoothed
The frequency table with 1 added to every cell. All the new totals are boxed: the rows, the columns (21 normal, 11 spam), and 32 in all.
```

The smoothed counts are: Dear 9 and 3 (row total 12), Friend 6 and 2 (8), Lunch 4 and 1 (5), Money 2 and 5 (7). The column totals are 21 normal and 11 spam, 32 in all.

Each row grows by 2 (one added in each of the two classes). Each column grows by 4 (one added for each of the four words). The grand total grows by 8 (one for each of the eight cells).

From here the smoothed table is used exactly as the original one was.

The column total must grow so that each column's shares still add to 1:

$$
\begin{aligned}
\tfrac{9}{21} + \tfrac{6}{21}
  + \tfrac{4}{21} + \tfrac{2}{21}
  &= 1 \\
\tfrac{3}{11} + \tfrac{2}{11}
  + \tfrac{1}{11} + \tfrac{5}{11}
  &= 1
\end{aligned}
$$

The first line is normal, the second spam.

The general rule, for word $i$ in class $c$:

$$
P(\text{word } i \mid c)
  = \frac{N_{ic} + 1}{N_c + T}
$$

Here $N_{ic}$ is the count of word $i$ in class $c$, $N_c$ is the total count of class $c$ before smoothing, and $T$ is the number of different words in the whole table (4 here). With $\alpha$ in place of 1 the formula is $\frac{N_{ic} + \alpha}{N_c + \alpha T}$. The full derivation is built up in the [text classification post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/04-naive-bayes-for-text/).

## The smoothed products

The priors here also come from the smoothed totals: $P(N) = \frac{21}{32}$ and $P(S) = \frac{11}{32}$.

Before looking at the figure, ask yourself: which factor of the spam row changed the most?

```figure
after
The same two rows of six factors, now from the smoothed table. The one over eleven factor, which was zero over seven, is outlined.
```

$$
\begin{aligned}
\text{normal} &= \tfrac{21}{32}
  \cdot \tfrac{4}{21}
  \cdot \left(\tfrac{2}{21}\right)^4 \\
&= \tfrac{2}{194481}
  \approx 1.03 \times 10^{-5} \\[4pt]
\text{spam} &= \tfrac{11}{32}
  \cdot \tfrac{1}{11}
  \cdot \left(\tfrac{5}{11}\right)^4 \\
&= \tfrac{625}{468512}
  \approx 0.001334
\end{aligned}
$$

The spam term is larger, about 130 times the normal one. The message is classified as spam.

We did not need the denominator for that decision. Both posteriors are divided by the same positive number, so the [larger numerator gives the larger posterior](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/). The denominator is needed only when you want the actual probabilities.

A note on priors. The more common approach is to smooth the word counts only and keep the priors from the raw email counts, $\frac{17}{24}$ and $\frac{7}{24}$. The reason is that the class of every training email is known, and neither class has a count of zero. The word shares work out the same either way: $\frac{3 + 1}{17 + 4} = \frac{4}{21}$. The terms then come to about $1.11 \times 10^{-5}$ and $0.00113$, and the message is still spam.

## The real posteriors

The spam term, 0.001334, looks small. It is not yet the probability of spam. A posterior equals the term divided by the sum of the two terms. The exact answers sit almost on a rounding boundary, so we keep ten decimal places in the working:

$$
\begin{aligned}
&\text{sum} = 0.0000102838 \\
&\qquad + 0.0013340107 \\
&\quad = 0.0013442945 \\[4pt]
&P(N \mid L, M^4) \\
&= \frac{0.0000102838}
        {0.0013442945}
  \approx 0.0076 \\[4pt]
&P(S \mid L, M^4) \\
&= \frac{0.0013340107}
        {0.0013442945}
  \approx 0.9924
\end{aligned}
$$

The denominator is small too. Dividing by it scales both terms up until they add to 1. If you round the terms first to 0.00001 and 0.00133, you get posteriors of 0.0075 and 0.9925, the same class.

```figure
bars
Posterior bars on one scale from 0 to 1, normal in the accent colour and spam in grey. Before smoothing: normal 1 and spam 0. After smoothing: normal 0.0076 and spam 0.9924.
```

## Try it yourself

The demo below lets you set how often each of the four words occurs (0 to 5), and pick $\alpha$: 0 (no smoothing), 0.5, 1, or 2. It shows both terms, both posteriors as bars, and the winning class. Normal is in the accent colour, spam in grey. The priors stay at $\frac{17}{24}$ and $\frac{7}{24}$, from the raw email counts. The demo starts with our message, one Lunch and four Moneys, at $\alpha = 0$. At $\alpha = 1$ that message gives about $1.11 \times 10^{-5}$ and $0.00113$, the second pair above, and the spam posterior is about 0.990 rather than 0.9924.

Before touching it, think: at $\alpha = 0$ with one Lunch, how many Moneys does it take to make the message spam?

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

The answer is that no number does. The spam bar stays at zero as long as the message contains Lunch and $\alpha = 0$, because $\frac{0}{7}$ makes the spam term zero regardless.

At $\alpha = 1$ with one Lunch, the spam posterior by number of Moneys is roughly: 0 Moneys gives 0.16 (normal), 1 Money gives 0.48 (nearly even, still normal), 2 Moneys gives 0.82 (spam), 3 gives 0.96, and 4 gives 0.99.

You can also try Dear 1, Friend 1 with $\alpha = 0$: this is the [Dear Friend answer](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/), normal with posterior 0.892.

## When smoothing is needed

A zero somewhere in the table is not enough by itself. What matters is whether a word of the message has a count of zero in some class.

The "Dear Friend" message is a good example. Both Dear and Friend have counts above zero in both classes, so no factor is zero, and that message's answer stood without smoothing, even though Lunch's zero was sitting in the same table.

In practice, the smoothed table is built once, for every word, before any message arrives, and [every message is scored from it](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/04-naive-bayes-for-text/). "Dear Friend" scored from the smoothed table, with priors from the emails, gives a normal posterior of 0.857 in place of 0.892. Still normal.

For a message with no zero in play, the numbers shift. The shift is small and the class usually unchanged when each class has many more counted words than there are different words. But it can change the class when counts are small, as here. Another case appears in the [text classification post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/04-naive-bayes-for-text/).

Here is an example you can try in the demo: Dear, Friend, and Money once each, with priors from the emails. At $\alpha = 0$ the spam posterior is about 0.541, spam. At $\alpha = 1$ it is about 0.443, normal.

## A zero count is not a missing value

A question that comes up often: elsewhere in machine learning, a gap in the data is filled with the median or the mode. Is adding 1 only a Naive Bayes trick?

Filling a gap with an estimate such as the median or mode is called [imputation](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/). It applies to a **missing value**: a cell with nothing in it, a fact that was never recorded. A zero count is different. All 7 spam emails were looked at, and none of them was Lunch. The count of zero is a recorded value. There is nothing to fill in.

The zero is most likely there because the sample is small. Smoothing adjusts a known count that is too extreme to trust.

The same fix applies anywhere that probabilities counted from data are multiplied and one of them can be zero. It is met mostly with Naive Bayes, whose score is exactly such a product.

## Symbols

| Symbol | How to say it and what it means |
| --- | --- |
| $N$, $S$ | "N", "S". Class normal, class spam |
| $L$, $M$ | "L", "M". One Lunch, one Money in the message. $M^4$: Money four times |
| $P(M \mid S)$ | "P of M given S". Share of the spam emails that are Money |
| $\alpha$ | "alpha". The number added to every count; 1 for Laplace smoothing |
| $N_{ic}$ | "N i c". Count of word $i$ in class $c$ |
| $N_c$ | "N c". Total count of class $c$ |
| $T$ | "T". Number of different words |

## What to remember

- The term of a class equals the prior times one factor per word of the message. A word occurring four times contributes its factor to the fourth power.
- One count of zero makes the whole term zero. A class is still chosen if the other term is above zero, but one unseen word overrules the rest.
- Laplace smoothing: add 1 to every cell, never to some only. Each column total grows by the number of different words, so shares still add to 1. Additive smoothing uses $\alpha$ in place of 1.
- Lunch with four Moneys: normal with posterior 1 before smoothing, spam with posterior 0.9924 after. With priors from the emails: spam too.
- To decide the class, compare the terms. Divide by their sum only when you need the actual probabilities. A small term is not a small probability.
- Smoothing is needed when a word of the message has a zero count in some class. A zero count is an observed value, not a missing one, so imputation does not apply.

## Test yourself

1. "Lunch Money Money Money" (three Moneys). Find both terms and the class from the original table, then from the smoothed table with priors $\frac{21}{32}$ and $\frac{11}{32}$.

2. Find the error: "Lunch has a count of 0 in spam, so the spam term is 0, the denominator is 0, and the classifier cannot classify the message."

3. A customer table has a row with an empty income cell. In the email table, no spam email held Lunch. Which calls for imputation, which for smoothing, and why?

4. With $\alpha = 2$: find $P(\text{Lunch} \mid \text{spam})$ and $P(\text{Money} \mid \text{spam})$, and check that the spam column adds to 1.

5. From week 4: after smoothing, which two numbers decide the class of Lunch with four Moneys, and why can the denominator be left out?

6. Draw the smoothed table from memory with row and column totals, and circle the cell that was zero.

> **Answers.**
>
> 1. Original table. Normal:
>
> $$
> \begin{aligned}
> &\tfrac{17}{24} \cdot \tfrac{3}{17}
>   \cdot \left(\tfrac{1}{17}\right)^3 \\
> &= \tfrac{1}{39304}
>   \approx 2.54 \times 10^{-5}
> \end{aligned}
> $$
>
> Spam:
>
> $$
> \begin{aligned}
> &\tfrac{7}{24} \cdot \tfrac{0}{7}
>   \cdot \left(\tfrac{4}{7}\right)^3
>   = 0
> \end{aligned}
> $$
>
> Normal with posterior 1, same fault. Smoothed table. Normal:
>
> $$
> \begin{aligned}
> &\tfrac{21}{32} \cdot \tfrac{4}{21}
>   \cdot \left(\tfrac{2}{21}\right)^3 \\
> &= \tfrac{1}{9261}
>   \approx 1.08 \times 10^{-4}
> \end{aligned}
> $$
>
> Spam:
>
> $$
> \begin{aligned}
> &\tfrac{11}{32} \cdot \tfrac{1}{11}
>   \cdot \left(\tfrac{5}{11}\right)^3 \\
> &= \tfrac{125}{42592}
>   \approx 2.93 \times 10^{-3}
> \end{aligned}
> $$
>
> Spam, with posterior about 0.965.
>
> 2. The denominator is the sum of both terms: $1.50 \times 10^{-6} + 0$, which is not zero. The posteriors are 1 and 0, and the message is classified as normal. The real fault is that one zero count overrules four Moneys.
>
> 3. The empty income cell is a missing value: a fact that was never recorded. Impute it, or leave the row out. Lunch in spam is a recorded zero from a small sample. There is nothing to fill in. Smoothing keeps that zero from making a product zero.
>
> 4. The column total grows by $\alpha T = 2 \times 4 = 8$, to $7 + 8 = 15$. Lunch: $\frac{0 + 2}{15} = \frac{2}{15}$. Money: $\frac{4 + 2}{15} = \frac{6}{15}$. With Dear $\frac{2 + 2}{15} = \frac{4}{15}$ and Friend $\frac{1 + 2}{15} = \frac{3}{15}$: $\frac{2 + 3 + 4 + 6}{15} = \frac{15}{15} = 1$.
>
> 5. The two terms: about 0.0000103 (normal) and 0.001334 (spam). Both are divided by the same positive denominator, so the larger term gives the larger posterior. The denominator can be left out.
>
> 6. Dear 9, 3 (row total 12). Friend 6, 2 (8). Lunch 4, 1 (5). Money 2, 5 (7). Column totals 21 normal, 11 spam, 32 in all. Circle Lunch in spam, now 1.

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
