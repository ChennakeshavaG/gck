## Part 5 of 6 (01:23:22 to 01:41:02)

This part defines a group, the step the instructor takes before defining a vector space. He gives the four group properties (closure, associativity, a neutral or identity element, an inverse element) and a fifth, the abelian property, testing the identity and inverse properties on the natural numbers $\mathbb{N}$ and on $\mathbb{N}_0 = \{0, 1, 2, \dots\}$. He then works through the first exercise, showing that the integers under addition, $(\mathbb{Z}, +)$, form an abelian group, answers students' questions on how this will be asked in the exam, and starts the second exercise, whether $(\mathbb{N}_0, +)$ is a group. The screen shows the week 2 notebook throughout: week 2 notes page 1 (`week-02/working_folder/notes/slide-01.png`, headed "Lect 2: 15/11/26"), and at the end the top of week 2 notes page 2. No slide of the Lecture 1 deck is on screen. The instructor calling on a student by name and a stray remark from a student are left out.

### Why groups come before vector spaces

[01:23:22] Before defining the vector space, the class has to talk about groups: the group concept is what leads to vector spaces. A group is not just any collection of objects. A collection is called a group only when it satisfies certain properties.

[01:24:13] Group theory is essential in several areas of computer science, especially cryptography, and also fields such as computer graphics. In cryptography the group concepts are very important.

### The four group properties (week 2 notes page 1)

[01:24:13] The instructor recalls the binary operation from just before (the end of part 4): combining two elements of a set must give an element of the same set. In a group this is called the **closure** property [heard: "closer"]. Closure means: take any two elements of the set $G$, perform the operation on them, written $\otimes$ [heard: "circle cross"], and the result must belong to $G$.

[01:24:13] **Associativity.** Take three elements $x, y, z$. First perform the operation on $x$ and $y$, and operate the result with $z$. [01:25:16] Alternatively, first perform the operation on $y$ and $z$, and operate the result with $x$. Whichever way it is done, the result does not change. With addition: adding $a$ and $b$ first and then $c$ gives the same result as adding $b + c$ first and then adding $a$. The instructor describes this as the bracket being moved between the elements without the result changing.

[Note for the writer: at 01:25:16 the instructor also says that associativity means "the operation can be interchanged" between the elements. Changing the order of the elements is commutativity, the fifth (abelian) property below. Associativity is only about where the brackets go: $(a \otimes b) \otimes c = a \otimes (b \otimes c)$, with $a, b, c$ kept in the same order.]

[01:25:16] **Neutral element.** [Instructor asks] With respect to addition, which number must be added to $a$ to get $a$ itself? [01:26:16] He asks again and invites the class to unmute and answer. [01:26:59] [Class] A student starts to reply [unclear]. [01:27:01] The instructor gives the answer: zero. For multiplication, $a$ has to be multiplied by some number to get $a$ itself, and that number is 1. So 0 in the case of addition and 1 in the case of multiplication are the **neutral elements**. In general the neutral element is written $e$: it may be 0, it may be 1, or something else depending on the operation. The element $e$ must come from the set $G$ itself, and it must work for every element: $x \otimes e = x$ for all $x \in G$. When the operation is addition, $a + e = a$; when it is multiplication, $a \cdot e = a$. This element is also called the **identity element**.

[Note for the writer: at 01:27:01 the instructor says "here that element is 0, here the element is 0" for both cases; from what he said just before, the second is 1 (the identity for multiplication).]

[01:27:01] **Inverse element.** For addition the identity element is 0, so for each $a$, $a$ plus something should equal the identity element. [01:28:01] For multiplication, $a$ times something should equal the identity element.

[01:28:35] The instructor now writes the definition on the notebook page headed Lecture 2 [heard: "Lecture tool"] (week 2 notes page 1). Let $G$ be a non-empty set, $G \neq \{\}$, meaning $G$ has some elements.

