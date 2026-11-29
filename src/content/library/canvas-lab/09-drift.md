---
title: "Final Boss: The Drift"
date: 2026-05-20
description: "Build the macOS Drift screensaver from scratch, one concept at a time, ending in a real-time fluid simulation rendered as a grid of glowing line segments."
---

## The Boss Fight

You have built fire, snow, confetti, starfields, and a complete particle system with a thousand-particle pool. Time for the boss fight. We are going to rebuild **Drift**, the macOS Catalina screensaver: the hypnotic field of glowing ribbons that twists and slides across a velvet-black canvas. The reference implementation in [Lesson 8](/library/canvas-lab/08-particle-system/) dropped this in your lap as a single 300-line code block. This chapter takes that block apart, one concept per demo, and rebuilds it.

Drift looks like moving particles, but it isn't. The trick is a **fixed grid of line segments** sampling a moving velocity field underneath. The grid never goes anywhere. What you see is the field, made visible by the lines. Get that idea in your head now; the next dozen demos are about making the field interesting enough to be worth watching.

**The plan:**

Phase A. the naive attempt

1. Static grid of lines
2. Lines aimed by a noise function
3. Animate the noise: it jitters, doesn't flow

Phase B. give the field memory

4. Velocity grid + force injection
5. Diffusion (viscosity)
6. Reflective boundaries

Phase C. the killer steps

7. Advection (the field carries itself)
8. Pressure projection (no sources, no sinks)

Phase D. the look

9. Bilinear sampling + easing line grid
10. Palette, blending, gradient

Phase E. polish

11. Pre-warming + drifting noise origin
12. The full Drift

