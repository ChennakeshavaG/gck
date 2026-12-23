# Slides 1 to 88: Machine Learning, M5: Decision Tree Classifier

Typed out from `slides.pdf` (88 pages, one slide per page). It serves weeks 7 and 8:

- Slides 1 to 43: the first session (entropy, information gain, ID3, prediction).
- Slides 44 to 88: the second session (continuous values, overfitting and pruning, Gini
  index, gain ratio, minimum description length, exam revision).

Each page was looked at as a picture, alongside the embedded text.

Notes on this copy:

- The footers ("BITS Pilani, Pilani Campus" and "BITS Pilani, Deemed to be University under
  Section 3 of UGC Act, 1956"), the header graphic "innovate, achieve, lead" and printed page
  numbers are left out. So are staff names; published authors are kept.
- A dash inside a slide title is written as a colon.
- Handwriting is under `Ink:`. Ticks and underlines are mentioned only where they point at
  something.
- `Check:` marks a number that was recomputed. The printed number is kept in the text above it.
- Five data tables come back on many slides. Each is typed out once, here, and named below by
  its letter.

### Table A: EnjoySport

| Sky | AirTemp | Humidity | Wind | Forecast | EnjoySport? |
| --- | --- | --- | --- | --- | --- |
| Sunny | Warm | Normal | Strong | Same | Yes |
| Sunny | Warm | High | Strong | Same | Yes |
| Rainy | Cold | High | Strong | Change | No |
| Sunny | Warm | High | Strong | Change | Yes |

A fifth row appears on some slides, as a new or test instance: Rainy, Warm, Normal, Breeze,
Same. Its true class is Yes (slides 17 and 40).

### Table B: PlayTennis

| Day | Outlook | Temperature | Humidity | Wind | PlayTennis |
| --- | --- | --- | --- | --- | --- |
| D1 | Sunny | Hot | High | Weak | No |
| D2 | Sunny | Hot | High | Strong | No |
| D3 | Overcast | Hot | High | Weak | Yes |
| D4 | Rain | Mild | High | Weak | Yes |
| D5 | Rain | Cool | Normal | Weak | Yes |
| D6 | Rain | Cool | Normal | Strong | No |
| D7 | Overcast | Cool | Normal | Strong | Yes |
| D8 | Sunny | Mild | High | Weak | No |
| D9 | Sunny | Cool | Normal | Weak | Yes |
| D10 | Rain | Mild | Normal | Weak | Yes |
| D11 | Sunny | Mild | Normal | Strong | Yes |
| D12 | Overcast | Mild | High | Strong | Yes |
| D13 | Overcast | Hot | Normal | Weak | Yes |
| D14 | Rain | Mild | High | Strong | No |

9 Yes, 5 No.

### Table C: loan default

| ID | Home Owner (binary) | Marital Status (categorical) | Annual Income (continuous) | Defaulted? (class) |
| --- | --- | --- | --- | --- |
| 1 | Yes | Single | 125K | No |
| 2 | No | Married | 100K | No |
| 3 | No | Single | 70K | No |
| 4 | Yes | Married | 120K | No |
| 5 | No | Divorced | 95K | Yes |
| 6 | No | Married or Single, see below | 60K | No |
| 7 | Yes | Divorced | 220K | No |
| 8 | No | Single | 85K | Yes |
| 9 | No | Married | 75K | No |
| 10 | No | Single | 90K | Yes |

3 Yes, 7 No. **The deck has two versions of row 6.** Version C1 (slides 10, 48, 85) says
Married. Version C2 (slides 53, 70 to 74) says Single. It changes every Marital Status split:

| Marital Status split | Weighted Gini, C1 | Weighted Gini, C2 | Weighted entropy, C1 | Weighted entropy, C2 |
| --- | --- | --- | --- | --- |
| {Single} against {Married, Divorced} | 0.367 | 0.400 | 0.790 | 0.846 |
| {Divorced} against {Single, Married} | 0.400 | 0.400 | 0.849 | 0.849 |
| {Married} against {Single, Divorced} | 0.300 | 0.343 | 0.600 | 0.690 |

(Computed here, not on a slide. The printed Gini values on slide 74 match C2.)

### Table D: shapes

Training set (nine rows):

| Shape | Colour | Size | Action |
| --- | --- | --- | --- |
| Round | Green | Small | Reject |
| Square | Black | Big | Allow |
| Square | Brown | Big | Allow |
| Round | Brown | Small | Reject |
| Square | Green | Big | Allow |
| Square | Brown | Small | Reject |
| Oval | Green | Big | Reject |
| Oval | Brown | Small | Allow |
| Oval | Green | Small | Reject |

Validation / test / prune set (four rows):

| Shape | Colour | Size | Action |
| --- | --- | --- | --- |
| Oval | Black | Small | Reject |
| Round | Brown | Big | Allow |
| Square | Brown | Big | Allow |
| Oval | Green | Small | Allow |

### Table E: customers

| Customer ID | Gender | Car Type | Shirt Size | Class |
| --- | --- | --- | --- | --- |
| 1 | M | Family | Small | C0 |
| 2 | M | Sports | Medium | C0 |
| 3 | M | Sports | Medium | C0 |
| 4 | M | Sports | Large | C0 |
| 5 | M | Sports | Extra Large | C0 |
| 6 | M | Sports | Extra Large | C0 |
| 7 | F | Sports | Small | C0 |
| 8 | F | Sports | Small | C0 |
| 9 | F | Sports | Medium | C0 |
| 10 | F | Luxury | Large | C0 |
| 11 | M | Family | Large | C1 |
| 12 | M | Family | Extra Large | C1 |
| 13 | M | Family | Medium | C1 |
| 14 | M | Luxury | Extra Large | C1 |
| 15 | F | Luxury | Small | C1 |
| 16 | F | Luxury | Small | C1 |
| 17 | F | Luxury | Medium | C1 |
| 18 | F | Luxury | Medium | C1 |
| 19 | F | Luxury | Medium | C1 |
| 20 | F | Luxury | Large | C1 |

## Mistakes found in the deck

| Slide | Printed or written | Should be |
| --- | --- | --- |
| 9 (ink) | 7 Yes, 7 No in PlayTennis | 9 Yes, 5 No |
| 17, 19 to 22 | $E(3,1) = 0.4421 + 0.5 = 0.94$ | $0.3113 + 0.5 = 0.811$ |
| 20, 22 | Entropy after Humidity 0.68; after Wind 0.94 | 0.689; 0.811 |
| 30 | Gain(S, Wind) = 0.084 | 0.048, as on slides 27 and 29 |
| 32 | "3.5 × 0.918" | $3/5 \times 0.918$ |
| 33, 39 | {D4, D5, D10} Yes under Strong; {D6, D14} No under Weak | the other way round: Strong is {D6, D14} No, Weak is {D4, D5, D10} Yes |
| 33 (ink) | "Yes : 3" at the {D6, D14} leaf | Yes 0 |
| 10, 48, 85 against 53, 70 to 74 | row 6 Married in one table, Single in the other | not settled; see Table C |
| 41 | Object ID OB105 given to two rows | each row its own ID |
| 43, 88 | Mitchell chapter 6 for decision trees | decision trees are chapter 3; chapter 6 is Bayesian learning, which holds the MDL principle |
| 57 | the Round, Brown branch has only "Big" | the training row is Round, Brown, Small |
| 58 | Gain 0.9182 | 0.9183 |
| 75 (ink) | Gain = 1 minus weighted entropy; IG = 1 for the five-row example | parent entropy minus weighted entropy; 0.971 for that example |
| 81 (ink) | $n$ is the "# of attributes" | $n$ is the number of training examples |
| 82 | $4\times4 + 5\times2 + 4\times5 = 26 + 4\log_2 n$ | the last term is $4 \times \log_2 n$ |

## Slide 1: Machine Learning, M5 : Decision Tree Classifier

Machine Learning, AIML CZG565. M5 : Decision Tree Classifier. Course Faculty of M.Tech
Cluster, BITS, CSIS, WILP.

Picture: title slide with a clock tower.

## Slide 2: Machine Learning (Disclaimer and Acknowledgement)

- These content of modules & context under topics are planned by the course owner (name left
  out), with grateful acknowledgement to many others who made their course materials freely
  available online.
- We here by acknowledge all the contributors for their material and inputs.
- We have provided source information wherever necessary.
- Students are requested to refer to the textbook w.r.t detailed content of the presentation
  deck shared over canvas. (red)
- We have reduced the slides from canvas and modified the content flow to suit the
  requirements of the course and for ease of class presentation. (red)

Slide Source / Preparation / Review: BITS Pilani WILP faculty (names left out). External:
CS109 and CS229 Stanford lecture notes, Dr. Andrew Ng and many others.

## Slide 3: Course Plan

| Module | Topic |
| --- | --- |
| M1 | Introduction |
| M2 | Machine learning Workflow |
| M3 | Linear Models for Regression |
| M4 | Linear Models for Classification |
| M5 | Decision Tree (boxed in red) |
| M6 | Instance Based Learning |
| M7 | Support Vector Machine |
| M8 | Bayesian Learning |
| M9 | Ensemble Learning |
| M10 | Unsupervised Learning |
| M11 | Machine Learning Model Evaluation/Comparison |

Ink: a tick beside M10.

## Slide 4: Module 5

- Information Theory
- Entropy Based Decision Tree Construction
- Handling Continuous valued attributes
- Avoiding Overfitting
- Minimum Description Length

Ink: ticks on the first two (this session). A bracket round the last three, and below, "CS8"
and "Midterm Exam": the last three are for contact session 8, and the mid-term follows.

## Slide 5: Decision Tree Classifier

Section divider.

Ink: "Logistic Reg. → Binary classifier". Beside it, the classifiers still to come: Random
forest classifier, SVM, KNN, Naive Bayes, XG Boost, NN.

## Slide 6: (no title) Decision boundaries of four classifiers

Picture: the same two-class data (red and blue crosses, two interleaved half moons) with the
regions of four models. x axis -2 to 3, y axis -1.5 to 2.

- Logistic Regression (Linear): one straight slanted boundary.
- SVM (RBF Kernel): a smooth curved boundary that follows the moons.
- Decision Tree: a boundary of horizontal and vertical steps, with one very thin strip.
- Neural Network (MLP): a boundary made of slanted pieces.

Ink: "J(θ)" and "Error rate" on the left; the SVM curve traced over; "Small, medium" beside
the SVM plot.

## Slide 7: Decision Tree

| Vertebrate Name | Body Temperature | Skin Cover | Gives Birth | Aquatic Creature | Aerial Creature | Has Legs | Hibernates | Class Label |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| human | warm-blooded | hair | yes | no | no | yes | no | mammal |
| python | cold-blooded | scales | no | no | no | no | yes | reptile |
| salmon | cold-blooded | scales | no | yes | no | no | no | fish |
| whale | warm-blooded | hair | yes | yes | no | no | no | mammal |
| frog | cold-blooded | none | no | semi | no | yes | yes | amphibian |
| komodo dragon | cold-blooded | scales | no | no | no | yes | no | reptile |
| bat | warm-blooded | hair | yes | no | yes | yes | yes | mammal |
| pigeon | warm-blooded | feathers | no | no | yes | yes | no | bird |
| cat | warm-blooded | fur | yes | no | no | yes | no | mammal |
| leopard shark | cold-blooded | scales | yes | yes | no | no | no | fish |
| turtle | cold-blooded | scales | no | semi | no | yes | no | reptile |
| penguin | warm-blooded | feathers | no | semi | no | yes | no | bird |
| porcupine | warm-blooded | quills | yes | no | no | yes | yes | mammal |
| eel | cold-blooded | scales | no | yes | no | no | no | fish |
| salamander | cold-blooded | none | no | semi | no | yes | yes | amphibian |

Ink:

- The columns labelled $x_1$ to $x_8$ and the class recast as "mammal vs. nonmammal".
- The seven warm-blooded rows ticked.
- A tree: "Body Temp" at the top (Yes = warm-blooded, No). Yes leads to "Gives birth"; its
  Yes leaf is "mammal" and its No leaf "non mammal". Beside it, "Converge".
- Below the table: "Test data", a row of blanks, and "mammal / nonmammal" as the answer to
  find.

Check: the tree fits all 15 rows. Every warm-blooded animal that gives birth is a mammal; the
leopard shark gives birth but is cold-blooded.

## Slide 8: Decision Tree

Learning of decision trees from class-labelled training data.

Decision Tree

- Flowchart-like tree structure.
- The topmost node in a tree is the root node.
- Each internal node denotes a test on an attribute.
- Each branch represents an outcome of the test.
- Each leaf node holds a class label.

The vertebrate table of slide 7 is repeated, small.

Ink:

- A table of nodes by their edges:

  | Node | In edges | Out edges |
  | --- | --- | --- |
  | Root node | 0 | > 0 |
  | Internal node | 1 | ≥ 2 |
  | Leaf node (class label) | 1 | 0 |

- Two sketched trees, "BT" (body temperature) then "GB" (gives birth), with "root node" and
  "leaf node" labelled. In the red one the No side is ringed and crossed out: once an example
  goes down Yes, the No side is not looked at.
- "Data Preprocessing".

## Slide 9: Types of Classification. Decision Theory: Interpretation. Model Building

Left, the PlayTennis tree:

- Outlook = Sunny → Humidity: High → No, Normal → Yes
- Outlook = Overcast → Yes
- Outlook = Rain → Wind: Strong → No, Weak → Yes

Right, Table B. Below: "Logistic regression, SVMs, tree based classifiers (e.g. decision
tree) Traditional neural networks, Nearest neighbor" (all but the last in bold).

