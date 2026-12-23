---
title: "[Draft] Rank, and telling how many solutions a system has"
date: 2026-10-25
description: "Rank counts how many equations say something new, and two ranks compared with the number of unknowns tell whether a system has one solution, none, or infinitely many."
---

A system of linear equations has [one solution, no solution, or infinitely many](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/). With two or three unknowns you can draw the lines or planes and see which case you are in. With fifty unknowns there is nothing to draw.

Rank is a single number read from a matrix after elimination. Two ranks, compared with the number of unknowns, tell you the case. It works for any number of unknowns, with no picture at all.

Rank also matters in machine learning. The [closed form of linear regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/) needs $X^T X$ to have an inverse, where $X$ is the data matrix. That inverse does not exist when one feature column is a sum of multiples of the others. Rank is the tool that detects this.

## The example system

Here is the system we will work through:

$$
\begin{alignedat}{4}
x_1 &{}+{}& x_2 &{}+{}& x_3 &{}={}& 3 \\
x_1 &{}-{}& x_2 &{}+{}& 2x_3 &{}={}& 2 \\
 & & x_2 &{}+{}& x_3 &{}={}& 2
\end{alignedat}
$$

This is the same system solved by hand in the [systems post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/), where three planes meet at one corner: one solution. Here, instead of drawing planes, we will follow a fixed procedure on the matrix. No choices, no picture.

Each equation becomes one row, and each unknown gets one column. The [augmented matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) $[A \mid b]$ writes the system in a grid: the part before the bar is the [coefficient matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) $A$, and $b$ is the column of right-hand sides. The third equation has no $x_1$, so a 0 sits in that place.

```figure
sys
The three equations beside their augmented matrix, with columns labelled by the unknowns and by b, and the zero in row 3 outlined.
```

The augmented rows are $1, 1, 1 \mid 3$ and $1, -1, 2 \mid 2$ and $0, 1, 1 \mid 2$.

## Reducing the coefficient matrix

The goal is [echelon form](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/): a staircase of leading entries, each to the right of the one above, with zeros below each leading entry and any all-zero rows at the bottom.

Start with $A$ alone. Before looking at the figure, try it yourself: which entries in $A$ must become 0?

**Step 1.** $R_2 \to R_2 - R_1$. Row 2 becomes $0, -2, 1$ (the entry-by-entry arithmetic is $1-1$, $-1-1$, $2-1$). This clears the 1 in column 1 of row 2. Row 3 already starts with 0, so one operation is enough to clear column 1.

**Step 2.** $R_3 \to 2R_3 + R_2$. Row 3 becomes $0, 0, 3$ (the arithmetic is $0+0$, $2-2$, $2+1$). This clears column 2 of row 3. We used the multiple 2 because column 2 holds $-2$ in row 2 and 1 in row 3: $2 \cdot 1 + (-2) = 0$. The multiple was chosen to avoid fractions.

The result has rows $1, 1, 1$ then $0, -2, 1$ then $0, 0, 3$. The leading entries are 1, $-2$, and 3, stepping to the right: echelon form.

```figure
reduce
The coefficient matrix A, then two steps of row reduction with the changed row boxed at each step, ending in echelon form with leading entries 1, minus 2, and 3.
```

Here is a question to check your understanding. The operation $R_3 \to 2R_3 + R_2$ adds a multiple of one row to another, but it also scales the changed row. Why is that allowed?

> **Answers.** It is two allowed [row operations](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) done in a row. First, scale $R_3$ by 2 (2 is not zero, so [scaling is allowed](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/)). Then add $R_2$. Each can be undone (subtract $R_2$, then halve), so the system keeps the same solutions. Scaling by zero is not allowed: it wipes out the equation.

## Rank

The question behind rank is: how many of the original equations say something new? An equation that is built from the others adds no condition. Elimination turns such a row into all zeros. So counting the rows that survive tells you how many independent conditions the system actually imposes.

The **rank** of a matrix is the number of non-zero rows in an echelon form of that matrix. A [zero row](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/) has every entry equal to 0. A non-zero row has at least one entry that is not 0: for example, $0, 0, 3$ is non-zero.

This count is the same as the number of [pivot columns](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/), because each non-zero row of an echelon form has exactly one [leading entry (pivot)](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/), and each pivot stands in its own column.

Rank is written $\rho(A)$ (said "rho of A", where $\rho$ is the Greek letter rho) or $\operatorname{rk}(A)$ (said "rank of A"). This post uses $\rho$.

For the example, the echelon form has three non-zero rows and pivots in all three columns, so $\rho(A) = 3$.

```figure
rank
Two matrices in echelon form. Left, the example with rank 3: three non-zero rows and three ringed pivots. Right, a matrix whose last row is all zeros, with rank 2: two non-zero rows and two ringed pivots.
```

The right-hand matrix in the figure has rank 2. Before reducing, its rows are $1, 1, 1$ and $1, -1, 2$ and $2, 0, 3$. No row is all zeros, yet the rank is only 2. That is why you must count after reducing, never before. (This is the coefficient matrix of the last two systems later in the post.)

A matrix can reach different echelon forms depending on which row operations you choose, but all of them have the same number of non-zero rows. Rank belongs to the matrix, not to any particular reduction.

Rank is never larger than the number of rows and never larger than the number of columns, because each pivot takes its own row and its own column.

## The procedure for telling the case

For the system $AX = b$, let $X$ be the [column of unknowns](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) and $n$ the number of unknowns, which equals the number of columns of $A$ (not of $[A \mid b]$).

1. Form the [augmented matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) $[A \mid b]$.
2. Reduce it to echelon form with [row operations](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/).
3. Find $\rho(A)$: the number of non-zero rows in the part before the bar. Find $\rho(A \mid b)$: the number of non-zero rows in the whole augmented matrix.

Then compare:

- $\rho(A) \neq \rho(A \mid b)$: **no solution**.
- $\rho(A) = \rho(A \mid b) = n$: **exactly one solution**.
- $\rho(A) = \rho(A \mid b) < n$: **infinitely many solutions**.

A system with at least one solution (one or infinitely many) is called **consistent**. A system with no solution is **inconsistent**. Equal ranks mean consistent; different ranks mean inconsistent.

```figure
proc
Decision diagram: first, are the two ranks equal? If they differ, no solution (parallel lines). If equal, is the rank equal to n? If yes, one solution (crossing lines). If less than n, infinitely many (one line drawn on top of the other).
```

One reduction gives both ranks. Row operations act on whole rows, so the part before the bar is reduced exactly as it would be on its own. The echelon form of $[A \mid b]$ contains an echelon form of $A$.

Why does the third case say $< n$ rather than $\neq n$? Because $\rho(A)$ is never larger than $n$, the number of columns of $A$. If the rank is not equal to $n$, it must be smaller.

## Why the procedure works

The two ranks differ exactly when an echelon form of $[A \mid b]$ has a row that is all zeros before the bar but has a non-zero entry after it. With three unknowns, such a row reads:

$$
0x_1 + 0x_2 + 0x_3 = c,
\quad c \neq 0
$$

That says $0 = c$, which is false for every choice of the unknowns. No solution can exist.

What about a row that is zero on both sides? It reads $0 = 0$, which is always true. It adds no condition and can be dropped.

When the ranks are equal, every remaining row has a pivot before the bar. Each row pins down its [pivot](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/) unknown once the unknowns to its right are known. An unknown whose column has no pivot is [free](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/) and can take any value. The number of free unknowns is $n - \rho(A)$, when the system is consistent.

If none are free, every unknown is fixed: exactly one solution. If one or more are free, each choice of the free unknowns gives a different solution, so there are infinitely many.

### The three cases on two lines

The [systems post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/) showed pairs of lines for each case. Here are the same three pairs, now with $n = 2$ and one row operation each.

