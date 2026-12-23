# Corrections

- Was: Four kinds of feature engineering, each starting from a table and producing something different.
  Now: Four kinds of feature engineering. The accent colour marks what each one produces: two new columns mixed from all six, three columns kept, one column built from two, and one value in another form.
- Was: The usual answer is **feature extraction**
  Now: One usual answer is **feature extraction**
- Was: Three plots of land, each with length and width in metres, and the new area column.
  Now: Three plots of land, each with length and width in metres, and the new area column. Length and width can be dropped afterwards if the question needs only the area.
- Was: Consider a case study where total marks
  Now: In the same case study, total marks
- Was: for a semester are turned into a grade point average (GPA), and the GPA is turned into a pass or fail.
  Now: for a semester are turned into a grade point average (GPA), and the GPA into a pass or fail.
- Was: The rule here is GPA = marks / 50 and a pass mark of 5 or more.
  Now: The rule here, made up for the example, is GPA = marks / 50 and a pass mark of 5 or more.
- Was: Look at the strip of patients below and try to answer:
  Now: Look at the strip of patients at the top of the figure, before reading the rows under it, and try to answer:
- Was: Made-up patients on an age line, grouped into kids, teens, adults and seniors, with the share who needed ICU in each group.
  Now: Made-up patients on an age line. A square needed intensive care (ICU), a triangle did not. Grouped by age: no kids or teens, 2 of 10 adults and 5 of 7 seniors.
- Was: When the same patients are split by age bin and sex (a category), a second pattern appears:
  Now: When the patients in such studies were split by sex (a category) as well as by age bin, a second pattern appeared:
- Was: This holds when the bin edges are fixed beforehand, or at least not stretched by the outlier itself.
  Now: This holds when the bin edges are fixed beforehand, or at least not stretched by the outlier itself. Equal width bins, described next, do get stretched.
- Was: $W = 28 / 3 = 9.33$. The first
  Now: $W = 28 / 3 = 9.33$, rounded. The first
- Was: The next edge is $62.33 + 9.33 = 71.67$.
  Now: The next edge is two widths up: $53 + 2 \times 28/3 = 71.67$.
- Was: the bin number $k$ (counting from 1)
  Now: the bin number $j$ (counting from 1)
- Was: $$ / k = \left\lfloor
  Now: $$ / j = \left\lfloor
- Was: One wrong value at 150 pulls equal width bins apart; equal depth bins still split the real values.
  Now: One wrong value, 150, stretches the equal width bins until all 24 real values share the first one. Equal depth bins still split the real values.
- Was: causes the same effect as an outlier, only milder
  Now: causes the same effect as an outlier, usually milder
- Was: Equal depth bins follow the values, ensuring enough rows in each bin for the model to learn from.
  Now: Equal depth bins follow the values, so no bin is left nearly empty and each has a fair share of the rows to learn from.
- Was: A common rule of thumb: think again
  Now: A rough rule of thumb: think again
- Was: that counts rows per category can work on the category names themselves. Scikit-learn's tree implementation does want numbers, though.
  Now: that counts rows per category, such as one grown by the ID3 method, can split on the category names themselves, because it only asks which category a row has and does no arithmetic on it. Scikit-learn's trees do want numbers, though, so there the column still has to be encoded.
- Was: unless so many categories that
  Now: unless there are so many categories that
- Was: see the earlier post on multiple regression
  Now: see the later post on multiple regression
- Was: | $k$ | "k"; in the bin formula: number of the bin; in encoding: number of categories |
  Now: | $j$ | "j", the number of the bin a value falls in | / | $k$ | "k", the number of categories in a column |
- Was: Patterns by group can be counted, and outliers pull less.
  Now: Patterns by group can be counted, and an outlier pulls less, as long as it does not stretch the bin edges.
- Was: - Binarization: above
  Now: - Bin edges, and a threshold taken from the data, come from the training rows only. / - Binarization: above
- Was: with the count in each bin. /  / > **Answers.**
  Now: with the count in each bin. /  / 8. Why can a decision tree grown with ID3 use a Fuel column without encoding, while k-nearest neighbours cannot? Does this hold for scikit-learn's trees? /  / > **Answers.**
- Was: counts 8, 8, 8. /  / ## Figures
  Now: counts 8, 8, 8. / > / > 8. The tree only counts the rows in each category and asks which category a row has, so names are enough. K-nearest neighbours computes distances, which need numbers. Scikit-learn's trees accept only numbers, so there the column must be encoded. /  / ## Figures
- Other encodings: was an open aside ("For reference"), now a closed "Deeper" part. The opening now says that only hash and target encoding keep the number of columns down.

# Checked and right

- Every count, edge, width, depth, distance and answer recomputed; both kinds of code run (Binarizer, get_dummies, OneHotEncoder, LabelEncoder, OrdinalEncoder).
- Old figures and the demo are byte for byte as before; `binarize` is new. The demo uses taps only (no `touchend`), so it needs no `touchcancel`.
- No page links to a heading of this post.
- `terms.md`: rows added for binarization, dummy variable, effect, hash and target encoding.

# Left open

- At 320 wide `look.cjs` warns of tight text in the old figures `construct`, `transform` and `onehot`, and of dot proportions in `depth`. Not changed. No page or table scrolls sideways.