Ink: "Pure split" and "⇒ Stopping Criteria" under the leaves. "7 - Yes, 7 - No" under the
class column.

Check: the table has 9 Yes and 5 No.

## Slide 10: Decision Tree Construction: Example

Left, Table C, version C1 (row 6 Married), with the column types binary, categorical,
continuous and class written above.

Right, one tree grown in four steps:

- (a) a single leaf: Defaulted = No.
- (b) Home Owner: Yes → No; No → No.
- (c) Home Owner: Yes → No; No → Marital Status: {Single, Divorced} → Yes; Married → No.
- (d) as (c), but {Single, Divorced} → Annual Income: < 80K → No; ≥ 80K → Yes.

Check: tree (d) fits all ten rows.

Ink:

- $x_1$, $x_2$, $x_3$ over the three attributes.
- "4 - Different Trees: (1) Exact, (2) Sophisticate". Exact is crossed, sophisticate ticked:
  a tree that is good enough is wanted, not one that fits the training data exactly.
- "Hunt's algo., ID3, C4.5, CART".
- A small graph: training error stays low while testing error climbs, with the gap between
  them bracketed.
- "Marital Status" with three branches S, M, D (a multi-way split).

## Slide 11: (blank)

An empty page. Only the page number.

## Slide 12: Decision Trees : Representation & Expressiveness

Decision trees represent a disjunction of conjunctions on constraints on the value of
attributes:

$$(\text{Outlook} = \text{Sunny} \wedge \text{Humidity} = \text{Normal}) \vee (\text{Outlook} = \text{Overcast}) \vee (\text{Outlook} = \text{Rain} \wedge \text{Wind} = \text{Weak})$$

The PlayTennis tree of slide 9 is drawn beside it.

⟨Outlook=Sunny, Temp=Hot, Humidity=High, Wind=Strong⟩ : **No**

## Slide 13: Measure of Information

- The amount of information (surprise element) conveyed by a message is inversely
  proportional to its probability of occurrence. That is

$$I_k \propto \frac{1}{p_k}$$

- The mathematical operator satisfies above properties is the logarithmic operator.

$$I_k = \log_r \frac{1}{p_k} \text{ units}$$

## Slide 14: Entropy

- Entropy of discrete random variable $X = \{x_1, x_2, \dots, x_n\}$

$$H(X) = E[I(X)] = E[-\log(P(X))]$$

  since $\log_2(1/P(\text{event})) = -\log_2 P(\text{event})$

- As uncertainty increases, entropy increases
- Entropy across all values (boxed)

$$H(X) = -\sum_{i=1}^{n} P(x_i) \log_b P(x_i)$$

## Slide 15: Entropy in general

- Entropy measures the amount of information in a random variable

$$H(X) = -p_+ \log_2 p_+ - p_- \log_2 p_- \qquad X = \{+, -\}$$

for binary classification [two-valued random variable]

$$H(X) = -\sum_{i=1}^{c} p_i \log_2 p_i \qquad X = \{i, \dots, c\}$$

for classification in $c$ classes

## Slide 16: Entropy in binary Classification

- Entropy measures the *impurity* of a collection of examples. It depends from the
  distribution of the random variable $p$.
  - $S$ is a collection of training examples
  - $p_+$ the proportion of positive examples in $S$
  - $p_-$ the proportion of negative examples in $S$
- $\text{Entropy}(S) \equiv -p_+ \log_2 p_+ - p_- \log_2 p_-$, with $[0 \log_2 0 = 0]$
- $\text{Entropy}([14+, 0-]) = -\frac{14}{14}\log_2\frac{14}{14} - 0\log_2(0) = 0$
- $\text{Entropy}([9+, 5-]) = -\frac{9}{14}\log_2\frac{9}{14} - \frac{5}{14}\log_2\frac{5}{14} = 0.94$
- $\text{Entropy}([7+, 7-]) = -\frac{7}{14}\log_2\frac{7}{14} - \frac{7}{14}\log_2\frac{7}{14} = \frac12 + \frac12 = 1$, with $[\log_2 \frac12 = -1]$

