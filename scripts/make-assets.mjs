import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const publicDir = path.join(root, "public");
const spritesDir = path.join(publicDir, "sprites");
const worldDir = path.join(publicDir, "world");
fs.mkdirSync(spritesDir, { recursive: true });
fs.mkdirSync(worldDir, { recursive: true });

/* ------------------------------- character -------------------------------- */

const C = {
  ink: "#2C2440",
  inkSoft: "#463A63",
  hair: "#3B2A44",
  hairLight: "#5A4166",
  skin: "#F3C29B",
  skinShade: "#DCA37C",
  skinLight: "#FFD9BA",
  hoodie: "#F2B544",
  hoodieLight: "#FFD97F",
  hoodieShade: "#D99A2C",
  pants: "#3E426B",
  pantsShade: "#2E3154",
  shoe: "#FFF7EA",
  shoeSole: "#C9586F",
  scarf: "#C9586F",
  scarfShade: "#A8445A",
  laptop: "#EFE3CC",
  laptopShade: "#C9B99A",
  screen: "#2C2440",
  screenGlow: "#7BA889",
  glass: "#FFF7EA",
  backpack: "#4A3F6B",
  backpackShade: "#3A3157",
};

function rounded(x, y, w, h, r, fill, extra = "") {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
}

function leg(side, swing, lift = 0) {
  const hipX = side === "left" ? 26.5 : 36.5;
  const shoeX = side === "left" ? 23.4 : 33.4;
  return `<g transform="translate(0 ${lift}) rotate(${swing} ${hipX} 41)">
    ${rounded(hipX - 2.6, 40, 5.2, 14, 2.6, C.pants)}
    ${rounded(hipX - 1.4, 42, 1.8, 9, 0.9, C.pantsShade, 'opacity="0.55"')}
    ${rounded(shoeX, 52.4, 9.4, 4.8, 2.4, C.shoe)}
    ${rounded(shoeX, 55.2, 9.4, 2, 1, C.shoeSole)}
  </g>`;
}

function arm(side, rotation) {
  const x = side === "left" ? 23.6 : 41.4;
  const fill = side === "left" ? C.hoodieShade : C.hoodie;
  const hand = side === "left" ? C.skinShade : C.skin;
  return `<g transform="rotate(${rotation} ${x} 31)">
    ${rounded(x - 2.5, 30, 5, 13, 2.5, fill)}
    <circle cx="${x}" cy="43.6" r="2.7" fill="${hand}"/>
  </g>`;
}

function poseLimbs(pose, swing, armSwing) {
  switch (pose) {
    case "jump":
      return {
        left: -20 + swing * 8,
        right: 16 - swing * 8,
        liftL: -2,
        liftR: -1,
        armL: 150 + armSwing * 8,
        armR: -150 - armSwing * 8,
      };
    case "fall":
      return {
        left: -12,
        right: 16,
        liftL: 0,
        liftR: 0,
        armL: 72 + armSwing * 8,
        armR: -72 - armSwing * 8,
      };
    case "fly":
      return {
        left: 30 + swing * 5,
        right: 40 - swing * 5,
        liftL: -2,
        liftR: -2,
        armL: -100 - armSwing * 10,
        armR: -80 + armSwing * 10,
      };
    case "climb":
      return {
        left: -26 + swing * 18,
        right: 20 - swing * 18,
        liftL: swing > 0 ? -3 : 0,
        liftR: swing < 0 ? -3 : 0,
        armL: 150 + swing * 10,
        armR: -150 - swing * 10,
      };
    default:
      return null;
  }
}

