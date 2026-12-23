# Facts for "Softmax: turning K scores into probabilities"

Fragments on purpose: facts only, no wording to reuse. All numbers recomputed by script.

## Links (full addresses, use each once or more)
Earlier posts:
- the multi-class model: one output neuron per class, logits, $W$ with one column per class, one-hot labels, design matrix with a ones column: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/
- the sigmoid, its S curve, its slope, logistic regression as one neuron: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/
- the two conditions for a valid probability function: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/
- picking the class with the highest probability, argmax: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/
- underflow, adding logs in place of multiplying tiny probabilities: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/04-naive-bayes-for-text/

Later posts of this week, to be named as coming later:
- categorical cross-entropy, the loss that uses these probabilities: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/
- one mini-batch step by hand, with the batch of two rows used here, and the gradient $\hat{y} - y$: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/
- the TensorFlow code for the Iris model: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/07-the-module-side-by-side-and-in-code/

## What problem this solves
- multi-class model (link): each example gets $K$ scores, one per class. logits $z_1, \dots, z_K$. $z_k = w_k^T x$ = weighted sum in class $k$'s own output neuron
- logit: any real number, negative or above 1. so not yet a probability
- wanted: one probability per class. two conditions (link): every value at least 0, all $K$ values add to 1
- **softmax**: the function that turns $K$ logits into $K$ numbers with both properties
- = activation function of the output layer. takes the place the sigmoid had for two classes (link)

## What softmax does. Figure `steps`
- three steps, then a decision:
  1. raise $e$ to the power of each logit. every result positive
  2. add the results. one sum, the same for every class
  3. divide each result by the sum. the $K$ numbers now add to 1
  4. pick the class with the largest probability
- `steps`: three panels of bars, one bar per class. logits 2.0, 1.0, 0.1. then $e^z$: 7.389, 2.718, 1.105, sum 11.212. then probabilities 0.659, 0.242, 0.099, sum 1. last line: pick class 1
- panels 2 and 3: bars of the same lengths. dividing by one sum changes the scale to 0 to 1, keeps the shape
- step 1 changes the shape: logit 2.0 is twice the logit 1.0, but $e^{2.0}$ is about 2.7 times $e^{1.0}$
- step 3 only rescales: class largest after step 1 still largest

## The formula
- logits as a vector $z = [z_1, \dots, z_K]^T$. one output per class:

$$
\hat{y}_k = \text{softmax}(z)_k = \frac{e^{z_k}}{\sum_{j=1}^{K} e^{z_j}}
$$

- for $k = 1, 2, \dots, K$
- $z_k$: logit of class $k$. $e^{z_k}$: step 1 for that class
- denominator: sum over every class, $j = 1$ to $K$. letter $j$ there, so it is not mixed up with the one class $k$ on top
- $\hat{y}_k$: predicted probability of class $k$, $P(y = k \mid x)$ = probability that the label is $k$, given the input $x$
- all $K$ together: vector $\hat{y} = [\hat{y}_1, \dots, \hat{y}_K]^T$, a probability distribution over the classes
- three classes: three fractions, same denominator. $S$ = that sum:

$$
S = e^{z_1} + e^{z_2} + e^{z_3}
$$

$$
\hat{y}_1 = \frac{e^{z_1}}{S}, \quad \hat{y}_2 = \frac{e^{z_2}}{S}, \quad \hat{y}_3 = \frac{e^{z_3}}{S}
$$

- outputs are coupled: each depends on all the logits, through the shared denominator. a sigmoid neuron's output depends on its own $z$ only
- raise one logit, others held fixed: its own probability rises, every other one falls

## Refresher: e to the power z. Figure `exp`
- $e \approx 2.718$, base of the natural logarithm
- `exp`: curve of $e^z$ for $z$ from $-3$ to 2. above 0 everywhere. steeper the further right. marked points: 0.14 at $-2$, 1.11 at 0.1, 2.72 at 1, 7.39 at 2
- three facts used below:
  - positive for every real $z$, negative ones too. $e^{-2} = 1/e^2 \approx 0.14$. $e^0 = 1$
  - always rises: larger $z$, larger $e^z$
  - $e^{a+b} = e^a e^b$. so adding 1 to $z$ multiplies $e^z$ by $e \approx 2.718$. equal steps in $z$, equal multiples in $e^z$

