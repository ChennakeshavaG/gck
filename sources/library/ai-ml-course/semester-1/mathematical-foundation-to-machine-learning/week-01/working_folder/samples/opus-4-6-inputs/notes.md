# Facts for "Why machine learning needs linear algebra"

Fragments on purpose: facts only, no wording to reuse. ML = /library/ai-ml-course/semester-1/introduction-to-machine-learning , MF = /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning . Write links with the full address and a trailing slash.

## A. Hand-written rule vs learned pattern
- background link: ML/week-01/01-what-machine-learning-is/ (learning from examples)
- even/odd in Python:
  ```python
  n = int(input("Enter a number: "))
  if n % 2 == 0:
      print("Even number")
  else:
      print("Odd number")
  ```
  input = text; int() = to integer; % = remainder, same as Java; colon ends if/else line
- same task as data: figure `evenodd`. numbers 1 to 8; rows 1 to 6 with answers; rows 7, 8 answers hidden (no, yes)
- exact pattern: even = 2m, odd = 2m + 1, m integer
- 16 = 2 x 8; 5 = 2 x 5/2 (5/2 not whole, so not of the form 2m); 5 = 2 x 2 + 1; 7 = 2 x 3 + 1; 8 = 2 x 4
- "m whole" needed: any number = 2 x something
- terms: training set (rows learned from); test set (rows held back, model's labels compared with true ones). link: ML/week-02/06-judging-a-model-and-the-workflow/
- side fact: raw number alone = hard for a model (answer alternates); last digit as own column = easy; choosing columns = feature engineering. link: ML/week-03/02-data-pre-processing-the-whole-picture/

## B. Data set as matrix
- term: matrix = numbers in rows and columns. yes/no -> 1/0. figure `matrix`: 8 rows, 2 columns, "8 by 2", rows first
- terms: feature (column learned from), label (answer column). link: ML/week-01/05-supervised-learning/
- timetable: row = session; columns start 8:20, end 10:20, subject "Mathematical Foundations for Machine Learning"; words need coding as numbers: label encoding, one hot encoding. link: ML/week-03/07-feature-engineering-binning-and-encoding/
- Java: double[][] data; data[i] = case i; data[i][j] = feature j; matrix = array + calculation rules
- also holds systems of equations: furniture kits table, MF/week-01/04-systems-of-equations-and-their-solutions/ ; matrix form of any system, MF/week-01/05-matrices-and-row-operations/

## C. Course topics and use (figure `map`: seven rows, topic -> use; this week = linear systems)
1. Linear systems: equations all true together; course restarts from basics (seen in engineering degrees). "linear": MF/week-01/02-linear-equations-lines-planes-hyperplanes/ ; vector: MF/week-01/03-what-a-vector-is/ ; one / none / infinitely many solutions: post 04 above; method that finds and counts: MF/week-01/07-rank-and-how-many-solutions/
2. Vector spaces, independence, basis: figure `sales`: online + store = total, four days (12+30=42, 8+25=33, 20+14=34, 5+40=45). total column redundant. terms: linear combination (columns x numbers, added; here both 1); linearly independent (none is a combination of the others); basis (independent, and every column can be built from it). vector space = setting where columns are added and scaled. database parallel: stored computed column. PCA: many columns -> few new ones (link feature engineering post above)
3. Length, distance, angle: similarity of columns. subtract each column's mean first; columns rising and falling together -> small angle between arrows. column as arrow: vector post
4. Decompositions: matrix = product of simpler ones; 12 = 2 x 2 x 3. two kinds: eigen decomposition, singular value decomposition (SVD, among the most used in ML). names only at this stage
5. Approximation: smaller, close-enough version. grey picture = matrix, one number per pixel, 0 blank to 9 full ink. figure `lowrank`: 5 by 5 house at rank 1 (blur, 10 numbers), rank 2 (walls and door right, roof blurred, 20 numbers), full picture (rank 3, 25 numbers); values over 9 shown as 9.
   term: rank = largest number of linearly independent rows (counting it: post 07). rank 1 = one column times one row, entry (i, j) = i-th of column x j-th of row. show, in a `$$` block, column (0.75, 3, 3.75, 2.25, 2.25) times row (1, 3, 2, 3, 1), approx, after rounding and capping at 9: rows 1 2 2 2 1 / 3 9 6 9 3 / 4 9 8 9 4 / 2 7 5 7 2 / 2 7 5 7 2
   rank k = k such layers added; stores k columns + k rows. photo 1,000 x 1,000: rank 5 = 5 x (1,000 + 1,000) = 10,000 numbers vs 1,000,000; main objects of a simple photo often visible. SVD finds best layers
6. Vector calculus, optimization: loss = one number, how wrong; training = make it small; step = weights and biases move opposite to gradient, fastest fall. link: ML/week-04/03-gradient-descent/ . neural network weights are in matrices -> gradients: function by vector, matrix by vector, matrix by matrix. backpropagation = layer by layer; automatic differentiation = computer works gradients out; continuous optimization = finding a minimum: convex (one bowl, link ML/week-03/10-the-cost-function/) and nonlinear
7. PCA and SVMs: end of course, combine the rest. PCA: fewer columns, from vector spaces + decompositions. SVM: classifier, widest gap between two classes; optimization problem; primal and dual forms, Karush-Kuhn-Tucker (KKT) conditions, kernels for nonlinear. names only

## D. Why bother, when a library does it
- library call runs an algorithm; algorithm = maths; code = how it is run
- engineer who can explain the maths: trusted more in interviews and by clients; bug explainable
- example: linear regression on the sales table, all three columns as features, closed form (link ML/week-04/02-the-closed-form-solution/). needs inverse of X^T X; X = data matrix, X^T = X transpose, rows and columns swapped. inverse undoes a matrix, as 1/2 undoes 2. square matrix without inverse = singular. total = combination of the others -> X^T X singular -> library may: stop with singular matrix error / give very large weights that swing with small data changes / silently pick one of infinitely many weight sets. cause: columns linearly dependent. fix: drop total

## E. End of post
- symbols table: n (number the program reads), m, k (rank of approximation), X, X^T X
- "What to remember": short list
- "Test yourself": about six questions that need an answer produced, answers in an aside labelled **Answers.** (closed until tapped). Topics: rule vs learned; shape of a data set and its label; false claim that 21 = 2 x 10.5 makes 21 even; redundant column among metres, centimetres, width, and building a dependent column with multipliers other than 1; numbers stored for 600 x 800 photo at rank 10 (14,000 vs 480,000, about 3 percent); what gradients are for
