---
title: "Animation"
date: 2026-05-14
description: "Game loops, requestAnimationFrame, smooth motion, physics, easing, and practical animation techniques."
---

## What Is Animation?

Animation is an illusion. Nothing actually "moves" on your screen. Instead, you show a series of still images so quickly that your brain perceives motion. It is exactly the same trick as a flipbook: each page has a slightly different drawing, and when you flip through them fast enough, things appear to move.

**The flipbook analogy:**

```figure
flipbook
Show these fast enough and your brain sees a ball moving right!
```

Canvas animation:

1. Clear the canvas (erase the page)
2. Update positions (draw the next frame slightly different)
3. Draw everything (show the new page)
4. Repeat 60 times/second (flip fast!)

On a Canvas, we do this by writing a function that clears the screen, updates some numbers (positions, sizes, colors), draws everything fresh, and then asks the browser to call that function again for the next frame. That cycle (clear, update, draw, repeat) is called the **game loop** (even if you are not making a game).

## Why 60 Frames Per Second?

Most monitors refresh their display 60 times per second. That is 60 *frames per second*, or **60fps**. Movies use 24fps, which is enough for film but looks choppy for interactive graphics. At 60fps, each frame lasts about 16.7 milliseconds. If your drawing code takes longer than that, frames get dropped and animation looks janky.

**Frame timing at different rates:**

| Framerate | Time per frame | Feels like |
| --- | --- | --- |
| 10 fps | 100.0 ms | slideshow, painful |
| 24 fps | 41.7 ms | cinema film |
| 30 fps | 33.3 ms | okay for video |
| 60 fps | 16.7 ms | smooth for interaction (target) |
| 120 fps | 8.3 ms | butter-smooth (gaming monitors) |

Rule of thumb: keep your update+draw under 16ms and the browser handles the rest.

## requestAnimationFrame vs setInterval

You might think: "I will just use `setInterval(draw, 16)` to run my loop 60 times per second." That works, but it has serious problems. `setInterval` is a general-purpose timer; it does not know anything about the screen. It will keep firing even when the browser tab is hidden (wasting battery), it drifts out of sync with the monitor, and it cannot adapt to different refresh rates.

`requestAnimationFrame(callback)` was built specifically for animation. It syncs with the display refresh, pauses automatically when the tab is hidden, and lets the browser batch your drawing with other visual updates for maximum efficiency.

**setInterval vs requestAnimationFrame:**

`setInterval(draw, 16)`:

- fires every ~16ms regardless of monitor refresh
- keeps firing when tab is hidden (wastes CPU/battery)
- can drift: 16ms timer ≠ exactly 60fps
- no guarantee drawing happens before next screen paint

`requestAnimationFrame(draw)`:

- fires exactly once before each screen repaint
- pauses automatically when tab is hidden
- adapts to any refresh rate (60hz, 120hz, 144hz)
- browser optimizes paint timing

Always use requestAnimationFrame for canvas animation.

```js canvas title="Your First Animation" size=500x300
// A ball moving across the screen: the simplest animation

var x = 0;  // ball's horizontal position

function loop() {
  // Step 1: Clear the entire canvas
  ctx.clearRect(0, 0, 500, 300);

  // Step 2: Update the position
  x += 2;                    // move 2 pixels to the right
  if (x > 550) x = -50;     // wrap around when off-screen

  // Step 3: Draw the ball at its new position
  ctx.fillStyle = 'cyan';
  ctx.beginPath();
  ctx.arc(x, 150, 25, 0, Math.PI * 2);
  ctx.fill();

  // Step 4: Ask for the next frame
  // Store the ID in __raf so the demo can cancel it on reset
  __raf = requestAnimationFrame(loop);
}

// Start the loop
loop();
```

> **Try this:** Change `x += 2` to `x += 5` for faster movement, or `x += 0.5` for slow motion. Then add a `var y = 50;` variable and increment it each frame to make the ball move diagonally.

Notice the pattern: `clearRect` wipes the slate, we move `x` a bit, draw the circle at the new `x`, and call `requestAnimationFrame(loop)` to schedule the next frame. The variable `__raf` stores the frame ID so the demo harness can cancel the loop when you hit Reset or navigate away.

**Stopping an animation:** When building your own pages, call `cancelAnimationFrame(id)` with the ID returned by `requestAnimationFrame` to stop the loop. Without this, animation loops keep running forever, even after removing the canvas from the page, wasting CPU and causing memory leaks.

## The Timestamp Parameter

When the browser calls your animation function, it passes one argument: a **timestamp** in milliseconds. This is a high-precision number from `performance.now()` that tells you exactly when this frame started. You will use it to calculate how much time has passed between frames.

```js
function loop(timestamp) {
  // timestamp = 16834.5  (milliseconds since page load)
  // ...draw stuff...
  __raf = requestAnimationFrame(loop);
}
__raf = requestAnimationFrame(loop);
```

The browser calls `loop(timestamp)` for you. You never pass the timestamp yourself: the browser does.

## Delta Time: Frame-Rate Independent Motion

In the first demo, we moved the ball by a fixed 2 pixels every frame. That means on a 60fps monitor the ball moves 120 pixels per second, but on a 120fps monitor it moves 240 pixels per second, twice as fast! This is a bug, not a feature.

The fix is **delta time** (often written `dt`). Instead of moving a fixed amount per frame, you decide a speed in *pixels per second*, then multiply by how many seconds actually passed since the last frame.

**The delta time formula:**

`speed = 150` pixels per second

- Frame at 60fps (`dt = 0.0167s`): `movement = 150 * 0.0167 = 2.5` pixels this frame
- Frame at 120fps (`dt = 0.0083s`): `movement = 150 * 0.0083 = 1.25` pixels this frame

Both rates give 150 pixels per second. Consistent speed!

Formula: `distance = speed * deltaTime`, where `deltaTime = (now - lastTime) / 1000`

```js canvas title="Frame-Rate Independent Motion" size=500x300
// Compare delta-time motion vs fixed-increment motion

var x1 = 0;              // delta-time ball position
var x2 = 0;              // fixed-increment ball position
var speed = 150;          // 150 pixels per second
var lastTime = performance.now();

function loop(now) {
  // Calculate delta time in seconds
  var dt = Math.min(0.1, (now - lastTime) / 1000);
  lastTime = now;

  ctx.clearRect(0, 0, 500, 300);

  // --- Ball 1: delta-time based (correct way) ---
  x1 += speed * dt;          // pixels/sec * seconds = pixels
  if (x1 > 550) x1 = -50;

  ctx.fillStyle = 'limegreen';
  ctx.beginPath();
  ctx.arc(x1, 100, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'gray';
  ctx.font = '13px monospace';
  ctx.fillText('speed * dt  (consistent on any monitor)', 60, 135);

  // --- Ball 2: fixed increment (wrong way) ---
  x2 += 2.5;                 // same speed only at 60fps!
  if (x2 > 550) x2 = -50;

  ctx.fillStyle = 'deeppink';
  ctx.beginPath();
  ctx.arc(x2, 200, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'gray';
  ctx.fillText('fixed += 2.5  (too fast at 120fps)', 60, 235);

  __raf = requestAnimationFrame(loop);
}
__raf = requestAnimationFrame(loop);
```

On a standard 60fps display both balls look similar, but the green one (delta time) will maintain the same speed on any device. The pink one will be twice as fast on a 120Hz gaming monitor. **Always use delta time.**

## The Game Loop Cycle

Let's zoom out and see the full picture of what happens each frame. This is the heartbeat of every game, animation, and interactive canvas app.

**The game loop: what happens 60 times per second:**

```figure
game-loop
What happens each frame, from the browser calling your loop to requesting the next frame.
```

## Physics Basics: Position, Velocity, Acceleration

Real-world objects do not teleport; they accelerate, cruise, and slow down. To make canvas animation feel physical and natural, we model three properties:

**The three layers of motion:**

- Position = where the object is right now (`x`, `y`)
- Velocity = how fast it's moving and in what direction (`vx`, `vy`)
- Acceleration = how velocity is changing (`ax`, `ay`)

Each frame:

```js
velocity += acceleration * dt
position += velocity * dt
```

Example: a ball falling due to gravity:

- `ay = 500` (pixels/sec², pointing down)
- `vy += 500 * dt`: velocity increases each frame
- `y += vy * dt`: position changes by velocity

This is Euler integration: simple and good enough for games.

