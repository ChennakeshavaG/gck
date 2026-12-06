## Part 2 of 6 (00:23:08 to 00:41:46)

This part ends the course logistics and starts Lecture 1. The instructor explains why linear algebra matters for machine learning: a machine learning algorithm learns a pattern from a data set instead of following written instructions, and a data set is a matrix. He then defines what "linear" means (notes page 1), shows how a linear equation is a line in two variables, a plane in three and a hyperplane in four or more, and why hyperplanes matter in classification. Finally he redefines a vector by closure under addition and scalar multiplication, with polynomials as an example (notes page 1, slide 2).

### Course logistics (end)

[00:23:08] Logistics: the prescribed textbooks are textbook one and textbook two. The instructor asks whether there are any doubts about the examination or about how to use Taxila [unclear: the course's online learning platform].

### Why linear algebra comes first: rules versus data

[00:23:37] Turning to Lecture 1 (slide 1), the instructor says it covers the theory of matrices and how to solve systems of equations. Before saying why this matters in a course called Mathematical Foundations for Machine Learning, he asks what machine learning is.

[00:23:37] He starts with an ordinary program that tells whether a number is even or odd. In Python one takes a number $n$ as input, converts it to an integer with `int(input(...))`, and then writes: if $n$ divided by 2 leaves remainder 0 (`if n % 2 == 0:`), print that it is an even number; else print that it is an odd number. He notes that in Python the `if` statement and the other conditional statements end with a colon. Here the programmer has given standard instructions: ask the user for a number, and if this is the case it is even, otherwise it is odd.

[00:25:41] Machine learning works differently. Suppose he has an Excel sheet with two columns: a number, and whether it is even. 1: no, 2: yes, 3: no, 4: yes, 5: no, 6: yes. The answer column could be written as no/yes or as 0/1 (0 for no, 1 for yes). This data set is fed to an algorithm. The algorithm trains on the data set and on its own finds a pattern.

[00:25:41] The pattern is the structure of an even number: an even number can be written as 2 times some integer. For example $16 = 2 \times 8$. The number 5 cannot be put in the form $2m$ with $m$ an integer: one could write $5 = 2 \times \frac{5}{2}$, but $\frac{5}{2}$ is not an integer. An odd number has the structure $2n + 1$: $5 = 2 \times 2 + 1$. So "$2n$ form" means even and "$2n + 1$ form" means odd, and the algorithm finds this pattern itself when the data set is fed to the machine [heard: mission]. When the number is of the form $2n$, the label is yes; when it is of the form $2n + 1$ [heard: N plus 1], the label is no, an odd number.

[00:27:46] The rows given to the algorithm up to some point are the training set; the rows after it are the test set. When the test set is given to the trained algorithm, it classifies each number as even or odd. The algorithm has to work on its own. So from now on the class deals with data sets, not with standard instructions.

### A data set is a matrix

[00:27:46] The data set above (1 no, 2 yes, 3 no, 4 yes, and so on) is a matrix. From basic mathematics, a matrix is things arranged in rows and columns. A timetable is also a matrix: from 8:20 to 10:20 MFML, then from some later time [unclear: about 11:30 to 1:30] another class. Each row stands for something and the columns hold the corresponding things. Any list one prepares is a matrix in this sense, and that is why the course uses linear algebra.

### What "linear" means (notes page 1)

[00:28:48] Linear algebra deals with linear equations, such as $a_1 x + b_1 y = c_1$. This is a linear equation; it is the equation of a straight line.

[00:29:54] A curve is not linear. For example the parabola $y^2 = 4ax$ [heard: "curl"], or $x^2 = 4ay$. In these, one variable has power 1 and the other has power 2. When the power of a variable is not 1 (it is 2 or more), the equation is called nonlinear. In $a_1 x + b_1 y = c_1$, $x$ has power 1 and $y$ has power 1, so it is linear.

[00:29:54] The variables must also not multiply each other. The equation $ax + by + cxy = d$ is nonlinear, because in the term $xy$ two variables are multiplied. Each has power 1, but when they are multiplied the powers add, giving 2, so the power of that term is not 1. Power 1 means linear; otherwise nonlinear.

[00:30:58] The instructor heads the notebook page "Lect 01, 25/10/26" and writes the definition (notes page 1): **Linear:** the variables should have exponent 1 only, and they should be separated by $+$ or $-$ (and $=$), but not multiplied.

### Lines, planes and hyperplanes (notes page 1)

[00:32:07] Example: $ax + by + cz = d$. The terms are separated by plus signs and each variable has power 1, so it is linear.

[00:32:07] With only two variables, $ax + by = c$ is a straight line. Two variables use only the x-axis and the y-axis. This is $\mathbb{R}^2$: one real line times another real line gives the real line "whole squared", the two-dimensional representation [on screen: notes page 1, axes labelled $x$, $y$, $\mathbb{R}^2$, "2-dim", with a line drawn].

[00:32:07] With three variables $x, y, z$ there are three directions: the x direction, the y direction and the z direction. These form the space of the room. The instructor asks the class to look, from where they sit, at a corner of the room: the floor below, the opposite wall, the side wall. These planes together (plane 1, plane 2, plane 3, plane 4) create a three-dimensional real space [on screen: notes page 1, a sketch of three axes with shaded planes]. In this case the equation $ax + by + cz = d$ is not a space but a plane.

[00:33:12] A plane is like a razor blade. If one holds the blade at eye level and looks at it edge on, it looks like a straight line. So, the instructor says, a plane in 3D is a straight line in 2D.

[00:34:14] With more dimensions, for example $ax + by + cz + dw = e$ in four variables, one can no longer visualise it: people can visualise two and three dimensions but not four. Such an equation is called a **hyperplane** (notes page 1). All of these have powers 1 only and are separated by plus or minus, so all of them are linear.

### Hyperplanes in classification

[00:35:14] Hyperplanes are very important in classification. Suppose there are some red data points and some blue data points. A classifier should be a line that divides them, red points on one side and blue points on the other [on screen: notes page 1, two clusters of dots with a line between them, labelled "Hyper plane"]. That dividing line is called the hyperplane. A linear equation may be a straight line, a plane or a hyperplane, and in machine learning, when finding such a classifier, the class will use the linear algebra and theory of matrices of this first lecture.

### What a vector is

[Instructor asks] [00:35:14] Before the theory of matrices, the instructor introduces vectors and asks the class what a vector is.

[Class] [00:36:27] A student answers: anything that has magnitude and direction.

[00:36:32] The instructor says that is what was studied in physics and basic mathematics: whatever has a direction and a length or magnitude is a vector. That works only up to high school level.

[00:36:32] In this course the class deals with data sets, with a first feature $x_1$, a second feature $x_2$, and so on. Example: you are a data scientist at a real estate company, and the company gives you a data set and asks you to draw conclusions and find the optimal things. $x_1$ is the number of bedrooms, $x_2$ [heard: F2] the number of toilets, $x_3$ the distance from a prime location such as a railway station, bus station or schools, and a last column is the cost of the house [on screen: notes page 1, a table with columns headed #, #, distance, cost, with an arrow under each column].

[00:37:32] Each column is called a vector. But the column of costs, or of numbers of bedrooms, has no direction and no magnitude, and is still called a vector. So the idea of a vector has to be redefined.

[00:37:32] Take a collection of objects; call it $A$ [on screen: notes page 1, an oval labelled "vectors" with the name $A$]. Take any two objects $\bar{x}$ and $\bar{y}$ from it. Their sum must belong to the same collection: $\bar{x} + \bar{y} \in A$. Adding two objects of the kind collected must give an object of the same kind.

[00:38:37] Second, let $\lambda$ be a scalar, a real number other than zero: $\lambda \in \mathbb{R} \setminus \{0\}$. The instructor says $\lambda$ is taken non-zero because multiplying by zero makes the quantity zero, and there is no need to nullify it. Multiplying a vector by such a scalar must also stay in the collection: $\lambda \bar{x} \in A$.

[00:38:37] When the collection $A$ satisfies these two properties (the sum of any two of its members is in $A$, and any member times a non-zero scalar is in $A$), its objects are called vectors. The place where vectors live together is called a **vector space** (notes page 1). The instructor has not yet defined a vector space formally; for now, it is the space where vectors live. The properties a collection must satisfy to be a vector space come in Lecture 2.

### Polynomials as vectors (notes page 1, slide 2)

[00:40:45] The definition needs changing because sometimes one works with polynomials, for example polynomials of the form $ax^2 + bx + c$. Take $-x^2 + 3x + 1$ and $2x^2 + x - 3$. Adding them:

$$
(-x^2 + 3x + 1) + (2x^2 + x - 3) = x^2 + 4x - 2,
$$

since $-x^2 + 2x^2 = x^2$, $3x + x = 4x$ and $1 - 3 = -2$. The result is again a polynomial of degree 2. So each of these polynomials is a vector [on screen: notes page 1, the form $ax^2 + bx + c$ circled, with an arrow for scalar multiplication beside it]. A vector is not only a thing with a direction and a length.

[00:41:46] Whenever one works with objects of some form, if adding two of them gives an object of the same kind, and multiplying one by a scalar gives an object of the same kind, from the same set, then those objects are called vectors. As slide 2 says, vectors are not only the familiar geometric vectors from high school or intermediate level in 2D and 3D space, such as $a\hat{i} + b\hat{j}$ in 2D and $a\hat{i} + b\hat{j} + c\hat{k}$ in 3D. The instructor then moves on to draw such a geometric vector.

(The part ends here, mid-sentence, as the instructor starts the geometric vector; part 3 picks it up with the point $(a, b)$ and its column vector.)
