# module4_classification_breast_cancer_iris.ipynb

Typed out from `module4_classification_breast_cancer_iris.ipynb` (15 cells: 4 markdown, 11
code), the demo notebook that weeks 4 and 5 share. It was read as JSON, not run; the
outputs below are the ones saved in the file.

What the notebook does: it builds two linear neural networks (an input layer and an output
layer, no hidden layer) in TensorFlow, with the weights written out by hand as
`tf.Variable`s and the gradients taken by `tf.GradientTape`.

- Part A: one sigmoid neuron with binary cross-entropy, on the Breast Cancer Wisconsin
  dataset (30 features, 569 samples). After 300 epochs the loss falls from 0.703 to 0.087
  and test accuracy is 0.9737.
- Part B: three softmax output neurons with categorical cross-entropy, on the Iris dataset
  (4 features, 150 samples, 3 classes). After 300 epochs the loss falls from 1.103 to 0.212
  and test accuracy is 0.9000.

Both parts train with full-batch gradient descent: every epoch uses all the training rows
at once. The deck's SGD (one example per update, binary case) and mini-batch SGD (multi-class
case) are not used here. The notebook writes the bias as a separate `b` or `B` instead of a
column of ones in $X$.

## Cell 1 (markdown)

### Module 4 Demo: Linear Neural Networks for Classification

This notebook contains the two Module 4 demonstrations:

1. **Binary classification** using one sigmoid neuron and binary cross-entropy loss on the
   Breast Cancer Wisconsin dataset.
2. **Multi-class classification** using softmax output neurons and categorical
   cross-entropy loss on the Iris dataset.

Both models are linear neural networks: they have an input layer and an output layer, but
no hidden layers.

## Cell 2 (code)

```python
import numpy as np
import tensorflow as tf
import matplotlib.pyplot as plt
from sklearn.datasets import load_breast_cancer, load_iris
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
```

No output.

## Cell 3 (markdown)

### Part A: Binary classification with a sigmoid neuron

Dataset: **Breast Cancer Wisconsin**

The model is:

$$z = Xw + b$$

$$\hat y = \sigma(z) = \frac{1}{1 + e^{-z}}$$

The binary cross-entropy loss is:

$$L = -\frac{1}{n}\sum_{i=1}^{n}\left[y_i\log(\hat y_i) + (1 - y_i)\log(1 - \hat y_i)\right]$$

## Cell 4 (code)

```python
# Breast Cancer Wisconsin dataset is loaded automatically through scikit-learn.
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

print("Input features:", X_train.shape[1])
print("Training samples:", X_train.shape[0])
print("Test samples:", X_test.shape[0])
```

Output: 30 input features, 455 training samples, 114 test samples (an 80/20 split of 569,
stratified so both parts keep the same class mix). The scaler is fitted on the training
rows only and then applied to the test rows.

## Cell 5 (code)

```python
# Single sigmoid neuron.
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

No output. The weights $w$ (30 by 1) start as small random values (standard deviation
0.01), the bias at 0. The loss clips probabilities into $[10^{-7}, 1 - 10^{-7}]$ so that
$\log(0)$ never happens.

## Cell 6 (code)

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

Output (learning rate 0.05, 300 epochs, all 455 training rows per update):

| Epoch | Binary cross-entropy |
|---|---|
| 1 | 0.702820 |
| 50 | 0.167524 |
| 100 | 0.126645 |
| 150 | 0.109198 |
| 200 | 0.099050 |
| 250 | 0.092240 |
| 300 | 0.087279 |

The epoch 1 loss is close to $\ln 2 \approx 0.693$, the loss when every prediction is 0.5,
as expected with weights near 0.

## Cell 7 (code)

```python
test_probs = sigmoid(X_test_tf @ w + b).numpy().ravel()
test_preds = (test_probs >= 0.5).astype(int)

