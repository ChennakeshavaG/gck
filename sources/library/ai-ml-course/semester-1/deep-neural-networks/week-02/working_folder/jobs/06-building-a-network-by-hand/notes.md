# Facts for "Building a small network by hand"

Fragments on purpose: facts only, no wording to reuse. All numbers exact, recomputed by script.

## Links (full addresses, use each once or more)
Earlier posts:
- the perceptron, the step, bias as a cut-off, AND by hand, decision boundary, a line from its equation: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/
- OR, NAND, NOR, NOT, one condition per row, outputs and inputs of $-1$ and $1$ (bipolar), learning the weights: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/
- XOR, why no line works, linearly separable, XNOR: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/
- XOR with one hidden layer, OR and AND as hidden neurons, hidden space: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/
- depth = layers that compute: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/

Later posts, to be named as coming later:
- width, depth and width in practice: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/
- finding the weights by training, backpropagation: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/

## What problem this solves
- known (link, XOR): some truth tables cannot be split by one line, so no single neuron computes them
- known (link, hidden layers): two hidden neurons and an output neuron compute XOR. the weights there were given, not found
- open question: a different table, a logical rule, a shape on a map. how to find weights, without guessing and without training?
- method: small parts with a known job (AND, OR), joined in layers. like building a circuit from gates, or a boolean expression from `&&`, `||` and `!`
- every neuron here = a step neuron: $z$ = weighted sum plus bias, gives 1 (**fires**) when $z \ge 0$, else 0. $z = 0$ exactly gives 1 (link, perceptron)

## One neuron as a gate. Figure `cuts`
- everyday case: a car buzzer. sounds when the engine is on and the seat belt is not fastened
- $x_1 = 1$: engine on. $x_2 = 1$: belt fastened. rule: $x_1$ AND NOT $x_2$

Method, four steps:
1. weights from the rule: 1 for an input used as it is, $-1$ for an input with a NOT, 0 for an input the rule does not mention
2. for every row: the sum without the bias
3. rows that must give 1 have the larger sums. place a cut halfway across the gap between the two groups
4. bias = minus the cut. then $z \ge 0$ exactly when the sum reaches the cut

- buzzer: weights 1 and $-1$

| $x_1$, $x_2$ | sum | wanted | $z$, $b = -0.5$ |
| --- | --- | --- | --- |
| 0, 0 | 0 | 0 | $-0.5$ |
| 0, 1 | $-1$ | 0 | $-1.5$ |
| 1, 0 | 1 | 1 | $0.5$ |
| 1, 1 | 0 | 0 | $-0.5$ |

- largest sum that must give 0: 0. smallest that must give 1: 1. halfway: 0.5. $b = -0.5$
- why halfway: no row lands on $z = 0$, so the case $z = 0$ never has to be decided. other cuts work: any cut above 0 and up to 1 for the buzzer
- if the two groups overlap with these weights: other weights are needed, or one neuron is not enough
- `cuts`: three number lines of the sums. square = row that must give 0, triangle = row that must give 1. vertical line = the cut, tinted side gives 1. top: buzzer. middle: AND, inputs 0 and 1. bottom: AND, inputs $-1$ and 1 (used in the next part)

### The bias for any AND, any OR (inputs 0 and 1)
- AND of several inputs, some with a NOT. $p$ = number of inputs **without** a NOT
  - largest sum = $p$, on the one pattern that fits: every plain input 1 gives $+1$, every negated input 0 gives 0
  - any other pattern: sum at most $p - 1$ (one plain input missing, or one $-1$ added)
  - cut $p - 0.5$, so $b = -(p - 0.5) = 0.5 - p$
- OR of several inputs, some with a NOT. $q$ = number of inputs **with** a NOT
  - smallest sum = $-q$, on the one pattern that must give 0: plain inputs 0, negated inputs 1
  - any other pattern: at least $-q + 1$
  - cut $-q + 0.5$, so $b = q - 0.5$
- true for any number of inputs, inputs the rule does not mention have weight 0

