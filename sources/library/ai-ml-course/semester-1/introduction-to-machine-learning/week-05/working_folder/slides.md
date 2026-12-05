# Slides 1 to 27: Machine Learning, M4: Linear Models for Classification

Typed out from `slides.pdf` ("CS5 & CS6 Classification", 80 pages, one slide per page),
pages 1 to 27. Each page was looked at as a picture 1600 px wide
(`slides/slide-NN.png`, kept only for the slides listed under "Pictures worth keeping"), alongside the embedded text in `slides-text.txt`.

Notes on this copy:

- Every slide carries the footer "BITS Pilani, Pilani Campus" (or "BITS Pilani" on section
  dividers) and a header graphic with the words "innovate, achieve, lead". They are not
  repeated below.
- Some slides print a page number in the corner that does not always match the slide
  number (slide 6 prints 7, slide 7 prints 8, slide 8 prints 10, slide 9 prints 11,
  slide 10 prints 12, slide 11 prints 11, slide 12 prints 12). They are left out.
- Most slides carry handwritten ink in red, added by the lecturer while teaching. Where
  it can be read it is noted under `Ink:`; where it cannot, that is said. Short red
  underlines and ticks with no words are mentioned only where they point at something.
- Slide 2 names the course owner and seven lecturers who prepared the slides. Their
  names are left out here; published authors and courses cited are kept.
- The running example in this part is one table: six interview candidates with CGPA, IQ
  and whether they got a job offer (1 or 0). The deck spells the CGPA column "CPGA" on
  several slides; it is the same column.
- A dash inside a slide title is written as a colon here.
- Subscripts are written in TeX inside formulas, and as x1, x2 in running text.

## Slide 1: Machine Learning, M4 : Linear Models for Classification

BITS Pilani
Pilani Campus

Machine Learning
AIML CZG565
M4 : Linear Models for Classification

Course Faculty of MTech Cluster
BITS - CSIS - WILP

Picture: title slide. A photograph of a clock tower against a blue sky, with the BITS
Pilani crest. Not worth keeping.

## Slide 2: Machine Learning (Disclaimer and Acknowledgement)

Disclaimer and Acknowledgement

- These content of modules & context under topics are planned by the course owner (name
  left out), with grateful acknowledgement to many others who made their course materials
  freely available online.
- The content for these slides has been obtained from books and various other source on
  the Internet
