## Part 6 of 6 (01:39:21 to 02:08:44)

This last part finishes the evaluation metrics for multi-class classification: recall for class 1 on the 3-class confusion matrix, the F1 score per class, macro and weighted averaging (with a question on what happens when the model gives every class the same probability), and top-K accuracy (M pages 85 to 88). The instructor then runs through the module summary and comparison tables (M pages 89 to 97) and closes with the module notebook: a single sigmoid neuron on the Breast Cancer Wisconsin dataset and a softmax classifier on the Iris dataset. The class ends with a pointer to the next lectures. The goodbyes at the end are left out.

### Recall and F1 for class 1 (M pages 85 and 86)

[01:39:21] The class is still working the per-class metrics on the 3-class confusion matrix from M page 85 (rows are the actual class, columns the predicted class):

```text
                 Predicted 1   Predicted 2   Predicted 3
Actual class 1        45             3             2
Actual class 2         5            38             7
Actual class 3         2             4            44
```

The instructor checks a count of 7 with the class [heard: "This is saving, right?"] and writes the result as 45 divided by 52. (Note for the reader: at the end of part 5 the precision for class 1 was worked as 45/50 = 0.9, and here 45/52 appears for recall. With rows as the actual class, as on M page 85, the false positives for class 1 are the rest of column 1, 5 + 2 = 7, so precision for class 1 = 45 / (45 + 7) = 45/52, about 0.865; the false negatives for class 1 are the rest of row 1, 3 + 2 = 5, so recall for class 1 = 45 / (45 + 5) = 45/50 = 0.9. The two seem to have been swapped in the live working.)

[01:39:28] With the precision and recall for class 1 known, the F1 score for class k is the harmonic mean of the precision and recall for class k (M page 86):

$$F1_k = 2 \cdot \frac{\text{Precision}_k \times \text{Recall}_k}{\text{Precision}_k + \text{Recall}_k}$$

### Averaging strategies: macro average (M page 87)

[01:39:28] To get one number for the whole model, the per-class metrics are combined. The first strategy is the macro average, a simple average across classes. For macro precision, the precision is computed for each class (class 1 as above, then class 2 and class 3) and the simple average is taken:

$$\text{Precision}_{\text{macro}} = \frac{1}{K}\sum_{k=1}^{K} \text{Precision}_k$$

This shows how the model performs over all the classes. [01:40:29] The instructor first says "weighted average" and corrects it: macro precision is the simple average of the precision values, not a weighted one.

[Q] [01:40:42] A student asks: what if the model predicts all the classes as equal, for example 0.33 each, summing to one, so class 1, class 2 and class 3 get the same probability?

[A] [01:40:56] The instructor says the macro precision then comes out the same. The student asks whether the prediction would then be taken as right. [01:41:10] The instructor says nothing can be assumed: the calculation is purely mathematical and depends on what the model has output. If the precision and recall values look dubious, the mathematics cannot be changed, because the precision and recall come from the model itself. The fix is to go back to the model: check and modify its parameters, look into the training, try other methods.

### Weighted average and class imbalance (M page 87)

[01:42:09] The second strategy is the weighted average, where each class gets a weight according to its frequency. The macro average is useful when there is no class imbalance, as in the class example, where each of the three classes had 50 instances, so all classes are treated equally. In real life the classes often do not appear equally often in the training examples. For example, a model is shown images of cats, dogs and tigers, and there are 10 images of cats, 40 of dogs and 30 of tigers. [01:43:09] The macro average is then not a good method, because the class frequencies differ. Instead, the precision of a more frequent class is given more weight: say a weight of 0.6 for the class with the highest frequency, 0.3 for the class with moderate frequency and 0.1 for the class with the least frequency. Each class's precision is multiplied by its weight and the results added. When the average carries a weight factor that depends on class frequency, it becomes the weighted precision:

$$\text{Precision}_{\text{weighted}} = \sum_{k=1}^{K} w_k \cdot \text{Precision}_k, \qquad w_k = \frac{N_k}{N}$$

[01:44:14] Usually the weight is w_k = N_k / N, the number of examples of class k over the total. The instructor's numbers here: 40 tiger images, 20 cat images and 10 dog images, so N = 40 + 20 + 10 = 70. The weight for cat is 10/70, for tiger 40/70 and for dog 30/70. (The counts change during the example: first 10 cats, 40 dogs and 30 tigers, then 40 tigers, 20 cats and 10 dogs, and the weights given do not add to 1. The method is the point: w_k is the count of class k divided by the total count.) The weighted average accounts for class imbalance, where the classes appear in the training examples with different frequencies.