| Rule | weights | count | $b$ |
| --- | --- | --- | --- |
| $x_1$ AND $x_2$ | $1, 1$ | $p = 2$ | $-1.5$ |
| $x_1$ AND NOT $x_2$ | $1, -1$ | $p = 1$ | $-0.5$ |
| $x_1$ AND $x_2$ AND $x_3$ | $1, 1, 1$ | $p = 3$ | $-2.5$ |
| $x_1$ OR $x_2$ | $1, 1$ | $q = 0$ | $-0.5$ |
| $x_1$ OR NOT $x_2$ | $1, -1$ | $q = 1$ | $0.5$ |
| NOT $x_1$ | $-1$ | $p = 0$ | $0.5$ |

- AND and OR of two inputs: the same numbers as in the earlier posts (links)
- NOT $x_1$: $z = 0.5, -0.5$. an earlier post had $b = 0$, also right: $z = 0$ gives 1 (link)
- NAND = NOT of AND, NOR = NOT of OR: every weight and the bias times $-1$. NAND $-1, -1, b = 1.5$. NOR $-1, -1, b = 0.5$. safe because no row has $z = 0$ (link, how a perceptron learns)
- same result from the rules: NOR = NOT $x_1$ AND NOT $x_2$, $p = 0$, $b = 0.5$. NAND = NOT $x_1$ OR NOT $x_2$, $q = 2$, $b = 1.5$
- "at least $k$ of the inputs are 1": all weights 1, cut $k - 0.5$, $b = 0.5 - k$. AND is $k$ = all, OR is $k = 1$

## When the inputs are $-1$ and $1$
- bipolar inputs: $-1$ stands for 0 (link). neuron's own output may be 0 or 1, or $-1$ or 1. the cut is the same
- weights from the rule: same as before. sums differ, so the bias has to be found again
- AND, weights 1, 1: sums $-2, 0, 0, 2$. gap from 0 to 2, halfway 1, $b = -1$. $z = -3, -1, -1, 1$
- OR, weights 1, 1: same sums, gap from $-2$ to 0, halfway $-1$, $b = 1$. $z = -1, 1, 1, 3$

| Gate | weights | $b$, inputs 0 and 1 | $b$, inputs $-1$ and 1 |
| --- | --- | --- | --- |
| AND | $1, 1$ | $-1.5$ | $-1$ |
| OR | $1, 1$ | $-0.5$ | $1$ |
| NAND | $-1, -1$ | $1.5$ | $1$ |
| NOR | $-1, -1$ | $0.5$ | $-1$ |
| NOT | $-1$ | $0.5$ | $0$ |

- $m$ inputs named in the rule. AND: fitting pattern gives sum $m$, any other at most $m - 2$, so $b = -(m - 1) = 1 - m$. OR: $b = m - 1$. NOTs change only the signs of the weights, not the bias. why: a negated input that fits gives $(-1) \times (-1) = 1$, as much as a plain one that fits
- buzzer with inputs $-1$ and 1: weights $1, -1$, $m = 2$, $b = -1$
- trap: OR bias $-0.5$ on inputs $-1$ and 1: rows with one $-1$ and one 1 have $z = -0.5$, give 0. neuron computes AND
- network of $-1$ and 1 all the way: hidden outputs are $-1$ or 1 too, so the output neuron also needs the right-hand column
- rest of the post: inputs and outputs 0 and 1

## Any truth table, one hidden layer. Figure `rownet`
- idea: a neuron can recognise one row. one such neuron for each row whose output is 1. output: did any of them fire? = OR
- steps:
  1. mark the rows whose output is 1
  2. each marked row: one hidden neuron, an AND over all inputs. weight 1 where the row has 1, $-1$ where it has 0. $b = 0.5 - p$, $p$ = number of 1s in the row
  3. output neuron: OR of the hidden neurons. weights 1, $b = -0.5$
- works for every truth table with at least one 1 in the output. each hidden neuron fires on its own row only, so at most one fires at a time

Example, three inputs:

| $x_1$, $x_2$, $x_3$ | $y$ |
| --- | --- |
| 0, 0, 0 | 0 |
| 0, 0, 1 | 1 |
| 0, 1, 0 | 0 |
| 0, 1, 1 | 0 |
| 1, 0, 0 | 1 |
| 1, 0, 1 | 0 |
| 1, 1, 0 | 1 |
| 1, 1, 1 | 0 |

- is a hidden layer needed? yes. rows (0, 0, 1) and (1, 0, 0) must give 1, they add up to (1, 0, 1). rows (0, 0, 0) and (1, 0, 1) must give 0, they add up to (1, 0, 1) too. for one neuron: first pair's two $z$ values add to at least 0, second pair's to less than 0. but equal input totals give equal $z$ totals. contradiction, so no single neuron. same argument as for XOR (link)
- three rows with 1, three hidden neurons:

| Neuron | row | weights | $p$ | $b$ |
| --- | --- | --- | --- | --- |
| $h_1$ | 0, 0, 1 | $-1, -1, 1$ | 1 | $-0.5$ |
| $h_2$ | 1, 0, 0 | $1, -1, -1$ | 1 | $-0.5$ |
| $h_3$ | 1, 1, 0 | $1, 1, -1$ | 2 | $-1.5$ |

- output: $\hat{y} = \text{step}(h_1 + h_2 + h_3 - 0.5)$
- `rownet`: three inputs, three hidden neurons (highlighted), one output. solid wire = weight 1, dashed = $-1$. below: which row each hidden neuron fires on, its bias
- question to the reader first: work out $h_1$, $h_2$, $h_3$ for the row (1, 0, 1). -> $z = -0.5, -0.5, -1.5$. none fires, output sum $-0.5$, answer 0

Check of every row:

| Row | $z$ of $h_1$, $h_2$, $h_3$ | $h_1, h_2, h_3$ | $\hat{y}$ |
| --- | --- | --- | --- |
| 0, 0, 0 | $-0.5, -0.5, -1.5$ | 0, 0, 0 | 0 |
| 0, 0, 1 | $0.5, -1.5, -2.5$ | 1, 0, 0 | 1 |
| 0, 1, 0 | $-1.5, -1.5, -0.5$ | 0, 0, 0 | 0 |
| 0, 1, 1 | $-0.5, -2.5, -1.5$ | 0, 0, 0 | 0 |
| 1, 0, 0 | $-1.5, 0.5, -0.5$ | 0, 1, 0 | 1 |
| 1, 0, 1 | $-0.5, -0.5, -1.5$ | 0, 0, 0 | 0 |
| 1, 1, 0 | $-2.5, -0.5, 0.5$ | 0, 0, 1 | 1 |
| 1, 1, 1 | $-1.5, -1.5, -0.5$ | 0, 0, 0 | 0 |

- output sum: $-0.5$ when none fires, $0.5$ when one fires
- **depth** 2: hidden layer and output layer, inputs not counted (link). **width** 3: neurons in the hidden layer, in general in the widest hidden layer (link, later). 4 neurons in all
- as a formula, a bar for NOT: $y = \bar{x}_1\bar{x}_2x_3 + x_1\bar{x}_2\bar{x}_3 + x_1x_2\bar{x}_3$. product = AND, plus = OR. called a **sum of products**. one hidden neuron per product
- $d$ inputs: $2^d$ rows, so up to $2^d$ hidden neurons. grows fast

## Fewer neurons for the same table

### Rows that combine
- two rows with output 1 that differ in one input only: that input does not matter there. one neuron covers both, weight 0 on that input
- (1, 0, 0) and (1, 1, 0) differ in $x_2$ only. together: $x_1$ AND NOT $x_3$. weights $1, 0, -1$, $p = 1$, $b = -0.5$
- (0, 0, 1) differs from each of the others in at least two inputs, stays alone: weights $-1, -1, 1$, $b = -0.5$
- output: OR of two. 3 neurons in place of 4. depth 2, width 2. all eight rows checked, right
- groups of 4, 8 rows combine the same way, two or three inputs dropping out