function character({
  bob = 0,
  blink = false,
  glow = true,
  swing = 0,
  armSwing = 0,
  pose = "idle",
}) {
  const limbs = poseLimbs(pose, swing, armSwing);
  const actionPose = limbs !== null;
  const scarfTail =
    pose === "fly"
      ? `<path d="M23.5 28.5C14 27 8 30 2 25c4 7 10 9 20.5 7z" fill="${C.scarf}"/>`
      : actionPose
        ? `<path d="M23 28.5c-6-.7-10 2.8-15 .9 3 4.2 8 4.8 14.6 2.2z" fill="${C.scarfShade}"/>`
        : "";
  return `
  <defs>
    <linearGradient id="hoodie" x1="0" y1="0" x2="0.4" y2="1">
      <stop offset="0" stop-color="${C.hoodieLight}"/>
      <stop offset="0.55" stop-color="${C.hoodie}"/>
      <stop offset="1" stop-color="${C.hoodieShade}"/>
    </linearGradient>
    <linearGradient id="face" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${C.skinLight}"/>
      <stop offset="1" stop-color="${C.skin}"/>
    </linearGradient>
    <linearGradient id="hair" x1="0" y1="0" x2="0.6" y2="1">
      <stop offset="0" stop-color="${C.hairLight}"/>
      <stop offset="1" stop-color="${C.hair}"/>
    </linearGradient>
    <linearGradient id="screen" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#3A3157"/>
      <stop offset="1" stop-color="${C.screen}"/>
    </linearGradient>
  </defs>

  <ellipse cx="32" cy="59.5" rx="15" ry="3.2" fill="${C.ink}" opacity="0.13"/>

  <!-- backpack -->
  <g transform="translate(0 ${bob})">
    ${rounded(13.2, 28.5, 10, 17, 4.4, C.backpack)}
    ${rounded(14.6, 30, 4.2, 12, 2, C.backpackShade, 'opacity="0.7"')}
    ${rounded(21.6, 29, 1.8, 12, 0.9, C.backpackShade, 'opacity="0.8"')}
    ${rounded(13.2, 31.5, 3, 2, 1, C.hoodie, 'opacity="0.9"')}
  </g>

  <!-- legs -->
  <g transform="translate(0 ${bob})">
    ${leg("left", actionPose ? limbs.left : swing * 13, actionPose ? limbs.liftL : 0)}
    ${leg("right", actionPose ? limbs.right : -swing * 13, actionPose ? limbs.liftR : 0)}
  </g>

  <g transform="translate(0 ${bob})">
    <!-- back arm -->
    ${
      actionPose
        ? arm("left", limbs.armL)
        : `<g transform="rotate(${armSwing * -14} 24 31)">
      ${rounded(21.2, 30, 5, 13, 2.5, C.hoodieShade)}
      <circle cx="23.6" cy="43.6" r="2.7" fill="${C.skinShade}"/>
    </g>`
    }

    <!-- neck -->
    ${rounded(30.6, 24.2, 6.4, 4.6, 2, C.skinShade)}

    <!-- torso -->
    ${rounded(21.6, 26.8, 22.4, 19.5, 8, "url(#hoodie)")}
    <path d="M27 29.5c1.6 2.6 4 3.8 6.4 3.8s4.8-1.2 6.4-3.8" fill="none" stroke="${C.hoodieShade}" stroke-width="1.4" stroke-linecap="round" opacity="0.75"/>
    ${rounded(23.6, 42.2, 18.4, 3.4, 1.7, C.hoodieShade, 'opacity="0.7"')}
    <path d="M28 37.4h10.2" stroke="${C.ink}" stroke-width="1.1" stroke-linecap="round" opacity="0.25"/>
    <circle cx="33.1" cy="36.8" r="1.9" fill="${C.cream ?? "#FFF7EA"}" opacity="0.9"/>

    <!-- scarf -->
    <path d="M22.4 27.6c3.4 3 17.8 3 20.8 0l1 4.2c-4 3.4-19 3.4-22.8 0z" fill="${C.scarf}"/>
    ${rounded(23, 32.6, 5.4, 8.5, 2.4, C.scarf)}
    ${rounded(23, 38.4, 5.4, 2.6, 1.3, C.scarfShade, 'opacity="0.8"')}
    ${scarfTail}

    <!-- head -->
    <g>
      <ellipse cx="34.6" cy="16.8" rx="9.6" ry="10" fill="url(#face)"/>
      <ellipse cx="25.6" cy="18.4" rx="1.7" ry="2.4" fill="${C.skinShade}"/>

      <!-- hair -->
      <path d="M24.8 15.4c-.4-5.4 3.8-9.4 10.2-9.4 5.9 0 9.8 3.6 9.6 8.6-.2 2-1.2 3.2-2.6 3.6-.2-2.4-1.4-4-3.2-4.6-1.2 1.8-3.4 2.6-6.4 2.4-2.6-.2-4.4.4-5.6 2-.6 1.2-1.4 1.6-2 1.2-.8-.6-.9-2.4 0-3.8z" fill="url(#hair)"/>
      <path d="M31.4 7.4c3.8-.6 7.6 1 9.4 4.2" fill="none" stroke="${C.hairLight}" stroke-width="1.3" stroke-linecap="round" opacity="0.75"/>

      <!-- headphones -->
      <path d="M25 14.6c0-5.4 4-8.8 9.6-8.8 5.4 0 9.4 3.4 9.4 8.6" fill="none" stroke="${C.ink}" stroke-width="2.4" stroke-linecap="round"/>
      ${rounded(23.4, 14.2, 4.2, 7.4, 2.1, C.ink)}
      ${rounded(24.2, 15.4, 2.4, 4.8, 1.2, C.scarf)}
      ${rounded(41.6, 14.2, 4.2, 7.4, 2.1, C.ink)}
      ${rounded(42.4, 15.4, 2.4, 4.8, 1.2, C.scarf)}

      <!-- glasses -->
      <g fill="${C.glass}" fill-opacity="0.2" stroke="${C.ink}" stroke-width="1.2">
        <rect x="28.2" y="15.2" width="6.4" height="5.2" rx="2.2"/>
        <rect x="35.4" y="15.2" width="5.6" height="5.2" rx="2.2"/>
      </g>
      <path d="M34.6 17.4h0.8M27.2 16.6l1-.4M40.9 16.6l-1-.4" stroke="${C.ink}" stroke-width="1.1" stroke-linecap="round"/>

      ${
        blink
          ? `<path d="M30.2 18.1h2.2M36.8 18.1h2.2" stroke="${C.ink}" stroke-width="1.1" stroke-linecap="round"/>`
          : `<circle cx="31.3" cy="17.9" r="1" fill="${C.ink}"/><circle cx="37.9" cy="17.9" r="1" fill="${C.ink}"/>`
      }
      <path d="M32.8 21.4c1 0.8 2.4 0.8 3.4 0" fill="none" stroke="${C.skinShade}" stroke-width="1" stroke-linecap="round"/>
      <circle cx="30.1" cy="21" r="0.8" fill="${C.scarf}" opacity="0.25"/>
      <circle cx="39.2" cy="21" r="0.8" fill="${C.scarf}" opacity="0.25"/>
    </g>

    <!-- laptop + front arm -->
    ${
      actionPose
        ? arm("right", limbs.armR)
        : `<g transform="rotate(-3 48 40)">
      ${rounded(42.6, 31.8, 18.4, 12.6, 2.4, C.laptop)}
      <path d="M43.6 43.2h16.4l1.6 3.4H42z" fill="${C.laptopShade}"/>
      ${rounded(44.6, 33.6, 14.4, 9, 1.4, "url(#screen)")}
      <g stroke="${glow ? C.screenGlow : "#5D5480"}" stroke-width="0.9" stroke-linecap="round" opacity="${glow ? 0.95 : 0.7}">
        <path d="M46.4 35.6h5.4"/>
        <path d="M46.4 37.4h8.6"/>
        <path d="M46.4 39.2h4"/>
        <path d="M52.8 39.2h3"/>
      </g>
      <circle cx="56.8" cy="35.2" r="0.8" fill="${C.hoodie}" opacity="${glow ? 1 : 0.4}"/>
      <path d="M43.8 44h16.4" stroke="${C.laptopShade}" stroke-width="1.2" stroke-linecap="round"/>
    </g>
    <g transform="rotate(${armSwing * -10} 41 31)">
      ${rounded(39.4, 29.6, 5.2, 10.8, 2.6, C.hoodie)}
      ${rounded(39.4, 29.6, 2, 9, 1, C.hoodieLight, 'opacity="0.8"')}
      <circle cx="42.2" cy="39.6" r="2.6" fill="${C.skin}"/>
      <circle cx="42.2" cy="39.6" r="2.6" fill="${C.skinLight}" opacity="0.35"/>
    </g>`
    }
  </g>`;
}

function cleanSvg(text) {
  return text.replace(/[ \t]+$/gm, "");
}

function spriteSheet(frames, name) {
  const width = frames.length * 64;
  const body = frames
    .map((frame, i) => `<g transform="translate(${i * 64} 0)">${character(frame)}</g>`)
    .join("");
  const svg = cleanSvg(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="64" viewBox="0 0 ${width} 64">${body}</svg>`,
  );
  fs.writeFileSync(path.join(spritesDir, name), svg);
  return svg;
}

const idleFrames = [
  { bob: 0, glow: true, swing: 0, armSwing: 0 },
  { bob: 0, glow: true, swing: 0, armSwing: 0 },
  { bob: -1, glow: true, swing: 0, armSwing: 0.4 },
  { bob: 0, blink: true, glow: false, swing: 0, armSwing: 0 },
];

const walkFrames = [
  { bob: 0, swing: 0, armSwing: 0 },
  { bob: -1, swing: 1, armSwing: 0.8 },
  { bob: 0, swing: 0.35, armSwing: 0.3 },
  { bob: 0, swing: 0, armSwing: 0 },
  { bob: -1, swing: -1, armSwing: -0.8 },
  { bob: 0, swing: -0.35, armSwing: -0.3 },
];

const jumpFrames = [
  { pose: "jump", bob: -2, swing: 0.7, armSwing: 0.5 },
  { pose: "jump", bob: -3, swing: -0.5, armSwing: -0.5 },
];

const fallFrames = [
  { pose: "fall", bob: -1, swing: 0.3, armSwing: 0.7 },
  { pose: "fall", bob: 0, swing: -0.2, armSwing: -0.6 },
];

const flyFrames = [
  { pose: "fly", bob: -1, swing: 0.6, armSwing: 0.7 },
  { pose: "fly", bob: -2, swing: 0.2, armSwing: 0 },
  { pose: "fly", bob: -1, swing: -0.4, armSwing: -0.6 },
  { pose: "fly", bob: -2, swing: 0.1, armSwing: 0 },
];

const climbFrames = [
  { pose: "climb", bob: 0, swing: 0.9, armSwing: 0.6 },
  { pose: "climb", bob: -1, swing: -0.9, armSwing: -0.6 },
];

spriteSheet(idleFrames, "hero-idle.svg");
spriteSheet(walkFrames, "hero-walk.svg");
spriteSheet(jumpFrames, "hero-jump.svg");
spriteSheet(fallFrames, "hero-fall.svg");
spriteSheet(flyFrames, "hero-fly.svg");
spriteSheet(climbFrames, "hero-climb.svg");

/* ---------------------------------- world --------------------------------- */

function svgDoc(width, height, body) {
  return cleanSvg(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${body}</svg>`,
  );
}