**Crossing lines.** $x - 2y = 4$ and $x + 2y = 2$. Apply $R_2 \to R_2 - R_1$: row 2 becomes $0, 4 \mid -2$. Both ranks are 2, equal to $n$. One solution: $(3, -\tfrac12)$.

**Parallel lines.** $x + 2y = 4$ and $x + 2y = 6$. Apply $R_2 \to R_2 - R_1$: row 2 becomes $0, 0 \mid 2$. Ranks are 1 and 2. The row reads $0 = 2$: the expression $x + 2y$ would have to be 4 and 6 at the same time. Same left side, different right sides. A solution would be a point on both lines, but parallel lines that are separate share no point.

**One line drawn twice.** $x + 2y = 4$ and $2x + 4y = 8$. Apply $R_2 \to R_2 - 2R_1$: row 2 becomes $0, 0 \mid 0$. Both ranks are 1, one less than 2 unknowns, so one free unknown. Choose $y$ freely, then $x = 4 - 2y$.

```figure
why2d
Three pairs of lines, each with its reduced augmented matrix and both ranks underneath. Left, crossing at one point: ranks 2 and 2. Middle, parallel with no intersection: ranks 1 and 2. Right, one line drawn twice: ranks 1 and 1.
```

With [fifty unknowns](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/), the same procedure applies. Reduce, count the two ranks, compare with 50.

## The procedure on the example

Now apply the same two operations to the whole augmented matrix $[A \mid b]$, so that the right-hand side column changes along with the rest.

**Step 1.** $R_2 \to R_2 - R_1$. The right-hand side entry becomes $2 - 3 = -1$. The full new row 2 is $0, -2, 1 \mid -1$.

**Step 2.** $R_3 \to 2R_3 + R_2$. The right-hand side entry becomes $2 \cdot 2 + (-1) = 3$. The full new row 3 is $0, 0, 3 \mid 3$.

```figure
aug
The augmented matrix through both reduction steps, with the changed row boxed at each step and the right-hand side arithmetic shown beside it.
```

Count the non-zero rows: three before the bar, three in the whole matrix. There are three unknowns.

$$
\rho(A) = \rho(A \mid b) = 3 = n
$$

The ranks are equal and equal to $n$, so the system is consistent with exactly one solution.

## Finding the solution by back substitution

[Back substitution](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/) works from the bottom row up. Each row gives one new unknown from those already found. The reduced system, read back as equations:

$$
\begin{alignedat}{4}
x_1 &{}+{}& x_2 &{}+{}& x_3 &{}={}& 3 \\
 & & -2x_2 &{}+{}& x_3 &{}={}& -1 \\
 & & & & 3x_3 &{}={}& 3
\end{alignedat}
$$

Try it yourself before looking at the figure: what is $x_3$ from the last row?

```figure
back
Back substitution, one unknown per step from the bottom row up. The fourth step is a check in the original equations.
```

The last row gives $3x_3 = 3$, so $x_3 = 1$. Substituting into row 2: $-2x_2 + 1 = -1$, so $x_2 = 1$. Substituting into row 1: $x_1 + 1 + 1 = 3$, so $x_1 = 1$. Check in the original equations: $1 + 1 + 1 = 3$, $1 - 1 + 2 = 2$, $1 + 1 = 2$. All three hold.

A slip to watch for: if you accidentally write 0 instead of 3 as the last right-hand entry, back substitution gives $(\tfrac52, \tfrac12, 0)$. That answer fails the third original equation: $x_2 + x_3 = \tfrac12$, not 2. The ranks are unchanged by the slip (still 3 and 3), so only a check in the original equations catches it. The point $(\tfrac52, \tfrac12, 0)$ does solve the first two equations, and it comes back later in this post.

## Writing the solution set

The answer is written as a set: the collection of all vectors that solve the system. Write $\bar{x}$ for the column of unknowns (the same as $X$).

$$
\left\{\, \bar{x} \in \mathbb{R}^3
\;\middle|\;
\bar{x} = \begin{bmatrix}
1 \\ 1 \\ 1
\end{bmatrix} \right\}
$$

Read that aloud: "the set of all x-bar in R three such that x-bar is the column 1, 1, 1."

The braces hold the members of the set. The symbol $\in$ means "is a member of." The vertical bar $\mid$ means "such that" (here it is part of set notation, not the bar of an augmented matrix). After the bar comes the condition a member must meet.

[$\mathbb{R}^3$](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/) is the collection of all columns of three real numbers. Three, because $\bar{x}$ has three entries. With $n$ unknowns, $\bar{x}$ lives in [$\mathbb{R}^n$](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/).

In a line of text, the solution is $(1, 1, 1)^T$, where $T$ is the [transpose](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) that turns the row into a column.

This set has one member. When there are infinitely many solutions, the condition after the bar describes all of them. When there is no solution, the set is empty.

## The other two cases

Keep the first two equations and change only the third. One system uses $2x_1 + 3x_3 = 1$, the other uses $2x_1 + 3x_3 = 5$. The two systems differ in a single number.

The [systems post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/) drew these geometrically: the first gives three planes meeting in pairs along three parallel lines (no common point), and the second gives three planes through one line (a whole line of solutions).

Before looking at the figure, try to predict: at which step does the difference between 1 and 5 start to matter?

The starting rows are $1, 1, 1 \mid 3$ and $1, -1, 2 \mid 2$ and $2, 0, 3 \mid 1$ (or $5$).

**Step 1.** $R_2 \to R_2 - R_1$. Row 2 becomes $0, -2, 1 \mid -1$ in both systems. The first two equations are the same, so this step is identical.

**Step 2.** $R_3 \to R_3 - 2R_1$. This clears the 2 in column 1 of row 3. The left side of row 3 becomes $0, -2, 1$ in both. The right side: $1 - 6 = -5$ in the first system, $5 - 6 = -1$ in the second.

**Step 3.** $R_3 \to R_3 - R_2$. This clears the $-2$ in column 2 of row 3. The left side becomes $0, 0, 0$ in both. The right side: $-5 + 1 = -4$ in the first, $-1 + 1 = 0$ in the second.

```figure
cases
Both systems reduced side by side through three row operations. The changed row is boxed at each step and the differing right-hand entry is ringed.
```

**With 1:** the last row reads $0 = -4$. That is false. $\rho(A) = 2$ and $\rho(A \mid b) = 3$. The ranks differ, so the system is inconsistent: no solution.

**With 5:** the last row reads $0 = 0$. Both ranks are 2, less than the 3 unknowns. The system is consistent with infinitely many solutions. The number of [free unknowns](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/) is $3 - 2 = 1$. Column 3 has no pivot, so $x_3$ is free; $x_1$ and $x_2$ are basic (pivot) unknowns.

The difference starts to matter at the step that clears the left side of row 3. There, the left side of the third equation turns out to be built from the first two (it is their sum), and the number after the bar says whether the right side agrees. The first two equations add up to $2x_1 + 3x_3 = 5$, so only the system with 5 is consistent.

### Finishing the second system

Try it yourself: $x_3$ is free. Row 2 gives $-2x_2 + x_3 = -1$. Row 1 gives $x_1 + x_2 + x_3 = 3$. Write $x_2$ in terms of $x_3$, then $x_1$.

> **Answers.** From row 2: $-2x_2 = -1 - x_3$, so $x_2 = \tfrac12 + \tfrac12 x_3$. Then:
>
> $$
> \begin{aligned}
> x_1 &= 3 - x_2 - x_3 \\
> &= 3 - \tfrac12 - \tfrac12 x_3 - x_3 \\
> &= \tfrac52 - \tfrac32 x_3
> \end{aligned}
> $$

The result:

$$
\begin{aligned}
x_1 &= \tfrac52 - \tfrac32 x_3 \\
x_2 &= \tfrac12 + \tfrac12 x_3
\end{aligned}
$$

