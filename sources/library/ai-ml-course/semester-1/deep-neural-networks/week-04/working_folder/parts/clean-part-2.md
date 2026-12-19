## Part 2 of 6 (00:22:33 to 00:44:05)

This part finishes the types of classification (binary, multi-class and multi-label, M page 6), then covers binary classification with a 0.5 threshold (M page 8), why linear regression alone does not give probabilities (M page 10), logistic regression as a linear combination passed through the sigmoid (M page 12), and the sigmoid function, its curve and its derivative (M pages 13 and 14). The instructor works a small numerical example of turning logits into probabilities. Five student questions are answered: on a numerical example, whether the sigmoid formula must be memorised, why the exponent has a minus sign, why the sigmoid is called an activation, and how the sigmoid behaves as z grows.

### Binary and multi-class classification (M page 6)

[00:22:33] The part opens mid-way through the types of classification. The instructor says binary classification is another name for an algorithm the class will meet: so far they have learned linear regression, and binary classification is also called logistic regression. Next is multi-class classification, where K (the number of classes) is greater than two, that is, there are more than two class labels. One example is handwritten digit recognition, where the digit can be 0 to 9, so it is a 10-class problem. Another is classifying images of animals into cat, dog and tiger: there are more than two classes, so it is multi-class.

### Multi-label classification (M page 6)

[00:23:38] In multi-label classification [heard: multi-level classification], each example can belong to several classes at the same time. The example is movie genres: a movie can be action as well as comedy [heard: committee], so its label is not a single class. Each training example can belong to more than one class.

[00:23:38] The course will mainly discuss the first two types, binary and multi-class. Multi-label classification is not discussed in detail because it is mostly like multi-class classification with a small change.

[00:24:39] The instructor expands the movie example. Suppose action, comedy, horror and romance are the four genres [heard: journals]. Otherwise this would be a four-class [heard: full class] classification problem, but a particular movie can be both action and comedy, so it is called multi-label classification.

### Binary classification and the 0.5 threshold (M page 8)

[00:24:39] Binary classification, as said before, means there is a decision boundary that tries to separate class 0 from class 1. Examples are spam or not spam, and disease present or disease absent.

[00:25:40] Class 1 is called the positive class and class 0 the negative class, so every example in the data set maps to either 1 or 0. Then there is a threshold. The class has already met the sigmoid in some introductory classes and will learn it in detail today. The rule on the slide:

- predict $\hat{y} = 1$ if $f(x) \ge 0.5$;
- predict $\hat{y} = 0$ if $f(x) < 0.5$.

So the threshold is 0.5. The instructor sketches a curve with the 0.5 level marked [heard: card]: anything below the 0.5 line is class 0, and anything above it is class 1 [heard: plus one].

[Instructor asks] [00:26:41] What are these values of 0.5? The instructor answers: they are probabilities [heard: Programme]. Anything above 50 percent probability is marked as class 1, and anything below 50 percent probability is marked as class 0.

### Why linear regression is not enough (M page 10)

[00:26:41] The output of a linear model is any real value between minus infinity and plus infinity, the same as in linear regression [unclear: heard "the same thing that is for integration"]. Logistic regression maps these values into the range 0 to 1.

[00:27:47] The instructor contrasts the two on the slide: this is linear regression, and here the values are mapped to between 0 and 1. The function that does the mapping is the sigmoid function.

### Logistic regression: a linear model passed through the sigmoid (M page 12)

[00:27:47] If the linear equation is written $y = wx + b$ [heard: West X + b], the instructor corrects it: this is not $y$ but $\hat{y}$, so $\hat{y} = wx + b$. This was the original linear regression equation, with only one feature, $x$. Taking the sigmoid transformation of $\hat{y}$ gives

$$\sigma(wx + b) = \frac{1}{1 + e^{-(wx + b)}}$$

and this converts $\hat{y}$ into a probability.

