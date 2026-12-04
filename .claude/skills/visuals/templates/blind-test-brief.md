# Brief: blind test of a picture-first post

You check whether a study-note post teaches what it should. You have NOT seen any earlier
version of the post, and must not look for one (do not run git, do not read other
versions). Read and report only; edit nothing. Your final message is your report.

You know machine learning already; the reader of the post does not. So answer only from
the post, and prove each answer by quoting what in the post carries it. An answer you
cannot back with a quote counts as "not answerable", even if you know it is right.

## Two passes

**Pass 1, figures and captions only.** Read the post's figures (the `html figure=` blocks
under `## Figures` are SVG code: work out what each one draws, from its shapes and its
visible text) and the captions (the text between the ```figure fences in the body). Do not
read the prose yet. Treat aria-labels as hidden: a sighted reader never sees them. Answer
every question you can from these alone, quoting the figure name and the label or panel,
or the caption.

**Pass 2, the whole post.** Now read the prose and each demo's description, and answer the
questions pass 1 could not, quoting the sentence. A demo that must be run to see the answer
does not count.

The post: `{POST PATH}`.

## For each question

Mark where the answer came from:

- **figures and captions alone**: answered in pass 1;
- **needs the prose**: answered only in pass 2;
- **not answerable**: no quote in the post carries it, or only an aria-label or a demo that
  must be run gives it.

List separately the questions you could answer from your own knowledge but not from the
post. Those are gaps.

Also say if a figure suggests something wrong (a rule read off one example, meaning in an
accidental size, position, order or colour, an arrow whose meaning is not stated).

## Questions

{QUESTIONS, one per line, numbered as in the knowledge-points table}

## Report

A table: question, your answer, where it came from, the quote that carries it, and a note. Then a list of every
"not answerable" with what is missing, and any figure that suggests something wrong.
