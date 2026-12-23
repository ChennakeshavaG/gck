# Facts for "Conditional distributions: one variable given the other"

Fragments on purpose: facts only, no wording to reuse. All numbers exact unless marked with ≈.

## Links (full addresses, use each once or more)
- joint pmf, marginals as row and column sums, independence cell by cell, the age and education table, the machines table, the compromised servers: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/04-joint-and-marginal-distributions/
- joint density, marginal densities, double integrals, region first then limits, the density $\frac{x + y}{3}$, the density $8xy$ (the post just before this one): /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/05-joint-densities/
- density of one variable, area as probability, a single point has probability 0, exponential density: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/
- conditional probability of events, $P(B \mid A)$, the condition as the new whole: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/
- conditional probability on a table of counts, choosing the total to divide by: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/03-conditional-probability-on-a-table-of-counts/
- law of total probability: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/
- Bayes' theorem: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/
- conditional independence, the version with a third variable: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/
- pmf and its two conditions: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/

## Tables on a phone
- keep the tables below exactly as typed: short cells, no added "sum" column, no longer headers
- say in the sentence before each table which variable runs along the top

## What problem this solves
- joint table: how often two values occur together. marginal: one variable alone (link)
- often one of the two is already known, the other is wanted. a patient has a fever: is it flu?
- needed: the probabilities of one variable, among the outcomes where the other has the known value

## A patient has a fever. Figure `lift`
- $D$ = disease, flu or no flu. $S$ = symptom, fever or no fever. one patient picked at random. joint probabilities, symptom along the top:

| $D$ | fever | no fever |
| --- | --- | --- |
| flu | .30 | .10 |
| no flu | .10 | .50 |

- total 1
- the symptom can be seen: **observed variable**. the disease is what one wants to find: **target variable**. words used in machine learning too: features observed, class the target
- question for the reader, before `lift`: patient has a fever. which cells still count, and what do they add to?
- fever column only: .30 and .10. $P(S = \text{fever}) = 0.30 + 0.10 = 0.40$, a marginal
- the two cells add to 0.40, not 1. divide both by 0.40:

$$
\begin{aligned}
P(\text{flu} \mid \text{fever}) &= \frac{0.30}{0.40} = 0.75 \\
P(\text{no flu} \mid \text{fever}) &= \frac{0.10}{0.40} = 0.25
\end{aligned}
$$

- check: $0.75 + 0.25 = 1$. second one also from $1 - 0.75$
- `lift`: the fever column filled in the table. its two numbers as a bar of length 0.40. the same bar stretched to length 1. flu stays three times no flu
- before the news: $P(\text{flu}) = 0.30 + 0.10 = 0.40$. with a fever: 0.75. fever makes flu likelier
- 0.30 and 0.75 answer different questions. 0.30: flu and fever, among all patients. 0.75: flu, among patients with a fever

## The rule: joint over marginal
- events: $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$, needs $P(B) > 0$ (link). take $X = x$ as $A$, $Y = y$ as $B$
- **conditional distribution** of $X$ given $Y = y$, for discrete $X$ and $Y$:

$$
f(x \mid y) = \frac{f(x, y)}{h(y)}
$$

- only for a $y$ with $h(y) > 0$. $h$: marginal of $Y$. $f(x \mid y)$ means $P(X = x \mid Y = y)$
- the other way round, only where $g(x) > 0$, $g$ the marginal of $X$:

$$
f(y \mid x) = \frac{f(x, y)}{g(x)}
$$

- numerator: always the joint, the same cell both ways. denominator: the marginal of the variable **after** the bar
- on a table: keep one row or one column, divide it by its sum
- $y$ is fixed, $x$ varies. one conditional distribution for every value of $y$ with $h(y) > 0$
- software comparison: `WHERE symptom = 'fever'`, then shares of the rows left

### It is a distribution
- for a fixed $y$: values never negative (non-negative over positive), and they add to 1:

$$
\sum_x \frac{f(x, y)}{h(y)} = \frac{h(y)}{h(y)} = 1
$$

- because the cells of that column add to $h(y)$
- a pmf like any other (link)
- adding over the wrong variable: $\sum_y f(x \mid y)$ need not be 1. different columns, each divided by its own sum

### Age given education
- age and education (link), age $y$ along the top:

| $x$ | 30 | 45 | 70 |
| --- | --- | --- | --- |
| 0 none | .01 | .02 | .05 |
| 1 primary | .03 | .06 | .10 |
| 2 secondary | .18 | .21 | .15 |
| 3 college | .07 | .08 | .04 |

- wanted: the distribution of age among people with college, $f(y \mid 3)$
- condition is $x = 3$: last row, sum $g(3) = 0.07 + 0.08 + 0.04 = 0.19$
- $\frac{.07}{.19} \approx 0.3684$, $\frac{.08}{.19} \approx 0.4211$, $\frac{.04}{.19} \approx 0.2105$. add to 1
- everyone: .29, .37, .34. college: fewer aged 70, more aged 30 and 45

### Which way round
- question for the reader: is $P(X = 3 \mid Y = 30)$ the same as $P(Y = 30 \mid X = 3)$?
- no. same cell .07 on top. college among those aged 30: $\frac{.07}{.29} \approx 0.241$. aged 30 among college: $\frac{.07}{.19} \approx 0.368$
- equal only when the two marginals are equal, or the cell is 0. in the flu table $P(\text{fever} \mid \text{flu}) = \frac{.30}{.40} = 0.75$ as well, only because $P(\text{flu})$ and $P(\text{fever})$ are both 0.40

### Back to the joint, and Bayes
- multiply up: $f(x, y) = f(x \mid y)\,h(y)$, where $h(y) > 0$. a conditional for every $y$, together with the marginal of $Y$, gives the whole joint. the two marginals alone do not (link post on joint and marginal)
- put it on top of the other fraction: Bayes' theorem (link), for $g(x) > 0$ and $h(y) > 0$:

$$
f(y \mid x) = \frac{f(x \mid y)\,h(y)}{g(x)}
$$

- add over $y$: $g(x) = \sum_y f(x \mid y)\,h(y)$, over the $y$ with $h(y) > 0$. law of total probability (link)
- densities: same formulas, an integral in place of the sum

## Independence, said again. Figure `alike`
- $X$ and $Y$ independent when, for every $x$ and every $y$ with $h(y) > 0$:

$$
f(x \mid y) = g(x)
$$

- in words: the conditional equals the marginal, whatever the condition. knowing $Y$ changes nothing about $X$
- same as $f(x, y) = g(x)h(y)$: divide both sides by $h(y)$. works the other way too: $f(y \mid x) = h(y)$
- two tables from the post on joint and marginal distributions. first, $y$ along the top:

| $x$ | 1 | 3 | 5 |
| --- | --- | --- | --- |
| 2 | .10 | .20 | .10 |
| 4 | .15 | .30 | .15 |

- rows divided by .4 and .6: both .25, .50, .25. the marginal of $Y$ is .25, .50, .25. independent
- second, defective items, $X$ from machine A, $Y$ from machine B, $y$ along the top:

| $x$ | 0 | 1 | 2 |
| --- | --- | --- | --- |
| 0 | .10 | .20 | .10 |
| 1 | .10 | .30 | .20 |

- question for the reader, before `alike`: $P(Y = 1 \mid X = 0) = \frac{.20}{.40} = 0.5$, and $P(Y = 1) = 0.5$. independent?
- no. row $x = 0$: .25, .50, .25. row $x = 1$: $\frac{.10}{.60} \approx .17$, $\frac{.30}{.60} = .50$, $\frac{.20}{.60} \approx .33$. marginal: .20, .50, .30
- only the middle value matches. every value must match
- `alike`: each row as a bar cut in proportion. first table: cuts line up with the bar for all. second table: cuts move from row to row. dashed lines: the cuts of the marginal
- a third variable: $X$ and $Y$ independent once $Z$ is known, different idea (link conditional independence)

