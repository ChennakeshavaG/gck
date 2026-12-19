## Part 1 of 6 (00:00:08 to 00:21:10)

This part opens the week 2 lecture. The instructor recaps week 1 (supervised learning, features and labels, loss functions, why deep learning), waits a few minutes for latecomers, and gives advice on how to study the subject, which books to use and how it relates to the Machine Learning course. The lecture proper then starts: the difference between machine learning and deep learning is restated, the perceptron is named as the unit deep learning is built on, and the biological neuron is explained part by part (dendrites, soma, axon, synapses) with everyday examples of reflexes. The part ends with the idea that a neural network copies this structure, which is where its name comes from. The picture on screen for the neuron is the module 2 PDF, M page 8 (and M page 6 for the counts of neurons). The deck slides in `slides.pptx` are handwritten whiteboard pages that are not used in this part.

### Recap of week 1

[00:00:16] The instructor says the last class was an overview, and some may have found it overwhelming because so many ideas came up, from the start of the code to the end. It was only an overview of what the course will cover, with some basics of machine learning: the supervised setting, how training works, what loss functions are, how the loss function is optimised to get the desired result, what the ground truth [heard: ground rules] is, and what features and labels are. Today the course starts on its core topic, deep neural networks, from the very basics.

[00:01:18] From the last lecture the class should now know why deep learning is needed and what its advantages are over traditional machine learning algorithms, and what supervised learning is. Supervised and unsupervised learning will both come up again later; unsupervised learning was not stressed last time. In supervised learning the system knows the ground truth [heard: ground level], the label Y, and Y is fed in [heard: fade in] for training along with the features X, the inputs on which [unclear: "PCs that"] training is done.

### Advice on following one instructor

[00:03:16] While waiting for others to join, the instructor invites questions on the last lecture (none are asked) and gives a suggestion. Other professors also teach this course in other sections. A student who follows this instructor's classes should stay with them for a fair while, at least three or four classes, and not switch between lecturers from one day to the next, because each has a different way of teaching and switching makes the subject harder to follow. Students who already know machine learning and deep learning can judge which teaching style suits them and go to any lecture, but those new to the subject should stay with one teacher for some time to understand and absorb the ideas.

### How to study the subject

[Q] [00:05:32] A student says many in the class are new to nearly everything in this semester, deep learning included, and asks how to proceed: which books to use, how to divide time for the subject, and whether to start with the slides or a book.

[A] [00:05:58] The instructor answers from personal experience. When the instructor finished a BTech, long ago, these subjects had not yet developed; the instructor had a core computer science background (algorithms, mathematics) and learned machine learning after the field grew and the hype began [unclear: "in the late 2018, 90s"]. The advice is in levels:

- At this early stage, stick to the lectures (live and recorded) and the slides, because they start from zero. Reading the book from day one may leave much not understood.
- After three or four lectures, move slowly to the Ian Goodfellow book [heard: Jan Goodfellow, Yarn Goodfellow], *Deep Learning*, which the instructor calls the bible of deep learning [heard: planning]. It is the standard reference and explains the theory with many coding examples.
- At a third level, watch YouTube lectures from Stanford Online or Andrew Ng for deeper ideas.
- For any confusion, email the instructor; the ways to get in touch were given in the last class.

Some classes will include demonstrations of setting up and running a deep learning model, with a good deal of coding shown as topics are covered, so the class will get coding practice too.

[00:08:01] Since this is semester 1, the class is learning machine learning alongside deep learning, and should relate the two: their similarities and differences. Most of what is taught here also appears in Machine Learning, which may confuse at times. The instructor's view is that machine learning would ideally come in the first semester and deep learning in the second, so taking both together needs extra effort, even for working professionals. Extra effort in the first semester will make the rest of the course easy and will help in choosing electives in later semesters. Students often wonder why deep learning is needed at all when machine learning exists, and what the basic difference is: most ideas overlap, apart from the architecture, and that is what to look at.

### Course notes

- [00:10:10] A student wrote in the chat that the course handout [heard: code send out] is not on Taxila (the course portal). The instructor will upload it to Teams after this class.

### Machine learning and deep learning, restated

