# Facts for "Feature engineering: binning and encoding"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about". Data made-up unless said. Row, column, feature, outlier, mean, categorical, nominal, ordinal, discrete, continuous, training and test rows already known to the reader: a short reminder each.

## Links (full addresses, use each once or more)
- data engineering and feature engineering, dissertation case study, BMI worked, feature construction, Gaussian Naive Bayes: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/
- small n large p, curse of dimensionality, sparse table, binarising gene data: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/
- weighted sum of columns, k-nearest neighbours: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/
- dimensionality reduction, PCA first met: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/
- redundant feature, the wider sense of "feature extraction": /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- filling missing values, one spelling per category: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/
- nominal, ordinal, binary, discrete, continuous, interval, ratio, eye colours coded 1 to 3: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/
- correlation is not cause: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/
- decision tree, first mention: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/
- decision tree in full, categories used without encoding: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/06-using-and-judging-a-decision-tree/
- random forest: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/02-reinforcement-learning/
- outlier: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/
- quartiles: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/
- fitting on the training rows only: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/
- Euclidean distance: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/
- dummy variable trap, encoding in Python: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/03-multiple-regression-and-encoding-in-python/

## The problem
- data engineering: values in the table made correct. one format per column, gaps filled, outliers checked, columns on one scale
- **feature engineering** = second half of pre-processing (link). decides which columns the model sees, and in what form
- aim: the pattern the question needs, easy for a model to find
- done in four ways

## Four kinds of feature engineering. Figure `kinds`
- **feature extraction**: a few new columns out of many existing ones
- **feature selection**: some existing columns kept, unchanged. the rest dropped
- **feature construction**: one new column from two or more existing ones
- **feature transformation**: values of one column into another form. number into a group, category into numbers. binning and encoding = two common ones
- `kinds`: four panels. accent marks what each produces: two new columns mixed from all six, three of six kept, BMI from weight and height, 412 marks to GPA 8.2 to pass

## Extraction
- many real tables: far more columns than rows. small $n$ (rows), large $p$ (columns)
- many columns: rows spread thinly through the space = curse of dimensionality (link)
- how often depends on the field
  - usually small $n$, large $p$: genetics (thousands of genes, a few hundred people), text (a column per word), images (a column per pixel)
  - not: a bank's table of transactions. millions of rows, a few dozen columns
  - rare disease: very few rows, because few patients
- usual answer: **principal component analysis** (PCA)
- each new column = a principal component = weighted sum of all the original columns (link)
- first: weights chosen so the rows spread out along it as much as possible. second: same with what is left. and so on
- first few keep most of the differences between rows, in far fewer columns, when the original columns rise and fall together. unrelated columns: a few components keep much less
- fewer columns = dimensionality reduction (link)
- cost: meaning. a component mixes every column, no longer stands for age or income
- name used in a wider sense elsewhere (link): raw data such as text turned into columns. in this list of four: a few columns from many

## Selection
- a subset of columns kept as they are
- case study (link), dropped:
  - a column that repeats another, redundant (link): date of birth beside age
  - columns the question does not need: name, batch, job title
  - columns missing most of their values, when filling (link) would be guesswork. drop or fill: depends on the problem
- kept, and why: observation in the case study, under the same settings students with a similar educational background tend to perform similarly. so columns describing that background, such as marks in earlier courses, may stay
- pandas = Python library for tables. dropping: `df.drop(['Name', 'Gender'], axis=1)`. `axis=1` = columns

## Construction. Figure `construct`
- a column the data does not hold, built from columns it does
- BMI = weight divided by height squared: worked already (link), do not work again
- `construct`: plots of land. length x width = area. 20 x 15 = 300, 30 x 20 = 600, 12 x 10 = 120. length and width can go afterwards, if the question needs only area
- density = mass divided by volume: same way
- names: squaring a column (as BMI squares height) = polynomial expansion. multiplying two columns (as area) = feature crossing
- why bother: a model learns only relations its form allows. a weighted sum of weight and height cannot give weight / height squared, whatever the weights. given a BMI column: one weight is enough
- which combination matters: knowledge of the field, such as BMI and not weight alone going with a disease. so the choice is usually a person's

