---
title: "Particle System"
date: 2026-05-14
description: "Capstone: build a complete particle system combining everything you've learned."
---

## What IS a Particle System?

A particle system is one of the most rewarding things you can build with Canvas. It manages hundreds or thousands of tiny objects called "particles" that move, change, and eventually disappear. Together, these particles create effects that look like fire, smoke, rain, sparks, confetti, stars, or magic dust.

You have already seen particle systems everywhere, even if you did not know the name:

> **Real-world examples of particle systems:**
> - Fireworks exploding in the sky
> - Snow falling in a video game
> - Sparks flying off a sword in an action game
> - The "confetti rain" when you win something online
> - Smoke rising from a campfire
> - The cursor trail on a flashy website
> - Stars streaming past in a space game
>
> The magic: each individual particle is **dead simple**, just a dot that moves. But hundreds of simple dots following simple rules create complex, organic-looking effects.

## The Particle Lifecycle

Every particle system follows the same pattern, every single frame. Think of it like a factory assembly line:

**The particle lifecycle, running 60 times per second:**

```figure
lifecycle
The particle lifecycle: birth, update, death, draw, then the next frame.
```

A particle is just a plain JavaScript object with properties. Here is the anatomy of a typical particle:

```js
{
  x: 250,          // position (where it is)
  y: 200,
  vx: 30,          // velocity (how fast it moves)
  vy: -100,
  life: 1.0,       // 1.0 = just born, 0.0 = dead
  decay: 0.5,      // how fast it dies (per second)
  r: 5,            // radius (size)
  hue: 200,        // color
}
```

## Step 1: Your First Particles

Let's start with the simplest possible particle system: spawn particles along the top edge, give them random velocities, apply gravity, fade them out, and remove dead ones. This is the foundation for everything else in this lesson.

```js canvas title="Falling Particles with Gravity" size=500x400
var particles = [];                // the array holding all particles
var last = performance.now();      // for delta time calculation

// BIRTH: create new particles along the top edge
function emit() {
  for (var i = 0; i < 3; i++) {   // spawn 3 per call
    particles.push({
      x: Math.random() * 500,     // anywhere across the top
      y: -10,                     // just above canvas
      vx: (Math.random() - 0.5) * 40,   // slight horizontal drift
      vy: 20 + Math.random() * 30,      // small downward speed
      life: 1,                    // starts fully alive
      decay: 0.2 + Math.random() * 0.3, // random death speed
      r: 2 + Math.random() * 3,   // random size
      hue: 200 + Math.random() * 40,    // blue-ish color
    });
  }
}

function loop(now) {
  var dt = Math.min(0.1, (now - last) / 1000);   // seconds since last frame
  last = now;

  ctx.clearRect(0, 0, 500, 400);

  // BIRTH: spawn at top edge
  emit();

  // UPDATE: move each particle, apply gravity, age it
  particles.forEach(function(p) {
    p.vy += 300 * dt;            // gravity pulls down
    p.x += p.vx * dt;           // move horizontally
    p.y += p.vy * dt;           // move vertically
    p.life -= p.decay * dt;     // age toward death
  });

  // DEATH: remove particles that have expired
  particles = particles.filter(function(p) {
    return p.life > 0;
  });

  // DRAW: render each surviving particle
  particles.forEach(function(p) {
    ctx.globalAlpha = p.life;    // fade as it dies
    ctx.fillStyle = 'hsl(' + p.hue + ', 80%, 60%)';
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;

  // Show particle count
  ctx.fillStyle = 'gray';
  ctx.font = '12px monospace';
  ctx.fillText('particles: ' + particles.length, 10, 20);

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
```

> **Try this:** Change how many particles spawn each frame: push 5 or 10 instead of 3. Then widen the velocity range to make particles spread further. Small tweaks here create very different visual effects.

> **Key takeaways from Step 1:**
> - `particles` is just a regular array, nothing fancy
> - Each frame: emit, update, filter dead, draw survivors
> - `p.life` goes from 1 to 0; we use it for opacity AND size
> - Delta time (`dt`) makes movement frame-rate independent

## Step 2: Mouse-Driven Emission

Instead of a fixed spawn edge, let's emit particles from wherever the mouse is. This instantly makes the effect feel interactive and alive. Notice how we use `Math.cos(angle)` and `Math.sin(angle)` to convert a random angle into horizontal and vertical velocity components; cosine gives the x-direction and sine gives the y-direction for any angle in radians.

```js canvas title="Emit from Mouse Position" size=500x400
var particles = [];
var mx = 250, my = 200;           // mouse position
var last = performance.now();

// Track pointer position (mouse or touch)
function setFromPointer(clientX, clientY) {
  var rect = canvas.getBoundingClientRect();
  mx = (clientX - rect.left) * (500 / rect.width);
  my = (clientY - rect.top) * (400 / rect.height);
}
addListener(canvas, 'mousemove', function(e) {
  setFromPointer(e.clientX, e.clientY);
});
addListener(canvas, 'touchmove', function(e) {
  if (!e.touches[0]) return;
  e.preventDefault();
  setFromPointer(e.touches[0].clientX, e.touches[0].clientY);
});

function emit(x, y, count) {
  for (var i = 0; i < count; i++) {
    var angle = Math.random() * Math.PI * 2;  // random direction
    var speed = 50 + Math.random() * 150;     // random speed
    particles.push({
      x: x, y: y,
      vx: Math.cos(angle) * speed,  // velocity from angle
      vy: Math.sin(angle) * speed,
      life: 1,
      decay: 0.5 + Math.random() * 1,
      r: 2 + Math.random() * 5,
      hue: Math.random() * 360,     // fully random color
    });
  }
}

function loop(now) {
  var dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  ctx.clearRect(0, 0, 500, 400);

  emit(mx, my, 5);                 // emit 5 particles at mouse

  particles.forEach(function(p) {
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vx *= 0.98;                  // friction slows it down
    p.vy *= 0.98;
    p.life -= p.decay * dt;
  });

  particles = particles.filter(function(p) { return p.life > 0; });

  particles.forEach(function(p) {
    ctx.globalAlpha = p.life * 0.8;
    ctx.fillStyle = 'hsl(' + p.hue + ', 80%, 60%)';
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;

  ctx.fillStyle = 'gray';
  ctx.font = '12px monospace';
  ctx.fillText('Move mouse here | particles: ' + particles.length, 10, 20);

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
```

## Emitter Patterns

So far we have emitted from a single point. But real effects need different emission shapes. An **emitter** defines where and how particles are born. Here are the most common patterns:

**Common emitter shapes:**

```figure
emitters
Common emitter shapes: point, line, circle and cone.
```

```js canvas title="Emitter Patterns: Click to Switch" size=500x400
var particles = [];
var last = performance.now();
var pattern = 0;
var patterns = ['point', 'line', 'circle', 'cone'];

addListener(canvas, 'click', function() {
  pattern = (pattern + 1) % patterns.length;
  particles = [];
});

function emitPoint() {
  // All particles from a single point
  for (var i = 0; i < 3; i++) {
    var angle = Math.random() * Math.PI * 2;
    var speed = 40 + Math.random() * 80;
    particles.push({
      x: 250, y: 200,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1, decay: 0.4 + Math.random() * 0.4,
      r: 3 + Math.random() * 3, hue: 200,
    });
  }
}

function emitLine() {
  // Particles along a horizontal line
  for (var i = 0; i < 3; i++) {
    var lx = 100 + Math.random() * 300;  // random X along line
    particles.push({
      x: lx, y: 200,
      vx: (Math.random() - 0.5) * 20,
      vy: -60 - Math.random() * 80,       // upward
      life: 1, decay: 0.3 + Math.random() * 0.4,
      r: 3 + Math.random() * 3, hue: 120,
    });
  }
}

function emitCircle() {
  // Particles around a ring
  for (var i = 0; i < 3; i++) {
    var angle = Math.random() * Math.PI * 2;
    var ringR = 80;                        // ring radius
    var speed = 30 + Math.random() * 50;
    particles.push({
      x: 250 + Math.cos(angle) * ringR,
      y: 200 + Math.sin(angle) * ringR,
      vx: Math.cos(angle) * speed,         // outward from ring
      vy: Math.sin(angle) * speed,
      life: 1, decay: 0.4 + Math.random() * 0.4,
      r: 3 + Math.random() * 3, hue: 300,
    });
  }
}

function emitCone() {
  // Particles within a cone (angle range)
  for (var i = 0; i < 3; i++) {
    var baseAngle = -Math.PI / 2;          // pointing up
    var spread = Math.PI / 4;              // 45 degree cone
    var angle = baseAngle + (Math.random() - 0.5) * spread;
    var speed = 80 + Math.random() * 120;
    particles.push({
      x: 250, y: 350,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1, decay: 0.3 + Math.random() * 0.3,
      r: 3 + Math.random() * 3, hue: 40,
    });
  }
}

function loop(now) {
  var dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  ctx.clearRect(0, 0, 500, 400);

  // Emit based on current pattern
  if (patterns[pattern] === 'point') emitPoint();
  else if (patterns[pattern] === 'line') emitLine();
  else if (patterns[pattern] === 'circle') emitCircle();
  else emitCone();

  particles.forEach(function(p) {
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.life -= p.decay * dt;
  });

  particles = particles.filter(function(p) { return p.life > 0; });
  if (particles.length > 400) particles.splice(0, particles.length - 400);

  particles.forEach(function(p) {
    ctx.globalAlpha = p.life;
    ctx.fillStyle = 'hsl(' + p.hue + ', 70%, 60%)';
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;

  ctx.fillStyle = 'silver';
  ctx.font = '14px monospace';
  ctx.fillText('Pattern: ' + patterns[pattern], 10, 25);
  ctx.fillStyle = 'gray';
  ctx.font = '12px monospace';
  ctx.fillText('Click to switch | ' + particles.length + ' particles', 10, 45);

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
```