// Sun with a soft halo.
{
  const s = `
  <defs>
    <radialGradient id="halo">
      <stop offset="0" stop-color="#F2B544" stop-opacity="0.45"/>
      <stop offset="0.6" stop-color="#F2B544" stop-opacity="0.16"/>
      <stop offset="1" stop-color="#F2B544" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="core" cx="0.38" cy="0.34">
      <stop offset="0" stop-color="#FFE9A8"/>
      <stop offset="0.6" stop-color="#F2B544"/>
      <stop offset="1" stop-color="#E79A2E"/>
    </radialGradient>
  </defs>
  <circle cx="60" cy="60" r="58" fill="url(#halo)"/>
  <circle cx="60" cy="60" r="31" fill="url(#core)"/>
  <circle cx="49" cy="49" r="7" fill="#FFF7EA" opacity="0.35"/>`;
  fs.writeFileSync(path.join(worldDir, "sun.svg"), svgDoc(120, 120, s));
}

// Crescent moon.
{
  const s = `
  <defs>
    <radialGradient id="moonFill" cx="0.35" cy="0.3">
      <stop offset="0" stop-color="#FFFDF5"/>
      <stop offset="0.7" stop-color="#F1E9D8"/>
      <stop offset="1" stop-color="#D9D0BE"/>
    </radialGradient>
    <mask id="crescent">
      <rect width="120" height="120" fill="black"/>
      <circle cx="58" cy="60" r="32" fill="white"/>
      <circle cx="74" cy="50" r="28" fill="black"/>
    </mask>
  </defs>
  <circle cx="60" cy="60" r="45" fill="#FFF7EA" opacity="0.06"/>
  <g mask="url(#crescent)">
    <circle cx="58" cy="60" r="32" fill="url(#moonFill)"/>
    <circle cx="48" cy="50" r="5" fill="#D9D0BE" opacity="0.55"/>
    <circle cx="54" cy="72" r="4" fill="#D9D0BE" opacity="0.45"/>
    <circle cx="40" cy="66" r="3" fill="#D9D0BE" opacity="0.4"/>
    <circle cx="62" cy="40" r="3.4" fill="#D9D0BE" opacity="0.35"/>
  </g>`;
  fs.writeFileSync(path.join(worldDir, "moon.svg"), svgDoc(120, 120, s));
}

// Star field, seamless tile.
{
  const stars = [
    [18, 24, 1.5], [54, 78, 1.1], [92, 18, 1.2], [134, 54, 1.6], [176, 32, 1],
    [218, 88, 1.5], [30, 144, 1.1], [74, 188, 1.6], [122, 118, 1], [166, 168, 1.2],
    [206, 214, 1.4], [242, 136, 1], [12, 220, 1.2], [98, 238, 1], [152, 206, 1.3],
    [230, 20, 1.1], [44, 112, 0.7], [196, 114, 0.8], [110, 84, 0.7], [64, 224, 0.8],
    [8, 70, 0.7], [250, 178, 0.8], [140, 4, 0.8], [184, 246, 0.9],
  ];
  let s = "";
  for (const [x, y, r] of stars) {
    const fill = y % 3 === 0 ? "#F7D98B" : "#FFF7EA";
    s += `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" opacity="${(0.45 + (r % 1) * 0.4).toFixed(2)}"/>`;
  }
  s += `<path d="M56 128l1.6 4.4 4.4 1.6-4.4 1.6-1.6 4.4-1.6-4.4-4.4-1.6 4.4-1.6z" fill="#FFF7EA" opacity="0.85"/>`;
  s += `<path d="M214 60l1.3 3.5 3.5 1.3-3.5 1.3-1.3 3.5-1.3-3.5-3.5-1.3 3.5-1.3z" fill="#F7D98B" opacity="0.8"/>`;
  fs.writeFileSync(path.join(worldDir, "stars.svg"), svgDoc(256, 256, s));
}

// Soft layered clouds, seamless tile.
{
  function cloud(x, y, scale, opacity) {
    return `<g transform="translate(${x} ${y}) scale(${scale})" opacity="${opacity}">
      <ellipse cx="78" cy="58" rx="66" ry="22" fill="#E8F0F1" opacity="0.55"/>
      <ellipse cx="52" cy="42" rx="34" ry="21" fill="#FFF7EA"/>
      <ellipse cx="86" cy="32" rx="38" ry="27" fill="#FFFDF5"/>
      <ellipse cx="120" cy="46" rx="30" ry="19" fill="#FFF7EA"/>
      <ellipse cx="88" cy="52" rx="62" ry="16" fill="#FFF7EA"/>
      <ellipse cx="70" cy="28" rx="20" ry="12" fill="#FFFFFF" opacity="0.8"/>
    </g>`;
  }
  const s = `
  ${cloud(24, 26, 1.15, 0.95)}
  ${cloud(300, 92, 0.78, 0.85)}
  ${cloud(424, 18, 0.5, 0.7)}`;
  fs.writeFileSync(path.join(worldDir, "clouds.svg"), svgDoc(512, 192, s));
}

// Far mountains with a soft city silhouette.
{
  const s = `
  <defs>
    <linearGradient id="farBack" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#AFC3DC"/>
      <stop offset="1" stop-color="#8CA3C2"/>
    </linearGradient>
    <linearGradient id="farMid" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8DA0C4"/>
      <stop offset="1" stop-color="#6C7FA8"/>
    </linearGradient>
    <linearGradient id="farFront" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7183AC"/>
      <stop offset="1" stop-color="#55648F"/>
    </linearGradient>
    <linearGradient id="snow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="1" stop-color="#E4EDF7" stop-opacity="0.4"/>
    </linearGradient>
  </defs>

  <path d="M0 300 L0 246 Q70 214 138 236 Q196 254 246 214 Q318 158 388 218 Q452 272 512 234 Q576 194 640 226 Q706 260 764 212 Q826 160 896 218 Q958 268 1022 228 Q1092 186 1152 220 Q1178 234 1200 232 L1200 400 L0 400Z" fill="url(#farBack)" opacity="0.9"/>
  <path d="M196 238 Q246 182 292 214 Q330 240 360 228 L332 300 L212 300Z" fill="url(#snow)" opacity="0.55"/>

  <path d="M0 320 L0 276 Q84 236 156 268 Q224 298 286 258 Q360 210 432 266 Q504 322 578 272 Q648 226 716 268 Q790 312 862 260 Q934 208 1006 262 Q1076 314 1140 274 Q1178 250 1200 258 L1200 400 L0 400Z" fill="url(#farMid)"/>
  <path d="M286 258 Q330 222 366 246 Q342 256 320 276Z" fill="url(#snow)" opacity="0.4"/>
  <path d="M716 268 Q762 230 798 254 Q772 264 748 282Z" fill="url(#snow)" opacity="0.35"/>

  <path d="M0 350 L0 306 Q96 274 178 300 Q258 326 336 292 Q420 254 496 300 Q570 344 650 306 Q730 268 806 304 Q882 340 960 300 Q1042 258 1116 300 Q1160 324 1200 314 L1200 400 L0 400Z" fill="url(#farFront)"/>

  <g fill="#3E4875" opacity="0.82">
    <rect x="44" y="310" width="30" height="52" rx="4"/>
    <rect x="82" y="322" width="24" height="40" rx="3"/>
    <rect x="116" y="300" width="34" height="62" rx="4"/>
    <rect x="160" y="318" width="22" height="44" rx="3"/>
    <rect x="192" y="306" width="38" height="56" rx="4"/>
    <rect x="240" y="326" width="26" height="36" rx="3"/>
    <rect x="884" y="310" width="30" height="52" rx="4"/>
    <rect x="924" y="322" width="24" height="40" rx="3"/>
    <rect x="958" y="302" width="36" height="60" rx="4"/>
    <rect x="1004" y="320" width="24" height="42" rx="3"/>
    <rect x="1038" y="310" width="30" height="52" rx="4"/>
  </g>
  <g fill="#F7D98B" opacity="0.8">
    <circle cx="58" cy="324" r="1.6"/><circle cx="70" cy="340" r="1.4"/><circle cx="130" cy="316" r="1.6"/>
    <circle cx="142" cy="334" r="1.4"/><circle cx="208" cy="322" r="1.5"/><circle cx="222" cy="340" r="1.3"/>
    <circle cx="898" cy="326" r="1.5"/><circle cx="972" cy="318" r="1.6"/><circle cx="986" cy="336" r="1.4"/>
    <circle cx="1050" cy="324" r="1.5"/>
  </g>
  <rect x="0" y="352" width="1200" height="48" fill="#FFF7EA" opacity="0.16"/>`;
  fs.writeFileSync(path.join(worldDir, "mountains-far.svg"), svgDoc(1200, 400, s));
}