Each value of $x_3$ gives one solution; the other two unknowns follow. "Infinitely many" does not mean any three numbers work: every solution satisfies $2x_1 + 3x_3 = 5$. Here are three of the solutions:

| $x_3$ | $x_1$ | $x_2$ |
| --- | --- | --- |
| 0 | 5/2 | 1/2 |
| 1 | 1 | 1 |
| 2 | −1/2 | 3/2 |

Check the last: $2 \cdot (-\tfrac12) + 3 \cdot 2 = 5$.

The first row of the table is $(\tfrac52, \tfrac12, 0)$, the same point that appeared from the arithmetic slip earlier. It solves the first two equations, so it also solves their sum, which is the third equation of this system.

The second row is $(1, 1, 1)$, the answer of the first example. It is a solution here too.

All these solutions lie on one line: a [particular point plus any multiple of a direction](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/08-particular-and-general-solutions/), where the planes of the first two equations meet.

## The procedure as code

The whole procedure can be written as a loop over the columns to place pivots, then two counts.

```js
// Reduce an augmented matrix to echelon form, then read the case.
// M is an array of rows; the last entry of each row is the right-hand side.
function howManySolutions(M) {
  const rows = M.map(r => r.slice());          // work on a copy
  const width = rows[0].length;                // columns, with the right-hand side
  const n = width - 1;                         // number of unknowns
  let r = 0;                                   // the row that gets the next pivot
  for (let c = 0; c < width && r < rows.length; c++) {
    // find a row at or below r with a non-zero entry in column c
    const p = rows.findIndex((row, i) => i >= r && Math.abs(row[c]) > 1e-12);
    if (p === -1) continue;                    // no pivot in column c
    [rows[r], rows[p]] = [rows[p], rows[r]];   // swap it up (row swap)
    for (let i = r + 1; i < rows.length; i++) {
      // clear below the pivot: R_i -> R_i - (multiple) R_r
      const m = rows[i][c] / rows[r][c];
      rows[i] = rows[i].map((v, j) => v - m * rows[r][j]);
    }
    r++;
  }
  // count non-zero rows: before the bar for rho(A), the whole row for rho(A|b)
  // entries smaller than 1e-12 count as zero; scale the rows first if the data is very small
  const nonZero = row => row.some(v => Math.abs(v) > 1e-12);
  const rankA = rows.filter(row => nonZero(row.slice(0, n))).length;
  const rankAb = rows.filter(nonZero).length;
  if (rankA !== rankAb) return 'no solution';
  return rankA === n ? 'one solution' : 'infinitely many';
}

howManySolutions([[1, 1, 1, 3], [1, -1, 2, 2], [0, 1, 1, 2]]); // 'one solution'
howManySolutions([[1, 1, 1, 3], [1, -1, 2, 2], [2, 0, 3, 1]]); // 'no solution'
howManySolutions([[1, 1, 1, 3], [1, -1, 2, 2], [2, 0, 3, 5]]); // 'infinitely many'
```

The code subtracts a fraction of the pivot row to clear the entries below each pivot. By hand, we scaled row 3 by 2 to avoid fractions. Both are valid row operations; they produce different echelon forms, but the same ranks.

The cut-off $10^{-12}$ is there because decimal arithmetic leaves tiny leftovers where exact zero is meant. If the data values are very small to begin with, the rows need scaling first, or real entries could be mistaken for zero.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $A$, $b$ | "A", "b": coefficient matrix, column of right-hand sides |
| $[A \mid b]$ | "A augmented with b": $A$ with $b$ as an extra last column |
| $\rho(A)$, $\operatorname{rk}(A)$ | "rho of A", "rank of A": non-zero rows in an echelon form of $A$ |
| $\rho(A \mid b)$ | "rho of A augmented with b": rank of the whole augmented matrix |
| $n$ | "n": number of unknowns, columns of $A$ |
| $\bar{x}$ | "x-bar": column of unknowns, same as $X$ |
| $\in$ | "is in": is a member of |
| $\{\ \mid\ \}$ | "the set of all ... such that": everything that meets the condition after the bar |
| $\mathbb{R}^3$ | "R three": all columns of three real numbers |

## What to remember

- Rank = non-zero rows in an echelon form = number of pivot columns. Count after reducing, never before.
- Procedure: form $[A \mid b]$, reduce to echelon form, find $\rho(A)$ and $\rho(A \mid b)$, compare.
- Different ranks: no solution. Some row reads $0 = c$ with $c \neq 0$.
- Equal ranks, equal to $n$: exactly one solution, found by back substitution from the bottom row up.
- Equal ranks, less than $n$: infinitely many solutions, with $n - \rho(A)$ free unknowns.
- A zero row with 0 after the bar is not "no solution." It means one equation was made from the others.
- Check the answer in the original equations: a slip on the right-hand side can leave the ranks unchanged and still change the answer.

## Test yourself

**1.** Three unknowns. The augmented matrix is already in echelon form:

$$
\left[\begin{array}{ccc|c}
1 & 2 & -1 & 4 \\
0 & 1 & 3 & 2 \\
0 & 0 & 0 & 5
\end{array}\right]
$$

Which case is this? What are $\rho(A)$ and $\rho(A \mid b)$?

**2.** What is the rank of the matrix with rows $1, 2, 3$ and $2, 4, 6$ and $1, 0, 1$?

**3.** Find the error: "Elimination on my system left a row of zeros, $(0, 0, 0 \mid 0)$, so the system has no solution."

**4.** Find the error: "The coefficient matrix of this system has three rows and none of them is zero, so its rank is 3." The system is $x_1 + x_2 + x_3 = 3$, $x_1 - x_2 + 2x_3 = 2$, $2x_1 + 3x_3 = 1$.

**5.** Write three equations in three unknowns with $\rho(A) = \rho(A \mid b) = 1$. How many free unknowns are there, and what do the solutions form?

**6.** The pair $x + y = 3$, $2x + 2y = 6$ (from the [systems post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/)): write the augmented matrix, reduce, find both ranks, and state the case. Then sketch the decision diagram from memory, with a pair of lines for each outcome.

> **Answers.**
>
> **1.** No solution. The last row reads $0 = 5$, which is false. $\rho(A) = 2$ (two non-zero rows before the bar), $\rho(A \mid b) = 3$ (three non-zero rows in the whole matrix).
>
> **2.** Rank 2. Apply $R_2 \to R_2 - 2R_1$: row 2 becomes $0, 0, 0$. Apply $R_3 \to R_3 - R_1$: row 3 becomes $0, -2, -2$. Swap rows 2 and 3 to get echelon form: two non-zero rows.
>
> **3.** The row $(0, 0, 0 \mid 0)$ reads $0 = 0$, which is always true. It means one equation was made from the others. The case depends on the ranks: if they are equal and less than the number of unknowns, there are infinitely many solutions. Only $(0, 0, 0 \mid c)$ with $c \neq 0$ means no solution.
>
> **4.** You must count after reducing, not before. Apply $R_2 \to R_2 - R_1$, then $R_3 \to R_3 - 2R_1$, then $R_3 \to R_3 - R_2$: row 3 of $A$ becomes all zeros. So $\rho(A) = 2$. The augmented last row has a non-zero right-hand side, giving $\rho(A \mid b) = 3$. The system has no solution.
>
> **5.** One way: $x_1 + x_2 + x_3 = 1$, $2x_1 + 2x_2 + 2x_3 = 2$, $3x_1 + 3x_2 + 3x_3 = 3$. Rows 2 and 3 reduce to zeros on both sides. Free unknowns: $3 - 1 = 2$. The solutions form a plane, $x_1 + x_2 + x_3 = 1$.
>
> **6.** Augmented matrix: rows $1, 1 \mid 3$ and $2, 2 \mid 6$. Apply $R_2 \to R_2 - 2R_1$: row 2 becomes $0, 0 \mid 0$. Both ranks are 1, less than 2 unknowns: infinitely many solutions, one line drawn twice. Decision diagram: if the ranks differ, no solution (parallel lines); if the ranks are equal and equal to $n$, one solution (crossing lines); if the ranks are equal and less than $n$, infinitely many (one line on top of the other).

