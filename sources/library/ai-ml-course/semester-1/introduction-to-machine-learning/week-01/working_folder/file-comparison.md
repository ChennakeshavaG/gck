# File comparison: Machine Learning, week 1

Checked 2026-12-23. The deck was read as its typed copy (`slides.md`), not page by page again.

## Files read

- `slides.pdf`, 61 pages. What machine learning is, where it is used, kinds of learning. The same file as before.
- `lab/CS_1_ML_Lab_Basic.ipynb`. One classifier from start to end on the zoo data, in five steps: understand the data, prepare it, build the model, draw it, measure it.
- `lab/zoo.csv`. 101 animals: a name, 16 features and a class from 1 to 7.

## Missing

1. **A classifier from start to end in code.** `small`. Notebook, all steps. No post shows it. Best home: `week-02/06` (judging a model and the workflow), or the first classification post with code in week 6.
   - Drop `animal_name`: it is different for almost every row, so it cannot help on a new animal.
   - `train_test_split(X, Y, stratify=Y, test_size=0.3)`: 70 rows to train, 31 to test. `stratify=Y` keeps the share of each class the same in both parts. This matters because one class has very few rows.
   - `model = DecisionTreeClassifier()`, `model.fit(X_train, Y_train)`, `pred = model.predict(X_test)`, then `accuracy_score` and `confusion_matrix`.
2. **A confusion matrix with more than two classes.** `small`. Notebook, last step. The posts show only the two-class table. Same home, and useful again for multi-class classification in week 6.
   - Rows are the true class, columns the predicted class. The diagonal holds the correct answers: 13 + 6 + 1 + 4 + 1 + 2 + 2 = 29 of 31, so accuracy is 29/31 = 93.55%.
   - The two mistakes are off the diagonal: one animal of class 3 (reptile) was called class 7 (invertebrate), and one of class 7 was called class 6 (bug).
   - Class 3 has 2 test rows and 1 is right, so its recall is 1/2, which the 93.55% hides.

No `must` item.

## Differs

No post disagrees with these files. Faults in the notebook, so that nobody copies them:

- The tree picture carries wrong class names. The names are listed in the order they appear in the data, but `export_graphviz` needs them in the order of the class numbers: 1 mammal, 2 bird, 3 reptile, 4 fish, 5 amphibian, 6 bug, 7 invertebrate.
- It counts `animal_name` among the 16 features. There are 16 without it.
- It mentions `random_state` and does not set it, so the score changes from run to run.
- `sklearn.externals.six` no longer exists. `sklearn.tree.plot_tree` draws the tree with no extra package.

## Settled questions

None. The questions on the week page are about facts from outside the course (photo labelling, the recruiting tool, the chocolate study and others) and the demo on a phone.

## Still open

All of the questions on the week page.

## Extra practice

- Swap the decision tree for another scikit-learn classifier, keep the other four steps, and compare the two scores on the same test rows (the notebook's own exercise).
- From the 7 by 7 matrix, find the precision and recall of class 3 and class 7. Class 3: precision 1/1, recall 1/2. Class 7: precision 2/3, recall 2/3.