## Forces: Gravity, Wind, and Turbulence

Particles that move in straight lines look boring. Real-world particles are affected by forces: gravity pulls them down, wind pushes them sideways, and turbulence makes them wobble randomly. Adding forces is simple: you just modify velocity each frame.

**How forces modify velocity:**

Each frame:

```js
p.vy += gravity * dt;                    // gravity: constant downward pull
p.vx += wind * dt;                       // wind: constant sideways push
p.vx += (random-0.5) * turbulence * dt;  // turbulence: random jitter
p.vy += (random-0.5) * turbulence * dt;
p.vx *= friction;                        // friction: gradual slowdown (0.98)
p.vy *= friction;
```

Think of velocity as "speed + direction". Forces change the speed and direction a little bit each frame. Over many frames, this creates natural-looking curves.

```js canvas title="Forces Playground: Click to Switch" size=500x400
var particles = [];
var last = performance.now();
var forceMode = 0;
var forceNames = ['gravity', 'wind', 'turbulence', 'all combined'];

addListener(canvas, 'click', function() {
  forceMode = (forceMode + 1) % forceNames.length;
  particles = [];
});

function emit() {
  for (var i = 0; i < 2; i++) {
    var angle = -Math.PI / 2 + (Math.random() - 0.5);
    var speed = 300 + Math.random() * 80;
    particles.push({
      x: 250, y: 350,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1.5, decay: 0.2 + Math.random() * 0.3,
      r: 3 + Math.random() * 3,
      hue: 200 + Math.random() * 40,
    });
  }
}

function loop(now) {
  var dt = Math.min(0.1, (now - last) / 1000);
  last = now;

  ctx.fillStyle = 'rgba(10, 10, 15, 0.15)';
  ctx.fillRect(0, 0, 500, 400);

  emit();

  particles.forEach(function(p) {
    // Apply forces based on mode
    var gravity = 0, windX = 0, turb = 0;
    if (forceMode === 0 || forceMode === 3) gravity = 150;
    if (forceMode === 1 || forceMode === 3) windX = 100;
    if (forceMode === 2 || forceMode === 3) turb = 2500;

    p.vy += gravity * dt;                           // gravity
    p.vx += windX * dt;                             // wind
    p.vx += (Math.random() - 0.5) * turb * dt;     // turbulence X
    p.vy += (Math.random() - 0.5) * turb * dt;     // turbulence Y
    p.vx *= 0.99;                                   // friction
    p.vy *= 0.99;

    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.life -= p.decay * dt;
  });

  particles = particles.filter(function(p) { return p.life > 0; });
  if (particles.length > 500) particles.splice(0, particles.length - 500);

  particles.forEach(function(p) {
    ctx.globalAlpha = Math.min(1, p.life);  // life starts at 1.5; alpha above 1 is ignored
    ctx.fillStyle = 'hsl(' + p.hue + ', 70%, 60%)';
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;

  ctx.fillStyle = 'silver';
  ctx.font = '14px monospace';
  ctx.fillText('Force: ' + forceNames[forceMode], 10, 25);
  ctx.fillStyle = 'gray';
  ctx.font = '12px monospace';
  ctx.fillText('Click to switch | ' + particles.length + ' particles', 10, 45);

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
```

## Attraction and Repulsion

One of the coolest forces is **attraction**, where particles are pulled toward a point (like gravity toward a planet). The opposite is **repulsion**, where particles are pushed away. The force gets stronger as particles get closer.

```js canvas title="Mouse Attracts / Click to Toggle Repulsion" size=500x400 fluid
var particles = [];
var mx = w / 2, my = h / 2;
var repel = false;
var last = performance.now();

function setFromPointer(clientX, clientY) {
  var rect = canvas.getBoundingClientRect();
  mx = (clientX - rect.left) * (w / rect.width);
  my = (clientY - rect.top) * (h / rect.height);
}
addListener(canvas, 'mousemove', function(e) {
  setFromPointer(e.clientX, e.clientY);
});
addListener(canvas, 'touchmove', function(e) {
  if (!e.touches[0]) return;
  e.preventDefault();
  setFromPointer(e.touches[0].clientX, e.touches[0].clientY);
});

addListener(canvas, 'click', function() {
  repel = !repel;  // toggle attract/repel
});

// Spawn particles across the canvas
for (var i = 0; i < 300; i++) {
  particles.push({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: 0, vy: 0,
    r: 2 + Math.random() * 3,
    hue: Math.random() * 360,
  });
}

function loop(now) {
  var dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  ctx.clearRect(0, 0, w, h);

  particles.forEach(function(p) {
    // Vector from particle to mouse
    var dx = mx - p.x;
    var dy = my - p.y;
    var dist = Math.sqrt(dx * dx + dy * dy);

    if (dist > 1) {  // avoid division by zero
      // Normalize direction, then apply force
      var force = 300000 / (dist * dist + 100);  // stronger when close
      var dirX = dx / dist;   // unit direction
      var dirY = dy / dist;

      if (repel) {
        p.vx -= dirX * force;  // push away
        p.vy -= dirY * force;
      } else {
        p.vx += dirX * force;  // pull toward
        p.vy += dirY * force;
      }
    }

    p.vx *= 0.95;             // friction
    p.vy *= 0.95;

    p.x += p.vx * dt;
    p.y += p.vy * dt;

    // Bounce off edges with damping
    if (p.x < 0) { p.x = 0; p.vx = -p.vx * 0.6; }
    if (p.x > w) { p.x = w; p.vx = -p.vx * 0.6; }
    if (p.y < 0) { p.y = 0; p.vy = -p.vy * 0.6; }
    if (p.y > h) { p.y = h; p.vy = -p.vy * 0.6; }
  });

  // Draw particles
  particles.forEach(function(p) {
    var speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
    ctx.fillStyle = 'hsl(' + p.hue + ', 70%, ' + Math.min(80, 40 + speed * 5) + '%)';
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  });

  // Mouse indicator
  ctx.strokeStyle = repel ? 'deeppink' : 'cyan';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(mx, my, 15, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = 'silver';
  ctx.font = '13px monospace';
  ctx.fillText('Mode: ' + (repel ? 'REPEL' : 'ATTRACT'), 10, 25);
  ctx.fillStyle = 'gray';
  ctx.font = '12px monospace';
  ctx.fillText('Move mouse | Click to toggle', 10, 45);

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
```

## Explosion on Click

Click to trigger a burst of particles. Each explosion sends particles in all directions with fade trails for a dramatic look.

```js canvas title="Click for Explosions" size=500x400
var particles = [];
var last = performance.now();

function explode(x, y) {
  var hue = Math.random() * 360;     // each explosion gets a color
  for (var i = 0; i < 60; i++) {
    var angle = Math.random() * Math.PI * 2;
    var speed = 100 + Math.random() * 300;
    particles.push({
      x: x, y: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      decay: 0.4 + Math.random() * 0.8,
      r: 2 + Math.random() * 4,
      hue: hue + (Math.random() - 0.5) * 30,
    });
  }
}

addListener(canvas, 'click', function(e) {
  var rect = canvas.getBoundingClientRect();
  var x = (e.clientX - rect.left) * (500 / rect.width);
  var y = (e.clientY - rect.top) * (400 / rect.height);
  explode(x, y);
});

// Initial explosion
explode(250, 200);

function loop(now) {
  var dt = Math.min(0.1, (now - last) / 1000);
  last = now;

  // Fade trail (don't fully clear: leaves ghost trails)
  ctx.fillStyle = 'rgba(10, 10, 15, 0.15)';
  ctx.fillRect(0, 0, 500, 400);

  particles.forEach(function(p) {
    p.vy += 150 * dt;           // gravity
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vx *= 0.99;               // air resistance
    p.life -= p.decay * dt;
  });

  particles = particles.filter(function(p) { return p.life > 0; });

  particles.forEach(function(p) {
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.fillStyle = 'hsl(' + p.hue + ', 80%, 60%)';
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;

  ctx.fillStyle = 'gray';
  ctx.font = '12px monospace';
  ctx.fillText('Click anywhere to explode! | ' + particles.length + ' particles', 10, 20);

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
```

