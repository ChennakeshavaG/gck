## Part 4 of 6 (01:02:58 to 01:20:49)

This part carries on with the multi-class worked example from the module PDF: one iteration of mini-batch stochastic gradient descent (SGD) on a tiny dataset of 4 points and 3 classes, with batch size 2 and learning rate 0.1. The instructor goes through the logits for the first mini-batch (M page 75), softmax applied to each row (M page 76), the error and the gradient (M page 77), and the weight update (M page 78). Students ask how softmax is applied, what "the entire batch" means, how the gradient leads to new weights, and why no log appears in the calculation. The instructor then walks the computational graph of one mini-batch step (M page 79) and the inference example where class 2 is predicted with 68.7% confidence (M pages 81 and 82). The part ends in the middle of an explanation of what training means.

### The first mini-batch: inputs and logits (M page 75)

[01:02:58] The instructor finishes setting up the first mini-batch. The batch size is 2, so the first two examples are taken. Each row of $X_B$ starts with a 1 for the bias ($x_0$), followed by the two features of that example: $(1, 2)$ for the first and $(2, 1)$ for the second. So

$$X_B = \begin{bmatrix} 1 & 1 & 2 \\ 1 & 2 & 1 \end{bmatrix}.$$

The first two examples are in class 1 and class 2, so their one-hot labels are $(1, 0, 0)$ and $(0, 1, 0)$:

$$Y_B = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}.$$

The logits are $Z_B = X_B W$, where $W$ is the weight matrix already initialised with small random values (M page 74):

$$W^{(0)} = \begin{bmatrix} 0.2 & 0.1 & -0.1 \\ 0.1 & -0.1 & 0.2 \\ -0.1 & 0.2 & 0.1 \end{bmatrix}.$$

Multiplying gives the slide's

$$Z_B = \begin{bmatrix} 0.1 & 0.4 & 0.3 \\ 0.4 & 0.2 & 0.1 \end{bmatrix}.$$

[Instructor asks] Is it clear how $Z_B$ is obtained? [Class] [01:03:55] A student says yes.

[01:03:55] The instructor adds that because $X_B$ already holds the column of 1s for the bias, there is no need to compute the bias term separately: $Z_B$ is just $X_B$ multiplied by $W$.

