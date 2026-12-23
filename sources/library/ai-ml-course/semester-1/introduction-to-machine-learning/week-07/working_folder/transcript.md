# Transcript: Machine Learning, week 7 (lecturer B)

Lecture held 2026-12-12 (Saturday; from the recording's own creation time), 00:00:03 to 02:15:27. It starts decision trees: what a tree is, entropy, weighted entropy, information gain and the full ID3 tree for play tennis. Made readable from `../transcript.vtt` in three parts. Marks: `[Q]` / `[A]` a student question and its answer, `[Instructor asks]` / `[Class]` a question put to the class and the replies, `[heard: ...]` a corrected mis-hearing, `[unclear: ...]` a best guess, `[check: ...]` a point where the lecture or slide is wrong or needs care, `[on screen: ...]` what was drawn. People are not named. "D slide N" is the decision tree deck "CS7 & CS8", `../slides.pdf`, typed out in `slides.md` here. The class reached D slide 41; the second half of the deck is for week 8.

---

## Part 1 of 3 (00:00:03 to 00:42:06)

The part opens the new topic, decision trees, after trouble with the slide deck and writing pad. The instructor places decision trees among the nonlinear classifiers (D slide 6), builds a first tree by common sense on the vertebrate table (D slides 7 and 8), names the parts of a tree, and answers a student's questions about missing features. She then shows that one data set allows many trees and that an exact one is not wanted (D slide 10), reads a tree as rules (D slide 12), and brings in entropy as the measure of impurity.

### What the class already knows, and the plan (D slide 4)

[00:00:35] The new topic is the decision tree.

[Instructor asks] [00:00:35] Does the class know anything about decision trees, even a vague idea?

[Class] [00:00:58] A student says it is like the conditional pseudo logic from school days: if something is true, go this way, else go another way.

[00:01:15] The instructor says that is partly correct. It is like taking continuous decisions, like the flow charts from school: in this case do this, else do that, moving from one step to another. In machine learning it is a really good classifier. She calls the session easy and quickly relatable.

[00:04:54] Today covers information theory and entropy-based decision tree construction. The other three topics of the module (continuous valued attributes, avoiding overfitting, minimum description length) come in the next class, the last one before the mid-term. The mid-term syllabus runs up to decision trees, up to whatever is covered in CS 8.

### Linear and nonlinear classifiers (D slide 6)

[00:04:54] When do we use logistic regression? When there are only two classes (a binary classifier) and the model is going to be linear. If a linear model cannot be used, there are many powerful nonlinear classifiers that can handle complex decision boundaries. The decision tree is one of them. Others are the random forest classifier, support vector machines, gradient boosting models, XGBoost and neural networks.

[00:06:31] The class has probably heard most of these names, but may not have linked them to linear versus nonlinear models. When the problem is purely linear, logistic regression is the go-to model. Otherwise we choose another model based on the problem being solved. After the mid-term the course covers only classifiers, all of these except neural networks, which are a separate course next semester [unclear: she says "I think in your next semester"].

[00:07:33] With two classes and a linear model, logistic regression gives a straight separating line. The cost function $J(\theta)$ (cross entropy) is optimised to find the line, and points above and below a threshold are given class names. The picture shows a somewhat high error rate, or misclassification rate: many blue crosses fall in the red area and red crosses in the blue area. That shows that a simple linear model may not be sufficient, or optimal, for many problems.

[00:08:35] Kernel models come in here. There are linear and nonlinear kernels. With a linear kernel the classes can be separated by a straight line or hyperplane; linear kernels are usually used for large data sets. With a nonlinear kernel the data has curved or complex boundaries. The SVM (RBF kernel) panel shows a curved boundary line, very tailored to the points. Nonlinear kernels suit small and medium data sets. With very large data they become difficult, and there is a tendency to overfit, which we do not want.

[00:08:35] The decision tree is another nonlinear model; its boundary line in the picture is also very worked up around the points. Neural networks are nonlinear too. In a nonlinear model the decision function allows nonlinear combinations of the features, so the classifier can handle a complex boundary: this is not a plane where one can simply put a threshold. The question for today is how a decision tree reaches such a boundary.

### A first tree by common sense: mammal or non-mammal (D slide 7)

[Instructor asks] [00:09:36] The table lists vertebrates with eight features X1 to X8 (name, body temperature, skin cover, gives birth, aquatic creature, aerial creature, has legs, hibernates) and a class label. There are many labels (mammal, reptile, fish, amphibian, bird), but the objective is only mammal versus non-mammal. If this were a printout in front of you, which feature would contribute most to the decision?

[Class] [00:11:19] A student says gives birth. Another says body temperature.

[00:11:39] The instructor says either is reasonable. Just from the column headers, without looking inside the data, common sense gives a clue: mammals are always warm-blooded, and mammals always give birth. That is how we land on an important feature out of the eight.

[00:11:39] Take body temperature as the first, most important feature, and take a decision on it. Basic science seems to say that all warm-blooded animals are mammals [heard: "warm-related", "warm-bleated"]. Split the data into yes (warm-blooded) and no. The yes side also holds the penguin and the pigeon, which are birds. So not all warm-blooded animals are mammals: the split shows that.

[00:13:43] Take gives birth as the second important feature, and split the yes side again into yes and no. The birds, pigeon and penguin, do not give birth. The rest (human, whale, bat, cat, porcupine) do. So if the objective is only mammal or non-mammal, the first important feature is body temperature and the second is gives birth, and with these two features a new animal can be classified. [on screen: she draws the tree in ink: Body Temp, then yes to Gives Birth, whose yes and no branches end in mammal and non-mammal, marked "converge".]

[00:14:45] If someone gives you this tree, and its training and validation errors are good, you can apply it to test data.

[00:15:05] A decision tree is all based on this, nothing more. Here common sense selected the features. In a real decision tree we compute scores mathematically, and the scores decide the most significant feature, the second most significant, and so on. Not every data set can be worked out by common sense, and not every one is a page long. For bigger data too, a decision tree is about finding the first, second and third most important features until pure nodes are reached. Here gives birth = yes is all mammals and gives birth = no is all non-mammals, so the nodes are pure. She also says the tree has converged: it reached convergence with two features.

[00:16:06] The whole advantage of a decision tree is that it keeps asking one question: which feature is more significant? If the answer is only partly right, that tells us the tree has to grow further, until it converges or reaches pure nodes.

### The parts of a tree: nodes and edges (D slide 8)

[00:16:06] Each box is a node, in the same sense as in network science, where nodes are connected by edges. The topmost feature, here body temperature, is the root node. A pure node, where we stop, is a leaf node.

[00:17:33] Gives birth is an internal node: neither the root nor a leaf. A larger tree has many internal nodes. The links, or branches, connect one layer to the next. An internal node always denotes a test on an attribute.

[00:17:33] By edges (network science calls them in-degree and out-degree; she uses "in edges" and "out edges" to keep it simple) [on screen: she writes this table]:

| Node | In edges | Out edges |
|---|---|---|
| Root node | 0 | more than 0 (at least two, usually) |
| Internal node | 1 | 2 or more |
| Leaf node (class label) | 1 | 0 |

She says the root should have at least two outgoing edges, but at least more than zero for sure. The leaf node tells the class label; it is the end of the tree, so nothing goes out of it. Many books use this terminology, which is why she introduces it. [check: at 01:11:33 she draws a node with only one outgoing edge (Wind, whose only value is Strong) and says an intermediate node should have at least one edge, which differs from "2 or more" here.]

[00:19:34] The aim is the final tree, whose final nodes are pure, using the information each feature contributes to the decision.

### Questions: what if a feature is missing?

[Q] [00:19:56] A student asks: in the example, suppose one feature is missing, such as body temperature. Can we still decide mammal or non-mammal?

[A] [00:20:20] If the value is missing in the test record, the tree cannot go either yes or no. This is where data pre-processing comes in: the same pre-processing steps applied while creating the training data have to be applied to the test data. Then there is a value to use. Otherwise you cannot go further, and the tree is of no use for that record.

[Q] [00:20:49] The student asks whether the model would give an error saying the feature should be included.

[A] [00:21:05] Missing data should have been dealt with already: the data must be given in the form the model was trained on. No model works otherwise.

[Q] [00:21:16] Another student rephrases: would we arrive at a pure node if an important feature is missing?

[A] [00:21:24] We could not. Imagine teaching a toddler colours by showing different colours, and then asking them to name the colour of an object without showing the object. They could never know. The tree likewise needs the data. Missing values were imputed by some procedure in training, and the same procedure has to be followed on the test data. In her own experience she never had missing data at the test phase, but the student is right that it has to throw an error, because the tree does not know what to identify there.

[00:22:27] On the other hand, the final tree here uses only body temperature and gives birth. It does not use the other six features (vertebrate name, aquatic creature, can fly or not, and so on). If one of those is missing, it does not matter.

[Q] [00:23:18] The student checks: so if some other feature is missing, a record still reaches a leaf node?

[A] [00:23:24] Yes, because the decision uses only these two features. In one of the coming examples too, one feature is never used for a decision (Temperature in the play tennis tree).

[00:23:40] This is one beauty of a decision tree. With thousands of records, the moment you go yes or no at the first node, at least a quarter of the data is no longer considered [unclear: her "1/4" is a rough figure]; at the second layer another portion is cut away. So a decision tree is fast, because it need not consider the whole data at every step.

### Play tennis: rule-based, and robust to imbalance (D slide 9)

[00:24:20] A decision tree is a simple rule-based system that uses statistical measures. It looks like a flow chart, but the measures let us prioritise the nodes. The example has four features (outlook, temperature, humidity, wind) that decide whether to go out and play tennis (she also says golf).

[00:24:20] A rule-based classifier like this should not be affected by class imbalance. She counts the labels in the table as seven yes and seven no, so almost balanced [on screen: "7 - Yes, 7 - No"]. [check: the table on D slide 9 has 9 yes and 5 no, and D slide 16 onwards uses [9+, 5-].] Even with unbalanced data the tree can still be reached.

[00:25:24] In the dissertation semester she notices people using models without considering the balance of the class label. If the labels are highly imbalanced, either use the right sampling method to bring balance, as discussed last class, or use a decision tree, because it is more robust to imbalanced classes. At the least, treat a decision tree as the baseline model: if the model you chose works better than that baseline, well and good. Keep this in mind: with imbalanced data, go for a decision tree. [check: D slide 17 says "Class balancing is recommended before building". Trees built on entropy or Gini can also lean to the majority class, so "robust" is a relative claim.]

[00:26:24] All the features contribute to the class label. The tree may first check outlook, then humidity, and then reach yes or no: the leaf node.

[00:26:24] What if there is no pure split? In real-world data we cannot expect one always, even if the tree is grown huge. Then we need a stopping criterion, which will come later. [on screen: "Pure split", "Stopping criteria".]

### One data set, many trees (D slide 10)

[00:27:28] The next example is loan default. The features are: is the person a home owner (binary), marital status: single, married or divorced (categorical), and annual income (continuous). The class is Defaulted Borrower. The same data allows several trees, (a) to (d) on the slide:

- (a) Use no feature: one node, Defaulted = No.
- (b) Home owner only. Every home owner is a non-defaulter, so home owner = yes gives "not a defaulter". She describes the other side as defaulter. [check: on the slide both branches of (b) say Defaulted = No, since under home owner = no the majority, 4 of 7, did not default.]
- (c) Under home owner = no there are both defaulters and non-defaulters, so use one more feature, marital status. A married person never defaulted; single or divorced is Defaulted = Yes.
- (d) Use all the features: under single or divorced, also test annual income with a threshold, less than 80K is No and 80K or more is Yes. How to reach the threshold 80K will be learned later.

One could also start with annual income and threshold it at 80K.

[00:29:38] So there is no one possible tree; there are many, four even for this tiny data. The question is which tree to look for.

[Instructor asks] [00:29:38] Do we want the exact solution or a sophisticated solution (a near optimal one)?

[Class] [00:30:49] A student says exact, since in the end we are trying to work out the class.

[Instructor asks] [00:30:54] From the lens of overfitting, which do you want? It has to generalise well.

[Class] [00:31:05] A student says we definitely do not want overfitting [unclear: the captions are broken here].

[00:31:10] The instructor agrees: we do not want overfitting, so we do not want an exact solution tailored to this data. We want a near optimal solution that generalises well to the test data.

[00:31:21] A very popular algorithm for decision trees is Hunt's algorithm [heard: "Hunts"]. She says it uses an entropy-based measure. Others are ID3 (she is not sure of the full name; it is Iterative Dichotomiser 3 [heard: "interactive"]), C4.5 and CART. They were developed later. This module covers Hunt's algorithm and ID3. [on screen: "Hunt's algo, ID3, C4.5, CART", with Hunt's and ID3 ticked.]

[00:31:34] There are different ways to split when a feature has more than two values. For marital status the slide clubs single and divorced against married and reaches near pure nodes; how that was done has not been explained yet. The split is not always binary: marital status can also be split three ways into single, married and divorced. The next class shows how the clubbing is done and how the income threshold is reached. For now the focus is on binary splits.

### Why not the exact tree?

[Q] [00:33:19] A student asks why the sophisticated solution was chosen over the exact one.

[A] [00:33:24] An exact model gives 100% accuracy on the validation data [check: on the training data]. Can it guarantee similar accuracy on test data? An exact model is a very complex model. As complexity rises, the training error falls but the testing error rises: overfitting, from the earlier sessions [on screen: she sketches the two error curves, "Testing" and "Train", against complexity]. A tree tailored to the training data alone cannot address the nuances of the testing data.

[00:34:19] We want something less complex. Complexity here means the layers of the tree: the top node, the next layer of nodes, and so on. An exact tree has very many layers.

[00:35:16] An example on a blank slide: student data with four features X1 to X4, a yes/no class and 8 records. An exact tree has one path to walk for each student: 8 records and 8 leaf nodes.

[Instructor asks] [00:36:19] Would you prefer this tree? Is it learning anything?

[Class] [00:36:52] No.

[00:36:53] It is tailored to the given data only. A ninth record, from the test data, has to match one of those rows; otherwise it demands another branch. With four features (yes/no each) there are $2^4 = 16$ possibilities, but the tree addresses only 8 and has no class label for the rest. The training and validation error is very low and the accuracy very high, but the tree is not learning; it only makes a flow chart of the existing 8 records.

[00:38:01] So we want a sophisticated tree, where each yes or no covers multiple cases and which can address the nuances of real data.

### Reading a tree as rules (D slide 12)

[00:38:01] Some textbooks write trees with the symbols for conjunction (the inverted V, $\land$, for AND) and disjunction (the normal V, $\lor$, for OR), as in digital theory. The play tennis tree gives three cases in which the class is yes:

- Outlook is sunny AND humidity is normal: go out and play.
- Outlook is overcast: go out and play; no other feature needs checking.
- Outlook is rain AND wind is weak (wind speed is less): go out and play.

That is $(\text{Outlook}=\text{Sunny} \land \text{Humidity}=\text{Normal}) \lor (\text{Outlook}=\text{Overcast}) \lor (\text{Outlook}=\text{Rain} \land \text{Wind}=\text{Weak})$.

[00:39:04] A test point: outlook sunny, temperature hot, humidity high, wind strong. The tree does not use temperature, so it is ignored. The moment outlook is sunny, everything on the right-hand side of the tree is discarded, and the tree looks at humidity. Humidity is high, so the answer is already no. Wind is never considered, nor is temperature.

[00:40:09] A decision tree makes classification easy because, while walking one branch, the decision is made irrespective of the other branches. The rest of the features are cut away. Once we have the rules of the tree, we can predict a new sample as yes or no.

### How to choose the first feature: entropy

[00:41:12] How do we know that outlook is the most important feature, and that humidity is the second when it is sunny? One measure is entropy, derived from information theory.

[Class] [00:42:01] A student recalls it as randomness.

[00:42:06] Yes, it can be called that. It came first from thermodynamics and was then applied in information theory, where it is about randomness. From the lens of a decision tree it is the measure of impurity: remember this. She asks whether, by common sense, we want high entropy or low entropy.

(Cut: the part ends as she asks the question; the answer opens part 2.)

---

## Part 2 of 3 (00:42:46 to 01:25:05)

This part defines information and entropy (D slides 13 to 16), checks the entropy formula against pure and mixed groups, and then works Problem Type 1 in full: the entropy of the class label and the weighted entropy of all five features of the EnjoySport table (D slides 17 to 22), which gives the root node. It goes on to what to do when a branch is not pure, when to stop growing the tree (D slide 23), and opens information gain (D slide 24).

### Entropy is a measure of impurity: we want it low

[Instructor asks] [00:42:46] Do we want high impurity or low?

[Class] [00:42:57] Less impurity.

[00:42:58] Less impurity: remember this strongly, because it can confuse you later. Entropy is the measure of impurity. Textbooks also call it disorder, unpredictability or uncertainty. All of these mean impurity, something we do not want to have high.

[Q] [00:43:25] A student asks: if entropy is high, will the model not have a chance to learn from more varied kinds of data?

[A] [00:43:45] Right now this is not about the model. It is about identifying features: how do we know that outlook is the most significant feature, and that the second is humidity on the left-hand side and wind on the right-hand side? With several features (temperature, humidity, wind), how do we pick the significant one at each layer of the tree? For that the first measure is entropy, and we aim for a low value, never a high one.

### Information, or surprise (D slide 13)

[00:44:17] All we have is the class label and information. The information $I_k$ [heard: "Iq"], which some books call surprise, is inversely proportional to $p_k$, the probability of occurrence of a class:

$$I_k \propto \frac{1}{p_k}$$

If the occurrence of the class is high, the information is low. That agrees with the idea of entropy. To turn the proportionality into an equation we use a logarithm:

$$I_k = \log_2 \frac{1}{p_k} = -\log_2 p_k$$

[00:45:20] Why base two? In information theory everything is treated in bits, zeros and ones.

### Pure and mixed groups

[Instructor asks] [00:45:20] [on screen: two groups, a "yes" group holding one class only, and a "no" group holding a mix of X (class 1) and 0 (class 2).] Which of the two is more impure?

[Class] [00:46:54] The "no" group.

[00:46:57] Yes, and it will have the higher entropy score. The first is a homogeneous split: only one class, no impurity, perhaps a proper leaf node. The second is a heterogeneous split: both labels equally, or one a little more than the other, but not a pure class. It is as good as flipping a fair coin. A decision tree aims for the homogeneous split, which means less entropy.

### The entropy formula (D slides 14 and 15)

[00:47:57] For a variable with values $x_1$ to $x_n$, some books write entropy as $I(X)$ and others as $H(X)$. It is the expected value of the information at each split or feature:

$$H(X) = E[I(X)] = E[-\log_2 P(X)]$$

[00:48:58] Over all classes: the entropy of the first class plus the entropy of the second class, hence the sigma, with the minus sign from $1/p$ brought to the front:

$$H(X) = -\sum_{i=1}^{c} p_i \log_2 p_i$$

Here $p_i$ is the fraction of records belonging to class $i$ at a given node or feature. We want $H(X)$ as low as possible.

[00:50:02] The equation is easy to remember forever: entropy is minus $p_i \log p_i$, summed over the classes, two terms for two classes and three for three. It is the weighted average of the surprise of each outcome, each multiplied by its probability. Books use different words for the same thing. For a positive and a negative class: $H(X) = -p_+\log_2 p_+ - p_-\log_2 p_-$.

[Q] [00:51:18] A student asks why the formula has an extra factor when the earlier one was only $\log p_k$.

[A] [00:51:29] That earlier quantity is the information $I_k$, not yet entropy. It only says that information, or surprise, is inversely proportional to probability. Entropy is the weighted average, and $p_i$, the fraction of records in that class, is the weight. If a class has 5 records out of 10, that is its weight; 9 out of 10 has to weigh more.

[Q] [00:52:06] The student asks where the base of the logarithm comes from, since the slide earlier had another letter in the base.

[A] [00:52:21] She first explains the sign: the inverse $1/p_k$ was taken off, which gives the minus. On the base: it comes from information theory, where everything is in bits, so base two is used.

[Q] [00:52:59] The student asks: is it two because there are two classes, yes and no?

[A] [00:53:04] No. There can be any number of classes, and the base is still two, because the derivation came from information theory with bits. She is not sure whether anyone uses base 10 or $e$; that can be checked. [check: natural logs are also used, giving "nats". The base only scales every entropy by the same factor, so the ranking of features does not change. In this course use base 2.]

### Entropy of a two-class group: 0, 1 and between (D slide 16)

[Instructor asks] [00:53:40] 14 data points, all in the same class, none in the other. Homogeneous or heterogeneous?

[Class] [00:55:06] Homogeneous.

[Instructor asks] [00:55:09] If this is an impurity score from zero to one, what score should it get?

[Class] [00:55:28] No impurity here.

[00:55:30] So we expect zero, and the formula agrees:

$$H([14+,0-]) = -\tfrac{14}{14}\log_2\tfrac{14}{14} - \tfrac{0}{14}\log_2\tfrac{0}{14} = 0$$

because $\log 1 = 0$, and 0 multiplied by any term is taken as 0.

[Instructor asks] [00:56:02] Now a heterogeneous split: three X's and three O's (or 7 and 7). Without calculating, what do you expect?

[Class] [00:56:38] Fifty-fifty. When she asks for the impurity score, the student says the impurity is about the same as the class.

[00:56:58] She corrects: it is very high impurity. The class cannot be predicted at all; it is like tossing a coin. A node like this does not help to decide the label. The formula gives the maximum:

$$H([7+,7-]) = -\tfrac{7}{14}\log_2\tfrac{7}{14} - \tfrac{7}{14}\log_2\tfrac{7}{14} = \tfrac12 + \tfrac12 = 1$$

since $\log_2 \tfrac12 = -1$ [she says "seven out of four" once for 7 out of 14].

[00:57:19] The most impure group has the highest entropy and the purest the lowest. In practice we aim for something in between but as close to 0 as possible, such as 0.1 or 0.2, not close to one. Then the split is a sophisticated one, not an exact one, and it still gives a most probable class label.

[Q] [00:58:49] A student asks whether the values, such as 14 and 0, were chosen at random.

[A] [00:58:53] Yes, they are only examples: 14 positive and 0 negative, 9 and 5, 7 and 7. The slide also has $H([9+,5-]) = 0.94$. The point is that a very pure class must get the least possible value and a very impure class the most, and that the equation does this.

### Problem Type 1: entropy of the class label (D slide 17)

[00:59:25] Back to the basic question. Entropy was brought in because we want to know the most important node first, then the second, and so on, to construct a fair tree.

The data has five features (sky, air temperature, humidity, wind, forecast) and the Y variable, enjoy sport. The fifth row is the test record, so only four records are used:

| Sky | AirTemp | Humidity | Wind | Forecast | EnjoySport? |
|---|---|---|---|---|---|
| Sunny | Warm | Normal | Strong | Same | Yes |
| Sunny | Warm | High | Strong | Same | Yes |
| Rainy | Cold | High | Strong | Change | No |
| Sunny | Warm | High | Strong | Change | Yes |

[Instructor asks] [01:00:26] For the entropy of the class label, what are the fractions of positive and negative records?

[Class] [01:01:33] Three by four and one by four.

[01:01:35] So

$$H(S) = -\tfrac34\log_2\tfrac34 - \tfrac14\log_2\tfrac14$$

and the score is given as 0.94. [check: the slide and the lecture are wrong here. $-\tfrac34\log_2\tfrac34 = 0.311$, not 0.4421, so $H(S) = 0.311 + 0.5 = 0.811$. 0.94 is the entropy of [9+, 5-].]

[Instructor asks] [01:01:35] What does this value say about the class label?

[Class] [01:02:08] A student says mostly positive. Another says entropy is high.

[01:02:18] The second is what she wants. Entropy runs from 0 to 1 and this is close to 1, so the impurity of the class label is high. We cannot use majority voting and call every new record a yes. So we have to look at the features. The way to find the significant one is to compute the entropy of each feature and take the one with the least entropy as the root node.

### Sky and air temperature (D slides 18 and 19)

[01:03:09] Sky splits into sunny and rainy.

[Class] [01:03:43] Sunny: three yes, zero no. Rainy: zero yes, one no.

[Instructor asks] [01:03:59] Is this homogeneous or heterogeneous, and what are the two entropy scores?

[Class] [01:04:10] Homogeneous; zero for both.

[01:04:23] The equation says the same: $\tfrac33\log\tfrac33 + 0\log 0$. You need not even calculate, because you know how entropy behaves for a pure class. The entropy of sky is 0, the lowest and most desirable value. It already looks like the important feature, but we go on.

[Class] [01:05:18] Air temperature: warm has three yes and zero no; cold has zero yes and one no.

[01:05:44] Again there is no need to calculate: the entropy of air temperature is also 0.

### Humidity: the weighted entropy (D slide 20)

[Class] [01:06:08] Normal: yes 1, no 0. High: yes 2, no 1.

[01:06:15] So we need the entropy of (1, 0) and of (2, 1), and then to combine them into an overall entropy. Of the four data points, normal is one out of four and high is three out of four. These weights were not discussed for the last two features because their splits were pure and gave 0 anyway.

[Q] [01:07:11] A student asks: by "pure split", do you mean that the class entropy came directly to zero, and now there is a mix of yes and no?

[A] [01:07:21] Correct. In a pure split there is nothing to work out: whenever a new record has air temperature warm, you could say with eyes closed, go out and play.

[01:07:47] The weighted entropy:

$$H(\text{Humidity}) = P(\text{Normal})\,H(1,0) + P(\text{High})\,H(2,1)$$

$$= \tfrac14\left[-\tfrac11\log_2\tfrac11 - \tfrac01\log_2\tfrac01\right] + \tfrac34\left[-\tfrac23\log_2\tfrac23 - \tfrac13\log_2\tfrac13\right]$$

A group may be pure, but out of how many records is it pure? Without that weight the measure is incomplete. She first reads out 0.94, then corrects to the slide's 0.68. [check: $\tfrac34 \times 0.918 = 0.689$, so 0.69; the slide's 0.68 comes from rounding 0.39 + 0.52 down.]

[Q] [01:09:34] A student asks: we do all this weighted entropy to see which feature can be the root node?

[A] [01:09:40] Yes. Once the root is known, we can find the second most significant node, and so on, up to the final tree. Sky and air temperature already have a score of zero and either could be picked. The rest are computed for completeness.

[Q] [01:10:06] The student suggests: we can arrange them in ascending order, and the root node is the one with entropy zero or closest to zero?

[A] [01:10:13] Correct. That is how the decision tree works behind the screens.

### Wind and forecast (D slides 20 and 21)

[01:10:28] Wind is a funny case: all four records are Strong, so there is only one branch, with yes 3 and no 1. This is why she said an intermediate node should have at least one edge.

$$H(\text{Wind}) = \tfrac44\,H(3,1) = -\tfrac34\log_2\tfrac34 - \tfrac14\log_2\tfrac14$$

given as 0.94. [check: 0.811, the same slip as for the class label.]

[Instructor asks] [01:11:33] Of humidity and wind, which would you discard?

[Class] [01:12:37] Wind.

[01:12:37] Obviously: it is too close to one, and we want it as low as possible.

[01:12:42] Forecast, for completeness: Same has 2 records (yes 2, no 0) and Change has 2 (yes 1, no 1).

$$H(\text{Forecast}) = \tfrac24\,H(2,0) + \tfrac24\,H(1,1) = 0 + \tfrac12 \times 1 = 0.5$$

[She writes the second term as H(1, 0) for a moment and corrects it to H(1, 1).]

[Q] [01:14:08] A student asks why the entropy of the final label (enjoy sport) was calculated first. Is it to see that entropy is high in the output itself?

[A] [01:14:35] It shows the imbalance of the class. If every label were yes, there would be no point in learning a decision tree. Later measures, Gini index [heard: "Genai index"] and information gain, treat this value as the parent entropy, and the child entropies are measured against it to find the significant feature. For now it answers one question: do I even need a model to learn?

### The root node, and redundant features (D slide 22)

[01:15:00] The entropy scores of the five features:

| Feature | On the slide | Recomputed |
|---|---|---|
| Sky | 0 | 0 |
| AirTemp | 0 | 0 |
| Humidity | 0.68 | 0.689 |
| Wind | 0.94 | 0.811 |
| Forecast | 0.5 | 0.5 |

[check: the slips do not change the order, so the root is the same.]

[01:16:04] The most significant feature is sky or air temperature: the lesser the impurity, the better. The tree with sky at the root and the tree with air temperature at the root are equally valid.

[Instructor asks] [01:16:04] Two features always tell the same truth: whenever it is sunny it is warm, and whenever it is rainy it is cold. What does that say from the point of view of feature compression?

[Class] [01:17:20] We can skip one of the features.

[01:17:21] Exactly: they are redundant to each other; they are correlated features. So the tree gives the class label and also shows a redundant feature that can be discarded from the data. Decision trees are used in real-world problems to reduce dimensions as well.

### When a branch is not pure (D slide 23)

[01:17:40] Real-world problems do not usually give such homogeneous splits. Suppose, for the sake of the example, humidity is the root. Normal is pure (yes 1, no 0). High has yes 2 and no 1.

[01:18:40] Three of the four records come down the High branch. We do not work on the whole data set now, only on the subset of these three records. The entropy of (2, 1) is about 0.9, nearly impure [check: 0.918], so another feature is needed. Among sky, air temperature, wind and forecast, which is the most significant here? Repeat the same procedure, measuring the entropy of each feature, but on the subset filtered by humidity. (We know sky and temperature will come to zero.)

[01:19:44] If that gives a solution, well and good. If not, add another node; each node subsets the data again, the entropies are measured on that subset, and a feature is chosen. This is how the tree grows.

### When to stop growing

[01:20:45] How long can the tree grow? Until all the training data is used up, or no more learning is possible. Or a subject matter expert (SME) may give a stopping constraint: in this domain we do not go beyond a depth of two, or four. Then, when layer four is reached, stop even if the leaves are not pure: take the majority of the yes and no records at the node as the class label.

[01:21:50] If you keep looking for full convergence you end up with a too exact tree, like the eight-student example, which will not fare well on testing data. It is better to decide a stopping criterion than to exhaust all the training samples.

[01:21:50] It is the same as in linear regression with gradient descent. There we set a threshold $\epsilon$ on old thetas minus new thetas, or on its L2 norm, and stopped once the value was equal to or less than the threshold.

[01:22:54] Going for full convergence is not what is recommended technically. The scikit-learn library [heard: "a skill and library"] has parameters for this, such as the depth of the tree, so try to fix the tree depth.

### Information gain: the expected reduction in entropy (D slide 24)

[01:22:54] Entropy is one way to measure impurity. Another is the Gini index, covered next class. The one for now is information gain.

[01:23:56] Information gain is the expected reduction in entropy. It is built from entropy only:

$$\text{Gain}(S, A) = \text{Entropy}(S) - \sum_{v \in \text{Values}(A)} \frac{|S_v|}{|S|}\,\text{Entropy}(S_v)$$

The first term is the entropy of the class label, the Y variable we are trying to predict. She calls it the parent entropy so that it is easy to remember. With it as the reference, we see how much each feature reduces the entropy.

[Instructor asks] [01:23:56] Do we want information gain high or low?

(Cut: the part ends at the question; the answers open part 3.)

---

## Part 3 of 3 (01:25:05 to 02:15:27)

This part explains why high information gain is good, then builds the play tennis tree in full with ID3 (D slides 24 to 33): parent entropy, the gain of each feature, the root, and the second level. It then covers stopping conditions (D slide 34), Hunt's algorithm against ID3, advantages and disadvantages (D slide 36), applications (D slide 37), predicting and evaluating (D slides 38 to 41), and two practical tips. It ends with the plan for the next class and the style of the exam. Repeated trouble with PowerPoint and the pen (01:41 and 01:44 to 01:49) is left out; the ink drawn before it was lost.

### High gain is good (D slide 24)

[Class] [01:25:08] A student says lower. Another says higher: the parent entropy is the entropy in the data, and we subtract the entropy of the feature from it, so more reduction is better.

[01:25:29] The more the better. Students usually confuse higher and lower in the exam, which is why she stresses it. The shortcut: it is a gain, so I want more. If it is not a gain (entropy, impurity), I do not want more.

[01:26:09] The second term is the weighted entropy of the feature, and $\text{Entropy}(S)$ is the parent entropy. Using the entropy measure alone is Hunt's algorithm; using information gain as the score is ID3. [check: Hunt's algorithm is the general scheme of splitting the records again and again until nodes are pure; it does not fix the measure. The parent entropy is the same for every feature at a node, so the lowest weighted entropy and the highest gain always pick the same feature.]