## Connecting Particles with Lines (Constellation Effect)

One of the most popular web effects: particles drift gently, and when two particles are close enough, a line is drawn between them. The closer they are, the brighter the line. The result looks like a constellation or neural network.

**The algorithm:**

For each pair of particles `(i, j)`:

1. `distance = sqrt((xi-xj)^2 + (yi-yj)^2)`
2. if `distance < threshold`:
   - `opacity = 1 - (distance / threshold)`
   - draw a line between them with that opacity

Note: checking every pair is O(n²). With 100 particles, that is 4,950 checks per frame : fine for Canvas. With 1000 particles, it would be 499,500: too slow! Keep particle count moderate for this effect.

```js canvas title="Interactive Constellation" size=500x400 fluid
var particles = [];
var mx = w / 2, my = h / 2;
var numParticles = Math.round(w * h / 2500);  // density-based count
var connectDist = 100;           // max distance to draw lines

// Create particles with gentle drift
for (var i = 0; i < numParticles; i++) {
  particles.push({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 30,
    vy: (Math.random() - 0.5) * 30,
    r: 2 + Math.random() * 2,
  });
}

function setFromPointer(clientX, clientY) {
  var rect = canvas.getBoundingClientRect();
  mx = (clientX - rect.left) * (w / rect.width);
  my = (clientY - rect.top) * (h / rect.height);
}
addListener(canvas, 'mousemove', function(e) {
  setFromPointer(e.clientX, e.clientY);
});
addListener(canvas, 'touchmove', function(e) {
  if (!e.touches[0]) return;
  e.preventDefault();
  setFromPointer(e.touches[0].clientX, e.touches[0].clientY);
});

var last = performance.now();
var fps = 0;
var fpsAccum = 0;        // frames counted in current window
var fpsWindow = 0;       // seconds elapsed in current window

function loop(now) {
  var dt = Math.min(0.1, (now - last) / 1000);
  last = now;

  // FPS: count frames over a 0.5s sliding window for a smooth readout
  fpsAccum++;
  fpsWindow += dt;
  if (fpsWindow >= 0.5) {
    fps = Math.round(fpsAccum / fpsWindow);
    fpsAccum = 0;
    fpsWindow = 0;
  }

  ctx.clearRect(0, 0, w, h);

  // Update positions
  particles.forEach(function(p) {
    p.x += p.vx * dt;
    p.y += p.vy * dt;

    // Bounce off edges
    if (p.x < 0 || p.x > w) p.vx *= -1;
    if (p.y < 0 || p.y > h) p.vy *= -1;
    p.x = Math.max(0, Math.min(w, p.x));
    p.y = Math.max(0, Math.min(h, p.y));
  });

  // Draw connecting lines between nearby particles
  for (var i = 0; i < particles.length; i++) {
    for (var j = i + 1; j < particles.length; j++) {
      var dx = particles[i].x - particles[j].x;
      var dy = particles[i].y - particles[j].y;
      var dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < connectDist) {
        var alpha = 1 - dist / connectDist;  // closer = brighter
        ctx.strokeStyle = 'rgba(0, 229, 255, ' + (alpha * 0.4) + ')';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }

    // Also connect to mouse
    var mdx = particles[i].x - mx;
    var mdy = particles[i].y - my;
    var mdist = Math.sqrt(mdx * mdx + mdy * mdy);
    if (mdist < connectDist * 1.5) {
      var malpha = 1 - mdist / (connectDist * 1.5);
      ctx.strokeStyle = 'rgba(255, 45, 123, ' + (malpha * 0.6) + ')';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(particles[i].x, particles[i].y);
      ctx.lineTo(mx, my);
      ctx.stroke();
    }
  }

  // Draw particles
  particles.forEach(function(p) {
    ctx.fillStyle = 'cyan';
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  });

  // Mouse dot
  ctx.fillStyle = 'deeppink';
  ctx.beginPath();
  ctx.arc(mx, my, 4, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'gray';
  ctx.font = '12px monospace';
  ctx.fillText('Move mouse to interact | ' + numParticles + ' particles', 10, 20);
  ctx.fillStyle = fps < 30 ? 'tomato' : fps < 55 ? 'gold' : 'lightgreen';
  ctx.fillText(fps + ' fps', w - 60, 20);

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
```

## Blending Modes (globalCompositeOperation)

By default, new drawings cover what is beneath them. But Canvas supports **blending modes** that combine overlapping colors in interesting ways. The most useful for particle effects is `'lighter'`, which *adds* colors together, creating a glowing effect where particles overlap.

**Key blending modes for particles:**

| Mode | What it does |
| --- | --- |
| `'source-over'` | Default. New covers old. |
| `'lighter'` | Additive. Colors add up → bright overlaps. |
| `'multiply'` | Colors darken where they overlap. |
| `'screen'` | Opposite of multiply, lightens. |

`'lighter'` is the secret ingredient for:

- Glowing fire/spark effects
- Neon trails
- Energy/magic effects
- Laser beams

Usage:

```js
ctx.globalCompositeOperation = 'lighter';
// draw glowy things
ctx.globalCompositeOperation = 'source-over';  // reset
```

```js canvas title="Additive Blending (lighter): Move Mouse" size=500x400
var particles = [];
var mx = 250, my = 200;
var last = performance.now();

function setFromPointer(clientX, clientY) {
  var rect = canvas.getBoundingClientRect();
  mx = (clientX - rect.left) * (500 / rect.width);
  my = (clientY - rect.top) * (400 / rect.height);
}
addListener(canvas, 'mousemove', function(e) {
  setFromPointer(e.clientX, e.clientY);
});
addListener(canvas, 'touchmove', function(e) {
  if (!e.touches[0]) return;
  e.preventDefault();
  setFromPointer(e.touches[0].clientX, e.touches[0].clientY);
});

function emit(x, y) {
  for (var i = 0; i < 5; i++) {
    var angle = Math.random() * Math.PI * 2;
    var speed = 20 + Math.random() * 60;
    particles.push({
      x: x, y: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      decay: 0.5 + Math.random() * 0.5,
      r: 10 + Math.random() * 20,     // bigger particles for glow
      hue: 10 + Math.random() * 30,   // warm orange/red
    });
  }
}

function loop(now) {
  var dt = Math.min(0.1, (now - last) / 1000);
  last = now;

  // Dark background (fully clear for black)
  ctx.fillStyle = 'black';
  ctx.fillRect(0, 0, 500, 400);

  emit(mx, my);

  particles.forEach(function(p) {
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.life -= p.decay * dt;
  });

  particles = particles.filter(function(p) { return p.life > 0; });
  if (particles.length > 400) particles.splice(0, particles.length - 400);

  // ADDITIVE BLENDING: this is the magic!
  ctx.globalCompositeOperation = 'lighter';

  particles.forEach(function(p) {
    var size = p.r * p.life;
    ctx.globalAlpha = p.life * 0.3;  // low alpha, but they ADD up

    // Radial gradient for soft glow
    var grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, size);
    grad.addColorStop(0, 'hsl(' + p.hue + ', 100%, 60%)');
    grad.addColorStop(0.5, 'hsl(' + p.hue + ', 90%, 40%)');
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
    ctx.fill();
  });

  // Reset blending mode!
  ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = 1;

  ctx.fillStyle = 'gray';
  ctx.font = '12px monospace';
  ctx.fillText('Additive blending | particles: ' + particles.length, 10, 20);

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
```

## Fire Effect

Fire combines upward velocity, warm colors (orange/yellow), size decay, turbulence, and fade trails. The additive blending from the previous section makes it glow. This demo also uses `ctx.createRadialGradient()` to give each particle a soft, glowing edge. A radial gradient transitions colors outward from a center point to an outer radius, which is ideal for simulating light falloff.

