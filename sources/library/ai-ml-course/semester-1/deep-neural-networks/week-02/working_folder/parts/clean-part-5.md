## Part 5 of 6 (01:24:47 to 01:46:50)

This part explains why hidden layers let a neural network handle data that a straight line cannot split. The instructor describes the hidden layer as projecting each input point into a higher dimensional space, in the hope that the points become linearly separable there. A long exchange with one student follows on whether a neural network "converts non-linear to linear", and the instructor sets this against non-linear and non-parametric models such as decision trees. A second student asks whether neural networks only classify; the instructor explains classification and regression, with house prices as the example, and shows that the perceptron's threshold on z turned a regression output into a classification. The part ends with why neural networks are used at all: data with a very large number of features, such as images. No deck slide can be identified for this stretch: the deck's slides are pictures with no text, and the instructor appears to be talking over the board rather than a slide.

### Linearity, non-linearity and projecting to a higher dimension

[01:24:47] The instructor takes a feature vector with two features, X1 and X2, and a target Y that takes the values 0 and 1. The values of X1 and X2 are such that no linear decision boundary can be drawn to separate the two values of Y. The first idea that comes to mind is to project X1 and X2 into some other space, and hope that in that space the data becomes linearly separable.

[01:25:50] The instructor stresses the word "hope": there is no guarantee that the projected data will be linearly separable. The inputs are not changed. The same data point is represented in another, possibly much higher, dimension. For example, take the point (2, 3) [heard: a.23] in the X1, X2 plane. Projecting it into an N dimensional space means that space has N features, which are engineered from the original ones. So the same point, (2, 3) in 2D, might become a point with coordinates such as 490 [unclear: the captions give "49000" and then "490"], minus 1, and so on up to some value XN such as 100.

[01:26:53] The point itself stays the same; it is only represented in a higher dimensional space. The purpose is that a point set that is not linearly separable in the 2D plane may become linearly separable once projected higher. The instructor says this is exactly what the hidden layer does: it takes the input, projects it into another, higher dimensional space, and tries to create a decision boundary there that separates the classes linearly.

[01:27:54] Without a hidden layer the model is the plane W1 X1 + W2 X2 + B, which is linear. The hidden layer applies a suitable transformation function, the activation function, and so projects the point (X1, X2) into some N dimensional space, hoping the data becomes separable. One hidden layer does this once; a second hidden layer may separate the points further. The more hidden layers, the more non-linearity they introduce and the better they can separate the points. Separating the points means telling them apart, and telling them apart means understanding the patterns in the data.

[01:28:55] So hidden layers address non-linearity by projecting points into a higher dimension, in the hope that points which were not linearly separable in two dimensions become so. Sometimes, because the data is complex, even three or four dimensions are not enough, and the points have to be projected higher still. As a result, the decision boundary, which was a straight line, can bend into curved shapes (the instructor draws several on the board). Much more complex decision boundaries become possible.

[01:29:59] These let the model separate many data points. Real-life data is mostly non-linear, so non-linearity has to be introduced: through activation functions and by projecting the data points into higher dimensional spaces, hoping that at some point they are linearly separable. The instructor then sums up what a neural network is: a linear model with some modifications. Linear models are stacked one after another, non-linearity is introduced into them through activation functions, and the input points are projected to other points in space.

[01:30:59] By doing so, the hope is that data which is not linearly separable in lower dimensions becomes linearly separable in some N dimensional space. That is the objective.

### Does a neural network turn non-linear data into linear?

[Q] [01:31:24] A student checks their understanding: non-linearity cannot be used directly, so it has to be converted to linearity, and the methods are different mathematical ways of doing that.
[A] [01:31:42] The instructor asks whether the student means non-linearity to linearity or the other way round.

[Q] [01:31:47] The student explains: real cases are all non-linear, and since machine learning or AI only recognises a linear way to separate things, the non-linear data has to be converted to linear before the process continues. Is that what the instructor is saying?
[A] [01:32:09] The instructor agrees, but adds that these are often still called non-linear models, because their architecture is not a straight line.

[Q] [01:32:26] The student says that within the model, it is still doing the conversion, projecting the non-linear to linear.
[A] [01:32:32] The instructor does not fully agree at this point, because sometimes one starts with a non-linear model in the first place.

[Q] [01:32:45] The student asks whether it depends on the case.
[A] [01:32:47] Yes. In this case the student's view holds: a neural network is itself a linear model into which non-linearity is introduced. But it is quite possible to start with a non-linear model to fit the data. So it is not true that every model is linear and is made non-linear so the data becomes linearly separable. In many cases one starts with a non-linear model.

[Q] [01:33:29] The student takes an overall view: what is being done is to establish a mathematical equation that applies whether the data is linear or non-linear. Is that the intention?
[A] [01:33:43] Mathematically, yes. The mathematical objective is to minimise the objective function, which is the error function. Doing this, one always ends up with a mathematical equation, so all models are essentially mathematical equations.