[Q] [01:27:12] A student asks: when the weighted entropy is subtracted, the overall gain gets smaller, right?

[A] [01:27:17] Yes. The second term is impurity, and the lesser it is the better. With a parent of 1, subtracting 0.2 leaves 0.8, but subtracting 0.9 leaves 0.1. A weighted entropy of 0.9 is a very impure feature, so its gain is small. The parent entropy does not change; it is common to all the features. A more impure node takes away most of it, so its gain is less.

### Play tennis: the parent entropy (D slides 25 to 27)

[01:28:17] This is the forever example for decision trees; she met it in her own master's too. The steps: first the parent entropy (the class label), then the information gain of all four features (outlook, temperature, humidity, wind), to decide the root.

| Day | Outlook | Temperature | Humidity | Wind | PlayTennis |
|---|---|---|---|---|---|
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

[01:29:20] The parent entropy also shows the balance or imbalance of the class label.

[Class] [01:29:45] Nine yes and five no.

$$H(S) = H(9,5) = -\tfrac{9}{14}\log_2\tfrac{9}{14} - \tfrac{5}{14}\log_2\tfrac{5}{14} = 0.94$$

### The gain of wind (D slides 26, 27 and 29)

[Class] [01:31:32] Weak has 8 of the 14 records: six yes and two no.