## Figures

```html figure=sys
<svg viewBox="0 0 300 114" role="img" aria-label="The system x1 plus x2 plus x3 equals 3, x1 minus x2 plus 2 x3 equals 2, x2 plus x3 equals 2, beside its augmented matrix with rows 1 1 1 bar 3, 1 minus 1 2 bar 2, 0 1 1 bar 2. The columns are x1, x2, x3 and b. The first three columns are A, the last is b. The 0 at the start of row 3 is outlined: the third equation has no x1.">
  <style>.sys-zero { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="sys-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="8" y="20">equations</text>
  <text class="fig-text" x="32" y="44" text-anchor="end">x<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="42" y="44" text-anchor="middle">+</text>
  <text class="fig-text" x="70" y="44" text-anchor="end">x<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="80" y="44" text-anchor="middle">+</text>
  <text class="fig-text" x="110" y="44" text-anchor="end">x<tspan dy="3">3</tspan></text>
  <text class="fig-text" x="120" y="44" text-anchor="middle">=</text>
  <text class="fig-text" x="128" y="44">3</text>
  <text class="fig-text" x="32" y="60" text-anchor="end">x<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="42" y="60" text-anchor="middle">−</text>
  <text class="fig-text" x="70" y="60" text-anchor="end">x<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="80" y="60" text-anchor="middle">+</text>
  <text class="fig-text" x="110" y="60" text-anchor="end">2x<tspan dy="3">3</tspan></text>
  <text class="fig-text" x="120" y="60" text-anchor="middle">=</text>
  <text class="fig-text" x="128" y="60">2</text>
  <text class="fig-text" x="70" y="76" text-anchor="end">x<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="80" y="76" text-anchor="middle">+</text>
  <text class="fig-text" x="110" y="76" text-anchor="end">x<tspan dy="3">3</tspan></text>
  <text class="fig-text" x="120" y="76" text-anchor="middle">=</text>
  <text class="fig-text" x="128" y="76">2</text>
  <path class="fig-line" d="M144 56 H166" marker-end="url(#sys-arrow)"/>
  <text class="fig-note" x="192" y="20" text-anchor="middle">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="218" y="20" text-anchor="middle">x<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="244" y="20" text-anchor="middle">x<tspan dy="3">3</tspan></text>
  <text class="fig-note" x="270" y="20" text-anchor="middle">b</text>
  <rect class="sys-zero" x="183" y="61" width="18" height="18" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M184 29 H180 V81 H184 M278 29 H282 V81 H278"/>
  <path class="fig-line" d="M257 31 V79"/>
  <text class="fig-text" x="192" y="44" text-anchor="middle">1</text>
  <text class="fig-text" x="218" y="44" text-anchor="middle">1</text>
  <text class="fig-text" x="244" y="44" text-anchor="middle">1</text>
  <text class="fig-text" x="270" y="44" text-anchor="middle">3</text>
  <text class="fig-text" x="192" y="60" text-anchor="middle">1</text>
  <text class="fig-text" x="218" y="60" text-anchor="middle">−1</text>
  <text class="fig-text" x="244" y="60" text-anchor="middle">2</text>
  <text class="fig-text" x="270" y="60" text-anchor="middle">2</text>
  <text class="fig-text" x="192" y="76" text-anchor="middle">0</text>
  <text class="fig-text" x="218" y="76" text-anchor="middle">1</text>
  <text class="fig-text" x="244" y="76" text-anchor="middle">1</text>
  <text class="fig-text" x="270" y="76" text-anchor="middle">2</text>
  <path class="fig-line" d="M180 92 H256 M262 92 H278"/>
  <text class="fig-text" x="218" y="106" text-anchor="middle">A</text>
  <text class="fig-text" x="270" y="106" text-anchor="middle">b</text>
</svg>
```

```html figure=reduce
<svg viewBox="0 0 300 282" role="img" aria-label="Three panels. Start: A with rows 1 1 1, 1 minus 1 2, 0 1 1. Step 1, new R2 equals R2 minus R1: row 2 becomes 0 minus 2 1. Step 2, new R3 equals 2 R3 plus R2: row 3 becomes 0 0 3. The result is in echelon form with leading entries 1, minus 2 and 3.">
  <style>.reduce-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="16">the coefficient matrix A</text>
  <path class="fig-line" d="M36 26 H32 V78 H36 M104 26 H108 V78 H104"/>
  <text class="fig-text" x="44" y="41" text-anchor="middle">1</text>
  <text class="fig-text" x="70" y="41" text-anchor="middle">1</text>
  <text class="fig-text" x="96" y="41" text-anchor="middle">1</text>
  <text class="fig-text" x="44" y="57" text-anchor="middle">1</text>
  <text class="fig-text" x="70" y="57" text-anchor="middle">−1</text>
  <text class="fig-text" x="96" y="57" text-anchor="middle">2</text>
  <text class="fig-text" x="44" y="73" text-anchor="middle">0</text>
  <text class="fig-text" x="70" y="73" text-anchor="middle">1</text>
  <text class="fig-text" x="96" y="73" text-anchor="middle">1</text>
  <path class="fig-line" d="M8 86 H292"/>
  <text class="fig-note" x="8" y="104">1  new R<tspan dy="3">2</tspan><tspan dy="-3"> = </tspan>R<tspan dy="3">2</tspan><tspan dy="-3"> − </tspan>R<tspan dy="3">1</tspan><tspan dy="-3">: clears column 1</tspan></text>
  <rect class="reduce-box" x="26" y="133" width="88" height="16" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M36 114 H32 V166 H36 M104 114 H108 V166 H104"/>
  <text class="fig-note" x="44" y="129" text-anchor="middle">1</text>
  <text class="fig-note" x="70" y="129" text-anchor="middle">1</text>
  <text class="fig-note" x="96" y="129" text-anchor="middle">1</text>
  <text class="fig-text" x="44" y="145" text-anchor="middle">0</text>
  <text class="fig-text" x="70" y="145" text-anchor="middle">−2</text>
  <text class="fig-text" x="96" y="145" text-anchor="middle">1</text>
  <text class="fig-note" x="44" y="161" text-anchor="middle">0</text>
  <text class="fig-note" x="70" y="161" text-anchor="middle">1</text>
  <text class="fig-note" x="96" y="161" text-anchor="middle">1</text>
  <text class="fig-note" x="122" y="145">1−1, −1−1, 2−1</text>
  <path class="fig-line" d="M8 174 H292"/>
  <text class="fig-note" x="8" y="192">2  new R<tspan dy="3">3</tspan><tspan dy="-3"> = 2</tspan>R<tspan dy="3">3</tspan><tspan dy="-3"> + </tspan>R<tspan dy="3">2</tspan><tspan dy="-3">: clears column 2</tspan></text>
  <rect class="reduce-box" x="26" y="237" width="88" height="16" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M36 202 H32 V254 H36 M104 202 H108 V254 H104"/>
  <text class="fig-note" x="44" y="217" text-anchor="middle">1</text>
  <text class="fig-note" x="70" y="217" text-anchor="middle">1</text>
  <text class="fig-note" x="96" y="217" text-anchor="middle">1</text>
  <text class="fig-note" x="44" y="233" text-anchor="middle">0</text>
  <text class="fig-note" x="70" y="233" text-anchor="middle">−2</text>
  <text class="fig-note" x="96" y="233" text-anchor="middle">1</text>
  <text class="fig-text" x="44" y="249" text-anchor="middle">0</text>
  <text class="fig-text" x="70" y="249" text-anchor="middle">0</text>
  <text class="fig-text" x="96" y="249" text-anchor="middle">3</text>
  <text class="fig-note" x="122" y="249">0+0, 2−2, 2+1</text>
  <text class="fig-text" x="8" y="276">echelon form: leading 1, −2, 3</text>
</svg>
```

