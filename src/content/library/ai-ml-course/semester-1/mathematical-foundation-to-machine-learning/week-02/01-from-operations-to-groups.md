---
title: "Binary operations and groups"
date: 2026-11-15
description: "What a binary operation is, what makes a group, and four structures that show each rule at work."
---

## Why this matters for machine learning

A data set is a matrix. Its columns are vectors. When a model adds columns together and scales them by numbers, it relies on those operations being safe: the results must stay in the same collection, and no step must break anything.

The rules that make adding and scaling safe form a [vector space](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/). A vector space has [eight rules](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/), and five of them say: with adding alone, the vectors form an **abelian group**. So groups come first, and vector spaces build on top of them.

A group, in short, is a set with one operation and four rules. Combining two elements stays in the set. Brackets can be moved. One element changes nothing. Every element can be undone. Groups also appear in several areas of computer science, most of all cryptography, and in computer graphics.

## An image is a matrix of vectors

A picture on a screen is a grid of pixels. A pixel is the smallest dot of a picture. In a black-and-white image, each pixel is a single number: its shade. Here the scale runs from 0 (pure black) to 9 (pure white), with greys in between. This short scale keeps the numbers small. Stored pictures use 0 to 1, or 0 to 255, for black-and-white and colour alike.

```figure
pixels
A white T on black, stored as a 5 by 5 grid of numbers. Column 2 is outlined and written as a vector. Below, a data set with an age column outlined as a feature vector.
```

The 5-by-5 grid in the figure stores a white T on black. Column 2 holds $(9, 4, 0, 0, 1)$, and you can read it off as a vector. The same idea works for any data set arranged in rows and columns: it is a matrix. Each column records one [feature](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/), one thing measured about every row. The column of numbers is a feature vector. (Caution: many texts, and some other posts here, use "feature vector" for one row, all the features of one example.)

A [redundant feature](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) is one that can be worked out from other columns and adds nothing. Columns that are sums of multiples of other columns are found with [linear independence](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence/) and [basis](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/), two later posts.

A vector space, roughly, is a set where vectors live, with rules for adding two of them and for scaling one by a number. What the rules give: the sum of two columns is a column of the same kind, the order of adding makes no difference, and each addition can be undone.

## Binary operations and closure

An **operation** takes two elements and gives one. Addition $a + b$, multiplication $a \cdot b$, and subtraction $a - b$ are all operations. The two inputs are called **operands**.

The symbol $\otimes$, said "circle cross", stands for any operation, the way $x$ stands for any number. It could be addition, subtraction, multiplication, division, raising to a power, or anything else.

A **binary operation on a set** $S$ means: combining any two elements of $S$ gives an element of $S$, for every pair, in either order, the same element twice included. When this holds, $S$ is **closed** under the operation. The rule is called **closure**:

$$
a, b \in S \;\Rightarrow\; a \otimes b \in S
$$

Here $\in$ is said "is in" and means "is an element of". The arrow $\Rightarrow$ is said "implies": if the left side is true, so is the right.

Take the natural numbers $\mathbb{N} = \{1, 2, 3, \dots\}$, the counting numbers. (In these notes 0 is not in $\mathbb{N}$. Some books put it in.) Addition on $\mathbb{N}$ is a binary operation, because the sum of two counting numbers is always a counting number. For instance, $11 + 5 = 16$.

Is subtraction a binary operation on $\mathbb{N}$?

No. $11 - 5 = 6$ is in $\mathbb{N}$, but $5 - 11 = -6 \notin \mathbb{N}$ ($\notin$ is said "is not in"). Closure demands every pair, and one failing pair is enough. Likewise $2 + 2 = 4$ is in, but $2 - 2 = 0$ is not.

```figure
closure
Three number lines with the counting numbers marked. 16 lands inside. 6 lands inside but negative 6 lands outside. 0 lands outside.
```

The same method applies to every rule that follows: a rule holds only with a reason that covers every element, and it fails with a single counterexample.

An [earlier post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/) described a vector as something whose sums and multiples stay in its collection. That is closure, said informally. The [vector spaces post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/) makes it exact.

## Structures

A **structure** is a set together with one or more operations on it. It is written as a pair: $(\mathbb{N}, +)$ means the counting numbers with addition.

The same set with another operation is a different structure, and may give a different answer. So a set alone is not enough for the question "is it a group?". The operation must be named. We will look at $(\mathbb{Z}, +)$ and $(\mathbb{Z}, \cdot)$, the integers with addition and with multiplication (the dot means multiplication), and ask the question of each.

A vector space is a structure with two operations: adding vectors and scaling them.

## A group: four rules

Let $G$ be a set with at least one element ($G \neq \{\}$), and let $\otimes$ be an operation on it. The pair $(G, \otimes)$ is a **group** when all four of the following rules hold.

### Rule 1: closure

As above. For every pair of elements in $G$, the result of the operation is also in $G$:

$$
a, b \in G \;\Rightarrow\; a \otimes b \in G
$$

### Rule 2: associativity

When three elements are combined, it does not matter which neighbouring pair goes first. The brackets can move, but the left-to-right order of $a$, $b$, $c$ stays the same:

$$
\begin{aligned}
&(a \otimes b) \otimes c \\
&\quad= a \otimes (b \otimes c) \\
&\text{for all } a, b, c \in G
\end{aligned}
$$

Addition of numbers is associative:

$(2 + 3) + 4 = 5 + 4 = 9$

$2 + (3 + 4) = 2 + 7 = 9$

Subtraction is not:

$(8 - 3) - 2 = 5 - 2 = 3$

$8 - (3 - 2) = 8 - 1 = 7$

```figure
assoc
Two panels. Addition gives 9 both ways. Subtraction gives 3 one way and 7 the other.
```

Associativity is what lets you write a long sum without brackets. $2 + 3 + 4$ means the same whichever neighbouring pair is added first.

### Rule 3: identity element

Which number, added to any $a$, leaves it unchanged? Which number, multiplied with any $a$, leaves it unchanged?

> **Answers.** 0, since $a + 0 = a$. And 1, since $a \cdot 1 = a$.

