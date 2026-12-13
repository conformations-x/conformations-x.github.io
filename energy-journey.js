// A protein hiker walks the two wells of a schematic free-energy landscape.
(() => {
  const canvas = document.getElementById("energy-journey");
  const ctx = canvas.getContext("2d");
  const button = document.getElementById("landscape-toggle");
  const ink = "#573f61";
  const tau = Math.PI * 2;
  const left = 133, right = 367;
  const terrain = [[36, 128], [left, 226], [250, 119], [right, 226], [464, 128]];

  function ground(x) {
    for (let i = 1; i < terrain.length; i++) {
      const [x1, y1] = terrain[i];
      if (x <= x1) {
        const [x0, y0] = terrain[i - 1];
        const t = (x - x0) / (x1 - x0);
        return y0 + (y1 - y0) * t * t * (3 - 2 * t);
      }
    }
    return terrain[terrain.length - 1][1];
  }

  function paint(shape, fill, stroke = ink, width = 2.6) {
    const path = new Path2D(shape);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill(path);
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke(path);
    }
  }

  function landscape() {
    const slope = new Path2D();
    slope.moveTo(...terrain[0]);
    for (let i = 1; i < terrain.length; i++) {
      const [x0, y0] = terrain[i - 1], [x1, y1] = terrain[i];
      const third = (x1 - x0) / 3;
      slope.bezierCurveTo(x0 + third, y0, x1 - third, y1, x1, y1);
    }
    const bank = new Path2D(slope);
    bank.bezierCurveTo(460, 204, 424, 253, 365, 257);
    bank.bezierCurveTo(317, 260, 289, 239, 250, 240);
    bank.bezierCurveTo(206, 239, 171, 262, 129, 257);
    bank.bezierCurveTo(76, 251, 42, 204, ...terrain[0]);
    bank.closePath();
    paint(bank, "#dce9db");
    paint("M49 159 Q65 194 85 212 M199 176 Q224 129 247 129 M401 213 Q424 200 439 174", null, "#99baaa", 2.1);
    paint("M99 237 l4 1 m4 1 2 0 M298 208 l3 2 m5 2 2 0", null, "#99baaa", 2.5);
  }

  function drawHiker(x, direction, stride, climbing, phase) {
    const y = ground(x);
    const bounce = 2 * Math.abs(Math.sin(stride));
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(direction, 1);
    // Sample each boot's height from the same curve that draws the hillside.
    for (const side of [-1, 1]) {
      const dx = side * (8 + 6 * Math.cos(stride));
      const dy = ground(x + direction * dx) - y - 5 * Math.max(0, side * Math.sin(stride));
      paint(`M${side * 8} ${-17 - bounce} Q${dx + 2} -10 ${dx} ${dy - 3}`, null, ink, 3);
      paint(`M${dx - 2} ${dy - 2} q3 -4 8 -1 q2 3 -2 3 h-5 q-2 0 -1 -2Z`, "#f1b398", ink, 2);
    }
    ctx.translate(0, -36 - bounce);
    ctx.save();
    ctx.rotate(climbing ? .09 : -.035);
    // A small bedroll and pack sit behind the lobed protein body.
    paint("M-25 -12 Q-36 -13 -36 -3 L-36 9 Q-35 16 -24 14 L-17 8 L-19 -10Z", "#f1b398");
    paint("M-36 -15 Q-37 -21 -31 -21 L-20 -20 Q-14 -19 -16 -13 Q-17 -9 -22 -10 L-32 -10 Q-36 -10 -36 -15Z", "#fae8c8", ink, 2);
    paint("M-31 -19 q4 3 0 7", null, "#ac8176", 1.6);
    // Hold each basin's silhouette and open the cleft while crossing the ridge.
    const across = Math.max(0, Math.min(1, ((x - left) / (right - left) - .18) / .64));
    const fold = across * across * (3 - 2 * across);
    paint(`M-25 -6 Q${-31 - 8*fold} -18 ${-19 - 5*fold} ${-24 - 8*fold}
      Q${-12 - 5*fold} ${-32 - 14*fold} -2 ${-27 + 16*fold}
      Q${10 + 6*fold} ${-35 - 10*fold} ${18 + 9*fold} -23
      Q${30 + 10*fold} -21 ${26 + 9*fold} -9 Q${35 + 8*fold} 0 ${25 + 4*fold} 10
      Q26 21 12 21 Q3 ${30 - 6*fold} -7 22 Q-22 27 -25 14 Q-35 5 -25 -6Z`, "#c5a6d7");
    paint(`M${-19 - 4*fold} ${-13 - 6*fold} q2 -7 8 -6 M-20 8 q0 7 7 8`, null, "#9872aa", 2.2);
    paint("M6 -9 v2 M18 -10 v2", null, ink, 3.5);
    paint("M10 -2 q3 3 5 -1", null, ink, 1.8);
    if (climbing) {
      for (const offset of [0, .5]) {
        const t = (phase * 12 + offset) % 1;
        ctx.save();
        ctx.globalAlpha = Math.sin(Math.PI * t);
        ctx.translate(-20 - 16 * t, -26 - 14 * Math.sin(t * Math.PI));
        ctx.rotate(-.65);
        paint("M0 -5 Q-6 1 -3 4 Q0 7 3 4 Q6 1 0 -5Z", "#a9d7da", ink, 1.5);
        ctx.restore();
      }
    }
    ctx.restore();
    // Plant the tip on the hillside and swing the rigid shaft from that point.
    const shaftLength = 39;
    const swing = Math.sin(stride);
    const tipX = 14 + 4 * swing;
    const tipY = ground(x + direction * tipX) - y + 36 + bounce - 3 * Math.max(0, swing);
    const angle = .33 - .12 * swing;
    const gripX = tipX + shaftLength * Math.sin(angle);
    const gripY = tipY - shaftLength * Math.cos(angle);
    paint(`M${gripX} ${gripY} L${tipX} ${tipY}`, null, ink, 3);
    paint(`M13 10 Q21 16 ${gripX - 2} ${gripY + 1}
      q3 -4 5 -1 q2 3 -1 5 Q21 22 14 17`, "#c5a6d7", ink, 2.1);
    ctx.restore();
  }

  function render(_cycle, phase) {
    // Begin partway uphill so the reduced-motion pose also shows the hike.
    const time = (phase + .116) % 1;
    const direction = time < .5 ? 1 : -1;
    const progress = (1 - Math.cos(time * tau)) / 2;
    const x = left + (right - left) * progress;
    ctx.clearRect(0, 0, 500, 305);
    landscape();
    drawHiker(x, direction, (x - left) * Math.PI / 14,
      direction * (ground(x + 1) - ground(x - 1)) < -.1, time);
  }

  ctx.setTransform(canvas.width / 500, 0, 0, canvas.height / 305, 0, 0);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  animateConformation(button, "a little protein sweating uphill and changing shape between two energy basins", render, 12500);
})();