```html figure=aug
<svg viewBox="0 0 300 282" role="img" aria-label="Three panels. Start: the augmented matrix with rows 1 1 1 bar 3, 1 minus 1 2 bar 2, 0 1 1 bar 2. Step 1, new R2 equals R2 minus R1: row 2 becomes 0 minus 2 1 bar minus 1, since 2 minus 3 is minus 1. Step 2, new R3 equals 2 R3 plus R2: row 3 becomes 0 0 3 bar 3, since 2 times 2 plus minus 1 is 3. Both ranks are 3.">
  <style>.aug-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="16">the augmented matrix [A | b]</text>
  <path class="fig-line" d="M28 26 H24 V78 H28 M122 26 H126 V78 H122"/>
  <path class="fig-line" d="M101 28 V76"/>
  <text class="fig-text" x="36" y="41" text-anchor="middle">1</text>
  <text class="fig-text" x="62" y="41" text-anchor="middle">1</text>
  <text class="fig-text" x="88" y="41" text-anchor="middle">1</text>
  <text class="fig-text" x="114" y="41" text-anchor="middle">3</text>
  <text class="fig-text" x="36" y="57" text-anchor="middle">1</text>
  <text class="fig-text" x="62" y="57" text-anchor="middle">−1</text>
  <text class="fig-text" x="88" y="57" text-anchor="middle">2</text>
  <text class="fig-text" x="114" y="57" text-anchor="middle">2</text>
  <text class="fig-text" x="36" y="73" text-anchor="middle">0</text>
  <text class="fig-text" x="62" y="73" text-anchor="middle">1</text>
  <text class="fig-text" x="88" y="73" text-anchor="middle">1</text>
  <text class="fig-text" x="114" y="73" text-anchor="middle">2</text>
  <path class="fig-line" d="M8 86 H292"/>
  <text class="fig-note" x="8" y="104">1  new R<tspan dy="3">2</tspan><tspan dy="-3"> = </tspan>R<tspan dy="3">2</tspan><tspan dy="-3"> − </tspan>R<tspan dy="3">1</tspan></text>
  <rect class="aug-box" x="18" y="133" width="114" height="16" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M28 114 H24 V166 H28 M122 114 H126 V166 H122"/>
  <path class="fig-line" d="M101 116 V164"/>
  <text class="fig-note" x="36" y="129" text-anchor="middle">1</text>
  <text class="fig-note" x="62" y="129" text-anchor="middle">1</text>
  <text class="fig-note" x="88" y="129" text-anchor="middle">1</text>
  <text class="fig-note" x="114" y="129" text-anchor="middle">3</text>
  <text class="fig-text" x="36" y="145" text-anchor="middle">0</text>
  <text class="fig-text" x="62" y="145" text-anchor="middle">−2</text>
  <text class="fig-text" x="88" y="145" text-anchor="middle">1</text>
  <text class="fig-text" x="114" y="145" text-anchor="middle">−1</text>
  <text class="fig-note" x="36" y="161" text-anchor="middle">0</text>
  <text class="fig-note" x="62" y="161" text-anchor="middle">1</text>
  <text class="fig-note" x="88" y="161" text-anchor="middle">1</text>
  <text class="fig-note" x="114" y="161" text-anchor="middle">2</text>
  <text class="fig-note" x="140" y="145">b: 2 − 3 = −1</text>
  <path class="fig-line" d="M8 174 H292"/>
  <text class="fig-note" x="8" y="192">2  new R<tspan dy="3">3</tspan><tspan dy="-3"> = 2</tspan>R<tspan dy="3">3</tspan><tspan dy="-3"> + </tspan>R<tspan dy="3">2</tspan></text>
  <rect class="aug-box" x="18" y="237" width="114" height="16" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M28 202 H24 V254 H28 M122 202 H126 V254 H122"/>
  <path class="fig-line" d="M101 204 V252"/>
  <text class="fig-note" x="36" y="217" text-anchor="middle">1</text>
  <text class="fig-note" x="62" y="217" text-anchor="middle">1</text>
  <text class="fig-note" x="88" y="217" text-anchor="middle">1</text>
  <text class="fig-note" x="114" y="217" text-anchor="middle">3</text>
  <text class="fig-note" x="36" y="233" text-anchor="middle">0</text>
  <text class="fig-note" x="62" y="233" text-anchor="middle">−2</text>
  <text class="fig-note" x="88" y="233" text-anchor="middle">1</text>
  <text class="fig-note" x="114" y="233" text-anchor="middle">−1</text>
  <text class="fig-text" x="36" y="249" text-anchor="middle">0</text>
  <text class="fig-text" x="62" y="249" text-anchor="middle">0</text>
  <text class="fig-text" x="88" y="249" text-anchor="middle">3</text>
  <text class="fig-text" x="114" y="249" text-anchor="middle">3</text>
  <text class="fig-note" x="140" y="249">b: 2·2 + (−1) = 3</text>
  <text class="fig-text" x="8" y="276">rank A = 3,  rank A|b = 3</text>
</svg>
```

```html figure=rank
<svg viewBox="0 0 300 140" role="img" aria-label="Two matrices in echelon form. Left: rows 1 1 1, 0 minus 2 1, 0 0 3, with the pivots 1, minus 2 and 3 ringed: 3 non-zero rows, 3 pivots, rank 3. Right: rows 1 1 1, 0 minus 2 1, 0 0 0, with the zero row outlined by a dashed box and the pivots 1 and minus 2 ringed: 2 non-zero rows, 2 pivots, rank 2.">
  <style>.rank-piv { fill: none; stroke: var(--accent); stroke-width: 1.5; } .rank-zero { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; }</style>
  <text class="fig-note" x="66" y="16" text-anchor="middle">example</text>
  <text class="fig-note" x="222" y="16" text-anchor="middle">with a zero row</text>
  <rect class="rank-zero" x="186" y="61" width="72" height="16" rx="4" pointer-events="none"/>
  <circle class="rank-piv" cx="40" cy="37" r="8"/>
  <circle class="rank-piv" cx="66" cy="53" r="8"/>
  <circle class="rank-piv" cx="92" cy="69" r="8"/>
  <circle class="rank-piv" cx="196" cy="37" r="8"/>
  <circle class="rank-piv" cx="222" cy="53" r="8"/>
  <path class="fig-line" d="M32 26 H28 V78 H32 M100 26 H104 V78 H100"/>
  <text class="fig-text" x="40" y="41" text-anchor="middle">1</text>
  <text class="fig-text" x="66" y="41" text-anchor="middle">1</text>
  <text class="fig-text" x="92" y="41" text-anchor="middle">1</text>
  <text class="fig-text" x="40" y="57" text-anchor="middle">0</text>
  <text class="fig-text" x="66" y="57" text-anchor="middle">−2</text>
  <text class="fig-text" x="92" y="57" text-anchor="middle">1</text>
  <text class="fig-text" x="40" y="73" text-anchor="middle">0</text>
  <text class="fig-text" x="66" y="73" text-anchor="middle">0</text>
  <text class="fig-text" x="92" y="73" text-anchor="middle">3</text>
  <path class="fig-line" d="M188 26 H184 V78 H188 M256 26 H260 V78 H256"/>
  <text class="fig-text" x="196" y="41" text-anchor="middle">1</text>
  <text class="fig-text" x="222" y="41" text-anchor="middle">1</text>
  <text class="fig-text" x="248" y="41" text-anchor="middle">1</text>
  <text class="fig-text" x="196" y="57" text-anchor="middle">0</text>
  <text class="fig-text" x="222" y="57" text-anchor="middle">−2</text>
  <text class="fig-text" x="248" y="57" text-anchor="middle">1</text>
  <text class="fig-note" x="196" y="73" text-anchor="middle">0</text>
  <text class="fig-note" x="222" y="73" text-anchor="middle">0</text>
  <text class="fig-note" x="248" y="73" text-anchor="middle">0</text>
  <text class="fig-note" x="66" y="98" text-anchor="middle">3 non-zero rows</text>
  <text class="fig-note" x="66" y="114" text-anchor="middle">3 pivots</text>
  <text class="fig-text" x="66" y="132" text-anchor="middle">rank 3</text>
  <text class="fig-note" x="222" y="98" text-anchor="middle">2 non-zero rows</text>
  <text class="fig-note" x="222" y="114" text-anchor="middle">2 pivots</text>
  <text class="fig-text" x="222" y="132" text-anchor="middle">rank 2</text>
</svg>
```