// Near hills with houses, trees, and a path.
{
  function tree(x, y, scale) {
    return `<g transform="translate(${x} ${y}) scale(${scale})">
      <rect x="11" y="18" width="4.6" height="24" rx="2.3" fill="#6B4B3A"/>
      <circle cx="13" cy="8" r="14" fill="#6E987B"/>
      <circle cx="4" cy="16" r="9" fill="#7BA889"/>
      <circle cx="22" cy="15" r="10" fill="#5E8970"/>
      <circle cx="8" cy="4" r="6" fill="#8FB79A" opacity="0.8"/>
    </g>`;
  }
  function house(x, y, roof) {
    return `<g transform="translate(${x} ${y})">
      <rect x="0" y="14" width="42" height="30" rx="4" fill="#FFF7EA"/>
      <rect x="0" y="14" width="42" height="30" rx="4" fill="none" stroke="#2C2440" stroke-opacity="0.12"/>
      <path d="M-4 16 L21 0 L46 16Z" fill="${roof}"/>
      <rect x="7" y="22" width="9" height="9" rx="2" fill="#F7D98B"/>
      <rect x="26" y="22" width="9" height="9" rx="2" fill="#F7D98B"/>
      <rect x="16" y="34" width="10" height="10" rx="2.5" fill="#8A654A"/>
    </g>`;
  }

  const s = `
  <defs>
    <linearGradient id="hillBack" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#A9C7A9"/>
      <stop offset="1" stop-color="#7BA889"/>
    </linearGradient>
    <linearGradient id="hillFront" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8FB79A"/>
      <stop offset="1" stop-color="#5E8970"/>
    </linearGradient>
  </defs>

  <path d="M0 262 L0 224 Q90 188 180 216 Q270 244 350 210 Q446 170 532 214 Q620 258 708 218 Q796 178 884 216 Q972 254 1060 214 Q1128 184 1200 202 L1200 320 L0 320Z" fill="url(#hillBack)"/>

  ${house(62, 206, "#C9586F")}
  ${house(296, 222, "#D9825F")}
  ${house(1002, 202, "#C9586F")}
  ${house(846, 232, "#D9825F")}

  ${tree(374, 204, 1.25)}
  ${tree(914, 214, 0.95)}
  ${tree(1140, 196, 1.35)}
  ${tree(520, 228, 0.7)}
  ${tree(180, 236, 0.65)}

  <path d="M614 320 Q660 292 688 264 Q712 240 758 238" fill="none" stroke="#D8C3A2" stroke-width="20" stroke-linecap="round" opacity="0.9"/>
  <path d="M614 320 Q660 292 688 264 Q712 240 758 238" fill="none" stroke="#EAD9BC" stroke-width="12" stroke-linecap="round" stroke-dasharray="10 8"/>

  <path d="M0 290 Q120 264 240 284 Q360 304 480 282 Q600 260 720 280 Q840 300 960 280 Q1080 260 1200 278 L1200 320 L0 320Z" fill="url(#hillFront)"/>

  <g fill="#5E8970" opacity="0.55">
    <circle cx="48" cy="274" r="9"/><circle cx="64" cy="280" r="6"/>
    <circle cx="1080" cy="286" r="10"/><circle cx="1100" cy="292" r="6"/>
    <circle cx="640" cy="290" r="7"/><circle cx="700" cy="296" r="5"/>
  </g>
  <g stroke="#4F7C5D" stroke-width="1.6" stroke-linecap="round" opacity="0.55">
    <path d="M180 292v6M186 290v8M192 293v5"/>
    <path d="M780 300v5M786 298v7M792 301v4"/>
    <path d="M1024 294v6M1030 292v8M1036 295v5"/>
  </g>`;
  fs.writeFileSync(path.join(worldDir, "hills-near.svg"), svgDoc(1200, 320, s));
}

// Ground strip that tiles seamlessly.
{
  const W = 480;
  const H = 160;
  let tufts = "";
  for (let x = 14; x < W; x += 46) {
    tufts += `<path d="M${x} 18c-1-5 0-8 2-10M${x + 4} 18c0-5 1-8 4-9M${x + 8} 18c1-4 3-6 5-7" stroke="#4F7C5D" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.7"/>`;
  }
  const s = `
  <defs>
    <linearGradient id="grass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#9CC2A4"/>
      <stop offset="0.5" stop-color="#7BA889"/>
      <stop offset="1" stop-color="#5E8970"/>
    </linearGradient>
    <linearGradient id="soil" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#6B4B3A"/>
      <stop offset="1" stop-color="#4A3428"/>
    </linearGradient>
  </defs>

  <path d="M0 12 Q40 4 80 10 T160 10 T240 12 T320 9 T400 12 T480 10 L480 160 L0 160Z" fill="url(#grass)"/>
  <path d="M0 22 Q60 16 120 22 T240 22 T360 24 T480 20 L480 46 L0 46Z" fill="#5E8970" opacity="0.7"/>
  <path d="M0 40 Q48 34 96 40 T192 40 T288 42 T384 38 T480 40 L480 160 L0 160Z" fill="url(#soil)"/>
  ${tufts}
  <g fill="#8A654A" opacity="0.45">
    <ellipse cx="96" cy="68" rx="8" ry="3"/>
    <ellipse cx="214" cy="92" rx="11" ry="3.5"/>
    <ellipse cx="342" cy="60" rx="6" ry="2.4"/>
    <ellipse cx="416" cy="114" rx="9" ry="3"/>
  </g>
  <g stroke="#3F2C22" stroke-width="2" stroke-linecap="round" opacity="0.28">
    <path d="M142 84c8 6 18 8 28 6"/>
    <path d="M270 120c10-5 18-4 26 2"/>
    <path d="M58 132c7-3 14-2 20 3"/>
  </g>
  <g fill="#F2B544" opacity="0.65">
    <circle cx="128" cy="34" r="2"/><circle cx="246" cy="30" r="2.2"/><circle cx="366" cy="32" r="1.8"/>
  </g>`;
  fs.writeFileSync(path.join(worldDir, "ground.svg"), svgDoc(W, H, s));
}

/* ---------------------------------- props --------------------------------- */