[01:31:34] Strong has the other 6 of 14: three yes and three no.

[Instructor asks] [01:32:07] One of these two entropies needs no calculation. Which?

[Class] [01:32:22] H(3, 3); the student first says it is zero.

[01:32:25] It is one: entropy is impurity. The other, $H(6,2)$, is 0.811.

$$\text{weighted entropy of Wind} = \tfrac{8}{14}\times 0.811 + \tfrac{6}{14}\times 1 = 0.892$$

$$\text{Gain}(S,\text{Wind}) = 0.94 - 0.892 = 0.048$$

[Q] [01:34:01] A student asks whether 0.811 came from the entropy of weak.

[A] [01:34:07] Yes: 0.811 is the entropy of weak, $H(6,2)$, and 1 is $H(3,3)$. The weights are 8/14 and 6/14. Those terms together are the weighted entropy, and it is subtracted from the parent entropy to give the score.

[Instructor asks] [01:34:52] Does this score look low, medium or high?

[Class] [01:35:04] Low.

[01:35:05] For information gain we want high, so wind may not be the feature of interest. We cannot be sure until we know the gains of the others.

### The gain of humidity (D slides 28 and 29)

[Class] [01:35:52] Seven high and seven normal. High: three yes, four no. Normal: six yes, one no.

[01:36:29] Before calculating, she guesses. $H(3,4)$ will be close to one, because the group is mixed and a new record could be anything. $H(6,1)$ will be lower, because most labels are yes. So there is some hope for this feature: the second term will contribute much less, and most of the burden is on the first. [She says "close to 0" for $H(6,1)$; it is 0.592.]

