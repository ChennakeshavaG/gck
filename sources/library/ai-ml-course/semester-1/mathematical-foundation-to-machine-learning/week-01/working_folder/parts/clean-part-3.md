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
