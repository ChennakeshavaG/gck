# Facts for "Systems of linear equations: none, one or infinitely many solutions"

Fragments on purpose: facts only, no wording to reuse. All numbers exact.

## Links (full addresses, use each once or more)
- linear equation, line, plane, hyperplane, the line $x + 2y = 4$: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/
- a system as a matrix, elimination as a fixed procedure, three row operations: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/
- rank, telling the three cases apart without a picture: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/
- closed form solution of linear regression, a system with one equation per parameter: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/
- same, derived in full, the values that come closest: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/11-the-closed-form-derived-in-full/

## What problem this solves
- several linear conditions on the same unknowns, all to hold at once: which values work, if any
- machine learning: fitting linear regression by its closed form = one equation per parameter, solved together (link: closed form)
- three possible outcomes only: exactly one solution, none, infinitely many
- two or three unknowns: outcomes drawn as lines, planes. fifty unknowns: only the algebra left

## From a problem to equations. Figures `kits`, `model`
- furniture company, three kits: basic chair, table, cabinet. four resources: wood, labour, machine time, shipping. machine time limited: a machine cannot run without stopping
- fixed stock of each, to be used up exactly. wanted: how many kits of each kind. reader's own try first
- `kits`, the table, per kit chair / table / cabinet, then stock: wood 1, 2, 1, 9; labour 2, 1, 1, 8; machine time 1, 1, 2, 7; shipping 3, 1, 2, 11
- step 1, name the unknowns: $x_1$ chair kits, $x_2$ table kits, $x_3$ cabinet kits. said "x one" and so on. small number = label only, like an array index: $x_1$ is `x[0]` in code
- step 2, one equation per row. wood: one chair kit uses 1, so $x_1$ kits use $1 \cdot x_1$; tables $2x_2$; cabinets $1 \cdot x_3$; total used = stock, 9
- `model`: both steps, for the wood row
- all four, wood, labour, machine time, shipping, own block, each unknown in its own column:

$$
\begin{alignedat}{4}
x_1 &{}+{}& 2x_2 &{}+{}& x_3 &{}={}& 9 \\
2x_1 &{}+{}& x_2 &{}+{}& x_3 &{}={}& 8 \\
x_1 &{}+{}& x_2 &{}+{}& 2x_3 &{}={}& 7 \\
3x_1 &{}+{}& x_2 &{}+{}& 2x_3 &{}={}& 11
\end{alignedat}
$$

- each one linear: every unknown at power 1, times a number only, terms added (link: linear equations)
- system of linear equations: a set of linear equations in the same unknowns, all to hold together
- solution: one value for each unknown, making every equation true at once. one equation failing -> not a solution
- mathematical modelling: turning a situation into equations
- deeper: stock allowed to be left over -> different question, which mix earns most, an optimization problem, later in the course
- answer to this system comes later in the post; method first with two unknowns, where it can be drawn

## Two lines crossing once. Figure `elim`
- two unknowns $x$, $y$; coefficients not both zero -> equation draws a line, all points $(x, y)$ that make it true (link: lines)
- point on both lines makes both equations true. so crossing point = solution of the pair
- pair: $x - 2y = 4$, $x + 2y = 2$. reader's own try first: where do they cross?
- add the two: $-2y$ and $+2y$ cancel, $2x = 6$, $x = 3$
- put $x = 3$ into $x + 2y = 2$: $3 + 2y = 2$, $y = -\tfrac12$
- solution $(3, -\tfrac12)$. check in the other: $3 - 2(-\tfrac12) = 3 + 1 = 4$
- `elim`: three panels, equations beside the picture. 1 the two lines. 2 adding gives the vertical line $x = 3$ through the crossing point. 3 putting back gives the horizontal line $y = -\tfrac12$ through the same point
- elimination: removing an unknown by adding or subtracting equations, or multiples of them
- why the solution survives: keep one equation, swap the other for the sum. new pair true at exactly the same points as the old pair (the swapped one comes back by subtracting). new equation alone: true along a whole line, not only at the crossing point
- condition when multiples are used: the equation being swapped out must not be multiplied by 0
- question for the reader: why may two equations be added? answer, closed aside: at the solution, left side = right side in each; equal amounts added to equal amounts stay equal; so the sum is true there too