```js canvas title="Fire Particle Effect" size=500x400
var particles = [];
var last = performance.now();

function emit(x, y) {
  for (var i = 0; i < 6; i++) {
    var spread = (Math.random() - 0.5) * 50;       // wide base
    particles.push({
      x: x + spread,
      y: y + Math.random() * 6,
      vx: spread * 0.4 + (Math.random() - 0.5) * 20,
      vy: -60 - Math.random() * 60,                 // upward
      life: 1,
      decay: 0.45 + Math.random() * 0.35,
      r: 14 + Math.random() * 10,
      flicker: Math.random() * Math.PI * 2,
    });
  }
}

// Map remaining life to a fire color: white-hot core → yellow → orange → red ember
function fireColor(life) {
  if (life > 0.75) return 'rgba(255, 245, 200, 1)';   // white-hot
  if (life > 0.55) return 'rgba(255, 210, 90, 1)';    // yellow
  if (life > 0.35) return 'rgba(255, 140, 40, 1)';    // orange
  if (life > 0.18) return 'rgba(220, 60, 20, 1)';     // red
  return 'rgba(80, 20, 10, 1)';                       // dark ember
}

function loop(now) {
  var dt = Math.min(0.1, (now - last) / 1000);
  last = now;

  // Dark base every frame so additive blending pops
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = 'rgba(8, 6, 10, 0.35)';            // mild trail
  ctx.fillRect(0, 0, 500, 400);

  // Base glow under the flame
  var baseGlow = ctx.createRadialGradient(250, 380, 5, 250, 380, 90);
  baseGlow.addColorStop(0, 'rgba(255, 130, 40, 0.45)');
  baseGlow.addColorStop(1, 'transparent');
  ctx.fillStyle = baseGlow;
  ctx.fillRect(150, 310, 200, 90);

  // Emit from the base
  emit(250, 375);
  emit(250, 375);

  particles.forEach(function(p) {
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vx += (Math.random() - 0.5) * 80 * dt;         // turbulent flicker
    p.vx *= 0.96;                                     // converge upward
    p.vy -= 90 * dt;                                  // buoyancy
    p.life -= p.decay * dt;
    p.flicker += dt * 8;
  });

  particles = particles.filter(function(p) { return p.life > 0; });

  // Additive blending: overlapping flames sum into bright cores
  ctx.globalCompositeOperation = 'lighter';

  particles.forEach(function(p) {
    var size = p.r * (0.4 + 0.6 * p.life);            // shrink with age
    var wobble = Math.sin(p.flicker) * 0.15 + 1;
    var radius = size * wobble;

    var core = fireColor(Math.min(1, p.life + 0.1));
    var edge = fireColor(p.life);

    var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius);
    g.addColorStop(0, core);
    g.addColorStop(0.5, edge);
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.globalCompositeOperation = 'source-over';

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
```

## Snow and Rain

Weather effects use the same particle system with different parameters: snow falls slowly and drifts sideways, rain falls fast in straight lines.

```js canvas title="Snow / Rain: Click to Toggle" size=500x400
var W = 500, H = 400;
var isSnow = true;
var angle = 0;

// Persistent pools: flakes/drops never deleted, just recycled to top
var SNOW_COUNT = 80;
var RAIN_COUNT = 220;

var snowflakes = [];
for (var i = 0; i < SNOW_COUNT; i++) {
  snowflakes.push({
    x: Math.random() * W,
    y: Math.random() * H,
    r: 1 + Math.random() * 3,           // 1 - 4 px
    d: Math.random() * SNOW_COUNT,      // density / phase offset
  });
}

var raindrops = [];
for (var i = 0; i < RAIN_COUNT; i++) {
  raindrops.push({
    x: Math.random() * W,
    y: Math.random() * H,
    len: 14 + Math.random() * 12,       // streak length
    speed: 12 + Math.random() * 6,      // px per frame
  });
}

addListener(canvas, 'click', function() { isSnow = !isSnow; });

function drawSnow() {
  ctx.fillStyle = 'black';
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.beginPath();
  for (var i = 0; i < snowflakes.length; i++) {
    var p = snowflakes[i];
    ctx.moveTo(p.x, p.y);
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
  }
  ctx.fill();

  // thecodeplayer-style update: global angle + per-flake density offset
  angle += 0.01;
  for (var i = 0; i < snowflakes.length; i++) {
    var p = snowflakes[i];
    p.y += Math.cos(angle + p.d) + 1 + p.r / 2;   // bigger flakes fall faster
    p.x += Math.sin(angle) * 2;                    // global wind wobble

    if (p.y > H || p.x > W + 5 || p.x < -5) {
      // recycle: respawn at top with new x
      if (i % 3 > 0) {
        snowflakes[i] = { x: Math.random() * W, y: -10, r: p.r, d: p.d };
      } else {
        // re-enter from a side (depending on wind direction)
        if (Math.sin(angle) > 0) {
          snowflakes[i] = { x: -5, y: Math.random() * H, r: p.r, d: p.d };
        } else {
          snowflakes[i] = { x: W + 5, y: Math.random() * H, r: p.r, d: p.d };
        }
      }
    }
  }
}

function drawRain() {
  ctx.fillStyle = 'rgb(8, 10, 18)';
  ctx.fillRect(0, 0, W, H);

  // wind tilt: small constant, so streaks are nearly vertical
  var tiltX = -2;

  ctx.strokeStyle = 'rgba(174, 214, 255, 0.55)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (var i = 0; i < raindrops.length; i++) {
    var p = raindrops[i];
    ctx.moveTo(p.x, p.y);
    ctx.lineTo(p.x + tiltX, p.y + p.len);
  }
  ctx.stroke();

  for (var i = 0; i < raindrops.length; i++) {
    var p = raindrops[i];
    p.x += tiltX * 0.5;
    p.y += p.speed;
    if (p.y > H) {
      p.y = -p.len;
      p.x = Math.random() * (W + 40) - 20;
    }
  }
}

function loop() {
  if (isSnow) drawSnow();
  else drawRain();

  // Ground strip
  ctx.fillStyle = 'black';
  ctx.fillRect(0, 380, W, 20);

  ctx.fillStyle = 'gray';
  ctx.font = '12px monospace';
  ctx.fillText((isSnow ? 'Snow' : 'Rain') + ' | Click to toggle', 10, 20);

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
```

## Confetti Celebration

Confetti uses rectangular particles that rotate as they fall. The rotation is what makes it look like real paper confetti tumbling through the air. We vary the colors and sizes for a festive look. This demo uses `ctx.save()`, `ctx.translate()`, and `ctx.rotate()` from the transforms lesson to spin each confetti piece around its own center, then `ctx.restore()` to reset the transform before drawing the next piece.

```js canvas title="Click for Confetti Burst!" size=500x400
var particles = [];
var last = performance.now();
var confettiColors = ['deeppink','coral','goldenrod','limegreen','cyan','mediumpurple','deeppink'];

function burst(x, y) {
  for (var i = 0; i < 80; i++) {
    var angle = Math.random() * Math.PI * 2;
    var speed = 100 + Math.random() * 400;
    particles.push({
      x: x, y: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 200,  // bias upward
      w: 6 + Math.random() * 8,           // width of confetti piece
      h: 4 + Math.random() * 6,           // height
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 10,  // spin speed
      color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
      life: 1,
      decay: 0.15 + Math.random() * 0.2,
    });
  }
}

addListener(canvas, 'click', function(e) {
  var rect = canvas.getBoundingClientRect();
  var x = (e.clientX - rect.left) * (500 / rect.width);
  var y = (e.clientY - rect.top) * (400 / rect.height);
  burst(x, y);
});

// Initial burst
burst(250, 200);

function loop(now) {
  var dt = Math.min(0.1, (now - last) / 1000);
  last = now;

  ctx.clearRect(0, 0, 500, 400);

  particles.forEach(function(p) {
    p.vy += 300 * dt;            // gravity
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vx *= 0.98;               // air resistance
    p.rotation += p.rotSpeed * dt;  // spin!
    p.life -= p.decay * dt;
  });

  particles = particles.filter(function(p) { return p.life > 0; });

  particles.forEach(function(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    ctx.globalAlpha = Math.min(1, p.life * 2);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    ctx.restore();
  });
  ctx.globalAlpha = 1;

  ctx.fillStyle = 'gray';
  ctx.font = '12px monospace';
  ctx.fillText('Click for confetti! | ' + particles.length, 10, 20);

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
```

## Starfield (Flying Through Space)

The classic starfield effect simulates flying forward through space. Stars start small at the center and grow larger as they fly outward, creating a sense of depth and speed.