Note: the log of a number < 1 is negative, $0 \le p \le 1$, $0 \le \text{entropy} \le 1$

https://www.easycalculation.com/log-base2-calculator.php

Check: all three values are right. The upper limit of 1 holds for two classes; for $k$ classes
it is $\log_2 k$ (slide 17).

## Slide 17: Decision Trees : Problem Type 1

Entropy of the Decision Feature EnjoySport:

$$\text{Entropy}_{DecisionClass}(S) = \sum -p(c) \log_2 p(c)$$

$$E(3,1) = -\tfrac34 \log_2 \tfrac34 - \tfrac14 \log_2 \tfrac14 = 0.4421 + 0.5 = 0.94$$

Table A, with its fifth row shaded in another colour (Rainy, Warm, Normal, Breeze, Same, Yes).

Note:

- Class balancing is recommended before building
- Value = 0 to log base 2 k, where k is the number of classes you have.

Check: $-\frac34\log_2\frac34 = 0.3113$, so $E(3,1) = 0.8113$. The slip runs through slides
19 to 22. The order of the attributes does not change.

## Slide 18: Decision Trees : Problem Type 1

Entropy of the Decision Feature EnjoySport: (left empty)

Table A (four rows), and the counts for two attributes:

| Sky | Enjoy | Not Enjoy |
| --- | --- | --- |
| Sunny | 3 | 0 |
| Rainy | 0 | 1 |

| Air Temp | Enjoy | Not Enjoy |
| --- | --- | --- |
| Warm | 3 | 0 |
| Cold | 0 | 1 |

## Slide 19: Decision Trees : Problem Type 1

As slide 18, with the working filled in. $E(3,1) = 0.4421 + 0.5 = 0.94$ (see the check on
slide 17).

Entropy of the attribute Sky:

$$p(\text{Sunny}) \cdot E(3,0) + p(\text{Rainy}) \cdot E(0,1) = \tfrac34\left[-\tfrac33\log_2\tfrac33 - \tfrac03\log_2\tfrac03\right] + \tfrac14\left[-\tfrac01\log_2\tfrac01 - \tfrac11\log_2\tfrac11\right] = 0$$

Entropy of the attribute AirTemp:

$$p(\text{Warm}) \cdot E(3,0) + p(\text{Cold}) \cdot E(0,1) = \tfrac34\left[-\tfrac33\log_2\tfrac33 - \tfrac03\log_2\tfrac03\right] + \tfrac14\left[-\tfrac01\log_2\tfrac01 - \tfrac11\log_2\tfrac11\right] = 0$$

## Slide 20: Decision Trees : Problem Type 1

$E(3,1) = 0.94$. Table A again, and:

| Humidity | Enjoy | Not Enjoy |
| --- | --- | --- |
| Normal | 1 | 0 |
| High | 2 | 1 |

| Wind | Enjoy | Not Enjoy |
| --- | --- | --- |
| Strong | 3 | 1 |

Entropy of the attribute Humidity:

$$p(\text{Normal}) \cdot E(1,0) + p(\text{High}) \cdot E(2,1) = \tfrac14\left[-\tfrac11\log_2\tfrac11 - \tfrac01\log_2\tfrac01\right] + \tfrac34\left[-\tfrac23\log_2\tfrac23 - \tfrac13\log_2\tfrac13\right] = 0 + \tfrac34[0.39 + 0.52] = 0.68$$

Entropy of the attribute Wind:

$$p(\text{Strong}) \cdot E(3,1) = \tfrac44\left[-\tfrac34\log_2\tfrac34 - \tfrac14\log_2\tfrac14\right] = 1(0.94) = 0.94$$

Check: Humidity is $\frac34 \times 0.9183 = 0.689$. Wind is 0.811.

## Slide 21: Decision Trees : Problem Type 1

$E(3,1) = 0.94$. Table A again, and:

| Forecast | Enjoy | Not Enjoy |
| --- | --- | --- |
| Same | 2 | 0 |
| Change | 1 | 1 |

Entropy of the attribute Forecast:

$$p(\text{Same}) \cdot E(2,0) + p(\text{Change}) \cdot E(1,1) = \tfrac24\left[-\tfrac22\log_2\tfrac22 - \tfrac02\log_2\tfrac02\right] + \tfrac24\left[-\tfrac12\log_2\tfrac12 - \tfrac12\log_2\tfrac12\right] = 0 + 0.5 = 0.5$$

## Slide 22: Decision Trees : Problem Type 1

| Entropy of | On the slide | Recomputed | Gain, recomputed |
| --- | --- | --- | --- |
| the decision feature EnjoySport | 0.94 | 0.811 | |
| the attribute Sky | 0 | 0 | 0.811 |
| the attribute AirTemp | 0 | 0 | 0.811 |
| the attribute Humidity | 0.68 | 0.689 | 0.123 |
| the attribute Wind | 0.94 | 0.811 | 0 |
| the attribute Forecast | 0.5 | 0.5 | 0.311 |

(The last two columns are added here.)

Attribute that generalizes the model faster = That which reduces the randomness if used to
decide = That which have the highest info gain = SKY & AIRTEMP

Decision Tree constructed (both are equally correct decision tree):

- AirTemp: Warm → YES; Cold → NO
- Sky: Sunny → YES; Rainy → NO

## Slide 23: Decision Trees : Problem Type 2

(If there are heterogeneous nodes, continue the decision tree construction)

Sub Problem which has more scope to Model: None

Table A, and a tree that starts from Humidity instead: Normal → leaf (YES: 1, NO: 0); High →
a mixed node holding this "Assumed sample data in the node":

| Sky | AirTemp | Wind | Forecast | EnjoySport? |
| --- | --- | --- | --- | --- |
| Sunny | Warm | Strong | Same | Yes |
| Rainy | Cold | Strong | Change | No |
| Sunny | Warm | Strong | Change | Yes |

Convergence Criteria: Repeat the step again for the remaining features till:

- All training data are learnt
- No more learning is possible
- Constraints posed by the hyperparameter are satisfied (More on this will be discussed post
  mid term for handling overfitting)

Check: the mixed node has entropy $E(2,1) = 0.918$. Sky or AirTemp would bring it to 0 (gain
0.918), Forecast gains 0.252, Wind 0.

## Slide 24: Information gain as entropy reduction

- *Information gain* is the *expected* reduction in entropy caused by partitioning the
  examples on an attribute.
- The higher the information gain the more effective the attribute in classifying training
  data.
- Expected reduction in entropy knowing $A$

$$\text{Gain}(S, A) = \text{Entropy}(S) - \sum_{v \in Values(A)} \frac{|S_v|}{|S|} \text{Entropy}(S_v)$$

$Values(A)$ possible values for $A$. $S_v$ subset of $S$ for which $A$ has value $v$.

In red: Maximizing the gain = minimizing the weighted average impurity measure of children
nodes

## Slide 25: Example

Table B.

## Slide 26: Example: Information gain

- $Values(Wind) = \{Weak, Strong\}$
- $S = [9+, 5-]$
- $S_{Weak} = [6+, 2-]$
- $S_{Strong} = [3+, 3-]$

Table B beside it.

## Slide 27: Example: Information gain

As slide 26, then: Information gain due to knowing *Wind*:

$$\text{Gain}(S, Wind) = \text{Entropy}(S) - \tfrac{8}{14}\text{Entropy}(S_{Weak}) - \tfrac{6}{14}\text{Entropy}(S_{Strong}) = 0.94 - \tfrac{8}{14} \times 0.811 - \tfrac{6}{14} \times 1.00 = 0.048$$

Check: right.

## Slide 28: Example: Information gain

- $Values(Humidity) = \{High, Normal\}$
- $S_{High} = [3+, 4-]$
- $S_{Normal} = [6+, 1-]$

Table B beside it.

## Slide 29: Which attribute is the best classifier?

Picture: two one-level trees side by side, each starting from $S: [9+, 5-]$, $E = 0.940$.

| Attribute | Branch | Counts | E |
| --- | --- | --- | --- |
| Humidity | High | [3+, 4-] | 0.985 |
| Humidity | Normal | [6+, 1-] | 0.592 |
| Wind | Weak | [6+, 2-] | 0.811 |
| Wind | Strong | [3+, 3-] | 1.00 |

$$\text{Gain}(S, Humidity) = .940 - (7/14)\,.985 - (7/14)\,.592 = .151$$

$$\text{Gain}(S, Wind) = .940 - (8/14)\,.811 - (6/14)\,1.0 = .048$$

Check: right (0.1518 without rounding on the way).

## Slide 30: First step: which attribute to test at the root?

- Which attribute should be tested at the root?
  - Gain(S, Outlook) = **0.246**
  - Gain(S, Humidity) = 0.151
  - Gain(S, Wind) = 0.084
  - Gain(S, Temperature) = 0.029
