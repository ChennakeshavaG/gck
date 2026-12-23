# Checked: 09-counting-permutations-and-combinations

Corrections:

- General pattern (N items, K of one kind): said "the number of ways ... is the product divided by C(N, r)", which is a probability. Now the number of ways is the product, and the probability is that over C(N, r), with every set of r equally likely.
- "Python has all three", right after a table whose third row is n^r, which is not one of the three functions. Now "factorials, permutations and combinations".
- Committee check: "binomial coefficients", a term never explained. Now "the two combinations".
- 12!/7! and P(majority): split over two lines, they scrolled sideways at 320.
- Table of faulty chips: header "Faulty k" is now "k", the table scrolled inside itself at 320.
- Front matter: `ai` line taken out, it is added at commit.

Every count was checked by listing the outcomes in Python, the letters and positions in `tree`, `groups` and `strings` included. All five figures looked at, at 375 and 320, light and dark: no change needed.

Open: nothing in this post.
