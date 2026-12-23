# File comparison: Machine Learning, week 2

Checked 2026-12-23. The deck was read as its typed copy (`slides.md`).

The notebook in this week's folder is about pre-processing. The posts on that are in week 3 (`03`, `06`, `07`), so its gaps name week 3 posts. They are listed here only, and `week-03/working_folder/file-comparison.md` points back.

## Files read

- `slides.pdf`, 67 pages. Data, types of attribute, data quality, pre-processing, feature work. The same file as before. Slides 5 to 18 were taught in week 2, the rest in week 3.
- `lab/CS_2_ML_Lab_Basic_Data_Preprocessing.ipynb`, 106 cells. Binarizing, four kinds of scaling, row normalization, encodings, and filling missing values.
- `lab/iris.csv`, `lab/pima.csv`. The data for the scaling cells. The car data (205 rows) is loaded from the web.

## Missing

1. **Simple feature scaling: divide by the largest value.** `must`. Notebook, and slide 41 of the deck. Post: `week-03/06`.
   - x' = x / max. When a column has negative values, divide by the largest absolute value (`MaxAbsScaler`). The result lies in [-1, 1], and 0 stays 0.
   - Slide 41: lengths 168.8, 180, 168.8 become 0.938, 1, 0.938. The slide prints 0.93.
   - The post has min-max, z-score and decimal scaling. This is a fourth method, named on the slide beside two of them.
2. **Binarization.** `must`, short. Notebook, and slide 56 of the deck. Post: `week-03/07`, beside binning.
   - A number becomes 1 when it is above a threshold, and 0 when it is equal to the threshold or below it. With a threshold of 1.4: 1.4 becomes 0 and 1.5 becomes 1. In code: `Binarizer(threshold=1.4)`.
   - The slide uses the same word for something else: a category turned into one or more binary columns, which is one hot or dummy encoding. The post teaches that but does not use the word. One sentence should give both meanings.
3. **Row normalization, L1 and L2.** `small`. Notebook. Post: `week-03/06`, as a contrast.
   - The other methods work on a column. This one works on a row, and makes each row the same size. L1: divide by the sum of absolute values. L2: divide by the square root of the sum of squares. In code: `Normalizer(norm="l1")` or `"l2"`.
   - Row (10, -9, 8, 7, 15, -32). Absolute sum 81, so L1 gives 0.12, -0.11, 0.10, 0.09, 0.19, -0.40. Sum of squares 1543, root 39.28, so L2 gives 0.25, -0.23, 0.20, 0.18, 0.38, -0.81.
   - `week-04/10` teaches both norms and can be linked.
4. **The dummy variable trap, where encoding is taught.** `small`. Notebook. `week-04-webinar/03` explains it well. `week-03/07` says only that "some tools keep k - 1 columns". One sentence and a link there would do.
5. **Other encodings.** `small`. Notebook. Post: `week-03/07`, one short section for a column with many categories.
   - Effect encoding: like dummy encoding with k - 1 columns, but the row of the dropped category is all -1 where dummy encoding has all 0. Five cities give 4 columns, and the last city is (-1, -1, -1, -1).
   - Hash encoding: a hash function sends each category to one of a fixed number of columns. The notebook puts 9 months into 3 columns, so some months must share, and that information is lost.
   - Target encoding: a category is replaced by the mean of the target over its rows. Class A with marks 97, 80 and 68 becomes 81.67. It must be computed on the training rows only, or the answer leaks into the input. Libraries usually pull small groups toward the overall mean.
   - The notebook's rule for one hot: avoid it above about 15 categories.
6. **The library calls.** `small`. `MinMaxScaler(feature_range=(a, b))`, `StandardScaler`, `LabelEncoder` (codes in alphabetical order from 0), `OneHotEncoder(sparse_output=False)`, `pd.get_dummies(df, drop_first=True)`. New rows outside the training range go outside [0, 1]: fitted on a column from -1 to 1, the value 2 becomes 1.5.

Run-length encoding (12W1B12W and so on) is in the notebook too. It compresses data and is not a way to prepare features, so it can be left out.

## Differs

The posts are right in each case.

| Where in the notebook | What it says | What is right |
| --- | --- | --- |
| Min-max code | `x - x.min()/(max - min)` | Brackets are missing. For 3.5 in a column from 2 to 4.4 it gives 2.667. The right value is (3.5 - 2)/2.4 = 0.625 |
| Z-score code | `X - X.mean()/X.std()` | The same missing brackets |
| Decimal scaling text | divides by the largest absolute value | Divides by a power of 10, chosen so that every value ends below 1 in size. Its code also uses the maximum, which fails when the largest value in size is negative |
| Min-max text | negative values give a range of [-1, 1] | `MinMaxScaler` gives [0, 1] unless told otherwise |
| Standardization text | gives values between 0 and 1, and is not affected by outliers | Values have mean 0 and standard deviation 1, with no fixed limits. Outliers move both the mean and the standard deviation |
| Row normalization text | L1 is "least absolute deviations", L2 is "least squares" | Those are names of losses. Here L1 and L2 are ways to measure a row |
| Target encoding table | one mark for class A was typed as "A,", so it became its own category | The row should belong to A |

Slide 41 also prints min-max values 0.84, 0.9, 0.84 and z-scores 7.2, 12, 7.2. They do not follow from the three lengths shown.

## Settled questions

None directly. The notebook agrees with two readings in the week 3 posts: trees do not need scaled features, and label codes give an order that may not exist.

## Still open

The questions on the week page (judgement calls, the wolves and huskies example, the demos).

## Extra practice

- Min-max: 300,000 in a column from 125,000 to 925,000. Answer: 175,000/800,000 = 0.21875.
- Decimal scaling: -10, 201, 301, -401, 501, 601, 701. Answer: divide by 1000, so -0.01, 0.201, 0.301, -0.401, 0.501, 0.601, 0.701.
- Decimal scaling: 18, 12, 89, 121, 900, 45. Answer: divide by 1000.
- Z-score: the column 3, 0, 1. Mean 1.33, standard deviation 1.25, so 1.34, -1.07, -0.27.
- Missing values in the car data: 41 of 205 losses are missing, and the mean of the rest is 122. Fill them, then say why the 2 missing door counts are better filled with the most common value.