1. **Closure:** take any two elements of $G$, apply the operation, and the result is also in $G$: $a, b \in G \Rightarrow a \otimes b \in G$.
2. **Associativity:** take three elements $a, b, c$ (or $x, y, z$). Bracket $a$ and $b$ [heard: "Rock it on the ab"] and operate with $c$, or operate $a$ with the result of $b \otimes c$: the result is equal. $a, b, c \in G \Rightarrow (a \otimes b) \otimes c = a \otimes (b \otimes c)$.
3. **Neutral or identity element** (the instructor stresses this one is very important). [01:29:39] $G$ may have a few elements or many. Whatever the operation, there must be a certain element such that performing the operation of any element $a$ with it gives the same $a$. That element is called $e$, and $e$ must also belong to $G$: there is $e \in G$ with $a \otimes e = a$ for all $a \in G$.
4. **Inverse element:** for an element $a \in G$ there exists another element $b \in G$ such that $a \otimes b = e$.

[Note for the writer: the notebook and the lecture give the identity and inverse one-sided, $a \otimes e = a$ and $a \otimes b = e$. The standard definition asks for both sides: $a \otimes e = e \otimes a = a$ and $a \otimes b = b \otimes a = e$. For the commutative examples in this lecture ($+$ and $\cdot$ on numbers) the two are the same.]

### Testing the identity and inverse on the natural numbers (week 2 notes page 1)

[01:29:39] Example: the set of natural numbers $\mathbb{N} = \{1, 2, 3, \dots\}$ with the operation $+$. Take a number $a$. The number that must be added to $a$ to get $a$ is 0, since $a + 0 = a$. But 0 does not belong to $\mathbb{N}$: the natural numbers start at 1. So the neutral element does not exist in $\mathbb{N}$, [01:30:48] and the identity property [heard: "duty element"] fails for $\mathbb{N}$ under plus [heard: "place"].

[01:30:48] The fourth condition is the inverse element [heard: "universal element"]. Still with the operation plus, the instructor now includes 0 with the natural numbers and calls this set $\mathbb{N}_0 = \{0, 1, 2, 3, \dots\}$ [heard: "N naught", "North"]. Now 0 is present, and it is the identity element. Take 2: some element has to be added to 2 to get the identity element 0, so the element added must be $-2$, since $2 + (-2) = 0$. If $-2$ belongs to $\mathbb{N}_0$, the inverse element exists. [01:31:50] If $-2$ is not in $\mathbb{N}_0$, the inverse property does not hold for $\mathbb{N}_0$. Negative numbers do not belong to $\mathbb{N}_0$, so the inverse property fails: $-2 \notin \mathbb{N}_0$.

[01:31:50] The inverse belongs to each element separately: for 2 the inverse is $-2$, for 3 it is $-3$, for 4 it is $-4$. Each element has its own inverse. The identity element is different: there is only one identity element for all the elements. The instructor adds that it may be any number (two, three, four), but there is only one.

[Note for the writer: the point to keep is that one identity element serves every element of the group, while each element has its own inverse. "It may be any number" should be read as "it depends on the set and the operation" (0 for addition, 1 for multiplication); for a given group and operation it is a fixed element, not a free choice.]

[01:31:50] He restates the inverse property: for an element $a \in G$ there should exist another element $b \in G$ such that [01:32:52] $a \otimes b$ is the identity element. Then $b$ is called the inverse element of $a$.

### Groups and abelian groups (week 2 notes page 1)

[01:32:52] A set $G$ with an operation $\otimes$, written $(G, \otimes)$, that satisfies properties (i) to (iv) is called a **group**.

[01:32:52] There is a fifth property, the **abelian property**: performing $a \otimes b$ or $b \otimes a$ gives the same result, $a \otimes b = b \otimes a$. A group that also has this extra property is called an **abelian group**.

### Exercise 1: $(\mathbb{Z}, +)$ is an abelian group (week 2 notes pages 1 and 2)

[01:32:52] The instructor writes the exercise: show that $(\mathbb{Z}, +)$ is an abelian group. [01:33:54] $\mathbb{Z}$ is the set of integers: the negative integers, zero and the positive integers [heard: "negative naturals. Zero positive initial"], $\mathbb{Z} = \{\dots, -3, -2, -1, 0, 1, 2, \dots\}$. The operation is $\otimes = +$.

[01:33:54] [Instructor asks] Is this closed under addition, yes or no, and why? He asks the class to talk.

[Q] [01:34:37] A student says they do not understand the question.

[A] [01:34:41] The task is to check whether $(\mathbb{Z}, +)$ is a group, and in fact to show that it is an abelian group. That means checking all five conditions: closure, associativity, neutral element, inverse [heard: "universe"] and the abelian property.