```js canvas title="Position, Velocity, and Acceleration" size=500x350
// Three balls showing different levels of physics

var ball1 = { x: 50, y: 175 };                           // position only
var ball2 = { x: 50, y: 175, vx: 100 };                  // position + velocity
var ball3 = { x: 50, y: 175, vx: 20, ax: 80 };           // position + velocity + acceleration

var lastTime = performance.now();
var elapsed = 0;

function loop(now) {
  var dt = Math.min(0.1, (now - lastTime) / 1000);
  lastTime = now;
  elapsed += dt;

  // Reset every 4 seconds
  if (elapsed > 4) {
    elapsed = 0;
    ball1.x = 50;
    ball2.x = 50; ball2.vx = 100;
    ball3.x = 50; ball3.vx = 20;
  }

  ctx.clearRect(0, 0, 500, 350);

  // Ball 1: Fixed position change (teleporting, no physics)
  ball1.x += 60 * dt;
  ctx.fillStyle = 'deeppink';
  ctx.beginPath();
  ctx.arc(ball1.x, 80, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'gray';
  ctx.font = '12px monospace';
  ctx.fillText('constant speed (no acceleration)', 60, 45);

  // Ball 2: Constant velocity
  ball2.x += ball2.vx * dt;
  ctx.fillStyle = 'cyan';
  ctx.beginPath();
  ctx.arc(ball2.x, 175, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'gray';
  ctx.fillText('constant velocity: vx = 100', 60, 140);

  // Ball 3: Acceleration: velocity changes over time!
  ball3.vx += ball3.ax * dt;      // acceleration changes velocity
  ball3.x += ball3.vx * dt;       // velocity changes position
  ctx.fillStyle = 'limegreen';
  ctx.beginPath();
  ctx.arc(ball3.x, 270, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'gray';
  ctx.fillText('acceleration: starts slow, gets faster', 60, 235);

  __raf = requestAnimationFrame(loop);
}
__raf = requestAnimationFrame(loop);
```

The green ball starts slowly and speeds up. That is acceleration at work. This single idea (velocity changes position, acceleration changes velocity) is the foundation of all physics-based animation: gravity, bouncing, springs, friction, and more.

## Gravity Simulation: The Bouncing Ball

Gravity is just acceleration pointing downward. Each frame, gravity adds to the ball's downward velocity, making it fall faster and faster. When the ball hits the floor, we reverse its vertical velocity (bounce) and multiply by a number less than 1 so it loses energy each bounce, just like a real ball. This demo also uses `ctx.shadowColor` and `ctx.shadowBlur` to add a glow effect around the ball; setting `shadowBlur` back to 0 disables it for subsequent draws.

Gravity simulation each frame:

```js
vy += gravity * dt        // gravity pulls the ball down
y  += vy * dt             // ball moves according to velocity
```

When ball hits floor (`y + radius > floorY`):

```js
y  = floorY - radius      // snap to floor surface
vy = vy * -0.7            // reverse direction, lose 30% energy
                           //  -0.7 = bounce + energy loss
```

The ball bounces lower each time until it "settles" on the floor.

```js canvas title="Gravity and Bouncing Ball" size=500x400
var ball = {
  x: 100, y: 50,
  vx: 120,              // horizontal speed (pixels/sec)
  vy: 0,                // vertical speed (starts at 0: ball is "dropped")
  radius: 18
};
var gravity = 600;       // pixels/sec² (pulls downward)
var bounceFactor = 0.7;  // how much energy is kept after bounce (0-1)
var groundFriction = 2;  // horizontal drag while touching the floor (per sec)
var floorY = 380;        // where the "ground" is
var lastTime = performance.now();

function loop(now) {
  var dt = Math.min(0.1, (now - lastTime) / 1000);
  lastTime = now;

  // --- Update physics ---
  ball.vy += gravity * dt;    // gravity accelerates the ball downward
  ball.x += ball.vx * dt;
  ball.y += ball.vy * dt;

  // Bounce off floor
  if (ball.y + ball.radius > floorY) {
    ball.y = floorY - ball.radius;     // snap to floor
    ball.vy = -ball.vy * bounceFactor; // reverse + lose energy
    ball.vx *= Math.max(0, 1 - groundFriction * dt); // rolling friction
  }

  // Bounce off walls (lose energy like the floor bounce)
  if (ball.x - ball.radius < 0) {
    ball.x = ball.radius;
    ball.vx = Math.abs(ball.vx) * bounceFactor;
  }
  if (ball.x + ball.radius > 500) {
    ball.x = 500 - ball.radius;
    ball.vx = -Math.abs(ball.vx) * bounceFactor;
  }

  // Bounce off ceiling
  if (ball.y - ball.radius < 0) {
    ball.y = ball.radius;
    ball.vy = Math.abs(ball.vy) * bounceFactor;
  }

  // --- Draw ---
  ctx.clearRect(0, 0, 500, 400);

  // Draw floor
  ctx.strokeStyle = '#1a1a2a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, floorY);
  ctx.lineTo(500, floorY);
  ctx.stroke();

  // Draw ball with shadow for depth
  ctx.fillStyle = 'cyan';
  ctx.shadowColor = 'cyan';
  ctx.shadowBlur = 12;
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  // Draw ball shadow on floor
  var shadowScale = 1 - (floorY - ball.y) / floorY;
  ctx.fillStyle = 'rgba(0, 229, 255, 0.15)';
  ctx.beginPath();
  ctx.ellipse(ball.x, floorY + 5, ball.radius * (0.5 + shadowScale * 0.5), 4, 0, 0, Math.PI * 2);
  ctx.fill();

  __raf = requestAnimationFrame(loop);
}
__raf = requestAnimationFrame(loop);
```

> **Try this:** Once the ball settles on the floor, click **Run** to drop it again.

## Friction and Damping

In real life, things slow down. A ball rolling on the ground loses speed to friction. A swinging pendulum gradually stops. In code, we simulate this by multiplying velocity by a number slightly less than 1 each frame. This is called **damping**.

Damping (simple friction):

```js
velocity *= 0.99          // lose 1% speed each frame
```

Problem: this is frame-rate dependent! At 120fps you apply 0.99 twice as often, so things slow down faster.

Frame-rate independent damping:

```js
velocity *= Math.pow(damping, dt)
```

Example with `damping = 0.01` (meaning "keep 1% per second"):

- At 60fps: `v *= pow(0.01, 0.0167)` = `v *= 0.926` each frame
- At 120fps: `v *= pow(0.01, 0.0083)` = `v *= 0.962` each frame

Both reach the same speed after 1 second!

```js canvas title="Friction: Things Slow Down" size=500x350
// Click to launch a ball: it slows down from friction

var balls = [];
var damping = 0.02;  // fraction of speed remaining after 1 second
var lastTime = performance.now();

// Start with one ball
balls.push({
  x: 250, y: 175,
  vx: 300, vy: -200,
  hue: 200
});

addListener(canvas, 'click', function(e) {
  var rect = canvas.getBoundingClientRect();
  var scaleX = 500 / rect.width;
  var scaleY = 350 / rect.height;
  var mx = (e.clientX - rect.left) * scaleX;
  var my = (e.clientY - rect.top) * scaleY;
  // Launch from center toward click
  balls.push({
    x: 250, y: 175,
    vx: (mx - 250) * 3,
    vy: (my - 175) * 3,
    hue: Math.random() * 360
  });
  // Keep max 8 balls
  if (balls.length > 8) balls.shift();
});

function loop(now) {
  var dt = Math.min(0.1, (now - lastTime) / 1000);
  lastTime = now;

  ctx.clearRect(0, 0, 500, 350);

  ctx.fillStyle = 'gray';
  ctx.font = '12px monospace';
  ctx.fillText('click to launch balls: watch them slow down', 100, 20);

  for (var i = 0; i < balls.length; i++) {
    var b = balls[i];

    // Apply frame-rate independent damping
    var dampFactor = Math.pow(damping, dt);
    b.vx *= dampFactor;
    b.vy *= dampFactor;

    // Update position
    b.x += b.vx * dt;
    b.y += b.vy * dt;

    // Bounce off walls
    if (b.x < 10) { b.x = 10; b.vx = Math.abs(b.vx); }
    if (b.x > 490) { b.x = 490; b.vx = -Math.abs(b.vx); }
    if (b.y < 10) { b.y = 10; b.vy = Math.abs(b.vy); }
    if (b.y > 340) { b.y = 340; b.vy = -Math.abs(b.vy); }

    // Draw ball: opacity fades as it slows
    var speed = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
    var alpha = Math.min(1, speed / 50 + 0.15);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = 'hsl(' + b.hue + ', 70%, 60%)';
    ctx.beginPath();
    ctx.arc(b.x, b.y, 14, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  __raf = requestAnimationFrame(loop);
}
__raf = requestAnimationFrame(loop);
```

## Sine Wave Motion: Oscillation

`Math.sin()` is the animation secret weapon. It produces a smooth wave that oscillates between -1 and +1, repeating forever. Feed it a steadily increasing number (like time) and you get smooth back-and-forth motion for free, no physics needed.

**Sine wave anatomy:**

```figure
sine-wave
Math.sin(time) oscillates between -1 and +1.
```

To control oscillation:

- Amplitude: `Math.sin(t) * 50` swings 50px each way
- Frequency: `Math.sin(t * 3)` gives 3x faster oscillation
- Offset: `200 + Math.sin(t) * 50` centers at y=200

Use cases: bobbing, pulsing, floating, breathing effects