### Few rows with 0
- table mostly 1s: one hidden neuron per row with output 0, which gives 0 on that row only and 1 elsewhere. output: AND
- hidden neuron = an OR. weight 1 where the row has 0, $-1$ where it has 1. $q$ = number of 1s in the row, $b = q - 0.5$
- example: three inputs, output 0 only for (0, 1, 0) and (1, 0, 1). $h_1$: $1, -1, 1$, $b = 0.5$. $h_2$: $-1, 1, -1$, $b = 1.5$. output: $1, 1$, $b = -1.5$. 3 neurons in place of 7 (six rows with 1, plus the output)

### One neuron that counts
- before building: can one neuron do it?
- majority of three: 1 when at least two inputs are 1. rows with 1: four. row by row: 4 hidden neurons and the output, 5. after combining: three ANDs of two inputs and an OR, 4. counting: one neuron, weights $1, 1, 1$, $b = -1.5$. sums 0, 1, 2, 3 give $z = -1.5, -0.5, 0.5, 1.5$
- works because the output depends only on how many inputs are 1, and switches once as that count grows

## A logical expression, layer by layer
- work from the innermost brackets outwards. each bracket = one neuron. a bracket's neuron sits one layer after the last thing it reads
- a NOT needs no neuron of its own: it becomes a minus sign on the weight that reads the value

Example: $y$ = ($x_1$ OR $x_2$) AND NOT ($x_2$ AND $x_3$)
- first layer: $h_1$ = $x_1$ OR $x_2$: weights $1, 1, 0$, $b = -0.5$. $h_2$ = $x_2$ AND $x_3$: weights $0, 1, 1$, $b = -1.5$
- output: $h_1$ AND NOT $h_2$: weights $1, -1$, $p = 1$, $b = -0.5$. the buzzer rule again, and the output neuron of the XOR network (link, hidden layers)

| Row | $h_1$ | $h_2$ | output $z$ | $\hat{y}$ |
| --- | --- | --- | --- | --- |
| 0, 0, 0 | 0 | 0 | $-0.5$ | 0 |
| 0, 0, 1 | 0 | 0 | $-0.5$ | 0 |
| 0, 1, 0 | 1 | 0 | $0.5$ | 1 |
| 0, 1, 1 | 1 | 1 | $-0.5$ | 0 |
| 1, 0, 0 | 1 | 0 | $0.5$ | 1 |
| 1, 0, 1 | 1 | 0 | $0.5$ | 1 |
| 1, 1, 0 | 1 | 0 | $0.5$ | 1 |
| 1, 1, 1 | 1 | 1 | $-0.5$ | 0 |

- 3 neurons, depth 2. row by row it would take 4 hidden neurons and the output

Three levels: $y$ = (($x_1$ AND $x_2$) OR $x_3$) AND NOT $x_4$
- layer 1: $h_1$ = $x_1$ AND $x_2$: $1, 1$, $b = -1.5$
- layer 2: $k$ = $h_1$ OR $x_3$: $1, 1$, $b = -0.5$
- layer 3: $\hat{y}$ = $k$ AND NOT $x_4$: $1, -1$, $b = -0.5$
- $x_3$ is read in layer 2, $x_4$ in layer 3. if wires may skip layers: 3 neurons, done
- if each layer may read only the layer before (the usual fully connected network): the input has to be carried. a pass-on neuron: weight 1, $b = -0.5$, gives 1 for 1 and 0 for 0. needs one for $x_3$ in layer 1, one for $x_4$ in layer 1 and one in layer 2. 6 neurons
- other way: multiply out the brackets. ($x_1$ AND $x_2$ AND NOT $x_4$) OR ($x_3$ AND NOT $x_4$). $h_1$: $1, 1, 0, -1$, $b = -1.5$. $h_2$: $0, 0, 1, -1$, $b = -0.5$. output OR. 3 neurons, depth 2, no wire skips
- deeper: this rule even fits one neuron, weights $1, 1, 2, -3$, $b = -1.5$. brackets in a rule do not prove that layers are needed

