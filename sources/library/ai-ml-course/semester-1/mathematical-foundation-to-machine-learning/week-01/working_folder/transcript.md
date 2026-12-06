# Transcript: Lecture 1 (MFML week 1, 2026-10-25)

The lecture made readable, joined from six cleaned parts. People appear as "the instructor" and "a student". Questions are marked [Q] and [A]; questions put to the class are [Instructor asks] and [Class]. Mis-heard terms are corrected and marked [heard: ...]; doubtful words are [unclear: ...]. Part 5 uses a second slide deck that is not in slides.pdf, marked [on screen: the other deck].

## Part 1 of 6 (00:01:54 to 00:22:11)

This part is the course introduction. Before any slide of the Lecture 1 deck is shown, the instructor walks through the course page on the learning portal and the course handout: the course code, the course outcomes, the prescribed and reference books, the topics of all sixteen sessions with a short reason why each matters for machine learning, a picture example of matrix approximation, and the evaluation plan (assignments, quizzes, mid exam and comprehensive exam). The screen shows the portal and the handout throughout; no Lecture 1 slide and no notes page is on screen in this part. Greetings and the screen-sharing check are left out.

### How the class will run

[00:02:21] The instructor asks the class to stop him wherever something is not clear. The class is meant to be interactive rather than a one-man show: sometimes he will ask questions, sometimes the students will ask him. The lecture starts at 8:21 while the others join.

### The course page on the portal

[00:02:21] [on screen: the course handout] The course is Mathematical Foundations for Machine Learning.

- Course code: AIMLCZC416 [heard: AIMLCZC 416, AMLGHC 416]; the portal lists it under semester 1 of 2026 [unclear: S126]. Students must write this code on every examination and assignment.

