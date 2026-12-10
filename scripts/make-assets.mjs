import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const publicDir = path.join(root, "public");
const spritesDir = path.join(publicDir, "sprites");
const worldDir = path.join(publicDir, "world");
fs.mkdirSync(spritesDir, { recursive: true });
fs.mkdirSync(worldDir, { recursive: true });

const C = {
  ink: "#14122B",
  hair: "#2A1B3D",
  hairLight: "#4A3166",
  skin: "#F2B98B",
  skinShade: "#D9946A",
  skinLight: "#FFD1A8",
  hoodie: "#FFD23F",
  hoodieShade: "#D9A81E",
  hoodieLight: "#FFE17A",
  pants: "#2C2A55",
  pantsShade: "#201E42",
  shoe: "#FFF8E7",
  shoeShade: "#C9C3B2",
  scarf: "#E83F6F",
  scarfShade: "#B82A55",
  laptop: "#C7CBDD",
  laptopShade: "#8D93B0",
  screen: "#4CAF50",
  screenLight: "#8BE28F",
  glass: "#BFEAFF",
  cream: "#FFF8E7",
  backpack: "#3B3F72",
  backpackShade: "#2B2F58",
};

function r(x, y, w, h, fill, extra = "") {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
}

function drawLeg(x, lift = 0, toe = true) {
  const y = 46;
  const h = 14 - lift;
  const shoeY = y + h - 2;
  const p = [];
  p.push(r(x - 1, y, 9, h, C.ink));
  p.push(r(x, y + 1, 7, h - 2, C.pants));
  p.push(r(x + 1, y + 2, 2, 3, C.pantsShade));
  p.push(r(x, shoeY, 9, 4, C.ink));
  p.push(r(x + 1, shoeY, 7, 3, C.shoe));
  p.push(r(x + 1, shoeY + 2, 7, 1, C.shoeShade));
  if (toe) {
    p.push(r(x + 7, shoeY + 1, 4, 3, C.ink));
    p.push(r(x + 7, shoeY + 1, 3, 2, C.shoe));
  }
  return p.join("");
}

