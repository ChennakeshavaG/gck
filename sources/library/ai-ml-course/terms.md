# Terms of the AI / ML course

One line per term of the field: the term, its meaning in plain words, the symbol used for
it if any, and the post that first explains it. Kept in the order the terms were met.
Read before writing a week; add to it when a week is handed over. See
`.claude/skills/ln/SKILL.md`.

Post paths below are under `library/ai-ml-course/semester-1/introduction-to-machine-learning/`
and are written as `ml/week-01/<file>`.

| Term | Meaning | Symbol | First explained in |
| --- | --- | --- | --- |
| machine learning | Building a program by learning it from examples, instead of writing it | | ml/week-01/01-what-machine-learning-is |
| program (in machine learning) | The mapping from input to output; what comes out of learning | | ml/week-01/01-what-machine-learning-is |
| model | The learned thing that turns a new input into an answer | | ml/week-01/01-what-machine-learning-is |
| training | Building the model from the data | | ml/week-01/01-what-machine-learning-is |
| task | What the system has to do | T | ml/week-01/01-what-machine-learning-is |
| performance measure | A computed number that says how well the task is done | P | ml/week-01/01-what-machine-learning-is |
| experience | The data the system learns from | E | ml/week-01/01-what-machine-learning-is |
| sample | One row of a data set: one recorded case | | ml/week-01/01-what-machine-learning-is |
| feature, attribute | One column of a data set: one thing recorded about every case | | ml/week-01/01-what-machine-learning-is |
| simulator | A program that imitates the real setting, so a system can try actions at no real cost | | ml/week-01/01-what-machine-learning-is |
| generative adversarial network (GAN) | A pair of models used to generate data that resembles real data | | ml/week-01/01-what-machine-learning-is |
| ham | Genuine mail, as opposed to spam | | ml/week-01/02-rules-or-learning |
| supervised learning | Learning from data in which every example carries its answer | | ml/week-01/03-kinds-of-learning |
| unsupervised learning | Learning from data with no answers: finding structure | | ml/week-01/03-kinds-of-learning |
| reinforcement learning | Learning by acting and receiving rewards or penalties, often late | | ml/week-01/03-kinds-of-learning |
| label, target | The answer column of a data set | y | ml/week-01/03-kinds-of-learning |
| labelled, unlabelled data | Data with, or without, the answer column | | ml/week-01/03-kinds-of-learning |
| input | The features of one sample, taken together | x | ml/week-01/04-supervised-learning |
| function to learn | The mapping from input to target that training looks for | f, y = f(x) | ml/week-01/04-supervised-learning |
| classification | Supervised learning where the target is a category | | ml/week-01/04-supervised-learning |
| class, classifier | One of the categories; a model that outputs one | | ml/week-01/04-supervised-learning |
| threshold | The cut-off value in a one-feature rule "if x > T, class A" | T (not the T of task) | ml/week-01/04-supervised-learning |
| parameter | A number the model learns in training | w, b | ml/week-01/04-supervised-learning |
| binary, multi-class classification | A target with two values; with more than two | | ml/week-01/04-supervised-learning |
| decision boundary | The border between the regions called one class and another | | ml/week-01/04-supervised-learning |
| weighted sum | Each feature times its own number, added up | | ml/week-01/04-supervised-learning |
| regression, regressor | Supervised learning where the target is a number; a model that does it | | ml/week-01/04-supervised-learning |
| fitting, regression line | Choosing a line's parameters to pass close to the points; the line that results | | ml/week-01/04-supervised-learning |
| clustering, cluster | Sorting rows into groups nobody defined; one such group | | ml/week-01/05-unsupervised-learning |
| Euclidean distance | Straight-line distance between two rows treated as points | | ml/week-01/05-unsupervised-learning |
| intra-cluster, inter-cluster distance | Distance inside a group (kept small); between groups (kept large) | | ml/week-01/05-unsupervised-learning |
| association | Finding rules of the form "people who buy X tend to buy Y" | | ml/week-01/05-unsupervised-learning |
| dimensionality reduction | Turning many features into fewer | | ml/week-01/05-unsupervised-learning |
| centroid | The centre of a cluster: the average of its rows, feature by feature | | ml/week-01/05-unsupervised-learning |
| semi-supervised learning | Learning from a few labelled rows and many unlabelled ones | | ml/week-01/05-unsupervised-learning |
| agent, environment | The learner that acts; everything it acts on | | ml/week-01/06-reinforcement-learning |
| state, action | The situation as the agent sees it; what the agent does | | ml/week-01/06-reinforcement-learning |
| reward, penalty | A positive or negative number that scores an outcome | | ml/week-01/06-reinforcement-learning |
| policy | The rule from state to action; what reinforcement learning learns | | ml/week-01/06-reinforcement-learning |
| exploration, exploitation | Trying other actions to learn more; using what is known to be good | | ml/week-01/06-reinforcement-learning |
| credit assignment | Working out which earlier action earned a late reward | | ml/week-01/06-reinforcement-learning |
| self-play | A system playing against itself to make its own experience | | ml/week-01/06-reinforcement-learning |
| batch, mini-batch, online learning | Training on all the data at once; on pieces; one sample at a time | | ml/week-01/07-from-data-to-a-model |
| pass (epoch) | One reading of the whole training data | | ml/week-01/07-from-data-to-a-model |
| instance-based, model-based learning | Keeping the examples and comparing at prediction time; boiling them into a model | | ml/week-01/07-from-data-to-a-model |
| learner, lazy learner | A method of building a model from data; one that does its work only when asked for an answer (instance-based) | | ml/week-01/07-from-data-to-a-model |
| k-nearest neighbours | Answer by a vote of the k stored samples closest to the new one | k | ml/week-01/07-from-data-to-a-model |
| hypothesis | A candidate for the true relation between x and y | h, H0 | ml/week-01/07-from-data-to-a-model |
| absolute (L1) error | How far a guess is from the true value, ignoring the sign | | ml/week-01/07-from-data-to-a-model |
| loss, objective function | One number for how wrong the model is; the number being optimised | | ml/week-01/07-from-data-to-a-model |
| optimization | The search for the parameters that make the loss smallest | | ml/week-01/07-from-data-to-a-model |
| regularization | An extra penalty that keeps a model simple | | ml/week-01/07-from-data-to-a-model |
| hyperparameter | A setting chosen before training, not learned | | ml/week-01/07-from-data-to-a-model |
| training set, test set | Data the model learns from; data held back to score it | | ml/week-01/07-from-data-to-a-model |
| generalization | Doing well on data never seen in training | | ml/week-01/07-from-data-to-a-model |
| interpretability | How easily a person can see why a model gave its answer | | ml/week-01/07-from-data-to-a-model |
| gradient, gradient descent | The slopes of the loss for every parameter; stepping downhill on them | | ml/week-01/07-from-data-to-a-model |
| decision tree | A learned nested if / else of yes or no questions | | ml/week-01/08-lab-a-first-decision-tree |
| root, leaf | The first question of a tree; an end point that gives the answer | | ml/week-01/08-lab-a-first-decision-tree |
| stratified split | A split that keeps each class's share the same in training and test | | ml/week-01/08-lab-a-first-decision-tree |
| accuracy | The share of test samples predicted correctly | | ml/week-01/08-lab-a-first-decision-tree |
| confusion matrix | A table of true class against predicted class | | ml/week-01/08-lab-a-first-decision-tree |
