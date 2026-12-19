## Part 6 of 7 (01:44:12 to 02:03:04)

This part sets the perceptron update rule beside the gradient descent update and calls gradient descent the general form (on the instructor's handwritten slides, most likely slide 10). The instructor then walks through the notebook `module3_auto_mpg_regression.ipynb`: a single neuron trained by batch gradient descent on the Auto MPG data set. The steps are loading the data, the train and test split, scaling, the model, the mean squared error loss, the training loop with `tf.GradientTape`, the loss printed every 20 epochs, the test error and the two plots. Two students ask what an epoch is, how learning rates are chosen and whether `tape.gradient` is built in. The part ends by going back to the week 2 perceptron notebook (AND, OR and XOR) to show again that the perceptron rule is not gradient descent.

### The perceptron update rule against the gradient descent update (slide 10, likely)

[01:44:12] Carrying on from the end of part 5, the instructor has just written the perceptron update rule and now writes the gradient descent update below it as the most general case. The captions here are mostly lost [unclear: the instructor appears to write the loss as L = 1/2 (y - y hat)^2 and then the update for a weight w_i, w_i new = w_i old - eta dL/dw_i, which for this loss works out to w_i new = w_i old + eta (y - y hat) x_i].

[01:44:49] The bias term has no x_i beside it. The reason is that x_0 is always 1, so multiplying by it changes nothing and the term stays as it is. The instructor says this is the most general form: gradient descent is the general rule, and the perceptron update is a specific case of it [unclear: "where we have only one", possibly meaning the case with a single input or a single sample]. One line is the perceptron update and the other is the gradient descent update, and in both the weights are what is being updated. The instructor then moves to the code, to show how these equations work in practice.

### The notebook: single-neuron linear regression with batch gradient descent

[01:45:52] The notebook demonstrates single-neuron linear regression with batch gradient descent, which links to the hand calculation just done. It downloads the data set automatically from the UCI repository, from a URL in the notebook. The columns are MPG, cylinders, displacement, horsepower, weight, acceleration, model year and origin. The instructor counts seven features plus one label and says that for this problem MPG will be used to predict horsepower, so horsepower is the target label [unclear: the notebook does the reverse. Its code takes horsepower as the single input x and MPG as the target y, and its plot puts horsepower on the x axis and MPG on the y axis. The instructor swaps the two all through this part (see 01:47:56). The notebook's version is used below where the code is quoted].

[01:46:56] The data set has many features, but here only one feature is used as input, to predict the other. The instructor runs the import cell.

The cell that starts `import numpy as np`:

```python
import numpy as np
import pandas as pd
import tensorflow as tf
import matplotlib.pyplot as plt
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
```

The next cell downloads the data set from the URL. The cell that starts `# Auto MPG dataset is downloaded automatically from the UCI repository.`:

```python
URL = "https://archive.ics.uci.edu/ml/machine-learning-databases/auto-mpg/auto-mpg.data"
column_names = ["mpg", "cylinders", "displacement", "horsepower", "weight",
                "acceleration", "model_year", "origin"]
df = pd.read_csv(URL, names=column_names, na_values="?", comment="\t",
                 sep=" ", skipinitialspace=True)
df = df.dropna().reset_index(drop=True)
df.head()
```

[01:47:56] The instructor shows the first few records: MPG values 18, 15, 18, 16, and horsepower values 130, 165. All the other features are dropped and only the one pair is kept. The instructor says X, the feature vector, is horsepower and Y, the target variable, is MPG [heard: "Npcl"], which matches the notebook, even though it is the opposite of what was said a minute earlier. The test set is 20% of the data. With 1,000 records, for example, 800 would be used for training and 200 for testing, to see how well the model performs.

The cell that starts `# Use horsepower as the single input feature and MPG as the target.`:

```python
X = df[["horsepower"]].values.astype("float32")
y = df[["mpg"]].values.astype("float32")
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

x_scaler = StandardScaler()
y_scaler = StandardScaler()
X_train_s = x_scaler.fit_transform(X_train)
X_test_s = x_scaler.transform(X_test)
y_train_s = y_scaler.fit_transform(y_train)
y_test_s = y_scaler.transform(y_test)

X_train_tf = tf.constant(X_train_s, dtype=tf.float32)
y_train_tf = tf.constant(y_train_s, dtype=tf.float32)
print("Training samples:", X_train_tf.shape[0])
print("Test samples:", X_test.shape[0])
```

[01:48:56] The data is scaled with the standard scaler [heard: "standard scalar"]. The instructor says the reason scaling is needed will come later. The output shows 313 training samples and 79 test samples, so the data set has 313 + 79 = 392 records in all, split 80% for training and 20% for testing. Because there is a single neuron, the model is y hat = w x + b, with one input feature x used to predict y hat. (The instructor again names MPG as x and horsepower as y hat here; in the notebook x is horsepower and y hat is the predicted MPG.)

The cell that starts `# Single neuron: y_hat = w * x + b`:

```python
w = tf.Variable(tf.random.normal([1, 1], stddev=0.01), dtype=tf.float32, name="weight")
b = tf.Variable(tf.zeros([1], dtype=tf.float32), name="bias")

def forward(X):
    return X @ w + b

def mse_loss(y_true, y_pred):
    return tf.reduce_mean(tf.square(y_true - y_pred))
```

### The loss, the learning rate and the training loop

[01:50:00] The loss is the mean squared error. `tf.square(y_true - y_pred)` is (y_i - y hat_i) squared, and taking the mean gives the MSE. There are 313 training instances. For each of the 313 samples you find y_i - y hat_i, square each error, add them all up and divide by 313:

MSE = (1/313) * sum_{i=1}^{313} (y_i - y hat_i)^2

The learning rate is 0.05 and the number of epochs is 200: the number of times the gradient will be used to update the parameters.

[01:51:04] So the update is applied 200 times. The instructor points out that in the hand calculation the update was done only once; here it is done 200 times with a learning rate of 0.05, while watching that the loss goes down over time. The update uses the same formula as before:

parameter new = parameter old - eta * gradient

where eta is the learning rate and the gradient is the derivative of the loss with respect to the weight and the bias. That is why the code finds `dw` and `db`, the gradients for the weight and the bias, through `tape.gradient(loss, [w, b])`.

[01:52:08] The gradient of the loss with respect to the weight is computed and stored as `dw`. Then `db` is found as the derivative of the loss with respect to the bias.

The cell that starts `eta = 0.05`:

```python
eta = 0.05
epochs = 200
loss_history = []

for epoch in range(1, epochs + 1):
    with tf.GradientTape() as tape:
        y_pred = forward(X_train_tf)
        loss = mse_loss(y_train_tf, y_pred)

    # parameter_new = parameter_old - eta * gradient
    dw, db = tape.gradient(loss, [w, b])
    w.assign_sub(eta * dw)
    b.assign_sub(eta * db)

    loss_history.append(float(loss))
    if epoch == 1 or epoch % 20 == 0:
        print(f"Epoch {epoch:3d} | MSE: {float(loss):.6f}")
```

### What an epoch is

[Q] [01:52:26] A student asks for an example to explain epochs.

[A] [01:52:31] The instructor asks how many epochs were done in the hand calculation. [Class] The student agrees it was one. The epoch count there was 1, because the weight was updated only once. An epoch count of 200 means the loss function is worked out again with new weights and biases 200 times, so the gradient update happens 200 times. Doing 200 updates by hand is not possible, which is why the worked example showed only one: w new and b new were found once, so the epoch count was 1. In a program the process can run 200 times, updating the weights and biases each time and checking that the loss goes down.

[Q] [01:53:49] The student checks their understanding: say they try eta = 0.1 and update the weights 200 times, then try eta = 0.5. Do the epochs start again, so that they run another 200 for that learning rate?

[A] [01:54:06] The instructor says yes, that is exactly the point. You run each learning rate for 200 epochs and compare them to see which works best. The student says they have got it.

### How the learning rate is chosen

[Q] [01:54:31] Another student recalls that the instructor mentioned something like industry standards for learning rates, values shown to work better, and asks about them.

[A] [01:54:37] The instructor would not call them industry standards. Many people have done a lot of research on learning rates, which is why values like these are common. The rule of thumb the instructor gives: this data set is small and uses only one feature, and with too large a learning rate the training may not converge and may overshoot [unclear: "shoot out of the bubble card", probably overshoot the bowl-shaped loss curve]. That is why the learning rate here is small. If the data set is large and complex, a learning rate of 0.1 can be used. For example, with 100,000 records and 100 features the data matrix is 100,000 by 101 [heard: "1,00, 000 cross 1001"], a very big matrix.

[01:55:37] In that case a somewhat higher learning rate is used, because with a very small one training takes a long time to converge. So it depends on the problem.

### Is tape.gradient built in?

[Q] [01:55:58] The same student asks whether `tape.gradient` is a built-in function that works out the derivatives.

[A] [01:56:10] Yes. In practice, functions take care of the derivatives and the updates. The instructor worked one problem by hand to show what happens under the hood: finding the derivative, finding the gradient and computing one iteration (one epoch) by hand. Students should know how these functions work, because only running the program does not teach how gradient descent works or how the gradient update happens. That is why the class did the derivation first and the program second.

[01:57:11] In the update lines the new weights are simply assigned: eta times `dw` is subtracted from the weight and eta times `db` from the bias. Both gradients are multiplied by the learning rate.

### Watching the loss fall, and the test error

[01:57:46] The error is printed every 20 epochs (`epoch % 20 == 0`). With 200 epochs that gives 10 printouts, since 200 / 20 = 10 [heard: "200 modulo 20 is 10"]. (The code also prints epoch 1, so there are 11 lines in all.) At epoch 1 the MSE [heard: "MAC"] is 1.020. By epoch 20 it has fallen to about 0.399, and it settles at 0.387 [unclear: the instructor reads 0.387 as the epoch 20 value; the notebook output shows 0.399 at epoch 20 and 0.388 at epoch 40, reaching 0.387881 from epoch 60 on]. That is a large reduction.

Training output:

```text
Epoch   1 | MSE: 1.020252
Epoch  20 | MSE: 0.399420
Epoch  40 | MSE: 0.388051
Epoch  60 | MSE: 0.387883
Epoch  80 | MSE: 0.387881
...
Epoch 200 | MSE: 0.387881
```

Next comes the prediction on the test set. The test MSE is 22.15 [heard: "222.15"].

The cell that starts `X_test_tf = tf.constant(X_test_s, dtype=tf.float32)`:

```python
X_test_tf = tf.constant(X_test_s, dtype=tf.float32)
y_pred_test_s = forward(X_test_tf).numpy()
y_pred_test = y_scaler.inverse_transform(y_pred_test_s)   # back to the original MPG scale
test_mse = np.mean((y_test - y_pred_test) ** 2)
print(f"Test MSE on original MPG scale: {test_mse:.4f}")   # 22.1532
```

[01:58:52] The test data was not used in training, and on it the mean squared error is 22.15. (The training MSE of about 0.39 is on the standardised scale, while the test MSE of 22.15 is in the original MPG units, so the two numbers cannot be compared directly. The instructor did not mention this; the notebook's comments show it.)

### The plots: loss curve and fitted line

[01:58:52] The first plot shows how the loss falls over the epochs. After about 75 epochs the error has mostly converged: there is no real further reduction, only marginal changes, so training could be stopped there. Because the data set is very small, this many epochs is not needed. Looking at the graph, the error has mostly converged after 40 or 50 epochs. After that it falls only by tiny amounts that show in the numbers but not on the plot.

[01:59:57] The error is now steady. The second plot shows the data points and the model's predictions. The bold red line is the model learned after 200 iterations. The instructor reads the notebook's interpretation cell: the loss curve should fall as batch gradient descent updates w and b, and the red line shows the learned linear relationship between horsepower and MPG. The instructor puts it as what information horsepower takes from MPG, so that horsepower can be predicted from MPG alone [unclear: again reversed; in the notebook MPG is predicted from horsepower]. This is a single-neuron regression model. There are no hidden layers, as a student pointed out earlier, and there is no nonlinear activation function.

The plotting cell (starts `plt.figure(figsize=(10, 4))`) draws the training MSE against the epoch on the left and, on the right, the test points (horsepower on the x axis, MPG on the y axis) with the predicted line in red.

### The perceptron rule is not gradient descent: back to the week 2 notebook

[02:01:00] The update uses the gradient descent rule, not the perceptron update rule. The instructor compares this with the perceptron update rule from the previous class, where no gradient descent was done:

w new = w old + eta (y - y hat) x
b new = b old + eta (y - y hat)

The bias rule has no x in it. There is no derivative anywhere in the rule.

[02:01:00] The instructor opens the week 2 notebook (`module2_perceptron_xor.ipynb`, AND, OR and XOR gates) to recall the results. [02:02:01] OR converged after 5 epochs and AND after 7 (the instructor first said it the other way round, then corrected it). XOR never converged. Its targets were 0 1 1 0, but the prediction did not match [unclear: the instructor reads the prediction as 1 0 0 1; the notebook output shows 1 0 0 0, accuracy 0.25]. So the simple perceptron could not learn the XOR gate. For the OR gate the decision boundary is plotted cleanly: the perceptron finds a clear line that separates the two classes. For XOR this never happens.

[02:03:04] Even after many trials, the XOR decision boundary the perceptron comes up with still leaves some red dots on the wrong side; it cannot separate the classes. So a single perceptron is not enough to compute XOR. The instructor sums up that the perceptron update rule is different: it does not do gradient descent or take any derivative. It is only a special case. What the class learned today is the general case, gradient descent, which takes the derivative of the loss function with respect to the weights and the bias. The instructor asks for questions.

(The part ends here. Part 7 begins at 02:03:57 with a student's question about how this topic is examined.)