The **identity element**, also called the neutral element, is written $e$:

$$
\begin{aligned}
&\exists\, e \in G \text{ such that} \\
&a \otimes e = e \otimes a = a \\
&\forall\, a \in G
\end{aligned}
$$

The symbol [$\exists$](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/) is said "there exists", and $\forall$ is said "for all".

Three conditions are packed into that definition. First, $e$ must be an element of the set itself. Second, one and the same $e$ works for every $a$. Third, it works on both sides.

Which element $e$ is depends on the set and its operation; you do not choose it. For addition it is 0, for multiplication it is 1.

Why check both sides? For addition and multiplication of numbers, one side is enough, because the order makes no difference. But for other operations you must check both. Subtraction, for example: $5 - 0 = 5$, but $0 - 5 = -5$, so 0 works on the right only.

Consider $(\mathbb{N}, +)$. The only number that leaves every $a$ unchanged under addition is 0, and $0 \notin \mathbb{N}$. So the identity rule fails.

### Rule 4: inverse element

Every element can be undone: there is a partner that combines with it to give the identity.

$$
\begin{aligned}
&\forall\, a \in G \;\;
  \exists\, b \in G \\
&\text{such that} \\
&a \otimes b = b \otimes a = e
\end{aligned}
$$

Here $b$ is the **inverse** of $a$. It must be an element of $G$, and it must work on both sides.

For addition, where $e = 0$: the inverse of 2 is $-2$, since $2 + (-2) = 0$. The inverse of 3 is $-3$.

Each element has its own inverse, but one identity serves them all. You can see this in the order of the symbols: $\exists\, e$ appears before $\forall\, a$ (one $e$ for every $a$), while $\exists\, b$ appears after $\forall\, a$ (each $a$ gets its own $b$).

If the set has no identity, it has no inverse either: there is nothing to aim for.

A pair $(G, \otimes)$ that satisfies all four rules is a **group**.

## The fifth rule: commutativity

When the order of the two operands does not matter, the operation is **commutative**:

$$
\begin{aligned}
&a \otimes b = b \otimes a \\
&\text{for all } a, b \in G
\end{aligned}
$$

A group that is also commutative is called an **abelian group**.

Addition is commutative: $-10 + 2 = -8$, and $2 + (-10) = -8$. Subtraction is not: $5 - 3 = 2$, but $3 - 5 = -2$.

```figure
swap
Two panels. Addition gives the same result in both orders. Subtraction does not.
```

Commutativity is not the same rule as associativity. Associativity moves brackets but keeps the order. Commutativity swaps the order. An operation can have one property without the other.

Joining strings is associative: `("a" + "b") + "c"` and `"a" + ("b" + "c")` both give `"abc"`. But it is not commutative: `"a" + "b"` is `"ab"`, while `"b" + "a"` is `"ba"`. Multiplying matrices is another example where the [result changes with the order](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/) in general.

To show an abelian group: check all five rules, each with its reason. To show something is not a group: find one counterexample to any one of the four rules.

## First example: the integers under addition

The integers are all the negative whole numbers, zero, and the positive ones:

$$
\begin{aligned}
\mathbb{Z} = \{&\dots, -3, -2, -1, \\
&0, 1, 2, 3, \dots\}
\end{aligned}
$$

The task is to show that $(\mathbb{Z}, +)$ is an abelian group. That means checking all five rules.

1. **Closure.** The sum of two integers is an integer. For example, $-3 + 5 = 2$.

2. **Associativity.** $(a + b) + c = a + (b + c)$ for all integers.

3. **Identity.** $e = 0$, and $0 \in \mathbb{Z}$. For example, $-7 + 0 = -7$.

4. **Inverse.** For any integer $a$, its inverse is $-a$, and $-a \in \mathbb{Z}$. For example, $2 + (-2) = 0$. For $-3$, the inverse is 3, and $-3 + 3 = 0$.

5. **Commutativity.** $a + b = b + a$ for all integers.

Result: $(\mathbb{Z}, +)$ is an abelian group.

```figure
zplus
The five rules for the integers under addition, each with its reason, three with an example, all ticked.
```

The numbers only illustrate. The general reasons are what do the proving.

Here is a question worth pausing on. The statement $a + (-a) = 0$ is true for any number $a$. Why do we also need to check that $-a$ is in $\mathbb{Z}$?

> **Answers.** The rule requires the inverse to be inside the set. There are two things to check: that the sum is 0, and that the partner is an element of $G$.

## Second example: the counting numbers with zero

Write $\mathbb{N}_0 = \{0, 1, 2, \dots\}$, said "N nought": that is $\mathbb{N}$ with 0 added.

What is the first of the four group rules that $(\mathbb{N}_0, +)$ fails?

> **Answers.** The inverse rule. Closure holds: the sum of two elements of $\mathbb{N}_0$ is in $\mathbb{N}_0$. Associativity holds, as it does for all numbers. The identity holds: 0 is now in the set.

The inverse of 2 would be $-2$, and $-2 \notin \mathbb{N}_0$. The same is true for every element except 0. Zero is its own inverse, since $0 + 0 = 0$.

```figure
inverse
Two number lines. In the integers, every element has its inverse partner in the set. In N nought, only 0 has its partner.
```

One element without an inverse is enough: $(\mathbb{N}_0, +)$ is not a group. And since it is not a group, commutativity needs no check; not being a group already means it is not an abelian group.

## Third example: the integers under multiplication

Now consider $(\mathbb{Z}, \cdot)$, the integers with multiplication.

1. **Closure.** The product of two integers is an integer. For example, $(-6) \cdot 3 = -18$.

2. **Associativity.** $(a \cdot b) \cdot c = a \cdot (b \cdot c)$ for all integers.

3. **Identity.** Now $e = 1$, and $1 \in \mathbb{Z}$. For example, $-7 \cdot 1 = -7$.

The first three rules pass. For the fourth, here is the question: which integer $b$ gives $2 \cdot b = 1$?

```figure
zmul
Four rows for the integers under multiplication. The first three rules are ticked. The inverse row is left open for the reader.
```

