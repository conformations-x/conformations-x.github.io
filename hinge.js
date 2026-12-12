// A two-domain hinge cartoon. Both folds stay rigid as their relative angle changes.
const canvas = document.getElementById("hinge");
const ctx = canvas.getContext("2d");
const toggle = document.getElementById("hinge-toggle");
const outline = "#51365f";
const domains = [
  {
    surface: "#bb9bd3", fold: "#8458a0", ribbon: "#e8d4f1",
    shape: new Path2D("M -19 -11 C -44 -1 -69 -18 -73 -41 C -95 -47 -114 -72 -105 -94 C -125 -116 -116 -142 -99 -152 C -103 -174 -88 -191 -69 -191 C -49 -204 -22 -195 -22 -177 C -7 -173 -4 -155 -15 -143 C -28 -129 -23 -116 -13 -101 C 5 -74 -11 -57 -7 -42 C -4 -28 -7 -17 -19 -11 Z")
  },
  {
    surface: "#f2b798", fold: "#b26d65", ribbon: "#ffe2c7",
    shape: new Path2D("M -19 -12 C -42 -2 -67 -13 -70 -36 C -91 -40 -109 -66 -99 -88 C -113 -108 -115 -131 -98 -148 C -100 -165 -87 -183 -71 -183 C -50 -195 -27 -188 -24 -171 C -8 -168 -5 -149 -16 -135 C -28 -122 -22 -109 -14 -96 C -1 -76 -6 -56 -9 -44 C -3 -33 -5 -20 -19 -12 Z")
  }
];

function stroke(path, color, width) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke(path);
}

function ellipse(x, y, rx, ry, color) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, 2 * Math.PI);
  ctx.fillStyle = color;
  ctx.fill();
}

// Alternate the visible and shaded turns of a ribbon helix.
function helix(x, y, angle, domain) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  for (let turn = 0; turn < 3; turn++) {
    const offset = turn * 13;
    const back = new Path2D();
    back.moveTo(offset, 0);
    back.bezierCurveTo(offset - 1, -14, offset + 11, -14, offset + 10, 0);
    stroke(back, domain.fold, 6);
    const front = new Path2D();
    front.moveTo(offset + 10, 0);
    front.bezierCurveTo(offset + 8, 16, offset + 2, 16, offset + 13, 0);
    stroke(front, domain.fold, 8);
    stroke(front, domain.ribbon, 5);
  }
  ctx.restore();
}

function drawDomain(domain, side, angle) {
  ctx.save();
  ctx.scale(side, 1);
  ctx.rotate(angle);
  ctx.fillStyle = domain.surface;
  ctx.fill(domain.shape);
  stroke(domain.shape, outline, 2.4);

  const loop = new Path2D("M -83 -145 C -70 -170 -36 -170 -40 -149 S -67 -125 -59 -109 S -85 -91 -80 -71 Q -78 -57 -67 -52");
  stroke(loop, domain.fold, 3);
  helix(-87, -142, .32, domain);
  helix(-75, -79, 1.05, domain);

  // Small facial features turn the two domains toward the opening.
  ellipse(-44, -90, 2.8, 3.7, outline);
  ellipse(-25, -91, 2.8, 3.7, outline);
  ellipse(-51, -83, 4, 2.2, domain.ribbon);
  stroke(new Path2D("M -39 -84 Q -35 -79 -31 -84"), outline, 1.9);
  ctx.restore();
}

function draw(closure) {
  ctx.setTransform(canvas.width / 500, 0, 0, canvas.height / 305, 0, 0);
  ctx.clearRect(0, 0, 500, 305);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.save();
  ctx.translate(250, 262);
  ctx.scale(1.22, 1.22);
  const angle = -.58 + closure * .62;
  const hinge = new Path2D("M -39 -34 C -31 -20 -23 -1 -12 0 S 2 -7 10 -2 S 30 -18 39 -34");
  stroke(hinge, outline, 10);
  stroke(hinge, "#efd38a", 6);
  drawDomain(domains[0], 1, angle);
  drawDomain(domains[1], -1, angle);
  ctx.restore();
}

animateConformation(toggle, "a protein hinge opening and closing", draw);