function drawCharacter({ bob = 0, blink = false, glow = true, legs = null }) {
  const legPair = legs ?? [
    { x: 24, lift: 0 },
    { x: 33, lift: 0 },
  ];
  const parts = [];

  // Legs first, behind the torso.
  parts.push(drawLeg(legPair[0].x, legPair[0].lift));
  parts.push(drawLeg(legPair[1].x, legPair[1].lift));

  // Backpack behind the body.
  parts.push(r(12, 30, 8, 15, C.ink));
  parts.push(r(13, 31, 6, 13, C.backpack));
  parts.push(r(13, 31, 6, 2, C.backpackShade));
  parts.push(r(14, 35, 2, 4, C.hoodie));
  parts.push(r(18, 31, 2, 13, C.ink));

  parts.push(`<g transform="translate(0 ${bob})">`);

  // Back arm.
  parts.push(r(15, 31, 5, 15, C.ink));
  parts.push(r(16, 32, 3, 12, C.hoodieShade));
  parts.push(r(15, 43, 6, 4, C.ink));
  parts.push(r(16, 43, 4, 2, C.skinShade));

  // Neck.
  parts.push(r(28, 25, 8, 4, C.ink));
  parts.push(r(29, 25, 6, 3, C.skinShade));

  // Torso.
  parts.push(r(17, 28, 30, 19, C.ink));
  parts.push(r(18, 29, 28, 17, C.hoodie));
  parts.push(r(18, 29, 4, 15, C.hoodieLight));
  parts.push(r(39, 29, 7, 17, C.hoodieShade));
  parts.push(r(24, 29, 14, 2, C.hoodieShade));
  parts.push(r(20, 30, 2, 12, C.hoodieLight));
  parts.push(r(27, 39, 11, 5, C.hoodieShade));
  parts.push(r(28, 40, 9, 1, C.ink));
  parts.push(r(31, 31, 2, 12, C.ink));
  parts.push(r(32, 31, 1, 12, C.hoodieLight));

  // Scarf.
  parts.push(r(24, 29, 16, 4, C.ink));
  parts.push(r(24, 30, 16, 2, C.scarf));
  parts.push(r(23, 32, 7, 4, C.ink));
  parts.push(r(24, 32, 5, 3, C.scarfShade));
  parts.push(r(23, 35, 5, 8, C.ink));
  parts.push(r(24, 35, 3, 7, C.scarf));
  parts.push(r(24, 39, 3, 1, C.scarfShade));

  // Belt.
  parts.push(r(21, 45, 22, 3, C.ink));
  parts.push(r(22, 46, 20, 1, C.pantsShade));

  // Head.
  parts.push(r(20, 7, 24, 22, C.ink));
  parts.push(r(21, 8, 22, 9, C.hair));
  parts.push(r(21, 8, 22, 3, C.hairLight));
  parts.push(r(21, 15, 3, 8, C.hair));
  parts.push(r(38, 13, 5, 10, C.hair));
  parts.push(r(24, 15, 17, 12, C.skin));
  parts.push(r(24, 15, 17, 3, C.hair));
  parts.push(r(26, 14, 9, 2, C.hair));
  parts.push(r(39, 19, 2, 4, C.skinShade));
  parts.push(r(24, 24, 2, 3, C.skinShade));
  parts.push(r(40, 20, 2, 2, C.skin));
  parts.push(r(35, 24, 4, 1, C.ink));
  parts.push(r(36, 23, 2, 1, C.skinShade));

  // Glasses and eyes.
  parts.push(r(30, 17, 9, 1, C.ink));
  parts.push(r(30, 17, 1, 6, C.ink));
  parts.push(r(38, 17, 1, 6, C.ink));
  parts.push(r(30, 22, 9, 1, C.ink));
  parts.push(r(31, 18, 7, 4, C.glass));
  parts.push(r(34, 18, 1, 4, C.ink));
  if (blink) {
    parts.push(r(32, 19, 2, 1, C.ink));
    parts.push(r(36, 19, 2, 1, C.ink));
  } else {
    parts.push(r(32, 19, 2, 3, C.ink));
    parts.push(r(36, 19, 2, 3, C.ink));
    parts.push(r(32, 19, 1, 1, C.cream));
    parts.push(r(36, 19, 1, 1, C.cream));
  }

  // Headphone.
  parts.push(r(39, 12, 5, 10, C.ink));
  parts.push(r(40, 13, 3, 8, C.scarf));
  parts.push(r(40, 15, 1, 4, C.scarfShade));
  parts.push(r(37, 10, 6, 3, C.ink));
  parts.push(r(38, 10, 4, 2, C.scarf));

  // Front arm.
  parts.push(r(40, 34, 6, 11, C.ink));
  parts.push(r(41, 35, 4, 8, C.hoodie));
  parts.push(r(41, 35, 2, 7, C.hoodieLight));
  parts.push(r(40, 43, 6, 4, C.ink));
  parts.push(r(41, 43, 4, 2, C.skin));

  // Laptop.
  parts.push(r(40, 31, 20, 16, C.ink));
  parts.push(r(41, 32, 18, 14, C.laptopShade));
  parts.push(r(42, 33, 16, 11, C.ink));
  parts.push(r(43, 34, 14, 9, glow ? C.screen : C.screenLight));
  if (glow) {
    parts.push(r(44, 35, 8, 1, C.screenLight));
    parts.push(r(44, 37, 11, 1, C.cream));
    parts.push(r(44, 39, 7, 1, C.cream));
    parts.push(r(44, 41, 9, 1, C.hoodie));
  } else {
    parts.push(r(44, 35, 10, 1, C.ink));
    parts.push(r(44, 37, 6, 1, C.ink));
    parts.push(r(44, 39, 8, 1, C.ink));
  }
  parts.push(r(42, 45, 17, 1, C.ink));
  parts.push(r(41, 46, 19, 4, C.ink));
  parts.push(r(42, 46, 17, 2, C.laptop));
  parts.push(r(44, 46, 3, 1, C.cream));
  parts.push(r(48, 46, 3, 1, C.cream));
  parts.push(r(52, 46, 3, 1, C.cream));
  parts.push(r(43, 45, 5, 3, C.skin));
  parts.push(r(43, 45, 5, 1, C.skinLight));

  // Small cyan screen glint on the glasses.
  parts.push(r(31, 18, 2, 1, C.cream));

  parts.push("</g>");
  return parts.join("");
}