## Why exponentials, and not something simpler
- divide each logit by the sum of the logits: total is 1 when the sum is not 0. but logits of mixed sign give a negative "probability". logits adding to 0: division by zero
- square first: every value 0 or more. but order breaks: logit $-3$ (square 9) beats logit 2 (square 4). and all logits 0 gives 0 over 0
- exponential: positive and rising. so both problems gone, order kept

| Logits | Divided by their sum | Softmax |
| --- | --- | --- |
| $2, 1, -1$ | $1, 0.5, -0.5$: one negative | 0.705, 0.259, 0.035 |
| $1, 0, -1$ | sum 0: no answer | 0.665, 0.245, 0.090 |

- first row of softmax adds to 0.999 as printed: rounding only
- the formula is a definition, like the sigmoid's. not derived. what can be checked: it has the properties a probability needs, and it fits the rest of the model. simple slope; with two classes it is the sigmoid (both below)

## One example, worked
- logits $z = [2.0, 1.0, 0.1]^T$, $K = 3$. same numbers as the step panels
- step 1, make every score positive:

$$
\begin{aligned}
e^{2.0} &\approx 7.389 \\
e^{1.0} &\approx 2.718 \\
e^{0.1} &\approx 1.105
\end{aligned}
$$

- step 2, the shared denominator: $7.389 + 2.718 + 1.105 = 11.212$
- step 3, each one's share of the total:

$$
\begin{aligned}
\hat{y}_1 &= \frac{7.389}{11.212} = 0.659 \\
\hat{y}_2 &= \frac{2.718}{11.212} = 0.242 \\
\hat{y}_3 &= \frac{1.105}{11.212} = 0.099
\end{aligned}
$$

- check: $0.659 + 0.242 + 0.099 = 1.000$
- exponentials rounded to two decimals (7.39, 2.72, 1.11, sum 11.22): same three results to three decimals
- step 4: which class is highest? class 1, $\hat{y}_1 = 0.659$
- **argmax** = the argument that gives the largest value:

$$
\hat{k} = \arg\max_k \hat{y}_k = 1
$$

- $\hat{k}$: predicted class. argmax returns the position (a class), not the value 0.659 (link, Naive Bayes classifier)
- Java: the index a loop ends with when it keeps the index of the best value so far
- softmax keeps the order, so largest logit = largest probability. choosing a class needs the logits only
- the probabilities are needed by the loss (link, next post)

## The six properties

| Property | What it says |
| --- | --- |
| Range | every $\hat{y}_k$ above 0 and below 1 |
| Adds to 1 | the $K$ outputs sum to 1 |
| Keeps order | $z_i > z_j$ gives $\hat{y}_i > \hat{y}_j$ |
| Shift changes nothing | same $c$ added to every logit: same output |
| Differentiable | a slope for every output, in every logit |
| Two classes | with $K = 2$, it is the sigmoid of $z_1 - z_2$ |

- conditions: finite logits, $K \ge 2$, exact arithmetic
- on $z = (2.0, 1.0, 0.1)$: range and sum: 0.659, 0.242, 0.099, adding to 1. order: $2.0 > 1.0 > 0.1$ and $0.659 > 0.242 > 0.099$. shift: $(7.0, 6.0, 5.1)$ gives the same three. slope of $\hat{y}_1$ in $z_1$: 0.225
- why range: each $e^{z_k}$ positive, so $\hat{y}_k$ above 0. the other terms of the denominator positive too, so top smaller than bottom, so below 1
- why the sum is 1: denominator = total of all $K$ tops
- why order: all tops divided by one positive number. order of $\hat{y}_k$ = order of $e^{z_k}$ = order of $z_k$
- first two together = the conditions for a valid probability distribution
- deeper: in a computer the ends can be reached by rounding. double precision, two classes, gap above about 37: larger probability stored as exactly 1.0