```js canvas title="Starfield: Move Mouse to Steer" size=500x400
var stars = [];
var cx = 250, cy = 200;           // center point (vanishing point)
var mx = 250, my = 200;           // mouse position for steering
var numStars = 150;

function setFromPointer(clientX, clientY) {
  var rect = canvas.getBoundingClientRect();
  mx = (clientX - rect.left) * (500 / rect.width);
  my = (clientY - rect.top) * (400 / rect.height);
}
addListener(canvas, 'mousemove', function(e) {
  setFromPointer(e.clientX, e.clientY);
});
addListener(canvas, 'touchmove', function(e) {
  if (!e.touches[0]) return;
  e.preventDefault();
  setFromPointer(e.touches[0].clientX, e.touches[0].clientY);
});

// Initialize stars at random depths
for (var i = 0; i < numStars; i++) {
  stars.push({
    x: (Math.random() - 0.5) * 2,   // -1 to 1 (normalized)
    y: (Math.random() - 0.5) * 2,
    z: Math.random(),                 // depth: 0 = far, 1 = close
  });
}

var last = performance.now();

function loop(now) {
  var dt = Math.min(0.1, (now - last) / 1000);
  last = now;

  ctx.fillStyle = 'black';
  ctx.fillRect(0, 0, 500, 400);

  // Smoothly move center toward mouse
  cx += (mx - cx) * 0.02;
  cy += (my - cy) * 0.02;

  stars.forEach(function(s) {
    // Move star closer (increase z)
    s.z += dt * 0.5;

    // Reset star when it passes the camera
    if (s.z >= 1) {
      s.z = 0.001;
      s.x = (Math.random() - 0.5) * 2;
      s.y = (Math.random() - 0.5) * 2;
    }

    // Project 3D position to 2D screen
    var scale = 1 / (1 - s.z);        // perspective divide
    var screenX = cx + s.x * scale * 200;
    var screenY = cy + s.y * scale * 200;

    // Size and brightness increase with depth
    var size = s.z * 3;
    var brightness = s.z;

    // Draw star
    ctx.fillStyle = 'rgba(255, 255, 255, ' + brightness + ')';
    ctx.beginPath();
    ctx.arc(screenX, screenY, size, 0, Math.PI * 2);
    ctx.fill();

    // Draw trail line (from previous position to current)
    var prevScale = 1 / (1 - s.z + dt * 0.5);
    var prevX = cx + s.x * prevScale * 200;
    var prevY = cy + s.y * prevScale * 200;
    ctx.strokeStyle = 'rgba(255, 255, 255, ' + (brightness * 0.3) + ')';
    ctx.lineWidth = size * 0.5;
    ctx.beginPath();
    ctx.moveTo(prevX, prevY);
    ctx.lineTo(screenX, screenY);
    ctx.stroke();
  });

  ctx.fillStyle = 'gray';
  ctx.font = '12px monospace';
  ctx.fillText('Move mouse to steer through space', 130, 390);

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
```

## Object Pooling (Performance Concept)

When you spawn thousands of particles, creating `new` objects every frame and letting garbage collection clean up dead ones can cause performance stutters. **Object pooling** solves this by reusing dead particles instead of creating new ones.

**How object pooling works:**

Without pooling:

- `emit()` → push new object → GC cleans up dead objects
- `emit()` → push new object → GC cleans up (STUTTER!)
- `emit()` → push new object → ...

With pooling:

Pool: `[particle, particle, particle, ...]`

`emit()`:

1. find a dead particle in pool
2. reset its properties
3. it is "alive" again

No new objects created! No garbage collection needed!

```js canvas title="Object Pooling: 1000 Particle Pool" size=500x400
// Pre-allocate a pool of 1000 particles
var POOL_SIZE = 1000;
var pool = [];
for (var i = 0; i < POOL_SIZE; i++) {
  pool.push({
    alive: false,                   // dead particles are reusable
    x: 0, y: 0, vx: 0, vy: 0,
    life: 0, decay: 0, r: 0, hue: 0
  });
}
var activeCount = 0;
var mx = 250, my = 200;
var last = performance.now();

function setFromPointer(clientX, clientY) {
  var rect = canvas.getBoundingClientRect();
  mx = (clientX - rect.left) * (500 / rect.width);
  my = (clientY - rect.top) * (400 / rect.height);
}
addListener(canvas, 'mousemove', function(e) {
  setFromPointer(e.clientX, e.clientY);
});
addListener(canvas, 'touchmove', function(e) {
  if (!e.touches[0]) return;
  e.preventDefault();
  setFromPointer(e.touches[0].clientX, e.touches[0].clientY);
});

// Find a dead particle and reuse it
function emit(x, y) {
  for (var i = 0; i < pool.length; i++) {
    var p = pool[i];
    if (!p.alive) {                 // found a dead one!
      var angle = Math.random() * Math.PI * 2;
      var speed = 50 + Math.random() * 150;
      p.alive = true;              // bring it back to life
      p.x = x; p.y = y;
      p.vx = Math.cos(angle) * speed;
      p.vy = Math.sin(angle) * speed;
      p.life = 1;
      p.decay = 0.5 + Math.random() * 1;
      p.r = 2 + Math.random() * 4;
      p.hue = Math.random() * 360;
      return;                       // only spawn one per call
    }
  }
  // If no dead particles found, pool is full: skip
}

function loop(now) {
  var dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  ctx.clearRect(0, 0, 500, 400);

  // Emit several particles per frame
  for (var e = 0; e < 8; e++) emit(mx, my);

  // Update all alive particles
  activeCount = 0;
  for (var i = 0; i < pool.length; i++) {
    var p = pool[i];
    if (!p.alive) continue;

    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 100 * dt;             // gravity
    p.vx *= 0.99;
    p.life -= p.decay * dt;

    if (p.life <= 0) {
      p.alive = false;            // mark as dead (reusable!)
      continue;
    }

    activeCount++;

    // Draw
    ctx.globalAlpha = p.life;
    ctx.fillStyle = 'hsl(' + p.hue + ', 70%, 60%)';
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  ctx.fillStyle = 'silver';
  ctx.font = '12px monospace';
  ctx.fillText('Active: ' + activeCount + ' / Pool: ' + POOL_SIZE, 10, 20);
  ctx.fillStyle = 'gray';
  ctx.fillText('No new objects created: all recycled from pool', 10, 40);
  ctx.fillText('Move mouse to emit', 10, 60);

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
```

## The Complete System

Here is a full particle system with multiple switchable effects, gravity, trails, and mouse interaction. This combines everything from this lesson. Click to switch between effects.

```js canvas title="Complete Particle System: Click to Switch Effects" size=500x400 fluid
var particles = [];
var mode = 0;
var modes = ['fountain', 'fireworks', 'vortex'];
var last = performance.now();
var mx = w / 2, my = h / 2;

addListener(canvas, 'click', function() {
  mode = (mode + 1) % modes.length;
  particles = [];
});

function setFromPointer(clientX, clientY) {
  var rect = canvas.getBoundingClientRect();
  mx = (clientX - rect.left) * (w / rect.width);
  my = (clientY - rect.top) * (h / rect.height);
}
addListener(canvas, 'mousemove', function(e) {
  setFromPointer(e.clientX, e.clientY);
});
addListener(canvas, 'touchmove', function(e) {
  if (!e.touches[0]) return;
  e.preventDefault();
  setFromPointer(e.touches[0].clientX, e.touches[0].clientY);
});

function emitFountain() {
  for (var i = 0; i < 3; i++) {
    particles.push({
      x: w / 2, y: h - 20,
      vx: (Math.random() - 0.5) * 80,
      vy: -200 - Math.random() * 200,
      life: 1, decay: 0.3 + Math.random() * 0.4,
      r: 3 + Math.random() * 4,
      hue: 190 + Math.random() * 40,
    });
  }
}

function emitFireworks() {
  if (Math.random() < 0.03) {
    var ex = w * 0.2 + Math.random() * w * 0.6;
    var ey = h * 0.125 + Math.random() * h * 0.5;
    var hue = Math.random() * 360;
    for (var i = 0; i < 40; i++) {
      var a = Math.random() * Math.PI * 2;
      var s = 50 + Math.random() * 200;
      particles.push({
        x: ex, y: ey, vx: Math.cos(a) * s, vy: Math.sin(a) * s,
        life: 1, decay: 0.5 + Math.random() * 0.5,
        r: 2 + Math.random() * 3, hue: hue + (Math.random()-0.5)*20,
      });
    }
  }
}

function emitVortex() {
  for (var i = 0; i < 2; i++) {
    var a = Math.random() * Math.PI * 2;
    var dist = 80 + Math.random() * 80;
    particles.push({
      x: mx + Math.cos(a) * dist,
      y: my + Math.sin(a) * dist,
      vx: 0, vy: 0,
      life: 1, decay: 0.3 + Math.random() * 0.3,
      r: 2 + Math.random() * 4,
      hue: (a * 180 / Math.PI + performance.now() * 0.005) % 360,
      angle: a, dist: dist, cx: mx, cy: my,
    });
  }
}

function loop(now) {
  var dt = Math.min(0.1, (now - last) / 1000);
  last = now;

  ctx.fillStyle = 'rgba(10, 10, 15, 0.12)';
  ctx.fillRect(0, 0, w, h);

  if (modes[mode] === 'fountain') emitFountain();
  else if (modes[mode] === 'fireworks') emitFireworks();
  else emitVortex();

  particles.forEach(function(p) {
    if (modes[mode] === 'vortex' && p.angle !== undefined) {
      p.angle += 3 * dt;
      p.dist -= 40 * dt;
      p.x = p.cx + Math.cos(p.angle) * Math.max(0, p.dist);
      p.y = p.cy + Math.sin(p.angle) * Math.max(0, p.dist);
    } else {
      p.vy += 150 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.99;
    }
    p.life -= p.decay * dt;
  });

  particles = particles.filter(function(p) { return p.life > 0; });
  if (particles.length > 500) particles.splice(0, particles.length - 500);

  particles.forEach(function(p) {
    ctx.globalAlpha = Math.max(0, p.life * 0.8);
    ctx.fillStyle = 'hsl(' + p.hue + ', 80%, 60%)';
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;

  ctx.fillStyle = 'silver';
  ctx.font = '14px monospace';
  ctx.fillText('Mode: ' + modes[mode] + ' (click to switch)', 10, 25);
  ctx.fillStyle = 'gray';
  ctx.font = '12px monospace';
  ctx.fillText(particles.length + ' particles', 10, 45);

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
```

