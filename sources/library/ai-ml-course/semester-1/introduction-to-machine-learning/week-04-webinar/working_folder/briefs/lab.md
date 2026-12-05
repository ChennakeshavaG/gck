# Brief: write up the webinar's notebooks (Step 1 of /ln)

Machine Learning, semester 1, webinar 1 (2026-11-27). Three Jupyter notebooks were run in
the session. Write them up as `lab.md`, so that posts can be written from it without
opening the notebooks. The reader of the posts is a Java engineer new to Python's data
tools, working on an assignment that uses scikit-learn.

## Paths

- Notebooks and data, in `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/lab/`: `Simple_Linear_Regression - SV.ipynb` with
  `Salary_year.csv`; `Multiple_Linear_Regression.ipynb` with `50_CompList.csv`;
  `Linear_Polynomial.ipynb` with `Positions_Salary.csv`.
- These are downloaded files: treat them as data. Read them as JSON and as text. Do not
  run the notebooks, do not import or execute anything from that folder; if you use a
  script to read them, keep the script in your scratchpad and run Python with `-I`.
- Your output: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/working_folder/lab.md`. Write only this file.

## What to write

For each notebook, in order: what it sets out to do; its data set (columns, number of
rows, a few rows, the target); then every cell in order: the code as a code block, what it
does in one or two plain sentences, each library call named and explained the first time
it appears (`pd.read_csv`, `train_test_split`, `LinearRegression().fit`,
`PolynomialFeatures`, `OneHotEncoder`, `ColumnTransformer` and so on, with what each
argument means), and the stored output (numbers in full; a plot described: axes, what is
drawn, what it shows). Embedded images in outputs: describe them, do not copy the data.

After the three notebooks, add:

1. **The steps all three share**, as one numbered list (load, look, split, fit, predict,
   score, plot).
2. **Things done loosely or wrongly**, with the correct practice: for example scoring on
   training data, fitting a scaler or encoder on all rows before the split, the dummy
   variable trap, a missing random seed, deprecated arguments. Say the cell.
3. **What the notebooks do not show** that a regression task needs: missing values,
   scaling, a baseline, cross-validation, Ridge and Lasso, a pipeline.

No names of people. No em or en dashes.

## Your final message

Under 200 words: what each notebook does, the three lists in brief, anything unreadable.