[00:28:51] The function that converts values from the range minus infinity to plus infinity into the range 0 to 1 is called the sigmoidal transformation function. The sigmoidal transformation of $wx + b$ is $1 / (1 + e^{-(wx + b)})$.

[00:29:53] Whatever the value of $wx + b$, after the sigmoid transformation it lies between 0 and 1, which gives a probability score. In logistic regression the values $wx + b$ before the transformation are called logits. The instructor tells the class to remember this for the rest of their lives: these are the logits, and after the sigmoid transformation the logits become probabilities. In this way all the data points follow a probability distribution, and this is done with the sigmoidal transformation function. The instructor says this is very important and invites questions at any point.

[Q] [00:30:58] A student asks for a numerical example of this: the logits, then their conversion into probabilities, as in the derivation just shown.

[A] [00:31:16] The instructor says this will come on the slide shortly. (The example follows at 00:38:13.)

### The linear combination in matrix form (M page 12)

[00:31:23] The first step is to compute the linear combination $z = w^T x + w_0$. This is equivalent to writing $wx + b$, only put into matrix form as $w^T x + b$. The instructor reminds the class why: $w$ is a vector of weights $w_0, w_1, \dots, w_n$, written as a column; $x$ is likewise a column of feature values; and the targets form a column $y_1, y_2, \dots, y_N$. Taking the transpose, $w^T$ is the row $[w_0 \; w_1 \; \cdots \; w_n]$.

[00:32:33] Taking the dot product $w^T x$ brings back the whole equation, so the matrix form is the same equation written another way. After the sigmoid is applied, the output is a probability between 0 and 1, as already said. The mathematical form of the sigmoidal transformation is the one already discussed: $\hat{y} = \sigma(w^T x) = 1 / (1 + e^{-w^T x})$.

[Q] [00:33:13] A student asks whether this formula must be remembered, or whether it can be derived from the idea of interpreting the output as a probability.

[A] [00:33:19] The instructor says it has to be remembered; there is nothing to derive. It is just the sigmoid function, $1 / (1 + e^{-z})$.

### The sigmoid function and its derivative (M page 13)

[00:33:31] The other thing to remember is why the sigmoid function is used. Plotting $1 / (1 + e^{-z})$ gives an S-shaped curve. The derivative of the sigmoid function is very easy: it is the function itself multiplied by one minus the function,

$$\sigma'(z) = \sigma(z)\,(1 - \sigma(z)).$$

[00:34:31] So the derivative has a very simple form, and plotting it gives a second curve (on the slide, a bell-shaped curve that peaks at 0.25 at $z = 0$, while the sigmoid itself passes through 0.5 at $z = 0$).

[Instructor asks] [00:34:31] Why is this kind of curve [heard: car] important? The instructor answers it: in the last class they found that the linear function gave simply a continuous set of values, and now there is a threshold. The derivative of the sigmoidal function is continuous at every point. On the slide, one plot is the sigmoid function and the other is the plot of its derivative.

[00:35:33] So there are two reasons for the sigmoid. One is that it converts the values into probabilities. The other is that its derivative is very simple: for $\sigma(z)$ the derivative is $\sigma(z)(1 - \sigma(z))$ [heard: sigma del Z into 1 minus sigma del Z], where, again, $z = w^T x + b$. These are some of the properties of the sigmoid (M page 14).

### Why the minus sign in the exponent

[Q] [00:36:11] A student asks the instructor to go back to the previous slide. The aim is to squeeze the values between 0 and 1 for classification. In the sigmoid, one is divided by something, so the result will be below one anyway. Why is there $e$ to the power minus? Why not just $e^{wx + b}$, since dividing one by one plus it would still give a value below one? What role does the minus sign play?