## Given a range: add first, divide after. Figure `range`
- condition may be a range, $Y < 2$, not one value. rule of events still holds, for any condition with probability above 0:

$$
P(X \in A \mid Y \in B) = \frac{P(X \in A,\, Y \in B)}{P(Y \in B)}
$$

- $\in$: "is in". $A$, $B$: sets of values
- steps:
  1. cells that satisfy the condition: add them. bottom
  2. among those, the cells that also satisfy the question: add them. top
  3. divide
- table, $x$ along the top:

| $y$ | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| 0 | .05 | .25 | .05 | 0 |
| 1 | .05 | .15 | .05 | .05 |
| 2 | .10 | .15 | .10 | 0 |

- wanted: $P(X < 2 \mid Y < 2)$ and $P(X < 2 \mid Y = 1)$
- question for the reader, before `range`: for the first, which cells go in the bottom, which in the top?
- $Y < 2$: rows 0 and 1. $0.35 + 0.30 = 0.65$. with $X < 2$: $.05 + .25 + .05 + .15 = 0.50$

$$
P(X < 2 \mid Y < 2) = \frac{0.50}{0.65} = \frac{10}{13} \approx 0.769
$$

- $P(X < 2 \mid Y = 1) = \frac{.05 + .15}{.30} = \frac23 \approx 0.667$
- `range`: two rows kept, sum 0.65. four filled cells, sum 0.50. third row not used
- slip: averaging or adding the conditionals of the single rows. row 0 gives $\frac{.30}{.35} = \frac67$, row 1 gives $\frac23$. plain average $\frac{16}{21} \approx 0.762$, not $\frac{10}{13}$. rows have different sums, so different weights
- slip: $P(X < 2 \mid Y < 2)$ taken as the joint 0.50. forgets to divide

### Compromised servers
- $X$ = servers compromised, 0 to 3. $Y$ = severity score, $-1$ to 2. $f(x, y) = \frac{x^2 + y + 1}{80}$, 0 for other pairs (link, constant found there). wanted: $P(Y \ge 0 \mid X \ge 1)$
- cells times 80, $y$ along the top:

| $x$ | -1 | 0 | 1 | 2 |
| --- | --- | --- | --- | --- |
| 0 | 0 | 1 | 2 | 3 |
| 1 | 1 | 2 | 3 | 4 |
| 2 | 4 | 5 | 6 | 7 |
| 3 | 9 | 10 | 11 | 12 |

- bottom, $X \ge 1$: rows 1, 2, 3: $10 + 22 + 42 = 74$
- top, also $Y \ge 0$: leave out the $-1$ column: $74 - (1 + 4 + 9) = 60$

$$
\frac{60/80}{74/80} = \frac{60}{74} = \frac{30}{37} \approx 0.811
$$

- the 80 cancels: the constant is not needed for a conditional probability, as long as every cell has the same one

## When the condition is impossible
- table, $y$ along the top. find $k$ first in such a question. here cells were $k$, $2k$ or $3k$, total $20k = 1$, $k = 0.05$:

| $x$ | -1 | -2 | 3 |
| --- | --- | --- | --- |
| 0 | .05 | .10 | .10 |
| 1 | .10 | .05 | .05 |
| 2 | .05 | .10 | .05 |
| 3 | .15 | .15 | .05 |

- wanted: $P(X < 2, Y < -3)$, $P(X < 2 \mid Y < -3)$, $P(X < 2 \mid Y < 3)$
- $Y$ takes only $-2$, $-1$ and 3. never below $-3$. $P(Y < -3) = 0$
- first: 0. a joint probability of something that cannot happen, a fine answer
- second: $\frac00$, **undefined**. not 0. there are no outcomes to take a share of. right answer: say it is undefined, and why
- third: $P(Y < 3) = 0.35 + 0.40 = 0.75$. top: $.05 + .10 + .10 + .05 = 0.30$. $\frac{0.30}{0.75} = 0.40$
- check the bottom first, before any other work

