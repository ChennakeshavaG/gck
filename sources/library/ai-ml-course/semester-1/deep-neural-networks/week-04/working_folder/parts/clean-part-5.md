## Part 5 of 6 (01:21:16 to 01:40:02)

This part covers the three varieties of gradient descent: batch gradient descent (BGD), stochastic gradient descent (SGD) and mini-batch gradient descent. The instructor explains that they differ only in when the weights are updated, works through a 100-record example of each, answers a student question on how batch sizes are chosen, and compares the three on smoothness, speed and how close they get to the minimum (the instructor draws this by hand on the PPT version of the module; the printed version is M page 28, with the benefits and challenges of SGD on M page 29). The part ends with the start of the numerical example on study hours and passing (M pages 31 and 32): the setup, the hyperparameters and the initial prediction of 0.5 for every example.

### Three varieties of gradient descent

[01:21:16] Continuing from gradient descent, the instructor says it has three varieties:

1. batch gradient descent, normally called BGD;
2. stochastic gradient descent [heard: Gradient Design], popularly called SGD;
3. mini-batch gradient descent.

All three are the same gradient descent with small differences, and the difference lies in the weight update.

[01:22:17] Before going into the differences, the instructor writes the weight update formula:

$$w_{\text{new}} = w_{\text{old}} - \eta \, \frac{\partial J}{\partial w}$$

that is, the new weight is the old weight minus the learning rate times the gradient. The cost function J(w) here varies with the type of problem being solved: it can be mean squared error (MSE) [heard: MAC], binary cross-entropy (BCE) [heard: BC] or categorical cross-entropy (CCE) [heard: CC].

### Batch gradient descent

[01:23:17] So far, the instructor says, the class has been doing this update over all the instances. The reason for saying "all the instances" is that the error is taken for every instance, the errors (and their gradients) are summed, and the sum is divided by N to get the average. Only then are the weights updated.

[01:23:17] For example, with 1000 records, for each of the 1000 instances the model finds y-hat, takes the difference y-hat minus y, sums these differences over all 1000 independent instances, and divides by N. The instructor writes this out for the MSE loss, but says the same was done for binary cross-entropy [heard: PCE]. The update is made only after this has been done for all the instances. That kind of gradient descent is called batch gradient descent: the variety studied so far in the course is batch gradient descent, because the weights are updated once all the instances have been gone through.

[Instructor asks] [01:25:24] If the number of records is 1 million, what happens to gradient descent? The model computes y-hat minus y for all 1 million instances, sums them and divides by N. Would batch gradient descent be slow?

[Class] [01:25:54] A student says yes.

### Stochastic gradient descent

[01:26:00] That slowness is why another variety came up, stochastic gradient descent. In SGD the model takes one random instance from the 1 million, finds the loss for it, and updates the weights directly with that loss. When the weight update is made from the error of one random instance, that is stochastic gradient descent.

[01:27:03] Instead of waiting for all 1 million records to compute their errors and then updating the weights, the model takes a random instance and updates, takes another instance and updates, and so on, so the weights are updated continuously. In batch gradient descent the whole data set is taken; in stochastic gradient descent a random training example is taken to find the error, and that error is used to update the weights at once, without waiting for the errors of all the instances. [01:28:03] In the next iteration another random instance is taken from the 1 million and its error is again used to update the weights, and so on.

### Mini-batch gradient descent

[01:28:03] The third variety, mini-batch gradient descent, is the most popular one and the one normally used. It is a combination of the two: it keeps the idea of (batch) gradient descent, and uses a part of the stochastic idea. Mini-batch divides the 1 million records into batches.

[01:29:04] The batch size can be 256, 128, 64, 32 or 16, depending on how much memory is available; with a lot of memory, 256 is possible. The 1 million records are then divided into groups of 256. This number is the batch size [heard: Bad Science], often written B. (The instructor says "divided into 256 batches", but the meaning, as the examples below show, is batches of 256 records each.) It is still gradient descent, but the gradient is computed after each batch, and after every batch the weights are updated.

[01:29:04] The instructor sums up the three with 100 instances:

- Batch gradient descent: take all 100 instances, then update the weights once.
- Stochastic gradient descent: take any one instance from the 100 at random, update the weights, and continue taking random instances.
- Mini-batch gradient descent: with 4 batches (a batch size of 25), take 25 records at a time, find the error for those 25 instances, update the weights; take the next 25, update; again 25, update; again 25, update. Instead of taking all 100 records, the data is broken into batches. (The instructor calls this "batch gradient descent" at [01:30:06] while describing it, and says "batch size is 4"; the meaning is mini-batch with 4 batches of 25.)

[01:30:06] These are the three varieties of gradient descent. Next come their advantages and disadvantages, which the instructor says are not properly shown on the screen, so the instructor draws them.

[Q] [01:31:14] A student asks whether, for mini-batch gradient descent, the batches are chosen at random or according to something.

[A] [01:31:23] The instructor says one just takes a value of B, which is normally a multiple of 4, such as 8 or 16.