```html figure=proc
<svg viewBox="0 0 300 226" role="img" aria-label="A decision diagram. First question: is rank A equal to rank of A augmented with b? If they differ, no solution, drawn as two parallel lines. If equal, second question: is rank A equal to n, the number of unknowns? If equal to n, one solution, drawn as two lines crossing at a ringed point. If less than n, infinitely many, drawn as two lines on top of each other.">
  <style>.proc-out { fill: var(--surface); stroke: var(--accent); } .proc-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .proc-b { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; } .proc-pt { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="proc-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" x="70" y="8" width="160" height="26" rx="4"/>
  <text class="fig-text" x="150" y="25" text-anchor="middle">rank A = rank A|b ?</text>
  <rect class="fig-box" x="160" y="66" width="132" height="26" rx="4"/>
  <text class="fig-text" x="226" y="83" text-anchor="middle">rank A = n ?</text>
  <path class="fig-line" d="M100 34 L56 122" marker-end="url(#proc-arrow)"/>
  <text class="fig-note" x="68" y="72" text-anchor="end">differ</text>
  <path class="fig-line" d="M190 34 L214 64" marker-end="url(#proc-arrow)"/>
  <text class="fig-note" x="210" y="48">equal</text>
  <path class="fig-line" d="M196 92 L156 122" marker-end="url(#proc-arrow)"/>
  <text class="fig-note" x="166" y="106" text-anchor="end">= n</text>
  <path class="fig-line" d="M246 92 L246 122" marker-end="url(#proc-arrow)"/>
  <text class="fig-note" x="252" y="110">&lt; n</text>
  <rect class="proc-out" x="8" y="124" width="92" height="94" rx="4" pointer-events="none"/>
  <text class="fig-text" x="54" y="141" text-anchor="middle">no solution</text>
  <path class="proc-a" d="M24 182 L84 210"/>
  <path class="proc-b" d="M24 166 L84 194"/>
  <rect class="proc-out" x="106" y="124" width="92" height="94" rx="4" pointer-events="none"/>
  <text class="fig-text" x="152" y="141" text-anchor="middle">one solution</text>
  <path class="proc-a" d="M122 174 L182 204"/>
  <path class="proc-b" d="M122 204 L182 174"/>
  <circle class="proc-pt" cx="152" cy="189" r="3.5"/>
  <rect class="proc-out" x="204" y="124" width="88" height="94" rx="4" pointer-events="none"/>
  <text class="fig-text" x="248" y="141" text-anchor="middle">infinitely</text>
  <text class="fig-text" x="248" y="155" text-anchor="middle">many</text>
  <path class="proc-a" d="M218 174 L278 204"/>
  <path class="proc-b" d="M218 174 L278 204"/>
</svg>
```

```html figure=why2d
<svg viewBox="0 0 300 156" role="img" aria-label="Three small plots on the same scale, each with two lines and below it the reduced augmented matrix. One point: x minus 2y equals 4 and x plus 2y equals 2 cross at (3, minus one half); the reduced second row is 0 4 bar minus 2; rank A 2, rank A augmented 2. No point: x plus 2y equals 4 and x plus 2y equals 6 are parallel; the second row is 0 0 bar 2; ranks 1 and 2. One line: x plus 2y equals 4 and 2x plus 4y equals 8 are the same line; the second row is 0 0 bar 0; ranks 1 and 1.">
  <style>.why2d-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .why2d-b { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; } .why2d-pt { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .why2d-box { fill: var(--surface); stroke: var(--accent); }</style>
  <rect class="fig-box" x="14" y="22" width="80" height="50" rx="4"/>
  <path class="why2d-a" d="M34.0 72.0 L94.0 42.0"/>
  <path class="why2d-b" d="M14.0 42.0 L74.0 72.0"/>
  <circle class="why2d-pt" cx="54.0" cy="62.0" r="3.5"/>
  <text class="fig-text" x="54" y="14" text-anchor="middle">one point</text>
  <rect class="why2d-box" x="14" y="99" width="80" height="16" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M24 80 H20 V116 H24 M84 80 H88 V116 H84"/>
  <path class="fig-line" d="M64 82 V114"/>
  <text class="fig-note" x="32" y="95" text-anchor="middle">1</text>
  <text class="fig-note" x="52" y="95" text-anchor="middle">−2</text>
  <text class="fig-note" x="76" y="95" text-anchor="middle">4</text>
  <text class="fig-text" x="32" y="111" text-anchor="middle">0</text>
  <text class="fig-text" x="52" y="111" text-anchor="middle">4</text>
  <text class="fig-text" x="76" y="111" text-anchor="middle">−2</text>
  <text class="fig-note" x="54" y="132" text-anchor="middle">rank A: 2</text>
  <text class="fig-note" x="54" y="148" text-anchor="middle">rank A|b: 2</text>
  <rect class="fig-box" x="110" y="22" width="80" height="50" rx="4"/>
  <path class="why2d-a" d="M110.0 32.0 L190.0 72.0"/>
  <path class="why2d-b" d="M110.0 22.0 L190.0 62.0"/>
  <text class="fig-text" x="150" y="14" text-anchor="middle">no point</text>
  <rect class="why2d-box" x="110" y="99" width="80" height="16" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M120 80 H116 V116 H120 M180 80 H184 V116 H180"/>
  <path class="fig-line" d="M160 82 V114"/>
  <text class="fig-note" x="128" y="95" text-anchor="middle">1</text>
  <text class="fig-note" x="148" y="95" text-anchor="middle">2</text>
  <text class="fig-note" x="172" y="95" text-anchor="middle">4</text>
  <text class="fig-text" x="128" y="111" text-anchor="middle">0</text>
  <text class="fig-text" x="148" y="111" text-anchor="middle">0</text>
  <text class="fig-text" x="172" y="111" text-anchor="middle">2</text>
  <text class="fig-note" x="150" y="132" text-anchor="middle">rank A: 1</text>
  <text class="fig-note" x="150" y="148" text-anchor="middle">rank A|b: 2</text>
  <rect class="fig-box" x="206" y="22" width="80" height="50" rx="4"/>
  <path class="why2d-a" d="M206.0 32.0 L286.0 72.0"/>
  <path class="why2d-b" d="M206.0 32.0 L286.0 72.0"/>
  <text class="fig-text" x="246" y="14" text-anchor="middle">one line</text>
  <rect class="why2d-box" x="206" y="99" width="80" height="16" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M216 80 H212 V116 H216 M276 80 H280 V116 H276"/>
  <path class="fig-line" d="M256 82 V114"/>
  <text class="fig-note" x="224" y="95" text-anchor="middle">1</text>
  <text class="fig-note" x="244" y="95" text-anchor="middle">2</text>
  <text class="fig-note" x="268" y="95" text-anchor="middle">4</text>
  <text class="fig-text" x="224" y="111" text-anchor="middle">0</text>
  <text class="fig-text" x="244" y="111" text-anchor="middle">0</text>
  <text class="fig-text" x="268" y="111" text-anchor="middle">0</text>
  <text class="fig-note" x="246" y="132" text-anchor="middle">rank A: 1</text>
  <text class="fig-note" x="246" y="148" text-anchor="middle">rank A|b: 1</text>
</svg>
```