### Top-K accuracy (M page 88, with the inference example on M page 82)

[01:45:18] The last metric is top-K accuracy: a prediction counts as correct if the true class is among the model's top K predictions.

$$\text{Top-K Accuracy} = \frac{1}{N}\sum_{i=1}^{N} \left[\, y^{(i)} \in \text{Top-K}(\hat{y}^{(i)}) \,\right]$$

To make it concrete the instructor goes back to the inference example (M page 82), where the softmax output was class 1: 0.187, class 2: 0.687, class 3: 0.126. Class 2, with 68.7% confidence, has the highest probability, so it is the top-1 prediction. The top-2 predictions are class 2 with 68.7% and class 1 with 18.7%. [01:46:23] The top-3 predictions add class 3 with 12.6%. Listing the top predictions shows how confident the model is.

[01:46:23] Sometimes the logits are very close, so the probabilities for y1, y2 and y3 come out nearly equal [unclear: numbers written on screen, around 0.32 to 0.34 each], with y2 slightly the highest. [01:47:23] Top-1 accuracy takes y2 as the target class. But the model is almost equally confident about the other two classes: it is confused, since the probabilities are so close. Taking y2 blindly as the target class can miss that nuance. These are the cases where top-2 or top-3 predictions are used, [01:48:26] to see what the other possible target classes are in this distribution.

### Summary of multi-class classification (M page 89) and implementation tips (M pages 91 and 92)

[01:48:26] The summary of multi-class classification (M page 89): the process is the same as for binary classification, with one change: one-hot encoding turns the classes into matrix form. Softmax is applied, the cross-entropy loss is computed across all K classes, then the gradient, [01:49:27] and the steps repeat until the loss is at its minimum. The implementation tips and debugging pages (M pages 91 and 92) are left for the class to check themselves.

### Comparing identity, sigmoid and softmax (M page 94) and the loss functions (M page 95)

[01:49:27] Comparing the three activations (M page 94):

- The identity function, f(z) = z, means no activation: the model is purely linear, so it is used in regression (linear regression). Regression values can be any real value from minus infinity to plus infinity.
- Logistic regression (binary classification) uses the sigmoid, which maps values from minus infinity to plus infinity into probabilities between 0 and 1.
- [01:50:28] Multi-class classification uses softmax [heard: "software"].

The loss functions page (M page 95) lists for each case what the loss penalises, what the prediction is, what the target output is and what type of output it gives. The instructor says everything is collected there.

### Gradient descent variants (M page 96)

[01:51:34] Batch gradient descent uses all N examples per update; stochastic gradient descent uses one training example; mini-batch uses a part of the data of size B, the batch size.

### Comparison of linear models (M page 97)

[01:51:34] This page shows how regression, binary classification and multi-class classification differ, and the instructor leaves it for self-study since all the concepts have been covered:

- Loss: regression uses mean squared error, logistic regression uses binary cross-entropy, multi-class uses categorical cross-entropy [heard: "categorical loss entropy"].
- Evaluation: regression [heard: "integration"] uses MSE, RMSE and R squared [heard: "MAC, RNAC, and R-squared"]; [01:52:35] binary uses accuracy, precision and recall; multi-class uses the confusion matrix and top-K, and also macro precision and weighted precision.
- Learning: regression can use batch gradient descent or SGD; binary uses SGD or mini-batch; multi-class mostly uses mini-batch SGD, which is why the multi-class worked example was based on mini-batch SGD. In an earlier class the binary classification problem was done with SGD and the regression problem with batch gradient descent; that problem is uploaded on the Teams platform.
- [01:53:43] The last row gives examples of when each technique is used; the instructor does not go into it.

This completes Module 4.

### Notebook demo: binary classification on Breast Cancer Wisconsin

[01:54:41] The instructor opens the notebook `module4_classification_breast_cancer_iris.ipynb`, which has two problems: binary classification and multi-class classification. The binary problem uses the Breast Cancer Wisconsin dataset: whether a person has breast cancer or not, a purely binary task. All cells are run first, then explained.