(Note from the cleaner: the first row of $Z_B$ checks out against $W^{(0)}$. Working the second row by hand gives $(0.3, 0.1, 0.4)$, not the slide's $(0.4, 0.2, 0.1)$. The instructor does not mention this.)

### Softmax applied to each row (M page 76)

[Instructor asks] [01:03:55] How are the softmax values for example 1, 0.280, 0.378 and 0.342, obtained from the logits?

[Class] [01:04:48] A student says by summing up [unclear: "ADAK", possibly "the exponentials"]; another says it is the transformation.

[01:04:51] The instructor works it out. For the first logit, 0.1, the value is

$$\frac{e^{0.1}}{e^{0.1} + e^{0.4} + e^{0.3}} \approx 0.280.$$

For 0.4 it is $e^{0.4} / (e^{0.1} + e^{0.4} + e^{0.3}) \approx 0.378$, and for 0.3 it is $e^{0.3} / (e^{0.1} + e^{0.4} + e^{0.3}) \approx 0.342$. In the same way, example 2 gives $\hat{y}^{(2)} \approx (0.387, 0.315, 0.298)^T$. The slide writes it with a transpose because the class wants it as a row. The instructor asks the class to keep track of the shape of each matrix, and of when a transpose is taken and when it is not, because in the end every matrix multiplication must be valid.

[01:05:58] $\hat{y}^{(1)}$ comes from the softmax of the first row of $Z_B$, and $\hat{y}^{(2)}$ from the softmax of the second row. For the whole batch the two are stacked:

$$\hat{Y}_B = \begin{bmatrix} 0.280 & 0.378 & 0.342 \\ 0.387 & 0.315 & 0.298 \end{bmatrix}.$$

Softmax is applied to each row. There are two rows because the batch size is 2. [The instructor says "there are two classes" here; the two rows are the two examples, whose true classes are class 1 and class 2.]

[01:07:00] The true labels are already known: $y^{(1)} = (1, 0, 0)$ and $y^{(2)} = (0, 1, 0)$. The predicted values are $(0.280, 0.378, 0.342)$ for the first example and the second row for the second example, whose true class is class 2.

[Q] [01:07:28] A student asks to go back to the previous slide. $X_B$ is 2 by 3 and $W$ is 3 by 3 [the student says "3 into two"], so the product is a 2 by 3 matrix. Is softmax applied to that matrix per row, or some other way?

[A] [01:07:52] Per row. These are the logits that were computed. For the first example (the instructor says "class one") softmax is applied to the first row, and for the second example to the second row. The slide says so: apply softmax to each row. The student confirms it is per row.

[Q] [01:08:32] A student checks: the rows are not classes, are they? After the multiplication they are the predicted values for each of the inputs.

[A] [01:08:43] The instructor says the matrix at the top ($Z_B$) holds the logits, and the bottom one ($\hat{Y}_B$) holds the predictions. Put in one line: the example whose label is $(1, 0, 0)$ is predicted as $(0.280, 0.378, 0.342)$. The student sums up that softmax is applied to the raw predicted values to normalise them, and the instructor agrees.

[Q] [01:09:22] A student asks about the last line on the slide, "for the entire batch". Does the entire batch still mean only this mini-batch, the first two examples?

[A] [01:09:45] Yes. Because two examples were taken, $\hat{Y}_B$ has two rows. With batch gradient descent, all four examples would be used and there would be four rows. With SGD, only one training example would be taken instead of two, and softmax would be computed for that one row only.

### The error and the gradient (M page 77)

[01:10:21] Next the instructor computes what is called the loss here, the difference between the predictions and the labels, $\hat{Y}_B - Y_B$ (the captions have the subtraction in both orders; the slide has $\hat{Y}_B - Y_B$):

$$\hat{Y}_B - Y_B = \begin{bmatrix} 0.280 & 0.378 & 0.342 \\ 0.387 & 0.315 & 0.298 \end{bmatrix} - \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix} = \begin{bmatrix} -0.720 & 0.378 & 0.342 \\ 0.387 & -0.685 & 0.298 \end{bmatrix}.$$

The gradient for the mini-batch, from the formula (M page 68), is

$$\nabla J = \frac{1}{B} X_B^T (\hat{Y}_B - Y_B).$$

$B$ is the batch size. Two instances were taken, so the factor is $\frac{1}{2}$: the gradient is averaged over the examples in the batch.

[01:11:25] $X_B^T$ is the transpose of $X_B$:

$$X_B^T = \begin{bmatrix} 1 & 1 \\ 1 & 2 \\ 2 & 1 \end{bmatrix}.$$

The subscript $B$ is there because only the two instances of this batch are used. After the matrix multiplication the result is the gradient. The instructor stresses that the symbol is the gradient, nabla (an inverted delta), $\nabla J$. The slide's result is

$$\nabla J \approx \begin{bmatrix} -0.024 & -0.496 & 0.469 \\ -0.167 & -0.154 & 0.320 \\ -0.527 & 0.036 & 0.491 \end{bmatrix}.$$

(Note from the cleaner: these are the rows that the update on M page 78 uses. Working $\frac{1}{2} X_B^T(\hat{Y}_B - Y_B)$ by hand gives the rows in a different order, bias row first: $(-0.167, -0.154, 0.320)$, $(0.027, -0.496, 0.469)$, $(-0.527, 0.036, 0.491)$. The instructor does not mention this.)

### The weight update (M page 78)

[01:12:26] The gradient is multiplied by the learning rate and subtracted from the old weights to give the new weights. The update rule is

$$W_{\text{new}} = W_{\text{old}} - \eta \nabla J, \qquad W^{(1)} = W^{(0)} - \eta \nabla J,$$

with learning rate $\eta = 0.1$ [heard: "lining rate", "planning and object"]. $W^{(0)}$ is the initial random weight matrix. After the update,

$$W^{(1)} = \begin{bmatrix} 0.202 & 0.150 & -0.147 \\ 0.117 & -0.085 & 0.168 \\ -0.047 & 0.196 & 0.051 \end{bmatrix}.$$

For example, the second row, which started as $(0.1, -0.1, 0.2)$, is now $(0.117, -0.085, 0.168)$. This is how the weights change.

