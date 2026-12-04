# Blind test: week 2 post 06, after the picture-first rewrite

Blind test report: 06-judging-a-model-and-the-workflow.md

I read only the post. Pass 1 used the eight figures (SVG shapes and visible text, with aria-labels ignored) and the eight captions. Pass 2 used the prose. I edited nothing.

Key to the "From" column: F = figures and captions alone (answered in pass 1). P = needs the prose. N = not answerable.

Totals: 38 F (32 K questions, 6 X questions), 73 P, 0 N.

## Answers

| Q | Answer | From | Quote that carries it | Note |
| --- | --- | --- | --- | --- |
| K1 | Before anyone relies on it. Judging is also a step of the workflow (step 7 scores the model). | P | "Before anyone relies on a trained model, two things are asked of it"; "Judging is also one step of the machine learning workflow" | The post never says which step is the judging step. The reader has to match it to "Step 7 scores the model". |
| K2 | How often its answers are right, and whether a person can see why | P | "how often its answers are right, and whether a person can see why it gave them" | The tradeoff axes name both qualities, but the figures do not say these are asked first. |
| K3 | They tend to work against each other | F | tradeoff caption: "They run from the top left to the bottom right, the corner that is high on both is empty" | The prose adds "On hard problems". |
| K4 | Yes | F | catsdogs caption: "\"Always cat\" scores 90 percent and finds no dog." | |
| K5 | It starts at step 1, deciding whether to use machine learning. It ends at step 7, then using the model. | F | workflow: "1 machine learning?" ... "7 analyse mistakes", then "good enough" to "use the model" | The intro says the workflow ends at "a final score on data the model has never seen". See figure note 6. |
| K6 | The scores that compare settings must come from rows the model was not trained on, and the split makes the final score trustworthy. The split is made before any training. | P | "The scores that compare settings must come from rows the model was not trained on, so before any training the labelled rows are shuffled and split into three sets." | The split caption says when each set is used. It does not say why the data is split, or when the split is made. |
| K7 | No | P | "No one kind of model is best for every problem." | |
| K8 | Into deciding what you want to learn from the data, because that decides which models are worth trying | P | "Most of the effort in choosing one goes into deciding what you want to learn from the data, because that question decides which models are worth trying." | |
| K9 | 80 percent | F | catsdogs: "right: 45 cats" and "accuracy 45 / 50 = 90%" | The rule comes from the worked example. The prose states it outright: "80 right out of 100 is 80 percent". |
| K10 | Week 1's handwriting and spam examples. Loosely, the word means how well a model performs. | P | "It was the performance measure P of week 1's handwriting and spam examples, and the word is also used loosely for how well a model performs." | |
| K11 | How easily a person can see why a model gave a particular answer | P | "Interpretability is how easily a person can see why a model gave a particular answer." | The readable caption hints at it ("from easiest to read to hardest") but never uses the word. |
| K12 | It has one slope to read: the price changes by w for each unit of mileage | F | readable: "one slope to read"; caption: "one slope" | Prose: "changes by the same amount, the slope w". |
| K13 | Follow its questions from the top box down to an answer | F | readable: "follow its questions / to the answer"; caption: "one path of questions from the top box to an answer" | |
| K14 | Many trees combined by a vote, each tree built from a different random sample. There are too many trees to follow by hand. | F (random sample: P) | readable: "hundreds of trees / and a vote"; prose: "builds each tree from a different random sample of the data and combines their answers by a vote, so the forest as a whole cannot be followed by hand" | The prose's "so" ties "cannot be followed" to the random samples and the vote. The real reason, the number of trees, appears only in the figure. |
| K15 | It has layers of units and millions of numbers, so it gives no reason a person can follow | F | readable: "layers of units, / millions of numbers" | Prose: "gives no reason that a person can follow". |
| K16 | Lowest | F | tradeoff: the deep neural network sits at the bottom right | The "on hard problems" qualifier is only in the prose: "On hard problems the methods easiest to interpret tend to be the least accurate". |
| K17 | Linear regression top left. Decision tree lower and further right. Nearest neighbours just below the middle, left of centre. Random forest on the right, above the middle. Deep neural network bottom right. | F | tradeoff point labels | See figure note 2. |
| K18 | The top right, high on both | F | tradeoff dashed box: "nothing is / high on both" | |
| K19 | Random forest | F | caption: "the random forest comes closest to it" | Checked against the drawing. Its distance to the top right corner is about 91 units. The next nearest point is about 169. |
| K20 | When a method high on both exists for the problem | P | "Where a method high on both exists for a problem, it is the one to choose; otherwise one quality is traded for the other." | |
| K21 | No | F | caption: "The positions are a rough opinion; no experiment measured them." | |
| K22 | No | P | "on a small, simple table, a straight line can do as well as a deep network." | |
| K23 | Nearest neighbours: the previous post. Linear regression: later weeks. Neural networks: a later subject. | P | "Nearest neighbours ... is in [Instance-based and model-based learning]; the other methods come in later weeks, and neural networks in a later subject." | |
| K24 | A model whose reasons cannot be seen. The usual example is a deep neural network. | P | "A model whose reasons cannot be seen is called a black box ... Deep neural networks are the usual example." | |
| K25 | It can be right for the wrong reason. In many jobs the reason is part of the answer. | P | "The first is that a model can be right for the wrong reason."; "The second reason is that in many jobs the reason is part of the answer." | |
| K26 | On the snow, because every wolf in the training photos stood on snow | F | wolves caption: "every wolf stands on snow, so the snow alone tells the two apart" | |
| K27 | The researchers chose the photos that way on purpose, to see whether people would spot the flaw | P | "the researchers had chosen the photos that way on purpose, to see whether people would spot the flaw once the model's reasons were shown" | |
| K28 | No. A husky on snow reveals the flaw, and so does an explanation method. | F (explanation method: P) | caption: "Test photos of the same kind are all answered right, and a husky on snow is called a wolf."; prose: "An explanation method ... found the snow" | |
| K29 | Refusing a loan. Blocking a sign-in as suspicious. | P | "A system that refuses a loan, or blocks a sign-in as suspicious, will be asked why" | |
| K30 | When someone, such as the customer or an auditor, will ask why | P | "there a slightly less accurate model whose answers can be explained is often the better choice" | |
| K31 | Accuracy (performance) against interpretability | P | "Two qualities are then weighed against each other."; step 4: "weighing the interpretability needed against the performance seen" | The tradeoff figure shows the two axes but does not say they are weighed. |
| K32 | The more accurate model | P | "Where nobody will ask why, as in suggesting the next song to play, the more accurate model usually wins." | |
| K33 | One class of the label is far more common than another | P | "Class imbalance, one class of the label far more common than another" | |
| K34 | 90 percent | F | catsdogs: "accuracy 45 / 50 = 90%" | |
| K35 | It finds none. It never looks at an animal's features. | F (count), P (what it looks at) | "dogs found: 0 of 5"; prose: "It never looks at an animal's features" | |
| K36 | A rule that always gives the most common class. It scores that class's share of the rows, 90 percent here. | P | "A rule that always gives the most common class is called a majority-class baseline ... it scores exactly that class's share of the rows" | The figure gives the 90 percent but not the name. |
| K37 | Well above 90 percent | P | "a real model has to do well above 90 percent before its accuracy alone shows that it learned anything" | |
| K38 | 92 percent | F | catsdogs: "accuracy 46 / 50 = 92%" | This assumes it still gets all 45 cats right, as the figure shows. |
| K39 | 99.998 percent | P | table: "1 card payment in 50,000 is fraud \| 99.998% \| no fraud" | |
| K40 | Counting the answers for each class, as the confusion matrix does | P | "Counting the answers for each class shows what accuracy hides" | The figure shows "dogs found" counts but does not say this. |
| K41 | The share of the animals called dogs that really are dogs. It is 1 of 1 for the second model. | P | "Precision for dogs is the share of the animals called dogs that really are dogs: 1 of 1 for the second model." | |
| K42 | Cats wrongly called dogs (false positives) | P | "It falls when cats are wrongly called dogs, which are false positives." | |
| K43 | A number that combines precision and recall. It is taught in later weeks. | P | "Later weeks teach precision properly, with the F1 score, which combines precision and recall into one number." | |
| K44 | Recall, precision or the F1 score | P | "Any of the three could replace accuracy on the horizontal axis" | The reader has to work out that "the three" means recall, precision and F1. |
| K45 | Data, training, a model, and predictions. In practice there are seven steps. | P (seven steps: F) | "In outline it has four stages: data, training, a model, and predictions. In practice it has seven steps" | |
| K46 | There is a pattern to find. The problem cannot be solved analytically. There is data that shows the pattern. | P | "there is a pattern to find; the problem cannot be solved analytically ...; and there is data that shows the pattern" | |
| K47 | No. It is a comparison of two timestamps. | P | "Whether an access token has expired is a comparison of two timestamps, so nobody should train a model for it." | |
| K48 | Gather the data | F | workflow: "2 gather the data" | |
| K49 | Gaps, typing errors and odd values. It also puts the data in the form the model expects. | P | "fix its gaps, typing errors and odd values, put it in the form the model expects" | The figure says only "3 clean, visualize". The prose describes steps 2 and 3 together, so the reader must use the figure labels to tell them apart. |
| K50 | Step 3 | P | "look at it before trusting it, which is exploratory data analysis"; figure: "3 clean, visualize" | The prose says "Steps 2 and 3". Only the figure's "visualize" places it in step 3. |
| K51 | The kind of model, how its mistakes are counted, and what keeps it simple | P | "Step 4 chooses three things: the kind of model ...; how its mistakes are counted; and what keeps it simple." | |
| K52 | One number for how wrong the model is on a set of rows. Smaller is better. | P | "one number for how wrong the model is on a set of rows, where smaller is better" | |
| K53 | An extra penalty that keeps the model simple | P | "Regularization is an extra penalty that keeps the model simple." | |
| K54 | The parameter values that make the loss as small as possible on the training rows | P | "the search for the parameter values that make the loss as small as possible on the training rows" | |
| K55 | A number the model learns, such as the slope of a line | P | "A parameter is a number the model learns, such as the slope of a line." | |
| K56 | A setting chosen before training that training does not change. Step 6 trains with several settings and keeps the best. | P | "settings chosen before training that training does not change ... it trains the model with several settings and keeps the best" | The split figure shows the loop ("for each setting, such as k") but not the term. |
| K57 | The results, and the mistakes: which rows it gets wrong and why | F (in part) | workflow: "7 analyse mistakes"; caption: "if the results are good enough" | Prose: "looks at which rows it gets wrong and why". |
| K58 | Steps 2 and 3 | P | "These two steps usually take most of the time." | |
| K59 | The model goes on to be used | F | caption: "the model goes on to be used if the results are good enough" | |
| K60 | Usually back to step 5, to train again. Sometimes back to step 3, to fix the data. | F | caption: "you usually go back to step 5 to train again, and sometimes to step 3 to fix the data" | The prose adds the conditions: "when the training or the settings need more work" and "when the mistakes point at the data, such as wrongly typed labels or a kind of example that is missing". |
| K61 | Debugging | P | "It works like debugging: run, look at what went wrong, change one thing, and run again." | |
| K62 | Understanding the domain comes before step 1. Deployment (using the model, and retraining it) comes after step 7. | P | "understanding the domain ... comes before step 1, and deployment comes after step 7" | |
| K63 | When the goal or the data changes | P | "When the goal or the data changes, the loop starts again from the top." | |
| K64 | Data representation, parameter optimization, and model evaluation and selection | P | numbered list under "Every machine learning problem has three parts" | |
| K65 | k in k-nearest neighbours, the number of clusters K, and the depth of a decision tree | P | "Three examples: the number of neighbours k ...; the number of clusters K ...; and the depth of a decision tree" | The figures give only k. |
| K66 | Hyperparameter search is the outer loop, with a whole training run inside each turn | F | split caption: "Inside the loop, each setting gets a whole training run on the training set"; dashed box: "for each setting, such as k" | Prose: "an outer loop with a whole training run inside each turn". |
| K67 | One load test | P | "each load test is one training run" | |
| K68 | So that the scores that compare settings come from rows the model was not trained on | P | same sentence as K6 | |
| K69 | The model learns from it | F | split: an arrow from the training bar to "training run" | Prose: "its parameters, or for k-nearest neighbours the stored rows". |
| K70 | Comparing settings and keeping the best | F | split caption: "a score on the validation set"; box: "keep the best" | |
| K71 | After every choice has been made. Once. | F | split caption: "The test set waits until every choice has been made, and scores the chosen model once." | |
| K72 | 60 percent training, 20 validation, 20 test | F | split: "A common split", with bars labelled "60%", "20%" and "20%" | Drawn to scale (checked). |
| K73 | Doing well on data never seen in training. The test score estimates it. | P | "Doing well on data never seen in training is called generalization, and the test score estimates it." | |
| K74 | k=1: training 100, validation 84. k=3: 95 and 88. k=5: 93 and 91. k=7: 92 and 89. | F | search figure line-end labels | Positions checked to scale. |
| K75 | k = 5 is picked. The test score, 89, is reported. | F | search: "kept", and "test rows 89" with "k = 5, once"; split: "report this score" | |
| K76 | Every training row is its own nearest neighbour | P | "With k = 1 every training row is its own nearest neighbour" | |
| K77 | It has learned details of its own training data that do not carry over. It scores far better on training rows than on unseen rows. | P (the sign: F) | prose: "has learned details of its own training data that do not carry over to new rows"; search: "widest gap: overfitted" | |
| K78 | The best of four validation scores is partly luck, and the test rows played no part in the choice | P | "the best of four scores on the same 200 validation rows is partly luck, and the test rows played no part in the choice" | |
| K79 | The test set becomes part of the choosing, and its score overstates how the model will do | P | "the test set has become part of the choosing, and its score overstates how the model will do on new data" | |
| K80 | A test suite that code has been changed against until it passes | P | "A test suite works the same way" | |
| K81 | Regression, a kind of supervised learning, because the price is a number | P | "The price is a number, so this is regression, a kind of supervised learning" | |
| K82 | Objective, data, preprocess, explore, form of the model, scoring, optimize, evaluate | P | car steps table | |
| K83 | Plain linear regression has no hyperparameters to tune | P | "Plain linear regression has no hyperparameters to tune, so this job needs no validation set." | |
| K84 | One car's mileage (x) and price (y) | P | car table; "one feature and one label" | |
| K85 | Four rows are far too few to learn from, or to split | P | "Four rows are far too few to learn from, or to split" | |
| K86 | ŷ = w x + b | P | display formula | The line caption says "The parts of the equation" but never writes the equation. |
| K87 | x is the mileage, ŷ the predicted price, y the true price, w the slope, and b the predicted price at x = 0 | F | line figure: "mileage x", "true y", "predicted ŷ", "w", "b"; caption: "b is the predicted price at x = 0" | The word "intercept" is only in the prose. |
| K88 | One multiplication and one addition | P | "a prediction is one multiplication and one addition" | |
| K89 | In later weeks | P | "Later weeks teach linear regression in full" | |
| K90 | No, rarely | P | "These methods are rarely written from scratch" | |
| K91 | The classic methods and tools for choosing between models, in Python | P | tools table | |
| K92 | PyTorch, started at Meta (then Facebook). TensorFlow, from Google. | P | tools table | |
| K93 | A Java library of the classic methods, run from menus or called from Java code | P | tools table | |
| K94 | In Python, each step of the workflow is code you write and can read. Weka's menus do the steps for you. | P | "its menus do the steps for you; in the Python libraries each step of the workflow is code you write and can read" | |
| K95 | Compare it with the majority-class baseline, and count the answers for each class | P | "Compare any accuracy with the majority-class baseline, and count the answers for each class." | |
| K96 | 90 percent. It catches no spam. | F (by analogy) | catsdogs "always cat" panel | The answers block gives 180 / 200 = 0.9. |
| K97 | The answers on the other class (its recall, or the confusion matrix), because always answering A also scores 95 percent | F (by analogy; named only in P) | catsdogs: "dogs found: 0 of 5"; answer 2 | |
| K98 | w and b are parameters. k and K are hyperparameters. | P | answer 3, and the definitions of parameter and hyperparameter | |
| K99 | The test set was used to choose, so the reported score is too high. Choose k on a validation set, then score the chosen model once on the test set. | P | "If settings are changed until the test score looks good, the test set has become part of the choosing" | The split caption also says what to do instead. |
| K100 | Step 3 | F | workflow: the "fix the data" arrow goes to step 3 | Prose: "such as wrongly typed labels". |
| K101 | The decision tree, because the bank must give a reason for each refusal | P | "A system that refuses a loan ... will be asked why ... a slightly less accurate model whose answers can be explained is often the better choice." | |
| X1 | No | P | "on any one data set the order can change" | |
| X2 | No. "Always cat" also scores 90 percent. | F | catsdogs caption | |
| X3 | No, that is normal | P | "It is a little below the best validation score of 91, and that is normal" | |
| X4 | No | F (weak) | split caption: "A common split" | Only the word "common" carries this. The post never names another split. |
| X5 | No. k=1 scored 100 on training and worst (84) on validation. | F | search: "84", "100", "widest gap: overfitted" | |
| X6 | No. Sometimes it goes back to step 3, or on to using the model. | F | workflow caption | |
| X7 | The deep network, because nobody will ask why | P | "suggesting the next song to play, the more accurate model usually wins" | |
| X8 | Nothing by itself. Always saying "healthy" also scores 99.9 percent. | F (by analogy) | catsdogs caption; the fraud row in the baseline table (P) makes it direct | |
| X9 | No. A written rule can decide it. | P | "the problem cannot be solved analytically, meaning with a known formula or with rules that can be written down"; the access token example | |
| X10 | Score both on the validation set. Score the one you keep once on the test set. | F (the prose says depth is a hyperparameter) | split caption; prose: "the depth of a decision tree" | |

