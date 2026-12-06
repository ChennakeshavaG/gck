## Part 5 of 6 (01:27:04 to 01:44:25)

Mathematical Foundations for Machine Learning, week 1, held 2026-10-25. This part covers echelon forms. The instructor first goes through a second slide deck, separate from the course slides (called "the other deck" below; its pages are not in `slides.pdf`), which recaps the augmented matrix, the three elementary row operations and the idea of making the entries below the diagonal zero. He then reads out the formal definition of echelon form (three properties) and reduced row echelon form (two more properties), works through examples of matrices that are and are not in each form with the class, and defines pivot elements, pivot columns and free variables. He returns to the course slides for the transpose and inverse of a product (slide 25), and starts a new worked example, a system of three equations in three unknowns (notes page 3, bottom). The part ends as he begins writing its matrix equation.

### Moving on from matrix basics

[Class] [01:27:04] Asked at the end of the previous part whether he needs to go over matrix multiplication, the class says no, it is fine, and he can proceed [heard: you can't proceed].

[01:27:12] The instructor agrees to proceed. The form reached by making the entries below the diagonal zero is called the echelon form. He now wants to show how to tell whether a given matrix is in echelon form or not.

### Recap from the other deck: augmented matrix and row operations

[01:27:45] [on screen: the other deck] The instructor says this is another deck and the class need not worry about it; it shows the same steps he has just done on paper. A system of equations is represented as a matrix, the augmented matrix, and the entries below the diagonal are made zero. In the deck's three-variable example, equation 1 is multiplied by [unclear: $-5$; heard: minus one] and added to equation 3, so only equation 3 changes: it was [unclear: $5x_1 - 5x_3$; heard: 5x 1 minus 5x 2] and becomes $10x_2 - 10x_3$, and the augmented matrix changes in the same way. (The captions are garbled here. The numbers fit the standard textbook system $x_1 - 2x_2 + x_3 = 0$, $2x_2 - 8x_3 = 8$, $5x_1 - 5x_3 = 10$, where adding $-5$ times equation 1 to equation 3 gives $10x_2 - 10x_3 = 10$; the right-hand sides were not read out.) He says it is the same idea as his 2 by 2 example, now with a 3 by 3 system.

He restates the elementary row operations: any two rows can be swapped (interchanged); a row can be multiplied by a non-zero constant; and a multiple of one row can be added to another row.

### Echelon form is not only for square matrices

[01:28:47] The instructor corrects what he said earlier: he had said the matrix should be square, but for echelon form it need not be square; any matrix will do. The entries below the staircase are made zero, and the result is the echelon form.

[on screen: an echelon-form matrix from the other deck, three rows] He walks through it. In the first row, find the first non-zero element; below it every element must be zero. In the second row, find where the first non-zero entry is; below it every element must be zero. In the third row, the first entries are zero, zero, zero and then comes a non-zero entry; below it everything must be zero.

[01:29:47] Going through the same matrix again: in the first row the first element is luckily non-zero, and everything below it is zero. In the second row, the first two entries are zero and then a non-zero element appears; below it, in the third row, the entry is zero. Nothing needs checking below the third row, because there is no fourth row, so even though that entry is non-zero there is nothing beneath it to make zero. So this matrix is in echelon form.

### The definition of echelon form

[01:30:46] [on screen: the other deck, the definition] The instructor reads the definition. A rectangular matrix is in echelon form if it has the following three properties.

1. All non-zero rows are above any rows of all zeros. A zero row is a row in which every entry is zero; such rows must appear at the bottom of the matrix, with the non-zero rows above them.
2. Each leading entry of a row is in a column to the right of the leading entry of the row above it.
3. All entries in a column below a leading entry are zeros.

[01:31:55] He explains "leading entry": in each row, the first non-zero element is the leading entry. Zero elements before it are ignored. Property 2 means that, row by row, each leading entry sits to the right of the leading entry in the row above. In the example on screen, the leading entry of the second row is to the right of the leading entry of the first row, and the leading entry of the third row is to the right of that of the second row, so the property holds.

He then writes a matrix that breaks property 2 [on screen: written by hand]:

$$
\begin{bmatrix}
1 & 2 & 3 & 4 \\
0 & 0 & 0 & 4 \\
0 & 0 & 1 & -1 \\
0 & 0 & 0 & 0
\end{bmatrix}
$$

[01:32:58] Here the leading element of row 1 is the 1, the leading element of row 2 is the 4 in column 4, and the leading element of row 3 is the 1 in column 3. The leading element of row 3 is to the left of the leading element of the row above it, not to the right, so this matrix is not in echelon form. To be in echelon form, each row's leading element must be to the right of the leading element in the row above.

Property 3: take a single column that contains a leading element. Under that leading element, every entry must be zero, for each leading element. A matrix with these three properties is in echelon form. The instructor says these three points are essential.

### Reduced row echelon form

[01:33:58] Two extra properties, 4 and 5, on top of the three make the reduced row echelon form. The instructor notes the names and short forms: echelon form or row echelon form, REF; reduced row echelon form, RREF [heard: ER, "row a clan form"]. The two extra conditions are:

4. The leading entry in each non-zero row is 1.
5. Each leading 1 is the only non-zero entry in its column.

For property 4, every leading element must be 1. If a row's leading element is 4, it should not be 4; if it is 3, the row must be divided by 3 to get 1.

[01:34:59] He writes the echelon matrix again [on screen: written by hand]:

$$
\begin{bmatrix}
1 & 2 & 3 & 4 \\
0 & 0 & 1 & -1 \\
0 & 0 & 0 & 4
\end{bmatrix}
$$

[unclear: the captions read the rows as "one, two, three, 4, 001 minus 1, 0004, 0006", so a further row may have been written]. Changing pen colour, he marks the leading entries: the first is 1, the second is 1, but the third is 4, not 1. So $R_3$ must be divided by 4 to get 1. Then, by property 5, everything above and below each leading element must be zero. Below the leading 1 of row 2 there is a zero, but above it the entry is not zero, so it has to be made zero using that leading 1.

[01:36:00] The same holds for every leading element: wherever a leading element is, all entries below it and above it must be zero. Then the matrix is in reduced row echelon form, RREF; the plain form is REF, row echelon form. He says the matrix has to be converted into one whose pivot columns hold a single 1 with zeros elsewhere [unclear: the captions read this as "1 0 0 0 0 1 0 0 0 0 0"]. (Carrying out his steps on the matrix above gives

$$
\begin{bmatrix}
1 & 2 & 0 & 0 \\
0 & 0 & 1 & 0 \\
0 & 0 & 0 & 1
\end{bmatrix},
$$

where columns 1, 3 and 4 hold the leading 1s.)

### Examples: echelon form or not, reduced or not

[Instructor asks] [01:36:00] [on screen: the other deck, a page of example matrices] The instructor asks about the seventh example: is it in echelon form or not?

[Class] [01:37:04] A student says no.

[Instructor asks] [01:37:05] Why is it not in echelon form?

[Class] [01:37:09] A student starts to answer that the leading element, and the entries below it, do not fit.

[01:37:12] The instructor agrees: the leading element of the second row is a 1 at a position where the pattern does not hold, so the matrix is not in echelon form. Since it is not in echelon form, there is no need to ask whether it is in reduced row echelon form.

[Instructor asks] [01:37:21] Is the next one in echelon form?

[Class] [01:37:35] A student says yes.

[Instructor asks] [01:37:36] Is it in reduced row echelon form [heard: reduced vehicle and from]?

[Class] [01:37:40] A student says no.

[01:37:41] The instructor agrees: the leading element is not 1, and in one column the entry above a leading element is not zero. By looking at a matrix this way one can identify whether it is in echelon form, and whether it is in reduced row echelon form.

[Instructor asks] [01:37:41] He asks about the next matrix: is it in echelon form, or reduced row echelon form?

[Class] [01:38:08] A student says it is in reduced row echelon form.

[01:38:12] The instructor says it is in echelon form and also in reduced row echelon form: under the first leading element everything is zero; the second leading element is 1 with everything above and below it zero; the same holds for the third row.

[Instructor asks] [01:38:16] What about the next one?

[Class] [01:38:36] A student says it is also in reduced row echelon form, and the instructor agrees.

### Pivot elements and pivot columns

[01:38:39] [on screen: an echelon matrix from the other deck, with four non-zero rows and [unclear: six] columns] The instructor repeats that in any row the first non-zero element is the leading element. These leading elements are called pivot elements. A column that contains a pivot element is called a pivot column. Going through the columns: column 1 has a pivot element, so it is a pivot column. Column 2 has a pivot element, so it is a pivot column.

[Instructor asks] [01:39:42] In column 3, is there any pivot element?

[Class] [01:40:01] A student says no.

[01:40:02] The instructor agrees: column 3 has no pivot element, so it is not a pivot column. The third row's pivot appears in column 4, so column 4 is a pivot column. The fourth row also has a pivot element, so its column is a pivot column too. The remaining columns are not pivot columns. This is how pivot elements and pivot columns are identified.

### Free variables

[01:40:02] The instructor says pivot columns help identify the free variables and the non-free variables, which have to be found when solving a system of equations. He reminds the class that the columns stand for the variables: the number of columns equals the number of variables. So there is an $x_1$ column, an $x_2$ column, and so on up to, say, an $x_5$ column.

[01:41:05] If the $x_1$ column is a pivot column but the $x_2$ and $x_5$ [unclear: heard XY] columns are not, then $x_2$ and $x_5$ are free variables: they have no pivot in their columns. A free variable can take any real number. He asks the class to remember this point about free variables.

### Transpose and inverse of a product (slide 25)

[01:41:05] Back on the course slides, at slide 25, the instructor points out a property that will be used many times:

$$
(AB)^T = B^T A^T.
$$

The same holds for more factors, with the order reversed:

$$
(ABC)^T = C^T B^T A^T.
$$

[01:42:08] The same reversal of order happens for the inverse:

$$
(AB)^{-1} = B^{-1} A^{-1}.
$$

### A new worked example: three equations in three unknowns (notes page 3)

[01:42:08] The instructor says he will now take an example and solve it with the row operations he has just described, putting it in matrix form. He first considers the system with rows $1, 0, 8, -4$ (it is worked later, notes page 5), then decides to start with an easier one. He writes it on paper so the class can note it down, saying that now they have the idea of echelon form and reduced row echelon form.

[01:42:44] [notes page 3, bottom] The system is:

$$
\begin{aligned}
x_1 + x_2 + x_3 &= 3 \\
x_1 - x_2 + 2x_3 &= 2 \\
x_2 + x_3 &= 2
\end{aligned}
$$

[01:43:45] He makes a quick check, combining the equations in his head, that this system has a solution [unclear: the captions give only "minus, this is plus, this is minus ... 2 minus 6, three"], and says it will have a solution, nothing to worry about.

[01:44:25] He begins: the corresponding matrix equation is ... The part ends here, mid-sentence; part 6 continues with the matrix equation.
