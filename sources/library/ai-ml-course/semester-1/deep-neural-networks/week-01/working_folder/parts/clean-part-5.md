## Part 5 of 7 (01:17:39 to 01:37:11)

This part opens on the definitions of AI, machine learning and deep learning (slide 12) and the question of why deep learning is needed at all. The instructor then leaves the slides and builds the idea of a dataset from database tables and object-oriented classes: entities, attributes, instances, and how these become a dataset and its features. Features are shown for three kinds of data: tables, text and images, with a note on how many features an image has. The rest of the part is a worked example on house prices in three locations, used to introduce the notation x_i and y_i, supervised learning, the prediction y-hat, holding back a record to test the model, the error between prediction and actual value, and how that error changes the model's parameters. From about 01:18 the instructor appears to be explaining on a board rather than from a slide; no slide matches that material directly.

### AI, machine learning and deep learning (slide 12)

[01:17:39] The instructor reads the general definitions on slide 12. Artificial intelligence is the science of making things smart; its aim is to make machines perform human tasks. Machine learning is an approach to AI: the machine learns, or performs tasks, through learning by experience. Deep learning is a technique for implementing machine learning to recognise patterns, and the instructor stresses that recognising patterns is the important part. She then raises a question: if almost everything can be done with machine learning, why is deep learning needed at all? She says this is very important and that she will explain it, starting with the basics of the learning process and why both DL [heard: EL] and ML are needed.

### Datasets, from database tables and classes

[01:18:41] The instructor starts from what the class already knows about databases. A schema has entities, and each entity has attributes. In layman's terms, thinking along the lines of a schema, the entities are the tables and the attributes are the columns of the tables. To explain this to a non-technical person, one would say that there are tables and each table stores a particular kind of information. A table is part of some schema.

[01:19:43] She draws a second analogy with object-oriented programming. The entities are like classes, and the attributes are like the members of those classes. The members of a class determine how the class behaves; in the same way, the attributes determine what the entity is about. For example, if the table, or entity, is Student, it will have the student ID, the name of the student,

[01:20:44] the roll number, which course the student is doing, what qualification the student has, and in which organisation the student works. These are all student-related information.

An instance here is a record: the information about one student. It is called an instance because this record, or object, holds information about one particular student, and that information is enough to conclude that this student belongs to the entity. Whatever the attributes of the entity are,

[01:21:45] the instance follows those attributes, those characteristics. In the same way, instantiating a class means defining an object, and that object carries all the properties of the class. The object's behaviour can be modified, and records can be modified too. The constraint is that an object cannot be modified in a way that loses the features of the members, or attributes, of its class. Likewise, nothing can be inserted into the database that does not keep to the constraints of the attributes.

### Datasets and features

[01:22:46] The instructor says this much is known from earlier study. Now picture a table holding a great deal of information, several hundreds or thousands of records about one theme. In machine learning terms, that is a dataset. The attributes that define the contents of the dataset, and which uniquely identify its contents, are known in machine learning as the features.

[01:23:46] So, from the dataset's point of view, the columns are the features: the features are the columns present in the dataset.

She then anticipates an objection: does this mean machine learning and deep learning only process tabular data? The answer is no. Then what are the features for other data? She takes an NLP task with the sentence mentioned at the start of the class, "I love to learn deep learning". What are the features there? Or take the image of a dog, also mentioned earlier: what are its features? Neither fits the definition just given, that the columns are the features, because a dataset does not always have to be in tabular form.

[01:24:50] In tabular data, the columns are the features. In NLP, or word processing, the individual words, called tokens, are the features. In images, each pixel is a feature.

[01:25:50] It follows that when machine learning is used for an image task, the number of features is very, very large. If the image is 224 by 224 [heard: 224 plus 224], imagine the number of pixels in it (224 x 224 = 50,176 per channel), and each pixel carries some meaningful information about the whole image. In the table, the columns carried the information about the dataset. An image is made up of a great many pixels, and the pixels together form the image. The meaningful information in an image is in its pixels:

[01:26:54] each pixel carries part of the information, and that is why the pixels are the features. In the same way, in an NLP task each word or token is a feature, because each carries some information about the sentence; the information captured from the sentence is located in its words.

