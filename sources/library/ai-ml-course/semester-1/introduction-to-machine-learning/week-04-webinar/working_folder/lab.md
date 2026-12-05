# Lab: the three notebooks from webinar 1

Machine Learning, semester 1, webinar 1 (2026-11-27). Three Jupyter notebooks were run in
the session, one after another:

1. `Simple_Linear_Regression - SV.ipynb`: predict a salary from years of experience.
2. `Multiple_Linear_Regression.ipynb`: predict a company's profit from three kinds of
   spending and the state it is in.
3. `Linear_Polynomial.ipynb`: predict a salary from a job level, first with a straight
   line and then with a curve.

All three use the same tools: pandas to load a CSV file into a table, NumPy for arrays,
Matplotlib for plots and scikit-learn (imported as `sklearn`) for the models. The second
notebook also uses statsmodels.

## How this was read

- The notebooks were read as JSON files and were not run. Every output below is the one
  saved in the notebook. The saved outputs come from Python 3.11.4 on Windows (a warning in
  notebook 3 prints a Windows file path), and the statsmodels summary carries the date
  4 January 2024, so the outputs were saved before the webinar.
- Each cell shows its execution count in square brackets, the number Jupyter prints next to
  a cell when it runs. When the counts are out of order, a cell was run again later, and its
  saved output may not match the cells around it. This is pointed out where it happens.
- Cells are numbered from 1 in the order they appear.
- Lines marked **Check** are numbers I worked out from the CSV files with plain Python, to
  confirm or explain a saved output. They are not in the notebooks.
- Plots are described in words. The images were not copied.

## A few terms used throughout

- **Feature**: an input column, such as years of experience. In scikit-learn the features
  are a 2D array `X` with one row per example and one column per feature, so its shape is
  `(rows, features)`. A single feature is still 2D: shape `(30, 1)`, like a `double[30][1]`
  in Java.
- **Target**: the column to predict, such as salary. It is a 1D array `y` of shape `(rows,)`.
- **Training set and test set**: the rows the model learns from, and the rows held back to
  measure how well it predicts rows it has not seen.
- **R squared** (R², the "coefficient of determination"): 1 minus (the sum of squared errors
  of the model) divided by (the sum of squared errors of always predicting the mean). 1 means
  perfect predictions, 0 means no better than the mean, and below 0 means worse than the mean.
- **MSE** (mean squared error): the average of (prediction minus true value) squared. Its unit
  is the target's unit squared. Its square root, RMSE, is back in the target's unit.

---

## Notebook 1: simple linear regression

### What it sets out to do

Fit a straight line `Salary = intercept + slope * YearsExperience` to 30 people, check how
well the line fits, predict the salary for 7 years of experience, and then show the same line
being found step by step with gradient descent.

### The data: `Salary_year.csv`

- 30 rows, 2 columns: `YearsExperience` (a decimal number, 1.0 to 8.8) and `Salary` (a whole
  number, 32,383 to 88,000). No missing values. The file starts with a byte order mark (an
  invisible marker some editors put at the start of a UTF-8 file); pandas removes it.
- The target is `Salary`. The one feature is `YearsExperience`.
- No currency is given in the file. The plots later label it "In Rupees".
- First rows:

  | YearsExperience | Salary |
  | --- | --- |
  | 1.0 | 32383 |
  | 1.1 | 45207 |
  | 1.3 | 39751 |
  | 2.0 | 43525 |
  | 2.2 | 39891 |

- From about 4.5 years on, salaries rise almost exactly in a straight line (60,000 at 4.5,
  then about 2,000 more for each 0.3 to 0.4 years). Below 4 years the points are scattered.

### Cells

#### Cell 1 [1]

```python
#Import all the necessary libraries
import numpy as np
import matplotlib.pyplot as mtp
import pandas as pd

%matplotlib inline
```

Loads the three libraries under short names.

- `numpy` (as `np`): arrays of numbers and fast maths on whole arrays at once.
- `matplotlib.pyplot`: the plotting module. The usual short name is `plt`; this notebook uses
  `mtp`.
- `pandas` (as `pd`): tables of data, called DataFrames. A DataFrame is an in-memory table
  with named columns, close to a result set you can slice and compute on.
- `%matplotlib inline` is a Jupyter command (not Python) that shows plots under the cell.
  Current Jupyter does this without it.

No output.

#### Cell 2 [2]

```python
#Import the dataset
data_set= pd.read_csv('Salary_year.csv')
#dataset that has two variables: salary (dependent variable) and experience (Independent variable).
```

Reads the CSV file into a DataFrame called `data_set`.

- `pd.read_csv(path)`: reads a comma-separated file. The first line becomes the column
  names, and each column gets a type (here a float column and an integer column). The path
  is relative to the folder the notebook runs in.

The comment uses the statistics names: the "dependent variable" is the target, the
"independent variable" is the feature. No output.

#### Cell 3 [3]

```python
data_set.head(2)
```

Shows the first two rows.

- `DataFrame.head(n)`: returns the first `n` rows (5 if `n` is left out). Useful to check the
  file loaded as expected.

Output:

```text
   YearsExperience  Salary
0              1.0   32383
1              1.1   45207
```

The numbers 0 and 1 on the left are the row index pandas adds.

#### Cell 4 [4]

```python
x= data_set.iloc[:, :-1].values #copy all columns excluding last column
y= data_set.iloc[:, 1].values #copy the last column only
```

Splits the table into the feature array `x` and the target array `y`.

- `DataFrame.iloc[rows, columns]`: picks rows and columns by position, with Python slice
  rules. `:` means all rows. `:-1` means every column except the last, which here leaves
  only `YearsExperience`. A slice keeps the result 2D, so `x` has shape `(30, 1)`.
  `1` (a single number, not a slice) picks the second column, `Salary`, as 1D: shape
  `(30,)`.
- `.values`: turns the pandas object into a plain NumPy array.

No output.

#### Cell 5 [5]

```python
# Visualize the dataset
mtp.scatter(x, y, color='blue')
mtp.title('Salary VS Experience (Observations)')
mtp.xlabel('Year of Experience')
mtp.ylabel('Salary')
mtp.show()
```

Draws every row as a dot.

- `plt.scatter(x, y, color=...)`: one dot per pair of values, x across, y up.
- `plt.title`, `plt.xlabel`, `plt.ylabel`: the title and the axis labels.
- `plt.show()`: draws the figure and starts a fresh one for the next plot.

Output, a scatter plot titled "Salary VS Experience (Observations)": x axis "Year of
Experience" from 1 to 9, y axis "Salary" from about 30,000 to 90,000, 30 blue dots. The dots
rise from left to right. Up to about 4 years they are spread out (for example 45,207 at 1.1
years and 39,891 at 2.2 years); from 4.5 years on they sit almost on a straight line up to
88,000 at 8.8 years.

#### Cell 6 [6]

```python
# Splitting the dataset into training and test set

from sklearn.model_selection import train_test_split
x_train, x_test, y_train, y_test= train_test_split(x, y, test_size= 1/3, random_state=0)

# There are 30 observations or rows in the dataset. 
# This dataset is split into two - training data and testing data.
# The ratio of split is given by the parameter test_size. 
# In this example test_size=1/3 says that 20 observations are used for training and rest 10 observations are used for testing.
# randam_state is the seed for the random number generator
```

Shuffles the rows and holds 10 of the 30 back as a test set.