```html figure=back
<svg viewBox="0 0 300 222" role="img" aria-label="Four steps. Step 1: row 3 gives 3 x3 equals 3, so x3 is 1. Step 2: row 2 with x3 equal to 1 gives minus 2 x2 plus 1 equals minus 1, so x2 is 1. Step 3: row 1 gives x1 plus 1 plus 1 equals 3, so x1 is 1. Step 4: in the original equations, 1 plus 1 plus 1 is 3, 1 minus 1 plus 2 is 2, and 1 plus 1 is 2.">
  <style>.back-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="18">1  row 3 alone</text>
  <rect class="back-box" x="40" y="26" width="252" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="48" y="41">3x<tspan dy="3">3</tspan><tspan dy="-3"> = 3,  so </tspan>x<tspan dy="3">3</tspan><tspan dy="-3"> = 1</tspan></text>
  <path class="fig-line" d="M8 56 H292"/>
  <text class="fig-note" x="8" y="74">2  row 2, with x<tspan dy="3">3</tspan><tspan dy="-3"> = 1</tspan></text>
  <rect class="back-box" x="40" y="82" width="252" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="48" y="97">−2x<tspan dy="3">2</tspan><tspan dy="-3"> + 1 = −1,  so </tspan>x<tspan dy="3">2</tspan><tspan dy="-3"> = 1</tspan></text>
  <path class="fig-line" d="M8 112 H292"/>
  <text class="fig-note" x="8" y="130">3  row 1, with x<tspan dy="3">2</tspan><tspan dy="-3"> = </tspan>x<tspan dy="3">3</tspan><tspan dy="-3"> = 1</tspan></text>
  <rect class="back-box" x="40" y="138" width="252" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="48" y="153">x<tspan dy="3">1</tspan><tspan dy="-3"> + 1 + 1 = 3,  so </tspan>x<tspan dy="3">1</tspan><tspan dy="-3"> = 1</tspan></text>
  <path class="fig-line" d="M8 168 H292"/>
  <text class="fig-note" x="8" y="186">4  check in the original system</text>
  <rect class="back-box" x="40" y="194" width="252" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="48" y="209">1+1+1 = 3,  1−1+2 = 2,  1+1 = 2</text>
</svg>
```