## Adding a number, doubling, halving. Figure `shift`
- question before the figure: add 5 to every logit. what happens to the probabilities? and double every logit?
- `shift`: four bars, each of whole length 1, split into the shares of classes 1, 2, 3 (labelled on the first bar)

| Change | Logits | Probabilities |
| --- | --- | --- |
| start | 2.0, 1.0, 0.1 | 0.659, 0.242, 0.099 |
| all $+ 5$ | 7.0, 6.0, 5.1 | 0.659, 0.242, 0.099 |
| all $\times 2$ | 4.0, 2.0, 0.2 | 0.864, 0.117, 0.019 |
| all $/ 2$ | 1.0, 0.5, 0.05 | 0.502, 0.304, 0.194 |

- why adding $c$ changes nothing: by $e^{a+b} = e^a e^b$, factor $e^c$ in every term, top and bottom. cancels:

$$
\begin{aligned}
\frac{e^{z_k + c}}{\sum_j e^{z_j + c}} &= \frac{e^{c}\, e^{z_k}}{e^{c} \sum_j e^{z_j}} \\
&= \frac{e^{z_k}}{\sum_j e^{z_j}}
\end{aligned}
$$

- name: **translation invariance**. all logits moved together along the number line, output stays. $c$ any real number, the same for every logit
- so only the gaps between logits matter. ratio of two probabilities, denominators cancel:

$$
\frac{\hat{y}_i}{\hat{y}_j} = \frac{e^{z_i}}{e^{z_j}} = e^{z_i - z_j}
$$

- gap 1: one probability $e \approx 2.72$ times the other. gap 2: 7.39 times. gap 5: 148 times
- = "the exponential amplifies differences": moderate gap in logits, large ratio in probabilities
- doubling every logit doubles every gap: largest class takes a larger share (when the logits are not all equal, one largest)
- halving halves the gaps: shares move towards $1/3$ each, for three classes
- all logits equal: every class gets $1/K$

## The slope
- differentiable: each output changes smoothly with each logit. gradient descent needs this, to pass a gradient back through softmax
- quotient rule: derivative of $u/v$ is $(u'v - uv')/v^2$
- $u = e^{z_k}$, $v = S = \sum_j e^{z_j}$
- derivative of $S$ in any one logit $z_j$: $e^{z_j}$, only that term changes
- derivative of $e^{z_k}$: $e^{z_k}$ in $z_k$, 0 in any other logit
- own logit:

$$
\begin{aligned}
\frac{\partial \hat{y}_k}{\partial z_k} &= \frac{e^{z_k} S - e^{z_k} e^{z_k}}{S^2} \\
&= \hat{y}_k (1 - \hat{y}_k)
\end{aligned}
$$

- another class's logit, $j \ne k$:

$$
\begin{aligned}
\frac{\partial \hat{y}_k}{\partial z_j} &= \frac{0 \cdot S - e^{z_k} e^{z_j}}{S^2} \\
&= -\hat{y}_k \hat{y}_j
\end{aligned}
$$

- first: same form as the sigmoid's slope $\sigma(1 - \sigma)$ (link)
- second: always negative. raising another class's logit lowers this class's probability. the coupling again
- the example, four decimals kept so that the last digit is right:

$$
\begin{aligned}
\frac{\partial \hat{y}_1}{\partial z_1} &= 0.6590 \times 0.3410 = 0.225 \\
\frac{\partial \hat{y}_1}{\partial z_2} &= -0.6590 \times 0.2424 = -0.160
\end{aligned}
$$

- both use only outputs already computed, as the sigmoid's slope does
- combined with the categorical cross-entropy loss (link) these reduce to something much simpler, $\hat{y} - y$ (link, one step by hand)

## Two classes: softmax is the sigmoid. Figure `two`
- `two`: probability of class 1 against the gap $z_1 - z_2$, from $-6$ to 6. the S curve of the sigmoid. 0.5 at gap 0. marked point: gap 1.2, 0.7685
- $K = 2$. divide top and bottom of $\hat{y}_1$ by $e^{z_1}$, so the top becomes 1:

