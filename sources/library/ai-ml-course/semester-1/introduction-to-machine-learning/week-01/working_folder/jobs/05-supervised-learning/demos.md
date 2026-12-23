=== threshold
```js canvas title="Drag the threshold T" size=340x270 hide-code
// Eleven made-up tumours: size in mm, grouped by their true class.
var benign = [4, 7, 9, 12, 18, 23];
var malignant = [16, 21, 27, 31, 34];

var T = 10;             // the threshold, in mm
var dragging = false;
var lastTouch = 0;      // time of the last touch, see below

// The number line runs from 0 to 40 mm between these two x positions.
var LEFT = 20, RIGHT = 320;
var ROW_M = 105, ROW_B = 150, AXIS = 185, KNOB = 240;

// Colours for a dark canvas. Malignant tumours are blue triangles and
// benign ones orange squares, as classes are drawn across the course.
var TRI = '#7895d8', SQ = '#f2a65a', RED = '#ff4d6d';
var TEXT = '#e6e6e6', DIM = '#8a8a99';

function xOf(mm) { return LEFT + (RIGHT - LEFT) * mm / 40; }

// A canvas x position back to a size, kept inside 0 to 40, in steps of 0.5 mm.
function mmOf(x) {
  var mm = (x - LEFT) * 40 / (RIGHT - LEFT);
  mm = Math.max(0, Math.min(40, mm));
  return Math.round(mm * 2) / 2;
}

// The rule being tried: larger than T is called malignant.
function saysMalignant(mm) { return mm > T; }

function mark(mm, y, isMalignant) {
  var x = xOf(mm);
  ctx.beginPath();
  if (isMalignant) {            // malignant: a triangle
    ctx.moveTo(x, y - 6);
    ctx.lineTo(x + 6.5, y + 5.5);
    ctx.lineTo(x - 6.5, y + 5.5);
    ctx.closePath();
    ctx.fillStyle = TRI;
  } else {                      // benign: a square
    ctx.rect(x - 5.5, y - 5.5, 11, 11);
    ctx.fillStyle = SQ;
  }
  ctx.fill();
  // The rule disagrees with the true class: ring the tumour.
  if (saysMalignant(mm) !== isMalignant) {
    ctx.beginPath();
    ctx.arc(x, y, 11, 0, Math.PI * 2);
    ctx.strokeStyle = RED;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}

function draw() {
  var i, xT = xOf(T);
  ctx.clearRect(0, 0, w, h);

  // Count the mistakes of each kind.
  var flagged = 0, missed = 0;
  for (i = 0; i < benign.length; i++) if (saysMalignant(benign[i])) flagged++;
  for (i = 0; i < malignant.length; i++) if (!saysMalignant(malignant[i])) missed++;
  var wrong = flagged + missed;

  // The numbers at the top.
  ctx.textBaseline = 'alphabetic';
  ctx.font = 'bold 14px monospace';
  ctx.fillStyle = TEXT;
  ctx.textAlign = 'left';
  ctx.fillText('T = ' + T.toFixed(1) + ' mm', LEFT, 24);
  ctx.textAlign = 'right';
  ctx.fillStyle = wrong === 2 ? '#7ee787' : RED;
  ctx.fillText('wrong: ' + wrong + ' of 11', RIGHT, 24);
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText('benign flagged: ' + flagged + '   malignant missed: ' + missed, LEFT, 44);

  // The side the rule calls malignant is tinted.
  ctx.fillStyle = 'rgba(120, 149, 216, 0.10)';
  ctx.fillRect(xT, 74, w - xT, AXIS - 74);
  ctx.fillStyle = DIM;
  if (xT > 90) { ctx.textAlign = 'right'; ctx.fillText('says benign', xT - 6, 68); }
  if (xT < 228) { ctx.textAlign = 'left'; ctx.fillText('says malignant', xT + 6, 68); }

  // Row names.
  ctx.textAlign = 'left';
  ctx.fillStyle = TRI;
  ctx.fillText('malignant', LEFT, ROW_M + 4);
  ctx.textAlign = 'right';
  ctx.fillStyle = SQ;
  ctx.fillText('benign', RIGHT, ROW_B + 4);

  // The axis, a tick every 5 mm, a number every 10 mm.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(LEFT, AXIS); ctx.lineTo(RIGHT, AXIS);
  for (i = 0; i <= 40; i += 5) { ctx.moveTo(xOf(i), AXIS); ctx.lineTo(xOf(i), AXIS + 4); }
  ctx.stroke();
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  for (i = 0; i <= 40; i += 10) ctx.fillText(String(i), xOf(i), AXIS + 17);
  ctx.fillText('tumour size (mm)', (LEFT + RIGHT) / 2, AXIS + 32);

  // The tumours.
  for (i = 0; i < malignant.length; i++) mark(malignant[i], ROW_M, true);
  for (i = 0; i < benign.length; i++) mark(benign[i], ROW_B, false);

  // The threshold: a line that stops at the axis, so it does not cross the
  // numbers, and below them a round handle big enough for a finger.
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(xT, 74); ctx.lineTo(xT, AXIS);
  ctx.stroke();
  ctx.fillStyle = TEXT;
  ctx.beginPath();
  ctx.arc(xT, KNOB, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0a0a0f';
  ctx.font = 'bold 13px monospace';
  ctx.textBaseline = 'middle';
  ctx.fillText('T', xT, KNOB + 1);

  // One line of help at the bottom.
  ctx.textBaseline = 'alphabetic';
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText(wrong === 2 ? '2 wrong is the best this data allows'
                           : 'drag the line, or tap down here', w / 2, 264);
}

// Where the pointer is, in the canvas's own w by h units.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var src = e.touches ? e.touches[0] : e;
  return {
    x: (src.clientX - rect.left) * (w / rect.width),
    y: (src.clientY - rect.top) * (h / rect.height)
  };
}

function moveTo(pos) { T = mmOf(pos.x); draw(); }

// Mouse: press anywhere, then drag.
// A phone follows every tap with copied mouse events; ignore those.
addListener(canvas, 'mousedown', function (e) {
  if (Date.now() - lastTouch < 800) return;
  dragging = true;
  moveTo(getPos(e));
});
addListener(canvas, 'mousemove', function (e) { if (dragging) moveTo(getPos(e)); });
addListener(window, 'mouseup', function () { dragging = false; });

// Touch: a touch under the axis numbers puts T where it lands, and a
// touch on the plot near the line drags it. Anywhere else a finger
// scrolls the page as usual.
addListener(canvas, 'touchstart', function (e) {
  lastTouch = Date.now();
  var pos = getPos(e);
  var underAxis = pos.y > AXIS + 22;
  var nearLine = pos.y > 56 && Math.abs(pos.x - xOf(T)) <= 30;
  if (!underAxis && !nearLine) return;
  e.preventDefault();
  dragging = true;
  moveTo(pos);
});
addListener(canvas, 'touchmove', function (e) {
  if (!dragging) return;
  e.preventDefault();
  moveTo(getPos(e));
});
addListener(canvas, 'touchend', function () {
  lastTouch = Date.now();
  dragging = false;
});
addListener(canvas, 'touchcancel', function () { dragging = false; });

// Keyboard: focus the canvas, then left and right move T by 0.5 mm.
canvas.tabIndex = 0;
addListener(canvas, 'keydown', function (e) {
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
  e.preventDefault();
  T = Math.max(0, Math.min(40, T + (e.key === 'ArrowLeft' ? -0.5 : 0.5)));
  draw();
});

draw();
```