> **Answers.** None. For any $a \neq 0$, the partner would be $\tfrac{1}{a}$, since $a \cdot \tfrac{1}{a} = 1$. For 2, that partner is $\tfrac{1}{2}$, and $\tfrac{1}{2} \notin \mathbb{Z}$. So $(\mathbb{Z}, \cdot)$ is not a group.

The only exceptions are 1 and $-1$: each is its own inverse, since $1 \cdot 1 = 1$ and $(-1) \cdot (-1) = 1$. No other integer has an inverse in $\mathbb{Z}$.

Zero has no inverse under multiplication in any set of numbers where the identity is 1: $0 \cdot b = 0$ for every $b$, so the product can never be 1.

One element without an inverse is enough.

## Four structures side by side

Before looking at the figure, try to answer: for each of the four structures $(\mathbb{N}, +)$, $(\mathbb{N}_0, +)$, $(\mathbb{Z}, +)$ and $(\mathbb{Z}, \cdot)$, which rule is the first to fail?

```figure
grid
Four structures as rows, five rules as columns. Each cell has a tick or the missing element. Only the integers under addition pass every rule.
```

| Structure | First failure |
|---|---|
| $(\mathbb{N}, +)$ | identity: 0 missing |
| $(\mathbb{N}_0, +)$ | inverse: $-2$ missing |
| $(\mathbb{Z}, +)$ | none |
| $(\mathbb{Z}, \cdot)$ | inverse: $\tfrac{1}{2}$ missing |

One thing changes at a time. Adding 0 to $\mathbb{N}$ brings the identity. Adding the negative numbers brings the inverses. Changing the operation to multiplication moves the identity from 0 to 1, and the inverses would then be fractions, which are not in $\mathbb{Z}$.

The inverse cell for $(\mathbb{N}, +)$ shows "no e": without an identity in the set, there is nothing for an inverse to aim for. The last column, "abelian", only says whether the operation is commutative. A tick there does not make the structure a group.

All four structures are commutative, so that rule never decides here. It only decides between a group and an abelian group.

## The same rules in Java

A group can be written as a Java interface with three methods. The four rules are laws that the methods must keep.

```java
// A set of values of type T with one operation, and the laws it must keep.
interface Group<T> {
    T combine(T a, T b);   // the operation: closure says the result is a T
    T identity();          // e: combine(a, e) equals a, for every a
    T inverse(T a);        // b: combine(a, b) equals e
}

// The integers under addition. addExact and negateExact throw
// instead of wrapping round past the limits of a long, so the
// results stay true integers.
class IntegersUnderAddition implements Group<Long> {
    public Long combine(Long a, Long b) { return Math.addExact(a, b); }
    public Long identity() { return 0L; }
    public Long inverse(Long a) { return Math.negateExact(a); }
}
```

The return type `T` states closure: the operation always gives back a `T`. But `long` on its own cannot say "counting numbers only". For a structure like $(\mathbb{N}, -)$ you would need a check that the result stays in the set.

The laws can be written as tests over sample elements. The comments in the code use the rule numbers of this post: rule 2 is associativity, rule 3 identity, rule 4 inverse. Rule 1, closure, is stated by the return type. Rule 5, commutativity, is not tested, because a group does not need it.

```java
// Each law as an assertion over sample values. Run with java -ea.
static <T> void checkGroupLaws(Group<T> g, List<T> samples) {
    T e = g.identity();
    for (T a : samples) {
        assert g.combine(a, e).equals(a) && g.combine(e, a).equals(a);   // rule 3
        T b = g.inverse(a);
        assert g.combine(a, b).equals(e) && g.combine(b, a).equals(e);   // rule 4
        for (T x : samples) {
            for (T y : samples) {                                      // rule 2
                assert g.combine(g.combine(a, x), y)
                        .equals(g.combine(a, g.combine(x, y)));
            }
        }
    }
}
```

The flag `-ea` turns assertions on; they are off by default.

A failed assertion is a counterexample, and that settles it, the same way one missing inverse settled it for $(\mathbb{N}_0, +)$ (when `inverse` returns the only possible partner). But passed assertions are only evidence. The samples cannot cover every integer. A proof needs a reason that holds for all elements, as we gave for $(\mathbb{Z}, +)$.

## Symbols

| Symbol | How to say it, and what it means |
|---|---|
| $\otimes$ | "circle cross": any operation |
| $\in$, $\notin$ | "is in", "is not in": element of a set, or not |
| $\Rightarrow$ | "implies": if the left holds, so does the right |
| $\forall$, $\exists$ | "for all", "there exists": every element; at least one |
| $(G, \otimes)$ | "G with circle cross": a set with its operation |
| $e$ | "e": the identity element |
| $\mathbb{N}$, $\mathbb{N}_0$ | "N", "N nought": $1, 2, 3, \dots$ and the same with 0 |
| $\mathbb{Z}$ | "Z": the integers, negative, zero and positive |

## What to remember

- A **binary operation** on a set gives an element of the same set for every pair. The set is closed under it. Subtraction on $\mathbb{N}$ is not one.
- A **structure** is a set with its operation. Same set, different operation, possibly a different answer.
- A **group** has four rules: closure; associativity (brackets move, order kept); an identity in the set; an inverse in the set for every element.
- One identity serves all elements. Each element has its own inverse. Both work on either side.
- An **abelian group** is a group where $a \otimes b = b \otimes a$ for all $a$, $b$.
- A rule holds only with a reason covering every element. It fails with one counterexample.
- $(\mathbb{Z}, +)$: abelian group. $(\mathbb{N}, +)$: no identity. $(\mathbb{N}_0, +)$: lacks inverses. $(\mathbb{Z}, \cdot)$: 2 has no inverse.

## Test yourself

1. Is $(\mathbb{Z}, -)$, the integers with subtraction, a group? Name the first rule that fails and give a counterexample.

2. The real numbers without 0, with multiplication. What is the identity? The inverse of 4? Is it an abelian group?

3. Find the error: "$(\mathbb{N}_0, +)$ is not a group, because 0 has no inverse."