## Transformation: marks to GPA to pass or fail. Figure `transform`
- case study: total marks of a semester to grade point average (GPA), GPA to passed or not
- `transform`: GPA = marks / 50, pass mark 5 or more, both made up. S1 412 to 8.2 yes. S2 356 to 7.1 yes. S3 221 to 4.4 no
- each step keeps less. S1 and S2 differ by 56 marks, both yes
- marks and GPA: numbers. passed: two values, a binary attribute (link)
- transform only as far as the question needs. counting who passed: last column enough. predicting a GPA: last column throws away what the model has to learn

## Binning: what and why. Figure `covid`
- **discretization** = continuous column into a discrete one (link). each value replaced by the group that holds it. group = **bin**
- also called **binning**, bucketing. three names, one thing
- input: a number, interval or ratio scale. output: ordered groups, an ordinal column
- bins named by range (0 to 12, 13 to 19) or by concept (kids, teens, adults, seniors)
- reader's task before the rows of `covid`: from the top strip alone, which ages needed intensive care most?
- `covid`: 24 made-up patients. square = needed intensive care (ICU), triangle = did not. kids 0-12: 0 of 4. teens 13-19: 0 of 3. adults 20-59: 2 of 10. seniors 60+: 5 of 7
- real use: COVID-19 studies grouped patients by age. seniors needed intensive care far more often. told hospitals who would need the beds. in one such study: children, teenagers and ages 40 to 60 all needed it less often than senior citizens
- raw ages: same pattern spread over many different values, hard to count
- same patients by age bin and sex (a category): second pattern, women recovered faster than men. reason given: women kept to quarantine more strictly, men moved about more. a guess at the cause, not proved by the groups. sex and recovery time go together (correlated), which does not show what causes what (link)
- methods often given discrete columns: decision trees (link), random forests built from them (link), k-nearest neighbours (link), some forms of Naive Bayes (link) that count values. none of these must have them
- gain: outlier (link) stops pulling. age mistyped as 150 lands in seniors with everyone over 60. condition: edges fixed beforehand, or not stretched by the outlier
- cost: detail inside a bin. 61 and 86 both seniors
- bin names are text, slower to compare than numbers. can be stored as codes 1 to 4, in order (label encoding, later in this post)

## Equal width. Figure `width`
- **equal width binning**: range of the values cut into $N$ bins of the same width

$$
W = \frac{B - A}{N}
$$

- $A$ smallest value, $B$ largest, $N$ number of bins, $W$ width of each
- sort first: $A$ and $B$ at the two ends of the list, each bin's values side by side
- the 24 values: 53, 56, 57, 63, 66, 67, 67, 67, 68, 69, 70, 70, 70, 70, 72, 73, 75, 75, 76, 76, 78, 79, 80, 81. into 3 bins
- reader works out $W$ and the first bin's upper edge before `width`
- worked, one step at a time: 81 - 53 = 28. 28 / 3 = 9.33. first upper edge = smallest value plus one width = 53 + 9.33 = 62.33. next 71.67. last 81
- bins: 53, 56, 57 (3 values). 63 to 70 (11). 72 to 81 (10). same width, different counts
- edges rounded to 62 and 72: same values in the same bins, for these values
- brackets: $[53, 62.33)$. square = edge belongs to the bin (inclusive). round = it does not (exclusive). a value exactly on an edge goes to the bin above. last bin $[71.67, 81]$ closed at both ends, or 81 would have no bin
- bin of one value $x$ directly. $\lfloor \cdot \rfloor$ = floor, "round down"

$$
k = \left\lfloor \frac{x - A}{W} \right\rfloor + 1
$$