## Not answerable

None. Every question has a quote in the post.

## Gaps: questions I could answer from my own knowledge but not from the post

There are no outright gaps. Four answers rest on thin support:

- **X4:** only the word "common" says that 60, 20, 20 is not fixed. No other split is named.
- **K14:** the prose's "so the forest as a whole cannot be followed by hand" follows a clause about random samples and the vote. The real reason, hundreds of trees, appears only as a figure label.
- **K49 and K50:** the prose treats steps 2 and 3 as one ("Steps 2 and 3 gather the data, fix its gaps ..."). What step 3 alone does, and that exploratory data analysis belongs to step 3, comes only from the figure label "3 clean, visualize".
- **K1:** the post says judging "is also one step of the machine learning workflow" but never says which step.

## Figures that suggest something wrong

1. **tradeoff, the box label "nothing is high on both".** Inside the figure this reads as a universal rule. The prose says the opposite can happen: "Where a method high on both exists for a problem, it is the one to choose", and "on any one data set the order can change". The caption softens it ("rough opinion"), but the label itself is absolute.
2. **tradeoff, nearest neighbours.** The point (139.9, 126.4) sits below and to the left of the random forest (250.9, 95.4).
   - This says a random forest beats nearest neighbours on both accuracy and interpretability.
   - It breaks the "top left to bottom right" run the caption describes.
   - The post says a forest "cannot be followed by hand", while nearest neighbours "answers by a vote of the stored rows closest to a new one", which a person can be shown. Nothing explains why nearest neighbours is placed lower.
   - The readable figure leaves nearest neighbours out, so the reader has no basis for its position.
