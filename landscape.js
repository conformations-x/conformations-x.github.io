// Draw a schematic energy surface from three Gaussian wells. The contour
// lines are computed at a fixed set of levels using marching triangles.
const canvas = document.getElementById("landscape");
const ctx = canvas.getContext("2d");
const {width, height} = canvas;
const wells = [
  {x:190,y:231,sx:126,sy:100,angle:-.65,depth:1.31},
  {x:471,y:171,sx:122,sy:85,angle:.43,depth:1.43},
  {x:482,y:435,sx:103,sy:116,angle:-.55,depth:1.58}
];
function energy(x, y) {
  let value = .19 * Math.sin((x + y * .75) / 130) + .13 * Math.cos(y / 120);
  for (const well of wells) {
    const dx = x - well.x;
    const dy = y - well.y;
    const parallel = dx * Math.cos(well.angle) + dy * Math.sin(well.angle);
    const across = dy * Math.cos(well.angle) - dx * Math.sin(well.angle);
    value -= well.depth * Math.exp(-.5 * ((parallel / well.sx)**2 + (across / well.sy)**2));
  }
  return value;
}

const image = ctx.createImageData(width, height);
for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    const index = (x + y * width) * 4;
    const depth = Math.max(0, Math.min(1, (.12 - energy(x, y)) / 1.72));
    const grain = ((x * 1317 ^ y * 7297 ^ x * y * 17) & 15) / 3 - 2.5;
    image.data[index] = 243 - 111 * depth + grain;
    image.data[index + 1] = 237 - 135 * depth + grain;
    image.data[index + 2] = 235 - 59 * depth + grain;
    image.data[index + 3] = 255;
  }
}
ctx.putImageData(image, 0, 0);

function triangleContour(vertices, level) {
  const crossings = [];
  for (let edge = 0; edge < 3; edge++) {
    const [x1,y1,z1] = vertices[edge];
    const [x2,y2,z2] = vertices[(edge + 1) % 3];
    if ((z1 < level) === (z2 < level)) continue;
    const fraction = (level - z1) / (z2 - z1);
    crossings.push([x1 + fraction * (x2 - x1), y1 + fraction * (y2 - y1)]);
  }
  if (crossings.length === 2) {
    ctx.moveTo(...crossings[0]);
    ctx.lineTo(...crossings[1]);
  }
}

const grid = [];
const step = 6;
for (let y = 0; y <= height + step; y += step) {
  const row = [];
  for (let x = 0; x <= width + step; x += step) row.push([x, y, energy(x, y)]);
  grid.push(row);
}
for (let level = -1.66; level < .2; level += .068) {
  ctx.beginPath();
  ctx.strokeStyle = level < -.65 ? "rgba(255,250,240,.47)" : "rgba(64,43,92,.39)";
  ctx.lineWidth = 1;
  for (let row = 0; row < grid.length - 1; row++) {
    for (let col = 0; col < grid[row].length - 1; col++) {
      const a = grid[row][col], b = grid[row][col + 1];
      const c = grid[row + 1][col], d = grid[row + 1][col + 1];
      triangleContour([a,b,c], level);
      triangleContour([b,d,c], level);
    }
  }
  ctx.stroke();
}

ctx.strokeStyle = "#fff8ec";
ctx.lineWidth = 2;
ctx.setLineDash([4,7]);
ctx.beginPath();
ctx.moveTo(190,231);
ctx.bezierCurveTo(285,281,350,169,471,171);
ctx.bezierCurveTo(542,219,369,291,482,435);
ctx.stroke();
ctx.setLineDash([]);
for (const [index, {x, y}] of wells.entries()) {
  ctx.beginPath();
  ctx.arc(x, y, 5, 0, Math.PI * 2);
  ctx.fillStyle = "#fff8ec";
  ctx.fill();
  ctx.font = "18px system-ui, sans-serif";
  ctx.fillText(String.fromCharCode(65 + index), x + 12, y - 10);
}