- **Outlook** provides the best prediction for the target
- Lets grow the tree:
  - add to the tree a successor for each possible value of Outlook
  - partition the training samples according to the value of Outlook

Check: Outlook 0.2467, Humidity 0.1518, Wind 0.0481, Temperature 0.0292. The 0.084 for Wind
has its digits swapped.

## Slide 31: After first step

Picture: {D1, D2, ..., D14}, [9+, 5-] at the root, Outlook. Table B in the corner.

| Branch | Examples | Counts | Node |
| --- | --- | --- | --- |
| Sunny | {D1, D2, D8, D9, D11} | [2+, 3-] | ? |
| Overcast | {D3, D7, D12, D13} | [4+, 0-] | Yes (leaf) |
| Rain | {D4, D5, D6, D10, D14} | [3+, 2-] | ? |

Ink: the Sunny and Rain sets ringed. Over the Sunny node, a small table sketched, headed with
entropies ("E(..)", the letters inside are hard to read): the five Sunny rows become a new,
smaller table to work on.

## Slide 32: Second step

- Working on *Outlook = Sunny* node:

$$\text{Gain}(S_{Sunny}, Humidity) = 0.970 - \tfrac35 \times 0.0 - \tfrac25 \times 0.0 = \mathbf{0.970}$$

$$\text{Gain}(S_{Sunny}, Wind) = 0.970 - \tfrac25 \times 1.0 - 3.5 \times 0.918 = 0.019$$

$$\text{Gain}(S_{Sunny}, Temp.) = 0.970 - \tfrac25 \times 0.0 - \tfrac25 \times 1.0 - \tfrac15 \times 0.0 = 0.570$$

- **Humidity** provides the best prediction for the target
- Lets grow the tree:
  - add to the tree a successor for each possible value of Humidity
  - partition the training samples according to the value of Humidity

Ink: "$E_{Sunny}$ : E(3,2) ⇒ 0.97", "5 records", and a tree: Outlook with Humidity under
Sunny and "Pure" under Overcast.

Check: the "3.5" is $3/5$. Exact values: 0.971, 0.020, 0.571.

## Slide 33: Second and third steps

Picture: the finished tree, with Table B in the corner. As printed:

- Sunny → Humidity: High → {D1, D2, D8} No; Normal → {D9, D11} Yes
- Overcast → {D3, D7, D12, D13}, [4+, 0-], Yes
- Rain → Wind: Strong → {D4, D5, D10} Yes; Weak → {D6, D14} No

Ink: the attributes listed (Outlook, Temp, Humi, Wind); "5" rows on the Sunny side and "5/14"
on the Rain side; "I(G) ⇒ Humi, Temp, Wind" (work out the gain of each on the five Rain rows);
the count at each leaf (No = 3, Yes : 0; Yes = 2, No : 0; Yes = 3, No : 0; No = 2, Yes : 3);
"Maj" (majority) in thick strokes.

Check: **the two leaves under Wind are swapped.** D6 and D14 have Strong wind and are No; D4,
D5 and D10 have Weak wind and are Yes. The trees on slides 9, 12 and 55 have it right. The
inked "Yes : 3" at the {D6, D14} leaf should be 0. On the Rain rows the gains are Wind 0.971,
Temperature 0.020, Humidity 0.020.

## Slide 34: Convergence of Algorithm

- Conditions for stopping partitioning
- All samples for a given node belong to the same class
- There are no remaining attributes for further partitioning : majority voting is employed for
  classifying the leaf
- There are no samples left

Ink: "majority voting" underlined; "T" and "Depth" below (a limit on the depth of the tree is
one more way to stop).

## Slide 35: ID3: algorithm -Summary

```text
ID3(X, T, Attrs)    X: training examples
                    T: target attribute (e.g. PlayTennis)
                    Attrs: other attributes, initially all attributes
Create Root node
If all X's are +, return Root with class +
If all X's are -, return Root with class -
If Attrs is empty return Root with class most common value of T in X
else
    A <- best attribute; decision attribute for Root <- A
    For each possible value vi of A:
      - add a new branch below Root, for test A = vi
      - Xi <- subset of X with A = vi
      - If Xi is empty then add a new leaf with class the most common value of T in X
        else add the subtree generated by ID3(Xi, T, Attrs - {A})
return Root
```

Ink: "Entropy = Hunt's algo", "IG = ID3" (the lecturer's pairing of measure and algorithm).

## Slide 36: Decision trees

Advantages:

- Inexpensive to construct
- Extremely fast at classifying unknown records
- Easy to interpret for small-sized trees
- Can easily handle redundant or irrelevant attributes (unless the attributes are interacting)

Disadvantages:

- Space of possible decision trees is exponentially large.
- Greedy approaches are often unable to find the best tree.
- Does not take into account interactions between attributes
- Each decision boundary involves only a single attribute

Ink: "exponentially", "Greedy", "interactions" and "single" underlined. A sketch of the
PlayTennis tree: Outlook, with Humidity under Sunny and Wind under Rainy.

## Slide 37: Applications

Suited for following classification problems:

- Applications whose Instances are represented by attribute-value pairs.
- The target function has discrete output values
- Disjunctive descriptions may be required
- The training data may contain missing attribute values

Real world applications

- Biomedical applications
- Manufacturing
- Banking sector
- Make-Buy decisions

## Slide 38: Decision Trees : Problem Type 3

Predict the class for new input instance: Table A with the fifth row (Rainy, Warm, Normal,
Breeze, Same) and class "????". The tree: Sky: Sunny → YES; Rainy → NO.

Ink: "Rainy" ringed, and the answer "No" written under the question marks.

Note: the other, equally good tree of slide 22 (AirTemp) answers YES for this row, which is
the true class on slide 40.

## Slide 39: Decision Trees : Problem Type 3

Predict the output for this data sample:

| Outlook | Temperature | Humidity | Wind |
| --- | --- | --- | --- |
| Sunny | Hot | High | Weak |

The full PlayTennis tree is drawn, with the same swapped leaves under Wind as slide 33.

Ink: a cross over Temperature and Wind (not used on this path); Sunny and High ticked;
answer "No".

Check: No is right (this is example D1). The swapped leaves do not matter here.

## Slide 40: Problem Type 4 : Evaluate the model. Confusion Matrix

- The evaluation discussed under module 4 is applicable here
- By default, model's predictive quality is evaluated **only by the unseen validation/test
  instances.**
- When training performance (eg., accuracy) is required for comparison, the training
  instances are used for assessment

| Actual class \ Predicted class | $C_1$ | $\neg C_1$ |
| --- | --- | --- |
| $C_1$ | True Positives (TP) | False Negatives (FN) |
| $\neg C_1$ | False Positives (FP) | True Negatives (TN) |

$CM_{i,j}$ indicates the number of tuples of class $i$ that were labelled by the classifier as
class $j$.

Table A with its fifth row in red (class Yes), and the tree Sky: Sunny → YES; Rainy → NO.

Ink: a brace round the four training rows, an arrow to the red test row.

Check: the tree gets the four training rows right (accuracy 4/4) and the test row wrong: it
says NO, the truth is Yes, one false negative (0/1).

## Slide 41: Practice Exercises (for Students)

1. For this similar problem discussed in class build a decision tree classifier using ID3
   algorithm ie., Information gain and entropy measures. Grow the complete decision tree.
2. Can "Object ID" be used as one of key feature to construct the tree? Justify your answer on
   the results of entropy calculated.
3. Use the test data to construct the confusion matrix and find the precision, recall,
   F-score.
4. Compare the training accuracy vs test accuracy for the model built in part 1)

The data is Table D with an Object ID column. Training Data: OB101, 102, 103, 104, 105, 105,
106, 107, 108 (OB105 is printed twice). Test Data / Prune Set / Validation Set: OB109 to
OB112.

Ink (black and orange): three evaluations listed, "Training, Validation, Testing evaluation",
with "complexity" beside training, "hyperparams" beside validation and "unseen" beside
testing. Models "M1: LR, M2: DT1, M3: DT2" (logistic regression and two decision trees).
At the top, data sizes 2000, 20000 and one more that is unclear, "M1 ⇒ Training, Validation",
then "Test metric". The idea: train and tune each model, then compare them on the test data.

Check, for part 1: the class entropy is $E(4,5) = 0.991$. Gains at the root: Shape 0.324, Size
0.229, Colour 0.186, so Shape is the root. Round is pure (Reject). Square: Size gains 0.811,
Colour 0.311. Oval: Colour gains 0.918, Size 0.252. The tree is the one on slide 61. For part
2: with nine different IDs the entropy after the split is 0 and the gain 0.991, the highest,
yet the ID says nothing about a new object (gain ratio, slides 75 to 78, is the cure).

## Slide 42: Additional References