function spriteSheet(frames, name) {
  const width = frames.length * 64;
  const body = frames
    .map((frame, i) => `<g transform="translate(${i * 64} 0)">${drawCharacter(frame)}</g>`)
    .join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="64" viewBox="0 0 ${width} 64" shape-rendering="crispEdges">${body}</svg>`;
  fs.writeFileSync(path.join(spritesDir, name), svg);
  return svg;
}

const idleFrames = [
  { bob: 0, glow: true },
  { bob: 0, glow: true },
  { bob: -1, glow: true },
  { bob: 0, blink: true, glow: false },
];
const walkFrames = [
  {
    bob: 0,
    legs: [
      { x: 24, lift: 0 },
      { x: 33, lift: 0 },
    ],
  },
  {
    bob: -1,
    legs: [
      { x: 21, lift: 1 },
      { x: 36, lift: 0 },
    ],
  },
  {
    bob: 0,
    legs: [
      { x: 25, lift: 0 },
      { x: 33, lift: 1 },
    ],
  },
  {
    bob: 0,
    legs: [
      { x: 24, lift: 0 },
      { x: 33, lift: 0 },
    ],
  },
  {
    bob: -1,
    legs: [
      { x: 36, lift: 0 },
      { x: 22, lift: 1 },
    ],
  },
  {
    bob: 0,
    legs: [
      { x: 26, lift: 1 },
      { x: 33, lift: 0 },
    ],
  },
];

spriteSheet(idleFrames, "hero-idle.svg");
spriteSheet(walkFrames, "hero-walk.svg");

/* ---------------------------------- world --------------------------------- */

function svgDoc(width, height, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" shape-rendering="crispEdges">${body}</svg>`;
}

function steppedMountain(cx, baseY, halfWidth, height, fill, step = 16) {
  const steps = Math.max(2, Math.round(halfWidth / step));
  const points = [`${cx - halfWidth},${baseY}`];
  for (let i = 1; i <= steps; i++) {
    const x = cx - halfWidth + i * step;
    const y = baseY - Math.round((i / steps) * (height / 8)) * 8;
    points.push(`${x},${y}`);
  }
  for (let i = 1; i <= steps; i++) {
    const x = cx + i * step;
    const y = baseY - Math.round(((steps - i) / steps) * (height / 8)) * 8;
    points.push(`${x},${y}`);
  }
  points.push(`${cx + halfWidth},${baseY}`);
  return `<polygon points="${points.join(" ")}" fill="${fill}"/>`;
}

function snowCap(cx, baseY, halfWidth, height, fill, step = 16) {
  const steps = Math.max(2, Math.round(halfWidth / step));
  const capHeight = Math.max(24, Math.round(height * 0.28 / 8) * 8);
  const capHalf = Math.round((halfWidth * capHeight) / height);
  const p = [];
  p.push(`${cx - capHalf},${baseY - height + capHeight}`);
  for (let i = 1; i <= steps; i++) {
    const x = cx - capHalf + Math.round((i / steps) * capHalf);
    const y = baseY - height + capHeight - Math.round((i / steps) * (capHeight / 8)) * 8;
    p.push(`${x},${y}`);
  }
  for (let i = 1; i <= steps; i++) {
    const x = cx + Math.round((i / steps) * capHalf);
    const y = baseY - height + Math.round((i / steps) * (capHeight / 8)) * 8;
    p.push(`${x},${y}`);
  }
  p.push(`${cx + capHalf},${baseY - height + capHeight}`);
  return `<polygon points="${p.join(" ")}" fill="${fill}"/>`;
}