3. **readable, the linear regression panel.** The drawn line does not run through the middle of its four dots:
   - Three of the four dots are below it.
   - The dot at x=76 is about 12.6 units below the line, in a panel about 46 units tall.
   - A best-fit line would be flatter (slope about -0.26 against the drawn -0.38).

   This is minor at icon size, but it shows a "fitted" line that misses its points.
4. **line figure.**
   - It draws five cars (four grey dots plus the marked car), but the table has four cars, A to D. The caption calls the line made-up but does not say the dots are made-up too, so a reader may try to match dots to cars and fail.
   - The line rises, so it says price goes up with mileage. Most readers expect a used car to get cheaper as its mileage rises, and the post does not comment. A least-squares fit to the four table cars also comes out positive (about +3.3), so the table and the figure agree. Both are odd to a reader.
5. **search, the column headers.** "validation" (x=86, about 83 percent) and "training" (x=266, exactly 100 percent) sit at fixed places, not over the values. "training" right above the 100 percent tick can read as "every training score is 100". The caption explains which end is which, so this is minor.
6. **workflow.**
   - Both return labels, "train again" and "fix the data", sit in the same gap between the inner and outer return lines. Only the caption makes clear which label belongs to which arrow.
   - The figure ends at an unnumbered "use the model" box. The intro says the workflow runs "to a final score on data the model has never seen", and the prose later puts deployment after step 7 "for a whole project". Where the workflow ends is told three slightly different ways.