Decision Tree:
https://www.youtube.com/watch?v=eKD5gxPPeY0&list=PLBv09BD7ez_4temBw7vLA19p3tdQH6FYO&index=1

## Slide 43: Thank you !

Required Reading for completed session:

- T1 - Chapter # 6 (Tom M. Mitchell, Machine Learning)
- R1 - Chapter # 3, #4 (Christopher M. Bishop, Pattern Recognition & Machine Learning)

Check: in Mitchell's book decision tree learning is chapter 3.

## Slide 44: Machine Learning, M5 : Decision Tree Classifier

The title slide again. The second session starts here.

## Slide 45: Machine Learning (Disclaimer and Acknowledgement)

Same text as slide 2.

## Slide 46: Course Plan

Same table as slide 3, M5 boxed.

## Slide 47: Agenda

The five topics of slide 4. A printed red box marks the three for this session: Handling
Continuous valued attributes, Avoiding Overfitting, Minimum Description Length.

## Slide 48: Decision Tree Construction: Dealing with Continuous Values

Table C, version C1 (row 6 Married), and tree (d) of slide 10: Home Owner: Yes → No; No →
Marital Status: Married → No; {Single, Divorced} → Annual Income: < 80K → No; ≥ 80K → Yes.

## Slide 49: Summary. Sample splits of Different Attribute Type

Picture: the ways to split two attributes.

| Attribute | Binary split | Multi-way split |
| --- | --- | --- |
| Marital Status | {Married} / {Single, Divorced}, or {Single} / {Married, Divorced}, or {Single, Married} / {Divorced} | Single / Divorced / Married |
| Shirt Size | {Small, Medium} / {Large, Extra Large}, or {Small} / {Medium, Large, Extra Large} | Small / Medium / Large / Extra Large |

Shirt Size has an order, and both binary splits shown keep to it.

## Slide 50: Summary. Sample splits of Different Attribute Type

Picture: the ways to split a continuous attribute.

- (i) Binary split: Annual Income > 80K? Yes / No
- (ii) Multi-way split: Annual Income? < 10K / [10K, 25K) / [25K, 50K) / [50K, 80K) / > 80K

## Slide 51: Decision Trees : Dealing with Continuous Values

Picture: the PlayTennis tree with thresholds. Outlook: Sunny → Humidity: > 75% → No, <= 75% →
Yes; Overcast → Yes; Rain → Wind: > 20 → No, <= 20 → Yes.

## Slide 52: Decision Trees : Dealing with Continuous Values : Problem Type 5

- Given a continuous-valued attribute $A$, dynamically create a new attribute $A_c$

$$A_c = \text{True if } A < c, \text{ False otherwise}$$

- How to determine threshold value $c$ ?

**Way 1: Multi-way Split**

- Example. *Temperature* in the *PlayTennis* example
  - Sort the examples according to Temperature

    | Temperature | 40 | 48 | 60 | 72 | 80 | 90 |
    | --- | --- | --- | --- | --- | --- | --- |
    | PlayTennis | No | No | Yes | Yes | Yes | No |

    Cuts are marked between 48 and 60 (54) and between 80 and 90 (85).
  - Determine candidate thresholds by averaging consecutive values where there is a change in
    classification: $(48+60)/2 = 54$ and $(80+90)/2 = 85$

Ink:

- "T" (threshold) over the $c$; a node "A" with branches True and False. "Home owner" over
  the $A$; "Parent" (hard to read) beside the PlayTennis row.
- The No at 48 and the Yes at 60 ringed in green: this is where the class changes.
- "$C_1 = 54$, $C_2 = 85$", and a node with three branches: 0 to 54, 55 to 84, 85 to 100.

Check: both averages are right.

## Slide 53: Decision Trees : Dealing with Continuous Values

The same definition of $A_c$ and the same question.

**Way 2: Binary Splits**

- Example. *Annual Income*
- Sort the examples according to Annual Income
- Linearly scan all possible threshold, to determine best split point where the impurity is the
  least

Table C, version C2 (row 6 Single), incomes written in full (125000 and so on).

Ink: ticks on Annual Income; "impurity is" put in quotation marks and underlined.

## Slide 54: Decision Trees : Dealing with Continuous Values : Problem Type 6