// Hot-air balloon used while the character flies over the night hills.
{
  const s = `
  <defs>
    <linearGradient id="env" x1="0" y1="0" x2="0.5" y2="1">
      <stop offset="0" stop-color="#E98293"/>
      <stop offset="0.55" stop-color="#C9586F"/>
      <stop offset="1" stop-color="#A8445A"/>
    </linearGradient>
    <linearGradient id="envCream" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFF7EA"/>
      <stop offset="1" stop-color="#F2DFC2"/>
    </linearGradient>
    <linearGradient id="basket" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#B98A5E"/>
      <stop offset="1" stop-color="#8A654A"/>
    </linearGradient>
  </defs>
  <path d="M60 6c30 0 48 24 48 54 0 28-14 46-30 64H42C26 106 12 88 12 60 12 30 30 6 60 6z" fill="url(#env)"/>
  <path d="M60 6c10 0 18 24 18 54 0 26-6 46-12 64H54c-6-18-12-38-12-64C42 30 50 6 60 6z" fill="url(#envCream)" opacity="0.92"/>
  <path d="M42 22c-8 10-12 24-12 38" fill="none" stroke="#FFF7EA" stroke-width="4" stroke-linecap="round" opacity="0.35"/>
  <path d="M42 124l-8 18M78 124l8 18" stroke="#6B4B3A" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M28 142h64l-6 22c-1 4-5 7-9 7H43c-4 0-8-3-9-7z" fill="url(#basket)"/>
  <path d="M30 148h60M32 158h56" stroke="#5B3E2E" stroke-width="2" opacity="0.55"/>
  <path d="M60 6v122" stroke="#A8445A" stroke-width="1.4" opacity="0.35"/>
  <path d="M26 34c10 8 58 8 68 0" fill="none" stroke="#FFF7EA" stroke-width="2" opacity="0.4"/>
  <circle cx="60" cy="10" r="3" fill="#F2B544"/>
  <path d="M60 10c6-6 12-6 18-2" fill="none" stroke="#C9586F" stroke-width="2" stroke-linecap="round"/>`;
  fs.writeFileSync(path.join(worldDir, "balloon.svg"), svgDoc(120, 180, s));
}

// Treehouse scene for the Skills chapter.
{
  const s = `
  <defs>
    <linearGradient id="trunk" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#8A654A"/>
      <stop offset="0.55" stop-color="#6B4B3A"/>
      <stop offset="1" stop-color="#513729"/>
    </linearGradient>
    <linearGradient id="leafA" x1="0" y1="0" x2="0.4" y2="1">
      <stop offset="0" stop-color="#A9C7A9"/>
      <stop offset="1" stop-color="#6E987B"/>
    </linearGradient>
    <linearGradient id="leafB" x1="0" y1="0" x2="0.4" y2="1">
      <stop offset="0" stop-color="#8FB79A"/>
      <stop offset="1" stop-color="#4F7C5D"/>
    </linearGradient>
  </defs>

  <path d="M142 640c6-70 2-130 10-186 8-58 26-94 44-126l18 12c-16 34-30 70-36 118-6 48-2 112-8 182z" fill="url(#trunk)"/>
  <path d="M168 382c-30-16-52-8-78-26" fill="none" stroke="url(#trunk)" stroke-width="16" stroke-linecap="round"/>
  <path d="M186 346c26-18 54-18 84-38" fill="none" stroke="url(#trunk)" stroke-width="12" stroke-linecap="round"/>

  <g fill="url(#leafA)">
    <circle cx="96" cy="168" r="64"/>
    <circle cx="188" cy="112" r="74"/>
    <circle cx="248" cy="182" r="58"/>
    <circle cx="158" cy="206" r="66"/>
  </g>
  <g fill="url(#leafB)" opacity="0.9">
    <circle cx="122" cy="122" r="38"/>
    <circle cx="204" cy="172" r="44"/>
    <circle cx="74" cy="206" r="30"/>
  </g>
  <g fill="#C3DCC4" opacity="0.6">
    <circle cx="94" cy="134" r="20"/>
    <circle cx="174" cy="86" r="24"/>
    <circle cx="236" cy="152" r="17"/>
  </g>

  <path d="M18 454c30-14 62-16 148-16h132c14 0 22 8 22 16s-8 14-22 14H166c-84 0-118-2-148-14z" fill="#6B4B3A"/>
  <path d="M32 444c28-8 58-10 132-10h128c10 0 16 5 16 10" fill="none" stroke="#8A654A" stroke-width="6" stroke-linecap="round" opacity="0.7"/>
  <g fill="#8FB79A">
    <ellipse cx="230" cy="440" rx="26" ry="12"/>
    <ellipse cx="62" cy="445" rx="20" ry="10"/>
  </g>
  <path d="M292 438c10-2 18-8 22-16" fill="none" stroke="#4F7C5D" stroke-width="4" stroke-linecap="round"/>

  <g stroke="#8A654A" stroke-width="7" stroke-linecap="round">
    <path d="M176 640V454"/>
    <path d="M210 640V454"/>
  </g>
  <g stroke="#B98A5E" stroke-width="5" stroke-linecap="round">
    <path d="M178 620h30M178 596h30M178 572h30M178 548h30M178 524h30M178 500h30M178 476h30"/>
  </g>

  <g fill="#F2B544">
    <circle cx="58" cy="500" r="4"/>
    <circle cx="76" cy="512" r="3"/>
    <circle cx="274" cy="486" r="3.5"/>
  </g>
  <g stroke="#4F7C5D" stroke-width="3" stroke-linecap="round" opacity="0.8">
    <path d="M44 570v12M52 568v14M60 572v10"/>
    <path d="M258 560v12M266 557v15M274 562v10"/>
  </g>
  <g fill="#C9586F" opacity="0.9">
    <circle cx="48" cy="556" r="5"/>
    <circle cx="268" cy="546" r="5"/>
  </g>`;
  fs.writeFileSync(path.join(worldDir, "tree-scene.svg"), svgDoc(320, 640, s));
}