$$
\begin{aligned}
\hat{y}_1 &= \frac{e^{z_1}}{e^{z_1} + e^{z_2}} \\
&= \frac{1}{1 + e^{z_2 - z_1}} \\
&= \frac{1}{1 + e^{-(z_1 - z_2)}} \\
&= \sigma(z_1 - z_2)
\end{aligned}
$$

- used: $e^{z_2} / e^{z_1} = e^{-(z_1 - z_2)}$. last step: definition $\sigma(t) = 1/(1 + e^{-t})$ with $t = z_1 - z_2$
- $\hat{y}_2 = 1 - \hat{y}_1 = \sigma(z_2 - z_1)$. the two add to 1, as the binary model's $\hat{y}$ and $1 - \hat{y}$ do
- worked: $z = (1.5, 0.3)$. $e^{1.5} = 4.482$, $e^{0.3} = 1.350$, sum 5.832. $\hat{y}_1 = 4.482 / 5.832 = 0.7685$
- same by the gap, $1.5 - 0.3 = 1.2$:

$$
\begin{aligned}
\sigma(1.2) &= \frac{1}{1 + e^{-1.2}} \\
&= \frac{1}{1.3012} = 0.7685
\end{aligned}
$$

- $(3.0, 1.8)$: same gap, same answer, by translation invariance
- so one sigmoid neuron gives the same predictions as softmax over two output neurons
- two-neuron version: weight vectors $w_1$, $w_2$. only their difference affects the output: $z_1 - z_2 = (w_1 - w_2)^T x$. one-neuron version learns that difference directly, as its single weight vector
- the binary loss and the multi-class loss match in the same way (link, categorical cross-entropy)
- S curve itself: in the sigmoid post (link)

## Several scores, one decision. Figure `model`
- `model`: one example. inputs 1, $x_1$, $x_2$, each joined to three logit nodes holding 2.0, 1.0, 0.1. all three into one softmax box. out: 0.66, 0.24, 0.10 for classes 1, 2, 3, first highlighted. all three into argmax: class 1
- = the model of the post before (link), now with the numbers of the worked example
- what exactly goes into softmax: the weighted sums, $z = W^T x$. $W$: weight matrix, column $k$ = class $k$'s weights (link)
- every model before: one $z$, one activation on it. here: $K$ values of $z$, one per output neuron, all from the same input. softmax on all of them at once. one probability per class. example goes to the class with the largest
- = the whole forward pass of the multi-class model
- true label: one-hot vector $y = (y_1, \dots, y_K)$, 1 for the true class, 0 elsewhere (link)
- $\hat{y}$ has the same shape, so compared entry by entry: $y_1$ with $\hat{y}_1$, $y_2$ with $\hat{y}_2$, and so on
- the comparison is made by the loss, categorical cross-entropy (link), which takes logs of the $\hat{y}_k$
- plain difference $\hat{y} - y$: also appears. it is the gradient of that loss with respect to the logits, not the loss (link, one step by hand)

## A batch at once. Figure `batch`
- $N$ examples = rows of the design matrix $X$: one row per example, $d$ features, a column of ones in front for the bias. size $N \times (d + 1)$ (link)
- three steps:
  1. $Z = XW$, size $N \times K$. row $i$ = the $K$ logits of example $i$
  2. $\hat{Y} = \text{softmax}(Z)$, on each row by itself. each row of $\hat{Y}$ adds to 1. the columns need not
  3. $\hat{k}_i = \arg\max_k \hat{Y}_{ik}$, for each row $i$
- why row by row: each row = one example, needs its own $K$ probabilities
- `batch`: two rows, three classes. row 1 logits 0.1, 0.4, 0.3, probabilities 0.280, 0.378, 0.342, class 2. row 2 logits 0.4, 0.3, 0.1, probabilities 0.378, 0.342, 0.280, class 1
- the first mini-batch of the later post (link, one step by hand). same three numbers in another order, so same probabilities in that other order