Way 2: Binary Splits, Annual Income, worked out. Sorted values (in '000s) with their class:

| Income | 60 | 70 | 75 | 85 | 90 | 95 | 100 | 120 | 125 | 220 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Class | No | No | No | Yes | Yes | Yes | No | No | No | No |

Every split position, with the class counts on each side and the weighted Gini index:

| Split | Yes (<=, >) | No (<=, >) | Gini | Weighted entropy (added here) |
| --- | --- | --- | --- | --- |
| 55 | 0, 3 | 0, 7 | 0.420 | 0.881 |
| 65 | 0, 3 | 1, 6 | 0.400 | 0.827 |
| 72.5 | 0, 3 | 2, 5 | 0.375 | 0.764 |
| 80 | 0, 3 | 3, 4 | 0.343 | 0.690 |
| 87.5 | 1, 2 | 3, 4 | 0.417 | 0.876 |
| 92.5 | 2, 1 | 3, 4 | 0.400 | 0.846 |
| **97.5** | 3, 0 | 3, 4 | **0.300** | **0.600** |
| 110 | 3, 0 | 4, 3 | 0.343 | 0.690 |
| 122.5 | 3, 0 | 5, 2 | 0.375 | 0.764 |
| 172.5 | 3, 0 | 6, 1 | 0.400 | 0.827 |
| 230 | 3, 0 | 7, 0 | 0.420 | 0.881 |

Check: every Gini value is right. The best split is 97.5, by Gini and by entropy.

Ink (four colours):

- Blue, top: a circle of crosses only, "pure split"; a circle half crosses, half rings, "⇒ 1";
  "[0, 1]": entropy runs from 0 for a pure node to 1 for an even mix.
- Red: threshold "T = 65", node Annual Income. Left (< 65): Yes 0, No 1. Right (> 65): Yes 3,
  No 6. Weights 1/10 and 9/10.
- Blue: "Weighted entropy = $\frac{1}{10}(E(1,0)) + \frac{9}{10}(E(3,6)) = 0 + \frac{9}{10}(E(3,6))$",
  with "$p_i \log p_i$" above. It is left there; it comes to $0.9 \times 0.918 = 0.827$.
- Green: the same for 72.5. Left: Yes 0, No 2. Right: Yes 3, No 5.
- "Weighted Entropy" beside the Gini row: the same scan works with entropy.
- Red Nos and Yeses under the class row: No to the left of 65, Yes to the right, as a trial
  prediction. The true classes that disagree are ringed in blue.
- 97.5 and 0.300 ringed.

## Slide 55: Overfitting in decision trees

Picture: the PlayTennis tree, correct version (Wind: Strong → No, Weak → Yes).

⟨Outlook=Sunny, Temp=Hot, Humidity=Normal, Wind=Strong, PlayTennis=No⟩

New noisy example causes splitting of second leaf node.

Ink:

- The path Sunny, Normal, Yes marked and the Yes leaf boxed. The example labelled "Noisy" and
  crossed; "→ Overfitting model".
- A graph of error against complexity. Training error falls and flattens. Testing error falls,
  then rises. "Underfitted" on the left, "overfitting" on the right, a good range marked
  between them. "Low variance" at the left end, "High var" at the right end.

## Slide 56: Overfitting and Tree Pruning

- Overfitting: An induced tree may overfit the training data
  - Too many branches, may reflect anomalies due to noise or outliers in the training data
  - Poor accuracy for unseen samples

Approaches to tackle:

- Pruning
- Constraint on the depth of tree
- Constraint on the minimum nodes allowed at leaf

Picture: red and blue points with a smooth black boundary and a wiggly green one that bends
round single points.

Ink: "Prepruning, Postpruning" beside Pruning; "max depth" beside the second; "testing" under
"unseen samples".

## Slide 57: Over fitting

- ID3. In red: Assumed over fit model.

Table D, both parts. The tree:

- Shape = Round → Colour: Green → Size: Small → Reject; Brown → Size: Big → Reject
- Shape = Square → Size: Big → Allow; Small → Reject
- Shape = Oval → Colour: Green → Reject; Brown → Allow

Ink:

- "ID3 ⇒ Information gain".
- Confusion matrix on the training set, 4, 0, 0, 5. "Training accuracy = (TP + TN)/(...) =
  100%". Below it, "1 - accuracy" (the error rate).
- On the test set: row 1 crossed, rows 2 and 4 ringed as wrong, row 3 ticked. "Testing
  accuracy = 1/4 = 25%".

Check: the tree has no branch for Oval and Black (row 1), so the lecturer counts it as wrong;
slide 63 sends it down "Brown/Others", which gives Allow, also wrong. 1/4 stands. The branch
under Round, Brown says Big, though the training row is Small.

## Slide 58: Pre-Pruning : Problem Type 7

- Threshold: Gain <= 0.85

Idea: While construction Prune the nodes whose gain is smaller than the predefined threshold

Table D, both parts. The tree so far: Shape: Round → Reject; Square and Oval hold their rows:

| Square: Colour | Size | Action |
| --- | --- | --- |
| Black | Big | Allow |
| Brown | Big | Allow |
| Green | Big | Allow |
| Brown | Small | Reject |

Gain = 0.8113

| Oval: Colour | Size | Action |
| --- | --- | --- |
| Green | Big | Reject |
| Brown | Small | Allow |
| Green | Small | Reject |

Gain = 0.9182

Ink:

- "Root node" over Shape; "Pure split" under Round.
- "IG = P(E(I)) - C(E(I))", with "weighted entropy" under the second: parent entropy minus the
  children's weighted entropy.
- "Majority voting ⇒ Shape == Square: Allow", and "Allow" written over the Square node.
- "Colour" over the Oval node, with branches, one to "Reject": the Oval side is split.

Check: 0.8113 is the gain of Size on the Square rows, 0.9183 the gain of Colour on the Oval
rows. Both splits leave pure children, so gain equals the node's own entropy. 0.8113 is below
0.85, so Square becomes a leaf; 0.9183 is above, so Oval is split. Applied strictly, the rule
would stop the root as well: the gain of Shape there is only 0.324. The slide applies it below
the root.

## Slide 59: Pre-Pruning : Problem Type 7

- Threshold: Gain <= 0.85

The next step. Oval → Colour: Green → Reject; Brown → Allow. Round → Reject. Square still
holds its four rows. Table D beside it.

Note:

- DT can estimate the probability of instance's membership to a class

(For the Square node: 3 of 4 rows are Allow, so 0.75.)

## Slide 60: Pre-Pruning : Problem Type 7

- Threshold: Gain <= 0.85

Apply majority voting for converting the pruned subset of data into a class

The final tree: Round → Reject; Square → Allow; Oval → Colour: Green → Reject, Brown → Allow.

## Slide 61: Post-Pruning : Problem Type 8

Assumed model from the output of one intermediate iteration of the decision tree building:

- Round → Reject
- Square → Size: Big → Allow; Small → Reject
- Oval → Colour: Green → Reject; Brown → Allow

Table D; the four-row part is headed "Prune Set".

Idea:

1. Post construction, scan the tree bottom-up
2. At every decision node
   - Retain the attribute node & evaluate it against the prune set (validation set)
   - Remove the attribute node & reevaluate it with the same prune set
   - If there is a reduction in error, prune the node else retain the node
3. Repeat this in other branches of the tree

## Slide 62: Post-Pruning : Problem Type 8

The same tree and tables.

- Error rate is the percentage of tuples misclassified
- Prune set is used to estimate the cost

Ink:

- "Error rate = 1 - Accuracy". For the full tree: "overfitted, Acc = 1/4 ⇒ Error rate = 3/4".
- The Colour node struck out and "Reject" written over it; the three Oval training rows
  bracketed (Reject, Allow, Reject: the majority is Reject). "root" and "leaf" labelled, with
  an arrow: work from the bottom up.
- With Colour pruned, the prune set is marked tick, cross, tick, cross: accuracy 1/2, error
  1/2.
- The Size node ringed, as the next to try.

## Slide 63: Post-Pruning : Problem Type 8

The same tree, with the last branch now labelled "Brown/Others". The result (the "Prune Colour"
column is shaded green):

| Prune Size & Predict | Prune Colour & Predict | Above Tree's Prediction | Shape | Colour | Size | Action |
| --- | --- | --- | --- | --- | --- | --- |
| Allow | Reject | Allow | Oval | Black | Small | Reject |
| Reject | Reject | Reject | Round | Brown | Big | Allow |
| Allow | Allow | Allow | Square | Brown | Big | Allow |
| Reject | Reject | Reject | Oval | Green | Small | Allow |

Ink: "Allow" over the Size node; "1/4 ⇒ 3/4" (accuracy and error with Size pruned); "prune =
colour", "don't prune = size".

Check, error on the prune set:

| Tree | Right | Error |
| --- | --- | --- |
| full tree | 1 of 4 | 3/4 |
| Size pruned (Square → Allow) | 1 of 4 | 3/4, no change, so Size is kept |
| Colour pruned (Oval → Reject) | 2 of 4 | 1/2, lower, so Colour is pruned |

## Slide 64: Example Data Set

Two class problem:

- + : 5200 instances
  - 5000 instances generated from a Gaussian centered at (10,10)
  - 200 noisy instances added
- o : 5200 instances
  - Generated from a uniform distribution

10 % of the data used for training and 90% of the data used for testing

Picture: scatter plot, $x_1$ and $x_2$ from 0 to 20. A dense blue cloud round (10, 10) on an
even spread of red circles.

Ink: "$x_1$ & $x_2$, mean = 10, 10"; "10 - Training, 90 - Testing"; the usual splits "70 | 30"
and "80 | 20" for comparison; "5200" over "520" (a tenth of one class).

Check: a tenth of all 10,400 instances is 1,040 for training.

## Slide 65: Increasing number of nodes in Decision Trees

Picture: training error against number of nodes (0 to 160). It falls steeply from about 0.485
at 1 node to 0.1 at about 5, then slowly and almost straight to 0 at about 150.

Ink: "Depth of the tree"; a sketched tree; nodes 5, 10, 30, 50, 65, 150 marked on the axis, and
a box from about 60 to 80 nodes; "5200, 80% training, 20% testing".

## Slide 66: Decision Tree with 4 nodes

Picture: the same error curve with 4 nodes marked, and two insets.

- The tree: $x_1 < 6.45956$ → o; else $x_1 < 13.1086$, if not → o; else $x_2 < 7.03548$ → o;
  else $x_2 < 14.3129$ → +; if not → o.
- Decision boundaries on Training data: one shaded rectangle round the cloud, about 6.5 to 13.1
  across and 7.0 to 14.3 up.

Ink: "Simple"; the four test nodes numbered 1 to 4 ("nodes" here counts the tests, not the
leaves).

## Slide 67: Decision Tree with 50 nodes

Picture: the same curve with 50 nodes marked, a large bushy tree (its labels are too small to
read) and its boundaries: the same central rectangle broken up, with many thin strips and
small boxes round single points.

Ink: "Complex"; "50 nodes: generalized tree"; "150 nodes: specialized tree (overfitted)"; 50
ringed on the curve.

Note: on slide 69 the test error is already rising at 50 nodes, so 50 is more general than 150
but not the best size.

## Slide 68: Which tree is better? Problem Type 9 : Model Comparison

Picture: the training curve with the boundaries of the 4-node and the 50-node tree side by
side, and in red "Which tree is better ?"

## Slide 69: Model Overfitting

Picture: two plots of train error (blue) and test error (red) against number of nodes.

- Left, 0 to 9 nodes: both fall together, from about 0.49 (train) and 0.50 (test) to about 0.10
  and 0.105 at 4 nodes, then stay flat.
- Right, 0 to 150 nodes: train error goes on down to 0; test error climbs slowly to about 0.17.

Underfitting: when model is too simple, both training and test errors are large

Overfitting: when model is too complex, training error is small but test error is large

(This answers slide 68: the 4-node tree is better on unseen data.)

## Slide 70: Alternative to Entropy: Gini Index : Binary Splits

Table C, version C2 (row 6 Single). Four candidate binary splits, each into Node N1 and
Node N2:

- Home Owner: Yes / No
- Marital Status: Single / {Married, Divorced}
- Marital Status: {Single, Married} / Divorced
- Marital Status: {Single, Divorced} / Married

Ink: "CART: only Binary split, multiway split ✗". "Gini Ratio" under the title.

## Slide 71: Recap. Entropy, Information Gain

Table C (C2), and the Home Owner split with its counts:

| | N1 (Yes) | N2 (No) |
| --- | --- | --- |
| No | 3 | 4 |
| Yes | 0 | 3 |

Gini = 0.343

Ink: $H(X) = -\sum_{i=1}^{n} P(x_i) \log P(x_i)$. "Gini Index: similar to Entropy".
"Impurity: the lesser the better". $\text{Gini Index} = 1 - \sum_{i=0}^{c} p_i(t)^2$ (the upper
limit is $c - 1$ in print on slide 72).

Check: for this split the weighted entropy is $0.7 \times E(3,4) = 0.690$ and the information
gain $0.881 - 0.690 = 0.192$.

## Slide 72: Alternative to Entropy: Gini Index : Binary Splits

**Gini Index: Parent**

$$\text{Gini Index} = 1 - \sum_{i=0}^{c-1} p_i(t)^2$$

$$1 - \left(\tfrac{3}{10}\right)^2 - \left(\tfrac{7}{10}\right)^2 = 0.420$$

| | Parent |
| --- | --- |
| No | 7 |
| Yes | 3 |

Gini = 0.420. Table C (C2) beside it.

Ink: the same sum by hand, $1 - \left[(3/10)^2 + (7/10)^2\right] = 0.42$, with yes and no over
the terms. "CART → Classification & Reg. algo."

## Slide 73: Alternative to Entropy: Gini Index : Binary Splits

**Splitting Attribute: HomeOwner**

Gini index for the child nodes:

$$N1 = 1 - (0/3)^2 - (3/3)^2 = 0 \qquad N2 = 1 - (3/7)^2 - (4/7)^2 = 0.490$$

Weighted Gini Index for children:

$$I(\text{children}) = \sum_{j=1}^{k} \frac{N(v_j)}{N} I(v_j)$$

$$(3/10) \times 0 + (7/10) \times 0.490 = 0.343$$

The gain using Home Owner as splitting attribute is $0.420 - 0.343 = 0.077$

Ink: the Home Owner tree with its counts (Yes branch, 3/10: Yes 0, No 3, "pure split"; No
branch, 7/10: Yes 3, No 4); the weighted sum by hand to 0.343; beside the gain, "the higher
the better". $f_1$, $f_2$, $f_3$ over the attributes.

Check: right.

## Slide 74: Alternative to Entropy: Gini Index : Binary Splits

**Splitting Attribute: MaritalStatus**

| Split (N1 / N2) | No (N1, N2) | Yes (N1, N2) | Gini |
| --- | --- | --- | --- |
| Single / {Married, Divorced} | 3, 4 | 2, 1 | 0.400 |
| {Single, Married} / Divorced | 6, 1 | 2, 1 | 0.400 |
| {Single, Divorced} / Married | 4, 3 | 3, 0 | 0.343 |

Based on these results, Home Owner and the last binary split using Marital Status are clearly
the best candidates, since they both produce the lowest weighted average Gini index

Ink: the splits labelled $S_1$, $S_2$, $S_3$, the third ticked; a tree with "Home Owner" as
"Root" and the next node to be chosen by "Gini Index".

Check: right for version C2. With row 6 Married (C1) the last split would be 0.300 and would
beat Home Owner. The slide compares only these two attributes; Annual Income at 97.5 also gives
0.300 (slide 54), lower than both.

## Slide 75: An alternative measure: gain ratio

$$\text{SplitInformation}(S, A) \equiv -\sum_{i=1}^{c} \frac{|S_i|}{|S|} \log_2 \frac{|S_i|}{|S|}$$

- $S_i$ are the sets obtained by partitioning on value $i$ of $A$
- *SplitInformation* measures the entropy of $S$ with respect to the values of $A$. The more
  uniformly dispersed the data the higher it is.

$$\text{GainRatio}(S, A) \equiv \frac{\text{Gain}(S, A)}{\text{SplitInformation}(S, A)}$$

- *GainRatio* penalizes attributes that split examples in many small classes such as *Date*.
  Let $|S| = n$, *Date* splits examples in $n$ classes
  - $\text{SplitInformation}(S, Date) = -\left[\left(\frac1n\log_2\frac1n\right) + \dots + \left(\frac1n\log_2\frac1n\right)\right] = -\log_2\frac1n = \log_2 n$
- Compare with $A$, which splits data in two even classes:
  - $\text{SplitInformation}(S, A) = -\left[\left(\frac12\log_2\frac12\right) + \left(\frac12\log_2\frac12\right)\right] = -\left[-\frac12 - \frac12\right] = 1$

Ink: an example of an ID-like attribute. $x_1$ = 1, 2, 3, 4, 5 with labels Yes, No, Yes, No,
No. Splitting on $x_1$ gives five leaves with one example each, all "pure split". "Gain = 1 -
weighted entropy", "E ⇒ 0" (first letter unclear), "IG = 1 - 0 = 1".

Check: gain is the *parent's* entropy minus the weighted entropy. The parent's entropy is 1
only for an even mix, as in Table E. For these five labels it is $E(2,3) = 0.971$, so the gain
is 0.971. The point is the same: it is the highest gain possible.

## Slide 76: Limitation of Information Gain: Ways to tackle

Table E. Select the best attribute test condition among the following three attributes:
**Gender, Car Type, and Customer ID**

SplitInformation measures the entropy of S with respect to the values of A. The more uniformly
dispersed the data the higher it is. (Formula as on slide 75.)

$$\text{SplitInformation}(S, customerID) = -\left[\left(\tfrac1n\log_2\tfrac1n\right) + \dots + \left(\tfrac1n\log_2\tfrac1n\right)\right] = -\log_2\tfrac1n = \log_2 n$$

GainRatio penalizes attributes that split examples in many small classes such as ID by
incorporating split information. (Formula as on slide 75.)

Ink: $-\sum_{i=1}^{20} \frac{1}{20}\log\frac{1}{20} = -20 \times \frac{1}{20}\log\frac{1}{20} = \log 20$

## Slide 77: Limitation of Information Gain: Ways to tackle. Problem Type 10

Table E beside the working.

$$\text{Entropy(parent)} = -\tfrac{10}{20}\log_2\tfrac{10}{20} - \tfrac{10}{20}\log_2\tfrac{10}{20} = 1$$

If Gender is used as attribute test condition:

$$\text{Entropy(children)} = \tfrac{10}{20}\left[-\tfrac{6}{10}\log_2\tfrac{6}{10} - \tfrac{4}{10}\log_2\tfrac{4}{10}\right] \times 2 = 0.971$$

$$\text{Gain Ratio} = \frac{1 - 0.971}{-\frac{10}{20}\log_2\frac{10}{20} - \frac{10}{20}\log_2\frac{10}{20}} = \frac{0.029}{1} = 0.029$$

If Car Type is used as attribute test condition:

$$\text{Entropy(children)} = \tfrac{4}{20}\left[-\tfrac14\log_2\tfrac14 - \tfrac34\log_2\tfrac34\right] + \tfrac{8}{20} \times 0 + \tfrac{8}{20}\left[-\tfrac18\log_2\tfrac18 - \tfrac78\log_2\tfrac78\right] = 0.380$$

$$\text{Gain Ratio} = \frac{1 - 0.380}{-\frac{4}{20}\log_2\frac{4}{20} - \frac{8}{20}\log_2\frac{8}{20} - \frac{8}{20}\log_2\frac{8}{20}} = \frac{0.620}{1.52} = 0.41$$

Ink: the Gender tree with its counts (M, 10/20: C0 6, C1 4; F, 10/20: C0 4, C1 6) and the
weighted entropy written from it; "Gain / Split ⇒ 1 - 0.971"; the last step for Car Type,
(1 - 0.380)/1.52.

Check: all right. Car Type counts (C0, C1): Family 1, 3; Sports 8, 0; Luxury 1, 7.

## Slide 78: Limitation of Information Gain: Ways to tackle. Problem Type 10

Finally, if Customer ID is used as attribute test condition:

$$\text{Entropy(children)} = \tfrac{1}{20}\left[-\tfrac11\log_2\tfrac11 - \tfrac01\log_2\tfrac01\right] \times 20 = 0$$

$$\text{Gain Ratio} = \frac{1 - 0}{-\frac{1}{20}\log_2\frac{1}{20} \times 20} = \frac{1}{4.32} = 0.23$$

Inference: Thus, even though Customer ID has the highest information gain, its gain ratio is
lower than Car Type since it produces a larger number of splits

Ink: "IG ⇒ Root" with Customer ID ticked, "GR ⇒ Root → Car type" with Car Type ringed: the two
measures pick different roots. The measures listed: Entropy, Gini Index, IG, Gain Ratio
(ticked), beside a tree with Car type as its root.

Check: right.

| Attribute | Gain | Split information | Gain ratio |
| --- | --- | --- | --- |
| Gender | 0.029 | 1 | 0.029 |
| Car Type | 0.620 | 1.522 | 0.408 |
| Customer ID | 1 | 4.322 | 0.231 |

## Slide 79: Minimum Description Length Principle

$$h_{MAP} = \arg\max_{h \in H} P(D|h)P(h) = \arg\max_{h \in H} \log_2 P(D|h) + \log_2 P(h) = \arg\min_{h \in H} -\log_2 P(D|h) - \log_2 P(h) \quad (1)$$

Interesting fact from information theory: The optimal (shortest expected coding length) code
for an event with probability $p$ is $-\log_2 p$ bits.

So interpret (1):

- $L_{C1}(h) = length(h) = -\log_2 P(h)$
- $L_{C2}(D|h) = length(misclassifications) = -\log_2 P(D|h)$

→ prefer the hypothesis that minimizes $length(h) + length(misclassifications)$

Ink: a pyramid with "CPU", "Drive" and "Tape" from top to bottom, arrows pointing up at both
sides (a comparison with computer storage; the words are hard to read).

## Slide 80: Minimum Description Length Principle. Problem Type 11

Consider the decision trees shown in Figure (number missing). Assume they are generated from a
data set that contains 16 binary attributes and 3 classes, $C_1$, $C_2$, and $C_3$. Compute the
total description length of each decision tree according to the minimum description length
principle.

Which decision tree is better, according to the MDL principle?

- (a) Decision tree with 7 errors: root → $C_1$ and a second test → $C_2$, $C_3$. 2 internal
  nodes, 3 leaves.
- (b) Decision tree with 4 errors: root → left test → $C_1$ and a further test → $C_1$, $C_2$;
  root → right test → $C_2$, $C_3$. 4 internal nodes, 5 leaves.

Ink: the trees labelled $T_1$ and $T_2$. "$2^4$ ⇒ 16, 4 bits" to name one of 16 attributes.
"$2^2$ ⇒ 4, 2 bits" to name a class: $C_1$: 00, $C_2$: 01, $C_3$: 10, with 11 left over
($C_4$).

## Slide 81: (no title) Handwritten working for Problem Type 11

This page is only in the new version. All ink, in red:

Total cost = # internal nodes × cost of internal nodes + # leaf nodes × cost of leaf nodes +
# misclassifications × cost of misclassification

- 1st tree: $2 \times 4 + 3 \times 2 + 7 \times \log_2(n) = 14 + 7\log_2(n)$
- 2nd tree: $4 \times 4 + 5 \times 2 + 4 \times \log_2(n) = 26 + 4\log_2(n)$

An arrow from $n$ says "# of attributes".

| $n$ | $T_1$ | $T_2$ | Better |
| --- | --- | --- | --- |
| 8 | $14 + 7 \times 3 = 35$ | $26 + 12 = 38$ | $T_1$ |
| 16 | $14 + 7 \times 4 = 42$ | $26 + 4 \times 4 = 42$ | equal |
| 32 | $14 + 7 \times 5 = 49$ | $26 + 4 \times 5 = 46$ | $T_2$ |

(The "Better" column is added here; on the slide the winner is ticked.)

Check: the sums are right. $n$ is the number of training examples, not of attributes: naming
which example is wrong takes $\log_2 n$ bits. The number of attributes is 16 and is already in
the cost of 4 per internal node.

## Slide 82: Minimum Description Length Principle. Problem Type 11

Answer:

Because there are 16 attributes, the cost for each internal node in the decision tree is:

$$\log_2(m) = \log_2(16) = 4$$

Furthermore, because there are 3 classes, the cost for each leaf node is:

$$\lceil \log_2(k) \rceil = \lceil \log_2(3) \rceil = 2$$

The cost for each misclassification error is $\log_2(n)$.

The overall cost for the decision tree (a) is $2\times4 + 3\times2 + 7\times\log_2 n = 14 + 7\log_2 n$
and the overall cost for the decision tree (b) is $4\times4 + 5\times2 + 4\times5 = 26 + 4\log_2 n$.
According to the MDL principle, tree (a) is better than (b) if $n < 16$ and is worse than (b)
if $n > 16$.

Ink: "better", "n < 16" and "n > 16" underlined.

Check: the "4×5" should read $4 \times \log_2 n$; the result is right. The two are equal when
$3\log_2 n = 12$, that is $n = 16$.

## Slide 83: Minimum Description Length Principle

- MDL principle provides a way of trading off hypothesis complexity for the number of errors
  committed by the hypothesis.
- May select a shorter hypothesis that makes a few errors over a longer hypothesis that
  perfectly classifies the training data.
- Provides one method for dealing with the issue of overfitting the data.

## Slide 84: Minimum Description Length Principle

**Occam's razor: prefer the shortest hypothesis**

MDL: prefer the hypothesis $h$ that minimizes

$$h_{MDL} = \arg\min_{h \in H} L_{C_1}(h) + L_{C_2}(D|h)$$

where $L_C(x)$ is the description length of $x$ under encoding $C$

Example: H = decision trees hypothesis, D = training data labels

- $L_{C1}(h)$ is # bits to describe tree $h$
- $L_{C2}(D|h)$ is # bits to describe $D$ given $h$
  - Note $L_{C2}(D|h) = 0$ if examples classified perfectly by $h$. Need only describe
    exceptions
- Hence $h_{MDL}$ trades off tree size for training errors

Ink: underlines only.

## Slide 85: Practice Exercises (for Students)

1. Which of the below discretization best suits to transform the attribute "Annual Income" for
   decision tree construction? Use entropy as decision criteria.
   - Annual Income ( <=85k, >85k & <=200k, >200k )
   - Annual Income ( <=90k, >90k )
2. If binary split is recommended for attribute "Marital Status" which of the combination of
   splits best fits? Justify your comment using entropy.
3. Use the results of part 1) & part 2) and Build a decision tree classifier using ID3
   algorithm ie., Information gain and entropy measures. Grow the complete decision tree.