## Parallel lines; one line twice. Figures `three`, `oneline`
- keep $x + 2y = 4$, change only the second. reader tries elimination on all three before the figure
- second $x - 2y = 0$: eq 2 minus eq 1 gives $-4y = -4$, $y = 1$, $x = 2$. cross at $(2, 1)$
- second $x + 2y = 6$: eq 2 minus eq 1 gives $0 = 2$. both unknowns gone, false for every $x$, $y$ -> no point on both, parallel, no solution. same left side cannot be 4 and 6
- second $2x + 4y = 8$: eq 2 minus 2 times eq 1 gives $0 = 0$. true for every $x$, $y$ -> second adds no condition, it is the first times 2. same line, every point of it a solution, infinitely many
- `three`: the three pairs in three panels, picture and what elimination leaves
- both unknowns cancel in the last two; what is left on the right decides
- $\nexists$, said "there does not exist": used for "no solution exists". crossed-out $\exists$, backwards E, "there exists"
- infinitely many is not "any values". solutions = points of that one line: choose $x$, then $y = (4 - x)/2$ fixed
- `oneline`: $(-2, 3)$, $(0, 2)$, $(2, 1)$, $(4, 0)$ on the line, all solve both. $(2, 3)$ off it: $x + 2y = 2 + 6 = 8$, not 4, solves neither
- telling cases by looking, for a pair in two unknowns where each equation really draws a line:
  - left sides not multiples of each other -> cross at exactly one point
  - left side a multiple, right side the same multiple -> one line
  - left side a multiple, right side not -> parallel

## Demo `lines`
- fixed line $x + 2y = 4$, white, solid. moving line $x + by = c$, orange, dashed. sliders $b$ from $-3$ to 3 in halves, $c$ from 0 to 8 in ones
- under the plot: what second minus first leaves, $(b - 2)y = c - 4$, and which case
- strip under each slider: the case at every stop of that slider, the other held where it is. blue one point, dashed grey none, thick white same line
- start $b = -2$, $c = 4$: cross at $(4, 0)$
- to try: with $c = 4$, find the $b$ where the single crossing point goes. $b = 2$, the two lines become one line. then move $c$ off 4: parallel, no point
- $b$ not 2: one point for every $c$, sometimes off the plot
- place: after the rule for telling the cases by looking

## Three unknowns: planes. Figures `plane`, `book`
- linear equation in three unknowns, coefficients not all zero: flat plane in space, all points $(x_1, x_2, x_3)$ that make it true (link: planes)
- "linear" names the form of the equation, not a straight line: two unknowns line, three unknowns plane
- `plane`: $x_1 + x_2 + x_3 = 3$, corners on the axes $(3, 0, 0)$, $(0, 3, 0)$, $(0, 0, 3)$. $(1, 1, 1)$ on it: $1 + 1 + 1 = 3$. triangle = part with no negative unknown; plane goes on past it
- two planes, not parallel: meet along a straight line. every point of it solves both equations
- `book`: open book, two pages = two planes, spine = shared line
- so two equations in three unknowns (each a plane): none (parallel, separate planes), or infinitely many (a line; or a whole plane if both equations give the same plane). never exactly one

## Does every system have a solution? Figures `third`, `tent`, `edge`
- no. one, none or infinitely many, for any number of unknowns
- never exactly two, reason: two different points on a line/plane/hyperplane -> whole straight line through them on it too. true for every equation, so two solutions give a whole line of solutions
- two planes parallel (or the same): left side of one a multiple of the other's
- system, own block, unknowns in columns:

$$
\begin{alignedat}{4}
x_1 &{}+{}& x_2 &{}+{}& x_3 &{}={}& 3 \\
x_1 &{}-{}& x_2 &{}+{}& 2x_3 &{}={}& 2 \\
2x_1 & & &{}+{}& 3x_3 &{}={}& 1
\end{alignedat}
$$

- left sides $(1, 1, 1)$, $(1, -1, 2)$, $(2, 0, 3)$: none a multiple of another, no two planes parallel
- question for the reader, before the working: can three planes have no common point when no two are parallel?
- eq 1 plus eq 2: $2x_1 + 3x_3 = 5$. eq 3: $2x_1 + 3x_3 = 1$. one amount, two values. subtract: $0 = 4$. no solution. everyday: a price cannot be five lakh rupees and one lakh rupees (1 lakh = 100,000)
- `third`: same first two equations, sum always $2x_1 + 3x_3 = 5$; three choices of third equation. $x_2 + x_3 = 2$ -> one point $(1, 1, 1)$, worked in the next part. $2x_1 + 3x_3 = 1$ -> $0 = 4$, no point. $2x_1 + 3x_3 = 5$ -> $0 = 0$, a whole line
- three equations in three unknowns each time, three different outcomes. number of equations alone does not decide; what elimination leaves decides
- `tent`: the middle system. each pair of planes meets in a line: ridge and two bottom edges of a tent. three lines parallel, never meet, no point on all three. planes go on past the drawn part
- deeper, why parallel: all three lines along $(3, -1, -2)$. moving by it from any point adds to the left sides $3 - 1 - 2 = 0$, $3 + 1 - 4 = 0$, $6 + 0 - 6 = 0$. nothing changes, so a point on a plane stays on it. every plane contains this direction. cause: third left side = sum of the first two
- `edge`: planes seen edge on, each looks like a line. three through one point: a shared line seen end on, many solutions. triangle: tent, none. two parallel cut by a third: none
- three planes, no common point, two ways only: at least two of them parallel and separate; or no two parallel, pairs meeting in three parallel lines

