## Part 6 of 6 (01:44:41 to 02:06:59)

This part finishes the lecture, working in the handwritten notebook (notes page 4 and the top of notes page 5). The instructor reduces the coefficient matrix of the example system $x_1 + x_2 + x_3 = 3$, $x_1 - x_2 + 2x_3 = 2$, $x_2 + x_3 = 2$ to echelon form, defines the rank of a matrix, and writes the working procedure that uses the ranks of $A$ and of the augmented matrix $[A \mid b]$ to decide whether a system has a unique solution, many solutions or none. He then runs the procedure on the same system, finds the system consistent with a unique solution, and solves it by back substitution (with an arithmetic slip, noted below). He says the slide 30 example comes next class, answers questions about the textbooks, and closes with what to read and a warning about the exams. The part opens mid-example.

### The example's coefficient matrix reduced to echelon form (notes page 4)

[01:44:41] (The part opens mid-example; the system was set up at the end of part 5.) The instructor writes the coefficient matrix row by row: the first row $1, 1, 1$; the second row $1, -1, 2$; the third row $0, 1, 1$. There are three variables, $x_1, x_2, x_3$, and the right-hand side entries are $3, 2, 2$. Together these make the augmented matrix.

[01:45:13] The augmented matrix is written with a vertical line before $b$. For now he works with the matrix $A$ alone:

$$
A = \begin{pmatrix} 1 & 1 & 1 \\ 1 & -1 & 2 \\ 0 & 1 & 1 \end{pmatrix}
$$

He applies row operations to reduce it to echelon form [heard: "a clan form", "eclamp form"]. The rows are row one, row two and row three. Luckily the first entry of row three is already 0, so there is nothing to do there. The 1 at the start of row two must become 0. The key element (the pivot) is the 1 in row one, so the operation is $R_2 \to R_2 - R_1$, which puts a zero in that place.

[01:46:17] Only row two is changed; row one and row three stay as they are. Row two becomes $1 - 1 = 0$, $-1 - 1 = -2$, $2 - 1 = 1$:

$$
\begin{pmatrix} 1 & 1 & 1 \\ 0 & -2 & 1 \\ 0 & 1 & 1 \end{pmatrix}
$$

Now the $-2$ in row two is the key element, and it is used to make the 1 below it zero. Row three is changed by $R_3 \to 2R_3 + R_2$. He explains why: there is $-2$ in row two and $1$ in row three, so row three must supply $+2$ in that place; adding then gives zero. Twice row three is $0, 2, 2$; adding row two $0, -2, 1$ gives $0, 0, 3$.

[01:47:19] Row one and row two are unchanged; only row three changes: $0 + 0 = 0$, $2 - 2 = 0$, $2 + 1 = 3$.

$$
\begin{pmatrix} 1 & 1 & 1 \\ 0 & -2 & 1 \\ 0 & 0 & 3 \end{pmatrix}
$$

The lower-triangle entries (those below the diagonal) have all been reduced to zero, so the matrix is in echelon form [heard: "a clever form"]. The first row has its leading entry 1, the second row its leading entry $-2$, the third row its leading entry 3, and the entries below each are zero.

### The rank of a matrix (notes page 4)

[01:47:19] With the matrix in echelon form, the instructor defines one important thing, the rank of a matrix. The rank helps identify the number of solutions: whether a solution exists or does not.

[01:48:25] The rank of a matrix can be defined in two ways:

1. the number of non-zero rows in an echelon form;
2. the number of pivot columns.

[01:49:03] A zero row is a row in which every entry is 0. In the reduced matrix, the third row has $0, 0$ but then a 3, so it is a non-zero row; the second and first rows are non-zero too. The rank is denoted $\operatorname{rk}(A)$ [on screen: notes page 4 writes $\operatorname{rk}(A) = 3$; in the working procedure that follows he writes the rank as $\rho(A)$]. Here there are 3 non-zero rows, so the rank of the matrix is 3. Counting the other way gives the same answer: each of the three columns holds a leading element, so there are three pivot columns, and the rank is 3. Either definition can be used.

### Working procedure: when does $Ax = b$ have a solution? (notes page 4)

[01:49:03] Having defined rank, he comes back to the augmented matrix. [01:50:07] From the augmented matrix, using the rank, one can tell when the system has a unique solution, when it has many solutions, and whether a solution exists at all. He calls this a very important thing.

[01:50:37] He writes the working procedure [heard: "working process"] for a system of equations $Ax = b$:

1. [01:51:12] Form the augmented matrix $[A \mid b]$.
2. [01:51:33] Apply elementary row operations and reduce it to echelon form [heard: "Italian form"].
3. Find $\rho(A)$ and $\rho(A \mid b)$, the rank of $A$ and the rank of the whole augmented matrix. He says step 3 is the very important one; finding the rank was explained just before.