## Performance Tips

> **How to keep your particle system fast:**
> - **Limit particle count.** Set a max (e.g. 500-1000) and stop emitting or remove oldest when you hit it.
> - **Use object pooling** (shown above) for high-throughput systems to avoid garbage collection pauses.
> - **Avoid per-particle gradients** when possible. Flat circles are 5-10x faster than radial gradient circles.
> - **Use `fillRect` instead of `arc`** for square particles; it skips the path building step.
> - **Batch draws.** Build one big path with many arcs, then fill once, instead of fill() per particle.
> - **Skip offscreen particles.** Do not draw particles that are outside the canvas bounds.
> - **Reduce particle count on mobile.** Check `navigator.hardwareConcurrency` or test frame rate.
> - **Use `OffscreenCanvas`** in a Web Worker for heavy particle systems that should not block the UI thread.

> **What you learned in this lesson:**
> - A particle system manages arrays of short-lived objects with position, velocity, and lifetime
> - The lifecycle: birth (emit) → update (physics) → death (filter) → draw
> - Emitter patterns: point, line, circle, and cone shapes
> - Forces: gravity, wind, turbulence, attraction, and repulsion
> - Additive blending (`globalCompositeOperation = 'lighter'`) for glowing effects
> - Connecting nearby particles creates a constellation/network effect
> - Object pooling recycles dead particles to avoid garbage collection
> - Real effects: fire, snow, rain, confetti, starfield, explosions

## Drift (Flow Field, macOS Screensaver Style)

One of the most hypnotic particle effects is a **flow field**. Instead of giving each particle its own velocity, you treat the canvas as an invisible vector field: a grid where every point has a direction. Particles read the direction at their current position and drift along it. The result is smooth, curving, organic trails. macOS's "Drift" screensaver looks like it uses this exact technique with a noise-driven field.

**How a flow field works:**

Every `(x, y)` position has an angle.

```figure
flow-field
Angle changes smoothly as you move across the canvas.
```

Each frame, for each particle:

1. Read the angle at its current `(x, y)`
2. Convert angle → velocity: `(cos(a), sin(a)) * speed`
3. Move particle
4. Draw a tiny line segment from old → new position

The field itself slowly evolves over time, so the curves keep shifting. Particles wrap around edges, giving the illusion of an infinite drifting flow.

The macOS Catalina "Drift" screensaver looks like moving particles but actually isn't; peek at [sandydoo/flux](https://github.com/sandydoo/flux) (the open-source tribute) and you'll see the trick: it's a **fixed grid of lines**, where each line points along a velocity field and stretches based on its magnitude. The grid never moves. Everything you see is the field underneath flowing.

And here is the part I missed on my first attempt: that field is not noise. It's a real **fluid simulation**: Jos Stam's "Stable Fluids" algorithm running on a coarse grid. Each frame: noise injects swirling forces at scattered cells, diffusion spreads them, advection has the velocity carry itself (this is what makes a fluid look *fluid*: disturbances flow downstream instead of wiggling in place), and pressure projection enforces incompressibility (no sources, no sinks). Without advection and projection, you get sine-wave wobble. With them, you get currents, eddies, and the unmistakable plasma look.

Lines sample the velocity field bilinearly at their grid position, compute angle from `atan2(vy, vx)` and length from `|v|`, and ease toward those targets so they curl smoothly. The fluid grid (40 to 96 cells wide, set from the canvas width) is small enough that the CPU solver runs comfortably at 60fps in JS.