4. Is $\{1, -1\}$ with multiplication a group? Check all four rules.

5. Draw from memory the grid rows for $(\mathbb{N}_0, +)$ and $(\mathbb{Z}, \cdot)$, with the missing element in each failing cell.

6. A vector was described as an object whose [sums and multiples stay in its collection](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/). Which group rule is that, and what is the set?

> **Answers.**
>
> 1. Not a group. Closure holds: the difference of two integers is an integer. Associativity fails: $(8 - 3) - 2 = 3$, but $8 - (3 - 2) = 7$.
>
> 2. The identity is 1. The inverse of 4 is $\tfrac{1}{4}$, since $4 \cdot \tfrac{1}{4} = 1$. Closure: the product of two non-zero real numbers is non-zero. The operation is associative and commutative, as multiplication of numbers is. Every non-zero $a$ has the inverse $\tfrac{1}{a}$, itself real and non-zero. So it is an abelian group. Taking 0 out is what makes it work: 0 has no inverse.
>
> 3. Zero does have an inverse: itself, since $0 + 0 = 0$. The elements without inverses are all the others, such as 2, whose partner $-2$ is not in $\mathbb{N}_0$. The conclusion is right, but the reason is wrong.
>
> 4. Yes. Closure: $1 \cdot 1 = 1$, $1 \cdot (-1) = -1$, $(-1) \cdot 1 = -1$, $(-1) \cdot (-1) = 1$, all in the set. Associative, as multiplication of numbers is. Identity: 1, in the set. Each element is its own inverse. It is also abelian.
>
> 5. Both rows: closure, associativity, identity and commutativity pass; the inverse rule fails. The missing element is $-2$ for $(\mathbb{N}_0, +)$ and $\tfrac{1}{2}$ for $(\mathbb{Z}, \cdot)$.
>
> 6. Closure, for adding two vectors. The set is the collection of vectors. Multiples staying in the collection is a second closure rule, but it is not a group rule, because scaling combines a number from outside with a vector. That second rule belongs to the [vector space](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/) structure.

## Figures

```html figure=pixels
<svg viewBox="0 0 300 294" role="img" aria-label="A 5 by 5 grid of pixel values from 0 to 9 forming a white T on black: the top row is 9 9 9 9 9 and the middle column is all 9. Column 2, holding 9, 4, 0, 0, 1, is outlined and written again as a column vector. Below, a small data set with columns age, height and weight; the age column, 25, 31, 47, is outlined as a feature vector.">
  <style>.pixels-col { fill: none; stroke: var(--accent); stroke-width: 2; } .pixels-br { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="pixels-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="8" y="18">image: 0 = black, 9 = white</text>
  <rect class="fig-box" x="8" y="28" width="26" height="26"/>
  <text class="fig-text" x="21" y="45" text-anchor="middle">9</text>
  <rect class="fig-box" x="34" y="28" width="26" height="26"/>
  <text class="fig-text" x="47" y="45" text-anchor="middle">9</text>
  <rect class="fig-box" x="60" y="28" width="26" height="26"/>
  <text class="fig-text" x="73" y="45" text-anchor="middle">9</text>
  <rect class="fig-box" x="86" y="28" width="26" height="26"/>
  <text class="fig-text" x="99" y="45" text-anchor="middle">9</text>
  <rect class="fig-box" x="112" y="28" width="26" height="26"/>
  <text class="fig-text" x="125" y="45" text-anchor="middle">9</text>
  <rect class="fig-box" x="8" y="54" width="26" height="26"/>
  <text class="fig-note" x="21" y="71" text-anchor="middle">0</text>
  <rect class="fig-box" x="34" y="54" width="26" height="26"/>
  <text class="fig-text" x="47" y="71" text-anchor="middle">4</text>
  <rect class="fig-box" x="60" y="54" width="26" height="26"/>
  <text class="fig-text" x="73" y="71" text-anchor="middle">9</text>
  <rect class="fig-box" x="86" y="54" width="26" height="26"/>
  <text class="fig-text" x="99" y="71" text-anchor="middle">4</text>
  <rect class="fig-box" x="112" y="54" width="26" height="26"/>
  <text class="fig-note" x="125" y="71" text-anchor="middle">0</text>
  <rect class="fig-box" x="8" y="80" width="26" height="26"/>
  <text class="fig-note" x="21" y="97" text-anchor="middle">0</text>
  <rect class="fig-box" x="34" y="80" width="26" height="26"/>
  <text class="fig-note" x="47" y="97" text-anchor="middle">0</text>
  <rect class="fig-box" x="60" y="80" width="26" height="26"/>
  <text class="fig-text" x="73" y="97" text-anchor="middle">9</text>
  <rect class="fig-box" x="86" y="80" width="26" height="26"/>
  <text class="fig-note" x="99" y="97" text-anchor="middle">0</text>
  <rect class="fig-box" x="112" y="80" width="26" height="26"/>
  <text class="fig-note" x="125" y="97" text-anchor="middle">0</text>
  <rect class="fig-box" x="8" y="106" width="26" height="26"/>
  <text class="fig-note" x="21" y="123" text-anchor="middle">0</text>
  <rect class="fig-box" x="34" y="106" width="26" height="26"/>
  <text class="fig-note" x="47" y="123" text-anchor="middle">0</text>
  <rect class="fig-box" x="60" y="106" width="26" height="26"/>
  <text class="fig-text" x="73" y="123" text-anchor="middle">9</text>
  <rect class="fig-box" x="86" y="106" width="26" height="26"/>
  <text class="fig-note" x="99" y="123" text-anchor="middle">0</text>
  <rect class="fig-box" x="112" y="106" width="26" height="26"/>
  <text class="fig-note" x="125" y="123" text-anchor="middle">0</text>
  <rect class="fig-box" x="8" y="132" width="26" height="26"/>
  <text class="fig-note" x="21" y="149" text-anchor="middle">0</text>
  <rect class="fig-box" x="34" y="132" width="26" height="26"/>
  <text class="fig-text" x="47" y="149" text-anchor="middle">1</text>
  <rect class="fig-box" x="60" y="132" width="26" height="26"/>
  <text class="fig-text" x="73" y="149" text-anchor="middle">9</text>
  <rect class="fig-box" x="86" y="132" width="26" height="26"/>
  <text class="fig-text" x="99" y="149" text-anchor="middle">1</text>
  <rect class="fig-box" x="112" y="132" width="26" height="26"/>
  <text class="fig-note" x="125" y="149" text-anchor="middle">0</text>
  <rect class="pixels-col" x="35" y="29" width="24" height="128" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M144 93.0 H172" marker-end="url(#pixels-arrow)"/>
  <path class="pixels-br" d="M196 30 h-6 V156 h6 M224 30 h6 V156 h-6"/>
  <text class="fig-text" x="210" y="45" text-anchor="middle">9</text>
  <text class="fig-text" x="210" y="71" text-anchor="middle">4</text>
  <text class="fig-text" x="210" y="97" text-anchor="middle">0</text>
  <text class="fig-text" x="210" y="123" text-anchor="middle">0</text>
  <text class="fig-text" x="210" y="149" text-anchor="middle">1</text>
  <text class="fig-note" x="236" y="91">column 2</text>
  <text class="fig-note" x="236" y="107">a vector</text>
  <path class="fig-line" d="M8 172 H292"/>
  <text class="fig-note" x="8" y="192">a data set:</text>
  <text class="fig-text" x="118" y="192" text-anchor="middle">age</text>
  <text class="fig-text" x="118" y="214" text-anchor="middle">25</text>
  <text class="fig-text" x="118" y="232" text-anchor="middle">31</text>
  <text class="fig-text" x="118" y="250" text-anchor="middle">47</text>
  <text class="fig-note" x="178" y="192" text-anchor="middle">height</text>
  <text class="fig-note" x="178" y="214" text-anchor="middle">170</text>
  <text class="fig-note" x="178" y="232" text-anchor="middle">162</text>
  <text class="fig-note" x="178" y="250" text-anchor="middle">181</text>
  <text class="fig-note" x="246" y="192" text-anchor="middle">weight</text>
  <text class="fig-note" x="246" y="214" text-anchor="middle">68</text>
  <text class="fig-note" x="246" y="232" text-anchor="middle">55</text>
  <text class="fig-note" x="246" y="250" text-anchor="middle">90</text>
  <path class="fig-line" d="M90 199 H292"/>
  <rect class="pixels-col" x="94" y="178" width="48" height="84" rx="4" pointer-events="none"/>
  <text class="fig-text" x="118" y="284" text-anchor="middle">feature vector</text>
</svg>
```