[00:03:54] [on screen: the course page on Taxila, the university's learning portal] The handout is also on Taxila, the database the university keeps for its courses. On Taxila the student opens the course list and picks this course. The course page shows:

- The faculty (the instructor) and the course coordinator.
- The handout.
- Announcements: used to tell students, for example, the day of a quiz or the day an assignment closes.
- A general discussion board for questions and answers, and previous question papers.
- Quiz 1: hidden from students until it starts. It will be held before about session 4 or 5 [unclear: "before the session for five"]; it is opened at that time and students press Start attempt to take it. No questions have been added yet.
- Assignment 1: students upload their assignment documents in this place on the portal.
- Lecture slides: lecture 1 slides, lecture 2 slides, and so on, posted by lecture.

### Course outcomes and why the mathematics matters

[00:06:58] The handout lists the course outcomes (COs) and programme outcomes (POs). Course outcomes are what a student can do after completing the course. The first is to introduce concepts in linear algebra and to use them as a platform for machine learning, that is, to see how algebra is used in machine learning.

The instructor comments that many people think that using code is computer science and nothing more. That is not the case: when someone uses an algorithm, mathematics is the backbone of that algorithm, and the class will come to feel this as the course goes on.

[00:09:55] He adds a point about practice. Talking only about code does not give a good impression. When a person can also talk about the mathematics, an interviewer or a client sees their proficiency; when there is a bug and the person explains it in mathematical terms, the client is more satisfied.

### Textbooks and reference books

[00:07:59] [on screen: the prescribed textbook, opened from the library]

- Textbook 1: *Mathematics for Machine Learning* [heard: "Mathematical permission learning"; the author heard as "Decent router"].
- Textbook 2: *Linear Algebra and Optimization for Machine Learning* [heard: "Algebra and Optimization for Machine Learning"], for the algebra and optimization parts.
- The handout also lists reference books; the class will mostly not use them.
- Books can be downloaded through the university's OpenAthens library access; the operations team ran an orientation session on using the library services.
- [00:10:56] Extra books the instructor suggests: a linear algebra textbook by a well-known author [unclear: the name is garbled; probably *Linear Algebra and Its Applications*], and "the famous book that everybody follows" for algebra [unclear: probably *Introduction to Linear Algebra*]. Exercises will sometimes be set from that book. For calculus, *Thomas' Calculus* [heard: "Thomas algorithm"], also available from the library. For machine learning topics, sometimes the deep learning book [unclear: heard as "the good fellow"]. He will share these with the class.

### What the sixteen sessions cover

[00:11:45] [on screen: the session plan in the handout]

**Lecture 1, solving systems of linear equations.** Most students will have met solving systems of linear equations with matrices at B.Tech level. The same is covered here, but from the basics, so students without that background need not worry.

**Lecture 2, vector spaces.** This will be new to most of the class: what a vector space is, linear independence, and a basis. These are essential. As an example, principal component analysis (PCA) reduces dimensionality. In a very big data set some columns (features) may be redundant: they can be expressed as a linear combination of the other columns. The idea of a basis is what identifies such columns. To understand a basis one must first understand linear independence and dependence, and before that, what a vector space is.

**Length, distance and angles.** To find the similarity between features, or the redundancy among them, one needs the length of a column, the distance between columns and the angle between columns. The course covers these.

**Matrix decompositions.** Also very important in machine learning: eigen decomposition [heard: "eigenvector decomposition"], and above all the singular value decomposition [heard: "single value decomposition"], which the instructor stresses as very, very important. Then matrix approximation.

[00:14:48] **Matrix approximation, shown on an image.** [on screen: a page of textbook 1 with an original photograph and its rank 1, rank 2 and rank 5 approximations] Matrix approximation is used when dealing with images, and for any big data set. The instructor shows a clear original image, then the same image represented by an approximate matrix of rank 1, of rank 2 and of rank 5. The low ranks are very blurred or a little blurred; at rank 5 the objects in the picture can already be identified and the picture is fairly clear. Storing the original image takes much space, while the rank 5 approximation stores the objects in far less space. Approximating the original matrix by a rank 5 matrix is what matrix approximation means. He says this is only a glimpse and the topic will be covered in detail later. [unclear: at 00:14:48 he asks something like "what is the importance of matrix approximation", referring to the textbook page he had opened.]

[00:16:08] **Vector calculus and optimization.** In machine learning and deep learning, the loss function is evaluated and must be minimized. As it is minimized, the weight matrix and the bias matrix are updated, and this is done with vector calculus. The course covers gradients: the gradient of a function with respect to a vector, the gradient of a matrix with respect to a vector, and the gradient of a matrix with respect to a matrix. Then backpropagation and automatic differentiation, and continuous optimization: convex optimization and nonlinear optimization.

[00:17:11] **PCA and support vector machines.** Principal component analysis comes in lecture 11 or 12; the plan shows it in lecture 12 and continuing in lecture 13 with some other topics. After that come support vector machines (SVMs) [heard: "support vector missions"]: the class meets them in its machine learning course, and here it sees how SVMs are handled mathematically. Lecture 14 covers the mathematical framework for SVMs, the primal and dual problems, and the Karush-Kuhn-Tucker (KKT) conditions [heard: "Ranjit Dutta conditions"]. Lecture 16 covers the nonlinear SVM and kernels.

[00:18:18] The handout gives the plan session by session and hour by hour: 16 sessions of 2 hours each.

### Course logistics

[00:18:18]

- No lab work. The instructor will show some Matplotlib or Python code.
- Assignments may ask students to write pseudo-code, for example a Python pseudo-code for a given scenario. This is for assignments rather than the examinations. The introduction to Python classes held earlier can be used for this.
- No project, no case study and no simulations.
- [00:20:08] Two assignments, each worth 10 percent, and two quizzes. The dates in the handout will change.
- The quizzes [unclear: heard as "phase one, phase two"] and the two assignments are online.
- The mid exam is closed book. The handout lists 1.5 hours and 30 percent of the weight [unclear: it is not clear whether these figures belong to the mid exam or the comprehensive exam].
- The comprehensive (end) exam is open book, with a strict meaning. Students may not bring their own papers, and a photocopy of the prescribed textbook is not allowed. Only the original printed (hard cover) prescribed textbooks are allowed, together with the PPT slides given in the course and any material the operations team provides. Nothing else is allowed.
- [00:21:10] The mid exam covers lectures 1 to 8. The comprehensive exam follows lectures 9 to 16 [unclear: whether it covers lectures 9 to 16 only, or the whole course].
- [00:22:11] The handout lists the expected learning outcomes for each lecture, and the instructor will share them. For lecture 1 they are the classification of solutions of linear systems, the Gauss-Jordan elimination method, and finding the inverse of a matrix. He shows the outcomes for lectures 2, 3 and 4 up to lecture 8 and asks the class to read through them.

(The part ends here, as the instructor finishes going over the handout's outcomes; the next part continues from this point.)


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


## Part 3 of 6 (00:42:46 to 01:03:36)

This part finishes the idea of a vector: a point in the plane, the position vector to it and the column vector that holds its coordinates (notes page 1). The instructor then starts systems of linear equations (slide 4). He shows where linear equations come up in a neural network, then sets up the manufacturing problem as four equations in three unknowns (slides 5 to 7). He solves two lines by elimination and shows the three things a pair of lines can do: meet at one point, run parallel, or coincide (notes page 1, and the idea of slides 13 to 16). He moves to three variables, where each equation is a plane (slide 17), and works the two examples of slides 9 and 10: one with no solution and one with a single solution. The part ends as he types the equations of slide 10 into a graphing tool.

### A point, a position vector and a column vector (notes page 1)

[00:42:46] The instructor draws the x-axis and the y-axis, with the origin $O$ and a point $P(a, b)$ (notes page 1, bottom). The length along the x-axis is $a$ units, and the length parallel to the y-axis is $b$ units. Along the x-axis the unit vector is $\hat{i}$, and along the y-axis the unit vector is $\hat{j}$. Multiplying the distance $a$ by $\hat{i}$ gives the vector $a\hat{i}$; multiplying $b$ by $\hat{j}$ gives the vector $b\hat{j}$. Adding these two vectors gives a third vector, $\overline{OP}$:

$$\overline{OP} = a\hat{i} + b\hat{j}$$

What started as the point $(a, b)$ is now written as the vector $\overline{OP}$.

[00:43:47] In matrices, the same thing is written as a column vector:

$$P(a, b) \;\longrightarrow\; \overline{OP} = a\hat{i} + b\hat{j} \;\longrightarrow\; \begin{bmatrix} a \\ b \end{bmatrix}$$

These three forms are related: a point can be written as a position vector, and that can be written as a column vector. The position vector is the high school vector. In a matrix, each column is a vector, and the class should keep this in mind.

He recalls the definition from slide 2: a vector is any special object that can be added to another and multiplied by a scalar to give another object of the same kind. After these two operations the result must be the same kind of object as before. So polynomials can also be treated as vectors, as he said earlier.

[00:44:49] Matrices can be treated as vectors too: adding two matrices gives a matrix.

### Where linear equations come up: a neural network

[00:44:49] Next the class turns to systems of linear equations (slide 4): how to solve them and how many solutions exist. Before that, the instructor shows where they come up. He assumes the class has some idea of deep learning, of how neurons and hidden layers work, since the students come from the IT industry.

[00:45:44] [on screen: a hand-drawn network with an input layer and a first hidden layer of three neurons; the instructor reduces each layer to a few nodes to keep it simple] An input $x$ is fed to the first hidden layer. Feeding it to the first neuron brings in a weight matrix $W_1$ and a bias $b_1$; feeding it to the second neuron brings in $W_2$ and $b_2$; and so on. Each neuron computes an output $\hat{y}$:

$$\hat{y}_1 = W_1 x + b_1, \qquad \hat{y}_2 = W_2 x + b_2, \qquad \hat{y}_3 = W_3 x + b_3$$

[00:46:48] These are all linear equations. To see this, he rewrites the first one as

$$W_1 x - \hat{y}_1 + b_1 = 0$$

and compares it with the general line $ax + by + c = 0$ [unclear: the captions give "a X plus BY plus CF"; the comparison he makes fits $ax + by + c = 0$]. In place of $a$ there is $W_1$; the coefficient of $\hat{y}_1$ is $-1$, so $b = -1$; and in place of $c$ there is $b_1$. So a layer of neurons is a set of linear equations, and this is a structure the class can picture from deep learning.

### The manufacturing problem (slides 5 to 7)

[00:46:48] The second example is a manufacturing problem (slide 5). The instructor says this kind of problem also matters later for optimization techniques. A furniture company produces three types of kits: a basic chair kit [heard: basic child], a table kit and a cabinet kit.

[00:47:48] Each kit needs specific amounts of four resources: wood, labour hours, machine time and shipping effort. Machine time is limited because a machine cannot work continuously. Making each kit [unclear: the captions garble this word] uses different amounts of these resources. The company has a limited supply of each resource, and all the constraints must be met exactly. The instructor states the objective as finding how many units of each kit (basic chair, table, cabinet) to make to get the most profit. (Slide 5 states it as using the available resources fully while meeting all the limits.)

[00:48:54] He reads the table on slide 6:

| Resource | Basic chair kit ($x_1$) | Table kit ($x_2$) | Cabinet kit ($x_3$) | Total available |
|---|---|---|---|---|
| Wood | 1 unit | 2 units | 1 unit | 9 units |
| Labour hours | 2 hours | 1 hour | 1 hour | 8 hours |
| Machine time | 1 hour | 1 hour | 2 hours | 7 hours |
| Shipping effort | 3 effort units | 1 effort unit | 2 effort units | 11 effort units |

For wood: 9 units are available in total; one chair needs 1 unit, one table needs 2 units, one cabinet needs 1 unit. For labour: one chair needs 2 hours, one table 1 hour, one cabinet 1 hour, with 8 hours in total. Turning a scenario like this into equations is called mathematical modelling.

[00:49:57] If the company made only one chair, one table and one cabinet, it would not make its profit. It has to make as many of each as it can with the resources it has. The resources must not be exceeded, and they should all be used, since no extra material can be supplied. So suppose the company makes $x_1$ chairs, $x_2$ tables and $x_3$ cabinets. The task is to find these numbers (it may be one, two, three and so on of each).

[00:49:57] From the first row, the wood: one chair uses 1 unit, so $x_1$ chairs use $1 \cdot x_1$ units. [00:51:00] One table uses 2 units, so $x_2$ tables use $2x_2$ units. One cabinet uses 1 unit, so $x_3$ cabinets use $1 \cdot x_3$ units. The total must equal the 9 units available:

$$x_1 + 2x_2 + x_3 = 9$$

In the same way, labour hours give

$$2x_1 + x_2 + x_3 = 8$$

[00:52:02] Machine time (one hour for a chair, one for a table, two for a cabinet) gives

$$x_1 + x_2 + 2x_3 = 7$$

and shipping effort gives

$$3x_1 + x_2 + 2x_3 = 11$$

All the equations taken together are called a system of equations (slide 7):

$$\begin{aligned}
x_1 + 2x_2 + x_3 &= 9 \\
2x_1 + x_2 + x_3 &= 8 \\
x_1 + x_2 + 2x_3 &= 7 \\
3x_1 + x_2 + 2x_3 &= 11
\end{aligned}$$

The question now is how to solve it.

### Two lines that meet at one point (notes page 1)

[00:52:02] To start from high school, the instructor takes two straight lines:

$$x - 2y = 4, \qquad x + 2y = 2$$

[Instructor asks] [00:53:06] How do you find the point where these two lines intersect?

[Class] [00:53:15] A student says: solve for $x$ and $y$, and the values that come out give the point of intersection. The instructor agrees.

[00:53:26] Adding the two equations cancels $-2y$ and $+2y$:

$$2x = 6 \quad\Rightarrow\quad x = 3$$

Substituting $x = 3$ back into either equation gives $y$. Using the second:

$$3 + 2y = 2 \quad\Rightarrow\quad 2y = -1 \quad\Rightarrow\quad y = -\tfrac{1}{2}$$

So the point of intersection is $(x, y) = \left(3, -\tfrac{1}{2}\right)$ (notes page 1, circled).

To show what this means physically, he plots two lines in a graphing tool [on screen: two lines in 2D crossing at one point; he names them as $x + 2y = 4$ and $x - 2y = 3$, which may be slips for the pair above]. [00:54:27] They cross at one point, and that point is what the calculation finds: the place where the two lines meet.

### Parallel lines: no solution

[00:54:27] He changes the second equation:

$$x + 2y = 4, \qquad x + 2y = 10$$

and asks the class to try to solve these on paper, to find $x$ or $y$.

[Class] [00:55:05] A student says the lines will not intersect.

[00:55:05] The instructor says to set aside intersection for a moment: when you try to cancel $x$ or $y$, what happens? Both variables cancel. [Class] Students agree that all the variables cancel.

[00:55:28] So these two lines do not meet anywhere: they run parallel. Only when lines intersect can one talk about a solution. If they do not intersect, no solution exists, and the two equations cannot be solved.

### Coinciding lines: infinitely many solutions

[00:55:33] He changes the second equation again:

$$x + 2y = 4, \qquad 2x + 4y = 8$$

and asks the class to try solving again.

[Class] [00:56:19] A student says all the variables cancel again.

[00:56:22] Both cancel again, but something different is going on: these two equations are one and the same. He sums up the three cases (notes page 1, right side):

1. The first pair intersected at a single point, and that point was the solution.
2. $x + 2y = 4$ and $x + 2y = 6$ (the value on notes page 1; on screen it was 10) are two parallel lines that never intersect. So no solution exists. He writes this with the symbol $\nexists$, "there does not exist", the crossed-out form of $\exists$, "there exists": $\nexists$ any solution.
3. [00:56:22] $x + 2y = 4$ and $2x + 4y = 8$.

[00:57:22] In the third case, 2 is a common factor of every term of the second equation. Dividing it out gives $x + 2y = 4$, the same equation as the first. In the graphing tool he draws one in green and the other in red, and the two lines lie on top of each other. When two lines meet at a single point, that point is the one solution. When they coincide everywhere, every point on them is a solution. [00:58:23] There are infinitely many points on a line, so there are infinitely many solutions: any point on the line is a solution (notes page 1: "infinitely many soln").

### Solving the manufacturing system

[00:58:23] Back to the manufacturing system. The instructor says that if the class takes two of the equations and eliminates $x_1$, they get one equation in $x_2$ and $x_3$; doing the same with another pair, and then eliminating $x_2$ or $x_3$ between the results, gives the answer. He says this is not much work [unclear: the captions give "that is not a great job"]. The solution is (slide 7):

$$x_1 = 2, \qquad x_2 = 3, \qquad x_3 = 1$$

That is, make 2 chair kits, 3 table kits and 1 cabinet kit.

### From lines to planes (slide 17)

[00:58:23] The earlier examples had two variables, $x$ and $y$, so they could be drawn in 2D. To picture three variables, one has to go to 3D. [00:59:23] In 2D each equation is a straight line; in 3D each equation is a plane (slide 17).

[00:59:23] [on screen: the graphing tool; he edits one line to an equation with $x - 4y$ [unclear: the rest of the equation and the meeting point he names, "at this point 4", cannot be made out], shows the lines crossing at a point, then switches to a 3D view] The same equations in 3D become planes. He plots

$$x + y + z = 3$$

which shows as a blue plane; the black one is the horizontal plane of the axes.

[01:00:27] He adds a second plane [unclear: an equation with $x$ minus some term, equal to 6]. The two planes intersect, and where they meet a straight line forms. He compares it to a book held open in a V shape: the left page is one plane and the right page is another, and where the two pages meet there is a line. So when two planes intersect, the result is a straight line.

[01:01:28] He shows the line on screen. Every point on that line is a solution of the two equations. This is how the class can picture the solutions in 3D.

### Does a linear system always have a solution? (slides 8 and 9)

[01:01:28] The instructor asks whether a linear system always has a solution (slide 8). As he showed, when lines are parallel there is no solution; when they are not parallel, there is one.

He works the example on slide 9:

$$\begin{aligned}
x_1 + x_2 + x_3 &= 3 \\
x_1 - x_2 + 2x_3 &= 2 \\
2x_1 + 3x_3 &= 1
\end{aligned}$$

The last equation has only $x_1$ and $x_3$, so he eliminates $x_2$ from the first two. Adding the first and second equations:

$$2x_1 + 3x_3 = 5$$

But the third equation says

$$2x_1 + 3x_3 = 1$$

[01:02:33] The same left-hand side equals 5 in one equation and 1 in the other. That is a contradiction, so the equations cannot all be satisfied. He gives an everyday comparison: you cannot say that 5,00,000 equals 1,00,000 (five lakh equals one lakh); 5,00,000 equals 5,00,000, and there is no way to match 5,00,000 with 1,00,000. So this system has no solution. Here the two are parallel to each other: when they are parallel, no solution exists, and when they coincide, there are infinitely many solutions. So one has to check whether they are parallel or not.

### A system with exactly one solution (slide 10)

[01:02:33] He changes the third equation, as on slide 10:

$$\begin{aligned}
x_1 + x_2 + x_3 &= 3 \\
x_1 - x_2 + 2x_3 &= 2 \\
x_2 + x_3 &= 2
\end{aligned}$$

Now the third equation has only $x_2$ and $x_3$, so he eliminates $x_1$ from the first two. [01:03:36] Subtracting the second equation from the first (the signs change when subtracting):

$$(x_1 + x_2 + x_3) - (x_1 - x_2 + 2x_3) = 3 - 2 \quad\Rightarrow\quad 2x_2 - x_3 = 1$$

Together with the third equation:

$$\begin{aligned}
2x_2 - x_3 &= 1 \\
x_2 + x_3 &= 2
\end{aligned}$$

Adding these cancels $x_3$:

$$3x_2 = 3 \quad\Rightarrow\quad x_2 = 1$$

From $x_2 + x_3 = 2$, $x_3 = 1$. Then from the first equation, $x_1 = 3 - 1 - 1 = 1$. So

$$x_1 = x_2 = x_3 = 1$$

and the three planes meet at a single point. (Slide 10 reaches the same answer by a different route: from the first and third equations it gets $x_1 = 1$ first, then substitutes into the second to get $-x_2 + 2x_3 = 1$, and adds that to the third to get $3x_3 = 3$.)

[01:03:36] To show how the three planes meet at a single point, he starts typing the equations into the graphing tool: the first, $x_1 + x_2 + x_3 = 3$, then the second, $x_1 - x_2 + 2x_3 = \ldots$ [the part ends here, mid-sentence, while he is entering the second equation].


## Part 4 of 6 (01:04:41 to 01:26:49)

This part finishes the geometric picture of linear systems and starts the matrix method. The instructor shows the three planes of the slide 10 system in a 3D graphing tool and how they meet at one point, then goes back over the 2D cases of slides 14 to 16 (one point, a whole line, no solution). Because nothing above three dimensions can be drawn, he brings in matrices: he writes a system as a matrix equation $AX = b$, defines the coefficient matrix, the variable matrix, the right-hand side matrix and the augmented matrix (notes page 2), and solves a two-equation example by row operations on the augmented matrix. He then lists the three elementary row operations (notes page 3, the same list as slide 40), shows on a general $3 \times 3$ matrix how the entries below the diagonal are made zero one column at a time, and names the result the echelon form. Along the way he defines the diagonal, upper and lower triangular elements, and square and rectangular matrices. The part ends as he asks the class whether matrix multiplication needs to be covered.

### Three planes meeting at one point (slide 10, 3D graphing tool)

[01:04:41] The instructor takes the system from the end of the previous part and renames the variables $x_1, x_2, x_3$ as $x, y, z$:

$$
\begin{aligned}
x + y + z &= 3 \\
x - y + 2z &= 2 \\
y + z &= 2
\end{aligned}
$$

[on screen: a 3D graphing tool showing the three planes] He points out that any two of the planes meet in a line: one line is common to the first and second planes, another line is common to another pair. The question is what is common to all three planes.

[01:05:44] When all three planes are taken together, only one corner point is common to them. That point is the solution, which is why the system has a unique solution: the three planes intersect at a single point. (From the previous part, that point is $x = y = z = 1$.) [unclear: "That you can use ones", possibly an invitation to try the tool]

### The three cases in two dimensions (slides 14 to 16)

[01:06:30] He goes back to the geometric pictures in two variables. On slide 14 the two lines $2x_1 - 4x_2 = 1$ and $4x_1 + 4x_2 = 5$ intersect at a single point, so solving them gives one point. Adding the two equations cancels $x_2$:

$$
6x_1 = 6 \quad\Rightarrow\quad x_1 = 1.
$$

Putting $x_1 = 1$ into the first equation gives $2 - 4x_2 = 1$, so $-4x_2 = -1$ and $x_2 = \tfrac{1}{4}$. The point of intersection is $\left(1, \tfrac{1}{4}\right)$.

When the two equations describe the same line (slide 15, both constraints are $4x_1 + 4x_2 = 5$), every point on that line satisfies both, so there are infinitely many solutions.

[01:07:32] On slide 16 the lines are $4x_1 + 4x_2 = 5$ and $x_1 + x_2 = 10$. Dividing the first by 4, since 4 is common to every term, gives $x_1 + x_2 = \tfrac{5}{4}$. The same left-hand side cannot equal both $\tfrac{5}{4}$ and $10$, so this is impossible: the lines are parallel, they do not intersect, and no solution exists.

### Why matrices: systems that cannot be drawn

[01:07:32] In 2D and 3D these cases can be seen by drawing: one can check whether the lines are parallel, coinciding or intersecting. For a higher-dimensional equation such as

$$
a_1x_1 + a_2x_2 + a_3x_3 + a_4x_4 + \dots + a_{50}x_{50} = b_1
$$

nothing can be drawn: from four dimensions onwards it cannot be visualised. So the question is how to generalise.

[01:08:35] As the dimension grows the picture is no longer available, so the course introduces matrices. The theory of matrices tells how many solutions a system has: whether a solution exists, and if it does, whether it is unique or there are infinitely many.

### A system as a matrix equation (notes page 2)

[01:08:35] He takes the earlier example

$$
\begin{aligned}
x - 2y &= 4 \\
x + 2y &= 2
\end{aligned}
$$

The coefficient of $x$ is 1 in both equations, so the $x$ terms are collected into the column $(1, 1)$ times $x$. The coefficient of $y$ is $-2$ in the first equation and $2$ in the second, giving the column $(-2, 2)$ times $y$:

$$
\begin{bmatrix} 1 \\ 1 \end{bmatrix} x + \begin{bmatrix} -2 \\ 2 \end{bmatrix} y = \begin{bmatrix} 4 \\ 2 \end{bmatrix}
$$

[01:09:36] Putting the first column and the second column side by side, with the variables as a column, gives the matrix equation:

$$
\begin{bmatrix} 1 & -2 \\ 1 & 2 \end{bmatrix}
\begin{bmatrix} x \\ y \end{bmatrix}
=
\begin{bmatrix} 4 \\ 2 \end{bmatrix}
$$

To check it, he uses the usual rule of matrix multiplication, a row times a column. The first row times the column gives $1 \cdot x - 2 \cdot y$, which must equal the first entry, 4: that is $x - 2y = 4$. The second row times the column gives $x + 2y$, which must equal the second entry, 2. The same system comes back, so any system of equations can be put into a corresponding matrix form.

### The general system of m equations in n variables (notes page 2)

[01:10:39] He writes the general system with $m$ equations and $n$ variables:

$$
\begin{aligned}
a_{11}x_1 + a_{12}x_2 + \dots + a_{1n}x_n &= b_1 \\
a_{21}x_1 + a_{22}x_2 + \dots + a_{2n}x_n &= b_2 \\
&\ \ \vdots \\
a_{m1}x_1 + a_{m2}x_2 + \dots + a_{mn}x_n &= b_m
\end{aligned}
$$

The $n$ variables are collected as $X = [x_1, x_2, \dots, x_n]^T$ and the right-hand sides as $b = [b_1, b_2, \dots, b_m]^T$.

[01:11:40] As in the small example, the coefficients of $x_1$ form the first column, the coefficients of $x_2$ form the second column ($a_{12}, a_{22}, \dots, a_{m2}$), and so on up to the last column ($a_{1n}, a_{2n}, \dots, a_{mn}$):

$$
\begin{bmatrix}
a_{11} & a_{12} & \cdots & a_{1n} \\
a_{21} & a_{22} & \cdots & a_{2n} \\
\vdots & \vdots & & \vdots \\
a_{m1} & a_{m2} & \cdots & a_{mn}
\end{bmatrix}
\begin{bmatrix} x_1 \\ x_2 \\ \vdots \\ x_n \end{bmatrix}
=
\begin{bmatrix} b_1 \\ b_2 \\ \vdots \\ b_m \end{bmatrix}
$$

The horizontal lines of entries are the rows; there are $m$ of them.

[01:12:43] The vertical ones are the columns, column 1 to column $n$, so there are $n$ columns. He asks the class to keep this in mind: the number of columns equals the number of variables, and the number of rows equals the number of equations. The matrix is $m \times n$.

### Coefficient matrix, variable matrix and augmented matrix (notes page 2)

[01:12:43] Back to the example $x - 2y = 4$, $x + 2y = 2$: the first column is $(1, 1)$ and the second is $(-2, 2)$.

[01:13:51] He names the three parts: $A$ is the coefficient matrix, $X$ is the variable matrix, and $b$ is the right-hand side matrix. The system has the form

$$
AX = b.
$$

Combining $A$ and $b$ into one matrix gives the augmented matrix, written $[A \mid b]$. The vertical line only separates $A$ from $b$:

$$
[A \mid b] = \left[\begin{array}{cc|c} 1 & -2 & 4 \\ 1 & 2 & 2 \end{array}\right]
$$

### Solving the example by row operations (notes page 2)

[01:14:52] By hand, the system was solved by subtracting the second equation from the first. The $x$ terms are the same, so they cancel; $-2y - 2y = -4y$, and $4 - 2 = 2$, so $-4y = 2$ and $y = -\tfrac{1}{2}$. Back-substituting $y$ into the first equation then gives $x$.

What that did was eliminate $x$ from one equation. He calls the entry 1 in the first row and first column the key element: it is used to make the entry below it zero. The first row is $R_1$ and the second row is $R_2$. The operation is to subtract row 1 from row 2, written $R_2 \to R_2 - R_1$.

[01:15:52] Row 2 is $(1, 2 \mid 2)$ and row 1 is $(1, -2 \mid 4)$. Subtracting changes the signs of row 1's entries: $1 - 1 = 0$, $2 - (-2) = 4$, and $2 - 4 = -2$. Only row 2 changes; row 1 stays as it is:

$$
\left[\begin{array}{cc|c} 1 & -2 & 4 \\ 1 & 2 & 2 \end{array}\right]
\xrightarrow{R_2 \to R_2 - R_1}
\left[\begin{array}{cc|c} 1 & -2 & 4 \\ 0 & 4 & -2 \end{array}\right]
$$

[Instructor asks] [01:15:52] Is there any doubt, or is it clear?

[Class] [01:16:41] Two students say yes, it is clear.

[01:16:43] In equation form: equation 1 is kept as $x - 2y = 4$. Equation 2 changes: $x - x = 0$, $2y - (-2y) = 4y$, and $2 - 4 = -2$, so it becomes $4y = -2$. The matrix above says exactly this: the first row is still $1, -2 \mid 4$, and the second row has $x$ coefficient 0, $y$ coefficient 4, and right-hand side $-2$. So the elimination done by hand earlier can be written in matrix form and carried out as operations on the rows. He calls this the algorithmic approach: because it is a fixed procedure, it works in two, three or any higher number of dimensions.

[01:17:45] Next he changes row 2 again by dividing it by 2, written $R_2 \to \tfrac{R_2}{2}$. Row 1 is not touched:

$$
\left[\begin{array}{cc|c} 1 & -2 & 4 \\ 0 & 4 & -2 \end{array}\right]
\xrightarrow{R_2 \to \frac{1}{2} R_2}
\left[\begin{array}{cc|c} 1 & -2 & 4 \\ 0 & 2 & -1 \end{array}\right]
$$

The equations are now $x - 2y = 4$ and $2y = -1$, so $y = -\tfrac{1}{2}$ [heard: "Y is equal to -1 meters"]. (From the first equation, $x = 4 + 2y = 3$, matching the earlier answer $(3, -\tfrac{1}{2})$.)

He writes the changed system as $AX = b$ again, with the modified $A$ and the changed right-hand side:

$$
\begin{bmatrix} 1 & -2 \\ 0 & 2 \end{bmatrix}
\begin{bmatrix} x \\ y \end{bmatrix}
=
\begin{bmatrix} 4 \\ -1 \end{bmatrix}
$$

[01:18:46] Row times column gives $x - 2y = 4$ and $0 \cdot x + 2y = -1$, the same system as before.

[01:18:46] This algorithmic approach is what makes large systems manageable. As the number of equations or variables grows, solving by hand takes a very long time. Computers work very fast and accurately, so the method is developed as an algorithm that a machine can run. The operations used here, $R_2 \to R_2 - R_1$ and $R_2 \to \tfrac{1}{2}R_2$, have a name.

### Elementary row operations (notes page 3, slide 40)

[01:19:50] They are called elementary row operations. [01:20:06] He expects the class to remember them from their engineering degree. There are three.

[01:20:35] 1. Any two rows can be swapped [heard: "swiped"]: row $i$ goes to the place of row $j$ and row $j$ to the place of row $i$, at the same time. Written $R_i \leftrightarrow R_j$.

2. Any row can be multiplied by a scalar, and the scalar must be non-zero. If the second row were multiplied by 0, it would become all zeros, which removes the second equation. One may modify the equations, but one has no authority to remove or nullify any of them. [01:21:37] So the operation is $R_i \to \lambda R_i$ with $\lambda \neq 0$. Dividing row 2 by 2 in the example was this operation: dividing by 2 means multiplying by $\tfrac{1}{2}$.

3. A multiplied row can be added to another row: a multiple of row $j$ is added to row $i$, and row $i$ changes. Written $R_i \to R_i + \lambda R_j$.

[01:22:39] Only these three basic operations are needed, and they are called elementary operations. They were already used in the last example.

### Elimination on a 3 by 3 matrix, and the echelon form (notes page 3)

[01:22:39] He shows the aim on a general $3 \times 3$ matrix:

$$
\begin{bmatrix}
a_{11} & a_{12} & a_{13} \\
a_{21} & a_{22} & a_{23} \\
a_{31} & a_{32} & a_{33}
\end{bmatrix}
$$

$a_{11}$ is the key element. Using it, the two entries below it, $a_{21}$ and $a_{31}$, are made zero. Row 1 stays the same; rows 2 and 3 change.

[01:23:42] The operations are of the form $R_2 \to R_2 - (\ )R_1$ and $R_3 \to R_3 - (\ )R_1$, with a suitable multiple of row 1 in each. Because of these operations the other entries of rows 2 and 3 change too, written with a dash:

$$
\begin{bmatrix}
a_{11} & a_{12} & a_{13} \\
0 & a_{22}' & a_{23}' \\
0 & a_{32}' & a_{33}'
\end{bmatrix}
$$

The job of row 1 is now over. Next, $a_{22}'$ becomes the key element, and the same kinds of operation on row 3 make $a_{32}'$ zero. Then $a_{33}'$ changes again, to $a_{33}''$:

$$
\begin{bmatrix}
a_{11} & a_{12} & a_{13} \\
0 & a_{22}' & a_{23}' \\
0 & 0 & a_{33}''
\end{bmatrix}
$$

[01:24:46] He recalls some basic terms. The entries $a_{11}, a_{22}, a_{33}$ form the diagonal. The three entries above the diagonal ($a_{12}, a_{13}, a_{23}$) are the upper triangular elements, and the three below it ($a_{21}, a_{31}, a_{32}$) are the lower triangular elements. These need a square matrix. A matrix with 3 rows and 3 columns is square. In general an $m \times n$ matrix has $m$ rows and $n$ columns: when $m \neq n$ it is a rectangular matrix, and when $m = n$ it is a square matrix.

[01:25:46] Here the matrix is $3 \times 3$. The diagonal exists only for square matrices. Each time, the elimination makes the lower triangular entries zero, and the form that results is called the echelon form [heard: "example"].

### Matrix addition and multiplication

[01:25:46] He does not go through the basics of matrix addition and multiplication, since he expects these were covered in the class's earlier preparatory session [unclear: "0 class", probably a bridge or foundation class]. Matrix addition is component-wise.

[Instructor asks] [01:26:49] Is it necessary to talk about matrix multiplication?

(The part ends here, before the class answers; the replies open part 5.)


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