```js canvas title="Sine Wave: Bobbing, Pulsing, Orbiting" size=500x400
// Three uses of sine: bobbing, pulsing, and orbiting

var lastTime = performance.now();
var time = 0;

function loop(now) {
  var dt = Math.min(0.1, (now - lastTime) / 1000);
  lastTime = now;
  time += dt;

  ctx.clearRect(0, 0, 500, 400);
  ctx.font = '12px monospace';
  ctx.fillStyle = 'gray';

  // Left column: three sine demos stacked
  // Right column: the sine wave itself

  // --- 1. Bobbing (vertical sine) ---
  ctx.fillStyle = 'gray';
  ctx.fillText('bobbing: y = 70 + sin(t * 2) * 25', 20, 20);
  var bobY = 70 + Math.sin(time * 2) * 25;
  ctx.fillStyle = 'cyan';
  ctx.beginPath();
  ctx.arc(120, bobY, 16, 0, Math.PI * 2);
  ctx.fill();

  // --- 2. Pulsing (size sine) ---
  ctx.fillStyle = 'gray';
  ctx.fillText('pulsing: r = 20 + sin(t * 3) * 10', 20, 140);
  var pulseR = 20 + Math.sin(time * 3) * 10;
  ctx.fillStyle = 'deeppink';
  ctx.beginPath();
  ctx.arc(120, 185, pulseR, 0, Math.PI * 2);
  ctx.fill();

  // --- 3. Orbiting (sin + cos = circle) ---
  ctx.fillStyle = 'gray';
  ctx.fillText('orbit: x = cos(t)*45, y = sin(t)*45', 20, 250);
  var orbitX = 120 + Math.cos(time * 1.5) * 45;
  var orbitY = 320 + Math.sin(time * 1.5) * 45;

  ctx.strokeStyle = '#1a1a2a';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(120, 320, 45, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#1a1a2a';
  ctx.beginPath();
  ctx.arc(120, 320, 3, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'limegreen';
  ctx.beginPath();
  ctx.arc(orbitX, orbitY, 12, 0, Math.PI * 2);
  ctx.fill();

  // --- Right column: the sine wave itself ---
  ctx.fillStyle = 'gray';
  ctx.fillText('the sine wave itself', 280, 20);

  // Zero axis
  ctx.strokeStyle = '#1a1a2a';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(270, 210);
  ctx.lineTo(470, 210);
  ctx.stroke();

  ctx.strokeStyle = 'cyan';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (var px = 0; px < 200; px++) {
    var waveX = 270 + px;
    var waveY = 210 + Math.sin((px / 16) + time * 2) * 70;
    if (px === 0) ctx.moveTo(waveX, waveY);
    else ctx.lineTo(waveX, waveY);
  }
  ctx.stroke();

  __raf = requestAnimationFrame(loop);
}
__raf = requestAnimationFrame(loop);
```

## Lerp: The Most Useful Animation Function

**Lerp** stands for *linear interpolation*. It answers the question: "Given a start value and an end value, what is the value at some percentage between them?" It is a single line of code and it is absurdly useful.

**Lerp explained:**

```js
function lerp(start, end, t) {
  return start + (end - start) * t;
}
```

- `t = 0` returns start
- `t = 0.5` returns halfway between start and end
- `t = 1` returns end

Example: `lerp(100, 300, 0.25) = 100 + (300-100) * 0.25 = 150`

The "smooth follow" trick:

```js
x = lerp(x, targetX, 0.1)   // each frame, move 10% closer
```

This creates smooth, decelerating motion: the object moves fast when far away and slows as it approaches. It's how most UI animations work!

```js canvas title="Lerp: Smooth Follow" size=500x350
// Move your mouse: the circle smoothly follows using lerp

function lerp(a, b, t) {
  return a + (b - a) * t;
}

var circleX = 250;
var circleY = 175;
var targetX = 250;
var targetY = 175;

function setFromPointer(clientX, clientY) {
  var rect = canvas.getBoundingClientRect();
  targetX = (clientX - rect.left) * (500 / rect.width);
  targetY = (clientY - rect.top) * (350 / rect.height);
}
addListener(canvas, 'mousemove', function(e) {
  setFromPointer(e.clientX, e.clientY);
});
addListener(canvas, 'touchmove', function(e) {
  if (!e.touches[0]) return;
  e.preventDefault();
  setFromPointer(e.touches[0].clientX, e.touches[0].clientY);
});

function loop() {
  ctx.clearRect(0, 0, 500, 350);

  // Lerp toward target: 8% closer each frame
  circleX = lerp(circleX, targetX, 0.08);
  circleY = lerp(circleY, targetY, 0.08);

  // Draw target crosshair
  ctx.strokeStyle = '#1a1a2a';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(targetX - 15, targetY);
  ctx.lineTo(targetX + 15, targetY);
  ctx.moveTo(targetX, targetY - 15);
  ctx.lineTo(targetX, targetY + 15);
  ctx.stroke();

  // Draw line from circle to target
  ctx.strokeStyle = '#1a1a2a';
  ctx.beginPath();
  ctx.moveTo(circleX, circleY);
  ctx.lineTo(targetX, targetY);
  ctx.stroke();

  // Draw the following circle
  ctx.fillStyle = 'cyan';
  ctx.shadowColor = 'cyan';
  ctx.shadowBlur = 15;
  ctx.beginPath();
  ctx.arc(circleX, circleY, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  // Label
  ctx.fillStyle = 'gray';
  ctx.font = '12px monospace';
  ctx.fillText('move your mouse: circle follows with lerp', 110, 20);

  __raf = requestAnimationFrame(loop);
}
loop();
```

This "smooth follow" pattern is everywhere: camera systems in games, cursor trails, tooltip positioning, scroll animations, and more. Changing the lerp factor (0.08 above) controls how snappy vs floaty the follow feels. Note that the demos use `addListener(canvas, ...)` instead of `canvas.addEventListener` so the demo harness can automatically clean up event listeners on reset.

## Particle Trails Using Semi-Transparent Clear

Normally we clear the canvas completely each frame with `clearRect`. But there is a beautiful trick: instead of clearing fully, draw a semi-transparent rectangle over the entire canvas. The previous frame fades but does not disappear instantly, creating a trail or "ghosting" effect.

Normal clear (no trails):

```js
ctx.clearRect(0, 0, w, h);     // 100% erase, clean slate
```

Trail effect (semi-transparent overlay):

```js
ctx.fillStyle = 'rgba(10, 10, 15, 0.1)';  // dark + 10% opaque
ctx.fillRect(0, 0, w, h);
```

- Lower alpha = longer trails (more ghosting)
- Higher alpha = shorter trails (fades faster)

| Fill | Trail |
| --- | --- |
| `rgba(10, 10, 15, 0.05)` | long comet tails |
| `rgba(10, 10, 15, 0.15)` | medium trails |
| `rgba(10, 10, 15, 0.4)` | short fade |

```js canvas title="Particle Trails: Semi-Transparent Clear" size=500x400
// Particles orbit a center point, leaving colorful trails

var particles = [];
var centerX = 250, centerY = 200;
var time = 0;
var lastTime = performance.now();

// Create particles at different orbit distances and speeds
for (var i = 0; i < 12; i++) {
  particles.push({
    angle: (Math.PI * 2 / 12) * i,
    radius: 50 + Math.random() * 120,
    speed: 0.5 + Math.random() * 1.5,
    size: 3 + Math.random() * 5,
    hue: (i / 12) * 360
  });
}

// Fill background once at start
ctx.fillStyle = 'black';
ctx.fillRect(0, 0, 500, 400);

function loop(now) {
  var dt = Math.min(0.1, (now - lastTime) / 1000);
  lastTime = now;
  time += dt;

  // Semi-transparent overlay instead of full clear: creates trails!
  ctx.fillStyle = 'rgba(10, 10, 15, 0.08)';
  ctx.fillRect(0, 0, 500, 400);

  for (var i = 0; i < particles.length; i++) {
    var p = particles[i];
    p.angle += p.speed * dt;

    // Calculate position on orbit
    var x = centerX + Math.cos(p.angle) * p.radius;
    var y = centerY + Math.sin(p.angle) * (p.radius * 0.6);  // squished = 3D feel

    // Cycle the hue over time
    var hue = (p.hue + time * 30) % 360;

    ctx.fillStyle = 'hsl(' + hue + ', 80%, 65%)';
    ctx.shadowColor = 'hsl(' + hue + ', 80%, 65%)';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(x, y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.shadowBlur = 0;

  __raf = requestAnimationFrame(loop);
}
__raf = requestAnimationFrame(loop);
```

## Animating Colors: Hue Cycling

HSL color mode makes animating colors trivial. The **hue** component goes from 0 to 360 (red -> yellow -> green -> cyan -> blue -> magenta -> red). Just increase the hue over time and you get a smooth rainbow cycle.

HSL = Hue (0-360), Saturation (0-100%), Lightness (0-100%)

| hue | color |
| --- | --- |
| 0 | red |
| 60 | yellow |
| 120 | green |
| 180 | cyan |
| 240 | blue |
| 300 | magenta |

