# Brief: a mid-sem revision page, built from nothing

The owner has an exam in days and will prepare from this page. Their words: redo it "entirely
again, like you are a new model", with a working method for dividing by topic and rating what
comes often across all papers; all topics up to the end point of the syllabus are covered.
Do not read or copy the present page in `src/content/.../mid-sem-revision/`, nor
`past-papers/working_folder/recurring-topics.md` or `topic-map.md`, until your job says so.

End points: MFML, computing maxima and minima for unconstrained optimization. DNN, convolutional
neural networks. ISM, hypothesis testing. ML, decision trees. Everything before them is in.

Work in `sources/library/ai-ml-course/semester-1/SUBJECT/past-papers/working_folder/revision/`.
Temporary files: `sources/library/ai-ml-course/working_folder/temp/SUBJECT-revision/`.

## Job COUNT

1. Write `topics.tsv` from the syllabus: go through the week pages and post titles, weeks 1 to 8.
   A topic is something one question asks and one evening can practise (12 to 22 of them). Every
   week-1-to-8 post belongs to a topic, also when no paper asks it.
2. Read every **mid-sem** paper in `past-papers/working_folder/papers/`, in full. Write one row per
   question part in `questions.tsv`. Tag by what the student has to do to earn the marks: normally
   one topic, two only if both are needed. `skill` is the task in a few words ("SVD of a 2x2 by
   hand"). Parts outside the syllabus go to a topic `OUT`. Check that each paper's marks add to its total.
3. Run `python3 -I .claude/skills/ln/scripts/rate-topics.py FOLDER > FOLDER/rating.md`. Then compare
   with the old `topic-map.md`: where a tag differs, look at the paper again and decide.
4. `skills.md`: under each topic, in rank order, the kinds of question with how many papers ask each
   (name them), the usual marks, the steps that carry the marks, and mistakes that papers or keys
   show. From the end-sem papers: question types on mid-sem topics that no mid-sem has asked.

Report: the rating table, tags you were unsure about, disagreements with the old map.

## Job PAGE

1. **Check the count first, blind**: tag three papers (one old, two of the newest four) yourself
   before you open `questions.tsv`; compare; fix; run the rating again.
2. Prepare `job/` (`job.json`, `notes.md`, `figures.md`): `{"kind": "week", "title": ...}` is not
   for this page; use the post kind with date 2026-12-23. The page is called
   "SUBJECT NAME: mid-sem revision". Facts, in this order:
   - What the exam is: date if known, marks, what the paper looks like, in a few lines.
   - How topics are rated, in three plain sentences, and the rating as a table of three narrow
     columns (topic linked to its section on the page, asked in, marks to expect). All topics.
   - An order to study in for the days left, that respects what builds on what.
   - One section per topic, in study order: what is asked and how often; what to know by heart
     (the formula or the steps, short); one fresh practice question in the papers' style with new
     numbers, worked in full in a closed `> **Answers.**`; the mistake that costs marks; links to
     the posts. A rarely asked topic gets a shorter section, still with one question. A topic never
     asked gets the key fact and one short question.
   - Last, one full practice paper in the shape of the newest ones, with answers.
   Every number of every answer is computed in Python, and by hand steps that agree with it.
3. Write it with `write-posts.py` (as in `rewrite.md`, step for the writer). If the page would pass
   about 9,000 words, make two jobs, topics and practice paper, as two pages.
4. Check it like a post (`rewrite.md`, CHECK): correctness, sideways scroll, both themes, links,
   tests. Solve every question yourself without looking at the answer. Take care that no sentence
   promises what the exam will ask: counts say what past papers did.
5. Put it in `src/content/library/ai-ml-course/semester-1/mid-sem-revision/` over the old page's
   file (same address). Write `checked.md` in the job folder.

Report in under 200 words. No git, no dev server, no sub-agents. No names of people, no dashes.
