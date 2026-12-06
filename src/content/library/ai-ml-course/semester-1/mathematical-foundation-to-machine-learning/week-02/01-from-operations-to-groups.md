---
title: "[Draft] Binary operations and groups"
date: 2026-11-15
description: "What a binary operation is and when a set is closed under it, the four rules that make a set with one operation a group, the fifth rule that makes it abelian, and how to check all five on the integers and the counting numbers."
---

A group is a set with one operation that obeys four rules: combining two elements gives an element of the set, brackets can be moved, one element changes nothing, and every element can be undone. Machine learning needs these rules because a data set is a matrix whose columns are vectors, and models add columns and scale them. The rules that make adding and scaling vectors safe are called a vector space ([Vector spaces: the eight rules](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/)), and five of them make an abelian group.

## An image is a matrix of vectors

An image is a grid of pixels, the smallest dots a picture is made of. In a black and white picture each pixel is one number for its shade. On a scale from 0 to 9, 0 is pure black, 9 is pure white, and the numbers between are greys. Stored pictures use 0 to 1 or 0 to 255, in black and white as in colour; the short scale keeps the numbers small here.

```figure
pixels
A white T on a black background, written as numbers. Each column of the grid is a list of numbers, a vector. In a data set each column is a feature, and the column is its feature vector.
```

Any data set kept in rows and columns is a matrix in the same way. Each column is a [feature](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/), one thing recorded about every row, and the column of numbers is called a **feature vector**. A redundant feature can be worked out from other columns, so it adds nothing ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)). Finding such columns is done with the ideas of the coming posts: linear independence (post 04 of this week) and basis (post 05).

A vector space is a set where vectors live, with rules for adding two of them and for scaling one by a number. The rules guarantee that a sum of two columns is again a column of the same kind, that the order of adding makes no difference, and that each step can be undone. The rules for adding alone are the rules of an abelian group.

## A binary operation, and closure

An operation takes two elements and gives one: $a + b$, $a \cdot b$, $a - b$. The two inputs are its **operands**. To speak about every operation at once, write it as $\otimes$, said "circle cross". It stands for an operation the way $x$ stands for a number: addition, subtraction, multiplication, division, raising to a power, or any other.

An operation is a **binary operation on a set** $S$ when combining any two elements of $S$ gives an element of $S$ again. The set is then **closed** under the operation, and the rule is called **closure**:

$$
a, b \in S \;\Rightarrow\; a \otimes b \in S
$$

$\in$ is said "is in" and means "is an element of". $\Rightarrow$ is said "implies": if the left side is true, so is the right.

The examples use the counting numbers, $\mathbb{N} = \{1, 2, 3, \dots\}$, the natural numbers. In these notes 0 is not a natural number. Addition is a binary operation on $\mathbb{N}$. Before looking at the figure, decide whether subtraction is one too.

```figure
closure
Each panel combines two counting numbers and marks where the result lands. 11 + 5 = 16 stays in N. 11 − 5 = 6 stays in, but 5 − 11 = −6 lands outside. 2 + 2 = 4 stays in, but 2 − 2 = 0 lands outside.
```

Subtraction is not a binary operation on $\mathbb{N}$. That $11 - 5$ lands inside does not save it, because closure asks for every pair, and $5 - 11 = -6 \notin \mathbb{N}$ is one pair that fails ($\notin$ is said "is not in"). Every rule below is checked the same way: to show that a rule holds, the reason must cover every element; to show that it fails, one counterexample is enough.

Week 1 described a vector as an object whose sums and multiples stay of the same kind ([What a vector is](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/)). That was closure, said informally. Post 02 makes it exact for vectors.

## A structure: a set with an operation

A set together with one or more operations on it is a **structure**, written as a pair: $(\mathbb{N}, +)$ is the counting numbers with addition. The same set with another operation is another structure, and can give another answer, as exercises 1 and 3 show for the integers $\mathbb{Z}$ with addition, $(\mathbb{Z}, +)$, and with multiplication, $(\mathbb{Z}, \cdot)$. That is why a question about a structure always names its operation. The dot in $(\mathbb{Z}, \cdot)$ means multiplication. A vector space is a structure with two operations, adding vectors and scaling them.

