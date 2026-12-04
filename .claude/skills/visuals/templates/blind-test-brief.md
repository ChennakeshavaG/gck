# Brief: blind test of a picture-first post

You check whether a study-note post teaches what it should. You have NOT seen any earlier
version of the post, and must not look for one (do not run git, do not read other
versions). Read and report only; edit nothing. Your final message is your report.

## Read

1. The post: `{POST PATH}`. Read the text, every figure (the `html figure=` blocks under
   `## Figures` are SVG code: work out what each one draws), each caption, and each demo's
   description. Treat aria-labels as hidden: a sighted reader never sees them.
2. The questions, below.

## For each question

Answer it from the post, then mark where the answer came from:

- **figures and captions alone**: the drawings and their captions are enough;
- **needs the prose**: the sentences around the figures are needed;
- **not answerable**: the post does not let a reader answer it, or only an aria-label or a
  demo that must be run gives the answer.

Also say if a figure suggests something wrong (a rule read off one example, meaning in an
accidental size, position, order or colour, an arrow whose meaning is not stated).

## Questions

{QUESTIONS, one per line, numbered as in the knowledge-points table}

## Report

A table: question, your answer, where it came from, and a note. Then a list of every
"not answerable" with what is missing, and any figure that suggests something wrong.