## Demo `sliders`: move the logits
- three sliders for $z_1$, $z_2$, $z_3$, each from $-6$ to 6, starting at 2.0, 1.0, 0.1. three bars for the softmax. $e^z$ under each bar. top lines: the sum of the three probabilities (always 1), and the class argmax picks
- four buttons: "+1 all", "−1 all", "×2 all", "÷2 all". a button that would push a logit past 6 or $-6$ does nothing and says so
- question before it: what will "+1 all" do to the bars? then press it (nothing moves, though every $e^z$ changes)
- then: from the starting logits, "×2 all" once (class 1 takes more; a second press is refused, since 8 is past 6). "÷2 all" a few times (bars even out). then move one slider: its bar grows, the other two shrink
- the page must make sense without the demo

## Computing it safely. Figure `stable`
- problem: real number in a computer = a `double`, largest value about $1.8 \times 10^{308}$. $e^{710}$ already larger
- so $e^{1000}$ **overflows**: comes out as infinity. infinity divided by infinity = NaN, "not a number"
- logits this large: rare with scaled inputs and small weights. large weights or unscaled inputs can give them. a library cannot assume they never come
- fix, from translation invariance: subtract the largest logit $c = \max_k z_k$ from every logit first:

$$
\hat{y}_k = \frac{e^{z_k - c}}{\sum_j e^{z_j - c}}
$$

- output unchanged. largest exponential now $e^0 = 1$. every other at most 1. nothing can overflow
- denominator at least 1, so never 0
- a logit far below the largest may round to a probability of 0: harmless here, not NaN
- `stable`: left path, as written: $e^z$ = (inf, inf), inf / inf = NaN. right path, max first: $z - 1000 = (0, -1)$, $e^z = (1, 0.368)$, $\hat{y} = (0.731, 0.269)$
- worked, $(1000, 999)$: subtract 1000: $(0, -1)$. exponentials 1 and $e^{-1} = 0.368$. sum 1.368. $1/1.368 = 0.731$, and $0.368/1.368 = 0.269$
- name: **stable softmax**. the usual form in libraries
- condition: the logits themselves finite
- Java, in full:

```java
static double[] softmax(double[] z) {
    double c = Arrays.stream(z).max().orElseThrow(); // the largest logit
    double[] e = new double[z.length];
    double sum = 0;
    for (int k = 0; k < z.length; k++) {
        e[k] = Math.exp(z[k] - c); // every exponent is 0 or below
        sum += e[k];
    }
    for (int k = 0; k < z.length; k++) e[k] /= sum;
    return e;
}
```

- TensorFlow, first line of the softmax function for the Iris model (link, in code). a code block, too long for a sentence:

```python
z = z - tf.reduce_max(z, axis=1, keepdims=True)
```

- `axis=1`: the largest logit of each row of a batch
- mirror image of underflow in Naive Bayes: product of many small probabilities fell to 0, fix = add logarithms (link)
- the two fixes meet in the **log-sum-exp trick**. the loss needs $\log \hat{y}_k$. libraries compute it straight from the logits:

$$
\log \hat{y}_k = z_k - c - \log \sum_j e^{z_j - c}
$$

- why it is safe: the sum is at least 1, so the log never meets a number that has rounded to 0

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $K$ | "capital K": the number of classes |
| $k$, $j$ | "k", "j": one class; $j$ runs over all classes in a sum |
| $z_k$ | "z k": the logit, or score, of class $k$ |
| $z$ | "z": the vector of all $K$ logits |
| $e^{z}$ | "e to the z": 2.718... raised to the power $z$ |
| $\sum_{j}$ | "the sum over j": add over all classes |
| $\hat{y}_k$ | "y hat k": predicted probability of class $k$ |
| $P(y = k \mid x)$ | "the probability that y is k, given x" |
| $\arg\max_k$ | "arg max over k": the class with the largest value |
| $\hat{k}$ | "k hat": the predicted class |
| $\sigma$ | "sigma": the sigmoid |
| $S$ | "capital S": the sum of the exponentials |
| $c$ | "c": one number added to, or taken from, every logit |
| $\frac{\partial \hat{y}_k}{\partial z_j}$ | "the partial derivative of y hat k with respect to z j": slope of one output in one logit |
| $W$, $w_k$ | "capital W", "w k": all weights; column $k$, the weights of class $k$ |
| $N$, $d$ | "capital N", "d": number of examples, number of features |
| $X$, $Z$, $\hat{Y}$ | "capital X", "capital Z", "capital Y hat": inputs, logits, probabilities, one row per example |