Cycling: `hue = (hue + speed * dt) % 360`

Per-object rainbow: `hue = (baseHue + index * spacing) % 360`. This offsets each object's color for a rainbow spread.

```js canvas title="Hue Cycling: Rainbow Animation" size=500x300
// Bars of color cycling through the rainbow

var numBars = 30;
var barWidth = 500 / numBars;
var time = 0;
var lastTime = performance.now();

function loop(now) {
  var dt = Math.min(0.1, (now - lastTime) / 1000);
  lastTime = now;
  time += dt;

  ctx.clearRect(0, 0, 500, 300);

  for (var i = 0; i < numBars; i++) {
    // Each bar gets a different hue, offset by position
    // The time component makes them all cycle together
    var hue = (time * 60 + i * (360 / numBars)) % 360;

    // Animate height with sine for a wave effect
    var barHeight = 100 + Math.sin(time * 2 + i * 0.3) * 80;

    ctx.fillStyle = 'hsl(' + hue + ', 75%, 55%)';
    ctx.fillRect(
      i * barWidth,
      300 - barHeight,  // draw from bottom up
      barWidth - 1,     // -1 for a tiny gap between bars
      barHeight
    );
  }

  // Label
  ctx.fillStyle = 'lightgray';
  ctx.font = '13px monospace';
  ctx.fillText('hue cycling + sine wave heights', 130, 30);

  __raf = requestAnimationFrame(loop);
}
__raf = requestAnimationFrame(loop);
```

## FPS Counter: Measuring Performance

How do you know if your animation is running smoothly? Build an FPS counter. Count how many frames happen each second. If the number drops below 60, your drawing code is too slow and you need to optimize.

FPS counter strategy:

1. Count frames in a running window
2. Every 0.5 seconds, calculate: `frames / elapsed = fps`
3. Display the number

Alternative (simpler): `fps = 1 / deltaTime`. But this fluctuates wildly frame-to-frame. Averaging over 0.5-1 second looks much better.

```js canvas title="FPS Counter with Animated Scene" size=500x350
// An FPS counter overlaid on an animated scene

var fps = 60;
var frameCount = 0;
var fpsTimer = 0;
var lastTime = performance.now();
var time = 0;

// Create some objects to animate
var dots = [];
for (var i = 0; i < 80; i++) {
  dots.push({
    angle: Math.random() * Math.PI * 2,
    dist: 30 + Math.random() * 130,
    speed: 0.3 + Math.random() * 2,
    size: 2 + Math.random() * 4,
    hue: Math.random() * 360
  });
}

function loop(now) {
  var dt = Math.min(0.1, (now - lastTime) / 1000);
  lastTime = now;
  time += dt;

  // --- FPS calculation ---
  frameCount++;
  fpsTimer += dt;
  if (fpsTimer >= 0.5) {              // update display every 0.5s
    fps = Math.round(frameCount / fpsTimer);
    frameCount = 0;
    fpsTimer = 0;
  }

  // --- Draw scene ---
  ctx.clearRect(0, 0, 500, 350);

  var cx = 250, cy = 195;
  for (var i = 0; i < dots.length; i++) {
    var d = dots[i];
    d.angle += d.speed * dt;
    var x = cx + Math.cos(d.angle) * d.dist;
    var y = cy + Math.sin(d.angle) * d.dist;

    ctx.fillStyle = 'hsl(' + ((d.hue + time * 20) % 360) + ', 70%, 60%)';
    ctx.globalAlpha = 0.8;
    ctx.beginPath();
    ctx.arc(x, y, d.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // --- Draw FPS counter ---
  var fpsColor = fps >= 55 ? 'limegreen' : fps >= 30 ? 'goldenrod' : 'deeppink';
  ctx.fillStyle = 'rgba(10, 10, 15, 0.7)';
  ctx.fillRect(8, 8, 90, 28);
  ctx.fillStyle = fpsColor;
  ctx.font = 'bold 14px monospace';
  ctx.fillText(fps + ' FPS', 18, 28);

  __raf = requestAnimationFrame(loop);
}
__raf = requestAnimationFrame(loop);
```

Green means smooth (55+ fps), yellow means acceptable (30-54), red means trouble (below 30). If your FPS drops, try reducing the number of objects, simplifying draw calls, or using techniques like offscreen canvases.

## Easing Functions: Natural-Feeling Motion

Linear motion, moving the same amount every frame, looks robotic. Real objects ease in (start slow), ease out (slow down at the end), or both. Easing functions take a progress value `t` (from 0 to 1) and return a curved version of it.

**Common easing functions:**

- `linear(t) = t`: flat line, constant speed
- `easeInQuad(t) = t * t`: starts slow, ends fast
- `easeOutQuad(t) = t * (2 - t)`: starts fast, ends slow
- `easeInOutCubic` = smooth S-curve: slow, then fast, then slow
- `bounce(t)` = ball-drop effect
- `elastic(t)` = springy overshoot

```figure
easing-curves
All take t from 0 to 1 and return a modified 0 to 1 value.
```

Usage:

```js
var t = elapsed / duration;        // 0 → 1 over time
var eased = easeInOutCubic(t);     // apply curve
var x = startX + (endX - startX) * eased;  // interpolate
```

```js canvas title="Easing Functions: Visual Comparison" size=500x400
// Six easing functions compared side by side

function linear(t) { return t; }
function easeInQuad(t) { return t * t; }
function easeOutQuad(t) { return t * (2 - t); }
function easeInOutCubic(t) {
  return t < 0.5 ? 4*t*t*t : 1 - Math.pow(-2*t+2, 3) / 2;
}
function bounce(t) {
  var n1 = 7.5625, d1 = 2.75;
  if (t < 1/d1) return n1*t*t;
  if (t < 2/d1) return n1*(t-=1.5/d1)*t+0.75;
  if (t < 2.5/d1) return n1*(t-=2.25/d1)*t+0.9375;
  return n1*(t-=2.625/d1)*t+0.984375;
}
function elastic(t) {
  var c4 = (2 * Math.PI) / 3;
  if (t === 0 || t === 1) return t;
  return Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
}

var easings = [
  { fn: linear,         name: 'linear',        color: 'gray' },
  { fn: easeInQuad,     name: 'easeInQuad',     color: 'deeppink' },
  { fn: easeOutQuad,    name: 'easeOutQuad',    color: 'cyan' },
  { fn: easeInOutCubic, name: 'easeInOutCubic', color: 'limegreen' },
  { fn: bounce,         name: 'bounce',         color: 'goldenrod' },
  { fn: elastic,        name: 'elastic',        color: 'mediumpurple' }
];

var duration = 2000;
var startTime = performance.now();
// endX leaves headroom for elastic's ~1.27x overshoot + ball radius
var startX = 55, endX = 385;
var rowH = 55;

function loop(now) {
  // Ping-pong: go right then left
  var elapsed = (now - startTime) % (duration * 2);
  var t = elapsed < duration
    ? elapsed / duration
    : 2 - elapsed / duration;

  ctx.clearRect(0, 0, 500, 400);

  for (var i = 0; i < easings.length; i++) {
    var e = easings[i];
    var y = 40 + i * rowH;
    var eased = e.fn(t);
    var x = startX + (endX - startX) * eased;

    // Track line
    ctx.strokeStyle = '#1a1a2a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(startX, y);
    ctx.lineTo(endX, y);
    ctx.stroke();

    // Ball
    ctx.fillStyle = e.color;
    ctx.beginPath();
    ctx.arc(x, y, 12, 0, Math.PI * 2);
    ctx.fill();

    // Label
    ctx.fillStyle = e.color;
    ctx.font = '11px monospace';
    ctx.fillText(e.name, startX, y - 18);
  }

  // Progress indicator
  ctx.fillStyle = 'dimgray';
  ctx.font = '11px monospace';
  ctx.fillText('t = ' + t.toFixed(2), 440, 390);

  __raf = requestAnimationFrame(loop);
}
__raf = requestAnimationFrame(loop);
```

Watch how each ball moves differently despite covering the same distance. The bounce easing looks like a ball dropped on the floor. The elastic one overshoots then settles. Choose the easing that matches the feeling you want.

## Springs and Elastic Motion

A spring simulation gives you organic, bouncy motion that is hard to achieve with easing curves alone. The idea comes from Hooke's law: the further a spring is stretched from its rest position, the harder it pulls back. Add some damping so it eventually settles.

**Spring physics:**

- `Spring force = -stiffness * displacement`
- `Damping force = -damping * velocity`

Each frame:

```js
var displacement = position - target;
var springForce  = -stiffness * displacement;
var dampingForce = -damping * velocity;
velocity += (springForce + dampingForce) * dt;
position += velocity * dt;
```

- `stiffness` controls how "snappy" it is (higher = faster)
- `damping` controls how quickly it settles (higher = less bounce)

| Combination | Result |
| --- | --- |
| Low stiffness + low damping | slow, bouncy jelly |
| High stiffness + low damping | fast, ringy vibration |
| High stiffness + high damping | fast snap, minimal bounce |