## Two continuous variables. Figure `cut`
- same rule with densities (link joint densities), where $h(y) > 0$:

$$
f(x \mid y) = \frac{f(x, y)}{h(y)}
$$

- **conditional density** of $X$ given $Y = y$. and $f(y \mid x) = \frac{f(x, y)}{g(x)}$ where $g(x) > 0$
- for a fixed $y$: a density in $x$. never negative, area 1. probability = area under it:

$$
P(a < X < b \mid Y = y) = \int_a^b f(x \mid y)\,dx
$$

- example (link): $f(x, y) = \frac{x + y}{3}$ on $0 < x < 2$, $0 < y < 1$, 0 elsewhere. wanted: $f(x \mid y)$, then $P(X > 1 \mid Y = 0.1)$ and $P(X > 1 \mid Y = 0.5)$
- marginal of $Y$, integrate $x$ out: $h(y) = \int_0^2 \frac{x + y}{3}\,dx = \frac{2 + 2y}{3}$ for $0 < y < 1$

$$
\begin{aligned}
f(x \mid y) &= \frac{(x + y)/3}{(2 + 2y)/3} \\
&= \frac{x + y}{2(1 + y)}
\end{aligned}
$$

- for $0 < x < 2$, 0 for other $x$. for each fixed $y$ in $(0, 1)$. state both ranges
- question for the reader, before `cut`: along the line $y = 0.1$ the area under $f(x, 0.1)$ is $h(0.1) = \frac{2.2}{3} \approx 0.73$. what must be done to make it a density?
- `cut`: the rectangle from above, stronger colour = denser (in dark mode that is lighter, so not "darker"), line at $y = 0.1$. the slice along it, area 0.73. the slice divided by 0.73, area 1. same shape, taller
- general $y$:

$$
\begin{aligned}
P(X > 1 \mid Y = y) &= \int_1^2 \frac{x + y}{2(1 + y)}\,dx \\
&= \frac{1.5 + y}{2(1 + y)}
\end{aligned}
$$

- $y = 0.1$: $\frac{1.6}{2.2} = \frac{8}{11} \approx 0.727$. $y = 0.5$: $\frac{2}{3} \approx 0.667$. $y = 0.9$: $\frac{2.4}{3.8} = \frac{12}{19} \approx 0.632$. changes with $y$: not independent
- at $y = 0.5$: $h(0.5) = 1$, so dividing changes nothing there. slice already has area 1. a coincidence of this $y$
- put the value of $y$ into $f(x \mid y)$, then integrate over $x$. $y$ is a number here, not integrated

### Dividing by a probability of 0?
- question a reader may have: $P(Y = 0.5) = 0$ for a continuous $Y$ (link). why is this allowed, when an impossible condition is not?
- the rule divides densities, not probabilities. $h(0.5) = 1$, above 0
- meaning: $Y$ in a very thin band around 0.5. band has a small probability above 0. the ordinary rule for events works there. as the band shrinks, its answer tends to the one from $f(x \mid y)$, when the densities have no jump there
- where $h(y) = 0$, such as $y = 3$ here: undefined again

### Given a range of a continuous variable
- same density. wanted: $P(X > 1 \mid Y < 0.5)$. condition has probability above 0: rule of events, double integral over single integral
- top: $\int_1^2 \int_0^{0.5} \frac{x + y}{3}\,dy\,dx$. inner $\frac13(0.5x + 0.125)$. outer $\frac13(0.75 + 0.125) = \frac{7}{24}$
- bottom: $\int_0^{0.5} \frac{2 + 2y}{3}\,dy = \frac13(1 + 0.25) = \frac{5}{12}$

$$
\frac{7/24}{5/12} = \frac{7}{10} = 0.7
$$

