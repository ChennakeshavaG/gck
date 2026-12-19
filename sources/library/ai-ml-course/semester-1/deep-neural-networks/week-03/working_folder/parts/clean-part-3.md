## Part 3 of 7 (00:43:44 to 01:02:41)

This part closes the single-feature derivation and moves to the module PDF. Answering a student, the instructor makes clear that there is no hidden layer yet: the model is one input, one weight and one bias, with the squared-error loss, and the same loss averaged over N observations is the general form (slide 4, the hand-drawn single neuron). The instructor then revises from the module PDF: what regression is (M page 4), the linear model and its weights and bias (M page 7), three examples with one, two and three features (M page 8), the scatter plot with a fitted line and the true line (M page 9), and the matrix form of the data (M page 12). The part ends partway through a hand-worked example of the design matrix on a small table of five rows (slide 5).

### No hidden layer yet: one input, one weight, one bias (slide 4)

[Q] [00:43:44] A student asks whether this loss function is the one for every neural network, and then whether it is applied at every hidden layer.

[A] [00:43:49] The instructor says it is the standard loss function normally taken for linear regression. On hidden layers: the class has not come to the idea of a hidden layer yet. What has been done so far is only this: the inputs form the input layer, each input x_i is multiplied by its weight, and the products are summed together. On the basis of that sum, y is predicted. There is no hidden layer as of yet. The equation is for a single input whose terms are accumulated, and that is all that was done, to learn the concept for deep neural networks and regression without a hidden layer. If the number of features is small, the equation becomes even simpler.

[00:45:52] With one input x_1, there is one weight theta_1 associated with it, and a constant bias term b. So the model becomes

$$\hat{y} = \theta_1 x_1 + b$$

and that is the simple model worked on so far (on slide 4 it is drawn as a single neuron: x_1 goes in with weight theta_1, b feeds the same node, and the output is $\hat{y}$). The idea of dividing by N comes in only when more inputs are considered. For now it is a single input and a single output, with a single weight and a single bias. When there are multiple inputs, the equation becomes

$$\hat{y} = \sum_{i=1}^{N} \theta_i x_i + b$$

[heard: "ETA IXSPI will one"].

[00:47:45] The loss function in the single case was

$$L = \tfrac{1}{2} e_i^2 = \tfrac{1}{2}\left(y_i - \hat{y}_i\right)^2$$

When this is done over N observations, as explained earlier, it becomes

$$L = \frac{1}{2N} \sum_{i=1}^{N} \left(y^{(i)} - \hat{y}^{(i)}\right)^2$$

(The instructor says "N number of layers" at first and then "N number of observations"; the board on slide 4 shows the sum over i from 1 to N of the squared differences, divided by 2N.) That is the loss for N observations and N inputs; when there is a single input it is the simple form, because there is only one term.

[00:48:52] The instructor repeats that there is no hidden layer at this point. Later the class will see code, a demonstration of how this works in practice, and will learn more about the learning step. The instructor asks if there are questions on the derivation. The single-feature form can be turned into the general form without any issue: taking the sum and dividing by N is for more observations and features, and the class will come to that shortly. First the basic case must be understood: how it is done for a single feature without any hidden layer, how the single weight is updated, how the bias is updated, and what the architecture looks like when drawn as a diagram.

[Q] [00:50:41] A student asks whether the symbol in the weight and bias updates is the learning rate.

[A] [00:50:46] The instructor says yes, eta is the learning rate.

[Q] [00:50:55] The same student asks the instructor to show where in the slides these derivations can be found, so the class can match them with what was taught.

[A] [00:51:06] The instructor says yes, and goes back to the slides (the module PDF) to revise the concept from there.

### What regression is (M page 4)

[00:51:10] x is a feature vector that belongs to a d-dimensional real space, which is why it is written $x \in \mathbb{R}^d$: there can be several features x_1, x_2, x_3, all real values. The real-valued target y also belongs to $\mathbb{R}$. The idea is to learn a function $f : \mathbb{R}^d \to \mathbb{R}$, so the function maps into the real numbers, such that y is a function of x: y is nothing but a function of the input feature vector. That is why the goal is written $y \approx f(x)$.

[Instructor asks] [00:52:13] Why is the approximate sign there?

[00:52:13] The instructor answers: because the model can never be perfect. If it were $y = f(x)$, the ground truth and the predicted values would always be exactly the same, which is not possible. So the aim is to learn a line that approximates the data, covers most of the data points and gives a well-fitting model. It is never equal: if it were, $\hat{y}$ and y would always be the same. There will always be a small margin of error between the actual y and the predicted y, so the relation is approximately equal, not exactly the same.

### The linear model, and examples with one, two and three features (M pages 7 and 8)

[00:52:13] The original equation is

$$y = w_0 + w_1 x_1 + w_2 x_2 + \cdots + w_d x_d$$

[00:53:16] Here w_0 is the bias, the same thing as b in the earlier derivation. What is being learned are the weights w_0, w_1, w_2, up to w_d. x_1, x_2, up to x_d are the input features, w_1, w_2, up to w_d are the weights, and w_0 is the bias term, the one called b before.

The instructor goes through the examples on M page 8:

- Salary prediction: one feature, years of experience, predicts the salary. $\text{Salary} = w_0 + w_1 \times \text{Years of Experience}$.
- [00:54:17] Crop yield prediction: two features, rainfall and fertilizer. $\text{Yield} = w_0 + w_1 \times \text{Rainfall} + w_2 \times \text{Fertilizer}$.
- Energy consumption: three features, temperature, hour and day. $\text{Energy} = w_0 + w_1 \times \text{Temperature} + w_2 \times \text{Hour} + w_3 \times \text{Day}$.