```js canvas title="Spring Physics: Click to Set Target" size=500x350
// Click anywhere: the ball springs to that position

var ball = { x: 250, y: 175, vx: 0, vy: 0 };
var target = { x: 250, y: 175 };
var stiffness = 180;   // how hard the spring pulls
var damping = 8;        // how quickly oscillation dies
var lastTime = performance.now();

addListener(canvas, 'click', function(e) {
  var rect = canvas.getBoundingClientRect();
  var scaleX = 500 / rect.width;
  var scaleY = 350 / rect.height;
  target.x = (e.clientX - rect.left) * scaleX;
  target.y = (e.clientY - rect.top) * scaleY;
});

function loop(now) {
  var dt = Math.min(0.1, (now - lastTime) / 1000);
  lastTime = now;
  // Cap dt to avoid explosion on tab-switch
  if (dt > 0.1) dt = 0.016;

  // --- Spring physics ---
  var dx = ball.x - target.x;
  var dy = ball.y - target.y;

  // Spring force pulls toward target
  var fx = -stiffness * dx;
  var fy = -stiffness * dy;

  // Damping force resists velocity
  fx -= damping * ball.vx;
  fy -= damping * ball.vy;

  // Apply forces
  ball.vx += fx * dt;
  ball.vy += fy * dt;
  ball.x += ball.vx * dt;
  ball.y += ball.vy * dt;

  // --- Draw ---
  ctx.clearRect(0, 0, 500, 350);

  // Target crosshair
  ctx.strokeStyle = '#1a1a2a';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(target.x - 20, target.y);
  ctx.lineTo(target.x + 20, target.y);
  ctx.moveTo(target.x, target.y - 20);
  ctx.lineTo(target.x, target.y + 20);
  ctx.stroke();

  // Spring line
  ctx.strokeStyle = 'limegreen';
  ctx.lineWidth = 2;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(ball.x, ball.y);
  ctx.lineTo(target.x, target.y);
  ctx.stroke();
  ctx.setLineDash([]);

  // Ball
  ctx.fillStyle = 'limegreen';
  ctx.shadowColor = 'limegreen';
  ctx.shadowBlur = 15;
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  // Label
  ctx.fillStyle = 'gray';
  ctx.font = '12px monospace';
  ctx.fillText('click to set target: ball springs to it', 115, 20);

  __raf = requestAnimationFrame(loop);
}
__raf = requestAnimationFrame(loop);
```

Click in different spots rapidly and watch the ball oscillate. Springs are perfect for UI interactions (drag-and-snap, pull-to-refresh, dialog animations) because they respond naturally to interruption; you can change the target mid-animation and the spring adapts smoothly.

## Practical: Loading Spinner

Let's build something real. A loading spinner combines rotation (steadily increasing angle), arc drawing, and a little math to make the arc length pulse in and out. This is the kind of animation you see in every web app.

```js canvas title="Animated Loading Spinner" size=200x200
var time = 0;
var lastTime = performance.now();

function loop(now) {
  var dt = Math.min(0.1, (now - lastTime) / 1000);
  lastTime = now;
  time += dt;

  ctx.clearRect(0, 0, 200, 200);

  var cx = 100, cy = 100;
  var radius = 40;

  // Rotation angle increases steadily
  var rotation = time * 4;

  // Arc length pulses using sine (between 0.5 and 2.5 radians)
  var arcLength = 1.5 + Math.sin(time * 2.5) * 1.0;

  // Draw the spinner arc
  ctx.strokeStyle = 'cyan';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(cx, cy, radius, rotation, rotation + arcLength);
  ctx.stroke();

  // Draw a second, fainter arc offset by pi
  ctx.strokeStyle = 'rgba(0, 229, 255, 0.2)';
  ctx.beginPath();
  ctx.arc(cx, cy, radius, rotation + Math.PI, rotation + Math.PI + arcLength);
  ctx.stroke();

  // Center dot
  ctx.fillStyle = 'cyan';
  ctx.globalAlpha = 0.3 + Math.sin(time * 3) * 0.2;
  ctx.beginPath();
  ctx.arc(cx, cy, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  __raf = requestAnimationFrame(loop);
}
__raf = requestAnimationFrame(loop);
```

## Practical: Wave / Ocean Effect

Layer multiple sine waves at different frequencies and amplitudes, and you get a convincing water surface. This technique works for any natural-looking wavy motion: flags, grass, audio visualizers, and more.

```js canvas title="Layered Sine Waves: Ocean Effect" size=500x300
var time = 0;
var lastTime = performance.now();

function loop(now) {
  var dt = Math.min(0.1, (now - lastTime) / 1000);
  lastTime = now;
  time += dt;

  ctx.clearRect(0, 0, 500, 300);

  // Draw 3 wave layers, back to front
  var layers = [
    { amp: 25, freq: 0.015, speed: 0.8, y: 160, color: 'rgba(20, 60, 120, 0.4)' },
    { amp: 18, freq: 0.025, speed: 1.2, y: 175, color: 'rgba(40, 100, 180, 0.5)' },
    { amp: 12, freq: 0.035, speed: 1.8, y: 190, color: 'rgba(0, 229, 255, 0.6)' }
  ];

  for (var l = 0; l < layers.length; l++) {
    var layer = layers[l];

    ctx.fillStyle = layer.color;
    ctx.beginPath();
    ctx.moveTo(0, 300);  // bottom-left

    // Draw wave top edge
    for (var px = 0; px <= 500; px += 3) {
      var wave1 = Math.sin(px * layer.freq + time * layer.speed) * layer.amp;
      var wave2 = Math.sin(px * layer.freq * 1.7 + time * layer.speed * 0.6) * layer.amp * 0.5;
      var y = layer.y + wave1 + wave2;
      ctx.lineTo(px, y);
    }

    ctx.lineTo(500, 300);  // bottom-right
    ctx.closePath();
    ctx.fill();
  }

  // Draw a simple boat riding the front wave
  var boatX = 250;
  var boatWave1 = Math.sin(boatX * 0.035 + time * 1.8) * 12;
  var boatWave2 = Math.sin(boatX * 0.035 * 1.7 + time * 1.8 * 0.6) * 6;
  // hull bottom is 8px below translate origin; -6 lets it sink 2px into the wave
  var boatY = 190 + boatWave1 + boatWave2 - 6;
  var boatTilt = Math.cos(boatX * 0.035 + time * 1.8) * 0.15;

  ctx.save();
  ctx.translate(boatX, boatY);
  ctx.rotate(boatTilt);

  // Hull
  ctx.fillStyle = 'darkgoldenrod';
  ctx.beginPath();
  ctx.moveTo(-18, 0);
  ctx.lineTo(-14, 8);
  ctx.lineTo(14, 8);
  ctx.lineTo(18, 0);
  ctx.closePath();
  ctx.fill();

  // Mast
  ctx.strokeStyle = 'lightgray';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, -22);
  ctx.stroke();

  // Sail
  ctx.fillStyle = 'lightgray';
  ctx.globalAlpha = 0.8;
  ctx.beginPath();
  ctx.moveTo(0, -20);
  ctx.lineTo(12, -8);
  ctx.lineTo(0, -4);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;

  ctx.restore();

  // Sky gradient at top
  ctx.fillStyle = 'gray';
  ctx.font = '12px monospace';
  ctx.fillText('3 sine layers + different speeds = ocean', 115, 30);

  __raf = requestAnimationFrame(loop);
}
__raf = requestAnimationFrame(loop);
```

## Practical: Analog Clock

A clock combines several animation concepts: trigonometry for hand positions, real time data from `Date`, and the game loop for smooth second-hand ticking. This demo reads the actual current time and displays it.