The published open-source tribute to Drift is [sandydoo/flux](https://github.com/sandydoo/flux), which runs the same algorithm on a GPU. We are going to run a smaller version on the CPU in plain JavaScript, and it will still hit 60fps. The whole simulation fits in about 200 lines.

## Step 1: A Grid of Lines

Start with the dumbest possible version: a regular grid of identical horizontal line segments. No physics, no field, no animation. Just the canvas split into cells, with one short line per cell. This is the canvas Drift draws on. Every later demo just changes what each line points at.

**The grid:**

```figure
line-grid
Each cell has one anchor (the center) and one line that grows outward in some direction.
```

```js canvas title="Step 1: Static Grid of Lines" size=500x400
// The grid never moves. What will move (in later demos) is the
// direction each line points. Step 1 is just the scaffolding.
var SPACING = 22;        // pixels between grid cells
var LENGTH  = 10;        // how long each line is

function loop() {
  // Dark background. We will keep this for every demo so the colors
  // pop the way Drift's do.
  ctx.fillStyle = '#06070d';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(180, 130, 220, 0.7)';
  ctx.lineWidth = 1.5;
  ctx.lineCap = 'round';

  // Walk every cell. Anchor at its center.
  for (var y = SPACING / 2; y < h; y += SPACING) {
    for (var x = SPACING / 2; x < w; x += SPACING) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + LENGTH, y);  // pointing right, every cell
      ctx.stroke();
    }
  }

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
```

> **Try this:** Change `SPACING` to 12 for a much denser grid, or 40 for sparse. Change the `lineTo` end point so all lines aim diagonally instead of right. The visual you should reach for next: lines that each pick their own direction based on where they sit.

## Step 2: Aiming Lines With Noise

The first interesting thing you can do is give every cell its own angle, derived from its position. If neighboring cells get similar angles, the lines will look like they belong to the same smooth field, like a brushed metal pattern, or the lines drawn around a magnet to show its field. The function that gives us "similar values for nearby inputs" is **noise**.

Noise is not the same as `Math.random()`. Random gives uncorrelated samples; every call is independent of every other call, so adjacent lines would point in completely unrelated directions and the result would look like static. What we want is a function that is *continuous*: `noise(100, 100)` and `noise(101, 100)` should return nearly identical values. Perlin noise is the famous one, but it is overkill for a screensaver. Three layered sines at incommensurate frequencies do the job in ten flops.

**From noise value to angle:**

```js
noise(x, y)  =  Math.sin(x * 0.9)
              + Math.cos(y * 1.1)
              + Math.sin((x + y) * 0.6) * 0.6
```

Output is roughly in `[-2.6, 2.6]`. Multiply by `Math.PI` to get an angle in radians. Then `(cos(angle), sin(angle))` is a unit vector.

Important: one noise call gives one angle. If you sampled noise twice (once for `vx`, once for `vy`) you would get vectors of wildly varying length: some cells barely moving, some lines stretched across half the canvas.

```js canvas title="Step 2: Angles From Noise" size=500x400
// Three sines at awkward frequencies (0.9, 1.1, 0.6, chosen because
// their ratios are irrational-ish) give us a cheap smooth field. The
// third term mixes x and y so the pattern has actual 2D structure
// instead of just stripes.
function noise(x, y) {
  return (
    Math.sin(x * 0.9) +
    Math.cos(y * 1.1) +
    Math.sin((x + y) * 0.6) * 0.6
  );
}

var SPACING = 20;
var LENGTH  = 14;

function loop() {
  ctx.fillStyle = '#06070d';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(180, 130, 220, 0.75)';
  ctx.lineWidth = 1.5;
  ctx.lineCap = 'round';

  for (var y = SPACING / 2; y < h; y += SPACING) {
    for (var x = SPACING / 2; x < w; x += SPACING) {
      // Scale x and y down before feeding to noise so the field has
      // big smooth features instead of high-frequency noise.
      var a = noise(x * 0.02, y * 0.02) * Math.PI;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(
        x + Math.cos(a) * LENGTH,
        y + Math.sin(a) * LENGTH
      );
      ctx.stroke();
    }
  }

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
```

That is your first flow field. Bands of lines bend and twist together, because the noise function gives nearby cells nearly-identical angles. It is static (the pattern never changes), but you can already see structure. Drop a particle anywhere and it would follow these arrows around a curving path. This is, by the way, the technique behind a thousand "generative art" pieces on Codepen.

> **Try this:** Multiply the noise input by `0.05` instead of `0.02` for tighter swirls, or `0.005` for broad gentle bands. Change the third sine's `0.6` multiplier to `1.5` and watch the diagonals get wilder.

## Step 3: Animate the Noise

Static is fine for a poster. For a screensaver, the field has to evolve. The standard move: add a third argument to `noise`, call it `t`, and increment it every frame. Now the field at each cell drifts through different angles as time passes.

```js canvas title="Step 3: Animated Noise Flow Field" size=500x400
function noise(x, y, t) {
  return (
    Math.sin(x * 0.9 + t * 0.7) +
    Math.cos(y * 1.1 - t * 0.5) +
    Math.sin((x + y) * 0.6 + t * 0.3) * 0.6
  );
}

var SPACING = 20;
var LENGTH  = 14;
var t       = 0;
var last    = performance.now();

function loop(now) {
  var dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  t += dt;

  ctx.fillStyle = '#06070d';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(180, 130, 220, 0.75)';
  ctx.lineWidth = 1.5;
  ctx.lineCap = 'round';

  for (var y = SPACING / 2; y < h; y += SPACING) {
    for (var x = SPACING / 2; x < w; x += SPACING) {
      // Each cell samples noise at its own (x, y) and the current t.
      // Lower the t multiplier (0.4) to slow the animation down.
      var a = noise(x * 0.02, y * 0.02, t * 0.4) * Math.PI;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(
        x + Math.cos(a) * LENGTH,
        y + Math.sin(a) * LENGTH
      );
      ctx.stroke();
    }
  }

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
```

Watch it for ten seconds. It looks... fine? The bands twist, swirls form, dissolve, reform. If you saw this on a stranger's portfolio you would tap "save" and move on. Put it side by side with Drift and something is off. Drift looks *alive*. This looks like a smooth pattern with the time knob being turned. Why?

## Why Noise Alone Is Not Flow

Pay attention to a single swirl in the demo above. It appears at some point on the canvas, twists into shape, then dissolves and reappears elsewhere. It never **travels**. A real fluid carries its disturbances downstream. A puff of dye dropped in a river drifts with the current. Here, every cell just samples the noise function fresh each frame. There is no causal link between what a cell pointed at one frame ago and what it points at now. The whole grid is being repainted from scratch every tick.

> The defining property of a fluid is **self-transport**: the velocity field carries itself. A noise function has no memory. `noise(x, y, t + dt)` does not know what `noise(x, y, t)` was. It is a fresh math lookup every frame. Your eye reads this immediately, even when it can't name the problem. It looks like grass wiggling in place instead of water flowing.

Codepen tutorials at this point reach for two knobs to hide the failure: **lower spatial frequency** (bigger, fewer features so the eye averages over the jitter) and **slower temporal speed** (so any individual frame looks nearly static). Both work in the sense that they make the problem less noticeable. Neither fixes it. Zoom in or speed up time and the jitter returns.

The real fix is to throw out the noise field as our velocity source and replace it with a velocity **array**: a grid of floats that we update by *reading itself*. Forces still inject from noise, but the field then evolves under its own rules. That is Jos Stam's "Stable Fluids" algorithm, and it is what powers Drift, Flux, and basically every real-time fluid demo you have ever seen on the web. Phase B starts here.

## Step 4: A Velocity Grid

Stop drawing the field directly from a function. Allocate two flat arrays, `vx` and `vy`, each holding one float per grid cell. Together they encode "at every grid cell, here is the velocity vector right now." Every frame, we will do two things: **inject** small noise-derived forces into the grid (to keep the simulation fed), then later **update** it (to make it flow). For step 4 we only do the injection, so you can see what the bare field looks like with no transport yet.

**Grid storage:**

- `NX = 40` cells wide
- `NY = 32` cells tall
- `N = NX * NY = 1280` cells
- `vx`, `vy`: `Float32Array`, length `N` each
- `IX(i, j) = i + NX * j` (flat index from 2D cell coords)

Why `Float32Array`?

- No GC pressure: allocate once, reuse forever
- Contiguous memory: cache-friendly, JIT can vectorize
- V8 specializes typed-array loops aggressively

To visualize the field we will draw a tiny arrow in every cell, pointing along that cell's velocity, with length proportional to the velocity's magnitude. This is a debug view; in Phase D we replace it with the proper line grid.

```js canvas title="Step 4: Velocity Grid + Force Injection" size=500x400
// --- Grid setup -------------------------------------------------
var NX = 40, NY = 32;           // cells in each dimension
var N  = NX * NY;
function IX(i, j) { return i + NX * j; }

// vx[i + NX*j] is the horizontal velocity in cell (i, j).
// Allocated once; reused every frame. No GC in the hot loop.
var vx = new Float32Array(N);
var vy = new Float32Array(N);

var t    = 0;
var last = performance.now();

function noise(x, y, t) {
  return (
    Math.sin(x * 0.9 + t * 0.7) +
    Math.cos(y * 1.1 - t * 0.5) +
    Math.sin((x + y) * 0.6 + t * 0.3) * 0.6
  );
}

// Inject smooth-noise forces into every other cell. Direction comes
// from the noise function. Spatial smoothness of noise means
// neighboring cells get pushed in similar directions, which is exactly
// the condition that makes eddies form once we have a proper solver.
function injectForces(dt) {
  for (var j = 2; j < NY - 2; j += 2) {
    for (var i = 2; i < NX - 2; i += 2) {
      var a = noise(i * 0.12, j * 0.12, t * 0.3) * Math.PI;
      vx[IX(i, j)] += Math.cos(a) * 600 * dt;
      vy[IX(i, j)] += Math.sin(a) * 600 * dt;
    }
  }
  // Damp every frame so velocities don't grow unbounded. We do this
  // inside injectForces because step 4 has no fluidStep yet; once
  // diffusion arrives in step 5, damping migrates out and this
  // function will only inject.
  for (var k = 0; k < N; k++) {
    vx[k] *= 0.98;
    vy[k] *= 0.98;
  }
}

function loop(now) {
  var dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  t += dt;

  injectForces(dt);

  ctx.fillStyle = '#06070d';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(180, 130, 220, 0.75)';
  ctx.lineWidth = 1.2;
  ctx.lineCap = 'round';

  // Debug view: one arrow per cell, length proportional to speed.
  // At 60 frames a second a kicked cell settles at a speed just under
  // 500, so 500 maps to the longest arrow that still fits in its cell.
  var cellW = w / NX, cellH = h / NY;
  for (var j = 0; j < NY; j++) {
    for (var i = 0; i < NX; i++) {
      var u = vx[IX(i, j)], v = vy[IX(i, j)];
      var mag = Math.sqrt(u * u + v * v);
      if (mag < 0.01) continue;
      var px = (i + 0.5) * cellW;
      var py = (j + 0.5) * cellH;
      var len = cellW * 0.9 * Math.min(1, mag / 500);
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + (u / mag) * len, py + (v / mag) * len);
      ctx.stroke();
    }
  }

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
```

You should see a sparse, jittery field of arrows. Every other cell gets kicked each frame (the rest stay near zero because nothing transports the velocities sideways). Compared to step 3's noise field this looks *worse*: chunky, disconnected, ugly. That is the point. We have stopped lying with the noise function and started honestly storing velocities. Now we add the steps that make those velocities behave like a fluid.

## Step 5: Diffusion

The first plumbing step is **diffusion**. Real fluids smear momentum sideways: poke water and the surrounding water tugs along because viscosity drags neighboring molecules into agreement. Without diffusion, each force-injection cell sits in isolation; the field looks like a checkerboard. With diffusion, each cell drifts toward the average of its four neighbors, and the field smooths out.

**The diffusion update:**

For each cell `(i, j)`:

```js
x_new = (x_old + a * (left + right + up + down)) / (1 + 4 * a)
```

where `a = dt * diffusionRate * (NX-2) * (NY-2)`

Naive Euler would overshoot and explode when `a` is large (the simulation is "stiff"). Stam's trick is the implicit scheme above: solve "what new values would yield the old values under reverse diffusion?" via Gauss-Seidel sweeps.

Four sweeps is more than enough here: `a` is tiny, so each sweep cuts the residual error by a factor of a few hundred. The system is unconditionally stable: no matter how big `dt` or `diff`, it stays bounded.

```js canvas title="Step 5: + Diffusion" size=500x400
var NX = 40, NY = 32;
var N  = NX * NY;
function IX(i, j) { return i + NX * j; }

var vx  = new Float32Array(N);
var vy  = new Float32Array(N);
var vx0 = new Float32Array(N);    // scratch buffers for the solver
var vy0 = new Float32Array(N);

var t    = 0;
var last = performance.now();

function noise(x, y, t) {
  return (
    Math.sin(x * 0.9 + t * 0.7) +
    Math.cos(y * 1.1 - t * 0.5) +
    Math.sin((x + y) * 0.6 + t * 0.3) * 0.6
  );
}

// Gauss-Seidel diffusion. Each cell drifts toward the average of its
// neighbors, weighted by the implicit factor 'a'. Four iterations.
function diffuse(x, x0, diff, dt) {
  var a = dt * diff * (NX - 2) * (NY - 2);
  for (var k = 0; k < 4; k++) {
    for (var j = 1; j < NY - 1; j++) {
      for (var i = 1; i < NX - 1; i++) {
        x[IX(i, j)] = (x0[IX(i, j)] + a * (
          x[IX(i - 1, j)] + x[IX(i + 1, j)] +
          x[IX(i, j - 1)] + x[IX(i, j + 1)]
        )) / (1 + 4 * a);
      }
    }
  }
}

function injectForces(dt) {
  for (var j = 2; j < NY - 2; j += 2) {
    for (var i = 2; i < NX - 2; i += 2) {
      var a = noise(i * 0.12, j * 0.12, t * 0.3) * Math.PI;
      vx[IX(i, j)] += Math.cos(a) * 600 * dt;
      vy[IX(i, j)] += Math.sin(a) * 600 * dt;
    }
  }
}

function fluidStep(dt) {
  injectForces(dt);

  // Snapshot current state, then diffuse into the live arrays.
  vx0.set(vx); vy0.set(vy);
  diffuse(vx, vx0, 0.0001, dt);
  diffuse(vy, vy0, 0.0001, dt);

  // Gentle damping. Without it, energy accumulates frame over frame.
  for (var k = 0; k < N; k++) {
    vx[k] *= 0.995;
    vy[k] *= 0.995;
  }
}

function loop(now) {
  var dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  t += dt;

  fluidStep(dt);

  ctx.fillStyle = '#06070d';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(180, 130, 220, 0.75)';
  ctx.lineWidth = 1.2;
  ctx.lineCap = 'round';

  var cellW = w / NX, cellH = h / NY;
  for (var j = 0; j < NY; j++) {
    for (var i = 0; i < NX; i++) {
      var u = vx[IX(i, j)], v = vy[IX(i, j)];
      var mag = Math.sqrt(u * u + v * v);
      if (mag < 0.01) continue;
      var px = (i + 0.5) * cellW;
      var py = (j + 0.5) * cellH;
      // Speeds now run from about 10 to 1000, so arrow length follows
      // the square root of speed: slow cells stay visible. A speed
      // of 1000 fills the cell.
      var len = cellW * 0.9 * Math.min(1, Math.sqrt(mag / 1000));
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + (u / mag) * len, py + (v / mag) * len);
      ctx.stroke();
    }
  }

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
```

Now the arrows are no longer isolated dots. Diffusion has spread each injection across a small patch of neighbors. The field looks woolly. It is still *not flowing* (the patches do not travel, they just morph and dissolve), but adjacent cells now agree. That agreement is the soil eddies will grow in once we add transport.

We also relaxed the damping factor from `0.98` to `0.995`, and moved it out of `injectForces` into a new `fluidStep` function. With diffusion now bleeding energy sideways every frame, we no longer need to clamp velocities so aggressively to keep them bounded.

One change to the debug view as well. In step 4 every kicked cell ran at nearly the same speed, so a length proportional to speed was fine. Now the kicked cells run near 1000 and the cells between them at anything from 10 to 300, so the arrow length follows the square root of the speed instead. A proportional arrow would shrink the slow cells to dots and hide exactly the spreading we came here to see.

## Step 6: Reflective Boundaries

Quick plumbing: the cells at the very edge of the grid have no neighbor on one side. Without special handling, whatever garbage was last written there leaks into the interior the next time we run diffusion. We need walls that reflect, so the simulation behaves like a sealed box.

**The boundary rule:**

- Tangential component (along the wall): copy from neighbor inside.
- Normal component (into the wall): flip sign.

Why? Setting the outside ghost cell to `-inside` means their average is zero, and that average sits on the wall surface, which is exactly the "no flow through the wall" condition.

`setBnd(b, x)`:

| `b` | `x` is | What it does |
| --- | --- | --- |
| `b = 1` | `vx` | flip on left/right walls |
| `b = 2` | `vy` | flip on top/bottom walls |
| `b = 0` | a scalar | (we'll need this in step 8 for pressure) |

```js canvas title="Step 6: + Reflective Walls" size=500x400
var NX = 40, NY = 32;
var N  = NX * NY;
function IX(i, j) { return i + NX * j; }

var vx  = new Float32Array(N);
var vy  = new Float32Array(N);
var vx0 = new Float32Array(N);
var vy0 = new Float32Array(N);

var t    = 0;
var last = performance.now();

function noise(x, y, t) {
  return (
    Math.sin(x * 0.9 + t * 0.7) +
    Math.cos(y * 1.1 - t * 0.5) +
    Math.sin((x + y) * 0.6 + t * 0.3) * 0.6
  );
}

// Reflective walls. b encodes which kind of field we're applying
// boundaries to: 1 = vx (flip left/right), 2 = vy (flip top/bottom),
// 0 = scalar (just copy).
function setBnd(b, x) {
  for (var i = 1; i < NX - 1; i++) {
    x[IX(i, 0)]      = b === 2 ? -x[IX(i, 1)]      : x[IX(i, 1)];
    x[IX(i, NY - 1)] = b === 2 ? -x[IX(i, NY - 2)] : x[IX(i, NY - 2)];
  }
  for (var j = 1; j < NY - 1; j++) {
    x[IX(0, j)]      = b === 1 ? -x[IX(1, j)]      : x[IX(1, j)];
    x[IX(NX - 1, j)] = b === 1 ? -x[IX(NX - 2, j)] : x[IX(NX - 2, j)];
  }
}

function diffuse(b, x, x0, diff, dt) {
  var a = dt * diff * (NX - 2) * (NY - 2);
  for (var k = 0; k < 4; k++) {
    for (var j = 1; j < NY - 1; j++) {
      for (var i = 1; i < NX - 1; i++) {
        x[IX(i, j)] = (x0[IX(i, j)] + a * (
          x[IX(i - 1, j)] + x[IX(i + 1, j)] +
          x[IX(i, j - 1)] + x[IX(i, j + 1)]
        )) / (1 + 4 * a);
      }
    }
    setBnd(b, x);    // refresh ghost cells after every sweep
  }
}

function injectForces(dt) {
  for (var j = 2; j < NY - 2; j += 2) {
    for (var i = 2; i < NX - 2; i += 2) {
      var a = noise(i * 0.12, j * 0.12, t * 0.3) * Math.PI;
      vx[IX(i, j)] += Math.cos(a) * 600 * dt;
      vy[IX(i, j)] += Math.sin(a) * 600 * dt;
    }
  }
}

function fluidStep(dt) {
  injectForces(dt);
  vx0.set(vx); vy0.set(vy);
  diffuse(1, vx, vx0, 0.0001, dt);
  diffuse(2, vy, vy0, 0.0001, dt);
  for (var k = 0; k < N; k++) { vx[k] *= 0.995; vy[k] *= 0.995; }
}

function loop(now) {
  var dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  t += dt;

  fluidStep(dt);

  ctx.fillStyle = '#06070d';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(180, 130, 220, 0.75)';
  ctx.lineWidth = 1.2;
  ctx.lineCap = 'round';

  var cellW = w / NX, cellH = h / NY;
  for (var j = 0; j < NY; j++) {
    for (var i = 0; i < NX; i++) {
      var u = vx[IX(i, j)], v = vy[IX(i, j)];
      var mag = Math.sqrt(u * u + v * v);
      if (mag < 0.01) continue;
      var px = (i + 0.5) * cellW;
      var py = (j + 0.5) * cellH;
      // Speeds now run from about 10 to 1000, so arrow length follows
      // the square root of speed: slow cells stay visible. A speed
      // of 1000 fills the cell.
      var len = cellW * 0.9 * Math.min(1, Math.sqrt(mag / 1000));
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + (u / mag) * len, py + (v / mag) * len);
      ctx.stroke();
    }
  }

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
```

Visually, this barely changes. The walls were never very leaky to begin with. But every later step (advection, projection) will read from the boundary, and without `setBnd` they would silently corrupt the interior. Phase B is now done: we have a velocity grid, forces injecting smoothly, diffusion smearing them sideways, and walls that hold. The field still does not *flow*. That comes next.

## Step 7: Advection (The Field Carries Itself)

This is the killer step. Without it, every previous demo is just a different way of jittering. With it, the field becomes a fluid.

**Advection** is the answer to the question: "if the velocity at cell `(i, j)` is pointing east, where will the value at `(i, j)` end up one timestep later?" Answer: somewhere east of `(i, j)`. The fluid *carries its own contents*. A swirl born on the left side of the canvas should be dragged toward the right by its own velocity.

**Why backwards, not forwards:**

Naive forward: "for each cell, push its value to where its velocity points."

- Multiple cells may push to the same destination (double-write).
- Other cells receive nothing (holes).
- You'd have to accumulate and normalize. Painful.

Semi-Lagrangian: "for each destination cell, ask where its fluid came FROM one timestep ago."

- Walk backward along the velocity. `(i - vx*dt, j - vy*dt)`
- That lands at some non-integer point in the grid.
- Bilinearly interpolate the value from the 4 nearest cells.
- Every destination gets exactly one value. No holes.

This trick is Stam's headline contribution. It is also why the scheme is unconditionally stable: backward tracing can't blow up.

```js canvas title="Step 7: + Advection (the moment)" size=500x400
var NX = 40, NY = 32;
var N  = NX * NY;
function IX(i, j) { return i + NX * j; }

var vx  = new Float32Array(N);
var vy  = new Float32Array(N);
var vx0 = new Float32Array(N);
var vy0 = new Float32Array(N);

var t    = 0;
var last = performance.now();

function noise(x, y, t) {
  return (
    Math.sin(x * 0.9 + t * 0.7) +
    Math.cos(y * 1.1 - t * 0.5) +
    Math.sin((x + y) * 0.6 + t * 0.3) * 0.6
  );
}

function setBnd(b, x) {
  for (var i = 1; i < NX - 1; i++) {
    x[IX(i, 0)]      = b === 2 ? -x[IX(i, 1)]      : x[IX(i, 1)];
    x[IX(i, NY - 1)] = b === 2 ? -x[IX(i, NY - 2)] : x[IX(i, NY - 2)];
  }
  for (var j = 1; j < NY - 1; j++) {
    x[IX(0, j)]      = b === 1 ? -x[IX(1, j)]      : x[IX(1, j)];
    x[IX(NX - 1, j)] = b === 1 ? -x[IX(NX - 2, j)] : x[IX(NX - 2, j)];
  }
}

function diffuse(b, x, x0, diff, dt) {
  var a = dt * diff * (NX - 2) * (NY - 2);
  for (var k = 0; k < 4; k++) {
    for (var j = 1; j < NY - 1; j++) {
      for (var i = 1; i < NX - 1; i++) {
        x[IX(i, j)] = (x0[IX(i, j)] + a * (
          x[IX(i - 1, j)] + x[IX(i + 1, j)] +
          x[IX(i, j - 1)] + x[IX(i, j + 1)]
        )) / (1 + 4 * a);
      }
    }
    setBnd(b, x);
  }
}

// Semi-Lagrangian advection: for each cell, trace BACKWARDS along
// the velocity and sample what was there one timestep ago via
// bilinear interpolation of the 4 nearest cells.
function advect(b, d, d0, vxF, vyF, dt) {
  var dtx = dt * (NX - 2), dty = dt * (NY - 2);
  for (var j = 1; j < NY - 1; j++) {
    for (var i = 1; i < NX - 1; i++) {
      // Trace back. The point (x, y) is where this cell's fluid
      // was located one timestep ago, in cell-index space.
      var x = i - dtx * vxF[IX(i, j)];
      var y = j - dty * vyF[IX(i, j)];
      // Clamp so the bilinear sample stays inside the grid. It may
      // reach half a cell into the boundary ring, as in Stam's code.
      if (x < 0.5) x = 0.5; if (x > NX - 1.5) x = NX - 1.5;
      if (y < 0.5) y = 0.5; if (y > NY - 1.5) y = NY - 1.5;
      var i0 = Math.floor(x), i1 = i0 + 1;
      var j0 = Math.floor(y), j1 = j0 + 1;
      var s1 = x - i0, s0 = 1 - s1;
      var t1 = y - j0, t0 = 1 - t1;
      // Bilinear blend of the 4 surrounding cells.
      d[IX(i, j)] =
        s0 * (t0 * d0[IX(i0, j0)] + t1 * d0[IX(i0, j1)]) +
        s1 * (t0 * d0[IX(i1, j0)] + t1 * d0[IX(i1, j1)]);
    }
  }
  setBnd(b, d);
}

function injectForces(dt) {
  for (var j = 2; j < NY - 2; j += 2) {
    for (var i = 2; i < NX - 2; i += 2) {
      var a = noise(i * 0.12, j * 0.12, t * 0.3) * Math.PI;
      vx[IX(i, j)] += Math.cos(a) * 600 * dt;
      vy[IX(i, j)] += Math.sin(a) * 600 * dt;
    }
  }
}

function fluidStep(dt) {
  injectForces(dt);

  // Diffuse the field.
  vx0.set(vx); vy0.set(vy);
  diffuse(1, vx, vx0, 0.0001, dt);
  diffuse(2, vy, vy0, 0.0001, dt);

  // Advect: the field carries itself. Snapshot first, then read
  // from the snapshot while writing into the live arrays.
  vx0.set(vx); vy0.set(vy);
  advect(1, vx, vx0, vx0, vy0, dt);
  advect(2, vy, vy0, vx0, vy0, dt);

  for (var k = 0; k < N; k++) { vx[k] *= 0.995; vy[k] *= 0.995; }
}

function loop(now) {
  var dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  t += dt;

  fluidStep(dt);

  ctx.fillStyle = '#06070d';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(180, 130, 220, 0.75)';
  ctx.lineWidth = 1.2;
  ctx.lineCap = 'round';

  var cellW = w / NX, cellH = h / NY;
  for (var j = 0; j < NY; j++) {
    for (var i = 0; i < NX; i++) {
      var u = vx[IX(i, j)], v = vy[IX(i, j)];
      var mag = Math.sqrt(u * u + v * v);
      if (mag < 0.01) continue;
      var px = (i + 0.5) * cellW;
      var py = (j + 0.5) * cellH;
      // Square root, as in step 5, so slow and fast cells both show
      var len = cellW * 0.9 * Math.min(1, Math.sqrt(mag / 20));
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + (u / mag) * len, py + (v / mag) * len);
      ctx.stroke();
    }
  }

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
```

Wait twenty seconds. Watch a single bright patch. It *moves*. Not just morphs. It drifts across the canvas, deforming as it goes, getting picked up by its neighbors' velocities. The field has gained memory. This is the moment the noise-flow-field demo from step 3 has been envying for the last six demos.

But look carefully and you will see a new problem: the field *breathes*. Bright regions expand outward as if everything is exploding from a source; dark regions act like sinks where velocity drains away. Eddies pile up and dissolve without ever quite curling. That is because advection alone does not enforce *incompressibility*, the rule that says fluid can be stirred but not created or destroyed. Fix that and the breathing turns into curling.

## Step 8: Pressure Projection (Eddies Curl Now)

**Pressure projection** is the second killer step. It enforces `∇·v = 0`: the divergence of the velocity field is zero everywhere. In English: at every cell, the amount of fluid flowing in equals the amount flowing out. No sources, no sinks. The eddies you wanted have nowhere to "pile up to," so they curl in place instead.

**Helmholtz decomposition, in one breath:**

Any vector field can be split, uniquely, into two parts:

1. A curl-free part. Think: water flowing downhill from a height map. Pure expansion and contraction. No swirls.
2. A divergence-free part. Think: a hurricane. Pure swirling. No sources or sinks.

We want only the second part. So we:

1. Compute divergence of the current field.
2. Solve a Poisson equation to find a scalar 'pressure' field whose gradient equals the curl-free component.
3. Subtract pressure's gradient from the velocity.

What's left is divergence-free. The eddies curl.

The Poisson solve is iterative. Same Gauss-Seidel pattern as diffusion, but you need many more sweeps (18 in our code) because the Poisson operator has no diagonal dominance to make it converge fast. The number 18 is close to the 20 sweeps Stam's own code uses, and still works fine for our scale.

**The canonical step order:**

```figure
step-order
The canonical step order.
```

- Skip the second project: breathing returns.
- Swap advect and diffuse: still stable (Stam's 1999 paper runs them in that order), so this order is a choice, not a requirement.

This is the recipe from Jos Stam's 2003 paper, linked at the end of this lesson.

Damping relaxes one more notch, from `0.995` to `0.9995`. Advection and projection together dissipate enough energy on their own that we want the field to retain its eddies between injection bursts; bigger eddies survive longer at lower damping. We also switch from a raw `dt` substep to a fixed `1/220`, which gives the fluid a lazier, more cinematic timescale (the lines you draw on top will still move at full frame rate).

```js canvas title="Step 8: + Pressure Projection" size=500x400
var NX = 60, NY = 44;
var N  = NX * NY;
function IX(i, j) { return i + NX * j; }

var vx  = new Float32Array(N);
var vy  = new Float32Array(N);
var vx0 = new Float32Array(N);
var vy0 = new Float32Array(N);
var pf  = new Float32Array(N);   // pressure scratch
var dvg = new Float32Array(N);   // divergence scratch

var t    = 0;
var last = performance.now();

function noise(x, y, t) {
  return (
    Math.sin(x * 0.9 + t * 0.7) +
    Math.cos(y * 1.1 - t * 0.5) +
    Math.sin((x + y) * 0.6 + t * 0.3) * 0.6
  );
}

function setBnd(b, x) {
  for (var i = 1; i < NX - 1; i++) {
    x[IX(i, 0)]      = b === 2 ? -x[IX(i, 1)]      : x[IX(i, 1)];
    x[IX(i, NY - 1)] = b === 2 ? -x[IX(i, NY - 2)] : x[IX(i, NY - 2)];
  }
  for (var j = 1; j < NY - 1; j++) {
    x[IX(0, j)]      = b === 1 ? -x[IX(1, j)]      : x[IX(1, j)];
    x[IX(NX - 1, j)] = b === 1 ? -x[IX(NX - 2, j)] : x[IX(NX - 2, j)];
  }
}

function diffuse(b, x, x0, diff, dt) {
  var a = dt * diff * (NX - 2) * (NY - 2);
  for (var k = 0; k < 4; k++) {
    for (var j = 1; j < NY - 1; j++) {
      for (var i = 1; i < NX - 1; i++) {
        x[IX(i, j)] = (x0[IX(i, j)] + a * (
          x[IX(i - 1, j)] + x[IX(i + 1, j)] +
          x[IX(i, j - 1)] + x[IX(i, j + 1)]
        )) / (1 + 4 * a);
      }
    }
    setBnd(b, x);
  }
}

function advect(b, d, d0, vxF, vyF, dt) {
  var dtx = dt * (NX - 2), dty = dt * (NY - 2);
  for (var j = 1; j < NY - 1; j++) {
    for (var i = 1; i < NX - 1; i++) {
      var x = i - dtx * vxF[IX(i, j)];
      var y = j - dty * vyF[IX(i, j)];
      if (x < 0.5) x = 0.5; if (x > NX - 1.5) x = NX - 1.5;
      if (y < 0.5) y = 0.5; if (y > NY - 1.5) y = NY - 1.5;
      var i0 = Math.floor(x), i1 = i0 + 1;
      var j0 = Math.floor(y), j1 = j0 + 1;
      var s1 = x - i0, s0 = 1 - s1;
      var t1 = y - j0, t0 = 1 - t1;
      d[IX(i, j)] =
        s0 * (t0 * d0[IX(i0, j0)] + t1 * d0[IX(i0, j1)]) +
        s1 * (t0 * d0[IX(i1, j0)] + t1 * d0[IX(i1, j1)]);
    }
  }
  setBnd(b, d);
}

// Pressure projection. (1) compute divergence. (2) solve Poisson
// for pressure via 18 Gauss-Seidel sweeps. (3) subtract gradient.
function project(vxF, vyF, p, div) {
  var hx = 1.0 / NX;
  for (var j = 1; j < NY - 1; j++) {
    for (var i = 1; i < NX - 1; i++) {
      div[IX(i, j)] = -0.5 * hx * (
        vxF[IX(i + 1, j)] - vxF[IX(i - 1, j)] +
        vyF[IX(i, j + 1)] - vyF[IX(i, j - 1)]
      );
      p[IX(i, j)] = 0;
    }
  }
  setBnd(0, div); setBnd(0, p);

  for (var k = 0; k < 18; k++) {
    for (var j = 1; j < NY - 1; j++) {
      for (var i = 1; i < NX - 1; i++) {
        p[IX(i, j)] = (div[IX(i, j)] +
          p[IX(i - 1, j)] + p[IX(i + 1, j)] +
          p[IX(i, j - 1)] + p[IX(i, j + 1)]) / 4;
      }
    }
    setBnd(0, p);
  }

  for (var j = 1; j < NY - 1; j++) {
    for (var i = 1; i < NX - 1; i++) {
      vxF[IX(i, j)] -= 0.5 * (p[IX(i + 1, j)] - p[IX(i - 1, j)]) / hx;
      vyF[IX(i, j)] -= 0.5 * (p[IX(i, j + 1)] - p[IX(i, j - 1)]) / hx;
    }
  }
  setBnd(1, vxF); setBnd(2, vyF);
}

function injectForces(dt) {
  for (var j = 2; j < NY - 2; j += 2) {
    for (var i = 2; i < NX - 2; i += 2) {
      var a = noise(i * 0.08, j * 0.08, t * 0.3) * Math.PI;
      vx[IX(i, j)] += Math.cos(a) * 800 * dt;
      vy[IX(i, j)] += Math.sin(a) * 800 * dt;
    }
  }
}

// The canonical Stam order: inject → diffuse → project → advect → project.
function fluidStep(dt) {
  injectForces(dt);

  vx0.set(vx); vy0.set(vy);
  diffuse(1, vx, vx0, 0.00002, dt);
  diffuse(2, vy, vy0, 0.00002, dt);
  project(vx, vy, pf, dvg);

  vx0.set(vx); vy0.set(vy);
  advect(1, vx, vx0, vx0, vy0, dt);
  advect(2, vy, vy0, vx0, vy0, dt);
  project(vx, vy, pf, dvg);

  for (var k = 0; k < N; k++) { vx[k] *= 0.9995; vy[k] *= 0.9995; }
}

function loop(now) {
  var dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  t += dt;

  fluidStep(1 / 220);   // fixed slow substep, lazy fluid, big eddies

  ctx.fillStyle = '#06070d';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(180, 130, 220, 0.75)';
  ctx.lineWidth = 1.2;
  ctx.lineCap = 'round';

  var cellW = w / NX, cellH = h / NY;
  for (var j = 0; j < NY; j++) {
    for (var i = 0; i < NX; i++) {
      var u = vx[IX(i, j)], v = vy[IX(i, j)];
      var mag = Math.sqrt(u * u + v * v);
      if (mag < 0.01) continue;
      var px = (i + 0.5) * cellW;
      var py = (j + 0.5) * cellH;
      // Square root, as in step 5, so slow and fast cells both show
      var len = cellW * 0.9 * Math.min(1, Math.sqrt(mag / 20));
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + (u / mag) * len, py + (v / mag) * len);
      ctx.stroke();
    }
  }

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
```

That is a fluid. Eddies curl. Disturbances flow downstream. Bright patches travel rather than breathing in place. The visualization is still ugly (arrows on a grid), but the field under it is doing real physics. Everything from here is presentation.

> **Try this:** Comment out the second `project(vx, vy, pf, dvg);` call in `fluidStep`. The breathing comes back. Eddies pile up and vanish instead of curling. Now comment out *both* projections. You get the step-7 problem: it moves, but expands outward. Projection is what separates "fluid motion" from "shapeless transport."

## Step 9: Bilinear Sampling and an Easing Line Grid

Time to fix the look. Replace the arrow visualization with a denser grid of *fixed* line segments. Each line stays at its anchor point forever; what changes is its angle and length, derived from the velocity field at its position. This is the "fixed grid, moving field" trick that gives Drift its identity.

Two pieces matter here:

**Bilinear sampling:**

Line at canvas pixel `(px, py)` doesn't sit on a cell center. It lives at some continuous `(fi, fj)` in cell-index space.

Find the 4 surrounding cells and weigh each by area:

```js
i0 = floor(fi)         j0 = floor(fj)
s  = fi - i0           u  = fj - j0
```

```figure
bilinear-weights
The point (fi, fj) among its 4 surrounding cells.
```

| Cell | Weight |
| --- | --- |
| `weight(i0, j0)` | `(1-s) * (1-u)` |
| `weight(i0+1, j0)` | `s * (1-u)` |
| `weight(i0, j0+1)` | `(1-s) * u` |
| `weight(i0+1, j0+1)` | `s * u` |

Sum: 1. Result varies smoothly inside the cell. Nearest-neighbor sampling would give blocky stairs.

**Easing toward the target:**

Don't snap a line to its new target angle each frame. Ease toward it with an exponential filter:

```js
k = 1 - exp(-EASE * dt)   // frame-rate independent
angle += (targetAngle - angle) * k
```

`EASE = 1.5` gives roughly 0.67-second time constant. Why? Real flowing ribbons lag the current; they curl OVER TIME, they don't whip around instantly. The lag IS the ribbon look.

```js canvas title="Step 9: Bilinear Sampling + Easing Line Grid" size=500x400 fluid
var NX = 60, NY = 44;
var N  = NX * NY;
function IX(i, j) { return i + NX * j; }

var vx  = new Float32Array(N);
var vy  = new Float32Array(N);
var vx0 = new Float32Array(N);
var vy0 = new Float32Array(N);
var pf  = new Float32Array(N);
var dvg = new Float32Array(N);

var t    = 0;
var last = performance.now();
var GRID_SPACING = 14;
var LINE_LENGTH  = 36;
var EASE         = 1.5;

function noise(x, y, t) {
  return (
    Math.sin(x * 0.9 + t * 0.7) +
    Math.cos(y * 1.1 - t * 0.5) +
    Math.sin((x + y) * 0.6 + t * 0.3) * 0.6
  );
}

function setBnd(b, x) {
  for (var i = 1; i < NX - 1; i++) {
    x[IX(i, 0)]      = b === 2 ? -x[IX(i, 1)]      : x[IX(i, 1)];
    x[IX(i, NY - 1)] = b === 2 ? -x[IX(i, NY - 2)] : x[IX(i, NY - 2)];
  }
  for (var j = 1; j < NY - 1; j++) {
    x[IX(0, j)]      = b === 1 ? -x[IX(1, j)]      : x[IX(1, j)];
    x[IX(NX - 1, j)] = b === 1 ? -x[IX(NX - 2, j)] : x[IX(NX - 2, j)];
  }
}

function diffuse(b, x, x0, diff, dt) {
  var a = dt * diff * (NX - 2) * (NY - 2);
  for (var k = 0; k < 4; k++) {
    for (var j = 1; j < NY - 1; j++) {
      for (var i = 1; i < NX - 1; i++) {
        x[IX(i, j)] = (x0[IX(i, j)] + a * (
          x[IX(i - 1, j)] + x[IX(i + 1, j)] +
          x[IX(i, j - 1)] + x[IX(i, j + 1)]
        )) / (1 + 4 * a);
      }
    }
    setBnd(b, x);
  }
}

function advect(b, d, d0, vxF, vyF, dt) {
  var dtx = dt * (NX - 2), dty = dt * (NY - 2);
  for (var j = 1; j < NY - 1; j++) {
    for (var i = 1; i < NX - 1; i++) {
      var x = i - dtx * vxF[IX(i, j)];
      var y = j - dty * vyF[IX(i, j)];
      if (x < 0.5) x = 0.5; if (x > NX - 1.5) x = NX - 1.5;
      if (y < 0.5) y = 0.5; if (y > NY - 1.5) y = NY - 1.5;
      var i0 = Math.floor(x), i1 = i0 + 1;
      var j0 = Math.floor(y), j1 = j0 + 1;
      var s1 = x - i0, s0 = 1 - s1;
      var t1 = y - j0, t0 = 1 - t1;
      d[IX(i, j)] =
        s0 * (t0 * d0[IX(i0, j0)] + t1 * d0[IX(i0, j1)]) +
        s1 * (t0 * d0[IX(i1, j0)] + t1 * d0[IX(i1, j1)]);
    }
  }
  setBnd(b, d);
}

function project(vxF, vyF, p, div) {
  var hx = 1.0 / NX;
  for (var j = 1; j < NY - 1; j++) {
    for (var i = 1; i < NX - 1; i++) {
      div[IX(i, j)] = -0.5 * hx * (
        vxF[IX(i + 1, j)] - vxF[IX(i - 1, j)] +
        vyF[IX(i, j + 1)] - vyF[IX(i, j - 1)]
      );
      p[IX(i, j)] = 0;
    }
  }
  setBnd(0, div); setBnd(0, p);
  for (var k = 0; k < 18; k++) {
    for (var j = 1; j < NY - 1; j++) {
      for (var i = 1; i < NX - 1; i++) {
        p[IX(i, j)] = (div[IX(i, j)] +
          p[IX(i - 1, j)] + p[IX(i + 1, j)] +
          p[IX(i, j - 1)] + p[IX(i, j + 1)]) / 4;
      }
    }
    setBnd(0, p);
  }
  for (var j = 1; j < NY - 1; j++) {
    for (var i = 1; i < NX - 1; i++) {
      vxF[IX(i, j)] -= 0.5 * (p[IX(i + 1, j)] - p[IX(i - 1, j)]) / hx;
      vyF[IX(i, j)] -= 0.5 * (p[IX(i, j + 1)] - p[IX(i, j - 1)]) / hx;
    }
  }
  setBnd(1, vxF); setBnd(2, vyF);
}

function injectForces(dt) {
  for (var j = 2; j < NY - 2; j += 2) {
    for (var i = 2; i < NX - 2; i += 2) {
      var a = noise(i * 0.08, j * 0.08, t * 0.3) * Math.PI;
      vx[IX(i, j)] += Math.cos(a) * 800 * dt;
      vy[IX(i, j)] += Math.sin(a) * 800 * dt;
    }
  }
}

function fluidStep(dt) {
  injectForces(dt);
  vx0.set(vx); vy0.set(vy);
  diffuse(1, vx, vx0, 0.00002, dt);
  diffuse(2, vy, vy0, 0.00002, dt);
  project(vx, vy, pf, dvg);
  vx0.set(vx); vy0.set(vy);
  advect(1, vx, vx0, vx0, vy0, dt);
  advect(2, vy, vy0, vx0, vy0, dt);
  project(vx, vy, pf, dvg);
  for (var k = 0; k < N; k++) { vx[k] *= 0.9995; vy[k] *= 0.9995; }
}

// Bilinear velocity sample at canvas pixel (px, py).
function sampleVelocity(px, py) {
  var fi = (px / w) * (NX - 2) + 1;
  var fj = (py / h) * (NY - 2) + 1;
  if (fi < 0.5) fi = 0.5; if (fi > NX - 1.5) fi = NX - 1.5;
  if (fj < 0.5) fj = 0.5; if (fj > NY - 1.5) fj = NY - 1.5;
  var i0 = Math.floor(fi), j0 = Math.floor(fj);
  var s = fi - i0, u = fj - j0;
  var a = IX(i0, j0), b = IX(i0 + 1, j0);
  var c = IX(i0, j0 + 1), d = IX(i0 + 1, j0 + 1);
  return {
    x: (1 - s) * (1 - u) * vx[a] + s * (1 - u) * vx[b] +
       (1 - s) * u * vx[c] + s * u * vx[d],
    y: (1 - s) * (1 - u) * vy[a] + s * (1 - u) * vy[b] +
       (1 - s) * u * vy[c] + s * u * vy[d],
  };
}

// Build a dense grid of line objects. Each line carries its CURRENT
// angle and length; we ease those toward the field's target every
// frame so lines lag the flow like real ribbons.
var lines = [];
for (var gy = GRID_SPACING / 2; gy < h; gy += GRID_SPACING) {
  for (var gx = GRID_SPACING / 2; gx < w; gx += GRID_SPACING) {
    lines.push({ x: gx, y: gy, angle: 0, len: 0 });
  }
}

function loop(now) {
  var dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  t += dt;

  fluidStep(1 / 220);

  ctx.fillStyle = '#06070d';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(200, 160, 240, 0.6)';
  ctx.lineWidth = 1.5;
  ctx.lineCap = 'round';

  // Exponential easing factor, frame-rate independent.
  var k = 1 - Math.exp(-EASE * dt);

  for (var i = 0; i < lines.length; i++) {
    var L = lines[i];
    var v = sampleVelocity(L.x, L.y);
    var mag = Math.sqrt(v.x * v.x + v.y * v.y);
    var targetAngle = Math.atan2(v.y, v.x);
    var norm = Math.min(1, Math.sqrt(mag) * 0.5);
    var targetLen = LINE_LENGTH * norm;

    // Shortest-arc angle interpolation so lines don't spin the
    // wrong way around the circle.
    var da = targetAngle - L.angle;
    while (da >  Math.PI) da -= Math.PI * 2;
    while (da < -Math.PI) da += Math.PI * 2;
    L.angle += da * k;
    L.len   += (targetLen - L.len) * k;

    if (L.len < 2) continue;

    var ex = L.x + Math.cos(L.angle) * L.len;
    var ey = L.y + Math.sin(L.angle) * L.len;
    ctx.beginPath();
    ctx.moveTo(L.x, L.y);
    ctx.lineTo(ex, ey);
    ctx.stroke();
  }

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
```

The arrows are gone. In their place is a much denser carpet of lines, each glued to its anchor, each curling slowly toward whatever direction the local fluid is pointing. Strong flow regions show long lines bunched together; calm regions collapse to nearly-invisible nubs. The lag from the easing factor makes the whole thing look like ribbons being pulled through space.

## Step 10: Color, Blending, and the Drift Look

Three rendering tricks are left between us and the screensaver: a real **palette**, the right **blending mode**, and a **per-line gradient**. Pull them in together.

**Palette interpolation:**

A 5-stop HSL palette: deep violet, then magenta, then coral, then gold, then cyan. Sample the palette at a value `t01` in `[0, 1]`:

```js
f = t01 * (n - 1)
i = floor(f)
k = f - i
color = lerp(palette[i], palette[i + 1], k)
```

What drives `t01`? Three signals blended:

- velocity magnitude (faster = brighter colors)
- position diagonal (sweeps hue across the canvas)
- slow temporal sine (the whole palette breathes)

**Blending and gradients:**

- `globalCompositeOperation = 'screen'`: Additive in the dark, saturating toward white in the bright. `'lighter'` (pure additive) blows out to harsh X-shapes where lines cross. `'screen'` stays in glow territory.
- Per-line gradient along the line: transparent at the anchor, becoming opaque at the tip. Lines read as STREAKS, not bars. Same trick Flux uses.

```js canvas title="Step 10: Palette + Blending + Gradient" size=500x400 fluid
var NX = 60, NY = 44;
var N  = NX * NY;
function IX(i, j) { return i + NX * j; }

var vx  = new Float32Array(N);
var vy  = new Float32Array(N);
var vx0 = new Float32Array(N);
var vy0 = new Float32Array(N);
var pf  = new Float32Array(N);
var dvg = new Float32Array(N);

var t    = 0;
var last = performance.now();
var GRID_SPACING = 14;
var LINE_LENGTH  = 50;
var LINE_WIDTH   = 2;
var EASE         = 1.5;

// Plasma palette: violet → magenta → coral → gold → cyan.
// Hues keep counting up past 360 (370 is the same hue as 10), so a
// blend between two stops always takes the short way round the color
// wheel: magenta reaches coral through red, not back through green.
var PALETTE = [
  [275, 80, 32],
  [320, 85, 50],
  [370, 90, 60],
  [405, 95, 65],
  [545, 90, 65],
];

function paletteColor(t01, alpha) {
  var n = PALETTE.length - 1;
  var f = Math.max(0, Math.min(1, t01)) * n;
  var i = Math.floor(f);
  var k = f - i;
  var a = PALETTE[i], b = PALETTE[Math.min(n, i + 1)];
  var h = a[0] + (b[0] - a[0]) * k;
  var s = a[1] + (b[1] - a[1]) * k;
  var l = a[2] + (b[2] - a[2]) * k;
  return 'hsla(' + h + ',' + s + '%,' + l + '%,' + alpha + ')';
}

function noise(x, y, t) {
  return (
    Math.sin(x * 0.9 + t * 0.7) +
    Math.cos(y * 1.1 - t * 0.5) +
    Math.sin((x + y) * 0.6 + t * 0.3) * 0.6
  );
}

function setBnd(b, x) {
  for (var i = 1; i < NX - 1; i++) {
    x[IX(i, 0)]      = b === 2 ? -x[IX(i, 1)]      : x[IX(i, 1)];
    x[IX(i, NY - 1)] = b === 2 ? -x[IX(i, NY - 2)] : x[IX(i, NY - 2)];
  }
  for (var j = 1; j < NY - 1; j++) {
    x[IX(0, j)]      = b === 1 ? -x[IX(1, j)]      : x[IX(1, j)];
    x[IX(NX - 1, j)] = b === 1 ? -x[IX(NX - 2, j)] : x[IX(NX - 2, j)];
  }
}

function diffuse(b, x, x0, diff, dt) {
  var a = dt * diff * (NX - 2) * (NY - 2);
  for (var k = 0; k < 4; k++) {
    for (var j = 1; j < NY - 1; j++) {
      for (var i = 1; i < NX - 1; i++) {
        x[IX(i, j)] = (x0[IX(i, j)] + a * (
          x[IX(i - 1, j)] + x[IX(i + 1, j)] +
          x[IX(i, j - 1)] + x[IX(i, j + 1)]
        )) / (1 + 4 * a);
      }
    }
    setBnd(b, x);
  }
}

function advect(b, d, d0, vxF, vyF, dt) {
  var dtx = dt * (NX - 2), dty = dt * (NY - 2);
  for (var j = 1; j < NY - 1; j++) {
    for (var i = 1; i < NX - 1; i++) {
      var x = i - dtx * vxF[IX(i, j)];
      var y = j - dty * vyF[IX(i, j)];
      if (x < 0.5) x = 0.5; if (x > NX - 1.5) x = NX - 1.5;
      if (y < 0.5) y = 0.5; if (y > NY - 1.5) y = NY - 1.5;
      var i0 = Math.floor(x), i1 = i0 + 1;
      var j0 = Math.floor(y), j1 = j0 + 1;
      var s1 = x - i0, s0 = 1 - s1;
      var t1 = y - j0, t0 = 1 - t1;
      d[IX(i, j)] =
        s0 * (t0 * d0[IX(i0, j0)] + t1 * d0[IX(i0, j1)]) +
        s1 * (t0 * d0[IX(i1, j0)] + t1 * d0[IX(i1, j1)]);
    }
  }
  setBnd(b, d);
}

function project(vxF, vyF, p, div) {
  var hx = 1.0 / NX;
  for (var j = 1; j < NY - 1; j++) {
    for (var i = 1; i < NX - 1; i++) {
      div[IX(i, j)] = -0.5 * hx * (
        vxF[IX(i + 1, j)] - vxF[IX(i - 1, j)] +
        vyF[IX(i, j + 1)] - vyF[IX(i, j - 1)]
      );
      p[IX(i, j)] = 0;
    }
  }
  setBnd(0, div); setBnd(0, p);
  for (var k = 0; k < 18; k++) {
    for (var j = 1; j < NY - 1; j++) {
      for (var i = 1; i < NX - 1; i++) {
        p[IX(i, j)] = (div[IX(i, j)] +
          p[IX(i - 1, j)] + p[IX(i + 1, j)] +
          p[IX(i, j - 1)] + p[IX(i, j + 1)]) / 4;
      }
    }
    setBnd(0, p);
  }
  for (var j = 1; j < NY - 1; j++) {
    for (var i = 1; i < NX - 1; i++) {
      vxF[IX(i, j)] -= 0.5 * (p[IX(i + 1, j)] - p[IX(i - 1, j)]) / hx;
      vyF[IX(i, j)] -= 0.5 * (p[IX(i, j + 1)] - p[IX(i, j - 1)]) / hx;
    }
  }
  setBnd(1, vxF); setBnd(2, vyF);
}

function injectForces(dt) {
  for (var j = 2; j < NY - 2; j += 2) {
    for (var i = 2; i < NX - 2; i += 2) {
      var a = noise(i * 0.08, j * 0.08, t * 0.3) * Math.PI;
      vx[IX(i, j)] += Math.cos(a) * 800 * dt;
      vy[IX(i, j)] += Math.sin(a) * 800 * dt;
    }
  }
}

function fluidStep(dt) {
  injectForces(dt);
  vx0.set(vx); vy0.set(vy);
  diffuse(1, vx, vx0, 0.00002, dt);
  diffuse(2, vy, vy0, 0.00002, dt);
  project(vx, vy, pf, dvg);
  vx0.set(vx); vy0.set(vy);
  advect(1, vx, vx0, vx0, vy0, dt);
  advect(2, vy, vy0, vx0, vy0, dt);
  project(vx, vy, pf, dvg);
  for (var k = 0; k < N; k++) { vx[k] *= 0.9995; vy[k] *= 0.9995; }
}

function sampleVelocity(px, py) {
  var fi = (px / w) * (NX - 2) + 1;
  var fj = (py / h) * (NY - 2) + 1;
  if (fi < 0.5) fi = 0.5; if (fi > NX - 1.5) fi = NX - 1.5;
  if (fj < 0.5) fj = 0.5; if (fj > NY - 1.5) fj = NY - 1.5;
  var i0 = Math.floor(fi), j0 = Math.floor(fj);
  var s = fi - i0, u = fj - j0;
  var a = IX(i0, j0), b = IX(i0 + 1, j0);
  var c = IX(i0, j0 + 1), d = IX(i0 + 1, j0 + 1);
  return {
    x: (1 - s) * (1 - u) * vx[a] + s * (1 - u) * vx[b] +
       (1 - s) * u * vx[c] + s * u * vx[d],
    y: (1 - s) * (1 - u) * vy[a] + s * (1 - u) * vy[b] +
       (1 - s) * u * vy[c] + s * u * vy[d],
  };
}

var lines = [];
for (var gy = GRID_SPACING / 2; gy < h; gy += GRID_SPACING) {
  for (var gx = GRID_SPACING / 2; gx < w; gx += GRID_SPACING) {
    lines.push({ x: gx, y: gy, angle: 0, len: 0, tone: 0 });
  }
}

function loop(now) {
  var dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  t += dt;

  fluidStep(1 / 220);

  ctx.fillStyle = '#06070d';
  ctx.fillRect(0, 0, w, h);

  // 'screen' blends additively in the dark but caps at white, so
  // dense crossings glow softly instead of blowing out.
  ctx.globalCompositeOperation = 'screen';
  ctx.lineWidth = LINE_WIDTH;
  ctx.lineCap = 'round';

  var k = 1 - Math.exp(-EASE * dt);

  for (var i = 0; i < lines.length; i++) {
    var L = lines[i];
    var v = sampleVelocity(L.x, L.y);
    var mag = Math.sqrt(v.x * v.x + v.y * v.y);
    var targetAngle = Math.atan2(v.y, v.x);
    var norm = Math.min(1, Math.sqrt(mag) * 0.5);
    var targetLen = LINE_LENGTH * norm;

    // Tone blends three signals: velocity magnitude, position
    // (so colors sweep across the canvas), and a slow temporal sine.
    // Speed sets the place in the palette: still water is violet, a
    // speed of 12 or more is cyan. (norm would not do here: it hits 1
    // at a speed of 4, and most of this flow is faster.) Position and
    // time then shift that by up to 0.15 and 0.1 either way.
    // paletteColor clamps whatever lands outside 0 to 1.
    var positional = (L.x / w + L.y / h) * 0.5;
    var temporal   = 0.5 + 0.5 * Math.sin(t * 0.12);
    var targetTone = Math.min(1, mag / 12) +
      (positional - 0.5) * 0.3 + (temporal - 0.5) * 0.2;

    var da = targetAngle - L.angle;
    while (da >  Math.PI) da -= Math.PI * 2;
    while (da < -Math.PI) da += Math.PI * 2;
    L.angle += da * k;
    L.len   += (targetLen  - L.len)  * k;
    L.tone  += (targetTone - L.tone) * k;

    if (L.len < 2) continue;

    var ex = L.x + Math.cos(L.angle) * L.len;
    var ey = L.y + Math.sin(L.angle) * L.len;

    // Linear gradient from transparent anchor to opaque tip.
    var grad = ctx.createLinearGradient(L.x, L.y, ex, ey);
    grad.addColorStop(0.0, paletteColor(L.tone, 0));
    grad.addColorStop(0.4, paletteColor(L.tone, 0.08));
    grad.addColorStop(1.0, paletteColor(L.tone, 0.55));
    ctx.strokeStyle = grad;

    ctx.beginPath();
    ctx.moveTo(L.x, L.y);
    ctx.lineTo(ex, ey);
    ctx.stroke();
  }

  ctx.globalCompositeOperation = 'source-over';

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
```

That is starting to look like a screensaver. Plasma colors sweep across the canvas in slow bands, lines glow where they bunch, dark regions look like deep space. The motion is real fluid motion. There is one annoying problem: when the demo starts, every line is at `angle: 0, len: 0, tone: 0`. For the first second or two you see a parking lot of identical hairs while the field warms up. We fix that next.

## Step 11: Pre-warming and Wandering Eddies

Two small additions, both invisible if you do them right.

**Pre-warming.** Before the first `requestAnimationFrame`, run 240 fluid steps in a tight synchronous loop. That is four seconds of simulated time. Forces inject, advection carries them, projection sculpts them, the field reaches a steady-state energy where damping balances injection. When the user finally sees the canvas, the flow is already in full swing.

The lines need the same head start, or they would still spend their first second growing out of `len: 0`. So right after the line grid is built, one more loop sets each line's `angle`, `len` and `tone` straight to the values the draw loop would ease it toward: sample the pre-warmed field at the line's anchor, run the same target formulas, and assign instead of easing.

**Drifting noise origin.** If the noise we sample is always evaluated at the same coordinates, eddies form at fixed canvas positions and just morph in place. To get them to *wander*, offset the noise input by a slowly-drifting amount. Two slow sines at incommensurate frequencies will never repeat exactly, so the eddy positions wander aperiodically across the canvas. This is the trick that gives Drift its characteristic gliding motion.

**The wandering offset:**

```js
driftX = sin(t * 0.07) * 60 + cos(t * 0.041) * 40
driftY = cos(t * 0.063) * 45 + sin(t * 0.033) * 30
```

Two oscillators at frequencies whose ratio is irrational. Their sum traces a Lissajous-like path that never repeats.

Use as:

```js
noise( (i + driftX) * 0.035, (j + driftY) * 0.035, t * 0.04 )
```

Result: one or two large eddies that glide around the canvas instead of being pinned to fixed spots.

```js canvas title="Step 11: Pre-warmed + Wandering Eddies" size=500x400 fluid
var NX = 60, NY = 44;
var N  = NX * NY;
function IX(i, j) { return i + NX * j; }

var vx  = new Float32Array(N);
var vy  = new Float32Array(N);
var vx0 = new Float32Array(N);
var vy0 = new Float32Array(N);
var pf  = new Float32Array(N);
var dvg = new Float32Array(N);

var t    = 0;
var last = performance.now();
var GRID_SPACING = 14;
var LINE_LENGTH  = 60;
var LINE_WIDTH   = 2;
var EASE         = 1.5;

var PALETTE = [
  [275, 80, 32], [320, 85, 50], [370, 90, 60],
  [405, 95, 65], [545, 90, 65],
];

function paletteColor(t01, alpha) {
  var n = PALETTE.length - 1;
  var f = Math.max(0, Math.min(1, t01)) * n;
  var i = Math.floor(f);
  var k = f - i;
  var a = PALETTE[i], b = PALETTE[Math.min(n, i + 1)];
  return 'hsla(' +
    (a[0] + (b[0] - a[0]) * k) + ',' +
    (a[1] + (b[1] - a[1]) * k) + '%,' +
    (a[2] + (b[2] - a[2]) * k) + '%,' + alpha + ')';
}

function noise(x, y, t) {
  return (
    Math.sin(x * 0.9 + t * 0.7) +
    Math.cos(y * 1.1 - t * 0.5) +
    Math.sin((x + y) * 0.6 + t * 0.3) * 0.6
  );
}

function setBnd(b, x) {
  for (var i = 1; i < NX - 1; i++) {
    x[IX(i, 0)]      = b === 2 ? -x[IX(i, 1)]      : x[IX(i, 1)];
    x[IX(i, NY - 1)] = b === 2 ? -x[IX(i, NY - 2)] : x[IX(i, NY - 2)];
  }
  for (var j = 1; j < NY - 1; j++) {
    x[IX(0, j)]      = b === 1 ? -x[IX(1, j)]      : x[IX(1, j)];
    x[IX(NX - 1, j)] = b === 1 ? -x[IX(NX - 2, j)] : x[IX(NX - 2, j)];
  }
}

function diffuse(b, x, x0, diff, dt) {
  var a = dt * diff * (NX - 2) * (NY - 2);
  for (var k = 0; k < 4; k++) {
    for (var j = 1; j < NY - 1; j++) {
      for (var i = 1; i < NX - 1; i++) {
        x[IX(i, j)] = (x0[IX(i, j)] + a * (
          x[IX(i - 1, j)] + x[IX(i + 1, j)] +
          x[IX(i, j - 1)] + x[IX(i, j + 1)]
        )) / (1 + 4 * a);
      }
    }
    setBnd(b, x);
  }
}

function advect(b, d, d0, vxF, vyF, dt) {
  var dtx = dt * (NX - 2), dty = dt * (NY - 2);
  for (var j = 1; j < NY - 1; j++) {
    for (var i = 1; i < NX - 1; i++) {
      var x = i - dtx * vxF[IX(i, j)];
      var y = j - dty * vyF[IX(i, j)];
      if (x < 0.5) x = 0.5; if (x > NX - 1.5) x = NX - 1.5;
      if (y < 0.5) y = 0.5; if (y > NY - 1.5) y = NY - 1.5;
      var i0 = Math.floor(x), i1 = i0 + 1;
      var j0 = Math.floor(y), j1 = j0 + 1;
      var s1 = x - i0, s0 = 1 - s1;
      var t1 = y - j0, t0 = 1 - t1;
      d[IX(i, j)] =
        s0 * (t0 * d0[IX(i0, j0)] + t1 * d0[IX(i0, j1)]) +
        s1 * (t0 * d0[IX(i1, j0)] + t1 * d0[IX(i1, j1)]);
    }
  }
  setBnd(b, d);
}

function project(vxF, vyF, p, div) {
  var hx = 1.0 / NX;
  for (var j = 1; j < NY - 1; j++) {
    for (var i = 1; i < NX - 1; i++) {
      div[IX(i, j)] = -0.5 * hx * (
        vxF[IX(i + 1, j)] - vxF[IX(i - 1, j)] +
        vyF[IX(i, j + 1)] - vyF[IX(i, j - 1)]
      );
      p[IX(i, j)] = 0;
    }
  }
  setBnd(0, div); setBnd(0, p);
  for (var k = 0; k < 18; k++) {
    for (var j = 1; j < NY - 1; j++) {
      for (var i = 1; i < NX - 1; i++) {
        p[IX(i, j)] = (div[IX(i, j)] +
          p[IX(i - 1, j)] + p[IX(i + 1, j)] +
          p[IX(i, j - 1)] + p[IX(i, j + 1)]) / 4;
      }
    }
    setBnd(0, p);
  }
  for (var j = 1; j < NY - 1; j++) {
    for (var i = 1; i < NX - 1; i++) {
      vxF[IX(i, j)] -= 0.5 * (p[IX(i + 1, j)] - p[IX(i - 1, j)]) / hx;
      vyF[IX(i, j)] -= 0.5 * (p[IX(i, j + 1)] - p[IX(i, j - 1)]) / hx;
    }
  }
  setBnd(1, vxF); setBnd(2, vyF);
}

// Wandering noise origin: two slow oscillators per axis. The sum
// has no exact period, so eddies translate around the canvas
// instead of being pinned to fixed locations.
function injectForces(dt) {
  var driftX = Math.sin(t * 0.07) * 60 + Math.cos(t * 0.041) * 40;
  var driftY = Math.cos(t * 0.063) * 45 + Math.sin(t * 0.033) * 30;
  var s = 800;
  for (var j = 2; j < NY - 2; j += 2) {
    for (var i = 2; i < NX - 2; i += 2) {
      var a = noise(
        (i + driftX) * 0.035,
        (j + driftY) * 0.035,
        t * 0.04
      ) * Math.PI;
      vx[IX(i, j)] += Math.cos(a) * s * dt;
      vy[IX(i, j)] += Math.sin(a) * s * dt;
    }
  }
}

function fluidStep(dt) {
  injectForces(dt);
  vx0.set(vx); vy0.set(vy);
  diffuse(1, vx, vx0, 0.00002, dt);
  diffuse(2, vy, vy0, 0.00002, dt);
  project(vx, vy, pf, dvg);
  vx0.set(vx); vy0.set(vy);
  advect(1, vx, vx0, vx0, vy0, dt);
  advect(2, vy, vy0, vx0, vy0, dt);
  project(vx, vy, pf, dvg);
  for (var k = 0; k < N; k++) { vx[k] *= 0.9995; vy[k] *= 0.9995; }
}

// Pre-warm: 240 fluid steps = ~4s of simulated time. By the time
// the first frame draws, the field has fully-developed eddies.
for (var w_ = 0; w_ < 240; w_++) fluidStep(1 / 60);

function sampleVelocity(px, py) {
  var fi = (px / w) * (NX - 2) + 1;
  var fj = (py / h) * (NY - 2) + 1;
  if (fi < 0.5) fi = 0.5; if (fi > NX - 1.5) fi = NX - 1.5;
  if (fj < 0.5) fj = 0.5; if (fj > NY - 1.5) fj = NY - 1.5;
  var i0 = Math.floor(fi), j0 = Math.floor(fj);
  var s = fi - i0, u = fj - j0;
  var a = IX(i0, j0), b = IX(i0 + 1, j0);
  var c = IX(i0, j0 + 1), d = IX(i0 + 1, j0 + 1);
  return {
    x: (1 - s) * (1 - u) * vx[a] + s * (1 - u) * vx[b] +
       (1 - s) * u * vx[c] + s * u * vx[d],
    y: (1 - s) * (1 - u) * vy[a] + s * (1 - u) * vy[b] +
       (1 - s) * u * vy[c] + s * u * vy[d],
  };
}

var lines = [];
for (var gy = GRID_SPACING / 2; gy < h; gy += GRID_SPACING) {
  for (var gx = GRID_SPACING / 2; gx < w; gx += GRID_SPACING) {
    lines.push({ x: gx, y: gy, angle: 0, len: 0, tone: 0 });
  }
}

// Settle the lines too. Each one starts at the angle, length and
// tone the loop below would ease it toward (same formulas), so the
// first frame shows the pre-warmed flow at full size instead of
// lines growing out of nothing.
for (var i = 0; i < lines.length; i++) {
  var L = lines[i];
  var v = sampleVelocity(L.x, L.y);
  var mag = Math.sqrt(v.x * v.x + v.y * v.y);
  var norm = Math.min(1, Math.sqrt(mag) * 0.5);
  var positional = (L.x / w + L.y / h) * 0.5;
  var temporal   = 0.5 + 0.5 * Math.sin(t * 0.12);
  L.angle = Math.atan2(v.y, v.x);
  L.len   = LINE_LENGTH * norm;
  L.tone  = Math.min(1, mag / 12) +
    (positional - 0.5) * 0.3 + (temporal - 0.5) * 0.2;
}

function loop(now) {
  var dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  t += dt;

  fluidStep(1 / 220);

  ctx.fillStyle = '#06070d';
  ctx.fillRect(0, 0, w, h);

  ctx.globalCompositeOperation = 'screen';
  ctx.lineWidth = LINE_WIDTH;
  ctx.lineCap = 'round';

  var k = 1 - Math.exp(-EASE * dt);

  for (var i = 0; i < lines.length; i++) {
    var L = lines[i];
    var v = sampleVelocity(L.x, L.y);
    var mag = Math.sqrt(v.x * v.x + v.y * v.y);
    var targetAngle = Math.atan2(v.y, v.x);
    var norm = Math.min(1, Math.sqrt(mag) * 0.5);
    var targetLen = LINE_LENGTH * norm;

    var positional = (L.x / w + L.y / h) * 0.5;
    var temporal   = 0.5 + 0.5 * Math.sin(t * 0.12);
    var targetTone = Math.min(1, mag / 12) +
      (positional - 0.5) * 0.3 + (temporal - 0.5) * 0.2;

    var da = targetAngle - L.angle;
    while (da >  Math.PI) da -= Math.PI * 2;
    while (da < -Math.PI) da += Math.PI * 2;
    L.angle += da * k;
    L.len   += (targetLen  - L.len)  * k;
    L.tone  += (targetTone - L.tone) * k;

    if (L.len < 2) continue;

    var ex = L.x + Math.cos(L.angle) * L.len;
    var ey = L.y + Math.sin(L.angle) * L.len;
    var grad = ctx.createLinearGradient(L.x, L.y, ex, ey);
    grad.addColorStop(0.0, paletteColor(L.tone, 0));
    grad.addColorStop(0.4, paletteColor(L.tone, 0.08));
    grad.addColorStop(1.0, paletteColor(L.tone, 0.55));
    ctx.strokeStyle = grad;

    ctx.beginPath();
    ctx.moveTo(L.x, L.y);
    ctx.lineTo(ex, ey);
    ctx.stroke();
  }

  ctx.globalCompositeOperation = 'source-over';

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
```

The opening frame is no longer a parking lot. It shows an already-flowing field, because we ran the simulation forward four seconds before drawing and started every line at its settled angle, length and tone. And if you let it run, the bright eddies *travel* across the canvas instead of pulsing in place. We are one demo away from Drift.

## Step 12: The Final Boss

Everything pulls together. The last demo scales the grid to the canvas (mobile gets fewer cells, big monitors get more), pools its line objects once at startup so the hot loop never creates a line, and culls cells where the field is too weak to bother drawing. This is the same code you saw at the end of Lesson 8, finally explained.

**Performance choices:**

Scale everything to canvas width:

| Setting | Value |
| --- | --- |
| `GRID_SPACING` | `max(20, w / 55)` (fewer lines on small canvases) |
| `LINE_LENGTH` | `max(60, w / 8)` |
| `LINE_WIDTH` | `max(2,  w / 240)` |
| `NX` | `clamp(round(w/14), 40, 96)` |

Object pool:

- Build the `lines[]` array ONCE at startup.
- Each frame, mutate `{ angle, len, tone }` in place.
- No line objects are created in the loop, so the garbage collector has far less to do.

Culling:

```js
if (line.len < MIN_LINE) continue;
```

Skips lines too short to see. This flow is strong nearly everywhere, so it almost never fires.

```js canvas title="Step 12: The Drift" size=500x400 fluid
// Final Drift. Same code as the Lesson 8 demo, fully explained now.
// Phase A: grid + noise (steps 1-3, abandoned).
// Phase B: velocity grid, diffusion, walls (steps 4-6).
// Phase C: advection + pressure projection (steps 7-8).
// Phase D: bilinear sampling + easing line grid + palette (steps 9-10).
// Phase E: pre-warming, wandering eddies, pooling, culling (steps 11-12).

// Scale everything to the canvas width so the demo looks right at
// any size from a phone to a wide monitor.
var GRID_SPACING = Math.max(20, Math.round(w / 55));
var LINE_LENGTH  = Math.max(60, w / 8);
var LINE_WIDTH   = Math.max(2,  w / 240);
var MIN_LINE     = 2;
var EASE         = 1.5;
var t = 0;
var last = performance.now();

// Fluid grid. Bigger NX = more detail but quadratic solver cost.
var NX = Math.max(40, Math.min(96, Math.round(w / 14)));
var NY = Math.max(28, Math.round(NX * h / w));
var N  = NX * NY;
function IX(i, j) { return i + NX * j; }

var vx  = new Float32Array(N);
var vy  = new Float32Array(N);
var vx0 = new Float32Array(N);
var vy0 = new Float32Array(N);
var pf  = new Float32Array(N);
var dvg = new Float32Array(N);

// Hues keep counting up past 360 (370 is the same hue as 10), so a
// blend between two stops takes the short way round the color wheel.
var PALETTE = [
  [275, 80, 32],   // deep violet
  [320, 85, 50],   // magenta
  [370, 90, 60],   // coral
  [405, 95, 65],   // gold
  [545, 90, 65],   // cyan
];

function paletteColor(t01, alpha) {
  var n = PALETTE.length - 1;
  var f = Math.max(0, Math.min(1, t01)) * n;
  var i = Math.floor(f);
  var k = f - i;
  var a = PALETTE[i], b = PALETTE[Math.min(n, i + 1)];
  return 'hsla(' +
    (a[0] + (b[0] - a[0]) * k) + ',' +
    (a[1] + (b[1] - a[1]) * k) + '%,' +
    (a[2] + (b[2] - a[2]) * k) + '%,' + alpha + ')';
}

function noise(x, y, t) {
  return (
    Math.sin(x * 0.9 + t * 0.7) +
    Math.cos(y * 1.1 - t * 0.5) +
    Math.sin((x + y) * 0.6 + t * 0.3) * 0.6
  );
}

function setBnd(b, x) {
  for (var i = 1; i < NX - 1; i++) {
    x[IX(i, 0)]      = b === 2 ? -x[IX(i, 1)]      : x[IX(i, 1)];
    x[IX(i, NY - 1)] = b === 2 ? -x[IX(i, NY - 2)] : x[IX(i, NY - 2)];
  }
  for (var j = 1; j < NY - 1; j++) {
    x[IX(0, j)]      = b === 1 ? -x[IX(1, j)]      : x[IX(1, j)];
    x[IX(NX - 1, j)] = b === 1 ? -x[IX(NX - 2, j)] : x[IX(NX - 2, j)];
  }
}

function diffuse(b, x, x0, diff, dt) {
  var a = dt * diff * (NX - 2) * (NY - 2);
  for (var k = 0; k < 4; k++) {
    for (var j = 1; j < NY - 1; j++) {
      for (var i = 1; i < NX - 1; i++) {
        x[IX(i, j)] = (x0[IX(i, j)] + a * (
          x[IX(i - 1, j)] + x[IX(i + 1, j)] +
          x[IX(i, j - 1)] + x[IX(i, j + 1)]
        )) / (1 + 4 * a);
      }
    }
    setBnd(b, x);
  }
}

function advect(b, d, d0, vxF, vyF, dt) {
  var dtx = dt * (NX - 2), dty = dt * (NY - 2);
  for (var j = 1; j < NY - 1; j++) {
    for (var i = 1; i < NX - 1; i++) {
      var x = i - dtx * vxF[IX(i, j)];
      var y = j - dty * vyF[IX(i, j)];
      if (x < 0.5) x = 0.5; if (x > NX - 1.5) x = NX - 1.5;
      if (y < 0.5) y = 0.5; if (y > NY - 1.5) y = NY - 1.5;
      var i0 = Math.floor(x), i1 = i0 + 1;
      var j0 = Math.floor(y), j1 = j0 + 1;
      var s1 = x - i0, s0 = 1 - s1;
      var t1 = y - j0, t0 = 1 - t1;
      d[IX(i, j)] =
        s0 * (t0 * d0[IX(i0, j0)] + t1 * d0[IX(i0, j1)]) +
        s1 * (t0 * d0[IX(i1, j0)] + t1 * d0[IX(i1, j1)]);
    }
  }
  setBnd(b, d);
}

function project(vxF, vyF, p, div) {
  var hx = 1.0 / NX;
  for (var j = 1; j < NY - 1; j++) {
    for (var i = 1; i < NX - 1; i++) {
      div[IX(i, j)] = -0.5 * hx * (
        vxF[IX(i + 1, j)] - vxF[IX(i - 1, j)] +
        vyF[IX(i, j + 1)] - vyF[IX(i, j - 1)]
      );
      p[IX(i, j)] = 0;
    }
  }
  setBnd(0, div); setBnd(0, p);
  for (var k = 0; k < 18; k++) {
    for (var j = 1; j < NY - 1; j++) {
      for (var i = 1; i < NX - 1; i++) {
        p[IX(i, j)] = (div[IX(i, j)] +
          p[IX(i - 1, j)] + p[IX(i + 1, j)] +
          p[IX(i, j - 1)] + p[IX(i, j + 1)]) / 4;
      }
    }
    setBnd(0, p);
  }
  for (var j = 1; j < NY - 1; j++) {
    for (var i = 1; i < NX - 1; i++) {
      vxF[IX(i, j)] -= 0.5 * (p[IX(i + 1, j)] - p[IX(i - 1, j)]) / hx;
      vyF[IX(i, j)] -= 0.5 * (p[IX(i, j + 1)] - p[IX(i, j - 1)]) / hx;
    }
  }
  setBnd(1, vxF); setBnd(2, vyF);
}

function injectForces(dt) {
  // Two slow oscillators per axis. Their sum never repeats exactly,
  // so the eddy positions wander indefinitely.
  var driftX = Math.sin(t * 0.07) * 60 + Math.cos(t * 0.041) * 40;
  var driftY = Math.cos(t * 0.063) * 45 + Math.sin(t * 0.033) * 30;
  var s = 800;
  for (var j = 2; j < NY - 2; j += 2) {
    for (var i = 2; i < NX - 2; i += 2) {
      var a = noise(
        (i + driftX) * 0.035,
        (j + driftY) * 0.035,
        t * 0.04
      ) * Math.PI;
      vx[IX(i, j)] += Math.cos(a) * s * dt;
      vy[IX(i, j)] += Math.sin(a) * s * dt;
    }
  }
}

function fluidStep(dt) {
  injectForces(dt);
  vx0.set(vx); vy0.set(vy);
  diffuse(1, vx, vx0, 0.00002, dt);
  diffuse(2, vy, vy0, 0.00002, dt);
  project(vx, vy, pf, dvg);
  vx0.set(vx); vy0.set(vy);
  advect(1, vx, vx0, vx0, vy0, dt);
  advect(2, vy, vy0, vx0, vy0, dt);
  project(vx, vy, pf, dvg);
  for (var i = 0; i < N; i++) {
    vx[i] *= 0.9995;
    vy[i] *= 0.9995;
  }
}

// Pre-warm 4 seconds of simulated time so the first visible frame
// already shows a fully developed flow.
for (var w_ = 0; w_ < 240; w_++) fluidStep(1 / 60);

function sampleVelocity(px, py) {
  var fi = (px / w) * (NX - 2) + 1;
  var fj = (py / h) * (NY - 2) + 1;
  if (fi < 0.5) fi = 0.5; if (fi > NX - 1.5) fi = NX - 1.5;
  if (fj < 0.5) fj = 0.5; if (fj > NY - 1.5) fj = NY - 1.5;
  var i0 = Math.floor(fi), j0 = Math.floor(fj);
  var s = fi - i0, u = fj - j0;
  var a = IX(i0, j0), b = IX(i0 + 1, j0);
  var c = IX(i0, j0 + 1), d = IX(i0 + 1, j0 + 1);
  return {
    x: (1 - s) * (1 - u) * vx[a] + s * (1 - u) * vx[b] +
       (1 - s) * u * vx[c] + s * u * vx[d],
    y: (1 - s) * (1 - u) * vy[a] + s * (1 - u) * vy[b] +
       (1 - s) * u * vy[c] + s * u * vy[d],
  };
}

// Pool: one line per grid cell, allocated once, mutated in place.
var lines = [];
for (var gy = GRID_SPACING / 2; gy < h; gy += GRID_SPACING) {
  for (var gx = GRID_SPACING / 2; gx < w; gx += GRID_SPACING) {
    lines.push({ x: gx, y: gy, angle: 0, len: 0, tone: 0 });
  }
}

// Settle the lines too: start each one at the angle, length and tone
// the loop would ease it toward, so the first frame is the full flow.
for (var i = 0; i < lines.length; i++) {
  var L = lines[i];
  var v = sampleVelocity(L.x, L.y);
  var mag = Math.sqrt(v.x * v.x + v.y * v.y);
  var norm = Math.min(1, Math.sqrt(mag) * 0.5);
  var positional = (L.x / w + L.y / h) * 0.5;
  var temporal   = 0.5 + 0.5 * Math.sin(t * 0.12);
  L.angle = Math.atan2(v.y, v.x);
  L.len   = LINE_LENGTH * norm;
  L.tone  = Math.min(1, mag / 12) +
    (positional - 0.5) * 0.3 + (temporal - 0.5) * 0.2;
}

function loop(now) {
  var dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  t += dt;

  fluidStep(1 / 220);

  ctx.fillStyle = '#06070d';
  ctx.fillRect(0, 0, w, h);

  ctx.globalCompositeOperation = 'screen';
  ctx.lineWidth = LINE_WIDTH;
  ctx.lineCap = 'round';

  var k = 1 - Math.exp(-EASE * dt);

  for (var i = 0; i < lines.length; i++) {
    var L = lines[i];
    var v = sampleVelocity(L.x, L.y);
    var mag = Math.sqrt(v.x * v.x + v.y * v.y);
    var targetAngle = Math.atan2(v.y, v.x);
    var norm = Math.min(1, Math.sqrt(mag) * 0.5);
    var targetLen = LINE_LENGTH * norm;

    var positional = (L.x / w + L.y / h) * 0.5;
    var temporal   = 0.5 + 0.5 * Math.sin(t * 0.12);
    var targetTone = Math.min(1, mag / 12) +
      (positional - 0.5) * 0.3 + (temporal - 0.5) * 0.2;

    var da = targetAngle - L.angle;
    while (da >  Math.PI) da -= Math.PI * 2;
    while (da < -Math.PI) da += Math.PI * 2;
    L.angle += da * k;
    L.len   += (targetLen  - L.len)  * k;
    L.tone  += (targetTone - L.tone) * k;

    // Cull lines too short to see (calm zones).
    if (L.len < MIN_LINE) continue;

    var ex = L.x + Math.cos(L.angle) * L.len;
    var ey = L.y + Math.sin(L.angle) * L.len;

    var grad = ctx.createLinearGradient(L.x, L.y, ex, ey);
    grad.addColorStop(0.0, paletteColor(L.tone, 0));
    grad.addColorStop(0.4, paletteColor(L.tone, 0.08));
    grad.addColorStop(1.0, paletteColor(L.tone, 0.55));
    ctx.strokeStyle = grad;

    ctx.beginPath();
    ctx.moveTo(L.x, L.y);
    ctx.lineTo(ex, ey);
    ctx.stroke();
  }

  ctx.globalCompositeOperation = 'source-over';

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
```

> **Try this:** Comment out the second `project()` call in `fluidStep` and watch the flow lose its incompressibility. Eddies pile up or vanish into nothing, exactly the visual difference between Drift and a noise-only field. Push the force amplitude `s` from `800` to `2000` for a hurricane. Drop the damping from `0.9995` to `0.9999` and you will see almost no change: advection and projection already remove far more energy than the damping does. Swap the `PALETTE` for cool blues (`[200,90,30], [195,85,50], [180,80,65], [165,70,75], [210,60,85]`) for the Poolside theme.

## What You Built

> **You shipped a real-time fluid simulation.** Forces inject; diffusion smooths; pressure projection enforces incompressibility; advection carries the field through itself. On top of that, a static grid of line segments samples the field with bilinear interpolation, eases toward its target angle and length, and renders with a plasma palette and screen blending. Everything in this chapter (every demo from step 1 forward) exists in roughly 200 lines of JavaScript, with no library, no GPU, and no line objects allocated in the hot loop.
>
> Real-time fluid simulation was a SIGGRAPH paper in 1999. Twenty-five years later it runs in a browser tab on a budget laptop while you read this. That is the gradient the web has been climbing.

## Where to Go Next

This chapter ends the Canvas Lab. Some directions to take what you learned:

- **Add dye/density:** the same fluid solver can carry a scalar field (color, temperature, dye concentration). Render it as a heat map instead of arrows or lines. See Stam's original paper for the full equations.
- **MacCormack advection:** Flux uses a second-order advection scheme that loses far less energy than vanilla semi-Lagrangian. The fix is two semi-Lagrangian passes (forward + reverse) blended together.
- **Move it to WebGL:** port the solver to fragment shaders and you can run a 256×256 grid at 60fps. [sandydoo/flux](https://github.com/sandydoo/flux) is the reference.
- **Coupling to mouse input:** add a brush that injects velocity along the cursor's motion vector. You now have an interactive fluid toy. (See [Lesson 7](/library/canvas-lab/07-interaction/) for the input handling.)
- **Stam's paper:** [Real-Time Fluid Dynamics for Games](https://www.dgp.toronto.edu/public_user/stam/reality/Research/pdf/GDC03.pdf) (GDC 2003). The same algorithm in 17 pages, very readable.
- **GPU Gems Chapter 38:** [Fast Fluid Dynamics Simulation on the GPU](https://developer.nvidia.com/gpugems/gpugems/part-vi-beyond-triangles/chapter-38-fast-fluid-dynamics-simulation-gpu). The GPU port that Flux is built on top of.

> Congratulations. You started with `ctx.fillRect` and finished with a real fluid solver. There is no more Canvas Lab. Go make something.

## Figures

```html figure=line-grid
<svg viewBox="0 0 360 152" role="img" aria-label="A grid of square cells, ten across and four down. Each cell has a dot at its center and one short line growing from the dot toward the right">
  <rect class="fig-box" x="20" y="12" width="320" height="128"/>
  <path class="fig-line" opacity="0.45" d="M52 12 V140 M84 12 V140 M116 12 V140 M148 12 V140 M180 12 V140 M212 12 V140 M244 12 V140 M276 12 V140 M308 12 V140 M20 44 H340 M20 76 H340 M20 108 H340"/>
  <path class="fig-line fig-focus" stroke-width="2" d="M36 28 h12 M68 28 h12 M100 28 h12 M132 28 h12 M164 28 h12 M196 28 h12 M228 28 h12 M260 28 h12 M292 28 h12 M324 28 h12 M36 60 h12 M68 60 h12 M100 60 h12 M132 60 h12 M164 60 h12 M196 60 h12 M228 60 h12 M260 60 h12 M292 60 h12 M324 60 h12 M36 92 h12 M68 92 h12 M100 92 h12 M132 92 h12 M164 92 h12 M196 92 h12 M228 92 h12 M260 92 h12 M292 92 h12 M324 92 h12 M36 124 h12 M68 124 h12 M100 124 h12 M132 124 h12 M164 124 h12 M196 124 h12 M228 124 h12 M260 124 h12 M292 124 h12 M324 124 h12"/>
  <circle class="fig-arrowhead" cx="36" cy="28" r="2"/><circle class="fig-arrowhead" cx="68" cy="28" r="2"/><circle class="fig-arrowhead" cx="100" cy="28" r="2"/><circle class="fig-arrowhead" cx="132" cy="28" r="2"/><circle class="fig-arrowhead" cx="164" cy="28" r="2"/><circle class="fig-arrowhead" cx="196" cy="28" r="2"/><circle class="fig-arrowhead" cx="228" cy="28" r="2"/><circle class="fig-arrowhead" cx="260" cy="28" r="2"/><circle class="fig-arrowhead" cx="292" cy="28" r="2"/><circle class="fig-arrowhead" cx="324" cy="28" r="2"/>
  <circle class="fig-arrowhead" cx="36" cy="60" r="2"/><circle class="fig-arrowhead" cx="68" cy="60" r="2"/><circle class="fig-arrowhead" cx="100" cy="60" r="2"/><circle class="fig-arrowhead" cx="132" cy="60" r="2"/><circle class="fig-arrowhead" cx="164" cy="60" r="2"/><circle class="fig-arrowhead" cx="196" cy="60" r="2"/><circle class="fig-arrowhead" cx="228" cy="60" r="2"/><circle class="fig-arrowhead" cx="260" cy="60" r="2"/><circle class="fig-arrowhead" cx="292" cy="60" r="2"/><circle class="fig-arrowhead" cx="324" cy="60" r="2"/>
  <circle class="fig-arrowhead" cx="36" cy="92" r="2"/><circle class="fig-arrowhead" cx="68" cy="92" r="2"/><circle class="fig-arrowhead" cx="100" cy="92" r="2"/><circle class="fig-arrowhead" cx="132" cy="92" r="2"/><circle class="fig-arrowhead" cx="164" cy="92" r="2"/><circle class="fig-arrowhead" cx="196" cy="92" r="2"/><circle class="fig-arrowhead" cx="228" cy="92" r="2"/><circle class="fig-arrowhead" cx="260" cy="92" r="2"/><circle class="fig-arrowhead" cx="292" cy="92" r="2"/><circle class="fig-arrowhead" cx="324" cy="92" r="2"/>
  <circle class="fig-arrowhead" cx="36" cy="124" r="2"/><circle class="fig-arrowhead" cx="68" cy="124" r="2"/><circle class="fig-arrowhead" cx="100" cy="124" r="2"/><circle class="fig-arrowhead" cx="132" cy="124" r="2"/><circle class="fig-arrowhead" cx="164" cy="124" r="2"/><circle class="fig-arrowhead" cx="196" cy="124" r="2"/><circle class="fig-arrowhead" cx="228" cy="124" r="2"/><circle class="fig-arrowhead" cx="260" cy="124" r="2"/><circle class="fig-arrowhead" cx="292" cy="124" r="2"/><circle class="fig-arrowhead" cx="324" cy="124" r="2"/>
</svg>
```

```html figure=step-order
<svg viewBox="0 0 360 236" role="img" aria-label="The steps of fluidStep in order: inject forces, then diffuse followed by project, then advect followed by project. Each project removes the divergence added by the step just before it">
  <defs>
    <marker id="step-order-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <text class="fig-text" x="180" y="18" text-anchor="middle">fluidStep(dt):</text>
  <rect class="fig-box" x="116" y="30" width="128" height="30" rx="3"/>
  <text class="fig-text" x="180" y="49" text-anchor="middle">inject forces</text>
  <path class="fig-line" d="M180 60 V80" marker-end="url(#step-order-arrow)"/>
  <rect class="fig-box" x="60" y="82" width="96" height="30" rx="3"/>
  <text class="fig-text" x="108" y="101" text-anchor="middle">diffuse</text>
  <path class="fig-line" d="M156 97 H202" marker-end="url(#step-order-arrow)"/>
  <rect class="fig-box fig-focus" x="204" y="82" width="96" height="30" rx="3"/>
  <text class="fig-text" x="252" y="101" text-anchor="middle">project</text>
  <text class="fig-note" x="180" y="130" text-anchor="middle">(diffusion adds divergence, scrub it out)</text>
  <path class="fig-line" d="M180 138 V158" marker-end="url(#step-order-arrow)"/>
  <rect class="fig-box" x="60" y="160" width="96" height="30" rx="3"/>
  <text class="fig-text" x="108" y="179" text-anchor="middle">advect</text>
  <path class="fig-line" d="M156 175 H202" marker-end="url(#step-order-arrow)"/>
  <rect class="fig-box fig-focus" x="204" y="160" width="96" height="30" rx="3"/>
  <text class="fig-text" x="252" y="179" text-anchor="middle">project</text>
  <text class="fig-note" x="180" y="208" text-anchor="middle">(advection adds divergence too, scrub again)</text>
</svg>
```

```html figure=bilinear-weights
<svg viewBox="0 0 360 232" role="img" aria-label="A square whose four corners are the cells (i0, j0), (i0+1, j0), (i0, j0+1) and (i0+1, j0+1). The point (fi, fj) sits inside it, a distance s across from the left side and a distance u down from the top, which splits the square into four areas">
  <rect class="fig-box" x="100" y="36" width="160" height="160"/>
  <path class="fig-line" stroke-dasharray="4 3" d="M196 100 H260 M196 100 V196"/>
  <path class="fig-line fig-focus" stroke-width="2" d="M100 100 H196 M196 36 V100"/>
  <circle class="fig-box" cx="100" cy="36" r="4"/><circle class="fig-box" cx="260" cy="36" r="4"/><circle class="fig-box" cx="100" cy="196" r="4"/><circle class="fig-box" cx="260" cy="196" r="4"/>
  <circle class="fig-box fig-focus" cx="196" cy="100" r="4"/>
  <text class="fig-text" x="100" y="22" text-anchor="middle">(i0, j0)</text>
  <text class="fig-text" x="260" y="22" text-anchor="middle">(i0+1, j0)</text>
  <text class="fig-text" x="100" y="218" text-anchor="middle">(i0, j0+1)</text>
  <text class="fig-text" x="260" y="218" text-anchor="middle">(i0+1, j0+1)</text>
  <text class="fig-text" x="148" y="93" text-anchor="middle">s</text>
  <text class="fig-note" x="228" y="93" text-anchor="middle">1-s</text>
  <text class="fig-text" x="187" y="72" text-anchor="end">u</text>
  <text class="fig-note" x="204" y="160" text-anchor="start">1-u</text>
  <text class="fig-text" x="204" y="118" text-anchor="start">(fi, fj)</text>
</svg>
```
