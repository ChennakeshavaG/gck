=== groupby-demo
```js canvas title="Group by: one table, four keys" size=340x290 hide-code
// Eight made-up sales from two stores over two days. Each row is one
// item sold: transaction ID, item, store, day and price in dollars.
var sales = [
  { id: '101123', item: 'Watch',   store: 'Chicago', day: 'Mon', price: 25.99 },
  { id: '101123', item: 'Battery', store: 'Chicago', day: 'Mon', price: 5.99 },
  { id: '101124', item: 'Shoes',   store: 'Paris',   day: 'Mon', price: 75.00 },
  { id: '101125', item: 'Pen',     store: 'Chicago', day: 'Mon', price: 3.50 },
  { id: '101125', item: 'Ink',     store: 'Chicago', day: 'Mon', price: 6.00 },
  { id: '101126', item: 'Shirt',   store: 'Paris',   day: 'Tue', price: 20.00 },
  { id: '101127', item: 'Watch',   store: 'Chicago', day: 'Tue', price: 25.99 },
  { id: '101127', item: 'Strap',   store: 'Chicago', day: 'Tue', price: 9.00 },
];

// The keys to group by. Each turns a row into the text of its group;
// "raw" keeps every row as it is.
var keys = [
  { label: 'raw',       key: null },
  { label: 'by ID',     key: function (r) { return r.id; } },
  { label: 'store+day', key: function (r) { return r.store + ' ' + r.day; } },
  { label: 'store',     key: function (r) { return r.store; } },
];
var chosen = 0;

// Group by: split the rows by key, apply count and sum to each group,
// and combine the results into one row per group, in order of first use.
function groupBy(keyFn) {
  var order = [], groups = {};
  sales.forEach(function (r) {
    var k = keyFn(r);
    if (!groups[k]) { groups[k] = { key: k, items: 0, total: 0 }; order.push(k); }
    groups[k].items += 1;
    groups[k].total += r.price;
  });
  return order.map(function (k) { return groups[k]; });
}

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', MARK = '#f2a65a';

// The four keys drawn as buttons along the bottom.
var buttons = keys.map(function (k, i) {
  return { label: k.label, index: i, x: 10 + i * 82, y: h - 50, w: 76, h: 36 };
});

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return {
    x: (t.clientX - rect.left) * (w / rect.width),
    y: (t.clientY - rect.top) * (h / rect.height),
  };
}

function buttonAt(pos) {
  return buttons.find(function (b) {
    return pos.x >= b.x && pos.x <= b.x + b.w && pos.y >= b.y && pos.y <= b.y + b.h;
  });
}

var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those,
  // so that one tap acts once.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var b = buttonAt(getPos(e));
  if (!b) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  chosen = b.index;
  draw();
}

addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);

function money(v) { return v.toFixed(2); }

function draw() {
  var L = 14, R = w - 14;
  var total = sales.reduce(function (s, r) { return s + r.price; }, 0);
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.font = '13px monospace';

  var rows;
  if (keys[chosen].key === null) {
    rows = sales;
  } else {
    rows = groupBy(keys[chosen].key);
  }

  // The count of rows and the grand total, at the top.
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.fillText(rows.length + ' rows', L, 22);
  ctx.textAlign = 'right';
  ctx.fillStyle = DIM;
  ctx.fillText('sum of all ' + money(total), R, 22);

  // The table.
  ctx.font = '12px monospace';
  var y0 = 48, step = 19;
  ctx.fillStyle = DIM;
  if (keys[chosen].key === null) {
    ctx.textAlign = 'left';
    ctx.fillText('ID', L, y0);
    ctx.fillText('item', L + 58, y0);
    ctx.fillText('store', L + 126, y0);
    ctx.fillText('day', L + 194, y0);
    ctx.textAlign = 'right';
    ctx.fillText('price', R, y0);
    ctx.fillStyle = TEXT;
    sales.forEach(function (r, i) {
      var y = y0 + 20 + i * step;
      ctx.textAlign = 'left';
      ctx.fillText(r.id, L, y);
      ctx.fillText(r.item, L + 58, y);
      ctx.fillText(r.store, L + 126, y);
      ctx.fillText(r.day, L + 194, y);
      ctx.textAlign = 'right';
      ctx.fillText(money(r.price), R, y);
    });
  } else {
    ctx.textAlign = 'left';
    ctx.fillText(keys[chosen].label === 'by ID' ? 'ID' : keys[chosen].label, L, y0);
    ctx.textAlign = 'right';
    ctx.fillText('items', L + 220, y0);
    ctx.fillText('total', R, y0);
    rows.forEach(function (g, i) {
      var y = y0 + 20 + i * step;
      ctx.fillStyle = TEXT;
      ctx.textAlign = 'left';
      ctx.fillText(g.key, L, y);
      ctx.textAlign = 'right';
      ctx.fillText(String(g.items), L + 220, y);
      ctx.fillStyle = MARK;
      ctx.fillText(money(g.total), R, y);
    });
  }
  // A line under the header.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(L, y0 + 6);
  ctx.lineTo(R, y0 + 6);
  ctx.stroke();

  // The buttons; the chosen key is outlined in orange.
  buttons.forEach(function (b) {
    var on = b.index === chosen;
    ctx.strokeStyle = on ? MARK : DIM;
    ctx.lineWidth = on ? 2 : 1;
    ctx.strokeRect(b.x, b.y, b.w, b.h);
    ctx.fillStyle = on ? MARK : TEXT;
    ctx.font = '12px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w / 2, b.y + 22);
  });
  ctx.lineWidth = 1;
}

draw();
```