$$H(3,4) = -\tfrac37\log_2\tfrac37 - \tfrac47\log_2\tfrac47 = 0.985, \qquad H(6,1) = -\tfrac67\log_2\tfrac67 - \tfrac17\log_2\tfrac17 = 0.592$$

$$\text{Gain}(S,\text{Humidity}) = 0.94 - \tfrac{7}{14}\times 0.985 - \tfrac{7}{14}\times 0.592 = 0.151$$

[When she reads the last line aloud she leaves out the 7/14 weights; the slide has them.]

[01:38:08] As hoped, it is not very high but it is better than wind. Between the two, humidity is preferred: the higher the better.

[Q] [01:39:20] A student asks whether 0.94 is the entropy of the target.

[A] [01:39:23] Yes: the target variable, or class variable. "Parent" is only her word for it, easy to remember, and not a technical word. [check: "parent" is in fact used in textbooks for the node being split.]

### The root node: outlook (D slides 30 and 31)

[01:39:23] The gains of all four features:

| Feature | On D slide 30 | Recomputed |
|---|---|---|
| Outlook | 0.246 | 0.247 |
| Humidity | 0.151 | 0.152 |
| Wind | 0.084 | 0.048 |
| Temperature | 0.029 | 0.029 |

[check: D slide 30 gives wind as 0.084, which swaps the digits; D slides 27 and 29 have 0.048. She reads "0.0848" here.] Outlook has the highest gain, so it is the root node. [She calls 0.246 the "Outlook Entropy" once; it is the gain.]

