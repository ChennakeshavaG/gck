# Research: teaching mathematics in written study notes (gathered 2026-12-06)

What this adds to the other research files. `teaching-visuals.md` and `gap-review.md` already
cover multimedia learning in general, worked examples in general (d = 0.52, fading, subgoal
labels, Barbieri 2023), split attention, colour-linked words (Ozcelik 2009), questions before
the reveal, retrieval and interleaving (Brunmair and Richter 2019), comparison by alignment,
and Sanderson's advice. This file covers what is specific to mathematics, and to linear algebra
in particular: how worked examples must be laid out to work in maths, where self-explanation
helps and where it hurts, the order of picture and symbol in linear algebra, notation, the
known misconceptions of a first course, how to present a definition, what the best visual
maths resources do, and how much prose a maths explanation needs.

How to read this. Each finding gives what it says, how strong the evidence is, a rule for
these posts, and its sources. "Strong" means several independent studies or a meta-analysis
agree. "Moderate" means one good study or a line of studies from one group. "Weak" means
few studies, studies of school children only, or practice and opinion. Where I read only an
abstract or a secondary account, the source line says so. Effect sizes: d or g of 0.2 is
small, 0.5 medium, 0.8 large.

The reader, for every rule below: an adult software engineer, rusty at maths, who learns from
pictures, worked examples and analogies, asks "why" until the mechanism is clear, reads on a
phone, and has said that prose about maths teaches them little.

---

## 1. Worked examples in maths: layout, fading, prompts

### 1.1 A worked example only works when its reasons sit inside it

What it says. In geometry, a worked example is a diagram plus statements about it. When the
statements sat in a list beside the diagram, worked examples gave no advantage over solving
problems, and were sometimes worse. When each statement was written inside the diagram, next
to the part it was about, worked examples beat problem solving. Later studies found the same
in algebra and kinematics.

How strong. Strong. The founding result of the split-attention effect, replicated across
domains.

Rule for these posts. In a step panel, the reason for the step is written on the step itself:
"R2 minus 2 times R1" on the arrow between two matrices, "this row now says 0 = 5" next to the
row. Never put the reasons for a series of panels in a paragraph above or below the series.
A worked example laid out the other way can teach less than no example at all.