```js canvas title="Drift: Flow Field Trails" size=500x400 fluid
// Drift's signature look comes from a real fluid simulation: noise
// injects forces, the fluid carries them via advection, and pressure
// projection keeps the flow incompressible. Without advection +
// projection it just looks like wiggling sine waves. We port Jos
// Stam's "Stable Fluids" to a coarse CPU grid; lines sample the
// resulting velocity field.

// Everything that should scale with the actual canvas size lives here.
// Mobile/small canvas → fewer lines, smaller fluid grid; large canvas
// → denser detail. No magic numbers in the hot path.
var GRID_SPACING = Math.max(20, Math.round(w / 55));
var LINE_LENGTH  = Math.max(60, w / 8);
var LINE_WIDTH   = Math.max(2,  w / 240);
var MIN_LINE     = 2;                       // cull lines shorter than this
// EASE controls how fast lines turn toward the local current.
// Low value = lines lag the field, which is what real flowing ribbons
// look like (they curl OVER TIME, they don't snap to direction).
var EASE         = 1.5;
var t = 0;
var last = performance.now();

// --- FLUID GRID ---------------------------------------------------
// Grid resolution from canvas width, clamped to a CPU-friendly band.
// Bigger = more detail but quadratic cost in the solver.
var NX = Math.max(40, Math.min(96, Math.round(w / 14)));
var NY = Math.max(28, Math.round(NX * h / w));
var N  = NX * NY;
function IX(i, j) { return i + NX * j; }

// Velocity field + scratch buffers. Float32Array = fast, no GC.
var vx  = new Float32Array(N);
var vy  = new Float32Array(N);
var vx0 = new Float32Array(N);
var vy0 = new Float32Array(N);
var pf  = new Float32Array(N);
var dvg = new Float32Array(N);

// Reflective boundaries: tangential component mirrors, normal flips.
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

// Gauss-Seidel diffusion: each cell drifts toward the average of
// its neighbors. Real Flux runs ~3 iterations.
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

// Semi-Lagrangian advection: for each cell, trace back along its
// velocity and sample from where the fluid came from.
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

// Pressure projection: enforces incompressibility by solving Poisson
// for pressure, then subtracting its gradient. This is the step that
// turns "noise wiggling" into "flowing fluid".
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

// Pseudo-noise (layered sines) to drive force injection.
function noise(x, y, t) {
  return (
    Math.sin(x * 0.9 + t * 0.7) +
    Math.cos(y * 1.1 - t * 0.5) +
    Math.sin((x + y) * 0.6 + t * 0.3) * 0.6
  );
}

// Inject swirling forces at a scattered set of grid cells. This is
// the "noise channel" that constantly perturbs the fluid. Force
// strength is calibrated so the solver reaches steady-state velocity
// of ~0.5-1.0 cells/frame, which is what gives lines visible length.
// Deterministic noise-driven forcing: every frame, every cell gets a
// small force whose direction comes from a smooth noise function of
// (position, time). No randomness in the hot loop → no jitter. The
// noise is spatially smooth (neighboring cells point in similar
// directions, so eddies form naturally) and temporally smooth (the
// pattern slowly drifts and morphs over many seconds). Sparse sample
// (every 2nd cell) for speed.
function injectForces(dt) {
  // Lower spatial frequency = larger features = fewer eddies (~1-2).
  // Eddies TRANSLATE across the canvas by shifting the noise sample
  // origin over time. The shift itself wanders (two slow oscillators
  // at different frequencies) so eddies drift in changing directions
  // instead of moving in a straight line. Result: 1-2 big eddies
  // gliding around the canvas, never sticking to one spot.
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

  // diffuse → project → advect → project (Stam's canonical order)
  vx0.set(vx); vy0.set(vy);
  diffuse(1, vx, vx0, 0.00002, dt);
  diffuse(2, vy, vy0, 0.00002, dt);
  project(vx, vy, pf, dvg);

  vx0.set(vx); vy0.set(vy);
  advect(1, vx, vx0, vx0, vy0, dt);
  advect(2, vy, vy0, vx0, vy0, dt);
  project(vx, vy, pf, dvg);

  // Very light damping so big eddies persist between injection bursts.
  for (var i = 0; i < N; i++) {
    vx[i] *= 0.9995;
    vy[i] *= 0.9995;
  }
}

// Pre-warm: 240 steps = 4s of simulated time → several injection
// bursts have happened before the first frame draws.
for (var w_ = 0; w_ < 240; w_++) fluidStep(1 / 60);

// Bilinear sample of velocity at canvas pixel (px, py).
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
    x: (1 - s) * (1 - u) * vx[a] + s * (1 - u) * vx[b] + (1 - s) * u * vx[c] + s * u * vx[d],
    y: (1 - s) * (1 - u) * vy[a] + s * (1 - u) * vy[b] + (1 - s) * u * vy[c] + s * u * vy[d],
  };
}

// Plasma-ish palette: deep violet → magenta → coral → gold → cyan.
// Each entry is [h, s, l]. We blend along this gradient by field strength.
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
  // sample the palette at t01 in [0,1], interpolating between stops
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

// --- POOL (fixed grid of line objects, allocated once) ---
// One line per grid cell, reused every frame. No allocation in the
// hot loop, no GC stalls.
var lines = [];
function buildGrid() {
  lines.length = 0;
  for (var gy = GRID_SPACING / 2; gy < h; gy += GRID_SPACING) {
    for (var gx = GRID_SPACING / 2; gx < w; gx += GRID_SPACING) {
      lines.push({
        x: gx, y: gy,
        angle: 0,          // current direction
        len: 0,            // current length
        tone: 0,           // current color position in palette
      });
    }
  }
}
buildGrid();

// Settle the lines: start each one at the angle, length and tone the
// loop would ease it toward, so the first frame is the full flow.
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

  // Step the fluid simulation. Even slower dt = lazier flow; vortices
  // still form because forces inject every frame.
  fluidStep(1 / 220);

  ctx.fillStyle = '#06070d';
  ctx.fillRect(0, 0, w, h);

  // 'screen' caps overlaps at white, so dense crossings glow softly
  // instead of blowing out into harsh additive X-shapes.
  ctx.globalCompositeOperation = 'screen';
  ctx.lineWidth = LINE_WIDTH;
  ctx.lineCap = 'round';

  var k = 1 - Math.exp(-EASE * dt);

  for (var i = 0; i < lines.length; i++) {
    var L = lines[i];
    var v = sampleVelocity(L.x, L.y);
    var mag = Math.sqrt(v.x * v.x + v.y * v.y);
    var targetAngle = Math.atan2(v.y, v.x);
    // Map velocity → line length with a sqrt curve so even modest flow
    // gives a visible line; cap at 1.0 of LINE_LENGTH for strong eddies.
    var norm = Math.min(1, Math.sqrt(mag) * 0.5);
    var targetLen  = LINE_LENGTH * norm;
    // Tone now blends three signals so colors shift across space and
    // time instead of just tracking velocity. Result: bands of color
    // sweep across the canvas as the fluid carries them.
    // Speed sets the place in the palette (still = violet, 12 or
    // faster = cyan); position and time shift it a little either way.
    // paletteColor clamps whatever lands outside 0 to 1.
    var positional = (L.x / w + L.y / h) * 0.5;        // diagonal gradient
    var temporal   = 0.5 + 0.5 * Math.sin(t * 0.12);   // slow palette breathe
    var targetTone = Math.min(1, mag / 12) +
      (positional - 0.5) * 0.3 + (temporal - 0.5) * 0.2;

    var da = targetAngle - L.angle;
    while (da >  Math.PI) da -= Math.PI * 2;
    while (da < -Math.PI) da += Math.PI * 2;
    L.angle += da * k;
    L.len   += (targetLen  - L.len)  * k;
    L.tone  += (targetTone - L.tone) * k;

    // Cull: skip cells where the flow is too weak to draw anything
    // meaningful. Cuts draw cost roughly in half in calm regions.
    if (L.len < MIN_LINE) continue;

    var ex = L.x + Math.cos(L.angle) * L.len;
    var ey = L.y + Math.sin(L.angle) * L.len;

    // Gradient along the line: transparent at anchor (begin offset 0.4
    // like Flux), softly opaque at the tip. Lower tip alpha than before
    // (0.55 vs 0.9) so 'screen' blending stays in glow territory and
    // never hits pure white at crossings.
    var grad = ctx.createLinearGradient(L.x, L.y, ex, ey);
    grad.addColorStop(0.0,  paletteColor(L.tone, 0));
    grad.addColorStop(0.4,  paletteColor(L.tone, 0.08));
    grad.addColorStop(1.0,  paletteColor(L.tone, 0.55));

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

> **Try this:** Comment out the `project()` calls in `fluidStep` and watch the flow lose its incompressibility: currents stop curling and instead pile up or vanish into nothing, exactly like the visual difference between Drift and a noise-only field. Push the force amplitude `s` from `800` to `2000` for a violent, hurricane-y fluid. Drop the damping from `0.9995` to `0.9999` and disturbances persist much longer, building up into massive vortices. Swap the `PALETTE` for cool blues (`[200, 90, 30]`, `[195, 85, 50]`, `[180, 80, 65]`, `[165, 70, 75]`, `[210, 60, 85]`) for the Poolside theme.

## Where to Go Next

Congratulations. You have built a complete particle system from scratch and learned the core Canvas 2D API! Here are directions to explore next:

- **Sprite sheets:** animate characters using `drawImage()` source cropping instead of drawing shapes
- **Tile maps:** build game levels from grid data, combine with keyboard controls from [Lesson 7](/library/canvas-lab/07-interaction/)
- **Physics engines:** [Matter.js](https://brm.io/matter-js/) adds rigid body physics (bouncing, stacking, constraints)
- **Canvas game frameworks:** [Phaser](https://phaser.io/), [PixiJS](https://pixijs.com/), [Konva](https://konvajs.org/) for production-grade games
- **WebGL / Three.js:** 3D graphics using the GPU, orders of magnitude more particles possible
- **OffscreenCanvas:** render in a Web Worker for better performance on the main thread
- **Shader-based particles:** move particle physics to the GPU with GLSL shaders for millions of particles
- **Procedural generation:** generate terrain, trees, caves using noise functions and Canvas

> **You now have all the building blocks for Canvas graphics.** Every game, visualization, and creative coding project uses some combination of what you learned in these 8 lessons: shapes, color, transforms, text, images, animation, interaction, and particle systems. Go build something amazing.

## Figures

```html figure=lifecycle
<svg viewBox="0 0 360 172" role="img" aria-label="Four boxes in a row joined by arrows: BIRTH, UPDATE, DEATH, DRAW. An arrow labelled next frame runs from DRAW back to BIRTH">
  <defs>
    <marker id="lifecycle-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <rect class="fig-box" x="8" y="8" width="74" height="128" rx="4"/>
  <text class="fig-text" x="45" y="27" text-anchor="middle">BIRTH</text>
  <text class="fig-note" x="45" y="48" text-anchor="middle">Create</text>
  <text class="fig-note" x="45" y="61" text-anchor="middle">new</text>
  <text class="fig-note" x="45" y="74" text-anchor="middle">particle</text>
  <text class="fig-note" x="45" y="87" text-anchor="middle">with</text>
  <text class="fig-note" x="45" y="100" text-anchor="middle">position</text>
  <text class="fig-note" x="45" y="113" text-anchor="middle">velocity</text>
  <text class="fig-note" x="45" y="126" text-anchor="middle">lifetime</text>
  <path class="fig-line" d="M82 72 H97" marker-end="url(#lifecycle-arrow)"/>
  <rect class="fig-box" x="98" y="8" width="74" height="128" rx="4"/>
  <text class="fig-text" x="135" y="27" text-anchor="middle">UPDATE</text>
  <text class="fig-note" x="135" y="48" text-anchor="middle">Move it</text>
  <text class="fig-note" x="135" y="61" text-anchor="middle">Apply</text>
  <text class="fig-note" x="135" y="74" text-anchor="middle">physics</text>
  <text class="fig-note" x="135" y="87" text-anchor="middle">(gravity,</text>
  <text class="fig-note" x="135" y="100" text-anchor="middle">wind,</text>
  <text class="fig-note" x="135" y="113" text-anchor="middle">drag)</text>
  <text class="fig-note" x="135" y="126" text-anchor="middle">Age it</text>
  <path class="fig-line" d="M172 72 H187" marker-end="url(#lifecycle-arrow)"/>
  <rect class="fig-box" x="188" y="8" width="74" height="128" rx="4"/>
  <text class="fig-text" x="225" y="27" text-anchor="middle">DEATH</text>
  <text class="fig-note" x="225" y="48" text-anchor="middle">Remove</text>
  <text class="fig-note" x="225" y="61" text-anchor="middle">if life</text>
  <text class="fig-note" x="225" y="74" text-anchor="middle">is &lt;= 0</text>
  <path class="fig-line" d="M262 72 H277" marker-end="url(#lifecycle-arrow)"/>
  <rect class="fig-box" x="278" y="8" width="74" height="128" rx="4"/>
  <text class="fig-text" x="315" y="27" text-anchor="middle">DRAW</text>
  <text class="fig-note" x="315" y="48" text-anchor="middle">Render</text>
  <text class="fig-note" x="315" y="61" text-anchor="middle">surviving</text>
  <text class="fig-note" x="315" y="74" text-anchor="middle">particles</text>
  <path class="fig-line" d="M315 136 V162 H45 V138" marker-end="url(#lifecycle-arrow)"/>
  <text class="fig-note" x="180" y="155" text-anchor="middle">next frame</text>