## A region of the plane. Figure `edges`
- inputs now any numbers, not only 0 and 1. a point $(x_1, x_2)$ on a map
- everyday case: a shop delivers inside a triangle on the map. network should say 1 for an address inside, 0 outside
- one step neuron = one straight line, 1 on one side, 0 on the other (link, perceptron). so one hidden neuron per edge
- steps:
  1. each edge: equation of its line, everything moved to one side, $w_1 x_1 + w_2 x_2 + b = 0$
  2. which side gives 1: put in one point known to be inside. $z > 0$: keep. $z < 0$: multiply all three numbers by $-1$
  3. output: AND of the edges. $m$ edges, weights 1, $b = 0.5 - m$
- step 2 only works with a point that is not on the line

Triangle with corners (1, 1), (5, 1), (3, 5). inside point (3, 2):
- edge 1, from (1, 1) to (5, 1): $x_2 = 1$. try $x_2 - 1$: at (3, 2) gives 1, keep
- edge 2, from (1, 1) to (3, 5): slope $(5 - 1)/(3 - 1) = 2$, line $x_2 = 2x_1 - 1$. try $x_2 - 2x_1 + 1$: at (3, 2) gives $-3$, wrong side. signs turned: $2x_1 - x_2 - 1$
- edge 3, from (5, 1) to (3, 5): slope $(5 - 1)/(3 - 5) = -2$, line $x_2 = -2x_1 + 11$. try $x_2 + 2x_1 - 11$: gives $-3$, wrong side. turned: $-2x_1 - x_2 + 11$

$$
\begin{aligned}
h_1 &= \text{step}(x_2 - 1) \\
h_2 &= \text{step}(2x_1 - x_2 - 1) \\
h_3 &= \text{step}(-2x_1 - x_2 + 11) \\
\hat{y} &= \text{step}(h_1 + h_2 + h_3 - 2.5)
\end{aligned}
$$

| Point | $z_1, z_2, z_3$ | $\hat{y}$ |
| --- | --- | --- |
| (3, 2), inside | $1, 3, 3$ | 1 |
| (3, 0.4), below | $-0.6, 4.6, 4.6$ | 0 |
| (1, 3), left | $2, -2, 6$ | 0 |
| (5, 3), right | $2, 6, -2$ | 0 |
| (3, 1), on edge 1 | $0, 4, 4$ | 1 |

- $z_1$, $z_2$, $z_3$: the sums of the three hidden neurons
- `edges`: the three lines, shaded where all three neurons fire. triangle mark = inside point, squares = one point past each edge
- each outside point fails exactly one edge: so each edge is tested alone
- points on the edge count as inside, because $z = 0$ gives 1. edge to be left out: build the opposite side (all three numbers times $-1$, which includes the edge) and give it weight $-1$ in the output: with $-1$ on one of three edges, $p = 2$, output bias $-1.5$
- 4 neurons, depth 2, width 3
- outside of the triangle wanted (1 outside): output NAND in place of AND, weights $-1, -1, -1$, $b = 2.5$
- **convex region**: the straight segment between any two of its points stays inside it. triangle, rectangle, any shape without a dent. AND of edges always gives a convex region. a convex region with straight edges = the AND of its edges

### A region with a dent: union. Figure `union`
- L shape, corners (1, 1), (6, 1), (6, 3), (3, 3), (3, 5), (1, 5). not convex: (6, 3) and (3, 5) are in it, the point halfway, (4.5, 4), is not
- AND of all six edges: only the square from 1 to 3 both ways. wrong
- cut into convex pieces, overlap allowed. A: $x_1$ from 1 to 6, $x_2$ from 1 to 3. B: $x_1$ from 1 to 3, $x_2$ from 1 to 5. L = A OR B
- first hidden layer, one neuron per edge. two edges shared, 6 neurons in place of 8

| Neuron | condition | $w_1, w_2, b$ | used by |
| --- | --- | --- | --- |
| $h_1$ | $x_1 \ge 1$ | $1, 0, -1$ | A, B |
| $h_2$ | $x_2 \ge 1$ | $0, 1, -1$ | A, B |
| $h_3$ | $x_1 \le 6$ | $-1, 0, 6$ | A |
| $h_4$ | $x_2 \le 3$ | $0, -1, 3$ | A |
| $h_5$ | $x_1 \le 3$ | $-1, 0, 3$ | B |
| $h_6$ | $x_2 \le 5$ | $0, -1, 5$ | B |