// Cutaway studio for the Experience chapter.
{
  const s = `
  <defs>
    <linearGradient id="studioWall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFF7EA"/>
      <stop offset="1" stop-color="#F0DCBE"/>
    </linearGradient>
    <linearGradient id="studioRoof" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#D9825F"/>
      <stop offset="1" stop-color="#C9586F"/>
    </linearGradient>
  </defs>

  <path d="M18 112 180 44l162 68z" fill="url(#studioRoof)"/>
  <path d="M18 112h324" stroke="#2C2440" stroke-opacity="0.12" stroke-width="3"/>
  <rect x="30" y="110" width="300" height="530" rx="8" fill="url(#studioWall)" stroke="#2C2440" stroke-opacity="0.14" stroke-width="3"/>
  <rect x="48" y="128" width="264" height="494" rx="4" fill="#FBF0DD"/>

  <g fill="#E2C9A4" stroke="#2C2440" stroke-opacity="0.08">
    <rect x="30" y="462" width="300" height="14" rx="4"/>
    <rect x="30" y="332" width="300" height="14" rx="4"/>
    <rect x="30" y="232" width="300" height="14" rx="4"/>
  </g>

  <g>
    <rect x="236" y="392" width="66" height="52" rx="6" fill="#463A63"/>
    <rect x="242" y="398" width="54" height="34" rx="3" fill="#7BA889" opacity="0.8"/>
    <rect x="222" y="444" width="94" height="10" rx="4" fill="#8A654A"/>
    <rect x="252" y="154" width="36" height="58" rx="4" fill="#C9586F" opacity="0.85"/>
    <rect x="258" y="164" width="24" height="16" rx="2" fill="#FFF7EA" opacity="0.85"/>
    <rect x="258" y="186" width="24" height="4" rx="2" fill="#FFF7EA" opacity="0.6"/>
    <rect x="258" y="194" width="16" height="4" rx="2" fill="#FFF7EA" opacity="0.6"/>
  </g>

  <g fill="#F2B544">
    <rect x="64" y="262" width="58" height="44" rx="4" opacity="0.85"/>
    <rect x="64" y="366" width="58" height="44" rx="4" opacity="0.75"/>
    <rect x="64" y="492" width="58" height="44" rx="4" opacity="0.85"/>
  </g>
  <g fill="#463A63" opacity="0.6">
    <rect x="70" y="270" width="46" height="4" rx="2"/>
    <rect x="70" y="280" width="34" height="4" rx="2"/>
    <rect x="70" y="374" width="46" height="4" rx="2"/>
    <rect x="70" y="384" width="28" height="4" rx="2"/>
    <rect x="70" y="500" width="46" height="4" rx="2"/>
    <rect x="70" y="510" width="32" height="4" rx="2"/>
  </g>

  <g stroke="#B98A5E" stroke-width="7" stroke-linecap="round">
    <path d="M94 640V236"/>
    <path d="M126 640V236"/>
  </g>
  <g stroke="#8A654A" stroke-width="4" stroke-linecap="round">
    <path d="M96 622h27M96 600h27M96 578h27M96 556h27M96 534h27M96 512h27M96 490h27M96 468h27M96 446h27M96 424h27M96 402h27M96 380h27M96 358h27M96 336h27M96 314h27M96 292h27M96 270h27M96 248h27"/>
  </g>

  <g>
    <path d="M158 140v18" stroke="#2C2440" stroke-width="2.5"/>
    <path d="M144 158h28l-5 14h-18z" fill="#F2B544"/>
    <circle cx="158" cy="176" r="4" fill="#FFF7EA"/>
  </g>

  <g stroke="#2C2440" stroke-width="2" opacity="0.18" fill="none">
    <path d="M180 200c14 4 28 4 42 0M180 300c14 4 28 4 42 0M180 430c14 4 28 4 42 0"/>
  </g>

  <path d="M30 640V110" stroke="#2C2440" stroke-opacity="0.18" stroke-width="3"/>
  <path d="M330 640V110" stroke="#2C2440" stroke-opacity="0.18" stroke-width="3"/>
  <g fill="#7BA889">
    <circle cx="46" cy="98" r="14"/>
    <circle cx="66" cy="88" r="12"/>
    <circle cx="292" cy="92" r="16"/>
    <circle cx="314" cy="104" r="11"/>
  </g>`;
  fs.writeFileSync(path.join(worldDir, "studio-scene.svg"), svgDoc(360, 680, s));
}

// Night hill for the Achievements chapter.
{
  const s = `
  <defs>
    <linearGradient id="nightHill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7F9C86"/>
      <stop offset="1" stop-color="#4F7C5D"/>
    </linearGradient>
    <linearGradient id="nightHillBack" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#A9C7A9"/>
      <stop offset="1" stop-color="#6E987B"/>
    </linearGradient>
  </defs>
  <path d="M0 300V216c52-34 104-38 154-16 42-46 104-62 158-28 52 32 96 30 148 8v120z" fill="url(#nightHillBack)" opacity="0.75"/>
  <path d="M0 300V246c46-30 92-38 136-22 40-44 96-64 150-34 50 28 96 30 174 10v100z" fill="url(#nightHill)"/>
  <path d="M6 292c52-62 102-92 154-86 48 6 82 40 122 46" fill="none" stroke="#F2DFC2" stroke-width="4" stroke-dasharray="2 12" stroke-linecap="round" opacity="0.75"/>
  <g fill="#6E987B">
    <circle cx="62" cy="232" r="22"/>
    <circle cx="86" cy="222" r="16"/>
    <rect x="72" y="244" width="8" height="26" rx="4" fill="#6B4B3A"/>
    <circle cx="356" cy="240" r="20"/>
    <circle cx="378" cy="230" r="14"/>
    <rect x="366" y="250" width="8" height="24" rx="4" fill="#6B4B3A"/>
  </g>
  <g>
    <rect x="238" y="150" width="5" height="76" rx="2.5" fill="#8A654A"/>
    <path d="M202 226l40-72 40 72z" fill="#C9586F" opacity="0.9"/>
    <path d="M242 154v72" stroke="#FFF7EA" stroke-width="3" opacity="0.55"/>
    <circle cx="242" cy="142" r="5" fill="#F2B544"/>
  </g>
  <g fill="#F2B544" opacity="0.9">
    <circle cx="140" cy="198" r="4"/>
    <circle cx="182" cy="162" r="3"/>
    <circle cx="302" cy="180" r="3.5"/>
    <circle cx="332" cy="204" r="3"/>
  </g>
  <g stroke="#4F7C5D" stroke-width="3" stroke-linecap="round" opacity="0.7">
    <path d="M46 270v14M54 268v16M62 272v12"/>
    <path d="M404 274v12M412 271v15M420 275v10"/>
  </g>`;
  fs.writeFileSync(path.join(worldDir, "hill-scene.svg"), svgDoc(460, 300, s));
}

// Final lookout cabin for the Contact chapter.
{
  const s = `
  <defs>
    <linearGradient id="lookWall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFF7EA"/>
      <stop offset="1" stop-color="#F0DCBE"/>
    </linearGradient>
    <linearGradient id="lookRoof" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#D9825F"/>
      <stop offset="1" stop-color="#B0475C"/>
    </linearGradient>
    <linearGradient id="lookHill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#A9C7A9"/>
      <stop offset="1" stop-color="#6E987B"/>
    </linearGradient>
  </defs>
  <path d="M0 320V252c52-38 112-46 172-26 66-34 146-24 212 12 28 16 58 18 96 8v74z" fill="url(#lookHill)"/>
  <g>
    <rect x="238" y="158" width="118" height="92" rx="7" fill="url(#lookWall)" stroke="#2C2440" stroke-opacity="0.14" stroke-width="3"/>
    <path d="M226 162l70-54 72 54z" fill="url(#lookRoof)"/>
    <rect x="270" y="186" width="36" height="32" rx="3" fill="#F2B544"/>
    <path d="M288 186v32M270 202h36" stroke="#2C2440" stroke-width="2" opacity="0.2"/>
    <rect x="320" y="184" width="20" height="52" rx="8" fill="#2C2440"/>
    <circle cx="334" cy="210" r="2.2" fill="#F2B544"/>
    <path d="M292 158v-24" stroke="#2C2440" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M294 136c10-8 20-6 28 2l-30 8z" fill="#C9586F"/>
  </g>
  <g>
    <rect x="118" y="236" width="14" height="48" rx="5" fill="#8A654A"/>
    <rect x="104" y="220" width="42" height="26" rx="4" fill="#C9586F"/>
    <path d="M110 226h30M110 234h20" stroke="#FFF7EA" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>
    <path d="M96 268h58" stroke="#6B4B3A" stroke-width="6" stroke-linecap="round"/>
  </g>
  <g stroke="#6B4B3A" stroke-width="5" stroke-linecap="round">
    <path d="M36 284v-50M204 288v-38"/>
    <path d="M20 258h184M192 266h52"/>
  </g>
  <g fill="#F2B544" opacity="0.9">
    <circle cx="78" cy="240" r="5"/>
    <circle cx="174" cy="246" r="4"/>
    <circle cx="244" cy="132" r="4"/>
  </g>
  <g stroke="#4F7C5D" stroke-width="3" stroke-linecap="round" opacity="0.75">
    <path d="M52 290v14M60 287v17M68 292v12"/>
    <path d="M366 278v14M374 275v17M382 280v12"/>
  </g>
  <circle cx="122" cy="94" r="20" fill="#F2B544" opacity="0.35"/>`;
  fs.writeFileSync(path.join(worldDir, "lookout-scene.svg"), svgDoc(420, 320, s));
}