[A] [00:37:08] The instructor confirms the question is about the negative sign and gives two reasons. First, the objective in gradient descent is to reduce the loss by moving against the gradient, so the gradient flows in the negative direction; the negative sign is kept because the logits often come out negative, and a negative times a negative becomes positive. Second, and more simply, the sigmoidal function is by definition $1 / (1 + e^{-z})$, not $1 / (1 + e^{z})$. The S-shaped curve for the sigmoid is the plot of the form with $-z$. In mathematics the sigmoidal transformation is defined with $-z$; there is no $+z$ in the original form. (The second reason is the standard one: $1 / (1 + e^{z})$ would also lie between 0 and 1 but would fall as $z$ grows, so a larger logit would give a smaller probability of class 1. The first reason is as the instructor gave it.)

### Numerical example: logits to probabilities

[00:38:13] Suppose the values of $z$ are $z_1 = 0.3$, $z_2 = 0.5$ and $z_3 = -0.1$. The sigmoid transformation of each is:

- $\sigma(0.3) = 1 / (1 + e^{-0.3})$;
- $\sigma(0.5) = 1 / (1 + e^{-0.5})$;
- $\sigma(-0.1) = 1 / (1 + e^{0.1})$, since minus a minus becomes a plus.

[00:39:17] The instructor invites anyone with a calculator to compute these and check that all of them lie between 0 and 1. (Worked out here, not in class: $\sigma(0.3) \approx 0.574$, $\sigma(0.5) \approx 0.622$, $\sigma(-0.1) \approx 0.475$. With the 0.5 threshold the first two would be class 1 and the third class 0.) The function is designed as $1 / (1 + e^{-z})$, with a negative $z$, so that it and its derivative have the shapes shown. This is the numerical example a student asked for earlier.

[00:39:17] Up to this point everything is the same as linear regression: the values $z_1, z_2, z_3$ come from linear regression itself. [00:40:14] The only extra step is to take the sigmoidal transformation of them and turn them into probabilities. The values from linear regression are the logits; taking their sigmoid turns them into probabilities. Nothing else has been added: the class has already solved linear regression problems, where they got values of $\hat{y}$, which play the role of $z$ here. Those $\hat{y}$ values go into $1 / (1 + e^{-z})$ to give probabilities, and then a threshold decides whether each example is class 1 or class 0.

[00:41:14] The instructor repeats the steps: these values come from linear regression (the instructor first says logistic regression, then corrects it to linear regression); they are the raw logits [heard: logics]; and from the logits come the probabilities $1 / (1 + e^{-0.3})$, $1 / (1 + e^{-0.5})$ and $1 / (1 + e^{0.1})$.

### Why the sigmoid is called an activation

[Q] [00:41:57] A student asks why the sigmoid is called an activation.

[A] [00:42:01] The instructor says not to talk about activation yet: how the sigmoid acts as an activation will be covered in a later module, and bringing it in now would confuse things. For now, remember that the sigmoid is a function used to map a continuous set of input values into values between 0 and 1 for binary classification.

### How the sigmoid behaves as z changes

[Q] [00:42:39] A student, confused by the previous slide, says there is an inverse relationship between $z$ and $e^{-z}$: as $z$ increases, $e^{-z}$ keeps decreasing. What is being achieved, and what happens to $1 / (1 + e^{-z})$?

[A] [00:43:00] The instructor points to the curve: for values of $z$ on one side one part of the curve applies, and as $z$ increases the other part applies [heard: car]. Plotting for all values gives the bell shape for the derivative and the S shape for the function itself.

[00:43:27] The student starts to restate it (as $z$ moves towards positive values ...). [00:43:41] The instructor suggests the student use a calculator: take the three values $z_1, z_2, z_3$, or any values at all, even large ones such as 5, 7 or 3, convert them with the sigmoid formula, and check that every result is squeezed between 0 and 1, whatever the input. (The student's point holds: as $z$ grows, $e^{-z}$ shrinks towards 0, so $\sigma(z)$ rises towards 1; as $z$ falls, $e^{-z}$ grows and $\sigma(z)$ falls towards 0.)

The part ends here, at 00:44:05; part 3 opens at 00:44:28 with a student's further question about prediction and classification.