In each case w_0 is the bias, and the bias is compulsory. With one feature, one weight has to be learned; with two features, two weights, w_1 and w_2; with three features (temperature, hour and day), three weights. In all cases w_0, the bias, has to be learned as well. That is the objective.

[Instructor asks] [00:54:17] Why is this called linear?

[00:54:17] The instructor answers: because the relationship between the input and the output is assumed to be linear. [00:55:17] The instructor adds that it is assumed the data are linearly separable (the term the instructor uses here; M page 8 says only that the relationship between inputs and output is assumed to be linear), and that the equation is a linear equation.

### The fitted line and the true line (M page 9)

[00:55:41] M page 9 shows a scatter plot of training data, years of experience against salary, with two lines. The green dashed line is the true relationship, the perfect y. The red line is $\hat{y}$, the fitted line (its legend reads y = 2.48 + 1.35x). There is always a difference between the red line and the green dashed line, because of the error, the difference between $\hat{y}$ and y. That difference may be in the positive or the negative direction. At some points the two coincide, but in most places $\hat{y}$ and y differ. The blue dots are the training data points, and from them the model tries to find a meaningful relationship by adjusting the weights and the bias [heard: "the axes"].

[00:56:45] This is the simple case: one feature, years of experience, used to predict the salary [heard: "seller"].

### The matrix form of the data (M page 12)

[00:57:13] The data are organised into matrices. The inputs are x_1, x_2, x_3 up to x_N for the N instances. Each row of the design matrix is one training example: for the first instance $x^{(1)}_1$ up to $x^{(1)}_d$, for the second $x^{(2)}_1$ up to $x^{(2)}_d$, and so on to the N-th. The bias goes with an extra input x_0, and x_0 is always 1, so the leftmost column is all ones. That is why the design matrix is written

$$X \in \mathbb{R}^{N \times (d+1)}, \qquad X = \begin{bmatrix} 1 & x^{(1)}_1 & \cdots & x^{(1)}_d \\ 1 & x^{(2)}_1 & \cdots & x^{(2)}_d \\ \vdots & \vdots & \ddots & \vdots \\ 1 & x^{(N)}_1 & \cdots & x^{(N)}_d \end{bmatrix}$$

The plus one comes from the bias term, from x_0: the column could be written x_0, x_0, x_0, but x_0 is always one, so all its values are written as one.

The target vector is $y = [y^{(1)}, y^{(2)}, \ldots, y^{(N)}]^\top$: for N instances there are N values of y. y^(1) is the value of y for the first instance, y^(2) for the second, [00:58:16] and y^(N) for the N-th.

The weight vector is $w = [w_0, w_1, w_2, \ldots, w_d]^\top \in \mathbb{R}^{d+1}$. These are the values to be learned: w_0 is the bias, and w_1, w_2, up to w_d are the weights. With one feature, only w_0 and w_1 are learned. With two features, w_0, w_1 and w_2. With three, w_0, w_1, w_2 and w_3. With d features, w_0, w_1, w_2, up to w_d. The input values X and the target values y cannot be altered: the input feature values and the targets stay the same. [00:59:17] The only thing that can be changed in this equation is w, and that is what is learned.

[Q] [00:59:23] A student asks about the design matrix: does the initial column of ones, the plus one in d + 1, stand for the bias? Is that column of ones just in this sample, or is it always like that?

[A] [01:00:07] The instructor first checks whether the question is why the design matrix has dimension N by (d + 1), and the student says it is about the first column of ones. The instructor says it is always true, because x_0 goes with the bias and x_0 is always 1.

[Q] [01:00:24] Another student remarks that it starts with one. A third student asks whether the one is the bias parameter, constant in the matrix.

[A] [01:00:27] The instructor asks them to wait a second, then writes it out on the board (slide 5):

$$\hat{y} = f(x) = w_0 x_0 + w_1 x_1 + \cdots + w_n x_n$$

The objective is to find w_0, w_1, up to w_n. w_0 has to be found, but x_0 is always one, so this becomes

$$\hat{y} = w_0 + w_1 x_1 + \cdots + w_n x_n$$

Because of x_0, the whole first column of the feature matrix X is ones, one for each instance. [01:01:41] The next entries are the values of x_1 for each instance, then x_2 for each instance, and so on (the instructor first misspeaks the order and corrects it: x_2 for the first instance, x_2 for the second instance, and so on). There is one extra dimension, the plus one, for the ones column. (Here the instructor says the matrix is N by d, while M page 12 and the board give N by (d + 1).)

### A worked design matrix on a small table (slide 5)

[01:01:41] To visualise it, the instructor writes a small data set on the board with two features and one label, with the x_0 column of ones added in front:

| x_0 | x_1 | x_2 | y |
|---|---|---|---|
| 1 | 2 | 3 | -1 |
| 1 | 3 | 4 | 2 |
| 1 | 4 | 9 | 3 |
| 1 | 5 | 20 | 4 |
| 1 | 6 | 9 | 5 |

[01:02:41] The instructor reads values off the table with the instance number as a superscript:

- The first value of x_1, $x^{(1)}_1$, is 2.
- $x^{(3)}_1$ is the third value of x_1: first, second, third, so 4.
- $x^{(5)}_1$: counting one, two, three, four, five, it is 6.
- The column x_2 is 3, 4, 9, 20, 9. $x^{(4)}_2$ is the fourth value of x_2: one, two, three, four, so 20.

(The part ends here, mid-example; part 4 continues with how the y values are read off and how the full matrix X is written.)
