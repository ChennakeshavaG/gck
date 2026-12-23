# Corrections

- Opening said a model "has no way to compensate" for faults in its table; too strong, some models cope with gaps or unneeded columns. Now: "what the model learns usually suffers."
- `stages` caption: meaning of the arrows and the tint was missing. Now: "Six boxes from raw data to the model, with the steps of each job listed beside it. The two jobs are tinted. An arrow means "becomes" or "flows to"."
- "Feature engineering depends heavily on the model": only much of it does. Now: "Much of feature engineering depends on the model that comes next. Data"
- The bell-shape case was given as one where the model matters for data engineering; reshaping a column is feature engineering. Now: "The model matters, for example, when it assumes a particular shape in the data."
- The logarithm was put "at the boundary of the two jobs", against answer 1, which calls it feature engineering. Now: "That transformation is done for the model and reshapes a whole column, so it is feature engineering."
- `case` caption: now "most of" the columns, says what struck names mean and that CGPA is not in the table. Now: "Most of the student table's columns, sorted into three boxes: not about marks, same fact twice, and kept. Struck names are dropped. CGPA is not in the table at all."
- "depends entirely on the question": the choice can also depend on the data, as the later section says. Now: "What stays depends on the question."
- HDL and LDL are often, not always, read as a ratio. Now: "called good and bad, and read together, often as a ratio."
- BMI 70 / 1.75^2 = 22.857, so "approximately 22.9", not "equals". Now: "&\approx 22.9"
- `merge` caption: the left-out store and date columns were not mentioned. Now: "into one row showing 2 items and a total of 31.98 dollars. The store and date columns are left out: both rows of 101123 share them."
- Demo: the raw view has no items and total per group. Now: "Each view shows the row count, and the grouped views also show the items and total per group."
- Question 2: the label link now goes to the post that defines the term. Now: "Which column is the [label](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/)"

# Checked and right

All numbers recomputed (BMI, ratio, CGPA, group means, demo counts and totals, answers). Figures and demo identical to the old post. No other page links to a heading here.

# Open

Figure script notes on two figures kept unchanged from the old post: at 320 `groupby` has colour names about 1 px from the numbers, and `twoways` has "8.7" (320) and "IDS mark" (320 and 375) slightly past the edge of their boxes by its measure. All readable in the pictures at 375.