- second hidden layer, one AND per piece: $A = \text{step}(h_1 + h_2 + h_3 + h_4 - 3.5)$, $B = \text{step}(h_1 + h_2 + h_5 + h_6 - 3.5)$. weight 0 on the edges not used
- output, OR: $\hat{y} = \text{step}(A + B - 0.5)$
- 9 neurons, depth 3, width 6

| Point | $h_1$ to $h_6$ | $A$, $B$ | $\hat{y}$ |
| --- | --- | --- | --- |
| (5, 2) | 1, 1, 1, 1, 0, 1 | 1, 0 | 1 |
| (2, 4) | 1, 1, 1, 0, 1, 1 | 0, 1 | 1 |
| (2, 2) | 1, 1, 1, 1, 1, 1 | 1, 1 | 1 |
| (4, 4), in the dent | 1, 1, 1, 0, 0, 1 | 0, 0 | 0 |

- `union`: the L outlined, A only, B only, and both shaded. dashed lines continue the six edges. square in the dent gives 0
- same three layers for any region made of convex pieces with straight edges, separate pieces too: edges, AND, OR

## XOR of many inputs. Figure `xortree`
- everyday case: a hall light with several switches. all down: off. flipping any one switch changes the light. so on when an **odd** number of switches is up
- XOR of $n$ inputs: 1 when the number of 1s is odd. for two inputs: the XOR known already (link). also called odd **parity**

### One hidden layer
- half of the $2^n$ rows have an odd number of 1s: $2^{n-1}$ rows. one hidden neuron each, and an OR
- $2^{n-1}$ hidden neurons, $2^{n-1} + 1$ in all, depth 2
- why half: fix all inputs but the last. exactly one value of the last makes the count odd
- no rows combine: two rows that differ in one input have one odd and one even count, never both output 1
- $n = 3$: rows (0, 0, 1), (0, 1, 0), (1, 0, 0), (1, 1, 1). hidden weights $-1, -1, 1$; $-1, 1, -1$; $1, -1, -1$; $1, 1, 1$. biases $-0.5, -0.5, -0.5, -2.5$. output $1, 1, 1, 1$, $b = -0.5$. 5 neurons

### Two-input XORs joined together
- XOR of all = XOR of two at a time, in any order: the light only cares about odd or even
- one two-input XOR block: 3 neurons, 2 layers: OR, AND, output (link, hidden layers)
- each block turns two values into one. from $n$ values to one: $n - 1$ blocks, $3(n - 1)$ neurons
- layers depend on how the blocks are joined
  - in pairs, like a knockout tournament: number of values about halves each round. $\lceil \log_2 n \rceil$ rounds, $2\lceil \log_2 n \rceil$ layers. $\lceil \; \rceil$ = round up to a whole number
  - one after another: $n - 1$ blocks in a row, $2(n - 1)$ layers
- `xortree`: four inputs, both ways. 3 blocks each time. in pairs 4 layers, one after another 6
- check $x = (1, 0, 1, 1)$, in pairs: 1 XOR 0 = 1. 1 XOR 1 = 0. 1 XOR 0 = 1. three 1s, odd, right
- count allows an input to wait and be read in a later layer (one after another: always for $n \ge 3$. in pairs: when $n$ is not 2, 4, 8, 16 and so on). without such wires: pass-on neurons are added

| $n$ | one hidden layer | in blocks | layers, in pairs |
| --- | --- | --- | --- |
| 2 | 3 | 3 | 2 |
| 3 | 5 | 6 | 4 |
| 4 | 9 | 9 | 4 |
| 5 | 17 | 12 | 6 |
| 8 | 129 | 21 | 6 |
| 10 | 513 | 27 | 8 |