</svg>
```

```html figure=emitters
<svg viewBox="0 0 360 170" role="img" aria-label="Four emitter shapes side by side. POINT: arrows leave one spot. LINE: arrows rise from along a segment. CIRCLE: arrows leave around a ring. CONE: dots spread out from an emitter within an angle range">
  <defs>
    <marker id="emitters-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <text class="fig-text" x="46" y="16" text-anchor="middle">POINT</text>
  <text class="fig-note" x="46" y="34" text-anchor="middle">All from</text>
  <text class="fig-note" x="46" y="48" text-anchor="middle">one spot</text>
  <text class="fig-text" x="136" y="16" text-anchor="middle">LINE</text>
  <text class="fig-note" x="136" y="34" text-anchor="middle">Along a</text>
  <text class="fig-note" x="136" y="48" text-anchor="middle">segment</text>
  <text class="fig-text" x="226" y="16" text-anchor="middle">CIRCLE</text>
  <text class="fig-note" x="226" y="34" text-anchor="middle">Around a</text>
  <text class="fig-note" x="226" y="48" text-anchor="middle">ring</text>
  <text class="fig-text" x="316" y="16" text-anchor="middle">CONE</text>
  <text class="fig-note" x="316" y="34" text-anchor="middle">Within an</text>
  <text class="fig-note" x="316" y="48" text-anchor="middle">angle range</text>
  <path class="fig-line" d="M55 104 L76 104" marker-end="url(#emitters-arrow)"/>
  <path class="fig-line" d="M52.4 110.4 L67.2 125.2" marker-end="url(#emitters-arrow)"/>
  <path class="fig-line" d="M46 113 L46 134" marker-end="url(#emitters-arrow)"/>
  <path class="fig-line" d="M39.6 110.4 L24.8 125.2" marker-end="url(#emitters-arrow)"/>
  <path class="fig-line" d="M37 104 L16 104" marker-end="url(#emitters-arrow)"/>
  <path class="fig-line" d="M39.6 97.6 L24.8 82.8" marker-end="url(#emitters-arrow)"/>
  <path class="fig-line" d="M46 95 L46 74" marker-end="url(#emitters-arrow)"/>
  <path class="fig-line" d="M52.4 97.6 L67.2 82.8" marker-end="url(#emitters-arrow)"/>
  <circle class="fig-box fig-focus" cx="46" cy="104" r="4"/>
  <path class="fig-line fig-focus" d="M106 124 H166" stroke-width="2"/>
  <path class="fig-line" d="M111 117 V84" marker-end="url(#emitters-arrow)"/>
  <path class="fig-line" d="M121 117 V84" marker-end="url(#emitters-arrow)"/>
  <path class="fig-line" d="M131 117 V84" marker-end="url(#emitters-arrow)"/>
  <path class="fig-line" d="M141 117 V84" marker-end="url(#emitters-arrow)"/>
  <path class="fig-line" d="M151 117 V84" marker-end="url(#emitters-arrow)"/>
  <path class="fig-line" d="M161 117 V84" marker-end="url(#emitters-arrow)"/>
  <circle class="fig-line fig-focus" cx="226" cy="104" r="16" stroke-width="2"/>
  <path class="fig-line" d="M247 104 L264 104" marker-end="url(#emitters-arrow)"/>
  <path class="fig-line" d="M240.8 118.8 L252.9 130.9" marker-end="url(#emitters-arrow)"/>
  <path class="fig-line" d="M226 125 L226 142" marker-end="url(#emitters-arrow)"/>
  <path class="fig-line" d="M211.2 118.8 L199.1 130.9" marker-end="url(#emitters-arrow)"/>
  <path class="fig-line" d="M205 104 L188 104" marker-end="url(#emitters-arrow)"/>
  <path class="fig-line" d="M211.2 89.2 L199.1 77.1" marker-end="url(#emitters-arrow)"/>
  <path class="fig-line" d="M226 83 L226 66" marker-end="url(#emitters-arrow)"/>
  <path class="fig-line" d="M240.8 89.2 L252.9 77.1" marker-end="url(#emitters-arrow)"/>
  <path class="fig-line" d="M316 138 L288.4 71.5" stroke-dasharray="4 3"/>
  <path class="fig-line" d="M316 138 L343.6 71.5" stroke-dasharray="4 3"/>
  <circle class="fig-arrowhead" cx="310.9" cy="114.6" r="2"/>
  <circle class="fig-arrowhead" cx="321.1" cy="114.6" r="2"/>
  <circle class="fig-arrowhead" cx="307" cy="97" r="2"/>
  <circle class="fig-arrowhead" cx="316" cy="96" r="2"/>
  <circle class="fig-arrowhead" cx="325" cy="97" r="2"/>
  <circle class="fig-arrowhead" cx="303.1" cy="79.4" r="2"/>
  <circle class="fig-arrowhead" cx="311.7" cy="78.2" r="2"/>
  <circle class="fig-arrowhead" cx="320.3" cy="78.2" r="2"/>
  <circle class="fig-arrowhead" cx="328.9" cy="79.4" r="2"/>
  <circle class="fig-box fig-focus" cx="316" cy="138" r="4"/>
  <text class="fig-note" x="316" y="160" text-anchor="middle">emitter</text>
</svg>
```

```html figure=flow-field
<svg viewBox="0 0 360 200" role="img" aria-label="A grid of arrows, five rows by six columns. Arrows on the left point right and down, and turn gradually to point up and then left toward the bottom right corner">
  <defs>
    <marker id="flow-field-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <rect class="fig-box" x="44" y="6" width="272" height="188" rx="4"/>
  <path class="fig-line" d="M61.5 19.5 L78.5 36.5" marker-end="url(#flow-field-arrow)"/>
  <path class="fig-line" d="M105.5 19.5 L122.5 36.5" marker-end="url(#flow-field-arrow)"/>
  <path class="fig-line" d="M146 28 L170 28" marker-end="url(#flow-field-arrow)"/>
  <path class="fig-line" d="M190 28 L214 28" marker-end="url(#flow-field-arrow)"/>
  <path class="fig-line" d="M237.5 36.5 L254.5 19.5" marker-end="url(#flow-field-arrow)"/>
  <path class="fig-line" d="M281.5 36.5 L298.5 19.5" marker-end="url(#flow-field-arrow)"/>
  <path class="fig-line" d="M61.5 55.5 L78.5 72.5" marker-end="url(#flow-field-arrow)"/>
  <path class="fig-line" d="M102 64 L126 64" marker-end="url(#flow-field-arrow)"/>
  <path class="fig-line" d="M146 64 L170 64" marker-end="url(#flow-field-arrow)"/>
  <path class="fig-line" d="M190 64 L214 64" marker-end="url(#flow-field-arrow)"/>
  <path class="fig-line" d="M237.5 72.5 L254.5 55.5" marker-end="url(#flow-field-arrow)"/>
  <path class="fig-line" d="M290 76 L290 52" marker-end="url(#flow-field-arrow)"/>
  <path class="fig-line" d="M58 100 L82 100" marker-end="url(#flow-field-arrow)"/>
  <path class="fig-line" d="M102 100 L126 100" marker-end="url(#flow-field-arrow)"/>
  <path class="fig-line" d="M149.5 108.5 L166.5 91.5" marker-end="url(#flow-field-arrow)"/>
  <path class="fig-line" d="M202 112 L202 88" marker-end="url(#flow-field-arrow)"/>
  <path class="fig-line" d="M246 112 L246 88" marker-end="url(#flow-field-arrow)"/>
  <path class="fig-line" d="M290 112 L290 88" marker-end="url(#flow-field-arrow)"/>
  <path class="fig-line" d="M58 136 L82 136" marker-end="url(#flow-field-arrow)"/>
  <path class="fig-line" d="M105.5 144.5 L122.5 127.5" marker-end="url(#flow-field-arrow)"/>
  <path class="fig-line" d="M158 148 L158 124" marker-end="url(#flow-field-arrow)"/>
  <path class="fig-line" d="M202 148 L202 124" marker-end="url(#flow-field-arrow)"/>
  <path class="fig-line" d="M254.5 144.5 L237.5 127.5" marker-end="url(#flow-field-arrow)"/>
  <path class="fig-line" d="M298.5 144.5 L281.5 127.5" marker-end="url(#flow-field-arrow)"/>
  <path class="fig-line" d="M61.5 180.5 L78.5 163.5" marker-end="url(#flow-field-arrow)"/>
  <path class="fig-line" d="M114 184 L114 160" marker-end="url(#flow-field-arrow)"/>
  <path class="fig-line" d="M158 184 L158 160" marker-end="url(#flow-field-arrow)"/>
  <path class="fig-line" d="M210.5 180.5 L193.5 163.5" marker-end="url(#flow-field-arrow)"/>
  <path class="fig-line" d="M254.5 180.5 L237.5 163.5" marker-end="url(#flow-field-arrow)"/>
  <path class="fig-line" d="M302 172 L278 172" marker-end="url(#flow-field-arrow)"/>
</svg>
```
