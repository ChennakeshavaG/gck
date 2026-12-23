=== place
```js canvas title="Place a new picture" size=340x270 hide-code
// Tap the plot to place a new picture. The demo measures the straight-line
// distance from it to each centroid and puts it in the cluster whose
// centroid is nearer, as nearestCluster does. On a tie, nearestCluster keeps
// the first centroid it met, the cat one.

// The six clustered pictures: weight in kg, snout length in cm.
var cats = [[3, 2], [5, 3], [4, 4]];
var dogs = [[18, 9], [22, 8], [20, 10]];

// A centroid is the average of its cluster's rows, feature by feature.
function centroid(rows) {
  var sumW = 0, sumS = 0;
  rows.forEach(function (r) { sumW += r[0]; sumS += r[1]; });
  return [sumW / rows.length, sumS / rows.length];
}
var catCentre = centroid(cats);   // (4, 3)
var dogCentre = centroid(dogs);   // (20, 9)

// Straight-line (Euclidean) distance between two points.
function distance(a, b) {
  var dw = a[0] - b[0], ds = a[1] - b[1];
  return Math.sqrt(dw * dw + ds * ds);
}

// The plot, in canvas units: weight 0 to 24 across, snout 0 to 12 up.
var L = 40, R = w - 14, T = 44, B = 216;
function px(weight) { return L + weight / 24 * (R - L); }
function py(snout) { return B - snout / 12 * (B - T); }

// The new picture starts where the worked example puts it.
var pick = [6, 4];

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', NEW = '#f2a65a', NEAR = '#7895d8';

// Pointer position in canvas units.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  return {
    x: (e.clientX - rect.left) * (w / rect.width),
    y: (e.clientY - rect.top) * (h / rect.height),
  };
}

// A click (or a tap, which a phone turns into a click) inside the plot moves
// the new picture there, to the nearest whole kilogram and centimetre. A
// finger that slides across the plot still scrolls the page.
addListener(canvas, 'click', function (e) {
  var p = getPos(e);
  if (p.x < L - 6 || p.x > R + 6 || p.y < T - 6 || p.y > B + 6) return;
  var weight = Math.round((p.x - L) / (R - L) * 24);
  var snout = Math.round((B - p.y) / (B - T) * 12);
  pick = [Math.max(0, Math.min(24, weight)), Math.max(0, Math.min(12, snout))];
  draw();
});

function cross(x, y) {
  ctx.beginPath();
  ctx.moveTo(x - 5, y - 5); ctx.lineTo(x + 5, y + 5);
  ctx.moveTo(x + 5, y - 5); ctx.lineTo(x - 5, y + 5);
  ctx.stroke();
}

function draw() {
  var dCat = distance(pick, catCentre);
  var dDog = distance(pick, dogCentre);
  var tie = Math.abs(dCat - dDog) < 1e-9;
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';

  // The result, at the top.
  ctx.font = '13px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.fillText('new (' + pick[0] + ', ' + pick[1] + '): ' +
    (tie ? 'a tie, code keeps cats' : 'goes to ' + (dCat < dDog ? 'cats' : 'dogs')), 12, 18);
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('to cat centroid ' + dCat.toFixed(2) + '   to dog ' + dDog.toFixed(2), 12, 34);

  // Axes, with a tick every 5.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(L, T - 4); ctx.lineTo(L, B); ctx.lineTo(R, B);
  ctx.stroke();
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  [5, 10, 15, 20].forEach(function (v) { ctx.fillText(String(v), px(v), B + 16); });
  ctx.textAlign = 'right';
  [5, 10].forEach(function (v) { ctx.fillText(String(v), L - 6, py(v) + 4); });
  ctx.fillText('weight (kg)', R, h - 8);
  ctx.textAlign = 'left';
  ctx.fillText('snout (cm)', L + 6, T + 8);

  // Lines from the new picture to both centroids; the nearer one is blue.
  [[catCentre, dCat], [dogCentre, dDog]].forEach(function (c) {
    var nearer = !tie && c[1] === Math.min(dCat, dDog);
    ctx.strokeStyle = nearer ? NEAR : DIM;
    ctx.lineWidth = nearer ? 2 : 1;
    ctx.setLineDash(nearer ? [] : [4, 4]);
    ctx.beginPath();
    ctx.moveTo(px(pick[0]), py(pick[1]));
    ctx.lineTo(px(c[0][0]), py(c[0][1]));
    ctx.stroke();
  });
  ctx.setLineDash([]);

  // The six pictures, and each cluster's centroid as a cross.
  ctx.fillStyle = TEXT;
  cats.concat(dogs).forEach(function (r) {
    ctx.beginPath();
    ctx.arc(px(r[0]), py(r[1]), 4, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = 2;
  cross(px(catCentre[0]), py(catCentre[1]));
  cross(px(dogCentre[0]), py(dogCentre[1]));
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  ctx.fillText('cats', px(4), py(3) + 30);
  ctx.fillText('dogs', px(20), py(9) - 22);

  // The new picture.
  ctx.fillStyle = NEW;
  ctx.beginPath();
  ctx.arc(px(pick[0]), py(pick[1]), 5.5, 0, Math.PI * 2);
  ctx.fill();
}

draw();
```