// Far mountains + a small distant city. Edges sit on the baseline so the tile repeats.
{
  const W = 1200;
  const H = 400;
  let s = "";
  s += `<rect x="0" y="300" width="${W}" height="100" fill="#59669E"/>`;
  s += steppedMountain(240, 326, 224, 196, "#59669E");
  s += steppedMountain(600, 326, 192, 142, "#4C5788");
  s += steppedMountain(980, 326, 256, 174, "#626FA8");
  s += snowCap(240, 326, 224, 196, "#C9D6F2");
  s += snowCap(980, 326, 256, 174, "#B8C8EA");

  // Distant city skyline.
  const buildings = [
    [28, 42, 52],
    [84, 30, 38],
    [126, 54, 62],
    [190, 38, 40],
    [240, 66, 72],
    [318, 30, 44],
    [360, 48, 56],
    [420, 36, 46],
    [472, 60, 70],
    [546, 34, 52],
    [592, 48, 40],
    [650, 38, 62],
    [700, 54, 48],
    [760, 32, 38],
    [806, 46, 56],
    [866, 58, 44],
    [934, 30, 54],
    [986, 44, 36],
    [1042, 52, 62],
    [1106, 36, 42],
    [1156, 28, 34],
  ];
  for (const [x, w, h] of buildings) {
    const y = 326 - h;
    s += r(x, y, w, h, "#3E4875");
    s += r(x + 4, y + 6, 4, 3, "#FFD23F");
    s += r(x + w - 9, y + 12, 3, 3, "#FFD23F");
    s += r(x + 6, y + 20, 3, 3, "#8B94C4");
  }
  s += `<rect x="0" y="326" width="${W}" height="74" fill="#3A426C"/>`;
  s += r(0, 300, W, 4, "#727FB4", 'opacity="0.55"');
  fs.writeFileSync(path.join(worldDir, "mountains-far.svg"), svgDoc(W, H, s));
}

// Near hills, little buildings, trees. Baseline edges.
{
  const W = 1200;
  const H = 320;
  let s = "";
  s += `<rect x="0" y="250" width="${W}" height="70" fill="#326C3B"/>`;
  s += steppedMountain(170, 260, 176, 92, "#3E8746");
  s += steppedMountain(480, 260, 220, 126, "#4CAF50");
  s += steppedMountain(830, 260, 180, 84, "#3E8746");
  s += steppedMountain(1090, 260, 190, 104, "#4CAF50");

  // Path / stairs.
  s += r(690, 238, 84, 12, "#8A654A");
  s += r(702, 228, 60, 12, "#9A7255");
  s += r(714, 218, 36, 12, "#8A654A");
  s += r(688, 250, 88, 4, "#2A4F30");

  // Tiny houses.
  function house(x, y, roof, wall) {
    return [
      r(x - 2, y + 14, 34, 30, "#1F3D26"),
      r(x, y + 16, 30, 26, wall),
      r(x + 6, y + 24, 7, 7, "#FFD23F"),
      r(x + 18, y + 24, 7, 7, "#FFD23F"),
      `<polygon points="${x - 4},${y + 16} ${x + 15},${y} ${x + 34},${y + 16}" fill="#1F3D26"/>`,
      `<polygon points="${x - 1},${y + 15} ${x + 15},${y + 3} ${x + 31},${y + 15}" fill="${roof}"/>`,
      r(x + 12, y + 30, 9, 12, "#57392E"),
    ].join("");
  }
  s += house(64, 214, "#E83F6F", "#FFF8E7");
  s += house(296, 226, "#FFD23F", "#FFF8E7");
  s += house(1002, 214, "#E83F6F", "#FFF8E7");

  // Pixel trees.
  function tree(x, y, scale = 1) {
    const t = [];
    t.push(r(x + 10 * scale, y + 24 * scale, 7 * scale, 22 * scale, "#4A2F24"));
    t.push(r(x, y + 8 * scale, 28 * scale, 18 * scale, "#1F3D26"));
    t.push(r(x + 4 * scale, y, 20 * scale, 14 * scale, "#2E6B35"));
    t.push(r(x + 8 * scale, y - 6 * scale, 12 * scale, 10 * scale, "#4CAF50"));
    t.push(r(x + 4 * scale, y + 7 * scale, 6 * scale, 4 * scale, "#66C96B"));
    t.push(r(x + 18 * scale, y + 12 * scale, 6 * scale, 4 * scale, "#3E8746"));
    return t.join("");
  }
  s += tree(382, 216, 1.2);
  s += tree(914, 222, 0.9);
  s += tree(1142, 210, 1.35);
  s += tree(520, 238, 0.7);

  // Grass tufts.
  for (let x = 16; x < W; x += 47) {
    s += r(x, 248, 2, 6, "#2E6B35");
    s += r(x + 4, 246, 2, 8, "#66C96B");
    s += r(x + 8, 250, 2, 4, "#2E6B35");
  }
  s += r(0, 256, W, 2, "#1F3D26");
  fs.writeFileSync(path.join(worldDir, "hills-near.svg"), svgDoc(W, H, s));
}