[01:40:24] Outlook has three values: sunny, rain and overcast.

[01:41:34] Overcast is well and good: four records, all yes. That is a pure node, so if outlook is overcast, play, whatever the other features are. Sunny and rain have five records each and are not pure. For sunny, two of five records say play and three say do not. On sunny alone no decision can be taken. So do the same thing as before: subset the data to the five sunny records, D1, D2, D8, D9 and D11.

[Q] [01:43:04] A student asks her to repeat that.

[A] [01:43:08] We began with 14 records and computed the gain for all features. Outlook had the highest, so the tree starts there, with branches sunny, overcast and rain. One branch, overcast, has converged. The sunny and rain branches hold five records each, with both yes and no possible, so a second decision is needed there. We cannot give up; we still have to learn the next important feature when it is sunny. The information gain is computed again, this time on those five records only, not on 14.

### The second level (D slides 31 to 33)

[01:49:31] For the sunny node the procedure is the same: the entropy of the parent (now these five records), then the gain of each child feature. Outlook need not be computed again; it is already fixed at the top. The feature with the highest gain sits at this node. The rain node gets the same treatment.

[01:50:31] Sunny has three no and two yes, so the parent entropy is $H(3,2) = 0.97$. The gains (D slide 32):

- Humidity: $0.970 - \tfrac35 \times 0 - \tfrac25 \times 0 = 0.970$
- Wind: $0.970 - \tfrac25 \times 1.0 - \tfrac35 \times 0.918 = 0.019$ (0.020 recomputed) [check: the slide prints "3.5" for 3/5]
- Temperature: $0.970 - \tfrac25 \times 0 - \tfrac25 \times 1.0 - \tfrac15 \times 0 = 0.570$