- which tool: one value of a continuous variable, use $f(x \mid y)$. a range, use $\frac{P(\text{both})}{P(\text{condition})}$

### Exponential, and a shortcut
- $f(x, y) = \frac{k}{2}e^{-(2x + 3y)}$ for $x > 0$, $y > 0$, 0 elsewhere. wanted: $k$, independent or not, $P(0 < X < 1.5 \mid 0 < Y < 2)$
- $\int_0^{\infty} e^{-2x}\,dx = \frac12$, $\int_0^{\infty} e^{-3y}\,dy = \frac13$. total $\frac{k}{2} \times \frac12 \times \frac13 = \frac{k}{12} = 1$, $k = 12$. $f = 6e^{-(2x + 3y)}$
- $6e^{-(2x + 3y)} = 2e^{-2x} \times 3e^{-3y}$. marginals $g(x) = 2e^{-2x}$ for $x > 0$, $h(y) = 3e^{-3y}$ for $y > 0$. product is $f$ everywhere: independent
- long way:

$$
\begin{aligned}
&P(0 < X < 1.5 \mid 0 < Y < 2) \\
&\quad = \frac{(1 - e^{-3})(1 - e^{-6})}{1 - e^{-6}} \\
&\quad = 1 - e^{-3} \approx 0.9502
\end{aligned}
$$

- short way: independent, so the condition on $Y$ drops out. $P(0 < X < 1.5) = 1 - e^{-3}$
- joint for comparison: $(1 - e^{-3})(1 - e^{-6}) \approx 0.9479$. close, but a different question
- shortcut only after independence is shown, and only when the question is about $X$ alone and the condition about $Y$ alone
- conditional density here: $f(x \mid y) = 2e^{-2x}$ for $x > 0$. no $y$ left in the formula or in the range: the sign of independence

### The range may depend on the condition
- deeper: $f(x, y) = 8xy$ on $0 < y < x < 1$, 0 elsewhere (link). $g(x) = 4x^3$ on $(0, 1)$

$$
f(y \mid x) = \frac{8xy}{4x^3} = \frac{2y}{x^2}
$$

- for $0 < y < x$ only, with $0 < x < 1$. knowing $x$ limits $y$
- $P(Y < 0.3 \mid X = 0.6) = \int_0^{0.3} \frac{2y}{0.36}\,dy = \frac{0.09}{0.36} = 0.25$

## Three variables
- two features $x_1$, $x_2$ and a class $y$, each 0 or 1. one probability per combination, 8 rows:

| $x_1$ | $x_2$ | $y$ | $P$ |
| --- | --- | --- | --- |
| 0 | 0 | 0 | .15 |
| 0 | 0 | 1 | .25 |
| 0 | 1 | 0 | .05 |
| 0 | 1 | 1 | .08 |
| 1 | 0 | 0 | .10 |
| 1 | 0 | 1 | .02 |
| 1 | 1 | 0 | .20 |
| 1 | 1 | 1 | .15 |

- total 1
- same rule: rows that fit the condition, bottom. those that also fit the question, top. a variable named nowhere: add over both of its values
- $P(y = 1 \mid x_1 = 1, x_2 = 0)$: condition rows .10 and .02, sum 0.12. top 0.02. $\frac{0.02}{0.12} = \frac16 \approx 0.167$. both features observed, the class is the target: what a classifier does
- $P(x_1 = 0 \mid x_2 = 1)$: $y$ not named, so all four rows with $x_2 = 1$: $.05 + .08 + .20 + .15 = 0.48$. top $.05 + .08 = 0.13$. $\frac{0.13}{0.48} \approx 0.2708$
- both features given the class, $y = 0$: the four rows with $y = 0$ add to 0.50. divided by it, for $(x_1, x_2)$ = (0, 0), (0, 1), (1, 0), (1, 1): .30, .10, .20, .40. adds to 1
- given $y = 1$, also sum 0.50: .50, .16, .04, .30