- `train_test_split(x, y, test_size=..., random_state=...)`: shuffles the rows (the same
  shuffle for `x` and `y`, so pairs stay together) and cuts them into two parts. It returns
  four arrays in this order: features for training, features for testing, targets for
  training, targets for testing.
  - `test_size=1/3`: the share of rows that go to the test set. A whole number such as 10
    would mean 10 rows.
  - `random_state=0`: the seed for the shuffle. With a fixed seed the same rows land in the
    test set every run, the same way a test pins a random seed to get a repeatable result.
  - `shuffle=True` is the default.

No output.

**Check:** the test rows are these 10 (years, salary): (1.3, 39751), (8.5, 86000),
(4.1, 57081), (3.9, 63218), (8.0, 82000), (7.3, 78000), (8.2, 84000), (4.0, 55794),
(5.2, 65000), (6.8, 75000). They come from cell 14's output, and fitting a line to the other
20 rows by hand gives exactly the slope and intercept of cell 9. The test set has only one
row below 3.9 years, so most of the scattered early-career points are in the training set.

#### Cell 7 [7]

```python
#Fitting the Simple Linear Regression model to the training dataset
from sklearn.linear_model import LinearRegression

#Create the model
model= LinearRegression()

#Train the model
model.fit(x_train, y_train) 

#x_train: Year of experience
#y_train: Salary
```

Creates a linear regression model and trains it on the 20 training rows.

- `LinearRegression()`: ordinary least squares. It finds the intercept and the slope (one
  slope per feature) that make the sum of squared errors on the training rows as small as
  possible. It solves this directly with linear algebra; there is no learning rate and no
  loop. `fit_intercept=True` is the default, so it fits an intercept.
- `model.fit(X, y)`: trains the model on features `X` and targets `y`. It returns the model
  itself, which is why Jupyter prints it.