### How a learning algorithm works: inputs, training, output

[01:26:54] The instructor outlines how a normal deep learning algorithm works. Certain inputs are given to the algorithm. Based on these inputs,

[01:27:57] the model learns [unclear: "Wa. Model we learn"]. This learning phase is called training. Then the model gives an output.

### Worked example: predicting house prices

[01:27:57] The instructor asks the model to predict the housing price for a particular location.

[Instructor asks] What could the features be for that?

[Class] [01:28:41] Students call out size [heard: chize], area, and price.

[01:28:44] The instructor agrees and keeps the example small. By "area" she means the location. The training data has three locations, Dum Dum, Garia [heard: Goria] and Jadavpur (neighbourhoods of Kolkata), with sizes of 800, 750 and 1100 square feet, and so on. For each there is a price per square foot: 800, 1200 and 1500 rupees per square foot. As a table:

| Location | Square feet | Price per square foot (rupees) |
|---|---|---|
| Dum Dum | 800 | 800 |
| Garia | 750 | 1200 |
| Jadavpur | 1100 | 1500 |

[01:29:47] This is the training data, with three locations. The features are the location (or area) and the number of square feet required; from these comes the price per square foot. Now she gives the system a new location, call it A, and a number of square feet, call it B, and the system tries to predict the price per square foot for that location, given how much space is required [heard: regret]. That, she says, is what prediction is about.

### Notation: features x_i, labels y_i

[01:29:47] The features (location, square feet, and so on) are written as x's. [01:30:54] Here there are two features, so they are x_1 and x_2; in general, x_i. The labels are written y. There are three records here, so y_1, y_2, y_3. So the features are x_1 and x_2, written x_i in general, where i runs from 1 to n, with n = 2 because there are two features, location and square feet. The labels [heard: Lebens, levels] are the final thing to be predicted, the y's. There are three labels,

[01:31:58] that is, three values to be seen: y_1, y_2, y_3 are the labels.

### Supervised learning and the prediction y-hat

[01:31:58] The input is x_i, and the model learns from x_i and y_i, so the pairs (x_i, y_i) are the input: the dataset given to the model includes the labels as well. This is called supervised learning: the features and the labels are both given while training the algorithm. A set of (x_i, y_i) pairs is fed into the model, the model learns from them, and then it tries to predict something,

[01:33:00] written y-hat. For example, for a new location the price is unknown: that value is y-hat, the thing being predicted.

### Holding back a record to test the model

[01:33:00] The instructor then looks at it another way, and asks the class to follow carefully. The dataset already has two features and three records. Although the third value is known, she will not send it for training: she truncates the dataset, so that of the three records available, only two are sent to the model in (x_i, y_i) form.

[01:34:02] The model comes up with some equation, some function. She writes that y-hat is a function of x and y: \hat{y}_i = f(x_i, y_i), because that is what was given as input. (She writes the inputs of the function as x_i and y_i; in the usual notation the learned function takes x as input, \hat{y} = f(x), with the labels used only during training.) Substituting values into this equation gives a value of \hat{y}_i, since all the values it needs are already known.

[01:35:05] That value is the prediction. Nothing else is given: two inputs, meaning two records, go into the model, and whatever equation it forms after learning is f. Substituting known values into the final equation gives \hat{y}_i.

Say the prediction comes out as 1200. Now she reveals what was held back:

[01:36:05] the actual value was 1500, but the model predicted 1200. From the two earlier records it predicted 1200, though she already had the true value and kept it out on purpose, to test how the model would perform. Comparing the prediction \hat{y}_i with the original y_i shows a deviation of 300 rupees in the price per square foot.

### Using the error to adjust the parameters

[01:36:05] Not satisfied with this prediction, she tells the model that the error is 300, and that based on this error

[01:37:11] it must modify its learning: it must change its parameters [unclear: "Baptists", most likely "parameters"], which ensures that the equation f is modified. The equation obtained at first is changed, but not completely: the form of the equation is fixed for a particular model, and only the parameters change. For example, suppose the equation obtained for y-hat is \hat{y} = 3x_1 + 2x_2 + x_0.

(The part ends here, mid-explanation, just after this example equation is written; part 6 continues it.)
