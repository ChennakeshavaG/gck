## Part 7 of 7 (01:58:02 to 02:12:08)

This part finishes the first half of the spectral theorem: the instructor proves that every eigenvalue of a symmetric (Hermitian) matrix is a real number, working on notes page 12 of the week 4 notebook. The second half, that the eigenvectors are orthonormal, is not reached before the lecture ends. The rest of the part is course logistics: an extra class to finish Lecture 4 (the rest of the spectral theorem and Cholesky decomposition) and Lecture 5, the assignment due on 5 December, a request for a step-by-step method for eigenvalue problems, and the sharing of lecture notes and practice problems. Notes pages 13 to 15 of the week 4 notebook are blank.

### Spectral theorem: the eigenvalues of a symmetric matrix are real (notes page 12 of week-04/working_folder/notes)

[01:58:02] [notes page 12] The instructor writes the statement at the top of the page, boxed as "Spectral Theorem": we shall show that all the eigenvalues of a symmetric matrix are real, and the corresponding eigenvectors are orthonormal.

He lets $A$ be a symmetric matrix, in the sense of the last part: $A^H = A$, where $A^H$ is the Hermitian (conjugate transpose) of $A$. He lets $\lambda$ be an eigenvalue of $A$ with eigenvector $x$:

$$
A x = \lambda x .
$$

He wants to prove that this $\lambda$ must be real. He multiplies both sides of the equation on the left by $x^H$:

$$
x^H A x = x^H (\lambda x).
$$

Since $\lambda$ is a number, it can be taken outside:

$$
x^H A x = \lambda \, x^H x . \qquad (*)
$$

He labels this equation $(*)$ [the notes write it as (*)].

[01:59:05] **The size of the left-hand side.** $A$ is any $n \times n$ matrix and $x$ is an $n \times 1$ column matrix. So $x^H$, the transpose of $x$ (with its entries conjugated), is a $1 \times n$ matrix. The product is

$$
\underbrace{x^H}_{1 \times n} \; \underbrace{A}_{n \times n} \; \underbrace{x}_{n \times 1} = [\;\cdot\;]_{1 \times 1},
$$

so the multiplication is allowed, and the result is a $1 \times 1$ matrix. [Instructor asks] whether the class is following. [Class] Yes.

[01:59:44] So the left-hand side has only one element.

[02:00:05] **Applying the Hermitian to the left-hand side.** He now takes the Hermitian of $x^H A x$. This works like the rule for the transpose of a product, which reverses the order, $(ABC)^T = C^T B^T A^T$ (written in the margin of the notes page). In the same way:

$$
(x^H A x)^H = x^H A^H (x^H)^H .
$$

The Hermitian of $x^H$ is $x$ again, so

$$
(x^H A x)^H = x^H A^H x .
$$

He has assumed that $A$ is symmetric, which here means $A^H = A$, so

$$
(x^H A x)^H = x^H A x .
$$

[02:01:09] Taking the Hermitian of the left-hand side gives back the same thing, so $x^H A x$ is a Hermitian matrix.

[02:01:20] **A $1 \times 1$ Hermitian matrix has a real entry.** It was shown above that $x^H A x$ is a $1 \times 1$ matrix [heard: "1 + 1 matrix", here and below]. So $x^H A x$ is a $1 \times 1$ Hermitian matrix. To see what that means, he gives an example: $[\,1 + i\,]$ is a $1 \times 1$ matrix, one row and one column. Its Hermitian is $[\,1 - i\,]$, and these two are not the same, so $[\,1+i\,]$ is not Hermitian. [notes page 12: the two $1 \times 1$ matrices $[1+i]$ and $[1-i]$ are circled at the right.]

[02:02:21] So when a $1 \times 1$ matrix is Hermitian, its single entry must be real: if the entry were complex, the Hermitian would not equal the matrix. For example, for $[\,2\,]$ the transpose is $[\,2\,]^T = [\,2\,]$, and the conjugate changes nothing, so it satisfies the Hermitian property. Therefore $x^H A x$ is real.

**The right-hand side.** Since the left-hand side of $(*)$ is real, the right-hand side, $\lambda \, x^H x$, is also real. [02:03:29] And $x^H x$ is always real, as shown just before with an example (in the last part). Since the left-hand side is real and $x^H x$ is real, $\lambda$ must also be real.

He sums up the argument. He started from $A x = \lambda x$, where $\lambda$ is a general eigenvalue: it might be complex, it might be real. He multiplied the equation by $x^H$ to get $(*)$. [02:04:33] On the left-hand side of $(*)$ he showed that the matrix is $1 \times 1$, applied the Hermitian, and found that the matrix is Hermitian; a $1 \times 1$ Hermitian matrix must have a real entry, so the left-hand side is real. On the right-hand side, $\lambda \, x^H x$, the factor $x^H x$ always gives a real number, and the product is real, so $\lambda$ must be real. Therefore the eigenvalues of $A$ are real (notes page 12 ends: "the eigen value of A is real").

