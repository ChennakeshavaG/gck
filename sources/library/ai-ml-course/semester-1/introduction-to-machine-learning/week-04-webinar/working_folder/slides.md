# Slides 1 to 25: Machine Learning, Webinar: Case Study, Regression Analysis

Typed out from `slides.pdf` (25 pages, one slide per page), the deck for the hands-on
webinar of 2026-11-27 on data pre-processing and regression. Each page was looked at as a
picture 1600 px wide (`slides-all/slide-NN.png`), and checked against the embedded text
(`slides-text.txt`).

Notes on this copy:

- Every slide from 3 on carries the footer "BITS Pilani, Pilani Campus", a page number,
  and a header graphic with the words "innovate, achieve, lead". They are not repeated
  below.
- The title slide reads "Webinar 2", although this is the first webinar of the course
  for the owner. The title is kept as printed.
- No slide carries handwritten ink, and no slide shows code. The code of the session is
  in the notebooks under `lab/`.
- Almost all of the text is in the embedded text layer; only the table on slide 5 and the
  two charts (slides 10 and 21) are pictures.
- Subscripts and powers are written in TeX inside formulas. Where the slide has a typing
  slip in a formula, the formula is kept as printed and the slip is noted.
- Dashes in slide titles are written as commas or colons.

## Slide 1: Machine Learning, Webinar 2

BITS Pilani
Pilani Campus

Machine Learning, Webinar 2

Picture: title slide. A photograph of a clock tower against a blue sky, with the BITS
Pilani crest. Not worth keeping.

## Slide 2: Case Study, Regression Analysis

Section title: "Case Study, Regression Analysis".

Picture: the same clock tower photograph, with the BITS Pilani logo. Not worth keeping.

## Slide 3: Overview

In today's session, we will cover the below topics:

- Recap on what is Regression Analysis, why we need Regression Analysis, and Types of
  Regression Analysis
- Case study on Linear Regression
- Case study on Multiple Linear Regression
- Case study on Polynomial Regression

Picture: none.

## Slide 4: Regression Analysis

- It is a statistical method to model the relationship between a dependent (target) and
  independent (predictor) variables with one or more independent variables. More
  specifically, Regression analysis helps us to understand how the value of the dependent
  variable is changing corresponding to an independent variable when other independent
  variables are held fixed. It predicts continuous/real values such as temperature, age,
  salary, price, etc.
- Regression is a supervised learning technique which helps in finding the correlation
  between variables and enables us to predict the continuous output variable based on
  the one or more predictor variables. It is mainly used for prediction, forecasting,
  time series modeling, and determining the causal-effect relationship between
  variables.

Picture: none.

## Slide 5: Regression Analysis: Example

| Advertisement | Sales |
| --- | --- |
| \$90 | \$1000 |
| \$120 | \$1300 |
| \$150 | \$1800 |
| \$100 | \$1200 |
| \$130 | \$1380 |
| \$200 | ?? |

- Example: Suppose there is a marketing company A, who does various advertisement every
  year and gets sales on that. The list shows the advertisement made by the company in
  the last 5 years and the corresponding sales.
- Now, the company wants to do the advertisement of \$200 in the year 2019 and wants to
  know the prediction about the sales for this year. So, to solve such type of prediction
  problems in machine learning, we need regression analysis.

Picture: the table above, pasted in as an image (dark header row, figures in red). The
last row, \$200 against "??", is the value to predict. Not worth keeping: the table is
typed above.

## Slide 6: Terminologies Related to the Regression Analysis

- Dependent Variable (target variable)
- Independent Variable (predictor)
- Outliers
- Multicollinearity
- Underfitting and Overfitting

Picture: none.

## Slide 7: Why do we use Regression Analysis?

- Regression estimates the relationship between the target and the independent
  variable.
- It is used to find the trends in data.
- It helps to predict real/continuous values.
- By performing the regression, we can confidently determine the most important factor,
  the least important factor, and how each factor is affecting the other factors.

Picture: none.

## Slide 8: Types of Regression

Two columns of four.

| Left column | Right column |
| --- | --- |
| Linear Regression | Decision Tree Regression |
| Logistic Regression | Random Forest Regression |
| Polynomial Regression | Ridge Regression |
| Support Vector Regression | Lasso Regression |

Picture: none.

## Slide 9: Linear Regression

- It shows the linear relationship between the independent variable (X-axis) and the
  dependent variable (Y-axis), hence called linear regression.