// Garden path for the Intro chapter.
{
  const s = `
  <defs>
    <linearGradient id="gardenHedge" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#9BBE9F"/>
      <stop offset="1" stop-color="#5F8A6E"/>
    </linearGradient>
    <linearGradient id="gardenTree" x1="0" y1="0" x2="0.4" y2="1">
      <stop offset="0" stop-color="#A9C7A9"/>
      <stop offset="1" stop-color="#6E987B"/>
    </linearGradient>
  </defs>

  <g fill="#B7D0B2" opacity="0.72">
    <circle cx="36" cy="154" r="34"/>
    <circle cx="104" cy="146" r="44"/>
    <circle cx="184" cy="150" r="38"/>
    <circle cx="262" cy="144" r="46"/>
    <circle cx="330" cy="152" r="34"/>
  </g>

  <g stroke="#FFF7EA" stroke-width="8" stroke-linecap="round">
    <path d="M-2 152h364"/>
    <path d="M-2 170h364"/>
  </g>
  <g fill="#FFF7EA" stroke="#2C2440" stroke-opacity="0.14" stroke-width="2">
    <path d="M-4 146h11v52H-4zM36 146h11v52H36zM76 146h11v52H76zM116 146h11v52h-11zM156 146h11v52h-11zM196 146h11v52h-11zM236 146h11v52h-11zM276 146h11v52h-11zM316 146h11v52h-11zM356 146h11v52h-11z"/>
    <path d="M-6 136l8-12 8 12zM34 136l8-12 8 12zM74 136l8-12 8 12zM114 136l8-12 8 12zM154 136l8-12 8 12zM194 136l8-12 8 12zM234 136l8-12 8 12zM274 136l8-12 8 12zM314 136l8-12 8 12zM354 136l8-12 8 12z"/>
  </g>

  <path d="M0 260v-54c18-16 42-20 66-12 18-18 48-22 70-6 20-14 46-12 62 6 24-16 56-14 74 6 24-12 52-8 68 10v50z" fill="url(#gardenHedge)"/>
  <g fill="#4F7C5D" opacity="0.7">
    <circle cx="22" cy="216" r="18"/>
    <circle cx="92" cy="222" r="22"/>
    <circle cx="166" cy="214" r="19"/>
    <circle cx="238" cy="224" r="24"/>
    <circle cx="310" cy="216" r="18"/>
  </g>
  <g fill="#C3DCC4" opacity="0.55">
    <circle cx="52" cy="202" r="10"/>
    <circle cx="132" cy="196" r="12"/>
    <circle cx="206" cy="204" r="9"/>
    <circle cx="282" cy="198" r="11"/>
  </g>

  <g>
    <path d="M296 260c2-36 0-62 4-88 4-28 14-44 24-58l11 8c-9 16-17 32-19 56-3 24-2 56-4 82z" fill="#8A654A"/>
    <g fill="url(#gardenTree)">
      <circle cx="322" cy="92" r="34"/>
      <circle cx="356" cy="112" r="26"/>
      <circle cx="292" cy="116" r="25"/>
    </g>
    <g fill="#C3DCC4" opacity="0.55">
      <circle cx="314" cy="80" r="12"/>
      <circle cx="350" cy="102" r="9"/>
      <circle cx="284" cy="108" r="8"/>
    </g>
  </g>

  <g fill="#F2B544">
    <circle cx="42" cy="234" r="5"/>
    <circle cx="58" cy="228" r="3.5"/>
    <circle cx="126" cy="236" r="4.5"/>
    <circle cx="150" cy="230" r="3.5"/>
    <circle cx="214" cy="234" r="5"/>
    <circle cx="238" cy="228" r="3.5"/>
  </g>
  <g fill="#C9586F">
    <circle cx="74" cy="238" r="4"/>
    <circle cx="172" cy="232" r="4"/>
    <circle cx="260" cy="236" r="4"/>
  </g>
  <g stroke="#4F7C5D" stroke-width="2.5" stroke-linecap="round" opacity="0.8">
    <path d="M42 240v9M126 242v8M214 240v9"/>
  </g>

  <g stroke="#2C2440" stroke-width="2" fill="none" opacity="0.45" stroke-linecap="round">
    <path d="M72 78c8-12 18-12 24 0 6-12 16-12 24 0"/>
  </g>
  <circle cx="84" cy="76" r="3" fill="#C9586F" opacity="0.7"/>
  <circle cx="108" cy="76" r="3" fill="#F2B544" opacity="0.8"/>`;
  fs.writeFileSync(path.join(worldDir, "garden-scene.svg"), svgDoc(360, 260, s));
}

// Gallery alley for the Projects chapter.
{
  const s = `
  <defs>
    <linearGradient id="galleryStone" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#F3E4CB"/>
      <stop offset="0.5" stop-color="#FFF7EA"/>
      <stop offset="1" stop-color="#EBD6B4"/>
    </linearGradient>
    <linearGradient id="galleryArt" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#C9586F"/>
      <stop offset="1" stop-color="#7B5AA6"/>
    </linearGradient>
  </defs>

  <path d="M0 610V330A220 220 0 0 1 440 330V610" fill="none" stroke="url(#galleryStone)" stroke-width="28"/>
  <path d="M22 610V332A198 198 0 0 1 418 332V610" fill="none" stroke="#2C2440" stroke-opacity="0.14" stroke-width="3"/>
  <path d="M-12 610V330A232 232 0 0 1 220 98A232 232 0 0 1 452 330V610" fill="none" stroke="#2C2440" stroke-opacity="0.08" stroke-width="2"/>

  <g fill="#FFF7EA" stroke="#2C2440" stroke-opacity="0.12" stroke-width="2">
    <rect x="-6" y="300" width="34" height="310" rx="8"/>
    <rect x="412" y="300" width="34" height="310" rx="8"/>
  </g>
  <g stroke="#2C2440" stroke-opacity="0.1" stroke-width="2">
    <path d="M-2 350h26M-2 392h26M-2 434h26M-2 476h26M-2 518h26M-2 560h26"/>
    <path d="M416 350h26M416 392h26M416 434h26M416 476h26M416 518h26M416 560h26"/>
  </g>

  <path d="M-2 214C96 262 344 262 442 214" fill="none" stroke="#2C2440" stroke-opacity="0.24" stroke-width="2.5"/>
  <g fill="#F2B544">
    <circle cx="58" cy="238" r="7"/>
    <circle cx="146" cy="250" r="7"/>
    <circle cx="234" cy="252" r="7"/>
    <circle cx="322" cy="248" r="7"/>
    <circle cx="404" cy="232" r="7"/>
  </g>
  <g fill="#FFF7EA" opacity="0.75">
    <circle cx="56" cy="235" r="2.4"/>
    <circle cx="144" cy="247" r="2.4"/>
    <circle cx="232" cy="249" r="2.4"/>
    <circle cx="320" cy="245" r="2.4"/>
    <circle cx="402" cy="229" r="2.4"/>
  </g>

  <g>
    <path d="M116 250v42M296 250v42" stroke="#2C2440" stroke-opacity="0.28" stroke-width="2"/>
    <rect x="58" y="292" width="116" height="132" rx="5" fill="#FFF7EA" stroke="#2C2440" stroke-opacity="0.2" stroke-width="4"/>
    <rect x="70" y="304" width="92" height="108" rx="2" fill="url(#galleryArt)" opacity="0.72"/>
    <circle cx="104" cy="338" r="18" fill="#F2B544" opacity="0.9"/>
    <path d="M70 396l30-30 26 24 20-14 16 20v12H70z" fill="#6E987B" opacity="0.9"/>
    <path d="M96 292v-16M176 292v-16" stroke="#2C2440" stroke-opacity="0.2" stroke-width="2"/>
  </g>
  <g>
    <rect x="272" y="310" width="98" height="112" rx="5" fill="#FFF7EA" stroke="#2C2440" stroke-opacity="0.2" stroke-width="4"/>
    <rect x="282" y="320" width="78" height="92" rx="2" fill="#7BA889" opacity="0.55"/>
    <path d="M286 384c18-22 30-24 44-8 10-12 20-12 30 0v36h-74z" fill="#2C2440" opacity="0.5"/>
    <circle cx="344" cy="338" r="10" fill="#FFF7EA" opacity="0.8"/>
  </g>

  <g>
    <rect x="44" y="498" width="122" height="12" rx="5" fill="#8A654A"/>
    <path d="M54 510v52M156 510v52M54 534h102" stroke="#6B4B3A" stroke-width="7" stroke-linecap="round"/>
    <path d="M66 498v-24M144 498v-24" stroke="#6B4B3A" stroke-width="5" stroke-linecap="round"/>
  </g>
  <g>
    <path d="M330 560v-52" stroke="#6B4B3A" stroke-width="6" stroke-linecap="round"/>
    <path d="M330 520c-22-16-38-6-38 6 10 10 26 10 38 2M330 530c18-18 36-10 38 2-8 12-24 14-38 6" fill="#6E987B"/>
    <path d="M310 560h42l-6 34h-30z" fill="#C9586F"/>
  </g>

  <g fill="#F2B544" opacity="0.85">
    <circle cx="220" cy="570" r="4"/>
    <circle cx="240" cy="562" r="3"/>
  </g>
  <g stroke="#4F7C5D" stroke-width="2.5" stroke-linecap="round" opacity="0.7">
    <path d="M206 610v-28M214 610v-36M222 610v-26"/>
  </g>`;
  fs.writeFileSync(path.join(worldDir, "gallery-scene.svg"), svgDoc(440, 620, s));
}