## A group: four rules

A set with an operation is called a **group** only when it satisfies four rules. Groups come before vector spaces because a vector space is defined through them. They are also used in several areas of computer science, most of all cryptography, and in computer graphics.

Let $G$ be a set with at least one element ($G \neq \{\}$) and $\otimes$ an operation on it. The first rule is closure, as above:

$$
a, b \in G \;\Rightarrow\; a \otimes b \in G
$$

### Rule 2: associativity

The second rule says that when three elements are combined, it does not matter which neighbouring pair is combined first:

$$
(a \otimes b) \otimes c = a \otimes (b \otimes c) \quad \text{for all } a, b, c \in G
$$

Associativity moves the brackets and keeps the order: $a$, then $b$, then $c$, on both sides.

```figure
assoc
The same three numbers, combined with the brackets in two places. With addition both groupings give 9. With subtraction they give 3 and 7, so subtraction is not associative.
```

Because addition is associative, a long sum needs no brackets: $2 + 3 + 4$ means the same whichever neighbouring pair is added first.

### Rule 3: the identity element

Before reading on, find the number that can be added to any $a$ without changing it, and the number that can multiply any $a$ without changing it.

> **Answers.**
>
> 0 for addition, since $a + 0 = a$, and 1 for multiplication, since $a \cdot 1 = a$.

Such an element is the **identity element**, also called the **neutral element**, and is written $e$:

$$
\exists\, e \in G : \quad a \otimes e = e \otimes a = a \quad \forall a \in G
$$

$\exists$ is said "there exists" (week 1, post 04) and $\forall$ is said "for all". Each part of the rule has a job:

- $e \in G$: the identity must be an element of the set itself.
- $\forall a$: one and the same $e$ works for every element. A set and its operation fix $e$; it is not chosen: 0 for addition and 1 for multiplication.
- $a \otimes e = e \otimes a$: it works on both sides. For addition and multiplication of numbers one side is enough, since order makes no difference; for other operations both sides must be checked.

$(\mathbb{N}, +)$ fails this rule. The only number that leaves every $a$ unchanged under addition is 0, and $0 \notin \mathbb{N}$.

### Rule 4: the inverse element

The fourth rule says that every element can be undone: for each element there is a partner that combines with it to give the identity.

$$
\forall a \in G \;\; \exists\, b \in G : \quad a \otimes b = b \otimes a = e
$$

$b$ is called the **inverse** of $a$. Under addition the identity is 0, so the inverse of 2 is $-2$, since $2 + (-2) = 0$, and the inverse of 3 is $-3$. Each element has its own inverse, while one identity serves all of them. Like the identity, the inverse must be an element of $G$, and it works on both sides.

A structure $(G, \otimes)$ that satisfies rules 1 to 4 is a **group**.

## The abelian rule

A fifth rule says that the order of the two operands does not matter:

$$
a \otimes b = b \otimes a \quad \forall a, b \in G
$$

This is the **commutative** property, and a group that also satisfies it is an **abelian group**.

```figure
swap
Swapping the two operands. With addition both orders give −8. With subtraction 5 − 3 = 2 and 3 − 5 = −2, so subtraction is not commutative.
```

Commutativity and associativity are separate rules. Associativity moves brackets with the order kept; commutativity swaps the order. An operation can have one without the other: joining strings is associative, since `("a" + "b") + "c"` and `"a" + ("b" + "c")` are both `"abc"`, but `"a" + "b"` is `"ab"` while `"b" + "a"` is `"ba"`. Multiplying matrices also changes with the order (post 02 of this week).

To show that a structure is an abelian group, check all five rules, each with its reason. To show that it is not a group, give one counterexample to the first rule that fails.

## Exercise 1: the integers under addition

