# Facts for "Binary operations and groups"

Fragments on purpose: facts only, no wording to reuse. All numbers exact.

## Links (full addresses, use each once or more)
- vector spaces, the eight rules, adding and scaling vectors, matrix multiplication changes with the order: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/
- linear independence: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence/
- basis: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/
- vector as something whose sums and multiples stay in its collection, closure said informally: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/
- $\exists$, "there exists", first used: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/
- feature: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/
- redundant feature: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/

## What problem this solves
- machine learning: a data set is a matrix, its columns are vectors, models add columns and scale them. need to know when that is safe
- the rules that make adding and scaling safe: a vector space (link). eight rules, five of them say: with adding alone, an abelian group. so groups first, vector spaces next
- group, in short: a set with one operation, four rules. combining two elements stays in the set; brackets can be moved; one element changes nothing; every element can be undone
- groups also used in several areas of computer science, most of all cryptography, and in computer graphics

## An image is a matrix of vectors. Figure `pixels`
- image: grid of pixels. pixel: smallest dot of a picture
- black and white picture: one number per pixel, its shade. scale here 0 to 9: 0 pure black, 9 pure white, between them greys. short scale keeps the numbers small
- stored pictures: 0 to 1, or 0 to 255, black and white and colour alike
- `pixels`: a white T on black as a 5 by 5 grid. column 2 = $(9, 4, 0, 0, 1)$, outlined, written again as a vector. below it a small data set, three rows: age 25, 31, 47; height 170, 162, 181; weight 68, 55, 90. age column outlined as a feature vector
- any data set in rows and columns: a matrix in the same way. each column a feature (link), one thing recorded about every row
- feature vector, as used here: that column of numbers. caution: many texts, and some other posts here, use "feature vector" for one row, all the features of one example
- redundant feature: can be worked out from other columns, adds nothing (link). columns that are sums of multiples of other columns: found with linear independence and basis, two later posts (links)
- vector space, roughly: a set where vectors live, with rules for adding two of them and for scaling one by a number. what the rules give: sum of two columns is a column of the same kind; order of adding makes no difference; each adding can be undone

## A binary operation, and closure. Figure `closure`
- operation: takes two elements, gives one. $a + b$, $a \cdot b$, $a - b$. the two inputs: operands
- $\otimes$, said "circle cross": stands for any operation, the way $x$ stands for any number. addition, subtraction, multiplication, division, raising to a power, any other
- binary operation on a set $S$: combining any two elements of $S$ gives an element of $S$, for every pair, in either order, the same element twice included. then $S$ is closed under the operation. the rule: closure. own block:

$$
a, b \in S \;\Rightarrow\; a \otimes b \in S
$$

- $\in$ said "is in": is an element of. $\Rightarrow$ said "implies": if the left side is true, so is the right
- $\mathbb{N} = \{1, 2, 3, \dots\}$: natural numbers, the counting numbers. in these notes 0 is not in $\mathbb{N}$ (some books put it in)
- addition on $\mathbb{N}$: binary operation. sum of two counting numbers always a counting number. $11 + 5 = 16$
- question for the reader, before the figure: is subtraction a binary operation on $\mathbb{N}$?
- no. $11 - 5 = 6$ is in, but $5 - 11 = -6 \notin \mathbb{N}$ ($\notin$ said "is not in"). closure asks for every pair, one failing pair is enough
- also $2 + 2 = 4$ is in, $2 - 2 = 0$ is not
- `closure`: three panels, number line with the part that is $\mathbb{N}$ marked. 16 lands in; 6 lands in and $-6$ outside; 0 outside
- checking any rule below, same way: holds only with a reason that covers every element. fails with one counterexample
- link to what a vector is: "sums and multiples stay in the collection" = closure, informally. made exact for vectors in the vector spaces post

## A structure
- structure: a set together with one or more operations on it. written as a pair, $(\mathbb{N}, +)$: counting numbers with addition
- same set, another operation: another structure, may give another answer. so a set alone is not enough for the question "is it a group?", the operation must be named
- to come, without giving the answers yet: $(\mathbb{Z}, +)$ and $(\mathbb{Z}, \cdot)$, the integers with addition and with multiplication. dot means multiplication
- vector space: a structure with two operations, adding vectors and scaling them