- $k$ = number of the bin, from 1
- 70: (70 - 53) / 9.33 = 1.82, down to 1, plus 1: bin 2
- 81: gives 4, one past the last. so the largest value is moved into the last bin
- Java: `(int) ((x - min) / width)`, bins counted from 0, largest value moved into the last bin
- condition: $B$ and $A$ differ, or $W$ is 0
- how many bins: from the question when it says, such as four age groups. unknown data: rules of thumb, not laws. $\sqrt{n}$ for $n$ values, rounded: $\sqrt{24} \approx 4.9$, so 5. Sturges' rule $1 + \log_2 n \approx 5.6$, so 6

## Equal depth. Figures `depth`, `outlier`. Demo `binning`
- **equal depth binning**, also equal frequency: same number of values in each bin. frequency of a bin = how many values it holds
- sort, smallest to largest. depth = $n / N$. deal out that many at a time
- unsorted: each run mixes small and large values, a bin is no longer a range
- worked, `depth`: 24 / 3 = 8. bin 1: 53, 56, 57, 63, 66, 67, 67, 67. bin 2: 68, 69, 70, 70, 70, 70, 72, 73. bin 3: 75, 75, 76, 76, 78, 79, 80, 81
- spans 14, 5, 6: narrow where values crowd
- 4 equal depth bins: edges = the quartiles (link)
- $n$ not divisible by $N$: about the same number in each
- equal values can be split. 4 bins of 6: first six end with one 67, next six start with two more. so three 67s over bins 1 and 2. tools that cut at edges keep equal values together, counts then only roughly equal

Outlier and skew
- one wrong value, 150, added to the 24
- `outlier`, equal width: (150 - 53) / 3 = 32.33. first bin 53 to 85.33 holds all 24 real values, second 0, third 1. bins say nothing about the real values
- `outlier`, equal depth: 8, 8, 9. real values still split, 150 in the top bin
- skewed column (long tail of large values, such as incomes): same effect, milder
- equal width: easier to read, same span each. equal depth: follows the values, enough rows in each bin to learn from

Demo `binning`
- same 24 values. "fewer", "more": 2 to 8 bins. "width", "depth": the method
- to try: predict the counts for 4 equal width bins, then tap "more"
- result, to give after the demo: 4 equal width bins, width 7: 3, 2, 11, 8. 4 equal depth bins of 6: orange edges mark the split 67s and 70s

New rows
- edges worked out from the data (smallest, largest, quartiles): from the training rows only, then the same edges for validation, test and later rows, as with scaling (link)
- new value outside the training range: put in the first or last bin

## Binarization. Figure `binarize`
- sometimes only one thing matters about a number: over a limit or not
- **binarization** = a number becomes 1 when it is above a **threshold**, 0 when it is equal to the threshold or below it

$$
b = \begin{cases} 1 & \text{if } x > t \\ 0 & \text{if } x \le t \end{cases}
$$

- $x$ one value, $t$ the threshold, $b$ the result
- same idea as marking active genes with a cut-off (link, week 2)
- worked, `binarize`: petal widths of five flowers in cm: 0.2, 1.3, 1.4, 1.5, 2.3. threshold 1.4
  - 0.2: not above, 0. 1.3: not above, 0. 1.4: equal, so not above, 0. 1.5: above, 1. 2.3: above, 1
  - reader decides 1.4 and 1.5 before the figure
- what is lost: 1.5 and 2.3 both 1, though 0.8 apart. 1.4 and 1.5 only 0.1 apart, one is 0 and the other 1
- like binning into two groups with one edge, stored as 0 and 1. difference at the edge: in $[a, b)$ bins a value on the edge goes up, here a value equal to the threshold goes down to 0
- check the wording of the rule: "5 or more passes" is $x \ge 5$. a GPA of exactly 5.0 passes, but "above 5" gives it 0. GPAs 8.2, 5.0, 4.4: "5 or more" gives 1, 1, 0. "above 5" gives 1, 0, 0
- threshold: from the question or the field (a pass mark, a legal age), or tried out and compared on the validation rows
- a fixed threshold learns nothing from the data. a threshold taken from the data, such as the median: from the training rows only
- use: probability into a yes or no. a new yes or no column, such as "over 60"
- code, runs as shown, output below it

