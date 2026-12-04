# Blind test: week 1 post 05, after the picture-first rewrite

## Blind test report: week 1, post 05 "Supervised learning"

I read only `/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning.md`. I worked out the figures from their SVG shapes and visible text, and ignored aria-labels.

**Result:** of 122 questions (K1 to K111, X1 to X11):
- 42 can be answered from the figures and captions alone (F).
- 80 need the prose (P).
- 0 cannot be answered.

Four answers are weak: K6, K17, K44 and X2 (see "Gaps").

Every number checks out except one wording slip in the `whytwo` caption and one small tension in the prose about apple weight. Details are under "Number check".

### Table

| Q | Answer | From | Quote that carries it | Note |
|---|---|---|---|---|
| K1 | The features of one case plus its known answer (the label) | F | question caption: "Price is the label y ... Price becomes a feature x"; workflow caption: "the features and labels together train the model" | The prose says it in general: "Each training row holds the features of one case and, in the label column, its right answer" |
| K2 | To give the answer for new rows | F | workflow caption: "a new image goes through the same feature step, and the same model gives its answer" | |
| K3 | In post 04, Three kinds of learning | P | "It is one of the three kinds of learning" (a link to 04-kinds-of-learning) | Only a link; the title is shown in Test yourself 6 |
| K4 | The kind of label: a category makes it classification, a number makes it regression | F | kinds: "a category: one of a fixed set" next to "classification"; "a number: any amount on a scale" next to "regression" | |
| K5 | A function from a row's features to its answer | P | "Both kinds learn a function from the features of a row to its answer" | |
| K6 | How well the function does depends on the features it gets | P | "how well it does depends on the features it is given, so much of the work is choosing them" | Thin: one clause |
| K7 | Sample = a row; feature = a column; label (target) = the answer column; model = what training produces; learning algorithm = the procedure training runs | P | "a row is a sample, a column is a feature, and the answer column is the label, also called the target. The model is what training produces..." | |
| K8 | Student 1: CGPA 9.1, communication Average, aptitude Good, programming Excellent, offered Yes | P | job table, row 1 | The cgpa figure shows only S.No., CGPA and Job? |
| K9 | Cumulative grade point average: the average grade over the whole degree, out of 10 | P | "CGPA, the cumulative grade point average, is a student's average grade over the whole degree, on a scale of 10." | |
| K10 | It is the answer wanted for a new student; its values are categories, so it is a class label | P | "Job offered? is the label, because it is the answer wanted for a new student, and its values are categories, so it is a class label." | The kinds figure alone gives only the kind |
| K11 | Attributes, predictors | P | "also called attributes or predictors" | |
| K12 | No: it only numbers the rows | P | "S.No. only numbers the rows ... so it is not a feature" | |
| K13 | 4 features, 5 samples | P | "the table has four features and five samples" | The cgpa caption gives "five students" |
| K14 | No, far too few; a real set has hundreds or thousands of rows | P | "Five rows are far too few to learn from; a real data set would hold hundreds or thousands of past students." | |
| K15 | Price | F | question: the boxed "y" in the Price row under "price?"; caption: "Asked for the price, Price is the label y" | |
| K16 | Fuel economy in kilometres per litre | P | "Mileage its fuel economy in kilometres per litre" | |
| K17 | One row for every car sold | P | "A real table has such a row for every car sold." | No number is given |
| K18 | Both are rows of features whose answer is known for past cases and wanted for new ones. The job label is a category (classification); the car price is a number (regression) | P | "The answers are known for past students and past sales, and wanted for new ones."; kinds caption | The difference comes from the figures; what they share needs the prose |
| K19 | Supervised learning where the label is a category from a fixed set | F | kinds: "a category: one of a fixed set", "classification" | The prose gives the formal definition |
| K20 | A class is one value of the category; a classifier is a model that does classification | P | "Each value is a class, and a model that does classification is a classifier." | |
| K21 | Predicting a job offer; predicting a car's brand | F | kinds: "Job offered?" under "classification"; question: the "brand?" column under "classification" | The prose adds spam, faces, fraud and others |
| K22 | Supervised learning with a number on a scale as the label; a regressor is a model that does it | P | "Regression is supervised learning in which the label is a number on a scale ... a model that does it is a regressor" | "Regressor" appears only in the prose |
| K23 | No: it is a label, but not a class label | P | "A price is a label but not a class label, because the word 'class' is kept for categories" | The kinds figure supports this, but the term is in the prose only |
| K24 | Both kinds predict | P | "sometimes called a 'prediction problem', though both kinds predict" | |
| K25 | A classifier is like an allow-or-deny permission check; a regressor is like an estimate of how long a request takes | P | "a classifier is like a permission check that returns allow or deny, and a regressor is like an estimate of how long a request will take" | |
| K26 | Classification; Price becomes a feature | F | question caption: "Brand is the label, Price becomes a feature x, and the problem is classification" | |
| K27 | More samples, more informative features, fewer redundant features | P | "more samples, more features that carry information about the answer, and fewer redundant features" | |
| K28 | They rule out more wrong rules | P | "More samples rule out more wrong rules, as the CGPA rule showed." | |
| K29 | When it tells something about the answer that the others do not | P | "A new feature helps only if it tells something about the answer that the others do not" | |
| K30 | With few rows, it may seem by chance to separate the classes | P | "with few rows it can mislead, because by chance it may seem to separate the classes" | |
| K31 | A feature that can be worked out from the others | F | bmi caption: "BMI is worked out from height and weight, so beside them it says nothing new." | |
| K32 | BMI = weight in kg / (height in m)² | F | bmi: "A: 70 / 1.75² = 22.9", with the headings "height (m)" and "weight (kg)" | The prose has the formula too |
| K33 | 22.9 | F | bmi: "A: 70 / 1.75² = 22.9" | 70 / 3.0625 = 22.86 |
| K34 | Any one of the three | P | "any one of the three can be dropped without loss" | The figure and caption alone point only at BMI |
| K35 | Keeping only BMI drops two columns and loses information | F | bmi: "BMI alone: all three alike"; caption: "Keep only BMI, and A, B and C can no longer be told apart." | |
| K36 | A larger table, slower training, and in some algorithms the same evidence counted twice | P | "a larger table, slower training, and ... the same evidence counted twice" | |
| K37 | Two features that rise and fall together; one can be dropped with little loss | P | "More often two features rise and fall together, and one of them can be dropped with little loss" | |
| K38 | CGPA: an offer when CGPA is at least 8.4 (any cut-off between 8.3 and 8.4 works) | F | cgpa caption: "Every offer is at 8.4 or above, so a cut-off anywhere in the shaded band fits all five." | |
| K39 | Student 5: excellent aptitude and programming, and no offer | P | "student 5 has excellent aptitude and programming skills, and no offer" | |
| K40 | No: none of them can be worked out from CGPA | P | "they are not redundant, because none of them can be worked out from CGPA" | |
| K41 | The rows do not fix where the cut-off goes, so a student at 8.35 is unknown; other rules fit too | F | cgpa: "cut-off: anywhere here"; "new student, 8.35" with "?" | The prose adds "other rules fit all five rows too, some without CGPA" |
| K42 | Benign: not cancer. Malignant: cancer | P | "benign, meaning it is not cancer, or malignant, meaning it is" | whytwo's "missed cancers" hints at it |
| K43 | 5 malignant, 6 benign | F | cutoff: 5 triangles and 6 squares; caption: "triangles malignant, squares benign" | |
| K44 | At 15.5 mm, because small tumours are mostly benign and large ones mostly malignant | P | "Small tumours are mostly benign and large ones mostly malignant, which suggests a cut-off: call every tumour larger than 15.5 mm malignant." | Partial: why exactly 15.5 is left to infer |
| K45 | The benign tumours of 18 and 23 mm | F | cutoff caption: "The filled squares, benign tumours of 18 and 23 mm ... the rule calls them malignant." | |
| K46 | No | F | mistakes caption: "The count never falls below 2"; twofeatures caption: "which no threshold on size could tell apart" | |
| K47 | x_i: the features of sample i; y_i: its label; n: the number of samples (11) | P | "x_i is the features of the i-th sample ..., y_i its label, and n the number of samples, eleven here" | |
| K48 | That y depends on x in some regular way | P | "Supervised learning assumes that y depends on x in some regular way" | |
| K49 | y = f(x) | P | "the function to learn: y = f(x)" | |
| K50 | Nobody writes it: the learning algorithm finds it, and the f it finds is the model | P | "Nobody writes f by hand: the learning algorithm works it out from the pairs, and the f it finds is the model." | |
| K51 | Samples outside the training pairs | P | "on samples outside the pairs" | |
| K52 | Only whether y is a category or a number | P | "Classification and regression differ only in whether y is a category or a number." | |
| K53 | Malignant if size > T, otherwise benign | F | cutoff: "says benign" left of the line, "says malignant" right of it | The strict ">" is only in the prose formula and the code |
| K54 | No, the two are unrelated | P | "this T is unrelated to the T for task" | |
| K55 | A person chose the form (one comparison); training finds the value of T | P | "A person chose the form of the function, one comparison, and training finds the value of T." | |
| K56 | A number that training chooses | P | "A number that training chooses is a parameter of the model" | |
| K57 | Try T from 0 to 40 mm in 0.5 mm steps, count the mistakes on the known tumours, keep the fewest | P | "tries thresholds from 0 to 40 mm in steps of half a millimetre and keeps the one with the fewest mistakes" | |
| K58 | The first one it reaches | F | mistakes caption: "keeps 12 mm, the first threshold it reaches with 2" | |
| K59 | 12 mm, because only a strictly better threshold replaces the best so far | P | "the loop keeps 12 because only a strictly better threshold replaces the best so far" | The value is in the figure; the reason is in the prose |
| K60 | A model of fixed form whose numbers are chosen to fit known examples | P | "a model of a fixed form, with numbers chosen to fit the known examples" | |
| K61 | 14, 19.5 or 25 mm | F | whytwo: "T = 14 mm", "T = 19.5 mm", "T = 25 mm", each with a count of 2 | Answered without running the demo |
| K62 | 6 at the far left (all called malignant, so the 6 benign are wrong); 5 at the far right (all called benign, so the 5 malignant are wrong) | F | mistakes: level 6 labelled "all malignant", level 5 labelled "all benign"; the shape counts in cutoff | |
| K63 | 2 | F | mistakes caption: "The count never falls below 2" | |
| K64 | 12 to just under 16, 18 to just under 21, and 23 to just under 27 mm | P | "The count is 2 from 12 to just under 16 mm, from 18 to just under 21 mm and from 23 to just under 27 mm." | The figure's coloured stretches can be read only roughly (ticks every 10 mm) |
| K65 | Twice, a malignant tumour is just smaller than a benign one (16 and 18, 21 and 23), so every T gets at least one of each pair wrong | F | whytwo caption: "Each dashed line joins a malignant tumour to a slightly larger benign one, and wherever T goes, one tumour of each pair is wrong" | See the wording issue below |
| K66 | Size does not hold the information: tumours of nearly the same size are in different classes | P | "moving the threshold cannot add information that size does not hold" | |
| K67 | Add a feature | P | "The usual remedy is to give the model more information: a second feature." | twofeatures shows it working |
| K68 | 14 mm makes 2 false alarms; 25 mm makes 2 missed cancers | F | whytwo: "2 false alarms", "2 missed cancers"; caption: "the kind of mistake is not" | |
| K69 | A false negative. Moving T makes the system flag more cases or fewer | P | "a missed cancer is a false negative"; "how a system is set to flag more cases or fewer, which is what moving T does" | |
| K70 | x = (size, age), with two dimensions | P | "x is the pair (size, age) ... x has two dimensions" | |
| K71 | Yes, for these eleven tumours | F | twofeatures caption: "A straight line puts every benign tumour (square) on one side and every malignant one (triangle) on the other." | True only for this made-up data |
| K72 | Their patients are aged 70 and 28 | F | twofeatures caption: "are in patients of 70 and 28" | |
| K73 | Place it by its size and age; the side of the line it falls on gives the class | F | twofeatures: "says malignant" above the line, "says benign" below it | |
| K74 | The border between the regions a classifier gives to each class | F | through caption: "A decision boundary runs between the points, to keep the classes apart." | The prose defines it |
| K75 | A point, a line, a flat sheet | F | boundaries: "1 feature: a point", "2 features: a line", "3 features: a flat sheet" | |
| K76 | The learning algorithm; three numbers | P | "The learning algorithm places it ... a straight line here is an equation with three numbers" | |
| K77 | Real data has many features, so nobody can see where the boundary goes | P | "each adding a dimension to x, so nobody can see where the boundary goes" | |
| K78 | No, it can be a curve | P | "A straight boundary is not always enough: the classes may be divided by a curve" | |
| K79 | It bends round single points and does badly on new data (overfitting) | P | "can get every training sample right only by bending round single points, and then it does badly on new data" | |
| K80 | SVMs look for the widest gap. Linear regression predicts a number (trees, forests and neural networks can too) | P | methods table: the SVM row ("widest gap") and the Linear regression row ("a number") | |
| K81 | Neural networks | P | "All except neural networks are taught in this subject" | |
| K82 | A classifier: tell by what a method predicts, not by its name | P | "Logistic regression is a classifier despite its name"; "look at what the method predicts, not at its name" | |
| K83 | Training: images, features, training (with labels), model. Predicting: new image, features, model, answer. The feature step and the model are the same in both | F | workflow: two rows, with dashed "the same" lines joining the features boxes and the model boxes | |
| K84 | An image is not a row of a table, so someone has to decide what to measure | P | "An image is not a row of a table, so someone decides what to measure in each image and then measures it." | |
| K85 | Turning raw data into feature values | P | "Turning raw data ... into feature values is feature extraction" | The workflow caption says "images become features" but does not name the term |
| K86 | A person, guided by the question being asked | P | "the question being asked guides the person who picks the features" | |
| K87 | Colour, shape, weight, number of legs | P | the fruit table columns; "colour, shape ..., height, weight, the number of legs and the shape of the tail" | |
| K88 | Brown, shape "neither", 20 kg, 4 legs; labelled animal and dog | P | fruit table, row 3 | |
| K89 | Binary: two classes. Multi-class: more than two | P | "Classification with two classes is binary classification, and with more than two, multi-class classification." | |
| K90 | The apple and the tomato match on every feature | P | "an apple and a tomato, are both red, round, light and without legs" | |
| K91 | It is exactly what is unknown for a new image | P | "for a new image it is exactly what is not known" | |
| K92 | Features and labels go in; a model comes out | F | workflow: arrows from "features" and "labels (y)" into "training", then an arrow to "model" | |
| K93 | Here it counts samples; in week 2 post 05 it numbers the features of one sample | P | "Here a subscript on x counts samples ...; in Instance-based and model-based learning, x_1 and x_2 are instead the first and second features of one sample." | |
| K94 | On labelled images kept out of training | P | "checked on labelled images kept out of training, comparing its predictions with the known answers" | |
| K95 | It goes through the same feature step | F | workflow caption: "a new image goes through the same feature step" | |
| K96 | Every weight is read 1000 times too large, so the answers are wrong without any error | F | units caption: "Sent in grams, the same apple is read as 150 kg and lands among the animals." | |
| K97 | Yes | P | "including values that no example had" | The fit figure only implies it |
| K98 | Feature: the year. Label: the September Arctic sea ice extent. It fell unevenly from about 7 or 8 million km² (1979) to under 4 million (2012) | P | "one feature, the year, and as its label the extent of Arctic sea ice each September"; "fell unevenly from about 7 or 8 million square kilometres to under 4 million" | The figure gives only the shape, with made-up points |
| K99 | A straight fit and a curved fit both close to the points, then far apart at a later year | F | fit caption: "Both pass close to the measured years. At a later year they are far apart" | |
| K100 | Classification: between the classes. Regression: through the points | F | through: "between the classes", "through the points" | |
| K101 | Choosing a function's numbers so it passes as close as possible to the points; a line has a slope and an intercept | P | "Fitting is choosing the numbers in a function so that it passes as close to the points as possible. A straight line has two, its slope and its intercept" | |
| K102 | The straight line says the ice shrinks by the same amount each year; the curve says the shrinking speeds up. They disagree at a later year, where the curve is far lower | P | "The straight line says the ice shrinks by the same amount every year, and the curve says the shrinking speeds up" | Where they disagree is in the figure; what each one says is prose only |
| K103 | Nothing in the data shows how the quantity behaves there | P | "nothing in the data shows how the quantity behaves there" | |
| K104 | No, because of overfitting | P | "the closer fit is not always the better model, because of overfitting" | |
| K105 | By its distance from the true value; off by 1,50,000 | F | error: "off by 1,50,000"; caption: "Each is judged by its distance from the true price." | |
| K106 | Regression | F | kinds caption: "A price can be any amount on a scale, a number." | |
| K107 | It describes only those five rows | P | "a rule read off them describes only those rows" | |
| K108 | (a) classification, (b) regression, (c) classification, (d) regression | F | kinds: "a category: one of a fixed set" against "a number: any amount on a scale" | (c) is a trap: digits look like numbers. Only the Answers block says "The digits are names of classes here" |
| K109 | Label: heart disease. Not a feature: patient ID. Redundant: one of the two heights | P | "S.No. only numbers the rows ... so it is not a feature"; bmi caption; "any one of the three can be dropped" | The Answers block confirms |
| K110 | Two, both missed cancers (the 16 and 21 mm tumours) | F | whytwo: "T = 25 mm", "2 missed cancers" | |
| K111 | The deployed counts are lower than in training, so spam with links in its images looks ordinary; nothing fails, and more spam gets through | F | workflow caption: "the same feature step"; units caption | Answered by analogy with the units figure |
| X1 | No: they add nothing here, but they cannot be worked out from CGPA | P | "yet they are not redundant, because none of them can be worked out from CGPA" | |
| X2 | No: one gives 2 false alarms, the other 2 missed cancers, and the two are very different for a patient | P | "For a patient, a missed cancer and a false alarm are very different things." | The post does not say which is worse; it points to post 02 |
| X3 | 12 mm, the first it reaches; later ties do not replace it | P | mistakes caption: "the first threshold it reaches with 2"; "only a strictly better threshold replaces the best so far" | |
| X4 | No | P | "A straight boundary is not always enough"; "When the features do not separate the classes, no boundary gets every example right." | The figures alone suggest yes |
| X5 | The learning algorithm | P | "The learning algorithm places it, as it chose T" | |
| X6 | No | P | "the closer fit is not always the better model"; "A fit can agree with the data and still be wrong outside its range." | |
| X7 | A classifier | P | "Logistic regression is a classifier despite its name" | |
| X8 | Sale price: regression. Sold within a month: classification (binary) | F | kinds; question caption: "Asked for the price ... regression. Asked for the brand ... classification." | |
| X9 | Any one of the three (total = price per unit × quantity) | P | "any one of the three can be dropped without loss" | The figure alone would point only at total price |
| X10 | Three: benign 18 and 23 mm called malignant (2 false alarms) and malignant 16 mm called benign (1 missed cancer) | F | mistakes: one step above 2 between 16 and 18 mm; cutoff caption (benign 18, 23); twofeatures caption (malignant 16 mm) | Reading "3" means interpolating between the labelled ticks 2 and 4. The Answers block confirms |
| X11 | It still returns answers, and they are wrong | F | units caption | |