```js canvas title="Real-Time Analog Clock" size=300x300
var cx = 150, cy = 150, radius = 120;

function drawHand(angle, length, width, color) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 10);         // small overshoot behind center
  ctx.lineTo(0, -length);
  ctx.stroke();
  ctx.restore();
}

function loop() {
  ctx.clearRect(0, 0, 300, 300);

  var now = new Date();
  var hours = now.getHours() % 12;
  var minutes = now.getMinutes();
  var seconds = now.getSeconds();
  var millis = now.getMilliseconds();

  // Smooth second hand (includes milliseconds)
  var smoothSec = seconds + millis / 1000;

  // --- Draw clock face ---
  // Outer ring
  ctx.strokeStyle = '#1a1a2a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.stroke();

  // Hour markers
  for (var i = 0; i < 12; i++) {
    var angle = (i / 12) * Math.PI * 2 - Math.PI / 2;
    var inner = i % 3 === 0 ? radius - 18 : radius - 12;
    var outer = radius - 4;
    ctx.strokeStyle = i % 3 === 0 ? 'lightgray' : 'dimgray';
    ctx.lineWidth = i % 3 === 0 ? 3 : 1;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * inner, cy + Math.sin(angle) * inner);
    ctx.lineTo(cx + Math.cos(angle) * outer, cy + Math.sin(angle) * outer);
    ctx.stroke();
  }

  // Minute ticks: share the same outer edge as the hour markers (radius - 4)
  // so the whole tick ring lines up.
  for (var m = 0; m < 60; m++) {
    if (m % 5 === 0) continue;  // skip where hour markers are
    var mAngle = (m / 60) * Math.PI * 2 - Math.PI / 2;
    ctx.strokeStyle = 'gray';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(mAngle) * (radius - 8), cy + Math.sin(mAngle) * (radius - 8));
    ctx.lineTo(cx + Math.cos(mAngle) * (radius - 4), cy + Math.sin(mAngle) * (radius - 4));
    ctx.stroke();
  }

  // --- Draw hands ---
  // Hands are pre-drawn pointing up (0,10 to 0,-length), so angle = 0 already
  // means 12 o'clock. No -PI/2 offset here (unlike the marker math above,
  // which uses cos/sin where 0 rad = right and needs the shift).
  // Hour hand
  var hourAngle = ((hours + minutes / 60) / 12) * Math.PI * 2;
  drawHand(hourAngle, 60, 5, 'lightgray');

  // Minute hand
  var minAngle = ((minutes + smoothSec / 60) / 60) * Math.PI * 2;
  drawHand(minAngle, 85, 3, 'gray');

  // Second hand (smooth sweep)
  var secAngle = (smoothSec / 60) * Math.PI * 2;
  drawHand(secAngle, 95, 1.5, 'deeppink');

  // Center cap
  ctx.fillStyle = 'deeppink';
  ctx.beginPath();
  ctx.arc(cx, cy, 5, 0, Math.PI * 2);
  ctx.fill();

  // Digital time below
  ctx.fillStyle = 'dimgray';
  ctx.font = '12px monospace';
  var timeStr = (hours === 0 ? 12 : hours) + ':' +
    (minutes < 10 ? '0' : '') + minutes + ':' +
    (seconds < 10 ? '0' : '') + seconds;
  ctx.textAlign = 'center';
  ctx.fillText(timeStr, cx, cy + 45);
  ctx.textAlign = 'start';

  __raf = requestAnimationFrame(loop);
}
loop();
```

## What You Learned

**Lesson 6 recap, everything you need for canvas animation:**

- Core loop: clear, then update, then draw, then `requestAnimationFrame`
- Delta time: `distance = speed * dt` (frame-rate independent)
- Physics: `velocity += acceleration * dt; position += velocity * dt`
- Gravity: acceleration pointing down + bounce on collision
- Friction: `velocity *= Math.pow(damping, dt)`
- Sine waves: `Math.sin(time * freq) * amplitude + offset`
- Lerp: `start + (end - start) * t` (smooth follow)
- Springs: `force = -stiffness * displacement - damping * velocity`
- Trails: semi-transparent `fillRect` instead of `clearRect`
- Color cycling: `hsl(hue, sat, light)` where hue increases over time
- Easing: curve functions that map t (0 to 1) to modified t (0 to 1)
- FPS counter: count frames per half-second interval
- `__raf`: always store `requestAnimationFrame` ID for cleanup

With these tools you can animate almost anything. The next lesson covers **interaction**: responding to mouse, touch, and keyboard input to make your animations interactive.

## Figures

```html figure=flipbook
<svg viewBox="0 0 360 86" role="img" aria-label="Four frames side by side. In each one the same ball sits a little further to the right than in the frame before">
  <text class="fig-text" x="45" y="14" text-anchor="middle">Frame 1</text>
  <rect class="fig-box" x="6" y="22" width="78" height="56" rx="4"/>
  <circle class="fig-arrowhead" cx="21" cy="50" r="6"/>
  <text class="fig-text" x="135" y="14" text-anchor="middle">Frame 2</text>
  <rect class="fig-box" x="96" y="22" width="78" height="56" rx="4"/>
  <circle class="fig-arrowhead" cx="127" cy="50" r="6"/>
  <text class="fig-text" x="225" y="14" text-anchor="middle">Frame 3</text>
  <rect class="fig-box" x="186" y="22" width="78" height="56" rx="4"/>
  <circle class="fig-arrowhead" cx="233" cy="50" r="6"/>
  <text class="fig-text" x="315" y="14" text-anchor="middle">Frame 4</text>
  <rect class="fig-box" x="276" y="22" width="78" height="56" rx="4"/>
  <circle class="fig-arrowhead" cx="339" cy="50" r="6"/>
</svg>
```

```html figure=game-loop
<svg viewBox="0 0 360 362" role="img" aria-label="The game loop as six boxes joined by arrows: the browser calls loop(timestamp), then calculate dt, clear the canvas, update state, draw everything and request the next frame. A line runs from the last box back to the first: it repeats forever">
  <defs>
    <marker id="game-loop-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <rect class="fig-box fig-focus" x="4" y="8" width="140" height="40" rx="4"/>
  <text class="fig-text" x="74" y="25" text-anchor="middle">Browser calls your</text>
  <text class="fig-text" x="74" y="39" text-anchor="middle">loop(timestamp)</text>
  <path class="fig-line" d="M74 48 V62" marker-end="url(#game-loop-arrow)"/>
  <rect class="fig-box" x="4" y="64" width="140" height="40" rx="4"/>
  <text class="fig-text" x="74" y="81" text-anchor="middle">1. Calculate dt</text>
  <text class="fig-text" x="74" y="95" text-anchor="middle">(delta time)</text>
  <text class="fig-note" x="152" y="81" text-anchor="start">dt = (now - last) / 1000</text>
  <text class="fig-note" x="152" y="95" text-anchor="start">last = now</text>
  <path class="fig-line" d="M74 104 V118" marker-end="url(#game-loop-arrow)"/>
  <rect class="fig-box" x="4" y="120" width="140" height="30" rx="4"/>
  <text class="fig-text" x="74" y="139" text-anchor="middle">2. Clear canvas</text>
  <text class="fig-note" x="152" y="139" text-anchor="start">ctx.clearRect(0, 0, w, h)</text>
  <path class="fig-line" d="M74 150 V164" marker-end="url(#game-loop-arrow)"/>
  <rect class="fig-box" x="4" y="166" width="140" height="54" rx="4"/>
  <text class="fig-text" x="74" y="183" text-anchor="middle">3. Update state</text>
  <text class="fig-text" x="74" y="197" text-anchor="middle">(physics, AI,</text>
  <text class="fig-text" x="74" y="211" text-anchor="middle">input, logic)</text>
  <text class="fig-note" x="152" y="183" text-anchor="start">position += velocity * dt</text>
  <text class="fig-note" x="152" y="197" text-anchor="start">check collisions</text>
  <text class="fig-note" x="152" y="211" text-anchor="start">handle user input</text>
  <path class="fig-line" d="M74 220 V234" marker-end="url(#game-loop-arrow)"/>
  <rect class="fig-box" x="4" y="236" width="140" height="30" rx="4"/>
  <text class="fig-text" x="74" y="255" text-anchor="middle">4. Draw everything</text>
  <text class="fig-note" x="152" y="255" text-anchor="start">ctx.fillRect, arc, etc.</text>
  <path class="fig-line" d="M74 266 V280" marker-end="url(#game-loop-arrow)"/>
  <rect class="fig-box" x="4" y="282" width="140" height="40" rx="4"/>
  <text class="fig-text" x="74" y="299" text-anchor="middle">5. Request next</text>
  <text class="fig-text" x="74" y="313" text-anchor="middle">frame</text>
  <text class="fig-note" x="152" y="299" text-anchor="start">__raf =</text>
  <text class="fig-note" x="165.2" y="313" text-anchor="start">requestAnimationFrame(loop)</text>
  <path class="fig-line" d="M74 322 V340 H352 V28 H146" marker-end="url(#game-loop-arrow)"/>
  <text class="fig-note" x="213" y="355" text-anchor="middle">repeats forever</text>
</svg>
```

