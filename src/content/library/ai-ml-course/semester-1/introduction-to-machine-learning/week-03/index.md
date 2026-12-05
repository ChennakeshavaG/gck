---
title: "Week 3"
description: "Getting data ready for a model: quality, cleaning, outliers, sampling, scaling and feature engineering. Then the first model: a straight line and its cost."
---

These notes continue [week 2](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/). Read the pages in order. The first seven finish the topic of data; the last two start linear regression.

By the end of the week you should be able to:

- say what makes data good, and tell noise, which is removed, from an outlier, which is checked first
- lay out the two jobs of pre-processing, data engineering and feature engineering, and choose the columns a question needs
- clean a column: one format, duplicates settled, missing values dropped or filled, and say why a mean can mislead
- find outliers in one column by hand with the quartiles and the 1.5 x IQR fences, and with the 3 sigma rule
- pick a sample that keeps the shape of the data, and rebalance training data when one class is rare
- bring columns to one scale with min-max, z-score or decimal scaling, and say which suits a model
- turn a number column into bins of equal width or equal depth, and a category column into numbers with one hot or label encoding
- write a line as a hypothesis with two parameters, and extend it to many features
- compute the cost of a line from its residuals, and explain why the best line sits at the lowest point of the cost curve

Every page has a demo:

- [Data quality, noise and outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/): a signal with more or less noise.
- [Data pre-processing: the whole picture](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/): rows collapse under a group by while the total stays.
- [Cleaning data, and missing values](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/): one salary moves the mean and leaves the median.
- [Finding outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/): drag a value and watch the fences.
- [Sampling, and imbalanced data](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/05-sampling-and-imbalanced-data/): how small a sample still shows the shapes.
- [Feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/): two columns on three scales.
- [Feature engineering: binning and encoding](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/): 2 to 8 bins, by width or by depth.
- [Linear regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/08-linear-regression-the-setup/): two sliders move a line over twelve houses.
- [The cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-the-cost-function/): each slope leaves a point on the cost curve.

**Coming in week 4:** how the lowest point of the cost curve is found, by a formula and by gradient descent.

## To check

Every page of this week is a draft until it is approved.

Where the pages differ from what was said in class, on purpose:

- **Three sigma** holds about 99.7 percent of a bell curve. Class and slide said 99.
- **Sampling.** Taking the same share from every group is proportional stratified sampling; cluster sampling takes whole groups. Class called the first one clustered sampling.
- **$x_0 = 1$** in the many-feature form. It was said and written as 0.
- **Aggregation** here means combining rows. Joining weight and height into BMI is called feature construction, where class called it aggregation too.
- **The bank table self-test** follows the week 2 page on attribute types: Service Rating is ordinal. Credit Score and Is Multiple Account Holder are left out, because class and the slide ink disagree on them.
- **The predicted tips** in the bill and tip example are recomputed; the slide's values are slightly off.
- **US birthdays near Christmas** are left out of the page on cleaning: they are real births, so they are not wrong values.
- **Filling a gap with zero** is explained the standard way on page 03, which differs from the reason given in class.
- **The house price line** on page 08 is the best line for the four houses of the slide, worked out here: intercept -42.8, slope 0.23.

Added beyond the class, to confirm you want them:

- the median beside the mean, and the name forward fill (page 03)
- that quartile rules differ a little between tools, and that the 3 sigma rule misses the 22 that the IQR rule catches (page 04)
- sampling noise against sampling bias, and SMOTE as one way to make synthetic rows (page 05)
- from a slide that was skipped: fit the scaler on training data only, and do not scale the target (page 06)
- that label codes give categories a false order, and what an outlier does to each kind of bin (page 07)
- why squares and not absolute values, and that residuals round a mean always add to zero (page 09)

Small choices that are yours:

- Page 02 leaves the EligibilityScore column out of the case study: one slide ticks it, another strikes it, and it was never explained. It also shortens the column WILPBatch to Batch.
- Page 07 reads "completed the semester" as "passed", and its marks to GPA rule is made up for the example.
- Page 01 could add Is Priority Customer to its self-test as an example of an asymmetric column.

Not written up: the ML workflow slides (module 2, slides 57 to 66), which were set for self-study. The second evaluation covers everything up to the eighth session.
