## Part 4 of 7 (00:56:51 to 01:19:43)

This part finishes the walk through the course handout (the optimisation algorithms and regularisation at the end of the course), then answers student questions on where the course material is shared, which books and resources to use, and how the exams are run, including a caution about strictly proctored online exams and false positives. The lecture then returns to the slides: the definitions of deep learning (slide 10), the Venn diagram of AI, machine learning, neural networks, deep learning and data science (slide 11), and the short definitions of AI, ML and DL (slide 12). It ends as the instructor starts to explain why deep learning is needed, beginning with what a data set is.

### The end of the course plan (course handout)

[00:56:51] Continuing through the handout, the instructor lists the optimisation algorithms for deep models that come late in the course: AdaGrad [heard: Ada Grad], RMSProp [heard: RMS Pro], AdaDelta and Adam [heard: Adam RMS Pro]. (The handout lists the gradient descent variants as SGD, momentum, Adagrad, RMSProp and Adam.) The course ends with regularisation. That completes the course handout.

### Where course material is shared

[Q] [00:57:20] A student says the course handout section on Taxila [heard: Takshila] has a link that does not work, and asks whether the instructor can share it.

[A] [00:57:32] The instructor shows how he will share material in Teams. In the course's main channel, click on the instructor's name (since the student is in his class), then on "Shared". The folder is empty for now, but he will post all his notes, the slides he uses, the course handout and anything else important there. After each class a "Recording" folder appears there with the recording of that class, saved automatically. He will create folders such as "Lecture 1 PPT", "Lecture 1 notes", "Course handout". Posting on Taxila is the job of the teaching assistants (the learning facilitators assigned to the course), who will post the slides and the handout there; he himself posts only in his Teams channel.

[00:59:49] The instructor asks whether the class has followed the first hour: how the course will progress, the module structure and the evaluation components. [Class] A student says yes.

### How to approach the course: books and resources

[Q] [01:00:31] A student asks how to approach the course now that it is starting: should they focus on the books, or are there other resources?

[A] [01:00:43] The instructor gives two views. For learning beyond the course, there is one very important book, which he calls the Bible of deep learning: *Deep Learning* by Ian Goodfellow (the reference book on slide 5). It is huge, around 1,000 to 1,200 pages, possibly more in the latest edition, but it is the book to refer to for clearing concepts. Beyond that, for anyone who wants to become an expert, there are online lectures: Stanford Online, and the lectures of Andrew Ng [heard: Andrew N.G.]. For brushing up mathematics, Khan Academy [heard: Khans Academy]. For the exam, nothing else is needed: follow the instructor, listen to his lectures, go through the BITS slides and his notes. That is sufficient.

### Course notes

- [01:03:17] Exams are pen and paper.
- [01:03:37] Students currently outside India take the exam online; students in India take it at BITS-designated exam centres.
- [01:04:00] Answers are written on paper; students photograph their answer scripts and upload the photos to an exam portal, where the learning facilitators evaluate them. Students in India also hand their scripts to the invigilator. Evaluation and results all happen in the portal.
- [01:05:05] Online exams are strictly proctored. If unfair means are detected, the paper is cancelled, the decision is final, and the instructor cannot help.

### A caution about proctoring and false positives

[01:06:08] The instructor stresses that students taking the exam online, from home or office, are not in an easier position: proctoring is very strict. In a previous semester this happened to one of his students, a very good student. Because these exams are proctored automatically, there are many false positives. He explains the term, which the class will meet properly in machine learning: an AI detection system may decide that a student has cheated, used unfair means, when in reality the student has not. The system flags a positive (cheating) that is false. So AI systems can produce false positives, and students should be very careful.

[Q] [01:08:43] A student asks how the proctoring system works, and describes their own experience: sitting in a quiet room for such an exam, a garbage collector came by with a loudspeaker, the system detected the noise and stopped the exam, and a human came in, heard the explanation and let the student continue.

[A] [01:09:15] The instructor says that will happen. When the system flags a student, a human proctor may interrupt the exam and ask for an explanation. If the student can explain the case to the proctor, that is fine. If the student knows in advance that, say, garbage is collected at that time, it is good to tell the proctor beforehand that noise may happen. If the student does not know, they can explain when the proctor intervenes. Whatever is within a student's control, they should follow; for what is not, the only way is to talk to the proctors.

### Definitions of deep learning (slide 10)

[01:10:24] The instructor does not go into detail, since the slide has it. Deep learning is a type of machine learning based on artificial neural networks in which multiple layers of processing are used to extract progressively higher level features from data. This is what the lecture has been saying throughout: the features get richer as one moves up the layers. The key point is multiple layers. The slide says a deep network has three or more layers. He recalls that with exactly one hidden layer between the input and output layers there are three layers, the minimum possible architecture for a neural network. When the number of hidden layers increases, it becomes a deep neural network. The minimum is three; there is no maximum. Deep learning gets its name from adding more layers to learn from the data. The purpose of the hidden layers between input and output is to get more, additional information about the features, that is, to learn about the data. He says he will come back to why.

### Where deep learning sits: the Venn diagram (slide 11)

[01:12:26] The instructor asks the class to study the Venn diagram of how these fields relate. Artificial intelligence is the outer circle, the mother of everything. Machine learning is a part of AI, but not the whole of it. Neural networks are a part of machine learning, and deep learning is a part of neural networks. This course studies that innermost area. (The slide adds that AI also includes many approaches that involve no learning at all.)

[01:13:28] So there will be some overlap between this course and the Machine Learning course the class is taking, and this course needs most of the knowledge gained there, because deep learning is a subset of machine learning. Machine learning is the superset: it touches some of the concepts learned here, and whatever is learned here is already within machine learning, plus something more.

[01:13:28] People often confuse machine learning and deep learning with data science, but data science is a different circle. The instructor extends the machine learning circle and the data science circle on the slide. The overlap, marked in green [heard: Martin Green], is machine learning and deep learning; data science also takes in part of AI. The whole data science circle covers parts of machine learning, neural networks, deep learning and AI, plus other things. Those other things include mathematics, statistics, probability, data structures, databases and optimisation. Beyond data science there is still much in machine learning, neural networks, deep learning and AI that data science does not cover, but data science touches all of these. He says these basics must be clear to anyone doing an M.Tech, or people will think they have learned many things without knowing the basics.

### Short definitions of AI, ML and DL (slide 12)

[01:17:39] The instructor reads the generic definitions. Artificial intelligence is the science of making things smart: the aim is to make machines perform human tasks (the slide's example is a robot cleaning a room). Machine learning is an approach to AI: the machine learns to perform tasks through learning by experience. Deep learning is a technique for implementing machine learning to recognise patterns, and he stresses "recognise patterns" as the important part.

### Why deep learning is needed: starting from a data set

[01:17:39] The instructor raises the question: if almost everything can be done with machine learning, why is deep learning needed at all? He says this is very important, and he will now explain why DL is needed beyond ML, along with the basics of the learning process.

[01:18:41] He starts from a data set, using database tables, which the class already knows. In a schema there are entities, and entities have attributes. In plain terms, entities are tables and attributes are the columns of the tables. To explain it to a non-technical person, one would say there are tables and each table stores a particular kind of information; a table is part of some schema, and its columns are its attributes.

[01:19:43] He draws an analogy with object-oriented programming: entities are like classes, and attributes are like the class members. Just as the members determine how a class behaves, the attributes determine what an entity is about. For example, if the entity (table) is a student, the student table will have the student ID, the name of the student, and so on. The part ends here, mid-sentence, as the instructor lists the columns of the student table.