```html figure=sine-wave
<svg viewBox="0 0 360 160" role="img" aria-label="A sine curve drawn against a time axis. It swings smoothly up to +1 and down to -1, over and over, crossing 0 in between">
  <defs>
    <marker id="sine-wave-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <path class="fig-line" d="M40 30 H316" stroke-dasharray="4 3"/>
  <path class="fig-line" d="M40 130 H316" stroke-dasharray="4 3"/>
  <path class="fig-line" d="M40 14 V146"/>
  <path class="fig-line" d="M40 80 H316" marker-end="url(#sine-wave-arrow)"/>
  <path class="fig-line fig-focus" stroke-width="2" d="M40 80 L42.5 71.3 L45 62.9 L47.5 55 L50 47.9 L52.5 41.7 L55 36.7 L57.5 33 L60 30.8 L62.5 30 L65 30.8 L67.5 33 L70 36.7 L72.5 41.7 L75 47.9 L77.5 55 L80 62.9 L82.5 71.3 L85 80 L87.5 88.7 L90 97.1 L92.5 105 L95 112.1 L97.5 118.3 L100 123.3 L102.5 127 L105 129.2 L107.5 130 L110 129.2 L112.5 127 L115 123.3 L117.5 118.3 L120 112.1 L122.5 105 L125 97.1 L127.5 88.7 L130 80 L132.5 71.3 L135 62.9 L137.5 55 L140 47.9 L142.5 41.7 L145 36.7 L147.5 33 L150 30.8 L152.5 30 L155 30.8 L157.5 33 L160 36.7 L162.5 41.7 L165 47.9 L167.5 55 L170 62.9 L172.5 71.3 L175 80 L177.5 88.7 L180 97.1 L182.5 105 L185 112.1 L187.5 118.3 L190 123.3 L192.5 127 L195 129.2 L197.5 130 L200 129.2 L202.5 127 L205 123.3 L207.5 118.3 L210 112.1 L212.5 105 L215 97.1 L217.5 88.7 L220 80 L222.5 71.3 L225 62.9 L227.5 55 L230 47.9 L232.5 41.7 L235 36.7 L237.5 33 L240 30.8 L242.5 30 L245 30.8 L247.5 33 L250 36.7 L252.5 41.7 L255 47.9 L257.5 55 L260 62.9 L262.5 71.3 L265 80 L267.5 88.7 L270 97.1 L272.5 105 L275 112.1 L277.5 118.3 L280 123.3 L282.5 127 L285 129.2 L287.5 130 L290 129.2 L292.5 127 L295 123.3 L297.5 118.3 L300 112.1 L302.5 105 L305 97.1 L307.5 88.7 L310 80"/>
  <text class="fig-text" x="32" y="34" text-anchor="end">+1</text>
  <text class="fig-text" x="32" y="84" text-anchor="end">0</text>
  <text class="fig-text" x="32" y="134" text-anchor="end">-1</text>
  <text class="fig-note" x="324" y="84" text-anchor="start">time</text>
</svg>
```