```html figure=closure
<svg viewBox="0 0 300 260" role="img" aria-label="Three number lines from minus 8 to 18, with the counting numbers N shaded from 1 upward. Panel 1: 11 plus 5 equals 16, marked inside N. Panel 2: 11 minus 5 equals 6, inside N, and 5 minus 11 equals minus 6, marked outside N. Panel 3: 2 minus 2 equals 0, marked outside N, just left of where N starts.">
  <style>.closure-set { fill: var(--surface); stroke: var(--line); } .closure-in { fill: var(--accent); } .closure-out { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">1  11 + 5 = 16</text>
  <rect class="closure-set" x="106" y="50" width="178" height="12" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M20 56 H280"/>
  <path class="fig-line" d="M20 54 v4 M30 54 v4 M40 54 v4 M50 54 v4 M60 54 v4 M70 54 v4 M80 54 v4 M90 54 v4 M100 54 v4 M110 54 v4 M120 54 v4 M130 54 v4 M140 54 v4 M150 54 v4 M160 54 v4 M170 54 v4 M180 54 v4 M190 54 v4 M200 54 v4 M210 54 v4 M220 54 v4 M230 54 v4 M240 54 v4 M250 54 v4 M260 54 v4 M270 54 v4 M280 54 v4"/>
  <text class="fig-note" x="280" y="74" text-anchor="end">N</text>
  <text class="fig-note" x="100" y="74" text-anchor="middle">0</text>
  <circle class="closure-in" cx="260" cy="56" r="4.5"/>
  <text class="fig-note" x="260" y="42" text-anchor="middle">in N</text>
  <text class="fig-text" x="260" y="74" text-anchor="middle">16</text>
  <path class="fig-line" d="M8 84 H292"/>
  <text class="fig-text" x="8" y="104">2  11 − 5, 5 − 11</text>
  <rect class="closure-set" x="106" y="138" width="178" height="12" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M20 144 H280"/>
  <path class="fig-line" d="M20 142 v4 M30 142 v4 M40 142 v4 M50 142 v4 M60 142 v4 M70 142 v4 M80 142 v4 M90 142 v4 M100 142 v4 M110 142 v4 M120 142 v4 M130 142 v4 M140 142 v4 M150 142 v4 M160 142 v4 M170 142 v4 M180 142 v4 M190 142 v4 M200 142 v4 M210 142 v4 M220 142 v4 M230 142 v4 M240 142 v4 M250 142 v4 M260 142 v4 M270 142 v4 M280 142 v4"/>
  <text class="fig-note" x="280" y="162" text-anchor="end">N</text>
  <text class="fig-note" x="100" y="162" text-anchor="middle">0</text>
  <circle class="closure-in" cx="160" cy="144" r="4.5"/>
  <text class="fig-note" x="160" y="130" text-anchor="middle">in N</text>
  <text class="fig-text" x="160" y="162" text-anchor="middle">6</text>
  <circle class="closure-out" cx="40" cy="144" r="4.5"/>
  <text class="fig-text" x="40" y="130" text-anchor="middle">not in N</text>
  <text class="fig-text" x="40" y="162" text-anchor="middle">−6</text>
  <path class="fig-line" d="M8 172 H292"/>
  <text class="fig-text" x="8" y="192">3  2 − 2 = 0</text>
  <rect class="closure-set" x="106" y="226" width="178" height="12" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M20 232 H280"/>
  <path class="fig-line" d="M20 230 v4 M30 230 v4 M40 230 v4 M50 230 v4 M60 230 v4 M70 230 v4 M80 230 v4 M90 230 v4 M100 230 v4 M110 230 v4 M120 230 v4 M130 230 v4 M140 230 v4 M150 230 v4 M160 230 v4 M170 230 v4 M180 230 v4 M190 230 v4 M200 230 v4 M210 230 v4 M220 230 v4 M230 230 v4 M240 230 v4 M250 230 v4 M260 230 v4 M270 230 v4 M280 230 v4"/>
  <text class="fig-note" x="280" y="250" text-anchor="end">N</text>
  <circle class="closure-out" cx="100" cy="232" r="4.5"/>
  <text class="fig-text" x="100" y="218" text-anchor="middle">not in N</text>
  <text class="fig-text" x="100" y="250" text-anchor="middle">0</text>
</svg>
```