## A group: four rules
- $G$: a set with at least one element, $G \neq \{\}$. $\otimes$: an operation on it. group: all four rules hold

### closure
- as above. own block: $a, b \in G \;\Rightarrow\; a \otimes b \in G$

### associativity. Figure `assoc`
- three elements combined: which neighbouring pair goes first does not matter. brackets move, order $a$, $b$, $c$ stays. own block:

$$
\begin{aligned}
&(a \otimes b) \otimes c = a \otimes (b \otimes c) \\
&\text{for all } a, b, c \in G
\end{aligned}
$$

- addition of numbers: $(2 + 3) + 4 = 5 + 4 = 9$, $2 + (3 + 4) = 2 + 7 = 9$
- subtraction, not associative: $(8 - 3) - 2 = 5 - 2 = 3$, $8 - (3 - 2) = 8 - 1 = 7$
- `assoc`: these two cases, both groupings of each
- use: a long sum needs no brackets, $2 + 3 + 4$ the same whichever neighbouring pair is added first

### identity element
- question for the reader first: which number added to any $a$ leaves it unchanged? which number multiplied with any $a$? answer, closed aside labelled Answers.: 0, since $a + 0 = a$. 1, since $a \cdot 1 = a$
- identity element, also called neutral element, written $e$. own block:

$$
\begin{aligned}
&\exists\, e \in G \text{ such that} \\
&a \otimes e = e \otimes a = a \\
&\forall a \in G
\end{aligned}
$$

- $\exists$ said "there exists" (link), $\forall$ said "for all"
- three conditions in it: $e$ is an element of the set itself. one and the same $e$ for every $a$. works on both sides
- which element it is: fixed by the set and its operation, not chosen. 0 for addition, 1 for multiplication
- both sides: for addition and multiplication of numbers one side is enough, order makes no difference. for other operations check both. subtraction: $5 - 0 = 5$ but $0 - 5 = -5$, so 0 works on the right only
- $(\mathbb{N}, +)$ fails here: only 0 leaves every $a$ unchanged under addition, and $0 \notin \mathbb{N}$

### inverse element
- every element can be undone: a partner that combines with it to give the identity. own block:

$$
\begin{aligned}
&\forall a \in G \;\; \exists\, b \in G \text{ such that} \\
&a \otimes b = b \otimes a = e
\end{aligned}
$$

- $b$: the inverse of $a$. must be an element of $G$. works on both sides
- addition, $e = 0$: inverse of 2 is $-2$, $2 + (-2) = 0$. inverse of 3 is $-3$
- each element has its own inverse. one identity serves all. visible in the order of the symbols: $\exists\, e$ comes before $\forall a$, $\exists\, b$ comes after it
- no identity in the set: no inverse either, nothing to aim for
- $(G, \otimes)$ with all four rules: a group

## The fifth rule: abelian. Figure `swap`
- order of the two operands does not matter: commutative. own block:

$$
\begin{aligned}
&a \otimes b = b \otimes a \\
&\text{for all } a, b \in G
\end{aligned}
$$

- a group that is also commutative: abelian group
- addition: $-10 + 2 = -8$, $2 + (-10) = -8$. subtraction, not commutative: $5 - 3 = 2$, $3 - 5 = -2$
- `swap`: these two cases, both orders of each
- not the same rule as associativity: associativity moves brackets, keeps the order. commutativity swaps the order. an operation can have one without the other
- joining strings: associative, `("a" + "b") + "c"` and `"a" + ("b" + "c")` both `"abc"`. not commutative, `"a" + "b"` is `"ab"`, `"b" + "a"` is `"ba"`
- multiplying matrices: result changes with the order in general (link: vector spaces)
- to show an abelian group: all five rules, each with its reason. to show not a group: one counterexample to any one of the four rules