// Ground tile.
{
  const W = 480;
  const H = 160;
  let s = "";
  s += r(0, 0, W, 160, "#5C3B2E");
  s += r(0, 0, W, 6, "#2F5D36");
  s += r(0, 6, W, 8, "#4CAF50");
  s += r(0, 14, W, 14, "#7A523C");
  s += r(0, 28, W, 6, "#4A2E26");
  for (let x = 0; x < W; x += 32) {
    s += r(x, 6, 3, 5, "#7BE07E");
    s += r(x + 12, 8, 2, 3, "#2F5D36");
    s += r(x + 20, 2, 4, 3, "#66C96B");
  }
  for (let x = 16; x < W; x += 64) {
    s += r(x, 44, 5, 2, "#8A654A");
    s += r(x + 20, 76, 4, 3, "#8A654A");
    s += r(x + 42, 112, 6, 2, "#7A523C");
    s += r(x + 10, 136, 3, 2, "#B08A6A");
  }
  s += r(80, 54, 2, 36, "#4A2E26");
  s += r(192, 62, 2, 52, "#4A2E26");
  s += r(334, 40, 2, 28, "#4A2E26");
  s += r(430, 84, 2, 40, "#4A2E26");
  s += r(0, 28, W, 2, "#2F5D36");
  fs.writeFileSync(path.join(worldDir, "ground.svg"), svgDoc(W, H, s));
}

// Clouds.
{
  const W = 512;
  const H = 192;
  let s = "";
  function cloud(x, y, scale) {
    const b = [];
    b.push(r(x, y + 18 * scale, 74 * scale, 18 * scale, "#D9F1FF"));
    b.push(r(x + 10 * scale, y + 8 * scale, 30 * scale, 26 * scale, "#FFF8E7"));
    b.push(r(x + 32 * scale, y, 30 * scale, 34 * scale, "#FFF8E7"));
    b.push(r(x + 54 * scale, y + 12 * scale, 28 * scale, 24 * scale, "#FFF8E7"));
    b.push(r(x + 16 * scale, y + 4 * scale, 18 * scale, 8 * scale, "#FFFFFF"));
    b.push(r(x + 38 * scale, y + 6 * scale, 16 * scale, 6 * scale, "#FFFFFF"));
    b.push(r(x + 8 * scale, y + 28 * scale, 66 * scale, 5 * scale, "#B9DDF0"));
    return b.join("");
  }
  s += cloud(36, 44, 1);
  s += cloud(334, 104, 0.72);
  s += cloud(420, 26, 0.5);
  fs.writeFileSync(path.join(worldDir, "clouds.svg"), svgDoc(W, H, s));
}