```html figure=assoc
<svg viewBox="0 0 300 206" role="img" aria-label="Two panels, each working the same three numbers with the brackets in two places. Addition: (2 + 3) + 4 is 5 + 4, which is 9, and 2 + (3 + 4) is 2 + 7, which is 9: the same. Subtraction: (8 minus 3) minus 2 is 5 minus 2, which is 3, and 8 minus (3 minus 2) is 8 minus 1, which is 7: different.">
  <style>.assoc-hl { fill: var(--surface); stroke: var(--accent); } .assoc-res { fill: none; stroke: var(--line); }</style>
  <text class="fig-text" x="8" y="16">1  addition</text>
  <rect class="assoc-hl" x="25" y="28" width="52.2" height="17" rx="4" pointer-events="none"/>
  <text class="fig-note" x="28" y="40">(2 + 3) + 4</text>
  <text class="fig-note" x="28" y="62">5 + 4</text>
  <rect class="assoc-res" x="24" y="72" width="14.6" height="17" rx="4" pointer-events="none"/>
  <text class="fig-text" x="28" y="84">9</text>
  <rect class="assoc-hl" x="193.4" y="28" width="52.2" height="17" rx="4" pointer-events="none"/>
  <text class="fig-note" x="170" y="40">2 + (3 + 4)</text>
  <text class="fig-note" x="170" y="62">2 + 7</text>
  <rect class="assoc-res" x="166" y="72" width="14.6" height="17" rx="4" pointer-events="none"/>
  <text class="fig-text" x="170" y="84">9</text>
  <text class="fig-text" x="292" y="84" text-anchor="end">same</text>
  <path class="fig-line" d="M8 98 H292"/>
  <text class="fig-text" x="8" y="120">2  subtraction</text>
  <rect class="assoc-hl" x="25" y="132" width="52.2" height="17" rx="4" pointer-events="none"/>
  <text class="fig-note" x="28" y="144">(8 − 3) − 2</text>
  <text class="fig-note" x="28" y="166">5 − 2</text>
  <rect class="assoc-res" x="24" y="176" width="14.6" height="17" rx="4" pointer-events="none"/>
  <text class="fig-text" x="28" y="188">3</text>
  <rect class="assoc-hl" x="193.4" y="132" width="52.2" height="17" rx="4" pointer-events="none"/>
  <text class="fig-note" x="170" y="144">8 − (3 − 2)</text>
  <text class="fig-note" x="170" y="166">8 − 1</text>
  <rect class="assoc-res" x="166" y="176" width="14.6" height="17" rx="4" pointer-events="none"/>
  <text class="fig-text" x="170" y="188">7</text>
  <text class="fig-text" x="292" y="188" text-anchor="end">differ</text>
</svg>
```

```html figure=swap
<svg viewBox="0 0 300 162" role="img" aria-label="Two panels, each combining two numbers in both orders. Addition: minus 10 plus 2 is minus 8, and 2 plus minus 10 is minus 8: the same. Subtraction: 5 minus 3 is 2, and 3 minus 5 is minus 2: different.">
  <style>.swap-res { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-text" x="8" y="16">1  addition</text>
  <text class="fig-note" x="28" y="40">−10 + 2</text>
  <rect class="swap-res" x="24" y="50" width="21.2" height="17" rx="4" pointer-events="none"/>
  <text class="fig-text" x="28" y="62">−8</text>
  <text class="fig-note" x="170" y="40">2 + (−10)</text>
  <rect class="swap-res" x="166" y="50" width="21.2" height="17" rx="4" pointer-events="none"/>
  <text class="fig-text" x="170" y="62">−8</text>
  <text class="fig-text" x="292" y="62" text-anchor="end">same</text>
  <path class="fig-line" d="M8 76 H292"/>
  <text class="fig-text" x="8" y="98">2  subtraction</text>
  <text class="fig-note" x="28" y="122">5 − 3</text>
  <rect class="swap-res" x="24" y="132" width="14.6" height="17" rx="4" pointer-events="none"/>
  <text class="fig-text" x="28" y="144">2</text>
  <text class="fig-note" x="170" y="122">3 − 5</text>
  <rect class="swap-res" x="166" y="132" width="21.2" height="17" rx="4" pointer-events="none"/>
  <text class="fig-text" x="170" y="144">−2</text>
  <text class="fig-text" x="292" y="144" text-anchor="end">differ</text>
</svg>
```