[01:51:34] Humidity is highest, so it goes under sunny. High: all no (3), yes 0. Normal: all yes (2), no 0. Both are pure, so the branch has converged: sunny and high humidity, do not play; sunny and normal humidity, play.

[01:52:35] On the right, outlook is rain, again with 5 of the 14 records [she says "outlook is wind" once]. Compute the gain of humidity, temperature and wind on those five. Wind is highest, and its split is pure. [check: her numbers are not given. Recomputed: wind 0.971, humidity 0.020, temperature 0.020. D slide 33 has the two branch labels swapped: it puts D4, D5, D10 (yes) under Strong and D6, D14 (no) under Weak. In the table D4, D5 and D10 are Weak and D6 and D14 are Strong, so weak wind means play, as on D slides 9 and 12.] The tree has fully converged for this tiny data of 14 records.

[Q] [01:53:41] A student asks: for convergence, do we go on until the leaf nodes are totally homogeneous?

[A] [01:53:50] In this toy example, yes. In practice we cannot achieve it, and even if we do, it is not right.

[Q] [01:54:04] The student asks what happens in practice: do we set a constraint on how many levels to create?

[A] [01:54:17] Yes: the depth of the tree, the layers of the tree, all those constraints are given so that the tree does not overlearn. In practice no data set has just five features.