## One solution in three dimensions. Figures `uniq`, `corner`
- change the third equation to $x_2 + x_3 = 2$. eq 1 and eq 2 as before
- step 1, eq 1 minus eq 2: $x_1$ cancels, $2x_2 - x_3 = 1$. reason: eq 3 has no $x_1$, so now two equations in $x_2$, $x_3$
- step 2, add eq 3: $x_3$ cancels, $3x_2 = 3$, $x_2 = 1$
- step 3, into eq 3: $1 + x_3 = 2$, $x_3 = 1$
- step 4, both into eq 1: $x_1 + 1 + 1 = 3$, $x_1 = 1$
- solution $(1, 1, 1)$. check: $1 + 1 + 1 = 3$; $1 - 1 + 2 = 2$; $1 + 1 = 2$
- `uniq`: these four steps, one per panel
- other order, same answer: eq 1 minus eq 3 gives $x_1 = 1$ at once
- question for the reader: in step 3 $x_2 = 1$ goes into original eq 3, not the new equation from step 1. why allowed? answer, closed aside: solution makes every equation true, the originals and all made from them; any that still holds $x_3$ gives the same value. the new one: $2 - x_3 = 1$, $x_3 = 1$ too
- `corner`: sketch, two walls and a floor, pairs meet in three lines, lines run into one corner $(1, 1, 1)$. real planes lean; they meet the same way
- each pair of equations alone: a whole line of solutions. only the corner on all three

## Back to the furniture kits. Figures `solve`, `check`
- use three of the four: wood, labour, machine time
- labour minus 2 times wood: $-3x_2 - x_3 = -10$. removes $x_1$
- machine minus wood: $-x_2 + x_3 = -2$. removes $x_1$
- `solve`: these two steps done, last one left for the reader: add the two, then $x_2$, $x_3$, $x_1$
- answer, closed aside right after `solve`: $-4x_2 = -12$, $x_2 = 3$. $-3 + x_3 = -2$, $x_3 = 1$. wood: $x_1 + 6 + 1 = 9$, $x_1 = 2$. 2 chair kits, 3 table kits, 1 cabinet kit
- shipping not used yet, so must be checked: $6 + 3 + 2 = 11$, fits
- `check`: $(2, 3, 1)$ in all four rows: $2 + 6 + 1 = 9$; $4 + 3 + 1 = 8$; $2 + 3 + 2 = 7$; $6 + 3 + 2 = 11$
- four equations, three unknowns: usually no solution. here three of them already fix the answer, fourth holds only if its numbers fit. chosen here to fit: any shipping stock other than 11 -> no solution
- same check in code, a loop over the rows, in full:

```js
// A system is an array of rows: the coefficients, then the right side.
const furniture = [
  [1, 2, 1, 9],   // wood
  [2, 1, 1, 8],   // labour
  [1, 1, 2, 7],   // machine time
  [3, 1, 2, 11],  // shipping
];

// x solves the system only if every row adds up to its right side.
function solves(system, x) {
  return system.every(row => {
    const left = x.reduce((sum, xi, i) => sum + row[i] * xi, 0);
    return left === row[x.length];
  });
}

solves(furniture, [2, 3, 1]); // true
solves(furniture, [3, 2, 1]); // false: the wood row gives 8, not 9
```

- `===` fine here, whole numbers. with decimals, rounding: compare within a small tolerance
- measured data, more equations than unknowns: almost never all agree, no exact solution. linear regression: values that come closest, smallest total squared error (link: derived in full)

## The three cases again. Figures `again`, `againsteps`
- three pairs in $x_1$, $x_2$, reader names each case first. own block, labelled A, B, C:
  - A: $2x_1 - 4x_2 = 1$, $4x_1 + 4x_2 = 5$
  - B: $4x_1 + 4x_2 = 5$, $4x_1 + 4x_2 = 5$
  - C: $4x_1 + 4x_2 = 5$, $x_1 + x_2 = 10$
- A: add, $x_2$ cancels, $6x_1 = 6$, $x_1 = 1$. first: $2 - 4x_2 = 1$, $x_2 = \tfrac14$. one solution $(1, \tfrac14)$. check in the second: $4 + 1 = 5$
- B: same equation twice, one line, every point of it a solution
- C: first divided by 4, $x_1 + x_2 = \tfrac54$. second says 10. one sum, two values: parallel, none
- `again`: the three pairs drawn, axes $x_1$, $x_2$. dashed line = $4x_1 + 4x_2 = 5$ in all three. C at a smaller scale
- `againsteps`: working for A and C, one step per row