```html figure=easing-curves
<svg viewBox="0 0 360 458" role="img" aria-label="Six small graphs, one per easing function, each plotting the returned value against t from 0 to 1: linear is a straight line, easeInQuad curves up slowly then steeply, easeOutQuad rises steeply then levels off, easeInOutCubic is an S-curve, bounce reaches 1 in a series of shrinking arcs, and elastic shoots past 1 then settles on it">
  <text class="fig-text" x="90" y="14" text-anchor="middle">linear(t)</text>
  <path class="fig-line" d="M40 48 H150 V102" stroke-dasharray="3 3" opacity="0.6"/>
  <path class="fig-line" d="M40 24 V102 H158"/>
  <path class="fig-line fig-focus" stroke-width="2" stroke-linejoin="round" d="M40 102 L41 101.5 L42 101 L43 100.5 L44 100 L45 99.5 L46 99.1 L47 98.6 L48 98.1 L49 97.6 L50 97.1 L51 96.6 L52 96.1 L53 95.6 L54 95.1 L55 94.6 L56 94.1 L57 93.7 L58 93.2 L59 92.7 L60 92.2 L61 91.7 L62 91.2 L63 90.7 L64 90.2 L65 89.7 L66 89.2 L67 88.7 L68 88.3 L69 87.8 L70 87.3 L71 86.8 L72 86.3 L73 85.8 L74 85.3 L75 84.8 L76 84.3 L77 83.8 L78 83.3 L79 82.9 L80 82.4 L81 81.9 L82 81.4 L83 80.9 L84 80.4 L85 79.9 L86 79.4 L87 78.9 L88 78.4 L89 77.9 L90 77.5 L91 77 L92 76.5 L93 76 L94 75.5 L95 75 L96 74.5 L97 74 L98 73.5 L99 73 L100 72.5 L101 72.1 L102 71.6 L103 71.1 L104 70.6 L105 70.1 L106 69.6 L107 69.1 L108 68.6 L109 68.1 L110 67.6 L111 67.1 L112 66.7 L113 66.2 L114 65.7 L115 65.2 L116 64.7 L117 64.2 L118 63.7 L119 63.2 L120 62.7 L121 62.2 L122 61.7 L123 61.3 L124 60.8 L125 60.3 L126 59.8 L127 59.3 L128 58.8 L129 58.3 L130 57.8 L131 57.3 L132 56.8 L133 56.3 L134 55.9 L135 55.4 L136 54.9 L137 54.4 L138 53.9 L139 53.4 L140 52.9 L141 52.4 L142 51.9 L143 51.4 L144 50.9 L145 50.5 L146 50 L147 49.5 L148 49 L149 48.5 L150 48"/>
  <text class="fig-note" x="33" y="52" text-anchor="end">1</text>
  <text class="fig-note" x="33" y="106" text-anchor="end">0</text>
  <text class="fig-note" x="150" y="116" text-anchor="middle">1</text>
  <text class="fig-note" x="95" y="116" text-anchor="middle">t</text>
  <text class="fig-note" x="90" y="137" text-anchor="middle">flat line, constant speed</text>
  <text class="fig-text" x="270" y="14" text-anchor="middle">easeInQuad(t)</text>
  <path class="fig-line" d="M220 48 H330 V102" stroke-dasharray="3 3" opacity="0.6"/>
  <path class="fig-line" d="M220 24 V102 H338"/>
  <path class="fig-line fig-focus" stroke-width="2" stroke-linejoin="round" d="M220 102 L221 102 L222 102 L223 102 L224 101.9 L225 101.9 L226 101.8 L227 101.8 L228 101.7 L229 101.6 L230 101.6 L231 101.5 L232 101.4 L233 101.2 L234 101.1 L235 101 L236 100.9 L237 100.7 L238 100.6 L239 100.4 L240 100.2 L241 100 L242 99.8 L243 99.6 L244 99.4 L245 99.2 L246 99 L247 98.7 L248 98.5 L249 98.2 L250 98 L251 97.7 L252 97.4 L253 97.1 L254 96.8 L255 96.5 L256 96.2 L257 95.9 L258 95.6 L259 95.2 L260 94.9 L261 94.5 L262 94.1 L263 93.7 L264 93.4 L265 93 L266 92.6 L267 92.1 L268 91.7 L269 91.3 L270 90.8 L271 90.4 L272 89.9 L273 89.5 L274 89 L275 88.5 L276 88 L277 87.5 L278 87 L279 86.5 L280 85.9 L281 85.4 L282 84.8 L283 84.3 L284 83.7 L285 83.1 L286 82.6 L287 82 L288 81.4 L289 80.8 L290 80.1 L291 79.5 L292 78.9 L293 78.2 L294 77.6 L295 76.9 L296 76.2 L297 75.5 L298 74.8 L299 74.1 L300 73.4 L301 72.7 L302 72 L303 71.3 L304 70.5 L305 69.8 L306 69 L307 68.2 L308 67.4 L309 66.7 L310 65.9 L311 65 L312 64.2 L313 63.4 L314 62.6 L315 61.7 L316 60.9 L317 60 L318 59.1 L319 58.3 L320 57.4 L321 56.5 L322 55.6 L323 54.7 L324 53.7 L325 52.8 L326 51.9 L327 50.9 L328 49.9 L329 49 L330 48"/>
  <text class="fig-note" x="213" y="52" text-anchor="end">1</text>
  <text class="fig-note" x="213" y="106" text-anchor="end">0</text>
  <text class="fig-note" x="330" y="116" text-anchor="middle">1</text>
  <text class="fig-note" x="275" y="116" text-anchor="middle">t</text>
  <text class="fig-note" x="270" y="137" text-anchor="middle">starts slow, ends fast</text>
  <text class="fig-text" x="90" y="166" text-anchor="middle">easeOutQuad(t)</text>
  <path class="fig-line" d="M40 200 H150 V254" stroke-dasharray="3 3" opacity="0.6"/>
  <path class="fig-line" d="M40 176 V254 H158"/>
  <path class="fig-line fig-focus" stroke-width="2" stroke-linejoin="round" d="M40 254 L41 253 L42 252.1 L43 251.1 L44 250.1 L45 249.2 L46 248.3 L47 247.3 L48 246.4 L49 245.5 L50 244.6 L51 243.7 L52 242.9 L53 242 L54 241.1 L55 240.3 L56 239.4 L57 238.6 L58 237.8 L59 237 L60 236.1 L61 235.3 L62 234.6 L63 233.8 L64 233 L65 232.2 L66 231.5 L67 230.7 L68 230 L69 229.3 L70 228.6 L71 227.9 L72 227.2 L73 226.5 L74 225.8 L75 225.1 L76 224.4 L77 223.8 L78 223.1 L79 222.5 L80 221.9 L81 221.2 L82 220.6 L83 220 L84 219.4 L85 218.9 L86 218.3 L87 217.7 L88 217.2 L89 216.6 L90 216.1 L91 215.5 L92 215 L93 214.5 L94 214 L95 213.5 L96 213 L97 212.5 L98 212.1 L99 211.6 L100 211.2 L101 210.7 L102 210.3 L103 209.9 L104 209.4 L105 209 L106 208.6 L107 208.3 L108 207.9 L109 207.5 L110 207.1 L111 206.8 L112 206.4 L113 206.1 L114 205.8 L115 205.5 L116 205.2 L117 204.9 L118 204.6 L119 204.3 L120 204 L121 203.8 L122 203.5 L123 203.3 L124 203 L125 202.8 L126 202.6 L127 202.4 L128 202.2 L129 202 L130 201.8 L131 201.6 L132 201.4 L133 201.3 L134 201.1 L135 201 L136 200.9 L137 200.8 L138 200.6 L139 200.5 L140 200.4 L141 200.4 L142 200.3 L143 200.2 L144 200.2 L145 200.1 L146 200.1 L147 200 L148 200 L149 200 L150 200"/>
  <text class="fig-note" x="33" y="204" text-anchor="end">1</text>
  <text class="fig-note" x="33" y="258" text-anchor="end">0</text>
  <text class="fig-note" x="150" y="268" text-anchor="middle">1</text>
  <text class="fig-note" x="95" y="268" text-anchor="middle">t</text>
  <text class="fig-note" x="90" y="289" text-anchor="middle">starts fast, ends slow</text>
  <text class="fig-text" x="270" y="166" text-anchor="middle">easeInOutCubic</text>
  <path class="fig-line" d="M220 200 H330 V254" stroke-dasharray="3 3" opacity="0.6"/>
  <path class="fig-line" d="M220 176 V254 H338"/>
  <path class="fig-line fig-focus" stroke-width="2" stroke-linejoin="round" d="M220 254 L221 254 L222 254 L223 254 L224 254 L225 254 L226 254 L227 253.9 L228 253.9 L229 253.9 L230 253.8 L231 253.8 L232 253.7 L233 253.6 L234 253.6 L235 253.5 L236 253.3 L237 253.2 L238 253.1 L239 252.9 L240 252.7 L241 252.5 L242 252.3 L243 252 L244 251.8 L245 251.5 L246 251.1 L247 250.8 L248 250.4 L249 250 L250 249.6 L251 249.2 L252 248.7 L253 248.2 L254 247.6 L255 247 L256 246.4 L257 245.8 L258 245.1 L259 244.4 L260 243.6 L261 242.8 L262 242 L263 241.1 L264 240.2 L265 239.2 L266 238.2 L267 237.2 L268 236.1 L269 234.9 L270 233.7 L271 232.5 L272 231.2 L273 229.8 L274 228.4 L275 227 L276 225.6 L277 224.2 L278 222.8 L279 221.5 L280 220.3 L281 219.1 L282 217.9 L283 216.8 L284 215.8 L285 214.8 L286 213.8 L287 212.9 L288 212 L289 211.2 L290 210.4 L291 209.6 L292 208.9 L293 208.2 L294 207.6 L295 207 L296 206.4 L297 205.8 L298 205.3 L299 204.8 L300 204.4 L301 204 L302 203.6 L303 203.2 L304 202.9 L305 202.5 L306 202.2 L307 202 L308 201.7 L309 201.5 L310 201.3 L311 201.1 L312 200.9 L313 200.8 L314 200.7 L315 200.5 L316 200.4 L317 200.4 L318 200.3 L319 200.2 L320 200.2 L321 200.1 L322 200.1 L323 200.1 L324 200 L325 200 L326 200 L327 200 L328 200 L329 200 L330 200"/>
  <text class="fig-note" x="213" y="204" text-anchor="end">1</text>
  <text class="fig-note" x="213" y="258" text-anchor="end">0</text>
  <text class="fig-note" x="330" y="268" text-anchor="middle">1</text>
  <text class="fig-note" x="275" y="268" text-anchor="middle">t</text>
  <text class="fig-note" x="270" y="289" text-anchor="middle">smooth S-curve</text>
  <text class="fig-text" x="90" y="318" text-anchor="middle">bounce(t)</text>
  <path class="fig-line" d="M40 352 H150 V406" stroke-dasharray="3 3" opacity="0.6"/>
  <path class="fig-line" d="M40 328 V406 H158"/>
  <path class="fig-line fig-focus" stroke-width="2" stroke-linejoin="round" d="M40 406 L41 406 L42 405.9 L43 405.7 L44 405.5 L45 405.2 L46 404.8 L47 404.3 L48 403.8 L49 403.3 L50 402.6 L51 401.9 L52 401.1 L53 400.3 L54 399.4 L55 398.4 L56 397.4 L57 396.2 L58 395.1 L59 393.8 L60 392.5 L61 391.1 L62 389.7 L63 388.1 L64 386.6 L65 384.9 L66 383.2 L67 381.4 L68 379.5 L69 377.6 L70 375.6 L71 373.6 L72 371.4 L73 369.2 L74 367 L75 364.7 L76 362.3 L77 359.8 L78 357.3 L79 354.7 L80 352 L81 353.3 L82 354.6 L83 355.7 L84 356.9 L85 357.9 L86 358.9 L87 359.8 L88 360.6 L89 361.4 L90 362.1 L91 362.8 L92 363.3 L93 363.8 L94 364.3 L95 364.7 L96 365 L97 365.2 L98 365.4 L99 365.5 L100 365.5 L101 365.5 L102 365.4 L103 365.2 L104 365 L105 364.7 L106 364.3 L107 363.8 L108 363.3 L109 362.8 L110 362.1 L111 361.4 L112 360.6 L113 359.8 L114 358.9 L115 357.9 L116 356.9 L117 355.7 L118 354.6 L119 353.3 L120 352 L121 352.6 L122 353.2 L123 353.7 L124 354.2 L125 354.5 L126 354.8 L127 355.1 L128 355.2 L129 355.3 L130 355.4 L131 355.3 L132 355.2 L133 355.1 L134 354.8 L135 354.5 L136 354.2 L137 353.7 L138 353.2 L139 352.6 L140 352 L141 352.3 L142 352.5 L143 352.7 L144 352.8 L145 352.8 L146 352.8 L147 352.7 L148 352.5 L149 352.3 L150 352"/>
  <text class="fig-note" x="33" y="356" text-anchor="end">1</text>
  <text class="fig-note" x="33" y="410" text-anchor="end">0</text>
  <text class="fig-note" x="150" y="420" text-anchor="middle">1</text>
  <text class="fig-note" x="95" y="420" text-anchor="middle">t</text>
  <text class="fig-note" x="90" y="441" text-anchor="middle">ball-drop effect</text>
  <text class="fig-text" x="270" y="318" text-anchor="middle">elastic(t)</text>
  <path class="fig-line" d="M220 352 H330 V406" stroke-dasharray="3 3" opacity="0.6"/>
  <path class="fig-line" d="M220 328 V406 H338"/>
  <path class="fig-line fig-focus" stroke-width="2" stroke-linejoin="round" d="M220 406 L221 401.8 L222 396.2 L223 389.6 L224 382.4 L225 374.9 L226 367.4 L227 360.2 L228 353.6 L229 347.6 L230 342.6 L231 338.5 L232 335.4 L233 333.3 L234 332.1 L235 331.9 L236 332.4 L237 333.6 L238 335.3 L239 337.5 L240 340 L241 342.6 L242 345.2 L243 347.9 L244 350.3 L245 352.5 L246 354.5 L247 356.1 L248 357.4 L249 358.3 L250 358.9 L251 359.1 L252 359.1 L253 358.8 L254 358.2 L255 357.5 L256 356.7 L257 355.8 L258 354.9 L259 353.9 L260 353 L261 352.2 L262 351.5 L263 350.8 L264 350.3 L265 349.9 L266 349.7 L267 349.5 L268 349.5 L269 349.5 L270 349.7 L271 349.9 L272 350.2 L273 350.5 L274 350.8 L275 351.2 L276 351.5 L277 351.8 L278 352.1 L279 352.3 L280 352.5 L281 352.7 L282 352.8 L283 352.9 L284 352.9 L285 352.9 L286 352.8 L287 352.8 L288 352.7 L289 352.6 L290 352.5 L291 352.4 L292 352.2 L293 352.1 L294 352 L295 351.9 L296 351.9 L297 351.8 L298 351.7 L299 351.7 L300 351.7 L301 351.7 L302 351.7 L303 351.7 L304 351.7 L305 351.8 L306 351.8 L307 351.9 L308 351.9 L309 351.9 L310 352 L311 352 L312 352 L313 352.1 L314 352.1 L315 352.1 L316 352.1 L317 352.1 L318 352.1 L319 352.1 L320 352.1 L321 352.1 L322 352.1 L323 352.1 L324 352 L325 352 L326 352 L327 352 L328 352 L329 352 L330 352"/>
  <text class="fig-note" x="213" y="356" text-anchor="end">1</text>
  <text class="fig-note" x="213" y="410" text-anchor="end">0</text>
  <text class="fig-note" x="330" y="420" text-anchor="middle">1</text>
  <text class="fig-note" x="275" y="420" text-anchor="middle">t</text>
  <text class="fig-note" x="270" y="441" text-anchor="middle">springy overshoot</text>
</svg>
```