- all counts include the output neuron
- equal at 4. from 5 on, blocks need fewer. one doubles with each input, the other grows by 3. depth in place of width
- XNOR of $n$ inputs here = the opposite, 1 when the number of 1s is even. same counts: also $2^{n-1}$ rows. in blocks: turn the signs of the last output neuron, $-1, 1$, $b = 0.5$

### Deeper: smaller networks exist
- the counts belong to these two constructions, not to XOR itself. so state the construction with the count
- blocks merged: OR and AND of a block give $h_1$, $h_2$, and $h_1 - h_2$ is already 0 or 1, equal to the block's answer. so the next block can read $h_1$ with weight 1 and $h_2$ with weight $-1$ directly. only the last block keeps its output neuron. $2(n - 1) + 1$ neurons, in pairs $\lceil \log_2 n \rceil + 1$ layers. $n = 3$: 5 in place of 6. $n = 4$: 7 in place of 9
- counting: one hidden layer of $n$ neurons, all input weights 1, neuron $j$ fires when at least $j$ inputs are 1, $b = 0.5 - j$. output weights $1, -1, 1, -1, \dots$, $b = -0.5$. $n + 1$ neurons in all. $n = 4$: 5. for $n = 2$ this is the known XOR network (link)
- why counting works: with $c$ ones, the first $c$ neurons fire. $1 - 1 + 1 - \dots$ over $c$ terms is 1 for odd $c$, 0 for even

## Checking the finished network
- truth table: every row, not only the rows with 1. columns: hidden sums, hidden outputs, output sum, $\hat{y}$, wanted
- each hidden neuron on its own first: does it fire on its rows only?
- region: one inside point, one point just past each edge, one point in each dent, one on an edge
- count: neurons in every layer, output included. depth. width
- by program:

```python
import numpy as np
from itertools import product

def step(z):
    return (z >= 0).astype(int)

X = np.array(list(product([0, 1], repeat=3)))
W = np.array([[-1, -1, 1], [1, -1, -1], [1, 1, -1]])
b = np.array([-0.5, -0.5, -1.5])

H = step(X @ W.T + b)
y_hat = step(H @ np.ones(3) - 0.5)
for x, h, y in zip(X, H, y_hat):
    print(x, h, y)
```

- `X`: all eight rows. `W`: one row of weights per hidden neuron. `H`: hidden outputs, one row per input row. output, run and checked:

```text
[0 0 0] [0 0 0] 0
[0 0 1] [1 0 0] 1
[0 1 0] [0 0 0] 0
[0 1 1] [0 0 0] 0
[1 0 0] [0 1 0] 1
[1 0 1] [0 0 0] 0
[1 1 0] [0 0 1] 1
[1 1 1] [0 0 0] 0
```

### Common mistakes
- $p$ counted wrong: it is the number of 1s in the row, not the number of inputs. row (1, 1, 0) with $b = -2.5$: never fires. with $b = -0.5$: fires on four rows, (0, 1, 0), (1, 0, 0), (1, 1, 0), (1, 1, 1)
- cut and bias mixed up: cut 1.5 means $b = -1.5$
- biases for 0 and 1 used with inputs $-1$ and 1
- edge on the wrong side: put the inside point into every edge
- one AND over a shape with a dent
- AND at the output of a truth-table network: row neurons never fire together, so with two or more of them it always gives 0. output must be OR
- no step on the hidden neurons: layers collapse into one (link, XOR)
- output neuron left out of the count, or a count given without its construction
- a row on $z = 0$ exactly: gives 1 here. under a rule "1 when $z > 0$" it would give 0. a halfway cut avoids the question

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $z$ | "z": a neuron's weighted sum, bias included |
| $b$ | "b": the bias, minus the cut |
| $p$ | "p": in an AND, how many inputs have no NOT. for a row: how many 1s |
| $q$ | "q": in an OR, how many inputs have a NOT |
| $m$ | "m": how many inputs a neuron's rule names, or how many edges a region has |
| $d$ | "d": number of inputs of the network |
| $n$ | "n": number of inputs of an XOR |
| $h_1, h_2$ | "h one", "h two": outputs of hidden neurons |
| $\bar{x}_1$ | "x one bar": NOT $x_1$ |
| $\hat{y}$ | "y hat": the network's answer |
| $\lceil \log_2 n \rceil$ | "log base two of n, rounded up": how many rounds of pairing bring $n$ values down to one |