[01:55:42] Cell starting `# Breast Cancer Wisconsin dataset is loaded automatically through scikit-learn.`:

```python
data = load_breast_cancer()
X, y = data.data.astype("float32"), data.target.astype("float32")

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

scaler = StandardScaler()
X_train = scaler.fit_transform(X_train).astype("float32")
X_test = scaler.transform(X_test).astype("float32")

X_train_tf = tf.constant(X_train)
y_train_tf = tf.constant(y_train.reshape(-1, 1))
X_test_tf = tf.constant(X_test)
y_test_tf = tf.constant(y_test.reshape(-1, 1))
```

X is the feature matrix (the feature vectors) and y the labels. The train test split uses test_size = 0.2 because, as said repeatedly, the whole dataset cannot be used for training if the class wants to check how the model generalises: 20% is kept aside for testing and 80% is used for training. [01:56:46] The split gives four matrices: X_train, the feature vectors for 80% of the data; X_test, the feature vectors for the other 20%; y_train, the label vector for the training instances; and y_test, the label vector for the test instances.

The data is scaled with the standard scaler [heard: "standard scalar"], because scaling helps the model converge: there should be no erratic values in the feature vectors. [01:57:48] X_train goes through fit_transform and X_test only through transform, because X_test does not take part in training, while X_train does. Either way, the feature vectors in both the training set and the test set are scaled.

The labels are reshaped with reshape(-1, 1). The instructor's reason is that the bias is not of interest here and this is for only one neuron [unclear: reasoning partly lost]. (In the code, reshape(-1, 1) turns the label vector into a single column, to match the shape of the neuron's output.)

[01:58:51] The cell prints the counts: 30 input features (the instructor says the dataset has 30 features, x1 to x30 [heard: "50 features"]), 455 training samples (80% of the data) and 114 test samples, so the dataset has 455 + 114 = 569 instances in total.

```text
Input features: 30
Training samples: 455
Test samples: 114
```

[01:58:51] Cell starting `# Single sigmoid neuron.`:

```python
w = tf.Variable(tf.random.normal([X_train.shape[1], 1], stddev=0.01), dtype=tf.float32)
b = tf.Variable(tf.zeros([1], dtype=tf.float32))

def sigmoid(z):
    return tf.sigmoid(z)

def binary_cross_entropy(y_true, y_prob, eps=1e-7):
    y_prob = tf.clip_by_value(y_prob, eps, 1.0 - eps)
    return -tf.reduce_mean(
        y_true * tf.math.log(y_prob)
        + (1.0 - y_true) * tf.math.log(1.0 - y_prob)
    )
```

The sigmoid activation is used because this is binary classification, and the activation in logistic regression is the sigmoid. [01:59:53] w is the weight vector and b the bias. The instructor says the bias is all ones, every value of the bias vector set to one. (The code sets b with tf.zeros, so the bias actually starts at zero.) The weights are drawn at random according to their shape with a standard deviation of 0.01 (the instructor calls this a standard scaling; it is a small random normal initialisation, as on M page 91). The sigmoid is applied to z, which is w transpose x plus b, written Xw + b. The loss is the binary cross-entropy, the same formula as before: y_true times log of y hat, plus (1 - y_true) times log of (1 - y hat), [02:00:54] with a minus sign in front, and the mean taken (sum, then divide by the number of instances) to give the average BCE loss.

[02:00:54] Cell starting `eta = 0.05`:

```python
eta = 0.05
epochs = 300
loss_history = []

for epoch in range(1, epochs + 1):
    with tf.GradientTape() as tape:
        logits = X_train_tf @ w + b
        y_prob = sigmoid(logits)
        loss = binary_cross_entropy(y_train_tf, y_prob)

    dw, db = tape.gradient(loss, [w, b])

    # Gradient descent update
    w.assign_sub(eta * dw)
    b.assign_sub(eta * db)

    loss_history.append(float(loss))

    if epoch == 1 or epoch % 50 == 0:
        print(f"Epoch {epoch:3d} | Binary cross-entropy: {float(loss):.6f}")
```

