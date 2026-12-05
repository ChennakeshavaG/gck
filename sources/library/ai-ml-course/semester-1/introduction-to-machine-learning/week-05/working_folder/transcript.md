# Transcript: Machine Learning, week 5 (lecturer B)

Lecture held 2026-11-28, 00:00:10 to 02:04:07. The first hour finishes regression: regularization (ridge, lasso, elastic net) and a notebook demo of overfitting. The second hour starts classification and reaches the cost function of logistic regression. Made readable from `../transcript.vtt` in six parts, each cleaned by its own agent, and joined in order. Marks: `[Q]` / `[A]` a student question and its answer, `[Instructor asks]` / `[Class]` a question put to the class, `[heard: ...]` a corrected mis-hearing, `[unclear: ...]` a best guess. People are not named. "R slide N" is the regression deck (`../../week-03/working_folder/slides.md`). "C slide N" is the classification deck, `../slides.pdf`, typed out in `slides.md` here.


---

## Part 1 of 6 (00:00:10 to 00:20:19)

Machine Learning, week 5, lecturer B, held 2026-11-28. The part opens with Assignment 1 (R slide 80) and a student question on how to submit screenshots. The instructor then recaps where week 4 stopped: overfitting and underfitting read from training and testing error, and the three ways to handle overfitting (R slides 75 to 79). A student asks whether the "bias" in bias and variance is the bias term of a linear model. The instructor starts regularization (R slides 81 to 84): why a steep slope means a sensitive, overfitted model, the ridge cost function with its penalty on squared weights, and a worked example with two points showing that the penalty gives a line with a smaller slope the lower cost. The screen-sharing and microphone checks at the start are left out.

### Assignment 1 (R slide 80)

[00:00:36] Logistics: Assignment 1 was released a few days ago. It is on regression, worth 5 marks, individual (not group work), with 10 questions; for every question the student submits the Python code and its output, not just a screenshot of the output. [on screen: the instructor writes on a blank slide "Assignment - 1 [5M]", "10 questions - Python code & O/P", "0.5M", "webinar - 1".]

[Q] [00:02:33] A student asks whether the screenshots to be taken from a platform [unclear: the captions read "Problem Shala"] go inside the same Python file that is submitted, or in a separate file.

[A] [00:02:45] The instructor says to zip everything together and upload one file. The student asks whether a separate Word file for the screenshots is fine; she says PNG files or a separate Word file with all the screenshots, whichever works.

[00:03:02] Logistics: providing those screenshots earns half a mark, and the assignment is to be solved with the scikit-learn library [heard: "a skill and library"].

[Instructor asks] [00:03:02] Did the class attend yesterday's webinar (webinar 1)?

[Class] [00:03:45] A student says they attended, and that in the webinar students mentioned that lasso and ridge had not been covered in class.

[00:04:04] The instructor says linear regression is covered, and ridge and lasso will be covered today. Anyone who has not gone through yesterday's webinar should watch its recording before doing the assignment; it will be handy.

### Recap: overfitting and underfitting (R slide 75)

[Instructor asks] [00:04:11] Where did the last class stop? What topic?

[Class] [00:04:42] A student says polynomial regression. The instructor asks for the most recent topic before the class wound up. Another student says overfitting and underfitting.

[00:04:59] The instructor agrees: overfitting and underfitting, and this is a plot she wants the class to remember. She clears the ink from the slide. When the training error is high and the testing error is also high, the model is underfitting: it is not doing any good, and its complexity is usually very low. This is a high bias, low variance model. When the training error is very low and the testing error is very high, the model is highly sensitive, a high variance model, and its complexity is very high.

[00:05:59] The training error is low because the model is overfitting the training data. An underfitted model, the other way round, is not using its training data for learning at all. In machine learning we hope to stay somewhere in between, where the model complexity is moderate and the difference between training and testing error is also moderate.

[00:05:59] To overcome underfitting the rule is simple: increase the complexity a little, as a student said last time, for example go for a polynomial or quadratic model if a linear model is in use. For overfitting, one solution is to increase the sample size, and the plot itself says another: decrease the complexity.

### Recap: three ways to handle overfitting (R slides 76 to 79)

[00:07:09] The third solution is to terminate the model early. So last class ended with three solutions for overcoming overfitting. She steps through them again: first, increase the sample size, for example from 15 samples to more (R slide 76); second, the slide on interpreting the model fit, which is the same idea as reducing the complexity of the model (R slides 77 and 78); third, terminate the model early (R slide 79). Today starts with regularization, another way to reduce overfitting.

### Question: is this "bias" the bias term of a linear model?

[Q] [00:08:08] A student asks about the statement that overfitting is low bias and high variance, and underfitting is high bias and low variance. In other classes they have studied linear models with weights and biases: the weights multiply the features, and the bias is the constant term added. Is the "bias" here that same bias, or something else?

[A] [00:08:33] The instructor says the class has not used any bias term in its models yet. The bias here is the bias of the model. If that is confusing, the student can look at it only from the variance point of view.

[Q] [00:09:22] The student asks whether the variance is the same variance computed in statistics.

[A] [00:09:27] Yes, the same variance: how much one value differs from another.

### Regularization: why handle overfitting this way (R slides 81 and 82)

[00:09:39] Regularization is used to work on overfitting. One of the earlier solutions was to add samples: with too little data we do not get a generalised model. The instructor moves to the regularization section (R slide 81) and checks whether a slide is missing. R slide 82 repeats overfitting against underfitting: we do not want to overfit a model like the wiggly curve, nor underfit it like the flat line.

### Slope and sensitivity (R slide 83)

[00:09:39] When do we get overfitting? She takes a best fit linear regression line as the example. [on screen: she writes $y = \theta_0 + \theta_1 x_1$ and marks the $\theta$s as "weights" and $\theta_1$ as "slope".]

[00:10:43] All that is estimated in the model is the weights, the thetas. In the equation $\theta_0 + \theta_1 x_1$, the weight $\theta_1$ is the slope. [on screen: a line at 45 degrees labelled "linear growth".] A line like this is linear growth: the rate of change of $x$ equals the rate of change of $y$, so a unit change in $x$ gives a unit change in $y$. She then draws two more lines.

[Instructor asks] [00:11:45] With respect to slope, what do you observe from graph 1 and graph 2?

[Class] [00:11:58] A student says the slope is more in the first one.

[00:12:01] The instructor agrees: the first is a steep slope, the second a small slope. [on screen: "(1) steep slope", a steep line beside a shallower one, and "small slope", a shallow line, each with guide lines showing how far $y$ moves for a step in $x$.] With a steep slope, a small change in $x$ gives a large change in $y$. With a small slope, a small change in $x$ gives a small change in $y$. No greater mathematics is needed to understand this.

[00:12:01] We get overfitting when every data point lies exactly on the regression fit line. Then the model is overfitted.

[00:13:06] Can we add a small bias (she avoids the word, so as not to confuse the class) so that the slope is not this steep but somewhat reduced, and the model is not so overfitted? The whole crux of regularization is this: add a tiny penalty, a tiny loss, to the regression, so that a best fit line like this does not fit the data so very well.

[00:13:06] A model with a high slope tends to have high sensitivity: a tiny change in $x$ leads to a large change in $y$. If the slope of the line is steep, the prediction is very sensitive even to small changes in $x$. Models with a low slope have less sensitivity; models with a high slope have high sensitivity, and high sensitivity means overfitting. [on screen: "low slope -> less sensitivity", "high slope -> high [sensitivity]", with "high" bracketed to "overfitting".] So the aim is to adjust the parameters so that the slope of the line decreases, which reduces the overfitting, the sensitivity.

### The ridge cost function (R slide 84)

[00:15:10] To reduce the slope, the instructor goes back to the cost function:

$$J(\theta) = \frac{1}{2n}\sum_{i=1}^{n}\left(h_\theta(x^{(i)}) - y^{(i)}\right)^2 + \frac{\lambda}{2}\sum_{j=1}^{d}\theta_j^2$$

The first part is the residual sum of squares, the least squares term [on screen: "SSE" under it]. Until now we always tried to minimise only this first part. Now a regularization term is added as the second part. It has a hyperparameter $\lambda$, and with it the squares of the slopes, the squared weights $\theta_j^2$ of the independent variables [on screen: arrows to "hyperparameter" and "Square of weight"]. Everything started with overfitting: adding a bit of bias to the cost function means the least squares line will not fit too well. It used to fit too well, and the aim now is that it should not.

[00:16:14] Note that the sum starts at $j = 1$, not $j = 0$. There is no $x_0$ variable: $x_0$ is always 1 by default, so $\theta_0$ is the intercept, and it is not regularized [on screen: "$x_0 = 1$, $\theta_0$ = intercept"].

### Question: why add this term? A worked example (R slide 84)

[Q] [00:16:35] A student asks why this regularization term, $\frac{\lambda}{2}\sum \theta_j^2$, is added.

[A] [00:16:48] The instructor says scientists worked out this way of adding bias; what she can explain is what the term does. Take an overfitted line and two data points that both lie exactly on it [on screen: a steep blue line through two crosses]. Its $J(\theta)$ is the sum of squared errors plus a penalty. The penalty is added so that the fit works better for both training and testing data, instead of overfitting.

[Instructor asks] [00:16:48] What is the sum of squared errors for these two points on the line?

[Class] [00:17:44] One student says the distance; another says close to zero, or zero.

[00:17:54] The instructor confirms: the points are right on the line, so the error is zero, or a number very close to zero. For now take $\lambda = 1$; tuning the hyperparameter comes later. Say the slope is 1.5, the highest slope in the example. Then

$$J(\theta) = 0 + (1.5)^2 = 2.25$$

