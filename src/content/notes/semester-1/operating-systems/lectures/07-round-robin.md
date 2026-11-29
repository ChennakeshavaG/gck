---
title: "Round-robin scheduling and the cost of a context switch"
date: 2026-11-18
description: "Why a smaller time slice makes a system feel faster, and why it eventually makes it slower."
edited: 2026-11-24
---

A scheduler decides which runnable process gets the CPU next. **Round-robin** is the simplest fair answer: give every process a fixed *quantum* of time, then move it to the back of the queue. Nothing starves, and the worst-case wait is easy to reason about.

```figure
queue
The life of a process under round-robin.
```

## Choosing the quantum

With `n` processes and a quantum of `q` milliseconds, no process waits longer than `(n - 1) * q` before it runs again. At 100 processes and q = 10 ms, that is 990 ms: long enough for a person to notice.

- Too large, and the system degrades into first-come, first-served.
- Too small, and the CPU spends its time switching instead of working.
- <mark>The rule of thumb: 80% of CPU bursts should finish within one quantum.</mark>

> **Key idea:** the quantum is a trade between response time and throughput. There is no value that maximises both.

### What a switch costs

The direct cost is saving and restoring registers. The indirect cost is larger: the new process finds the cache full of someone else's data. See [Lecture 05 on virtual memory](/notes/semester-1/operating-systems/lectures/05-virtual-memory/) for why that hurts.

```c
struct task *pick_next(struct runqueue *rq) {
    struct task *t = list_first(&rq->ready);
    list_move_tail(&t->node, &rq->ready);  // back of the line
    t->slice = QUANTUM_MS;
    return t;
}
```

> Fairness is not the same as speed. Round-robin optimises for the first and pays with the second.

| Quantum | Response  | Overhead |
| ------- | --------- | -------- |
| 1 ms    | Excellent | ~10%     |
| 10 ms   | Good      | ~1%      |
| 100 ms  | Sluggish  | ~0.1%    |

For how Linux does this in practice, see the webinar notes: [How the Linux scheduler really decides](/notes/semester-1/operating-systems/webinars/2026-11-20-linux-scheduler/). For the same idea in a browser, the Canvas Lab lesson on [paths and shapes](/projects/canvas-lab/02-paths-and-shapes/) ends with an animation loop you can edit.

Next lecture: multilevel feedback queues, which keep round-robin's fairness for interactive work while letting long batch jobs run in bigger slices.

## Figures

```html figure=queue
<svg viewBox="0 0 360 170" role="img" aria-label="Round-robin: a process moves from the ready queue to the CPU, then either finishes or returns to the back of the queue">
  <defs>
    <marker id="queue-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <rect class="fig-box" x="10" y="30" width="100" height="40" rx="4"/>
  <text class="fig-text" x="60" y="54" text-anchor="middle">Ready queue</text>
  <rect class="fig-box fig-focus" x="140" y="30" width="80" height="40" rx="4"/>
  <text class="fig-text" x="180" y="54" text-anchor="middle">CPU</text>
  <rect class="fig-box" x="260" y="30" width="90" height="40" rx="4"/>
  <text class="fig-text" x="305" y="54" text-anchor="middle">Finished</text>
  <path class="fig-line" d="M110 50 H138" marker-end="url(#queue-arrow)"/>
  <path class="fig-line" d="M220 50 H258" marker-end="url(#queue-arrow)"/>
  <text class="fig-note" x="239" y="24" text-anchor="middle">done</text>
  <path class="fig-line" d="M180 70 V120 H60 V72" marker-end="url(#queue-arrow)"/>
  <text class="fig-note" x="120" y="140" text-anchor="middle">quantum used up: back of the queue</text>
</svg>
```