[Note for the writer: at 02:04:33 the instructor says "the eigenvector of A is real"; he means the eigenvalue, as the notes page says. Also, at 01:59:05 he calls $x^H$ "the transpose"; it is the conjugate transpose, which has the same size, $1 \times n$. Two points the proof uses without saying: $x^H x = \sum_k |x_k|^2$ is real and strictly positive because an eigenvector is not the zero vector, so one may divide by it, $\lambda = \dfrac{x^H A x}{x^H x}$, a real number over a nonzero real number. And for a matrix with only real entries "symmetric" ($A^T = A$) and "Hermitian" ($A^H = A$) are the same condition, which is why the proof can assume $A^H = A$.]

[Note for the writer: the second claim of the theorem, that eigenvectors for different eigenvalues are orthogonal (and can be normalised to be orthonormal), is not proved in this lecture. The lecture moves to logistics here, and the instructor says the rest of the spectral theorem is still to come.]

### Logistics: an extra class to finish Lecture 4 and Lecture 5

[02:04:33] [Instructor asks] whether the students have another class immediately after this one. [Class] Yes.

[02:05:31] The instructor says he will take one extra class, because Lecture 4 and Lecture 5 must be completed. Lecture 4 is almost at its end: after proving the spectral theorem there are still a few spectral theorem slides to work through, and after that Cholesky decomposition [heard: "Cheresky decomposition"], the one remaining component of Lecture 4. Lecture 5 is also due. He asks whether the class can be held within the weekdays, early in the morning (7:00 or 7:30) or in the evening, rather than at the weekend.

[Q] [02:06:14] A student asks whether he means 7:30 in the morning or in the evening.

[A] [02:06:18] Evening, says another student, and the instructor agrees. One student says evenings are not possible because of office meetings; mornings would suit them. Another student suggests 5:30 or 6. The instructor says he will mail the organisers. He adds that the organisers usually say the students are working professionals who should not be disturbed on working days, so extra classes are normally at the weekend; otherwise he will take the extra class on the coming Saturday.

[Q] [02:07:11] A student says the class could even be held today: an assignment has been given, it may have questions from Lecture 4 and Lecture 5, and it must be submitted by 5 December, so it would help to finish these lectures today or tomorrow.

[A] [02:07:21] The instructor confirms that a question from Lecture 4 will certainly be in the assignment. [Instructor asks] until what time the students are busy today. [Class] Students say they are free in the evening. He suggests 3 pm; a student suggests 5:30 or 6, but he has a viva then. [on screen: the instructor's calendar] He checks his calendar: vivas around 11:30 and 12:00, and another at 6:30. So the extra class can be held from 7 to 9 in the evening today. He will mail the organisers at once and, if they agree, mail the students.

- Logistics: an extra class, proposed for today from 7 pm to 9 pm, to finish Lecture 4 (spectral theorem, Cholesky decomposition) and Lecture 5. If there is no mail from the instructor, there is no class.
- Logistics: the assignment is due on 5 December; it will include a question from Lecture 4.

### Steps for solving eigenvalue problems

[Q] [02:09:03] A student says that eigenvalues and eigenvectors are important concepts, and asks the instructor to write the method for solving problems as numbered steps, step 1, step 2, step 3, step 4.

[A] [02:09:29] The instructor says he has already given them simply: in step 1, form $A - \lambda I$; in step 2, solve $|A - \lambda I| = 0$ to get the eigenvalues [heard: "Eigenfaces"]; in step 3, use those eigenvalues to find the eigenvectors. [02:09:40] The student says these were given, but asks for them consolidated in one place, to read and remember. [02:09:48] The instructor checks whether he wrote step 1, step 2, step 3 in the notes.

### Lecture notes, slides and practice problems

[Q] [02:09:55] A student asks him to share the lecture notes of the previous classes as well, since they only have the notes up to Lecture 2.

[A] [02:10:01] The instructor says he usually shares all his lecture notes, and adds them now in the meeting.

[Q] [02:10:31] The student checks that the previous lectures' notes are included, not only this one.

[A] [02:10:33] Yes, everything, all the lecture notes he has. [02:11:08] He has posted the notes for all four lectures. The slides are on Taxila, the university's learning portal, so the students can get them there. [02:11:28] A student says the slides are fine, but the notes help to refer back. [02:11:38] He is also sharing the practice problems, an Excel sheet; reading them and practising will help a lot.

- Logistics: lecture notes for Lectures 1 to 4 and a practice problem sheet (Excel) are shared in the meeting; slides are on Taxila.

### Submitting the assignment

[Q] [02:10:44] A student asks whether assignments are to be written by pen on paper and then submitted.

[A] [02:10:47] Yes. Students follow the instructions given with the assignment [unclear: "the one you got from Mints"]: write it, make a PDF of it, and submit the PDF.

- Logistics: assignments are handwritten, turned into a PDF and submitted.

[02:11:57] The instructor closes: he will mail the organisers, and if they arrange the class today he will mail the students. If there is no mail from him, there is no class. The lecture ends here (end of the transcript).