[Q] [01:54:32] The student asks: but at the leaf node we still have to decide on a class?

[A] [01:54:42] Exactly. Not all leaf nodes end up pure, and in such cases we go for majority voting. The Python library takes care of it.

### When the tree has converged (D slide 34)

[01:55:11] A model is converged if all samples of a node belong to the same class, as in the toy example, or if no data points are left because the tree has used them all. Otherwise put a limit on the layers or depth of the tree and use majority voting, or set a threshold as the criterion and stop when it is met. [The slide also lists: no attributes left for further partitioning, so majority voting decides the leaf.]

### Hunt's algorithm and ID3 (D slide 35)

[01:56:14] With the entropy-based measure it is Hunt's algorithm [heard: "Hans"]; with information gain it is ID3. She says it is just a name change, with not much mathematical difference: both use only entropy, and information gain looks at how much each feature contributes with respect to the parent entropy. Hunt's algorithm came first, ID3 later. [check: see the note at 01:26:09.]

### Advantages and disadvantages (D slide 36)

[01:57:02] Advantages:

- It is inexpensive: once constructed, the tree can be used any number of times.
- Classification is quick, because the tree always cuts the data into parts and need not consider all the features and all the data.

[Instructor asks] [01:57:02] Outlook, humidity, wind: do you notice anything off in the converged tree?

[Class] [01:58:16] Temperature is not there; not all the features were used.

[01:58:19] Yet the tree is complete and can label any future record. That is another beauty of decision trees. It works like a charm when the data is small, and interpretability is high.

[01:58:19] Disadvantages:

- With many features the tree grows exponentially (the problem of dimensionality, which she calls the "small and large P" problem [unclear: probably "small n, large p", few records and many features]).
- [01:59:25] It is a greedy approach. Like all greedy algorithms it goes for local optima rather than the global optimum, and on large data sets it can fail for that reason.
- It does not take account of interactions between attributes. Once you walk down one side of the tree, it never cares about the attribute on the other side: under outlook, on the humidity side you do not look at wind. In a few domains that is a costly mistake.
- Each decision looks through the lens of one attribute only.