## First example: the integers under addition. Figure `zplus`
- $\mathbb{Z} = \{\dots, -3, -2, -1, 0, 1, 2, 3, \dots\}$: integers, the negative whole numbers, zero, the positive ones
- task: show that $(\mathbb{Z}, +)$ is an abelian group. means: check all five rules
- closure: sum of two integers is an integer. $-3 + 5 = 2$
- associativity: $(a + b) + c = a + (b + c)$ for all integers
- identity: $e = 0$, and $0 \in \mathbb{Z}$. $-7 + 0 = -7$
- inverse: for $a$ it is $-a$, and $-a \in \mathbb{Z}$ for every integer $a$. $2 + (-2) = 0$. for $-3$ it is 3, $-3 + 3 = 0$
- commutativity: $a + b = b + a$ for all integers
- result: abelian group
- numbers only illustrate, the general reasons do the proving
- `zplus`: the five rules as five rows, reason and example, all ticked
- question for the reader: $a + (-a) = 0$ is true for any number $a$. why also check that $-a$ is in $\mathbb{Z}$? answer, closed aside labelled Answers.: the rule wants the inverse inside the set. two things to check: the sum is 0, the partner is an element of $G$

## Second example: 0 and the counting numbers under addition. Figure `inverse`
- $\mathbb{N}_0 = \{0, 1, 2, \dots\}$, said "N nought": $\mathbb{N}$ with 0 added
- question for the reader, before the figure: first of the four rules that $(\mathbb{N}_0, +)$ fails? answer, closed aside labelled Answers.: inverse. closure holds, sum of two numbers of $\mathbb{N}_0$ is in $\mathbb{N}_0$. associativity holds, as for all numbers. identity holds, 0 is now in the set
- inverse of 2 would be $-2$, and $-2 \notin \mathbb{N}_0$. same for every element except 0
- 0 is its own inverse, $0 + 0 = 0$
- one element without an inverse is enough: not a group. commutativity needs no check, not a group means not an abelian group
- `inverse`: two number lines from $-5$ to 5. 2 joined to $-2$, 3 joined to $-3$, 0 to itself. in $\mathbb{Z}$ every partner is in the set, in $\mathbb{N}_0$ only the partner of 0

## Third example: the integers under multiplication. Figure `zmul`
- $(\mathbb{Z}, \cdot)$
- closure: product of two integers is an integer. $(-6) \cdot 3 = -18$
- associativity: $(a \cdot b) \cdot c = a \cdot (b \cdot c)$ for all integers
- identity: now $e = 1$, and $1 \in \mathbb{Z}$. $-7 \cdot 1 = -7$
- inverse: question for the reader, with the figure: which integer $b$ gives $2 \cdot b = 1$?
- `zmul`: the four rules as rows, first three ticked, the inverse row left open
- answer, closed aside labelled Answers., after the figure: none. for $a \neq 0$ the partner is $\tfrac1a$, since $a \cdot \tfrac1a = 1$. for 2 it is $\tfrac12$, and $\tfrac12 \notin \mathbb{Z}$. not a group
- exceptions: 1 and $-1$ are each their own inverse, $1 \cdot 1 = 1$, $(-1) \cdot (-1) = 1$. no other integer has an inverse in $\mathbb{Z}$
- 0 has none in any set of numbers: $0 \cdot b = 0$ for every $b$, never 1
- one element without an inverse is enough

## Four structures side by side. Figure `grid`
- question for the reader, before the figure: which rule fails first for each?

| structure | first failure |
| --- | --- |
| $(\mathbb{N}, +)$ | identity, 0 missing |
| $(\mathbb{N}_0, +)$ | inverse, $-2$ missing |
| $(\mathbb{Z}, +)$ | none |
| $(\mathbb{Z}, \cdot)$ | inverse, $\tfrac12$ missing |

- `grid`: four structures as rows, five rules as columns. tick, or the element missing from the set. "no e" in the inverse cell of $(\mathbb{N}, +)$: no identity to aim for. last column, "abelian": is the operation commutative
- one thing changes at a time. adding 0 to $\mathbb{N}$ brings the identity. adding the negative numbers brings the inverses. changing the operation to multiplication moves the identity to 1, and the inverses would then be fractions, not in $\mathbb{Z}$
- all four are commutative, so that rule never decides here. it only decides between a group and an abelian group