4. Use the test data to post prune the built tree. Try to prune atleast two internal nodes and
   choose the best of the trials

Table C, version C1 (row 6 Married), and:

Test Data / Prune Set / Validation Set

| Owner | Marital | Income | Default |
| --- | --- | --- | --- |
| No | Single | 85k | No |
| Yes | Single | 100k | Yes |
| Yes | Divorced | 70k | No |
| No | Married | 90k | Yes |

Ink: "post prune" put in quotation marks; under it "(Pre pruning, not > 0.85)" (the word before
the sign is hard to read). Under "ID3", a "T" and "IG".

Check, for part 1: the parent's entropy is $E(3,7) = 0.881$. The three-way split gives groups
(Yes, No) of 1, 3 / 2, 3 / 0, 1 and weighted entropy 0.810, gain 0.071. The split at 90k gives
2, 3 / 1, 4 and 0.846, gain 0.035. The three-way split is better by entropy. For part 2:
{Married} against {Single, Divorced}, weighted entropy 0.600, gain 0.281.

## Slide 86: Revision for Mid Term Examination

**Review of uploaded Question Paper**

Important Note to students:

- Check the taxila announcement for any exam related details/ question pattern/ sample
  questions.
- Handout mapped prescribed book sections, class discussions, practice exercises shared in all
  the slides must be revised for the exam preparation