Then the cases:

- [01:52:36] **Case (i):** if $\rho(A) = \rho(A \mid b)$, both ranks the same, the system is said to be **consistent**. [01:53:00] Consistent means it has a solution, [01:53:10] at least one solution: maybe one, maybe more than one.
  - **(a)** If $\rho(A) = \rho(A \mid b) = $ the number of variables, there exists a **unique solution**, only one solution.
  - **(b)** If $\rho(A) = \rho(A \mid b) \neq$ the number of variables, [01:53:54] there exist **many solutions**, infinitely many. The variables are $x_1, x_2, x_3, x_4$ and so on; count them to get the number of variables.
- **Case (ii):** if $\rho(A) \neq \rho(A \mid b)$, there does **not exist any solution**.

He asks the class to remember these points. He ties them to the earlier pictures of two lines: no solution is the case where the lines are parallel; a unique solution is where the lines intersect at a single point; many solutions is where the lines coincide.

[01:54:41] [Class] A student reacts with surprise. The instructor confirms: when the lines are parallel they do not intersect, so there does not exist any solution.

[01:54:41] So this is an algorithmic way to tell the cases apart. He repeats them: rank of $A$ equal to rank of $A \mid b$ and equal to the number of variables, a unique solution; both ranks equal but not equal to the number of variables, many solutions; the two ranks not the same, no solution.

### The procedure applied to the example (notes page 4)

[01:54:41] He tries the same example again, now with the augmented matrix:

$$
[A \mid b] = \left(\begin{array}{ccc|c} 1 & 1 & 1 & 3 \\ 1 & -1 & 2 & 2 \\ 0 & 1 & 1 & 2 \end{array}\right)
$$

[01:55:43] The same operations are applied once more. First $R_2 \to R_2 - R_1$; row one and row three stay the same, and only the four entries of row two change: $1 - 1 = 0$, $-1 - 1 = -2$, $2 - 1 = 1$, $2 - 3 = -1$.

$$
\left(\begin{array}{ccc|c} 1 & 1 & 1 & 3 \\ 0 & -2 & 1 & -1 \\ 0 & 1 & 1 & 2 \end{array}\right)
$$

Now $-2$ is the key element, used to make the 1 below it zero, so row three changes by $R_3 \to 2R_3 + R_2$ (the signs are opposite, so the rows are added). Row one and row two stay the same.

[01:56:48] Row three becomes $2 \cdot 0 + 0 = 0$, $2 \cdot 1 - 2 = 0$, $2 \cdot 1 + 1 = 3$, and for the right-hand side he says that adding the $-2$ [unclear: his words here are garbled] makes the entry zero. The result he writes:

$$
\left(\begin{array}{ccc|c} 1 & 1 & 1 & 3 \\ 0 & -2 & 1 & -1 \\ 0 & 0 & 3 & 0 \end{array}\right)
$$

[Note for the writer: this last entry is an arithmetic slip. With $R_3 \to 2R_3 + R_2$ the right-hand side entry is $2 \cdot 2 + (-1) = 3$, not 0. The ranks below are unaffected, but the solution is: with 3 the system gives $x_3 = 1$, $x_2 = 1$, $x_1 = 1$, which satisfies all three original equations. The instructor's answer $(5/2, 1/2, 0)$ fails the third equation, since $x_2 + x_3 = 1/2 \neq 2$. Notes page 4 shows the same 0.]

[Instructor asks] [01:56:48] Is it clear? [Class] [01:57:08] Students say yes.

[01:57:11] Up to the vertical line this is $A$ (reduced), and the whole thing is $A \mid b$. Now find the rank of $A$, by the number of non-zero rows or the number of pivot columns, whichever one prefers. In the first row the leading entry is non-zero, in the second row too, in the third too: three pivot columns, so $\rho(A) = 3$. For the rank of $A \mid b$ he counts non-zero rows: the third row is $0, 0, 3, 0$, and since a 3 is there, it is a non-zero row. So there are three non-zero rows, and $\rho(A \mid b) = 3$.

[01:58:12] Both ranks are equal to three. Next check whether this 3 equals the number of variables (unknowns). Here the variables are $x_1, x_2, x_3$: three. So $\rho(A) = \rho(A \mid b) = 3 = $ the number of variables, and by case (i)(a) the system is consistent and a unique solution exists.

### Back substitution and the solution set (notes pages 4 and 5)

[01:58:12] To find that unique solution, he goes back to the matrix system $Ax = b$, now with the reduced $A$ and the reduced $b$:

[01:59:13]
$$
\begin{pmatrix} 1 & 1 & 1 \\ 0 & -2 & 1 \\ 0 & 0 & 3 \end{pmatrix}
\begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix}
=
\begin{pmatrix} 3 \\ -1 \\ 0 \end{pmatrix}
$$