```html figure=cases
<svg viewBox="0 0 300 380" role="img" aria-label="Two columns of step panels, one for each system; the first two equations are x1 plus x2 plus x3 equals 3 and x1 minus x2 plus 2 x3 equals 2. Left, third equation 2 x1 plus 3 x3 equals 1; right, equal to 5. Start: rows 1 1 1 bar 3, 1 minus 1 2 bar 2, 2 0 3 bar 1 or 5. Step 1, R2 minus R1: row 2 becomes 0 minus 2 1 bar minus 1 in both. Step 2, R3 minus 2 R1: row 3 becomes 0 minus 2 1 bar minus 5 on the left and bar minus 1 on the right. Step 3, R3 minus R2: row 3 becomes 0 0 0 bar minus 4 on the left, 0 0 0 bar 0 on the right. Left: ranks 2 and 3, no solution. Right: ranks 2 and 2, infinitely many.">
  <style>.cases-box { fill: var(--surface); stroke: var(--accent); } .cases-diff { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="66" y="16" text-anchor="middle">= 1</text>
  <text class="fig-text" x="212" y="16" text-anchor="middle">= 5</text>
  <text class="fig-note" x="8" y="38">start</text>
  <ellipse class="cases-diff" cx="104" cy="89" rx="13" ry="9"/>
  <path class="fig-line" d="M22 46 H18 V98 H22 M112 46 H116 V98 H112"/>
  <path class="fig-line" d="M91 48 V96"/>
  <text class="fig-text" x="30" y="61" text-anchor="middle">1</text>
  <text class="fig-text" x="54" y="61" text-anchor="middle">1</text>
  <text class="fig-text" x="78" y="61" text-anchor="middle">1</text>
  <text class="fig-text" x="104" y="61" text-anchor="middle">3</text>
  <text class="fig-text" x="30" y="77" text-anchor="middle">1</text>
  <text class="fig-text" x="54" y="77" text-anchor="middle">−1</text>
  <text class="fig-text" x="78" y="77" text-anchor="middle">2</text>
  <text class="fig-text" x="104" y="77" text-anchor="middle">2</text>
  <text class="fig-text" x="30" y="93" text-anchor="middle">2</text>
  <text class="fig-text" x="54" y="93" text-anchor="middle">0</text>
  <text class="fig-text" x="78" y="93" text-anchor="middle">3</text>
  <text class="fig-text" x="104" y="93" text-anchor="middle">1</text>
  <ellipse class="cases-diff" cx="250" cy="89" rx="13" ry="9"/>
  <path class="fig-line" d="M168 46 H164 V98 H168 M258 46 H262 V98 H258"/>
  <path class="fig-line" d="M237 48 V96"/>
  <text class="fig-text" x="176" y="61" text-anchor="middle">1</text>
  <text class="fig-text" x="200" y="61" text-anchor="middle">1</text>
  <text class="fig-text" x="224" y="61" text-anchor="middle">1</text>
  <text class="fig-text" x="250" y="61" text-anchor="middle">3</text>
  <text class="fig-text" x="176" y="77" text-anchor="middle">1</text>
  <text class="fig-text" x="200" y="77" text-anchor="middle">−1</text>
  <text class="fig-text" x="224" y="77" text-anchor="middle">2</text>
  <text class="fig-text" x="250" y="77" text-anchor="middle">2</text>
  <text class="fig-text" x="176" y="93" text-anchor="middle">2</text>
  <text class="fig-text" x="200" y="93" text-anchor="middle">0</text>
  <text class="fig-text" x="224" y="93" text-anchor="middle">3</text>
  <text class="fig-text" x="250" y="93" text-anchor="middle">5</text>
  <path class="fig-line" d="M8 104 H292"/>
  <text class="fig-note" x="8" y="120">1  new R<tspan dy="3">2</tspan><tspan dy="-3"> = </tspan>R<tspan dy="3">2</tspan><tspan dy="-3"> − </tspan>R<tspan dy="3">1</tspan></text>
  <rect class="cases-box" x="14" y="147" width="106" height="16" rx="4" pointer-events="none"/>
  <ellipse class="cases-diff" cx="104" cy="171" rx="13" ry="9"/>
  <path class="fig-line" d="M22 128 H18 V180 H22 M112 128 H116 V180 H112"/>
  <path class="fig-line" d="M91 130 V178"/>
  <text class="fig-note" x="30" y="143" text-anchor="middle">1</text>
  <text class="fig-note" x="54" y="143" text-anchor="middle">1</text>
  <text class="fig-note" x="78" y="143" text-anchor="middle">1</text>
  <text class="fig-note" x="104" y="143" text-anchor="middle">3</text>
  <text class="fig-text" x="30" y="159" text-anchor="middle">0</text>
  <text class="fig-text" x="54" y="159" text-anchor="middle">−2</text>
  <text class="fig-text" x="78" y="159" text-anchor="middle">1</text>
  <text class="fig-text" x="104" y="159" text-anchor="middle">−1</text>
  <text class="fig-note" x="30" y="175" text-anchor="middle">2</text>
  <text class="fig-note" x="54" y="175" text-anchor="middle">0</text>
  <text class="fig-note" x="78" y="175" text-anchor="middle">3</text>
  <text class="fig-note" x="104" y="175" text-anchor="middle">1</text>
  <rect class="cases-box" x="160" y="147" width="106" height="16" rx="4" pointer-events="none"/>
  <ellipse class="cases-diff" cx="250" cy="171" rx="13" ry="9"/>
  <path class="fig-line" d="M168 128 H164 V180 H168 M258 128 H262 V180 H258"/>
  <path class="fig-line" d="M237 130 V178"/>
  <text class="fig-note" x="176" y="143" text-anchor="middle">1</text>
  <text class="fig-note" x="200" y="143" text-anchor="middle">1</text>
  <text class="fig-note" x="224" y="143" text-anchor="middle">1</text>
  <text class="fig-note" x="250" y="143" text-anchor="middle">3</text>
  <text class="fig-text" x="176" y="159" text-anchor="middle">0</text>
  <text class="fig-text" x="200" y="159" text-anchor="middle">−2</text>
  <text class="fig-text" x="224" y="159" text-anchor="middle">1</text>
  <text class="fig-text" x="250" y="159" text-anchor="middle">−1</text>
  <text class="fig-note" x="176" y="175" text-anchor="middle">2</text>
  <text class="fig-note" x="200" y="175" text-anchor="middle">0</text>
  <text class="fig-note" x="224" y="175" text-anchor="middle">3</text>
  <text class="fig-note" x="250" y="175" text-anchor="middle">5</text>
  <path class="fig-line" d="M8 186 H292"/>
  <text class="fig-note" x="8" y="202">2  new R<tspan dy="3">3</tspan><tspan dy="-3"> = </tspan>R<tspan dy="3">3</tspan><tspan dy="-3"> − 2</tspan>R<tspan dy="3">1</tspan></text>
  <rect class="cases-box" x="14" y="245" width="106" height="16" rx="4" pointer-events="none"/>
  <ellipse class="cases-diff" cx="104" cy="253" rx="13" ry="9"/>
  <path class="fig-line" d="M22 210 H18 V262 H22 M112 210 H116 V262 H112"/>
  <path class="fig-line" d="M91 212 V260"/>
  <text class="fig-note" x="30" y="225" text-anchor="middle">1</text>
  <text class="fig-note" x="54" y="225" text-anchor="middle">1</text>
  <text class="fig-note" x="78" y="225" text-anchor="middle">1</text>
  <text class="fig-note" x="104" y="225" text-anchor="middle">3</text>
  <text class="fig-note" x="30" y="241" text-anchor="middle">0</text>
  <text class="fig-note" x="54" y="241" text-anchor="middle">−2</text>
  <text class="fig-note" x="78" y="241" text-anchor="middle">1</text>
  <text class="fig-note" x="104" y="241" text-anchor="middle">−1</text>
  <text class="fig-text" x="30" y="257" text-anchor="middle">0</text>
  <text class="fig-text" x="54" y="257" text-anchor="middle">−2</text>
  <text class="fig-text" x="78" y="257" text-anchor="middle">1</text>
  <text class="fig-text" x="104" y="257" text-anchor="middle">−5</text>
  <rect class="cases-box" x="160" y="245" width="106" height="16" rx="4" pointer-events="none"/>
  <ellipse class="cases-diff" cx="250" cy="253" rx="13" ry="9"/>
  <path class="fig-line" d="M168 210 H164 V262 H168 M258 210 H262 V262 H258"/>
  <path class="fig-line" d="M237 212 V260"/>
  <text class="fig-note" x="176" y="225" text-anchor="middle">1</text>
  <text class="fig-note" x="200" y="225" text-anchor="middle">1</text>
  <text class="fig-note" x="224" y="225" text-anchor="middle">1</text>
  <text class="fig-note" x="250" y="225" text-anchor="middle">3</text>
  <text class="fig-note" x="176" y="241" text-anchor="middle">0</text>
  <text class="fig-note" x="200" y="241" text-anchor="middle">−2</text>
  <text class="fig-note" x="224" y="241" text-anchor="middle">1</text>
  <text class="fig-note" x="250" y="241" text-anchor="middle">−1</text>
  <text class="fig-text" x="176" y="257" text-anchor="middle">0</text>
  <text class="fig-text" x="200" y="257" text-anchor="middle">−2</text>
  <text class="fig-text" x="224" y="257" text-anchor="middle">1</text>
  <text class="fig-text" x="250" y="257" text-anchor="middle">−1</text>
  <path class="fig-line" d="M8 268 H292"/>
  <text class="fig-note" x="8" y="284">3  new R<tspan dy="3">3</tspan><tspan dy="-3"> = </tspan>R<tspan dy="3">3</tspan><tspan dy="-3"> − </tspan>R<tspan dy="3">2</tspan></text>
  <rect class="cases-box" x="14" y="327" width="106" height="16" rx="4" pointer-events="none"/>
  <ellipse class="cases-diff" cx="104" cy="335" rx="13" ry="9"/>
  <path class="fig-line" d="M22 292 H18 V344 H22 M112 292 H116 V344 H112"/>
  <path class="fig-line" d="M91 294 V342"/>
  <text class="fig-note" x="30" y="307" text-anchor="middle">1</text>
  <text class="fig-note" x="54" y="307" text-anchor="middle">1</text>
  <text class="fig-note" x="78" y="307" text-anchor="middle">1</text>
  <text class="fig-note" x="104" y="307" text-anchor="middle">3</text>
  <text class="fig-note" x="30" y="323" text-anchor="middle">0</text>
  <text class="fig-note" x="54" y="323" text-anchor="middle">−2</text>
  <text class="fig-note" x="78" y="323" text-anchor="middle">1</text>
  <text class="fig-note" x="104" y="323" text-anchor="middle">−1</text>
  <text class="fig-text" x="30" y="339" text-anchor="middle">0</text>
  <text class="fig-text" x="54" y="339" text-anchor="middle">0</text>
  <text class="fig-text" x="78" y="339" text-anchor="middle">0</text>
  <text class="fig-text" x="104" y="339" text-anchor="middle">−4</text>
  <rect class="cases-box" x="160" y="327" width="106" height="16" rx="4" pointer-events="none"/>
  <ellipse class="cases-diff" cx="250" cy="335" rx="13" ry="9"/>
  <path class="fig-line" d="M168 292 H164 V344 H168 M258 292 H262 V344 H258"/>
  <path class="fig-line" d="M237 294 V342"/>
  <text class="fig-note" x="176" y="307" text-anchor="middle">1</text>
  <text class="fig-note" x="200" y="307" text-anchor="middle">1</text>
  <text class="fig-note" x="224" y="307" text-anchor="middle">1</text>
  <text class="fig-note" x="250" y="307" text-anchor="middle">3</text>
  <text class="fig-note" x="176" y="323" text-anchor="middle">0</text>
  <text class="fig-note" x="200" y="323" text-anchor="middle">−2</text>
  <text class="fig-note" x="224" y="323" text-anchor="middle">1</text>
  <text class="fig-note" x="250" y="323" text-anchor="middle">−1</text>
  <text class="fig-text" x="176" y="339" text-anchor="middle">0</text>
  <text class="fig-text" x="200" y="339" text-anchor="middle">0</text>
  <text class="fig-text" x="224" y="339" text-anchor="middle">0</text>
  <text class="fig-text" x="250" y="339" text-anchor="middle">0</text>
  <text class="fig-text" x="66" y="356" text-anchor="middle">ranks 2 and 3</text>
  <text class="fig-note" x="66" y="372" text-anchor="middle">no solution</text>
  <text class="fig-text" x="212" y="356" text-anchor="middle">ranks 2 and 2</text>
  <text class="fig-note" x="212" y="372" text-anchor="middle">infinitely many</text>
</svg>
```
