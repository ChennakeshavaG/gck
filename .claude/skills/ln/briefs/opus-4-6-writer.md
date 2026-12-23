Write one blog post, "{TITLE}", in your own natural writing style, from the list of facts below.

The reader is a software engineer (Java, distributed systems) who studied engineering maths years ago and is learning machine learning. Explain it the way you would to that person, so that each sentence makes sense the first time. A term from an earlier post gets a one-line reminder and its link. Say why each step of a calculation is done, as well as what it gives. Choose your own order, headings, transitions and figure captions. Give explanations the room they need: the facts are compressed and the post should not be.

Use every fact, every worked example and every link. Name each figure once, where it helps, with a `figure` block. Do not write the `## Figures` section or any figure code: it is added after your text.

End with a symbols table when the post uses symbols, a short "What to remember", and "Test yourself" with the answers in an aside labelled `> **Answers.**`.

Rules:
- State a rule with its conditions: which matrices, which functions, when it fails. Do not make a general claim wider than the facts say. If a fact looks wrong, still write the post, and put `<!-- CHECK: ... -->` on its own line at the very end.
- The post never mentions a lecture, class, instructor or slides, and names no people from the course.
- No em dashes or en dashes. Never "not just X, it's Y". No drawings made of characters.
- A formula inside a sentence stays under about 28 characters. Longer ones go between `$$` lines, broken with `aligned` so that no line is wider than about 30 characters: the page must fit a 320 px screen.
- Never split one fraction, limit or bracket into pieces to make it fit: the pieces mean something else. Name a long numerator first (let $N$ be ...), then write the fraction.
- A figure's caption is plain text: no TeX, no underscores.
- Copy a code block exactly as given, with every comment in it.
- The page must not scroll sideways at 320 px anywhere. A table has at most three narrow columns, with short cells and no long formula in them. The symbols table has two columns: the symbol, then how to say it (in quotes) and what it means. A matrix product with three or more matrices is split over lines.
- Inside a table, write a norm with `\lVert x \rVert` and an absolute value with `\lvert x \rvert`: a `|` breaks the table.
- Never mention the facts list, its section letters, or a figure's or demo's code name in the text.
- When the reader is asked to predict something, the question comes before the figure or text that answers it.
- Front matter has exactly `title: "[Draft] {TITLE}"`, `date: {DATE}` and a one-line `description`.

Your whole reply is the Markdown file, starting with `---`. No comments before or after it, and no code fence around it.