The learning rate eta is 0.05 and there are 300 epochs, so the weights are updated 300 times. In each epoch the logits are computed as Xw + b from X_train, the probabilities as the sigmoid of the logits, and the loss by calling the binary cross-entropy function on the actual y_train and the predicted values. [02:01:57] Then the gradients dw and db are found: the partial derivative of the loss with respect to the weights and with respect to the bias. The update subtracts eta times dw from the old weights (and eta times db from the bias). The loss is printed every 50 epochs and falls steadily, from about 0.7 at epoch 1 to about 0.08 at epoch 300.

```text
Epoch   1 | Binary cross-entropy: 0.702820
Epoch  50 | Binary cross-entropy: 0.167524
...
Epoch 300 | Binary cross-entropy: 0.087279
```

[02:02:58] Cell starting `test_probs = sigmoid(X_test_tf @ w + b)`:

```python
test_probs = sigmoid(X_test_tf @ w + b).numpy().ravel()
test_preds = (test_probs >= 0.5).astype(int)

accuracy = np.mean(test_preds == y_test)
print(f"Breast Cancer test accuracy: {accuracy:.4f}")
```

The test probabilities come from the sigmoid on the test set. A probability of 0.5 or more is taken as class 1, otherwise class 0. The test accuracy is 97.37% (0.9737). The next cell (`plt.figure(figsize=(6, 4))`) plots the loss over the epochs: high at first, much lower after 300 epochs.

### Notebook demo: multi-class classification on Iris

[02:02:58] The multi-class problem uses the Iris dataset, a three-class problem with three types of flower: setosa, versicolor [heard: "varsicular"] and virginica. The process is the same, except that the activation is now softmax [heard: "Sock Max"], so the instructor does not go through the detailed calculation again.

[02:04:29] Cell starting `# Iris dataset is loaded automatically through scikit-learn.`: the same 80% train, 20% test split and the same scaling, with num_classes = 3. Of the 150 instances, 120 are training samples and 30 test samples.

```text
Classes: ['setosa' 'versicolor' 'virginica']
Training samples: 120
Test samples: 30
```

Cell starting `# Three output neurons, one for each Iris class.`:

```python
W = tf.Variable(
    tf.random.normal([X_train.shape[1], num_classes], stddev=0.01),
    dtype=tf.float32
)
B = tf.Variable(tf.zeros([num_classes], dtype=tf.float32))

def softmax(z):
    z = z - tf.reduce_max(z, axis=1, keepdims=True)
    return tf.exp(z) / tf.reduce_sum(tf.exp(z), axis=1, keepdims=True)

def cross_entropy(y_true, y_prob, eps=1e-7):
    y_prob = tf.clip_by_value(y_prob, eps, 1.0)
    one_hot = tf.one_hot(y_true, depth=num_classes)
    return -tf.reduce_mean(
        tf.reduce_sum(one_hot * tf.math.log(y_prob), axis=1)
    )
```

The softmax function returns e to the z divided by the sum of e to the z over all K classes. [02:05:46] The categorical cross-entropy function multiplies the one-hot encoded true labels by the log of the predicted probabilities: the true classes have to be one-hot encoded, which is what tf.one_hot does, and that one-hot vector times the log of the predicted probabilities, summed and averaged with a minus sign, is what the function returns.

Cell starting `eta = 0.1`: this time the learning rate is 0.1, with 300 epochs, and the training loop is the same as before. [02:06:52] The loss falls from about 1.09 (the printed value is 1.103) to 0.21 over 300 epochs, and the test accuracy is 90% (0.9000). The last cell plots how the loss fell over the 300 iterations.

```text
Epoch   1 | Cross-entropy: 1.103062
...
Epoch 300 | Cross-entropy: 0.212444
Iris test accuracy: 0.9000
```

(Note for the reader: both training loops compute the gradient on all of X_train in every epoch, so the demo uses batch gradient descent, although the slides recommend mini-batch SGD for multi-class.)

[02:06:52] This is the demo of how scikit-learn and this Python (TensorFlow) code use the sigmoid for binary classification and softmax for multi-class classification. The instructor asks for questions; there are none.

### What comes next

[02:07:57] The next class starts the multi-layer perceptron in detail: how the gradient is updated through the hidden layer. So far the class has dealt with one neuron and no hidden layer; from the next class it deals with hidden neurons. Over the next three lectures the course will finish the multi-layer perceptron and convolutional neural networks.

### Course notes

- [02:07:57] The class ends a little early because the instructor has another class at 1:30.

The part ends at the close of the lecture.