[00:10:42] The difference between machine learning and deep learning was covered at length in the last class. In traditional programming the system is given the input (and the rules) and produces the output. In machine learning the system is given the outputs and learns from them what the mapping from input looks like. Deep learning differs from machine learning in its architecture: it learns the more important patterns from the features presented to it. When the number of features is large and the dataset itself is very complex, deep learning is used.

### The perceptron and the biological neuron

[00:11:46] Deep learning architecture is built on one unit, the perceptron. The perceptron closely resembles a biological neuron. The human nervous system is made of the brain, the neurons and the spinal cord, and the brain receives and processes signals through its basic units, biological neurons.

[00:11:46] The instructor's example: touching something to feel whether it is hot or cold. The neurons in the palm send a signal to the brain, the brain quickly works out that the object is hot, and it tells the hand to move away. The information travels through many neurons. One part of a neuron is the dendrite, which carries incoming information into the neuron. The neuron's cell body, commonly called the soma, processes the information it receives from the dendrites. Once the information is processed, the brain understands that it must instruct the neurons in the palm so the palm moves away from the hot object.

[00:13:50] The signal is passed on through the synapses: the connections between neurons are called synapses. When one thing sends information and another receives it, there must be input signals and output signals, and the output of one neuron is often the input of another. Seen as blocks: a block takes an input, processes it and gives an output, and if that output is fed into another block it becomes that block's input. The output of one block becomes the input of the next.

### The biological neuron structure (M page 8)

[00:14:53] The instructor shows the picture of a biological neuron (M page 8) and enlarges it. The red cell with a nucleus is the cell body, the soma; take it as a neuron in the brain. A human brain has about 10^10 neurons, and each neuron is connected to about 10^6 or 10^7 other neurons [the module PDF, M page 6, gives about 10^(4 to 5) connections per neuron], so the nervous system holds huge networks of neurons.

[00:15:54] The dendrites are where the signal comes into the cell body, which processes it. The axon transmits the output signal on to other neurons. The points through which other neurons receive the signal, where one neuron connects to the next, are the synapses. So there are four key components (as listed on M page 8):

- Dendrites: receive signals from other neurons.
- Cell body (soma): processes the incoming signals.
- Axon: transmits the output signal.
- Synapses: the connection points between neurons, where other neurons receive what was sent.

### Neurons and everyday intelligence

[00:16:55] All of this works by signals, so neurons must be able to hold some kind of intelligence. The instructor's examples of this reflex intelligence: walking on a road and moving aside when a vehicle comes towards you (you cannot just walk down the middle of the road); pulling your hand off a hot object; closing your eyes at once when there is a lot of dust in the air. These come from neurons continuously receiving and sending signals between the brain and the body part concerned. The nervous system is made of neurons, and each neuron has this structure: dendrites to receive signals, synapses to connect to other neurons, the axon as the link between neurons, and the cell body, the soma, which processes the information.

### From the biological neuron to the neural network

[00:17:59] If the same idea is turned into an architecture, that architecture should be able to:

1. receive an input signal;
2. process that input signal;
3. store some information, which gives it some kind of intelligence (what it has learned);
4. transmit that intelligence to the next node.

[00:19:04] If such an architecture can be copied into a computational one, it is very useful. That is why the idea of the biological neuron was carried over into what is called a neural network: an architecture that closely resembles the nervous system, the interconnection of neurons. Because it takes its architecture from the biological neuron, it is called a neural network. It needs input nodes, the ability to process what comes from the input nodes, the ability to store what it has learned, and the ability to pass what it has learned on to other nodes.

[00:20:07] When all the nodes in the network work in tandem, the network can process a piece of information. In the body, touching something hot leads to the quick decision to pull the hand away, and the whole process is carried out by neurons. In the same way, a system is presented with complex input. From it the system must understand what the input is about and what patterns are present in the input data, learn the most useful patterns after processing, and pass what it has learned on to other nodes as defined information. Finally, at the output, the features or information put into the architecture should be refined so that they can be used for some downstream task.

[Instructor asks] [00:21:10] Is it clear how neural architecture evolved from biological neurons, how the biological neuron structure resembles the computational neural architecture, and why the name is neural networks? Any questions? (The part ends here, on this question, before any reply.)
