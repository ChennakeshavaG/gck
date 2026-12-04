# Knowledge points: week 1 post 01, What machine learning is

Old version: `git show 4d61c6e:src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is.md`. New version: the post as it is now.
One row per thing the old version taught. See "The equivalence check" in `.claude/skills/visuals/SKILL.md`.

| # | Knowledge point (a statement, or "when ..., then ...") | Kind | Reader must | Question that tests it | Carried in the new version by | Status |
| --- | --- | --- | --- | --- | --- | --- |
| K1 | Machine learning builds a program from examples instead of writing its rules by hand. | concept | explain | In one sentence, how does machine learning differ from ordinary programming? | opening, sentence 2 | carried |
| K2 | It is used where nobody can write the rules down (telling a handwritten 2 from a 7) but many examples with the right answer exist. | condition | apply | Name a problem where the rules cannot be written down but examples are plentiful. | opening, sentence 1 | carried |
| K3 | In ordinary programming a person works out the rules and writes them as code; the computer runs the code on the data and produces the output. | concept | explain | Who writes the rules in ordinary programming, and what does the computer do with them? | sentence opening the first section; figure inout, top row | carried |
| K4 | The student table: S1 to S3 have marks in Maths, Physics, Chemistry and a known result; S4 and S5 have marks and no result. | worked example | remember | Which students' results are known, and which are to be found? | figure marks (two groups: result known, result unknown) | carried |
| K5 | The school's rule: below 35 in any subject fails; otherwise pass when the average is at least 50. | worked example | apply | Apply the school's rule to a student with 60, 34, 90. | sentence before the Java method; the method; figure rules (lines at 50 and 35, caption) | carried |
| K6 | In the hand-written Java method every number and comparison was chosen by a person. | fact | explain | In the Java method, which parts did a person choose? | sentence after the Java method | carried |
| K7 | The school's rule fails S4 (Physics 33) and S5 (average about 46.7). | number | apply | Why does S4 fail, and why does S5? | sentence after the Java method (Physics 33; average 46.7) | carried |
| K8 | In machine learning nobody types the rule: the computer gets the rows with known results (S1 to S3), finds a rule that produces them, and applies it to the rows without results (S4, S5). | procedure | explain | Which rows does the computer learn from, and which does it answer? | sentence "In machine learning, nobody types the rule"; figure marks group notes | carried |
| K9 | Three rows fit many rules: "Maths above 50" and "average at least 50" both fit S1 to S3. | worked example | apply | Give two rules other than the school's that fit S1 to S3. | question before figure rules; figure rules panel 1 (average rule); sentence "Both simple rules fit" (the Maths rule is in words only) | carried |
| K10 | Both those rules pass S4 (average 57), although the school's rule fails S4 for its Physics mark. | worked example | apply | What do the two simple rules say about S4, and what does the school's rule say? | figure rules panel 1 (S4 in the strip marked rules disagree); sentence after it. S4's average of 57 is now shown by its place on the figure, not written out | carried |
| K11 | With hundreds of past students, including some with a good average who failed a subject, most wrong rules stop fitting and the simple rules that still fit are close to the school's. | principle with a reason | explain | What kind of known row rules out "pass when the average is at least 50"? | figure rules panel 2 (S6); sentence after it; Test yourself 2 | carried |
| K12 | Machine learning needs many examples because the examples are the only place the rule can come from. | principle with a reason | explain | Why does machine learning need many examples? | sentence after figure rules | carried |
| K13 | When the rule is known, writing it by hand is simpler and exact. | condition | apply | A program converts Celsius to Fahrenheit: machine learning or not? | sentence "When the rule is known"; Test yourself 1 | carried |
| K14 | Machine learning is for rules nobody can write down, or that would grow too long or change too fast to keep up by hand (handwriting, spam), and where examples are plentiful. | condition | apply | Give the conditions under which machine learning is the right choice. | same paragraph | carried |
| K15 | The model is the program machine learning produces: the learned rule that turns a new case into an answer. | definition | remember | What is a model? | sentence (bold term) under figure inout; inout note "the model" | carried |
| K16 | Training is the process of producing the model from the data. | definition | remember | What is training? | sentence under figure inout; inout note "training" | carried |
| K17 | The learning algorithm is the procedure training runs; it searches for a model that gives the known answers for the known examples. | definition | remember | What is the learning algorithm, and what does it search for? | sentence under figure inout | carried |
| K18 | Ordinary programming: data and a program go in, output comes out. Machine learning: data and the output that goes with it go in, a program (the model) comes out, and it is then used on new data. | concept | compare | Draw what goes in and what comes out of each. | figure inout and caption; sentence "It is then run on new data"; Test yourself 6 | carried |
| K19 | In the machine learning diagram "output" means the known answers that go with the training data (the Result column). | concept | explain | What does "output" mean in the machine learning diagram? | sentence "'Output' in the lower diagram"; inout note "known answers" | carried |
| K20 | Known answers that are categories are class labels; answers that are numbers (a used car's price) are numbers; "output" covers both. Post 05 calls them classification and regression. | definition | compare | Why is "output" used and not "class label"? | same paragraph | carried |
| K21 | The in-and-out picture is supervised learning: every example comes with its answer. | fact | remember | Which kind of learning does the in-and-out picture describe? | sentence "The picture is supervised learning" | carried |
| K22 | Unsupervised learning: the data has no answers and the system finds structure, such as groups of similar rows. | definition | remember | What does unsupervised learning do with data that has no answers? | same paragraph | carried |
| K23 | Reinforcement learning: no table of examples; the system acts and gets rewards or penalties, sometimes only at the end (a game won or lost). | definition | remember | What does a reinforcement learner learn from? | same paragraph | carried |
| K24 | A person still chooses a learning algorithm, prepares the data, gives the algorithm the rows with known answers, and checks the model's results. | procedure | remember | Name the steps a person still does. | figure work (steps 2 to 6) and caption | carried |
| K25 | Code is still written (load and clean data, call a library that runs the learning algorithm, measure the model); the logic of the decision is not written by hand. | negation | explain | If nobody writes the rule, what code is still written? | figure work (code marks at steps 3 and 6), caption; sentence under it (step 5 starts from a library call) | carried |
| K26 | "Choose a model" means choosing which learning algorithm, and so which kind of model; a decision tree is a learned set of nested yes or no questions. | definition | explain | What does "choose a model" mean? What is a decision tree? | figure work step 4 "choose a model"; sentence "Choosing a model, step 4" | carried |
| K27 | Engineers rarely write new learning algorithms: libraries provide well-tested ones; the work is to pick one, adjust it a little and tune its hyperparameters. | fact | remember | Do machine learning engineers usually write their own learning algorithms? | same paragraph | carried |
| K28 | A hyperparameter is a setting a person chooses before training, which the learning algorithm does not learn from the data. | definition | remember | What is a hyperparameter? | same paragraph (bold term), with the depth of a decision tree as an example | carried |
| K29 | Inventing a new learning algorithm is research; the subject teaches the known ones: what each does, what it assumes, when to choose it. | fact | remember | What does this subject teach about each algorithm? | same paragraph | carried |
| K30 | People decide what the system should do and which column holds the answer, collect and label the data, and review flagged cases where a wrong answer is costly (a bank checks a flagged card payment with the customer before blocking the card). | fact | remember | Give two jobs people still do around a learned system. | figure work steps 1, 2 and 7; bank sentence; Rows section (the person picks the answer column) | carried |
| K31 | Machine learning removes the need to write the decision rule by hand; the people who design, check and answer for the system are still needed. | principle | explain | What does machine learning remove, and what does it not remove? | last paragraph of the section | carried |
| K32 | Three definitions: the science (and art) of programming computers to learn from data; the field that gives computers the ability to learn without being explicitly programmed; algorithms that improve performance P at task T with experience E. | fact | remember | Give the engineering definition of machine learning. | numbered list | carried |
| K33 | The third (engineering) definition is the most useful because it names three things every learning problem must have. | reason | explain | Why is the T, P, E definition the most useful? | sentence after the list | carried |
| K34 | T is what the system must do; P is how its results are scored, as a number that can be computed; E is the data it learns from. | definition | remember | What do T, P and E stand for? | same sentence (bold terms); figure tpe band titles and notes | carried |
| K35 | A learning problem is well defined when T, P and E are all stated; if one cannot be stated, the problem is not ready. | condition | apply | When is a learning problem well defined? | sentence under figure tpe | carried |
| K36 | P has to be fixed early, because "the system has improved" means "this number has got better". | reason | explain | Why fix the performance measure early? | same paragraph | carried |
| K37 | Student problem: T predict pass or fail; P percentage correct, 184 of 200 kept-apart past students = 92 percent; E past students' marks and results. | worked example, number | apply | State T, P and E for the student problem; what is P if 184 of 200 kept-apart students are right? | figure tpe (E, T and P bands; 184 right, 16 wrong, 92 percent) and caption (200 kept apart) | carried |
| K38 | Handwriting: T recognise handwritten words; P percentage of words right; E images labelled by a person with the word. | example | remember | State T, P, E for handwriting recognition. | table row 1 | carried |
| K39 | Spam: T sort emails into spam and legitimate; P percentage right; E emails, some labelled by a person. | example | remember | What is unusual about the spam experience? | table row 2 | carried |
| K40 | Checkers: T play checkers; P percentage of games won; E games against itself. | example | remember | Where does the checkers program's experience come from? | table row 3 | carried |
| K41 | Driving: T drive on a four-lane highway with cameras; P average distance before an error, judged by a person; E camera images and steering recorded while a person drove. | example | remember | State T, P, E for the driving system. | table row 4 | carried |
| K42 | Some handwriting cannot be read with certainty even by a person (a 2 like a 7, a 3 like a 2), so P does not reach 100 percent; the aim is a high P on unseen words. | reason | explain | Why can handwriting accuracy not reach 100 percent? | sentence under the table (the 3 like a 2 example dropped) | carried |
| K43 | Data labelled by people is called annotated data. | definition | remember | What is annotated data? | same paragraph (bold term) | carried |
| K44 | Labelling takes people's time, so data is often only partly labelled (the spam case). | reason | explain | Why is data often only partly labelled? | same paragraph | carried |
| K45 | Experience need not be a table of examples with answers: it can be a record of what the system did and how it turned out (checkers, reinforcement learning). | concept | explain | Can experience be something other than labelled examples? Give the example. | paragraph on checkers and driving | carried |
| K46 | What a system is scored on (distance before an error) can differ from what it learns from (a person's steering): P describes what is wanted, E is the data that could be recorded. | principle with a reason | explain | In the driving example, why may P and E differ? | same paragraph | carried |
| K47 | Data is called experience because it is a record of past cases used to answer new ones. | reason | explain | Why is data called experience? | last paragraph of the section | carried |
| K48 | Performance should improve with more or better data; if the score never rises as data is added, the system is not learning. | condition | apply | A score stays flat as data is added: what does that say? | same paragraph | carried |
| K49 | AI is the wider field of making computers do things that need intelligence in people (reasoning, planning, understanding speech, recognising faces); some AI learns from data and some does not. | definition | remember | Does all AI learn from data? | first sentence under figure fields | carried |
| K50 | Finding the shortest route on a map is a search problem, a classic part of AI, and the search learns nothing from data. | example, negation | apply | Is a shortest-route search machine learning? | figure fields (route search inside AI, outside machine learning); sentence; Test yourself 5 | carried |
| K51 | Machine learning is the part of AI where behaviour is learned from data instead of written by hand: a spam filter, "customers who bought this also bought", a suspicious card payment check. | definition | apply | Give an example of machine learning. | figure fields (spam filter); sentence | carried |
| K52 | Data science is getting useful knowledge from data (collecting, cleaning, statistics, charts, decisions); it overlaps both AI and machine learning. | definition | remember | What is data science? | sentence | carried |
| K53 | A model predicting which customers will cancel is data science using machine learning; a weekly sales report by region is data science with no machine learning. | example | compare | Sales report or cancellation model: which uses machine learning? | figure fields (who cancels, sales report); sentence; Test yourself 5 | carried |
| K54 | Machine learning lies inside AI; data science overlaps both, and part of it lies outside them. | structure | remember | Draw how AI, machine learning and data science relate. | figure fields and caption | carried |
| K55 | Voice assistants and chatbots are AI systems with machine learning inside (speech recognition, replies). | example | apply | Where do voice assistants sit? | sentence after the paragraph | carried |
| K56 | The data in this subject is a table, and books use different names for the same parts. | fact | remember | Why are there several names for a row? | sentence before figure dataset | carried |
| K57 | A row is one recorded case: a sample, record or observation. The student table has five samples. | definition | remember | What are a row's three names? | bullet 1; figure dataset (sample: one row) | carried |
| K58 | A column is one thing recorded about every case: a feature or attribute; together, the X variables. | definition | remember | What are a column's names? | bullet 2; figure dataset (features (X)) | carried |
| K59 | The column the model is trained to give is the label or target, the Y variable. | definition | remember | What is the label? | bullet 3; figure dataset (label (Y)) | carried |
| K60 | Class label: a label whose values are categories. Gold standard: labels trusted to be correct, usually from experts. Annotations: labels people added to raw data. | definition | remember | What are class label, gold standard and annotations? | paragraph after the bullets | carried |
| K61 | In formulas, x stands for the features of one row and y for its label. | notation | remember | What do x and y stand for? | same paragraph | carried |
| K62 | The Student column is none of these: it only names the row, and a model can learn nothing from it about who passes. | negation | apply | Which column of the loan table is none of sample, feature or label? | same paragraph; figure dataset note; Test yourself 4 | carried |
| K63 | In database terms a sample is a record and a feature is a field. | analogy | remember | What are sample and feature in database terms? | same paragraph | carried |
| K64 | The label is the answer the model gives for a new row, and it depends on the features. | concept | explain | What does the label depend on? | bullet 3 | carried |
| K65 | Real data seldom has an answer column marked; a person picks it, and the choice depends on the question (used cars: price for one question, brand for another). | principle | apply | Can one table have different labels? | last paragraph of the section | carried |
| K66 | If no column can serve as the answer, the problem calls for unsupervised learning. | condition | apply | What if no column can be the answer? | same paragraph | carried |
| K67 | Structured data fits a table with a fixed set of columns, every row the same kind of record. | definition | remember | What is structured data? | sentence before figure basket | carried |
| K68 | Shop sales as structured data: a row per transaction (one basket), a column per item, 1 if bought and 0 if not (bread, milk, eggs, butter). | worked example | apply | Write two baskets as rows of a table. | figure basket (lists, table of 1s and 0s) | carried |
| K69 | A till records each basket as a list of any length; with one column per item every basket has the same columns, so the data is structured. | procedure | explain | How does a list of any length become structured data? | figure basket and caption | carried |
| K70 | Unstructured data (text, images, sound, video) has no fixed set of columns: an email has any number of words; what a photo shows depends on how its pixels are arranged. Week 2 turns some into tables. | definition | compare | Why is an email unstructured? | sentence under figure basket | carried |
| K71 | The data is assumed IID: rows do not depend on one another, and every row, including new ones after training, comes from the same distribution (same random process, same chances). A model's score can be trusted only when this holds. | definition, condition | explain | What does IID mean, and why does it matter for the score? | IID paragraph, with why the score depends on it | carried |
| K72 | Left to later subjects: text and other unstructured data; time series and sequence data where order carries meaning (a share price day by day); deep learning, learning with neural networks (many layers of simple connected units), behind most image and language systems. | fact | remember | Name the topics left to later subjects. | paragraph on later subjects | carried |
| K73 | Translation is machine learning (neural networks trained on sentence pairs), but on text, so it belongs to later subjects. | example | apply | Is language translation machine learning? Is it in this subject? | same paragraph | carried |
| K74 | A few lines of library code train and test a model without knowing the algorithm; that is where poor decisions come from: an algorithm that does not suit the data, settings left at defaults, the data blamed. | principle | explain | What goes wrong when a model is trained without knowing what its algorithm does? | first paragraph of the last section | carried |
| K75 | Preparing data means cleaning it (fixing or removing missing and wrong values), putting it into the form the algorithm expects, and picking the features that carry the information. | definition | remember | What does preparing data involve? | second paragraph | carried |
| K76 | Some algorithms assume a shape, such as a normal distribution (bell-shaped: most values near the average, fewer far from it); if the data lacks it, transform it first or choose another algorithm. Post 03 shows what goes wrong when nobody looks. | definition, condition | apply | An algorithm assumes a normal distribution and the data is lopsided: what are the two options? | figure shape and caption; sentence under it | carried |
| K77 | Preparing the data takes most of a project's time, far more than training. | fact | remember | Which step takes most of the time? | figure order and caption (adds the lecturer's 60 to 70 percent) | carried |
| K78 | Order of work: understand and prepare the data, choose the features, then choose the learning algorithm. | procedure | remember | In what order are data, features and algorithm handled? | last paragraph | carried |
| K79 | Knowing what each algorithm does inside, assumes and where it fails is what makes the choice possible, as with a hash map against a sorted tree for range queries. | analogy | explain | Why know what happens inside a model? | same paragraph (hash map against sorted tree) | carried |
| K80 | For a numeric answer (rainfall), P is how far predictions are from the actual values on average, ignoring the sign; percentage correct does not fit because a number is rarely exactly right. | principle with a reason | apply | State T, P, E for predicting tomorrow's rainfall. | Test yourself 3, answer | carried (in the answer, as before) |
| K81 | Learning the Celsius to Fahrenheit rule from examples would cost more and could only add errors, because the rule is known ($F = 1.8\,C + 32$). | reason | explain | Why not learn a known formula? | Test yourself 1, answer | carried (in the answer, as before) |

Kinds that need words, not only a picture: definitions, negations, conditions, general
rules, exact numbers to remember, reasons.

## Extra questions

- Misconception (wrong answer a figure could plant): "A rule that fits every known row is the right rule." Figure rules shows the average rule fitting S1 to S3 and then failing on S6; Test yourself 2 (S7) asks the same on a new row.
- Misconception: "Machine learning needs no people." Figure work shows the computer doing one step of seven.
- Misconception a figure could plant: the order of the steps in figure work, or the bar in figure order, read as exact times. Only the 60 to 70 percent is a number; the caption says so.
- New case: a bank's loan table (Test yourself 4); tomorrow's rainfall (Test yourself 3); a new student S7 (Test yourself 2); three systems placed among AI, machine learning and data science (Test yourself 5).
- Draw it: Test yourself 6.

## Blind test result

Run on 2026-12-04 by an agent that had not seen the old version; the full report is
`01-blind-test.md` in this folder. Of 85 questions (K1 to K81 and X1 to X4), 31 were
answerable from the figures and captions alone, 54 needed the prose, and none was
unanswerable. Every number agreed except one count: figure dataset showed three rows of a
table the prose said has five samples. Three answers were only partial (K28, K71, X4).

What was changed after it:

- dataset: all five rows are drawn, S4 and S5 with "?" as their result; the caption says
  they are samples too.
- rules: a title line names the two rules, "average rule and school's rule", and one sentence
  before the figure says it compares them, so "both" cannot be read as the Maths rule and the
  average rule. The corner values 30 and 25 are drawn, and the caption says where the axes start.
- work: step 4 reads "4 choose a model", the same words as the prose. The "code" tag is gone
  from step 5; the prose says step 5 starts from one line that calls a library.
- fields: redrawn so that the data science box overlaps machine learning and reaches outside
  AI, with no part of AI outside machine learning inside it; the "Data science" label is
  inside its box.
- order: the bracket spans the whole preparing part (0 to about 65 percent); a note says the
  edge is not exact, and the caption says the end of the part is drawn fainter. The start and
  end labels are gone.
- tpe: the bands run T, P, E, as in the text; the caption says what the arrows mean.
- Words: a share right can mislead when one answer is rare, with a link to When the training
  data is wrong (X4); a hyperparameter example, the depth of a decision tree (K28); why the
  score depends on IID, in one clause (K71).

Not changed: the blind test also noted that the post does not cover a score that rose and
then levelled off (K48). That was not in the old version either, and the coordinator did not
ask for it.

Prose after these changes: 2,886 words (2,786 before them).

## Outcome

Prose: 3,547 words before, 2,786 after the rewrite (79 percent; the aim was about two thirds) and 2,886 after the blind-test fixes. The body
(everything before What to remember) fell from 3,061 words to 2,250 (74 percent); What to
remember fell from 201 to 125; Test yourself grew from 285 to 411
because the skill asks for a new-case question and a draw-it question.

- Dropped on purpose, and why:
  - The second confusable-digit example, "a 3 like a 2" (K42): one example makes the point.
  - S4's average written out as $(68 + 33 + 70) / 3 = 57$ (K10): figure rules places S4 at
    its average, and the prose says why the school's rule fails it.
  - "on a shopping site" after the "customers who bought this also bought" example: the
    example is clear without it.
  - The table's separate Problem column: merged into the Task column so that the table fits
    a 320 px screen without scrolling sideways. Its headers are now Task (T), Score (P) and
    Data (E).
  - From What to remember: the bullets on training and the learning algorithm, and on most of
    the time going into the data (both still in the body).
- Added, and why:
  - S6 (85, 30, 80, failed), a made-up student, so that figure rules can show one more known
    row ruling a wrong rule out. S7 (45, 70, 80, passed) in Test yourself 2.
  - "60 to 70 percent" for the time spent preparing data, from the lecture (transcript
    00:09:01 and later), so that figure order can draw "most of the time" to scale.
  - Incomes as the example of a lopsided distribution (general knowledge, the same example
    post 03 uses).
  - One sentence on what an arrow means, as the skill asks the first time arrows appear.
- Moved to another post: nothing.
- Still open: nothing from the blind test; see the section above.