The integers are $\mathbb{Z} = \{\dots, -3, -2, -1, 0, 1, 2, 3, \dots\}$: the negative whole numbers, zero and the positive ones. The task is to show that $(\mathbb{Z}, +)$ is an abelian group, which means checking all five rules.

```figure
zplus
The five rules checked for the integers under addition. Each row gives the general reason, and some an example; rules 2 and 5 were worked with numbers above. All five hold.
```

The examples only illustrate; the reasons are general. The sum of two integers is an integer, adding is associative and commutative for every integer, 0 is an integer, and for every integer $a$ its negative $-a$ is an integer too: $-2$ for 2, and 3 for $-3$, since $-3 + 3 = 0$. So $(\mathbb{Z}, +)$ is an abelian group.

One question on step 4: $a + (-a) = 0$ is true for any number $a$. Why does the step also check that $-a$ is in $\mathbb{Z}$?

> **Answers.**
>
> The rule asks for an inverse inside the set: the sum must be 0 and the partner must be an element of $G$.

## Exercise 2: zero and the counting numbers under addition

The next structure adds 0 to the counting numbers: $\mathbb{N}_0 = \{0, 1, 2, \dots\}$, said "N nought", with addition. Before reading on, find the first of the four rules that $(\mathbb{N}_0, +)$ fails.

> **Answers.**
>
> Closure and associativity hold for the same reasons as for $\mathbb{Z}$: the sum of two numbers from $\mathbb{N}_0$ is in $\mathbb{N}_0$, and adding is associative. The identity is 0, and now $0 \in \mathbb{N}_0$, so rule 3 holds. Rule 4 fails.

```figure
inverse
Each number paired with its inverse under addition, on the same number line. In Z every partner is in the set. In N0 only 0 is: it is its own inverse, since 0 + 0 = 0, while the partners of 2 and 3 lie outside.
```

The inverse of 2 would be $-2$, and $-2 \notin \mathbb{N}_0$. The same holds for every element except 0, and one element without an inverse is already enough: $(\mathbb{N}_0, +)$ is not a group. Rule 5 needs no check, since a structure that is not a group cannot be an abelian group.

## Exercise 3: the integers under multiplication

The last structure is $(\mathbb{Z}, \cdot)$, the integers with multiplication. The first three rules are done in the figure. Finish rule 4 before opening the answer: which integer $b$ gives $2 \cdot b = 1$?

```figure
zmul
Rules 1 to 3 hold for the integers under multiplication; the identity is now 1. Rule 4 is left to you: find the partner of 2.
```

> **Answers.**
>
> In general the partner of $a$ would be $\tfrac1a$, since $a \cdot \tfrac1a = 1$; for 2 that is $\tfrac12$, and $\tfrac12 \notin \mathbb{Z}$. So 2 has no inverse in $\mathbb{Z}$, rule 4 fails, and $(\mathbb{Z}, \cdot)$ is not a group. Some integers do have one: 1 and $-1$ are each their own inverse, since $1 \cdot 1 = 1$ and $(-1) \cdot (-1) = 1$. 0 has none at all, since $0 \cdot b = 0$ for every $b$. One element without an inverse is enough.

## Four structures side by side

The four structures met so far differ in one thing at a time: $\mathbb{N}$ gains 0, then the negative numbers, then the operation changes. Before looking, say for each one which rule fails first.

```figure
grid
The five rules for four structures. A failing cell shows the element missing from the set, or "no e" where there is no identity to aim for. Only (Z, +) passes all five.
```

Adding 0 to $\mathbb{N}$ supplies the identity, and adding the negative numbers supplies the inverses. Changing the operation to multiplication moves the identity to 1, and the inverses would then be fractions, which $\mathbb{Z}$ does not hold. All four structures are commutative, so rule 5 never decides here; it decides only between a group and an abelian group.

## The same rules in code

In Java a group is an interface with three methods, and its rules are laws the methods must keep.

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

The return type `T` states closure, but a `long` cannot say "counting numbers only", so $(\mathbb{N}, -)$ would need a check that the result stays in the set. The laws become tests on sample elements:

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

