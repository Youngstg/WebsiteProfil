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

function leg(side, swing) {
  const hipX = side === "left" ? 26.5 : 36.5;
  const shoeX = side === "left" ? 23.4 : 33.4;
  return `<g transform="rotate(${swing} ${hipX} 41)">
    ${rounded(hipX - 2.6, 40, 5.2, 14, 2.6, C.pants)}
    ${rounded(hipX - 1.4, 42, 1.8, 9, 0.9, C.pantsShade, 'opacity="0.55"')}
    ${rounded(shoeX, 52.4, 9.4, 4.8, 2.4, C.shoe)}
    ${rounded(shoeX, 55.2, 9.4, 2, 1, C.shoeSole)}
  </g>`;
}

function character({ bob = 0, blink = false, glow = true, swing = 0, armSwing = 0 }) {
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
    ${leg("left", swing * 13)}
    ${leg("right", -swing * 13)}
  </g>

  <g transform="translate(0 ${bob})">
    <!-- back arm -->
    <g transform="rotate(${armSwing * -14} 24 31)">
      ${rounded(21.2, 30, 5, 13, 2.5, C.hoodieShade)}
      <circle cx="23.6" cy="43.6" r="2.7" fill="${C.skinShade}"/>
    </g>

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
    <g transform="rotate(-3 48 40)">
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
    </g>
  </g>`;
}

function spriteSheet(frames, name) {
  const width = frames.length * 64;
  const body = frames
    .map((frame, i) => `<g transform="translate(${i * 64} 0)">${character(frame)}</g>`)
    .join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="64" viewBox="0 0 ${width} 64">${body}</svg>`;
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

spriteSheet(idleFrames, "hero-idle.svg");
spriteSheet(walkFrames, "hero-walk.svg");

/* ---------------------------------- world --------------------------------- */

function svgDoc(width, height, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${body}</svg>`;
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
