## Part 1 of 6 (00:01:54 to 00:22:11)

This part is the course introduction. Before any slide of the Lecture 1 deck is shown, the instructor walks through the course page on the learning portal and the course handout: the course code, the course outcomes, the prescribed and reference books, the topics of all sixteen sessions with a short reason why each matters for machine learning, a picture example of matrix approximation, and the evaluation plan (assignments, quizzes, mid exam and comprehensive exam). The screen shows the portal and the handout throughout; no Lecture 1 slide and no notes page is on screen in this part. Greetings and the screen-sharing check are left out.

### How the class will run

[00:02:21] The instructor asks the class to stop him wherever something is not clear. The class is meant to be interactive rather than a one-man show: sometimes he will ask questions, sometimes the students will ask him. The lecture starts at 8:21 while the others join.

### The course page on the portal

[00:02:21] [on screen: the course handout] The course is Mathematical Foundations for Machine Learning.

- Course code: AIMLCZC416 [heard: AIMLCZC 416, AMLGHC 416]; the portal lists it under semester 1 of 2026 [unclear: S126]. Students must write this code on every examination and assignment.

[00:03:54] [on screen: the course page on Taxila, the university's learning portal] The handout is also on Taxila, the database the university keeps for its courses. On Taxila the student opens the course list and picks this course. The course page shows:

- The faculty (the instructor) and the course coordinator.
- The handout.
- Announcements: used to tell students, for example, the day of a quiz or the day an assignment closes.
- A general discussion board for questions and answers, and previous question papers.
- Quiz 1: hidden from students until it starts. It will be held before about session 4 or 5 [unclear: "before the session for five"]; it is opened at that time and students press Start attempt to take it. No questions have been added yet.
- Assignment 1: students upload their assignment documents in this place on the portal.
- Lecture slides: lecture 1 slides, lecture 2 slides, and so on, posted by lecture.

### Course outcomes and why the mathematics matters

[00:06:58] The handout lists the course outcomes (COs) and programme outcomes (POs). Course outcomes are what a student can do after completing the course. The first is to introduce concepts in linear algebra and to use them as a platform for machine learning, that is, to see how algebra is used in machine learning.

The instructor comments that many people think that using code is computer science and nothing more. That is not the case: when someone uses an algorithm, mathematics is the backbone of that algorithm, and the class will come to feel this as the course goes on.

[00:09:55] He adds a point about practice. Talking only about code does not give a good impression. When a person can also talk about the mathematics, an interviewer or a client sees their proficiency; when there is a bug and the person explains it in mathematical terms, the client is more satisfied.

### Textbooks and reference books

[00:07:59] [on screen: the prescribed textbook, opened from the library]

- Textbook 1: *Mathematics for Machine Learning* [heard: "Mathematical permission learning"; the author heard as "Decent router"].
- Textbook 2: *Linear Algebra and Optimization for Machine Learning* [heard: "Algebra and Optimization for Machine Learning"], for the algebra and optimization parts.
- The handout also lists reference books; the class will mostly not use them.
- Books can be downloaded through the university's OpenAthens library access; the operations team ran an orientation session on using the library services.
- [00:10:56] Extra books the instructor suggests: a linear algebra textbook by a well-known author [unclear: the name is garbled; probably *Linear Algebra and Its Applications*], and "the famous book that everybody follows" for algebra [unclear: probably *Introduction to Linear Algebra*]. Exercises will sometimes be set from that book. For calculus, *Thomas' Calculus* [heard: "Thomas algorithm"], also available from the library. For machine learning topics, sometimes the deep learning book [unclear: heard as "the good fellow"]. He will share these with the class.

### What the sixteen sessions cover

[00:11:45] [on screen: the session plan in the handout]

**Lecture 1, solving systems of linear equations.** Most students will have met solving systems of linear equations with matrices at B.Tech level. The same is covered here, but from the basics, so students without that background need not worry.

**Lecture 2, vector spaces.** This will be new to most of the class: what a vector space is, linear independence, and a basis. These are essential. As an example, principal component analysis (PCA) reduces dimensionality. In a very big data set some columns (features) may be redundant: they can be expressed as a linear combination of the other columns. The idea of a basis is what identifies such columns. To understand a basis one must first understand linear independence and dependence, and before that, what a vector space is.

**Length, distance and angles.** To find the similarity between features, or the redundancy among them, one needs the length of a column, the distance between columns and the angle between columns. The course covers these.

**Matrix decompositions.** Also very important in machine learning: eigen decomposition [heard: "eigenvector decomposition"], and above all the singular value decomposition [heard: "single value decomposition"], which the instructor stresses as very, very important. Then matrix approximation.

[00:14:48] **Matrix approximation, shown on an image.** [on screen: a page of textbook 1 with an original photograph and its rank 1, rank 2 and rank 5 approximations] Matrix approximation is used when dealing with images, and for any big data set. The instructor shows a clear original image, then the same image represented by an approximate matrix of rank 1, of rank 2 and of rank 5. The low ranks are very blurred or a little blurred; at rank 5 the objects in the picture can already be identified and the picture is fairly clear. Storing the original image takes much space, while the rank 5 approximation stores the objects in far less space. Approximating the original matrix by a rank 5 matrix is what matrix approximation means. He says this is only a glimpse and the topic will be covered in detail later. [unclear: at 00:14:48 he asks something like "what is the importance of matrix approximation", referring to the textbook page he had opened.]

[00:16:08] **Vector calculus and optimization.** In machine learning and deep learning, the loss function is evaluated and must be minimized. As it is minimized, the weight matrix and the bias matrix are updated, and this is done with vector calculus. The course covers gradients: the gradient of a function with respect to a vector, the gradient of a matrix with respect to a vector, and the gradient of a matrix with respect to a matrix. Then backpropagation and automatic differentiation, and continuous optimization: convex optimization and nonlinear optimization.

[00:17:11] **PCA and support vector machines.** Principal component analysis comes in lecture 11 or 12; the plan shows it in lecture 12 and continuing in lecture 13 with some other topics. After that come support vector machines (SVMs) [heard: "support vector missions"]: the class meets them in its machine learning course, and here it sees how SVMs are handled mathematically. Lecture 14 covers the mathematical framework for SVMs, the primal and dual problems, and the Karush-Kuhn-Tucker (KKT) conditions [heard: "Ranjit Dutta conditions"]. Lecture 16 covers the nonlinear SVM and kernels.

[00:18:18] The handout gives the plan session by session and hour by hour: 16 sessions of 2 hours each.

### Course logistics

[00:18:18]

- No lab work. The instructor will show some Matplotlib or Python code.
- Assignments may ask students to write pseudo-code, for example a Python pseudo-code for a given scenario. This is for assignments rather than the examinations. The introduction to Python classes held earlier can be used for this.
- No project, no case study and no simulations.
- [00:20:08] Two assignments, each worth 10 percent, and two quizzes. The dates in the handout will change.
- The quizzes [unclear: heard as "phase one, phase two"] and the two assignments are online.
- The mid exam is closed book. The handout lists 1.5 hours and 30 percent of the weight [unclear: it is not clear whether these figures belong to the mid exam or the comprehensive exam].
- The comprehensive (end) exam is open book, with a strict meaning. Students may not bring their own papers, and a photocopy of the prescribed textbook is not allowed. Only the original printed (hard cover) prescribed textbooks are allowed, together with the PPT slides given in the course and any material the operations team provides. Nothing else is allowed.
- [00:21:10] The mid exam covers lectures 1 to 8. The comprehensive exam follows lectures 9 to 16 [unclear: whether it covers lectures 9 to 16 only, or the whole course].
- [00:22:11] The handout lists the expected learning outcomes for each lecture, and the instructor will share them. For lecture 1 they are the classification of solutions of linear systems, the Gauss-Jordan elimination method, and finding the inverse of a matrix. He shows the outcomes for lectures 2, 3 and 4 up to lecture 8 and asks the class to read through them.

(The part ends here, as the instructor finishes going over the handout's outcomes; the next part continues from this point.)