A failed assertion is a counterexample and settles the question, as one missing inverse did in exercise 2. Passing assertions are only evidence: samples cannot cover every integer, so a proof needs a reason that holds for all elements, as in exercise 1.

## Symbols

| Symbol | Said | Means |
| --- | --- | --- |
| $\otimes$ | "circle cross" | any operation |
| $\in$, $\notin$ | "is in", "is not in" | an element of a set, or not |
| $\Rightarrow$ | "implies" | if the left holds, so does the right |
| $\forall$, $\exists$ | "for all", "there exists" | every element; at least one element |
| $(G, \otimes)$ | "G with circle cross" | a set with its operation |
| $e$ | "e" | the identity element |
| $\mathbb{N}$, $\mathbb{N}_0$ | "N", "N nought" | $1, 2, 3, \dots$; and the same with 0 |
| $\mathbb{Z}$ | "Z" | the integers, negative, zero and positive |

## What to remember

- A binary operation on a set gives an element of the same set for every pair of elements: the set is closed under it. Subtraction on $\mathbb{N}$ is not one.
- A structure is a set with its operation; the same set with another operation can give a different answer.
- A group satisfies four rules: closure, associativity (brackets move, order kept), an identity element in the set, and an inverse in the set for every element.
- One identity serves every element; each element has its own inverse. Both work on either side.
- An abelian group also satisfies $a \otimes b = b \otimes a$.
- A rule holds only with a reason that covers every element; it fails with one counterexample.
- $(\mathbb{Z}, +)$ is an abelian group. $(\mathbb{N}, +)$ has no identity, $(\mathbb{N}_0, +)$ lacks inverses, and in $(\mathbb{Z}, \cdot)$ the number 2 has no inverse.

## Test yourself

1. Is $(\mathbb{Z}, -)$, the integers with subtraction, a group? Name the first rule that fails, with a counterexample.
2. The real numbers without 0, with multiplication: give the identity, the inverse of 4, and say whether the structure is an abelian group.
3. Find the error: "$(\mathbb{N}_0, +)$ is not a group, because 0 has no inverse."
4. Is the set $\{1, -1\}$ with multiplication a group? Check all four rules.
5. Draw the checklist grid for $(\mathbb{N}_0, +)$ and $(\mathbb{Z}, \cdot)$ from memory, with the missing element in each failing cell.
6. From week 1: a vector was described as an object whose sums and multiples stay of the same kind. Which group rule is that, and what is the set?

> **Answers.**
>
> 1. No. Closure holds, since the difference of two integers is an integer. Associativity fails: $(8 - 3) - 2 = 3$ but $8 - (3 - 2) = 7$.
> 2. The identity is 1. The inverse of 4 is $\tfrac14$, since $4 \cdot \tfrac14 = 1$. Every non-zero real number $a$ has the inverse $\tfrac1a$, which is non-zero; the product of two non-zero numbers is non-zero; multiplication is associative and commutative. So it is an abelian group. Taking 0 out is what makes it work, since 0 has no inverse.
> 3. 0 does have an inverse: itself, since $0 + 0 = 0$. The elements without an inverse are all the others, such as 2, whose partner $-2$ is not in $\mathbb{N}_0$. The conclusion is right; the reason is wrong.
> 4. Yes. Closure: $1 \cdot 1 = 1$, $1 \cdot (-1) = -1$, $(-1) \cdot (-1) = 1$, all in the set. Associativity holds for multiplication of numbers. The identity is 1, which is in the set. Each element is its own inverse. It is also abelian.
> 5. $(\mathbb{N}_0, +)$: closure, associativity, identity and commutativity pass; the inverse fails, with $-2$ missing. $(\mathbb{Z}, \cdot)$: the same pattern, with $\tfrac12$ missing.
> 6. Closure, for adding two vectors: the set is the collection of vectors. Staying in the set under scaling is a second closure rule, for the outer operation of post 02.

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
  <text class="fig-text" x="8" y="98">N<tspan dy="3">0</tspan>, +</text>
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