[Q] [02:00:39] A student asks whether it completely neglects the wind side.

[A] [02:00:44] If outlook is sunny, would you care about the five records with rain? The student sees it. In some applications it is necessary to consider them together, but a decision tree cannot.

### Applications (D slide 37)

[02:00:54] Decision trees are good and are immune to outliers and to imbalance in the data, so they have applications in many domains: biomedical, manufacturing, banking, and buying and selling (make or buy decisions). It is still a beautiful method even after so many classification models have come. [check: "immune" is strong; see the note at 00:25:24.]

### Predicting a new record (D slides 38 and 39)

[02:00:54] For the EnjoySport tree with sky at the root, a test record with sky rainy (and air temperature, humidity and so on) is no at once. The rest of the record is not needed. [check: D slide 40 gives the true label of this record as Yes, so the tree gets it wrong.]

[Instructor asks] [02:01:54] For the play tennis tree: outlook sunny, temperature hot, humidity high, wind weak. What is the class?

[Class] [02:02:31] No.

[02:02:33] Right. Sunny leads to humidity, high leads to no, and nothing else is needed. That is why prediction is quick.

### Evaluating and comparing models (D slides 40 and 41)

[02:02:33] Evaluation is as before: train and construct the tree, test it on unseen data, and make the confusion matrix. From it come accuracy, precision, recall, true positive rate and false positive rate. Aim for the highest ROC (receiver operating characteristic) curve; that is when the model can be frozen. D slide 41 has a practice problem with training data and test data: construct the tree and test it.

[Instructor asks] [02:03:35] When comparing several models, say a logistic regression and two decision trees, which measures should you compare: training, validation or testing?

[Class] [02:04:02] A student first says it depends on the problem being solved, and then that all three matter, step by step: training first, then validation and testing.

[02:05:11] Among models, it is always the testing metrics, because they come from unseen data. Each model already knows its training and validation data. The training measures mostly judge the complexity of the model, and the validation measures are for hyperparameter tuning; both are used while working on one model. Once that model is finalised, cross-check it on the test metric. Across models, compare on the test data, with whatever measure: error, precision, recall or ROC. [on screen: "Training evaluation, validation, testing", "LR, DT1, DT2", "M1, M2, M3", "complexity", "hyperparams", "unseen".]

### Use the same pre-processing on test data

[02:06:30] That was the first tip. The second: whatever pre-processing was followed on the training data must be followed on the testing data. Otherwise they are not on a common scale. Take a salary column with three people's salaries: 2,000, 20,000 and 2,00,000. Min-max normalisation in training brings the data to the scale 0 to 1. If it is not applied at testing, the model sees alien values and gets totally confused.

[Q] [02:07:39] A student asks: do we not generally do the train test split after the pre-processing is complete?

[A] [02:07:46] She says yes, that is the best way: pre-process, then split the data randomly or however you want. But people also do them separately, because they get live data and cannot wait for it. They then forget what was done to the training data and apply the frozen model directly to live data. So keep the set of pre-processing steps in mind, and compare the models across test metrics. [check: standard practice is to split first and to learn the scaling values, such as the minimum and maximum, from the training data only, then apply them to the test data. Scaling before the split lets information from the test data leak into training.]

### Closing questions

[Q] [02:08:50] A student asks: temperature is nowhere in the final tree, so it was redundant. When the model is deployed and predicts on unseen data, do we still have to supply temperature?

[A] [02:09:38] Not needed at all. If it comes by default there is no strain in giving it. Otherwise, if you know your tree well, the performance is the same without it, because it is not used.

[Q] [02:10:02] The student explains that they mean as in programming, where a function must be called with its minimum number of parameters.

[A] [02:10:15] Yes, in that way it has to be given, but there is no need to bother about giving that value properly.

[02:10:32] The next class covers the Gini index, how the splits are done, multi-way splits and how the cut-off is chosen. Then comes the mid-term exam.

The remaining talk is about the exam and is collected below. The recording ends at 02:15:27.

---

## About the course and the exam

- [00:04:54] The mid-term syllabus runs up to decision trees, up to whatever is covered in CS 8 (the next class, the last before the exam). This class covered information theory and entropy-based construction; continuous values, overfitting and minimum description length are for the next class.
- [00:06:31] After the mid-term the course covers only classifiers (random forest, SVM and the others named), not neural networks.
- [01:25:33] Students confuse "higher" and "lower" in the exam: information gain should be high, entropy low.
- [02:10:32] Next class: Gini index, multi-way splits, cut-off values. Then the mid-term.
- [02:11:18] Asked what kind of questions to expect, she says she will walk the class through an old question paper in the next class.
- [02:11:24] All the questions will be concept-based. Nobody will ask "define decision tree" or "give the rules of a decision tree". It is a graduate school paper.
- [02:11:41] Her examples of question types:
  - Ridge regression: a large value of $\lambda$ is given and it pushes the regression coefficients towards 0. Explain why. (The result is given; the student explains it.)
  - Gradient descent: compute one or two iterations.
  - Decision tree: the same style, for example why do we expect high information gain but low entropy?
  - A case study with numbers of false negatives and false positives, for example COVID-19: which one do you trade off? It is domain-specific. There, high false negatives are not acceptable: telling infected people they are negative would spread the disease to everyone.
- [02:12:07] A page full of writing is not needed; two or three lines with the right answer are sufficient.
- [02:13:14] There are regular and make-up exams; students usually distribute their subjects between the two.
- [02:13:47] There is no scheduled doubt session, but students can write to her on Teams chat; in the exam week she replies almost immediately.
- [02:14:22] Grading is relative. About 30 marks come from the EC-1 component [unclear: that is how the captions read; compare with the handout]. Nothing to be anxious about: prepare and understand the things well.
- [02:14:22] Wherever she has asked for pen and paper practice, such as the exercise on D slide 41, do it with pen and paper. We are no longer used to it, and it will come in handy in the exam hall.
- From the slides, not spoken in this class: D slide 23 says stopping constraints set by hyperparameters "will be discussed post mid term for handling overfitting", while she says the next class (CS 8) covers overfitting and counts for the mid-term. D slide 86 says the mid-term is closed book, so formulas must be learnt.