// Stars.
{
  const W = 256;
  const H = 256;
  let s = "";
  const stars = [
    [18, 24, 3], [54, 78, 2], [92, 18, 2], [134, 54, 3], [176, 32, 2],
    [218, 88, 3], [30, 144, 2], [74, 188, 3], [122, 118, 2], [166, 168, 2],
    [206, 214, 3], [242, 136, 2], [12, 220, 2], [98, 238, 2], [152, 206, 2],
    [230, 20, 2], [44, 112, 1], [196, 114, 1], [110, 84, 1], [64, 224, 1],
  ];
  for (const [x, y, size] of stars) {
    const fill = y % 3 === 0 ? "#FFD23F" : "#FFF8E7";
    s += r(x, y, size, size, fill);
    if (size >= 3) {
      s += r(x - 2, y + 1, 1, 1, fill);
      s += r(x + size + 1, y + 1, 1, 1, fill);
    }
  }
  fs.writeFileSync(path.join(worldDir, "stars.svg"), svgDoc(W, H, s));
}

// Pixel circle helper for sun and moon.
function pixelCircle(cx, cy, radius, fill) {
  const rows = [
    [0.35, 0.65], [0.2, 0.8], [0.1, 0.9], [0.05, 0.95],
    [0, 1], [0, 1], [0, 1], [0.05, 0.95], [0.1, 0.9], [0.25, 0.75], [0.4, 0.6],
  ];
  const h = Math.ceil((radius * 2) / rows.length);
  return rows
    .map(([a, b], i) =>
      r(
        Math.round(cx - radius + radius * 2 * a),
        cy - radius + i * h,
        Math.max(2, Math.round(radius * 2 * (b - a))),
        h,
        fill,
      ),
    )
    .join("");
}

{
  let s = "";
  s += pixelCircle(36, 36, 28, "#F6A623");
  s += pixelCircle(36, 36, 22, "#FFD23F");
  s += pixelCircle(34, 32, 12, "#FFE17A");
  s += r(10, 18, 4, 4, "#FFF8E7");
  s += r(56, 52, 3, 3, "#FFF8E7");
  fs.writeFileSync(path.join(worldDir, "sun.svg"), svgDoc(72, 72, s));
}
{
  let s = "";
  s += pixelCircle(36, 36, 26, "#D9D4C2");
  s += pixelCircle(36, 36, 21, "#FFF8E7");
  s += r(26, 26, 7, 5, "#D9D4C2");
  s += r(42, 38, 6, 6, "#D9D4C2");
  s += r(34, 46, 4, 4, "#D9D4C2");
  s += r(46, 22, 3, 3, "#D9D4C2");
  fs.writeFileSync(path.join(worldDir, "moon.svg"), svgDoc(72, 72, s));
}

/* ---------------------------------- icon ---------------------------------- */

const icon = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64" shape-rendering="crispEdges">
  <rect width="64" height="64" fill="#14122B"/>
  <rect x="4" y="4" width="56" height="56" fill="#211E46" stroke="#FFD23F" stroke-width="4"/>
  <rect x="12" y="38" width="40" height="12" fill="#FFD23F"/>
  <rect x="16" y="18" width="32" height="22" fill="#14122B"/>
  <rect x="18" y="20" width="28" height="18" fill="#4CAF50"/>
  <rect x="22" y="24" width="12" height="2" fill="#FFF8E7"/>
  <rect x="22" y="29" width="18" height="2" fill="#FFF8E7"/>
  <rect x="22" y="34" width="8" height="2" fill="#FFD23F"/>
  <rect x="14" y="42" width="6" height="3" fill="#14122B"/>
  <rect x="24" y="42" width="6" height="3" fill="#14122B"/>
  <rect x="34" y="42" width="6" height="3" fill="#14122B"/>
  <rect x="44" y="42" width="4" height="3" fill="#14122B"/>
  <rect x="8" y="8" width="4" height="4" fill="#E83F6F"/>
  <rect x="52" y="52" width="4" height="4" fill="#4CAF50"/>