[01:34:41] **(i) Closure.** [Instructor asks] Take any two integers and add them: is the result an integer or some other number? [01:35:43] [Class] A student answers: an integer. [01:35:44] The instructor agrees: integer only. Take any two integers $a, b \in \mathbb{Z}$; then $a + b \in \mathbb{Z}$. Therefore $\mathbb{Z}$ is closed under $+$ [heard: "Ajit is closer"].

[01:35:44] **(ii) Associativity.** Take any three integers $a, b, c$ and add them in either grouping: the result does not change, $(a + b) + c = a + (b + c)$. The students can take any three integers and check. So associativity is satisfied.

[01:35:44] **(iii) Neutral or identity element.** [01:36:47] [Instructor asks] For every $a \in \mathbb{Z}$, what must be added to $a$ so that $a$ does not change? [01:37:02] [Class] A student answers zero [heard: "Minus 0"]. [01:37:04] The instructor says the next thing is to check whether 0 belongs to $\mathbb{Z}$. [01:37:11] [Class] A student says yes. [01:37:12] 0 is in $\mathbb{Z}$, so $a + 0 = a$ for all $a \in \mathbb{Z}$ with $0 \in \mathbb{Z}$: the neutral element exists in $\mathbb{Z}$, and this property is satisfied.

[01:37:12] **(iv) Inverse.** (week 2 notes page 2) For $a \in \mathbb{Z}$, some element must be added to get the neutral element, which is 0. For $a$ that element is $-a$: $a + (-a) = 0$. When $a$ is 2, $-2$ is added; when $a$ is $-3$, 3 is added. Now verify whether $-a$ belongs to $\mathbb{Z}$. [01:38:01] [Class] A student says it belongs to $\mathbb{Z}$ [heard: "the Dbms"]. [01:38:03] $-a \in \mathbb{Z}$: for each $a \in \mathbb{Z}$ there exists $-a \in \mathbb{Z}$. So the inverse property is satisfied.

[01:38:03] **(v) Abelian property** [heard: "50 property"]. Take any two integers and compute $a + b$ and $b + a$: does the result change? [Instructor asks] Take $-10$ and $2$: is $-10 + 2$ the same as $2 + (-10)$? [01:38:46] [Class] A student says it is the same. [01:38:47] The result is the same: addition can be done as $a + b$ or as $b + a$ without changing the result. So for all $a, b \in \mathbb{Z}$, $a + b = b + a$, and therefore $(\mathbb{Z}, +)$ is an abelian group.

[Check: $-10 + 2 = -8$ and $2 + (-10) = -8$. Correct.]

[Q] [01:39:10] A student asks whether, in the exam, they will be given $\mathbb{Z}$ and have to check that it satisfies all five conditions.

[A] [01:39:20] Yes, the conditions have to be verified.

### Exercise 2: is $(\mathbb{N}_0, +)$ a group? (week 2 notes page 2)

[01:39:20] The second question: $\mathbb{N}_0 = \{0, 1, 2, 3, \dots\}$, from zero through the positive integers. Is it a group under addition? The class has to verify. First, closure: take any two elements of $\mathbb{N}_0$ and add them; the result should be in $\mathbb{N}_0$ only.

[Note for the writer: at 01:39:20 the instructor says "take any two real numbers"; he means any two elements of $\mathbb{N}_0$, and corrects himself to natural numbers in the same sentence.]

[Q] [01:40:21] A student asks whether the question will say that the group is under addition or under multiplication.

[A] [01:40:33] Yes: in the examination the question will be asked exactly this way, giving the set and saying "check whether this is a group under the operation plus". [01:40:39] The student checks that the operation is also given. [01:40:41] The instructor confirms. Without the operation given, some students might take addition, some multiplication, some subtraction, and the answer must be the same for everybody. [01:40:57] The student confirms that for this question they check addition.

[01:41:02] For addition, is $\mathbb{N}_0$ a group? To verify it, the first thing to establish is closure. On the notebook (week 2 notes page 2) the instructor has written: Q2: $\mathbb{N}_0 = \{0, 1, 2, \dots\}$ is a group under $+$; (i) closure: $a, b \in \mathbb{N}_0 \Rightarrow a + b \in \mathbb{N}_0$.

[The part ends here, at 01:41:02, mid-way through Exercise 2: closure for $\mathbb{N}_0$ has just been stated. The remaining properties (associativity, neutral element, and the failing inverse) follow in part 6.]