## Where pictures stop. Figure `four`
- one linear equation in fifty unknowns, own block, broken over lines: $a_1x_1 + a_2x_2 + \dots + a_{50}x_{50} = b_1$. $a_1$ to $a_{50}$, $b_1$ fixed numbers, $a$'s not all zero
- draws a hyperplane: the flat shape of one linear equation, four or more unknowns here (link: hyperplanes). space of fifty dimensions. nothing past three can be drawn
- elimination: no picture needed, same steps for any number of unknowns
- signs, any number of unknowns:
  - $0 = c$, $c$ not zero: no solution
  - $0 = 0$: one equation added nothing new, can be made from the others. alone does not settle the case; another equation may still give $0 = c$, or every unknown may still be fixed
  - reduced as far as it goes, no $0 = c$: every unknown fixed -> one solution; some unknown free (any value, the others follow) -> infinitely many
- `four`: $x_1 + x_2 + x_3 + x_4 = 4$, $x_1 - x_2 + x_3 - x_4 = 0$, $2x_1 + 2x_3 = 9$. eq 1 plus eq 2: $2x_1 + 2x_3 = 4$. eq 3 minus that: $0 = 5$. no solution
- by hand: a choice at every step, which equations to combine. as a matrix: fixed procedure, three row operations (link: matrix)
- rank: counts the equations that carry new information, tells the cases apart (link: rank)

## Symbols
| symbol | said | meaning |
| --- | --- | --- |
| $x$, $y$ | "x", "y" | the two unknowns |
| $x_1$, $x_2$, $x_3$ | "x one", "x two", "x three" | unknowns, told apart by an index |
| $\exists$ | "there exists" | at least one exists |
| $\nexists$ | "there does not exist" | none exists |
| $a_1$ to $a_{50}$, $b_1$ | "a one", "b one" | fixed numbers of one equation |
| $b$, $c$ | "b", "c" | in the demo: number before $y$, right side |

## To remember
- system: linear equations that must hold together. solution: makes every one true
- two unknowns lines, three unknowns planes. solutions = points on all of them
- one: a single common point. none: parallel lines; parallel planes; three planes meeting in pairs along parallel lines. infinitely many: a whole line or plane of points
- elimination: $0 = c$, $c$ not zero -> none. $0 = 0$ -> nothing new from that equation. every unknown fixed, no contradiction -> one
- infinitely many: points of a line or plane, not any values at all
- number of equations alone does not decide: three in three unknowns, any of the three cases
- past three unknowns: no drawing, elimination with matrices

## Test yourself
1. which case, without drawing, and how known. (a) $x + y = 3$, $2x + 2y = 6$; (b) $x - y = 1$, $x + y = 5$; (c) $3x + 6y = 2$, $x + 2y = 1$ -> (a) infinitely many, second = 2 times first, one line. (b) one: add, $2x = 6$, $x = 3$, $y = 2$. (c) none: first divided by 3 gives $x + 2y = \tfrac23$, second says 1, parallel
2. workshop, $x_1$ chairs, $x_2$ tables. chair 1 unit of wood, 2 hours of labour; table 2 units, 1 hour. 7 units, 8 hours, used exactly. write the system, solve, answer in words -> $x_1 + 2x_2 = 7$, $2x_1 + x_2 = 8$. twice the first minus the second: $3x_2 = 6$, $x_2 = 2$, $x_1 = 3$. 3 chairs, 2 tables. check $3 + 4 = 7$, $6 + 2 = 8$
3. sketch three planes sharing exactly one line; then three planes with no common point, no two parallel -> three pages of a book on one spine; the tent, pairs meeting in three parallel lines
4. find the error: "Elimination on a pair of equations left $0 = 0$. Every unknown cancelled, so there is no solution." -> conclusion wrong. $0 = 0$ always true, one equation of the pair repeats the other, one line, infinitely many. only $0 = c$, $c$ not zero, means none
5. build three equations in three unknowns, no solution, no two planes parallel -> one answer: $x_1 + x_2 + x_3 = 1$, $x_1 - x_2 = 0$, $2x_1 + x_3 = 5$. first two add to $2x_1 + x_3 = 1$, against 5. no left side a multiple of another
6. linear model, three weights, no bias. closed form: slope of the cost in each weight set to zero, each condition linear in the weights. how many equations, how many unknowns? -> three equations, one per weight; three unknowns, the weights. equal counts alone do not promise one solution