/* ---------------------------------- icon ---------------------------------- */

const icon = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
  <defs>
    <linearGradient id="iconBg" x1="0" y1="0" x2="0.4" y2="1">
      <stop offset="0" stop-color="#FFF7EA"/>
      <stop offset="1" stop-color="#F2DFC2"/>
    </linearGradient>
    <linearGradient id="iconHill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#9CC2A4"/>
      <stop offset="1" stop-color="#5E8970"/>
    </linearGradient>
  </defs>
  <rect width="64" height="64" rx="15" fill="url(#iconBg)"/>
  <circle cx="47" cy="17" r="8" fill="#F2B544"/>
  <circle cx="47" cy="17" r="12" fill="#F2B544" opacity="0.18"/>
  <path d="M0 46 Q16 36 32 44 Q48 52 64 42 L64 64 L0 64Z" fill="url(#iconHill)"/>
  <rect x="13" y="23" width="38" height="25" rx="6" fill="#2C2440"/>
  <rect x="17" y="27" width="30" height="16" rx="3" fill="#F6E8CF"/>
  <path d="M21 31h11M21 35h17M21 39h7" stroke="#2C2440" stroke-width="2" stroke-linecap="round" opacity="0.8"/>
  <circle cx="42" cy="39" r="2.2" fill="#C9586F"/>
  <rect x="10" y="46" width="44" height="5" rx="2.5" fill="#463A63"/>
  <circle cx="54" cy="49" r="1.3" fill="#FFF7EA" opacity="0.7"/>
</svg>`;
fs.writeFileSync(path.join(publicDir, "icon.svg"), icon);

/* ---------------------------------- OG ------------------------------------ */

const ogCharacter = character({ bob: 0, glow: true, swing: 0, armSwing: 0 });
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#CDE6EF"/>
      <stop offset="0.55" stop-color="#EAF0DF"/>
      <stop offset="1" stop-color="#FFF7EA"/>
    </linearGradient>
    <linearGradient id="ogHill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#9CC2A4"/>
      <stop offset="1" stop-color="#5E8970"/>
    </linearGradient>
    <linearGradient id="ogHillBack" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#B9D2B8"/>
      <stop offset="1" stop-color="#8FB79A"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#sky)"/>
  <circle cx="1010" cy="112" r="54" fill="#F2B544"/>
  <circle cx="1010" cy="112" r="86" fill="#F2B544" opacity="0.16"/>
  <circle cx="1010" cy="112" r="120" fill="#F2B544" opacity="0.08"/>

  <path d="M0 512 Q150 448 300 494 Q450 540 600 492 Q750 444 900 488 Q1050 532 1200 482 L1200 630 L0 630Z" fill="url(#ogHillBack)"/>
  <path d="M0 552 Q160 506 320 542 Q480 578 640 544 Q800 510 960 546 Q1080 572 1200 540 L1200 630 L0 630Z" fill="url(#ogHill)"/>

  <text x="76" y="104" font-family="Helvetica, Arial, sans-serif" font-size="17" font-weight="700" letter-spacing="4" fill="#4F7C5D">INTERACTIVE RÉSUMÉ</text>
  <text x="72" y="214" font-family="Georgia, 'Times New Roman', serif" font-size="92" font-weight="700" fill="#2C2440">Lucky</text>
  <text x="72" y="306" font-family="Georgia, 'Times New Roman', serif" font-size="92" font-weight="700" fill="#2C2440">Immanuel</text>
  <text x="72" y="398" font-family="Georgia, 'Times New Roman', serif" font-size="92" font-style="italic" font-weight="700" fill="#C9586F">Sitanggang</text>

  <text x="76" y="452" font-family="Helvetica, Arial, sans-serif" font-size="24" font-weight="700" fill="#2C2440">Software Engineer · AI &amp; Full-stack</text>
  <text x="76" y="486" font-family="Helvetica, Arial, sans-serif" font-size="19" fill="#463A63">Accessible apps, computer vision, and thoughtful web systems.</text>

  <g font-family="Helvetica, Arial, sans-serif" font-size="17" font-weight="700">
    <rect x="76" y="516" width="112" height="42" rx="21" fill="#2C2440"/>
    <text x="98" y="543" fill="#FFF7EA">3.77 GPA</text>
    <rect x="200" y="516" width="126" height="42" rx="21" fill="#FFF7EA" stroke="#2C2440" stroke-opacity="0.16"/>
    <text x="222" y="543" fill="#2C2440">6 featured</text>
    <rect x="338" y="516" width="132" height="42" rx="21" fill="#FFF7EA" stroke="#2C2440" stroke-opacity="0.16"/>
    <text x="360" y="543" fill="#2C2440">28 projects</text>
  </g>

  <g transform="translate(790 190) scale(4.6)">${ogCharacter}</g>

  <g transform="translate(812 486)">
    <rect x="0" y="0" width="312" height="74" rx="18" fill="#FFF7EA" opacity="0.94"/>
    <text x="24" y="32" font-family="Helvetica, Arial, sans-serif" font-size="15" font-weight="700" letter-spacing="2" fill="#C9586F">LUCKY.</text>
    <text x="24" y="56" font-family="Helvetica, Arial, sans-serif" font-size="16" fill="#2C2440">luckystg.vercel.app</text>
  </g>
</svg>`;

await sharp(Buffer.from(og)).png().toFile(path.join(publicDir, "og-image.png"));
console.log("Generated smooth sprites, world artwork, icon, and og-image.png");