- If there is only one input variable (x), then such linear regression is called simple
  linear regression. And if there is more than one input variable, then such linear
  regression is called multiple linear regression.
- Mathematical equation for Linear regression is

  $$Y = aX + b$$

  where $Y$ = dependent variables (target variables), $X$ = independent variables
  (predictor variables), $a$ and $b$ are the linear coefficients.

Picture: none.

## Slide 10: Linear Regression

- The relationship between variables in the linear regression model can be explained
  using the image below. Here we are predicting the salary of an employee on the basis of
  the years of experience.

Picture: a scatter plot. The horizontal axis is "experience" (X, marked 2, 4, 6, 8, 10,
with an arrow to the right); the vertical axis is "Salary" (Y, marked 40000 to 120000 in
steps of 20000, with an arrow upward). About 30 green dots rise from about (1, 35000) to
about (10, 115000), scattered on both sides of one black straight line drawn through
them. Worth keeping: it shows the best fit line through noisy points, which the text only
names.

## Slide 11: Simple Linear Regression

- It is a type of Regression algorithm that models the relationship between a dependent
  variable and a single independent variable.
- The key point in Simple Linear Regression is that the dependent variable must be a
  continuous/real value. However, the independent variable can be measured on continuous
  or categorical values.
- Mathematical equation for simple linear regression:

  $$y = a_0 + a_1 x + \varepsilon$$

  where
  - $a_0$ = the intercept of the regression line (can be obtained by putting $x = 0$)
  - $a_1$ = the slope of the regression line, which tells whether the line is increasing
    or decreasing
  - $\varepsilon$ = the error term (for a good model it will be negligible)

Picture: none.

## Slide 12: Implementation of Simple Linear Regression Algorithm using Python

- Problem Statement: Here we are taking a dataset that has two variables: salary
  (dependent variable) and experience (independent variable). The goals of this problem
  are:
  - We want to find out if there is any correlation between these two variables.
  - We will find the best fit line for the dataset.
  - How the dependent variable is changing by changing the independent variable.
  - In this section, we will create a Simple Linear Regression model to find out the best
    fitting line for representing the relationship between these two variables.

Picture: none.

## Slide 13: Steps to follow for Simple LR modeling

- Step 1: Data Pre-processing
- Step 2: Fitting the Simple Linear Regression to the Training Set
- Step 3: Prediction of test set result
- Step 4: Visualizing the Training set results
- Step 5: Visualizing the Test set results

Picture: none.

## Slide 14: Multiple Linear Regression

- An extension of Simple Linear regression, as it takes more than one predictor variable
  to predict the response variable.
- MLR assumes little or no multicollinearity (correlation between the independent
  variables) in data.
- MLR equation:

  $$Y = b_0 + b_1 x_1 + b_2 x_2 + b_3 x_3 + \dots + b_n x_n \qquad \text{(a)}$$

  where
  - $Y$ = output/response variable
  - $b_0, b_1, b_2, b_3, \dots, b_n$ = coefficients of the model
  - $x_1, x_2, x_3, x_4, \dots$ = various independent/feature variables

Picture: none.

## Slide 15: Implementation of Multiple Linear Regression Algorithm using Python

- We have a dataset of 50 start-up companies. This dataset contains five main pieces of
  information: R&D Spend, Administration Spend, Marketing Spend, State, and Profit for a
  financial year. Our goal is to create a model that can easily determine which company
  has a maximum profit, and which is the most affecting factor for the profit of a
  company.
- Since we need to find the Profit, it is the dependent variable, and the other four
  variables are independent variables.

Picture: none.

## Slide 16: Model Evaluation

- Evaluation metrics for a linear regression model
  - Mean Squared Error (MSE)
  - Mean Absolute Error (MAE)
  - R-squared or Coefficient of Determination
  - Root Mean Squared Error (RMSE)
- Model selection & Subset Regression
  - Adjusted R-squared
  - Stepwise Regression

No formulas are given for these metrics on the slide.

Picture: none.

## Slide 17: Types of Model Build

- All-in
- Backward Elimination
- Forward Selection
- Bidirectional Elimination
- Score Comparison

Picture: none.

## Slide 18: Steps of Backward Elimination

- Step 1: Firstly, we need to select a significance level to stay in the model
  ($SL = 0.05$).
- Step 2: Fit the complete model with all possible predictors/independent variables.
- Step 3: Choose the predictor which has the highest P-value, such that:
  - If P-value $> SL$, go to step 4. Else finish, and our model is ready.
- Step 4: Remove that predictor.
- Step 5: Rebuild and fit the model with the remaining variables.