The wolves, catsdogs and split figures suggest nothing wrong.

## Number check

All of these agree:

- **Accuracy and baselines:** 80/100 = 80 percent. 45/50 = 90 percent. 46/50 = 92 percent. The two points between them match "adds two points". Baselines: 9,900/10,000 = 99 percent, and 49,999/50,000 = 99.998 percent. Precision 1 of 1.
- **Test yourself answers:** 180/200 = 0.9. 91 - 88 = 3 points, as answer 6 says.
- **catsdogs counts:** each panel has 45 triangles (rows of 25 and 20) and 5 squares. All 5 squares are filled in panel 1. 1 outline and 4 filled in panel 2. The brackets cover the missed squares.
- **split widths:** 170.4, 56.8 and 56.8 of 284 are exactly 60, 20 and 20 percent. The labels are centred on their bars.
- **search positions:** the axis runs from 80 percent (x=56) to 100 percent (x=266), 10.5 units per point. Every line end matches its label: 84, 100, 88, 95, 91, 93, 89, 92, and test 89. The gaps (16, 7, 2, 3) make k=1 the widest, as labelled. The best validation score, 91 at k=5, matches "kept".
- **search row counts:** 1,000 rows split 600/200/200 match the 60/20/20 split and "200 test rows". "Best of four scores" matches the four settings.
- **tradeoff:** the random forest is the point nearest the empty corner. No point falls inside the dashed box.
- **readable shapes:** the slope triangle's corners sit exactly on the line. The tree path's accent boxes and lines connect correctly. There are 12 small trees, and 4 by 4 units with all 48 links between layers.
- **line figure:** the w step's ends and the predicted ŷ ring sit exactly on the line. b is at the line's start, x = 0.
- **workflow:** the back arrows end on steps 5 and 3.

No number disagrees. The one count mismatch is five dots in the line figure against four cars in the table (figure note 4).