## To remember
- one neuron: weights 1, $-1$ or 0 from the rule, list the sums, cut halfway, bias = minus the cut
- inputs 0 and 1: AND $b = 0.5 - p$, OR $b = q - 0.5$. inputs $-1$ and 1: AND $b = 1 - m$, OR $b = m - 1$
- any truth table: one hidden neuron per row with output 1, then an OR. combine rows that differ in one input
- expression: innermost brackets first, NOT = a minus sign
- region: one neuron per edge, AND for a convex piece, OR over the pieces
- XOR of $n$ inputs: $2^{n-1} + 1$ neurons with one hidden layer, one per row. $3(n - 1)$ in two-input blocks, $2\lceil \log_2 n \rceil$ layers in pairs
- check every row, or a point past every edge

## Test yourself
1. one neuron for $x_1$ OR NOT $x_2$ OR $x_3$. inputs 0 and 1, then $-1$ and 1. which row gives 0? -> weights $1, -1, 1$. $q = 1$, $b = 0.5$. only (0, 1, 0) gives 0, $z = -0.5$. bipolar: $m = 3$, $b = 2$. $(-1, 1, -1)$: sum $-3$, $z = -1$, gives 0. every other row at least $-1 + 2 = 1$
2. four inputs, output 1 only for (0, 0, 1, 1), (0, 1, 1, 1), (1, 0, 0, 0), (1, 1, 0, 0). network row by row: weights, biases, depth, width. then a smaller one -> hidden: $-1, -1, 1, 1$, $b = -1.5$. $-1, 1, 1, 1$, $b = -2.5$. $1, -1, -1, -1$, $b = -0.5$. $1, 1, -1, -1$, $b = -1.5$. output $1, 1, 1, 1$, $b = -0.5$. depth 2, width 4, 5 neurons. first two differ in $x_2$ only: $-1, 0, 1, 1$, $b = -1.5$. last two also in $x_2$ only: $1, 0, -1, -1$, $b = -0.5$. output OR. 3 neurons, width 2
3. region with $x_1$ from 2 to 6, $x_2 \ge 1$, $x_1 + x_2 \le 9$. weights, biases. test (3, 3), (5, 5), (6, 3) -> $z_1 = x_1 - 2$, $z_2 = -x_1 + 6$, $z_3 = x_2 - 1$, $z_4 = -x_1 - x_2 + 9$. output $1, 1, 1, 1$, $b = -3.5$. (3, 3): $1, 3, 2, 3$, answer 1. (5, 5): $3, 1, 4, -1$, answer 0. (6, 3): $4, 0, 2, 0$, a corner, answer 1. 5 neurons
4. XOR of 7 inputs. neurons with one hidden layer, one per row. neurons and layers in blocks, in pairs. neurons with the counting construction -> $2^6 + 1 = 65$. $3 \times 6 = 18$ neurons, $2 \times 3 = 6$ layers. 8
5. which needs a hidden layer: (a) at least three of five inputs are 1. (b) exactly one of two inputs is 1. (c) $x_1$ AND NOT $x_2$ AND NOT $x_3$. (d) a point inside a circle, from $x_1$ and $x_2$ -> (a) no: weights all 1, $b = -2.5$. (b) yes: XOR. (c) no: $1, -1, -1$, $b = -0.5$. (d) yes: one neuron draws one straight line. with step neurons, straight edges only come close to a circle, more edges closer
6. from memory: the XOR network of the last post, then the same as OR, AND, "first AND NOT second". trace (1, 1) -> $h_1$: $1, 1$, $b = -0.5$. $h_2$: $1, 1$, $b = -1.5$. output $1, -1$, $b = -0.5$. (1, 1): $h = (1, 1)$, $z = 1 - 1 - 0.5 = -0.5$, answer 0