accuracy = np.mean(test_preds == y_test)
print(f"Breast Cancer test accuracy: {accuracy:.4f}")
```

Output: Breast Cancer test accuracy: 0.9737 (111 of 114 test rows right). Prediction uses
the 0.5 threshold from the deck.

## Cell 8 (code)

```python
plt.figure(figsize=(6, 4))
plt.plot(loss_history)
plt.xlabel("Epoch")
plt.ylabel("Binary cross-entropy loss")
plt.title("Single Sigmoid Neuron: Breast Cancer Classification")
plt.tight_layout()
plt.savefig("module4_breast_cancer_loss.png", dpi=150)
plt.show()
```

Output: a line chart "Single Sigmoid Neuron: Breast Cancer Classification", binary
cross-entropy loss against epoch (0 to 300). It drops steeply from 0.70 to about 0.2 in the
first 30 or so epochs, then flattens slowly to about 0.09. The cell also saves the chart as
`module4_breast_cancer_loss.png` (not part of the shared files).

## Cell 9 (markdown)

### Part B: Multi-class classification with softmax

Dataset: **Iris**

There are three output neurons, one for each class:

- Setosa
- Versicolor
- Virginica

The model computes:

$$z = XW + B$$

$$\hat y = \operatorname{softmax}(z)$$

The categorical cross-entropy loss is:

$$L = -\frac{1}{n}\sum_{i=1}^{n}\sum_{c=1}^{C} y_{i,c}\log(\hat y_{i,c})$$

## Cell 10 (code)

```python
# Iris dataset is loaded automatically through scikit-learn.
iris = load_iris()
X, y = iris.data.astype("float32"), iris.target

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

scaler = StandardScaler()
X_train = scaler.fit_transform(X_train).astype("float32")
X_test = scaler.transform(X_test).astype("float32")

X_train_tf = tf.constant(X_train)
X_test_tf = tf.constant(X_test)
y_train_tf = tf.constant(y_train)
y_test_tf = tf.constant(y_test)

num_classes = 3
print("Classes:", iris.target_names)
print("Training samples:", X_train.shape[0])
print("Test samples:", X_test.shape[0])
```

Output: classes `['setosa' 'versicolor' 'virginica']`, 120 training samples, 30 test samples
(80/20 of 150, stratified, so 10 test rows per class). Labels stay as integers 0, 1, 2 here;
they are one-hot encoded inside the loss.

## Cell 11 (code)

```python
# Three output neurons, one for each Iris class.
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

No output. $W$ is 4 by 3 (one column per class), $B$ has three biases. The softmax subtracts
each row's largest logit first: the stable softmax from the deck's implementation tips
(page 91). The loss one-hot encodes the labels and clips probabilities at $10^{-7}$.

## Cell 12 (code)

```python
eta = 0.1
epochs = 300
iris_loss_history = []

for epoch in range(1, epochs + 1):
    with tf.GradientTape() as tape:
        logits = X_train_tf @ W + B
        probs = softmax(logits)
        loss = cross_entropy(y_train_tf, probs)

    dW, dB = tape.gradient(loss, [W, B])

    # Gradient descent update
    W.assign_sub(eta * dW)
    B.assign_sub(eta * dB)

    iris_loss_history.append(float(loss))

    if epoch == 1 or epoch % 50 == 0:
        print(f"Epoch {epoch:3d} | Cross-entropy: {float(loss):.6f}")
```

Output (learning rate 0.1, 300 epochs, all 120 training rows per update):

| Epoch | Cross-entropy |
|---|---|
| 1 | 1.103062 |
| 50 | 0.395772 |
| 100 | 0.321633 |
| 150 | 0.281186 |
| 200 | 0.252469 |
| 250 | 0.230275 |
| 300 | 0.212444 |

The epoch 1 loss is close to $\ln 3 \approx 1.099$, the loss when all three classes get
probability 1/3.

## Cell 13 (code)

```python
test_probs = softmax(X_test_tf @ W + B).numpy()
test_preds = np.argmax(test_probs, axis=1)

iris_accuracy = np.mean(test_preds == y_test)
print(f"Iris test accuracy: {iris_accuracy:.4f}")
```

Output: Iris test accuracy: 0.9000 (27 of 30 test rows right). Prediction is the class with
the highest probability (argmax), as in the deck.

## Cell 14 (code)

```python
plt.figure(figsize=(6, 4))
plt.plot(iris_loss_history)
plt.xlabel("Epoch")
plt.ylabel("Categorical cross-entropy loss")
plt.title("Softmax Linear Classifier: Iris Classification")
plt.tight_layout()
plt.savefig("module4_iris_loss.png", dpi=150)
plt.show()
```

Output: a line chart "Softmax Linear Classifier: Iris Classification", categorical
cross-entropy loss against epoch (0 to 300). It drops steeply from 1.10 to about 0.45 in
the first 40 or so epochs, then keeps falling slowly to about 0.21, still going down at
epoch 300. The cell also saves the chart as `module4_iris_loss.png` (not part of the shared
files).

## Cell 15 (markdown)

### Interpretation

- The Breast Cancer model uses **one sigmoid neuron** because the task is binary
  classification.
- The Iris model uses **three softmax neurons** because the task has three classes.
- Both models use gradient-based updates, but neither uses a hidden layer.
- Therefore, both are **linear neural networks**, not deep feedforward networks.
- In Module 5, hidden layers and nonlinear activations will be added to solve nonlinear
  problems such as XOR.