## To remember
- softmax: $K$ logits to $K$ probabilities, $\hat{y}_k = e^{z_k} / \sum_j e^{z_j}$. each between 0 and 1, together 1
- exponential: positive, keeps the order. dividing by the sum: adds to 1
- predicted class $\arg\max_k \hat{y}_k$ = class with the largest logit
- same number added to every logit: nothing changes. only gaps matter. $z_i - z_j = g$ makes $\hat{y}_i$ equal to $e^g$ times $\hat{y}_j$. doubling sharpens, halving evens out (logits not all equal)
- slopes: $\hat{y}_k(1 - \hat{y}_k)$ in its own logit, $-\hat{y}_k \hat{y}_j$ in another
- two classes: $\hat{y}_1 = \sigma(z_1 - z_2)$
- batch: $Z = XW$, softmax on each row, argmax on each row
- subtract the largest logit before the exponentials, so nothing overflows

## Test yourself
1. softmax of $z = (1.0, 0.0, -1.0)$ to three decimals. which class? -> $e^1 = 2.718$, $e^0 = 1$, $e^{-1} = 0.368$, sum 4.086. $(0.665, 0.245, 0.090)$. class 1
2. from the logits $(2.0, 1.0, 0.1)$: do the probabilities stay the same, get sharper (largest takes more), or get more even? (a) subtract 2 from each. (b) multiply each by 3. (c) multiply each by 0.1. (d) add 100 to each -> (a) same, only gaps matter. (b) sharper: gaps triple, logits $(6.0, 3.0, 0.3)$ give $(0.950, 0.047, 0.003)$. (c) more even: gaps a tenth, $(0.2, 0.1, 0.01)$ gives $(0.366, 0.331, 0.303)$, close to $1/3$ each. (d) same, reason of (a). a program should still subtract the largest first, since $e^{102}$ is very large
3. someone proposes $\hat{y}_k = z_k / \sum_j z_j$ for the logits $(1, -1, 2)$. work it out, say what is wrong. why does $e^z$ fix it where $z^2$ would not? -> sum 2, gives $(0.5, -0.5, 1.0)$. one negative, not a probability distribution. logits adding to 0 would divide by zero. $e^z$ positive and rising, keeps the order. $z^2$ 0 or more but not rising: $(-1)^2 = 1^2$, and $-3$ would beat 2
4. two classes, logits $(1000, 1002)$. $\hat{y}_1$ as the sigmoid of the gap. check with stable softmax. what if a program computes $e^{1000}$ and $e^{1002}$ first? -> gap $1000 - 1002 = -2$. $\sigma(-2) = 1/(1 + e^2) = 1/8.389 = 0.119$. stable: subtract 1002, $(-2, 0)$, exponentials 0.135 and 1, sum 1.135, $(0.119, 0.881)$. directly: both past the largest `double` (anything above about $e^{709.8}$ is), both infinity, infinity over infinity = NaN
5. $\sigma(0) = 0.5$. what does three-class softmax give when all three logits are equal? what does it say about the model? -> $1/3$ each: $e^c / (3e^c)$. no preference between the classes for this example. three-class version of $\sigma(0) = 0.5$. argmax has a tie; most libraries (NumPy, for one) return the first class
6. draw from memory the whole model: inputs, logits, softmax, probabilities, decision. which part is linear? where does the output first become a probability? -> inputs $1, x_1, \dots, x_d$, each joined to every logit node $z_1, \dots, z_K$. all logits into one softmax box. out $\hat{y}_1, \dots, \hat{y}_K$. argmax picks the class. linear: the part up to the logits, $z = W^T x$. a probability first after softmax