[00:17:54] Because the regularization term is added, the fit line changes. She draws another line in green [on screen: a dashed green line with a smaller slope, labelled "new fit"]. This new fit line has a little noise, a little bias or variance, whatever word one uses; it is not the earlier overfitted line.

[00:19:01] Its $J(\theta)$ has squared errors now: say 0.1 from one point to the line and 0.2 from the other. With $\lambda = 1$, the slope must be less than before. On the steep line a small change in $x$ gave a high rise; here the rise is smaller because the slope has been reduced. So it cannot be 1.5; for the example take a slope of 1:

$$J(\theta) = (0.1)^2 + (0.2)^2 + (1)^2 = 0.01 + 0.04 + 1 = 1.05$$

[00:19:46] So adding the extra penalty makes the line with the smaller slope have the lower cost: 1.05 against 2.25. (The example leaves out the factors $\frac{1}{2n}$ and $\frac{1}{2}$ from the slide's formula.) The student says it is clear.

### What ridge regression does

[00:20:19] How was this equation arrived at? The instructor did not derive it; scientists did, and there are research articles to go through and verify it. This equation is ridge regression [on screen: "Ridge Regression -" at the top of R slide 84]. Overall, it tries to bring the fit line closer to the x-axis, more parallel to it, by bringing each $\theta_j$ close to zero. It does not make $\theta_j$ exactly zero, only close to zero. That means a reduced slope; a reduced slope means less sensitivity, which in turn means not overfitting.

The part ends here, in the middle of the discussion of R slide 84; the next part continues with why $\theta_0$ is left out of the penalty and the L2 norm.

---

## Part 2 of 6 (00:21:24 to 00:41:06)

This part finishes the regularization material in the regression deck. The instructor explains why $\theta_0$ is left out of the penalty (R slide 84), names the squared penalty as the L2 norm and the absolute one as the L1 norm (R slide 85), and shows what a very large or very small $\lambda$ does (R slides 86 and 87). She then gives ridge regression and its gradient update (R slide 88), lasso regression with the sign function (R slide 89), elastic net with its mix ratio r (R slide 90), and when to choose L1 or L2 (R slide 91). She reads through the numerical exercise with the class and leaves it as practice (R slide 92), then starts an interactive overfitting demo on a lab tool. The part starts mid-sentence and ends as the class asks her to replay the demo.

### No penalty on $\theta_0$, and the penalty as a norm (R slides 84 and 85)

[00:21:24] (The part opens mid-sentence.) The instructor repeats that $\theta_0$ does not need to be regularized: there is no x variable attached to it, and it already sits in the first part of the equation, the error term. The second part, the penalty, starts from $\theta_1$ and runs over all the feature dimensions, $j = 1$ to $d$. Each $\theta_j$ is a slope, so the penalty is a sum of squared slopes. As she said before, the aim is to reduce the slope: bring the fit line closer to the zero line, or make it nearly parallel to it.

[00:22:24] [Instructor asks] She is taking the squares of some numbers, as against their absolute values. Which norm is this, L1 or L2? She had set this as homework in the last class.

[Class] [00:22:34] Replies are unclear [unclear: one student asks whether it was "standardised"].

[00:22:39] Squared sums give the L2 norm; absolute sums give the L1 norm. So the penalty here is the L2 norm of the regression coefficients, $\sum_{j=1}^{d}\theta_j^2 = \|\boldsymbol{\theta}_{1:d}\|_2^2$. Beside the L2 norm there is the hyperparameter $\lambda$, which sets how much weight is put on the slopes. Like every hyperparameter, it has to be found by trial and error.

### A very large or very small $\lambda$ (R slides 86 and 87)

[00:22:39] [Instructor asks] What if $\lambda$ is very high? (R slide 86 asks this for $\lambda = 10^{10}$.) If $\lambda$ is so big that the thetas become almost zero, that is a choice to avoid: a $\lambda$ so high that it forces the thetas to 0.

[00:23:43] As she said, the penalty can be read as the distance between the $\theta_j$ and the zero vector, $\sum_{j=1}^{d}(\theta_j - 0)^2 = \|\boldsymbol{\theta}_{1:d} - \vec{0}\|_2^2$. High regularization means making the whole theta vector close to the zero vector. As the picture on R slide 87 shows (the curvy fit collapses to a flat line), a huge $\lambda$ pushes all the thetas close to 0. But the aim is to bring only the large thetas towards 0. A large theta means high sensitivity, and high sensitivity implies overfitting (her ink on R slide 87: "large $\theta$ => high sens."). So the focus is on the large thetas, not all of them.

[00:24:26] So the penalty has to be chosen well; it does not mean any high penalty can be applied. $\lambda$ is the penalty term, and if it is set too high the model is heavily punished. With a small $\lambda$, the line fits almost as closely as the overfit line, which brings little advantage. With a large $\lambda$, the line may lie almost on the x-axis, which is not the aim either. (Her ink sketch on R slide 87: a steep line for small $\lambda$ and a shallower dashed line for a larger one.) The parameter has to be tuned: look at the cross-validation error, or some other measure, and see where $\lambda$ is best for the problem.

### Ridge regression and its gradient update (R slide 88)

[00:25:27] This L2 penalty, the squared sums, is what books call ridge regression. The other name on the slide is that of the scientist behind it, which she says she cannot pronounce (R slide 88 calls it Tikhonov regularization). The research article is very popular and highly cited, and the class can refer to it.

[00:25:27] That gives the cost function:

$$J(\boldsymbol{\theta}) = \frac{1}{2n}\sum_{i=1}^{n}\left(h_{\boldsymbol{\theta}}(\boldsymbol{x}^{(i)}) - y^{(i)}\right)^2 + \frac{\lambda}{2}\sum_{j=1}^{d}\theta_j^2$$

For gradient descent the derivative $\partial J(\theta)/\partial\theta$ is needed. Earlier in the course the class computed the update equations without regularization. After adding the penalty and taking the derivative, the update for $\theta_0$ is

$$\theta_0 \leftarrow \theta_0 - \alpha\frac{1}{n}\sum_{i=1}^{n}\left(h_{\boldsymbol{\theta}}(\boldsymbol{x}^{(i)}) - y^{(i)}\right)x_0^{(i)}$$

with $x_0 = 1$, which is why $x_0$ is usually not written there.

[00:26:27] For the other thetas, solving the derivative gives

$$\theta_j \leftarrow \theta_j(1 - \alpha\lambda) - \alpha\frac{1}{n}\sum_{i=1}^{n}\left(h_{\boldsymbol{\theta}}(\boldsymbol{x}^{(i)}) - y^{(i)}\right)x_j^{(i)}$$

and the extra term is the factor $(1 - \alpha\lambda)$.

[Q] [00:26:45] A student asks whether this gradient update equation came from taking the derivative of this cost function.

[A] [00:26:52] Yes: the derivative of the cost function with the regularization, the L2 norm, added. Without regularization the first part of the $\theta_j$ update never had $(1 - \alpha\lambda)$. After adding it, $\theta_0$ has no change, because $\theta_0$ is not regularized at all. The other thetas get the new ridge term. The rest is the usual term, where $x_j$ is each independent feature. The class solved this same example in the previous class. So when regularization is used, this extra term appears in the update.

### Why L2 and not L1 (R slides 88 and 91)

[00:27:38] [Instructor asks] This is the L2 norm, squared sums. Why only L2 and not L1, absolute sums? The answer is on the screen.

[Class] [00:28:10] A student suggests that squaring punishes the model more when the curve is very steep, so the right slope may be reached in fewer steps.

[00:28:38] The instructor accepts that, but adds the main reason: gradient descent needs a derivative, and the derivative of an absolute value cannot be taken (at zero). [Class] The student agrees and says the derivative would be a constant.

[00:28:48] There is a generalised form for this too. If differentiability is not a problem, or she does not want the higher computational cost, or she has a different problem to solve, she can use the L1 norm. That is called lasso regression: the L2 norm gives ridge regression, the L1 norm gives lasso.

### Lasso regression and the sign function (R slide 89)

[00:28:48] In lasso, the penalty is the sum of the absolute values (moduli) of the thetas, with the same hyperparameter $\lambda$:

$$J(\boldsymbol{\theta}) = \frac{1}{2n}\sum_{i=1}^{n}\left(h_{\boldsymbol{\theta}}(\boldsymbol{x}^{(i)}) - y^{(i)}\right)^2 + \lambda\sum_{j=1}^{d}|\theta_j|$$

The good part is that there is a generalised gradient descent equation for it. $\theta_0$ has no change; for the other thetas

$$\theta_j = \theta_j - \frac{\alpha}{n}\sum_{i=1}^{n}\left(h_{\boldsymbol{\theta}}(\boldsymbol{x}^{(i)}) - y^{(i)}\right)x_j^{(i)} - \alpha\lambda\,\mathrm{sign}(\theta_j)$$

The generalisation comes from the signum function [heard: "sigmoid function", which she corrects herself to "sine function, signum function"].

[00:29:50] If $\theta_j < 0$, the sign is negative ($-1$). If $\theta_j = 0$, there is no sign, which means the regularization term drops out altogether. If $\theta_j > 0$, the signum is $+1$.

[00:29:50] The difference she points out: in ridge regression the penalty falls on high weights; lasso tries to push these high weights all the way to 0.

[Q] [00:30:54] A student asks: since lasso takes the modulus, does it always need a positive value?

[A] [00:31:03] No. The generalised gradient descent equation keeps the sign of each theta, and that sign is what acts in the regularization. Gradient descent needs a differentiable function: the cost function has to be differentiable and so does the regularization function. So where the gradient descent approach is not used, lasso can be used directly; otherwise it is used through this generalised form [unclear: the sentence is broken in the captions; this is the best reading].

[Q] [00:31:44] A student asks about the sign function in lasso: when the curve is on the steep side, is $\mathrm{sign}(\theta_j)$ simply replaced by 1, so that the extra term is just the learning rate times $\lambda$?

[A] [00:32:03] The instructor is not sure about "magnitude" as the point, because everything depends on the sign in the first place: does this amount get added to theta or taken away from it? The update is $\theta_j$ minus something, and that something is the sum of squared errors part plus the lasso part (her ink on R slide 89: "$\theta_j$ -" followed by a box with "SSE + LASSO"). Is she taking away from the existing theta or adding to it? She is still working on the slope, and not on its magnitude alone.

[00:32:40] The student restates it: in lasso, $\mathrm{sign}(\theta_j)$ only says whether to subtract the extra part or add it, and the amount subtracted or added is the product of $\lambda$ and the learning rate. The instructor confirms this exactly: that is how much the slope is decreased or increased.

### Elastic net and the mix ratio r (R slide 90)

[00:29:50] (Introduced just before the lasso questions.) She has given absolute sums and squared sums. Why only one or the other, and why not both? Someone thought this through, and that is elastic net. Elastic net takes both penalties, the ridge one and the lasso one.

[00:33:06] Elastic net has another parameter, r:

$$J(\boldsymbol{\theta}) = \frac{1}{2n}\sum_{i=1}^{n}\left(h_{\boldsymbol{\theta}}(\boldsymbol{x}^{(i)}) - y^{(i)}\right)^2 + r\frac{\lambda}{2}\sum_{j=1}^{d}\theta_j^2 + \frac{(1-r)}{2}\lambda\sum_{j=1}^{d}|\theta_j|$$

If r = 1, only the first penalty is kept, which is ridge regression. If r = 0, it is lasso regression. Any value of r between 0 and 1 mixes the two penalties, ridge and lasso, on the cost function, to get moderate and best results. It is a hybrid of lasso and ridge when r is a bit greater than 0 and less than 1. If r is exactly 1 or exactly 0, it is simply ridge or simply lasso.

### Choosing between L1 and L2 (R slide 91)

[00:33:06] She had asked the class in the last session to read a little about L1 and L2 regularization. [00:34:09] The L1 norm is often preferred when feature selection and interpretability are crucial, because it tends to drive some coefficients to exactly zero: the irrelevant coefficients (her ink on R slide 91: "irrelevant coefficients"). So when the data holds many coefficients that may not be relevant, L1 regularization is the better choice [unclear: the captions say "so many relevant coefficients", but the sense is irrelevant ones]. L2 regularization is preferred when the goal is to prevent overfitting and improve generalisation, because it shrinks the coefficients towards the zero vector without necessarily moving all the thetas all the way to zero.

### Numerical exercise with ridge and lasso (R slide 92)

[00:35:11] The same problem the class saw before, with its solution, appears again here. [Instructor asks] She asks the class what each value is, and what is new in this version.

[Class] [00:35:39] Replies include "intercept" and, for the learning rate, 0.02.

[00:35:50] The learning rate $\alpha$ is 0.02, $\theta_0$ is 5, and $\theta_1$ and $\theta_2$ are both $-0.03$. She says they are considering systolic and diastolic pressure and BMI, "I guess" (the slide and her ink tick diastolic pressure and BMI as the two inputs). The y variable is the relative risk of coronary heart disease (RR-CHD). [Instructor asks] What is new here?

[Class] [00:36:12] "X1 and ... input variables."

[00:36:17] What is new is the regularization constant, 5, which is $\lambda$. The task is to apply gradient descent for two iterations, with both ridge regression and lasso regression. The equations are on the slide. The extra term is the one found when solving ridge: $(1 - \alpha\lambda)$, which is the only change. $\theta_0$ has no change; $\theta_1$ and $\theta_2$ get the extra factor. She does not give a solution, and has not solved it herself yet, but wants the class to do at least one iteration.

### Interactive overfitting demo on the lab tool

[00:36:17] Logistics: she has a small lab on this and tries to open it on the course's virtual lab platform [unclear: the captions render the platform's name as a person's name], showing the steps to sign in and launch a lab. It is slow to launch, so she starts with a separate tool meanwhile.

[Q] [00:38:38] A student asks whether she can explain more numerical examples, if there are any on the slides.

[A] [00:38:44] There are none on the slides, but there are some in this lab tool. The launch on the lab platform has not happened yet; she says she will also show the same lab there later, so that the class knows how to use it.

[00:38:44] The first demo is on overfitting. When a model is highly complex, it comes up with a highly complex equation and overfits, so the degree of the polynomial is what matters. In this demo she varies the degree; pressing play steps the degree up. [on screen: an interactive page with three plots. The first shows training data as dark blue points, test data as grey points, the true pattern as a dotted sine wave, and the fitted polynomial line. The second shows the fitted thetas for the current degree (only one at degree 1). The third is the error curve, training error in blue and test error in red, against degree.]

[00:39:45] At degree 1 the fit line is the plain linear regression line. She asks the class to watch how the fit line changes as the degree increases, and to note at which polynomial degree the fit looks right.

[00:40:38] [Instructor asks] At what polynomial degree did the fit line look correct? At the high degrees the dark red line passes through almost every data point: that is the overfit line, and it is not what is wanted. The true pattern is the dotted line. Shall she replay it?

[Class] [00:41:04] The class asks her to replay it. (The part ends here, as she replays the demo.)

---

## Part 3 of 6 (00:41:37 to 01:00:23)

This part finishes regression. The instructor ends the overfitting demo, then runs a demo of ridge, lasso and elastic net regularization on synthetic data (the material of R slides 88 to 91, shown in a lab notebook rather than on the slides), with a story from her own research on choosing genes with lasso. She shows the Prayog Shala lab and where the notebooks are shared. She then starts module 4, Linear Models for Classification (the classification deck): the agenda, what makes a task classification rather than regression, probability estimates, binary and multi-class classification, the CGPA and IQ example used through the module, generative and discriminative models, and the two stages of a classification problem (C slides 4 to 9).

### End of the overfitting demo: where the best fit appears

[on screen: the lab demo from part 2, fitting polynomials of rising degree to synthetic data drawn from a sinusoidal true pattern, with the fit line, the weights and the training and testing error curves.]

[Instructor asks] [00:41:37] After replaying the demo, the instructor asks at which polynomial degree the best fit line appeared.

[Class] [00:41:41] A student answers: somewhere around degree two, three or four.

[00:41:44] The instructor says it was around polynomial degree 3, 4 and 5, perhaps 6, in the middle stretch of the range: neither the overfit line nor the underfit line, somewhere in between. That closes overfitting; next is regularization. (She also checks whether the lab is ready to launch; it is still loading.)

### Regularization demo: ridge regression

[on screen: a lab notebook, "without regularization" and then with ridge, lasso and elastic net, on synthetic data; a slider for the regularization strength, a fit plot and a bar chart of the weights.]

[00:42:26] The instructor returns to the regularization demo. It uses the same synthetic data as before, not data from any real sample. The class has now reached ridge, lasso and elastic net regressions [heard: "lasso and elastic 3 regressions"]. For ridge regression, she warns: do not confuse the alpha on screen with the learning rate alpha. This alpha is the regularization hyperparameter, which the class calls lambda in the theory. The scikit-learn library [heard: "SKL and library"] uses the Greek letter alpha for it, which is why the word alpha appears; for the class it is lambda. The model is a polynomial of degree 15. The degree 15 fit with no regularization is drawn in light red.

[00:43:27] The colours: the fit with ridge [heard: "rich"] is dark red, the fit without ridge is light red, the training data points are dark blue, the test data points are grey, and the estimated best fit line is dotted. The plot can be switched to show only the test data, the regularized line and the true pattern. The aim of the demo is to see how changing lambda affects the fit. The weights (the thetas) are also shown as bars: light red for the weights without regularization, dark red for the weights with regularization. Applying ridge regularization is expected to reduce the high weights, so every bar with a high theta should come down.

[00:44:29] She stops the slider at an alpha of about 2 x 10^-7 (she says "2 into 10 power minus 7 or something"). There the fit comes close to the estimated best fit line, the green line, and the heavy weights have all decreased. A weight that was already low is not decreased. (In the weights chart at this point, green is after applying ridge regression and light red is before.) Only heavy weights are penalised; small weights are not. The small weight for feature 7 is not penalised. The heavier the weight, the more penalty is applied.

[Q] [00:45:27] A student points out that for feature 7 the weight actually increased.

[A] [00:45:32] The instructor agrees that it even increased. Probably that feature had to be given more emphasis because the fit line was not working out the way it should, so the weight for it was raised.

### Ridge never sets weights to zero; lasso does

[00:45:43] The instructor lets the demo run through every alpha value it was designed for. One thing stands out: at no setting do the weights go to 0. They increase, decrease or move about, but they never reach 0. This is what she meant earlier: ridge regression is about penalising heavy weights.

[00:45:43] With lasso regression, a few irrelevant coefficients are set to zero. In the lasso demo, features 7, 8, 9, 10 and 11 have their weights put to zero: they do not contribute much to the output. So whenever the task is to find the significant features in the data, lasso is the choice. With 15 features, say, lasso can show that most of the prediction can be done with only about 10 of them, and the other five can be ignored because those X features do not contribute much to predicting Y.

[00:46:46] Elastic net is a combination of ridge and lasso. She invites the class to experiment with it.

[Q] [00:47:17] A student asks whether, when applying lasso regression, one applies the model to the test data and then looks at which weights have shrunk or are close to zero, and whether that is how one decides which features are unnecessary for the model.

[A] [00:47:41] The instructor says yes, exactly. After applying lasso, the training converges to a point where one is satisfied with the model. (Pointing at the demo, she shows a setting where it is still adjusting the parameters, and then one where she stops.) One stops when the training and test error reach the level hoped for, using epsilon, the other hyperparameter, which stops the iterations. Then one looks at which thetas are very close to 0 or already 0, and those can simply be taken away.

### A story from practice: lasso to find genes linked to breast cancer

[00:47:44] The instructor used this in her own research. The X features were human genes and the Y feature was cancer, breast cancer.

[00:48:46] She used lasso because lasso can force [heard: "fuse"] irrelevant coefficients to 0, and what she wanted was to identify the significant genes that are a cause of the cancer. Say the work starts with 15 genes, known to be independent and identically distributed [heard: "identically independent and identically distributed"], which she explains as: no gene has any correlation with another gene. She applies regression to these 15 genes. The number 15 is only for illustration: humans have about 22,000 genes, and she cannot use all of them. She wants to filter some out, but filter them out the right way, and identify the genes that are highly significant for the cancer. With X as the 15 genes, the result is that the highly significant genes for the cancer are only genes 1 to 6 and 11 to 13. The rest, genes 7, 8, 9 and 10, are not contributing much to this cancer.

[00:49:49] She does not say those genes are useless; for this cancer they are not a cause, so they can be ignored for it.

### The Prayog Shala lab and where notebooks are shared (logistics)

[00:50:03] The lab has now connected, and the instructor shows Prayog Shala [heard: "Priyanka Shala"]: a Python Jupyter [heard: "Jupiter"] notebook environment, with a Firefox browser that can be used to log into a Gmail ID. The workspace folder is each student's own: until the course ends or their hours run out, any data kept there stays with them. She will share this Python notebook and the HTML lab after class, so the same demo can be run there. Using Prayog Shala is part of the assignment.

[00:50:03] She suggests trying questions in it. For example, she said earlier that for ridge regression a large lambda, a high penalty, would force [heard: "fuse"] all coefficients to zero; students can use the Python code to simulate that and see. That ends regularization.

[00:51:40] Logistics: there is no time in this heavy course to walk through the Python notebooks and many exercises in class, so after every session she posts the slides, lecture notes and Python notebooks in Teams. Students should practise with them, and watching the recorded webinars afterwards still helps.

[Instructor asks] [00:52:39] Is the class good with linear regression and regularization?

[Class] [00:52:47] A student says they need to go through it once more.

[00:52:50] The instructor agrees that it takes a few passes to get the whole idea. Questions that come up while revising can be posted in her Teams chat, and she will reply.

### Module 4: Linear Models for Classification, agenda (C slide 4)

[00:53:07] The next module is Linear Models for Classification. It starts with discriminant functions, then probabilistic generative classifiers, then probabilistic discriminative classifiers (logistic regression), which finishes the module. The module runs over sessions five and six.

### Decision theory and the objective of classification models (C slides 5 and 6)

[00:53:07] The first topic is decision theory and the objectives of classification models. The instructor notes that the class has seen this slide before: regression began with it. When the task is to predict a number, a real value, it is regression. When the task is to predict classes, the labels, it is classification.

[00:54:12] If real values are predicted it is regression; otherwise it is classification. Both are supervised learning: the dependent variable (also called the class variable or the Y variable, whichever term is used) is already given.

[00:54:12] The third case on the slide is probability estimation. It came up when regression began, and she repeats it for completeness. Here the output is a probability value: the probability that a point belongs to class A, say. For example, the probability that X belongs to class A is 0.3 and the probability that X belongs to class B is 0.7. The point is assigned to whichever class it has the higher probability of belonging to. This is not a hard assignment, as in hard clustering; it gives the probability of each point belonging to each class.

### Binary and multi-class classification; the CGPA and IQ example (C slide 7)

[00:55:14] Predicting a class label can be binary classification or multi-class classification. In the problem on this slide there are only two classes, yes or no, so classifying them is binary classification, which she says is what is called logistic regression.

[00:55:14] The example used throughout this lecture: the inputs are CGPA and IQ, and the Y variable is whether a job was offered or not (1 or 0). X1 is CGPA and X2 is IQ; the slide also shows IQ before normalization.

| CGPA | IQ (normalized) | IQ | Job offered |
|---|---|---|---|
| 5.5 | 6.7 | 100 | 1 |
| 5 | 7 | 105 | 0 |
| 8 | 6 | 90 | 1 |
| 9 | 7 | 105 | 1 |
| 6 | 8 | 120 | 0 |
| 7.5 | 7.3 | 110 | 0 |

[00:56:18] The second column is the normalized feature. Normalizing feature values is necessary: last class showed that without normalization, gradient descent reaches the global minimum more slowly than with normalized data. So columns one and two (CGPA and normalized IQ) are used for prediction. The normalization applied to IQ [heard: "our queue"] is min-max normalization, which she states as X max minus X_i over X max minus X min. (The usual min-max formula is (X_i - X_min) / (X_max - X_min). The normalized values on the slide match IQ divided by 15 rather than either formula.)

### Probability estimates: generative and discriminative models (C slide 8)

[00:56:18] For prediction, all that is wanted is whether a data point belongs to class 0 or class 1; for simplicity she looks only at binary classification.

[00:57:20] To make that prediction, a probability estimate is made: the conditional probability that the data point belongs to class C_k given X, P(C_k | X). She says models that work with these probabilities are called probabilistic generative models, and models that directly assign a class label to each data point are called discriminative models.

[00:58:20] So a classification model is one of two kinds: a probabilistic generative model or a discriminative model. (The agenda also lists logistic regression as a probabilistic discriminative classifier; the coming slides treat the two kinds in detail.)

### The two stages of a classification problem (C slide 9)

[00:58:20] A classification problem has two stages. The first is learning, called the induction or inference stage. The second is the decision or deduction stage.

[00:58:20] The class already knows this, she says. Take data of size M x N: the Y variable in one column, the X variables up to X_N in the rest, and samples up to M. A portion of the data is used for training. The model is trained on it and tested. If the training error and testing error are acceptable, if there is confidence that the model is neither overfitting nor underfitting, and if the error is tolerable, within the expected range, the model is frozen.

[00:59:21] After freezing the model comes the decision: for every unknown data point whose class label must be predicted, the model is simply applied. Whatever pre-processing was applied before learning is applied in the same way to the test data before going further. All of this is known already. On the slide, the input data set goes to a chosen learning algorithm; here, for example, conditional probability is used to learn the model (a model for p(x, C_k), that is p(x, C_job=1) and p(x, C_job=0)). Learning gives suitable parameters, and she is satisfied with the model. The model is then applied to the test set (CGPA and IQ pairs 3 and 4, 7 and 6, 5.5 and 8, with the job offer unknown) to find the class.

[Q] [01:00:22] A student interrupts to ask her to explain discriminative models, and the other kind she mentioned, which the student could not follow.

(The part ends here, mid-question; the answer opens part 4.)

---

## Part 4 of 6 (01:00:28 to 01:20:16)

This part is in the classification deck. The instructor goes through the two stages of a classification problem, inference and decision (C slide 9), then decision regions and the decision boundary on the CGPA example, where mistakes happen and why some are unavoidable (C slide 10). She shows how the probability of a mistake is written as a sum of integrals and why assigning each point to the class with the largest posterior probability makes it smallest (C slide 11), and sums up decision theory as two approaches, a decision boundary and posterior probability, with the optimal boundary as the one that makes the mistake smallest (C slide 12). She then starts linear models for classification: generative models (C slide 14), discriminative models (C slide 15) and the decision tree as an example of one (C slide 16). Last, she begins logistic regression by asking how classification differs from regression, and shows a least squares line fitted to 0 and 1 labels with a threshold of 0.5 (C slides 17 and 18). There are several student questions on posterior probability and the decision regions.

### Discriminative models come later (C slide 9)

[Q] [01:00:28] A student, who at the end of the previous part had asked her to explain discriminative models, asks about the other kind she mentioned.

[A] [01:00:32] The instructor says the coming slides are entirely about them, and the class will learn them there.

### The stages of a classification problem (C slide 9)

[01:00:36] The instructor goes through the stages on the slide. The input data set and a chosen learning algorithm together give a model. Here the model learns the joint probability p(x, C_k): the joint probability of a data point belonging to the yes class, and of it belonging to the no class (on the slide, p(x, C_job=1) and p(x, C_job=0)). This phase of building the model is the induction or inference stage. Once the model is ready, what it has learned is applied [heard: alley] to unseen data, the test set, to predict the labels. That is the deduction or decision stage [heard: direction or decision stage].

### Decision regions and the decision boundary (C slide 10)

[01:00:36] Suppose she has used conditional probabilities, or some model, and is happy with what it has learned. The result is a decision boundary.

[01:01:38] To keep it simple she uses only one variable, CGPA. The rule on the slide is: if CGPA is greater than 7, job offered is 1; otherwise job offered is 0. (She first said 9 and corrected herself to 7.) The red line at CGPA = 7 drawn on the two probability curves is this decision boundary [ink: "CGPA > 7, decision boundary" on the left plot, "CGPA < 7" on the right]. The left curve is the probability distribution for job = 1, p(x, C_1), and the right one for job = 0, p(x, C_2). The model divides the input space into regions R_k, the decision regions, one for each class, so that every point in R_k is assigned to class C_k.

[01:02:40] Ideally the two classes would be mutually exclusive: every point with CGPA greater than 7 would be in one class, and the green and blue would not overlap. But that is not what the plot shows. Some points with CGPA below 7 still have job offered = 1; that is a misclassification, a mistake. Likewise some points with job offered = 0 have CGPA above 7, which is also a mistake [ink: the overlapping parts of the curves are hatched and labelled "misclassification" and "mistake"]. Points of the right-hand group fall on the left side, and points of the left-hand group fall on the right side. In real-world cases the classes are not linearly separable, and one always ends up with something like this.

[01:03:43] So misclassification, a mistake, cannot be avoided. A mistake occurs when an input vector belonging to class C_1 is assigned to class C_2 (the slide's wording). Nobody wants this: the aim is always to make the probability of a mistake, the probability of misclassification, as small as possible. A mistake happens whenever a data point lies in one region but is identified as the other class.

### The misclassification rate (C slide 11)

[01:03:43] This happens for many data points, so the overall probability of a mistake is found by summing over all of them, which for a continuous x is an integral. On the slide:

p(mistake) = p(x in R_1, C_2) + p(x in R_2, C_1) = \int_{R_1} p(x, C_2) dx + \int_{R_2} p(x, C_1) dx

[01:04:43] The mistakes are added up with integrals to find out how much mistake is happening. Now suppose there is no decision boundary and a class has to be assigned to x. Then one looks at the probability of each class given x. The slide's derivation:

p(x, C_1) > p(x, C_2) is the same as p(C_1 | x) p(x) > p(C_2 | x) p(x), which is the same as p(C_1 | x) > p(C_2 | x).

This takes her straight back to conditional probability. So without a decision boundary, one measures the conditional probability. The slide states: the minimum probability of making a mistake is obtained if each value of x is assigned to the class whose posterior probability p(C_k | x) is largest. The slide also says that to make p(mistake) smallest, each x is assigned to whichever class has the smaller value of the integrand.

[01:05:46] Only then, with no decision boundary, can C_1 and C_2 still be classified correctly, or nearly so. Exact classification is not possible: no real-world problem comes with exact classification, and a certain rate of mistake is accepted. So this too comes down to posterior probability: a data point is assigned to whichever class has the larger probability. In short, classes are assigned with the aim of making the mistake as small as possible. So there are two approaches to binary classification, both aimed at reducing the mistake.

[Q] [01:06:34] A student asks, going back to the previous slide, whether "posterior probability" means the conditional probability itself.

[A] [01:06:44] The instructor says yes, it is the same thing. She recalls the equation [ink on C slide 11]: the posterior probability of a data point belonging to class C given x equals the likelihood, the probability of x given class C, times the probability of the class, divided by the probability of the data, the evidence:

p(C | x) = p(x | C) p(C) / p(x)

Here p(x | C) is the likelihood, p(C) is the prior probability of the class, and p(x) is the evidence.

[Q] [01:07:26] The same student asks whether R_1 and R_2 are the decision regions.

[A] [01:07:34] Yes. The whole blue area is R_1 and the whole green area is R_2. A data point x that lies in R_1 but is assigned class C_2 is a misclassification. Everything in R_1 should be class 1 and everything in R_2 should be class 2. The student says this is clear.

### Decision theory summary: two approaches (C slide 12)

[01:07:58] The instructor asks where she stopped. [Class] A student says she had just come to this slide and was speaking about two types of classification.

[01:08:14] The two types just seen are: first, using a decision boundary; second, using posterior probability [ink on C slide 12: "1. Decision boundary, 2. Posterior Prob."].

[Q] [01:08:36] A student asks about the limits of the integrals in the last example, R_1 and R_2: whether they leave out a certain area within the graph.

[A] [01:08:56] The instructor answers that this is excluded. [unclear: which area the student pointed to; most likely the part of each curve that lies outside the region named in the limit, so that \int_{R_1} counts only the mistakes inside R_1.]

### The optimal decision boundary (C slide 12)

[01:09:06] An ML model can choose among different decision boundaries. Here the boundary could be at CGPA = 7, at 8, or at 6: CGPA = 6 is also a decision boundary. (The slide marks one boundary, written x hat, at CGPA = 8, and a dashed one, x_0, near CGPA = 7.) The model's objective is to pick the boundary that best separates the regions, the optimal decision boundary, the one that makes the probability of a mistake smallest. On the slide: x hat is a decision boundary, x_0 is the optimal decision boundary, x_0 = arg min p(mistake). In regression, mistakes were made small with a cost function. Here the misclassification rate is made small by reaching a larger posterior probability.

[01:10:08] A larger posterior probability means a lower misclassification rate. If the probability of assigning a data point to its class is large, the probability of assigning it to the other class is very small, so the classification mistake is small.

### Linear models for classification (C slide 13)

[01:10:08] The class has learned linear models for regression; now come linear models for classification. She says this is the whole of module 5 [the deck is titled M4, Linear Models for Classification]. The first part was decision theory; next is model building.

### Generative models (C slide 14)

[01:10:08] There are generative models and discriminative models. For the generative model, she plots CGPA and IQ on the x and y axes. Points with job offered = 1 are marked as crosses, and points with job offered = 0 as circles [heard: OSE].

[01:11:11] In this Euclidean space she can see four data points with job offered and four with job not offered. When a new data point arrives, how is a class assigned to it? As already seen, by measuring the posterior probability of the data point belonging to class 1 or class 2 (for now there are only two classes), and assigning the point to the class with the larger one. Approaches that model the distribution of the input as well as the output are called generative models.

[01:12:15] What this means: the model has p(x | C), the likelihood, and it also has the class distribution p(C). The slide gives Bayes' theorem in the form

P(Y | X_1 X_2 ... X_d) = P(X_1 X_2 ... X_d | Y) P(Y) / P(X_1 X_2 ... X_d)

So the model learns the underlying pattern and distribution of the data, the likelihood as well as the class. These learnings can then be used to generate new instances, because the probability of the data and of the class are both known. The new instances can be used for training or for anything else. A generative model helps to understand and create new data based on what it has learned from existing data. Models like generative adversarial networks can do this [unclear: she adds something like "which predict the network in sequences"; the point is that such models generate data].

[01:13:21] They can do it because they capture the underlying signature of the data. Naive Bayes [heard: naive base] uses Bayes' theorem [heard: base theorem] to compute the posterior probability; because it knows the probability of x given the class, it can also generate synthetic data, which is why it is a generative model. The slide says these are called generative models because by sampling from them one can generate synthetic data points in the input space, with examples naive Bayes (classification) and mixtures of Gaussians (clustering). The class will learn naive Bayes and mixtures of Gaussians in the second half of this course. As the name says, a generative model can create synthetic data because it knows the distribution of the data well: the likelihood and the class probability are already known.

### Discriminative models (C slide 15)

[01:13:21] Then discriminative models. The idea is simple.

[01:14:21] What is wanted is a value like a posterior probability, though not exactly a posterior probability [ink: "(like)" under "Posterior Probability"]. What is really wanted is a decision boundary, an optimal decision boundary rather than an exact one [ink: "optimal" by the decision boundary]. For that, something like a posterior probability value is needed that can give this decision boundary.

[01:15:05] If the boundary x_0 can be found so that the probability of a mistake is as small as possible, the prediction is easy, because then the decision boundary is known. For binary classes only (multiclass is not covered yet), being above or below the decision boundary says class A or class B. The green line on the slide is the decision boundary, with the rule

\theta_0 + \sum_i \theta_i x_i >= 0 gives y = 1, and \theta_0 + \sum_i \theta_i x_i < 0 gives y = 0.

One just has to find this boundary (the logistic regression boundary, she says) and then classify. Many algorithms work as discriminative models: SVMs, tree-based classifiers and others. The slide lists logistic regression, SVMs, tree-based classifiers (for example the decision tree), traditional neural networks and nearest neighbour.

### The decision tree as a discriminative model (C slide 16)

[01:15:05] The example model on the next slide uses decisions only, human-like decisions, on the same CGPA and IQ data. It starts with CGPA: if CGPA is greater than 6,

[01:16:07] the decision goes to the left side of the tree; if it is 6 or less, to the right side. These are like if-else conditions, the way humans usually reason. This is a decision tree, and as a discriminative model it takes decisions like a human [ink: "Decision Tree (Human like decisions)"]. All points with CGPA greater than 6 go to the left. If CGPA is greater than 6 but IQ is less than 7, job offered is 0. If CGPA is greater than 6 and IQ is 7 or more, job offered is 1. The slide writes the rules as: if CGPA > 6 and IQ >= 7, job offered = 1; else if CGPA <= 6 and IQ < 7, job offered = 1; else if CGPA <= 6 and IQ >= 7, job offered = 0; and so on.

[01:16:07] She matches this back to the table. The row with CGPA 7.5 and IQ 7.3 has CGPA greater than 6 and IQ greater than 7, yet its label is 0. She says this is wrong: by this decision tree it should be 1, not 0 [ink: she changes that row's 0 to 1].

[01:17:08] Decision trees come in the next class or the one after. The example may not fit perfectly, but the core of the decision tree is that it is also a discriminative model, a simple rule-based model that takes human-like decisions.

### Logistic regression: regression versus classification (C slide 17)

[01:17:08] Now logistic regression. Here the class will see how a classification problem differs from a regression problem. At some point the two start to feel the same, but there is a small difference, which this lecture covers.

[01:18:12] In regression the aim was to estimate the values of the target variable. For classification there are generative models, which estimate and aim for a large posterior probability, and discriminative models, which work on a decision boundary: SVM, logistic regression (logistic regression is also discriminative), decision trees, nearest neighbours and so on. Most of the algorithms in this course are discriminative models. In logistic regression, linear regression is used to create a boundary that separates the classes. The question is then: how is this different from predicting a continuous value, in simple or multiple regression, since linear regression is used

[01:19:14] for logistic regression too? The difference is that here the value obtained lies between 0 and 1, and it is read as the probability that the data point belongs to a class. Given such a value between 0 and 1 for a data point, a threshold is used to classify the point as class 0 or class 1.

### Least squares regression with a threshold (C slide 18)

[01:19:14] In this toy example, the first thing to check is that CGPA and IQ are IID (independent and identically distributed). Then there is the plot: on the x axis either CGPA or IQ [heard: IQR queue], on the y axis the class label,

[01:20:16] class 0 (No) and class 1 (Yes). The fitted line on it is the least squares regression line. She tells the class not to be confused by the name "least squares regression": it is the sum of squared errors, (y predicted minus y actual) squared, summed, which one aims to make as small as possible, the least, and that is where "least squares" comes from [ink: "linear reg." over the title, and "(y - y hat) squared" by the plot]. It is the usual linear regression. Some authors call it least squares regression and some call it linear regression; it is simply linear regression. Since this is binary classification, every data point must be either 0 or 1, and she sets the threshold at 0.5 [ink: "T = 0.5" at the horizontal line, "[0, 1]" under the axis].

(The part ends here, mid-explanation of the 0.5 threshold; the next part continues with the line as a discriminant function.)

---

## Part 5 of 6 (01:21:22 to 01:39:26)

The instructor uses linear regression with a threshold of 0.5 as a first classifier on the job offer data (C slide 18). She answers questions on the name "least squares regression", on what the estimated probability means, and on where the threshold comes from. She then gives the decision rule that looks only at the sign of the linear function (C slide 19). Next she shows why plain linear regression is a poor classifier: one outlier shifts the fitted line (C slides 20 and 21). The fix is to pass the linear output through the sigmoid function, which keeps it between 0 and 1 (C slide 22). The part ends with a derivation, written by hand, showing that the log of the odds of the sigmoid output equals the linear regression expression (C slides 23 and 24).

### Linear regression as a discriminant function, with a threshold (C slide 18)

[01:21:22] On the job offer example, the regression line acts as a discriminant function. The instructor calls it F of X. Its inputs are the independent variables, here CGPA and IQ. Its output is the class label, a binary variable: job offered 0 or job offered 1. The hypothesis is the ordinary linear regression one, $y = h_\theta(x) = \theta^T x$ (her ink on the slide reads "y = h theta of x = theta transpose x, linear regression"). The rule: if $h_\theta(x) \ge 0.5$, predict class 1 (job offered); otherwise predict class 0 (job not offered). She stresses that $h_\theta(x)$ here is still plain linear regression and nothing else.

[01:22:24] What changes is how the output is used. The weighted sum that linear regression gives is thresholded and read as a probability that the data point belongs to one class rather than the other. If $h_\theta(x) = 0.7$, the probability that the data point belongs to class 1 is 70%; in the slide's words, a 70% chance that the candidate is selected in the interview. So linear regression is used to do binary classification.

[Q] [01:23:05] A student asks about the earlier example, where the error was actual minus predicted, squared: is the aim here also to reduce that error?

[A] [01:23:15] The instructor says the slide uses a new term, least squares regression, and she does not want the class to think it is something other than linear regression. It is linear regression. The name comes from the cost it minimises: the sum of (actual minus predicted) squared, made as small as possible (the arg min). The other name for linear regression, least squares, comes from there. (The slide title is "Logistic Regression vs Least Squares Regression"; her ink writes "linear reg." over "Least Squares Regression" and $\sum (y - \hat{y})^2$ beside the plot.)

[Q] [01:23:53] The same student asks what the slide's last statement means: $h_\theta(x)$ is the estimated probability that $y = 1$ on input $x$.

[A] [01:24:08] For each data point the instructor still computes $\theta^T x$, so she has a value for every data point. $h_\theta(x)$ is simply linear regression. That value is then thresholded, for now at 0.5; how the threshold is chosen comes later. Wherever $h_\theta(x)$ is greater than 0.5 the point goes to class 1, otherwise to class 0. The task is now classification, not regression, so every point must go to class 1 or class 0, and the threshold, tau ($\tau$), does that. This is how linear regression is turned into classification. She adds that it is no big thing, though she understands these ideas can be confusing.

### The decision rule: the sign of the linear function (C slide 19)

[01:25:00] The instructor moves to decision rules. She takes the straight line on the slide, the linear regression line $\theta_0 + \theta^T x$ (the slide writes it $w_0 + w^T x$; her ink writes $y = \theta_0 + \theta^T x$, which is $h_\theta(x)$). The weights should be chosen so that the line, or hyperplane, divides the data points into two classes well. In the slide's picture the line is perfect: all the red circles fall in one class and all the blue plus symbols in the other (her ink labels them class 0 and class 1).

[01:26:02] She asks the class to imagine having such a line, which separates the two groups comfortably. It is like a regression line, but the intention is different: the fitted line should separate the plane into two classes, with everything on one side in class 1.

[Q] [01:26:32] A student asks whether the threshold is based on the data or set at random.

[A] [01:26:40] It depends entirely on the data. Scikit-learn [heard: SKL and] defaults to 0.5, but not all data fits the same threshold.

[01:26:54] The instructor returns to the point: this is like regression, but now she wants a separating plane that divides class 0 from class 1. Only then is it a linear discriminant function, or decision boundary (her ink marks the dotted vertical line on the slide as the decision boundary). For the decision rule she already has $y = f(x, w) = h_\theta(x)$. If it is greater than (or equal to) 0, the point goes to one class; otherwise to the other, the 0 or minus class. Calling the classes positive and negative makes it easy to read off the class of each point. As a decision rule, all she cares about is the sign of the linear regression output.

[01:27:58] She computes $y$, or $h_\theta(x)$, for each data point and looks at its sign. This is easier, because no threshold is needed: where the sign is positive, one class; where it is negative, the other. Written mathematically, $y = \text{sign}(w_0 + w^T x)$, with $y = 1$ if $f(x, w) \ge 0$ and $y = -1$ otherwise. This specifies a linear classifier, one with a linear boundary (a hyperplane), written $\theta_0 + \theta^T x = 0$ (on the slide, $w_0 + w^T x = 0$). The slide defines a discriminant as a function that takes an input vector $x$ and assigns it to one of $K$ classes, $C_k$. The instructor says this form is more precise but not practical (her ink writes "practical" beside it): it is hard to get such a perfect decision boundary, where the sign alone divides the data into one side and the other.

[01:28:59] Decision rules can be set up this way, but they will not always fit all data points.

### Why linear regression alone fails: one outlier moves the line (C slide 20)

[01:28:59] Having said that linear regression can be used for logistic regression, the instructor asks the real question: why not use linear regression alone, and why give the method a different name? On the slide the data are 9 points, marked with crosses, and the fitted line is the linear (least squares) regression line, F of X. (She first says "logistic regression line" and corrects herself.) Without the extra point on the right, the fitted line passes through the two groups as before. With the first eight points there is a large margin [heard: Machine] between the two groups, and any value in that gap can be chosen as the threshold, calling the points below it class 0 and the points above it class 1.

[01:30:02] For example, if the gap runs from 0.2 to 0.8 (her ink marks 0.2 and 0.8 on the vertical axis), there is still a large margin in which to separate the two groups and use the line as a classifier. But one outlier, the point far to the right (circled in her ink), changes the line. Linear regression always aims for the least squared error: the MSE [heard: MSC] must be as small as possible, so the model has to fit this point as well. The fitted line shifts (the dashed line in her ink, labelled MSE). The MSE may go down, but separating the classes becomes harder. The line moves somewhere else for the sake of reducing the MSE. The slide's caption: failure due to adding a new point.

[01:31:03] The outlier can bias the model and make it non-robust. So linear regression, or least squares, is not a wise choice for classification.

### A second example: logistic and least squares lines with outliers (C slide 21)

[01:31:03] The slide shows two plots of sample data in two classes (red crosses, class 0, and blue circles, class 1, in her ink). The green line is logistic regression and the purple line is linear (least squares) regression. In the left plot there are no outliers, and the two lines lie almost on top of each other: with this data, either logistic or linear regression could be used for classification. In the right plot a group of extra points is added far from the rest (the circled cluster of blue circles at the lower right of the plot; the slide caption says bottom left). The purple least squares line tilts toward them and no longer separates the classes, while the green logistic line stays where it was. When there are outliers in the sample, least squares regression does not do the job, and logistic regression is needed. The outliers bias [heard: buy us] the linear model. The slide's caption says least squares is highly sensitive to outliers, unlike logistic regression.

[01:32:07] In conclusion, linear regression cannot be applied directly for classification, which is why the lecture began from linear regression as the measure to build logistic regression from. A variant of linear regression can be used for classification, in this case binary classification, and that variant is logistic regression. The question now is how to build that variant. She knows $h_\theta(x) = \theta^T x$. Linear regression does not cope well with outliers, or with data whose points are distributed differently, and in those cases logistic regression is needed.

### The sigmoid function brings the output into 0 to 1 (C slide 22)

[01:33:11] In linear regression, $h_\theta(x)$ ranges from minus infinity to plus infinity (her ink: $h_\theta(x) = \theta^T x \to [-\infty, \infty]$). That range is too much to work with. What is wanted is something like a posterior probability, which tells how strongly a data point belongs to a class, and a probability lies between 0 and 1. So the instructor applies the sigmoid function, which maps any value into the range 0 to 1. The sigmoid is used purely as a transformation. Applying it is what gives the robust model of logistic regression the lecture is looking for.

[01:34:15] First compute the linear regression, $\theta^T x$; then apply the sigmoid to it: $h_\theta(x) = g(\theta^T x)$. The sigmoid is

$$g(z) = \frac{1}{1 + e^{-z}}$$

(she says the formula with $x$ as the variable, then corrects herself and substitutes $\theta^T x$ for it). Substituting gives the new hypothesis for logistic regression:

$$h_\theta(x) = \frac{1}{1 + e^{-\theta^T x}}$$

([heard: e power minus theta transpose 6] for $e^{-\theta^T x}$.) Now $h_\theta(x)$ always takes a value between 0 and 1 (her ink: $[0, 1]$).

[01:35:17] That value looks like a posterior probability, and it lets her decide whether a point belongs to class 0 or class 1. Some of the issues are solved, at least for now: she can still use linear regression and still get a probability score.

### Odds, log odds, and the link back to linear regression (C slides 23 and 24)

[01:35:17] The instructor returns to the slide that chains the pieces together: $Y = \theta_0 + \sum_i \theta_i x_i$, then $p = \frac{1}{1 + e^{-Y}}$, then $\ln \frac{p}{1-p} = \theta_0 + \sum_i \theta_i x_i$ (C slide 23). She works through it by hand on the next page, which shows a plot of the sigmoid with $\sigma(x) = \frac{1}{1+e^{-x}} = \frac{e^x}{e^x + 1}$ (C slide 24). She writes the linear regression $y = \theta_0 + \sum_{i=1}^{n} \theta_i x_i$, and takes two classes, class 0 and class 1.

[01:36:22] She introduces the odds ratio, used to compare the odds of an event (a point belonging to one class) with the odds of the event happening in the other class. She defines it as the probability of the event divided by the probability of no event:

$$\text{odds ratio} = \frac{P(\text{event})}{P(\text{no event})}$$

To avoid clashing with $x$ and $y$, which are already in use, she writes the sigmoid with the variable $z$: $p = \frac{1}{1 + e^{-z}}$.

[01:37:29] For the two-class problem, the odds ratio compares the probability that a data point belongs to class 0 with the probability that it does not. So the odds ratio is $\frac{p}{1-p}$. (What she calls the odds ratio here, $p / (1 - p)$, is usually just called the odds; the usual "odds ratio" compares two such odds. The instructor uses "odds ratio" throughout.)

[Q] [01:37:55] A student asks whether all of this is done to bring the data points' range from minus infinity to infinity down to 0 to 1.

[A] [01:38:07] The instructor says the sigmoid is what brings it to 0 to 1. What she is showing now is how the sigmoid is used to classify, and she asks for five more minutes, after which it should become clear.

[01:38:22] She recaps: linear regression is the starting point, the sigmoid is applied to it, and there are only two classes (binary classification). The odds ratio compares the odds of a data point belonging to one group with the odds of the same point not belonging to it, $\frac{p}{1-p}$. Substituting the sigmoid:

$$\frac{p}{1-p} = \frac{\frac{1}{1 + e^{-z}}}{1 - \frac{1}{1 + e^{-z}}}$$

In the denominator, $1 - \frac{1}{1+e^{-z}} = \frac{1 + e^{-z} - 1}{1 + e^{-z}}$: the $+1$ and $-1$ cancel, and the factor $1 + e^{-z}$ cancels between top and bottom.

[01:39:26] That leaves $\frac{1}{e^{-z}} = e^{z}$. Taking the logarithm of both sides gives the log odds ratio:

$$\log \frac{p}{1-p} = \log e^{z}$$

Here $z$ is just $y$, the linear regression output (she used $z$ only to avoid confusing the variables), so this is $\log e^{\theta_0 + \sum_{i=1}^{n} \theta_i x_i}$. The log and the $e$ cancel, leaving

$$\log \frac{p}{1-p} = \theta_0 + \sum_{i=1}^{n} \theta_i x_i$$

The part ends here, at the end of the derivation; part 6 picks up with what this result means (logistic regression is linear in the log odds).

---

## Part 6 of 6 (01:40:28 to 02:04:07)

This part finishes the log odds result begun at the end of part 5 (C slide 24): logistic regression is linear in the log odds. The instructor then shows the decision boundary of logistic regression, first a straight line on the CGPA and IQ example (C slide 25), then curved boundaries and the cases where logistic regression may not work (C slide 26). She restates the training set and the question of how to choose the parameters (C slide 27), answers a student question on ridge and lasso, and answers a second question on why the log was taken in the log odds step. She then starts the notion of a cost function for classification (C slides 28 and 29): why the mean squared error does not suit logistic regression, the six steps of training a linear regression model compared with logistic regression (C slide 30), the two halves of the logistic cost (C slides 31 and 32), and how they join into the cross entropy cost (C slide 33). The lecture closes with what comes next, an exam remark on the derivation slides, the reading list and a student question on where to revise.

### Logistic regression is linear in log odds (C slide 24)

[01:40:28] Continuing from the derivation on C slide 24 (ink: the log odds ratio equals \(\log(e^z)\), which equals \(\theta_0 + \sum_{i=1}^{n} \theta_i x_i\)), the instructor concludes that logistic regression is linear in the log odds. She started from linear regression and applied the sigmoid to get logistic regression; the log odds of logistic regression come back to the linear regression expression. So it is safe to say that the log odds ratio for logistic regression equals the linear regression. She checks that the class is following.

### The decision boundary (C slide 25)

[01:41:28] The log odds are what let the model classify a point into the positive or the negative class. So far the class has seen how applying a transformation, the sigmoid function, to \(h_\theta(x)\) turns linear regression into logistic regression. Logistic regression gives a simple decision boundary. The figure on C slide 25 shows two linearly separable classes, triangles and crosses, with IQ on one axis and CGPA on the other. If the space can be divided by a hyperplane, a decision boundary, the binary classification follows: an instance on one side of the boundary (her ink marks the triangle side) belongs to one class, and an instance on the other side (ink: C sub x, the cross side) belongs to the other class. What she has is \(h_\theta(x)\) with the sigmoid applied to \(\theta^T x\) (ink: \(h_\theta(x) \Rightarrow g(\theta^T x)\)). The slide also states that at the decision boundary the output of logistic regression is 0.5.

[01:42:31] She recalls how linear regression learns its parameters: start with random values for theta and move towards the values that reduce the error, that is, towards the global minimum. Logistic regression likewise aims to minimise a cost function and find the matching model parameters. In the slide's example \(h_\theta(x) = g(\theta_0 + \theta_1 x_1 + \theta_2 x_2)\) with \(\theta_0 = -3\), \(\theta_1 = 1\), \(\theta_2 = 1\), the model predicts \(y = 1\) if \(-3 + x_1 + x_2 \ge 0\).

[01:43:33] This can be rewritten as \(x_1 + x_2 \ge 3\) (ink). For each pair of values \(x_1, x_2\), the CGPA and the IQ, she can check this inequality and assign the class.

### Non-linear boundaries, and when logistic regression may not work (C slide 26)

[01:43:33] Here \(h_\theta(x)\) is a linear function. If the classes are linearly separable, that is fine. But if the decision boundary is not this simple and the classes are not linearly separable, one has to go to higher order equations: non-linear and polynomial equations, and check whether the decision boundary behaves as expected. The boundary becomes a much more complex function; it could be polynomial, non-linear, anything, and it has to be expressed with polynomial terms. C slide 26 shows two such cases: a circular boundary with \(h_\theta(x) = g(\theta_0 + \theta_1 x_1 + \theta_2 x_2 + \theta_3 x_1^2 + \theta_4 x_2^2)\), for example \(\theta_0 = -1, \theta_1 = 0, \theta_2 = 0, \theta_3 = 1, \theta_4 = 1\), predicting \(y = 1\) if \(-1 + x_1^2 + x_2^2 \ge 0\); and an irregular boundary with \(h_\theta(x) = g(\theta_0 + \theta_1 x_1 + \theta_2 x_2 + \theta_3 x_1^2 + \theta_4 x_1^2 x_2 + \theta_5 x_1^2 x_2^2 + \theta_6 x_1^3 x_2 + \dots)\). For complex problems, logistic regression with a decision boundary will also fail to classify.

[01:44:36] Linear regression fails for classification when the data has outliers. With complex problems, logistic regression also fails. For those, other ML models are used, such as neural networks, evolutionary algorithms and so on. Most real world problems are not so simple that one separable decision boundary can be drawn. So logistic regression fails when the problem is complex, and one has to be careful when the data dimensions are not comparable, when n is far greater than p [heard: N is far far greater than B]. Her ink on C slide 26 lists the two cases: (a) a complex problem, (b) \(n \gg p\); in both, logistic regression may not work.

[01:45:28] The class saw the same in linear regression: a complex problem demands high degree polynomial equations, and the complexity of learning grows.

### Learning the parameters (C slide 27)

[01:45:28] In summary: there is a training data set, \(\{(x^{(1)}, y^{(1)}), (x^{(2)}, y^{(2)}), \dots, (x^{(m)}, y^{(m)})\}\) of m examples (the slide gives \(x = (x_0, x_1, \dots, x_n)\) with \(x_0 = 1\) and \(y \in \{0, 1\}\)); the sigmoid function \(h_\theta(x) = \frac{1}{1 + e^{-\theta^T x}}\) is used; and the thetas have to be chosen. The slide's question: how to choose the parameters (feature weights)?

[Q] [01:45:54] A student asks whether this is why lasso and ridge [heard: lesser and rich] were used, because of the high dimensional data she mentioned.

[A] [01:46:03] The instructor says lasso and ridge were used for overfitting, which comes with complex models: a non-linear plane, a high polynomial degree. In the lab example, the HTML page, the class saw higher degree polynomial equations, up to degree 15. In a Python notebook it all looks easy. On real world data with very high dimensions it comes with much greater complexity, in time and in effort.

[Q] [01:46:40] The same student asks about the log odds derivation on the previous slide: the calculation is fine up to \(e^z\), but why was the log suddenly taken there?

[A] [01:47:07] The instructor says she wanted to get rid of the exponential. Taking the logarithm of any value rescales it, nothing more. So, with no loss, she applied the logarithm to both sides, the left hand side and the right hand side, and the log and the e cancel out. The student says it is clear.

### The notion of a cost function in classification (C slides 28 and 29)

[01:47:34] The class knows the cost function of linear regression well: a convex curve, and the aim is to go as low on it as possible. There is no exact zero for the cost function; going for an exact zero is simply overfitting, which she does not want. The aim is the global minimum.

[Instructor asks] [01:47:34] Can the same cost function be used for a classification problem? The answer is no.

[01:48:36] The convex curve is fine for linear regression, but for logistic regression the cost is not going to be a convex curve like that; it is going to be a non-convex curve (C slide 29 shows a non-convex \(J(\theta)\) with many dips next to a convex one; her ink labels the convex curve "MSE, linear" and writes "cross entropy" under the non-convex one). For linear regression the measures were the mean squared error, the root mean squared error, the sum of squares (SS) and R squared. All of these might not be sufficient here, because the curve is non-convex: for logistic regression the error term is not that simple. Hence a cost function different from the linear regression cost function is used, called cross entropy.

### The steps of training: linear regression and logistic regression (C slide 30)

[01:48:36] Before cross entropy, she lists the steps followed so far for linear regression, writing them on C slide 30.

[Instructor asks] [01:49:37] What was the first step? She answers: (1) initialise the thetas. (2) Tune the hyperparameters, alpha, eta and lambda (the ink reads \(\alpha, \epsilon, \lambda\)).

[01:50:03] (3) Calculate \(\hat{y}\), the predicted value. [Class] [01:50:05] A student says: predict.

[Instructor asks] [01:50:13] What comes after that? [Class] [01:50:20] A student says: calculate the error.

[01:50:21] (4) Exactly: the MSE, the mean squared error, a function of \(\hat{y} - y\). (5) Minimise the cost function \(J(\theta)\): adjust the weights (ink: gradient descent).

[01:50:35] (6) Update \(\theta_j\): \(\theta_j\) becomes \(\theta_j\) minus some value, and depending on whether the slope is positive or negative this value is positive or negative. Then steps 3 to 6 are repeated until satisfactory values are reached. That is linear regression. In logistic regression the first three steps are the same (she first says four, then corrects to three); the cost function, step 4, is done differently. The aim is still to minimise the difference between the predicted and the actual value.

### The cost when the actual class is 1 (C slide 31)

[01:50:35] She writes a small table of actual value \(y\), predicted value \(\hat{y}\) and MSE cost on C slide 31: actual 0 predicted 1; actual 1 predicted 1; actual 1 predicted 0.

[Instructor asks] [01:51:37] When the actual \(y\) is 1 and the predicted \(y\) is also 1, what should the cost be? [01:52:06] Zero, or close to zero (ink: 0). If the actual value is 0 and the prediction is 1, or the actual is 1 and the prediction is 0, what should the cost be?

[Class] [01:52:21] A student says that depending on which is subtracted from which, the first would be -1 and the other 1.

[01:52:28] The instructor asks where -1 comes from. [Class] [01:52:32] The student corrects it to 1. [01:52:33] The instructor agrees: it should be 1, just the MSE, as high as possible (ink: 1).

[01:52:41] This is what is expected. Plotted as a curve, with cost on the y-axis and \(h_\theta(x)\) on the x-axis from 0 to 1, for actual class 1 (job offered = 1): when the prediction is also 1, the cost is low; when the prediction is 0, the cost is high. (While saying this she mixes up which value is actual and which predicted; the slide's curve is the case \(y = 1\), with cost 0 at \(h_\theta(x) = 1\) rising steeply as \(h_\theta(x)\) goes to 0.)

[01:53:40] This curve is simply the plot of \(\log h_\theta(x)\) [heard: Vodka. Plot of. Log HD tags] (ink: plot of \(\log(h_\theta(x))\)), a logarithm curve. Job offered 1 predicted 1: cost 0; predicted the other way: cost high. She recalls the values of the log: log 1 is 0 (ink: \(\log(1) = 0\)), and the log of any value between 0 and 1, such as 0.3, is negative.

[01:54:46] The log of 0.1 is again negative, about -2.3 (she says she does not remember the values exactly). So \(\log x \le 0\) for all x from 0 to 1 (ink: \(0 \le x \le 1\)). In a cost function a misclassification must get a high cost, but the log gives negative values over the whole range 0 to 1. So for the case \(y = 1\) the cost is defined as \(\log h_\theta(x)\) with a negative sign, \(-\log(h_\theta(x))\), which turns the negative value into a positive number. (She says "whenever the classification is correct" here; the slide defines the term for \(y = 1\).) The slide gives \(\text{Cost}(h_\theta(x), y) = -\log(h_\theta(x))\) if \(y = 1\), and \(-\log(1 - h_\theta(x))\) if \(y = 0\); cost is 0 if \(y = 1\) and \(h_\theta(x) = 1\), but as \(h_\theta(x) \to 0\) the cost goes to infinity. This captures the intuition that if \(h_\theta(x) = 0\), that is \(P(y = 1 \mid x; \theta) = 0\), but \(y = 1\), the learning algorithm is penalised by a very large cost.

[01:55:47] The negative sign also helps when taking the derivative in the later steps, for gradient descent. Otherwise too, because the log on the range 0 to 1 is always negative, the sign compensates for it.

### The cost when the actual class is 0 (C slide 32)

[01:55:47] The same kind of plot is drawn for the other class. When the actual value is 0 and the prediction is 0, the cost is low (slide: cost = 0 if \(y = 0\) and \(h_\theta(x) = 0\)).

[01:56:51] When the actual value is 0 and the prediction is 1, the cost is high. This is for actual class 0, \(y = 0\), the negative class. The plot is again a log plot of \(h_\theta(x)\), but seen from the other side it is \(1 - h_\theta(x)\): the cost here is \(-\log(1 - h_\theta(x))\). So the cost of logistic regression is defined in two halves: for \(y = 1\), \(-\log h_\theta(x)\); for \(y = 0\), \(-\log(1 - h_\theta(x))\), again with the logarithm. Both curves, one rising from each side, add to the cost function.

### Joining the two halves: cross entropy (C slide 33)

[01:57:54] \(J(\theta)\) is never about the prediction of one class only; it always covers class 0 and class 1 together. So the two cases \(y = 1\) and \(y = 0\) have to be combined. The cost function was \(J(\theta) = \frac{1}{m}\sum_{i=1}^{m} \text{Cost}(h_\theta(x^{(i)}), y^{(i)})\), a function of predicted minus actual. Substituting the newly defined cost for class 1 and the newly defined cost for class 0 gives one equation covering both classes:

\[ J(\theta) = -\frac{1}{m}\left[\sum_{i=1}^{m} y^{(i)} \log h_\theta(x^{(i)}) + (1 - y^{(i)}) \log\left(1 - h_\theta(x^{(i)})\right)\right] \]

Her ink labels the first term "class 1" and the second "class 0". The error obtained is the combination of the two.

[01:58:59] With only one term, she says, it could be called entropy; with two, it is called the cross entropy function. When \(y = 0\) and \(y = 1\) are combined, the cost function looks like the plot on the slide: a blue curve for \(y = 1\) and a red curve for \(y = 0\). The combined error function is again close to convex (ink: convex curve). The cross entropy function makes the error surface convex rather than complex. Going back to the steps, step 4 is now done: the cost is defined.

[02:00:02] For linear regression the cost was the MSE; for logistic regression it is cross entropy. The remaining steps are the same. Once the cross entropy is known, gradient descent (GD) is applied, then regularisation if needed, and the thetas \(\theta_j\) are tuned (ink on C slide 30, logistic regression side: cross entropy, GD, regularisation, \(\theta_j\)). Cross entropy is the new piece in logistic regression. The slide also states: to fit the parameters \(\theta\), apply gradient descent to \(\min_\theta J(\theta)\); to predict for a new x, output \(h_\theta(x) = \frac{1}{1 + e^{-\theta^T x}}\).

### What comes next, the exam, and reading

[02:00:02] Next class: how gradient descent generalises to an update equation (she looks for the equation on the following slides; likely the boxed derivative on C slide 34, \(\frac{\partial}{\partial \theta_j} J(\theta) = \frac{1}{m}\sum_{i=1}^{m}(h_\theta(x^{(i)}) - y^{(i)}) x_j^{(i)}\), or the linear and logistic update rules side by side on C slide 35).

[02:01:03] With that the topic will be done, and then the class will see how logistic regression is applied to text mining problems. She knows a lot was covered today; the class should go through the slides and recordings and bring questions. The next topic is less complex than this one.

[Q] [02:01:34] A student asks whether the derivation up to the cost function is part of the exam questions.

[A] [02:01:46] No, not for the exam. She added these extra slides because she feels the material is hard to understand without the derivation. No partial derivative steps will be asked in the exam. These are additional slides (the deck marks the gradient descent derivation, C slides 36 to 40, as additional reference for self reading).

[Q] [02:02:04] The student asks where else to review besides the slides and recordings, since today was slightly fast: any reference to check.

[A] [02:02:17] Chapter 6 of Mitchell's book [heard: Michelle's book] (she first says chapter 3, then corrects herself) and chapters 3 and 4 of Bishop's book, as on C slide 80. [unclear: she seems to say she would still recommend one machine learning book as the one stop.] Otherwise, any material that explains it in a way the student understands.

[Q] [02:02:45] The student asks for an intuitive reference, such as YouTube videos.

[A] [02:02:53] There is a lot on the internet. She was watching YouTube videos herself the day before; the 3Blue1Brown channel is one of the easiest and most intuitive ways to understand this. Look around and you will find more.

[02:03:24] Today covered complex topics. The next class will be easier, and decision trees [heard: decision pieces] will also be easier. Most of the tough material is done, at least up to the midterm.

[02:03:49] She asks the class to put effort into revising before the next class; it will help both for the exam and for understanding the next topics.

The lecture ends here (02:04:07).