### Not answerable

None. These four are weak:
- **K44:** "why 15.5" is answered only with "small tumours are mostly benign". The real reason, that it sits just under the smallest malignant tumour (16 mm) so every malignant one is right, has to be inferred from "The cut-off gets every malignant tumour right".
- **X2:** "not equally good" is answerable, but the post never says which mistake is worse for a patient. It points to post 02.
- **K17:** there is no number for a real car table, only "a row for every car sold".
- **K6:** the reason rests on one clause.

### Gaps (I know the answer, but the post does not quite carry it)

- Why the cut-off is placed exactly at 15.5 mm (K44).
- Which mistake costs a patient more (X2).
- The full list of tumour sizes (4, 7, 9, 12, 16, 18, 21, 23, 27, 31, 34) is visible only in the hidden demo code and the aria-label. A reader can read them only roughly off the axis, which has ticks every 10 mm. The prose names 16, 18, 21 and 23, which is enough for every question asked.
- Lakh-style numbers (3,50,000; 10,00,000) are never explained. This may be fine for the intended readers.

### Figures that suggest something wrong

1. **whytwo caption, "wherever T goes, one tumour of each pair is wrong":** true only as "at least one". For 16 ≤ T < 18 mm, both the 16 mm malignant and the 18 mm benign tumour are wrong, which is why the mistakes chart shows 3 there. Read as "exactly one", the caption is false. The prose argument is correct.
2. **whytwo caption, "The three best thresholds":** 14, 19.5 and 25 are one example from each of three equally good ranges. A reader may take them to be the only best values.
3. **bmi:** the figure and caption name BMI as the redundant one. Only the prose says any one of the three can be dropped. A figure-only reader would answer X9 with "total price" alone.
4. **twofeatures:** the ages are made up so that a straight line separates all eleven tumours. The caption does not warn that this is not the general case, so it invites the rule "add a feature and a line will separate them" (X4). The prose corrects this later. The caption also does not say who placed the line (X5).
5. **kinds:** Yes carries a filled accent triangle and No a hollow square, with no explanation. In cutoff and whytwo, a filled accent mark means "wrong", so the fill means two different things.
6. **through:** the two panels look alike, but the vertical axis is a second feature on the left and the label on the right. Neither axis is labelled.
7. **mistakes:** only the even counts (0, 2, 4, 6) are labelled, so the levels 3 and 5 must be interpolated (X10). The "all malignant" label sits over roughly T = 5 to 16 mm, where the count is already 5 or less. The 6-mistake stretch it describes is only 0 to 4 mm.
8. **fit caption:** it says "Made-up points" and then "the measured years". The mix is small but confusing.