- Since the mid term exam is CLOSED BOOK mode, no reference material is allowed and hence
  formula needs to be learnt by the students
- Queries may not be answered once the exam starts.
- **Kindly Plan ahead to get your preparation queries resolved before the EXAM START DATE of
  your batch.** (red)

## Slide 87: Additional References

- Decision Tree: the link of slide 42
- Overfitting: https://www.youtube.com/watch?time_continue=1&v=t56Nid85Thg and
  https://www.youtube.com/watch?v=y6SpA2Wuyt8
- Random Forest: https://www.stat.berkeley.edu/~breiman/RandomForests/

## Slide 88: Thank you !

Required reading: same as slide 43.

## About the course and the exam

- The eleven "Problem Types" the deck names: 1 choose the root by entropy (17 to 22), 2 go on
  splitting a mixed node (23), 3 predict a new example (38, 39), 4 confusion matrix (40), 5
  thresholds for a multi-way split (52), 6 best binary split of a continuous attribute (54), 7
  pre-pruning (58 to 60), 8 post-pruning (61 to 63), 9 compare models (68), 10 gain ratio (77,
  78), 11 minimum description length (80 to 82).
- Slide 4, ink: continuous values, overfitting and MDL are for contact session 8, with
  "Midterm Exam" beside them.
- Slide 23 says that hyperparameter limits for overfitting come after the mid-term. The deck
  itself covers them in the second session (slides 55 to 63).
- Slide 86: the mid-term is closed book, formulas must be learnt, and the practice exercises
  in all slides are part of the preparation.

## What the new version changed

`slides-first-version.pdf` has 87 pages; `slides.pdf` has 88. The pages were compared as
pictures and by their embedded text.

- **No printed text, formula, table or number differs.** The mistakes listed at the top are in
  both versions.
- **Slides 1 to 51 are the same**, the first session's ink included.
- **One page is new: slide 81**, the handwritten MDL working (total cost in words, both trees,
  and $n$ = 8, 16, 32). Old pages 81 to 87 are now 82 to 88.
- **The second session's ink is new**: slides 52 to 59, 61 to 67, 70 to 80, 82, 84 and 85 (new
  numbering) were clean before. The ink that adds content: the
  three-way temperature split (52), weighted entropy for a threshold of 65 (54), the error
  against complexity graph (55), training accuracy 100% and test accuracy 25% (57), majority
  vote for Square (58), error rates before and after pruning (62, 63), Gini by hand (72, 73),
  the ID-like example (75), split information for 20 customers (76), counts for Gender (77),
  and bits for attributes and classes (80).
- Slides 60, 68, 69, 83 and 86 to 88 are the same as before.