[01:13:30] The same computation is repeated again and again, checking when the loss is at its lowest. What was shown is one iteration of mini-batch SGD. In the second iteration another 2 instances are taken from the four (the instructor says a random two; the slide says the next mini-batch, examples 3 and 4, with the updated weights). There is no need to initialise the weights again, because $W^{(1)}$ is already there. The process continues until the error converges.

[Q] [01:14:17] A student asks whether the formula only calculates delta J.

[A] [01:14:27] Yes, it computes the gradient of $J$. The instructor asks the class not to call it delta, because delta is the upright triangle $\Delta$; the inverted delta, $\nabla$, is the gradient. The student says that was the confusion: it was not clear how the weights get updated, and now it is clear that this is the gradient, which is then scaled and subtracted.

[Q] [01:14:58] A student asks why no log is used here.

[A] [01:15:07] The instructor says the gradient here is done in matrix form, to keep the working simple. When the loss is worked in its logarithmic form, the log of $\hat{y}$ appears; if the calculation is not put in matrix form, the log formula has to be used. Here everything is converted into matrix form, which is why the calculation is this simple. (Note from the cleaner: M page 68 gives $\frac{1}{B} X_B^T(\hat{Y}_B - Y_B)$ as the gradient of categorical cross-entropy with softmax. The log is in the loss itself; it drops out when the loss is differentiated.)

### Computational graph for one mini-batch step (M page 79)

[01:16:12] The instructor sums up the cycle using the graph on M page 79. Start with the weights $W$ and the batch $X_B$. Compute $Z_B$. Apply softmax to get $\hat{Y}_B$. Subtract the labels to get the error. From the error compute the gradient. Update the weights, and with the updated weights repeat the whole process.

[Instructor asks] When does this stop? (The question is left for later; a student comes in with a question.)

[Q] [01:17:03] A student asks whether it is fair to say that loss functions can be used differently. In matrix form the difference between $\hat{y}$ and $y$ is used directly; in another form the error can be penalised through the log for each class; but in the end $X^T$ is multiplied by some factor.

[A] [01:17:22] Yes. In this example categorical cross-entropy [heard: categorical loss entropy] was not used as such, which is why no log is visible. The example is there to show how the weights are updated in mini-batch SGD and how the gradient is computed. Categorical cross-entropy is the loss function for this model, and the instructor will gradually show an example that uses it. What was computed here is still a loss function whose gradient was taken. The student sums up that the only difference is the way the error is penalised and the rest is the same, and the instructor agrees: this example was shown because someone had asked how the computation goes.

[01:18:32] [Instructor asks] Is everyone following? [Class] Two students say yes.

[01:18:42] The instructor explains how the module is built: it goes concept by concept, as separate pieces, and as the course proceeds the pieces add up to the overall picture. Once they are joined, the ideas will become easier to connect.

### Inference: predicting a class (M pages 81 and 82)

[01:18:42] The next slides repeat the same process for a new input. The only new point is why the answer is class 2. For the new input, the logits are $z = W^T x = (1.2, 2.5, 0.8)^T$. Softmax gives

$$\hat{y} = \left(\frac{3.32}{17.73}, \frac{12.18}{17.73}, \frac{2.23}{17.73}\right) \approx (0.187, 0.687, 0.126),$$

since $e^{1.2} \approx 3.32$, $e^{2.5} \approx 12.18$, $e^{0.8} \approx 2.23$ and their sum is 17.73. The predicted class is the one with the largest probability, $\hat{k} = \arg\max_k \hat{y}_k = 2$.

[01:19:47] The model is most confident that the input is class 2, because its prediction is 0.687, that is 68.7%. This is how the output is read: compute $W^T x$, apply softmax to get $\hat{y}$, and the predicted class is the one with the highest confidence.

[Q] [01:20:25] A student asks whether this means all the given features are part of class 2.

[A] [01:20:49] No. In the dataset there are known values of $y$. Training tries to work out why an example belongs to class 2. Only if the model understands why something is class 2 can it predict whether a new, unknown example falls in class 2. The instructor compares training to being shown a pattern and working out how to remember it. (The part ends here, in the middle of this explanation; part 5 continues it.)