```python
from sklearn.preprocessing import Binarizer

widths = [[0.2], [1.3], [1.4], [1.5], [2.3]]
result = Binarizer(threshold=1.4).fit_transform(widths)
print(result.ravel())
```

```text
[0. 0. 0. 1. 1.]
```

- **second meaning of the word**: a category turned into one or more 0 or 1 columns. that = one hot or dummy encoding, next. here in this post: only the threshold meaning

## One hot encoding. Figure `onehot`
- many learning methods take only numbers. a categorical column (link) must be **encoded** = written as numbers
- **one hot encoding**: one column per category. 1 in the rows of that category, 0 in the others
- `onehot`: cars A, B, C, D. fuel Gas, Diesel, Gas, Gas. one hot columns Gas, Diesel: 1 0, 0 1, 1 0, 1 0. label column: 1, 2, 1, 1
- "hot" = the single 1 in each row
- original Fuel column can be dropped afterwards: new columns say the same
- two fuels: even one new column is redundant. Diesel = 1 - Gas. so some tools keep $k - 1$ columns for $k$ categories, often called **dummy encoding**. dropped category = all 0s
- why it matters: in linear regression with an intercept, all $k$ columns together cause the dummy variable trap (link). one sentence, no more
- when distances are compared: keep all $k$. with one dropped, that category is 1 away from the others, and the others 1.41 apart
- cost: $k$ categories, $k$ columns. Region column with 500 cities: 500 columns, almost all zeros, a sparse table (link), towards small $n$, large $p$. opposite of selection and extraction. so used where needed, not by default. a common rule of thumb: think again above about 15 categories
- encoding after cleaning. one row says "gas" in lower case: one hot makes a third column, label encoding a third code (link)
- not every method needs it: a decision tree that counts rows per category works on the names themselves (link). scikit-learn's trees do want numbers

## Label encoding. Figure `distance`
- **label encoding**: one column kept, each category replaced by a whole number. Gas 1, Diesel 2
- problem: numbers bring an order and distances the categories do not have
- third fuel, Electric, coded 3. reader finds the fuel nearest to Gas by the codes, before the figure
- `distance`: by codes, Gas to Diesel 1, Gas to Electric 2. twice as far. one hot (1 0 0, 0 1 0, 0 0 1): every pair the same distance
- one hot: any two different fuels differ in exactly two columns. Euclidean distance (link) $\sqrt{1^2 + 1^2} = \sqrt{2} \approx 1.41$ for every pair
- who is misled: methods doing arithmetic on the column, such as k-nearest neighbours or a weighted sum. nothing about fuels puts Diesel between Gas and Electric
- same problem met with eye colours (link)
- suits an ordinal column, when codes follow the order. card type Silver 1, Gold 2, Platinum 3. real order kept. steps between still not measured
- nominal column: one hot is the safe choice, unless so many categories that the extra columns cost more than the false order

In code, short
- one hot, pandas: `pd.get_dummies(df["Fuel"], dtype=int)`. add `drop_first=True` for $k - 1$ columns
- one hot, scikit-learn: `OneHotEncoder(sparse_output=False)`. fitted on training rows. a category first seen later raises an error, unless `handle_unknown="ignore"`, which gives a row of all 0s
- codes, scikit-learn: `LabelEncoder` numbers the categories from 0 in alphabetical order, and is meant for the target column. Diesel 0, Electric 1, Gas 2
- ordered column: `OrdinalEncoder(categories=[["Silver", "Gold", "Platinum"]])` gives 0, 1, 2. alphabetical would give Gold 0, Platinum 1, Silver 2, wrong order