[01:34:08] The instructor adds that there are non-linear models and linear models, and parametric and non-parametric models. In parametric models the parameters are adjusted. In other models the parameters cannot be adjusted directly; they are chosen by the system itself. These are non-parametric models. So not every model follows the route of starting linear, introducing non-linearity and making the data linearly separable, and not every model has its parameters adjusted. Decision trees are an example of a non-parametric model: there one does not control the parameters, only the hyperparameters. Hyperparameters come up in the Machine Learning course, and the instructor will also teach them in this course.

[01:35:08] Still, for neural networks at this stage, the student's interpretation is fine: the neural model is essentially linear, it is transformed using a transformation or activation function, and the input points are projected into a different space where they become linearly separable.

[01:36:09] The hope is that data not linearly separable in the lower dimension becomes so in the higher dimension. For understanding how a neural network works, this concept is enough. For machine learning in general the answer is no, because one can start with non-linear modelling.

### Classification and regression

[Q] [01:36:40] A student asks whether a neural network always does classification: when the data is separated, the model does not predict an exact value, it only draws a boundary and decides whether a point is in class A or class B.
[A] [01:37:04] The instructor says no. Class A and class B come from classification, but a neural network can also do regression; a future lecture covers how. The student has this impression because the examples used so far to show how a neural network works (the AND, OR and XOR gates) were about drawing a decision boundary between data points. The instructor then gives an overview of classification and regression.

[01:37:04] The same kind of model can predict house prices from features such as location and number of bedrooms. House prices for an area are continuous values: a price might be 520 rupees per square foot, or as high as 3,500 or 5,000 rupees per square foot. Discrete values, by contrast, take one of a fixed set of values: 0 and 1; or minus 1, 0 and 1; or 0, 1, 2 and 3.

[01:39:13] Because the number of possible values is fixed, these are discrete. Classification is the task of mapping each output to one of a distinct set of classes. The set {0, 1} is a two class problem, {minus 1, 0, 1} a three class problem, and {0, 1, 2, 3} a four class problem. A continuous target, by contrast, can be any real value, for example 3,200.50 [unclear: given as "3200.50 Pais"; perhaps rupees and paise] or 720 rupees.

[01:40:20] For continuous values, regression is used. The instructor's point is that the base is regression: classification is regression whose output is capped into a distinct set of values. In the earlier worked example, the values of z that came out were continuous [unclear: the instructor reads them as "1.50, minus 0.5, minus 1.5"; the AND gate example in part 3, with W1 = 1, W2 = 1, B = minus 1.5, gave z = minus 1.5, minus 0.5, minus 0.5 and 0.5]. That regression output became a classification through one condition: when z < 0, output 0; when z >= 0, output 1.

[01:41:22] So the continuous values were mapped to 0 and 1. In the same way, a regression problem that takes a whole range of continuous real values can be capped into classes. The instructor asks the class to imagine a condition on price.

[01:42:03] (A student suggests labelling high prices "premium" or similar.) The instructor sets the condition: if price < 3,000, output 0; if price >= 3,000, output 1. All prices below 3,000 map to 0 and all prices at or above 3,000 map to 1, so the same problem turns from a regression problem into a classification problem. Had the perceptron example simply output the z values themselves, it would have been a regression problem. The aim there was to find two classes, 0 and 1, which is why the threshold condition was given: z >= 0 gives 1 and z < 0 gives 0.

[01:43:08] So the problem was turned into classification, even though the raw output was continuous; the instructor points back to the board, where the actual z values are. If those values themselves were wanted, it would be regression. Because that problem cared about the class, not the value, the output was mapped. Neural networks can do both: when the continuous values matter, use regression; when only discrete classes matter, map the same output to the required set of classes, and it becomes classification.

[01:44:13] Two later lectures cover how neural networks are used for regression and for classification. The student confirms the question is answered.

### Why neural networks rather than ordinary machine learning

[Q] [01:44:39] The same student asks what the difference is between an ordinary machine learning model and a neural network, since the instructor said a regression problem can be converted to classification with a neural network.
[A] [01:44:57] The instructor says that conversion is possible with ordinary machine learning too. The fundamental difference is that neural networks handle non-linearity better on complex data sets with many features. An ordinary data set has at most something like X1 to X3000 features. A very complex data set is something like an image, where each pixel is a feature.

[01:46:00] Take an image of size 224 x 224 [heard: 224 plus 224] with three channels, red, green and blue. Across the three channels each pixel carries information, so each is a feature, and the total number of features is huge (224 x 224 x 3 = 150,528; the instructor does not state the figure). An ordinary machine learning algorithm may not handle this properly.

[01:46:37] So when the feature set becomes very complex, when the number of features grows many times over, and when more refined information about features is needed, one switches to a neural network. The student says this is clear.

(The part ends here, at 01:46:50, at the end of this answer; part 6 opens with the instructor asking for further questions and reviewing the slides.)