Start from the third row: multiply the row by the column, $0 \cdot x_1 + 0 \cdot x_2 + 3x_3$, and set it equal to the third entry of $b$. So $3x_3 = 0$, giving $x_3 = 0$.

[02:00:08] He stops to check where the $-1$ came from: it came from $R_2 - R_1$ on the right-hand side, $2 - 3 = -1$, which is right. From the second row: $0 \cdot x_1 - 2x_2 + 1 \cdot x_3 = -1$, and with $x_3 = 0$ this gives $-2x_2 = -1$, so $x_2 = \tfrac{1}{2}$. From the first row: $x_1 + x_2 + x_3 = 3$ with $x_3 = 0$, so $x_1 + \tfrac{1}{2} = 3$ and $x_1 = 3 - \tfrac{1}{2} = \tfrac{5}{2}$.

So the solution is

$$
\begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix} = \begin{pmatrix} 5/2 \\ 1/2 \\ 0 \end{pmatrix}
$$

[02:01:16] Now the solution set must be written:

$$
\left\{ \bar{x} \in \mathbb{R}^3 \;\middle|\; \bar{x} = \begin{pmatrix} 5/2 \\ 1/2 \\ 0 \end{pmatrix} \right\}
$$

It is $\mathbb{R}^3$ because $\bar{x}$ has three components $x_1, x_2, x_3$. With four components it would be $\mathbb{R}^4$, and with $n$ components $\mathbb{R}^n$ [heard: "R power M"; notes page 5 has $\mathbb{R}^n$]. That will be discussed again under vector spaces, so there is nothing to worry about now. This set is the solution set, and this is how it is found. (See the note above: with the slip corrected, the solution set is $\{(1, 1, 1)^T\}$.)

### What comes next class

[Instructor asks] [02:01:16] He asks whether the class has another class immediately. [Class] [02:02:00] Several students say yes.

[02:02:00] In the next class he will take up "this example" [on screen: probably slide 30, the system $\begin{pmatrix} 1 & 0 & 8 & -4 \\ 0 & 1 & 2 & 12 \end{pmatrix} x = \begin{pmatrix} 42 \\ 8 \end{pmatrix}$, which notes page 5 starts in the next lecture]. [02:02:07] He says it is a peculiar example with some importance. Before it, he will take one or two other systems like today's: ones where the solution does not exist, and ones with many solutions. After that he will come to this example and talk about other things too in the next session.

### Questions about the textbooks

[Q] [02:02:35] A student asks about a book the instructor mentioned.

[A] [02:02:37] There is a library: the OpenAthens [heard: "Athens"] digital library. The instructor thinks the student did not attend the sessions run by the operations team. [02:02:55] The student says they joined late, so they do not know. [02:02:59] The instructor says to mail the operations team to ask how to reach the digital library; the books can be found there. They can also be found by typing the prescribed book's name into Google; nowadays they are available everywhere. He then says he will paste the readings on the course page in Taxila [on screen: the course page, with the readings listed]: what to read for the first topic, systems of linear equations, [02:03:43] is in [heard: "the CE book"] [unclear: which textbook he names]. [02:03:54] He will also give the links to download the books. He kept those links somewhere and will search for them, and will put them on Teams rather than Taxila.

[Q] [02:04:24] The student asks him to put it on Teams, or just to give the name so they can search for it, and asks whether it will be available on Taxila.

[A] [02:04:38] The instructor says it is available on Taxila, and asks whether the student wants the title of the book. [02:04:41] The student says yes. [02:04:44] He says he will give today's slides too.

[Q] [02:04:49] The student checks: he suggested two books, textbook one and textbook two, and that is all?

[A] [02:04:53] Yes. He copies them onto the course page. [02:05:08] Besides that, today's slides and today's written class notes will also be given there. The second book is the one named by its author, textbook two [on screen: the course page; from part 1, textbook two is *Linear Algebra and Optimization for Machine Learning*].

[Instructor asks] [02:05:46] Does anybody else have any doubt? [Class] [02:05:53] Students say no.

### Course logistics and the exams

- [02:05:58] On the course page: Lecture 1 slides and the written notes are attached.
- [02:05:58] Also added: the deliverables, meaning the expectations from Lecture 1 to Lecture 8, and the MFML readings.

[02:05:58] Reading the MFML readings and practising will help the class score good marks in the mid examination and the end examination. Students may score good marks in the assignments and the quizzes, because they are online, but scoring in the mid and end examinations will not be that easy. This is a tough course when it comes to writing the examination: all kinds of questions will be asked, [02:06:59] very tough questions. There is nothing to worry about, though: with practice the class will get these things easily.

The part ends here, at the end of the lecture.