## Deeper: other encodings, for a column with many categories (closed by default)
- **effect encoding**: like dummy encoding, $k - 1$ columns, but the dropped category's row is all -1 in place of all 0. five cities: 4 columns, last city -1, -1, -1, -1. does not save columns against dummy encoding
- **hash encoding**: a fixed rule (hash function) sends each category to one of a fixed number of columns. 9 months into 3 columns: some months must share one, and what tells them apart is lost. number of columns chosen, does not grow with new categories. Java reader: like `hashCode()` modulo the number of buckets
- **target encoding**: category replaced by the mean of the target over its rows. class A, marks 97, 80, 68: 245 / 3 = 81.67. one column only
  - danger: the answer leaks into the input. training rows only. even there a row's own target is in its mean, so often computed from the other rows
  - category with few rows: mean unreliable. libraries usually pull it towards the overall mean

## Symbols (table, two columns)
- $n$: "n", number of rows, or of values in the column
- $p$: "p", number of columns
- $A$, $B$: smallest and largest value
- $N$: "capital n", number of bins
- $W$: width of each bin
- $[a, b)$: "from a up to but not including b"
- $\lfloor \cdot \rfloor$: "floor", round down
- $k$: "k". in the bin formula: number of the bin. in encoding: number of categories
- $t$: "t", the threshold
- $b$: "b", the 0 or 1 after binarization

## To remember
- four kinds: extraction (few new from many, as PCA), selection (some kept as they are), construction (one from several, as BMI), transformation (new form for a column)
- each transformation keeps less. only as far as the question needs
- binning: number to its group. patterns by group can be counted, outliers pull less
- equal width: $(B - A)/N$ wide, different counts, one outlier can put almost every value in one bin. equal depth: same count, different widths
- $[a, b)$ includes $a$, leaves out $b$. last bin closed at both ends
- binarization: above the threshold 1, equal or below 0
- one hot: a 0 or 1 column per category, original then redundant, adds columns. label: one column of codes, false order for a nominal column, fine for an ordinal one in order

## Test yourself
1. 4, 8, 9, 15, 21, 21, 24, 25, 26, 28, 29, 34 into 3 equal width and 3 equal depth bins. ranges and values -> $W$ = (34 - 4)/3 = 10. $[4, 14)$: 4, 8, 9. $[14, 24)$: 15, 21, 21. $[24, 34]$: 24, 25, 26, 28, 29, 34. depth 12/3 = 4: 4, 8, 9, 15. 21, 21, 24, 25. 26, 28, 29, 34
2. which kind: dropping a Name column. price per square metre from price and area. ages into age groups. 20,000 gene columns into 50 new ones -> selection. construction. transformation (binning). extraction
3. ages 12, 30, 31, 45, 70, threshold 30. binarize. what changes if the rule is "30 or older"? -> 0, 0, 1, 1, 1. the 30 becomes 1
4. Fuel holds Gas, Diesel, Gas, gas. label encoding? one hot? what first? -> 1, 2, 1, 3, a third code for the same fuel. three columns: Gas, Diesel, gas. clean first, one form for every fuel, then two codes or two columns
5. 1,000 customers, City column, 300 cities, k-nearest neighbours. why not label encode? cost of one hot? (link: what real data looks like) -> City is nominal. codes 1 to 300 make city 2 close to city 3 and far from city 300, meaningless. one hot: every pair of different cities equally far, but 300 columns, each with about three 1s in 1,000 rows on average. sparse, columns almost a third as many as rows
6. Silver, Gold, Platinum: which encoding, why? (link: types of attribute) -> label encoding in order, 1, 2, 3. ordinal, codes keep the order. gaps still not real amounts
7. draw from memory: the 24 values on a number line, equal width edges above, equal depth edges below, count in each bin -> 53 to 81. equal width edges 62.33, 71.67, counts 3, 11, 10. equal depth edges between 67 and 68, between 73 and 75, counts 8, 8, 8