```html figure=zplus
<svg viewBox="0 0 300 230" role="img" aria-label="Five rows, one per rule, for the integers under addition. Closure: minus 3 plus 5 is 2, an integer. Associativity: (a + b) + c equals a + (b + c). Identity: e is 0, which is in Z, and minus 7 plus 0 is minus 7. Inverse: 2 plus minus 2 is 0, and minus a is in Z for every a. Commutativity: a + b equals b + a. Every row has a tick.">
  <style>.zplus-ok { fill: var(--surface); stroke: var(--accent); } .zplus-tick { fill: none; stroke: var(--accent); stroke-width: 2; }</style>
  <text class="fig-text" x="8" y="18">1  closure</text>
  <text class="fig-text" x="292" y="18" text-anchor="end">−3 + 5 = 2</text>
  <text class="fig-note" x="8" y="36">a + b is an integer</text>
  <rect class="zplus-ok" x="270" y="22" width="22" height="18" rx="4" pointer-events="none"/>
  <path class="zplus-tick" d="M276 32 l3.5 3.5 l6.5 -8"/>
  <path class="fig-line" d="M8 46 H292"/>
  <text class="fig-text" x="8" y="64">2  associative</text>
  <text class="fig-note" x="8" y="82">(a + b) + c = a + (b + c)</text>
  <rect class="zplus-ok" x="270" y="68" width="22" height="18" rx="4" pointer-events="none"/>
  <path class="zplus-tick" d="M276 78 l3.5 3.5 l6.5 -8"/>
  <path class="fig-line" d="M8 92 H292"/>
  <text class="fig-text" x="8" y="110">3  identity</text>
  <text class="fig-text" x="292" y="110" text-anchor="end">−7 + 0 = −7</text>
  <text class="fig-note" x="8" y="128">e = 0, and 0 is in Z</text>
  <rect class="zplus-ok" x="270" y="114" width="22" height="18" rx="4" pointer-events="none"/>
  <path class="zplus-tick" d="M276 124 l3.5 3.5 l6.5 -8"/>
  <path class="fig-line" d="M8 138 H292"/>
  <text class="fig-text" x="8" y="156">4  inverse</text>
  <text class="fig-text" x="292" y="156" text-anchor="end">2 + (−2) = 0</text>
  <text class="fig-note" x="8" y="174">−a is in Z for every a</text>
  <rect class="zplus-ok" x="270" y="160" width="22" height="18" rx="4" pointer-events="none"/>
  <path class="zplus-tick" d="M276 170 l3.5 3.5 l6.5 -8"/>
  <path class="fig-line" d="M8 184 H292"/>
  <text class="fig-text" x="8" y="202">5  commutative</text>
  <text class="fig-note" x="8" y="220">a + b = b + a</text>
  <rect class="zplus-ok" x="270" y="206" width="22" height="18" rx="4" pointer-events="none"/>
  <path class="zplus-tick" d="M276 216 l3.5 3.5 l6.5 -8"/>
</svg>
```

```html figure=zmul
<svg viewBox="0 0 300 184" role="img" aria-label="Four rows for the integers under multiplication. Closure: minus 6 times 3 is minus 18, an integer. Associativity: (a times b) times c equals a times (b times c). The first three rows have a tick. Identity: e is 1, which is in Z. Inverse: 2 times a question mark equals 1, left for the reader.">
  <style>.zmul-ok { fill: var(--surface); stroke: var(--accent); } .zmul-tick { fill: none; stroke: var(--accent); stroke-width: 2; } .zmul-q { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="18">1  closure</text>
  <text class="fig-text" x="292" y="18" text-anchor="end">(−6) · 3 = −18</text>
  <text class="fig-note" x="8" y="36">a · b is an integer</text>
  <rect class="zmul-ok" x="270" y="22" width="22" height="18" rx="4" pointer-events="none"/>
  <path class="zmul-tick" d="M276 32 l3.5 3.5 l6.5 -8"/>
  <path class="fig-line" d="M8 46 H292"/>
  <text class="fig-text" x="8" y="64">2  associative</text>
  <text class="fig-note" x="8" y="82">(a · b) · c = a · (b · c)</text>
  <rect class="zmul-ok" x="270" y="68" width="22" height="18" rx="4" pointer-events="none"/>
  <path class="zmul-tick" d="M276 78 l3.5 3.5 l6.5 -8"/>
  <path class="fig-line" d="M8 92 H292"/>
  <text class="fig-text" x="8" y="110">3  identity</text>
  <text class="fig-text" x="292" y="110" text-anchor="end">−7 · 1 = −7</text>
  <text class="fig-note" x="8" y="128">e = 1, and 1 is in Z</text>
  <rect class="zmul-ok" x="270" y="114" width="22" height="18" rx="4" pointer-events="none"/>
  <path class="zmul-tick" d="M276 124 l3.5 3.5 l6.5 -8"/>
  <path class="fig-line" d="M8 138 H292"/>
  <text class="fig-text" x="8" y="156">4  inverse</text>
  <text class="fig-text" x="292" y="156" text-anchor="end">2 · ? = 1</text>
  <text class="fig-note" x="8" y="174">is the partner in Z?</text>
  <rect class="zmul-q" x="256" y="144" width="12.6" height="17" rx="4" pointer-events="none"/>
  <text class="fig-text" x="292" y="174" text-anchor="end">your turn</text>
</svg>
```