### Number check

I checked these against their values; all agree:
- **kinds:** 3,50,000 and 5,00,000 on the 0 to 10,00,000 scale.
- **cgpa:** the five CGPA positions, the 8.3 to 8.4 band, and 8.35.
- **bmi:** 22.86, 22.85 and 22.89 all round to 22.9.
- **cutoff:** all eleven sizes, the 15.5 mm line, and the counts 5 and 6.
- **mistakes:** every step level and edge matches my own count for the rule size > T, and the code returns 12.
- **whytwo:** T at 14, 19.5 and 25; the filled marks; the links 16 to 18 and 21 to 23.
- **twofeatures:** the sizes match cutoff; the ages for 16 mm and 18 mm are 70 and 28. The line, age = 95 − 2 × size, separates all eleven points.
- **boundaries:** the square and triangle are on opposite sides of the sheet.
- **units:** the log positions of 0.1, 0.2, 20, 350, 700, 0.15 and 150 are right, and match the fruit table (0.2, 0.1, 20 kg).
- **through:** 8 points; the line's residuals sum to 0.
- **fit:** 13 points; the straight line's residuals sum to 0; the ends of the gap marker match the line and the curve.
- **error:** 3,40,000, 3,50,000 and 5,00,000 are placed right; the offsets 10,000 and 1,50,000 are right; the axis runs from 2,50,000 to 5,50,000.
- **Prose:** 4 features and 5 samples; n = 11; 6 benign and 5 malignant; the three ranges; the demo starts at 10 mm with 3 benign tumours wrong. Answer 3 (17 mm gives 3 mistakes: 2 false positives and 1 false negative) and answer 2 (inches = cm / 2.54) are right. The claim that a rule without CGPA also fits the five rows holds: "aptitude Good or better and programming Good or better" fits all five.

Small tensions:
- "An apple weighs less than about 200 g", but the training apple in the table weighs exactly 0.2 kg.
- From my own knowledge, not from the post: a 2008 Honda City ZX has a 1.5 litre engine, not 1100 cc. The post also gives no units for Engine or Distance. If the row comes from the lecture, it may be meant to stay as it is.

### Demo

The demo's data matches the figures. Every question about it (K61) can be answered from the whytwo figure without running it. Outside the brief: it hard-codes colours for a dark canvas. I did not check whether canvas demos are exempt from the site's "tokens only" rule.