Sources:
- "Guidance during mathematical problem solving", Rohani Tarmizi and John Sweller, 1988,
  Journal of Educational Psychology 80(4), 424 to 436 (abstract and secondary accounts, for
  example https://en.wikipedia.org/wiki/Split-attention_effect)
- Ward and Sweller, 1990, "Structuring effective worked examples", Cognition and Instruction
  7(1) (as cited in the same accounts)

### 1.2 Backward fading: how many examples, and which steps to remove

What it says. Learners move from studying examples to solving problems best when the worked
steps are removed one at a time, starting with the last step: first a fully worked example,
then one with the last step blank, then the last two blank, until the learner solves the whole
problem. Removing steps also makes the learner explain the steps that remain. Adding a prompt
that asks which principle each step uses, on top of fading, improved learning further
(Atkinson, Renkl and Merrill 2003).

How strong. Moderate: several experiments from one group, mostly in probability with
university students.

Rule for these posts. For each procedure (elimination, finding the case from a reduced
matrix), plan three or four examples across the post and the week, not one: one fully
worked; one with the last step left for the reader, answer hidden; one with the last two
steps left; one whole problem in Test yourself. The blanks are always at the end.

Sources:
- "Transitioning from studying examples to solving problems: Combining fading with prompting
  fosters learning", Robert Atkinson, Alexander Renkl and Mary Margaret Merrill, 2003,
  Journal of Educational Psychology 95, 774 to 783 (secondary accounts; the exact prompts
  were not seen)
- Renkl, Atkinson, Maier and Staley, 2002, "From example study to problem solving: smooth
  transitions help learning", Journal of Experimental Education 70 (as cited)

### 1.3 Self-explanation prompts: which kind helps

What it says. The evidence points two ways.
- Self-explanation in general: g = 0.55 over 64 reports, mostly with undergraduates. Prompts
  that ask a question did better (g = 0.56) than prompts that give an order (g = 0.40)
  (Bisra and others 2018).
- Worked examples in maths: adding self-explanation prompts lowered the effect, and the
  authors doubt they are worth adding (Barbieri and others 2023, already in gap-review 1.11).
- Reading proofs: a 20-minute booklet that taught undergraduates to ask, for each line, why it
  follows from earlier lines and from what they already know, and to tell this apart from
  paraphrasing, raised proof comprehension by d = 0.95. The effect held on a different proof
  almost three weeks later (Hodds, Alcock and Inglis 2014).
- Eye tracking shows why: students reading proofs look mostly at the formulas and skip the
  surrounding words, and they move their eyes between lines less than mathematicians do
  (Inglis and Alcock 2012).

How strong. Moderate overall. The way to reconcile them is my reading, not a tested result:
prompts help when they ask about one specific step and have a short answer the reader can
check (which rule justifies this step; what does this row say), and they hurt when they are
open ("explain this example") and add work on top of a long example.

Rule for these posts. At most one prompt per worked example, aimed at the step that carries
the idea, with a short answer in a closed `<details>`: "Why does swapping two rows not change
the answer?" or "Which of the three cases does this last row mean?" No open "explain in your
own words" prompts.

Sources:
- "Inducing Self-Explanation: a Meta-Analysis", Kiran Bisra, Qing Liu, John Nesbit, Farimah
  Salimi, Philip Winne, 2018, Educational Psychology Review 30, https://doi.org/10.1007/s10648-018-9434-x
  (abstract and summaries)
- "Self-explanation training improves proof comprehension", Mark Hodds, Lara Alcock, Matthew
  Inglis, 2014, Journal for Research in Mathematics Education 45(1), 98 to 137,
  https://mjinglis.github.io/files/JRME_SelfExpl_Paper.pdf (abstract; and the Loughborough
  lecturers' guide, read in full:
  https://www.lboro.ac.uk/media/media/schoolanddepartments/mathematics-education-centre/downloads/SE-booklet-guide.pdf)
- "Expert and Novice Approaches to Reading Mathematical Proofs", Matthew Inglis and Lara
  Alcock, 2012, Journal for Research in Mathematics Education 43(4), https://doi.org/10.5951/jresematheduc.43.4.0358
  (as summarised in the guide above)

### 1.4 Correct examples first; errors to find come later

What it says. In the maths meta-analysis, correct examples alone gave larger effects than
incorrect examples or a mix (Barbieri 2023). Other studies found incorrect examples helped
conceptual understanding in algebra (Booth and others 2013), and helped on a delayed test
with decimals (McLaren, Adams and Mayer 2015), while a review calls the findings on prior
knowledge contradictory (2025).

How strong. Mixed.

Rule for these posts. Teach each procedure with correct examples. Put "find the error"
items in Test yourself, after the procedure has been taught, and tell the reader that there
is an error and roughly where ("one of these steps is wrong"). Base each error on a real
misconception from section 4, never a random slip.

Sources:
- "Using example problems to improve student learning in algebra: Differentiating between
  correct and incorrect examples", Julie Booth, Karin Lange, Kenneth Koedinger, Kristie Newton,
  2013, Learning and Instruction 25, 24 to 34 (abstract only)
- "Delayed Learning Effects with Erroneous Examples", Bruce McLaren, Deanne Adams, Richard
  Mayer, 2015, International Journal of AI in Education 25(4) (title and secondary summary)
- Große and Renkl, 2007, "Finding and fixing errors in worked examples", Learning and
  Instruction 17(6) (as cited in a 2025 review, https://link.springer.com/article/10.1007/s10648-025-10071-x)

### 1.5 Compare two worked examples side by side

What it says. Students who compared two worked solutions side by side, and answered questions
about how they differ, gained more procedural knowledge and flexibility than students who
studied the same two examples one after the other. The effect on conceptual knowledge was
weaker or null in some reports.

How strong. Moderate to strong: a series of classroom experiments in algebra.

Rule for these posts. When two or three cases must be told apart (one, none or infinitely
many solutions), run the same procedure on two or three systems that differ in a single
number, and place them so the matching steps line up. Ask what differs and where the
difference first shows.

Sources:
- "Compared With What? The Effects of Different Comparisons on Conceptual Knowledge and
  Procedural Flexibility for Equation Solving", Bethany Rittle-Johnson and Jon Star, 2009,
  Journal of Educational Psychology 101(3), 529 to 544 (citation and summaries:
  https://dash.harvard.edu/entities/publication/73120378-9609-6bd4-e053-0100007fdf3b)
- Rittle-Johnson, Star and Durkin, 2017, chapter on comparison,
  https://cdn.vanderbilt.edu/t2-my/my-prd/wp-content/uploads/sites/3147/2020/01/RittleJohnson_Star_Durkin_2017_ComparisonChapter.pdf

---

## 2. Picture first or symbols first, in linear algebra

### 2.1 Concreteness fading: concrete, then picture, then symbols, faded on purpose

What it says. Concreteness fading starts with a concrete situation, moves to a simpler
picture of it, and ends with symbols, with the links between them made explicit. Undergraduates
learning a new maths concept (modular arithmetic) transferred it best after a concrete to
abstract sequence, compared with concrete only or abstract only (McNeil and Fyfe 2012). The
earlier, famous result that abstract symbols alone transfer better (Kaminski, Sloutsky and
Heckler 2008) is contested: later work argues its concrete examples were poor ones. A 2021
analysis concludes that fading is not one sequence that fits every topic: it works when the
concrete case shares the structure of the abstract idea, and less well when it does not.

How strong. Moderate. A systematic review, not a meta-analysis.

Rule for these posts. Start from one concrete situation whose structure is the maths
(quantities that add, each multiplied by a fixed amount). Keep its surface details few. Move
from story to table to equations to matrix using the same numbers throughout, and show each
move as a mapping ("the chairs column becomes x1"). Once in symbols, stay with the same example
until the procedure is done; a new example comes after.

Sources:
- "Concreteness Fading in Mathematics and Science Instruction: a Systematic Review", Emily
  Fyfe, Nicole McNeil, Ji Son, Robert Goldstone, 2014, Educational Psychology Review 26, 9 to
  25, https://doi.org/10.1007/s10648-014-9249-3 (citation and summaries)
- "Concreteness fading promotes transfer of mathematical knowledge", Nicole McNeil and Emily
  Fyfe, 2012, Learning and Instruction 22, 440 to 448 (abstract-level summaries)
- "The Advantage of Abstract Examples in Learning Math", Jennifer Kaminski, Vladimir Sloutsky,
  Andrew Heckler, 2008, Science 320; and the critique by Trninic, 2020,
  https://edrl.berkeley.edu/wp-content/uploads/2020/08/Trninic-2020-CogSci.pdf (abstracts)
- "One Instructional Sequence Fits all? A Conceptual Analysis of the Applicability of
  Concreteness Fading in Mathematics, Physics, Chemistry, and Biology Education", Tommi
  Kokkonen and Lennart Schalk, 2021, Educational Psychology Review 33, 797 to 821,
  https://doi.org/10.1007/s10648-020-09581-7 (abstract)

### 2.2 What linear algebra research says about geometry and formalism

What it says.
- Students handle systems and matrix arithmetic easily, then become "confused and
  disoriented" at subspaces, span and linear independence. Carlson's reasons: these are
  concepts, not algorithms, and they arrive with little link to what students already know
  (Carlson 1993).
- Harel found students struggle with basic notation because abstract ideas come too fast,
  without an intuitive base. He proposed three phases: picture the concepts, then work in
  R^n, then abstract vector spaces (Harel 1989). His "necessity principle": students learn a
  concept when they feel a need for it, and textbooks that open with the definition of a
  vector space give no such need (Harel 2000, 2013).
- Dorier calls the main difficulty the "obstacle of formalism". He does not argue for less
  formalism; he argues for introducing each formal idea where it answers something the
  student already knows (Dorier 1998, 2000).
- Sierpinska names three modes of thinking: geometric (seeing the object), arithmetic
  (computing with coordinates) and structural (properties and axioms). All three are needed.
  Students tend to stay in the arithmetic mode (Sierpinska 2000). Stewart and Thomas found
  most first-year students had no geometric view of eigenvectors at all.
- Lay's textbook introduces span, linear independence and transformations early, in the
  concrete setting of R^n, and returns to them throughout, because they "require time to
  assimilate" (publisher's description of the preface).

How strong. Moderate. Classroom research, interviews and expert consensus, few experiments.
The direction is consistent across countries and decades.

Rule for these posts. For two and three unknowns, picture first, then the algebra, side by
side. Before every definition, show the problem it solves. Name the three modes in the brief:
each concept gets a picture (geometric), a computed example (arithmetic) and a statement of
what is true in general (structural). End each concept with what carries over to n
dimensions, because that is the part that is used later in the course.

Sources:
- "Teaching Linear Algebra: Must the Fog Always Roll In?", David Carlson, 1993, College
  Mathematics Journal 24(1); "Learning and Teaching Linear Algebra", Guershon Harel, 1989;
  both as summarised by the University of Maryland Physics Education Research Group,
  https://physics.umd.edu/perg/math/linalg.htm (read in full)
- Harel, slides on the necessity principle, https://archive.math.arizona.edu/ime/2007-08/0904_harel.pdf
  (search summary); Harel, 2000, "Three principles of learning and teaching mathematics", in
  Dorier (ed.), On the Teaching of Linear Algebra, Kluwer
- "The role of formalism in the teaching of the theory of vector spaces", Jean-Luc Dorier,
  1998, Linear Algebra and its Applications 275 (abstract); Dorier, "Teaching linear algebra at
  university", 2002, https://arxiv.org/abs/math/0305018
- Sierpinska, 2000, "On some aspects of students' thinking in linear algebra", in Dorier
  (ed.), 209 to 246 (secondary sources only)
- Stewart and Thomas, papers at https://merga.net.au (abstracts only)
- Lay, Linear Algebra and Its Applications, publisher's description of the approach (secondary)

### 2.3 Several pictures of one system: rows, columns, a machine

What it says. Strang's first lecture gives two pictures of the same system. The row picture:
each equation is a line or plane, and the solution is where they meet. The column picture:
the question is which amounts of the columns add up to the right-hand side. Researchers
describe three readings of Ax = b: a system of equations, a combination of columns, and a
transformation that sends x to b (Larson and Zandieh 2013, from memory). Students who are
good at row reduction often cannot say what the result means for the original system
(Zandieh and Andrews-Larson 2019; Smith and others).

How strong. Moderate for the difficulty; the three-readings framework is analysis, not an
experiment.

Rule for these posts. The first post uses the row picture. It shows the column picture once,
with the same numbers, as a preview, because the column picture is the one that works in any
number of dimensions and the one used later for span, rank and machine learning. Every result
of a procedure is read back into the original problem ("so the workshop makes 4 chairs and 2
tables").

Sources:
- MIT 18.06 Lecture 1, "The geometry of linear equations", Gilbert Strang,
  https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-1-the-geometry-of-linear-equations/
  (transcript excerpts)
- "Three interpretations of the matrix equation Ax = b", Christine Larson and Michelle
  Zandieh, 2013, For the Learning of Mathematics 33(2) (from memory; not retrieved)
- "Symbolizing while solving linear systems", Michelle Zandieh and Christine Andrews-Larson,
  2019, ZDM 51, 1183 to 1197, https://doi.org/10.1007/s11858-019-01083-3; and Smith, Lee,
  Zandieh and Andrews-Larson, https://par.nsf.gov/biblio/10359290 (secondary summaries)

---

## 3. Notation and symbols

### 3.1 People read notation with their eyes: layout carries meaning

What it says. Students apply algebra rules partly by visual pattern, reacting to how an
expression looks rather than to the rule it should follow (Kirshner and Awtry 2004). When the
spacing in an expression matched the order of operations, people judged it more accurately;
when spacing conflicted, they made more errors, even though spacing has no formal meaning
(Landy and Goldstone 2007, and a 2014 review).

How strong. Moderate: several experiments, with school students and adults.

Rule for these posts. Write every system with the unknowns aligned in columns, the same
unknown always in the same column, equals signs aligned, and a visible gap where a term is
missing. The matrix sits directly beside or under the system with its columns aligned to
the unknowns, so the reader sees that the matrix is the system with the letters removed.
Use the same layout in every post.

Sources:
- "Visual Salience of Algebraic Transformations", David Kirshner and Thomas Awtry, 2004,
  Journal for Research in Mathematics Education 35(4), 224 to 257, https://lchc.ucsd.edu/MCA/Paper/KA5formatted.pdf
  (abstract)
- "How abstract is symbolic thought?", David Landy and Robert Goldstone, 2007, Journal of
  Experimental Psychology: Learning, Memory, and Cognition 33(4), 720 to 733, https://gwern.net/doc/math/2007-landy.pdf
  (abstract); Jiang, Cooper and Alibali, 2014, review,
  https://alibali.psych.wisc.edu/wp-content/uploads/sites/371/2018/02/JiangCooperAlibali2014.pdf

### 3.2 A symbol arrives after the thing it names, one at a time, with its words

What it says. Harel found notation is a main source of difficulty in a first linear algebra
course. Practitioners agree on the order. Kalid Azad's ADEPT order is analogy, diagram,
example, plain-English description, then the technical description last; he compares
notation to sheet music, useful for sharing an idea but not where understanding starts.
Sanderson says never start with definitions. Pre-training (already in the skill) says to name
the parts before the process. Reading formulas aloud: "symbols and their voiced equivalents"
is treated as a reading subskill in school studies, but I found no controlled study showing
that writing a formula out in words improves learning.

How strong. Moderate for "notation is a barrier" and for the order; weak for reading aloud.

Rule for these posts. Introduce at most one or two new symbols per section, each after the
reader has seen what it stands for. The first time a formula appears, write under it how to
say it and what each part is: "A x = b, said 'A times x equals b': A holds the numbers that
multiply the unknowns, x lists the unknowns, b lists the right-hand sides." Keep a short
"symbols in this post" table at the top or bottom, so a reader who meets x_3 later can look
it up without searching.

Sources:
- Harel, 1989, as summarised at https://physics.umd.edu/perg/math/linalg.htm
- "ADEPT Method", Kalid Azad, Better Explained, https://betterexplained.com/articles/adept-method/
  (read in full; undated)
- Reading-subskill studies found through a search for verbalising symbols (dissertations at
  https://d.lib.msu.edu/etd/48814; weak and indirect)

### 3.3 Colour-coded equations

What it says. Colour that links a term in the text to the matching part of a picture improves
learning (Ozcelik 2009; Kalyuga, Chandler and Sweller 1999, from memory). Signalling helps
mainly readers with low prior knowledge (Richter and others 2016). For colour inside
equations, controlled evidence is thin: colour coding circuit materials improved learning and
lowered load in one engineering study; in a 2024 mechanics study students liked colour that
linked variables, verbal definitions and diagram parts, but only their opinions were
measured. The well-known coloured equations (Stuart Riffle's one-sentence Fourier transform,
Azad's "colorized equations") pair each coloured part of a formula with the same colour in a
plain sentence that says what it does. They have no outcome data. Azad rates them "4/5": the
reader still needs worked examples, and his most common feedback came from colour-blind readers.

How strong. Moderate for colour links between text and picture; weak for colour inside a
formula.

Rule for these posts. Give each unknown one colour, fixed for the post and for the series:
x1 always one colour, x2 another, x3 a third, in the equation, the matrix column and the
picture's axis or line label. Give each equation (row) its own mark in the row picture. Use
colour only where the reader must match the same thing in two places, at most three or four
colours, and always with a second cue (the label, the column position). Never colour a whole
formula for decoration. A coloured formula with a plain sentence under it is a good summary
at the end of a section, after the worked example, not in place of it.

Sources:
- Ozcelik and others, 2009, and Richter, Scheiter and Eitel, 2016: see `teaching-visuals.md`
- "Managing split-attention and redundancy in multimedia instruction", Slava Kalyuga, Paul
  Chandler, John Sweller, 1999, Applied Cognitive Psychology 13(4), 351 to 371 (contents from
  memory; the PDF could not be read)
- "The effect of color-coding on students' perception of learning in introductory mechanics",
  Thomas, Carr and Guo, 2024, https://arxiv.org/abs/2411.14605 (abstract; also cites the
  circuits study by Reisslein and others)
- "Colorized Math Equations", Kalid Azad, Better Explained, https://betterexplained.com/articles/colorized-math-equations/
  (read; undated, appendix dated 2017)
- Riffle's Fourier sentence, reproduced at https://adereth.github.io/blog/2013/11/29/colorful-equations/
  (the original post is lost)

### 3.4 Code as a second notation, for a reader who programs

What it says. Sussman and Wisdom wrote classical mechanics with formulas as runnable Scheme,
because traditional notation is ambiguous and "it is surprisingly easy to get the right answer
with fallacious reasoning". Klein's Coding the Matrix teaches linear algebra to computer
science students through Python and applications; reviewers split on whether the code helps or
distracts. Kun argues programmers already have the habits needed to read maths, once the
syntax is decoded. Learning to program transfers to other thinking skills, including
mathematics, with g = 0.49 overall (far transfer g = 0.47; Scherer and others 2019), but that
measures learning to program, not using code to learn maths. APOS courses had students build
maths concepts by writing programs in ISETL; I could not see their outcome data.

How strong. Weak as evidence for this use; strong as a fit to this reader, who reads Java and
canvas code daily.

Rule for these posts. Use code where a procedure has a loop or a choice in it, such as
elimination: after the step panels, give a short function (10 to 20 lines, JavaScript) whose
lines carry the same names as the panels ("pick a pivot", "clear below it"). A matrix is an
array of rows; a row operation is a function on two rows. The code comes after the picture and
the worked example, and it is never the only explanation. Also use code to remove ambiguity in
notation: "x_i" next to `x[i]` once, the first time.

Sources:
- Structure and Interpretation of Classical Mechanics, Gerald Sussman and Jack Wisdom, MIT
  Press, 2001 (preface as quoted in reviews; Wikipedia quote of Sussman)
- Coding the Matrix, Philip Klein, 2013, http://codingthematrix.com (reviews and syllabus)
- A Programmer's Introduction to Mathematics, Jeremy Kun, 2018; "Why there is no
  Hitchhiker's Guide to Mathematics for Programmers", 2013,
  https://jeremykun.com/2013/02/08/why-there-is-no-hitchhikers-guide-to-mathematics-for-programmers/
- "The cognitive benefits of learning computer programming: A meta-analysis of transfer
  effects", Ronny Scherer, Fazilat Siddiq, Bárbara Sánchez Viveros, 2019, Journal of
  Educational Psychology, https://nifu.brage.unit.no/nifu-xmlui/handle/11250/2639856 (abstract)
- Weller, Clark, Dubinsky and others, 2003, "Student performance and attitudes in courses
  based on APOS theory and the ACE teaching cycle" (title only)

---

## 4. Misconceptions in a first course on linear systems

What the research found.
- Students row-reduce systems with one solution well, but struggle to reduce and to interpret
  systems with no solution or infinitely many (Tatira 2023, undergraduates, APOS analysis).
- Students convert systems to augmented matrices and reduce them correctly, then cannot say
  what the result means for the original system (Zandieh and Andrews-Larson 2019; Smith and
  others).
- Solving systems with no solution or infinitely many solutions is less intuitive for students
  than the single-solution case (Smith and others).
- Students lean on the procedure and stay in the arithmetic mode (Sierpinska 2000; Carlson
  1993).
- A vector is first described as an arrow by most students; Hillel separates the arrow
  (geometric), the list of numbers (algebraic) and the element of a vector space (abstract),
  and students mix them (Hillel 2000; a least-squares teaching study).

Common in teaching practice, not measured in the studies I found (weak, but each is easy to
test with one question):
- A row of zeros means "no solution". It means one equation was redundant; only a row
  [0 0 ... 0 | c] with c not zero means no solution.
- Three equations in three unknowns always have exactly one solution. Counting equations
  replaces counting independent equations (rank).
- "No solution" means the lines or planes are parallel. Three planes can meet in pairs along
  three parallel lines, like the sides of a tent, with no point in all three, and no two of
  them parallel.
- "Infinitely many solutions" means any values work. They must lie on a line or plane, with
  some unknowns set by the others.
- "No solution" and "the solution is zero" are the same thing.
- Row operations change the answer. Each one replaces the system by one with the same
  solutions; that is why they are allowed, and multiplying a row by zero is not one of them.
- Linear means the graph is a straight line. In three unknowns a linear equation is a plane;
  the definition is about the form of the equation.

How good teachers confront them.
- Contrasting cases: the same procedure on systems that differ in one number (1.5).
- Non-examples next to examples (section 5).
- A prediction before the reveal, with a figure that shows the surprising case (the tent of
  three planes).
- Construct-an-example tasks: "write a system of three equations in three unknowns with no
  solution where no two planes are parallel". Smith and others built a task sequence around
  constructing systems with a given kind of solution set; Watson and Mason argue that asking
  learners to generate examples widens their sense of what is possible.
- Find-the-error items based on these exact mistakes (1.4).

Rule for these posts. The brief for each maths post lists the misconceptions for its topic.
Each one gets a figure, a contrasting pair or a question that would expose it, and the
equivalence check confirms that the post has it.

Sources:
- "Undergraduate students' conceptualization of elementary row operations in solving systems
  of linear equations", Benjamin Tatira, 2023, EURASIA Journal of Mathematics, Science and
  Technology Education 19(11), https://ejmste.com/article/undergraduate-students-conceptualization-of-elementary-row-operations-in-solving-systems-of-linear-13679
  (abstract)
- Zandieh and Andrews-Larson 2019 (above); "Constructing linear systems with particular kinds
  of solution sets", Smith, Lee, Zandieh, Andrews-Larson, https://par.nsf.gov/biblio/10359290
  (abstract)
- Hillel, 2000, "Modes of description and the problem of representation in linear algebra",
  in Dorier (ed.) (secondary); least-squares study, https://par.nsf.gov/servlets/purl/10359032
  (search summary)
- The row-of-zeros and parallel-planes items: teaching practice and flashcard sites, not
  research

---

## 5. Presenting a definition so it is understood

What it says. Learners hold a "concept image" (the examples, pictures and properties they
connect with a word) separately from the "concept definition". When they solve problems they
use the image, and the definition often goes unused or is forgotten (Vinner 1983; Tall and
Vinner 1981). Watson and Mason describe each learner's "example space" and recommend examples
chosen to show which features can vary and which cannot. Work on non-examples finds they are
studied far less than examples, though they mark the edge of a concept. Harel's necessity
principle (2.2) says the definition should answer a question the reader already has. The
self-explanation training in 1.3 (ask why each line is there) is the reading habit a
definition needs.

How strong. Moderate as a description of how learners think; weak as tested teaching
methods.

Rule for these posts. Present a formal definition in this order:
1. The question it answers ("which sets behave like arrows in the plane?").
2. Two or three examples, of different kinds (arrows, lists of numbers, and later functions).
3. For each condition, one non-example that fails only that condition, so the reader sees
   what the condition rules out. For closure under addition and scaling: the line y = x + 1
   fails, because scaling a point by 0 lands off the line; the first quadrant fails, because
   scaling by -1 leaves it; the points with whole-number coordinates fail, because scaling by
   one half leaves them.
4. The formal statement, each clause labelled with its plain meaning.
5. A sorting question: "which of these are vector spaces, and which condition fails?", with
   the answers hidden.

Sources:
- "Concept definition, concept image and the notion of function", Shlomo Vinner, 1983,
  International Journal of Mathematical Education in Science and Technology 14(3) (abstract
  summary); Tall and Vinner, 1981, Educational Studies in Mathematics 12 (from memory)
- Mathematics as a Constructive Activity: Learners Generating Examples, Anne Watson and John
  Mason, 2005 (secondary sources, for example https://www.academia.edu/79218816/The_structuring_of_personal_example_spaces)
- Uscanga and Cook on non-examples, https://pmc.ncbi.nlm.nih.gov/articles/PMC8986975
  (abstract)

---

## 6. What the best visual maths resources do, and what transfers to a phone page

- **3Blue1Brown, Essence of linear algebra (Sanderson).** Sets out to give the geometric
  meaning that computation-centred courses leave out: a matrix as a transformation of the
  whole plane, the determinant as the factor by which areas change. Keeps one colour per basis
  vector across the whole series (from memory). Transfers: one fixed colour per object across
  posts; the "what does this do to the whole plane" view for later posts on transformations.
- **Immersive Linear Algebra (Ström, Åström and Akenine-Möller, 2015 to 2020).** Planned to
  open each chapter with a simple concrete example worked through interactive figures. Some
  figures step through several states, and the caption changes with each state to say what
  happened. A reviewer's main complaint: no exercises. Transfers: a figure that steps through
  states with a caption per state (the site's step panels already do this); and add the
  exercises it lacks.
- **Interactive Linear Algebra (Margalit and Rabinoff).** Two chapters on systems: one
  algebraic, one geometric. Definitions are stated for R^n, pictures only for R^2 and R^3, and
  the text says so. A slider moves a point along the solution line by changing its parameter t.
  Transfers: a slider on the free parameter, which shows that "infinitely many solutions" is
  one line of points, each a valid answer.
- **Bret Victor, "Up and Down the Ladder of Abstraction" (2011).** Start with one concrete
  case, give the reader control of a parameter, then step up: show the behaviour for all
  values of the parameter at once, and let the reader step down to any single case. Transfers:
  under a demo with a slider, draw a strip over the slider's range that marks where the answer
  changes (one solution everywhere except at one value). That shows the whole family in one
  picture, which a slider alone does not.
- **Better Explained (Azad).** ADEPT order; coloured equations with a plain sentence. Transfers:
  the order, and the coloured summary sentence after the worked example (3.3).
- **Strang's lectures.** Row picture and column picture from the first day. Transfers: 2.3.
- **Lay's textbook.** Hard concepts introduced early in R^n and revisited throughout.
  Transfers: link back to the first post whenever rank or free variables return.
- **3D on a phone.** People who rotated a 3D object themselves did no better than people who
  watched the most informative views; what helped was seeing the right views, and many
  people who rotate do not find them (Keehner and others 2008). Transfers: for planes in 3D,
  show two or three chosen fixed views side by side, each labelled, before any free rotation.
  A rotation control is optional and comes after.

Sources:
- 3Blue1Brown, https://www.3blue1brown.com/topics/linear-algebra (series description)
- Immersive Linear Algebra, https://immersivemath.com/ila/; review at
  https://aperiodical.com/2020/06/review-immersive-linear-algebra/ (read via search summary)
- Interactive Linear Algebra, Dan Margalit and Joseph Rabinoff, section 1.1,
  https://textbooks.math.gatech.edu/ila/systems-of-eqns.html (read)
- "Up and Down the Ladder of Abstraction", Bret Victor, 2011, http://worrydream.com/LadderOfAbstraction/ (read)
- "Spatial Reasoning With External Visualizations: What Matters Is What You See, Not Whether
  You Interact", Mary Keehner, Mary Hegarty, Cheryl Cohen, Peter Khooshabeh, Daniel Montello,
  2008, Cognitive Science 32(7), 1099 to 1132 (abstract)

---

## 7. Practice in maths: interleaving and the kinds of question

What it says. In a preregistered randomised trial in 54 maths classes (787 students), mixing
problem types in practice raised scores on a later unannounced test from 38 to 61 percent
(d = 0.83). Only the order of the same problems changed. The authors explain that in
mixed practice the student must first decide which method fits, which blocked practice never
asks. Mixed practice took longer. This is larger than the general maths figure in Brunmair and
Richter (g = 0.34), probably because the problem types in the trial look alike but need
different methods.

How strong. Strong for school maths; the reason (choosing the method) applies directly here.

Rule for these posts. Test yourself mixes question kinds, and includes at least one where the
reader must first decide what kind of problem it is:
- **Which case is this?** Given only a reduced matrix or a picture, say one, none or
  infinitely many, and why.
- **Produce a number:** solve a small system.
- **Sketch:** draw two lines with no common point; draw three planes that meet in a line.
- **Find the error:** a worked reduction with one wrong step, based on a known misconception.
- **Build an example:** write a system with a given kind of solution set.
- **Back from earlier:** one question from an earlier post or week.

Sources:
- "A Randomized Controlled Trial of Interleaved Mathematics Practice", Doug Rohrer, Robert
  Dedrick, Marissa Hartwig, Chi-Ngai Cheung, 2020, Journal of Educational Psychology 112(1),
  40 to 52 (abstract and IES summary, https://ies.ed.gov/use-work/awards/efficacy-study-interleaved-mathematics-practice)
- Rohrer and Hartwig, "Spaced and interleaved mathematics practice",
  https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-spaced-and-interleaved-mathematics-practice-rohrer-hartwig.pdf
  (title only)

---

## 8. How much prose a maths explanation needs

What it says. Novices reading mathematics look at the formulas and skip the words around them
(Inglis and Alcock 2012); interview studies find students skip explanatory text and move on
without settling each step (Shepherd, Selden and Selden 2012, as cited). Text separated from
the maths it explains has to be held in mind while looking back and forth, which costs more
than it gives (1.1). Text that repeats what a figure already shows is a cost (`teaching-visuals.md`).
Some things a picture cannot carry: why a step is allowed, why a pattern must hold in every
case, and what happens beyond three dimensions (`figure-text-and-equivalence.md`, "What diagrams
are bad at").

How strong. Moderate, assembled from several lines of work.

Rule for these posts. The owner's report that "prose about maths teaches little" matches the
evidence about where the words sit and what they repeat; it is not evidence that words are
unneeded. Words go in three places only:
1. On the step: a short label naming what the step does and why (subgoal label, 1.1).
2. One or two sentences per figure saying what to notice.
3. Short paragraphs for the reasons no picture can show: why row operations keep the same
   solutions, why the last row decides the case in any number of unknowns.
No paragraph describes a calculation the panels already show. A section is mostly panels and
figures, with at most a few sentences of reasoning between them.

Sources: as cited in 1.1 and 1.3.

---

## Changes to the plan

The five-point plan, checked against this research.

1. **Every calculation drawn as step panels (one row operation per panel, change highlighted).
   Keep, and change two things.** The reason for each step must be written on the panel, on
   the arrow or next to the changed row (1.1); without that, worked examples can teach less
   than plain problems. Add backward fading across the post: one fully worked series, then
   series with the last steps left to the reader (1.2). Add one checkable "why is this step
   allowed" prompt per worked example, never open "explain" prompts (1.3).

2. **Algebra and its geometric picture side by side. Keep, with a direction.** Picture first
   for two and three unknowns, then the algebra (2.1, 2.2). Add a third view: code for any
   procedure with a loop (3.4). Each concept ends with what carries over to n unknowns, since
   the picture stops at three and the course needs n (2.2). Lay the system, the matrix and the
   picture out so matching parts line up, unknowns in fixed columns (3.1).

3. **Colour links between equation, matrix and picture. Keep, and narrow it.** Colour
   identifies one thing across places: one colour per unknown, fixed for the series, with a
   second cue every time (3.3). Do not colour for emphasis or decoration. A coloured formula
   with a plain sentence is a summary after the worked example, not the teaching itself. Needs
   the site class for coloured terms that gap-review already flagged.

4. **Live canvas demos. Keep, fewer and sharper.** One demo per post where a parameter changes
   the case (a coefficient slider for two lines; a slider on the free parameter t). Under the
   slider, a strip that shows the answer for the whole range (6, Victor). For 3D, show chosen
   fixed views side by side first; rotation only as an extra (6, Keehner). The static figures
   must teach all three cases without the demo.

5. **The reader works before reading. Keep, and specify the kinds of work.** Questions before
   answers, partly worked examples and hidden answers all hold. Add: Test yourself mixes kinds
   and includes "which case is this?", find-the-error based on a known misconception, and
   build-an-example items (7, 4). Errors to find come after correct examples, never before
   (1.4).

Add two points the plan does not have:
- **6. Misconceptions are listed in the brief**, and each has a figure, a contrasting pair or a
  question that exposes it (4).
- **7. Definitions follow a fixed shape**: the question, examples, one non-example per
  condition, the formal statement with labelled clauses, a sorting question (5). This matters
  from week 2 (vector spaces, groups, fields).

---

## Rules for the writer's brief

Paste into the brief for a maths post:

1. Open with a concrete problem whose structure is the maths; keep the same numbers from story to table to equations to matrix, and show each move as a mapping.
2. Picture first for two and three unknowns, then the algebra beside it; end each idea with what still holds for n unknowns.
3. Every calculation is step panels, one operation each, with the reason written on the panel itself (on the arrow or next to the changed row), never in a paragraph.
4. Fade backwards: one fully worked example, then one or two with the last steps left to the reader (answers hidden), then a whole problem in Test yourself.
5. At most one prompt per worked example, asking why one specific step is allowed, with a short hidden answer. No open "explain this" prompts.
6. To tell cases apart, run the same procedure on systems that differ in one number, aligned so matching steps line up, and ask where the difference first shows.
7. Write systems with each unknown in a fixed column and equals signs aligned; put the matrix beside the system so its columns line up with the unknowns.
8. A symbol appears only after the reader has seen what it names, at most two new ones per section, each with how to say it and what each part is; list the post's symbols in one table.
9. One colour per unknown, the same in equation, matrix and picture, for the whole series; always with a label as well; no decorative colour.
10. For any procedure with a loop, add a short JavaScript function after the panels, its lines named like the panels.
11. List the topic's known misconceptions; each gets a figure, a contrasting pair or a question that exposes it.
12. A definition comes as: the question it answers, examples, one non-example per condition, the formal statement with clauses labelled, a sorting question.
13. Prose only for labels on steps, one or two sentences per figure, and reasons no picture can show; never describe a calculation the panels show.
14. 3D: two or three chosen fixed views side by side, labelled; a demo has one job, a slider on what changes the case, and a strip showing the answer across its range.
15. Test yourself mixes kinds: which case is this, a number, a sketch, find the error, build an example, one question from an earlier post.

---

## Applied to the first post

Topic: systems of linear equations and their three cases, from the furniture modelling
problem, through two lines (meeting, parallel, the same line) and planes in 3D, to why the
pictures stop working past three unknowns. Row operations and echelon form belong to the next
post; this one ends where they become necessary.

**Opening: the furniture problem as a question (concreteness fading, prequestion, necessity).**
State the workshop problem with its numbers in two or three sentences: each chair and each
table uses a fixed amount of wood and of labour, and the workshop has a fixed amount of each.
Ask the reader before anything else: can you use up exactly all the wood and all the labour,
and how many of each would that be? Show the data as a small table with the same numbers.
Keep the story thin: no prices, no names, only what becomes the maths. This gives the reader a
need for a method (Harel) and a question to answer before the reveal (gap-review 1.2).

**Section 1: from the table to equations (fading, notation).** Step panels that map the
table to two equations: the chairs column becomes c, then x1; the wood row becomes the first
equation. Introduce x1 and x2 here, one at a time, with how to say them and the colour each
keeps for the series. Then define "linear" by the form of the equation: each unknown is only
multiplied by a number, and the terms are added. Show examples and non-examples side by side
(3x1 + 2x2 = 12 against x1 x2 = 12, x1 squared, 1 over x1), with the reason each non-example
fails. One sentence warns that "linear" is about the form, not about a straight line, because
in three unknowns it gives a plane.

**Section 2: one equation is a line; two equations are two lines (picture first).** The first
equation as a line, with two or three points on it checked against the equation, so the
reader sees that the line is all the answers to that one equation. Add the second line; the
crossing point is the answer to both. Read it back: "4 chairs and 2 tables". Each line carries
its equation as a label in the line's own mark; the numbers on the point are coloured by
unknown.

**Section 3: the three cases (contrasting cases, small multiples, prediction, demo).** First
ask: "Change one number in the second equation so that there is no answer. Which number, and
what does the picture do?" Then three panels side by side or stacked with the same axes: lines
that cross, parallel lines, the same line. Under each, the two equations with the one number
that differs highlighted, and the algebra signature, worked by elimination in two or three
steps, aligned across the three panels: x2 = 2; 0 = 5; 0 = 0. This is the contrasting pair the
three cases need: the last line of the algebra tells the case. Then the one demo: sliders on
the second line's coefficients, colour-matched to the line, with a strip beneath one slider
that marks the single value where the case changes. A slider on t for the infinite case shows
that every point on the line is an answer, written as (t, 6 - 1.5 t) or similar, so that
"infinitely many" becomes one line of answers and not "anything works". The static panels
must already teach all three cases.

**Section 4: three unknowns, planes in 3D (fixed views, misconception).** One equation in
three unknowns is a plane: one figure. Then the cases as small multiples, each drawn from a
chosen viewpoint and labelled: three planes meeting at a point; meeting along a line, like
pages of an open book; two parallel planes (no answer); three planes that meet in pairs along
three parallel lines, like a tent (no answer, and no two planes parallel). Before the tent
panel, ask: "Can three planes have no common point if no two of them are parallel?" The tent
corrects the misconception that "no solution" means parallel. A rotation demo is optional and
comes after the fixed views.

**Section 5: why the pictures stop, and what keeps working (structural mode, what carries
over).** A short reasoned paragraph, the place where prose is needed: with four unknowns each
equation describes a three-dimensional flat object inside four dimensions, which cannot be
drawn. What still works is the algebra: reduce the system, and the last rows say which case
it is, in any number of unknowns. One panel shows a 4-unknown system reduced to a final row of
the form 0 = 5. Name what the next post brings: a mechanical way to do this reduction for any
system (row operations, echelon form), and the count (rank and free variables) that tells the
case without a picture. Optionally, one preview panel of the column picture with the
furniture numbers: "which amounts of the chair column and the table column add up to the
wood and labour we have?", since that question has the same meaning in any dimension (2.3).
This is the owner's call.

**Section 6: the same thing in code (optional for this post).** If included: a few lines that
store the system as an array of rows and check a proposed answer by substituting it into each
row. Elimination code belongs in the next post.

**Test yourself (interleaved, hidden answers).** Five or six items:
- Which case: three given pairs of equations, without pictures; say one, none or infinitely
  many, and how you know.
- Number: solve a new 2 by 2 system and read the answer back into a furniture sentence.
- Sketch: draw three planes with exactly a line of common points.
- Find the error: "the reduction ended with a row 0 = 0, so the system has no solution". One
  step of the reasoning is wrong; which, and why?
- Build an example: write three equations in three unknowns with no solution where no two
  planes are parallel.
- From earlier: one question from a previous post (for example, from the week 4 machine
  learning posts: the closed form solves a system of linear equations; for a linear model with
  three weights and no bias term, how many equations and unknowns does that system have?).

Misconceptions this post must expose (check in the equivalence check): a row 0 = 0 means no
solution; no solution means parallel; infinitely many means any values; three equations in
three unknowns always give one answer; linear means a straight line.

---

## What I could not verify

- Full texts were not read for Tarmizi and Sweller 1988, Atkinson and others 2003, Bisra and
  others 2018, Barbieri and others 2023, Booth and others 2013, Rittle-Johnson and Star 2009,
  Fyfe and others 2014, McNeil and Fyfe 2012, Kokkonen and Schalk 2021, Kirshner and Awtry
  2004, Landy and Goldstone 2007, Keehner and others 2008, Rohrer and others 2020, Tatira
  2023, Zandieh and Andrews-Larson 2019 and Scherer and others 2019. Numbers come from
  abstracts or reliable summaries.
- From memory, not retrieved: Larson and Zandieh 2013 (three readings of Ax = b); the content
  of Kalyuga, Chandler and Sweller 1999 (the PDF could not be decoded); Tall and Vinner 1981;
  3Blue1Brown's fixed colours for basis vectors.
- Sierpinska 2000, Hillel 2000, Harel 2000 and Dorier 2000 are described through secondary
  sources. Lay's approach comes from publisher descriptions of the preface.
- I found no controlled study on writing formulas out in words, on colour inside equations in
  pure mathematics, or on using code to teach linear algebra to programmers. The rules on
  those points rest on related evidence and on practice.
- The misconceptions marked "teaching practice" were not measured in any study I found.
- How self-explanation prompts and worked examples combine is unsettled; the reconciliation in
  1.3 is my reading of conflicting results.