## The same rules in Java
- a group as an interface with three methods. the rules: laws the methods must keep. code, exact:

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

- return type `T` states closure. but `long` cannot say "counting numbers only": for $(\mathbb{N}, -)$ a check would be needed that the result stays in the set
- the laws as tests on sample elements. code, exact:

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

- comments in the code number the rules: rule 1 closure, rule 2 associativity, rule 3 identity, rule 4 inverse, and rule 5 commutativity in the figures. so the post numbers them the same way
- `-ea` turns assertions on, off by default
- failed assertion: a counterexample, settles it, as one missing inverse did for $(\mathbb{N}_0, +)$ (when `inverse` returns the only possible partner)
- passed assertions: evidence only. samples cannot cover every integer. a proof needs a reason that holds for all elements, as for $(\mathbb{Z}, +)$

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $\otimes$ | "circle cross": any operation |
| $\in$, $\notin$ | "is in", "is not in": an element of a set, or not |
| $\Rightarrow$ | "implies": if the left holds, so does the right |
| $\forall$, $\exists$ | "for all", "there exists": every element; at least one element |
| $(G, \otimes)$ | "G with circle cross": a set with its operation |
| $e$ | "e": the identity element |
| $\mathbb{N}$, $\mathbb{N}_0$ | "N", "N nought": $1, 2, 3, \dots$; the same with 0 |
| $\mathbb{Z}$ | "Z": the integers, negative, zero and positive |

## To remember
- binary operation on a set: gives an element of the same set for every pair. the set is closed under it. subtraction on $\mathbb{N}$ is not one
- structure: a set with its operation. same set, another operation, maybe another answer
- group, four rules: closure; associativity (brackets move, order kept); an identity in the set; an inverse in the set for every element
- one identity for all elements, each element its own inverse. both work on either side
- abelian group: a group with $a \otimes b = b \otimes a$ for all $a$, $b$
- a rule holds only with a reason covering every element, fails with one counterexample
- $(\mathbb{Z}, +)$ abelian group. $(\mathbb{N}, +)$ no identity. $(\mathbb{N}_0, +)$ lacks inverses. $(\mathbb{Z}, \cdot)$: 2 has no inverse

## Test yourself
1. is $(\mathbb{Z}, -)$, integers with subtraction, a group? first rule that fails, with a counterexample -> no. closure holds, difference of two integers is an integer. associativity fails: $(8 - 3) - 2 = 3$ but $8 - (3 - 2) = 7$
2. real numbers without 0, with multiplication: the identity? the inverse of 4? an abelian group? -> identity 1. inverse of 4 is $\tfrac14$, $4 \cdot \tfrac14 = 1$. closure: product of two non-zero real numbers is non-zero. associative and commutative, as multiplication of numbers is. every non-zero $a$ has the inverse $\tfrac1a$, itself real and non-zero. so an abelian group. taking 0 out is what makes it work, 0 has no inverse
3. find the error: "$(\mathbb{N}_0, +)$ is not a group, because 0 has no inverse." -> 0 has one, itself, $0 + 0 = 0$. the ones without are all the others, such as 2, partner $-2$ not in $\mathbb{N}_0$. conclusion right, reason wrong
4. is $\{1, -1\}$ with multiplication a group? check all four rules -> yes. closure: $1 \cdot 1 = 1$, $1 \cdot (-1) = -1$, $(-1) \cdot 1 = -1$, $(-1) \cdot (-1) = 1$, all in the set. associative, as multiplication of numbers is. identity 1, in the set. each element its own inverse. also abelian
5. draw from memory the grid rows for $(\mathbb{N}_0, +)$ and $(\mathbb{Z}, \cdot)$, with the missing element in each failing cell -> both: closure, associativity, identity, commutativity pass, inverse fails. missing: $-2$ for the first, $\tfrac12$ for the second
6. a vector was described as an object whose sums and multiples stay in its collection (link: what a vector is). which group rule is that, and what is the set? -> closure, for adding two vectors. set = the collection of vectors. multiples staying in: a second closure rule, not a group rule, since scaling combines a number from outside with a vector (link: vector spaces)