</svg>`;
fs.writeFileSync(path.join(publicDir, "icon.svg"), icon);

/* ---------------------------------- OG ------------------------------------ */

const ogCharacter = drawCharacter({ bob: 0, glow: true });
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7EC8FF"/>
      <stop offset="0.62" stop-color="#B9E5FF"/>
      <stop offset="1" stop-color="#FFF8E7"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#sky)"/>
  <rect x="0" y="0" width="1200" height="16" fill="#14122B"/>
  <rect x="0" y="614" width="1200" height="16" fill="#14122B"/>
  <rect x="0" y="16" width="16" height="598" fill="#14122B"/>
  <rect x="1184" y="16" width="16" height="598" fill="#14122B"/>
  <rect x="72" y="74" width="176" height="30" fill="#14122B"/>
  <text x="86" y="96" font-family="Consolas, monospace" font-size="18" font-weight="bold" fill="#FFD23F" letter-spacing="2">INTERACTIVE RESUME</text>
  <text x="72" y="214" font-family="Arial Black, Arial, sans-serif" font-size="88" font-weight="900" fill="#14122B" letter-spacing="-2">LUCKY</text>
  <text x="72" y="300" font-family="Arial Black, Arial, sans-serif" font-size="86" font-weight="900" fill="#14122B" letter-spacing="-2">IMMANUEL</text>
  <text x="72" y="382" font-family="Arial Black, Arial, sans-serif" font-size="82" font-weight="900" fill="#E83F6F" letter-spacing="-2">SITANGGANG</text>
  <rect x="72" y="416" width="520" height="4" fill="#14122B"/>
  <text x="72" y="464" font-family="Consolas, monospace" font-size="25" font-weight="bold" fill="#14122B">SOFTWARE ENGINEER · AI &amp; FULL-STACK</text>
  <text x="72" y="504" font-family="Consolas, monospace" font-size="20" fill="#3B3F72">Accessible apps, computer vision, and thoughtful web systems.</text>
  <rect x="72" y="536" width="130" height="42" fill="#14122B"/>
  <text x="88" y="563" font-family="Consolas, monospace" font-size="18" font-weight="bold" fill="#FFD23F">3.77 GPA</text>
  <rect x="216" y="536" width="150" height="42" fill="#14122B"/>
  <text x="232" y="563" font-family="Consolas, monospace" font-size="18" font-weight="bold" fill="#FFF8E7">6 ROLES</text>
  <rect x="380" y="536" width="220" height="42" fill="#14122B"/>
  <text x="396" y="563" font-family="Consolas, monospace" font-size="18" font-weight="bold" fill="#4CAF50">28 BUILDS</text>
  <g transform="translate(790 124) scale(4.9)" shape-rendering="crispEdges">${ogCharacter}</g>
  <g transform="translate(768 480)">
    <rect x="0" y="0" width="340" height="80" fill="#14122B"/>
    <rect x="8" y="8" width="324" height="64" fill="#211E46" stroke="#FFD23F" stroke-width="2"/>
    <text x="24" y="34" font-family="Consolas, monospace" font-size="16" font-weight="bold" fill="#FFD23F">PIXEL QUEST / PRESS START</text>
    <text x="24" y="58" font-family="Consolas, monospace" font-size="14" fill="#FFF8E7">luckystg.vercel.app</text>
  </g>
  <rect x="0" y="588" width="1200" height="26" fill="#4CAF50"/>
  <rect x="0" y="588" width="1200" height="4" fill="#14122B"/>
</svg>`;

await sharp(Buffer.from(og)).png().toFile(path.join(publicDir, "og-image.png"));
console.log("Generated sprites, world tiles, icon, and og-image.png");