[Q] [01:31:37] The student says that in another subject they studied dividing the data into batches like 25, then 50, then 75, and asks whether that applies here.

[A] [01:31:49] The instructor says any size can be used (the instructor's own example used 25), but the batches must all be the same size. [01:32:00] With a batch size of 25 and 100 records in total, there are automatically 4 batches of 25 each. With a batch size of 10, there are 10 batches of 10 records each. With a batch size of 5, there are 20 batches of 5 records each. But the batch size must be equal across batches: one batch of 5, another of 8 and another of 16 is not possible. The batch size is kept fixed. The student thanks the instructor.

### Comparing the three: smooth, noisy, and in between (M pages 28 and 29)

[01:32:52] The instructor draws how the weight updates move towards the minimum in batch GD, in SGD, and in mini-batch.

[01:33:29] Batch gradient descent is mostly smooth. It is slow, but smooth, because it converges slowly: it takes the errors from all the instances, divides by the total number of instances to get the average error, and updates the weights once all the instances have been covered. That is why it comes to convergence smoothly. The instructor writes that it is smooth and also deterministic: it follows a more or less smooth path and converges.

[01:34:30] Stochastic gradient descent is noisy and stochastic. Because it takes a random instance, that instance may increase a weight, the next may decrease it, the next increase it again, and so on. So it often happens in SGD that it does not converge along a clean path; it may oscillate near the minimum, because it takes one example and updates the weights directly from it. One cannot be sure it will converge that way; it is not deterministic.

[01:34:30] The trade-off is that SGD can still end up very close to the global minimum, though perhaps not exactly at it, and that is accepted because it is faster. [01:35:31] As an illustration, SGD might reach an error of 0.1 where batch GD reaches 0.08; that much is given up for a faster result. SGD gets close to the minimum; batch GD gets even closer. SGD is very random and oscillates quickly, which is expected because the weights are updated after every single step, so the weight values change a lot. That makes it noisy and non-deterministic. The advantage is that the weights are updated quickly: if the starting weights happen to be well chosen, SGD may get near the minimum in fewer iterations.

[01:36:31] In batch gradient descent, doing it over every instance is slow. One can be sure it will converge at some point, but nothing can be said for its speed.

[01:36:31] Mini-batch is a combination of the two and is the one normally used now. It is close to deterministic, though it may oscillate a bit. In the same illustration it might give an error of 0.09: the error is 0.01 higher than batch GD and 0.01 lower than SGD, and it is chosen because it is a good trade-off between speed and accuracy.

(M page 29 lists the benefits of SGD as speed, low memory, online learning, escaping sharp minima and scalability, and its challenges as noisy updates, sensitivity to the learning rate, oscillation near the minimum and careful tuning, with mini-batch SGD as the common compromise. The instructor did not read this page out; it is noted here as what the screen shows.)

### Numerical example: setup (M page 31)

[01:37:36] Before ending the class, the instructor turns to a numerical example. The instructor says the PDF version of the module shows this numerical more cleanly; the PPT version is being used only so the instructor can write on it.

[01:37:36] The example has a single feature: how many hours a student studies, and whether the student passes or fails. 0 means the student fails and 1 means the student passes, so the target is either 0 or 1.

[01:38:38] The input matrix X has rows (1, 1), (1, 2), (1, 3), (1, 4). The instructor asks whether the class understands where the 1s come from: they belong to w0, the bias. A student answers w0. (A short exchange with the student follows that cannot be made out.)

[01:39:02] So X is written with a first column of 1s, the constant for the bias term, and a second column with the hours 1, 2, 3, 4:

$$X = \begin{bmatrix} 1 & 1 \\ 1 & 2 \\ 1 & 3 \\ 1 & 4 \end{bmatrix}, \quad y = \begin{bmatrix} 0 \\ 0 \\ 1 \\ 1 \end{bmatrix}, \quad w = \begin{bmatrix} w_0 \\ w_1 \end{bmatrix}$$

y holds the two classes, 0, 0, 1, 1. There are two weights: w0 for the bias and w1, the true weight on the feature. That is how the problem is set up.

### Numerical example: initialization (M page 32)

[01:39:02] The hyperparameters are a learning rate of 0.5 and N = 4. N = 4 is obvious because there are four records. The initial weight vector w(0) is (0, 0). The sigmoid function is again

$$\sigma(z) = \frac{1}{1 + e^{-z}}$$

and the loss function is binary cross-entropy:

$$\ell(w; x, y) = -\left[\, y \log \hat{y} + (1 - y) \log(1 - \hat{y}) \,\right]$$

the negative of the two terms added together.

[01:40:02] Initial prediction: with w(0) = (0, 0), z = 0 for every example, so y-hat = sigma(0) = 0.5. The initial prediction is 0.5, 0.5, 0.5, 0.5 for the four examples, because the initial weights are zero. The instructor asks whether the class has understood this.

(The part ends here. Part 6 opens with a student asking whether sigmoid of 0 is 0.5 because there are two classes.)