Picture: none.

## Slide 19: Polynomial Regression

- Polynomial Regression is a regression algorithm that models the relationship between a
  dependent ($y$) and independent variable ($x$) as an $n$th degree polynomial. The
  Polynomial Regression equation is given below:

$$y = b_0 + b_1 x_1 + b_2 x_1^2 + b_2 x_1^3 + \dots + b_n x_1^n$$

As printed, the cube term has coefficient $b_2$; by the pattern it should be $b_3$.

Picture: none.

## Slide 20: Need for Polynomial Regression

- If we apply a linear model on a linear dataset, then it provides us a good result, as
  we have seen in Simple Linear Regression. But if we apply the same model without any
  modification on a non-linear dataset, then it will produce a drastic output. Due to
  this, the loss function will increase, the error rate will be high, and accuracy will
  be decreased.
- So for such cases, where data points are arranged in a non-linear fashion, we need the
  Polynomial Regression model. We can understand it in a better way using the comparison
  diagram of the linear dataset and non-linear dataset below (on the next slide).

Picture: none.

## Slide 21: Need for Polynomial Regression

- In the image, we have taken a dataset which is arranged non-linearly. So if we try to
  cover it with a linear model, then we can clearly see that it hardly covers any data
  point. On the other hand, a curve is suitable to cover most of the data points, which
  is of the Polynomial model.
- Hence, if the datasets are arranged in a non-linear fashion, then we should use the
  Polynomial Regression model instead of Simple Linear Regression.

Picture: two charts side by side, each with axes X and Y and the same eight or so green
points that rise slowly at first and then steeply (a curve bending upward).

- Left, "Simple linear model": a red straight line labelled $y = b_0 + b_1 x$. It passes
  near the first point and one middle point but leaves the last three points well above
  it.
- Right, "Polynomial model": a red curve labelled $y = b_0 + b_1 x_1 + b_2 x_1^2$, which
  bends upward and passes through or close to almost every point.

Worth keeping: the side by side view of the straight line missing the curved data and the
quadratic curve following it.

## Slide 22: Equation of the Polynomial Regression Model

Simple LR equation:

$$y = b_0 + b_1 x \qquad \text{(a)}$$

Multiple LR equation:

$$y = b_0 + b_1 x + b_2 x_2 + b_3 x_3 + \dots + b_n x_n \qquad \text{(b)}$$

Polynomial Regression equation:

$$y = b_0 + b_1 x + b_2 x^2 + b_3 x^3 + \dots + b_n x^n \qquad \text{(c)}$$

As printed, the first term of (b) is $b_1 x$ with no subscript on $x$; by the pattern it
should be $b_1 x_1$.

- When we compare the above three equations, we can clearly see that all three equations
  are Polynomial equations but differ by the degree of variables. *The Simple and
  Multiple Linear equations are also Polynomial equations with a single degree, and the
  Polynomial regression equation is Linear equation with the nth degree. So if we add a
  degree to our linear equations, then it will be converted into Polynomial Linear
  equations.* (The slide sets these two sentences in italics.)

Picture: none.

## Slide 23: Problem Statement

There is a Human Resource company, which is going to hire a new candidate. The candidate
has told his previous salary, 160K per annum, and the HR have to check whether he is
telling the truth or bluffing. To identify this, they only have a dataset of his previous
company in which the salaries of the top 10 positions are mentioned with their levels. By
checking the dataset available, we have found that there is a non-linear relationship
between the Position levels and the salaries. Our goal is to build a **Bluffing detector
regression model**, so HR can hire an honest candidate.

Picture: none.

## Slide 24: Steps for Polynomial Regression

- Data Pre-processing
- Build a Linear Regression model and fit it to the dataset
- Build a Polynomial Regression model and fit it to the dataset
- Visualize the result for the Linear Regression and Polynomial Regression models
- Predicting the output

Picture: none.

## Slide 25: Regularization

- Regularization is an unavoidable and important step to improve the model prediction
  and reduce errors. It is also called the Shrinkage method. We use it to add a penalty
  term that controls a complex model, to avoid overfitting by reducing the variance.
- Regularization Techniques
  1. Ridge Regression (L2 Regularization)
  2. Lasso Regression (L1 Regularization)

No formulas are given for the penalty terms on the slide.

Picture: none.

**Pictures worth keeping:** 10 (salary against experience: noisy points around one
fitted straight line), 21 (the same curved data fitted by a straight line and by a
quadratic curve).
