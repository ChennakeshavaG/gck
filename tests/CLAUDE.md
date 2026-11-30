# Tests

`npm test` runs everything in about 15 seconds. It must pass before a commit.

## What is here

- `markdown.test.mjs`: the marker, figures, maths and demo blocks, checked directly. Instant.
- `site.test.mjs`: builds small sample sites from `fixtures/` and reads the result.
  - `fixtures/ok/` holds one of every structure case. The test checks which pages exist,
    what each lists and in what order, counts, the path above a title, Previous and Next,
    drafts, future dates, and that every link leads somewhere.
  - Each `fixtures/fail-.../` holds one mistake. The build must stop with the right message.
  - The last test builds the real site and follows every link in it.

The samples are built as if on 15 June 2026, so "future-dated" means the same thing
whenever the tests run. The real site is built as of today.

## When to add a test

- A rule changes or a new one is added: a case in `fixtures/ok/` and an assertion.
- A bug is fixed: a test that fails without the fix.
- A new mistake should stop the build: a `fixtures/fail-.../` folder and a line in `MISTAKES`.

## What the tests cannot see

How a page looks. Anything visual is checked in a browser at phone width, in both themes.
