# Corrections

1. Strength: "When lambda >= 0 is positive" made no sense. Now: never negative, and when positive large weights cost more.
2. Ridge and lasso factors: "the penalty is simply lambda" now says the strength in front is lambda.
3. Lasso's push: zeros were put down to the push being stronger below 1. Now also says that it does not fade, which is the reason.
4. Added the lost point that ridge is often tried first.
5. scikit-learn's `Lasso`: hopping across 0 was given as the reason it does not use gradient descent. Now: it avoids the hopping because it uses coordinate descent.
6. Correlated features: "still produces exact zeros" now "can still produce".
7. Degree 15: the divide rule needs scaled features too. "At the right strength" now "at the strength shown in that run". Added that these results come from one run on one made-up data set.
8. Near-copy check: 2.44 and 0 is one data set (rebuilt: seed 0, noise 0.055 on each copy, 1 on the target). In 500 such sets lasso set a weight to 0 in 19%. The post now says about one in five.
9. Table: ridge "none 0" now "in general none 0".
10. L2 "is the plain aim" now "suits the plain aim". Plain gradient descent "works well" now "can fit it", and is "not efficient" for L1.
11. `RidgeCV`: one row at a time unless `cv` is set, `cv=5` being an example.
12. Caption of `zero`: added what the dashed bowl is.
13. Answers aside: empty line after the label.
14. Demo: added a `touchcancel` listener.
15. Two long products in the worked example made the page scroll at 320. Split into three terms each.

# Checked

- All numbers recomputed with NumPy and scikit-learn 1.9.1, including question 6 and `ElasticNet(alpha=1.5, l1_ratio=1/3)`.
- Default folds, in the official scikit-learn documentation: `LassoCV` 5, `RidgeCV` leave-one-out.
- Cost form and letters agree with post 01.

# Open

- The degree 15 results (`alpha` about 2e-7, features 7 to 11 at 0) are the session's own output, not rerun.