```html figure=inverse
<svg viewBox="0 0 300 194" role="img" aria-label="Two number lines from minus 5 to 5, with 2 joined by an arc to minus 2, 3 joined to minus 3, and a loop from 0 to itself. Panel 1: the integers Z cover the whole line, so every partner is in the set. Panel 2: N0 covers only 0 and the positive numbers, so minus 2 and minus 3 are marked outside the set; only 0 has its partner, itself.">
  <style>.inverse-set { fill: var(--surface); stroke: var(--line); } .inverse-in { fill: var(--accent); } .inverse-out { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">1  in Z</text>
  <rect class="inverse-set" x="16" y="56" width="268" height="12" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M20 62 H280"/>
  <path class="fig-line" d="M20 60 v4 M46 60 v4 M72 60 v4 M98 60 v4 M124 60 v4 M150 60 v4 M176 60 v4 M202 60 v4 M228 60 v4 M254 60 v4 M280 60 v4"/>
  <path class="fig-line" d="M147 57 C138 36 162 36 153 57"/>
  <path class="fig-line" d="M98 57 Q150 18 202 57"/>
  <path class="fig-line" d="M72 57 Q150 -6 228 57"/>
  <circle class="inverse-in" cx="72" cy="62" r="4.5"/>
  <text class="fig-note" x="72" y="80" text-anchor="middle">−3</text>
  <circle class="inverse-in" cx="98" cy="62" r="4.5"/>
  <text class="fig-note" x="98" y="80" text-anchor="middle">−2</text>
  <circle class="inverse-in" cx="150" cy="62" r="4.5"/>
  <text class="fig-note" x="150" y="80" text-anchor="middle">0</text>
  <circle class="inverse-in" cx="202" cy="62" r="4.5"/>
  <text class="fig-note" x="202" y="80" text-anchor="middle">2</text>
  <circle class="inverse-in" cx="228" cy="62" r="4.5"/>
  <text class="fig-note" x="228" y="80" text-anchor="middle">3</text>
  <path class="fig-line" d="M8 88 H292"/>
  <text class="fig-text" x="8" y="104">2  in N<tspan dy="3">0</tspan></text>
  <rect class="inverse-set" x="146" y="144" width="138" height="12" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M20 150 H280"/>
  <path class="fig-line" d="M20 148 v4 M46 148 v4 M72 148 v4 M98 148 v4 M124 148 v4 M150 148 v4 M176 148 v4 M202 148 v4 M228 148 v4 M254 148 v4 M280 148 v4"/>
  <path class="fig-line" d="M147 145 C138 124 162 124 153 145"/>
  <path class="fig-line" d="M98 145 Q150 106 202 145"/>
  <path class="fig-line" d="M72 145 Q150 82 228 145"/>
  <circle class="inverse-out" cx="72" cy="150" r="4.5"/>
  <text class="fig-text" x="72" y="168" text-anchor="middle">−3</text>
  <circle class="inverse-out" cx="98" cy="150" r="4.5"/>
  <text class="fig-text" x="98" y="168" text-anchor="middle">−2</text>
  <circle class="inverse-in" cx="150" cy="150" r="4.5"/>
  <text class="fig-note" x="150" y="168" text-anchor="middle">0</text>
  <circle class="inverse-in" cx="202" cy="150" r="4.5"/>
  <text class="fig-note" x="202" y="168" text-anchor="middle">2</text>
  <circle class="inverse-in" cx="228" cy="150" r="4.5"/>
  <text class="fig-note" x="228" y="168" text-anchor="middle">3</text>
  <text class="fig-text" x="85.0" y="184" text-anchor="middle">not in N<tspan dy="3">0</tspan></text>
</svg>
```

```html figure=grid
<svg viewBox="0 0 300 190" role="img" aria-label="A grid with four structures as rows and the five rules as columns. N with plus: ticks for closure, associativity and abelian; the identity cell is boxed with 0, the missing element; the inverse cell is boxed with no e, since there is no identity. N0 with plus: ticks except the inverse, boxed with minus 2. Z with plus: a tick in every column. Z with times: ticks except the inverse, boxed with one half.">
  <style>.grid-fail { fill: var(--surface); stroke: var(--accent); } .grid-tick { fill: none; stroke: var(--muted); stroke-width: 1.5; }</style>
  <text class="fig-note" x="88.5" y="16" text-anchor="middle">closure</text>
  <text class="fig-note" x="133.5" y="32" text-anchor="middle">assoc.</text>
  <text class="fig-note" x="178.5" y="16" text-anchor="middle">identity</text>
  <text class="fig-note" x="223.5" y="32" text-anchor="middle">inverse</text>
  <text class="fig-note" x="268.5" y="16" text-anchor="middle">abelian</text>
  <path class="fig-line" d="M8 40 H292"/>
  <text class="fig-text" x="8" y="62">N, +</text>
  <path class="grid-tick" d="M83.5 58 l3.5 3.5 l6.5 -8"/>
  <path class="grid-tick" d="M128.5 58 l3.5 3.5 l6.5 -8"/>
  <rect class="grid-fail" x="157.5" y="46" width="42" height="24" rx="4" pointer-events="none"/>
  <text class="fig-text" x="178.5" y="62" text-anchor="middle">0</text>
  <rect class="grid-fail" x="202.5" y="46" width="42" height="24" rx="4" pointer-events="none"/>
  <text class="fig-text" x="223.5" y="62" text-anchor="middle">no e</text>
  <path class="grid-tick" d="M263.5 58 l3.5 3.5 l6.5 -8"/>
  <path class="fig-line" d="M8 76 H292"/>
  <text class="fig-text" x="8" y="98">N<tspan dy="3">0</tspan><tspan dy="-3">, +</tspan></text>
  <path class="grid-tick" d="M83.5 94 l3.5 3.5 l6.5 -8"/>
  <path class="grid-tick" d="M128.5 94 l3.5 3.5 l6.5 -8"/>
  <path class="grid-tick" d="M173.5 94 l3.5 3.5 l6.5 -8"/>
  <rect class="grid-fail" x="202.5" y="82" width="42" height="24" rx="4" pointer-events="none"/>
  <text class="fig-text" x="223.5" y="98" text-anchor="middle">−2</text>
  <path class="grid-tick" d="M263.5 94 l3.5 3.5 l6.5 -8"/>
  <path class="fig-line" d="M8 112 H292"/>
  <text class="fig-text" x="8" y="134">Z, +</text>
  <path class="grid-tick" d="M83.5 130 l3.5 3.5 l6.5 -8"/>
  <path class="grid-tick" d="M128.5 130 l3.5 3.5 l6.5 -8"/>
  <path class="grid-tick" d="M173.5 130 l3.5 3.5 l6.5 -8"/>
  <path class="grid-tick" d="M218.5 130 l3.5 3.5 l6.5 -8"/>
  <path class="grid-tick" d="M263.5 130 l3.5 3.5 l6.5 -8"/>
  <path class="fig-line" d="M8 148 H292"/>
  <text class="fig-text" x="8" y="170">Z, ·</text>
  <path class="grid-tick" d="M83.5 166 l3.5 3.5 l6.5 -8"/>
  <path class="grid-tick" d="M128.5 166 l3.5 3.5 l6.5 -8"/>
  <path class="grid-tick" d="M173.5 166 l3.5 3.5 l6.5 -8"/>
  <rect class="grid-fail" x="202.5" y="154" width="42" height="24" rx="4" pointer-events="none"/>
  <text class="fig-text" x="223.5" y="170" text-anchor="middle">1/2</text>
  <path class="grid-tick" d="M263.5 166 l3.5 3.5 l6.5 -8"/>
</svg>
```