Output: `LinearRegression()` (the model's text form, plus an HTML box showing the same).

#### Cell 8 [8]

```python
#r-square value
r_sq = model.score(x_train, y_train)
print(f"coefficient of determination : {r_sq}")
```

Computes R² on the training rows.

- `model.score(X, y)`: for a regression model, predicts for `X` and returns R² against `y`.
- `f"...{r_sq}"`: a Python f-string; the value inside the braces is put into the text.

Output:

```text
coefficient of determination : 0.896323114885137
```

This is R² on the rows the model was trained on (see "Things done loosely or wrongly").

#### Cell 9 [9]

```python
print('Slope(Coefficient):', model.coef_)
print('Intercept:', model.intercept_)

#Salary = 34636.727413178916 + 5994.3184079 * [Experience]
```

Prints the line the model found.

- `model.coef_`: an array with one slope per feature. Here one value.
- `model.intercept_`: the predicted value when every feature is 0.
- scikit-learn puts a trailing underscore on attributes that exist only after `fit`.

Output:

```text
Slope(Coefficient): [5994.3184079]
Intercept: 34636.727413178916
```

So the model is `Salary = 34,636.73 + 5,994.32 * YearsExperience`: each extra year adds about
5,994 to the predicted salary, and someone with 0 years is predicted 34,637.

#### Cell 10 [17]

```python
#Prediction of Test and Training set result
x_pred= model.predict(x_train)
y_pred= model.predict(x_test)
```

Predicts salaries for the training rows and for the test rows.

- `model.predict(X)`: returns one prediction per row of `X`, as a 1D array.

`x_pred` holds predicted salaries for the training rows, not experience values; the name is
misleading. The count [17] shows this cell was run again after cells 11 to 14 had first run.
The model did not change in between, so the outputs below still match. No output.

#### Cell 11 [11]

```python
#Visualize the fitted regression line
mtp.scatter(x_train, y_train, color="green")
mtp.plot(x_train, x_pred, color="red")
mtp.title("Salary vs Experience (Training Dataset)")
mtp.xlabel("Years of Experience")
mtp.ylabel("Salary(In Rupees)")
mtp.show()
```

Plots the training rows and the fitted line.

- `plt.plot(x, y, color=...)`: joins the points with lines in the order given. Because all
  the points lie on one straight line, the result is that line even though `x_train` is not
  sorted.

Output, titled "Salary vs Experience (Training Dataset)": x axis "Years of Experience" from 1
to 9, y axis "Salary(In Rupees)" from about 30,000 to 90,000. 20 green dots and a red straight
line from about 40,600 at 1 year to about 87,400 at 8.8 years. From 4.5 years on the dots sit
on the line. Below 4 years they scatter on both sides: 32,383 at 1 year is well below it,
and the three points between 2.7 and 3.2 years (56,642, 60,150, 64,445) are well above it.

#### Cell 12 [12]

```python
#visualizing the Test set results
mtp.scatter(x_test, y_test, color="blue")
mtp.plot(x_train, x_pred, color="red")
mtp.title("Salary vs Experience (Test Dataset)")
mtp.xlabel("Years of Experience")
mtp.ylabel("Salary(In Rupees)")
mtp.show()
```

Plots the 10 test rows against the same line (the line is drawn from the training
predictions, which is the same line).

Output, titled "Salary vs Experience (Test Dataset)": same axes, y from about 40,000 to
88,000. 10 blue dots and the same red line. The dots at 6.8 years and above lie on the line.
The one at 3.9 years (63,218) is clearly above it, and those at 4.0 and 4.1 years are a
little below.

#### Cell 13 [18]

```python
#Making Predictions

#Predict salary that can be offered for 7 years of experience
x = np.atleast_1d(7).reshape(-1,1) # convert scalar to array

#Predict the value 
y_pred_ = model.predict(x)

print('For x= 7 yrs of experience, predicted salary = ', y_pred_)
```

Predicts the salary for one new person with 7 years of experience.

- `np.atleast_1d(7)`: turns the number 7 into a 1D array `[7]`.
- `array.reshape(-1, 1)`: changes the shape to one column; `-1` means "as many rows as
  needed". The result is `[[7]]`, shape `(1, 1)`. `predict` always wants a 2D array, even
  for one row and one feature. Writing `[[7]]` directly does the same.

Output:

```text
For x= 7 yrs of experience, predicted salary =  [76596.95626851]
```

That is 34,636.73 + 5,994.32 * 7. The cell overwrites `x`, the feature array from cell 4,
with this one value.

#### Cell 14 [15]

```python
y_test
```

Shows the true salaries of the test rows.

Output:

```text
array([39751, 86000, 57081, 63218, 82000, 78000, 84000, 55794, 65000,
       75000], dtype=int64)
```

#### Cell 15 [19]

```python
y_pred
```

Shows the predicted salaries of the test rows, in the same order.

Output:

```text
array([42429.34134346, 85588.43388037, 59213.43288559, 58014.56920401,
       82591.27467642, 78395.25179088, 83790.138358  , 58614.0010448 ,
       65807.18313428, 75398.09258693])
```

**Check:** prediction minus truth for each test row: 2,678.34, -411.57, 2,132.43, -5,203.43,
591.27, 395.25, -209.86, 2,820.00, 807.18, 398.09. The largest miss is the person at 3.9
years, predicted 58,015 against 63,218.

#### Cell 16 [20]

```python
#Performance measures

from sklearn.metrics import mean_squared_error, r2_score

# The mean squared error
print("Mean squared error = %.2f" % mean_squared_error(y_test, y_pred))

# Explained variance score: 1 is perfect prediction
print('Variance score = %.2f' % r2_score(y_test, y_pred))
```

Scores the test predictions.

- `mean_squared_error(y_true, y_pred)`: the MSE. The true values come first.
- `r2_score(y_true, y_pred)`: R². This is what `model.score` computes, here for the test rows.
- `"%.2f" % value`: older Python formatting, the number with two decimals.

Output:

```text
Mean squared error = 4827816.09
Variance score = 0.98
```

The label "Variance score" and the comment "Explained variance score" are wrong:
`r2_score` is R², and scikit-learn has a separate function, `explained_variance_score`.

**Check:** RMSE = 2,197.23, so a typical test prediction is about 2,200 off. The mean absolute
error is 1,564.74. Unrounded, the test R² is 0.9761. Test R² (0.98) is higher than training R²
(0.90) because most of the scattered early-career rows ended up in the training set (see
cell 6). With 10 test rows, a different shuffle could give a quite different score.

#### Cell 17 [22]

```python
# Visualizing Gradient Descent for Simple Linear Regression on Salary Dataset

#data_set.head(4)

X = data_set['YearsExperience'].values
y = data_set['Salary'].values

# Normalize features for better gradient descent performance
X_mean = np.mean(X)
X_std = np.std(X)
X_norm = (X - X_mean) / X_std

# Add intercept term
X_b = np.c_[np.ones(len(X_norm)), X_norm]

# Gradient Descent Parameters
learning_rate = 0.01
n_iterations = 1000
m = len(y)
theta = np.zeros(2) #initialising theta(0) and theta(1) to zero
cost_history = []

# Store theta at specific iterations for plotting
iterations_to_plot = [0, 10, 50, 100, 500, 1000]
theta_history = {}

# Gradient Descent Loop
for iteration in range(n_iterations + 1):
    gradients = 2/m * X_b.T.dot(X_b.dot(theta) - y)
    theta -= learning_rate * gradients
    cost = np.mean((X_b.dot(theta) - y) ** 2)
    cost_history.append(cost)
    if iteration in iterations_to_plot:
        theta_history[iteration] = theta.copy()

# Plotting regression lines at selected iterations
mtp.style.use('seaborn-v0_8')
mtp.figure(figsize=(10, 6))
mtp.scatter(X, y, color='blue', label='Data Points')

x_vals = np.linspace(min(X), max(X), 100)
x_vals_norm = (x_vals - X_mean) / X_std

for iteration, theta in theta_history.items():
    y_vals = theta[0] + theta[1] * x_vals_norm
    mtp.plot(x_vals, y_vals, label=f'Iteration {iteration}')

mtp.xlabel('Years of Experience')
mtp.ylabel('Salary')
mtp.title('Gradient Descent Progression for Linear Regression')
mtp.legend()
mtp.tight_layout()
mtp.show()

# Plotting cost function decrease
mtp.figure(figsize=(10, 6))
mtp.plot(range(n_iterations + 1), cost_history, color='red')
mtp.xlabel('Iteration')
mtp.ylabel('Cost (MSE)')
mtp.title('Cost Function Decrease Over Iterations')
mtp.tight_layout()
mtp.show()
```

Finds a straight line by gradient descent, written out by hand with NumPy, on all 30 rows,
and plots how the line and the error change as it runs. `LinearRegression` is not used here.

What the code does, in order:

1. `data_set['YearsExperience'].values`: picks a column by name, as a 1D array. `X` is
   experience, `y` is salary, all 30 rows (the split is ignored).
2. Standardises experience: subtract the mean, divide by the standard deviation, so the new
   values have mean 0 and standard deviation 1. `np.mean` and `np.std` compute these over the
   array (`np.std` divides by n). Gradient descent behaves much better when features are on a
   small, similar scale. Salary is left as it is.
3. `np.c_[a, b]` puts arrays side by side as columns. `np.ones(n)` is n ones. `X_b` is a
   `(30, 2)` array: a column of ones and the standardised experience. The column of ones is
   what lets `theta[0]` act as the intercept.
4. `theta = np.zeros(2)`: start with intercept 0 and slope 0. `learning_rate = 0.01` is the
   step size; `n_iterations = 1000` steps; `m = 30` rows.
5. Each step: `X_b.dot(theta)` is the predictions (`.dot` is matrix multiplication). Minus `y`
   gives the errors. `X_b.T.dot(errors) * 2/m` is the gradient of the MSE, the direction in
   which the error grows fastest (`.T` is the transpose). `theta -= learning_rate * gradients`
   steps the other way. The MSE after the step is saved in `cost_history`, and `theta` is
   saved at steps 0, 10, 50, 100, 500 and 1000. `theta.copy()` stores a copy; without it every
   saved entry would point at the same changing array.
6. First plot. `plt.style.use('seaborn-v0_8')` switches to a grey-background style for this
   and every later plot in the session. `plt.figure(figsize=(10, 6))` starts a figure 10 by 6
   inches. `np.linspace(a, b, 100)` makes 100 evenly spaced values from `a` to `b`, used to
   draw each saved line across the range of experience. `label=` names each line and
   `plt.legend()` shows the names. `plt.tight_layout()` trims the margins.
7. Second plot: the MSE at every step.

The loop `for iteration, theta in theta_history.items()` reuses the name `theta`, so after
this cell `theta` holds the step-1000 values; nothing later depends on it.

Output 1, titled "Gradient Descent Progression for Linear Regression", 10 by 6 inches on a
grey grid: x axis "Years of Experience" (1 to 9), y axis "Salary" (0 to about 90,000), the 30
data points in blue, and six straight lines with a legend. "Iteration 0" lies almost flat
just above 0. "Iteration 10" rises from about 8,000 to 17,000. "Iteration 50" from about
26,000 to 56,000. "Iteration 100" from about 35,000 to 76,000, below the points. "Iteration
500" and "Iteration 1000" lie on top of each other through the points, from about 40,300 to
87,400; the 500 line is hidden under the 1000 line. The lines rise and tilt towards the data
as the steps go on.

Output 2, titled "Cost Function Decrease Over Iterations": x axis "Iteration" (0 to 1000),
y axis "Cost (MSE)" with a scale of 1e9 (0 to about 4.1 billion). A red curve starts at about
4.07 billion, falls steeply, is close to 0 by about step 150 and is flat from about step 200
to 1000.

**Check:**

- "Iteration 0" is the line after the first step, because `theta` is saved after it is
  updated. Its MSE is 4,072,215,349, the start of the cost curve.
- Because the feature is standardised, each step closes exactly 2% of the remaining gap to
  the best line (the learning rate times 2). After 101 steps about 13% of the gap is left,
  which is why the step-100 line sits below the data; after 500 steps the gap is practically
  0.
- The final values are `theta[0] = 63,555.93` (the mean salary) and `theta[1] = 13,643.42` per
  standard deviation of experience. In years, that is intercept 34,286.22 and slope 6,039.14,
  the least-squares line on all 30 rows. It differs a little from the model in cell 9
  (34,636.73 and 5,994.32), which was fitted on 20 rows. The final MSE is 14,045,648.85.
- The notebook does not print the final `theta` or compare it with `LinearRegression`.

#### Cell 18

Empty.

---

## Notebook 2: multiple linear regression

### What it sets out to do

Predict a company's profit from four inputs at once: research and development spending,
administration spending, marketing spending, and the state (a text column). The text column
has to be turned into numbers first (one-hot encoding), and one of the resulting columns is
dropped to avoid the "dummy variable trap". The model is fitted with scikit-learn, and then
again with statsmodels, which prints a full statistical summary.

### The data: `50_CompList.csv`

- 50 rows, 5 columns, no missing values:

  | Column | Type | Range |
  | --- | --- | --- |
  | `R&D Spend` | number | 0 to 165,349.20 (mean 73,721.62) |
  | `Administration` | number | 51,283.14 to 182,645.56 (mean 121,344.64) |
  | `Marketing Spend` | number | 0 to 471,784.10 (mean 211,025.10) |
  | `State` | text | New York (17 rows), California (17), Florida (16) |
  | `Profit` | number | 52,285.20 to 774,031.10 (mean 405,671.33) |

- The target is `Profit`. Four rows have a spend of exactly 0: rows 20, 48, 49 and 50 of the
  file (counting the first data row as 1) have 0 in `R&D Spend` or `Marketing Spend` or both.
- First rows:

  | R&D Spend | Administration | Marketing Spend | State | Profit |
  | --- | --- | --- | --- | --- |
  | 165349.20 | 136897.80 | 471784.10 | New York | 774031.10 |
  | 162597.70 | 151377.59 | 443898.53 | California | 758873.82 |
  | 153441.51 | 101145.55 | 407934.54 | Florida | 662521.60 |
  | 144372.41 | 118671.85 | 383199.62 | New York | 646243.88 |

- **Check: the profit is made up.** In 34 of the 50 rows, `Profit` equals R&D + Administration
  + Marketing to within 1. In the other 16 rows it differs from that sum by a whole number of
  thousands, from 1,000 up to 19,000. The spend columns and states match a widely used
  teaching data set of 50 start-ups, where profit is a separate number; in this copy it was
  replaced. So a perfect model is "profit = the three spends added up, state ignored". This
  explains why every model below scores an R² near 1 and finds coefficients near 1. It says
  nothing about real companies.

### Cells

#### Cell 1 [1]

```python
# importing libraries
import numpy as nm
import matplotlib.pyplot as mtp
import pandas as pd
```

Loads the libraries. NumPy is given the unusual short name `nm` (the common name is `np`);
cell 5 imports it again as `np`. No output.

#### Cell 2 [2]

```python
#importing datasets
data_set= pd.read_csv('50_CompList.csv')
data_set.head(4)
```

Reads the file and shows the first four rows (`pd.read_csv` and `head` are explained under
notebook 1).

Output: the four rows in the table above.

#### Cell 3 [3]

```python
#Extracting Independent and dependent Variable
x= data_set.iloc[:, :-1].values
y= data_set.iloc[:, 4].values
```

`x` takes every column except the last: the three spends and `State`, shape `(50, 4)`. Because
one column is text, NumPy makes it an array of general Python objects (`dtype=object`) rather
than numbers. `y` is column 4, `Profit`, shape `(50,)`. No output.

#### Cell 4 [4]

```python
y
```

Output, all 50 profits in file order:

```text
array([774031.1 , 758873.82, 662521.6 , 646243.88, 599667.53, 594552.97,
       409530.15, 599705.87, 580874.76, 536995.67, 441668.14, 441207.12,
       471023.57, 480152.39, 532003.58, 498916.68, 464956.72, 522309.05,
       500844.52, 239933.81, 488785.63, 531900.19, 497096.57, 477052.29,
       316899.16, 351180.49, 351514.92, 553155.96, 361845.28, 325775.92,
       268766.  , 312056.53, 219713.72, 373186.25, 414917.66, 331579.1 ,
       356847.79, 291382.51, 271442.62, 296539.9 , 319096.05, 277074.4 ,
       267831.67, 178422.2 , 205318.6 , 125057.2 , 414246.13, 135426.92,
        52285.2 , 161156.86])
```

#### Cell 5 [5]

```python
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder
import numpy as np

# Assuming x contains your dataset, and column 4(index 3 in Python) is the categorical feature
# Create a ColumnTransformer to one-hot encode the categorical feature
ct = ColumnTransformer(transformers=[('encoder', OneHotEncoder(), [3])], remainder='passthrough')
x = np.array(ct.fit_transform(x))
```

Replaces the `State` text column with three 0-or-1 columns, one per state.

- **One-hot encoding**: a text column with k possible values becomes k columns. Each row has
  1 in the column of its value and 0 in the others. New York becomes `[0, 0, 1]` when the
  columns are (California, Florida, New York). A linear model can only multiply numbers, so
  it cannot use the text directly, and numbering the states 0, 1, 2 would wrongly tell it
  that Florida lies between California and New York.
- `OneHotEncoder()`: the scikit-learn class that does this. With the defaults used here:
  the categories are found from the data and sorted (California, Florida, New York); an
  unseen category at prediction time raises an error (`handle_unknown='error'`); no column is
  dropped (`drop=None`).
- `ColumnTransformer(transformers=[...], remainder=...)`: applies different steps to
  different columns of one array and joins the results.
  - `transformers` is a list of `(name, transformer, columns)` entries. Here one entry: the
    name `'encoder'` (any label), a `OneHotEncoder`, applied to column index `[3]` (`State`,
    the fourth column).
  - `remainder='passthrough'`: keep the columns not named, unchanged. The default, `'drop'`,
    would throw them away.
  - The transformed columns come first in the output, then the passed-through ones.
- `fit_transform(x)`: learns what it needs from `x` (here, the list of states) and then
  converts `x`, in one call. scikit-learn separates `fit` (learn from data), `transform`
  (apply what was learned) and `fit_transform` (both).
- `np.array(...)`: makes sure the result is a plain NumPy array. (When the output would be
  mostly zeros, `ColumnTransformer` returns a sparse matrix instead; here it is dense.)

The result has 6 columns: California, Florida, New York, R&D, Administration, Marketing.
It keeps `dtype=object`, because the input was an object array. No output.

#### Cell 6 [44]

```python
x
```

Output (first rows; the cell prints all 50):

```text
array([[165349.2, 136897.8, 471784.1, 'New York'],
       [162597.7, 151377.59, 443898.53, 'California'],
       [153441.51, 101145.55, 407934.54, 'Florida'],
       [144372.41, 118671.85, 383199.62, 'New York'],
       ...
       [0.0, 116983.8, 45173.06, 'California']], dtype=object)
```

This saved output does not match the cell before it. It shows `x` with the text column still
in place, not the encoded version. The count [44] shows it was printed long after cell 5 ran
([5]), at a point when cell 3 had been run again and cell 5 had not. Cell 8's output shows
what the encoded array looks like.

#### Cell 7 [6]

```python
#avoiding the dummy variable trap:
x = x[:, 1:]
```

Drops the first column of `x`, which is the California column.

- `x[:, 1:]`: NumPy slicing, all rows, columns from index 1 to the end.
- **The dummy variable trap**: the three state columns always add up to 1, the same as the
  column of ones that gives the model its intercept. One of them can always be computed from
  the others, so the model has no single best set of coefficients. Dropping one state column
  fixes this. The dropped state (here California) becomes the reference: the other state
  coefficients then mean "difference from California, with the same spending".

This works only because California happens to be the first column. Each time the cell is run
it drops another column. No output.

#### Cell 8 [7]

```python
x
```

Output (first rows; the cell prints all 50):

```text
array([[0.0, 1.0, 165349.2, 136897.8, 471784.1],
       [0.0, 0.0, 162597.7, 151377.59, 443898.53],
       [1.0, 0.0, 153441.51, 101145.55, 407934.54],
       [0.0, 1.0, 144372.41, 118671.85, 383199.62],
       [1.0, 0.0, 142107.34, 91391.77, 366168.42],
       ...
       [0.0, 0.0, 0.0, 116983.8, 45173.06]], dtype=object)
```

The five columns are now Florida, New York, R&D, Administration, Marketing. Row 1 (New York)
is `0, 1`; row 2 (California) is `0, 0`; row 3 (Florida) is `1, 0`.

#### Cell 9 [62]

```python
# Splitting the dataset into training and test set.
from sklearn.model_selection import train_test_split
x_train, x_test, y_train, y_test= train_test_split(x, y, test_size= 0.2, random_state=0)
```

Holds back 20% of the rows (10) as a test set; 40 rows remain for training. Same function and
seed as notebook 1. The count [62] shows this and the next cells were run again later in the
session. No output.

#### Cell 10 [63]

```python
#Fitting the MLR model to the training set:
from sklearn.linear_model import LinearRegression
model= LinearRegression()
model.fit(x_train, y_train)
```

Fits ordinary least squares with all five columns:
`Profit = intercept + b1*Florida + b2*NewYork + b3*R&D + b4*Administration + b5*Marketing`.
The same class as notebook 1; with several columns it finds one coefficient per column.

Output: `LinearRegression()`.

#### Cell 11 [64]

```python
#Predicting the Test set result;
y_pred= model.predict(x_test)
```

Predicts profit for the 10 test rows. These predictions are never printed or scored. No
output.

#### Cell 12 [65]

```python
r_sq = model.score(x_train, y_train)
print(f"coefficient of determination: {r_sq}")
```

R² on the training rows.

Output:

```text
coefficient of determination: 0.9996012834247175
```

#### Cell 13 [21]

```python
print(f"intercept: {model.intercept_}")
```

Output:

```text
intercept: -3320.8798987708287
```

#### Cell 14 [22]

```python
print(f"coefficients: {model.coef_}")
```

Output:

```text
coefficients: [-137.64405719  220.56840249    0.98574398    1.01568549    1.00897515]
```

The counts [21] and [22] are lower than the fit in cell 10 ([63]), so these two outputs come
from an earlier fit, not the one just above. That earlier model also had five columns, in the
order Florida, New York, R&D, Administration, Marketing. Read this way: with the same
spending, a Florida company is predicted 137.64 less profit than a California one and a New
York company 220.56 more, which is tiny next to profits in the hundreds of thousands. Each
extra unit spent on R&D adds 0.986 to the predicted profit, Administration 1.016, Marketing
1.009. These are close to 1 because profit is close to the sum of the three spends.

#### Cell 15 [66]

```python
#Advanced Linear Regression With statsmodels
import numpy as np
import statsmodels.api as sm
```

Imports statsmodels, a statistics library. Where scikit-learn is built for prediction,
statsmodels is built for inference: it reports how sure we can be about each coefficient.
No output.

#### Cell 16 [82]

```python
x = sm.add_constant(x_train)
x = np.array(x, dtype=float)
```

Prepares the training features for statsmodels.

- `sm.add_constant(X)`: adds a column of ones at the front. statsmodels' `OLS` does not add an
  intercept on its own; this column is what gives it one. (scikit-learn adds the intercept
  itself.)
- `np.array(x, dtype=float)`: converts the object array to real numbers, which statsmodels
  needs.

The cell overwrites `x`, the full feature array, with the training features. No output.

#### Cell 17 [83]

```python
x[1,]
```

Shows the second row of the new array.

Output:

```text
array([1.0000000e+00, 1.0000000e+00, 4.6014020e+04, 8.5047440e+04,
       2.0551764e+05])
```

That is 1 (the constant), 1, 46,014.02, 85,047.44, 205,517.64 in scientific notation. The row
has only five values: the constant, one state column and the three spends. Those spends
belong to a New York company (row 36 of the file). So when this ran, `x_train` held only the
New York column: cell 7 had been run twice, dropping California and then Florida. (With
Florida dropped too, the remaining state column compares New York against California and
Florida together.)

#### Cell 18 [84]

```python
model = sm.OLS(y_train, x)
```

Sets up an ordinary least squares model in statsmodels.

- `sm.OLS(endog, exog)`: `endog` is the target, `exog` the features. The order is the reverse
  of scikit-learn's `fit(X, y)`: here the target comes first.

The name `model` now points at the statsmodels model; the scikit-learn model from cell 10 is
no longer reachable. No output.

#### Cell 19 [85]

```python
results = model.fit()
```

Fits the model. In statsmodels, `fit()` returns a separate results object holding the
coefficients and statistics. No output.

#### Cell 20 [76]

```python
print(results.summary())
```

Prints the full summary of the fit.

Output:

```text
                            OLS Regression Results                            
==============================================================================
Dep. Variable:                      y   R-squared:                       1.000
Model:                            OLS   Adj. R-squared:                  1.000
Method:                 Least Squares   F-statistic:                 2.194e+04
Date:                Thu, 04 Jan 2024   Prob (F-statistic):           6.01e-59
Time:                        18:02:48   Log-Likelihood:                -381.23
No. Observations:                  40   AIC:                             772.5
Df Residuals:                      35   BIC:                             780.9
Df Model:                           4                                         
Covariance Type:            nonrobust                                         
==============================================================================
                 coef    std err          t      P>|t|      [0.025      0.975]
------------------------------------------------------------------------------
const      -3341.5216   3032.495     -1.102      0.278   -9497.814    2814.771
x1           271.1976   1217.413      0.223      0.825   -2200.283    2742.678
x2             0.9859      0.020     49.359      0.000       0.945       1.026
x3             1.0155      0.024     42.095      0.000       0.967       1.065
x4             1.0088      0.007    145.399      0.000       0.995       1.023
==============================================================================
Omnibus:                       53.682   Durbin-Watson:                   2.171
Prob(Omnibus):                  0.000   Jarque-Bera (JB):              514.941
Skew:                          -2.811   Prob(JB):                    1.52e-112
Kurtosis:                      19.654   Cond. No.                     1.48e+06
==============================================================================

Notes:
[1] Standard Errors assume that the covariance matrix of the errors is correctly specified.
[2] The condition number is large, 1.48e+06. This might indicate that there are
strong multicollinearity or other numerical problems.
```

The count [76] is lower than cells 16 to 19 ([82] to [85]), so this summary comes from an
earlier fit. It matches the same setup, though: 40 rows, four features (`Df Model: 4`).
`x1` is the New York column, `x2` R&D, `x3` Administration, `x4` Marketing.

What the parts mean:

- **R-squared 1.000, Adj. R-squared 1.000**: R² on the 40 training rows, rounded. Adjusted R²
  lowers R² a little for each feature added, so that adding useless features does not look
  like progress.
- **F-statistic 21,940, Prob (F-statistic) 6.01e-59**: a test of whether the features together
  predict anything at all. The tiny probability says they clearly do.
- **Df Residuals 35**: 40 rows minus 5 fitted numbers.
- **Log-Likelihood, AIC, BIC**: measures of fit used to compare models on the same data; lower
  AIC and BIC are better. They mean nothing on their own.
- **coef**: the fitted values. Intercept -3,341.52; New York +271.20 compared with the other
  two states; R&D 0.9859, Administration 1.0155, Marketing 1.0088 per unit spent.
- **std err**: how much each coefficient would vary from sample to sample.
- **t** (coef divided by std err) and **P>|t|**: a test of whether the coefficient could really
  be 0. The New York column has p = 0.825: no evidence that the state matters. The three spends
  have p = 0.000: they clearly matter. The intercept has p = 0.278.
- **[0.025, 0.975]**: the 95% confidence interval. The New York interval runs from -2,200 to
  +2,743 and contains 0. The three spend intervals are narrow and all contain 1.
- **Omnibus, Prob(Omnibus), Jarque-Bera, Prob(JB), Skew, Kurtosis**: tests of whether the
  errors follow a normal (bell-shaped) distribution, which the p-values above assume. Skew
  -2.811 and kurtosis 19.654 (normal is 0 and 3) mean they do not: most errors are close to 0
  and a few are large. That fits the made-up data: most rows are the exact sum, a few are off
  by thousands.
- **Durbin-Watson 2.171**: checks whether neighbouring errors are related; about 2 means not.
- **Cond. No. 1.48e+06** and note [2]: a large condition number warns that the columns are
  nearly dependent or on very different scales. Here it is mostly the scales: a 0-or-1 column
  next to spends in the hundreds of thousands.

#### Cell 21

Empty.

---

## Notebook 3: linear and polynomial regression

### What it sets out to do

Predict salary from job level, where salary grows faster and faster as the level rises. A
straight line fits badly, so the notebook fits a degree-4 polynomial (a curve) and compares
the two, including their prediction for level 6.5. It ends with Lasso and Ridge, two
regularised versions of linear regression. The plot titles call it a "Bluff detection
model": the idea is to check whether a job candidate's claimed salary for a level between 6
and 7 is believable. The notebook does not state the claimed salary.

### The data: `Positions_Salary.csv`

- 10 rows, 3 columns: `Position` (job title, text), `Level` (1 to 10) and `Salary`. The file
  starts with a byte order mark and the header is `Salary ` with a trailing space; neither
  matters here because the code picks columns by position.
- The target is `Salary`; the one feature is `Level`. `Position` is a label for `Level` and is
  not used.
- All 10 rows:

  | Position | Level | Salary |
  | --- | --- | --- |
  | Business Analyst | 1 | 45000 |
  | Junior Consultant | 2 | 50000 |
  | Senior Consultant | 3 | 60000 |
  | Manager | 4 | 80000 |
  | Country Manager | 5 | 110000 |
  | Region Manager | 6 | 150000 |
  | Partner | 7 | 200000 |
  | Senior Partner | 8 | 300000 |
  | C-level | 9 | 500000 |
  | CEO | 10 | 1000000 |

- From level 6 up, each step roughly multiplies the salary rather than adding a fixed amount;
  the last step doubles it.

### Cells

#### Cell 1 [1]

```python
# importing libraries
import numpy as nm
import matplotlib.pyplot as mtp
import pandas as pd

#importing datasets
data_set= pd.read_csv('Positions_Salary.csv')

#Extracting Independent and dependent Variable
x= data_set.iloc[:, 1:2].values
y= data_set.iloc[:, 2].values
```

Loads the libraries and the file and splits out features and target.

- `iloc[:, 1:2]`: the slice `1:2` picks only column 1 (`Level`) but keeps the result 2D, shape
  `(10, 1)`, which is what scikit-learn wants. `iloc[:, 1]` would give a 1D array.
- `y` is column 2, `Salary`.

There is no train/test split anywhere in this notebook. No output.

#### Cell 2 [3]

```python
y
```

Output:

```text
array([  45000,   50000,   60000,   80000,  110000,  150000,  200000,
        300000,  500000, 1000000], dtype=int64)
```

#### Cell 3 [4]

```python
#Fitting the Linear Regression to the dataset
from sklearn.linear_model import LinearRegression
lin_regs= LinearRegression()
lin_regs.fit(x,y)
```

Fits a straight line to all 10 rows.

Output: `LinearRegression()`.

#### Cell 4 [15]

```python
print(lin_regs.coef_)  # This will display the slope/coefficients of the linear regression line
print(lin_regs.intercept_)  # This will display the intercept of the linear regression line
```

Output:

```text
[80878.78787879]
-195333.33333333337
```

So the line is `Salary = -195,333.33 + 80,878.79 * Level`. The count [15] shows this was run
later than its neighbours; the model had not changed, so the output still matches.

**Check:** R² of this line on the 10 rows is 0.669, RMSE 163,389. Its fitted values run from
-114,455 at level 1 and -33,576 at level 2 (negative salaries) up to 613,455 at level 10.

#### Cell 5 [5]

```python
 #Fitting the Polynomial regression to the dataset
from sklearn.preprocessing import PolynomialFeatures
poly_regs= PolynomialFeatures(degree=4)
x_poly= poly_regs.fit_transform(x)
lin_reg_2 =LinearRegression()
lin_reg_2.fit(x_poly, y)
```

Turns the one feature into five and fits a linear model to them, which gives a curve.

- `PolynomialFeatures(degree=4)`: replaces each value `x` with the columns
  `[1, x, x², x³, x⁴]`. Level 3 becomes `[1, 3, 9, 27, 81]`. With more than one feature it
  would also add products of features. `include_bias=True` is the default and adds the
  column of ones.
- `fit_transform(x)`: here "fit" only notes how many input columns there are; then it builds
  the new columns. `x_poly` has shape `(10, 5)`.
- `LinearRegression` then fits
  `Salary = b0 + b1*x + b2*x² + b3*x³ + b4*x⁴`. This is still linear regression: the model is
  a weighted sum of its columns, and the columns happen to be powers of x. That is why the
  notebook is called "Linear_Polynomial".

Output: `LinearRegression()`.

#### Cell 6 [6]

```python
print(lin_reg_2.coef_)  # Displays the coefficients of the polynomial regression model
print(lin_reg_2.intercept_)  # Displays the intercept of the polynomial regression model
```

Output:

```text
[      0.         -211002.33100264   94765.44289054  -15463.2867133
     890.15151515]
184166.66666697623
```

So `Salary = 184,166.67 - 211,002.33x + 94,765.44x² - 15,463.29x³ + 890.15x⁴`. The first
coefficient is 0 because it belongs to the column of ones from `PolynomialFeatures`, and
`LinearRegression` already fits its own intercept, so that column has nothing left to do.

**Check:** R² of the curve on the 10 rows is 0.9974, RMSE 14,503. Its fitted values at levels
1 to 10 are 53,357; 31,760; 58,642; 94,633; 121,725; 143,275; 184,003; 289,994; 528,695;
988,916. The value at level 2 is below the value at level 1: the curve dips there.

#### Cell 7 [7]

```python
#Visulaizing the result for Linear Regression model
mtp.scatter(x,y,color="blue")
mtp.plot(x,lin_regs.predict(x), color="red")
mtp.title("Bluff detection model(Linear Regression)")
mtp.xlabel("Position Levels")
mtp.ylabel("Salary")
mtp.show()
```

Plots the data and the straight line.

Output, titled "Bluff detection model(Linear Regression)": x axis "Position Levels" (1 to 10),
y axis "Salary" with a scale of 1e6 (about -0.1 to 1.0 million). Ten blue dots rise slowly
and then sharply to 1,000,000 at level 10. The red straight line runs from about -115,000 at
level 1 to about 613,000 at level 10. It is above the dots at levels 4 to 9, below them at
levels 1 to 3 and 10, and below zero at the low end. The line misses the
shape of the data.

#### Cell 8 [8]

```python
#Visulaizing the result for Polynomial Regression
mtp.scatter(x,y,color="blue")
mtp.plot(x, lin_reg_2.predict(poly_regs.fit_transform(x)), color="red")
mtp.title("Bluff detection model(Polynomial Regression)")
mtp.xlabel("Position Levels")
mtp.ylabel("Salary")
mtp.show()
```

Plots the data and the polynomial's predictions at the 10 levels.

Output, titled "Bluff detection model(Polynomial Regression)": same axes, y from 0 to 1.0
million. The red line passes through or very near every dot, with a small dip at level 2 and a
steep rise from level 8 to 10. Because the predictions are computed only at the 10 whole
levels, the red line is made of straight segments between them rather than a smooth curve.

`poly_regs.fit_transform(x)` refits the transformer on the same data before transforming;
`poly_regs.transform(x)` is the right call once it has been fitted.

#### Cell 9 [9]

```python
lin_pred = lin_regs.predict([[6.5]])
print(lin_pred)
```

Predicts the salary at level 6.5 with the straight line. `[[6.5]]` is one row with one
feature, the 2D shape `predict` wants.

Output:

```text
[330378.78787879]
```

#### Cell 10 [10]

```python
poly_pred = lin_reg_2.predict(poly_regs.fit_transform([[6.5]]))
print(poly_pred)
```

Predicts the salary at level 6.5 with the curve. The value has to go through the same
`PolynomialFeatures` step first, becoming `[1, 6.5, 42.25, 274.625, 1785.0625]`.

Output:

```text
[158862.4526515]
```

The curve puts level 6.5 between level 6 (150,000) and level 7 (200,000), which is what the
data suggest. The straight line's 330,379 is higher than the salary at level 8.

#### Cell 11 [11]

```python
# Applying regularization

from sklearn.linear_model import Lasso, Ridge

# Example of applying Lasso regression
lasso_reg = Lasso(alpha=0.1)  # Set the alpha/regularization parameter
lasso_reg.fit(x_poly, y)  # Fit Lasso regression using the polynomial features
lasso_pred = lasso_reg.predict(poly_regs.fit_transform([[6.5]]))  # Make predictions

# Example of applying Ridge regression
ridge_reg = Ridge(alpha=0.1)  # Set the alpha/regularization parameter
ridge_reg.fit(x_poly, y)  # Fit Ridge regression using the polynomial features
ridge_pred = ridge_reg.predict(poly_regs.fit_transform([[6.5]]))  # Make predictions

print(lasso_pred)
print(ridge_pred)
```

Fits two regularised models on the same five polynomial columns and predicts level 6.5 with
each.

- **Regularisation** adds a penalty for large coefficients to the error the model minimises.
  The model then prefers smaller coefficients, which usually makes it less likely to bend to
  fit noise in the training rows.
- `Ridge(alpha=...)`: minimises the sum of squared errors plus `alpha` times the sum of the
  squared coefficients. It shrinks all coefficients towards 0 but rarely to exactly 0.
- `Lasso(alpha=...)`: minimises the mean squared error (halved) plus `alpha` times the sum of
  the absolute values of the coefficients. It can push some coefficients to exactly 0, which
  drops those columns from the model.
- `alpha`: the strength of the penalty. 0 means plain linear regression; larger means more
  shrinking. Neither model penalises the intercept.
- Lasso is solved by coordinate descent, a loop that updates one coefficient at a time, up to
  `max_iter=1000` rounds by default.

Output:

```text
[136029.29557381]
[149764.34573627]
```

plus a warning printed to standard error: a `ConvergenceWarning` from scikit-learn's
coordinate descent code, saying the objective did not converge and suggesting more
iterations, checking the scale of the features, or more regularisation (duality gap 5.088e+09,
tolerance 8.066e+07). The warning includes a Windows file path, left out here.

So Lasso predicts 136,029.30 and Ridge 149,764.35 for level 6.5. The Lasso model stopped
before it finished, so its coefficients and prediction are not final. The columns were not
scaled: x⁴ reaches 10,000 while x is at most 10, and a penalty on coefficients treats columns
on such different scales very unequally. The coefficients of the two models are not printed.

#### Cell 12 (markdown)

A text cell. It restates the two predictions (about 136,029.30 with Lasso and about
149,764.35 with Ridge, written with a dollar sign), and explains that Lasso can set some
coefficients to exactly zero, which acts as feature selection, while Ridge shrinks them
towards zero without reaching it, so the two give different predictions for the same input.

#### Cell 13

Empty.

**Check:** outside levels 1 to 10 the degree-4 curve goes wrong quickly. It predicts 100,480
at level 0.5 (more than at level 1) and 1,780,833 at level 11.

---

## The steps all three share

1. **Import** the libraries: pandas, NumPy, Matplotlib, and the scikit-learn classes needed.
2. **Load** the CSV file into a DataFrame with `pd.read_csv`.
3. **Look** at the data: `head()` and printing `y` (all three), and a scatter plot before
   fitting (notebook 1).
4. **Separate** features and target with `iloc` and `.values`: `x` a 2D array, `y` a 1D
   array.
5. **Prepare the features** where needed: one-hot encode the text column and drop one dummy
   column (notebook 2); add powers of the feature with `PolynomialFeatures` (notebook 3).
6. **Split** into training and test rows with `train_test_split` and `random_state=0`
   (notebooks 1 and 2; notebook 3 fits on all rows).
7. **Fit**: create `LinearRegression()` (or `Lasso`, `Ridge`, or statsmodels `OLS`) and call
   `fit` on the training rows.
8. **Inspect** the fitted model: `coef_` and `intercept_`, or the statsmodels `summary()`.
9. **Predict** with `predict`, on the test rows and on one new value (7 years; level 6.5).
10. **Score**: R² with `score` or `r2_score`, and MSE with `mean_squared_error` (notebook 1
    only).
11. **Plot** the data with the fitted line or curve on top (notebooks 1 and 3).

## Things done loosely or wrongly

1. **Scoring on the training rows.** Notebook 1 cell 8 (R² 0.896) and notebook 2 cell 12
   (R² 0.9996) score the model on the rows it was fitted on. That measures how well the model
   fits what it has seen, not how well it predicts new rows. Notebook 2 makes test predictions
   in cell 11 and never scores them. Notebook 3 has no test set at all and never scores
   anything. Correct practice: report the score on the test rows
   (`model.score(x_test, y_test)`, as notebook 1 does in cell 16), and the training score next
   to it; a training score much higher than the test score is a sign of overfitting.
2. **Fitting a transformer on all rows before the split.** Notebook 2 cell 5 fits the
   `OneHotEncoder` on all 50 rows, then splits in cell 9. For one-hot encoding the harm is
   small (it learns only the list of states), but the habit leaks test information with
   transformers that learn numbers, such as a scaler or an imputer. Notebook 1 cell 17 does
   that: it standardises experience with the mean and standard deviation of all 30 rows,
   test rows included (harmless there only because the result is never scored). Correct
   practice: split first, then fit every transformer on the training rows only, best inside a
   `Pipeline` (see below), and use `OneHotEncoder(handle_unknown='ignore')` so a state seen
   only in new data does not crash.
3. **The dummy variable trap, handled by hand.** Notebook 2 cell 7 drops column 0 with
   `x = x[:, 1:]`. That depends on the column order, and every re-run drops one more column.
   This happened: cells 17 and 20 show a model with only the New York column left. Correct
   practice: `OneHotEncoder(drop='first')` (or `drop='if_binary'`), which drops exactly one
   category per column however often the cell runs. With scikit-learn's `LinearRegression`
   the trap does not stop the fit, but the state coefficients are then not unique and cannot
   be read; with `Ridge` or `Lasso` the penalty removes the problem.
4. **Saved outputs from different runs.** Execution counts out of order: notebook 1 cells
   10, 13, 14, 15; notebook 2 cell 6 ([44], shows the unencoded array), cells 13 and 14 ([21],
   [22], coefficients from a fit before the one at [63]) and cell 20 ([76], a summary from
   before cells 16 to 19 ran at [82] to [85]); notebook 3 cell 4. A reader cannot trust that
   an output belongs to the code above it. Correct practice: Restart the kernel and Run All
   before saving or sharing a notebook.
5. **Overwriting variables.** Notebook 1 cell 13 replaces the feature array `x` with
   `[[7]]`. Notebook 2 cell 16 replaces `x` with the training features plus a constant, and
   cell 18 replaces the scikit-learn `model` with the statsmodels one. Notebook 1 cell 17
   reuses `theta` as a loop variable. Any cell re-run after these silently uses the wrong
   data. Correct practice: a new name for each new thing (`x_new`, `ols_model`).
6. **A wrong label.** Notebook 1 cell 16 prints R² as "Variance score" with the comment
   "Explained variance score". `r2_score` is R²; `explained_variance_score` is a different
   function that ignores a constant bias in the predictions.
7. **`fit_transform` on new data.** Notebook 3 cells 8, 10 and 11 call
   `poly_regs.fit_transform` on data to be predicted. For `PolynomialFeatures` this gives the
   same result, but with a scaler or encoder it would refit on the new rows and give wrong
   inputs. Correct practice: `fit` (or `fit_transform`) once on training data, then only
   `transform`.
8. **Degree chosen without checking.** Notebook 3 cell 5 uses degree 4 on 10 points with no
   held-out data. The curve dips at level 2 and goes wild outside levels 1 to 10. Correct
   practice: pick the degree by its score on held-out data or by cross-validation.
9. **Lasso and Ridge without scaling, tuning or comparison.** Notebook 3 cell 11 fits both on
   unscaled polynomial columns (1 to 10,000), with `alpha=0.1` picked without a reason, on all
   rows. Lasso does not converge. Comparing one prediction each says nothing about which model
   is better. Correct practice: scale the columns first (`StandardScaler` in a pipeline),
   raise `max_iter` if needed, choose `alpha` by cross-validation (`RidgeCV`, `LassoCV`), and
   compare test scores and coefficients.
10. **A polyline drawn as a curve.** Notebook 3 cell 8 draws the polynomial only at the 10
    levels. Correct practice: predict on a fine grid, such as
    `np.arange(1, 10.01, 0.1).reshape(-1, 1)`, and plot that.
11. **Results that depend on one small split.** Notebook 1's test set is 10 rows and
    notebook 2's is 10 rows. Notebook 1's test R² (0.98) is higher than its training R² (0.90)
    only because of which rows were drawn. A random seed is set in every split
    (`random_state=0`), so no seed is missing; the issue is relying on a single split. Correct
    practice: cross-validation (see below).
12. **Data that make the model look better than it is.** In notebook 2 profit is almost
    exactly the sum of the three spends, so R² near 1 is built into the data and teaches
    nothing about how a real model would score.
13. **Smaller points.** `import numpy as nm` (notebook 2 cell 1, notebook 3 cell 1) where
    every guide uses `np`; notebook 2 then imports NumPy again as `np`. `x_pred` in notebook 1
    cell 10 holds salaries, not experience. The plots label salaries in rupees and notebook 3's
    text uses dollars; the data have no unit.
14. **Deprecated arguments.** None are used. Two that older copies of this kind of code use,
    and that fail on current versions: `OneHotEncoder(sparse=False)` (renamed `sparse_output`
    in scikit-learn 1.2 and removed in 1.4) and `LinearRegression(normalize=True)` (removed in
    1.2). The style name in notebook 1 cell 17, `'seaborn-v0_8'`, is already the current one
    (Matplotlib 3.6 renamed the old `'seaborn'`). `%matplotlib inline` is no longer needed.

## What the notebooks do not show

A regression task such as the assignment needs these, and none of the notebooks shows them:

1. **Looking at the data properly.** Only `head()` and one scatter plot are used.
   `df.info()` (column types and non-empty counts), `df.describe()` (count, mean, spread,
   minimum and maximum of each column), `df.isna().sum()` and a plot of each feature against
   the target come before any model.
2. **Missing values.** All three files are complete, so the topic never comes up. Real data
   has gaps. Options: drop the rows, or fill them with `SimpleImputer(strategy='median')` (or
   `'most_frequent'` for text columns), fitted on the training rows only.
3. **Scaling.** Plain least squares does not need it for predictions, but gradient descent,
   Ridge, Lasso and comparing coefficient sizes do. `StandardScaler` (subtract the mean,
   divide by the standard deviation) fitted on training rows only. Notebook 1 cell 17 scales
   by hand; nowhere else is it done.
4. **A baseline.** A score means little without the score of the simplest possible model:
   always predict the mean of the training targets (`DummyRegressor(strategy='mean')`).
   **Check:** in notebook 1 that baseline predicts 61,041.70 for every test row and gets a test
   MSE of 258,859,252 (R² -0.28), against the model's 4,827,816.
5. **More than one error measure.** Only R² and MSE appear. RMSE and mean absolute error
   (`mean_absolute_error`) are in the target's own unit and easier to explain.
6. **Residuals.** No plot of prediction errors against predicted values or against each
   feature. Such a plot shows a curve the model missed (notebook 3's straight line) or errors
   that grow with the value.
7. **Cross-validation.** With 30, 50 or 10 rows, one split gives a noisy score. `KFold` and
   `cross_val_score` (or `cross_validate`) split the training rows into k parts, train on k-1
   and score on the one left, k times, and report the mean and spread. The test set is kept
   for the final check only. This is also how to choose a polynomial degree or an `alpha`
   (`GridSearchCV`, `RidgeCV`, `LassoCV`).
8. **Ridge and Lasso done properly.** Notebook 3 shows only one prediction each, unscaled and
   unconverged. A proper comparison scales the features, tunes `alpha` by cross-validation,
   prints the coefficients (to see Lasso set some to 0 and Ridge shrink them), and compares
   test scores with plain linear regression.
9. **A pipeline.** `Pipeline` or `make_pipeline` chains the steps (impute, encode with a
   `ColumnTransformer`, scale, polynomial features, model) into one object with one `fit` and
   one `predict`. Every step then learns from the training rows only, cross-validation refits
   every step inside each fold, and new data goes through exactly the same steps. None of the
   notebooks uses one.
10. **Transforming the target.** Notebook 3's salaries grow by multiplying; a straight line on
    the logarithm of salary is a simpler alternative to a degree-4 polynomial, and it does not
    go wild outside the data. Not shown.