- We here by acknowledge all the contributors for their material and inputs.
- We have provided source information wherever necessary
- To ease student's reading, we have added additional slides in this canvas upload, that
  are not shown in the live class for detailed explanation (in red, "that are not shown in
  the live class" underlined)
- Students are requested to refer to the textbook w.r.t detailed content of this
  presentation deck shared over canvas (in red)

Slide Source / Preparation / Review: From BITS Pilani WILP: seven faculty (names left
out). External: CS109 and CS229 Stanford lecture notes, Dr. Andrew Ng and many others who
made their course materials freely available online.

Picture: a small red warning triangle with the word "Disclaimer". Not worth keeping.

## Slide 3: Course Plan

| Module | Topic |
| --- | --- |
| M1 | Introduction |
| M2 | Machine learning Workflow |
| M3 | Linear Models for Regression |
| M4 | Linear Models for Classification |
| M5 | Decision Tree |
| M6 | Instance Based Learning |
| M7 | Support Vector Machine |
| M8 | Bayesian Learning |
| M9 | Ensemble Learning |
| M10 | Unsupervised Learning |
| M11 | Machine Learning Model Evaluation/Comparison |

The M4 row is outlined with a red box (the module of this deck).

Ink: a red scribble to the right of "Linear Models for Classification". No words.

Picture: none.

## Slide 4: Agenda

- Discriminant Functions
- Probabilistic Generative Classifiers
- Probabilistic Discriminative Classifiers
- Logistic Regression
- Applications : Text classification model

Ink: a red tick after each of the first four items. No words.

Picture: none.

## Slide 5: Decision Theory & Objective of Classification Models

Section divider. Only the title "Decision Theory & Objective of Classification Models"
(dark red).

Picture: none.

## Slide 6: Inductive Learning Hypothesis : Interpretation

- Target Concept : $t$
- Discrete : $f(x) \in \{\text{Yes}, \text{No}, \text{Maybe}\}$ ... Classification
- Continuous : $f(x) \in [20\text{-}100]$ ... Regression
- Probability Estimation : $f(x) \in [0\text{-}1]$

The "Discrete ... Classification" row is outlined with a red box.

| Sky | AirTemp | Humidity | Wind | Water | Forecast | EnjoySport? |
| --- | --- | --- | --- | --- | --- | --- |
| Sunny | Warm | Normal | Strong | Warm | Same | Yes |
| Sunny | Warm | High | Strong | Warm | Same | Yes |
| Rainy | Cold | High | Strong | Warm | Change | No |
| Sunny | Warm | High | Strong | Cool | Change | Yes |

The table is drawn as a picture; the embedded text does not have it. The EnjoySport?
column is set off from the six input columns by a vertical rule.

Ink:

- Top right: "Supervised", with "y" under it; "classes" and "labels" with an arrow
  pointing down to "Classification" (the discrete target is a class label).
- An arrow after "Regression"; "Regression" and the range "20-100" underlined.
- "Probability Estimation" underlined, and under it: "P(x)_A = 0.3" and "P(x)_B = 0.7"
  (the x in the first is written over and hard to read). An example of a probability
  output for two classes A and B.
- A tick above "EnjoySport?", and "Yes" and "No" written beside the Yes column (the two
  class labels).

Picture: the attribute table only. Not worth keeping.

## Slide 7: Decision Theory

- Target Concept : $t$
- Discrete : $f(x) \in \{\text{Yes}, \text{No}\}$ i.e., $t \in \{0, 1\}$ ... Binary
  Classification (this row outlined in red)
- Continuous : $f(x) \in [20\text{-}100]$
- Probability Estimation : $f(x) \in [0\text{-}1]$

ML Task : Predict the Employability of interview candidates based on CGPA & IQ

Preprocess Implemented: Min-Max Normalization on IQ

| CGPA | IQ (normalized) | IQ (raw, grey column) | Job Offered |
| --- | --- | --- | --- |
| 5.5 | 6.7 | 100 | 1 |
| 5 | 7 | 105 | 0 |
| 8 | 6 | 90 | 1 |
| 9 | 7 | 105 | 1 |
| 6 | 8 | 120 | 0 |
| 7.5 | 7.3 | 110 | 0 |

Both IQ columns are headed only "IQ" on the slide; the third is shaded grey. The
"normalized" and "raw" labels come from the ink. Checked against the numbers: the
normalized column is $6 + 2\,(\text{IQ} - 90)/30$, that is, raw IQ from 90 to 120 rescaled
onto 6 to 8 (not onto 0 to 1).

Ink:

- "Binary Classification" underlined.
- A tick over CGPA and "x1" under it; "Normalized" over the first IQ column with "x2"
  under it; "without normalized" over the grey IQ column, also "x2".
- "Min-Max" underlined, and below it a fraction written as
  $\dfrac{x_{max} - x_i}{x_{max} - x_{min}}$. (As written. The usual min-max formula is
  $\dfrac{x_i - x_{min}}{x_{max} - x_{min}}$.)

Picture: the table with ink labels. Not worth keeping.

## Slide 8: Decision Theory :

The decision problem: given $x$, predict $t$ according to a probabilistic model $p(x, t)$

- Target Concept : $t$
- Discrete : $f(x) \in \{\text{Yes}, \text{No}\}$ i.e., $t \in \{0, 1\}$
- Continuous : $f(x) \in [20\text{-}100]$
- Probability Estimation : $f(x) \in [0\text{-}1]$ (this row outlined in red)

$p(x, C_k)$ is the (central!) inference problem

| CGPA | IQ | IQ (raw) | Job Offered | P(Job = 1) |
| --- | --- | --- | --- | --- |
| 5.5 | 6.7 | 100 | 1 | 0.8 |
| 5 | 7 | 105 | 0 | 0.4 |
| 8 | 6 | 90 | 1 | 0.75 |
| 9 | 7 | 105 | 1 | 0.95 |
| 6 | 8 | 120 | 0 | 0.35 |
| 7.5 | 7.3 | 110 | 0 | 0.4 |

The second row is boxed in red and written as a vector, "X = < 5 , 7 , >", with an arrow
from its 0.4 to "$= P(C_k \mid X)$": the probability column is the posterior probability of
the class given the inputs.

Ink:

- Ticks after the Job Offered values of rows 1 and 2.
- "Conditional prob." with an arrow to $P(C_k \mid X)$; "$C_k$" and "X" underlined.
- Bottom right: "(1) Prob. generative model" and "(2) Discriminative models" (the two
  ways to get this probability, taken up on slides 14 and 15).

Picture: the table with the probability column. Not worth keeping (it types out fully).

## Slide 9: Classification Problem: Stages

A flow diagram:

- Training Set (top left):

  | CGPA | IQ | Job Offered |
  | --- | --- | --- |
  | 5.5 | 6.7 | 1 |
  | 5 | 7 | 0 |
  | 8 | 6 | 1 |
  | 9 | 7 | 1 |
  | 6 | 8 | 0 |
  | 7.5 | 7.3 | 0 |

- An arrow from the training set and one from a pink "Learning algorithm" box both point
  to a grey box "Learn Model for $p(x, C_k)$", labelled "Induction/ Inference step". Beside
  it: $p(x, C_{job=1})$ & $p(x, C_{job=0})$.
- The grey box points to a stack of cards labelled "Model".
- The model points to a grey box "Apply Model to find optimal t", which points to the Test
  Set, labelled "Deduction/ Decision Step".
- Test Set (bottom left):

  | CGPA | IQ | Job Offered |
  | --- | --- | --- |
  | 3 | 4 | ? |
  | 7 | 6 | ? |
  | 5.5 | 8 | ? |

Top right, Bayes' rule written out for the posterior:

$$
p(C_k \mid \mathbf{x}) = \frac{p(\mathbf{x} \mid C_k)\, p(C_k)}{p(\mathbf{x})}
= \frac{p(x, C_k)}{p(x)}
= \frac{p(x, C_k)}{\sum_{k=1}^{2} p(x, C_k)}
$$

Ink:

- "- 2 stages" after the title.
- Red arrows pointing at "Learning algorithm", "Induction/ Inference step" and
  "Deduction/ Decision Step"; braces over both tables.
- "unseen" beside the arrow into the test set.
- Bottom right, a sketch of a data table: columns "x1 - - - xn, y", rows numbered "1, 2,
  ..., m", split by a line into a larger "Training" part above and a smaller "Test" part
  below; "m x n" written at the corner (the table's size).

Picture: the two-stage diagram (learn the model, then apply it to unseen rows), with the
ink sketch of a train and test split. Worth keeping.

## Slide 10: Decision Region

Sample Rule / Hypothesis: IF CGPA > 7 Job = 1, Else Job = 0

Training Set (top left): the same six rows as slide 9. The same "Learning algorithm",
"Induction/ Inference step", "Learn Model for $p(x, C_k)$" and "Model" boxes as slide 9.

Text, right:

- Model divides the input space into regions $R_k$ called **decision regions**, one for
  each class, such that all points in $R_k$ are assigned to class $C_k$
- A mistake occurs when an input vector belonging to class $C_1$ is assigned to class $C_2$

Two plots along the bottom, each with "Probability" on the vertical axis and "CGPA" on the
horizontal axis, and a thick red vertical line at "CGPA = 7" (the rule's threshold):

- Left: two humped curves $p(x, C_1)$ (peak on the left) and $p(x, C_2)$ (peak on the
  right). The whole area under $p(x, C_1)$ is shaded blue, labelled "Prob. Dist for Job =
  1". The blue tail that lies right of CGPA = 7 is where class $C_1$ points fall on the
  wrong side.
- Right: the same two curves; the area under $p(x, C_2)$ is shaded green, labelled "Prob.
  Dist for Job = 0". The green tail left of CGPA = 7 is where class $C_2$ points fall on
  the wrong side.

Thin printed arrows (blue, green, red) run from rows of the table to parts of the curves:
from row 4 (9, Job 1) to the peak of $p(x, C_1)$, from row 2 (5, Job 0) to the green hump,
and red arrows from row 1 (5.5, Job 1) and row 6 (7.5, Job 0) into the two wrong-side
tails. Those two rows are the ones the rule gets wrong: 5.5 is below 7 but got an offer;
7.5 is above 7 but did not.

The slide puts the Job = 1 curve on the low-CGPA side even though the rule gives Job = 1
for CGPA above 7; the ink below labels the sides the other way round.

Ink:

- "Decision Region" underlined; "CPGA" in the table underlined.
- Left plot: "CGPA>7" by the blue arrow to the $C_1$ peak, "Decision boundary" by the red
  line, hatching over the blue tail right of the line, and "misclassification" under it.
- Right plot: "CGPA<7" by the red line, hatching over the green tail left of the line,
  and "mistake" under it with an arrow.
- "Job = 0" and "Model" underlined.

Picture: the two shaded joint distributions split at CGPA = 7, with the wrong-side tails
hatched and table rows linked to them. Worth keeping.

## Slide 11: Misclassification Rate

Boxed in red, top: $p(C_k \mid x) = \dfrac{p(x, C_k)}{p(x)}$

$$
p(\text{mistake}) = p(\mathbf{x} \in \mathcal{R}_1, C_2) + p(\mathbf{x} \in \mathcal{R}_2, C_1)
= \int_{\mathcal{R}_1} p(\mathbf{x}, C_2)\, d\mathbf{x} + \int_{\mathcal{R}_2} p(\mathbf{x}, C_1)\, d\mathbf{x}
$$

$$
p(x, C_1) > p(x, C_2)
\;\Leftrightarrow\; p(C_1 \mid x)\, p(x) > p(C_2 \mid x)\, p(x)
\;\Leftrightarrow\; p(C_1 \mid x) > p(C_2 \mid x)
$$

Text, right:

- To minimize p(mistake), each **x** is assigned to whichever class has the smaller value
  of the integrand
- The minimum probability of making a mistake is obtained if each value of **x** is
  assigned to the class for which the **posterior probability $p(C_k \mid x)$ is largest**.

Two plots at the bottom, the same as slide 10 without the CGPA labels: left, the area
under $p(x, C_1)$ shaded blue; right, the area under $p(x, C_2)$ shaded green. Thin red
printed arrows run from the first integral down into the left plot and from the second
integral down into the right plot's left tail.

Ink:

- "P(mistake)" written again before the integral line; small crosses over $C_2$ and $C_1$
  in the first line; underlines under the $\mathbf{x}$, $\mathcal{R}$ and $C$ terms and
  under each side of the three inequalities.
- Left plot: "C1" by the blue hump, "R1" in its region, hatching over the tail where the
  regions overlap.
- Right plot: "C2" by the green hump, "R2" in its region.
- Right: Bayes' rule with its parts named:
  $P(C_k \mid x) = \dfrac{P(x \mid C) \times P(C)}{P(x)}$, with "likelihood" pointing to
  $P(x \mid C)$, "Evidence" pointing to $P(x)$, and "P(C) = Prior".

Picture: the misclassification areas under the two joint distributions, with the ink
naming the parts of Bayes' rule. Worth keeping.

## Slide 12: Decision Theory : Summary

Top plot: "Probability" against "CGPA" ($x$). Two curves $p(x, C_1)$ (peak on the left)
and $p(x, C_2)$ (peak on the right). A dashed vertical line at $x_0$, labelled "CGPA = 7",
where the two curves cross; a solid vertical line at $\hat{x}$, labelled "CGPA = 8", a
little to the right. Below the axis, $\mathcal{R}_1$ runs left of $\hat{x}$ and
$\mathcal{R}_2$ right of it. Shading: green under $p(x, C_2)$ left of $x_0$ and between
$x_0$ and $\hat{x}$ up to the lower curve; red between $x_0$ and $\hat{x}$ above that, up
to $p(x, C_1)$; blue under $p(x, C_1)$ right of $\hat{x}$. The red area is the extra error
paid for putting the boundary at $\hat{x}$ instead of $x_0$; it disappears when the
boundary moves to $x_0$.

Box, right:

- $\hat{x}$: decision boundary.
- $x_0$: optimal decision boundary
- $x_0 : \arg\min_{\mathcal{R}_1} \{p(\text{mistake})\}$

Two smaller plots at the bottom repeat the blue and green plots of slide 11, without ink.

Ink:

- Top right: "(1) Decision boundary" and "(2) Posterior Prob."
- "optimal" and "p(mistake)" underlined.
- Near the CGPA = 7 label, red writing that is hard to read (perhaps "CGPA = 6, x0"), with
  a dashed red vertical line drawn down through the peak of $p(x, C_1)$.

Picture: the optimal boundary $x_0$ against a chosen boundary $\hat{x}$, with the red
extra-error area between them. Worth keeping.

## Slide 13: Linear Models for Classification

Section divider. Only the title "Linear Models for Classification" (dark red).

Picture: none.

## Slide 14: Types of Classification (Decision Theory: Interpretation, Model Building)

Title lines: "Types of Classification", "Decision Theory: Interpretation", and in red
"Model Building".

**Generative**

A plot with IQ ($x_2$) on the vertical axis and CGPA ($x_{1c}$, as printed) on the
horizontal axis. A pink blob at lower left holds four blue circles; a blue blob at upper
right holds four red crosses. Each class gets its own region (its own distribution).

$$
P(Y \mid X_1 X_2 \ldots X_n) = \frac{P(X_1 X_2 \ldots X_d \mid Y)\, P(Y)}{P(X_1 X_2 \ldots X_d)}
$$

(The left side has subscript $n$ and the right side $d$, as printed.)

Known as generative models, because by sampling from them it is possible to generate
synthetic data points in the input space. E.g., Classification: **Naive Bayes**,
Clustering : **Mixtures of Gaussians**

Right, Bayes' rule with its parts labelled:

$$
P(c \mid x) = \frac{P(x \mid c)\, P(c)}{P(x)}
$$

$P(x \mid c)$: Likelihood. $P(c)$: Class Prior Probability. $P(c \mid x)$: Posterior
Probability. $P(x)$: Predictor Prior Probability.

$$
P(c \mid X) = P(x_1 \mid c) \times P(x_2 \mid c) \times \cdots \times P(x_n \mid c) \times P(c)
$$

The candidate table again (CGPA, IQ, Job Offered: 5.5, 6.7, 1; 5, 7, 0; 8, 6, 1; 9, 7, 1;
6, 8, 0; 7.5, 7.3, 0; then a row of dots). A red cross sits beside row 1's label 1 and a
blue circle beside row 5's label 0: crosses are Job = 1, circles are Job = 0, as in the
plot.

Ink: "Decision Theory", "Generative", "Likelihood", "Class Prior Probability", the
posterior and the parts of the fraction underlined; ticks on both blobs, over the CGPA and
IQ headers, and by the two marked rows; arrows along both axes; a stroke through "Naive".

Picture: the generative picture, one blob per class. Worth keeping.

## Slide 15: Types of Classification (Decision Theory: Interpretation, Model Building)

Same title lines as slide 14.

**Discriminative**

A plot with IQ ($x_2$) on the vertical axis and CGPA ($x_1$) on the horizontal axis. Red
crosses at upper right labelled $y=1$, blue circles at lower left labelled $y=0$, and a
green straight line between them labelled $\theta_0 + \sum_i \theta_i x_i$ and "Decision
Boundary".

$$
\theta_0 + \sum_i \theta_i x_i \ge 0 \qquad\qquad \theta_0 + \sum_i \theta_i x_i < 0
$$

**Logistic regression, SVMs, tree based classifiers (e.g. decision tree)** Traditional
neural networks, **Nearest neighbor**

Right: the top plot of slide 12 again ($p(x, C_1)$, $p(x, C_2)$, $x_0$, $\hat{x}$,
$\mathcal{R}_1$, $\mathcal{R}_2$, red, green and blue areas), then "$P(c \mid x)$ :" with
an arrow down to "Posterior Probability". The candidate table again, with a row of dots.

Ink:

- "Discriminative", "Decision Boundary", "Logistic", "SVMs" and "tree" underlined.
- "optimal" (in quotes) beside "Decision Boundary".
- Under "Posterior Probability": "(like)" and "(optimal)" in a bracket, with a word
  before it that is partly scribbled over and cannot be read with certainty (it starts
  "mi", perhaps "min").

Picture: the discriminative picture, one line between the classes. Worth keeping.

## Slide 16: Types of Classification (Decision Theory: Interpretation, Model Building)

Same title lines as slide 14.

A decision tree:

- Root: CGPA. Branch "> 6" to an IQ node; branch "<= 6" to another IQ node.
- Left IQ node (CGPA > 6): "< 7" to Label 0 (pink); ">= 7" to Label 1 (green).
- Right IQ node (CGPA <= 6): ">= 7" to Label 0 (pink); "< 7" to Label 1 (green).

The same tree as rules (blue italic):

```text
IF CGPA > 6 and IQ >= 7
    Job offered = 1
Else If CGPA <= 6 and IQ < 7
    Job offered = 1
Else if CGPA <= 6 and IQ >= 7
    Job offered = 0
.........
```

**Logistic regression, SVMs, tree based classifiers (e.g. decision tree)** Traditional
neural networks, **Nearest neighbor**

The candidate table again, with a row of dots. The IQ thresholds (7) are on the
normalized IQ scale of slide 7.

Checked against the table: the tree gets four rows right and two wrong. Row 6 (7.5, 7.3)
goes to Label 1 but the table says 0 (the ink corrects this cell to 1); row 3 (8, 6) goes
to Label 0 but the table says 1 (not marked on the slide).

Ink:

- "Decision Tree (Human like decisions)" top right.
- Underlines under CGPA, "> 6", "< 7" and Label 1; an arrow along the "<= 6" branch.
- A double arrow pointing at the table. In the last row, ticks by 7.5 and 7.3, and the
  Job Offered value 0 struck out with "1" written beside it.

Picture: the decision tree. Worth keeping.

## Slide 17: Logistic Regression

Section divider. Only the title "Logistic Regression" (dark red).

Ink: "Regression Vs Classification", with a short downward arrow and "y" under
"Regression"; under "Classification": "(1) generative" and "(2) Discriminative".

Picture: none (the ink types out).

## Slide 18: Logistic Regression vs Least Squares Regression

A plot: vertical axis "Job Offered ?" with ticks "(Yes) 1" and "(No) 0"; horizontal axis
"CGPA or IQ". Four crosses sit on the 0 line at the left and four on the 1 line further
right. A thick blue straight line rises through them (a least squares fit), and a thin
horizontal line marks 0.5. "Figure depicts sample data points".

- Independent Attribute : CGPA or IQ (in red)
- Can we solve the problem using linear regression? E.g., fit a straight line and define
  a threshold at 0.5
- Threshold classifier output $h_\theta(x)$ at 0.5:

Boxed: $h_\theta(x)$ = estimated probability that $y = 1$ on input $x$

Right, in blue: A Discriminant function $f(x)$ directly map input to class labels. In
two-class problem, $f(\cdot)$ is binary valued

- If $h_\theta(x) \ge 0.5$, predict "$y = 1$"
- If $h_\theta(x) < 0.5$, predict "$y = 0$"

In red: In this use case : $h_\theta(x) = 0.7$, implies that there is 70% of chance of the
candidate being selected in the interview

Ink:

- "Linear Reg." over "Least Squares Regression", which is put in quotes and underlined.
- By the blue line: "f(x) least squares"; at right, an arrow and what looks like
  $\sum^{m} (y - \hat{y})^2$ (the squared error that least squares makes small).
- Arrows at "(Yes) 1" and "(No) 0"; "T = 0.5" (or a similar mark for the threshold) on
  the 0.5 line; "[0, 1] =>" below the plot; a "T" after "threshold at 0.5".
- "$y = h_\theta(x) = \theta^T x$ -> linear reg." above the two rules, and a brace over
  both rules labelled "classifi..." (classification).
- "CGPA or IQ", "0.5", "70%" and the $h_\theta(x)$ terms underlined.

Picture: a straight least squares line through 0 and 1 labels, cut at 0.5. Worth keeping.

## Slide 19: Decision Rules

A plot (top right): a horizontal $x$ axis and a vertical axis marked +1 and -1. Blue dots
along the +1 level on the left and red dots along the -1 level on the right; the same
points drawn again on the $x$ axis as blue plus signs (left) and red circles (right). A
dark blue straight line, labelled $w_0 + \mathbf{w}^T \mathbf{x}$, slopes down from upper
left to lower right and crosses zero at a dashed vertical line. Left of the dashed line
"$\hat{y} = +1$", right of it "$\hat{y} = -1$".

- Classifier: $f(\mathbf{x}, \mathbf{w}) = w_0 + \mathbf{w}^T \mathbf{x}$ (linear
  discriminant function)
- Decision rule is
  $$
  y = \begin{cases} 1 & \text{if } f(\mathbf{x}, \mathbf{w}) \ge 0 \\ -1 & \text{otherwise} \end{cases}
  $$
- Mathematically $y = \operatorname{sign}(w_0 + \mathbf{w}^T \mathbf{x})$
- This specifies a linear classifier: it has a linear boundary (hyperplane)
  $w_0 + \mathbf{w}^T \mathbf{x} = 0$

A discriminant is a function that takes an input vector $x$ and assigns it to one of $K$
classes, denoted $C_k$.

Ink:

- On the plot: "Class 1" under the blue plus signs, "Class 0" over the red circles,
  "Decision boundary" under the dashed line; "$y = \theta_0 + \theta^T x$" and
  "$h_\theta$ =>" beside the line's label.
- "h(x)" written over $f(\mathbf{x}, \mathbf{w})$ in the decision rule.
- "Practicle" (as written: practical) under the hyperplane line.
- "Decision", the 1 and -1, "sign" and $\mathbf{w}^T$ underlined.

Picture: a one-input linear discriminant, the sign of a straight line deciding the class.
Worth keeping.

## Slide 20: Logistic Regression vs Least Squares Regression

The plot of slide 18 again, with one more cross on the 1 line far to the right. Below it,
in red: "Failure due to adding a new point".

Ink:

- "f(x) Linear Reg." along the blue line.
- A dashed red line from the origin, flatter than the blue one, rising towards the new
  point (the least squares line refitted with the new point). Its 0.5 crossing moves right,
  so some of the Yes points would now fall below the threshold.
- The new point circled, with an arrow and "MSE".
- The four No points and the four Yes points each circled; an arrow from the Yes group
  down to the line.
- A brace on the vertical axis between two values, "0.2" at the bottom and "0.4" (or
  "0.6"; hard to read) at the top.
- "Squ" in the title underlined.

Picture: one far point tilting the least squares line and moving the threshold. Worth
keeping.

## Slide 21: Logistic Regression vs Least Squares Regression

Two scatter plots, both with horizontal axis from -4 to 8 and vertical axis from -8 to 4.
Red crosses sit at upper left and blue circles to their lower right.

- Left: a green line (logistic regression) and a purple line (least squares regression)
  almost on top of each other, both separating the two classes.
- Right: the same data plus a small cluster of extra blue circles near (8, -6). The green
  logistic regression line stays where it was; the purple least squares line swings
  flatter and now cuts through the red crosses and blue circles.

The right-hand plot shows the corresponding results obtained when extra data points are
added at the bottom left of the diagram, showing that least squares is highly sensitive to
outliers, unlike logistic regression.

(The text says "bottom left"; in the plot the extra points are at the bottom right.)

Ink: "C0" with an arrow to the red crosses and "C1" with an arrow to the blue circles;
"log. Reg" pointing to the green line and "linear reg." pointing to the purple line (left
plot); the extra points circled (right plot).

Picture: logistic against least squares, with and without outliers. Worth keeping.

## Slide 22: Sigmoid Function

- Sigmoid/logistic function takes a real value as input and outputs another value between
  0 and 1
- That framework is called logistic regression
  - Logistic: A special mathematical sigmoid function it uses
  - Regression: Combines a weight vector with observations to create an answer

- Want $0 \le h_\theta(x) \le 1$
- $h_\theta(x) = g(\theta^T x)$, where $g(z) = \dfrac{1}{1 + e^{-z}}$
- Sigmoid function
- Logistic function (this line is cut off at the bottom in the picture)

A plot of the S-shaped curve $h_\theta(x) = g(\theta^T x)$: horizontal axis from -6 to 6,
vertical axis from 0 to 1, crossing 0.5 at 0 and flattening towards 0 on the left and 1
on the right.

Boxed in green: $h_\theta(x) = \dfrac{1}{1 + e^{-\theta^T x}}$

Ink:

- Top: "$h_\theta(x) \Rightarrow \theta^T x \Rightarrow [-\infty, \infty]$" (a straight
  line's output can be any number).
- "sigmoid" under $g(\theta^T x)$.
- An arrow to the green box, and under it "[0, 1]" (the sigmoid squeezes the output into
  0 to 1).
- "Sigmoid", "0 and 1", $h_\theta(x)$ and $e^{-z}$ underlined.

Picture: the sigmoid curve. Worth keeping.

## Slide 23: Logistic Regression vs Least Squares Regression

- Classification: $y = 0$ or $1$
- $h_\theta(x)$ can be $> 1$ or $< 0$
- What we need: $0 \le h_\theta(x) \le 1$

In red: Another drawback of using linear regression for this problem

A small plot in the middle: a vertical and a horizontal axis, and a curve that comes up
steeply from the bottom just right of the vertical axis, bends near the horizontal axis
and then rises slowly to the right (shaped like a log curve). Labels "Y = -∞" and
"Y = +∞" sit above the plot, and "P = 0" and "P = 1" below it; the slide does not say
which axis each belongs to. The idea it seems to show: as $p$ goes from 0 to 1, the log
odds go from $-\infty$ to $+\infty$.

Right, a chain of three formulas joined by downward arrows:

$$
Y = \theta_0 + \sum_i \theta_i x_i
\quad\longrightarrow\quad
p = \frac{1}{1 + e^{-Y}}
\quad\longrightarrow\quad
\ln \frac{p}{1 - p} = \theta_0 + \sum_i \theta_i x_i
$$

Beside the middle one, boxed: $h_\theta(x) = g(\theta^T x)$

Ink: "log odds ratio" by the arrow into the last formula; "logistic" with an arrow under
the last formula; "linear reg." with an arrow at the right (the right side is a linear
model); the first two formulas underlined.

Picture: the log-odds curve with its odd labels. Worth keeping, with a caution that the
labels are unclear.

## Slide 24: (no title: sigmoid plot and handwritten log-odds derivation)

No title and no embedded text. Top right, a plot titled "Sigmoid Function" (legend "Sigmoid
Function"): $\sigma(x)$ against $x$ from -10 to 10, an S-curve from 0 to 1 crossing 0.5 at
0. Boxed in the plot:

$$
\sigma(x) = \frac{1}{1 + e^{-x}} = \frac{e^x}{e^x + 1}
$$

The rest of the slide is the lecturer's handwriting, in red: a derivation that the log
odds of the sigmoid is the linear model.

Ink:

- $\Rightarrow y = \theta_0 + \sum_{i=1}^{n} \theta_i x_i$
- "class 0, class 1 => odds ratio =>", and
  $\text{Odd ratio} = \dfrac{\text{Prob of event}}{\text{Prob of no event}}$
- $\Rightarrow p = \dfrac{1}{1 + e^{-z}}$
- $\text{odds ratio} = \dfrac{p}{1 - p}
  = \dfrac{\frac{1}{1 + e^{-z}}}{1 - \frac{1}{1 + e^{-z}}}
  \Rightarrow \dfrac{1}{e^{-z}} = e^{z}$
- $\text{log odds ratio} = \log(e^{z}) \Rightarrow \log e^{(\theta_0 + \sum_{i=1}^{n} \theta_i x_i)}
  \Rightarrow \theta_0 + \sum_{i=1}^{n} \theta_i x_i$
- "odds ratio", "log odds" and the final line underlined; ticks over "log" in both places.

Picture: the handwritten derivation from the sigmoid to the log odds. Worth keeping.

## Slide 25: Logistic Regression: Sample Linear Boundary

- At decision boundary output of logistic regression is 0.5
- $h_\theta(x) = g(\theta_0 + \theta_1 x_1 + \theta_2 x_2)$
  - e.g., $\theta_0 = -3$, $\theta_1 = 1$, $\theta_2 = 1$
- Predict "$y = 1$" if $-3 + x_1 + x_2 \ge 0$

A plot with IQ on the vertical axis and CGPA on the horizontal axis: blue triangles at
lower left, crosses at upper right, and a green dashed straight line between them, running
from the vertical axis down to the horizontal axis, labelled "Decision boundary" with an
arrow. "Figure depicts sample data points".

Slide credit: Andrew Ng

Ink:

- "$h_\theta(x) \Rightarrow g(\theta^T x)$" top right.
- Underlines under -3, 1 and 1.
- "Cx" by the crosses and a short mark by the triangles that may be "C0" (hard to read).
- Under the plot: "θ0, θ1 = θ2 = 1" (partly unclear) and, under the rule, "$x_1 + x_2 \ge 3$"
  (the boundary is the line $x_1 + x_2 = 3$).

Picture: a straight decision boundary from logistic regression. Worth keeping.

## Slide 26: Logistic Regression: Sample Non-Linear Boundary

Top: a plot with IQ on the vertical axis and CGPA on the horizontal axis, centred on the
origin. Triangles inside a grey circle around the origin; crosses scattered outside it.

- $h_\theta(x) = g(\theta_0 + \theta_1 x_1 + \theta_2 x_2 + \theta_3 x_1^2 + \theta_4 x_2^2)$
- E.g., $\theta_0 = -1$, $\theta_1 = 0$, $\theta_2 = 0$, $\theta_3 = 1$, $\theta_4 = 1$
- Predict "$y = 1$" if $-1 + x_1^2 + x_2^2 \ge 0$

(The boundary is the circle $x_1^2 + x_2^2 = 1$.)

"Figure depicts sample data points"

Bottom: the same axes with an irregular grey region shaped like a curled C.

- $h_\theta(x) = g(\theta_0 + \theta_1 x_1 + \theta_2 x_2 + \theta_3 x_1^2 + \theta_4 x_1^2 x_2 + \theta_5 x_1^2 x_2^2 + \theta_6 x_1^3 x_2 + \cdots)$

Slide credit: Andrew Ng

Ink:

- Underlines under $x_1^2$, $x_2^2$, $\theta_4 x_1^2 x_2$, $x_2^2$ and $x_1^3 x_2$.
- "(a) Complex problem" and "(b) n >> p", with a brace to "logistic Reg. may not work".

Picture: a circular boundary and a free-form boundary built from squared and cross terms.
Worth keeping.

## Slide 27: Learning model parameters

- Training set: $\{(x^{(1)}, y^{(1)}), (x^{(2)}, y^{(2)}), \cdots, (x^{(m)}, y^{(m)})\}$
- m examples

$$
x \in \begin{bmatrix} x_0 \\ x_1 \\ \ldots \\ x_n \end{bmatrix}
\qquad x_0 = 1,\; y \in \{0, 1\}
$$

$$
h_\theta(x) = \frac{1}{1 + e^{-\theta^T x}}
$$

- How to choose parameters (feature weights) ? (in red)

Ink: red arrows pointing at the training set and at $h_\theta(x)$; "(feature weights)"
underlined.

Picture: none (formulas only).

**Pictures worth keeping:** 9 (two-stage diagram, with the ink train and test split), 10
(joint distributions split at CGPA = 7, wrong-side tails hatched), 11 (misclassification
areas, ink naming likelihood, evidence and prior), 12 (optimal boundary $x_0$ against
$\hat{x}$, red extra error), 14 (generative: one blob per class), 15 (discriminative: one
line between classes), 16 (decision tree, ink correcting the last row), 18 (least squares
line cut at 0.5), 19 (one-input linear discriminant and its sign), 20 (ink: a new far
point tilts the least squares line), 21 (logistic against least squares with outliers), 22
(sigmoid curve), 23 (log-odds curve; labels unclear), 24 (ink: derivation from sigmoid to
log odds), 25 (straight decision boundary $x_1 + x_2 = 3$), 26 (circular and free-form
boundaries).

# Slides 28 to 54: Machine Learning, M4: Linear Models for Classification

Typed out from `slides.pdf` ("CS5 & CS6 Classification", 80 pages, one slide per page), pages
28 to 54. Each page was looked at as a picture 1600 px wide (`slides/slide-NN.png`, kept only for the slides listed under "Pictures worth keeping").

Notes on this copy:

- Every slide carries a header graphic with the words "innovate, achieve, lead" and most
  carry the footer "BITS Pilani, Pilani Campus" (section dividers: "BITS Pilani"). They are
  not repeated below.
- Slides 48, 50, 52 and 53 print a page number in the footer. It is left out.
- Ink: the lecturer's handwriting is red on slides 28 to 33 and green on slides 30, 36 and
  38. Slides 34, 35, 37 and 39 to 54 carry no ink. Where ink can be read it is noted under
  `Ink:`; where it cannot, that is said.
- Slides 43, 51 and 54 are blank: only the header graphic and the coloured rules.
- Almost all formulas and tables sit in pictures, so the embedded text of most pages is
  only the title. Everything below was read from the page pictures.
- The deck writes theta both as θ and as ɵ (a barred o). Both are written as `\theta` here.

## Slide 28: Notion of Cost Function in Classification

Section divider. Only the title "Notion of Cost Function in Classification" (dark red).

Ink (red): "Function" underlined. To the right, "linear reg." underlined, and below it a
U-shaped bowl drawn by hand with a star at its lowest point (the single minimum of the
linear regression cost).

Picture: none beyond the ink sketch.

## Slide 29: Logistic Regression

- Training set: $\{(x^{(1)}, y^{(1)}), (x^{(2)}, y^{(2)}), \ldots, (x^{(m)}, y^{(m)})\}$
- How to choose parameters (feature weights)? $\theta$

Picture: two charts side by side, each with $J(\theta)$ on the vertical axis and $\theta$ on
the horizontal axis. Left, labelled "non-convex": a wavy curve with several dips (local
minima) and one deepest dip. Right, labelled "convex": a single smooth bowl with one
minimum. The point: on a non-convex cost, gradient descent can stop in a local dip; on a
convex cost there is only one minimum to find. Worth keeping.

Ink (red): "non-convex" and "convex" underlined. "Cross Entropy" written under the left
(non-convex) chart. "MSE" written above the right (convex) chart and "linear." under the
word "convex". As written, the ink pairs cross entropy with the non-convex picture and MSE
with the convex one. The usual account (and the ink on slide 33, which calls the cross
entropy curves "convex curve") is that MSE with a sigmoid gives a non-convex cost for
logistic regression, while MSE for linear regression and cross entropy for logistic
regression are both convex. Check the transcript for what was said.

## Slide 30: (no printed title; a blank slide written on by hand)

The page has no printed content. It is all handwriting, comparing the steps of linear
regression with logistic regression.

Ink, left, red: "Linear Reg." (underlined), then six numbered steps:

1. Initialize θs
2. α, ε, λ: tune hyperparameters
3. Calculate ŷ (Predict value)
4. MSE f(ŷ - y) (a double arrow points at this step)
5. min(J(θ)): adjust the weights ("gradient descent" written above, with an arrow to "adjust")
6. θj → θj - [ ] with a box after the minus sign holding a short word, probably "+ve / -ve"
   (not certain).

A curly bracket on the left groups steps 3 to 5 (the part that repeats).

Ink, right, green: "Log. Reg" (underlined twice). "Cross Entropy" circled, level with step 4
(in place of MSE). Under it, one under another: "GD", "Regularization", and "θj" with a
small mark after it (perhaps a star or superscript; not clear).

Picture: the handwritten outline of training (initialise, tune, predict, measure the error,
minimise, update) and the note that logistic regression swaps MSE for cross entropy and
keeps gradient descent and regularization. Worth keeping.

## Slide 31: Logistic regression cost function (cross entropy)

$$
\text{Cost}(h_\theta(x), y) =
\begin{cases}
-\log(h_\theta(x)) & \text{if } y = 1 \\
-\log(1 - h_\theta(x)) & \text{if } y = 0
\end{cases}
$$

If y = 1, ie., Actual Value Job Offered = 1 (blue label on the chart).

- $\text{Cost} = 0$ if $y = 1, h_\theta(x) = 1$
- But as $h_\theta(x) \to 0$, $\text{Cost} \to \infty$
- Captures intuition that if $h_\theta(x) = 0$ (predict $P(y = 1 \mid x; \theta) = 0$), but
  $y = 1$, we'll penalize learning algorithm by a very large cost.

Picture: a chart with "Cost" on the vertical axis and $h_\theta(x)$ on the horizontal axis,
from 0 ("Predicted Value Job Offered = 0") to 1 ("Predicted Value Job Offered = 1"). The
curve $-\log(h_\theta(x))$ starts very high near 0 and falls to zero at 1. Worth keeping.

Ink (red):

- Top left, a small table with columns "y", "ŷ" and "Cost" ("MSE" written above "Cost"):

  | y | ŷ | Cost |
  | --- | --- | --- |
  | 0 | 1 | (left blank) |
  | 1 | 1 | 0 |
  | 1 | 0 | 1 |

  An arrow points at the second row. The cost column gives the squared error (0 when right,
  1 when wrong), the most MSE can charge for a wrong 0/1 answer.
- An arrow at $-\log(h_\theta(x))$; $h_\theta(x)$ in that line, the "1" in "y = 1" and
  "Cost(" underlined.
- On the chart: "high" at the top of the cost axis and "low" near the bottom; "Plot of
  log(hθ(x))" written beside the curve; a dashed red line along the bottom ending in a mark
  at $h_\theta(x) = 1$. "Cost", "Offered = 1" and "Job Offered = 0" underlined.
- Bottom right: "[0 ≤ x ≤ 1]", then "log(1) = 0", "log(0.3) = - [ ]" and "log(.1) = - [ ]",
  with an empty box after each minus sign, the second drawn a little wider. The point: the
  log of a number between 0 and 1 is negative, and grows in size as the number gets smaller.

## Slide 32: Logistic regression cost function

$$
\text{Cost}(h_\theta(x), y) =
\begin{cases}
-\log(h_\theta(x)) & \text{if } y = 1 \\
-\log(1 - h_\theta(x)) & \text{if } y = 0
\end{cases}
$$

If y = 0, ie., Actual Value Job Offered = 0 (blue label on the chart).

Cost = 0; If y = 0 and $h_\theta(x) = 0$

Picture: the same axes as slide 31. The curve $-\log(1 - h_\theta(x))$ starts at zero at
$h_\theta(x) = 0$ and rises steeply towards a dashed vertical line at 1. Wrongly predicting
1 when the answer is 0 costs without limit. Worth keeping.

Ink (red): an arrow at the formula; "Cost", "−log", "(1 − hθ(x))" and "y = 0" underlined;
"y = 0" in the blue label underlined. A red dot at the origin and a mark at the top of the
curve near 1. A dashed red curve drawn to the left of the cost axis, falling from the top
down to the origin (no words with it). "hθ", the "1" on the axis and "= 1" underlined.

## Slide 33: Cost function

$$
J(\theta) = \frac{1}{m} \sum_{i=1}^{m} \text{Cost}(h_\theta(x^{(i)}), y^{(i)})
$$

$$
= -\frac{1}{m} \left[ \sum_{i=1}^{m} y^{(i)} \log h_\theta(x^{(i)}) + (1 - y^{(i)}) \log\left(1 - h_\theta(x^{(i)})\right) \right]
$$

To fit parameters $\theta$: Apply Gradient Descent Algorithm, $\min_\theta J(\theta)$

To make a prediction given new $x$:

Output: $h_\theta(x) = \dfrac{1}{1 + e^{-\theta^T x}}$

Picture: one chart with "cost" on the vertical axis and $h_\theta(x)$ from 0 to 1. A blue
curve ("If y = 1") falls from very high at 0 to zero at 1, with a blue dot at 1. A red
curve ("If y = 0") rises from zero at 0 (red dot) to very high at 1. The two halves of the
cost side by side. Worth keeping.

Ink (red): "class 0" and "class 1" written top right. "class 1" over the first term
($y^{(i)} \log h_\theta(x^{(i)})$) and "class 0" over the second term (underlined with an
arrow). "Cross Entropy" under the first term. $J(\theta)$ and
$\text{Cost}(h_\theta(x^{(i)}$ underlined. "convex curve" written beside the chart. "y = 0"
in the chart legend marked over and under.

## Slide 34: Gradient Descent Algorithm

$$
J(\theta) = -\frac{1}{m} \left[ \sum_{i=1}^{m} y^{(i)} \log\left(h_\theta(x^{(i)})\right) + (1 - y^{(i)}) \log\left(1 - h_\theta(x^{(i)})\right) \right]
$$

Goal: $\min_\theta J(\theta)$

Repeat {

$$
\theta_j := \theta_j - \alpha \frac{\partial}{\partial \theta_j} J(\theta)
$$

}

In a green box:

$$
\frac{\partial}{\partial \theta_j} J(\theta) = \frac{1}{m} \sum_{i=1}^{m} \left( h_\theta(x^{(i)}) - y^{(i)} \right) x_j^{(i)}
$$

Picture: none

## Slide 35: Gradient Descent Algorithm

Linear Regression (red heading)

Repeat {

$$
\theta_j := \theta_j - \alpha \frac{1}{m} \sum_{i=1}^{m} \left( h_\theta(x^{(i)}) - y^{(i)} \right) x_j^{(i)}
$$

}

In a red box: $h_\theta(x) = \theta^T x$

Logistic Regression (green heading)

Repeat {

$$
\theta_j := \theta_j - \alpha \frac{1}{m} \sum_{i=1}^{m} \left( h_\theta(x^{(i)}) - y^{(i)} \right) x_j^{(i)}
$$

}

In a green box: $h_\theta(x) = \dfrac{1}{1 + e^{-\theta^T x}}$

In a second green box (red text):
$h_\theta(x) = \dfrac{1}{1 + e^{-(\theta_0 + \theta_1 \, CGPA + \theta_2 \, IQ)}}$

The point: the update rule looks the same for both; only $h_\theta(x)$ differs.

Picture: none

## Slide 36: Formulation of the Gradient Descent equation for Logistic regression from its cross entropy loss function

Section divider: "Formulation of the Gradient Descent equation for Logistic regression from
its cross entropy loss function (Additional Reference for student's Self Reading)".

Ink (green): a tick before "Formulation"; "student's Self" underlined.

Picture: none

## Slide 37: Logistic regression GD derivation

- $\text{Cost}(h_\theta(x), y) = \begin{cases} -\log(h_\theta(x)) & \text{if } y = 1 \\ -\log(1 - h_\theta(x)) & \text{if } y = 0 \end{cases}$

(a blue arrow down to)

- $\text{Cost}(h_\theta(x), y) = -y \log(h_\theta(x)) - (1 - y) \log(1 - h_\theta(x))$

- If $y = 1$: $\text{Cost}(h_\theta(x), y) = -\log(h_\theta(x))$
- If $y = 0$: $\text{Cost}(h_\theta(x), y) = -\log(1 - h_\theta(x))$

The point: the two cases join into one formula, because one of the two terms is always
zero.

Picture: none

## Slide 38: Logistic regression GD derivation

In a red box: $h_\theta(x) = \dfrac{1}{1 + e^{-\theta^T x}}$

$$
\sigma(x) = \frac{1}{1 + e^{-x}}
$$

$$
\frac{d(\sigma(x))}{dx} = \frac{0 \cdot (1 + e^{-x}) - (1) \cdot (e^{-x} \cdot (-1))}{(1 + e^{-x})^2}
$$

$$
\frac{d(\sigma(x))}{dx} = \frac{e^{-x}}{(1 + e^{-x})^2} = \frac{1 - 1 + e^{-x}}{(1 + e^{-x})^2} = \frac{1 + e^{-x}}{(1 + e^{-x})^2} - \frac{1}{(1 + e^{-x})^2}
$$

$$
\frac{d(\sigma(x))}{dx} = \frac{1}{1 + e^{-x}} \cdot \left(1 - \frac{1}{1 + e^{-x}}\right) = \sigma(x)\left(1 - \sigma(x)\right)
$$

Ink (green): $\sigma(x)(1 - \sigma(x))$ underlined.

Picture: none

## Slide 39: STEP -1

Applying Chain rule and writing in terms of partial derivatives

$$
\frac{\partial J(\theta)}{\partial \theta_j} = -\frac{1}{m} \sum_{i=1}^{m} \left[ y^{(i)} \cdot \frac{1}{h_\theta(x^{(i)})} \cdot \frac{\partial h_\theta(x^{(i)})}{\partial \theta_j} \right]
+ \sum_{i=1}^{m} \left[ (1 - y^{(i)}) \cdot \frac{1}{1 - h_\theta(x^{(i)})} \cdot \frac{\partial \left(1 - h_\theta(x^{(i)})\right)}{\partial \theta_j} \right]
$$

$$
\frac{\partial J(\theta)}{\partial \theta_j} = -\frac{1}{m} \left( \sum_{i=1}^{m} \left[ y^{(i)} \cdot \frac{1}{h_\theta(x^{(i)})} \cdot \sigma(z)(1 - \sigma(z)) \cdot \frac{\partial (\theta^T x)}{\partial \theta_j} \right]
+ \sum_{i=1}^{m} \left[ (1 - y^{(i)}) \cdot \frac{1}{1 - h_\theta(x^{(i)})} \cdot \left(-\sigma(z)(1 - \sigma(z))\right) \cdot \frac{\partial (\theta^T x)}{\partial \theta_j} \right] \right)
$$

Here $z = \theta^T x$, so $h_\theta(x) = \sigma(z)$. In the first line as printed the
$-\frac{1}{m}$ has no bracket around both sums; in the second line an opening bracket after
$-\frac{1}{m}$ and a closing one at the end put both sums inside it.

Picture: none

## Slide 40: STEP -2

- Evaluating the partial derivative using the pattern of the derivative of the sigmoid
  function.

The first formula repeats the second line of slide 39. Then:

$$
\frac{\partial J(\theta)}{\partial \theta_j} = -\frac{1}{m} \left( \sum_{i=1}^{m} \left[ y^{(i)} \frac{1}{h_\theta(x^{(i)})} h_\theta(x^{(i)}) \left(1 - h_\theta(x^{(i)})\right) \cdot x_j^{(i)} \right]
+ \sum_{i=1}^{m} \left[ (1 - y^{(i)}) \cdot \frac{1}{1 - h_\theta(x^{(i)})} \cdot \left(-h_\theta(x^{(i)})\left(1 - h_\theta(x^{(i)})\right)\right) \cdot x_j^{(i)} \right] \right)
$$

(The slide writes $x_j^{i}$ for $x_j^{(i)}$.) The slide stops here. Cancelling and
collecting terms gives the boxed result on slide 34,
$\frac{1}{m} \sum_{i=1}^{m} (h_\theta(x^{(i)}) - y^{(i)}) x_j^{(i)}$; that last step is
not shown.

Picture: none

## Slide 41: Application of Logistic Regression & Problem Types

Section divider. Only the title "Application of Logistic Regression & Problem Types" (dark
red).

Picture: none

## Slide 42: Example: Sentiment Analysis, With Engineered features

Title: "Example: Sentiment Analysis" in black, "With Engineered features" in red. A blue
label "Sentiment Features".

Picture: a short movie review of 66 words (typed in a serif face), with words circled in
colour and joined by dashed lines to feature values. The review says the film is hokey,
has virtually no surprises and second-rate writing, yet was enjoyable: the cast is great,
the music a nice touch, and the writer wanted to get up and dance. Circled words:

- orange (negative lexicon): "hokey", "second-rate", joined to $x_2 = 2$;
- grey: "no", joined to $x_3 = 1$;
- yellow-green (positive lexicon): "enjoyable", "great", "nice", joined to $x_1 = 3$;
- purple (pronouns): "I", "me", "you", joined to $x_4 = 3$.

Also shown, with no lines: $x_5 = 0$ and $x_6 = 4.19$. Worth keeping.

| Var | Definition | Value in Fig. 5.2 |
| --- | --- | --- |
| $x_1$ | count(positive lexicon $\in$ doc) | 3 |
| $x_2$ | count(negative lexicon $\in$ doc) | 2 |
| $x_3$ | 1 if "no" $\in$ doc, 0 otherwise | 1 |
| $x_4$ | count(1st and 2nd pronouns $\in$ doc) | 3 |
| $x_5$ | 1 if "!" $\in$ doc, 0 otherwise | 0 |
| $x_6$ | log(word count of doc) | $\ln(66) = 4.19$ |

"Fig. 5.2" refers to a figure in the source book; the slide does not name the book.

## Slide 43: (blank)

Only the header graphic and the coloured rules. No title, no content.

Picture: none

## Slide 44: Classifying sentiment using logistic regression

Suppose $w = [2.5, -5.0, -1.2, 0.5, 2.0, 0.7]$, $b = 0.1$

$$
\begin{aligned}
p(+ \mid x) = P(Y = 1 \mid x) &= \sigma(w \cdot x + b) \\
&= \sigma([2.5, -5.0, -1.2, 0.5, 2.0, 0.7] \cdot [3, 2, 1, 3, 0, 4.19] + 0.1) \\
&= \sigma(.833) \\
&= 0.70
\end{aligned}
$$

$$
\begin{aligned}
p(- \mid x) = P(Y = 0 \mid x) &= 1 - \sigma(w \cdot x + b) \\
&= 0.30
\end{aligned}
$$

The vector $[3, 2, 1, 3, 0, 4.19]$ is the feature values from slide 42. (Check:
$7.5 - 10 - 1.2 + 1.5 + 0 + 2.933 + 0.1 = 0.833$, and $\sigma(0.833) \approx 0.697$.)

Picture: none

## Slide 45: Logistic Regression, Fit a Model, Apply Gradient Descent

| CGPA | IQ | IQ (grey) | Job Offered |
| --- | --- | --- | --- |
| 5.5 | 6.7 | 100 | 1 |
| 5 | 7 | 105 | 0 |
| 8 | 6 | 90 | 1 |
| 9 | 7 | 105 | 1 |
| 6 | 8 | 120 | 0 |
| 7.5 | 7.3 | 110 | 0 |

The third column is greyed out on the slide. Its values divided by 15 give the second
column (100/15 = 6.7, 90/15 = 6, 120/15 = 8), so the second column looks like IQ rescaled.
The slide does not say so.

Hyper parameters:

- Learning Rate = 0.3
- Initial Weights = (0.5, 0.5, 0.5)
- Regularization Constant = 0

$\theta^T X = 0.5 + 0.5\,CGPA + 0.5\,IQ$

$$
h_\theta(x) = \frac{1}{1 + e^{-\theta^T x}}, \qquad
h_\theta(x) = \frac{1}{1 + e^{-(0.5 + 0.5\,CGPA + 0.5\,IQ)}}
$$

$$
\theta_0 := \theta_0 - 0.3 \frac{1}{6} \sum_{i=1}^{6} \left( h_\theta(x^{(i)}) - y^{(i)} \right) (1)
$$

$$
\theta_{CGPA} := \theta_{CGPA} - 0.3 \frac{1}{6} \sum_{i=1}^{6} \left( h_\theta(x^{(i)}) - y^{(i)} \right) x_{CGPA}^{(i)}
$$

$$
\theta_{IQ} := \theta_{IQ} - 0.3 \frac{1}{6} \sum_{i=1}^{6} \left( h_\theta(x^{(i)}) - y^{(i)} \right) x_{IQ}^{(i)}
$$

Approx. ("Approx." in red): New weights $\theta_0 = 0.4$, $\theta_{1=CGPA} = -0.4$,
$\theta_{2=IQ} = -0.6$.

(Check, using the rescaled IQ column: with all weights 0.5, every $h_\theta(x)$ is close to
1, so the errors are about 1 for the three rows with Job Offered = 0 and about 0 for the
rest. One step gives $\theta_0 \approx 0.35$, $\theta_{CGPA} \approx -0.43$,
$\theta_{IQ} \approx -0.62$, which round to the slide's values.)

Picture: the table is typed above; nothing more in the picture.

## Slide 46: Logistic Regression, Inference & Interpretation

The same table as slide 45.

Assume: $0.4 + 0.3\,CGPA - 0.45\,IQ$

Predict the Job offered for a candidate: (5, 6)

- $h(x) = 0.31$
- Y-Predicted = 0 / No

(Check: $0.4 + 1.5 - 2.7 = -0.8$ and $\sigma(-0.8) \approx 0.31$, below 0.5, so 0.)

Note: The exponential function of the regression coefficient ($e^{w\text{-}cpga}$, as
printed; cgpa meant) is the odds ratio associated with a one-unit increase in the cgpa.

+ The odd of being offered with job increase by a factor of 1.35 for every unit increase in
  the CGPA [np.exp(model.params)]

($e^{0.3} \approx 1.35$, the CGPA weight of the assumed model.)

Picture: none

## Slide 47: Regularization

Section divider. Title "Regularization" (dark red).

Note: This topic is already covered in the module 3 and the implementation remains the
same. **Only one points added here w.r.t interpretation for logistic regression**

Picture: none

## Slide 48: Ways to Control Overfitting, Interpretation of Hyper parameter

- Regularization

$$
Loss(S) = \sum_{i}^{n} Loss(\hat{y}_i, y_i) + \alpha \sum_{j}^{\#Weights} |\theta_j|
$$

Note: The hyperparameter controlling the regularization strength of a Scikit-Learn
LogisticRegression model is not alpha (as in other linear models), but its inverse: C. The
higher the value of C, the less the model is regularized.

Picture: none

## Slide 49: Evaluation of Classifiers, Using Another Example

Section divider. "Evaluation of Classifiers" (dark red), "Using Another Example" (red).

Picture: none

## Slide 50: Evaluation of Classification Model (Confusion Matrix)

Training data:

| Mileage (in kmpl) | Car Price (in cr) |
| --- | --- |
| 9.8 | High |
| 9.12 | Low |
| 9.5 | High |
| 10 | Low |
| .... | ... |

Confusion matrix (actual class in rows, predicted class in columns):

| | Predicted: Class = Low | Predicted: Class = High |
| --- | --- | --- |
| Actual: Class = Low | a (TP) | b (FN) |
| Actual: Class = High | c (FP) | d (TN) |

$$
\text{Accuracy} = \frac{a + d}{a + b + c + d} = \frac{TP + TN}{TP + TN + FP + FN}
$$

Unseen Data:

| Mileage (in kmpl) | Car Price (in cr) |
| --- | --- |
| 7.5 | High |
| 10 | Low |
| .... | ..... |

Most effective when the class distribution is relatively balanced (blue).

Model 1:
$$
\text{CarPrice} = \frac{1}{1 + e^{-8.5 + 0.5\,\text{Mileage} - 1.5\,\text{Mileage}^2}}
$$
Accuracy: 99%

Model 2:
$$
\text{CarPrice} = \frac{1}{1 + e^{5.5 - 1.5\,\text{Mileage}}}
$$
Accuracy: 50%

Class Low is the positive class here (its correct predictions are TP).

Picture: the tables are typed above; nothing more in the picture.

## Slide 51: (blank)

Only the header graphic and the coloured rules. No title, no content.

Picture: none

## Slide 52: Evaluation of Classification Model (Confusion Matrix)

Two confusion matrices, side by side (actual class in rows, predicted in columns).

Left (Model 1):

| | Predicted: Class = Low | Predicted: Class = High |
| --- | --- | --- |
| Actual: Class = Low | 0 (TP) | 10 (FN) |
| Actual: Class = High | 0 (FP) | 990 (TN) |

Right (Model 2):

| | Predicted: Class = Low | Predicted: Class = High |
| --- | --- | --- |
| Actual: Class = Low | 10 (TP) | 0 (FN) |
| Actual: Class = High | 500 (FP) | 490 (TN) |

$$
\text{Accuracy} = \frac{a + d}{a + b + c + d} = \frac{TP + TN}{TP + TN + FP + FN}
$$

If a model predicts everything to be class NO, accuracy is 990/1000 = 99 %. This is
misleading (red) because this trivial model does not detect any class YES example.
Detecting the rare class (red) is usually more interesting (e.g., frauds, intrusions,
defects, etc).

Which model is better? (red)

Model 1 and Model 2 formulas as on slide 50, with Accuracy: 99% and Accuracy: 50%.

(Check: left, (0 + 990)/1000 = 99%; right, (10 + 490)/1000 = 50%. The text says class
NO and YES; in the tables, YES is the rare class Low, 10 of 1000 cars, and NO is High.)

Picture: the tables are typed above; nothing more in the picture.

## Slide 53: Evaluation of Classification Model (Confusion Matrix)

The letter confusion matrix again:

| | Predicted: Class = Low | Predicted: Class = High |
| --- | --- | --- |
| Actual: Class = Low | a (TP) | b (FN) |
| Actual: Class = High | c (FP) | d (TN) |

$$
\text{Accuracy} = \frac{TP + TN}{TP + FN + FP + TN}
$$

$$
\text{ErrorRate} = 1 - \text{accuracy}
$$

$$
\text{Precision} = \text{Positive Predictive Value} = \frac{TP}{TP + FP}
$$

$$
\text{Recall} = \text{Sensitivity} = \text{TP Rate} = \frac{TP}{TP + FN}
$$

$$
\text{Specificity} = \text{TN Rate} = \frac{TN}{TN + FP}
$$

$$
\text{FP Rate} = \alpha = \frac{FP}{TN + FP} = 1 - \text{specificity}
$$

$$
\text{FN Rate} = \beta = \frac{FN}{FN + TP} = 1 - \text{sensitivity}
$$

$$
\text{Power} = \text{sensitivity} = 1 - \beta
$$

The F-score (also known as the F1 score or F-measure, combines precision and recall into a
single score. F1-score is a better metric when there are imbalanced classes (More on this
in upcoming slides) (red).

F-score = 2 * (precision * recall) / (precision + recall), that is

$$
F_1 = \frac{2 \cdot \text{precision} \cdot \text{recall}}{\text{precision} + \text{recall}}
$$

Picture: none

## Slide 54: (blank)

Only the header graphic and the coloured rules. No title, no content.

Picture: none

**Pictures worth keeping:** 29 (non-convex and convex cost curves, with the ink naming
cross entropy and MSE), 30 (the handwritten training steps, linear against logistic
regression), 31 (cost curve for y = 1, with the ink table of y, ŷ and cost and the log
values), 32 (cost curve for y = 0), 33 (both cost curves on one chart), 42 (the review with
circled words joined to feature values). Slide 28 has a small hand-drawn bowl with its
minimum marked, of minor value. The tables on 45, 46, 50, 52 and 53 are typed in full
above, so their pictures add nothing.

# Slides 55 to 80: Machine Learning, CS5 & CS6 Classification

Typed out from `slides.pdf` ("CS5 & CS6 Classification", 80 pages, one slide per page),
pages 55 to 80. Each page was looked at as a picture 1600 px wide
(`slides/slide-NN.png`, kept only for the slides listed under "Pictures worth keeping").

Notes on this copy:

- Every slide carries the header graphic with the words "innovate, achieve, lead". It is
  not repeated below. Most slides in this range have no footer text; slides 60 and 65 have
  "BITS Pilani, Deemed to be University under Section 3 of UGC Act, 1956", slides 66 and 74
  have "BITS Pilani", slide 73 has "BITS Pilani, Pilani Campus". They are left out.
- Slides 67, 68 and 75 print a page number in the corner. It is left out.
- No slide in this range carries the lecturer's ink. Slides 70 and 71 each carry a
  photograph of a handwritten notebook page (a worked example), pasted into the slide. It is
  typed out under `Ink (notebook photo):`.
- The embedded text misses the confusion-matrix figures, the formulas and the tables drawn
  as pictures. Everything below was checked against the page pictures.
- Slide 73 is one blurry picture in the PDF; it has no embedded text.
- Where a number printed on a slide does not agree with its own table, this is said in a
  note under the slide. The printed number is kept.

## Slide 55: Which Classifier is better? (Low Skew Case)

Three classifiers, T1, T2 and T3, on the same test set: 100 actual Yes and 100 actual No.
Rows are the actual class, columns the predicted class.

T1:

| Actual \ Predicted | Class=Yes | Class=No |
| --- | --- | --- |
| Class=Yes | 50 | 50 |
| Class=No | 1 | 99 |

Precision (p) = 0.98, TPR = Recall (r) = 0.5, FPR = 0.01, TPR/FPR = 50, F - measure = 0.66

T2:

| Actual \ Predicted | Class=Yes | Class=No |
| --- | --- | --- |
| Class=Yes | 99 | 1 |
| Class=No | 10 | 90 |

Precision (p) = 0.9, TPR = Recall (r) = 0.99, FPR = 0.1, TPR/FPR = 9.9, F - measure = 0.94

T3:

| Actual \ Predicted | Class=Yes | Class=No |
| --- | --- | --- |
| Class=Yes | 99 | 1 |
| Class=No | 1 | 99 |

Precision (p) = 0.99, TPR = Recall (r) = 0.99, FPR = 0.01, TPR/FPR = 99, F - measure = 0.99

Picture: none beyond the three tables, typed above.

## Slide 56: Which Classifier is better? (Medium Skew Case)

The same three classifiers, now with 100 actual Yes and 1,000 actual No (ten times as many
negatives). The Yes row of each table is unchanged; the No row is ten times larger.

T1:

| Actual \ Predicted | Class=Yes | Class=No |
| --- | --- | --- |
| Class=Yes | 50 | 50 |
| Class=No | 10 | 990 |

Precision (p) = 0.83, TPR = Recall (r) = 0.5, FPR = 0.01, TPR/FPR = 50, F - measure = 0.62

T2:

| Actual \ Predicted | Class=Yes | Class=No |
| --- | --- | --- |
| Class=Yes | 99 | 1 |
| Class=No | 100 | 900 |

Precision (p) = 0.5, TPR = Recall (r) = 0.99, FPR = 0.1, TPR/FPR = 9.9, F - measure = 0.66

T3:

| Actual \ Predicted | Class=Yes | Class=No |
| --- | --- | --- |
| Class=Yes | 99 | 1 |
| Class=No | 10 | 990 |

Precision (p) = 0.9, TPR = Recall (r) = 0.99, FPR = 0.01, TPR/FPR = 99, F - measure = 0.94

Picture: none beyond the three tables.

## Slide 57: Which Classifier is better? (High Skew Case)

The same three classifiers, now with 100 actual Yes and 10,000 actual No.

T1:

| Actual \ Predicted | Class=Yes | Class=No |
| --- | --- | --- |
| Class=Yes | 50 | 50 |
| Class=No | 100 | 9900 |

Precision (p) = 0.3, TPR = Recall (r) = 0.5, FPR = 0.01, TPR/FPR = 50, F - measure = 0.375

T2:

| Actual \ Predicted | Class=Yes | Class=No |
| --- | --- | --- |
| Class=Yes | 99 | 1 |
| Class=No | 1000 | 9000 |

Precision (p) = 0.09, TPR = Recall (r) = 0.99, FPR = 0.1, TPR/FPR = 9.9, F - measure = 0.165

T3:

| Actual \ Predicted | Class=Yes | Class=No |
| --- | --- | --- |
| Class=Yes | 99 | 1 |
| Class=No | 100 | 9900 |

Precision (p) = 0.5, TPR = Recall (r) = 0.99, FPR = 0.01, TPR/FPR = 99, F - measure = 0.66

Across slides 55 to 57, TPR, FPR and TPR/FPR stay the same for each classifier while
precision and the F-measure fall as the negatives grow.

Note: for T1 here, precision is $50/150 = 0.33$, printed as 0.3. The printed F-measure
0.375 comes from 0.3; with 0.33 it is $2 \cdot 0.33 \cdot 0.5 / (0.33 + 0.5) = 0.4$. The
other values on slides 55 to 57 agree with their tables (rounded down to two places).

Picture: none beyond the three tables.

## Slide 58: Which Model should you use?

| | False Positive Rate | False Negative Rate |
| --- | --- | --- |
| Model 1 | 41% | 3% |
| Model 2 | 5% | 25% |

Mistakes have different costs:

- Disease Screening: LOW FN Rate
- Spam filtering: LOW FP Rate

Conservative vs Aggressive settings:

- The same application might need multiple tradeoffs

Picture: none

## Slide 59: ROC (Receiver Operating Characteristic)

- A graphical approach for displaying trade-off between detection rate and false alarm rate
- Developed in 1950s for signal detection theory to analyze noisy signals
- ROC curve plots TPR against FPR
  - Performance of a model represented as a point in an ROC curve

(in red) (TPR,FPR):

- (0,0): declare everything to be negative class
- (1,1): declare everything to be positive class
- (1,0): ideal
- Diagonal line:
  - Random guessing
  - Below diagonal line:
    - prediction is opposite of the true class

Picture: an ROC chart. Horizontal axis "False Positive", 0 to 1; vertical axis "True
Positive", 0 to 1. A red curve bows up towards the top left corner: it rises steeply from
(0, 0), passes about 0.75 at a false positive rate of 0.3, and reaches 1 near 0.95. A blue
straight line runs along the diagonal from (0, 0) to (1, 1) (random guessing). Worth
keeping.

## Slide 60: Receiver Operating Characteristic (ROC) Curve

- ROC curve plots TPR and FPR, to graphically represent their trade-off
- AUC represents degree or measure of separability. It tells how much model is capable of
  distinguishing between classes.
  - Higher the AUC, better the model is at predicting
- Area Under Curve (AUC) of ROC: evaluates model performance on average
  - AUC of ROC = 1, for a perfect model
  - AUC of ROC = 0.5, if the model is random
- For model comparison, AUC of ROC should be larger for the model to be superior or better
  performing

Usage

- Threshold selection
- Performance assessment
- Classifier comparison

(The word "average" is hidden behind the small chart on the slide; it is in the embedded
text.)

Picture: two small charts.

- Top right: axes "TPR" (vertical) and "FPR" (horizontal). A green curve labelled "ROC"
  rises steeply and then runs close to the top edge; the area under it is shaded grey and
  labelled "AOC" (as printed, for AUC). A dashed diagonal runs corner to corner.
- Bottom: vertical axis "Sensitivity (true positive rate)", horizontal axis "1 -
  specificity (false positive rate)". Two curves: "Test A" hugs the top left corner; "Test
  B" rises more slowly and lies below it. Test A is the better test.

Worth keeping.

## Slide 61: ROC Curve Example

- 1-dimensional data set containing 2 classes (positive and negative)
- Any points located at x > t is classified as positive

At threshold t:

TPR=0.5, FNR=0.5, FPR=0.12, TNR=0.88

Picture: two charts side by side, joined by a dotted arrow.

- Left: two bell curves over x from -20 to 20 (vertical axis 0 to 0.016). "Negative Class"
  (blue, dashed) peaks near x = -3; "Positive Class" (red, solid) peaks near x = 3. They
  overlap between about -5 and 10. A dashed vertical line marks the threshold t at about
  x = 3, the peak of the positive curve, so half the positives lie to its right (TPR 0.5)
  and only the right tail of the negatives does (FPR 0.12).
- Right: the ROC chart of slide 59 (axes "False Positive" and "True Positive", red curve,
  blue diagonal). A dotted arrow runs from "At threshold t" to the point on the red curve
  near (0.12, 0.5). Moving t traces out the whole curve.

Worth keeping.

## Slide 62: How to Construct an ROC curve

| Instance | Score | True Class |
| --- | --- | --- |
| 1 | 0.95 | + |
| 2 | 0.93 | + |
| 3 | 0.87 | - |
| 4 | 0.85 | - |
| 5 | 0.85 | - |
| 6 | 0.85 | + |
| 7 | 0.76 | - |
| 8 | 0.53 | + |
| 9 | 0.43 | - |
| 10 | 0.25 | + |

- Use a classifier that produces a continuous-valued score for each instance
  - The more likely it is for the instance to be in the + class, the higher the score
- Sort the instances in decreasing order according to the score
- Apply a threshold at each unique value of the score
- Count the number of TP, FP, TN, FN at each threshold
  - $\text{TPR} = \dfrac{TP}{TP + FN}$
  - $\text{FPR} = \dfrac{FP}{FP + TN}$

Picture: none beyond the table.

## Slide 63: How to construct an ROC curve

The worked table, one column per threshold (an instance is called + when its score is at
least the threshold). The Class row gives the true class of the instance at that score.

| Class | + | - | + | - | - | - | + | - | + | + | |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Threshold >= | 0.25 | 0.43 | 0.53 | 0.76 | 0.85 | 0.85 | 0.85 | 0.87 | 0.93 | 0.95 | 1.00 |
| TP | 5 | 4 | 4 | 3 | 3 | 3 | 3 | 2 | 2 | 1 | 0 |
| FP | 5 | 5 | 4 | 4 | 3 | 2 | 1 | 1 | 0 | 0 | 0 |
| TN | 0 | 0 | 1 | 1 | 2 | 3 | 4 | 4 | 5 | 5 | 5 |
| FN | 0 | 1 | 1 | 2 | 2 | 2 | 2 | 3 | 3 | 4 | 5 |
| TPR | 1 | 0.8 | 0.8 | 0.6 | 0.6 | 0.6 | 0.6 | 0.4 | 0.4 | 0.2 | 0 |
| FPR | 1 | 1 | 0.8 | 0.8 | 0.6 | 0.4 | 0.2 | 0.2 | 0 | 0 | 0 |

Arrows point to the TPR and FPR rows (the two numbers plotted). The instance table of slide
62 is repeated at the bottom right.

Note: the table gives the three tied scores of 0.85 a column each, although slide 62 says
to apply a threshold at each unique score.

ROC Curve:

Picture: the ROC curve drawn from the table. Horizontal axis FPR, vertical axis TPR, both 0
to 1. A red staircase with dots at (0, 0.2), (0, 0.4), (0.2, 0.4), (0.2, 0.6), (0.4, 0.6),
(0.6, 0.6), (0.8, 0.6), (0.8, 0.8), (1, 0.8) and (1, 1): each + moves the line up, each -
moves it right. A blue diagonal from (0, 0) to (1, 1) for comparison; the staircase lies
above it except where it touches at (0.6, 0.6) and (0.8, 0.8). Worth keeping.

## Slide 64: Using ROC for Model Comparison

- No model consistently outperforms the other
  - $M_1$ is better for small FPR
  - $M_2$ is better for large FPR
- Area Under the ROC curve (AUC)
  - Ideal:
    - Area = 1
  - Random guess:
    - Area = 0.5

Picture: an ROC chart, horizontal axis "False Positive Rate", vertical axis "True Positive
Rate", both 0 to 1. $M_1$ (red, solid) jumps to about 0.5 by FPR 0.1, then climbs slowly
and falls below the diagonal near FPR 0.85. $M_2$ (blue, dash-dot) starts near the
diagonal, rises steeply after FPR 0.1, crosses $M_1$ near (0.37, 0.65), and reaches about
0.95 by FPR 0.6. A black dashed diagonal marks random guessing. The two curves cross, so
which model is better depends on the FPR one can accept. Worth keeping.

## Slide 65: Example

The table below shows the probability value (column 3) returned by a probabilistic
classifier for each of the 10 tuples in a test set, sorted by decreasing probability order.
The corresponding ROC is given on right hand side.

| Tuple # | Class | Prob. | TP | FP | TN | FN | TPR | FPR |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | P | 0.90 | 1 | 0 | 5 | 4 | 0.2 | 0 |
| 2 | P | 0.80 | 2 | 0 | 5 | 3 | 0.4 | 0 |
| 3 | N | 0.70 | 2 | 1 | 4 | 3 | 0.4 | 0.2 |
| 4 | P | 0.60 | 3 | 1 | 4 | 2 | 0.6 | 0.2 |
| 5 | P | 0.55 | 4 | 1 | 4 | 1 | 0.8 | 0.2 |
| 6 | N | 0.54 | 4 | 2 | 3 | 1 | 0.8 | 0.4 |
| 7 | N | 0.53 | 4 | 3 | 2 | 1 | 0.8 | 0.6 |
| 8 | N | 0.51 | 4 | 4 | 1 | 1 | 0.8 | 0.8 |
| 9 | P | 0.50 | 5 | 4 | 0 | 1 | 1.0 | 0.8 |
| 10 | N | 0.40 | 5 | 5 | 0 | 0 | 1.0 | 1.0 |

Note: row 9 prints TN = 0 and FN = 1. With five P and five N, after tuple 9 it should be
TN = 1 and FN = 0 (TP + FN must stay 5). The TPR and FPR of the row are right.

Picture: the ROC for this table. Horizontal axis "False positive rate (FPR)", vertical axis
"True positive rate (TPR)", both 0.0 to 1.0. A dashed staircase labelled "ROC" with dots,
running (0, 0) to (0, 0.4), across to (0.2, 0.4), up to (0.2, 0.8), across to (0.8, 0.8),
up to (0.8, 1.0) and across to (1.0, 1.0). A solid line labelled "Convex hull" joins
(0, 0.4), (0.2, 0.8) and (0.8, 1.0) over the top of the staircase. A diagonal labelled
"Random guessing". Worth keeping.

## Slide 66: Common Issues in Classifiers

Section divider. Only the title "Common Issues in Classifiers" (dark red), and a small red
dash below it.

Picture: none

## Slide 67: Sigmoid Function

(The title is as printed; the slide is about class imbalance.)

- The main class of interest is **rare** (in red).
- The data set distribution reflects a significant majority of the negative class (in red:
  Eg., Job Offered = Yes/1) and a minority positive class (in red: Eg., Job Offered = No/0)
- For Another Example,
  - fraud detection applications, the class of interest (or positive class) is "fraud,"
  - medical tests, there may be a rare class, such as "cancer"
- **Accuracy might not be a good option** for measuring performance in case of class
  imbalance problem

Picture: none

## Slide 68: Solution to Class Imbalance

- Generate Synthetic Samples
- New samples based on the distances between the point and its nearest neighbors E.g.
  Synthetic Minority Oversampling Technique, or SMOTE class in sklearn (the last words in
  red)
- Change the performance metric : Use Recall, Precision or ROC curves instead of accuracy
- Try different algorithms : Some algorithms as Support Vector Machines and Tree-Based
  algorithms may work better with imbalanced classes. We will discuss these post mid term

(SMOTE lives in the separate `imbalanced-learn` package, not in scikit-learn itself; the
slide says sklearn.)

Picture: none

## Slide 69: Linear Regression: Exercises

Fit a linear regression. Show only the first iteration of Gradient descent algorithm using
learning rate of **0.02** for the following data , if the Relative Risk of Coronary Heart
Disease is believed to be only linearly dependent on BMI as well as Diastolic Pressure.
Assume the intercept of the regression model as **5** and the slope of independent
variables as **-0.03 (negative)**.

| Patient | Systolic Pressure mm Hg | Diastolic Pressure mm Hg | BMI | Waist Circumference Threshold cm | RR-CHD (Relative Risk of Coronary Heart Disease) |
| --- | --- | --- | --- | --- | --- |
| 1 | 140 | 80 | 35 | 100 | 1.81 |
| 2 | 120 | 80 | 25 | 80 | 1.22 |
| 3 | 130 | 100 | 30 | 60 | 1.71 |

$$\theta_j \leftarrow \theta_j - \alpha \frac{1}{n} \sum_{i=1}^{n} \left( h_\theta\left(x^{(i)}\right) - y^{(i)} \right) x_j^{(i)}$$

(A line of text above the table is cut off at the top of the picture and cannot be read.)

Picture: none beyond the table and the formula.

## Slide 70: Linear Regression: Exercises

The table and the update formula of slide 69, moved to the left.

Ink (notebook photo), headed "Linear Regression : Gradient descent":

Example:

| | $x_1$ | $x_2$ | $y$ |
| --- | --- | --- | --- |
| 1 | 80 | 35 | 1.81 |
| 2 | 80 | 25 | 1.22 |
| 3 | 100 | 30 | 1.71 |

$\theta_0 = 5$, $\theta_1 = \theta_2 = -0.03$, $\alpha = 0.02$

$$\hat{y}_1 = 5 + (-0.03 \times 35) + (-0.03 \times 80) = 5 - 1.05 - 2.4 = 1.55$$

$$\hat{y}_2 = 5 - 0.03 \times 25 - 0.03 \times 80 = 1.85$$

$$\hat{y}_3 = 5 - 0.03 \times 30 - 0.03 \times 100 = 1.10$$

Error $= \hat{y} - y$

- 1st record $= 1.55 - 1.81 = -0.26$
- 2nd record $= 1.85 - 1.22 = 0.63$
- 3rd record $= 1.10 - 1.71 = -0.61$

Here $x_1$ is the diastolic pressure and $x_2$ the BMI. The arithmetic checks out.

Picture: the handwritten worked example: predictions and errors for the first step of
gradient descent. Worth keeping.

## Slide 71: Linear Regression: Exercises

The table and the update formula of slide 69 again, on the left.

Ink (notebook photo), headed "Gradient Descent":

$$\theta_0 = \theta_0 - \frac{1}{3} \alpha \sum (\hat{y} - y) \times 1 = 5 - \frac{1}{3} \times 0.02 \, [-0.26 + 0.63 - 0.61] = 5.0016$$

$$\theta_1 = \theta_1 - \frac{1}{3} \alpha \sum (\hat{y} - y)\, x_1 = -0.03 - \frac{1}{3} \times 0.02 \, [-0.26 \times 35 + 0.63 \times 25 - 0.61 \times 30] = 0.0476$$

$$\theta_2 = \theta_2 - \frac{1}{3} \alpha \sum (\hat{y} - y)\, x_2 = -0.03 - \frac{1}{3} \times 0.02 \, [-0.26 \times 80 + 0.63 \times 80 - 0.61 \times 100] = 0.1793$$

Each result is underlined.

Notes on the handwriting:

- On this page $\theta_1$ is multiplied by the BMI (35, 25, 30) and $\theta_2$ by the
  diastolic pressure (80, 80, 100), the other way round from the $x_1$, $x_2$ headings on
  slide 70. Both slopes start at -0.03, so the predictions are not affected; it only
  decides which slope belongs to which feature.
- In the $\theta_2$ line, "0.63" looks like "0.68"; the result 0.1793 comes from 0.63.
- Checking: the bracket for $\theta_1$ is $-11.65$, giving $-0.03 + 0.0777 = 0.0477$
  (written 0.0476); the bracket for $\theta_2$ is $-31.4$, giving $0.1793$; the bracket for
  $\theta_0$ is $-0.24$, giving $5.0016$.

Picture: the handwritten update of all three parameters, one step. Worth keeping.

## Slide 72: Logistic Regression: Additional Practice Exercises

| CGPA | IQ | IQ | Job Offered |
| --- | --- | --- | --- |
| 5.5 | 6.7 | 100 | 1 |
| 5 | 7 | 105 | 0 |
| 8 | 6 | 90 | 1 |
| 9 | 7 | 105 | 1 |
| 6 | 8 | 120 | 0 |
| 7.5 | 7.3 | 110 | 0 |

(The third column, a second "IQ" on the raw scale, is greyed out: the exercise uses the
scaled IQ in the second column.)

Hyper parameters:

- Learning Rate = 0.8
- Initial Weights = (-0.1, 0.2, -0.5)
- Regularization Constant = 10

For this similar problem discussed in class note that the hyper parameters are different

1. Formulate the gradient descent update equations for this problem
2. Repeat the GD for two iterations
3. Find the Loss at every iterations and interpret your observation
4. Using the results of second iteration answer below questions:
   a) Interpret the influence of the CGPA in the response variable
   b) Predict if a new candidates with IQ=5 and CGPA = 9 will be offered job or not?
5. Repeat the steps 2 to 4 by using stochastic gradient descent instead of batch gradient
   descent for 4 iterations. (Take any random sample from among 6 instances for these 4
   iterations)

Picture: none beyond the table.

## Slide 73: Evaluation of Classifiers: Additional Practice Exercises

Given below is a confusion matrix for medical data where the class values are yes and no
for a class label attribute, cancer. Answer the following questions.

| Classes | yes | no | Total | Recognition (%) |
| --- | --- | --- | --- | --- |
| yes | 90 | 210 | 300 | 30.00 |
| no | 140 | 9560 | 9700 | 98.56 |
| Total | 230 | 9770 | 10,000 | 96.40 |

Caption: Confusion matrix for the classes cancer = yes and cancer = no.

1. Calculate the Precision , Recall, F-Score, Error-rate, F-Score
2. Brainstorm on the use case / scenarios w.r.t given example, where precision is preferred
   over recall.
3. Brainstorm on the use case / scenarios w.r.t given example, where recall is preferred
   over precision.

Notes: rows are the actual class, columns the predicted class. "F-Score" appears twice in
question 1, as printed. The overall recognition is $(90 + 9560) / 10000 = 96.50\%$; the
table prints 96.40.

The whole slide is one blurry picture; every word above was read from it.

Picture: none beyond the table.

## Slide 74: Types of Classification Based on the Output Labels

Section divider. Only the title (dark red).

Picture: none

## Slide 75: Types of Classification

Output Labels (in red, split across the title bar)

- Target Concept

Two columns, headed "Multi Class" and "Binary".

Picture: two scatter charts, each with axes $x_1$ and $x_2$.

- Multi Class: three groups of points: orange squares at the top left, blue triangles at
  the bottom left, blue crosses outlined in red on the right. Below it "Enjoy Sports", a
  sports logo with arrows to three labels: YES, NO, MAYBE.
- Binary: two groups: blue circles at the lower left, red crosses at the upper right. Below
  it "Spam Classifier", an envelope with an @ sign and arrows to two labels: SPAM and HAM.

Worth keeping.

## Slide 76: Prediction: Multi class Classification

One Vs All Strategy(one-vs-rest) (in red)

Class 1: triangle. Class 2: square. Class 3: cross.

$$h_\theta^{(i)}(x) = P(y = i \mid x; \theta) \quad (i = 1, 2, 3)$$

$$\text{For input } x \text{ predict: } \max_i \, h_\theta^{(i)}(x)$$

Note: Scikit-Learn detects when you try to use a binary classification algorithm for a
multi-class classification task, and it automatically runs OvA (except for SVM classifiers
for which it uses OvO)

Picture: on the left, the three-class scatter of slide 75 (triangles, squares, crosses,
axes $x_1$ and $x_2$). Three arrows, labelled $h_\theta^{(1)}(x)$, $h_\theta^{(2)}(x)$ and
$h_\theta^{(3)}(x)$, lead to three small charts on the right. In each, one class keeps its
own marker and every other point becomes a red circle: triangles against the rest, squares
against the rest, crosses against the rest. Three classes give three binary classifiers.
Worth keeping.

## Slide 77: Prediction: Multi class Classification

One Vs One Strategy (in red)

Class 1: triangle. Class 2: square. Class 3: cross.

$$h_\theta^{(i)}(x) = P(y = i \mid x; \theta) \quad (i = 1, 2, 3)$$

$$\text{For input } x \text{ predict: } \max_i \, h_\theta^{(i)}(x)$$

$N \times (N - 1) / 2$ classifiers

Picture: the same three-class scatter on the left, with three arrows labelled
$h_\theta^{(1)}(x)$, $h_\theta^{(2)}(x)$, $h_\theta^{(3)}(x)$. Each small chart on the right
holds only two of the classes, with the third left out: squares and triangles; triangles
and crosses; squares and crosses. For $N = 3$ classes that is $3 \times 2 / 2 = 3$
classifiers. Worth keeping.

## Slide 78: Logistic regression (Classification)- Summary

- Model

$$h_\theta(x) = P(Y = 1 \mid X_1, X_2, \cdots, X_n) = \frac{1}{1 + e^{-\theta^T x}}$$

- Cost function

$$J(\theta) = \frac{1}{m} \sum_{i=1}^{m} \text{Cost}\left(h_\theta(x^{(i)}), y^{(i)}\right) \qquad \text{Cost}(h_\theta(x), y) = \begin{cases} -\log\left(h_\theta(x)\right) & \text{if } y = 1 \\ -\log\left(1 - h_\theta(x)\right) & \text{if } y = 0 \end{cases}$$

- Learning

$$\text{Gradient descent: Repeat } \left\{ \theta_j := \theta_j - \alpha \frac{1}{m} \sum_{i=1}^{m} \left( h_\theta(x^{(i)}) - y^{(i)} \right) x_j^{(i)} \right\}$$

- Inference

$$\hat{Y} = h_\theta(x^{\text{test}}) = \frac{1}{1 + e^{-\theta^T x^{\text{test}}}}$$

Note:

- $\sigma(t) < 0.5$ when $t < 0$, and $\sigma(t) \geq 0.5$ when $t \geq 0$, so a Logistic
  model predicts 1 if $x^T\theta$ is positive, and 0 if it is negative
- $\text{logit}(p) = \log\left(\dfrac{p}{1 - p}\right)$, is the inverse of the logistic
  function. Indeed, if you compute the logit of the estimated probability $p$, you will find
  that the result is $t$. The logit is also called the log-odds

Picture: none

## Slide 79: (no title): derivative of the sigmoid

In a red box:

$$h_\theta(x) = \frac{1}{1 + e^{-\theta^T x}}$$

Below it:

$$\sigma(x) = \frac{1}{1 + e^{-x}}$$

$$\frac{d(\sigma(x))}{dx} = \frac{0 \cdot (1 + e^{-x}) - (1) \cdot (e^{-x} \cdot (-1))}{(1 + e^{-x})^2}$$

$$\frac{d(\sigma(x))}{dx} = \frac{e^{-x}}{(1 + e^{-x})^2} = \frac{1 - 1 + e^{-x}}{(1 + e^{-x})^2} = \frac{1 + e^{-x}}{(1 + e^{-x})^2} - \frac{1}{(1 + e^{-x})^2}$$

$$\frac{d(\sigma(x))}{dx} = \frac{1}{1 + e^{-x}} \cdot \left(1 - \frac{1}{1 + e^{-x}}\right) = \sigma(x)\left(1 - \sigma(x)\right)$$

(The first line is the quotient rule. The slide has no embedded text: the formulas are
pictures.)

Picture: none beyond the formulas.

## Slide 80: Thank you !

Required Reading for completed session :

- T1 - Chapter # 6 (Tom M. Mitchell, Machine Learning)
- R1 - Chapter # 3, #4 (Christopher M. Bhisop, Pattern Recognition & Machine Learning) &
  Refresh your MFDS course basics

("Bhisop" is as printed: Bishop. MFDS is another course of the programme.)

Next Session Plan :

Module 5: Decision Tree Classifier

Picture: none

**Pictures worth keeping:** 59 (ROC curve against the diagonal), 60 (shaded area under the
ROC; Test A against Test B), 61 (two class distributions and a threshold, mapped to one
point on the ROC), 63 (worked threshold table and the staircase ROC it gives), 64 ($M_1$
and $M_2$ crossing), 65 (staircase ROC with its convex hull), 70 (handwritten predictions
and errors), 71 (handwritten parameter updates), 75 (multi class against binary scatter),
76 (one-vs-all split into three binary problems), 77 (one-vs-one pairs).