## Figures, in order
- `lift`: the fever column taken out and stretched to 1
- `alike`: conditional rows all alike, or not
- `range`: two rows kept, the filled cells a share of them
- `cut`: a slice of a joint density, then divided by its area

## Symbols
- $f(x \mid y)$: "f of x given y", conditional pmf or density of $X$ when $Y = y$. also $f_{X \mid Y}(x \mid y)$
- $f(y \mid x)$: "f of y given x"
- $\mid$: "given". what stands after it is known
- $f(x, y)$: "f of x and y", joint
- $g(x)$: "g of x", marginal of $X$. also $f_X(x)$
- $h(y)$: "h of y", marginal of $Y$. also $f_Y(y)$
- $\in$: "is in"

## To remember
- conditional = joint over the marginal of the variable after the bar
- on a table: keep the row or column, divide by its sum. result adds to 1
- a range: add the cells first, divide once
- probability of the condition 0: undefined, not 0. a single value of a continuous variable is fine where $h(y) > 0$
- independent: every conditional equals the marginal. one match proves nothing

## Test yourself
1. $y$ along the top. $P(X = 1 \mid Y = 2)$ and $P(Y = 1 \mid X = 1)$

| $x$ | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| 0 | .11 | .09 | .01 | .07 |
| 1 | .09 | .11 | .06 | .01 |
| 2 | .01 | .06 | .11 | .04 |
| 3 | .07 | .01 | .04 | .11 |

   -> column $y = 2$ adds to .22: $\frac{.06}{.22} \approx 0.2727$. row $x = 1$ adds to .27: $\frac{.11}{.27} \approx 0.4074$
2. $x$ along the top. $P(Y = 2 \mid X < 2)$

| $y$ | 1 | 2 |
| --- | --- | --- |
| 1 | .15 | .15 |
| 2 | .20 | .20 |
| 3 | .05 | .10 |
| 4 | .05 | .10 |

   -> $X < 2$ means $X = 1$, column sum .45. $\frac{.20}{.45} = \frac49 \approx 0.444$
3. the table with $x = 2, 4$ and $y = 1, 3, 5$ above: $P(Y = 3 \mid X = 4)$. which number could have been read off without dividing, and why? -> $\frac{.30}{.60} = 0.5$. the marginal $P(Y = 3) = 0.5$, because the two are independent
4. $X$ and $Y$ independent. $X$ = -1, 0, 1, 2 with .25, .15, .35, .25. $Y$ = 0, 1, 2, 3 with .1, .2, .3, .4. $P(X < 1 \mid Y < 2)$, both ways -> joint $0.4 \times 0.3 = 0.12$, $\frac{0.12}{0.30} = 0.4$. short way: $P(X < 1) = 0.25 + 0.15 = 0.4$
5. $f(x, y) = \frac{x + y}{3}$ on $0 < x < 2$, $0 < y < 1$, 0 elsewhere. $f(y \mid x)$, then $P(Y > 0.5 \mid X = 1)$ -> $g(x) = \frac{2x + 1}{6}$ on $(0, 2)$. $f(y \mid x) = \frac{2(x + y)}{2x + 1}$ for $0 < y < 1$. at $x = 1$: $\frac{2(1 + y)}{3}$, integral from 0.5 to 1: $\frac23(0.5 + 0.375) = \frac{7}{12} \approx 0.583$
6. find the error: "$Y$ is never above 5, so $P(X = 1 \mid Y > 5) = 0$" -> the condition has probability 0, so the conditional is undefined. the joint $P(X = 1, Y > 5)$ is 0
7. which fits, joint, marginal or conditional: (a) share of all patients who have both flu and a fever (b) share of fever patients who have flu (c) share of patients with a fever -> (a) joint. (b) conditional. (c) marginal
8. from memory: draw the flu table, mark what is kept for $P(\text{fever} \mid \text{no flu})$, and find it -> the "no flu" row, .10 and .50, sum .60. $\frac{.10}{.60} = \frac16 \approx 0.167$
